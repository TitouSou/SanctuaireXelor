#!/bin/sh
# Mesure la stabilité de l'optimiseur du niveau 200 : 6 graines en parallèle (environ une minute au plus).
# Usage : sh outils/essai_graines_200.sh <dossier de sortie> [options de l'optimiseur]
d=$1; shift
for g in 1 2 3 4 5 6; do node outils/optimiseur_200.mjs --graine $g --sortie $d/g$g.json "$@" & done; wait
node -e 'for(let g=1;g<=6;g++){const r=JSON.parse(require("fs").readFileSync(process.argv[1]+"/g"+g+".json"));console.log(g,r.score,r.contraintesRespectees,r.secondes+"s",Object.values(r.objets).slice(0,10).join(" ; "))}' $d
