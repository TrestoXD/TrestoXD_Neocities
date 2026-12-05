var r = document.querySelector(':root');
let initialSettings = {};

function displayexe() {
    initialSettings = {
        bg: localStorage.getItem('settings_background') || '#008080',
        bgSize: localStorage.getItem('settings_bg_size') || 'mosaic',
        sel: localStorage.getItem('settings_selection') || '#000080',
        body: localStorage.getItem('settings_body') || '#c3c3c3'
    };

    // 1. Vista previa interactiva
    // 1. Vista previa interactiva idéntica a Windows 95
    // 1. Vista previa con barras activas en color y "Window Text" visible
    const previewHTML = `
        <div class="preview" style="position:relative; height:200px; background: var(--bakground-color, #008080); background-repeat: var(--bg-repeat, repeat); background-size: var(--bg-size-preview, 120px); background-position: center; border-style:solid; border-width:2px; border-color: var(--terbody-color) white white var(--terbody-color); box-shadow: 1px 1px black inset; margin: 8px 8px 4px 8px; overflow:hidden;">
            
            <!-- Ventana Inactiva -->
            <div style="position:absolute; top:8px; left:14px; width:310px; height:128px; background-color: var(--body-color); border-style:solid; border-width:2px; border-color: white black black white; box-shadow: -1px -1px var(--terbody-color) inset; padding:2px; box-sizing:border-box;">
                <div class="WTop-Bar" style="height:20px; pointer-events:none; margin-bottom:0;">
                    <div><p style="margin:0;">Inactive Window</p></div>
                    <div>
                        <button disabled><img src="./Styles/ico/actions/minimize.svg" alt="0"></button>
                        <button disabled><img src="./Styles/ico/actions/maximize.svg" alt="1"></button>
                        <button disabled style="margin-left:2px;"><img src="./Styles/ico/actions/close.svg" alt="r"></button>
                    </div>
                </div>
            </div>

            <!-- Ventana Activa -->
            <div style="position:absolute; top:38px; left:20px; width:315px; height:150px; background-color: var(--body-color); border-style:solid; border-width:2px; border-color: white black black white; box-shadow: -1px -1px var(--terbody-color) inset; padding:2px; box-sizing:border-box;">
                <div class="" style="display: flex; flex-direction: row; color: white !important; height:20px; pointer-events:none; margin-bottom:0; background: var(--selection-color) !important; justify-content: space-between; height: 20px; padding: 2px 4px 2px 4px;">
                    <div><p style="margin:0px; left: 6px; top: 2px; text-align: left; font-weight: bolder; font-size: calc(16px - var(--fontsize));">Active Window</p></div>
                    <div style="display: flex; flex-direction: row; align-self: center; flex-wrap: nowrap; padding-left: 2px;">
                        <button><img style="position: absolute; padding:0; margin: 0; width:13px; transform: translate(-60%, 20%) scale(0.8); " src="./Styles/ico/actions/minimize.svg" alt="0"></button>
                        <button><img style="position: absolute; padding:0; margin: 0; width:13px; transform: translate(calc(-50%), calc(-55%));"src="./Styles/ico/actions/maximize.svg" alt="1"></button>
                        <button style="margin-left:2px;"><img style="position: absolute; padding:0; margin: 0; width:13px; transform: translate(calc(-50%), calc(-55%));" src="./Styles/ico/actions/close.svg" alt="r"></button>
                    </div>
                </div>
                <div style="display:flex; flex-direction:row; padding:2px 0;">
                    <span style="padding:1px 6px;">Normal</span>
                    <span style="padding:1px 6px; color: var(--secbody-color); text-shadow: 1px 1px 0px white;">Disabled</span>
                    <span style="padding:1px 6px; background: var(--selection-color); color:white;">Selected</span>
                </div>
                <div class="WInterior" style="height:95px; padding:4px; display:flex; justify-content:space-between; align-items:flex-start;">
                    <span style="font-weight:bold;">Window Text</span>
                </div>
            </div>

            <!-- Message Box -->
            <div style="position:absolute; top:93px; left:27px; width:215px; height:87px; background-color: var(--body-color); border-style:solid; border-width:2px; border-color: white black black white; box-shadow: -1px -1px var(--terbody-color) inset; padding:2px; box-sizing:border-box;">
                <div class="WTop-Bar" style="background: var(--selection-color) !important; color: white !important; height:20px; pointer-events:none; margin-bottom:0;">
                    <div><p style="margin:0;">Message Box</p></div>
                    <div>
                        <button><img src="./Styles/ico/actions/close.svg" alt="r"></button>
                    </div>
                </div>
                <div style="padding:6px 6px;">Message Text</div>
                <div style="text-align:center;">
                    <button style="min-width:65px; height:22px;">OK</button>
                </div>
            </div>
        </div>
    `;

    // 2. Controles usando tus clases BuildColumn y BuildRow
    const controlsHTML = BuildColumn(
        // Fila 1: Scheme + Save As + Delete
        BuildRow(
            `<div style="flex:1; display:flex; flex-direction:column; border:none;">
                <label class="WLabel">Scheme:</label>
                <select id="scheme-select" style="width:100%;" onchange="applyPresetScheme(this.value)">
                    <option value="standard">Windows Standard</option>
                    <option value="eggplant">Eggplant</option>
                    <option value="desert">Desert</option>
                    <option value="sky">Sky</option>
                </select>
            </div>`,
            `<div style="display:flex; align-items:flex-end; gap:4px; align-self:flex-end;">
                ${BuildButton('Save As...', '', 'btn-save', true)}
                ${BuildButton('Delete', '', 'btn-del', true)}
            </div>`
        ),

        // Fila 2: Background + Size + Selection
        BuildRow(
            `<div style="flex:2; display:flex; flex-direction:column; border:none;">
                <label class="WLabel">Desktop / Wallpaper:</label>
                <select id="background" style="width:100%;" onchange="displaybackgroundchange(this.value)">
                    <option value="#008080">Classic</option>
                    <option value="#482548">Eggplant</option>
                    <option value="#000080">Eiffel 65</option>
                    <option value="#a2dbd2">Shore</option>
                    <option value="clouds">Clouds</option>
                    <option value="bliss">Bliss</option>
                    <option value="cloudy">Cloudy (Without Meatballs)</option>
                    <option value="setup">SetUp!</option>
                </select>
            </div>`,
            `<div style="width:95px; display:flex; flex-direction:column;">
                <label class="WLabel">Size:</label>
                <select id="bg-size-select" style="width:100%;" onchange="displaybgsizechange(this.value)">
                    <option value="mosaic">Mosaic</option>
                    <option value="extend">Extend</option>
                </select>
            </div>`,
            `<div style="flex:1; display:flex; flex-direction:column;">
                <label class="WLabel">Selection:</label>
                <select id="selection" style="width:100%;" onchange="displayselectionchange(this.value)">
                    <option value="#000080">Classic</option>
                    <option value="linear-gradient(90deg,#002060 0%, #a0c8ef 100%)">Me</option>
                    <option value="#a85400">Highlighter</option>
                    <option value="#00a800">Plant</option>
                    <option value="#800000">Brick</option>
                    <option value="#00bfbc">Aqua</option>
                </select>
            </div>`
        ),

        // Fila 3: Body Color + Size + Color + B/I
        BuildRow(
            `<div style="flex:2; display:flex; flex-direction:column; border:none;">
                <label class="WLabel">Window / Body:</label>
                <select id="bodycolor" style="width:100%;" onchange="displaybodychange(this.value)">
                    <option value="#c3c3c3">Classic</option>
                    <option value="#f4c1ca">Pinky</option>
                    <option value="#8397c3">SKY</option>
                    <option value="#d3c3b6">Desert</option>
                </select>
            </div>`,
            `<div style="width:58px; display:flex; flex-direction:column;">
                <label class="WLabel">Size:</label>
                <select disabled style="width:100%;"><option></option></select>
            </div>`,
            `<div style="flex:1; display:flex; flex-direction:column;">
                <label class="WLabel">Color:</label>
                <div style="display:flex; gap:2px;">
                    <select disabled style="flex:1; min-width:30px;"><option></option></select>
                    ${BuildButton('<b>B</b>', '', '', true)}
                    ${BuildButton('<i>I</i>', '', '', true)}
                </div>
            </div>`
        )
    );

    // 3. Estructura completa con .WNavInterior
    const windowBody = `
        <div class="WNavInterior">
            <nav>
                <button disabled>Background</button>
                <button disabled>Screen Saver</button>
                <button style="border-bottom-color: var(--body-color); z-index:2; padding-bottom:6px; transform:translateY(2px);">Appearance</button>
                <button disabled>Settings</button>
            </nav>
            <section style="background-color: var(--body-color); padding-bottom: 4px;">
                ${previewHTML}
                ${controlsHTML}
            </section>
            <div>
                ${BuildButton('OK', 'saveAndCloseDisplay(this)')}
                ${BuildButton('Cancel', 'cancelDisplay(this)')}
                ${BuildButton('Apply', 'applyDisplaySettings()')}
            </div>
        </div>
    `;

    new explorer(
        "Display Properties",
        undefined,
        "Customize OS appearance",
        "550",
        "auto",
        '',
        true,   // once: true
        false,  // maximizable: false
        false,  // minimizable: false
        true,   // closable: true
        false,
        true,   // isdialog: true
        true,
        true,
        false,  // resizable: false
        windowBody
    ).BuildWindow();

    // Cargar valores guardados de forma segura
    const bgSelect = document.getElementById('background');
    const selSelect = document.getElementById('selection');
    const bodySelect = document.getElementById('bodycolor');

    if (bgSelect) bgSelect.value = initialSettings.bg;
    if (selSelect) selSelect.value = initialSettings.sel;
    if (bodySelect) bodySelect.value = initialSettings.body;
}
// --- FUNCIONES DE CAMBIO DE COLOR ---
function displaybackgroundchange(color) {
    if (color == "clouds") {
        r.style.setProperty('--bakground-color', "url('/C/Styles/Wallpapers/Colouds.png')");
    } else if (color == "bliss") {
        r.style.setProperty('--bakground-color', "url('/C/Styles/Wallpapers/bliss.png')");
    } else if (color == "underconstruction") {
        r.style.setProperty('--bakground-color', "url('/C/Styles/Wallpapers/underconstruction_Wallpaper.png')");
    } else if (color == "cloudy"){
        r.style.setProperty('--bakground-color', "url('/C/Styles/Wallpapers/Cloudy_Chance.png')");
    } else if (color == "setup"){
        r.style.setProperty('--bakground-color', "url('/C/Styles/Wallpapers/setup_Wallpaper.png')");
    } else {
        r.style.setProperty('--bakground-color', color);
    }
    localStorage.setItem('settings_background', color);
}
function displaybgsizechange(mode) {
    if (mode === 'extend') {
        r.style.setProperty('--bg-repeat', 'no-repeat');
        r.style.setProperty('--bg-size', '100% 100%');
        r.style.setProperty('--bg-size-preview', '100% 100%');
    } else {
        r.style.setProperty('--bg-repeat', 'repeat');
        r.style.setProperty('--bg-size', '500px');
        r.style.setProperty('--bg-size-preview', '120px');
    }
    localStorage.setItem('settings_bg_size', mode);
}

function displayselectionchange(color) {
    r.style.setProperty('--selection-color', color);
    localStorage.setItem('settings_selection', color);
}
function displaybodychange(color) {
    if (color == "#c3c3c3") {
        r.style.setProperty('--body-color', color);
        r.style.setProperty('--secbody-color', "#a0a0a0");
        r.style.setProperty('--terbody-color', "#808080");
    } else if (color == "#f4c1ca") {
        r.style.setProperty('--body-color', color);
        r.style.setProperty('--secbody-color', "#be8d96");
        r.style.setProperty('--terbody-color', "#a16a73");
    } else if (color == "#8397c3") {
        r.style.setProperty('--body-color', color);
        r.style.setProperty('--secbody-color', "#6376a0");
        r.style.setProperty('--terbody-color', "#3b5180");
    } else if (color == "#d3c3b6") {
        r.style.setProperty('--body-color', color);
        r.style.setProperty('--secbody-color', "#b9a798");
        r.style.setProperty('--terbody-color', "#887362");
    }
    localStorage.setItem('settings_body', color);
}
// --- FUNCIONES DE BOTONES (OK, CANCEL, APPLY Y SCHEMES) ---
function applyDisplaySettings() {
    const bg = document.getElementById('background').value;
    const sel = document.getElementById('selection').value;
    const body = document.getElementById('bodycolor').value;
    localStorage.setItem('settings_background', bg);
    localStorage.setItem('settings_selection', sel);
    localStorage.setItem('settings_body', body);
    initialSettings = { bg, sel, body };
}
function saveAndCloseDisplay(btn) {
    applyDisplaySettings();
    LocateCloseWindow(btn);
}
function cancelDisplay(btn) {
    displaybackgroundchange(initialSettings.bg);
    displayselectionchange(initialSettings.sel);
    displaybodychange(initialSettings.body);
    LocateCloseWindow(btn);
}
function applyPresetScheme(scheme) {
    if (scheme === 'standard') {
        displaybackgroundchange('#008080');
        displayselectionchange('#000080');
        displaybodychange('#c3c3c3');
    } else if (scheme === 'eggplant') {
        displaybackgroundchange('#482548');
        displayselectionchange('#800000');
        displaybodychange('#c3c3c3');
    } else if (scheme === 'desert') {
        displaybackgroundchange('#d3c3b6');
        displayselectionchange('#a85400');
        displaybodychange('#d3c3b6');
    } else if (scheme === 'sky') {
        displaybackgroundchange('#8397c3');
        displayselectionchange('#000080');
        displaybodychange('#8397c3');
    }
    document.getElementById('background').value = localStorage.getItem('settings_background');
    document.getElementById('selection').value = localStorage.getItem('settings_selection');
    document.getElementById('bodycolor').value = localStorage.getItem('settings_body');
}