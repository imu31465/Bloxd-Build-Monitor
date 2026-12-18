export const id = 332;
export const ids = [332];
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
  41811: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ke,
      f: () => Ke,
      i: () => ze,
      l: () => Ze,
      p: () => je
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(5008),
      te = Ne(449),
      le = Ne(4262),
      se = Ne(6473),
      Qe = Ne(29),
      xe = Ne(2676),
      Re = Ne(37),
      Le = Ne(2705),
      me = Ne(23),
      he = Ne(2614),
      ue = Ne(1889),
      He = Ne(12843),
      Xe = Ne(2632),
      de = Ne(1535),
      Ve = Ne(41814),
      Fe = Ne(1411);
    const Se = 7e3;

    function Ze() {
      const {
        loadingOverlayVisible: ee,
        menuStack: Pe
      } = (0, me.m)(["loadingOverlayVisible", "menuStack"]), Ne = (0, se.d)();
      return ee || Pe.length > 0 || Ne
    }

    function je(ee, Pe, Ne) {
      const qe = (0, Me.useRef)(Ne);
      qe.current = Ne;
      const ye = (0, Me.useRef)({
        card: ee,
        ms: 0
      });
      (0, Me.useEffect)((() => {
        if (Pe || null === ee) return;
        ye.current.card !== ee && (ye.current = {
          card: ee,
          ms: 0
        });
        const Ne = ye.current,
          Me = performance.now(),
          Ye = setTimeout((() => {
            qe.current()
          }), Se - Ne.ms);
        return () => {
          clearTimeout(Ye), Ne.ms += performance.now() - Me
        }
      }), [Pe, ee])
    }
    const Ke = (0, Me.memo)((function() {
      const {
        isTouchScreen: ee
      } = (0, me.m)(["isTouchScreen"]), Pe = (0, ue.v)();
      (0, Ye.d)();
      const Ne = (0, le.j)("showBasicMovementControls"),
        [qe, se] = (0, Me.useState)("movement"),
        xe = "movement" === qe,
        Le = Pe && !1 !== Ne;
      (0, Me.useEffect)((() => {
        "padActions" !== qe || Le || se("done")
      }), [qe, Le]);
      const he = Ze();
      je("done" === qe ? null : qe, he, (() => {
        se("movement" === qe && (0, ue.j)() ? "padActions" : "done")
      }));
      const He = Re.k.getItem(te.Eb) > 2,
        Xe = (!ee || Pe) && xe && !1 !== Ne,
        de = "padActions" === qe && Le,
        Se = (0, Me.useRef)(null);
      (0, Ve.f)(!He && !he && Xe, Se), (0, Ve.f)(!He && !he && de);
      const Ke = !He && Xe;
      return (0, Me.useEffect)((() => {
        Ke && !he && Qe.l.Dx("controlsTutorialShown", "movement")
      }), [Ke, he]), He ? (0, Fe.jsx)(De, {
        showingMovementControls: !1
      }) : (0, Fe.jsxs)(Fe.Fragment, {
        children: [Xe ? (0, Fe.jsxs)("div", {
          ref: Se,
          className: ye()("ControlsTutorialDiv", {
            Covered: he
          }),
          children: [(0, Fe.jsx)(ze, {}), (0, Fe.jsx)(ke, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Fe.jsx)(ke, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, de && (0, Fe.jsx)(We, {
          covered: he
        }), (0, Fe.jsx)(De, {
          showingMovementControls: "done" !== qe
        })]
      })
    }));

    function ze() {
      const ee = (0, ue.v)();
      return (0, Fe.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Fe.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ee && (0, Fe.jsx)(he.e, {
          noaAction: "forward"
        }), !ee && (0, Fe.jsxs)(Fe.Fragment, {
          children: [(0, Fe.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Fe.jsx)(he.e, {
              noaAction: "forward"
            })
          }), (0, Fe.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Fe.jsx)(he.e, {
              noaAction: "left"
            }), (0, Fe.jsx)(he.e, {
              noaAction: "backward"
            }), (0, Fe.jsx)(he.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function We(ee) {
      let {
        covered: Pe
      } = ee;
      const {
        t: Ne
      } = (0, de.D)(), Me = (0, le.j)("useInventory");
      return (0, Fe.jsxs)("div", {
        className: ye()("ControlsTutorialDiv", {
          Covered: Pe
        }),
        children: [(0, Fe.jsx)(ke, {
          header: Ne("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Fe.jsx)(ke, {
          header: Ne("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Me && (0, Fe.jsx)(ke, {
          header: Ne("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Fe.jsx)(ke, {
          header: Ne("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ke(ee) {
      let {
        header: Pe,
        noaAction: Ne
      } = ee;
      return (0, Fe.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Fe.jsx)("div", {
          className: "KeyHeader",
          children: Pe
        }), (0, Fe.jsx)(he.e, {
          noaAction: Ne
        })]
      })
    }

    function De(ee) {
      let {
        showingMovementControls: Pe
      } = ee;
      const {
        isTouchScreen: Ne
      } = (0, me.m)(["isTouchScreen"]), qe = (0, ue.v)(), ye = (0, Xe.c)("OpenShop"), [Ye, te] = (0, Me.useState)(!1), se = `SeenShopControls|${(0,Le.i)("connectedGame",(ee=>ee.gameNameWithVariation))}`, he = () => (!(0, ue.j)() || null !== (0, He.d)("OpenShop")) && !Re.k.getItem(se) && xe.b.get("shopInfo") && !Pe, de = () => (te(!0), Re.k.setItem(se, !0), (0, ue.j)() || Qe.l.Dx("showShopTouchTutorial"), setTimeout((() => {
        te(!1)
      }), 7e3));
      (0, Me.useEffect)((() => {
        let ee;
        const Pe = Qe.l.subscribe("showShopTutorial", (() => {
          he() && (ee = de())
        }));
        return () => {
          clearTimeout(ee), Qe.l.unsubscribe(Pe)
        }
      }), [Pe]);
      const Ve = (0, Me.useRef)();
      return (0, le.h)("currencyAmounts", (ee => {
        if (he()) {
          let Ne = !1;
          const Me = xe.b.get("shopInfo");
          for (const qe in Me) {
            for (const ye in Me[qe].items) {
              var Pe;
              const Ye = Me[qe].items[ye];
              if (void 0 !== Ye.currency && ee[Ye.currency] && Ye.cost <= ee[Ye.currency].amount && (null === (Pe = Ye.hidden) || void 0 === Pe || !Pe)) {
                Ne = !0;
                break
              }
            }
            if (Ne) break
          }
          Ne && (Ve.current = de())
        }
      })), (0, Me.useEffect)((() => () => {
        clearTimeout(Ve.current)
      }), [Pe]), !Ye || qe && !ye ? null : (0, Fe.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Ne && !qe ? null : (0, Fe.jsx)(ke, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41970: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => he,
      c: () => me,
      f: () => de,
      h: () => He,
      i: () => Xe,
      j: () => ue,
      k: () => Le
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(41968),
      te = Ne(29),
      le = Ne(4231),
      se = Ne(1632),
      Qe = Ne(6426),
      xe = Ne(41976),
      Re = Ne(1411);

    function Le(ee, Pe) {
      const Ne = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => (Ye.j.set(ee, Ne.current, Pe), () => {
        Ye.j.set(ee, null)
      })), [ee, Pe]), Ne
    }
    const me = {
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
      he = (0, Me.forwardRef)((function(ee, Pe) {
        let {
          slot: Ne,
          canvasZone: qe = !1,
          lit: Ye = !1,
          label: le,
          className: se,
          children: xe,
          ...Le
        } = ee;
        return (0, Me.useEffect)((() => (te.l.Dx(Qe.e), () => {
          te.l.Dx(Qe.e)
        })), []), (0, Re.jsx)("div", {
          ref: Pe,
          className: ye()("TouchKeyHit", `TouchSlot${Ne}`, se, {
            CanvasZone: qe
          }),
          ...Le,
          children: (0, Re.jsxs)("div", {
            className: ye()("TouchKey", {
              Lit: Ye,
              Labelled: void 0 !== le
            }),
            children: [xe, void 0 !== le && (0, Re.jsx)("span", {
              className: "TouchKeyLabel",
              children: le
            })]
          })
        })
      }));

    function ue(ee, Pe) {
      (0, Me.useEffect)((() => () => {
        Pe.current && (Pe.current = !1, (0, le.x)(ee, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function He(ee) {
      const Pe = Pe => Ne => {
        (0, se.g)(Ne.currentTarget, Pe), ee(Pe, Ne.nativeEvent)
      };
      return {
        onPointerDown: Pe(!0),
        onPointerUp: Pe(!1),
        onPointerCancel: Pe(!1)
      }
    }

    function Xe(ee, Pe) {
      const Ne = (0, Me.useRef)(!1);
      ue(ee, Ne);
      const qe = (0, Me.useRef)(null),
        ye = (Pe, Me) => {
          Pe && Ne.current && (0, le.x)(ee, !1, Me), Ne.current = Pe, (0, le.x)(ee, Pe, Me)
        },
        Ye = () => {
          Ne.current && (qe.current && (0, se.g)(qe.current, !1), ye(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Me.useEffect)((() => {
        Pe || Ye()
      }), [Pe]);
      const te = (0, xe.b)(Ye, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: qe,
        handlers: {
          ...te,
          ...He(ye)
        }
      }
    }

    function de(ee, Pe) {
      return ee.filter((ee => null !== ee)).slice(0, Pe.length).map(((ee, Ne) => {
        const qe = Pe[Ne];
        return (0, Re.jsx)(Me.Fragment, {
          children: ee.render(qe)
        }, `${ee.id}:${qe}`)
      }))
    }
  },
  41814: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      f: () => te,
      g: () => se
    });
    var Me = Ne(64);
    const qe = new Set,
      ye = new Set;

    function Ye() {
      for (const ee of ye) ee()
    }

    function te(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Me.useEffect)((() => ee ? function() {
        const ee = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return qe.add(ee), Ye(), () => {
          qe.delete(ee) && Ye()
        }
      }(Pe) : void 0), [ee, Pe]), (0, Me.useEffect)((() => {
        ee && Ye()
      }), [ee, Ne])
    }

    function le() {
      const ee = [];
      for (const {
          element: Ne
        }
        of qe) {
        var Pe;
        if (null === Ne) return {
          anywhere: !0,
          boxes: []
        };
        const Me = null === (Pe = Ne.current) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
        Me && Me.width > 0 && ee.push(Me)
      }
      return {
        anywhere: !1,
        boxes: ee
      }
    }

    function se(ee) {
      return ye.add(ee), () => {
        ye.delete(ee)
      }
    }
  },
  41976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye
    });
    var Me = Ne(64);
    const qe = new Set;

    function ye(ee) {
      const Pe = new Set(Array.from(ee.touches, (ee => ee.identifier)));
      for (const Ne of qe) {
        for (const ee of Ne.ids) Pe.has(ee) || Ne.ids.delete(ee);
        if (0 === Ne.ids.size) {
          qe.delete(Ne);
          Ne.pressesOnPointerDown && "touchstart" === ee.type && Array.from(ee.changedTouches).some((ee => ee.target instanceof Node && Ne.element.contains(ee.target))) || Ne.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const te of ["touchstart", "touchmove"]) window.addEventListener(te, ye, {
        capture: !0,
        passive: !0
      });

    function Ye(ee) {
      let {
        pressesOnPointerDown: Pe = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ne = (0, Me.useRef)(ee);
      Ne.current = ee;
      const ye = (0, Me.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: Pe,
        release: () => {
          Ne.current()
        }
      });
      (0, Me.useEffect)((() => {
        const ee = ye.current;
        return () => {
          qe.delete(ee), ee.ids.clear()
        }
      }), []);
      const Ye = ee => {
        const Pe = ye.current;
        for (const Ne of Array.from(ee.changedTouches)) Pe.ids.delete(Ne.identifier);
        0 === Pe.ids.size && qe.delete(Pe)
      };
      return {
        onTouchStart: ee => {
          const Pe = ye.current;
          Pe.element = ee.currentTarget;
          for (const Ne of Array.from(ee.changedTouches)) Ne.target instanceof Node && ee.currentTarget.contains(Ne.target) && Pe.ids.add(Ne.identifier);
          Pe.ids.size > 0 && qe.add(Pe)
        },
        onTouchEnd: Ye,
        onTouchCancel: Ye
      }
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
  42015: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => qe,
      j: () => ye
    });
    var Me = Ne(64);

    function qe(ee) {
      return te(ee, le)
    }

    function ye(ee) {
      return te(ee, se)
    }

    function Ye(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function te(ee, Pe) {
      const [, Ne] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        if (0 === ee) return;
        const Me = window.setInterval((() => {
          const Me = Pe(ee);
          Ne((Pe => (null === Pe || void 0 === Pe ? void 0 : Pe.endsAt) === ee && Pe.value === Me ? Pe : {
            endsAt: ee,
            value: Me
          }))
        }), 250);
        return () => {
          window.clearInterval(Me)
        }
      }), [ee, Pe]), Pe(ee)
    }

    function le(ee) {
      return (ee - performance.now()) / 1e3
    }

    function se(ee) {
      return Math.max(0, Math.ceil(le(ee)))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);