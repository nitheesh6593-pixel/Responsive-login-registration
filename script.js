const $ = (selector) => document.querySelector(selector);

const authForm = $('#authForm');
const loginTab = $('#loginTab');
const signupTab = $('#signupTab');
const nameGroup = $('#nameGroup');
const termsRow = $('#termsRow');
const rememberRow = $('#rememberRow');
const forgotLink = $('#forgotLink');
const formTitle = $('#formTitle');
const formKicker = $('#formKicker');
const formSubtitle = $('#formSubtitle');
const submitButton = $('#submitButton');
const formMessage = $('#formMessage');
const passwordInput = $('#password');
let currentMode = 'login';

function setMode(mode) {
  currentMode = mode;
  const isSignup = mode === 'signup';
  loginTab.classList.toggle('active', !isSignup);
  signupTab.classList.toggle('active', isSignup);
  loginTab.setAttribute('aria-selected', String(!isSignup));
  signupTab.setAttribute('aria-selected', String(isSignup));
  nameGroup.classList.toggle('hidden', !isSignup);
  termsRow.classList.toggle('hidden', !isSignup);
  rememberRow.classList.toggle('hidden', isSignup);
  forgotLink.classList.toggle('hidden', isSignup);
  formKicker.textContent = isSignup ? 'GET STARTED' : 'WELCOME BACK';
  formTitle.textContent = isSignup ? 'Create your account' : 'Sign in to your space';
  formSubtitle.innerHTML = isSignup
    ? 'Already have an account? <button class="text-button" id="switchToLogin" type="button">Sign in</button>'
    : 'New around here? <button class="text-button" id="switchToSignup" type="button">Create an account</button>';
  submitButton.querySelector('span:first-child').textContent = isSignup ? 'Create account' : 'Sign in';
  passwordInput.autocomplete = isSignup ? 'new-password' : 'current-password';
  clearErrors();
  formMessage.textContent = '';
  $('#switchToSignup')?.addEventListener('click', () => setMode('signup'));
  $('#switchToLogin')?.addEventListener('click', () => setMode('login'));
}

function clearErrors() {
  ['nameError', 'emailError', 'passwordError', 'termsError'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  ['name', 'email', 'password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.removeAttribute('aria-invalid');
  });
}

function showError(field, message) {
  const error = document.getElementById(`${field}Error`);
  const input = document.getElementById(field);
  if (error) error.textContent = message;
  if (input) input.setAttribute('aria-invalid', 'true');
}

loginTab.addEventListener('click', () => setMode('login'));
signupTab.addEventListener('click', () => setMode('signup'));
$('#switchToSignup').addEventListener('click', () => setMode('signup'));

$('#togglePassword').addEventListener('click', () => {
  const visible = passwordInput.type === 'text';
  passwordInput.type = visible ? 'password' : 'text';
  $('#togglePassword').textContent = visible ? 'Show' : 'Hide';
  $('#togglePassword').setAttribute('aria-label', visible ? 'Show password' : 'Hide password');
});

authForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();
  formMessage.className = 'form-message';
  formMessage.textContent = '';

  const email = $('#email').value.trim();
  const password = passwordInput.value;
  const name = $('#name').value.trim();
  let valid = true;

  if (currentMode === 'signup' && name.length < 2) {
    showError('name', 'Please enter your name.'); valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('email', 'Enter a valid email address.'); valid = false;
  }
  if (password.length < (currentMode === 'signup' ? 8 : 1)) {
    showError('password', currentMode === 'signup' ? 'Use at least 8 characters.' : 'Please enter your password.'); valid = false;
  }
  if (currentMode === 'signup' && !$('#terms').checked) {
    $('#termsError').textContent = 'Please accept the terms to continue.'; valid = false;
  }
  if (!valid) {
    formMessage.classList.add('error');
    formMessage.textContent = 'Please check the highlighted fields.';
    return;
  }

  // Demo flow: validate locally, then open the dashboard.
  // Connect a secure authentication provider before using real accounts.
  const displayName = currentMode === 'signup' ? name : (email.split('@')[0] || 'there');
  try { sessionStorage.setItem('northstar-user', JSON.stringify({ name: displayName, email })); } catch (_) {}
  window.location.href = 'dashboard.html';
});

$('#forgotLink').addEventListener('click', () => {
  formMessage.className = 'form-message';
  formMessage.textContent = 'Password reset needs to be connected to your account service.';
});

$('#googleButton').addEventListener('click', () => {
  formMessage.className = 'form-message';
  formMessage.textContent = 'Google sign-in needs OAuth setup in your authentication provider.';
});

const themeToggle = $('#themeToggle');
const themeIcon = $('#themeIcon');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  try { localStorage.setItem('northstar-theme', theme); } catch (_) {}
}
let savedTheme = 'light';
try { savedTheme = localStorage.getItem('northstar-theme') || 'light'; } catch (_) {}
applyTheme(savedTheme);
themeToggle.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

const menuToggle = $('#menuToggle');
const navLinks = $('#navLinks');
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

$('#contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const email = $('#contactEmail').value.trim();
  const message = $('#contactMessage').value.trim();
  const status = $('#contactStatus');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    status.style.color = '#df626b';
    status.textContent = 'Please enter a valid email and a message.';
    return;
  }
  // Demo only: connect this form to an email service or backend to receive messages.
  status.style.color = '';
  status.textContent = 'Thanks! Connect a form service to receive this message.';
  event.target.reset();
});

$('#year').textContent = new Date().getFullYear();
