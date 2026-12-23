// ============================================
// JPARAISO DIGITAL SOLUTIONS - MAIN APPLICATION
// ============================================
// Assembly Sequence hero + existing sections
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  
  // --- Chatbot ---
  const initChatbot = () => {
    const btn = document.getElementById('chatbot-btn');
    const windowEl = document.getElementById('chatbot-window');
    const closeBtn = document.getElementById('chatbot-close');
    const messagesEl = document.getElementById('chatbot-messages');
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    
    if (!btn || !windowEl || !closeBtn || !messagesEl || !input || !sendBtn) return;
    
    const WEBHOOK_URL = 'https://hook.eu1.make.com/3dd6boaspbizge9nppmg3ov5j42baojg';
    const MESSENGER_URL = 'https://m.me/jommel.paraisotumbokon';
    const MAX_BOT_REPLIES = 5;
    const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const COOLDOWN_MS = 3000;
    const MAX_CHARS = 300;
    let botReplyCount = Number(sessionStorage.getItem('jp_bot_replies')) || 0;
    let handoffShown = false;
    let lastSentAt = 0;
    input.maxLength = MAX_CHARS;
    
    // Show chat head after 10 seconds
    setTimeout(() => {
      btn.classList.add('is-visible');
    }, 10000);
    
    // Open / close chat
    const openChat = () => {
      windowEl.classList.remove('is-open');
      void windowEl.offsetWidth;
      windowEl.classList.add('is-open');
      btn.classList.add('is-open');
      
      if (!handoffShown && !isTouchDevice) {
        input.focus();
      }
    };
    
    const closeChat = () => {
      windowEl.classList.remove('is-open');
      btn.classList.remove('is-open');
    };
    
    closeBtn.addEventListener('click', closeChat);
    
    // ESC closes chat
    document.addEventListener('keydown', (e) => {
      if (
        e.key === 'Escape' &&
        windowEl.classList.contains('is-open')
      ) {
        closeChat();
      }
    });
    
        // Draggable chat head
        let isDragging = false;
        let hasDragged = false;
        let hideTimer;
        let startX = 0;
        let startY = 0;
        let startLeft = 0;
        let startTop = 0;
        
        const dragThreshold = 5;
        
        const startDrag = (e) => {
          if (btn.classList.contains('is-open')) return;
          
          const point = e.touches ? e.touches[0] : e;
          const rect = btn.getBoundingClientRect();
          
          isDragging = true;
          hasDragged = false;
          
          startX = point.clientX;
          startY = point.clientY;
          startLeft = rect.left;
          startTop = rect.top;
          
          btn.style.left = `${rect.left}px`;
          btn.style.top = `${rect.top}px`;
          btn.style.right = 'auto';
          btn.style.bottom = 'auto';
          
          btn.classList.add('is-dragging');
        };
        
        const drag = (e) => {
          if (!isDragging) return;
          
          const point = e.touches ? e.touches[0] : e;
          const deltaX = point.clientX - startX;
          const deltaY = point.clientY - startY;
          
          if (
            Math.abs(deltaX) > dragThreshold ||
            Math.abs(deltaY) > dragThreshold
          ) {
            hasDragged = true;
          }
          
          if (!hasDragged) return;
          
          if (e.cancelable) {
            e.preventDefault();
          }
          
          const rect = btn.getBoundingClientRect();
          const maxLeft = window.innerWidth - rect.width;
          const maxTop = window.innerHeight - rect.height;
          
          const nextLeft = Math.min(
            Math.max(0, startLeft + deltaX),
            maxLeft
          );
          
          const nextTop = Math.min(
            Math.max(0, startTop + deltaY),
            maxTop
          );
          
          btn.style.left = `${nextLeft}px`;
          btn.style.top = `${nextTop}px`;
        };
        
        const endDrag = () => {
          if (!isDragging) return;
          
          isDragging = false;
          btn.classList.remove('is-dragging');
          
          if (hasDragged) {
            setTimeout(() => {
              hasDragged = false;
            }, 50);
          }
        };
        
        btn.addEventListener('mousedown', startDrag);
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', endDrag);
        
        btn.addEventListener('touchstart', startDrag, { passive: true });
        document.addEventListener('touchmove', drag, { passive: false });
        document.addEventListener('touchend', endDrag);
        
    const dismissBtn = document.getElementById('chatbot-dismiss');
    
    const showDismiss = () => {
      btn.classList.add('show-dismiss');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        btn.classList.remove('show-dismiss');
      }, 5000);
    };
    
    if (dismissBtn) {
      dismissBtn.addEventListener('mousedown', (e) => e.stopPropagation());
      dismissBtn.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
      
      dismissBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        clearTimeout(hideTimer);
        btn.classList.remove('is-visible', 'show-dismiss');
      });
    }
    
    btn.addEventListener('click', (e) => {
      if (hasDragged) {
        e.preventDefault();
        return;
      }
      
      if (isTouchDevice && !btn.classList.contains('show-dismiss')) {
        showDismiss();
        return;
      }
      
      clearTimeout(hideTimer);
      btn.classList.remove('show-dismiss');
      openChat();
    });
    
    const addMessage = (text, type) => {
      const msg = document.createElement('div');
      msg.className = `chatbot-msg ${type}`;
      msg.textContent = text;
      messagesEl.appendChild(msg);
      messagesEl.scrollTop = messagesEl.scrollHeight;
    };
    
    const showMessengerHandoff = () => {
      if (handoffShown) return;
      
      handoffShown = true;
      
      const handoff = document.createElement('div');
      handoff.className = 'chatbot-handoff';
      
      handoff.innerHTML = `
        <p class="chatbot-handoff-title">
          Want to continue the conversation?
        </p>
      
        <p class="chatbot-handoff-text">
          Chat directly with JP on Messenger.
        </p>
      
        <a
          href="${MESSENGER_URL}"
          target="_blank"
          rel="noopener noreferrer"
          class="chatbot-messenger-link"
        >
          CONTINUE ON MESSENGER ↗
        </a>
      `;
      
      messagesEl.appendChild(handoff);
      messagesEl.scrollTop = messagesEl.scrollHeight;
      
      input.disabled = true;
      sendBtn.disabled = true;
      input.placeholder = 'Continue on Messenger';
    };
    
    const sendMessage = async () => {
      if (handoffShown) return;
      
      const text = input.value.trim();
      
      if (!text) return;
      
      // rate limit: one message every few seconds
      if (Date.now() - lastSentAt < COOLDOWN_MS) return;
      lastSentAt = Date.now();
      
      addMessage(text.slice(0, MAX_CHARS), 'user');
      
      input.value = '';
      input.disabled = true;
      sendBtn.disabled = true;
      
      try {
        const response = await fetch(WEBHOOK_URL, {
          method: 'POST',
          
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          
          body: JSON.stringify({
            message: text.slice(0, MAX_CHARS)
          })
        });
        
        if (!response.ok) {
          const errorData = await response.text();
          
          console.error(
            'Response error:',
            errorData
          );
          
          throw new Error(
            `HTTP ${response.status}`
          );
        }
        
        const data = await response.json();
        
        const reply =
        data.reply ||
        data.message ||
        data.text ||
        'Sorry, I could not process that.';
        
        addMessage(reply, 'bot');
        
        botReplyCount++;
        sessionStorage.setItem('jp_bot_replies', String(botReplyCount));
        
        if (botReplyCount >= MAX_BOT_REPLIES) {
          showMessengerHandoff();
        }
        
      } catch (err) {
        console.error(
          'Fetch error:',
          err
        );
        
        addMessage(
          'Something went wrong. Please try again or email jparaiso.digital@gmail.com',
          'bot'
        );
      }
      
      if (!handoffShown) {
        input.disabled = false;
        sendBtn.disabled = false;
        if (!isTouchDevice) {
          input.focus();
        }
      }
    };
    
    sendBtn.addEventListener(
      'click',
      sendMessage
    );
    
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendMessage();
      }
    });
  };
  
  initChatbot();

  // --- helper ---
  const createEl = (tag, className, text) => {
    const el = document.createElement(tag);
    
    if (className) {
      el.className = className;
    }
    
    if (text) {
      el.textContent = text;
    }
    
    return el;
  };
  
  // ============================================
  // THEME CONTROLLER
  // ============================================
  
  let matrixRainActive = false;
  let matrixAnimationFrame = null;
  
  const updateThemeToggles = () => {
    const isMatrix =
    document.body.classList.contains('matrix-mode');
    
    document
    .querySelectorAll('.theme-toggle')
    .forEach((toggle) => {
      toggle.classList.toggle('is-matrix', isMatrix);
      
      toggle.setAttribute(
        'aria-pressed',
        String(isMatrix)
      );
      
      toggle.setAttribute(
        'aria-label',
        isMatrix
        ? 'Switch to light mode'
        : 'Switch to Matrix mode'
      );
    });
  };
  
  const stopMatrixRain = () => {
    matrixRainActive = false;
    
    if (matrixAnimationFrame) {
      cancelAnimationFrame(matrixAnimationFrame);
      matrixAnimationFrame = null;
    }
    
    const canvas =
    document.getElementById('matrix-canvas');
    
    if (canvas) {
      canvas.style.opacity = '0';
      
      setTimeout(() => {
        canvas.remove();
      }, 500);
    }
  };
  
  const setTheme = (mode) => {
    const useMatrix =
    mode === 'matrix';
    
    document.body.classList.toggle(
      'matrix-mode',
      useMatrix
    );
    
    if (useMatrix) {
      startMatrixRain();
    } else {
      stopMatrixRain();
    }
    
    updateThemeToggles();
  };
  
  const toggleTheme = () => {
    const isMatrix =
    document.body.classList.contains('matrix-mode');
    
    setTheme(
      isMatrix
      ? 'light'
      : 'matrix'
    );
  };
  
  const initThemeToggle = () => {
    document
    .querySelectorAll('.theme-toggle')
    .forEach((toggle) => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        toggleTheme();
      });
    });
    
    updateThemeToggles();
  };
  
  // --- navigation ---
  const renderNav = () => {
    
    const navLinks = document.getElementById('nav-links');
    const toggle = document.getElementById('nav-toggle');
    
    // Build main links
    config.nav.forEach(item => {
      
      const a = createEl('a', '', item.label);
      
      a.href = item.href;
      
      // Contact stays on desktop,
      // but will be hidden inside mobile hamburger
      if (item.label.toLowerCase() === 'contact') {
        a.classList.add('nav-contact-link');
      }
      
      a.addEventListener('click', () => {
        closeMenu();
      });
      
      navLinks.appendChild(a);
      
    });
    
    
    // =========================================
    // MOBILE MENU FOOTER
    // =========================================
    
    const menuFooter = document.createElement('div');
    
    menuFooter.className = 'nav-menu-footer';
    
    menuFooter.innerHTML = `
    
    <p class="nav-menu-tagline">
      Full Stack Development &amp; Digital Solutions
    </p>
    
    <div class="nav-menu-divider"></div>
    
    <div class="nav-menu-contact">
    
      <a
        href="mailto:jparaiso.digital@gmail.com"
        class="nav-menu-email"
      >
        jparaiso.digital@gmail.com
      </a>
    
      <a
        href="tel:+639241135071"
        class="nav-menu-phone"
      >
        +63 924 113 5071
      </a>
    
    </div>
    
    <div class="nav-menu-divider"></div>
    
    <div class="nav-menu-socials">

  <a
    href="https://github.com/jparaisodigital"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <img
      src="assets/images/socials/github.svg"
      alt=""
    >
  </a>

  <a
    href="https://www.instagram.com/jparaiso___/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <img
      src="assets/images/socials/instagram.svg"
      alt=""
    >
  </a>

  <a
    href="https://www.facebook.com/jommel.paraisotumbokon"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    <img
      src="assets/images/socials/facebook.svg"
      alt=""
    >
  </a>

  <a
    href="https://t.me/Jparaiso17"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Telegram"
  >
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.141.12.098.153.23.169.331.016.1.036.33.02.51z"/>
    </svg>
  </a>

</div>
    
  `;
    
    navLinks.appendChild(menuFooter);
    
    
    // =========================================
    // OPEN / CLOSE HELPERS
    // =========================================
    
    const openMenu = () => {
      
      navLinks.classList.add('active');
      
      toggle.classList.add('active');
      
      document.body.style.overflow = 'hidden';
      
    };
    
    
    const closeMenu = () => {
      
      navLinks.classList.remove('active');
      
      toggle.classList.remove('active');
      
      document.body.style.overflow = '';
      
    };
    
    
    toggle.addEventListener('click', () => {
      
      if (navLinks.classList.contains('active')) {
        
        closeMenu();
        
      } else {
        
        openMenu();
        
      }
      
    });
    
    
    // Escape key
    document.addEventListener('keydown', (e) => {
      
      if (
        e.key === 'Escape' &&
        navLinks.classList.contains('active')
      ) {
        
        closeMenu();
        
      }
      
    });
    
    
    // Close on resize to desktop
    window.addEventListener('resize', () => {
      
      if (
        window.innerWidth > 768 &&
        navLinks.classList.contains('active')
      ) {
        
        closeMenu();
        
      }
      
    });
    
  };
  
  // --- hero text (prepared for letter assembly) ---
  const renderHero = () => {
    const titleEl = document.querySelector('.hero-title');
    const tagline = config.site.tagline;
    
    titleEl.innerHTML = '';
    
    const lines = [
      'Properly built.',
      'Easily used.'
    ];
    
    lines.forEach((line, lineIndex) => {
      const lineSpan = createEl('span', 'hero-line');
      
      lineSpan.style.display = 'block';
      lineSpan.style.textAlign = 'center';
      
      const words = line.split(' ');
      
      words.forEach((word, wordIndex) => {
        const wordSpan = createEl('span', 'word');
        
        wordSpan.style.display = 'inline-block';
        wordSpan.style.whiteSpace = 'nowrap';
        
        word.split('').forEach((char) => {
          const letterSpan = createEl('span', 'letter');
          
          letterSpan.textContent = char;
          
          wordSpan.appendChild(letterSpan);
        });
        
        lineSpan.appendChild(wordSpan);
        
        // space between words
        if (wordIndex < words.length - 1) {
          const space = createEl('span', 'word-space');
          
          space.innerHTML = '&nbsp;';
          space.style.display = 'inline-block';
          
          lineSpan.appendChild(space);
        }
      });
      
      titleEl.appendChild(lineSpan);
      
      if (lineIndex < lines.length - 1) {
        const br = createEl(
          'span',
          'hero-line-gap'
        );
        
        br.style.display = 'block';
        br.style.height = '0.15em';
        
        titleEl.appendChild(br);
      }
    });
    
    document.querySelector(
      '.hero-subtitle'
    ).textContent = config.site.title;
  };
  
  // --- floating tools + assembly ---
  const renderTools = () => {
    const container =
    document.getElementById('tools-container');
    
    let svg =
    document.getElementById('wireframe');
    
    if (!svg) {
      svg =
      document.createElementNS(
        'http://www.w3.org/2000/svg',
        'svg'
      );
      
      svg.setAttribute(
        'class',
        'wireframe'
      );
      
      svg.setAttribute(
        'id',
        'wireframe'
      );
    }
    
    Array.from(
      container.children
    ).forEach(child => {
      if (child.id !== 'wireframe') {
        child.remove();
      }
    });
    
    if (!container.contains(svg)) {
      container.appendChild(svg);
    }
    
    const screenWidth =
    window.innerWidth;
    
    let device = 'desktop';
    
    if (screenWidth <= 768) {
      device = 'mobile';
    } else if (screenWidth <= 1024) {
      device = 'tablet';
    }
    
    config.tools.forEach((tool, index) => {
      const item = createEl(
        'div',
        'tool-item'
      );
      
      item.dataset.index = index;
      
      item.style.setProperty(
        '--parallax-x',
        '0px'
      );
      
      item.style.setProperty(
        '--parallax-y',
        '0px'
      );
      
      item.style.setProperty(
        '--orbit-x',
        '0px'
      );
      
      item.style.setProperty(
        '--orbit-y',
        '0px'
      );
      
      const pos =
      tool.position[device];
      
      const size =
      tool.size[device];
      
      item.style.left =
      `${pos.x}%`;
      
      item.style.top =
      `${pos.y}%`;
      
      item.style.width =
      `${size}px`;
      
      item.style.height =
      `${size}px`;
      
      const startX =
      (pos.x < 50 ? -120 : 120) +
      (Math.random() * 40 - 20);
      
      const startY =
      (pos.y < 50 ? -80 : 80) +
      (Math.random() * 30 - 15);
      
      item.style.setProperty(
        '--start-x',
        `${startX}px`
      );
      
      item.style.setProperty(
        '--start-y',
        `${startY}px`
      );
      
      item.style.setProperty(
        '--float-duration',
        `${tool.float.duration}s`
      );
      
      item.style.setProperty(
        '--float-delay',
        `${tool.float.delay}s`
      );
      
      item.style.setProperty(
        '--float-amplitude',
        `${tool.float.amplitude}px`
      );
      
      item.style.setProperty(
        '--float-drift-x',
        `${tool.float.driftX}px`
      );
      
      const inner =
      createEl('div', 'tool-inner');
      
      inner.style.setProperty(
        '--tool-color',
        tool.color
      );
      
      const img =
      createEl('img');
      
      img.src = tool.src;
      img.alt = tool.name;
      img.loading = 'lazy';
      
      const label =
      createEl(
        'span',
        'tool-label',
        tool.name
      );
      
      inner.appendChild(img);
      item.appendChild(inner);
      item.appendChild(label);
      
      container.appendChild(item);
    });
  };
  
  // --- Assembly Sequence Controller ---
  const runAssemblySequence = () => {
    const tools =
    document.querySelectorAll(
      '.tool-item'
    );
    
    const letters =
    document.querySelectorAll(
      '.hero-title .letter'
    );
    
    const svg =
    document.getElementById(
      'wireframe'
    );
    
    tools.forEach((tool, i) => {
      setTimeout(() => {
        tool.classList.add(
          'is-assembled'
        );
      }, 180 + i * 160);
    });
    
    const toolsInTime =
    180 +
    tools.length * 160 +
    200;
    
    setTimeout(() => {
      drawWireframe(
        tools,
        svg
      );
    }, toolsInTime);
    
    setTimeout(() => {
      letters.forEach((letter, i) => {
        setTimeout(() => {
          letter.classList.add(
            'is-in'
          );
        }, i * 38);
      });
    }, toolsInTime - 400);
    
    setTimeout(() => {
      tools.forEach(t =>
        t.classList.add(
          'is-orbiting'
        )
      );
      
      document.body.classList.add(
        'assembly-complete'
      );
    }, toolsInTime + 900);
  };
  
  // --- Wireframe lines between tools ---
  const drawWireframe = (tools, svg) => {
    if (!svg || tools.length < 2) {
      return;
    }
    
    svg.setAttribute(
      'width',
      window.innerWidth
    );
    
    svg.setAttribute(
      'height',
      window.innerHeight
    );
    
    svg.style.width = '100%';
    svg.style.height = '100%';
    
    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }
    
    const pairs = [
      [6, 1],
      [1, 4],
      [4, 8],
      [8, 0],
      [0, 5],
      [5, 3],
      [3, 9],
      [9, 7],
      [7, 10],
      [10, 2],
      [2, 6]
    ];
    
    const getCenter = (el) => {
      const r =
      el.getBoundingClientRect();
      
      return {
        x: r.left + r.width / 2,
        y: r.top + r.height / 2
      };
    };
    
    pairs.forEach(([a, b]) => {
      if (!tools[a] || !tools[b]) {
        return;
      }
      
      const p1 =
      getCenter(tools[a]);
      
      const p2 =
      getCenter(tools[b]);
      
      const line =
      document.createElementNS(
        'http://www.w3.org/2000/svg',
        'line'
      );
      
      line.setAttribute(
        'x1',
        p1.x
      );
      
      line.setAttribute(
        'y1',
        p1.y
      );
      
      line.setAttribute(
        'x2',
        p2.x
      );
      
      line.setAttribute(
        'y2',
        p2.y
      );
      
      line.style.strokeDasharray =
      '4 6';
      
      line.style.strokeDashoffset =
      '0';
      
      line.classList.add(
        'is-drawn'
      );
      
      svg.appendChild(line);
    });
  };
  
  // --- services: live demo + plain-language lines ---
  const renderServices = () => {
    const root = document.getElementById('services-grid');
    if (!root) return;

    const demo = createEl('div', 'svc-demo');
    demo.dataset.scene = config.services[0].scene;
    demo.innerHTML = `
      <div class="svc-browser">
        <div class="svc-bar"><i></i><i></i><i></i><span>yourshop.com</span></div>
        <div class="svc-page">
          <div class="svc-nav"><b class="svc-name"></b><small>Cart (2)</small></div>
          <div class="svc-hero"><h3>Fresh stock, every morning.</h3><p>Order by 3pm, ships today.</p></div>
          <div class="svc-products">
            <div><span class="svc-sw" style="background:#F2B632"></span>Coffee Beans<em>$18</em><u class="svc-stock" data-n="12"></u></div>
            <div><span class="svc-sw" style="background:#C8372D"></span>Canvas Tote<em>$24</em><u class="svc-stock" data-n="4"></u></div>
            <div><span class="svc-sw" style="background:#3E7B4F"></span>Soap Bar<em>$9</em><u class="svc-stock is-out" data-n="0"></u></div>
          </div>
          <div class="svc-orders">
            <span class="svc-orders-title">Orders</span>
            <p><b>#1042</b> Coffee Beans x2<em>new</em></p>
            <p><b>#1041</b> Soap Bar x1<em>paid</em></p>
          </div>
          <div class="svc-sheet"><span>Google Sheet</span> stock updates the page</div>
          <div class="svc-embed">
            <img class="svc-embed-poster" src="assets/images/projects/konbini-interior.webp" alt="Inside a 3D Japanese convenience store" loading="lazy">
            <button type="button" class="svc-embed-enter">Enter the store <svg class="svc-arrow" aria-hidden="true" width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"><path d="M1 6h19M15 1l5 5-5 5"/></svg></button>
            <button type="button" class="svc-embed-close" aria-label="Close the 3D store">&times; Close</button>
            <a class="svc-embed-open" href="https://konbini-3d-demo.pages.dev/" target="_blank" rel="noopener">Open in new tab</a>
            <div class="svc-embed-bar"><span class="svc-guide-desk"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrow keys to walk <i>/</i> drag to look <i>/</i> click products</span><span class="svc-guide-touch">Joystick to walk <i>/</i> drag to look <i>/</i> tap products</span><a class="svc-embed-bar-link" href="https://konbini-3d-demo.pages.dev/" target="_blank" rel="noopener">Open in new tab</a></div>
          </div>
        </div>
      </div>
      <div class="svc-caption"><b class="svc-caption-title"></b><span class="svc-caption-desc"></span></div>
      <p class="svc-guide"><span class="svc-guide-desk"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrow keys to walk <i>/</i> drag to look <i>/</i> click products</span><span class="svc-guide-touch">Joystick to walk <i>/</i> drag to look <i>/</i> tap products</span></p>
      <label class="svc-field">
        <span>Your shop name</span>
        <input type="text" value="Maple & Co." maxlength="28" autocomplete="off" spellcheck="false">
      </label>
      <p class="svc-hint">Type above. The page changes as you type, same as the editor you get.</p>`;

    const capTitle = demo.querySelector('.svc-caption-title');
    const capDesc = demo.querySelector('.svc-caption-desc');
    const nameEl = demo.querySelector('.svc-name');
    const input = demo.querySelector('input');
    const sync = () => { nameEl.textContent = input.value.trim() || 'Your shop'; };
    input.addEventListener('input', sync);
    sync();

    // slow, eased scroll (the built-in smooth scroll is too quick to follow)
    let glideId = 0;
    const glideTo = (target) => {
      const html = document.documentElement;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { window.scrollTo(0, target); return; }
      const startY = window.scrollY;
      const dist = target - startY;
      const duration = Math.min(1800, Math.max(1100, Math.abs(dist) * 1.6));
      const t0 = performance.now();
      const id = ++glideId;
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      const stop = () => { glideId++; };
      window.addEventListener('touchstart', stop, { once: true, passive: true });
      window.addEventListener('wheel', stop, { once: true, passive: true });
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const step = (now) => {
        if (id !== glideId) { html.style.scrollBehavior = prev; return; }
        const t = Math.min(1, (now - t0) / duration);
        window.scrollTo(0, startY + dist * ease(t));
        if (t < 1) requestAnimationFrame(step);
        else html.style.scrollBehavior = prev;
      };
      requestAnimationFrame(step);
    };

    const list = createEl('div', 'svc-list');
    const rows = config.services.map((service, i) => {
      const row = createEl('button', 'svc-row');
      row.type = 'button';
      row.appendChild(createEl('span', 'svc-row-title', service.title));
      row.appendChild(createEl('span', 'svc-row-desc', service.desc));
      list.appendChild(row);
      row.addEventListener('click', () => {
        select(i);
        // phones: bring the demo into view so the change is seen
        if (window.matchMedia('(max-width: 768px)').matches) {
          const nav = document.querySelector('nav');
          const offset = (nav ? nav.offsetHeight : 0) + 14;
          const top = demo.getBoundingClientRect().top + window.scrollY - offset;
          if (Math.abs(window.scrollY - top) > 24) glideTo(top);
        }
      });
      row.addEventListener('mouseenter', () => {
        if (window.matchMedia('(hover: hover)').matches) select(i);
      });
      return row;
    });

    let current = 0;
    let ready = false;
    const select = (i) => {
      if (i === current && ready) return;
      current = i;
      const apply = () => {
        demo.dataset.scene = config.services[i].scene;
        rows.forEach((r, n) => r.classList.toggle('is-active', n === i));
        capTitle.textContent = config.services[i].title;
        capDesc.textContent = config.services[i].desc;
      };
      // phones: a slow, soft change (height and fade) instead of a blink
      const soft = ready &&
        window.matchMedia('(max-width: 768px)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!soft) {
        apply();
        // desktop: the screen eases in (opacity and a small lift only, so nothing shifts)
        if (ready && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const page = demo.querySelector('.svc-browser');
          if (page) {
            page.getAnimations().forEach((an) => an.cancel());
            page.animate(
              [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }],
              { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
          }
        }
        return;
      }
      const from = demo.offsetHeight;
      apply();
      const to = demo.offsetHeight;
      demo.getAnimations().forEach((an) => an.cancel());
      demo.animate(
        [{ height: from + 'px', opacity: 0.25, overflow: 'hidden' }, { height: to + 'px', opacity: 1, overflow: 'hidden' }],
        { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    };
    select(0);
    ready = true;

    // 3D store: poster first, the real thing loads only on request
    const EMBED_URL = 'https://konbini-3d-demo.pages.dev/';
    const embed = demo.querySelector('.svc-embed');
    const urlBar = demo.querySelector('.svc-bar span');
    const isPhone = () => window.matchMedia('(max-width: 768px)').matches;
    let frame = null;

    // on phones the open store moves to <body>, above the nav and every
    // stacking context of the page, then returns to its place on close
    const home = { parent: embed.parentElement, next: embed.nextSibling };
    const dock = () => {
      if (embed.parentElement !== home.parent) home.parent.insertBefore(embed, home.next);
    };

    const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let backdrop = null;
    let closing = false;

    // transform that maps the open panel onto another rect (compositor-only, so it stays smooth)
    const toRect = (from, to) => {
      const dx = (to.left + to.width / 2) - (from.left + from.width / 2);
      const dy = (to.top + to.height / 2) - (from.top + from.height / 2);
      return `translate(${dx}px, ${dy}px) scale(${to.width / from.width}, ${to.height / from.height})`;
    };

    const finishClose = () => {
      // drop leftover animations (fill: forwards) so the next open starts clean
      embed.getAnimations().forEach((an) => { an.onfinish = null; an.oncancel = null; an.cancel(); });
      embed.classList.remove('is-live', 'is-full', 'is-wide', 'is-opening', 'is-ready');
      document.body.classList.remove('svc-locked');
      if (backdrop) { backdrop.remove(); backdrop = null; }
      dock();
      closing = false;
    };

    const closeEmbed = () => {
      if (closing) return;
      if (frame) { frame.remove(); frame = null; }
      embed.classList.remove('is-ready');
      if (embed.classList.contains('is-wide') && !reduceMotion) {
        closing = true;
        const open = embed.getBoundingClientRect();
        embed.classList.add('is-opening');
        if (backdrop) backdrop.classList.add('is-out');
        const anim = embed.animate(
          [{ transform: 'none' }, { transform: toRect(open, home.parent.getBoundingClientRect()) }],
          { duration: 360, easing: EASE, fill: 'forwards' }
        );
        anim.onfinish = finishClose;
        anim.oncancel = finishClose;
        return;
      }
      finishClose();
    };

    // the heavy 3D loads only once the panel is in place, then fades over the poster
    const loadStore = () => {
      frame = document.createElement('iframe');
      frame.src = EMBED_URL;
      frame.title = 'Interactive 3D Japanese convenience store';
      frame.allow = 'fullscreen; accelerometer; gyroscope';
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-pointer-lock allow-forms allow-popups');
      frame.addEventListener('load', () => embed.classList.add('is-ready'), { once: true });
      embed.insertBefore(frame, embed.firstChild);
    };

    const openEmbed = () => {
      if (frame || closing) return;
      const phone = isPhone();
      const start = embed.getBoundingClientRect();
      document.body.classList.add('svc-locked');
      embed.classList.add('is-live', phone ? 'is-full' : 'is-wide');

      if (phone) {
        document.body.appendChild(embed);
        loadStore();
        return;
      }

      // desktop: the screen grows into a large centred panel, not the whole monitor
      backdrop = createEl('div', 'svc-backdrop');
      backdrop.addEventListener('click', closeEmbed);
      document.body.appendChild(backdrop);
      document.body.appendChild(embed);

      if (reduceMotion) { loadStore(); return; }

      embed.classList.add('is-opening');
      const anim = embed.animate(
        [{ transform: toRect(embed.getBoundingClientRect(), start) }, { transform: 'none' }],
        { duration: 560, easing: EASE }
      );
      anim.onfinish = () => {
        embed.classList.remove('is-opening');
        if (embed.classList.contains('is-live')) loadStore();
      };
    };

    embed.querySelector('.svc-embed-enter').addEventListener('click', openEmbed);
    embed.querySelector('.svc-embed-close').addEventListener('click', closeEmbed);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (embed.classList.contains('is-full') || embed.classList.contains('is-wide'))) closeEmbed();
    });
    // leaving the 3D line unloads it so nothing keeps running in the background
    const syncEmbed = () => {
      const world = demo.dataset.scene === 'world';
      urlBar.textContent = world ? 'konbini-3d-demo.pages.dev' : 'yourshop.com';
      if (!world) closeEmbed();
    };
    new MutationObserver(syncEmbed).observe(demo, { attributes: true, attributeFilter: ['data-scene'] });
    syncEmbed();

    list.appendChild(createEl('p', 'svc-tap', 'Tap a line to preview it'));
    root.appendChild(demo);
    root.appendChild(list);

  };
  
  // --- work card builder (shared by work + shopify sections) ---
  const buildWorkItem = (project) => {
      const hasLink =
      project.link &&
      project.link !== '#';
      
      const hasDesc =
      project.description &&
      project.description.trim() !== '';
      
      const hasHoverImage =
      project.imageHover &&
      project.imageHover.trim() !== '';
      
      const item =
      createEl(
        'div',
        'work-item'
      );
      
      if (hasDesc) {
        item.classList.add(
          'work-item--expandable'
        );
      }
      
      if (hasHoverImage) {
        item.classList.add(
          'work-item--has-hover'
        );
      }
      
      const imgContainer =
      createEl(
        'div',
        'work-image'
      );
      
      const img =
      createEl(
        'img',
        'work-img-primary'
      );
      
      img.src =
      project.image;
      
      img.alt =
      project.title;
      
      img.loading =
      'lazy';
      
      img.onerror = () => {
        img.style.display =
        'none';
        
        imgContainer.textContent =
        '[ Image Placeholder ]';
      };
      
      imgContainer.appendChild(img);
      
      if (hasHoverImage) {
        const imgHover =
        createEl(
          'img',
          'work-img-hover'
        );
        
        imgHover.src =
        project.imageHover;
        
        imgHover.alt =
        project.title +
        ' alternate view';
        
        imgHover.loading =
        'lazy';
        
        imgContainer.appendChild(
          imgHover
        );
        
        imgContainer.addEventListener(
          'click',
          (e) => {
            if (
              window.matchMedia(
                '(hover: none)'
              ).matches
            ) {
              e.preventDefault();
              
              item.classList.toggle(
                'is-showing-hover'
              );
            }
          }
        );
      }
      
      if (project.badge === 'demo') {
        const badge =
        createEl(
          'span',
          'work-badge',
          'DEMO'
        );
        
        imgContainer.appendChild(
          badge
        );
      }
      
      const info =
      createEl(
        'div',
        'work-info'
      );
      
      const titleRow =
      createEl(
        'div',
        'work-title-row'
      );
      
      const title =
      createEl(
        'h3',
        'work-title',
        project.title
      );
      
      titleRow.appendChild(title);
      
      if (project.status) {
        const status =
        createEl(
          'span',
          `project-status project-status--${project.status}`
        );
        
        status.innerHTML =
        project.status === 'live'
        ? '<span class="status-dot"></span>LIVE'
        : '<span class="status-dot"></span>COMING SOON';
        
        item.appendChild(status);
      }
      
      let toggleBtn = null;
      
      if (hasDesc) {
        toggleBtn =
        createEl(
          'button',
          'work-toggle'
        );
        
        toggleBtn.type =
        'button';
        
        toggleBtn.setAttribute(
          'aria-expanded',
          'false'
        );
        
        toggleBtn.setAttribute(
          'aria-label',
          'Show project details'
        );
        
        toggleBtn.innerHTML =
        '<span class="work-toggle-icon"></span>';
        
        titleRow.appendChild(
          toggleBtn
        );
      }
      
      const meta =
      createEl(
        'p',
        'work-meta',
        `${project.category} / ${project.year}`
      );
      
      info.appendChild(titleRow);
      info.appendChild(meta);
      
      if (hasDesc) {
        const descWrap =
        createEl(
          'div',
          'work-description-wrap'
        );
        
        const desc =
        createEl(
          'p',
          'work-description',
          project.description
        );
        
        descWrap.appendChild(desc);
        info.appendChild(descWrap);
        
        toggleBtn.addEventListener(
          'click',
          (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const isOpen =
            item.classList.toggle(
              'is-expanded'
            );
            
            toggleBtn.setAttribute(
              'aria-expanded',
              String(isOpen)
            );
          }
        );
      }
      
      // --- VIEW PROJECT LINK ---9 
      if (hasLink) {
        const viewWrap =
        createEl(
          'div',
          'work-view-wrap'
        );
        
        const viewLink =
        createEl(
          'a',
          'work-view-link',
          'View Project'
        );
        
        viewLink.href =
        project.link;
        
        viewLink.target =
        '_blank';
        
        viewLink.rel =
        'noopener noreferrer';
        
        viewWrap.appendChild(
          viewLink
        );
        
        info.appendChild(
          viewWrap
        );
      }
      
      item.appendChild(
        imgContainer
      );
      
      item.appendChild(
        info
      );

      return item;
  };

  // --- work (custom builds only; shopify has its own section) ---
  // Desktop: one grid. Mobile: one swipe deck per category (see style.css).
  const WORK_DECKS = [
    { key: 'ecommerce', label: 'E-commerce' },
    { key: 'web', label: 'Websites & CMS' },
    { key: 'demo', label: 'Apps & demos' }
  ];

  const renderWork = () => {
    const grid =
    document.getElementById(
      'work-grid'
    );

    const projects =
    config.projects.filter(
      project => project.platform !== 'shopify'
    );

    WORK_DECKS.forEach(({ key, label }) => {
      const list =
      projects.filter(
        project => project.deck === key
      );

      if (list.length) {
        grid.appendChild(
          buildWorkDeck(label, list)
        );
      }
    });
  };

  const buildWorkDeck = (label, list) => {
    const deck = createEl('div', 'work-deck');
    const track = createEl('div', 'work-deck-track');
    const controls = createEl('div', 'shopify-controls');
    const dotsWrap = createEl('div', 'shopify-dots');

    const arrow = (side, symbol, word) => {
      const btn = createEl('button', `shopify-arrow shopify-arrow--${side}`, symbol);
      btn.type = 'button';
      btn.setAttribute('aria-label', `${word} ${label} project`);
      return btn;
    };

    const prev = arrow('prev', '\u2190', 'Previous');
    const next = arrow('next', '\u2192', 'Next');

    dotsWrap.setAttribute('role', 'group');
    dotsWrap.setAttribute('aria-label', `${label} projects`);

    const cards = list.map(buildWorkItem);
    cards.forEach(card => track.appendChild(card));

    controls.appendChild(prev);
    controls.appendChild(dotsWrap);
    controls.appendChild(next);

    deck.appendChild(createEl('h3', 'work-deck-title', label));
    deck.appendChild(track);
    deck.appendChild(controls);

    initSlider({
      root: deck,
      viewport: track,
      cards,
      prev,
      next,
      dotsWrap,
      itemName: 'project'
    });

    // reveal the whole deck together, so swiped-to cards are never blank
    if ('IntersectionObserver' in window) {
      const reveal = new IntersectionObserver((entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          cards.forEach(card => card.classList.add('is-visible'));
          reveal.disconnect();
        }
      });
      reveal.observe(track);
    }

    return deck;
  };

  // --- card slider (shared by shopify + mobile work decks) ---
  const initSlider = ({ root, viewport, cards, prev, next, dotsWrap, itemName }) => {
    const reduceMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cardLeft = (card) => card.offsetLeft - cards[0].offsetLeft;

    const scrollToCard = (i) => {
      const card =
      cards[Math.max(0, Math.min(cards.length - 1, i))];

      viewport.scrollTo({
        left: cardLeft(card),
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    };

    const dots =
    cards.map((card, i) => {
      const dot =
      createEl('button', 'shopify-dot');

      dot.type = 'button';
      dot.setAttribute(
        'aria-label',
        `Show ${itemName} ${i + 1} of ${cards.length}`
      );

      dot.addEventListener('click', () => scrollToCard(i));
      dotsWrap.appendChild(dot);
      return dot;
    });

    // index of the card closest to the left edge of the row
    const currentIndex = () => {
      const x = viewport.scrollLeft;
      let best = 0;

      cards.forEach((card, i) => {
        if (
          Math.abs(cardLeft(card) - x) <
          Math.abs(cardLeft(cards[best]) - x)
        ) best = i;
      });

      return best;
    };

    const update = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const atStart = viewport.scrollLeft <= 2;
      const atEnd = viewport.scrollLeft >= maxScroll - 2;
      const i = atStart ? 0 : atEnd ? cards.length - 1 : currentIndex();

      dots.forEach((dot, n) => {
        dot.classList.toggle('is-active', n === i);
        dot.setAttribute('aria-current', n === i ? 'true' : 'false');
      });

      prev.disabled = atStart;
      next.disabled = atEnd;

      // hidden or not laid out yet: leave the controls alone
      root.classList.toggle(
        'shopify--no-scroll',
        viewport.clientWidth > 0 && maxScroll <= 2
      );
    };

    prev.addEventListener('click', () => scrollToCard(currentIndex() - 1));
    next.addEventListener('click', () => scrollToCard(currentIndex() + 1));
    viewport.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    // wait until the cards are on the page
    requestAnimationFrame(update);
    setTimeout(update, 300);
  };

  // --- shopify stores (marquee + mobile carousel) ---
  const SHOPIFY_BAG_SVG =
  '<svg class="shopify-bag" viewBox="0 0 40 46" aria-hidden="true" focusable="false">' +
    '<path d="M12 14 C12 4 19 2 21 2 C25 2 28 6 28 14" fill="none" stroke="#5E8E3E" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M5 13 L29 11 L33 44 L2 44 Z" fill="#95BF47"/>' +
    '<path d="M29 11 L36 13 L38 42 L33 44 Z" fill="#5E8E3E"/>' +
    '<path d="M23 22.5c-1.1-.9-2.6-1.4-4.1-1.4-2.4 0-4 1.2-4 3 0 3.7 7 2.6 7 6.1 0 2-1.8 3.3-4.3 3.3-1.8 0-3.5-.6-4.6-1.6" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>' +
  '</svg>';

  const renderShopify = () => {
    const section =
    document.getElementById(
      'shopify'
    );

    const grid =
    document.getElementById(
      'shopify-grid'
    );

    const marquee =
    document.getElementById(
      'shopify-marquee-track'
    );

    if (!section || !grid) return;

    const stores =
    config.projects.filter(
      project => project.platform === 'shopify'
    );

    if (!stores.length) {
      section.remove();
      return;
    }

    stores.forEach(project => {
      grid.appendChild(
        buildWorkItem(project)
      );
    });

    // marquee: two identical halves so the -50% loop is seamless
    if (marquee) {
      const unit =
      `<span class="shopify-marquee-item">${SHOPIFY_BAG_SVG}<span>shopify</span></span>`;

      const half =
      unit.repeat(8);

      marquee.innerHTML =
      half + half;
    }

    // horizontal scroll row (desktop + mobile): arrows + dots drive native scroll
    initSlider({
      root: section,
      viewport: section.querySelector('.shopify-viewport'),
      cards: Array.from(grid.children),
      prev: section.querySelector('.shopify-arrow--prev'),
      next: section.querySelector('.shopify-arrow--next'),
      dotsWrap: section.querySelector('.shopify-dots'),
      itemName: 'store'
    });
  };

  // --- sticky contact reveal: only when the whole block fits the screen ---
  // (a sticky bottom:0 block taller than the viewport would hide its top)
  function initFooterReveal() {
    const reveal =
    document.querySelector('.footer-reveal');

    if (!reveal) return;

    // Mobile: the form scrolls normally at the end of the page content, so it
    // is never covered. Only the contact info + footer are revealed.
    const contact = reveal.querySelector('#contact');
    const siteContent = document.querySelector('.site-content');
    const label = contact && contact.querySelector('.section-label');
    const form = contact && contact.querySelector('.contact-form');
    const mobileMQ = window.matchMedia('(max-width: 768px)');

    const formSection = createEl('section', 'section contact-flow');
    const formWrap = createEl('div', 'container');
    formSection.appendChild(formWrap);

    const placeForm = () => {
      if (!siteContent || !label || !form) return;

      if (mobileMQ.matches) {
        formWrap.append(label, form);
        siteContent.appendChild(formSection);
      } else if (formSection.isConnected) {
        contact.querySelector('.container').prepend(label);
        contact.querySelector('#contact-content').appendChild(form);
        formSection.remove();
      }
    };

    mobileMQ.addEventListener('change', placeForm);
    placeForm();

    // Taller than the screen? A negative bottom pins its TOP instead, and the
    // rest scrolls in normally, so the reveal works and nothing is cut off.
    const check = () => {
      reveal.style.bottom =
      `${Math.min(0, window.innerHeight - reveal.offsetHeight)}px`;

      reveal.classList.add('is-sticky');
    };

    window.addEventListener('resize', check);

    // A stuck sticky block looks "already on screen" to the browser, so
    // "#contact" links must aim at where the page content ends instead.
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href="#contact"]');
      const content = document.querySelector('.site-content');
      if (!link || !content) return;

      e.preventDefault();
      history.pushState(null, '', '#contact');

      // wait a tick so the mobile menu can close first
      setTimeout(() => {
        // mobile: go to the form; desktop: to where the reveal starts
        const edge =
        formSection.isConnected
        ? formSection.getBoundingClientRect().top - 60
        : content.getBoundingClientRect().bottom;

        window.scrollTo({ top: edge + window.scrollY });
      }, 0);
    });

    if ('ResizeObserver' in window) {
      new ResizeObserver(check).observe(reveal);
    }

    check();
  }

  // --- about ---
  const renderAbout = () => {
    const content =
    document.getElementById(
      'about-content'
    );
    
    const textCol =
    createEl(
      'div',
      'about-text'
    );
    
    const p1 =
    createEl(
      'p',
      '',
      `I'm the developer behind ${config.site.name}, based in the Philippines.`
    );
    
    const p2 =
    createEl(
      'p',
      '',
      'I build modern websites and business systems designed to help businesses establish a strong online presence and operate more efficiently.'
    );
    
    const p3 =
    createEl(
      'p',
      '',
      'With a background in IT support, systems administration, and full-stack web development, I focus on performance, reliability, and user experience in every project I build.'
    );
    
    textCol.appendChild(p1);
    textCol.appendChild(p2);
    textCol.appendChild(p3);

    // --- about_me terminal ---
    const termCfg = config.about && config.about.terminal;

    if (termCfg && termCfg.lines && termCfg.lines.length) {
      const term = createEl('div', 'about-term');
      term.setAttribute('role', 'group');
      term.setAttribute(
        'aria-label',
        termCfg.lines.map((l) => l.key + ': ' + l.value).join('. ')
      );

      const head = createEl('div', 'about-term-head');
      const dots = createEl('span', 'about-term-dots');

      ['red', 'yellow', 'green'].forEach((color) => {
        dots.appendChild(createEl('span', 'about-term-dot ' + color));
      });

      head.appendChild(dots);
      head.appendChild(createEl('span', 'about-term-title', termCfg.title || 'about_me.txt'));
      head.appendChild(createEl('span', 'about-term-state', termCfg.state || 'online'));

      const body = createEl('div', 'about-term-body');
      body.setAttribute('aria-hidden', 'true');

      const rows = [];

      const addRow = (key, value, extraClass) => {
        const row = createEl('div', 'about-term-row' + (extraClass ? ' ' + extraClass : ''));
        const k = createEl('span', 'about-term-key', key);
        const v = createEl('span', 'about-term-val');

        row.style.visibility = 'hidden';
        row.appendChild(k);
        row.appendChild(v);
        body.appendChild(row);
        rows.push({ row, v, text: value });
      };

      addRow('$', termCfg.command || 'cat about_me.txt', 'is-cmd');

      termCfg.lines.forEach((line) => {
        addRow(line.key, line.value, line.highlight ? 'is-ok' : '');
      });

      addRow('$', '', 'is-cmd');

      term.appendChild(head);
      term.appendChild(body);
      textCol.appendChild(term);

      const cursor = createEl('span', 'about-term-cursor');
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
      let started = false;

      const showAll = () => {
        rows.forEach((r) => {
          r.row.style.visibility = 'visible';
          r.v.textContent = r.text;
        });
        rows[rows.length - 1].v.appendChild(cursor);
      };

      const play = () => {
        if (started) return;
        started = true;

        if (reduce.matches) {
          showAll();
          return;
        }

        let i = 0;

        const nextRow = () => {
          if (i >= rows.length) return;

          const r = rows[i++];
          const node = document.createTextNode('');
          let j = 0;

          r.row.style.visibility = 'visible';
          r.v.appendChild(node);
          r.v.appendChild(cursor);

          const type = () => {
            if (j <= r.text.length) {
              node.data = r.text.slice(0, j++);
              setTimeout(type, 28);
            } else {
              setTimeout(nextRow, 220);
            }
          };

          type();
        };

        nextRow();
      };

      if ('IntersectionObserver' in window) {
        const termObserver = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            termObserver.disconnect();
            play();
          }
        }, { threshold: 0.5 });

        termObserver.observe(term);
      } else {
        showAll();
      }
    }

    // --- station image ---
    const imgCfg = config.about && config.about.image;

    if (imgCfg && imgCfg.src) {
      const figure = createEl('figure', 'about-figure');
      const frame = createEl('div', 'about-figure-frame');
      const photo = document.createElement('img');

      photo.className = 'about-figure-img';
      photo.src = imgCfg.src;
      photo.alt = imgCfg.alt || '';
      photo.loading = 'lazy';
      photo.decoding = 'async';

      frame.appendChild(photo);

      // terminal window: title bar, photo, tagline
      const win = createEl('div', 'station-win');
      const bar = createEl('div', 'station-bar');
      bar.innerHTML = '<i></i><i></i><i></i>';
      bar.appendChild(createEl('span', '', imgCfg.title || 'photo.jpg'));

      const stage = createEl('div', 'station-stage');
      stage.appendChild(frame);

      win.appendChild(bar);
      win.appendChild(stage);

      if (imgCfg.tagline) {
        win.appendChild(
          createEl('figcaption', 'station-foot', `> ${imgCfg.tagline}`)
        );
      }

      figure.appendChild(win);

      textCol.appendChild(figure);

      // reveal on scroll (curtain effect)
      if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              figure.classList.add('is-visible');
              revealObserver.disconnect();
            }
          });
        }, { threshold: 0.2 });
        revealObserver.observe(figure);
      } else {
        figure.classList.add('is-visible');
      }

      // subtle parallax inside the frame (desktop only)
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const isDesktop = window.matchMedia('(min-width: 769px)');
      let ticking = false;

      const updateParallax = () => {
        ticking = false;

        if (reduceMotion.matches || !isDesktop.matches) {
          photo.style.transform = '';
          return;
        }

        const r = frame.getBoundingClientRect();
        const vh = window.innerHeight;
        if (r.bottom < 0 || r.top > vh) return;

        const slack = r.height * 0.1;
        const progress = (r.top + r.height / 2 - vh / 2) / vh;
        const y = Math.max(-slack, Math.min(slack, progress * -slack * 2));

        photo.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateParallax);
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      updateParallax();
    }
    
    content.appendChild(textCol);
    
    const stackCol =
    createEl(
      'div',
      'about-stack'
    );
    
    const stackTitle =
    createEl(
      'h3',
      'stack-title',
      'Tech Stack'
    );
    
    stackTitle.style.marginBottom =
    '16px';
    
    stackTitle.style.fontSize =
    '20px';
    
    const stackList =
    createEl(
      'ul',
      '',
      ''
    );
    
    stackList.style.listStyle =
    'none';
    
    stackList.style.fontFamily =
    'var(--font-heading)';
    
    stackList.style.fontSize =
    '14px';
    
    stackList.style.color =
    'var(--text-muted)';
    
    config.tools.forEach(tool => {
      const li =
      createEl(
        'li',
        'stack-item'
      );
      
      li.dataset.tool =
      tool.name;
      
      const marker =
      createEl(
        'span',
        'stack-marker'
      );
      
      const text =
      createEl(
        'span',
        'stack-text',
        tool.name
      );
      
      li.appendChild(marker);
      li.appendChild(text);
      
      stackList.appendChild(li);
    });
    
    stackCol.appendChild(
      stackTitle
    );
    
    stackCol.appendChild(
      stackList
    );
    
    content.appendChild(
      stackCol
    );
     // --- station image placement ---
    // desktop: beside Tech Stack | mobile: under the bio
    const stationFigure = textCol.querySelector('.about-figure');

    if (stationFigure) {
      const stationPhoto = stationFigure.querySelector('img');
      const desktopMQ = window.matchMedia('(min-width: 769px)');

      const sizeFigure = () => {
        if (!desktopMQ.matches) {
          stationFigure.style.removeProperty('--fig-w');
          return;
        }

        const h = stackList.offsetHeight;
        if (!h || !stationPhoto.naturalWidth) return;

        const ratio = stationPhoto.naturalWidth / stationPhoto.naturalHeight;
        const maxW = stackCol.clientWidth - 32 - 150;
        // the title bar and tagline take some of the height
        const chrome =
          stationFigure.offsetHeight -
          stationFigure.querySelector('.station-stage').offsetHeight;
        const w = Math.max(220, Math.min((h - chrome) * ratio, maxW));

        stationFigure.style.setProperty('--fig-w', Math.round(w) + 'px');
      };

      const placeFigure = () => {
        if (desktopMQ.matches) {
          if (stationFigure.parentElement !== stackCol) {
            stackCol.appendChild(stationFigure);
          }
        } else if (stationFigure.parentElement !== textCol) {
          textCol.appendChild(stationFigure);
        }

        sizeFigure();
      };

      placeFigure();
      stationPhoto.addEventListener('load', sizeFigure);
      desktopMQ.addEventListener('change', placeFigure);
      window.addEventListener('resize', sizeFigure);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(sizeFigure);
      }
    }
    // --- station image lightbox ---
    const lbFigure = document.querySelector('.about-figure');
    const lbPhoto = lbFigure && lbFigure.querySelector('.about-figure-img');
    const lbTrigger = lbFigure && lbFigure.querySelector('.about-figure-frame');

    if (lbTrigger && lbPhoto) {
      const overlay = createEl('div', 'lightbox');
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Enlarged photo');
      overlay.setAttribute('aria-hidden', 'true');

      const bigImg = document.createElement('img');
      bigImg.className = 'lightbox-img';

      const closeBtn = createEl('button', 'lightbox-close', '\u00D7');
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'Close image');

      const box = createEl('div', 'lightbox-box');
      box.appendChild(bigImg);
      box.appendChild(closeBtn);
      overlay.appendChild(box);
      document.body.appendChild(overlay);

      let lastFocus = null;

      const openLightbox = () => {
        lastFocus = document.activeElement;
        bigImg.src = lbPhoto.currentSrc || lbPhoto.src;
        bigImg.alt = lbPhoto.alt;
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
      };

      const closeLightbox = () => {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      };

      lbTrigger.setAttribute('role', 'button');
      lbTrigger.setAttribute('tabindex', '0');
      lbTrigger.setAttribute('aria-label', 'Enlarge photo');

      lbTrigger.addEventListener('click', openLightbox);

      lbTrigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox();
        }
      });

      overlay.addEventListener('click', closeLightbox);

      document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('is-open')) return;

        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'Tab') {
          e.preventDefault();
          closeBtn.focus();
        }
      });
    }
  };

  // ============================================
// STICKY CONTACT PANEL
// ============================================

const initContactPanel = () => {
  const panel = document.getElementById('contact-panel');
  const closeBtn = document.getElementById('contact-panel-close');
  const playground = document.getElementById('playground');
  
  if (!panel || !closeBtn || !playground) return;
  
  let hasShown = false;
  
  const showPanel = () => {
    if (hasShown) return;
    hasShown = true;
    
    panel.classList.add('is-visible');
    panel.setAttribute('aria-hidden', 'false');
  };
  
  const hidePanel = () => {
    panel.classList.remove('is-visible');
    panel.setAttribute('aria-hidden', 'true');
  };
  
  // Close button only
  closeBtn.addEventListener('click', hidePanel);
  
  // Show when playground section enters view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasShown) {
          setTimeout(showPanel, 400);
        }
      });
    },
    {
      threshold: 0.35
    }
  );
  
  observer.observe(playground);
};

initContactPanel();

  
  // --- contact ---
  const renderContact = () => {
    const container =
    document.getElementById(
      'contact-content'
    );
    
    container.innerHTML = `
      <div class="contact-info">
        <h3>Let's build something together.</h3>
    
        <button
          class="contact-email"
          id="copy-email-btn"
          type="button"
          aria-label="Copy email address"
        >
          <span class="contact-email-text">
            ${config.site.email}
          </span>
    
          <span
            class="contact-email-icon"
            aria-hidden="true"
          ></span>
    
          <span class="copied-tooltip">
            Copied
          </span>
        </button>
    
        <a
          class="contact-phone"
          href="tel:+639241135071"
          aria-label="Call +63 924 113 5071"
          title="Tap to call"
        >
          +63 924 113 5071
        </a>
    
        <p class="contact-location">
          ${config.site.location}
        </p>
    
        <div class="contact-socials">

  <a
    href="https://github.com/jparaisodigital"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
  >
    <img
      src="assets/images/socials/github.svg"
      alt="GitHub"
    >
  </a>

  <a
    href="https://www.instagram.com/jparaiso___/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <img
      src="assets/images/socials/instagram.svg"
      alt="Instagram"
    >
  </a>

  <a
    href="https://www.facebook.com/jommel.paraisotumbokon"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    <img
      src="assets/images/socials/facebook.svg"
      alt="Facebook"
    >
  </a>

  <a
  href="https://t.me/Jparaiso17"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Telegram"
>
  <svg width="22" height="22" viewBox="0 0 24 24" fill="#0088cc">
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.835.941z"/>
  </svg>
</a>

</div>
      </div>
    
      <div class="contact-form">
    
        <h3>
          Tell me about your project.
        </h3>
    
        <form
          id="contact-form"
          action="https://formspree.io/f/xjgnjrqb"
          method="POST"
        >
    
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
          >
    
          <input
            type="email"
            name="email"
            placeholder="Email address"
            required
          >
    
          <select
            name="project"
            required
          >
            <option value="">
              Select project type
            </option>
    
            <option value="Web Development">
              Web Development
            </option>
    
            <option value="UI / UX Design">
              UI / UX Design
            </option>
    
            <option value="Backend Development">
              Backend Development
            </option>
    
            <option value="Full Stack Solution">
              Full Stack Solution
            </option>
    
            <option value="Other">
              Other
            </option>
    
          </select>
    
          <input
            type="text"
            name="_gotcha"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
            style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"
          >
    
          <textarea
            name="message"
            rows="5"
            placeholder="Tell me about your project..."
            required
          ></textarea>
    
          <button
            id="contact-submit"
            type="submit"
          >
            START A PROJECT +
          </button>
    
          <p id="contact-status"></p>
    
        </form>
    
      </div>
    `;
  };
  
  // --- copy email button ---
  const initCopyEmail = () => {
    const btn =
    document.getElementById(
      'copy-email-btn'
    );
    
    if (!btn) {
      return;
    }
    
    let resetTimeout = null;
    
    btn.addEventListener(
      'click',
      async () => {
        const email =
        config.site.email;
        
        try {
          await navigator.clipboard.writeText(
            email
          );
        } catch (err) {
          const temp =
          document.createElement(
            'textarea'
          );
          
          temp.value =
          email;
          
          temp.style.position =
          'fixed';
          
          temp.style.opacity =
          '0';
          
          document.body.appendChild(
            temp
          );
          
          temp.select();
          
          document.execCommand(
            'copy'
          );
          
          document.body.removeChild(
            temp
          );
        }
        
        btn.classList.add(
          'is-copied'
        );
        
        clearTimeout(
          resetTimeout
        );
        
        resetTimeout =
        setTimeout(() => {
          btn.classList.remove(
            'is-copied'
          );
        }, 1800);
      }
    );
  };
  
  // --- footer ---
  const renderFooter = () => {
    document.querySelector(
      '.footer-text'
    ).textContent =
    `© ${config.site.name}. All rights reserved.`;
  };
  
  // --- scroll reveal ---
  const initScrollReveal = () => {
    const labels =
    document.querySelectorAll(
      '.section-label'
    );
    
    labels.forEach(label => {
      label.style.opacity =
      '0';
      
      label.style.transform =
      'translateX(-30px)';
      
      label.style.transition =
      'opacity 0.8s ease, transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      
      const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (
              entry.isIntersecting
            ) {
              entry.target.classList.add(
                'is-visible'
              );
              
              entry.target.style.opacity =
              '1';
              
              entry.target.style.transform =
              'translateX(0)';
              
              observer.unobserve(
                entry.target
              );
            }
          });
        },
        {
          threshold: 0.8
        }
      );
      
      observer.observe(label);
    });
    
    const services =
    document.querySelectorAll(
      '.service-item'
    );
    
    services.forEach(
      (item, index) => {
        const randomDelay =
        (index * 0.1) +
        (Math.random() * 0.1);
        
        item.style.transitionDelay =
        `${randomDelay}s`;
        
        const observer =
        new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (
                entry.isIntersecting
              ) {
                entry.target.classList.add(
                  'is-visible'
                );
                
                observer.unobserve(
                  entry.target
                );
              }
            });
          },
          {
            threshold: 0.2
          }
        );
        
        observer.observe(item);
      }
    );
    
    const works =
    document.querySelectorAll(
      '.work-item'
    );
    
    works.forEach(
      (item, index) => {
        const randomDelay =
        (Math.min(index, 4) * 0.06) +
        (Math.random() * 0.1);
        
        item.style.transitionDelay =
        `${randomDelay}s`;
        
        const observer =
        new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (
                entry.isIntersecting
              ) {
                entry.target.classList.add(
                  'is-visible'
                );
                
                observer.unobserve(
                  entry.target
                );
              }
            });
          },
          {
            threshold: 0.2
          }
        );
        
        observer.observe(item);
      }
    );
  };
  
  // --- Scramble once only ---
  const initScrambleEffect = () => {
    const el =
    document.querySelector(
      '.hero-title'
    );
    
    if (!el) {
      return;
    }
    
    const originalText =
    config.site.tagline;
    
    const chars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    
    let iteration = 0;
    let interval = null;
    let hasScrambled = false;
    
    el.addEventListener(
      'mouseenter',
      () => {
        if (
          !document.body.classList.contains(
            'assembly-complete'
          )
        ) {
          return;
        }
        
        if (hasScrambled) {
          return;
        }
        
        hasScrambled = true;
        
        clearInterval(
          interval
        );
        
        iteration = 0;
        
        interval =
        setInterval(() => {
          const letters =
          el.querySelectorAll(
            '.letter'
          );
          
          const cleanText =
          originalText.replace(
            /\s/g,
            ''
          );
          
          letters.forEach(
            (span, index) => {
              if (
                index < iteration
              ) {
                span.textContent =
                cleanText[index] ||
                span.textContent;
                
                span.classList.remove(
                  'scramble-char'
                );
              } else {
                span.textContent =
                chars[
                  Math.floor(
                    Math.random() *
                    chars.length
                  )
                ];
                
                span.classList.add(
                  'scramble-char'
                );
              }
            }
          );
          
          if (
            iteration >=
            cleanText.length
          ) {
            clearInterval(
              interval
            );
            
            letters.forEach(
              (span, index) => {
                span.textContent =
                cleanText[index] ||
                '';
                
                span.classList.remove(
                  'scramble-char'
                );
              }
            );
          }
          
          iteration += 1 / 4;
        }, 28);
      }
    );
  };
  
  // --- View Work button interaction ---
  const initViewWorkButton = () => {
    const btn =
    document.getElementById(
      'view-work-btn'
    );
    
    if (!btn) {
      return;
    }
    
    let isAnimating = false;
    
    const resetButton = () => {
      btn.classList.remove(
        'is-pressed',
        'is-filled',
        'is-arrow-visible'
      );
      
      isAnimating = false;
    };
    
    const handlePressStart = () => {
      if (isAnimating) {
        return;
      }
      
      btn.classList.add(
        'is-pressed'
      );
    };
    
    const handlePressEnd = (e) => {
      if (isAnimating) {
        return;
      }
      
      e.preventDefault();
      
      isAnimating = true;
      
      btn.classList.remove(
        'is-pressed'
      );
      
      btn.classList.add(
        'is-filled'
      );
      
      requestAnimationFrame(() => {
        btn.classList.add(
          'is-arrow-visible'
        );
      });
      
      setTimeout(() => {
        const workSection =
        document.getElementById(
          'work'
        );
        
        if (workSection) {
          workSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
        
        setTimeout(
          resetButton,
          700
        );
        
      }, 220);
    };
    
    btn.addEventListener(
      'pointerdown',
      handlePressStart
    );
    
    btn.addEventListener(
      'pointerup',
      handlePressEnd
    );
    
    btn.addEventListener(
      'pointerleave',
      () => {
        if (!isAnimating) {
          btn.classList.remove(
            'is-pressed'
          );
        }
      }
    );
    
    btn.addEventListener(
      'keydown',
      (e) => {
        if (
          e.key === 'Enter' ||
          e.key === ' '
        ) {
          e.preventDefault();
          
          handlePressStart();
          handlePressEnd(e);
        }
      }
    );
  };
  
  // ==========================================
  // ABOUT TECH STACK ANIMATION SCRIPT
  // ==========================================
  
  const initTechStackAnimation = () => {
    const items =
    document.querySelectorAll(
      '.stack-item'
    );
    
    if (!items.length) {
      return;
    }
    
    const list =
    items[0].parentElement;
    
    list.style.position =
    'relative';
    
    const track =
    document.createElement(
      'div'
    );
    
    track.className =
    'stack-rail-track';
    
    const dot =
    document.createElement(
      'div'
    );
    
    dot.className =
    'stack-rail-dot';
    
    list.appendChild(track);
    list.appendChild(dot);
    
    let current = 0;
    
    const positionDot = (index) => {
      const item =
      items[index];
      
      const listRect =
      list.getBoundingClientRect();
      
      const itemRect =
      item.getBoundingClientRect();
      
      const y =
      (itemRect.top - listRect.top) +
      (itemRect.height / 2) -
      (dot.offsetHeight / 2);
      
      dot.style.transform =
      `translateY(${y}px)`;
    };
    
    const activate = (index) => {
      items.forEach(item =>
        item.classList.remove(
          'is-active'
        )
      );
      
      items[index].classList.add(
        'is-active'
      );
      
      positionDot(index);
    };
    
    activate(current);
    
    setInterval(() => {
      current =
      (current + 1) %
      items.length;
      
      activate(current);
    }, 900);
  };
  
  // ============================================
  // PLAYGROUND - DEBUG SQUASH
  // ============================================
  
  const initPlayground = () => {
    const screen =
    document.getElementById(
      'bug-screen'
    );
    
    const counterEl =
    document.getElementById(
      'squash-counter'
    );
    
    const consoleEl =
    document.getElementById(
      'squash-console'
    );
    
    if (
      !screen ||
      !counterEl ||
      !consoleEl
    ) {
      return;
    }
    
    if (
      screen.dataset.initialized ===
      'true'
    ) {
      return;
    }
    
    screen.dataset.initialized =
    'true';
    
    const TOTAL_BUGS = 5;
    
    let squashed = 0;
    let activeBugs = 0;
    let gameWon = false;
    let spawnInterval = null;
    
    const bugs = [];
    
    const bugMessages = [
      'bug_001 squashed (TypeError resolved)',
      'bug_002 squashed (null reference fixed)',
      'bug_003 squashed (race condition closed)',
      'bug_004 squashed (memory leak patched)',
      'bug_005 squashed (unhandled promise caught)',
      'bug_006 squashed (infinite loop broken)',
      'bug_007 squashed (CORS error resolved)',
      'bug_008 squashed (hydration mismatch fixed)',
      'bug_009 squashed (state desync corrected)',
      'bug_010 squashed (event listener cleaned)'
    ];
    
    const addConsoleLine = (
      text,
      type = ''
    ) => {
      const line =
      document.createElement(
        'div'
      );
      
      line.className =
      `console-line ${type}`;
      
      line.textContent =
      (
        type === 'success' ||
        type === 'win'
      )
      ? `✓ ${text}`
      : text;
      
      consoleEl.appendChild(
        line
      );
      
      consoleEl.scrollTop =
      consoleEl.scrollHeight;
    };
    
    const spawnBug = () => {
      if (
        gameWon ||
        activeBugs >= 7 ||
        squashed >= TOTAL_BUGS
      ) {
        return;
      }
      
      const bug =
      document.createElement(
        'div'
      );
      
      bug.className =
      'bug';
      
      const maxX =
      screen.clientWidth - 48;
      
      const maxY =
      screen.clientHeight - 48;
      
      let x =
      20 +
      Math.random() *
      Math.max(
        maxX - 20,
        10
      );
      
      let y =
      20 +
      Math.random() *
      Math.max(
        maxY - 20,
        10
      );
      
      let vx =
      (Math.random() - 0.5) *
      1.6;
      
      let vy =
      (Math.random() - 0.5) *
      1.6;
      
      bug.style.left =
      `${x}px`;
      
      bug.style.top =
      `${y}px`;
      
      bug.style.opacity =
      '0';
      
      bug.style.transform =
      'scale(0.4)';
      
      requestAnimationFrame(() => {
        bug.style.transition =
        'opacity 0.35s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
        
        bug.style.opacity =
        '1';
        
        bug.style.transform =
        'scale(1)';
      });
      
      const bugData = {
        el: bug,
        x,
        y,
        vx,
        vy,
        alive: true
      };
      
      bugs.push(bugData);
      
      bug.addEventListener(
        'click',
        () => {
          if (
            !bugData.alive ||
            gameWon
          ) {
            return;
          }
          
          bugData.alive = false;
          
          bug.classList.add(
            'is-squashed'
          );
          
          activeBugs--;
          squashed++;
          
          counterEl.textContent =
          `squashed: ${squashed} / ${TOTAL_BUGS}`;
          
          const msg =
          bugMessages[
            squashed - 1
          ] ||
          `bug_${String(
            squashed
          ).padStart(
            3,
            '0'
          )} squashed`;
          
          addConsoleLine(
            msg,
            'success'
          );
          
          setTimeout(() => {
            if (
              bug.parentNode
            ) {
              bug.remove();
            }
            
            const idx =
            bugs.indexOf(
              bugData
            );
            
            if (idx > -1) {
              bugs.splice(
                idx,
                1
              );
            }
            
          }, 400);
          
          if (
            squashed >=
            TOTAL_BUGS
          ) {
            triggerWin();
          }
        }
      );
      
      screen.appendChild(
        bug
      );
      
      activeBugs++;
    };
    
    const moveBugs = () => {
      if (gameWon) {
        return;
      }
      
      const maxX =
      screen.clientWidth - 48;
      
      const maxY =
      screen.clientHeight - 48;
      
      bugs.forEach(b => {
        if (!b.alive) {
          return;
        }
        
        b.x += b.vx;
        b.y += b.vy;
        
        if (
          b.x <= 8 ||
          b.x >= maxX
        ) {
          b.vx *= -1;
        }
        
        if (
          b.y <= 8 ||
          b.y >= maxY
        ) {
          b.vy *= -1;
        }
        
        b.x =
        Math.max(
          8,
          Math.min(
            b.x,
            maxX
          )
        );
        
        b.y =
        Math.max(
          8,
          Math.min(
            b.y,
            maxY
          )
        );
        
        b.el.style.left =
        `${b.x}px`;
        
        b.el.style.top =
        `${b.y}px`;
      });
      
      requestAnimationFrame(
        moveBugs
      );
    };
    
    const triggerWin = () => {
      if (gameWon) {
        return;
      }
      
      gameWon = true;
      
      if (spawnInterval) {
        clearInterval(
          spawnInterval
        );
        
        spawnInterval = null;
      }
      
      bugs.forEach(b => {
        b.alive = false;
      });
      
      screen
      .querySelectorAll(
        '.bug'
      )
      .forEach(b => {
        b.classList.add(
          'is-squashed'
        );
        
        setTimeout(
          () => b.remove(),
          300
        );
      });
      
      setTimeout(() => {
        screen.classList.add(
          'win-state'
        );
        
        screen.innerHTML =
        '<div class="win-message">SYSTEM STABLE ✓</div>';
        
        addConsoleLine(
          'ALL CLEAR — system stable',
          'win'
        );
        
        toggleTheme();
        
      }, 450);
    };
    
    setTimeout(() => {
      spawnBug();
      
      setTimeout(
        spawnBug,
        450
      );
      
      setTimeout(
        spawnBug,
        900
      );
      
    }, 250);
    
    spawnInterval =
    setInterval(() => {
      if (
        gameWon ||
        squashed >= TOTAL_BUGS
      ) {
        clearInterval(
          spawnInterval
        );
        
        return;
      }
      
      if (activeBugs < 6) {
        spawnBug();
      }
      
    }, 1300);
    
    moveBugs();
  };
  
  // --- Matrix Rain ---
  const startMatrixRain = () => {
    if (
      matrixRainActive ||
      document.getElementById('matrix-canvas')
    ) {
      return;
    }
  
    matrixRainActive = true;
  
    const canvas =
      document.createElement('canvas');
  
    canvas.id = 'matrix-canvas';
  
    const hero = document.getElementById('home');
    if (!hero) return;
    document.body.appendChild(canvas);
  
    const ctx =
      canvas.getContext('2d');
  
    let width;
    let height;
    let columns;
    let drops;
  
    const chars =
      'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>[]{}|/\\';
  
    const resize = () => {
      width =
        canvas.width =
        window.innerWidth;
  
      height =
        canvas.height =
        window.innerHeight;
  
      columns =
        Math.floor(width / 18);
  
      drops =
        Array(columns).fill(1);
    };
  
    resize();
  
    const handleMatrixResize = () => {
      if (matrixRainActive) {
        resize();
      }
    };
  
    window.addEventListener(
      'resize',
      handleMatrixResize
    );
  
    const draw = () => {
      if (!matrixRainActive) {
        window.removeEventListener(
          'resize',
          handleMatrixResize
        );
  
        return;
      }
  
      ctx.fillStyle =
        'rgba(12, 12, 11, 0.07)';
  
      ctx.fillRect(
        0,
        0,
        width,
        height
      );
  
      ctx.fillStyle =
        '#4ade80';
  
      ctx.font =
        '14px monospace';
  
      for (
        let i = 0;
        i < drops.length;
        i++
      ) {
        const text =
          chars[
            Math.floor(
              Math.random() *
              chars.length
            )
          ];
  
        ctx.fillText(
          text,
          i * 18,
          drops[i] * 18
        );
  
        if (
          drops[i] * 18 > height &&
          Math.random() > 0.975
        ) {
          drops[i] = 0;
        }
  
        drops[i]++;
      }
  
      matrixAnimationFrame =
        requestAnimationFrame(draw);
    };
  
    draw();
  
    requestAnimationFrame(() => {
      canvas.style.opacity = '0.18';
    });
  };
  
  // --- init all ---
  renderNav();
  initThemeToggle();
  
  renderHero();
  renderTools();
  renderServices();
  renderWork();
  renderShopify();
  initPlayground();
  renderAbout();
  renderContact();
  initCopyEmail();
  renderFooter();
  initFooterReveal();
  initScrollReveal();
  initScrambleEffect();
  initTechStackAnimation();
  
  setTimeout(runAssemblySequence, 120);
  
  
  // ============================================
  // RESPONSIVE HERO TOOLS + WIREFRAME
  // ============================================
  
  let heroResizeTimer = null;
  
  window.addEventListener('resize', () => {
    
    clearTimeout(heroResizeTimer);
    
    heroResizeTimer = setTimeout(() => {
      
      const svg = document.getElementById('wireframe');
      
      renderTools();
      
      const tools = document.querySelectorAll('.tool-item');
      
      tools.forEach((tool) => {
        tool.classList.add('is-assembled');
        tool.classList.add('is-orbiting');
      });
      
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          
          if (svg && tools.length) {
            drawWireframe(tools, svg);
          }
          
        });
      });
      
    }, 120);
    
  });
  
  
  // Redraw wireframe when returning near the top
  let wireframeRedrawTimeout;
  
  window.addEventListener(
    'scroll',
    () => {
      if (
        window.scrollY < 120
      ) {
        clearTimeout(
          wireframeRedrawTimeout
        );
        
        wireframeRedrawTimeout =
        setTimeout(() => {
          const tools =
          document.querySelectorAll(
            '.tool-item'
          );
          
          const svg =
          document.getElementById(
            'wireframe'
          );
          
          if (
            tools.length &&
            svg
          ) {
            drawWireframe(
              tools,
              svg
            );
          }
          
        }, 80);
      }
    },
    {
      passive: true
    }
  );
  
  // --- Hide / show nav on scroll direction ---
  const nav =
  document.getElementById(
    'nav'
  );
  
  let lastScrollY =
  window.scrollY;
  
  let ticking =
  false;
  
  const updateNavVisibility = () => {
    const currentScrollY =
    window.scrollY;
    
    if (
      currentScrollY < 80
    ) {
      nav.classList.remove(
        'is-hidden'
      );
      
    } else if (
      currentScrollY >
      lastScrollY + 4
    ) {
      nav.classList.add(
        'is-hidden'
      );
      
    } else if (
      currentScrollY <
      lastScrollY - 4
    ) {
      nav.classList.remove(
        'is-hidden'
      );
    }
    
    lastScrollY =
    currentScrollY;
    
    ticking =
    false;
  };
  
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(
          updateNavVisibility
        );
        
        ticking = true;
      }
    },
    {
      passive: true
    }
  );
  
  // ============================================
  // MOUSE PARALLAX + MAGNETIC + ORBIT ENGINE
  // ============================================
  
  const mouse = {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
  };
  
  window.addEventListener(
    'mousemove',
    (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }
  );
  
  let orbitTime = 0;
  
  function animateParallax() {
    const tools =
    document.querySelectorAll(
      '.tool-item'
    );
    
    const toolsContainer =
    document.querySelector(
      '.tools-container'
    );
    
    const scrollY =
    window.scrollY;
    
    const blurAmount =
    Math.min(
      scrollY / 90,
      14
    );
    
    const opacityAmount =
    Math.max(
      1 - scrollY / 750,
      0
    );
    
    const scrollFollowY =
    scrollY * 0.28;
    
    if (toolsContainer) {
      toolsContainer.style.transform =
      `translateY(${scrollFollowY}px)`;
      
      toolsContainer.style.filter =
      `blur(${blurAmount}px)`;
      
      toolsContainer.style.opacity =
      opacityAmount;
    }
    
    orbitTime += 0.008;
    
    const assemblyDone =
    document.body.classList.contains(
      'assembly-complete'
    );
    
    tools.forEach(
      (tool, index) => {
        const strength =
        (index + 1) *
        0.18;
        
        const moveX =
        (
          mouse.x -
          window.innerWidth / 2
        ) *
        0.012 *
        strength;
        
        const moveY =
        (
          mouse.y -
          window.innerHeight / 2
        ) *
        0.012 *
        strength;
        
        const currentX =
        parseFloat(
          tool.dataset.px ||
          0
        );
        
        const currentY =
        parseFloat(
          tool.dataset.py ||
          0
        );
        
        const smoothness =
        0.06 +
        (index * 0.006);
        
        const nextX =
        currentX +
        (
          moveX -
          currentX
        ) *
        smoothness;
        
        const nextY =
        currentY +
        (
          moveY -
          currentY
        ) *
        smoothness;
        
        tool.dataset.px =
        nextX;
        
        tool.dataset.py =
        nextY;
        
        tool.style.setProperty(
          '--parallax-x',
          `${nextX}px`
        );
        
        tool.style.setProperty(
          '--parallax-y',
          `${nextY}px`
        );
        
        if (assemblyDone) {
          const radius =
          4 +
          (index % 4) *
          1.8;
          
          const speed =
          0.35 +
          (index * 0.04);
          
          const ox =
          Math.sin(
            orbitTime *
            speed +
            index
          ) *
          radius;
          
          const oy =
          Math.cos(
            orbitTime *
            speed *
            0.85 +
            index * 1.3
          ) *
          radius *
          0.7;
          
          tool.style.setProperty(
            '--orbit-x',
            `${ox}px`
          );
          
          tool.style.setProperty(
            '--orbit-y',
            `${oy}px`
          );
        }
      }
    );
    
    requestAnimationFrame(
      animateParallax
    );
  }
  
  // ============================================
  // HERO SCROLL FADE
  // ============================================
  
  const hero =
  document.querySelector(
    '.hero'
  );
  
  const heroTitle =
  document.querySelector(
    '.hero-title'
  );
  
  const heroSubtitle =
  document.querySelector(
    '.hero-subtitle'
  );
  
  const heroLine =
  document.querySelector(
    '.hero-scroll-line'
  );
  
  function animateHeroScroll() {
    const rect =
    hero.getBoundingClientRect();
    
    const progress =
    Math.min(
      Math.max(
        -rect.top /
        rect.height,
        0
      ),
      1
    );
    
    const opacity =
    1 -
    (progress * 1.6);
    
    heroTitle.style.opacity =
    opacity;
    
    heroSubtitle.style.opacity =
    opacity;
    
    if (heroLine) {
      heroLine.style.opacity =
      0.28 *
      opacity;
      
      heroLine.style.width =
      `${56 * opacity}px`;
    }
    
    requestAnimationFrame(
      animateHeroScroll
    );
  }
  
  // ============================================
  // SERVICE GLYPH ANIMATION
  // ============================================
  
  function animateServiceGlyph() {
    
    // Box 1
    const codeGlyph =
    document.querySelector(
      '.glyph-code'
    );
    
    if (codeGlyph) {
      const frames = [
        '.',
        '..',
        '...',
        '<',
        '<|',
        '</',
        '</>'
      ];
      
      let frame = 0;
      
      function playCode() {
        codeGlyph.textContent =
        frames[frame];
        
        if (
          frame <
          frames.length - 1
        ) {
          frame++;
          
          setTimeout(
            playCode,
            300
          );
        } else {
          frame = 0;
          
          setTimeout(
            playCode,
            3000
          );
        }
      }
      
      playCode();
    }
    
    // Box 2
    const networkGlyph =
    document.querySelector(
      '.glyph-network'
    );
    
    if (networkGlyph) {
      const frames = [
        '●────●',
        '●═───●',
        '●─═──●',
        '●──═─●',
        '●───═●',
        '●────●'
      ];
      
      let frame = 0;
      
      function playNetwork() {
        networkGlyph.textContent =
        frames[frame];
        
        if (
          frame <
          frames.length - 1
        ) {
          frame++;
          
          setTimeout(
            playNetwork,
            300
          );
        } else {
          frame = 0;
          
          setTimeout(
            playNetwork,
            3000
          );
        }
      }
      
      playNetwork();
    }
    
    // Box 3
    const uiGlyph =
    document.querySelector(
      '.glyph-ui'
    );
    
    if (uiGlyph) {
      const frames = [
        '□',
        '◱',
        '◰',
        '▣'
      ];
      
      let frame = 0;
      
      function playUI() {
        uiGlyph.textContent =
        frames[frame];
        
        if (
          frame <
          frames.length - 1
        ) {
          frame++;
          
          setTimeout(
            playUI,
            300
          );
        } else {
          frame = 0;
          
          setTimeout(
            playUI,
            3000
          );
        }
      }
      
      playUI();
    }
    
    // Box 4
    const stackGlyph =
    document.querySelector(
      '.glyph-stack'
    );
    
    if (stackGlyph) {
      const frames = [
        '•',
        '+',
        '×',
        '✦'
      ];
      
      let frame = 0;
      
      function playStack() {
        stackGlyph.textContent =
        frames[frame];
        
        if (
          frame <
          frames.length - 1
        ) {
          frame++;
          
          setTimeout(
            playStack,
            300
          );
        } else {
          frame = 0;
          
          setTimeout(
            playStack,
            3000
          );
        }
      }
      
      playStack();
    }
  }
  
  animateHeroScroll();
  animateServiceGlyph();
  animateParallax();
  
});

// ============================================
// CONTACT FORM (FORMSPREE AJAX)
// ============================================

document.addEventListener(
  'submit',
  async (e) => {
    
    if (
      e.target.id !==
      'contact-form'
    ) {
      return;
    }
    
    e.preventDefault();
    
    const form =
    e.target;
    
    const statusEl = document.getElementById('contact-status');
    const FORM_COOLDOWN_MS = 60000;
    const last = Number(localStorage.getItem('jp_last_inquiry')) || 0;
    
    // bots: hidden field filled, or submitted within 3s of page load
    const isBot =
    form.elements._gotcha.value !== '' ||
    performance.now() < 3000;
    
    if (!isBot && Date.now() - last < FORM_COOLDOWN_MS) {
      statusEl.textContent = 'Please wait a minute before sending another message.';
      return;
    }
    
    // bots get a fake success and nothing is sent
    if (isBot) {
      form.reset();
      statusEl.textContent = "Project inquiry sent successfully. I'll get back to you within 24 hours.";
      return;
    }
    
    const button =
    document.getElementById(
      'contact-submit'
    );
    
    const status =
    document.getElementById(
      'contact-status'
    );
    
    const originalText =
    button.textContent;
    
    button.disabled =
    true;
    
    button.textContent =
    'SENDING...';
    
    status.textContent =
    '';
    
    try {
      const response =
      await fetch(
        form.action,
        {
          method: 'POST',
          
          body:
          new FormData(
            form
          ),
          
          headers: {
            Accept:
            'application/json'
          }
        }
      );
      
      if (!response.ok) throw new Error(`Formspree HTTP ${response.status}`);

      localStorage.setItem('jp_last_inquiry', String(Date.now()));

      if (response.ok) {
        form.reset();
        
        button.textContent = 'SENT \u2713';
        
        button.classList.add(
          'is-success'
        );
        
        status.textContent =
        "Project inquiry sent successfully. I'll get back to you within 24 hours.";
        
        setTimeout(() => {
          button.textContent =
          originalText;
          
          button.classList.remove(
            'is-success'
          );
          
          status.textContent =
          '';
          
          button.disabled =
          false;
          
        }, 5000);
      }
      
    } catch {
      button.textContent =
      originalText;
      
      status.textContent =
      'Unable to send your inquiry. Please try again.';
    
      button.disabled = false;
    }
  }
);




