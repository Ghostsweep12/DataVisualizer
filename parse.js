export async function parseFile(file) {
    const text = await file.text();
    const name = file.name.toLowerCase();

    if (name.endsWith('.json')) {
        return parseJSON(text);
    } else if (name.endsWith('.csv') || name.endsWith('.tsv')) {
        return parseCSV(text);
    } else if (name.endsWith('.xml')) {
        return parseXML(text);
    } else if (name.endsWith('.txt')) {
        const trimmed = text.trim();
        if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
            try {
                return parseJSON(text);
            } catch (e) {
                // Fall through to CSV/text parsing
            }
        }
        return parseCSV(text);
    } else {
        try {
            return parseJSON(text);
        } catch (e) {
            return parseCSV(text);
        }
    }
}

function parseJSON(text) {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed;
    if (typeof parsed === 'object' && parsed !== null) {
        for (const key of Object.keys(parsed)) {
            if (Array.isArray(parsed[key])) return parsed[key];
        }
        return [parsed];
    }
    return [];
}

function parseCSV(text) {
    if (window.Papa) {
        const lines = text.split(/\r?\n/);
        let headerLineIdx = 0;
        for (let i = 0; i < Math.min(lines.length, 15); i++) {
            const line = lines[i];
            if (line.includes('Date') || line.includes('timestamp') || line.includes('Keyswitch')) {
                headerLineIdx = i;
                break;
            }
        }

        const cleanedText = lines.slice(headerLineIdx).join('\n');

        const result = window.Papa.parse(cleanedText, {
            header: true,
            dynamicTyping: true,
            skipEmptyLines: true
        });
        if (result.data && result.data.length > 0) {
            return result.data.filter(row => {
                if (!row || typeof row !== 'object') return false;
                const values = Object.values(row);
                return values.some(v => v !== null && v !== undefined && String(v).trim() !== '' && !String(v).includes('----------'));
            });
        }
    }
    const lines = text.split('\n').filter((l) => l.trim() !== '');
    return lines.map((line, idx) => ({ index: idx, value: line }));
}

function parseXML(text) {
    const XMLParserClass = window.XMLParser || window.fxparser?.XMLParser;
    const parser = new XMLParserClass({ ignoreAttributes: false });
    const parsed = parser.parse(text);

    function findArray(obj) {
        if (!obj || typeof obj !== 'object') return null;
        for (const k of Object.keys(obj)) {
            if (Array.isArray(obj[k])) return obj[k];
            if (typeof obj[k] === 'object') {
                const res = findArray(obj[k]);
                if (res) return res;
            }
        }
        return null;
    }

    const arr = findArray(parsed);
    if (arr) return arr;
    return parsed ? [parsed] : [];
}

export function getChartLabels(data, key) {
    if (!data || !key) return [];
    return data.map((row) => (row ? row[key] : undefined));
}

export function getAllOptions(data) {
    if (!data || data.length === 0) return [];
    const keysSet = new Set();
    data.forEach((row) => {
        if (row && typeof row === 'object') {
            Object.keys(row).forEach((k) => keysSet.add(k));
        }
    });
    return Array.from(keysSet);
}

export function buildDatasets(data, yKeys, startIndex = 0) {
    if (!Array.isArray(yKeys)) {
        yKeys = yKeys ? [yKeys] : [];
    }
    
    const color = [
        "rgb(255, 0, 0)",     // Red
        "rgb(255, 140, 0)",   // Orange
        "rgb(230, 195, 0)",   // Yellow
        "rgb(0, 210, 0)",     // Green
        "rgb(0, 110, 255)",   // Blue
        "rgb(170, 0, 255)"    // Purple
    ];

    return yKeys.map((yKey, idx) => {
        const colorIndex = (startIndex + idx) % color.length;
        return {
            label: yKey,
            data: data.map((row) => (row ? row[yKey] : undefined)),
            borderWidth: 1,
            backgroundColor: color[colorIndex]
        };
    });
}
