import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Temple from './Characters1/Temple';
import NextSceneButton from '../../../Containers/NextSceneButton';
import ScenePiece from '../ScenePiece';
import './TempleEntrance.css';

function TempleEntrance(props) {

  const testMode = useSelector((state) => state.worldState.testMode);


  return (
    <div className="SceneGrid Stage1Scene TempleEntrance">
        <ScenePiece at="B1" cols={14} rows={17}>
            <Temple />
        </ScenePiece>

        <ScenePiece at="H1" cols={1} rows={18}>
            <NextSceneButton destination='/game/stage1' buttonText='Return' />
        </ScenePiece>
    </div>
    );
}

export default TempleEntrance;