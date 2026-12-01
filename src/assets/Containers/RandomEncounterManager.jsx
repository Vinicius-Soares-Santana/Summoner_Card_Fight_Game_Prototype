import react, { useEffect } from 'react';

import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { CardsList } from '../CardsList';
import { playerWorldActions } from '../../store/WorldSlices/PlayerWorldSlice';
import { worldStateActions } from '../../store/WorldSlices/WorldStateSlice';
import { upgradeShop } from '../../World/worldActions';
import { startCampaignBattle } from '../../Battle/battleActions';
import DialogManager from './DialogManager';

import './RandomEncounterManager.css';


function RandomEncounterManager(props){

    const currentWorldStage = useSelector((state) => state.worldState.currentWorldStage);
    const currentWorldLevel = useSelector((state) => state.worldState.worldCurrentLevel);
    const PlayerCurrentApperance = useSelector((state) => state.playerWorld.Appearance);
    
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const ChanceAjuster = 0.3;

    const RandomGuardImages = import.meta.glob('../Images/RandomGuards/*.png', {
        eager: true,
        query: '?url',
        import: 'default',
    });

    const ArenaStatus = useSelector(
        (state) => state.battle.status
    );

    const randonEncounterSetter = Math.random();

    const listOfGuards = [
        'templeLookout',
        'templeBroodkeeper',
        'templeBulwark',
        'templeStoneEye',
        'templeMirrorGuard',
        'templeLanternKeeper',
        'templeGraveKeeper',
        'templeBloodTithe',
        'templeSoulJailer',
        'templeRoyalCollector',]


    const enemiesToUse = props.listOfEnemies ?? listOfGuards;


    const selectedGuard = enemiesToUse[(Math.floor(Math.random()*enemiesToUse.length))]

    const guardImgLink = RandomGuardImages[`./Images/Runes/${selectedGuard}.png`] ?? '';

    useEffect(() => {
        if(randonEncounterSetter < ChanceAjuster && PlayerCurrentApperance !== 'ceremonial' && ArenaStatus == 'idle'){

            dispatch(playerWorldActions.changeDialog({
                image: '',
                title: 'Encounter',
                message: 'You were spoted by a guard.',
                eventName: '',
                options: [],
                proceedStep: false,
                }));

            const timerEncounter = setTimeout(()=>{
                
                const result = dispatch(startCampaignBattle(selectedGuard));
                if (!result.ok) { return; }

                dispatch(playerWorldActions.changeDialog(null));
            
                navigate('/arena');
    
            }, 5000);

            return () => clearTimeout(timerEncounter);
            
        }
    }, [navigate]);

    if(randonEncounterSetter < ChanceAjuster){
        return (
            <div className="RandomEncounterManager" >
                <img src={guardImgLink} alt={selectedGuard} />
            </div>
            )
    }
}

export default RandomEncounterManager;