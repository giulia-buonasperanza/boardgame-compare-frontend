// MODALITÀ API - VERSIONE SVILUPPO
// Recupera i giochi dal backend Boolean.
// La lista viene arricchita con i dettagli dei singoli giochi
// tramite Promise.all, per recuperare anche le immagini.


const API_URL = "http://localhost:3001/games";

// Recupera la lista sintetica dei giochi
export async function fetchGames() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Errore nel recupero dei giochi");
  }

  return await response.json();
}

// Recupera i dettagli di un singolo gioco
export async function fetchGameById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Errore nel recupero del gioco");
  }

  const data = await response.json();

  return data.game;
}