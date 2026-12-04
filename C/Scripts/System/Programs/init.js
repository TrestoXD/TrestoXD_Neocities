function loadSavedTheme() {
    const root = document.documentElement;
    const savedBg = localStorage.getItem('settings_background');
    const savedBgSize = localStorage.getItem('settings_bg_size');
    const savedSel = localStorage.getItem('settings_selection');
    const savedBody = localStorage.getItem('settings_body');

    // 1. Fondo o Wallpaper
    if (savedBg) {
        if (savedBg === "clouds") {
            root.style.setProperty('--bakground-color', "url('./Wallpapers/Colouds.png')");
        } else if (savedBg === "bliss") {
            root.style.setProperty('--bakground-color', "url('./Wallpapers/bliss.png')");
        } else if (savedBg === "underconstruction") {
            root.style.setProperty('--bakground-color', "url('./Wallpapers/underconstruction_Wallpaper.png')");
        } else if (savedBg === "cloudy") {
            root.style.setProperty('--bakground-color', "url('./Wallpapers/Cloudy_Chance.png')");
        }else {
            root.style.setProperty('--bakground-color', savedBg);
        }
    }

    // 2. Tamaño (Mosaic / Extend)
    if (savedBgSize === 'extend') {
        root.style.setProperty('--bg-repeat', 'no-repeat');
        root.style.setProperty('--bg-size', '100% 100%');
        root.style.setProperty('--bg-size-preview', '100% 100%');
    } else if (savedBgSize === 'mosaic') {
        root.style.setProperty('--bg-repeat', 'repeat');
        root.style.setProperty('--bg-size', '500px');
        root.style.setProperty('--bg-size-preview', '120px');
    }

    // 3. Color de selección
    if (savedSel) {
        root.style.setProperty('--selection-color', savedSel);
    }

    // 4. Color de ventanas (Body)
    if (savedBody) {
        root.style.setProperty('--body-color', savedBody);
        if (savedBody === "#c3c3c3") {
            root.style.setProperty('--secbody-color', "#a0a0a0");
            root.style.setProperty('--terbody-color', "#808080");
        } else if (savedBody === "#f4c1ca") {
            root.style.setProperty('--secbody-color', "#be8d96");
            root.style.setProperty('--terbody-color', "#a16a73");
        } else if (savedBody === "#8397c3") {
            root.style.setProperty('--secbody-color', "#6376a0");
            root.style.setProperty('--terbody-color', "#3b5180");
        } else if (savedBody === "#d3c3b6") {
            root.style.setProperty('--secbody-color', "#b9a798");
            root.style.setProperty('--terbody-color', "#887362");
        }
    }
}

// Ejecutar inmediatamente y también asegurar tras cargar el DOM
loadSavedTheme();
window.addEventListener('DOMContentLoaded', loadSavedTheme);

async function desktop_shortcuts() {
    try {
        const respuesta = await fetch("registry/desktop.json");
        if (!respuesta.ok) throw new Error("JSON NO DISPONIBLE");
        
        grid_width = Math.trunc(window.innerWidth / 90);
        grid_height = Math.trunc(window.innerHeight / 80);
        console.log(grid_width, grid_height);

        const data = await respuesta.json();
        const desktop = document.getElementById("Overlay");

        if(!desktop) throw new Error("¿No se ha encontrado el escritorio?\n ¿Que has echo campeon?")

        for (const item of data.Files) {
            const shortcut = document.createElement("button");
            const shortcut_img = document.createElement("img");
            const shortcut_p = document.createElement("p");
            shortcut_p.textContent = item.name;
            if(item.icon == null || item.icon == undefined || item.icon == ""){
                item.icon = "./Styles/ico/mimetypes/executable.ico";
            }

            // Le añadimos el icono super chachi pistachi
            shortcut_img.src = item.icon;

            // Le añadimos su clase
            shortcut.classList.add("desktop_button");

            // Añadimos la imagen y el texto al boton
            shortcut.appendChild(shortcut_img);
            shortcut.appendChild(shortcut_p);

            // Le añadimos el ejecutable al boton
            
            const executable = item.DirectAcces?.executable;
            const executeon = item.DirectAcces?.execute_on;
            
            if(executable){
            shortcut.addEventListener('dblclick', () => {
                if(typeof window[executable] === "function"){
                    window[executable](executeon);
                }
                else if(executable){
                    window.open(executable, "_blank");
                }
            })}
            

            // Añadimos el boton
            desktop.appendChild(shortcut);
        }
    } catch (error) {
        console.error("Error cargando los accesos directos: ", error);
    }
}

loadSavedTheme();
desktop_shortcuts();
