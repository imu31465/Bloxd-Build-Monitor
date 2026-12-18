export const id = 222;
export const ids = [222];
export const modules = {
  41984: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      f: () => Xe,
      h: () => Le,
      l: () => Ve,
      p: () => Re,
      q: () => de,
      r: () => He
    });
    var Me = Ne(38885),
      qe = Ne(4286),
      ye = Ne(4295),
      Ye = Ne(12690),
      te = Ne(1966),
      le = Ne(6700),
      se = Ne(64),
      Qe = Ne(80),
      xe = Ne(1411);

    function Re() {
      var ee;
      return (0, te.k)(qe.d, (0, qe.A)()), (0, xe.jsx)(xe.Fragment, {
        children: null === (ee = (0, qe.A)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Le(ee) {
      var Pe;
      let {
        show: Ne
      } = ee;
      (0, te.k)(qe.d, (0, qe.A)());
      const le = null === (Pe = (0, qe.A)()) || void 0 === Pe ? void 0 : Pe.menu;
      return (0, se.useEffect)((() => {
        var ee;
        Ne || (null === le || void 0 === le || null === (ee = le.onClose) || void 0 === ee || ee.call(le), (0, ye.n)())
      }), [Ne, le]), (0, se.useEffect)((() => Ne ? (0, Ye.f)(ye.v, ye.e) : void 0), [Ne]), (0, xe.jsx)(Me.d, {
        showing: Ne,
        globallyUniqueKey: "clientGameMenu",
        children: null === le || void 0 === le ? void 0 : le.content
      })
    }
    const me = new Map;

    function he(ee) {
      let Pe = me.get(ee);
      return Pe || (Pe = new le.e, me.set(ee, Pe)), Pe
    }

    function ue(ee) {
      let {
        placement: Pe = "bottom"
      } = ee;
      const Ne = (0, se.useRef)(null);
      return (0, se.useLayoutEffect)((() => he(Pe).claim(Ne.current)), [Pe]), (0, xe.jsx)("div", {
        ref: Ne,
        id: `clientGameHud-${Pe}`,
        style: {
          display: "contents"
        }
      })
    }

    function He(ee) {
      return (0, le.h)(he(ee))
    }

    function Xe(ee) {
      let {
        children: Pe,
        placement: Ne = "bottom"
      } = ee;
      const Me = He(Ne);
      return Me ? (0, Qe.createPortal)(Pe, Me) : null
    }
    const de = new le.e;

    function Ve() {
      const ee = (0, le.h)(de);
      return (0, xe.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, xe.jsx)(ue, {
          placement: "topCentre"
        })
      })
    }
  },
  38885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(7038),
      qe = Ne(7020);

    function ye(ee) {
      let {
        children: Pe,
        showing: Ne,
        globallyUniqueKey: ye,
        alwaysMountChildren: Ye = !1,
        doGameplayStartStopOnShow: te = !0,
        keepsMovement: le = !1
      } = ee;
      return (0, qe.e)(!0, Ne, ye, le), (0, Me.d)(te, Ne), Ne || Ye ? Pe : null
    }
  },
  42034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => Re,
      E: () => Ke,
      c: () => Xe,
      d: () => He,
      h: () => he,
      i: () => ue,
      j: () => le,
      k: () => se,
      m: () => Qe,
      q: () => xe,
      s: () => de,
      v: () => Ve,
      z: () => Fe
    });
    var Me = Ne(64),
      qe = Ne(5008),
      ye = Ne(4402),
      Ye = Ne(29),
      te = Ne(6684);
    const le = 8,
      se = "InGameHeaderContainer",
      Qe = "TopRightElements",
      xe = "TopRightAlerts";

    function Re(ee) {
      const [Pe] = (0, qe.d)(), [Ne, ye] = (0, Me.useState)(!1);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Pe = document.querySelector(`.${se}`),
          Ne = document.querySelector(`.${Qe}`),
          Me = () => {
            const Me = ee.getBoundingClientRect(),
              qe = Pe ? Pe.getBoundingClientRect().right : 0,
              Ye = Ne ? Ne.getBoundingClientRect().left : window.innerWidth,
              te = Me.left < qe + le,
              se = Me.right > Ye - le;
            ye(te || se)
          };
        Me();
        const qe = new ResizeObserver(Me);
        return qe.observe(ee), Pe && qe.observe(Pe), Ne && qe.observe(Ne), () => {
          qe.disconnect()
        }
      }), [ee, Pe]), Ne
    }
    const Le = `.InGameUi .${se}`,
      me = [Le, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      he = `.InGameUi .${Qe}`,
      ue = `${he} .${te.b}`,
      He = "cornerPushed",
      Xe = 1e3;

    function de(ee, Pe, Ne) {
      for (const Me of Ne) Pe.includes(Me) || ee.observe(Me);
      for (const Me of Pe) Ne.includes(Me) || ee.unobserve(Me);
      return Ne
    }

    function Ve(ee, Pe) {
      return Se(ee).some((ee => Ze(ee, Pe)))
    }

    function Fe(ee, Pe) {
      return Se(ee).some((ee => {
        var Ne;
        return ee.getBoundingClientRect().bottom > Pe.top && 0 !== (null === (Ne = ee.closest(`.${te.j}-exit`)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().height) && Ze(ee, Pe)
      }))
    }

    function Se(ee) {
      return Array.from(ee.querySelectorAll(`:scope > .${te.j} .NotificationToast`))
    }

    function Ze(ee, Pe) {
      const Ne = ee.getBoundingClientRect(),
        Me = new DOMMatrixReadOnly(getComputedStyle(ee).transform).m41;
      return Ne.width > 0 && Pe.left < Ne.right - Me + le && Pe.right > Ne.left - Me - le
    }
    const je = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ke(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [te, se] = (0, Me.useState)(je), Qe = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = new ResizeObserver((() => {
          Se()
        }));
        Me.observe(ee), Pe && Pe !== ee && Me.observe(Pe);
        let te = [],
          Re = null;

        function He(ee, Pe, Ne) {
          se((Me => Me.top === ee && Me.bottom === Pe && Me.belowToasts === Ne ? Me : {
            top: ee,
            bottom: Pe,
            belowToasts: Ne
          }))
        }

        function Fe(ee) {
          var Ne, Me;
          const qe = null !== (Ne = null === Pe || void 0 === Pe || null === (Me = Pe.offsetParent) || void 0 === Me ? void 0 : Me.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          return Math.ceil(ee + le / 2) - Math.round(qe)
        }

        function Se() {
          var Pe;
          const ye = ee.getBoundingClientRect(),
            Ye = Math.ceil(ye.bottom),
            se = function() {
              var ee, Pe;
              const Ne = me.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              Re = qe ? document.querySelector(ue) : null;
              const ye = null === (ee = Re) || void 0 === ee ? void 0 : ee.closest(he),
                Ye = null === (Pe = Re) || void 0 === Pe ? void 0 : Pe.closest(`.${xe}`);
              return te = de(Me, te, Re && ye && Ye ? [...Ne, Re, ye, Ye] : Ne), Ne
            }(),
            Qe = function(ee) {
              if (!Re) return null;
              const Pe = Re.getBoundingClientRect();
              return Pe.height <= 0 ? null : Ve(Re, ee) ? Fe(Pe.bottom) : null
            }(ye),
            Xe = se.filter((ee => {
              const Pe = ee.getBoundingClientRect();
              return Pe.width > 0 && Pe.height > 0 && ye.left < Pe.right + le && ye.right > Pe.left - le
            }));
          if (0 === Xe.length && !Ne) return void He(null, Ye, Qe);
          const Se = se.find((ee => ee.matches(Le)));
          He(Fe(Math.max(null !== (Pe = null === Se || void 0 === Se ? void 0 : Se.getBoundingClientRect().bottom) && void 0 !== Pe ? Pe : 0, ...Xe.map((ee => ee.getBoundingClientRect().bottom)))), Ye, Qe)
        }
        Qe.current = Se;
        const Ze = setInterval(Se, Xe);
        Se(), window.addEventListener("resize", Se);
        const je = (0, Ye.m)(ye.f, Se);
        return () => {
          Qe.current = null, Me.disconnect(), clearInterval(Ze), window.removeEventListener("resize", Se), je()
        }
      }), [ee, Pe, Ne, qe]), (0, Me.useLayoutEffect)((() => {
        var ee;
        null === (ee = Qe.current) || void 0 === ee || ee.call(Qe)
      }), [te.top, te.belowToasts]), te
    }
  },
  12690: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => qe
    });
    let Me = null;
    const qe = function(ee) {
        const Pe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Me = Pe, () => {
          Me === Pe && (Me = null)
        }
      },
      ye = () => {
        var ee;
        return null !== (ee = Me) && void 0 !== ee && ee.canCycle() ? Me.cycle : null
      }
  },
  65850: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => Ye,
      i: () => te,
      j: () => se,
      m: () => xe,
      n: () => Re,
      p: () => Qe
    });
    const Me = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      qe = [0, 1, 2, 0, 2, 3],
      ye = [4, 5];

    function Ye(ee, Pe, Ne, Me, qe) {
      for (let Ye = 0; Ye < 6; Ye++) ye.includes(Ye) === qe && Le(ee, Pe, Ne, Me, Ye)
    }

    function te(ee, Pe, Ne, Me) {
      for (let qe = 0; qe < 6; qe++) Le(ee, Pe, Ne, Me, qe)
    }

    function le(ee, Pe, Ne, Me, qe) {
      for (let ye = 0; ye < 3; ye++) {
        const [Ye, le] = [(ye + 1) % 3, (ye + 2) % 3];
        for (const se of [-1, 1])
          for (const Qe of [-1, 1]) {
            const xe = [Ne[0], Ne[1], Ne[2]];
            xe[Ye] += se * Me[Ye] / 2, xe[le] += Qe * Me[le] / 2;
            const Re = [qe, qe, qe];
            Re[ye] = Me[ye] + qe, te(ee, Pe, xe, Re)
          }
      }
    }

    function se(ee, Pe, Ne, ye, Ye) {
      for (let te = 0; te < 6; te++)
        for (const le of [0, 1]) {
          const [se, Qe, xe] = [le + 2, le + 1, (le + 3) % 4], Re = ee.length / 3;
          for (const [Pe, qe] of [
              [le, Qe],
              [se, Qe],
              [se, xe],
              [le, xe]
            ])
            for (let le = 0; le < 3; le++) {
              const se = Me[3 * (4 * te + Pe) + le],
                Qe = Me[3 * (4 * te + qe) + le];
              ee.push((se + (Qe - se) * Ye) * ye / 2 + Ne[le])
            }
          for (const ee of qe) Pe.push(Re + ee)
        }
    }

    function Qe(ee, Pe, Ne) {
      const Me = [Pe[0] - ee[0], Pe[1] - ee[1], Pe[2] - ee[2]],
        qe = [(ee[0] + Pe[0]) / 2, (ee[1] + Pe[1]) / 2, (ee[2] + Pe[2]) / 2],
        ye = [];
      for (let Ye = 0; Ye < 3; Ye++) {
        const te = (Ye + 1) % 3,
          le = (Ye + 2) % 3;
        for (const se of [ee[te], Pe[te]])
          for (const Qe of [ee[le], Pe[le]]) {
            const ee = [0, 0, 0],
              Pe = [Ne, Ne, Ne];
            ee[Ye] = qe[Ye], Pe[Ye] = Me[Ye] + Ne, ee[te] = se, ee[le] = Qe, ye.push([ee, Pe])
          }
      }
      return ye
    }

    function xe(ee, Pe, Ne) {
      const Me = Pe[0][0],
        qe = [],
        ye = [];
      for (const [Ye, le] of Pe) te(qe, ye, [Ye[0] - Me[0], Ye[1] - Me[1], Ye[2] - Me[2]], le);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Re(ee, Pe, Ne, Me) {
      const qe = [],
        ye = [];
      for (const [Ye, le, se, Qe, xe, Re] of Pe) te(qe, ye, [Qe + .5, xe + .5, Re + .5], [Ye, le, se]);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Le(ee, Pe, Ne, ye, Ye) {
      let [te, le, se] = Ne, [Qe, xe, Re] = ye;
      const Le = ee.length / 3;
      for (let qe = 4 * Ye; qe < 4 * Ye + 4; qe++) ee.push(Me[3 * qe] * Qe / 2 + te, Me[3 * qe + 1] * xe / 2 + le, Me[3 * qe + 2] * Re / 2 + se);
      for (const Me of qe) Pe.push(Le + Me)
    }
  },
  66040: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(66031);
    const qe = 5,
      ye = [0, 0, 0],
      Ye = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function te(ee, Pe, Ne, te, le, se) {
      let [Qe, xe, Re] = te;
      const Le = (Qe + .5 - Ne[0]) ** 2 + (xe - Ne[1]) ** 2 + (Re + .5 - Ne[2]) ** 2;
      let me = null;
      Le <= se ** 2 && (ye[0] = Qe + .5, ye[1] = xe + le, ye[2] = Re + .5, me = Pe.projectWorldPosToViewport(ye));
      const he = null !== me && me.x > -qe && me.x < 100 + qe && me.y > -qe && me.y < 100 + qe;
      return (0, Me.h)(ee, !he), he ? (Ye.x = me.x, Ye.y = me.y, Ye.distSq = Le, Ye) : null
    }
  },
  66031: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye
    });
    const Me = new WeakMap;

    function qe(ee) {
      let Pe = Me.get(ee);
      return Pe || (Pe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Me.set(ee, Pe)), Pe
    }

    function ye(ee, Pe) {
      const Ne = qe(ee);
      Ne.hidden !== Pe && (Ne.hidden = Pe, ee.hidden = Pe)
    }

    function Ye(ee, Pe, Ne) {
      const Me = qe(ee);
      Me.x === Pe && Me.y === Ne || (Me.x = Pe, Me.y = Ne, ee.style.translate = `${Pe}vw ${Ne}vh`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);