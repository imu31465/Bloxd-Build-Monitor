export const id = 28;
export const ids = [28];
export const modules = {
  40440: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => me,
      f: () => Ae,
      h: () => ce,
      i: () => ie,
      j: () => pe,
      l: () => Pe
    });
    var le = je(37090),
      Me = je(3916),
      ae = je(3923),
      Re = je(11034),
      ne = je(1765),
      Ye = je(39934),
      re = je(69),
      oe = je(89),
      Ke = je(1515);

    function ie() {
      var ee;
      return (0, ne.f)(Me.g, (0, Me.D)()), (0, Ke.jsx)(Ke.Fragment, {
        children: null === (ee = (0, Me.D)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        show: je
      } = ee;
      (0, ne.f)(Me.g, (0, Me.D)());
      const Ye = null === (Qe = (0, Me.D)()) || void 0 === Qe ? void 0 : Qe.menu;
      return (0, re.useEffect)((() => {
        var ee;
        je || (null === Ye || void 0 === Ye || null === (ee = Ye.onClose) || void 0 === ee || ee.call(Ye), (0, ae.p)())
      }), [je, Ye]), (0, re.useEffect)((() => je ? (0, Re.f)(ae.y, ae.f) : void 0), [je]), (0, Ke.jsx)(le.e, {
        showing: je,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ye || void 0 === Ye ? void 0 : Ye.content
      })
    }
    const we = new Map;

    function fe(ee) {
      let Qe = we.get(ee);
      return Qe || (Qe = new Ye.d, we.set(ee, Qe)), Qe
    }

    function Ne(ee) {
      let {
        placement: Qe = "bottom"
      } = ee;
      const je = (0, re.useRef)(null);
      return (0, re.useLayoutEffect)((() => fe(Qe).claim(je.current)), [Qe]), (0, Ke.jsx)("div", {
        ref: je,
        id: `clientGameHud-${Qe}`,
        style: {
          display: "contents"
        }
      })
    }

    function Pe(ee) {
      return (0, Ye.h)(fe(ee))
    }

    function me(ee) {
      let {
        children: Qe,
        placement: je = "bottom"
      } = ee;
      const le = Pe(je);
      return le ? (0, oe.createPortal)(Qe, le) : null
    }
    const pe = new Ye.d;

    function ce() {
      const ee = (0, Ye.h)(pe);
      return (0, Ke.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, Ke.jsx)(Ne, {
          placement: "topCentre"
        })
      })
    }
  },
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
  40686: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ge,
      g: () => Se,
      i: () => he,
      j: () => we
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(89),
      ne = je(1657),
      Ye = je(1768),
      re = je(1652),
      oe = je(1504),
      Ke = je(1412),
      ie = je(40695),
      Ae = je(1515);

    function we(ee) {
      const [Qe, je] = (0, ae.useState)((() => (0, ie.q)(ee)));
      return (0, ae.useEffect)((() => (je((0, ie.q)(ee)), (0, ie.P)((() => {
        je((0, ie.q)(ee))
      })))), [ee]), Qe
    }

    function fe(ee, Qe) {
      "function" === typeof ee ? ee(Qe) : ee && (ee.current = Qe)
    }

    function Ne(ee) {
      let {
        tutorial: Qe,
        step: je,
        enabled: le = !0
      } = ee;
      const Me = we(Qe);
      return le && Me === je
    }

    function Pe(ee, Qe) {
      const je = (0, ie.u)(ee),
        le = je.indexOf(Qe);
      return !je.slice(le + 1).some((Qe => (0, ie.D)(ee, Qe)))
    }

    function me(ee, Qe, je, le) {
      let {
        tutorial: Me,
        step: ae,
        waitForClick: Re = !1,
        onPrevious: ne
      } = ee;
      const Ye = Qe && (0, ie.z)(Me, ae),
        re = Qe && !Pe(Me, ae),
        Ke = Re ? le : je;
      let Ae = null;
      Ye ? Ae = () => {
        null === ne || void 0 === ne || ne(), (0, ie.y)(Me, ae)
      } : re && (Ae = () => {
        (0, ie.m)(Me)
      }), (0, oe.u)("popup", null !== Ke && void 0 !== Ke ? Ke : je, Ae, Qe && null !== Ke, null, Ye ? void 0 : "controller:menusSkipTutorial")
    }

    function pe(ee) {
      let {
        tutorial: Qe,
        step: je,
        text: le,
        waitForClick: Me = !1,
        onPrevious: ae
      } = ee;
      const {
        t: Re
      } = (0, Ke.F)(), ne = Pe(Qe, je);
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)("div", {
          className: "TutorialStepText",
          children: le
        }), (0, Ae.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ie.z)(Qe, je) && (0, Ae.jsx)(Ye.m, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ae || void 0 === ae || ae(), (0, ie.y)(Qe, je)
            },
            children: Re("tutorial:back")
          }), !Me && (0, Ae.jsx)(Ye.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ie.h)(je)
            },
            padDefaultFocus: !0,
            children: Re(ne ? "tutorial:done" : "tutorial:next")
          }), !ne && (0, Ae.jsx)(Ye.m, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ie.m)(Qe)
            },
            children: Re("tutorial:skip")
          })]
        })]
      })
    }
    const ce = 6;

    function ve(ee) {
      let {
        rect: Qe,
        margin: je
      } = ee;
      const le = Math.max(0, Qe.top - je),
        Me = Qe.bottom + je,
        ae = Math.max(0, Qe.left - je),
        Re = Qe.right + je;
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: le
          }
        }), (0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: le,
            left: 0,
            width: ae,
            height: Me - le
          }
        }), (0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: le,
            left: Re,
            right: 0,
            height: Me - le
          }
        })]
      })
    }

    function Se(ee) {
      let {
        target: Qe,
        placement: je,
        boxRef: le,
        className: Ye,
        spotlight: oe = !0,
        spotlightMargin: Ke = ce,
        children: ie
      } = ee;
      const {
        getArrowProps: we,
        getTooltipProps: fe,
        setTooltipRef: Ne,
        setTriggerRef: Pe,
        update: me
      } = (0, ne.c)({
        placement: je,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ke]
      });
      (0, ae.useLayoutEffect)((() => {
        Pe(Qe)
      }), [Qe, Pe]);
      const pe = function(ee, Qe) {
        const [je, le] = (0, ae.useState)(null);
        return (0, ae.useEffect)((() => {
          if (!Qe || !ee) return void le(null);
          let je = 0,
            Me = null;
          const ae = () => {
            const Qe = ee.getBoundingClientRect();
            Me && Qe.left === Me.left && Qe.top === Me.top && Qe.width === Me.width && Qe.height === Me.height || (Me = Qe, le(Qe)), je = requestAnimationFrame(ae)
          };
          return ae(), () => {
            cancelAnimationFrame(je)
          }
        }), [ee, Qe]), je
      }(Qe, oe);
      (0, ae.useEffect)((() => {
        null === me || void 0 === me || me()
      }), [pe, me]), (0, ae.useEffect)((() => {
        if (oe || !Qe || !me) return;
        const ee = new ResizeObserver((() => {
          me()
        }));
        return ee.observe(Qe), Qe.parentElement && ee.observe(Qe.parentElement), () => {
          ee.disconnect()
        }
      }), [Qe, oe, me]), (0, ae.useEffect)((() => {
        oe && (null === Qe || void 0 === Qe || Qe.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Qe, oe]);
      const Se = (0, ae.useCallback)((ee => {
        Ne(ee), le && (le.current = ee)
      }), [Ne, le]);
      return (0, Re.createPortal)((0, Ae.jsxs)(Ae.Fragment, {
        children: [pe && (0, Ae.jsx)(ve, {
          rect: pe,
          margin: Ke
        }), (0, Ae.jsxs)("div", {
          ref: Se,
          ...fe({
            className: Me()("tooltip-container SmallTextLight TutorialStep", Ye)
          }),
          children: [ie, (0, Ae.jsx)("div", {
            ...we({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, re.m)())
    }
    const he = (0, ae.forwardRef)((function(ee, Qe) {
      let {
        placement: je = "right",
        children: le,
        ...Me
      } = ee;
      const Re = Ne(Me),
        ne = (0, ae.useRef)(null),
        Ye = (0, ae.useRef)(null);
      me(Me, Re, ne, Ye);
      const [re, oe] = (0, ae.useState)(null), Ke = le.ref, ie = (0, ae.useCallback)((ee => {
        Ye.current = ee, oe(ee), fe(Qe, ee), fe(Ke, ee)
      }), [Qe, Ke]);
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, ae.cloneElement)(le, {
          ref: ie
        }), Re && (0, Ae.jsx)(Se, {
          target: re,
          placement: je,
          boxRef: ne,
          children: (0, Ae.jsx)(pe, {
            ...Me
          })
        })]
      })
    }));

    function Ge(ee) {
      const Qe = Ne(ee),
        je = (0, ae.useRef)(null);
      return me(ee, Qe, je, null), Qe ? (0, Re.createPortal)((0, Ae.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ae.jsx)("div", {
          ref: je,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ae.jsx)(pe, {
            ...ee
          })
        })
      }), (0, re.m)()) : null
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
  11284: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(69);

    function Me(ee, Qe) {
      (0, le.useEffect)((() => {
        var je;
        null === (je = ee.current) || void 0 === je || je.toggleAttribute("inert", Qe)
      }), [ee, Qe])
    }
  },
  41918: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => ae,
      c: () => ie,
      g: () => le,
      h: () => oe,
      l: () => Me,
      o: () => Re,
      q: () => ne,
      t: () => Ye,
      w: () => re
    });
    const le = 1.001,
      Me = .501,
      ae = .025,
      Re = .75,
      ne = .375,
      Ye = 1 - (1 - Re) / (1 - ne);

    function re(ee) {
      return ee * (1 - ne) / (1 - ne * ee)
    }
    const oe = .08,
      Ke = 4;

    function ie() {
      const ee = Me,
        Qe = ae,
        je = ee - Qe / 2,
        le = (2 * ee - 2 * Qe) / (2 * Ke - 1),
        Re = [];
      for (const Me of [-je, je])
        for (const ae of [-je, je])
          for (let je = 0; je < Ke; je++) {
            const ne = -ee + Qe + le * (2 * je + .5);
            Re.push([le, Qe, Qe, ne, Me, ae]), Re.push([Qe, le, Qe, Me, ne, ae]), Re.push([Qe, Qe, le, Me, ae, ne])
          }
      for (const Me of [-je, je])
        for (const ee of [-je, je])
          for (const le of [-je, je]) Re.push([Qe, Qe, Qe, Me, ee, le]);
      return Re
    }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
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
  43659: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => Ye,
      l: () => Re,
      p: () => re,
      r: () => oe
    });
    var le = je(43661),
      Me = je(42416);
    const ae = .35,
      Re = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ne = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Ye = [.95, .2, .15];
    class re {
      constructor() {
        this.groups = []
      }
      add(ee, Qe, je, Me, ae) {
        let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : le.e;
        for (const le of this.groups)
          if (ie(le, Me, ae)) return le.cells.push(ee, Qe, je), void le.boxes.push(Re);
        this.groups.push({
          rgb: Me,
          look: ae,
          cells: [ee, Qe, je],
          boxes: [Re]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class oe {
      constructor(ee) {
        this.api = ee, this.shown = []
      }
      show(ee) {
        const Qe = [];
        for (const je of ee) {
          const ee = this.shown.findIndex((ee => {
            let {
              group: Qe
            } = ee;
            return ie(Qe, je.rgb, je.look) && Ae(Qe, je)
          })); - 1 === ee ? Qe.push(this.build(je)) : (Qe.push(this.shown[ee]), this.shown.splice(ee, 1))
        }
        this.dispose(), this.shown = Qe
      }
      dispose() {
        for (const {
            meshes: ee
          }
          of this.shown)
          for (const Qe of ee) this.api.disposeGameMesh(Qe);
        this.shown = []
      }
      build(ee) {
        const {
          rgb: Qe,
          look: je,
          boxes: le
        } = ee, Re = [Qe[0] + (1 - Qe[0]) * ae, Qe[1] + (1 - Qe[1]) * ae, Qe[2] + (1 - Qe[2]) * ae], ne = [this.buildMesh(ee.cells, Qe, je.alpha, ((ee, Qe, Me, ae) => {
          Ke(ee, Qe, Me, le[ae], je.size, !1)
        })), this.buildMesh(ee.cells, Re, je.alpha, ((ee, Qe, Me, ae) => {
          Ke(ee, Qe, Me, le[ae], je.size, !0)
        }))];
        return je.crossed && ne.push(this.buildMesh(ee.cells, Qe, .9, ((ee, Qe, le) => {
          (0, Me.h)(ee, Qe, le, je.size + .01, .12)
        }))), {
          group: ee,
          meshes: ne
        }
      }
      buildMesh(ee, Qe, je, le) {
        const Me = [ee[0], ee[1], ee[2]],
          ae = [],
          Re = [];
        for (let ne = 0; ne < ee.length; ne += 3) le(ae, Re, [ee[ne] - Me[0] + .5, ee[ne + 1] - Me[1] + .5, ee[ne + 2] - Me[2] + .5], ne / 3);
        return this.api.createGameMesh({
          positions: ae,
          indices: Re
        }, {
          rgb: [Qe[0], Qe[1], Qe[2]],
          alpha: je
        }, Me)
      }
    }

    function Ke(ee, Qe, je, le, ae, Re) {
      for (let ne = 0; ne < le.length; ne += 6) {
        const Ye = [0, 0, 0],
          re = [0, 0, 0];
        for (let ee = 0; ee < 3; ee++) Ye[ee] = je[ee] + ((le[ne + ee] + le[ne + ee + 3]) / 2 - .5) * ae, re[ee] = (le[ne + ee + 3] - le[ne + ee]) * ae;
        (0, Me.d)(ee, Qe, Ye, re, Re)
      }
    }

    function ie(ee, Qe, je) {
      return ee.rgb[0] === Qe[0] && ee.rgb[1] === Qe[1] && ee.rgb[2] === Qe[2] && ee.look === je
    }

    function Ae(ee, Qe) {
      if (ee.cells.length !== Qe.cells.length) return !1;
      for (let je = 0; je < ee.cells.length; je++)
        if (ee.cells[je] !== Qe.cells[je]) return !1;
      return ee.boxes.every(((ee, je) => ee === Qe.boxes[je]))
    }
  },
  43667: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => wl
    });
    const le = [0, 90, 180, 270],
      Me = "plotsBlueprintRequest";
    var ae = je(69),
      Re = je(3916),
      ne = je(20),
      Ye = je(1765),
      re = je(2342),
      oe = je(1412),
      Ke = je(1315),
      ie = je.n(Ke),
      Ae = je(1974),
      we = je(43669),
      fe = je(40440),
      Ne = je(1676),
      Pe = je(2516),
      me = je(2328),
      pe = je(5551),
      ce = je(2119);

    function ve() {}
    const Se = (0, ae.createContext)({
      hint: null,
      journalRef: ve,
      placementCardRef: ve,
      buildRef: ve
    });
    var he = je(28);
    const Ge = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Fe = {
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
      ge = ["small", "medium", "large"].flatMap((ee => Ge.flat().filter((Qe => Fe[Qe].tier === ee))));

    function te(ee) {
      return Fe[ee]
    }
    const Be = new Map(Ge.flatMap((ee => ee.slice(1).map(((Qe, je) => [Qe, ee[je]])))));

    function ze(ee) {
      var Qe;
      return null !== (Qe = Be.get(ee)) && void 0 !== Qe ? Qe : null
    }
    const Le = {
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

    function Te(ee, Qe) {
      const je = new Set(ee),
        le = function(ee) {
          const Qe = new Set(ee);
          return new Set(ge.filter((ee => {
            const je = ze(ee);
            return null === je || Qe.has(je)
          })))
        }(je);
      return ge.map((ee => {
        const Me = ee === Qe;
        if (je.has(ee)) return {
          id: ee,
          active: Me,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const ae = Le[ee],
          Re = void 0 === ae || ae.firstBuild && je.size > 0 ? null : ae.key;
        return le.has(ee) ? {
          id: ee,
          active: Me,
          note: Re,
          state: "open",
          unlockedBy: null
        } : {
          id: ee,
          active: Me,
          note: Re,
          state: "locked",
          unlockedBy: ze(ee)
        }
      }))
    }
    const Ue = "plotsJournalChanged";
    class qe {
      constructor(ee, Qe) {
        this.api = ee, this.placement = Qe, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.cK(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ee => {
          this.placement.start(ee), (0, Re.r)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Me, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      WK(ee) {
        let [, Qe, je] = ee;
        this.pages = Te(Qe, je), he.i.iK(Ue, this.pages, !0)
      }
      openFromServer(ee) {
        let [, Qe] = ee;
        this.openRequested = Qe, this.IK()
      }
      IK() {
        const ee = this.openRequested;
        null === ee || ne.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Ae.q)() || (0, ce.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ee, (0, Re.H)()))
      }
      cK(ee) {
        this.reported.has(ee) || (this.reported.add(ee), this.api.sendMessageToServer(Me, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ee
        }))
      }
    }
    var Je = je(1515);
    const We = "KeyJ";

    function Ce(ee) {
      let {
        journal: Qe
      } = ee;
      const je = (0, Ye.f)(Ue, Qe.getPages()),
        {
          isTouchScreen: le
        } = (0, ne.n)(["isTouchScreen"]),
        {
          t: Me
        } = (0, oe.F)(),
        re = (0, ae.useContext)(Se),
        Ke = null !== je;
      return (0, ae.useEffect)((() => Ke ? (0, we.d)(We) : void 0), [Ke]), (0, pe.b)((ee => Ke && ee.code === We && !ee.repeat && !(0, ce.isTypingInInput)()), (ee => {
        (0, Ae.ab)(ee, !0, Re.H)
      })), null === je ? null : (0, Je.jsx)(fe.e, {
        placement: "topRight",
        children: (0, Je.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Je.jsxs)("button", {
            ref: re.journalRef,
            type: "button",
            className: ie()("PlotsJournalButton SmallTextBold", {
              Touch: le
            }),
            onClick: Re.H,
            children: [(0, Je.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Je.jsx)(Pe.c, {
                itemName: "Book",
                amount: 0
              })
            }), Me("plotsGame:journalButton"), !le && (0, Je.jsx)(me.b, {
              className: "PlotsJournalButtonKey",
              keyCode: We
            }), "openJournal" === re.hint && (0, Je.jsx)(Ne.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var ye = je(11649);
    const Ie = [0, 90, 180, 270],
      He = /^(meta\|rot\d)\|([lrud]+)$/,
      se = "nesw",
      be = /^meta\|([nesw]*)\|?(Stacked)?$/,
      de = function(ee) {
        const Qe = new WeakMap;
        return (je, le) => {
          let Me = Qe.get(je);
          return void 0 === Me && (Me = ee(je, le), Qe.set(je, Me)), Me
        }
      }((ee => new ke(ee)));
    class ke {
      constructor(ee) {
        this.blockMetadata = ee, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Qe = new Set(Object.keys(ee).map((Qe => ee[Qe].id)));
        Qe.add(0), this.maxBlockId = Math.max(...Qe)
      }
      static
      for (ee) {
        return de(ee)
      }
      getBlockIdMapping(ee, Qe) {
        const je = this.getBlockIdMappingKey(ee, Qe);
        let le = this.blockIdMappings.get(je);
        return void 0 === le && Ie.includes(ee) && (le = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ee, Qe), this.blockIdMappings.set(je, le)), le
      }
      turnBlockId(ee, Qe, je) {
        return this.mapBlockId(this.blockMetadata[ee], Qe, this.getRotationMapping(Qe, je), je)
      }
      getBlockIdMappingKey(ee, Qe) {
        return `r${ee}|m${Number(Qe)}`
      }
      createBlockIdMapping(ee, Qe, je, le) {
        const Me = new Uint16Array(Qe + 1),
          ae = this.getRotationMapping(je, le);
        for (const Re in ee) {
          const Qe = ee[Re];
          Me[Qe.id] = this.mapBlockId(Qe, je, ae, le)
        }
        return Me
      }
      getRotationMapping(ee, Qe) {
        const je = Math.round(ee / 90),
          le = new Uint8Array(4);
        for (let Me = 0; Me < 4; Me++) le[Me] = (4 + Me - je) % 4;
        if (Qe) {
          let ee = le[0];
          le[0] = le[1], le[1] = ee, ee = le[2], le[2] = le[3], le[3] = ee
        }
        return le
      }
      mapBlockId(ee, Qe, je, le) {
        var Me;
        const {
          blockMetadata: ae
        } = this, Re = Math.round(Qe / 90), {
          id: ne,
          meta: Ye
        } = ee, {
          rot: re,
          rootName: oe,
          metaStr: Ke
        } = Ye;
        let ie;
        const [, Ae, we] = null !== (Me = be.exec(Ke)) && void 0 !== Me ? Me : [];
        if (void 0 !== Ae) {
          var fe, Ne;
          ie = null !== (fe = null === (Ne = ae[`${oe}|meta|${[se.split("").filter(((ee,Qe)=>Ae.split("").some((ee=>{const je=se.indexOf(ee);return((le?3-je:je)+Re)%4===Qe})))).join(""),we].filter(Boolean).join("|")}`]) || void 0 === Ne ? void 0 : Ne.id) && void 0 !== fe ? fe : ne
        } else if (null === re) ie = ne;
        else {
          var Pe, me;
          const ee = je[re - 1] + 1;
          let Qe = Ke.replace(`rot${re}`, `rot${ee}`);
          le && Ye.stairsCorner && (Qe = Qe.replace(/(Left|Right)$/, (ee => "Left" === ee ? "Right" : "Left"))), le && "Chest" === oe && (Qe = Qe.replace(/\|(left|right)$/, ((ee, Qe) => "left" === Qe ? "|right" : "|left")));
          const Me = He.exec(Qe);
          if (le && null !== Me) {
            const ee = "lrud".split("").filter((ee => Me[2].includes("l" === ee ? "r" : "r" === ee ? "l" : ee)));
            Qe = `${Me[1]}|${ee.join("")}`
          }
          const Re = `${oe}|${Qe}`;
          if (ie = null !== (Pe = null === (me = ae[Re]) || void 0 === me ? void 0 : me.id) && void 0 !== Pe ? Pe : null, null === ie) {
            const ee = ae[oe];
            ie = ee.rootMetaDesc === Re ? ee.id : ne
          }
        }
        return ie
      }
    }

    function Oe(ee, Qe, je) {
      let {
        xRotationMappedOrigin: le,
        shouldSwapXZ: Me
      } = je;
      const ae = Me ? Qe : ee;
      return null === le ? ae : le - ae
    }

    function Xe(ee, Qe, je) {
      let {
        zRotationMappedOrigin: le,
        shouldSwapXZ: Me
      } = je;
      const ae = Me ? ee : Qe;
      return null === le ? ae : le - ae
    }
    const xe = {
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
      Ee = new Map;

    function Ve(ee, Qe) {
      const je = `${ee}|${Qe}`;
      let le = Ee.get(je);
      if (void 0 === le) {
        const {
          size: Me,
          palette: ae,
          layers: Re
        } = xe[ee], ne = 90 === Qe || 270 === Qe, [Ye, re] = ne ? [Me[2], Me[0]] : [Me[0], Me[2]], oe = function(ee, Qe, je) {
          let le = null,
            Me = null,
            ae = !1;
          switch (ee) {
            case 0:
              break;
            case 90:
              le = Qe - 1, ae = !0;
              break;
            case 180:
              le = Qe - 1, Me = je - 1;
              break;
            case 270:
              Me = je - 1, ae = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ee}`)
          }
          return {
            xRotationMappedOrigin: le,
            zRotationMappedOrigin: Me,
            shouldSwapXZ: ae
          }
        }(Qe, Ye, re), Ke = ke.for(ye.l), ie = ae.map((ee => (0, ye.i)(Ke.turnBlockId((0, ye.p)(ee), Qe, !1)))), Ae = [];
        Re.forEach(((ee, Qe) => {
          ee.split(" ").forEach(((ee, je) => {
            for (let le = 0; le < ee.length; le++)
              if ("." !== ee[le]) {
                const Me = [Oe(le, je, oe), Qe, Xe(le, je, oe)];
                Ae.push({
                  offset: Me,
                  block: ie[ee.charCodeAt(le) - "a".charCodeAt(0)]
                })
              }
          }))
        })), le = {
          size: [Ye, Me[1], re],
          cells: Ae
        }, Ee.set(je, le)
      }
      return le
    }
    const ue = "plotsBuildProgressChanged",
      Ze = new Map;

    function De(ee, Qe, je) {
      let le = 0,
        Me = 0;
      return function(ee) {
        let Qe = Ze.get(ee);
        if (void 0 === Qe) {
          const le = [];
          for (const {
              offset: Qe
            }
            of Ve(ee, 0).cells) {
            var je;
            le[Qe[1]] = (null !== (je = le[Qe[1]]) && void 0 !== je ? je : 0) + 1
          }
          Qe = le, Ze.set(ee, Qe)
        }
        return Qe
      }(ee).forEach(((ee, je) => {
        le += ee, je > Qe && (Me += ee)
      })), {
        id: ee,
        filled: le - Me - je,
        total: le
      }
    }
    class eQ {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ee) {
        this.shown = ee, this.topOpen = 0, null === ee && this.iK(null)
      }
      update(ee, Qe, je) {
        const le = this.shown;
        null !== le && (ee >= Qe && (this.topOpen = je), this.iK(De(le.id, Qe - le.y, ee >= Qe ? je : this.topOpen + je)))
      }
      iK(ee) {
        const Qe = this.progress;
        (null === ee || void 0 === ee ? void 0 : ee.id) === (null === Qe || void 0 === Qe ? void 0 : Qe.id) && (null === ee || void 0 === ee ? void 0 : ee.filled) === (null === Qe || void 0 === Qe ? void 0 : Qe.filled) && (null === ee || void 0 === ee ? void 0 : ee.total) === (null === Qe || void 0 === Qe ? void 0 : Qe.total) || (this.progress = ee, he.i.iK(ue, ee, !0))
      }
    }
    const QQ = "plotsPlotChanged",
      jQ = "plotsGuideChanged",
      lQ = "plotsGuideDone";
    class MQ {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ee) {
        this.plot = ee, he.i.iK(QQ, ee, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ee) {
        this.guide = ee, he.i.iK(jQ, ee, !0)
      }
      receiveGuideDone() {
        he.i.iK(lQ, void 0, !0)
      }
    }
    var aQ = je(1504),
      RQ = je(42476),
      nQ = je(40686),
      YQ = je(1813);

    function rQ(ee) {
      let {
        onSkip: Qe,
        className: je
      } = ee;
      const {
        t: le
      } = (0, oe.F)();
      return (0, Je.jsx)("button", {
        type: "button",
        className: ie()("PlotsGuideSkipButton", je),
        ...(0, YQ.g)(Qe, "pointerup"),
        children: le("tutorial:skip")
      })
    }

    function oQ(ee) {
      let {
        target: Qe,
        placement: je,
        spotlight: le = null,
        children: Me
      } = ee;
      const {
        t: Re
      } = (0, oe.F)(), ne = (0, ae.useRef)(Qe);
      return ne.current = Qe, (0, aQ.u)("popup", ne, null === le ? null : le.onSkip, null !== le, null, "controller:menusSkipTutorial"), (0, Je.jsxs)(nQ.g, {
        target: Qe,
        placement: je,
        className: ie()("PlotsGuideBubble", {
          Passive: null === le
        }),
        spotlight: null !== le,
        spotlightMargin: 30,
        children: [(0, Je.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Je.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: RQ,
            alt: "",
            draggable: !1
          }), (0, Je.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Re("plotsGame:maverickName")
          }), null !== le && (0, Je.jsx)(rQ, {
            onSkip: le.onSkip
          })]
        }), (0, Je.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Me
        })]
      })
    }

    function KQ(ee) {
      let {
        className: Qe,
        icon: je,
        title: le,
        children: Me
      } = ee;
      return (0, Je.jsxs)("div", {
        className: ie()("PlotsCard", Qe),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Je.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Je.jsx)(Ne.e, {
            name: je
          })
        }), (0, Je.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Je.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: le
          }), Me]
        })]
      })
    }

    function iQ(ee) {
      let {
        progress: Qe,
        goal: je
      } = ee;
      const le = Math.min(Qe, je);
      return (0, Je.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Je.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": je,
          "aria-valuenow": le,
          children: (0, Je.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${le/je})`
            }
          })
        }), (0, Je.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [le, "/", je]
        })]
      })
    }

    function AQ(ee) {
      let {
        progress: Qe,
        guide: je
      } = ee;
      const {
        t: le
      } = (0, oe.F)(), {
        isTouchScreen: Me
      } = (0, ne.n)(["isTouchScreen"]), ae = Qe.filled < 5;
      return (0, Je.jsxs)(Je.Fragment, {
        children: [(ae || Qe.total - Qe.filled <= 5) && (0, Je.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Je.jsx)("div", {
            ref: je.bindHand,
            className: "PlotsGuideHand",
            children: (0, Je.jsx)(Ne.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Je.jsx)(fe.e, {
          placement: "bottom",
          children: (0, Je.jsxs)(KQ, {
            icon: "hammer",
            title: le(te(Qe.id).displayName.translationKey),
            children: [ae && (0, Je.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Me ? le("plotsGame:guideBuildTouch") : wQ(le)
            }), (0, Je.jsx)(iQ, {
              progress: Qe.filled,
              goal: Qe.total
            })]
          })
        })]
      })
    }

    function wQ(ee) {
      const Qe = re.r["alt-fire"][0];
      return "Mouse3" === Qe ? ee("plotsGame:guideBuildRightClick") : ee("plotsGame:guideBuildKeys", {
        key: (0, re.k)(Qe)
      })
    }

    function fQ() {
      return (0, Je.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Je.jsx)(Ne.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var NQ = je(1521),
      PQ = je(4743),
      mQ = je(42376),
      pQ = je(42299),
      cQ = je(42047),
      vQ = je(40728),
      SQ = je(11672),
      hQ = je(11686),
      GQ = je(450),
      FQ = je(41679);
    const gQ = new Map([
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
      tQ = [...vQ.c.blockRemoveActionRoots, ...cQ.e, ...SQ.g, "Board", "Code Block", "Custom Lobby Block"],
      BQ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let zQ = null;

    function LQ() {
      return zQ ??= function() {
        const ee = TQ(),
          Qe = Math.max(...ee.map((ee => ye.l[ee].id))) + 1,
          je = new Int32Array(Qe),
          le = new Int32Array(Qe),
          Me = new Uint8Array(Qe).fill(1),
          ae = new Uint8Array(Qe),
          Re = new Uint8Array(Qe),
          ne = new Array(Qe).fill("Air"),
          Ye = new Map,
          re = ee => {
            let Qe = Ye.get(ee);
            return void 0 === Qe && (Qe = Ye.size + 1, Ye.set(ee, Qe)), Qe
          },
          oe = new Set(tQ);
        for (const ie of ee) {
          var Ke;
          const {
            id: ee,
            meta: Qe,
            altActionable: Ye,
            canBePlacedOver: Ae
          } = ye.l[ie];
          je[ee] = re(UQ(ie));
          const we = Qe.stairsCorner;
          if (null === we) le[ee] = je[ee];
          else {
            const je = we.endsWith("Right");
            le[ee] = re(`${Qe.rootName}|rot${je?Qe.rot%4+1:Qe.rot}|${Qe.halfblockPlacement}|${we.replace("Right","Left")}`)
          }
          Me[ee] = Ae ? 1 : 0, ae[ee] = Ye || null !== Qe.open || ie in FQ.d || oe.has(Qe.rootName) || void 0 !== (0, cQ.f)(Qe.rootName) ? 1 : 0;
          const {
            rootName: fe
          } = Qe;
          Re[ee] = null !== Qe.open || cQ.e.includes(fe) || fe.includes("Bookshelf") || fe.includes("Mailbox") ? 1 : 0, ne[ee] = null !== (Ke = (0, pQ.h)(ee)) && void 0 !== Ke ? Ke : fe
        }
        return {
          kinds: je,
          shapes: le,
          empty: Me,
          inUse: ae,
          ownAltActionMessage: Re,
          placingItems: ne
        }
      }(), zQ
    }

    function TQ() {
      return Object.keys(ye.l).filter((ee => ye.l[ee].name === ee))
    }

    function UQ(ee) {
      var Qe;
      const je = ye.l[ee],
        {
          rootName: le,
          rot: Me
        } = je.meta,
        [, ...ae] = (null !== (Qe = je.rootMetaDesc) && void 0 !== Qe ? Qe : ee).split("|"),
        Re = ae.filter((ee => !("meta" === ee || BQ.test(ee) || (0, hQ.F)(je) && /^[nesw]+$/.test(ee) || "single" === ee && !0 === ye.l[le].connectedTexture || SQ.g.includes(le) && /^[lrud]+$/.test(ee) || GQ.H.includes(le) && /^(left|right)$/.test(ee))));
      return [le, ...Re].map((ee => "fenceGate" === je.model && ee === `rot${Me}` ? "rot" + ((Me - 1) % 2 + 1) : ee)).join("|")
    }

    function qQ(ee, Qe) {
      const {
        kinds: je,
        shapes: le
      } = LQ();
      return je[ee] === je[Qe] || le[ee] === le[Qe]
    }

    function JQ(ee) {
      return 1 === LQ().empty[ee]
    }

    function WQ(ee) {
      return LQ().placingItems[ee]
    }

    function CQ(ee) {
      return gQ.get(ye.l[ee].meta.rootName)
    }
    var yQ = je(43661),
      IQ = je(862);
    class HQ {
      constructor(ee) {
        this.api = ee, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ee) {
        const Qe = IQ.h.tK;
        this.chunks = [];
        for (let je = 0; je < ee.length; je += 3) {
          const le = Math.floor(ee[je] / Qe),
            Me = Math.floor(ee[je + 1] / Qe),
            ae = Math.floor(ee[je + 2] / Qe);
          this.watches(le, Me, ae) || this.chunks.push(le, Me, ae)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ee = performance.now();
        if (ee - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ee;
        let Qe = !1;
        for (let je = 0; je < this.chunks.length; je += 3) {
          const ee = this.api.getChunkVersion(this.chunks[je], this.chunks[je + 1], this.chunks[je + 2]);
          this.versions[je / 3] !== ee && (this.versions[je / 3] = ee, Qe = !0)
        }
        return Qe
      }
      watches(ee, Qe, je) {
        for (let le = 0; le < this.chunks.length; le += 3)
          if (this.chunks[le] === ee && this.chunks[le + 1] === Qe && this.chunks[le + 2] === je) return !0;
        return !1
      }
    }
    var sQ = je(43659);

    function bQ(ee, Qe, je, le, Me) {
      if (!ee.isBlockInLoadedChunk(Qe, le - 6, je) || !ee.isBlockInLoadedChunk(Qe, le + 6 + Me, je) || !ee.canModifyBlockAt(Qe, le, je)) return NaN;
      let ae = le - 1;
      if (0 !== ee.getBlockId(Qe, ae, je)) {
        for (; ae < le + 6 && 0 !== ee.getBlockId(Qe, ae + 1, je);) ae++;
        return ae
      }
      for (; ae > le - 6;)
        if (ae--, 0 !== ee.getBlockId(Qe, ae, je)) return ae;
      return NaN
    }

    function dQ(ee, Qe, je, le, Me) {
      let ae = 0;
      for (let Re = le + 1; Re <= le + Me; Re++) 0 !== ee.getBlockId(Qe, Re, je) && ae++;
      return ae
    }

    function kQ(ee) {
      const Qe = new Map;
      for (const Re of ee) {
        var je;
        if (Number.isNaN(Re)) return null;
        Qe.set(Re, (null !== (je = Qe.get(Re)) && void 0 !== je ? je : 0) + 1)
      }
      let le = NaN,
        Me = 0;
      for (const [Re, ne] of Qe)(ne > Me || ne === Me && Re < le) && (le = Re, Me = ne);
      let ae = 0;
      for (const Re of ee) ae += Math.abs(Re - le);
      return ae
    }

    function OQ(ee, Qe, je, le) {
      const {
        eye: Me,
        forward: ae,
        tanHalfFovX: Re,
        tanHalfFovY: ne
      } = ee, [Ye, re] = function(ee) {
        let [Qe, je, le] = ee;
        const Me = Math.hypot(Qe, le),
          [ae, Re] = [le / Me, -Qe / Me];
        return [
          [ae, 0, Re],
          [je * Re, le * ae - Qe * Re, -je * ae]
        ]
      }(ae), [oe, Ke] = [Qe * Re, je * ne], ie = ae[0] + oe * Ye[0] + Ke * re[0], Ae = ae[1] + Ke * re[1], we = ae[2] + oe * Ye[2] + Ke * re[2], fe = (le - Me[1]) / Ae;
      return fe > 0 && fe < 1 / 0 ? [Me[0] + fe * ie, Me[2] + fe * we] : null
    }
    const XQ = "plotsBlueprintPlacementChanged",
      xQ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class EQ {
      constructor(ee, Qe) {
        this.api = ee, this.localPlayerId = Qe, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ee => {
          var Qe, je, le, ae;
          const Re = null !== (Qe = null === (je = this.placing) || void 0 === je ? void 0 : je.rotation) && void 0 !== Qe ? Qe : 0,
            {
              size: ne
            } = Ve(ee, Re),
            Ye = this.api.nG(this.localPlayerId),
            [re, oe] = null !== (le = null !== (ae = function(ee, Qe, je, le) {
              const [Me, ae, Re] = Qe, [ne, Ye, re] = [Math.floor(je[0]), Math.floor(je[1]), Math.floor(je[2])], oe = 6 + Math.max(Me, Re) / 2, [Ke, ie] = [Math.ceil(oe + Me / 2), Math.ceil(oe + Re / 2)], [Ae, we] = [ne - Ke, re - ie], [fe, Ne] = [2 * Ke + 1, 2 * ie + 1], Pe = new Float64Array(fe * Ne), me = new Uint16Array(fe * Ne);
              for (let he = 0; he < fe; he++)
                for (let Qe = 0; Qe < Ne; Qe++) {
                  const je = bQ(ee, Ae + he, we + Qe, Ye, ae);
                  Pe[he * Ne + Qe] = je, Number.isNaN(je) || (me[he * Ne + Qe] = dQ(ee, Ae + he, we + Qe, je, ae))
                }
              const pe = Math.hypot(le[0], le[2]),
                ce = [];
              let ve = null,
                Se = 1 / 0;
              for (let he = 0; he + Me <= fe; he++)
                for (let ee = 0; ee + Re <= Ne; ee++) {
                  const [Qe, ae] = [Ae + he, we + ee], [Ye, Ke] = [Qe + Me / 2 - je[0], ae + Re / 2 - je[2]], ie = Math.hypot(Ye, Ke);
                  if (ie > oe || ne >= Qe - 2 && ne < Qe + Me + 2 && re >= ae - 2 && re < ae + Re + 2) continue;
                  ce.length = 0;
                  let fe = 0;
                  for (let je = 0; je < Me; je++)
                    for (let Qe = 0; Qe < Re; Qe++) ce.push(Pe[(he + je) * Ne + ee + Qe]), fe += me[(he + je) * Ne + ee + Qe];
                  const Ge = kQ(ce);
                  if (null === Ge) continue;
                  const Fe = ie + 3 * (Ge + fe) + (1 - (0 === pe ? 1 : (Ye * le[0] + Ke * le[2]) / (ie * pe))) / 2 * 6;
                  Fe < Se && (Se = Fe, ve = [Qe, ae])
                }
              return ve
            }(this.api, ne, Ye, this.camera.forward)) && void 0 !== ae ? ae : this.cornerOnTarget(ne)) && void 0 !== le ? le : [Math.floor(Ye[0]) + 2, Math.floor(Ye[2])];
          this.placing = {
            id: ee,
            rotation: Re,
            corner: [re, this.playerLevel(), oe],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Me, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ee,
            rotation: Qe,
            corner: je
          } = this.placing, Me = le[(le.indexOf(Qe) + 1) % le.length], [ae, , Re] = Ve(ee, Qe).size, [ne, , Ye] = Ve(ee, Me).size;
          this.moveTo(je[0] + Math.floor(ae / 2) - Math.floor(ne / 2), je[2] + Math.floor(Re / 2) - Math.floor(Ye / 2), Me)
        }, this.hoverAt = (ee, Qe) => {
          this.placing.hover = [ee, Qe], this.moveCentreTo(this.camera, ee, Qe)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ee, Qe) => {
          const je = this.placing,
            {
              eye: le,
              forward: Me,
              tanHalfFovX: ae,
              tanHalfFovY: Re
            } = this.camera,
            ne = {
              eye: [le[0], le[1], le[2]],
              forward: [Me[0], Me[1], Me[2]],
              tanHalfFovX: ae,
              tanHalfFovY: Re
            },
            Ye = je.corner[1],
            re = OQ(ne, ee, Qe, Ye);
          je.hover = null, je.drag = re && {
            view: ne,
            ground: re,
            corner: [je.corner[0], je.corner[2]],
            level: Ye
          }
        }, this.dragTo = (ee, Qe) => {
          const je = this.placing.drag,
            le = je && OQ(je.view, ee, Qe, je.level);
          null !== je && null !== le && this.moveTo(je.corner[0] + Math.round(le[0] - je.ground[0]), je.corner[1] + Math.round(le[1] - je.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ee = this.view;
          ee.waiting || (ee.blocked ? this.iK({
            ...ee,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ee = this.placing,
            {
              id: Qe,
              rotation: je,
              corner: le
            } = ee;
          this.api.sendMessageToServer(Me, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Qe,
            plotsCornerX: le[0],
            plotsCornerY: le[1],
            plotsCornerZ: le[2],
            plotsRotation: je
          }), ee.sent = {
            atMs: performance.now(),
            corner: [...le],
            rotation: je,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Me, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new HQ(ee), this.meshes = new sQ.r(ee)
      }
      getView() {
        return this.view
      }
      IK() {
        const ee = this.placing;
        null !== ee && (null !== ee.sent && !ee.sent.timedOut && performance.now() - ee.sent.atMs > mQ.e ? (ee.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ee) || this.chunkWatch.changed() || this.view.settled !== VQ(ee, this.view.blocked)) && this.update())
      }
      afterRender(ee) {
        ! function(ee, Qe) {
          for (let je = 0; je < 3; je++) Qe.eye[je] = ee.cameraPosition[je], Qe.forward[je] = ee.cameraDirection[je];
          Qe.tanHalfFovX = ee.tanHalfFovX, Qe.tanHalfFovY = ee.tanHalfFovY
        }(ee, this.camera);
        const Qe = this.placing;
        null !== Qe && null !== Qe.hover && this.moveCentreTo(this.camera, Qe.hover[0], Qe.hover[1])
      }
      WK(ee) {
        const Qe = this.placing;
        if (null === Qe || null === Qe.sent || "active" !== ee[0]) return;
        const {
          sent: je
        } = Qe, [, le, Me, ae, Re, ne, Ye] = ee;
        Me && le === Qe.id && Ye === je.rotation && ae === je.corner[0] && Re === je.corner[1] && ne === je.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ee) {
        let [Qe, , je] = ee;
        const le = this.api.getTargetedBlock();
        if (null === le) return null;
        const [Me, , ae] = le.position;
        return [Me - Math.floor(Qe / 2), ae - Math.floor(je / 2)]
      }
      playerLevel() {
        var ee;
        const [Qe, je, le] = this.api.nG(this.localPlayerId);
        if (null !== (ee = this.api.getLocalPlayerMovement()) && void 0 !== ee && ee.onGround) return Math.ceil(je - .01);
        const [Me, ae, Re] = [Math.floor(Qe), Math.floor(je), Math.floor(le)];
        for (let ne = ae; ne >= ae - 2; ne--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Me, ne, Re))) return ne + 1;
        return ae
      }
      followPlayerLevel(ee) {
        if (uQ(ee)) return !1;
        const Qe = this.playerLevel();
        return Qe !== ee.corner[1] && (ee.corner[1] = Qe, !0)
      }
      moveCentreTo(ee, Qe, je) {
        const le = this.placing,
          Me = OQ(ee, Qe, je, le.corner[1]);
        if (null !== Me) {
          const [ee, , Qe] = Ve(le.id, le.rotation).size;
          this.moveTo(Math.round(Me[0] - ee / 2), Math.round(Me[1] - Qe / 2))
        }
      }
      moveTo(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const le = this.placing;
        if (uQ(le)) return;
        const [Me, ae, Re] = le.corner;
        if (this.centreOnPlot(Me, Re) && !this.centreOnPlot(ee, Qe, je))
          if (this.centreOnPlot(ee, Re, je)) Qe = Re;
          else {
            if (!this.centreOnPlot(Me, Qe, je)) return;
            ee = Me
          } ee === Me && Qe === Re && je === le.rotation || (le.rotation = je, le.corner = [ee, ae, Qe], le.moved = !0, le.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: le,
          corner: Me
        } = this.placing, [ae, , Re] = Ve(le, je).size;
        return this.api.canModifyBlockAt(ee + Math.floor(ae / 2), Me[1], Qe + Math.floor(Re / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.iK(null)
      }
      update() {
        const {
          id: ee,
          rotation: Qe,
          corner: je,
          refusals: le
        } = this.placing, Me = new sQ.p, ae = [];
        let Re = !1,
          ne = 0;
        for (const {
            offset: Ke,
            block: ie
          }
          of Ve(ee, Qe).cells) {
          const [ee, Qe, le] = [je[0] + Ke[0], je[1] + Ke[1], je[2] + Ke[2]];
          ae.push(ee, Qe, le);
          const Ye = !this.api.canModifyBlockAt(ee, Qe, le),
            re = this.api.getBlockId(ee, Qe, le),
            oe = !JQ(re) && !qQ(this.api.blockNameToBlockId(ie), re);
          Re ||= Ye, ne += oe ? 1 : 0, Ye || oe ? Me.add(ee, Qe, le, sQ.h, sQ.d) : Me.add(ee, Qe, le, CQ(ie), xQ, (0, yQ.i)(ie))
        }
        this.chunkWatch.watch(ae), this.meshes.show(Me.toArray());
        const Ye = this.view,
          re = uQ(this.placing),
          oe = VQ(this.placing, Re);
        (null === Ye || void 0 === Ye ? void 0 : Ye.id) === ee && Ye.blocked === Re && Ye.toClear === ne && Ye.waiting === re && Ye.refusals === le && Ye.settled === oe || this.iK({
          id: ee,
          blocked: Re,
          toClear: ne,
          waiting: re,
          refusals: le,
          settled: oe
        })
      }
      iK(ee) {
        this.view = ee, he.i.iK(XQ, ee, !0)
      }
    }

    function VQ(ee, Qe) {
      let {
        moved: je,
        stillSinceMs: le
      } = ee;
      return !Qe && performance.now() - le >= (je ? 1500 : 6e3)
    }

    function uQ(ee) {
      let {
        sent: Qe
      } = ee;
      return null !== Qe && !Qe.timedOut
    }
    var ZQ = je(6160);
    class DQ {
      constructor(ee) {
        this.placement = ee, this.press = null
      }
      down(ee) {
        if (null !== this.press) return !1;
        const {
          id: Qe,
          mouse: je,
          x: le,
          y: Me,
          atMs: ae
        } = ee;
        return this.press = {
          id: Qe,
          mouse: je,
          x: le,
          y: Me,
          atMs: ae,
          moved: !1
        }, je || this.placement.beginDrag(ee.ndcX, ee.ndcY), !0
      }
      move(ee) {
        const Qe = this.press;
        null !== Qe && Qe.id === ee.id && (Qe.moved ||= Math.hypot(ee.x - Qe.x, ee.y - Qe.y) > 8), ee.mouse ? this.placement.hoverAt(ee.ndcX, ee.ndcY) : (null === Qe || void 0 === Qe ? void 0 : Qe.id) === ee.id && this.placement.dragTo(ee.ndcX, ee.ndcY)
      }
      up(ee) {
        const Qe = this.press;
        (null === Qe || void 0 === Qe ? void 0 : Qe.id) === ee.id && (this.move(ee), this.end(), !Qe.moved && (Qe.mouse || ee.atMs - Qe.atMs <= 250) && this.placement.tap())
      }
      cancel(ee) {
        var Qe;
        (null === (Qe = this.press) || void 0 === Qe ? void 0 : Qe.id) === ee && this.end()
      }
      leave(ee) {
        let {
          id: Qe,
          mouse: je
        } = ee;
        je && this.placement.endHover(), this.cancel(Qe)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const ej = "PlotsPlacementLayer";

    function Qj(ee) {
      let {
        placement: Qe
      } = ee;
      return null === (0, Ye.f)(XQ, Qe.getView()) ? null : (0, Je.jsx)(jj, {
        placement: Qe
      })
    }

    function jj(ee) {
      let {
        placement: Qe
      } = ee;
      (0, ZQ.b)(!0, !0, ej);
      const je = (0, ae.useMemo)((() => new DQ(Qe)), [Qe]);
      return (0, Je.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ee => {
          "mouse" === ee.pointerType && 0 !== ee.button || !je.down(lj(ee)) || ee.currentTarget.setPointerCapture(ee.pointerId)
        },
        onPointerMove: ee => {
          je.move(lj(ee))
        },
        onPointerUp: ee => {
          je.up(lj(ee))
        },
        onPointerCancel: ee => {
          je.cancel(ee.pointerId)
        },
        onLostPointerCapture: ee => {
          je.cancel(ee.pointerId)
        },
        onPointerLeave: ee => {
          je.leave(lj(ee))
        },
        "aria-hidden": !0
      })
    }

    function lj(ee) {
      const {
        left: Qe,
        top: je,
        width: le,
        height: Me
      } = ee.currentTarget.getBoundingClientRect();
      return {
        id: ee.pointerId,
        mouse: "mouse" === ee.pointerType,
        x: ee.clientX,
        y: ee.clientY,
        ndcX: (ee.clientX - Qe) / le * 2 - 1,
        ndcY: 1 - (ee.clientY - je) / Me * 2,
        atMs: ee.timeStamp
      }
    }

    function Mj() {
      return (0, NQ.l)().some((ee => ee !== NQ.b && ee !== ej))
    }
    const aj = 2500;

    function Rj(ee) {
      let {
        hud: Qe,
        guide: je,
        tracker: le,
        placement: Me,
        children: Re
      } = ee;
      const {
        t: Ke
      } = (0, oe.F)(), {
        isTouchScreen: ie
      } = (0, ne.n)(["isTouchScreen"]), Ae = (0, Ye.f)(jQ, Qe.getGuide()), we = (0, Ye.f)(QQ, Qe.getPlot()), fe = (0, Ye.f)(ue, le.get()), Ne = function(ee) {
        const {
          openInGameMenuName: Qe,
          openEverythingMenuName: je,
          loadingOverlayVisible: le
        } = (0, ne.n)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Me = (0, PQ.b)(), [Re, re] = (0, ae.useState)(Mj);
        (0, ae.useEffect)((() => {
          const ee = () => {
            re(Mj())
          };
          ee();
          const Qe = (0, NQ.k)(ee),
            je = (0, NQ.j)(ee);
          return () => {
            Qe(), je()
          }
        }), []);
        const oe = (0, Ye.f)(XQ, ee.getView()),
          Ke = "clientGame" === Qe;
        return {
          hudHidden: Me || le,
          journalOpen: Ke,
          covered: Re || null !== je || null !== Qe && !Ke,
          placing: null === oe ? null : oe.settled ? "placeBuild" : "placeSpot"
        }
      }(Me), Pe = function(ee, Qe, je) {
        return "none" === ee[0] || je.hudHidden || je.journalOpen || je.covered ? null : null !== je.placing ? je.placing : null !== Qe ? "build" : "choose" === ee[1] ? "openJournal" : null
      }(Ae, null === fe ? null : fe.id, Ne), me = function() {
        const [ee, Qe] = (0, ae.useState)(null), [je, le] = (0, ae.useState)(!1);
        return (0, Ye.e)(lQ, (() => {
          Qe(performance.now())
        })), (0, ae.useEffect)((() => {
          if (null === ee) return;
          const Qe = window.setTimeout((() => {
              le(!0)
            }), aj),
            je = window.setTimeout((() => {
              le(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Qe), window.clearTimeout(je)
          }
        }), [ee]), je
      }() && !Ne.hudHidden && !Ne.covered && !Ne.journalOpen && null === Ne.placing, [pe, ce] = (0, ae.useState)(!1);
      (0, ae.useEffect)((() => {
        Ne.journalOpen && ce(!0)
      }), [Ne.journalOpen]);
      const [ve, he] = (0, ae.useState)(null), [Ge, Fe] = (0, ae.useState)(null), [ge, te] = (0, ae.useState)(null), Be = (0, ae.useMemo)((() => ({
        hint: Pe,
        journalRef: he,
        placementCardRef: Fe,
        buildRef: te
      })), [Pe]), ze = "plot" === we[0] && "own" === we[5], Le = ie && !pe && ze ? {
        onSkip: je.skip
      } : null;
      return (0, Je.jsxs)(Se.Provider, {
        value: Be,
        children: [Re, "openJournal" === Pe && null !== ve && (0, Je.jsx)(oQ, {
          target: ve,
          placement: "left",
          spotlight: Le,
          children: ie ? Ke("plotsGame:guideOpenJournal") : Ke("plotsGame:guideOpenJournalKeys", {
            key: (0, re.k)(We)
          })
        }), "placeSpot" === Pe && null !== Ge && (0, Je.jsxs)(Je.Fragment, {
          children: [ie && (0, Je.jsx)(fQ, {}), (0, Je.jsx)(oQ, {
            target: Ge,
            placement: "top",
            children: Ke(ie ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Pe && null !== ge && null !== Ge && (0, Je.jsx)(oQ, {
          target: ie ? ge : Ge,
          placement: "top",
          children: Ke(ie ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Pe && null !== fe && (0, Je.jsx)(AQ, {
          progress: fe,
          guide: je
        }), me && null !== ve && (0, Je.jsx)(oQ, {
          target: ve,
          placement: "left",
          children: Ke("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var nj = je(42391),
      Yj = je(42397);
    class rj {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.nextCell = je, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ee => {
          this.hand = ee
        }
      }
      afterRender(ee) {
        const Qe = this.hand;
        if (null === Qe) return;
        const je = this.nextCell.get();
        if (null === je) return void(0, nj.e)(Qe, !0);
        const le = (0, Yj.c)(Qe, ee, this.api.getPositionView(this.localPlayerId), je, 1, 40);
        null !== le && (0, nj.b)(Qe, Math.round(100 * le.x) / 100, Math.round(100 * le.y) / 100)
      }
    }
    var oj = je(1768),
      Kj = je(6152),
      ij = je(1179);
    const Aj = {
        farm_hut: je.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: je.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: je.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: je.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: je.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: je.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: je.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: je.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: je.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: je.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: je.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: je.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      wj = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      fj = ["market_stand", "rusticHome_tent", "farm_hut"].map((ee => ({
        id: ee,
        blocks: Ve(ee, 0).cells.length
      }))).sort(((ee, Qe) => ee.blocks - Qe.blocks)).map(((ee, Qe) => ({
        ...ee,
        effortKey: wj[Qe]
      })));

    function Nj(ee) {
      let {
        onBuild: Qe
      } = ee;
      const {
        t: je
      } = (0, oe.F)();
      return (0, Je.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Je.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Je.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: je("plotsGame:guidePickTitle")
          }), (0, Je.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Je.jsx)("img", {
              src: RQ,
              alt: "",
              draggable: !1
            }), je("plotsGame:guidePickNote")]
          }), (0, Je.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: fj.map((ee => {
              let {
                id: le,
                blocks: Me,
                effortKey: ae
              } = ee;
              return (0, Je.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Je.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Qe(le)
                  },
                  children: (0, Je.jsx)("img", {
                    src: Aj[le],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Je.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Je.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Je.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: je(te(le).displayName.translationKey)
                    }), (0, Je.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: je(ae)
                    }), (0, Je.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: je("plotsGame:journalBlocks", {
                        blocks: String(Me)
                      })
                    })]
                  }), (0, Je.jsx)(oj.t, {
                    onClick: () => {
                      Qe(le)
                    },
                    children: je("plotsGame:placementBuild")
                  })]
                })]
              }, le)
            }))
          })]
        })
      })
    }

    function Pj(ee) {
      let {
        direction: Qe,
        disabled: je,
        onTurn: le
      } = ee;
      const {
        t: Me
      } = (0, oe.F)();
      return (0, Je.jsx)("div", {
        className: ie()("PlotsJournalArrow", Qe),
        children: (0, Je.jsx)(oj.i, {
          disabled: je,
          ariaLabel: Me("Forward" === Qe ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            le(Qe)
          },
          children: (0, Je.jsx)(Ne.e, {
            name: "angle-up"
          })
        })
      })
    }
    var mj = je(11284);
    const pj = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function cj(ee) {
      let {
        page: Qe,
        building: je,
        onBuild: le,
        onPutAway: Me
      } = ee;
      const {
        t: ae
      } = (0, oe.F)(), {
        displayName: Re,
        tier: ne
      } = te(Qe.id), Ye = Ve(Qe.id, 0).cells.length, re = "locked" === Qe.state, Ke = je ? oj.i : oj.t;
      return (0, Je.jsxs)("article", {
        className: ie()("PlotsJournalPage", {
          Locked: re
        }),
        children: [(0, Je.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: ae(Re.translationKey)
        }), (0, Je.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [ae(pj[ne]), " \xb7 ", ae("plotsGame:journalBlocks", {
            blocks: String(Ye)
          })]
        }), (0, Je.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [ge.map((ee => (0, Je.jsx)("img", {
            className: ie()({
              Shown: ee === Qe.id
            }),
            src: Aj[ee],
            alt: "",
            draggable: !1
          }, ee))), "completed" === Qe.state && (0, Je.jsx)("span", {
            className: "PlotsJournalStamp",
            children: ae("plotsGame:journalBuilt")
          }), re && (0, Je.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Je.jsx)(Ne.e, {
              name: "lock"
            })
          })]
        }), null !== Qe.note && (0, Je.jsx)("p", {
          className: "PlotsJournalNote",
          children: ae(Qe.note)
        }), (0, Je.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Qe.state && (0, Je.jsx)("p", {
            className: "PlotsJournalHint",
            children: ae("plotsGame:journalLocked", {
              name: ae(te(Qe.unlockedBy).displayName.translationKey)
            })
          }), Qe.active && (0, Je.jsxs)(Je.Fragment, {
            children: [(0, Je.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: ae("plotsGame:journalBuilding")
            }), (0, Je.jsx)(oj.m, {
              onClick: Me,
              children: ae("plotsGame:journalPutAway")
            })]
          }), !re && !Qe.active && (0, Je.jsx)(Ke, {
            onClick: () => {
              le(Qe.id)
            },
            children: ae("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function vj(ee) {
      let {
        className: Qe,
        page: je,
        hidden: le,
        building: Me,
        journal: Re
      } = ee;
      const ne = (0, ae.useRef)(null);
      return (0, mj.d)(ne, le), (0, Je.jsxs)("div", {
        ref: ne,
        className: ie()("PlotsJournalSide", Qe),
        children: [void 0 !== je && (0, Je.jsx)(cj, {
          page: je,
          building: Me,
          onBuild: Re.build,
          onPutAway: Re.putAway
        }), void 0 === je && (0, Je.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Sj = je(2311);

    function hj(ee) {
      return Math.cos((0, Sj.l)(ee))
    }

    function Gj(ee) {
      return (0, Sj.E)(Math.acos(GQ.c.clamp(ee, -1, 1)))
    }

    function Fj(ee, Qe, je, le, Me) {
      const ae = Math.abs(Qe - ee),
        Re = (0, Sj.E)(Me / (je * Math.abs(Math.sin((0, Sj.l)(ee))))),
        ne = 450 * Math.min(1, ae / le),
        Ye = Re > 0 ? 3 * ae / Re : 1 / 0;
      return Math.round(Math.max(120, Math.min(ne, Ye)))
    }
    class gj {
      constructor() {
        this.samples = []
      }
      add(ee, Qe) {
        for (this.samples.push({
            x: ee,
            at: Qe
          }); Qe - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ee = this.samples[0],
          Qe = this.samples[this.samples.length - 1];
        return Qe.at > ee.at ? (Qe.x - ee.x) / (Qe.at - ee.at) : 0
      }
    }
    var tj = je(4476);

    function Bj(ee) {
      return Gj(new DOMMatrixReadOnly(getComputedStyle(ee).transform).m11)
    }

    function zj(ee, Qe) {
      ee.style.transform = `rotateY(${-Qe}deg)`, ee.classList.add("Turning")
    }

    function Lj(ee, Qe, je) {
      const [le, Me] = (0, ae.useState)(je), Re = (0, ae.useRef)(null), ne = (0, ae.useRef)(null), Ye = (0, ae.useRef)({
        Forward: null,
        Back: null
      }), re = Qe ? 2 : 1, oe = Qe ? 180 : 90, Ke = le - le % re, ie = Ke > 0, Ae = Ke + re < ee, we = (0, ae.useCallback)((() => {
        const ee = ne.current;
        return null === ee ? Ke : (ne.current = null, ee.animation.cancel(), (Qe = Ye.current[ee.direction]).style.transform = "", Qe.classList.remove("Turning"), null === ee.next ? Ke : (Me(ee.next), ee.next));
        var Qe
      }), [Ke]), fe = (0, ae.useCallback)(((ee, Qe, je, le) => {
        const Me = Ye.current[ee],
          ae = Bj(Me),
          Re = Qe === ("Forward" === ee) ? oe : 0;
        zj(Me, Re);
        const Ke = Me.animate([{
          transform: `rotateY(${-ae}deg)`
        }, {
          transform: `rotateY(${-Re}deg)`
        }], {
          duration: (0, tj.b)() ? 0 : Fj(ae, Re, Me.offsetWidth, oe, Re > ae ? -je : je),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        ne.current = {
          direction: ee,
          animation: Ke,
          next: Qe ? le + ("Forward" === ee ? re : -re) : null
        }, Ke.onfinish = () => {
          var ee;
          (null === (ee = ne.current) || void 0 === ee ? void 0 : ee.animation) === Ke && we()
        }
      }), [re, oe, we]), Ne = (0, ae.useCallback)((Qe => {
        if (null !== Re.current) return;
        const je = we();
        ("Forward" === Qe ? je + re < ee : je > 0) && fe(Qe, !0, 0, je)
      }), [we, fe, re, ee]);
      (0, ae.useEffect)((() => () => {
        var ee;
        null === (ee = ne.current) || void 0 === ee || ee.animation.cancel()
      }), []), (0, ae.useEffect)((() => {
        const ee = ee => {
          var Qe;
          ee.pointerId !== (null === (Qe = Re.current) || void 0 === Qe ? void 0 : Qe.pointerId) || Re.current.following || (Re.current = null)
        };
        return window.addEventListener("pointerup", ee), () => {
          window.removeEventListener("pointerup", ee)
        }
      }), []);
      const Pe = (ee, Qe, je) => {
          const le = function(ee, Qe, je, le) {
            return (ee < 0 ? je : le) ? GQ.c.clampAbs(ee, Qe) : Math.sign(ee) * Qe * (1 - 1 / (.55 * Math.abs(ee) / Qe + 1))
          }(ee.base + je, re * ee.width, Ae, ie);
          return "Forward" === Qe ? Math.min(le, 0) : Math.max(le, 0)
        },
        me = (ee, Qe) => {
          const je = Re.current;
          if (Re.current = null, null === je.direction) return;
          je.speed.add(ee, Qe);
          const le = je.speed.get(),
            Me = Pe(je, je.direction, ee - je.x);
          fe(je.direction, null !== function(ee, Qe, je, le, Me) {
            if (Math.abs(Qe) >= .3 ? Math.sign(Qe) !== Math.sign(ee) : Math.abs(ee) < .5 * je) return null;
            const ae = ee < 0 ? "Forward" : "Back";
            return ("Forward" === ae ? le : Me) ? ae : null
          }(Me, le, re * je.width, Ae, ie), le, Ke)
        },
        pe = {
          onPointerDown: ee => {
            var Qe;
            if (!ee.isPrimary || 0 !== ee.button || null !== ne.current && null !== ee.target.closest("button")) return;
            const je = new gj;
            je.add(ee.clientX, ee.timeStamp);
            const le = Ye.current.Forward.offsetWidth,
              Me = ne.current;
            ne.current = null;
            let ae = 0;
            if (null !== Me) {
              const Qe = Ye.current[Me.direction],
                je = Bj(Qe);
              Me.animation.cancel(), zj(Qe, je), ae = function(ee, Qe, je, le) {
                return (ee < 0 ? je : le) ? ee : Math.sign(ee) * Qe * (1 / (1 - Math.min(Math.abs(ee) / Qe, .99)) - 1) / .55
              }(function(ee, Qe, je, le) {
                return je * (hj(Qe) - hj("Forward" === ee ? 0 : le))
              }(Me.direction, je, le, oe), re * le, Ae, ie), ee.currentTarget.setPointerCapture(ee.pointerId)
            }
            Re.current = {
              pointerId: ee.pointerId,
              x: ee.clientX,
              y: ee.clientY,
              base: ae,
              width: le,
              following: null !== Me,
              direction: null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.direction) && void 0 !== Qe ? Qe : null,
              speed: je
            }
          },
          onPointerMove: ee => {
            const Qe = Re.current;
            if (null === Qe || ee.pointerId !== Qe.pointerId) return;
            if (0 === ee.buttons) return void me(ee.clientX, ee.timeStamp);
            const je = ee.clientX - Qe.x;
            !Qe.following && function(ee, Qe) {
              return Math.abs(ee) > 8 && Math.abs(ee) > Math.abs(Qe)
            }(je, ee.clientY - Qe.y) && (Qe.following = !0, Qe.direction = je < 0 ? "Forward" : "Back", ee.currentTarget.setPointerCapture(ee.pointerId)), null !== Qe.direction && (Qe.speed.add(ee.clientX, ee.timeStamp), zj(Ye.current[Qe.direction], function(ee, Qe, je, le) {
              const Me = je * hj("Forward" === ee ? 0 : le) + Qe;
              return GQ.c.clamp(Gj(Me / je), 0, le)
            }(Qe.direction, Pe(Qe, Qe.direction, je), Qe.width, oe)))
          },
          onPointerUp: ee => {
            var Qe;
            ee.pointerId === (null === (Qe = Re.current) || void 0 === Qe ? void 0 : Qe.pointerId) && me(ee.clientX, ee.timeStamp)
          },
          onPointerCancel: ee => {
            const Qe = Re.current;
            ee.pointerId === (null === Qe || void 0 === Qe ? void 0 : Qe.pointerId) && (Re.current = null, null !== Qe.direction && fe(Qe.direction, !1, 0, Ke))
          }
        };
      return {
        first: Ke,
        step: re,
        canGoBack: ie,
        canGoForward: Ae,
        turnPage: Ne,
        leaves: Ye,
        pagesHandlers: pe
      }
    }

    function Tj(ee, Qe) {
      return ee > Qe && ee >= 600
    }

    function Uj(ee) {
      let {
        journal: Qe,
        hud: je,
        guide: le
      } = ee;
      const {
        t: Me
      } = (0, oe.F)(), ne = (0, Ye.f)(Ue, Qe.getPages()), re = (0, Ye.f)(jQ, je.getGuide()), Ke = ne.find((ee => ee.active)), Ae = (we = re, fe = void 0 === Ke ? null : Ke.id, "active" === we[0] && null === fe);
      var we, fe;
      const Ne = (0, ij.h)(Tj),
        {
          first: Pe,
          step: me,
          canGoBack: ve,
          canGoForward: Se,
          turnPage: he,
          leaves: Ge,
          pagesHandlers: Fe
        } = Lj(ne.length, Ne, (() => function(ee) {
          const Qe = ee.findIndex((ee => ee.active));
          return -1 !== Qe ? Qe : Math.max(0, ee.findIndex((ee => "open" === ee.state)))
        }(ne)));
      (0, ae.useEffect)((() => {
        Qe.onOpened()
      }), [Qe]), (0, pe.b)((ee => !Ae && ("ArrowLeft" === ee.code || "ArrowRight" === ee.code) && !(0, ce.isTypingInInput)()), (ee => {
        ee.stopPropagation(), he("ArrowLeft" === ee.code ? "Back" : "Forward")
      }));
      const ge = void 0 !== Ke,
        te = (ee, je, le) => (0, Je.jsx)(vj, {
          className: ee,
          page: je >= 0 && je < ne.length ? ne[je] : void 0,
          hidden: le,
          building: ge,
          journal: Qe
        });
      return (0, Je.jsx)(Kj.d, {
        close: Re.s,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Je.jsxs)("section", {
          className: ie()("PlotsJournal", {
            Spread: Ne
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Me("plotsGame:journalTitle"),
          children: [(0, Je.jsx)(oj.p, {
            className: "PlotsJournalClose",
            onClick: Re.s
          }), "active" === re[0] && (0, Je.jsx)(rQ, {
            className: "PlotsJournalGuideSkip",
            onSkip: le.skip
          }), Ae && (0, Je.jsx)(Nj, {
            onBuild: Qe.build
          }), !Ae && (0, Je.jsx)(Pj, {
            direction: "Back",
            disabled: !ve,
            onTurn: he
          }), (0, Je.jsx)("div", {
            hidden: Ae,
            className: "PlotsJournalBookPages",
            ...Fe,
            children: (0, Je.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Ne && te("Left", Pe - 2, !0), te("Right", Pe + 2 * me - 1, !0), (0, Je.jsxs)("div", {
                ref: ee => {
                  Ge.current.Back = ee
                },
                className: "PlotsJournalLeaf Back",
                children: [te("Recto", Pe - 1, !0), Ne && te("Verso", Pe, !1)]
              }), (0, Je.jsxs)("div", {
                ref: ee => {
                  Ge.current.Forward = ee
                },
                className: "PlotsJournalLeaf Forward",
                children: [te("Recto", Pe + me - 1, !1), Ne && te("Verso", Pe + me, !0)]
              })]
            })
          }), !Ae && (0, Je.jsx)(Pj, {
            direction: "Forward",
            disabled: !Se,
            onTurn: he
          })]
        })
      })
    }

    function qj(ee, Qe, je, le, Me) {
      const ae = Math.hypot(...Qe.dir);
      if (!Number.isFinite(ae) || 0 === ae) return -1;
      const {
        from: Re,
        reach: ne,
        solid: Ye
      } = Qe, re = [Qe.dir[0] / ae, Qe.dir[1] / ae, Qe.dir[2] / ae], oe = null === Ye ? ne : Math.min(ne, function(ee, Qe, je) {
        const le = Jj(ee, Qe, je);
        if (le !== 1 / 0) return le;
        return (je[0] + .5 - ee[0]) * Qe[0] + (je[1] + .5 - ee[1]) * Qe[1] + (je[2] + .5 - ee[2]) * Qe[2]
      }(Re, re, Ye) + .75);
      let Ke = -1,
        ie = 1 / 0,
        Ae = 1 / 0;
      for (let we = 0; we < ee.length; we += 4) {
        const Qe = [ee[we], ee[we + 1], ee[we + 2]],
          ae = Me(we) ? ne : oe;
        let Ye = -1,
          fe = Jj(Re, re, Qe);
        if (fe > ae) {
          const ee = [Qe[0] + .5 - Re[0], Qe[1] + .5 - Re[1], Qe[2] + .5 - Re[2]];
          if (fe = ee[0] * re[0] + ee[1] * re[1] + ee[2] * re[2], fe <= 0 || fe > ae) continue;
          if (Ye = Math.hypot(ee[0] - fe * re[0], ee[1] - fe * re[1], ee[2] - fe * re[2]), Ye > .7 || !le(we)) continue
        }(Ye < ie || Ye === ie && fe < Ae) && je(we) && (Ke = we, ie = Ye, Ae = fe)
      }
      return Ke
    }

    function Jj(ee, Qe, je) {
      let le = 0,
        Me = 1 / 0;
      for (let ae = 0; ae < 3; ae++) {
        const Re = je[ae] - ee[ae];
        if (0 === Qe[ae]) {
          if (Re > 0 || Re + 1 < 0) return 1 / 0;
          continue
        }
        const ne = Re / Qe[ae],
          Ye = (Re + 1) / Qe[ae];
        le = Math.max(le, Math.min(ne, Ye)), Me = Math.min(Me, Math.max(ne, Ye))
      }
      return le <= Me ? le : 1 / 0
    }
    var Wj = je(40704),
      Cj = je(41918),
      yj = je(42416);
    const Ij = [1, 1, 1];
    class Hj {
      constructor(ee) {
        this.api = ee, this.meshes = null, this.shown = null
      }
      show(ee) {
        if (!(0, Wj.d)(ee, this.shown))
          if (this.shown = null === ee ? null : [ee[0], ee[1], ee[2]], null !== this.meshes)
            for (const Qe of this.meshes) this.api.setGameMesh(Qe, null === ee ? {
              visible: !1
            } : {
              anchor: ee,
              visible: !0
            });
          else if (null !== ee) {
          const Qe = [Cj.g, Cj.g, Cj.g, 0, 0, 0];
          this.meshes = [this.build([Qe], Cj.h, ee), this.build((0, Cj.c)(), Cj.o, ee)]
        }
      }
      dispose() {
        for (const Qe of null !== (ee = this.meshes) && void 0 !== ee ? ee : []) {
          var ee;
          this.api.disposeGameMesh(Qe)
        }
        this.meshes = null, this.shown = null
      }
      build(ee, Qe, je) {
        return (0, yj.m)(this.api, ee, {
          rgb: Ij,
          alpha: Qe,
          onTop: !0
        }, je)
      }
    }

    function sj(ee, Qe) {
      const je = IQ.h.SP / 2;
      return ee[0] < Qe[0] + je && ee[0] + 1 > Qe[0] - je && ee[1] < Qe[1] + IQ.h.hP && ee[1] + 1 > Qe[1] && ee[2] < Qe[2] + je && ee[2] + 1 > Qe[2] - je
    }

    function bj(ee, Qe) {
      return ee.getClientOption(Qe, "blockReach") + 1
    }
    class dj {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.foreseen = je, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ee) {
        this.cells = ee
      }
      playerMoved() {
        return kj(this.api.getPositionView(this.localPlayerId)).some(((ee, Qe) => ee !== this.playerCells[Qe]))
      }
      UA(ee) {
        const Qe = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...kj(Qe)), this.next = this.pickFrom(null === ee ? [Qe[0], Qe[1] + 1, Qe[2]] : (0, Wj.b)(ee), (() => !1)), this.next
      }
      pickFrom(ee, Qe) {
        const je = this.api.getPositionView(this.localPlayerId),
          le = [je[0], je[1] + IQ.h.hP * IQ.h.playerEyeToHeightRatio, je[2]],
          Me = bj(this.api, this.localPlayerId),
          {
            cells: ae
          } = this,
          Re = ee => [ae[ee], ae[ee + 1], ae[ee + 2]],
          ne = function(ee, Qe, je, le, Me, ae) {
            let Re = -1,
              ne = -1,
              Ye = 1 / 0;
            for (let re = 0; re < ee.length; re += Qe) {
              const Qe = (ae(re) ? 2 : 0) + (le(re) ? 1 : 0);
              if (Qe < ne || Me(re)) continue;
              const oe = (ee[re] + .5 - je[0]) ** 2 + (ee[re + 1] + .5 - je[1]) ** 2 + (ee[re + 2] + .5 - je[2]) ** 2;
              (Qe > ne || oe < Ye) && (Re = re, ne = Qe, Ye = oe)
            }
            return Re
          }(ae, 4, ee, (ee => 1 === ae[ee + 3]), (ee => {
            const le = Re(ee);
            return sj(le, je) || this.foreseen.has(le.join()) || Qe(le)
          }), (ee => function(ee, Qe, je) {
            return (Qe[0] + .5 - ee[0]) ** 2 + (Qe[1] + .5 - ee[1]) ** 2 + (Qe[2] + .5 - ee[2]) ** 2 <= je ** 2
          }(le, Re(ee), Me)));
        return -1 === ne ? null : Re(ne)
      }
    }

    function kj(ee) {
      let [Qe, je, le] = ee;
      const Me = IQ.h.SP / 2;
      return [Math.floor(Qe), Math.floor(je), Math.floor(le), Math.floor(Qe - Me), Math.floor(Qe + Me), Math.floor(je + IQ.h.hP), Math.floor(le - Me), Math.floor(le + Me)]
    }
    class Oj {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.pickNext = je, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ee) {
        const [Qe, , je] = ee.cameraDirection, le = Math.hypot(Qe, je);
        le > .001 && (this.heading = [Qe / le, je / le])
      }
      tapped(ee, Qe, je) {
        const le = bj(this.api, this.localPlayerId),
          {
            origin: Me,
            direction: ae
          } = this.api.getActionRay(),
          Re = [...Me],
          ne = [
            [Re, [Re[0] + ae[0] * le, Re[1] + ae[1] * le, Re[2] + ae[2] * le]]
          ];
        null !== ee && ne.push([Re, (0, Wj.b)(ee)]), this.tap = {
          lines: ne,
          next: Qe,
          ms: je
        }
      }
      filled(ee, Qe) {
        this.tap = null, this.turnFrom(ee, Qe), this.retry(Qe)
      }
      arrived(ee, Qe) {
        const {
          tap: je
        } = this;
        if (null === je || Qe - je.ms > 1500) return null;
        const le = (0, Wj.b)(ee);
        return (0, Wj.d)(je.next, ee) || je.lines.some((ee => {
          let [Qe, je] = ee;
          return function(ee, Qe, je) {
            const le = [je[0] - Qe[0], je[1] - Qe[1], je[2] - Qe[2]],
              Me = [ee[0] - Qe[0], ee[1] - Qe[1], ee[2] - Qe[2]],
              ae = le[0] ** 2 + le[1] ** 2 + le[2] ** 2,
              Re = 0 === ae ? 0 : Math.min(1, Math.max(0, (Me[0] * le[0] + Me[1] * le[1] + Me[2] * le[2]) / ae));
            return Math.hypot(Me[0] - le[0] * Re, Me[1] - le[1] * Re, Me[2] - le[2] * Re)
          }(le, Qe, je) <= .9
        })) ? (this.tap = null, this.turnFrom(ee, Qe), je.ms) : null
      }
      turnFrom(ee, Qe) {
        this.pending = {
          from: ee,
          ms: Qe,
          turnMs: Math.max(50, Math.min(250, Qe - this.lastFillMs))
        }, this.lastFillMs = Qe
      }
      retry(ee) {
        const {
          pending: Qe
        } = this;
        if (null === Qe) return;
        if (ee - Qe.ms > 1500) return void(this.pending = null);
        const je = this.pickNext((0, Wj.b)(Qe.from), (ee => (0, Wj.d)(ee, Qe.from)));
        if (null === je) return;
        this.pending = null;
        const {
          turning: le
        } = this;
        if (null !== le && ee < le.endMs && (0, Wj.d)(le.to, je)) return;
        const Me = this.api.getActionRay().origin,
          ae = [je[0] + .5 - Me[0], je[1] + .5 - Me[1], je[2] + .5 - Me[2]],
          Re = Math.hypot(ae[0], ae[2]);
        if (Re < .3) {
          const ee = Math.max(Re, .001);
          ae[0] = this.heading[0] * ee, ae[2] = this.heading[1] * ee
        }
        this.api.turnCamera(ae, Qe.turnMs), this.turning = {
          to: je,
          endMs: ee + Qe.turnMs
        }
      }
    }
    class Xj {
      constructor(ee, Qe, je, le) {
        this.api = ee, this.localPlayerId = Qe, this.juice = je, this.tracker = le, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new HQ(ee), this.meshes = new sQ.r(ee), this.outline = new Hj(ee), this.nextCell = new dj(ee, Qe, this.foreseen), this.turn = new Oj(ee, Qe, ((ee, Qe) => this.nextCell.pickFrom(ee, Qe)))
      }
      WK(ee) {
        const Qe = "active" === ee[0] ? `${ee[1]}|${ee[3]}|${ee[4]}|${ee[5]}|${ee[6]}` : "";
        if ("active" !== ee[0]) "built" === ee[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , je, le, Me, ae] = ee;
          Qe !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = je) : je === this.layerY ? this.burstUnlisted(le) : je > this.layerY && this.finishLayer(je), this.layerY = je, this.layerCells.has(je) || this.layerCells.set(je, le.filter(xj)), this.ghostCells = le, this.palette = Me, this.occupiedCells = ae
        }
        Qe !== this.blueprint && (this.tracker.show("active" === ee[0] && ee[2] ? {
          id: ee[1],
          y: ee[4]
        } : null), this.blueprint = Qe, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ee => this.api.blockNameToBlockId(ee))), this.chunkWatch.watch([...this.ghostCells.filter(xj), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ee) {
        this.burstUnlisted([]), ee > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ee)
      }
      IK() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ee = performance.now();
        let Qe = !1;
        for (const [le, Me] of this.foreseen) {
          var je;
          if (ee - Me > 1e3) this.foreseen.delete(le), Qe = !0, (null === (je = this.lastFilled) || void 0 === je ? void 0 : je.join()) === le && (this.lastFilled = this.lastSeenFilled)
        }(Qe || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ee) {
        const Qe = new Set;
        for (let Me = 0; Me < ee.length; Me += 4) Qe.add(`${ee[Me]},${ee[Me+1]},${ee[Me+2]}`);
        const je = [],
          {
            ghostCells: le
          } = this;
        for (let Me = 0; Me < le.length; Me += 4) {
          const ee = `${le[Me]},${le[Me+1]},${le[Me+2]}`;
          !Qe.has(ee) && this.open.delete(ee) && je.push(this.filledCell(Me))
        }
        this.burst(je)
      }
      refresh() {
        const {
          ghostCells: ee,
          palette: Qe,
          occupiedCells: je
        } = this, le = new sQ.p, Me = new Set, ae = [], Re = [];
        let ne = 0;
        for (let Ye = 0; Ye < ee.length; Ye += 4) {
          const [je, re, oe, Ke] = [ee[Ye], ee[Ye + 1], ee[Ye + 2], ee[Ye + 3]], ie = this.api.getBlockId(je, re, oe), Ae = `${je},${re},${oe}`, we = qQ(this.blockIds[Ke], ie);
          !we && JQ(ie) ? le.add(je, re, oe, CQ(Qe[Ke]), sQ.l, (0, yQ.i)(Qe[Ke])) : we ? this.open.has(Ae) && ae.push(this.filledCell(Ye)) : le.add(je, re, oe, sQ.h, sQ.d), we || ne++, !we && this.api.isBlockInLoadedChunk(je, re, oe) && (Me.add(Ae), Re.push(je, re, oe, JQ(ie) ? 0 : 1))
        }
        this.open = Me, this.nextCell.setCells(Re), this.tracker.update(this.layerY, this.topLayerY, ne);
        for (let Ye = 0; Ye < je.length; Ye += 3) {
          const [ee, Qe, Me] = [je[Ye], je[Ye + 1], je[Ye + 2]];
          JQ(this.api.getBlockId(ee, Qe, Me)) || le.add(ee, Qe, Me, sQ.h, sQ.d)
        }
        this.meshes.show(le.toArray()), this.burst(ae), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ee) {
        const Qe = performance.now(),
          je = [];
        for (const [Me, ae, Re] of ee) {
          const ee = [Me, ae, Re];
          this.lastSeenFilled = ee, this.foreseen.delete(ee.join()) || je.push(ee)
        }
        const le = this.isHolding(Qe);
        for (const Me of je) {
          if (this.lastFilled = Me, le && this.pressFilled) {
            this.turn.filled(Me, Qe);
            continue
          }
          const ee = this.turn.arrived(Me, Qe);
          if (null !== ee) {
            this.pressFilled = le;
            for (const [Qe, je] of this.foreseen) je <= ee && this.foreseen.delete(Qe)
          }
        }
        this.juice.filled(ee)
      }
      showNext() {
        var ee;
        this.outline.show(null !== (ee = this.aimed) && void 0 !== ee ? ee : this.nextCell.UA(this.lastFilled))
      }
      afterRender(ee) {
        var Qe;
        this.turn.look(ee);
        const je = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === je ? null : je.position), this.outline.show(null !== (Qe = this.aimed) && void 0 !== Qe ? Qe : this.nextCell.get())
      }
      isHolding(ee) {
        return null !== this.altMs && ee - this.altMs <= 500
      }
      attemptAltAction(ee) {
        const Qe = performance.now();
        if (this.isHolding(Qe) || (this.pressFilled = !1), this.altMs = Qe, this.pressFilled) return "preventPlacement";
        const je = this.findAimed(ee);
        if (null !== je) return this.foreseen.set(je.join(), Qe), this.lastFilled = je, this.aimed = null, this.showNext(), this.turn.filled(je, Qe), this.pressFilled = !0, "preventPlacement";
        {
          const je = this.nextCell.get();
          null !== je && this.turn.tapped(ee, je, Qe)
        }
      }
      holdPressOnEntity() {
        const ee = performance.now();
        this.pressFilled && this.isHolding(ee) && (this.altMs = ee)
      }
      findAimed(ee) {
        return function(ee, Qe, je, le, Me, ae, Re) {
          const ne = ee.wae(Qe),
            Ye = null === ne || null === ee.blockNameToBlockId(ne.name, !0) ? null : ne.name,
            re = ee.getPositionView(Qe),
            {
              origin: oe,
              direction: Ke
            } = ee.getActionRay(),
            ie = qj(le, {
              from: oe,
              dir: Ke,
              reach: bj(ee, Qe),
              solid: je
            }, (Qe => {
              const je = [le[Qe], le[Qe + 1], le[Qe + 2]];
              return !qQ(Me[le[Qe + 3]], ee.getBlockId(...je)) && !Re.has(je.join()) && ee.isBlockInLoadedChunk(...je) && !sj(je, re)
            }), (ee => null === Ye || Ye === WQ(Me[le[ee + 3]])), (ee => null !== ae && le[ee] === ae[0] && le[ee + 1] === ae[1] && le[ee + 2] === ae[2]));
          return -1 === ie ? null : [le[ie], le[ie + 1], le[ie + 2]]
        }(this.api, this.localPlayerId, ee, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ee) {
        const {
          ghostCells: Qe
        } = this, [je, le, Me] = CQ(this.palette[Qe[ee + 3]]);
        return [Qe[ee], Qe[ee + 1], Qe[ee + 2], je, le, Me]
      }
    }

    function xj(ee, Qe) {
      return Qe % 4 !== 3
    }
    class Ej {
      constructor(ee) {
        this.api = ee, this.sent = !1
      }
      IK() {
        this.sent || ne.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Vj = je(3600),
      uj = je(42458);

    function Zj(ee, Qe, je) {
      const le = [255 * ee, 255 * Qe, 255 * je],
        [Me, ae, Re] = le.map((ee => ee + .4 * (255 - ee)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / uj.d,
        maxLifeTime: .55 / uj.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * uj.d * uj.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...le, 1],
          maxColor: [Me, ae, Re, 1]
        }, {
          timeFraction: 1,
          minColor: [...le, 0],
          maxColor: [Me, ae, Re, 0]
        }],
        blendMode: Vj.e.Standard
      }
    }
    const Dj = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / uj.d,
      maxLifeTime: .9 / uj.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * uj.d * uj.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Vj.e.OneOne
    };
    class el {
      constructor(ee, Qe) {
        this.api = ee, this.localPlayerId = Qe, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ee) {
        if (this.api.particlesEnabled())
          for (const [Qe, je, le, Me, ae, Re] of ee.slice(0, 3)) {
            const ee = `${Me},${ae},${Re}`;
            let ne = this.chips.get(ee);
            void 0 === ne && (ne = this.api.createParticles(Zj(Me, ae, Re), {
              pos: [Qe + .5, je + .5, le + .5]
            }), this.chips.set(ee, ne));
            for (let Qe = 0; Qe < 8; Qe++) this.setPoint(Qe, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            ne.emitPoints([Qe + .5, je + .5, le + .5], this.points, 8)
          }
      }
      layerDone(ee) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Qe = ee.length / 3;
        if (0 === Qe || !this.api.particlesEnabled()) return;
        const je = Math.min(Qe, 48),
          [le, Me, ae] = [ee[0] + .5, ee[1] + 1, ee[2] + .5];
        let Re = 0;
        for (let ne = 0; ne < je; ne++) {
          const Ye = 3 * Math.floor(ne * Qe / je);
          for (let Qe = 0; Qe < 2; Qe++) this.setPoint(Re++, ee[Ye] + Math.random() - le, ee[Ye + 1] + 1 - Me, ee[Ye + 2] + Math.random() - ae, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Dj, {
          pos: [le, Me, ae]
        }), this.sparkles.emitPoints([le, Me, ae], this.points, Re)
      }
      dispose() {
        var ee;
        for (const Qe of this.chips.values()) Qe.stop();
        this.chips.clear(), null === (ee = this.sparkles) || void 0 === ee || ee.stop(), this.sparkles = null
      }
      setPoint(ee, Qe, je, le, Me) {
        const ae = 4 * ee;
        this.points[ae] = Qe, this.points[ae + 1] = je, this.points[ae + 2] = le, this.points[ae + 3] = Me
      }
    }
    const Ql = "SpecialAction1",
      jl = "KeyY",
      ll = "KeyX";

    function Ml(ee) {
      let {
        placement: Qe
      } = ee;
      const je = (0, Ye.f)(XQ, Qe.getView()),
        {
          t: le
        } = (0, oe.F)(),
        {
          isTouchScreen: Me
        } = (0, ne.n)(["isTouchScreen"]),
        Re = (0, ae.useContext)(Se),
        Ke = null !== je,
        we = Ke && !je.blocked && !je.waiting;
      if ((0, pe.b)((ee => Ke && !ee.repeat && !(0, ce.isTypingInInput)() && !(0, Ae.q)() && !Me), (ee => {
          const je = function(ee, Qe, je) {
            if (ee === ll) return Qe.stop;
            if (ee === jl) return je ? Qe.build : Rl;
            return re.r[Ql].includes(ee) ? Qe.rotate : null
          }(ee.code, Qe, we);
          null !== je && (ee.stopPropagation(), je())
        })), !Ke) return null;
      let Ne = Me ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return je.blocked ? Ne = "plotsGame:placementOffPlot" : je.toClear > 0 ? Ne = "plotsGame:placementClear" : "placeSpot" !== Re.hint && "placeBuild" !== Re.hint || (Ne = null), (0, Je.jsx)(fe.e, {
        placement: "bottom",
        children: (0, Je.jsxs)("div", {
          ref: Re.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Je.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: le(te(je.id).displayName.translationKey)
          }), null !== Ne && (0, Je.jsx)("div", {
            className: ie()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: je.refusals > 0
            }),
            children: le(Ne)
          }, je.refusals), (0, Je.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Je.jsxs)(oj.i, {
              onClick: Qe.rotate,
              children: [(0, Je.jsx)(al, {
                noaAction: Ql
              }), le("plotsGame:placementRotate")]
            }), (0, Je.jsxs)(oj.T, {
              onClick: Qe.stop,
              children: [(0, Je.jsx)(al, {
                keyCode: ll
              }), le("general:cancel")]
            }), (0, Je.jsx)("span", {
              ref: Re.buildRef,
              className: ie()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Re.hint && we && Me
              }),
              children: (0, Je.jsxs)(oj.t, {
                disabled: !we,
                onClick: Qe.build,
                children: [(0, Je.jsx)(al, {
                  keyCode: jl
                }), le("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function al(ee) {
      return (0, Je.jsx)(me.b, {
        className: "PlotsPlacementKey",
        ...ee
      })
    }

    function Rl() {}
    var nl = je(3830),
      Yl = je(37294),
      rl = je(2434),
      ol = je(1486);
    const Kl = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function il(ee) {
      let {
        hud: Qe
      } = ee;
      const je = (0, Ye.f)(QQ, Qe.getPlot()),
        [le, Me] = (0, ae.useState)(null),
        Re = (0, Yl.m)(le);
      if ("none" === je[0]) return null;
      const [, ne, re, oe, Ke, Ae] = je;
      return (0, Je.jsx)("div", {
        className: ie()("PlotsPlotBannerContainer", {
          Below: Re
        }),
        children: (0, Je.jsx)(Al, {
          plotX: ne,
          plotZ: re,
          ownerName: oe,
          ownerId: Ke,
          relation: Ae,
          plaqueRef: Me
        }, `${ne},${re}`)
      })
    }

    function Al(ee) {
      var Qe, je;
      let {
        plotX: le,
        plotZ: Me,
        ownerName: ae,
        ownerId: Re,
        relation: ne,
        plaqueRef: Ye
      } = ee;
      const {
        t: re
      } = (0, oe.F)(), Ke = (0, rl.m)("hiddenPlayerNames"), Ae = (0, rl.m)("players"), we = null === Re ? null : null !== (Qe = null === (je = Ae.byId[Re]) || void 0 === je ? void 0 : je.cosmetics) && void 0 !== Qe ? Qe : null, fe = re("plotsGame:plotBannerCoords", {
        x: le,
        z: Me
      }), Pe = "own" === ne || null !== ae;
      return (0, Je.jsxs)("div", {
        ref: Ye,
        className: ie()("PlotsPlotBanner", {
          Own: "own" === ne,
          Shared: "shared" === ne
        }),
        role: "status",
        children: [(0, Je.jsxs)("span", {
          className: ie()("PlotsPlotBannerSeal", {
            Face: null !== we
          }),
          children: [null !== we && (0, Je.jsx)(nl.d, {
            cosmetics: we
          }), null === we && (0, Je.jsx)(Ne.e, {
            name: Kl[ne]
          })]
        }), (0, Je.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Je.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === ne && re("plotsGame:plotBannerYours"), "own" !== ne && null !== ae && re("plotsGame:plotBannerOwner", {
              name: (0, ol.g)(ae, Ke)
            }), !Pe && fe]
          }), Pe && (0, Je.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [fe, "shared" === ne && (0, Je.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: re("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const wl = function(ee, Qe, je, le) {
      let {
        localPlayerId: Me
      } = le;
      const ne = new MQ;
      let Ye = null,
        re = null,
        oe = null,
        Ke = null,
        ie = null,
        Ae = null;
      const we = [];
      return {
        onCreate: ee => {
          Ye = new el(ee, Me);
          const Qe = new eQ;
          re = new Xj(ee, Me, Ye, Qe), oe = new EQ(ee, Me), Ke = new qe(ee, oe), ie = new rj(ee, Me, re.nextCell), Ae = new Ej(ee), we.push((0, Re.T)((0, ae.createElement)(Rj, {
            hud: ne,
            guide: ie,
            tracker: Qe,
            placement: oe
          }, (0, ae.createElement)(il, {
            hud: ne
          }), (0, ae.createElement)(Ce, {
            journal: Ke
          }), (0, ae.createElement)(Qj, {
            placement: oe
          }), (0, ae.createElement)(Ml, {
            placement: oe
          })), {
            content: (0, ae.createElement)(Uj, {
              journal: Ke,
              hud: ne,
              guide: ie
            })
          }))
        },
        IK: () => {
          Ae.IK(), re.IK(), oe.IK(), Ke.IK()
        },
        onPlayerAttemptAltAction: (ee, Qe, je, le, Me, ae) => {
          if (null !== ae) return void re.holdPressOnEntity();
          const Re = void 0 === Qe ? null : [Qe, je, le];
          return re.attemptAltAction(Re)
        },
        onPlayerClickUp: () => {
          re.endPress()
        },
        onAfterRender: (ee, Qe) => {
          oe.afterRender(Qe), re.afterRender(Qe), ie.afterRender(Qe)
        },
        onClose: () => {
          for (const ee of we) ee();
          Ye.dispose(), re.dispose(), oe.dispose(), Ye = null, re = null, oe = null, Ke = null, ie = null, Ae = null
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          if ("plotsPlot" === ee) ne.receivePlot(Qe);
          else if ("plotsBlueprint" === ee) {
            const ee = Qe;
            re.WK(ee), oe.WK(ee)
          } else "plotsJournal" === ee ? Ke.WK(Qe) : "plotsJournalOpen" === ee ? Ke.openFromServer(Qe) : "plotsPreviewEnd" === ee ? oe.endFromServer() : "plotsGuide" === ee ? ne.receiveGuide(Qe) : "plotsGuideDone" === ee && ne.receiveGuideDone()
        }
      }
    }
  },
  42397: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne
    });
    var le = je(42391);
    const Me = 5,
      ae = [0, 0, 0],
      Re = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function ne(ee, Qe, je, ne, Ye, re) {
      let [oe, Ke, ie] = ne;
      const Ae = (oe + .5 - je[0]) ** 2 + (Ke - je[1]) ** 2 + (ie + .5 - je[2]) ** 2;
      let we = null;
      Ae <= re ** 2 && (ae[0] = oe + .5, ae[1] = Ke + Ye, ae[2] = ie + .5, we = Qe.projectWorldPosToViewport(ae));
      const fe = null !== we && we.x > -Me && we.x < 100 + Me && we.y > -Me && we.y < 100 + Me;
      return (0, le.e)(ee, !fe), fe ? (Re.x = we.x, Re.y = we.y, Re.distSq = Ae, Re) : null
    }
  },
  42458: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le,
      g: () => ae
    });
    const le = 1 / .6,
      Me = {
        kind: "smokePuff"
      };
    class ae {
      constructor(ee, Qe, je) {
        this.style = ee, this.capacity = Qe, this.half = je, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ee, Qe, je) {
        var le;
        let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (je === this.lastFrame) return !1;
        if (this.lastFrame = je, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ae = null !== (le = this.particles) && void 0 !== le ? le : this.make(ee, Qe, je);
        return ae && (ae.moveTo(Qe, this.half), ae.emit(Me)), !0
      }
      make(ee, Qe, je) {
        if (je - this.failedFrame < this.retryFrames && je >= this.failedFrame) return null;
        const ae = ee.createParticles(function(ee, Qe) {
          var je;
          const [
            [ae, Re, ne],
            [Ye, re, oe]
          ] = ee.colours, [Ke, ie] = "number" === typeof ee.alpha ? [ee.alpha, ee.alpha] : ee.alpha;
          return {
            texture: null !== (je = ee.texture) && void 0 !== je ? je : ee.soft ? Me : "square_particle",
            capacity: Qe,
            minLifeTime: ee.life[0] / le,
            maxLifeTime: ee.life[1] / le,
            minEmitPower: ee.power[0] * le,
            maxEmitPower: ee.power[1] * le,
            minSize: ee.size[0],
            maxSize: ee.size[1],
            emitRate: 0,
            gravity: [0, ee.lift * le * le, 0],
            dir1: [-ee.spread, 1, -ee.spread],
            dir2: [ee.spread, 1, ee.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ae, Re, ne, Ke],
              maxColor: [Ye, re, oe, ie]
            }, {
              timeFraction: 1,
              minColor: [ae, Re, ne, 0],
              maxColor: [Ye, re, oe, 0]
            }],
            blendMode: ee.blendMode
          }
        }(this.style, this.capacity), {
          pos: Qe,
          half: this.half
        });
        return ae.isLive() ? (this.retryFrames = 0, this.particles = ae, ae) : (ae.dispose(), this.failedFrame = je, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ee;
        null === (ee = this.particles) || void 0 === ee || ee.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43669: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      h: () => ne,
      j: () => Ye
    });
    const le = new Map,
      Me = [];

    function ae() {
      for (const ee of Me) ee()
    }

    function Re(ee) {
      var Qe;
      return le.set(ee, (null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : 0) + 1), ae(), () => {
        const Qe = le.get(ee) - 1;
        0 === Qe ? le.delete(ee) : le.set(ee, Qe), ae()
      }
    }

    function ne() {
      return [...le.keys()]
    }

    function Ye(ee) {
      Me.push(ee)
    }
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  },
  40695: (ee, Qe, je) => {
    je.d(Qe, {
      D: () => Fe,
      H: () => Je,
      J: () => We,
      K: () => Ce,
      O: () => qe,
      P: () => ye,
      d: () => Ye,
      h: () => Be,
      i: () => ne,
      m: () => Ue,
      q: () => ge,
      u: () => Se,
      y: () => Te,
      z: () => Le
    });
    var le = je(42);
    const Me = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ae = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Re = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ne = ae.filter((ee => "docsButton" !== ee)),
      Ye = Re.filter((ee => "aiHelperButton" !== ee)),
      re = "codeEditorTutorials",
      oe = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ke = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ie = null,
      Ae = null;
    const we = new Set,
      fe = new Set;
    let Ne = null;
    const Pe = new Set,
      me = new Set;

    function pe() {
      me.forEach((ee => {
        ee()
      }))
    }

    function ce() {
      if (!ie) {
        const ee = le.i.getItem(re);
        ie = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return ie
    }

    function ve(ee) {
      const Qe = ce();
      Qe[ee] || (ie = {
        ...Qe,
        [ee]: !0
      }, le.i.setItem(re, ie))
    }

    function Se(ee) {
      return "docsOverview" === ee ? ae : "aiHelperOverview" === ee ? Re : Ae ? Me[Ae] : []
    }

    function he(ee) {
      return ("worldCodeButton" !== ee || !ce().worldCodeIntroShown) && !Pe.has(ee)
    }

    function Ge(ee) {
      var Qe;
      return (null === (Qe = Ne) || void 0 === Qe ? void 0 : Qe.name) === ee ? Ne.stepsDone : we
    }

    function Fe(ee, Qe) {
      if (! function(ee) {
          return Ne ? Ne.name === ee : "welcome" === ee
        }(ee) || !he(Qe) || Ge(ee).has(Qe)) return !1;
      if (Ne) return !0;
      const je = oe[Qe];
      return je ? !ce()[je] || fe.has(Qe) : !ce()[Ke[ee]]
    }

    function ge(ee) {
      var Qe;
      return null !== (Qe = Se(ee).find((Qe => Fe(ee, Qe)))) && void 0 !== Qe ? Qe : null
    }

    function te(ee) {
      var Qe;
      ve(Ke[ee]), (null === (Qe = Ne) || void 0 === Qe ? void 0 : Qe.name) === ee && (Ne = null)
    }

    function Be(ee) {
      const Qe = (Ne ? [Ne.name] : ["welcome", "docsOverview"]).find((Qe => ge(Qe) === ee));
      if (!Qe) return;
      Ge(Qe).add(ee);
      const je = oe[ee];
      je && (ve(je), Ne || fe.add(ee)), null === ge(Qe) && te(Qe), pe()
    }

    function ze(ee, Qe) {
      const je = Se(ee),
        le = Ge(ee);
      for (let Me = je.indexOf(Qe) - 1; Me >= 0; Me--)
        if (le.has(je[Me]) && he(je[Me])) return je[Me];
      return null
    }

    function Le(ee, Qe) {
      return null !== ze(ee, Qe)
    }

    function Te(ee, Qe) {
      const je = ze(ee, Qe);
      je && (Ge(ee).delete(je), pe())
    }

    function Ue(ee) {
      te(ee), "welcome" === ee && Se("welcome").forEach((ee => {
        const Qe = oe[ee];
        Qe && ve(Qe)
      })), pe()
    }

    function qe(ee) {
      Ne = {
        name: ee,
        stepsDone: new Set
      }, pe()
    }

    function Je() {
      (Ne || 0 !== we.size || 0 !== fe.size) && (Ne = null, we.clear(), fe.clear(), pe())
    }

    function We(ee, Qe) {
      const je = Qe ? ee : Ae === ee ? null : Ae;
      je !== Ae && (Ae = je, pe())
    }

    function Ce(ee, Qe) {
      Pe.has(ee) === Qe && (Qe ? Pe.delete(ee) : Pe.add(ee), pe())
    }

    function ye(ee) {
      return me.add(ee), () => {
        me.delete(ee)
      }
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
  },
  42315: (ee, Qe, je) => {
    je.d(Qe, {
      D: () => Se,
      G: () => he,
      K: () => ve,
      N: () => ce,
      P: () => ie,
      Q: () => fe,
      U: () => Pe,
      Y: () => Me,
      e: () => oe,
      h: () => Ye,
      l: () => pe,
      p: () => re,
      s: () => ne,
      w: () => Re,
      x: () => ae,
      z: () => Ae
    });
    var le = je(11724);

    function Me(ee) {
      return Math.floor(ee).toLocaleString("en-US")
    }
    const ae = 2e3,
      Re = .005,
      ne = .001,
      Ye = 2,
      re = "Fluid Tank",
      oe = "Coolant Mixer",
      Ke = 144;

    function ie(ee) {
      const Qe = ee.split("|")[0];
      return (0, le.k)(Qe) ? Qe === le.e ? "cryo" : "water" : null
    }
    const Ae = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      we = 63;

    function fe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const je = Qe ? function(ee, Qe, je) {
        const le = Ae.findIndex((le => {
          let [Me, ae, Re] = le;
          return Me === ee && ae === Qe && Re === je
        }));
        return le < 0 ? 0 : 1 << le
      }(Qe[0], Qe[1], Qe[2]) : 0;
      return "maker" === ee ? {
        kind: ee,
        faces: je
      } : "user" === ee ? {
        kind: ee,
        faces: we & ~je
      } : {
        kind: ee,
        faces: we
      }
    }

    function Ne(ee) {
      return "pipe" === ee || "tank" === ee || "maker" === ee
    }

    function Pe(ee, Qe, je) {
      return 0 !== (ee.faces & 1 << je) && 0 !== (Qe.faces & 1 << (1 ^ je)) && (Ne(ee.kind) || Ne(Qe.kind))
    }
    const me = (ee, Qe, je, le) => ({
        input: ee,
        inputAmount: le,
        output: Qe,
        outputAmount: je
      }),
      pe = {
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
          recipes: [me("Uranium Grit", "Uranium Pellet", 1, 12), me("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [me("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ke,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ce(ee, Qe) {
      return 1e3 * (null !== Qe && void 0 !== Qe ? Qe : 0) / ee.opMs
    }

    function ve(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const je = ce(pe["Coolant Mixer"], Ke) * Qe;
      return ee <= 0 ? 0 : Math.ceil(ee / je - 1e-9)
    }
    const Se = "baf2Water",
      he = "baf2WaterRequest"
  },
  43661: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      i: () => Ke
    });
    var le = je(11649),
      Me = je(11670),
      ae = je(11682);
    const Re = [0, 0, 0, 1, 1, 1],
      ne = (0, Me.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Ye = (0, Me.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      re = (0, Me.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      oe = [0, 1, 2, 3].map((ee => (0, Me.e)((0, Me.n)([
        [3, 2, 0, 5, 7, 3]
      ], ee))));

    function Ke(ee) {
      const {
        BN: Qe,
        model: je,
        blockModel: Me,
        meta: Ke
      } = le.l[ee];
      return void 0 !== Qe ? Qe : "CentreCross" === je ? ne : null !== Me && void 0 !== Me && Me.startsWith("torch") ? Ke.halfblockPlacement === ae.b.side ? oe[Ke.rot - 1] : Ke.halfblockPlacement === ae.b.top ? re : Ye : Re
    }
  },
  42299: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Je,
      h: () => We
    });
    var le = je(11649),
      Me = je(11672);
    const ae = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Re = je(11686),
      ne = je(42094),
      Ye = je(11682);
    const re = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function oe(ee) {
      let [Qe, je] = ee;
      return [-je, Qe]
    }

    function Ke(ee, Qe) {
      return ee[0] === Qe[0] && ee[1] === Qe[1]
    }

    function ie(ee, Qe) {
      return ee[0] * Qe[0] + ee[1] * Qe[1] === 0
    }
    const Ae = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var we = je(11718);

    function fe(ee, Qe, je, le, Me) {
      return Qe < we.m || Qe >= we.m + we.o || Math.floor(ee / we.u) === Math.floor(le / we.u) && Math.floor(je / we.u) === Math.floor(Me / we.u)
    }
    const Ne = "Splitter",
      Pe = "Sorting Gate",
      me = new Set(we.K),
      pe = new Set([...we.K, "Belt Loader", "Fast Loader", Pe]),
      ce = new Set(we.r),
      ve = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Se(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = le.l[ee]) || void 0 === je ? void 0 : je.meta.rootName) && void 0 !== Qe ? Qe : ""
    }

    function he(ee) {
      return Se(ee) === we.d && (0, we.T)(le.l[ee].name)
    }
    var Ge = je(11678),
      Fe = je(11698);
    const ge = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function te(ee) {
      var Qe, je;
      const Me = null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.meta;
      return (null === Me || void 0 === Me ? void 0 : Me.rootName) !== Fe.i ? null : {
        rot: null !== (je = Me.rot) && void 0 !== je ? je : 1,
        half: (0, Fe.d)(Me.rootName, Me.metaStr)
      }
    }

    function Be(ee, Qe, je, le) {
      return te(ee(Qe, je, le))
    }

    function ze(ee, Qe) {
      return null !== Qe ? (0, Fe.c)(Fe.i, ee, Qe) : 1 === ee ? Fe.i : `${Fe.i}|meta|rot${ee}`
    }

    function Le(ee, Qe, je, le, Me) {
      let {
        rot: ae,
        half: Re
      } = Me;
      const [ne, Ye] = (0, Fe.g)(ae, Re), re = Be(ee, Qe + ne, je, le + Ye);
      return null !== re && re.rot === ae && re.half === Fe.j[Re]
    }
    var Te = je(11749);
    var Ue = je(42307);
    const qe = [new class {
      constructor() {
        this.reshapeOffsets = Ae
      }
      handles(ee) {
        var Qe;
        return "Stairs" === (null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.model)
      }
      affects(ee) {
        return this.handles(ee)
      }
      shape(ee, Qe, je, Me, ae) {
        const Re = this.stairsOf(ae),
          ne = this.cornerAt(ee, Qe, je, Me, Re),
          re = Re.half === Ye.b.top ? "top" : "bot";
        return (0, le.p)(`${le.l[ae].meta.rootName}|meta|rot${Re.rot}|${re}${null===ne?"":`|${ne}`}`)
      }
      stairsOf(ee) {
        const {
          rot: Qe,
          halfblockPlacement: je
        } = le.l[ee].meta;
        return {
          rot: Qe,
          half: je
        }
      }
      stairsAt(ee, Qe, je, le) {
        const Me = ee(Qe, je, le);
        return this.handles(Me) ? this.stairsOf(Me) : null
      }
      cornerAt(ee, Qe, je, le, Me) {
        let {
          rot: ae,
          half: Re
        } = Me;
        const ne = re[ae],
          Ye = Me => {
            let [ne, Ye] = Me;
            const re = this.stairsAt(ee, Qe + ne, je, le + Ye);
            return null !== re && re.rot === ae && re.half === Re
          },
          Ae = this.stairsAt(ee, Qe + ne[0], je, le + ne[1]);
        if (null !== Ae && Ae.half === Re) {
          const ee = re[Ae.rot];
          if (ie(ne, ee) && !Ye([-ee[0], -ee[1]])) return Ke(ee, oe(ne)) ? "outerLeft" : "outerRight"
        }
        const we = this.stairsAt(ee, Qe - ne[0], je, le - ne[1]);
        if (null !== we && we.half === Re) {
          const ee = re[we.rot];
          if (ie(ne, ee) && !Ye(ee)) return Ke(ee, oe(ne)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ae, this.rootIds = new Set(Me.g.map((ee => (0, le.p)(ee))))
      }
      handles(ee) {
        var Qe;
        const je = null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.meta;
        return void 0 !== je && this.rootIds.has(je.rootId)
      }
      affects(ee) {
        return this.handles(ee)
      }
      placedBy(ee) {
        return le.l[ee].meta.rootName === Me.p ? null : Me.p
      }
      shape(ee, Qe, je, ae, Re) {
        const {
          rootId: ne,
          rootName: Ye,
          rot: re
        } = le.l[Re].meta;
        let oe = 0;
        return Me.u[re].forEach(((Me, Re) => {
          var Ye;
          let [Ke, ie, Ae] = Me;
          const we = null === (Ye = le.l[ee(Qe + Ke, je + ie, ae + Ae)]) || void 0 === Ye ? void 0 : Ye.meta;
          (null === we || void 0 === we ? void 0 : we.rootId) === ne && we.rot === re && (oe |= 1 << Re)
        })), (0, le.p)((0, Me.e)(Ye, re, oe))
      }
    }, ...Re.b.map((ee => new ne.d(ee))), new class {
      constructor() {
        this.reshapeOffsets = ve
      }
      handles(ee) {
        const Qe = Se(ee);
        return me.has(Qe) || Qe === we.d
      }
      affects(ee) {
        const Qe = Se(ee);
        return pe.has(Qe) || ce.has(Qe) || Qe === Ne || Qe === we.d || void 0 !== we.b[Qe]
      }
      shape(ee, Qe, je, Me, ae, Re) {
        const {
          rootName: ne,
          rot: Ye
        } = le.l[ae].meta;
        return ne === we.d ? Re ? ae : function(ee, Qe, je, Me, ae) {
          const [Re, ne] = we.c[ae - 1];
          for (let Ye = 1; Ye <= we.H; Ye++) {
            const [re, oe] = [Qe - Re * Ye, Me - ne * Ye], Ke = ee(re, je, oe);
            if (Se(Ke) === we.d && le.l[Ke].meta.rot === ae && fe(Qe, je, Me, re, oe)) return (0, le.p)((0, we.X)(ae, !he(Ke)))
          }
          return (0, le.p)((0, we.X)(ae, !1))
        }(ee, Qe, je, Me, Ye) : (0, le.p)((0, we.L)(ne, Ye, function(ee, Qe, je, Me, ae) {
          const [Re, ne] = we.c[ae - 1], Ye = (ae, Re) => function(ee, Qe, je) {
            var Me;
            const ae = null === (Me = le.l[ee]) || void 0 === Me ? void 0 : Me.meta;
            if (!ae) return !1;
            const Re = ae.rootName,
              ne = pe.has(Re) || he(ee);
            if (!ne && !ce.has(Re) && Re !== Ne) return !1;
            const [Ye, re] = we.c[ae.rot - 1];
            if (ne && Ye === -Qe && re === -je) return !0;
            if (ce.has(Re)) return Ye === Qe && re === je;
            const oe = le.l[ee].name;
            return (Re === Ne ? (0, we.W)(oe, Ye, re) : Re === Pe ? [(0, we.O)(oe, Ye, re)] : []).some((ee => {
              let [le, Me] = ee;
              return le === -Qe && Me === -je
            }))
          }(ee(Qe + ae, je, Me + Re), ae, Re), re = ee(Qe - Re, je, Me - ne), oe = Se(re) === Ne && le.l[re].meta.rot === ae, Ke = 1 === we.b[Se(ee(Qe, je - 1, Me))] || -1 === we.b[Se(ee(Qe, je + 1, Me))];
          if (Ke || oe || Ye(-Re, -ne)) return null;
          const ie = Ye(-ne, Re),
            Ae = Ye(ne, -Re);
          if (ie === Ae) return null;
          return ie ? "turnLeft" : "turnRight"
        }(ee, Qe, je, Me, Ye)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = ge, this.rootId = (0, le.p)(Fe.i)
      }
      handles(ee) {
        var Qe;
        return (null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.meta.rootId) === this.rootId
      }
      affects(ee) {
        return this.handles(ee)
      }
      shape(ee, Qe, je, Me, ae, Re, ne) {
        const Ye = te(ae);
        return Re ? (0, le.p)(ze(Ye.rot, this.reshapedHalf(ee, Qe, je, Me, Ye))) : (0, le.p)(ze(Ye.rot, ne ? null : this.placedHalf(ee, Qe, je, Me, Ye.rot)))
      }
      placedHalf(ee, Qe, je, le, Me) {
        const [ae, Re] = Ge.b[Me];
        for (const [ne, Ye] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const re = Qe + Ye * ae,
            oe = le + Ye * Re,
            Ke = Be(ee, re, je, oe);
          if (null !== Ke && Ke.rot === Me && (null === Ke.half || !Le(ee, re, je, oe, Ke))) return ne
        }
        return null
      }
      reshapedHalf(ee, Qe, je, le, Me) {
        if (null !== Me.half && Le(ee, Qe, je, le, Me)) return Me.half;
        for (const ae of ["right", "left"]) {
          const [Re, ne] = (0, Fe.g)(Me.rot, ae), Ye = Be(ee, Qe + Re, je, le + ne);
          if (null !== Ye && Ye.rot === Me.rot && Ye.half === Fe.j[ae]) return ae
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ee) {
        var Qe;
        const je = null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.meta.rootId;
        return void 0 !== je && !0 === le.l[je].connectedTexture
      }
      affects() {
        return !1
      }
      shape(ee, Qe, je, Me, ae, Re, ne) {
        if (Re) return ae;
        const {
          rootId: Ye,
          rootName: re
        } = le.l[ae].meta;
        return ne ? (0, le.p)((0, Te.g)(re)) : Ye
      }
    }, new Ue.b];

    function Je(ee, Qe, je, le, Me) {
      let ae = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Re = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const ne of qe)
        if (ne.handles(Me)) return ne.shape(ee, Qe, je, le, Me, ae, Re);
      return Me
    }

    function We(ee) {
      for (const le of qe) {
        var Qe, je;
        if (le.handles(ee)) return null !== (Qe = null === (je = le.placedBy) || void 0 === je ? void 0 : je.call(le, ee)) && void 0 !== Qe ? Qe : null
      }
      return null
    }
  },
  42307: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Fe,
      f: () => ce,
      j: () => pe
    });
    var le = je(11649),
      Me = je(11662),
      ae = je(11724),
      Re = je(42315),
      ne = je(11718);
    const Ye = (0, Re.Q)("pipe"),
      re = (0, Re.Q)("tank"),
      oe = (0, Re.Q)("port"),
      Ke = "Reactor Port";

    function ie(ee, Qe, je) {
      const le = new Set([ae.i, ae.e, Ke, ...Qe, ...je, ...ee ? [Re.p] : []]);
      return {
        makers: new Set(Qe),
        roots: le
      }
    }
    const Ae = {
        water: ie(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Re.e]),
        cryo: ie(!1, [Re.e], [])
      },
      we = new Set([...Ae.water.roots, ...Ae.cryo.roots]),
      fe = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ne = Me.i.map((ee => fe[ee])),
      Pe = Ne.map((ee => {
        let [Qe, je, le] = ee;
        return Re.z.findIndex((ee => {
          let [Me, ae, Re] = ee;
          return Me === Qe && ae === je && Re === le
        }))
      }));

    function me(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const je = le.l[ee],
        Me = null === je || void 0 === je ? void 0 : je.meta.rootName,
        ie = Ae[Qe];
      if (!Me || !ie.roots.has(Me)) return null;
      if ((0, ae.k)(Me)) return (0, Re.P)(je.name) === Qe ? Ye : null;
      if (Me === Re.p) return re;
      if (Me === Ke) return je.name.endsWith("|Water") ? oe : null;
      const [we, fe] = ne.c[(je.meta.rot || 1) - 1];
      return (0, Re.Q)(ie.makers.has(Me) ? "maker" : "user", [-we, 0, -fe])
    }

    function pe(ee, Qe, je, Me) {
      let ae = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: ne
      } = Ae[ae];
      return Ne.some(((re, oe) => {
        var Ke, ie;
        let [Ae, we, fe] = re;
        const Ne = ee(Qe + Ae, je + we, Me + fe),
          pe = me(Ne, ae);
        return null !== pe && ne.has(null !== (Ke = null === (ie = le.l[Ne]) || void 0 === ie ? void 0 : ie.meta.rootName) && void 0 !== Ke ? Ke : "") && !(0, Re.U)(Ye, pe, Pe[oe])
      }))
    }

    function ce(ee) {
      const Qe = le.l[ee];
      return Qe ? (0, Re.P)(Qe.name) : null
    }
    let ve = null;

    function Se(ee) {
      if (!ve) {
        ve = new Map;
        for (const ee of ["water", "cryo"])
          for (let Qe = 0; Qe < 64; Qe++)
            for (const je of [!1, !0]) ve.set((0, ae.l)(ee, Qe, je), {
              HA: ee,
              mask: Qe,
              full: je
            })
      }
      return ve.get(ee)
    }
    const he = new Map(Array.from({
      length: ae.j + 1
    }, ((ee, Qe) => [(0, ae.o)(Qe), Qe])));

    function Ge(ee, Qe, je, Me, ae, Re) {
      return Ne.some(((ne, Ye) => {
        var re, oe, Ke;
        let [ie, Ae, we] = ne;
        if (0 === (Re >> Ye & 1)) return !1;
        const fe = null !== (re = null === (oe = le.l[ee(Qe + ie, je + Ae, Me + we)]) || void 0 === oe ? void 0 : oe.name) && void 0 !== re ? re : "",
          Ne = Se(fe);
        return Ne ? Ne.HA === ae && Ne.full : (null !== (Ke = function(ee) {
          var Qe;
          return null !== (Qe = he.get(ee)) && void 0 !== Qe ? Qe : null
        }(fe)) && void 0 !== Ke ? Ke : 0) > 0
      }))
    }
    class Fe {
      constructor() {
        this.reshapeOffsets = Ne
      }
      handles(ee) {
        return null !== ce(ee)
      }
      affects(ee) {
        var Qe, je;
        return we.has(null !== (Qe = null === (je = le.l[ee]) || void 0 === je ? void 0 : je.meta.rootName) && void 0 !== Qe ? Qe : "")
      }
      placedBy(ee) {
        var Qe;
        return (null === (Qe = le.l[ee]) || void 0 === Qe ? void 0 : Qe.meta.rootName) === ae.e ? ae.i : null
      }
      shape(ee, Qe, je, Me, ne, re) {
        var oe, Ke, ie;
        const Ae = null !== (oe = null === (Ke = le.l[ne]) || void 0 === Ke ? void 0 : Ke.name) && void 0 !== oe ? oe : "",
          we = re || Ae !== ae.i ? null !== (ie = (0, Re.P)(Ae)) && void 0 !== ie ? ie : "water" : function(ee, Qe, je, le) {
            return Ne.some(((Me, ae) => {
              let [ne, re, oe] = Me;
              const Ke = me(ee(Qe + ne, je + re, le + oe), "cryo");
              return null !== Ke && "port" !== Ke.kind && (0, Re.U)(Ye, Ke, Pe[ae])
            })) ? "cryo" : "water"
          }(ee, Qe, je, Me),
          fe = function(ee, Qe, je, le) {
            let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              ae = 0;
            return Ne.forEach(((ne, re) => {
              let [oe, Ke, ie] = ne;
              const Ae = me(ee(Qe + oe, je + Ke, le + ie), Me);
              Ae && (0, Re.U)(Ye, Ae, Pe[re]) && (ae |= 1 << re)
            })), ae
          }(ee, Qe, je, Me, we),
          pe = re ? function(ee) {
            var Qe;
            return !0 === (null === (Qe = Se(ee)) || void 0 === Qe ? void 0 : Qe.full)
          }(Ae) : Ge(ee, Qe, je, Me, we, fe);
        return (0, le.p)((0, ae.l)(we, fe, pe))
      }
    }
  },
  40704: (ee, Qe, je) => {
    function le(ee, Qe) {
      return null === ee || null === Qe ? ee === Qe : ee[0] === Qe[0] && ee[1] === Qe[1] && ee[2] === Qe[2]
    }

    function Me(ee) {
      return [ee[0] + .5, ee[1] + .5, ee[2] + .5]
    }
    je.d(Qe, {
      b: () => Me,
      d: () => le
    })
  },
  42047: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => le,
      f: () => ae
    });
    const le = ["Chest", "Loot Chest", "Moonstone Chest"],
      Me = [{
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

    function ae(ee) {
      return Me.find((Qe => Qe.exactMatch ? ee === Qe.name : ee.includes(Qe.name)))
    }
  },
  40737: (ee, Qe, je) => {
    function le(ee) {
      return ee.includes("Leaf Bed")
    }

    function Me(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !le(ee)
    }

    function ae(ee) {
      return ee.includes(" Strongbed")
    }

    function Re(ee) {
      return le(ee) || Me(ee) || ae(ee)
    }
    je.d(Qe, {
      d: () => Re,
      h: () => le,
      k: () => ae,
      o: () => Me
    })
  },
  40728: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => re
    });
    var le = je(40737),
      Me = je(11649);
    const ae = [],
      Re = [],
      ne = [],
      Ye = [];
    for (const oe of Object.keys(Me.s))(0, le.h)(oe) ? ae.push(oe) : (0, le.o)(oe) && Re.push(oe), (0, le.k)(oe) && ne.push(oe), (oe.includes(" Bed Head") || oe.includes(" Strongbed Head")) && Ye.push(oe);
    const re = {
      leafBeds: ae,
      woolBeds: Re,
      strongBeds: ne,
      beds: [...ae, ...Re, ...ne],
      bedHeads: Ye,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42476: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);