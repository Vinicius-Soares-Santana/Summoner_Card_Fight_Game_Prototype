import React, { useEffect } from 'react';
import { useDispatch, useSelector  } from 'react-redux';
import {useNavigate} from 'react-router-dom';
import { worldStateActions } from '../../../../../store/WorldSlices/WorldStateSlice';
import QuestManager from '../../../QuestManager';
import DialogManager from '../../../DialogManager';
import NextSceneButton from '../../../NextSceneButton';
import characterImage from '../../../../Images/Stage1/summoner-portrait.webp';
import templeFacade from '../../../../Images/Stage1/Temple/temple-facade.webp';

const characterName = 'Temple';
const eventName = 'EnterTheTemple';


const characterScript = {
    standard: {
        1: {
            ramification: false,
            Ok: {
                message: 'I need at least 4 creatures of the 1st tier and 2 of the 2nd tier to enter the temple... \n I should start by checking the shop.',
                status: 'idle',
                options: [],
                proceedStep: false,
            },
        },
        2: {
            ramification: false,
            Ok: {
                message: 'I should make sure I\'m ready',
                status: 'idle',
                options: ['Proceed', 'Stay'],
                proceedStep: true,
                branch: 'EnterOrNot',
            },
        },
    },
    EnterOrNot: {
        1: {
            ramification: true,
            Proceed: { message: '...',
                        status: 'complete',
                        options: ['continue'],
                        proceedStep: true,
                    },
            Stay:   { message: 'I shall prepare first',
                        status: 'idle',
                        options: [],
                        proceedStep: true,
                        branch: 'ReEnterOrNot',
                    },
        },
    },
    ReEnterOrNot: {
        1: {
            ramification: false,
            Ok: {
                message: 'I think I can proceed now, I should make sure I\'m ready',
                status: 'dialog',
                options: ['Proceed', 'Stay'],
                proceedStep: true,
            },
        },
        2: {
            ramification: true,
            Proceed: { message: 'I think I can proceed now, I should make sure I\'m ready',
                        status: 'complete',
                        options: ['continue'],
                        proceedStep: true,
                    },
            Stay:   { message: 'Right, let\'s prepare ourselfs first',
                        status: 'idle',
                        options: [],
                        proceedStep: true,
                        branch: 'ReEnterOrNot',
                    },
        },
    }
};

function Temple() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const items = useSelector((state) => state.playerWorld.Items);
    const enemiesDefeated = useSelector((state) => state.playerWorld.EnemiesDefeated);
    const creaturesObtained = useSelector((state) => state.playerWorld.selectedCreatures);
    const event = useSelector(
        (state) => state.worldState.worldEvents[eventName]
    );
    const worldCurrentStage = useSelector(
        (state) => state.worldState.currentWorldStage
    );
    const currentWorldStageLevel = useSelector(
        (state) => state.worldState.worldCurrentLevel
    );
    const WorldEvents = useSelector(
        (state) => state.worldState.worldEvents
    );
    const WorldCurrentQuests = useSelector(
        (state) => state.worldState.quests
    );

    const health = useSelector((state) => state.playerWorld.Health);

    const canFight =
        health > 0 &&
        creaturesObtained.tier1.length >= 4 &&
        creaturesObtained.tier2.length >= 2;


    const allQuests = {
        EnterTheTemple: {
            startCondition: !Object.keys(WorldCurrentQuests ?? {}).includes('EnterTheTemple'),
            endCondition: (creaturesObtained.tier1.length > 3 && creaturesObtained.tier2.length > 1),
            initialObjective: 'Equip 4 Tier 1 creatures and 2 Tier 2 creature to enter the temple',
            reward: '',
            waitingBranch: 'standard',
            completedBranch: 'EnterOrNot',
        },
        DefeatTempleGuardian: {
            startCondition: WorldCurrentQuests.EnterTheTemple?.status === 'complete',
            endCondition: enemiesDefeated.includes('TempleGuardian'),
            initialObjective: 'Defeat the Temple Guardian',
            reward: '',
            completedBranch: 'GuardianDefeated',
        },
    };

    useEffect(() => {
        const answers = Object.values(event?.optionsChosen ?? {});
        if(answers.includes('Proceed') && 
            answers.includes('continue')&&
            WorldCurrentQuests.DefeatTempleGuardian?.questStatus != 'complete'
            && canFight
            ){
                navigate('/game/stage1/templecorridor');
                if(worldCurrentStage === 'Stage1Started'){ 
                    dispatch(worldStateActions.nextStage({
                        StageName: 'Stage1TempleCorridor',
                        StageNumber: currentWorldStageLevel,
                    }));}
        }
    }, [event, WorldCurrentQuests])


    function testTempleStatus(WorldCurrentQuestsVar){
        if(WorldCurrentQuestsVar){
            if(WorldCurrentQuestsVar.DefeatTempleGuardian?.questStatus != 'complete'){
                return <>
                            <DialogManager
                                characterName={characterName}
                                characterImage={characterImage}
                                mapImage={templeFacade}
                                eventName={eventName}
                                characterScript={characterScript}
                            />
                            <QuestManager
                                eventName={eventName}
                                allQuests={allQuests}
                            />
                        </>
            } else {
                return (
                    <button
                      className="TempleButton Stage1MapButton"
                      onClick={() => navigate('/game/stage1/templecorridor')}
                    >
                      <img src={templeFacade} alt="" />
                      <span>{characterName}</span>
                    </button>
                  );
            }
        }
    }

    return (
        <div id="Temple">
            {testTempleStatus(WorldCurrentQuests)}
        </div>
    );
}

export default Temple;