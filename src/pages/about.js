function appendAboutUs() {
    const aboutUs = document.createElement("div");
    const aboutUsH2 = document.createElement("h2");
    const aboutUsP = document.createElement("p");

    aboutUs.id = "about-us";
    aboutUsH2.innerText = "About Us";
    aboutUsP.innerText = `Bubble Brew was born out of a simple love, great drinks, one cup at a time.
What started as a personal passion turned into something worth sharing with the world. Every cup at Bubble Brew is crafted with care, using quality ingredients and flavors that keep you coming back for more.
From signature classics to creative new blends, a little bit of heart goes into everything we make. Whether you're a boba regular or trying it for the very first time, you're always welcome here.
This is more than a shop, it's your new favorite spot.`;

    aboutUs.append(aboutUsH2);
    aboutUs.append(aboutUsP);

    content.append(aboutUs);
}

export default appendAboutUs;