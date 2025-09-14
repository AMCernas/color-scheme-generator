
const colorPicker = document.getElementById('colorPicker');
const submitButton = document.getElementById('submit');
const schemeSelect = document.getElementById('schemeValue');
const colorDisplay = document.getElementById('colorContainer');

submitButton.addEventListener('click', () => {
    const color = colorPicker.value.substring(1); // Remove the '#' from the hex value
    const scheme = schemeSelect.value;
    fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${scheme}&count=5`)

        .then(res => res.json())
        .then(data => {
            console.log(data);
            displayColors(data.colors)
        })
        .catch(err => console.error('Error fetching color data:', err));
});

function displayColors(colors) {
    colorDisplay.innerHTML = '';
    colors.forEach(color => {
        const colorDiv = document.createElement('div');
        colorDiv.classList.add('color-box');
        colorDiv.style.backgroundColor = color.hex.value;
        colorDiv.innerHTML = `<p class="color-text">${color.hex.value}</p>`;
        colorDisplay.appendChild(colorDiv);
    });
}