        /* ── SMOOTH SCROLL for all anchor links ── */
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', function(e) {
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            });
        });

        /* ── MAGIC CURSOR ── */
        const cur = document.getElementById('cursor'), ring = document.getElementById('cursor-ring');
        let mx = 0, my = 0, rx = 0, ry = 0;
        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cur.style.left = mx + 'px'; cur.style.top = my + 'px';
        });
        (function tr() {
            rx += (mx - rx) * .1; ry += (my - ry) * .1;
            ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
            requestAnimationFrame(tr);
        })();

        /* ── LOADER ── */
        (function () {
            const bar = document.getElementById('ldb'), pct = document.getElementById('ldp');
            let n = 0;
            const iv = setInterval(() => {
                n = Math.min(n + Math.random() * 14 + 4, 100);
                bar.style.width = n + '%'; pct.textContent = Math.floor(n) + '%';
                if (n >= 100) { clearInterval(iv); setTimeout(() => document.getElementById('ldr').classList.add('gone'), 350); }
            }, 70);
        })();

        /* ── SCROLL NAV ── */
        window.addEventListener('scroll', () => {
            document.getElementById('hdr').classList.toggle('sc', scrollY > 60);
        }, { passive: true });

        /* ── MOBILE NAV ── */
        function toggleM() {
            document.getElementById('hamBtn').classList.toggle('op');
            document.getElementById('mobNav').classList.toggle('op');
            document.body.style.overflow = document.getElementById('mobNav').classList.contains('op') ? 'hidden' : '';
        }
        function closeM() {
            document.getElementById('hamBtn').classList.remove('op');
            document.getElementById('mobNav').classList.remove('op');
            document.body.style.overflow = '';
        }

        /* ── THEME (default: dark) ── */
        function toggleTheme() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
            document.getElementById('themeIco').className = isDark ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
            localStorage.setItem('rjd-theme', isDark ? 'light' : 'dark');
        }
        (function () {
            const saved = localStorage.getItem('rjd-theme');
            if (saved === 'light') {
                document.documentElement.setAttribute('data-theme', 'light');
                document.getElementById('themeIco').className = 'bi bi-moon-fill';
            }
            // dark is already set via html attribute
        })();

        /* ── SCROLL REVEAL ── */
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
            });
        }, { threshold: 0.07, rootMargin: '0px 0px -24px 0px' });
        document.querySelectorAll('.sr,.srl,.srr').forEach(el => io.observe(el));

        /* ── COUNTER ANIMATION ── */
        const co = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                const el = e.target, t = +el.dataset.t || 0;
                let n = 0, inc = t / 55;
                const iv = setInterval(() => {
                    n = Math.min(n + inc, t); el.textContent = Math.floor(n);
                    if (n >= t) clearInterval(iv);
                }, 30);
                co.unobserve(el);
            });
        }, { threshold: .5 });
        document.querySelectorAll('.cnt').forEach(el => co.observe(el));

        /* ── FAQ ── */
        function doFaq(btn) {
            const r = btn.closest('.fqrow');
            document.querySelectorAll('.fqrow').forEach(x => { if (x !== r) x.classList.remove('op'); });
            r.classList.toggle('op');
        }

        /* ── CARD TILT ── */
        function bindTilt(selector) {
            document.querySelectorAll(selector).forEach(c => {
                c.addEventListener('mousemove', e => {
                    const r = c.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width - .5;
                    const y = (e.clientY - r.top) / r.height - .5;
                    c.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg) translateY(-4px)`;
                });
                c.addEventListener('mouseleave', () => { c.style.transform = ''; });
            });
        }
        bindTilt('.tcard');
        bindTilt('.bc');

        /* ── CONTACT FORM ── */
        function submitForm() {
            const g = id => document.getElementById(id);
            const name = g('cf_name').value.trim(), email = g('cf_email').value.trim(),
                  service = g('cf_service').value, budget = g('cf_budget').value,
                  phone = g('cf_phone').value, msg = g('cf_msg').value.trim(),
                  msgEl = g('cfMsg'), btn = g('cfBtn');
            msgEl.className = 'cf-msg';
            if (!name || !email || !msg) { msgEl.textContent = '⚠ Please fill in your Name, Email and Message.'; msgEl.className = 'cf-msg error show'; return; }
            if (!/\S+@\S+\.\S+/.test(email)) { msgEl.textContent = '⚠ Please enter a valid email address.'; msgEl.className = 'cf-msg error show'; return; }
            btn.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...'; btn.disabled = true;
            const done = () => {
                msgEl.innerHTML = '<i class="bi bi-check-circle-fill"></i> Thank you! Your message is on its way. We\'ll reply within 24 hours.';
                msgEl.className = 'cf-msg success show';
                ['cf_name','cf_email','cf_phone','cf_msg'].forEach(id => g(id).value = '');
                g('cf_service').value = ''; g('cf_budget').value = '';
                btn.innerHTML = '<i class="bi bi-check-circle-fill btn-icon"></i> Sent Successfully!';
                setTimeout(() => { btn.innerHTML = '<i class="bi bi-send-fill btn-icon"></i> Send Message'; btn.disabled = false; }, 4000);
            };
            const fallback = () => {
                const sub = encodeURIComponent('New Enquiry from ' + name + (service ? ' — ' + service : ''));
                const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nPhone: ' + (phone || 'Not provided') + '\nService: ' + (service || 'Not specified') + '\nBudget: ' + (budget || 'Not specified') + '\n\nMessage:\n' + msg);
                window.location.href = 'mailto:rjdnextgen@gmail.com?subject=' + sub + '&body=' + body;
                done();
            };
            fetch('https://formsubmit.co/ajax/rjdnextgen@gmail.com', {
                method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({ name, email, phone, service, budget, message: msg, _subject: 'New enquiry from rjdnextgen.com — ' + name, _template: 'table' })
            }).then(r => r.json()).then(d => (d.success === true || d.success === 'true') ? done() : fallback()).catch(fallback);
        }

        document.querySelectorAll('.cf-input,.cf-select').forEach(el => {
            el.addEventListener('keydown', e => { if (e.key === 'Enter') submitForm(); });
        });
  