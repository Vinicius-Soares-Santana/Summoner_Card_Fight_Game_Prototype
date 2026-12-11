import { useState } from 'react';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { CardsList } from '../assets/CardsList';
import AIController from '../Battle/AIController';
import { getLegalActions, validateAction } from '../Battle/battleRules';
import { playAction } from '../Battle/battleActions';

function Combatant({ name, stats, slots, creatures, hand }) {
  return <section className="LessonCombatant">
    <h2>{name}</h2>
    <p>HP {stats.health} · Mana {stats.mana} · Tier {stats.manaTier}</p>
    <ol className="LessonSlots">
      {slots.map((id, index) => {
        const card = creatures[id];
        return <li key={index}>
          <small>Slot {index + 1}</small>
          <strong>{card?.name ?? 'Empty'}</strong>
          {card && <small>HP {card.cardLife} · ATK {card.cardAttack} · DEF {card.cardDefense}
            {card.status !== 'normal' && <> · {card.status}</>}
          </small>}
        </li>;
      })}
    </ol>
    {hand && <p>Hand: {hand.map((id) => creatures[id]?.name).filter(Boolean).join(', ') || 'empty'}</p>}
  </section>;
}

function moveLabel(action, state) {
  const creature = (id) => state.creatureCard[id]?.name ?? 'Creature';
  const slot = (side, id) => state.table[side].indexOf(id) + 1;
  switch (action.type) {
    case 'SUMMON': return `Summon ${action.name} · ${CardsList[action.name].manaCost} mana`;
    case 'PLACE': return `Place ${creature(action.creatureId)} in slot ${action.position + 1}`;
    case 'ATTACK': {
      const attacker = `${creature(action.attackerId)} (#${slot('player1side', action.attackerId)})`;
      const targets = action.targetIds.map((id) => `${creature(id)} (#${slot('player2side', id)})`);
      return action.direct ? `Direct attack with ${attacker}` : `${attacker} → ${targets.join(', ')}`;
    }
    default: return 'Next phase';
  }
}

export default function TutorialArena({ scenario, paused, arenaRef, onExit, onReplay }) {
  const state = useSelector(({ battle, turn, player, table, creatureCard, hand }) => ({
    battle, turn, player, table, creatureCard, hand,
  }), shallowEqual);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState('10');
  const [error, setError] = useState('');
  const { battle, turn, player, table, creatureCard, hand } = state;
  const playerTurn = turn.sideTurn === 'player1';
  const actions = getLegalActions(state, 'player1');
  const charge = { type: 'CHARGE', amount: Number(amount) };
  const canCharge = playerTurn && validateAction(state, 'player1', charge);
  const act = (action) => {
    if (paused) return;
    const result = dispatch(playAction('player1', action));
    setError(result?.ok ? '' : result?.error ?? 'This move is unavailable.');
  };

  if (battle.status !== 'playing') {
    const result = { player1: 'Victory', player2: 'Defeat', draw: 'Draw' }[battle.winner] ?? 'Battle stopped';
    return <section className="LessonResult">
      <h2>{result}</h2>
      <p>{scenario.endings?.[battle.winner]}</p>
      {battle.error && <p role="alert">{battle.error}</p>}
      <button onClick={onExit}>{scenario.exitLabel}</button>
    </section>;
  }

  return <div className="LessonArena" ref={arenaRef} inert={paused ? true : undefined}>
    <div data-guide="field">
      <Combatant name={scenario.opponent} stats={player.player2} slots={table.player2side} creatures={creatureCard} />
      <Combatant name="You" stats={player.player1} slots={table.player1side} creatures={creatureCard} hand={hand.player1hand} />
    </div>
    <p role="status">{playerTurn ? 'Your turn' : 'Opponent’s turn'} · {turn.stage === 'initialState' ? 'Preparation' : turn.stage}</p>
    <section data-guide="mana" className="LessonControls">
      <label>Mana to charge <input type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} disabled={!playerTurn || !['initialState', 'End'].includes(turn.stage)} /></label>
      <button disabled={!canCharge} onClick={() => act(charge)}>Charge mana</button>
    </section>
    <section data-guide="moves" className="LessonControls" aria-label="Legal moves">
      {actions.map((action) => <button key={JSON.stringify(action)} onClick={() => act(action)}>{moveLabel(action, state)}</button>)}
    </section>
    {onReplay && <button onClick={onReplay}>Replay guide</button>}
    {error && <p role="alert">{error}</p>}
    {!paused && <AIController />}
  </div>;
}
