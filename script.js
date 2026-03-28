let records = JSON.parse(localStorage.getItem("attendance")) || [];

function markAttendance() {
    let name = document.getElementById("name").value;

    if(name === ""){
        alert("Enter name");
        return;
    }

    let now = new Date();
    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    let record = {name, date, time};

    records.push(record);
    localStorage.setItem("attendance", JSON.stringify(records));

    displayRecords();
}

function displayRecords() {
    let table = document.getElementById("recordTable");
    table.innerHTML = "";

    records.forEach((r, index) => {
        let row = `<tr>
            <td>${r.name}</td>
            <td>${r.date}</td>
            <td>${r.time}</td>
            <td><button onclick="deleteRecord(${index})">Delete</button></td>
        </tr>`;
        table.innerHTML += row;
    });
}

function deleteRecord(index) {
    records.splice(index, 1); // remove from array
    localStorage.setItem("attendance", JSON.stringify(records)); // update storage
    displayRecords(); // refresh table
}

displayRecords();