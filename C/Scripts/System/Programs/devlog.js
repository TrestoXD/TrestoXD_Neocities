function DevlogEXE() {
    const ui =
        BuildMenuBar(
            { label: "Archivo", disabled: true },
            { label: "Editar", disabled: true },
            { label: "Ayuda", disabled: true }
        ) +
        BuildRow(
            BuildColumn(
                BuildGroupBox("Calendar", BuildCalendar()),
                BuildGroupBox("Tree",
                    `
                        <div class="container-tree">
      <ul>
        <li>static
          <ul>
            <li>css
              <ul>
                <li>style.css</li>
              </ul>
            </li>
             <li>genericons
               <ul>
                 <li>COPYING.txt</li>
                 <li>genericons.css</li>
                 <li>Genericons.eot</li>
                 <li>Genericons.svg</li>
                 <li>Genericons.ttf</li>
                 <li>Genericons.woff</li>
                 <li>LICENSE.txt</li>
                 <li>README.md</li>
               </ul>
             </li>
            <li>images
              <ul>
                <li>creativecommons_public-domain_80x15.png</li>
                <li>gnu-head-mini.png</li>
                <li>questioncopyright-favicon.png</li>
              </ul>
            </li>
            <li>js
              <ul>
                <li>functions.js</li>
                <li>jquery-3.1.1.js</li>
              </ul>
              </li>
          </ul>
        </li>
        <li>templates
          <ul>
            <li>archives.html</li>
            <li>article.html</li>
            <li>article_info.html</li>
            <li>author.html</li>
            <li>authors.html</li>
            <li>base.html</li>
            <li>category.html</li>
            <li>index.html</li>
            <li>page.html</li>
            <li>pagination.html</li>
            <li>period_archives.html</li>
            <li>tag.html</li>
            <li>taglist.html</li>
            <li>tags.html</li>
          </ul>
        </li>
      </ul>
    </div>
                    `
                )
            ),
            BuildColumn(
                BuildGroupBox("Journal",
                    BuildTextArea()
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
    review_date();
}
