export const id = 49;
export const ids = [49];
export const modules = {
  5800: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      LEAVE_POINTER_MARGIN_PX: () => Ne,
      RECHECK_MS: () => Ee,
      iframeHost: () => Ue,
      isNear: () => me,
      leaveCoverLine: () => ke,
      overlaps: () => de,
      resetLeaveCoverDebugForTest: () => ue,
      startLeaveCoverDebug: () => Se,
      startLeaveCoverProbe: () => Ze,
      whereIs: () => Ke
    });
    var Be = Pe(5806),
      fe = Pe(4115);
    const Ee = 2e3,
      Ne = 32,
      Qe = 80,
      Fe = ".EverythingMenuBannerDiv";

    function ge(ee) {
      const Me = ee.trim().replace(/[\s=]+/g, ".").slice(0, Qe);
      return "" === Me ? "-" : Me
    }

    function Ue(ee, Me) {
      const Pe = ee.getAttribute("src");
      if (null === Pe || "" === Pe.trim()) return "none";
      try {
        const ee = new URL(Pe, Me);
        return "http:" === ee.protocol || "https:" === ee.protocol ? ee.hostname : ee.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Ke(ee, Me) {
      return null !== ee.closest(Fe) ? "banner" : null !== Me && Me.contains(ee) ? "app" : "body"
    }

    function ke(ee, Me, Pe, Be) {
      var fe, Ee, Ne, Qe;
      if (null === ee || ee === Me || Me.contains(ee)) return null;
      const Fe = null === (fe = ee.ownerDocument.defaultView) || void 0 === fe ? void 0 : fe.getComputedStyle(ee),
        ke = ee.getBoundingClientRect();
      return `leave covered ${[["trigger",Be],["where",Ke(ee,Pe)],["tag",ee.tagName.toLowerCase()],["id",ge(ee.id)],["class",ge(null!==(Ee=ee.getAttribute("class"))&&void 0!==Ee?Ee:"")],["z",ge(null!==(Ne=null===Fe||void 0===Fe?void 0:Fe.zIndex)&&void 0!==Ne?Ne:"")],["position",ge(null!==(Qe=null===Fe||void 0===Fe?void 0:Fe.position)&&void 0!==Qe?Qe:"")],["size",`${Math.round(ke.width)}x${Math.round(ke.height)}`],["iframe","IFRAME"===ee.tagName?ge(Ue(ee,ee.ownerDocument.baseURI)):"-"]].map((ee=>{let[Me,Pe]=ee;return`${Me}=${Pe}`})).join(" ")}`
    }

    function ie(ee) {
      const Me = ee.getBoundingClientRect();
      return 0 === Me.width || 0 === Me.height ? null : {
        x: Me.left + Me.width / 2,
        y: Me.top + Me.height / 2
      }
    }

    function de(ee, Me) {
      const Pe = ee.getBoundingClientRect(),
        Be = Me.getBoundingClientRect();
      return Math.max(Pe.left, Be.left) < Math.min(Pe.right, Be.right) && Math.max(Pe.top, Be.top) < Math.min(Pe.bottom, Be.bottom)
    }

    function me(ee, Me, Pe, Be) {
      const fe = ee.getBoundingClientRect();
      return Me >= fe.left - Be && Me <= fe.right + Be && Pe >= fe.top - Be && Pe <= fe.bottom + Be
    }

    function Oe(ee) {
      (0, fe.j)("leavecover", ee)
    }
    const Re = new Set;

    function ue() {
      Re.clear()
    }

    function Ze(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oe;
      const Pe = ee.ownerDocument,
        Be = Pe.defaultView;
      if (null === Be) return () => {};
      const fe = (ee, Pe) => {
          null === ee || Re.has(Pe) || (Re.add(Pe), Me(ee))
        },
        Qe = Me => {
          const Be = ee.isConnected ? ie(ee) : null;
          if (null === Be) return;
          const Ee = Pe.elementFromPoint(Be.x, Be.y);
          if (null !== Ee) {
            const Be = Pe.getElementById("root");
            fe(ke(Ee, ee, Be, Me), Ke(Ee, Be))
          }
        };
      let Fe = null;
      const ge = ee => {
        Fe = {
          x: ee.clientX,
          y: ee.clientY
        }
      };
      let Ue = null;
      const ue = () => {
          Ue = setTimeout((() => {
            Ue = null;
            const Me = Pe.activeElement;
            if ("IFRAME" !== (null === Me || void 0 === Me ? void 0 : Me.tagName) || !ee.isConnected) return;
            const Be = ie(ee),
              Ee = null !== Be && me(Me, Be.x, Be.y, 0),
              Qe = Fe,
              ge = null !== Qe && me(ee, Qe.x, Qe.y, Ne);
            if (de(Me, ee) && (Ee || ge)) {
              const Be = Pe.getElementById("root");
              fe(ke(Me, ee, Be, "blurIframe"), Ke(Me, Be))
            }
          }), 0)
        },
        Ze = Be.requestAnimationFrame((() => {
          Qe("open")
        })),
        Se = setTimeout((() => {
          Qe("recheck")
        }), Ee);
      return Be.addEventListener("pointermove", ge, {
        capture: !0,
        passive: !0
      }), Be.addEventListener("pointerdown", ge, {
        capture: !0,
        passive: !0
      }), Be.addEventListener("blur", ue), () => {
        Be.cancelAnimationFrame(Ze), clearTimeout(Se), null !== Ue && clearTimeout(Ue), Be.removeEventListener("pointermove", ge, {
          capture: !0
        }), Be.removeEventListener("pointerdown", ge, {
          capture: !0
        }), Be.removeEventListener("blur", ue)
      }
    }

    function Se() {
      (0, Be.f)(Ze)
    }
  },
  5806: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      e: () => Ee,
      f: () => fe
    });
    let Be = null;

    function fe(ee) {
      Be = ee
    }

    function Ee() {
      return Be
    }

    function Ne(ee) {
      return "bloxd" === ee.site && !ee.isMobileApp && !ee.isTouchScreen
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);