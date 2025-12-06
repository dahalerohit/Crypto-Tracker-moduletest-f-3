

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

let cryptoData = [];
let filteredData = [];


async function fetchData() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    cryptoData = data;      
    filteredData = [...data]; 

    renderTable(filteredData);
  } catch (error) {
    console.error("Error fetching API:", error);
  }
}

fetchData();



function renderTable(data) {
  

  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  data.forEach((coin) => {
    const row = `
      <tr>
        <td><img src="${coin.image}" width="25"> ${coin.name}</td>
        <td>${coin.symbol.toUpperCase()}</td>
        <td>$${coin.current_price}</td>
        <td>${coin.total_volume.toLocaleString()}</td>
        <td>${coin.market_cap.toLocaleString()}</td>
        <td style="color:${coin.price_change_percentage_24h > 0 ? "lightgreen" : "red"};">
          ${coin.price_change_percentage_24h}%
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}



document.getElementById("searchBtn").addEventListener("click", () => {

  const searchValue = document.getElementById("searchInput").value.toLowerCase();
  

  const result = cryptoData.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchValue) ||
      coin.symbol.toLowerCase().includes(searchValue)
  );

  filteredData = result;
  renderTable(result);
});



document.getElementById("sortMarketCap").addEventListener("click", () => {
  filteredData.sort((a, b) => b.market_cap - a.market_cap);

  
  renderTable(filteredData);
});



document.getElementById("sortChange").addEventListener("click", () => {
  filteredData.sort(
    (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
  );

  
  renderTable(filteredData);
});
