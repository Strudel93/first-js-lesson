//This is where we layout our data, like what we would put in the HTML file.
import { ourData } from "./Content.js"; //importing raw data from Content.js file


const ourDataComponent = () => {
    const mainContent = document.getElementById("MainContent");
    mainContent.className = "main";

    const mainDiv = document.createElement("div");
    mainDiv.className = "mainDiv";

        const bannerContainer = document.createElement("div");
        bannerContainer.className = "banner";
        
        const titletext = document.createElement("h1");
        titletext.className = "titletext";
        titletext.textContent = "Frank Pretorius";

        const image = document.createElement("img");
        image.className = "bannerimg";
        image.src = "/Banner.jpg";
        image.alt = "Horse Painting";

        bannerContainer.append(image, titletext);

        const productContainer = document.createElement("div");
        productContainer.className = "photoCardContainer"; 
    
        ourData.forEach((product) => {                      //This is where we loop through our data 
         const card = document.createElement("div");     //and create the HTML elements for each product
          card.className = "articleCard";                 //Using classname to style in CSS file.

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
            
          imageContainer.append(image);                       //This section puts 'boxes'        
          textContainer.append(title, price);                 //inside bigger 'boxes' oppersite
          card.append(imageContainer, textContainer);         //to how we do in HMTL. 
          productContainer.append(card);                      //Smallest to largest.
        });

    mainDiv.append(bannerContainer, productContainer);
    mainContent.append(mainDiv);    
};

ourDataComponent(); //This is where we call the function to run it.



