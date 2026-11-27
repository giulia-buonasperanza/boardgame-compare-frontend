
 // MODALITÀ DEMO - VERSIONE PUBBLICA
// Recupera un singolo gioco dall'array locale.

import { useEffect, useState } from "react";
import gamesData from "../data/games";

function useGameId(id) {
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const selectedGame = gamesData.find(
        (game) => game.id === Number(id)
      );

      setGame(selectedGame ?? null);
    } catch (error) {
      setError(error.message);
      setGame(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  return { game, loading, error };
}

export default useGameId;
