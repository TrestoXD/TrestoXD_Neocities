function loadSavedTheme() {
    const savedBg = localStorage.getItem('settings_background');
    const savedBgSize = localStorage.getItem('settings_bg_size');
    const savedSel = localStorage.getItem('settings_selection');
    const savedBody = localStorage.getItem('settings_body');

    displaybackgroundchange(savedBg);
    displaybgsizechange(savedBgSize);
    displayselectionchange(savedSel);
    displaybodychange(savedBody);
}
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
desktop_shortcuts();
