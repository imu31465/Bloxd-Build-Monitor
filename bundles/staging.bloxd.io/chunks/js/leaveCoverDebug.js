export const id = 50;
export const ids = [50];
export const modules = {
  6925: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      HOTBAR_SELECTOR: () => ys,
      POINTER_MARGIN_PX: () => rs,
      RECHECK_MS: () => gs,
      iframeHost: () => zs,
      isNear: () => Ts,
      leaveCoverLine: () => es,
      overlaps: () => Hs,
      resetLeaveCoverDebugForTest: () => ts,
      startLeaveCoverDebug: () => Ws,
      startLeaveCoverProbe: () => Rs,
      whereIs: () => Is
    });
    var us = Gs(6932),
      ns = Gs(2745),
      cs = Gs(6936),
      Es = Gs(2071);
    const Ks = 80;

    function bs(ss) {
      const ws = ss.trim().replace(/[\s=]+/g, ".").slice(0, Ks);
      return "" === ws ? "-" : ws
    }

    function os(ss) {
      const ws = Number.parseFloat(ss.opacity);
      return Number.isNaN(ws) ? 1 : ws
    }

    function Zs(ss, ws) {
      return String(Number(ss.toFixed(ws)))
    }
    const Us = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Ps(ss, ws) {
      const Gs = ws.getComputedStyle(ss);
      let us = os(Gs);
      for (let ns = ss.parentElement; null !== ns; ns = ns.parentElement) us *= os(ws.getComputedStyle(ns));
      return {
        opacity: `${bs(Gs.opacity)}/${Zs(us,2)}`,
        visibility: bs(Gs.visibility),
        display: bs(Gs.display)
      }
    }

    function xs(ss) {
      const ws = ss.getBoundingClientRect();
      return `${Math.round(ws.width)}x${Math.round(ws.height)}`
    }

    function qs() {
      if ((0, Es.e)()) return "showing";
      const ss = (0, Es.b)();
      return null === ss ? "-" : Qs(ss.endedAt)
    }

    function ks() {
      const ss = (0, Es.q)();
      return null === ss ? "-" : Zs(ss / 1e3, 1)
    }

    function Qs(ss) {
      return Zs(Math.max(0, performance.now() - ss) / 1e3, 1)
    }

    function Ms() {
      const {
        waiting: ss,
        newest: ws
      } = (0, cs.h)();
      if (ss) return "waiting";
      if (null === ws || null === ws.opened) return "-";
      const Gs = `${ws.opened.why}.${Qs(ws.opened.at)}`;
      return null === ws.shown ? Gs : `${Gs}>${ws.shown.why}.${Qs(ws.shown.at)}`
    }
    const ls = 3;

    function Cs() {
      const ss = (0, cs.l)();
      if (null === ss) return "-";
      if (0 === ss.length) return "none";
      const ws = ss.slice(0, ls).map((ss => `${ss.width}x${ss.height}.${ss.state}.${Zs(ss.playedS,1)}`)),
        Gs = ss.length - ws.length;
      return ws.join("+") + (Gs > 0 ? `+${Gs}more` : "")
    }

    function ms(ss) {
      const ws = ss.getElementById(cs.i),
        Gs = ss.defaultView;
      if (null === ws || null === Gs) return "-";
      const us = Ps(ws, Gs),
        ns = bs(Gs.getComputedStyle(ws).pointerEvents || "auto"),
        Es = ws.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${xs(ws)}.${us.display}.${us.visibility}.${us.opacity}.${ns}${Es}`
    }
    const gs = 2e3,
      rs = 32,
      Ds = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      ys = ".HotBarContainer",
      Fs = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function zs(ss, ws) {
      const Gs = ss.getAttribute("src");
      if (null === Gs || "" === Gs.trim()) return "none";
      try {
        const ss = new URL(Gs, ws);
        return "http:" === ss.protocol || "https:" === ss.protocol ? ss.hostname : ss.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Os(ss) {
      const ws = ss.closest(`#${cs.i}`);
      return null === ws ? "no" : ws === ss ? "self" : "inside"
    }

    function Is(ss, ws) {
      return null !== ss.closest(Ds) ? "banner" : null !== ws && ws.contains(ss) ? "app" : "body"
    }

    function es(ss, ws, Gs, us, ns) {
      var cs, Es, Ks;
      if (null === ss || function(ss, ws, Gs) {
          return ss === ws || ws.contains(ss) || "hotbar" === Gs && null !== ss.closest(Fs)
        }(ss, ws, ns)) return null;
      const os = ss.ownerDocument.defaultView,
        Zs = null === os || void 0 === os ? void 0 : os.getComputedStyle(ss),
        Qs = null === os ? Us : Ps(ss, os),
        ls = "IFRAME" === ss.tagName ? ss : ss.contains(ws) ? null : ss.querySelector("iframe"),
        gs = null === ls || null === os ? Us : Ps(ls, os);
      var rs;
      return `${ns} covered ${[["trigger",us],["where",Is(ss,Gs)],["tag",ss.tagName.toLowerCase()],["id",bs(ss.id)],["class",bs(null!==(cs=ss.getAttribute("class"))&&void 0!==cs?cs:"")],["z",bs(null!==(Es=null===Zs||void 0===Zs?void 0:Zs.zIndex)&&void 0!==Es?Es:"")],["position",bs(null!==(Ks=null===Zs||void 0===Zs?void 0:Zs.position)&&void 0!==Ks?Ks:"")],["size",xs(ss)],["iframe",null===ls?"-":bs(zs(ls,ss.ownerDocument.baseURI))],["preroll",Os(ss)],["opacity",Qs.opacity],["visibility",Qs.visibility],["display",Qs.display],["frameSize",null===ls?"-":xs(ls)],["frameOpacity",gs.opacity],["frameVisibility",gs.visibility],["frameDisplay",gs.display],...(rs=ss.ownerDocument,[["adEndedAgo",qs()],["adRequestedAgo",ks()],["gate",Ms()],["adVideo",Cs()],["prerollLayer",ms(rs)]])].map((ss=>{let[ws,Gs]=ss;return`${ws}=${Gs}`})).join(" ")}`
    }

    function Bs(ss) {
      const ws = ss.getBoundingClientRect();
      return 0 === ws.width || 0 === ws.height ? null : {
        x: ws.left + ws.width / 2,
        y: ws.top + ws.height / 2
      }
    }

    function Hs(ss, ws) {
      const Gs = ss.getBoundingClientRect(),
        us = ws.getBoundingClientRect();
      return Math.max(Gs.left, us.left) < Math.min(Gs.right, us.right) && Math.max(Gs.top, us.top) < Math.min(Gs.bottom, us.bottom)
    }

    function Ts(ss, ws, Gs, us) {
      const ns = ss.getBoundingClientRect();
      return ws >= ns.left - us && ws <= ns.right + us && Gs >= ns.top - us && Gs <= ns.bottom + us
    }

    function hs(ss) {
      (0, ns.l)("leavecover", ss)
    }
    const Ss = new Set;

    function ts() {
      Ss.clear()
    }

    function Rs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hs;
      const us = ss.ownerDocument,
        ns = us.defaultView;
      if (null === ns) return () => {};
      const cs = (ss, ws, ns, cs) => {
          if (null === ss) return;
          const Es = us.getElementById("root"),
            Ks = `${cs}.${Is(ss,Es)}`,
            bs = es(ss, ws, Es, ns, cs);
          null === bs || Ss.has(Ks) || (Ss.add(Ks), Gs(bs))
        },
        Es = Gs => {
          const ns = ss.isConnected ? Bs(ss) : null;
          null !== ns && cs(us.elementFromPoint(ns.x, ns.y), ss, Gs, ws)
        };
      let Ks = null;
      const bs = ss => {
          Ks = {
            x: ss.clientX,
            y: ss.clientY
          }
        },
        os = "inventory" === ws || "chest" === ws,
        Zs = (ss, ws, Gs) => {
          const us = Bs(ws),
            ns = null !== us && Ts(ss, us.x, us.y, 0),
            Es = Ks,
            bs = null !== Es && Ts(ws, Es.x, Es.y, rs);
          Hs(ss, ws) && (ns || bs) && cs(ss, ws, "blurIframe", Gs)
        };
      let Us = null;
      const Ps = () => {
          Us = setTimeout((() => {
            Us = null;
            const Gs = us.activeElement;
            if ("IFRAME" !== (null === Gs || void 0 === Gs ? void 0 : Gs.tagName) || !ss.isConnected) return;
            Zs(Gs, ss, ws);
            const ns = os ? us.querySelector(ys) : null;
            null !== ns && Zs(Gs, ns, "hotbar")
          }), 0)
        },
        xs = ns.requestAnimationFrame((() => {
          Es("open")
        })),
        qs = setTimeout((() => {
          Es("recheck")
        }), gs),
        ks = os ? ss => {
          bs(ss);
          const ws = us.querySelector(ys);
          null !== ws && Ts(ws, ss.clientX, ss.clientY, 0) && cs(us.elementFromPoint(ss.clientX, ss.clientY), ws, "pointerup" === ss.type ? "pointerup" : "pointerdown", "hotbar")
        } : bs;
      return ns.addEventListener("pointermove", bs, {
        capture: !0,
        passive: !0
      }), ns.addEventListener("pointerdown", ks, {
        capture: !0,
        passive: !0
      }), ns.addEventListener("pointerup", ks, {
        capture: !0,
        passive: !0
      }), ns.addEventListener("blur", Ps), () => {
        ns.cancelAnimationFrame(xs), clearTimeout(qs), null !== Us && clearTimeout(Us), ns.removeEventListener("pointermove", bs, {
          capture: !0
        }), ns.removeEventListener("pointerdown", ks, {
          capture: !0
        }), ns.removeEventListener("pointerup", ks, {
          capture: !0
        }), ns.removeEventListener("blur", Ps)
      }
    }

    function Ws() {
      (0, us.i)(((ss, ws) => Rs(ss, ws)))
    }
  },
  6932: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      i: () => ns
    });
    let us = null;

    function ns(ss) {
      us = ss
    }

    function cs() {
      return us
    }
  },
  6936: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Cs,
      h: () => Us,
      i: () => ns,
      l: () => Ps,
      n: () => Qs
    });
    var us = Gs(6938);
    const ns = "preroll",
      cs = "PrerollWaiting",
      Es = 1e4,
      Ks = /click the play icon/i,
      bs = 200;
    let os = 0,
      Zs = null;

    function Us() {
      return {
        waiting: os > 0,
        newest: Zs
      }
    }

    function Ps() {
      const ss = document.getElementById(ns);
      return null === ss ? null : xs(ss).filter(qs).map((ss => ({
        width: ss.clientWidth,
        height: ss.clientHeight,
        state: ss.ended ? "ended" : ks(ss) ? "playing" : "paused",
        playedS: ss.currentTime
      })))
    }

    function xs(ss) {
      const ws = [...ss.querySelectorAll("video")];
      for (const Gs of ss.querySelectorAll("iframe")) {
        let ss = null;
        try {
          ss = Gs.contentDocument
        } catch {}
        null !== ss && ws.push(...xs(ss))
      }
      return ws
    }

    function qs(ss) {
      return ss.clientWidth > 1 && ss.clientHeight > 1
    }

    function ks(ss) {
      return !ss.paused && ss.currentTime > 0
    }
    const Qs = 6e4,
      Ms = 1e3,
      ls = 5e3;

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Qs;
      const Us = document.getElementById(ns);
      if (null === Us) return ss(!0), () => {};
      const Ps = {
        opened: null,
        shown: null
      };
      Zs = Ps;
      let Cs = !1;
      const ms = ss => {
        Cs || (Cs = !0, Ps.opened = {
          why: ss,
          at: performance.now()
        }, clearTimeout(Ls), os--, 0 === os && Us.classList.remove(cs))
      };
      let gs = !1;
      const rs = ws => {
          if (gs) return;
          gs = !0, clearInterval(Ts), clearTimeout(ps), Hs.disconnect(), Fs.clear();
          for (const ss of ts) ss.removeEventListener("resize", Ss);
          window.removeEventListener("orientationchange", Ss), Is.abort();
          const Gs = Cs;
          ms(ws), "ended" !== ws && (Gs && (Ps.shown = {
            why: ws,
            at: performance.now()
          }), ss(!0))
        },
        Ds = new WeakSet,
        ys = new WeakSet,
        Fs = new Set,
        zs = ss => {
          Hs.observe(ss, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Os = new WeakSet,
        Is = new AbortController,
        es = ss => {
          if (gs) return;
          Os.has(ss) || (Os.add(ss), ss.addEventListener("load", (() => {
            es(ss)
          }), {
            signal: Is.signal
          }));
          let ws = null;
          try {
            ws = ss.contentDocument
          } catch {}
          if (null !== ws && !Fs.has(ws)) {
            Fs.add(ws), zs(ws);
            for (const ss of ws.querySelectorAll("iframe")) es(ss)
          }
        },
        Bs = ss => {
          let ws = !1;
          for (const ns of ss) {
            var Gs;
            "characterData" === ns.type && Ks.test(null !== (Gs = ns.target.textContent) && void 0 !== Gs ? Gs : "") && (ws = !0), "attributes" === ns.type && (null === ns.oldValue || ns.target.hasAttribute("autoplay") || Ds.add(ns.target));
            for (const ss of ns.addedNodes) {
              var us;
              if (Ks.test(null !== (us = ss.textContent) && void 0 !== us ? us : "") && (ws = !0), "IFRAME" === ss.nodeName) es(ss);
              else if (ss.nodeType === Node.ELEMENT_NODE)
                for (const ws of ss.querySelectorAll("iframe")) es(ws)
            }
          }
          ws && rs("clickToPlay")
        },
        Hs = new MutationObserver(Bs);
      zs(Us);
      for (const us of Us.querySelectorAll("iframe")) es(us);
      os++, Us.classList.add(cs);
      const Ts = setInterval((() => {
        if (Bs(Hs.takeRecords()), !gs) {
          for (const ss of Us.querySelectorAll("iframe")) es(ss);
          if ((0, us.d)(Us)) rs("frame");
          else
            for (const ss of xs(Us))
              if (ss.autoplay ? ys.add(ss) : ys.has(ss) && Ds.add(ss), qs(ss) && (ks(ss) || Ds.has(ss) && !ss.autoplay)) return void rs("video")
        }
      }), bs);
      let hs = -1 / 0;
      const Ss = () => {
          hs = Date.now()
        },
        ts = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const us of ts) us.addEventListener("resize", Ss);
      window.addEventListener("orientationchange", Ss);
      const Rs = Date.now(),
        Ws = Rs + ws + ls,
        Vs = () => {
          const ws = hs + Ms - Date.now();
          ws > 0 && Date.now() < Ws ? Ls = setTimeout(Vs, Math.min(ws, Ws - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Rs)/1e3}s, letting it take clicks`), ms("bound"), ss(!1))
        };
      let Ls = setTimeout(Vs, ws);
      const ps = setTimeout((() => {
        rs("ended")
      }), Math.max(ws, Gs));
      return () => {
        rs("ended")
      }
    }
  },
  6938: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      f: () => cs,
      j: () => us
    });
    const us = .05,
      ns = .25;

    function cs(ss, ws) {
      const Gs = Number.parseFloat(ws.getComputedStyle(ss).opacity);
      return Number.isNaN(Gs) ? 1 : Gs
    }

    function Es(ss, ws, Gs) {
      let us = 1,
        ns = ss;
      for (; null !== ns;) us *= cs(ns, Gs), ns = ns === ws ? null : ns.parentElement;
      return us
    }

    function Ks(ss) {
      const ws = ss.ownerDocument.defaultView;
      if (null === ws) return !1;
      const Gs = ws.innerWidth * ws.innerHeight * ns;
      for (const ns of ss.querySelectorAll("iframe")) {
        var cs;
        if (!(ns.clientWidth * ns.clientHeight < Gs || !1 === (null === (cs = ns.checkVisibility) || void 0 === cs ? void 0 : cs.call(ns, {
            visibilityProperty: !0
          }))) && Es(ns, ss, ws) >= us) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);