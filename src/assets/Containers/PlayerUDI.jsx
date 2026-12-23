import react, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { worldStateActions } from '../../store/WorldSlices/WorldStateSlice';
import { playerWorldActions } from '../../store/WorldSlices/PlayerWorldSlice';
import SelectCreaturesButton from '../Presentational/SelectCreaturesButton';
import summonerIdle from '../Images/WorldStatsBar/Summoner_Idle.gif';
import SummonerCeremonialIdle from '../Images/WorldStatsBar/Summoner_Ceremonial_Idle.gif';
import SummonerVizirIdle from '../Images/WorldStatsBar/Summoner_Vizir_Idle.gif';
import SaveLoadMenu from './SaveLoadMenu';
import { CutScenesList } from '../CutScenesList';
import './PlayerUDI.css';



function CutSceneManager({currentStageName}){
    const dispatch = useDispatch();
    const [imgIndex, setImgIndex] = useState(0);

    const worldStateNumber = useSelector((state) => state.worldState.worldCurrentLevel);

    const completeSceneObject = CutScenesList[currentStageName] ?? {};

    const endOfCutScene = Object.keys(completeSceneObject).length - 3;

    const imgSceneObject = completeSceneObject[imgIndex] ?? {};

    let imgToDisplay = imgSceneObject["imgPath"];

    let altToDisplay = imgSceneObject["alt"];

    function handleNextButtonClick(imgIndexP, endOfCutSceneP) {
        if(imgIndexP < endOfCutSceneP){
            setImgIndex(imgIndexP + 1);
        } else {
            const nextSceneName = completeSceneObject["nextStage"] ?? {};
            const nextSceneNumber = completeSceneObject["nextNumber"] ?? worldStateNumber;
            dispatch(worldStateActions.nextStage({
                StageName: nextSceneName,
                StageNumber: nextSceneNumber,
              }));
        }
    }

    return (
        <div className="CutSceneManager">
            <img className="currentImage" src={imgToDisplay} alt={altToDisplay} />
            <button className="nextImgButton" onClick={() => handleNextButtonClick(imgIndex, endOfCutScene)} >Next</button>
            <button 
                className="skipButton" 
                onClick={() => {
                    const nextSceneName = completeSceneObject["nextStage"] ?? {};
                    const nextSceneNumber = completeSceneObject["nextNumber"] ?? worldStateNumber;
                    dispatch(worldStateActions.nextStage({
                        StageName: nextSceneName,
                        StageNumber: nextSceneNumber,
                        }));
                    }
                }>
            Skip</button>
        </div>
    )

}


function GameOverScreen(props){
    const navigate = useNavigate()
    return (
        <div className="GameOverScreen" >
            <h2>You Died</h2>
            <button className="GameOverButton" onClick={() => navigate('/')}>Return to Main Menu</button>
        </div>
    )
}




function PlayerUDI(props){
    const playerInfo = useSelector((state) => state.playerWorld);
    const messageBoxInfo = playerInfo.dialogScreen;
    const testMode = useSelector((state) => state.worldState.testMode);
    const worldStageName = useSelector((state) => state.worldState.currentWorldStage);
    const cutScenesNames = Object.keys(CutScenesList);
    const dispatch = useDispatch();
    const location = useLocation();



    let playerCurrentLife = playerInfo.Health;


    let playerLookIdle;

    switch(playerInfo?.Appearance){
        case '':
            break;
        case 'normal':
            playerLookIdle = summonerIdle;
            break;
        case 'ceremonial':
            playerLookIdle = SummonerCeremonialIdle;
            break;
        case 'vizir':
            playerLookIdle = SummonerVizirIdle;
            break;
    }

    function showOptionsButtons(eventName, options, nextStatus, proceedStepChoice, newBranchToAdd = null){
        if(options != '' && options != null){
            return options.map((optionAvailable) => (
                 <button key={optionAvailable} onClick={() => 
                    {
                        dispatch(worldStateActions.changeEventStep({eventName: eventName, option: optionAvailable, newStatus: nextStatus, proceedStep: proceedStepChoice, newBranch: newBranchToAdd }));
                        dispatch(playerWorldActions.changeDialog(null));
                    }
                }>
                    {optionAvailable}
                </button>
            ))
        }
    }

    function showProfileImage(imageLink){
        if(imageLink !== '' && imageLink !== null){
            return <img src={imageLink} alt="Character Profile" />;
        } else {
            return <div className="ImageReplacer"></div>;
        }
    }



    function dialogBoxCreator(messageBox){
        if(messageBox.title != '' && messageBox.title != null){
            return  <div className="dialogBox">
                        {showProfileImage(playerInfo.dialogScreen.image)}
                        <h4>{playerInfo.dialogScreen.title}</h4>
                        <p>{playerInfo.dialogScreen.message}</p>
                        {showOptionsButtons(messageBox.eventName, messageBox.options, messageBox.status, messageBox.proceedStep, messageBox.branch)}
                    </div>
        }

    }





    if(playerCurrentLife > 0)
    {
        if(cutScenesNames.includes(worldStageName)){
            return <CutSceneManager currentStageName={worldStageName} />

        } else {
            return(
                <div className="PlayerUDILayer">
        
                    <details key={`saves-${location.key}`} className="CampaignSaves">
                        <summary>Save/Load</summary>
                        <SaveLoadMenu scenePath={location.pathname} />
                    </details>
        
                    <Outlet key={location.state?.campaignLoaded ? location.key : 'scene'} />
        
                    <div className="PlayerUDIBar" >
                        <img src={playerLookIdle} alt="PlayerImage" />
                        <div id="UDIBasicStats">
                            <h4 id="UDIHealth">HP: {playerInfo.Health}</h4>
                            <h4 id="UDIGold">Gold: {playerInfo.Gold}</h4>
                        </div>
                        {dialogBoxCreator(messageBoxInfo)}
                        <div className="UDITeam" >
                            <h4 id="UDITeamTitle">Current Team:</h4>
                            {Object.keys(playerInfo.selectedCreatures).map((tier) => {
                                return  <div className={`UDI${tier}`} key={`UDI${tier}`}>
                                            <h5>{tier}</h5>
                                            <ul>
                                                {playerInfo.selectedCreatures[tier]?.map(
                                                    (creatureInList) => <li className="listedCreature" key={`UDI${creatureInList}`}>{creatureInList}</li>
                                                    )}
                                            </ul>
                                        </div>
                            })}
                        </div>
                        <SelectCreaturesButton />
                        <details className="UDITestMode">
                            <summary>{testMode? 'Test' : 'Normal'}</summary>
                            <div className="UDITestModeOptions">
                                <label>
                                    <input 
                                        type="radio"
                                        name="udi-game-mode"
                                        checked={!testMode}
                                        onChange={() => dispatch(worldStateActions.toggleTestMode())}
                                    />
                                    Normal
                                </label>
        
                                <label>
                                    <input 
                                        type="radio"
                                        name="udi-game-mode"
                                        checked={testMode}
                                        onChange={() => dispatch(worldStateActions.toggleTestMode())}
                                    />
                                    Test
                                </label>
                            </div>
                        </details>
                    </div>
                </div>
            )
        } 
    } else {
        return <GameOverScreen />
    }
    
};

export default PlayerUDI;