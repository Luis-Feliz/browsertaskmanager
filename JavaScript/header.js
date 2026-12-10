//TODO:
// 1. Link this file to the main project database
// 2. Create Error Handling for when the database is not available
// 3. Make a progress bar on most recently used project
// 4. ceb280
// 5. abab82
// 6. f3e2c6


class MyHeader extends HTMLElement
{
    connectedCallback()
    {
        this.innerHTML = 
        `                
        <table style="width: 100%; background-color: #522519 ; text-align: center; position: relative; top: 0;">
            <th style= "text-align: left"><!-- 1 -->
                <!-- Add all page content inside this div if you want the side nav to push page content to the right (not used if you only want the sidenav to sit on top of the page -->
                <div id="main">
                    <div class="container" onclick="myFunction(); toggleNav()">
                        <div class="bar1"></div>
                        <div class="bar2"></div>
                        <div class="bar3"></div>
                    </div>
                </div>
            </th>
            <th>
                <div id="mySidenav" class="sidenav">
                    <div style="height: 10%; position: sticky; top: 0; background-color: white; text-align: center;">
                        <a href="../index.html" style=" padding-top: 5%; text-decoration: underline;">Home Page</a>
                        <a href="../Html/Projects.html" style=" padding-top: 5%; text-decoration: underline;">Projects</a>
                    </div>

                    <div id="projectList" style="height: 85%; overflow-y: auto;" ></div>
                    
                    

                    <div style="background-color: gray; position: sticky; bottom: 0; height: 5%;">box</div>
                </div>
            </th>
            <th style="position: sticky; left: 0; right: 0; ">
                <td><img src="../Image/image placeholder.png" alt="A placeholder for the image" width="8%" height="4%"></td>
            </th>
            <th style="text-align: right;">
                <button class="demo" onclick="location.href='../Html/New_Project.html'" style="text-align: justify;"> New Project</button>
            </th>
        </table>
        `
    }
}
customElements.define('my-header', MyHeader);

function myFunction() {
    document.querySelector(".container").classList.toggle("change");
}
function toggleNav() { 
    /*if the element is open close it*/  
    if (document.getElementById("mySidenav").style.width == "250px") {
    document.getElementById("mySidenav").style.width = "0";
    document.getElementById("main").style.marginLeft = "0";
    } else {
    /*if element closed, open it*/
    document.getElementById("mySidenav").style.width = "250px";
    document.getElementById("main").style.marginLeft = "250px";
    }
}
/* Set the width of the side navigation to 250px and the left margin of the page content to 250px */
function openNav() {
    document.getElementById("mySidenav").style.width = "250px";
    document.getElementById("main").style.marginLeft = "250px";
}

/* Set the width of the side navigation to 0 and the left margin of the page content to 0 */
function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
    document.getElementById("main").style.marginLeft = "0";
}

async function fetchPostgresData() {
    try {
        const response = await fetch('http://localhost:3000/api/data');
        const data = await response.json();

        const Sidenav = document.getElementById('projectList');
        
        data.projects.forEach(row => {
          let numerator = 0;
          let denominator = 0;
          data.subtasks.forEach(subrow => {
            if (subrow.proj_id == row.id) {
              // You can perform any additional logic here if needed
              denominator += 1;
              if (subrow.complete == true) {
                numerator += 1;
              }
            }
          });          
          const completedTasks = (numerator / denominator) * 100;
          Sidenav.innerHTML += `
            <tr style="">
                <br style="height: 5%;">
                <td style="height: 20%; text-align: left"><H1><u><a href="../Html/SubTask.html?projectId=${row.id}">${row.name}</u></H1></td> 
                <td style="height: 20%; text-align: left"><div id="myBar_${row.id}" class="progress-fill">0%</div></td>
            </tr>
          `;
          barFunc(completedTasks, row.id);
          let sideNavColor = 'linear-gradient(#3D5688, #9DA3B7, #F9D69E, #F6BD73)';

          //TODO: MAKE A GRADIATE THAT CHANGES COLOR BASED ON THE TIME OF DAY
        let currentHour = new Date().getHours();
        // Determine the time of day based on the current hour
        // Morning: 5 AM to 11:59 AM
        if (currentHour >= 5 && currentHour < 12) {
            Sidenav.style.background = 'linear-gradient(to top, #3D5688, #9DA3B7, #F9D69E, #F6BD73)'; // Set the background color based on the time of day
        // Afternoon: 12 PM to 4:59 PM
        } else if (currentHour >= 12 && currentHour < 17) {
            Sidenav.style.background = 'linear-gradient(#1D6FD6, #4AA7FF, #9ED3FF, #E3F2FF)'; // Set the background color based on the time of day
        // Evening: 5 PM to 8:59 PM
        } else if (currentHour >= 17 && currentHour < 21) {
            Sidenav.style.background = 'linear-gradient(#150E5C, #5E1D53, #D63940, #F4633C)'; // Set the background color based on the time of day
        // Night: 9 PM to 4:59 AM
        } else {
            Sidenav.style.background = 'linear-gradient(#040409, #050E39, #141852, #282777)'; // Set the background color based on the time of day
        }
        });
      } 
      catch (error) {
          console.error('Error fetching data from API:', error);
      }
}
fetchPostgresData();

function barFunc(percent, id) {
    const bar = document.getElementById(`myBar_${id}`);
    
    let width = 0;
    for (let i = 0; i < percent; i++) {
        width++;
        bar.style.width = width + "%";
        bar.textContent = width + "%";
    }
}
