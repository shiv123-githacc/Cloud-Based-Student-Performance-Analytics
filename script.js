// Get saved students from LocalStorage

let students =
    JSON.parse(localStorage.getItem("students")) || [];


// Form

const form =
    document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const student = {

        id: Date.now(),

        name:
            document.getElementById("name").value,

        roll:
            document.getElementById("roll").value,

        department:
            document.getElementById("department").value,

        marks:
            Number(
                document.getElementById("marks").value
            ),

        attendance:
            Number(
                document.getElementById("attendance").value
            ),

        assignment:
            Number(
                document.getElementById("assignment").value
            )

    };


    students.push(student);

    saveData();

    form.reset();

    displayStudents();

    updateDashboard();

    alert("Student added successfully!");

});


// Calculate Performance

function calculatePerformance(student) {

    const performance =
        (student.marks * 0.6) +
        (student.attendance * 0.2) +
        (student.assignment * 0.2);

    return performance.toFixed(2);
}


// Get Status

function getStatus(performance) {

    if (performance >= 75) {

        return {
            text: "Excellent",
            class: "excellent"
        };

    }

    else if (performance >= 50) {

        return {
            text: "Average",
            class: "average"
        };

    }

    else {

        return {
            text: "At Risk",
            class: "risk"
        };

    }

}


// Display Students

function displayStudents() {

    const table =
        document.getElementById("studentTable");

    table.innerHTML = "";


    students.forEach(function(student) {

        const performance =
            Number(
                calculatePerformance(student)
            );

        const status =
            getStatus(performance);


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${student.name}</td>

            <td>${student.roll}</td>

            <td>${student.department}</td>

            <td>${student.marks}%</td>

            <td>${student.attendance}%</td>

            <td>${student.assignment}%</td>

            <td>
                <strong>
                    ${performance}%
                </strong>
            </td>

            <td>
                <span class="status ${status.class}">
                    ${status.text}
                </span>
            </td>

            <td>
                <button
                    class="delete-btn"
                    onclick="deleteStudent(${student.id})"
                >
                    Delete
                </button>
            </td>

        `;


        table.appendChild(row);

    });

}


// Delete Student

function deleteStudent(id) {

    students =
        students.filter(
            student => student.id !== id
        );

    saveData();

    displayStudents();

    updateDashboard();

}


// Save Data

function saveData() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// Dashboard

function updateDashboard() {

    const total =
        students.length;


    document.getElementById(
        "totalStudents"
    ).textContent = total;


    if (total === 0) {

        document.getElementById(
            "averagePerformance"
        ).textContent = "0%";

        document.getElementById(
            "excellentStudents"
        ).textContent = "0";

        document.getElementById(
            "riskStudents"
        ).textContent = "0";

        updateChart();

        return;

    }


    let totalPerformance = 0;

    let excellent = 0;

    let risk = 0;


    students.forEach(function(student) {

        const performance =
            Number(
                calculatePerformance(student)
            );

        totalPerformance += performance;


        if (performance >= 75) {

            excellent++;

        }


        if (performance < 50) {

            risk++;

        }

    });


    const average =
        totalPerformance / total;


    document.getElementById(
        "averagePerformance"
    ).textContent =
        average.toFixed(2) + "%";


    document.getElementById(
        "excellentStudents"
    ).textContent =
        excellent;


    document.getElementById(
        "riskStudents"
    ).textContent =
        risk;


    updateChart();

}


// Search

document
    .getElementById("search")
    .addEventListener("input", function() {

        const search =
            this.value.toLowerCase();


        const rows =
            document.querySelectorAll(
                "#studentTable tr"
            );


        rows.forEach(function(row) {

            const name =
                row.children[0]
                    .textContent
                    .toLowerCase();


            row.style.display =
                name.includes(search)
                    ? ""
                    : "none";

        });

    });


// Chart

let chart;


function updateChart() {

    const ctx =
        document
            .getElementById("performanceChart")
            .getContext("2d");


    const labels =
        students.map(
            student => student.name
        );


    const data =
        students.map(
            student =>
                Number(
                    calculatePerformance(student)
                )
        );


    if (chart) {

        chart.destroy();

    }


    chart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{

                label:
                    "Performance (%)",

                data: data

            }]

        },

        options: {

            responsive: true,

            scales: {

                y: {

                    beginAtZero: true,

                    max: 100

                }

            }

        }

    });

}


// Initial Load

displayStudents();

updateDashboard();