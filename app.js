import constitutionData from "./constitutionData.js";

const state = {
  countryKey: "US",
  profile: "Citizen",
  searchQuery: "",
  compareTopic: "speech",
  compareA: "US",
  compareB: "IN"
};

const elements = {
  countrySelect: document.getElementById("country-select"),
  profileIndicatorBtn: document.getElementById("profile-indicator-btn"),
  activeProfileName: document.getElementById("active-profile-name"),
  onboardingOverlay: document.getElementById("onboarding-overlay"),
  personaButtons: Array.from(document.querySelectorAll(".persona-btn")),
  countryIntroCard: document.getElementById("country-intro-card"),
  mainSearchInput: document.getElementById("main-search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  searchSuggestions: document.getElementById("search-suggestions"),
  searchResultsContainer: document.getElementById("search-results-container"),
  featuredRightsContainer: document.getElementById("featured-rights-container"),
  featuredRightsList: document.getElementById("featured-rights-list"),
  wizardBody: document.getElementById("wizard-body"),
  resetWizardBtn: document.getElementById("reset-wizard-btn"),
  compareTopicSelect: document.getElementById("compare-topic-select"),
  compareCountryA: document.getElementById("compare-country-a"),
  compareCountryB: document.getElementById("compare-country-b"),
  comparisonCardA: document.getElementById("comparison-card-a"),
  comparisonCardB: document.getElementById("comparison-card-b"),
  translateRequestForm: document.getElementById("translate-request-form"),
  reqCountrySelect: document.getElementById("req-country"),
  reqSectionInput: document.getElementById("req-section"),
  reqNotesTextarea: document.getElementById("req-notes"),
  incidentTextarea: document.getElementById("incident-textarea"),
  askAiBtn: document.getElementById("ask-ai-btn"),
  clearIncidentBtn: document.getElementById("clear-incident-btn"),
  aiResponseContainer: document.getElementById("ai-response-container"),
  rateButtons: Array.from(document.querySelectorAll(".rate-btn")),
  rateSuccessMsg: document.getElementById("rate-success-msg"),
  glossaryModal: document.getElementById("glossary-modal"),
  closeGlossaryBtn: document.getElementById("close-glossary-btn"),
  glossaryTermTitle: document.getElementById("glossary-term-title"),
  glossaryTermDef: document.getElementById("glossary-term-def")
};

function init() {
  setupCountrySelect();
  setupCompareSelectors();
  attachEventListeners();
  elements.activeProfileName.textContent = state.profile;
  renderCountryIntro();
  renderFeaturedRights();
  renderWizard();
  renderComparison();
}

function setupCountrySelect() {
  const options = Object.entries(constitutionData)
    .map(([key, data]) => `<option value="${key}">${data.flagEmoji} ${data.countryName}</option>`)
    .join("");
  elements.countrySelect.innerHTML = options;
  elements.countrySelect.value = state.countryKey;
}

function setupCompareSelectors() {
  const optionMarkup = Object.entries(constitutionData)
    .map(([key, data]) => `<option value="${key}">${data.flagEmoji} ${data.countryName}</option>`)
    .join("");

  elements.compareCountryA.innerHTML = optionMarkup;
  elements.compareCountryB.innerHTML = optionMarkup;
  elements.compareCountryA.value = state.compareA;
  elements.compareCountryB.value = state.compareB;
}

function attachEventListeners() {
  elements.personaButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      state.profile = btn.dataset.role || "Citizen";
      elements.activeProfileName.textContent = state.profile;
      elements.onboardingOverlay.classList.add("hidden");
    });
  });

  elements.countrySelect.addEventListener("change", event => {
    state.countryKey = event.target.value;
    if (!constitutionData[state.countryKey]) return;
    renderCountryIntro();
    renderFeaturedRights();
    renderWizard();
    renderComparison();
  });

  elements.mainSearchInput.addEventListener("input", handleSearchInput);
  elements.mainSearchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      submitSearch(elements.mainSearchInput.value.trim());
    }
  });

  elements.clearSearchBtn.addEventListener("click", () => {
    elements.mainSearchInput.value = "";
    state.searchQuery = "";
    hideSuggestions();
    renderFeaturedRights();
    elements.searchResultsContainer.classList.add("hidden");
  });

  document.addEventListener("click", event => {
    if (!elements.searchSuggestions.contains(event.target) && event.target !== elements.mainSearchInput) {
      hideSuggestions();
    }
  });

  elements.resetWizardBtn.addEventListener("click", () => {
    renderWizard();
  });

  elements.compareTopicSelect.addEventListener("change", () => {
    state.compareTopic = elements.compareTopicSelect.value;
    renderComparisonCards();
  });

  elements.compareCountryA.addEventListener("change", event => {
    state.compareA = event.target.value;
    renderComparisonCards();
  });

  elements.compareCountryB.addEventListener("change", event => {
    state.compareB = event.target.value;
    renderComparisonCards();
  });

  elements.translateRequestForm.addEventListener("submit", event => {
    event.preventDefault();
    const country = elements.reqCountrySelect.value;
    const section = elements.reqSectionInput.value.trim();
    const notes = elements.reqNotesTextarea.value.trim();
    if (!country || !section || !notes) return;
    alert(`Request submitted for ${country}: ${section}. We will review your clarification request.`);
    elements.translateRequestForm.reset();
  });

  elements.rateButtons.forEach(button => {
    button.addEventListener("click", () => {
      elements.rateSuccessMsg.classList.remove("hidden");
      setTimeout(() => {
        elements.rateSuccessMsg.classList.add("hidden");
      }, 2000);
    });
  });

  elements.closeGlossaryBtn.addEventListener("click", () => {
    elements.glossaryModal.classList.add("hidden");
  });

  // AI incident handling
  if (elements.askAiBtn) {
    elements.askAiBtn.addEventListener("click", async () => {
      const text = elements.incidentTextarea.value.trim();
      if (!text) return;
      elements.askAiBtn.disabled = true;
      elements.aiResponseContainer.classList.add("hidden");
      try {
        const result = await aiAnalyzeIncident(text);
        renderAIResponse(result);
      } finally {
        elements.askAiBtn.disabled = false;
      }
    });
  }

  if (elements.clearIncidentBtn) {
    elements.clearIncidentBtn.addEventListener("click", () => {
      elements.incidentTextarea.value = "";
      elements.aiResponseContainer.innerHTML = "";
      elements.aiResponseContainer.classList.add("hidden");
    });
  }
}

// Simple client-side AI-like analyzer (heuristic)
async function aiAnalyzeIncident(text) {
  const country = constitutionData[state.countryKey] || constitutionData.US;
  const lowered = text.toLowerCase();
  // score articles by keyword/tag overlap
  const scored = country.articles.map(article => {
    let score = 0;
    const combined = `${article.title} ${article.subtitle} ${article.summary} ${article.text} ${article.tags.join(" ")}`.toLowerCase();
    // tags match
    article.tags.forEach(tag => { if (lowered.includes(tag.toLowerCase())) score += 4; });
    // phrase/title match
    if (combined.includes(lowered)) score += 6;
    // token overlap
    const words = Array.from(new Set(lowered.split(/\W+/).filter(Boolean)));
    words.forEach(w => { if (combined.includes(w)) score += 1; });
    return { article, score };
  }).sort((a,b)=>b.score-a.score);

  const top = scored.filter(s => s.score > 0).slice(0,3).map(s=>s.article);
  const rights = top.length ? top.map(a=>a.title) : [country.articles[0].title];

  // tailor advice heuristics
  const recommendations = [];
  if (/search|seiz|privacy|phone|digital|surveil|surveillance/.test(lowered)) {
    recommendations.push("Do not consent to searches; if confronted by police, clearly state you do not consent and ask to see a warrant.");
  }
  if (/arrest|detain|police|charged|accused/.test(lowered)) {
    recommendations.push("Exercise your right to remain silent and ask for a lawyer immediately; do not volunteer statements.");
  }
  if (/speech|post|social|employ|censor|school|expression/.test(lowered)) {
    recommendations.push("Preserve copies/screenshots of the content or communications; document who restricted or punished the speech.");
  }
  if (recommendations.length === 0) {
    recommendations.push("Document the incident (times, dates, witnesses), preserve evidence, and consult a qualified lawyer as soon as possible.");
  }

  const references = top.map(a=>({ id: a.id, title: a.title, subtitle: a.subtitle }));

  // lawyer-style narrative
  const aiText = `As a lawyer reviewing your description, the most likely constitutional protections implicated are: ${rights.join(', ')}. Recommended next steps: ${recommendations.join(' ')}.`;

  return { aiText, rights, recommendations, references };
}

function renderAIResponse(result) {
  const html = `
    <div class="ai-response-inner">
      <h4>Lawyer AI — Quick Analysis</h4>
      <p class="ai-summary">${escapeHtml(result.aiText)}</p>
      <div class="ai-block"><strong>Likely rights involved:</strong>
        <ul>${result.rights.map(r=>`<li>${escapeHtml(r)}</li>`).join('')}</ul>
      </div>
      <div class="ai-block"><strong>Recommended actions:</strong>
        <ol>${result.recommendations.map(r=>`<li>${escapeHtml(r)}</li>`).join('')}</ol>
      </div>
      ${result.references.length ? `<div class="ai-block"><strong>Relevant references:</strong><ul>${result.references.map(ref=>`<li>${escapeHtml(ref.title)} — ${escapeHtml(ref.subtitle)}</li>`).join('')}</ul></div>` : ''}
    </div>
  `;
  elements.aiResponseContainer.innerHTML = html;
  elements.aiResponseContainer.classList.remove("hidden");
  elements.aiResponseContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderCountryIntro() {
  const country = constitutionData[state.countryKey];
  if (!country) return;

  elements.countryIntroCard.innerHTML = `
    <div class="country-intro-header">
      <span class="country-flag">${country.flagEmoji}</span>
      <div>
        <h2 class="country-name">${country.countryName}</h2>
        <p class="country-desc">${country.description}</p>
      </div>
    </div>
  `;
}

function handleSearchInput(event) {
  const query = event.target.value.trim();
  state.searchQuery = query;
  if (query.length === 0) {
    elements.clearSearchBtn.classList.add("hidden");
    hideSuggestions();
    renderFeaturedRights();
    elements.searchResultsContainer.classList.add("hidden");
    return;
  }

  elements.clearSearchBtn.classList.remove("hidden");
  const matches = findSearchMatches(query);
  renderSuggestions(matches, query);
}

function findSearchMatches(query) {
  const country = constitutionData[state.countryKey];
  const normalizedQuery = query.toLowerCase();
  return country.articles
    .map(article => ({
      article,
      score: getMatchScore(article, normalizedQuery)
    }))
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(result => result.article);
}

function getMatchScore(article, query) {
  let score = 0;
  const combined = `${article.title} ${article.subtitle} ${article.summary} ${article.tags.join(" ")}`.toLowerCase();
  if (combined.includes(query)) score += 5;
  article.tags.forEach(tag => {
    if (tag.toLowerCase().includes(query)) score += 2;
  });
  return score;
}

function renderSuggestions(articles, query) {
  if (!articles.length) {
    elements.searchSuggestions.innerHTML = `<div class="suggestion-item empty">No results found.</div>`;
    elements.searchSuggestions.classList.remove("hidden");
    return;
  }

  elements.searchSuggestions.innerHTML = articles
    .slice(0, 6)
    .map(article => `
      <div class="suggestion-item" data-article-id="${article.id}">
        <strong>${article.title}</strong>
        <p>${article.subtitle}</p>
      </div>
    `)
    .join("");

  elements.searchSuggestions.classList.remove("hidden");
  elements.searchSuggestions.querySelectorAll(".suggestion-item").forEach(item => {
    item.addEventListener("click", () => {
      const articleId = item.dataset.articleId;
      const article = constitutionData[state.countryKey].articles.find(a => a.id === articleId);
      if (article) {
        renderSearchResults([article]);
        hideSuggestions();
      }
    });
  });
}

function hideSuggestions() {
  elements.searchSuggestions.classList.add("hidden");
  elements.searchSuggestions.innerHTML = "";
}

function submitSearch(query) {
  if (!query) return;
  const matches = findSearchMatches(query);
  renderSearchResults(matches);
  hideSuggestions();
}

function renderSearchResults(articles) {
  const hasResults = articles && articles.length > 0;
  elements.searchResultsContainer.innerHTML = hasResults
    ? articles.map(article => createSearchCard(article)).join("")
    : `<div class="empty-state"><p>No matching rights or articles were found. Try a different keyword.</p></div>`;

  elements.searchResultsContainer.classList.toggle("hidden", !hasResults);
  elements.featuredRightsContainer.classList.toggle("hidden", hasResults);
}

function createSearchCard(article) {
  const glossaryLinks = Object.entries(article.glossary || {})
    .map(([term, definition]) => `<button type="button" class="glossary-link" data-term="${term}" data-definition="${escapeHtml(definition)}">${term}</button>`)
    .join(" ");

  return `
    <div class="search-card">
      <h4>${article.title}</h4>
      <p class="search-subtitle">${article.subtitle}</p>
      <p>${article.summary}</p>
      <div class="tag-list">${article.tags.map(tag => `<span class="tag-pill">${tag}</span>`).join("")}</div>
      ${glossaryLinks ? `<div class="glossary-block"><strong>Glossary:</strong> ${glossaryLinks}</div>` : ""}
    </div>
  `;
}

function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

document.addEventListener("click", event => {
  const glossaryButton = event.target.closest(".glossary-link");
  if (glossaryButton) {
    const term = glossaryButton.dataset.term;
    const definition = glossaryButton.dataset.definition;
    if (term && definition) {
      elements.glossaryTermTitle.textContent = term;
      elements.glossaryTermDef.textContent = definition;
      elements.glossaryModal.classList.remove("hidden");
    }
  }
});

function renderFeaturedRights() {
  const country = constitutionData[state.countryKey];
  const cards = country.articles
    .slice(0, 4)
    .map(article => `
      <article class="featured-card">
        <div>
          <h4>${article.title}</h4>
          <p class="search-subtitle">${article.subtitle}</p>
          <p>${article.summary}</p>
        </div>
        <div class="meta-row">
          ${article.tags.slice(0, 4).map(tag => `<span class="tag-pill">${tag}</span>`).join("")}
        </div>
      </article>`)
    .join("");

  elements.featuredRightsList.innerHTML = cards;
  elements.featuredRightsContainer.classList.remove("hidden");
  elements.searchResultsContainer.classList.add("hidden");
}

function renderWizard() {
  const country = constitutionData[state.countryKey];
  const step = country.wizard[0];
  if (!step) {
    elements.wizardBody.innerHTML = `<p>Wizard content is unavailable for this country.</p>`;
    return;
  }

  elements.wizardBody.innerHTML = createWizardStep(step);
  addWizardListeners();
}

function createWizardStep(step) {
  return `
    <div class="wizard-step">
      <h4>${step.question}</h4>
      <div class="wizard-options">${step.options.map(option => `
        <button type="button" class="option-btn" data-next="${option.next || ""}" data-result="${option.result || ""}">${option.text}</button>
      `).join("")}</div>
    </div>
  `;
}

function addWizardListeners() {
  elements.wizardBody.querySelectorAll(".option-btn").forEach(button => {
    button.addEventListener("click", () => {
      const resultKey = button.dataset.result;
      const nextKey = button.dataset.next;
      if (resultKey) {
        showWizardResult(resultKey);
      } else if (nextKey) {
        showWizardQuestion(nextKey);
      }
    });
  });
}

function showWizardQuestion(questionId) {
  const country = constitutionData[state.countryKey];
  const nextStep = country.wizard.find(step => step.id === questionId);
  if (!nextStep) return;
  elements.wizardBody.innerHTML = createWizardStep(nextStep);
  addWizardListeners();
}

function showWizardResult(resultKey) {
  const country = constitutionData[state.countryKey];
  const result = country.results[resultKey];
  if (!result) {
    elements.wizardBody.innerHTML = `<p>Result not found.</p>`;
    return;
  }
  const article = country.articles.find(item => item.id === result.articleRef);
  elements.wizardBody.innerHTML = `
    <div class="wizard-result">
      <h4>${result.title}</h4>
      <p>${result.content}</p>
      ${article ? `<div class="result-reference">Refer to <strong>${article.title}</strong> - ${article.subtitle}</div>` : ""}
      <button type="button" class="text-btn wizard-back-btn">Choose Again</button>
    </div>
  `;
  const backBtn = elements.wizardBody.querySelector(".wizard-back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", () => renderWizard());
  }
}

function renderComparison() {
  renderComparisonCards();
}

function renderComparisonCards() {
  const countryA = constitutionData[state.compareA] || constitutionData.US;
  const countryB = constitutionData[state.compareB] || constitutionData.IN;
  elements.comparisonCardA.innerHTML = createComparisonCard(countryA, state.compareTopic);
  elements.comparisonCardB.innerHTML = createComparisonCard(countryB, state.compareTopic);
}

function createComparisonCard(country, topic) {
  const article = findArticleByTopic(country, topic);
  if (!article) {
    return `<div class="comparison-card-inner"><h4>${country.countryName}</h4><p>No matching article found for this topic.</p></div>`;
  }
  return `
    <div class="comparison-card-inner">
      <h4>${country.flagEmoji} ${country.countryName}</h4>
      <p class="comparison-topic">${article.title}</p>
      <p>${article.subtitle}</p>
      <p>${article.summary}</p>
    </div>
  `;
}

function findArticleByTopic(country, topic) {
  return country.articles.find(article => article.tags.includes(topic)) || country.articles[0];
}

window.addEventListener("DOMContentLoaded", init);
