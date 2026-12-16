import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import './Stage1.css';

function Stage1(props) {

  const testMode = useSelector((state) => state.worldState.testMode);

  const worldCurrentLevel = useSelector(
    (state) => state.worldState.worldCurrentLevel
  );

  const levelAuthorization = (worldCurrentLevel <= 1) || testMode;


  if(levelAuthorization) return <div className="Stage1"><Outlet /></div>;
  else return <Navigate to="/" replace />;
}

export default Stage1;