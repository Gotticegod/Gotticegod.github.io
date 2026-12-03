// Récupère l'id depuis l'URL : details.html?id=courgettes
const id = new URLSearchParams(window.location.search).get("id");

fetch("/jardin/DetailsData.json")
    .then(res => res.json())
    .then(dataplant => {
        const plantations = dataplant.find(l => l.id === id);

        if (!plantations) {
            document.getElementById("fiche").innerHTML = "<h1>Plantation introuvable</h1>";
            return;
        }

        document.title = plantations.nom;

        document.getElementById("fiche").innerHTML = `
            <h1>${plantations.nom}</h1>
            <img src="${plantations.image}" alt="${plantations.nom}" class="fiche-img">

            <table class="detail-plant">
                <colgroup>
                        <col style="width: 20%">   <!-- Catégorie -->
                        <col style="width: 80%">   <!-- Explications -->
                </colgroup>
                <tr>
                    <td class="categ">Variétés : </td>
                    <td class="details">${plantations.variete}</td>
                </tr>
                <tr>
                    <td class="categ">Semis : </td>
                    <td class="details">${plantations.semis}</td>
                </tr>
                <tr>
                    <td class="categ">Plantation : </td>
                    <td class="details">${plantations.plantation}</td>
                </tr>
                <tr>
                    <td class="categ">Entretien : </td>
                    <td class="details">${plantations.entretien}</td>
                </tr>
                <tr>
                    <td class="categ">Récolte : </td>
                    <td class="details">${plantations.recolte}</td>
                </tr>
                <tr>
                    <td class="categ">Climat : </td>
                    <td class="details">${plantations.climat}</td>
                </tr>
                <tr>
                    <td class="categ">Important : </td>
                    <td class="details">${plantations.important}</td>
                </tr>
            </table>

            <a href="/jardin/calendrier.html" class="bpnavig">&#8617;&#xFE0E; Retour</a>
        `;
        document.dispatchEvent(new Event("fichePrete"));
    });