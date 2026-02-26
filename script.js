const profiles = [
  {
    id: 1,
    name: "Tereza",
    age: 27,
    city: "Praha",
    bio: "Miluju běh, brunch a víkendové výlety.",
    tags: ["sport", "cestování", "kafe"],
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Marek",
    age: 31,
    city: "Brno",
    bio: "Programátor, deskovky a domácí pizza master.",
    tags: ["IT", "deskovky", "jídlo"],
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Lenka",
    age: 24,
    city: "Ostrava",
    bio: "Fotím koncerty a hledám parťáka na festivaly.",
    tags: ["hudba", "foto", "festivaly"],
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "David",
    age: 29,
    city: "Praha",
    bio: "Rád vařím a učím se španělsky.",
    tags: ["vaření", "jazyky", "film"],
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80"
  }
];

const cityFilter = document.getElementById("cityFilter");
const ageFilter = document.getElementById("ageFilter");
const ageValue = document.getElementById("ageValue");
const resetBtn = document.getElementById("resetBtn");
const randomProfileBtn = document.getElementById("randomProfileBtn");

const profileImage = document.getElementById("profileImage");
const profileName = document.getElementById("profileName");
const profileMeta = document.getElementById("profileMeta");
const profileBio = document.getElementById("profileBio");
const profileTags = document.getElementById("profileTags");

const likeBtn = document.getElementById("likeBtn");
const skipBtn = document.getElementById("skipBtn");
const likesCount = document.getElementById("likesCount");
const matchesCount = document.getElementById("matchesCount");
const statusMessage = document.getElementById("statusMessage");

let filteredProfiles = [...profiles];
let currentIndex = 0;
let likes = 0;
let matches = 0;

function initCities() {
  const cities = [...new Set(profiles.map((p) => p.city))];
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    cityFilter.appendChild(option);
  });
}

function applyFilters() {
  const selectedCity = cityFilter.value;
  const maxAge = Number(ageFilter.value);

  filteredProfiles = profiles.filter((profile) => {
    const cityMatch = selectedCity ? profile.city === selectedCity : true;
    const ageMatch = profile.age <= maxAge;
    return cityMatch && ageMatch;
  });

  currentIndex = 0;
  renderProfile();
}

function renderProfile() {
  if (!filteredProfiles.length) {
    profileImage.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80";
    profileName.textContent = "Žádný profil";
    profileMeta.textContent = "Zkus změnit filtr.";
    profileBio.textContent = "Pro aktuální kombinaci filtrů nemáme žádné kandidáty.";
    profileTags.innerHTML = "";
    statusMessage.textContent = "Filtry nevrátily žádné výsledky.";
    return;
  }

  if (currentIndex >= filteredProfiles.length) {
    currentIndex = 0;
  }

  const profile = filteredProfiles[currentIndex];
  profileImage.src = profile.image;
  profileName.textContent = profile.name;
  profileMeta.textContent = `${profile.age} let • ${profile.city}`;
  profileBio.textContent = profile.bio;
  profileTags.innerHTML = profile.tags.map((tag) => `<span>#${tag}</span>`).join("");
  statusMessage.textContent = "Vyber profil a dej like.";
}

function nextProfile() {
  if (!filteredProfiles.length) return;
  currentIndex += 1;
  renderProfile();
}

function handleLike() {
  if (!filteredProfiles.length) return;

  likes += 1;
  likesCount.textContent = likes;

  const isMatch = Math.random() > 0.55;
  if (isMatch) {
    matches += 1;
    matchesCount.textContent = matches;
    statusMessage.textContent = `🎉 Match! ${filteredProfiles[currentIndex].name} ti napsal/a.`;
  } else {
    statusMessage.textContent = "Like uložen, čekáme na odpověď.";
  }

  nextProfile();
}

function randomizeProfile() {
  if (!filteredProfiles.length) return;
  currentIndex = Math.floor(Math.random() * filteredProfiles.length);
  renderProfile();
}

cityFilter.addEventListener("change", applyFilters);
ageFilter.addEventListener("input", () => {
  ageValue.textContent = ageFilter.value;
  applyFilters();
});

resetBtn.addEventListener("click", () => {
  cityFilter.value = "";
  ageFilter.value = 45;
  ageValue.textContent = "45";
  applyFilters();
});

likeBtn.addEventListener("click", handleLike);
skipBtn.addEventListener("click", nextProfile);
randomProfileBtn.addEventListener("click", randomizeProfile);

initCities();
renderProfile();
