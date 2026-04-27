import { useState } from "react";
import "./App.css";

const lifeRealms = [
  {
    id: "body-care",
    name: "Body Care",
    definition:
      "Physical health, sleep, movement, food, hydration, energy, and basic care.",
  },
  {
    id: "emotional-balance",
    name: "Emotional Balance",
    definition:
      "Stress, self-awareness, regulation, coping, resilience, and mental wellbeing.",
  },
  {
    id: "mind-growth",
    name: "Mind Growth",
    definition:
      "Learning, curiosity, creativity, mental stimulation, and skill-building.",
  },
  {
    id: "social-connection",
    name: "Social Connection",
    definition:
      "Friends, coworkers, acquaintances, extended family, and community relationships.",
  },
  {
    id: "home-environment",
    name: "Home & Environment",
    definition:
      "Your physical space, comfort, safety, organization, and daily surroundings.",
  },
  {
    id: "money-stability",
    name: "Money Stability",
    definition:
      "Budgeting, bills, planning, financial stress, and practical money management.",
  },
  {
    id: "purpose-meaning",
    name: "Purpose & Meaning",
    definition:
      "Values, identity, direction, spirituality, meaning, and feeling connected to something bigger.",
  },
  {
    id: "work-contribution",
    name: "Work & Contribution",
    definition:
      "Paid work, school, caregiving, volunteering, homemaking, activism, and how you contribute.",
  },
];

function App() {
  const [scores, setScores] = useState({});

  function handleScoreChange(realmId, score) {
    setScores({
      ...scores,
      [realmId]: score,
    });
  }

  return (
    <main className="app">
      <section className="hero">
        <h1>LifeQuest</h1>
        <p>
          A practical wellbeing quest-builder where users assess core life
          domains, choose tiny real-world objectives, and build healthier
          patterns one quest at a time.
        </p>
      </section>

      <section className="realm-grid">
        {lifeRealms.map((realm) => (
          <article className="realm-card" key={realm.id}>
            <h2>{realm.name}</h2>
            <p>{realm.definition}</p>

            <div className="score-buttons">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((score) => (
                <button
                  key={score}
                  className={
                    scores[realm.id] === score
                      ? "score-button selected"
                      : "score-button"
                  }
                  onClick={() => handleScoreChange(realm.id, score)}
                >
                  {score}
                </button>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;