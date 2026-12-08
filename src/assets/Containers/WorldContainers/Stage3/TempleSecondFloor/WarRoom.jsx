import react, { useEffect, useState }  from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import NextSceneButton from '../../../NextSceneButton';
import ScenePiece from '../../ScenePiece';
import RoyalGuardEncounter from './RoyalGuardEncounter';

export default function WarRoom() {
  return (
    <div className="SceneGrid TempleRoom WarRoom">
      <ScenePiece at="E7" cols={8} rows={3}>
        <h1>War Room</h1>
      </ScenePiece>

      <ScenePiece at="I10" cols={2} rows={3}>
        <RoyalGuardEncounter />
      </ScenePiece>

      <ScenePiece at="A8" cols={4} rows={2}>
        <NextSceneButton destination="/game/stage3" buttonText="Main Hall" />
      </ScenePiece>
    </div>
  );
}
