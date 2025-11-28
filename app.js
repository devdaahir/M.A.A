const notify = (message, type='info') => {
  const notification = document.getElementById('notification');
  if(!notification) return;
  notification.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <i class="fas fa-${ type === 'success' ? 'check' : type === 'error' ? 'exclamation-triangle' : 'info' }"></i>
      <span>${message}</span>
    </div>
  `;
  setTimeout(()=> notification.innerHTML = '', 4000);
};

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) {
      notify(data.message || 'Login failed', 'error');
      return;
    }
    notify('Login successful', 'success');
    localStorage.setItem('token', data.token);
    if (data.user.role === 'admin') window.location.href = '/admin.html';
    else window.location.href = '/teacher.html';
  } catch (err) {
    console.error(err);
    notify('Network error', 'error');
  }
});
