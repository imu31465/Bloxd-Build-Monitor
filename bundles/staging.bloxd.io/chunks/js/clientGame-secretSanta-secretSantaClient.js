export const id = 30;
export const ids = [30];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  40580: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => sN,
      f: () => ZN,
      h: () => bN,
      i: () => iN,
      m: () => wN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(4651),
      KN = eN(435),
      HN = eN(4004),
      FN = eN(5941),
      fN = eN(27),
      rN = eN(2468),
      dN = eN(40),
      LN = eN(2502),
      BN = eN(21),
      jN = eN(2392),
      TN = eN(1729),
      hN = eN(11653),
      RN = eN(2416),
      XN = eN(1441),
      YN = eN(40583),
      gN = eN(1521);
    const JN = 7e3;

    function iN() {
      const {
        loadingOverlayVisible: NN,
        openInGameMenuName: nN,
        openEverythingMenuName: eN
      } = (0, BN.s)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), tN = (0, FN.h)();
      return NN || null !== nN || null !== eN || tN
    }

    function wN(NN, nN, eN) {
      const ON = (0, tN.useRef)(eN);
      ON.current = eN;
      const VN = (0, tN.useRef)({
        card: NN,
        ms: 0
      });
      (0, tN.useEffect)((() => {
        if (nN || null === NN) return;
        VN.current.card !== NN && (VN.current = {
          card: NN,
          ms: 0
        });
        const eN = VN.current,
          tN = performance.now(),
          uN = setTimeout((() => {
            ON.current()
          }), JN - eN.ms);
        return () => {
          clearTimeout(uN), eN.ms += performance.now() - tN
        }
      }), [nN, NN])
    }
    const ZN = (0, tN.memo)((function() {
      const {
        isTouchScreen: NN
      } = (0, BN.s)(["isTouchScreen"]), nN = (0, TN.x)();
      (0, uN.b)();
      const eN = (0, HN.k)("showBasicMovementControls"),
        [ON, FN] = (0, tN.useState)("movement"),
        rN = "movement" === ON,
        LN = nN && !1 !== eN;
      (0, tN.useEffect)((() => {
        "padActions" !== ON || LN || FN("done")
      }), [ON, LN]);
      const jN = iN();
      wN("done" === ON ? null : ON, jN, (() => {
        FN("movement" === ON && (0, TN.g)() ? "padActions" : "done")
      }));
      const hN = dN.h.getItem(KN.Rb) > 2,
        RN = (!NN || nN) && rN && !1 !== eN,
        XN = "padActions" === ON && LN,
        JN = (0, tN.useRef)(null);
      (0, YN.h)(!hN && !jN && RN, JN), (0, YN.h)(!hN && !jN && XN);
      const ZN = !hN && RN;
      return (0, tN.useEffect)((() => {
        ZN && !jN && fN.k.dr("controlsTutorialShown", "movement")
      }), [ZN, jN]), hN ? (0, gN.jsx)(cN, {
        showingMovementControls: !1
      }) : (0, gN.jsxs)(gN.Fragment, {
        children: [RN ? (0, gN.jsxs)("div", {
          ref: JN,
          className: VN()("ControlsTutorialDiv", {
            Covered: jN
          }),
          children: [(0, gN.jsx)(bN, {}), (0, gN.jsx)(sN, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, gN.jsx)(sN, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, XN && (0, gN.jsx)(GN, {
          covered: jN
        }), (0, gN.jsx)(cN, {
          showingMovementControls: "done" !== ON
        })]
      })
    }));

    function bN() {
      const NN = (0, TN.x)();
      return (0, gN.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, gN.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), NN && (0, gN.jsx)(jN.b, {
          noaAction: "forward"
        }), !NN && (0, gN.jsxs)(gN.Fragment, {
          children: [(0, gN.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, gN.jsx)(jN.b, {
              noaAction: "forward"
            })
          }), (0, gN.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, gN.jsx)(jN.b, {
              noaAction: "left"
            }), (0, gN.jsx)(jN.b, {
              noaAction: "backward"
            }), (0, gN.jsx)(jN.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function GN(NN) {
      let {
        covered: nN
      } = NN;
      const {
        t: eN
      } = (0, XN.D)(), tN = (0, HN.k)("useInventory");
      return (0, gN.jsxs)("div", {
        className: VN()("ControlsTutorialDiv", {
          Covered: nN
        }),
        children: [(0, gN.jsx)(sN, {
          header: eN("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, gN.jsx)(sN, {
          header: eN("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== tN && (0, gN.jsx)(sN, {
          header: eN("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, gN.jsx)(sN, {
          header: eN("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function sN(NN) {
      let {
        header: nN,
        noaAction: eN
      } = NN;
      return (0, gN.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, gN.jsx)("div", {
          className: "KeyHeader",
          children: nN
        }), (0, gN.jsx)(jN.b, {
          noaAction: eN
        })]
      })
    }

    function cN(NN) {
      let {
        showingMovementControls: nN
      } = NN;
      const {
        isTouchScreen: eN
      } = (0, BN.s)(["isTouchScreen"]), ON = (0, TN.x)(), VN = (0, RN.d)("OpenShop"), [uN, KN] = (0, tN.useState)(!1), FN = `SeenShopControls|${(0,LN.g)("connectedGame",(NN=>NN.gameNameWithVariation))}`, jN = () => (!(0, TN.g)() || null !== (0, hN.c)("OpenShop")) && !dN.h.getItem(FN) && rN.e.get("shopInfo") && !nN, XN = () => (KN(!0), dN.h.setItem(FN, !0), (0, TN.g)() || fN.k.dr("showShopTouchTutorial"), setTimeout((() => {
        KN(!1)
      }), 7e3));
      (0, tN.useEffect)((() => {
        let NN;
        const nN = fN.k.subscribe("showShopTutorial", (() => {
          jN() && (NN = XN())
        }));
        return () => {
          clearTimeout(NN), fN.k.unsubscribe(nN)
        }
      }), [nN]);
      const YN = (0, tN.useRef)();
      return (0, HN.i)("currencyAmounts", (NN => {
        if (jN()) {
          let eN = !1;
          const tN = rN.e.get("shopInfo");
          for (const ON in tN) {
            for (const VN in tN[ON].items) {
              var nN;
              const uN = tN[ON].items[VN];
              if (void 0 !== uN.currency && NN[uN.currency] && uN.cost <= NN[uN.currency].amount && (null === (nN = uN.hidden) || void 0 === nN || !nN)) {
                eN = !0;
                break
              }
            }
            if (eN) break
          }
          eN && (YN.current = XN())
        }
      })), (0, tN.useEffect)((() => () => {
        clearTimeout(YN.current)
      }), [nN]), !uN || ON && !VN ? null : (0, gN.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: eN && !ON ? null : (0, gN.jsx)(sN, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40787: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => jN,
      h: () => BN,
      l: () => XN,
      p: () => hN,
      s: () => RN,
      v: () => TN,
      x: () => LN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(40781),
      KN = eN(27),
      HN = eN(3976),
      FN = eN(1829),
      fN = eN(5874),
      rN = eN(40795),
      dN = eN(1521);

    function LN(NN, nN) {
      const eN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => (uN.e.set(NN, eN.current, nN), () => {
        uN.e.set(NN, null)
      })), [NN, nN]), eN
    }
    const BN = {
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
      jN = (0, tN.forwardRef)((function(NN, nN) {
        let {
          slot: eN,
          canvasZone: ON = !1,
          lit: uN = !1,
          label: HN,
          className: FN,
          children: rN,
          ...LN
        } = NN;
        return (0, tN.useEffect)((() => (KN.k.dr(fN.e), () => {
          KN.k.dr(fN.e)
        })), []), (0, dN.jsx)("div", {
          ref: nN,
          className: VN()("TouchKeyHit", `TouchSlot${eN}`, FN, {
            CanvasZone: ON
          }),
          ...LN,
          children: (0, dN.jsxs)("div", {
            className: VN()("TouchKey", {
              Lit: uN,
              Labelled: void 0 !== HN
            }),
            children: [rN, void 0 !== HN && (0, dN.jsx)("span", {
              className: "TouchKeyLabel",
              children: HN
            })]
          })
        })
      }));

    function TN(NN, nN) {
      (0, tN.useEffect)((() => () => {
        nN.current && (nN.current = !1, (0, HN.B)(NN, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function hN(NN) {
      const nN = nN => eN => {
        (0, FN.f)(eN.currentTarget, nN), NN(nN, eN.nativeEvent)
      };
      return {
        onPointerDown: nN(!0),
        onPointerUp: nN(!1),
        onPointerCancel: nN(!1)
      }
    }

    function RN(NN, nN) {
      const eN = (0, tN.useRef)(!1);
      TN(NN, eN);
      const ON = (0, tN.useRef)(null),
        VN = (nN, tN) => {
          nN && eN.current && (0, HN.B)(NN, !1, tN), eN.current = nN, (0, HN.B)(NN, nN, tN)
        },
        uN = () => {
          eN.current && (ON.current && (0, FN.f)(ON.current, !1), VN(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, tN.useEffect)((() => {
        nN || uN()
      }), [nN]);
      const KN = (0, rN.d)(uN, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: ON,
        handlers: {
          ...KN,
          ...hN(VN)
        }
      }
    }

    function XN(NN, nN) {
      return NN.filter((NN => null !== NN)).slice(0, nN.length).map(((NN, eN) => {
        const ON = nN[eN];
        return (0, dN.jsx)(tN.Fragment, {
          children: NN.render(ON)
        }, `${NN.id}:${ON}`)
      }))
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  40583: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN,
      h: () => KN,
      j: () => FN
    });
    var tN = eN(77);
    const ON = new Set,
      VN = new Set;

    function uN() {
      for (const NN of VN) NN()
    }

    function KN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, tN.useEffect)((() => NN ? function() {
        const NN = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return ON.add(NN), uN(), () => {
          ON.delete(NN) && uN()
        }
      }(nN) : void 0), [NN, nN]), (0, tN.useEffect)((() => {
        NN && uN()
      }), [NN, eN])
    }

    function HN() {
      const NN = [];
      for (const {
          element: eN
        }
        of ON) {
        var nN;
        if (null === eN) return {
          anywhere: !0,
          boxes: []
        };
        const tN = null === (nN = eN.current) || void 0 === nN ? void 0 : nN.getBoundingClientRect();
        tN && tN.width > 0 && NN.push(tN)
      }
      return {
        anywhere: !1,
        boxes: NN
      }
    }

    function FN(NN) {
      return VN.add(NN), () => {
        VN.delete(NN)
      }
    }
  },
  40795: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(77);
    const ON = new Set;

    function VN(NN) {
      const nN = new Set(Array.from(NN.touches, (NN => NN.identifier)));
      for (const eN of ON) {
        for (const NN of eN.ids) nN.has(NN) || eN.ids.delete(NN);
        if (0 === eN.ids.size) {
          ON.delete(eN);
          eN.pressesOnPointerDown && "touchstart" === NN.type && Array.from(NN.changedTouches).some((NN => NN.target instanceof Node && eN.element.contains(NN.target))) || eN.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const KN of ["touchstart", "touchmove"]) window.addEventListener(KN, VN, {
        capture: !0,
        passive: !0
      });

    function uN(NN) {
      let {
        pressesOnPointerDown: nN = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eN = (0, tN.useRef)(NN);
      eN.current = NN;
      const VN = (0, tN.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: nN,
        release: () => {
          eN.current()
        }
      });
      (0, tN.useEffect)((() => {
        const NN = VN.current;
        return () => {
          ON.delete(NN), NN.ids.clear()
        }
      }), []);
      const uN = NN => {
        const nN = VN.current;
        for (const eN of Array.from(NN.changedTouches)) nN.ids.delete(eN.identifier);
        0 === nN.ids.size && ON.delete(nN)
      };
      return {
        onTouchStart: NN => {
          const nN = VN.current;
          nN.element = NN.currentTarget;
          for (const eN of Array.from(NN.changedTouches)) eN.target instanceof Node && NN.currentTarget.contains(eN.target) && nN.ids.add(eN.identifier);
          nN.ids.size > 0 && ON.add(nN)
        },
        onTouchEnd: uN,
        onTouchCancel: uN
      }
    }
  },
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  40824: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => ON,
      l: () => VN
    });
    var tN = eN(77);

    function ON(NN) {
      return KN(NN, HN)
    }

    function VN(NN) {
      return KN(NN, FN)
    }

    function uN(NN) {
      return `${Math.floor(NN/60)}:${String(NN%60).padStart(2,"0")}`
    }

    function KN(NN, nN) {
      const [, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (0 === NN) return;
        const tN = window.setInterval((() => {
          const tN = nN(NN);
          eN((nN => (null === nN || void 0 === nN ? void 0 : nN.endsAt) === NN && nN.value === tN ? nN : {
            endsAt: NN,
            value: tN
          }))
        }), 250);
        return () => {
          window.clearInterval(tN)
        }
      }), [NN, nN]), nN(NN)
    }

    function HN(NN) {
      return (NN - performance.now()) / 1e3
    }

    function FN(NN) {
      return Math.max(0, Math.ceil(HN(NN)))
    }
  },
  11653: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      g: () => FN,
      h: () => rN,
      i: () => fN,
      m: () => HN,
      o: () => LN
    });
    var tN = eN(27),
      ON = eN(2419),
      VN = eN(1745),
      uN = eN(1729);
    const KN = NN => {
        var nN, eN;
        return (0, uN.g)() && null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getGlyphForNoaAction(NN)) && void 0 !== nN ? nN : null
      },
      HN = "controllerGlyph:",
      FN = NN => {
        var nN, eN;
        return null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getPadGlyphIconName(NN)) && void 0 !== nN ? nN : `${HN}xbox/${NN}`
      },
      fN = NN => NN.startsWith(HN),
      rN = NN => {
        var nN, eN;
        return fN(NN) && null !== (nN = null === (eN = (0, VN.f)()) || void 0 === eN ? void 0 : eN.getPadGlyphIconUrl(NN)) && void 0 !== nN ? nN : null
      },
      dN = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", uN.b, ON.h, ON.d],
      LN = NN => {
        const nN = dN.map((nN => tN.k.subscribe(nN, NN)));
        return () => {
          for (const NN of nN) tN.k.unsubscribe(NN)
        }
      }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  42765: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => ON
    });
    var tN = eN(448);
    const ON = (0, tN.Xb)([0, 0, -1]),
      VN = [{
        name: "S",
        bearing: (0, tN.Xb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, tN.Xb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ON
      }, {
        name: "W",
        bearing: (0, tN.Xb)([1, 0, 0])
      }]
  },
  42760: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(42765);

    function ON(NN, nN, eN) {
      return [100 * (eN.mapMaxX - NN) / (eN.mapMaxX - eN.mapMinX), 100 * (nN - eN.mapMinZ) / (eN.mapMaxZ - eN.mapMinZ)]
    }

    function VN(NN, nN, eN, VN) {
      const [uN, KN] = ON(NN, nN, VN), HN = tN.f - eN;
      return {
        rotation: HN,
        transform: `rotate(${HN}rad) translate(-${uN}%, -${KN}%)`
      }
    }
  },
  42787: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN,
      g: () => VN
    });
    const tN = 1 / .6,
      ON = {
        kind: "smokePuff"
      };
    class VN {
      constructor(NN, nN, eN) {
        this.style = NN, this.capacity = nN, this.half = eN, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(NN, nN, eN) {
        var tN;
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eN === this.lastFrame) return !1;
        if (this.lastFrame = eN, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const VN = null !== (tN = this.particles) && void 0 !== tN ? tN : this.make(NN, nN, eN);
        return VN && (VN.moveTo(nN, this.half), VN.emit(ON)), !0
      }
      make(NN, nN, eN) {
        if (eN - this.failedFrame < this.retryFrames && eN >= this.failedFrame) return null;
        const VN = NN.createParticles(function(NN, nN) {
          var eN;
          const [
            [VN, uN, KN],
            [HN, FN, fN]
          ] = NN.colours, [rN, dN] = "number" === typeof NN.alpha ? [NN.alpha, NN.alpha] : NN.alpha;
          return {
            texture: null !== (eN = NN.texture) && void 0 !== eN ? eN : NN.soft ? ON : "square_particle",
            capacity: nN,
            minLifeTime: NN.life[0] / tN,
            maxLifeTime: NN.life[1] / tN,
            minEmitPower: NN.power[0] * tN,
            maxEmitPower: NN.power[1] * tN,
            minSize: NN.size[0],
            maxSize: NN.size[1],
            emitRate: 0,
            gravity: [0, NN.lift * tN * tN, 0],
            dir1: [-NN.spread, 1, -NN.spread],
            dir2: [NN.spread, 1, NN.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [VN, uN, KN, rN],
              maxColor: [HN, FN, fN, dN]
            }, {
              timeFraction: 1,
              minColor: [VN, uN, KN, 0],
              maxColor: [HN, FN, fN, 0]
            }],
            blendMode: NN.blendMode
          }
        }(this.style, this.capacity), {
          pos: nN,
          half: this.half
        });
        return VN.isLive() ? (this.retryFrames = 0, this.particles = VN, VN) : (VN.dispose(), this.failedFrame = eN, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var NN;
        null === (NN = this.particles) || void 0 === NN || NN.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43934: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(125);
    class ON {
      constructor(NN, nN) {
        this.api = NN, this.style = nN, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, tN.isMobile)() ? nN.touch : nN.desktop;
        const {
          half: eN,
          low: ON,
          high: VN
        } = nN.box;
        this.boxHalfExtents = [eN, (VN - ON) / 2, eN]
      }
      onAfterRender(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = performance.now(),
          tN = 0 === this.lastMs ? 0 : Math.min(eN - this.lastMs, 250) / 1e3;
        this.lastMs = eN;
        const {
          half: ON,
          low: VN,
          high: uN
        } = this.style.box, KN = Math.hypot(NN[0] - this.last[0], NN[1] - this.last[1], NN[2] - this.last[2]) > ON;
        if (this.last[0] = NN[0], this.last[1] = NN[1], this.last[2] = NN[2], KN && this.dispose(), (KN || eN >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = eN + 250, this.roofed = this.hasRoof(NN)), !this.api.particlesEnabled()) return void this.dispose();
        const HN = this.tier.perS * nN;
        if (this.roofed || HN <= 0) return void(this.budget = 0);
        const FN = this.at;
        let fN;
        FN[0] = NN[0], FN[1] = NN[1] + (VN + uN) / 2, FN[2] = NN[2], this.system ? (this.budget = Math.min(this.budget + HN * tN, HN / 4), fN = Math.floor(this.budget), this.budget -= fN) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: FN,
          half: this.boxHalfExtents
        }), fN = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), fN > 0 && (this.system.moveTo(FN, this.boxHalfExtents), this.system.emit(fN))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var NN;
        null === (NN = this.system) || void 0 === NN || NN.dispose(), this.system = null
      }
      hasRoof(NN) {
        let [nN, eN, tN] = NN;
        const ON = Math.floor(nN),
          VN = Math.floor(tN);
        let uN = 0;
        for (let KN = Math.floor(eN) + 1; KN <= Math.floor(eN) + this.style.box.high; KN++)
          if (uN = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ON, KN, VN)) ? uN + 1 : 0, uN >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43942: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => rN,
      g: () => HN
    });
    var tN = eN(3723),
      ON = eN(42787);

    function VN(NN, nN, eN, tN) {
      let [ON, VN, uN] = NN;
      return [{
        timeFraction: 0,
        minColor: [ON, VN, uN, 0]
      }, {
        timeFraction: eN,
        minColor: [ON, VN, uN, nN]
      }, {
        timeFraction: tN,
        minColor: [ON, VN, uN, nN]
      }, {
        timeFraction: 1,
        minColor: [ON, VN, uN, 0]
      }]
    }
    const uN = [8, 12],
      KN = .3,
      HN = {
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
          minLifeTime: uN[0] / ON.e,
          maxLifeTime: uN[1] / ON.e,
          minEmitPower: 1.1 * ON.e * .8,
          maxEmitPower: 1.1 * ON.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [KN, -1, KN],
          colorGradients: VN([245, 250, 255], .9, .12, .85),
          blendMode: tN.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      FN = [.9, 1.2],
      fN = [.04, .1],
      rN = {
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
          minLifeTime: FN[0] / ON.e,
          maxLifeTime: FN[1] / ON.e,
          minEmitPower: 14 * ON.e * .9,
          maxEmitPower: 14 * ON.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [fN[0], -1, fN[0]],
          dir2: [fN[1], -1, fN[1]],
          colorGradients: VN([190, 210, 235], .6, .08, .9),
          blendMode: tN.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  40781: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      d: () => dN,
      e: () => hN,
      i: () => FN
    });
    var tN = eN(21),
      ON = eN(3970),
      VN = eN(3976),
      uN = eN(3985),
      KN = eN(4130),
      HN = eN(27);

    function FN(NN, nN) {
      return (!(0, uN.e)() || 0 === NN && 0 === nN) && (0, VN.x)(ON.m.Joystick, 0, NN, nN, 0)
    }
    const fN = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function rN(NN) {
      return NN.classList.contains("TouchKeyHit") && LN() ? null : NN.firstElementChild
    }

    function dN(NN) {
      return NN.classList.contains("TouchKeyHit") && !NN.classList.contains("CanvasZone") ? {
        whole: !LN(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: BN(rN(NN))
      }
    }

    function LN() {
      return document.documentElement.classList.contains(KN.m)
    }

    function BN(NN) {
      return !(NN instanceof HTMLElement) || NN.offsetWidth <= 0 || NN.offsetHeight <= 0 ? null : {
        width: NN.offsetWidth,
        height: NN.offsetHeight
      }
    }

    function jN(NN, nN) {
      const eN = NN => Math.min(65535, Math.round(4 * NN));
      return (eN(NN) | eN(nN) << 16) >>> 0
    }

    function TN(NN) {
      return {
        x: NN.left + NN.width / 2,
        y: NN.top + NN.height / 2,
        radius: Math.min(NN.width, NN.height) / 2
      }
    }
    const hN = new class {
      constructor(NN) {
        this.write = NN, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        nN ? this.elements.set(NN, {
          element: nN,
          hidden: eN
        }) : this.elements.delete(NN), this.measureOne(NN)
      }
      measure() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = NN.left, this.canvasTop = NN.top;
        for (const nN of this.elements.keys()) this.measureOne(nN)
      }
      hitZone(NN, nN) {
        let eN = null,
          tN = 1;
        for (const ON of this.elements.keys()) {
          const VN = this.shown(ON);
          if (!VN) continue;
          const {
            rect: uN,
            element: KN
          } = VN, HN = TN(uN), FN = Math.max(0, uN.width / 2 - HN.radius), fN = Math.max(0, uN.height / 2 - HN.radius), dN = Math.max(0, Math.abs(NN - HN.x) - FN), LN = Math.max(0, Math.abs(nN - HN.y) - fN), jN = KN.firstElementChild;
          let hN = Math.hypot(dN, LN) / HN.radius;
          const RN = BN(rN(KN));
          RN && (hN = Math.min(hN, Math.max(2 * Math.abs(NN - HN.x) / RN.width, 2 * Math.abs(nN - HN.y) / RN.height))), hN < tN && (eN = {
            code: ON,
            element: KN,
            key: jN,
            ...HN
          }, tN = hN)
        }
        return eN
      }
      measureOne(NN) {
        const nN = this.shown(NN);
        if (!nN) return void this.write(ON.m.TouchZone, NN, 0, 0, 0);
        const {
          rect: eN,
          element: tN
        } = nN, VN = TN(eN);
        this.write(ON.m.TouchZone, NN, VN.x - this.canvasLeft, VN.y - this.canvasTop, jN(eN.width, eN.height));
        const uN = BN(rN(tN));
        this.write(ON.m.TouchZone, 256 | NN, 0, 0, uN ? jN(uN.width, uN.height) : 0)
      }
      shown(NN) {
        const nN = this.elements.get(NN),
          eN = tN.d.get("worldPanelHud");
        if (!nN || nN.hidden || "none" === eN) return null;
        const ON = nN.element.getBoundingClientRect();
        return ON.width <= 0 || ON.height <= 0 ? null : {
          rect: ON,
          element: nN.element
        }
      }
    }(VN.x);
    (0, HN.l)(KN.f, (() => {
      hN.measure()
    }))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);