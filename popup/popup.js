document.addEventListener('DOMContentLoaded', function () {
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