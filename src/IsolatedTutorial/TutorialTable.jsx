import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef } from 'react';
import CreatureCard from '../assets/Presentational/CreatureCard';
import { availableTargets, canHumanControl, validateAction } from '../Battle/battleRules';
import { playAction } from '../Battle/battleActions';
import { cardAttackCursorActions as cursorActions } from '../store/CardAttackCursor';
import '../assets/Containers/Table.css';
import '../assets/Containers/TableSlot.css';
import './TutorialHit.css';

const formatDamage = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });

const shakeOffsets = [0, -1, 0.8, -0.55, 0.3, 0];

function TutorialSlot({ creature, position, side, hit, onHitEnd }) {
  const dispatch = useDispatch();
  const mine = side === 'player1side';
  const stage = useSelector((state) => state.turn.stage);
  const canControl = useSelector((state) => canHumanControl(state, 'player1'));
  const card = useSelector((state) => state.creatureCard[creature]);
  const selected = useSelector((state) => state.cardslotcursor.selected);
  const cursor = useSelector((state) => state.cardattackcursor);
  const isAttacker = Boolean(creature && cursor.attacker === creature);
  const isTarget = Boolean(creature && cursor.damage.includes(creature));
  const slotRef = useRef(null);
  const canAim = useSelector((state) => Boolean(
    !mine && creature && cursor.attacker && canControl && stage === 'Attack' &&
    availableTargets(state, 'player1', cursor.attacker).includes(creature),
  ));
  const attack = { type: 'ATTACK', attackerId: creature, targetIds: [...cursor.damage], direct: cursor.damage.length === 0 };
  const canAttack = useSelector((state) => isAttacker && validateAction(state, 'player1', attack));
  const canStrikeWithCard = useSelector((state) => Boolean(
    mine && creature && canControl && stage === 'Attack' && (
      availableTargets(state, 'player1', creature).length > 0 ||
      validateAction(state, 'player1', {
        type: 'ATTACK', attackerId: creature, targetIds: [], direct: true,
      })
    )
  ));
  const highlight = isAttacker ? 'Attacker' : isTarget ? 'Target' : canAim ? 'PotentialTarget' : '';

  useEffect(() => {
    if (!hit || hit.creatureId !== creature) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  
    const element = slotRef.current?.querySelector(
      ':scope > .CreatureCard:not(.Empty)'
    );
  
    const amplitude = 2 + Math.min(hit.damage, 20) * 0.7;

    const frames = [0, -1, 0.8, -0.55, 0.3, 0].map((offset) => ({
      translate: `${offset * amplitude}px`,
    }));

    const motion = element?.animate?.(frames, {
      duration: 260,
      easing: 'ease-out',
    });
  
    return () => motion?.cancel();
  }, [creature, hit]);

  function selectAttacker() {
    if (cursor.attacker) dispatch(cursorActions.resetCardAttackCursor());
    dispatch(cursorActions.addAttacker({
      attacker: creature,
      position,
      tableSide: side,
      maxAim: card.aim,
      simultaneousAttackMax: card.simultaneousAttackMax,
    }));
  }

  function play(action) {
    dispatch(playAction('player1', action));
  }

  let control;
  if (canControl && mine && !creature && stage === 'Place' && selected) {
    control = <button data-action-hint onClick={() => play({ type: 'PLACE', creatureId: selected, position })}>Add Monster</button>;
  } else if (canControl && mine && card && stage === 'Attack' && !['paralised', 'paralysed'].includes(card.status)) {
    control = isAttacker
      ? <button data-action-hint onClick={() => play(attack)} disabled={!canAttack}>Attack</button>
      : <button data-action-hint={canStrikeWithCard ? true : undefined} onClick={selectAttacker}>Select Attacker</button>;
  } else if (canAim && isTarget) {
    control = <button onClick={() => dispatch(cursorActions.removeDamage({ choosenTarget: creature }))}>Remove Target</button>;
  } else if (canAim && cursor.damage.length < cursor.simultaneousAttackMax) {
    control = <button data-action-hint onClick={() => dispatch(cursorActions.addDamage({ choosenTarget: creature }))}>Aim</button>;
  }



  return <div ref={slotRef} className={`TableSlot TutorialSlot ${side} ${highlight} ${card?.status ?? ''}`}>
    <CreatureCard Creature={creature} />
    {control}
    {hit && <div key={hit.id} className="TutorialHit" aria-hidden="true">
      <span className="TutorialHitFlash" />
      <span className="TutorialHitNumber" style={{ fontSize: `${18 + Math.min(hit.damage, 20) * 0.8}px` }} onAnimationEnd={() => onHitEnd(`${side}:${position}`, hit.id)}>
        −{formatDamage.format(hit.damage)}
      </span>
    </div>}
  </div>;
}

export default function TutorialTable({ hits, onHitEnd }) {
  const { player1side, player2side } = useSelector((state) => state.table);
  const turn = useSelector((state) => state.turn);

  return <div id="Table" data-guide="field">
    <div id="Player1TableSide">
      {player1side.map((creature, position) =>
        <TutorialSlot key={position} creature={creature} position={position} side="player1side"
          hit={hits[`player1side:${position}`]} onHitEnd={onHitEnd} />,
      )}
    </div>

    <div className="turnVisualizer">
      <p>
        {Turn.sideTurn === 'player1' ? 'Player 1' : 'Player 2'}
        {' · '}
        {Turn.stage === 'initialState' ? 'Preparation' : Turn.stage}
      </p>
    </div>

    <div id="Player2TableSide">
      {player2side.map((creature, position) =>
        <TutorialSlot key={position} creature={creature} position={position} side="player2side"
          hit={hits[`player2side:${position}`]} onHitEnd={onHitEnd} />,
      )}
    </div>
  </div>;
}
