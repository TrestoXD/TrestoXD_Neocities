function DevlogEXE() {
    const ui =
        BuildMenuBar(
            { label: "Archivo", disabled: true },
            { label: "Editar", disabled: true },
            { label: "Ayuda", disabled: true }
        ) +
            BuildColumn(
                BuildLabel("DEVLOG JOURNAL"),
                BuildRow(
                    BuildColumn(
                        BuildGroupBox("Calendar"),
                        BuildGroupBox("Tree")
                    ),
                    BuildColumn(
                        BuildGroupBox("Journal",
                            BuildTextArea()
                        )
                    )
                )
        );

    new explorer(
        "Devlog",
        undefined,
        "Donde almaceno mis avanzes con mis proyectos",
        "700",
        "500",
        "./Styles/ico/places/devlog.ico",
        false, true, true, true, false, false, true, true, null,
        ui
    ).BuildWindow();
}
