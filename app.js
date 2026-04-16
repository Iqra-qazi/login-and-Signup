function login(){

var email=document.getElementById("email").value;
var password=document.getElementById("password").value;
console.log(email,password);
localStorage.setItem("email",email)
localStorage.setItem("password",password)
var usermail=localStorage.getItem("email");
var userpassword=localStorage.getItem("password")
  if (email === "" || password === "") {
    Swal.fire({
      icon: "warning",
      title: "Empty Fields",
      text: "Please enter email and password"
    });
    return;
  }

if(email==usermail && password==userpassword){
   Swal.fire({
    icon: "success",
    title: "Login Successful",
    text: "Welcome back!"
  });

  // redirect
  setTimeout(() => {
    window.location.href = "home.html";
  }, 2500);

  
}else{
           Swal.fire({
      icon: "error",
      title: "Wrong Email and Password",
      text: "Please check your email and password"
    });
    }
}


function signup(){
    var signupEmail=document.getElementById("signupEmail").value
    var signupPassword=document.getElementById("signupPassword").value
    console.log(signupEmail,signupPassword);
    localStorage.setItem("signupEmail",signupEmail)
    localStorage.setItem("signupPassword",signupPassword)
    if(signupEmail=="" || signupPassword==""){
          Swal.fire({
      icon: "warning",
      title: "Missing Fields",
      text: "Please enter email and password"
    });
    return;
      
    }  else{
        Swal.fire({
    icon: "success",
    title: "Login Successful",
    text: "Welcome back!"
  });
window.location.href="login.html"
    }

    }
    function moveTologin(){
        window.location.href="login.html"
    }
    function moveTosignup(){
        window.location.href="signup.html"
    }