const candidates = [
  {
    name: "Jana",
    age: 44,
    city: "Praha",
    interests: ["kultura", "cestování"],
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Petr",
    age: 48,
    city: "Brno",
    interests: ["sport", "gastronomie"],
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Monika",
    age: 50,
    city: "Ostrava",
    interests: ["cestování", "kultura"],
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "David",
    age: 42,
    city: "Plzeň",
    interests: ["sport", "kultura"],
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80"
  },
  {
    name: "Lucie",
    age: 46,
    city: "Praha",
    interests: ["gastronomie", "cestování"],
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80"
  }
];

const matchForm = document.getElementById("matchForm");
const matchInfo = document.getElementById("matchInfo");
const profilesGrid = document.getElementById("profilesGrid");

function renderProfiles() {
  profilesGrid.innerHTML = "";

  candidates.forEach((person) => {
    const card = document.createElement("article");
    card.className = "profile-card";
    card.innerHTML = `
      <img src="${person.image}" alt="Profil ${person.name}" loading="lazy" />
      <div class="profile-card__body">
        <h3>${person.name}, ${person.age}</h3>
        <p class="profile-card__city">${person.city}</p>
        <p>Zájmy: ${person.interests.join(", ")}</p>
      </div>
    `;
    profilesGrid.append(card);
  });
}

function getSelectedInterests() {
  return Array.from(document.querySelectorAll('input[name="interest"]:checked')).map(
    (input) => input.value
  );
}

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function hasCommonInterest(personInterests, selectedInterests) {
  return selectedInterests.some((item) => personInterests.includes(item));
}

function handleMatch(event) {
  event.preventDefault();

  const name = document.getElementById("nameInput").value.trim();
  const age = Number(document.getElementById("ageInput").value);
  const city = document.getElementById("cityInput").value;
  const interests = getSelectedInterests();

  if (!name || !city || age < 40 || age > 50) {
    matchInfo.textContent = "Prosím vyplňte jméno, oblast a věk 40–50 let.";
    matchInfo.style.color = "#a12020";
    return;
  }

  if (interests.length === 0) {
    matchInfo.textContent = "Vyberte alespoň jeden zájem.";
    matchInfo.style.color = "#a12020";
    return;
  }

  const pool = candidates.filter(
    (person) => person.city === city && hasCommonInterest(person.interests, interests)
  );

  if (pool.length === 0) {
    matchInfo.textContent =
      "V této oblasti teď nemáme vhodnou shodu. Zkuste jinou oblast nebo zájem.";
    matchInfo.style.color = "#a12020";
    return;
  }

  const match = getRandomItem(pool);
  matchInfo.textContent = `${name}, vaše shoda je ${match.name} (${match.age}, ${match.city}). První týden máte zdarma.`;
  matchInfo.style.color = "#1f7a32";
}

matchForm.addEventListener("submit", handleMatch);
renderProfiles();
