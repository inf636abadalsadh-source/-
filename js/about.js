
const aboutImg = document.getElementById("aboutImg");
if (aboutImg) {
  aboutImg.onerror = function () {
    this.onerror = null;
    const shelfColors = ["#9aa3ad", "#f4f5f7", "#2a2b30"];
    let laptops = "";
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 3; col++) {
        const x = 45 + col * 120;
        const y = 6 + row * 90;
        const color = shelfColors[(row + col) % 3];
        laptops += `<rect x="${x}" y="${y}" width="70" height="46" rx="4" fill="${color}" stroke="#15133a" stroke-width="3"/>`;
      }
    }
    const svg = `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="260" fill="#e8ebf8"/>
      <rect x="20" y="52" width="360" height="8" fill="#15133a"/>
      <rect x="20" y="142" width="360" height="8" fill="#15133a"/>
      <rect x="20" y="232" width="360" height="8" fill="#15133a"/>
      ${laptops}
    </svg>`;
    this.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
  aboutImg.src = "images/about_shelves.jpg";
}


