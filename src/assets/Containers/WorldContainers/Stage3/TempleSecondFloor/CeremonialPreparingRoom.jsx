import react, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import NextSceneButton from '../../../../Containers/NextSceneButton';
import ScenePiece from '../../ScenePiece';
import { playerWorldActions } from '../../../../../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../../../../../store/WorldSlices/WorldStateSlice';
import { upgradeShop } from '../../../../../World/worldActions';


import './CeremonialPreparingRoom.css';

function CeremonialPreparingRoom(props){
    const PlayerCurrentApperance = useSelector((state) => state.playerWorld.Appearance);
    const playerAvailableAppearances = useSelector((state) => state.playerWorld.availableAppearances);
    const dispatch = useDispatch();

    function handleClickWardrobe(PlayerCurrentApperance){
      if(!playerAvailableAppearances.includes('ceremonial')){ 
        dispatch(playerWorldActions.addAvailableAppearence('ceremonial'));
        dispatch(playerWorldActions.changeDialog({
          image: '',
          title: 'Shop Updated',
          message: 'You\'ve found a ceremonial robe, you can change appearances in the team building menu.',
          eventName: '',
          options: ['Ok'],
          proceedStep: false,
        }));
      }

      if(PlayerCurrentApperance != 'ceremonial') dispatch(playerWorldActions.changeAppearence('ceremonial'));

    }



    return (
        <div className="SceneGrid CeremonialPreparingRoom">

            <ScenePiece at="F10" cols={1} rows={1}>
              <button onClick={() => handleClickWardrobe(PlayerCurrentApperance)}>Wardrobe</button>
            </ScenePiece>

            <ScenePiece at="P12" cols={1} rows={1}>
              <NextSceneButton destination='/game/stage3/corridorleft1' buttonText='Corridor Left' />
            </ScenePiece>

            <ScenePiece at="G1" cols={1} rows={1}>
              <NextSceneButton destination='/game/stage3/vizierroom' buttonText='Vizir Room' />
            </ScenePiece>

        </div>
    )
}

export default CeremonialPreparingRoom;
