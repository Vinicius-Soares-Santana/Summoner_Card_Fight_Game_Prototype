import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Temple from './Characters1/Temple';
import ScenePiece from '../ScenePiece';
import './TempleEntrance.css';

function TempleEntrance(props) {

  const testMode = useSelector((state) => state.worldState.testMode);


  return (
    <div className="SceneGrid Stage1Scene TempleEntrance">
        <ScenePiece at="B12" cols={10} rows={10}>
            <Temple />
        </ScenePiece>
    </div>
    );
}

export default TempleEntrance;