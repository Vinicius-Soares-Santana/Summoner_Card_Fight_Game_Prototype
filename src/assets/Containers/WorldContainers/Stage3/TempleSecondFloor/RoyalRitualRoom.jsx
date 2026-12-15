import NextSceneButton from '../../../NextSceneButton';
import ScenePiece from '../../ScenePiece';
import Sorcerer1 from '../Characters3/Sorcerer1';
import Sorcerer2 from '../Characters3/Sorcerer2';
import Sorcerer3 from '../Characters3/Sorcerer3';
import RoyalGuardEncounter from './RoyalGuardEncounter';
import './Stage3RoomViewport.css';

export default function RoyalRitualRoom() {
  return (
    <div
      className="Stage3RoomViewport Stage3RoomViewport--horizontal RoyalRitualRoom"
      role="region"
      aria-label="Royal Ritual Room"
      tabIndex={0}
    >
      <section className="SceneGrid TempleRoom">
        <ScenePiece at="E7" cols={8} rows={3}>
          <h1>Royal Ritual Room</h1>
        </ScenePiece>

        <ScenePiece at="M8" cols={4} rows={2}>
          <NextSceneButton destination="/game/stage3" buttonText="Main Hall" />
        </ScenePiece>

        <ScenePiece at="B9" cols={2} rows={3}>
          <Sorcerer1 />
        </ScenePiece>

        <ScenePiece at="C10" cols={2} rows={3}>
          <Sorcerer2 />
        </ScenePiece>

        <ScenePiece at="G12" cols={2} rows={3}>
          <Sorcerer3 />
        </ScenePiece>

        <ScenePiece at="I10" cols={2} rows={3}>
          <RoyalGuardEncounter />
        </ScenePiece>
      </section>

      <section className="SceneGrid TempleRoom">
        <ScenePiece at="C3" cols={4} rows={2}>
          <NextSceneButton destination="/game/stage3/vizierroom" buttonText="Vizier’s Room" />
        </ScenePiece>
      </section>
    </div>
  );
}
