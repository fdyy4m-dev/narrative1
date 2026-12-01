// ===== ЖДЁМ ПОЛНОЙ ЗАГРУЗКИ СТРАНИЦЫ =====
document.addEventListener('DOMContentLoaded', function() {

    // ===== АВТО-РАСШИРЕНИЕ ТЕКСТОВЫХ ПОЛЕЙ =====
    document.querySelectorAll('.auto-resize').forEach(textarea => {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    });

    // ===== ЗАГРУЗКА ФОТО ПЕРСОНАЖА =====
    const photoInput = document.getElementById('photoInput');
    const photoPreview = document.getElementById('photoPreview');
    const photoFrame = document.getElementById('photoFrame');

    if (photoInput) {
        photoInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    photoPreview.src = e.target.result;
                    photoPreview.style.display = 'block';
                    photoFrame.querySelector('.photo-placeholder').style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // ===== СОХРАНЕНИЕ НАЗВАНИЯ И ОПИСАНИЯ ПРОЕКТА =====
    const projectTitle = document.getElementById('projectTitle');
    const projectDescription = document.getElementById('projectDescription');

    if (projectTitle) {
        const savedTitle = localStorage.getItem('projectTitle');
        if (savedTitle) projectTitle.value = savedTitle;
        
        projectTitle.addEventListener('input', function() {
            localStorage.setItem('projectTitle', this.value);
        });
    }

    if (projectDescription) {
        const savedDescription = localStorage.getItem('projectDescription');
        if (savedDescription) projectDescription.value = savedDescription;
        
        projectDescription.addEventListener('input', function() {
            localStorage.setItem('projectDescription', this.value);
        });
    }

    // ===== АВТО-РАСШИРЕНИЕ ОПИСАНИЯ В ГЕРОЕ =====
    if (projectDescription) {
        projectDescription.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }

    // ===== КНОПКИ СОЗДАТЬ ПРОЕКТ И ИМПОРТИРОВАТЬ =====
    const createProjectBtn = document.getElementById('createProjectBtn');
    const importDraftBtn = document.getElementById('importDraftBtn');

    if (createProjectBtn) {
        createProjectBtn.addEventListener('click', function() {
            alert('✨ Функция "Создать проект" будет добавлена позже.');
        });
    }

    if (importDraftBtn) {
        importDraftBtn.addEventListener('click', function() {
            alert('📄 Функция "Импортировать черновик" будет добавлена позже.');
        });
    }

    // ===== ФОКУС НА ПЕРСОНАЖЕ В МАТРИЦЕ =====
    const matrixNotification = document.getElementById('matrixNotification');
    const focusCharacterName = document.getElementById('focusCharacterName');

    if (matrixNotification && focusCharacterName) {
        const savedCharacter = localStorage.getItem('matrixFocusCharacter');
        if (savedCharacter) {
            focusCharacterName.textContent = savedCharacter;
            matrixNotification.style.display = 'flex';
        }
    }

    console.log('Рабочая тетрадь загружена ✦');
});

// ===== ФУНКЦИИ, ДОСТУПНЫЕ ИЗ HTML (onclick) =====

// Переход в матрицу
function goToMatrix(button) {
    const connectionItem = button.closest('.connection-item');
    const nameInput = connectionItem.querySelector('.field-input');
    const characterName = nameInput.value.trim();
    
    if (characterName) {
        localStorage.setItem('matrixFocusCharacter', characterName);
        window.location.href = 'matrix.html';
    } else {
        alert('Сначала введи имя персонажа в поле слева.');
    }
}

// Добавить новую связь
function addConnection() {
    const list = document.getElementById('connectionsList');
    if (!list) return;
    
    const newConnection = document.createElement('div');
    newConnection.className = 'connection-item';
    newConnection.innerHTML = `
        <input type="text" class="field-input" placeholder="Имя персонажа">
        <input type="text" class="field-input" placeholder="Тип связи">
        <button class="go-to-matrix-btn" onclick="goToMatrix(this)">Открыть в матрице →</button>
    `;
    
    list.appendChild(newConnection);
}

// Сбросить фокус в матрице
function clearMatrixFocus() {
    localStorage.removeItem('matrixFocusCharacter');
    const notification = document.getElementById('matrixNotification');
    if (notification) {
        notification.style.display = 'none';
    }
}