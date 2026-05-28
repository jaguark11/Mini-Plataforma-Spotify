function RecommendationsPanel({ songs, selected, setSelected, related, graph }) {
  return (
    <div className="block">
      <h2>Recomendaciones</h2>

      <label>Canción:</label>

      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        {songs.map((song, i) => {
          return (
            <option key={i} value={song.title}>
              {song.title}
            </option>
          )
        })}
      </select>

      <h3>Relacionadas</h3>

      {related.length > 0 ? (
        <ul>
          {related.map((song, i) => {
            return <li key={i}>{song}</li>
          })}
        </ul>
      ) : (
        <p>No tiene canciones relacionadas</p>
      )}

      <h3>Grafo</h3>

      <div className="graph">
        {Object.keys(graph).map((node, i) => {
          return (
            <p key={i}>
              <b>{node}</b>: {graph[node].join(', ')}
            </p>
          )
        })}
      </div>
    </div>
  )
}

export default RecommendationsPanel