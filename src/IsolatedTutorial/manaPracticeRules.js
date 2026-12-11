// Rules from the Red Mana Charge Challenge. This practice state is local.
export const sigilNames = ['You', 'Sigil I', 'Sigil II'];
const values = [0, 1, 2, 3, 4, 5, 6];
const limits = [12, 13, 14];

export function createManaPractice() {
  return {
    limit: limits[Math.floor(Math.random() * limits.length)],
    platforms: [[], []],
    hands: sigilNames.map(() => [...values]),
    scores: sigilNames.map(() => 0),
    turn: 0,
    lastMove: null,
  };
}

export function total(tokens) {
  return tokens.reduce((sum, value) => sum + value, 0);
}

export function placeToken(game, participant, value, platformIndex) {
  const platform = game.platforms[platformIndex];
  if (game.turn !== participant || participant === null || !platform ||
      !game.hands[participant].includes(value)) return game;

  const nextPlatform = [...platform, value];
  const overflow = total(nextPlatform) > game.limit;
  const penalty = overflow ? platform.length : 0;
  const hands = game.hands.map((hand, index) => index === participant
    ? hand.filter((token) => token !== value) : hand);
  return {
    ...game,
    platforms: game.platforms.map((tokens, index) => index === platformIndex
      ? (overflow ? [] : nextPlatform) : tokens),
    hands,
    scores: game.scores.map((score, index) => index === participant ? score + penalty : score),
    turn: hands.every((hand) => hand.length === 0) ? null : (participant + 1) % sigilNames.length,
    lastMove: { participant, value, platformIndex, overflow, penalty },
  };
}

export function playSigil(game) {
  const [left, right] = game.platforms.map(total);
  const platformIndex = left <= right ? 0 : 1;
  const hand = game.hands[game.turn];
  const safe = hand.filter((value) => Math.min(left, right) + value <= game.limit);
  const choices = safe.length ? safe : hand;
  const value = safe.length && Math.random() <= 0.5
    ? Math.max(...safe) : choices[Math.floor(Math.random() * choices.length)];
  return placeToken(game, game.turn, value, platformIndex);
}
