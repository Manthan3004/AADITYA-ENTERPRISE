// Mobile nav toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const form = document.getElementById("inquiryForm");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("inquirySubmit");

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    if (!data.name || !data.email || !data.message) {
      setFormMessage("Please fill in your name, email, and message.", "error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    setFormMessage("Submitting your inquiry...", "");

    try {
      const formData = new FormData(form);
      formData.append("access_key", "37b29f3a-8c07-40a0-ae92-2942d14cf30c");
      
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        setFormMessage(
          `Thank you, ${data.name}! Your inquiry has been received — our team will get back to you shortly.`,
          "success"
        );
        form.reset();
      } else {
        throw new Error(result.message || "Failed to submit form.");
      }
    } catch (err) {
      setFormMessage(
        err.message || "Could not send your inquiry. Please call us directly.",
        "error"
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Inquiry";
    }
  });
}

function setFormMessage(text, state) {
  formMessage.textContent = text;
  if (state) {
    formMessage.setAttribute("data-state", state);
  } else {
    formMessage.removeAttribute("data-state");
  }
}
