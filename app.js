const form = document.getElementById('loginForm');
const emailEl = document.getElementById('email');
const pwdEl = document.getElementById('password');
const togglePwd = document.getElementById('togglePwd');
const toast = document.getElementById('toast');
const submitBtn = document.getElementById('submitBtn');
const emailHint = document.getElementById('emailHint');

function showToast(msg) {
  toast.textContent = msg;
  toast.style.display = 'block';
  window.clearTimeout(showToast._t);
  showToast._t = window.setTimeout(() => {
    toast.style.display = 'none';
  }, 2600);
}

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

togglePwd.addEventListener('click', () => {
  const showing = pwdEl.type === 'text';
  pwdEl.type = showing ? 'password' : 'text';
  togglePwd.textContent = showing ? '显示' : '隐藏';
  togglePwd.setAttribute('aria-label', showing ? '显示密码' : '隐藏密码');
});

emailEl.addEventListener('input', () => {
  const v = emailEl.value.trim();
  emailHint.style.display = v && !isValidEmail(v) ? 'block' : 'none';
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = emailEl.value.trim();
  const password = pwdEl.value;

  if (!isValidEmail(email)) {
    emailHint.style.display = 'block';
    emailEl.focus();
    return;
  }

  if (password.length < 8) {
    showToast('密码至少 8 位');
    pwdEl.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = '登录中…';

  // Demo only: simulate an API call
  await new Promise((r) => setTimeout(r, 800));

  // Fake auth rule: password must equal "password123" for success
  if (password === 'password123') {
    showToast(`登录成功：${email}`);
  } else {
    showToast('登录失败：邮箱或密码错误');
  }

  submitBtn.disabled = false;
  submitBtn.textContent = '登录';
});
