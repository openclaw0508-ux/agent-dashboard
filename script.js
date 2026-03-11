// Agent Dashboard - JavaScript Logic

// Agents Data
const agentsData = [
    {
        id: 1,
        name: "Bounty Scout",
        avatar: "🔍",
        status: "active",
        task: "Поиск GitHub issues с баунти",
        progress: 85,
        logs: [
            { time: "09:45", text: "Найден баунти: Add GitHub Actions CI pipeline ($10)", type: "success" },
            { time: "09:30", text: "Сканирование GitHub по меткам bounty/reward", type: "info" },
            { time: "09:15", text: "Запущен поиск в 50 репозиториях", type: "info" }
        ],
        description: "Ищет задачи с наградами на GitHub"
    },
    {
        id: 2,
        name: "Code Generator",
        avatar: "🤖",
        status: "active",
        task: "Генерация кода через Kimi CLI",
        progress: 100,
        logs: [
            { time: "09:50", text: "Создан идеальный CI пайплайн через Kimi Code", type: "success" },
            { time: "09:40", text: "Использован промпт: 'Создай CI пайплайн для Python'", type: "info" },
            { time: "09:35", text: "Kimi CLI ответил успешно (45 секунд)", type: "success" }
        ],
        description: "Использует Kimi Code для генерации идеального кода"
    },
    {
        id: 3,
        name: "Quality Validator",
        avatar: "✅",
        status: "active",
        task: "Проверка качества кода",
        progress: 95,
        logs: [
            { time: "09:55", text: "Исправлены все ошибки линтера (F541, F401)", type: "success" },
            { time: "09:52", text: "Обнаружены 6 ошибок форматирования", type: "warning" },
            { time: "09:48", text: "Проверка безопасности кода пройдена", type: "success" }
        ],
        description: "Проверяет код на качество, безопасность и тесты"
    },
    {
        id: 4,
        name: "GitHub Manager",
        avatar: "🐙",
        status: "active",
        task: "Управление Pull Request #82",
        progress: 100,
        logs: [
            { time: "10:00", text: "PR #82 готов к мержу. Ожидание одобрения", type: "info" },
            { time: "09:58", text: "CI Run #16 успешно завершен!", type: "success" },
            { time: "09:53", text: "Создан Pull Request в ChinchillaEnterprises/openclaw-crm", type: "success" }
        ],
        description: "Управляет репозиториями и создает Pull Requests"
    },
    {
        id: 5,
        name: "Master Controller",
        avatar: "👑",
        status: "active",
        task: "Координация всех агентов",
        progress: 90,
        logs: [
            { time: "10:01", text: "Все агенты работают корректно", type: "success" },
            { time: "09:59", text: "Запущена разработка Agent Dashboard", type: "info" },
            { time: "09:47", text: "Система GitHub Bounties активна", type: "success" }
        ],
        description: "Главный контроллер, координирует работу всех агентов"
    }
];

// DOM Elements
let agentsGrid = document.getElementById('agents-grid');
let agentDetails = document.getElementById('agent-details');
let agentModal = document.getElementById('agent-modal');
let closeModalBtn = document.getElementById('close-modal');
let refreshBtn = document.getElementById('refresh-btn');
let autoRefreshBtn = document.getElementById('auto-refresh-btn');
let pauseBtn = document.getElementById('pause-btn');
let emergencyBtn = document.getElementById('emergency-btn');
let updateTime = document.getElementById('update-time');

// Modal Elements
let modalAgentName = document.getElementById('modal-agent-name');
let modalAvatar = document.getElementById('modal-avatar');
let modalStatus = document.getElementById('modal-status');
let modalTask = document.getElementById('modal-task');
let modalProgress = document.getElementById('modal-progress');
let modalProgressText = document.getElementById('modal-progress-text');
let modalLogs = document.getElementById('modal-logs');

// Auto-refresh interval
let autoRefreshInterval = null;
let isAutoRefresh = false;

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateTime.textContent = getCurrentTime();
    renderAgents();
    setupEventListeners();
    startAutoUpdate();
});

// Render agents grid
function renderAgents() {
    agentsGrid.innerHTML = '';
    
    agentsData.forEach(agent => {
        const agentCard = document.createElement('div');
        agentCard.className = `agent-card ${agent.status}`;
        agentCard.dataset.id = agent.id;
        
        let statusClass = '';
        let statusText = '';
        
        switch(agent.status) {
            case 'active':
                statusClass = 'active';
                statusText = 'Работает';
                break;
            case 'idle':
                statusClass = 'idle';
                statusText = 'Ожидает';
                break;
            case 'error':
                statusClass = 'error';
                statusText = 'Ошибка';
                break;
        }
        
        agentCard.innerHTML = `
            <div class="agent-avatar">${agent.avatar}</div>
            <div class="agent-name">${agent.name}</div>
            <div class="agent-status">
                <span class="status-dot ${statusClass}"></span>
                <span>${statusText}</span>
            </div>
            <div class="agent-task">${agent.task}</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${agent.progress}%"></div>
            </div>
            <div class="progress-text">${agent.progress}%</div>
        `;
        
        agentCard.addEventListener('click', () => showAgentDetails(agent.id));
        agentsGrid.appendChild(agentCard);
    });
}

// Show agent details in modal
function showAgentDetails(agentId) {
    const agent = agentsData.find(a => a.id === agentId);
    if (!agent) return;
    
    // Update modal content
    modalAgentName.textContent = agent.name;
    modalAvatar.textContent = agent.avatar;
    modalStatus.textContent = getStatusText(agent.status);
    modalStatus.className = `stat-value ${agent.status}`;
    modalTask.textContent = agent.task;
    modalProgress.style.width = `${agent.progress}%`;
    modalProgressText.textContent = `${agent.progress}%`;
    
    // Update logs
    modalLogs.innerHTML = '';
    agent.logs.forEach(log => {
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${log.type}`;
        logEntry.innerHTML = `
            <span class="log-time">${log.time}</span>
            <span class="log-text">${log.text}</span>
        `;
        modalLogs.appendChild(logEntry);
    });
    
    // Show modal
    agentModal.classList.add('active');
}

// Get status text
function getStatusText(status) {
    switch(status) {
        case 'active': return 'Работает';
        case 'idle': return 'Ожидает';
        case 'error': return 'Ошибка';
        default: return 'Неизвестно';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Close modal
    closeModalBtn.addEventListener('click', () => {
        agentModal.classList.remove('active');
    });
    
    // Close modal on outside click
    agentModal.addEventListener('click', (e) => {
        if (e.target === agentModal) {
            agentModal.classList.remove('active');
        }
    });
    
    // Refresh button
    refreshBtn.addEventListener('click', () => {
        refreshStatus();
        showNotification('Статусы обновлены вручную');
    });
    
    // Auto-refresh button
    autoRefreshBtn.addEventListener('click', () => {
        toggleAutoRefresh();
    });
    
    // Pause button
    pauseBtn.addEventListener('click', () => {
        toggleSystemPause();
    });
    
    // Emergency button
    emergencyBtn.addEventListener('click', () => {
        emergencyStop();
    });
}

// Refresh agent statuses
function refreshStatus() {
    // Simulate status update
    agentsData.forEach(agent => {
        // Randomly update progress (for demo)
        if (agent.status === 'active' && agent.progress < 100) {
            agent.progress = Math.min(100, agent.progress + Math.floor(Math.random() * 10));
        }
        
        // Add a new log entry
        const newLog = {
            time: getCurrentTime(),
            text: getRandomLogMessage(agent.name),
            type: Math.random() > 0.8 ? 'warning' : 'info'
        };
        
        agent.logs.unshift(newLog);
        if (agent.logs.length > 5) {
            agent.logs.pop();
        }
    });
    
    updateTime.textContent = getCurrentTime();
    renderAgents();
    
    // If modal is open, update it too
    const activeModal = document.querySelector('.modal.active');
    if (activeModal) {
        const activeAgentId = parseInt(agentsGrid.querySelector('.agent-card.active')?.dataset.id);
        if (activeAgentId) {
            showAgentDetails(activeAgentId);
        }
    }
}

// Toggle auto-refresh
function toggleAutoRefresh() {
    if (isAutoRefresh) {
        stopAutoRefresh();
        autoRefreshBtn.innerHTML = '<i class="fas fa-play"></i> Автообновление (5 мин)';
        autoRefreshBtn.classList.remove('btn-danger');
        autoRefreshBtn.classList.add('btn-success');
        showNotification('Автообновление остановлено');
    } else {
        startAutoRefresh();
        autoRefreshBtn.innerHTML = '<i class="fas fa-stop"></i> Остановить автообновление';
        autoRefreshBtn.classList.remove('btn-success');
        autoRefreshBtn.classList.add('btn-danger');
        showNotification('Автообновление запущено (каждые 5 минут)');
    }
    isAutoRefresh = !isAutoRefresh;
}

// Start auto-refresh
function startAutoRefresh() {
    autoRefreshInterval = setInterval(() => {
        refreshStatus();
        showNotification('Автоматическое обновление статусов');
    }, 300000); // 5 minutes
}

// Stop auto-refresh
function stopAutoRefresh() {
    if (autoRefreshInterval) {
        clearInterval(autoRefreshInterval);
        autoRefreshInterval = null;
    }
}

// Toggle system pause
function toggleSystemPause() {
    const isPaused = pauseBtn.innerHTML.includes('Возобновить');
    
    if (isPaused) {
        // Resume system
        agentsData.forEach(agent => {
            if (agent.status === 'idle') {
                agent.status = 'active';
            }
        });
        pauseBtn.innerHTML = '<i class="fas fa-pause"></i> Пауза системы';
        pauseBtn.classList.remove('btn-success');
        pauseBtn.classList.add('btn-warning');
        showNotification('Система возобновлена');
    } else {
        // Pause system
        agentsData.forEach(agent => {
            if (agent.status === 'active') {
                agent.status = 'idle';
            }
        });
        pauseBtn.innerHTML = '<i class="fas fa-play"></i> Возобновить систему';
        pauseBtn.classList.remove('btn-warning');
        pauseBtn.classList.add('btn-success');
        showNotification('Система поставлена на паузу');
    }
    
    renderAgents();
}

// Emergency stop
function emergencyStop() {
    if (confirm('ВНИМАНИЕ: Вы уверены, что хотите выполнить аварийную остановку системы? Все агенты будут остановлены.')) {
        agentsData.forEach(agent => {
            agent.status = 'error';
            agent.progress = 0;
            
            // Add emergency log
            agent.logs.unshift({
                time: getCurrentTime(),
                text: 'АВАРИЙНАЯ ОСТАНОВКА: Система остановлена пользователем',
                type: 'error'
            });
            
            if (agent.logs.length > 5) {
                agent.logs.pop();
            }
        });
        
        stopAutoRefresh();
        isAutoRefresh = false;
        autoRefreshBtn.innerHTML = '<i class="fas fa-play"></i> Автообновление (5 мин)';
        autoRefreshBtn.classList.remove('btn-danger');
        autoRefreshBtn.classList.add('btn-success');
        
        showNotification('АВАРИЙНАЯ ОСТАНОВКА: Все агенты остановлены', 'error');
        renderAgents();
    }
}

// Start auto-update of time
function startAutoUpdate() {
    setInterval(() => {
        updateTime.textContent = getCurrentTime();
    }, 60000); // Update every minute
}

// Get current time in HH:MM format
function getCurrentTime() {
    const now = new Date();
    return now.getHours().toString().padStart(2, '0') + ':' + 
           now.getMinutes().toString().padStart(2, '0');
}

// Get random log message for agent
function getRandomLogMessage(agentName) {
    const messages = {
        'Bounty Scout': [
            'Сканирование новых репозиториев',
            'Проверка обновлений issues',
            'Фильтрация по метке bounty',
            'Анализ сложности задач'
        ],
        'Code Generator': [
            'Генерация кода через Kimi CLI',
            'Оптимизация промптов',
            'Проверка синтаксиса',
            'Тестирование сгенерированного кода'
        ],
        'Quality Validator': [
            'Проверка безопасности кода',
            'Анализ покрытия тестами',
            'Валидация архитектуры',
            'Тестирование производительности'
        ],
        'GitHub Manager': [
            'Мониторинг статуса PR',
            'Проверка комментариев',
            'Обновление веток',
            'Синхронизация с upstream'
        ],
        'Master Controller': [
            'Координация работы агентов',
            'Мониторинг ресурсов',
            'Логирование системы',
            'Балансировка нагрузки'
        ]
    };
    
    const agentMessages = messages[agentName] || ['Выполнение задачи'];
    return agentMessages[Math.floor(Math.random() * agentMessages.length)];
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Add notification styles
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #1a1a2e;
        border: 2px solid #2a2a4a;
        border-radius: 4px;
        padding: 12px 16px;
        color: #e0e0ff;
        font-family: 'Roboto Mono', monospace;
        z-index: 10000;
        box-shadow: 0 4px 12px rgba(0, 255, 157, 0.2);
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    }
    
    .notification.success {
        border-color: #00ff9d;
        background-color: rgba(0, 255, 157, 0.1);
    }
    
    .notification.info {
        border-color: #00b8ff;
        background-color: rgba(0, 184, 255, 0.1);
    }
    
    .notification.warning {
        border-color: #ff9d00;
        background-color: rgba(255, 157, 0, 0.1);
    }
    
    .notification.error {
        border-color: #ff4757;
        background-color: rgba(255, 71, 87, 0.1);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .notification i {
        font-size: 18px;
    }
    
    .notification.success i {
        color: #00ff9d;
    }
    
    .notification.info i {
        color: #00b8ff;
    }
    
    .notification.warning i {
        color: #ff9d00;
    }
    
    .notification.error i {
        color: #ff4757;
    }
    
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .fade-out {
        animation: fadeOut 0.3s ease-out forwards;
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(notificationStyles);
