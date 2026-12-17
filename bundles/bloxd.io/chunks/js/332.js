export const id = 332;
export const ids = [332];
export const modules = {
  42433: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      g: () => fU,
      i: () => lU,
      l: () => HU,
      p: () => AU,
      r: () => tU,
      s: () => zU
    });
    var nU = eU(39368),
      FU = eU(4375),
      OU = eU(4383),
      pU = eU(12883),
      KU = eU(1970),
      TU = eU(6818),
      wU = eU(70),
      qU = eU(91),
      uU = eU(1435);

    function AU() {
      var UU;
      return (0, KU.i)(FU.f, (0, FU.z)()), (0, uU.jsx)(uU.Fragment, {
        children: null === (UU = (0, FU.z)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function lU(UU) {
      var jU;
      let {
        show: eU
      } = UU;
      (0, KU.i)(FU.f, (0, FU.z)());
      const TU = null === (jU = (0, FU.z)()) || void 0 === jU ? void 0 : jU.menu;
      return (0, wU.useEffect)((() => {
        var UU;
        eU || (null === TU || void 0 === TU || null === (UU = TU.onClose) || void 0 === UU || UU.call(TU), (0, OU.l)())
      }), [eU, TU]), (0, wU.useEffect)((() => eU ? (0, pU.f)(OU.t, OU.e) : void 0), [eU]), (0, uU.jsx)(nU.c, {
        showing: eU,
        globallyUniqueKey: "clientGameMenu",
        children: null === TU || void 0 === TU ? void 0 : TU.content
      })
    }
    const JU = new Map;

    function WU(UU) {
      let jU = JU.get(UU);
      return jU || (jU = new TU.d, JU.set(UU, jU)), jU
    }

    function aU(UU) {
      let {
        placement: jU = "bottom"
      } = UU;
      const eU = (0, wU.useRef)(null);
      return (0, wU.useLayoutEffect)((() => WU(jU).claim(eU.current)), [jU]), (0, uU.jsx)("div", {
        ref: eU,
        id: `clientGameHud-${jU}`,
        style: {
          display: "contents"
        }
      })
    }

    function zU(UU) {
      return (0, TU.f)(WU(UU))
    }

    function fU(UU) {
      let {
        children: jU,
        placement: eU = "bottom"
      } = UU;
      const nU = zU(eU);
      return nU ? (0, qU.createPortal)(jU, nU) : null
    }
    const tU = new TU.d;

    function HU() {
      const UU = (0, TU.f)(tU);
      return (0, uU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, uU.jsx)(aU, {
          placement: "topCentre"
        })
      })
    }
  },
  42248: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => oU,
      h: () => cU,
      k: () => NU,
      o: () => LU,
      q: () => SU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(5099),
      KU = eU(460),
      TU = eU(4340),
      wU = eU(6612),
      qU = eU(22),
      uU = eU(2719),
      AU = eU(32),
      lU = eU(2742),
      JU = eU(15),
      WU = eU(2650),
      aU = eU(1908),
      zU = eU(13037),
      fU = eU(2681),
      tU = eU(1527),
      HU = eU(42250),
      DU = eU(1435);
    const RU = 7e3;

    function LU() {
      const {
        loadingOverlayVisible: UU,
        menuStack: jU
      } = (0, JU.p)(["loadingOverlayVisible", "menuStack"]), eU = (0, wU.g)();
      return UU || jU.length > 0 || eU
    }

    function SU(UU, jU, eU) {
      const FU = (0, nU.useRef)(eU);
      FU.current = eU;
      const OU = (0, nU.useRef)({
        card: UU,
        ms: 0
      });
      (0, nU.useEffect)((() => {
        if (jU || null === UU) return;
        OU.current.card !== UU && (OU.current = {
          card: UU,
          ms: 0
        });
        const eU = OU.current,
          nU = performance.now(),
          pU = setTimeout((() => {
            FU.current()
          }), RU - eU.ms);
        return () => {
          clearTimeout(pU), eU.ms += performance.now() - nU
        }
      }), [jU, UU])
    }
    const cU = (0, nU.memo)((function() {
      const {
        isTouchScreen: UU
      } = (0, JU.p)(["isTouchScreen"]), jU = (0, aU.v)();
      (0, pU.e)();
      const eU = (0, TU.h)("showBasicMovementControls"),
        [FU, wU] = (0, nU.useState)("movement"),
        uU = "movement" === FU,
        lU = jU && !1 !== eU;
      (0, nU.useEffect)((() => {
        "padActions" !== FU || lU || wU("done")
      }), [FU, lU]);
      const WU = LU();
      SU("done" === FU ? null : FU, WU, (() => {
        wU("movement" === FU && (0, aU.m)() ? "padActions" : "done")
      }));
      const zU = AU.g.getItem(KU.Qb) > 2,
        fU = (!UU || jU) && uU && !1 !== eU,
        tU = "padActions" === FU && lU,
        RU = (0, nU.useRef)(null);
      (0, HU.g)(!zU && !WU && fU, RU), (0, HU.g)(!zU && !WU && tU);
      const cU = !zU && fU;
      return (0, nU.useEffect)((() => {
        cU && !WU && qU.m.Au("controlsTutorialShown", "movement")
      }), [cU, WU]), zU ? (0, DU.jsx)(EU, {
        showingMovementControls: !1
      }) : (0, DU.jsxs)(DU.Fragment, {
        children: [fU ? (0, DU.jsxs)("div", {
          ref: RU,
          className: OU()("ControlsTutorialDiv", {
            Covered: WU
          }),
          children: [(0, DU.jsx)(NU, {}), (0, DU.jsx)(oU, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, DU.jsx)(oU, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, tU && (0, DU.jsx)(XU, {
          covered: WU
        }), (0, DU.jsx)(EU, {
          showingMovementControls: "done" !== FU
        })]
      })
    }));

    function NU() {
      const UU = (0, aU.v)();
      return (0, DU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, DU.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), UU && (0, DU.jsx)(WU.d, {
          noaAction: "forward"
        }), !UU && (0, DU.jsxs)(DU.Fragment, {
          children: [(0, DU.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, DU.jsx)(WU.d, {
              noaAction: "forward"
            })
          }), (0, DU.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, DU.jsx)(WU.d, {
              noaAction: "left"
            }), (0, DU.jsx)(WU.d, {
              noaAction: "backward"
            }), (0, DU.jsx)(WU.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function XU(UU) {
      let {
        covered: jU
      } = UU;
      const {
        t: eU
      } = (0, tU.P)(), nU = (0, TU.h)("useInventory");
      return (0, DU.jsxs)("div", {
        className: OU()("ControlsTutorialDiv", {
          Covered: jU
        }),
        children: [(0, DU.jsx)(oU, {
          header: eU("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, DU.jsx)(oU, {
          header: eU("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== nU && (0, DU.jsx)(oU, {
          header: eU("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, DU.jsx)(oU, {
          header: eU("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function oU(UU) {
      let {
        header: jU,
        noaAction: eU
      } = UU;
      return (0, DU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, DU.jsx)("div", {
          className: "KeyHeader",
          children: jU
        }), (0, DU.jsx)(WU.d, {
          noaAction: eU
        })]
      })
    }

    function EU(UU) {
      let {
        showingMovementControls: jU
      } = UU;
      const {
        isTouchScreen: eU
      } = (0, JU.p)(["isTouchScreen"]), FU = (0, aU.v)(), OU = (0, fU.c)("OpenShop"), [pU, KU] = (0, nU.useState)(!1), wU = `SeenShopControls|${(0,lU.h)("connectedGame",(UU=>UU.gameNameWithVariation))}`, WU = () => (!(0, aU.m)() || null !== (0, zU.d)("OpenShop")) && !AU.g.getItem(wU) && uU.e.get("shopInfo") && !jU, tU = () => (KU(!0), AU.g.setItem(wU, !0), (0, aU.m)() || qU.m.Au("showShopTouchTutorial"), setTimeout((() => {
        KU(!1)
      }), 7e3));
      (0, nU.useEffect)((() => {
        let UU;
        const jU = qU.m.subscribe("showShopTutorial", (() => {
          WU() && (UU = tU())
        }));
        return () => {
          clearTimeout(UU), qU.m.unsubscribe(jU)
        }
      }), [jU]);
      const HU = (0, nU.useRef)();
      return (0, TU.f)("currencyAmounts", (UU => {
        if (WU()) {
          let eU = !1;
          const nU = uU.e.get("shopInfo");
          for (const FU in nU) {
            for (const OU in nU[FU].items) {
              var jU;
              const pU = nU[FU].items[OU];
              if (void 0 !== pU.currency && UU[pU.currency] && pU.cost <= UU[pU.currency].amount && (null === (jU = pU.hidden) || void 0 === jU || !jU)) {
                eU = !0;
                break
              }
            }
            if (eU) break
          }
          eU && (HU.current = tU())
        }
      })), (0, nU.useEffect)((() => () => {
        clearTimeout(HU.current)
      }), [jU]), !pU || FU && !OU ? null : (0, DU.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: eU && !FU ? null : (0, DU.jsx)(oU, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42424: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => WU,
      d: () => JU,
      e: () => tU,
      g: () => zU,
      j: () => fU,
      k: () => aU,
      m: () => lU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(42421),
      KU = eU(22),
      TU = eU(4307),
      wU = eU(1629),
      qU = eU(6554),
      uU = eU(42427),
      AU = eU(1435);

    function lU(UU, jU) {
      const eU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => (pU.h.set(UU, eU.current, jU), () => {
        pU.h.set(UU, null)
      })), [UU, jU]), eU
    }
    const JU = {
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
      WU = (0, nU.forwardRef)((function(UU, jU) {
        let {
          slot: eU,
          canvasZone: FU = !1,
          lit: pU = !1,
          label: TU,
          className: wU,
          children: uU,
          ...lU
        } = UU;
        return (0, nU.useEffect)((() => (KU.m.Au(qU.b), () => {
          KU.m.Au(qU.b)
        })), []), (0, AU.jsx)("div", {
          ref: jU,
          className: OU()("TouchKeyHit", `TouchSlot${eU}`, wU, {
            CanvasZone: FU
          }),
          ...lU,
          children: (0, AU.jsxs)("div", {
            className: OU()("TouchKey", {
              Lit: pU,
              Labelled: void 0 !== TU
            }),
            children: [uU, void 0 !== TU && (0, AU.jsx)("span", {
              className: "TouchKeyLabel",
              children: TU
            })]
          })
        })
      }));

    function aU(UU, jU) {
      (0, nU.useEffect)((() => () => {
        jU.current && (jU.current = !1, (0, TU.r)(UU, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function zU(UU) {
      const jU = jU => eU => {
        (0, wU.i)(eU.currentTarget, jU), UU(jU, eU.nativeEvent)
      };
      return {
        onPointerDown: jU(!0),
        onPointerUp: jU(!1),
        onPointerCancel: jU(!1)
      }
    }

    function fU(UU, jU) {
      const eU = (0, nU.useRef)(!1);
      aU(UU, eU);
      const FU = (0, nU.useRef)(null),
        OU = (jU, nU) => {
          jU && eU.current && (0, TU.r)(UU, !1, nU), eU.current = jU, (0, TU.r)(UU, jU, nU)
        },
        pU = () => {
          eU.current && (FU.current && (0, wU.i)(FU.current, !1), OU(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, nU.useEffect)((() => {
        jU || pU()
      }), [jU]);
      const KU = (0, uU.c)(pU, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: FU,
        handlers: {
          ...KU,
          ...zU(OU)
        }
      }
    }

    function tU(UU, jU) {
      return UU.filter((UU => null !== UU)).slice(0, jU.length).map(((UU, eU) => {
        const FU = jU[eU];
        return (0, AU.jsx)(nU.Fragment, {
          children: UU.render(FU)
        }, `${UU.id}:${FU}`)
      }))
    }
  },
  42250: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      g: () => KU,
      h: () => wU
    });
    var nU = eU(70);
    const FU = new Set,
      OU = new Set;

    function pU() {
      for (const UU of OU) UU()
    }

    function KU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, nU.useEffect)((() => UU ? function() {
        const UU = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return FU.add(UU), pU(), () => {
          FU.delete(UU) && pU()
        }
      }(jU) : void 0), [UU, jU]), (0, nU.useEffect)((() => {
        UU && pU()
      }), [UU, eU])
    }

    function TU() {
      const UU = [];
      for (const {
          element: eU
        }
        of FU) {
        var jU;
        if (null === eU) return {
          anywhere: !0,
          boxes: []
        };
        const nU = null === (jU = eU.current) || void 0 === jU ? void 0 : jU.getBoundingClientRect();
        nU && nU.width > 0 && UU.push(nU)
      }
      return {
        anywhere: !1,
        boxes: UU
      }
    }

    function wU(UU) {
      return OU.add(UU), () => {
        OU.delete(UU)
      }
    }
  },
  42427: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU
    });
    var nU = eU(70);
    const FU = new Set;

    function OU(UU) {
      const jU = new Set(Array.from(UU.touches, (UU => UU.identifier)));
      for (const eU of FU) {
        for (const UU of eU.ids) jU.has(UU) || eU.ids.delete(UU);
        if (0 === eU.ids.size) {
          FU.delete(eU);
          eU.pressesOnPointerDown && "touchstart" === UU.type && Array.from(UU.changedTouches).some((UU => UU.target instanceof Node && eU.element.contains(UU.target))) || eU.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const KU of ["touchstart", "touchmove"]) window.addEventListener(KU, OU, {
        capture: !0,
        passive: !0
      });

    function pU(UU) {
      let {
        pressesOnPointerDown: jU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eU = (0, nU.useRef)(UU);
      eU.current = UU;
      const OU = (0, nU.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: jU,
        release: () => {
          eU.current()
        }
      });
      (0, nU.useEffect)((() => {
        const UU = OU.current;
        return () => {
          FU.delete(UU), UU.ids.clear()
        }
      }), []);
      const pU = UU => {
        const jU = OU.current;
        for (const eU of Array.from(UU.changedTouches)) jU.ids.delete(eU.identifier);
        0 === jU.ids.size && FU.delete(jU)
      };
      return {
        onTouchStart: UU => {
          const jU = OU.current;
          jU.element = UU.currentTarget;
          for (const eU of Array.from(UU.changedTouches)) eU.target instanceof Node && UU.currentTarget.contains(eU.target) && jU.ids.add(eU.identifier);
          jU.ids.size > 0 && FU.add(jU)
        },
        onTouchEnd: pU,
        onTouchCancel: pU
      }
    }
  },
  42487: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => HU,
      E: () => DU,
      G: () => AU,
      K: () => cU,
      e: () => fU,
      g: () => zU,
      i: () => WU,
      k: () => aU,
      o: () => TU,
      s: () => wU,
      t: () => qU,
      x: () => uU,
      y: () => tU
    });
    var nU = eU(70),
      FU = eU(5099),
      OU = eU(4478),
      pU = eU(22),
      KU = eU(6800);
    const TU = 8,
      wU = "InGameHeaderContainer",
      qU = "TopRightElements",
      uU = "TopRightAlerts";

    function AU(UU) {
      const [jU] = (0, FU.e)(), [eU, OU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const jU = document.querySelector(`.${wU}`),
          eU = document.querySelector(`.${qU}`),
          nU = () => {
            const nU = UU.getBoundingClientRect(),
              FU = jU ? jU.getBoundingClientRect().right : 0,
              pU = eU ? eU.getBoundingClientRect().left : window.innerWidth,
              KU = nU.left < FU + TU,
              wU = nU.right > pU - TU;
            OU(KU || wU)
          };
        nU();
        const FU = new ResizeObserver(nU);
        return FU.observe(UU), jU && FU.observe(jU), eU && FU.observe(eU), () => {
          FU.disconnect()
        }
      }), [UU, jU]), eU
    }
    const lU = `.InGameUi .${wU}`,
      JU = [lU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      WU = `.InGameUi .${qU}`,
      aU = `${WU} .${KU.c}`,
      zU = "cornerPushed",
      fU = 1e3;

    function tU(UU, jU, eU) {
      for (const nU of eU) jU.includes(nU) || UU.observe(nU);
      for (const nU of jU) eU.includes(nU) || UU.unobserve(nU);
      return eU
    }

    function HU(UU, jU) {
      return RU(UU).some((UU => LU(UU, jU)))
    }

    function DU(UU, jU) {
      return RU(UU).some((UU => {
        var eU;
        return UU.getBoundingClientRect().bottom > jU.top && 0 !== (null === (eU = UU.closest(`.${KU.g}-exit`)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().height) && LU(UU, jU)
      }))
    }

    function RU(UU) {
      return Array.from(UU.querySelectorAll(`:scope > .${KU.g} .NotificationToast`))
    }

    function LU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = new DOMMatrixReadOnly(getComputedStyle(UU).transform).m41;
      return eU.width > 0 && jU.left < eU.right - nU + TU && jU.right > eU.left - nU - TU
    }
    const SU = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KU, wU] = (0, nU.useState)(SU), qU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const nU = new ResizeObserver((() => {
          RU()
        }));
        nU.observe(UU), jU && jU !== UU && nU.observe(jU);
        let KU = [],
          AU = null;

        function zU(UU, jU, eU) {
          wU((nU => nU.top === UU && nU.bottom === jU && nU.belowToasts === eU ? nU : {
            top: UU,
            bottom: jU,
            belowToasts: eU
          }))
        }

        function DU(UU) {
          var eU, nU;
          const FU = null !== (eU = null === jU || void 0 === jU || null === (nU = jU.offsetParent) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== eU ? eU : 0;
          return Math.ceil(UU + TU / 2) - Math.round(FU)
        }

        function RU() {
          var jU;
          const OU = UU.getBoundingClientRect(),
            pU = Math.ceil(OU.bottom),
            wU = function() {
              var UU, jU;
              const eU = JU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              AU = FU ? document.querySelector(aU) : null;
              const OU = null === (UU = AU) || void 0 === UU ? void 0 : UU.closest(WU),
                pU = null === (jU = AU) || void 0 === jU ? void 0 : jU.closest(`.${uU}`);
              return KU = tU(nU, KU, AU && OU && pU ? [...eU, AU, OU, pU] : eU), eU
            }(),
            qU = function(UU) {
              if (!AU) return null;
              const jU = AU.getBoundingClientRect();
              return jU.height <= 0 ? null : HU(AU, UU) ? DU(jU.bottom) : null
            }(OU),
            fU = wU.filter((UU => {
              const jU = UU.getBoundingClientRect();
              return jU.width > 0 && jU.height > 0 && OU.left < jU.right + TU && OU.right > jU.left - TU
            }));
          if (0 === fU.length && !eU) return void zU(null, pU, qU);
          const RU = wU.find((UU => UU.matches(lU)));
          zU(DU(Math.max(null !== (jU = null === RU || void 0 === RU ? void 0 : RU.getBoundingClientRect().bottom) && void 0 !== jU ? jU : 0, ...fU.map((UU => UU.getBoundingClientRect().bottom)))), pU, qU)
        }
        qU.current = RU;
        const LU = setInterval(RU, fU);
        RU(), window.addEventListener("resize", RU);
        const SU = (0, pU.q)(OU.g, RU);
        return () => {
          qU.current = null, nU.disconnect(), clearInterval(LU), window.removeEventListener("resize", RU), SU()
        }
      }), [UU, jU, eU, FU]), (0, nU.useLayoutEffect)((() => {
        var UU;
        null === (UU = qU.current) || void 0 === UU || UU.call(qU)
      }), [KU.top, KU.belowToasts]), KU
    }
  },
  42466: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => FU,
      g: () => OU
    });
    var nU = eU(70);

    function FU(UU) {
      return KU(UU, TU)
    }

    function OU(UU) {
      return KU(UU, wU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function KU(UU, jU) {
      const [, eU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        if (0 === UU) return;
        const nU = window.setInterval((() => {
          const nU = jU(UU);
          eU((jU => (null === jU || void 0 === jU ? void 0 : jU.endsAt) === UU && jU.value === nU ? jU : {
            endsAt: UU,
            value: nU
          }))
        }), 250);
        return () => {
          window.clearInterval(nU)
        }
      }), [UU, jU]), jU(UU)
    }

    function TU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function wU(UU) {
      return Math.max(0, Math.ceil(TU(UU)))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);