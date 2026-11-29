export const id = 28;
export const ids = [28];
export const modules = {
  38128: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      c: () => bX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(35490),
      aX = CX(3483),
      nX = CX(3490),
      AX = CX(9891),
      oX = CX(1585),
      iX = CX(58),
      LX = CX(82),
      cX = CX(1373);

    function dX() {
      var XX;
      return (0, oX.d)(aX.f, (0, aX.v)()), (0, cX.jsx)(cX.Fragment, {
        children: null === (XX = (0, aX.v)()) || void 0 === XX ? void 0 : XX.content
      })
    }

    function hX(XX) {
      var RX;
      let {
        show: CX
      } = XX;
      (0, oX.d)(aX.f, (0, aX.v)());
      const LX = null === (RX = (0, aX.v)()) || void 0 === RX ? void 0 : RX.menu;
      return (0, iX.useEffect)((() => {
        var XX;
        CX || (null === LX || void 0 === LX || null === (XX = LX.onClose) || void 0 === XX || XX.call(LX), (0, nX.r)())
      }), [CX, LX]), (0, iX.useEffect)((() => CX ? (0, AX.e)(nX.A, nX.f) : void 0), [CX]), (0, cX.jsx)(fX.d, {
        showing: CX,
        globallyUniqueKey: "clientGameMenu",
        children: null === LX || void 0 === LX ? void 0 : LX.content
      })
    }
    const PX = new Map,
      GX = new Set;

    function NX(XX, RX) {
      RX ? PX.set(XX, RX) : PX.delete(XX);
      for (const CX of GX) CX()
    }

    function eX(XX) {
      let {
        placement: RX = "bottom"
      } = XX;
      const CX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const XX = CX.current;
        return NX(RX, XX), () => {
          PX.get(RX) === XX && NX(RX, null)
        }
      }), [RX]), (0, cX.jsx)("div", {
        ref: CX,
        id: `clientGameHud-${RX}`,
        style: {
          display: "contents"
        }
      })
    }

    function bX(XX) {
      let {
        children: RX,
        placement: CX = "bottom"
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => {
        var XX;
        return null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null
      }));
      return (0, iX.useEffect)((() => {
        const XX = () => {
          var XX;
          aX(null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null)
        };
        return GX.add(XX), XX(), () => {
          GX.delete(XX)
        }
      }), [CX]), fX ? (0, LX.createPortal)(RX, fX) : null
    }
  },
  38040: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => pX,
      g: () => WX,
      i: () => ZX,
      k: () => SX,
      m: () => zX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(4334),
      oX = CX(381),
      iX = CX(3460),
      LX = CX(27),
      cX = CX(2165),
      dX = CX(34),
      hX = CX(2188),
      PX = CX(23),
      GX = CX(2204),
      NX = CX(1539),
      eX = CX(10016),
      bX = CX(2225),
      QX = CX(1275),
      TX = CX(38044),
      uX = CX(1373);
    const jX = 7e3;

    function SX() {
      const {
        loadingOverlayVisible: XX,
        openInGameMenuName: RX,
        openEverythingMenuName: CX
      } = (0, PX.n)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]);
      return XX || null !== RX || null !== CX
    }

    function zX(XX, RX, CX) {
      const aX = (0, fX.useRef)(CX);
      aX.current = CX;
      const nX = (0, fX.useRef)({
        card: XX,
        ms: 0
      });
      (0, fX.useEffect)((() => {
        if (RX || null === XX) return;
        nX.current.card !== XX && (nX.current = {
          card: XX,
          ms: 0
        });
        const CX = nX.current,
          fX = performance.now(),
          AX = setTimeout((() => {
            aX.current()
          }), jX - CX.ms);
        return () => {
          clearTimeout(AX), CX.ms += performance.now() - fX
        }
      }), [RX, XX])
    }
    const WX = (0, fX.memo)((function() {
      const {
        isTouchScreen: XX
      } = (0, PX.n)(["isTouchScreen"]), RX = (0, NX.D)();
      (0, AX.b)();
      const CX = (0, iX.k)("showBasicMovementControls"),
        [aX, cX] = (0, fX.useState)("movement"),
        hX = "movement" === aX,
        GX = RX && !1 !== CX;
      (0, fX.useEffect)((() => {
        "padActions" !== aX || GX || cX("done")
      }), [aX, GX]);
      const eX = SX();
      zX("done" === aX ? null : aX, eX, (() => {
        cX("movement" === aX && (0, NX.m)() ? "padActions" : "done")
      }));
      const bX = dX.k.getItem(oX.Pb) > 2,
        QX = (!XX || RX) && hX && !1 !== CX,
        jX = "padActions" === aX && GX,
        WX = (0, fX.useRef)(null);
      (0, TX.i)(!bX && !eX && QX, WX), (0, TX.i)(!bX && !eX && jX);
      const VX = !bX && QX;
      return (0, fX.useEffect)((() => {
        VX && !eX && LX.j.ed("controlsTutorialShown", "movement")
      }), [VX, eX]), bX ? (0, uX.jsx)(BX, {
        showingMovementControls: !1
      }) : (0, uX.jsxs)(uX.Fragment, {
        children: [QX ? (0, uX.jsxs)("div", {
          ref: WX,
          className: nX()("ControlsTutorialDiv", {
            Covered: eX
          }),
          children: [(0, uX.jsx)(ZX, {}), (0, uX.jsx)(pX, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, uX.jsx)(pX, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, jX && (0, uX.jsx)(JX, {
          covered: eX
        }), (0, uX.jsx)(BX, {
          showingMovementControls: "done" !== aX
        })]
      })
    }));

    function ZX() {
      const XX = (0, NX.D)();
      return (0, uX.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, uX.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), XX && (0, uX.jsx)(GX.b, {
          noaAction: "forward"
        }), !XX && (0, uX.jsxs)(uX.Fragment, {
          children: [(0, uX.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, uX.jsx)(GX.b, {
              noaAction: "forward"
            })
          }), (0, uX.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, uX.jsx)(GX.b, {
              noaAction: "left"
            }), (0, uX.jsx)(GX.b, {
              noaAction: "backward"
            }), (0, uX.jsx)(GX.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function JX(XX) {
      let {
        covered: RX
      } = XX;
      const {
        t: CX
      } = (0, QX.E)(), fX = (0, iX.k)("useInventory");
      return (0, uX.jsxs)("div", {
        className: nX()("ControlsTutorialDiv", {
          Covered: RX
        }),
        children: [(0, uX.jsx)(pX, {
          header: CX("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, uX.jsx)(pX, {
          header: CX("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== fX && (0, uX.jsx)(pX, {
          header: CX("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, uX.jsx)(pX, {
          header: CX("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function pX(XX) {
      let {
        header: RX,
        noaAction: CX
      } = XX;
      return (0, uX.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, uX.jsx)("div", {
          className: "KeyHeader",
          children: RX
        }), (0, uX.jsx)(GX.b, {
          noaAction: CX
        })]
      })
    }

    function BX(XX) {
      let {
        showingMovementControls: RX
      } = XX;
      const {
        isTouchScreen: CX
      } = (0, PX.n)(["isTouchScreen"]), aX = (0, NX.D)(), nX = (0, bX.c)("OpenShop"), [AX, oX] = (0, fX.useState)(!1), GX = `SeenShopControls|${(0,hX.g)("connectedGame",(XX=>XX.gameNameWithVariation))}`, QX = () => (!(0, NX.m)() || null !== (0, eX.b)("OpenShop")) && !dX.k.getItem(GX) && cX.d.get("shopInfo") && !RX, TX = () => (oX(!0), dX.k.setItem(GX, !0), (0, NX.m)() || LX.j.ed("showShopTouchTutorial"), setTimeout((() => {
        oX(!1)
      }), 7e3));
      (0, fX.useEffect)((() => {
        let XX;
        const RX = LX.j.subscribe("showShopTutorial", (() => {
          QX() && (XX = TX())
        }));
        return () => {
          clearTimeout(XX), LX.j.unsubscribe(RX)
        }
      }), [RX]);
      const jX = (0, fX.useRef)();
      return (0, iX.h)("currencyAmounts", (XX => {
        if (QX()) {
          let CX = !1;
          const fX = cX.d.get("shopInfo");
          for (const aX in fX) {
            for (const nX in fX[aX].items) {
              var RX;
              const AX = fX[aX].items[nX];
              if (void 0 !== AX.currency && XX[AX.currency] && AX.cost <= XX[AX.currency].amount && (null === (RX = AX.hidden) || void 0 === RX || !RX)) {
                CX = !0;
                break
              }
            }
            if (CX) break
          }
          CX && (jX.current = TX())
        }
      })), (0, fX.useEffect)((() => () => {
        clearTimeout(jX.current)
      }), [RX]), !AX || aX && !nX ? null : (0, uX.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: CX && !aX ? null : (0, uX.jsx)(pX, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  38044: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => iX,
      i: () => oX,
      l: () => LX
    });
    var fX = CX(58);
    const aX = new Set,
      nX = new Set;

    function AX() {
      for (const XX of nX) XX()
    }

    function oX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, fX.useEffect)((() => XX ? function() {
        const XX = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return aX.add(XX), AX(), () => {
          aX.delete(XX) && AX()
        }
      }(RX) : void 0), [XX, RX]), (0, fX.useEffect)((() => {
        XX && AX()
      }), [XX, CX])
    }

    function iX() {
      const XX = [];
      for (const {
          element: CX
        }
        of aX) {
        var RX;
        if (null === CX) return {
          anywhere: !0,
          boxes: []
        };
        const fX = null === (RX = CX.current) || void 0 === RX ? void 0 : RX.getBoundingClientRect();
        fX && fX.width > 0 && XX.push(fX)
      }
      return {
        anywhere: !1,
        boxes: XX
      }
    }

    function LX(XX) {
      return nX.add(XX), () => {
        nX.delete(XX)
      }
    }
  },
  38196: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      g: () => iX,
      k: () => LX,
      m: () => cX,
      p: () => GX
    });
    var fX = CX(58),
      aX = CX(4334),
      nX = CX(3570),
      AX = CX(27);
    const oX = 8,
      iX = "InGameHeaderContainer",
      LX = "TopRightElements";

    function cX(XX) {
      const [RX] = (0, aX.b)(), [CX, nX] = (0, fX.useState)(!1);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const RX = document.querySelector(`.${iX}`),
          CX = document.querySelector(`.${LX}`),
          fX = () => {
            const fX = XX.getBoundingClientRect(),
              aX = RX ? RX.getBoundingClientRect().right : 0,
              AX = CX ? CX.getBoundingClientRect().left : window.innerWidth,
              iX = fX.left < aX + oX,
              LX = fX.right > AX - oX;
            nX(iX || LX)
          };
        fX();
        const aX = new ResizeObserver(fX);
        return aX.observe(XX), RX && aX.observe(RX), CX && aX.observe(CX), () => {
          aX.disconnect()
        }
      }), [XX, RX]), CX
    }
    const dX = `.InGameUi .${iX}`,
      hX = [dX, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PX = 1e3;

    function GX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX,
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aX, iX] = (0, fX.useState)(null);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const fX = new ResizeObserver((() => {
          LX()
        }));
        fX.observe(XX), RX && RX !== XX && fX.observe(RX);
        let aX = [];

        function LX() {
          var nX, AX, LX;
          const cX = XX.getBoundingClientRect(),
            PX = function() {
              const XX = hX.map((XX => document.querySelector(XX))).filter((XX => null !== XX));
              for (const RX of XX) aX.includes(RX) || fX.observe(RX);
              for (const RX of aX) XX.includes(RX) || fX.unobserve(RX);
              return aX = XX, XX
            }(),
            GX = PX.filter((XX => {
              const RX = XX.getBoundingClientRect();
              return RX.width > 0 && RX.height > 0 && cX.left < RX.right + oX && cX.right > RX.left - oX
            }));
          if (0 === GX.length && !CX) return void iX(null);
          const NX = PX.find((XX => XX.matches(dX))),
            eX = Math.max(null !== (nX = null === NX || void 0 === NX ? void 0 : NX.getBoundingClientRect().bottom) && void 0 !== nX ? nX : 0, ...GX.map((XX => XX.getBoundingClientRect().bottom))),
            bX = null !== (AX = null === RX || void 0 === RX || null === (LX = RX.offsetParent) || void 0 === LX ? void 0 : LX.getBoundingClientRect().top) && void 0 !== AX ? AX : 0;
          iX(Math.ceil(eX + oX / 2) - Math.round(bX))
        }
        const cX = setInterval(LX, PX);
        LX(), window.addEventListener("resize", LX);
        const GX = (0, AX.m)(nX.f, LX);
        return () => {
          fX.disconnect(), clearInterval(cX), window.removeEventListener("resize", LX), GX()
        }
      }), [XX, RX, CX]), aX
    }
  },
  38142: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => aX,
      i: () => nX
    });
    var fX = CX(58);

    function aX(XX) {
      return oX(XX, iX)
    }

    function nX(XX) {
      return oX(XX, LX)
    }

    function AX(XX) {
      return `${Math.floor(XX/60)}:${String(XX%60).padStart(2,"0")}`
    }

    function oX(XX, RX) {
      const [, CX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        if (0 === XX) return;
        const fX = window.setInterval((() => {
          const fX = RX(XX);
          CX((RX => (null === RX || void 0 === RX ? void 0 : RX.endsAt) === XX && RX.value === fX ? RX : {
            endsAt: XX,
            value: fX
          }))
        }), 250);
        return () => {
          window.clearInterval(fX)
        }
      }), [XX, RX]), RX(XX)
    }

    function iX(XX) {
      return (XX - performance.now()) / 1e3
    }

    function LX(XX) {
      return Math.max(0, Math.ceil(iX(XX)))
    }
  },
  10016: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX,
      e: () => LX,
      h: () => dX,
      j: () => cX,
      k: () => iX,
      l: () => PX
    });
    var fX = CX(27),
      aX = CX(2234),
      nX = CX(1549),
      AX = CX(1539);
    const oX = XX => {
        var RX, CX;
        return (0, AX.m)() && null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getGlyphForNoaAction(XX)) && void 0 !== RX ? RX : null
      },
      iX = "controllerGlyph:",
      LX = XX => {
        var RX, CX;
        return null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getPadGlyphIconName(XX)) && void 0 !== RX ? RX : `${iX}xbox/${XX}`
      },
      cX = XX => XX.startsWith(iX),
      dX = XX => {
        var RX, CX;
        return cX(XX) && null !== (RX = null === (CX = (0, nX.h)()) || void 0 === CX ? void 0 : CX.getPadGlyphIconUrl(XX)) && void 0 !== RX ? RX : null
      },
      hX = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", AX.e, aX.d, aX.b],
      PX = XX => {
        const RX = hX.map((RX => fX.j.subscribe(RX, XX)));
        return () => {
          for (const XX of RX) fX.j.unsubscribe(XX)
        }
      }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  40117: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    const fX = 4,
      aX = 12e3,
      nX = 1e3;
    class AX {
      constructor() {
        let {
          limit: XX = fX,
          windowMs: RX = aX,
          spacingMs: CX = nX,
          now: AX = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = XX, this.windowMs = RX, this.spacingMs = CX, this.now = AX
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const XX of this.priority) XX.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const XX = this.now();
        this.sent.push(XX), this.lastSentAt = XX, this.schedule(), this.notify()
      }
      addPriority(XX) {
        return this.priority.add(XX), () => {
          this.priority.delete(XX)
        }
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const XX of this.priority)
          if (XX.waiting()) return !0;
        return !1
      }
      prune() {
        const XX = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= XX;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const XX = this.now(),
          RX = this.lastSentAt + this.spacingMs,
          CX = Math.min(RX > XX ? RX : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        CX !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, CX - XX)))
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41304: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => JC
    });
    var fX = CX(210);
    const aX = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var nX = CX(58),
      AX = CX(3483),
      oX = CX(1189),
      iX = CX.n(oX),
      LX = CX(23),
      cX = CX(1539),
      dX = CX(34),
      hX = CX(1275),
      PX = CX(38040),
      GX = CX(1585),
      NX = CX(27);
    var eX = CX(40071),
      bX = CX(40062);
    const QX = 2 * Math.PI * 17;

    function TX(XX, RX, CX) {
      const {
        santaMarketMinX: fX,
        santaMarketMinZ: aX,
        santaMarketSize: nX
      } = XX;
      return (0, bX.b)(RX, CX, {
        mapMinX: fX,
        mapMaxX: fX + nX,
        mapMinZ: aX,
        mapMaxZ: aX + nX
      })
    }

    function uX(XX, RX, CX) {
      return function(XX, RX, CX, fX, aX) {
        const nX = CX / 3,
          AX = XX => Math.min(2, Math.max(0, Math.floor(XX / nX)));
        return 3 * AX(aX - RX) + 2 - AX(fX - XX)
      }(XX.santaMarketMinX, XX.santaMarketMinZ, XX.santaMarketSize, RX, CX)
    }
    const jX = "secretSantaDistrictEntered",
      SX = "data-here";
    class zX {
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
      update(XX, RX, CX, fX, aX) {
        const nX = performance.now(),
          AX = 100 / XX.santaMarketSize,
          oX = 4 + .008 * Math.min(1e3, nX - this.lastAt),
          iX = Math.hypot(RX - this.lastLeft, CX - this.lastTop) > oX * AX;
        this.lastLeft = RX, this.lastTop = CX, this.lastAt = nX;
        const LX = iX ? -1 : this.here,
          cX = function(XX, RX, CX, fX, aX) {
            if (XX >= 0) {
              const RX = 100 / 3,
                nX = XX % 3 * RX,
                AX = Math.floor(XX / 3) * RX;
              if (CX >= nX - aX && CX <= nX + RX + aX && fX >= AX - aX && fX <= AX + RX + aX) return XX
            }
            return RX
          }(LX, fX, RX, CX, 1.5 * AX);
        if (cX !== this.here) {
          var dX, hX;
          this.here = cX;
          const RX = XX.santaMarketDistricts[cX];
          LX >= 0 && nX - (null !== (dX = this.bannerAt[cX]) && void 0 !== dX ? dX : -1 / 0) >= 8e3 ? (this.bannerAt[cX] = nX, this.bannerSeq++, this.setBanner({
            key: RX,
            seq: this.bannerSeq,
            at: nX
          })) : (null === (hX = this.getBanner()) || void 0 === hX ? void 0 : hX.key) !== RX && this.setBanner(null)
        }
        var PX, GX;
        this.here !== this.drawnHere && (null === (PX = this.drawnCell) || void 0 === PX || PX.removeAttribute(SX), this.drawnCell = aX.querySelector(`[data-district="${this.here}"]`), null === (GX = this.drawnCell) || void 0 === GX || GX.setAttribute(SX, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(XX) {
        null === XX && null === this.banner || (this.banner = XX, NX.j.ed(jX, XX))
      }
    }
    class WX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = XX, this.minSpanMs = RX, this.element = null, this.animation = null
      }
      bind(XX, RX, CX) {
        this.element = XX, this.run(RX, CX)
      }
      run(XX) {
        var RX;
        let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (RX = this.animation) || void 0 === RX || RX.cancel(), this.animation = null, !this.element || null === XX) return;
        const fX = Math.max(1, CX, this.minSpanMs),
          aX = fX - CX,
          nX = XX => Math.max(0, Math.min(1, XX / fX));
        this.animation = this.element.animate([this.at(nX(Math.max(0, XX) + aX)), this.at(nX(aX))], {
          duration: Math.max(1, XX),
          fill: "forwards"
        })
      }
    }

    function ZX() {
      return new WX((XX => ({
        opacity: .5 + .5 * XX
      })), 5e3)
    }
    class JX {
      constructor() {
        this.state = "idle", this.ownRing = !1, this.faded = !1, this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(XX, RX, CX) {
        var fX, aX;
        this.forgetOldRoundTrips(XX);
        const nX = XX - this.lastPressAt;
        if (this.lastPressAt = XX, nX < this.quietMs() || this.awaitingTimedOut(XX) || "idle" !== this.state || CX || XX < this.cooldownUntil || null === RX) return 0;
        const AX = Math.max(0, RX.awaySpeed) * ((null !== (fX = this.averageRoundTrip) && void 0 !== fX ? fX : 300) / 1e3);
        return RX.distance + AX > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = XX, this.ownRing = !0, this.faded = !1, 500 + (null !== (aX = this.averageRoundTrip) && void 0 !== aX ? aX : 0))
      }
      turnedAway(XX, RX, CX) {
        if (!this.mayTurnAway(XX)) return !1;
        const fX = 4.6 * (this.averageRoundTrip + 150) / 1e3;
        return !(RX <= 40 + (fX >= CX ? 180 : 180 * Math.asin(fX / CX) / Math.PI) && CX <= 5 + Math.max(.5, fX)) && (this.faded = !0, !0)
      }
      mayTurnAway(XX) {
        return null !== this.averageRoundTrip && "idle" !== this.state && this.ownRing && !this.faded && XX - this.predictedAt <= 350
      }
      ld(XX, RX, CX) {
        const fX = RX > 0 || !CX,
          aX = "predicted" === this.state;
        return CX && (this.cooldownUntil = XX + 1e3), fX && aX ? this.learnRoundTrip(XX, XX - this.predictedAt) : fX && this.awaitingTimedOut(XX) && (this.timedOutPressAt = null), RX > 0 ? (this.state = "confirmed", aX ? null : (this.ownRing = !1, this.faded = !1, {
          kind: "start",
          ms: RX
        })) : "idle" === this.state ? null : (this.state = "idle", this.faded && !CX ? null : {
          kind: "end",
          done: CX
        })
      }
      expired(XX) {
        var RX;
        return !("predicted" !== this.state || XX - this.predictedAt < 1200 + (null !== (RX = this.averageRoundTrip) && void 0 !== RX ? RX : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(XX, XX - this.predictedAt), !this.faded)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var XX;
        const RX = this.recentRoundTrips.reduce(((XX, RX) => {
          let {
            ms: CX
          } = RX;
          return Math.max(XX, CX)
        }), null !== (XX = this.averageRoundTrip) && void 0 !== XX ? XX : 0);
        return Math.max(300, RX > 0 ? 1.5 * RX + 300 : 1e3)
      }
      awaitingTimedOut(XX) {
        return null !== this.timedOutPressAt && XX - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(XX) {
        for (; this.recentRoundTrips.length > 0 && XX - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(XX, RX) {
        const CX = Math.min(2e3, Math.max(0, RX));
        this.averageRoundTrip = null === this.averageRoundTrip ? CX : this.averageRoundTrip + .3 * (CX - this.averageRoundTrip), this.recentRoundTrips.push({
          at: XX,
          ms: CX
        })
      }
    }
    const pX = "secretSantaHudChanged",
      BX = "SecretSantaHudShown",
      VX = "SecretSantaMatchOrFinish",
      MX = "SecretSantaNaughtyLock",
      UX = ["Wrapping", "Naughty", "Cancelled"],
      FX = {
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
    class xX {
      constructor(XX) {
        this.onWrapStart = XX, this.view = FX, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new WX((XX => ({
          strokeDashoffset: 1 - XX
        }))), this.targetGlow = ZX(), this.circleFade = ZX(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new JX, this.district = new zX, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = XX => {
          this.map = XX, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = XX => {
          this.arrow = XX, this.drawnArrow = ""
        }, this.bindCountdown = XX => {
          this.countdown.bind(XX, this.hintMsLeft())
        }, this.bindTargetGlow = XX => {
          this.targetGlow.bind(XX, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = XX => {
          this.circleFade.bind(XX, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = XX => {
          var RX;
          this.stopRing(), this.ring = XX, this.ringFill = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.querySelector(".SecretSantaRingFill")) && void 0 !== RX ? RX : null;
          const CX = this.view.naughtyEndsAt - performance.now();
          XX && CX > 0 && this.runRing("Naughty", CX)
        }, this.bindFlash = XX => {
          var RX;
          null === (RX = this.flashAnimation) || void 0 === RX || RX.cancel(), this.flashAnimation = null, this.flash = XX
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(XX) {
        this.district.reset(), this.ed({
          ...this.view,
          market: XX,
          bells: 0
        })
      }
      receiveBells(XX) {
        XX !== this.view.bells && this.ed({
          ...this.view,
          bells: XX
        })
      }
      receiveHint(XX) {
        const RX = this.view.hint,
          CX = yX(this.view.nextHintAt, performance.now() + XX.santaHintNextInMs, 1e3),
          fX = CX > this.view.nextHintAt,
          aX = !RX || RX.santaHintContract !== XX.santaHintContract || RX.santaHintDistrict !== XX.santaHintDistrict || RX.santaHintCircleX !== XX.santaHintCircleX || RX.santaHintCircleZ !== XX.santaHintCircleZ,
          nX = "hunting" === XX.santaHintState && (fX || aX) ? this.view.pulse + 1 : this.view.pulse;
        nX !== this.view.pulse && (this.targetFreshAt = performance.now()), this.ed({
          ...this.view,
          hint: XX,
          nextHintAt: CX,
          pulse: nX
        }), this.restartCountdown()
      }
      receiveStatus(XX) {
        var RX, CX;
        const fX = performance.now(),
          aX = yX(this.view.endsAt, fX + XX.santaStatusMsLeft),
          nX = XX.santaStatusNaughtyMs > 0 ? yX(this.view.naughtyEndsAt, fX + XX.santaStatusNaughtyMs) : 0,
          AX = 0 !== nX && 0 === this.view.naughtyEndsAt,
          oX = null !== (RX = XX.santaStatusTreeLitInMs) && void 0 !== RX ? RX : null,
          iX = null === oX ? 0 : yX(this.view.treeLitAt, fX + oX);
        this.ed({
          ...this.view,
          status: XX,
          endsAt: aX,
          naughtyEndsAt: nX,
          treeLitAt: iX,
          shown: XX.santaStatusMsLeft > 0
        }), this.scheduleEnd(aX - fX), AX ? this.runRing("Naughty", XX.santaStatusNaughtyMs) : 0 === nX && null !== (CX = this.ring) && void 0 !== CX && CX.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(XX, RX) {
        if (!this.view.shown) return !1;
        const CX = this.wrap.press(XX, RX, this.view.naughtyEndsAt > XX);
        return CX > 0 && this.startWrapRing(Math.max(1, CX - (performance.now() - XX))), CX > 0
      }
      aimAtWrap(XX, RX) {
        const CX = performance.now();
        return this.wrap.turnedAway(CX, XX, RX) && this.endWrapRing(!1), this.wrap.mayTurnAway(CX)
      }
      receiveWrap(XX, RX) {
        const CX = this.wrap.ld(performance.now(), XX, RX);
        "start" === (null === CX || void 0 === CX ? void 0 : CX.kind) ? this.startWrapRing(CX.ms): "end" === (null === CX || void 0 === CX ? void 0 : CX.kind) && (CX.done && this.ring && !this.ring.classList.contains("Wrapping") && this.runRing("Wrapping", 1), this.endWrapRing(CX.done))
      }
      snowBlink() {
        var XX, RX, CX;
        null === (XX = this.flashAnimation) || void 0 === XX || XX.cancel();
        this.flashAnimation = null !== (RX = null === (CX = this.flash) || void 0 === CX ? void 0 : CX.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== RX ? RX : null
      }
      frame(XX, RX) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: CX,
          hint: fX
        } = this.view;
        if (!this.view.shown || !CX || !RX || !this.arrow || !this.map) return;
        const [aX, nX] = TX(CX, RX[0], RX[2]), AX = Math.min(100, Math.max(0, aX)), oX = Math.min(100, Math.max(0, nX)), iX = Math.min(95, Math.max(5, AX)), LX = Math.min(95, Math.max(5, oX)), cX = Math.round(180 * function(XX) {
          return XX - eX.g
        }(XX) / Math.PI), dX = `${iX.toFixed(1)}% ${LX.toFixed(1)}% ${cX}`;
        dX !== this.drawnArrow && (this.drawnArrow = dX, this.arrow.style.left = `${iX.toFixed(1)}%`, this.arrow.style.top = `${LX.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${cX}deg)`), this.district.update(CX, AX, oX, uX(CX, RX[0], RX[2]), this.map);
        const hX = "hunting" === (null === fX || void 0 === fX ? void 0 : fX.santaHintState) ? fX : null,
          PX = null !== hX && function(XX, RX) {
            let [CX, , fX] = RX;
            const {
              santaHintCircleX: aX,
              santaHintCircleZ: nX,
              santaHintCircleR: AX
            } = XX;
            return null !== aX && null !== nX && AX > 0 && Math.hypot(CX - aX, fX - nX) <= AX
          }(hX, RX);
        PX !== this.drawnInCircle && (this.drawnInCircle = PX, this.map.toggleAttribute("data-in-circle", PX))
      }
      dispose() {
        var XX;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(VX), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (XX = this.flashAnimation) || void 0 === XX || XX.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), document.body.classList.remove(BX, MX), this.view = FX
      }
      ed(XX) {
        this.view = XX, document.body.classList.toggle(BX, XX.shown), document.body.classList.toggle(MX, XX.shown && 0 !== XX.naughtyEndsAt), XX.shown && (this.clearFinishEnd(), document.body.classList.add(VX)), NX.j.ed(pX, XX, !0)
      }
      scheduleEnd(XX) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.ed({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(VX)
          }), 13e3)
        }), XX)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var XX;
        return "hunting" === (null === (XX = this.view.hint) || void 0 === XX ? void 0 : XX.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const XX = this.hintMsLeft();
        this.countdown.run(XX), this.targetGlow.run(XX, this.targetFadeMs()), this.circleFade.run(XX, this.targetFadeMs())
      }
      runRing(XX, RX) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(XX);
        const [CX, fX] = "Wrapping" === XX ? [QX, 0] : [0, QX], aX = [{
          strokeDashoffset: CX
        }, {
          strokeDashoffset: fX
        }], nX = this.ringFill.animate(aX, {
          duration: RX,
          fill: "forwards"
        });
        this.ringAnimation = nX, "Naughty" === XX && (nX.onfinish = () => {
          this.ringAnimation === nX && this.stopRing()
        })
      }
      startWrapRing(XX) {
        this.runRing("Wrapping", XX), this.onWrapStart()
      }
      endWrapRing(XX) {
        const RX = this.ring;
        if (null === RX || void 0 === RX || !RX.classList.contains("Wrapping")) return;
        var CX, fX;
        XX ? null === (CX = this.ringAnimation) || void 0 === CX || CX.finish() : null === (fX = this.ringAnimation) || void 0 === fX || fX.pause();
        RX.classList.toggle("Cancelled", !XX);
        const aX = RX.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: XX ? 1.6 : .8
        }], {
          duration: XX ? 350 : 300,
          easing: XX ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = aX, aX.onfinish = () => {
          this.ringEndAnimation === aX && this.stopRing()
        }
      }
      stopRing() {
        var XX, RX, CX;
        null === (XX = this.ringAnimation) || void 0 === XX || XX.cancel(), null === (RX = this.ringEndAnimation) || void 0 === RX || RX.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (CX = this.ring) || void 0 === CX || CX.classList.remove(...UX)
      }
    }

    function yX(XX, RX) {
      return 0 === XX || RX - XX > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? RX : Math.min(XX, RX)
    }
    var kX = CX(1373);
    const mX = "secretSantaControlsShown",
      vX = (0, nX.memo)((function(XX) {
        let {
          controller: RX
        } = XX;
        const {
          isTouchScreen: CX
        } = (0, LX.n)(["isTouchScreen"]), fX = (0, cX.D)(), {
          t: aX
        } = (0, hX.E)(), AX = (0, GX.d)(pX, RX.getView()).shown, oX = (0, PX.k)(), [NX] = (0, nX.useState)((() => {
          var XX;
          return null !== (XX = dX.k.getItem(mX)) && void 0 !== XX ? XX : 0
        })), [eX, bX] = (0, nX.useState)(NX >= 2), [QX, TX] = (0, nX.useState)(!1), uX = (0, nX.useRef)(!1), jX = !eX && QX && AX && (!CX || fX);
        return (0, nX.useEffect)((() => {
          if (!AX || QX || eX) return;
          const XX = setTimeout((() => {
            TX(!0)
          }), 15500);
          return () => {
            clearTimeout(XX)
          }
        }), [AX, QX, eX]), (0, nX.useEffect)((() => {
          !jX || oX || uX.current || (uX.current = !0, dX.k.setItem(mX, NX + 1))
        }), [jX, oX, NX]), (0, PX.m)(jX ? "secretSanta" : null, oX, (() => {
          bX(!0)
        })), jX ? (0, kX.jsxs)("div", {
          className: iX()("ControlsTutorialDiv", {
            Covered: oX
          }),
          children: [(0, kX.jsx)(PX.i, {}), (0, kX.jsx)(PX.c, {
            header: "Jump",
            noaAction: "jump"
          }), (0, kX.jsx)(PX.c, {
            header: aX("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), fX && (0, kX.jsx)(PX.c, {
            header: aX("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var KX = CX(38128),
      qX = CX(4641),
      lX = CX(38196),
      YX = CX(1200),
      DX = CX(1482),
      IX = CX(38142);
    const wX = (0, nX.memo)((function(XX) {
      let {
        controller: RX,
        naughtyEndsAt: CX
      } = XX;
      return (0, kX.jsxs)("div", {
        ref: RX.bindRing,
        className: "SecretSantaRing",
        children: [(0, kX.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, kX.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, kX.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: QX,
              strokeDashoffset: QX
            }
          })]
        }), CX > 0 && (0, kX.jsx)(HX, {
          endsAt: CX
        })]
      })
    }));

    function HX(XX) {
      let {
        endsAt: RX
      } = XX;
      const {
        t: CX
      } = (0, hX.E)(), fX = (0, IX.i)(RX);
      return fX <= 0 ? null : (0, kX.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, kX.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, kX.jsx)(DX.c, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", CX("secretSantaHud:naughty")]
        }), (0, kX.jsx)("span", {
          children: CX("secretSantaHud:naughtyWait", {
            seconds: fX
          })
        })]
      })
    }
    const sX = "user-magnifying-glass",
      OX = "tree-christmas",
      gX = {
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

    function EX(XX) {
      return XX && gX[XX] || "snowflake"
    }
    const tX = "SecretSantaDistrictBanner",
      rX = {
        animationDuration: "2200ms"
      },
      XR = (0, nX.memo)((function(XX) {
        let {
          controller: RX
        } = XX;
        const {
          t: CX
        } = (0, hX.E)(), fX = (0, GX.d)(jX, RX.district.getBanner());
        return fX ? (0, kX.jsxs)("div", {
          className: iX()(tX, `District-${fX.key}`),
          style: rX,
          children: [(0, kX.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, kX.jsx)(DX.c, {
              name: EX(fX.key)
            })
          }), CX(`secretSantaHud:district_${fX.key}`)]
        }, fX.seq) : null
      }));
    var RR = CX(2188),
      CR = CX(1344);
    const fR = "\x01",
      aR = "\x02";

    function nR(XX) {
      let {
        scarf: RX,
        className: CX
      } = XX;
      const {
        t: fX
      } = (0, hX.E)();
      return (0, kX.jsxs)("span", {
        className: iX()("SecretSantaScarf", `Scarf-${RX}`, CX),
        children: [(0, kX.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), fX(`secretSantaHud:scarfName_${RX}`)]
      })
    }
    const AR = {
      santa: "hat-santa",
      elf: "hat-wizard",
      bobble: "hat-winter",
      antlers: "deer"
    };

    function oR(XX) {
      let {
        hat: RX,
        className: CX
      } = XX;
      const {
        t: fX
      } = (0, hX.E)();
      return (0, kX.jsxs)("span", {
        className: iX()("SecretSantaHat", `Hat-${RX}`, CX),
        children: [(0, kX.jsx)(DX.c, {
          name: AR[RX]
        }), " ", fX(`secretSantaHud:hatName_${RX}`)]
      })
    }

    function iR(XX) {
      let {
        scarf: RX,
        hat: CX
      } = XX;
      const {
        t: fX
      } = (0, hX.E)();
      return (0, kX.jsx)(kX.Fragment, {
        children: LR(fX("secretSantaHud:lookName", {
          scarf: fR,
          hat: aR
        }), (0, kX.jsx)(nR, {
          scarf: RX
        }), (0, kX.jsx)(oR, {
          hat: CX
        }))
      })
    }

    function LR(XX) {
      for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
      const aX = [];
      return XX.split(fR).forEach(((XX, RX) => {
        RX > 0 && aX.push(CX[0]), XX.split(aR).forEach(((XX, RX) => {
          RX > 0 && aX.push(CX[1]), aX.push(XX)
        }))
      })), aX.map(((XX, RX) => (0, kX.jsx)(nX.Fragment, {
        children: XX
      }, RX)))
    }
    const cR = {
        circle: {
          icon: sX,
          text: "secretSantaHud:circleNote"
        },
        lit: {
          icon: OX,
          text: "secretSantaHud:targetLit"
        }
      },
      dR = (0, nX.memo)((function(XX) {
        var RX, CX, fX;
        let {
          controller: aX,
          market: AX,
          hint: oX,
          nextHintAt: LX,
          pulse: cX
        } = XX;
        const {
          t: dX
        } = (0, hX.E)(), PX = (0, RR.h)("hiddenPlayerNames"), GX = null !== (RX = null === oX || void 0 === oX ? void 0 : oX.santaHintState) && void 0 !== RX ? RX : "none", NX = null !== (CX = null === oX || void 0 === oX ? void 0 : oX.santaHintTargetName) && void 0 !== CX ? CX : null, eX = null !== NX && (0, kX.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, CR.e)(NX, PX)
        }), bX = "hunting" === GX && null !== oX, QX = bX && !0 === oX.santaHintTreeLit, TX = function(XX, RX) {
          const [CX, fX] = (0, nX.useState)(null);
          RX && (null === CX || void 0 === CX ? void 0 : CX.contract) !== XX && fX({
            contract: XX,
            until: performance.now() + 8e3
          });
          const aX = (null === CX || void 0 === CX ? void 0 : CX.contract) === XX ? CX.until : 0,
            AX = (0, IX.i)(aX);
          0 !== aX && 0 === AX && fX({
            contract: XX,
            until: 0
          });
          return RX && AX > 0
        }(null !== (fX = null === oX || void 0 === oX ? void 0 : oX.santaHintContract) && void 0 !== fX ? fX : 0, bX && oX.santaHintCircleR > 0 && !QX);
        let uX, jX = `${GX}-${null!==NX&&void 0!==NX?NX:""}`;
        if (oX && "none" !== GX && eX)
          if ("lost" === GX) uX = (0, kX.jsxs)(kX.Fragment, {
            children: [(0, kX.jsx)(DX.c, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", LR(dX("secretSantaHud:lostLine", {
              name: fR
            }), eX)]
          });
          else if (null !== oX.santaHintScarf) {
          var SX, zX;
          jX += `-scarf-${oX.santaHintScarf}-${null!==(SX=oX.santaHintHat)&&void 0!==SX?SX:""}`, uX = LR(dX("secretSantaHud:lookingFor", {
            name: fR,
            clue: aR
          }), eX, (0, kX.jsx)(PR, {
            scarf: oX.santaHintScarf,
            hat: null !== (zX = oX.santaHintHat) && void 0 !== zX ? zX : null
          }))
        } else {
          const XX = null === AX || void 0 === AX ? void 0 : AX.santaMarketDistricts[oX.santaHintDistrict];
          jX += `-district-${null!==XX&&void 0!==XX?XX:"?"}`, uX = LR(dX("secretSantaHud:findIn", {
            name: fR,
            district: aR
          }), eX, (0, kX.jsxs)("span", {
            className: iX()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== XX && `District-${XX}`),
            children: [(0, kX.jsx)(DX.c, {
              name: EX(XX)
            }), " ", void 0 !== XX ? dX(`secretSantaHud:district_${XX}`) : "?"]
          }))
        } else uX = dX("secretSantaHud:finding");
        const [WX, ZX] = (0, nX.useState)({
          key: jX,
          pulse: cX
        });
        WX.key !== jX && ZX({
          key: jX,
          pulse: cX
        });
        const JX = WX.key === jX && cX !== WX.pulse;
        return (0, kX.jsxs)("div", {
          className: iX()("SecretSantaTarget", `State-${GX}`),
          children: [uX, "hunting" === GX && (0, kX.jsxs)(kX.Fragment, {
            children: [(0, kX.jsx)(hR, {
              controller: aX,
              nextHintAt: LX,
              note: QX ? "lit" : TX ? "circle" : null
            }), JX && (0, kX.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, cX)]
          })]
        }, jX)
      }));

    function hR(XX) {
      let {
        controller: RX,
        nextHintAt: CX,
        note: fX
      } = XX;
      const {
        t: aX
      } = (0, hX.E)(), AX = (0, IX.i)(CX), [oX, iX] = (0, nX.useState)(null), [LX, cX] = (0, nX.useState)(null);
      (0, nX.useLayoutEffect)((() => {
        if (!oX) return;
        const XX = () => {
          const XX = oX.offsetWidth,
            RX = oX.offsetHeight;
          cX((CX => CX && CX.width === XX && CX.height === RX ? CX : {
            width: XX,
            height: RX
          }))
        };
        XX();
        const RX = new ResizeObserver(XX);
        return RX.observe(oX), () => {
          RX.disconnect()
        }
      }), [oX]);
      return (0, kX.jsxs)(kX.Fragment, {
        children: [(0, kX.jsx)("div", {
          ref: iX,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: LX && LX.width > 8 && LX.height > 8 && (0, kX.jsx)("svg", {
            viewBox: `0 0 ${LX.width} ${LX.height}`,
            children: (0, kX.jsx)("path", {
              ref: RX.bindCountdown,
              d: `M${LX.width/2} 2H${LX.width-2}V${LX.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === fX ? (0, kX.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, kX.jsx)(DX.c, {
            name: "arrows-rotate"
          }), " ", aX("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, AX)
          })]
        }) : (0, kX.jsx)(GR, {
          kind: fX
        }, fX)]
      })
    }

    function PR(XX) {
      let {
        scarf: RX,
        hat: CX
      } = XX;
      return (0, kX.jsxs)(kX.Fragment, {
        children: [(0, kX.jsx)(nR, {
          scarf: RX,
          className: "SecretSantaClueChip"
        }), null !== CX && (0, kX.jsxs)(kX.Fragment, {
          children: [(0, kX.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, kX.jsx)(oR, {
            hat: CX,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function GR(XX) {
      let {
        kind: RX
      } = XX;
      const {
        t: CX
      } = (0, hX.E)(), {
        icon: fX,
        text: aX
      } = cR[RX];
      return (0, kX.jsxs)("div", {
        className: iX()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${RX}`),
        children: [(0, kX.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, kX.jsx)(DX.c, {
            name: fX
          })
        }), " ", CX(aX)]
      })
    }

    function NR(XX) {
      let {
        litAt: RX,
        hunters: CX
      } = XX;
      const {
        t: fX
      } = (0, hX.E)(), aX = (0, IX.i)(RX);
      return (0, kX.jsxs)("span", {
        className: iX()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: aX <= 0
        }),
        children: [(0, kX.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, kX.jsx)(DX.c, {
            name: OX
          })
        }), " ", aX > 0 ? fX("secretSantaHud:treeLightsOn", {
          seconds: aX
        }) : fX(CX > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function eR(XX) {
      let {
        on: RX
      } = XX;
      return (0, kX.jsx)("span", {
        className: iX()("SecretSantaTreeLightString", {
          On: RX
        }),
        "aria-hidden": "true"
      })
    }
    const bR = (0, nX.memo)((function(XX) {
      var RX, CX;
      let {
        controller: fX,
        market: nX,
        hint: AX,
        pulse: oX,
        treeLightsOn: LX
      } = XX;
      const {
        t: cX
      } = (0, hX.E)(), dX = null !== (RX = null === AX || void 0 === AX ? void 0 : AX.santaHintState) && void 0 !== RX ? RX : "none", PX = "hunting" === dX && AX ? AX.santaHintDistrict : -1, GX = null !== (CX = null === nX || void 0 === nX ? void 0 : nX.santaMarketDistricts) && void 0 !== CX ? CX : aX, NX = "hunting" === dX && nX && AX ? function(XX, RX) {
        const {
          santaHintCircleX: CX,
          santaHintCircleZ: fX,
          santaHintCircleR: aX,
          santaHintContract: nX
        } = RX;
        if (null === CX || null === fX || aX <= 0) return null;
        const [AX, oX] = TX(XX, CX, fX), iX = 200 * aX / XX.santaMarketSize, LX = QR(AX), cX = Math.sqrt(Math.max(0, (iX / 2) ** 2 - (LX - AX) ** 2)), dX = QR(oX - cX >= 9 ? oX - cX : oX + cX);
        return {
          left: AX,
          top: oX,
          size: iX,
          contract: nX,
          badgeLeft: LX,
          badgeTop: dX
        }
      }(nX, AX) : null;
      return (0, kX.jsxs)("div", {
        ref: fX.bindMap,
        className: iX()("SecretSantaMinimap", `State-${dX}`, {
          WithCircle: null !== NX
        }),
        children: [(0, kX.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, kX.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: GX.map(((XX, RX) => (0, kX.jsxs)("div", {
            className: iX()("SecretSantaDistrict", `District-${XX}`, {
              Target: RX === PX
            }),
            "data-district": RX,
            children: [(0, kX.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, kX.jsx)(DX.c, {
                name: EX(XX)
              })
            }), (0, kX.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: cX(`secretSantaHud:district_${XX}`)
            }), "greatTree" === XX && (0, kX.jsx)(eR, {
              on: LX
            })]
          }, XX)))
        }), PX >= 0 && (0, kX.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: {
            left: PX % 3 * (100 / 3) + "%",
            top: Math.floor(PX / 3) * (100 / 3) + "%"
          },
          children: [(0, kX.jsx)("div", {
            ref: fX.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, kX.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, oX)]
        }), NX && (0, kX.jsxs)("div", {
          ref: fX.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, kX.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${NX.left}%`,
              top: `${NX.top}%`,
              width: `${NX.size}%`,
              height: `${NX.size}%`
            }
          }, NX.contract), (0, kX.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${NX.badgeLeft}%`,
              top: `${NX.badgeTop}%`
            },
            children: (0, kX.jsx)(DX.c, {
              name: sX
            })
          }, `badge-${NX.contract}`)]
        }), (0, kX.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, kX.jsx)("div", {
            ref: fX.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, kX.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, kX.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, kX.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, kX.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === dX && (0, kX.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, kX.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, kX.jsx)(DX.c, {
              name: "snowflake"
            })
          }), (0, kX.jsx)("span", {
            className: "SmallTextBold",
            children: cX("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function QR(XX) {
      return Math.min(91, Math.max(9, XX))
    }

    function TR(XX) {
      let {
        bells: RX
      } = XX;
      return (0, kX.jsx)("div", {
        className: iX()("SecretSantaFrost", `Bells-${RX}`),
        "aria-hidden": "true",
        children: (0, kX.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function uR(XX) {
      let {
        bells: RX
      } = XX;
      const {
        t: CX
      } = (0, hX.E)();
      return (0, kX.jsxs)("span", {
        className: iX()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${RX}`),
        children: [(0, kX.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, kX.jsx)(DX.c, {
            name: "bell"
          })
        }), " ", CX(2 === RX ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }

    function jR(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, GX.d)(pX, RX.getView());
      return (0, kX.jsxs)(kX.Fragment, {
        children: [CX.shown && (0, kX.jsx)(TR, {
          bells: CX.bells
        }), (0, kX.jsx)("div", {
          ref: RX.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, kX.jsx)(wX, {
          controller: RX,
          naughtyEndsAt: CX.naughtyEndsAt
        }), CX.shown && (0, kX.jsxs)(kX.Fragment, {
          children: [(0, kX.jsx)(pR, {
            controller: RX,
            status: CX.status,
            endsAt: CX.endsAt,
            bells: CX.bells,
            treeLitAt: CX.treeLitAt
          }), (0, kX.jsx)(SR, {
            controller: RX,
            market: CX.market,
            hint: CX.hint,
            pulse: CX.pulse,
            treeLightsOn: 0 !== CX.treeLitAt
          }), (0, kX.jsx)(KX.c, {
            children: (0, kX.jsx)(dR, {
              controller: RX,
              market: CX.market,
              hint: CX.hint,
              nextHintAt: CX.nextHintAt,
              pulse: CX.pulse
            })
          })]
        })]
      })
    }

    function SR(XX) {
      let {
        controller: RX,
        market: CX,
        hint: fX,
        pulse: aX,
        treeLightsOn: AX
      } = XX;
      const [oX, iX] = (0, nX.useState)(null);
      return (0, qX.j)(oX, zR), (0, kX.jsx)("div", {
        ref: iX,
        className: "SecretSantaMapPanel",
        children: (0, kX.jsx)(bR, {
          controller: RX,
          market: CX,
          hint: fX,
          pulse: aX,
          treeLightsOn: AX
        })
      })
    }

    function zR(XX) {
      const RX = () => {
        const RX = XX.getBoundingClientRect();
        let CX = 0;
        for (const XX of JR()) XX.left < RX.right && XX.right > RX.left && (CX = Math.max(CX, XX.bottom));
        const fX = (0, qX.f)(RX.left, RX.right, CX);
        WR(XX, "--ss-map-top", CX + 6), WR(XX, "--ss-map-bottom", null === fX ? null : (0, qX.e)(XX) - fX + 6)
      };
      RX();
      const CX = ZR(RX);
      return {
        layout: RX,
        clear: () => {
          CX(), XX.style.removeProperty("--ss-map-top"), XX.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function WR(XX, RX, CX) {
      const fX = null === CX ? "" : `${Math.ceil(CX)}px`;
      XX.style.getPropertyValue(RX) !== fX && XX.style.setProperty(RX, fX)
    }

    function ZR(XX) {
      const RX = document.querySelector(`.${lX.k}`),
        CX = new ResizeObserver(XX);
      for (const nX of [document.querySelector(`.${lX.g}`), RX]) nX && CX.observe(nX);
      const fX = new MutationObserver(XX),
        aX = null === RX || void 0 === RX ? void 0 : RX.querySelector(".TopRightElementsRight");
      return aX && fX.observe(aX, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        CX.disconnect(), fX.disconnect()
      }
    }

    function JR() {
      const XX = `.${lX.k}`,
        RX = document.querySelectorAll(`.${lX.g}, ${XX} .TopRightIcon:not(.TopRightTray *), ${XX} .CondensedSocialBarInner`);
      return Array.from(RX, (XX => XX.getBoundingClientRect())).filter((XX => XX.width > 0 && XX.height > 0))
    }
    const pR = (0, nX.memo)((function(XX) {
      let {
        controller: RX,
        status: CX,
        endsAt: fX,
        bells: aX,
        treeLitAt: AX
      } = XX;
      const {
        t: oX
      } = (0, hX.E)(), [iX, LX] = (0, nX.useState)(null);
      return function(XX) {
        (0, nX.useLayoutEffect)((() => {
          if (!XX) return;
          const RX = document.documentElement;
          let CX = 0,
            fX = window.innerWidth;
          const aX = () => {
              XX.style.removeProperty("top");
              const fX = JR(),
                aX = Array.from(XX.children).filter((XX => XX instanceof HTMLElement && !XX.classList.contains(tX))),
                nX = XX.getBoundingClientRect(),
                AX = aX.map((XX => {
                  const RX = nX.left + XX.offsetLeft,
                    CX = nX.top + XX.offsetTop;
                  return {
                    left: RX,
                    right: RX + XX.offsetWidth,
                    top: CX,
                    bottom: CX + XX.offsetHeight
                  }
                }));
              let oX = 0;
              for (let XX = 0; XX < fX.length; XX++) {
                let XX = oX;
                for (const RX of AX)
                  for (const CX of fX) {
                    RX.left < CX.right + lX.d && RX.right > CX.left - lX.d && RX.top + oX < CX.bottom + 4 && RX.bottom + oX > CX.top && (XX = Math.max(XX, Math.ceil(CX.bottom + 4 - RX.top)))
                  }
                if (XX === oX) break;
                oX = XX
              }
              oX > 0 && (XX.style.top = `${XX.getBoundingClientRect().top+oX}px`);
              const iX = Math.max(0, ...AX.map((XX => XX.bottom - nX.top)));
              (0, YX.f)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (CX = Math.max(CX, Math.ceil(XX.getBoundingClientRect().top + iX)), RX.style.setProperty("--ss-top-bar-bottom", `${CX}px`))
            },
            nX = () => {
              window.innerWidth !== fX && (fX = window.innerWidth, CX = 0), aX()
            };
          aX();
          const AX = new ResizeObserver(aX);
          AX.observe(XX);
          const oX = ZR(aX),
            iX = new MutationObserver((XX => {
              XX.some((XX => {
                const RX = XX.target instanceof Element ? XX.target : XX.target.parentElement;
                return !(null !== RX && void 0 !== RX && RX.closest(".SecretSantaClock"))
              })) && aX()
            }));
          iX.observe(XX, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const LX = new MutationObserver((XX => {
              XX.some((XX => XX.target instanceof Element && XX.target.classList.contains("Chat"))) && aX()
            })),
            cX = document.querySelector(".TopLeftElements");
          return cX && LX.observe(cX, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", nX), () => {
            AX.disconnect(), oX(), iX.disconnect(), LX.disconnect(), window.removeEventListener("resize", nX), RX.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [XX])
      }(iX), (0, kX.jsxs)("div", {
        ref: LX,
        className: "SecretSantaTop",
        children: [(0, kX.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, kX.jsx)(BR, {
            endsAt: fX
          }), CX && (0, kX.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, kX.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, kX.jsx)(DX.c, {
                name: "star"
              }), " ", CX.santaStatusPoints]
            }, CX.santaStatusPoints), (0, kX.jsx)("span", {
              className: "SecretSantaRank",
              children: oX("secretSantaHud:rank", {
                rank: CX.santaStatusRank,
                players: CX.santaStatusPlayers
              })
            })]
          })]
        }), CX && (0, kX.jsx)(VR, {
          status: CX,
          bells: aX,
          treeLitAt: AX
        }), (0, kX.jsx)(XR, {
          controller: RX
        })]
      })
    }));

    function BR(XX) {
      let {
        endsAt: RX
      } = XX;
      const CX = (0, IX.i)(RX);
      return 0 === RX ? (0, kX.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, kX.jsxs)("span", {
        className: iX()("SecretSantaClock", {
          Urgent: CX <= 30
        }),
        children: [(0, kX.jsx)(DX.c, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, IX.c)(CX)]
      })
    }
    const VR = (0, nX.memo)((function(XX) {
      let {
        status: RX,
        bells: CX,
        treeLitAt: fX
      } = XX;
      const {
        t: aX
      } = (0, hX.E)(), nX = Math.min(2, Math.max(0, RX.santaStatusHunters)), AX = RX.santaStatusScarf, oX = (0, kX.jsx)(iR, {
        scarf: AX,
        hat: RX.santaStatusHat
      });
      let iX = (0, kX.jsx)("span", {
        children: LR(aX("secretSantaHud:youWearLook", {
          look: fR
        }), oX)
      });
      if (RX.santaStatusKnown) {
        const XX = RX.santaStatusHatKnown ? LR(aX("secretSantaHud:spottedLook", {
          look: fR
        }), oX) : LR(aX("secretSantaHud:spottedScarf", {
          scarf: fR
        }), (0, kX.jsx)(nR, {
          scarf: AX
        }));
        iX = (0, kX.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, kX.jsx)(DX.c, {
            name: "eye"
          }), " ", XX]
        })
      }
      let LX = null;
      return 0 !== fX ? LX = (0, kX.jsx)(NR, {
        litAt: fX,
        hunters: nX
      }) : 0 !== CX ? LX = (0, kX.jsx)(uR, {
        bells: CX
      }) : nX > 0 && (LX = (0, kX.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, kX.jsx)(DX.c, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", aX(1 === nX ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, kX.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [LX, iX]
      }, nX)
    }));
    var MR = CX(3047);
    const UR = [226, 36, 52],
      FR = [246, 250, 255],
      xR = [168, 214, 255],
      yR = [24, 24, 28],
      kR = [44, 44, 50],
      mR = [112, 112, 122],
      vR = [255, 112, 36];

    function KR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [XX[0], XX[1], XX[2], CX],
        maxColor: [RX[0], RX[1], RX[2], CX]
      }, {
        timeFraction: 1,
        minColor: [XX[0], XX[1], XX[2], 0],
        maxColor: [RX[0], RX[1], RX[2], 0]
      }]
    }

    function qR(XX, RX, CX) {
      let [fX, aX, nX] = XX;
      return {
        pos1: [fX - RX, aX, nX - RX],
        pos2: [fX + RX, aX + CX, nX + RX]
      }
    }

    function lR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const CX = .45 * RX;
      return [{
        texture: "square_particle",
        ...qR(XX, CX, 1.4 * RX),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * RX,
        maxSize: .34 * RX,
        manualEmitCount: Math.round(26 * RX),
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
        colorGradients: KR(kR, mR, .95),
        hideDist: 48,
        blendMode: MR.g.Standard
      }, {
        texture: "square_particle",
        ...qR(XX, .6 * CX, 1.2 * RX),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * RX),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [yR[0], yR[1], yR[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [yR[0], yR[1], yR[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: MR.g.Standard
      }, {
        texture: "glint",
        ...qR(XX, .7 * CX, 1.2 * RX),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * RX),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: KR(vR, UR),
        hideDist: 48,
        blendMode: MR.g.Add
      }]
    }

    function YR(XX, RX) {
      return {
        texture: "glint",
        ...qR(XX, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: RX,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: KR(FR, xR),
        hideDist: 16,
        blendMode: MR.g.Add
      }
    }
    var DR = CX(104);
    const IR = "harp_pling",
      wR = "cloth1",
      HR = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      sR = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      OR = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      gR = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      ER = "keysJingle",
      tR = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ];

    function rR(XX, RX) {
      return 1 === RX ? XX : {
        ...XX,
        manualEmitCount: Math.max(1, Math.round(XX.manualEmitCount * RX))
      }
    }
    class XC {
      constructor(XX, RX) {
        this.api = XX, this.localPlayerId = RX, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.lastFrameAt = 0, this.particleShare = (0, DR.isMobile)() ? .6 : 1, XX.preloadSounds([IR, ER, wR])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.setBells(0)
      }
      receiveHint(XX) {
        const RX = this.hint;
        this.hint = XX, "none" !== XX.santaHintState && (RX && RX.santaHintContract === XX.santaHintContract ? null === RX.santaHintScarf && null !== XX.santaHintScarf ? this.play(sR) : null === RX.santaHintHat && null !== XX.santaHintHat && this.play(OR) : this.play(HR))
      }
      receiveStatus(XX) {
        (XX.santaStatusKnown && !this.spotted || XX.santaStatusHatKnown && !this.hatSpotted) && this.play(gR), this.spotted = XX.santaStatusKnown, this.hatSpotted = XX.santaStatusHatKnown
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, wR, .5, 1.2)
      }
      setBells(XX) {
        const RX = tR[XX];
        this.layers.forEach(((XX, CX) => {
          var fX;
          const [aX, nX] = null !== (fX = RX[CX]) && void 0 !== fX ? fX : [0, XX.rate];
          var AX;
          (0 === aX && XX.target > 0 && XX.sound && this.stopLater(XX), XX.target = aX, aX > 0 && nX !== XX.rate) && (XX.rate = nX, null === (AX = XX.sound) || void 0 === AX || AX.rate(nX))
        }))
      }
      receiveFx(XX) {
        let {
          santaFxKind: RX,
          santaFxAt: CX
        } = XX;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === RX) CX && this.burst(lR(CX));
          else if ("toTunnel" === RX) this.later(300, (() => {
          const [XX, RX, CX] = this.ahead();
          this.burst([YR([XX, RX - 1, CX], 36)])
        }));
        else {
          const [XX, RX, CX] = this.ahead();
          this.burst(lR([XX, RX - .6, CX], .8))
        }
      }
      frame(XX) {
        const {
          cameraPosition: RX,
          cameraDirection: CX
        } = XX;
        this.camera[0] = RX[0], this.camera[1] = RX[1], this.camera[2] = RX[2], this.look[0] = CX[0], this.look[1] = CX[1], this.look[2] = CX[2];
        const fX = performance.now(),
          aX = Math.min(.1, (fX - (this.lastFrameAt || fX)) / 1e3);
        this.lastFrameAt = fX;
        for (const AX of this.layers) {
          if (0 === AX.volume && 0 === AX.target && !AX.sound) continue;
          AX.target > 0 && !AX.sound && (AX.sound = this.api.playSound(this.localPlayerId, ER, 0, AX.rate, void 0, !0));
          const XX = (AX.target > AX.volume ? 3 : 1.2) * aX;
          var nX;
          if (AX.volume = AX.target > AX.volume ? Math.min(AX.target, AX.volume + XX) : Math.max(AX.target, AX.volume - XX), AX.volume <= 0 && 0 === AX.target) this.silence(AX);
          else null === (nX = AX.sound) || void 0 === nX || nX.setRelativeVolume(AX.volume)
        }
      }
      dispose() {
        for (const XX of this.timers) window.clearTimeout(XX);
        this.timers.clear();
        for (const XX of this.layers) XX.target = 0, this.silence(XX)
      }
      silence(XX) {
        var RX;
        null === (RX = XX.sound) || void 0 === RX || RX.stop(), XX.sound = null, XX.volume = 0
      }
      stopLater(XX) {
        const RX = XX.sound,
          CX = window.setTimeout((() => {
            this.timers.delete(CX), XX.sound === RX && 0 === XX.target && this.silence(XX)
          }), XX.volume / 1.2 * 1e3 + 150);
        this.timers.add(CX)
      }
      ahead() {
        const [XX, RX, CX] = this.camera, [fX, aX, nX] = this.look;
        return [XX + 1.8 * fX, RX + 1.8 * aX - .35, CX + 1.8 * nX]
      }
      later(XX, RX) {
        const CX = window.setTimeout((() => {
          this.timers.delete(CX), RX()
        }), XX);
        this.timers.add(CX)
      }
      play(XX) {
        for (const [RX, CX, fX] of XX) 0 === RX ? this.api.playSound(this.localPlayerId, IR, CX, fX) : this.later(RX, (() => {
          this.api.playSound(this.localPlayerId, IR, CX, fX)
        }))
      }
      burst(XX) {
        for (const RX of XX) this.api.playParticleEffect(rR(RX, this.particleShare))
      }
    }
    class RC {
      constructor(XX) {
        this.api = XX, this.wait = null
      }
      ld(XX) {
        const RX = performance.now();
        this.wait = {
          min: XX.santaFlyoverMin,
          max: XX.santaFlyoverMax,
          start: XX.santaFlyoverStart,
          until: RX + XX.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: RX
        }
      }
      frame(XX) {
        const RX = this.wait;
        if (!RX) return;
        const CX = performance.now(),
          fX = CX - RX.lastFrameAt;
        RX.lastFrameAt = CX, CX > RX.until ? this.wait = null : null !== RX.loadedAt ? (RX.settledFrames = fX <= 60 ? RX.settledFrames + 1 : 0, RX.settledFrames >= 6 && CX - RX.loadedAt >= 300 && (this.wait = null, this.api.sendCommand("santaFlyoverReady"))) : XX && this.isLoaded(RX, XX) && (RX.loadedAt = CX)
      }
      isLoaded(XX, RX) {
        let {
          min: CX,
          max: aX,
          start: nX
        } = XX;
        if (RX[0] < CX[0] || RX[0] > aX[0] || RX[2] < CX[2] || RX[2] > aX[2]) return !1;
        const AX = fX.d.Ud,
          oX = XX => XX.map((XX => Math.floor(XX / AX))),
          iX = [oX(RX), oX(nX)],
          [LX, cX] = [oX(CX), oX(aX)];
        for (let fX = LX[0]; fX <= cX[0]; fX++)
          for (let XX = LX[1]; XX <= cX[1]; XX++)
            for (let RX = LX[2]; RX <= cX[2]; RX++) {
              if (iX.some((CX => {
                  let [aX, nX, AX] = CX;
                  return (fX - aX) ** 2 + (XX - nX) ** 2 + (RX - AX) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(fX * AX, XX * AX, RX * AX)) return !1
            }
        return !0
      }
    }
    var CC = CX(40485),
      fC = CX(1400),
      aC = CX(40117);
    class nC {
      constructor(XX) {
        this.api = XX, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Wd()
        }), 5e3), this.pacer = new aC.e({
          limit: 2,
          spacingMs: 3e3
        }), this.heldBack = !1, this.stopPacer = void 0, this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Wd()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.stopPacer = this.pacer.subscribe((() => {
          this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.Wd())
        })), this.Wd()
      }
      resend() {
        this.sent = null, this.Wd()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), this.stopPacer(), this.pacer.dispose(), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Wd() {
        var XX, RX;
        const CX = null !== (XX = null === (RX = (0, fC.M)().gameRender()) || void 0 === RX ? void 0 : RX.canvas.width) && void 0 !== XX ? XX : 0;
        if (CX <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const fX = window.innerWidth / window.innerHeight,
          aX = (0, CC.c)(CX),
          nX = this.sent;
        nX && Math.abs(fX / nX.aspect - 1) < .02 && Math.abs(aX / nX.tagScale - 1) < .02 || (this.pacer.tryStart() ? (this.sent = {
          aspect: fX,
          tagScale: aX
        }, this.api.sendCommand(`santaView ${Math.round(1e3*fX)} ${Math.round(1e3*aX)}`)) : this.heldBack = !0)
      }
    }
    var AC = CX(40786);
    const oC = [20, 9, 20],
      iC = [8, 12],
      LC = .3,
      cC = [.05, .13],
      dC = {
        kind: "smokePuff"
      },
      hC = [245, 250, 255],
      PC = {
        dh: 900,
        perS: 80
      },
      GC = {
        dh: 360,
        perS: 34
      };
    class NC {
      constructor(XX) {
        this.api = XX, this.tier = (0, DR.isMobile)() ? GC : PC, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0
      }
      onAfterRender(XX) {
        const RX = performance.now(),
          CX = 0 === this.lastMs ? 0 : Math.min(RX - this.lastMs, 250) / 1e3;
        if (this.lastMs = RX, !this.api.particlesEnabled()) return void this.dispose();
        const fX = Math.hypot(XX[0] - this.last[0], XX[1] - this.last[1], XX[2] - this.last[2]) > 20;
        if (this.last[0] = XX[0], this.last[1] = XX[1], this.last[2] = XX[2], fX && this.dispose(), (fX || RX >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = RX + 250, this.roofed = this.hasRoof(XX)), this.roofed) return void(this.budget = 0);
        const aX = this.at;
        let nX;
        aX[0] = XX[0], aX[1] = XX[1] + 7, aX[2] = XX[2], this.system ? (this.budget = Math.min(this.budget + this.tier.perS * CX, this.tier.perS / 4), nX = Math.floor(this.budget), this.budget -= nX) : (this.system = this.api.createParticles(this.opts(), {
          pos: aX,
          half: oC
        }), nX = Math.floor(this.tier.dh / 2)), nX > 0 && (this.system.moveTo(aX, oC), this.system.emit(nX))
      }
      dispose() {
        var XX;
        null === (XX = this.system) || void 0 === XX || XX.dispose(), this.system = null
      }
      hasRoof(XX) {
        let [RX, CX, fX] = XX;
        const aX = Math.floor(RX),
          nX = Math.floor(fX);
        let AX = 0;
        for (let oX = Math.floor(CX) + 1; oX <= Math.floor(CX) + 16; oX++)
          if (AX = this.api.isSolidToPlayerBlockId(this.api.getBlockId(aX, oX, nX)) ? AX + 1 : 0, AX >= 4) return !0;
        return !1
      }
      opts() {
        const [XX, RX, CX] = hC;
        return {
          texture: dC,
          dh: this.tier.dh,
          minLifeTime: iC[0] / AC.e,
          maxLifeTime: iC[1] / AC.e,
          minEmitPower: 1.1 * AC.e * .8,
          maxEmitPower: 1.1 * AC.e * 1.2,
          minSize: cC[0],
          maxSize: cC[1],
          emitRate: 0,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [LC, -1, LC],
          colorGradients: [{
            timeFraction: 0,
            minColor: [XX, RX, CX, 0]
          }, {
            timeFraction: .12,
            minColor: [XX, RX, CX, .9]
          }, {
            timeFraction: .85,
            minColor: [XX, RX, CX, .9]
          }, {
            timeFraction: 1,
            minColor: [XX, RX, CX, 0]
          }],
          blendMode: MR.g.Standard
        }
      }
    }
    var eC = CX(38104);
    const bC = [{
        icon: "eyes",
        key: "secretSantaHud:introSantas"
      }, {
        icon: "gift",
        key: "secretSantaHud:introFind"
      }, {
        icon: "coins",
        key: "secretSantaHud:introCoal"
      }],
      QC = (0, nX.memo)((function() {
        const {
          t: XX
        } = (0, hX.E)();
        return (0, kX.jsxs)("div", {
          className: "SecretSantaIntroLines",
          children: [(0, kX.jsxs)("div", {
            className: "SecretSantaIntroHeadline",
            children: [(0, kX.jsx)(DX.c, {
              name: "user-secret"
            }), (0, kX.jsx)("span", {
              children: XX("secretSantaHud:introHeadline")
            })]
          }), bC.map((RX => {
            let {
              icon: CX,
              key: fX
            } = RX;
            return (0, kX.jsxs)("div", {
              className: "SecretSantaIntroLine",
              children: [(0, kX.jsx)(DX.c, {
                name: CX,
                fixedWidth: !0
              }), (0, kX.jsx)("span", {
                children: XX(fX)
              })]
            }, fX)
          }))]
        })
      })),
      TC = (0, nX.memo)((function(XX) {
        let {
          controller: RX
        } = XX;
        return (0, kX.jsx)("div", {
          ref: RX.bindIntro,
          className: "SecretSantaIntro",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, kX.jsx)("div", {
            className: "SecretSantaIntroCard",
            children: (0, kX.jsx)(QC, {})
          })
        })
      })),
      uC = "secretSantaIntroShown";
    class jC {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.shownAt = null, this.drawn = -1, this.intro = null, this.introUntil = 0, this.drawnIntro = null, this.bind = XX => {
          this.element = XX, this.drawn = -1
        }, this.bindIntro = XX => {
          this.intro = XX, this.drawnIntro = null
        }
      }
      receiveFlyover(XX) {
        this.armedUntil = performance.now() + XX + 3e3
      }
      frame(XX) {
        const RX = performance.now(),
          CX = this.snowAlpha(RX);
        if (this.drawIntro(RX, CX), CX <= 0) return null !== this.shownAt && (RX < this.armedUntil && this.startIntro(RX), this.armedUntil = 0), this.shownAt = null, void this.draw(0);
        if (null === this.shownAt) {
          if (CX < 1 || XX && RX >= this.armedUntil) return void this.draw(0);
          this.shownAt = RX
        }
        this.draw(Math.min(1, (RX - this.shownAt) / 300) * CX)
      }
      startIntro(XX) {
        var RX;
        const CX = null !== (RX = dX.k.getItem(uC)) && void 0 !== RX ? RX : 0;
        dX.k.setItem(uC, CX + 1), this.introUntil = XX + (CX < 3 ? 4900 : 3e3)
      }
      drawIntro(XX, RX) {
        0 !== this.introUntil && (XX >= this.introUntil || RX > 0) && (this.introUntil = 0);
        const CX = 0 !== this.introUntil;
        this.intro && CX !== this.drawnIntro && (this.drawnIntro = CX, this.intro.classList.toggle("Shown", CX))
      }
      snowAlpha(XX) {
        var RX, CX, fX, aX;
        (null === (RX = this.fade) || void 0 === RX || !RX.isConnected) && XX - this.fadeLookedAt >= 250 && (this.fadeLookedAt = XX, this.fade = document.querySelector(`[${eC.d}]`));
        const nX = null === (CX = this.fade) || void 0 === CX ? void 0 : CX.style;
        if (!nX || "none" === nX.display) return 0;
        const AX = null !== (fX = null === (aX = nX.backgroundColor.match(/\d+/g)) || void 0 === aX ? void 0 : aX.slice(0, 3).map(Number)) && void 0 !== fX ? fX : [];
        return 3 === AX.length && AX.every((XX => XX >= 200)) && Number(nX.opacity) || 0
      }
      draw(XX) {
        const RX = Math.round(100 * XX) / 100;
        this.element && RX !== this.drawn && (this.drawn = RX, this.element.style.opacity = String(RX), this.element.style.display = RX > 0 ? "flex" : "none")
      }
    }
    const SC = (0, nX.memo)((function(XX) {
        let {
          controller: RX
        } = XX;
        const {
          t: CX
        } = (0, hX.E)();
        return (0, kX.jsx)("div", {
          ref: RX.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, kX.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, kX.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, kX.jsx)(DX.c, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), CX("secretSantaHud:titleName")]
            }), (0, kX.jsx)(QC, {})]
          })
        })
      })),
      zC = "SecretSantaMode",
      WC = fX.d.Nb * fX.d.playerEyeToHeightRatio;

    function ZC(XX) {
      document.body.classList.toggle("SecretSantaPodium", XX)
    }
    const JC = function(XX, RX, CX, fX) {
      let {
        localPlayerId: aX
      } = fX;
      const oX = new xX((() => {
          var XX;
          null === (XX = NX) || void 0 === XX || XX.wrapStarted()
        })),
        iX = new jC,
        LX = [0, 0, 0];
      let cX = null;
      const dX = [0, 0, 0],
        hX = [0, 0, 0];
      let PX = null,
        GX = null,
        NX = null,
        eX = null,
        bX = null,
        QX = null,
        TX = null;
      const uX = XX => {
          PX && null !== XX && XX !== aX && !TX && (TX = {
            target: XX,
            at: performance.now(),
            first: null
          })
        },
        jX = (XX, RX) => {
          TX = null, oX.pressGift(XX.at, RX) && (cX = XX.target)
        },
        SX = (XX, RX) => {
          if (null === cX) return;
          if (!XX.readDrawnPosition(cX, dX)) return void(cX = null);
          hX[0] = RX[0], hX[1] = RX[1] + WC, hX[2] = RX[2];
          const CX = Math.hypot(dX[0] - RX[0], dX[1] - RX[1], dX[2] - RX[2]);
          oX.aimAtWrap(function(XX, RX, CX) {
            const fX = CX[0] - XX[0],
              aX = CX[2] - XX[2],
              nX = Math.hypot(RX[0], RX[2]);
            let AX = XX[1];
            const oX = nX > 0 ? (fX * RX[0] + aX * RX[2]) / nX : 0;
            oX > 0 && (AX += RX[1] / nX * oX), AX = Math.max(CX[1], Math.min(CX[1] + 1.8, AX));
            const iX = [fX, AX - XX[1], aX],
              LX = Math.hypot(iX[0], iX[1], iX[2]),
              cX = Math.hypot(RX[0], RX[1], RX[2]);
            if (0 === LX || 0 === cX) return 0;
            const dX = (iX[0] * RX[0] + iX[1] * RX[1] + iX[2] * RX[2]) / (LX * cX);
            return 180 * Math.acos(Math.max(-1, Math.min(1, dX))) / Math.PI
          }(hX, XX.getActionRay().direction, dX), CX) || (cX = null)
        },
        zX = (XX, RX, CX) => {
          const fX = [0, 0, 0];
          CX && XX.readDrawnPosition(RX.target, fX) ? RX.first ? jX(RX, function(XX, RX, CX, fX) {
            const aX = CX[0] - XX[0],
              nX = CX[1] - XX[1],
              AX = CX[2] - XX[2],
              oX = Math.hypot(aX, nX, AX);
            return 0 === oX || fX <= 0 ? {
              distance: oX,
              awaySpeed: 0
            } : {
              distance: oX,
              awaySpeed: (aX * (CX[0] - RX[0]) + nX * (CX[1] - RX[1]) + AX * (CX[2] - RX[2])) / oX / fX
            }
          }(CX, RX.first.pos, fX, (performance.now() - RX.first.at) / 1e3)) : RX.first = {
            pos: fX,
            at: performance.now()
          } : jX(RX, null)
        };
      return {
        onCreate: XX => {
          PX = XX, document.body.classList.add(zC), NX = new XC(XX, aX), eX = new NC(XX), bX = new RC(XX), QX = new nC(XX), GX = (0, AX.J)((0, nX.createElement)(nX.Fragment, null, (0, nX.createElement)(jR, {
            controller: oX
          }), (0, nX.createElement)(vX, {
            controller: oX
          }), (0, nX.createElement)(SC, {
            controller: iX
          }), (0, nX.createElement)(TC, {
            controller: iX
          })))
        },
        onClose: () => {
          var XX, RX, CX, fX;
          document.body.classList.remove(zC), ZC(!1), null === (XX = GX) || void 0 === XX || XX(), GX = null, oX.dispose(), null === (RX = NX) || void 0 === RX || RX.dispose(), NX = null, null === (CX = eX) || void 0 === CX || CX.dispose(), eX = null, bX = null, null === (fX = QX) || void 0 === fX || fX.dispose(), QX = null, PX = null
        },
        onPlayerAltAction: (XX, RX, CX, fX, aX, nX) => {
          uX(nX)
        },
        onPlayerAttackEntity: (XX, RX) => {
          uX(RX)
        },
        onAfterRender: (XX, RX) => {
          var CX, fX, nX, AX;
          const cX = null !== (CX = PX) && void 0 !== CX && CX.readDrawnPosition(aX, LX) ? LX : null;
          TX && PX && zX(PX, TX, cX), PX && cX && SX(PX, cX), oX.frame(RX.cameraHeading, cX), null === (fX = NX) || void 0 === fX || fX.frame(RX), null === (nX = eX) || void 0 === nX || nX.onAfterRender(RX.cameraPosition), null === (AX = bX) || void 0 === AX || AX.frame(cX), iX.frame(oX.getView().shown)
        },
        onReceivedMessageFromServer: (XX, RX) => {
          var CX;
          if ("secretSantaHint" === XX) oX.receiveHint(RX), null === (CX = NX) || void 0 === CX || CX.receiveHint(RX);
          else if ("secretSantaStatus" === XX) {
            var fX;
            oX.receiveStatus(RX), null === (fX = NX) || void 0 === fX || fX.receiveStatus(RX)
          } else if ("secretSantaWrap" === XX) {
            TX && jX(TX, null);
            const {
              santaWrapMs: XX,
              santaWrapDone: CX
            } = RX;
            oX.receiveWrap(XX, CX)
          } else if ("secretSantaMarket" === XX) {
            var aX;
            null === (aX = NX) || void 0 === aX || aX.reset(), oX.receiveMarket(RX)
          } else if ("secretSantaBells" === XX) {
            var nX;
            const {
              santaBellsLevel: XX
            } = RX;
            oX.receiveBells(XX), null === (nX = NX) || void 0 === nX || nX.setBells(XX)
          } else if ("secretSantaFx" === XX) {
            var AX;
            const XX = RX;
            "toTunnel" === XX.santaFxKind && oX.snowBlink(), null === (AX = NX) || void 0 === AX || AX.receiveFx(XX)
          } else if ("secretSantaFlyover" === XX) {
            var LX;
            null === (LX = bX) || void 0 === LX || LX.ld(RX), iX.receiveFlyover(RX.santaFlyoverWaitMs)
          } else if ("secretSantaPodium" === XX) {
            const {
              santaPodiumShown: XX
            } = RX;
            var cX;
            if (ZC(XX), !XX) null === (cX = QX) || void 0 === cX || cX.resend()
          }
        }
      }
    }
  },
  40071: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => aX
    });
    var fX = CX(395);
    const aX = (0, fX.Wb)([0, 0, -1]),
      nX = [{
        name: "S",
        bearing: (0, fX.Wb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, fX.Wb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: aX
      }, {
        name: "W",
        bearing: (0, fX.Wb)([1, 0, 0])
      }]
  },
  40062: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX
    });
    var fX = CX(40071);

    function aX(XX, RX, CX) {
      return [100 * (CX.mapMaxX - XX) / (CX.mapMaxX - CX.mapMinX), 100 * (RX - CX.mapMinZ) / (CX.mapMaxZ - CX.mapMinZ)]
    }

    function nX(XX, RX, CX, nX) {
      const [AX, oX] = aX(XX, RX, nX), iX = fX.g - CX;
      return {
        rotation: iX,
        transform: `rotate(${iX}rad) translate(-${AX}%, -${oX}%)`
      }
    }
  },
  40786: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX,
      h: () => nX
    });
    const fX = 1 / .6,
      aX = {
        kind: "smokePuff"
      };
    class nX {
      constructor(XX, RX, CX) {
        this.style = XX, this.dh = RX, this.half = CX, this.particles = null, this.lastFrame = -1
      }
      emit(XX, RX, CX) {
        let nX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return CX !== this.lastFrame && (this.lastFrame = CX, this.particles || (this.particles = XX.createParticles(function(XX, RX) {
          const [
            [CX, nX, AX],
            [oX, iX, LX]
          ] = XX.colours;
          return {
            texture: XX.soft ? aX : "square_particle",
            dh: RX,
            minLifeTime: XX.life[0] / fX,
            maxLifeTime: XX.life[1] / fX,
            minEmitPower: XX.power[0] * fX,
            maxEmitPower: XX.power[1] * fX,
            minSize: XX.size[0],
            maxSize: XX.size[1],
            emitRate: 0,
            gravity: [0, XX.lift * fX * fX, 0],
            dir1: [-XX.spread, 1, -XX.spread],
            dir2: [XX.spread, 1, XX.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [CX, nX, AX, XX.alpha],
              maxColor: [oX, iX, LX, XX.alpha]
            }, {
              timeFraction: 1,
              minColor: [CX, nX, AX, 0],
              maxColor: [oX, iX, LX, 0]
            }],
            blendMode: XX.blendMode
          }
        }(this.style, this.dh), {
          pos: RX,
          half: this.half
        })), this.particles.moveTo(RX, this.half), this.particles.emit(nX), !0)
      }
      dispose() {
        var XX;
        null === (XX = this.particles) || void 0 === XX || XX.stop(), this.particles = null
      }
    }
  },
  40485: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    const fX = 1400,
      aX = .45;

    function nX(XX) {
      return XX < fX ? Math.pow(fX / XX, aX) : 1
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);