import NPC from '../../../NPC';
import './Vizir.css';

export const vizirRuneRewardQuestId = 'VizirRuneReward';

const VizirChar = {
  id: 'Vizyr',
  name: 'Vizyr',

  dialogue: {
    standard: [
        "Interesting, I did feel a weird presence in the castle...",
      "but you from all people?",
      'Wasn\'t the shame in your village enough?',
      'Couldn\'t you just accept the mercy we gave you and move on?',
      'Well, that\'s a shame,',
      {
        text: 'I guess we will have to end this here.',
        fight: '...',
      },
    ],
    CONGRATULATIONS: [
      {
        text: 'If you think you won, what awaits you is worse than...',
        options: ["I know what awaits me"],
      },
      {
        text: "Take one of my runes. It won't change what's waiting for you.",
        claimReward: true,
      },
    ],
  },

  battle: {
    enemyId: 'VizyrBoss',
    difficulty: 'hard',
  },

  quest: {
    id: 'VizirEncounter',
    objective: 'Defeat the Vizyr',
    reward: 'Crawler',
    completedBranch: 'CONGRATULATIONS',
    rewardChoice: {
      questId: vizirRuneRewardQuestId,
      objective: 'Claim a rune from the Vizyr',
      options: {
        'Claim Hydra Rune': 'Hydra',
        'Claim Fenrir Rune': 'Fenrir',
      },
    },
  },
};

export default function Vizir() {
  return <NPC character={VizirChar} />;
}