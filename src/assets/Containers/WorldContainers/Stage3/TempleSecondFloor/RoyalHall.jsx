import NextSceneButton from '../../../NextSceneButton';
import ScenePiece from '../../ScenePiece';
import './Stage3RoomViewport.css';

export default function RoyalHall() {
  return (
    <div
      className="Stage3RoomViewport Stage3RoomViewport--vertical RoyalHall"
      role="region"
      aria-label="Royal Hall"
      tabIndex={0}
    >
      <section className="SceneGrid TempleRoom">
        <ScenePiece at="E7" cols={8} rows={3}>
          <h1>Royal Hall</h1>
        </ScenePiece>

        <ScenePiece at="G12" cols={4} rows={2}>
          <NextSceneButton destination="/game/stage3" buttonText="Main Hall" />
        </ScenePiece>
      </section>

      <section className="SceneGrid TempleRoom">
        <ScenePiece at="E7" cols={8} rows={3}>
          <h2>Throne</h2>
        </ScenePiece>
      </section>
    </div>
  );
}
