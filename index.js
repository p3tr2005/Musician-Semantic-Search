window.addEventListener("DOMContentLoaded", () => {
  const searchBtn = document.getElementById("search-btn");
  const searchInput = document.getElementById("searchInput");

  searchBtn.addEventListener("click", fetchData);
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchBtn.click();
  });
});

async function fetchData() {
  const inputRaw = document.getElementById("searchInput").value.trim();
  if (!inputRaw) return;

  let formattedInput = inputRaw
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("_");

  const skeleton = document.getElementById("skeleton");
  const resultArea = document.getElementById("resultArea");
  const errorArea = document.getElementById("errorArea");

  skeleton.style.display = "grid";
  resultArea.style.display = "none";
  errorArea.style.display = "none";

  const sparqlQuery = `
    PREFIX dbo: <http://dbpedia.org/ontology/>
    PREFIX dbr: <http://dbpedia.org/resource/>
    PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
    PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>
    SELECT DISTINCT ?label ?abstract ?image ?activeStart (GROUP_CONCAT(DISTINCT ?genreName; separator=", ") AS ?genres) ?hometownName
    WHERE {
        { BIND(dbr:${formattedInput} AS ?musician) ?musician rdfs:label ?label . }
        UNION { 
          ?musician rdfs:label ?label . 
          FILTER(str(?label) = "${inputRaw}"@en || str(?label) = "${formattedInput.replace("_", " ")}"@en) 
        }
        ?musician rdf:type ?type .
        FILTER (?type IN (dbo:Band, dbo:MusicalArtist))
        FILTER (lang(?label) = 'en')
        OPTIONAL { ?musician dbo:abstract ?abstract . FILTER (lang(?abstract) = 'id') }
        OPTIONAL { ?musician dbo:abstract ?abstract . FILTER (lang(?abstract) = 'en') }
        OPTIONAL { ?musician dbo:thumbnail ?image . }
        OPTIONAL { 
          ?musician dbo:genre ?genreLink . 
          ?genreLink rdfs:label ?genreName . 
          FILTER (lang(?genreName) = 'en') 
        }
        OPTIONAL { 
          ?musician dbo:hometown ?hometown . 
          ?hometown rdfs:label ?hometownName . 
          FILTER (lang(?hometownName) = 'en' || lang(?hometownName) = 'id') 
        }
        OPTIONAL { ?musician dbo:activeYearsStartYear ?activeStart . }
    } GROUP BY ?label ?abstract ?image ?activeStart ?hometownName LIMIT 1`;

  const url = `https://dbpedia.org/sparql?query=${encodeURIComponent(sparqlQuery)}&format=json`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const result = data.results.bindings[0];

    if (result && result.label) {
      renderResult(result, formattedInput);
    } else {
      throw new Error(`Data "${inputRaw}" tidak ditemukan sebagai musisi.`);
    }
  } catch (error) {
    errorArea.innerText = error.message;
    errorArea.style.display = "block";
    skeleton.style.display = "none";
  }
}

function renderResult(item, resourceName) {
  const resultArea = document.getElementById("resultArea");
  const skeleton = document.getElementById("skeleton");
  const img = document.getElementById("resImg");
  const imgWrapper = document.getElementById("imgWrapper");

  document.getElementById("resName").innerText = item.label.value;
  document.getElementById("resAbstract").innerText = item.abstract
    ? item.abstract.value
    : "Deskripsi tidak tersedia.";
  document.getElementById("resGenre").innerText = item.genres
    ? item.genres.value
    : "-";
  document.getElementById("resHometown").innerText = item.hometownName
    ? item.hometownName.value
    : "-";
  document.getElementById("resActiveYear").innerText = item.activeStart
    ? item.activeStart.value
    : "-";
  document.getElementById("resLink").href =
    `http://dbpedia.org/page/${resourceName}`;

  img.style.opacity = "0";
  imgWrapper.classList.add("shimmer-effect");
  img.src = item.image
    ? item.image.value
    : "https://via.placeholder.com/300x300?text=No+Photo";

  img.onload = () => {
    imgWrapper.classList.remove("shimmer-effect");
    img.style.opacity = "1";
    skeleton.style.display = "none";
    resultArea.style.display = "grid";
  };
}
