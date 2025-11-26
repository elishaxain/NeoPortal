// script.js - login/register logic with validation (localStorage)
const usersKey = 'np_users';
let users = JSON.parse(localStorage.getItem(usersKey)) || [];

/* elements */
const btnLogin = document.getElementById('btnLogin');
const btnRegister = document.getElementById('btnRegister');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

/* toggle */
btnLogin.addEventListener('click', ()=> {
  btnLogin.classList.add('active'); btnRegister.classList.remove('active');
  loginForm.style.display = 'flex'; registerForm.style.display='none';
});
btnRegister.addEventListener('click', ()=> {
  btnRegister.classList.add('active'); btnLogin.classList.remove('active');
  registerForm.style.display = 'flex'; loginForm.style.display='none';
});

/* validation helpers */
function validEmail(email){
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  return re.test(String(email).toLowerCase());
}
function validPassword(p){
  const re = /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  return re.test(p);
}
function clearFieldError(el){
  const next = el.nextElementSibling;
  if(next && next.classList && next.classList.contains('field-error')) next.remove();
}
function setFieldError(el, msg){
  clearFieldError(el);
  const d = document.createElement('div');
  d.className='field-error';
  d.textContent = msg;
  el.insertAdjacentElement('afterend', d);
}

/* register */
registerForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('regName');
  const age = document.getElementById('regAge');
  const phone = document.getElementById('regPhone');
  const email = document.getElementById('regEmail');
  const gender = document.getElementById('regGender');
  const password = document.getElementById('regPassword');

  [name, age, phone, email, gender, password].forEach(clearFieldError);

  if(!name.value.trim()){ setFieldError(name, 'Name is required'); return; }
  const ageNum = Number(age.value);
  if(!age.value.trim() || isNaN(ageNum) || ageNum < 12 || ageNum > 60){ 
    setFieldError(age, 'Age must be between 12 and 60'); 
    return; 
  }
  if(!phone.value.trim()){ setFieldError(phone, 'Phone required'); return; }
  if(!validEmail(email.value.trim())){ setFieldError(email, 'Enter a valid email'); return; }
  if(!gender.value){ setFieldError(gender, 'Select gender'); return; }
  if(!validPassword(password.value)){
    setFieldError(password, 'Password must be ≥8 chars, include 1 UPPER and 1 special (!@#$%^&*)');
    return;
  }

  const eLower = email.value.trim().toLowerCase();
  if(users.some(u => u.email === eLower)){
    setFieldError(email, 'Email already registered');
    return;
  }

  const newUser = {
    name: name.value.trim(),
    age: age.value.trim(),
    phone: phone.value.trim(),
    email: eLower,
    gender: gender.value,
    password: password.value
  };
  users.push(newUser);
  localStorage.setItem(usersKey, JSON.stringify(users));
  alert('Registered. Please login with your credentials.');
  registerForm.reset();
  btnLogin.click();
});

/* login */
loginForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.getElementById('loginEmail');
  const password = document.getElementById('loginPassword');
  clearFieldError(email); clearFieldError(password);

  if(!validEmail(email.value.trim())){ setFieldError(email,'Enter a valid email'); return; }
  if(!password.value){ setFieldError(password,'Enter password'); return; }

  const found = users.find(u => u.email === email.value.trim().toLowerCase() && u.password === password.value);
  if(!found){
    setFieldError(password, 'Invalid email or password');
    return;
  }
  localStorage.setItem('np_current', JSON.stringify(found));
  localStorage.setItem(usersKey, JSON.stringify(users));
  window.location.href = 'dashboard.html';
});
