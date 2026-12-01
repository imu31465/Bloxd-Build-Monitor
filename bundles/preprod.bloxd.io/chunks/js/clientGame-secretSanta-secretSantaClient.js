export const id = 29;
export const ids = [29];
export const modules = {
  38984: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF,
      j: () => gF,
      k: () => qF
    });
    var HF = pF(36028),
      oF = pF(3581),
      vF = pF(3590),
      WF = pF(10248),
      tF = pF(1659),
      KF = pF(51),
      zF = pF(68),
      CF = pF(1429);

    function qF() {
      var FF;
      return (0, tF.j)(oF.g, (0, oF.B)()), (0, CF.jsx)(CF.Fragment, {
        children: null === (FF = (0, oF.B)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function gF(FF) {
      var jF;
      let {
        show: pF
      } = FF;
      (0, tF.j)(oF.g, (0, oF.B)());
      const zF = null === (jF = (0, oF.B)()) || void 0 === jF ? void 0 : jF.menu;
      return (0, KF.useEffect)((() => {
        var FF;
        pF || (null === zF || void 0 === zF || null === (FF = zF.onClose) || void 0 === FF || FF.call(zF), (0, vF.o)())
      }), [pF, zF]), (0, KF.useEffect)((() => pF ? (0, WF.g)(vF.u, vF.f) : void 0), [pF]), (0, CF.jsx)(HF.b, {
        showing: pF,
        globallyUniqueKey: "clientGameMenu",
        children: null === zF || void 0 === zF ? void 0 : zF.content
      })
    }
    const iF = new Map,
      lF = new Set;

    function sF(FF, jF) {
      jF ? iF.set(FF, jF) : iF.delete(FF);
      for (const pF of lF) pF()
    }

    function ZF(FF) {
      let {
        placement: jF = "bottom"
      } = FF;
      const pF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const FF = pF.current;
        return sF(jF, FF), () => {
          iF.get(jF) === FF && sF(jF, null)
        }
      }), [jF]), (0, CF.jsx)("div", {
        ref: pF,
        id: `clientGameHud-${jF}`,
        style: {
          display: "contents"
        }
      })
    }

    function yF(FF) {
      let {
        children: jF,
        placement: pF = "bottom"
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => {
        var FF;
        return null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null
      }));
      return (0, KF.useEffect)((() => {
        const FF = () => {
          var FF;
          oF(null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null)
        };
        return lF.add(FF), FF(), () => {
          lF.delete(FF)
        }
      }), [pF]), HF ? (0, zF.createPortal)(jF, HF) : null
    }
  },
  38889: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => IF,
      d: () => XF,
      f: () => QF,
      i: () => OF,
      l: () => YF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(4608),
      tF = pF(344),
      KF = pF(3549),
      zF = pF(5055),
      CF = pF(23),
      qF = pF(2247),
      gF = pF(29),
      iF = pF(2259),
      lF = pF(20),
      sF = pF(2269),
      ZF = pF(1603),
      yF = pF(10364),
      JF = pF(2285),
      RF = pF(1314),
      DF = pF(38898),
      hF = pF(1429);
    const bF = 7e3;

    function OF() {
      const {
        loadingOverlayVisible: FF,
        openInGameMenuName: jF,
        openEverythingMenuName: pF
      } = (0, lF.p)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), HF = (0, zF.d)();
      return FF || null !== jF || null !== pF || HF
    }

    function YF(FF, jF, pF) {
      const oF = (0, HF.useRef)(pF);
      oF.current = pF;
      const vF = (0, HF.useRef)({
        card: FF,
        ms: 0
      });
      (0, HF.useEffect)((() => {
        if (jF || null === FF) return;
        vF.current.card !== FF && (vF.current = {
          card: FF,
          ms: 0
        });
        const pF = vF.current,
          HF = performance.now(),
          WF = setTimeout((() => {
            oF.current()
          }), bF - pF.ms);
        return () => {
          clearTimeout(WF), pF.ms += performance.now() - HF
        }
      }), [jF, FF])
    }
    const XF = (0, HF.memo)((function() {
      const {
        isTouchScreen: FF
      } = (0, lF.p)(["isTouchScreen"]), jF = (0, ZF.x)();
      (0, WF.c)();
      const pF = (0, KF.h)("showBasicMovementControls"),
        [oF, zF] = (0, HF.useState)("movement"),
        qF = "movement" === oF,
        iF = jF && !1 !== pF;
      (0, HF.useEffect)((() => {
        "padActions" !== oF || iF || zF("done")
      }), [oF, iF]);
      const sF = OF();
      YF("done" === oF ? null : oF, sF, (() => {
        zF("movement" === oF && (0, ZF.o)() ? "padActions" : "done")
      }));
      const yF = gF.j.getItem(tF.Lb) > 2,
        JF = (!FF || jF) && qF && !1 !== pF,
        RF = "padActions" === oF && iF,
        bF = (0, HF.useRef)(null);
      (0, DF.e)(!yF && !sF && JF, bF), (0, DF.e)(!yF && !sF && RF);
      const XF = !yF && JF;
      return (0, HF.useEffect)((() => {
        XF && !sF && CF.l.Hq("controlsTutorialShown", "movement")
      }), [XF, sF]), yF ? (0, hF.jsx)(MF, {
        showingMovementControls: !1
      }) : (0, hF.jsxs)(hF.Fragment, {
        children: [JF ? (0, hF.jsxs)("div", {
          ref: bF,
          className: vF()("ControlsTutorialDiv", {
            Covered: sF
          }),
          children: [(0, hF.jsx)(QF, {}), (0, hF.jsx)(IF, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, hF.jsx)(IF, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, RF && (0, hF.jsx)(mF, {
          covered: sF
        }), (0, hF.jsx)(MF, {
          showingMovementControls: "done" !== oF
        })]
      })
    }));

    function QF() {
      const FF = (0, ZF.x)();
      return (0, hF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, hF.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), FF && (0, hF.jsx)(sF.e, {
          noaAction: "forward"
        }), !FF && (0, hF.jsxs)(hF.Fragment, {
          children: [(0, hF.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, hF.jsx)(sF.e, {
              noaAction: "forward"
            })
          }), (0, hF.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, hF.jsx)(sF.e, {
              noaAction: "left"
            }), (0, hF.jsx)(sF.e, {
              noaAction: "backward"
            }), (0, hF.jsx)(sF.e, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function mF(FF) {
      let {
        covered: jF
      } = FF;
      const {
        t: pF
      } = (0, RF.C)(), HF = (0, KF.h)("useInventory");
      return (0, hF.jsxs)("div", {
        className: vF()("ControlsTutorialDiv", {
          Covered: jF
        }),
        children: [(0, hF.jsx)(IF, {
          header: pF("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, hF.jsx)(IF, {
          header: pF("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== HF && (0, hF.jsx)(IF, {
          header: pF("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, hF.jsx)(IF, {
          header: pF("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function IF(FF) {
      let {
        header: jF,
        noaAction: pF
      } = FF;
      return (0, hF.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, hF.jsx)("div", {
          className: "KeyHeader",
          children: jF
        }), (0, hF.jsx)(sF.e, {
          noaAction: pF
        })]
      })
    }

    function MF(FF) {
      let {
        showingMovementControls: jF
      } = FF;
      const {
        isTouchScreen: pF
      } = (0, lF.p)(["isTouchScreen"]), oF = (0, ZF.x)(), vF = (0, JF.b)("OpenShop"), [WF, tF] = (0, HF.useState)(!1), zF = `SeenShopControls|${(0,iF.g)("connectedGame",(FF=>FF.gameNameWithVariation))}`, sF = () => (!(0, ZF.o)() || null !== (0, yF.b)("OpenShop")) && !gF.j.getItem(zF) && qF.c.get("shopInfo") && !jF, RF = () => (tF(!0), gF.j.setItem(zF, !0), (0, ZF.o)() || CF.l.Hq("showShopTouchTutorial"), setTimeout((() => {
        tF(!1)
      }), 7e3));
      (0, HF.useEffect)((() => {
        let FF;
        const jF = CF.l.subscribe("showShopTutorial", (() => {
          sF() && (FF = RF())
        }));
        return () => {
          clearTimeout(FF), CF.l.unsubscribe(jF)
        }
      }), [jF]);
      const DF = (0, HF.useRef)();
      return (0, KF.e)("currencyAmounts", (FF => {
        if (sF()) {
          let pF = !1;
          const HF = qF.c.get("shopInfo");
          for (const oF in HF) {
            for (const vF in HF[oF].items) {
              var jF;
              const WF = HF[oF].items[vF];
              if (void 0 !== WF.currency && FF[WF.currency] && WF.cost <= FF[WF.currency].amount && (null === (jF = WF.hidden) || void 0 === jF || !jF)) {
                pF = !0;
                break
              }
            }
            if (pF) break
          }
          pF && (DF.current = RF())
        }
      })), (0, HF.useEffect)((() => () => {
        clearTimeout(DF.current)
      }), [jF]), !WF || oF && !vF ? null : (0, hF.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: pF && !oF ? null : (0, hF.jsx)(IF, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  38898: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => KF,
      e: () => tF,
      h: () => zF
    });
    var HF = pF(51);
    const oF = new Set,
      vF = new Set;

    function WF() {
      for (const FF of vF) FF()
    }

    function tF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, HF.useEffect)((() => FF ? function() {
        const FF = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return oF.add(FF), WF(), () => {
          oF.delete(FF) && WF()
        }
      }(jF) : void 0), [FF, jF]), (0, HF.useEffect)((() => {
        FF && WF()
      }), [FF, pF])
    }

    function KF() {
      const FF = [];
      for (const {
          element: pF
        }
        of oF) {
        var jF;
        if (null === pF) return {
          anywhere: !0,
          boxes: []
        };
        const HF = null === (jF = pF.current) || void 0 === jF ? void 0 : jF.getBoundingClientRect();
        HF && HF.width > 0 && FF.push(HF)
      }
      return {
        anywhere: !1,
        boxes: FF
      }
    }

    function zF(FF) {
      return vF.add(FF), () => {
        vF.delete(FF)
      }
    }
  },
  36217: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF,
      f: () => zF,
      i: () => CF,
      j: () => qF,
      m: () => sF
    });
    var HF = pF(51),
      oF = pF(4608),
      vF = pF(2355),
      WF = pF(3681),
      tF = pF(23);
    const KF = 8,
      zF = "InGameHeaderContainer",
      CF = "TopRightElements";

    function qF(FF) {
      const [jF] = (0, oF.c)(), [pF, WF] = (0, HF.useState)(!1);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const jF = document.querySelector(`.${zF}`),
          pF = document.querySelector(`.${CF}`),
          HF = () => {
            const HF = FF.getBoundingClientRect(),
              oF = jF ? jF.getBoundingClientRect().right : 0,
              vF = pF ? pF.getBoundingClientRect().left : window.innerWidth,
              tF = HF.left < oF + KF,
              zF = HF.right > vF - KF;
            WF(tF || zF)
          };
        HF();
        const oF = new ResizeObserver(HF);
        return oF.observe(FF), jF && oF.observe(jF), pF && oF.observe(pF), () => {
          oF.disconnect()
        }
      }), [FF, jF]), (0, vF.g)(FF, {
        placement: pF
      }), pF
    }
    const gF = `.InGameUi .${zF}`,
      iF = [gF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lF = 1e3;

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [oF, zF] = (0, HF.useState)(null);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const HF = new ResizeObserver((() => {
          vF()
        }));
        HF.observe(FF), jF && jF !== FF && HF.observe(jF);
        let oF = [];

        function vF() {
          var vF, WF, tF;
          const CF = FF.getBoundingClientRect(),
            qF = function() {
              const FF = iF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const jF of FF) oF.includes(jF) || HF.observe(jF);
              for (const jF of oF) FF.includes(jF) || HF.unobserve(jF);
              return oF = FF, FF
            }(),
            lF = qF.filter((FF => {
              const jF = FF.getBoundingClientRect();
              return jF.width > 0 && jF.height > 0 && CF.left < jF.right + KF && CF.right > jF.left - KF
            }));
          if (0 === lF.length && !pF) return void zF(null);
          const sF = qF.find((FF => FF.matches(gF))),
            ZF = Math.max(null !== (vF = null === sF || void 0 === sF ? void 0 : sF.getBoundingClientRect().bottom) && void 0 !== vF ? vF : 0, ...lF.map((FF => FF.getBoundingClientRect().bottom))),
            yF = null !== (WF = null === jF || void 0 === jF || null === (tF = jF.offsetParent) || void 0 === tF ? void 0 : tF.getBoundingClientRect().top) && void 0 !== WF ? WF : 0;
          zF(Math.ceil(ZF + KF / 2) - Math.round(yF))
        }
        const CF = setInterval(vF, lF);
        vF(), window.addEventListener("resize", vF);
        const qF = (0, tF.p)(WF.c, vF);
        return () => {
          HF.disconnect(), clearInterval(CF), window.removeEventListener("resize", vF), qF()
        }
      }), [FF, jF, pF]), (0, vF.g)(FF, {
        placement: oF
      }), oF
    }
  },
  39019: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => oF,
      h: () => vF
    });
    var HF = pF(51);

    function oF(FF) {
      return tF(FF, KF)
    }

    function vF(FF) {
      return tF(FF, zF)
    }

    function WF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function tF(FF, jF) {
      const [, pF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        if (0 === FF) return;
        const HF = window.setInterval((() => {
          const HF = jF(FF);
          pF((jF => (null === jF || void 0 === jF ? void 0 : jF.endsAt) === FF && jF.value === HF ? jF : {
            endsAt: FF,
            value: HF
          }))
        }), 250);
        return () => {
          window.clearInterval(HF)
        }
      }), [FF, jF]), jF(FF)
    }

    function KF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function zF(FF) {
      return Math.max(0, Math.ceil(KF(FF)))
    }
  },
  10364: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      e: () => zF,
      i: () => qF,
      k: () => CF,
      m: () => KF,
      p: () => iF
    });
    var HF = pF(23),
      oF = pF(2289),
      vF = pF(1625),
      WF = pF(1603);
    const tF = FF => {
        var jF, pF;
        return (0, WF.o)() && null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getGlyphForNoaAction(FF)) && void 0 !== jF ? jF : null
      },
      KF = "controllerGlyph:",
      zF = FF => {
        var jF, pF;
        return null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getPadGlyphIconName(FF)) && void 0 !== jF ? jF : `${KF}xbox/${FF}`
      },
      CF = FF => FF.startsWith(KF),
      qF = FF => {
        var jF, pF;
        return CF(FF) && null !== (jF = null === (pF = (0, vF.f)()) || void 0 === pF ? void 0 : pF.getPadGlyphIconUrl(FF)) && void 0 !== jF ? jF : null
      },
      gF = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", WF.e, oF.g, oF.c],
      iF = FF => {
        const jF = gF.map((jF => HF.l.subscribe(jF, FF)));
        return () => {
          for (const FF of jF) HF.l.unsubscribe(FF)
        }
      }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  40921: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    const HF = 4,
      oF = 12e3,
      vF = 1e3;
    class WF {
      constructor() {
        let {
          limit: FF = HF,
          windowMs: jF = oF,
          spacingMs: pF = vF,
          now: WF = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = FF, this.windowMs = jF, this.spacingMs = pF, this.now = WF
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const FF of this.priority) FF.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const FF = this.now();
        this.sent.push(FF), this.lastSentAt = FF, this.schedule(), this.notify()
      }
      addPriority(FF) {
        return this.priority.add(FF), () => {
          this.priority.delete(FF)
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const FF of this.priority)
          if (FF.waiting()) return !0;
        return !1
      }
      prune() {
        const FF = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= FF;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const FF = this.now(),
          jF = this.lastSentAt + this.spacingMs,
          pF = Math.min(jF > FF ? jF : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        pF !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, pF - FF)))
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  42113: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => ap
    });
    var HF = pF(182);
    const oF = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var vF = pF(51),
      WF = pF(3581),
      tF = pF(1233),
      KF = pF.n(tF),
      zF = pF(20),
      CF = pF(1603),
      qF = pF(29),
      gF = pF(1314),
      iF = pF(38889),
      lF = pF(1659),
      sF = pF(23);
    var ZF = pF(40879),
      yF = pF(40870);
    const JF = 2 * Math.PI * 17;

    function RF(FF, jF, pF) {
      const {
        santaMarketMinX: HF,
        santaMarketMinZ: oF,
        santaMarketSize: vF
      } = FF;
      return (0, yF.e)(jF, pF, {
        mapMinX: HF,
        mapMaxX: HF + vF,
        mapMinZ: oF,
        mapMaxZ: oF + vF
      })
    }

    function DF(FF, jF, pF) {
      return function(FF, jF, pF, HF, oF) {
        const vF = pF / 3,
          WF = FF => Math.min(2, Math.max(0, Math.floor(FF / vF)));
        return 3 * WF(oF - jF) + 2 - WF(HF - FF)
      }(FF.santaMarketMinX, FF.santaMarketMinZ, FF.santaMarketSize, jF, pF)
    }
    const hF = "secretSantaDistrictEntered",
      bF = "data-here";
    class OF {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(FF, jF, pF, HF, oF) {
        const vF = performance.now(),
          WF = 100 / FF.santaMarketSize,
          tF = 4 + .008 * Math.min(1e3, vF - this.lastAt),
          KF = Math.hypot(jF - this.lastLeft, pF - this.lastTop) > tF * WF;
        this.lastLeft = jF, this.lastTop = pF, this.lastAt = vF;
        const zF = KF ? -1 : this.here,
          CF = function(FF, jF, pF, HF, oF) {
            if (FF >= 0) {
              const jF = 100 / 3,
                vF = FF % 3 * jF,
                WF = Math.floor(FF / 3) * jF;
              if (pF >= vF - oF && pF <= vF + jF + oF && HF >= WF - oF && HF <= WF + jF + oF) return FF
            }
            return jF
          }(zF, HF, jF, pF, 1.5 * WF);
        if (CF !== this.here) {
          var qF, gF;
          this.here = CF;
          const jF = FF.santaMarketDistricts[CF];
          zF >= 0 && vF - (null !== (qF = this.bannerAt[CF]) && void 0 !== qF ? qF : -1 / 0) >= 8e3 ? (this.bannerAt[CF] = vF, this.bannerSeq++, this.setBanner({
            key: jF,
            seq: this.bannerSeq,
            at: vF
          })) : (null === (gF = this.getBanner()) || void 0 === gF ? void 0 : gF.key) !== jF && this.setBanner(null)
        }
        var iF, lF;
        this.here !== this.drawnHere && (null === (iF = this.drawnCell) || void 0 === iF || iF.removeAttribute(bF), this.drawnCell = oF.querySelector(`[data-district="${this.here}"]`), null === (lF = this.drawnCell) || void 0 === lF || lF.setAttribute(bF, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(FF) {
        null === FF && null === this.banner || (this.banner = FF, sF.l.Hq(hF, FF))
      }
    }
    const YF = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      XF = ["blend", "clues", "bells", "tree", "coal"],
      QF = "secretSantaGiftedTipNext";
    const mF = "secretSantaTipChanged";
    class IF {
      constructor() {
        this.shown = null, this.count = 0, this.OH = null, this.hideTimer = null
      }
      Qq(FF) {
        this.clearTimers(), this.OH = setTimeout((() => {
          var jF;
          this.OH = null;
          const {
            tip: pF,
            next: HF
          } = function(FF, jF) {
            if ("caught" === FF || "coaled" === FF) return {
              tip: FF,
              next: jF
            };
            const pF = jF % XF.length;
            return {
              tip: XF[pF],
              next: pF + 1
            }
          }(FF, null !== (jF = qF.j.getItem(QF)) && void 0 !== jF ? jF : 0);
          "gifted" === FF && qF.j.setItem(QF, HF), this.set({
            tip: pF,
            id: ++this.count
          }), this.hideTimer = setTimeout((() => {
            this.hideTimer = null, this.set(null)
          }), 6e3)
        }), 700)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      getShown() {
        return this.shown
      }
      set(FF) {
        FF !== this.shown && (this.shown = FF, sF.l.Hq(mF, FF))
      }
      clearTimers() {
        this.OH && (clearTimeout(this.OH), this.OH = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class MF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = FF, this.minSpanMs = jF, this.element = null, this.animation = null
      }
      bind(FF, jF, pF) {
        this.element = FF, this.run(jF, pF)
      }
      run(FF) {
        var jF;
        let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (jF = this.animation) || void 0 === jF || jF.cancel(), this.animation = null, !this.element || null === FF) return;
        const HF = Math.max(1, pF, this.minSpanMs),
          oF = HF - pF,
          vF = FF => Math.max(0, Math.min(1, FF / HF));
        this.animation = this.element.animate([this.at(vF(Math.max(0, FF) + oF)), this.at(vF(oF))], {
          duration: Math.max(1, FF),
          fill: "forwards"
        })
      }
    }

    function TF() {
      return new MF((FF => ({
        opacity: .5 + .5 * FF
      })), 5e3)
    }
    class LF {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(FF, jF, pF) {
        var HF, oF;
        this.forgetOldRoundTrips(FF);
        const vF = FF - this.lastPressAt;
        if (this.lastPressAt = FF, vF < this.quietMs() || this.awaitingTimedOut(FF) || "idle" !== this.state || pF || FF < this.cooldownUntil || null === jF) return 0;
        const WF = Math.max(0, jF.awaySpeed) * ((null !== (HF = this.averageRoundTrip) && void 0 !== HF ? HF : 300) / 1e3);
        return jF.distance + WF > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = FF, this.ownRing = !0, this.faded = !1, 500 + (null !== (oF = this.averageRoundTrip) && void 0 !== oF ? oF : 0))
      }
      turnedAway(FF, jF, pF) {
        if (!this.mayTurnAway(FF)) return !1;
        const HF = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(jF <= 40 + (HF >= pF ? 180 : 180 * Math.asin(HF / pF) / Math.PI) && pF <= 5 + Math.max(.5, HF)) && (this.faded = !0, !0)
      }
      mayTurnAway(FF) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && FF - this.predictedAt <= 350
      }
      Qq(FF, jF, pF) {
        const HF = jF > 0 || !pF,
          oF = "predicted" === this.state;
        return pF && (this.cooldownUntil = FF + 1e3), HF && oF ? this.learnRoundTrip(FF, FF - this.predictedAt) : HF && this.awaitingTimedOut(FF) && (this.timedOutPressAt = null), jF > 0 ? (this.state = "confirmed", oF ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: jF
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !pF ? null : {
          kind: "end",
          done: pF
        })
      }
      expired(FF) {
        var jF;
        return !("predicted" !== this.state || FF - this.predictedAt < 1200 + (null !== (jF = this.averageRoundTrip) && void 0 !== jF ? jF : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(FF, FF - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var FF;
        const jF = this.recentRoundTrips.reduce(((FF, jF) => {
          let {
            ms: pF
          } = jF;
          return Math.max(FF, pF)
        }), null !== (FF = this.averageRoundTrip) && void 0 !== FF ? FF : 0);
        return Math.max(300, jF > 0 ? 1.5 * jF + 300 : 1e3)
      }
      awaitingTimedOut(FF) {
        return null !== this.timedOutPressAt && FF - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(FF) {
        for (; this.recentRoundTrips.length > 0 && FF - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(FF, jF) {
        const pF = Math.min(2e3, Math.max(0, jF));
        this.averageRoundTrip = null === this.averageRoundTrip ? pF : this.averageRoundTrip + .3 * (pF - this.averageRoundTrip), this.recentRoundTrips.push({
          at: FF,
          ms: pF
        })
      }
    }
    const xF = "secretSantaHudChanged",
      fF = "SecretSantaHudShown",
      aF = "SecretSantaMatchOrFinish",
      VF = "SecretSantaNaughtyLock",
      EF = ["Wrapping", "Naughty", "Cancelled"],
      dF = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0
      };
    class nF {
      constructor(FF) {
        this.onWrapStart = FF, this.view = dF, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new MF((FF => ({
          strokeDashoffset: 1 - FF
        }))), this.targetGlow = TF(), this.circleFade = TF(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new LF, this.district = new OF, this.tips = new IF, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = FF => {
          this.map = FF, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = FF => {
          this.arrow = FF, this.drawnArrow = ""
        }, this.bindCountdown = FF => {
          this.countdown.bind(FF, this.hintMsLeft())
        }, this.bindTargetGlow = FF => {
          this.targetGlow.bind(FF, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = FF => {
          this.circleFade.bind(FF, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = FF => {
          var jF;
          this.stopRing(), this.ring = FF, this.ringFill = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".SecretSantaRingFill")) && void 0 !== jF ? jF : null;
          const pF = this.view.naughtyEndsAt - performance.now();
          FF && pF > 0 && this.runRing("Naughty", pF)
        }, this.bindFlash = FF => {
          var jF;
          null === (jF = this.flashAnimation) || void 0 === jF || jF.cancel(), this.flashAnimation = null, this.flash = FF
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(FF) {
        this.district.reset(), this.tips.clear(), this.Hq({
          ...this.view,
          market: FF,
          bells: 0
        })
      }
      receiveBells(FF) {
        FF !== this.view.bells && this.Hq({
          ...this.view,
          bells: FF
        })
      }
      receiveHint(FF) {
        const jF = this.view.hint,
          pF = BF(this.view.nextHintAt, performance.now() + FF.santaHintNextInMs, 1e3),
          HF = pF > this.view.nextHintAt,
          oF = !jF || jF.santaHintContract !== FF.santaHintContract || jF.santaHintDistrict !== FF.santaHintDistrict || jF.santaHintCircleX !== FF.santaHintCircleX || jF.santaHintCircleZ !== FF.santaHintCircleZ,
          vF = "hunting" === FF.santaHintState && (HF || oF) ? this.view.pulse + 1 : this.view.pulse;
        vF !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Hq({
          ...this.view,
          hint: FF,
          nextHintAt: pF,
          pulse: vF
        }), this.restartCountdown()
      }
      receiveStatus(FF) {
        var jF, pF;
        const HF = performance.now(),
          oF = BF(this.view.endsAt, HF + FF.santaStatusMsLeft),
          vF = FF.santaStatusNaughtyMs > 0 ? BF(this.view.naughtyEndsAt, HF + FF.santaStatusNaughtyMs) : 0,
          WF = 0 !== vF && 0 === this.view.naughtyEndsAt,
          tF = null !== (jF = FF.santaStatusTreeLitInMs) && void 0 !== jF ? jF : null,
          KF = null === tF ? 0 : BF(this.view.treeLitAt, HF + tF);
        this.Hq({
          ...this.view,
          status: FF,
          endsAt: oF,
          naughtyEndsAt: vF,
          treeLitAt: KF,
          shown: FF.santaStatusMsLeft > 0
        }), this.scheduleEnd(oF - HF), WF ? this.runRing("Naughty", FF.santaStatusNaughtyMs) : 0 === vF && null !== (pF = this.ring) && void 0 !== pF && pF.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(FF, jF) {
        if (!this.view.shown) return !1;
        const pF = this.wrap.press(FF, jF, this.view.naughtyEndsAt > FF);
        return pF > 0 && this.startWrapRing(Math.max(1, pF - (performance.now() - FF))), pF > 0
      }
      aimAtWrap(FF, jF) {
        const pF = performance.now();
        return this.wrap.turnedAway(pF, FF, jF) && this.endWrapRing(!1), this.wrap.mayTurnAway(pF)
      }
      receiveWrap(FF, jF) {
        const pF = this.wrap.Qq(performance.now(), FF, jF);
        "start" === (null === pF || void 0 === pF ? void 0 : pF.kind) ? this.startWrapRing(pF.ms): "end" === (null === pF || void 0 === pF ? void 0 : pF.kind) && (pF.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(pF.done))
      }
      snowBlink() {
        var FF, jF, pF;
        null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel();
        this.flashAnimation = null !== (jF = null === (pF = this.flash) || void 0 === pF ? void 0 : pF.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== jF ? jF : null
      }
      frame(FF, jF) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: pF,
          hint: HF
        } = this.view;
        if (!this.view.shown || !pF || !jF || !this.arrow || !this.map) return;
        const [oF, vF] = RF(pF, jF[0], jF[2]), WF = Math.min(100, Math.max(0, oF)), tF = Math.min(100, Math.max(0, vF)), KF = Math.min(95, Math.max(5, WF)), zF = Math.min(95, Math.max(5, tF)), CF = Math.round(180 * function(FF) {
          return FF - ZF.c
        }(FF) / Math.PI), qF = `${KF.toFixed(1)}% ${zF.toFixed(1)}% ${CF}`;
        qF !== this.drawnArrow && (this.drawnArrow = qF, this.arrow.style.left = `${KF.toFixed(1)}%`, this.arrow.style.top = `${zF.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${CF}deg)`), this.district.update(pF, WF, tF, DF(pF, jF[0], jF[2]), this.map);
        const gF = "hunting" === (null === HF || void 0 === HF ? void 0 : HF.santaHintState) ? HF : null,
          iF = null !== gF && function(FF, jF) {
            let [pF, , HF] = jF;
            const {
              santaHintCircleX: oF,
              santaHintCircleZ: vF,
              santaHintCircleR: WF
            } = FF;
            return null !== oF && null !== vF && WF > 0 && Math.hypot(pF - oF, HF - vF) <= WF
          }(gF, jF);
        iF !== this.drawnInCircle && (this.drawnInCircle = iF, this.map.toggleAttribute("data-in-circle", iF))
      }
      dispose() {
        var FF;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(aF), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(fF, VF), this.view = dF
      }
      Hq(FF) {
        this.view = FF, document.body.classList.toggle(fF, FF.shown), document.body.classList.toggle(VF, FF.shown && 0 !== FF.naughtyEndsAt), FF.shown && (this.clearFinishEnd(), document.body.classList.add(aF)), sF.l.Hq(xF, FF, !0)
      }
      scheduleEnd(FF) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Hq({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(aF)
          }), 13e3)
        }), FF)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var FF;
        return "hunting" === (null === (FF = this.view.hint) || void 0 === FF ? void 0 : FF.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const FF = this.hintMsLeft();
        this.countdown.run(FF), this.targetGlow.run(FF, this.targetFadeMs()), this.circleFade.run(FF, this.targetFadeMs())
      }
      runRing(FF, jF) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(FF);
        const [pF, HF] = "Wrapping" === FF ? [JF, 0] : [0, JF], oF = [{
          strokeDashoffset: pF
        }, {
          strokeDashoffset: HF
        }], vF = this.ringFill.animate(oF, {
          duration: jF,
          fill: "forwards"
        });
        this.ringAnimation = vF, "Naughty" === FF && (vF.onfinish = () => {
          this.ringAnimation === vF && this.stopRing()
        })
      }
      startWrapRing(FF) {
        this.runRing("Wrapping", FF), this.onWrapStart()
      }
      endWrapRing(FF) {
        const jF = this.ring;
        if (null === jF || void 0 === jF || !jF.classList.contains("Wrapping")) return;
        var pF, HF;
        FF ? null === (pF = this.ringAnimation) || void 0 === pF || pF.finish() : null === (HF = this.ringAnimation) || void 0 === HF || HF.pause();
        jF.classList.toggle("Cancelled", !FF);
        const oF = jF.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: FF ? 1.6 : .8
        }], {
          duration: FF ? 350 : 300,
          easing: FF ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = oF, oF.onfinish = () => {
          this.ringEndAnimation === oF && this.stopRing()
        }
      }
      stopRing() {
        var FF, jF, pF;
        null === (FF = this.ringAnimation) || void 0 === FF || FF.cancel(), null === (jF = this.ringEndAnimation) || void 0 === jF || jF.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (pF = this.ring) || void 0 === pF || pF.classList.remove(...EF)
      }
    }

    function BF(FF, jF) {
      return 0 === FF || jF - FF > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? jF : Math.min(FF, jF)
    }
    var AF = pF(1429);
    const UF = "secretSantaControlsShown",
      eF = (0, vF.memo)((function(FF) {
        let {
          controller: jF
        } = FF;
        const {
          isTouchScreen: pF
        } = (0, zF.p)(["isTouchScreen"]), HF = (0, CF.x)(), {
          t: oF
        } = (0, gF.C)(), WF = (0, lF.j)(xF, jF.getView()).shown, tF = (0, iF.i)(), [sF] = (0, vF.useState)((() => {
          var FF;
          return null !== (FF = qF.j.getItem(UF)) && void 0 !== FF ? FF : 0
        })), [ZF, yF] = (0, vF.useState)(sF >= 2), [JF, RF] = (0, vF.useState)(!1), DF = (0, vF.useRef)(!1), hF = !ZF && JF && WF && (!pF || HF);
        return (0, vF.useEffect)((() => {
          if (!WF || JF || ZF) return;
          const FF = setTimeout((() => {
            RF(!0)
          }), 16500);
          return () => {
            clearTimeout(FF)
          }
        }), [WF, JF, ZF]), (0, vF.useEffect)((() => {
          !hF || tF || DF.current || (DF.current = !0, qF.j.setItem(UF, sF + 1))
        }), [hF, tF, sF]), (0, iF.l)(hF ? "secretSanta" : null, tF, (() => {
          yF(!0)
        })), hF ? (0, AF.jsxs)("div", {
          className: KF()("ControlsTutorialDiv", {
            Covered: tF
          }),
          children: [(0, AF.jsx)(iF.f, {}), (0, AF.jsx)(iF.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, AF.jsx)(iF.c, {
            header: oF("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), HF && (0, AF.jsx)(iF.c, {
            header: oF("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var GF = pF(38984),
      SF = pF(4989),
      wF = pF(36217),
      cF = pF(1239),
      uF = pF(2364),
      rF = pF(2355),
      kF = pF(1550),
      PF = pF(39019);
    const NF = (0, vF.memo)((function(FF) {
      let {
        controller: jF,
        naughtyEndsAt: pF
      } = FF;
      return (0, AF.jsxs)("div", {
        ref: jF.bindRing,
        className: "SecretSantaRing",
        children: [(0, AF.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, AF.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, AF.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: JF,
              strokeDashoffset: JF
            }
          })]
        }), pF > 0 && (0, AF.jsx)(Fj, {
          endsAt: pF
        })]
      })
    }));

    function Fj(FF) {
      let {
        endsAt: jF
      } = FF;
      const {
        t: pF
      } = (0, gF.C)(), HF = (0, PF.h)(jF);
      return HF <= 0 ? null : (0, AF.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, AF.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, AF.jsx)(kF.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", pF("secretSantaHud:naughty")]
        }), (0, AF.jsx)("span", {
          children: pF("secretSantaHud:naughtyWait", {
            seconds: HF
          })
        })]
      })
    }
    const jj = "user-magnifying-glass",
      pj = "tree-christmas",
      Hj = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function oj(FF) {
      return FF && Hj[FF] || "snowflake"
    }
    const vj = "SecretSantaDistrictBanner",
      Wj = {
        animationDuration: "2200ms"
      },
      tj = (0, vF.memo)((function(FF) {
        let {
          controller: jF
        } = FF;
        const {
          t: pF
        } = (0, gF.C)(), HF = (0, lF.j)(hF, jF.district.getBanner());
        return HF ? (0, AF.jsxs)("div", {
          className: KF()(vj, `District-${HF.key}`),
          style: Wj,
          children: [(0, AF.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, AF.jsx)(kF.e, {
              name: oj(HF.key)
            })
          }), pF(`secretSantaHud:district_${HF.key}`)]
        }, HF.seq) : null
      }));
    var Kj = pF(2259),
      zj = pF(1396);
    const Cj = "\x01",
      qj = "\x02";

    function gj(FF) {
      let {
        scarf: jF,
        className: pF
      } = FF;
      const {
        t: HF
      } = (0, gF.C)();
      return (0, AF.jsxs)("span", {
        className: KF()("SecretSantaScarf", `Scarf-${jF}`, pF),
        children: [(0, AF.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), HF(`secretSantaHud:scarfName_${jF}`)]
      })
    }
    const ij = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function lj(FF) {
      let {
        hat: jF,
        className: pF
      } = FF;
      const {
        t: HF
      } = (0, gF.C)();
      return (0, AF.jsxs)("span", {
        className: KF()("SecretSantaHat", `Hat-${jF}`, pF),
        children: [(0, AF.jsx)(kF.e, {
          name: ij[jF]
        }), " ", HF(`secretSantaHud:hatName_${jF}`)]
      })
    }

    function sj(FF) {
      let {
        scarf: jF,
        hat: pF
      } = FF;
      const {
        t: HF
      } = (0, gF.C)();
      return (0, AF.jsx)(AF.Fragment, {
        children: Zj(HF("secretSantaHud:lookName", {
          scarf: Cj,
          hat: qj
        }), (0, AF.jsx)(gj, {
          scarf: jF
        }), (0, AF.jsx)(lj, {
          hat: pF
        }))
      })
    }

    function Zj(FF) {
      for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
      const oF = [];
      return FF.split(Cj).forEach(((FF, jF) => {
        jF > 0 && oF.push(pF[0]), FF.split(qj).forEach(((FF, jF) => {
          jF > 0 && oF.push(pF[1]), oF.push(FF)
        }))
      })), oF.map(((FF, jF) => (0, AF.jsx)(vF.Fragment, {
        children: FF
      }, jF)))
    }
    const yj = {
        circle: {
          icon: jj,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: pj,
          text: "secretSantaHud:targetLit"
        }
      },
      Jj = (0, vF.memo)((function(FF) {
        var jF, pF, HF;
        let {
          controller: oF,
          market: WF,
          hint: tF,
          nextHintAt: zF,
          pulse: CF
        } = FF;
        const {
          t: qF
        } = (0, gF.C)(), iF = (0, Kj.h)("hiddenPlayerNames"), lF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.santaHintState) && void 0 !== jF ? jF : "none", sF = null !== (pF = null === tF || void 0 === tF ? void 0 : tF.santaHintTargetName) && void 0 !== pF ? pF : null, ZF = null !== sF && (0, AF.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, zj.e)(sF, iF)
        }), yF = "hunting" === lF && null !== tF, JF = yF && !0 === tF.santaHintTreeLit, RF = function(FF, jF) {
          const [pF, HF] = (0, vF.useState)(null);
          jF && (null === pF || void 0 === pF ? void 0 : pF.contract) !== FF && HF({
            contract: FF,
            until: performance.now() + 8e3
          });
          const oF = (null === pF || void 0 === pF ? void 0 : pF.contract) === FF ? pF.until : 0,
            WF = (0, PF.h)(oF);
          0 !== oF && 0 === WF && HF({
            contract: FF,
            until: 0
          });
          return jF && WF > 0
        }(null !== (HF = null === tF || void 0 === tF ? void 0 : tF.santaHintContract) && void 0 !== HF ? HF : 0, yF && tF.santaHintCircleR > 0 && !JF);
        let DF, hF = `${lF}-${null!==sF&&void 0!==sF?sF:""}`;
        if (tF && "none" !== lF && ZF)
          if ("lost" === lF) DF = (0, AF.jsxs)(AF.Fragment, {
            children: [(0, AF.jsx)(kF.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", Zj(qF("secretSantaHud:lostLine", {
              name: Cj
            }), ZF)]
          });
          else if (null !== tF.santaHintScarf) {
          var bF, OF;
          hF += `-scarf-${tF.santaHintScarf}-${null!==(bF=tF.santaHintHat)&&void 0!==bF?bF:""}`, DF = Zj(qF("secretSantaHud:lookingFor", {
            name: Cj,
            clue: qj
          }), ZF, (0, AF.jsx)(Dj, {
            scarf: tF.santaHintScarf,
            hat: null !== (OF = tF.santaHintHat) && void 0 !== OF ? OF : null
          }))
        } else {
          const FF = null === WF || void 0 === WF ? void 0 : WF.santaMarketDistricts[tF.santaHintDistrict];
          hF += `-district-${null!==FF&&void 0!==FF?FF:"?"}`, DF = Zj(qF("secretSantaHud:findIn", {
            name: Cj,
            district: qj
          }), ZF, (0, AF.jsxs)("span", {
            className: KF()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== FF && `District-${FF}`),
            children: [(0, AF.jsx)(kF.e, {
              name: oj(FF)
            }), " ", void 0 !== FF ? qF(`secretSantaHud:district_${FF}`) : "?"]
          }))
        } else DF = qF("secretSantaHud:finding");
        const [YF, XF] = (0, vF.useState)({
          key: hF,
          pulse: CF
        });
        YF.key !== hF && XF({
          key: hF,
          pulse: CF
        });
        const QF = YF.key === hF && CF !== YF.pulse;
        return (0, AF.jsxs)("div", {
          className: KF()("SecretSantaTarget", `State-${lF}`),
          children: [DF, "hunting" === lF && (0, AF.jsxs)(AF.Fragment, {
            children: [(0, AF.jsx)(Rj, {
              controller: oF,
              nextHintAt: zF,
              note: JF ? "lit" : RF ? "circle" : null
            }), QF && (0, AF.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, CF)]
          })]
        }, hF)
      }));

    function Rj(FF) {
      let {
        controller: jF,
        nextHintAt: pF,
        note: HF
      } = FF;
      const {
        t: oF
      } = (0, gF.C)(), WF = (0, PF.h)(pF), [tF, KF] = (0, vF.useState)(null), [zF, CF] = (0, vF.useState)(null);
      (0, vF.useLayoutEffect)((() => {
        if (!tF) return;
        const FF = () => {
          const FF = tF.offsetWidth,
            jF = tF.offsetHeight;
          CF((pF => pF && pF.width === FF && pF.height === jF ? pF : {
            width: FF,
            height: jF
          }))
        };
        FF();
        const jF = new ResizeObserver(FF);
        return jF.observe(tF), () => {
          jF.disconnect()
        }
      }), [tF]);
      return (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsx)("div", {
          ref: KF,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: zF && zF.width > 8 && zF.height > 8 && (0, AF.jsx)("svg", {
            viewBox: `0 0 ${zF.width} ${zF.height}`,
            children: (0, AF.jsx)("path", {
              ref: jF.bindCountdown,
              d: `M${zF.width/2} 2H${zF.width-2}V${zF.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === HF ? (0, AF.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, AF.jsx)(kF.e, {
            name: "arrows-rotate"
          }), " ", oF("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, WF)
          })]
        }) : (0, AF.jsx)(hj, {
          kind: HF
        }, HF)]
      })
    }

    function Dj(FF) {
      let {
        scarf: jF,
        hat: pF
      } = FF;
      return (0, AF.jsxs)(AF.Fragment, {
        children: [(0, AF.jsx)(gj, {
          scarf: jF,
          className: "SecretSantaClueChip"
        }), null !== pF && (0, AF.jsxs)(AF.Fragment, {
          children: [(0, AF.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, AF.jsx)(lj, {
            hat: pF,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function hj(FF) {
      let {
        kind: jF
      } = FF;
      const {
        t: pF
      } = (0, gF.C)(), {
        icon: HF,
        text: oF
      } = yj[jF];
      return (0, AF.jsxs)("div", {
        className: KF()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${jF}`),
        children: [(0, AF.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, AF.jsx)(kF.e, {
            name: HF
          })
        }), " ", pF(oF)]
      })
    }
    const bj = "SecretSantaTip",
      Oj = (0, vF.memo)((function(FF) {
        let {
          controller: jF
        } = FF;
        const {
          t: pF
        } = (0, gF.C)(), HF = (0, lF.j)(mF, jF.tips.getShown());
        return HF ? (0, AF.jsxs)("div", {
          className: bj,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, AF.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, AF.jsx)(kF.e, {
              name: YF[HF.tip]
            })
          }), (0, AF.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, AF.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, AF.jsx)(kF.e, {
                name: "lightbulb"
              }), " ", pF("secretSantaHud:tipTitle")]
            }), (0, AF.jsx)("span", {
              className: "SecretSantaTipLine",
              children: pF(`secretSantaHud:tip_${HF.tip}`)
            })]
          })]
        }, HF.id) : null
      }));

    function Yj(FF) {
      let {
        litAt: jF,
        hunters: pF
      } = FF;
      const {
        t: HF
      } = (0, gF.C)(), oF = (0, PF.h)(jF);
      return (0, AF.jsxs)("span", {
        className: KF()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: oF <= 0
        }),
        children: [(0, AF.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, AF.jsx)(kF.e, {
            name: pj
          })
        }), " ", oF > 0 ? HF("secretSantaHud:treeLightsOn", {
          seconds: oF
        }) : HF(pF > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Xj(FF) {
      let {
        on: jF
      } = FF;
      return (0, AF.jsx)("span", {
        className: KF()("SecretSantaTreeLightString", {
          On: jF
        }),
        "aria-hidden": "true"
      })
    }
    const Qj = (0, vF.memo)((function(FF) {
      var jF, pF;
      let {
        controller: HF,
        market: vF,
        hint: WF,
        pulse: tF,
        treeLightsOn: zF
      } = FF;
      const {
        t: CF
      } = (0, gF.C)(), qF = null !== (jF = null === WF || void 0 === WF ? void 0 : WF.santaHintState) && void 0 !== jF ? jF : "none", iF = "hunting" === qF && WF ? WF.santaHintDistrict : -1, lF = null !== (pF = null === vF || void 0 === vF ? void 0 : vF.santaMarketDistricts) && void 0 !== pF ? pF : oF, sF = "hunting" === qF && vF && WF ? function(FF, jF) {
        const {
          santaHintCircleX: pF,
          santaHintCircleZ: HF,
          santaHintCircleR: oF,
          santaHintContract: vF
        } = jF;
        if (null === pF || null === HF || oF <= 0) return null;
        const [WF, tF] = RF(FF, pF, HF), KF = 200 * oF / FF.santaMarketSize, zF = mj(WF), CF = Math.sqrt(Math.max(0, (KF / 2) ** 2 - (zF - WF) ** 2)), qF = mj(tF - CF >= 9 ? tF - CF : tF + CF);
        return {
          left: WF,
          top: tF,
          size: KF,
          contract: vF,
          badgeLeft: zF,
          badgeTop: qF
        }
      }(vF, WF) : null;
      return (0, AF.jsxs)("div", {
        ref: HF.bindMap,
        className: KF()("SecretSantaMinimap", `State-${qF}`, {
          WithCircle: null !== sF
        }),
        children: [(0, AF.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, AF.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: lF.map(((FF, jF) => (0, AF.jsxs)("div", {
            className: KF()("SecretSantaDistrict", `District-${FF}`, {
              Target: jF === iF
            }),
            "data-district": jF,
            children: [(0, AF.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, AF.jsx)(kF.e, {
                name: oj(FF)
              })
            }), (0, AF.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: CF(`secretSantaHud:district_${FF}`)
            }), "greatTree" === FF && (0, AF.jsx)(Xj, {
              on: zF
            })]
          }, FF)))
        }), iF >= 0 && (0, AF.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: iF % 3 * (100 / 3) + "%",
            top: Math.floor(iF / 3) * (100 / 3) + "%"
          },
          children: [(0, AF.jsx)("div", {
            ref: HF.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, AF.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, tF)]
        }), sF && (0, AF.jsxs)("div", {
          ref: HF.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, AF.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${sF.left}%`,
              top: `${sF.top}%`,
              width: `${sF.size}%`,
              height: `${sF.size}%`
            }
          }, sF.contract), (0, AF.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${sF.badgeLeft}%`,
              top: `${sF.badgeTop}%`
            },
            children: (0, AF.jsx)(kF.e, {
              name: jj
            })
          }, `badge-${sF.contract}`)]
        }), (0, AF.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, AF.jsx)("div", {
            ref: HF.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, AF.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, AF.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, AF.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, AF.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === qF && (0, AF.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, AF.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, AF.jsx)(kF.e, {
              name: "snowflake"
            })
          }), (0, AF.jsx)("span", {
            className: "SmallTextBold",
            children: CF("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function mj(FF) {
      return Math.min(91, Math.max(9, FF))
    }

    function Ij(FF) {
      let {
        bells: jF
      } = FF;
      return (0, AF.jsx)("div", {
        className: KF()("SecretSantaFrost", `Bells-${jF}`),
        "aria-hidden": "true",
        children: (0, AF.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Mj(FF) {
      let {
        bells: jF
      } = FF;
      const {
        t: pF
      } = (0, gF.C)();
      return (0, AF.jsxs)("span", {
        className: KF()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${jF}`),
        children: [(0, AF.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, AF.jsx)(kF.e, {
            name: "bell"
          })
        }), " ", pF(2 === jF ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function Tj(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, lF.j)(xF, jF.getView());
      return (0, AF.jsxs)(AF.Fragment, {
        children: [pF.shown && (0, AF.jsx)(Ij, {
          bells: pF.bells
        }), (0, AF.jsx)("div", {
          ref: jF.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, AF.jsx)(NF, {
          controller: jF,
          naughtyEndsAt: pF.naughtyEndsAt
        }), pF.shown && (0, AF.jsxs)(AF.Fragment, {
          children: [(0, AF.jsx)(Ej, {
            controller: jF,
            status: pF.status,
            endsAt: pF.endsAt,
            bells: pF.bells,
            treeLitAt: pF.treeLitAt
          }), (0, AF.jsx)(Lj, {
            controller: jF,
            market: pF.market,
            hint: pF.hint,
            pulse: pF.pulse,
            treeLightsOn: 0 !== pF.treeLitAt
          }), (0, AF.jsx)(GF.h, {
            children: (0, AF.jsx)(Jj, {
              controller: jF,
              market: pF.market,
              hint: pF.hint,
              nextHintAt: pF.nextHintAt,
              pulse: pF.pulse
            })
          })]
        })]
      })
    }

    function Lj(FF) {
      let {
        controller: jF,
        market: pF,
        hint: HF,
        pulse: oF,
        treeLightsOn: WF
      } = FF;
      const [tF, KF] = (0, vF.useState)(null);
      return (0, SF.n)(tF, xj), (0, uF.h)(uF.d, tF), (0, AF.jsx)("div", {
        ref: KF,
        className: "SecretSantaMapPanel",
        children: (0, AF.jsx)(Qj, {
          controller: jF,
          market: pF,
          hint: HF,
          pulse: oF,
          treeLightsOn: WF
        })
      })
    }

    function xj(FF) {
      const jF = () => {
        const jF = FF.getBoundingClientRect();
        let pF = 0;
        for (const FF of Vj()) FF.left < jF.right && FF.right > jF.left && (pF = Math.max(pF, FF.bottom));
        const HF = (0, SF.h)(jF.left, jF.right, pF);
        fj(FF, "--ss-map-top", pF + 6), fj(FF, "--ss-map-bottom", null === HF ? null : (0, SF.e)(FF) - HF + 6)
      };
      jF();
      const pF = aj(jF);
      return {
        layout: jF,
        clear: () => {
          pF(), FF.style.removeProperty("--ss-map-top"), FF.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function fj(FF, jF, pF) {
      const HF = null === pF ? "" : `${Math.ceil(pF)}px`;
      FF.style.getPropertyValue(jF) !== HF && FF.style.setProperty(jF, HF)
    }

    function aj(FF) {
      const jF = document.querySelector(`.${wF.i}`),
        pF = new ResizeObserver(FF);
      for (const vF of [document.querySelector(`.${wF.f}`), jF]) vF && pF.observe(vF);
      const HF = new MutationObserver(FF),
        oF = null === jF || void 0 === jF ? void 0 : jF.querySelector(".TopRightElementsRight");
      return oF && HF.observe(oF, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        pF.disconnect(), HF.disconnect()
      }
    }

    function Vj() {
      const FF = `.${wF.i}`,
        jF = document.querySelectorAll(`.${wF.f}, ${FF} .TopRightIcon:not(.TopRightTray *), ${FF} .CondensedSocialBarInner`);
      return Array.from(jF, (FF => FF.getBoundingClientRect())).filter((FF => FF.width > 0 && FF.height > 0))
    }
    const Ej = (0, vF.memo)((function(FF) {
      let {
        controller: jF,
        status: pF,
        endsAt: HF,
        bells: oF,
        treeLitAt: WF
      } = FF;
      const {
        t: tF
      } = (0, gF.C)(), [KF, zF] = (0, vF.useState)(null), [CF, qF] = (0, vF.useState)(null);
      return function(FF) {
        (0, vF.useLayoutEffect)((() => {
          if (!FF) return;
          const jF = document.documentElement;
          let pF = 0,
            HF = window.innerWidth,
            oF = "";
          const vF = () => {
              FF.style.removeProperty("top");
              const HF = Vj(),
                vF = Array.from(FF.children).filter((FF => FF instanceof HTMLElement && !FF.classList.contains(vj) && !FF.classList.contains(bj))),
                WF = FF.getBoundingClientRect(),
                tF = vF.map((FF => {
                  const jF = WF.left + FF.offsetLeft,
                    pF = WF.top + FF.offsetTop;
                  return {
                    left: jF,
                    right: jF + FF.offsetWidth,
                    top: pF,
                    bottom: pF + FF.offsetHeight
                  }
                }));
              let KF = 0;
              for (let FF = 0; FF < HF.length; FF++) {
                let FF = KF;
                for (const jF of tF)
                  for (const pF of HF) {
                    jF.left < pF.right + wF.d && jF.right > pF.left - wF.d && jF.top + KF < pF.bottom + 4 && jF.bottom + KF > pF.top && (FF = Math.max(FF, Math.ceil(pF.bottom + 4 - jF.top)))
                  }
                if (FF === KF) break;
                KF = FF
              }
              KF > 0 && (FF.style.top = `${FF.getBoundingClientRect().top+KF}px`), FF.style.top !== oF && (oF = FF.style.top, rF.c.changed());
              const zF = Math.max(0, ...tF.map((FF => FF.bottom - WF.top)));
              (0, cF.d)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (pF = Math.max(pF, Math.ceil(FF.getBoundingClientRect().top + zF)), jF.style.setProperty("--ss-top-bar-bottom", `${pF}px`))
            },
            WF = () => {
              window.innerWidth !== HF && (HF = window.innerWidth, pF = 0), vF()
            };
          vF();
          const tF = new ResizeObserver(vF);
          tF.observe(FF);
          const KF = aj(vF),
            zF = new MutationObserver((FF => {
              FF.some((FF => {
                const jF = FF.target instanceof Element ? FF.target : FF.target.parentElement;
                return !(null !== jF && void 0 !== jF && jF.closest(".SecretSantaClock"))
              })) && vF()
            }));
          zF.observe(FF, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const CF = new MutationObserver((FF => {
              FF.some((FF => FF.target instanceof Element && FF.target.classList.contains("Chat"))) && vF()
            })),
            qF = document.querySelector(".TopLeftElements");
          return qF && CF.observe(qF, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", WF), () => {
            tF.disconnect(), KF(), zF.disconnect(), CF.disconnect(), window.removeEventListener("resize", WF), jF.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [FF])
      }(KF), (0, rF.g)(CF), (0, AF.jsxs)("div", {
        ref: zF,
        className: "SecretSantaTop",
        children: [(0, AF.jsxs)("div", {
          ref: qF,
          className: "SecretSantaTopBar",
          children: [(0, AF.jsx)(dj, {
            endsAt: HF
          }), pF && (0, AF.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, AF.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, AF.jsx)(kF.e, {
                name: "star"
              }), " ", pF.santaStatusPoints]
            }, pF.santaStatusPoints), (0, AF.jsx)("span", {
              className: "SecretSantaRank",
              children: tF("secretSantaHud:rank", {
                rank: pF.santaStatusRank,
                players: pF.santaStatusPlayers
              })
            })]
          })]
        }), pF && (0, AF.jsx)(nj, {
          status: pF,
          bells: oF,
          treeLitAt: WF
        }), (0, AF.jsx)(tj, {
          controller: jF
        }), (0, AF.jsx)(Oj, {
          controller: jF
        })]
      })
    }));

    function dj(FF) {
      let {
        endsAt: jF
      } = FF;
      const pF = (0, PF.h)(jF);
      return 0 === jF ? (0, AF.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, AF.jsxs)("span", {
        className: KF()("SecretSantaClock", {
          Urgent: pF <= 30
        }),
        children: [(0, AF.jsx)(kF.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, PF.c)(pF)]
      })
    }
    const nj = (0, vF.memo)((function(FF) {
      let {
        status: jF,
        bells: pF,
        treeLitAt: HF
      } = FF;
      const {
        t: oF
      } = (0, gF.C)(), [WF, tF] = (0, vF.useState)(null);
      (0, rF.g)(WF);
      const KF = Math.min(2, Math.max(0, jF.santaStatusHunters)),
        zF = jF.santaStatusScarf,
        CF = (0, AF.jsx)(sj, {
          scarf: zF,
          hat: jF.santaStatusHat
        });
      let qF = (0, AF.jsx)("span", {
        children: Zj(oF("secretSantaHud:youWearLook", {
          look: Cj
        }), CF)
      });
      if (jF.santaStatusKnown) {
        const FF = jF.santaStatusHatKnown ? Zj(oF("secretSantaHud:spottedLook", {
          look: Cj
        }), CF) : Zj(oF("secretSantaHud:spottedScarf", {
          scarf: Cj
        }), (0, AF.jsx)(gj, {
          scarf: zF
        }));
        qF = (0, AF.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, AF.jsx)(kF.e, {
            name: "eye"
          }), " ", FF]
        })
      }
      let iF = null;
      return 0 !== HF ? iF = (0, AF.jsx)(Yj, {
        litAt: HF,
        hunters: KF
      }) : 0 !== pF ? iF = (0, AF.jsx)(Mj, {
        bells: pF
      }) : KF > 0 && (iF = (0, AF.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, AF.jsx)(kF.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", oF(1 === KF ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, AF.jsxs)("div", {
        ref: tF,
        className: "SecretSantaYouTab",
        children: [iF, qF]
      }, KF)
    }));
    var Bj = pF(3120);
    const Aj = [226, 36, 52],
      Uj = [246, 250, 255],
      ej = [168, 214, 255],
      Gj = [24, 24, 28],
      Sj = [44, 44, 50],
      wj = [112, 112, 122],
      cj = [255, 112, 36];

    function uj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [FF[0], FF[1], FF[2], pF],
        maxColor: [jF[0], jF[1], jF[2], pF]
      }, {
        timeFraction: 1,
        minColor: [FF[0], FF[1], FF[2], 0],
        maxColor: [jF[0], jF[1], jF[2], 0]
      }]
    }

    function rj(FF, jF, pF) {
      let [HF, oF, vF] = FF;
      return {
        pos1: [HF - jF, oF, vF - jF],
        pos2: [HF + jF, oF + pF, vF + jF]
      }
    }

    function kj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const pF = .45 * jF;
      return [{
        texture: "square_particle",
        ...rj(FF, pF, 1.4 * jF),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * jF,
        maxSize: .34 * jF,
        manualEmitCount: Math.round(26 * jF),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: uj(Sj, wj, .95),
        hideDist: 48,
        blendMode: Bj.g.Standard
      }, {
        texture: "square_particle",
        ...rj(FF, .6 * pF, 1.2 * jF),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * jF),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Gj[0], Gj[1], Gj[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [Gj[0], Gj[1], Gj[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: Bj.g.Standard
      }, {
        texture: "glint",
        ...rj(FF, .7 * pF, 1.2 * jF),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * jF),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: uj(cj, Aj),
        hideDist: 48,
        blendMode: Bj.g.Add
      }]
    }

    function Pj(FF, jF) {
      return {
        texture: "glint",
        ...rj(FF, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: jF,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: uj(Uj, ej),
        hideDist: 16,
        blendMode: Bj.g.Add
      }
    }
    var Nj = pF(84);
    const Fp = "harp_pling",
      jp = "cloth1",
      pp = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Hp = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      op = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      vp = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      Wp = "keysJingle",
      tp = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function Kp(FF, jF) {
      return 1 === jF ? FF : {
        ...FF,
        manualEmitCount: Math.max(1, Math.round(FF.manualEmitCount * jF))
      }
    }
    class zp {
      constructor(FF, jF) {
        this.api = FF, this.localPlayerId = jF, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, Nj.isMobile)() ? .6 : 1, FF.preloadSounds([Fp, Wp, jp])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(FF) {
        const jF = this.hint;
        this.hint = FF, "none" !== FF.santaHintState && (jF && jF.santaHintContract === FF.santaHintContract ? null === jF.santaHintScarf && null !== FF.santaHintScarf ? this.play(Hp) : null === jF.santaHintHat && null !== FF.santaHintHat && this.play(op) : this.play(pp))
      }
      receiveStatus(FF) {
        (FF.santaStatusKnown && !this.spotted || FF.santaStatusHatKnown && !this.hatSpotted) && this.play(vp), this.spotted = FF.santaStatusKnown, this.hatSpotted = FF.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, jp, .5, 1.2)
      }
      setBells(FF) {
        const jF = tp[FF];
        this.layers.forEach(((FF, pF) => {
          var HF;
          const [oF, vF] = null !== (HF = jF[pF]) && void 0 !== HF ? HF : [0, FF.rate];
          var WF;
          (0 === oF && FF.target > 0 && FF.sound && this.stopLater(FF), FF.target = oF, oF > 0 && vF !== FF.rate) && (FF.rate = vF, null === (WF = FF.sound) || void 0 === WF || WF.rate(vF))
        }))
      }
      receiveFx(FF) {
        let {
          santaFxKind: jF,
          santaFxAt: pF
        } = FF;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === jF) pF && this.burst(kj(pF));
          else if ("toTunnel" === jF) this.later(300, (() => {
          const [FF, jF, pF] = this.ahead();
          this.burst([Pj([FF, jF - 1, pF], 36)])
        }));
        else {
          const [FF, jF, pF] = this.ahead();
          this.burst(kj([FF, jF - .6, pF], .8))
        }
      }
      frame(FF) {
        const {
          cameraPosition: jF,
          cameraDirection: pF
        } = FF;
        this.camera[0] = jF[0], this.camera[1] = jF[1], this.camera[2] = jF[2], this.look[0] = pF[0], this.look[1] = pF[1], this.look[2] = pF[2];
        const HF = performance.now(),
          oF = Math.min(.1, (HF - (this.lastFrameAt || HF)) / 1e3);
        this.lastFrameAt = HF;
        for (const WF of this.layers) {
          if (0 === WF.volume && 0 === WF.target && !WF.sound) continue;
          WF.target > 0 && !WF.sound && (WF.sound = this.api.playSound(this.localPlayerId, Wp, 0, WF.rate, void 0, !0));
          const FF = (WF.target > WF.volume ? 3 : 1.2) * oF;
          var vF;
          if (WF.volume = WF.target > WF.volume ? Math.min(WF.target, WF.volume + FF) : Math.max(WF.target, WF.volume - FF), WF.volume <= 0 && 0 === WF.target) this.silence(WF);
          else null === (vF = WF.sound) || void 0 === vF || vF.setRelativeVolume(WF.volume)
        }
      }
      dispose() {
        for (const FF of this.timers) window.clearTimeout(FF);
        this.timers.clear();
        for (const FF of this.layers) FF.target = 0, this.silence(FF)
      }
      silence(FF) {
        var jF;
        null === (jF = FF.sound) || void 0 === jF || jF.stop(), FF.sound = null, FF.volume = 0
      }
      stopLater(FF) {
        const jF = FF.sound,
          pF = window.setTimeout((() => {
            this.timers.delete(pF), FF.sound === jF && 0 === FF.target && this.silence(FF)
          }), FF.volume / 1.2 * 1e3 + 150);
        this.timers.add(pF)
      }
      ahead() {
        const [FF, jF, pF] = this.camera, [HF, oF, vF] = this.look;
        return [FF + 1.8 * HF, jF + 1.8 * oF - .35, pF + 1.8 * vF]
      }
      later(FF, jF) {
        const pF = window.setTimeout((() => {
          this.timers.delete(pF), jF()
        }), FF);
        this.timers.add(pF)
      }
      play(FF) {
        for (const [jF, pF, HF] of FF) 0 === jF ? this.api.playSound(this.localPlayerId, Fp, pF, HF) : this.later(jF, (() => {
          this.api.playSound(this.localPlayerId, Fp, pF, HF)
        }))
      }
      burst(FF) {
        for (const jF of FF) this.api.playParticleEffect(Kp(jF, this.particleShare))
      }
    }
    class Cp {
      constructor(FF) {
        this.api = FF, this.wait = null
      }
      Qq(FF) {
        const jF = performance.now();
        this.wait = {
          min: FF.santaFlyoverMin,
          max: FF.santaFlyoverMax,
          start: FF.santaFlyoverStart,
          until: jF + FF.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: jF
        }
      }
      frame(FF) {
        const jF = this.wait;
        if (!jF) return;
        const pF = performance.now(),
          HF = pF - jF.lastFrameAt;
        jF.lastFrameAt = pF, pF > jF.until ? this.wait = null : null !== jF.loadedAt ? (jF.settledFrames = HF <= 60 ? jF.settledFrames + 1 : 0, jF.settledFrames >= 6 && pF - jF.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : FF && this.isLoaded(jF, FF) && (jF.loadedAt = pF)
      }
      isLoaded(FF, jF) {
        let {
          min: pF,
          max: oF,
          start: vF
        } = FF;
        if (jF[0] < pF[0] || jF[0] > oF[0] || jF[2] < pF[2] || jF[2] > oF[2]) return !1;
        const WF = HF.i.Jq,
          tF = FF => FF.map((FF => Math.floor(FF / WF))),
          KF = [tF(jF), tF(vF)],
          [zF, CF] = [tF(pF), tF(oF)];
        for (let HF = zF[0]; HF <= CF[0]; HF++)
          for (let FF = zF[1]; FF <= CF[1]; FF++)
            for (let jF = zF[2]; jF <= CF[2]; jF++) {
              if (KF.some((pF => {
                  let [oF, vF, WF] = pF;
                  return (HF - oF) ** 2 + (FF - vF) ** 2 + (jF - WF) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(HF * WF, FF * WF, jF * WF)) return !1
            }
        return !0
      }
    }
    var qp = pF(41297),
      gp = pF(1446),
      ip = pF(40921);
    class lp {
      constructor(FF) {
        this.api = FF, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.qq()
        }), 5e3), this.pacer = new ip.e({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.qq()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.qq())
        })), this.qq()
      }
      resend() {
        this.sent = null, this.qq()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      qq() {
        var FF, jF, pF;
        const HF = (0, gp.U)().gameRender(),
          oF = null !== (FF = null === (jF = null !== (pF = null === HF || void 0 === HF ? void 0 : HF.backing) && void 0 !== pF ? pF : null === HF || void 0 === HF ? void 0 : HF.canvas) || void 0 === jF ? void 0 : jF.width) && void 0 !== FF ? FF : 0;
        if (oF <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const vF = window.innerWidth / window.innerHeight,
          WF = (0, qp.b)(oF),
          tF = this.sent;
        tF && Math.abs(vF / tF.aspect - 1) < .02 && Math.abs(WF / tF.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: vF,
          tagScale: WF
        }, this.api.sendCommand(`santaView ${Math.round(1e3*vF)} ${Math.round(1e3*WF)}`)) : this.heldBack = !0)
      }
    }
    var sp = pF(41568);
    const Zp = [20, 9, 20],
      yp = [8, 12],
      Jp = .3,
      Rp = [.05, .13],
      Dp = {
        kind: "smokePuff"
      },
      hp = [245, 250, 255],
      bp = {
        Nq: 900,
        perS: 80
      },
      Op = {
        Nq: 360,
        perS: 34
      };
    class Yp {
      constructor(FF) {
        this.api = FF, this.tier = (0, Nj.isMobile)() ? Op : bp, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(FF) {
        const jF = performance.now(),
          pF = 0 === this.lastMs ? 0 : Math.min(jF - this.lastMs, 250) / 1e3;
        if (this.lastMs = jF, !this.api.particlesEnabled()) return void this.dispose();
        const HF = Math.hypot(FF[0] - this.last[0], FF[1] - this.last[1], FF[2] - this.last[2]) > 20;
        if (this.last[0] = FF[0], this.last[1] = FF[1], this.last[2] = FF[2], HF && this.dispose(), (HF || jF >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = jF + 250, this.roofed = this.hasRoof(FF)), this.roofed) return void(this.budget = 0);
        const oF = this.at;
        let vF;
        oF[0] = FF[0], oF[1] = FF[1] + 7, oF[2] = FF[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * pF, this.tier.perS / 4), vF = Math.floor(this.budget), this.budget -= vF) : (this.system = this.api.createParticles(this.opts(), {
          pos: oF,
          half: Zp
        }), vF = Math.floor(this.tier.Nq / 2)), vF > 0 && (this.system.moveTo(oF, Zp), this.system.emit(vF))
      }
      dispose() {
        var FF;
        null === (FF = this.system) || void 0 === FF || FF.dispose(), this.system = null
      }
      hasRoof(FF) {
        let [jF, pF, HF] = FF;
        const oF = Math.floor(jF),
          vF = Math.floor(HF);
        let WF = 0;
        for (let tF = Math.floor(pF) + 1; tF <= Math.floor(pF) + 16; tF++)
          if (WF = this.api.isSolidToPlayerBlockId(this.api.getBlockId(oF, tF, vF)) ? WF + 1 : 0, WF >= 4) return !0;
        return !1
      }
      opts() {
        const [FF, jF, pF] = hp;
        return {
          texture: Dp,
          Nq: this.tier.Nq,
          minLifeTime: yp[0] / sp.c,
          maxLifeTime: yp[1] / sp.c,
          minEmitPower: 1.1 * sp.c * .8,
          maxEmitPower: 1.1 * sp.c * 1.2,
          minSize: Rp[0],
          maxSize: Rp[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Jp, -1, Jp],
          colorGradients: [{
            timeFraction: 0,
            minColor: [FF, jF, pF, 0]
          }, {
            timeFraction: .12,
            minColor: [FF, jF, pF, .9]
          }, {
            timeFraction: .85,
            minColor: [FF, jF, pF, .9]
          }, {
            timeFraction: 1,
            minColor: [FF, jF, pF, 0]
          }],
          blendMode: Bj.g.Standard
        }
      }
    }
    var Xp = pF(38953);
    const Qp = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch"
      }],
      mp = (0, vF.memo)((function() {
        const {
          t: FF
        } = (0, gF.C)();
        return (0, AF.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [Qp.map((jF => {
            let {
              icon: pF,
              title: HF,
              line: oF
            } = jF;
            return (0, AF.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, AF.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, AF.jsx)(kF.e, {
                  name: pF
                })
              }), (0, AF.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, AF.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: FF(HF)
                }), (0, AF.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: FF(oF)
                })]
              })]
            }, HF)
          })), (0, AF.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, AF.jsx)(kF.e, {
              name: "coins",
              fixedWidth: !0
            }), (0, AF.jsx)("span", {
              children: FF("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Ip = "secretSantaIntroShown";
    class Mp {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = FF => {
          this.element = FF, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(FF) {
        this.armedUntil = performance.now() + FF + 3e3
      }
      close() {
        const FF = performance.now();
        this.closable(FF) && this.fadeOut(FF, 1)
      }
      frame(FF) {
        const jF = performance.now(),
          pF = this.snowAlpha(jF);
        if ("off" === this.stage) {
          if (!(pF >= 1 && (!FF || jF < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", jF)
        }
        const HF = Math.min(1, (jF - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (pF >= 1) return void this.draw(HF);
          if (!(jF < this.armedUntil)) return pF > 0 ? void this.draw(HF * pF) : (this.setStage("off", jF), void this.draw(0));
          this.armedUntil = 0, this.startIntro(jF, HF)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(jF)), this.snowCleared ||= pF <= 0, !(jF >= this.introUntil || this.snowCleared && pF > 0)) return void this.draw(HF);
          this.fadeOut(jF, this.drawn)
        }
        const oF = this.outFrom * (1 - (jF - this.stageAt) / 200);
        oF <= 0 && this.setStage("off", jF), this.draw(Math.max(0, oF))
      }
      closable(FF) {
        return "intro" === this.stage && FF - this.stageAt >= 1e3
      }
      setStage(FF, jF) {
        this.stage = FF, this.stageAt = jF, this.drawClosable(!1)
      }
      startIntro(FF, jF) {
        const pF = this.introCount();
        qF.j.setItem(Ip, pF + 1), this.introUntil = FF + (pF < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", FF), this.stageAt = FF - 300 * jF
      }
      fadeOut(FF, jF) {
        this.outFrom = Math.max(0, jF), this.setStage("out", FF)
      }
      introCount() {
        var FF;
        return null !== (FF = qF.j.getItem(Ip)) && void 0 !== FF ? FF : 0
      }
      snowAlpha(FF) {
        var jF, pF, HF, oF;
        (null === (jF = this.fade) || void 0 === jF || !jF.isConnected) && FF - this.fadeLookedAt >= 250 && (this.fadeLookedAt = FF, this.fade = document.querySelector(`[${Xp.c}]`));
        const vF = null === (pF = this.fade) || void 0 === pF ? void 0 : pF.style;
        if (!vF || "none" === vF.display) return 0;
        const WF = null !== (HF = null === (oF = vF.backgroundColor.match(/\d+/g)) || void 0 === oF ? void 0 : oF.slice(0, 3).map(Number)) && void 0 !== HF ? HF : [];
        return 3 === WF.length && WF.every((FF => FF >= 200)) && Number(vF.opacity) || 0
      }
      draw(FF) {
        const jF = Math.round(100 * FF) / 100;
        this.element && jF !== this.drawn && (this.drawn = jF, this.element.style.opacity = String(jF), this.element.style.display = jF > 0 ? "flex" : "none")
      }
      drawClosable(FF) {
        this.element && FF !== this.drawnClosable && (this.drawnClosable = FF, this.element.classList.toggle("Closable", FF))
      }
    }
    const Tp = (0, vF.memo)((function(FF) {
        let {
          controller: jF
        } = FF;
        const {
          t: pF
        } = (0, gF.C)(), {
          isTouchScreen: HF
        } = (0, zF.p)(["isTouchScreen"]), oF = (0, CF.x)();
        return (0, vF.useEffect)((() => {
          const FF = () => {
            jF.close()
          };
          return window.addEventListener("pointerdown", FF, !0), () => {
            window.removeEventListener("pointerdown", FF, !0)
          }
        }), [jF]), (0, AF.jsx)("div", {
          ref: jF.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, AF.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, AF.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, AF.jsx)(kF.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), pF("secretSantaHud:titleName")]
            }), (0, AF.jsx)(mp, {}), !oF && (0, AF.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, AF.jsx)(kF.e, {
                name: HF ? "hand-back-point-up" : "computer-mouse"
              }), pF(HF ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Lp = "SecretSantaMode",
      xp = HF.i.Jy * HF.i.playerEyeToHeightRatio;

    function fp(FF) {
      document.body.classList.toggle("SecretSantaPodium", FF)
    }
    const ap = function(FF, jF, pF, HF) {
      let {
        localPlayerId: oF
      } = HF;
      const tF = new nF((() => {
          var FF;
          null === (FF = sF) || void 0 === FF || FF.wrapStarted()
        })),
        KF = new Mp,
        zF = [0, 0, 0];
      let CF = null;
      const qF = [0, 0, 0],
        gF = [0, 0, 0];
      let iF = null,
        lF = null,
        sF = null,
        ZF = null,
        yF = null,
        JF = null,
        RF = null;
      const DF = FF => {
          iF && null !== FF && FF !== oF && !RF && (RF = {
            target: FF,
            at: performance.now(),
            first: null
          })
        },
        hF = (FF, jF) => {
          RF = null, tF.pressGift(FF.at, jF) && (CF = FF.target)
        },
        bF = (FF, jF) => {
          if (null === CF) return;
          if (!FF.readDrawnPosition(CF, qF)) return void(CF = null);
          gF[0] = jF[0], gF[1] = jF[1] + xp, gF[2] = jF[2];
          const pF = Math.hypot(qF[0] - jF[0], qF[1] - jF[1], qF[2] - jF[2]);
          tF.aimAtWrap(function(FF, jF, pF) {
            const HF = pF[0] - FF[0],
              oF = pF[2] - FF[2],
              vF = Math.hypot(jF[0], jF[2]);
            let WF = FF[1];
            const tF = vF > 0 ? (HF * jF[0] + oF * jF[2]) / vF : 0;
            tF > 0 && (WF += jF[1] / vF * tF), WF = Math.max(pF[1], Math.min(pF[1] + 1.8, WF));
            const KF = [HF, WF - FF[1], oF],
              zF = Math.hypot(KF[0], KF[1], KF[2]),
              CF = Math.hypot(jF[0], jF[1], jF[2]);
            if (0 === zF || 0 === CF) return 0;
            const qF = (KF[0] * jF[0] + KF[1] * jF[1] + KF[2] * jF[2]) / (zF * CF);
            return 180 * Math.acos(Math.max(-1, Math.min(1, qF))) / Math.PI
          }(gF, FF.getActionRay().direction, qF), pF) || (CF = null)
        },
        OF = (FF, jF, pF) => {
          const HF = [0, 0, 0];
          pF && FF.readDrawnPosition(jF.target, HF) ? jF.first ? hF(jF, function(FF, jF, pF, HF) {
            const oF = pF[0] - FF[0],
              vF = pF[1] - FF[1],
              WF = pF[2] - FF[2],
              tF = Math.hypot(oF, vF, WF);
            return 0 === tF || HF <= 0 ? {
              distance: tF,
              awaySpeed: 0
            } : {
              distance: tF,
              awaySpeed: (oF * (pF[0] - jF[0]) + vF * (pF[1] - jF[1]) + WF * (pF[2] - jF[2])) / tF / HF
            }
          }(pF, jF.first.pos, HF, (performance.now() - jF.first.at) / 1e3)) : jF.first = {
            pos: HF,
            at: performance.now()
          } : hF(jF, null)
        };
      return {
        onCreate: FF => {
          iF = FF, document.body.classList.add(Lp), sF = new zp(FF, oF), ZF = new Yp(FF), yF = new Cp(FF), JF = new lp(FF), lF = (0, WF.P)((0, vF.createElement)(vF.Fragment, null, (0, vF.createElement)(Tj, {
            controller: tF
          }), (0, vF.createElement)(eF, {
            controller: tF
          }), (0, vF.createElement)(Tp, {
            controller: KF
          })))
        },
        onClose: () => {
          var FF, jF, pF, HF;
          document.body.classList.remove(Lp), fp(!1), null === (FF = lF) || void 0 === FF || FF(), lF = null, tF.dispose(), null === (jF = sF) || void 0 === jF || jF.dispose(), sF = null, null === (pF = ZF) || void 0 === pF || pF.dispose(), ZF = null, yF = null, null === (HF = JF) || void 0 === HF || HF.dispose(), JF = null, iF = null
        },
        onPlayerAltAction: (FF, jF, pF, HF, oF, vF) => {
          DF(vF)
        },
        onPlayerAttackEntity: (FF, jF) => {
          DF(jF)
        },
        onAfterRender: (FF, jF) => {
          var pF, HF, vF, WF;
          const CF = null !== (pF = iF) && void 0 !== pF && pF.readDrawnPosition(oF, zF) ? zF : null;
          RF && iF && OF(iF, RF, CF), iF && CF && bF(iF, CF), tF.frame(jF.cameraHeading, CF), null === (HF = sF) || void 0 === HF || HF.frame(jF), null === (vF = ZF) || void 0 === vF || vF.onAfterRender(jF.cameraPosition), null === (WF = yF) || void 0 === WF || WF.frame(CF), KF.frame(tF.getView().shown)
        },
        onReceivedMessageFromServer: (FF, jF) => {
          var pF;
          if ("secretSantaHint" === FF) tF.receiveHint(jF), null === (pF = sF) || void 0 === pF || pF.receiveHint(jF);
          else if ("secretSantaStatus" === FF) {
            var HF;
            tF.receiveStatus(jF), null === (HF = sF) || void 0 === HF || HF.receiveStatus(jF)
          } else if ("secretSantaWrap" === FF) {
            RF && hF(RF, null);
            const {
              santaWrapMs: FF,
              santaWrapDone: pF
            } = jF;
            tF.receiveWrap(FF, pF)
          } else if ("secretSantaMarket" === FF) {
            var oF;
            null === (oF = sF) || void 0 === oF || oF.reset(), tF.receiveMarket(jF)
          } else if ("secretSantaBells" === FF) {
            var vF;
            const {
              santaBellsLevel: FF
            } = jF;
            tF.receiveBells(FF), null === (vF = sF) || void 0 === vF || vF.setBells(FF)
          } else if ("secretSantaFx" === FF) {
            var WF;
            const FF = jF;
            "toTunnel" === FF.santaFxKind && tF.snowBlink(), null === (WF = sF) || void 0 === WF || WF.receiveFx(FF)
          } else if ("secretSantaTip" === FF) tF.tips.Qq(jF.santaTipMoment);
          else if ("secretSantaFlyover" === FF) {
            var zF, CF;
            if (null === (zF = yF) || void 0 === zF || zF.Qq(jF), KF.receiveFlyover(jF.santaFlyoverWaitMs), KF.isFirstMatches()) null === (CF = iF) || void 0 === CF || CF.sendCommand("santaLongIntro")
          } else if ("secretSantaPodium" === FF) {
            const {
              santaPodiumShown: FF
            } = jF;
            var qF;
            if (fp(FF), !FF) null === (qF = JF) || void 0 === qF || qF.resend()
          }
        }
      }
    }
  },
  40879: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      c: () => oF
    });
    var HF = pF(362);
    const oF = (0, HF.Hb)([0, 0, -1]),
      vF = [{
        name: "S",
        bearing: (0, HF.Hb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, HF.Hb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: oF
      }, {
        name: "W",
        bearing: (0, HF.Hb)([1, 0, 0])
      }]
  },
  40870: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => vF
    });
    var HF = pF(40879);

    function oF(FF, jF, pF) {
      return [100 * (pF.mapMaxX - FF) / (pF.mapMaxX - pF.mapMinX), 100 * (jF - pF.mapMinZ) / (pF.mapMaxZ - pF.mapMinZ)]
    }

    function vF(FF, jF, pF, vF) {
      const [WF, tF] = oF(FF, jF, vF), KF = HF.c - pF;
      return {
        rotation: KF,
        transform: `rotate(${KF}rad) translate(-${WF}%, -${tF}%)`
      }
    }
  },
  41568: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      d: () => vF
    });
    const HF = 1 / .6,
      oF = {
        kind: "smokePuff"
      };
    class vF {
      constructor(FF, jF, pF) {
        this.style = FF, this.Nq = jF, this.half = pF, this.particles = null, this.lastFrame = -1
      }
      emit(FF, jF, pF) {
        let vF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return pF !== this.lastFrame && (this.lastFrame = pF, this.particles || (this.particles = FF.createParticles(function(FF, jF) {
          const [
            [pF, vF, WF],
            [tF, KF, zF]
          ] = FF.colours;
          return {
            texture: FF.soft ? oF : "square_particle",
            Nq: jF,
            minLifeTime: FF.life[0] / HF,
            maxLifeTime: FF.life[1] / HF,
            minEmitPower: FF.power[0] * HF,
            maxEmitPower: FF.power[1] * HF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * HF * HF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [pF, vF, WF, FF.alpha],
              maxColor: [tF, KF, zF, FF.alpha]
            }, {
              timeFraction: 1,
              minColor: [pF, vF, WF, 0],
              maxColor: [tF, KF, zF, 0]
            }],
            blendMode: FF.blendMode
          }
        }(this.style, this.Nq), {
          pos: jF,
          half: this.half
        })), this.particles.moveTo(jF, this.half), this.particles.emit(vF), !0)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
    }
  },
  41297: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    const HF = 1400,
      oF = .45;

    function vF(FF) {
      return FF < HF ? Math.pow(HF / FF, oF) : 1
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);