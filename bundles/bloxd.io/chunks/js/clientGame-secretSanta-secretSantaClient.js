export const id = 28;
export const ids = [28];
export const modules = {
  38177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      g: () => pJ,
      h: () => SJ,
      i: () => hJ
    });
    var eJ = cJ(35462),
      sJ = cJ(3511),
      nJ = cJ(3516),
      WJ = cJ(10020),
      PJ = cJ(1532),
      xJ = cJ(45),
      FJ = cJ(56),
      iJ = cJ(1317);

    function hJ() {
      var JJ;
      return (0, PJ.h)(sJ.g, (0, sJ.z)()), (0, iJ.jsx)(iJ.Fragment, {
        children: null === (JJ = (0, sJ.z)()) || void 0 === JJ ? void 0 : JJ.content
      })
    }

    function SJ(JJ) {
      var ZJ;
      let {
        show: cJ
      } = JJ;
      (0, PJ.h)(sJ.g, (0, sJ.z)());
      const FJ = null === (ZJ = (0, sJ.z)()) || void 0 === ZJ ? void 0 : ZJ.menu;
      return (0, xJ.useEffect)((() => {
        var JJ;
        cJ || (null === FJ || void 0 === FJ || null === (JJ = FJ.onClose) || void 0 === JJ || JJ.call(FJ), (0, nJ.p)())
      }), [cJ, FJ]), (0, xJ.useEffect)((() => cJ ? (0, WJ.f)(nJ.x, nJ.h) : void 0), [cJ]), (0, iJ.jsx)(eJ.e, {
        showing: cJ,
        globallyUniqueKey: "clientGameMenu",
        children: null === FJ || void 0 === FJ ? void 0 : FJ.content
      })
    }
    const RJ = new Map,
      CJ = new Set;

    function tJ(JJ, ZJ) {
      ZJ ? RJ.set(JJ, ZJ) : RJ.delete(JJ);
      for (const cJ of CJ) cJ()
    }

    function gJ(JJ) {
      let {
        placement: ZJ = "bottom"
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ.current;
        return tJ(ZJ, JJ), () => {
          RJ.get(ZJ) === JJ && tJ(ZJ, null)
        }
      }), [ZJ]), (0, iJ.jsx)("div", {
        ref: cJ,
        id: `clientGameHud-${ZJ}`,
        style: {
          display: "contents"
        }
      })
    }

    function pJ(JJ) {
      let {
        children: ZJ,
        placement: cJ = "bottom"
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => {
        var JJ;
        return null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null
      }));
      return (0, xJ.useEffect)((() => {
        const JJ = () => {
          var JJ;
          sJ(null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null)
        };
        return CJ.add(JJ), JJ(), () => {
          CJ.delete(JJ)
        }
      }), [cJ]), eJ ? (0, FJ.createPortal)(ZJ, eJ) : null
    }
  },
  38075: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => aJ,
      g: () => bJ,
      k: () => EJ,
      n: () => LJ,
      o: () => AJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(4417),
      PJ = cJ(365),
      xJ = cJ(3482),
      FJ = cJ(18),
      iJ = cJ(2113),
      hJ = cJ(31),
      SJ = cJ(2132),
      RJ = cJ(16),
      CJ = cJ(2143),
      tJ = cJ(1471),
      gJ = cJ(10124),
      pJ = cJ(2172),
      qJ = cJ(1201),
      jJ = cJ(38082),
      IJ = cJ(1317);
    const wJ = 7e3;

    function LJ() {
      const {
        loadingOverlayVisible: JJ,
        openInGameMenuName: ZJ,
        openEverythingMenuName: cJ
      } = (0, RJ.n)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]);
      return JJ || null !== ZJ || null !== cJ
    }

    function AJ(JJ, ZJ, cJ) {
      const sJ = (0, eJ.useRef)(cJ);
      sJ.current = cJ;
      const nJ = (0, eJ.useRef)({
        card: JJ,
        ms: 0
      });
      (0, eJ.useEffect)((() => {
        if (ZJ || null === JJ) return;
        nJ.current.card !== JJ && (nJ.current = {
          card: JJ,
          ms: 0
        });
        const cJ = nJ.current,
          eJ = performance.now(),
          WJ = setTimeout((() => {
            sJ.current()
          }), wJ - cJ.ms);
        return () => {
          clearTimeout(WJ), cJ.ms += performance.now() - eJ
        }
      }), [ZJ, JJ])
    }
    const bJ = (0, eJ.memo)((function() {
      const {
        isTouchScreen: JJ
      } = (0, RJ.n)(["isTouchScreen"]), ZJ = (0, tJ.s)();
      (0, WJ.b)();
      const cJ = (0, xJ.h)("showBasicMovementControls"),
        [sJ, iJ] = (0, eJ.useState)("movement"),
        SJ = "movement" === sJ,
        CJ = ZJ && !1 !== cJ;
      (0, eJ.useEffect)((() => {
        "padActions" !== sJ || CJ || iJ("done")
      }), [sJ, CJ]);
      const gJ = LJ();
      AJ("done" === sJ ? null : sJ, gJ, (() => {
        iJ("movement" === sJ && (0, tJ.h)() ? "padActions" : "done")
      }));
      const pJ = hJ.k.getItem(PJ.Ib) > 2,
        qJ = (!JJ || ZJ) && SJ && !1 !== cJ,
        wJ = "padActions" === sJ && CJ,
        bJ = (0, eJ.useRef)(null);
      (0, jJ.e)(!pJ && !gJ && qJ, bJ), (0, jJ.e)(!pJ && !gJ && wJ);
      const zJ = !pJ && qJ;
      return (0, eJ.useEffect)((() => {
        zJ && !gJ && FJ.j.ph("controlsTutorialShown", "movement")
      }), [zJ, gJ]), pJ ? (0, IJ.jsx)(vJ, {
        showingMovementControls: !1
      }) : (0, IJ.jsxs)(IJ.Fragment, {
        children: [qJ ? (0, IJ.jsxs)("div", {
          ref: bJ,
          className: nJ()("ControlsTutorialDiv", {
            Covered: gJ
          }),
          children: [(0, IJ.jsx)(EJ, {}), (0, IJ.jsx)(aJ, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, IJ.jsx)(aJ, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, wJ && (0, IJ.jsx)(HJ, {
          covered: gJ
        }), (0, IJ.jsx)(vJ, {
          showingMovementControls: "done" !== sJ
        })]
      })
    }));

    function EJ() {
      const JJ = (0, tJ.s)();
      return (0, IJ.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, IJ.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), JJ && (0, IJ.jsx)(CJ.b, {
          noaAction: "forward"
        }), !JJ && (0, IJ.jsxs)(IJ.Fragment, {
          children: [(0, IJ.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, IJ.jsx)(CJ.b, {
              noaAction: "forward"
            })
          }), (0, IJ.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, IJ.jsx)(CJ.b, {
              noaAction: "left"
            }), (0, IJ.jsx)(CJ.b, {
              noaAction: "backward"
            }), (0, IJ.jsx)(CJ.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function HJ(JJ) {
      let {
        covered: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, qJ.y)(), eJ = (0, xJ.h)("useInventory");
      return (0, IJ.jsxs)("div", {
        className: nJ()("ControlsTutorialDiv", {
          Covered: ZJ
        }),
        children: [(0, IJ.jsx)(aJ, {
          header: cJ("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, IJ.jsx)(aJ, {
          header: cJ("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== eJ && (0, IJ.jsx)(aJ, {
          header: cJ("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, IJ.jsx)(aJ, {
          header: cJ("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function aJ(JJ) {
      let {
        header: ZJ,
        noaAction: cJ
      } = JJ;
      return (0, IJ.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, IJ.jsx)("div", {
          className: "KeyHeader",
          children: ZJ
        }), (0, IJ.jsx)(CJ.b, {
          noaAction: cJ
        })]
      })
    }

    function vJ(JJ) {
      let {
        showingMovementControls: ZJ
      } = JJ;
      const {
        isTouchScreen: cJ
      } = (0, RJ.n)(["isTouchScreen"]), sJ = (0, tJ.s)(), nJ = (0, pJ.d)("OpenShop"), [WJ, PJ] = (0, eJ.useState)(!1), CJ = `SeenShopControls|${(0,SJ.d)("connectedGame",(JJ=>JJ.gameNameWithVariation))}`, qJ = () => (!(0, tJ.h)() || null !== (0, gJ.e)("OpenShop")) && !hJ.k.getItem(CJ) && iJ.b.get("shopInfo") && !ZJ, jJ = () => (PJ(!0), hJ.k.setItem(CJ, !0), (0, tJ.h)() || FJ.j.ph("showShopTouchTutorial"), setTimeout((() => {
        PJ(!1)
      }), 7e3));
      (0, eJ.useEffect)((() => {
        let JJ;
        const ZJ = FJ.j.subscribe("showShopTutorial", (() => {
          qJ() && (JJ = jJ())
        }));
        return () => {
          clearTimeout(JJ), FJ.j.unsubscribe(ZJ)
        }
      }), [ZJ]);
      const wJ = (0, eJ.useRef)();
      return (0, xJ.d)("currencyAmounts", (JJ => {
        if (qJ()) {
          let cJ = !1;
          const eJ = iJ.b.get("shopInfo");
          for (const sJ in eJ) {
            for (const nJ in eJ[sJ].items) {
              var ZJ;
              const WJ = eJ[sJ].items[nJ];
              if (void 0 !== WJ.currency && JJ[WJ.currency] && WJ.cost <= JJ[WJ.currency].amount && (null === (ZJ = WJ.hidden) || void 0 === ZJ || !ZJ)) {
                cJ = !0;
                break
              }
            }
            if (cJ) break
          }
          cJ && (wJ.current = jJ())
        }
      })), (0, eJ.useEffect)((() => () => {
        clearTimeout(wJ.current)
      }), [ZJ]), !WJ || sJ && !nJ ? null : (0, IJ.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: cJ && !sJ ? null : (0, IJ.jsx)(aJ, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  38082: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => xJ,
      e: () => PJ,
      f: () => FJ
    });
    var eJ = cJ(45);
    const sJ = new Set,
      nJ = new Set;

    function WJ() {
      for (const JJ of nJ) JJ()
    }

    function PJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, eJ.useEffect)((() => JJ ? function() {
        const JJ = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sJ.add(JJ), WJ(), () => {
          sJ.delete(JJ) && WJ()
        }
      }(ZJ) : void 0), [JJ, ZJ]), (0, eJ.useEffect)((() => {
        JJ && WJ()
      }), [JJ, cJ])
    }

    function xJ() {
      const JJ = [];
      for (const {
          element: cJ
        }
        of sJ) {
        var ZJ;
        if (null === cJ) return {
          anywhere: !0,
          boxes: []
        };
        const eJ = null === (ZJ = cJ.current) || void 0 === ZJ ? void 0 : ZJ.getBoundingClientRect();
        eJ && eJ.width > 0 && JJ.push(eJ)
      }
      return {
        anywhere: !1,
        boxes: JJ
      }
    }

    function FJ(JJ) {
      return nJ.add(JJ), () => {
        nJ.delete(JJ)
      }
    }
  },
  38239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => xJ,
      i: () => FJ,
      k: () => iJ,
      o: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(4417),
      nJ = cJ(3608),
      WJ = cJ(18);
    const PJ = 8,
      xJ = "InGameHeaderContainer",
      FJ = "TopRightElements";

    function iJ(JJ) {
      const [ZJ] = (0, sJ.b)(), [cJ, nJ] = (0, eJ.useState)(!1);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const ZJ = document.querySelector(`.${xJ}`),
          cJ = document.querySelector(`.${FJ}`),
          eJ = () => {
            const eJ = JJ.getBoundingClientRect(),
              sJ = ZJ ? ZJ.getBoundingClientRect().right : 0,
              WJ = cJ ? cJ.getBoundingClientRect().left : window.innerWidth,
              xJ = eJ.left < sJ + PJ,
              FJ = eJ.right > WJ - PJ;
            nJ(xJ || FJ)
          };
        eJ();
        const sJ = new ResizeObserver(eJ);
        return sJ.observe(JJ), ZJ && sJ.observe(ZJ), cJ && sJ.observe(cJ), () => {
          sJ.disconnect()
        }
      }), [JJ, ZJ]), cJ
    }
    const hJ = `.InGameUi .${xJ}`,
      SJ = [hJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      RJ = 1e3;

    function CJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ,
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sJ, xJ] = (0, eJ.useState)(null);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const eJ = new ResizeObserver((() => {
          FJ()
        }));
        eJ.observe(JJ), ZJ && ZJ !== JJ && eJ.observe(ZJ);
        let sJ = [];

        function FJ() {
          var nJ, WJ, FJ;
          const iJ = JJ.getBoundingClientRect(),
            RJ = function() {
              const JJ = SJ.map((JJ => document.querySelector(JJ))).filter((JJ => null !== JJ));
              for (const ZJ of JJ) sJ.includes(ZJ) || eJ.observe(ZJ);
              for (const ZJ of sJ) JJ.includes(ZJ) || eJ.unobserve(ZJ);
              return sJ = JJ, JJ
            }(),
            CJ = RJ.filter((JJ => {
              const ZJ = JJ.getBoundingClientRect();
              return ZJ.width > 0 && ZJ.height > 0 && iJ.left < ZJ.right + PJ && iJ.right > ZJ.left - PJ
            }));
          if (0 === CJ.length && !cJ) return void xJ(null);
          const tJ = RJ.find((JJ => JJ.matches(hJ))),
            gJ = Math.max(null !== (nJ = null === tJ || void 0 === tJ ? void 0 : tJ.getBoundingClientRect().bottom) && void 0 !== nJ ? nJ : 0, ...CJ.map((JJ => JJ.getBoundingClientRect().bottom))),
            pJ = null !== (WJ = null === ZJ || void 0 === ZJ || null === (FJ = ZJ.offsetParent) || void 0 === FJ ? void 0 : FJ.getBoundingClientRect().top) && void 0 !== WJ ? WJ : 0;
          xJ(Math.ceil(gJ + PJ / 2) - Math.round(pJ))
        }
        const iJ = setInterval(FJ, RJ);
        FJ(), window.addEventListener("resize", FJ);
        const CJ = (0, WJ.k)(nJ.f, FJ);
        return () => {
          eJ.disconnect(), clearInterval(iJ), window.removeEventListener("resize", FJ), CJ()
        }
      }), [JJ, ZJ, cJ]), sJ
    }
  },
  38197: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(45);

    function sJ(JJ) {
      return PJ(JJ, xJ)
    }

    function nJ(JJ) {
      return PJ(JJ, FJ)
    }

    function WJ(JJ) {
      return `${Math.floor(JJ/60)}:${String(JJ%60).padStart(2,"0")}`
    }

    function PJ(JJ, ZJ) {
      const [, cJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        if (0 === JJ) return;
        const eJ = window.setInterval((() => {
          const eJ = ZJ(JJ);
          cJ((ZJ => (null === ZJ || void 0 === ZJ ? void 0 : ZJ.endsAt) === JJ && ZJ.value === eJ ? ZJ : {
            endsAt: JJ,
            value: eJ
          }))
        }), 250);
        return () => {
          window.clearInterval(eJ)
        }
      }), [JJ, ZJ]), ZJ(JJ)
    }

    function xJ(JJ) {
      return (JJ - performance.now()) / 1e3
    }

    function FJ(JJ) {
      return Math.max(0, Math.ceil(xJ(JJ)))
    }
  },
  10124: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => FJ,
      i: () => hJ,
      k: () => iJ,
      l: () => xJ,
      n: () => RJ
    });
    var eJ = cJ(18),
      sJ = cJ(2178),
      nJ = cJ(1489),
      WJ = cJ(1471);
    const PJ = JJ => {
        var ZJ, cJ;
        return (0, WJ.h)() && null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getGlyphForNoaAction(JJ)) && void 0 !== ZJ ? ZJ : null
      },
      xJ = "controllerGlyph:",
      FJ = JJ => {
        var ZJ, cJ;
        return null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getPadGlyphIconName(JJ)) && void 0 !== ZJ ? ZJ : `${xJ}xbox/${JJ}`
      },
      iJ = JJ => JJ.startsWith(xJ),
      hJ = JJ => {
        var ZJ, cJ;
        return iJ(JJ) && null !== (ZJ = null === (cJ = (0, nJ.e)()) || void 0 === cJ ? void 0 : cJ.getPadGlyphIconUrl(JJ)) && void 0 !== ZJ ? ZJ : null
      },
      SJ = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", WJ.d, sJ.f, sJ.d],
      RJ = JJ => {
        const ZJ = SJ.map((ZJ => eJ.j.subscribe(ZJ, JJ)));
        return () => {
          for (const JJ of ZJ) eJ.j.unsubscribe(JJ)
        }
      }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  40090: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    const eJ = 4,
      sJ = 12e3,
      nJ = 1e3;
    class WJ {
      constructor() {
        let {
          limit: JJ = eJ,
          windowMs: ZJ = sJ,
          spacingMs: cJ = nJ,
          now: WJ = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = JJ, this.windowMs = ZJ, this.spacingMs = cJ, this.now = WJ
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const JJ of this.priority) JJ.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const JJ = this.now();
        this.sent.push(JJ), this.lastSentAt = JJ, this.schedule(), this.notify()
      }
      addPriority(JJ) {
        return this.priority.add(JJ), () => {
          this.priority.delete(JJ)
        }
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const JJ of this.priority)
          if (JJ.waiting()) return !0;
        return !1
      }
      prune() {
        const JJ = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= JJ;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const JJ = this.now(),
          ZJ = this.lastSentAt + this.spacingMs,
          cJ = Math.min(ZJ > JJ ? ZJ : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        cJ !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, cJ - JJ)))
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41254: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => Hc
    });
    var eJ = cJ(186);
    const sJ = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var nJ = cJ(45),
      WJ = cJ(3511),
      PJ = cJ(1116),
      xJ = cJ.n(PJ),
      FJ = cJ(16),
      iJ = cJ(1471),
      hJ = cJ(31),
      SJ = cJ(1201),
      RJ = cJ(38075),
      CJ = cJ(1532),
      tJ = cJ(18);
    var gJ = cJ(40043),
      pJ = cJ(40035);
    const qJ = 2 * Math.PI * 17;

    function jJ(JJ, ZJ, cJ) {
      const {
        santaMarketMinX: eJ,
        santaMarketMinZ: sJ,
        santaMarketSize: nJ
      } = JJ;
      return (0, pJ.d)(ZJ, cJ, {
        mapMinX: eJ,
        mapMaxX: eJ + nJ,
        mapMinZ: sJ,
        mapMaxZ: sJ + nJ
      })
    }

    function IJ(JJ, ZJ, cJ) {
      return function(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = cJ / 3,
          WJ = JJ => Math.min(2, Math.max(0, Math.floor(JJ / nJ)));
        return 3 * WJ(sJ - ZJ) + 2 - WJ(eJ - JJ)
      }(JJ.santaMarketMinX, JJ.santaMarketMinZ, JJ.santaMarketSize, ZJ, cJ)
    }
    const wJ = "secretSantaDistrictEntered",
      LJ = "data-here";
    class AJ {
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
      update(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = performance.now(),
          WJ = 100 / JJ.santaMarketSize,
          PJ = 4 + .008 * Math.min(1e3, nJ - this.lastAt),
          xJ = Math.hypot(ZJ - this.lastLeft, cJ - this.lastTop) > PJ * WJ;
        this.lastLeft = ZJ, this.lastTop = cJ, this.lastAt = nJ;
        const FJ = xJ ? -1 : this.here,
          iJ = function(JJ, ZJ, cJ, eJ, sJ) {
            if (JJ >= 0) {
              const ZJ = 100 / 3,
                nJ = JJ % 3 * ZJ,
                WJ = Math.floor(JJ / 3) * ZJ;
              if (cJ >= nJ - sJ && cJ <= nJ + ZJ + sJ && eJ >= WJ - sJ && eJ <= WJ + ZJ + sJ) return JJ
            }
            return ZJ
          }(FJ, eJ, ZJ, cJ, 1.5 * WJ);
        if (iJ !== this.here) {
          var hJ, SJ;
          this.here = iJ;
          const ZJ = JJ.santaMarketDistricts[iJ];
          FJ >= 0 && nJ - (null !== (hJ = this.bannerAt[iJ]) && void 0 !== hJ ? hJ : -1 / 0) >= 8e3 ? (this.bannerAt[iJ] = nJ, this.bannerSeq++, this.setBanner({
            key: ZJ,
            seq: this.bannerSeq,
            at: nJ
          })) : (null === (SJ = this.getBanner()) || void 0 === SJ ? void 0 : SJ.key) !== ZJ && this.setBanner(null)
        }
        var RJ, CJ;
        this.here !== this.drawnHere && (null === (RJ = this.drawnCell) || void 0 === RJ || RJ.removeAttribute(LJ), this.drawnCell = sJ.querySelector(`[data-district="${this.here}"]`), null === (CJ = this.drawnCell) || void 0 === CJ || CJ.setAttribute(LJ, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(JJ) {
        null === JJ && null === this.banner || (this.banner = JJ, tJ.j.ph(wJ, JJ))
      }
    }
    class bJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = JJ, this.minSpanMs = ZJ, this.element = null, this.animation = null
      }
      bind(JJ, ZJ, cJ) {
        this.element = JJ, this.run(ZJ, cJ)
      }
      run(JJ) {
        var ZJ;
        let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (ZJ = this.animation) || void 0 === ZJ || ZJ.cancel(), this.animation = null, !this.element || null === JJ) return;
        const eJ = Math.max(1, cJ, this.minSpanMs),
          sJ = eJ - cJ,
          nJ = JJ => Math.max(0, Math.min(1, JJ / eJ));
        this.animation = this.element.animate([this.at(nJ(Math.max(0, JJ) + sJ)), this.at(nJ(sJ))], {
          duration: Math.max(1, JJ),
          fill: "forwards"
        })
      }
    }

    function EJ() {
      return new bJ((JJ => ({
        opacity: .5 + .5 * JJ
      })), 5e3)
    }
    class HJ {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(JJ, ZJ, cJ) {
        var eJ, sJ;
        this.forgetOldRoundTrips(JJ);
        const nJ = JJ - this.lastPressAt;
        if (this.lastPressAt = JJ, nJ < this.quietMs() || this.awaitingTimedOut(JJ) || "idle" !== this.state || cJ || JJ < this.cooldownUntil || null === ZJ) return 0;
        const WJ = Math.max(0, ZJ.awaySpeed) * ((null !== (eJ = this.averageRoundTrip) && void 0 !== eJ ? eJ : 300) / 1e3);
        return ZJ.distance + WJ > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = JJ, this.ownRing = !0, this.faded = !1, 500 + (null !== (sJ = this.averageRoundTrip) && void 0 !== sJ ? sJ : 0))
      }
      turnedAway(JJ, ZJ, cJ) {
        if (!this.mayTurnAway(JJ)) return !1;
        const eJ = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(ZJ <= 40 + (eJ >= cJ ? 180 : 180 * Math.asin(eJ / cJ) / Math.PI) && cJ <= 5 + Math.max(.5, eJ)) && (this.faded = !0, !0)
      }
      mayTurnAway(JJ) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && JJ - this.predictedAt <= 350
      }
      yh(JJ, ZJ, cJ) {
        const eJ = ZJ > 0 || !cJ,
          sJ = "predicted" === this.state;
        return cJ && (this.cooldownUntil = JJ + 1e3), eJ && sJ ? this.learnRoundTrip(JJ, JJ - this.predictedAt) : eJ && this.awaitingTimedOut(JJ) && (this.timedOutPressAt = null), ZJ > 0 ? (this.state = "confirmed", sJ ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: ZJ
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !cJ ? null : {
          kind: "end",
          done: cJ
        })
      }
      expired(JJ) {
        var ZJ;
        return !("predicted" !== this.state || JJ - this.predictedAt < 1200 + (null !== (ZJ = this.averageRoundTrip) && void 0 !== ZJ ? ZJ : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(JJ, JJ - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var JJ;
        const ZJ = this.recentRoundTrips.reduce(((JJ, ZJ) => {
          let {
            ms: cJ
          } = ZJ;
          return Math.max(JJ, cJ)
        }), null !== (JJ = this.averageRoundTrip) && void 0 !== JJ ? JJ : 0);
        return Math.max(300, ZJ > 0 ? 1.5 * ZJ + 300 : 1e3)
      }
      awaitingTimedOut(JJ) {
        return null !== this.timedOutPressAt && JJ - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(JJ) {
        for (; this.recentRoundTrips.length > 0 && JJ - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(JJ, ZJ) {
        const cJ = Math.min(2e3, Math.max(0, ZJ));
        this.averageRoundTrip = null === this.averageRoundTrip ? cJ : this.averageRoundTrip + .3 * (cJ - this.averageRoundTrip), this.recentRoundTrips.push({
          at: JJ,
          ms: cJ
        })
      }
    }
    const aJ = "secretSantaHudChanged",
      vJ = "SecretSantaHudShown",
      zJ = "SecretSantaMatchOrFinish",
      QJ = "SecretSantaNaughtyLock",
      VJ = ["Wrapping", "Naughty", "Cancelled"],
      GJ = {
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
    class kJ {
      constructor(JJ) {
        this.onWrapStart = JJ, this.view = GJ, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new bJ((JJ => ({
          strokeDashoffset: 1 - JJ
        }))), this.targetGlow = EJ(), this.circleFade = EJ(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new HJ, this.district = new AJ, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = JJ => {
          this.map = JJ, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = JJ => {
          this.arrow = JJ, this.drawnArrow = ""
        }, this.bindCountdown = JJ => {
          this.countdown.bind(JJ, this.hintMsLeft())
        }, this.bindTargetGlow = JJ => {
          this.targetGlow.bind(JJ, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = JJ => {
          this.circleFade.bind(JJ, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = JJ => {
          var ZJ;
          this.stopRing(), this.ring = JJ, this.ringFill = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.querySelector(".SecretSantaRingFill")) && void 0 !== ZJ ? ZJ : null;
          const cJ = this.view.naughtyEndsAt - performance.now();
          JJ && cJ > 0 && this.runRing("Naughty", cJ)
        }, this.bindFlash = JJ => {
          var ZJ;
          null === (ZJ = this.flashAnimation) || void 0 === ZJ || ZJ.cancel(), this.flashAnimation = null, this.flash = JJ
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(JJ) {
        this.district.reset(), this.ph({
          ...this.view,
          market: JJ,
          bells: 0
        })
      }
      receiveBells(JJ) {
        JJ !== this.view.bells && this.ph({
          ...this.view,
          bells: JJ
        })
      }
      receiveHint(JJ) {
        const ZJ = this.view.hint,
          cJ = dJ(this.view.nextHintAt, performance.now() + JJ.santaHintNextInMs, 1e3),
          eJ = cJ > this.view.nextHintAt,
          sJ = !ZJ || ZJ.santaHintContract !== JJ.santaHintContract || ZJ.santaHintDistrict !== JJ.santaHintDistrict || ZJ.santaHintCircleX !== JJ.santaHintCircleX || ZJ.santaHintCircleZ !== JJ.santaHintCircleZ,
          nJ = "hunting" === JJ.santaHintState && (eJ || sJ) ? this.view.pulse + 1 : this.view.pulse;
        nJ !== this.view.pulse && (this.targetFreshAt = performance.now()), this.ph({
          ...this.view,
          hint: JJ,
          nextHintAt: cJ,
          pulse: nJ
        }), this.restartCountdown()
      }
      receiveStatus(JJ) {
        var ZJ, cJ;
        const eJ = performance.now(),
          sJ = dJ(this.view.endsAt, eJ + JJ.santaStatusMsLeft),
          nJ = JJ.santaStatusNaughtyMs > 0 ? dJ(this.view.naughtyEndsAt, eJ + JJ.santaStatusNaughtyMs) : 0,
          WJ = 0 !== nJ && 0 === this.view.naughtyEndsAt,
          PJ = null !== (ZJ = JJ.santaStatusTreeLitInMs) && void 0 !== ZJ ? ZJ : null,
          xJ = null === PJ ? 0 : dJ(this.view.treeLitAt, eJ + PJ);
        this.ph({
          ...this.view,
          status: JJ,
          endsAt: sJ,
          naughtyEndsAt: nJ,
          treeLitAt: xJ,
          shown: JJ.santaStatusMsLeft > 0
        }), this.scheduleEnd(sJ - eJ), WJ ? this.runRing("Naughty", JJ.santaStatusNaughtyMs) : 0 === nJ && null !== (cJ = this.ring) && void 0 !== cJ && cJ.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(JJ, ZJ) {
        if (!this.view.shown) return !1;
        const cJ = this.wrap.press(JJ, ZJ, this.view.naughtyEndsAt > JJ);
        return cJ > 0 && this.startWrapRing(Math.max(1, cJ - (performance.now() - JJ))), cJ > 0
      }
      aimAtWrap(JJ, ZJ) {
        const cJ = performance.now();
        return this.wrap.turnedAway(cJ, JJ, ZJ) && this.endWrapRing(!1), this.wrap.mayTurnAway(cJ)
      }
      receiveWrap(JJ, ZJ) {
        const cJ = this.wrap.yh(performance.now(), JJ, ZJ);
        "start" === (null === cJ || void 0 === cJ ? void 0 : cJ.kind) ? this.startWrapRing(cJ.ms): "end" === (null === cJ || void 0 === cJ ? void 0 : cJ.kind) && (cJ.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(cJ.done))
      }
      snowBlink() {
        var JJ, ZJ, cJ;
        null === (JJ = this.flashAnimation) || void 0 === JJ || JJ.cancel();
        this.flashAnimation = null !== (ZJ = null === (cJ = this.flash) || void 0 === cJ ? void 0 : cJ.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== ZJ ? ZJ : null
      }
      frame(JJ, ZJ) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: cJ,
          hint: eJ
        } = this.view;
        if (!this.view.shown || !cJ || !ZJ || !this.arrow || !this.map) return;
        const [sJ, nJ] = jJ(cJ, ZJ[0], ZJ[2]), WJ = Math.min(100, Math.max(0, sJ)), PJ = Math.min(100, Math.max(0, nJ)), xJ = Math.min(95, Math.max(5, WJ)), FJ = Math.min(95, Math.max(5, PJ)), iJ = Math.round(180 * function(JJ) {
          return JJ - gJ.e
        }(JJ) / Math.PI), hJ = `${xJ.toFixed(1)}% ${FJ.toFixed(1)}% ${iJ}`;
        hJ !== this.drawnArrow && (this.drawnArrow = hJ, this.arrow.style.left = `${xJ.toFixed(1)}%`, this.arrow.style.top = `${FJ.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${iJ}deg)`), this.district.update(cJ, WJ, PJ, IJ(cJ, ZJ[0], ZJ[2]), this.map);
        const SJ = "hunting" === (null === eJ || void 0 === eJ ? void 0 : eJ.santaHintState) ? eJ : null,
          RJ = null !== SJ && function(JJ, ZJ) {
            let [cJ, , eJ] = ZJ;
            const {
              santaHintCircleX: sJ,
              santaHintCircleZ: nJ,
              santaHintCircleR: WJ
            } = JJ;
            return null !== sJ && null !== nJ && WJ > 0 && Math.hypot(cJ - sJ, eJ - nJ) <= WJ
          }(SJ, ZJ);
        RJ !== this.drawnInCircle && (this.drawnInCircle = RJ, this.map.toggleAttribute("data-in-circle", RJ))
      }
      dispose() {
        var JJ;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(zJ), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (JJ = this.flashAnimation) || void 0 === JJ || JJ.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), document.body.classList.remove(vJ, QJ), this.view = GJ
      }
      ph(JJ) {
        this.view = JJ, document.body.classList.toggle(vJ, JJ.shown), document.body.classList.toggle(QJ, JJ.shown && 0 !== JJ.naughtyEndsAt), JJ.shown && (this.clearFinishEnd(), document.body.classList.add(zJ)), tJ.j.ph(aJ, JJ, !0)
      }
      scheduleEnd(JJ) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.ph({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(zJ)
          }), 13e3)
        }), JJ)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var JJ;
        return "hunting" === (null === (JJ = this.view.hint) || void 0 === JJ ? void 0 : JJ.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const JJ = this.hintMsLeft();
        this.countdown.run(JJ), this.targetGlow.run(JJ, this.targetFadeMs()), this.circleFade.run(JJ, this.targetFadeMs())
      }
      runRing(JJ, ZJ) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(JJ);
        const [cJ, eJ] = "Wrapping" === JJ ? [qJ, 0] : [0, qJ], sJ = [{
          strokeDashoffset: cJ
        }, {
          strokeDashoffset: eJ
        }], nJ = this.ringFill.animate(sJ, {
          duration: ZJ,
          fill: "forwards"
        });
        this.ringAnimation = nJ, "Naughty" === JJ && (nJ.onfinish = () => {
          this.ringAnimation === nJ && this.stopRing()
        })
      }
      startWrapRing(JJ) {
        this.runRing("Wrapping", JJ), this.onWrapStart()
      }
      endWrapRing(JJ) {
        const ZJ = this.ring;
        if (null === ZJ || void 0 === ZJ || !ZJ.classList.contains("Wrapping")) return;
        var cJ, eJ;
        JJ ? null === (cJ = this.ringAnimation) || void 0 === cJ || cJ.finish() : null === (eJ = this.ringAnimation) || void 0 === eJ || eJ.pause();
        ZJ.classList.toggle("Cancelled", !JJ);
        const sJ = ZJ.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: JJ ? 1.6 : .8
        }], {
          duration: JJ ? 350 : 300,
          easing: JJ ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = sJ, sJ.onfinish = () => {
          this.ringEndAnimation === sJ && this.stopRing()
        }
      }
      stopRing() {
        var JJ, ZJ, cJ;
        null === (JJ = this.ringAnimation) || void 0 === JJ || JJ.cancel(), null === (ZJ = this.ringEndAnimation) || void 0 === ZJ || ZJ.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (cJ = this.ring) || void 0 === cJ || cJ.classList.remove(...VJ)
      }
    }

    function dJ(JJ, ZJ) {
      return 0 === JJ || ZJ - JJ > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? ZJ : Math.min(JJ, ZJ)
    }
    var MJ = cJ(1317);
    const YJ = "secretSantaControlsShown",
      uJ = (0, nJ.memo)((function(JJ) {
        let {
          controller: ZJ
        } = JJ;
        const {
          isTouchScreen: cJ
        } = (0, FJ.n)(["isTouchScreen"]), eJ = (0, iJ.s)(), {
          t: sJ
        } = (0, SJ.y)(), WJ = (0, CJ.h)(aJ, ZJ.getView()).shown, PJ = (0, RJ.n)(), [tJ] = (0, nJ.useState)((() => {
          var JJ;
          return null !== (JJ = hJ.k.getItem(YJ)) && void 0 !== JJ ? JJ : 0
        })), [gJ, pJ] = (0, nJ.useState)(tJ >= 2), [qJ, jJ] = (0, nJ.useState)(!1), IJ = (0, nJ.useRef)(!1), wJ = !gJ && qJ && WJ && (!cJ || eJ);
        return (0, nJ.useEffect)((() => {
          if (!WJ || qJ || gJ) return;
          const JJ = setTimeout((() => {
            jJ(!0)
          }), 15500);
          return () => {
            clearTimeout(JJ)
          }
        }), [WJ, qJ, gJ]), (0, nJ.useEffect)((() => {
          !wJ || PJ || IJ.current || (IJ.current = !0, hJ.k.setItem(YJ, tJ + 1))
        }), [wJ, PJ, tJ]), (0, RJ.o)(wJ ? "secretSanta" : null, PJ, (() => {
          pJ(!0)
        })), wJ ? (0, MJ.jsxs)("div", {
          className: xJ()("ControlsTutorialDiv", {
            Covered: PJ
          }),
          children: [(0, MJ.jsx)(RJ.k, {}), (0, MJ.jsx)(RJ.e, {
            header: "Jump",
            noaAction: "jump"
          }), (0, MJ.jsx)(RJ.e, {
            header: sJ("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), eJ && (0, MJ.jsx)(RJ.e, {
            header: sJ("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var OJ = cJ(38177),
      KJ = cJ(4731),
      lJ = cJ(38239),
      NJ = cJ(1125),
      yJ = cJ(1409),
      DJ = cJ(38197);
    const BJ = (0, nJ.memo)((function(JJ) {
      let {
        controller: ZJ,
        naughtyEndsAt: cJ
      } = JJ;
      return (0, MJ.jsxs)("div", {
        ref: ZJ.bindRing,
        className: "SecretSantaRing",
        children: [(0, MJ.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, MJ.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, MJ.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: qJ,
              strokeDashoffset: qJ
            }
          })]
        }), cJ > 0 && (0, MJ.jsx)(rJ, {
          endsAt: cJ
        })]
      })
    }));

    function rJ(JJ) {
      let {
        endsAt: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, SJ.y)(), eJ = (0, DJ.h)(ZJ);
      return eJ <= 0 ? null : (0, MJ.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, MJ.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, MJ.jsx)(yJ.e, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", cJ("secretSantaHud:naughty")]
        }), (0, MJ.jsx)("span", {
          children: cJ("secretSantaHud:naughtyWait", {
            seconds: eJ
          })
        })]
      })
    }
    const mJ = "user-magnifying-glass",
      fJ = "tree-christmas",
      XJ = {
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

    function UJ(JJ) {
      return JJ && XJ[JJ] || "snowflake"
    }
    const TJ = "SecretSantaDistrictBanner",
      oJ = {
        animationDuration: "2200ms"
      },
      JZ = (0, nJ.memo)((function(JJ) {
        let {
          controller: ZJ
        } = JJ;
        const {
          t: cJ
        } = (0, SJ.y)(), eJ = (0, CJ.h)(wJ, ZJ.district.getBanner());
        return eJ ? (0, MJ.jsxs)("div", {
          className: xJ()(TJ, `District-${eJ.key}`),
          style: oJ,
          children: [(0, MJ.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, MJ.jsx)(yJ.e, {
              name: UJ(eJ.key)
            })
          }), cJ(`secretSantaHud:district_${eJ.key}`)]
        }, eJ.seq) : null
      }));
    var ZZ = cJ(2132),
      cZ = cJ(1294);
    const eZ = "\x01",
      sZ = "\x02";

    function nZ(JJ) {
      let {
        scarf: ZJ,
        className: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, SJ.y)();
      return (0, MJ.jsxs)("span", {
        className: xJ()("SecretSantaScarf", `Scarf-${ZJ}`, cJ),
        children: [(0, MJ.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), eJ(`secretSantaHud:scarfName_${ZJ}`)]
      })
    }
    const WZ = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function PZ(JJ) {
      let {
        hat: ZJ,
        className: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, SJ.y)();
      return (0, MJ.jsxs)("span", {
        className: xJ()("SecretSantaHat", `Hat-${ZJ}`, cJ),
        children: [(0, MJ.jsx)(yJ.e, {
          name: WZ[ZJ]
        }), " ", eJ(`secretSantaHud:hatName_${ZJ}`)]
      })
    }

    function xZ(JJ) {
      let {
        scarf: ZJ,
        hat: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, SJ.y)();
      return (0, MJ.jsx)(MJ.Fragment, {
        children: FZ(eJ("secretSantaHud:lookName", {
          scarf: eZ,
          hat: sZ
        }), (0, MJ.jsx)(nZ, {
          scarf: ZJ
        }), (0, MJ.jsx)(PZ, {
          hat: cJ
        }))
      })
    }

    function FZ(JJ) {
      for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
      const sJ = [];
      return JJ.split(eZ).forEach(((JJ, ZJ) => {
        ZJ > 0 && sJ.push(cJ[0]), JJ.split(sZ).forEach(((JJ, ZJ) => {
          ZJ > 0 && sJ.push(cJ[1]), sJ.push(JJ)
        }))
      })), sJ.map(((JJ, ZJ) => (0, MJ.jsx)(nJ.Fragment, {
        children: JJ
      }, ZJ)))
    }
    const iZ = {
        circle: {
          icon: mJ,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: fJ,
          text: "secretSantaHud:targetLit"
        }
      },
      hZ = (0, nJ.memo)((function(JJ) {
        var ZJ, cJ, eJ;
        let {
          controller: sJ,
          market: WJ,
          hint: PJ,
          nextHintAt: FJ,
          pulse: iJ
        } = JJ;
        const {
          t: hJ
        } = (0, SJ.y)(), RJ = (0, ZZ.g)("hiddenPlayerNames"), CJ = null !== (ZJ = null === PJ || void 0 === PJ ? void 0 : PJ.santaHintState) && void 0 !== ZJ ? ZJ : "none", tJ = null !== (cJ = null === PJ || void 0 === PJ ? void 0 : PJ.santaHintTargetName) && void 0 !== cJ ? cJ : null, gJ = null !== tJ && (0, MJ.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, cZ.f)(tJ, RJ)
        }), pJ = "hunting" === CJ && null !== PJ, qJ = pJ && !0 === PJ.santaHintTreeLit, jJ = function(JJ, ZJ) {
          const [cJ, eJ] = (0, nJ.useState)(null);
          ZJ && (null === cJ || void 0 === cJ ? void 0 : cJ.contract) !== JJ && eJ({
            contract: JJ,
            until: performance.now() + 8e3
          });
          const sJ = (null === cJ || void 0 === cJ ? void 0 : cJ.contract) === JJ ? cJ.until : 0,
            WJ = (0, DJ.h)(sJ);
          0 !== sJ && 0 === WJ && eJ({
            contract: JJ,
            until: 0
          });
          return ZJ && WJ > 0
        }(null !== (eJ = null === PJ || void 0 === PJ ? void 0 : PJ.santaHintContract) && void 0 !== eJ ? eJ : 0, pJ && PJ.santaHintCircleR > 0 && !qJ);
        let IJ, wJ = `${CJ}-${null!==tJ&&void 0!==tJ?tJ:""}`;
        if (PJ && "none" !== CJ && gJ)
          if ("lost" === CJ) IJ = (0, MJ.jsxs)(MJ.Fragment, {
            children: [(0, MJ.jsx)(yJ.e, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", FZ(hJ("secretSantaHud:lostLine", {
              name: eZ
            }), gJ)]
          });
          else if (null !== PJ.santaHintScarf) {
          var LJ, AJ;
          wJ += `-scarf-${PJ.santaHintScarf}-${null!==(LJ=PJ.santaHintHat)&&void 0!==LJ?LJ:""}`, IJ = FZ(hJ("secretSantaHud:lookingFor", {
            name: eZ,
            clue: sZ
          }), gJ, (0, MJ.jsx)(RZ, {
            scarf: PJ.santaHintScarf,
            hat: null !== (AJ = PJ.santaHintHat) && void 0 !== AJ ? AJ : null
          }))
        } else {
          const JJ = null === WJ || void 0 === WJ ? void 0 : WJ.santaMarketDistricts[PJ.santaHintDistrict];
          wJ += `-district-${null!==JJ&&void 0!==JJ?JJ:"?"}`, IJ = FZ(hJ("secretSantaHud:findIn", {
            name: eZ,
            district: sZ
          }), gJ, (0, MJ.jsxs)("span", {
            className: xJ()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== JJ && `District-${JJ}`),
            children: [(0, MJ.jsx)(yJ.e, {
              name: UJ(JJ)
            }), " ", void 0 !== JJ ? hJ(`secretSantaHud:district_${JJ}`) : "?"]
          }))
        } else IJ = hJ("secretSantaHud:finding");
        const [bJ, EJ] = (0, nJ.useState)({
          key: wJ,
          pulse: iJ
        });
        bJ.key !== wJ && EJ({
          key: wJ,
          pulse: iJ
        });
        const HJ = bJ.key === wJ && iJ !== bJ.pulse;
        return (0, MJ.jsxs)("div", {
          className: xJ()("SecretSantaTarget", `State-${CJ}`),
          children: [IJ, "hunting" === CJ && (0, MJ.jsxs)(MJ.Fragment, {
            children: [(0, MJ.jsx)(SZ, {
              controller: sJ,
              nextHintAt: FJ,
              note: qJ ? "lit" : jJ ? "circle" : null
            }), HJ && (0, MJ.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, iJ)]
          })]
        }, wJ)
      }));

    function SZ(JJ) {
      let {
        controller: ZJ,
        nextHintAt: cJ,
        note: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, SJ.y)(), WJ = (0, DJ.h)(cJ), [PJ, xJ] = (0, nJ.useState)(null), [FJ, iJ] = (0, nJ.useState)(null);
      (0, nJ.useLayoutEffect)((() => {
        if (!PJ) return;
        const JJ = () => {
          const JJ = PJ.offsetWidth,
            ZJ = PJ.offsetHeight;
          iJ((cJ => cJ && cJ.width === JJ && cJ.height === ZJ ? cJ : {
            width: JJ,
            height: ZJ
          }))
        };
        JJ();
        const ZJ = new ResizeObserver(JJ);
        return ZJ.observe(PJ), () => {
          ZJ.disconnect()
        }
      }), [PJ]);
      return (0, MJ.jsxs)(MJ.Fragment, {
        children: [(0, MJ.jsx)("div", {
          ref: xJ,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: FJ && FJ.width > 8 && FJ.height > 8 && (0, MJ.jsx)("svg", {
            viewBox: `0 0 ${FJ.width} ${FJ.height}`,
            children: (0, MJ.jsx)("path", {
              ref: ZJ.bindCountdown,
              d: `M${FJ.width/2} 2H${FJ.width-2}V${FJ.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === eJ ? (0, MJ.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, MJ.jsx)(yJ.e, {
            name: "arrows-rotate"
          }), " ", sJ("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, WJ)
          })]
        }) : (0, MJ.jsx)(CZ, {
          kind: eJ
        }, eJ)]
      })
    }

    function RZ(JJ) {
      let {
        scarf: ZJ,
        hat: cJ
      } = JJ;
      return (0, MJ.jsxs)(MJ.Fragment, {
        children: [(0, MJ.jsx)(nZ, {
          scarf: ZJ,
          className: "SecretSantaClueChip"
        }), null !== cJ && (0, MJ.jsxs)(MJ.Fragment, {
          children: [(0, MJ.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, MJ.jsx)(PZ, {
            hat: cJ,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function CZ(JJ) {
      let {
        kind: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, SJ.y)(), {
        icon: eJ,
        text: sJ
      } = iZ[ZJ];
      return (0, MJ.jsxs)("div", {
        className: xJ()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${ZJ}`),
        children: [(0, MJ.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, MJ.jsx)(yJ.e, {
            name: eJ
          })
        }), " ", cJ(sJ)]
      })
    }

    function tZ(JJ) {
      let {
        litAt: ZJ,
        hunters: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, SJ.y)(), sJ = (0, DJ.h)(ZJ);
      return (0, MJ.jsxs)("span", {
        className: xJ()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: sJ <= 0
        }),
        children: [(0, MJ.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, MJ.jsx)(yJ.e, {
            name: fJ
          })
        }), " ", sJ > 0 ? eJ("secretSantaHud:treeLightsOn", {
          seconds: sJ
        }) : eJ(cJ > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function gZ(JJ) {
      let {
        on: ZJ
      } = JJ;
      return (0, MJ.jsx)("span", {
        className: xJ()("SecretSantaTreeLightString", {
          On: ZJ
        }),
        "aria-hidden": "true"
      })
    }
    const pZ = (0, nJ.memo)((function(JJ) {
      var ZJ, cJ;
      let {
        controller: eJ,
        market: nJ,
        hint: WJ,
        pulse: PJ,
        treeLightsOn: FJ
      } = JJ;
      const {
        t: iJ
      } = (0, SJ.y)(), hJ = null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.santaHintState) && void 0 !== ZJ ? ZJ : "none", RJ = "hunting" === hJ && WJ ? WJ.santaHintDistrict : -1, CJ = null !== (cJ = null === nJ || void 0 === nJ ? void 0 : nJ.santaMarketDistricts) && void 0 !== cJ ? cJ : sJ, tJ = "hunting" === hJ && nJ && WJ ? function(JJ, ZJ) {
        const {
          santaHintCircleX: cJ,
          santaHintCircleZ: eJ,
          santaHintCircleR: sJ,
          santaHintContract: nJ
        } = ZJ;
        if (null === cJ || null === eJ || sJ <= 0) return null;
        const [WJ, PJ] = jJ(JJ, cJ, eJ), xJ = 200 * sJ / JJ.santaMarketSize, FJ = qZ(WJ), iJ = Math.sqrt(Math.max(0, (xJ / 2) ** 2 - (FJ - WJ) ** 2)), hJ = qZ(PJ - iJ >= 9 ? PJ - iJ : PJ + iJ);
        return {
          left: WJ,
          top: PJ,
          size: xJ,
          contract: nJ,
          badgeLeft: FJ,
          badgeTop: hJ
        }
      }(nJ, WJ) : null;
      return (0, MJ.jsxs)("div", {
        ref: eJ.bindMap,
        className: xJ()("SecretSantaMinimap", `State-${hJ}`, {
          WithCircle: null !== tJ
        }),
        children: [(0, MJ.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, MJ.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: CJ.map(((JJ, ZJ) => (0, MJ.jsxs)("div", {
            className: xJ()("SecretSantaDistrict", `District-${JJ}`, {
              Target: ZJ === RJ
            }),
            "data-district": ZJ,
            children: [(0, MJ.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, MJ.jsx)(yJ.e, {
                name: UJ(JJ)
              })
            }), (0, MJ.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: iJ(`secretSantaHud:district_${JJ}`)
            }), "greatTree" === JJ && (0, MJ.jsx)(gZ, {
              on: FJ
            })]
          }, JJ)))
        }), RJ >= 0 && (0, MJ.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: RJ % 3 * (100 / 3) + "%",
            top: Math.floor(RJ / 3) * (100 / 3) + "%"
          },
          children: [(0, MJ.jsx)("div", {
            ref: eJ.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, MJ.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, PJ)]
        }), tJ && (0, MJ.jsxs)("div", {
          ref: eJ.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, MJ.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${tJ.left}%`,
              top: `${tJ.top}%`,
              width: `${tJ.size}%`,
              height: `${tJ.size}%`
            }
          }, tJ.contract), (0, MJ.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${tJ.badgeLeft}%`,
              top: `${tJ.badgeTop}%`
            },
            children: (0, MJ.jsx)(yJ.e, {
              name: mJ
            })
          }, `badge-${tJ.contract}`)]
        }), (0, MJ.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, MJ.jsx)("div", {
            ref: eJ.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, MJ.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, MJ.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, MJ.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, MJ.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === hJ && (0, MJ.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, MJ.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, MJ.jsx)(yJ.e, {
              name: "snowflake"
            })
          }), (0, MJ.jsx)("span", {
            className: "SmallTextBold",
            children: iJ("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function qZ(JJ) {
      return Math.min(91, Math.max(9, JJ))
    }

    function jZ(JJ) {
      let {
        bells: ZJ
      } = JJ;
      return (0, MJ.jsx)("div", {
        className: xJ()("SecretSantaFrost", `Bells-${ZJ}`),
        "aria-hidden": "true",
        children: (0, MJ.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function IZ(JJ) {
      let {
        bells: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, SJ.y)();
      return (0, MJ.jsxs)("span", {
        className: xJ()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${ZJ}`),
        children: [(0, MJ.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, MJ.jsx)(yJ.e, {
            name: "bell"
          })
        }), " ", cJ(2 === ZJ ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function wZ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, CJ.h)(aJ, ZJ.getView());
      return (0, MJ.jsxs)(MJ.Fragment, {
        children: [cJ.shown && (0, MJ.jsx)(jZ, {
          bells: cJ.bells
        }), (0, MJ.jsx)("div", {
          ref: ZJ.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, MJ.jsx)(BJ, {
          controller: ZJ,
          naughtyEndsAt: cJ.naughtyEndsAt
        }), cJ.shown && (0, MJ.jsxs)(MJ.Fragment, {
          children: [(0, MJ.jsx)(aZ, {
            controller: ZJ,
            status: cJ.status,
            endsAt: cJ.endsAt,
            bells: cJ.bells,
            treeLitAt: cJ.treeLitAt
          }), (0, MJ.jsx)(LZ, {
            controller: ZJ,
            market: cJ.market,
            hint: cJ.hint,
            pulse: cJ.pulse,
            treeLightsOn: 0 !== cJ.treeLitAt
          }), (0, MJ.jsx)(OJ.g, {
            children: (0, MJ.jsx)(hZ, {
              controller: ZJ,
              market: cJ.market,
              hint: cJ.hint,
              nextHintAt: cJ.nextHintAt,
              pulse: cJ.pulse
            })
          })]
        })]
      })
    }

    function LZ(JJ) {
      let {
        controller: ZJ,
        market: cJ,
        hint: eJ,
        pulse: sJ,
        treeLightsOn: WJ
      } = JJ;
      const [PJ, xJ] = (0, nJ.useState)(null);
      return (0, KJ.m)(PJ, AZ), (0, MJ.jsx)("div", {
        ref: xJ,
        className: "SecretSantaMapPanel",
        children: (0, MJ.jsx)(pZ, {
          controller: ZJ,
          market: cJ,
          hint: eJ,
          pulse: sJ,
          treeLightsOn: WJ
        })
      })
    }

    function AZ(JJ) {
      const ZJ = () => {
        const ZJ = JJ.getBoundingClientRect();
        let cJ = 0;
        for (const JJ of HZ()) JJ.left < ZJ.right && JJ.right > ZJ.left && (cJ = Math.max(cJ, JJ.bottom));
        const eJ = (0, KJ.i)(ZJ.left, ZJ.right, cJ);
        bZ(JJ, "--ss-map-top", cJ + 6), bZ(JJ, "--ss-map-bottom", null === eJ ? null : (0, KJ.f)(JJ) - eJ + 6)
      };
      ZJ();
      const cJ = EZ(ZJ);
      return {
        layout: ZJ,
        clear: () => {
          cJ(), JJ.style.removeProperty("--ss-map-top"), JJ.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function bZ(JJ, ZJ, cJ) {
      const eJ = null === cJ ? "" : `${Math.ceil(cJ)}px`;
      JJ.style.getPropertyValue(ZJ) !== eJ && JJ.style.setProperty(ZJ, eJ)
    }

    function EZ(JJ) {
      const ZJ = document.querySelector(`.${lJ.i}`),
        cJ = new ResizeObserver(JJ);
      for (const nJ of [document.querySelector(`.${lJ.h}`), ZJ]) nJ && cJ.observe(nJ);
      const eJ = new MutationObserver(JJ),
        sJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.querySelector(".TopRightElementsRight");
      return sJ && eJ.observe(sJ, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        cJ.disconnect(), eJ.disconnect()
      }
    }

    function HZ() {
      const JJ = `.${lJ.i}`,
        ZJ = document.querySelectorAll(`.${lJ.h}, ${JJ} .TopRightIcon:not(.TopRightTray *), ${JJ} .CondensedSocialBarInner`);
      return Array.from(ZJ, (JJ => JJ.getBoundingClientRect())).filter((JJ => JJ.width > 0 && JJ.height > 0))
    }
    const aZ = (0, nJ.memo)((function(JJ) {
      let {
        controller: ZJ,
        status: cJ,
        endsAt: eJ,
        bells: sJ,
        treeLitAt: WJ
      } = JJ;
      const {
        t: PJ
      } = (0, SJ.y)(), [xJ, FJ] = (0, nJ.useState)(null);
      return function(JJ) {
        (0, nJ.useLayoutEffect)((() => {
          if (!JJ) return;
          const ZJ = document.documentElement;
          let cJ = 0,
            eJ = window.innerWidth;
          const sJ = () => {
              JJ.style.removeProperty("top");
              const eJ = HZ(),
                sJ = Array.from(JJ.children).filter((JJ => JJ instanceof HTMLElement && !JJ.classList.contains(TJ))),
                nJ = JJ.getBoundingClientRect(),
                WJ = sJ.map((JJ => {
                  const ZJ = nJ.left + JJ.offsetLeft,
                    cJ = nJ.top + JJ.offsetTop;
                  return {
                    left: ZJ,
                    right: ZJ + JJ.offsetWidth,
                    top: cJ,
                    bottom: cJ + JJ.offsetHeight
                  }
                }));
              let PJ = 0;
              for (let JJ = 0; JJ < eJ.length; JJ++) {
                let JJ = PJ;
                for (const ZJ of WJ)
                  for (const cJ of eJ) {
                    ZJ.left < cJ.right + lJ.e && ZJ.right > cJ.left - lJ.e && ZJ.top + PJ < cJ.bottom + 4 && ZJ.bottom + PJ > cJ.top && (JJ = Math.max(JJ, Math.ceil(cJ.bottom + 4 - ZJ.top)))
                  }
                if (JJ === PJ) break;
                PJ = JJ
              }
              PJ > 0 && (JJ.style.top = `${JJ.getBoundingClientRect().top+PJ}px`);
              const xJ = Math.max(0, ...WJ.map((JJ => JJ.bottom - nJ.top)));
              (0, NJ.f)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (cJ = Math.max(cJ, Math.ceil(JJ.getBoundingClientRect().top + xJ)), ZJ.style.setProperty("--ss-top-bar-bottom", `${cJ}px`))
            },
            nJ = () => {
              window.innerWidth !== eJ && (eJ = window.innerWidth, cJ = 0), sJ()
            };
          sJ();
          const WJ = new ResizeObserver(sJ);
          WJ.observe(JJ);
          const PJ = EZ(sJ),
            xJ = new MutationObserver((JJ => {
              JJ.some((JJ => {
                const ZJ = JJ.target instanceof Element ? JJ.target : JJ.target.parentElement;
                return !(null !== ZJ && void 0 !== ZJ && ZJ.closest(".SecretSantaClock"))
              })) && sJ()
            }));
          xJ.observe(JJ, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const FJ = new MutationObserver((JJ => {
              JJ.some((JJ => JJ.target instanceof Element && JJ.target.classList.contains("Chat"))) && sJ()
            })),
            iJ = document.querySelector(".TopLeftElements");
          return iJ && FJ.observe(iJ, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", nJ), () => {
            WJ.disconnect(), PJ(), xJ.disconnect(), FJ.disconnect(), window.removeEventListener("resize", nJ), ZJ.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [JJ])
      }(xJ), (0, MJ.jsxs)("div", {
        ref: FJ,
        className: "SecretSantaTop",
        children: [(0, MJ.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, MJ.jsx)(vZ, {
            endsAt: eJ
          }), cJ && (0, MJ.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, MJ.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, MJ.jsx)(yJ.e, {
                name: "star"
              }), " ", cJ.santaStatusPoints]
            }, cJ.santaStatusPoints), (0, MJ.jsx)("span", {
              className: "SecretSantaRank",
              children: PJ("secretSantaHud:rank", {
                rank: cJ.santaStatusRank,
                players: cJ.santaStatusPlayers
              })
            })]
          })]
        }), cJ && (0, MJ.jsx)(zZ, {
          status: cJ,
          bells: sJ,
          treeLitAt: WJ
        }), (0, MJ.jsx)(JZ, {
          controller: ZJ
        })]
      })
    }));

    function vZ(JJ) {
      let {
        endsAt: ZJ
      } = JJ;
      const cJ = (0, DJ.h)(ZJ);
      return 0 === ZJ ? (0, MJ.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, MJ.jsxs)("span", {
        className: xJ()("SecretSantaClock", {
          Urgent: cJ <= 30
        }),
        children: [(0, MJ.jsx)(yJ.e, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, DJ.c)(cJ)]
      })
    }
    const zZ = (0, nJ.memo)((function(JJ) {
      let {
        status: ZJ,
        bells: cJ,
        treeLitAt: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, SJ.y)(), nJ = Math.min(2, Math.max(0, ZJ.santaStatusHunters)), WJ = ZJ.santaStatusScarf, PJ = (0, MJ.jsx)(xZ, {
        scarf: WJ,
        hat: ZJ.santaStatusHat
      });
      let xJ = (0, MJ.jsx)("span", {
        children: FZ(sJ("secretSantaHud:youWearLook", {
          look: eZ
        }), PJ)
      });
      if (ZJ.santaStatusKnown) {
        const JJ = ZJ.santaStatusHatKnown ? FZ(sJ("secretSantaHud:spottedLook", {
          look: eZ
        }), PJ) : FZ(sJ("secretSantaHud:spottedScarf", {
          scarf: eZ
        }), (0, MJ.jsx)(nZ, {
          scarf: WJ
        }));
        xJ = (0, MJ.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, MJ.jsx)(yJ.e, {
            name: "eye"
          }), " ", JJ]
        })
      }
      let FJ = null;
      return 0 !== eJ ? FJ = (0, MJ.jsx)(tZ, {
        litAt: eJ,
        hunters: nJ
      }) : 0 !== cJ ? FJ = (0, MJ.jsx)(IZ, {
        bells: cJ
      }) : nJ > 0 && (FJ = (0, MJ.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, MJ.jsx)(yJ.e, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", sJ(1 === nJ ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, MJ.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [FJ, xJ]
      }, nJ)
    }));
    var QZ = cJ(3034);
    const VZ = [226, 36, 52],
      GZ = [246, 250, 255],
      kZ = [168, 214, 255],
      dZ = [24, 24, 28],
      MZ = [44, 44, 50],
      YZ = [112, 112, 122],
      uZ = [255, 112, 36];

    function OZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [JJ[0], JJ[1], JJ[2], cJ],
        maxColor: [ZJ[0], ZJ[1], ZJ[2], cJ]
      }, {
        timeFraction: 1,
        minColor: [JJ[0], JJ[1], JJ[2], 0],
        maxColor: [ZJ[0], ZJ[1], ZJ[2], 0]
      }]
    }

    function KZ(JJ, ZJ, cJ) {
      let [eJ, sJ, nJ] = JJ;
      return {
        pos1: [eJ - ZJ, sJ, nJ - ZJ],
        pos2: [eJ + ZJ, sJ + cJ, nJ + ZJ]
      }
    }

    function lZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const cJ = .45 * ZJ;
      return [{
        texture: "square_particle",
        ...KZ(JJ, cJ, 1.4 * ZJ),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * ZJ,
        maxSize: .34 * ZJ,
        manualEmitCount: Math.round(26 * ZJ),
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
        colorGradients: OZ(MZ, YZ, .95),
        hideDist: 48,
        blendMode: QZ.g.Standard
      }, {
        texture: "square_particle",
        ...KZ(JJ, .6 * cJ, 1.2 * ZJ),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * ZJ),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [dZ[0], dZ[1], dZ[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [dZ[0], dZ[1], dZ[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: QZ.g.Standard
      }, {
        texture: "glint",
        ...KZ(JJ, .7 * cJ, 1.2 * ZJ),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * ZJ),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: OZ(uZ, VZ),
        hideDist: 48,
        blendMode: QZ.g.Add
      }]
    }

    function NZ(JJ, ZJ) {
      return {
        texture: "glint",
        ...KZ(JJ, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: ZJ,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: OZ(GZ, kZ),
        hideDist: 16,
        blendMode: QZ.g.Add
      }
    }
    var yZ = cJ(80);
    const DZ = "harp_pling",
      BZ = "cloth1",
      rZ = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      mZ = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      fZ = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      XZ = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      UZ = "keysJingle",
      TZ = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function oZ(JJ, ZJ) {
      return 1 === ZJ ? JJ : {
        ...JJ,
        manualEmitCount: Math.max(1, Math.round(JJ.manualEmitCount * ZJ))
      }
    }
    class Jc {
      constructor(JJ, ZJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, yZ.isMobile)() ? .6 : 1, JJ.preloadSounds([DZ, UZ, BZ])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(JJ) {
        const ZJ = this.hint;
        this.hint = JJ, "none" !== JJ.santaHintState && (ZJ && ZJ.santaHintContract === JJ.santaHintContract ? null === ZJ.santaHintScarf && null !== JJ.santaHintScarf ? this.play(mZ) : null === ZJ.santaHintHat && null !== JJ.santaHintHat && this.play(fZ) : this.play(rZ))
      }
      receiveStatus(JJ) {
        (JJ.santaStatusKnown && !this.spotted || JJ.santaStatusHatKnown && !this.hatSpotted) && this.play(XZ), this.spotted = JJ.santaStatusKnown, this.hatSpotted = JJ.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, BZ, .5, 1.2)
      }
      setBells(JJ) {
        const ZJ = TZ[JJ];
        this.layers.forEach(((JJ, cJ) => {
          var eJ;
          const [sJ, nJ] = null !== (eJ = ZJ[cJ]) && void 0 !== eJ ? eJ : [0, JJ.rate];
          var WJ;
          (0 === sJ && JJ.target > 0 && JJ.sound && this.stopLater(JJ), JJ.target = sJ, sJ > 0 && nJ !== JJ.rate) && (JJ.rate = nJ, null === (WJ = JJ.sound) || void 0 === WJ || WJ.rate(nJ))
        }))
      }
      receiveFx(JJ) {
        let {
          santaFxKind: ZJ,
          santaFxAt: cJ
        } = JJ;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === ZJ) cJ && this.burst(lZ(cJ));
          else if ("toTunnel" === ZJ) this.later(300, (() => {
          const [JJ, ZJ, cJ] = this.ahead();
          this.burst([NZ([JJ, ZJ - 1, cJ], 36)])
        }));
        else {
          const [JJ, ZJ, cJ] = this.ahead();
          this.burst(lZ([JJ, ZJ - .6, cJ], .8))
        }
      }
      frame(JJ) {
        const {
          cameraPosition: ZJ,
          cameraDirection: cJ
        } = JJ;
        this.camera[0] = ZJ[0], this.camera[1] = ZJ[1], this.camera[2] = ZJ[2], this.look[0] = cJ[0], this.look[1] = cJ[1], this.look[2] = cJ[2];
        const eJ = performance.now(),
          sJ = Math.min(.1, (eJ - (this.lastFrameAt || eJ)) / 1e3);
        this.lastFrameAt = eJ;
        for (const WJ of this.layers) {
          if (0 === WJ.volume && 0 === WJ.target && !WJ.sound) continue;
          WJ.target > 0 && !WJ.sound && (WJ.sound = this.api.playSound(this.localPlayerId, UZ, 0, WJ.rate, void 0, !0));
          const JJ = (WJ.target > WJ.volume ? 3 : 1.2) * sJ;
          var nJ;
          if (WJ.volume = WJ.target > WJ.volume ? Math.min(WJ.target, WJ.volume + JJ) : Math.max(WJ.target, WJ.volume - JJ), WJ.volume <= 0 && 0 === WJ.target) this.silence(WJ);
          else null === (nJ = WJ.sound) || void 0 === nJ || nJ.setRelativeVolume(WJ.volume)
        }
      }
      dispose() {
        for (const JJ of this.timers) window.clearTimeout(JJ);
        this.timers.clear();
        for (const JJ of this.layers) JJ.target = 0, this.silence(JJ)
      }
      silence(JJ) {
        var ZJ;
        null === (ZJ = JJ.sound) || void 0 === ZJ || ZJ.stop(), JJ.sound = null, JJ.volume = 0
      }
      stopLater(JJ) {
        const ZJ = JJ.sound,
          cJ = window.setTimeout((() => {
            this.timers.delete(cJ), JJ.sound === ZJ && 0 === JJ.target && this.silence(JJ)
          }), JJ.volume / 1.2 * 1e3 + 150);
        this.timers.add(cJ)
      }
      ahead() {
        const [JJ, ZJ, cJ] = this.camera, [eJ, sJ, nJ] = this.look;
        return [JJ + 1.8 * eJ, ZJ + 1.8 * sJ - .35, cJ + 1.8 * nJ]
      }
      later(JJ, ZJ) {
        const cJ = window.setTimeout((() => {
          this.timers.delete(cJ), ZJ()
        }), JJ);
        this.timers.add(cJ)
      }
      play(JJ) {
        for (const [ZJ, cJ, eJ] of JJ) 0 === ZJ ? this.api.playSound(this.localPlayerId, DZ, cJ, eJ) : this.later(ZJ, (() => {
          this.api.playSound(this.localPlayerId, DZ, cJ, eJ)
        }))
      }
      burst(JJ) {
        for (const ZJ of JJ) this.api.playParticleEffect(oZ(ZJ, this.particleShare))
      }
    }
    class Zc {
      constructor(JJ) {
        this.api = JJ, this.wait = null
      }
      yh(JJ) {
        const ZJ = performance.now();
        this.wait = {
          min: JJ.santaFlyoverMin,
          max: JJ.santaFlyoverMax,
          start: JJ.santaFlyoverStart,
          until: ZJ + JJ.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: ZJ
        }
      }
      frame(JJ) {
        const ZJ = this.wait;
        if (!ZJ) return;
        const cJ = performance.now(),
          eJ = cJ - ZJ.lastFrameAt;
        ZJ.lastFrameAt = cJ, cJ > ZJ.until ? this.wait = null : null !== ZJ.loadedAt ? (ZJ.settledFrames = eJ <= 60 ? ZJ.settledFrames + 1 : 0, ZJ.settledFrames >= 6 && cJ - ZJ.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : JJ && this.isLoaded(ZJ, JJ) && (ZJ.loadedAt = cJ)
      }
      isLoaded(JJ, ZJ) {
        let {
          min: cJ,
          max: sJ,
          start: nJ
        } = JJ;
        if (ZJ[0] < cJ[0] || ZJ[0] > sJ[0] || ZJ[2] < cJ[2] || ZJ[2] > sJ[2]) return !1;
        const WJ = eJ.h.kh,
          PJ = JJ => JJ.map((JJ => Math.floor(JJ / WJ))),
          xJ = [PJ(ZJ), PJ(nJ)],
          [FJ, iJ] = [PJ(cJ), PJ(sJ)];
        for (let eJ = FJ[0]; eJ <= iJ[0]; eJ++)
          for (let JJ = FJ[1]; JJ <= iJ[1]; JJ++)
            for (let ZJ = FJ[2]; ZJ <= iJ[2]; ZJ++) {
              if (xJ.some((cJ => {
                  let [sJ, nJ, WJ] = cJ;
                  return (eJ - sJ) ** 2 + (JJ - nJ) ** 2 + (ZJ - WJ) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(eJ * WJ, JJ * WJ, ZJ * WJ)) return !1
            }
        return !0
      }
    }
    var cc = cJ(40468),
      ec = cJ(1332),
      sc = cJ(40090);
    class nc {
      constructor(JJ) {
        this.api = JJ, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Eh()
        }), 5e3), this.pacer = new sc.b({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Eh()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.Eh())
        })), this.Eh()
      }
      resend() {
        this.sent = null, this.Eh()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Eh() {
        var JJ, ZJ;
        const cJ = null !== (JJ = null === (ZJ = (0, ec.N)().gameRender()) || void 0 === ZJ ? void 0 : ZJ.canvas.width) && void 0 !== JJ ? JJ : 0;
        if (cJ <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const eJ = window.innerWidth / window.innerHeight,
          sJ = (0, cc.e)(cJ),
          nJ = this.sent;
        nJ && Math.abs(eJ / nJ.aspect - 1) < .02 && Math.abs(sJ / nJ.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: eJ,
          tagScale: sJ
        }, this.api.sendCommand(`santaView ${Math.round(1e3*eJ)} ${Math.round(1e3*sJ)}`)) : this.heldBack = !0)
      }
    }
    var Wc = cJ(40764);
    const Pc = [20, 9, 20],
      xc = [8, 12],
      Fc = .3,
      ic = [.05, .13],
      hc = {
        kind: "smokePuff"
      },
      Sc = [245, 250, 255],
      Rc = {
        tS: 900,
        perS: 80
      },
      Cc = {
        tS: 360,
        perS: 34
      };
    class tc {
      constructor(JJ) {
        this.api = JJ, this.tier = (0, yZ.isMobile)() ? Cc : Rc, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(JJ) {
        const ZJ = performance.now(),
          cJ = 0 === this.lastMs ? 0 : Math.min(ZJ - this.lastMs, 250) / 1e3;
        if (this.lastMs = ZJ, !this.api.particlesEnabled()) return void this.dispose();
        const eJ = Math.hypot(JJ[0] - this.last[0], JJ[1] - this.last[1], JJ[2] - this.last[2]) > 20;
        if (this.last[0] = JJ[0], this.last[1] = JJ[1], this.last[2] = JJ[2], eJ && this.dispose(), (eJ || ZJ >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = ZJ + 250, this.roofed = this.hasRoof(JJ)), this.roofed) return void(this.budget = 0);
        const sJ = this.at;
        let nJ;
        sJ[0] = JJ[0], sJ[1] = JJ[1] + 7, sJ[2] = JJ[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * cJ, this.tier.perS / 4), nJ = Math.floor(this.budget), this.budget -= nJ) : (this.system = this.api.createParticles(this.opts(), {
          pos: sJ,
          half: Pc
        }), nJ = Math.floor(this.tier.tS / 2)), nJ > 0 && (this.system.moveTo(sJ, Pc), this.system.emit(nJ))
      }
      dispose() {
        var JJ;
        null === (JJ = this.system) || void 0 === JJ || JJ.dispose(), this.system = null
      }
      hasRoof(JJ) {
        let [ZJ, cJ, eJ] = JJ;
        const sJ = Math.floor(ZJ),
          nJ = Math.floor(eJ);
        let WJ = 0;
        for (let PJ = Math.floor(cJ) + 1; PJ <= Math.floor(cJ) + 16; PJ++)
          if (WJ = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sJ, PJ, nJ)) ? WJ + 1 : 0, WJ >= 4) return !0;
        return !1
      }
      opts() {
        const [JJ, ZJ, cJ] = Sc;
        return {
          texture: hc,
          tS: this.tier.tS,
          minLifeTime: xc[0] / Wc.c,
          maxLifeTime: xc[1] / Wc.c,
          minEmitPower: 1.1 * Wc.c * .8,
          maxEmitPower: 1.1 * Wc.c * 1.2,
          minSize: ic[0],
          maxSize: ic[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Fc, -1, Fc],
          colorGradients: [{
            timeFraction: 0,
            minColor: [JJ, ZJ, cJ, 0]
          }, {
            timeFraction: .12,
            minColor: [JJ, ZJ, cJ, .9]
          }, {
            timeFraction: .85,
            minColor: [JJ, ZJ, cJ, .9]
          }, {
            timeFraction: 1,
            minColor: [JJ, ZJ, cJ, 0]
          }],
          blendMode: QZ.g.Standard
        }
      }
    }
    var gc = cJ(38154);
    const pc = [{
        icon: "eyes",
        key: "secretSantaHud:introSantas"
      }, {
        icon: "gift",
        key: "secretSantaHud:introFind"
      }, {
        icon: "coins",
        key: "secretSantaHud:introCoal"
      }],
      qc = (0, nJ.memo)((function() {
        const {
          t: JJ
        } = (0, SJ.y)();
        return (0, MJ.jsxs)("div", {
          className: "SecretSantaIntroLines",
          children: [(0, MJ.jsxs)("div", {
            className: "SecretSantaIntroHeadline",
            children: [(0, MJ.jsx)(yJ.e, {
              name: "user-secret"
            }), (0, MJ.jsx)("span", {
              children: JJ("secretSantaHud:introHeadline")
            })]
          }), pc.map((ZJ => {
            let {
              icon: cJ,
              key: eJ
            } = ZJ;
            return (0, MJ.jsxs)("div", {
              className: "SecretSantaIntroLine",
              children: [(0, MJ.jsx)(yJ.e, {
                name: cJ,
                fixedWidth: !0
              }), (0, MJ.jsx)("span", {
                children: JJ(eJ)
              })]
            }, eJ)
          }))]
        })
      })),
      jc = (0, nJ.memo)((function(JJ) {
        let {
          controller: ZJ
        } = JJ;
        return (0, MJ.jsx)("div", {
          ref: ZJ.bindIntro,
          className: "SecretSantaIntro",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, MJ.jsx)("div", {
            className: "SecretSantaIntroCard",
            children: (0, MJ.jsx)(qc, {})
          })
        })
      })),
      Ic = "secretSantaIntroShown";
    class wc {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.shownAt = null, this.drawn = -1, this.intro = null, this.introUntil = 0, this.drawnIntro = null, this.bind = JJ => {
          this.element = JJ, this.drawn = -1
        }, this.bindIntro = JJ => {
          this.intro = JJ, this.drawnIntro = null
        }
      }
      receiveFlyover(JJ) {
        this.armedUntil = performance.now() + JJ + 3e3
      }
      frame(JJ) {
        const ZJ = performance.now(),
          cJ = this.snowAlpha(ZJ);
        if (this.drawIntro(ZJ, cJ), cJ <= 0) return null !== this.shownAt && (ZJ < this.armedUntil && this.startIntro(ZJ), this.armedUntil = 0), this.shownAt = null, void this.draw(0);
        if (null === this.shownAt) {
          if (cJ < 1 || JJ && ZJ >= this.armedUntil) return void this.draw(0);
          this.shownAt = ZJ
        }
        this.draw(Math.min(1, (ZJ - this.shownAt) / 300) * cJ)
      }
      startIntro(JJ) {
        var ZJ;
        const cJ = null !== (ZJ = hJ.k.getItem(Ic)) && void 0 !== ZJ ? ZJ : 0;
        hJ.k.setItem(Ic, cJ + 1), this.introUntil = JJ + (cJ < 3 ? 4900 : 3e3)
      }
      drawIntro(JJ, ZJ) {
        0 !== this.introUntil && (JJ >= this.introUntil || ZJ > 0) && (this.introUntil = 0);
        const cJ = 0 !== this.introUntil;
        this.intro && cJ !== this.drawnIntro && (this.drawnIntro = cJ, this.intro.classList.toggle("Shown", cJ))
      }
      snowAlpha(JJ) {
        var ZJ, cJ, eJ, sJ;
        (null === (ZJ = this.fade) || void 0 === ZJ || !ZJ.isConnected) && JJ - this.fadeLookedAt >= 250 && (this.fadeLookedAt = JJ, this.fade = document.querySelector(`[${gc.b}]`));
        const nJ = null === (cJ = this.fade) || void 0 === cJ ? void 0 : cJ.style;
        if (!nJ || "none" === nJ.display) return 0;
        const WJ = null !== (eJ = null === (sJ = nJ.backgroundColor.match(/\d+/g)) || void 0 === sJ ? void 0 : sJ.slice(0, 3).map(Number)) && void 0 !== eJ ? eJ : [];
        return 3 === WJ.length && WJ.every((JJ => JJ >= 200)) && Number(nJ.opacity) || 0
      }
      draw(JJ) {
        const ZJ = Math.round(100 * JJ) / 100;
        this.element && ZJ !== this.drawn && (this.drawn = ZJ, this.element.style.opacity = String(ZJ), this.element.style.display = ZJ > 0 ? "flex" : "none")
      }
    }
    const Lc = (0, nJ.memo)((function(JJ) {
        let {
          controller: ZJ
        } = JJ;
        const {
          t: cJ
        } = (0, SJ.y)();
        return (0, MJ.jsx)("div", {
          ref: ZJ.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, MJ.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, MJ.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, MJ.jsx)(yJ.e, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), cJ("secretSantaHud:titleName")]
            }), (0, MJ.jsx)(qc, {})]
          })
        })
      })),
      Ac = "SecretSantaMode",
      bc = eJ.h.Ip * eJ.h.playerEyeToHeightRatio;

    function Ec(JJ) {
      document.body.classList.toggle("SecretSantaPodium", JJ)
    }
    const Hc = function(JJ, ZJ, cJ, eJ) {
      let {
        localPlayerId: sJ
      } = eJ;
      const PJ = new kJ((() => {
          var JJ;
          null === (JJ = tJ) || void 0 === JJ || JJ.wrapStarted()
        })),
        xJ = new wc,
        FJ = [0, 0, 0];
      let iJ = null;
      const hJ = [0, 0, 0],
        SJ = [0, 0, 0];
      let RJ = null,
        CJ = null,
        tJ = null,
        gJ = null,
        pJ = null,
        qJ = null,
        jJ = null;
      const IJ = JJ => {
          RJ && null !== JJ && JJ !== sJ && !jJ && (jJ = {
            target: JJ,
            at: performance.now(),
            first: null
          })
        },
        wJ = (JJ, ZJ) => {
          jJ = null, PJ.pressGift(JJ.at, ZJ) && (iJ = JJ.target)
        },
        LJ = (JJ, ZJ) => {
          if (null === iJ) return;
          if (!JJ.readDrawnPosition(iJ, hJ)) return void(iJ = null);
          SJ[0] = ZJ[0], SJ[1] = ZJ[1] + bc, SJ[2] = ZJ[2];
          const cJ = Math.hypot(hJ[0] - ZJ[0], hJ[1] - ZJ[1], hJ[2] - ZJ[2]);
          PJ.aimAtWrap(function(JJ, ZJ, cJ) {
            const eJ = cJ[0] - JJ[0],
              sJ = cJ[2] - JJ[2],
              nJ = Math.hypot(ZJ[0], ZJ[2]);
            let WJ = JJ[1];
            const PJ = nJ > 0 ? (eJ * ZJ[0] + sJ * ZJ[2]) / nJ : 0;
            PJ > 0 && (WJ += ZJ[1] / nJ * PJ), WJ = Math.max(cJ[1], Math.min(cJ[1] + 1.8, WJ));
            const xJ = [eJ, WJ - JJ[1], sJ],
              FJ = Math.hypot(xJ[0], xJ[1], xJ[2]),
              iJ = Math.hypot(ZJ[0], ZJ[1], ZJ[2]);
            if (0 === FJ || 0 === iJ) return 0;
            const hJ = (xJ[0] * ZJ[0] + xJ[1] * ZJ[1] + xJ[2] * ZJ[2]) / (FJ * iJ);
            return 180 * Math.acos(Math.max(-1, Math.min(1, hJ))) / Math.PI
          }(SJ, JJ.getActionRay().direction, hJ), cJ) || (iJ = null)
        },
        AJ = (JJ, ZJ, cJ) => {
          const eJ = [0, 0, 0];
          cJ && JJ.readDrawnPosition(ZJ.target, eJ) ? ZJ.first ? wJ(ZJ, function(JJ, ZJ, cJ, eJ) {
            const sJ = cJ[0] - JJ[0],
              nJ = cJ[1] - JJ[1],
              WJ = cJ[2] - JJ[2],
              PJ = Math.hypot(sJ, nJ, WJ);
            return 0 === PJ || eJ <= 0 ? {
              distance: PJ,
              awaySpeed: 0
            } : {
              distance: PJ,
              awaySpeed: (sJ * (cJ[0] - ZJ[0]) + nJ * (cJ[1] - ZJ[1]) + WJ * (cJ[2] - ZJ[2])) / PJ / eJ
            }
          }(cJ, ZJ.first.pos, eJ, (performance.now() - ZJ.first.at) / 1e3)) : ZJ.first = {
            pos: eJ,
            at: performance.now()
          } : wJ(ZJ, null)
        };
      return {
        onCreate: JJ => {
          RJ = JJ, document.body.classList.add(Ac), tJ = new Jc(JJ, sJ), gJ = new tc(JJ), pJ = new Zc(JJ), qJ = new nc(JJ), CJ = (0, WJ.P)((0, nJ.createElement)(nJ.Fragment, null, (0, nJ.createElement)(wZ, {
            controller: PJ
          }), (0, nJ.createElement)(uJ, {
            controller: PJ
          }), (0, nJ.createElement)(Lc, {
            controller: xJ
          }), (0, nJ.createElement)(jc, {
            controller: xJ
          })))
        },
        onClose: () => {
          var JJ, ZJ, cJ, eJ;
          document.body.classList.remove(Ac), Ec(!1), null === (JJ = CJ) || void 0 === JJ || JJ(), CJ = null, PJ.dispose(), null === (ZJ = tJ) || void 0 === ZJ || ZJ.dispose(), tJ = null, null === (cJ = gJ) || void 0 === cJ || cJ.dispose(), gJ = null, pJ = null, null === (eJ = qJ) || void 0 === eJ || eJ.dispose(), qJ = null, RJ = null
        },
        onPlayerAltAction: (JJ, ZJ, cJ, eJ, sJ, nJ) => {
          IJ(nJ)
        },
        onPlayerAttackEntity: (JJ, ZJ) => {
          IJ(ZJ)
        },
        onAfterRender: (JJ, ZJ) => {
          var cJ, eJ, nJ, WJ;
          const iJ = null !== (cJ = RJ) && void 0 !== cJ && cJ.readDrawnPosition(sJ, FJ) ? FJ : null;
          jJ && RJ && AJ(RJ, jJ, iJ), RJ && iJ && LJ(RJ, iJ), PJ.frame(ZJ.cameraHeading, iJ), null === (eJ = tJ) || void 0 === eJ || eJ.frame(ZJ), null === (nJ = gJ) || void 0 === nJ || nJ.onAfterRender(ZJ.cameraPosition), null === (WJ = pJ) || void 0 === WJ || WJ.frame(iJ), xJ.frame(PJ.getView().shown)
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          var cJ;
          if ("secretSantaHint" === JJ) PJ.receiveHint(ZJ), null === (cJ = tJ) || void 0 === cJ || cJ.receiveHint(ZJ);
          else if ("secretSantaStatus" === JJ) {
            var eJ;
            PJ.receiveStatus(ZJ), null === (eJ = tJ) || void 0 === eJ || eJ.receiveStatus(ZJ)
          } else if ("secretSantaWrap" === JJ) {
            jJ && wJ(jJ, null);
            const {
              santaWrapMs: JJ,
              santaWrapDone: cJ
            } = ZJ;
            PJ.receiveWrap(JJ, cJ)
          } else if ("secretSantaMarket" === JJ) {
            var sJ;
            null === (sJ = tJ) || void 0 === sJ || sJ.reset(), PJ.receiveMarket(ZJ)
          } else if ("secretSantaBells" === JJ) {
            var nJ;
            const {
              santaBellsLevel: JJ
            } = ZJ;
            PJ.receiveBells(JJ), null === (nJ = tJ) || void 0 === nJ || nJ.setBells(JJ)
          } else if ("secretSantaFx" === JJ) {
            var WJ;
            const JJ = ZJ;
            "toTunnel" === JJ.santaFxKind && PJ.snowBlink(), null === (WJ = tJ) || void 0 === WJ || WJ.receiveFx(JJ)
          } else if ("secretSantaFlyover" === JJ) {
            var FJ;
            null === (FJ = pJ) || void 0 === FJ || FJ.yh(ZJ), xJ.receiveFlyover(ZJ.santaFlyoverWaitMs)
          } else if ("secretSantaPodium" === JJ) {
            const {
              santaPodiumShown: JJ
            } = ZJ;
            var iJ;
            if (Ec(JJ), !JJ) null === (iJ = qJ) || void 0 === iJ || iJ.resend()
          }
        }
      }
    }
  },
  40043: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      e: () => sJ
    });
    var eJ = cJ(378);
    const sJ = (0, eJ.Pb)([0, 0, -1]),
      nJ = [{
        name: "S",
        bearing: (0, eJ.Pb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, eJ.Pb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sJ
      }, {
        name: "W",
        bearing: (0, eJ.Pb)([1, 0, 0])
      }]
  },
  40035: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(40043);

    function sJ(JJ, ZJ, cJ) {
      return [100 * (cJ.mapMaxX - JJ) / (cJ.mapMaxX - cJ.mapMinX), 100 * (ZJ - cJ.mapMinZ) / (cJ.mapMaxZ - cJ.mapMinZ)]
    }

    function nJ(JJ, ZJ, cJ, nJ) {
      const [WJ, PJ] = sJ(JJ, ZJ, nJ), xJ = eJ.e - cJ;
      return {
        rotation: xJ,
        transform: `rotate(${xJ}rad) translate(-${WJ}%, -${PJ}%)`
      }
    }
  },
  40764: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => eJ,
      f: () => nJ
    });
    const eJ = 1 / .6,
      sJ = {
        kind: "smokePuff"
      };
    class nJ {
      constructor(JJ, ZJ, cJ) {
        this.style = JJ, this.tS = ZJ, this.half = cJ, this.particles = null, this.lastFrame = -1
      }
      emit(JJ, ZJ, cJ) {
        let nJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return cJ !== this.lastFrame && (this.lastFrame = cJ, this.particles || (this.particles = JJ.createParticles(function(JJ, ZJ) {
          const [
            [cJ, nJ, WJ],
            [PJ, xJ, FJ]
          ] = JJ.colours;
          return {
            texture: JJ.soft ? sJ : "square_particle",
            tS: ZJ,
            minLifeTime: JJ.life[0] / eJ,
            maxLifeTime: JJ.life[1] / eJ,
            minEmitPower: JJ.power[0] * eJ,
            maxEmitPower: JJ.power[1] * eJ,
            minSize: JJ.size[0],
            maxSize: JJ.size[1],
            emitRate: 0,
            gravity: [0, JJ.lift * eJ * eJ, 0],
            dir1: [-JJ.spread, 1, -JJ.spread],
            dir2: [JJ.spread, 1, JJ.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cJ, nJ, WJ, JJ.alpha],
              maxColor: [PJ, xJ, FJ, JJ.alpha]
            }, {
              timeFraction: 1,
              minColor: [cJ, nJ, WJ, 0],
              maxColor: [PJ, xJ, FJ, 0]
            }],
            blendMode: JJ.blendMode
          }
        }(this.style, this.tS), {
          pos: ZJ,
          half: this.half
        })), this.particles.moveTo(ZJ, this.half), this.particles.emit(nJ), !0)
      }
      dispose() {
        var JJ;
        null === (JJ = this.particles) || void 0 === JJ || JJ.stop(), this.particles = null
      }
    }
  },
  40468: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    const eJ = 1400,
      sJ = .45;

    function nJ(JJ) {
      return JJ < eJ ? Math.pow(eJ / JJ, sJ) : 1
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);