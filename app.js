const profiles = [
  {
    name: "Noa",
    age: 28,
    city: "Seattle",
    bio: "Coffee nerd, bouldering regular, and always planning my next park picnic.",
    tags: ["Weeknight cooking", "Dog walks", "Studio Ghibli"],
    gradient: "linear-gradient(125deg, #6d28d9, #c4b5fd)"
  },
  {
    name: "Riley",
    age: 31,
    city: "Austin",
    bio: "Product designer by day, jazz bassist by night. Looking for playful banter.",
    tags: ["Live music", "Road trips", "Board games"],
    gradient: "linear-gradient(125deg, #db2777, #f9a8d4)"
  },
  {
    name: "Mina",
    age: 26,
    city: "Chicago",
    bio: "Amateur baker, museum member, and aspiring half-marathon finisher.",
    tags: ["Brunch", "Bookstores", "Trivia"],
    gradient: "linear-gradient(125deg, #0f766e, #5eead4)"
  },
  {
    name: "Jordan",
    age: 29,
    city: "Denver",
    bio: "Climber, photographer, and fan of deep conversations over tacos.",
    tags: ["Sunrise hikes", "Street food", "Film nights"],
    gradient: "linear-gradient(125deg, #ea580c, #fdba74)"
  }
];

const el = {
  name: document.getElementById("profileName"),
  meta: document.getElementById("profileMeta"),
  bio: document.getElementById("profileBio"),
  tags: document.getElementById("profileTags"),
  gradient: document.getElementById("profileGradient"),
  like: document.getElementById("likeBtn"),
  pass: document.getElementById("passBtn"),
  matchCount: document.getElementById("matchCount"),
  matchList: document.getElementById("matchList")
};

let current = 0;
const matches = [];

function renderProfile() {
  if (current >= profiles.length) {
    el.name.textContent = "No more profiles today";
    el.meta.textContent = "Come back tomorrow for new people.";
    el.bio.textContent = "You reached the end of your queue.";
    el.tags.innerHTML = "";
    el.gradient.style.background = "linear-gradient(125deg, #334155, #94a3b8)";
    el.like.disabled = true;
    el.pass.disabled = true;
    return;
  }

  const profile = profiles[current];
  el.name.textContent = profile.name;
  el.meta.textContent = `${profile.age} • ${profile.city}`;
  el.bio.textContent = profile.bio;
  el.gradient.style.background = profile.gradient;
  el.tags.innerHTML = profile.tags.map((tag) => `<li>${tag}</li>`).join("");
}

function renderMatches() {
  if (!matches.length) {
    el.matchCount.textContent = "No matches yet.";
    el.matchList.innerHTML = "";
    return;
  }

  el.matchCount.textContent = `${matches.length} match${matches.length > 1 ? "es" : ""} made today.`;
  el.matchList.innerHTML = matches
    .map((profile) => `<li><strong>${profile.name}</strong> from ${profile.city}</li>`)
    .join("");
}

function likeProfile() {
  if (current >= profiles.length) return;
  matches.unshift(profiles[current]);
  current += 1;
  renderProfile();
  renderMatches();
}

function passProfile() {
  if (current >= profiles.length) return;
  current += 1;
  renderProfile();
}

el.like.addEventListener("click", likeProfile);
el.pass.addEventListener("click", passProfile);

renderProfile();
renderMatches();
