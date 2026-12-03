/*
 Different type of requests : GET,POST,PUT,DELETE.
*/ 


const xhr = new XMLHttpRequest();

/* It takes two parameters (1) Event we want to listen for / to wait for (2) Function we want to run after this Event.*/

xhr.addEventListener('load', () => {
  console.log(xhr.response);
}); 


// to setup up, we will give open() two parameters.
//1st parameter - what type of http message to send
// 2nd parameter is where to send this HTTP message (URL).

xhr.open('GET','https://supersimplebackend.dev'); // 'GET' get some information from the backend.


xhr.open('GET','https://supersimplebackend.dev/products/first');//New Request with different URL path


//Backend can response with different types of content type
//  (1).Text 
xhr.open('GET','https://supersimplebackend.dev/hello');

//(2). Application/JSON
xhr.open('GET','https://supersimplebackend.dev/products/first');

//(3). HTML 
xhr.open('GET','https://supersimplebackend.dev/documentation');

//(4). Image 
xhr.open('GET','https://supersimplebackend.dev/images/apple.jpg');

xhr.send(); // to send a request to backend

/*xhr.response() ->  here  it is asychronus.That means it takes time but the computer will start working with the next line. this will not work
it will send the request but wont wait for rthe response . In order to wait for the response we use event listener */