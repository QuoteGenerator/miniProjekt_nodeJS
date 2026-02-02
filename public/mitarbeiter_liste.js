// Daten vom Node.js-Server holen
fetch('/api/mitarbeiter')
    .then(response => response.json())
    .then(data => {
        const ul = document.getElementById('mitarbeiter-list');
        data.forEach(m => {
            const li = document.createElement('li');
            li.textContent = `${m.vorname} ${m.nachname}`;
            ul.appendChild(li);
        });
    })
    .catch(err => {
        console.error(err);
        const ul = document.getElementById('mitarbeiter-list');
        ul.innerHTML = '<li>Fehler beim Laden der Mitarbeiterdaten.</li>';
    });