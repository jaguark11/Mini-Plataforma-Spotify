import { useState } from 'react'

function RankingPanel({ ranking }) {
  const [showAll, setShowAll] = useState(false)

  const songsToShow = showAll ? ranking : ranking.slice(0, 5)

  return (
    <div className="block">
      <h2>Ranking de canciones</h2>

      <p>Top canciones ordenadas de mayor a menor popularidad usando Max Heap.</p>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Canción</th>
            <th>Artista</th>
            <th>Popularidad</th>
          </tr>
        </thead>

        <tbody>
          {songsToShow.map((song, i) => {
            return (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{song.title}</td>
                <td>{song.artist}</td>
                <td>{song.popularity}%</td>
              </tr>
            )
          })}
        </tbody>
      </table>

      {ranking.length > 5 && (
        <button className="show-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Ver menos' : 'Ver más'}
        </button>
      )}
    </div>
  )
}

export default RankingPanel