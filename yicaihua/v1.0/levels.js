const levels = [
    {
        id: 1,
        grid: [
            ["blue", "blue", "red", "red", "blue", "blue", "red", "yellow", "yellow", "green"],
            ["yellow", "yellow", "green", "green", "green", "blue", "red", "red", "green", "green"],
            ["red", "red", "blue", "green", "red", "yellow", "red", "red", "red", "red"],
            ["red", "blue", "blue", "yellow", "red", "yellow", "red", "red", "red", "red"],
            ["red", "yellow", "green", "blue", "blue", "yellow", "red", "red", "yellow", "green"],
            ["yellow", "green", "green", "red", "red", "red", "red", "red", "red", "red"],
            ["blue", "red", "yellow", "yellow", "green", "blue", "red", "yellow", "yellow", "green"],
            ["blue", "green", "green", "yellow", "blue", "blue", "red", "yellow", "green", "green"]
        ],
        steps: 5,
        targetColor: "blue"
    },
    {
        id: 2,
        grid: [
            ["red", "red", "blue", "blue", "green", "green", "yellow", "yellow", "blue", "blue"],
            ["blue", "blue", "yellow", "yellow", "red", "red", "green", "green", "red", "red"],
            ["green", "green", "red", "red", "blue", "blue", "yellow", "yellow", "green", "green"],
            ["yellow", "yellow", "green", "green", "red", "red", "blue", "blue", "yellow", "yellow"],
            ["red", "red", "blue", "blue", "green", "green", "yellow", "yellow", "blue", "blue"],
            ["blue", "blue", "yellow", "yellow", "red", "red", "green", "green", "red", "red"],
            ["green", "green", "red", "red", "blue", "blue", "yellow", "yellow", "green", "green"],
            ["yellow", "yellow", "green", "green", "red", "red", "blue", "blue", "yellow", "yellow"]
        ],
        steps: 8,
        targetColor: "red"
    },
    {
        id: 3,
        grid: [
            ["blue", "red", "green", "yellow", "blue", "red", "green", "yellow", "blue", "red"],
            ["red", "green", "yellow", "blue", "red", "green", "yellow", "blue", "red", "green"],
            ["green", "yellow", "blue", "red", "green", "yellow", "blue", "red", "green", "yellow"],
            ["yellow", "blue", "red", "green", "yellow", "blue", "red", "green", "yellow", "blue"],
            ["blue", "red", "green", "yellow", "blue", "red", "green", "yellow", "blue", "red"],
            ["red", "green", "yellow", "blue", "red", "green", "yellow", "blue", "red", "green"],
            ["green", "yellow", "blue", "red", "green", "yellow", "blue", "red", "green", "yellow"],
            ["yellow", "blue", "red", "green", "yellow", "blue", "red", "green", "yellow", "blue"]
        ],
        steps: 10,
        targetColor: "green"
    }
];