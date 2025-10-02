document.addEventListener('DOMContentLoaded', function () {
    const saveConfigBtn = document.getElementById('saveConfigBtn');
    const bgImageUrlInput = document.getElementById('bgImageUrl');
    const bgColorInput = document.getElementById('bgColor');
    const bgAlphaInput = document.getElementById('bgAlpha');

    chrome.storage.local.get(['bgImageUrl', 'bgColor', 'bgAlpha'], function (result) {
        if (result.bgImageUrl) bgImageUrlInput.value = result.bgImageUrl;
        if (typeof result.bgAlpha !== 'undefined') bgAlphaInput.value = result.bgAlpha;

        const initialColor = "#FFFFFF";

        // Layout com HueSlider (cor base) + Box (luminosidade/saturação)
        const colorPicker = new iro.ColorPicker("#colorPicker", {
            width: 180,
            color: initialColor,
            layout: [
                {
                    component: iro.ui.Box,
                    options: {}
                },
                {
                    component: iro.ui.Slider,
                    options: {
                        sliderType: 'hue'
                    }
                }
            ]
        });

        colorPicker.on('color:change', function (color) {
            bgColorInput.value = color.hexString;
        });

        if (result.bgColor) {
            colorPicker.color.set(result.bgColor);
            bgColorInput.value = result.bgColor;
        }

        saveConfigBtn.addEventListener('click', function () {
            const bgImageUrl = bgImageUrlInput.value;
            const bgColor = bgColorInput.value;
            const bgAlpha = parseFloat(bgAlphaInput.value);
            chrome.storage.local.set({ bgImageUrl, bgColor, bgAlpha }, function () {
                console.log('Configuração salva!');
            });
        });
    });
});