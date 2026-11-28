import react from 'react';
import { worldStateActions } from '../../store/WorldSlices/WorldStateSlice';
import { useDispatch } from 'react-redux';
import { useNavigate, useResolvedPath } from 'react-router-dom';
import waymarker from '../Images/Stage1/waymarker.webp';
import './NextSceneButton.css';

function NextSceneButton({ destination, buttonText, mapImage, className = '' }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {pathname, search, hash } = useResolvedPath(destination);

    const sceneImage = mapImage || waymarker;
    const destinationLabel =
    pathname.split('/').pop().replaceAll('-', ' ') || 'Change scene';

    return (
    <button
        type="button"
        className={`nextSceneButton ${destination} Stage1MapButton ${className}`}
        aria-label={buttonText || destinationLabel}
        title={buttonText ? undefined : destinationLabel}
        onClick={() => {
        const scenePath = `${pathname}${search}${hash}`;
        dispatch(worldStateActions.setPreviousScenarioPath(scenePath));
        navigate(destination);
        }}
    >
        <img src={sceneImage} alt="" />
        {buttonText && <span>{buttonText}</span>}
    </button>
    );
}

export default NextSceneButton;