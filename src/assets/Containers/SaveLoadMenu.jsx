import react, { useState } from 'react';
import { useDispatch, useSelector, useStore } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { SAVE_SLOTS, canSaveGame, readSlot, writeSlot, } from '../../World/CampaignSave';
import { CardsList } from '../CardsList';
import villageImage from '../Images/Stage1/Stage1MainBackground.png';
import mazeImage from '../Images/Stage1/Maze/path-up.png';
import templeImage from '../Images/Stage2/BossGate/boss-gate-background.png';
import upperTempleImage from '../Images/Stage2/BossGate/BossGate_Open.png';
import './SaveLoadMenu.css';



const stages = {
stage1: { name: 'Stage 1', image: villageImage },
stage2: { name: 'Stage 2', image: templeImage },
stage3: { name: 'Stage 3', image: upperTempleImage },
};

const scenes = {
'/game/stage1/maze': { name: 'Labyrinth', image: mazeImage },
'/game/stage2/kitchen': { name: 'Kitchen' },
'/game/stage2/bossgate': { name: 'Temple Gate' },
'/game/stage3/warroom': { name: 'War Room' },
'/game/stage3/royalritualroom': { name: 'Royal Ritual Room' },
'/game/stage3/royalhall': { name: 'Royal Hall' },
};

function isCollectible(name) {
    const card = CardsList[name];
  
    return Boolean(
      card && !card.nightmareOnly && card.tier >= 1 && card.tier <= 3
    );
  }

const totalCreatures = Object.keys(CardsList).filter(isCollectible).length;

function SaveSlotPreview({ data }) {
    const path = data.scenePath.replace(/\/+$/, '');
    const [, , stageKey, roomKey] = path.split('/');
    const stage = stages[stageKey];
    const scene = scenes[path];

    const roomName = scene?.name ?? (
        roomKey
        ? roomKey.replaceAll('-', ' ').replace(/^./, (letter) => letter.toUpperCase())
        : 'Main Hall'
    );

    const player = data.world.playerWorld;
    const creatureNames = Array.isArray(player.availableCreatures)
        ? player.availableCreatures
        : [];
    const ownedCreatures = new Set(creatureNames.filter(isCollectible)).size;

    return (
        <div className="SaveSlotPreview">
            <img src={scene?.image ?? stage.image} alt="" loading="lazy" />
            <p><strong>{stage.name} · {roomName}</strong></p>
            <p>{new Date(data.savedAt).toLocaleString()}</p>

            <ul>
                <li>Gold: {player.Gold ?? '—'}</li>
                <li>HP: {player.Health ?? '—'} / {player.MaxHealth ?? '—'}</li>
                <li>Runes: {ownedCreatures} / {totalCreatures}</li>
                <li>Items: {player.Items?.length ?? 0}</li>
            </ul>
        </div>
    );
}



export default function SaveLoadMenu({scenePath = null}){
    const store = useStore();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const canSave = useSelector((state) => canSaveGame(scenePath, state));
    const [slots, setSlots] = useState(() => SAVE_SLOTS.map(readSlot));
    const [message, setMessage] = useState('');

    function save(slot) {
        const occupied = readSlot(slot).status !== 'empty';
        if(occupied && !window.confirm(`Overwrite slot ${slot}?`)) return;

        try {
            writeSlot(slot, scenePath, store.getState());
            setSlots(SAVE_SLOTS.map(readSlot));
            setMessage(`Saved in slot ${slot}.`);
        } catch(error){
            setMessage(error.message);
        }
    }

    function load(slot){
        const entry = readSlot(slot);

        if(entry.status !== 'ready'){
            setMessage(`This save could not be loaded.`);
            return;
        }

        if (scenePath && !window.confirm('Replace your current progress?')) return;

        dispatch({ type: 'campaign/load', payload: entry.data });
        navigate(entry.data.scenePath, {
            replace: true,
            state: { campaignLoaded: true },
        });
    }

    return (
        <section className="SaveLoadMenu">
            <h2>Save / Load</h2>

            {slots.map(({ slot, status, data }) => (
                <div key={`SaveSlot${slot}`} className="SaveSlot">
                    <h3> Slot {slot}</h3>

                    {status === 'ready' ? (
                    <SaveSlotPreview data={data} />
                    ) : (
                    <p>{status === 'empty' ? 'Empty' : 'Save unavailable'}</p>
                    )}


                    {scenePath && (
                        <button disabled={!canSave} onClick={()=> save(slot)}>
                            Save
                        </button>
                    )}

                    <button disabled={status !== 'ready'} onClick={() => load(slot)}>
                        Load
                    </button>

                </div>
            ))}

            <p role="status">{message}</p>

            {!scenePath && <button onClick={() => navigate('/')}>Back</button>}

        </section>
    )

}
