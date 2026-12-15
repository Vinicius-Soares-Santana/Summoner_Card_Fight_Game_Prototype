import react, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PlayerStatsUI from './PlayerStatsUI';
import CardHand from './CardHand';
import Table from './Table';
import SummonRelic from './SummonRelic';
import EffectManager from './EffectManager';
import AIController from '../../Battle/AIController';
import useTutorialHits from '../../IsolatedTutorial/useTutorialHits';
import { cardSlotCursorActions } from '../../store/CardSlotCursor';
import { tableActions } from '../../store/TableSlice';
import { playerActions } from '../../store/PlayerSlice';
import { creatureCardActions } from '../../store/CreatureCardSlice';
import { handActions } from '../../store/HandSlice';
import { cardAttackCursorActions } from '../../store/CardAttackCursor';
import { TurnActions } from '../../store/TurnSlice';
import { stopBattle } from '../../Battle/battleActions';
import { cemeteryActions } from '../../store/CemeterySlice';
import { effectsActions } from '../../store/EffectsSlice';
import './Arena.css';

function Arena(props) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const battleType = useSelector((state) => state.battle.mode);
  const battleStatus = useSelector((state) => state.battle.status);
  const battleResultWinner = useSelector(
    (state) => state.battle.winner
  );
  const PlayersState = useSelector((state) => state.player);

  const leavingArena = useRef(false);

  const { hits, clearHit } = useTutorialHits();
  const canShowResult = Object.keys(hits).length === 0;

  const { mana: player1Mana, health: player1Health } = PlayersState.player1;
  const { mana: player2Mana, health: player2Health } = PlayersState.player2;



  useEffect(() => {
    if(battleStatus == 'idle' && !leavingArena.current){
      leavingArena.current = true;
      navigate('/', { replace: true });
    }
  }, [battleStatus])

  const onClick = (e) => {
    if (leavingArena.current) return;
    leavingArena.current = true;
    dispatch(cardSlotCursorActions.resetCardSlotCursor());
    dispatch(tableActions.resetTable());
    dispatch(creatureCardActions.resetCreatureCardSlice());
    dispatch(handActions.resetHand());
    dispatch(cardAttackCursorActions.resetCardAttackCursor());
    dispatch(TurnActions.resetTurn());
    dispatch(playerActions.resetOponent());
    //Remove reset player later
    dispatch(playerActions.resetPlayer());
    dispatch(cemeteryActions.resetCemetery());
    dispatch(effectsActions.resetEffects());
    dispatch(stopBattle());
    if (battleResultWinner === 'player2') {
      navigate('/', { replace: true });
    } else {
      navigate(-1);
    }
  };

  if (canShowResult && battleResultWinner === 'player2') {
    dispatch(cardSlotCursorActions.resetCardSlotCursor());
    dispatch(tableActions.resetTable());
    dispatch(creatureCardActions.resetCreatureCardSlice());
    dispatch(handActions.resetHand());
    dispatch(cardAttackCursorActions.resetCardAttackCursor());
    dispatch(TurnActions.resetTurn());
    dispatch(cemeteryActions.resetCemetery());
    dispatch(effectsActions.resetEffects());
    return (
      <div className="player2Won">
        <h3>Player 2 Win!</h3>
        <button onClick={onClick}>Return to Main Menu</button>
      </div>
    );
  } else if (canShowResult && battleResultWinner === 'player1') {
    dispatch(cardSlotCursorActions.resetCardSlotCursor());
    dispatch(tableActions.resetTable());
    dispatch(creatureCardActions.resetCreatureCardSlice());
    dispatch(handActions.resetHand());
    dispatch(cardAttackCursorActions.resetCardAttackCursor());
    dispatch(TurnActions.resetTurn());
    dispatch(cemeteryActions.resetCemetery());
    dispatch(effectsActions.resetEffects());
    return (
      <div className="player1Won">
        <h3>Player 1 Win!</h3>
        <button onClick={onClick}>Return to Main Menu</button>
      </div>
    );
  } else if (canShowResult && battleResultWinner === 'draw') {
    dispatch(cardSlotCursorActions.resetCardSlotCursor());
    dispatch(tableActions.resetTable());
    dispatch(creatureCardActions.resetCreatureCardSlice());
    dispatch(handActions.resetHand());
    dispatch(cardAttackCursorActions.resetCardAttackCursor());
    dispatch(TurnActions.resetTurn());
    dispatch(cemeteryActions.resetCemetery());
    dispatch(effectsActions.resetEffects());
    return (
      <div className="draw">
        <h3>DRAW!</h3>
        <button onClick={onClick}>Return to Main Menu</button>
      </div>
    );
  } else {
    if (battleType == 'campaign') {

      return (
        <div id="Arena" inert={battleStatus !== 'playing' ? true : undefined}>
          <PlayerStatsUI className="player2" />
          <SummonRelic handToShow="player2hand" playerId="player2" />
          <CardHand handToShow="player2hand" playerId="player2" />
          <Table hits={hits} onHitEnd={clearHit} />
          <CardHand handToShow="player1hand" />
          <SummonRelic handToShow="player1hand" playerId="player1" />
          <PlayerStatsUI className="player1" />
          <AIController />
        </div>
      );

    } else {

      return (
        <div id="Arena" inert={battleStatus !== 'playing' ? true : undefined}>
          <PlayerStatsUI className="player2" />
          <SummonRelic handToShow="player2hand" playerId="player2" />
          <CardHand handToShow="player2hand" />
          <Table hits={hits} onHitEnd={clearHit} />
          <CardHand handToShow="player1hand" />
          <SummonRelic handToShow="player1hand" playerId="player1" />
          <PlayerStatsUI className="player1" />
          <AIController />
        </div>
      );

    }
  }
}

export default Arena;
