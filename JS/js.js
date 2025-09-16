// document.write('it2');

// alert('hello world');

document.getElementById('it2').innerHTML='it3';
document.getElementById('it2').style.color='red';



// function changeColor() {
//     document.body.style.backgroundColor = "lightblue";
// }
    let isDefaultColor = true;
    function changeColor() {
        let body = document.body;
        if (isDefaultColor) {
            body.style.backgroundColor = "gray";
            isDefaultColor = false;
        } else {
            body.style.backgroundColor = "white"; 
            isDefaultColor = true;
        }
    }




    let isImage1 = true; 
    function changeImage() {
        let image = document.getElementById("myImage");
        if (isImage1) {
            image.src = "../images/WebDesigner2.jpg";
            isImage1 = false; 
        } else {
            image.src = "../images/WebDesigner.jpg";
            isImage1 = true; 
        }
    }
