/** ============================================================
       *  PROD-GRADE MODULE SYSTEM: LUMEN AI
       *  Modules: Particles, Tools, Analytics, Shortcuts, DragDrop, Health
       *  ============================================================ */

      // 1. COSMIC PARTICLES ENGINE
      const Particles = (() => {
        let canvas, ctx, particles = [];
        const PARTICLE_COUNT = 80;
        
        class Particle {
          constructor() {
            this.reset();
          }
          reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = (Math.random() - 0.5) * 0.3;
            this.size = Math.random() * 2 + 1;
            this.alpha = Math.random() * 0.5 + 0.1;
          }
          update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
          }
          draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 245, 255, ${this.alpha})`;
            ctx.fill();
          }
        }

        function init() {
          canvas = document.getElementById('cosmic-canvas');
          if (!canvas) return;
          ctx = canvas.getContext('2d');
          resize();
          window.addEventListener('resize', resize);
          for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());
          animate();
        }

        function resize() {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
        }

        function animate() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          particles.forEach(p => {
            p.update();
            p.draw();
          });
          requestAnimationFrame(animate);
        }

        return { init };
      })();

      // 2. AI TOOLS REGISTRY (Synthesia + Dribbble inspired)
      const Tools = (() => {
        const REGISTRY = [
          { id: 't1', category: 'coding', icon: '💻', title: 'Code Architect', desc: 'Design full system architectures and database schemas.', prompt: 'Design a full system architecture for a scalable web application. Include database schemas (SQL/NoSQL Mix), API endpoints, and infrastructure components.' },
          { id: 't2', category: 'writing', icon: '🖋️', title: 'Email Wizard', desc: 'Draft professional, persuasive, or casual emails instantly.', prompt: 'Draft a professional and persuasive email for the following context: [INSERT CONTEXT]. Make it clear, concise, and focused on the value proposition.' },
          { id: 't3', category: 'research', icon: '🔬', title: 'Deep Researcher', desc: 'Synthesize complex topics into structured whitepapers.', prompt: 'Perform a deep dive research on [TOPIC]. Provide a structured summary with: Executive Overview, Key Players, Current Trends, Challenges, and Future Forecast.' },
          { id: 't4', category: 'productivity', icon: '⚡', title: 'Meeting Summarizer', desc: 'Turn messy notes into clear action items and minutes.', prompt: 'Summarize the following meeting notes into: 1. Key Decisions, 2. Action Items (with owners), 3. Items for Next Time.' },
          { id: 't5', category: 'coding', icon: '🛡️', title: 'Security Auditor', desc: 'Analyze code for vulnerabilities and leak points.', prompt: 'Review the following code for security vulnerabilities (XSS, SQLi, CSRF, etc.) and suggest fixes.' },
          { id: 't6', category: 'writing', icon: '📖', title: 'Story Weaver', desc: 'Generate creative narratives and world-building assets.', prompt: 'Start a compelling story set in a world where [CONCEPT]. Focus on sensory details and character agency.' },
          { id: 't7', category: 'creative', icon: '🎨', title: 'UI Palette Gen', desc: 'Generate accessibility-conscious UI color palettes.', prompt: 'Generate 5 professional UI color palettes for a [VIBE] application. Include HEX codes and accessibility ratios.' },
          { id: 't8', category: 'research', icon: '📊', title: 'Data Insight', desc: 'Extract patterns and outliers from raw data dumps.', prompt: 'Analyze the following raw data and identify 3 key trends and 2 notable outliers. Present findings in a markdown table.' },
          { id: 't9', category: 'productivity', icon: '📅', title: 'Plan Master', desc: 'Create detailed step-by-step project roadmaps.', prompt: 'Create a 4-week project roadmap for building [PRODUCT]. Break it down by weeks with specific milestones.' },
          { id: 't10', category: 'writing', icon: '📑', title: 'Legal Translator', desc: 'Simplify complex TOS or contracts into human-readable text.', prompt: 'Translate this legal text into plain, simple English that a non-lawyer can understand. Highlight red flags.' }
        ];

        function init() {
          const grid = document.getElementById('tools-grid');
          const tabs = document.querySelectorAll('.tools-tab');
          if (!grid) return;

          function renderTools(category = 'all') {
            const filtered = category === 'all' ? REGISTRY : REGISTRY.filter(t => t.category === category);
            grid.innerHTML = filtered.map(tool => `
              <div class="tool-card" onclick="Tools.apply('${tool.id}')">
                <div class="tool-card-icon">${tool.icon}</div>
                <div class="tool-card-title">${tool.title}</div>
                <div class="tool-card-desc">${tool.desc}</div>
                <div class="tool-card-badge">${tool.category}</div>
              </div>
            `).join('');
          }

          tabs.forEach(tab => {
            tab.addEventListener('click', () => {
              tabs.forEach(t => t.classList.remove('active'));
              tab.classList.add('active');
              renderTools(tab.dataset.category);
            });
          });

          renderTools();
          window.REGISTRY_CACHE = REGISTRY;
          
          document.getElementById('btn-close-tools')?.addEventListener('click', close);
          document.getElementById('tools-overlay')?.addEventListener('click', close);
        }

        function open() {
          document.getElementById('tools-modal').classList.add('active');
          document.getElementById('tools-overlay').classList.add('active');
        }

        function close() {
          document.getElementById('tools-modal').classList.remove('active');
          document.getElementById('tools-overlay').classList.remove('active');
        }

        function apply(toolId) {
          const tool = window.REGISTRY_CACHE.find(t => t.id === toolId);
          if (!tool) return;
          const input = document.getElementById('message-input');
          if (input) {
            input.value = tool.prompt;
            input.focus();
            Chat.autoResize(input);
          }
          close();
          Toast.show(`Tool Active: ${tool.title}`, 'success');
        }

        return { init, open, close, apply };
      })();

      // 3. USAGE ANALYTICS ENGINE
      const Analytics = (() => {
        const STORAGE_KEY = 'lumen_analytics';
        let stats = {
          totalMessages: 0,
          totalTokens: 0,
          sessionsCount: 0,
          lastActive: null,
          activityLog: []
        };

        function load() {
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) stats = { ...stats, ...JSON.parse(stored) };
          return stats;
        }

        function save() {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
        }

        function trackMessage(isUser, tokenApprox) {
          stats.totalMessages++;
          stats.totalTokens += tokenApprox;
          stats.lastActive = new Date().toISOString();
          stats.activityLog.unshift({
            date: stats.lastActive,
            type: isUser ? 'User Message' : 'AI Response',
            tokens: tokenApprox
          });
          if (stats.activityLog.length > 50) stats.activityLog.pop();
          save();
          updateUI();
        }

        function updateUI() {
          const grid = document.getElementById('analytics-grid');
          if (!grid) return;
          grid.innerHTML = `
            <div class="analytics-card">
              <div class="analytics-value">${stats.totalMessages}</div>
              <div class="analytics-label">Messages</div>
            </div>
            <div class="analytics-card">
              <div class="analytics-value">${(stats.totalTokens / 1000).toFixed(1)}k</div>
              <div class="analytics-label">Tokens</div>
            </div>
            <div class="analytics-card">
              <div class="analytics-value">${stats.sessionsCount}</div>
              <div class="analytics-label">Sessions</div>
            </div>
          `;
          const activity = document.getElementById('analytics-activity');
          if (activity) {
            activity.innerHTML = stats.activityLog.slice(0, 5).map(a => `
              <div style="display:flex; justify-content:space-between; margin-bottom:4px; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:4px">
                <span>${a.type}</span>
                <span style="color:var(--color-text-muted)">${new Date(a.date).toLocaleTimeString()} • ${a.tokens} tokens</span>
              </div>
            `).join('');
          }
        }

        function init() {
          load();
          stats.sessionsCount++;
          save();
          updateUI();
          document.getElementById('btn-close-analytics')?.addEventListener('click', () => {
            document.getElementById('analytics-modal').classList.remove('active');
            document.getElementById('analytics-overlay').classList.remove('active');
          });
        }

        function open() {
          updateUI();
          document.getElementById('analytics-modal').classList.add('active');
          document.getElementById('analytics-overlay').classList.add('active');
        }

        return { init, open, trackMessage };
      })();

      // 4. KEYBOARD SHORTCUTS MANAGER
      const Shortcuts = (() => {
        function init() {
          document.addEventListener('keydown', (e) => {
            // Ctrl+K - Search
            if (e.ctrlKey && e.key === 'k') {
              e.preventDefault();
              Search.open();
            }
            // Ctrl+T - Tools
            if (e.ctrlKey && e.key === 't') {
              e.preventDefault();
              Tools.open();
            }
            // ? - Shortcuts
            if (e.key === '?' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
              open();
            }
          });
          document.getElementById('btn-close-shortcuts')?.addEventListener('click', close);
          document.getElementById('shortcuts-overlay')?.addEventListener('click', close);
        }

        function open() {
          document.getElementById('shortcuts-modal').classList.add('active');
          document.getElementById('shortcuts-overlay').classList.add('active');
        }

        function close() {
          document.getElementById('shortcuts-modal').classList.remove('active');
          document.getElementById('shortcuts-overlay').classList.remove('active');
        }

        return { init, open, close };
      })();

      // 5. SEARCH ENGINE
      const Search = (() => {
        function init() {
          const input = document.getElementById('search-input');
          if (input) {
            input.addEventListener('input', (e) => performSearch(e.target.value));
          }
          window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.getElementById('search-overlay').classList.contains('active')) {
              close();
            }
          });
        }

        function open() {
          document.getElementById('search-overlay').classList.add('active');
          document.getElementById('search-input').focus();
        }

        function close() {
          document.getElementById('search-overlay').classList.remove('active');
        }

        function performSearch(query) {
          const resultsEl = document.getElementById('search-results');
          if (!query.trim()) {
            resultsEl.innerHTML = '<div style="padding:24px;text-align:center;color:var(--color-text-muted)">Type to search...</div>';
            return;
          }
          const convs = Conversations.loadAll();
          const matches = convs.filter(c => 
            c.title.toLowerCase().includes(query.toLowerCase()) || 
            c.messages.some(m => m.content.toLowerCase().includes(query.toLowerCase()))
          );

          if (matches.length === 0) {
            resultsEl.innerHTML = '<div style="padding:24px;text-align:center;color:var(--color-text-muted)">No matches found.</div>';
            return;
          }

          resultsEl.innerHTML = matches.map(c => `
            <div class="search-result-item" onclick="Search.select('${c.id}')">
              <div class="result-title">${c.title}</div>
              <div class="result-preview">${c.messages.length} messages • Updated ${new Date(c.updatedAt).toLocaleDateString()}</div>
            </div>
          `).join('');
        }

        function select(id) {
          App.switchConversation(id);
          close();
        }

        return { init, open, close, select };
      })();

      // 6. DRAG AND DROP HANDLER
      const DragDrop = (() => {
        function init() {
          const overlay = document.getElementById('drag-overlay');
          window.addEventListener('dragover', (e) => {
            e.preventDefault();
            overlay.classList.add('active');
          });
          overlay.addEventListener('dragleave', () => {
            overlay.classList.remove('active');
          });
          overlay.addEventListener('drop', (e) => {
            e.preventDefault();
            overlay.classList.remove('active');
            handleFiles(e.dataTransfer.files);
          });
        }

        async function handleFiles(files) {
          for (const file of files) {
            const reader = new FileReader();
            reader.onload = (e) => {
              const content = e.target.result;
              Chat.addAttachment(file.name, content);
              Toast.show(`Attached: ${file.name}`, 'info');
              // Create confetti for file upload success!
              confetti({ particleCount: 50, spread: 60, origin: { y: 0.8 }, colors: ['#00f5ff', '#a855f7'] });
            };
            if (file.type.match('text.*') || file.name.match(/\.(js|css|json|md|csv)$/)) {
              reader.readAsText(file);
            } else {
              Toast.show(`Unsupported file type: ${file.name}`, 'error');
            }
          }
        }
        return { init };
      })();

      // 7. API HEALTH MONITOR
      const HealthMonitor = (() => {
        let isOnline = true;
        let checkInterval;

        function init() {
          checkStatus();
          checkInterval = setInterval(checkStatus, 30000); // Check every 30s
        }

        async function checkStatus() {
          const settings = Settings.load();
          const baseUrl = settings.apiBaseUrl || 'http://localhost:1234/v1';
          try {
            const res = await fetch(`${baseUrl}/models`, {
              method: 'GET',
              headers: { 'Authorization': `Bearer ${settings.apiKey || ''}` }
            });
            if (res.ok) setStatus(true);
            else setStatus(false);
          } catch {
            setStatus(false);
          }
        }

        function setStatus(status) {
          isOnline = status;
          const bar = document.getElementById('connection-status-bar');
          if (!bar) {
            const header = document.querySelector('.chat-header');
            const statusDiv = document.createElement('div');
            statusDiv.id = 'connection-status-bar';
            statusDiv.className = 'connection-bar';
            header.insertAdjacentElement('afterend', statusDiv);
          }
          const barEl = document.getElementById('connection-status-bar');
          if (status) {
            barEl.classList.add('connected');
            barEl.innerHTML = `<span>● Online</span> — Connected to ${ApiSettings.currentModel || 'local model'}`;
            setTimeout(() => barEl.style.display = 'none', 3000);
          } else {
            barEl.classList.remove('connected');
            barEl.style.display = 'flex';
            barEl.innerHTML = `<span>● Offline</span> — Primary model unavailable. <button class="retry-btn" onclick="HealthMonitor.checkStatus()">Retry Now</button>`;
          }
        }

        return { init, checkStatus };
      })();
      // ============================================================
      // api.js — Unified API Adapter for LM Studio / AnythingLLM
      // Talks to any OpenAI-compatible /v1/chat/completions endpoint
      // ============================================================

      const API = (() => {
        // --------------- Helpers ---------------
        function getSettings() {
          try {
            return JSON.parse(localStorage.getItem('chatapp_settings')) || {};
          } catch {
            return {};
          }
        }

        function getEndpoint() {
          const s = getSettings();
          if (s.apiEndpoint) return s.apiEndpoint.replace(/\/+$/, '');

          // Auto-endpoints based on provider
          switch (s.provider) {
            case 'openai':
              return 'https://api.openai.com/v1';
            case 'anthropic':
              return 'https://api.anthropic.com/v1'; // Note: Anthropic uses a different schema, but we'll assume OpenAI shim or standard endpoint
            case 'gemini':
              return 'https://generativelanguage.googleapis.com/v1beta/openai';
            case 'groq':
              return 'https://api.groq.com/openai/v1';
            case 'anythingllm':
              return 'http://localhost:3001/api/v1';
            case 'lmstudio':
              return 'http://localhost:1234/v1';
            default:
              return 'http://localhost:1234/v1';
          }
        }

        function getHeaders() {
          const s = getSettings();
          const headers = { 'Content-Type': 'application/json' };
          if (s.apiKey) {
            headers['Authorization'] = `Bearer ${s.apiKey}`;
          }
          return headers;
        }

        // --------------- Fetch Models ---------------
        async function fetchModels() {
          const endpoint = getEndpoint();
          const res = await fetch(`${endpoint}/models`, {
            method: 'GET',
            headers: getHeaders(),
          });

          if (!res.ok) {
            throw new Error(`Failed to fetch models: ${res.status} ${res.statusText}`);
          }

          const data = await res.json();
          // OpenAI-compatible: data.data is array of {id, ...}
          return (data.data || []).map((m) => ({
            id: m.id,
            name: m.id,
            owned_by: m.owned_by || 'local',
          }));
        }

        // --------------- Send Message (Streaming) ---------------
        async function sendMessageStream(messages, options = {}, onToken, onDone, onError) {
          const settings = getSettings();
          const endpoint = getEndpoint();
          const model = options.model || settings.model || '';

          if (!model) {
            onError(new Error('No model selected. Please select a model in Settings.'));
            return null;
          }

          const body = {
            model: model,
            messages: messages,
            stream: true,
            temperature: options.temperature ?? settings.temperature ?? 0.7,
            top_p: options.topP ?? settings.topP ?? 0.9,
            max_tokens: options.maxTokens ?? settings.maxTokens ?? 4096,
          };

          const abortController = new AbortController();

          try {
            const res = await fetch(`${endpoint}/chat/completions`, {
              method: 'POST',
              headers: getHeaders(),
              body: JSON.stringify(body),
              signal: abortController.signal,
            });

            if (!res.ok) {
              const errText = await res.text().catch(() => '');
              throw new Error(`API error ${res.status}: ${errText || res.statusText}`);
            }

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';

            const read = async () => {
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split('\n');
                buffer = lines.pop() || '';

                for (const line of lines) {
                  const trimmed = line.trim();
                  if (!trimmed || !trimmed.startsWith('data:')) continue;

                  const dataStr = trimmed.slice(5).trim();
                  if (dataStr === '[DONE]') {
                    onDone();
                    return;
                  }

                  try {
                    const parsed = JSON.parse(dataStr);
                    const delta = parsed.choices?.[0]?.delta;
                    if (delta?.content) {
                      onToken(delta.content);
                    }
                    // Check finish reason
                    if (parsed.choices?.[0]?.finish_reason) {
                      onDone();
                      return;
                    }
                  } catch {
                    // Skip malformed JSON lines
                  }
                }
              }
              onDone();
            };

            read().catch((err) => {
              if (err.name !== 'AbortError') {
                onError(err);
              }
            });

            return abortController;
          } catch (err) {
            if (err.name !== 'AbortError') {
              onError(err);
            }
            return null;
          }
        }

        // --------------- Send Message (Non-streaming) ---------------
        async function sendMessage(messages, options = {}) {
          const settings = getSettings();
          const endpoint = getEndpoint();
          const model = options.model || settings.model || '';

          if (!model) {
            throw new Error('No model selected.');
          }

          const body = {
            model: model,
            messages: messages,
            stream: false,
            temperature: options.temperature ?? settings.temperature ?? 0.7,
            top_p: options.topP ?? settings.topP ?? 0.9,
            max_tokens: options.maxTokens ?? settings.maxTokens ?? 4096,
          };

          const res = await fetch(`${endpoint}/chat/completions`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(body),
          });

          if (!res.ok) {
            const errText = await res.text().catch(() => '');
            throw new Error(`API error ${res.status}: ${errText || res.statusText}`);
          }

          const data = await res.json();
          return data.choices?.[0]?.message?.content || '';
        }

        // --------------- Health Check ---------------
        async function checkConnection() {
          try {
            const models = await fetchModels();
            return { connected: true, models };
          } catch (err) {
            return { connected: false, error: err.message };
          }
        }

        // --------------- Public API ---------------
        return {
          fetchModels,
          sendMessageStream,
          sendMessage,
          checkConnection,
          getSettings,
        };
      })();

      // ============================================================
      // settings.js — Settings Panel Logic & localStorage Persistence
      // ============================================================

      const Settings = (() => {
        const STORAGE_KEY = 'chatapp_settings';

        const defaults = {
          apiEndpoint: 'http://localhost:1234/v1',
          apiKey: '',
          model: '',
          systemPrompt:
            'You are a helpful, expert AI assistant. Provide extremely high quality responses.',
          temperature: 0.7,
          topP: 0.9,
          maxTokens: 4096,
          provider: 'lmstudio',
          darkMode: false,
          researchSpeed: 50,
          crawlDepth: 5,
          multiModelPrimary: '',
        };

        const providerPresets = {
          lmstudio: { apiEndpoint: 'http://localhost:1234/v1', apiKey: '' },
          anythingllm: { apiEndpoint: 'http://localhost:3001/api/v1', apiKey: '' },
          openai: { apiEndpoint: '', apiKey: '' },
          gemini: { apiEndpoint: '', apiKey: '' },
          groq: { apiEndpoint: '', apiKey: '' },
          anthropic: { apiEndpoint: '', apiKey: '' },
          custom: { apiEndpoint: '', apiKey: '' },
        };

        // ---- Load / Save ----
        function load() {
          try {
            const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
            return { ...defaults, ...stored };
          } catch {
            return { ...defaults };
          }
        }

        function save(settings) {
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
          } catch (e) {
            console.error('Failed to save settings:', e);
            Toast.show('Storage error: Settings not saved.', 'error');
          }
        }

        // ---- DOM References ----
        let els = {};

        function cacheElements() {
          els = {
            panel: document.getElementById('settings-panel'),
            overlay: document.getElementById('settings-overlay'),
            btnClose: document.getElementById('btn-close-settings'),
            btnOpen: document.getElementById('btn-settings'),
            endpoint: document.getElementById('api-endpoint'),
            apiKey: document.getElementById('api-key'),
            modelSelect: document.getElementById('model-select'),
            btnRefresh: document.getElementById('btn-refresh-models'),
            systemPrompt: document.getElementById('system-prompt'),
            temperature: document.getElementById('param-temperature'),
            topP: document.getElementById('param-top-p'),
            maxTokens: document.getElementById('param-max-tokens'),
            valTemperature: document.getElementById('val-temperature'),
            valTopP: document.getElementById('val-top-p'),
            valMaxTokens: document.getElementById('val-max-tokens'),
            themeToggle: document.getElementById('theme-toggle'),
            presetLMStudio: document.getElementById('preset-lmstudio'),
            presetAnythingLLM: document.getElementById('preset-anythingllm'),
            presetCustom: document.getElementById('preset-custom'),
            btnExport: document.getElementById('btn-export-all'),
            btnClear: document.getElementById('btn-clear-all'),
            btnImport: document.getElementById('btn-import-file'),
            btnExportProject: document.getElementById('btn-export-project-main'),

            // New feature toggles
            researchSpeed: document.getElementById('research-speed'),
            valResearchSpeed: document.getElementById('research-speed-val'),
            crawlDepth: document.getElementById('crawl-depth'),
            valCrawlDepth: document.getElementById('crawl-depth-val'),
            multiModelSelect: document.getElementById('multi-model-select'),
          };
        }

        // ---- Open / Close ----
        function open() {
          els.panel.classList.add('active');
          els.overlay.classList.add('active');
        }

        function close() {
          els.panel.classList.remove('active');
          els.overlay.classList.remove('active');
        }

        function isOpen() {
          return els.panel.classList.contains('active');
        }

        // ---- Populate UI from Settings ----
        function populateUI() {
          const s = load();
          els.endpoint.value = s.apiEndpoint;
          els.apiKey.value = s.apiKey;
          els.systemPrompt.value = s.systemPrompt;
          els.temperature.value = s.temperature;
          if (els.topP && s.topP !== undefined) els.topP.value = s.topP;
          if (els.valTopP && s.topP !== undefined)
            els.valTopP.textContent = Number(s.topP).toFixed(2);
          if (els.maxTokens && s.maxTokens !== undefined) els.maxTokens.value = s.maxTokens;
          if (els.valMaxTokens && s.maxTokens !== undefined)
            els.valMaxTokens.textContent = s.maxTokens;

          // New values
          if (els.researchSpeed && s.researchSpeed !== undefined) {
            els.researchSpeed.value = s.researchSpeed;
            els.valResearchSpeed.textContent = s.researchSpeed + '%';
          }
          if (els.crawlDepth && s.crawlDepth !== undefined) {
            els.crawlDepth.value = s.crawlDepth;
            els.valCrawlDepth.textContent = s.crawlDepth;
            if (s.crawlDepth == 1) els.valCrawlDepth.textContent += ' source';
            else els.valCrawlDepth.textContent += ' sources';
          }
          if (els.multiModelSelect && s.multiModelPrimary !== undefined) {
            els.multiModelSelect.value = s.multiModelPrimary;
            const inlineSelect = document.getElementById('multi-model-select-inline');
            if (inlineSelect) inlineSelect.value = s.multiModelPrimary;
          }

          if (els.themeToggle && s.darkMode !== undefined) els.themeToggle.checked = s.darkMode;

          // Set active preset
          document.querySelectorAll('.btn-preset').forEach((b) => b.classList.remove('active'));
          const activePreset = document.querySelector(`.btn-preset[data-provider="${s.provider}"]`);
          if (activePreset) activePreset.classList.add('active');
        }

        // ---- Read UI → Settings Object ----
        function readFromUI() {
          return {
            apiEndpoint: els.endpoint.value.trim(),
            apiKey: els.apiKey.value.trim(),
            model: els.modelSelect ? els.modelSelect.value : '',
            systemPrompt: els.systemPrompt ? els.systemPrompt.value : '',
            temperature: els.temperature ? parseFloat(els.temperature.value) : 0.7,
            topP: els.topP ? parseFloat(els.topP.value) : 0.9,
            maxTokens: els.maxTokens ? parseInt(els.maxTokens.value, 10) : 4096,
            provider: document.querySelector('.btn-preset.active')?.dataset.provider || 'custom',
            darkMode: els.themeToggle ? els.themeToggle.checked : false,
            researchSpeed: els.researchSpeed ? parseInt(els.researchSpeed.value, 10) : 50,
            crawlDepth: els.crawlDepth ? parseInt(els.crawlDepth.value, 10) : 5,
            multiModelPrimary: els.multiModelSelect ? els.multiModelSelect.value : '',
          };
        }

        // ---- Auto-save on Change ----
        function autoSave() {
          const s = readFromUI();
          // Preserve model if it was already set and select hasn't changed to empty
          const prev = load();
          if (!s.model && prev.model) {
            s.model = prev.model;
          }
          save(s);
        }

        // ---- Refresh Models ----
        async function refreshModels() {
          els.modelSelect.innerHTML = '<option value="">Loading models…</option>';
          try {
            const models = await API.fetchModels();
            populateModelDropdowns(models);

            // Restore previously selected model
            const s = load();
            if (s.model) {
              els.modelSelect.value = s.model;
            }
            if (els.multiModelSelect && s.multiModelPrimary) {
              els.multiModelSelect.value = s.multiModelPrimary;
              const inlineSelect = document.getElementById('multi-model-select-inline');
              if (inlineSelect) inlineSelect.value = s.multiModelPrimary;
            }

            Toast.show('Models loaded successfully', 'success');
            updateConnectionStatus(true, models.length);
          } catch (err) {
            els.modelSelect.innerHTML = '<option value="">Failed to load</option>';
            Toast.show(`Failed to load models: ${err.message}`, 'error');
            updateConnectionStatus(false);
          }
        }

        function populateModelDropdowns(models) {
          if (!models || models.length === 0) return;

          const selectors = [
            els.modelSelect,
            els.multiModelSelect,
            document.getElementById('multi-model-select-inline'),
          ];

          selectors.forEach((select) => {
            if (!select) return;
            const currentVal = select.value;
            select.innerHTML = '<option value="">Select a model…</option>';
            models.forEach((m) => {
              const opt = document.createElement('option');
              opt.value = m.id;
              opt.textContent = m.name;
              select.appendChild(opt);
            });
            if (currentVal) select.value = currentVal;
          });
        }

        // ---- Connection Status ----
        function updateConnectionStatus(connected, modelCount) {
          const dot = document.getElementById('status-dot');
          const name = document.getElementById('model-name');
          if (connected) {
            dot.classList.remove('disconnected');
            const s = load();
            name.textContent =
              s.model || `${modelCount} model${modelCount !== 1 ? 's' : ''} available`;
          } else {
            dot.classList.add('disconnected');
            name.textContent = 'Not connected';
          }
        }

        // ---- Apply Theme ----
        function applyTheme(dark) {
          document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
        }

        // ---- Initialize ----
        function init() {
          cacheElements();
          populateUI();

          const s = load();
          applyTheme(s.darkMode);

          // Open / Close
          els.btnOpen.addEventListener('click', open);
          els.btnClose.addEventListener('click', close);
          els.overlay.addEventListener('click', close);

          // Provider presets
          document.querySelectorAll('.btn-preset').forEach((btn) => {
            btn.addEventListener('click', () => {
              document.querySelectorAll('.btn-preset').forEach((b) => b.classList.remove('active'));
              btn.classList.add('active');
              const provider = btn.dataset.provider;
              const preset = providerPresets[provider];
              if (preset) {
                els.endpoint.value = preset.apiEndpoint;
                els.apiKey.value = preset.apiKey;
              }
              // Hide endpoint for cloud providers if desired, or just show it but empty
              autoSave();
            });
          });

          // Range sliders
          els.temperature.addEventListener('input', () => {
            els.valTemperature.textContent = Number(els.temperature.value).toFixed(2);
            autoSave();
          });
          els.topP.addEventListener('input', () => {
            els.valTopP.textContent = Number(els.topP.value).toFixed(2);
            autoSave();
          });
          els.maxTokens.addEventListener('input', () => {
            els.valMaxTokens.textContent = els.maxTokens.value;
            autoSave();
          });

          if (els.researchSpeed) {
            els.researchSpeed.addEventListener('input', () => {
              els.valResearchSpeed.textContent = els.researchSpeed.value + '%';
              autoSave();
            });
          }
          if (els.crawlDepth) {
            els.crawlDepth.addEventListener('input', () => {
              const val = els.crawlDepth.value;
              els.valCrawlDepth.textContent = val + (val == 1 ? ' source' : ' sources');
              autoSave();
            });
          }
          if (els.multiModelSelect) {
            els.multiModelSelect.addEventListener('change', () => {
              const inlineSelect = document.getElementById('multi-model-select-inline');
              if (inlineSelect) inlineSelect.value = els.multiModelSelect.value;
              autoSave();
            });
            const inlineSelect = document.getElementById('multi-model-select-inline');
            if (inlineSelect) {
              inlineSelect.addEventListener('change', () => {
                els.multiModelSelect.value = inlineSelect.value;
                autoSave();
              });
            }
          }

          // Other inputs auto-save on change/blur
          ['endpoint', 'apiKey', 'systemPrompt'].forEach((key) => {
            els[key].addEventListener('change', autoSave);
            els[key].addEventListener('blur', autoSave);
          });

          // Model select
          els.modelSelect.addEventListener('change', () => {
            const s = readFromUI();
            s.model = els.modelSelect.value;
            save(s);
            updateConnectionStatus(true);
            const name = document.getElementById('model-name');
            name.textContent = s.model || 'Not connected';
          });

          // Refresh models
          els.btnRefresh.addEventListener('click', refreshModels);

          // Theme toggle
          els.themeToggle.addEventListener('change', () => {
            const dark = els.themeToggle.checked;
            applyTheme(dark);
            autoSave();
          });
        }

        return {
          init,
          open,
          close,
          isOpen,
          load,
          save,
          refreshModels,
          updateConnectionStatus,
          applyTheme,
          populateModelDropdowns,
        };
      })();

      // ============================================================
      // conversations.js — Multi-Conversation Management (localStorage)
      // ============================================================

      const Conversations = (() => {
        const STORAGE_KEY = 'chatapp_conversations';
        const ACTIVE_KEY = 'chatapp_active_conversation';

        // ---- Helpers ----
        function generateId() {
          return 'conv_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
        }

        function loadAll() {
          try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
          } catch {
            return [];
          }
        }

        function saveAll(conversations) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
        }

        function getActiveId() {
          return localStorage.getItem(ACTIVE_KEY) || null;
        }

        function setActiveId(id) {
          localStorage.setItem(ACTIVE_KEY, id);
        }

        // ---- CRUD ----
        function create(title) {
          const conversations = loadAll();
          const settings = Settings.load();
          const conv = {
            id: generateId(),
            title: title || 'New Chat',
            messages: [],
            systemPrompt: settings.systemPrompt || 'You are a helpful AI assistant.',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          conversations.unshift(conv);
          saveAll(conversations);
          setActiveId(conv.id);
          return conv;
        }

        function get(id) {
          return loadAll().find((c) => c.id === id) || null;
        }

        function getActive() {
          const id = getActiveId();
          if (!id) return null;
          return get(id);
        }

        function update(id, updates) {
          const conversations = loadAll();
          const idx = conversations.findIndex((c) => c.id === id);
          if (idx === -1) return null;
          conversations[idx] = {
            ...conversations[idx],
            ...updates,
            updatedAt: new Date().toISOString(),
          };
          saveAll(conversations);
          return conversations[idx];
        }

        function remove(id) {
          let conversations = loadAll();
          conversations = conversations.filter((c) => c.id !== id);
          saveAll(conversations);
          // If we deleted the active one, switch to first available
          if (getActiveId() === id) {
            if (conversations.length > 0) {
              setActiveId(conversations[0].id);
            } else {
              localStorage.removeItem(ACTIVE_KEY);
            }
          }
          return conversations;
        }

        function rename(id, newTitle) {
          return update(id, { title: newTitle });
        }

        function addMessage(id, role, content) {
          const conv = get(id);
          if (!conv) return null;
          if (!conv.messages) conv.messages = [];
          conv.messages.push({
            role,
            content,
            timestamp: new Date().toISOString(),
          });
          // Auto-title from first user message
          if (
            role === 'user' &&
            conv.messages.filter((m) => m.role === 'user').length === 1 &&
            conv.title === 'New Chat'
          ) {
            conv.title = content.slice(0, 40) + (content.length > 40 ? '…' : '');
          }
          return update(id, { messages: conv.messages, title: conv.title });
        }

        function updateLastAssistantMessage(id, content) {
          const conv = get(id);
          if (!conv) return null;
          for (let i = conv.messages.length - 1; i >= 0; i--) {
            if (conv.messages[i].role === 'assistant') {
              conv.messages[i].content = content;
              break;
            }
          }
          return update(id, { messages: conv.messages });
        }

        function clearAll() {
          localStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem(ACTIVE_KEY);
        }

        // ---- Export / Import ----
        function exportAll() {
          const conversations = loadAll();
          const blob = new Blob([JSON.stringify(conversations, null, 2)], {
            type: 'application/json',
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `ai-chat-export-${new Date().toISOString().slice(0, 10)}.json`;
          a.click();
          URL.revokeObjectURL(url);
        }

        function exportOne(id) {
          const conv = get(id);
          if (!conv) return;
          const blob = new Blob([JSON.stringify(conv, null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `chat-${conv.title.replace(/[^a-z0-9]/gi, '_').slice(0, 30)}.json`;
          a.click();
          URL.revokeObjectURL(url);
        }

        function importFromJSON(jsonString) {
          try {
            const data = JSON.parse(jsonString);
            const conversations = loadAll();

            if (Array.isArray(data)) {
              // Multiple conversations
              data.forEach((conv) => {
                if (conv.id && conv.messages) {
                  conv.id = generateId(); // Avoid conflicts
                  conversations.unshift(conv);
                }
              });
            } else if (data.id && data.messages) {
              // Single conversation
              data.id = generateId();
              conversations.unshift(data);
            } else {
              throw new Error('Invalid format');
            }

            saveAll(conversations);
            return true;
          } catch (err) {
            console.error('Import error:', err);
            return false;
          }
        }

        // ---- Render Sidebar ----
        function renderList(onSwitch, onDelete) {
          const listEl = document.getElementById('conversation-list');
          const conversations = loadAll();
          const activeId = getActiveId();

          listEl.innerHTML = '';

          if (conversations.length === 0) {
            listEl.innerHTML = `
        <div style="padding:24px 16px;text-align:center;color:var(--color-text-muted);font-size:var(--text-sm);">
          No conversations yet.<br>Click <strong>+ New</strong> to start.
        </div>`;
            return;
          }

          conversations.forEach((conv) => {
            const item = document.createElement('div');
            item.className = 'conversation-item' + (conv.id === activeId ? ' active' : '');
            item.dataset.id = conv.id;

            item.innerHTML = `
        <span class="conv-title" title="${conv.title}">${conv.title}</span>
        <div class="conv-actions">
          <button class="conv-rename" title="Rename">✎</button>
          <button class="conv-delete" title="Delete">✕</button>
        </div>
      `;

            // Click to switch
            item.addEventListener('click', (e) => {
              if (e.target.closest('.conv-actions')) return;
              setActiveId(conv.id);
              if (onSwitch) onSwitch(conv.id);
            });

            // Rename
            item.querySelector('.conv-rename').addEventListener('click', (e) => {
              e.stopPropagation();
              const newTitle = prompt('Rename conversation:', conv.title);
              if (newTitle && newTitle.trim()) {
                rename(conv.id, newTitle.trim());
                renderList(onSwitch, onDelete);
                if (conv.id === activeId) {
                  document.getElementById('chat-title').textContent = newTitle.trim();
                }
              }
            });

            // Delete
            item.querySelector('.conv-delete').addEventListener('click', (e) => {
              e.stopPropagation();
              if (confirm('Delete this conversation?')) {
                remove(conv.id);
                if (onDelete) onDelete(conv.id);
                renderList(onSwitch, onDelete);
              }
            });

            listEl.appendChild(item);
          });
        }

        return {
          create,
          get,
          getActive,
          getActiveId,
          setActiveId,
          update,
          remove,
          rename,
          addMessage,
          updateLastAssistantMessage,
          clearAll,
          loadAll,
          exportAll,
          exportOne,
          importFromJSON,
          renderList,
        };
      })();

      // ============================================================
      // chat.js — Chat UI Rendering, Streaming, Markdown, Typing
      // ============================================================

      const Chat = (() => {
        let currentAbort = null;
        let isGenerating = false;
        let streamedContent = '';

        // ---- DOM ----
        function getEls() {
          return {
            container: document.getElementById('messages-container'),
            welcome: document.getElementById('welcome-state'),
            input: document.getElementById('message-input'),
            btnSend: document.getElementById('btn-send'),
            btnStop: document.getElementById('btn-stop'),
            tokenCount: document.getElementById('token-count'),
            chatTitle: document.getElementById('chat-title'),
          };
        }

        // ---- Markdown Parser (lightweight) ----
        function parseMarkdown(text, isInternal = false) {
          if (!text) return '';

          let html = text;

          // Escape HTML first (but preserve think tags for extraction)
          html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

          // Restore think tags from escaped versions
          html = html.replace(/&lt;think&gt;/g, '<think>').replace(/&lt;\/think&gt;/g, '</think>');

          // Extract reasoning (think blocks)
          html = html.replace(/<think>([\s\S]*?)<\/think>/g, (_, thinking) => {
            const parsedThinking = parseMarkdown(thinking.trim(), true);
            return `<details class="thinking-panel">
                <summary>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                    Reasoning Process
                </summary>
                <div class="thinking-content">${parsedThinking}</div>
            </details>`;
          });

          // Handle unclosed think tags (during streaming)
          html = html.replace(/<think>([\s\S]*)$/g, (_, thinking) => {
            const parsedThinking = parseMarkdown(thinking.trim(), true);
            return `<details class="thinking-panel" open>
                <summary>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    Thinking...
                </summary>
                <div class="thinking-content">${parsedThinking}</div>
            </details>`;
          });

          // Code blocks (```lang\n...\n```)
          html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
            const langLabel = lang || 'code';
            const isWeb = ['html', 'css', 'js', 'javascript'].includes(lang.toLowerCase());
            const previewBtn = isWeb
              ? `<button onclick="App.previewCode(this)" class="btn-copy-code" style="margin-right:8px; background:var(--color-accent); border-color:var(--color-accent); color:#fff;">Preview Artifact</button>`
              : '';
            const escapedCode = code
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .trim();
            return `<div class="code-block-header"><span>${langLabel}</span><div style="display:flex;">${previewBtn}<button onclick="Chat.copyCode(this)" class="btn-copy-code">Copy</button></div></div><pre><code>${escapedCode}</code></pre>`;
          });

          // Inline code
          html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

          // Bold
          html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

          // Italic
          html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');

          // Headings
          html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
          html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
          html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

          // Unordered lists
          html = html.replace(/^[*-] (.+)$/gm, '<li>$1</li>');
          html = html.replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>');

          // Ordered lists
          html = html.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');

          // Links
          html = html.replace(
            /\[([^\]]+)\]\(([^)]+)\)/g,
            '<a href="$2" target="_blank" rel="noopener">$1</a>',
          );

          // Line breaks → paragraphs
          html = html.replace(/\n\n/g, '</p><p>');
          html = html.replace(/\n/g, '<br>');

          // Wrap in paragraph if not already wrapped (skip for internal parsing to prevent duplicate p tags inside details)
          if (
            !isInternal &&
            !html.startsWith('<h') &&
            !html.startsWith('<ul') &&
            !html.startsWith('<ol') &&
            !html.startsWith('<div') &&
            !html.startsWith('<pre') &&
            !html.startsWith('<details')
          ) {
            html = '<p>' + html + '</p>';
          }

          return html;
        }

        // ---- Copy Code ----
        function copyCode(btn) {
          const pre = btn.closest('.code-block-header').nextElementSibling;
          const text = pre?.textContent || '';
          navigator.clipboard.writeText(text).then(() => {
            btn.textContent = 'Copied!';
            setTimeout(() => {
              btn.textContent = 'Copy';
            }, 2000);
          });
        }

        // ---- Render Messages ----
        function renderMessages(conversationId) {
          const els = getEls();
          const conv = Conversations.get(conversationId);

          if (!conv || conv.messages.length === 0) {
            els.welcome.classList.remove('hidden');
            els.container.innerHTML = '';
            els.container.appendChild(els.welcome);
            els.chatTitle.textContent = conv?.title || 'New Chat';
            return;
          }

          els.welcome.classList.add('hidden');
          els.chatTitle.textContent = conv.title;

          // Build messages HTML
          let html = '';
          conv.messages.forEach((msg, idx) => {
            const isUser = msg.role === 'user';
            const avatarLetter = isUser ? 'U' : 'AI';
            const roleLabel = isUser ? 'You' : 'Assistant';
            const bodyHtml = isUser ? escapeHtml(msg.content) : parseMarkdown(msg.content);
            const readAloudBtn =
              !isUser && window.speechSynthesis
                ? `<button onclick="Chat.readAloud(this, ${idx})">🔊 Read</button>`
                : '';

            html += `
        <div class="message ${msg.role}" data-index="${idx}">
          <div class="message-avatar">${avatarLetter}</div>
          <div class="message-content">
            <div class="message-role">${roleLabel}</div>
            <div class="message-body">${bodyHtml}</div>
            <div class="message-actions">
              <button onclick="Chat.copyMessage(${idx})">📋 Copy</button>
              ${readAloudBtn}
              ${!isUser ? `<button onclick="Chat.regenerate()">🔄 Regenerate</button>` : ''}
            </div>
          </div>
        </div>
      `;
          });

          els.container.innerHTML = html;
          scrollToBottom();
        }

        function escapeHtml(text) {
          const div = document.createElement('div');
          div.textContent = text;
          return div.innerHTML.replace(/\n/g, '<br>');
        }

        // ---- Copy Message ----
        function copyMessage(idx) {
          const conv = Conversations.getActive();
          if (!conv || !conv.messages[idx]) return;
          navigator.clipboard.writeText(conv.messages[idx].content).then(() => {
            Toast.show('Message copied!', 'success');
          });
        }

        // ---- Read Aloud TTS ----
        function readAloud(btn, idx) {
          if (!window.speechSynthesis) return;

          window.speechSynthesis.cancel(); // Stop any current speech

          if (btn.textContent.includes('Stop')) {
            btn.innerHTML = '🔊 Read';
            btn.classList.remove('mic-recording');
            return;
          }

          const conv = Conversations.getActive();
          if (!conv || !conv.messages[idx]) return;

          // Strip markdown, thinking blocks, and code for speech
          let text = conv.messages[idx].content
            .replace(/<think>[\s\S]*?<\/think>/g, '') // remove think blocks
            .replace(/```[\s\S]*?```/g, 'Code block omitted.'); // replace code blocks

          // Strip other basic markdown
          text = text.replace(/[*_~`#]/g, '');

          const utterance = new SpeechSynthesisUtterance(text);

          utterance.onstart = () => {
            btn.innerHTML = '⏹ Stop';
            btn.classList.add('mic-recording');
          };
          utterance.onend = () => {
            btn.innerHTML = '🔊 Read';
            btn.classList.remove('mic-recording');
          };
          utterance.onerror = () => {
            btn.innerHTML = '🔊 Read';
            btn.classList.remove('mic-recording');
          };

          window.speechSynthesis.speak(utterance);
        }

        // ---- Scroll ----
        function scrollToBottom() {
          const container = document.getElementById('messages-container');
          requestAnimationFrame(() => {
            container.scrollTop = container.scrollHeight;
          });
        }

        // ---- Typing Indicator ----
        function showTyping() {
          const els = getEls();
          const existing = document.getElementById('typing-indicator');
          if (existing) return;

          const div = document.createElement('div');
          div.id = 'typing-indicator';
          div.className = 'message assistant';
          div.innerHTML = `
      <div class="message-avatar">AI</div>
      <div class="message-content">
        <div class="message-role">Assistant</div>
        <div class="typing-indicator">
          <div class="dot"></div>
          <div class="dot"></div>
          <div class="dot"></div>
        </div>
      </div>
    `;
          els.container.appendChild(div);
          scrollToBottom();
        }

        function hideTyping() {
          const el = document.getElementById('typing-indicator');
          if (el) el.remove();
        }

        // ---- Streaming Message ----
        function showStreamingMessage() {
          const els = getEls();
          hideTyping();

          const div = document.createElement('div');
          div.id = 'streaming-message';
          div.className = 'message assistant';
          div.innerHTML = `
      <div class="message-avatar">AI</div>
      <div class="message-content">
        <div class="message-role">Assistant</div>
        <div class="message-body" id="streaming-body"></div>
      </div>
    `;
          els.container.appendChild(div);
          scrollToBottom();
        }

        function appendStreamToken(token) {
          streamedContent += token;
          const body = document.getElementById('streaming-body');
          if (body) {
            body.innerHTML = parseMarkdown(streamedContent);
            scrollToBottom();
          }
        }

        function finalizeStream() {
          const el = document.getElementById('streaming-message');
          if (el) el.remove();
        }

        // ---- File Attachments (Local RAG) ----
        let currentAttachments = [];

        function addAttachment(file, content) {
          currentAttachments.push({ name: file.name, content: content });
          renderAttachments();
        }

        function removeAttachment(index) {
          currentAttachments.splice(index, 1);
          renderAttachments();
        }

        function renderAttachments() {
          const container = document.getElementById('attachment-preview');
          if (!container) return;
          container.innerHTML = currentAttachments
            .map(
              (att, i) => `
            <div class="attachment-item">
                <span>📎 ${att.name}</span>
                <span class="remove" onclick="Chat.removeAttachment(${i})">✕</span>
            </div>
        `,
            )
            .join('');
        }

        function clearAttachments() {
          currentAttachments = [];
          renderAttachments();
        }

        // ---- Send Message ----
        async function send() {
          const els = getEls();
          let text = els.input.value.trim();
          if ((!text && currentAttachments.length === 0) || isGenerating) return;

          // Inject attachments into user text
          if (currentAttachments.length > 0) {
            let attContext = '\\n\\n[Attached Files Context:]\\n';
            currentAttachments.forEach((att) => {
              attContext += `--- File: ${att.name} ---\\n${att.content}\\n`;
            });
            text += attContext;
            clearAttachments();
          }

          const activeId = Conversations.getActiveId();
          if (!activeId) {
            // Create new conversation if none exists
            const conv = Conversations.create();
            App.switchConversation(conv.id);
          }

          const convId = Conversations.getActiveId();

          // Add user message
          Conversations.addMessage(convId, 'user', text);
          els.input.value = '';
          els.input.style.height = 'auto';
          updateTokenCount('');
          document.getElementById('tps-count').textContent = '';

          // Re-render
          renderMessages(convId);

          // Track User Message Analytics
          const tokenEstimate = Math.ceil(text.length / 4); // Very rough estimate
          Analytics.trackMessage(true, tokenEstimate);

          // Build messages array for API
          const conv = Conversations.get(convId);
          const apiMessages = [];

          // System prompt
          if (conv.systemPrompt) {
            apiMessages.push({ role: 'system', content: conv.systemPrompt });
          }

          // Conversation history
          conv.messages.forEach((m) => {
            apiMessages.push({ role: m.role, content: m.content });
          });

          // Advanced Feature Instructions
          const isResearch = document
            .getElementById('btn-toggle-research')
            ?.classList.contains('active');
          const isWeb = document.getElementById('btn-toggle-web')?.classList.contains('active');
          const isMulti = document.getElementById('btn-toggle-multi')?.classList.contains('active');

          if (isResearch || isWeb || isMulti) {
            let extra =
              '\n\n[System Note: The user has enabled the following advanced features for this request:\n';

            if (isResearch) {
              const settings = Settings.load();
              const speed = settings.researchSpeed !== undefined ? settings.researchSpeed : 50;
              const depth = settings.crawlDepth !== undefined ? settings.crawlDepth : 5;
              const modeDesc =
                speed < 30
                  ? 'Extremely Slow, Methodical, and Deep'
                  : speed > 70
                    ? 'Fast, Summary-focused, and Quick'
                    : 'Balanced';
              extra += `- Advanced Research: Conduct a deep dive analysis. Mode: ${modeDesc}. Scrutinize up to ${depth} conceptual angles or sources.\n`;
            }

            if (isWeb) {
              try {
                const originalText = text
                  .replace(/\[Attached Files Context:\][\s\S]*$/g, '')
                  .trim();
                const query = encodeURIComponent(originalText.substring(0, 100)); // limit search text
                if (query) {
                  Toast.show('Fetching live data...', 'info', 2000);
                  const res = await fetch(
                    `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${query}&utf8=&format=json&origin=*`,
                  );
                  const data = await res.json();
                  if (data.query && data.query.search.length > 0) {
                    const snippets = data.query.search
                      .slice(0, 3)
                      .map(s => {
                        const clean = s.snippet.replace(/<[^>]+>/g, '');
                        return clean;
                      })
                      .join(' | ');
                    extra += `- Real-Time Web Search Findings: ${snippets}\n`;
                  } else {
                    extra += '- Real-Time Web Search: No immediate results found for the query.\n';
                  }
                } else {
                  extra += '- Web Search enabled.\n';
                }
              } catch {
                extra += '- Web Search Error: Could not fetch real-time data.\n';
              }
            }

            if (isMulti) {
              const settings = Settings.load();
              const modelToCombine = settings.multiModelPrimary || 'an expert model';
              extra += `- Multi-Model Synthesis: Synthesize insights as if combining knowledge from several specialized expert models, heavily weighting the perspective of ${modelToCombine}.\n`;
            }
            extra += 'Please adjust your response accordingly.]';

            // Append to the last user message in the API call only (don't save to history)
            if (apiMessages.length > 0 && apiMessages[apiMessages.length - 1].role === 'user') {
              apiMessages[apiMessages.length - 1].content += extra;
            }
          }

          // Start streaming
          setGenerating(true);
          showTyping();
          streamedContent = '';
          document.getElementById('tps-count').textContent = '';

          // Add placeholder assistant message
          Conversations.addMessage(convId, 'assistant', '');

          let startTime = Date.now();
          let tokenCount = 0;

          currentAbort = await API.sendMessageStream(
            apiMessages,
            {
              onToken: (token) => {
                if (!document.getElementById('streaming-body')) {
                  showStreamingMessage();
                  startTime = Date.now(); // reset start time when first token arrives
                }
                appendStreamToken(token);

                // TPS Calculation
                tokenCount++;
                const elapsed = (Date.now() - startTime) / 1000;
                if (elapsed > 0) {
                  const tps = (tokenCount / elapsed).toFixed(1);
                  document.getElementById('tps-count').textContent = `⚡ ${tps} tps`;
                }

                // Save incrementally
                Conversations.updateLastAssistantMessage(convId, streamedContent);
              },
              onDone: () => {
                finalizeStream();
                hideTyping();
                setGenerating(false);
                Conversations.updateLastAssistantMessage(convId, streamedContent);
                renderMessages(convId);
                Conversations.renderList(
                  (id) => App.switchConversation(id),
                  (id) => App.onDeleteConversation(id),
                );
                Analytics.trackMessage(false, tokenCount); // Track response usage
              },
            },
            // onError
            (err) => {
              finalizeStream();
              hideTyping();
              setGenerating(false);

              // Remove empty assistant message
              const c = Conversations.get(convId);
              if (
                c &&
                c.messages.length > 0 &&
                c.messages[c.messages.length - 1].role === 'assistant' &&
                !c.messages[c.messages.length - 1].content
              ) {
                c.messages.pop();
                Conversations.update(convId, { messages: c.messages });
              }

              renderMessages(convId);
              Toast.show(`Error: ${err.message}`, 'error');
            },
          );
        }

        // ---- Regenerate ----
        async function regenerate() {
          const convId = Conversations.getActiveId();
          const conv = Conversations.get(convId);
          if (!conv || conv.messages.length < 2) return;

          // Remove last assistant message
          if (conv.messages[conv.messages.length - 1].role === 'assistant') {
            conv.messages.pop();
            Conversations.update(convId, { messages: conv.messages });
          }

          // Render without last message
          renderMessages(convId);

          // Re-build API messages
          const apiMessages = [];
          if (conv.systemPrompt) {
            apiMessages.push({ role: 'system', content: conv.systemPrompt });
          }
          conv.messages.forEach((m) => {
            apiMessages.push({ role: m.role, content: m.content });
          });

          // Send again
          setGenerating(true);
          showTyping();
          streamedContent = '';
          Conversations.addMessage(convId, 'assistant', '');

          currentAbort = await API.sendMessageStream(
            apiMessages,
            {},
            (token) => {
              if (!document.getElementById('streaming-body')) {
                showStreamingMessage();
              }
              appendStreamToken(token);
              Conversations.updateLastAssistantMessage(convId, streamedContent);
            },
            () => {
              finalizeStream();
              hideTyping();
              setGenerating(false);
              Conversations.updateLastAssistantMessage(convId, streamedContent);
              renderMessages(convId);
            },
            (err) => {
              finalizeStream();
              hideTyping();
              setGenerating(false);
              Toast.show(`Error: ${err.message}`, 'error');
            },
          );
        }

        // ---- Stop Generation ----
        function stop() {
          if (currentAbort) {
            currentAbort.abort();
            currentAbort = null;
          }
          finalizeStream();
          hideTyping();
          setGenerating(false);

          const convId = Conversations.getActiveId();
          if (streamedContent) {
            Conversations.updateLastAssistantMessage(convId, streamedContent);
          }
          renderMessages(convId);
          Toast.show('Generation stopped', 'info');
        }

        // ---- UI State ----
        function setGenerating(generating) {
          isGenerating = generating;
          const els = getEls();
          if (generating) {
            els.btnSend.classList.add('hidden');
            els.btnStop.style.display = 'flex';
            els.input.disabled = true;
          } else {
            els.btnSend.classList.remove('hidden');
            els.btnStop.style.display = 'none';
            els.input.disabled = false;
            els.input.focus();
          }
        }

        // ---- Token Counter (approximate) ----
        function updateTokenCount(text) {
          const count = Math.ceil((text || '').length / 4);
          const el = document.getElementById('token-count');
          if (el) el.textContent = `~${count} tokens`;
        }

        // ---- Auto-resize Input ----
        function autoResize(textarea) {
          textarea.style.height = 'auto';
          textarea.style.height = Math.min(textarea.scrollHeight, 160) + 'px';
        }

        return {
          renderMessages,
          send,
          stop,
          regenerate,
          copyMessage,
          copyCode,
          readAloud,
          updateTokenCount,
          autoResize,
          scrollToBottom,
          addAttachment,
          removeAttachment,
          isGenerating: () => isGenerating,
        };
      })();

      /* exported App, Toast, AppState */
      // ============================================================
      // app.js — Main Orchestrator, Keyboard Shortcuts, Toast System
      // ============================================================

      // ---- Application State ----
      const AppState = {
        isSidebarOpen: false,
        isSettingsOpen: false,
        isCheckingConnection: false,

        // Feature Toggles state
        features: {
          research: false,
          web: false,
          multiModel: false,
        },
      };

      // ---- Toast Notification System ----
      const Toast = (() => {
        const icons = {
          success: '✅',
          error: '❌',
          info: 'ℹ️',
          warning: '⚠️',
        };

        function show(message, type = 'info', duration = 4000) {
          const container = document.getElementById('toast-container');
          const toast = document.createElement('div');
          toast.className = `toast ${type}`;
          toast.innerHTML = `
      <div class="toast-body">
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
      </div>
      <div class="toast-progress" style="animation-duration:${duration}ms"></div>
    `;
          container.appendChild(toast);

          setTimeout(() => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
          }, duration);
        }

        return { show };
      })();

      // ---- App Module ----
      const App = (() => {
        // ---- Initialize everything ----
        function init() {
          Settings.init();
          Particles.init();
          Tools.init();
          Analytics.init();
          Shortcuts.init();
          Search.init();
          DragDrop.init();
          HealthMonitor.init();

          // Ensure at least one conversation exists
          if (Conversations.loadAll().length === 0) {
            Conversations.create();
          }

          // Render sidebar
          renderSidebar();

          // Load active conversation
          const activeId = Conversations.getActiveId();
          if (activeId) {
            Chat.renderMessages(activeId);
            const conv = Conversations.get(activeId);
            if (conv) {
              document.getElementById('chat-title').textContent = conv.title;
            }
          }

          // Wire up event listeners
          wireEvents();

          // Auto-check connection
          HealthMonitor.checkStatus();

          Toast.show('Welcome to Lumen AI! System online.', 'info');
        }

        // ---- Wire Events ----
        function wireEvents() {
          // Send button
          document.getElementById('btn-send').addEventListener('click', () => Chat.send());

          // Stop button
          document.getElementById('btn-stop').addEventListener('click', () => Chat.stop());

          // New Header Action Buttons
          document.getElementById('btn-search')?.addEventListener('click', Search.open);
          document.getElementById('btn-ai-tools')?.addEventListener('click', Tools.open);
          document.getElementById('btn-analytics')?.addEventListener('click', Analytics.open);
          document.getElementById('btn-shortcuts')?.addEventListener('click', Shortcuts.open);

          // Input field
          const input = document.getElementById('message-input');

          input.addEventListener('input', () => {
            Chat.autoResize(input);
            Chat.updateTokenCount(input.value);
          });

          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
              e.preventDefault();
              Chat.send();
            }
            // Regular Enter inserts newline (default behavior)
          });

          // Suggestion Chips
          document.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', () => {
              const prompt = chip.getAttribute('data-prompt');
              if (prompt) {
                const input = document.getElementById('message-input');
                input.value = prompt;
                Chat.autoResize(input);
                input.focus();
                // Optional: auto-send after a small delay
                // setTimeout(() => Chat.send(), 300);
              }
            });
          });

          // New Chat
          document.getElementById('btn-new-chat').addEventListener('click', () => {
            Conversations.create();
            Chat.renderMessages(Conversations.getActiveId());
            input.focus();
            if (window.innerWidth <= 640) toggleSidebar(false);
          });

          // Feature Toggles (Toolbar)
          const toolbarButtons = [
            { id: 'btn-toggle-research', key: 'research' },
            { id: 'btn-toggle-web', key: 'web' },
            { id: 'btn-toggle-multi', key: 'multiModel' },
          ];

          toolbarButtons.forEach((feature) => {
            const btn = document.getElementById(feature.id);
            if (btn) {
              btn.addEventListener('click', () => {
                AppState.features[feature.key] = !AppState.features[feature.key];
                btn.classList.toggle('active', AppState.features[feature.key]);

                if (feature.key === 'multiModel') {
                  const inlineSelect = document.getElementById('multi-model-select-inline');
                  if (inlineSelect) {
                    inlineSelect.style.display = AppState.features[feature.key] ? 'block' : 'none';
                  }
                }
              });
            }
          });

          // Export current conversation
          document.getElementById('btn-export').addEventListener('click', () => {
            const activeId = Conversations.getActiveId();
            if (activeId) {
              Conversations.exportOne(activeId);
              Toast.show('Conversation exported', 'success');
            }
          });

          // Import
          document.getElementById('btn-import').addEventListener('click', () => {
            document.getElementById('file-import').click();
          });

          // Attach (Local RAG)
          document.getElementById('btn-attach')?.addEventListener('click', () => {
            document.getElementById('file-attach').click();
          });

          document.getElementById('file-attach')?.addEventListener('change', async (e) => {
            for (const file of e.target.files) {
              try {
                const text = await file.text();
                Chat.addAttachment(file, text);
              } catch {
                Toast.show(`Could not read ${file.name}`, 'error');
              }
            }
            e.target.value = '';
          });

          // Voice Input (Speech Recognition)
          const btnMic = document.getElementById('btn-mic');
          if (btnMic) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SpeechRecognition) {
              const recognition = new SpeechRecognition();
              recognition.continuous = false;
              recognition.interimResults = false;

              recognition.onstart = () => {
                btnMic.classList.add('mic-recording');
                Toast.show('Listening...', 'info', 2000);
              };

              recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                const input = document.getElementById('message-input');
                input.value += (input.value ? ' ' : '') + transcript;
                Chat.autoResize(input);
                btnMic.classList.remove('mic-recording');
              };

              recognition.onerror = () => btnMic.classList.remove('mic-recording');
              recognition.onend = () => btnMic.classList.remove('mic-recording');

              btnMic.addEventListener('click', () => {
                if (btnMic.classList.contains('mic-recording')) {
                  recognition.stop();
                } else {
                  recognition.start();
                }
              });
            } else {
              btnMic.addEventListener('click', () =>
                Toast.show('Voice input not supported in this browser.', 'error'),
              );
            }
          }

          // Prompt Studio
          document.getElementById('btn-prompt-studio')?.addEventListener('click', openPromptStudio);
          document.getElementById('btn-close-prompt')?.addEventListener('click', () => {
            document.getElementById('prompt-modal').classList.remove('active');
            document.getElementById('prompt-overlay').classList.remove('active');
          });
          document.getElementById('prompt-overlay')?.addEventListener('click', () => {
            document.getElementById('prompt-modal').classList.remove('active');
            document.getElementById('prompt-overlay').classList.remove('active');
          });

          // Code Artifacts
          document.getElementById('btn-close-artifact')?.addEventListener('click', () => {
            document.getElementById('artifact-modal').classList.remove('active');
            document.getElementById('artifact-overlay').classList.remove('active');
          });
          document.getElementById('artifact-overlay')?.addEventListener('click', () => {
            document.getElementById('artifact-modal').classList.remove('active');
            document.getElementById('artifact-overlay').classList.remove('active');
          });
          document.getElementById('btn-artifact-open')?.addEventListener('click', () => {
            const iframe = document.getElementById('artifact-frame');
            if (!iframe.srcdoc) return;
            const win = window.open();
            win.document.write(iframe.srcdoc);
            win.document.close();
          });

          document.getElementById('file-import').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              const ok = Conversations.importFromJSON(reader.result);
              if (ok) {
                Toast.show('Conversations imported successfully', 'success');
                renderSidebar();
                const all = Conversations.loadAll();
                if (all.length > 0) {
                  switchConversation(all[0].id);
                }
              } else {
                Toast.show('Invalid import file format', 'error');
              }
            };
            reader.readAsText(file);
            e.target.value = '';
          });

          // Export all (from settings)
          document.getElementById('btn-export-all').addEventListener('click', () => {
            Conversations.exportAll();
            Toast.show('All conversations exported', 'success');
          });

          // Export Knowledge & Codebase (ZIP)
          document.getElementById('btn-export-zip')?.addEventListener('click', () => {
            exportProjectZip();
          });

          // Export Knowledge & Codebase (RAW/TXT)
          document.getElementById('btn-export-raw')?.addEventListener('click', () => {
            exportProjectRaw();
          });

          // Import from settings
          document.getElementById('btn-import-file').addEventListener('click', () => {
            document.getElementById('file-import').click();
          });

          // Clear all data
          document.getElementById('btn-clear-all').addEventListener('click', () => {
            if (confirm('Are you sure? This will delete ALL conversations and settings.')) {
              Conversations.clearAll();
              localStorage.removeItem('chatapp_settings');
              const conv = Conversations.create();
              switchConversation(conv.id);
              renderSidebar();
              Settings.init();
              Toast.show('All data cleared', 'warning');
            }
          });

          // Mobile menu
          document.getElementById('btn-menu').addEventListener('click', toggleSidebar);
          document.getElementById('sidebar-overlay').addEventListener('click', closeSidebar);

          // Keyboard shortcuts
          document.addEventListener('keydown', handleShortcuts);
        }

        // ---- Keyboard Shortcuts ----
        function handleShortcuts(e) {
          // Ctrl+N — New Chat
          if (e.ctrlKey && e.key === 'n') {
            e.preventDefault();
            const conv = Conversations.create();
            switchConversation(conv.id);
            Toast.show('New chat created', 'success');
          }

          // Ctrl+Shift+S — Settings
          if (e.ctrlKey && e.shiftKey && e.key === 'S') {
            e.preventDefault();
            if (Settings.isOpen()) {
              Settings.close();
            } else {
              Settings.open();
            }
          }

          // Escape — Close panels
          if (e.key === 'Escape') {
            if (Settings.isOpen()) {
              Settings.close();
            }
            closeSidebar();
          }
        }

        // ---- Switch Conversation ----
        function switchConversation(id) {
          Conversations.setActiveId(id);
          Chat.renderMessages(id);
          renderSidebar();
          closeSidebar();

          const conv = Conversations.get(id);
          if (conv) {
            document.getElementById('chat-title').textContent = conv.title;
          }
        }

        // ---- Delete Conversation Handler ----
        function onDeleteConversation() {
          const all = Conversations.loadAll();
          if (all.length > 0) {
            switchConversation(all[0].id);
          } else {
            const conv = Conversations.create();
            switchConversation(conv.id);
          }
          renderSidebar();
        }

        // ---- Render Sidebar ----
        function renderSidebar() {
          Conversations.renderList(
            (id) => switchConversation(id),
            (id) => onDeleteConversation(id),
          );
        }

        // ---- Mobile Sidebar ----
        function toggleSidebar() {
          document.getElementById('sidebar').classList.toggle('open');
          document.getElementById('sidebar-overlay').classList.toggle('active');
        }

        function closeSidebar() {
          document.getElementById('sidebar').classList.remove('open');
          document.getElementById('sidebar-overlay').classList.remove('active');
        }

        // ---- Auto Check Connection ----
        async function autoCheckConnection() {
          const settings = Settings.load();
          if (!settings.apiEndpoint) return;

          try {
            const result = await API.checkConnection();
            if (result.connected) {
              Settings.updateConnectionStatus(true, result.models.length);

              // Populate model dropdown if models found
              const select = document.getElementById('model-select');
              if (select && result.models.length > 0) {
                select.innerHTML = '<option value="">Select a model…</option>';
                result.models.forEach((m) => {
                  const opt = document.createElement('option');
                  opt.value = m.id;
                  opt.textContent = m.name;
                  select.appendChild(opt);
                });
                if (settings.model) {
                  select.value = settings.model;
                }
              }
            } else {
              Settings.updateConnectionStatus(false);
            }
          } catch (err) {
            console.error('Auto-check connection failed:', err);
            Settings.updateConnectionStatus(false);
          }
        }

        // ---- Export Project ZIP ----
        async function exportProjectZip() {
          try {
            const zip = new JSZip();
            Toast.show('Generating ZIP package...', 'info');

            // Files to include
            const files = ['index.html', 'index.css'];

            for (const filename of files) {
              try {
                const response = await fetch(filename);
                if (response.ok) {
                  const content = await response.text();
                  zip.file(filename, content);
                }
              } catch (err) {
                console.error(`Could not fetch ${filename}:`, err);
              }
            }

            // Include conversations data
            const convs = Conversations.loadAll();
            zip.file('conversations_backup.json', JSON.stringify(convs, null, 2));

            // Generate and download
            const blob = await zip.generateAsync({ type: 'blob' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ai-chatbot-knowledge-base-${new Date().toISOString().slice(0, 10)}.zip`;
            a.click();
            URL.revokeObjectURL(url);

            Toast.show('Knowledge & Codebase (.zip) exported!', 'success');
          } catch (err) {
            console.error('ZIP Error:', err);
            Toast.show('Failed to generate ZIP', 'error');
          }
        }

        async function exportProjectRaw() {
          try {
            Toast.show('Generating RAW code export...', 'info');
            let rawContent = 'AI CHATBOT — FULL CODEBASE EXPORT (RAW)\n';
            rawContent += 'Generated on: ' + new Date().toLocaleString() + '\n';
            rawContent +=
              'Description: This file contains all source code and chat history for the AI Chatbot project.\n';
            rawContent += '='.repeat(80) + '\n\n';

            const files = ['index.html', 'index.css'];

            for (const filename of files) {
              try {
                const response = await fetch(filename);
                if (response.ok) {
                  const content = await response.text();
                  rawContent += 'TITLE: ' + filename + '\n';
                  rawContent += 'CODE:\n' + '-'.repeat(40) + '\n';
                  rawContent += content + '\n';
                  rawContent += '-'.repeat(40) + '\n';
                  rawContent += '\n' + '='.repeat(80) + '\n\n';
                }
              } catch (err) {
                console.error(`Could not fetch ${filename}:`, err);
              }
            }

            // Include conversations data
            const convs = Conversations.loadAll();
            rawContent += 'TITLE: conversations_backup.json\n';
            rawContent += 'DATA:\n' + '-'.repeat(40) + '\n';
            rawContent += JSON.stringify(convs, null, 2) + '\n';
            rawContent += '-'.repeat(40) + '\n';
            rawContent += '\n' + '='.repeat(80) + '\n';

            const blob = new Blob([rawContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ai-chatbot-raw-export-${new Date().toISOString().slice(0, 10)}.txt`;
            a.click();
            URL.revokeObjectURL(url);

            Toast.show('RAW Codebase (.txt) exported!', 'success');
          } catch (err) {
            console.error('Raw Export Error:', err);
            Toast.show('Failed to generate RAW export', 'error');
          }
        }

        // ---- Prompt Studio ----
        function openPromptStudio() {
          const prompts = [
            {
              title: 'Expert Coder',
              desc: 'You are a senior software engineer. Write clean, modular, and well-documented code.',
              prompt:
                'You are a senior software engineer. Write clean, modular, and well-documented code. Explain your logic briefly before providing the code.',
            },
            {
              title: 'Creative Writer',
              desc: 'You are an imaginative storyteller. Use vivid imagery and compelling narrative.',
              prompt:
                'You are an imaginative storyteller. Use vivid imagery and compelling narrative. Focus on character development and world-building.',
            },
            {
              title: "ELI5 (Explain Like I'm 5)",
              desc: 'Explain complex concepts using simple words and analogies.',
              prompt:
                'Explain complex concepts using simple words and analogies. Do not use jargon. Pretend I am a 5 year old.',
            },
            {
              title: 'Data Analyst',
              desc: 'You are a data expert. Analyze the provided data and find patterns.',
              prompt:
                'You are a data expert. Analyze the provided data and find patterns. Format your results in clear tables or bullet points.',
            },
            {
              title: 'Code Reviewer',
              desc: 'Review the code for security, performance, and best practices.',
              prompt:
                'Review the provided code. Point out vulnerabilities, performance bottlenecks, and deviations from best practices. Suggest refactored versions.',
            },
          ];

          const list = document.getElementById('prompt-list');
          list.innerHTML = prompts
            .map(
              (p, i) => `
            <div class="prompt-card" onclick="App.applyPrompt(${i})">
                <div class="prompt-title">${p.title}</div>
                <div class="prompt-desc">${p.desc}</div>
            </div>
        `,
            )
            .join('');

          window._cachedPrompts = prompts;

          document.getElementById('prompt-modal').classList.add('active');
          document.getElementById('prompt-overlay').classList.add('active');
        }

        function applyPrompt(index) {
          if (!window._cachedPrompts) return;
          const p = window._cachedPrompts[index];
          const activeId = Conversations.getActiveId();
          if (activeId) {
            const conv = Conversations.get(activeId);
            conv.systemPrompt = p.prompt;
            Conversations.update(activeId, { systemPrompt: p.prompt });
            Toast.show(`System prompt updated to: ${p.title}`, 'success');
          }
          document.getElementById('prompt-modal').classList.remove('active');
          document.getElementById('prompt-overlay').classList.remove('active');
          // Also update settings panel if it's open
          const systemPromptInput = document.getElementById('system-prompt');
          if (systemPromptInput) systemPromptInput.value = p.prompt;
        }

        // ---- Code Artifact Preview ----
        function previewCode(btn) {
          const pre = btn.closest('.code-block-header').nextElementSibling;
          const code = pre?.textContent || '';

          const iframe = document.getElementById('artifact-frame');

          let htmlDoc = code;
          // Basic check if it's not a full HTML document
          if (
            !code.toLowerCase().includes('<!doctype html>') &&
            !code.toLowerCase().includes('<html>')
          ) {
            htmlDoc = `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>body { font-family: system-ui, sans-serif; padding: 20px; }</style>
                </head>
                <body>
                    ${code}
                </body>
                </html>
            `;
          }

          iframe.srcdoc = htmlDoc;

          document.getElementById('artifact-modal').classList.add('active');
          document.getElementById('artifact-overlay').classList.add('active');
        }

        return {
          init,
          switchConversation,
          onDeleteConversation,
          renderSidebar,
          exportProjectZip,
          exportProjectRaw,
          applyPrompt,
          previewCode,
        };
      })();

      // ---- Boot ----
      document.addEventListener('DOMContentLoaded', App.init);