import React from 'react';
import { useSelector } from 'react-redux';
import QuestManager from '../../../QuestManager';
import DialogManager from '../../../DialogManager';
import characterImage from '../../../../Images/Stage1/guard-2-portrait.webp';
import characterSprite from '../../../../Images/Stage1/guard-2.webp';
import './Guard2.css';

const characterName = 'Guard';
const eventName = 'TalkToGuard2';


const characterScript = {
    standard: {
        1: {
            ramification: false,
            Ok: {
                message: 'Back off!',
                status: 'dialog',
                options: [],
                proceedStep: true,
            },
        },
        2: {
            ramification: false,
            Ok: {
                message: 'Wait, you look familiar...',
                status: 'idle',
                options: [],
                proceedStep: true,
                branch: 'standard',
            },
        
        },
    },
       
};

function Guard2() {
    const worldStats = useSelector((state) => state.worldState.currentWorldStage)
    const event = useSelector(
        (state) => state.worldState.worldEvents[eventName]
    );

    return (
        <div id="Guard2">
            <DialogManager
                characterName={characterName}
                characterImage={characterImage}
                mapImage={characterSprite}
                eventName={eventName}
                characterScript={characterScript}
            />
        </div>
    );
}

export default Guard2;