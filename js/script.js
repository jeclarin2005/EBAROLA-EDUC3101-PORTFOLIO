/* ===== EDIT YOUR CONTENT HERE ===== */
// Leave a text field empty ("") to show a "to be added" note.
// Photos: just save files with the names below into the matching images/ folder.

const artifacts = [
  {
    title: "Artifact 1: Assessment of Learning 2",
    folder: "assessment-artifacts",
    photos: ["1.jpg"],
    description:
      "This rubric presents the expected performance standards for the Montessori Three-Part Cards activity. It focuses on five criteria: animal identification, picture and word matching, CVC word recognition, pronunciation, and independent performance. It also provides spaces to document the learner's strengths and areas for improvement.",
    reflection:
      "Creating this rubric helped me realize that assessment should recognize both a learner's strengths and areas that need improvement. I learned that giving constructive feedback is important because it helps learners understand their progress and what they can work on next. As a future Special Needs Education teacher, I want to focus not only on what learners cannot do yet but also on what they are already capable of achieving.",
  },
  {
    title: "Artifact 2: Assessment of Learning 2",
    folder: "assessment-artifacts",
    photos: ["2.jpg"],
    description:
      "This rubric evaluates the learner's overall performance in identifying, matching, and reading CVC animal names using Montessori Three-Part Cards. It uses four performance levels: Exemplary, Proficient, Developing, and Beginning, with one overall rating based on the learner's performance.",
    reflection:
      "Through this activity, I learned that a holistic rubric allows teachers to evaluate a learner's performance as a whole. It helped me understand the importance of having clear descriptions for each performance level to make assessment more consistent. I realized that this approach can be useful when I want to understand a learner's general progress in completing an activity.",
  },
  {
    title: "Artifact 3: Assessment of Learning 2",
    folder: "assessment-artifacts",
    photos: ["3.jpg"],
    description:
      "This rubric assesses the learner's performance using five separate criteria: animal identification, picture and word matching, CVC word recognition, pronunciation, and independent performance. Each criterion is rated from 1 to 4, with a maximum total score of 20 points.",
    reflection:
      "Creating this rubric helped me understand how assessing individual skills can give teachers a clearer picture of a learner's abilities. I realized that a child may perform well in one area but still need support in another. As a future Special Needs Education teacher, I can use this approach to identify specific learning needs and provide appropriate support for each learner.",
  },
];

const projects = [
  {
    title: "Bloom SPED School – My Future School-Making Project",
    folder: "bloom-sped-school",
    special: true,
    video: "main.mp4",
    photos: ["2.jpg", "3.jpg"],
    description:
      "Among the projects I have completed, Bloom SPED School is one of the most meaningful to me because it allowed me to imagine something beyond a classroom activity or an ordinary school requirement. It gave me the opportunity to think about the kind of school I would want children to experience, especially those with different learning needs and abilities.<br><br>This project reminds me that I am not just studying to become a teacher. I am also slowly building the knowledge, experiences, and dreams that I hope to bring into my own future school. Bloom SPED School is a reminder of the kind of future I want to work hard for.",
  },
  {
    title: "Montessori Math Material – Velcro Dot Game: Static Addition",
    folder: "velcro-dot-game",
    photos: ["material.jpg", "demo.jpeg"],
    description:
      "This is one of the outputs I remember because I did not only prepare the material but also had the opportunity to demonstrate it in school. As someone who wants to teach young children, I understand that mathematics can sometimes be challenging when concepts are introduced through numbers and symbols alone. Through Montessori materials, children are given the opportunity to explore and understand mathematical ideas in a more concrete way.<br><br>This experience reminded me that teaching does not always require complicated materials. Sometimes, the simplest activities can create meaningful learning experiences when they are prepared with care and purpose.",
  },
  {
    title: "Montessori Cosmic Education – Willemstad, Curaçao",
    folder: "cosmic-willemstad",
    photos: ["1.jpeg", "2.jpeg"],
    description:
      "Our Cosmic Education project is one of the experiences that allowed me to explore my creativity as a future Montessori teacher. Instead of simply discussing information about Willemstad, Curaçao, I especially enjoyed the process of preparing the learning materials because it challenged me to think beyond the usual classroom activities. I learned that children can discover different topics through hands-on experiences, such as building, matching, arranging, and exploring materials on their own.<br><br>Looking back, this project reminded me that teaching can be both creative and meaningful. It encouraged me to become more resourceful and to think of different ways to make learning enjoyable for children.",
  },
  {
    title: "Banghay Aralin 2 – Mga Katulong sa Komunidad",
    folder: "banghay-aralin",
    photos: ["1.jpeg", "2.PNG", "3.PNG", "4.PNG", "5.PNG", "6.PNG", "7.PNG"],
    description:
      "Preparing this Banghay Aralin 2 helped me understand that creating a lesson plan involves more than choosing a topic and preparing activities. I had to think about what I wanted the learners to understand, how I would introduce the lesson, and what activities could help them participate and apply what they learned.<br><br>I chose this output because lesson planning is one of the skills I know I will continue using throughout my teaching career. As I work on different lesson plans, I become more aware of the importance of having clear objectives and making sure that the activities and assessments are connected to what I want my learners to achieve.",
  },
];

const steps = [
  [
    "1. Set Learning Goals",
    "Together with the child (and family), I pick small goals that fit where the child is now.",
  ],
  [
    "2. Collect Learning Evidence",
    "I gather drawings, worksheets, photos, writing samples, and my own observation notes as the child learns.",
  ],
  [
    "3. Select and Organize Artifacts",
    "The child helps choose which works go into the portfolio, and we sort them by date or skill.",
  ],
  [
    "4. Encourage Learner Reflection",
    "Children answer simple prompts, in words, drawings, or by telling me, about their work.",
  ],
  [
    "5. Review Progress and Celebrate Achievements",
    "We look back together, notice growth, and celebrate it, big or small.",
  ],
];

// Looking Ahead photo boxes – save pictures in images/looking-ahead/
const aheadFolder = "looking-ahead";
const aheadPhotos = ["1.PNG", "2.PNG", "3.PNG", "4.PNG", "5.PNG", "6.PNG"];

// Looking Back photo boxes – save pictures in images/educator/
const educatorFolder = "educator";
const educatorPhotos = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"];

/* ===== PAGE CODE ===== */
const pending = (t) =>
  t ? `<p>${t}</p>` : `<p class="empty">To be added…</p>`;

const photoBox = (src) =>
  `<div class="ph"><img src="${src}" alt="" onerror="this.remove()"><span>Add photo:<br>${src}</span></div>`;

const videoBox = (src) =>
  `<div class="ph vid"><video controls playsinline preload="metadata"><source src="${src}" type="video/mp4">Your browser does not support video.</video></div>`;

const gallery = (e) => {
  const vid = e.video ? videoBox(`images/${e.folder}/${e.video}`) : "";
  const photos = e.photos
    .map((p) => photoBox(`images/${e.folder}/${p}`))
    .join("");
  return `<div class="gallery">${vid}${photos}</div>`;
};

// Artifacts: description + personal reflection
const artifactEntry = (e) => `<article class="entry"><h3>${e.title}</h3>
    ${gallery(e)}
    <h4>Description</h4>${pending(e.description)}
    <h4>Personal reflection</h4>${pending(e.reflection)}</article>`;

// Projects: no labels, just one block of text
const projectEntry = (e) =>
  `<article class="entry ${e.special ? "special" : ""}"><h3>${e.title}</h3>
    ${gallery(e)}
    ${pending(e.description)}</article>`;

document.getElementById("artifacts").innerHTML = artifacts
  .map(artifactEntry)
  .join("");
document.getElementById("projects").innerHTML = projects
  .map(projectEntry)
  .join("");
document.getElementById("steps").innerHTML = steps
  .map((s) => `<details><summary>${s[0]}</summary><p>${s[1]}</p></details>`)
  .join("");
document.getElementById("aheadGallery").innerHTML = aheadPhotos
  .map((p) => photoBox(`images/${aheadFolder}/${p}`))
  .join("");

document.getElementById("educatorGallery").innerHTML = educatorPhotos
  .map((p) => photoBox(`images/${educatorFolder}/${p}`))
  .join("");

// Lightbox
const lb = document.getElementById("lightbox");
document.addEventListener("click", (e) => {
  if (e.target.matches(".ph img")) {
    lb.querySelector("img").src = e.target.src;
    lb.classList.add("open");
  } else if (lb.contains(e.target)) lb.classList.remove("open");
});

// Menu, progress bar, back-to-top, active link
const links = document.getElementById("links");
document.getElementById("menuBtn").onclick = () =>
  links.classList.toggle("open");
links.onclick = () => links.classList.remove("open");
document.getElementById("top").onclick = () =>
  scrollTo({ top: 0, behavior: "smooth" });

const secs = [...document.querySelectorAll("section[id]")];
addEventListener("scroll", () => {
  const h = document.documentElement,
    y = h.scrollTop;
  document.getElementById("progress").style.width =
    (y / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  document.getElementById("top").classList.toggle("show", y > 500);
  const cur = secs.filter((s) => s.offsetTop - 120 <= y).pop();
  links
    .querySelectorAll("a")
    .forEach((a) =>
      a.classList.toggle(
        "active",
        cur && a.getAttribute("href") === "#" + cur.id,
      ),
    );
});

// Scroll reveal
const io = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.12 },
);
document
  .querySelectorAll(".entry,.card,details,.essay,.about,.chips,h2")
  .forEach((el) => {
    el.classList.add("rv");
    io.observe(el);
  });
