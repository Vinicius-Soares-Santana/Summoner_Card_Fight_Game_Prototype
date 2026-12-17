import './TierProgress.css';

const MANA_PER_TIER = 35;

export default function TierProgress({ tier, totalMana }) {
  if (tier >= 3) {
    return <div className="TierProgress TierProgress--max">Tier 3 · MAX</div>;
  }

  const nextTier = tier + 1;
  const tierStart = tier === 1 ? 0 : tier * MANA_PER_TIER;
  const manaNeeded = nextTier * MANA_PER_TIER - tierStart;
  const manaProgress = totalMana - tierStart;
  const percentage = (manaProgress / manaNeeded) * 100;

  return (
    <div
      className="TierProgress"
      role="progressbar"
      aria-label={`Progress to Tier ${nextTier}`}
      aria-valuemin={0}
      aria-valuemax={manaNeeded}
      aria-valuenow={manaProgress}
    >
      <span
        className="TierProgressFill"
        style={{ width: `${percentage}%` }}
        aria-hidden="true"
      />
      <span className="TierProgressText">
        Tier {nextTier} · {manaProgress} / {manaNeeded}
      </span>
    </div>
  );
}