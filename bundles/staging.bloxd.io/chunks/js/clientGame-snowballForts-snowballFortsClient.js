export const id = 34;
export const ids = [34];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  37305: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP,
      l: () => IP,
      o: () => gP,
      r: () => jP,
      s: () => HP
    });
    var AP = RP(71),
      fP = RP(4486),
      sP = RP(4003),
      SP = RP(23),
      GP = RP(5817);
    const lP = 8,
      wP = "InGameHeaderContainer",
      IP = "TopRightElements",
      gP = "TopRightAlerts";

    function jP(PP) {
      const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = document.querySelector(`.${wP}`),
          RP = document.querySelector(`.${IP}`),
          AP = () => {
            const AP = PP.getBoundingClientRect(),
              fP = JP ? JP.getBoundingClientRect().right : 0,
              SP = RP ? RP.getBoundingClientRect().left : window.innerWidth,
              GP = AP.left < fP + lP,
              wP = AP.right > SP - lP;
            sP(GP || wP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        return fP.observe(PP), JP && fP.observe(JP), RP && fP.observe(RP), () => {
          fP.disconnect()
        }
      }), [PP, JP]), RP
    }
    const vP = `.InGameUi .${wP}`,
      yP = [vP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zP = `.InGameUi .${IP}`,
      pP = `${zP} .${GP.c}`,
      xP = 1e3,
      LP = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [GP, wP] = (0, AP.useState)(LP), IP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const AP = new ResizeObserver((() => {
          ZP()
        }));
        AP.observe(PP), JP && JP !== PP && AP.observe(JP);
        let GP = [],
          jP = null;

        function LP(PP, JP, RP) {
          wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
            top: PP,
            bottom: JP,
            belowToasts: RP
          }))
        }

        function HP(PP) {
          var RP, AP;
          const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
          return Math.ceil(PP + lP / 2) - Math.round(fP)
        }

        function ZP() {
          var JP;
          const sP = PP.getBoundingClientRect(),
            SP = Math.ceil(sP.bottom),
            wP = function() {
              var PP, JP;
              const RP = yP.map((PP => document.querySelector(PP))).filter((PP => null !== PP));
              jP = fP ? document.querySelector(pP) : null;
              const sP = null === (PP = jP) || void 0 === PP ? void 0 : PP.closest(zP),
                SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
                lP = jP && sP && SP ? [...RP, jP, sP, SP] : RP;
              for (const fP of lP) GP.includes(fP) || AP.observe(fP);
              for (const fP of GP) lP.includes(fP) || AP.unobserve(fP);
              return GP = lP, RP
            }(),
            IP = function(PP) {
              if (!jP) return null;
              const JP = jP.getBoundingClientRect();
              return JP.height <= 0 ? null : Array.from(jP.querySelectorAll(".NotificationToast")).some((JP => {
                const RP = JP.getBoundingClientRect();
                return RP.width > 0 && PP.left < RP.right + lP && PP.right > RP.left - lP
              })) ? HP(JP.bottom) : null
            }(sP),
            xP = wP.filter((PP => {
              const JP = PP.getBoundingClientRect();
              return JP.width > 0 && JP.height > 0 && sP.left < JP.right + lP && sP.right > JP.left - lP
            }));
          if (0 === xP.length && !RP) return void LP(null, SP, IP);
          const ZP = wP.find((PP => PP.matches(vP)));
          LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
        }
        IP.current = ZP;
        const nP = setInterval(ZP, xP);
        ZP(), window.addEventListener("resize", ZP);
        const DP = (0, SP.o)(sP.f, ZP);
        return () => {
          IP.current = null, AP.disconnect(), clearInterval(nP), window.removeEventListener("resize", ZP), DP()
        }
      }), [PP, JP, RP, fP]), (0, AP.useLayoutEffect)((() => {
        var PP;
        null === (PP = IP.current) || void 0 === PP || PP.call(IP)
      }), [GP.top, GP.belowToasts]), GP
    }
  },
  40511: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => fP,
      g: () => sP
    });
    var AP = RP(71);

    function fP(PP) {
      return GP(PP, lP)
    }

    function sP(PP) {
      return GP(PP, wP)
    }

    function SP(PP) {
      return `${Math.floor(PP/60)}:${String(PP%60).padStart(2,"0")}`
    }

    function GP(PP, JP) {
      const [, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (0 === PP) return;
        const AP = window.setInterval((() => {
          const AP = JP(PP);
          RP((JP => (null === JP || void 0 === JP ? void 0 : JP.endsAt) === PP && JP.value === AP ? JP : {
            endsAt: PP,
            value: AP
          }))
        }), 250);
        return () => {
          window.clearInterval(AP)
        }
      }), [PP, JP]), JP(PP)
    }

    function lP(PP) {
      return (PP - performance.now()) / 1e3
    }

    function wP(PP) {
      return Math.max(0, Math.ceil(lP(PP)))
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  42497: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      var AP;
      const {
        width: fP,
        height: sP
      } = RP, SP = null !== (AP = PP.text) && void 0 !== AP ? AP : PP, GP = (SP.x / 100 - .5) * fP, lP = (SP.y / 100 - .5) * sP, wP = fP / 2 - JP.x;
      if (null !== PP.text && Math.abs(GP) <= wP && lP >= JP.top - sP / 2 && lP <= sP / 2 - JP.bottom) return {
        x: SP.x,
        y: SP.y
      };
      const IP = Math.min(0 === GP ? 1 / 0 : wP / Math.abs(GP), lP > 0 ? (sP / 2 - JP.bottom) / lP : lP < 0 ? (JP.top - sP / 2) / lP : 1 / 0);
      return !Number.isFinite(IP) || IP < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + GP * IP / fP * 100,
        y: 50 + lP * IP / sP * 100
      }
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  42437: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP) {
      let JP = AP.get(PP);
      return JP || (JP = {
        hidden: PP.hidden,
        x: NaN,
        y: NaN
      }, AP.set(PP, JP)), JP
    }

    function sP(PP, JP) {
      const RP = fP(PP);
      RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
    }

    function SP(PP, JP, RP) {
      const AP = fP(PP);
      AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);