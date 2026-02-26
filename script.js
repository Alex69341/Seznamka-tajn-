const STORAGE_KEYS = {
  users: "seznamka_users",
  session: "seznamka_session"
};

const demoProfiles = [
  { id: "p1", name: "Tereza", age: 27, city: "Praha", bio: "Běh, brunch a víkendové výlety.", tags: ["sport", "cestování"], image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80" },
  { id: "p2", name: "Marek", age: 31, city: "Brno", bio: "Programátor, deskovky a domácí pizza.", tags: ["IT", "deskovky"], image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80" },
  { id: "p3", name: "Lenka", age: 24, city: "Ostrava", bio: "Fotím koncerty a jezdím na festivaly.", tags: ["hudba", "foto"], image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80" },
  { id: "p4", name: "David", age: 29, city: "Plzeň", bio: "Vaření, film a španělština.", tags: ["vaření", "film"], image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80" }
];

const el = {
  authSection: document.getElementById("authSection"),
  appSection: document.getElementById("appSection"),
  sessionInfo: document.getElementById("sessionInfo"),
  welcomeText: document.getElementById("welcomeText"),
  logoutBtn: document.getElementById("logoutBtn"),
  loginForm: document.getElementById("loginForm"),
  registerForm: document.getElementById("registerForm"),
  bioForm: document.getElementById("bioForm"),
  loginEmail: document.getElementById("loginEmail"),
  loginPassword: document.getElementById("loginPassword"),
  registerName: document.getElementById("registerName"),
  registerEmail: document.getElementById("registerEmail"),
  registerPassword: document.getElementById("registerPassword"),
  registerCity: document.getElementById("registerCity"),
  registerAge: document.getElementById("registerAge"),
  myBio: document.getElementById("myBio"),
  cityFilter: document.getElementById("cityFilter"),
  ageFilter: document.getElementById("ageFilter"),
  ageValue: document.getElementById("ageValue"),
  resetFilterBtn: document.getElementById("resetFilterBtn"),
  profileImage: document.getElementById("profileImage"),
  profileName: document.getElementById("profileName"),
  profileMeta: document.getElementById("profileMeta"),
  profileBio: document.getElementById("profileBio"),
  profileTags: document.getElementById("profileTags"),
  skipBtn: document.getElementById("skipBtn"),
  likeBtn: document.getElementById("likeBtn"),
  likesCount: document.getElementById("likesCount"),
  matchesCount: document.getElementById("matchesCount"),
  statusMessage: document.getElementById("statusMessage"),
  toast: document.getElementById("toast")
};

let currentUser = null;
let filteredProfiles = [...demoProfiles];
let profileIndex = 0;

function readUsers() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.users) || "[]");
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function hashPassword(password) {
  return btoa(password);
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.remove("hidden");
  setTimeout(() => el.toast.classList.add("hidden"), 1800);
}

function setSession(email) {
  localStorage.setItem(STORAGE_KEYS.session, email);
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
}

function getSessionEmail() {
  return localStorage.getItem(STORAGE_KEYS.session);
}

function getUserByEmail(email) {
  return readUsers().find((u) => u.email === email) || null;
}

function renderAuthState() {
  const loggedIn = Boolean(currentUser);
  el.authSection.classList.toggle("hidden", loggedIn);
  el.appSection.classList.toggle("hidden", !loggedIn);
  el.sessionInfo.classList.toggle("hidden", !loggedIn);

  if (loggedIn) {
    el.welcomeText.textContent = `Přihlášen: ${currentUser.name}`;
    el.myBio.value = currentUser.bio || "";
    el.likesCount.textContent = String(currentUser.likes || 0);
    el.matchesCount.textContent = String(currentUser.matches || 0);
    hydrateFilters();
    applyFilters();
  }
}

function hydrateFilters() {
  const cities = [...new Set(demoProfiles.map((p) => p.city))];
  el.cityFilter.innerHTML = '<option value="">Všechna města</option>';
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    el.cityFilter.appendChild(option);
  });
}

function applyFilters() {
  const city = el.cityFilter.value;
  const maxAge = Number(el.ageFilter.value);

  filteredProfiles = demoProfiles.filter((profile) => {
    const cityMatch = city ? profile.city === city : true;
    return cityMatch && profile.age <= maxAge;
  });

  profileIndex = 0;
  renderProfile();
}

function renderProfile() {
  if (!filteredProfiles.length) {
    el.profileImage.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80";
    el.profileName.textContent = "Žádný profil";
    el.profileMeta.textContent = "Změň filtr";
    el.profileBio.textContent = "Pro zvolenou kombinaci filtrů nemáme kandidáty.";
    el.profileTags.innerHTML = "";
    return;
  }

  if (profileIndex >= filteredProfiles.length) profileIndex = 0;
  const p = filteredProfiles[profileIndex];
  el.profileImage.src = p.image;
  el.profileName.textContent = p.name;
  el.profileMeta.textContent = `${p.age} let • ${p.city}`;
  el.profileBio.textContent = p.bio;
  el.profileTags.innerHTML = p.tags.map((tag) => `<span>#${tag}</span>`).join("");
}

function persistCurrentUser() {
  const users = readUsers();
  const index = users.findIndex((u) => u.email === currentUser.email);
  if (index !== -1) {
    users[index] = currentUser;
    saveUsers(users);
  }
}

function handleRegister(event) {
  event.preventDefault();
  const users = readUsers();

  const user = {
    name: el.registerName.value.trim(),
    email: el.registerEmail.value.trim().toLowerCase(),
    passwordHash: hashPassword(el.registerPassword.value),
    city: el.registerCity.value.trim(),
    age: Number(el.registerAge.value),
    bio: "",
    likes: 0,
    matches: 0
  };

  if (users.some((u) => u.email === user.email)) {
    showToast("Email už existuje.");
    return;
  }

  users.push(user);
  saveUsers(users);
  showToast("Registrace hotová. Teď se přihlas.");
  el.registerForm.reset();
}

function handleLogin(event) {
  event.preventDefault();
  const email = el.loginEmail.value.trim().toLowerCase();
  const passwordHash = hashPassword(el.loginPassword.value);
  const user = getUserByEmail(email);

  if (!user || user.passwordHash !== passwordHash) {
    showToast("Špatný email nebo heslo.");
    return;
  }

  currentUser = user;
  setSession(user.email);
  renderAuthState();
  showToast("Přihlášení proběhlo.");
  el.loginForm.reset();
}

function handleLogout() {
  currentUser = null;
  clearSession();
  renderAuthState();
  showToast("Odhlášeno.");
}

function handleLike() {
  if (!currentUser || !filteredProfiles.length) return;
  currentUser.likes += 1;

  const isMatch = Math.random() > 0.6;
  if (isMatch) {
    currentUser.matches += 1;
    el.statusMessage.textContent = `🎉 Máš match s ${filteredProfiles[profileIndex].name}!`;
  } else {
    el.statusMessage.textContent = "Like uložen.";
  }

  el.likesCount.textContent = String(currentUser.likes);
  el.matchesCount.textContent = String(currentUser.matches);
  persistCurrentUser();

  profileIndex += 1;
  renderProfile();
}

function handleSaveBio(event) {
  event.preventDefault();
  if (!currentUser) return;
  currentUser.bio = el.myBio.value.trim();
  persistCurrentUser();
  showToast("Bio uložené.");
}

function restoreSession() {
  const email = getSessionEmail();
  if (!email) return;
  const user = getUserByEmail(email);
  if (!user) {
    clearSession();
    return;
  }
  currentUser = user;
}

el.registerForm.addEventListener("submit", handleRegister);
el.loginForm.addEventListener("submit", handleLogin);
el.logoutBtn.addEventListener("click", handleLogout);
el.likeBtn.addEventListener("click", handleLike);
el.skipBtn.addEventListener("click", () => {
  profileIndex += 1;
  renderProfile();
});
el.bioForm.addEventListener("submit", handleSaveBio);

el.ageFilter.addEventListener("input", () => {
  el.ageValue.textContent = el.ageFilter.value;
  applyFilters();
});

el.cityFilter.addEventListener("change", applyFilters);
el.resetFilterBtn.addEventListener("click", () => {
  el.cityFilter.value = "";
  el.ageFilter.value = 50;
  el.ageValue.textContent = "50";
  applyFilters();
});

restoreSession();
renderAuthState();
