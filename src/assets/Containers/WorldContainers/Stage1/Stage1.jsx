import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Stage1.css';

function Stage1(props) {

  const testMode = useSelector((state) => state.worldState.testMode);

  const highestUnlockedStage = useSelector(
    (state) => state.worldState.highestUnlockedStage 
  );

  const levelAuthorization = (highestUnlockedStage >= 1) || testMode;


  if(!levelAuthorization) return <Navigate to="/" replace />;

  return <div className="Stage1"><Outlet /></div>;
}

export default Stage1;