let startMenuOpen = false;
const START_TITLE = 'startmenu';
const START_PID = '00001';

// Estructura de datos del menú
const startMenuItems = [
    {
        label: 'Programs',
        icon: './Styles/ico/places/folder-program.ico',
        submenu: [
            { label: 'Accessories', icon: './Styles/ico/places/folder-program.ico', action: "console.log('Accessories')" },
            { label: 'MS-DOS Prompt', icon: './Styles/ico/apps/msdos.ico', action: "console.log('DOS')" }
        ]
    },
    {
        label: 'Documents',
        icon: './Styles/ico/places/folder-documents.ico',
        submenu: [
            { label: 'Readme.txt', icon: './Styles/ico/mimetypes/file-notepad.ico', action: "notepadexe('aboutme')" }
        ]
    },
    {
        label: 'Settings',
        icon: './Styles/ico/apps/settings.ico',
        submenu: [
            { label: 'Control Panel', icon: './Styles/ico/apps/settings.ico', action: "controlpanelexe()" },
            { label: 'Display Manager', icon: './Styles/ico/apps/settings.ico', action: "displayexe()"}
        ]
    },
    {
        label: 'Search',
        icon: './Styles/ico/actions/file-search.ico',
        submenu: [
            { label: 'Files or Folders...', icon: './Styles/ico/actions/file-search.ico', action: "console.log('Search')" }
        ]
    },
    { label: 'Help', icon: './Styles/ico/places/help-book.ico', action: 'WebhelpEXE()' },
    { label: 'Run...', icon: './Styles/ico/status/executable-hourglass.ico', action: 'runexe()' },
    { separator: true },
    { label: 'ShutDown...', icon: './Styles/ico/actions/turnoffcomputer.ico', disabled: true }
];

function startmenuexe(button) {
    if (startMenuOpen) {
        CloseStartMenu();
        return;
    }

    const buttonsHTML = startMenuItems.map((item, index) => {
        if (item.separator) return '<hr>';
        
        const hasSub = Array.isArray(item.submenu);
        const hoverAttr = hasSub 
            ? `onmouseenter="openStartSubmenu(this, ${index})"` 
            : `onmouseenter="document.querySelectorAll('.submenu').forEach(el => el.remove())"`;
        
        const clickAttr = (!hasSub && !item.disabled && item.action) 
            ? `onclick="CloseStartMenu(); ${item.action}"` 
            : '';

        return `
            <button class="button_noborder" ${hoverAttr} ${clickAttr}>
                <img src="${item.icon}">
                <p class="${item.disabled ? 'disabled' : ''}">${item.label}</p>
                ${hasSub ? '<img class="arrow" src="./Styles/ico/actions/Arrow.ico">' : ''}
            </button>
        `;
    }).join('');

    new menu(START_TITLE, START_PID, '200', 'auto', button, true, `
        <div class="minmenu">
            <div class="title">
                <h1>WEB<span>95</span></h1>
            </div>
            <div style="display:flex; flex-direction:column; width:100%;">
                ${buttonsHTML}
            </div>
        </div>
    `);

    // Ajuste preciso de altura tras renderizar con height: 'auto'
    const renderedMenu = document.querySelector(`.Menu[title="${START_TITLE}"][pid="${START_PID}"]`);
    const btnRect = button.getBoundingClientRect();
    renderedMenu.style.top = (btnRect.top - renderedMenu.offsetHeight) + 'px';

    startMenuOpen = true;
    button.classList.add('active'); // Útil para mantener el botón hundido estilo Win95

    // Cerrar al hacer clic fuera
    setTimeout(() => {
        document.addEventListener('mousedown', handleOutsideStartClick);
    }, 0);
}

function openStartSubmenu(buttonElement, itemIndex) {
    const subItems = startMenuItems[itemIndex].submenu;
    const subHTML = subItems.map(sub => `
        <button class="button_noborder" 
                style="width: 100%; display: flex; align-items: center; justify-content: flex-start; gap: 8px; white-space: nowrap; padding: 4px 12px 4px 6px; box-sizing: border-box;"
                onclick="CloseStartMenu(); ${sub.action}">
            <img src="${sub.icon}" style="max-width: 24px; flex-shrink: 0;">
            <span>${sub.label}</span>
        </button>
    `).join('');

    new submenu(`sub_${itemIndex}`, `0001${itemIndex}`, 'max-content', buttonElement, `
        <div style="display:flex; flex-direction:column; width:100%;">
            ${subHTML}
        </div>
    `);
}

function handleOutsideStartClick(e) {
    const isInsideMenu = e.target.closest('.Menu') || e.target.closest('.submenu');
    const isStartBtn = e.target.closest('#StartButton'); // Asegúrate de ponerle este ID a tu botón Start

    if (!isInsideMenu && !isStartBtn) {
        CloseStartMenu();
    }
}

function CloseStartMenu() {
    startMenuOpen = false;
    CloseWindow(START_TITLE, START_PID);
    document.querySelectorAll('.submenu').forEach(el => el.remove());
    document.removeEventListener('mousedown', handleOutsideStartClick);
    
    const startBtn = document.getElementById('StartButton');
    if (startBtn) startBtn.classList.remove('active');
}
