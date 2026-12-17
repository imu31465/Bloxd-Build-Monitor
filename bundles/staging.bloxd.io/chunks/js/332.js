export const id = 332;
export const ids = [332];
export const modules = {
  42057: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO,
      h: () => pO,
      j: () => zO,
      l: () => CO,
      m: () => gO,
      o: () => wO,
      p: () => XO
    });
    var TO = MO(38945),
      SO = MO(4260),
      HO = MO(4269),
      IO = MO(12540),
      uO = MO(1926),
      kO = MO(6643),
      aO = MO(63),
      QO = MO(80),
      LO = MO(1386);

    function gO() {
      var OO;
      return (0, uO.g)(SO.d, (0, SO.B)()), (0, LO.jsx)(LO.Fragment, {
        children: null === (OO = (0, SO.B)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function zO(OO) {
      var DO;
      let {
        show: MO
      } = OO;
      (0, uO.g)(SO.d, (0, SO.B)());
      const kO = null === (DO = (0, SO.B)()) || void 0 === DO ? void 0 : DO.menu;
      return (0, aO.useEffect)((() => {
        var OO;
        MO || (null === kO || void 0 === kO || null === (OO = kO.onClose) || void 0 === OO || OO.call(kO), (0, HO.p)())
      }), [MO, kO]), (0, aO.useEffect)((() => MO ? (0, IO.f)(HO.v, HO.h) : void 0), [MO]), (0, LO.jsx)(TO.b, {
        showing: MO,
        globallyUniqueKey: "clientGameMenu",
        children: null === kO || void 0 === kO ? void 0 : kO.content
      })
    }
    const EO = new Map;

    function PO(OO) {
      let DO = EO.get(OO);
      return DO || (DO = new kO.e, EO.set(OO, DO)), DO
    }

    function xO(OO) {
      let {
        placement: DO = "bottom"
      } = OO;
      const MO = (0, aO.useRef)(null);
      return (0, aO.useLayoutEffect)((() => PO(DO).claim(MO.current)), [DO]), (0, LO.jsx)("div", {
        ref: MO,
        id: `clientGameHud-${DO}`,
        style: {
          display: "contents"
        }
      })
    }

    function XO(OO) {
      return (0, kO.i)(PO(OO))
    }

    function pO(OO) {
      let {
        children: DO,
        placement: MO = "bottom"
      } = OO;
      const TO = XO(MO);
      return TO ? (0, QO.createPortal)(DO, TO) : null
    }
    const wO = new kO.e;

    function CO() {
      const OO = (0, kO.i)(wO);
      return (0, LO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, LO.jsx)(xO, {
          placement: "topCentre"
        })
      })
    }
  },
  41851: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => eO,
      h: () => AO,
      j: () => RO,
      n: () => UO,
      q: () => sO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(4935),
      uO = MO(383),
      kO = MO(4238),
      aO = MO(6394),
      QO = MO(18),
      LO = MO(2627),
      gO = MO(27),
      zO = MO(2654),
      EO = MO(13),
      PO = MO(2564),
      xO = MO(1856),
      XO = MO(12715),
      pO = MO(2589),
      wO = MO(1489),
      CO = MO(41858),
      ZO = MO(1386);
    const KO = 7e3;

    function UO() {
      const {
        loadingOverlayVisible: OO,
        menuStack: DO
      } = (0, EO.n)(["loadingOverlayVisible", "menuStack"]), MO = (0, aO.c)();
      return OO || DO.length > 0 || MO
    }

    function sO(OO, DO, MO) {
      const SO = (0, TO.useRef)(MO);
      SO.current = MO;
      const HO = (0, TO.useRef)({
        card: OO,
        ms: 0
      });
      (0, TO.useEffect)((() => {
        if (DO || null === OO) return;
        HO.current.card !== OO && (HO.current = {
          card: OO,
          ms: 0
        });
        const MO = HO.current,
          TO = performance.now(),
          IO = setTimeout((() => {
            SO.current()
          }), KO - MO.ms);
        return () => {
          clearTimeout(IO), MO.ms += performance.now() - TO
        }
      }), [DO, OO])
    }
    const AO = (0, TO.memo)((function() {
      const {
        isTouchScreen: OO
      } = (0, EO.n)(["isTouchScreen"]), DO = (0, xO.u)();
      (0, IO.b)();
      const MO = (0, kO.i)("showBasicMovementControls"),
        [SO, aO] = (0, TO.useState)("movement"),
        LO = "movement" === SO,
        zO = DO && !1 !== MO;
      (0, TO.useEffect)((() => {
        "padActions" !== SO || zO || aO("done")
      }), [SO, zO]);
      const PO = UO();
      sO("done" === SO ? null : SO, PO, (() => {
        aO("movement" === SO && (0, xO.m)() ? "padActions" : "done")
      }));
      const XO = gO.g.getItem(uO.ec) > 2,
        pO = (!OO || DO) && LO && !1 !== MO,
        wO = "padActions" === SO && zO,
        KO = (0, TO.useRef)(null);
      (0, CO.e)(!XO && !PO && pO, KO), (0, CO.e)(!XO && !PO && wO);
      const AO = !XO && pO;
      return (0, TO.useEffect)((() => {
        AO && !PO && QO.k.kL("controlsTutorialShown", "movement")
      }), [AO, PO]), XO ? (0, ZO.jsx)(yO, {
        showingMovementControls: !1
      }) : (0, ZO.jsxs)(ZO.Fragment, {
        children: [pO ? (0, ZO.jsxs)("div", {
          ref: KO,
          className: HO()("ControlsTutorialDiv", {
            Covered: PO
          }),
          children: [(0, ZO.jsx)(RO, {}), (0, ZO.jsx)(eO, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, ZO.jsx)(eO, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, wO && (0, ZO.jsx)(jO, {
          covered: PO
        }), (0, ZO.jsx)(yO, {
          showingMovementControls: "done" !== SO
        })]
      })
    }));

    function RO() {
      const OO = (0, xO.u)();
      return (0, ZO.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ZO.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), OO && (0, ZO.jsx)(PO.c, {
          noaAction: "forward"
        }), !OO && (0, ZO.jsxs)(ZO.Fragment, {
          children: [(0, ZO.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, ZO.jsx)(PO.c, {
              noaAction: "forward"
            })
          }), (0, ZO.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, ZO.jsx)(PO.c, {
              noaAction: "left"
            }), (0, ZO.jsx)(PO.c, {
              noaAction: "backward"
            }), (0, ZO.jsx)(PO.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function jO(OO) {
      let {
        covered: DO
      } = OO;
      const {
        t: MO
      } = (0, wO.E)(), TO = (0, kO.i)("useInventory");
      return (0, ZO.jsxs)("div", {
        className: HO()("ControlsTutorialDiv", {
          Covered: DO
        }),
        children: [(0, ZO.jsx)(eO, {
          header: MO("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, ZO.jsx)(eO, {
          header: MO("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== TO && (0, ZO.jsx)(eO, {
          header: MO("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, ZO.jsx)(eO, {
          header: MO("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function eO(OO) {
      let {
        header: DO,
        noaAction: MO
      } = OO;
      return (0, ZO.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, ZO.jsx)("div", {
          className: "KeyHeader",
          children: DO
        }), (0, ZO.jsx)(PO.c, {
          noaAction: MO
        })]
      })
    }

    function yO(OO) {
      let {
        showingMovementControls: DO
      } = OO;
      const {
        isTouchScreen: MO
      } = (0, EO.n)(["isTouchScreen"]), SO = (0, xO.u)(), HO = (0, pO.d)("OpenShop"), [IO, uO] = (0, TO.useState)(!1), aO = `SeenShopControls|${(0,zO.e)("connectedGame",(OO=>OO.gameNameWithVariation))}`, PO = () => (!(0, xO.m)() || null !== (0, XO.b)("OpenShop")) && !gO.g.getItem(aO) && LO.c.get("shopInfo") && !DO, wO = () => (uO(!0), gO.g.setItem(aO, !0), (0, xO.m)() || QO.k.kL("showShopTouchTutorial"), setTimeout((() => {
        uO(!1)
      }), 7e3));
      (0, TO.useEffect)((() => {
        let OO;
        const DO = QO.k.subscribe("showShopTutorial", (() => {
          PO() && (OO = wO())
        }));
        return () => {
          clearTimeout(OO), QO.k.unsubscribe(DO)
        }
      }), [DO]);
      const CO = (0, TO.useRef)();
      return (0, kO.g)("currencyAmounts", (OO => {
        if (PO()) {
          let MO = !1;
          const TO = LO.c.get("shopInfo");
          for (const SO in TO) {
            for (const HO in TO[SO].items) {
              var DO;
              const IO = TO[SO].items[HO];
              if (void 0 !== IO.currency && OO[IO.currency] && IO.cost <= OO[IO.currency].amount && (null === (DO = IO.hidden) || void 0 === DO || !DO)) {
                MO = !0;
                break
              }
            }
            if (MO) break
          }
          MO && (CO.current = wO())
        }
      })), (0, TO.useEffect)((() => () => {
        clearTimeout(CO.current)
      }), [DO]), !IO || SO && !HO ? null : (0, ZO.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: MO && !SO ? null : (0, ZO.jsx)(eO, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42044: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      c: () => EO,
      d: () => wO,
      f: () => XO,
      i: () => pO,
      m: () => xO,
      n: () => zO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(42042),
      uO = MO(18),
      kO = MO(4209),
      aO = MO(1570),
      QO = MO(6329),
      LO = MO(42053),
      gO = MO(1386);

    function zO(OO, DO) {
      const MO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => (IO.i.set(OO, MO.current, DO), () => {
        IO.i.set(OO, null)
      })), [OO, DO]), MO
    }
    const EO = {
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
      PO = (0, TO.forwardRef)((function(OO, DO) {
        let {
          slot: MO,
          canvasZone: SO = !1,
          lit: IO = !1,
          label: kO,
          className: aO,
          children: LO,
          ...zO
        } = OO;
        return (0, TO.useEffect)((() => (uO.k.kL(QO.e), () => {
          uO.k.kL(QO.e)
        })), []), (0, gO.jsx)("div", {
          ref: DO,
          className: HO()("TouchKeyHit", `TouchSlot${MO}`, aO, {
            CanvasZone: SO
          }),
          ...zO,
          children: (0, gO.jsxs)("div", {
            className: HO()("TouchKey", {
              Lit: IO,
              Labelled: void 0 !== kO
            }),
            children: [LO, void 0 !== kO && (0, gO.jsx)("span", {
              className: "TouchKeyLabel",
              children: kO
            })]
          })
        })
      }));

    function xO(OO, DO) {
      (0, TO.useEffect)((() => () => {
        DO.current && (DO.current = !1, (0, kO.u)(OO, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function XO(OO) {
      const DO = DO => MO => {
        (0, aO.g)(MO.currentTarget, DO), OO(DO, MO.nativeEvent)
      };
      return {
        onPointerDown: DO(!0),
        onPointerUp: DO(!1),
        onPointerCancel: DO(!1)
      }
    }

    function pO(OO, DO) {
      const MO = (0, TO.useRef)(!1);
      xO(OO, MO);
      const SO = (0, TO.useRef)(null),
        HO = (DO, TO) => {
          DO && MO.current && (0, kO.u)(OO, !1, TO), MO.current = DO, (0, kO.u)(OO, DO, TO)
        },
        IO = () => {
          MO.current && (SO.current && (0, aO.g)(SO.current, !1), HO(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, TO.useEffect)((() => {
        DO || IO()
      }), [DO]);
      const uO = (0, LO.d)(IO, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: SO,
        handlers: {
          ...uO,
          ...XO(HO)
        }
      }
    }

    function wO(OO, DO) {
      return OO.filter((OO => null !== OO)).slice(0, DO.length).map(((OO, MO) => {
        const SO = DO[MO];
        return (0, gO.jsx)(TO.Fragment, {
          children: OO.render(SO)
        }, `${OO.id}:${SO}`)
      }))
    }
  },
  41858: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      e: () => uO,
      i: () => aO
    });
    var TO = MO(63);
    const SO = new Set,
      HO = new Set;

    function IO() {
      for (const OO of HO) OO()
    }

    function uO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, TO.useEffect)((() => OO ? function() {
        const OO = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return SO.add(OO), IO(), () => {
          SO.delete(OO) && IO()
        }
      }(DO) : void 0), [OO, DO]), (0, TO.useEffect)((() => {
        OO && IO()
      }), [OO, MO])
    }

    function kO() {
      const OO = [];
      for (const {
          element: MO
        }
        of SO) {
        var DO;
        if (null === MO) return {
          anywhere: !0,
          boxes: []
        };
        const TO = null === (DO = MO.current) || void 0 === DO ? void 0 : DO.getBoundingClientRect();
        TO && TO.width > 0 && OO.push(TO)
      }
      return {
        anywhere: !1,
        boxes: OO
      }
    }

    function aO(OO) {
      return HO.add(OO), () => {
        HO.delete(OO)
      }
    }
  },
  42053: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO
    });
    var TO = MO(63);
    const SO = new Set;

    function HO(OO) {
      const DO = new Set(Array.from(OO.touches, (OO => OO.identifier)));
      for (const MO of SO) {
        for (const OO of MO.ids) DO.has(OO) || MO.ids.delete(OO);
        if (0 === MO.ids.size) {
          SO.delete(MO);
          MO.pressesOnPointerDown && "touchstart" === OO.type && Array.from(OO.changedTouches).some((OO => OO.target instanceof Node && MO.element.contains(OO.target))) || MO.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const uO of ["touchstart", "touchmove"]) window.addEventListener(uO, HO, {
        capture: !0,
        passive: !0
      });

    function IO(OO) {
      let {
        pressesOnPointerDown: DO = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const MO = (0, TO.useRef)(OO);
      MO.current = OO;
      const HO = (0, TO.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: DO,
        release: () => {
          MO.current()
        }
      });
      (0, TO.useEffect)((() => {
        const OO = HO.current;
        return () => {
          SO.delete(OO), OO.ids.clear()
        }
      }), []);
      const IO = OO => {
        const DO = HO.current;
        for (const MO of Array.from(OO.changedTouches)) DO.ids.delete(MO.identifier);
        0 === DO.ids.size && SO.delete(DO)
      };
      return {
        onTouchStart: OO => {
          const DO = HO.current;
          DO.element = OO.currentTarget;
          for (const MO of Array.from(OO.changedTouches)) MO.target instanceof Node && OO.currentTarget.contains(MO.target) && DO.ids.add(MO.identifier);
          DO.ids.size > 0 && SO.add(DO)
        },
        onTouchEnd: IO,
        onTouchCancel: IO
      }
    }
  },
  42099: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => gO,
      C: () => AO,
      e: () => pO,
      i: () => XO,
      j: () => PO,
      k: () => xO,
      l: () => kO,
      n: () => aO,
      o: () => QO,
      q: () => LO,
      u: () => wO,
      y: () => CO,
      z: () => ZO
    });
    var TO = MO(63),
      SO = MO(4935),
      HO = MO(4370),
      IO = MO(18),
      uO = MO(6626);
    const kO = 8,
      aO = "InGameHeaderContainer",
      QO = "TopRightElements",
      LO = "TopRightAlerts";

    function gO(OO) {
      const [DO] = (0, SO.b)(), [MO, HO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const DO = document.querySelector(`.${aO}`),
          MO = document.querySelector(`.${QO}`),
          TO = () => {
            const TO = OO.getBoundingClientRect(),
              SO = DO ? DO.getBoundingClientRect().right : 0,
              IO = MO ? MO.getBoundingClientRect().left : window.innerWidth,
              uO = TO.left < SO + kO,
              aO = TO.right > IO - kO;
            HO(uO || aO)
          };
        TO();
        const SO = new ResizeObserver(TO);
        return SO.observe(OO), DO && SO.observe(DO), MO && SO.observe(MO), () => {
          SO.disconnect()
        }
      }), [OO, DO]), MO
    }
    const zO = `.InGameUi .${aO}`,
      EO = [zO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PO = `.InGameUi .${QO}`,
      xO = `${PO} .${uO.e}`,
      XO = "cornerPushed",
      pO = 1e3;

    function wO(OO, DO, MO) {
      for (const TO of MO) DO.includes(TO) || OO.observe(TO);
      for (const TO of DO) MO.includes(TO) || OO.unobserve(TO);
      return MO
    }

    function CO(OO, DO) {
      return KO(OO).some((OO => UO(OO, DO)))
    }

    function ZO(OO, DO) {
      return KO(OO).some((OO => {
        var MO;
        return OO.getBoundingClientRect().bottom > DO.top && 0 !== (null === (MO = OO.closest(`.${uO.j}-exit`)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().height) && UO(OO, DO)
      }))
    }

    function KO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${uO.j} .NotificationToast`))
    }

    function UO(OO, DO) {
      const MO = OO.getBoundingClientRect(),
        TO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return MO.width > 0 && DO.left < MO.right - TO + kO && DO.right > MO.left - TO - kO
    }
    const sO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function AO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [uO, aO] = (0, TO.useState)(sO), QO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const TO = new ResizeObserver((() => {
          KO()
        }));
        TO.observe(OO), DO && DO !== OO && TO.observe(DO);
        let uO = [],
          gO = null;

        function XO(OO, DO, MO) {
          aO((TO => TO.top === OO && TO.bottom === DO && TO.belowToasts === MO ? TO : {
            top: OO,
            bottom: DO,
            belowToasts: MO
          }))
        }

        function ZO(OO) {
          var MO, TO;
          const SO = null !== (MO = null === DO || void 0 === DO || null === (TO = DO.offsetParent) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : 0;
          return Math.ceil(OO + kO / 2) - Math.round(SO)
        }

        function KO() {
          var DO;
          const HO = OO.getBoundingClientRect(),
            IO = Math.ceil(HO.bottom),
            aO = function() {
              var OO, DO;
              const MO = EO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              gO = SO ? document.querySelector(xO) : null;
              const HO = null === (OO = gO) || void 0 === OO ? void 0 : OO.closest(PO),
                IO = null === (DO = gO) || void 0 === DO ? void 0 : DO.closest(`.${LO}`);
              return uO = wO(TO, uO, gO && HO && IO ? [...MO, gO, HO, IO] : MO), MO
            }(),
            QO = function(OO) {
              if (!gO) return null;
              const DO = gO.getBoundingClientRect();
              return DO.height <= 0 ? null : CO(gO, OO) ? ZO(DO.bottom) : null
            }(HO),
            pO = aO.filter((OO => {
              const DO = OO.getBoundingClientRect();
              return DO.width > 0 && DO.height > 0 && HO.left < DO.right + kO && HO.right > DO.left - kO
            }));
          if (0 === pO.length && !MO) return void XO(null, IO, QO);
          const KO = aO.find((OO => OO.matches(zO)));
          XO(ZO(Math.max(null !== (DO = null === KO || void 0 === KO ? void 0 : KO.getBoundingClientRect().bottom) && void 0 !== DO ? DO : 0, ...pO.map((OO => OO.getBoundingClientRect().bottom)))), IO, QO)
        }
        QO.current = KO;
        const UO = setInterval(KO, pO);
        KO(), window.addEventListener("resize", KO);
        const sO = (0, IO.o)(HO.f, KO);
        return () => {
          QO.current = null, TO.disconnect(), clearInterval(UO), window.removeEventListener("resize", KO), sO()
        }
      }), [OO, DO, MO, SO]), (0, TO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [uO.top, uO.belowToasts]), uO
    }
  },
  42081: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      f: () => SO,
      i: () => HO
    });
    var TO = MO(63);

    function SO(OO) {
      return uO(OO, kO)
    }

    function HO(OO) {
      return uO(OO, aO)
    }

    function IO(OO) {
      return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
    }

    function uO(OO, DO) {
      const [, MO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        if (0 === OO) return;
        const TO = window.setInterval((() => {
          const TO = DO(OO);
          MO((DO => (null === DO || void 0 === DO ? void 0 : DO.endsAt) === OO && DO.value === TO ? DO : {
            endsAt: OO,
            value: TO
          }))
        }), 250);
        return () => {
          window.clearInterval(TO)
        }
      }), [OO, DO]), DO(OO)
    }

    function kO(OO) {
      return (OO - performance.now()) / 1e3
    }

    function aO(OO) {
      return Math.max(0, Math.ceil(kO(OO)))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);