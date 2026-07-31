const form = document.getElementById('inquiryForm');
const message = document.getElementById('formMessage');
const submitBtn = document.querySelector('button[type="submit"]');

if (form) {
  form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const inquiryMessage = form.elements.message.value.trim();

    if (!name || !email || !inquiryMessage) {
      message.textContent = 'Please enter your name, email, and message.';
      message.setAttribute('data-state', 'error');
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    message.textContent = 'Submitting your inquiry...';
    message.setAttribute('data-state', '');

    try {
      const formData = new FormData(form);
      formData.append('access_key', '37b29f3a-8c07-40a0-ae92-2942d14cf30c');
      
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        message.textContent = `Thank you, ${name}! Your inquiry has been received. We will contact you shortly.`;
        message.setAttribute('data-state', 'success');
        form.reset();
      } else {
        throw new Error(data.message || 'Failed to submit form.');
      }
    } catch (error) {
      message.textContent = error.message || 'There was an error sending your inquiry. Please try again.';
      message.setAttribute('data-state', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Inquiry';
    }
  });
}
