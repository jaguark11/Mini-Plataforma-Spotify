class TrieNode {
  constructor(value) {
    this.value = value
    this.children = {}
    this.isEndOfWord = false
    this.song = null
  }
}

class Trie {
  constructor() {
    this.root = new TrieNode(null)
  }

  normalize(text) {
    return text.toLowerCase().trim()
  }

  insert(title, song) {
    const letters = this.normalize(title).split('')
    let current = this.root

    letters.forEach((letter) => {
      if (!current.children[letter]) {
        current.children[letter] = new TrieNode(letter)
      }

      current = current.children[letter]
    })

    current.isEndOfWord = true
    current.song = song
  }

  search(title) {
    const letters = this.normalize(title).split('')
    let current = this.root

    for (let i = 0; i < letters.length; i++) {
      const letter = letters[i]

      if (!current.children[letter]) {
        return false
      }

      current = current.children[letter]
    }

    return current.isEndOfWord
  }

  getNode(prefix) {
    const letters = this.normalize(prefix).split('')
    let current = this.root

    for (let i = 0; i < letters.length; i++) {
      const letter = letters[i]

      if (!current.children[letter]) {
        return null
      }

      current = current.children[letter]
    }

    return current
  }

  suggestions(prefix) {
    const startNode = this.getNode(prefix)

    if (!startNode) {
      return []
    }

    const results = []

    const travel = (node) => {
      if (node.isEndOfWord && node.song) {
        results.push(node.song)
      }

      Object.keys(node.children).forEach((key) => {
        travel(node.children[key])
      })
    }

    travel(startNode)

    return results
  }
}

export default Trie