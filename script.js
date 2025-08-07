function minKnightMoves(start, end) {
    const directions = [
        [-2, -1],
        [-2, 1],
        [-1, -2],
        [-1, 2],
        [1, -2],
        [1, 2],
        [2, -1],
        [2, 1],
    ];

    const queue = [[start]];
    const visited = new Set();
    visited.add(start.toString());

    while (queue.length) {
        const path = queue.shift();
        const lastPosition = path[path.length - 1];

        if (lastPosition[0] === end[0] && lastPosition[1] === end[1]) {
            console.log(`Достигнуто в ${path.length - 1} ходов! Вот ваш путь:`);
            return path.map(position => `(${position[0]}, ${position[1]})`)
        }

        for (const [dx, dy] of directions) {
            const newX = lastPosition[0] + dx;
            const newY = lastPosition[1] + dy;
            const newPosition = [newX, newY];

            if (newX >= 0 && newX < 8 && newY >= 0 && newY < 8) {
                if (!visited.has(newPosition.toString())) {
                    visited.add(newPosition.toString());
                    queue.push([...path, newPosition]);
                }
            }
        }

    }
}

console.log(minKnightMoves([0,0],[3,3]));