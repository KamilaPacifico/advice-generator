import { useState, useEffect } from "react";
import dice from "./assets/icon-dice.svg";
import dividerDesktop from "./assets/pattern-divider-desktop.svg";
import dividerMobile from "./assets/pattern-divider-mobile.svg";

function App() {
  const [advice, setAdvice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  async function getAdvice() {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`https://api.adviceslip.com/advice?t=${Date.now()}`);
      const data = await res.json();
      setAdvice(data.slip);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getAdvice();
  }, []);

  return (
    <main className="card">
  <div key={advice?.id}>
    <p className="card__id">ADVICE #{advice?.id}</p>

    {error ? (
      <p className="card__text">Não foi possível carregar o conselho.</p>
    ) : (
      <blockquote className="card__text" aria-live="polite">
        “{advice?.advice}”
      </blockquote>
    )}
  </div>

  <picture>
    <source media="(min-width: 600px)" srcSet={dividerDesktop} />
    <img className="card__divider" src={dividerMobile} alt="" />
  </picture>

  <button
    className="card__button"
    onClick={getAdvice}
    disabled={loading}
    aria-label="Get new advice"
  >
    <img src={dice} alt="" />
  </button>
</main>
  );
}

export default App;