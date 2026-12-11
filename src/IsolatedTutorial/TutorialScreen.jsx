import { useRef, useState } from 'react';
import { Provider } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { startBattle } from '../Battle/battleActions';
import { createTutorialStore } from './createTutorialStore';
import { tutorialScenarios } from './tutorialScenarios';
import TutorialArena from './TutorialArena';
import TutorialManager from './TutorialManager';
import './TutorialArena.css';

function TutorialSession({ scenario }) {
  const navigate = useNavigate();
  const arenaRef = useRef(null);
  const [session, setSession] = useState(null);
  const [guide, setGuide] = useState(false);
  const [guideRun, setGuideRun] = useState(0);
  const [error, setError] = useState('');
  const steps = scenario.steps ?? [];
  const exit = () => navigate(scenario.returnTo ?? '/');

  function start(withGuide) {
    const store = createTutorialStore();
    const config = scenario.battle;
    const result = store.dispatch(startBattle({
      mode: 'versus',
      firstPlayer: config.firstPlayer,
      participants: {
        player1: { health: config.playerHealth, team: config.playerTeam, controller: { type: 'human' } },
        player2: {
          health: config.enemyHealth,
          team: config.enemyTeam,
          controller: { type: 'ai', enemyId: config.enemyId, difficulty: config.difficulty },
        },
      },
    }));
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError('');
    setSession({ store, id: store.getState().battle.id });
    setGuide(withGuide && steps.length > 0);
  }

  function replay() {
    setGuideRun((run) => run + 1);
    setGuide(true);
  }

  return <main className="LessonScreen" data-theme={scenario.theme}>
    {error && <p className="LessonError" role="alert">{error}</p>}
    {session ? <>
      <Provider store={session.store} key={session.id}>
        <TutorialArena
          scenario={scenario}
          paused={guide}
          arenaRef={arenaRef}
          onExit={exit}
          onReplay={steps.length ? replay : undefined}
          onRestart={() => start(false)}
        />
      </Provider>
      <TutorialManager
        key={`${session.id}:${guideRun}`}
        active={guide}
        rootRef={arenaRef}
        steps={steps}
        labels={scenario.labels}
        theme={scenario.theme}
        allowSkip={scenario.allowSkip !== false}
        onComplete={() => setGuide(false)}
      />
    </> : <section className="LessonScene">
      <div className="LessonScenePanel">
        <h1>{scenario.title}</h1>
        <p>{scenario.intro}</p>
        <div className="LessonActions">
          <button onClick={() => start(true)}>{steps.length ? 'Begin tutorial' : 'Begin battle'}</button>
          {steps.length > 0 && scenario.allowSkip !== false && <button onClick={() => start(false)}>Skip to combat</button>}
          <button onClick={exit}>{scenario.exitLabel}</button>
        </div>
      </div>
    </section>}
  </main>;
}

export default function TutorialScreen({ scenario }) {
  const { scenarioId } = useParams();
  const chosen = scenario ?? (Object.hasOwn(tutorialScenarios, scenarioId) ? tutorialScenarios[scenarioId] : null);
  if (!chosen) return <main className="LessonScreen"><h1>Tutorial unavailable</h1><Link to="/">Back to menu</Link></main>;
  return <TutorialSession key={scenarioId ?? chosen.title} scenario={chosen} />;
}
