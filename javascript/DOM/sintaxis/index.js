// agregar una nuevo li a ul

const myDiv = document.getElementById('myList');

console.log(myDiv);

const newLi = document.createElement('li');
newLi.textContent = 'Limon';
myDiv.appendChild(newLi);

//myDiv.removeChild(newLi);
