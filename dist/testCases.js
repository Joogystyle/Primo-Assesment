"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.testCases = void 0;
exports.testCases = [
    {
        "name": "basic merge",
        "collection_1": [1, 4],
        "collection_2": [2, 5],
        "collection_3": [6, 3],
        "expected": [1, 2, 3, 4, 5, 6]
    },
    {
        "name": "one array empty",
        "collection_1": [],
        "collection_2": [1, 2],
        "collection_3": [5, 4],
        "expected": [1, 2, 4, 5]
    },
    {
        "name": "all arrays empty",
        "collection_1": [],
        "collection_2": [],
        "collection_3": [],
        "expected": []
    },
    {
        "name": "only collection_1 has values",
        "collection_1": [1, 2, 3],
        "collection_2": [],
        "collection_3": [],
        "expected": [1, 2, 3]
    },
    {
        "name": "duplicates across arrays",
        "collection_1": [1, 3, 5],
        "collection_2": [1, 2, 5],
        "collection_3": [6, 5, 1],
        "expected": [1, 1, 1, 2, 3, 5, 5, 5, 6]
    },
    {
        "name": "negative numbers",
        "collection_1": [-10, -5],
        "collection_2": [-6, -1],
        "collection_3": [0, -3],
        "expected": [-10, -6, -5, -3, -1, 0]
    },
    {
        "name": "non overlapping ranges",
        "collection_1": [1, 2],
        "collection_2": [3, 4],
        "collection_3": [7, 6, 5],
        "expected": [1, 2, 3, 4, 5, 6, 7]
    },
    {
        "name": "all same numbers",
        "collection_1": [1, 1],
        "collection_2": [1],
        "collection_3": [1, 1],
        "expected": [1, 1, 1, 1, 1]
    },
    {
        "name": "single element arrays",
        "collection_1": [2],
        "collection_2": [1],
        "collection_3": [3],
        "expected": [1, 2, 3]
    },
    {
        "name": "collection_3 only descending values",
        "collection_1": [],
        "collection_2": [],
        "collection_3": [5, 4, 3, 2, 1],
        "expected": [1, 2, 3, 4, 5]
    },
    {
        "name": "collection_3 smallest values",
        "collection_1": [10, 20],
        "collection_2": [30, 40],
        "collection_3": [5, 1],
        "expected": [1, 5, 10, 20, 30, 40]
    }
];
