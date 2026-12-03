export const id = 30;
export const ids = [30];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  39640: (II, RI, sI) => {
    sI.d(RI, {
      c: () => dI,
      d: () => vI,
      h: () => KI,
      j: () => HI,
      m: () => pI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(5031),
      gI = sI(406),
      MI = sI(3850),
      OI = sI(5409),
      lI = sI(35),
      AI = sI(2473),
      cI = sI(43),
      zI = sI(2488),
      JI = sI(30),
      qI = sI(2412),
      XI = sI(1766),
      wI = sI(10832),
      EI = sI(2441),
      kI = sI(1468),
      bI = sI(39647),
      xI = sI(1575);
    const SI = 7e3;

    function HI() {
      const {
        loadingOverlayVisible: II,
        openInGameMenuName: RI,
        openEverythingMenuName: sI
      } = (0, JI.n)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), WI = (0, OI.b)();
      return II || null !== RI || null !== sI || WI
    }

    function pI(II, RI, sI) {
      const QI = (0, WI.useRef)(sI);
      QI.current = sI;
      const TI = (0, WI.useRef)({
        card: II,
        ms: 0
      });
      (0, WI.useEffect)((() => {
        if (RI || null === II) return;
        TI.current.card !== II && (TI.current = {
          card: II,
          ms: 0
        });
        const sI = TI.current,
          WI = performance.now(),
          eI = setTimeout((() => {
            QI.current()
          }), SI - sI.ms);
        return () => {
          clearTimeout(eI), sI.ms += performance.now() - WI
        }
      }), [RI, II])
    }
    const vI = (0, WI.memo)((function() {
      const {
        isTouchScreen: II
      } = (0, JI.n)(["isTouchScreen"]), RI = (0, XI.v)();
      (0, eI.c)();
      const sI = (0, MI.f)("showBasicMovementControls"),
        [QI, OI] = (0, WI.useState)("movement"),
        AI = "movement" === QI,
        zI = RI && !1 !== sI;
      (0, WI.useEffect)((() => {
        "padActions" !== QI || zI || OI("done")
      }), [QI, zI]);
      const qI = HI();
      pI("done" === QI ? null : QI, qI, (() => {
        OI("movement" === QI && (0, XI.h)() ? "padActions" : "done")
      }));
      const wI = cI.j.getItem(gI.Zb) > 2,
        EI = (!II || RI) && AI && !1 !== sI,
        kI = "padActions" === QI && zI,
        SI = (0, WI.useRef)(null);
      (0, bI.f)(!wI && !qI && EI, SI), (0, bI.f)(!wI && !qI && kI);
      const vI = !wI && EI;
      return (0, WI.useEffect)((() => {
        vI && !qI && lI.m.QA("controlsTutorialShown", "movement")
      }), [vI, qI]), wI ? (0, xI.jsx)(jI, {
        showingMovementControls: !1
      }) : (0, xI.jsxs)(xI.Fragment, {
        children: [EI ? (0, xI.jsxs)("div", {
          ref: SI,
          className: TI()("ControlsTutorialDiv", {
            Covered: qI
          }),
          children: [(0, xI.jsx)(KI, {}), (0, xI.jsx)(dI, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, xI.jsx)(dI, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, kI && (0, xI.jsx)(rI, {
          covered: qI
        }), (0, xI.jsx)(jI, {
          showingMovementControls: "done" !== QI
        })]
      })
    }));

    function KI() {
      const II = (0, XI.v)();
      return (0, xI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, xI.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), II && (0, xI.jsx)(qI.e, {
          noaAction: "forward"
        }), !II && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, xI.jsx)(qI.e, {
              noaAction: "forward"
            })
          }), (0, xI.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, xI.jsx)(qI.e, {
              noaAction: "left"
            }), (0, xI.jsx)(qI.e, {
              noaAction: "backward"
            }), (0, xI.jsx)(qI.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function rI(II) {
      let {
        covered: RI
      } = II;
      const {
        t: sI
      } = (0, kI.H)(), WI = (0, MI.f)("useInventory");
      return (0, xI.jsxs)("div", {
        className: TI()("ControlsTutorialDiv", {
          Covered: RI
        }),
        children: [(0, xI.jsx)(dI, {
          header: sI("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, xI.jsx)(dI, {
          header: sI("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== WI && (0, xI.jsx)(dI, {
          header: sI("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, xI.jsx)(dI, {
          header: sI("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function dI(II) {
      let {
        header: RI,
        noaAction: sI
      } = II;
      return (0, xI.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, xI.jsx)("div", {
          className: "KeyHeader",
          children: RI
        }), (0, xI.jsx)(qI.e, {
          noaAction: sI
        })]
      })
    }

    function jI(II) {
      let {
        showingMovementControls: RI
      } = II;
      const {
        isTouchScreen: sI
      } = (0, JI.n)(["isTouchScreen"]), QI = (0, XI.v)(), TI = (0, EI.b)("OpenShop"), [eI, gI] = (0, WI.useState)(!1), OI = `SeenShopControls|${(0,zI.e)("connectedGame",(II=>II.gameNameWithVariation))}`, qI = () => (!(0, XI.h)() || null !== (0, wI.e)("OpenShop")) && !cI.j.getItem(OI) && AI.c.get("shopInfo") && !RI, kI = () => (gI(!0), cI.j.setItem(OI, !0), (0, XI.h)() || lI.m.QA("showShopTouchTutorial"), setTimeout((() => {
        gI(!1)
      }), 7e3));
      (0, WI.useEffect)((() => {
        let II;
        const RI = lI.m.subscribe("showShopTutorial", (() => {
          qI() && (II = kI())
        }));
        return () => {
          clearTimeout(II), lI.m.unsubscribe(RI)
        }
      }), [RI]);
      const bI = (0, WI.useRef)();
      return (0, MI.e)("currencyAmounts", (II => {
        if (qI()) {
          let sI = !1;
          const WI = AI.c.get("shopInfo");
          for (const QI in WI) {
            for (const TI in WI[QI].items) {
              var RI;
              const eI = WI[QI].items[TI];
              if (void 0 !== eI.currency && II[eI.currency] && eI.cost <= II[eI.currency].amount && (null === (RI = eI.hidden) || void 0 === RI || !RI)) {
                sI = !0;
                break
              }
            }
            if (sI) break
          }
          sI && (bI.current = kI())
        }
      })), (0, WI.useEffect)((() => () => {
        clearTimeout(bI.current)
      }), [RI]), !eI || QI && !TI ? null : (0, xI.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: sI && !QI ? null : (0, xI.jsx)(dI, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  39755: (II, RI, sI) => {
    sI.d(RI, {
      b: () => qI,
      d: () => JI,
      e: () => kI,
      f: () => wI,
      g: () => EI,
      k: () => XI,
      m: () => zI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(39750),
      gI = sI(35),
      MI = sI(3826),
      OI = sI(1860),
      lI = sI(5343),
      AI = sI(39759),
      cI = sI(1575);

    function zI(II, RI) {
      const sI = (0, WI.useRef)(null);
      return (0, WI.useLayoutEffect)((() => (eI.h.set(II, sI.current, RI), () => {
        eI.h.set(II, null)
      })), [II, RI]), sI
    }
    const JI = {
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
      qI = (0, WI.forwardRef)((function(II, RI) {
        let {
          slot: sI,
          canvasZone: QI = !1,
          lit: eI = !1,
          label: MI,
          className: OI,
          children: AI,
          ...zI
        } = II;
        return (0, WI.useEffect)((() => (gI.m.QA(lI.c), () => {
          gI.m.QA(lI.c)
        })), []), (0, cI.jsx)("div", {
          ref: RI,
          className: TI()("TouchKeyHit", `TouchSlot${sI}`, OI, {
            CanvasZone: QI
          }),
          ...zI,
          children: (0, cI.jsxs)("div", {
            className: TI()("TouchKey", {
              Lit: eI,
              Labelled: void 0 !== MI
            }),
            children: [AI, void 0 !== MI && (0, cI.jsx)("span", {
              className: "TouchKeyLabel",
              children: MI
            })]
          })
        })
      }));

    function XI(II, RI) {
      (0, WI.useEffect)((() => () => {
        RI.current && (RI.current = !1, (0, MI.H)(II, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function wI(II) {
      const RI = RI => sI => {
        (0, OI.f)(sI.currentTarget, RI), II(RI, sI.nativeEvent)
      };
      return {
        onPointerDown: RI(!0),
        onPointerUp: RI(!1),
        onPointerCancel: RI(!1)
      }
    }

    function EI(II, RI) {
      const sI = (0, WI.useRef)(!1);
      XI(II, sI);
      const QI = (0, WI.useRef)(null),
        TI = (RI, WI) => {
          RI && sI.current && (0, MI.H)(II, !1, WI), sI.current = RI, (0, MI.H)(II, RI, WI)
        },
        eI = () => {
          sI.current && (QI.current && (0, OI.f)(QI.current, !1), TI(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, WI.useEffect)((() => {
        RI || eI()
      }), [RI]);
      const gI = (0, AI.e)(eI, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: QI,
        handlers: {
          ...gI,
          ...wI(TI)
        }
      }
    }

    function kI(II, RI) {
      return II.filter((II => null !== II)).slice(0, RI.length).map(((II, sI) => {
        const QI = RI[sI];
        return (0, cI.jsx)(WI.Fragment, {
          children: II.render(QI)
        }, `${II.id}:${QI}`)
      }))
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  39647: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI,
      f: () => gI,
      i: () => OI
    });
    var WI = sI(73);
    const QI = new Set,
      TI = new Set;

    function eI() {
      for (const II of TI) II()
    }

    function gI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, WI.useEffect)((() => II ? function() {
        const II = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return QI.add(II), eI(), () => {
          QI.delete(II) && eI()
        }
      }(RI) : void 0), [II, RI]), (0, WI.useEffect)((() => {
        II && eI()
      }), [II, sI])
    }

    function MI() {
      const II = [];
      for (const {
          element: sI
        }
        of QI) {
        var RI;
        if (null === sI) return {
          anywhere: !0,
          boxes: []
        };
        const WI = null === (RI = sI.current) || void 0 === RI ? void 0 : RI.getBoundingClientRect();
        WI && WI.width > 0 && II.push(WI)
      }
      return {
        anywhere: !1,
        boxes: II
      }
    }

    function OI(II) {
      return TI.add(II), () => {
        TI.delete(II)
      }
    }
  },
  39759: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(73);
    const QI = new Set;

    function TI(II) {
      const RI = new Set(Array.from(II.touches, (II => II.identifier)));
      for (const sI of QI) {
        for (const II of sI.ids) RI.has(II) || sI.ids.delete(II);
        if (0 === sI.ids.size) {
          QI.delete(sI);
          sI.pressesOnPointerDown && "touchstart" === II.type && Array.from(II.changedTouches).some((II => II.target instanceof Node && sI.element.contains(II.target))) || sI.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const gI of ["touchstart", "touchmove"]) window.addEventListener(gI, TI, {
        capture: !0,
        passive: !0
      });

    function eI(II) {
      let {
        pressesOnPointerDown: RI = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sI = (0, WI.useRef)(II);
      sI.current = II;
      const TI = (0, WI.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: RI,
        release: () => {
          sI.current()
        }
      });
      (0, WI.useEffect)((() => {
        const II = TI.current;
        return () => {
          QI.delete(II), II.ids.clear()
        }
      }), []);
      const eI = II => {
        const RI = TI.current;
        for (const sI of Array.from(II.changedTouches)) RI.ids.delete(sI.identifier);
        0 === RI.ids.size && QI.delete(RI)
      };
      return {
        onTouchStart: II => {
          const RI = TI.current;
          RI.element = II.currentTarget;
          for (const sI of Array.from(II.changedTouches)) sI.target instanceof Node && II.currentTarget.contains(sI.target) && RI.ids.add(sI.identifier);
          RI.ids.size > 0 && QI.add(RI)
        },
        onTouchEnd: eI,
        onTouchCancel: eI
      }
    }
  },
  36787: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => MI,
      i: () => OI,
      j: () => lI,
      l: () => JI
    });
    var WI = sI(73),
      QI = sI(5031),
      TI = sI(3969),
      eI = sI(35);
    const gI = 8,
      MI = "InGameHeaderContainer",
      OI = "TopRightElements";

    function lI(II) {
      const [RI] = (0, QI.c)(), [sI, TI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = document.querySelector(`.${MI}`),
          sI = document.querySelector(`.${OI}`),
          WI = () => {
            const WI = II.getBoundingClientRect(),
              QI = RI ? RI.getBoundingClientRect().right : 0,
              eI = sI ? sI.getBoundingClientRect().left : window.innerWidth,
              MI = WI.left < QI + gI,
              OI = WI.right > eI - gI;
            TI(MI || OI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        return QI.observe(II), RI && QI.observe(RI), sI && QI.observe(sI), () => {
          QI.disconnect()
        }
      }), [II, RI]), sI
    }
    const AI = `.InGameUi .${MI}`,
      cI = [AI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zI = 1e3;

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [QI, MI] = (0, WI.useState)(null);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const WI = new ResizeObserver((() => {
          OI()
        }));
        WI.observe(II), RI && RI !== II && WI.observe(RI);
        let QI = [];

        function OI() {
          var TI, eI, OI;
          const lI = II.getBoundingClientRect(),
            zI = function() {
              const II = cI.map((II => document.querySelector(II))).filter((II => null !== II));
              for (const RI of II) QI.includes(RI) || WI.observe(RI);
              for (const RI of QI) II.includes(RI) || WI.unobserve(RI);
              return QI = II, II
            }(),
            JI = zI.filter((II => {
              const RI = II.getBoundingClientRect();
              return RI.width > 0 && RI.height > 0 && lI.left < RI.right + gI && lI.right > RI.left - gI
            }));
          if (0 === JI.length && !sI) return void MI(null);
          const qI = zI.find((II => II.matches(AI))),
            XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
            wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          MI(Math.ceil(XI + gI / 2) - Math.round(wI))
        }
        const lI = setInterval(OI, zI);
        OI(), window.addEventListener("resize", OI);
        const JI = (0, eI.o)(TI.c, OI);
        return () => {
          WI.disconnect(), clearInterval(lI), window.removeEventListener("resize", OI), JI()
        }
      }), [II, RI, sI]), QI
    }
  },
  39796: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(73);

    function QI(II) {
      return gI(II, MI)
    }

    function TI(II) {
      return gI(II, OI)
    }

    function eI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, RI) {
      const [, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (0 === II) return;
        const WI = window.setInterval((() => {
          const WI = RI(II);
          sI((RI => (null === RI || void 0 === RI ? void 0 : RI.endsAt) === II && RI.value === WI ? RI : {
            endsAt: II,
            value: WI
          }))
        }), 250);
        return () => {
          window.clearInterval(WI)
        }
      }), [II, RI]), RI(II)
    }

    function MI(II) {
      return (II - performance.now()) / 1e3
    }

    function OI(II) {
      return Math.max(0, Math.ceil(MI(II)))
    }
  },
  10832: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      g: () => OI,
      k: () => AI,
      l: () => lI,
      m: () => MI,
      p: () => zI
    });
    var WI = sI(35),
      QI = sI(2444),
      TI = sI(1779),
      eI = sI(1766);
    const gI = II => {
        var RI, sI;
        return (0, eI.h)() && null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getGlyphForNoaAction(II)) && void 0 !== RI ? RI : null
      },
      MI = "controllerGlyph:",
      OI = II => {
        var RI, sI;
        return null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getPadGlyphIconName(II)) && void 0 !== RI ? RI : `${MI}xbox/${II}`
      },
      lI = II => II.startsWith(MI),
      AI = II => {
        var RI, sI;
        return lI(II) && null !== (RI = null === (sI = (0, TI.h)()) || void 0 === sI ? void 0 : sI.getPadGlyphIconUrl(II)) && void 0 !== RI ? RI : null
      },
      cI = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", eI.d, QI.e, QI.d],
      zI = II => {
        const RI = cI.map((RI => WI.m.subscribe(RI, II)));
        return () => {
          for (const II of RI) WI.m.unsubscribe(II)
        }
      }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  41733: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      f: () => QI
    });
    var WI = sI(421);
    const QI = (0, WI.Sb)([0, 0, -1]),
      TI = [{
        name: "S",
        bearing: (0, WI.Sb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, WI.Sb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: QI
      }, {
        name: "W",
        bearing: (0, WI.Sb)([1, 0, 0])
      }]
  },
  41725: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI,
      d: () => TI
    });
    var WI = sI(41733);

    function QI(II, RI, sI) {
      return [100 * (sI.mapMaxX - II) / (sI.mapMaxX - sI.mapMinX), 100 * (RI - sI.mapMinZ) / (sI.mapMaxZ - sI.mapMinZ)]
    }

    function TI(II, RI, sI, TI) {
      const [eI, gI] = QI(II, RI, TI), MI = WI.f - sI;
      return {
        rotation: MI,
        transform: `rotate(${MI}rad) translate(-${eI}%, -${gI}%)`
      }
    }
  },
  39750: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI,
      g: () => cI,
      h: () => wI,
      j: () => OI
    });
    var WI = sI(30),
      QI = sI(3823),
      TI = sI(3826),
      eI = sI(3834),
      gI = sI(3969),
      MI = sI(35);

    function OI(II, RI) {
      return (!(0, eI.d)() || 0 === II && 0 === RI) && (0, TI.D)(QI.i.Joystick, 0, II, RI, 0)
    }
    const lI = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function AI(II) {
      return II.classList.contains("TouchKeyHit") && zI() ? null : II.firstElementChild
    }

    function cI(II) {
      return II.classList.contains("TouchKeyHit") && !II.classList.contains("CanvasZone") ? {
        whole: !zI(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: JI(AI(II))
      }
    }

    function zI() {
      return document.documentElement.classList.contains(gI.k)
    }

    function JI(II) {
      return !(II instanceof HTMLElement) || II.offsetWidth <= 0 || II.offsetHeight <= 0 ? null : {
        width: II.offsetWidth,
        height: II.offsetHeight
      }
    }

    function qI(II, RI) {
      const sI = II => Math.min(65535, Math.round(4 * II));
      return (sI(II) | sI(RI) << 16) >>> 0
    }

    function XI(II) {
      return {
        x: II.left + II.width / 2,
        y: II.top + II.height / 2,
        radius: Math.min(II.width, II.height) / 2
      }
    }
    const wI = new class {
      constructor(II) {
        this.write = II, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        RI ? this.elements.set(II, {
          element: RI,
          hidden: sI
        }) : this.elements.delete(II), this.measureOne(II)
      }
      measure() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = II.left, this.canvasTop = II.top;
        for (const RI of this.elements.keys()) this.measureOne(RI)
      }
      hitZone(II, RI) {
        let sI = null,
          WI = 1;
        for (const QI of this.elements.keys()) {
          const TI = this.shown(QI);
          if (!TI) continue;
          const {
            rect: eI,
            element: gI
          } = TI, MI = XI(eI), OI = Math.max(0, eI.width / 2 - MI.radius), lI = Math.max(0, eI.height / 2 - MI.radius), cI = Math.max(0, Math.abs(II - MI.x) - OI), zI = Math.max(0, Math.abs(RI - MI.y) - lI), qI = gI.firstElementChild;
          let wI = Math.hypot(cI, zI) / MI.radius;
          const EI = JI(AI(gI));
          EI && (wI = Math.min(wI, Math.max(2 * Math.abs(II - MI.x) / EI.width, 2 * Math.abs(RI - MI.y) / EI.height))), wI < WI && (sI = {
            code: QI,
            element: gI,
            key: qI,
            ...MI
          }, WI = wI)
        }
        return sI
      }
      measureOne(II) {
        const RI = this.shown(II);
        if (!RI) return void this.write(QI.i.TouchZone, II, 0, 0, 0);
        const {
          rect: sI,
          element: WI
        } = RI, TI = XI(sI);
        this.write(QI.i.TouchZone, II, TI.x - this.canvasLeft, TI.y - this.canvasTop, qI(sI.width, sI.height));
        const eI = JI(AI(WI));
        this.write(QI.i.TouchZone, 256 | II, 0, 0, eI ? qI(eI.width, eI.height) : 0)
      }
      shown(II) {
        const RI = this.elements.get(II),
          sI = WI.b.get("worldPanelHud");
        if (!RI || RI.hidden || "none" === sI) return null;
        const QI = RI.element.getBoundingClientRect();
        return QI.width <= 0 || QI.height <= 0 ? null : {
          rect: QI,
          element: RI.element
        }
      }
    }(TI.D);
    (0, MI.o)(gI.c, (() => {
      wI.measure()
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);