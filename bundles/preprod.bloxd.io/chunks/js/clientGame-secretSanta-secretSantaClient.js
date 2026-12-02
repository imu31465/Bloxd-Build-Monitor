export const id = 29;
export const ids = [29];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
  39400: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => rV,
      c: () => OV,
      d: () => FV,
      g: () => lV,
      k: () => EV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(4906),
      SV = PV(396),
      gV = PV(3727),
      jV = PV(5271),
      ZV = PV(32),
      cV = PV(2323),
      bV = PV(42),
      kV = PV(2337),
      LV = PV(24),
      TV = PV(2349),
      wV = PV(1669),
      nV = PV(10579),
      eV = PV(2382),
      sV = PV(1338),
      YV = PV(39407),
      UV = PV(1452);
    const CV = 7e3;

    function lV() {
      const {
        loadingOverlayVisible: VV,
        openInGameMenuName: XV,
        openEverythingMenuName: PV
      } = (0, LV.k)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), tV = (0, jV.e)();
      return VV || null !== XV || null !== PV || tV
    }

    function EV(VV, XV, PV) {
      const pV = (0, tV.useRef)(PV);
      pV.current = PV;
      const fV = (0, tV.useRef)({
        card: VV,
        ms: 0
      });
      (0, tV.useEffect)((() => {
        if (XV || null === VV) return;
        fV.current.card !== VV && (fV.current = {
          card: VV,
          ms: 0
        });
        const PV = fV.current,
          tV = performance.now(),
          IV = setTimeout((() => {
            pV.current()
          }), CV - PV.ms);
        return () => {
          clearTimeout(IV), PV.ms += performance.now() - tV
        }
      }), [XV, VV])
    }
    const OV = (0, tV.memo)((function() {
      const {
        isTouchScreen: VV
      } = (0, LV.k)(["isTouchScreen"]), XV = (0, wV.x)();
      (0, IV.b)();
      const PV = (0, gV.k)("showBasicMovementControls"),
        [pV, jV] = (0, tV.useState)("movement"),
        cV = "movement" === pV,
        kV = XV && !1 !== PV;
      (0, tV.useEffect)((() => {
        "padActions" !== pV || kV || jV("done")
      }), [pV, kV]);
      const TV = lV();
      EV("done" === pV ? null : pV, TV, (() => {
        jV("movement" === pV && (0, wV.i)() ? "padActions" : "done")
      }));
      const nV = bV.l.getItem(SV.Gb) > 2,
        eV = (!VV || XV) && cV && !1 !== PV,
        sV = "padActions" === pV && kV,
        CV = (0, tV.useRef)(null);
      (0, YV.d)(!nV && !TV && eV, CV), (0, YV.d)(!nV && !TV && sV);
      const OV = !nV && eV;
      return (0, tV.useEffect)((() => {
        OV && !TV && ZV.j.mZ("controlsTutorialShown", "movement")
      }), [OV, TV]), nV ? (0, UV.jsx)(WV, {
        showingMovementControls: !1
      }) : (0, UV.jsxs)(UV.Fragment, {
        children: [eV ? (0, UV.jsxs)("div", {
          ref: CV,
          className: fV()("ControlsTutorialDiv", {
            Covered: TV
          }),
          children: [(0, UV.jsx)(FV, {}), (0, UV.jsx)(rV, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, UV.jsx)(rV, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, sV && (0, UV.jsx)(KV, {
          covered: TV
        }), (0, UV.jsx)(WV, {
          showingMovementControls: "done" !== pV
        })]
      })
    }));

    function FV() {
      const VV = (0, wV.x)();
      return (0, UV.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, UV.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), VV && (0, UV.jsx)(TV.d, {
          noaAction: "forward"
        }), !VV && (0, UV.jsxs)(UV.Fragment, {
          children: [(0, UV.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, UV.jsx)(TV.d, {
              noaAction: "forward"
            })
          }), (0, UV.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, UV.jsx)(TV.d, {
              noaAction: "left"
            }), (0, UV.jsx)(TV.d, {
              noaAction: "backward"
            }), (0, UV.jsx)(TV.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function KV(VV) {
      let {
        covered: XV
      } = VV;
      const {
        t: PV
      } = (0, sV.F)(), tV = (0, gV.k)("useInventory");
      return (0, UV.jsxs)("div", {
        className: fV()("ControlsTutorialDiv", {
          Covered: XV
        }),
        children: [(0, UV.jsx)(rV, {
          header: PV("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, UV.jsx)(rV, {
          header: PV("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== tV && (0, UV.jsx)(rV, {
          header: PV("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, UV.jsx)(rV, {
          header: PV("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function rV(VV) {
      let {
        header: XV,
        noaAction: PV
      } = VV;
      return (0, UV.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, UV.jsx)("div", {
          className: "KeyHeader",
          children: XV
        }), (0, UV.jsx)(TV.d, {
          noaAction: PV
        })]
      })
    }

    function WV(VV) {
      let {
        showingMovementControls: XV
      } = VV;
      const {
        isTouchScreen: PV
      } = (0, LV.k)(["isTouchScreen"]), pV = (0, wV.x)(), fV = (0, eV.c)("OpenShop"), [IV, SV] = (0, tV.useState)(!1), jV = `SeenShopControls|${(0,kV.d)("connectedGame",(VV=>VV.gameNameWithVariation))}`, TV = () => (!(0, wV.i)() || null !== (0, nV.d)("OpenShop")) && !bV.l.getItem(jV) && cV.c.get("shopInfo") && !XV, sV = () => (SV(!0), bV.l.setItem(jV, !0), (0, wV.i)() || ZV.j.mZ("showShopTouchTutorial"), setTimeout((() => {
        SV(!1)
      }), 7e3));
      (0, tV.useEffect)((() => {
        let VV;
        const XV = ZV.j.subscribe("showShopTutorial", (() => {
          TV() && (VV = sV())
        }));
        return () => {
          clearTimeout(VV), ZV.j.unsubscribe(XV)
        }
      }), [XV]);
      const YV = (0, tV.useRef)();
      return (0, gV.g)("currencyAmounts", (VV => {
        if (TV()) {
          let PV = !1;
          const tV = cV.c.get("shopInfo");
          for (const pV in tV) {
            for (const fV in tV[pV].items) {
              var XV;
              const IV = tV[pV].items[fV];
              if (void 0 !== IV.currency && VV[IV.currency] && IV.cost <= VV[IV.currency].amount && (null === (XV = IV.hidden) || void 0 === XV || !XV)) {
                PV = !0;
                break
              }
            }
            if (PV) break
          }
          PV && (YV.current = sV())
        }
      })), (0, tV.useEffect)((() => () => {
        clearTimeout(YV.current)
      }), [XV]), !IV || pV && !fV ? null : (0, UV.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: PV && !pV ? null : (0, UV.jsx)(rV, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  39407: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => gV,
      d: () => SV,
      g: () => jV
    });
    var tV = PV(70);
    const pV = new Set,
      fV = new Set;

    function IV() {
      for (const VV of fV) VV()
    }

    function SV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, tV.useEffect)((() => VV ? function() {
        const VV = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return pV.add(VV), IV(), () => {
          pV.delete(VV) && IV()
        }
      }(XV) : void 0), [VV, XV]), (0, tV.useEffect)((() => {
        VV && IV()
      }), [VV, PV])
    }

    function gV() {
      const VV = [];
      for (const {
          element: PV
        }
        of pV) {
        var XV;
        if (null === PV) return {
          anywhere: !0,
          boxes: []
        };
        const tV = null === (XV = PV.current) || void 0 === XV ? void 0 : XV.getBoundingClientRect();
        tV && tV.width > 0 && VV.push(tV)
      }
      return {
        anywhere: !1,
        boxes: VV
      }
    }

    function jV(VV) {
      return fV.add(VV), () => {
        fV.delete(VV)
      }
    }
  },
  36623: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => gV,
      h: () => jV,
      k: () => ZV,
      n: () => LV
    });
    var tV = PV(70),
      pV = PV(4906),
      fV = PV(3860),
      IV = PV(32);
    const SV = 8,
      gV = "InGameHeaderContainer",
      jV = "TopRightElements";

    function ZV(VV) {
      const [XV] = (0, pV.b)(), [PV, fV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const XV = document.querySelector(`.${gV}`),
          PV = document.querySelector(`.${jV}`),
          tV = () => {
            const tV = VV.getBoundingClientRect(),
              pV = XV ? XV.getBoundingClientRect().right : 0,
              IV = PV ? PV.getBoundingClientRect().left : window.innerWidth,
              gV = tV.left < pV + SV,
              jV = tV.right > IV - SV;
            fV(gV || jV)
          };
        tV();
        const pV = new ResizeObserver(tV);
        return pV.observe(VV), XV && pV.observe(XV), PV && pV.observe(PV), () => {
          pV.disconnect()
        }
      }), [VV, XV]), PV
    }
    const cV = `.InGameUi .${gV}`,
      bV = [cV, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kV = 1e3;

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [pV, gV] = (0, tV.useState)(null);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const tV = new ResizeObserver((() => {
          jV()
        }));
        tV.observe(VV), XV && XV !== VV && tV.observe(XV);
        let pV = [];

        function jV() {
          var fV, IV, jV;
          const ZV = VV.getBoundingClientRect(),
            kV = function() {
              const VV = bV.map((VV => document.querySelector(VV))).filter((VV => null !== VV));
              for (const XV of VV) pV.includes(XV) || tV.observe(XV);
              for (const XV of pV) VV.includes(XV) || tV.unobserve(XV);
              return pV = VV, VV
            }(),
            LV = kV.filter((VV => {
              const XV = VV.getBoundingClientRect();
              return XV.width > 0 && XV.height > 0 && ZV.left < XV.right + SV && ZV.right > XV.left - SV
            }));
          if (0 === LV.length && !PV) return void gV(null);
          const TV = kV.find((VV => VV.matches(cV))),
            wV = Math.max(null !== (fV = null === TV || void 0 === TV ? void 0 : TV.getBoundingClientRect().bottom) && void 0 !== fV ? fV : 0, ...LV.map((VV => VV.getBoundingClientRect().bottom))),
            nV = null !== (IV = null === XV || void 0 === XV || null === (jV = XV.offsetParent) || void 0 === jV ? void 0 : jV.getBoundingClientRect().top) && void 0 !== IV ? IV : 0;
          gV(Math.ceil(wV + SV / 2) - Math.round(nV))
        }
        const ZV = setInterval(jV, kV);
        jV(), window.addEventListener("resize", jV);
        const LV = (0, IV.n)(fV.g, jV);
        return () => {
          tV.disconnect(), clearInterval(ZV), window.removeEventListener("resize", jV), LV()
        }
      }), [VV, XV, PV]), pV
    }
  },
  39555: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      e: () => pV,
      g: () => fV
    });
    var tV = PV(70);

    function pV(VV) {
      return SV(VV, gV)
    }

    function fV(VV) {
      return SV(VV, jV)
    }

    function IV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function SV(VV, XV) {
      const [, PV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        if (0 === VV) return;
        const tV = window.setInterval((() => {
          const tV = XV(VV);
          PV((XV => (null === XV || void 0 === XV ? void 0 : XV.endsAt) === VV && XV.value === tV ? XV : {
            endsAt: VV,
            value: tV
          }))
        }), 250);
        return () => {
          window.clearInterval(tV)
        }
      }), [VV, XV]), XV(VV)
    }

    function gV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function jV(VV) {
      return Math.max(0, Math.ceil(gV(VV)))
    }
  },
  10579: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV,
      e: () => jV,
      f: () => cV,
      i: () => ZV,
      k: () => gV,
      m: () => kV
    });
    var tV = PV(32),
      pV = PV(2385),
      fV = PV(1682),
      IV = PV(1669);
    const SV = VV => {
        var XV, PV;
        return (0, IV.i)() && null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getGlyphForNoaAction(VV)) && void 0 !== XV ? XV : null
      },
      gV = "controllerGlyph:",
      jV = VV => {
        var XV, PV;
        return null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getPadGlyphIconName(VV)) && void 0 !== XV ? XV : `${gV}xbox/${VV}`
      },
      ZV = VV => VV.startsWith(gV),
      cV = VV => {
        var XV, PV;
        return ZV(VV) && null !== (XV = null === (PV = (0, fV.i)()) || void 0 === PV ? void 0 : PV.getPadGlyphIconUrl(VV)) && void 0 !== XV ? XV : null
      },
      bV = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", IV.c, pV.c, pV.b],
      kV = VV => {
        const XV = bV.map((XV => tV.j.subscribe(XV, VV)));
        return () => {
          for (const VV of XV) tV.j.unsubscribe(VV)
        }
      }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  41474: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      f: () => pV
    });
    var tV = PV(411);
    const pV = (0, tV.Pb)([0, 0, -1]),
      fV = [{
        name: "S",
        bearing: (0, tV.Pb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, tV.Pb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: pV
      }, {
        name: "W",
        bearing: (0, tV.Pb)([1, 0, 0])
      }]
  },
  41471: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    var tV = PV(41474);

    function pV(VV, XV, PV) {
      return [100 * (PV.mapMaxX - VV) / (PV.mapMaxX - PV.mapMinX), 100 * (XV - PV.mapMinZ) / (PV.mapMaxZ - PV.mapMinZ)]
    }

    function fV(VV, XV, PV, fV) {
      const [IV, SV] = pV(VV, XV, fV), gV = tV.f - PV;
      return {
        rotation: gV,
        transform: `rotate(${gV}rad) translate(-${IV}%, -${SV}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);