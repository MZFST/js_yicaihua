// 游戏状态
let currentLevel = 0;
let gameBoard = [];
let stepsLeft = 0;
let targetColor = '';
let selectedColor = '';
let isAnimating = false; // 添加动画状态标志

// DOM元素
const gameBoardElement = document.getElementById('game-board');
const stepsLeftElement = document.getElementById('steps-left');
const targetColorElement = document.getElementById('target-color');
const currentLevelElement = document.getElementById('current-level');
const colorButtons = document.querySelectorAll('.color-btn');
const resetButton = document.getElementById('reset-btn');
const prevLevelButton = document.getElementById('prev-level');
const nextLevelButton = document.getElementById('next-level');
const winMessage = document.getElementById('win-message');
const gameOverMessage = document.getElementById('game-over');
const nextLevelBtn = document.getElementById('next-level-btn');
const restartBtn = document.getElementById('restart-btn');
const retryBtn = document.getElementById('retry-btn');

// 初始化游戏
function initGame() {
    loadLevel(currentLevel);
    
    // 添加颜色选择器事件监听
    colorButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // 移除之前的选中状态
            colorButtons.forEach(b => b.classList.remove('selected'));
            
            // 设置新的选中状态
            btn.classList.add('selected');
            selectedColor = btn.dataset.color;
        });
    });
    
    // 重置按钮
    resetButton.addEventListener('click', () => {
        loadLevel(currentLevel);
    });
    
    // 关卡切换
    prevLevelButton.addEventListener('click', () => {
        if (currentLevel > 0) {
            currentLevel--;
            loadLevel(currentLevel);
        }
    });
    
    nextLevelButton.addEventListener('click', () => {
        if (currentLevel < levels.length - 1) {
            currentLevel++;
            loadLevel(currentLevel);
        }
    });
    
    // 胜利和失败后的按钮
    nextLevelBtn.addEventListener('click', () => {
        winMessage.style.display = 'none';
        if (currentLevel < levels.length - 1) {
            currentLevel++;
            loadLevel(currentLevel);
        }
    });
    
    restartBtn.addEventListener('click', () => {
        winMessage.style.display = 'none';
        loadLevel(currentLevel);
    });
    
    retryBtn.addEventListener('click', () => {
        gameOverMessage.style.display = 'none';
        loadLevel(currentLevel);
    });
}

// 加载关卡
function loadLevel(levelIndex) {
    const level = levels[levelIndex];
    
    // 更新游戏状态
    gameBoard = JSON.parse(JSON.stringify(level.grid)); // 深拷贝
    stepsLeft = level.steps;
    targetColor = level.targetColor;
    selectedColor = '';
    isAnimating = false;
    
    // 更新UI
    stepsLeftElement.textContent = stepsLeft;
    targetColorElement.textContent = getColorName(targetColor);
    targetColorElement.style.color = getColorValue(targetColor);
    currentLevelElement.textContent = `第${level.id}关`;
    
    // 移除选中状态
    colorButtons.forEach(btn => btn.classList.remove('selected'));
    
    // 渲染游戏板
    renderGameBoard();
}

// 渲染游戏板
function renderGameBoard() {
    gameBoardElement.innerHTML = '';
    
    for (let row = 0; row < gameBoard.length; row++) {
        for (let col = 0; col < gameBoard[row].length; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell', gameBoard[row][col]);
            cell.dataset.row = row;
            cell.dataset.col = col;
            
            // 添加点击事件
            cell.addEventListener('click', (e) => {
                if (stepsLeft <= 0 || !selectedColor || isAnimating) return;
                
                // 获取点击的方块颜色
                const clickedColor = gameBoard[row][col];
                
                // 如果选择的颜色与点击的方块颜色相同，不做任何操作
                if (clickedColor === selectedColor) return;
                
                // 创建涟漪效果
                createRippleEffect(e, cell);
                
                // 填充相连的相同颜色区域
                fillConnectedArea(row, col, clickedColor, selectedColor);
                
                // 减少步数
                stepsLeft--;
                stepsLeftElement.textContent = stepsLeft;
                
                // 检查是否胜利
                setTimeout(() => {
                    if (checkWinCondition()) {
                        winMessage.style.display = 'flex';
                    } else if (stepsLeft <= 0) {
                        // 检查是否已用完步数但未胜利
                        gameOverMessage.style.display = 'flex';
                    }
                    isAnimating = false;
                }, 800); // 等待动画完成
            });
            
            gameBoardElement.appendChild(cell);
        }
    }
}

// 创建涟漪效果
function createRippleEffect(event, element) {
    const ripple = document.createElement('div');
    ripple.classList.add('ripple');
    
    // 获取点击位置相对于元素的坐标
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // 设置涟漪的位置
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    // 添加到元素中
    element.appendChild(ripple);
    
    // 动画结束后移除涟漪元素
    setTimeout(() => {
        ripple.remove();
    }, 800);
}

// 填充相连的相同颜色区域
function fillConnectedArea(startRow, startCol, oldColor, newColor) {
    isAnimating = true;
    
    // 使用广度优先搜索找到所有相连的相同颜色区域
    const queue = [[startRow, startCol]];
    const visited = new Set();
    visited.add(`${startRow},${startCol}`);
    const cellsToChange = [];
    
    while (queue.length > 0) {
        const [row, col] = queue.shift();
        
        // 添加到要改变颜色的单元格列表
        cellsToChange.push([row, col]);
        
        // 检查四个方向的相邻单元格
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // 上、下、左、右
        
        for (const [dr, dc] of directions) {
            const newRow = row + dr;
            const newCol = col + dc;
            const key = `${newRow},${newCol}`;
            
            // 检查是否在边界内且颜色相同且未访问过
            if (
                newRow >= 0 && newRow < gameBoard.length &&
                newCol >= 0 && newCol < gameBoard[0].length &&
                gameBoard[newRow][newCol] === oldColor &&
                !visited.has(key)
            ) {
                queue.push([newRow, newCol]);
                visited.add(key);
            }
        }
    }
    
    // 计算每个单元格到起始点的距离
    const distances = {};
    cellsToChange.forEach(([row, col]) => {
        const distance = Math.abs(row - startRow) + Math.abs(col - startCol);
        distances[`${row},${col}`] = distance;
    });
    
    // 按距离排序单元格
    cellsToChange.sort((a, b) => {
        return distances[`${a[0]},${a[1]}`] - distances[`${b[0]},${b[1]}`];
    });
    
    // 分批次应用动画效果
    cellsToChange.forEach(([row, col], index) => {
        setTimeout(() => {
            // 改变游戏板数据
            gameBoard[row][col] = newColor;
            
            // 找到对应的DOM元素并应用动画
            const cell = document.querySelector(`.cell[data-row="${row}"][data-col="${col}"]`);
            if (cell) {
                // 移除旧颜色类
                cell.classList.remove('blue', 'red', 'yellow', 'green');
                // 添加新颜色类和动画类
                cell.classList.add(newColor, 'color-change');
                
                // 动画结束后移除动画类
                setTimeout(() => {
                    cell.classList.remove('color-change');
                }, 500);
            }
        }, Math.min(index * 30, 500)); // 最多延迟500ms，避免动画时间过长
    });
}

// 检查胜利条件
function checkWinCondition() {
    // 检查所有单元格是否都是目标颜色
    for (let row = 0; row < gameBoard.length; row++) {
        for (let col = 0; col < gameBoard[row].length; col++) {
            if (gameBoard[row][col] !== targetColor) {
                return false;
            }
        }
    }
    
    return true;
}

// 获取颜色的中文名称
function getColorName(color) {
    const colorNames = {
        'blue': '蓝色',
        'red': '红色',
        'yellow': '黄色',
        'green': '绿色'
    };
    
    return colorNames[color] || color;
}

// 获取颜色的CSS值
function getColorValue(colorName) {
    const colorValues = {
        'blue': '#4a70c0',
        'red': '#c04a4a',
        'yellow': '#c0b04a',
        'green': '#4a9c78'
    };
    
    return colorValues[colorName] || colorName;
}

// 游戏初始化
window.addEventListener('DOMContentLoaded', initGame);