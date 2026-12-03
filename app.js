import { fetchData, getChartLabels, buildDatasets, getAllOptions } from "./parse.js"

// JSON file
const fileSelect = document.getElementById('files');

fileSelect.addEventListener("change", () => {
    
})
let data = fetchData();

// Chart chooser element
const graphType = document.getElementById('graphTypeSelect');

// All chart.js options
const chartOptions = {
    bar: "Bar Graph",
    //bubble: "Bubble Graph",
    pie: "Pie Chart",
    doughnut: "Doughnut Chart",
    line: "Line Graph",
    polarArea: "Polar-Area Graph",
    radar: "Radar Graph",
    //scatter: "Scatter-plot Graph"
};

Object.entries(chartOptions).forEach(([key, label]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = label;
    graphType.appendChild(option);
});

// Y chooser element
const yValue = document.getElementById('yValue');
// X chooser element
const xValue = document.getElementById('xValue');

// Options for x and y
let options = getAllOptions(data);

options.forEach((item) => {
    const yOption = document.createElement("option");
    yOption.value = item;
    yOption.textContent = item;
    yValue.appendChild(yOption);

    const xOption = document.createElement("option");
    xOption.value = item;
    xOption.textContent = item;
    xValue.appendChild(xOption);
});

// Chart element
const ctx = document.getElementById('myChart');

// Make the chart
let chart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: getChartLabels(data, xValue.value),
        datasets: [buildDatasets(data, yValue.value, yValue.selectedIndex)]
    },
    options: {
        scales: {},
        responsive: true,
        maintainAspectRatio: false
    }
});

function refreshChart() {
    chart.config.data.labels = getChartLabels(data, xValue.value);
    chart.config.data.datasets = [buildDatasets(data, yValue.value, yValue.selectedIndex)];
    chart.update();
}

xValue.addEventListener("change", refreshChart);
yValue.addEventListener("change", refreshChart);

graphType.addEventListener("change", () => {
    const type = graphType.value;
    chart.config.type = type;
    chart.config.options.scales = {};
    chart.update();
});