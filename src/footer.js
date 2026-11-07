import { navData } from "./Content.js"; //importing raw data from Content.js file

const navComponent = () => {
    const FooterContent = document.getElementById("FooterContent");
    FooterContent.className = "footer";
    
    const article = document.createElement("div");
    article.className = "footerarticle";

        const title = document.createElement("h3");
        title.textContent = "About";
        const aboutText = document.createElement("p");
        aboutText.className = "p";
        aboutText.textContent = "Frank Pretorius' favourite place is in the studio, working on his art. Whilst he never stopped painting and drawing from his earliest years, he has only recently realised his dream of painting full-time after a two-decade-long career in the advertising industry.";
    
    article.append(title, aboutText);

    const nav = document.createElement("nav");
    nav.className = "footernav";
    
    navData.forEach((item) => {
        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.title;
        nav.append(link);
    });
    FooterContent.append(article, nav);
};

navComponent();