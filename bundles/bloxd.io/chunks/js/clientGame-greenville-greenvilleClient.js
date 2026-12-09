export const id = 22;
export const ids = [22];
export const modules = {
  37090: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(6156),
      Me = je(6160);

    function ae(ee) {
      let {
        children: Qe,
        showing: je,
        globallyUniqueKey: ae,
        alwaysMountChildren: Re = !1,
        doGameplayStartStopOnShow: ne = !0,
        keepsMovement: Ye = !1
      } = ee;
      return (0, Me.b)(!0, je, ae, Ye), (0, le.d)(ne, je), je || Re ? Qe : null
    }
  },
  37294: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => re,
      j: () => oe,
      k: () => Ke,
      m: () => ie,
      q: () => pe
    });
    var le = je(69),
      Me = je(4449),
      ae = je(4005),
      Re = je(28),
      ne = je(5784);
    const Ye = 8,
      re = "InGameHeaderContainer",
      oe = "TopRightElements",
      Ke = "TopRightAlerts";

    function ie(ee) {
      const [Qe] = (0, Me.e)(), [je, ae] = (0, le.useState)(!1);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const Qe = document.querySelector(`.${re}`),
          je = document.querySelector(`.${oe}`),
          le = () => {
            const le = ee.getBoundingClientRect(),
              Me = Qe ? Qe.getBoundingClientRect().right : 0,
              Re = je ? je.getBoundingClientRect().left : window.innerWidth,
              ne = le.left < Me + Ye,
              re = le.right > Re - Ye;
            ae(ne || re)
          };
        le();
        const Me = new ResizeObserver(le);
        return Me.observe(ee), Qe && Me.observe(Qe), je && Me.observe(je), () => {
          Me.disconnect()
        }
      }), [ee, Qe]), je
    }
    const Ae = `.InGameUi .${re}`,
      we = [Ae, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      fe = `.InGameUi .${oe}`,
      Ne = `${fe} .${ne.e}`,
      Pe = 1e3,
      me = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ne, re] = (0, le.useState)(me), oe = (0, le.useRef)(null);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const le = new ResizeObserver((() => {
          ce()
        }));
        le.observe(ee), Qe && Qe !== ee && le.observe(Qe);
        let ne = [],
          ie = null;

        function me(ee, Qe, je) {
          re((le => le.top === ee && le.bottom === Qe && le.belowToasts === je ? le : {
            top: ee,
            bottom: Qe,
            belowToasts: je
          }))
        }

        function pe(ee) {
          var je, le;
          const Me = null !== (je = null === Qe || void 0 === Qe || null === (le = Qe.offsetParent) || void 0 === le ? void 0 : le.getBoundingClientRect().top) && void 0 !== je ? je : 0;
          return Math.ceil(ee + Ye / 2) - Math.round(Me)
        }

        function ce() {
          var Qe;
          const ae = ee.getBoundingClientRect(),
            Re = Math.ceil(ae.bottom),
            re = function() {
              var ee, Qe;
              const je = we.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              ie = Me ? document.querySelector(Ne) : null;
              const ae = null === (ee = ie) || void 0 === ee ? void 0 : ee.closest(fe),
                Re = null === (Qe = ie) || void 0 === Qe ? void 0 : Qe.closest(`.${Ke}`),
                Ye = ie && ae && Re ? [...je, ie, ae, Re] : je;
              for (const Me of Ye) ne.includes(Me) || le.observe(Me);
              for (const Me of ne) Ye.includes(Me) || le.unobserve(Me);
              return ne = Ye, je
            }(),
            oe = function(ee) {
              if (!ie) return null;
              const Qe = ie.getBoundingClientRect();
              return Qe.height <= 0 ? null : Array.from(ie.querySelectorAll(".NotificationToast")).some((Qe => {
                const je = Qe.getBoundingClientRect();
                return je.width > 0 && ee.left < je.right + Ye && ee.right > je.left - Ye
              })) ? pe(Qe.bottom) : null
            }(ae),
            Pe = re.filter((ee => {
              const Qe = ee.getBoundingClientRect();
              return Qe.width > 0 && Qe.height > 0 && ae.left < Qe.right + Ye && ae.right > Qe.left - Ye
            }));
          if (0 === Pe.length && !je) return void me(null, Re, oe);
          const ce = re.find((ee => ee.matches(Ae)));
          me(pe(Math.max(null !== (Qe = null === ce || void 0 === ce ? void 0 : ce.getBoundingClientRect().bottom) && void 0 !== Qe ? Qe : 0, ...Pe.map((ee => ee.getBoundingClientRect().bottom)))), Re, oe)
        }
        oe.current = ce;
        const ve = setInterval(ce, Pe);
        ce(), window.addEventListener("resize", ce);
        const Se = (0, Re.k)(ae.e, ce);
        return () => {
          oe.current = null, le.disconnect(), clearInterval(ve), window.removeEventListener("resize", ce), Se()
        }
      }), [ee, Qe, je, Me]), (0, le.useLayoutEffect)((() => {
        var ee;
        null === (ee = oe.current) || void 0 === ee || ee.call(oe)
      }), [ne.top, ne.belowToasts]), ne
    }
  },
  40467: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => Me,
      h: () => ae
    });
    var le = je(69);

    function Me(ee) {
      return ne(ee, Ye)
    }

    function ae(ee) {
      return ne(ee, re)
    }

    function Re(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function ne(ee, Qe) {
      const [, je] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (0 === ee) return;
        const le = window.setInterval((() => {
          const le = Qe(ee);
          je((Qe => (null === Qe || void 0 === Qe ? void 0 : Qe.endsAt) === ee && Qe.value === le ? Qe : {
            endsAt: ee,
            value: le
          }))
        }), 250);
        return () => {
          window.clearInterval(le)
        }
      }), [ee, Qe]), Qe(ee)
    }

    function Ye(ee) {
      return (ee - performance.now()) / 1e3
    }

    function re(ee) {
      return Math.max(0, Math.ceil(Ye(ee)))
    }
  },
  40508: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    const le = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Me(ee, Qe, je) {
      const Me = Math.abs(ee - Qe),
        ae = Date.now() - je;
      for (const Re of le)
        if (ee < Re.maxDist) return Me >= Re.hardUpdateDist || ae > Re.timeBetweenSoftChecks && Me >= Re.softUpdateDist;
      return !1
    }
  },
  42416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      d: () => Re,
      e: () => ne,
      h: () => re,
      j: () => Ke,
      m: () => ie,
      p: () => oe
    });
    const le = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Me = [0, 1, 2, 0, 2, 3],
      ae = [4, 5];

    function Re(ee, Qe, je, le, Me) {
      for (let Re = 0; Re < 6; Re++) ae.includes(Re) === Me && Ae(ee, Qe, je, le, Re)
    }

    function ne(ee, Qe, je, le) {
      for (let Me = 0; Me < 6; Me++) Ae(ee, Qe, je, le, Me)
    }

    function Ye(ee, Qe, je, le, Me) {
      for (let ae = 0; ae < 3; ae++) {
        const [Re, Ye] = [(ae + 1) % 3, (ae + 2) % 3];
        for (const re of [-1, 1])
          for (const oe of [-1, 1]) {
            const Ke = [je[0], je[1], je[2]];
            Ke[Re] += re * le[Re] / 2, Ke[Ye] += oe * le[Ye] / 2;
            const ie = [Me, Me, Me];
            ie[ae] = le[ae] + Me, ne(ee, Qe, Ke, ie)
          }
      }
    }

    function re(ee, Qe, je, ae, Re) {
      for (let ne = 0; ne < 6; ne++)
        for (const Ye of [0, 1]) {
          const [re, oe, Ke] = [Ye + 2, Ye + 1, (Ye + 3) % 4], ie = ee.length / 3;
          for (const [Qe, Me] of [
              [Ye, oe],
              [re, oe],
              [re, Ke],
              [Ye, Ke]
            ])
            for (let Ye = 0; Ye < 3; Ye++) {
              const re = le[3 * (4 * ne + Qe) + Ye],
                oe = le[3 * (4 * ne + Me) + Ye];
              ee.push((re + (oe - re) * Re) * ae / 2 + je[Ye])
            }
          for (const ee of Me) Qe.push(ie + ee)
        }
    }

    function oe(ee, Qe, je) {
      const le = [Qe[0] - ee[0], Qe[1] - ee[1], Qe[2] - ee[2]],
        Me = [(ee[0] + Qe[0]) / 2, (ee[1] + Qe[1]) / 2, (ee[2] + Qe[2]) / 2],
        ae = [];
      for (let Re = 0; Re < 3; Re++) {
        const ne = (Re + 1) % 3,
          Ye = (Re + 2) % 3;
        for (const re of [ee[ne], Qe[ne]])
          for (const oe of [ee[Ye], Qe[Ye]]) {
            const ee = [0, 0, 0],
              Qe = [je, je, je];
            ee[Re] = Me[Re], Qe[Re] = le[Re] + je, ee[ne] = re, ee[Ye] = oe, ae.push([ee, Qe])
          }
      }
      return ae
    }

    function Ke(ee, Qe, je) {
      const le = Qe[0][0],
        Me = [],
        ae = [];
      for (const [Re, Ye] of Qe) ne(Me, ae, [Re[0] - le[0], Re[1] - le[1], Re[2] - le[2]], Ye);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function ie(ee, Qe, je, le) {
      const Me = [],
        ae = [];
      for (const [Re, Ye, re, oe, Ke, ie] of Qe) ne(Me, ae, [oe + .5, Ke + .5, ie + .5], [Re, Ye, re]);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function Ae(ee, Qe, je, ae, Re) {
      let [ne, Ye, re] = je, [oe, Ke, ie] = ae;
      const Ae = ee.length / 3;
      for (let Me = 4 * Re; Me < 4 * Re + 4; Me++) ee.push(le[3 * Me] * oe / 2 + ne, le[3 * Me + 1] * Ke / 2 + Ye, le[3 * Me + 2] * ie / 2 + re);
      for (const le of Me) Qe.push(Ae + le)
    }
  },
  42379: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      h: () => ne
    });
    var le = je(450),
      Me = je(37130),
      ae = je(5422);

    function Re(ee) {
      const Qe = (0, ae.b)(ee);
      return (0, le.hc)(ee, void 0 === Qe ? void 0 : (0, Me.displayNameOf)(Qe))
    }

    function ne(ee, Qe) {
      return ee(Re(Qe))
    }
  },
  42388: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => ne,
      h: () => Re
    });
    var le = je(1187);
    const Me = "(max-height: 420px), (max-width: 650px)";

    function ae() {
      return (0, le.c)(Me)
    }

    function Re(ee) {
      return (0, le.f)(Me, ee)
    }

    function ne() {
      return (0, le.e)(Me)
    }
  },
  42391: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => ae
    });
    const le = new WeakMap;

    function Me(ee) {
      let Qe = le.get(ee);
      return Qe || (Qe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, le.set(ee, Qe)), Qe
    }

    function ae(ee, Qe) {
      const je = Me(ee);
      je.hidden !== Qe && (je.hidden = Qe, ee.hidden = Qe)
    }

    function Re(ee, Qe, je) {
      const le = Me(ee);
      le.x === Qe && le.y === je || (le.x = Qe, le.y = je, ee.style.translate = `${Qe}vw ${je}vh`)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);