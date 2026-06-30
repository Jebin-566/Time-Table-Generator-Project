function createSubjects() {
    let count = document.getElementById("subjectCount").value;
    let box = document.getElementById("subjectBox");
    box.innerHTML = "<h3>Subjects</h3>";

    for (let i = 0; i < count; i++) {
        box.innerHTML += `
            <input placeholder="Subject Name">
            <input placeholder="Primary Staff">
            <input placeholder="Alternative Staff">
            <select>
                <option value="theory">Theory</option>
                <option value="lab">Lab</option>
            </select>
            <br><br>
        `;
    }
}

function generate() {
    let inputs = document.querySelectorAll("#subjectBox input, #subjectBox select");
    let subjects = [];

    for (let i = 0; i < inputs.length; i += 4) {
        subjects.push({
            name: inputs[i].value,
            primary: inputs[i + 1].value,
            alternative: inputs[i + 2].value,
            type: inputs[i + 3].value
        });
    }

    fetch("/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjects })
    })
    .then(res => res.json())
    .then(data => {
        let days = Object.keys(data);

        let head = document.getElementById("headRow");
        head.innerHTML = `
            <th>Day</th>
            <th>P1</th>
            <th>P2</th>
            <th class="horizontal">BREAK</th>
            <th>P3</th>
            <th class="horizontal">LUNCH</th>
            <th>P4</th>
            <th>P5</th>
        `;

        let body = document.querySelector("#timetable tbody");
        body.innerHTML = "";

        days.forEach((day, index) => {
            let row = `<tr><td><b>${day}</b></td>`;

            row += `<td>${data[day][0].subject}<br><small>${data[day][0].staff}</small></td>`;
            row += `<td>${data[day][1].subject}<br><small>${data[day][1].staff}</small></td>`;

            if (index === 0) {
                row += `<td class="vertical" rowspan="${days.length}">BREAK</td>`;
            }

            row += `<td>${data[day][3].subject}<br><small>${data[day][3].staff}</small></td>`;

            if (index === 0) {
                row += `<td class="vertical" rowspan="${days.length}">LUNCH</td>`;
            }

            row += `<td>${data[day][5].subject}<br><small>${data[day][5].staff}</small></td>`;
            row += `<td>${data[day][6].subject}<br><small>${data[day][6].staff}</small></td>`;

            row += `</tr>`;
            body.innerHTML += row;
        });
    });
}
