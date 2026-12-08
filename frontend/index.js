const users = [
    {
        name: "John Doe",
        gender: "male",
        image: "john.png"
    },
    {
        name: "Jane Doe",
        gender: "female",
        image: "jane.png"
    }
];

var curId = 0;

function toggleUser() {
    if (curId === 0)
        curId = 1;
    else
        curId = 0;

    const userImage = document.getElementById("user-image");
    const userName = document.getElementById("user-name");

    userImage.src = users[curId].image;
    userName.innerText = users[curId].name;
}
function randomUser() {
    //https://randomuser.me/api
    fetch("https://randomuser.me/api")
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];
            const userImage = document.getElementById("user-image");
            const userName = document.getElementById("user-name");
            const userGender = document.getElementById("user-gender");
            userImage.src = user.picture.large;
            userName.innerText = `${user.name.first} ${user.name.last}`;
            userGender.innerText = user.gender;
        });
}