const profiles = [
  {
    name: "Noa",
    age: 28,
    city: "Seattle",
    distance: 9,
    sex: "woman",
    bio: "Coffee nerd, bouldering regular, and always planning my next park picnic.",
    tags: ["Weeknight cooking", "Dog walks", "Studio Ghibli"],
    imageUrl:
      "https://image.pollinations.ai/prompt/ai%20portrait%20beautiful%20young%20woman%20smiling%20soft%20lighting%20headshot?width=640&height=420&seed=11&nologo=true"
  },
  {
    name: "Riley",
    age: 31,
    city: "Austin",
    distance: 21,
    sex: "man",
    bio: "Product designer by day, jazz bassist by night. Looking for playful banter.",
    tags: ["Live music", "Road trips", "Board games"],
    imageUrl:
      "https://image.pollinations.ai/prompt/ai%20portrait%20handsome%20man%20editorial%20style%20golden%20hour?width=640&height=420&seed=22&nologo=true"
  },
  {
    name: "Mina",
    age: 26,
    city: "Chicago",
    distance: 15,
    sex: "woman",
    bio: "Amateur baker, museum member, and aspiring half-marathon finisher.",
    tags: ["Brunch", "Bookstores", "Trivia"],
    imageUrl:
      "https://image.pollinations.ai/prompt/ai%20portrait%20beautiful%20person%20natural%20light%20high%20detail?width=640&height=420&seed=33&nologo=true"
  },
  {
    name: "Jordan",
    age: 29,
    city: "Denver",
    distance: 33,
    sex: "non-binary",
    bio: "Climber, photographer, and fan of deep conversations over tacos.",
    tags: ["Sunrise hikes", "Street food", "Film nights"],
    imageUrl:
      "https://image.pollinations.ai/prompt/ai%20portrait%20androgynous%20fashion%20look%20cinematic%20background?width=640&height=420&seed=44&nologo=true"
  },
  {
    name: "Avery",
    age: 34,
    city: "Portland",
    distance: 47,
    sex: "man",
    bio: "Chef who loves bike rides and making Sunday dinners for friends.",
    tags: ["Cycling", "Food tours", "Farmers markets"],
    imageUrl:
      "https://image.pollinations.ai/prompt/ai%20portrait%20attractive%20man%20warm%20colors%20street%20style?width=640&height=420&seed=55&nologo=true"
  }
];

const el = {
  name: document.getElementById("profileName"),
  meta: document.getElementById("profileMeta"),
  bio: document.getElementById("profileBio"),
  tags: document.getElementById("profileTags"),
  image: document.getElementById("profileImage"),
  like: document.getElementById("likeBtn"),
  pass: document.getElementById("passBtn"),
  matchCount: document.getElementById("matchCount"),
  matchList: document.getElementById("matchList"),
  searchForm: document.getElementById("searchForm"),
  distanceFilter: document.getElementById("distanceFilter"),
  ageMinFilter: document.getElementById("ageMinFilter"),
  ageMaxFilter: document.getElementById("ageMaxFilter"),
  sexFilter: document.getElementById("sexFilter"),
  interestFilter: document.getElementById("interestFilter"),
  searchStatus: document.getElementById("searchStatus"),
  signupForm: document.getElementById("signupForm"),
  signupName: document.getElementById("signupName"),
  signupEmail: document.getElementById("signupEmail"),
  signupPassword: document.getElementById("signupPassword"),
  signupStatus: document.getElementById("signupStatus")
};

let filteredProfiles = [...profiles];
let current = 0;
const matches = [];

function uniqueInterests() {
  return [...new Set(profiles.flatMap((profile) => profile.tags))].sort((a, b) => a.localeCompare(b));
}

function hydrateInterestFilter() {
  const options = uniqueInterests()
    .map((interest) => `<option value="${interest}">${interest}</option>`)
    .join("");
  el.interestFilter.insertAdjacentHTML("beforeend", options);
}

function renderProfile() {
  if (current >= filteredProfiles.length) {
    el.name.textContent = "No more profiles for this search";
    el.meta.textContent = "Try broadening your filters.";
    el.bio.textContent = "You reached the end of your queue.";
    el.tags.innerHTML = "";
    el.image.src = "https://image.pollinations.ai/prompt/soft%20gradient%20background%20abstract?width=640&height=420&seed=99&nologo=true";
    el.image.alt = "Abstract placeholder image";
    el.like.disabled = true;
    el.pass.disabled = true;
    return;
  }

  const profile = filteredProfiles[current];
  el.name.textContent = profile.name;
  el.meta.textContent = `${profile.age} • ${profile.city} • ${profile.distance} miles away • ${profile.sex}`;
  el.bio.textContent = profile.bio;
  el.image.src = profile.imageUrl;
  el.image.alt = `AI-generated portrait of ${profile.name}`;
  el.tags.innerHTML = profile.tags.map((tag) => `<li>${tag}</li>`).join("");
  el.like.disabled = false;
  el.pass.disabled = false;
}

function renderMatches() {
  if (!matches.length) {
    el.matchCount.textContent = "No matches yet.";
    el.matchList.innerHTML = "";
    return;
  }

  el.matchCount.textContent = `${matches.length} match${matches.length > 1 ? "es" : ""} made today.`;
  el.matchList.innerHTML = matches
    .map(
      (profile) =>
        `<li><strong>${profile.name}</strong> • ${profile.age}, ${profile.sex} • ${profile.distance} miles • likes ${profile.tags.join(", ")}</li>`
    )
    .join("");
}

function likeProfile() {
  if (current >= filteredProfiles.length) return;
  matches.unshift(filteredProfiles[current]);
  current += 1;
  renderProfile();
  renderMatches();
}

function passProfile() {
  if (current >= filteredProfiles.length) return;
  current += 1;
  renderProfile();
}

function applySearch(event) {
  event.preventDefault();

  const maxDistance = Number(el.distanceFilter.value || 100);
  const ageMin = Number(el.ageMinFilter.value || 18);
  const ageMax = Number(el.ageMaxFilter.value || 99);
  const sex = el.sexFilter.value;
  const interest = el.interestFilter.value;

  if (ageMax < ageMin) {
    el.searchStatus.textContent = "Age max must be greater than or equal to age min.";
    return;
  }

  filteredProfiles = profiles.filter((profile) => {
    const withinDistance = profile.distance <= maxDistance;
    const withinAge = profile.age >= ageMin && profile.age <= ageMax;
    const sameSex = sex === "all" || profile.sex === sex;
    const hasInterest = interest === "all" || profile.tags.includes(interest);

    return withinDistance && withinAge && sameSex && hasInterest;
  });

  current = 0;
  el.searchStatus.textContent = `Showing ${filteredProfiles.length} profile${
    filteredProfiles.length === 1 ? "" : "s"
  } matching your search.`;
  renderProfile();
}

function handleSignUp(event) {
  event.preventDefault();

  const name = el.signupName.value.trim();
  const email = el.signupEmail.value.trim();
  const password = el.signupPassword.value;

  if (name.length < 2) {
    el.signupStatus.textContent = "Please enter a valid name (at least 2 characters).";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    el.signupStatus.textContent = "Please enter a valid email address.";
    return;
  }

  if (password.length < 8) {
    el.signupStatus.textContent = "Password must be at least 8 characters.";
    return;
  }

  const account = {
    name,
    email,
    createdAt: new Date().toISOString()
  };

  localStorage.setItem("datingSignup", JSON.stringify(account));
  el.signupStatus.textContent = `Welcome ${name}! Your account is ready.`;
  el.signupForm.reset();
}

function restoreSignup() {
  const saved = localStorage.getItem("datingSignup");
  if (!saved) return;

  try {
    const account = JSON.parse(saved);
    if (account?.name && account?.email) {
      el.signupStatus.textContent = `Signed in as ${account.name} (${account.email}).`;
    }
  } catch {
    localStorage.removeItem("datingSignup");
  }
}

el.like.addEventListener("click", likeProfile);
el.pass.addEventListener("click", passProfile);
el.searchForm.addEventListener("submit", applySearch);
el.signupForm.addEventListener("submit", handleSignUp);

hydrateInterestFilter();
restoreSignup();
renderProfile();
renderMatches();
