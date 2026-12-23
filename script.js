const questionBank = [
  { category:"Soccer", question:"Which country won the FIFA World Cup in 2022?", options:["Brazil","Argentina","France","Germany"], answer:1, explanation:"Argentina defeated France on penalties in the 2022 FIFA World Cup final in Qatar." },
  { category:"Soccer", question:"How many players are on the field for one soccer team during a match?", options:["9","10","11","12"], answer:2, explanation:"Each soccer team fields 11 players, including 1 goalkeeper." },
  { category:"Soccer", question:"Which club has won the most UEFA Champions League titles?", options:["AC Milan","Bayern Munich","Real Madrid","Liverpool"], answer:2, explanation:"Real Madrid holds the all-time record for UEFA Champions League titles." },
  { category:"Soccer", question:"How long is a standard regulation soccer match (excluding stoppage time)?", options:["80 minutes","90 minutes","100 minutes","120 minutes"], answer:1, explanation:"Regulation consists of two 45-minute halves, totaling 90 minutes." },
  { category:"Soccer", question:"Which award is given annually to the world's best soccer player by France Football?", options:["Golden Boot","Ballon d'Or","Puskás Award","Yashin Trophy"], answer:1, explanation:"The Ballon d'Or honors the best player in the world each season." },
  { category:"Basketball", question:"In basketball, how many points is a standard field goal inside the arc worth?", options:["1","2","3","4"], answer:1, explanation:"Shots made inside the three-point arc are worth 2 points." },
  { category:"Basketball", question:"How many seconds does an NBA team have to attempt a shot before a shot-clock violation?", options:["20 seconds","24 seconds","30 seconds","35 seconds"], answer:1, explanation:"The NBA uses a 24-second shot clock to keep the pace fast." },
  { category:"Basketball", question:"Which NBA player broke Kareem Abdul-Jabbar's all-time regular-season scoring record?", options:["Michael Jordan","Kobe Bryant","LeBron James","Stephen Curry"], answer:2, explanation:"LeBron James surpassed Kareem Abdul-Jabbar's record in February 2023." },
  { category:"Basketball", question:"What is the regulation height of a basketball rim from the floor?", options:["9 feet","9.5 feet","10 feet","10.5 feet"], answer:2, explanation:"The hoop rim is set at exactly 10 feet above the court." },
  { category:"Basketball", question:"How many personal fouls result in a player fouling out of a standard NBA game?", options:["4","5","6","7"], answer:2, explanation:"In the NBA, players are disqualified after committing their 6th personal foul." },
  { category:"Hockey", question:"In the NHL, how many assists can typically be awarded on a single goal?", options:["1","2","3","Unlimited"], answer:1, explanation:"The NHL awards up to two assists per goal: a primary assist and a secondary assist." },
  { category:"Hockey", question:"What is the championship trophy awarded to the NHL playoff winner?", options:["Hart Trophy","Stanley Cup","Presidents' Trophy","Vezina Trophy"], answer:1, explanation:"The Stanley Cup is the oldest existing trophy awarded to a professional sports franchise in North America." },
  { category:"Hockey", question:"Which player holds the NHL record for most career points?", options:["Mario Lemieux","Wayne Gretzky","Jaromír Jágr","Gordie Howe"], answer:1, explanation:"Wayne Gretzky recorded 2,857 career regular-season points." },
  { category:"Hockey", question:"How many skaters (excluding the goalie) does each hockey team normally have on the ice at even strength?", options:["4","5","6","7"], answer:1, explanation:"At even strength, each team plays 5 skaters plus 1 goaltender." },
  { category:"Hockey", question:"What is it called when a player scores three goals in a single hockey game?", options:["Triple play","Hat trick","Grand slam","Power play"], answer:1, explanation:"Three goals by one player in a single game is known as a hat trick." },
  { category:"Football", question:"How many points is a touchdown worth in American football before the extra-point attempt?", options:["3","6","7","8"], answer:1, explanation:"A touchdown scores 6 points, followed by an extra-point kick or two-point conversion." },
  { category:"Football", question:"What is the name of the trophy awarded to the winner of the Super Bowl?", options:["Heisman Trophy","Vince Lombardi Trophy","Walter Payton Trophy","Halas Trophy"], answer:1, explanation:"The Super Bowl winner receives the Vince Lombardi Trophy." },
  { category:"Football", question:"How many yards is a standard NFL playing field from goal line to goal line?", options:["80 yards","100 yards","110 yards","120 yards"], answer:1, explanation:"The playing field is 100 yards between goal lines, plus two 10-yard end zones." },
  { category:"Football", question:"How many downs does an NFL offense get to advance the ball 10 yards?", options:["3","4","5","6"], answer:1, explanation:"The offense has 4 downs to gain 10 yards and earn a new first down." },
  { category:"Football", question:"Which quarterback has won the most Super Bowl titles?", options:["Joe Montana","Tom Brady","Peyton Manning","Patrick Mahomes"], answer:1, explanation:"Tom Brady won 7 Super Bowls during his NFL career." },
  { category:"Baseball", question:"How many innings are in a standard regulation MLB baseball game?", options:["7","8","9","10"], answer:2, explanation:"A regulation baseball game consists of 9 innings." },
  { category:"Baseball", question:"How many strikes result in a strikeout for a batter?", options:["2","3","4","5"], answer:1, explanation:"A batter strikes out upon receiving 3 strikes." },
  { category:"Baseball", question:"What is a home run hit with the bases loaded called?", options:["Solo shot","Cycle","Grand slam","Walk-off"], answer:2, explanation:"A grand slam scores 4 runs because all three bases and home plate score." },
  { category:"Baseball", question:"How many defensive players does a baseball team have on the field?", options:["8","9","10","11"], answer:1, explanation:"Each baseball team fields 9 defensive players." },
  { category:"Baseball", question:"Which MLB team plays its home games at Fenway Park?", options:["New York Yankees","Boston Red Sox","Chicago Cubs","Los Angeles Dodgers"], answer:1, explanation:"The Boston Red Sox have played at Fenway Park since 1912." }
];

const categories = ["All Sports", ...new Set(questionBank.map(q => q.category))];
let selectedCategory = "All Sports";
let activeQuestions = [];
let currentQuestion = 0;
let score = 0;
let streak = 0;
let answered = false;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderCategories() {
  const container = document.getElementById("category-buttons");
  container.innerHTML = "";
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "category-btn";
    const count = cat === "All Sports" ? questionBank.length : questionBank.filter(q => q.category === cat).length;
    btn.innerText = `${cat} (${count})`;
    btn.onclick = () => startQuiz(cat);
    container.appendChild(btn);
  });
}

function updateScoreBar() {
  document.getElementById("live-score").innerText = score;
  document.getElementById("live-streak").innerText = streak;
  const displayNum = Math.min(currentQuestion + 1, activeQuestions.length);
  document.getElementById("question-progress").innerText = `${displayNum} / ${activeQuestions.length}`;
}

function showCategories() {
  document.getElementById("score-bar").classList.add("hidden");
  document.getElementById("quiz-container").classList.add("hidden");
  document.getElementById("result-container").classList.add("hidden");
  document.getElementById("category-container").classList.remove("hidden");
}

function startQuiz(category) {
  selectedCategory = category;
  const filtered = category === "All Sports" ? shuffle(questionBank) : shuffle(questionBank.filter(q => q.category === category));
  activeQuestions = filtered;
  currentQuestion = 0;
  score = 0;
  streak = 0;
  document.getElementById("category-container").classList.add("hidden");
  document.getElementById("result-container").classList.add("hidden");
  document.getElementById("score-bar").classList.remove("hidden");
  document.getElementById("quiz-container").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = activeQuestions[currentQuestion];
  updateScoreBar();
  document.getElementById("question-category-badge").innerText = q.category;
  document.getElementById("question-container").innerText = q.question;

  const feedback = document.getElementById("feedback-container");
  feedback.className = "feedback hidden";
  feedback.innerText = "";
  const nextBtn = document.getElementById("next-btn");
  nextBtn.className = "btn-primary hidden";
  nextBtn.innerText = currentQuestion === activeQuestions.length - 1 ? "See Results" : "Next Question";

  const optContainer = document.getElementById("options-container");
  optContainer.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerText = opt;
    btn.onclick = () => selectAnswer(idx);
    optContainer.appendChild(btn);
  });
}

function selectAnswer(idx) {
  if (answered) return;
  answered = true;
  const q = activeQuestions[currentQuestion];
  const buttons = document.querySelectorAll("#options-container .option-btn");
  const feedback = document.getElementById("feedback-container");
  const isCorrect = idx === q.answer;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    else if (i === idx && !isCorrect) btn.classList.add("wrong");
  });

  if (isCorrect) {
    score++;
    streak++;
    feedback.className = "feedback feedback-correct";
    feedback.innerText = `Correct! ${q.explanation}`;
  } else {
    streak = 0;
    feedback.className = "feedback feedback-wrong";
    feedback.innerText = `Incorrect. The right answer is ${q.options[q.answer]}. ${q.explanation}`;
  }
  updateScoreBar();
  document.getElementById("next-btn").classList.remove("hidden");
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < activeQuestions.length) showQuestion();
  else showResults();
}

function showResults() {
  document.getElementById("quiz-container").classList.add("hidden");
  document.getElementById("result-container").classList.remove("hidden");
  const pct = Math.round((score / activeQuestions.length) * 100);
  document.getElementById("result-title").innerText = `${selectedCategory} Complete!`;
  document.getElementById("result-summary").innerText = `You scored ${score} out of ${activeQuestions.length} (${pct}%).`;
}

function restartQuiz() {
  startQuiz(selectedCategory);
}

const SCORE_LEAGUES = [
  { key:"ALL", label:"All" },
  { key:"NFL", label:"NFL", url:"https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard" },
  { key:"NBA", label:"NBA", url:"https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard" },
  { key:"NHL", label:"NHL", url:"https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard" },
  { key:"MLB", label:"MLB", url:"https://site.api.espn.com/apis/site/v2/sports/baseball/mlb/scoreboard" },
  { key:"SOCCER", label:"Soccer", url:"https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard" }
];

const FALLBACK_GAMES = [
  { league:"NFL", status:"Q3 04:12", inProgress:true, away:{abbr:"BUF",name:"Bills",score:21}, home:{abbr:"KC",name:"Chiefs",score:24} },
  { league:"NFL", status:"Final", inProgress:false, away:{abbr:"SF",name:"49ers",score:27}, home:{abbr:"PHI",name:"Eagles",score:20} },
  { league:"NBA", status:"Q4 02:45", inProgress:true, away:{abbr:"BOS",name:"Celtics",score:108}, home:{abbr:"LAL",name:"Lakers",score:104} },
  { league:"NHL", status:"P2 09:18", inProgress:true, away:{abbr:"EDM",name:"Oilers",score:2}, home:{abbr:"NYR",name:"Rangers",score:3} },
  { league:"SOCCER", status:"72'", inProgress:true, away:{abbr:"ARS",name:"Arsenal",score:2}, home:{abbr:"MCI",name:"Man City",score:1} },
  { league:"MLB", status:"Final", inProgress:false, away:{abbr:"LAD",name:"Dodgers",score:5}, home:{abbr:"NYY",name:"Yankees",score:3} }
];

let selectedLeague = "ALL";
let allGames = [];

function renderLeagueTabs() {
  const tabsEl = document.getElementById("league-tabs");
  tabsEl.innerHTML = "";
  SCORE_LEAGUES.forEach(league => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.setAttribute("aria-selected", String(selectedLeague === league.key));
    btn.className = `league-tab${selectedLeague === league.key ? " active" : ""}`;
    btn.innerText = league.label;
    btn.onclick = () => { selectedLeague = league.key; renderLeagueTabs(); renderScores(); };
    tabsEl.appendChild(btn);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
}

function parseEspnEvents(leagueKey, data) {
  const events = Array.isArray(data?.events) ? data.events : [];
  return events.slice(0, 4).map(ev => {
    const comp = ev.competitions?.[0];
    const competitors = comp?.competitors || [];
    const away = competitors.find(c => c.homeAway === "away") || competitors[0];
    const home = competitors.find(c => c.homeAway === "home") || competitors[1];
    const state = ev.status?.type?.state || "pre";
    const detail = ev.status?.type?.shortDetail || ev.status?.type?.description || "Scheduled";
    return {
      league: leagueKey,
      status: detail,
      inProgress: state === "in",
      away:{abbr:away?.team?.abbreviation || "AWY",name:away?.team?.shortDisplayName || away?.team?.name || "Away",score:Number(away?.score ?? 0)},
      home:{abbr:home?.team?.abbreviation || "HME",name:home?.team?.shortDisplayName || home?.team?.name || "Home",score:Number(home?.score ?? 0)}
    };
  });
}

function renderScores() {
  const listEl = document.getElementById("scores-list");
  const filtered = selectedLeague === "ALL" ? allGames : allGames.filter(g => g.league === selectedLeague);
  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="scores-empty">No games listed for ${escapeHtml(selectedLeague)} right now.</div>`;
    return;
  }
  listEl.innerHTML = "";
  filtered.forEach(game => {
    const awayWins = game.away.score > game.home.score;
    const homeWins = game.home.score > game.away.score;
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-card-top">
        <span class="game-league">${escapeHtml(game.league)}</span>
        <span class="game-status${game.inProgress ? " in-progress" : ""}">${escapeHtml(game.status)}</span>
      </div>
      <div class="team-row${awayWins ? " winner" : ""}">
        <span class="team-info"><span class="team-abbr">${escapeHtml(game.away.abbr)}</span><span>${escapeHtml(game.away.name)}</span></span>
        <span class="team-score">${game.away.score}</span>
      </div>
      <div class="team-row${homeWins ? " winner" : ""}">
        <span class="team-info"><span class="team-abbr">${escapeHtml(game.home.abbr)}</span><span>${escapeHtml(game.home.name)}</span></span>
        <span class="team-score">${game.home.score}</span>
      </div>`;
    listEl.appendChild(card);
  });
}

async function fetchAllScores() {
  const refreshBtn = document.getElementById("refresh-scores-btn");
  const metaEl = document.getElementById("scores-meta");
  const pillEl = document.getElementById("scores-status-pill");
  refreshBtn.disabled = true;
  metaEl.innerText = "Updating scores...";

  const sources = SCORE_LEAGUES.filter(l => l.url);
  const results = await Promise.allSettled(sources.map(async src => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(src.url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return parseEspnEvents(src.key, await res.json());
    } finally {
      clearTimeout(timer);
    }
  }));
  const liveGames = results.filter(r => r.status === "fulfilled").flatMap(r => r.value);
  const timeStr = new Date().toLocaleTimeString([], { hour:"numeric", minute:"2-digit" });

  if (liveGames.length > 0) {
    allGames = liveGames;
    pillEl.className = "live-pill";
    pillEl.innerHTML = `<span class="live-dot" aria-hidden="true"></span>LIVE`;
    metaEl.innerText = `Updated at ${timeStr} · Auto-refreshes every 60s`;
  } else {
    allGames = FALLBACK_GAMES;
    pillEl.className = "live-pill demo";
    pillEl.innerHTML = `<span class="live-dot" aria-hidden="true"></span>SAMPLE`;
    metaEl.innerText = `Live feed unavailable — showing sample scores (${timeStr})`;
  }
  renderScores();
  refreshBtn.disabled = false;
}

function initBackgroundEyes() {
  const eyes = Array.from(document.querySelectorAll(".bg-eyes .eye"));
  if (eyes.length === 0) return;
  function updateEyes(clientX, clientY) {
    eyes.forEach(eye => {
      const iris = eye.querySelector(".eye-iris");
      if (!iris) return;
      const rect = eye.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const maxX = Math.max(8, rect.width * 0.24);
      const maxY = Math.max(6, rect.height * 0.18);
      const distance = Math.hypot(dx, dy);
      const factor = Math.min(1, distance / 180);
      iris.style.transform = `translate(${(Math.cos(angle) * maxX * factor).toFixed(1)}px, ${(Math.sin(angle) * maxY * factor).toFixed(1)}px)`;
    });
  }
  window.addEventListener("mousemove", e => updateEyes(e.clientX, e.clientY));
  window.addEventListener("touchmove", e => {
    if (e.touches?.[0]) updateEyes(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive:true });
}

renderCategories();
renderLeagueTabs();
fetchAllScores();
setInterval(fetchAllScores, 60000);
initBackgroundEyes();
