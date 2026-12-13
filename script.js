const scriptURL = 'https://script.google.com/macros/s/AKfycbyi38u66gWMOMviPoGGUiDTFmiQIkdIzzPuPxfp1192aTjeY_oSuurZXT8ivgWsJf-7/exec';
const form = document.getElementById('catalogueForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Submitting...';

  const fileInput = document.getElementById('doc');
  const file = fileInput.files[0];

  const payload = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    title: form.title.value,
    desc: form.desc.value
  };

  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      payload.fileData = reader.result.split(',')[1];
      payload.fileName = file.name;
      payload.mimeType = file.type;
      sendData(payload, submitBtn);
    };
    reader.readAsDataURL(file);
  } else {
    sendData(payload, submitBtn);
  }
});

function sendData(payload, submitBtn) {
  fetch(scriptURL, {
    method: 'POST',
    body: JSON.stringify(payload)
  })
  .then(response => response.json())
  .then(data => {
    alert('Catalogue submitted successfully!');
    form.reset();
  })
  .catch(error => {
    console.error('Error:', error);
    alert('Submission failed. Check console for details.');
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Submit';
  });
}