function SearchPanel({
  text,
  setText,
  result,
  buscarCancion,
  suggestions,
  form,
  setForm,
  agregarCancion,
  songs
}) {
  return (
    <div className="block">
      <h2>Buscador</h2>

      <div className="search">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nombre o inicio de la canción"
        />

        <button onClick={buscarCancion}>Buscar</button>
      </div>

      <p>{result}</p>

      <h3>Sugerencias</h3>

      {suggestions.length > 0 ? (
        <ul>
          {suggestions.map((song, i) => {
            return (
              <li key={i}>
                {song.title} - {song.artist}
              </li>
            )
          })}
        </ul>
      ) : (
        <p>No hay resultados</p>
      )}

      <h3>Registrar canción</h3>

      <div className="form">
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Título"
        />

        <input
          value={form.artist}
          onChange={(e) => setForm({ ...form, artist: e.target.value })}
          placeholder="Artista"
        />

        <input
          type="number"
          min="0"
          max="100"
          value={form.popularity}
          onChange={(e) => setForm({ ...form, popularity: e.target.value })}
          placeholder="Popularidad 0-100"
        />

        <select
          value={form.relatedTo}
          onChange={(e) => setForm({ ...form, relatedTo: e.target.value })}
        >
          <option value="">Sin relación</option>

          {songs.map((song, i) => {
            return (
              <option key={i} value={song.title}>
                {song.title}
              </option>
            )
          })}
        </select>
      </div>

      <button className="add" onClick={agregarCancion}>
        Guardar
      </button>
    </div>
  )
}

export default SearchPanel