import { useDispatch, useSelector } from 'react-redux';
import CreatureCard from '../assets/Presentational/CreatureCard';
import { availableTargets, canHumanControl, validateAction } from '../Battle/battleRules';
import { playAction } from '../Battle/battleActions';
import { cardAttackCursorActions as cursorActions } from '../store/CardAttackCursor';
import '../assets/Containers/Table.css';
import '../assets/Containers/TableSlot.css';

function TutorialSlot({ creature, position, side }) {
  const dispatch = useDispatch();
  const mine = side === 'player1side';
  const stage = useSelector((state) => state.turn.stage);
  const canControl = useSelector((state) => canHumanControl(state, 'player1'));
  const card = useSelector((state) => state.creatureCard[creature]);
  const selected = useSelector((state) => state.cardslotcursor.selected);
  const cursor = useSelector((state) => state.cardattackcursor);
  const isAttacker = Boolean(creature && cursor.attacker === creature);
  const isTarget = Boolean(creature && cursor.damage.includes(creature));
  const canAim = useSelector((state) => Boolean(
    !mine && creature && cursor.attacker && canControl && stage === 'Attack' &&
    availableTargets(state, 'player1', cursor.attacker).includes(creature),
  ));
  const attack = { type: 'ATTACK', attackerId: creature, targetIds: [...cursor.damage], direct: cursor.damage.length === 0 };
  const canAttack = useSelector((state) => isAttacker && validateAction(state, 'player1', attack));
  const highlight = isAttacker ? 'Attacker' : isTarget ? 'Target' : canAim ? 'PotentialTarget' : '';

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
    control = <button onClick={() => play({ type: 'PLACE', creatureId: selected, position })}>Add Monster</button>;
  } else if (canControl && mine && card && stage === 'Attack' && !['paralised', 'paralysed'].includes(card.status)) {
    control = isAttacker
      ? <button onClick={() => play(attack)} disabled={!canAttack}>Attack</button>
      : <button onClick={selectAttacker}>Select Attacker</button>;
  } else if (canAim && isTarget) {
    control = <button onClick={() => dispatch(cursorActions.removeDamage({ choosenTarget: creature }))}>Remove Target</button>;
  } else if (canAim && cursor.damage.length < cursor.simultaneousAttackMax) {
    control = <button onClick={() => dispatch(cursorActions.addDamage({ choosenTarget: creature }))}>Aim</button>;
  }

  return <div className={`TableSlot ${side} ${highlight} ${card?.status ?? ''}`}>
    <CreatureCard Creature={creature} />
    {control}
  </div>;
}

export default function TutorialTable() {
  const { player1side, player2side } = useSelector((state) => state.table);

  return <div id="Table" data-guide="field">
    <div id="Player1TableSide">
      {player1side.map((creature, position) =>
        <TutorialSlot key={position} creature={creature} position={position} side="player1side" />,
      )}
    </div>
    <div id="Player2TableSide">
      {player2side.map((creature, position) =>
        <TutorialSlot key={position} creature={creature} position={position} side="player2side" />,
      )}
    </div>
  </div>;
}
