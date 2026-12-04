export const id = 30;
export const ids = [30];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  39529: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => CF,
      e: () => eF,
      h: () => DF,
      j: () => fF,
      k: () => MF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(4905),
      iF = IF(440),
      bF = IF(3761),
      oF = IF(5247),
      rF = IF(34),
      GF = IF(2331),
      kF = IF(49),
      QF = IF(2361),
      YF = IF(26),
      zF = IF(2257),
      BF = IF(1649),
      JF = IF(10819),
      SF = IF(2286),
      VF = IF(1393),
      tF = IF(39531),
      RF = IF(1490);
    const pF = 7e3;

    function fF() {
      const {
        loadingOverlayVisible: FF,
        openInGameMenuName: cF,
        openEverythingMenuName: IF
      } = (0, YF.n)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), KF = (0, oF.e)();
      return FF || null !== cF || null !== IF || KF
    }

    function MF(FF, cF, IF) {
      const sF = (0, KF.useRef)(IF);
      sF.current = IF;
      const AF = (0, KF.useRef)({
        card: FF,
        ms: 0
      });
      (0, KF.useEffect)((() => {
        if (cF || null === FF) return;
        AF.current.card !== FF && (AF.current = {
          card: FF,
          ms: 0
        });
        const IF = AF.current,
          KF = performance.now(),
          uF = setTimeout((() => {
            sF.current()
          }), pF - IF.ms);
        return () => {
          clearTimeout(uF), IF.ms += performance.now() - KF
        }
      }), [cF, FF])
    }
    const eF = (0, KF.memo)((function() {
      const {
        isTouchScreen: FF
      } = (0, YF.n)(["isTouchScreen"]), cF = (0, BF.u)();
      (0, uF.e)();
      const IF = (0, bF.e)("showBasicMovementControls"),
        [sF, oF] = (0, KF.useState)("movement"),
        GF = "movement" === sF,
        QF = cF && !1 !== IF;
      (0, KF.useEffect)((() => {
        "padActions" !== sF || QF || oF("done")
      }), [sF, QF]);
      const zF = fF();
      MF("done" === sF ? null : sF, zF, (() => {
        oF("movement" === sF && (0, BF.h)() ? "padActions" : "done")
      }));
      const JF = kF.g.getItem(iF.Ub) > 2,
        SF = (!FF || cF) && GF && !1 !== IF,
        VF = "padActions" === sF && QF,
        pF = (0, KF.useRef)(null);
      (0, tF.f)(!JF && !zF && SF, pF), (0, tF.f)(!JF && !zF && VF);
      const eF = !JF && SF;
      return (0, KF.useEffect)((() => {
        eF && !zF && rF.k.YG("controlsTutorialShown", "movement")
      }), [eF, zF]), JF ? (0, RF.jsx)(xF, {
        showingMovementControls: !1
      }) : (0, RF.jsxs)(RF.Fragment, {
        children: [SF ? (0, RF.jsxs)("div", {
          ref: pF,
          className: AF()("ControlsTutorialDiv", {
            Covered: zF
          }),
          children: [(0, RF.jsx)(DF, {}), (0, RF.jsx)(CF, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, RF.jsx)(CF, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, VF && (0, RF.jsx)(LF, {
          covered: zF
        }), (0, RF.jsx)(xF, {
          showingMovementControls: "done" !== sF
        })]
      })
    }));

    function DF() {
      const FF = (0, BF.u)();
      return (0, RF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, RF.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), FF && (0, RF.jsx)(zF.d, {
          noaAction: "forward"
        }), !FF && (0, RF.jsxs)(RF.Fragment, {
          children: [(0, RF.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, RF.jsx)(zF.d, {
              noaAction: "forward"
            })
          }), (0, RF.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, RF.jsx)(zF.d, {
              noaAction: "left"
            }), (0, RF.jsx)(zF.d, {
              noaAction: "backward"
            }), (0, RF.jsx)(zF.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function LF(FF) {
      let {
        covered: cF
      } = FF;
      const {
        t: IF
      } = (0, VF.F)(), KF = (0, bF.e)("useInventory");
      return (0, RF.jsxs)("div", {
        className: AF()("ControlsTutorialDiv", {
          Covered: cF
        }),
        children: [(0, RF.jsx)(CF, {
          header: IF("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, RF.jsx)(CF, {
          header: IF("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== KF && (0, RF.jsx)(CF, {
          header: IF("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, RF.jsx)(CF, {
          header: IF("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function CF(FF) {
      let {
        header: cF,
        noaAction: IF
      } = FF;
      return (0, RF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, RF.jsx)("div", {
          className: "KeyHeader",
          children: cF
        }), (0, RF.jsx)(zF.d, {
          noaAction: IF
        })]
      })
    }

    function xF(FF) {
      let {
        showingMovementControls: cF
      } = FF;
      const {
        isTouchScreen: IF
      } = (0, YF.n)(["isTouchScreen"]), sF = (0, BF.u)(), AF = (0, SF.e)("OpenShop"), [uF, iF] = (0, KF.useState)(!1), oF = `SeenShopControls|${(0,QF.d)("connectedGame",(FF=>FF.gameNameWithVariation))}`, zF = () => (!(0, BF.h)() || null !== (0, JF.d)("OpenShop")) && !kF.g.getItem(oF) && GF.b.get("shopInfo") && !cF, VF = () => (iF(!0), kF.g.setItem(oF, !0), (0, BF.h)() || rF.k.YG("showShopTouchTutorial"), setTimeout((() => {
        iF(!1)
      }), 7e3));
      (0, KF.useEffect)((() => {
        let FF;
        const cF = rF.k.subscribe("showShopTutorial", (() => {
          zF() && (FF = VF())
        }));
        return () => {
          clearTimeout(FF), rF.k.unsubscribe(cF)
        }
      }), [cF]);
      const tF = (0, KF.useRef)();
      return (0, bF.d)("currencyAmounts", (FF => {
        if (zF()) {
          let IF = !1;
          const KF = GF.b.get("shopInfo");
          for (const sF in KF) {
            for (const AF in KF[sF].items) {
              var cF;
              const uF = KF[sF].items[AF];
              if (void 0 !== uF.currency && FF[uF.currency] && uF.cost <= FF[uF.currency].amount && (null === (cF = uF.hidden) || void 0 === cF || !cF)) {
                IF = !0;
                break
              }
            }
            if (IF) break
          }
          IF && (tF.current = VF())
        }
      })), (0, KF.useEffect)((() => () => {
        clearTimeout(tF.current)
      }), [cF]), !uF || sF && !AF ? null : (0, RF.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: IF && !sF ? null : (0, RF.jsx)(CF, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  39637: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => zF,
      i: () => YF,
      m: () => VF,
      o: () => JF,
      q: () => SF,
      s: () => BF,
      u: () => QF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(39632),
      iF = IF(34),
      bF = IF(3740),
      oF = IF(1731),
      rF = IF(5187),
      GF = IF(39645),
      kF = IF(1490);

    function QF(FF, cF) {
      const IF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => (uF.g.set(FF, IF.current, cF), () => {
        uF.g.set(FF, null)
      })), [FF, cF]), IF
    }
    const YF = {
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
      zF = (0, KF.forwardRef)((function(FF, cF) {
        let {
          slot: IF,
          canvasZone: sF = !1,
          lit: uF = !1,
          label: bF,
          className: oF,
          children: GF,
          ...QF
        } = FF;
        return (0, KF.useEffect)((() => (iF.k.YG(rF.b), () => {
          iF.k.YG(rF.b)
        })), []), (0, kF.jsx)("div", {
          ref: cF,
          className: AF()("TouchKeyHit", `TouchSlot${IF}`, oF, {
            CanvasZone: sF
          }),
          ...QF,
          children: (0, kF.jsxs)("div", {
            className: AF()("TouchKey", {
              Lit: uF,
              Labelled: void 0 !== bF
            }),
            children: [GF, void 0 !== bF && (0, kF.jsx)("span", {
              className: "TouchKeyLabel",
              children: bF
            })]
          })
        })
      }));

    function BF(FF, cF) {
      (0, KF.useEffect)((() => () => {
        cF.current && (cF.current = !1, (0, bF.E)(FF, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function JF(FF) {
      const cF = cF => IF => {
        (0, oF.h)(IF.currentTarget, cF), FF(cF, IF.nativeEvent)
      };
      return {
        onPointerDown: cF(!0),
        onPointerUp: cF(!1),
        onPointerCancel: cF(!1)
      }
    }

    function SF(FF, cF) {
      const IF = (0, KF.useRef)(!1);
      BF(FF, IF);
      const sF = (0, KF.useRef)(null),
        AF = (cF, KF) => {
          cF && IF.current && (0, bF.E)(FF, !1, KF), IF.current = cF, (0, bF.E)(FF, cF, KF)
        },
        uF = () => {
          IF.current && (sF.current && (0, oF.h)(sF.current, !1), AF(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, KF.useEffect)((() => {
        cF || uF()
      }), [cF]);
      const iF = (0, GF.b)(uF, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: sF,
        handlers: {
          ...iF,
          ...JF(AF)
        }
      }
    }

    function VF(FF, cF) {
      return FF.filter((FF => null !== FF)).slice(0, cF.length).map(((FF, IF) => {
        const sF = cF[IF];
        return (0, kF.jsx)(KF.Fragment, {
          children: FF.render(sF)
        }, `${FF.id}:${sF}`)
      }))
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  39531: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF,
      f: () => iF,
      h: () => oF
    });
    var KF = IF(83);
    const sF = new Set,
      AF = new Set;

    function uF() {
      for (const FF of AF) FF()
    }

    function iF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, KF.useEffect)((() => FF ? function() {
        const FF = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sF.add(FF), uF(), () => {
          sF.delete(FF) && uF()
        }
      }(cF) : void 0), [FF, cF]), (0, KF.useEffect)((() => {
        FF && uF()
      }), [FF, IF])
    }

    function bF() {
      const FF = [];
      for (const {
          element: IF
        }
        of sF) {
        var cF;
        if (null === IF) return {
          anywhere: !0,
          boxes: []
        };
        const KF = null === (cF = IF.current) || void 0 === cF ? void 0 : cF.getBoundingClientRect();
        KF && KF.width > 0 && FF.push(KF)
      }
      return {
        anywhere: !1,
        boxes: FF
      }
    }

    function oF(FF) {
      return AF.add(FF), () => {
        AF.delete(FF)
      }
    }
  },
  39645: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(83);
    const sF = new Set;

    function AF(FF) {
      const cF = new Set(Array.from(FF.touches, (FF => FF.identifier)));
      for (const IF of sF) {
        for (const FF of IF.ids) cF.has(FF) || IF.ids.delete(FF);
        if (0 === IF.ids.size) {
          sF.delete(IF);
          IF.pressesOnPointerDown && "touchstart" === FF.type && Array.from(FF.changedTouches).some((FF => FF.target instanceof Node && IF.element.contains(FF.target))) || IF.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const iF of ["touchstart", "touchmove"]) window.addEventListener(iF, AF, {
        capture: !0,
        passive: !0
      });

    function uF(FF) {
      let {
        pressesOnPointerDown: cF = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const IF = (0, KF.useRef)(FF);
      IF.current = FF;
      const AF = (0, KF.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: cF,
        release: () => {
          IF.current()
        }
      });
      (0, KF.useEffect)((() => {
        const FF = AF.current;
        return () => {
          sF.delete(FF), FF.ids.clear()
        }
      }), []);
      const uF = FF => {
        const cF = AF.current;
        for (const IF of Array.from(FF.changedTouches)) cF.ids.delete(IF.identifier);
        0 === cF.ids.size && sF.delete(cF)
      };
      return {
        onTouchStart: FF => {
          const cF = AF.current;
          cF.element = FF.currentTarget;
          for (const IF of Array.from(FF.changedTouches)) IF.target instanceof Node && FF.currentTarget.contains(IF.target) && cF.ids.add(IF.identifier);
          cF.ids.size > 0 && sF.add(cF)
        },
        onTouchEnd: uF,
        onTouchCancel: uF
      }
    }
  },
  36654: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF,
      l: () => oF,
      n: () => rF,
      r: () => zF
    });
    var KF = IF(83),
      sF = IF(4905),
      AF = IF(3874),
      uF = IF(34);
    const iF = 8,
      bF = "InGameHeaderContainer",
      oF = "TopRightElements";

    function rF(FF) {
      const [cF] = (0, sF.e)(), [IF, AF] = (0, KF.useState)(!1);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const cF = document.querySelector(`.${bF}`),
          IF = document.querySelector(`.${oF}`),
          KF = () => {
            const KF = FF.getBoundingClientRect(),
              sF = cF ? cF.getBoundingClientRect().right : 0,
              uF = IF ? IF.getBoundingClientRect().left : window.innerWidth,
              bF = KF.left < sF + iF,
              oF = KF.right > uF - iF;
            AF(bF || oF)
          };
        KF();
        const sF = new ResizeObserver(KF);
        return sF.observe(FF), cF && sF.observe(cF), IF && sF.observe(IF), () => {
          sF.disconnect()
        }
      }), [FF, cF]), IF
    }
    const GF = `.InGameUi .${bF}`,
      kF = [GF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = 1e3,
      YF = {
        top: null,
        bottom: null
      };

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sF, bF] = (0, KF.useState)(YF), oF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const KF = new ResizeObserver((() => {
          YF()
        }));
        KF.observe(FF), cF && cF !== FF && KF.observe(cF);
        let sF = [];

        function rF(FF, cF) {
          bF((IF => IF.top === FF && IF.bottom === cF ? IF : {
            top: FF,
            bottom: cF
          }))
        }

        function YF() {
          var AF, uF, bF;
          const oF = FF.getBoundingClientRect(),
            QF = Math.ceil(oF.bottom),
            YF = function() {
              const FF = kF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const cF of FF) sF.includes(cF) || KF.observe(cF);
              for (const cF of sF) FF.includes(cF) || KF.unobserve(cF);
              return sF = FF, FF
            }(),
            zF = YF.filter((FF => {
              const cF = FF.getBoundingClientRect();
              return cF.width > 0 && cF.height > 0 && oF.left < cF.right + iF && oF.right > cF.left - iF
            }));
          if (0 === zF.length && !IF) return void rF(null, QF);
          const BF = YF.find((FF => FF.matches(GF))),
            JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
            SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
          rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
        }
        oF.current = YF;
        const zF = setInterval(YF, QF);
        YF(), window.addEventListener("resize", YF);
        const BF = (0, uF.o)(AF.e, YF);
        return () => {
          oF.current = null, KF.disconnect(), clearInterval(zF), window.removeEventListener("resize", YF), BF()
        }
      }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.call(oF)
      }), [sF.top]), sF
    }
  },
  39684: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => sF,
      f: () => AF
    });
    var KF = IF(83);

    function sF(FF) {
      return iF(FF, bF)
    }

    function AF(FF) {
      return iF(FF, oF)
    }

    function uF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function iF(FF, cF) {
      const [, IF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (0 === FF) return;
        const KF = window.setInterval((() => {
          const KF = cF(FF);
          IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
            endsAt: FF,
            value: KF
          }))
        }), 250);
        return () => {
          window.clearInterval(KF)
        }
      }), [FF, cF]), cF(FF)
    }

    function bF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function oF(FF) {
      return Math.max(0, Math.ceil(bF(FF)))
    }
  },
  10819: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => oF,
      h: () => GF,
      k: () => rF,
      m: () => bF,
      o: () => QF
    });
    var KF = IF(34),
      sF = IF(2293),
      AF = IF(1661),
      uF = IF(1649);
    const iF = FF => {
        var cF, IF;
        return (0, uF.h)() && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getGlyphForNoaAction(FF)) && void 0 !== cF ? cF : null
      },
      bF = "controllerGlyph:",
      oF = FF => {
        var cF, IF;
        return null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconName(FF)) && void 0 !== cF ? cF : `${bF}xbox/${FF}`
      },
      rF = FF => FF.startsWith(bF),
      GF = FF => {
        var cF, IF;
        return rF(FF) && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconUrl(FF)) && void 0 !== cF ? cF : null
      },
      kF = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", uF.c, sF.e, sF.d],
      QF = FF => {
        const cF = kF.map((cF => KF.k.subscribe(cF, FF)));
        return () => {
          for (const FF of cF) KF.k.unsubscribe(FF)
        }
      }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  41549: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      h: () => sF
    });
    var KF = IF(450);
    const sF = (0, KF.Qb)([0, 0, -1]),
      AF = [{
        name: "S",
        bearing: (0, KF.Qb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, KF.Qb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sF
      }, {
        name: "W",
        bearing: (0, KF.Qb)([1, 0, 0])
      }]
  },
  41546: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      e: () => AF
    });
    var KF = IF(41549);

    function sF(FF, cF, IF) {
      return [100 * (IF.mapMaxX - FF) / (IF.mapMaxX - IF.mapMinX), 100 * (cF - IF.mapMinZ) / (IF.mapMaxZ - IF.mapMinZ)]
    }

    function AF(FF, cF, IF, AF) {
      const [uF, iF] = sF(FF, cF, AF), bF = KF.h - IF;
      return {
        rotation: bF,
        transform: `rotate(${bF}rad) translate(-${uF}%, -${iF}%)`
      }
    }
  },
  42176: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => AF
    });
    const KF = 1 / .6,
      sF = {
        kind: "smokePuff"
      };
    class AF {
      constructor(FF, cF, IF) {
        this.style = FF, this.capacity = cF, this.half = IF, this.particles = null, this.lastFrame = -1
      }
      emit(FF, cF, IF) {
        let AF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return IF !== this.lastFrame && (this.lastFrame = IF, this.particles || (this.particles = FF.createParticles(function(FF, cF) {
          const [
            [IF, AF, uF],
            [iF, bF, oF]
          ] = FF.colours;
          return {
            texture: FF.soft ? sF : "square_particle",
            capacity: cF,
            minLifeTime: FF.life[0] / KF,
            maxLifeTime: FF.life[1] / KF,
            minEmitPower: FF.power[0] * KF,
            maxEmitPower: FF.power[1] * KF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * KF * KF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [IF, AF, uF, FF.alpha],
              maxColor: [iF, bF, oF, FF.alpha]
            }, {
              timeFraction: 1,
              minColor: [IF, AF, uF, 0],
              maxColor: [iF, bF, oF, 0]
            }],
            blendMode: FF.blendMode
          }
        }(this.style, this.capacity), {
          pos: cF,
          half: this.half
        })), this.particles.moveTo(cF, this.half), this.particles.emit(AF), !0)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
    }
  },
  42619: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(120);
    class sF {
      constructor(FF, cF) {
        this.api = FF, this.style = cF, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, KF.isMobile)() ? cF.touch : cF.desktop;
        const {
          half: IF,
          low: sF,
          high: AF
        } = cF.box;
        this.boxHalfExtents = [IF, (AF - sF) / 2, IF]
      }
      onAfterRender(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = performance.now(),
          KF = 0 === this.lastMs ? 0 : Math.min(IF - this.lastMs, 250) / 1e3;
        this.lastMs = IF;
        const {
          half: sF,
          low: AF,
          high: uF
        } = this.style.box, iF = Math.hypot(FF[0] - this.last[0], FF[1] - this.last[1], FF[2] - this.last[2]) > sF;
        if (this.last[0] = FF[0], this.last[1] = FF[1], this.last[2] = FF[2], iF && this.dispose(), (iF || IF >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = IF + 250, this.roofed = this.hasRoof(FF)), !this.api.particlesEnabled()) return void this.dispose();
        const bF = this.tier.perS * cF;
        if (this.roofed || bF <= 0) return void(this.budget = 0);
        const oF = this.at;
        let rF;
        oF[0] = FF[0], oF[1] = FF[1] + (AF + uF) / 2, oF[2] = FF[2], this.system ? (this.budget = Math.min(this.budget + bF * KF, bF / 4), rF = Math.floor(this.budget), this.budget -= rF) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: oF,
          half: this.boxHalfExtents
        }), rF = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), rF > 0 && (this.system.moveTo(oF, this.boxHalfExtents), this.system.emit(rF))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var FF;
        null === (FF = this.system) || void 0 === FF || FF.dispose(), this.system = null
      }
      hasRoof(FF) {
        let [cF, IF, KF] = FF;
        const sF = Math.floor(cF),
          AF = Math.floor(KF);
        let uF = 0;
        for (let iF = Math.floor(IF) + 1; iF <= Math.floor(IF) + this.style.box.high; iF++)
          if (uF = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sF, iF, AF)) ? uF + 1 : 0, uF >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42626: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      g: () => bF
    });
    var KF = IF(3339),
      sF = IF(42176);

    function AF(FF, cF, IF, KF) {
      let [sF, AF, uF] = FF;
      return [{
        timeFraction: 0,
        minColor: [sF, AF, uF, 0]
      }, {
        timeFraction: IF,
        minColor: [sF, AF, uF, cF]
      }, {
        timeFraction: KF,
        minColor: [sF, AF, uF, cF]
      }, {
        timeFraction: 1,
        minColor: [sF, AF, uF, 0]
      }]
    }
    const uF = [8, 12],
      iF = .3,
      bF = {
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
          minLifeTime: uF[0] / sF.d,
          maxLifeTime: uF[1] / sF.d,
          minEmitPower: 1.1 * sF.d * .8,
          maxEmitPower: 1.1 * sF.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [iF, -1, iF],
          colorGradients: AF([245, 250, 255], .9, .12, .85),
          blendMode: KF.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      oF = [.9, 1.2],
      rF = [.04, .1],
      GF = {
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
          minLifeTime: oF[0] / sF.d,
          maxLifeTime: oF[1] / sF.d,
          minEmitPower: 14 * sF.d * .9,
          maxEmitPower: 14 * sF.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [rF[0], -1, rF[0]],
          dir2: [rF[1], -1, rF[1]],
          colorGradients: AF([190, 210, 235], .6, .08, .9),
          blendMode: KF.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  },
  39632: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      f: () => kF,
      g: () => JF,
      i: () => oF
    });
    var KF = IF(26),
      sF = IF(3736),
      AF = IF(3740),
      uF = IF(3742),
      iF = IF(3874),
      bF = IF(34);

    function oF(FF, cF) {
      return (!(0, uF.e)() || 0 === FF && 0 === cF) && (0, AF.B)(sF.h.Joystick, 0, FF, cF, 0)
    }
    const rF = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function GF(FF) {
      return FF.classList.contains("TouchKeyHit") && QF() ? null : FF.firstElementChild
    }

    function kF(FF) {
      return FF.classList.contains("TouchKeyHit") && !FF.classList.contains("CanvasZone") ? {
        whole: !QF(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: YF(GF(FF))
      }
    }

    function QF() {
      return document.documentElement.classList.contains(iF.k)
    }

    function YF(FF) {
      return !(FF instanceof HTMLElement) || FF.offsetWidth <= 0 || FF.offsetHeight <= 0 ? null : {
        width: FF.offsetWidth,
        height: FF.offsetHeight
      }
    }

    function zF(FF, cF) {
      const IF = FF => Math.min(65535, Math.round(4 * FF));
      return (IF(FF) | IF(cF) << 16) >>> 0
    }

    function BF(FF) {
      return {
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2,
        radius: Math.min(FF.width, FF.height) / 2
      }
    }
    const JF = new class {
      constructor(FF) {
        this.write = FF, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        cF ? this.elements.set(FF, {
          element: cF,
          hidden: IF
        }) : this.elements.delete(FF), this.measureOne(FF)
      }
      measure() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = FF.left, this.canvasTop = FF.top;
        for (const cF of this.elements.keys()) this.measureOne(cF)
      }
      hitZone(FF, cF) {
        let IF = null,
          KF = 1;
        for (const sF of this.elements.keys()) {
          const AF = this.shown(sF);
          if (!AF) continue;
          const {
            rect: uF,
            element: iF
          } = AF, bF = BF(uF), oF = Math.max(0, uF.width / 2 - bF.radius), rF = Math.max(0, uF.height / 2 - bF.radius), kF = Math.max(0, Math.abs(FF - bF.x) - oF), QF = Math.max(0, Math.abs(cF - bF.y) - rF), zF = iF.firstElementChild;
          let JF = Math.hypot(kF, QF) / bF.radius;
          const SF = YF(GF(iF));
          SF && (JF = Math.min(JF, Math.max(2 * Math.abs(FF - bF.x) / SF.width, 2 * Math.abs(cF - bF.y) / SF.height))), JF < KF && (IF = {
            code: sF,
            element: iF,
            key: zF,
            ...bF
          }, KF = JF)
        }
        return IF
      }
      measureOne(FF) {
        const cF = this.shown(FF);
        if (!cF) return void this.write(sF.h.TouchZone, FF, 0, 0, 0);
        const {
          rect: IF,
          element: KF
        } = cF, AF = BF(IF);
        this.write(sF.h.TouchZone, FF, AF.x - this.canvasLeft, AF.y - this.canvasTop, zF(IF.width, IF.height));
        const uF = YF(GF(KF));
        this.write(sF.h.TouchZone, 256 | FF, 0, 0, uF ? zF(uF.width, uF.height) : 0)
      }
      shown(FF) {
        const cF = this.elements.get(FF),
          IF = KF.c.get("worldPanelHud");
        if (!cF || cF.hidden || "none" === IF) return null;
        const sF = cF.element.getBoundingClientRect();
        return sF.width <= 0 || sF.height <= 0 ? null : {
          rect: sF,
          element: cF.element
        }
      }
    }(AF.B);
    (0, bF.o)(iF.e, (() => {
      JF.measure()
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);