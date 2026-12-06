export const id = 50;
export const ids = [50];
export const modules = {
  6533: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      LEAVE_POINTER_MARGIN_PX: () => Os,
      RECHECK_MS: () => Ps,
      iframeHost: () => Ds,
      isNear: () => vs,
      leaveCoverLine: () => Ss,
      overlaps: () => ns,
      resetLeaveCoverDebugForTest: () => Gs,
      startLeaveCoverDebug: () => Fs,
      startLeaveCoverProbe: () => as,
      whereIs: () => As
    });
    var ks = ts(6536),
      os = ts(4391),
      Es = ts(2062);
    const Ps = 2e3,
      Os = 32,
      zs = 80,
      hs = ".EverythingMenuBannerDiv",
      ps = "preroll";

    function xs(ss) {
      const Cs = ss.trim().replace(/[\s=]+/g, ".").slice(0, zs);
      return "" === Cs ? "-" : Cs
    }

    function Ds(ss, Cs) {
      const ts = ss.getAttribute("src");
      if (null === ts || "" === ts.trim()) return "none";
      try {
        const ss = new URL(ts, Cs);
        return "http:" === ss.protocol || "https:" === ss.protocol ? ss.hostname : ss.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function qs(ss) {
      const Cs = ss.closest(`#${ps}`);
      return null === Cs ? "no" : Cs === ss ? "self" : "inside"
    }

    function fs(ss) {
      const Cs = Number.parseFloat(ss.opacity);
      return Number.isNaN(Cs) ? 1 : Cs
    }

    function Hs(ss, Cs) {
      return String(Number(ss.toFixed(Cs)))
    }
    const Ts = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Ms(ss, Cs) {
      const ts = Cs.getComputedStyle(ss);
      let ks = fs(ts);
      for (let os = ss.parentElement; null !== os; os = os.parentElement) ks *= fs(Cs.getComputedStyle(os));
      return {
        opacity: `${xs(ts.opacity)}/${Hs(ks,2)}`,
        visibility: xs(ts.visibility),
        display: xs(ts.display)
      }
    }

    function ws(ss) {
      const Cs = ss.getBoundingClientRect();
      return `${Math.round(Cs.width)}x${Math.round(Cs.height)}`
    }

    function Xs() {
      if ((0, Es.e)()) return "showing";
      const ss = (0, Es.b)();
      return null === ss ? "-" : Hs(Math.max(0, performance.now() - ss.endedAt) / 1e3, 1)
    }

    function As(ss, Cs) {
      return null !== ss.closest(hs) ? "banner" : null !== Cs && Cs.contains(ss) ? "app" : "body"
    }

    function Ss(ss, Cs, ts, ks) {
      var os, Es, Ps;
      if (null === ss || ss === Cs || Cs.contains(ss)) return null;
      const Os = ss.ownerDocument.defaultView,
        zs = null === Os || void 0 === Os ? void 0 : Os.getComputedStyle(ss),
        hs = null === Os ? Ts : Ms(ss, Os),
        ps = "IFRAME" === ss.tagName ? ss : ss.contains(Cs) ? null : ss.querySelector("iframe"),
        fs = null === ps || null === Os ? Ts : Ms(ps, Os);
      return `leave covered ${[["trigger",ks],["where",As(ss,ts)],["tag",ss.tagName.toLowerCase()],["id",xs(ss.id)],["class",xs(null!==(os=ss.getAttribute("class"))&&void 0!==os?os:"")],["z",xs(null!==(Es=null===zs||void 0===zs?void 0:zs.zIndex)&&void 0!==Es?Es:"")],["position",xs(null!==(Ps=null===zs||void 0===zs?void 0:zs.position)&&void 0!==Ps?Ps:"")],["size",ws(ss)],["iframe",null===ps?"-":xs(Ds(ps,ss.ownerDocument.baseURI))],["preroll",qs(ss)],["opacity",hs.opacity],["visibility",hs.visibility],["display",hs.display],["frameSize",null===ps?"-":ws(ps)],["frameOpacity",fs.opacity],["frameVisibility",fs.visibility],["frameDisplay",fs.display],["adEndedAgo",Xs()]].map((ss=>{let[Cs,ts]=ss;return`${Cs}=${ts}`})).join(" ")}`
    }

    function us(ss) {
      const Cs = ss.getBoundingClientRect();
      return 0 === Cs.width || 0 === Cs.height ? null : {
        x: Cs.left + Cs.width / 2,
        y: Cs.top + Cs.height / 2
      }
    }

    function ns(ss, Cs) {
      const ts = ss.getBoundingClientRect(),
        ks = Cs.getBoundingClientRect();
      return Math.max(ts.left, ks.left) < Math.min(ts.right, ks.right) && Math.max(ts.top, ks.top) < Math.min(ts.bottom, ks.bottom)
    }

    function vs(ss, Cs, ts, ks) {
      const os = ss.getBoundingClientRect();
      return Cs >= os.left - ks && Cs <= os.right + ks && ts >= os.top - ks && ts <= os.bottom + ks
    }

    function ls(ss) {
      (0, os.k)("leavecover", ss)
    }
    const Vs = new Set;

    function Gs() {
      Vs.clear()
    }

    function as(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ls;
      const ts = ss.ownerDocument,
        ks = ts.defaultView;
      if (null === ks) return () => {};
      const os = (ss, ts) => {
          null === ss || Vs.has(ts) || (Vs.add(ts), Cs(ss))
        },
        Es = Cs => {
          const ks = ss.isConnected ? us(ss) : null;
          if (null === ks) return;
          const Es = ts.elementFromPoint(ks.x, ks.y);
          if (null !== Es) {
            const ks = ts.getElementById("root");
            os(Ss(Es, ss, ks, Cs), As(Es, ks))
          }
        };
      let zs = null;
      const hs = ss => {
        zs = {
          x: ss.clientX,
          y: ss.clientY
        }
      };
      let ps = null;
      const xs = () => {
          ps = setTimeout((() => {
            ps = null;
            const Cs = ts.activeElement;
            if ("IFRAME" !== (null === Cs || void 0 === Cs ? void 0 : Cs.tagName) || !ss.isConnected) return;
            const ks = us(ss),
              Es = null !== ks && vs(Cs, ks.x, ks.y, 0),
              Ps = zs,
              hs = null !== Ps && vs(ss, Ps.x, Ps.y, Os);
            if (ns(Cs, ss) && (Es || hs)) {
              const ks = ts.getElementById("root");
              os(Ss(Cs, ss, ks, "blurIframe"), As(Cs, ks))
            }
          }), 0)
        },
        Ds = ks.requestAnimationFrame((() => {
          Es("open")
        })),
        qs = setTimeout((() => {
          Es("recheck")
        }), Ps);
      return ks.addEventListener("pointermove", hs, {
        capture: !0,
        passive: !0
      }), ks.addEventListener("pointerdown", hs, {
        capture: !0,
        passive: !0
      }), ks.addEventListener("blur", xs), () => {
        ks.cancelAnimationFrame(Ds), clearTimeout(qs), null !== ps && clearTimeout(ps), ks.removeEventListener("pointermove", hs, {
          capture: !0
        }), ks.removeEventListener("pointerdown", hs, {
          capture: !0
        }), ks.removeEventListener("blur", xs)
      }
    }

    function Fs() {
      (0, ks.h)(as)
    }
  },
  6536: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      f: () => Es,
      h: () => os
    });
    let ks = null;

    function os(ss) {
      ks = ss
    }

    function Es() {
      return ks
    }

    function Ps(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);