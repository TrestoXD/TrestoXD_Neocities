let state = false;
let title = 'startmenu'
let pid = '00001'

function startmenuexe(button){
    if(state == false){


    new menu(title,pid,'200',undefined,button,undefined,`
        <div class="minmenu">
            <div class="title">
                <h1>WEB<span>95</span></h1>
            </div>
            <div style="display:flex; flex-direction:column; width:100%;">
                <button class="button_noborder" onmouseenter=""> <img src="./Styles/ico/places/folder-program.ico"> <p>Programs</p> <img class=arrow src=./Styles/ico/actions/Arrow.ico> </button>
                <button class="button_noborder" onmouseenter=""> <img src="./Styles/ico/places/folder-documents.ico"> <p>Documents</p> <img class=arrow src=./Styles/ico/actions/Arrow.ico> </button>
                <button class="button_noborder" onmouseenter=""> <img src="./Styles/ico/apps/settings.ico"> <p>Settings</p> <img class=arrow src=./Styles/ico/actions/Arrow.ico> </button>
                <button class="button_noborder" onmouseenter=""> <img src="./Styles/ico/actions/file-search.ico"> <p>Search</p> <img class="arrow" src=./Styles/ico/actions/Arrow.ico> </button>
                <button class="button_noborder" onclick="CloseMenu('${title}','${pid}'); WebhelpEXE()"> <img src=./Styles/ico/places/help-book.ico> <p>Help</p></button>
                <button class="button_noborder" onclick="CloseMenu('${title}','${pid}'); runexe()"> <img src=./Styles/ico/status/executable-hourglass.ico> <p>Run...</p></button>
                <hr>
                <button class="button_noborder" onmouseenter="" style=bottom:0;> <img src=./Styles/ico/actions/turnoffcomputer.ico> <p class="disabled">ShutDown...</p></button>
            </div>
        </div>
        `)
    state = true;
    }else{
        CloseMenu(title,pid)
    }
}
function CloseMenu(title,pid){
        state = false
        CloseWindow(title,pid)
}