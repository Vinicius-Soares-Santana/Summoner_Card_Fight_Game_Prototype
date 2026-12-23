import { useRef, useState, useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { startBattle } from '../Battle/battleActions';
import { createTutorialStore } from './createTutorialStore';
import { tutorialScenarios } from './tutorialScenarios';
import { worldStateActions } from '../store/WorldSlices/WorldStateSlice';
import TutorialArena from './TutorialArena';
import TutorialManager from './TutorialManager';
import './TutorialArena.css';

function TutorialSession({ scenario }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const arenaRef = useRef(null);
  const [session, setSession] = useState(null);
  const [guide, setGuide] = useState(null);
  const shownCheckpoints = useRef(new Set());
  const [guideRun, setGuideRun] = useState(0);
  const [tutorialStepId, setTutorialStepId] = useState(null);
  const [arenaBackground, setArenaBackground] = useState(null);
  const [error, setError] = useState('');
  const steps = scenario.steps ?? [];
  const exit = () => {
    if (scenario.worldProgressOnExit) {
      dispatch(worldStateActions.nextStage(scenario.worldProgressOnExit));
    }
  
    navigate(scenario.returnTo ?? '/');
  };

  function start(withGuide) {
    const store = createTutorialStore();
    const config = scenario.battle;
    const result = store.dispatch(startBattle({
      mode: 'versus',
      firstPlayer: config.firstPlayer,
      participants: {
        player1: {
          health: config.playerHealth,
          team: config.playerTeam,
          controller: { type: 'human' },
          manaChargeLimit: config.playerManaChargeLimit,
        },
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
    shownCheckpoints.current.clear();
    setArenaBackground(null);
    setGuide(withGuide && steps.length > 0 ? steps : null);
  }

  function replay() {
    setGuideRun((run) => run + 1);
    setGuide(steps)
  }

  useEffect(() => {
    if (!session || guide || !scenario.checkpoints?.length) return;
  
    const { store } = session;
    let opened = false;
  
    function checkCheckpoint() {
      if (opened) return;
  
      const state = store.getState();
      if (state.battle.status !== 'playing' || state.battle.resolving) return;
  
      const next = scenario.checkpoints.find(({ id, when }) =>
        !shownCheckpoints.current.has(id) && when(state)
      );
      if (!next) return;
  
      opened = true;
      shownCheckpoints.current.add(next.id);
      setGuideRun((run) => run + 1);
      setGuide(next.steps);
    }
  
    const unsubscribe = store.subscribe(checkCheckpoint);
    checkCheckpoint();
    return unsubscribe;
  }, [session, guide, scenario.checkpoints]);

  return <main className="LessonScreen" 
                data-theme={scenario.theme} 
                data-tutorial-step={guide ? tutorialStepId : undefined}
                data-arena-background={arenaBackground}
         >
    {error && <p className="LessonError" role="alert">{error}</p>}
    {session ? <>
      <Provider store={session.store} key={session.id}>
        <TutorialArena
          scenario={scenario}
          paused={guide !== null}
          arenaRef={arenaRef}
          onExit={exit}
          onReplay={steps.length ? replay : undefined}
          onRestart={() => start(false)}
        />
      </Provider>
      <TutorialManager
        key={`${session.id}:${guideRun}`}
        active={guide !== null}
        rootRef={arenaRef}
        steps={guide ?? []}
        labels={scenario.labels}
        theme={scenario.theme}
        allowSkip={scenario.allowSkip !== false}
        onComplete={({ stepId }) => {
          if (scenario.wakeAfterStep && stepId === scenario.wakeAfterStep) {
            exit();
            return;
          }
        
          setGuide(null);
        }}
        onStepChange={({ step }) => {
          setTutorialStepId(step.id);
        
          if (step.arenaBackground) {
            setArenaBackground(step.arenaBackground);
          }
        }}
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
