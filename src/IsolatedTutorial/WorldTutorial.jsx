import { useRef, useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { Link, useSearchParams } from 'react-router-dom';
import SelectCreaturesScreen from '../assets/Containers/SelectCreaturesScreen';
import { Stage1MainScene } from '../assets/Containers/WorldContainers/Stage1/Stage1Main';
import ScenePiece from '../assets/Containers/WorldContainers/ScenePiece';
import jamesSprite from '../assets/Images/Stage1/james.webp';
import jamesPortrait from '../assets/Images/Stage1/james-portrait.webp';
import waymarker from '../assets/Images/Stage1/waymarker.webp';
import runeArt from '../assets/Images/Runes/Archer.png';
import { playerWorldActions } from '../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../store/WorldSlices/WorldStateSlice';
import { createTutorialStore } from './createTutorialStore';
import TutorialManager from './TutorialManager';
import '../assets/Containers/WorldContainers/SceneGrid.css';
import '../assets/Containers/WorldContainers/Stage1/Stage1.css';
import '../assets/Containers/WorldContainers/Stage1/CastleFieldsRight1.css';

const questId = 'The Lost Rune';
const reward = 'Archer';
const worldPath = '/tutorial/world';

function MapAction({ image, children, onClick, guideTarget, expanded, kind }) {
  return (
    <button className={`Stage1MapButton ${kind ?? ''}`} data-world-guide={guideTarget}
      type="button" aria-expanded={expanded} onClick={onClick}>
      <img src={image} alt="" />
      <span>{children}</span>
    </button>
  );
}

const steps = [
  {
    id: 'talk',
    title: 'Talk to people',
    text: 'Click a character to open their dialogue. James needs help finding a lost rune.',
    target: '[data-world-guide="villager"]',
  },
  {
    id: 'quest',
    title: 'Follow the objective',
    text: 'After accepting, check the quest log. Use the path to the fields, interact with the rune, then return to James to claim your reward.',
    target: ['[data-world-guide="quests"]', '[data-world-guide="path"]'],
  },
  {
    id: 'team',
    title: 'Build your team',
    text: 'Select Creatures opens your collection. Pick a creature to inspect it, then use Add Creature To Team. A team has space for 4 Tier I, 3 Tier II and 2 Tier III creatures. Add at least one Tier I before a battle.',
    target: '[data-world-guide="team"]',
  },
];

function createWorldPracticeStore() {
  const store = createTutorialStore();
  store.dispatch(worldStateActions.setPreviousScenarioPath(worldPath));
  for (const creatureName of ['Fairy', 'Fenrir']) {
    store.dispatch(playerWorldActions.addAvailableCreature({ creatureName }));
  }
  return store;
}

function WorldPractice({ onRestart }) {
  const dispatch = useDispatch();
  const quest = useSelector((state) => state.worldState.quests[questId]);
  const team = useSelector((state) => state.playerWorld.selectedCreatures);
  const [params] = useSearchParams();
  const viewingTeam = params.get('view') === 'team';
  const [room, setRoom] = useState('village');
  const [runeFound, setRuneFound] = useState(false);
  const [conversation, setConversation] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [guide, setGuide] = useState(true);
  const root = useRef(null);
  const questDone = quest?.questStatus === 'complete';
  const practiceDone = questDone && team.tier1.includes(reward);

  function travel(nextRoom) {
    setConversation(false);
    setRoom(nextRoom);
  }

  function acceptQuest() {
    dispatch(worldStateActions.addQuest({ questName: questId, currentObjective: 'Find the rune in the fields.' }));
    setLogOpen(true);
    setConversation(false);
  }

  function collectRune() {
    setRuneFound(true);
    dispatch(worldStateActions.changeQuestObjective({ questName: questId, newQuestObjective: 'Return the rune to James.' }));
  }

  function turnIn() {
    if (!runeFound || !quest || questDone) return;
    dispatch(worldStateActions.changeQuestStatus({ questName: questId, newQuestStatus: 'complete' }));
    dispatch(playerWorldActions.addAvailableCreature({ creatureName: reward }));
    setLogOpen(true);
  }

  return (
    <main className="PracticePage WorldPractice">
      <header className="PracticeBar" inert={guide && !viewingTeam ? true : undefined}>
        <h1>Explore the World</h1>
        <nav aria-label="Tutorial controls">
          {viewingTeam && <Link className="PracticeButton" to={worldPath}>Back to practice village</Link>}
          <button type="button" onClick={onRestart}>Restart</button>
          <Link className="PracticeButton" to="/tutorial">Back to tutorials</Link>
        </nav>
      </header>

      {viewingTeam ? <>
        <p className="PracticeTeamTip">
          {questDone
            ? 'Select Archer, then Add Creature To Team. Use Return to go back.'
            : 'Select a creature to inspect its stats. Your practice team updates when you add or remove a creature.'}
        </p>
        <SelectCreaturesScreen />
      </> : (
        <div ref={root} className="PracticeContent" inert={guide ? true : undefined}>
          <h2 className="PracticeMapTitle">{room === 'village' ? 'Stage 1 · Village' : 'Castle Fields Right'}</h2>
          {room === 'village' ? (
            <Stage1MainScene
              practice
              questGiver={
                <MapAction kind="Stage1Npc" image={jamesSprite} guideTarget="villager"
                  expanded={conversation} onClick={() => setConversation((open) => !open)}>
                  James
                </MapAction>
              }
              rightExit={
                <MapAction image={waymarker} guideTarget="path" onClick={() => travel('fields')}>
                  Castle Fields Right
                </MapAction>
              }
            />
          ) : (
            <div className="SceneGrid Stage1Scene CastleFieldsRight1">
              <ScenePiece at="A9">
                <MapAction image={waymarker} onClick={() => travel('village')}>Village</MapAction>
              </ScenePiece>
              {quest && !runeFound && (
                <ScenePiece at="D6" cols={2} rows={2}>
                  <MapAction image={runeArt} onClick={collectRune}>Pick up the Lost Rune</MapAction>
                </ScenePiece>
              )}
            </div>
          )}

          {room === 'fields' && !quest && <p className="PracticeNotice">Speak to James in the village first.</p>}
          {room === 'fields' && runeFound && !questDone && <p className="PracticeNotice">Rune found. Take it back to James.</p>}
          {conversation && (
            <section className="PracticeDialog PracticeQuestDialogue" aria-label="James dialogue">
              <img src={jamesPortrait} alt="" />
              <h3>James</h3>
              {!quest ? <>
                <p>I lost a rune in the fields. Could you find it for me, please? It was important for my brother, he was a summoner like you.</p>
                <button type="button" onClick={acceptQuest}>Accept Quest</button>
              </> : questDone ? (
                <p>*Archer is now in your collection.*</p>
              ) : runeFound ? <>
                <p>Thanks! You know what? you can keep it, it would be of more use to you than me anyway.</p>
                <button type="button" onClick={turnIn}>Turn In Quest</button>
              </> : <p>Try looking near the path in the fields, I was working there earlier.</p>}
              <button type="button" onClick={() => setConversation(false)}>Close Dialogue</button>
            </section>
          )}

          <div className="PracticeRow">
            <button data-world-guide="quests" type="button" aria-expanded={logOpen}
              onClick={() => setLogOpen((open) => !open)}>Quest Log</button>
            <Link data-world-guide="team" className="PracticeButton" to={`${worldPath}?view=team`}>Select Creatures</Link>
            <button type="button" onClick={() => { travel('village'); setGuide(true); }}>Replay guide</button>
          </div>
          {logOpen && (
            <section className="PracticePanel" aria-label="Quest log" aria-live="polite">
              <h3>Quest Log</h3>
              {quest ? <p><strong>{questId}</strong> · {questDone ? 'Completed' : quest.currentObjective}</p>
                : <p>No quests accepted. Speak to James.</p>}
            </section>
          )}
          {practiceDone ? <p className="PracticeNotice" role="status">Practice complete! You turned in a quest and added Archer to your team.</p>
            : questDone && <p className="PracticeNotice" role="status">Reward unlocked. Open Select Creatures and add Archer to your team.</p>}
        </div>
      )}

      {guide && !viewingTeam && <TutorialManager rootRef={root} steps={steps}
        labels={{ eyebrow: 'World guide', finish: 'Start exploring', skip: 'Explore now', pauseNote: '' }}
        onComplete={() => setGuide(false)} />}
    </main>
  );
}

function PracticeSession({ onRestart }) {
  const [store] = useState(createWorldPracticeStore);
  return <Provider store={store}><WorldPractice onRestart={onRestart} /></Provider>;
}

export default function WorldTutorial() {
  const [run, setRun] = useState(0);
  const [, setParams] = useSearchParams();

  function restart() {
    setParams({}, { replace: true });
    setRun((previous) => previous + 1);
  }

  return <PracticeSession key={run} onRestart={restart} />;
}
