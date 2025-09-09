// DEFINITION ARRAYS AND VARIABLE/CONST

let myImg = [
    "bild-1.jpg",
    "bild-10.jpg",
    "bild-11.jpg",
    "bild-12.jpg",
    "bild-13.jpg",
    "bild-14.jpg",
    "bild-15.jpg",
    "bild-16.jpg",
    "bild-17.jpg",
    "bild-18.jpg",
    "bild-19.jpg",
    "bild-2.jpg",
    "bild-20.jpg",
    "bild-3.jpg",
    "bild-4.jpg",
    "bild-5.jpg",
    "bild-6.jpg",
    "bild-7.jpg",
    "bild-8.jpg",
    "bild-9.jpg"];

let myDiscribtion = [
    "im Stadtpark in Celle",
    "auf Motorrad-Tour durch den Harz",
    "Häuserspiegelung im Fluß",
    "Stadtpark Celle",
    "Bagger vor der abendlichen Sonne",
    "Stockfisch grillen im Angelverein Peine-Ilsede",
    "Spanferkel grillen",
    "Kopf des Spanferkels",
    "Prinz Charming, the cat, beim Rumlümmeln",
    "the cat, als Wärmflaschenersatz",
    "Gericht Putenfilets an Kidneybohnen und Kirschtomaten",
    "ich in der Werkstatt beim Basteln",
    "der Nußkranz, der ultimative Riesen-Haselnuss-Keks",
    "ich koche mit Mike Süsser & Andres Schweiger",
    "ich und meine BMW K1200RS vor der Ausfahrt",
    "ich sitze auf meiner BMW K1200RS",
    "Seitenansicht der BMW K1200RS",
    "mein Fun-Krad die Kawasaki KLE500",
    "BWM K1200RS vor der Burgruine Lichtenberg",
    "mit 50 Motorrädern auf Tour durch den Harz",
]

const dialogActivity = document.getElementById("big_img");
let indexMarker = 0;
let elementReference = 0


// DIALOG-Control / open-close
function openDialog() {
    dialogActivity.showModal();
}

function protectPopagation(event) {
    event.stopPopagation;
}

function closeDialog(event) {
    // to check rihgt Keys for close this dialog (WCAG)
    if (event.key === " " || event.key === "Enter" || event.type === "click") {
    dialogActivity.close();
    event.stopPopagation;
    } else {
        return
    }
}


// show Picture-GALERIE
function listMyImg() {
    show_imgs.innerHTML = "";
    for (let index = 0; index < myImg.length; index++) {
        show_imgs.innerHTML += renderMyImg(index);
    }
}

function renderMyImg(index) {
    // onkeyup and onclick for User-Action
    return `
        <img onclick="showBigImg(${index}, event)" 
        onkeyup="showBigImg(${index}, event)"
        class="img_size" src="./assets/img/${myImg[index]}" tabindex="0" 
        aria-label="./assets/img/${myDiscribtion[index]}" 
        alt="./assets/img/${myDiscribtion[index]}">
        `
}


// show BIG-picture
function showBigImg(index, event) {
    // IF check for the correct keys to show picture (WCAG)
    if (event.key === " " || event.key === "Enter" || event.type === "click") {
        openDialog();
        indexMarker = index;
        dia_show = document.getElementById("dia_show");
        renderBigImg();
        event.stopPopagation;
    } else {
        // wrong key / break
        return
    }
}

function renderBigImg() {
    // show the big Picture and Discription 
    dia_show.innerHTML =
        `
        <figcaption class="renderBigImg"> ${myDiscribtion[indexMarker]} 
        </figcaption>
        <img class="big_img_size" src="./assets/img/${myImg[indexMarker]}" 
          alt="${myDiscribtion[indexMarker]}">
        `;
}


// render NEXT or PREVIOUS BIG-Picture
function nextPicture(event) {
    if (event.key === " " || event.key === "Enter" || event.type === "click") {
        indexMarker++;
        if (indexMarker < myImg.length) {
            dia_show = document.getElementById("dia_show");
            renderBigImg();
        } else {
            indexMarker = 0;
            dia_show = document.getElementById("dia_show");
            renderBigImg();
            ;
        }
    } else {
        return
    }
}

function previousPicture(event) {
    if (event.key === " " || event.key === "Enter" || event.type === "click") {
        indexMarker--;
        if (indexMarker > -1) {
            dia_show = document.getElementById("dia_show");
            renderBigImg();
        } else {
            indexMarker = myImg.length - 1;
            dia_show = document.getElementById("dia_show");
            renderBigImg();
        }
    } else {
        return
    }
}

