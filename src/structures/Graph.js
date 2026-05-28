class Graph {
  constructor() {
    this.nodes = []
    this.adjacency = {}
  }

  addNode(node) {
    if (!this.nodes.includes(node)) {
      this.nodes.push(node)
      this.adjacency[node] = []
    }
  }

  addEdge(nodeOne, nodeTwo) {
    this.addNode(nodeOne)
    this.addNode(nodeTwo)

    if (!this.adjacency[nodeOne].includes(nodeTwo)) {
      this.adjacency[nodeOne].push(nodeTwo)
    }

    if (!this.adjacency[nodeTwo].includes(nodeOne)) {
      this.adjacency[nodeTwo].push(nodeOne)
    }
  }

  searchNode(node) {
    return this.nodes.includes(node)
  }

  searchAdjacency(node) {
    return this.adjacency[node] || []
  }

  print() {
    return this.adjacency
  }
}

export default Graph