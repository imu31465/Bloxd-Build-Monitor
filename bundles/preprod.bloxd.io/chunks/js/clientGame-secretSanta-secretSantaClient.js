export const id = 28;
export const ids = [28];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
  38653: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => sC,
      d: () => jC,
      f: () => SC,
      j: () => wC,
      m: () => uC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(4542),
      KC = lC(368),
      LC = lC(3564),
      vC = lC(4977),
      bC = lC(29),
      cC = lC(2238),
      hC = lC(46),
      kC = lC(2256),
      QC = lC(22),
      rC = lC(2267),
      yC = lC(1642),
      iC = lC(10211),
      XC = lC(2310),
      RC = lC(1312),
      EC = lC(38660),
      xC = lC(1431);
    const nC = 7e3;

    function wC() {
      const {
        loadingOverlayVisible: CC,
        openInGameMenuName: DC,
        openEverythingMenuName: lC
      } = (0, QC.n)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), oC = (0, vC.e)();
      return CC || null !== DC || null !== lC || oC
    }

    function uC(CC, DC, lC) {
      const aC = (0, oC.useRef)(lC);
      aC.current = lC;
      const PC = (0, oC.useRef)({
        card: CC,
        ms: 0
      });
      (0, oC.useEffect)((() => {
        if (DC || null === CC) return;
        PC.current.card !== CC && (PC.current = {
          card: CC,
          ms: 0
        });
        const lC = PC.current,
          oC = performance.now(),
          AC = setTimeout((() => {
            aC.current()
          }), nC - lC.ms);
        return () => {
          clearTimeout(AC), lC.ms += performance.now() - oC
        }
      }), [DC, CC])
    }
    const jC = (0, oC.memo)((function() {
      const {
        isTouchScreen: CC
      } = (0, QC.n)(["isTouchScreen"]), DC = (0, yC.t)();
      (0, AC.b)();
      const lC = (0, LC.h)("showBasicMovementControls"),
        [aC, vC] = (0, oC.useState)("movement"),
        cC = "movement" === aC,
        kC = DC && !1 !== lC;
      (0, oC.useEffect)((() => {
        "padActions" !== aC || kC || vC("done")
      }), [aC, kC]);
      const rC = wC();
      uC("done" === aC ? null : aC, rC, (() => {
        vC("movement" === aC && (0, yC.i)() ? "padActions" : "done")
      }));
      const iC = hC.i.getItem(KC.Hb) > 2,
        XC = (!CC || DC) && cC && !1 !== lC,
        RC = "padActions" === aC && kC,
        nC = (0, oC.useRef)(null);
      (0, EC.f)(!iC && !rC && XC, nC), (0, EC.f)(!iC && !rC && RC);
      const jC = !iC && XC;
      return (0, oC.useEffect)((() => {
        jC && !rC && bC.h.zb("controlsTutorialShown", "movement")
      }), [jC, rC]), iC ? (0, xC.jsx)(ZC, {
        showingMovementControls: !1
      }) : (0, xC.jsxs)(xC.Fragment, {
        children: [XC ? (0, xC.jsxs)("div", {
          ref: nC,
          className: PC()("ControlsTutorialDiv", {
            Covered: rC
          }),
          children: [(0, xC.jsx)(SC, {}), (0, xC.jsx)(sC, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, xC.jsx)(sC, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, RC && (0, xC.jsx)(BC, {
          covered: rC
        }), (0, xC.jsx)(ZC, {
          showingMovementControls: "done" !== aC
        })]
      })
    }));

    function SC() {
      const CC = (0, yC.t)();
      return (0, xC.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, xC.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), CC && (0, xC.jsx)(rC.d, {
          noaAction: "forward"
        }), !CC && (0, xC.jsxs)(xC.Fragment, {
          children: [(0, xC.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, xC.jsx)(rC.d, {
              noaAction: "forward"
            })
          }), (0, xC.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, xC.jsx)(rC.d, {
              noaAction: "left"
            }), (0, xC.jsx)(rC.d, {
              noaAction: "backward"
            }), (0, xC.jsx)(rC.d, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function BC(CC) {
      let {
        covered: DC
      } = CC;
      const {
        t: lC
      } = (0, RC.E)(), oC = (0, LC.h)("useInventory");
      return (0, xC.jsxs)("div", {
        className: PC()("ControlsTutorialDiv", {
          Covered: DC
        }),
        children: [(0, xC.jsx)(sC, {
          header: lC("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, xC.jsx)(sC, {
          header: lC("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== oC && (0, xC.jsx)(sC, {
          header: lC("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, xC.jsx)(sC, {
          header: lC("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function sC(CC) {
      let {
        header: DC,
        noaAction: lC
      } = CC;
      return (0, xC.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, xC.jsx)("div", {
          className: "KeyHeader",
          children: DC
        }), (0, xC.jsx)(rC.d, {
          noaAction: lC
        })]
      })
    }

    function ZC(CC) {
      let {
        showingMovementControls: DC
      } = CC;
      const {
        isTouchScreen: lC
      } = (0, QC.n)(["isTouchScreen"]), aC = (0, yC.t)(), PC = (0, XC.b)("OpenShop"), [AC, KC] = (0, oC.useState)(!1), vC = `SeenShopControls|${(0,kC.e)("connectedGame",(CC=>CC.gameNameWithVariation))}`, rC = () => (!(0, yC.i)() || null !== (0, iC.e)("OpenShop")) && !hC.i.getItem(vC) && cC.d.get("shopInfo") && !DC, RC = () => (KC(!0), hC.i.setItem(vC, !0), (0, yC.i)() || bC.h.zb("showShopTouchTutorial"), setTimeout((() => {
        KC(!1)
      }), 7e3));
      (0, oC.useEffect)((() => {
        let CC;
        const DC = bC.h.subscribe("showShopTutorial", (() => {
          rC() && (CC = RC())
        }));
        return () => {
          clearTimeout(CC), bC.h.unsubscribe(DC)
        }
      }), [DC]);
      const EC = (0, oC.useRef)();
      return (0, LC.f)("currencyAmounts", (CC => {
        if (rC()) {
          let lC = !1;
          const oC = cC.d.get("shopInfo");
          for (const aC in oC) {
            for (const PC in oC[aC].items) {
              var DC;
              const AC = oC[aC].items[PC];
              if (void 0 !== AC.currency && CC[AC.currency] && AC.cost <= CC[AC.currency].amount && (null === (DC = AC.hidden) || void 0 === DC || !DC)) {
                lC = !0;
                break
              }
            }
            if (lC) break
          }
          lC && (EC.current = RC())
        }
      })), (0, oC.useEffect)((() => () => {
        clearTimeout(EC.current)
      }), [DC]), !AC || aC && !PC ? null : (0, xC.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: lC && !aC ? null : (0, xC.jsx)(sC, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  38660: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      f: () => KC,
      h: () => vC
    });
    var oC = lC(81);
    const aC = new Set,
      PC = new Set;

    function AC() {
      for (const CC of PC) CC()
    }

    function KC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, oC.useEffect)((() => CC ? function() {
        const CC = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return aC.add(CC), AC(), () => {
          aC.delete(CC) && AC()
        }
      }(DC) : void 0), [CC, DC]), (0, oC.useEffect)((() => {
        CC && AC()
      }), [CC, lC])
    }

    function LC() {
      const CC = [];
      for (const {
          element: lC
        }
        of aC) {
        var DC;
        if (null === lC) return {
          anywhere: !0,
          boxes: []
        };
        const oC = null === (DC = lC.current) || void 0 === DC ? void 0 : DC.getBoundingClientRect();
        oC && oC.width > 0 && CC.push(oC)
      }
      return {
        anywhere: !1,
        boxes: CC
      }
    }

    function vC(CC) {
      return PC.add(CC), () => {
        PC.delete(CC)
      }
    }
  },
  35967: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => LC,
      j: () => vC,
      k: () => bC,
      o: () => QC
    });
    var oC = lC(81),
      aC = lC(4542),
      PC = lC(3691),
      AC = lC(29);
    const KC = 8,
      LC = "InGameHeaderContainer",
      vC = "TopRightElements";

    function bC(CC) {
      const [DC] = (0, aC.b)(), [lC, PC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const DC = document.querySelector(`.${LC}`),
          lC = document.querySelector(`.${vC}`),
          oC = () => {
            const oC = CC.getBoundingClientRect(),
              aC = DC ? DC.getBoundingClientRect().right : 0,
              AC = lC ? lC.getBoundingClientRect().left : window.innerWidth,
              LC = oC.left < aC + KC,
              vC = oC.right > AC - KC;
            PC(LC || vC)
          };
        oC();
        const aC = new ResizeObserver(oC);
        return aC.observe(CC), DC && aC.observe(DC), lC && aC.observe(lC), () => {
          aC.disconnect()
        }
      }), [CC, DC]), lC
    }
    const cC = `.InGameUi .${LC}`,
      hC = [cC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kC = 1e3;

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aC, LC] = (0, oC.useState)(null);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const oC = new ResizeObserver((() => {
          vC()
        }));
        oC.observe(CC), DC && DC !== CC && oC.observe(DC);
        let aC = [];

        function vC() {
          var PC, AC, vC;
          const bC = CC.getBoundingClientRect(),
            kC = function() {
              const CC = hC.map((CC => document.querySelector(CC))).filter((CC => null !== CC));
              for (const DC of CC) aC.includes(DC) || oC.observe(DC);
              for (const DC of aC) CC.includes(DC) || oC.unobserve(DC);
              return aC = CC, CC
            }(),
            QC = kC.filter((CC => {
              const DC = CC.getBoundingClientRect();
              return DC.width > 0 && DC.height > 0 && bC.left < DC.right + KC && bC.right > DC.left - KC
            }));
          if (0 === QC.length && !lC) return void LC(null);
          const rC = kC.find((CC => CC.matches(cC))),
            yC = Math.max(null !== (PC = null === rC || void 0 === rC ? void 0 : rC.getBoundingClientRect().bottom) && void 0 !== PC ? PC : 0, ...QC.map((CC => CC.getBoundingClientRect().bottom))),
            iC = null !== (AC = null === DC || void 0 === DC || null === (vC = DC.offsetParent) || void 0 === vC ? void 0 : vC.getBoundingClientRect().top) && void 0 !== AC ? AC : 0;
          LC(Math.ceil(yC + KC / 2) - Math.round(iC))
        }
        const bC = setInterval(vC, kC);
        vC(), window.addEventListener("resize", vC);
        const QC = (0, AC.j)(PC.f, vC);
        return () => {
          oC.disconnect(), clearInterval(bC), window.removeEventListener("resize", vC), QC()
        }
      }), [CC, DC, lC]), aC
    }
  },
  38770: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      e: () => aC,
      i: () => PC
    });
    var oC = lC(81);

    function aC(CC) {
      return KC(CC, LC)
    }

    function PC(CC) {
      return KC(CC, vC)
    }

    function AC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function KC(CC, DC) {
      const [, lC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        if (0 === CC) return;
        const oC = window.setInterval((() => {
          const oC = DC(CC);
          lC((DC => (null === DC || void 0 === DC ? void 0 : DC.endsAt) === CC && DC.value === oC ? DC : {
            endsAt: CC,
            value: oC
          }))
        }), 250);
        return () => {
          window.clearInterval(oC)
        }
      }), [CC, DC]), DC(CC)
    }

    function LC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function vC(CC) {
      return Math.max(0, Math.ceil(LC(CC)))
    }
  },
  10211: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => vC,
      h: () => cC,
      j: () => bC,
      n: () => LC,
      o: () => kC
    });
    var oC = lC(29),
      aC = lC(2314),
      PC = lC(1654),
      AC = lC(1642);
    const KC = CC => {
        var DC, lC;
        return (0, AC.i)() && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getGlyphForNoaAction(CC)) && void 0 !== DC ? DC : null
      },
      LC = "controllerGlyph:",
      vC = CC => {
        var DC, lC;
        return null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconName(CC)) && void 0 !== DC ? DC : `${LC}xbox/${CC}`
      },
      bC = CC => CC.startsWith(LC),
      cC = CC => {
        var DC, lC;
        return bC(CC) && null !== (DC = null === (lC = (0, PC.d)()) || void 0 === lC ? void 0 : lC.getPadGlyphIconUrl(CC)) && void 0 !== DC ? DC : null
      },
      hC = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", AC.d, aC.e, aC.c],
      kC = CC => {
        const DC = hC.map((DC => oC.h.subscribe(DC, CC)));
        return () => {
          for (const CC of DC) oC.h.unsubscribe(CC)
        }
      }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  40654: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    const oC = 4,
      aC = 12e3,
      PC = 1e3;
    class AC {
      constructor() {
        let {
          limit: CC = oC,
          windowMs: DC = aC,
          spacingMs: lC = PC,
          now: AC = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = CC, this.windowMs = DC, this.spacingMs = lC, this.now = AC
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const CC of this.priority) CC.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const CC = this.now();
        this.sent.push(CC), this.lastSentAt = CC, this.schedule(), this.notify()
      }
      addPriority(CC) {
        return this.priority.add(CC), () => {
          this.priority.delete(CC)
        }
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const CC of this.priority)
          if (CC.waiting()) return !0;
        return !1
      }
      prune() {
        const CC = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= CC;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const CC = this.now(),
          DC = this.lastSentAt + this.spacingMs,
          lC = Math.min(DC > CC ? DC : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        lC !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, lC - CC)))
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41832: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => dl
    });
    var oC = lC(226);
    const aC = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var PC = lC(81),
      AC = lC(3597),
      KC = lC(1214),
      LC = lC.n(KC),
      vC = lC(22),
      bC = lC(1642),
      cC = lC(46),
      hC = lC(1312),
      kC = lC(38653),
      QC = lC(1692),
      rC = lC(29);
    var yC = lC(40615),
      iC = lC(40610);
    const XC = 2 * Math.PI * 17;

    function RC(CC, DC, lC) {
      const {
        santaMarketMinX: oC,
        santaMarketMinZ: aC,
        santaMarketSize: PC
      } = CC;
      return (0, iC.d)(DC, lC, {
        mapMinX: oC,
        mapMaxX: oC + PC,
        mapMinZ: aC,
        mapMaxZ: aC + PC
      })
    }

    function EC(CC, DC, lC) {
      return function(CC, DC, lC, oC, aC) {
        const PC = lC / 3,
          AC = CC => Math.min(2, Math.max(0, Math.floor(CC / PC)));
        return 3 * AC(aC - DC) + 2 - AC(oC - CC)
      }(CC.santaMarketMinX, CC.santaMarketMinZ, CC.santaMarketSize, DC, lC)
    }
    const xC = "secretSantaDistrictEntered",
      nC = "data-here";
    class wC {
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
      update(CC, DC, lC, oC, aC) {
        const PC = performance.now(),
          AC = 100 / CC.santaMarketSize,
          KC = 4 + .008 * Math.min(1e3, PC - this.lastAt),
          LC = Math.hypot(DC - this.lastLeft, lC - this.lastTop) > KC * AC;
        this.lastLeft = DC, this.lastTop = lC, this.lastAt = PC;
        const vC = LC ? -1 : this.here,
          bC = function(CC, DC, lC, oC, aC) {
            if (CC >= 0) {
              const DC = 100 / 3,
                PC = CC % 3 * DC,
                AC = Math.floor(CC / 3) * DC;
              if (lC >= PC - aC && lC <= PC + DC + aC && oC >= AC - aC && oC <= AC + DC + aC) return CC
            }
            return DC
          }(vC, oC, DC, lC, 1.5 * AC);
        if (bC !== this.here) {
          var cC, hC;
          this.here = bC;
          const DC = CC.santaMarketDistricts[bC];
          vC >= 0 && PC - (null !== (cC = this.bannerAt[bC]) && void 0 !== cC ? cC : -1 / 0) >= 8e3 ? (this.bannerAt[bC] = PC, this.bannerSeq++, this.setBanner({
            key: DC,
            seq: this.bannerSeq,
            at: PC
          })) : (null === (hC = this.getBanner()) || void 0 === hC ? void 0 : hC.key) !== DC && this.setBanner(null)
        }
        var kC, QC;
        this.here !== this.drawnHere && (null === (kC = this.drawnCell) || void 0 === kC || kC.removeAttribute(nC), this.drawnCell = aC.querySelector(`[data-district="${this.here}"]`), null === (QC = this.drawnCell) || void 0 === QC || QC.setAttribute(nC, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(CC) {
        null === CC && null === this.banner || (this.banner = CC, rC.h.zb(xC, CC))
      }
    }
    const uC = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret"
      },
      jC = ["blend", "clues", "bells", "tree", "coal"],
      SC = "secretSantaGiftedTipNext";
    const BC = "secretSantaTipChanged";
    class sC {
      constructor() {
        this.shown = null, this.count = 0, this.ml = null, this.hideTimer = null
      }
      nc(CC) {
        this.clearTimers(), this.ml = setTimeout((() => {
          var DC;
          this.ml = null;
          const {
            tip: lC,
            next: oC
          } = function(CC, DC) {
            if ("caught" === CC || "coaled" === CC) return {
              tip: CC,
              next: DC
            };
            const lC = DC % jC.length;
            return {
              tip: jC[lC],
              next: lC + 1
            }
          }(CC, null !== (DC = cC.i.getItem(SC)) && void 0 !== DC ? DC : 0);
          "gifted" === CC && cC.i.setItem(SC, oC), this.set({
            tip: lC,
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
      set(CC) {
        CC !== this.shown && (this.shown = CC, rC.h.zb(BC, CC))
      }
      clearTimers() {
        this.ml && (clearTimeout(this.ml), this.ml = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class ZC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = CC, this.minSpanMs = DC, this.element = null, this.animation = null
      }
      bind(CC, DC, lC) {
        this.element = CC, this.run(DC, lC)
      }
      run(CC) {
        var DC;
        let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (DC = this.animation) || void 0 === DC || DC.cancel(), this.animation = null, !this.element || null === CC) return;
        const oC = Math.max(1, lC, this.minSpanMs),
          aC = oC - lC,
          PC = CC => Math.max(0, Math.min(1, CC / oC));
        this.animation = this.element.animate([this.at(PC(Math.max(0, CC) + aC)), this.at(PC(aC))], {
          duration: Math.max(1, CC),
          fill: "forwards"
        })
      }
    }

    function UC() {
      return new ZC((CC => ({
        opacity: .5 + .5 * CC
      })), 5e3)
    }
    class TC {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(CC, DC, lC) {
        var oC, aC;
        this.forgetOldRoundTrips(CC);
        const PC = CC - this.lastPressAt;
        if (this.lastPressAt = CC, PC < this.quietMs() || this.awaitingTimedOut(CC) || "idle" !== this.state || lC || CC < this.cooldownUntil || null === DC) return 0;
        const AC = Math.max(0, DC.awaySpeed) * ((null !== (oC = this.averageRoundTrip) && void 0 !== oC ? oC : 300) / 1e3);
        return DC.distance + AC > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = CC, this.ownRing = !0, this.faded = !1, 500 + (null !== (aC = this.averageRoundTrip) && void 0 !== aC ? aC : 0))
      }
      turnedAway(CC, DC, lC) {
        if (!this.mayTurnAway(CC)) return !1;
        const oC = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(DC <= 40 + (oC >= lC ? 180 : 180 * Math.asin(oC / lC) / Math.PI) && lC <= 5 + Math.max(.5, oC)) && (this.faded = !0, !0)
      }
      mayTurnAway(CC) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && CC - this.predictedAt <= 350
      }
      nc(CC, DC, lC) {
        const oC = DC > 0 || !lC,
          aC = "predicted" === this.state;
        return lC && (this.cooldownUntil = CC + 1e3), oC && aC ? this.learnRoundTrip(CC, CC - this.predictedAt) : oC && this.awaitingTimedOut(CC) && (this.timedOutPressAt = null), DC > 0 ? (this.state = "confirmed", aC ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: DC
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !lC ? null : {
          kind: "end",
          done: lC
        })
      }
      expired(CC) {
        var DC;
        return !("predicted" !== this.state || CC - this.predictedAt < 1200 + (null !== (DC = this.averageRoundTrip) && void 0 !== DC ? DC : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(CC, CC - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var CC;
        const DC = this.recentRoundTrips.reduce(((CC, DC) => {
          let {
            ms: lC
          } = DC;
          return Math.max(CC, lC)
        }), null !== (CC = this.averageRoundTrip) && void 0 !== CC ? CC : 0);
        return Math.max(300, DC > 0 ? 1.5 * DC + 300 : 1e3)
      }
      awaitingTimedOut(CC) {
        return null !== this.timedOutPressAt && CC - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(CC) {
        for (; this.recentRoundTrips.length > 0 && CC - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(CC, DC) {
        const lC = Math.min(2e3, Math.max(0, DC));
        this.averageRoundTrip = null === this.averageRoundTrip ? lC : this.averageRoundTrip + .3 * (lC - this.averageRoundTrip), this.recentRoundTrips.push({
          at: CC,
          ms: lC
        })
      }
    }
    const dC = "secretSantaHudChanged",
      MC = "SecretSantaHudShown",
      IC = "SecretSantaMatchOrFinish",
      eC = "SecretSantaNaughtyLock",
      qC = ["Wrapping", "Naughty", "Cancelled"],
      tC = {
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
    class FC {
      constructor(CC) {
        this.onWrapStart = CC, this.view = tC, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new ZC((CC => ({
          strokeDashoffset: 1 - CC
        }))), this.targetGlow = UC(), this.circleFade = UC(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new TC, this.district = new wC, this.tips = new sC, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = CC => {
          this.map = CC, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = CC => {
          this.arrow = CC, this.drawnArrow = ""
        }, this.bindCountdown = CC => {
          this.countdown.bind(CC, this.hintMsLeft())
        }, this.bindTargetGlow = CC => {
          this.targetGlow.bind(CC, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = CC => {
          this.circleFade.bind(CC, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = CC => {
          var DC;
          this.stopRing(), this.ring = CC, this.ringFill = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".SecretSantaRingFill")) && void 0 !== DC ? DC : null;
          const lC = this.view.naughtyEndsAt - performance.now();
          CC && lC > 0 && this.runRing("Naughty", lC)
        }, this.bindFlash = CC => {
          var DC;
          null === (DC = this.flashAnimation) || void 0 === DC || DC.cancel(), this.flashAnimation = null, this.flash = CC
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(CC) {
        this.district.reset(), this.tips.clear(), this.zb({
          ...this.view,
          market: CC,
          bells: 0
        })
      }
      receiveBells(CC) {
        CC !== this.view.bells && this.zb({
          ...this.view,
          bells: CC
        })
      }
      receiveHint(CC) {
        const DC = this.view.hint,
          lC = JC(this.view.nextHintAt, performance.now() + CC.santaHintNextInMs, 1e3),
          oC = lC > this.view.nextHintAt,
          aC = !DC || DC.santaHintContract !== CC.santaHintContract || DC.santaHintDistrict !== CC.santaHintDistrict || DC.santaHintCircleX !== CC.santaHintCircleX || DC.santaHintCircleZ !== CC.santaHintCircleZ,
          PC = "hunting" === CC.santaHintState && (oC || aC) ? this.view.pulse + 1 : this.view.pulse;
        PC !== this.view.pulse && (this.targetFreshAt = performance.now()), this.zb({
          ...this.view,
          hint: CC,
          nextHintAt: lC,
          pulse: PC
        }), this.restartCountdown()
      }
      receiveStatus(CC) {
        var DC, lC;
        const oC = performance.now(),
          aC = JC(this.view.endsAt, oC + CC.santaStatusMsLeft),
          PC = CC.santaStatusNaughtyMs > 0 ? JC(this.view.naughtyEndsAt, oC + CC.santaStatusNaughtyMs) : 0,
          AC = 0 !== PC && 0 === this.view.naughtyEndsAt,
          KC = null !== (DC = CC.santaStatusTreeLitInMs) && void 0 !== DC ? DC : null,
          LC = null === KC ? 0 : JC(this.view.treeLitAt, oC + KC);
        this.zb({
          ...this.view,
          status: CC,
          endsAt: aC,
          naughtyEndsAt: PC,
          treeLitAt: LC,
          shown: CC.santaStatusMsLeft > 0
        }), this.scheduleEnd(aC - oC), AC ? this.runRing("Naughty", CC.santaStatusNaughtyMs) : 0 === PC && null !== (lC = this.ring) && void 0 !== lC && lC.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(CC, DC) {
        if (!this.view.shown) return !1;
        const lC = this.wrap.press(CC, DC, this.view.naughtyEndsAt > CC);
        return lC > 0 && this.startWrapRing(Math.max(1, lC - (performance.now() - CC))), lC > 0
      }
      aimAtWrap(CC, DC) {
        const lC = performance.now();
        return this.wrap.turnedAway(lC, CC, DC) && this.endWrapRing(!1), this.wrap.mayTurnAway(lC)
      }
      receiveWrap(CC, DC) {
        const lC = this.wrap.nc(performance.now(), CC, DC);
        "start" === (null === lC || void 0 === lC ? void 0 : lC.kind) ? this.startWrapRing(lC.ms): "end" === (null === lC || void 0 === lC ? void 0 : lC.kind) && (lC.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(lC.done))
      }
      snowBlink() {
        var CC, DC, lC;
        null === (CC = this.flashAnimation) || void 0 === CC || CC.cancel();
        this.flashAnimation = null !== (DC = null === (lC = this.flash) || void 0 === lC ? void 0 : lC.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== DC ? DC : null
      }
      frame(CC, DC) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: lC,
          hint: oC
        } = this.view;
        if (!this.view.shown || !lC || !DC || !this.arrow || !this.map) return;
        const [aC, PC] = RC(lC, DC[0], DC[2]), AC = Math.min(100, Math.max(0, aC)), KC = Math.min(100, Math.max(0, PC)), LC = Math.min(95, Math.max(5, AC)), vC = Math.min(95, Math.max(5, KC)), bC = Math.round(180 * function(CC) {
          return CC - yC.h
        }(CC) / Math.PI), cC = `${LC.toFixed(1)}% ${vC.toFixed(1)}% ${bC}`;
        cC !== this.drawnArrow && (this.drawnArrow = cC, this.arrow.style.left = `${LC.toFixed(1)}%`, this.arrow.style.top = `${vC.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${bC}deg)`), this.district.update(lC, AC, KC, EC(lC, DC[0], DC[2]), this.map);
        const hC = "hunting" === (null === oC || void 0 === oC ? void 0 : oC.santaHintState) ? oC : null,
          kC = null !== hC && function(CC, DC) {
            let [lC, , oC] = DC;
            const {
              santaHintCircleX: aC,
              santaHintCircleZ: PC,
              santaHintCircleR: AC
            } = CC;
            return null !== aC && null !== PC && AC > 0 && Math.hypot(lC - aC, oC - PC) <= AC
          }(hC, DC);
        kC !== this.drawnInCircle && (this.drawnInCircle = kC, this.map.toggleAttribute("data-in-circle", kC))
      }
      dispose() {
        var CC;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(IC), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (CC = this.flashAnimation) || void 0 === CC || CC.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(MC, eC), this.view = tC
      }
      zb(CC) {
        this.view = CC, document.body.classList.toggle(MC, CC.shown), document.body.classList.toggle(eC, CC.shown && 0 !== CC.naughtyEndsAt), CC.shown && (this.clearFinishEnd(), document.body.classList.add(IC)), rC.h.zb(dC, CC, !0)
      }
      scheduleEnd(CC) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.zb({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(IC)
          }), 13e3)
        }), CC)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var CC;
        return "hunting" === (null === (CC = this.view.hint) || void 0 === CC ? void 0 : CC.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const CC = this.hintMsLeft();
        this.countdown.run(CC), this.targetGlow.run(CC, this.targetFadeMs()), this.circleFade.run(CC, this.targetFadeMs())
      }
      runRing(CC, DC) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(CC);
        const [lC, oC] = "Wrapping" === CC ? [XC, 0] : [0, XC], aC = [{
          strokeDashoffset: lC
        }, {
          strokeDashoffset: oC
        }], PC = this.ringFill.animate(aC, {
          duration: DC,
          fill: "forwards"
        });
        this.ringAnimation = PC, "Naughty" === CC && (PC.onfinish = () => {
          this.ringAnimation === PC && this.stopRing()
        })
      }
      startWrapRing(CC) {
        this.runRing("Wrapping", CC), this.onWrapStart()
      }
      endWrapRing(CC) {
        const DC = this.ring;
        if (null === DC || void 0 === DC || !DC.classList.contains("Wrapping")) return;
        var lC, oC;
        CC ? null === (lC = this.ringAnimation) || void 0 === lC || lC.finish() : null === (oC = this.ringAnimation) || void 0 === oC || oC.pause();
        DC.classList.toggle("Cancelled", !CC);
        const aC = DC.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: CC ? 1.6 : .8
        }], {
          duration: CC ? 350 : 300,
          easing: CC ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = aC, aC.onfinish = () => {
          this.ringEndAnimation === aC && this.stopRing()
        }
      }
      stopRing() {
        var CC, DC, lC;
        null === (CC = this.ringAnimation) || void 0 === CC || CC.cancel(), null === (DC = this.ringEndAnimation) || void 0 === DC || DC.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (lC = this.ring) || void 0 === lC || lC.classList.remove(...qC)
      }
    }

    function JC(CC, DC) {
      return 0 === CC || DC - CC > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? DC : Math.min(CC, DC)
    }
    var OC = lC(1431);
    const VC = "secretSantaControlsShown",
      HC = (0, PC.memo)((function(CC) {
        let {
          controller: DC
        } = CC;
        const {
          isTouchScreen: lC
        } = (0, vC.n)(["isTouchScreen"]), oC = (0, bC.t)(), {
          t: aC
        } = (0, hC.E)(), AC = (0, QC.k)(dC, DC.getView()).shown, KC = (0, kC.j)(), [rC] = (0, PC.useState)((() => {
          var CC;
          return null !== (CC = cC.i.getItem(VC)) && void 0 !== CC ? CC : 0
        })), [yC, iC] = (0, PC.useState)(rC >= 2), [XC, RC] = (0, PC.useState)(!1), EC = (0, PC.useRef)(!1), xC = !yC && XC && AC && (!lC || oC);
        return (0, PC.useEffect)((() => {
          if (!AC || XC || yC) return;
          const CC = setTimeout((() => {
            RC(!0)
          }), 16500);
          return () => {
            clearTimeout(CC)
          }
        }), [AC, XC, yC]), (0, PC.useEffect)((() => {
          !xC || KC || EC.current || (EC.current = !0, cC.i.setItem(VC, rC + 1))
        }), [xC, KC, rC]), (0, kC.m)(xC ? "secretSanta" : null, KC, (() => {
          iC(!0)
        })), xC ? (0, OC.jsxs)("div", {
          className: LC()("ControlsTutorialDiv", {
            Covered: KC
          }),
          children: [(0, OC.jsx)(kC.f, {}), (0, OC.jsx)(kC.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, OC.jsx)(kC.c, {
            header: aC("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), oC && (0, OC.jsx)(kC.c, {
            header: aC("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var WC = lC(38756),
      mC = lC(4888),
      fC = lC(35967),
      GC = lC(1223),
      gC = lC(1581),
      zC = lC(38770);
    const YC = (0, PC.memo)((function(CC) {
      let {
        controller: DC,
        naughtyEndsAt: lC
      } = CC;
      return (0, OC.jsxs)("div", {
        ref: DC.bindRing,
        className: "SecretSantaRing",
        children: [(0, OC.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, OC.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, OC.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: XC,
              strokeDashoffset: XC
            }
          })]
        }), lC > 0 && (0, OC.jsx)(NC, {
          endsAt: lC
        })]
      })
    }));

    function NC(CC) {
      let {
        endsAt: DC
      } = CC;
      const {
        t: lC
      } = (0, hC.E)(), oC = (0, zC.i)(DC);
      return oC <= 0 ? null : (0, OC.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, OC.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, OC.jsx)(gC.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", lC("secretSantaHud:naughty")]
        }), (0, OC.jsx)("span", {
          children: lC("secretSantaHud:naughtyWait", {
            seconds: oC
          })
        })]
      })
    }
    const pC = "user-magnifying-glass",
      CD = "tree-christmas",
      DD = {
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

    function lD(CC) {
      return CC && DD[CC] || "snowflake"
    }
    const oD = "SecretSantaDistrictBanner",
      aD = {
        animationDuration: "2200ms"
      },
      PD = (0, PC.memo)((function(CC) {
        let {
          controller: DC
        } = CC;
        const {
          t: lC
        } = (0, hC.E)(), oC = (0, QC.k)(xC, DC.district.getBanner());
        return oC ? (0, OC.jsxs)("div", {
          className: LC()(oD, `District-${oC.key}`),
          style: aD,
          children: [(0, OC.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, OC.jsx)(gC.b, {
              name: lD(oC.key)
            })
          }), lC(`secretSantaHud:district_${oC.key}`)]
        }, oC.seq) : null
      }));
    var AD = lC(2256),
      KD = lC(1396);
    const LD = "\x01",
      vD = "\x02";

    function bD(CC) {
      let {
        scarf: DC,
        className: lC
      } = CC;
      const {
        t: oC
      } = (0, hC.E)();
      return (0, OC.jsxs)("span", {
        className: LC()("SecretSantaScarf", `Scarf-${DC}`, lC),
        children: [(0, OC.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), oC(`secretSantaHud:scarfName_${DC}`)]
      })
    }
    const cD = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function hD(CC) {
      let {
        hat: DC,
        className: lC
      } = CC;
      const {
        t: oC
      } = (0, hC.E)();
      return (0, OC.jsxs)("span", {
        className: LC()("SecretSantaHat", `Hat-${DC}`, lC),
        children: [(0, OC.jsx)(gC.b, {
          name: cD[DC]
        }), " ", oC(`secretSantaHud:hatName_${DC}`)]
      })
    }

    function kD(CC) {
      let {
        scarf: DC,
        hat: lC
      } = CC;
      const {
        t: oC
      } = (0, hC.E)();
      return (0, OC.jsx)(OC.Fragment, {
        children: QD(oC("secretSantaHud:lookName", {
          scarf: LD,
          hat: vD
        }), (0, OC.jsx)(bD, {
          scarf: DC
        }), (0, OC.jsx)(hD, {
          hat: lC
        }))
      })
    }

    function QD(CC) {
      for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
      const aC = [];
      return CC.split(LD).forEach(((CC, DC) => {
        DC > 0 && aC.push(lC[0]), CC.split(vD).forEach(((CC, DC) => {
          DC > 0 && aC.push(lC[1]), aC.push(CC)
        }))
      })), aC.map(((CC, DC) => (0, OC.jsx)(PC.Fragment, {
        children: CC
      }, DC)))
    }
    const rD = {
        circle: {
          icon: pC,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: CD,
          text: "secretSantaHud:targetLit"
        }
      },
      yD = (0, PC.memo)((function(CC) {
        var DC, lC, oC;
        let {
          controller: aC,
          market: AC,
          hint: KC,
          nextHintAt: vC,
          pulse: bC
        } = CC;
        const {
          t: cC
        } = (0, hC.E)(), kC = (0, AD.g)("hiddenPlayerNames"), QC = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.santaHintState) && void 0 !== DC ? DC : "none", rC = null !== (lC = null === KC || void 0 === KC ? void 0 : KC.santaHintTargetName) && void 0 !== lC ? lC : null, yC = null !== rC && (0, OC.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, KD.f)(rC, kC)
        }), iC = "hunting" === QC && null !== KC, XC = iC && !0 === KC.santaHintTreeLit, RC = function(CC, DC) {
          const [lC, oC] = (0, PC.useState)(null);
          DC && (null === lC || void 0 === lC ? void 0 : lC.contract) !== CC && oC({
            contract: CC,
            until: performance.now() + 8e3
          });
          const aC = (null === lC || void 0 === lC ? void 0 : lC.contract) === CC ? lC.until : 0,
            AC = (0, zC.i)(aC);
          0 !== aC && 0 === AC && oC({
            contract: CC,
            until: 0
          });
          return DC && AC > 0
        }(null !== (oC = null === KC || void 0 === KC ? void 0 : KC.santaHintContract) && void 0 !== oC ? oC : 0, iC && KC.santaHintCircleR > 0 && !XC);
        let EC, xC = `${QC}-${null!==rC&&void 0!==rC?rC:""}`;
        if (KC && "none" !== QC && yC)
          if ("lost" === QC) EC = (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)(gC.b, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", QD(cC("secretSantaHud:lostLine", {
              name: LD
            }), yC)]
          });
          else if (null !== KC.santaHintScarf) {
          var nC, wC;
          xC += `-scarf-${KC.santaHintScarf}-${null!==(nC=KC.santaHintHat)&&void 0!==nC?nC:""}`, EC = QD(cC("secretSantaHud:lookingFor", {
            name: LD,
            clue: vD
          }), yC, (0, OC.jsx)(XD, {
            scarf: KC.santaHintScarf,
            hat: null !== (wC = KC.santaHintHat) && void 0 !== wC ? wC : null
          }))
        } else {
          const CC = null === AC || void 0 === AC ? void 0 : AC.santaMarketDistricts[KC.santaHintDistrict];
          xC += `-district-${null!==CC&&void 0!==CC?CC:"?"}`, EC = QD(cC("secretSantaHud:findIn", {
            name: LD,
            district: vD
          }), yC, (0, OC.jsxs)("span", {
            className: LC()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== CC && `District-${CC}`),
            children: [(0, OC.jsx)(gC.b, {
              name: lD(CC)
            }), " ", void 0 !== CC ? cC(`secretSantaHud:district_${CC}`) : "?"]
          }))
        } else EC = cC("secretSantaHud:finding");
        const [uC, jC] = (0, PC.useState)({
          key: xC,
          pulse: bC
        });
        uC.key !== xC && jC({
          key: xC,
          pulse: bC
        });
        const SC = uC.key === xC && bC !== uC.pulse;
        return (0, OC.jsxs)("div", {
          className: LC()("SecretSantaTarget", `State-${QC}`),
          children: [EC, "hunting" === QC && (0, OC.jsxs)(OC.Fragment, {
            children: [(0, OC.jsx)(iD, {
              controller: aC,
              nextHintAt: vC,
              note: XC ? "lit" : RC ? "circle" : null
            }), SC && (0, OC.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, bC)]
          })]
        }, xC)
      }));

    function iD(CC) {
      let {
        controller: DC,
        nextHintAt: lC,
        note: oC
      } = CC;
      const {
        t: aC
      } = (0, hC.E)(), AC = (0, zC.i)(lC), [KC, LC] = (0, PC.useState)(null), [vC, bC] = (0, PC.useState)(null);
      (0, PC.useLayoutEffect)((() => {
        if (!KC) return;
        const CC = () => {
          const CC = KC.offsetWidth,
            DC = KC.offsetHeight;
          bC((lC => lC && lC.width === CC && lC.height === DC ? lC : {
            width: CC,
            height: DC
          }))
        };
        CC();
        const DC = new ResizeObserver(CC);
        return DC.observe(KC), () => {
          DC.disconnect()
        }
      }), [KC]);
      return (0, OC.jsxs)(OC.Fragment, {
        children: [(0, OC.jsx)("div", {
          ref: LC,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: vC && vC.width > 8 && vC.height > 8 && (0, OC.jsx)("svg", {
            viewBox: `0 0 ${vC.width} ${vC.height}`,
            children: (0, OC.jsx)("path", {
              ref: DC.bindCountdown,
              d: `M${vC.width/2} 2H${vC.width-2}V${vC.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === oC ? (0, OC.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, OC.jsx)(gC.b, {
            name: "arrows-rotate"
          }), " ", aC("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, AC)
          })]
        }) : (0, OC.jsx)(RD, {
          kind: oC
        }, oC)]
      })
    }

    function XD(CC) {
      let {
        scarf: DC,
        hat: lC
      } = CC;
      return (0, OC.jsxs)(OC.Fragment, {
        children: [(0, OC.jsx)(bD, {
          scarf: DC,
          className: "SecretSantaClueChip"
        }), null !== lC && (0, OC.jsxs)(OC.Fragment, {
          children: [(0, OC.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, OC.jsx)(hD, {
            hat: lC,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function RD(CC) {
      let {
        kind: DC
      } = CC;
      const {
        t: lC
      } = (0, hC.E)(), {
        icon: oC,
        text: aC
      } = rD[DC];
      return (0, OC.jsxs)("div", {
        className: LC()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${DC}`),
        children: [(0, OC.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, OC.jsx)(gC.b, {
            name: oC
          })
        }), " ", lC(aC)]
      })
    }
    const ED = "SecretSantaTip",
      xD = (0, PC.memo)((function(CC) {
        let {
          controller: DC
        } = CC;
        const {
          t: lC
        } = (0, hC.E)(), oC = (0, QC.k)(BC, DC.tips.getShown());
        return oC ? (0, OC.jsxs)("div", {
          className: ED,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, OC.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, OC.jsx)(gC.b, {
              name: uC[oC.tip]
            })
          }), (0, OC.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, OC.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, OC.jsx)(gC.b, {
                name: "lightbulb"
              }), " ", lC("secretSantaHud:tipTitle")]
            }), (0, OC.jsx)("span", {
              className: "SecretSantaTipLine",
              children: lC(`secretSantaHud:tip_${oC.tip}`)
            })]
          })]
        }, oC.id) : null
      }));

    function nD(CC) {
      let {
        litAt: DC,
        hunters: lC
      } = CC;
      const {
        t: oC
      } = (0, hC.E)(), aC = (0, zC.i)(DC);
      return (0, OC.jsxs)("span", {
        className: LC()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: aC <= 0
        }),
        children: [(0, OC.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, OC.jsx)(gC.b, {
            name: CD
          })
        }), " ", aC > 0 ? oC("secretSantaHud:treeLightsOn", {
          seconds: aC
        }) : oC(lC > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function wD(CC) {
      let {
        on: DC
      } = CC;
      return (0, OC.jsx)("span", {
        className: LC()("SecretSantaTreeLightString", {
          On: DC
        }),
        "aria-hidden": "true"
      })
    }
    const uD = (0, PC.memo)((function(CC) {
      var DC, lC;
      let {
        controller: oC,
        market: PC,
        hint: AC,
        pulse: KC,
        treeLightsOn: vC
      } = CC;
      const {
        t: bC
      } = (0, hC.E)(), cC = null !== (DC = null === AC || void 0 === AC ? void 0 : AC.santaHintState) && void 0 !== DC ? DC : "none", kC = "hunting" === cC && AC ? AC.santaHintDistrict : -1, QC = null !== (lC = null === PC || void 0 === PC ? void 0 : PC.santaMarketDistricts) && void 0 !== lC ? lC : aC, rC = "hunting" === cC && PC && AC ? function(CC, DC) {
        const {
          santaHintCircleX: lC,
          santaHintCircleZ: oC,
          santaHintCircleR: aC,
          santaHintContract: PC
        } = DC;
        if (null === lC || null === oC || aC <= 0) return null;
        const [AC, KC] = RC(CC, lC, oC), LC = 200 * aC / CC.santaMarketSize, vC = jD(AC), bC = Math.sqrt(Math.max(0, (LC / 2) ** 2 - (vC - AC) ** 2)), cC = jD(KC - bC >= 9 ? KC - bC : KC + bC);
        return {
          left: AC,
          top: KC,
          size: LC,
          contract: PC,
          badgeLeft: vC,
          badgeTop: cC
        }
      }(PC, AC) : null;
      return (0, OC.jsxs)("div", {
        ref: oC.bindMap,
        className: LC()("SecretSantaMinimap", `State-${cC}`, {
          WithCircle: null !== rC
        }),
        children: [(0, OC.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, OC.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: QC.map(((CC, DC) => (0, OC.jsxs)("div", {
            className: LC()("SecretSantaDistrict", `District-${CC}`, {
              Target: DC === kC
            }),
            "data-district": DC,
            children: [(0, OC.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, OC.jsx)(gC.b, {
                name: lD(CC)
              })
            }), (0, OC.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: bC(`secretSantaHud:district_${CC}`)
            }), "greatTree" === CC && (0, OC.jsx)(wD, {
              on: vC
            })]
          }, CC)))
        }), kC >= 0 && (0, OC.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: kC % 3 * (100 / 3) + "%",
            top: Math.floor(kC / 3) * (100 / 3) + "%"
          },
          children: [(0, OC.jsx)("div", {
            ref: oC.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, OC.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, KC)]
        }), rC && (0, OC.jsxs)("div", {
          ref: oC.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, OC.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${rC.left}%`,
              top: `${rC.top}%`,
              width: `${rC.size}%`,
              height: `${rC.size}%`
            }
          }, rC.contract), (0, OC.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${rC.badgeLeft}%`,
              top: `${rC.badgeTop}%`
            },
            children: (0, OC.jsx)(gC.b, {
              name: pC
            })
          }, `badge-${rC.contract}`)]
        }), (0, OC.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, OC.jsx)("div", {
            ref: oC.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, OC.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, OC.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, OC.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, OC.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === cC && (0, OC.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, OC.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, OC.jsx)(gC.b, {
              name: "snowflake"
            })
          }), (0, OC.jsx)("span", {
            className: "SmallTextBold",
            children: bC("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function jD(CC) {
      return Math.min(91, Math.max(9, CC))
    }

    function SD(CC) {
      let {
        bells: DC
      } = CC;
      return (0, OC.jsx)("div", {
        className: LC()("SecretSantaFrost", `Bells-${DC}`),
        "aria-hidden": "true",
        children: (0, OC.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function BD(CC) {
      let {
        bells: DC
      } = CC;
      const {
        t: lC
      } = (0, hC.E)();
      return (0, OC.jsxs)("span", {
        className: LC()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${DC}`),
        children: [(0, OC.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, OC.jsx)(gC.b, {
            name: "bell"
          })
        }), " ", lC(2 === DC ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function sD(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, QC.k)(dC, DC.getView());
      return (0, OC.jsxs)(OC.Fragment, {
        children: [lC.shown && (0, OC.jsx)(SD, {
          bells: lC.bells
        }), (0, OC.jsx)("div", {
          ref: DC.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, OC.jsx)(YC, {
          controller: DC,
          naughtyEndsAt: lC.naughtyEndsAt
        }), lC.shown && (0, OC.jsxs)(OC.Fragment, {
          children: [(0, OC.jsx)(ID, {
            controller: DC,
            status: lC.status,
            endsAt: lC.endsAt,
            bells: lC.bells,
            treeLitAt: lC.treeLitAt
          }), (0, OC.jsx)(ZD, {
            controller: DC,
            market: lC.market,
            hint: lC.hint,
            pulse: lC.pulse,
            treeLightsOn: 0 !== lC.treeLitAt
          }), (0, OC.jsx)(WC.f, {
            children: (0, OC.jsx)(yD, {
              controller: DC,
              market: lC.market,
              hint: lC.hint,
              nextHintAt: lC.nextHintAt,
              pulse: lC.pulse
            })
          })]
        })]
      })
    }

    function ZD(CC) {
      let {
        controller: DC,
        market: lC,
        hint: oC,
        pulse: aC,
        treeLightsOn: AC
      } = CC;
      const [KC, LC] = (0, PC.useState)(null);
      return (0, mC.o)(KC, UD), (0, OC.jsx)("div", {
        ref: LC,
        className: "SecretSantaMapPanel",
        children: (0, OC.jsx)(uD, {
          controller: DC,
          market: lC,
          hint: oC,
          pulse: aC,
          treeLightsOn: AC
        })
      })
    }

    function UD(CC) {
      const DC = () => {
        const DC = CC.getBoundingClientRect();
        let lC = 0;
        for (const CC of MD()) CC.left < DC.right && CC.right > DC.left && (lC = Math.max(lC, CC.bottom));
        const oC = (0, mC.i)(DC.left, DC.right, lC);
        TD(CC, "--ss-map-top", lC + 6), TD(CC, "--ss-map-bottom", null === oC ? null : (0, mC.e)(CC) - oC + 6)
      };
      DC();
      const lC = dD(DC);
      return {
        layout: DC,
        clear: () => {
          lC(), CC.style.removeProperty("--ss-map-top"), CC.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function TD(CC, DC, lC) {
      const oC = null === lC ? "" : `${Math.ceil(lC)}px`;
      CC.style.getPropertyValue(DC) !== oC && CC.style.setProperty(DC, oC)
    }

    function dD(CC) {
      const DC = document.querySelector(`.${fC.j}`),
        lC = new ResizeObserver(CC);
      for (const PC of [document.querySelector(`.${fC.g}`), DC]) PC && lC.observe(PC);
      const oC = new MutationObserver(CC),
        aC = null === DC || void 0 === DC ? void 0 : DC.querySelector(".TopRightElementsRight");
      return aC && oC.observe(aC, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        lC.disconnect(), oC.disconnect()
      }
    }

    function MD() {
      const CC = `.${fC.j}`,
        DC = document.querySelectorAll(`.${fC.g}, ${CC} .TopRightIcon:not(.TopRightTray *), ${CC} .CondensedSocialBarInner`);
      return Array.from(DC, (CC => CC.getBoundingClientRect())).filter((CC => CC.width > 0 && CC.height > 0))
    }
    const ID = (0, PC.memo)((function(CC) {
      let {
        controller: DC,
        status: lC,
        endsAt: oC,
        bells: aC,
        treeLitAt: AC
      } = CC;
      const {
        t: KC
      } = (0, hC.E)(), [LC, vC] = (0, PC.useState)(null);
      return function(CC) {
        (0, PC.useLayoutEffect)((() => {
          if (!CC) return;
          const DC = document.documentElement;
          let lC = 0,
            oC = window.innerWidth;
          const aC = () => {
              CC.style.removeProperty("top");
              const oC = MD(),
                aC = Array.from(CC.children).filter((CC => CC instanceof HTMLElement && !CC.classList.contains(oD) && !CC.classList.contains(ED))),
                PC = CC.getBoundingClientRect(),
                AC = aC.map((CC => {
                  const DC = PC.left + CC.offsetLeft,
                    lC = PC.top + CC.offsetTop;
                  return {
                    left: DC,
                    right: DC + CC.offsetWidth,
                    top: lC,
                    bottom: lC + CC.offsetHeight
                  }
                }));
              let KC = 0;
              for (let CC = 0; CC < oC.length; CC++) {
                let CC = KC;
                for (const DC of AC)
                  for (const lC of oC) {
                    DC.left < lC.right + fC.e && DC.right > lC.left - fC.e && DC.top + KC < lC.bottom + 4 && DC.bottom + KC > lC.top && (CC = Math.max(CC, Math.ceil(lC.bottom + 4 - DC.top)))
                  }
                if (CC === KC) break;
                KC = CC
              }
              KC > 0 && (CC.style.top = `${CC.getBoundingClientRect().top+KC}px`);
              const LC = Math.max(0, ...AC.map((CC => CC.bottom - PC.top)));
              (0, GC.d)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (lC = Math.max(lC, Math.ceil(CC.getBoundingClientRect().top + LC)), DC.style.setProperty("--ss-top-bar-bottom", `${lC}px`))
            },
            PC = () => {
              window.innerWidth !== oC && (oC = window.innerWidth, lC = 0), aC()
            };
          aC();
          const AC = new ResizeObserver(aC);
          AC.observe(CC);
          const KC = dD(aC),
            LC = new MutationObserver((CC => {
              CC.some((CC => {
                const DC = CC.target instanceof Element ? CC.target : CC.target.parentElement;
                return !(null !== DC && void 0 !== DC && DC.closest(".SecretSantaClock"))
              })) && aC()
            }));
          LC.observe(CC, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const vC = new MutationObserver((CC => {
              CC.some((CC => CC.target instanceof Element && CC.target.classList.contains("Chat"))) && aC()
            })),
            bC = document.querySelector(".TopLeftElements");
          return bC && vC.observe(bC, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", PC), () => {
            AC.disconnect(), KC(), LC.disconnect(), vC.disconnect(), window.removeEventListener("resize", PC), DC.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [CC])
      }(LC), (0, OC.jsxs)("div", {
        ref: vC,
        className: "SecretSantaTop",
        children: [(0, OC.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, OC.jsx)(eD, {
            endsAt: oC
          }), lC && (0, OC.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, OC.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, OC.jsx)(gC.b, {
                name: "star"
              }), " ", lC.santaStatusPoints]
            }, lC.santaStatusPoints), (0, OC.jsx)("span", {
              className: "SecretSantaRank",
              children: KC("secretSantaHud:rank", {
                rank: lC.santaStatusRank,
                players: lC.santaStatusPlayers
              })
            })]
          })]
        }), lC && (0, OC.jsx)(qD, {
          status: lC,
          bells: aC,
          treeLitAt: AC
        }), (0, OC.jsx)(PD, {
          controller: DC
        }), (0, OC.jsx)(xD, {
          controller: DC
        })]
      })
    }));

    function eD(CC) {
      let {
        endsAt: DC
      } = CC;
      const lC = (0, zC.i)(DC);
      return 0 === DC ? (0, OC.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, OC.jsxs)("span", {
        className: LC()("SecretSantaClock", {
          Urgent: lC <= 30
        }),
        children: [(0, OC.jsx)(gC.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, zC.d)(lC)]
      })
    }
    const qD = (0, PC.memo)((function(CC) {
      let {
        status: DC,
        bells: lC,
        treeLitAt: oC
      } = CC;
      const {
        t: aC
      } = (0, hC.E)(), PC = Math.min(2, Math.max(0, DC.santaStatusHunters)), AC = DC.santaStatusScarf, KC = (0, OC.jsx)(kD, {
        scarf: AC,
        hat: DC.santaStatusHat
      });
      let LC = (0, OC.jsx)("span", {
        children: QD(aC("secretSantaHud:youWearLook", {
          look: LD
        }), KC)
      });
      if (DC.santaStatusKnown) {
        const CC = DC.santaStatusHatKnown ? QD(aC("secretSantaHud:spottedLook", {
          look: LD
        }), KC) : QD(aC("secretSantaHud:spottedScarf", {
          scarf: LD
        }), (0, OC.jsx)(bD, {
          scarf: AC
        }));
        LC = (0, OC.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, OC.jsx)(gC.b, {
            name: "eye"
          }), " ", CC]
        })
      }
      let vC = null;
      return 0 !== oC ? vC = (0, OC.jsx)(nD, {
        litAt: oC,
        hunters: PC
      }) : 0 !== lC ? vC = (0, OC.jsx)(BD, {
        bells: lC
      }) : PC > 0 && (vC = (0, OC.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, OC.jsx)(gC.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", aC(1 === PC ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, OC.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [vC, LC]
      }, PC)
    }));
    var tD = lC(3176);
    const FD = [226, 36, 52],
      JD = [246, 250, 255],
      OD = [168, 214, 255],
      VD = [24, 24, 28],
      HD = [44, 44, 50],
      WD = [112, 112, 122],
      mD = [255, 112, 36];

    function fD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [CC[0], CC[1], CC[2], lC],
        maxColor: [DC[0], DC[1], DC[2], lC]
      }, {
        timeFraction: 1,
        minColor: [CC[0], CC[1], CC[2], 0],
        maxColor: [DC[0], DC[1], DC[2], 0]
      }]
    }

    function GD(CC, DC, lC) {
      let [oC, aC, PC] = CC;
      return {
        pos1: [oC - DC, aC, PC - DC],
        pos2: [oC + DC, aC + lC, PC + DC]
      }
    }

    function gD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const lC = .45 * DC;
      return [{
        texture: "square_particle",
        ...GD(CC, lC, 1.4 * DC),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * DC,
        maxSize: .34 * DC,
        manualEmitCount: Math.round(26 * DC),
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
        colorGradients: fD(HD, WD, .95),
        hideDist: 48,
        blendMode: tD.g.Standard
      }, {
        texture: "square_particle",
        ...GD(CC, .6 * lC, 1.2 * DC),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * DC),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [VD[0], VD[1], VD[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [VD[0], VD[1], VD[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: tD.g.Standard
      }, {
        texture: "glint",
        ...GD(CC, .7 * lC, 1.2 * DC),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * DC),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: fD(mD, FD),
        hideDist: 48,
        blendMode: tD.g.Add
      }]
    }

    function zD(CC, DC) {
      return {
        texture: "glint",
        ...GD(CC, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: DC,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: fD(JD, OD),
        hideDist: 16,
        blendMode: tD.g.Add
      }
    }
    var YD = lC(125);
    const ND = "harp_pling",
      pD = "cloth1",
      Cl = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      Dl = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      ll = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      ol = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      al = "keysJingle",
      Pl = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function Al(CC, DC) {
      return 1 === DC ? CC : {
        ...CC,
        manualEmitCount: Math.max(1, Math.round(CC.manualEmitCount * DC))
      }
    }
    class Kl {
      constructor(CC, DC) {
        this.api = CC, this.localPlayerId = DC, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, YD.isMobile)() ? .6 : 1, CC.preloadSounds([ND, al, pD])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(CC) {
        const DC = this.hint;
        this.hint = CC, "none" !== CC.santaHintState && (DC && DC.santaHintContract === CC.santaHintContract ? null === DC.santaHintScarf && null !== CC.santaHintScarf ? this.play(Dl) : null === DC.santaHintHat && null !== CC.santaHintHat && this.play(ll) : this.play(Cl))
      }
      receiveStatus(CC) {
        (CC.santaStatusKnown && !this.spotted || CC.santaStatusHatKnown && !this.hatSpotted) && this.play(ol), this.spotted = CC.santaStatusKnown, this.hatSpotted = CC.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, pD, .5, 1.2)
      }
      setBells(CC) {
        const DC = Pl[CC];
        this.layers.forEach(((CC, lC) => {
          var oC;
          const [aC, PC] = null !== (oC = DC[lC]) && void 0 !== oC ? oC : [0, CC.rate];
          var AC;
          (0 === aC && CC.target > 0 && CC.sound && this.stopLater(CC), CC.target = aC, aC > 0 && PC !== CC.rate) && (CC.rate = PC, null === (AC = CC.sound) || void 0 === AC || AC.rate(PC))
        }))
      }
      receiveFx(CC) {
        let {
          santaFxKind: DC,
          santaFxAt: lC
        } = CC;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === DC) lC && this.burst(gD(lC));
          else if ("toTunnel" === DC) this.later(300, (() => {
          const [CC, DC, lC] = this.ahead();
          this.burst([zD([CC, DC - 1, lC], 36)])
        }));
        else {
          const [CC, DC, lC] = this.ahead();
          this.burst(gD([CC, DC - .6, lC], .8))
        }
      }
      frame(CC) {
        const {
          cameraPosition: DC,
          cameraDirection: lC
        } = CC;
        this.camera[0] = DC[0], this.camera[1] = DC[1], this.camera[2] = DC[2], this.look[0] = lC[0], this.look[1] = lC[1], this.look[2] = lC[2];
        const oC = performance.now(),
          aC = Math.min(.1, (oC - (this.lastFrameAt || oC)) / 1e3);
        this.lastFrameAt = oC;
        for (const AC of this.layers) {
          if (0 === AC.volume && 0 === AC.target && !AC.sound) continue;
          AC.target > 0 && !AC.sound && (AC.sound = this.api.playSound(this.localPlayerId, al, 0, AC.rate, void 0, !0));
          const CC = (AC.target > AC.volume ? 3 : 1.2) * aC;
          var PC;
          if (AC.volume = AC.target > AC.volume ? Math.min(AC.target, AC.volume + CC) : Math.max(AC.target, AC.volume - CC), AC.volume <= 0 && 0 === AC.target) this.silence(AC);
          else null === (PC = AC.sound) || void 0 === PC || PC.setRelativeVolume(AC.volume)
        }
      }
      dispose() {
        for (const CC of this.timers) window.clearTimeout(CC);
        this.timers.clear();
        for (const CC of this.layers) CC.target = 0, this.silence(CC)
      }
      silence(CC) {
        var DC;
        null === (DC = CC.sound) || void 0 === DC || DC.stop(), CC.sound = null, CC.volume = 0
      }
      stopLater(CC) {
        const DC = CC.sound,
          lC = window.setTimeout((() => {
            this.timers.delete(lC), CC.sound === DC && 0 === CC.target && this.silence(CC)
          }), CC.volume / 1.2 * 1e3 + 150);
        this.timers.add(lC)
      }
      ahead() {
        const [CC, DC, lC] = this.camera, [oC, aC, PC] = this.look;
        return [CC + 1.8 * oC, DC + 1.8 * aC - .35, lC + 1.8 * PC]
      }
      later(CC, DC) {
        const lC = window.setTimeout((() => {
          this.timers.delete(lC), DC()
        }), CC);
        this.timers.add(lC)
      }
      play(CC) {
        for (const [DC, lC, oC] of CC) 0 === DC ? this.api.playSound(this.localPlayerId, ND, lC, oC) : this.later(DC, (() => {
          this.api.playSound(this.localPlayerId, ND, lC, oC)
        }))
      }
      burst(CC) {
        for (const DC of CC) this.api.playParticleEffect(Al(DC, this.particleShare))
      }
    }
    class Ll {
      constructor(CC) {
        this.api = CC, this.wait = null
      }
      nc(CC) {
        const DC = performance.now();
        this.wait = {
          min: CC.santaFlyoverMin,
          max: CC.santaFlyoverMax,
          start: CC.santaFlyoverStart,
          until: DC + CC.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: DC
        }
      }
      frame(CC) {
        const DC = this.wait;
        if (!DC) return;
        const lC = performance.now(),
          oC = lC - DC.lastFrameAt;
        DC.lastFrameAt = lC, lC > DC.until ? this.wait = null : null !== DC.loadedAt ? (DC.settledFrames = oC <= 60 ? DC.settledFrames + 1 : 0, DC.settledFrames >= 6 && lC - DC.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : CC && this.isLoaded(DC, CC) && (DC.loadedAt = lC)
      }
      isLoaded(CC, DC) {
        let {
          min: lC,
          max: aC,
          start: PC
        } = CC;
        if (DC[0] < lC[0] || DC[0] > aC[0] || DC[2] < lC[2] || DC[2] > aC[2]) return !1;
        const AC = oC.c.kc,
          KC = CC => CC.map((CC => Math.floor(CC / AC))),
          LC = [KC(DC), KC(PC)],
          [vC, bC] = [KC(lC), KC(aC)];
        for (let oC = vC[0]; oC <= bC[0]; oC++)
          for (let CC = vC[1]; CC <= bC[1]; CC++)
            for (let DC = vC[2]; DC <= bC[2]; DC++) {
              if (LC.some((lC => {
                  let [aC, PC, AC] = lC;
                  return (oC - aC) ** 2 + (CC - PC) ** 2 + (DC - AC) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(oC * AC, CC * AC, DC * AC)) return !1
            }
        return !0
      }
    }
    var vl = lC(40995),
      bl = lC(1450),
      cl = lC(40654);
    class hl {
      constructor(CC) {
        this.api = CC, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Pc()
        }), 5e3), this.pacer = new cl.b({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Pc()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.Pc())
        })), this.Pc()
      }
      resend() {
        this.sent = null, this.Pc()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Pc() {
        var CC, DC, lC;
        const oC = (0, bl.U)().gameRender(),
          aC = null !== (CC = null === (DC = null !== (lC = null === oC || void 0 === oC ? void 0 : oC.backing) && void 0 !== lC ? lC : null === oC || void 0 === oC ? void 0 : oC.canvas) || void 0 === DC ? void 0 : DC.width) && void 0 !== CC ? CC : 0;
        if (aC <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const PC = window.innerWidth / window.innerHeight,
          AC = (0, vl.b)(aC),
          KC = this.sent;
        KC && Math.abs(PC / KC.aspect - 1) < .02 && Math.abs(AC / KC.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: PC,
          tagScale: AC
        }, this.api.sendCommand(`santaView ${Math.round(1e3*PC)} ${Math.round(1e3*AC)}`)) : this.heldBack = !0)
      }
    }
    var kl = lC(41255);
    const Ql = [20, 9, 20],
      rl = [8, 12],
      yl = .3,
      il = [.05, .13],
      Xl = {
        kind: "smokePuff"
      },
      Rl = [245, 250, 255],
      El = {
        mc: 900,
        perS: 80
      },
      xl = {
        mc: 360,
        perS: 34
      };
    class nl {
      constructor(CC) {
        this.api = CC, this.tier = (0, YD.isMobile)() ? xl : El, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(CC) {
        const DC = performance.now(),
          lC = 0 === this.lastMs ? 0 : Math.min(DC - this.lastMs, 250) / 1e3;
        if (this.lastMs = DC, !this.api.particlesEnabled()) return void this.dispose();
        const oC = Math.hypot(CC[0] - this.last[0], CC[1] - this.last[1], CC[2] - this.last[2]) > 20;
        if (this.last[0] = CC[0], this.last[1] = CC[1], this.last[2] = CC[2], oC && this.dispose(), (oC || DC >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = DC + 250, this.roofed = this.hasRoof(CC)), this.roofed) return void(this.budget = 0);
        const aC = this.at;
        let PC;
        aC[0] = CC[0], aC[1] = CC[1] + 7, aC[2] = CC[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * lC, this.tier.perS / 4), PC = Math.floor(this.budget), this.budget -= PC) : (this.system = this.api.createParticles(this.opts(), {
          pos: aC,
          half: Ql
        }), PC = Math.floor(this.tier.mc / 2)), PC > 0 && (this.system.moveTo(aC, Ql), this.system.emit(PC))
      }
      dispose() {
        var CC;
        null === (CC = this.system) || void 0 === CC || CC.dispose(), this.system = null
      }
      hasRoof(CC) {
        let [DC, lC, oC] = CC;
        const aC = Math.floor(DC),
          PC = Math.floor(oC);
        let AC = 0;
        for (let KC = Math.floor(lC) + 1; KC <= Math.floor(lC) + 16; KC++)
          if (AC = this.api.isSolidToPlayerBlockId(this.api.getBlockId(aC, KC, PC)) ? AC + 1 : 0, AC >= 4) return !0;
        return !1
      }
      opts() {
        const [CC, DC, lC] = Rl;
        return {
          texture: Xl,
          mc: this.tier.mc,
          minLifeTime: rl[0] / kl.b,
          maxLifeTime: rl[1] / kl.b,
          minEmitPower: 1.1 * kl.b * .8,
          maxEmitPower: 1.1 * kl.b * 1.2,
          minSize: il[0],
          maxSize: il[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [yl, -1, yl],
          colorGradients: [{
            timeFraction: 0,
            minColor: [CC, DC, lC, 0]
          }, {
            timeFraction: .12,
            minColor: [CC, DC, lC, .9]
          }, {
            timeFraction: .85,
            minColor: [CC, DC, lC, .9]
          }, {
            timeFraction: 1,
            minColor: [CC, DC, lC, 0]
          }],
          blendMode: tD.g.Standard
        }
      }
    }
    var wl = lC(38728);
    const ul = [{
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
      jl = (0, PC.memo)((function() {
        const {
          t: CC
        } = (0, hC.E)();
        return (0, OC.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [ul.map((DC => {
            let {
              icon: lC,
              title: oC,
              line: aC
            } = DC;
            return (0, OC.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, OC.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, OC.jsx)(gC.b, {
                  name: lC
                })
              }), (0, OC.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, OC.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: CC(oC)
                }), (0, OC.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: CC(aC)
                })]
              })]
            }, oC)
          })), (0, OC.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, OC.jsx)(gC.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, OC.jsx)("span", {
              children: CC("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      Sl = "secretSantaIntroShown";
    class Bl {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = CC => {
          this.element = CC, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(CC) {
        this.armedUntil = performance.now() + CC + 3e3
      }
      close() {
        const CC = performance.now();
        this.closable(CC) && this.fadeOut(CC, 1)
      }
      frame(CC) {
        const DC = performance.now(),
          lC = this.snowAlpha(DC);
        if ("off" === this.stage) {
          if (!(lC >= 1 && (!CC || DC < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", DC)
        }
        const oC = Math.min(1, (DC - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (lC >= 1) return void this.draw(oC);
          if (!(DC < this.armedUntil)) return lC > 0 ? void this.draw(oC * lC) : (this.setStage("off", DC), void this.draw(0));
          this.armedUntil = 0, this.startIntro(DC, oC)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(DC)), this.snowCleared ||= lC <= 0, !(DC >= this.introUntil || this.snowCleared && lC > 0)) return void this.draw(oC);
          this.fadeOut(DC, this.drawn)
        }
        const aC = this.outFrom * (1 - (DC - this.stageAt) / 200);
        aC <= 0 && this.setStage("off", DC), this.draw(Math.max(0, aC))
      }
      closable(CC) {
        return "intro" === this.stage && CC - this.stageAt >= 1e3
      }
      setStage(CC, DC) {
        this.stage = CC, this.stageAt = DC, this.drawClosable(!1)
      }
      startIntro(CC, DC) {
        const lC = this.introCount();
        cC.i.setItem(Sl, lC + 1), this.introUntil = CC + (lC < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", CC), this.stageAt = CC - 300 * DC
      }
      fadeOut(CC, DC) {
        this.outFrom = Math.max(0, DC), this.setStage("out", CC)
      }
      introCount() {
        var CC;
        return null !== (CC = cC.i.getItem(Sl)) && void 0 !== CC ? CC : 0
      }
      snowAlpha(CC) {
        var DC, lC, oC, aC;
        (null === (DC = this.fade) || void 0 === DC || !DC.isConnected) && CC - this.fadeLookedAt >= 250 && (this.fadeLookedAt = CC, this.fade = document.querySelector(`[${wl.d}]`));
        const PC = null === (lC = this.fade) || void 0 === lC ? void 0 : lC.style;
        if (!PC || "none" === PC.display) return 0;
        const AC = null !== (oC = null === (aC = PC.backgroundColor.match(/\d+/g)) || void 0 === aC ? void 0 : aC.slice(0, 3).map(Number)) && void 0 !== oC ? oC : [];
        return 3 === AC.length && AC.every((CC => CC >= 200)) && Number(PC.opacity) || 0
      }
      draw(CC) {
        const DC = Math.round(100 * CC) / 100;
        this.element && DC !== this.drawn && (this.drawn = DC, this.element.style.opacity = String(DC), this.element.style.display = DC > 0 ? "flex" : "none")
      }
      drawClosable(CC) {
        this.element && CC !== this.drawnClosable && (this.drawnClosable = CC, this.element.classList.toggle("Closable", CC))
      }
    }
    const sl = (0, PC.memo)((function(CC) {
        let {
          controller: DC
        } = CC;
        const {
          t: lC
        } = (0, hC.E)(), {
          isTouchScreen: oC
        } = (0, vC.n)(["isTouchScreen"]), aC = (0, bC.t)();
        return (0, PC.useEffect)((() => {
          const CC = () => {
            DC.close()
          };
          return window.addEventListener("pointerdown", CC, !0), () => {
            window.removeEventListener("pointerdown", CC, !0)
          }
        }), [DC]), (0, OC.jsx)("div", {
          ref: DC.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, OC.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, OC.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, OC.jsx)(gC.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), lC("secretSantaHud:titleName")]
            }), (0, OC.jsx)(jl, {}), !aC && (0, OC.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, OC.jsx)(gC.b, {
                name: oC ? "hand-back-point-up" : "computer-mouse"
              }), lC(oC ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      Zl = "SecretSantaMode",
      Ul = oC.c.Xi * oC.c.playerEyeToHeightRatio;

    function Tl(CC) {
      document.body.classList.toggle("SecretSantaPodium", CC)
    }
    const dl = function(CC, DC, lC, oC) {
      let {
        localPlayerId: aC
      } = oC;
      const KC = new FC((() => {
          var CC;
          null === (CC = rC) || void 0 === CC || CC.wrapStarted()
        })),
        LC = new Bl,
        vC = [0, 0, 0];
      let bC = null;
      const cC = [0, 0, 0],
        hC = [0, 0, 0];
      let kC = null,
        QC = null,
        rC = null,
        yC = null,
        iC = null,
        XC = null,
        RC = null;
      const EC = CC => {
          kC && null !== CC && CC !== aC && !RC && (RC = {
            target: CC,
            at: performance.now(),
            first: null
          })
        },
        xC = (CC, DC) => {
          RC = null, KC.pressGift(CC.at, DC) && (bC = CC.target)
        },
        nC = (CC, DC) => {
          if (null === bC) return;
          if (!CC.readDrawnPosition(bC, cC)) return void(bC = null);
          hC[0] = DC[0], hC[1] = DC[1] + Ul, hC[2] = DC[2];
          const lC = Math.hypot(cC[0] - DC[0], cC[1] - DC[1], cC[2] - DC[2]);
          KC.aimAtWrap(function(CC, DC, lC) {
            const oC = lC[0] - CC[0],
              aC = lC[2] - CC[2],
              PC = Math.hypot(DC[0], DC[2]);
            let AC = CC[1];
            const KC = PC > 0 ? (oC * DC[0] + aC * DC[2]) / PC : 0;
            KC > 0 && (AC += DC[1] / PC * KC), AC = Math.max(lC[1], Math.min(lC[1] + 1.8, AC));
            const LC = [oC, AC - CC[1], aC],
              vC = Math.hypot(LC[0], LC[1], LC[2]),
              bC = Math.hypot(DC[0], DC[1], DC[2]);
            if (0 === vC || 0 === bC) return 0;
            const cC = (LC[0] * DC[0] + LC[1] * DC[1] + LC[2] * DC[2]) / (vC * bC);
            return 180 * Math.acos(Math.max(-1, Math.min(1, cC))) / Math.PI
          }(hC, CC.getActionRay().direction, cC), lC) || (bC = null)
        },
        wC = (CC, DC, lC) => {
          const oC = [0, 0, 0];
          lC && CC.readDrawnPosition(DC.target, oC) ? DC.first ? xC(DC, function(CC, DC, lC, oC) {
            const aC = lC[0] - CC[0],
              PC = lC[1] - CC[1],
              AC = lC[2] - CC[2],
              KC = Math.hypot(aC, PC, AC);
            return 0 === KC || oC <= 0 ? {
              distance: KC,
              awaySpeed: 0
            } : {
              distance: KC,
              awaySpeed: (aC * (lC[0] - DC[0]) + PC * (lC[1] - DC[1]) + AC * (lC[2] - DC[2])) / KC / oC
            }
          }(lC, DC.first.pos, oC, (performance.now() - DC.first.at) / 1e3)) : DC.first = {
            pos: oC,
            at: performance.now()
          } : xC(DC, null)
        };
      return {
        onCreate: CC => {
          kC = CC, document.body.classList.add(Zl), rC = new Kl(CC, aC), yC = new nl(CC), iC = new Ll(CC), XC = new hl(CC), QC = (0, AC.I)((0, PC.createElement)(PC.Fragment, null, (0, PC.createElement)(sD, {
            controller: KC
          }), (0, PC.createElement)(HC, {
            controller: KC
          }), (0, PC.createElement)(sl, {
            controller: LC
          })))
        },
        onClose: () => {
          var CC, DC, lC, oC;
          document.body.classList.remove(Zl), Tl(!1), null === (CC = QC) || void 0 === CC || CC(), QC = null, KC.dispose(), null === (DC = rC) || void 0 === DC || DC.dispose(), rC = null, null === (lC = yC) || void 0 === lC || lC.dispose(), yC = null, iC = null, null === (oC = XC) || void 0 === oC || oC.dispose(), XC = null, kC = null
        },
        onPlayerAltAction: (CC, DC, lC, oC, aC, PC) => {
          EC(PC)
        },
        onPlayerAttackEntity: (CC, DC) => {
          EC(DC)
        },
        onAfterRender: (CC, DC) => {
          var lC, oC, PC, AC;
          const bC = null !== (lC = kC) && void 0 !== lC && lC.readDrawnPosition(aC, vC) ? vC : null;
          RC && kC && wC(kC, RC, bC), kC && bC && nC(kC, bC), KC.frame(DC.cameraHeading, bC), null === (oC = rC) || void 0 === oC || oC.frame(DC), null === (PC = yC) || void 0 === PC || PC.onAfterRender(DC.cameraPosition), null === (AC = iC) || void 0 === AC || AC.frame(bC), LC.frame(KC.getView().shown)
        },
        onReceivedMessageFromServer: (CC, DC) => {
          var lC;
          if ("secretSantaHint" === CC) KC.receiveHint(DC), null === (lC = rC) || void 0 === lC || lC.receiveHint(DC);
          else if ("secretSantaStatus" === CC) {
            var oC;
            KC.receiveStatus(DC), null === (oC = rC) || void 0 === oC || oC.receiveStatus(DC)
          } else if ("secretSantaWrap" === CC) {
            RC && xC(RC, null);
            const {
              santaWrapMs: CC,
              santaWrapDone: lC
            } = DC;
            KC.receiveWrap(CC, lC)
          } else if ("secretSantaMarket" === CC) {
            var aC;
            null === (aC = rC) || void 0 === aC || aC.reset(), KC.receiveMarket(DC)
          } else if ("secretSantaBells" === CC) {
            var PC;
            const {
              santaBellsLevel: CC
            } = DC;
            KC.receiveBells(CC), null === (PC = rC) || void 0 === PC || PC.setBells(CC)
          } else if ("secretSantaFx" === CC) {
            var AC;
            const CC = DC;
            "toTunnel" === CC.santaFxKind && KC.snowBlink(), null === (AC = rC) || void 0 === AC || AC.receiveFx(CC)
          } else if ("secretSantaTip" === CC) KC.tips.nc(DC.santaTipMoment);
          else if ("secretSantaFlyover" === CC) {
            var vC, bC;
            if (null === (vC = iC) || void 0 === vC || vC.nc(DC), LC.receiveFlyover(DC.santaFlyoverWaitMs), LC.isFirstMatches()) null === (bC = kC) || void 0 === bC || bC.sendCommand("santaLongIntro")
          } else if ("secretSantaPodium" === CC) {
            const {
              santaPodiumShown: CC
            } = DC;
            var cC;
            if (Tl(CC), !CC) null === (cC = XC) || void 0 === cC || cC.resend()
          }
        }
      }
    }
  },
  40615: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      h: () => aC
    });
    var oC = lC(382);
    const aC = (0, oC.Fb)([0, 0, -1]),
      PC = [{
        name: "S",
        bearing: (0, oC.Fb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, oC.Fb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: aC
      }, {
        name: "W",
        bearing: (0, oC.Fb)([1, 0, 0])
      }]
  },
  40610: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      g: () => PC
    });
    var oC = lC(40615);

    function aC(CC, DC, lC) {
      return [100 * (lC.mapMaxX - CC) / (lC.mapMaxX - lC.mapMinX), 100 * (DC - lC.mapMinZ) / (lC.mapMaxZ - lC.mapMinZ)]
    }

    function PC(CC, DC, lC, PC) {
      const [AC, KC] = aC(CC, DC, PC), LC = oC.h - lC;
      return {
        rotation: LC,
        transform: `rotate(${LC}rad) translate(-${AC}%, -${KC}%)`
      }
    }
  },
  41255: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC,
      d: () => PC
    });
    const oC = 1 / .6,
      aC = {
        kind: "smokePuff"
      };
    class PC {
      constructor(CC, DC, lC) {
        this.style = CC, this.mc = DC, this.half = lC, this.particles = null, this.lastFrame = -1
      }
      emit(CC, DC, lC) {
        let PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return lC !== this.lastFrame && (this.lastFrame = lC, this.particles || (this.particles = CC.createParticles(function(CC, DC) {
          const [
            [lC, PC, AC],
            [KC, LC, vC]
          ] = CC.colours;
          return {
            texture: CC.soft ? aC : "square_particle",
            mc: DC,
            minLifeTime: CC.life[0] / oC,
            maxLifeTime: CC.life[1] / oC,
            minEmitPower: CC.power[0] * oC,
            maxEmitPower: CC.power[1] * oC,
            minSize: CC.size[0],
            maxSize: CC.size[1],
            emitRate: 0,
            gravity: [0, CC.lift * oC * oC, 0],
            dir1: [-CC.spread, 1, -CC.spread],
            dir2: [CC.spread, 1, CC.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [lC, PC, AC, CC.alpha],
              maxColor: [KC, LC, vC, CC.alpha]
            }, {
              timeFraction: 1,
              minColor: [lC, PC, AC, 0],
              maxColor: [KC, LC, vC, 0]
            }],
            blendMode: CC.blendMode
          }
        }(this.style, this.mc), {
          pos: DC,
          half: this.half
        })), this.particles.moveTo(DC, this.half), this.particles.emit(PC), !0)
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null
      }
    }
  },
  40995: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    const oC = 1400,
      aC = .45;

    function PC(CC) {
      return CC < oC ? Math.pow(oC / CC, aC) : 1
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);