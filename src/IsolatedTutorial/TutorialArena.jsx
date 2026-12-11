import { useSelector } from 'react-redux';
import PlayerStatsUI from '../assets/Containers/PlayerStatsUI';
import CardHand from '../assets/Containers/CardHand';
import SummonRelic from '../assets/Containers/SummonRelic';
import AIController from '../Battle/AIController';
import TutorialTable from './TutorialTable';
import useTutorialHits from './useTutorialHits';
import '../assets/Containers/Arena.css';

export default function TutorialArena({ scenario, paused, arenaRef, onExit, onReplay, onRestart }) {
  const battle = useSelector((state) => state.battle);
  const { status, winner, error } = battle;
  const { hits, clearHit } = useTutorialHits();
  const playing = status === 'playing';

  if (!playing && Object.keys(hits).length === 0) {
    const result = { player1: 'Victory', player2: 'Defeat', draw: 'Draw' }[winner] ?? 'Battle stopped';
    return <section className="LessonResult LessonScene">
      <div className="LessonScenePanel">
        <h2>{result}</h2>
        {scenario.endings?.[winner] && <p>{scenario.endings[winner]}</p>}
        {error && <p role="alert">{error}</p>}
        <div className="LessonActions">
          <button onClick={onExit}>{scenario.exitLabel}</button>
          <button onClick={onRestart}>Restart battle</button>
        </div>
      </div>
    </section>;
  }

  return <>
    <header className="LessonToolbar" inert={paused ? true : undefined}>
      <h1>{scenario.title}</h1>
      <nav aria-label="Tutorial controls">
        {playing && onReplay && <button onClick={onReplay}>Replay guide</button>}
        <button onClick={onRestart}>Restart battle</button>
        <button onClick={onExit}>{scenario.exitLabel}</button>
      </nav>
    </header>
    <div id="Arena" ref={arenaRef} inert={paused || !playing ? true : undefined} aria-label="Tutorial arena">
      <PlayerStatsUI className="player2" />
      <SummonRelic handToShow="player2hand" playerId="player2" />
      <CardHand handToShow="player2hand" />
      <TutorialTable hits={hits} onHitEnd={clearHit} />
      <CardHand handToShow="player1hand" />
      <SummonRelic handToShow="player1hand" playerId="player1" />
      <PlayerStatsUI className="player1" />
      {playing && !paused && <AIController />}
    </div>
  </>;
}
