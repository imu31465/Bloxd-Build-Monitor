export const id = 51;
export const ids = [51];
export const modules = {
  6830: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      HOTBAR_SELECTOR: () => Fr,
      POINTER_MARGIN_PX: () => lr,
      RECHECK_MS: () => Lr,
      iframeHost: () => Cr,
      isNear: () => hr,
      leaveCoverLine: () => wr,
      overlaps: () => kr,
      resetLeaveCoverDebugForTest: () => Gr,
      startLeaveCoverDebug: () => er,
      startLeaveCoverProbe: () => tr,
      whereIs: () => fr
    });
    var mr = or(6835),
      xr = or(2763),
      Vr = or(6842),
      Zr = or(2067);
    const dr = 80;

    function Rr(rr) {
      const Wr = rr.trim().replace(/[\s=]+/g, ".").slice(0, dr);
      return "" === Wr ? "-" : Wr
    }

    function gr(rr) {
      const Wr = Number.parseFloat(rr.opacity);
      return Number.isNaN(Wr) ? 1 : Wr
    }

    function Xr(rr, Wr) {
      return String(Number(rr.toFixed(Wr)))
    }
    const nr = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Sr(rr, Wr) {
      const or = Wr.getComputedStyle(rr);
      let mr = gr(or);
      for (let xr = rr.parentElement; null !== xr; xr = xr.parentElement) mr *= gr(Wr.getComputedStyle(xr));
      return {
        opacity: `${Rr(or.opacity)}/${Xr(mr,2)}`,
        visibility: Rr(or.visibility),
        display: Rr(or.display)
      }
    }

    function Er(rr) {
      const Wr = rr.getBoundingClientRect();
      return `${Math.round(Wr.width)}x${Math.round(Wr.height)}`
    }

    function Br() {
      if ((0, Zr.f)()) return "showing";
      const rr = (0, Zr.d)();
      return null === rr ? "-" : Ur(rr.endedAt)
    }

    function Nr() {
      const rr = (0, Zr.p)();
      return null === rr ? "-" : Xr(rr / 1e3, 1)
    }

    function Ur(rr) {
      return Xr(Math.max(0, performance.now() - rr) / 1e3, 1)
    }

    function zr() {
      const {
        waiting: rr,
        newest: Wr
      } = (0, Vr.e)();
      if (rr) return "waiting";
      if (null === Wr || null === Wr.opened) return "-";
      const or = `${Wr.opened.why}.${Ur(Wr.opened.at)}`;
      return null === Wr.shown ? or : `${or}>${Wr.shown.why}.${Ur(Wr.shown.at)}`
    }
    const Dr = 3;

    function pr() {
      const rr = (0, Vr.j)();
      if (null === rr) return "-";
      if (0 === rr.length) return "none";
      const Wr = rr.slice(0, Dr).map((rr => `${rr.width}x${rr.height}.${rr.state}.${Xr(rr.playedS,1)}`)),
        or = rr.length - Wr.length;
      return Wr.join("+") + (or > 0 ? `+${or}more` : "")
    }

    function Kr(rr) {
      const Wr = rr.getElementById(Vr.i),
        or = rr.defaultView;
      if (null === Wr || null === or) return "-";
      const mr = Sr(Wr, or),
        xr = Rr(or.getComputedStyle(Wr).pointerEvents || "auto"),
        Zr = Wr.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${Er(Wr)}.${mr.display}.${mr.visibility}.${mr.opacity}.${xr}${Zr}`
    }
    const Lr = 2e3,
      lr = 32,
      Qr = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Fr = ".HotBarContainer",
      ar = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function Cr(rr, Wr) {
      const or = rr.getAttribute("src");
      if (null === or || "" === or.trim()) return "none";
      try {
        const rr = new URL(or, Wr);
        return "http:" === rr.protocol || "https:" === rr.protocol ? rr.hostname : rr.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Ar(rr) {
      const Wr = rr.closest(`#${Vr.i}`);
      return null === Wr ? "no" : Wr === rr ? "self" : "inside"
    }

    function fr(rr, Wr) {
      return null !== rr.closest(Qr) ? "banner" : null !== Wr && Wr.contains(rr) ? "app" : "body"
    }

    function wr(rr, Wr, or, mr, xr) {
      var Vr, Zr, dr;
      if (null === rr || function(rr, Wr, or) {
          return rr === Wr || Wr.contains(rr) || "hotbar" === or && null !== rr.closest(ar)
        }(rr, Wr, xr)) return null;
      const gr = rr.ownerDocument.defaultView,
        Xr = null === gr || void 0 === gr ? void 0 : gr.getComputedStyle(rr),
        Ur = null === gr ? nr : Sr(rr, gr),
        Dr = "IFRAME" === rr.tagName ? rr : rr.contains(Wr) ? null : rr.querySelector("iframe"),
        Lr = null === Dr || null === gr ? nr : Sr(Dr, gr);
      var lr;
      return `${xr} covered ${[["trigger",mr],["where",fr(rr,or)],["tag",rr.tagName.toLowerCase()],["id",Rr(rr.id)],["class",Rr(null!==(Vr=rr.getAttribute("class"))&&void 0!==Vr?Vr:"")],["z",Rr(null!==(Zr=null===Xr||void 0===Xr?void 0:Xr.zIndex)&&void 0!==Zr?Zr:"")],["position",Rr(null!==(dr=null===Xr||void 0===Xr?void 0:Xr.position)&&void 0!==dr?dr:"")],["size",Er(rr)],["iframe",null===Dr?"-":Rr(Cr(Dr,rr.ownerDocument.baseURI))],["preroll",Ar(rr)],["opacity",Ur.opacity],["visibility",Ur.visibility],["display",Ur.display],["frameSize",null===Dr?"-":Er(Dr)],["frameOpacity",Lr.opacity],["frameVisibility",Lr.visibility],["frameDisplay",Lr.display],...(lr=rr.ownerDocument,[["adEndedAgo",Br()],["adRequestedAgo",Nr()],["gate",zr()],["adVideo",pr()],["prerollLayer",Kr(lr)]])].map((rr=>{let[Wr,or]=rr;return`${Wr}=${or}`})).join(" ")}`
    }

    function Or(rr) {
      const Wr = rr.getBoundingClientRect();
      return 0 === Wr.width || 0 === Wr.height ? null : {
        x: Wr.left + Wr.width / 2,
        y: Wr.top + Wr.height / 2
      }
    }

    function kr(rr, Wr) {
      const or = rr.getBoundingClientRect(),
        mr = Wr.getBoundingClientRect();
      return Math.max(or.left, mr.left) < Math.min(or.right, mr.right) && Math.max(or.top, mr.top) < Math.min(or.bottom, mr.bottom)
    }

    function hr(rr, Wr, or, mr) {
      const xr = rr.getBoundingClientRect();
      return Wr >= xr.left - mr && Wr <= xr.right + mr && or >= xr.top - mr && or <= xr.bottom + mr
    }

    function cr(rr) {
      (0, xr.k)("leavecover", rr)
    }
    const br = new Set;

    function Gr() {
      br.clear()
    }

    function tr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cr;
      const mr = rr.ownerDocument,
        xr = mr.defaultView;
      if (null === xr) return () => {};
      const Vr = (rr, Wr, xr, Vr) => {
          if (null === rr) return;
          const Zr = mr.getElementById("root"),
            dr = `${Vr}.${fr(rr,Zr)}`,
            Rr = wr(rr, Wr, Zr, xr, Vr);
          null === Rr || br.has(dr) || (br.add(dr), or(Rr))
        },
        Zr = or => {
          const xr = rr.isConnected ? Or(rr) : null;
          null !== xr && Vr(mr.elementFromPoint(xr.x, xr.y), rr, or, Wr)
        };
      let dr = null;
      const Rr = rr => {
          dr = {
            x: rr.clientX,
            y: rr.clientY
          }
        },
        gr = "inventory" === Wr || "chest" === Wr,
        Xr = (rr, Wr, or) => {
          const mr = Or(Wr),
            xr = null !== mr && hr(rr, mr.x, mr.y, 0),
            Zr = dr,
            Rr = null !== Zr && hr(Wr, Zr.x, Zr.y, lr);
          kr(rr, Wr) && (xr || Rr) && Vr(rr, Wr, "blurIframe", or)
        };
      let nr = null;
      const Sr = () => {
          nr = setTimeout((() => {
            nr = null;
            const or = mr.activeElement;
            if ("IFRAME" !== (null === or || void 0 === or ? void 0 : or.tagName) || !rr.isConnected) return;
            Xr(or, rr, Wr);
            const xr = gr ? mr.querySelector(Fr) : null;
            null !== xr && Xr(or, xr, "hotbar")
          }), 0)
        },
        Er = xr.requestAnimationFrame((() => {
          Zr("open")
        })),
        Br = setTimeout((() => {
          Zr("recheck")
        }), Lr),
        Nr = gr ? rr => {
          Rr(rr);
          const Wr = mr.querySelector(Fr);
          null !== Wr && hr(Wr, rr.clientX, rr.clientY, 0) && Vr(mr.elementFromPoint(rr.clientX, rr.clientY), Wr, "pointerup" === rr.type ? "pointerup" : "pointerdown", "hotbar")
        } : Rr;
      return xr.addEventListener("pointermove", Rr, {
        capture: !0,
        passive: !0
      }), xr.addEventListener("pointerdown", Nr, {
        capture: !0,
        passive: !0
      }), xr.addEventListener("pointerup", Nr, {
        capture: !0,
        passive: !0
      }), xr.addEventListener("blur", Sr), () => {
        xr.cancelAnimationFrame(Er), clearTimeout(Br), null !== nr && clearTimeout(nr), xr.removeEventListener("pointermove", Rr, {
          capture: !0
        }), xr.removeEventListener("pointerdown", Nr, {
          capture: !0
        }), xr.removeEventListener("pointerup", Nr, {
          capture: !0
        }), xr.removeEventListener("blur", Sr)
      }
    }

    function er() {
      (0, mr.g)(((rr, Wr) => tr(rr, Wr)))
    }
  },
  6835: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Vr,
      g: () => xr
    });
    let mr = null;

    function xr(rr) {
      mr = rr
    }

    function Vr() {
      return mr
    }
  },
  6842: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => pr,
      e: () => nr,
      i: () => xr,
      j: () => Sr,
      m: () => Ur
    });
    var mr = or(6848);
    const xr = "preroll",
      Vr = "PrerollWaiting",
      Zr = 1e4,
      dr = /click the play icon/i,
      Rr = 200;
    let gr = 0,
      Xr = null;

    function nr() {
      return {
        waiting: gr > 0,
        newest: Xr
      }
    }

    function Sr() {
      const rr = document.getElementById(xr);
      return null === rr ? null : Er(rr).filter(Br).map((rr => ({
        width: rr.clientWidth,
        height: rr.clientHeight,
        state: rr.ended ? "ended" : Nr(rr) ? "playing" : "paused",
        playedS: rr.currentTime
      })))
    }

    function Er(rr) {
      const Wr = [...rr.querySelectorAll("video")];
      for (const or of rr.querySelectorAll("iframe")) {
        let rr = null;
        try {
          rr = or.contentDocument
        } catch {}
        null !== rr && Wr.push(...Er(rr))
      }
      return Wr
    }

    function Br(rr) {
      return rr.clientWidth > 1 && rr.clientHeight > 1
    }

    function Nr(rr) {
      return !rr.paused && rr.currentTime > 0
    }
    const Ur = 6e4,
      zr = 1e3,
      Dr = 5e3;

    function pr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ur;
      const nr = document.getElementById(xr);
      if (null === nr) return rr(!0), () => {};
      const Sr = {
        opened: null,
        shown: null
      };
      Xr = Sr;
      let pr = !1;
      const Kr = rr => {
        pr || (pr = !0, Sr.opened = {
          why: rr,
          at: performance.now()
        }, clearTimeout(vr), gr--, 0 === gr && nr.classList.remove(Vr))
      };
      let Lr = !1;
      const lr = Wr => {
          if (Lr) return;
          Lr = !0, clearInterval(hr), clearTimeout(Mr), kr.disconnect(), ar.clear();
          for (const rr of Gr) rr.removeEventListener("resize", br);
          window.removeEventListener("orientationchange", br), fr.abort();
          const or = pr;
          Kr(Wr), "ended" !== Wr && (or && (Sr.shown = {
            why: Wr,
            at: performance.now()
          }), rr(!0))
        },
        Qr = new WeakSet,
        Fr = new WeakSet,
        ar = new Set,
        Cr = rr => {
          kr.observe(rr, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Ar = new WeakSet,
        fr = new AbortController,
        wr = rr => {
          if (Lr) return;
          Ar.has(rr) || (Ar.add(rr), rr.addEventListener("load", (() => {
            wr(rr)
          }), {
            signal: fr.signal
          }));
          let Wr = null;
          try {
            Wr = rr.contentDocument
          } catch {}
          if (null !== Wr && !ar.has(Wr)) {
            ar.add(Wr), Cr(Wr);
            for (const rr of Wr.querySelectorAll("iframe")) wr(rr)
          }
        },
        Or = rr => {
          let Wr = !1;
          for (const xr of rr) {
            var or;
            "characterData" === xr.type && dr.test(null !== (or = xr.target.textContent) && void 0 !== or ? or : "") && (Wr = !0), "attributes" === xr.type && (null === xr.oldValue || xr.target.hasAttribute("autoplay") || Qr.add(xr.target));
            for (const rr of xr.addedNodes) {
              var mr;
              if (dr.test(null !== (mr = rr.textContent) && void 0 !== mr ? mr : "") && (Wr = !0), "IFRAME" === rr.nodeName) wr(rr);
              else if (rr.nodeType === Node.ELEMENT_NODE)
                for (const Wr of rr.querySelectorAll("iframe")) wr(Wr)
            }
          }
          Wr && lr("clickToPlay")
        },
        kr = new MutationObserver(Or);
      Cr(nr);
      for (const mr of nr.querySelectorAll("iframe")) wr(mr);
      gr++, nr.classList.add(Vr);
      const hr = setInterval((() => {
        if (Or(kr.takeRecords()), !Lr) {
          for (const rr of nr.querySelectorAll("iframe")) wr(rr);
          if ((0, mr.b)(nr)) lr("frame");
          else
            for (const rr of Er(nr))
              if (rr.autoplay ? Fr.add(rr) : Fr.has(rr) && Qr.add(rr), Br(rr) && (Nr(rr) || Qr.has(rr) && !rr.autoplay)) return void lr("video")
        }
      }), Rr);
      let cr = -1 / 0;
      const br = () => {
          cr = Date.now()
        },
        Gr = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const mr of Gr) mr.addEventListener("resize", br);
      window.addEventListener("orientationchange", br);
      const tr = Date.now(),
        er = tr + Wr + Dr,
        Ir = () => {
          const Wr = cr + zr - Date.now();
          Wr > 0 && Date.now() < er ? vr = setTimeout(Ir, Math.min(Wr, er - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-tr)/1e3}s, letting it take clicks`), Kr("bound"), rr(!1))
        };
      let vr = setTimeout(Ir, Wr);
      const Mr = setTimeout((() => {
        lr("ended")
      }), Math.max(Wr, or));
      return () => {
        lr("ended")
      }
    }
  },
  6848: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Vr,
      g: () => mr
    });
    const mr = .05,
      xr = .25;

    function Vr(rr, Wr) {
      const or = Number.parseFloat(Wr.getComputedStyle(rr).opacity);
      return Number.isNaN(or) ? 1 : or
    }

    function Zr(rr, Wr, or) {
      let mr = 1,
        xr = rr;
      for (; null !== xr;) mr *= Vr(xr, or), xr = xr === Wr ? null : xr.parentElement;
      return mr
    }

    function dr(rr) {
      const Wr = rr.ownerDocument.defaultView;
      if (null === Wr) return !1;
      const or = Wr.innerWidth * Wr.innerHeight * xr;
      for (const xr of rr.querySelectorAll("iframe")) {
        var Vr;
        if (!(xr.clientWidth * xr.clientHeight < or || !1 === (null === (Vr = xr.checkVisibility) || void 0 === Vr ? void 0 : Vr.call(xr, {
            visibilityProperty: !0
          }))) && Zr(xr, rr, Wr) >= mr) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);