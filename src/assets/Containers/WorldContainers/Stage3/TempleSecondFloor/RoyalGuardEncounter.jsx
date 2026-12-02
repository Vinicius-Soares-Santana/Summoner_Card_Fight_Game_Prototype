import RandomEncounterManager from '../../../RandomEncounterManager';

const royalGuardIds = [
  'royalCrossbowGuard',
  'royalTitheGuard',
  'royalShieldGuard',
  'royalMirrorGuard',
  'royalCryptGuard',
  'royalVenomGuard',
  'royalExecutioner',
  'royalManaInquisitor',
];

export default function RoyalGuardEncounter() {
  return <RandomEncounterManager listOfEnemies={royalGuardIds} />;
}
