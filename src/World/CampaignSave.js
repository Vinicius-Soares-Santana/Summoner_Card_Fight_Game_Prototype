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
    const dialog = state.payerWorld.dialogScreen;

    return (
        isWorldScene(scenePath) &&
        state.battle.status === 'idle' &&
        !dialog.title &&
        !dialog.message
    );
}
