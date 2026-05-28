class MaxHeap {
  constructor() {
    this.heap = []
  }

  push(song) {
    this.heap.push(song)
    this.percolateUp()
  }

  pop() {
    if (this.heap.length === 0) {
      return null
    }

    if (this.heap.length === 1) {
      return this.heap.pop()
    }

    const max = this.heap[0]
    this.heap[0] = this.heap.pop()
    this.percolateDown(0)

    return max
  }

  peek() {
    return this.heap[0]
  }

  size() {
    return this.heap.length
  }

  swap(indexOne, indexTwo) {
    const aux = this.heap[indexOne]
    this.heap[indexOne] = this.heap[indexTwo]
    this.heap[indexTwo] = aux
  }

  percolateUp() {
    let index = this.heap.length - 1

    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2)

      if (this.heap[parentIndex].popularity >= this.heap[index].popularity) {
        break
      }

      this.swap(parentIndex, index)
      index = parentIndex
    }
  }

  percolateDown(index) {
    let current = index

    while (true) {
      const left = current * 2 + 1
      const right = current * 2 + 2
      let biggest = current

      if (
        left < this.heap.length &&
        this.heap[left].popularity > this.heap[biggest].popularity
      ) {
        biggest = left
      }

      if (
        right < this.heap.length &&
        this.heap[right].popularity > this.heap[biggest].popularity
      ) {
        biggest = right
      }

      if (biggest === current) {
        break
      }

      this.swap(current, biggest)
      current = biggest
    }
  }

  heapify(songs) {
    this.heap = []

    songs.forEach((song) => {
      this.push(song)
    })
  }

  topK(amount) {
    const copy = new MaxHeap()
    copy.heapify(this.heap)

    const result = []

    for (let i = 0; i < amount; i++) {
      const song = copy.pop()

      if (song) {
        result.push(song)
      }
    }

    return result
  }

  toArray() {
    return this.heap
  }
}

export default MaxHeap