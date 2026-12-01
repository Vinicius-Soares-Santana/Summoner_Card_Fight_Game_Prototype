import react from 'react';
import NextSceneButton from '../../../../Containers/NextSceneButton';
import ScenePiece from '../../ScenePiece';
import './CorridorLeft1.css';

function CorridorLeft1(props){
    

    return (
        <div className="SceneGrid CorridorLeft1">

            <ScenePiece at="A12" cols={1} rows={1}>
              <NextSceneButton destination='/game/stage3/ceremonialpreparingroom' buttonText='Ceremonial Preparation Room' />
            </ScenePiece>

            <ScenePiece at="P12" cols={1} rows={1}>
              <NextSceneButton destination='/game/stage3' buttonText='Stairs Room' />
            </ScenePiece>

        </div>
    )
}

export default CorridorLeft1;