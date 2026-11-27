// MODALITÀ API - VERSIONE SVILUPPO

import { useEffect, useState } from "react";
import { fetchGameById } from "../services/gamesService";

function useGameIdApi(id) {
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setGame(null);
      setLoading(false);
      setError(null);
      return;
    }

    async function fetchGame() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchGameById(id);
        setGame(data);
      } catch (error) {
        setError(error.message);
        setGame(null);
      } finally {
        setLoading(false);
      }
    }

    fetchGame();
  }, [id]);

  return { game, loading, error };
}
export default useGameIdApi;
