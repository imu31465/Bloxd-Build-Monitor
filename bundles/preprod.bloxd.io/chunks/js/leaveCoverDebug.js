export const id = 50;
export const ids = [50];
export const modules = {
  6683: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      LEAVE_POINTER_MARGIN_PX: () => fb,
      RECHECK_MS: () => rb,
      iframeHost: () => wb,
      isNear: () => Pb,
      leaveCoverLine: () => sb,
      overlaps: () => zb,
      resetLeaveCoverDebugForTest: () => eb,
      startLeaveCoverDebug: () => pb,
      startLeaveCoverProbe: () => Kb,
      whereIs: () => Nb
    });
    var Yb = Qb(6690),
      Vb = Qb(4419),
      Hb = Qb(2159),
      Sb = Qb(6692);
    const rb = 2e3,
      fb = 32,
      mb = 80,
      Ab = ".EverythingMenuBannerDiv";

    function Fb(bb) {
      const Lb = bb.trim().replace(/[\s=]+/g, ".").slice(0, mb);
      return "" === Lb ? "-" : Lb
    }

    function wb(bb, Lb) {
      const Qb = bb.getAttribute("src");
      if (null === Qb || "" === Qb.trim()) return "none";
      try {
        const bb = new URL(Qb, Lb);
        return "http:" === bb.protocol || "https:" === bb.protocol ? bb.hostname : bb.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Xb(bb) {
      const Lb = bb.closest(`#${Sb.f}`);
      return null === Lb ? "no" : Lb === bb ? "self" : "inside"
    }

    function Gb(bb) {
      const Lb = Number.parseFloat(bb.opacity);
      return Number.isNaN(Lb) ? 1 : Lb
    }

    function Tb(bb, Lb) {
      return String(Number(bb.toFixed(Lb)))
    }
    const kb = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function ib(bb, Lb) {
      const Qb = Lb.getComputedStyle(bb);
      let Yb = Gb(Qb);
      for (let Vb = bb.parentElement; null !== Vb; Vb = Vb.parentElement) Yb *= Gb(Lb.getComputedStyle(Vb));
      return {
        opacity: `${Fb(Qb.opacity)}/${Tb(Yb,2)}`,
        visibility: Fb(Qb.visibility),
        display: Fb(Qb.display)
      }
    }

    function ab(bb) {
      const Lb = bb.getBoundingClientRect();
      return `${Math.round(Lb.width)}x${Math.round(Lb.height)}`
    }

    function lb() {
      if ((0, Hb.g)()) return "showing";
      const bb = (0, Hb.d)();
      return null === bb ? "-" : Tb(Math.max(0, performance.now() - bb.endedAt) / 1e3, 1)
    }

    function Nb(bb, Lb) {
      return null !== bb.closest(Ab) ? "banner" : null !== Lb && Lb.contains(bb) ? "app" : "body"
    }

    function sb(bb, Lb, Qb, Yb) {
      var Vb, Hb, Sb;
      if (null === bb || bb === Lb || Lb.contains(bb)) return null;
      const rb = bb.ownerDocument.defaultView,
        fb = null === rb || void 0 === rb ? void 0 : rb.getComputedStyle(bb),
        mb = null === rb ? kb : ib(bb, rb),
        Ab = "IFRAME" === bb.tagName ? bb : bb.contains(Lb) ? null : bb.querySelector("iframe"),
        Gb = null === Ab || null === rb ? kb : ib(Ab, rb);
      return `leave covered ${[["trigger",Yb],["where",Nb(bb,Qb)],["tag",bb.tagName.toLowerCase()],["id",Fb(bb.id)],["class",Fb(null!==(Vb=bb.getAttribute("class"))&&void 0!==Vb?Vb:"")],["z",Fb(null!==(Hb=null===fb||void 0===fb?void 0:fb.zIndex)&&void 0!==Hb?Hb:"")],["position",Fb(null!==(Sb=null===fb||void 0===fb?void 0:fb.position)&&void 0!==Sb?Sb:"")],["size",ab(bb)],["iframe",null===Ab?"-":Fb(wb(Ab,bb.ownerDocument.baseURI))],["preroll",Xb(bb)],["opacity",mb.opacity],["visibility",mb.visibility],["display",mb.display],["frameSize",null===Ab?"-":ab(Ab)],["frameOpacity",Gb.opacity],["frameVisibility",Gb.visibility],["frameDisplay",Gb.display],["adEndedAgo",lb()]].map((bb=>{let[Lb,Qb]=bb;return`${Lb}=${Qb}`})).join(" ")}`
    }

    function xb(bb) {
      const Lb = bb.getBoundingClientRect();
      return 0 === Lb.width || 0 === Lb.height ? null : {
        x: Lb.left + Lb.width / 2,
        y: Lb.top + Lb.height / 2
      }
    }

    function zb(bb, Lb) {
      const Qb = bb.getBoundingClientRect(),
        Yb = Lb.getBoundingClientRect();
      return Math.max(Qb.left, Yb.left) < Math.min(Qb.right, Yb.right) && Math.max(Qb.top, Yb.top) < Math.min(Qb.bottom, Yb.bottom)
    }

    function Pb(bb, Lb, Qb, Yb) {
      const Vb = bb.getBoundingClientRect();
      return Lb >= Vb.left - Yb && Lb <= Vb.right + Yb && Qb >= Vb.top - Yb && Qb <= Vb.bottom + Yb
    }

    function gb(bb) {
      (0, Vb.j)("leavecover", bb)
    }
    const Jb = new Set;

    function eb() {
      Jb.clear()
    }

    function Kb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gb;
      const Qb = bb.ownerDocument,
        Yb = Qb.defaultView;
      if (null === Yb) return () => {};
      const Vb = (bb, Qb) => {
          null === bb || Jb.has(Qb) || (Jb.add(Qb), Lb(bb))
        },
        Hb = Lb => {
          const Yb = bb.isConnected ? xb(bb) : null;
          if (null === Yb) return;
          const Hb = Qb.elementFromPoint(Yb.x, Yb.y);
          if (null !== Hb) {
            const Yb = Qb.getElementById("root");
            Vb(sb(Hb, bb, Yb, Lb), Nb(Hb, Yb))
          }
        };
      let Sb = null;
      const mb = bb => {
        Sb = {
          x: bb.clientX,
          y: bb.clientY
        }
      };
      let Ab = null;
      const Fb = () => {
          Ab = setTimeout((() => {
            Ab = null;
            const Lb = Qb.activeElement;
            if ("IFRAME" !== (null === Lb || void 0 === Lb ? void 0 : Lb.tagName) || !bb.isConnected) return;
            const Yb = xb(bb),
              Hb = null !== Yb && Pb(Lb, Yb.x, Yb.y, 0),
              rb = Sb,
              mb = null !== rb && Pb(bb, rb.x, rb.y, fb);
            if (zb(Lb, bb) && (Hb || mb)) {
              const Yb = Qb.getElementById("root");
              Vb(sb(Lb, bb, Yb, "blurIframe"), Nb(Lb, Yb))
            }
          }), 0)
        },
        wb = Yb.requestAnimationFrame((() => {
          Hb("open")
        })),
        Xb = setTimeout((() => {
          Hb("recheck")
        }), rb);
      return Yb.addEventListener("pointermove", mb, {
        capture: !0,
        passive: !0
      }), Yb.addEventListener("pointerdown", mb, {
        capture: !0,
        passive: !0
      }), Yb.addEventListener("blur", Fb), () => {
        Yb.cancelAnimationFrame(wb), clearTimeout(Xb), null !== Ab && clearTimeout(Ab), Yb.removeEventListener("pointermove", mb, {
          capture: !0
        }), Yb.removeEventListener("pointerdown", mb, {
          capture: !0
        }), Yb.removeEventListener("blur", Fb)
      }
    }

    function pb() {
      (0, Yb.i)(Kb)
    }
  },
  6690: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Hb,
      i: () => Vb
    });
    let Yb = null;

    function Vb(bb) {
      Yb = bb
    }

    function Hb() {
      return Yb
    }

    function Sb(bb) {
      return "bloxd" === bb.site && !bb.isMobileApp && !bb.isTouchScreen
    }
  },
  6692: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      f: () => Yb
    });
    const Yb = "preroll",
      Vb = "PrerollWaiting",
      Hb = 1e4,
      Sb = /click the play icon/i,
      rb = 200;
    let fb = 0;

    function mb(bb) {
      const Lb = [...bb.querySelectorAll("video")];
      for (const Qb of bb.querySelectorAll("iframe")) {
        let bb = null;
        try {
          bb = Qb.contentDocument
        } catch {}
        null !== bb && Lb.push(...mb(bb))
      }
      return Lb
    }

    function Ab(bb) {
      return bb.clientWidth > 1 && bb.clientHeight > 1
    }

    function Fb(bb) {
      return !bb.paused && bb.currentTime > 0
    }

    function wb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hb;
      const Qb = document.getElementById(Yb);
      if (null === Qb) return bb(), () => {};
      let wb = !1;
      const Xb = Lb => {
          wb || (wb = !0, clearInterval(zb), clearTimeout(Pb), xb.disconnect(), kb.clear(), lb.abort(), fb--, 0 === fb && Qb.classList.remove(Vb), Lb && bb())
        },
        Gb = new WeakSet,
        Tb = new WeakSet,
        kb = new Set,
        ib = bb => {
          xb.observe(bb, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        ab = new WeakSet,
        lb = new AbortController,
        Nb = bb => {
          if (wb) return;
          ab.has(bb) || (ab.add(bb), bb.addEventListener("load", (() => {
            Nb(bb)
          }), {
            signal: lb.signal
          }));
          let Lb = null;
          try {
            Lb = bb.contentDocument
          } catch {}
          if (null !== Lb && !kb.has(Lb)) {
            kb.add(Lb), ib(Lb);
            for (const bb of Lb.querySelectorAll("iframe")) Nb(bb)
          }
        },
        sb = bb => {
          let Lb = !1;
          for (const Vb of bb) {
            var Qb;
            "characterData" === Vb.type && Sb.test(null !== (Qb = Vb.target.textContent) && void 0 !== Qb ? Qb : "") && (Lb = !0), "attributes" === Vb.type && (null === Vb.oldValue || Vb.target.hasAttribute("autoplay") || Gb.add(Vb.target));
            for (const bb of Vb.addedNodes) {
              var Yb;
              if (Sb.test(null !== (Yb = bb.textContent) && void 0 !== Yb ? Yb : "") && (Lb = !0), "IFRAME" === bb.nodeName) Nb(bb);
              else if (bb.nodeType === Node.ELEMENT_NODE)
                for (const Lb of bb.querySelectorAll("iframe")) Nb(Lb)
            }
          }
          Lb && Xb(!0)
        },
        xb = new MutationObserver(sb);
      ib(Qb);
      for (const Yb of Qb.querySelectorAll("iframe")) Nb(Yb);
      fb++, Qb.classList.add(Vb);
      const zb = setInterval((() => {
          if (sb(xb.takeRecords()), !wb) {
            for (const bb of Qb.querySelectorAll("iframe")) Nb(bb);
            for (const bb of mb(Qb))
              if (bb.autoplay ? Tb.add(bb) : Tb.has(bb) && Gb.add(bb), Ab(bb) && (Fb(bb) || Gb.has(bb) && !bb.autoplay)) return void Xb(!0)
          }
        }), rb),
        Pb = setTimeout((() => {
          console.warn(`AD: no ad video played in #preroll within ${Lb/1e3}s, letting it take clicks`), Xb(!0)
        }), Lb);
      return () => {
        Xb(!1)
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);