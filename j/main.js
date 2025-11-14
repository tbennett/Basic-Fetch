
//This code does NOT create any global variables.
//Promises can be chained together, with the previous promise
// passing its results to the next one in the chain.
// the format is: fetch().then().then().catch()
//it's easier to read if we put each step in its own line,
//that's why the periods start the then lines.

fetch("houses.json")
    .then((response) => response.json())
    .then((data) => {
        //create a temp holder to append all the html generated inside the forEach iterator
        let html = `<dl class="house-list">`;

        //the argument "house" passed to the arrow function
        //holds each item in the array in turn.
        data.forEach((house) => {
        const membersList = house.members
        .map((member) => `<li class="member">${member}</li>`)
        .join("");

            // generate the html snippet for one array item
            //to be added to the "html" temp holder.
             html += `
        <div class="house-group">
          <dt class="house-name">House ${house.name}</dt>
          <dd class="house-members">
            <ul class="member-list">
              ${membersList}
            </ul>
          </dd>
        </div>
      `;
    });

    html += `</dl>`;


        //make a reference to the html container where
        //the info will be displayed.
        const container = document.querySelector("#container");
        container.innerHTML = html;
    })
    .catch((err) => console.log("Oops!", err));
    //this only runs if there is an error during the above process


    //Fetching random color from the COlor API and set page background

    function setRandomBackgroundColor() {
  fetch("https://www.thecolorapi.com/random")
    .then((response) => response.json())
    .then((colorData) => {
        const hexColor = colorData.hex.value;

        //Apply to the whole page background

         document.body.style.backgroundColor = hexColor;

         console.log("Random background color:", hexColor, colorData.name.value);
        })

            .catch((err) => console.log("Color API error:", err));
        }

        //Call once when the page loads

        setRandomBackgroundColor();
        