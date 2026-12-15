//// THIS IS THE NEW CREATION WINDOW

//  VARIABLES
let currentwindowpid = sessionStorage.setItem("currentpid", "0")
let currentwindowtitle = sessionStorage.setItem("currenttitle", "0")

let startX, startY;
let activeMoveHandler = null;

let lastwindowtitle = null;
let lastwindowpid = '00001';

// Construccion de explorador menu y tal
class explorer {
    constructor(title = "Hello World", pid = "00001", description = "This is a process without description", width = "450", height = "300", image = "./Styles/devices/windows-logo.ico", once = false, maximizable = true, minimizable = true, closable = true, ontop = false, isdialog = false, movable = true, buttonontaskbar = true, resizable = null, content = "Hello World! this is text here!") {
        this.title = title
        this.pid = pid
        this.description = description
        this.width = width
        this.height = height
        this.image = image
        this.once = once
        // OPTIONS FOR THE TOPBAR
        this.maximizable = maximizable
        this.minimizable = minimizable
        this.closable = closable
        this.isdialog = isdialog

        this.ontop = ontop
        this.movable = movable
        this.buttonontaskbar = buttonontaskbar
        this.resizable = resizable !== null ? resizable : (this.maximizable || this.minimizable);

        let currentpid = parseInt(this.pid);
        if (this.once == false) {
            while (document.querySelector(`[title="${this.title}"][pid="${this.pid}"]`)) {
                currentpid++;
                this.pid = currentpid.toString().padStart(5, '0');
            }
        } else {
            console.log("Window Already Created!")
        }


        this.content = `
        <div class="WTop-Bar" pid="${this.pid}" title="${this.title}"> 
            ${new topbar(this.title, this.pid, this.image, this.minimizable, this.maximizable, this.closable, this.isdialog).renderbuttons()}
        </div>
        ${content}`;
    }

    BuildWindow() {
        // CREATES THE MAIN WINDOW AND LOCATES THE POSITION
        const windows = document.createElement("div");
        const windowlocation = document.getElementById("Desktop");

        // ADDS ALL THE VARIABLES NEEDED INTO THE WINDOW 
        windows.classList.add("Window");
        windows.setAttribute('pid', this.pid);
        windows.setAttribute('title', this.title);
        windows.style.width = this.width + "px";

        if (this.height == "auto") {
            windows.style.height = "auto";
        } else {
            windows.style.height = this.height + "px";
        }

        if (this.title === lastwindowtitle) {
            const lastwindow = document.querySelector(`[title="${lastwindowtitle}"][pid="${lastwindowpid}"]`);

            if (parseInt(lastwindow.style.top) >= window.innerHeight) {
                const lastleft = parseInt(lastwindow.style.left) || 0;

                windows.style.left = (innerWidth - lastleft + 40) + "px";
                windows.style.top = (20) + "px";
            }
            else if (lastwindow) {
                const lastleft = parseInt(lastwindow.style.left) || 0;
                const lasttop = parseInt(lastwindow.style.top) || 0;

                windows.style.left = (lastleft + 20) + "px";
                windows.style.top = (lasttop + 20) + "px";
            }
        } else {
            if (this.height == "auto") {
                windows.style.top = ((window.innerHeight / 2) - 75 + "px");
            } else {
                windows.style.top = ((window.innerHeight - this.height) / 2 + "px");
            }
            windows.style.left = ((window.innerWidth - this.width) / 2 + "px");
        }
        lastwindowpid = this.pid;
        lastwindowtitle = this.title;

        windows.innerHTML = this.content

        // ADDS THE WINDOW TO YOUR SCREEN :D
        if (this.once == false || this.once == true && document.querySelector(`[title="${this.title}"][pid="${this.pid}"]`) == null) {
            windowlocation.insertAdjacentElement("beforeend", windows);
            if (this.resizable) {
                makeWindowResizable(windows);
            }

            console.log(`New Window created: TITLE: "${this.title}" PID: ${this.pid}`)
            console.log(document.querySelector(`[title="${this.title}"][pid="${this.pid}"]`))
            // ADDS THE EVENT LISTNER
            windows.addEventListener("mousedown", (e) => explorerclickManager(e, this.title, this.pid))

            // SUPER COOL CONSOLE LOG FOR THE DEBUGS :O

            // CREATE THE BUTTON ON THE TASKBAR
            if (this.buttonontaskbar) {
                BuildTaskbarButton(this.pid, this.title, this.image);
            }

            // SELECT THE WINDOW
            document.querySelectorAll('.WTop-Bar').forEach(bar => {
                bar.style.background = '';
                bar.style.color = '';
            })
            document.querySelectorAll(`.Window`).forEach(wins => {
                wins.style.zIndex = 1
            })
            const TopBars = document.querySelectorAll(`.WTop-Bar[title="${this.title}"][pid="${this.pid}"]`);
            TopBars.forEach(bar => {
                bar.style.background = 'var(--selection-color)';
                bar.style.color = 'white';
                windows.style.zIndex = 99999
            })
        }
    }
}
class menu {
    constructor(title = "Hello menu", pid = "00001", width = "150", height = "300", button, once = true, content = 'Hello text') {
        // MENU VARIABLES
        this.title = title;
        this.pid = pid;

        this.width = width;
        this.height = height;
        this.button = button;
        if (this.button == null) {
            console.log("button not specified!")
        }

        this.content = content

        let currentpid = parseInt(this.pid);
        while (document.querySelector(`[title="${this.title}"][pid="${this.pid}"]`)) {
            currentpid++;
            this.pid = currentpid.toString().padStart(5, '0');
        }
        // MENU BUILDER

        const menu = document.createElement("div");
        const menupos = button.getBoundingClientRect();
        const menulocation = document.getElementById("Desktop")

        menu.classList.add("Menu");
        menu.setAttribute('pid', this.pid);
        menu.setAttribute('title', this.title);
        menu.style.width = this.width + "px";
        menu.style.height = this.height + "px";
        menu.style.top = (parseInt(menupos.top) - this.height) + "px";
        menu.style.left = parseInt(menupos.left) + "px";
        menu.style.zIndex = "100001"

        menu.innerHTML = this.content

        menulocation.insertAdjacentElement("beforeend", menu)
    }
}
class submenu {
    constructor(title = "Submenu", pid = "00002", width = "160", button, content = '') {
        // Cierra cualquier otro submenú abierto antes de abrir uno nuevo
        const menupos = button.getBoundingClientRect();
        const menulocation = document.getElementById("Desktop");

        const parentSubmenu = button.closest('.submenu');
        document.querySelectorAll('.submenu').forEach(el => {
            if (el !== parentSubmenu) el.remove();
        });
        const menu = document.createElement("div");

        menu.classList.add("submenu", "Menu"); // Hereda estilos base de menú
        menu.setAttribute('pid', pid);
        menu.setAttribute('title', title);
        menu.style.width = width + "px";
        menu.style.height = "auto";
        menu.style.top = menupos.top + "px";
        // Se posiciona justo a la derecha del botón padre
        menu.style.left = (menupos.right - 2) + "px";
        menu.style.zIndex = "100002";
        menu.innerHTML = content;

        menulocation.insertAdjacentElement("beforeend", menu);
    }
}
class topbar {
    constructor(title = "Hello World", pid = "00001", image = "./Styles/ico/devices/windows-icon.png", minimizable = true, maximizable = true, closable = true, isdialog = false) {

        this.title = title;
        this.pid = pid;
        this.image = image;
        this.minimizable = minimizable;
        this.maximizable = maximizable;
        this.closable = closable;
        this.isdialog = isdialog;

    }

    renderbuttons() {
        const showminmaxgroup = this.minimizable || this.maximizable;

        return `
            <div> 
                ${this.image ? `<img src="${this.image}" class="icon" id="${this.pid}">` : ''}
                <p id="${this.pid}">${this.title}</p> 
            </div> 

            <div>
            ${this.isdialog ? `<button pid="${this.pid}" title="${this.title}" onclick=""> <img src="./Styles/ico/actions/help.svg" alt="h"> </button>` : ''}
            
            ${showminmaxgroup ? `
                <button pid="${this.pid}" title="${this.title}" onclick="explorerminimize('${this.title}','${this.pid}')" ${!this.minimizable ? 'disabled' : ''}> 
                    <img src="./Styles/ico/actions/minimize.svg" alt="0"> 
                </button> 
                <button pid="${this.pid}" title="${this.title}" onclick="explorermaximize('${this.title}','${this.pid}')" ${!this.maximizable ? 'disabled' : ''}> 
                    <img src="./Styles/ico/actions/maximize.svg" alt="1"> 
                </button>        
            ` : ''}

            ${this.closable !== undefined ? `
                <button onclick="CloseWindow('${this.title}','${this.pid}');" ${!this.closable ? 'disabled' : ''}> 
                    <img src="./Styles/ico/actions/close.svg" alt="r"> 
                </button>
            </div>
            ` : ''}
        `;
    }
}

/// Construye otras coass
// CONTENDORES Y LAYOUT
function BuildColumn(...childs) {
    return `<section class="Column">${childs.join('')}</section>`;
}
function BuildRow(...childs) {
    return `<section class="Row">${childs.join('')}</section>`;
}
function BuildPanel(...children) {
    return `<div class="WInterior">${children.join('')}</div>`;
}
function BuildGroupBox(title, ...children) {
    return `
        <fieldset class="WGroupBox">
            <legend>${title}</legend>
            ${children.join('')}
        </fieldset>
    `;
}

// CONTROLES BASICOS
function BuildLabel(text, id = '') {
    return `<label ${id ? `id ="${id}"` : ''} class"Label">${text}</label>`
}
function BuildButton(text, onclick = '', id = '', disabled = false) {
    return `<button ${id ? `id="${id}"` : ''} class="Button" onclick="${onclick}" ${disabled ? 'disabled' : ''}>${text}</button>`;
}
function BuildTextBox(id = '', placeholder = '', value = '', readonly = false) {
    return `<input type="text" ${id ? `id="${id}"` : ''} placeholder="${placeholder}" value="${value}" ${readonly ? 'readonly' : ''}>`;
}
function BuildCheckBox(text, id = '', checked = false, onchange = '') {
    return `
        <div class="Row">
            <label class="input" style="margin-top:10px">
                <input type="checkbox">
                <img class="Checkmark" src="./Styles/ico/actions/checkmark-disabled.svg"></img>
            </label>
            <span>${text}</span>
        </div>
    `;
}
function BuildMenuBar(...items) {
    // items: [{ label: "Archivo", onclick: "..." }, ...]
    const btns = items.map(item =>
        `<button class="${item.disabled ? 'disabled' : ''}" onclick="${item.onclick || ''}">${item.label}</button>`
    ).join('');
    return `<div class="explorer_topbar">${btns}</div>`;
}
function BuildRadioButton(name, text, value = '', id = '', checked = false) {
    return `
        <label class="Row" style="cursor: pointer;">
            <input type="radio" name="${name}" value="${value}" ${id ? `id="${id}"` : ''} ${checked ? 'checked' : ''}>
            <span>${text}</span>
        </label>
    `;
}
function BuildSlider(id = '', min = 0, max = 100, value = 50, oninput = '') {
    return `<input type="range" class="input"  ${id ? `id="${id}"` : ''} min="${min}" max="${max}" value="${value}" ${oninput ? `oninput="${oninput}"` : ''}>`;
}
function BuildComboBox(id = '', options = [], onchange = '') {
    const optsHtml = options.map(opt => `<option value="${opt}">${opt}</option>`).join('');
    return `<select ${id ? `id="${id}"` : ''} ${onchange ? `onchange="${onchange}"` : ''}>${optsHtml}</select>`;
}
function BuildTextArea(id = '', rows = 4, value = '', placeholder = '') {
    return `<textarea ${id ? `id="${id}"` : ''} class="TextArea" rows="${rows}" placeholder="${placeholder}" style="width: 100%; resize: none;">${value}</textarea>`;
}
function BuildSeparator() {
    return `<hr class="Separator">`;
}
function BuildCalendar() {
    return `
    <div id="utils-calendar">
        <div class="footer-container-calendar">
            <select id="month" onchange="jump()">
                <option value=0>Enero</option>
                <option value=1>Febrero</option>
                <option value=2>Marzo</option>
                <option value=3>Abril</option>
                <option value=4>Mayo</option>
                <option value=5>Junio</option>
                <option value=6>Julio</option>
                <option value=7>Agosto</option>
                <option value=8>Septiembre</option>
                <option value=9>Octubre</option>
                <option value=10>Noviembre</option>
                <option value=11>Diciembre</option>
            </select>
            <select id="year" onchange="jump()"></select>
        </div>
        <section class="calendar-interior">
            <div class="button-container-calendar">
                <!--<button id="previous" onclick="previous()"> < </button>
                <button id="next" onclick="next()"> > </button>-->
            </div>
            <table class="table-calendar" id="calendar" data-lang="es">
                <thead id="thead-month"></thead>
                <tbody id="calendar-body"></tbody>
            </table>
        </section>
    </div>
    `
}

function BuildTaskbarButton(pid, title, image) {
    // CREATES THE TASKBAR BUTTON ELEMENT AND LOCATES THE POSITION WHERE THE APP BELONGS
    const taskbarbutton = document.createElement("button");
    const taskbarbuttonlocation = document.getElementById("tasksarea");

    // ADDS ALL THE VARIABLES NEEDED INTO THE TASKBAR BUTTON;
    taskbarbutton.classList.add("taskbar-button");
    taskbarbutton.setAttribute('pid', pid);
    taskbarbutton.setAttribute('title', title);
    taskbarbutton.setAttribute('onclick', `explorerdeminimize('${title}','${pid}')`);

    if (!image) {
        taskbarbutton.innerHTML = `<p>${title}</p>`
    } else if (image) {
        taskbarbutton.innerHTML = `<img src="${image}"> <p>${title}</p>`
    }

    // ADDS THE BUTTON TO YOUR SCREEN
    taskbarbuttonlocation.insertAdjacentElement('beforeend', taskbarbutton);
}


function LocateCloseWindow(button) {
    const windowelement = button.closest('.Window');

    title = windowelement.getAttribute("title");
    pid = windowelement.getAttribute("pid");

    CloseWindow(title, pid)
}
function CloseWindow(title, pid) {
    // LOCATES ALL THE ELEMENTS WITH THIS COMMON TAGS AND VANISHED THEM FOREVER :D
    const elementsToRemove = document.querySelectorAll(`[title="${title}"][pid="${pid}"]`);

    elementsToRemove.forEach(el => el.remove());

    lastwindowpid = null
    lastwindowtitle = null
}
function explorerclickManager(event, title, pid) {
    const TopBars = document.querySelectorAll(`.WTop-Bar[title="${title}"][pid="${pid}"]`);
    const CurrentWindow = document.querySelector(`[title="${title}"][pid="${pid}"]`);

    document.querySelectorAll('.WTop-Bar').forEach(bar => {
        bar.style.background = '';
        bar.style.color = '';
    })
    document.querySelectorAll(`.Window`).forEach(wins => {
        wins.style.zIndex = 1
    })

    TopBars.forEach(bar => {
        bar.style.background = 'var(--selection-color)';
        bar.style.color = 'white';
        CurrentWindow.style.zIndex = 99999;
    })

    startX = event.clientX - CurrentWindow.offsetLeft;
    startY = event.clientY - CurrentWindow.offsetTop;

    if (event.target.closest(".WTop-Bar")) {
        activeMoveHandler = (e) => {
            let newX = e.clientX - startX;
            let newY = e.clientY - startY;

            if (newY < 0) newY = 0;
            if (newX > window.innerWidth - 50) newX = window.innerWidth - 50;

            CurrentWindow.style.top = newY + 'px';
            CurrentWindow.style.left = newX + 'px';
        };

        document.addEventListener('mousemove', activeMoveHandler);

        document.addEventListener('mouseup', function _up() {
            document.removeEventListener('mousemove', activeMoveHandler);
            document.removeEventListener('mouseup', _up);

        }, { once: true });
    }
}
function explorerminimize(title, pid) {
    const CurrentWindow = document.querySelector(`[title="${title}"][pid="${pid}"]`);

    CurrentWindow.style.visibility = 'hidden';
    CurrentWindow.style.display = 'none';
}
function explorerdeminimize(title, pid) {
    const CurrentWindow = document.querySelector(`[title="${title}"][pid="${pid}"]`);

    CurrentWindow.style.visibility = '';
    CurrentWindow.style.display = '';
}

let oldx = 0;
let oldy = 0;
let oldposx = 0;
let oldposy = 0;

function explorermaximize(title, pid) {
    const CurrentWindow = document.querySelector(`[title="${title}"][pid="${pid}"]`);
    const currentButton = document.querySelectorAll(`button[title="${title}"][pid="${pid}"]`)[1]
    const currentImage = currentButton.querySelector('img');

    oldx = CurrentWindow.style.width;
    oldy = CurrentWindow.style.height;
    oldposx = CurrentWindow.style.left;
    oldposy = CurrentWindow.style.top;

    CurrentWindow.style.width = window.innerWidth + 'px';
    CurrentWindow.style.height = (window.innerHeight - 36) + 'px';
    CurrentWindow.style.top = '0px';
    CurrentWindow.style.left = '0px'

    currentButton.setAttribute("onclick", `explorerrestore('${title}','${pid}')`)
    currentImage.src = './Styles/ico/actions/restore.svg'
}
function explorerrestore(title, pid) {
    const CurrentWindow = document.querySelector(`[title="${title}"][pid="${pid}"]`);
    const currentButton = document.querySelectorAll('button' + `[title="${title}"][pid="${pid}"]`)[1]
    const currentImage = currentButton.querySelector('img');

    CurrentWindow.style.width = oldx
    CurrentWindow.style.height = oldy
    CurrentWindow.style.top = oldposy
    CurrentWindow.style.left = oldposx

    currentButton.setAttribute("onclick", `explorermaximize('${title}','${pid}')`);
    currentImage.src = './Styles/ico/actions/maximize.svg'
}
function makeWindowResizable(winElement) {
    // Definimos las 8 direcciones posibles
    const directions = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'];

    directions.forEach(dir => {
        const handle = document.createElement('div');
        handle.classList.add('resize-handle', dir);
        winElement.appendChild(handle);

        handle.addEventListener('mousedown', (e) => {
            e.stopPropagation(); // Evita interferir con el arrastre de la Top-Bar
            e.preventDefault();

            // Guardamos coordenadas iniciales y dimensiones de la ventana
            const startMouseX = e.clientX;
            const startMouseY = e.clientY;

            const startWidth = winElement.offsetWidth;
            const startHeight = winElement.offsetHeight;
            const startLeft = winElement.offsetLeft;
            const startTop = winElement.offsetTop;

            const minWidth = 150; // Ancho mínimo permitido
            const minHeight = 100; // Alto mínimo permitido

            function onMouseMove(e) {
                const deltaX = e.clientX - startMouseX;
                const deltaY = e.clientY - startMouseY;

                // Modificar Este (Derecha)
                if (dir.includes('e')) {
                    const newWidth = startWidth + deltaX;
                    if (newWidth > minWidth) {
                        winElement.style.width = newWidth + 'px';
                    }
                }

                // Modificar Sur (Abajo)
                if (dir.includes('s')) {
                    const newHeight = startHeight + deltaY;
                    if (newHeight > minHeight) {
                        winElement.style.height = newHeight + 'px';
                    }
                }

                // Modificar Oeste (Izquierda)
                if (dir.includes('w')) {
                    const newWidth = startWidth - deltaX;
                    if (newWidth > minWidth) {
                        winElement.style.width = newWidth + 'px';
                        winElement.style.left = (startLeft + deltaX) + 'px';
                    }
                }

                // Modificar Norte (Arriba)
                if (dir.includes('n')) {
                    const newHeight = startHeight - deltaY;
                    if (newHeight > minHeight) {
                        winElement.style.height = newHeight + 'px';
                        winElement.style.top = (startTop + deltaY) + 'px';
                    }
                }
            }

            function onMouseUp() {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            }

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    });
}