import { configureStore } from '@reduxjs/toolkit';
import playerReducer from '../store/PlayerSlice';
import creatureCardReducer from '../store/CreatureCardSlice';
import tableSliceReducer from '../store/TableSlice';
import cardSlotCursorReducer from '../store/CardSlotCursor';
import tableReducer from '../store/HandSlice';
import cardAttackCursorReducer from '../store/CardAttackCursor';
import turnReducer from '../store/TurnSlice';
import effectsReducer from '../store/EffectsSlice';
import cemeteryReducer from '../store/CemeterySlice';
import battleReducer from '../store/BattleSlice';
import playerWorldReducer from '../store/WorldSlices/PlayerWorldSlice';
import WorldStateReducer from '../store/WorldSlices/WorldStateSlice';
import ShopReducer from '../store/WorldSlices/ShopWorldSlice';
import { withBattleReducer } from '../store/battleReducerCombined';

export const createTutorialStore = () => configureStore({
  devTools: false,
  reducer: withBattleReducer({
    player: playerReducer,
    creatureCard: creatureCardReducer,
    table: tableSliceReducer,
    cardslotcursor: cardSlotCursorReducer,
    hand: tableReducer,
    cardattackcursor: cardAttackCursorReducer,
    turn: turnReducer,
    effects: effectsReducer,
    cemetery: cemeteryReducer,
    playerWorld: playerWorldReducer,
    battle: battleReducer,
    worldState: WorldStateReducer,
    shop: ShopReducer,
  }),
});

