import { Link, useParams } from 'react-router-dom';
import TutorialScreen from './TutorialScreen';
import WorldTutorial from './WorldTutorial';
import ManaTutorial from './ManaTutorial';
import { tutorialScenarios } from './tutorialScenarios';
import './TutorialPortal.css';

const arenaPractice = {
  ...tutorialScenarios.playtest,
  returnTo: '/tutorial',
  exitLabel: 'Back to tutorials',
};

const lessons = [
  { path: 'playtest', title: 'Card Battle', copy: 'Charge mana, summon creatures and fight a full match against the AI.' },
  { path: 'world', title: 'Explore the World', copy: 'Speak to a villager, complete a quest and add its reward to your team.' },
  { path: 'mana', title: 'Sigil Break Minigame', copy: 'Manage two platforms and outlast two sigils in the Red challenge.' },
];

export default function TutorialPortal() {
  const { scenarioId } = useParams();

  if (scenarioId === 'world') return <WorldTutorial />;
  if (scenarioId === 'mana') return <ManaTutorial />;
  if (scenarioId === 'playtest') return <TutorialScreen scenario={arenaPractice} />;
  if (scenarioId) return <TutorialScreen />;

  return (
    <main className="PracticePage PracticeHub">
      <div className="PracticeContent">
        <h1>Tutorials</h1>
        <div className="PracticeLessonList">
          {lessons.map(({ path, title, copy }) => (
            <Link className="PracticeLessonLink" key={path} to={`/tutorial/${path}`}>
              <h2>{title}</h2>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
        <Link className="PracticeButton" to="/">Back to main menu</Link>
      </div>
    </main>
  );
}
