// 游戏状态
let currentLevel = 0;
let gameBoard = [];
let stepsLeft = 0;
let targetColor = '';
let selectedColor = '';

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
    
    // 更新UI
    stepsLeftElement.textContent = stepsLeft;
    targetColorElement.textContent = getColorName(targetColor);
    targetColorElement.style.color = targetColor;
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
            cell.addEventListener('click', () => {
                if (stepsLeft <= 0 || !selectedColor) return;
                
                // 获取点击的方块颜色
                const clickedColor = gameBoard[row][col];
                
                // 如果选择的颜色与点击的方块颜色相同，不做任何操作
                if (clickedColor === selectedColor) return;
                
                // 填充相连的相同颜色区域
                fillConnectedArea(row, col, clickedColor, selectedColor);
                
                // 减少步数
                stepsLeft--;
                stepsLeftElement.textContent = stepsLeft;
                
                // 重新渲染游戏板
                renderGameBoard();
                
                // 检查是否胜利
                if (checkWinCondition()) {
                    winMessage.style.display = 'flex';
                } else if (stepsLeft <= 0) {
                    // 检查是否已用完步数但未胜利
                    gameOverMessage.style.display = 'flex';
                }
            });
            
            gameBoardElement.appendChild(cell);
        }
    }
}

// 填充相连的相同颜色区域
function fillConnectedArea(startRow, startCol, oldColor, newColor) {
    // 使用广度优先搜索找到所有相连的相同颜色区域
    const queue = [[startRow, startCol]];
    const visited = new Set();
    visited.add(`${startRow},${startCol}`);
    
    while (queue.length > 0) {
        const [row, col] = queue.shift();
        
        // 改变颜色
        gameBoard[row][col] = newColor;
        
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

// 游戏初始化
window.addEventListener('DOMContentLoaded', initGame);