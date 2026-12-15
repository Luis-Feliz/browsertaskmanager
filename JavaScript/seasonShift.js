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

    let sideNavColor = 'linear-gradient(#3D5688, #9DA3B7, #F9D69E, #F6BD73)';

    //TODO: MAKE A GRADIATE THAT CHANGES COLOR BASED ON THE TIME OF DAY
    const Sidenav = document.getElementById("mySidenav")
    let currentHour = new Date().getHours();
    // Determine the time of day based on the current hour
    // Morning: 5 AM to 11:59 AM
    if (currentHour >= 5 && currentHour < 12) {
        Sidenav.style.background = 'linear-gradient(to top,rgb(252, 163, 104))'; // Set the background color based on the time of day
    // Afternoon: 12 PM to 4:59 PM
    } else if (currentHour >= 12 && currentHour < 17) {
        Sidenav.style.background = 'linear-gradient(to bottom, #13007A 10%, #FFFEC4 70%, #FF5014 20%)'; // Set the background color based on the time of day
    // Evening: 5 PM to 8:59 PM
    } else if (currentHour >= 17 && currentHour < 21) {
        Sidenav.style.background = 'linear-gradient(to bottom, , #F4633C, rgb(252, 163, 104))'; // Set the background color based on the time of day
    // Night: 9 PM to 4:59 AM
    } else {
        Sidenav.style.background = 'linear-gradient( #b840a4, 9D69E, #F4633C, #4AA7FF )'; // Set the background color based on the time of day
    }
  // to top, #FFFEC4, #FF5014, #FF5CE1, #13007A, #13007A 
}
        // Sidenav.style.background = 'linear-gradient(to top, #F9D69E, #F4633C, #4AA7FF, #b840a4)'; // Set the background color based on the time of day
