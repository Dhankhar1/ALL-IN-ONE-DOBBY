const API_KEY = "fw_3ZnLG5R4SCdfUP9GF4GkmKjP";
const MODEL_NAME = "accounts/sentientfoundation/models/dobby-unhinged-llama-3-3-70b-new";

function removePopup() {
  const existing = document.getElementById("dobby-ai-helper-popup");
  if (existing) existing.remove();
}

function showDobbyPopup(selectedText) {
  removePopup();
  const modal = document.createElement("div");
  modal.id = "dobby-ai-helper-popup";
  Object.assign(modal.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100vw",
    height: "100vh",
    zIndex: 999999,
    background: "rgba(14,16,19,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Segoe UI', Arial, sans-serif"
  });

  modal.innerHTML = `
    <style>
      .ai-popup-content {
        background: rgba(30,32,42, 0.99);
        border-radius: 22px;
        box-shadow: 0 12px 48px #0b0f1e, 0 0 0 2px rgba(255,255,255,0.06);
        min-width: 480px;
        max-width: 99vw;
        min-height: 380px;
        max-height: 90vh;
        padding: 42px 46px 34px;
        display: flex;
        flex-direction: column;
        align-items: center;
        position: relative;
      }
      .ai-popup-close {
        position: absolute;
        right: 22px;
        top: 18px;
        background: transparent;
        border: none;
        color: #eee;
        font-size: 32px;
        cursor: pointer;
        opacity: .65;
        transition: opacity .3s;
        z-index:1;
      }
      .ai-popup-close:hover { opacity: 1; }

      .ai-popup-title {
        font-size: 32px;
        font-weight: 900;
        margin-bottom: 18px;
        letter-spacing: 2.1px;
        color: #ff9952;
        text-align:center;
      }
      .ai-popup-subtitle {
        color: #cfd3e6;
        font-size: 18.5px;
        font-weight: 500;
        margin-bottom: 26px;
        text-align: center;
        letter-spacing: .8px;
      }
      .ai-main-action {
        display:flex;
        width:95%;
        gap:18px;
        align-items:flex-end;
        margin-bottom: 22px;
      }
      .ai-main-textbox {
        flex:2;
        border:none;
        outline:none;
        border-radius:13px;
        padding:18px;
        font-size: 16px;
        background:#211c20;
        color:#ffdcb3;
        resize: vertical;
        min-height:54px;
        max-height:215px;
        margin-right:10px;
        font-family:'Segoe UI',Arial,sans-serif;
        box-shadow:0 1px 8px #181d2a2a inset;
      }
      .ai-main-btn {
        flex:1;
        background: linear-gradient(90deg, #ff9950 35%, #ffe6ad 100%);
        color: #19181a;
        font-weight: bold;
        padding:19px 0;
        border-radius:12px;
        font-size:17px;
        border:none;
        cursor:pointer;
        box-shadow:0 2px 8px #ffcb8a5e;
        transition:filter .2s, box-shadow .2s;
        margin-left: 0;
        margin-bottom:4px;
      }
      .ai-main-btn:hover {
        filter:brightness(1.09);
        box-shadow:0 4px 16px #ffdfbaa3;
      }
      .ai-bottom-actions {
        width: 95%;
        margin: 15px 0 0 0;
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      }
      .ai-action-secondary {
        background: #292f3b;
        border-radius: 8px;
        color: #fff8ec;
        border: none;
        padding: 9px 17px;
        font-size: 14px;
        cursor: pointer;
        transition: background .2s;
      }
      .ai-action-secondary:hover {
        background: #504640;
      }
      .ai-result-area {
        width: 95%;
        min-height: 94px;
        background: #22242b;
        color: #c9e2e1;
        border-radius: 11px;
        box-shadow:0 1px 14px #181d2a11 inset;
        margin-top: 16px;
        padding: 17px 19px;
        font-size:15.6px;
        word-break: break-word;
        white-space: pre-wrap;
      }
    </style>
    <div class="ai-popup-content">
      <button class="ai-popup-close" id="closeDobbyPopup" title="Close">&times;</button>
      <div class="ai-popup-title">DOBBY BLINKS</div>
      <div class="ai-popup-subtitle">Your Dobby-Powered Assistant</div>
      <div class="ai-main-action">
        <textarea class="ai-main-textbox" id="selectedTextArea" rows="3">${selectedText}</textarea>
        <button class="ai-main-btn" id="askDobbyBtn">✨ Generate</button>
      </div>
      <div class="ai-bottom-actions">
        <select id="actionSelect" style="margin-right:11px; padding:9px 15px; border-radius:8px; font-size:15px;">
          <option value="summarize">Summarize</option>
          <option value="rewrite">Rewrite</option>
          <option value="tldr">TLDR Notes</option>
          <option value="reply">Reply</option>
          <option value="translate">Translate to English</option>
          <option value="sentiment">Sentiment Analysis</option>
          <option value="keywords">Keyword Extraction</option>
          <option value="question">Question Answering</option>
        </select>
        <button class="ai-action-secondary" id="copyResultBtn" disabled>Copy</button>
        <button class="ai-action-secondary" id="saveResultBtn" disabled>Save</button>
        <select id="personalitySelect" style="margin-left:auto; padding: 9px 15px; border-radius:8px; font-size:15px;">
          <option value="default">Rude & Unhinged</option>
          <option value="formal">Formal</option>
          <option value="casual">Casual</option>
          <option value="sarcastic">Sarcastic</option>
        </select>
      </div>
      <div class="ai-result-area" id="dobbyResponse"></div>
      <div id="loadingSpinner" style="display:none;margin-top:7px;">
        <svg style="width:32px; height:32px;" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid">
          <circle cx="50" cy="50" fill="none" stroke="#ffac6e" stroke-width="8" r="35" 
          stroke-dasharray="164.93361431346415 56.97787143782138">
            <animateTransform attributeName="transform" type="rotate" repeatCount="indefinite" dur="1.2s" values="0 50 50;360 50 50" keyTimes="0;1"></animateTransform>
          </circle>
        </svg>
        <div style="color:#ffb97e; margin-top:4px;">Dobby is thinking...</div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeBtn = modal.querySelector("#closeDobbyPopup");
  const askBtn = modal.querySelector("#askDobbyBtn");
  const saveBtn = modal.querySelector("#saveResultBtn");
  const copyBtn = modal.querySelector("#copyResultBtn");
  const responseArea = modal.querySelector("#dobbyResponse");
  const loadingSpinner = modal.querySelector("#loadingSpinner");
  const actionSelect = modal.querySelector("#actionSelect");
  const personalitySelect = modal.querySelector("#personalitySelect");
  const selectedTextArea = modal.querySelector("#selectedTextArea");

  closeBtn.onclick = () => removePopup();

  function composePrompt(text, action, personality) {
    const personalityMap = {
      default: "Persona: rude, unhinged, controversial.",
      formal: "Persona: formal, professional, polite.",
      casual: "Persona: casual, friendly, supportive.",
      sarcastic: "Persona: sarcastic, witty, dry humor."
    };
    const basePrompt = {
      summarize: `Summarize the following clearly: "${text}"`,
      rewrite: `Rewrite the following text to be clearer and more effective: "${text}"`,
      tldr: `Generate a short TLDR for: "${text}"`,
      reply: `Draft a reply to the following: "${text}"`,
      translate: `Translate the following text to English: "${text}"`,
      sentiment: `Analyze the sentiment of this text (positive, negative, neutral): "${text}"`,
      keywords: `Extract key keywords and phrases from the text: "${text}"`,
      question: `Answer this question based on the text: "${text}"`
    };
    const url = window.location.href;
    const title = document.title;
    return `
      ${personalityMap[personality] || personalityMap.default}
      Context: Page title: "${title}", URL: "${url}"
      Task: ${basePrompt[action] || basePrompt.summarize}
    `;
  }

  async function callDobbyAPI(prompt) {
    const res = await fetch("https://api.fireworks.ai/inference/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: MODEL_NAME,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1024,
        temperature: 0.6
      })
    });
    const result = await res.json();
    return result.choices?.[0]?.message?.content || "No response from Dobby.";
  }

  async function askDobby() {
    const text = selectedTextArea.value.trim();
    if (!text) {
      alert("No text to process.");
      return;
    }
    saveBtn.disabled = true;
    copyBtn.disabled = true;
    responseArea.textContent = "";
    loadingSpinner.style.display = "block";
    const action = actionSelect.value;
    const personality = personalitySelect.value;
    const prompt = composePrompt(text, action, personality);

    try {
      const response = await callDobbyAPI(prompt);
      responseArea.textContent = response;
      saveBtn.disabled = false;
      copyBtn.disabled = false;
    } catch (error) {
      responseArea.textContent = "Error contacting Dobby: " + error.message;
    } finally {
      loadingSpinner.style.display = "none";
    }
  }

  askBtn.onclick = askDobby;
  copyBtn.onclick = () => navigator.clipboard.writeText(responseArea.textContent);
  saveBtn.onclick = () => {
    const item = {
      prompt: selectedTextArea.value.trim(),
      response: responseArea.textContent,
      type: actionSelect.value,
      timestamp: Date.now()
    };
    let favs = JSON.parse(localStorage.getItem("dobby_ai_favorites") || "[]");
    favs.unshift(item);
    if (favs.length > 30) favs.pop();
    localStorage.setItem("dobby_ai_favorites", JSON.stringify(favs));
    alert("Saved to Favorites");
  };
}

// Automatically open Dobby Blinks popup when text is selected
let lastAutoSelection = "";
document.addEventListener("mouseup", function () {
  setTimeout(() => {
    let sel = window.getSelection();
    let text = sel ? sel.toString().trim() : "";
    // Ignore empty and repeated selections
    if (text && text !== lastAutoSelection) {
      lastAutoSelection = text;
      removePopup();
      showDobbyPopup(text);
    }
  }, 50);
});

// Still allow context menu open (optional, for manual trigger)
chrome.runtime.onMessage.addListener((req) => {
  if (req.action === "showPopup" && req.selectedText) {
    showDobbyPopup(req.selectedText);
  }
});
