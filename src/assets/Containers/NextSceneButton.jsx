import react from 'react';
import { worldStateActions } from '../../store/WorldSlices/WorldStateSlice';
import { useDispatch } from 'react-redux';
import { useNavigate, useResolvedPath } from 'react-router-dom';

function NextSceneButton({ destination, buttonText, mapImage, className = '' }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {pathname, search, hash } = useResolvedPath(destination);

    const mapClass = mapImage ? 'Stage1MapButton' : '';

    return (
    <button className={`nextSceneButton ${destination} ${mapClass} ${className}`} onClick={() => {
        const scenePath = `${pathname}${search}${hash}`;
        dispatch(worldStateActions.setPreviousScenarioPath(scenePath));
        navigate(destination);
    }}>
        {mapImage && <img src={mapImage} alt="" />}
        {mapImage ? <span>{buttonText}</span> : buttonText}
    </button>
    );
}

export default NextSceneButton;