import react, { useEffect, useState }  from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { gainItemQuest } from '../../../../../World/worldActions';
import { worldStateActions } from '../../../../../store/WorldSlices/WorldStateSlice';
import { playerWorldActions } from '../../../../../store/WorldSlices/PlayerWorldSlice';
import NextSceneButton from '../../../NextSceneButton';
import ScenePiece from '../../ScenePiece';
import RoyalGuardEncounter from './RoyalGuardEncounter';

export default function WarRoom() {
  const dispatch = useDispatch()
  const warPuzzleStatus = useSelector((state) => state.worldState.stage3WarPuzzle ?? {})

  const warPuzzleSolved = warPuzzleStatus.solved;
  const warPuzzleRewarded = warPuzzleStatus.reward;

  function handleClickRune(puzzleResult = {solved: false, reward: false}){
    if(puzzleResult.solved && !puzzleResult.reward){
      dispatch(gainItemQuest('AncientDragon'));
      dispatch(worldStateActions.setWarPuzzleReward());
      dispatch(playerWorldActions.changeDialog({
        image: '',
        title: 'Shop Updated',
        message: 'You\'ve obtained the Ancient Dragon rune, he\' now available at the team building menu.',
        eventName: '',
        options: ['Ok'],
        proceedStep: false,
      }));
    }
  }


  const showRune = warPuzzleSolved && !warPuzzleRewarded;

  

  return (
    <div className="SceneGrid TempleRoom WarRoom">
      <ScenePiece at="E7" cols={8} rows={3}>
        <h1>War Room</h1>
      </ScenePiece>

      <ScenePiece at="I10" cols={2} rows={3}>
        <RoyalGuardEncounter />
      </ScenePiece>

      <ScenePiece at="I10" cols={4} rows={2}>
        <NextSceneButton destination="/game/stage3/warroomchallenge" buttonText="War Planning Table" />
      </ScenePiece>

      {showRune && (<ScenePiece at="M12" cols={2} rows={3}>
        <button onClick={() => handleClickRune(warPuzzleStatus)}>Rune</button>
      </ScenePiece>)}

      <ScenePiece at="A8" cols={4} rows={2}>
        <NextSceneButton destination="/game/stage3" buttonText="Main Hall" />
      </ScenePiece>
    </div>
  );
}
