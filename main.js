const displayedImage = document.querySelector('.displayed-img');
const bgImg = document.querySelector('.bg-img');
const thumbBar = document.querySelector('.thumb-bar');
const btn = document.querySelector('button');
const overlay = document.querySelector('.overlay');
const caption = document.querySelector('.caption');
const imageContainer = document.querySelector('.image-container');

const images = [
    'nebula_purple_1781274119342.png',
    'space_station_1781274132231.png',
    'astronaut_alien_planet_1781274145141.png',
    'spacecraft_warp_1781274158176.png',
    'alien_flora_1781274171510.png'
];

const alts = {
    'nebula_purple_1781274119342.png': 'A glowing nebula in deep space with rich purple, pink, and blue hues',
    'space_station_1781274132231.png': 'A massive futuristic space station orbiting a giant ringed planet',
    'astronaut_alien_planet_1781274145141.png': 'An astronaut exploring an alien landscape with red sand and a massive glowing moon',
    'spacecraft_warp_1781274158176.png': 'A sleek futuristic spacecraft traveling at warp speed through space',
    'alien_flora_1781274171510.png': 'A close-up of beautiful bioluminescent alien flora inside a glass bio-dome'
};

// Populate thumb-bar
for (const image of images) {
    const newImage = document.createElement('img');
    newImage.setAttribute('src', `images/${image}`);
    newImage.setAttribute('alt', alts[image]);
    
    if (image === images[0]) {
        newImage.classList.add('active');
    }

    thumbBar.appendChild(newImage);

    // Event listener for thumbnail click
    newImage.addEventListener('click', (e) => {
        // Prevent action if already active
        if(e.target.classList.contains('active')) return;

        // Fade out transition
        displayedImage.style.opacity = 0;
        caption.style.opacity = 0;
        caption.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            displayedImage.setAttribute('src', e.target.src);
            displayedImage.setAttribute('alt', e.target.alt);
            bgImg.setAttribute('src', e.target.src);
            caption.textContent = e.target.alt;
            
            // Fade in
            displayedImage.style.opacity = 1;
            
            // Trigger animation reflow for caption
            caption.style.animation = 'none';
            caption.offsetHeight; // trigger reflow
            caption.style.animation = 'fadeUp 0.8s forwards';
        }, 400); // Sync with CSS transition
        
        // Update active class
        document.querySelectorAll('.thumb-bar img').forEach(img => img.classList.remove('active'));
        e.target.classList.add('active');
    });
}

// Darken/Lighten Button Logic
btn.addEventListener('click', () => {
    const btnClass = btn.getAttribute('class');
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('.btn-icon');

    if (btnClass === 'darken') {
        btn.setAttribute('class', 'lighten');
        btnText.textContent = 'Lighten';
        btnIcon.textContent = '☀️';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.7)';
    } else {
        btn.setAttribute('class', 'darken');
        btnText.textContent = 'Darken';
        btnIcon.textContent = '🌘';
        overlay.style.backgroundColor = 'rgba(0,0,0,0)';
    }
});


