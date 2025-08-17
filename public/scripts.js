/* JavaScript */
document.addEventListener('DOMContentLoaded', function() {
  console.log('Application loaded');

  // Function to handle errors
  function handleError(error) {
    console.error('Error:', error);
    alert('An error occurred, please try again later.');
  }

  // Example API call
  fetch('/api/projects')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(handleError);

  // Secure storage example
  function setSecureData(key, value) {
    localStorage.setItem(key, btoa(value));
  }

  function getSecureData(key) {
    const data = localStorage.getItem(key);
    return data ? atob(data) : null;
  }

  // Example of usage
  setSecureData('userToken', 'exampleToken');
  console.log(getSecureData('userToken'));
});