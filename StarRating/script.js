function rate(stars) {
    // Update the rating display
    document.getElementById('rating').innerText = `Rating: ${stars} star${stars > 1 ? 's' : ''}`;

    // Remove 'selected' class from all stars
    const starElements = document.querySelectorAll('.star');
    starElements.forEach(star => star.classList.remove('selected'));

    // Add 'selected' class to stars up to the clicked one
    for (let i = 0; i < stars; i++) {
        starElements[i].classList.add('selected');
    }
}