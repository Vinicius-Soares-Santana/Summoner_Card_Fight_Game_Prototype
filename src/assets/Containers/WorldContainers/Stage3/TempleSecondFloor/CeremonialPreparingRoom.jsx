import react from 'react';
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
    const dispatch = useDispatch();

    function handleClickWardrobe(currentVisual){
        if(currentVisual = 'normal'){
            dispatch(playerWorldActions.changeAppearance('ceremonial'));
        } else if (currentVisual = 'normal') {
            dispatch(playerWorldActions.changeAppearance('normal'));
        }
        
    }

    return (
        <div className="SceneGrid CeremonialPreparingRoom">

            <ScenePiece at="F5" cols={1} rows={1}>
              <button onClick={handleClickWardrobe}>Wardrobe</button>
            </ScenePiece>

        </div>
    )
}

export default CeremonialPreparingRoom;
