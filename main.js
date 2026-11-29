// ---------------

// Get the modal
var modalOne = document.getElementById("modalOne");

// Get the button that opens the modal
var btnOne = document.getElementById("buttonOne");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-one")[0];

// When the user clicks on the button, open the modal
btnOne.onclick = function () {
  modalOne.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalOne.style.display = "none";
};

// When the user clicks anywhere outside of the modal, close it
// window.onclick = function(eventOne) {
//   if (eventOne.target == modalOne) {
//     modalOne.style.display = "none";
//   }
// };

// ---------------

// Get the modal
var modalTwo = document.getElementById("modalTwo");

// Get the button that opens the modal
var btnTwo = document.getElementById("buttonTwo");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-two")[0];

// When the user clicks on the button, open the modal
btnTwo.onclick = function () {
  modalTwo.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalTwo.style.display = "none";
};

// ---------------

// Get the modal
var modalThree = document.getElementById("modalThree");

// Get the button that opens the modal
var btnThree = document.getElementById("buttonThree");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-three")[0];

// When the user clicks on the button, open the modal
btnThree.onclick = function () {
  modalThree.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalThree.style.display = "none";
};

// ---------------

// Get the modal
var modalFour = document.getElementById("modalFour");

// Get the button that opens the modal
var btnFour = document.getElementById("buttonFour");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-four")[0];

// When the user clicks on the button, open the modal
btnFour.onclick = function () {
  modalFour.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalFour.style.display = "none";
};

// ---------------

// Get the modal
var modalFive = document.getElementById("modalFive");

// Get the button that opens the modal
var btnFive = document.getElementById("buttonFive");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-five")[0];

// When the user clicks on the button, open the modal
btnFive.onclick = function () {
  modalFive.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalFive.style.display = "none";
};

// ---------------

// Get the modal
var modalSix = document.getElementById("modalSix");

// Get the button that opens the modal
var btnSix = document.getElementById("buttonSix");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-six")[0];

// When the user clicks on the button, open the modal
btnSix.onclick = function () {
  modalSix.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalSix.style.display = "none";
};

// ---------------

// Get the modal
var modalSeven = document.getElementById("modalSeven");

// Get the button that opens the modal
var btnSeven = document.getElementById("buttonSeven");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-seven")[0];

// When the user clicks on the button, open the modal
btnSeven.onclick = function () {
  modalSeven.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalSeven.style.display = "none";
};

// ---------------

// Get the modal
var modalEight = document.getElementById("modalEight");

// Get the button that opens the modal
var btnEight = document.getElementById("buttonEight");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-eight")[0];

// When the user clicks on the button, open the modal
btnEight.onclick = function () {
  modalEight.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalEight.style.display = "none";
};

// ---------------

// Get the modal
var modalNine = document.getElementById("modalNine");

// Get the button that opens the modal
var btnNine = document.getElementById("buttonNine");

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("close-nine")[0];

// When the user clicks on the button, open the modal
btnNine.onclick = function () {
  modalNine.style.display = "block";
};

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
  modalNine.style.display = "none";
};

// ---------------

// When the user clicks anywhere outside of the modal, close it
// window.onclick = function(eventTwo) {
//   if (eventTwo.target == modalTwo) {
//     modalTwo.style.display = "none";
//   }
// };
// ------------

// Function to close all modals
// function closeAllModals() {
//   document.querySelectorAll('.modal').forEach(modal => {
//     modal.classList.display('none');
//         modal.classList.style.display('none');
//   });
// }

// Listen for clicks anywhere on the window
// window.addEventListener('click', function(event) {
//   // If the click is NOT inside a modal-content, close all modals
//   if (!event.target.closest('.modal')) {
//     closeAllModals();
//   }
// });

// -------------------------------------------------------------

// const form = document.querySelector("#form-submit")
// const submitButton = document.querySelector("#submit-button")
// const scriptURL = 'https://script.google.com/macros/s/AKfycbztD4WKkUJMHkFc2-vrWc9-9vm4QGBPvxJop5VZQTf3qDzFq3I4tvo7zJ7vLH9lpBZT/exec'

// form.addEventListener('submit', e => {
// submitButton.disabled = true
// e.preventDefault()
// let requestBody = new FormData(form)
// fetch(scriptURL, { method: 'POST', body: requestBody})
// .then(response => {
// alert('Success!', response)
// submitButton.disabled = false
// })
// .catch(error => {
// alert('Error!', error.message)
// submitButton.disabled = false

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formMarching");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formBalancing");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formOffset");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formSideMovement");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formLeanBack");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formBenchPushUps");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formCalfRaise");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formWalkShort");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// ------------------------------ SUBMIT FORM WITHOUT REDIRECTING TO GOOGLESHEET---------------------
window.addEventListener("load", function () {
  const form = document.getElementById("formWalkLonger");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const action = e.target.action;
    fetch(action, {
      method: "POST",
      body: data
    });
    // .then(() => {
    //   alert("Success!");
    // })
  });
});

// Thumbs-up shake
// document.getElementById("thumbsUp").addEventListener("click", myFunction1);

// function myFunction1() {
//   document.getElementById("thumbsUp").addEventListener("click", shake);
// }

// Thumbs-up word reveal
// document.getElementById("thumbsUp").addEventListener("click", myFunction2);

// function myFunction2() {
//   document.getElementById("thumbsUp").innerHTML = "We're SO PROUD of you!";
// }

// Thumbs-up multiple event listeners shake and click
var x = document.getElementById("thumbsUp");
x.addEventListener("shake", myFunction);
x.addEventListener("click", mySecondFunction);

function myFunction() {
  document.getElementById("thumbsUp").addEventListener("click", shake);
}

function mySecondFunction() {
  document.getElementById("thumbsUp").innerHTML = "We're SO PROUD of you!";
}
