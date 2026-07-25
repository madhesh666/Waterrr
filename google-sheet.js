async function loadFutureData(fromDate = "", toDate = "") {

    try {

        let url = "";

        if (fromDate && toDate) {

            url = `https://script.google.com/macros/s/AKfycbxED_jgB1svXjRrjL9A8N-9gncgxZ-gPSij2M3VNdg5JXGMkpw-oK4dRZrlQfwT5WoQtg/exec?from=${fromDate}&to=${toDate}`;

        } else {

            url = "https://script.google.com/macros/s/AKfycbxED_jgB1svXjRrjL9A8N-9gncgxZ-gPSij2M3VNdg5JXGMkpw-oK4dRZrlQfwT5WoQtg/exec?latest=true";

        }

        const response = await fetch(url);
        const data = await response.json();

        if (data.length === 0) {
            alert("No data found");
            return;
        }

        if (fromDate === toDate || fromDate === "") {

            const record = data[0];

            document.getElementById("phValue").textContent = record.phValue;
            document.getElementById("tdsValue").textContent = record.tdsValue;
            document.getElementById("ecValue").textContent = record.ecValue;
            document.getElementById("turbidityValue").textContent = record.turbidityValue;
            document.getElementById("pressureValue").textContent = record.pressureValue;

        } else {

            const avgPh = data.reduce((s,r)=>s+r.phValue,0)/data.length;
            const avgTds = data.reduce((s,r)=>s+r.tdsValue,0)/data.length;
            const avgEc = data.reduce((s,r)=>s+r.ecValue,0)/data.length;
            const avgTur = data.reduce((s,r)=>s+r.turbidityValue,0)/data.length;
            const avgPre = data.reduce((s,r)=>s+r.pressureValue,0)/data.length;

            document.getElementById("phValue").textContent = avgPh.toFixed(2);
            document.getElementById("tdsValue").textContent = avgTds.toFixed(2);
            document.getElementById("ecValue").textContent = avgEc.toFixed(2);
            document.getElementById("turbidityValue").textContent = avgTur.toFixed(2);
            document.getElementById("pressureValue").textContent = avgPre.toFixed(2);

        }

    } catch (error) {

        console.error(error);

        document.getElementById("statusMessage").textContent =
        "Error Loading Data";

    }

}