export const SAVE_SLOTS = [1,2,3];

const SAVE_VERSION = 1;

const slotKey = (slot) => `summoner-card-fight:save:${slot}`;

function isWorldScene(path) {
    return (
        typeof path === 'string' && 
        /^\/game\/stage[123](?:\/[a-z0-9-]+)*\/?$/.test(path) &&
        !path.split('/').some((part) => part.startsWith('manachallenge') || part === 'warroomchallenge',
        )
    );
}

export function canSaveGame(scenePath, state) {
    const dialog = state.playerWorld.dialogScreen;

    return (
        isWorldScene(scenePath) &&
        state.battle.status === 'idle' &&
        !dialog.title &&
        !dialog.message
    );
}


export function writeSlot(slot, scenePath, state) {
    if(!canSaveGame(scenePath, state)){
        throw new Error('Save from a world scene with the dialog closed.');
    }

    const { playerWorld, worlsState, shop } = state;

    const save = {
        version: SAVE_VERSION,
        savedAt: Date.now(),
        scenePath,
        world: { playerWorld, worldState, shop },
    };


    localStorage.setItem(slotKey(slot), JSON.stringify(save));

}


export function readSlot(slot){
    try {
        const raw = localStorage.getItem(slotKey(slot));
        if (raw === null) return {slot, status: 'empty'};

        const data = JSON.parse(raw);
        const validWorld = ['playerWorld', 'worldState', 'shop'].every((key) => {
            const value = data?.world?.[key];
            return value && typeof value === 'object' && !Array.isArray(value);
        });

        if(data?.version === SAVE_VERSION &&
            Number.isFinite(data.savedAt) &&
            isWorldScene(data.scenePath) &&
            validWorld
        ){
            return { slot, status: 'ready', data };
        }
    } catch {
        return { slot, status: 'unavailable' };
    }

    return { slot, status: 'unavailable' };
}

