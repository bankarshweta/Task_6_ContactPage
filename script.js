
  document.getElementById("contactForm").onsubmit = function(event) {
    event.preventDefault(); 

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var message = document.getElementById("message").value;
    var formMessage = document.getElementById("formMessage");

    if (name === "") {
      formMessage.textContent = "Name is required.";
      return;
    }


    if (!email.includes("@") || !email.includes(".")) {
      formMessage.textContent = "Enter a valid email.";
      return;
    }

    if (message === "") {
      formMessage.textContent = "Message is required.";
      return;
    }


    formMessage.style.color = "green";
    formMessage.textContent = "Form submitted successfully!";
    document.getElementById("contactForm").reset(); 
  };

