// ============================================================//
// =============    GENERATION HTML CALENDRIER    =============//
// ============================================================//

// =============    Structure à créer pour chaque l:    =============//
//                <tr>
//                    <td class="cell1"><a href="/jardin/details/libre.html">Courgettes</a></td>
//                    <td class="cell cellM1"></td>
//                    <td class="cell cellM2"></td>
//                    <td class="cell cellM3"></td>
//                    <td class="cell cellM4"></td>
//                    <td class="cell cellM5"></td>
//                    <td class="cell cellM6"></td>
//                    <td class="cell cellM7"></td>
//                    <td class="cell cellM8"></td>
//                    <td class="cell cellM9"></td>
//                    <td class="cell cellM10"></td>
//                    <td class="cell cellM11"></td>
//                    <td class="cell cellM12"></td>
//                </tr> -->               

// Fonction de conversion des intervalles de mois : "3-4,6-8,11" → [3, 4, 6, 7, 8, 11]
function Nbmois(str) {
    return str.split(",").flatMap(part => {
        const [a, b] = part.split("-").map(Number);
        return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a];
    });
}

fetch("/jardin/CalendrierData.json")
    .then(res => res.json())
    .then(listePotager => {
        const tbody = document.querySelector("#calendrier tbody");

        listePotager.forEach(elmt => {
            const tr = document.createElement("tr");

            // création 1ère cellule avec nom & lien
            const tdNom = document.createElement("td");
            tdNom.innerHTML = `<a href="/jardin/details.html?id=${elmt.id}">${elmt.nom}</a>`;
            tr.appendChild(tdNom);

            // 12 cellules vides (les lignes sont créées en CSS)
            // + récupération des dates de plantation
            for (let Mois = 1; Mois <= 12; Mois++) {
                const td = document.createElement("td");
                td.className = `cell cellM${Mois}`;
                const tips = []; // variable tableau récupération des tips
                
                if (Nbmois(elmt.semis).includes(Mois)) {
                    td.classList.add("actif-l1");
                    if (elmt.Tsemis != "") tips.push(elmt.Tsemis);
                }
                if (Nbmois(elmt.repiquage).includes(Mois)) {
                    td.classList.add("actif-l2");
                    if (elmt.Trepiq != "") tips.push(elmt.Trepiq);
                }
                if (Nbmois(elmt.recolte).includes(Mois)) {
                    td.classList.add("actif-l3");
                    if (elmt.Trecolte != "") tips.push(elmt.Trecolte);
                }
                if (tips.length>0) { // si au moins 1 tip est présent
                    td.classList.add("tip"); // ajout classe tip
                    td.dataset.tip = tips.join("\n"); // concaténation des tips avec séparateur \n
                }
                tr.appendChild(td);
            }
            tbody.appendChild(tr);
        });
    });