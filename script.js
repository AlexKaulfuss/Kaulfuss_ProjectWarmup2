function describeRoom(roomName) {
    if (roomName === "foyer") {
        return "The foyer is grand but decaying..";
    } else if (roomName === "kitchen") {
        return "Rusty pipes drip onto the cracked linoleum floor of the kitchen.";
    } else if (roomName === "bedroom") {
        return "The bedroom curtains flutter like ghosts in the broken window.";
    } else if (roomName === "livingroom") {
        return "Dust dances in the moonlight hitting the living room sofa.";
    } else {
        return "You enter a room so dark you can't see your own hands.";
    }
}

const exampleNode = {
    image: "foyer.jpg",
    text: "You stand in the foyer. You see cobwebs in the corners.",
    choices: ["Go to the kitchen", "Head upstairs"]
};

const storyNodes = [
    {
        image: "foyer.jpg",
        text: "You step into the foyer. A heavy silence hangs in the air.",
        choices: ["Go to the kitchen", "Enter the living room"]
    },
    {
        image: "kitchen.jpg",
        text: "The kitchen is cold. An old pot sits on the stove, as if someone was interrupted while making tea years ago.",
        choices: ["Go to the living room", "Go to the bedroom"]
    },
    {
        image: "livingroom.jpg",
        text: "The shadows in the living room seem to stretch toward you.",
        choices: ["Go to the foyer", "Go to the kitchen"]
    },
    {
        image: "bedroom.jpg",
        text: "The upstairs bedroom is surprisingly tidy, though a thick layer of dust covers the mirror.",
        choices: ["Go back downstairs", "Look under the bed"]
    }
];

function displayNode(index) {
    const node = storyNodes[index];

    const imageElement = document.getElementById("scene-image");
    const textElement = document.getElementById("scene-description");

    imageElement.src = node.image;
    textElement.textContent = node.text;
}

displayNode(1);

console.log("Test describeRoom:", describeRoom("kitchen"));
console.log("Example Node Object:", exampleNode);