let container2 = document.querySelector(".container-2");
let container3 = document.querySelector(".container-3");

let checkIcon = document.querySelector("#check-icon");
let xIcon = document.querySelector("#x-icon");

xIcon.addEventListener("click", function() {
    typeNote();
})

checkIcon.addEventListener("click", function() {
    addNote();
})

const typeNote = () => {
    if(container3.style.display === "none" || container3.style.display === "") {
        container3.style.display = "block";
    } else {
        container3.style.display = "none";
    }
}

const addNote  =() => {
    let nodeText = document.querySelector("#note-text").value;
    let node0 = document.createElement("div");
    let node1 = document.createElement("h1");

    node1.innerHTML = nodeText;

    node1.setAttribute("style", "width:250px; height:250px; font-size:1.6rem; padding:25px; margin-top:10px;overflow:hidden; box-shadow: 0px 10px 24px 0px rgb(255, 255, 255, 0.4)");

    node1.style.margin = margin();
    node1.style.transform = rotate();
    node1.style.background = color();

    node0.appendChild(node1);

    container2.insertAdjacentElement("beforeend", node0);

    node0.addEventListener("mouseenter", function(){
    node0.style.transform = "scale(1.1)"
    });

    node0.addEventListener("mouseleave", function() {
        node0.style.transform = "scale(1)";
    });
    
    node0.addEventListener("dblclick", function() {
        node0.remove();
    });
    
    document.querySelector("#note-text").value ="";
}

const margin = () => {
    let random_margin = ["-5px", "1px", "5px", "10px", "15px", "20px"];

    return random_margin[Math.floor(Math.random() * random_margin.length)];
}

const rotate = () => {
    let random_rotate = ["rotate(3deg)", "rotate(1deg)", "rotate(5deg)" ,"rotate(-1deg)","rotate(-3deg)", "rotate(-5deg)", "rotate(-10deg)"]

    return random_rotate[Math.floor(Math.random() * random_rotate.length)];
}

let i = 0;

const color = () => {
    let random_color = ["#00a8ff", "#9c88ff", "#fbc531", "#4cd137", "#e84118", "#dcdde1", "#C4E538", "#12CBC4", "#fda7df"];

    if(i > random_color.length - 1) {
        i = 0;
    }
    return random_color[i++];
}