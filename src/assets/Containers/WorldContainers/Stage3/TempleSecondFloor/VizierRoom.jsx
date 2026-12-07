import react from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { playerWorldActions } from '../../../../../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../../../../../store/WorldSlices/WorldStateSlice';
import NextSceneButton from '../../../NextSceneButton';
import ScenePiece from '../../ScenePiece';
import RoyalGuardEncounter from './RoyalGuardEncounter';
import Vizir from '../Characters3/Vizir';

export default function VizierRoom() {
  const dispatch = useDispatch();
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);
  const playerAvailableAppearances = useSelector((state) => state.playerWorld.Appearance);

  function handleClickVizirRobe(playerCurrentAppearance){
    if(!playerAvailableAppearances.includes('vizir')) {
      dispatch(playerAvailableAppearances.addAvailableAppearence('vizir'))
      dispatch(playerWorldActions.changeDialog({
        image: '',
        title: 'Shop Updated',
        message: 'You\'ve obtained the vizir\'s robe, you can change appearances in the team building menu.',
        eventName: '',
        options: ['Ok'],
        proceedStep: false,
      }));
    };
    dispatch(playerAvailableAppearances.changeAppearence('vizir'));
  }

  return (
    <div className="SceneGrid TempleRoom VizierRoom">
      <ScenePiece at="E7" cols={8} rows={3}>
        <h1>Vizier’s Room</h1>
      </ScenePiece>

      <ScenePiece at="I10" cols={2} rows={3}>
        <RoyalGuardEncounter />
      </ScenePiece>

      <ScenePiece at="F12" cols={2} rows={3}>
        <Vizir />
      </ScenePiece>

      <ScenePiece at="I14" cols={4} rows={2}>
        <NextSceneButton destination="/game/stage3/royalritualroom" buttonText="Royal Ritual Room" />
      </ScenePiece>
    </div>
  );
}
