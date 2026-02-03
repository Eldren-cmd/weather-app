
   const apiKey = "1f26dbf693a3e015ec7a1cf5a72516f1";// Replace with your key



async function getWeather() {
  const city = document.getElementById("cityInput").value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},NG&appid=${apiKey}&units=metric`;

  try {
    weatherResult.innerHTML = `<div class="loader"></div>`;
    const response = await fetch(url);
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    
    const output = `
      <h2>${data.name}</h2>
      <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
      <p><strong>Weather:</strong> ${data.weather[0].description}</p>
      <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    `;

    document.getElementById("weatherResult").innerHTML = output;
  } catch (error) {
    document.getElementById("weatherResult").innerHTML = `<p>${error.message}</p>`;
  }
} 

// async function createPost() {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//     method: 'POST',
//     headers: {
//       'Content-type': 'application/json',
//     },
//     body: JSON.stringify({
//       title: 'Weather Log',
//       body: 'It was sunny in Lagos today.',
//       userId: 1
//     }),
//   });

//   const data = await response.json();
//   document.getElementById('jsonOutput').textContent = JSON.stringify(data, null, 2);
// }

// async function updatePost() {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
//     method: 'PUT',
//     headers: {
//       'Content-type': 'application/json',
//     },
//     body: JSON.stringify({
//       id: 1,
//       title: 'Updated Log',
//       body: 'Now cloudy in Abuja.',
//       userId: 1
//     }),
//   });

//   const data = await response.json();
//   document.getElementById('jsonOutput').textContent = JSON.stringify(data, null, 2);
// }

// async function deletePost() {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
//     method: 'DELETE'
//   });

//   if (response.status === 200) {
//     document.getElementById('jsonOutput').textContent = "Post deleted successfully.";
//   } else {
//     document.getElementById('jsonOutput').textContent = "Failed to delete post.";
//   }
// }
