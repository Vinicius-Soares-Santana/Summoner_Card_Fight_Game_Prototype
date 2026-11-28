import React from 'react';
import { useSelector } from 'react-redux';
import QuestManager from '../../../QuestManager';
import DialogManager from '../../../DialogManager';
import characterImage from '../../../../Images/Stage1/villager-portrait.webp';
import characterSprite from '../../../../Images/Stage1/villager.webp';
import './Villager1.css';

const characterName = 'Villager';
const eventName = 'TakToVillager1';


const characterScript = {
    standard: {
        1: {
            ramification: false,
            Ok: {
                message: 'I\'m waiting to see the visyr, they say he can heal anyone',
                status: 'idle',
                options: [],
                proceedStep: false,
                branch: 'standard',
            },
        },
    },
       
};

function Villager1() {
    const worldStats = useSelector((state) => state.worldState.currentWorldStage)
    const event = useSelector(
        (state) => state.worldState.worldEvents[eventName]
    );

    return (
        <div id="Villager1">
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

export default Villager1;