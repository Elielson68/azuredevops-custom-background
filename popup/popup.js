document.addEventListener('DOMContentLoaded', function () {
    const startBtn = document.getElementById('startBtn');
    startBtn.addEventListener('click', startFullProcess);

    const saveConfigBtn = document.getElementById('saveConfigBtn');
    const bgImageUrlInput = document.getElementById('bgImageUrl');
    const bgColorInput = document.getElementById('bgColor');
    const bgAlphaInput = document.getElementById('bgAlpha');

    // Carrega configurações salvas
    chrome.storage.local.get(['bgImageUrl', 'bgColor', 'bgAlpha'], function (result) {
        if (result.bgImageUrl) bgImageUrlInput.value = result.bgImageUrl;
        if (result.bgColor) bgColorInput.value = result.bgColor;
        if (typeof result.bgAlpha !== 'undefined') bgAlphaInput.value = result.bgAlpha;
    });

    saveConfigBtn.addEventListener('click', function () {
        const bgImageUrl = bgImageUrlInput.value;
        const bgColor = bgColorInput.value;
        const bgAlpha = parseFloat(bgAlphaInput.value);
        chrome.storage.local.set({ bgImageUrl, bgColor, bgAlpha }, function () {
            document.getElementById('statusMessage').textContent = 'Configuração salva!';
        });
    });
});

// Inicia o processo completo de emissão
async function startFullProcess() {
    try {
        chrome.storage.local.set({ isProcessing: true });
    } catch (error) {
        console.error('Erro no processo completo:', error);
    }
}