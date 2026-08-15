 function updateDateTime() {
        const now = new Date();
        const currentDateTime = now.toLocaleString();
        
        document.querySelector('#dateTime').textContent = currentDateTime;
      }
      updateDateTime();
      setInterval(updateDateTime, 1000);
  const form = document.getElementById("contactForm");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const inputs = form.querySelectorAll("input, textarea");
      inputs.forEach((input) => {
      input.classList.remove("is-invalid");
      });

      const name = document.getElementById("inputName").value.trim();
      const email = document.getElementById("inputEmail").value.trim();
      const phone = document.getElementById("inputPhoneNumber").value.trim();
      const address = document.getElementById("inputAddress").value.trim();
      const message = document.getElementById("inputMessage").value.trim();

      let isValid = true;
      if (!/^[A-Za-z\s]+$/.test(name) || name === "") {
      isValid = false;
      document.getElementById("inputName").classList.add("is-invalid");
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            email === ""
        ) {
            isValid = false;
            document.getElementById("inputEmail").classList.add("is-invalid");
          }
          if (!/^\d{11}$/.test(phone)) {
               isValid = false;
              document.getElementById("inputPhoneNumber").classList.add("is-invalid");
              }
          if (address === "") {
              isValid = false;
              document.getElementById("inputAddress").classList.add("is-invalid");
              }
          if (message === "") {
              isValid = false;
              document.getElementById("inputMessage").classList.add("is-invalid");
              }
          if (isValid) {
              alert("Form submitted successfully!");
              form.reset();
              }
      });
