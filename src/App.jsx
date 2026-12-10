
import { useEffect, useState } from "react";
import SearchInput from "./SearchInput.jsx";
import UniversityList from "./UniversityList.jsx";

const API_URL = "/api/universities?country=Peru";

function App() {
  const [universities, setUniversities] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUniversities() {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`La consulta falló (HTTP ${response.status}).`);
        }

        const data = await response.json();
        setUniversities(data);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(
            fetchError.message || "No se pudieron cargar las universidades.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchUniversities();
    return () => controller.abort();
  }, []);

  const filteredUniversities = universities.filter((university) =>
    university.name.toLowerCase().includes(searchText.trim().toLowerCase()),
  );

  return (
    <main>
      <h1>Universidades del Perú</h1>
      <SearchInput value={searchText} onChange={setSearchText} />

      {isLoading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p role="alert">Error al cargar las universidades: {error}</p>
      ) : (
        <UniversityList universities={filteredUniversities} />
      )}
      <footer>
        <p>&copy; Mejia Cruzado, Jezer Farid. U23239424</p>
      </footer>
    </main>
  );
}

export default App;
