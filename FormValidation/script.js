function validateForm() {
    let isValid = true;
    
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
  
    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const successMsg = document.getElementById('successMsg');
  
    usernameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    successMsg.textContent = '';
  
    // Username validation
    if(username.length < 3) {
      usernameError.textContent = "Username must be at least 3 characters.";
      isValid = false;
    }
  
    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)) {
      emailError.textContent = "Invalid email format.";
      isValid = false;
    }
  
    // Password validation
    if(password.length < 6) {
      passwordError.textContent = "Password must be at least 6 characters.";
      isValid = false;
    }
  
    if(isValid) {
      successMsg.textContent = "✅ Registration successful!";
    }
  
    return false; 
  }
  