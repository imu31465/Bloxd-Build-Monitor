export const id = 27;
export const ids = [27];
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
  39368: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => be,
      d: () => Ie,
      e: () => De,
      g: () => de
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(80),
      Qe = Pe(1623),
      Fe = Pe(1702),
      ge = Pe(1617),
      Ue = Pe(1442),
      Ke = Pe(1355),
      ke = Pe(39374),
      ie = Pe(1456);

    function de(ee) {
      const [Me, Pe] = (0, Ee.useState)((() => (0, ke.o)(ee)));
      return (0, Ee.useEffect)((() => (Pe((0, ke.o)(ee)), (0, ke.O)((() => {
        Pe((0, ke.o)(ee))
      })))), [ee]), Me
    }

    function me(ee, Me) {
      "function" === typeof ee ? ee(Me) : ee && (ee.current = Me)
    }

    function Oe(ee) {
      let {
        tutorial: Me,
        step: Pe,
        enabled: Be = !0
      } = ee;
      const fe = de(Me);
      return Be && fe === Pe
    }

    function Re(ee, Me) {
      const Pe = (0, ke.r)(ee),
        Be = Pe.indexOf(Me);
      return !Pe.slice(Be + 1).some((Me => (0, ke.A)(ee, Me)))
    }

    function ue(ee, Me, Pe, Be) {
      let {
        tutorial: fe,
        step: Ee,
        waitForClick: Ne = !1,
        onPrevious: Qe
      } = ee;
      const Fe = Me && (0, ke.x)(fe, Ee),
        ge = Me && !Re(fe, Ee),
        Ke = Ne ? Be : Pe;
      let ie = null;
      Fe ? ie = () => {
        null === Qe || void 0 === Qe || Qe(), (0, ke.t)(fe, Ee)
      } : ge && (ie = () => {
        (0, ke.n)(fe)
      }), (0, Ue.y)("popup", null !== Ke && void 0 !== Ke ? Ke : Pe, ie, Me && null !== Ke, null, Fe ? void 0 : "controller:menusSkipTutorial")
    }

    function Ze(ee) {
      let {
        tutorial: Me,
        step: Pe,
        text: Be,
        waitForClick: fe = !1,
        onPrevious: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Ke.A)(), Qe = Re(Me, Pe);
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)("div", {
          className: "TutorialStepText",
          children: Be
        }), (0, ie.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ke.x)(Me, Pe) && (0, ie.jsx)(Fe.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Ee || void 0 === Ee || Ee(), (0, ke.t)(Me, Pe)
            },
            children: Ne("tutorial:back")
          }), !fe && (0, ie.jsx)(Fe.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ke.h)(Pe)
            },
            padDefaultFocus: !0,
            children: Ne(Qe ? "tutorial:done" : "tutorial:next")
          }), !Qe && (0, ie.jsx)(Fe.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ke.n)(Me)
            },
            children: Ne("tutorial:skip")
          })]
        })]
      })
    }
    const Se = 6;

    function re(ee) {
      let {
        rect: Me,
        margin: Pe
      } = ee;
      const Be = Math.max(0, Me.top - Pe),
        fe = Me.bottom + Pe,
        Ee = Math.max(0, Me.left - Pe),
        Ne = Me.right + Pe;
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Be
          }
        }), (0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fe,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Be,
            left: 0,
            width: Ee,
            height: fe - Be
          }
        }), (0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Be,
            left: Ne,
            right: 0,
            height: fe - Be
          }
        })]
      })
    }

    function Ie(ee) {
      let {
        target: Me,
        placement: Pe,
        boxRef: Be,
        className: Fe,
        spotlight: Ue = !0,
        spotlightMargin: Ke = Se,
        children: ke
      } = ee;
      const {
        getArrowProps: de,
        getTooltipProps: me,
        setTooltipRef: Oe,
        setTriggerRef: Re,
        update: ue
      } = (0, Qe.b)({
        placement: Pe,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ke]
      });
      (0, Ee.useLayoutEffect)((() => {
        Re(Me)
      }), [Me, Re]);
      const Ze = function(ee, Me) {
        const [Pe, Be] = (0, Ee.useState)(null);
        return (0, Ee.useEffect)((() => {
          if (!Me || !ee) return void Be(null);
          let Pe = 0,
            fe = null;
          const Ee = () => {
            const Me = ee.getBoundingClientRect();
            fe && Me.left === fe.left && Me.top === fe.top && Me.width === fe.width && Me.height === fe.height || (fe = Me, Be(Me)), Pe = requestAnimationFrame(Ee)
          };
          return Ee(), () => {
            cancelAnimationFrame(Pe)
          }
        }), [ee, Me]), Pe
      }(Me, Ue);
      (0, Ee.useEffect)((() => {
        null === ue || void 0 === ue || ue()
      }), [Ze, ue]), (0, Ee.useEffect)((() => {
        if (Ue || !Me || !ue) return;
        const ee = new ResizeObserver((() => {
          ue()
        }));
        return ee.observe(Me), Me.parentElement && ee.observe(Me.parentElement), () => {
          ee.disconnect()
        }
      }), [Me, Ue, ue]), (0, Ee.useEffect)((() => {
        Ue && (null === Me || void 0 === Me || Me.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Me, Ue]);
      const Ie = (0, Ee.useCallback)((ee => {
        Oe(ee), Be && (Be.current = ee)
      }), [Oe, Be]);
      return (0, Ne.createPortal)((0, ie.jsxs)(ie.Fragment, {
        children: [Ze && (0, ie.jsx)(re, {
          rect: Ze,
          margin: Ke
        }), (0, ie.jsxs)("div", {
          ref: Ie,
          ...me({
            className: fe()("tooltip-container SmallTextLight TutorialStep", Fe)
          }),
          children: [ke, (0, ie.jsx)("div", {
            ...de({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, ge.j)())
    }
    const De = (0, Ee.forwardRef)((function(ee, Me) {
      let {
        placement: Pe = "right",
        children: Be,
        ...fe
      } = ee;
      const Ne = Oe(fe),
        Qe = (0, Ee.useRef)(null),
        Fe = (0, Ee.useRef)(null);
      ue(fe, Ne, Qe, Fe);
      const [ge, Ue] = (0, Ee.useState)(null), Ke = Be.ref, ke = (0, Ee.useCallback)((ee => {
        Fe.current = ee, Ue(ee), me(Me, ee), me(Ke, ee)
      }), [Me, Ke]);
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, Ee.cloneElement)(Be, {
          ref: ke
        }), Ne && (0, ie.jsx)(Ie, {
          target: ge,
          placement: Pe,
          boxRef: Qe,
          children: (0, ie.jsx)(Ze, {
            ...fe
          })
        })]
      })
    }));

    function be(ee) {
      const Me = Oe(ee),
        Pe = (0, Ee.useRef)(null);
      return ue(ee, Me, Pe, null), Me ? (0, Ne.createPortal)((0, ie.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, ie.jsx)("div", {
          ref: Pe,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, ie.jsx)(Ze, {
            ...ee
          })
        })
      }), (0, ge.j)()) : null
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
  40575: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      g: () => Be,
      h: () => Qe,
      k: () => fe,
      l: () => Ne,
      m: () => Ee
    });
    const Be = 1.001,
      fe = .501,
      Ee = .025,
      Ne = .75,
      Qe = .08,
      Fe = 4;

    function ge() {
      const ee = fe,
        Me = Ee,
        Pe = ee - Me / 2,
        Be = (2 * ee - 2 * Me) / (2 * Fe - 1),
        Ne = [];
      for (const fe of [-Pe, Pe])
        for (const Ee of [-Pe, Pe])
          for (let Pe = 0; Pe < Fe; Pe++) {
            const Qe = -ee + Me + Be * (2 * Pe + .5);
            Ne.push([Be, Me, Me, Qe, fe, Ee]), Ne.push([Me, Be, Me, fe, Qe, Ee]), Ne.push([Me, Me, Be, fe, Ee, Qe])
          }
      for (const fe of [-Pe, Pe])
        for (const ee of [-Pe, Pe])
          for (const Be of [-Pe, Pe]) Ne.push([Me, Me, Me, fe, ee, Be]);
      return Ne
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
  41082: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Qe,
      h: () => Fe
    });
    const Be = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      fe = [0, 1, 2, 0, 2, 3],
      Ee = [4, 5];

    function Ne(ee, Me, Pe, Be, fe) {
      for (let Ne = 0; Ne < 6; Ne++) Ee.includes(Ne) === fe && ge(ee, Me, Pe, Be, Ne)
    }

    function Qe(ee, Me, Pe, Be) {
      for (let fe = 0; fe < 6; fe++) ge(ee, Me, Pe, Be, fe)
    }

    function Fe(ee, Me, Pe, Ee, Ne) {
      for (let Qe = 0; Qe < 6; Qe++)
        for (const Fe of [0, 1]) {
          const [ge, Ue, Ke] = [Fe + 2, Fe + 1, (Fe + 3) % 4], ke = ee.length / 3;
          for (const [Me, fe] of [
              [Fe, Ue],
              [ge, Ue],
              [ge, Ke],
              [Fe, Ke]
            ])
            for (let Fe = 0; Fe < 3; Fe++) {
              const ge = Be[3 * (4 * Qe + Me) + Fe],
                Ue = Be[3 * (4 * Qe + fe) + Fe];
              ee.push((ge + (Ue - ge) * Ne) * Ee / 2 + Pe[Fe])
            }
          for (const ee of fe) Me.push(ke + ee)
        }
    }

    function ge(ee, Me, Pe, Ee, Ne) {
      let [Qe, Fe, ge] = Pe, [Ue, Ke, ke] = Ee;
      const ie = ee.length / 3;
      for (let fe = 4 * Ne; fe < 4 * Ne + 4; fe++) ee.push(Be[3 * fe] * Ue / 2 + Qe, Be[3 * fe + 1] * Ke / 2 + Fe, Be[3 * fe + 2] * ke / 2 + ge);
      for (const Be of fe) Me.push(ie + Be)
    }
  },
  42206: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      e: () => Fe,
      h: () => Ne,
      l: () => ge,
      n: () => Ue
    });
    var Be = Pe(42209),
      fe = Pe(41082);
    const Ee = .35,
      Ne = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Qe = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Fe = [.95, .2, .15];
    class ge {
      constructor() {
        this.groups = []
      }
      add(ee, Me, Pe, fe, Ee) {
        let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Be.e;
        for (const Be of this.groups)
          if (ke(Be, fe, Ee)) return Be.cells.push(ee, Me, Pe), void Be.boxes.push(Ne);
        this.groups.push({
          rgb: fe,
          look: Ee,
          cells: [ee, Me, Pe],
          boxes: [Ne]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Ue {
      constructor(ee) {
        this.api = ee, this.shown = []
      }
      show(ee) {
        const Me = [];
        for (const Pe of ee) {
          const ee = this.shown.findIndex((ee => {
            let {
              group: Me
            } = ee;
            return ke(Me, Pe.rgb, Pe.look) && ie(Me, Pe)
          })); - 1 === ee ? Me.push(this.build(Pe)) : (Me.push(this.shown[ee]), this.shown.splice(ee, 1))
        }
        this.dispose(), this.shown = Me
      }
      dispose() {
        for (const {
            meshes: ee
          }
          of this.shown)
          for (const Me of ee) this.api.disposeGameMesh(Me);
        this.shown = []
      }
      build(ee) {
        const {
          rgb: Me,
          look: Pe,
          boxes: Be
        } = ee, Ne = [Me[0] + (1 - Me[0]) * Ee, Me[1] + (1 - Me[1]) * Ee, Me[2] + (1 - Me[2]) * Ee], Qe = [this.buildMesh(ee.cells, Me, Pe.alpha, ((ee, Me, fe, Ee) => {
          Ke(ee, Me, fe, Be[Ee], Pe.size, !1)
        })), this.buildMesh(ee.cells, Ne, Pe.alpha, ((ee, Me, fe, Ee) => {
          Ke(ee, Me, fe, Be[Ee], Pe.size, !0)
        }))];
        return Pe.crossed && Qe.push(this.buildMesh(ee.cells, Me, .9, ((ee, Me, Be) => {
          (0, fe.h)(ee, Me, Be, Pe.size + .01, .12)
        }))), {
          group: ee,
          meshes: Qe
        }
      }
      buildMesh(ee, Me, Pe, Be) {
        const fe = [ee[0], ee[1], ee[2]],
          Ee = [],
          Ne = [];
        for (let Qe = 0; Qe < ee.length; Qe += 3) Be(Ee, Ne, [ee[Qe] - fe[0] + .5, ee[Qe + 1] - fe[1] + .5, ee[Qe + 2] - fe[2] + .5], Qe / 3);
        return this.api.createGameMesh({
          positions: Ee,
          indices: Ne
        }, {
          rgb: [Me[0], Me[1], Me[2]],
          alpha: Pe
        }, fe)
      }
    }

    function Ke(ee, Me, Pe, Be, Ee, Ne) {
      for (let Qe = 0; Qe < Be.length; Qe += 6) {
        const Fe = [0, 0, 0],
          ge = [0, 0, 0];
        for (let ee = 0; ee < 3; ee++) Fe[ee] = Pe[ee] + ((Be[Qe + ee] + Be[Qe + ee + 3]) / 2 - .5) * Ee, ge[ee] = (Be[Qe + ee + 3] - Be[Qe + ee]) * Ee;
        (0, fe.e)(ee, Me, Fe, ge, Ne)
      }
    }

    function ke(ee, Me, Pe) {
      return ee.rgb[0] === Me[0] && ee.rgb[1] === Me[1] && ee.rgb[2] === Me[2] && ee.look === Pe
    }

    function ie(ee, Me) {
      if (ee.cells.length !== Me.cells.length) return !1;
      for (let Pe = 0; Pe < ee.cells.length; Pe++)
        if (ee.cells[Pe] !== Me.cells[Pe]) return !1;
      return ee.boxes.every(((ee, Pe) => ee === Me.boxes[Pe]))
    }
  },
  42214: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => kB
    });
    const Be = [0, 90, 180, 270],
      fe = "plotsblueprint";
    var Ee = Pe(59),
      Ne = Pe(3547),
      Qe = Pe(24),
      Fe = Pe(1697),
      ge = Pe(2329),
      Ue = Pe(1355),
      Ke = Pe(1251),
      ke = Pe.n(Ke),
      ie = Pe(1901),
      de = Pe(42217),
      me = Pe(39134),
      Oe = Pe(1585),
      Re = Pe(2261),
      ue = Pe(2317),
      Ze = Pe(4860),
      Se = Pe(2034);

    function re() {}
    const Ie = (0, Ee.createContext)({
      hint: null,
      journalRef: re,
      placementCardRef: re,
      buildRef: re
    });
    var De = Pe(26);
    const be = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ve = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      ne = ["small", "medium", "large"].flatMap((ee => be.flat().filter((Me => ve[Me].tier === ee))));

    function Ae(ee) {
      return ve[ee]
    }
    const ae = new Map(be.flatMap((ee => ee.slice(1).map(((Me, Pe) => [Me, ee[Pe]])))));

    function oe(ee) {
      var Me;
      return null !== (Me = ae.get(ee)) && void 0 !== Me ? Me : null
    }
    const we = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function Je(ee, Me) {
      const Pe = new Set(ee),
        Be = function(ee) {
          const Me = new Set(ee);
          return new Set(ne.filter((ee => {
            const Pe = oe(ee);
            return null === Pe || Me.has(Pe)
          })))
        }(Pe);
      return ne.map((ee => {
        const fe = ee === Me;
        if (Pe.has(ee)) return {
          id: ee,
          active: fe,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Ee = we[ee],
          Ne = void 0 === Ee || Ee.firstBuild && Pe.size > 0 ? null : Ee.key;
        return Be.has(ee) ? {
          id: ee,
          active: fe,
          note: Ne,
          state: "open",
          unlockedBy: null
        } : {
          id: ee,
          active: fe,
          note: Ne,
          state: "locked",
          unlockedBy: oe(ee)
        }
      }))
    }
    const Xe = "plotsJournalChanged";
    class le {
      constructor(ee, Me) {
        this.api = ee, this.placement = Me, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.BK(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ee => {
          this.placement.start(ee), (0, Ne.n)()
        }, this.putAway = () => {
          this.api.sendCommand(`${fe} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      ZK(ee) {
        let [, Me, Pe] = ee;
        this.pages = Je(Me, Pe), De.i.cU(Xe, this.pages, !0)
      }
      openFromServer(ee) {
        let [, Me] = ee;
        this.openRequested = Me, this.IK()
      }
      IK() {
        const ee = this.openRequested;
        null === ee || Qe.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, ie.s)() || (0, Se.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ee, (0, Ne.I)()))
      }
      BK(ee) {
        this.reported.has(ee) || (this.reported.add(ee), this.api.sendCommand(`${fe} report ${ee}`))
      }
    }
    var Ge = Pe(1456);
    const Ve = "KeyJ";

    function ye(ee) {
      let {
        journal: Me
      } = ee;
      const Pe = (0, Fe.i)(Xe, Me.getPages()),
        {
          isTouchScreen: Be
        } = (0, Qe.o)(["isTouchScreen"]),
        {
          t: fe
        } = (0, Ue.A)(),
        ge = (0, Ee.useContext)(Ie),
        Ke = null !== Pe;
      return (0, Ee.useEffect)((() => Ke ? (0, de.d)(Ve) : void 0), [Ke]), (0, Ze.e)((ee => Ke && ee.code === Ve && !ee.repeat && !(0, Se.isTypingInInput)()), (ee => {
        (0, ie.T)(ee, !0, Ne.I)
      })), null === Pe ? null : (0, Ge.jsx)(me.i, {
        placement: "topRight",
        children: (0, Ge.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Ge.jsxs)("button", {
            ref: ge.journalRef,
            type: "button",
            className: ke()("PlotsJournalButton SmallTextBold", {
              Touch: Be
            }),
            onClick: Ne.I,
            children: [(0, Ge.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Ge.jsx)(Re.d, {
                itemName: "Book",
                amount: 0
              })
            }), fe("plotsGame:journalButton"), !Be && (0, Ge.jsx)(ue.e, {
              className: "PlotsJournalButtonKey",
              keyCode: Ve
            }), "openJournal" === ge.hint && (0, Ge.jsx)(Oe.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Le = Pe(10699);
    const Ce = [0, 90, 180, 270],
      We = /^(meta\|rot\d)\|([lrud]+)$/,
      Ye = "nesw",
      Te = /^meta\|([nesw]*)\|?(Stacked)?$/,
      xe = function(ee) {
        const Me = new WeakMap;
        return (Pe, Be) => {
          let fe = Me.get(Pe);
          return void 0 === fe && (fe = ee(Pe, Be), Me.set(Pe, fe)), fe
        }
      }((ee => new He(ee)));
    class He {
      constructor(ee) {
        this.blockMetadata = ee, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Me = new Set(Object.keys(ee).map((Me => ee[Me].id)));
        Me.add(0), this.maxBlockId = Math.max(...Me)
      }
      static
      for (ee) {
        return xe(ee)
      }
      getBlockIdMapping(ee, Me) {
        const Pe = this.getBlockIdMappingKey(ee, Me);
        let Be = this.blockIdMappings.get(Pe);
        return void 0 === Be && Ce.includes(ee) && (Be = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ee, Me), this.blockIdMappings.set(Pe, Be)), Be
      }
      turnBlockId(ee, Me, Pe) {
        return this.mapBlockId(this.blockMetadata[ee], Me, this.getRotationMapping(Me, Pe), Pe)
      }
      getBlockIdMappingKey(ee, Me) {
        return `r${ee}|m${Number(Me)}`
      }
      createBlockIdMapping(ee, Me, Pe, Be) {
        const fe = new Uint16Array(Me + 1),
          Ee = this.getRotationMapping(Pe, Be);
        for (const Ne in ee) {
          const Me = ee[Ne];
          fe[Me.id] = this.mapBlockId(Me, Pe, Ee, Be)
        }
        return fe
      }
      getRotationMapping(ee, Me) {
        const Pe = Math.round(ee / 90),
          Be = new Uint8Array(4);
        for (let fe = 0; fe < 4; fe++) Be[fe] = (4 + fe - Pe) % 4;
        if (Me) {
          let ee = Be[0];
          Be[0] = Be[1], Be[1] = ee, ee = Be[2], Be[2] = Be[3], Be[3] = ee
        }
        return Be
      }
      mapBlockId(ee, Me, Pe, Be) {
        var fe;
        const {
          blockMetadata: Ee
        } = this, Ne = Math.round(Me / 90), {
          id: Qe,
          meta: Fe
        } = ee, {
          rot: ge,
          rootName: Ue,
          metaStr: Ke
        } = Fe;
        let ke;
        const [, ie, de] = null !== (fe = Te.exec(Ke)) && void 0 !== fe ? fe : [];
        if (void 0 !== ie) {
          var me, Oe;
          ke = null !== (me = null === (Oe = Ee[`${Ue}|meta|${[Ye.split("").filter(((ee,Me)=>ie.split("").some((ee=>{const Pe=Ye.indexOf(ee);return((Be?3-Pe:Pe)+Ne)%4===Me})))).join(""),de].filter(Boolean).join("|")}`]) || void 0 === Oe ? void 0 : Oe.id) && void 0 !== me ? me : Qe
        } else if (null === ge) ke = Qe;
        else {
          var Re, ue;
          const ee = Pe[ge - 1] + 1;
          let Me = Ke.replace(`rot${ge}`, `rot${ee}`);
          Be && Fe.stairsCorner && (Me = Me.replace(/(Left|Right)$/, (ee => "Left" === ee ? "Right" : "Left"))), Be && "Chest" === Ue && (Me = Me.replace(/\|(left|right)$/, ((ee, Me) => "left" === Me ? "|right" : "|left")));
          const fe = We.exec(Me);
          if (Be && null !== fe) {
            const ee = "lrud".split("").filter((ee => fe[2].includes("l" === ee ? "r" : "r" === ee ? "l" : ee)));
            Me = `${fe[1]}|${ee.join("")}`
          }
          const Ne = `${Ue}|${Me}`;
          if (ke = null !== (Re = null === (ue = Ee[Ne]) || void 0 === ue ? void 0 : ue.id) && void 0 !== Re ? Re : null, null === ke) {
            const ee = Ee[Ue];
            ke = ee.rootMetaDesc === Ne ? ee.id : Qe
          }
        }
        return ke
      }
    }

    function qe(ee, Me, Pe) {
      let {
        xRotationMappedOrigin: Be,
        shouldSwapXZ: fe
      } = Pe;
      const Ee = fe ? Me : ee;
      return null === Be ? Ee : Be - Ee
    }

    function ze(ee, Me, Pe) {
      let {
        zRotationMappedOrigin: Be,
        shouldSwapXZ: fe
      } = Pe;
      const Ee = fe ? ee : Me;
      return null === Be ? Ee : Be - Ee
    }
    const pe = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      ce = new Map;

    function je(ee, Me) {
      const Pe = `${ee}|${Me}`;
      let Be = ce.get(Pe);
      if (void 0 === Be) {
        const {
          size: fe,
          palette: Ee,
          layers: Ne
        } = pe[ee], Qe = 90 === Me || 270 === Me, [Fe, ge] = Qe ? [fe[2], fe[0]] : [fe[0], fe[2]], Ue = function(ee, Me, Pe) {
          let Be = null,
            fe = null,
            Ee = !1;
          switch (ee) {
            case 0:
              break;
            case 90:
              Be = Me - 1, Ee = !0;
              break;
            case 180:
              Be = Me - 1, fe = Pe - 1;
              break;
            case 270:
              fe = Pe - 1, Ee = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ee}`)
          }
          return {
            xRotationMappedOrigin: Be,
            zRotationMappedOrigin: fe,
            shouldSwapXZ: Ee
          }
        }(Me, Fe, ge), Ke = He.for(Le.h), ke = Ee.map((ee => (0, Le.f)(Ke.turnBlockId((0, Le.j)(ee), Me, !1)))), ie = [];
        Ne.forEach(((ee, Me) => {
          ee.split(" ").forEach(((ee, Pe) => {
            for (let Be = 0; Be < ee.length; Be++)
              if ("." !== ee[Be]) {
                const fe = [qe(Be, Pe, Ue), Me, ze(Be, Pe, Ue)];
                ie.push({
                  offset: fe,
                  block: ke[ee.charCodeAt(Be) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Be = {
          size: [Fe, fe[1], ge],
          cells: ie
        }, ce.set(Pe, Be)
      }
      return Be
    }
    const se = "plotsBuildProgressChanged",
      he = new Map;

    function te(ee, Me, Pe) {
      let Be = 0,
        fe = 0;
      return function(ee) {
        let Me = he.get(ee);
        if (void 0 === Me) {
          const Be = [];
          for (const {
              offset: Me
            }
            of je(ee, 0).cells) {
            var Pe;
            Be[Me[1]] = (null !== (Pe = Be[Me[1]]) && void 0 !== Pe ? Pe : 0) + 1
          }
          Me = Be, he.set(ee, Me)
        }
        return Me
      }(ee).forEach(((ee, Pe) => {
        Be += ee, Pe > Me && (fe += ee)
      })), {
        id: ee,
        filled: Be - fe - Pe,
        total: Be
      }
    }
    class eM {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ee) {
        this.shown = ee, this.topOpen = 0, null === ee && this.cU(null)
      }
      update(ee, Me, Pe) {
        const Be = this.shown;
        null !== Be && (ee >= Me && (this.topOpen = Pe), this.cU(te(Be.id, Me - Be.y, ee >= Me ? Pe : this.topOpen + Pe)))
      }
      cU(ee) {
        const Me = this.progress;
        (null === ee || void 0 === ee ? void 0 : ee.id) === (null === Me || void 0 === Me ? void 0 : Me.id) && (null === ee || void 0 === ee ? void 0 : ee.filled) === (null === Me || void 0 === Me ? void 0 : Me.filled) && (null === ee || void 0 === ee ? void 0 : ee.total) === (null === Me || void 0 === Me ? void 0 : Me.total) || (this.progress = ee, De.i.cU(se, ee, !0))
      }
    }
    const MM = "plotsPlotChanged",
      PM = "plotsGuideChanged",
      BM = "plotsGuideDone";
    class fM {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ee) {
        this.plot = ee, De.i.cU(MM, ee, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ee) {
        this.guide = ee, De.i.cU(PM, ee, !0)
      }
      receiveGuideDone() {
        De.i.cU(BM, void 0, !0)
      }
    }
    var EM = Pe(1442),
      NM = Pe(41129),
      QM = Pe(39368),
      FM = Pe(1727);

    function gM(ee) {
      let {
        onSkip: Me,
        className: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)();
      return (0, Ge.jsx)("button", {
        type: "button",
        className: ke()("PlotsGuideSkipButton", Pe),
        ...(0, FM.d)(Me, "pointerup"),
        children: Be("tutorial:skip")
      })
    }

    function UM(ee) {
      let {
        target: Me,
        placement: Pe,
        spotlight: Be = null,
        children: fe
      } = ee;
      const {
        t: Ne
      } = (0, Ue.A)(), Qe = (0, Ee.useRef)(Me);
      return Qe.current = Me, (0, EM.y)("popup", Qe, null === Be ? null : Be.onSkip, null !== Be, null, "controller:menusSkipTutorial"), (0, Ge.jsxs)(QM.d, {
        target: Me,
        placement: Pe,
        className: ke()("PlotsGuideBubble", {
          Passive: null === Be
        }),
        spotlight: null !== Be,
        spotlightMargin: 30,
        children: [(0, Ge.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Ge.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: NM,
            alt: "",
            draggable: !1
          }), (0, Ge.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Ne("plotsGame:maverickName")
          }), null !== Be && (0, Ge.jsx)(gM, {
            onSkip: Be.onSkip
          })]
        }), (0, Ge.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: fe
        })]
      })
    }

    function KM(ee) {
      let {
        className: Me,
        icon: Pe,
        title: Be,
        children: fe
      } = ee;
      return (0, Ge.jsxs)("div", {
        className: ke()("PlotsCard", Me),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Ge.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Ge.jsx)(Oe.c, {
            name: Pe
          })
        }), (0, Ge.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Ge.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Be
          }), fe]
        })]
      })
    }

    function kM(ee) {
      let {
        progress: Me,
        goal: Pe
      } = ee;
      const Be = Math.min(Me, Pe);
      return (0, Ge.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Ge.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Pe,
          "aria-valuenow": Be,
          children: (0, Ge.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Be/Pe})`
            }
          })
        }), (0, Ge.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Be, "/", Pe]
        })]
      })
    }

    function iM(ee) {
      let {
        progress: Me,
        guide: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ue.A)(), {
        isTouchScreen: fe
      } = (0, Qe.o)(["isTouchScreen"]), Ee = Me.filled < 5;
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(Ee || Me.total - Me.filled <= 5) && (0, Ge.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Ge.jsx)("div", {
            ref: Pe.bindHand,
            className: "PlotsGuideHand",
            children: (0, Ge.jsx)(Oe.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Ge.jsx)(me.i, {
          placement: "bottom",
          children: (0, Ge.jsxs)(KM, {
            icon: "hammer",
            title: Be(Ae(Me.id).displayName.translationKey),
            children: [Ee && (0, Ge.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: fe ? Be("plotsGame:guideBuildTouch") : dM(Be)
            }), (0, Ge.jsx)(kM, {
              progress: Me.filled,
              goal: Me.total
            })]
          })
        })]
      })
    }

    function dM(ee) {
      const Me = ge.s["alt-fire"][0];
      return "Mouse3" === Me ? ee("plotsGame:guideBuildRightClick") : ee("plotsGame:guideBuildKeys", {
        key: (0, ge.m)(Me)
      })
    }

    function mM() {
      return (0, Ge.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Ge.jsx)(Oe.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var OM = Pe(1465),
      RM = Pe(3817),
      uM = Pe(40961),
      ZM = Pe(40699),
      SM = Pe(39400),
      rM = Pe(10737),
      IM = Pe(10761),
      DM = Pe(349),
      bM = Pe(40292);
    const vM = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      nM = [...SM.b.blockRemoveActionRoots, ...ZM.d, ...rM.i, "Board", "Code Block", "Custom Lobby Block"],
      AM = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let aM = null;

    function oM() {
      return aM ??= function() {
        const ee = wM(),
          Me = Math.max(...ee.map((ee => Le.h[ee].id))) + 1,
          Pe = new Int32Array(Me),
          Be = new Int32Array(Me),
          fe = new Uint8Array(Me).fill(1),
          Ee = new Uint8Array(Me),
          Ne = new Uint8Array(Me),
          Qe = new Array(Me).fill("Air"),
          Fe = new Map,
          ge = ee => {
            let Me = Fe.get(ee);
            return void 0 === Me && (Me = Fe.size + 1, Fe.set(ee, Me)), Me
          },
          Ue = new Set(nM);
        for (const ke of ee) {
          var Ke;
          const {
            id: ee,
            meta: Me,
            altActionable: Fe,
            canBePlacedOver: ie
          } = Le.h[ke];
          Pe[ee] = ge(JM(ke));
          const de = Me.stairsCorner;
          if (null === de) Be[ee] = Pe[ee];
          else {
            const Pe = de.endsWith("Right");
            Be[ee] = ge(`${Me.rootName}|rot${Pe?Me.rot%4+1:Me.rot}|${Me.halfblockPlacement}|${de.replace("Right","Left")}`)
          }
          fe[ee] = ie ? 1 : 0, Ee[ee] = Fe || null !== Me.open || ke in bM.b || Ue.has(Me.rootName) || void 0 !== (0, ZM.f)(Me.rootName) ? 1 : 0;
          const {
            rootName: me
          } = Me;
          Ne[ee] = null !== Me.open || ZM.d.includes(me) || me.includes("Bookshelf") || me.includes("Mailbox") ? 1 : 0, Qe[ee] = null !== (Ke = (0, uM.g)(ee)) && void 0 !== Ke ? Ke : me
        }
        return {
          kinds: Pe,
          shapes: Be,
          empty: fe,
          inUse: Ee,
          ownAltActionMessage: Ne,
          placingItems: Qe
        }
      }(), aM
    }

    function wM() {
      return Object.keys(Le.h).filter((ee => Le.h[ee].name === ee))
    }

    function JM(ee) {
      var Me;
      const Pe = Le.h[ee],
        {
          rootName: Be,
          rot: fe
        } = Pe.meta,
        [, ...Ee] = (null !== (Me = Pe.rootMetaDesc) && void 0 !== Me ? Me : ee).split("|"),
        Ne = Ee.filter((ee => !("meta" === ee || AM.test(ee) || (0, IM.z)(Pe) && /^[nesw]+$/.test(ee) || rM.i.includes(Be) && /^[lrud]+$/.test(ee) || DM.A.includes(Be) && /^(left|right)$/.test(ee))));
      return [Be, ...Ne].map((ee => "fenceGate" === Pe.model && ee === `rot${fe}` ? "rot" + ((fe - 1) % 2 + 1) : ee)).join("|")
    }

    function XM(ee, Me) {
      const {
        kinds: Pe,
        shapes: Be
      } = oM();
      return Pe[ee] === Pe[Me] || Be[ee] === Be[Me]
    }

    function lM(ee) {
      return 1 === oM().empty[ee]
    }

    function GM(ee) {
      return oM().placingItems[ee]
    }

    function VM(ee) {
      return vM.get(Le.h[ee].meta.rootName)
    }
    var yM = Pe(42209),
      LM = Pe(219);
    class CM {
      constructor(ee) {
        this.api = ee, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ee) {
        const Me = LM.e.UK;
        this.chunks = [];
        for (let Pe = 0; Pe < ee.length; Pe += 3) {
          const Be = Math.floor(ee[Pe] / Me),
            fe = Math.floor(ee[Pe + 1] / Me),
            Ee = Math.floor(ee[Pe + 2] / Me);
          this.watches(Be, fe, Ee) || this.chunks.push(Be, fe, Ee)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ee = performance.now();
        if (ee - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ee;
        let Me = !1;
        for (let Pe = 0; Pe < this.chunks.length; Pe += 3) {
          const ee = this.api.getChunkVersion(this.chunks[Pe], this.chunks[Pe + 1], this.chunks[Pe + 2]);
          this.versions[Pe / 3] !== ee && (this.versions[Pe / 3] = ee, Me = !0)
        }
        return Me
      }
      watches(ee, Me, Pe) {
        for (let Be = 0; Be < this.chunks.length; Be += 3)
          if (this.chunks[Be] === ee && this.chunks[Be + 1] === Me && this.chunks[Be + 2] === Pe) return !0;
        return !1
      }
    }
    var WM = Pe(42206);

    function YM(ee, Me, Pe, Be, fe) {
      if (!ee.isBlockInLoadedChunk(Me, Be - 6, Pe) || !ee.isBlockInLoadedChunk(Me, Be + 6 + fe, Pe) || !ee.canModifyBlockAt(Me, Be, Pe)) return NaN;
      let Ee = Be - 1;
      if (0 !== ee.getBlockId(Me, Ee, Pe)) {
        for (; Ee < Be + 6 && 0 !== ee.getBlockId(Me, Ee + 1, Pe);) Ee++;
        return Ee
      }
      for (; Ee > Be - 6;)
        if (Ee--, 0 !== ee.getBlockId(Me, Ee, Pe)) return Ee;
      return NaN
    }

    function TM(ee, Me, Pe, Be, fe) {
      let Ee = 0;
      for (let Ne = Be + 1; Ne <= Be + fe; Ne++) 0 !== ee.getBlockId(Me, Ne, Pe) && Ee++;
      return Ee
    }

    function xM(ee) {
      const Me = new Map;
      for (const Ne of ee) {
        var Pe;
        if (Number.isNaN(Ne)) return null;
        Me.set(Ne, (null !== (Pe = Me.get(Ne)) && void 0 !== Pe ? Pe : 0) + 1)
      }
      let Be = NaN,
        fe = 0;
      for (const [Ne, Qe] of Me)(Qe > fe || Qe === fe && Ne < Be) && (Be = Ne, fe = Qe);
      let Ee = 0;
      for (const Ne of ee) Ee += Math.abs(Ne - Be);
      return Ee
    }

    function HM(ee, Me, Pe, Be) {
      const {
        eye: fe,
        forward: Ee,
        tanHalfFovX: Ne,
        tanHalfFovY: Qe
      } = ee, [Fe, ge] = function(ee) {
        let [Me, Pe, Be] = ee;
        const fe = Math.hypot(Me, Be),
          [Ee, Ne] = [Be / fe, -Me / fe];
        return [
          [Ee, 0, Ne],
          [Pe * Ne, Be * Ee - Me * Ne, -Pe * Ee]
        ]
      }(Ee), [Ue, Ke] = [Me * Ne, Pe * Qe], ke = Ee[0] + Ue * Fe[0] + Ke * ge[0], ie = Ee[1] + Ke * ge[1], de = Ee[2] + Ue * Fe[2] + Ke * ge[2], me = (Be - fe[1]) / ie;
      return me > 0 && me < 1 / 0 ? [fe[0] + me * ke, fe[2] + me * de] : null
    }
    const qM = "plotsBlueprintPlacementChanged",
      zM = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class pM {
      constructor(ee, Me) {
        this.api = ee, this.localPlayerId = Me, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ee => {
          var Me, Pe, Be, Ee;
          const Ne = null !== (Me = null === (Pe = this.placing) || void 0 === Pe ? void 0 : Pe.rotation) && void 0 !== Me ? Me : 0,
            {
              size: Qe
            } = je(ee, Ne),
            Fe = this.api.pI(this.localPlayerId),
            [ge, Ue] = null !== (Be = null !== (Ee = function(ee, Me, Pe, Be) {
              const [fe, Ee, Ne] = Me, [Qe, Fe, ge] = [Math.floor(Pe[0]), Math.floor(Pe[1]), Math.floor(Pe[2])], Ue = 6 + Math.max(fe, Ne) / 2, [Ke, ke] = [Math.ceil(Ue + fe / 2), Math.ceil(Ue + Ne / 2)], [ie, de] = [Qe - Ke, ge - ke], [me, Oe] = [2 * Ke + 1, 2 * ke + 1], Re = new Float64Array(me * Oe), ue = new Uint16Array(me * Oe);
              for (let De = 0; De < me; De++)
                for (let Me = 0; Me < Oe; Me++) {
                  const Pe = YM(ee, ie + De, de + Me, Fe, Ee);
                  Re[De * Oe + Me] = Pe, Number.isNaN(Pe) || (ue[De * Oe + Me] = TM(ee, ie + De, de + Me, Pe, Ee))
                }
              const Ze = Math.hypot(Be[0], Be[2]),
                Se = [];
              let re = null,
                Ie = 1 / 0;
              for (let De = 0; De + fe <= me; De++)
                for (let ee = 0; ee + Ne <= Oe; ee++) {
                  const [Me, Ee] = [ie + De, de + ee], [Fe, Ke] = [Me + fe / 2 - Pe[0], Ee + Ne / 2 - Pe[2]], ke = Math.hypot(Fe, Ke);
                  if (ke > Ue || Qe >= Me - 2 && Qe < Me + fe + 2 && ge >= Ee - 2 && ge < Ee + Ne + 2) continue;
                  Se.length = 0;
                  let me = 0;
                  for (let Pe = 0; Pe < fe; Pe++)
                    for (let Me = 0; Me < Ne; Me++) Se.push(Re[(De + Pe) * Oe + ee + Me]), me += ue[(De + Pe) * Oe + ee + Me];
                  const be = xM(Se);
                  if (null === be) continue;
                  const ve = ke + 3 * (be + me) + (1 - (0 === Ze ? 1 : (Fe * Be[0] + Ke * Be[2]) / (ke * Ze))) / 2 * 6;
                  ve < Ie && (Ie = ve, re = [Me, Ee])
                }
              return re
            }(this.api, Qe, Fe, this.camera.forward)) && void 0 !== Ee ? Ee : this.cornerOnTarget(Qe)) && void 0 !== Be ? Be : [Math.floor(Fe[0]) + 2, Math.floor(Fe[2])];
          this.placing = {
            id: ee,
            rotation: Ne,
            corner: [ge, this.playerLevel(), Ue],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${fe} preview`)
        }, this.rotate = () => {
          const {
            id: ee,
            rotation: Me,
            corner: Pe
          } = this.placing, fe = Be[(Be.indexOf(Me) + 1) % Be.length], [Ee, , Ne] = je(ee, Me).size, [Qe, , Fe] = je(ee, fe).size;
          this.moveTo(Pe[0] + Math.floor(Ee / 2) - Math.floor(Qe / 2), Pe[2] + Math.floor(Ne / 2) - Math.floor(Fe / 2), fe)
        }, this.hoverAt = (ee, Me) => {
          this.placing.hover = [ee, Me], this.moveCentreTo(this.camera, ee, Me)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ee, Me) => {
          const Pe = this.placing,
            {
              eye: Be,
              forward: fe,
              tanHalfFovX: Ee,
              tanHalfFovY: Ne
            } = this.camera,
            Qe = {
              eye: [Be[0], Be[1], Be[2]],
              forward: [fe[0], fe[1], fe[2]],
              tanHalfFovX: Ee,
              tanHalfFovY: Ne
            },
            Fe = Pe.corner[1],
            ge = HM(Qe, ee, Me, Fe);
          Pe.hover = null, Pe.drag = ge && {
            view: Qe,
            ground: ge,
            corner: [Pe.corner[0], Pe.corner[2]],
            level: Fe
          }
        }, this.dragTo = (ee, Me) => {
          const Pe = this.placing.drag,
            Be = Pe && HM(Pe.view, ee, Me, Pe.level);
          null !== Pe && null !== Be && this.moveTo(Pe.corner[0] + Math.round(Be[0] - Pe.ground[0]), Pe.corner[1] + Math.round(Be[1] - Pe.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ee = this.view;
          ee.waiting || (ee.blocked ? this.cU({
            ...ee,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ee = this.placing,
            {
              id: Me,
              rotation: Pe,
              corner: Be
            } = ee;
          this.api.sendCommand(`${fe} place ${Me} ${Be.join(" ")} ${Pe}`), ee.sent = {
            atMs: performance.now(),
            corner: [...Be],
            rotation: Pe,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${fe} preview off`))
        }, this.chunkWatch = new CM(ee), this.meshes = new WM.n(ee)
      }
      getView() {
        return this.view
      }
      IK() {
        const ee = this.placing;
        null !== ee && (null !== ee.sent && !ee.sent.timedOut && performance.now() - ee.sent.atMs > 3e3 ? (ee.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ee) || this.chunkWatch.changed() || this.view.settled !== cM(ee, this.view.blocked)) && this.update())
      }
      afterRender(ee) {
        ! function(ee, Me) {
          for (let Pe = 0; Pe < 3; Pe++) Me.eye[Pe] = ee.cameraPosition[Pe], Me.forward[Pe] = ee.cameraDirection[Pe];
          Me.tanHalfFovX = ee.tanHalfFovX, Me.tanHalfFovY = ee.tanHalfFovY
        }(ee, this.camera);
        const Me = this.placing;
        null !== Me && null !== Me.hover && this.moveCentreTo(this.camera, Me.hover[0], Me.hover[1])
      }
      ZK(ee) {
        const Me = this.placing;
        if (null === Me || null === Me.sent || "active" !== ee[0]) return;
        const {
          sent: Pe
        } = Me, [, Be, fe, Ee, Ne, Qe, Fe] = ee;
        fe && Be === Me.id && Fe === Pe.rotation && Ee === Pe.corner[0] && Ne === Pe.corner[1] && Qe === Pe.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ee) {
        let [Me, , Pe] = ee;
        const Be = this.api.getTargetedBlock();
        if (null === Be) return null;
        const [fe, , Ee] = Be.position;
        return [fe - Math.floor(Me / 2), Ee - Math.floor(Pe / 2)]
      }
      playerLevel() {
        var ee;
        const [Me, Pe, Be] = this.api.pI(this.localPlayerId);
        if (null !== (ee = this.api.getLocalPlayerMovement()) && void 0 !== ee && ee.onGround) return Math.ceil(Pe - .01);
        const [fe, Ee, Ne] = [Math.floor(Me), Math.floor(Pe), Math.floor(Be)];
        for (let Qe = Ee; Qe >= Ee - 2; Qe--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(fe, Qe, Ne))) return Qe + 1;
        return Ee
      }
      followPlayerLevel(ee) {
        if (jM(ee)) return !1;
        const Me = this.playerLevel();
        return Me !== ee.corner[1] && (ee.corner[1] = Me, !0)
      }
      moveCentreTo(ee, Me, Pe) {
        const Be = this.placing,
          fe = HM(ee, Me, Pe, Be.corner[1]);
        if (null !== fe) {
          const [ee, , Me] = je(Be.id, Be.rotation).size;
          this.moveTo(Math.round(fe[0] - ee / 2), Math.round(fe[1] - Me / 2))
        }
      }
      moveTo(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Be = this.placing;
        if (jM(Be)) return;
        const [fe, Ee, Ne] = Be.corner;
        if (this.centreOnPlot(fe, Ne) && !this.centreOnPlot(ee, Me, Pe))
          if (this.centreOnPlot(ee, Ne, Pe)) Me = Ne;
          else {
            if (!this.centreOnPlot(fe, Me, Pe)) return;
            ee = fe
          } ee === fe && Me === Ne && Pe === Be.rotation || (Be.rotation = Pe, Be.corner = [ee, Ee, Me], Be.moved = !0, Be.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Be,
          corner: fe
        } = this.placing, [Ee, , Ne] = je(Be, Pe).size;
        return this.api.canModifyBlockAt(ee + Math.floor(Ee / 2), fe[1], Me + Math.floor(Ne / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.cU(null)
      }
      update() {
        const {
          id: ee,
          rotation: Me,
          corner: Pe,
          refusals: Be
        } = this.placing, fe = new WM.l, Ee = [];
        let Ne = !1,
          Qe = 0;
        for (const {
            offset: Ke,
            block: ke
          }
          of je(ee, Me).cells) {
          const [ee, Me, Be] = [Pe[0] + Ke[0], Pe[1] + Ke[1], Pe[2] + Ke[2]];
          Ee.push(ee, Me, Be);
          const Fe = !this.api.canModifyBlockAt(ee, Me, Be),
            ge = this.api.getBlockId(ee, Me, Be),
            Ue = !lM(ge) && !XM(this.api.blockNameToBlockId(ke), ge);
          Ne ||= Fe, Qe += Ue ? 1 : 0, Fe || Ue ? fe.add(ee, Me, Be, WM.e, WM.b) : fe.add(ee, Me, Be, VM(ke), zM, (0, yM.g)(ke))
        }
        this.chunkWatch.watch(Ee), this.meshes.show(fe.toArray());
        const Fe = this.view,
          ge = jM(this.placing),
          Ue = cM(this.placing, Ne);
        (null === Fe || void 0 === Fe ? void 0 : Fe.id) === ee && Fe.blocked === Ne && Fe.toClear === Qe && Fe.waiting === ge && Fe.refusals === Be && Fe.settled === Ue || this.cU({
          id: ee,
          blocked: Ne,
          toClear: Qe,
          waiting: ge,
          refusals: Be,
          settled: Ue
        })
      }
      cU(ee) {
        this.view = ee, De.i.cU(qM, ee, !0)
      }
    }

    function cM(ee, Me) {
      let {
        moved: Pe,
        stillSinceMs: Be
      } = ee;
      return !Me && performance.now() - Be >= (Pe ? 1500 : 6e3)
    }

    function jM(ee) {
      let {
        sent: Me
      } = ee;
      return null !== Me && !Me.timedOut
    }
    var sM = Pe(5533);
    class hM {
      constructor(ee) {
        this.placement = ee, this.press = null
      }
      down(ee) {
        if (null !== this.press) return !1;
        const {
          id: Me,
          mouse: Pe,
          x: Be,
          y: fe,
          atMs: Ee
        } = ee;
        return this.press = {
          id: Me,
          mouse: Pe,
          x: Be,
          y: fe,
          atMs: Ee,
          moved: !1
        }, Pe || this.placement.beginDrag(ee.ndcX, ee.ndcY), !0
      }
      move(ee) {
        const Me = this.press;
        null !== Me && Me.id === ee.id && (Me.moved ||= Math.hypot(ee.x - Me.x, ee.y - Me.y) > 8), ee.mouse ? this.placement.hoverAt(ee.ndcX, ee.ndcY) : (null === Me || void 0 === Me ? void 0 : Me.id) === ee.id && this.placement.dragTo(ee.ndcX, ee.ndcY)
      }
      up(ee) {
        const Me = this.press;
        (null === Me || void 0 === Me ? void 0 : Me.id) === ee.id && (this.move(ee), this.end(), !Me.moved && (Me.mouse || ee.atMs - Me.atMs <= 250) && this.placement.tap())
      }
      cancel(ee) {
        var Me;
        (null === (Me = this.press) || void 0 === Me ? void 0 : Me.id) === ee && this.end()
      }
      leave(ee) {
        let {
          id: Me,
          mouse: Pe
        } = ee;
        Pe && this.placement.endHover(), this.cancel(Me)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const tM = "PlotsPlacementLayer";

    function eP(ee) {
      let {
        placement: Me
      } = ee;
      return null === (0, Fe.i)(qM, Me.getView()) ? null : (0, Ge.jsx)(MP, {
        placement: Me
      })
    }

    function MP(ee) {
      let {
        placement: Me
      } = ee;
      (0, sM.b)(!0, !0, tM);
      const Pe = (0, Ee.useMemo)((() => new hM(Me)), [Me]);
      return (0, Ge.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ee => {
          "mouse" === ee.pointerType && 0 !== ee.button || !Pe.down(PP(ee)) || ee.currentTarget.setPointerCapture(ee.pointerId)
        },
        onPointerMove: ee => {
          Pe.move(PP(ee))
        },
        onPointerUp: ee => {
          Pe.up(PP(ee))
        },
        onPointerCancel: ee => {
          Pe.cancel(ee.pointerId)
        },
        onLostPointerCapture: ee => {
          Pe.cancel(ee.pointerId)
        },
        onPointerLeave: ee => {
          Pe.leave(PP(ee))
        },
        "aria-hidden": !0
      })
    }

    function PP(ee) {
      const {
        left: Me,
        top: Pe,
        width: Be,
        height: fe
      } = ee.currentTarget.getBoundingClientRect();
      return {
        id: ee.pointerId,
        mouse: "mouse" === ee.pointerType,
        x: ee.clientX,
        y: ee.clientY,
        ndcX: (ee.clientX - Me) / Be * 2 - 1,
        ndcY: 1 - (ee.clientY - Pe) / fe * 2,
        atMs: ee.timeStamp
      }
    }

    function BP() {
      return (0, OM.s)().some((ee => ee !== OM.d && ee !== tM))
    }
    const fP = 2500;

    function EP(ee) {
      let {
        hud: Me,
        guide: Pe,
        tracker: Be,
        placement: fe,
        children: Ne
      } = ee;
      const {
        t: Ke
      } = (0, Ue.A)(), {
        isTouchScreen: ke
      } = (0, Qe.o)(["isTouchScreen"]), ie = (0, Fe.i)(PM, Me.getGuide()), de = (0, Fe.i)(MM, Me.getPlot()), me = (0, Fe.i)(se, Be.get()), Oe = function(ee) {
        const {
          openInGameMenuName: Me,
          openEverythingMenuName: Pe,
          loadingOverlayVisible: Be
        } = (0, Qe.o)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), fe = (0, RM.e)(), [Ne, ge] = (0, Ee.useState)(BP);
        (0, Ee.useEffect)((() => {
          const ee = () => {
            ge(BP())
          };
          ee();
          const Me = (0, OM.o)(ee),
            Pe = (0, OM.k)(ee);
          return () => {
            Me(), Pe()
          }
        }), []);
        const Ue = (0, Fe.i)(qM, ee.getView()),
          Ke = "clientGame" === Me;
        return {
          hudHidden: fe || Be,
          journalOpen: Ke,
          covered: Ne || null !== Pe || null !== Me && !Ke,
          placing: null === Ue ? null : Ue.settled ? "placeBuild" : "placeSpot"
        }
      }(fe), Re = function(ee, Me, Pe) {
        return "none" === ee[0] || Pe.hudHidden || Pe.journalOpen || Pe.covered ? null : null !== Pe.placing ? Pe.placing : null !== Me ? "build" : "choose" === ee[1] ? "openJournal" : null
      }(ie, null === me ? null : me.id, Oe), ue = function() {
        const [ee, Me] = (0, Ee.useState)(null), [Pe, Be] = (0, Ee.useState)(!1);
        return (0, Fe.h)(BM, (() => {
          Me(performance.now())
        })), (0, Ee.useEffect)((() => {
          if (null === ee) return;
          const Me = window.setTimeout((() => {
              Be(!0)
            }), fP),
            Pe = window.setTimeout((() => {
              Be(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Me), window.clearTimeout(Pe)
          }
        }), [ee]), Pe
      }() && !Oe.hudHidden && !Oe.covered && !Oe.journalOpen && null === Oe.placing, [Ze, Se] = (0, Ee.useState)(!1);
      (0, Ee.useEffect)((() => {
        Oe.journalOpen && Se(!0)
      }), [Oe.journalOpen]);
      const [re, De] = (0, Ee.useState)(null), [be, ve] = (0, Ee.useState)(null), [ne, Ae] = (0, Ee.useState)(null), ae = (0, Ee.useMemo)((() => ({
        hint: Re,
        journalRef: De,
        placementCardRef: ve,
        buildRef: Ae
      })), [Re]), oe = "plot" === de[0] && "own" === de[5], we = ke && !Ze && oe ? {
        onSkip: Pe.skip
      } : null;
      return (0, Ge.jsxs)(Ie.Provider, {
        value: ae,
        children: [Ne, "openJournal" === Re && null !== re && (0, Ge.jsx)(UM, {
          target: re,
          placement: "left",
          spotlight: we,
          children: ke ? Ke("plotsGame:guideOpenJournal") : Ke("plotsGame:guideOpenJournalKeys", {
            key: (0, ge.m)(Ve)
          })
        }), "placeSpot" === Re && null !== be && (0, Ge.jsxs)(Ge.Fragment, {
          children: [ke && (0, Ge.jsx)(mM, {}), (0, Ge.jsx)(UM, {
            target: be,
            placement: "top",
            children: Ke(ke ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Re && null !== ne && null !== be && (0, Ge.jsx)(UM, {
          target: ke ? ne : be,
          placement: "top",
          children: Ke(ke ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Re && null !== me && (0, Ge.jsx)(iM, {
          progress: me,
          guide: Pe
        }), ue && null !== re && (0, Ge.jsx)(UM, {
          target: re,
          placement: "left",
          children: Ke("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var NP = Pe(41046),
      QP = Pe(41053);
    class FP {
      constructor(ee, Me, Pe) {
        this.api = ee, this.localPlayerId = Me, this.nextCell = Pe, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = ee => {
          this.hand = ee
        }
      }
      afterRender(ee) {
        const Me = this.hand;
        if (null === Me) return;
        const Pe = this.nextCell.get();
        if (null === Pe) return void(0, NP.g)(Me, !0);
        const Be = (0, QP.d)(Me, ee, this.api.getPositionView(this.localPlayerId), Pe, 1, 40);
        null !== Be && (0, NP.c)(Me, Math.round(100 * Be.x) / 100, Math.round(100 * Be.y) / 100)
      }
    }
    var gP = Pe(1702),
      UP = Pe(5522),
      KP = Pe(861);
    const kP = {
        farm_hut: Pe.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Pe.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Pe.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Pe.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Pe.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Pe.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Pe.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Pe.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Pe.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Pe.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Pe.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Pe.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      iP = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      dP = ["market_stand", "rusticHome_tent", "farm_hut"].map((ee => ({
        id: ee,
        blocks: je(ee, 0).cells.length
      }))).sort(((ee, Me) => ee.blocks - Me.blocks)).map(((ee, Me) => ({
        ...ee,
        effortKey: iP[Me]
      })));

    function mP(ee) {
      let {
        onBuild: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ue.A)();
      return (0, Ge.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Ge.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Ge.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Pe("plotsGame:guidePickTitle")
          }), (0, Ge.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Ge.jsx)("img", {
              src: NM,
              alt: "",
              draggable: !1
            }), Pe("plotsGame:guidePickNote")]
          }), (0, Ge.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: dP.map((ee => {
              let {
                id: Be,
                blocks: fe,
                effortKey: Ee
              } = ee;
              return (0, Ge.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Ge.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Me(Be)
                  },
                  children: (0, Ge.jsx)("img", {
                    src: kP[Be],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Ge.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Ge.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Ge.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Pe(Ae(Be).displayName.translationKey)
                    }), (0, Ge.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Pe(Ee)
                    }), (0, Ge.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Pe("plotsGame:journalBlocks", {
                        blocks: String(fe)
                      })
                    })]
                  }), (0, Ge.jsx)(gP.o, {
                    onClick: () => {
                      Me(Be)
                    },
                    children: Pe("plotsGame:placementBuild")
                  })]
                })]
              }, Be)
            }))
          })]
        })
      })
    }

    function OP(ee) {
      let {
        direction: Me,
        disabled: Pe,
        onTurn: Be
      } = ee;
      const {
        t: fe
      } = (0, Ue.A)();
      return (0, Ge.jsx)("div", {
        className: ke()("PlotsJournalArrow", Me),
        children: (0, Ge.jsx)(gP.h, {
          disabled: Pe,
          ariaLabel: fe("Forward" === Me ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Be(Me)
          },
          children: (0, Ge.jsx)(Oe.c, {
            name: "angle-up"
          })
        })
      })
    }
    const RP = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function uP(ee) {
      let {
        page: Me,
        building: Pe,
        onBuild: Be,
        onPutAway: fe
      } = ee;
      const {
        t: Ee
      } = (0, Ue.A)(), {
        displayName: Ne,
        tier: Qe
      } = Ae(Me.id), Fe = je(Me.id, 0).cells.length, ge = "locked" === Me.state, Ke = Pe ? gP.h : gP.o;
      return (0, Ge.jsxs)("article", {
        className: ke()("PlotsJournalPage", {
          Locked: ge
        }),
        children: [(0, Ge.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Ee(Ne.translationKey)
        }), (0, Ge.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Ee(RP[Qe]), " \xb7 ", Ee("plotsGame:journalBlocks", {
            blocks: String(Fe)
          })]
        }), (0, Ge.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [ne.map((ee => (0, Ge.jsx)("img", {
            className: ke()({
              Shown: ee === Me.id
            }),
            src: kP[ee],
            alt: "",
            draggable: !1
          }, ee))), "completed" === Me.state && (0, Ge.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Ee("plotsGame:journalBuilt")
          }), ge && (0, Ge.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Ge.jsx)(Oe.c, {
              name: "lock"
            })
          })]
        }), null !== Me.note && (0, Ge.jsx)("p", {
          className: "PlotsJournalNote",
          children: Ee(Me.note)
        }), (0, Ge.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Me.state && (0, Ge.jsx)("p", {
            className: "PlotsJournalHint",
            children: Ee("plotsGame:journalLocked", {
              name: Ee(Ae(Me.unlockedBy).displayName.translationKey)
            })
          }), Me.active && (0, Ge.jsxs)(Ge.Fragment, {
            children: [(0, Ge.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Ee("plotsGame:journalBuilding")
            }), (0, Ge.jsx)(gP.k, {
              onClick: fe,
              children: Ee("plotsGame:journalPutAway")
            })]
          }), !ge && !Me.active && (0, Ge.jsx)(Ke, {
            onClick: () => {
              Be(Me.id)
            },
            children: Ee("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function ZP(ee) {
      let {
        className: Me,
        page: Pe,
        hidden: Be,
        building: fe,
        journal: Ee
      } = ee;
      return (0, Ge.jsxs)("div", {
        ref: ee => {
          null !== ee && (ee.inert = Be)
        },
        className: ke()("PlotsJournalSide", Me),
        children: [void 0 !== Pe && (0, Ge.jsx)(uP, {
          page: Pe,
          building: fe,
          onBuild: Ee.build,
          onPutAway: Ee.putAway
        }), void 0 === Pe && (0, Ge.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var SP = Pe(2239);

    function rP(ee) {
      return Math.cos((0, SP.l)(ee))
    }

    function IP(ee) {
      return (0, SP.F)(Math.acos(DM.b.clamp(ee, -1, 1)))
    }

    function DP(ee, Me, Pe, Be, fe) {
      const Ee = Math.abs(Me - ee),
        Ne = (0, SP.F)(fe / (Pe * Math.abs(Math.sin((0, SP.l)(ee))))),
        Qe = 450 * Math.min(1, Ee / Be),
        Fe = Ne > 0 ? 3 * Ee / Ne : 1 / 0;
      return Math.round(Math.max(120, Math.min(Qe, Fe)))
    }
    class bP {
      constructor() {
        this.samples = []
      }
      add(ee, Me) {
        for (this.samples.push({
            x: ee,
            at: Me
          }); Me - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ee = this.samples[0],
          Me = this.samples[this.samples.length - 1];
        return Me.at > ee.at ? (Me.x - ee.x) / (Me.at - ee.at) : 0
      }
    }
    var vP = Pe(4545);

    function nP(ee) {
      return IP(new DOMMatrixReadOnly(getComputedStyle(ee).transform).m11)
    }

    function AP(ee, Me) {
      ee.style.transform = `rotateY(${-Me}deg)`, ee.classList.add("Turning")
    }

    function aP(ee, Me, Pe) {
      const [Be, fe] = (0, Ee.useState)(Pe), Ne = (0, Ee.useRef)(null), Qe = (0, Ee.useRef)(null), Fe = (0, Ee.useRef)({
        Forward: null,
        Back: null
      }), ge = Me ? 2 : 1, Ue = Me ? 180 : 90, Ke = Be - Be % ge, ke = Ke > 0, ie = Ke + ge < ee, de = (0, Ee.useCallback)((() => {
        const ee = Qe.current;
        return null === ee ? Ke : (Qe.current = null, ee.animation.cancel(), (Me = Fe.current[ee.direction]).style.transform = "", Me.classList.remove("Turning"), null === ee.next ? Ke : (fe(ee.next), ee.next));
        var Me
      }), [Ke]), me = (0, Ee.useCallback)(((ee, Me, Pe, Be) => {
        const fe = Fe.current[ee],
          Ee = nP(fe),
          Ne = Me === ("Forward" === ee) ? Ue : 0;
        AP(fe, Ne);
        const Ke = fe.animate([{
          transform: `rotateY(${-Ee}deg)`
        }, {
          transform: `rotateY(${-Ne}deg)`
        }], {
          duration: (0, vP.d)() ? 0 : DP(Ee, Ne, fe.offsetWidth, Ue, Ne > Ee ? -Pe : Pe),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Qe.current = {
          direction: ee,
          animation: Ke,
          next: Me ? Be + ("Forward" === ee ? ge : -ge) : null
        }, Ke.onfinish = () => {
          var ee;
          (null === (ee = Qe.current) || void 0 === ee ? void 0 : ee.animation) === Ke && de()
        }
      }), [ge, Ue, de]), Oe = (0, Ee.useCallback)((Me => {
        if (null !== Ne.current) return;
        const Pe = de();
        ("Forward" === Me ? Pe + ge < ee : Pe > 0) && me(Me, !0, 0, Pe)
      }), [de, me, ge, ee]);
      (0, Ee.useEffect)((() => () => {
        var ee;
        null === (ee = Qe.current) || void 0 === ee || ee.animation.cancel()
      }), []), (0, Ee.useEffect)((() => {
        const ee = ee => {
          var Me;
          ee.pointerId !== (null === (Me = Ne.current) || void 0 === Me ? void 0 : Me.pointerId) || Ne.current.following || (Ne.current = null)
        };
        return window.addEventListener("pointerup", ee), () => {
          window.removeEventListener("pointerup", ee)
        }
      }), []);
      const Re = (ee, Me, Pe) => {
          const Be = function(ee, Me, Pe, Be) {
            return (ee < 0 ? Pe : Be) ? DM.b.clampAbs(ee, Me) : Math.sign(ee) * Me * (1 - 1 / (.55 * Math.abs(ee) / Me + 1))
          }(ee.base + Pe, ge * ee.width, ie, ke);
          return "Forward" === Me ? Math.min(Be, 0) : Math.max(Be, 0)
        },
        ue = (ee, Me) => {
          const Pe = Ne.current;
          if (Ne.current = null, null === Pe.direction) return;
          Pe.speed.add(ee, Me);
          const Be = Pe.speed.get(),
            fe = Re(Pe, Pe.direction, ee - Pe.x);
          me(Pe.direction, null !== function(ee, Me, Pe, Be, fe) {
            if (Math.abs(Me) >= .3 ? Math.sign(Me) !== Math.sign(ee) : Math.abs(ee) < .5 * Pe) return null;
            const Ee = ee < 0 ? "Forward" : "Back";
            return ("Forward" === Ee ? Be : fe) ? Ee : null
          }(fe, Be, ge * Pe.width, ie, ke), Be, Ke)
        },
        Ze = {
          onPointerDown: ee => {
            var Me;
            if (!ee.isPrimary || 0 !== ee.button || null !== Qe.current && null !== ee.target.closest("button")) return;
            const Pe = new bP;
            Pe.add(ee.clientX, ee.timeStamp);
            const Be = Fe.current.Forward.offsetWidth,
              fe = Qe.current;
            Qe.current = null;
            let Ee = 0;
            if (null !== fe) {
              const Me = Fe.current[fe.direction],
                Pe = nP(Me);
              fe.animation.cancel(), AP(Me, Pe), Ee = function(ee, Me, Pe, Be) {
                return (ee < 0 ? Pe : Be) ? ee : Math.sign(ee) * Me * (1 / (1 - Math.min(Math.abs(ee) / Me, .99)) - 1) / .55
              }(function(ee, Me, Pe, Be) {
                return Pe * (rP(Me) - rP("Forward" === ee ? 0 : Be))
              }(fe.direction, Pe, Be, Ue), ge * Be, ie, ke), ee.currentTarget.setPointerCapture(ee.pointerId)
            }
            Ne.current = {
              pointerId: ee.pointerId,
              x: ee.clientX,
              y: ee.clientY,
              base: Ee,
              width: Be,
              following: null !== fe,
              direction: null !== (Me = null === fe || void 0 === fe ? void 0 : fe.direction) && void 0 !== Me ? Me : null,
              speed: Pe
            }
          },
          onPointerMove: ee => {
            const Me = Ne.current;
            if (null === Me || ee.pointerId !== Me.pointerId) return;
            if (0 === ee.buttons) return void ue(ee.clientX, ee.timeStamp);
            const Pe = ee.clientX - Me.x;
            !Me.following && function(ee, Me) {
              return Math.abs(ee) > 8 && Math.abs(ee) > Math.abs(Me)
            }(Pe, ee.clientY - Me.y) && (Me.following = !0, Me.direction = Pe < 0 ? "Forward" : "Back", ee.currentTarget.setPointerCapture(ee.pointerId)), null !== Me.direction && (Me.speed.add(ee.clientX, ee.timeStamp), AP(Fe.current[Me.direction], function(ee, Me, Pe, Be) {
              const fe = Pe * rP("Forward" === ee ? 0 : Be) + Me;
              return DM.b.clamp(IP(fe / Pe), 0, Be)
            }(Me.direction, Re(Me, Me.direction, Pe), Me.width, Ue)))
          },
          onPointerUp: ee => {
            var Me;
            ee.pointerId === (null === (Me = Ne.current) || void 0 === Me ? void 0 : Me.pointerId) && ue(ee.clientX, ee.timeStamp)
          },
          onPointerCancel: ee => {
            const Me = Ne.current;
            ee.pointerId === (null === Me || void 0 === Me ? void 0 : Me.pointerId) && (Ne.current = null, null !== Me.direction && me(Me.direction, !1, 0, Ke))
          }
        };
      return {
        first: Ke,
        step: ge,
        canGoBack: ke,
        canGoForward: ie,
        turnPage: Oe,
        leaves: Fe,
        pagesHandlers: Ze
      }
    }

    function oP(ee, Me) {
      return ee > Me && ee >= 600
    }

    function wP(ee) {
      let {
        journal: Me,
        hud: Pe,
        guide: Be
      } = ee;
      const {
        t: fe
      } = (0, Ue.A)(), Qe = (0, Fe.i)(Xe, Me.getPages()), ge = (0, Fe.i)(PM, Pe.getGuide()), Ke = Qe.find((ee => ee.active)), ie = (de = ge, me = void 0 === Ke ? null : Ke.id, "active" === de[0] && null === me);
      var de, me;
      const Oe = (0, KP.p)(oP),
        {
          first: Re,
          step: ue,
          canGoBack: re,
          canGoForward: Ie,
          turnPage: De,
          leaves: be,
          pagesHandlers: ve
        } = aP(Qe.length, Oe, (() => function(ee) {
          const Me = ee.findIndex((ee => ee.active));
          return -1 !== Me ? Me : Math.max(0, ee.findIndex((ee => "open" === ee.state)))
        }(Qe)));
      (0, Ee.useEffect)((() => {
        Me.onOpened()
      }), [Me]), (0, Ze.e)((ee => !ie && ("ArrowLeft" === ee.code || "ArrowRight" === ee.code) && !(0, Se.isTypingInInput)()), (ee => {
        ee.stopPropagation(), De("ArrowLeft" === ee.code ? "Back" : "Forward")
      }));
      const ne = void 0 !== Ke,
        Ae = (ee, Pe, Be) => (0, Ge.jsx)(ZP, {
          className: ee,
          page: Pe >= 0 && Pe < Qe.length ? Qe[Pe] : void 0,
          hidden: Be,
          building: ne,
          journal: Me
        });
      return (0, Ge.jsx)(UP.c, {
        close: Ne.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, Ge.jsxs)("section", {
          className: ke()("PlotsJournal", {
            Spread: Oe
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": fe("plotsGame:journalTitle"),
          children: [(0, Ge.jsx)(gP.n, {
            className: "PlotsJournalClose",
            onClick: Ne.r
          }), "active" === ge[0] && (0, Ge.jsx)(gM, {
            className: "PlotsJournalGuideSkip",
            onSkip: Be.skip
          }), ie && (0, Ge.jsx)(mP, {
            onBuild: Me.build
          }), !ie && (0, Ge.jsx)(OP, {
            direction: "Back",
            disabled: !re,
            onTurn: De
          }), (0, Ge.jsx)("div", {
            hidden: ie,
            className: "PlotsJournalBookPages",
            ...ve,
            children: (0, Ge.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Oe && Ae("Left", Re - 2, !0), Ae("Right", Re + 2 * ue - 1, !0), (0, Ge.jsxs)("div", {
                ref: ee => {
                  be.current.Back = ee
                },
                className: "PlotsJournalLeaf Back",
                children: [Ae("Recto", Re - 1, !0), Oe && Ae("Verso", Re, !1)]
              }), (0, Ge.jsxs)("div", {
                ref: ee => {
                  be.current.Forward = ee
                },
                className: "PlotsJournalLeaf Forward",
                children: [Ae("Recto", Re + ue - 1, !1), Oe && Ae("Verso", Re + ue, !0)]
              })]
            })
          }), !ie && (0, Ge.jsx)(OP, {
            direction: "Forward",
            disabled: !Ie,
            onTurn: De
          })]
        })
      })
    }

    function JP(ee, Me, Pe, Be, fe) {
      const Ee = Math.hypot(...Me.dir);
      if (!Number.isFinite(Ee) || 0 === Ee) return -1;
      const {
        from: Ne,
        reach: Qe,
        solid: Fe
      } = Me, ge = [Me.dir[0] / Ee, Me.dir[1] / Ee, Me.dir[2] / Ee], Ue = null === Fe ? Qe : Math.min(Qe, function(ee, Me, Pe) {
        const Be = XP(ee, Me, Pe);
        if (Be !== 1 / 0) return Be;
        return (Pe[0] + .5 - ee[0]) * Me[0] + (Pe[1] + .5 - ee[1]) * Me[1] + (Pe[2] + .5 - ee[2]) * Me[2]
      }(Ne, ge, Fe) + .75);
      let Ke = -1,
        ke = 1 / 0,
        ie = 1 / 0;
      for (let de = 0; de < ee.length; de += 4) {
        const Me = [ee[de], ee[de + 1], ee[de + 2]],
          Ee = fe(de) ? Qe : Ue;
        let Fe = -1,
          me = XP(Ne, ge, Me);
        if (me > Ee) {
          const ee = [Me[0] + .5 - Ne[0], Me[1] + .5 - Ne[1], Me[2] + .5 - Ne[2]];
          if (me = ee[0] * ge[0] + ee[1] * ge[1] + ee[2] * ge[2], me <= 0 || me > Ee) continue;
          if (Fe = Math.hypot(ee[0] - me * ge[0], ee[1] - me * ge[1], ee[2] - me * ge[2]), Fe > .7 || !Be(de)) continue
        }(Fe < ke || Fe === ke && me < ie) && Pe(de) && (Ke = de, ke = Fe, ie = me)
      }
      return Ke
    }

    function XP(ee, Me, Pe) {
      let Be = 0,
        fe = 1 / 0;
      for (let Ee = 0; Ee < 3; Ee++) {
        const Ne = Pe[Ee] - ee[Ee];
        if (0 === Me[Ee]) {
          if (Ne > 0 || Ne + 1 < 0) return 1 / 0;
          continue
        }
        const Qe = Ne / Me[Ee],
          Fe = (Ne + 1) / Me[Ee];
        Be = Math.max(Be, Math.min(Qe, Fe)), fe = Math.min(fe, Math.max(Qe, Fe))
      }
      return Be <= fe ? Be : 1 / 0
    }
    var lP = Pe(39381),
      GP = Pe(40575),
      VP = Pe(41082);
    const yP = [1, 1, 1];
    class LP {
      constructor(ee) {
        this.api = ee, this.meshes = null, this.shown = null
      }
      show(ee) {
        if (!(0, lP.e)(ee, this.shown))
          if (this.shown = null === ee ? null : [ee[0], ee[1], ee[2]], null !== this.meshes)
            for (const Me of this.meshes) this.api.setGameMesh(Me, null === ee ? {
              visible: !1
            } : {
              anchor: ee,
              visible: !0
            });
          else if (null !== ee) {
          const Me = [GP.g, GP.g, GP.g, 0, 0, 0];
          this.meshes = [this.build([Me], GP.h, ee), this.build((0, GP.e)(), GP.l, ee)]
        }
      }
      dispose() {
        for (const Me of null !== (ee = this.meshes) && void 0 !== ee ? ee : []) {
          var ee;
          this.api.disposeGameMesh(Me)
        }
        this.meshes = null, this.shown = null
      }
      build(ee, Me, Pe) {
        const Be = [],
          fe = [];
        for (const [Ee, Ne, Qe, Fe, ge, Ue] of ee)(0, VP.g)(Be, fe, [Fe + .5, ge + .5, Ue + .5], [Ee, Ne, Qe]);
        return this.api.createGameMesh({
          positions: Be,
          indices: fe
        }, {
          rgb: yP,
          alpha: Me,
          onTop: !0
        }, Pe)
      }
    }

    function CP(ee, Me) {
      const Pe = LM.e.gR / 2;
      return ee[0] < Me[0] + Pe && ee[0] + 1 > Me[0] - Pe && ee[1] < Me[1] + LM.e.UR && ee[1] + 1 > Me[1] && ee[2] < Me[2] + Pe && ee[2] + 1 > Me[2] - Pe
    }

    function WP(ee, Me) {
      return ee.getClientOption(Me, "blockReach") + 1
    }
    class YP {
      constructor(ee, Me, Pe) {
        this.api = ee, this.localPlayerId = Me, this.foreseen = Pe, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ee) {
        this.cells = ee
      }
      playerMoved() {
        return TP(this.api.getPositionView(this.localPlayerId)).some(((ee, Me) => ee !== this.playerCells[Me]))
      }
      ki(ee) {
        const Me = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...TP(Me)), this.next = this.pickFrom(null === ee ? [Me[0], Me[1] + 1, Me[2]] : (0, lP.c)(ee), (() => !1)), this.next
      }
      pickFrom(ee, Me) {
        const Pe = this.api.getPositionView(this.localPlayerId),
          Be = [Pe[0], Pe[1] + LM.e.UR * LM.e.playerEyeToHeightRatio, Pe[2]],
          fe = WP(this.api, this.localPlayerId),
          {
            cells: Ee
          } = this,
          Ne = ee => [Ee[ee], Ee[ee + 1], Ee[ee + 2]],
          Qe = function(ee, Me, Pe, Be, fe, Ee) {
            let Ne = -1,
              Qe = -1,
              Fe = 1 / 0;
            for (let ge = 0; ge < ee.length; ge += Me) {
              const Me = (Ee(ge) ? 2 : 0) + (Be(ge) ? 1 : 0);
              if (Me < Qe || fe(ge)) continue;
              const Ue = (ee[ge] + .5 - Pe[0]) ** 2 + (ee[ge + 1] + .5 - Pe[1]) ** 2 + (ee[ge + 2] + .5 - Pe[2]) ** 2;
              (Me > Qe || Ue < Fe) && (Ne = ge, Qe = Me, Fe = Ue)
            }
            return Ne
          }(Ee, 4, ee, (ee => 1 === Ee[ee + 3]), (ee => {
            const Be = Ne(ee);
            return CP(Be, Pe) || this.foreseen.has(Be.join()) || Me(Be)
          }), (ee => function(ee, Me, Pe) {
            return (Me[0] + .5 - ee[0]) ** 2 + (Me[1] + .5 - ee[1]) ** 2 + (Me[2] + .5 - ee[2]) ** 2 <= Pe ** 2
          }(Be, Ne(ee), fe)));
        return -1 === Qe ? null : Ne(Qe)
      }
    }

    function TP(ee) {
      let [Me, Pe, Be] = ee;
      const fe = LM.e.gR / 2;
      return [Math.floor(Me), Math.floor(Pe), Math.floor(Be), Math.floor(Me - fe), Math.floor(Me + fe), Math.floor(Pe + LM.e.UR), Math.floor(Be - fe), Math.floor(Be + fe)]
    }
    class xP {
      constructor(ee, Me, Pe) {
        this.api = ee, this.localPlayerId = Me, this.pickNext = Pe, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ee) {
        const [Me, , Pe] = ee.cameraDirection, Be = Math.hypot(Me, Pe);
        Be > .001 && (this.heading = [Me / Be, Pe / Be])
      }
      tapped(ee, Me, Pe) {
        const Be = WP(this.api, this.localPlayerId),
          {
            origin: fe,
            direction: Ee
          } = this.api.getActionRay(),
          Ne = [...fe],
          Qe = [
            [Ne, [Ne[0] + Ee[0] * Be, Ne[1] + Ee[1] * Be, Ne[2] + Ee[2] * Be]]
          ];
        null !== ee && Qe.push([Ne, (0, lP.c)(ee)]), this.tap = {
          lines: Qe,
          next: Me,
          ms: Pe
        }
      }
      filled(ee, Me) {
        this.tap = null, this.turnFrom(ee, Me), this.retry(Me)
      }
      arrived(ee, Me) {
        const {
          tap: Pe
        } = this;
        if (null === Pe || Me - Pe.ms > 1500) return null;
        const Be = (0, lP.c)(ee);
        return (0, lP.e)(Pe.next, ee) || Pe.lines.some((ee => {
          let [Me, Pe] = ee;
          return function(ee, Me, Pe) {
            const Be = [Pe[0] - Me[0], Pe[1] - Me[1], Pe[2] - Me[2]],
              fe = [ee[0] - Me[0], ee[1] - Me[1], ee[2] - Me[2]],
              Ee = Be[0] ** 2 + Be[1] ** 2 + Be[2] ** 2,
              Ne = 0 === Ee ? 0 : Math.min(1, Math.max(0, (fe[0] * Be[0] + fe[1] * Be[1] + fe[2] * Be[2]) / Ee));
            return Math.hypot(fe[0] - Be[0] * Ne, fe[1] - Be[1] * Ne, fe[2] - Be[2] * Ne)
          }(Be, Me, Pe) <= .9
        })) ? (this.tap = null, this.turnFrom(ee, Me), Pe.ms) : null
      }
      turnFrom(ee, Me) {
        this.pending = {
          from: ee,
          ms: Me,
          turnMs: Math.max(50, Math.min(250, Me - this.lastFillMs))
        }, this.lastFillMs = Me
      }
      retry(ee) {
        const {
          pending: Me
        } = this;
        if (null === Me) return;
        if (ee - Me.ms > 1500) return void(this.pending = null);
        const Pe = this.pickNext((0, lP.c)(Me.from), (ee => (0, lP.e)(ee, Me.from)));
        if (null === Pe) return;
        this.pending = null;
        const {
          turning: Be
        } = this;
        if (null !== Be && ee < Be.endMs && (0, lP.e)(Be.to, Pe)) return;
        const fe = this.api.getActionRay().origin,
          Ee = [Pe[0] + .5 - fe[0], Pe[1] + .5 - fe[1], Pe[2] + .5 - fe[2]],
          Ne = Math.hypot(Ee[0], Ee[2]);
        if (Ne < .3) {
          const ee = Math.max(Ne, .001);
          Ee[0] = this.heading[0] * ee, Ee[2] = this.heading[1] * ee
        }
        this.api.turnCamera(Ee, Me.turnMs), this.turning = {
          to: Pe,
          endMs: ee + Me.turnMs
        }
      }
    }
    class HP {
      constructor(ee, Me, Pe, Be) {
        this.api = ee, this.localPlayerId = Me, this.juice = Pe, this.tracker = Be, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new CM(ee), this.meshes = new WM.n(ee), this.outline = new LP(ee), this.nextCell = new YP(ee, Me, this.foreseen), this.turn = new xP(ee, Me, ((ee, Me) => this.nextCell.pickFrom(ee, Me)))
      }
      ZK(ee) {
        const Me = "active" === ee[0] ? `${ee[1]}|${ee[3]}|${ee[4]}|${ee[5]}|${ee[6]}` : "";
        if ("active" !== ee[0]) "built" === ee[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Pe, Be, fe, Ee] = ee;
          Me !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Pe) : Pe === this.layerY ? this.burstUnlisted(Be) : Pe > this.layerY && this.finishLayer(Pe), this.layerY = Pe, this.layerCells.has(Pe) || this.layerCells.set(Pe, Be.filter(qP)), this.ghostCells = Be, this.palette = fe, this.occupiedCells = Ee
        }
        Me !== this.blueprint && (this.tracker.show("active" === ee[0] && ee[2] ? {
          id: ee[1],
          y: ee[4]
        } : null), this.blueprint = Me, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ee => this.api.blockNameToBlockId(ee))), this.chunkWatch.watch([...this.ghostCells.filter(qP), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ee) {
        this.burstUnlisted([]), ee > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ee)
      }
      IK() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ee = performance.now();
        let Me = !1;
        for (const [Be, fe] of this.foreseen) {
          var Pe;
          if (ee - fe > 1e3) this.foreseen.delete(Be), Me = !0, (null === (Pe = this.lastFilled) || void 0 === Pe ? void 0 : Pe.join()) === Be && (this.lastFilled = this.lastSeenFilled)
        }(Me || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ee) {
        const Me = new Set;
        for (let fe = 0; fe < ee.length; fe += 4) Me.add(`${ee[fe]},${ee[fe+1]},${ee[fe+2]}`);
        const Pe = [],
          {
            ghostCells: Be
          } = this;
        for (let fe = 0; fe < Be.length; fe += 4) {
          const ee = `${Be[fe]},${Be[fe+1]},${Be[fe+2]}`;
          !Me.has(ee) && this.open.delete(ee) && Pe.push(this.filledCell(fe))
        }
        this.burst(Pe)
      }
      refresh() {
        const {
          ghostCells: ee,
          palette: Me,
          occupiedCells: Pe
        } = this, Be = new WM.l, fe = new Set, Ee = [], Ne = [];
        let Qe = 0;
        for (let Fe = 0; Fe < ee.length; Fe += 4) {
          const [Pe, ge, Ue, Ke] = [ee[Fe], ee[Fe + 1], ee[Fe + 2], ee[Fe + 3]], ke = this.api.getBlockId(Pe, ge, Ue), ie = `${Pe},${ge},${Ue}`, de = XM(this.blockIds[Ke], ke);
          !de && lM(ke) ? Be.add(Pe, ge, Ue, VM(Me[Ke]), WM.h, (0, yM.g)(Me[Ke])) : de ? this.open.has(ie) && Ee.push(this.filledCell(Fe)) : Be.add(Pe, ge, Ue, WM.e, WM.b), de || Qe++, !de && this.api.isBlockInLoadedChunk(Pe, ge, Ue) && (fe.add(ie), Ne.push(Pe, ge, Ue, lM(ke) ? 0 : 1))
        }
        this.open = fe, this.nextCell.setCells(Ne), this.tracker.update(this.layerY, this.topLayerY, Qe);
        for (let Fe = 0; Fe < Pe.length; Fe += 3) {
          const [ee, Me, fe] = [Pe[Fe], Pe[Fe + 1], Pe[Fe + 2]];
          lM(this.api.getBlockId(ee, Me, fe)) || Be.add(ee, Me, fe, WM.e, WM.b)
        }
        this.meshes.show(Be.toArray()), this.burst(Ee), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ee) {
        const Me = performance.now(),
          Pe = [];
        for (const [fe, Ee, Ne] of ee) {
          const ee = [fe, Ee, Ne];
          this.lastSeenFilled = ee, this.foreseen.delete(ee.join()) || Pe.push(ee)
        }
        const Be = this.isHolding(Me);
        for (const fe of Pe) {
          if (this.lastFilled = fe, Be && this.pressFilled) {
            this.turn.filled(fe, Me);
            continue
          }
          const ee = this.turn.arrived(fe, Me);
          if (null !== ee) {
            this.pressFilled = Be;
            for (const [Me, Pe] of this.foreseen) Pe <= ee && this.foreseen.delete(Me)
          }
        }
        this.juice.filled(ee)
      }
      showNext() {
        var ee;
        this.outline.show(null !== (ee = this.aimed) && void 0 !== ee ? ee : this.nextCell.ki(this.lastFilled))
      }
      afterRender(ee) {
        var Me;
        this.turn.look(ee);
        const Pe = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Pe ? null : Pe.position), this.outline.show(null !== (Me = this.aimed) && void 0 !== Me ? Me : this.nextCell.get())
      }
      isHolding(ee) {
        return null !== this.altMs && ee - this.altMs <= 500
      }
      attemptAltAction(ee) {
        const Me = performance.now();
        if (this.isHolding(Me) || (this.pressFilled = !1), this.altMs = Me, this.pressFilled) return "preventPlacement";
        const Pe = this.findAimed(ee);
        if (null !== Pe) return this.foreseen.set(Pe.join(), Me), this.lastFilled = Pe, this.aimed = null, this.showNext(), this.turn.filled(Pe, Me), this.pressFilled = !0, "preventPlacement";
        {
          const Pe = this.nextCell.get();
          null !== Pe && this.turn.tapped(ee, Pe, Me)
        }
      }
      holdPressOnEntity() {
        const ee = performance.now();
        this.pressFilled && this.isHolding(ee) && (this.altMs = ee)
      }
      findAimed(ee) {
        return function(ee, Me, Pe, Be, fe, Ee, Ne) {
          const Qe = ee.Pfe(Me),
            Fe = null === Qe || null === ee.blockNameToBlockId(Qe.name, !0) ? null : Qe.name,
            ge = ee.getPositionView(Me),
            {
              origin: Ue,
              direction: Ke
            } = ee.getActionRay(),
            ke = JP(Be, {
              from: Ue,
              dir: Ke,
              reach: WP(ee, Me),
              solid: Pe
            }, (Me => {
              const Pe = [Be[Me], Be[Me + 1], Be[Me + 2]];
              return !XM(fe[Be[Me + 3]], ee.getBlockId(...Pe)) && !Ne.has(Pe.join()) && ee.isBlockInLoadedChunk(...Pe) && !CP(Pe, ge)
            }), (ee => null === Fe || Fe === GM(fe[Be[ee + 3]])), (ee => null !== Ee && Be[ee] === Ee[0] && Be[ee + 1] === Ee[1] && Be[ee + 2] === Ee[2]));
          return -1 === ke ? null : [Be[ke], Be[ke + 1], Be[ke + 2]]
        }(this.api, this.localPlayerId, ee, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ee) {
        const {
          ghostCells: Me
        } = this, [Pe, Be, fe] = VM(this.palette[Me[ee + 3]]);
        return [Me[ee], Me[ee + 1], Me[ee + 2], Pe, Be, fe]
      }
    }

    function qP(ee, Me) {
      return Me % 4 !== 3
    }
    class zP {
      constructor(ee) {
        this.api = ee, this.sent = !1
      }
      IK() {
        this.sent || Qe.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var pP = Pe(3133),
      cP = Pe(41740);

    function jP(ee, Me, Pe) {
      const Be = [255 * ee, 255 * Me, 255 * Pe],
        [fe, Ee, Ne] = Be.map((ee => ee + .4 * (255 - ee)));
      return {
        texture: "square_particle",
        TK: 48,
        minLifeTime: .3 / cP.e,
        maxLifeTime: .55 / cP.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * cP.e * cP.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Be, 1],
          maxColor: [fe, Ee, Ne, 1]
        }, {
          timeFraction: 1,
          minColor: [...Be, 0],
          maxColor: [fe, Ee, Ne, 0]
        }],
        blendMode: pP.g.Standard
      }
    }
    const sP = {
      texture: "glint",
      mipmaps: !1,
      TK: 96,
      minLifeTime: .5 / cP.e,
      maxLifeTime: .9 / cP.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * cP.e * cP.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: pP.g.OneOne
    };
    class hP {
      constructor(ee, Me) {
        this.api = ee, this.localPlayerId = Me, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ee) {
        if (this.api.particlesEnabled())
          for (const [Me, Pe, Be, fe, Ee, Ne] of ee.slice(0, 3)) {
            const ee = `${fe},${Ee},${Ne}`;
            let Qe = this.chips.get(ee);
            void 0 === Qe && (Qe = this.api.createParticles(jP(fe, Ee, Ne), {
              pos: [Me + .5, Pe + .5, Be + .5]
            }), this.chips.set(ee, Qe));
            for (let Me = 0; Me < 8; Me++) this.setPoint(Me, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Qe.emitPoints([Me + .5, Pe + .5, Be + .5], this.points, 8)
          }
      }
      layerDone(ee) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Me = ee.length / 3;
        if (0 === Me || !this.api.particlesEnabled()) return;
        const Pe = Math.min(Me, 48),
          [Be, fe, Ee] = [ee[0] + .5, ee[1] + 1, ee[2] + .5];
        let Ne = 0;
        for (let Qe = 0; Qe < Pe; Qe++) {
          const Fe = 3 * Math.floor(Qe * Me / Pe);
          for (let Me = 0; Me < 2; Me++) this.setPoint(Ne++, ee[Fe] + Math.random() - Be, ee[Fe + 1] + 1 - fe, ee[Fe + 2] + Math.random() - Ee, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(sP, {
          pos: [Be, fe, Ee]
        }), this.sparkles.emitPoints([Be, fe, Ee], this.points, Ne)
      }
      dispose() {
        var ee;
        for (const Me of this.chips.values()) Me.stop();
        this.chips.clear(), null === (ee = this.sparkles) || void 0 === ee || ee.stop(), this.sparkles = null
      }
      setPoint(ee, Me, Pe, Be, fe) {
        const Ee = 4 * ee;
        this.points[Ee] = Me, this.points[Ee + 1] = Pe, this.points[Ee + 2] = Be, this.points[Ee + 3] = fe
      }
    }
    const tP = "SpecialAction1",
      eB = "KeyY",
      MB = "KeyX";

    function PB(ee) {
      let {
        placement: Me
      } = ee;
      const Pe = (0, Fe.i)(qM, Me.getView()),
        {
          t: Be
        } = (0, Ue.A)(),
        {
          isTouchScreen: fe
        } = (0, Qe.o)(["isTouchScreen"]),
        Ne = (0, Ee.useContext)(Ie),
        Ke = null !== Pe,
        de = Ke && !Pe.blocked && !Pe.waiting;
      if ((0, Ze.e)((ee => Ke && !ee.repeat && !(0, Se.isTypingInInput)() && !(0, ie.s)() && !fe), (ee => {
          const Pe = function(ee, Me, Pe) {
            if (ee === MB) return Me.stop;
            if (ee === eB) return Pe ? Me.build : fB;
            return ge.s[tP].includes(ee) ? Me.rotate : null
          }(ee.code, Me, de);
          null !== Pe && (ee.stopPropagation(), Pe())
        })), !Ke) return null;
      let Oe = fe ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Pe.blocked ? Oe = "plotsGame:placementOffPlot" : Pe.toClear > 0 ? Oe = "plotsGame:placementClear" : "placeSpot" !== Ne.hint && "placeBuild" !== Ne.hint || (Oe = null), (0, Ge.jsx)(me.i, {
        placement: "bottom",
        children: (0, Ge.jsxs)("div", {
          ref: Ne.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Ge.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Be(Ae(Pe.id).displayName.translationKey)
          }), null !== Oe && (0, Ge.jsx)("div", {
            className: ke()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Pe.refusals > 0
            }),
            children: Be(Oe)
          }, Pe.refusals), (0, Ge.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Ge.jsxs)(gP.h, {
              onClick: Me.rotate,
              children: [(0, Ge.jsx)(BB, {
                noaAction: tP
              }), Be("plotsGame:placementRotate")]
            }), (0, Ge.jsxs)(gP.K, {
              onClick: Me.stop,
              children: [(0, Ge.jsx)(BB, {
                keyCode: MB
              }), Be("general:cancel")]
            }), (0, Ge.jsx)("span", {
              ref: Ne.buildRef,
              className: ke()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Ne.hint && de && fe
              }),
              children: (0, Ge.jsxs)(gP.o, {
                disabled: !de,
                onClick: Me.build,
                children: [(0, Ge.jsx)(BB, {
                  keyCode: eB
                }), Be("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function BB(ee) {
      return (0, Ge.jsx)(ue.e, {
        className: "PlotsPlacementKey",
        ...ee
      })
    }

    function fB() {}
    var EB = Pe(3448),
      NB = Pe(36302),
      QB = Pe(2306),
      FB = Pe(1426);
    const gB = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function UB(ee) {
      let {
        hud: Me
      } = ee;
      const Pe = (0, Fe.i)(MM, Me.getPlot()),
        [Be, fe] = (0, Ee.useState)(null),
        Ne = (0, NB.n)(Be);
      if ("none" === Pe[0]) return null;
      const [, Qe, ge, Ue, Ke, ie] = Pe;
      return (0, Ge.jsx)("div", {
        className: ke()("PlotsPlotBannerContainer", {
          Below: Ne
        }),
        children: (0, Ge.jsx)(KB, {
          plotX: Qe,
          plotZ: ge,
          ownerName: Ue,
          ownerId: Ke,
          relation: ie,
          plaqueRef: fe
        }, `${Qe},${ge}`)
      })
    }

    function KB(ee) {
      var Me, Pe;
      let {
        plotX: Be,
        plotZ: fe,
        ownerName: Ee,
        ownerId: Ne,
        relation: Qe,
        plaqueRef: Fe
      } = ee;
      const {
        t: ge
      } = (0, Ue.A)(), Ke = (0, QB.h)("hiddenPlayerNames"), ie = (0, QB.h)("players"), de = null === Ne ? null : null !== (Me = null === (Pe = ie.byId[Ne]) || void 0 === Pe ? void 0 : Pe.cosmetics) && void 0 !== Me ? Me : null, me = ge("plotsGame:plotBannerCoords", {
        x: Be,
        z: fe
      }), Re = "own" === Qe || null !== Ee;
      return (0, Ge.jsxs)("div", {
        ref: Fe,
        className: ke()("PlotsPlotBanner", {
          Own: "own" === Qe,
          Shared: "shared" === Qe
        }),
        role: "status",
        children: [(0, Ge.jsxs)("span", {
          className: ke()("PlotsPlotBannerSeal", {
            Face: null !== de
          }),
          children: [null !== de && (0, Ge.jsx)(EB.c, {
            cosmetics: de
          }), null === de && (0, Ge.jsx)(Oe.c, {
            name: gB[Qe]
          })]
        }), (0, Ge.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Ge.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Qe && ge("plotsGame:plotBannerYours"), "own" !== Qe && null !== Ee && ge("plotsGame:plotBannerOwner", {
              name: (0, FB.g)(Ee, Ke)
            }), !Re && me]
          }), Re && (0, Ge.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [me, "shared" === Qe && (0, Ge.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: ge("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const kB = function(ee, Me, Pe, Be) {
      let {
        localPlayerId: fe
      } = Be;
      const Qe = new fM;
      let Fe = null,
        ge = null,
        Ue = null,
        Ke = null,
        ke = null,
        ie = null;
      const de = [];
      return {
        onCreate: ee => {
          Fe = new hP(ee, fe);
          const Me = new eM;
          ge = new HP(ee, fe, Fe, Me), Ue = new pM(ee, fe), Ke = new le(ee, Ue), ke = new FP(ee, fe, ge.nextCell), ie = new zP(ee), de.push((0, Ne.S)((0, Ee.createElement)(EP, {
            hud: Qe,
            guide: ke,
            tracker: Me,
            placement: Ue
          }, (0, Ee.createElement)(UB, {
            hud: Qe
          }), (0, Ee.createElement)(ye, {
            journal: Ke
          }), (0, Ee.createElement)(eP, {
            placement: Ue
          }), (0, Ee.createElement)(PB, {
            placement: Ue
          })), {
            content: (0, Ee.createElement)(wP, {
              journal: Ke,
              hud: Qe,
              guide: ke
            })
          }))
        },
        IK: () => {
          ie.IK(), ge.IK(), Ue.IK(), Ke.IK()
        },
        onPlayerAttemptAltAction: (ee, Me, Pe, Be, fe, Ee) => {
          if (null !== Ee) return void ge.holdPressOnEntity();
          const Ne = void 0 === Me ? null : [Me, Pe, Be];
          return ge.attemptAltAction(Ne)
        },
        onPlayerClickUp: () => {
          ge.endPress()
        },
        onAfterRender: (ee, Me) => {
          Ue.afterRender(Me), ge.afterRender(Me), ke.afterRender(Me)
        },
        onClose: () => {
          for (const ee of de) ee();
          Fe.dispose(), ge.dispose(), Ue.dispose(), Fe = null, ge = null, Ue = null, Ke = null, ke = null, ie = null
        },
        onReceivedMessageFromServer: (ee, Me) => {
          if ("plotsPlot" === ee) Qe.receivePlot(Me);
          else if ("plotsBlueprint" === ee) {
            const ee = Me;
            ge.ZK(ee), Ue.ZK(ee)
          } else "plotsJournal" === ee ? Ke.ZK(Me) : "plotsJournalOpen" === ee ? Ke.openFromServer(Me) : "plotsPreviewEnd" === ee ? Ue.endFromServer() : "plotsGuide" === ee ? Qe.receiveGuide(Me) : "plotsGuideDone" === ee && Qe.receiveGuideDone()
        }
      }
    }
  },
  41053: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe
    });
    var Be = Pe(41046);
    const fe = 5,
      Ee = [0, 0, 0],
      Ne = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Qe(ee, Me, Pe, Qe, Fe, ge) {
      let [Ue, Ke, ke] = Qe;
      const ie = (Ue + .5 - Pe[0]) ** 2 + (Ke - Pe[1]) ** 2 + (ke + .5 - Pe[2]) ** 2;
      let de = null;
      ie <= ge ** 2 && (Ee[0] = Ue + .5, Ee[1] = Ke + Fe, Ee[2] = ke + .5, de = Me.projectWorldPosToViewport(Ee));
      const me = null !== de && de.x > -fe && de.x < 100 + fe && de.y > -fe && de.y < 100 + fe;
      return (0, Be.g)(ee, !me), me ? (Ne.x = de.x, Ne.y = de.y, Ne.distSq = ie, Ne) : null
    }
  },
  41740: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Be,
      i: () => Ee
    });
    const Be = 1 / .6,
      fe = {
        kind: "smokePuff"
      };
    class Ee {
      constructor(ee, Me, Pe) {
        this.style = ee, this.TK = Me, this.half = Pe, this.particles = null, this.lastFrame = -1
      }
      emit(ee, Me, Pe) {
        let Ee = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Pe !== this.lastFrame && (this.lastFrame = Pe, this.particles || (this.particles = ee.createParticles(function(ee, Me) {
          const [
            [Pe, Ee, Ne],
            [Qe, Fe, ge]
          ] = ee.colours;
          return {
            texture: ee.soft ? fe : "square_particle",
            TK: Me,
            minLifeTime: ee.life[0] / Be,
            maxLifeTime: ee.life[1] / Be,
            minEmitPower: ee.power[0] * Be,
            maxEmitPower: ee.power[1] * Be,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * Be * Be, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Pe, Ee, Ne, ee.alpha],
              maxColor: [Qe, Fe, ge, ee.alpha]
            }, {
              timeFraction: 1,
              minColor: [Pe, Ee, Ne, 0],
              maxColor: [Qe, Fe, ge, 0]
            }],
            blendMode: ee.blendMode
          }
        }(this.style, this.TK), {
          pos: Me,
          half: this.half
        })), this.particles.moveTo(Me, this.half), this.particles.emit(Ee), !0)
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null
      }
    }
  },
  42217: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Qe,
      l: () => Fe
    });
    const Be = new Map,
      fe = [];

    function Ee() {
      for (const ee of fe) ee()
    }

    function Ne(ee) {
      var Me;
      return Be.set(ee, (null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : 0) + 1), Ee(), () => {
        const Me = Be.get(ee) - 1;
        0 === Me ? Be.delete(ee) : Be.set(ee, Me), Ee()
      }
    }

    function Qe() {
      return [...Be.keys()]
    }

    function Fe(ee) {
      fe.push(ee)
    }
  },
  39374: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => ve,
      D: () => Ge,
      G: () => Ve,
      J: () => ye,
      M: () => le,
      O: () => Le,
      d: () => Fe,
      h: () => ae,
      j: () => Qe,
      n: () => Xe,
      o: () => ne,
      r: () => Ie,
      t: () => Je,
      x: () => we
    });
    var Be = Pe(36);
    const fe = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Ee = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ne = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Qe = Ee.filter((ee => "docsButton" !== ee)),
      Fe = Ne.filter((ee => "aiHelperButton" !== ee)),
      ge = "codeEditorTutorials",
      Ue = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ke = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ke = null,
      ie = null;
    const de = new Set,
      me = new Set;
    let Oe = null;
    const Re = new Set,
      ue = new Set;

    function Ze() {
      ue.forEach((ee => {
        ee()
      }))
    }

    function Se() {
      if (!ke) {
        const ee = Be.k.getItem(ge);
        ke = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return ke
    }

    function re(ee) {
      const Me = Se();
      Me[ee] || (ke = {
        ...Me,
        [ee]: !0
      }, Be.k.setItem(ge, ke))
    }

    function Ie(ee) {
      return "docsOverview" === ee ? Ee : "aiHelperOverview" === ee ? Ne : ie ? fe[ie] : []
    }

    function De(ee) {
      return ("worldCodeButton" !== ee || !Se().worldCodeIntroShown) && !Re.has(ee)
    }

    function be(ee) {
      var Me;
      return (null === (Me = Oe) || void 0 === Me ? void 0 : Me.name) === ee ? Oe.stepsDone : de
    }

    function ve(ee, Me) {
      if (! function(ee) {
          return Oe ? Oe.name === ee : "welcome" === ee
        }(ee) || !De(Me) || be(ee).has(Me)) return !1;
      if (Oe) return !0;
      const Pe = Ue[Me];
      return Pe ? !Se()[Pe] || me.has(Me) : !Se()[Ke[ee]]
    }

    function ne(ee) {
      var Me;
      return null !== (Me = Ie(ee).find((Me => ve(ee, Me)))) && void 0 !== Me ? Me : null
    }

    function Ae(ee) {
      var Me;
      re(Ke[ee]), (null === (Me = Oe) || void 0 === Me ? void 0 : Me.name) === ee && (Oe = null)
    }

    function ae(ee) {
      const Me = (Oe ? [Oe.name] : ["welcome", "docsOverview"]).find((Me => ne(Me) === ee));
      if (!Me) return;
      be(Me).add(ee);
      const Pe = Ue[ee];
      Pe && (re(Pe), Oe || me.add(ee)), null === ne(Me) && Ae(Me), Ze()
    }

    function oe(ee, Me) {
      const Pe = Ie(ee),
        Be = be(ee);
      for (let fe = Pe.indexOf(Me) - 1; fe >= 0; fe--)
        if (Be.has(Pe[fe]) && De(Pe[fe])) return Pe[fe];
      return null
    }

    function we(ee, Me) {
      return null !== oe(ee, Me)
    }

    function Je(ee, Me) {
      const Pe = oe(ee, Me);
      Pe && (be(ee).delete(Pe), Ze())
    }

    function Xe(ee) {
      Ae(ee), "welcome" === ee && Ie("welcome").forEach((ee => {
        const Me = Ue[ee];
        Me && re(Me)
      })), Ze()
    }

    function le(ee) {
      Oe = {
        name: ee,
        stepsDone: new Set
      }, Ze()
    }

    function Ge() {
      (Oe || 0 !== de.size || 0 !== me.size) && (Oe = null, de.clear(), me.clear(), Ze())
    }

    function Ve(ee, Me) {
      const Pe = Me ? ee : ie === ee ? null : ie;
      Pe !== ie && (ie = Pe, Ze())
    }

    function ye(ee, Me) {
      Re.has(ee) === Me && (Me ? Re.delete(ee) : Re.add(ee), Ze())
    }

    function Le(ee) {
      return ue.add(ee), () => {
        ue.delete(ee)
      }
    }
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
  },
  40971: (ee, Me, Pe) => {
    Pe.d(Me, {
      D: () => Ie,
      G: () => be,
      K: () => re,
      O: () => Se,
      R: () => ke,
      V: () => me,
      Y: () => Re,
      _: () => fe,
      e: () => Ue,
      g: () => Fe,
      k: () => Ze,
      o: () => ge,
      r: () => Qe,
      s: () => Ne,
      v: () => Ee,
      y: () => De,
      z: () => ie
    });
    var Be = Pe(10795);

    function fe(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    const Ee = 2e3,
      Ne = .005,
      Qe = .001,
      Fe = 2,
      ge = "Fluid Tank",
      Ue = "Coolant Mixer",
      Ke = 144;

    function ke(ee) {
      const Me = ee.split("|")[0];
      return (0, Be.k)(Me) ? Me === Be.d ? "cryo" : "water" : null
    }
    const ie = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      de = 63;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Pe = Me ? function(ee, Me, Pe) {
        const Be = ie.findIndex((Be => {
          let [fe, Ee, Ne] = Be;
          return fe === ee && Ee === Me && Ne === Pe
        }));
        return Be < 0 ? 0 : 1 << Be
      }(Me[0], Me[1], Me[2]) : 0;
      return "maker" === ee ? {
        kind: ee,
        faces: Pe
      } : "user" === ee ? {
        kind: ee,
        faces: de & ~Pe
      } : {
        kind: ee,
        faces: de
      }
    }

    function Oe(ee) {
      return "pipe" === ee || "tank" === ee || "maker" === ee
    }

    function Re(ee, Me, Pe) {
      return 0 !== (ee.faces & 1 << Pe) && 0 !== (Me.faces & 1 << (1 ^ Pe)) && (Oe(ee.kind) || Oe(Me.kind))
    }
    const ue = (ee, Me, Pe, Be) => ({
        input: ee,
        inputAmount: Be,
        output: Me,
        outputAmount: Pe
      }),
      Ze = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ue("Uranium Grit", "Uranium Pellet", 1, 12), ue("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [ue("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ke,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Se(ee, Me) {
      return 1e3 * (null !== Me && void 0 !== Me ? Me : 0) / ee.opMs
    }

    function re(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Pe = Se(Ze["Coolant Mixer"], Ke) * Me;
      return ee <= 0 ? 0 : Math.ceil(ee / Pe - 1e-9)
    }
    const Ie = "baf2Water",
      De = "baf2waterclose",
      be = "baf2wateropen"
  },
  42209: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Ke
    });
    var Be = Pe(10699),
      fe = Pe(10729),
      Ee = Pe(10752);
    const Ne = [0, 0, 0, 1, 1, 1],
      Qe = (0, fe.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Fe = (0, fe.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      ge = (0, fe.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Ue = [0, 1, 2, 3].map((ee => (0, fe.e)((0, fe.p)([
        [3, 2, 0, 5, 7, 3]
      ], ee))));

    function Ke(ee) {
      const {
        RO: Me,
        model: Pe,
        blockModel: fe,
        meta: Ke
      } = Be.h[ee];
      return void 0 !== Me ? Me : "CentreCross" === Pe ? Qe : null !== fe && void 0 !== fe && fe.startsWith("torch") ? Ke.halfblockPlacement === Ee.e.side ? Ue[Ke.rot - 1] : Ke.halfblockPlacement === Ee.e.top ? ge : Fe : Ne
    }
  },
  40961: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Xe,
      g: () => le
    });
    var Be = Pe(10699),
      fe = Pe(10737);
    const Ee = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Ne = Pe(10761),
      Qe = Pe(40749),
      Fe = Pe(10752);
    const ge = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Ue(ee) {
      let [Me, Pe] = ee;
      return [-Pe, Me]
    }

    function Ke(ee, Me) {
      return ee[0] === Me[0] && ee[1] === Me[1]
    }

    function ke(ee, Me) {
      return ee[0] * Me[0] + ee[1] * Me[1] === 0
    }
    const ie = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var de = Pe(10793);

    function me(ee, Me, Pe, Be, fe) {
      return Me < de.p || Me >= de.p + de.q || Math.floor(ee / de.t) === Math.floor(Be / de.t) && Math.floor(Pe / de.t) === Math.floor(fe / de.t)
    }
    const Oe = "Splitter",
      Re = "Sorting Gate",
      ue = new Set(de.B),
      Ze = new Set([...de.B, "Belt Loader", "Fast Loader", Re]),
      Se = new Set(de.s),
      re = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Ie(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = Be.h[ee]) || void 0 === Pe ? void 0 : Pe.meta.rootName) && void 0 !== Me ? Me : ""
    }

    function De(ee) {
      return Ie(ee) === de.h && (0, de.P)(Be.h[ee].name)
    }
    var be = Pe(10745),
      ve = Pe(10777);
    const ne = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ae(ee) {
      var Me, Pe;
      const fe = null === (Me = Be.h[ee]) || void 0 === Me ? void 0 : Me.meta;
      return (null === fe || void 0 === fe ? void 0 : fe.rootName) !== ve.m ? null : {
        rot: null !== (Pe = fe.rot) && void 0 !== Pe ? Pe : 1,
        half: (0, ve.d)(fe.rootName, fe.metaStr)
      }
    }

    function ae(ee, Me, Pe, Be) {
      return Ae(ee(Me, Pe, Be))
    }

    function oe(ee, Me, Pe, Be, fe) {
      let {
        rot: Ee,
        half: Ne
      } = fe;
      const [Qe, Fe] = (0, ve.j)(Ee, Ne), ge = ae(ee, Me + Qe, Pe, Be + Fe);
      return null !== ge && ge.rot === Ee && ge.half === ve.o[Ne]
    }
    var we = Pe(40968);
    const Je = [new class {
      constructor() {
        this.reshapeOffsets = ie
      }
      handles(ee) {
        var Me;
        return "Stairs" === (null === (Me = Be.h[ee]) || void 0 === Me ? void 0 : Me.model)
      }
      affects(ee) {
        return this.handles(ee)
      }
      shape(ee, Me, Pe, fe, Ee) {
        const Ne = this.stairsOf(Ee),
          Qe = this.cornerAt(ee, Me, Pe, fe, Ne),
          ge = Ne.half === Fe.e.top ? "top" : "bot";
        return (0, Be.j)(`${Be.h[Ee].meta.rootName}|meta|rot${Ne.rot}|${ge}${null===Qe?"":`|${Qe}`}`)
      }
      stairsOf(ee) {
        const {
          rot: Me,
          halfblockPlacement: Pe
        } = Be.h[ee].meta;
        return {
          rot: Me,
          half: Pe
        }
      }
      stairsAt(ee, Me, Pe, Be) {
        const fe = ee(Me, Pe, Be);
        return this.handles(fe) ? this.stairsOf(fe) : null
      }
      cornerAt(ee, Me, Pe, Be, fe) {
        let {
          rot: Ee,
          half: Ne
        } = fe;
        const Qe = ge[Ee],
          Fe = fe => {
            let [Qe, Fe] = fe;
            const ge = this.stairsAt(ee, Me + Qe, Pe, Be + Fe);
            return null !== ge && ge.rot === Ee && ge.half === Ne
          },
          ie = this.stairsAt(ee, Me + Qe[0], Pe, Be + Qe[1]);
        if (null !== ie && ie.half === Ne) {
          const ee = ge[ie.rot];
          if (ke(Qe, ee) && !Fe([-ee[0], -ee[1]])) return Ke(ee, Ue(Qe)) ? "outerLeft" : "outerRight"
        }
        const de = this.stairsAt(ee, Me - Qe[0], Pe, Be - Qe[1]);
        if (null !== de && de.half === Ne) {
          const ee = ge[de.rot];
          if (ke(Qe, ee) && !Fe(ee)) return Ke(ee, Ue(Qe)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ee, this.rootIds = new Set(fe.i.map((ee => (0, Be.j)(ee))))
      }
      handles(ee) {
        var Me;
        const Pe = null === (Me = Be.h[ee]) || void 0 === Me ? void 0 : Me.meta;
        return void 0 !== Pe && this.rootIds.has(Pe.rootId)
      }
      affects(ee) {
        return this.handles(ee)
      }
      placedBy(ee) {
        return Be.h[ee].meta.rootName === fe.q ? null : fe.q
      }
      shape(ee, Me, Pe, Ee, Ne) {
        const {
          rootId: Qe,
          rootName: Fe,
          rot: ge
        } = Be.h[Ne].meta;
        let Ue = 0;
        return fe.w[ge].forEach(((fe, Ne) => {
          var Fe;
          let [Ke, ke, ie] = fe;
          const de = null === (Fe = Be.h[ee(Me + Ke, Pe + ke, Ee + ie)]) || void 0 === Fe ? void 0 : Fe.meta;
          (null === de || void 0 === de ? void 0 : de.rootId) === Qe && de.rot === ge && (Ue |= 1 << Ne)
        })), (0, Be.j)((0, fe.g)(Fe, ge, Ue))
      }
    }, ...Ne.d.map((ee => new Qe.d(ee))), new class {
      constructor() {
        this.reshapeOffsets = re
      }
      handles(ee) {
        const Me = Ie(ee);
        return ue.has(Me) || Me === de.h
      }
      affects(ee) {
        const Me = Ie(ee);
        return Ze.has(Me) || Se.has(Me) || Me === Oe || Me === de.h || void 0 !== de.e[Me]
      }
      shape(ee, Me, Pe, fe, Ee, Ne) {
        const {
          rootName: Qe,
          rot: Fe
        } = Be.h[Ee].meta;
        return Qe === de.h ? Ne ? Ee : function(ee, Me, Pe, fe, Ee) {
          const [Ne, Qe] = de.f[Ee - 1];
          for (let Fe = 1; Fe <= de.A; Fe++) {
            const [ge, Ue] = [Me - Ne * Fe, fe - Qe * Fe], Ke = ee(ge, Pe, Ue);
            if (Ie(Ke) === de.h && Be.h[Ke].meta.rot === Ee && me(Me, Pe, fe, ge, Ue)) return (0, Be.j)((0, de.Y)(Ee, !De(Ke)))
          }
          return (0, Be.j)((0, de.Y)(Ee, !1))
        }(ee, Me, Pe, fe, Fe) : (0, Be.j)((0, de.F)(Qe, Fe, function(ee, Me, Pe, fe, Ee) {
          const [Ne, Qe] = de.f[Ee - 1], Fe = (Ee, Ne) => function(ee, Me, Pe) {
            var fe;
            const Ee = null === (fe = Be.h[ee]) || void 0 === fe ? void 0 : fe.meta;
            if (!Ee) return !1;
            const Ne = Ee.rootName,
              Qe = Ze.has(Ne) || De(ee);
            if (!Qe && !Se.has(Ne) && Ne !== Oe) return !1;
            const [Fe, ge] = de.f[Ee.rot - 1];
            if (Qe && Fe === -Me && ge === -Pe) return !0;
            if (Se.has(Ne)) return Fe === Me && ge === Pe;
            const Ue = Be.h[ee].name;
            return (Ne === Oe ? (0, de.V)(Ue, Fe, ge) : Ne === Re ? [(0, de.H)(Ue, Fe, ge)] : []).some((ee => {
              let [Be, fe] = ee;
              return Be === -Me && fe === -Pe
            }))
          }(ee(Me + Ee, Pe, fe + Ne), Ee, Ne), ge = ee(Me - Ne, Pe, fe - Qe), Ue = Ie(ge) === Oe && Be.h[ge].meta.rot === Ee, Ke = 1 === de.e[Ie(ee(Me, Pe - 1, fe))] || -1 === de.e[Ie(ee(Me, Pe + 1, fe))];
          if (Ke || Ue || Fe(-Ne, -Qe)) return null;
          const ke = Fe(-Qe, Ne),
            ie = Fe(Qe, -Ne);
          if (ke === ie) return null;
          return ke ? "turnLeft" : "turnRight"
        }(ee, Me, Pe, fe, Fe)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ne, this.rootId = (0, Be.j)(ve.m)
      }
      handles(ee) {
        var Me;
        return (null === (Me = Be.h[ee]) || void 0 === Me ? void 0 : Me.meta.rootId) === this.rootId
      }
      affects(ee) {
        return this.handles(ee)
      }
      shape(ee, Me, Pe, fe, Ee, Ne) {
        const Qe = Ae(Ee);
        return (0, Be.j)((Fe = Qe.rot, null !== (ge = Ne ? this.reshapedHalf(ee, Me, Pe, fe, Qe) : this.placedHalf(ee, Me, Pe, fe, Qe.rot)) ? (0, ve.b)(ve.m, Fe, ge) : 1 === Fe ? ve.m : `${ve.m}|meta|rot${Fe}`));
        var Fe, ge
      }
      placedHalf(ee, Me, Pe, Be, fe) {
        const [Ee, Ne] = be.e[fe];
        for (const [Qe, Fe] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const ge = Me + Fe * Ee,
            Ue = Be + Fe * Ne,
            Ke = ae(ee, ge, Pe, Ue);
          if (null !== Ke && Ke.rot === fe && (null === Ke.half || !oe(ee, ge, Pe, Ue, Ke))) return Qe
        }
        return null
      }
      reshapedHalf(ee, Me, Pe, Be, fe) {
        if (null !== fe.half && oe(ee, Me, Pe, Be, fe)) return fe.half;
        for (const Ee of ["right", "left"]) {
          const [Ne, Qe] = (0, ve.j)(fe.rot, Ee), Fe = ae(ee, Me + Ne, Pe, Be + Qe);
          if (null !== Fe && Fe.rot === fe.rot && Fe.half === ve.o[Ee]) return Ee
        }
        return null
      }
    }, new we.c];

    function Xe(ee, Me, Pe, Be, fe) {
      let Ee = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const Ne of Je)
        if (Ne.handles(fe)) return Ne.shape(ee, Me, Pe, Be, fe, Ee);
      return fe
    }

    function le(ee) {
      for (const Be of Je) {
        var Me, Pe;
        if (Be.handles(ee)) return null !== (Me = null === (Pe = Be.placedBy) || void 0 === Pe ? void 0 : Pe.call(Be, ee)) && void 0 !== Me ? Me : null
      }
      return null
    }
  },
  40968: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ve,
      d: () => Se,
      e: () => Ze
    });
    var Be = Pe(10699),
      fe = Pe(10724),
      Ee = Pe(10795),
      Ne = Pe(40971),
      Qe = Pe(10793);
    const Fe = (0, Ne.V)("pipe"),
      ge = (0, Ne.V)("tank"),
      Ue = (0, Ne.V)("port"),
      Ke = "Reactor Port";

    function ke(ee, Me, Pe) {
      const Be = new Set([Ee.g, Ee.d, Ke, ...Me, ...Pe, ...ee ? [Ne.o] : []]);
      return {
        makers: new Set(Me),
        roots: Be
      }
    }
    const ie = {
        water: ke(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ne.e]),
        cryo: ke(!1, [Ne.e], [])
      },
      de = new Set([...ie.water.roots, ...ie.cryo.roots]),
      me = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Oe = fe.e.map((ee => me[ee])),
      Re = Oe.map((ee => {
        let [Me, Pe, Be] = ee;
        return Ne.z.findIndex((ee => {
          let [fe, Ee, Ne] = ee;
          return fe === Me && Ee === Pe && Ne === Be
        }))
      }));

    function ue(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Pe = Be.h[ee],
        fe = null === Pe || void 0 === Pe ? void 0 : Pe.meta.rootName,
        ke = ie[Me];
      if (!fe || !ke.roots.has(fe)) return null;
      if ((0, Ee.k)(fe)) return (0, Ne.R)(Pe.name) === Me ? Fe : null;
      if (fe === Ne.o) return ge;
      if (fe === Ke) return Pe.name.endsWith("|Water") ? Ue : null;
      const [de, me] = Qe.f[(Pe.meta.rot || 1) - 1];
      return (0, Ne.V)(ke.makers.has(fe) ? "maker" : "user", [-de, 0, -me])
    }

    function Ze(ee, Me, Pe, fe) {
      let Ee = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Qe
      } = ie[Ee];
      return Oe.some(((ge, Ue) => {
        var Ke, ke;
        let [ie, de, me] = ge;
        const Oe = ee(Me + ie, Pe + de, fe + me),
          Ze = ue(Oe, Ee);
        return null !== Ze && Qe.has(null !== (Ke = null === (ke = Be.h[Oe]) || void 0 === ke ? void 0 : ke.meta.rootName) && void 0 !== Ke ? Ke : "") && !(0, Ne.Y)(Fe, Ze, Re[Ue])
      }))
    }

    function Se(ee) {
      const Me = Be.h[ee];
      return Me ? (0, Ne.R)(Me.name) : null
    }
    let re = null;

    function Ie(ee) {
      if (!re) {
        re = new Map;
        for (const ee of ["water", "cryo"])
          for (let Me = 0; Me < 64; Me++)
            for (const Pe of [!1, !0]) re.set((0, Ee.m)(ee, Me, Pe), {
              Si: ee,
              mask: Me,
              full: Pe
            })
      }
      return re.get(ee)
    }
    const De = new Map(Array.from({
      length: Ee.i + 1
    }, ((ee, Me) => [(0, Ee.n)(Me), Me])));

    function be(ee, Me, Pe, fe, Ee, Ne) {
      return Oe.some(((Qe, Fe) => {
        var ge, Ue, Ke;
        let [ke, ie, de] = Qe;
        if (0 === (Ne >> Fe & 1)) return !1;
        const me = null !== (ge = null === (Ue = Be.h[ee(Me + ke, Pe + ie, fe + de)]) || void 0 === Ue ? void 0 : Ue.name) && void 0 !== ge ? ge : "",
          Oe = Ie(me);
        return Oe ? Oe.Si === Ee && Oe.full : (null !== (Ke = function(ee) {
          var Me;
          return null !== (Me = De.get(ee)) && void 0 !== Me ? Me : null
        }(me)) && void 0 !== Ke ? Ke : 0) > 0
      }))
    }
    class ve {
      constructor() {
        this.reshapeOffsets = Oe
      }
      handles(ee) {
        return null !== Se(ee)
      }
      affects(ee) {
        var Me, Pe;
        return de.has(null !== (Me = null === (Pe = Be.h[ee]) || void 0 === Pe ? void 0 : Pe.meta.rootName) && void 0 !== Me ? Me : "")
      }
      placedBy(ee) {
        var Me;
        return (null === (Me = Be.h[ee]) || void 0 === Me ? void 0 : Me.meta.rootName) === Ee.d ? Ee.g : null
      }
      shape(ee, Me, Pe, fe, Qe, ge) {
        var Ue, Ke, ke;
        const ie = null !== (Ue = null === (Ke = Be.h[Qe]) || void 0 === Ke ? void 0 : Ke.name) && void 0 !== Ue ? Ue : "",
          de = ge || ie !== Ee.g ? null !== (ke = (0, Ne.R)(ie)) && void 0 !== ke ? ke : "water" : function(ee, Me, Pe, Be) {
            return Oe.some(((fe, Ee) => {
              let [Qe, ge, Ue] = fe;
              const Ke = ue(ee(Me + Qe, Pe + ge, Be + Ue), "cryo");
              return null !== Ke && "port" !== Ke.kind && (0, Ne.Y)(Fe, Ke, Re[Ee])
            })) ? "cryo" : "water"
          }(ee, Me, Pe, fe),
          me = function(ee, Me, Pe, Be) {
            let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ee = 0;
            return Oe.forEach(((Qe, ge) => {
              let [Ue, Ke, ke] = Qe;
              const ie = ue(ee(Me + Ue, Pe + Ke, Be + ke), fe);
              ie && (0, Ne.Y)(Fe, ie, Re[ge]) && (Ee |= 1 << ge)
            })), Ee
          }(ee, Me, Pe, fe, de),
          Ze = ge ? function(ee) {
            var Me;
            return !0 === (null === (Me = Ie(ee)) || void 0 === Me ? void 0 : Me.full)
          }(ie) : be(ee, Me, Pe, fe, de, me);
        return (0, Be.j)((0, Ee.m)(de, me, Ze))
      }
    }
  },
  39381: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return null === ee || null === Me ? ee === Me : ee[0] === Me[0] && ee[1] === Me[1] && ee[2] === Me[2]
    }

    function fe(ee) {
      return [ee[0] + .5, ee[1] + .5, ee[2] + .5]
    }
    Pe.d(Me, {
      c: () => fe,
      e: () => Be
    })
  },
  40699: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      f: () => Ee
    });
    const Be = ["Chest", "Loot Chest", "Moonstone Chest"],
      fe = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function Ee(ee) {
      return fe.find((Me => Me.exactMatch ? ee === Me.name : ee.includes(Me.name)))
    }
  },
  39405: (ee, Me, Pe) => {
    function Be(ee) {
      return ee.includes("Leaf Bed")
    }

    function fe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Be(ee)
    }

    function Ee(ee) {
      return ee.includes(" Strongbed")
    }

    function Ne(ee) {
      return Be(ee) || fe(ee) || Ee(ee)
    }
    Pe.d(Me, {
      e: () => Ne,
      g: () => Be,
      h: () => Ee,
      i: () => fe
    })
  },
  39400: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge
    });
    var Be = Pe(39405),
      fe = Pe(10699);
    const Ee = [],
      Ne = [],
      Qe = [],
      Fe = [];
    for (const Ue of Object.keys(fe.n))(0, Be.g)(Ue) ? Ee.push(Ue) : (0, Be.i)(Ue) && Ne.push(Ue), (0, Be.h)(Ue) && Qe.push(Ue), (Ue.includes(" Bed Head") || Ue.includes(" Strongbed Head")) && Fe.push(Ue);
    const ge = {
      leafBeds: Ee,
      woolBeds: Ne,
      strongBeds: Qe,
      beds: [...Ee, ...Ne, ...Qe],
      bedHeads: Fe,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41129: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);