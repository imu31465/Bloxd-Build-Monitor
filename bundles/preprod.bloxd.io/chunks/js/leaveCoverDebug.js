export const id = 51;
export const ids = [51];
export const modules = {
  7265: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      HOTBAR_SELECTOR: () => Fp,
      POINTER_MARGIN_PX: () => Sp,
      RECHECK_MS: () => vp,
      iframeHost: () => yp,
      isNear: () => np,
      leaveCoverLine: () => Lp,
      overlaps: () => Mp,
      resetLeaveCoverDebugForTest: () => Wp,
      startLeaveCoverDebug: () => Gp,
      startLeaveCoverProbe: () => cp,
      whereIs: () => Jp
    });
    var Zp = gp(7268),
      Tp = gp(1735),
      zp = gp(7274),
      Op = gp(2318);
    const Dp = 80;

    function ap(pp) {
      const op = pp.trim().replace(/[\s=]+/g, ".").slice(0, Dp);
      return "" === op ? "-" : op
    }

    function Bp(pp) {
      const op = Number.parseFloat(pp.opacity);
      return Number.isNaN(op) ? 1 : op
    }

    function Ip(pp, op) {
      return String(Number(pp.toFixed(op)))
    }
    const lp = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function bp(pp, op) {
      const gp = op.getComputedStyle(pp);
      let Zp = Bp(gp);
      for (let Tp = pp.parentElement; null !== Tp; Tp = Tp.parentElement) Zp *= Bp(op.getComputedStyle(Tp));
      return {
        opacity: `${ap(gp.opacity)}/${Ip(Zp,2)}`,
        visibility: ap(gp.visibility),
        display: ap(gp.display)
      }
    }

    function jp(pp) {
      const op = pp.getBoundingClientRect();
      return `${Math.round(op.width)}x${Math.round(op.height)}`
    }

    function qp() {
      if ((0, Op.f)()) return "showing";
      const pp = (0, Op.d)();
      return null === pp ? "-" : ip(pp.endedAt)
    }

    function Cp() {
      const pp = (0, Op.r)();
      return null === pp ? "-" : Ip(pp / 1e3, 1)
    }

    function ip(pp) {
      return Ip(Math.max(0, performance.now() - pp) / 1e3, 1)
    }

    function Up() {
      const {
        waiting: pp,
        newest: op
      } = (0, zp.e)();
      if (pp) return "waiting";
      if (null === op || null === op.opened) return "-";
      const gp = `${op.opened.why}.${ip(op.opened.at)}`;
      return null === op.shown ? gp : `${gp}>${op.shown.why}.${ip(op.shown.at)}`
    }
    const rp = 3;

    function dp() {
      const pp = (0, zp.j)();
      if (null === pp) return "-";
      if (0 === pp.length) return "none";
      const op = pp.slice(0, rp).map((pp => `${pp.width}x${pp.height}.${pp.state}.${Ip(pp.playedS,1)}`)),
        gp = pp.length - op.length;
      return op.join("+") + (gp > 0 ? `+${gp}more` : "")
    }

    function Vp(pp) {
      const op = pp.getElementById(zp.f),
        gp = pp.defaultView;
      if (null === op || null === gp) return "-";
      const Zp = bp(op, gp),
        Tp = ap(gp.getComputedStyle(op).pointerEvents || "auto"),
        Op = op.classList.contains("PrerollWaiting") ? ".waiting" : "";
      return `${jp(op)}.${Zp.display}.${Zp.visibility}.${Zp.opacity}.${Tp}${Op}`
    }
    const vp = 2e3,
      Sp = 32,
      Rp = ".EverythingMenuBannerDiv, .InventoryAdOuter",
      Fp = ".HotBarContainer",
      Ap = ".DraggedInvenItem, .InvenHoveredItemInfo, .InventoryWrapper";

    function yp(pp, op) {
      const gp = pp.getAttribute("src");
      if (null === gp || "" === gp.trim()) return "none";
      try {
        const pp = new URL(gp, op);
        return "http:" === pp.protocol || "https:" === pp.protocol ? pp.hostname : pp.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function sp(pp) {
      const op = pp.closest(`#${zp.f}`);
      return null === op ? "no" : op === pp ? "self" : "inside"
    }

    function Jp(pp, op) {
      return null !== pp.closest(Rp) ? "banner" : null !== op && op.contains(pp) ? "app" : "body"
    }

    function Lp(pp, op, gp, Zp, Tp) {
      var zp, Op, Dp;
      if (null === pp || function(pp, op, gp) {
          return pp === op || op.contains(pp) || "hotbar" === gp && null !== pp.closest(Ap)
        }(pp, op, Tp)) return null;
      const Bp = pp.ownerDocument.defaultView,
        Ip = null === Bp || void 0 === Bp ? void 0 : Bp.getComputedStyle(pp),
        ip = null === Bp ? lp : bp(pp, Bp),
        rp = "IFRAME" === pp.tagName ? pp : pp.contains(op) ? null : pp.querySelector("iframe"),
        vp = null === rp || null === Bp ? lp : bp(rp, Bp);
      var Sp;
      return `${Tp} covered ${[["trigger",Zp],["where",Jp(pp,gp)],["tag",pp.tagName.toLowerCase()],["id",ap(pp.id)],["class",ap(null!==(zp=pp.getAttribute("class"))&&void 0!==zp?zp:"")],["z",ap(null!==(Op=null===Ip||void 0===Ip?void 0:Ip.zIndex)&&void 0!==Op?Op:"")],["position",ap(null!==(Dp=null===Ip||void 0===Ip?void 0:Ip.position)&&void 0!==Dp?Dp:"")],["size",jp(pp)],["iframe",null===rp?"-":ap(yp(rp,pp.ownerDocument.baseURI))],["preroll",sp(pp)],["opacity",ip.opacity],["visibility",ip.visibility],["display",ip.display],["frameSize",null===rp?"-":jp(rp)],["frameOpacity",vp.opacity],["frameVisibility",vp.visibility],["frameDisplay",vp.display],...(Sp=pp.ownerDocument,[["adEndedAgo",qp()],["adRequestedAgo",Cp()],["gate",Up()],["adVideo",dp()],["prerollLayer",Vp(Sp)]])].map((pp=>{let[op,gp]=pp;return`${op}=${gp}`})).join(" ")}`
    }

    function kp(pp) {
      const op = pp.getBoundingClientRect();
      return 0 === op.width || 0 === op.height ? null : {
        x: op.left + op.width / 2,
        y: op.top + op.height / 2
      }
    }

    function Mp(pp, op) {
      const gp = pp.getBoundingClientRect(),
        Zp = op.getBoundingClientRect();
      return Math.max(gp.left, Zp.left) < Math.min(gp.right, Zp.right) && Math.max(gp.top, Zp.top) < Math.min(gp.bottom, Zp.bottom)
    }

    function np(pp, op, gp, Zp) {
      const Tp = pp.getBoundingClientRect();
      return op >= Tp.left - Zp && op <= Tp.right + Zp && gp >= Tp.top - Zp && gp <= Tp.bottom + Zp
    }

    function Xp(pp) {
      (0, Tp.l)("leavecover", pp)
    }
    const mp = new Set;

    function Wp() {
      mp.clear()
    }

    function cp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xp;
      const Zp = pp.ownerDocument,
        Tp = Zp.defaultView;
      if (null === Tp) return () => {};
      const zp = (pp, op, Tp, zp) => {
          if (null === pp) return;
          const Op = Zp.getElementById("root"),
            Dp = `${zp}.${Jp(pp,Op)}`,
            ap = Lp(pp, op, Op, Tp, zp);
          null === ap || mp.has(Dp) || (mp.add(Dp), gp(ap))
        },
        Op = gp => {
          const Tp = pp.isConnected ? kp(pp) : null;
          null !== Tp && zp(Zp.elementFromPoint(Tp.x, Tp.y), pp, gp, op)
        };
      let Dp = null;
      const ap = pp => {
          Dp = {
            x: pp.clientX,
            y: pp.clientY
          }
        },
        Bp = "inventory" === op || "chest" === op,
        Ip = (pp, op, gp) => {
          const Zp = kp(op),
            Tp = null !== Zp && np(pp, Zp.x, Zp.y, 0),
            Op = Dp,
            ap = null !== Op && np(op, Op.x, Op.y, Sp);
          Mp(pp, op) && (Tp || ap) && zp(pp, op, "blurIframe", gp)
        };
      let lp = null;
      const bp = () => {
          lp = setTimeout((() => {
            lp = null;
            const gp = Zp.activeElement;
            if ("IFRAME" !== (null === gp || void 0 === gp ? void 0 : gp.tagName) || !pp.isConnected) return;
            Ip(gp, pp, op);
            const Tp = Bp ? Zp.querySelector(Fp) : null;
            null !== Tp && Ip(gp, Tp, "hotbar")
          }), 0)
        },
        jp = Tp.requestAnimationFrame((() => {
          Op("open")
        })),
        qp = setTimeout((() => {
          Op("recheck")
        }), vp),
        Cp = Bp ? pp => {
          ap(pp);
          const op = Zp.querySelector(Fp);
          null !== op && np(op, pp.clientX, pp.clientY, 0) && zp(Zp.elementFromPoint(pp.clientX, pp.clientY), op, "pointerup" === pp.type ? "pointerup" : "pointerdown", "hotbar")
        } : ap;
      return Tp.addEventListener("pointermove", ap, {
        capture: !0,
        passive: !0
      }), Tp.addEventListener("pointerdown", Cp, {
        capture: !0,
        passive: !0
      }), Tp.addEventListener("pointerup", Cp, {
        capture: !0,
        passive: !0
      }), Tp.addEventListener("blur", bp), () => {
        Tp.cancelAnimationFrame(jp), clearTimeout(qp), null !== lp && clearTimeout(lp), Tp.removeEventListener("pointermove", ap, {
          capture: !0
        }), Tp.removeEventListener("pointerdown", Cp, {
          capture: !0
        }), Tp.removeEventListener("pointerup", Cp, {
          capture: !0
        }), Tp.removeEventListener("blur", bp)
      }
    }

    function Gp() {
      (0, Zp.g)(((pp, op) => cp(pp, op)))
    }
  },
  7268: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => Tp
    });
    let Zp = null;

    function Tp(pp) {
      Zp = pp
    }

    function zp() {
      return Zp
    }
  },
  7274: (pp, op, gp) => {
    gp.d(op, {
      b: () => dp,
      e: () => lp,
      f: () => Tp,
      j: () => bp,
      m: () => ip
    });
    var Zp = gp(7282);
    const Tp = "preroll",
      zp = "PrerollWaiting",
      Op = 1e4,
      Dp = /click the play icon/i,
      ap = 200;
    let Bp = 0,
      Ip = null;

    function lp() {
      return {
        waiting: Bp > 0,
        newest: Ip
      }
    }

    function bp() {
      const pp = document.getElementById(Tp);
      return null === pp ? null : jp(pp).filter(qp).map((pp => ({
        width: pp.clientWidth,
        height: pp.clientHeight,
        state: pp.ended ? "ended" : Cp(pp) ? "playing" : "paused",
        playedS: pp.currentTime
      })))
    }

    function jp(pp) {
      const op = [...pp.querySelectorAll("video")];
      for (const gp of pp.querySelectorAll("iframe")) {
        let pp = null;
        try {
          pp = gp.contentDocument
        } catch {}
        null !== pp && op.push(...jp(pp))
      }
      return op
    }

    function qp(pp) {
      return pp.clientWidth > 1 && pp.clientHeight > 1
    }

    function Cp(pp) {
      return !pp.paused && pp.currentTime > 0
    }
    const ip = 6e4,
      Up = 1e3,
      rp = 5e3;

    function dp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ip;
      const lp = document.getElementById(Tp);
      if (null === lp) return pp(!0), () => {};
      const bp = {
        opened: null,
        shown: null
      };
      Ip = bp;
      let dp = !1;
      const Vp = pp => {
        dp || (dp = !0, bp.opened = {
          why: pp,
          at: performance.now()
        }, clearTimeout(Pp), Bp--, 0 === Bp && lp.classList.remove(zp))
      };
      let vp = !1;
      const Sp = op => {
          if (vp) return;
          vp = !0, clearInterval(np), clearTimeout(Hp), Mp.disconnect(), Ap.clear();
          for (const pp of Wp) pp.removeEventListener("resize", mp);
          window.removeEventListener("orientationchange", mp), Jp.abort();
          const gp = dp;
          Vp(op), "ended" !== op && (gp && (bp.shown = {
            why: op,
            at: performance.now()
          }), pp(!0))
        },
        Rp = new WeakSet,
        Fp = new WeakSet,
        Ap = new Set,
        yp = pp => {
          Mp.observe(pp, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        sp = new WeakSet,
        Jp = new AbortController,
        Lp = pp => {
          if (vp) return;
          sp.has(pp) || (sp.add(pp), pp.addEventListener("load", (() => {
            Lp(pp)
          }), {
            signal: Jp.signal
          }));
          let op = null;
          try {
            op = pp.contentDocument
          } catch {}
          if (null !== op && !Ap.has(op)) {
            Ap.add(op), yp(op);
            for (const pp of op.querySelectorAll("iframe")) Lp(pp)
          }
        },
        kp = pp => {
          let op = !1;
          for (const Tp of pp) {
            var gp;
            "characterData" === Tp.type && Dp.test(null !== (gp = Tp.target.textContent) && void 0 !== gp ? gp : "") && (op = !0), "attributes" === Tp.type && (null === Tp.oldValue || Tp.target.hasAttribute("autoplay") || Rp.add(Tp.target));
            for (const pp of Tp.addedNodes) {
              var Zp;
              if (Dp.test(null !== (Zp = pp.textContent) && void 0 !== Zp ? Zp : "") && (op = !0), "IFRAME" === pp.nodeName) Lp(pp);
              else if (pp.nodeType === Node.ELEMENT_NODE)
                for (const op of pp.querySelectorAll("iframe")) Lp(op)
            }
          }
          op && Sp("clickToPlay")
        },
        Mp = new MutationObserver(kp);
      yp(lp);
      for (const Zp of lp.querySelectorAll("iframe")) Lp(Zp);
      Bp++, lp.classList.add(zp);
      const np = setInterval((() => {
        if (kp(Mp.takeRecords()), !vp) {
          for (const pp of lp.querySelectorAll("iframe")) Lp(pp);
          if ((0, Zp.e)(lp)) Sp("frame");
          else
            for (const pp of jp(lp))
              if (pp.autoplay ? Fp.add(pp) : Fp.has(pp) && Rp.add(pp), qp(pp) && (Cp(pp) || Rp.has(pp) && !pp.autoplay)) return void Sp("video")
        }
      }), ap);
      let Xp = -1 / 0;
      const mp = () => {
          Xp = Date.now()
        },
        Wp = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const Zp of Wp) Zp.addEventListener("resize", mp);
      window.addEventListener("orientationchange", mp);
      const cp = Date.now(),
        Gp = cp + op + rp,
        wp = () => {
          const op = Xp + Up - Date.now();
          op > 0 && Date.now() < Gp ? Pp = setTimeout(wp, Math.min(op, Gp - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-cp)/1e3}s, letting it take clicks`), Vp("bound"), pp(!1))
        };
      let Pp = setTimeout(wp, op);
      const Hp = setTimeout((() => {
        Sp("ended")
      }), Math.max(op, gp));
      return () => {
        Sp("ended")
      }
    }
  },
  7282: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      i: () => zp,
      j: () => Zp
    });
    const Zp = .05,
      Tp = .25;

    function zp(pp, op) {
      const gp = Number.parseFloat(op.getComputedStyle(pp).opacity);
      return Number.isNaN(gp) ? 1 : gp
    }

    function Op(pp, op, gp) {
      let Zp = 1,
        Tp = pp;
      for (; null !== Tp;) Zp *= zp(Tp, gp), Tp = Tp === op ? null : Tp.parentElement;
      return Zp
    }

    function Dp(pp) {
      const op = pp.ownerDocument.defaultView;
      if (null === op) return !1;
      const gp = op.innerWidth * op.innerHeight * Tp;
      for (const Tp of pp.querySelectorAll("iframe")) {
        var zp;
        if (!(Tp.clientWidth * Tp.clientHeight < gp || !1 === (null === (zp = Tp.checkVisibility) || void 0 === zp ? void 0 : zp.call(Tp, {
            visibilityProperty: !0
          }))) && Op(Tp, pp, op) >= Zp) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);