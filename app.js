const signUpBtn = document.getElementById("show__sign");
const logInBtn = document.getElementById("show__log");

const logInForm = document.querySelector(".login__form");
const signUpForm = document.querySelector(".signup__form");

// for now signup form is hidden & login form is showing

//Method 1

// signUpBtn.addEventListener("click", (e) => {
//   e.preventDefault();

//   logInForm.classList.remove("show");
//   signUpForm.classList.remove("hide");

//   logInForm.classList.add("hide");
//   signUpForm.classList.add("show");
// });

// logInBtn.addEventListener("click", (e) => {
//   e.preventDefault();

//   logInForm.classList.add("show");
//   signUpForm.classList.add("hide");

//   logInForm.classList.remove("hide");
//   signUpForm.classList.remove("show");
// });

// Method 2

// function toggleForms(e) {
//   e.preventDefault();

//   logInForm.classList.toggle("show");
//   logInForm.classList.toggle("hide");

//   signUpForm.classList.toggle("show");
//   signUpForm.classList.toggle("hide");
// }

// signUpBtn.addEventListener("click", toggleForms);

// logInBtn.addEventListener("click", toggleForms);

//Moethod 3

signUpBtn.addEventListener("click", (e) => {
  e.preventDefault();

  logInForm.classList.replace("show", "hide");
  signUpForm.classList.replace("hide", "show");
});

logInBtn.addEventListener("click", (e) => {
  e.preventDefault();

  signUpForm.classList.replace("show", "hide");
  logInForm.classList.replace("hide", "show");
});

// ==========     LOGIN FORM     ==========

const submitBtn = document.querySelector("#login__btn");
const loginForm = document.querySelector(".contact__form");

// ===== Login Email Validation Function =====

const emailBox = document.querySelector(".user__email");
const emailIcon = document.getElementById("email_icon");
const emailLabel = document.getElementById("email__label");

function validateEmail() {
  const emailInput = document.getElementById("contact__email").value;

  if (emailInput.length == "") {
    showEmailError(emailBox, emailIcon, emailLabel);
    return false;
  } else if (
    !emailInput.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
  ) {
    showEmailError(emailBox, emailIcon, emailLabel);
    return false;
  } else {
    removeEmailError(emailBox, emailIcon, emailLabel);
    return true;
  }
}

// ===== Login Password Validation Function =====

const passBox = document.querySelector(".user__password");
const passIcon = document.querySelector("#password_icon");
const passLabel = document.getElementById("pass__label");

function validatePassword() {
  let passwordInput = document.getElementById("contact__pass").value;
  if (passwordInput.length == 0) {
    showPassError(passBox, passIcon, passLabel);
    return false;
  } else {
    removePassError(passBox, passIcon, passLabel);
    return true;
  }
}



// ===== Login Submit Button Function =====

submitBtn.addEventListener('click', async (e)  => {
  e.preventDefault();

  if(!validateEmail() || !validatePassword()) {
    return;
  }

  let formData = {
    email: document.getElementById('contact__email').value,
    password: document.getElementById('contact__pass').value
  };

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method:  'POST',
      headers: {'Content-Type' : 'application/json'},
      body:  JSON.stringify(formData)
    })

    const result = await response.json()

    if (response.ok) {
      showToast()
      loginForm.reset();
      console.log(result);
    } else {
      alert(result.message || 'Login Failed');
    }

  } catch (error) {
    alert('Server error, try again later');
    console.log('error');
  }

});

// ==========       SIGN P FORM     ==========

const signForm = document.getElementById("sign__form");
const signBtn = document.getElementById("signup__btn");

// ===== Sign Up User Validation Function =====

const signNameBox = document.getElementById("sign_user_box");
const signUserIcon = document.getElementById("sign_user_icon");
const signUserLabel = document.getElementById("sign_user_label");

function signUserValidation() {
  const signUserName = document.getElementById("sign_user_email").value;

  if (signUserName.length == 0) {
    showNameError(signNameBox, signUserIcon, signUserLabel);
    return false;
  } else if (!signUserName.match(/^[A-Za-z]+$/)) {
    showNameError(signNameBox, signUserIcon, signUserLabel);
    return false;
  } else {
    removeNameError(signNameBox, signUserIcon, signUserLabel);
    return true;
  }
}

// ===== Sign Up Email Validation Function =====

const signEmailBox = document.getElementById("sign_email_box");
const signEmailIcon = document.getElementById("sign_email_icon");
const signEmailLabel = document.getElementById("sign_email__label");

function signEmailValidation() {
  const signEmailInput = document.getElementById("sign_contact__email").value;

  if (signEmailInput.length == 0) {
    showSignEmailError(signEmailBox, signEmailIcon, signEmailLabel);
    return false;
  } else if (
    !signEmailInput.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
  ) {
    showSignEmailError(signEmailBox, signEmailIcon, signEmailLabel);
    return false;
  } else {
    removeSignEmailNameError(signEmailBox, signEmailIcon, signEmailLabel);
    return true;
  }
}

// ===== Sign Up Password Validation Function =====

const signPassBox = document.getElementById("sign_password_box");
const signPassIcon = document.getElementById("sign_password_icon");
const signPassLabel = document.getElementById("sign_password__label");

function validateSignPassword() {
  let signPassword = document.getElementById("sign_contact__password").value;

  if (signPassword.length == 0) {
    showSignPassError(signPassBox, signPassIcon, signPassLabel);
    return false;
  } else {
    removeSignPassNameError(signPassBox, signPassIcon, signPassLabel);
    return true;
  }
}

// ===== Sign Up CheckBox Validation Function =====

const check = document.getElementById("sign_check");

function checkValidation() {
  const agreeCheckbox = document.getElementById("agree");

  if (!agreeCheckbox.checked) {
    check.style.color = "red";
    return false;
  } else {
    check.style.color = "white";
    return true;
  }
}

// ===== Sign Up Button Validation Function =====

signBtn.addEventListener("click", async (e) => {
  e.preventDefault();

  if (
    !signUserValidation() ||
    !signEmailValidation() ||
    !validateSignPassword() ||
    !checkValidation()
  ) {
    return;
  } 

  const formData = {
    username: document.getElementById('sign_user_email').value,
    email: document.getElementById('sign_contact__email').value,
    password: document.getElementById('sign_contact__password').value,
    check: document.getElementById('agree').value
  }

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {'Content-Type' : 'application/json'},
      body: JSON.stringify(formData)
    });

    const result = await response.json();

    if(response.ok) {
      showToast();
      signForm.reset();
      console.log(result);
    } else {
      alert(result.message || 'Sign up Filed')
    }

  } catch (error) {
    alert('Server error, try latter');
  };


});

// ===== Toast Function =====

function showToast() {
  let toast = document.createElement("div");
  toast.classList.add("toast");
  toast.innerHTML =
    '<i class="fa-solid fa-circle-check"></i>Successfully submit';
  toastBox.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
