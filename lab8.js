// JSON → Object
function convertJsonToObject() {
  try {
    objectOutput.textContent = JSON.stringify(JSON.parse(jsonInput.value), null, 2);
  } catch {
    objectOutput.textContent = "Invalid JSON!";
  }
}

// JSON Date → JS Date
function convertJsonToDate() {
  try {
    let d = JSON.parse(dateInput.value).date;
    dateOutput.textContent = new Date(d);
  } catch {
    dateOutput.textContent = "Invalid JSON!";
  }
}

// JSON → CSV
function convertJsonToCsv() {
  try {
    let arr = JSON.parse(jsonCsvInput.value);
    let keys = Object.keys(arr[0]);
    let csv = keys.join(",") + "\n" +
              arr.map(obj => keys.map(k => obj[k]).join(",")).join("\n");
    csvOutput.textContent = csv;
  } catch {
    csvOutput.textContent = "Invalid JSON!";
  }
}

// CSV → JSON
function convertCsvToJson() {
  try {
    let lines = csvToJsonInput.value.trim().split("\n");
    let keys = lines[0].split(",");
    let json = lines.slice(1).map(line => {
      let values = line.split(","), o = {};
      keys.forEach((k, i) => o[k] = values[i]);
      return o;
    });
    jsonOutput.textContent = JSON.stringify(json, null, 2);
  } catch {
    jsonOutput.textContent = "Invalid CSV!";
  }
}

// Hash
function createHash() {
  let t = hashInput.value, h = 0;
  for (let ch of t) h = (h * 31 + ch.charCodeAt(0)) | 0;
  hashOutput.textContent = "Hash: " + h;
}
