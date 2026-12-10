class MyFooter extends HTMLElement
{
    connectedCallback()
    {
        this.innerHTML = 
        `
            <table style="border: 1px solid #ccc; width: 100%; height: 5%; background-color: #addae6; text-align: center; position: absolute; bottom: 0;">
                <tr>
                    <td style="text-align: left; width: 20%; border: 1px solid #ccc;">Created by: Luis Feliz</td>
                    <td style="text-align: center; width: 60%; border: 1px solid #ccc;">Want to know more? Follow my progress on other work in my <a href="https://luis-feliz.github.io/"> personal website </a></td>
                    <td style="text-align: right; width: 20%; border: 1px solid #ccc;"><img src="../Image/trans_gear.jpg" alt="A placeholder for the image"  height= 20px weight=100px id="gear-image"></td>
                </tr>
            </table>
            
        `
    }
}