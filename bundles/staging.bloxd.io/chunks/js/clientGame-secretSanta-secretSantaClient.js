export const id = 30;
export const ids = [30];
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
  40220: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Be,
      e: () => Fe,
      g: () => ge,
      j: () => he,
      l: () => Ge
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(4449),
      ne = je(439),
      Ye = je(3888),
      re = je(5604),
      oe = je(28),
      Ke = je(2407),
      ie = je(42),
      Ae = je(2434),
      we = je(20),
      fe = je(2328),
      Ne = je(1704),
      Pe = je(11167),
      me = je(2366),
      pe = je(1412),
      ce = je(40228),
      ve = je(1515);
    const Se = 7e3;

    function he() {
      const {
        loadingOverlayVisible: ee,
        openInGameMenuName: Qe,
        openEverythingMenuName: je
      } = (0, we.n)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), le = (0, re.g)();
      return ee || null !== Qe || null !== je || le
    }

    function Ge(ee, Qe, je) {
      const Me = (0, le.useRef)(je);
      Me.current = je;
      const ae = (0, le.useRef)({
        card: ee,
        ms: 0
      });
      (0, le.useEffect)((() => {
        if (Qe || null === ee) return;
        ae.current.card !== ee && (ae.current = {
          card: ee,
          ms: 0
        });
        const je = ae.current,
          le = performance.now(),
          Re = setTimeout((() => {
            Me.current()
          }), Se - je.ms);
        return () => {
          clearTimeout(Re), je.ms += performance.now() - le
        }
      }), [Qe, ee])
    }
    const Fe = (0, le.memo)((function() {
      const {
        isTouchScreen: ee
      } = (0, we.n)(["isTouchScreen"]), Qe = (0, Ne.v)();
      (0, Re.e)();
      const je = (0, Ye.k)("showBasicMovementControls"),
        [Me, re] = (0, le.useState)("movement"),
        Ke = "movement" === Me,
        Ae = Qe && !1 !== je;
      (0, le.useEffect)((() => {
        "padActions" !== Me || Ae || re("done")
      }), [Me, Ae]);
      const fe = he();
      Ge("done" === Me ? null : Me, fe, (() => {
        re("movement" === Me && (0, Ne.k)() ? "padActions" : "done")
      }));
      const Pe = ie.i.getItem(ne.Rb) > 2,
        me = (!ee || Qe) && Ke && !1 !== je,
        pe = "padActions" === Me && Ae,
        Se = (0, le.useRef)(null);
      (0, ce.f)(!Pe && !fe && me, Se), (0, ce.f)(!Pe && !fe && pe);
      const Fe = !Pe && me;
      return (0, le.useEffect)((() => {
        Fe && !fe && oe.i.iK("controlsTutorialShown", "movement")
      }), [Fe, fe]), Pe ? (0, ve.jsx)(ze, {
        showingMovementControls: !1
      }) : (0, ve.jsxs)(ve.Fragment, {
        children: [me ? (0, ve.jsxs)("div", {
          ref: Se,
          className: ae()("ControlsTutorialDiv", {
            Covered: fe
          }),
          children: [(0, ve.jsx)(ge, {}), (0, ve.jsx)(Be, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, ve.jsx)(Be, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, pe && (0, ve.jsx)(te, {
          covered: fe
        }), (0, ve.jsx)(ze, {
          showingMovementControls: "done" !== Me
        })]
      })
    }));

    function ge() {
      const ee = (0, Ne.v)();
      return (0, ve.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ve.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ee && (0, ve.jsx)(fe.b, {
          noaAction: "forward"
        }), !ee && (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, ve.jsx)(fe.b, {
              noaAction: "forward"
            })
          }), (0, ve.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, ve.jsx)(fe.b, {
              noaAction: "left"
            }), (0, ve.jsx)(fe.b, {
              noaAction: "backward"
            }), (0, ve.jsx)(fe.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function te(ee) {
      let {
        covered: Qe
      } = ee;
      const {
        t: je
      } = (0, pe.F)(), le = (0, Ye.k)("useInventory");
      return (0, ve.jsxs)("div", {
        className: ae()("ControlsTutorialDiv", {
          Covered: Qe
        }),
        children: [(0, ve.jsx)(Be, {
          header: je("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, ve.jsx)(Be, {
          header: je("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== le && (0, ve.jsx)(Be, {
          header: je("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, ve.jsx)(Be, {
          header: je("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Be(ee) {
      let {
        header: Qe,
        noaAction: je
      } = ee;
      return (0, ve.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ve.jsx)("div", {
          className: "KeyHeader",
          children: Qe
        }), (0, ve.jsx)(fe.b, {
          noaAction: je
        })]
      })
    }

    function ze(ee) {
      let {
        showingMovementControls: Qe
      } = ee;
      const {
        isTouchScreen: je
      } = (0, we.n)(["isTouchScreen"]), Me = (0, Ne.v)(), ae = (0, me.d)("OpenShop"), [Re, ne] = (0, le.useState)(!1), re = `SeenShopControls|${(0,Ae.i)("connectedGame",(ee=>ee.gameNameWithVariation))}`, fe = () => (!(0, Ne.k)() || null !== (0, Pe.d)("OpenShop")) && !ie.i.getItem(re) && Ke.e.get("shopInfo") && !Qe, pe = () => (ne(!0), ie.i.setItem(re, !0), (0, Ne.k)() || oe.i.iK("showShopTouchTutorial"), setTimeout((() => {
        ne(!1)
      }), 7e3));
      (0, le.useEffect)((() => {
        let ee;
        const Qe = oe.i.subscribe("showShopTutorial", (() => {
          fe() && (ee = pe())
        }));
        return () => {
          clearTimeout(ee), oe.i.unsubscribe(Qe)
        }
      }), [Qe]);
      const ce = (0, le.useRef)();
      return (0, Ye.i)("currencyAmounts", (ee => {
        if (fe()) {
          let je = !1;
          const le = Ke.e.get("shopInfo");
          for (const Me in le) {
            for (const ae in le[Me].items) {
              var Qe;
              const Re = le[Me].items[ae];
              if (void 0 !== Re.currency && ee[Re.currency] && Re.cost <= ee[Re.currency].amount && (null === (Qe = Re.hidden) || void 0 === Qe || !Qe)) {
                je = !0;
                break
              }
            }
            if (je) break
          }
          je && (ce.current = pe())
        }
      })), (0, le.useEffect)((() => () => {
        clearTimeout(ce.current)
      }), [Qe]), !Re || Me && !ae ? null : (0, ve.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: je && !Me ? null : (0, ve.jsx)(Be, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40426: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      d: () => we,
      g: () => pe,
      k: () => Pe,
      l: () => me,
      o: () => Ne,
      s: () => Ae
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(40422),
      ne = je(28),
      Ye = je(3852),
      re = je(1805),
      oe = je(5546),
      Ke = je(40432),
      ie = je(1515);

    function Ae(ee, Qe) {
      const je = (0, le.useRef)(null);
      return (0, le.useLayoutEffect)((() => (Re.m.set(ee, je.current, Qe), () => {
        Re.m.set(ee, null)
      })), [ee, Qe]), je
    }
    const we = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      fe = (0, le.forwardRef)((function(ee, Qe) {
        let {
          slot: je,
          canvasZone: Me = !1,
          lit: Re = !1,
          label: Ye,
          className: re,
          children: Ke,
          ...Ae
        } = ee;
        return (0, le.useEffect)((() => (ne.i.iK(oe.d), () => {
          ne.i.iK(oe.d)
        })), []), (0, ie.jsx)("div", {
          ref: Qe,
          className: ae()("TouchKeyHit", `TouchSlot${je}`, re, {
            CanvasZone: Me
          }),
          ...Ae,
          children: (0, ie.jsxs)("div", {
            className: ae()("TouchKey", {
              Lit: Re,
              Labelled: void 0 !== Ye
            }),
            children: [Ke, void 0 !== Ye && (0, ie.jsx)("span", {
              className: "TouchKeyLabel",
              children: Ye
            })]
          })
        })
      }));

    function Ne(ee, Qe) {
      (0, le.useEffect)((() => () => {
        Qe.current && (Qe.current = !1, (0, Ye.B)(ee, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Pe(ee) {
      const Qe = Qe => je => {
        (0, re.h)(je.currentTarget, Qe), ee(Qe, je.nativeEvent)
      };
      return {
        onPointerDown: Qe(!0),
        onPointerUp: Qe(!1),
        onPointerCancel: Qe(!1)
      }
    }

    function me(ee, Qe) {
      const je = (0, le.useRef)(!1);
      Ne(ee, je);
      const Me = (0, le.useRef)(null),
        ae = (Qe, le) => {
          Qe && je.current && (0, Ye.B)(ee, !1, le), je.current = Qe, (0, Ye.B)(ee, Qe, le)
        },
        Re = () => {
          je.current && (Me.current && (0, re.h)(Me.current, !1), ae(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, le.useEffect)((() => {
        Qe || Re()
      }), [Qe]);
      const ne = (0, Ke.e)(Re, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Me,
        handlers: {
          ...ne,
          ...Pe(ae)
        }
      }
    }

    function pe(ee, Qe) {
      return ee.filter((ee => null !== ee)).slice(0, Qe.length).map(((ee, je) => {
        const Me = Qe[je];
        return (0, ie.jsx)(le.Fragment, {
          children: ee.render(Me)
        }, `${ee.id}:${Me}`)
      }))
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
  40228: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      f: () => ne,
      g: () => re
    });
    var le = je(69);
    const Me = new Set,
      ae = new Set;

    function Re() {
      for (const ee of ae) ee()
    }

    function ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, le.useEffect)((() => ee ? function() {
        const ee = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Me.add(ee), Re(), () => {
          Me.delete(ee) && Re()
        }
      }(Qe) : void 0), [ee, Qe]), (0, le.useEffect)((() => {
        ee && Re()
      }), [ee, je])
    }

    function Ye() {
      const ee = [];
      for (const {
          element: je
        }
        of Me) {
        var Qe;
        if (null === je) return {
          anywhere: !0,
          boxes: []
        };
        const le = null === (Qe = je.current) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect();
        le && le.width > 0 && ee.push(le)
      }
      return {
        anywhere: !1,
        boxes: ee
      }
    }

    function re(ee) {
      return ae.add(ee), () => {
        ae.delete(ee)
      }
    }
  },
  40432: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    var le = je(69);
    const Me = new Set;

    function ae(ee) {
      const Qe = new Set(Array.from(ee.touches, (ee => ee.identifier)));
      for (const je of Me) {
        for (const ee of je.ids) Qe.has(ee) || je.ids.delete(ee);
        if (0 === je.ids.size) {
          Me.delete(je);
          je.pressesOnPointerDown && "touchstart" === ee.type && Array.from(ee.changedTouches).some((ee => ee.target instanceof Node && je.element.contains(ee.target))) || je.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const ne of ["touchstart", "touchmove"]) window.addEventListener(ne, ae, {
        capture: !0,
        passive: !0
      });

    function Re(ee) {
      let {
        pressesOnPointerDown: Qe = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const je = (0, le.useRef)(ee);
      je.current = ee;
      const ae = (0, le.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Qe,
        release: () => {
          je.current()
        }
      });
      (0, le.useEffect)((() => {
        const ee = ae.current;
        return () => {
          Me.delete(ee), ee.ids.clear()
        }
      }), []);
      const Re = ee => {
        const Qe = ae.current;
        for (const je of Array.from(ee.changedTouches)) Qe.ids.delete(je.identifier);
        0 === Qe.ids.size && Me.delete(Qe)
      };
      return {
        onTouchStart: ee => {
          const Qe = ae.current;
          Qe.element = ee.currentTarget;
          for (const je of Array.from(ee.changedTouches)) je.target instanceof Node && ee.currentTarget.contains(je.target) && Qe.ids.add(je.identifier);
          Qe.ids.size > 0 && Me.add(Qe)
        },
        onTouchEnd: Re,
        onTouchCancel: Re
      }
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
  11167: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      g: () => re,
      j: () => Ke,
      m: () => oe,
      n: () => Ye,
      p: () => Ae
    });
    var le = je(28),
      Me = je(2375),
      ae = je(1726),
      Re = je(1704);
    const ne = ee => {
        var Qe, je;
        return (0, Re.k)() && null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getGlyphForNoaAction(ee)) && void 0 !== Qe ? Qe : null
      },
      Ye = "controllerGlyph:",
      re = ee => {
        var Qe, je;
        return null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getPadGlyphIconName(ee)) && void 0 !== Qe ? Qe : `${Ye}xbox/${ee}`
      },
      oe = ee => ee.startsWith(Ye),
      Ke = ee => {
        var Qe, je;
        return oe(ee) && null !== (Qe = null === (je = (0, ae.f)()) || void 0 === je ? void 0 : je.getPadGlyphIconUrl(ee)) && void 0 !== Qe ? Qe : null
      },
      ie = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Re.c, Me.f, Me.e],
      Ae = ee => {
        const Qe = ie.map((Qe => le.i.subscribe(Qe, ee)));
        return () => {
          for (const ee of Qe) le.i.unsubscribe(ee)
        }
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
  42439: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      c: () => Me
    });
    var le = je(450);
    const Me = (0, le.Kb)([0, 0, -1]),
      ae = [{
        name: "S",
        bearing: (0, le.Kb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, le.Kb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Me
      }, {
        name: "W",
        bearing: (0, le.Kb)([1, 0, 0])
      }]
  },
  42434: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me,
      f: () => ae
    });
    var le = je(42439);

    function Me(ee, Qe, je) {
      return [100 * (je.mapMaxX - ee) / (je.mapMaxX - je.mapMinX), 100 * (Qe - je.mapMinZ) / (je.mapMaxZ - je.mapMinZ)]
    }

    function ae(ee, Qe, je, ae) {
      const [Re, ne] = Me(ee, Qe, ae), Ye = le.c - je;
      return {
        rotation: Ye,
        transform: `rotate(${Ye}rad) translate(-${Re}%, -${ne}%)`
      }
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
  43632: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(117);
    class Me {
      constructor(ee, Qe) {
        this.api = ee, this.style = Qe, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, le.isMobile)() ? Qe.touch : Qe.desktop;
        const {
          half: je,
          low: Me,
          high: ae
        } = Qe.box;
        this.boxHalfExtents = [je, (ae - Me) / 2, je]
      }
      onAfterRender(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const je = performance.now(),
          le = 0 === this.lastMs ? 0 : Math.min(je - this.lastMs, 250) / 1e3;
        this.lastMs = je;
        const {
          half: Me,
          low: ae,
          high: Re
        } = this.style.box, ne = Math.hypot(ee[0] - this.last[0], ee[1] - this.last[1], ee[2] - this.last[2]) > Me;
        if (this.last[0] = ee[0], this.last[1] = ee[1], this.last[2] = ee[2], ne && this.dispose(), (ne || je >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = je + 250, this.roofed = this.hasRoof(ee)), !this.api.particlesEnabled()) return void this.dispose();
        const Ye = this.tier.perS * Qe;
        if (this.roofed || Ye <= 0) return void(this.budget = 0);
        const re = this.at;
        let oe;
        re[0] = ee[0], re[1] = ee[1] + (ae + Re) / 2, re[2] = ee[2], this.system ? (this.budget = Math.min(this.budget + Ye * le, Ye / 4), oe = Math.floor(this.budget), this.budget -= oe) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: re,
          half: this.boxHalfExtents
        }), oe = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), oe > 0 && (this.system.moveTo(re, this.boxHalfExtents), this.system.emit(oe))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ee;
        null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
      }
      hasRoof(ee) {
        let [Qe, je, le] = ee;
        const Me = Math.floor(Qe),
          ae = Math.floor(le);
        let Re = 0;
        for (let ne = Math.floor(je) + 1; ne <= Math.floor(je) + this.style.box.high; ne++)
          if (Re = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Me, ne, ae)) ? Re + 1 : 0, Re >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43635: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      h: () => Ye
    });
    var le = je(3600),
      Me = je(42458);

    function ae(ee, Qe, je, le) {
      let [Me, ae, Re] = ee;
      return [{
        timeFraction: 0,
        minColor: [Me, ae, Re, 0]
      }, {
        timeFraction: je,
        minColor: [Me, ae, Re, Qe]
      }, {
        timeFraction: le,
        minColor: [Me, ae, Re, Qe]
      }, {
        timeFraction: 1,
        minColor: [Me, ae, Re, 0]
      }]
    }
    const Re = [8, 12],
      ne = .3,
      Ye = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: Re[0] / Me.d,
          maxLifeTime: Re[1] / Me.d,
          minEmitPower: 1.1 * Me.d * .8,
          maxEmitPower: 1.1 * Me.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ne, -1, ne],
          colorGradients: ae([245, 250, 255], .9, .12, .85),
          blendMode: le.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      re = [.9, 1.2],
      oe = [.04, .1],
      Ke = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: re[0] / Me.d,
          maxLifeTime: re[1] / Me.d,
          minEmitPower: 14 * Me.d * .9,
          maxEmitPower: 14 * Me.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [oe[0], -1, oe[0]],
          dir2: [oe[1], -1, oe[1]],
          colorGradients: ae([190, 210, 235], .6, .08, .9),
          blendMode: le.e.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  40422: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      i: () => ie,
      m: () => Pe,
      q: () => re
    });
    var le = je(20),
      Me = je(3845),
      ae = je(3852),
      Re = je(3861),
      ne = je(4005),
      Ye = je(28);

    function re(ee, Qe) {
      return (!(0, Re.c)() || 0 === ee && 0 === Qe) && (0, ae.z)(Me.h.Joystick, 0, ee, Qe, 0)
    }
    const oe = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function Ke(ee) {
      return ee.classList.contains("TouchKeyHit") && Ae() ? null : ee.firstElementChild
    }

    function ie(ee) {
      return ee.classList.contains("TouchKeyHit") && !ee.classList.contains("CanvasZone") ? {
        whole: !Ae(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: we(Ke(ee))
      }
    }

    function Ae() {
      return document.documentElement.classList.contains(ne.k)
    }

    function we(ee) {
      return !(ee instanceof HTMLElement) || ee.offsetWidth <= 0 || ee.offsetHeight <= 0 ? null : {
        width: ee.offsetWidth,
        height: ee.offsetHeight
      }
    }

    function fe(ee, Qe) {
      const je = ee => Math.min(65535, Math.round(4 * ee));
      return (je(ee) | je(Qe) << 16) >>> 0
    }

    function Ne(ee) {
      return {
        x: ee.left + ee.width / 2,
        y: ee.top + ee.height / 2,
        radius: Math.min(ee.width, ee.height) / 2
      }
    }
    const Pe = new class {
      constructor(ee) {
        this.write = ee, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        Qe ? this.elements.set(ee, {
          element: Qe,
          hidden: je
        }) : this.elements.delete(ee), this.measureOne(ee)
      }
      measure() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = ee.left, this.canvasTop = ee.top;
        for (const Qe of this.elements.keys()) this.measureOne(Qe)
      }
      hitZone(ee, Qe) {
        let je = null,
          le = 1;
        for (const Me of this.elements.keys()) {
          const ae = this.shown(Me);
          if (!ae) continue;
          const {
            rect: Re,
            element: ne
          } = ae, Ye = Ne(Re), re = Math.max(0, Re.width / 2 - Ye.radius), oe = Math.max(0, Re.height / 2 - Ye.radius), ie = Math.max(0, Math.abs(ee - Ye.x) - re), Ae = Math.max(0, Math.abs(Qe - Ye.y) - oe), fe = ne.firstElementChild;
          let Pe = Math.hypot(ie, Ae) / Ye.radius;
          const me = we(Ke(ne));
          me && (Pe = Math.min(Pe, Math.max(2 * Math.abs(ee - Ye.x) / me.width, 2 * Math.abs(Qe - Ye.y) / me.height))), Pe < le && (je = {
            code: Me,
            element: ne,
            key: fe,
            ...Ye
          }, le = Pe)
        }
        return je
      }
      measureOne(ee) {
        const Qe = this.shown(ee);
        if (!Qe) return void this.write(Me.h.TouchZone, ee, 0, 0, 0);
        const {
          rect: je,
          element: le
        } = Qe, ae = Ne(je);
        this.write(Me.h.TouchZone, ee, ae.x - this.canvasLeft, ae.y - this.canvasTop, fe(je.width, je.height));
        const Re = we(Ke(le));
        this.write(Me.h.TouchZone, 256 | ee, 0, 0, Re ? fe(Re.width, Re.height) : 0)
      }
      shown(ee) {
        const Qe = this.elements.get(ee),
          je = le.d.get("worldPanelHud");
        if (!Qe || Qe.hidden || "none" === je) return null;
        const Me = Qe.element.getBoundingClientRect();
        return Me.width <= 0 || Me.height <= 0 ? null : {
          rect: Me,
          element: Qe.element
        }
      }
    }(ae.z);
    (0, Ye.k)(ne.e, (() => {
      Pe.measure()
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);