import { CardsList } from './ActionConnections';
import { EnemiesList, DifficultyPresets } from '../assets/EnemiesList';
import { getLegalActions, validateAction, sideOf, handOf, otherPlayer, teamNames } from './battleRules';
import { playAction } from './battleActions';

function scoreAction(state, playerId, action, enemy, profile) {
  const mine = state.player[playerId];
  const opponent = otherPlayer(playerId);
  const enemyHP = state.player[opponent].health;
  const allies = state.table[sideOf(playerId)].map((id) => state.creatureCard[id]);
  const enemies = state.table[sideOf(opponent)].map((id) => state.creatureCard[id]);
  const myTable = state.table[sideOf(playerId)];
  const myHand = state.hand[handOf(playerId)];
  if (action.type === 'PASS') return 0;
  if(action.type === 'CHARGE' && !myTable.some((spaceValue) => spaceValue !== null) 
      && !myHand.some((spaceValue) => spaceValue !== null)) return action.amount * 10 + (enemy.health - action.amount) * 10;

  if(action.type === 'CHARGE') return action.amount * 0.5 + 2;
  

  if (action.type === 'SUMMON') {
    const c = CardsList[action.name];
    const preference = (c.group ?? []).filter((g) => enemy.preferredGroups.includes(g)).length;
    let score = 5 + c.cardAttack + c.cardLife * c.cardDefense / 6 - c.manaCost / 5;
    score += preference * profile.groupBonus;
    if (c.name === 'Goblin') score += allies.filter((a) => a?.name === 'Goblin').length * 8;
    if (c.name === 'Paladin') score += allies.filter((a) => a && a.cardDefense < 3).length * 5;
    if (c.name === 'Fairy') score += allies.filter((a) => a?.status === 'normal').length * 3;
    if (c.name === 'Traitor') score += allies.filter((a) => a?.cardHealth < a?.cardHealth/5).length * 3;
    if (c.name === 'KingOfSpades') {
      score += (mine.health + mine.mana - c.manaCost) / 2;
      if (enemies.some((e) => e && e.cardAttack / c.cardDefense >= c.cardLife)) score -= 35;
    }
    if (c.name === 'Fenrir') score += mine.health >= enemyHP ? 15 : -15;
    return score;
  }

  if (action.type === 'PLACE') {
    const c = state.creatureCard[action.creatureId];
    const pos  = action.position;
    let score = 5;
    const left = allies[pos - 1];
    const right = allies[pos + 1];
    const front = enemies[pos];

    if (!myTable.some((spaceValue) => spaceValue !== null)) score += 200 + (1000/c.manaCost);

    for (const neighbor of [left, right].filter(Boolean)) {
      if (neighbor.name === 'Paladin' && c.cardDefense < 3) score += 12;
      if (c.name === 'Paladin' && neighbor.cardDefense < 3) score += 12;
      if (c.name === 'Fairy' && neighbor.status === 'normal') score += 8;
      if (c.name === 'Traitor' && neighbor.status == 'normal') score -= 10;
      if (c.name === 'Traitor' && neighbor.group.includes('DeathValue') && left?.name == c.name ||
            c.name === 'Traitor' && neighbor.group.includes('DeathValue') && left == null) score += 5
      if (c.name === 'Traitor' && neighbor.group.includes('DeathValue') && enemy.preferredGroups.includes('DeathValue') && left?.name == neighbor.name && neighbor.status == 'normal' ||
            c.name === 'Traitor' && neighbor.group.includes('DeathValue') && enemy.preferredGroups.includes('DeathValue') && left == null && neighbor.status == 'normal') score += 20;
      if (c.name === 'Traitor' && neighbor.cardLife < Math.min(CardsList[neighbor.name].cardLife/4, 5) && left?.name == neighbor.name && neighbor.status == 'normal' ||
            c.name === 'Traitor' && neighbor.cardLife < Math.min(CardsList[neighbor.name].cardLife/4, 5) && left == null && neighbor.status == 'normal') score += 20;
    }
    if (front) {
      score += Math.min(c.cardAttack / front.cardDefense, front.cardLife);
      if (front.cardAttack / c.cardDefense >= c.cardLife) score -= 8;
      if(['Basilisk', 'Hydra', 'Mimic', 'Raider'].includes(c.name)) score += 10;
    }
    return score;
  }

  if (action.type === 'ATTACK') {
    if (action.direct) return enemyHP <= 20 ? 10000 : 30;
    const attacker = state.creatureCard[action.attackerId];
    let score = 0;
    let deathCosts = 0;
    for (const id of action.targetIds) {
      const target = state.creatureCard[id];
      const damage = attacker.cardAttack / target.cardDefense;
      score += Math.min(damage, target.cardLife);
      if (damage < target.cardLife) continue;
      deathCosts += target.manaCost;
      score += 15 + target.manaCost * 2;
      if (target.name === 'Fenrir') score += 40;
      if (target.name === 'Crawler') score -= attacker.cardLife * attacker.cardDefense / 2;
      if (target.name === 'Hydra' && target.status === 'normal') score -= 15;
    }
    if (deathCosts >= enemyHP) score += 10000;
    return score;
  }
  return 0;
}

export function chooseAIAction(state, playerId, rng = Math.random) {
  const controller = state.battle?.participants[playerId]?.controller;
  if(controller?.type !== 'ai') return null;
  const enemy = EnemiesList[controller.enemyId];
  const profile = DifficultyPresets[controller.difficulty];
  const myTable = state.table[sideOf(playerId)];
  const actions = getLegalActions(state, playerId);
  if (actions.length === 0) return null;

  if(['initialState', 'End'].includes(state.turn.stage) && state.table[sideOf(playerId)].includes(null)){
    const player = state.player[playerId];
    const names = teamNames(state.battle.participants[playerId].team).filter((name) => CardsList[name].tier <= player.manaTier && !(CardsList[name].tier === 3 && state.battle.usedTier3[playerId].includes(name)));
    if (names.length){
      const cheapest = Math.min(...names.map((name) => CardsList[name].manaCost));
      const goal = Math.max(cheapest, player.manaTier >= 2 ? 20 : 10);
      const amount = Math.max(0, Math.floor(Math.min(
        goal - player.mana, player.health - profile.minimumHealth,
      )));
      const charge = { type: 'CHARGE', amount };
      if (validateAction(state, playerId, charge)) actions.push(charge);
    }
  }

  if (rng() < profile.mistakeChance && myTable.some((spaceValue => spaceValue !== null))){
      let increasedActions = [];
      actions.forEach((actionOnList) => {
        let score = scoreAction(state, playerId, actionOnList, enemy, profile);
        score === 0 ? score = 1 : score;
        let numOfCopies = 2 +  Math.round(10/(1 + Math.max(0, score) / 10));
        actionOnList.type === 'PASS' ? numOfCopies = 1 : numOfCopies;
        for (let cop=0; cop < numOfCopies; cop++){
          increasedActions.push(actionOnList);
        }
      })
      if(increasedActions.length > 0){
        return increasedActions[Math.floor(rng() * increasedActions.length)]
      } else {
        return actions[Math.floor(rng() * actions.length)]
      }
      
    };
  let best = actions[0];
  let bestScore = -Infinity;
  let scoresList = [];
  let bestActionsList = [];
  let finalDecisionList = [];
  if(actions.length < 3){
    for (const action of actions){
      const score = scoreAction(state, playerId, action, enemy, profile);
      if (score > bestScore) { best = action; bestScore = score; }
    }
    return best
  } else {
    for (const action of actions){
      const score = scoreAction(state, playerId, action, enemy, profile);
      scoresList.push(score);
      bestActionsList.push(action);
    }
    const cuttingLimit =Math.max(scoresList.reduce((total, num) => total + num, 0)/(scoresList.length > 0 ? scoresList.length : 1), 0);
    bestActionsList = bestActionsList.filter((actionOnList) => scoreAction(state, playerId, actionOnList, enemy, profile) >= cuttingLimit ||  scoreAction(state, playerId, actionOnList, enemy, profile) == 0)
    if(bestActionsList.length > 0){
      for (const action of bestActionsList){
        let actionScore = scoreAction(state, playerId, action, enemy, profile)
        let numOfCopies = actionScore == 0 ? 1 : 2 + Math.max(Math.ceil(actionScore/5), 4);
        for (let cop=0; cop < numOfCopies; cop++){
          finalDecisionList.push(action);
        }
      }
      return finalDecisionList[Math.floor(rng() * finalDecisionList.length)]
    } else {
      for (const action of actions){
        const score = scoreAction(state, playerId, action, enemy, profile);
        if (score > bestScore) { best = action; bestScore = score; }
      }
      return best
    }
  }
  
}

export const runAIStep = (ticket) => (dispatch, getState) => {
  const state = getState();
  if (state.battle.id !== ticket.id || state.battle.revision !== ticket.revision || state.battle.status !== 'playing' || state.battle.resolving) return;
  const playerId = state.turn.sideTurn;
  const action = chooseAIAction(state, playerId);
  if (action) return dispatch(playAction(playerId, action, ticket));
}