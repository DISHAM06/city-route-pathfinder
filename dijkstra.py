import heapq
from typing import Dict, List, Tuple, Optional


def dijkstra(
    graph: Dict[str, List[Tuple[str, float, float]]],
    start: str,
    end: str,
    weight: str = "distance"   # "distance" or "cost"
) -> Tuple[Optional[List[str]], float, float]:
    """
    graph: { station_name: [(neighbor, distance, cost), ...] }
    Returns: (path_list, total_distance, total_cost)
    """
    # priority queue: (weight_value, node, path, total_dist, total_cost)
    heap = [(0, start, [start], 0.0, 0.0)]
    visited = set()

    while heap:
        (w_val, node, path, total_dist, total_cost) = heapq.heappop(heap)

        if node in visited:
            continue
        visited.add(node)

        if node == end:
            return path, total_dist, total_cost

        for (neighbor, dist, cost) in graph.get(node, []):
            if neighbor not in visited:
                new_dist = total_dist + dist
                new_cost = total_cost + cost
                new_w = new_dist if weight == "distance" else new_cost
                heapq.heappush(heap, (new_w, neighbor, path + [neighbor], new_dist, new_cost))

    return None, float("inf"), float("inf")


def build_graph(connections: list) -> Dict[str, List[Tuple[str, float, float]]]:
    graph = {}
    for conn in connections:
        f = conn["from_station"]
        t = conn["to_station"]
        d = conn["distance"]
        c = conn["cost"]
        graph.setdefault(f, []).append((t, d, c))
        graph.setdefault(t, []).append((f, d, c))  # undirected
    return graph
