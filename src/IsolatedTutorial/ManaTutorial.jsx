import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TutorialManager from './TutorialManager';
import { createManaPractice, placeToken, playSigil, sigilNames, total } from './manaPracticeRules';

function guideSteps(limit) {
  return [
    { id: 'stones', title: 'Choose a stone', text: 'You and both sigils each start with one stone of every value from 0 to 6. When you play a stone, it leaves your hand.', target: '[data-mana-guide="hand"]' },
    { id: 'platforms', title: 'Pick a platform', text: `Place the stone on either shared platform. A total of ${limit} is safe. Above ${limit}, that platform empties and you take one penalty per stone already there. The stone you just placed does not count toward the penalty.`, target: '[data-mana-guide="platforms"]' },
    { id: 'scores', title: 'Keep your entropy low', text: 'Turns rotate through you and the two sigils. When every stone has been played, you win if your penalty is lower than both sigils. A tie for lowest is not a win.', target: '[data-mana-guide="score"]' },
  ];
}

function moveDescription(move) {
  if (!move) return 'Choose a stone to begin.';
  const { participant, value, platformIndex, overflow, penalty } = move;
  const base = `${sigilNames[participant]} played ${value} on platform ${platformIndex + 1}.`;
  return overflow ? `${base} Overflow! Platform cleared, +${penalty} entropy.` : base;
}

export default function ManaTutorial() {
  const [game, setGame] = useState(createManaPractice);
  const [selected, setSelected] = useState(null);
  const [guide, setGuide] = useState(true);
  const root = useRef(null);
  const playerTurn = game.turn === 0;
  const finished = game.turn === null;
  const won = finished && game.scores.slice(1).every((score) => score > game.scores[0]);

  useEffect(() => {
    if (guide || playerTurn || finished) return;
    const timer = setTimeout(() => {
      const next = playSigil(game);
      setGame((current) => current === game ? next : current);
    }, 500);
    return () => clearTimeout(timer);
  }, [finished, game, guide, playerTurn]);

  function reset() {
    setGame(createManaPractice());
    setSelected(null);
  }

  function move(index) {
    if (!playerTurn || guide || selected === null) return;
    setGame((current) => placeToken(current, 0, selected, index));
    setSelected(null);
  }

  return (
    <main className="PracticePage ManaPractice">
      <header className="PracticeBar" inert={guide ? true : undefined}>
        <h1>Mana Charge</h1>
        <nav aria-label="Tutorial controls">
          <button type="button" onClick={() => setGuide(true)}>Replay guide</button>
          <button type="button" onClick={reset}>Restart</button>
          <Link className="PracticeButton" to="/tutorial">Back to tutorials</Link>
        </nav>
      </header>
      <div className="PracticeContent" ref={root} inert={guide ? true : undefined}>
        <h2>Red Challenge</h2>
        <p className="PracticeNotice" role="status">
          {finished ? (won ? 'Victory! You had the least entropy.' : 'Challenge ended. You need less entropy than both sigils.')
            : playerTurn ? 'Your turn' : `${sigilNames[game.turn]} is thinking…`}
        </p>
        <div className="ManaPracticePlatforms" data-mana-guide="platforms">
          {game.platforms.map((stones, index) => {
            const sum = total(stones);
            const preview = selected !== null ? sum + selected : null;

            return <section className="PracticePanel ManaPracticePlatform" key={index}>
              <h3>Platform {index + 1}</h3>
              <p className="ManaPracticeTotal">{sum} / {game.limit}</p>
              <p>{stones.length ? stones.join(' + ') : 'Empty'}</p>
              {preview !== null && <p className={preview > game.limit ? 'ManaPracticeOverflow' : ''}>
                After placing: {preview}{preview > game.limit ? ` · Overflow (+${stones.length} entropy)` : ' · Safe'}
              </p>}
              <button type="button" disabled={!playerTurn || selected === null}
                onClick={() => move(index)}>Place on platform {index + 1}</button>
            </section>;
          })}
        </div>
        <section className="PracticePanel" data-mana-guide="hand">
          <h3>Your stones</h3>
          <div className="PracticeRow">
            {game.hands[0].map((value) => <button type="button" key={value}
              disabled={!playerTurn} aria-pressed={selected === value}
              onClick={() => setSelected((current) => current === value ? null : value)}>{value}</button>)}
            {!game.hands[0].length && <p>No stones left.</p>}
          </div>
        </section>
        <section className="PracticePanel" data-mana-guide="score">
          <h3>Entropy Charge</h3>
          <dl className="ManaPracticeScores">
            {game.scores.map((score, index) => (
              <div key={sigilNames[index]}><dt>{sigilNames[index]}</dt><dd>{score}</dd></div>
            ))}
          </dl>
          <p aria-live="polite">{moveDescription(game.lastMove)}</p>
        </section>
      </div>
      {guide && <TutorialManager rootRef={root} steps={guideSteps(game.limit)}
        labels={{ eyebrow: 'Mana Charge guide', finish: 'Start playing', skip: 'Play now', pauseNote: '' }}
        onComplete={() => setGuide(false)} />}
    </main>
  );
}
