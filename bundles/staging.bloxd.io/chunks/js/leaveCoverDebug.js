export const id = 46;
export const ids = [46];
export const modules = {
  5495: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      LEAVE_POINTER_MARGIN_PX: () => Wt,
      RECHECK_MS: () => Kt,
      iframeHost: () => Jt,
      isNear: () => nt,
      leaveCoverLine: () => pt,
      overlaps: () => Tt,
      resetLeaveCoverDebugForTest: () => it,
      startLeaveCoverDebug: () => zt,
      startLeaveCoverProbe: () => Rt,
      whereIs: () => Vt
    });
    var dt = bt(5504),
      qt = bt(3942);
    const Kt = 2e3,
      Wt = 32,
      Dt = 80,
      Qt = ".EverythingMenuBannerDiv";

    function Ct(tt) {
      const jt = tt.trim().replace(/[\s=]+/g, ".").slice(0, Dt);
      return "" === jt ? "-" : jt
    }

    function Jt(tt, jt) {
      const bt = tt.getAttribute("src");
      if (null === bt || "" === bt.trim()) return "none";
      try {
        const tt = new URL(bt, jt);
        return "http:" === tt.protocol || "https:" === tt.protocol ? tt.hostname : tt.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Vt(tt, jt) {
      return null !== tt.closest(Qt) ? "banner" : null !== jt && jt.contains(tt) ? "app" : "body"
    }

    function pt(tt, jt, bt, dt) {
      var qt, Kt, Wt, Dt;
      if (null === tt || tt === jt || jt.contains(tt)) return null;
      const Qt = null === (qt = tt.ownerDocument.defaultView) || void 0 === qt ? void 0 : qt.getComputedStyle(tt),
        pt = tt.getBoundingClientRect();
      return `leave covered ${[["trigger",dt],["where",Vt(tt,bt)],["tag",tt.tagName.toLowerCase()],["id",Ct(tt.id)],["class",Ct(null!==(Kt=tt.getAttribute("class"))&&void 0!==Kt?Kt:"")],["z",Ct(null!==(Wt=null===Qt||void 0===Qt?void 0:Qt.zIndex)&&void 0!==Wt?Wt:"")],["position",Ct(null!==(Dt=null===Qt||void 0===Qt?void 0:Qt.position)&&void 0!==Dt?Dt:"")],["size",`${Math.round(pt.width)}x${Math.round(pt.height)}`],["iframe","IFRAME"===tt.tagName?Ct(Jt(tt,tt.ownerDocument.baseURI)):"-"]].map((tt=>{let[jt,bt]=tt;return`${jt}=${bt}`})).join(" ")}`
    }

    function It(tt) {
      const jt = tt.getBoundingClientRect();
      return 0 === jt.width || 0 === jt.height ? null : {
        x: jt.left + jt.width / 2,
        y: jt.top + jt.height / 2
      }
    }

    function Tt(tt, jt) {
      const bt = tt.getBoundingClientRect(),
        dt = jt.getBoundingClientRect();
      return Math.max(bt.left, dt.left) < Math.min(bt.right, dt.right) && Math.max(bt.top, dt.top) < Math.min(bt.bottom, dt.bottom)
    }

    function nt(tt, jt, bt, dt) {
      const qt = tt.getBoundingClientRect();
      return jt >= qt.left - dt && jt <= qt.right + dt && bt >= qt.top - dt && bt <= qt.bottom + dt
    }

    function ot(tt) {
      (0, qt.k)("leavecover", tt)
    }
    const rt = new Set;

    function it() {
      rt.clear()
    }

    function Rt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ot;
      const bt = tt.ownerDocument,
        dt = bt.defaultView;
      if (null === dt) return () => {};
      const qt = (tt, bt) => {
          null === tt || rt.has(bt) || (rt.add(bt), jt(tt))
        },
        Dt = jt => {
          const dt = tt.isConnected ? It(tt) : null;
          if (null === dt) return;
          const Kt = bt.elementFromPoint(dt.x, dt.y);
          if (null !== Kt) {
            const dt = bt.getElementById("root");
            qt(pt(Kt, tt, dt, jt), Vt(Kt, dt))
          }
        };
      let Qt = null;
      const Ct = tt => {
        Qt = {
          x: tt.clientX,
          y: tt.clientY
        }
      };
      let Jt = null;
      const it = () => {
          Jt = setTimeout((() => {
            Jt = null;
            const jt = bt.activeElement;
            if ("IFRAME" !== (null === jt || void 0 === jt ? void 0 : jt.tagName) || !tt.isConnected) return;
            const dt = It(tt),
              Kt = null !== dt && nt(jt, dt.x, dt.y, 0),
              Dt = Qt,
              Ct = null !== Dt && nt(tt, Dt.x, Dt.y, Wt);
            if (Tt(jt, tt) && (Kt || Ct)) {
              const dt = bt.getElementById("root");
              qt(pt(jt, tt, dt, "blurIframe"), Vt(jt, dt))
            }
          }), 0)
        },
        Rt = dt.requestAnimationFrame((() => {
          Dt("open")
        })),
        zt = setTimeout((() => {
          Dt("recheck")
        }), Kt);
      return dt.addEventListener("pointermove", Ct, {
        capture: !0,
        passive: !0
      }), dt.addEventListener("pointerdown", Ct, {
        capture: !0,
        passive: !0
      }), dt.addEventListener("blur", it), () => {
        dt.cancelAnimationFrame(Rt), clearTimeout(zt), null !== Jt && clearTimeout(Jt), dt.removeEventListener("pointermove", Ct, {
          capture: !0
        }), dt.removeEventListener("pointerdown", Ct, {
          capture: !0
        }), dt.removeEventListener("blur", it)
      }
    }

    function zt() {
      (0, dt.f)(Rt)
    }
  },
  5504: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      e: () => Kt,
      f: () => qt
    });
    let dt = null;

    function qt(tt) {
      dt = tt
    }

    function Kt() {
      return dt
    }

    function Wt(tt) {
      return "bloxd" === tt.site && !tt.isMobileApp && !tt.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);