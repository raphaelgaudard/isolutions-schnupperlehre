const players = [
  { name: "Novak Djokovic", country: "Serbia", countryCode: "SRB", age: 36, height: "1.88 m", weight: "77 kg", bestSurface: "Hard", points: 12250, titles: 91, acesPerMatch: 10.4, winRate: 88, serveSpeed: "211 km/h", breakPointsSaved: "72%", image: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=400&q=70" },
  { name: "Carlos Alcaraz", country: "Spain", countryCode: "ESP", age: 20, height: "1.85 m", weight: "73 kg", bestSurface: "Clay", points: 9700, titles: 12, acesPerMatch: 9.8, winRate: 84, serveSpeed: "211 km/h", breakPointsSaved: "69%", image: "https://images.unsplash.com/photo-1497294815431-9365093b7331?auto=format&fit=crop&w=400&q=70" },
  { name: "Jannik Sinner", country: "Italy", countryCode: "ITA", age: 22, height: "1.88 m", weight: "75 kg", bestSurface: "Hard", points: 9120, titles: 10, acesPerMatch: 9.0, winRate: 81, serveSpeed: "210 km/h", breakPointsSaved: "68%", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=70" },
  { name: "Daniil Medvedev", country: "Russia", countryCode: "RUS", age: 28, height: "1.98 m", weight: "83 kg", bestSurface: "Hard", points: 8800, titles: 17, acesPerMatch: 11.2, winRate: 79, serveSpeed: "219 km/h", breakPointsSaved: "70%", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=400&q=70" },
  { name: "Alexander Zverev", country: "Germany", countryCode: "GER", age: 26, height: "1.98 m", weight: "91 kg", bestSurface: "Hard", points: 8540, titles: 15, acesPerMatch: 10.6, winRate: 76, serveSpeed: "223 km/h", breakPointsSaved: "67%", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=70" },
  { name: "Holger Rune", country: "Denmark", countryCode: "DEN", age: 20, height: "1.88 m", weight: "78 kg", bestSurface: "Clay", points: 8340, titles: 8, acesPerMatch: 9.4, winRate: 75, serveSpeed: "205 km/h", breakPointsSaved: "65%", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=70" },
  { name: "Stefanos Tsitsipas", country: "Greece", countryCode: "GRE", age: 25, height: "1.93 m", weight: "90 kg", bestSurface: "Clay", points: 8100, titles: 11, acesPerMatch: 9.0, winRate: 74, serveSpeed: "215 km/h", breakPointsSaved: "66%", image: "https://images.unsplash.com/photo-1502849395315-e2aa7100c0fd?auto=format&fit=crop&w=400&q=70" },
  { name: "Andrey Rublev", country: "Russia", countryCode: "RUS", age: 26, height: "1.88 m", weight: "76 kg", bestSurface: "Hard", points: 7900, titles: 14, acesPerMatch: 10.0, winRate: 72, serveSpeed: "212 km/h", breakPointsSaved: "65%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Casper Ruud", country: "Norway", countryCode: "NOR", age: 25, height: "1.83 m", weight: "78 kg", bestSurface: "Clay", points: 7680, titles: 6, acesPerMatch: 7.8, winRate: 70, serveSpeed: "203 km/h", breakPointsSaved: "64%", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70" },
  { name: "Frances Tiafoe", country: "USA", countryCode: "USA", age: 26, height: "1.85 m", weight: "79 kg", bestSurface: "Hard", points: 7420, titles: 4, acesPerMatch: 10.2, winRate: 69, serveSpeed: "214 km/h", breakPointsSaved: "63%", image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&w=400&q=70" },
  { name: "Taylor Fritz", country: "USA", countryCode: "USA", age: 26, height: "1.96 m", weight: "88 kg", bestSurface: "Hard", points: 7080, titles: 3, acesPerMatch: 10.8, winRate: 68, serveSpeed: "215 km/h", breakPointsSaved: "62%", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70" },
  { name: "Hubert Hurkacz", country: "Poland", countryCode: "POL", age: 27, height: "2.06 m", weight: "85 kg", bestSurface: "Grass", points: 6930, titles: 6, acesPerMatch: 11.7, winRate: 67, serveSpeed: "222 km/h", breakPointsSaved: "66%", image: "https://images.unsplash.com/photo-1497294815431-9365093b7331?auto=format&fit=crop&w=400&q=70" },
  { name: "Ben Shelton", country: "USA", countryCode: "USA", age: 21, height: "1.96 m", weight: "86 kg", bestSurface: "Hard", points: 6670, titles: 2, acesPerMatch: 11.4, winRate: 66, serveSpeed: "218 km/h", breakPointsSaved: "60%", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=70" },
  { name: "Grigor Dimitrov", country: "Bulgaria", countryCode: "BUL", age: 33, height: "1.91 m", weight: "80 kg", bestSurface: "Clay", points: 6500, titles: 8, acesPerMatch: 8.5, winRate: 64, serveSpeed: "206 km/h", breakPointsSaved: "61%", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=400&q=70" },
  { name: "Félix Auger-Aliassime", country: "Canada", countryCode: "CAN", age: 23, height: "1.93 m", weight: "89 kg", bestSurface: "Hard", points: 6400, titles: 3, acesPerMatch: 10.5, winRate: 65, serveSpeed: "214 km/h", breakPointsSaved: "62%", image: "https://images.unsplash.com/photo-1502849395315-e2aa7100c0fd?auto=format&fit=crop&w=400&q=70" },
  { name: "Alejandro Davidovich Fokina", country: "Spain", countryCode: "ESP", age: 24, height: "1.88 m", weight: "79 kg", bestSurface: "Clay", points: 6280, titles: 2, acesPerMatch: 8.9, winRate: 63, serveSpeed: "207 km/h", breakPointsSaved: "59%", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=70" },
  { name: "Tommy Paul", country: "USA", countryCode: "USA", age: 26, height: "1.88 m", weight: "81 kg", bestSurface: "Hard", points: 6150, titles: 4, acesPerMatch: 9.1, winRate: 62, serveSpeed: "216 km/h", breakPointsSaved: "60%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Miomir Kecmanovic", country: "Serbia", countryCode: "SRB", age: 24, height: "1.93 m", weight: "83 kg", bestSurface: "Clay", points: 6040, titles: 1, acesPerMatch: 8.0, winRate: 61, serveSpeed: "205 km/h", breakPointsSaved: "58%", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70" },
  { name: "Sebastian Korda", country: "USA", countryCode: "USA", age: 24, height: "1.96 m", weight: "88 kg", bestSurface: "Hard", points: 5920, titles: 0, acesPerMatch: 9.2, winRate: 60, serveSpeed: "220 km/h", breakPointsSaved: "58%", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=70" },
  { name: "Pablo Carreno Busta", country: "Spain", countryCode: "ESP", age: 33, height: "1.88 m", weight: "81 kg", bestSurface: "Clay", points: 5830, titles: 5, acesPerMatch: 7.4, winRate: 59, serveSpeed: "201 km/h", breakPointsSaved: "57%", image: "https://images.unsplash.com/photo-1497294815431-9365093b7331?auto=format&fit=crop&w=400&q=70" },
  { name: "Alex de Minaur", country: "Australia", countryCode: "AUS", age: 25, height: "1.83 m", weight: "76 kg", bestSurface: "Hard", points: 5700, titles: 5, acesPerMatch: 8.7, winRate: 58, serveSpeed: "206 km/h", breakPointsSaved: "57%", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=70" },
  { name: "Daniel Evans", country: "Great Britain", countryCode: "GBR", age: 34, height: "1.83 m", weight: "79 kg", bestSurface: "Grass", points: 5590, titles: 1, acesPerMatch: 7.6, winRate: 56, serveSpeed: "205 km/h", breakPointsSaved: "56%", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=70" },
  { name: "Lorenzo Musetti", country: "Italy", countryCode: "ITA", age: 21, height: "1.91 m", weight: "83 kg", bestSurface: "Clay", points: 5480, titles: 1, acesPerMatch: 8.3, winRate: 55, serveSpeed: "208 km/h", breakPointsSaved: "56%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Botic van de Zandschulp", country: "Netherlands", countryCode: "NED", age: 27, height: "1.93 m", weight: "85 kg", bestSurface: "Hard", points: 5360, titles: 0, acesPerMatch: 10.0, winRate: 54, serveSpeed: "217 km/h", breakPointsSaved: "55%", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70" },
  { name: "Matteo Berrettini", country: "Italy", countryCode: "ITA", age: 27, height: "1.96 m", weight: "97 kg", bestSurface: "Grass", points: 5250, titles: 5, acesPerMatch: 11.5, winRate: 54, serveSpeed: "229 km/h", breakPointsSaved: "58%", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=70" },
  { name: "Yoshihito Nishioka", country: "Japan", countryCode: "JPN", age: 29, height: "1.70 m", weight: "68 kg", bestSurface: "Hard", points: 5140, titles: 1, acesPerMatch: 6.0, winRate: 53, serveSpeed: "192 km/h", breakPointsSaved: "54%", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=400&q=70" },
  { name: "Diego Schwartzman", country: "Argentina", countryCode: "ARG", age: 31, height: "1.70 m", weight: "70 kg", bestSurface: "Clay", points: 5000, titles: 4, acesPerMatch: 6.7, winRate: 52, serveSpeed: "198 km/h", breakPointsSaved: "55%", image: "https://images.unsplash.com/photo-1502849395315-e2aa7100c0fd?auto=format&fit=crop&w=400&q=70" },
  { name: "Marin Cilic", country: "Croatia", countryCode: "CRO", age: 35, height: "1.98 m", weight: "88 kg", bestSurface: "Hard", points: 4890, titles: 18, acesPerMatch: 10.4, winRate: 51, serveSpeed: "222 km/h", breakPointsSaved: "54%", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=70" },
  { name: "Ugo Humbert", country: "France", countryCode: "FRA", age: 24, height: "1.88 m", weight: "83 kg", bestSurface: "Grass", points: 4760, titles: 2, acesPerMatch: 10.1, winRate: 50, serveSpeed: "213 km/h", breakPointsSaved: "52%", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70" },
  { name: "Gaël Monfils", country: "France", countryCode: "FRA", age: 37, height: "1.93 m", weight: "80 kg", bestSurface: "Hard", points: 4620, titles: 10, acesPerMatch: 7.2, winRate: 49, serveSpeed: "208 km/h", breakPointsSaved: "53%", image: "https://images.unsplash.com/photo-1497294815431-9365093b7331?auto=format&fit=crop&w=400&q=70" },
  { name: "Cristian Garín", country: "Chile", countryCode: "CHI", age: 27, height: "1.85 m", weight: "74 kg", bestSurface: "Clay", points: 4510, titles: 5, acesPerMatch: 7.9, winRate: 48, serveSpeed: "202 km/h", breakPointsSaved: "50%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Francisco Cerúndolo", country: "Argentina", countryCode: "ARG", age: 26, height: "1.83 m", weight: "72 kg", bestSurface: "Clay", points: 4410, titles: 3, acesPerMatch: 6.5, winRate: 47, serveSpeed: "201 km/h", breakPointsSaved: "51%", image: "https://images.unsplash.com/photo-1502849395315-e2aa7100c0fd?auto=format&fit=crop&w=400&q=70" },
  { name: "Alexander Bublik", country: "Kazakhstan", countryCode: "KAZ", age: 26, height: "1.96 m", weight: "90 kg", bestSurface: "Grass", points: 4320, titles: 1, acesPerMatch: 11.8, winRate: 46, serveSpeed: "225 km/h", breakPointsSaved: "49%", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=400&q=70" },
  { name: "Jiri Lehecka", country: "Czech Republic", countryCode: "CZE", age: 21, height: "1.93 m", weight: "79 kg", bestSurface: "Hard", points: 4210, titles: 0, acesPerMatch: 8.3, winRate: 44, serveSpeed: "210 km/h", breakPointsSaved: "48%", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70" },
  { name: "Denis Shapovalov", country: "Canada", countryCode: "CAN", age: 24, height: "1.85 m", weight: "79 kg", bestSurface: "Hard", points: 4120, titles: 0, acesPerMatch: 9.2, winRate: 45, serveSpeed: "218 km/h", breakPointsSaved: "48%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Jenson Brooksby", country: "USA", countryCode: "USA", age: 22, height: "1.85 m", weight: "70 kg", bestSurface: "Hard", points: 4030, titles: 0, acesPerMatch: 7.7, winRate: 43, serveSpeed: "205 km/h", breakPointsSaved: "47%", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=70" },
  { name: "Sebastian Báez", country: "Argentina", countryCode: "ARG", age: 22, height: "1.75 m", weight: "70 kg", bestSurface: "Clay", points: 3940, titles: 2, acesPerMatch: 6.3, winRate: 42, serveSpeed: "200 km/h", breakPointsSaved: "46%", image: "https://images.unsplash.com/photo-1502849395315-e2aa7100c0fd?auto=format&fit=crop&w=400&q=70" },
  { name: "Dusan Lajović", country: "Serbia", countryCode: "SRB", age: 33, height: "1.91 m", weight: "86 kg", bestSurface: "Clay", points: 3840, titles: 1, acesPerMatch: 7.0, winRate: 41, serveSpeed: "205 km/h", breakPointsSaved: "45%", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=400&q=70" },
  { name: "Nicolás Jarry", country: "Chile", countryCode: "CHI", age: 28, height: "1.96 m", weight: "95 kg", bestSurface: "Hard", points: 3750, titles: 2, acesPerMatch: 10.7, winRate: 40, serveSpeed: "222 km/h", breakPointsSaved: "44%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Adrian Mannarino", country: "France", countryCode: "FRA", age: 36, height: "1.75 m", weight: "73 kg", bestSurface: "Grass", points: 3640, titles: 3, acesPerMatch: 5.9, winRate: 39, serveSpeed: "195 km/h", breakPointsSaved: "43%", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=70" },
  { name: "Arthur Fils", country: "France", countryCode: "FRA", age: 19, height: "1.88 m", weight: "82 kg", bestSurface: "Hard", points: 3560, titles: 0, acesPerMatch: 8.4, winRate: 38, serveSpeed: "212 km/h", breakPointsSaved: "42%", image: "https://images.unsplash.com/photo-1502849395315-e2aa7100c0fd?auto=format&fit=crop&w=400&q=70" },
  { name: "Tallon Griekspoor", country: "Netherlands", countryCode: "NED", age: 26, height: "1.88 m", weight: "80 kg", bestSurface: "Hard", points: 3460, titles: 1, acesPerMatch: 9.6, winRate: 37, serveSpeed: "216 km/h", breakPointsSaved: "41%", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=70" },
  { name: "Borna Ćorić", country: "Croatia", countryCode: "CRO", age: 27, height: "1.91 m", weight: "80 kg", bestSurface: "Hard", points: 3360, titles: 2, acesPerMatch: 8.9, winRate: 36, serveSpeed: "212 km/h", breakPointsSaved: "40%", image: "https://images.unsplash.com/photo-1497294815431-9365093b7331?auto=format&fit=crop&w=400&q=70" },
  { name: "Alejandro Tabilo", country: "Chile", countryCode: "CHI", age: 25, height: "1.88 m", weight: "76 kg", bestSurface: "Hard", points: 3270, titles: 0, acesPerMatch: 9.1, winRate: 35, serveSpeed: "214 km/h", breakPointsSaved: "39%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Lorenzo Sonego", country: "Italy", countryCode: "ITA", age: 28, height: "1.91 m", weight: "83 kg", bestSurface: "Hard", points: 3170, titles: 0, acesPerMatch: 9.4, winRate: 34, serveSpeed: "220 km/h", breakPointsSaved: "38%", image: "https://images.unsplash.com/photo-1502849395315-e2aa7100c0fd?auto=format&fit=crop&w=400&q=70" },
  { name: "Brandon Nakashima", country: "USA", countryCode: "USA", age: 22, height: "1.85 m", weight: "82 kg", bestSurface: "Hard", points: 3090, titles: 0, acesPerMatch: 9.0, winRate: 33, serveSpeed: "217 km/h", breakPointsSaved: "37%", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=70" },
  { name: "Daniel Elahi Galán", country: "Colombia", countryCode: "COL", age: 27, height: "1.88 m", weight: "82 kg", bestSurface: "Clay", points: 2980, titles: 0, acesPerMatch: 8.2, winRate: 32, serveSpeed: "210 km/h", breakPointsSaved: "37%", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=70" },
  { name: "Fabio Fognini", country: "Italy", countryCode: "ITA", age: 36, height: "1.78 m", weight: "72 kg", bestSurface: "Clay", points: 2880, titles: 9, acesPerMatch: 6.4, winRate: 30, serveSpeed: "203 km/h", breakPointsSaved: "36%", image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=400&q=70" },
  { name: "Jordan Thompson", country: "Australia", countryCode: "AUS", age: 29, height: "1.88 m", weight: "89 kg", bestSurface: "Hard", points: 2790, titles: 1, acesPerMatch: 9.8, winRate: 29, serveSpeed: "216 km/h", breakPointsSaved: "35%", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=70" },
  { name: "Sebastian Ofner", country: "Austria", countryCode: "AUT", age: 27, height: "1.98 m", weight: "90 kg", bestSurface: "Grass", points: 2700, titles: 0, acesPerMatch: 10.9, winRate: 28, serveSpeed: "218 km/h", breakPointsSaved: "34%", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=70" }
];

const playerTable = document.getElementById("rankings-table");
const playerDetail = document.getElementById("player-detail");
const detailImage = document.getElementById("detail-image");
const detailName = document.getElementById("detail-name");
const detailSubtitle = document.getElementById("detail-subtitle");
const detailCountry = document.getElementById("detail-country");
const detailPoints = document.getElementById("detail-points");
const detailStats = document.getElementById("detail-stats");
const searchInput = document.getElementById("search-input");
const detailRank = document.getElementById("detail-rank");
const detailTitles = document.getElementById("detail-titles");
const detailAces = document.getElementById("detail-aces");
const detailWinRate = document.getElementById("detail-winrate");
const detailSurface = document.getElementById("detail-surface");
const detailServe = document.getElementById("detail-serve");
const detailBreaks = document.getElementById("detail-breaks");

function formatPoints(value) {
  return value.toLocaleString();
}

function renderTable(list) {
  const body = list.map((player, index) => `
    <tr data-index="${player.rank - 1}">
      <td>${player.rank}</td>
      <td>
        <div class="player-name">
          <strong>${player.name}</strong>
          <span>${player.countryCode}</span>
        </div>
      </td>
      <td>${player.country}</td>
      <td>${player.age}</td>
      <td>${formatPoints(player.points)}</td>
    </tr>
  `).join("");

  playerTable.querySelector("tbody").innerHTML = body;
  document.querySelectorAll("tbody tr").forEach(row => {
    row.addEventListener("click", () => {
      const index = Number(row.dataset.index);
      openPlayerDetail(players[index]);
    });
  });
}

function renderTopCards() {
  const cardsWrapper = document.getElementById("top-cards");
  cardsWrapper.innerHTML = players.slice(0, 4).map(player => `
    <article class="card">
      <h3>#${player.rank} ${player.name}</h3>
      <p>${player.country} · ${player.age} years</p>
      <span>${formatPoints(player.points)} pts</span>
    </article>
  `).join("");
}

function openPlayerDetail(player) {
  detailImage.src = player.image;
  detailName.textContent = player.name;
  detailSubtitle.textContent = `Rank #${player.rank} • ${player.country}`;
  detailCountry.textContent = `Country: ${player.country} (${player.countryCode})`;
  detailPoints.textContent = formatPoints(player.points);
  detailRank.textContent = player.rank;
  detailTitles.textContent = player.titles;
  detailAces.textContent = `${player.acesPerMatch} aces/match`;
  detailWinRate.textContent = `${player.winRate}%`;
  detailSurface.textContent = player.bestSurface;
  detailServe.textContent = player.serveSpeed;
  detailBreaks.textContent = player.breakPointsSaved;
  playerDetail.classList.remove("hidden");
  playerDetail.scrollIntoView({ behavior: "smooth", block: "start" });
}

function filterPlayers(query) {
  const normalized = query.trim().toLowerCase();
  return players.filter(player => player.name.toLowerCase().includes(normalized) || player.country.toLowerCase().includes(normalized) || player.countryCode.toLowerCase().includes(normalized));
}

searchInput.addEventListener("input", () => {
  const filtered = filterPlayers(searchInput.value);
  renderTable(filtered);
});

document.getElementById("close-detail").addEventListener("click", () => {
  playerDetail.classList.add("hidden");
});

renderTopCards();
renderTable(players);
