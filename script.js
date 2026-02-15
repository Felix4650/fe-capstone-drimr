const btn = document.getElementById("searchBtn");
const input = document.getElementById("searchInput");
const result = document.getElementById("result");

function searchUser() {
  const value = input.value.trim();

  if (!value) {
    alert("Please enter a GitHub username");

    return;
  }

  // Reset previous result
  result.innerHTML = "Loading...";

  fetch(`https://api.github.com/users/${value}`)
    .then(res => {
      // Check if API returned 403 rate limit
      if (!res.ok) {
        throw new Error("Something went wrong. We are working on it!");
      }
      return res.json();
    })
    .then(data => {
      if (data.message === "Not Found") {
        result.innerHTML = `
          <div style="margin-top:20px;">
            <img src="https://cdn-icons-png.flaticon.com/512/6134/6134065.png" width="100">
            <p style="margin-top:10px; color:#555;">User not found</p>
          </div>
        `;
      } else {
        result.innerHTML = `
          <h3>${data.name || data.login}</h3>
          <img src="${data.avatar_url}" width="100">
          <p>Followers: ${data.followers}</p>
        `;
      }
    })
    .catch(err => {
      // message for errors including rate limit
      result.innerHTML = `
        <div style="margin-top:20px;">
          <img src="https://cdn-icons-png.flaticon.com/512/565/565547.png" width="100">
          <p style="margin-top:10px; color:#555;">${err.message}</p>
        </div>
      `;
    });
}

// Click event
btn.addEventListener("click", searchUser);

// Enter key event
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    searchUser();
  }
});

