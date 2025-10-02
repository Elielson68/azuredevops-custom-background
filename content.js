chrome.storage.local.get(['bgImageUrl', 'bgColor', 'bgAlpha'], function (result) {
    const imageUrl = result.bgImageUrl || "https://img001.prntscr.com/file/img001/avs8RvlqTO2B3QKMtPMWRQ.png";
    const bgColor = result.bgColor || "#000000";
    const bgAlpha = typeof result.bgAlpha !== 'undefined' ? result.bgAlpha : 0.5;

    // Converte cor hex para rgba
    function hexToRgba(hex, alpha) {
        hex = hex.replace('#', '');
        if (hex.length === 3) {
            hex = hex.split('').map(c => c + c).join('');
        }
        const num = parseInt(hex, 16);
        const r = (num >> 16) & 255;
        const g = (num >> 8) & 255;
        const b = num & 255;
        return `rgba(${r},${g},${b},${alpha})`;
    }

    const rgbaColor = hexToRgba(bgColor, bgAlpha);

    const style = document.createElement('style');
    style.textContent = `
    .lauro {
      background-image: linear-gradient(${rgbaColor}, ${rgbaColor}), url("${imageUrl}");
      background-repeat: no-repeat;
      background-size: cover;
      background-position: center;
    }
    `;
    document.head.appendChild(style);
});


// Adiciona a classe CSS dinamicamente
const style = document.createElement('style');
style.textContent = `
.lauro {
  background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://img001.prntscr.com/file/img001/avs8RvlqTO2B3QKMtPMWRQ.png");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}
`;
document.head.appendChild(style);


// Função para adicionar a classe ao colgroup
function addLauroClassToColgroup() {
    // Busca o índice da coluna "Title"
    const ths = document.querySelectorAll('table thead th');
    let titleIndex = -1;
    ths.forEach((th, i) => {
        if (th.textContent.trim() === 'Title') {
            titleIndex = i;
        }
    });

    if (titleIndex === -1) {
        return false;
    }

    // Adiciona a classe ao col correspondente no colgroup
    const colgroup = document.getElementsByTagName("colgroup");
    if (colgroup.length > 0) {
        const cols = colgroup[0].getElementsByTagName("col");
        if (cols.length > titleIndex) {
            cols[titleIndex].classList.add("lauro");
            console.log(`Classe 'lauro' adicionada ao col index ${titleIndex}:`, cols[titleIndex]);
            return true;
        }
    }
    return false;
}

// Observa mudanças no body para detectar quando o colgroup é inserido
const observer = new MutationObserver(() => {
    if (addLauroClassToColgroup()) {
        observer.disconnect(); // Para de observar após adicionar a classe
    }
});

observer.observe(document.body, { childList: true, subtree: true });

