import react from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { playerWorldActions } from '../../../../../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../../../../../store/WorldSlices/WorldStateSlice';
import NextSceneButton from '../../../NextSceneButton';
import ScenePiece from '../../ScenePiece';
import RoyalGuardEncounter from './RoyalGuardEncounter';
import Vizir, { vizirRuneRewardQuestId } from '../Characters3/Vizir';

export default function VizierRoom() {
  const dispatch = useDispatch();
  const playerCurrentAppearance = useSelector((state) => state.playerWorld.Appearance);
  const playerAvailableAppearances = useSelector((state) => state.playerWorld.availableAppearances);
  const EnemiesDefeated = useSelector((state) => state.playerWorld.EnemiesDefeated);
  const Quests = useSelector((state) => state.worldState.quests);

  function handleClickVizirRobe(playerCurrentAppearance){
    if(!playerAvailableAppearances.includes('vizir')) {
      dispatch(playerWorldActions.addAvailableAppearence('vizir'))
      dispatch(playerWorldActions.changeDialog({
        image: '',
        title: 'Shop Updated',
        message: 'You\'ve obtained the vizir\'s robe, you can change appearances in the Team Building menu.',
        eventName: '',
        options: ['Ok'],
        proceedStep: false,
      }));
    };
    dispatch(playerWorldActions.changeAppearence('vizir'));
  }


  const canTakeVizirRobe = EnemiesDefeated?.includes('VizyrBoss')
    && Quests?.VizirEncounter?.questStatus === 'complete'
    && Quests?.[vizirRuneRewardQuestId]?.questStatus === 'complete';

  return (
    <div className="SceneGrid TempleRoom VizierRoom">
      <ScenePiece at="E7" cols={8} rows={3}>
        <h1>Vizier’s Room</h1>
      </ScenePiece>

      <ScenePiece at="I10" cols={2} rows={3}>
        <RoyalGuardEncounter />
      </ScenePiece>

      {(!canTakeVizirRobe ? (
          <ScenePiece at="F12" cols={2} rows={3}>
            <Vizir />
          </ScenePiece>
          ) : (
          <ScenePiece at="F12" cols={2} rows={3}>
              <button className="VizirRobe" onClick={() => handleClickVizirRobe(playerCurrentAppearance)}>
                Vizir's Robe
              </button>
          </ScenePiece>))}

      <ScenePiece at="I14" cols={4} rows={2}>
        <NextSceneButton destination="/game/stage3/royalritualroom" buttonText="Royal Ritual Room" />
      </ScenePiece>
    </div>
  );
}
