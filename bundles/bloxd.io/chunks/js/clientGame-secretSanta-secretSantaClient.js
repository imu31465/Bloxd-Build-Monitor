export const id = 30;
export const ids = [30];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  40220: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => WP,
      f: () => aP,
      i: () => YP,
      m: () => TP,
      q: () => hP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(4486),
      GP = RP(445),
      lP = RP(3867),
      wP = RP(5624),
      IP = RP(23),
      gP = RP(2437),
      jP = RP(36),
      vP = RP(2460),
      yP = RP(16),
      zP = RP(2367),
      pP = RP(1725),
      xP = RP(11175),
      LP = RP(2392),
      HP = RP(1442),
      ZP = RP(40225),
      nP = RP(1536);
    const DP = 7e3;

    function TP() {
      const {
        loadingOverlayVisible: PP,
        openInGameMenuName: JP,
        openEverythingMenuName: RP
      } = (0, yP.q)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), AP = (0, wP.f)();
      return PP || null !== JP || null !== RP || AP
    }

    function hP(PP, JP, RP) {
      const fP = (0, AP.useRef)(RP);
      fP.current = RP;
      const sP = (0, AP.useRef)({
        card: PP,
        ms: 0
      });
      (0, AP.useEffect)((() => {
        if (JP || null === PP) return;
        sP.current.card !== PP && (sP.current = {
          card: PP,
          ms: 0
        });
        const RP = sP.current,
          AP = performance.now(),
          SP = setTimeout((() => {
            fP.current()
          }), DP - RP.ms);
        return () => {
          clearTimeout(SP), RP.ms += performance.now() - AP
        }
      }), [JP, PP])
    }
    const aP = (0, AP.memo)((function() {
      const {
        isTouchScreen: PP
      } = (0, yP.q)(["isTouchScreen"]), JP = (0, pP.s)();
      (0, SP.d)();
      const RP = (0, lP.j)("showBasicMovementControls"),
        [fP, wP] = (0, AP.useState)("movement"),
        gP = "movement" === fP,
        vP = JP && !1 !== RP;
      (0, AP.useEffect)((() => {
        "padActions" !== fP || vP || wP("done")
      }), [fP, vP]);
      const zP = TP();
      hP("done" === fP ? null : fP, zP, (() => {
        wP("movement" === fP && (0, pP.m)() ? "padActions" : "done")
      }));
      const xP = jP.h.getItem(GP.Sb) > 2,
        LP = (!PP || JP) && gP && !1 !== RP,
        HP = "padActions" === fP && vP,
        DP = (0, AP.useRef)(null);
      (0, ZP.e)(!xP && !zP && LP, DP), (0, ZP.e)(!xP && !zP && HP);
      const aP = !xP && LP;
      return (0, AP.useEffect)((() => {
        aP && !zP && IP.m.lg("controlsTutorialShown", "movement")
      }), [aP, zP]), xP ? (0, nP.jsx)(mP, {
        showingMovementControls: !1
      }) : (0, nP.jsxs)(nP.Fragment, {
        children: [LP ? (0, nP.jsxs)("div", {
          ref: DP,
          className: sP()("ControlsTutorialDiv", {
            Covered: zP
          }),
          children: [(0, nP.jsx)(YP, {}), (0, nP.jsx)(WP, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, nP.jsx)(WP, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, HP && (0, nP.jsx)(iP, {
          covered: zP
        }), (0, nP.jsx)(mP, {
          showingMovementControls: "done" !== fP
        })]
      })
    }));

    function YP() {
      const PP = (0, pP.s)();
      return (0, nP.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, nP.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), PP && (0, nP.jsx)(zP.b, {
          noaAction: "forward"
        }), !PP && (0, nP.jsxs)(nP.Fragment, {
          children: [(0, nP.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, nP.jsx)(zP.b, {
              noaAction: "forward"
            })
          }), (0, nP.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, nP.jsx)(zP.b, {
              noaAction: "left"
            }), (0, nP.jsx)(zP.b, {
              noaAction: "backward"
            }), (0, nP.jsx)(zP.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function iP(PP) {
      let {
        covered: JP
      } = PP;
      const {
        t: RP
      } = (0, HP.A)(), AP = (0, lP.j)("useInventory");
      return (0, nP.jsxs)("div", {
        className: sP()("ControlsTutorialDiv", {
          Covered: JP
        }),
        children: [(0, nP.jsx)(WP, {
          header: RP("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, nP.jsx)(WP, {
          header: RP("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== AP && (0, nP.jsx)(WP, {
          header: RP("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, nP.jsx)(WP, {
          header: RP("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function WP(PP) {
      let {
        header: JP,
        noaAction: RP
      } = PP;
      return (0, nP.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, nP.jsx)("div", {
          className: "KeyHeader",
          children: JP
        }), (0, nP.jsx)(zP.b, {
          noaAction: RP
        })]
      })
    }

    function mP(PP) {
      let {
        showingMovementControls: JP
      } = PP;
      const {
        isTouchScreen: RP
      } = (0, yP.q)(["isTouchScreen"]), fP = (0, pP.s)(), sP = (0, LP.d)("OpenShop"), [SP, GP] = (0, AP.useState)(!1), wP = `SeenShopControls|${(0,vP.i)("connectedGame",(PP=>PP.gameNameWithVariation))}`, zP = () => (!(0, pP.m)() || null !== (0, xP.d)("OpenShop")) && !jP.h.getItem(wP) && gP.b.get("shopInfo") && !JP, HP = () => (GP(!0), jP.h.setItem(wP, !0), (0, pP.m)() || IP.m.lg("showShopTouchTutorial"), setTimeout((() => {
        GP(!1)
      }), 7e3));
      (0, AP.useEffect)((() => {
        let PP;
        const JP = IP.m.subscribe("showShopTutorial", (() => {
          zP() && (PP = HP())
        }));
        return () => {
          clearTimeout(PP), IP.m.unsubscribe(JP)
        }
      }), [JP]);
      const ZP = (0, AP.useRef)();
      return (0, lP.i)("currencyAmounts", (PP => {
        if (zP()) {
          let RP = !1;
          const AP = gP.b.get("shopInfo");
          for (const fP in AP) {
            for (const sP in AP[fP].items) {
              var JP;
              const SP = AP[fP].items[sP];
              if (void 0 !== SP.currency && PP[SP.currency] && SP.cost <= PP[SP.currency].amount && (null === (JP = SP.hidden) || void 0 === JP || !JP)) {
                RP = !0;
                break
              }
            }
            if (RP) break
          }
          RP && (ZP.current = HP())
        }
      })), (0, AP.useEffect)((() => () => {
        clearTimeout(ZP.current)
      }), [JP]), !SP || fP && !sP ? null : (0, nP.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: RP && !fP ? null : (0, nP.jsx)(WP, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40460: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => zP,
      i: () => yP,
      m: () => HP,
      o: () => xP,
      q: () => LP,
      s: () => pP,
      u: () => vP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(40458),
      GP = RP(23),
      lP = RP(3833),
      wP = RP(1814),
      IP = RP(5573),
      gP = RP(40467),
      jP = RP(1536);

    function vP(PP, JP) {
      const RP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => (SP.h.set(PP, RP.current, JP), () => {
        SP.h.set(PP, null)
      })), [PP, JP]), RP
    }
    const yP = {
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
      zP = (0, AP.forwardRef)((function(PP, JP) {
        let {
          slot: RP,
          canvasZone: fP = !1,
          lit: SP = !1,
          label: lP,
          className: wP,
          children: gP,
          ...vP
        } = PP;
        return (0, AP.useEffect)((() => (GP.m.lg(IP.e), () => {
          GP.m.lg(IP.e)
        })), []), (0, jP.jsx)("div", {
          ref: JP,
          className: sP()("TouchKeyHit", `TouchSlot${RP}`, wP, {
            CanvasZone: fP
          }),
          ...vP,
          children: (0, jP.jsxs)("div", {
            className: sP()("TouchKey", {
              Lit: SP,
              Labelled: void 0 !== lP
            }),
            children: [gP, void 0 !== lP && (0, jP.jsx)("span", {
              className: "TouchKeyLabel",
              children: lP
            })]
          })
        })
      }));

    function pP(PP, JP) {
      (0, AP.useEffect)((() => () => {
        JP.current && (JP.current = !1, (0, lP.C)(PP, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function xP(PP) {
      const JP = JP => RP => {
        (0, wP.j)(RP.currentTarget, JP), PP(JP, RP.nativeEvent)
      };
      return {
        onPointerDown: JP(!0),
        onPointerUp: JP(!1),
        onPointerCancel: JP(!1)
      }
    }

    function LP(PP, JP) {
      const RP = (0, AP.useRef)(!1);
      pP(PP, RP);
      const fP = (0, AP.useRef)(null),
        sP = (JP, AP) => {
          JP && RP.current && (0, lP.C)(PP, !1, AP), RP.current = JP, (0, lP.C)(PP, JP, AP)
        },
        SP = () => {
          RP.current && (fP.current && (0, wP.j)(fP.current, !1), sP(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, AP.useEffect)((() => {
        JP || SP()
      }), [JP]);
      const GP = (0, gP.c)(SP, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: fP,
        handlers: {
          ...GP,
          ...xP(sP)
        }
      }
    }

    function HP(PP, JP) {
      return PP.filter((PP => null !== PP)).slice(0, JP.length).map(((PP, RP) => {
        const fP = JP[RP];
        return (0, jP.jsx)(AP.Fragment, {
          children: PP.render(fP)
        }, `${PP.id}:${fP}`)
      }))
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  40225: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP,
      e: () => GP,
      h: () => wP
    });
    var AP = RP(71);
    const fP = new Set,
      sP = new Set;

    function SP() {
      for (const PP of sP) PP()
    }

    function GP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, AP.useEffect)((() => PP ? function() {
        const PP = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return fP.add(PP), SP(), () => {
          fP.delete(PP) && SP()
        }
      }(JP) : void 0), [PP, JP]), (0, AP.useEffect)((() => {
        PP && SP()
      }), [PP, RP])
    }

    function lP() {
      const PP = [];
      for (const {
          element: RP
        }
        of fP) {
        var JP;
        if (null === RP) return {
          anywhere: !0,
          boxes: []
        };
        const AP = null === (JP = RP.current) || void 0 === JP ? void 0 : JP.getBoundingClientRect();
        AP && AP.width > 0 && PP.push(AP)
      }
      return {
        anywhere: !1,
        boxes: PP
      }
    }

    function wP(PP) {
      return sP.add(PP), () => {
        sP.delete(PP)
      }
    }
  },
  40467: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(71);
    const fP = new Set;

    function sP(PP) {
      const JP = new Set(Array.from(PP.touches, (PP => PP.identifier)));
      for (const RP of fP) {
        for (const PP of RP.ids) JP.has(PP) || RP.ids.delete(PP);
        if (0 === RP.ids.size) {
          fP.delete(RP);
          RP.pressesOnPointerDown && "touchstart" === PP.type && Array.from(PP.changedTouches).some((PP => PP.target instanceof Node && RP.element.contains(PP.target))) || RP.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const GP of ["touchstart", "touchmove"]) window.addEventListener(GP, sP, {
        capture: !0,
        passive: !0
      });

    function SP(PP) {
      let {
        pressesOnPointerDown: JP = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const RP = (0, AP.useRef)(PP);
      RP.current = PP;
      const sP = (0, AP.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: JP,
        release: () => {
          RP.current()
        }
      });
      (0, AP.useEffect)((() => {
        const PP = sP.current;
        return () => {
          fP.delete(PP), PP.ids.clear()
        }
      }), []);
      const SP = PP => {
        const JP = sP.current;
        for (const RP of Array.from(PP.changedTouches)) JP.ids.delete(RP.identifier);
        0 === JP.ids.size && fP.delete(JP)
      };
      return {
        onTouchStart: PP => {
          const JP = sP.current;
          JP.element = PP.currentTarget;
          for (const RP of Array.from(PP.changedTouches)) RP.target instanceof Node && PP.currentTarget.contains(RP.target) && JP.ids.add(RP.identifier);
          JP.ids.size > 0 && fP.add(JP)
        },
        onTouchEnd: SP,
        onTouchCancel: SP
      }
    }
  },
  37305: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP,
      l: () => IP,
      o: () => gP,
      r: () => jP,
      s: () => HP
    });
    var AP = RP(71),
      fP = RP(4486),
      sP = RP(4003),
      SP = RP(23),
      GP = RP(5817);
    const lP = 8,
      wP = "InGameHeaderContainer",
      IP = "TopRightElements",
      gP = "TopRightAlerts";

    function jP(PP) {
      const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = document.querySelector(`.${wP}`),
          RP = document.querySelector(`.${IP}`),
          AP = () => {
            const AP = PP.getBoundingClientRect(),
              fP = JP ? JP.getBoundingClientRect().right : 0,
              SP = RP ? RP.getBoundingClientRect().left : window.innerWidth,
              GP = AP.left < fP + lP,
              wP = AP.right > SP - lP;
            sP(GP || wP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        return fP.observe(PP), JP && fP.observe(JP), RP && fP.observe(RP), () => {
          fP.disconnect()
        }
      }), [PP, JP]), RP
    }
    const vP = `.InGameUi .${wP}`,
      yP = [vP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zP = `.InGameUi .${IP}`,
      pP = `${zP} .${GP.c}`,
      xP = 1e3,
      LP = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [GP, wP] = (0, AP.useState)(LP), IP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const AP = new ResizeObserver((() => {
          ZP()
        }));
        AP.observe(PP), JP && JP !== PP && AP.observe(JP);
        let GP = [],
          jP = null;

        function LP(PP, JP, RP) {
          wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
            top: PP,
            bottom: JP,
            belowToasts: RP
          }))
        }

        function HP(PP) {
          var RP, AP;
          const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
          return Math.ceil(PP + lP / 2) - Math.round(fP)
        }

        function ZP() {
          var JP;
          const sP = PP.getBoundingClientRect(),
            SP = Math.ceil(sP.bottom),
            wP = function() {
              var PP, JP;
              const RP = yP.map((PP => document.querySelector(PP))).filter((PP => null !== PP));
              jP = fP ? document.querySelector(pP) : null;
              const sP = null === (PP = jP) || void 0 === PP ? void 0 : PP.closest(zP),
                SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
                lP = jP && sP && SP ? [...RP, jP, sP, SP] : RP;
              for (const fP of lP) GP.includes(fP) || AP.observe(fP);
              for (const fP of GP) lP.includes(fP) || AP.unobserve(fP);
              return GP = lP, RP
            }(),
            IP = function(PP) {
              if (!jP) return null;
              const JP = jP.getBoundingClientRect();
              return JP.height <= 0 ? null : Array.from(jP.querySelectorAll(".NotificationToast")).some((JP => {
                const RP = JP.getBoundingClientRect();
                return RP.width > 0 && PP.left < RP.right + lP && PP.right > RP.left - lP
              })) ? HP(JP.bottom) : null
            }(sP),
            xP = wP.filter((PP => {
              const JP = PP.getBoundingClientRect();
              return JP.width > 0 && JP.height > 0 && sP.left < JP.right + lP && sP.right > JP.left - lP
            }));
          if (0 === xP.length && !RP) return void LP(null, SP, IP);
          const ZP = wP.find((PP => PP.matches(vP)));
          LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
        }
        IP.current = ZP;
        const nP = setInterval(ZP, xP);
        ZP(), window.addEventListener("resize", ZP);
        const DP = (0, SP.o)(sP.f, ZP);
        return () => {
          IP.current = null, AP.disconnect(), clearInterval(nP), window.removeEventListener("resize", ZP), DP()
        }
      }), [PP, JP, RP, fP]), (0, AP.useLayoutEffect)((() => {
        var PP;
        null === (PP = IP.current) || void 0 === PP || PP.call(IP)
      }), [GP.top, GP.belowToasts]), GP
    }
  },
  40511: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => fP,
      g: () => sP
    });
    var AP = RP(71);

    function fP(PP) {
      return GP(PP, lP)
    }

    function sP(PP) {
      return GP(PP, wP)
    }

    function SP(PP) {
      return `${Math.floor(PP/60)}:${String(PP%60).padStart(2,"0")}`
    }

    function GP(PP, JP) {
      const [, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (0 === PP) return;
        const AP = window.setInterval((() => {
          const AP = JP(PP);
          RP((JP => (null === JP || void 0 === JP ? void 0 : JP.endsAt) === PP && JP.value === AP ? JP : {
            endsAt: PP,
            value: AP
          }))
        }), 250);
        return () => {
          window.clearInterval(AP)
        }
      }), [PP, JP]), JP(PP)
    }

    function lP(PP) {
      return (PP - performance.now()) / 1e3
    }

    function wP(PP) {
      return Math.max(0, Math.ceil(lP(PP)))
    }
  },
  11175: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => wP,
      i: () => gP,
      m: () => IP,
      p: () => lP,
      s: () => vP
    });
    var AP = RP(23),
      fP = RP(2400),
      sP = RP(1740),
      SP = RP(1725);
    const GP = PP => {
        var JP, RP;
        return (0, SP.m)() && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getGlyphForNoaAction(PP)) && void 0 !== JP ? JP : null
      },
      lP = "controllerGlyph:",
      wP = PP => {
        var JP, RP;
        return null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconName(PP)) && void 0 !== JP ? JP : `${lP}xbox/${PP}`
      },
      IP = PP => PP.startsWith(lP),
      gP = PP => {
        var JP, RP;
        return IP(PP) && null !== (JP = null === (RP = (0, sP.f)()) || void 0 === RP ? void 0 : RP.getPadGlyphIconUrl(PP)) && void 0 !== JP ? JP : null
      },
      jP = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", SP.e, fP.f, fP.d],
      vP = PP => {
        const JP = jP.map((JP => AP.m.subscribe(JP, PP)));
        return () => {
          for (const PP of JP) AP.m.unsubscribe(PP)
        }
      }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  42472: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => fP
    });
    var AP = RP(457);
    const fP = (0, AP.Ob)([0, 0, -1]),
      sP = [{
        name: "S",
        bearing: (0, AP.Ob)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, AP.Ob)([-1, 0, 0])
      }, {
        name: "N",
        bearing: fP
      }, {
        name: "W",
        bearing: (0, AP.Ob)([1, 0, 0])
      }]
  },
  42465: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      f: () => sP
    });
    var AP = RP(42472);

    function fP(PP, JP, RP) {
      return [100 * (RP.mapMaxX - PP) / (RP.mapMaxX - RP.mapMinX), 100 * (JP - RP.mapMinZ) / (RP.mapMaxZ - RP.mapMinZ)]
    }

    function sP(PP, JP, RP, sP) {
      const [SP, GP] = fP(PP, JP, sP), lP = AP.d - RP;
      return {
        rotation: lP,
        transform: `rotate(${lP}rad) translate(-${SP}%, -${GP}%)`
      }
    }
  },
  42490: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      i: () => sP
    });
    const AP = 1 / .6,
      fP = {
        kind: "smokePuff"
      };
    class sP {
      constructor(PP, JP, RP) {
        this.style = PP, this.capacity = JP, this.half = RP, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(PP, JP, RP) {
        var AP;
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (RP === this.lastFrame) return !1;
        if (this.lastFrame = RP, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const sP = null !== (AP = this.particles) && void 0 !== AP ? AP : this.make(PP, JP, RP);
        return sP && (sP.moveTo(JP, this.half), sP.emit(fP)), !0
      }
      make(PP, JP, RP) {
        if (RP - this.failedFrame < this.retryFrames && RP >= this.failedFrame) return null;
        const sP = PP.createParticles(function(PP, JP) {
          var RP;
          const [
            [sP, SP, GP],
            [lP, wP, IP]
          ] = PP.colours, [gP, jP] = "number" === typeof PP.alpha ? [PP.alpha, PP.alpha] : PP.alpha;
          return {
            texture: null !== (RP = PP.texture) && void 0 !== RP ? RP : PP.soft ? fP : "square_particle",
            capacity: JP,
            minLifeTime: PP.life[0] / AP,
            maxLifeTime: PP.life[1] / AP,
            minEmitPower: PP.power[0] * AP,
            maxEmitPower: PP.power[1] * AP,
            minSize: PP.size[0],
            maxSize: PP.size[1],
            emitRate: 0,
            gravity: [0, PP.lift * AP * AP, 0],
            dir1: [-PP.spread, 1, -PP.spread],
            dir2: [PP.spread, 1, PP.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [sP, SP, GP, gP],
              maxColor: [lP, wP, IP, jP]
            }, {
              timeFraction: 1,
              minColor: [sP, SP, GP, 0],
              maxColor: [lP, wP, IP, 0]
            }],
            blendMode: PP.blendMode
          }
        }(this.style, this.capacity), {
          pos: JP,
          half: this.half
        });
        return sP.isLive() ? (this.retryFrames = 0, this.particles = sP, sP) : (sP.dispose(), this.failedFrame = RP, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var PP;
        null === (PP = this.particles) || void 0 === PP || PP.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43668: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(115);
    class fP {
      constructor(PP, JP) {
        this.api = PP, this.style = JP, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, AP.isMobile)() ? JP.touch : JP.desktop;
        const {
          half: RP,
          low: fP,
          high: sP
        } = JP.box;
        this.boxHalfExtents = [RP, (sP - fP) / 2, RP]
      }
      onAfterRender(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = performance.now(),
          AP = 0 === this.lastMs ? 0 : Math.min(RP - this.lastMs, 250) / 1e3;
        this.lastMs = RP;
        const {
          half: fP,
          low: sP,
          high: SP
        } = this.style.box, GP = Math.hypot(PP[0] - this.last[0], PP[1] - this.last[1], PP[2] - this.last[2]) > fP;
        if (this.last[0] = PP[0], this.last[1] = PP[1], this.last[2] = PP[2], GP && this.dispose(), (GP || RP >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = RP + 250, this.roofed = this.hasRoof(PP)), !this.api.particlesEnabled()) return void this.dispose();
        const lP = this.tier.perS * JP;
        if (this.roofed || lP <= 0) return void(this.budget = 0);
        const wP = this.at;
        let IP;
        wP[0] = PP[0], wP[1] = PP[1] + (sP + SP) / 2, wP[2] = PP[2], this.system ? (this.budget = Math.min(this.budget + lP * AP, lP / 4), IP = Math.floor(this.budget), this.budget -= IP) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: wP,
          half: this.boxHalfExtents
        }), IP = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), IP > 0 && (this.system.moveTo(wP, this.boxHalfExtents), this.system.emit(IP))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var PP;
        null === (PP = this.system) || void 0 === PP || PP.dispose(), this.system = null
      }
      hasRoof(PP) {
        let [JP, RP, AP] = PP;
        const fP = Math.floor(JP),
          sP = Math.floor(AP);
        let SP = 0;
        for (let GP = Math.floor(RP) + 1; GP <= Math.floor(RP) + this.style.box.high; GP++)
          if (SP = this.api.isSolidToPlayerBlockId(this.api.getBlockId(fP, GP, sP)) ? SP + 1 : 0, SP >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43673: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP,
      f: () => lP
    });
    var AP = RP(3587),
      fP = RP(42490);

    function sP(PP, JP, RP, AP) {
      let [fP, sP, SP] = PP;
      return [{
        timeFraction: 0,
        minColor: [fP, sP, SP, 0]
      }, {
        timeFraction: RP,
        minColor: [fP, sP, SP, JP]
      }, {
        timeFraction: AP,
        minColor: [fP, sP, SP, JP]
      }, {
        timeFraction: 1,
        minColor: [fP, sP, SP, 0]
      }]
    }
    const SP = [8, 12],
      GP = .3,
      lP = {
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
          minLifeTime: SP[0] / fP.e,
          maxLifeTime: SP[1] / fP.e,
          minEmitPower: 1.1 * fP.e * .8,
          maxEmitPower: 1.1 * fP.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [GP, -1, GP],
          colorGradients: sP([245, 250, 255], .9, .12, .85),
          blendMode: AP.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      wP = [.9, 1.2],
      IP = [.04, .1],
      gP = {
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
          minLifeTime: wP[0] / fP.e,
          maxLifeTime: wP[1] / fP.e,
          minEmitPower: 14 * fP.e * .9,
          maxEmitPower: 14 * fP.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [IP[0], -1, IP[0]],
          dir2: [IP[1], -1, IP[1]],
          colorGradients: sP([190, 210, 235], .6, .08, .9),
          blendMode: AP.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  40458: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      f: () => jP,
      h: () => xP,
      k: () => wP
    });
    var AP = RP(16),
      fP = RP(3827),
      sP = RP(3833),
      SP = RP(3838),
      GP = RP(4003),
      lP = RP(23);

    function wP(PP, JP) {
      return (!(0, SP.e)() || 0 === PP && 0 === JP) && (0, sP.y)(fP.f.Joystick, 0, PP, JP, 0)
    }
    const IP = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function gP(PP) {
      return PP.classList.contains("TouchKeyHit") && vP() ? null : PP.firstElementChild
    }

    function jP(PP) {
      return PP.classList.contains("TouchKeyHit") && !PP.classList.contains("CanvasZone") ? {
        whole: !vP(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: yP(gP(PP))
      }
    }

    function vP() {
      return document.documentElement.classList.contains(GP.k)
    }

    function yP(PP) {
      return !(PP instanceof HTMLElement) || PP.offsetWidth <= 0 || PP.offsetHeight <= 0 ? null : {
        width: PP.offsetWidth,
        height: PP.offsetHeight
      }
    }

    function zP(PP, JP) {
      const RP = PP => Math.min(65535, Math.round(4 * PP));
      return (RP(PP) | RP(JP) << 16) >>> 0
    }

    function pP(PP) {
      return {
        x: PP.left + PP.width / 2,
        y: PP.top + PP.height / 2,
        radius: Math.min(PP.width, PP.height) / 2
      }
    }
    const xP = new class {
      constructor(PP) {
        this.write = PP, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        JP ? this.elements.set(PP, {
          element: JP,
          hidden: RP
        }) : this.elements.delete(PP), this.measureOne(PP)
      }
      measure() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = PP.left, this.canvasTop = PP.top;
        for (const JP of this.elements.keys()) this.measureOne(JP)
      }
      hitZone(PP, JP) {
        let RP = null,
          AP = 1;
        for (const fP of this.elements.keys()) {
          const sP = this.shown(fP);
          if (!sP) continue;
          const {
            rect: SP,
            element: GP
          } = sP, lP = pP(SP), wP = Math.max(0, SP.width / 2 - lP.radius), IP = Math.max(0, SP.height / 2 - lP.radius), jP = Math.max(0, Math.abs(PP - lP.x) - wP), vP = Math.max(0, Math.abs(JP - lP.y) - IP), zP = GP.firstElementChild;
          let xP = Math.hypot(jP, vP) / lP.radius;
          const LP = yP(gP(GP));
          LP && (xP = Math.min(xP, Math.max(2 * Math.abs(PP - lP.x) / LP.width, 2 * Math.abs(JP - lP.y) / LP.height))), xP < AP && (RP = {
            code: fP,
            element: GP,
            key: zP,
            ...lP
          }, AP = xP)
        }
        return RP
      }
      measureOne(PP) {
        const JP = this.shown(PP);
        if (!JP) return void this.write(fP.f.TouchZone, PP, 0, 0, 0);
        const {
          rect: RP,
          element: AP
        } = JP, sP = pP(RP);
        this.write(fP.f.TouchZone, PP, sP.x - this.canvasLeft, sP.y - this.canvasTop, zP(RP.width, RP.height));
        const SP = yP(gP(AP));
        this.write(fP.f.TouchZone, 256 | PP, 0, 0, SP ? zP(SP.width, SP.height) : 0)
      }
      shown(PP) {
        const JP = this.elements.get(PP),
          RP = AP.e.get("worldPanelHud");
        if (!JP || JP.hidden || "none" === RP) return null;
        const fP = JP.element.getBoundingClientRect();
        return fP.width <= 0 || fP.height <= 0 ? null : {
          rect: fP,
          element: JP.element
        }
      }
    }(sP.y);
    (0, lP.o)(GP.f, (() => {
      xP.measure()
    }))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);