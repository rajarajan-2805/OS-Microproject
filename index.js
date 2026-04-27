function drawGraph(head, sequence) {

    let data = [head, ...sequence];

    if (chart) chart.destroy();

    let ctx = document.getElementById("chart").getContext("2d");

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map((_, i) => "Step " + i),
            datasets: [{
                label: "Head Movement",
                data: data,
                fill: false,
                tension: 0
            }]
        },
        options: {
            scales: {
                y: {
                    title: {
                        display: true,
                        text: "Disk Position"
                    }
                }
            }
        }
    });
} 