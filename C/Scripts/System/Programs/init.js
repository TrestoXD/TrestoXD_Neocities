async function desktop_shortcuts() {
    try {
        const respuesta = await fetch("registry/desktop.json");
        if (!respuesta.ok) throw new Error("JSON NO DISPONIBLE");
        
        grid_width = Math.trunc(window.innerWidth / 90);
        grid_height = Math.trunc(window.innerHeight / 80);
        console.log(grid_width, grid_height);

        const data = await respuesta.json();

        for (const item of data.Icons) {
            const shortcut = document.createElement("button");
            const shortcut_img = document.createElement("img");
            const shortcut_p = document.createElement("p");
            shortcut_p.textContent = item.name;
            if(item.icon == null || item.icon == undefined || item.icon == ""){
                item.icon = "./Styles/AppIcons/executable.ico";
            }
            shortcut_img.src = item.icon;
            shortcut.classList = "desktop_button"
            shortcut.appendChild(shortcut_img);
            shortcut.appendChild(shortcut_p);

            console.log(item.executable)
            shortcut.ondblclick = item.executable;

            const desktop = document.getElementById("Overlay");
            desktop.appendChild(shortcut);
        }
    } catch (error) {

    }
}

desktop_shortcuts();