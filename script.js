const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();


// ─────────────────────────────────────────────────────────────────────────────
// Z-AI WORK — Personal portfolio assistant
// Runs in knowledge mode on GitHub Pages. For generative AI, set
// window.ZAI_CONFIG = { endpoint: "https://your-secure-backend.example/api/chat" }
// before this script. Never put a private API key in this public repository.
// ─────────────────────────────────────────────────────────────────────────────
(() => {
  const profile = {
    name: "Rishikesh Raj",
    role: "Full Stack Developer",
    location: "India",
    intro: "Rishikesh is a developer who enjoys turning ideas into useful digital experiences. His interests span frontend experiences, backend logic, and software quality. His QA experience helps him think about edge cases, test assumptions, and build with reliability in mind.",
    skills: {
      frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Material UI"],
      visualization: ["Recharts", "ApexCharts", "Excel"],
      quality: ["QA Testing", "Selenium", "Postman", "Jira", "Debugging"],
      workflow: ["Git", "GitHub", "MS Word", "Problem Solving"]
    },
    projects: [
      { name: "CampusHub", description: "A campus-focused platform concept bringing student resources, discussions, doubts, and task tracking into one place.", technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"], url: "https://github.com/Rishi85210/campus_hub" },
      { name: "NexaCore Technologies", description: "A responsive company-style website concept focused on clean layout, clear messaging, and a polished digital presence.", technologies: ["HTML", "CSS", "JavaScript"], url: "https://github.com/Rishi85210/nexacore-technologies" }
    ],
    experience: "QA Engineer Intern at Yuktisoft. Worked with Jira for issue tracking, Selenium for browser automation, Postman for API testing, and Excel and MS Word for documentation and workflow support. The internship involved learning software quality practices and viewing products from a user's perspective.",
    focus: "Growing as a Full Stack Developer by building practical projects, deepening React and Next.js skills, and bringing a quality-first mindset into development.",
    github: "https://github.com/Rishi85210",
    linkedin: "https://www.linkedin.com/in/rishikeshraj2"
  };

  const style = document.createElement("style");
  style.textContent = `
    .zai-launcher{position:fixed;right:25px;bottom:25px;z-index:1000;width:62px;height:62px;border:1px solid #73caff88;border-radius:50%;background:linear-gradient(145deg,#267fda,#10365f);color:white;box-shadow:0 10px 35px #0008,0 0 25px #2998e944;cursor:pointer;font:800 17px Manrope,sans-serif;letter-spacing:-1px;transition:transform .2s}
    .zai-launcher:hover{transform:translateY(-4px) scale(1.04)}.zai-launcher small{display:block;font:8px 'DM Mono',monospace;letter-spacing:1px;color:#aeeaff}
    .zai-panel{position:fixed;right:25px;bottom:100px;z-index:1001;width:min(390px,calc(100vw - 30px));height:min(590px,calc(100dvh - 125px));display:none;flex-direction:column;overflow:hidden;border:1px solid #4c91ca66;border-radius:17px;background:#091426;color:#edf6ff;box-shadow:0 25px 90px #000b;font-family:Manrope,sans-serif}
    .zai-panel.zai-open{display:flex;animation:zai-in .2s ease-out}@keyframes zai-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
    .zai-head{padding:16px 17px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(110deg,#102d50,#0c1c32);border-bottom:1px solid #ffffff15}
    .zai-brand{display:flex;align-items:center;gap:11px}.zai-avatar{width:39px;height:39px;border-radius:12px;display:grid;place-items:center;background:#174c79;color:#75d8ff;font-weight:800;font-size:17px;border:1px solid #65baff55}
    .zai-name{font-size:14px;font-weight:800}.zai-status{font:9px 'DM Mono',monospace;color:#7ce0b7;margin-top:3px;letter-spacing:.5px}
    .zai-head-actions{display:flex;gap:7px}.zai-icon-btn{width:32px;height:32px;border:1px solid #ffffff1b;border-radius:9px;background:#ffffff0a;color:#cde5fb;cursor:pointer;font-size:15px}
    .zai-welcome{padding:15px 16px 8px;color:#9eb4ce;font-size:11px;line-height:1.65}.zai-suggestions{display:flex;flex-wrap:wrap;gap:7px;padding:5px 15px 12px}
    .zai-chip{border:1px solid #4b91c644;border-radius:20px;background:#10233b;color:#b9dcf8;padding:7px 10px;font:10px Manrope,sans-serif;cursor:pointer}.zai-chip:hover{border-color:#65caff}
    .zai-messages{flex:1;overflow:auto;padding:10px 14px 16px;display:flex;flex-direction:column;gap:12px;scroll-behavior:smooth}
    .zai-message{max-width:88%;padding:11px 12px;border-radius:12px;font-size:11px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere}
    .zai-message.bot{align-self:flex-start;background:#112640;border:1px solid #ffffff0c;color:#d6e8fa;border-top-left-radius:4px}
    .zai-message.user{align-self:flex-end;background:linear-gradient(120deg,#1762a2,#1c78b2);color:white;border-top-right-radius:4px}
    .zai-message a{color:#75dfff;text-decoration:underline}.zai-compose{padding:12px;border-top:1px solid #ffffff16;background:#0b192c}
    .zai-compose-row{display:flex;gap:7px;align-items:center}.zai-input{min-width:0;flex:1;background:#10243c;border:1px solid #294664;border-radius:10px;padding:12px;color:white;font:11px Manrope,sans-serif;outline:none}.zai-input:focus{border-color:#5ca9ff}.zai-input::placeholder{color:#7891ad}
    .zai-send,.zai-mic{width:40px;height:40px;flex:0 0 40px;border:0;border-radius:10px;background:#267bd0;color:white;cursor:pointer;font-size:16px}.zai-mic{background:#173653;border:1px solid #3b668c}.zai-mic.listening{background:#9c3550;box-shadow:0 0 0 4px #9c355033}
    .zai-footnote{font:8px 'DM Mono',monospace;color:#69819d;margin:8px 2px 0}.zai-error{color:#ffb6b6}
    @media(max-width:480px){.zai-launcher{right:16px;bottom:16px}.zai-panel{right:10px;bottom:88px;width:calc(100vw - 20px);height:min(620px,calc(100dvh - 105px))}}
    @media(prefers-reduced-motion:reduce){.zai-panel.zai-open{animation:none}.zai-launcher{transition:none}}
  `;
  document.head.appendChild(style);

  const panel = document.createElement("section");
  panel.className = "zai-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Z-AI Work personal assistant");
  panel.innerHTML = `
    <header class="zai-head"><div class="zai-brand"><div class="zai-avatar">Z<span>·</span></div><div><div class="zai-name">Z-AI Work</div><div class="zai-status">● PERSONAL AI ASSISTANT</div></div></div><div class="zai-head-actions"><button class="zai-icon-btn" data-action="language" aria-label="Switch voice language" title="Switch voice language">EN</button><button class="zai-icon-btn" data-action="clear" aria-label="Clear chat" title="Clear chat">↺</button><button class="zai-icon-btn" data-action="close" aria-label="Close assistant" title="Close">×</button></div></header>
    <div class="zai-welcome">Hey! I'm Z-AI, Rishikesh's portfolio assistant. Ask me about his background, skills, projects, or QA internship. You can also use your microphone.</div>
    <div class="zai-suggestions"><button class="zai-chip">Introduce Rishikesh</button><button class="zai-chip">Technical skills</button><button class="zai-chip">Projects</button><button class="zai-chip">Internship experience</button></div>
    <div class="zai-messages" aria-live="polite"></div>
    <form class="zai-compose"><div class="zai-compose-row"><input class="zai-input" aria-label="Message Z-AI" placeholder="Ask me anything about Rishikesh…" autocomplete="off"><button type="button" class="zai-mic" aria-label="Start voice input" title="Speak">🎙</button><button class="zai-send" aria-label="Send message">➤</button></div><div class="zai-footnote">VOICE INPUT USES YOUR BROWSER · KNOWLEDGE MODE</div></form>`;
  document.body.appendChild(panel);
  const launcher = document.createElement("button");
  launcher.className = "zai-launcher";
  launcher.setAttribute("aria-label", "Open Z-AI Work assistant");
  launcher.innerHTML = 'Z<span style="color:#8ce9ff">·</span><small>ASK AI</small>';
  document.body.appendChild(launcher);

  const messages = panel.querySelector(".zai-messages");
  const input = panel.querySelector(".zai-input");
  const form = panel.querySelector("form");
  const mic = panel.querySelector(".zai-mic");
  let recognition = null;
  let voiceLocale = "en-IN";
  const conversation = [];

  const addMessage = (text, who = "bot") => {
    const el = document.createElement("div");
    el.className = "zai-message " + who;
    el.textContent = text;
    if (who === "bot" && "speechSynthesis" in window) {
      const speakButton = document.createElement("button");
      speakButton.type = "button";
      speakButton.textContent = " 🔊 Listen";
      speakButton.setAttribute("aria-label", "Read this answer aloud");
      speakButton.style.cssText = "display:block;margin-top:8px;border:0;background:transparent;color:#75cfff;font:10px Manrope,sans-serif;cursor:pointer;padding:2px 0";
      speakButton.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = /[\\u0900-\\u097F]/.test(text) ? "hi-IN" : "en-IN";
        utterance.rate = 1;
        window.speechSynthesis.speak(utterance);
      });
      el.appendChild(speakButton);
    }
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  };
  const skillsText = () => Object.entries(profile.skills).map(([group, list]) => group[0].toUpperCase()+group.slice(1)+": "+list.join(", ")).join("\n");
  const answerFor = (question) => {
    const q = question.toLowerCase();
    if (/^(hi|hello|hey|good morning|good evening)\b/.test(q)) return "Hey! 👋 I'm Z-AI Work, Rishikesh Raj's personal portfolio assistant. Ask me about his skills, projects, experience, or developer journey.";
    if (/who (is|are)|introduc|about rish|tell me about|your (owner|creator)|who made/.test(q)) return profile.name+" is a "+profile.role+" based in "+profile.location+". "+profile.intro;
    if (/skill|technolog|stack|tools|expert|know/.test(q)) return "Rishikesh's current toolkit:\n"+skillsText()+"\n\nThese are technologies and tools represented in his portfolio; proficiency varies by project and experience.";
    if (/project|campus|nexa|portfolio work|built/.test(q)) return profile.projects.map(p => p.name+"\n"+p.description+"\nTech: "+p.technologies.join(", ")+"\n"+p.url).join("\n\n");
    if (/intern|yuktisoft|qa|quality|testing|selenium|jira|postman/.test(q)) return profile.experience;
    if (/education|degree|college|university|qualification/.test(q)) return "The current portfolio doesn't include verified education details yet. Please contact Rishikesh or check his GitHub profile for updates: "+profile.github;
    if (/contact|connect|github|linkedin|social|hire|opportun/.test(q)) return "You can connect with Rishikesh here:\nGitHub: "+profile.github+"\nLinkedIn: "+profile.linkedin;
    if (/goal|focus|learning|future|career|aspir/.test(q)) return profile.focus;
    if (/location|based|from|country|city/.test(q)) return "The portfolio currently lists Rishikesh as based in India.";
    if (/experience|work history|job/.test(q)) return profile.experience+"\n\n"+profile.focus;
    return "I can help with Rishikesh's introduction, technical skills, projects, QA internship, current learning focus, and contact links. Try asking one of those. I don't want to guess details that aren't in his portfolio.";
  };

  const send = async (text) => {
    const question = (text || "").trim();
    if (!question) return;
    addMessage(question, "user");
    input.value = "";
    const endpoint = (window.ZAI_CONFIG && window.ZAI_CONFIG.endpoint) || "/api/chat";
    if (endpoint) {
      const loading = document.createElement("div");
      loading.className = "zai-message bot";
      loading.textContent = "Thinking…";
      messages.appendChild(loading);
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question, history: conversation.slice(-10), profile })
        });
        if (!response.ok) throw new Error("Assistant service returned " + response.status);
        const data = await response.json();
        loading.remove();
        const reply = data.reply || data.output_text || data.message || "I couldn't find an answer just now.";
        conversation.push({ role: "user", content: question }, { role: "assistant", content: reply });
        addMessage(reply);
      } catch (error) {
        loading.remove();
        addMessage("The AI service is unavailable right now. Here's what I can share from the portfolio:\n\n" + answerFor(question));
      }
    } else {
      addMessage(answerFor(question));
    }
  };

  launcher.addEventListener("click", () => {
    const open = panel.classList.toggle("zai-open");
    launcher.setAttribute("aria-expanded", String(open));
    if (open) input.focus();
  });
  panel.querySelector('[data-action="close"]').addEventListener("click", () => panel.classList.remove("zai-open"));
  panel.querySelector('[data-action="language"]').addEventListener("click", event => {
    voiceLocale = voiceLocale === "en-IN" ? "hi-IN" : "en-IN";
    event.currentTarget.textContent = voiceLocale === "en-IN" ? "EN" : "HI";
    if (recognition) recognition.lang = voiceLocale;
    addMessage(voiceLocale === "hi-IN" ? "Voice input language Hindi पर सेट है। अब बोलकर पूछिए।" : "Voice input language is set to English. Speak your question now.");
  });
  panel.querySelector('[data-action="clear"]').addEventListener("click", () => {
    messages.replaceChildren();
    addMessage("Chat cleared. What would you like to know about Rishikesh?");
  });
  panel.querySelectorAll(".zai-chip").forEach(button => button.addEventListener("click", () => send(button.textContent)));
  form.addEventListener("submit", event => { event.preventDefault(); send(input.value); });

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = voiceLocale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => { mic.classList.add("listening"); mic.textContent = "●"; mic.title = "Listening…"; };
    recognition.onend = () => { mic.classList.remove("listening"); mic.textContent = "🎙"; mic.title = "Speak"; };
    recognition.onresult = event => { const transcript = event.results[0][0].transcript; input.value = transcript; send(transcript); };
    recognition.onerror = () => addMessage("I couldn't access voice input. Please check your browser microphone permission or type your question.");
    mic.addEventListener("click", () => { try { recognition.start(); } catch (_) {} });
  } else {
    mic.addEventListener("click", () => addMessage("Voice input isn't supported in this browser. Try Chrome or Edge, or type your question."));
    mic.title = "Voice input not supported in this browser";
  }

  addMessage("Hi! 👋 I'm Z-AI Work. I can introduce Rishikesh, explain his skills and projects, and share his QA internship experience. What would you like to know?");
  window.ZAI = { profile, ask: send };
})();
