import react from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import NextSceneButton from '../../../../Containers/NextSceneButton';
import { playerWorldActions } from '../../../../../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../../../../../store/WorldSlices/WorldStateSlice';
import { upgradeShop } from '../../../../../World/worldActions';


import './CeremonialPreparingRoom.css';

function CeremonialPreparingRoom(props){
    
    return (
        <div className="CeremonialPreparingRoom">

        </div>
    )
}

export default CeremonialPreparingRoom;
