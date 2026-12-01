export const id = 33;
export const ids = [33];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  36302: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => ge,
      k: () => Ue,
      n: () => Ke,
      p: () => me
    });
    var Be = Pe(59),
      fe = Pe(4539),
      Ee = Pe(2452),
      Ne = Pe(3645),
      Qe = Pe(26);
    const Fe = 8,
      ge = "InGameHeaderContainer",
      Ue = "TopRightElements";

    function Ke(ee) {
      const [Me] = (0, fe.c)(), [Pe, Ne] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = document.querySelector(`.${ge}`),
          Pe = document.querySelector(`.${Ue}`),
          Be = () => {
            const Be = ee.getBoundingClientRect(),
              fe = Me ? Me.getBoundingClientRect().right : 0,
              Ee = Pe ? Pe.getBoundingClientRect().left : window.innerWidth,
              Qe = Be.left < fe + Fe,
              ge = Be.right > Ee - Fe;
            Ne(Qe || ge)
          };
        Be();
        const fe = new ResizeObserver(Be);
        return fe.observe(ee), Me && fe.observe(Me), Pe && fe.observe(Pe), () => {
          fe.disconnect()
        }
      }), [ee, Me]), (0, Ee.f)(ee, {
        placement: Pe
      }), Pe
    }
    const ke = `.InGameUi .${ge}`,
      ie = [ke, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      de = 1e3;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [fe, ge] = (0, Be.useState)(null);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Be = new ResizeObserver((() => {
          Ee()
        }));
        Be.observe(ee), Me && Me !== ee && Be.observe(Me);
        let fe = [];

        function Ee() {
          var Ee, Ne, Qe;
          const Ue = ee.getBoundingClientRect(),
            Ke = function() {
              const ee = ie.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              for (const Me of ee) fe.includes(Me) || Be.observe(Me);
              for (const Me of fe) ee.includes(Me) || Be.unobserve(Me);
              return fe = ee, ee
            }(),
            de = Ke.filter((ee => {
              const Me = ee.getBoundingClientRect();
              return Me.width > 0 && Me.height > 0 && Ue.left < Me.right + Fe && Ue.right > Me.left - Fe
            }));
          if (0 === de.length && !Pe) return void ge(null);
          const me = Ke.find((ee => ee.matches(ke))),
            Oe = Math.max(null !== (Ee = null === me || void 0 === me ? void 0 : me.getBoundingClientRect().bottom) && void 0 !== Ee ? Ee : 0, ...de.map((ee => ee.getBoundingClientRect().bottom))),
            Re = null !== (Ne = null === Me || void 0 === Me || null === (Qe = Me.offsetParent) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          ge(Math.ceil(Oe + Fe / 2) - Math.round(Re))
        }
        const Ue = setInterval(Ee, de);
        Ee(), window.addEventListener("resize", Ee);
        const Ke = (0, Qe.j)(Ne.h, Ee);
        return () => {
          Be.disconnect(), clearInterval(Ue), window.removeEventListener("resize", Ee), Ke()
        }
      }), [ee, Me, Pe]), (0, Ee.f)(ee, {
        placement: fe
      }), fe
    }
  },
  39165: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => fe,
      g: () => Ee
    });
    var Be = Pe(59);

    function fe(ee) {
      return Qe(ee, Fe)
    }

    function Ee(ee) {
      return Qe(ee, ge)
    }

    function Ne(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function Qe(ee, Me) {
      const [, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        if (0 === ee) return;
        const Be = window.setInterval((() => {
          const Be = Me(ee);
          Pe((Me => (null === Me || void 0 === Me ? void 0 : Me.endsAt) === ee && Me.value === Be ? Me : {
            endsAt: ee,
            value: Be
          }))
        }), 250);
        return () => {
          window.clearInterval(Be)
        }
      }), [ee, Me]), Me(ee)
    }

    function Fe(ee) {
      return (ee - performance.now()) / 1e3
    }

    function ge(ee) {
      return Math.max(0, Math.ceil(Fe(ee)))
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  41108: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      var Be;
      const {
        width: fe,
        height: Ee
      } = Pe, Ne = null !== (Be = ee.text) && void 0 !== Be ? Be : ee, Qe = (Ne.x / 100 - .5) * fe, Fe = (Ne.y / 100 - .5) * Ee, ge = fe / 2 - Me.x;
      if (null !== ee.text && Math.abs(Qe) <= ge && Fe >= Me.top - Ee / 2 && Fe <= Ee / 2 - Me.bottom) return {
        x: Ne.x,
        y: Ne.y
      };
      const Ue = Math.min(0 === Qe ? 1 / 0 : ge / Math.abs(Qe), Fe > 0 ? (Ee / 2 - Me.bottom) / Fe : Fe < 0 ? (Me.top - Ee / 2) / Fe : 1 / 0);
      return !Number.isFinite(Ue) || Ue < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Qe * Ue / fe * 100,
        y: 50 + Fe * Ue / Ee * 100
      }
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41046: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      g: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee) {
      let Me = Be.get(ee);
      return Me || (Me = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Be.set(ee, Me)), Me
    }

    function Ee(ee, Me) {
      const Pe = fe(ee);
      Pe.hidden !== Me && (Pe.hidden = Me, ee.hidden = Me)
    }

    function Ne(ee, Me, Pe) {
      const Be = fe(ee);
      Be.x === Me && Be.y === Pe || (Be.x = Me, Be.y = Pe, ee.style.translate = `${Me}vw ${Pe}vh`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);