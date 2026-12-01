import data from './test.json' with { type: 'json' };

export function fetchData() {
    return data;
}

export function getChartLabels(data, key) {
    return data.map((row) => {return row[key];});
}

export function getAllOptions(data) {
    return Object.keys(data[0]);
}

export function buildDatasets(data, yKey, index = 0) {
    const color = [
        "rgb(255, 0, 0)",     // Red
        "rgb(255, 140, 0)",   // Orange
        "rgb(230, 195, 0)",   // Yellow
        "rgb(0, 210, 0)",     // Green
        "rgb(0, 110, 255)",   // Blue
        "rgb(170, 0, 255)"    // Purple
    ];

    return {
        label: yKey,
        data: data.map((row) => row[yKey]),
        borderWidth: 1,
        // Loops through the colors based on the index
        backgroundColor: color[index % color.length] 
    };
}