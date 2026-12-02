export const id = 30;
export const ids = [30];
export const modules = {
  39550: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      d: () => wU,
      h: () => hU,
      i: () => TU
    });
    var qU = yU(36417),
      RU = yU(3796),
      DU = yU(3799),
      VU = yU(10471),
      kU = yU(1793),
      MU = yU(68),
      ZU = yU(76),
      nU = yU(1548);

    function TU() {
      var UU;
      return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
        children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function hU(UU) {
      var oU;
      let {
        show: yU
      } = UU;
      (0, kU.l)(RU.f, (0, RU.D)());
      const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
      return (0, MU.useEffect)((() => {
        var UU;
        yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
      }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
        showing: yU,
        globallyUniqueKey: "clientGameMenu",
        children: null === ZU || void 0 === ZU ? void 0 : ZU.content
      })
    }
    const PU = new Map,
      pU = new Set;

    function mU(UU, oU) {
      oU ? PU.set(UU, oU) : PU.delete(UU);
      for (const yU of pU) yU()
    }

    function CU(UU) {
      let {
        placement: oU = "bottom"
      } = UU;
      const yU = (0, MU.useRef)(null);
      return (0, MU.useLayoutEffect)((() => {
        const UU = yU.current;
        return mU(oU, UU), () => {
          PU.get(oU) === UU && mU(oU, null)
        }
      }), [oU]), (0, nU.jsx)("div", {
        ref: yU,
        id: `clientGameHud-${oU}`,
        style: {
          display: "contents"
        }
      })
    }

    function wU(UU) {
      let {
        children: oU,
        placement: yU = "bottom"
      } = UU;
      const [qU, RU] = (0, MU.useState)((() => {
        var UU;
        return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
      }));
      return (0, MU.useEffect)((() => {
        const UU = () => {
          var UU;
          RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
        };
        return pU.add(UU), UU(), () => {
          pU.delete(UU)
        }
      }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
    }
  },
  39430: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => YU,
      g: () => OU,
      k: () => JU,
      m: () => rU,
      n: () => aU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(4929),
      kU = yU(390),
      MU = yU(3761),
      ZU = yU(5327),
      nU = yU(28),
      TU = yU(2367),
      hU = yU(38),
      PU = yU(2385),
      pU = yU(21),
      mU = yU(2390),
      CU = yU(1744),
      wU = yU(10575),
      KU = yU(2427),
      FU = yU(1440),
      eU = yU(39432),
      lU = yU(1548);
    const sU = 7e3;

    function rU() {
      const {
        loadingOverlayVisible: UU,
        openInGameMenuName: oU,
        openEverythingMenuName: yU
      } = (0, pU.q)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), qU = (0, ZU.d)();
      return UU || null !== oU || null !== yU || qU
    }

    function aU(UU, oU, yU) {
      const RU = (0, qU.useRef)(yU);
      RU.current = yU;
      const DU = (0, qU.useRef)({
        card: UU,
        ms: 0
      });
      (0, qU.useEffect)((() => {
        if (oU || null === UU) return;
        DU.current.card !== UU && (DU.current = {
          card: UU,
          ms: 0
        });
        const yU = DU.current,
          qU = performance.now(),
          VU = setTimeout((() => {
            RU.current()
          }), sU - yU.ms);
        return () => {
          clearTimeout(VU), yU.ms += performance.now() - qU
        }
      }), [oU, UU])
    }
    const OU = (0, qU.memo)((function() {
      const {
        isTouchScreen: UU
      } = (0, pU.q)(["isTouchScreen"]), oU = (0, CU.y)();
      (0, VU.c)();
      const yU = (0, MU.g)("showBasicMovementControls"),
        [RU, ZU] = (0, qU.useState)("movement"),
        TU = "movement" === RU,
        PU = oU && !1 !== yU;
      (0, qU.useEffect)((() => {
        "padActions" !== RU || PU || ZU("done")
      }), [RU, PU]);
      const mU = rU();
      aU("done" === RU ? null : RU, mU, (() => {
        ZU("movement" === RU && (0, CU.n)() ? "padActions" : "done")
      }));
      const wU = hU.k.getItem(kU.Nb) > 2,
        KU = (!UU || oU) && TU && !1 !== yU,
        FU = "padActions" === RU && PU,
        sU = (0, qU.useRef)(null);
      (0, eU.e)(!wU && !mU && KU, sU), (0, eU.e)(!wU && !mU && FU);
      const OU = !wU && KU;
      return (0, qU.useEffect)((() => {
        OU && !mU && nU.m.MT("controlsTutorialShown", "movement")
      }), [OU, mU]), wU ? (0, lU.jsx)(QU, {
        showingMovementControls: !1
      }) : (0, lU.jsxs)(lU.Fragment, {
        children: [KU ? (0, lU.jsxs)("div", {
          ref: sU,
          className: DU()("ControlsTutorialDiv", {
            Covered: mU
          }),
          children: [(0, lU.jsx)(JU, {}), (0, lU.jsx)(YU, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, lU.jsx)(YU, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, FU && (0, lU.jsx)(GU, {
          covered: mU
        }), (0, lU.jsx)(QU, {
          showingMovementControls: "done" !== RU
        })]
      })
    }));

    function JU() {
      const UU = (0, CU.y)();
      return (0, lU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lU.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), UU && (0, lU.jsx)(mU.d, {
          noaAction: "forward"
        }), !UU && (0, lU.jsxs)(lU.Fragment, {
          children: [(0, lU.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, lU.jsx)(mU.d, {
              noaAction: "forward"
            })
          }), (0, lU.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, lU.jsx)(mU.d, {
              noaAction: "left"
            }), (0, lU.jsx)(mU.d, {
              noaAction: "backward"
            }), (0, lU.jsx)(mU.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function GU(UU) {
      let {
        covered: oU
      } = UU;
      const {
        t: yU
      } = (0, FU.J)(), qU = (0, MU.g)("useInventory");
      return (0, lU.jsxs)("div", {
        className: DU()("ControlsTutorialDiv", {
          Covered: oU
        }),
        children: [(0, lU.jsx)(YU, {
          header: yU("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, lU.jsx)(YU, {
          header: yU("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== qU && (0, lU.jsx)(YU, {
          header: yU("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, lU.jsx)(YU, {
          header: yU("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function YU(UU) {
      let {
        header: oU,
        noaAction: yU
      } = UU;
      return (0, lU.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, lU.jsx)("div", {
          className: "KeyHeader",
          children: oU
        }), (0, lU.jsx)(mU.d, {
          noaAction: yU
        })]
      })
    }

    function QU(UU) {
      let {
        showingMovementControls: oU
      } = UU;
      const {
        isTouchScreen: yU
      } = (0, pU.q)(["isTouchScreen"]), RU = (0, CU.y)(), DU = (0, KU.d)("OpenShop"), [VU, kU] = (0, qU.useState)(!1), ZU = `SeenShopControls|${(0,PU.g)("connectedGame",(UU=>UU.gameNameWithVariation))}`, mU = () => (!(0, CU.n)() || null !== (0, wU.d)("OpenShop")) && !hU.k.getItem(ZU) && TU.d.get("shopInfo") && !oU, FU = () => (kU(!0), hU.k.setItem(ZU, !0), (0, CU.n)() || nU.m.MT("showShopTouchTutorial"), setTimeout((() => {
        kU(!1)
      }), 7e3));
      (0, qU.useEffect)((() => {
        let UU;
        const oU = nU.m.subscribe("showShopTutorial", (() => {
          mU() && (UU = FU())
        }));
        return () => {
          clearTimeout(UU), nU.m.unsubscribe(oU)
        }
      }), [oU]);
      const eU = (0, qU.useRef)();
      return (0, MU.e)("currencyAmounts", (UU => {
        if (mU()) {
          let yU = !1;
          const qU = TU.d.get("shopInfo");
          for (const RU in qU) {
            for (const DU in qU[RU].items) {
              var oU;
              const VU = qU[RU].items[DU];
              if (void 0 !== VU.currency && UU[VU.currency] && VU.cost <= UU[VU.currency].amount && (null === (oU = VU.hidden) || void 0 === oU || !oU)) {
                yU = !0;
                break
              }
            }
            if (yU) break
          }
          yU && (eU.current = FU())
        }
      })), (0, qU.useEffect)((() => () => {
        clearTimeout(eU.current)
      }), [oU]), !VU || RU && !DU ? null : (0, lU.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: yU && !RU ? null : (0, lU.jsx)(YU, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  39432: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => MU,
      e: () => kU,
      h: () => ZU
    });
    var qU = yU(68);
    const RU = new Set,
      DU = new Set;

    function VU() {
      for (const UU of DU) UU()
    }

    function kU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, qU.useEffect)((() => UU ? function() {
        const UU = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return RU.add(UU), VU(), () => {
          RU.delete(UU) && VU()
        }
      }(oU) : void 0), [UU, oU]), (0, qU.useEffect)((() => {
        UU && VU()
      }), [UU, yU])
    }

    function MU() {
      const UU = [];
      for (const {
          element: yU
        }
        of RU) {
        var oU;
        if (null === yU) return {
          anywhere: !0,
          boxes: []
        };
        const qU = null === (oU = yU.current) || void 0 === oU ? void 0 : oU.getBoundingClientRect();
        qU && qU.width > 0 && UU.push(qU)
      }
      return {
        anywhere: !1,
        boxes: UU
      }
    }

    function ZU(UU) {
      return DU.add(UU), () => {
        DU.delete(UU)
      }
    }
  },
  36608: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      e: () => MU,
      h: () => ZU,
      l: () => nU,
      n: () => pU
    });
    var qU = yU(68),
      RU = yU(4929),
      DU = yU(3884),
      VU = yU(28);
    const kU = 8,
      MU = "InGameHeaderContainer",
      ZU = "TopRightElements";

    function nU(UU) {
      const [oU] = (0, RU.c)(), [yU, DU] = (0, qU.useState)(!1);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const oU = document.querySelector(`.${MU}`),
          yU = document.querySelector(`.${ZU}`),
          qU = () => {
            const qU = UU.getBoundingClientRect(),
              RU = oU ? oU.getBoundingClientRect().right : 0,
              VU = yU ? yU.getBoundingClientRect().left : window.innerWidth,
              MU = qU.left < RU + kU,
              ZU = qU.right > VU - kU;
            DU(MU || ZU)
          };
        qU();
        const RU = new ResizeObserver(qU);
        return RU.observe(UU), oU && RU.observe(oU), yU && RU.observe(yU), () => {
          RU.disconnect()
        }
      }), [UU, oU]), yU
    }
    const TU = `.InGameUi .${MU}`,
      hU = [TU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PU = 1e3;

    function pU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [RU, MU] = (0, qU.useState)(null);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const qU = new ResizeObserver((() => {
          ZU()
        }));
        qU.observe(UU), oU && oU !== UU && qU.observe(oU);
        let RU = [];

        function ZU() {
          var DU, VU, ZU;
          const nU = UU.getBoundingClientRect(),
            PU = function() {
              const UU = hU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const oU of UU) RU.includes(oU) || qU.observe(oU);
              for (const oU of RU) UU.includes(oU) || qU.unobserve(oU);
              return RU = UU, UU
            }(),
            pU = PU.filter((UU => {
              const oU = UU.getBoundingClientRect();
              return oU.width > 0 && oU.height > 0 && nU.left < oU.right + kU && nU.right > oU.left - kU
            }));
          if (0 === pU.length && !yU) return void MU(null);
          const mU = PU.find((UU => UU.matches(TU))),
            CU = Math.max(null !== (DU = null === mU || void 0 === mU ? void 0 : mU.getBoundingClientRect().bottom) && void 0 !== DU ? DU : 0, ...pU.map((UU => UU.getBoundingClientRect().bottom))),
            wU = null !== (VU = null === oU || void 0 === oU || null === (ZU = oU.offsetParent) || void 0 === ZU ? void 0 : ZU.getBoundingClientRect().top) && void 0 !== VU ? VU : 0;
          MU(Math.ceil(CU + kU / 2) - Math.round(wU))
        }
        const nU = setInterval(ZU, PU);
        ZU(), window.addEventListener("resize", ZU);
        const pU = (0, VU.o)(DU.h, ZU);
        return () => {
          qU.disconnect(), clearInterval(nU), window.removeEventListener("resize", ZU), pU()
        }
      }), [UU, oU, yU]), RU
    }
  },
  39579: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU,
      i: () => RU,
      m: () => DU
    });
    var qU = yU(68);

    function RU(UU) {
      return kU(UU, MU)
    }

    function DU(UU) {
      return kU(UU, ZU)
    }

    function VU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function kU(UU, oU) {
      const [, yU] = (0, qU.useState)(null);
      return (0, qU.useEffect)((() => {
        if (0 === UU) return;
        const qU = window.setInterval((() => {
          const qU = oU(UU);
          yU((oU => (null === oU || void 0 === oU ? void 0 : oU.endsAt) === UU && oU.value === qU ? oU : {
            endsAt: UU,
            value: qU
          }))
        }), 250);
        return () => {
          window.clearInterval(qU)
        }
      }), [UU, oU]), oU(UU)
    }

    function MU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function ZU(UU) {
      return Math.max(0, Math.ceil(MU(UU)))
    }
  },
  10575: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      f: () => ZU,
      i: () => TU,
      k: () => nU,
      n: () => MU,
      o: () => PU
    });
    var qU = yU(28),
      RU = yU(2431),
      DU = yU(1760),
      VU = yU(1744);
    const kU = UU => {
        var oU, yU;
        return (0, VU.n)() && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getGlyphForNoaAction(UU)) && void 0 !== oU ? oU : null
      },
      MU = "controllerGlyph:",
      ZU = UU => {
        var oU, yU;
        return null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconName(UU)) && void 0 !== oU ? oU : `${MU}xbox/${UU}`
      },
      nU = UU => UU.startsWith(MU),
      TU = UU => {
        var oU, yU;
        return nU(UU) && null !== (oU = null === (yU = (0, DU.g)()) || void 0 === yU ? void 0 : yU.getPadGlyphIconUrl(UU)) && void 0 !== oU ? oU : null
      },
      hU = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", VU.e, RU.f, RU.e],
      PU = UU => {
        const oU = hU.map((oU => qU.m.subscribe(oU, UU)));
        return () => {
          for (const UU of oU) qU.m.unsubscribe(UU)
        }
      }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  41471: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU,
      f: () => RU
    });
    var qU = yU(411);
    const RU = (0, qU._b)([0, 0, -1]),
      DU = [{
        name: "S",
        bearing: (0, qU._b)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, qU._b)([-1, 0, 0])
      }, {
        name: "N",
        bearing: RU
      }, {
        name: "W",
        bearing: (0, qU._b)([1, 0, 0])
      }]
  },
  41463: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU,
      i: () => DU
    });
    var qU = yU(41471);

    function RU(UU, oU, yU) {
      return [100 * (yU.mapMaxX - UU) / (yU.mapMaxX - yU.mapMinX), 100 * (oU - yU.mapMinZ) / (yU.mapMaxZ - yU.mapMinZ)]
    }

    function DU(UU, oU, yU, DU) {
      const [VU, kU] = RU(UU, oU, DU), MU = qU.f - yU;
      return {
        rotation: MU,
        transform: `rotate(${MU}rad) translate(-${VU}%, -${kU}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);