export const id = 47;
export const ids = [47];
export const modules = {
  5817: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      LEAVE_POINTER_MARGIN_PX: () => Ks,
      RECHECK_MS: () => Ds,
      iframeHost: () => Us,
      isNear: () => As,
      leaveCoverLine: () => as,
      overlaps: () => Os,
      resetLeaveCoverDebugForTest: () => es,
      startLeaveCoverDebug: () => Ns,
      startLeaveCoverProbe: () => ns,
      whereIs: () => Hs
    });
    var Ts = fs(5822),
      ws = fs(4071);
    const Ds = 2e3,
      Ks = 32,
      ls = 80,
      Fs = ".EverythingMenuBannerDiv";

    function vs(ss) {
      const Qs = ss.trim().replace(/[\s=]+/g, ".").slice(0, ls);
      return "" === Qs ? "-" : Qs
    }

    function Us(ss, Qs) {
      const fs = ss.getAttribute("src");
      if (null === fs || "" === fs.trim()) return "none";
      try {
        const ss = new URL(fs, Qs);
        return "http:" === ss.protocol || "https:" === ss.protocol ? ss.hostname : ss.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Hs(ss, Qs) {
      return null !== ss.closest(Fs) ? "banner" : null !== Qs && Qs.contains(ss) ? "app" : "body"
    }

    function as(ss, Qs, fs, Ts) {
      var ws, Ds, Ks, ls;
      if (null === ss || ss === Qs || Qs.contains(ss)) return null;
      const Fs = null === (ws = ss.ownerDocument.defaultView) || void 0 === ws ? void 0 : ws.getComputedStyle(ss),
        as = ss.getBoundingClientRect();
      return `leave covered ${[["trigger",Ts],["where",Hs(ss,fs)],["tag",ss.tagName.toLowerCase()],["id",vs(ss.id)],["class",vs(null!==(Ds=ss.getAttribute("class"))&&void 0!==Ds?Ds:"")],["z",vs(null!==(Ks=null===Fs||void 0===Fs?void 0:Fs.zIndex)&&void 0!==Ks?Ks:"")],["position",vs(null!==(ls=null===Fs||void 0===Fs?void 0:Fs.position)&&void 0!==ls?ls:"")],["size",`${Math.round(as.width)}x${Math.round(as.height)}`],["iframe","IFRAME"===ss.tagName?vs(Us(ss,ss.ownerDocument.baseURI)):"-"]].map((ss=>{let[Qs,fs]=ss;return`${Qs}=${fs}`})).join(" ")}`
    }

    function Bs(ss) {
      const Qs = ss.getBoundingClientRect();
      return 0 === Qs.width || 0 === Qs.height ? null : {
        x: Qs.left + Qs.width / 2,
        y: Qs.top + Qs.height / 2
      }
    }

    function Os(ss, Qs) {
      const fs = ss.getBoundingClientRect(),
        Ts = Qs.getBoundingClientRect();
      return Math.max(fs.left, Ts.left) < Math.min(fs.right, Ts.right) && Math.max(fs.top, Ts.top) < Math.min(fs.bottom, Ts.bottom)
    }

    function As(ss, Qs, fs, Ts) {
      const ws = ss.getBoundingClientRect();
      return Qs >= ws.left - Ts && Qs <= ws.right + Ts && fs >= ws.top - Ts && fs <= ws.bottom + Ts
    }

    function Ms(ss) {
      (0, ws.j)("leavecover", ss)
    }
    const ys = new Set;

    function es() {
      ys.clear()
    }

    function ns(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ms;
      const fs = ss.ownerDocument,
        Ts = fs.defaultView;
      if (null === Ts) return () => {};
      const ws = (ss, fs) => {
          null === ss || ys.has(fs) || (ys.add(fs), Qs(ss))
        },
        ls = Qs => {
          const Ts = ss.isConnected ? Bs(ss) : null;
          if (null === Ts) return;
          const Ds = fs.elementFromPoint(Ts.x, Ts.y);
          if (null !== Ds) {
            const Ts = fs.getElementById("root");
            ws(as(Ds, ss, Ts, Qs), Hs(Ds, Ts))
          }
        };
      let Fs = null;
      const vs = ss => {
        Fs = {
          x: ss.clientX,
          y: ss.clientY
        }
      };
      let Us = null;
      const es = () => {
          Us = setTimeout((() => {
            Us = null;
            const Qs = fs.activeElement;
            if ("IFRAME" !== (null === Qs || void 0 === Qs ? void 0 : Qs.tagName) || !ss.isConnected) return;
            const Ts = Bs(ss),
              Ds = null !== Ts && As(Qs, Ts.x, Ts.y, 0),
              ls = Fs,
              vs = null !== ls && As(ss, ls.x, ls.y, Ks);
            if (Os(Qs, ss) && (Ds || vs)) {
              const Ts = fs.getElementById("root");
              ws(as(Qs, ss, Ts, "blurIframe"), Hs(Qs, Ts))
            }
          }), 0)
        },
        ns = Ts.requestAnimationFrame((() => {
          ls("open")
        })),
        Ns = setTimeout((() => {
          ls("recheck")
        }), Ds);
      return Ts.addEventListener("pointermove", vs, {
        capture: !0,
        passive: !0
      }), Ts.addEventListener("pointerdown", vs, {
        capture: !0,
        passive: !0
      }), Ts.addEventListener("blur", es), () => {
        Ts.cancelAnimationFrame(ns), clearTimeout(Ns), null !== Us && clearTimeout(Us), Ts.removeEventListener("pointermove", vs, {
          capture: !0
        }), Ts.removeEventListener("pointerdown", vs, {
          capture: !0
        }), Ts.removeEventListener("blur", es)
      }
    }

    function Ns() {
      (0, Ts.g)(ns)
    }
  },
  5822: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;

    function ws(ss) {
      Ts = ss
    }

    function Ds() {
      return Ts
    }

    function Ks(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);