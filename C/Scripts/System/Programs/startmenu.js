let startMenuOpen = false;
const START_TITLE = 'startmenu';
const START_PID = '00001';

// Estructura de datos del menú
const startMenuItems = [
    {
        label: 'Programs',
        icon: './Styles/ico/places/folder-program.ico',
        submenu: [
            {
                label: 'Accessories',
                icon: './Styles/ico/places/folder-program.ico',
                submenu: [
                    { label: 'Notepad' },
                    { label: '' }
                ]
            },
            { label: 'MS-DOS Prompt', icon: './Styles/ico/apps/msdos.ico', action: "cmdexe()" }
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
            { label: 'Display Manager', icon: './Styles/ico/apps/settings.ico', action: "displayexe()" }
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

function getSubmenuByPath(pathStr) {
    const indices = pathStr.split('-').map(Number);
    let current = startMenuItems[indices[0]];
    for (let i = 1; i < indices.length; i++) {
        current = current.submenu[indices[i]];
    }
    return current.submenu;
}

function clearSubmenusFromLevel(level) {
    document.querySelectorAll('.submenu').forEach(el => {
        const elLevel = parseInt(el.getAttribute('data-level') || '1', 10);
        if (elLevel >= level) el.remove();
    });
}

function startmenuexe(button) {
    if (startMenuOpen) {
        CloseStartMenu();
        return;
    }

    const buttonsHTML = startMenuItems.map((item, index) => {
        if (item.separator) return '<hr>';
        
        const hasSub = Array.isArray(item.submenu);
        const hoverAttr = hasSub 
            ? `onmouseenter="openStartSubmenu(this, '${index}', 1)"` 
            : `onmouseenter="clearSubmenusFromLevel(1)"`;
            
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

    const renderedMenu = document.querySelector(`.Menu[title="${START_TITLE}"][pid="${START_PID}"]`);
    const btnRect = button.getBoundingClientRect();
    renderedMenu.style.top = (btnRect.top - renderedMenu.offsetHeight) + 'px';

    startMenuOpen = true;
    button.classList.add('active');

    setTimeout(() => {
        document.addEventListener('mousedown', handleOutsideStartClick);
    }, 0);
}

function openStartSubmenu(buttonElement, pathStr, level) {
    clearSubmenusFromLevel(level);

    const subItems = getSubmenuByPath(pathStr);
    if (!subItems) return;

    const subHTML = subItems.map((sub, idx) => {
        if (sub.separator) return '<hr>';

        const currentPath = `${pathStr}-${idx}`;
        const hasSub = Array.isArray(sub.submenu);
        
        const hoverAttr = hasSub 
            ? `onmouseenter="openStartSubmenu(this, '${currentPath}', ${level + 1})"` 
            : `onmouseenter="clearSubmenusFromLevel(${level + 1})"`;
            
        const clickAttr = (!hasSub && !sub.disabled && sub.action) 
            ? `onclick="CloseStartMenu(); ${sub.action}"` 
            : '';

        const iconHTML = sub.icon 
            ? `<img src="${sub.icon}" style="max-width: 24px; flex-shrink: 0;">` 
            : `<span style="width: 24px; display:inline-block;"></span>`;

        return `
            <button class="button_noborder" 
                    style="width: 100%; display: flex; align-items: center; justify-content: flex-start; gap: 8px; white-space: nowrap; padding: 4px 12px 4px 6px; box-sizing: border-box;"
                    ${hoverAttr} ${clickAttr}>
                ${iconHTML}
                <span class="${sub.disabled ? 'disabled' : ''}" style="flex-grow: 1; text-align: left;">${sub.label}</span>
                ${hasSub ? '<img class="arrow" src="./Styles/ico/actions/Arrow.ico" style="margin-left: auto;">' : ''}
            </button>
        `;
    }).join('');

    const subTitle = `sub_${pathStr}`;
    const subPid = `0001_${pathStr}`;

    new submenu(subTitle, subPid, 'max-content', buttonElement, `
        <div style="display:flex; flex-direction:column; width:100%;">
            ${subHTML}
        </div>
    `);

    // Etiquetamos el nivel del submenú recién creado para poder cerrarlo selectivamente
    const createdSub = document.querySelector(`.submenu[title="${subTitle}"][pid="${subPid}"]`);
    if (createdSub) {
        createdSub.setAttribute('data-level', level);
    }
}

function handleOutsideStartClick(e) {
    const isInsideMenu = e.target.closest('.Menu') || e.target.closest('.submenu');
    const isStartBtn = e.target.closest('#StartButton');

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