
import { useEffect, useState } from "react";
import {
  fetchGames,
  fetchGameById,
} from "../services/gamesService";

const API_URL = "http://localhost:3001/games";

function useGames() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadGames() {
      try {
        // 1. Recuperiamo la lista sintetica
        const gamesList = await fetchGames();

        // 2. Recuperiamo contemporaneamente i dettagli di ogni gioco
        const gameDetails = await Promise.all(
          gamesList.map((game) => fetchGameById(game.id))
        );

        // 3. Aggiungiamo l'immagine a ogni gioco della lista
        const catalog = gamesList.map((game, index) => ({
          ...game,
          image: gameDetails[index]?.image ?? "",
        }));

        console.log("Catalogo completo:", catalog);
        setGames(catalog);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadGames();
  }, []);

  return { games, loading, error };
}

export default useGames;
