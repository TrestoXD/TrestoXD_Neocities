function TestEXE() {
    const ui =
        BuildMenuBar(
            { label: "Archivo", onclick: "alert('Menú Archivo')" },
            { label: "Editar", onclick: "alert('Menú Editar')" },
            { label: "Ayuda", disabled: true }
        ) +
        BuildColumn(
            BuildGroupBox("Propiedades del Sistema",
                BuildRow(
                    BuildLabel("Equipo:"),
                    BuildTextBox("", "", "WIN95-PC", true)
                ),
                BuildRow(
                    BuildLabel("Usuario:"),
                    BuildTextBox("", "Escribe tu nombre...", "Administrador")
                ),
                BuildRow(
                    BuildLabel("Entorno:"),
                    BuildComboBox("", ["MS-DOS 7.0", "Windows 95 OSR2", "Modo Seguro"])
                )
            ),

            BuildGroupBox("Configuración de Pantalla y Sonido",
                BuildCheckBox("Habilitar efectos visuales", "", true),
                BuildCheckBox("Reproducir sonido al iniciar", "", false),
                BuildSeparator(),
                BuildRow(
                    BuildLabel("Volumen:"),
                    BuildSlider("", 0, 100, 75, "this.nextElementSibling.textContent = this.value + '%'"),
                    BuildLabel("75%")
                )
            ),

            BuildGroupBox("Modo de Arranque",
                BuildRow(
                    BuildRadioButton("boot_mode", "Normal", "normal", "", true),
                    BuildRadioButton("boot_mode", "Diagnóstico", "diag"),
                    BuildRadioButton("boot_mode", "Paso a paso", "step")
                )
            ),

            BuildRow(
                BuildButton("Aplicar", "TestApply(this)"),
                BuildButton("Cerrar", "LocateCloseWindow(this)")
            )
        );

    new explorer(
        "Propiedades del Sistema",
        undefined,
        "Panel de prueba de controles Windows Forms",
        "440",
        "auto",
        "./Styles/ico/devices/windows-logo.ico",
        false, true, true, true, false, false, true, true, null,
        ui
    ).BuildWindow();
}

// Función auxiliar para probar que los controles devuelven valores reales
function TestApply(btn) {
    const win = btn.closest('.Window');
    const usuario = win.querySelectorAll('input[type="text"]')[1].value;
    const entorno = win.querySelector('select').value;
    const volumen = win.querySelector('input[type="range"]').value;
    const modo = win.querySelector('input[type="radio"]:checked').value;

    const msg = BuildColumn(
        BuildRow(
            BuildLabel(`✔ Configuración guardada para <b>${usuario || 'Invitado'}</b>.`)
        ),
        BuildPanel(
            BuildColumn(
                BuildLabel(`• Entorno: ${entorno}`),
                BuildLabel(`• Volumen: ${volumen}%`),
                BuildLabel(`• Arranque: ${modo}`)
            )
        ),
        BuildRow(
            BuildButton("Aceptar", "LocateCloseWindow(this)")
        )
    );

    new explorer(
        "Sistema",
        undefined,
        "Diálogo de confirmación",
        "320",
        "auto",
        "./Styles/devices/windows-logo.ico",
        false, false, false, true, true, true, true, false, null,
        msg
    ).BuildWindow();
}
