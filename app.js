document.addEventListener("DOMContentLoaded", () => {
  const submitBtn = document.getElementById("submit");
  const result = document.getElementById("result");

  submitBtn.addEventListener("click", () => {
    const userName = document.getElementById("UserName").value.trim();

    if (userName === "") {
      result.innerHTML = `<p id="error">Please enter a username!</p>`;
      return;
    }

    fetch(`https://api.github.com/users/${userName}`)
      .then(response => {
        if (!response.ok) {
          throw new Error("User not found");
        }
        return response.json();
      })
      .then(data => {
        result.innerHTML = `
          <div class="user-card">
            <img src="${data.avatar_url}" alt="${data.login}">
            <h2>${data.name || "No name available"}</h2>
            <p><b>Username:</b> ${data.login}</p>
            <p><b>Followers:</b> ${data.followers}</p>
            <p><b>Following:</b> ${data.following}</p>
            <p><b>Public Repos:</b> ${data.public_repos}</p>
            <a href="${data.html_url}" target="_blank">View Profile<a>
          </div>
        `;
      })
      .catch(() => {
        result.innerHTML = `<p id="error">User not found!</p>`;
      });
  });
});
