// Horizontal Bar Chart - Events by Venue

const venueChart = new Chart(document.getElementById("venueChart"), {

    type: "bar",

    data: {

        labels: [
            "Henry Sy Hall", "Yuchengco Hall", "Velasco Hall", "Goks", "LS Building"
        ],

        datasets: [{

            label: "Number of Events",

            data: [
                15,
                12,
                8,
                6,
                4
            ],

            backgroundColor: [
                "#58CCED",
                "#3895D3",
                "#1261A0",
                "#072F5F",
                "#031B33"
            ]

        }]

    },

    options: {

        responsive: true,

        indexAxis: "y",

        plugins: {

            legend: {
                display: false
            }

        }

    }

});


// Line Chart - Events Posted Per Week

const weeklyChart = new Chart(document.getElementById("weeklyChart"), {

    type: "line",

    data: {

        labels: [
            "Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"
        ],

        datasets: [{

            label: "Events",

            data: [
                3,
                6,
                5,
                8,
                4,
                7
            ],

            borderColor: "#EC4899",

            backgroundColor: "rgba(239,68,68,0.2)",

            fill: true,

            tension: 0.4

        }]

    },

    options: {

        responsive: true

    }

});


// Donut Chart - Events by Organization

const organizationChart = new Chart(document.getElementById("organizationChart"), {

    type: "doughnut",

    data: {

        labels: [
            "DLSU USG", "LSCS", "MAFIA", "ENGLICOMM", "LSAIDE"
        ],

        datasets: [{

            data: [
                15,
                10,
                8,
                6,
                5
            ],

            backgroundColor: [
                "#0d6efd",
                "#198754",
                "#ffc107",
                "#dc3545",
                "#6f42c1"
            ]

        }]

    },

    options: {

        responsive: true

    }

});