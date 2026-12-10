function seasonShift() {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth(); // Get the current month (0-11)

    // Define the seasons based on months
    let season; // Default season
    if (currentMonth >= 2 && currentMonth <= 4) {
        season = "Spring";
    } else if (currentMonth >= 5 && currentMonth <= 7) {
        season = "Summer";
    } else if (currentMonth >= 8 && currentMonth <= 10) {
        season = "Autumn";
    } else {
        season = "Winter";
    }

    // Change the background color based on the season
    let bodyElement = document.getElementById("body");
    switch (season) {
        case "Spring":
        bodyElement.style.background = 'linear-gradient(to right, #029E02, #5DFD5D, #F7FF78, #946900)';
        break;
        case "Summer":
        bodyElement.style.background = 'linear-gradient(to left, #1A7FD4, #16A0B4, #EFDCB8, #F78857)';
        break;
        case "Autumn":
        bodyElement.style.background = 'linear-gradient(to right, #F79202, #FAEE87, #7D7637)';
        break;
        case "Winter":
        bodyElement.style.background = 'linear-gradient(to left, #394A61, #86D2B6, #7193C3, #D7E6EF)';
        break;
        default:
        bodyElement.style.background = 'linear-gradient(white, #F0F0F0)'; // Default background color
    }
}