 function showForm() {
      document.getElementById("registrationForm").style.display = "block";
      document.getElementById("showBtn").style.display = "none"; 
    }


    function validateForm() {
      // Get values
      let fname = document.getElementById("fname").value.trim();
      let lname = document.getElementById("lname").value.trim();
      let phone = document.getElementById("phone").value.trim();
      let email = document.getElementById("email").value.trim();
      let password = document.getElementById("password").value.trim();
      let confirm = document.getElementById("confirm").value.trim();
    
       document.querySelectorAll(".error").forEach(e => e.innerText = "");
     
      let valid = true;
       
       if(fname===""){
        document.getElementById("fnameError").innerText= "First name is Required.";
        valid=false;
       }
        if (lname === "") {
        document.getElementById("lnameError").innerText = "Last name is required.";
        valid = false;
      }

      if (phone === "") {
        document.getElementById("phoneError").innerText = "Phone number is required.";
        valid = false;
      } else if (!/^[0-9]{10}$/.test(phone)) {
        document.getElementById("phoneError").innerText = "Enter a valid 10-digit phone number.";
        valid = false;
      }

      if (email === "") {
        document.getElementById("emailError").innerText = "Email is required.";
        valid = false;
      } else if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
        document.getElementById("emailError").innerText = "Enter a valid email address.";
        valid = false;
      }

      if (password === "") {
        document.getElementById("passwordError").innerText = "Password is required.";
        valid = false;
      } else if (password.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters.";
        valid = false;
      }else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{6,}$/.test(password)) {
       document.getElementById("passwordError").innerText = "Password must be at least 6 characters, include uppercase, lowercase, number, and special character.";
       password.classList.add("invalid");
       valid = false;
      }

      if (confirm === "") {
        document.getElementById("confirmError").innerText = "Please confirm your password.";
        valid = false;
      } else if (password !== confirm) {
        document.getElementById("confirmError").innerText = "Passwords do not match.";
        valid = false;
      }

      if (valid) {
         alert("Form submitted successfully!");
      }
    }