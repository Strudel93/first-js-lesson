//This is where we layout our data, like what we would put in the HTML file.
import { ourData } from "./Content.js"; //importing raw data from Content.js file

const ourDataComponent = () => {
    const container = document.getElementById("ProductCards");
    container.className = "photoCardContainer"; 

    ourData.forEach((product) => {                      //This is where we loop through our data 
        const card = document.createElement("div");     //and create the HTML elements for each product
        card.className = "articleCard"; //Using classname to style in CSS file.

        const textContainer = document.createElement("div");
        textContainer.className = "photoCardText";

        const title = document.createElement("p");
        title.textContent = `${product.title}`;
        const price = document.createElement("p");
        price.textContent = `${product.price}`;

        const imageContainer = document.createElement("div");
        imageContainer.className = "photoCardPhoto";
        const image = document.createElement("img");
        image.src = `${product.image.src}`;
        image.alt = `${product.image.alt}`;
 
        imageContainer.append(image);                    //This section puts 'boxes'        
        textContainer.append(title, price);              //inside bigger 'boxes' oppersite
        card.append(imageContainer, textContainer);      //to how we do in HMTL. 
        container.append(card);                          //Smallest to largest.
    });
};

ourDataComponent();



