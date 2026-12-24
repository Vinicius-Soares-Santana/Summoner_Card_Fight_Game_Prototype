import react, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import NextSceneButton from '../../../Containers/NextSceneButton';
import { playerWorldActions } from '../../../../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../../../../store/WorldSlices/WorldStateSlice';
import { gainItemQuest, upgradeShop } from '../../../../World/worldActions';
import TestCharacter from './Characters1/TestCharacter';
import Guard1 from './Characters1/Guard1';
import Guard2 from './Characters1/Guard2';
import Temple from './Characters1/Temple';
import ScenePiece from '../ScenePiece';
import './Stage1Main.css';




// Story and practice share this layout, including the map CSS and the temple.
export function Stage1MainScene({ questGiver, rightExit, onDebug, practice = false }) {
  return (
    <div className="SceneGrid Stage1Scene Stage1Main">
      {!practice && (
        <ScenePiece at="A9">
          <NextSceneButton destination="castlefieldsleft1" buttonText="Castle Fields Left" />
        </ScenePiece>
      )}

      <ScenePiece at="A6" cols={2} rows={2}>
        {questGiver}
      </ScenePiece>

      {!practice && <>
        <ScenePiece at="H3" cols={2} rows={3}><Guard1 /></ScenePiece>
        <ScenePiece at="I4" cols={2} rows={3}><Guard2 /></ScenePiece>
      </>}

      <ScenePiece at="D1" cols={10} rows={3}>
        {practice ? (
          <div className="PracticeTempleScenery" inert aria-hidden="true"><Temple /></div>
        ) : <NextSceneButton destination="templeentrance" buttonText="Temple Entrance" />}
      </ScenePiece>

      {!practice && (
        <ScenePiece at="F5"><button onClick={onDebug}>Test</button></ScenePiece>
      )}

      <ScenePiece at="P9">
        {rightExit}
      </ScenePiece>
    </div>
  );
}

function Stage1Main() {
  const dispatch = useDispatch();
  const currentWorldStageName = useSelector((state) => state.worldState.currentWorldStage);
  const currentWorldStageLevel = useSelector((state) => state.worldState.worldCurrentLevel);

  useEffect(() => {
    if(currentWorldStageName == 'Stage1Start'){
      dispatch(playerWorldActions.changeDialog(null));
      dispatch(playerWorldActions.changeDialog({
        image: '',
        title: 'Camel Owner',
        message: 'We arrived, welcome to the temple, I don\'t know what\'s your business there, but good luck, you will need it.',
        eventName: '',
        options: ['...'],
        proceedStep: false,
      }));
      dispatch(worldStateActions.nextStage({
        StageName: 'Stage1Started',
        StageNumber: currentWorldStageLevel,
      }));

    }
  }, [currentWorldStageName])

  function onClickTest() {
    dispatch(playerWorldActions.gainGold(300));
    dispatch(gainItemQuest('Troll'));
    dispatch(gainItemQuest('Dragon'));
    dispatch(gainItemQuest('Basilisk'));
    dispatch(gainItemQuest('Fairy'));
    dispatch(gainItemQuest('Gashadokuro'));
    dispatch(gainItemQuest('Crawler'));
    dispatch(gainItemQuest('SoulEater'));
    dispatch(gainItemQuest('Hydra'));
    dispatch(upgradeShop(3));
    dispatch(upgradeShop(2));
    dispatch(upgradeShop(1));
  }

  return (
    <Stage1MainScene
      questGiver={<TestCharacter />}
      rightExit={<NextSceneButton destination="castlefieldsright1" buttonText="Castle Fields Right" />}
      onDebug={onClickTest}
    />
  );
}

export default Stage1Main;
