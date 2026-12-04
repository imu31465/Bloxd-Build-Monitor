export const id = 50;
export const ids = [50];
export const modules = {
  6383: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      LEAVE_POINTER_MARGIN_PX: () => gs,
      RECHECK_MS: () => bs,
      iframeHost: () => ds,
      isNear: () => Es,
      leaveCoverLine: () => Us,
      overlaps: () => Ws,
      resetLeaveCoverDebugForTest: () => ps,
      startLeaveCoverDebug: () => Ks,
      startLeaveCoverProbe: () => Hs,
      whereIs: () => Zs
    });
    var Ps = qs(6389),
      as = qs(4321),
      Ys = qs(2087);
    const bs = 2e3,
      gs = 32,
      vs = 80,
      Fs = ".EverythingMenuBannerDiv",
      zs = "preroll";

    function Xs(ss) {
      const Ms = ss.trim().replace(/[\s=]+/g, ".").slice(0, vs);
      return "" === Ms ? "-" : Ms
    }

    function ds(ss, Ms) {
      const qs = ss.getAttribute("src");
      if (null === qs || "" === qs.trim()) return "none";
      try {
        const ss = new URL(qs, Ms);
        return "http:" === ss.protocol || "https:" === ss.protocol ? ss.hostname : ss.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function os(ss) {
      const Ms = ss.closest(`#${zs}`);
      return null === Ms ? "no" : Ms === ss ? "self" : "inside"
    }

    function Bs(ss) {
      const Ms = Number.parseFloat(ss.opacity);
      return Number.isNaN(Ms) ? 1 : Ms
    }

    function Os(ss, Ms) {
      return String(Number(ss.toFixed(Ms)))
    }
    const is = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Ds(ss, Ms) {
      const qs = Ms.getComputedStyle(ss);
      let Ps = Bs(qs);
      for (let as = ss.parentElement; null !== as; as = as.parentElement) Ps *= Bs(Ms.getComputedStyle(as));
      return {
        opacity: `${Xs(qs.opacity)}/${Os(Ps,2)}`,
        visibility: Xs(qs.visibility),
        display: Xs(qs.display)
      }
    }

    function ts(ss) {
      const Ms = ss.getBoundingClientRect();
      return `${Math.round(Ms.width)}x${Math.round(Ms.height)}`
    }

    function Gs() {
      if ((0, Ys.i)()) return "showing";
      const ss = (0, Ys.e)();
      return null === ss ? "-" : Os(Math.max(0, performance.now() - ss.endedAt) / 1e3, 1)
    }

    function Zs(ss, Ms) {
      return null !== ss.closest(Fs) ? "banner" : null !== Ms && Ms.contains(ss) ? "app" : "body"
    }

    function Us(ss, Ms, qs, Ps) {
      var as, Ys, bs;
      if (null === ss || ss === Ms || Ms.contains(ss)) return null;
      const gs = ss.ownerDocument.defaultView,
        vs = null === gs || void 0 === gs ? void 0 : gs.getComputedStyle(ss),
        Fs = null === gs ? is : Ds(ss, gs),
        zs = "IFRAME" === ss.tagName ? ss : ss.contains(Ms) ? null : ss.querySelector("iframe"),
        Bs = null === zs || null === gs ? is : Ds(zs, gs);
      return `leave covered ${[["trigger",Ps],["where",Zs(ss,qs)],["tag",ss.tagName.toLowerCase()],["id",Xs(ss.id)],["class",Xs(null!==(as=ss.getAttribute("class"))&&void 0!==as?as:"")],["z",Xs(null!==(Ys=null===vs||void 0===vs?void 0:vs.zIndex)&&void 0!==Ys?Ys:"")],["position",Xs(null!==(bs=null===vs||void 0===vs?void 0:vs.position)&&void 0!==bs?bs:"")],["size",ts(ss)],["iframe",null===zs?"-":Xs(ds(zs,ss.ownerDocument.baseURI))],["preroll",os(ss)],["opacity",Fs.opacity],["visibility",Fs.visibility],["display",Fs.display],["frameSize",null===zs?"-":ts(zs)],["frameOpacity",Bs.opacity],["frameVisibility",Bs.visibility],["frameDisplay",Bs.display],["adEndedAgo",Gs()]].map((ss=>{let[Ms,qs]=ss;return`${Ms}=${qs}`})).join(" ")}`
    }

    function Qs(ss) {
      const Ms = ss.getBoundingClientRect();
      return 0 === Ms.width || 0 === Ms.height ? null : {
        x: Ms.left + Ms.width / 2,
        y: Ms.top + Ms.height / 2
      }
    }

    function Ws(ss, Ms) {
      const qs = ss.getBoundingClientRect(),
        Ps = Ms.getBoundingClientRect();
      return Math.max(qs.left, Ps.left) < Math.min(qs.right, Ps.right) && Math.max(qs.top, Ps.top) < Math.min(qs.bottom, Ps.bottom)
    }

    function Es(ss, Ms, qs, Ps) {
      const as = ss.getBoundingClientRect();
      return Ms >= as.left - Ps && Ms <= as.right + Ps && qs >= as.top - Ps && qs <= as.bottom + Ps
    }

    function cs(ss) {
      (0, as.k)("leavecover", ss)
    }
    const Ss = new Set;

    function ps() {
      Ss.clear()
    }

    function Hs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs;
      const qs = ss.ownerDocument,
        Ps = qs.defaultView;
      if (null === Ps) return () => {};
      const as = (ss, qs) => {
          null === ss || Ss.has(qs) || (Ss.add(qs), Ms(ss))
        },
        Ys = Ms => {
          const Ps = ss.isConnected ? Qs(ss) : null;
          if (null === Ps) return;
          const Ys = qs.elementFromPoint(Ps.x, Ps.y);
          if (null !== Ys) {
            const Ps = qs.getElementById("root");
            as(Us(Ys, ss, Ps, Ms), Zs(Ys, Ps))
          }
        };
      let vs = null;
      const Fs = ss => {
        vs = {
          x: ss.clientX,
          y: ss.clientY
        }
      };
      let zs = null;
      const Xs = () => {
          zs = setTimeout((() => {
            zs = null;
            const Ms = qs.activeElement;
            if ("IFRAME" !== (null === Ms || void 0 === Ms ? void 0 : Ms.tagName) || !ss.isConnected) return;
            const Ps = Qs(ss),
              Ys = null !== Ps && Es(Ms, Ps.x, Ps.y, 0),
              bs = vs,
              Fs = null !== bs && Es(ss, bs.x, bs.y, gs);
            if (Ws(Ms, ss) && (Ys || Fs)) {
              const Ps = qs.getElementById("root");
              as(Us(Ms, ss, Ps, "blurIframe"), Zs(Ms, Ps))
            }
          }), 0)
        },
        ds = Ps.requestAnimationFrame((() => {
          Ys("open")
        })),
        os = setTimeout((() => {
          Ys("recheck")
        }), bs);
      return Ps.addEventListener("pointermove", Fs, {
        capture: !0,
        passive: !0
      }), Ps.addEventListener("pointerdown", Fs, {
        capture: !0,
        passive: !0
      }), Ps.addEventListener("blur", Xs), () => {
        Ps.cancelAnimationFrame(ds), clearTimeout(os), null !== zs && clearTimeout(zs), Ps.removeEventListener("pointermove", Fs, {
          capture: !0
        }), Ps.removeEventListener("pointerdown", Fs, {
          capture: !0
        }), Ps.removeEventListener("blur", Xs)
      }
    }

    function Ks() {
      (0, Ps.h)(Hs)
    }
  },
  6389: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      f: () => Ys,
      h: () => as
    });
    let Ps = null;

    function as(ss) {
      Ps = ss
    }

    function Ys() {
      return Ps
    }

    function bs(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);