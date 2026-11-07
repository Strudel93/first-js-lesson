import { navData } from "./Content.js"; //importing raw data from Content.js file

const navComponent = () => {
    const headerContent = document.getElementById("HeaderContent");
    headerContent.className = "header";
    
    const nav = document.createElement("nav");
    nav.className = "headernav";

    navData.forEach((item) => {
        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.title;
        nav.append(link);
    });
    headerContent.append(nav);
};

navComponent();