const canvas = document.getElementById('canvas');
const canvasContainer = document.querySelector('.canvasContainer');

const ctx = canvas.getContext('2d');
let image = new Image();

document.getElementById('upload').addEventListener('change', function (e) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = function (e) {
        image.src = e.target.result;
    }

    reader.readAsDataURL(file);
})

// 620 of 1446 Complete. (43%)

// Practice Score
// minimum 926
// 495
// Contest Score
// minimum 2265
// 655



image.onload = function () {
    canvas.width = image.width;
    canvas.height = image.height;

    ctx.drawImage(image, 0, 0);

    canvasContainer.style.display = 'block';
}

function applyFilters() {
    const brightness = document.getElementById('brightness').value;
    const contrast = document.getElementById('contrast').value;
    const grayscale = document.getElementById('grayscale').value;

    // console.log(brightness, contrast, grayscale);

    ctx.filter = `
    brightness(${brightness}%)
    contrast(${contrast}%)
    grayscale(${grayscale}%)
    `;

    ctx.drawImage(image, 0, 0);
}

document.getElementById('brightness').addEventListener('input', applyFilters);
document.getElementById('contrast').addEventListener('input', applyFilters);
document.getElementById('grayscale').addEventListener('input', applyFilters);

document.getElementById('download').addEventListener('click', function () {
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = 'edited-image.png';

    link.click();
});