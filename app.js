import { parseFile, getChartLabels, buildDatasets, getAllOptions } from "./parse.js";

// Combined data from uploaded files
let data = [];

// File input element
const fileSelect = document.getElementById('files');

// Chart chooser element
const graphType = document.getElementById('graphTypeSelect');

// All chart.js options
const chartOptions = {
    bar: "Bar Graph",
    line: "Line Graph",
    pie: "Pie Chart",
    doughnut: "Doughnut Chart",
    polarArea: "Polar-Area Graph",
    radar: "Radar Graph"
};

Object.entries(chartOptions).forEach(([key, label]) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = label;
    graphType.appendChild(option);
});

// X chooser element
const xValue = document.getElementById('xValue');

// Multi checkbox select Y dropdown element
const yDropdownContainer = document.getElementById('yDropdownContainer');
const yDropdownButton = document.getElementById('yDropdownButton');
const yDropdownContent = document.getElementById('yDropdownContent');

// Toggle dropdown visibility
yDropdownButton.addEventListener('click', (e) => {
    e.stopPropagation();
    const isVisible = yDropdownContent.style.display === 'block';
    yDropdownContent.style.display = isVisible ? 'none' : 'block';
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!yDropdownContainer.contains(e.target)) {
        yDropdownContent.style.display = 'none';
    }
});

function getSelectedYValues() {
    const checkboxes = yDropdownContent.querySelectorAll('input[type="checkbox"]:checked');
    return Array.from(checkboxes).map((cb) => cb.value);
}

function updateYDropdownButtonText() {
    const selected = getSelectedYValues();
    if (selected.length === 0) {
        yDropdownButton.textContent = "Select Y value(s)";
    } else if (selected.length === 1) {
        yDropdownButton.textContent = selected[0];
    } else {
        yDropdownButton.textContent = `${selected.length} Y values selected`;
    }
}

function populateOptions() {
    const previousX = xValue.value;
    const previousY = new Set(getSelectedYValues());

    const options = getAllOptions(data);

    // Populate X-Axis select
    xValue.innerHTML = '<option value="">Select X value</option>';
    options.forEach((item) => {
        const xOption = document.createElement("option");
        xOption.value = item;
        xOption.textContent = item;
        xValue.appendChild(xOption);
    });

    if (options.includes(previousX)) {
        xValue.value = previousX;
    }

    // Populate Y-Axis checkboxes
    yDropdownContent.innerHTML = '';
    options.forEach((item) => {
        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = item;
        checkbox.checked = previousY.has(item);
        checkbox.addEventListener("change", () => {
            updateYDropdownButtonText();
            refreshChart();
        });

        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(" " + item));
        yDropdownContent.appendChild(label);
    });

    updateYDropdownButtonText();
}

// Handle multiple file selection and append parsed data
fileSelect.addEventListener("change", async () => {
    const files = Array.from(fileSelect.files);
    if (files.length === 0) return;

    const results = await Promise.all(
        files.map(async (file) => {
            try {
                return await parseFile(file);
            } catch (err) {
                console.error(`Error parsing file ${file.name}:`, err);
                return [];
            }
        })
    );

    results.forEach((rows) => {
        if (Array.isArray(rows) && rows.length > 0) {
            data = data.concat(rows);
        }
    });

    populateOptions();
    refreshChart();
});

// Chart element
const ctx = document.getElementById('myChart');

// Make the chart
let chart = new Chart(ctx, {
    type: "bar",
    data: {
        labels: [],
        datasets: []
    },
    options: {
        scales: {},
        responsive: true,
        maintainAspectRatio: false
    }
});

function refreshChart() {
    const xKey = xValue.value;
    const yKeys = getSelectedYValues();

    chart.config.data.labels = xKey ? getChartLabels(data, xKey) : [];
    chart.config.data.datasets = buildDatasets(data, yKeys);
    chart.update();
}

xValue.addEventListener("change", refreshChart);

graphType.addEventListener("change", () => {
    const type = graphType.value;
    chart.config.type = type;
    chart.config.options.scales = {};
    chart.update();
});
