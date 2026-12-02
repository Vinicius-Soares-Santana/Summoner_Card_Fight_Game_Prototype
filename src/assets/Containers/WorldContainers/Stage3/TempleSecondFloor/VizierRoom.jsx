import NextSceneButton from '../../../NextSceneButton';
import ScenePiece from '../../ScenePiece';
import RoyalGuardEncounter from './RoyalGuardEncounter';

export default function VizierRoom() {
  return (
    <div className="SceneGrid TempleRoom VizierRoom">
      <ScenePiece at="E7" cols={8} rows={3}>
        <h1>Vizier’s Room</h1>
      </ScenePiece>

      <ScenePiece at="I10" cols={2} rows={3}>
        <RoyalGuardEncounter />
      </ScenePiece>

      <ScenePiece at="I14" cols={4} rows={2}>
        <NextSceneButton destination="/game/stage3/royal-ritual-room" buttonText="Royal Ritual Room" />
      </ScenePiece>
    </div>
  );
}
