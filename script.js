/**
 * Function to add the Biblical design styling
 */
function addDesign() {
    const container = document.getElementById('verse-container');
    
    // Idadagdag natin yung CSS class na ginawa natin
    container.classList.add('biblical-style');
    
    // Optional: Palitan din natin ang background ng buong page
    document.body.style.backgroundColor = "#d7ccc8";
}

/**
 * Function to remove the Biblical design styling
 */
function removeDesign() {
    const container = document.getElementById('verse-container');
    
    // Aalisin natin yung CSS class para bumalik sa dati
    container.classList.remove('biblical-style');
    
    // Ibalik sa plain white ang background ng page
    document.body.style.backgroundColor = "white";
}