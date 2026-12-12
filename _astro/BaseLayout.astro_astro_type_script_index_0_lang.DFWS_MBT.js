var e = (e, t = document) => t.querySelector(e),
  t = (e, t = document) => Array.from(t.querySelectorAll(e)),
  n = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function r() {
  let t = e(`.responsive-menu-toggle`),
    n = e(`#Top_bar #menu`);
  t &&
    n &&
    (t.addEventListener(`click`, (e) => {
      e.preventDefault();
      let r = !t.classList.contains(`active`);
      (t.classList.toggle(`active`, r),
        t.setAttribute(`aria-expanded`, String(r)),
        t.setAttribute(`aria-label`, r ? `Fechar menu` : `Abrir menu`),
        (n.style.display = r ? `block` : ``));
    }),
    window.addEventListener(`resize`, () => {
      window.innerWidth >= 1240 &&
        t.classList.contains(`active`) &&
        (t.classList.remove(`active`),
        t.setAttribute(`aria-expanded`, `false`),
        (n.style.display = ``));
    }));
}
function i() {
  let t = e(`#Top_bar .top_bar_left`),
    n = e(`#Top_bar .top_bar_right`),
    r = e(`#Top_bar .column.one`);
  if (!t || !r) return;
  let i = (e) => {
      let t = getComputedStyle(e);
      return e.clientWidth || parseFloat(t.width) || 0;
    },
    a = () => {
      let e = n ? i(n) : 0;
      (e && (e += 10), (t.style.width = `${i(r) - e}px`));
    };
  (a(),
    window.addEventListener(`resize`, a),
    window.addEventListener(`load`, a),
    document.fonts?.ready.then(a));
}
function a() {
  let e = t(`.animate[data-anim-type]`),
    r = (e) => e.classList.add(e.dataset.animType || `fadeIn`);
  if (n || window.innerWidth < 960 || !(`IntersectionObserver` in window)) {
    e.forEach(r);
    return;
  }
  let i = new IntersectionObserver(
    (e) =>
      e.forEach((e) => {
        e.isIntersecting && (r(e.target), i.unobserve(e.target));
      }),
    { threshold: 0.01 },
  );
  e.forEach((e) => i.observe(e));
}
function o() {
  let e = t(`.bars_list`);
  if (!e.length) return;
  if (!(`IntersectionObserver` in window)) {
    e.forEach((e) => e.classList.add(`hover`));
    return;
  }
  let n = new IntersectionObserver((e) =>
    e.forEach((e) => {
      e.isIntersecting &&
        (e.target.classList.add(`hover`), n.unobserve(e.target));
    }),
  );
  e.forEach((e) => n.observe(e));
}
function s() {
  let r = navigator.userAgent,
    i = /WebKit/.test(r) && /Mobile/.test(r);
  if (n || i || window.innerWidth < 768) return;
  let a = e(`#Header_wrapper[data-enllax-ratio]`),
    o = a ? parseFloat(a.dataset.enllaxRatio || `0`) : 0,
    s = a ? a.getBoundingClientRect().top + window.scrollY : 0,
    c = [],
    l = (e) => {
      let { img: t, parent: n } = e,
        r = t.naturalWidth,
        i = t.naturalHeight;
      if (!r || !i) return;
      let a = n.offsetWidth,
        o = n.offsetHeight,
        s = window.innerHeight;
      s > o && (o = s);
      let c = r / a,
        l,
        u;
      (i / c < o
        ? ((l = r / (i / o)), (u = o), l > r && ((l = r), (u = i)))
        : ((l = a), (u = i / c)),
        (t.style.width = `${l}px`),
        (t.style.height = `${u}px`),
        t.classList.add(`is-positioned`),
        (e.left = (a - l) / 2));
      let d = n.getBoundingClientRect().top + window.scrollY;
      ((e.min = d - s),
        (e.max = d + n.offsetHeight),
        (e.height = e.max - e.min),
        (e.winH = s));
    },
    u = (e, t) => {
      if (!e.height || t < e.min || t > e.max) return;
      let n = t - e.min,
        r = n / e.height,
        i = e.winH + r * 500 - n - 500 * (e.winH / e.height);
      e.img.style.transform = `translate3d(${e.left}px, ${-Math.round(i)}px, 0)`;
    };
  t(`img.mfn-parallax`).forEach((e) => {
    let t = {
        img: e,
        parent: e.parentElement,
        left: 0,
        min: 0,
        max: 0,
        height: 0,
        winH: 0,
      },
      n = () => {
        (l(t), u(t, window.scrollY));
      };
    (e.complete ? n() : e.addEventListener(`load`, n, { once: !0 }), c.push(t));
  });
  let d = !1,
    f = () => {
      d ||
        ((d = !0),
        requestAnimationFrame(() => {
          let e = window.scrollY;
          (a &&
            o &&
            !document.body.classList.contains(`template-slider`) &&
            (a.style.backgroundPosition = `center ${-Math.round((s - e) * o)}px`),
            c.forEach((t) => u(t, e)),
            (d = !1));
        }));
    };
  (window.addEventListener(`scroll`, f, { passive: !0 }),
    window.addEventListener(`resize`, () => {
      (c.forEach(l), f());
    }),
    f());
}
function c() {
  e(`#back_to_top`)?.addEventListener(`click`, (e) => {
    (e.preventDefault(),
      window.scrollTo({ top: 0, behavior: n ? `auto` : `smooth` }));
  });
}
function l() {
  let t = e(`.joinchat`);
  if (!t) return;
  let n = parseFloat(t.dataset.delay || `3`) * 1e3;
  setTimeout(() => t.classList.add(`joinchat--show`), n);
}
function u() {
  let n = e(`#Filters`);
  if (!n) return;
  let r = t(`.filters_wrapper > ul`, n),
    i = e(`.filters_wrapper`, n);
  (t(`.filters_buttons .open`, n).forEach((e) => {
    e.addEventListener(`click`, (a) => {
      a.preventDefault();
      let o = e.parentElement?.className.split(` `)[0];
      (r.forEach((e) => {
        let t =
          e.classList.contains(o || ``) && !e.classList.contains(`is-open`);
        e.classList.toggle(`is-open`, t);
      }),
        t(`.filters_buttons li`, n).forEach((e) =>
          e.classList.remove(`current`),
        ));
      let s = r.some((e) => e.classList.contains(`is-open`));
      (s && e.parentElement?.classList.add(`current`),
        i && (i.style.display = s ? `block` : ``));
    });
  }),
    t(`.filters_wrapper li.close a`, n).forEach((e) =>
      e.addEventListener(`click`, (e) => {
        (e.preventDefault(),
          r.forEach((e) => e.classList.remove(`is-open`)),
          t(`.filters_buttons li`, n).forEach((e) =>
            e.classList.remove(`current`),
          ),
          i && (i.style.display = ``));
      }),
    ));
}
var d = {
  required: `Please fill the required field.`,
  email: `Email address seems invalid.`,
  tel: `Telephone number seems invalid.`,
  errors: `Validation errors occurred. Please confirm the fields and submit it again.`,
};
function f() {
  t(`form.lf-wa-form`).forEach((n) => {
    let r = e(`.wpcf7-response-output`, n),
      i = () => {
        (t(`.wpcf7-not-valid-tip`, n).forEach((e) => e.remove()),
          t(`.wpcf7-not-valid`, n).forEach((e) => {
            (e.classList.remove(`wpcf7-not-valid`),
              e.setAttribute(`aria-invalid`, `false`));
          }));
      },
      a = (e, t) => {
        (e.classList.add(`wpcf7-not-valid`),
          e.setAttribute(`aria-invalid`, `true`));
        let n = document.createElement(`span`);
        ((n.className = `wpcf7-not-valid-tip`),
          (n.id = `${e.id}-err`),
          (n.textContent = t),
          e.setAttribute(`aria-describedby`, n.id),
          e.insertAdjacentElement(`afterend`, n));
      };
    n.addEventListener(`submit`, (e) => {
      (e.preventDefault(),
        i(),
        (r.className = `wpcf7-response-output`),
        (r.textContent = ``));
      let t = (e) => n.elements.namedItem(e),
        o = t(`your-name`),
        s = t(`your-email`),
        c = t(`telefone`),
        l = t(`your-subject`),
        u = t(`your-message`),
        f = [];
      if (
        (o.value.trim() || (a(o, d.required), f.push(o)),
        s.value.trim()
          ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.value.trim()) ||
            (a(s, d.email), f.push(s))
          : (a(s, d.required), f.push(s)),
        c.value.trim() &&
          !/^[\d\s()+\-.]{8,}$/.test(c.value.trim()) &&
          (a(c, d.tel), f.push(c)),
        f.length)
      ) {
        (r.classList.add(`wpcf7-validation-errors`),
          (r.textContent = d.errors),
          f[0].focus());
        return;
      }
      let p = (n.dataset.whatsapp || ``).replace(/\D/g, ``);
      if (!/^55\d{10,11}$/.test(p)) return;
      let m = [
        `*Desentupidora Limpa Fácil* — formulário da página ${n.dataset.page || ``}`.trim(),
        `Nome: ${o.value.trim()}`,
        `E-mail: ${s.value.trim()}`,
      ];
      (c.value.trim() && m.push(`Telefone: ${c.value.trim()}`),
        l.value.trim() && m.push(`Assunto: ${l.value.trim()}`),
        u.value.trim() && m.push(`Mensagem: ${u.value.trim()}`));
      let h = `https://wa.me/${p}?text=${encodeURIComponent(
          m.join(`
`),
        )}`,
        g = window.open(h, `_blank`);
      (g && (g.opener = null),
        r.classList.add(`lf-wa-ok`),
        (r.innerHTML = ``),
        r.append(
          document.createTextNode(
            g
              ? `Sua mensagem foi preparada no WhatsApp. Confirme o envio por lá. `
              : `Continue no WhatsApp para enviar sua mensagem: `,
          ),
        ));
      let _ = document.createElement(`a`);
      ((_.href = h),
        (_.target = `_blank`),
        (_.rel = `noopener`),
        (_.textContent = `Continuar no WhatsApp`),
        r.append(_));
    });
  });
}
function p() {
  let r = e(`.lf-slider`);
  if (!r) return;
  let i = t(`.lf-slide`, r);
  if (i.length < 2) return;
  let a = parseInt(r.dataset.delay || `9000`, 10),
    o = 0,
    s,
    c = !1,
    l = (e) => {
      let n = i[o];
      o = (e + i.length) % i.length;
      let r = i[o];
      n !== r &&
        (n.classList.remove(`is-active`),
        n.setAttribute(`aria-hidden`, `true`),
        t(`a`, n).forEach((e) => e.setAttribute(`tabindex`, `-1`)),
        r.classList.add(`is-active`),
        r.removeAttribute(`aria-hidden`),
        t(`a`, r).forEach((e) => e.removeAttribute(`tabindex`)),
        t(`img[loading="lazy"]`, r).forEach((e) => (e.loading = `eager`)));
    },
    u = () => {
      (window.clearTimeout(s),
        !c &&
          !n &&
          (s = window.setTimeout(() => {
            (l(o + 1), u());
          }, a)));
    };
  (e(`.lf-arrow--prev`, r)?.addEventListener(`click`, () => {
    (l(o - 1), u());
  }),
    e(`.lf-arrow--next`, r)?.addEventListener(`click`, () => {
      (l(o + 1), u());
    }),
    r.addEventListener(`mouseenter`, () => {
      ((c = !0), window.clearTimeout(s));
    }),
    r.addEventListener(`mouseleave`, () => {
      ((c = !1), u());
    }),
    r.addEventListener(`focusin`, () => {
      ((c = !0), window.clearTimeout(s));
    }),
    r.addEventListener(`focusout`, () => {
      ((c = !1), u());
    }));
  let d = null,
    f;
  (r.addEventListener(
    `touchstart`,
    (e) => {
      ((d = e.touches[0].clientX),
        r.classList.add(`show-arrows`),
        window.clearTimeout(f));
    },
    { passive: !0 },
  ),
    r.addEventListener(`touchend`, (e) => {
      if (d !== null) {
        let t = e.changedTouches[0].clientX - d;
        Math.abs(t) > 40 && (l(t < 0 ? o + 1 : o - 1), u());
      }
      ((d = null),
        (f = window.setTimeout(() => r.classList.remove(`show-arrows`), 1200)));
    }),
    document.addEventListener(`visibilitychange`, () =>
      document.hidden ? window.clearTimeout(s) : u(),
    ),
    u());
}
(r(), i(), a(), o(), s(), c(), l(), u(), f(), p());
