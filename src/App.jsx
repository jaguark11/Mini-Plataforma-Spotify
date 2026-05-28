import { useEffect, useState } from 'react'
import { initialSongs } from './data/songs'
import Trie from './structures/Trie'
import MaxHeap from './structures/MaxHeap'
import Graph from './structures/Graph'
import SearchPanel from './components/SearchPanel'
import RankingPanel from './components/RankingPanel'
import RecommendationsPanel from './components/RecommendationsPanel'

function cargarEstructuras(canciones) {
  const trie = new Trie()
  const heap = new MaxHeap()
  const graph = new Graph()

  canciones.forEach((song) => {
    trie.insert(song.title, song)
    heap.push(song)
    graph.addNode(song.title)
  })

  canciones.forEach((song) => {
    song.related.forEach((related) => {
      graph.addEdge(song.title, related)
    })
  })

  return { trie, heap, graph }
}

function App() {
  const [songs, setSongs] = useState(initialSongs)
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [selected, setSelected] = useState(initialSongs[0].title)

  const [form, setForm] = useState({
    title: '',
    artist: '',
    popularity: '',
    relatedTo: ''
  })

  const { trie, heap, graph } = cargarEstructuras(songs)

  const suggestions = text === '' ? [] : trie.suggestions(text)
  const ranking = heap.topK(songs.length)
  const related = graph.searchAdjacency(selected)

  useEffect(() => {
    console.log('Cambio en canciones', songs)
  }, [songs])

  const buscarCancion = () => {
    if (text.trim() === '') {
      setResult('Escriba una canción')
      return
    }

    if (trie.search(text)) {
      setResult('La canción sí está registrada')
    } else {
      setResult('La canción no está registrada')
    }
  }

  const agregarCancion = () => {
    if (form.title === '' || form.artist === '' || form.popularity === '') {
      alert('Faltan datos')
      return
    }

    const popularityNumber = Number(form.popularity)

    if (popularityNumber < 0 || popularityNumber > 100) {
      alert('La popularidad debe estar entre 0 y 100')
      return
    }

    const nuevaCancion = {
      title: form.title,
      artist: form.artist,
      popularity: popularityNumber,
      related: form.relatedTo === '' ? [] : [form.relatedTo]
    }

    setSongs([...songs, nuevaCancion])

    setForm({
      title: '',
      artist: '',
      popularity: '',
      relatedTo: ''
    })
  }

  return (
    <div className="container">
      <h1>Spotify - Parcial final</h1>

      <p className="description">
        Sistema básico para manejar canciones usando Trie, Heap, grafo y Sass.
      </p>

      <SearchPanel
        text={text}
        setText={setText}
        result={result}
        buscarCancion={buscarCancion}
        suggestions={suggestions}
        form={form}
        setForm={setForm}
        agregarCancion={agregarCancion}
        songs={songs}
      />

      <RankingPanel ranking={ranking} />

      <RecommendationsPanel
        songs={songs}
        selected={selected}
        setSelected={setSelected}
        related={related}
        graph={graph.print()}
      />
    </div>
  )
}

export default App