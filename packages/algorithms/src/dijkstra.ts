export interface GraphEdge {
  targetNodeId: string;
  weight: number; // distance in meters or time in seconds
  edgeId?: string;
}

export class PriorityQueue<T> {
  private heap: { item: T; priority: number }[] = [];

  enqueue(item: T, priority: number): void {
    this.heap.push({ item, priority });
    this.bubbleUp(this.heap.length - 1);
  }

  dequeue(): T | undefined {
    if (this.heap.length === 0) return undefined;
    const top = this.heap[0]!.item;
    const bottom = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = bottom;
      this.sinkDown(0);
    }
    return top;
  }

  isEmpty(): boolean {
    return this.heap.length === 0;
  }

  private bubbleUp(index: number): void {
    let current = index;
    while (current > 0) {
      const parent = Math.floor((current - 1) / 2);
      if (this.heap[current]!.priority < this.heap[parent]!.priority) {
        const temp = this.heap[current]!;
        this.heap[current] = this.heap[parent]!;
        this.heap[parent] = temp;
        current = parent;
      } else {
        break;
      }
    }
  }

  private sinkDown(index: number): void {
    let current = index;
    const length = this.heap.length;
    while (true) {
      const left = 2 * current + 1;
      const right = 2 * current + 2;
      let smallest = current;

      if (left < length && this.heap[left]!.priority < this.heap[smallest]!.priority) {
        smallest = left;
      }
      if (right < length && this.heap[right]!.priority < this.heap[smallest]!.priority) {
        smallest = right;
      }
      if (smallest !== current) {
        const temp = this.heap[current]!;
        this.heap[current] = this.heap[smallest]!;
        this.heap[smallest] = temp;
        current = smallest;
      } else {
        break;
      }
    }
  }
}

export function computeDijkstraShortestPath(
  adjacencyList: Map<string, GraphEdge[]>,
  startNodeId: string,
  endNodeId: string
): { path: string[]; totalCost: number } | null {
  const distances = new Map<string, number>();
  const previous = new Map<string, string | null>();
  const pq = new PriorityQueue<string>();

  distances.set(startNodeId, 0);
  pq.enqueue(startNodeId, 0);

  while (!pq.isEmpty()) {
    const current = pq.dequeue()!;

    if (current === endNodeId) {
      const path: string[] = [];
      let step: string | null | undefined = current;
      while (step) {
        path.unshift(step);
        step = previous.get(step);
      }
      return { path, totalCost: distances.get(endNodeId) || 0 };
    }

    const currentDist = distances.get(current) ?? Infinity;
    const edges = adjacencyList.get(current) || [];

    for (const edge of edges) {
      const newDist = currentDist + edge.weight;
      const neighborDist = distances.get(edge.targetNodeId) ?? Infinity;

      if (newDist < neighborDist) {
        distances.set(edge.targetNodeId, newDist);
        previous.set(edge.targetNodeId, current);
        pq.enqueue(edge.targetNodeId, newDist);
      }
    }
  }

  return null;
}
