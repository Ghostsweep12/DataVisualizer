import { fetchData, getChartLabels, buildDatasets } from "./parse.js"

// JSON file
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

// PLACEHOLDER
let options = ["timestamp", "Date", "Time", "Keyswitch", "Reverse Switch", "User 1 Input Percent", "Throttle %", "Battery Voltage", "Motor Voltage", "Motor Current", "Motor Temperature", "Battery Temperature", "Fan Status", "Global_Shutdown", "Range_Alarm", "HPD Ran", "Relay Status", "Overcurrent", "Precharge_Fail", "LOBAT", "HIBAT", "Overtemp", "Undertemp", "Hi_HThrot_Overange", "Lo_HThrot_Overange", "Hi_LThrot_Overange", "Lo_LThrot_Overange", "Bad Vars", "Bad Vars Code", "Throttle Position", "Throttle Pointer", "Overtemp Cap", "RPM"];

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

// Y scale for bar graphs
const yScale = {
    y: {
        beginAtZero: true
    }
};

// Make the chart
let chart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: getChartLabels(data, xValue.value),
        datasets: [buildDatasets(data, yValue.value, yValue.selectedIndex)]
    },
    options: {
        datasets: {
            bar: {
                grouped: false,
            }
        }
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
    if (graphType.value === "bar") {
        chart.config.type = "bar";
        chart.config.options.scales = {};
    } else if (graphType.value === "pie") {
        chart.config.type = "pie";
        chart.config.options.scales = {};
    } else if (graphType.value === "line") {
        chart.config.type = "line";
        chart.config.options.scales = {};
    } else if (graphType.value === "bubble") {
        chart.config.type = "bubble";
        chart.config.options.scales = {};
    } else if (graphType.value === "doughnut") {
        chart.config.type = "doughnut";
        chart.config.options.scales = {};
    } else if (graphType.value === "polarArea") {
        chart.config.type = "polarArea";
        chart.config.options.scales = {};
    } else if (graphType.value === "radar") {
        chart.config.type = "radar";
        chart.config.options.scales = {};
    } else if (graphType.value === "scatter") {
        chart.config.type = "scatter";
        chart.config.options.scales = {};                
    }
    chart.update();
});
