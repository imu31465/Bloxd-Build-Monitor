export const id = 30;
export const ids = [30];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  39831: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => cU,
      g: () => hU,
      k: () => EU,
      n: () => GU,
      q: () => PU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(5075),
      nU = FU(371),
      NU = FU(3888),
      dU = FU(5471),
      AU = FU(25),
      oU = FU(2430),
      WU = FU(34),
      KU = FU(2453),
      xU = FU(22),
      LU = FU(2365),
      eU = FU(1727),
      bU = FU(10820),
      qU = FU(2389),
      CU = FU(1424),
      vU = FU(39837),
      iU = FU(1548);
    const sU = 7e3;

    function GU() {
      const {
        loadingOverlayVisible: UU,
        openInGameMenuName: uU,
        openEverythingMenuName: FU
      } = (0, xU.m)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), tU = (0, dU.c)();
      return UU || null !== uU || null !== FU || tU
    }

    function PU(UU, uU, FU) {
      const aU = (0, tU.useRef)(FU);
      aU.current = FU;
      const gU = (0, tU.useRef)({
        card: UU,
        ms: 0
      });
      (0, tU.useEffect)((() => {
        if (uU || null === UU) return;
        gU.current.card !== UU && (gU.current = {
          card: UU,
          ms: 0
        });
        const FU = gU.current,
          tU = performance.now(),
          pU = setTimeout((() => {
            aU.current()
          }), sU - FU.ms);
        return () => {
          clearTimeout(pU), FU.ms += performance.now() - tU
        }
      }), [uU, UU])
    }
    const hU = (0, tU.memo)((function() {
      const {
        isTouchScreen: UU
      } = (0, xU.m)(["isTouchScreen"]), uU = (0, eU.z)();
      (0, pU.c)();
      const FU = (0, NU.i)("showBasicMovementControls"),
        [aU, dU] = (0, tU.useState)("movement"),
        oU = "movement" === aU,
        KU = uU && !1 !== FU;
      (0, tU.useEffect)((() => {
        "padActions" !== aU || KU || dU("done")
      }), [aU, KU]);
      const LU = GU();
      PU("done" === aU ? null : aU, LU, (() => {
        dU("movement" === aU && (0, eU.m)() ? "padActions" : "done")
      }));
      const bU = WU.g.getItem(nU.Rb) > 2,
        qU = (!UU || uU) && oU && !1 !== FU,
        CU = "padActions" === aU && KU,
        sU = (0, tU.useRef)(null);
      (0, vU.d)(!bU && !LU && qU, sU), (0, vU.d)(!bU && !LU && CU);
      const hU = !bU && qU;
      return (0, tU.useEffect)((() => {
        hU && !LU && AU.h.ao("controlsTutorialShown", "movement")
      }), [hU, LU]), bU ? (0, iU.jsx)(zU, {
        showingMovementControls: !1
      }) : (0, iU.jsxs)(iU.Fragment, {
        children: [qU ? (0, iU.jsxs)("div", {
          ref: sU,
          className: gU()("ControlsTutorialDiv", {
            Covered: LU
          }),
          children: [(0, iU.jsx)(EU, {}), (0, iU.jsx)(cU, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, iU.jsx)(cU, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, CU && (0, iU.jsx)(yU, {
          covered: LU
        }), (0, iU.jsx)(zU, {
          showingMovementControls: "done" !== aU
        })]
      })
    }));

    function EU() {
      const UU = (0, eU.z)();
      return (0, iU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, iU.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), UU && (0, iU.jsx)(LU.d, {
          noaAction: "forward"
        }), !UU && (0, iU.jsxs)(iU.Fragment, {
          children: [(0, iU.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, iU.jsx)(LU.d, {
              noaAction: "forward"
            })
          }), (0, iU.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, iU.jsx)(LU.d, {
              noaAction: "left"
            }), (0, iU.jsx)(LU.d, {
              noaAction: "backward"
            }), (0, iU.jsx)(LU.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function yU(UU) {
      let {
        covered: uU
      } = UU;
      const {
        t: FU
      } = (0, CU.C)(), tU = (0, NU.i)("useInventory");
      return (0, iU.jsxs)("div", {
        className: gU()("ControlsTutorialDiv", {
          Covered: uU
        }),
        children: [(0, iU.jsx)(cU, {
          header: FU("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, iU.jsx)(cU, {
          header: FU("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== tU && (0, iU.jsx)(cU, {
          header: FU("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, iU.jsx)(cU, {
          header: FU("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function cU(UU) {
      let {
        header: uU,
        noaAction: FU
      } = UU;
      return (0, iU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, iU.jsx)("div", {
          className: "KeyHeader",
          children: uU
        }), (0, iU.jsx)(LU.d, {
          noaAction: FU
        })]
      })
    }

    function zU(UU) {
      let {
        showingMovementControls: uU
      } = UU;
      const {
        isTouchScreen: FU
      } = (0, xU.m)(["isTouchScreen"]), aU = (0, eU.z)(), gU = (0, qU.e)("OpenShop"), [pU, nU] = (0, tU.useState)(!1), dU = `SeenShopControls|${(0,KU.g)("connectedGame",(UU=>UU.gameNameWithVariation))}`, LU = () => (!(0, eU.m)() || null !== (0, bU.b)("OpenShop")) && !WU.g.getItem(dU) && oU.d.get("shopInfo") && !uU, CU = () => (nU(!0), WU.g.setItem(dU, !0), (0, eU.m)() || AU.h.ao("showShopTouchTutorial"), setTimeout((() => {
        nU(!1)
      }), 7e3));
      (0, tU.useEffect)((() => {
        let UU;
        const uU = AU.h.subscribe("showShopTutorial", (() => {
          LU() && (UU = CU())
        }));
        return () => {
          clearTimeout(UU), AU.h.unsubscribe(uU)
        }
      }), [uU]);
      const vU = (0, tU.useRef)();
      return (0, NU.f)("currencyAmounts", (UU => {
        if (LU()) {
          let FU = !1;
          const tU = oU.d.get("shopInfo");
          for (const aU in tU) {
            for (const gU in tU[aU].items) {
              var uU;
              const pU = tU[aU].items[gU];
              if (void 0 !== pU.currency && UU[pU.currency] && pU.cost <= UU[pU.currency].amount && (null === (uU = pU.hidden) || void 0 === uU || !uU)) {
                FU = !0;
                break
              }
            }
            if (FU) break
          }
          FU && (vU.current = CU())
        }
      })), (0, tU.useEffect)((() => () => {
        clearTimeout(vU.current)
      }), [uU]), !pU || aU && !gU ? null : (0, iU.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: FU && !aU ? null : (0, iU.jsx)(cU, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  39935: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => LU,
      e: () => xU,
      i: () => CU,
      j: () => bU,
      l: () => qU,
      m: () => eU,
      q: () => KU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(39933),
      nU = FU(25),
      NU = FU(3855),
      dU = FU(1825),
      AU = FU(5406),
      oU = FU(39941),
      WU = FU(1548);

    function KU(UU, uU) {
      const FU = (0, tU.useRef)(null);
      return (0, tU.useLayoutEffect)((() => (pU.f.set(UU, FU.current, uU), () => {
        pU.f.set(UU, null)
      })), [UU, uU]), FU
    }
    const xU = {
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
      LU = (0, tU.forwardRef)((function(UU, uU) {
        let {
          slot: FU,
          canvasZone: aU = !1,
          lit: pU = !1,
          label: NU,
          className: dU,
          children: oU,
          ...KU
        } = UU;
        return (0, tU.useEffect)((() => (nU.h.ao(AU.d), () => {
          nU.h.ao(AU.d)
        })), []), (0, WU.jsx)("div", {
          ref: uU,
          className: gU()("TouchKeyHit", `TouchSlot${FU}`, dU, {
            CanvasZone: aU
          }),
          ...KU,
          children: (0, WU.jsxs)("div", {
            className: gU()("TouchKey", {
              Lit: pU,
              Labelled: void 0 !== NU
            }),
            children: [oU, void 0 !== NU && (0, WU.jsx)("span", {
              className: "TouchKeyLabel",
              children: NU
            })]
          })
        })
      }));

    function eU(UU, uU) {
      (0, tU.useEffect)((() => () => {
        uU.current && (uU.current = !1, (0, NU.D)(UU, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function bU(UU) {
      const uU = uU => FU => {
        (0, dU.k)(FU.currentTarget, uU), UU(uU, FU.nativeEvent)
      };
      return {
        onPointerDown: uU(!0),
        onPointerUp: uU(!1),
        onPointerCancel: uU(!1)
      }
    }

    function qU(UU, uU) {
      const FU = (0, tU.useRef)(!1);
      eU(UU, FU);
      const aU = (0, tU.useRef)(null),
        gU = (uU, tU) => {
          uU && FU.current && (0, NU.D)(UU, !1, tU), FU.current = uU, (0, NU.D)(UU, uU, tU)
        },
        pU = () => {
          FU.current && (aU.current && (0, dU.k)(aU.current, !1), gU(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, tU.useEffect)((() => {
        uU || pU()
      }), [uU]);
      const nU = (0, oU.d)(pU, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: aU,
        handlers: {
          ...nU,
          ...bU(gU)
        }
      }
    }

    function CU(UU, uU) {
      return UU.filter((UU => null !== UU)).slice(0, uU.length).map(((UU, FU) => {
        const aU = uU[FU];
        return (0, WU.jsx)(tU.Fragment, {
          children: UU.render(aU)
        }, `${UU.id}:${aU}`)
      }))
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  39837: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU,
      d: () => nU,
      e: () => dU
    });
    var tU = FU(55);
    const aU = new Set,
      gU = new Set;

    function pU() {
      for (const UU of gU) UU()
    }

    function nU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, tU.useEffect)((() => UU ? function() {
        const UU = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return aU.add(UU), pU(), () => {
          aU.delete(UU) && pU()
        }
      }(uU) : void 0), [UU, uU]), (0, tU.useEffect)((() => {
        UU && pU()
      }), [UU, FU])
    }

    function NU() {
      const UU = [];
      for (const {
          element: FU
        }
        of aU) {
        var uU;
        if (null === FU) return {
          anywhere: !0,
          boxes: []
        };
        const tU = null === (uU = FU.current) || void 0 === uU ? void 0 : uU.getBoundingClientRect();
        tU && tU.width > 0 && UU.push(tU)
      }
      return {
        anywhere: !1,
        boxes: UU
      }
    }

    function dU(UU) {
      return gU.add(UU), () => {
        gU.delete(UU)
      }
    }
  },
  39941: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU
    });
    var tU = FU(55);
    const aU = new Set;

    function gU(UU) {
      const uU = new Set(Array.from(UU.touches, (UU => UU.identifier)));
      for (const FU of aU) {
        for (const UU of FU.ids) uU.has(UU) || FU.ids.delete(UU);
        if (0 === FU.ids.size) {
          aU.delete(FU);
          FU.pressesOnPointerDown && "touchstart" === UU.type && Array.from(UU.changedTouches).some((UU => UU.target instanceof Node && FU.element.contains(UU.target))) || FU.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const nU of ["touchstart", "touchmove"]) window.addEventListener(nU, gU, {
        capture: !0,
        passive: !0
      });

    function pU(UU) {
      let {
        pressesOnPointerDown: uU = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FU = (0, tU.useRef)(UU);
      FU.current = UU;
      const gU = (0, tU.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: uU,
        release: () => {
          FU.current()
        }
      });
      (0, tU.useEffect)((() => {
        const UU = gU.current;
        return () => {
          aU.delete(UU), UU.ids.clear()
        }
      }), []);
      const pU = UU => {
        const uU = gU.current;
        for (const FU of Array.from(UU.changedTouches)) uU.ids.delete(FU.identifier);
        0 === uU.ids.size && aU.delete(uU)
      };
      return {
        onTouchStart: UU => {
          const uU = gU.current;
          uU.element = UU.currentTarget;
          for (const FU of Array.from(UU.changedTouches)) FU.target instanceof Node && UU.currentTarget.contains(FU.target) && uU.ids.add(FU.identifier);
          uU.ids.size > 0 && aU.add(uU)
        },
        onTouchEnd: pU,
        onTouchCancel: pU
      }
    }
  },
  36932: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => NU,
      f: () => dU,
      j: () => AU,
      l: () => xU
    });
    var tU = FU(55),
      aU = FU(5075),
      gU = FU(4003),
      pU = FU(25);
    const nU = 8,
      NU = "InGameHeaderContainer",
      dU = "TopRightElements";

    function AU(UU) {
      const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const uU = document.querySelector(`.${NU}`),
          FU = document.querySelector(`.${dU}`),
          tU = () => {
            const tU = UU.getBoundingClientRect(),
              aU = uU ? uU.getBoundingClientRect().right : 0,
              pU = FU ? FU.getBoundingClientRect().left : window.innerWidth,
              NU = tU.left < aU + nU,
              dU = tU.right > pU - nU;
            gU(NU || dU)
          };
        tU();
        const aU = new ResizeObserver(tU);
        return aU.observe(UU), uU && aU.observe(uU), FU && aU.observe(FU), () => {
          aU.disconnect()
        }
      }), [UU, uU]), FU
    }
    const oU = `.InGameUi .${NU}`,
      WU = [oU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      KU = 1e3;

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aU, NU] = (0, tU.useState)(null);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const tU = new ResizeObserver((() => {
          dU()
        }));
        tU.observe(UU), uU && uU !== UU && tU.observe(uU);
        let aU = [];

        function dU() {
          var gU, pU, dU;
          const AU = UU.getBoundingClientRect(),
            KU = function() {
              const UU = WU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const uU of UU) aU.includes(uU) || tU.observe(uU);
              for (const uU of aU) UU.includes(uU) || tU.unobserve(uU);
              return aU = UU, UU
            }(),
            xU = KU.filter((UU => {
              const uU = UU.getBoundingClientRect();
              return uU.width > 0 && uU.height > 0 && AU.left < uU.right + nU && AU.right > uU.left - nU
            }));
          if (0 === xU.length && !FU) return void NU(null);
          const LU = KU.find((UU => UU.matches(oU))),
            eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
            bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
          NU(Math.ceil(eU + nU / 2) - Math.round(bU))
        }
        const AU = setInterval(dU, KU);
        dU(), window.addEventListener("resize", dU);
        const xU = (0, pU.j)(gU.e, dU);
        return () => {
          tU.disconnect(), clearInterval(AU), window.removeEventListener("resize", dU), xU()
        }
      }), [UU, uU, FU]), aU
    }
  },
  39982: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => aU,
      j: () => gU
    });
    var tU = FU(55);

    function aU(UU) {
      return nU(UU, NU)
    }

    function gU(UU) {
      return nU(UU, dU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function nU(UU, uU) {
      const [, FU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (0 === UU) return;
        const tU = window.setInterval((() => {
          const tU = uU(UU);
          FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
            endsAt: UU,
            value: tU
          }))
        }), 250);
        return () => {
          window.clearInterval(tU)
        }
      }), [UU, uU]), uU(UU)
    }

    function NU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function dU(UU) {
      return Math.max(0, Math.ceil(NU(UU)))
    }
  },
  10820: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      c: () => dU,
      e: () => oU,
      h: () => AU,
      k: () => NU,
      l: () => KU
    });
    var tU = FU(25),
      aU = FU(2393),
      gU = FU(1740),
      pU = FU(1727);
    const nU = UU => {
        var uU, FU;
        return (0, pU.m)() && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getGlyphForNoaAction(UU)) && void 0 !== uU ? uU : null
      },
      NU = "controllerGlyph:",
      dU = UU => {
        var uU, FU;
        return null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconName(UU)) && void 0 !== uU ? uU : `${NU}xbox/${UU}`
      },
      AU = UU => UU.startsWith(NU),
      oU = UU => {
        var uU, FU;
        return AU(UU) && null !== (uU = null === (FU = (0, gU.h)()) || void 0 === FU ? void 0 : FU.getPadGlyphIconUrl(UU)) && void 0 !== uU ? uU : null
      },
      WU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", pU.e, aU.d, aU.c],
      KU = UU => {
        const uU = WU.map((uU => tU.h.subscribe(uU, UU)));
        return () => {
          for (const UU of uU) tU.h.unsubscribe(UU)
        }
      }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  41877: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU,
      e: () => aU
    });
    var tU = FU(384);
    const aU = (0, tU.Fb)([0, 0, -1]),
      gU = [{
        name: "S",
        bearing: (0, tU.Fb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, tU.Fb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: aU
      }, {
        name: "W",
        bearing: (0, tU.Fb)([1, 0, 0])
      }]
  },
  41868: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      f: () => gU
    });
    var tU = FU(41877);

    function aU(UU, uU, FU) {
      return [100 * (FU.mapMaxX - UU) / (FU.mapMaxX - FU.mapMinX), 100 * (uU - FU.mapMinZ) / (FU.mapMaxZ - FU.mapMinZ)]
    }

    function gU(UU, uU, FU, gU) {
      const [pU, nU] = aU(UU, uU, gU), NU = tU.e - FU;
      return {
        rotation: NU,
        transform: `rotate(${NU}rad) translate(-${pU}%, -${nU}%)`
      }
    }
  },
  39933: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU,
      e: () => WU,
      f: () => bU,
      g: () => dU
    });
    var tU = FU(22),
      aU = FU(3850),
      gU = FU(3855),
      pU = FU(3862),
      nU = FU(4003),
      NU = FU(25);

    function dU(UU, uU) {
      return (!(0, pU.d)() || 0 === UU && 0 === uU) && (0, gU.A)(aU.j.Joystick, 0, UU, uU, 0)
    }
    const AU = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function oU(UU) {
      return UU.classList.contains("TouchKeyHit") && KU() ? null : UU.firstElementChild
    }

    function WU(UU) {
      return UU.classList.contains("TouchKeyHit") && !UU.classList.contains("CanvasZone") ? {
        whole: !KU(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: xU(oU(UU))
      }
    }

    function KU() {
      return document.documentElement.classList.contains(nU.l)
    }

    function xU(UU) {
      return !(UU instanceof HTMLElement) || UU.offsetWidth <= 0 || UU.offsetHeight <= 0 ? null : {
        width: UU.offsetWidth,
        height: UU.offsetHeight
      }
    }

    function LU(UU, uU) {
      const FU = UU => Math.min(65535, Math.round(4 * UU));
      return (FU(UU) | FU(uU) << 16) >>> 0
    }

    function eU(UU) {
      return {
        x: UU.left + UU.width / 2,
        y: UU.top + UU.height / 2,
        radius: Math.min(UU.width, UU.height) / 2
      }
    }
    const bU = new class {
      constructor(UU) {
        this.write = UU, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        uU ? this.elements.set(UU, {
          element: uU,
          hidden: FU
        }) : this.elements.delete(UU), this.measureOne(UU)
      }
      measure() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = UU.left, this.canvasTop = UU.top;
        for (const uU of this.elements.keys()) this.measureOne(uU)
      }
      hitZone(UU, uU) {
        let FU = null,
          tU = 1;
        for (const aU of this.elements.keys()) {
          const gU = this.shown(aU);
          if (!gU) continue;
          const {
            rect: pU,
            element: nU
          } = gU, NU = eU(pU), dU = Math.max(0, pU.width / 2 - NU.radius), AU = Math.max(0, pU.height / 2 - NU.radius), WU = Math.max(0, Math.abs(UU - NU.x) - dU), KU = Math.max(0, Math.abs(uU - NU.y) - AU), LU = nU.firstElementChild;
          let bU = Math.hypot(WU, KU) / NU.radius;
          const qU = xU(oU(nU));
          qU && (bU = Math.min(bU, Math.max(2 * Math.abs(UU - NU.x) / qU.width, 2 * Math.abs(uU - NU.y) / qU.height))), bU < tU && (FU = {
            code: aU,
            element: nU,
            key: LU,
            ...NU
          }, tU = bU)
        }
        return FU
      }
      measureOne(UU) {
        const uU = this.shown(UU);
        if (!uU) return void this.write(aU.j.TouchZone, UU, 0, 0, 0);
        const {
          rect: FU,
          element: tU
        } = uU, gU = eU(FU);
        this.write(aU.j.TouchZone, UU, gU.x - this.canvasLeft, gU.y - this.canvasTop, LU(FU.width, FU.height));
        const pU = xU(oU(tU));
        this.write(aU.j.TouchZone, 256 | UU, 0, 0, pU ? LU(pU.width, pU.height) : 0)
      }
      shown(UU) {
        const uU = this.elements.get(UU),
          FU = tU.d.get("worldPanelHud");
        if (!uU || uU.hidden || "none" === FU) return null;
        const aU = uU.element.getBoundingClientRect();
        return aU.width <= 0 || aU.height <= 0 ? null : {
          rect: aU,
          element: uU.element
        }
      }
    }(gU.A);
    (0, NU.j)(nU.e, (() => {
      bU.measure()
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);