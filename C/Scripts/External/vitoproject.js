// States:
/*
    Active      ![Static Badge](https://img.shields.io/badge/State-Active-brightgreen?style=plastic)    Esta activo
    Dormant     ![Static Badge](https://img.shields.io/badge/State-Dormant-yellow?style=plastic)        Esta durmiendo pero no cerrado
    Deprecated  ![Static Badge](https://img.shields.io/badge/State-Deprecated-orange?style=plastic)     No se aconseja su uso ya que tiene muchos errores
    Archived    ![Static Badge](https://img.shields.io/badge/State-Archived-purple?style=plastic)       Esta archivado
    Mainteind   ![Static Badge](https://img.shields.io/badge/State-Mainteind-blue?style=plastic)        Se mantiene las actualizaciones de seguridad pero nada mas
    Abandoned   ![Static Badge](https://img.shields.io/badge/State-Abandonated-red?style=plastic)       Esta abandonado :c
*/

let projectcommands = {
    "--help": function() {
        return `
Commands of Projects:
    --list        
    --open (project)`;
    },
};


async function readprojects() {
    try {
        const respuesta = await fetch("registry/projects.json");
        if (!respuesta.ok) throw new Error("JSON NO DISPONIBLE");

        const projects = await respuesta.json();
        let projectNames = [];

        for (const item of projects.project) {
            const keyName = item.name.toLowerCase();
            projectNames.push(keyName);

            let textcontent =
                `
- Name:         ${item.name}
- RepoLink:     <a href="${item.repolink}">LINK</a> 
- RepoName:     ${item.repo}
- State:        ${item.state}

- Lenguaje:     [${item.lenguaje}]
- Descripción:  ${item.description}
            `
            //console.log(textcontent, command);
            projectcommands[`--${keyName}`] = function () {
                return textcontent
            };
            projectcommands[`--open ${keyName}`] = function () {
                return textcontent;
            };

            projectcommands["--list"] = function () {
                return `\n${projectNames.join("\n")}\n`;
            }
        }
    } catch (error) {
        console.error(error);
    }
}

readprojects();

function ProjectsExe() {
    readprojects();
    console.log(projectcommands);
    cmdexe("Github Projects", "", projectcommands,
        `
=======================================
▄──▄ ▄──▄ ▄──▄    ▄ ▄──▄ ▄──▄ ▄──▄ ▄──▄ 
█  █ █  █ █  █    █ █  █ █  █ █  █ █  █ 
█──▀ █─_▀ █  █ █  █ █──▀ █       █ ▀──▄ 
▀    ▀  ▀ ▀──▀ ▀──▀ ▀──▀ ▀──▀    ▀ ▀──▀ 
=======================================
If you need help use the "--help" command
        `);
    //console.log(projectcommands);
}