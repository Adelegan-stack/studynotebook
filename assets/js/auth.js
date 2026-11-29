document.addEventListener('DOMContentLoaded', async () => {
  const userSelect = document.getElementById('userSelect');
  const loginForm = document.getElementById('loginForm');

  // Register Service Worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(console.error);
  }

  // Fetch users to populate dropdown
  try {
    const res = await fetch('data/users.json');
    const users = await res.json();
    
    users.forEach(user => {
      const option = document.createElement('option');
      option.value = user.id;
      option.textContent = `${user.name} (${user.program})`;
      userSelect.appendChild(option);
    });
  } catch (err) {
    console.error("Error loading users:", err);
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userId = userSelect.value;
    const password = document.getElementById('password').value;

    try {
      const res = await fetch('data/users.json');
      const users = await res.json();
      const user = users.find(u => u.id === userId && u.password === password);

      if (user) {
        localStorage.setItem('quizUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
      } else {
        document.getElementById('errorMsg').style.display = 'block';
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  });
});