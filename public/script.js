document.addEventListener("DOMContentLoaded", () => {//wait for page to lead
  fetch("/data")// fetch from backend because it is on eht esame server as frontend /data means http://localhost:3000/data
    .then((res) => res.json())//convert response to JSON
    .then((spots) => {
      const tbody = document.getElementById("spots");
      tbody.innerHTML = "";

      spots.forEach((spot) => {
        const tr = document.createElement("tr");

        const nameTd = document.createElement("td");
        nameTd.textContent = spot.name;

        const descTd = document.createElement("td");
        descTd.textContent = spot.description;

        const mapTd = document.createElement("td");
        const a = document.createElement("a");
        a.textContent = "Open Map";
        a.href = `https://www.google.com/maps?q=${spot.location[0]},${spot.location[1]}`;
        a.target = "_blank";
        mapTd.appendChild(a);

        tr.appendChild(nameTd);
        tr.appendChild(descTd);
        tr.appendChild(mapTd);

        tbody.appendChild(tr);
      });
    })
    .catch((err) => {// error handling
      console.error("Failed to load /data:", err);
    });
});
