import react from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CardsList } from '../../../CardsList';
import NextSceneButton from '../../../Containers/NextSceneButton';
import { playerWorldActions } from '../../../../store/WorldSlices/PlayerWorldSlice';
import { upgradeShop } from '../../../../World/worldActions';
import VillagerMazeQuest from './Characters1/VillagerMazeQuest';
import DialogManager from '../../DialogManager';
import ScenePiece from '../ScenePiece';
import waymarker from '../../../Images/Stage1/waymarker.webp';
import mausoleumEntrance from '../../../Images/Stage1/mausoleum-entrance.webp';
import './CastleFieldsLeft2.css';

function CastleFieldsLeft2(props){
    const worldState = useSelector((state) => state.worldState)
    const navigate = useNavigate();
    const dispatch = useDispatch();


    return  <div className='SceneGrid Stage1Scene CastleFieldsLeft2'>

                <ScenePiece at="A9" cols={1} rows={1}>
                    <NextSceneButton
                        destination="/game/stage1/maze"
                        buttonText="Mausoleum"
                        mapImage={mausoleumEntrance}
                        className="Stage1Mausoleum"
                    />
                </ScenePiece>

                <ScenePiece at="F13" cols={1} rows={1}>
                    <VillagerMazeQuest />
                </ScenePiece>

                <ScenePiece at="P9" cols={1} rows={1}>
                    <NextSceneButton destination='/game/stage1/castlefieldsleft1' buttonText='Castle Fields L 1' />
                </ScenePiece>
                
            </div>
}

export default CastleFieldsLeft2;
