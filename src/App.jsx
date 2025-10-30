import React, { useState } from "react";
import "./App.css";

const traits = {
  physical: {
    skin: ["Dry", "Oily", "Balanced"],
    bodyBuild: ["Thin", "Muscular", "Heavy"],
    hair: ["Dry", "Oily", "Thick", "Thin"],
    eyes: ["Small", "Medium", "Large"],
  },
  mental: {
    mindset: ["Calm", "Intense", "Restless"],
    memory: ["Strong", "Average", "Forgetful"],
    emotions: ["Angry", "Anxious", "Content"],
  },
  habits: {
    diet: ["Hot/Spicy", "Cold/Fresh", "Sweet"],
    sleep: ["Deep", "Light", "Trouble Sleeping"],
    energy: ["Energetic", "Balanced", "Fatigued"],
  },
  environment: {
    weather: ["Warm", "Cool", "Moderate"],
    stress: ["Calm", "Irritable", "Anxious"],
  },
};

const doshaTraits = {
  Vata: ["Dry", "Thin", "Light", "Restless", "Forgetful", "Anxious", "Trouble Sleeping", "Warm", "Anxious"],
  Pitta: ["Oily", "Muscular", "Intense", "Angry", "Moderate", "Hot/Spicy", "Irritable", "Cool", "Energetic"],
  Kapha: ["Balanced", "Heavy", "Calm", "Content", "Deep", "Sweet", "Warm", "Calm", "Fatigued"],
};

const descriptions = {
  Vata: "You have dominant Vata traits — creative, energetic, but prone to anxiety and dryness. Keep warm and eat nourishing foods.",
  Pitta: "You have dominant Pitta traits — focused, strong, and passionate. Stay cool and avoid overheating or spicy foods.",
  Kapha: "You have dominant Kapha traits — calm, grounded, and steady. Stay active and avoid heavy or cold foods.",
};

export default function App() {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const handleSelect = (trait, value) => {
    setAnswers((prev) => ({
      ...prev,
      [trait]: value,
    }));
  };

  const analyzePrakriti = () => {
    const scores = { Vata: 0, Pitta: 0, Kapha: 0 };

    // count only selected answers
    Object.values(answers).forEach((ans) => {
      for (let dosha in doshaTraits) {
        if (doshaTraits[dosha].includes(ans)) {
          scores[dosha] += 1;
        }
      }
    });

    const order = ["Vata", "Pitta", "Kapha"];
    let dominant = order[0];
    let max = -1;
    for (let d of order) {
      if (scores[d] > max) {
        max = scores[d];
        dominant = d;
      }
    }

    setResult({ dosha: dominant, desc: descriptions[dominant], scores });
  };

  const resetForm = () => {
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="app-container">
      <div className="form-card">
        <h1 className="title">🌿 Prakriti (Body Constitution) Identifier</h1>

        {Object.entries(traits).map(([section, group]) => (
          <section key={section} className="section">
            <h2 className="section-title">{section} Traits</h2>
            <div className="traits-grid">
              {Object.entries(group).map(([trait, options]) => (
                <div key={trait} className="trait">
                  <label className="trait-label">
                    {trait.replace(/([A-Z])/g, " $1")}
                  </label>
                  <select
                    className="trait-select"
                    value={answers[trait] || ""}
                    onChange={(e) => handleSelect(trait, e.target.value)}
                  >
                    <option value="">Select</option>
                    {options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="button-row">
          <button className="submit-btn" onClick={analyzePrakriti}>Find My Prakriti</button>
          <button className="reset-btn" onClick={resetForm}>Reset</button>
        </div>

        {result && (
          <div className="result">
            <h2 className="result-title">Your Dominant Dosha: {result.dosha}</h2>
            <p className="result-desc">{result.desc}</p>
            <div className="scores">
              <div>Vata: {result.scores.Vata}</div>
              <div>Pitta: {result.scores.Pitta}</div>
              <div>Kapha: {result.scores.Kapha}</div>
            </div>

            <div className="reflection">
              <h3>Reflection</h3>
              <p>
                Notice how these traits match your daily habits and feelings.
                Small changes (diet, sleep, activity) can help balance your dominant dosha.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
