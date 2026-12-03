export const id = 34;
export const ids = [34];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  36787: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => MI,
      i: () => OI,
      j: () => lI,
      l: () => JI
    });
    var WI = sI(73),
      QI = sI(5031),
      TI = sI(3969),
      eI = sI(35);
    const gI = 8,
      MI = "InGameHeaderContainer",
      OI = "TopRightElements";

    function lI(II) {
      const [RI] = (0, QI.c)(), [sI, TI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = document.querySelector(`.${MI}`),
          sI = document.querySelector(`.${OI}`),
          WI = () => {
            const WI = II.getBoundingClientRect(),
              QI = RI ? RI.getBoundingClientRect().right : 0,
              eI = sI ? sI.getBoundingClientRect().left : window.innerWidth,
              MI = WI.left < QI + gI,
              OI = WI.right > eI - gI;
            TI(MI || OI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        return QI.observe(II), RI && QI.observe(RI), sI && QI.observe(sI), () => {
          QI.disconnect()
        }
      }), [II, RI]), sI
    }
    const AI = `.InGameUi .${MI}`,
      cI = [AI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zI = 1e3;

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [QI, MI] = (0, WI.useState)(null);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const WI = new ResizeObserver((() => {
          OI()
        }));
        WI.observe(II), RI && RI !== II && WI.observe(RI);
        let QI = [];

        function OI() {
          var TI, eI, OI;
          const lI = II.getBoundingClientRect(),
            zI = function() {
              const II = cI.map((II => document.querySelector(II))).filter((II => null !== II));
              for (const RI of II) QI.includes(RI) || WI.observe(RI);
              for (const RI of QI) II.includes(RI) || WI.unobserve(RI);
              return QI = II, II
            }(),
            JI = zI.filter((II => {
              const RI = II.getBoundingClientRect();
              return RI.width > 0 && RI.height > 0 && lI.left < RI.right + gI && lI.right > RI.left - gI
            }));
          if (0 === JI.length && !sI) return void MI(null);
          const qI = zI.find((II => II.matches(AI))),
            XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
            wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          MI(Math.ceil(XI + gI / 2) - Math.round(wI))
        }
        const lI = setInterval(OI, zI);
        OI(), window.addEventListener("resize", OI);
        const JI = (0, eI.o)(TI.c, OI);
        return () => {
          WI.disconnect(), clearInterval(lI), window.removeEventListener("resize", OI), JI()
        }
      }), [II, RI, sI]), QI
    }
  },
  39796: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(73);

    function QI(II) {
      return gI(II, MI)
    }

    function TI(II) {
      return gI(II, OI)
    }

    function eI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, RI) {
      const [, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (0 === II) return;
        const WI = window.setInterval((() => {
          const WI = RI(II);
          sI((RI => (null === RI || void 0 === RI ? void 0 : RI.endsAt) === II && RI.value === WI ? RI : {
            endsAt: II,
            value: WI
          }))
        }), 250);
        return () => {
          window.clearInterval(WI)
        }
      }), [II, RI]), RI(II)
    }

    function MI(II) {
      return (II - performance.now()) / 1e3
    }

    function OI(II) {
      return Math.max(0, Math.ceil(MI(II)))
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  41742: (II, RI, sI) => {
    function WI(II, RI, sI) {
      var WI;
      const {
        width: QI,
        height: TI
      } = sI, eI = null !== (WI = II.text) && void 0 !== WI ? WI : II, gI = (eI.x / 100 - .5) * QI, MI = (eI.y / 100 - .5) * TI, OI = QI / 2 - RI.x;
      if (null !== II.text && Math.abs(gI) <= OI && MI >= RI.top - TI / 2 && MI <= TI / 2 - RI.bottom) return {
        x: eI.x,
        y: eI.y
      };
      const lI = Math.min(0 === gI ? 1 / 0 : OI / Math.abs(gI), MI > 0 ? (TI / 2 - RI.bottom) / MI : MI < 0 ? (RI.top - TI / 2) / MI : 1 / 0);
      return !Number.isFinite(lI) || lI < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gI * lI / QI * 100,
        y: 50 + MI * lI / TI * 100
      }
    }
    sI.d(RI, {
      c: () => WI
    })
  },
  41687: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    const WI = new WeakMap;

    function QI(II) {
      let RI = WI.get(II);
      return RI || (RI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, WI.set(II, RI)), RI
    }

    function TI(II, RI) {
      const sI = QI(II);
      sI.hidden !== RI && (sI.hidden = RI, II.hidden = RI)
    }

    function eI(II, RI, sI) {
      const WI = QI(II);
      WI.x === RI && WI.y === sI || (WI.x = RI, WI.y = sI, II.style.translate = `${RI}vw ${sI}vh`)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);