// MODALITÀ DEMO - VERSIONE PUBBLICA
// Utilizza l'array locale per non dipendere dal backend.


import { useEffect, useState } from "react";
import gamesData from "../data/games";

function useGames() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setGames(gamesData);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { games, loading, error };
}

export default useGames;


