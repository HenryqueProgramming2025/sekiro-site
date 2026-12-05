function ShuraAwakening() {

    let userInput = document.getElementById("shurainput").value;
    if (userInput.toLowerCase() == "shura") {

        document.body.classList.remove("PalaceMode")
        document.body.classList.add("ShuraMode")

        document.getElementById("SekiroTitle").textContent = `Sekiro: Shura Awakened`
        document.getElementById("SekiroSubtitle").textContent = `Forget your honor. Betray your master. Kill everyone.`;
        document.getElementById("MainTitle").textContent = `You have awakened the demon!`
        document.getElementById("shurap").textContent = `No longer a shinobi. No longer loyal to your master. No longer an honorable fighter. No longer human. Now, you are what everyone fears: a SHURA!`;

        document.getElementById("musicIcon").src = "SekiroImages/ShuraMusic.jpg"
        document.getElementById("p1").textContent = `Ookami-Dono no longer exists,`
        document.getElementById("p2").textContent = `All that is left is hatred, evilness and destruction,`
        document.getElementById("p3").textContent = `Celebrate slaughter with this song.`

        let song = document.getElementById("SekiroSong")
        song.src = "Songs/ShuraSong.mp3";
        song.play();

        window.alert(`Demon Awakened!`)

    } else {
        alert("Wrong Command, Ookami!")
    }

}

// Counter Logic

let counter = 0;

function Idol() {
    counter++;

    if (counter == 5) {
        counter = 0;

        document.body.classList.remove("ShuraMode");
        document.body.classList.add("PalaceMode");

        document.getElementById("SekiroTitle").textContent = `Sekiro: Otherwordly Realm`;
        document.getElementById("SekiroSubtitle").textContent = `A realm of eternal beauty. A beauty that hides a deadly secret.`;
        document.getElementById("MainTitle").textContent = `Hidden secred discovered!`;
        document.getElementById("shurap").textContent = `Congratulations, brave Shinobi! Reaching the ethereal homeland of the Divine Dragon is not for everyone. It is easy to become a Shura, but it is not easy to find inner peace. You are one of those who found it!`;
        document.getElementById("ShuraImage").src = "SekiroImages/SekiroFinalArea.jpg"

        document.getElementById("musicIcon").src = "SekiroImages/OkamiWarrior.jpg";
        document.getElementById("p1").textContent = `You have reached the final area,`
        document.getElementById("p2").textContent = `Take a break and dance with us, Okami Warriors,`
        document.getElementById("p3").textContent = `Treat yourself to a break with this song`

        let song = document.getElementById("SekiroSong")
        song.src = "Songs/PalaceSong.mp3";
        song.play();

        window.alert(`Palace found!`)

    } else {
    }
}

// Gyoubu Voice

function GyoubuVoiceline() {

    let voiceline = new Audio("Songs/MY NAME IS GYOUBU MASATAKA ONIWA (Japanese).f251.mp3");
    voiceline.volume = 1.0;
    voiceline.play()
}

// Lady B Voice

function LadybVoiceline() {

    let voiceline = new Audio("Songs/Sekiro - You were still just a puppy (Japanese).f251 (1).mp3");
    voiceline.volume = 1.0;
    voiceline.play()
    
}

// Genichiro Ashina Voice

function GenichiroVoiceline() {

    let voiceline = new Audio("Songs/GenichiroLine.mp3");
    voiceline.volume = 1.0;
    voiceline.play();
    
}

// Monkey Scream

function MonkeyScream() {

    let voiceline = new Audio("Songs/MonkeyScream.mp3");
    voiceline.volume = 1.0;
    voiceline.play();
}

// Guardian Ape Roar 

function apeRoar () {

    let voiceline = new Audio("Songs/GuardianApeRoar.mp3");
    voiceline.volume = 1.0;
    voiceline.play();
    
}

// Monk Scream

function monkScream() {

    let voiceline = new Audio("Songs/TrueMonkLine.mp3");
    voiceline.volume = 1.0;
    voiceline.play();
    
}

// Ape Second Phase

let apeCounter = 0;

function GuardianBait() {
    apeCounter ++;

    if(apeCounter == 1) {
        apeCounter = 0;

        document.body.classList.add("ApeSecondPhase");
        document.getElementById("ApeTitle").textContent = `Headless Ape`;
        document.getElementById("ApeSubtitle").textContent = `A Headless corpse that refuses to stay down`;
        document.getElementById("ApeStatsList").innerHTML = `
            <li><strong>Name:</strong> Headless Ape</li>
            <li><strong>Location:</strong> Sunkey Valley</li>
            <li><strong>Required Deathblows:</strong> 2</li>
            <li><strong>Nearest Idol:</strong> Bodhisattva Valley Sculptor's Idol</li>
            <li><strong>Fighting Style:</strong> Sword combos, perilous sweeps, terror scream</li>
            <li><strong>Weakness:</strong> Loaded Spear</li>
            <li><strong>Rewards:</strong> Memory (Permanently increases Wolf's attack), slender finger and Lotus of the Palace</li>
        `;
        document.getElementById("TrollLine").textContent = `
        You were fooled. He pulls out the sword lodged in his throat and keeps fighting without a head.`.toUpperCase();
        document.getElementById("ApeDecapitated").src = "../Bosses/HeadlessApeHeader.jpeg";
    
        window.alert("Headless Ape is here!");

    }
}


// Gauntlet of Strength

const gauntletCheckboxes = document.querySelectorAll('input[name="gauntlet"]');
const gauntletInfo = document.getElementById("gauntletInfo");
const gauntletRewards = document.getElementById("gauntletRewards");

gauntletCheckboxes.forEach(checkbox =>
    checkbox.addEventListener("change", () => {

        if (checkbox.checked) {

            gauntletCheckboxes.forEach(cb => {
                if (cb != checkbox) cb.checked = false;
            });

            if (checkbox.value == "divineHeir") {
                gauntletInfo.textContent = `Bosses: Gyoubu Oniwa, Lady Butterfly and Inner Genichiro`;
                gauntletRewards.textContent = 'Rewards: Memory: Inner Genichiro and Sakura Dance';
                gauntletInner.innerHTML = `<img src="Bosses/InnerGenichiro.webp"></img>`
                gauntletOutfit.innerHTML = `<img src="Bosses/SakuraDance.jpg"></img>`

            } else if (checkbox.value == "severance") {
                gauntletInfo.textContent = `Guardian Ape, Great Shinobi Owl, True Corrupted Monk, Genichiro: Way of Tomoe and Inner Isshin.`;
                gauntletRewards.textContent = `Memory: Inner Isshin and Tengu Outfit`;
                gauntletInner.innerHTML = `<img src="Bosses/InnerIsshin.png"></img>`;
                gauntletOutfit.innerHTML = `<img src="Bosses/TenguOutfit.jpg"></img>`
            } else if (checkbox.value == "shura") {
                gauntletInfo.textContent = `Emma, Isshin Ashina, Demon of Hatred and Inner Father`;
                gauntletRewards.textContent = `Memory: Inner Father and Shura Outfit`;
                gauntletInner.innerHTML = `<img src="Bosses/InnerFather.jpeg"></img>`
                gauntletOutfit.innerHTML = `<img src="Bosses/ShuraSkin.webp"></img>`
            }
        }
    })
)

// Nav Bar

function toggleMenu() {

    document.getElementById("navLinks").classList.toggle("Show");

}

function hiddenSecret() {

    document.getElementById("secretScroll").classList.toggle("Show");
    
}

document.addEventListener("click", (event) => {

    const menu = document.getElementById("navLinks");
    const btn = document.querySelector(".navHamburger");
    const secretScroll = document.getElementById("secretScroll")

    if (menu && btn && !menu.contains(event.target) && !btn.contains(event.target)) {
        menu.classList.remove("Show");
    }

    if (secretScroll && secretScroll.classList.contains("Show") && !secretScroll.contains(event.target) && !event.target.closest('a[onclick="hiddenSecret()"]')) {
        secretScroll.classList.remove("Show")
    }
    });













