// dashboard.js
const usersKey = 'np_users';
let users = JSON.parse(localStorage.getItem(usersKey)) || [];
let current = JSON.parse(localStorage.getItem('np_current') || null);
if(!current){ location.href='index.html'; }

/* DOM elements */
const cardsGrid = document.getElementById('cardsGrid');
const btnAddUser = document.getElementById('btnAddUser');
const btnLogout = document.getElementById('btnLogout');

const modalAdd = document.getElementById('modalAdd');
const modalEdit = document.getElementById('modalEdit');
const modalDelete = document.getElementById('modalDelete');
const modalDetails = document.getElementById('modalDetails');

/* Add User inputs */
const a_name = document.getElementById('a_name');
const a_age = document.getElementById('a_age');
const a_phone = document.getElementById('a_phone');
const a_email = document.getElementById('a_email');
const a_gender = document.getElementById('a_gender');
const a_password = document.getElementById('a_password');
const addSave = document.getElementById('addSave');
const addCancel = document.getElementById('addCancel');

/* Edit modal */
const v_password = document.getElementById('v_password');
const v_check = document.getElementById('v_check');
const editRow = document.getElementById('editRow');
const verifyRow = document.getElementById('verifyRow');
const e_name = document.getElementById('e_name');
const e_age = document.getElementById('e_age');
const e_phone = document.getElementById('e_phone');
const e_email = document.getElementById('e_email');
const e_gender = document.getElementById('e_gender');
const e_password = document.getElementById('e_password');
const editSave = document.getElementById('editSave');
const editCancel = document.getElementById('editCancel');

/* Delete */
const delYes = document.getElementById('delYes');
const delNo = document.getElementById('delNo');

/* Details modal */
const detailsGrid = document.getElementById('detailsGrid');
const detailsClose = document.getElementById('detailsClose');
const detailsCloseBtn = document.getElementById('detailsCloseBtn');

let editIndex = null;
let deleteIndex = null;

/* helper functions */
function openModal(mod){ mod.style.display='flex'; }
function closeModal(mod){ mod.style.display='none'; }
function clearChildErrors(container){
  const errs = container.querySelectorAll('.field-error'); errs.forEach(e=>e.remove());
}
function setFieldError(el,msg){
  const next = el.nextElementSibling;
  if(next && next.classList && next.classList.contains('field-error')) next.remove();
  const d = document.createElement('div'); d.className='field-error'; d.textContent=msg;
  el.insertAdjacentElement('afterend', d);
}
function validEmail(email){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(String(email).toLowerCase()); }
function validPassword(p){ return /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(p); }
function escapeHtml(s){ if(!s) return ''; return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* render user cards */
function render(){
  cardsGrid.innerHTML='';
  users.forEach((u,i)=>{
    const card = document.createElement('div'); card.className='card';
    card.innerHTML=`
      <h3>${escapeHtml(u.name)}</h3>
      <p>Age: ${escapeHtml(u.age)}</p>
      <p>Email: ${escapeHtml(u.email)}</p>
      <p>Phone: ${escapeHtml(u.phone)}</p>
      <p>Gender: ${escapeHtml(u.gender)}</p>
      <div class="icon-circle icon-edit" title="Edit">✎</div>
      <div class="icon-circle icon-delete" title="Delete">✕</div>
    `;
    const editIcon = card.querySelector('.icon-edit');
    const delIcon = card.querySelector('.icon-delete');

    card.addEventListener('click', ev=>{
      if(ev.target===editIcon || ev.target===delIcon) return;
      showDetails(i);
    });

    editIcon.addEventListener('click', ev=>{
      ev.stopPropagation();
      editIndex=i;
      v_password.value=''; editRow.style.display='none'; verifyRow.style.display='flex';
      clearChildErrors(modalEdit.querySelector('.panel'));
      openModal(modalEdit);
    });

    delIcon.addEventListener('click', ev=>{
      ev.stopPropagation();
      deleteIndex=i; openModal(modalDelete);
    });

    cardsGrid.appendChild(card);
  });
}

/* Add user flow */
btnAddUser.addEventListener('click', ()=>{
  a_name.value=''; a_age.value=''; a_phone.value=''; a_email.value=''; a_gender.value=''; a_password.value='';
  clearChildErrors(modalAdd.querySelector('.panel'));
  openModal(modalAdd);
});
addCancel.addEventListener('click', ()=> closeModal(modalAdd));
addSave.addEventListener('click', e=>{
  e.preventDefault();
  clearChildErrors(modalAdd.querySelector('.panel'));

  if(!a_name.value.trim()){ setFieldError(a_name,'Name required'); return; }
  const ageNum = Number(a_age.value);
  if(!a_age.value.trim() || isNaN(ageNum) || ageNum<12 || ageNum>60){ setFieldError(a_age,'Age must be between 12 and 60'); return; }
  if(!a_phone.value.trim()){ setFieldError(a_phone,'Phone required'); return; }
  if(!validEmail(a_email.value.trim())){ setFieldError(a_email,'Enter valid email'); return; }
  if(!a_gender.value){ setFieldError(a_gender,'Select gender'); return; }
  if(!validPassword(a_password.value)){ setFieldError(a_password,'Password must be ≥8 chars, include 1 UPPER and 1 special char'); return; }

  const emailLower = a_email.value.trim().toLowerCase();
  if(users.some(u=>u.email===emailLower)){ setFieldError(a_email,'Email already in use'); return; }

  const newUser = {
    name: a_name.value.trim(),
    age: a_age.value.trim(),
    phone: a_phone.value.trim(),
    email: emailLower,
    gender: a_gender.value,
    password: a_password.value
  };
  users.push(newUser);
  localStorage.setItem(usersKey, JSON.stringify(users));
  closeModal(modalAdd); render();
});

/* Edit verify */
v_check.addEventListener('click', e=>{
  e.preventDefault(); clearChildErrors(modalEdit.querySelector('.panel'));
  if(editIndex===null) return;
  const pass = v_password.value || '';
  if(pass===users[editIndex].password){
    verifyRow.style.display='none';
    editRow.style.display='block';
    e_name.value=users[editIndex].name;
    e_age.value=users[editIndex].age;
    e_phone.value=users[editIndex].phone;
    e_email.value=users[editIndex].email;
    e_gender.value=users[editIndex].gender||'';
    e_password.value=users[editIndex].password||'';
  } else setFieldError(v_password,'Incorrect password');
});

/* Save edits */
editSave.addEventListener('click', e=>{
  e.preventDefault(); clearChildErrors(modalEdit.querySelector('.panel'));
  if(editIndex===null) return;

  if(!e_name.value.trim()){ setFieldError(e_name,'Name required'); return; }
  const ageNum = Number(e_age.value);
  if(!e_age.value.trim() || isNaN(ageNum) || ageNum<12 || ageNum>60){ setFieldError(e_age,'Age must be between 12 and 60'); return; }
  if(!e_phone.value.trim()){ setFieldError(e_phone,'Phone required'); return; }
  if(!validEmail(e_email.value.trim())){ setFieldError(e_email,'Enter valid email'); return; }
  if(!e_gender.value){ setFieldError(e_gender,'Select gender'); return; }
  if(!validPassword(e_password.value)){ setFieldError(e_password,'Password must be ≥8 chars, include 1 UPPER and 1 special char'); return; }

  const emL = e_email.value.trim().toLowerCase();
  if(users.some((u,idx)=> u.email===emL && idx!==editIndex)){ setFieldError(e_email,'Email already used'); return; }

  users[editIndex] = {
    name:e_name.value.trim(),
    age:e_age.value.trim(),
    phone:e_phone.value.trim(),
    email:emL,
    gender:e_gender.value,
    password:e_password.value
  };
  localStorage.setItem(usersKey, JSON.stringify(users));
  closeModal(modalEdit); render();
});
editCancel.addEventListener('click', ()=> closeModal(modalEdit));

/* delete */
delYes.addEventListener('click', ()=>{
  if(deleteIndex!==null){ users.splice(deleteIndex,1); localStorage.setItem(usersKey, JSON.stringify(users)); closeModal(modalDelete); render(); }
});
delNo.addEventListener('click', ()=> closeModal(modalDelete));

/* logout */
btnLogout.addEventListener('click', ()=>{
  localStorage.removeItem('np_current'); location.href='index.html';
});

/* details modal */
function showDetails(i){
  const u = users[i]; detailsGrid.innerHTML='';
  const rows = [
    ['Full name', u.name],
    ['Email', u.email],
    ['Age', u.age],
    ['Phone', u.phone],
    ['Gender', u.gender]
  ];
  rows.forEach(r=>{
    const div = document.createElement('div'); div.className='row';
    div.innerHTML=`<strong style="width:110px;">${escapeHtml(r[0])}</strong><div style="flex:1;color:var(--muted)">${escapeHtml(r[1]||'—')}</div>`;
    detailsGrid.appendChild(div);
  });
  openModal(modalDetails);
}
detailsClose.addEventListener('click', ()=> closeModal(modalDetails));
detailsCloseBtn.addEventListener('click', ()=> closeModal(modalDetails));

/* close on overlay click */
document.querySelectorAll('.modal').forEach(mod=>{
  mod.addEventListener('click', e=>{
    if(e.target===mod) closeModal(mod);
  });
});

/* initial render */
render();
