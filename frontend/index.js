var users = [
    {"name": "John Doe",
    "gender": "Male",
    "image": "john.png"
    },
    {"name": "Jane Doe",
    "gender": "Female",
    "image": "jane.png"
    }
];
var cid=0;
function toggleuser(){
    cid=(cid+1)%users.length;
    var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    userImage.src=users[cid].image;
    userName.innerHTML=users[cid].name;
    userGender.innerHTML=users[cid].gender;
}

function randomuser(){
    fetch('https://randomuser.me/api/')
    .then(function(response){
        return response.json();
    })
    .then(function(data){
    var userImage=document.getElementById("user-image");
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    userImage.src=data.results[0].picture.large;
    userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
    userGender.innerHTML=data.results[0].gender;
    })
    .catch(function(error){
        console.log(error);
    })
}