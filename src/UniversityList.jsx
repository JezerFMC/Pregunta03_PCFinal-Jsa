function UniversityList({ universities }) {
  if (universities.length === 0) {
    return <p>No se encontraron resultados</p>;
  }

  return (
    <ul>
      {universities.map((university) => {
        const website = university.web_pages?.[0];
        const key = website || university.domains?.[0] || university.name;

        return (
          <li key={key}>
            <h2>{university.name}</h2>
            {website ? (
              <a href={website} target="_blank" rel="noreferrer">
                {website}
              </a>
            ) : (
              <p>Página web no disponible</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export default UniversityList;
