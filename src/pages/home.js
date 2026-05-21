import bobaImg from "./DOC-20260318-WA0008.png";

function appendHomePage() {
    const mainBox = document.createElement("div");
    const mainBoxText = document.createElement("div");
    const mainBoxH2 = document.createElement("h2");
    const mainBoxP = document.createElement("p");
    const mainBoxA = document.createElement("a");
    const mainBoxImg = document.createElement("img");

    mainBox.id = "main-box";
    mainBoxText.classList.add("main-box-text");
    mainBoxH2.innerText = "Sweet Moments Start Here";
    mainBoxP.innerText = "Life's too short for boring drinks. Bubble Brew is your go-to spot for creative boba combinations, fresh brews, and those perfectly satisfying pearls you can't stop thinking about. Sip bold. Sip happy. Sip Bubble Brew.";
    mainBoxA.href = "https://www.instagram.com/bubblebrew.qa?igsh=MWNtZHk3M3lxYzUzeg==";
    mainBoxA.target = "_blank";
    mainBoxA.innerText = "Profile";
    mainBoxImg.src = bobaImg;

    mainBoxText.append(mainBoxH2);
    mainBoxText.append(mainBoxP);
    mainBoxText.append(mainBoxA);

    mainBox.append(mainBoxText);
    mainBox.append(mainBoxImg);

    content.append(mainBox);
}

export default appendHomePage;