export const id = 50;
export const ids = [50];
export const modules = {
  6473: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      LEAVE_POINTER_MARGIN_PX: () => Xs,
      RECHECK_MS: () => Ys,
      iframeHost: () => Ks,
      isNear: () => Ss,
      leaveCoverLine: () => gs,
      overlaps: () => Rs,
      resetLeaveCoverDebugForTest: () => cs,
      startLeaveCoverDebug: () => vs,
      startLeaveCoverProbe: () => Hs,
      whereIs: () => us
    });
    var fs = xs(6481),
      Bs = xs(4348),
      Gs = xs(2078);
    const Ys = 2e3,
      Xs = 32,
      rs = 80,
      Es = ".EverythingMenuBannerDiv",
      qs = "preroll";

    function Ns(ss) {
      const ds = ss.trim().replace(/[\s=]+/g, ".").slice(0, rs);
      return "" === ds ? "-" : ds
    }

    function Ks(ss, ds) {
      const xs = ss.getAttribute("src");
      if (null === xs || "" === xs.trim()) return "none";
      try {
        const ss = new URL(xs, ds);
        return "http:" === ss.protocol || "https:" === ss.protocol ? ss.hostname : ss.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function ws(ss) {
      const ds = ss.closest(`#${qs}`);
      return null === ds ? "no" : ds === ss ? "self" : "inside"
    }

    function Ls(ss) {
      const ds = Number.parseFloat(ss.opacity);
      return Number.isNaN(ds) ? 1 : ds
    }

    function Vs(ss, ds) {
      return String(Number(ss.toFixed(ds)))
    }
    const Fs = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function is(ss, ds) {
      const xs = ds.getComputedStyle(ss);
      let fs = Ls(xs);
      for (let Bs = ss.parentElement; null !== Bs; Bs = Bs.parentElement) fs *= Ls(ds.getComputedStyle(Bs));
      return {
        opacity: `${Ns(xs.opacity)}/${Vs(fs,2)}`,
        visibility: Ns(xs.visibility),
        display: Ns(xs.display)
      }
    }

    function Os(ss) {
      const ds = ss.getBoundingClientRect();
      return `${Math.round(ds.width)}x${Math.round(ds.height)}`
    }

    function ps() {
      if ((0, Gs.f)()) return "showing";
      const ss = (0, Gs.b)();
      return null === ss ? "-" : Vs(Math.max(0, performance.now() - ss.endedAt) / 1e3, 1)
    }

    function us(ss, ds) {
      return null !== ss.closest(Es) ? "banner" : null !== ds && ds.contains(ss) ? "app" : "body"
    }

    function gs(ss, ds, xs, fs) {
      var Bs, Gs, Ys;
      if (null === ss || ss === ds || ds.contains(ss)) return null;
      const Xs = ss.ownerDocument.defaultView,
        rs = null === Xs || void 0 === Xs ? void 0 : Xs.getComputedStyle(ss),
        Es = null === Xs ? Fs : is(ss, Xs),
        qs = "IFRAME" === ss.tagName ? ss : ss.contains(ds) ? null : ss.querySelector("iframe"),
        Ls = null === qs || null === Xs ? Fs : is(qs, Xs);
      return `leave covered ${[["trigger",fs],["where",us(ss,xs)],["tag",ss.tagName.toLowerCase()],["id",Ns(ss.id)],["class",Ns(null!==(Bs=ss.getAttribute("class"))&&void 0!==Bs?Bs:"")],["z",Ns(null!==(Gs=null===rs||void 0===rs?void 0:rs.zIndex)&&void 0!==Gs?Gs:"")],["position",Ns(null!==(Ys=null===rs||void 0===rs?void 0:rs.position)&&void 0!==Ys?Ys:"")],["size",Os(ss)],["iframe",null===qs?"-":Ns(Ks(qs,ss.ownerDocument.baseURI))],["preroll",ws(ss)],["opacity",Es.opacity],["visibility",Es.visibility],["display",Es.display],["frameSize",null===qs?"-":Os(qs)],["frameOpacity",Ls.opacity],["frameVisibility",Ls.visibility],["frameDisplay",Ls.display],["adEndedAgo",ps()]].map((ss=>{let[ds,xs]=ss;return`${ds}=${xs}`})).join(" ")}`
    }

    function es(ss) {
      const ds = ss.getBoundingClientRect();
      return 0 === ds.width || 0 === ds.height ? null : {
        x: ds.left + ds.width / 2,
        y: ds.top + ds.height / 2
      }
    }

    function Rs(ss, ds) {
      const xs = ss.getBoundingClientRect(),
        fs = ds.getBoundingClientRect();
      return Math.max(xs.left, fs.left) < Math.min(xs.right, fs.right) && Math.max(xs.top, fs.top) < Math.min(xs.bottom, fs.bottom)
    }

    function Ss(ss, ds, xs, fs) {
      const Bs = ss.getBoundingClientRect();
      return ds >= Bs.left - fs && ds <= Bs.right + fs && xs >= Bs.top - fs && xs <= Bs.bottom + fs
    }

    function bs(ss) {
      (0, Bs.k)("leavecover", ss)
    }
    const Ws = new Set;

    function cs() {
      Ws.clear()
    }

    function Hs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs;
      const xs = ss.ownerDocument,
        fs = xs.defaultView;
      if (null === fs) return () => {};
      const Bs = (ss, xs) => {
          null === ss || Ws.has(xs) || (Ws.add(xs), ds(ss))
        },
        Gs = ds => {
          const fs = ss.isConnected ? es(ss) : null;
          if (null === fs) return;
          const Gs = xs.elementFromPoint(fs.x, fs.y);
          if (null !== Gs) {
            const fs = xs.getElementById("root");
            Bs(gs(Gs, ss, fs, ds), us(Gs, fs))
          }
        };
      let rs = null;
      const Es = ss => {
        rs = {
          x: ss.clientX,
          y: ss.clientY
        }
      };
      let qs = null;
      const Ns = () => {
          qs = setTimeout((() => {
            qs = null;
            const ds = xs.activeElement;
            if ("IFRAME" !== (null === ds || void 0 === ds ? void 0 : ds.tagName) || !ss.isConnected) return;
            const fs = es(ss),
              Gs = null !== fs && Ss(ds, fs.x, fs.y, 0),
              Ys = rs,
              Es = null !== Ys && Ss(ss, Ys.x, Ys.y, Xs);
            if (Rs(ds, ss) && (Gs || Es)) {
              const fs = xs.getElementById("root");
              Bs(gs(ds, ss, fs, "blurIframe"), us(ds, fs))
            }
          }), 0)
        },
        Ks = fs.requestAnimationFrame((() => {
          Gs("open")
        })),
        ws = setTimeout((() => {
          Gs("recheck")
        }), Ys);
      return fs.addEventListener("pointermove", Es, {
        capture: !0,
        passive: !0
      }), fs.addEventListener("pointerdown", Es, {
        capture: !0,
        passive: !0
      }), fs.addEventListener("blur", Ns), () => {
        fs.cancelAnimationFrame(Ks), clearTimeout(ws), null !== qs && clearTimeout(qs), fs.removeEventListener("pointermove", Es, {
          capture: !0
        }), fs.removeEventListener("pointerdown", Es, {
          capture: !0
        }), fs.removeEventListener("blur", Ns)
      }
    }

    function vs() {
      (0, fs.h)(Hs)
    }
  },
  6481: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      g: () => Gs,
      h: () => Bs
    });
    let fs = null;

    function Bs(ss) {
      fs = ss
    }

    function Gs() {
      return fs
    }

    function Ys(ss) {
      return "bloxd" === ss.site && !ss.isMobileApp && !ss.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);