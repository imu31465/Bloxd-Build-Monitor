export const id = 330;
export const ids = [330];
export const modules = {
  42458: (II, JI, iI) => {
    iI.d(JI, {
      d: () => LI,
      f: () => HI,
      i: () => eI,
      l: () => hI,
      p: () => kI,
      s: () => qI,
      v: () => XI
    });
    var pI = iI(39038),
      rI = iI(4411),
      mI = iI(4420),
      EI = iI(12267),
      gI = iI(2002),
      wI = iI(6727),
      MI = iI(66),
      uI = iI(88),
      xI = iI(1453);

    function kI() {
      var II;
      return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
        children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
      })
    }

    function eI(II) {
      var JI;
      let {
        show: iI
      } = II;
      (0, gI.h)(rI.d, (0, rI.C)());
      const wI = null === (JI = (0, rI.C)()) || void 0 === JI ? void 0 : JI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
      }), [iI, wI]), (0, MI.useEffect)((() => iI ? (0, EI.g)(mI.y, mI.g) : void 0), [iI]), (0, xI.jsx)(pI.e, {
        showing: iI,
        globallyUniqueKey: "clientGameMenu",
        children: null === wI || void 0 === wI ? void 0 : wI.content
      })
    }
    const PI = new Map;

    function DI(II) {
      let JI = PI.get(II);
      return JI || (JI = new wI.d, PI.set(II, JI)), JI
    }

    function LI(II) {
      let {
        placement: JI = "bottom"
      } = II;
      const iI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => DI(JI).claim(iI.current)), [JI]), (0, xI.jsx)("div", {
        ref: iI,
        id: `clientGameHud-${JI}`,
        style: {
          display: "contents"
        }
      })
    }

    function XI(II) {
      return (0, wI.g)(DI(II))
    }

    function HI(II) {
      let {
        children: JI,
        placement: iI = "bottom"
      } = II;
      const pI = XI(iI);
      return pI ? (0, uI.createPortal)(JI, pI) : null
    }
    const qI = new wI.d;

    function hI() {
      const II = (0, wI.g)(qI);
      return (0, xI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, xI.jsx)(LI, {
          placement: "topCentre"
        })
      })
    }
  },
  42251: (II, JI, iI) => {
    iI.d(JI, {
      d: () => NI,
      e: () => nI,
      i: () => CI,
      l: () => yI,
      m: () => cI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(5109),
      gI = iI(453),
      wI = iI(4376),
      MI = iI(6497),
      uI = iI(19),
      xI = iI(2706),
      kI = iI(32),
      eI = iI(2734),
      PI = iI(12),
      DI = iI(2648),
      LI = iI(1928),
      XI = iI(12428),
      HI = iI(2668),
      qI = iI(1566),
      hI = iI(42257),
      ZI = iI(1453);
    const KI = 7e3;

    function yI() {
      const {
        loadingOverlayVisible: II,
        menuStack: JI
      } = (0, PI.o)(["loadingOverlayVisible", "menuStack"]), iI = (0, MI.g)();
      return II || JI.length > 0 || iI
    }

    function cI(II, JI, iI) {
      const rI = (0, pI.useRef)(iI);
      rI.current = iI;
      const mI = (0, pI.useRef)({
        card: II,
        ms: 0
      });
      (0, pI.useEffect)((() => {
        if (JI || null === II) return;
        mI.current.card !== II && (mI.current = {
          card: II,
          ms: 0
        });
        const iI = mI.current,
          pI = performance.now(),
          EI = setTimeout((() => {
            rI.current()
          }), KI - iI.ms);
        return () => {
          clearTimeout(EI), iI.ms += performance.now() - pI
        }
      }), [JI, II])
    }
    const nI = (0, pI.memo)((function() {
      const {
        isTouchScreen: II
      } = (0, PI.o)(["isTouchScreen"]), JI = (0, LI.D)();
      (0, EI.e)();
      const iI = (0, wI.m)("showBasicMovementControls"),
        [rI, MI] = (0, pI.useState)("movement"),
        xI = "movement" === rI,
        eI = JI && !1 !== iI;
      (0, pI.useEffect)((() => {
        "padActions" !== rI || eI || MI("done")
      }), [rI, eI]);
      const DI = yI();
      cI("done" === rI ? null : rI, DI, (() => {
        MI("movement" === rI && (0, LI.l)() ? "padActions" : "done")
      }));
      const XI = kI.g.getItem(gI.ec) > 2,
        HI = (!II || JI) && xI && !1 !== iI,
        qI = "padActions" === rI && eI,
        KI = (0, pI.useRef)(null);
      (0, hI.f)(!XI && !DI && HI, KI), (0, hI.f)(!XI && !DI && qI);
      const nI = !XI && HI;
      return (0, pI.useEffect)((() => {
        nI && !DI && uI.p.Mx("controlsTutorialShown", "movement")
      }), [nI, DI]), XI ? (0, ZI.jsx)(AI, {
        showingMovementControls: !1
      }) : (0, ZI.jsxs)(ZI.Fragment, {
        children: [HI ? (0, ZI.jsxs)("div", {
          ref: KI,
          className: mI()("ControlsTutorialDiv", {
            Covered: DI
          }),
          children: [(0, ZI.jsx)(CI, {}), (0, ZI.jsx)(NI, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, ZI.jsx)(NI, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, qI && (0, ZI.jsx)(FI, {
          covered: DI
        }), (0, ZI.jsx)(AI, {
          showingMovementControls: "done" !== rI
        })]
      })
    }));

    function CI() {
      const II = (0, LI.D)();
      return (0, ZI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ZI.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), II && (0, ZI.jsx)(DI.d, {
          noaAction: "forward"
        }), !II && (0, ZI.jsxs)(ZI.Fragment, {
          children: [(0, ZI.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, ZI.jsx)(DI.d, {
              noaAction: "forward"
            })
          }), (0, ZI.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, ZI.jsx)(DI.d, {
              noaAction: "left"
            }), (0, ZI.jsx)(DI.d, {
              noaAction: "backward"
            }), (0, ZI.jsx)(DI.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function FI(II) {
      let {
        covered: JI
      } = II;
      const {
        t: iI
      } = (0, qI.D)(), pI = (0, wI.m)("useInventory");
      return (0, ZI.jsxs)("div", {
        className: mI()("ControlsTutorialDiv", {
          Covered: JI
        }),
        children: [(0, ZI.jsx)(NI, {
          header: iI("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, ZI.jsx)(NI, {
          header: iI("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== pI && (0, ZI.jsx)(NI, {
          header: iI("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, ZI.jsx)(NI, {
          header: iI("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function NI(II) {
      let {
        header: JI,
        noaAction: iI
      } = II;
      return (0, ZI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ZI.jsx)("div", {
          className: "KeyHeader",
          children: JI
        }), (0, ZI.jsx)(DI.d, {
          noaAction: iI
        })]
      })
    }

    function AI(II) {
      let {
        showingMovementControls: JI
      } = II;
      const {
        isTouchScreen: iI
      } = (0, PI.o)(["isTouchScreen"]), rI = (0, LI.D)(), mI = (0, HI.d)("OpenShop"), [EI, gI] = (0, pI.useState)(!1), MI = `SeenShopControls|${(0,eI.l)("connectedGame",(II=>II.gameNameWithVariation))}`, DI = () => (!(0, LI.l)() || null !== (0, XI.c)("OpenShop")) && !kI.g.getItem(MI) && xI.d.get("shopInfo") && !JI, qI = () => (gI(!0), kI.g.setItem(MI, !0), (0, LI.l)() || uI.p.Mx("showShopTouchTutorial"), setTimeout((() => {
        gI(!1)
      }), 7e3));
      (0, pI.useEffect)((() => {
        let II;
        const JI = uI.p.subscribe("showShopTutorial", (() => {
          DI() && (II = qI())
        }));
        return () => {
          clearTimeout(II), uI.p.unsubscribe(JI)
        }
      }), [JI]);
      const hI = (0, pI.useRef)();
      return (0, wI.i)("currencyAmounts", (II => {
        if (DI()) {
          let iI = !1;
          const pI = xI.d.get("shopInfo");
          for (const rI in pI) {
            for (const mI in pI[rI].items) {
              var JI;
              const EI = pI[rI].items[mI];
              if (void 0 !== EI.currency && II[EI.currency] && EI.cost <= II[EI.currency].amount && (null === (JI = EI.hidden) || void 0 === JI || !JI)) {
                iI = !0;
                break
              }
            }
            if (iI) break
          }
          iI && (hI.current = qI())
        }
      })), (0, pI.useEffect)((() => () => {
        clearTimeout(hI.current)
      }), [JI]), !EI || rI && !mI ? null : (0, ZI.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: iI && !rI ? null : (0, ZI.jsx)(NI, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42442: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      f: () => PI,
      j: () => qI,
      k: () => XI,
      l: () => HI,
      n: () => LI,
      p: () => eI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(42437),
      gI = iI(19),
      wI = iI(4349),
      MI = iI(1645),
      uI = iI(6446),
      xI = iI(42450),
      kI = iI(1453);

    function eI(II, JI) {
      const iI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => (EI.o.set(II, iI.current, JI), () => {
        EI.o.set(II, null)
      })), [II, JI]), iI
    }
    const PI = {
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
      DI = (0, pI.forwardRef)((function(II, JI) {
        let {
          slot: iI,
          canvasZone: rI = !1,
          lit: EI = !1,
          label: wI,
          className: MI,
          children: xI,
          ...eI
        } = II;
        return (0, pI.useEffect)((() => (gI.p.Mx(uI.e), () => {
          gI.p.Mx(uI.e)
        })), []), (0, kI.jsx)("div", {
          ref: JI,
          className: mI()("TouchKeyHit", `TouchSlot${iI}`, MI, {
            CanvasZone: rI
          }),
          ...eI,
          children: (0, kI.jsxs)("div", {
            className: mI()("TouchKey", {
              Lit: EI,
              Labelled: void 0 !== wI
            }),
            children: [xI, void 0 !== wI && (0, kI.jsx)("span", {
              className: "TouchKeyLabel",
              children: wI
            })]
          })
        })
      }));

    function LI(II, JI) {
      (0, pI.useEffect)((() => () => {
        JI.current && (JI.current = !1, (0, wI.z)(II, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function XI(II) {
      const JI = JI => iI => {
        (0, MI.m)(iI.currentTarget, JI), II(JI, iI.nativeEvent)
      };
      return {
        onPointerDown: JI(!0),
        onPointerUp: JI(!1),
        onPointerCancel: JI(!1)
      }
    }

    function HI(II, JI) {
      const iI = (0, pI.useRef)(!1);
      LI(II, iI);
      const rI = (0, pI.useRef)(null),
        mI = (JI, pI) => {
          JI && iI.current && (0, wI.z)(II, !1, pI), iI.current = JI, (0, wI.z)(II, JI, pI)
        },
        EI = () => {
          iI.current && (rI.current && (0, MI.m)(rI.current, !1), mI(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, pI.useEffect)((() => {
        JI || EI()
      }), [JI]);
      const gI = (0, xI.d)(EI, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: rI,
        handlers: {
          ...gI,
          ...XI(mI)
        }
      }
    }

    function qI(II, JI) {
      return II.filter((II => null !== II)).slice(0, JI.length).map(((II, iI) => {
        const rI = JI[iI];
        return (0, kI.jsx)(pI.Fragment, {
          children: II.render(rI)
        }, `${II.id}:${rI}`)
      }))
    }
  },
  42257: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI,
      f: () => gI,
      i: () => MI
    });
    var pI = iI(66);
    const rI = new Set,
      mI = new Set;

    function EI() {
      for (const II of mI) II()
    }

    function gI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, pI.useEffect)((() => II ? function() {
        const II = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return rI.add(II), EI(), () => {
          rI.delete(II) && EI()
        }
      }(JI) : void 0), [II, JI]), (0, pI.useEffect)((() => {
        II && EI()
      }), [II, iI])
    }

    function wI() {
      const II = [];
      for (const {
          element: iI
        }
        of rI) {
        var JI;
        if (null === iI) return {
          anywhere: !0,
          boxes: []
        };
        const pI = null === (JI = iI.current) || void 0 === JI ? void 0 : JI.getBoundingClientRect();
        pI && pI.width > 0 && II.push(pI)
      }
      return {
        anywhere: !1,
        boxes: II
      }
    }

    function MI(II) {
      return mI.add(II), () => {
        mI.delete(II)
      }
    }
  },
  42450: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI
    });
    var pI = iI(66);
    const rI = new Set;

    function mI(II) {
      const JI = new Set(Array.from(II.touches, (II => II.identifier)));
      for (const iI of rI) {
        for (const II of iI.ids) JI.has(II) || iI.ids.delete(II);
        if (0 === iI.ids.size) {
          rI.delete(iI);
          iI.pressesOnPointerDown && "touchstart" === II.type && Array.from(II.changedTouches).some((II => II.target instanceof Node && iI.element.contains(II.target))) || iI.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const gI of ["touchstart", "touchmove"]) window.addEventListener(gI, mI, {
        capture: !0,
        passive: !0
      });

    function EI(II) {
      let {
        pressesOnPointerDown: JI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iI = (0, pI.useRef)(II);
      iI.current = II;
      const mI = (0, pI.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: JI,
        release: () => {
          iI.current()
        }
      });
      (0, pI.useEffect)((() => {
        const II = mI.current;
        return () => {
          rI.delete(II), II.ids.clear()
        }
      }), []);
      const EI = II => {
        const JI = mI.current;
        for (const iI of Array.from(II.changedTouches)) JI.ids.delete(iI.identifier);
        0 === JI.ids.size && rI.delete(JI)
      };
      return {
        onTouchStart: II => {
          const JI = mI.current;
          JI.element = II.currentTarget;
          for (const iI of Array.from(II.changedTouches)) iI.target instanceof Node && II.currentTarget.contains(iI.target) && JI.ids.add(iI.identifier);
          JI.ids.size > 0 && rI.add(JI)
        },
        onTouchEnd: EI,
        onTouchCancel: EI
      }
    }
  },
  42503: (II, JI, iI) => {
    iI.d(JI, {
      B: () => kI,
      E: () => nI,
      c: () => HI,
      e: () => XI,
      i: () => DI,
      l: () => LI,
      n: () => wI,
      p: () => MI,
      q: () => uI,
      s: () => xI,
      u: () => qI,
      v: () => hI,
      x: () => ZI
    });
    var pI = iI(66),
      rI = iI(5109),
      mI = iI(4523),
      EI = iI(19),
      gI = iI(6708);
    const wI = 8,
      MI = "InGameHeaderContainer",
      uI = "TopRightElements",
      xI = "TopRightAlerts";

    function kI(II) {
      const [JI] = (0, rI.e)(), [iI, mI] = (0, pI.useState)(!1);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const JI = document.querySelector(`.${MI}`),
          iI = document.querySelector(`.${uI}`),
          pI = () => {
            const pI = II.getBoundingClientRect(),
              rI = JI ? JI.getBoundingClientRect().right : 0,
              EI = iI ? iI.getBoundingClientRect().left : window.innerWidth,
              gI = pI.left < rI + wI,
              MI = pI.right > EI - wI;
            mI(gI || MI)
          };
        pI();
        const rI = new ResizeObserver(pI);
        return rI.observe(II), JI && rI.observe(JI), iI && rI.observe(iI), () => {
          rI.disconnect()
        }
      }), [II, JI]), iI
    }
    const eI = `.InGameUi .${MI}`,
      PI = [eI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      DI = `.InGameUi .${uI}`,
      LI = `${DI} .${gI.d}`,
      XI = "cornerPushed",
      HI = 1e3;

    function qI(II, JI, iI) {
      for (const pI of iI) JI.includes(pI) || II.observe(pI);
      for (const pI of JI) iI.includes(pI) || II.unobserve(pI);
      return iI
    }

    function hI(II, JI) {
      return KI(II).some((II => yI(II, JI)))
    }

    function ZI(II, JI) {
      return KI(II).some((II => {
        var iI;
        return II.getBoundingClientRect().bottom > JI.top && 0 !== (null === (iI = II.closest(`.${gI.l}-exit`)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().height) && yI(II, JI)
      }))
    }

    function KI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${gI.l} .NotificationToast`))
    }

    function yI(II, JI) {
      const iI = II.getBoundingClientRect(),
        pI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return iI.width > 0 && JI.left < iI.right - pI + wI && JI.right > iI.left - pI - wI
    }
    const cI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function nI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [gI, MI] = (0, pI.useState)(cI), uI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const pI = new ResizeObserver((() => {
          KI()
        }));
        pI.observe(II), JI && JI !== II && pI.observe(JI);
        let gI = [],
          kI = null;

        function XI(II, JI, iI) {
          MI((pI => pI.top === II && pI.bottom === JI && pI.belowToasts === iI ? pI : {
            top: II,
            bottom: JI,
            belowToasts: iI
          }))
        }

        function ZI(II) {
          var iI, pI;
          const rI = null !== (iI = null === JI || void 0 === JI || null === (pI = JI.offsetParent) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : 0;
          return Math.ceil(II + wI / 2) - Math.round(rI)
        }

        function KI() {
          var JI;
          const mI = II.getBoundingClientRect(),
            EI = Math.ceil(mI.bottom),
            MI = function() {
              var II, JI;
              const iI = PI.map((II => document.querySelector(II))).filter((II => null !== II));
              kI = rI ? document.querySelector(LI) : null;
              const mI = null === (II = kI) || void 0 === II ? void 0 : II.closest(DI),
                EI = null === (JI = kI) || void 0 === JI ? void 0 : JI.closest(`.${xI}`);
              return gI = qI(pI, gI, kI && mI && EI ? [...iI, kI, mI, EI] : iI), iI
            }(),
            uI = function(II) {
              if (!kI) return null;
              const JI = kI.getBoundingClientRect();
              return JI.height <= 0 ? null : hI(kI, II) ? ZI(JI.bottom) : null
            }(mI),
            HI = MI.filter((II => {
              const JI = II.getBoundingClientRect();
              return JI.width > 0 && JI.height > 0 && mI.left < JI.right + wI && mI.right > JI.left - wI
            }));
          if (0 === HI.length && !iI) return void XI(null, EI, uI);
          const KI = MI.find((II => II.matches(eI)));
          XI(ZI(Math.max(null !== (JI = null === KI || void 0 === KI ? void 0 : KI.getBoundingClientRect().bottom) && void 0 !== JI ? JI : 0, ...HI.map((II => II.getBoundingClientRect().bottom)))), EI, uI)
        }
        uI.current = KI;
        const yI = setInterval(KI, HI);
        KI(), window.addEventListener("resize", KI);
        const cI = (0, EI.r)(mI.g, KI);
        return () => {
          uI.current = null, pI.disconnect(), clearInterval(yI), window.removeEventListener("resize", KI), cI()
        }
      }), [II, JI, iI, rI]), (0, pI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [gI.top, gI.belowToasts]), gI
    }
  },
  42480: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => rI,
      i: () => mI
    });
    var pI = iI(66);

    function rI(II) {
      return gI(II, wI)
    }

    function mI(II) {
      return gI(II, MI)
    }

    function EI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, JI) {
      const [, iI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        if (0 === II) return;
        const pI = window.setInterval((() => {
          const pI = JI(II);
          iI((JI => (null === JI || void 0 === JI ? void 0 : JI.endsAt) === II && JI.value === pI ? JI : {
            endsAt: II,
            value: pI
          }))
        }), 250);
        return () => {
          window.clearInterval(pI)
        }
      }), [II, JI]), JI(II)
    }

    function wI(II) {
      return (II - performance.now()) / 1e3
    }

    function MI(II) {
      return Math.max(0, Math.ceil(wI(II)))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);