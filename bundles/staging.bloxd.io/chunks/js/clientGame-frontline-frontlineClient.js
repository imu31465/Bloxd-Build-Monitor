export const id = 20;
export const ids = [20, 34];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  36932: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      e: () => NU,
      f: () => dU,
      j: () => AU,
      l: () => xU
    });
    var tU = FU(55),
      aU = FU(5075),
      gU = FU(4003),
      pU = FU(25);
    const nU = 8,
      NU = "InGameHeaderContainer",
      dU = "TopRightElements";

    function AU(UU) {
      const [uU] = (0, aU.c)(), [FU, gU] = (0, tU.useState)(!1);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const uU = document.querySelector(`.${NU}`),
          FU = document.querySelector(`.${dU}`),
          tU = () => {
            const tU = UU.getBoundingClientRect(),
              aU = uU ? uU.getBoundingClientRect().right : 0,
              pU = FU ? FU.getBoundingClientRect().left : window.innerWidth,
              NU = tU.left < aU + nU,
              dU = tU.right > pU - nU;
            gU(NU || dU)
          };
        tU();
        const aU = new ResizeObserver(tU);
        return aU.observe(UU), uU && aU.observe(uU), FU && aU.observe(FU), () => {
          aU.disconnect()
        }
      }), [UU, uU]), FU
    }
    const oU = `.InGameUi .${NU}`,
      WU = [oU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      KU = 1e3;

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aU, NU] = (0, tU.useState)(null);
      return (0, tU.useLayoutEffect)((() => {
        if (!UU) return;
        const tU = new ResizeObserver((() => {
          dU()
        }));
        tU.observe(UU), uU && uU !== UU && tU.observe(uU);
        let aU = [];

        function dU() {
          var gU, pU, dU;
          const AU = UU.getBoundingClientRect(),
            KU = function() {
              const UU = WU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const uU of UU) aU.includes(uU) || tU.observe(uU);
              for (const uU of aU) UU.includes(uU) || tU.unobserve(uU);
              return aU = UU, UU
            }(),
            xU = KU.filter((UU => {
              const uU = UU.getBoundingClientRect();
              return uU.width > 0 && uU.height > 0 && AU.left < uU.right + nU && AU.right > uU.left - nU
            }));
          if (0 === xU.length && !FU) return void NU(null);
          const LU = KU.find((UU => UU.matches(oU))),
            eU = Math.max(null !== (gU = null === LU || void 0 === LU ? void 0 : LU.getBoundingClientRect().bottom) && void 0 !== gU ? gU : 0, ...xU.map((UU => UU.getBoundingClientRect().bottom))),
            bU = null !== (pU = null === uU || void 0 === uU || null === (dU = uU.offsetParent) || void 0 === dU ? void 0 : dU.getBoundingClientRect().top) && void 0 !== pU ? pU : 0;
          NU(Math.ceil(eU + nU / 2) - Math.round(bU))
        }
        const AU = setInterval(dU, KU);
        dU(), window.addEventListener("resize", dU);
        const xU = (0, pU.j)(gU.e, dU);
        return () => {
          tU.disconnect(), clearInterval(AU), window.removeEventListener("resize", dU), xU()
        }
      }), [UU, uU, FU]), aU
    }
  },
  39982: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => aU,
      j: () => gU
    });
    var tU = FU(55);

    function aU(UU) {
      return nU(UU, NU)
    }

    function gU(UU) {
      return nU(UU, dU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function nU(UU, uU) {
      const [, FU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (0 === UU) return;
        const tU = window.setInterval((() => {
          const tU = uU(UU);
          FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
            endsAt: UU,
            value: tU
          }))
        }), 250);
        return () => {
          window.clearInterval(tU)
        }
      }), [UU, uU]), uU(UU)
    }

    function NU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function dU(UU) {
      return Math.max(0, Math.ceil(NU(UU)))
    }
  },
  40031: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    const tU = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function aU(UU, uU, FU) {
      const aU = Math.abs(UU - uU),
        gU = Date.now() - FU;
      for (const pU of tU)
        if (UU < pU.maxDist) return aU >= pU.hardUpdateDist || gU > pU.timeBetweenSoftChecks && aU >= pU.softUpdateDist;
      return !1
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  41887: (UU, uU, FU) => {
    function tU(UU, uU, FU) {
      var tU;
      const {
        width: aU,
        height: gU
      } = FU, pU = null !== (tU = UU.text) && void 0 !== tU ? tU : UU, nU = (pU.x / 100 - .5) * aU, NU = (pU.y / 100 - .5) * gU, dU = aU / 2 - uU.x;
      if (null !== UU.text && Math.abs(nU) <= dU && NU >= uU.top - gU / 2 && NU <= gU / 2 - uU.bottom) return {
        x: pU.x,
        y: pU.y
      };
      const AU = Math.min(0 === nU ? 1 / 0 : dU / Math.abs(nU), NU > 0 ? (gU / 2 - uU.bottom) / NU : NU < 0 ? (uU.top - gU / 2) / NU : 1 / 0);
      return !Number.isFinite(AU) || AU < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + nU * AU / aU * 100,
        y: 50 + NU * AU / gU * 100
      }
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  42679: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    const tU = 1e3;

    function aU(UU, uU) {
      const FU = performance.now() + UU;
      return 0 !== uU && Math.abs(FU - uU) < tU ? uU : FU
    }
  },
  42943: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU
    });
    var tU = FU(40031),
      aU = FU(1424),
      gU = FU(1498),
      pU = FU(41820),
      nU = FU(41887);
    class NU {
      constructor(UU, uU) {
        var FU;
        this.classes = UU, this.distanceKey = uU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Rx = !1, this.eC = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.eC), null === (FU = window.visualViewport) || void 0 === FU || FU.addEventListener("resize", this.eC)
      }
      bindMarker(UU) {
        const uU = this.refs.get(UU);
        if (uU) return uU;
        const FU = uU => {
          var tU;
          null === (tU = this.markers.get(UU)) || void 0 === tU || tU.stopObserving(), this.markers.delete(UU), uU && !this.Rx ? (this.markers.set(UU, this.mount(uU)), this.refs.set(UU, FU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, FU), FU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, uU, FU, tU, aU) {
        const gU = this.markers.get(UU);
        gU && (gU.target ??= [0, 0, 0], gU.target[0] = uU, gU.target[1] = FU, gU.target[2] = tU, this.place(gU), this.Up(gU, aU && Math.hypot(uU - aU[0], FU - aU[1], tU - aU[2])))
      }
      toggleClass(UU, uU, FU) {
        var tU;
        null === (tU = this.markers.get(UU)) || void 0 === tU || tU.root.classList.toggle(uU, FU)
      }
      dispose() {
        var UU;
        this.Rx = !0, window.removeEventListener("resize", this.eC), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.eC);
        for (const uU of this.markers.values()) uU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: uU,
          viewport: FU
        } = this;
        if (!uU || !UU.target) return;
        const tU = (50 - uU.screenBandPct.y) / 100 * FU.height,
          aU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + tU
          },
          gU = uU.projectWorldPosToViewport(UU.target),
          NU = null !== gU && void 0 !== gU ? gU : uU.projectWorldPosToScreenPos(UU.target),
          dU = (0, nU.e)({
            x: NU.x,
            y: NU.y,
            text: gU
          }, aU, FU);
        (0, pU.e)(UU.root, Math.round(100 * dU.x) / 100, Math.round(100 * dU.y) / 100)
      }
      Up(UU, uU) {
        if (null === uU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const FU = Date.now();
        (null === UU.metres || (0, tU.e)(uU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(uU), UU.metresShownAt = FU, UU.distance.textContent = (0, aU.x)(gU.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const uU = {
            root: UU,
            distance: UU.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          FU = UU.querySelector(`.${this.classes.labels}`),
          tU = new ResizeObserver((() => {
            uU.halfSize = {
              width: Math.max(UU.offsetWidth, FU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, uU.labelsBelow = FU.offsetTop + FU.offsetHeight - UU.offsetHeight, this.place(uU)
          }));
        return tU.observe(UU, {
          box: "border-box"
        }), tU.observe(FU, {
          box: "border-box"
        }), uU.stopObserving = () => {
          tU.disconnect()
        }, uU
      }
    }
  },
  42923: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => du
    });
    const tU = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var aU = FU(55),
      gU = FU(3919),
      pU = FU(42930),
      nU = FU(40334),
      NU = FU(39997),
      dU = FU(2155),
      AU = FU(25);
    const oU = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const WU = 32;

    function KU(UU, uU, FU, tU) {
      return {
        tag: "line",
        attrs: {
          x1: UU,
          y1: uU,
          x2: FU,
          y2: tU,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function xU(UU) {
      return {
        tag: "circle",
        attrs: {
          cx: WU,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WU,
          r: UU,
          class: "Fill"
        }
      }
    }

    function LU(UU, uU) {
      return {
        tag: "path",
        attrs: {
          d: UU,
          "stroke-width": uU
        }
      }
    }

    function eU(UU, uU, FU) {
      return {
        tag: "circle",
        attrs: {
          cx: WU,
          cy: WU,
          r: UU,
          "stroke-width": uU,
          class: FU
        }
      }
    }

    function bU(UU, uU, FU) {
      return {
        tag: "text",
        attrs: {
          x: UU,
          y: uU,
          class: "Fill Label"
        },
        text: FU
      }
    }
    const qU = {
      pistol: UU => [KU(WU, WU - UU - 5, WU, WU - UU), KU(WU - UU - 5, WU, WU - UU, WU), KU(WU + UU, WU, WU + UU + 5, WU), xU(1.4)],
      rifle: UU => [KU(WU, WU - UU - 8, WU, WU - UU), KU(WU, WU + UU, WU, WU + UU + 8), KU(WU - UU - 8, WU, WU - UU, WU), KU(WU + UU, WU, WU + UU + 8, WU), xU(1)],
      smg: UU => {
        const uU = Math.PI / 2,
          FU = [];
        for (let pU = 0; pU < 4; pU++) FU.push((aU = pU * uU + .35, gU = (pU + 1) * uU - .35, LU(`M${WU+(tU=6+UU)*Math.cos(aU)} ${WU+tU*Math.sin(aU)} A${tU} ${tU} 0 0 1 ${WU+tU*Math.cos(gU)} ${WU+tU*Math.sin(gU)}`, 2)));
        var tU, aU, gU;
        return [...FU, xU(1.4)]
      },
      shotgun: UU => [eU(UU, 3, "Ring Outline"), eU(UU, 1.5, "Ring")],
      marksman: UU => [LU(`M${26-UU/2} ${39+UU/2} L32 33 L${38+UU/2} ${39+UU/2}`, 2), KU(14 - UU, WU, 24 - UU, WU, 1.5), KU(40 + UU, WU, 50 + UU, WU, 1.5), KU(14 - UU, 30, 14 - UU, 34, 1.5), KU(50 + UU, 30, 50 + UU, 34, 1.5)],
      machineGun: UU => {
        const uU = 10 + UU,
          FU = [];
        for (const [tU, aU] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) FU.push(LU(`M${WU+tU*uU} ${WU+aU*(uU-5)} L${WU+tU*uU} ${WU+aU*uU} L${WU+tU*(uU-5)} ${WU+aU*uU}`, 2));
        return [...FU, KU(WU, 28, WU, 36, 1.5), KU(28, WU, 36, WU, 1.5)]
      },
      launcher: () => [KU(14, 30, 50, 30, 1.5), KU(WU, 24, WU, 52, 1.5), KU(28, 38, 36, 38, 1.5), KU(29, 44, 35, 44, 1.5), KU(30, 50, 34, 50, 1.5), bU(38, 40, "100"), bU(37, 46, "200"), xU(1.4, 30)],
      melee: () => [LU("M32 26 L38 32 L32 38 L26 32 Z", 1.5), xU(1.2)],
      throwable: () => [xU(1.6)]
    };

    function CU(UU) {
      let {
        tag: uU,
        attrs: FU,
        text: tU
      } = UU, aU = `<${uU}`;
      for (const [gU, pU] of Object.entries(FU)) aU += ` ${gU}="${pU}"`;
      return void 0 === tU ? `${aU}/>` : `${aU}>${tU}</${uU}>`
    }
    class vU {
      constructor(UU, uU) {
        this.api = UU, this.localPlayerId = uU, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = UU => {
          this.element = UU, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, UU && !this.enabled && (UU.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, dU.getRemInPx)()))
        }, this.tokens = [AU.h.subscribe("aimingOverlay", (UU => {
          this.sniperOverlay = "sniper" === UU
        })), AU.h.subscribe("mouseState", (UU => {
          let {
            isDown: uU
          } = UU;
          this.mouseDown = uU
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      QG(UU) {
        UU !== this.enabled && (this.enabled = UU, this.drawnVisible = null, UU || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(UU, uU) {
        var FU, tU;
        if (!this.enabled) return;
        const {
          api: aU
        } = this, gU = aU.isAlive(this.localPlayerId) && null !== (FU = null === (tU = aU.kaU(this.localPlayerId)) || void 0 === tU ? void 0 : tU.name) && void 0 !== FU ? FU : null, pU = (nU = gU) && oU[nU] || null;
        var nU;
        if (this.setOwnsCrosshair(null !== pU), !this.element) return;
        const NU = aU.getHeldGunInaccuracy(),
          dU = null !== NU,
          AU = null !== pU && !this.sniperOverlay && aU.isCrosshairShown();
        if (AU !== this.drawnVisible && (this.drawnVisible = AU, this.element.style.display = AU ? "block" : "none"), !AU) return;
        const WU = dU ? function(UU) {
            return "launcher" === UU || "melee" === UU || "throwable" === UU ? "none" : "shotgun" === UU ? "cone" : "offset"
          }(pU) : "none",
          KU = null !== NU && void 0 !== NU ? NU : 0;
        "cone" === WU ? this.drawCone(pU, this.coneRadiusVh(KU, uU) * this.gapPerVh, UU) : (this.coneDrawn = !1, this.draw(pU, "none" === WU ? 2 : this.offsetGap(KU)));
        const xU = !dU && this.mouseDown;
        xU !== this.drawnPressed && (this.drawnPressed = xU, this.element.classList.toggle("Pressed", xU))
      }
      dispose() {
        for (const UU of this.tokens) AU.h.unsubscribe(UU);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(UU, uU) {
        var FU, tU;
        UU !== this.drawnFamily ? (this.drawnFamily = UU, this.drawnGap = uU, this.element.innerHTML = function(UU, uU) {
          return `<svg viewBox="0 0 64 64">${qU[UU](uU).map(CU).join("")}</svg>`
        }(UU, uU), this.shapes = Array.from(null !== (FU = null === (tU = this.element.firstElementChild) || void 0 === tU ? void 0 : tU.children) && void 0 !== FU ? FU : [])) : uU !== this.drawnGap && (this.drawnGap = uU, function(UU, uU, FU) {
          const tU = qU[uU](FU);
          for (let aU = 0; aU < tU.length; aU++)
            for (const [uU, FU] of Object.entries(tU[aU].attrs)) {
              const tU = String(FU);
              UU[aU].getAttribute(uU) !== tU && UU[aU].setAttribute(uU, tU)
            }
        }(this.shapes, UU, uU))
      }
      drawCone(UU, uU, FU) {
        UU === this.drawnFamily && this.coneDrawn ? this.shownRadius += (uU - this.shownRadius) * (1 - Math.exp(-FU / 80)) : this.shownRadius = uU, this.coneDrawn = !0, this.draw(UU, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(UU, uU) {
        if (!(uU > 0)) return 1;
        const FU = UU * nU.k / 2;
        return Math.max(50 * Math.tan(FU) / uU, 1)
      }
      offsetGap(UU) {
        const uU = 2 + ((0, NU.i)(UU) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * uU) / 2)
      }
      setOwnsCrosshair(UU) {
        UU !== this.ownsCrosshair && (this.ownsCrosshair = UU, document.body.classList.toggle("FrontlineCustomCrosshair", UU))
      }
    }
    var iU = FU(1331),
      sU = FU.n(iU),
      GU = FU(39947),
      PU = FU(36932),
      hU = FU(1424),
      EU = FU(1789),
      yU = FU(39982),
      cU = FU(42934),
      zU = FU(42679);
    const JU = "frontlineHudChanged",
      SU = "frontlineScoreboardChanged";
    class ZU {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      ro(UU) {
        this.wire = UU, AU.h.ao(JU, UU, !0)
      }
      receiveScoreboard(UU) {
        const uU = "scoreboard" === UU[0] ? (0, zU.e)(UU[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: UU,
          endsAt: uU
        }, AU.h.ao(SU, this.scoreboard, !0)
      }
    }
    var jU = FU(1548);
    const QU = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function rU(UU) {
      let {
        className: uU,
        point: FU
      } = UU;
      const [tU, aU, gU, pU, nU, NU] = FU;
      return (0, jU.jsxs)("div", {
        className: sU()(uU, `Owner-${aU||"None"}`, `Leader-${pU||"None"}`, {
          Contested: nU,
          Here: NU
        }),
        children: [(0, jU.jsx)("span", {
          className: "FrontlinePointLetter",
          children: tU
        }), (0, jU.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${gU}%`
          }
        })]
      })
    }
    const IU = (0, aU.memo)((function(UU) {
        let {
          points: uU,
          markers: FU
        } = UU;
        const {
          t: tU
        } = (0, hU.C)();
        return uU ? (0, jU.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: uU.map((UU => {
            const [uU, , , , , , , aU] = UU;
            return (0, jU.jsxs)("div", {
              ref: FU.points.bindMarker(uU),
              className: "FrontlinePointMarker",
              children: [(0, jU.jsx)(rU, {
                className: "FrontlinePointMarkerTile",
                point: UU
              }), (0, jU.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [aU && (0, jU.jsx)("span", {
                  className: sU()("FrontlinePointMarkerHomeTurf", `Team-${aU}`),
                  children: tU("frontlineHud:homeTurf", {
                    team: tU(QU[aU])
                  })
                }), (0, jU.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, uU)
          }))
        }) : null
      })),
      kU = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      BU = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function MU(UU) {
      let {
        hud: uU,
        crosshair: FU,
        damage: tU,
        markers: aU
      } = UU;
      const gU = (0, EU.h)(JU, uU.getWire()),
        pU = (0, EU.h)(SU, uU.getScoreboard());
      return (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsx)(cU.e, {
          controller: tU
        }), (0, jU.jsx)(IU, {
          points: "scoreboard" === pU.wire[0] ? pU.wire[6] : null,
          markers: aU
        }), (0, jU.jsx)(RU, {
          view: pU
        }), (0, jU.jsx)("div", {
          className: "FrontlineReticle",
          ref: FU.bindElement
        }), (0, jU.jsx)(GU.g, {
          children: (0, jU.jsx)(XU, {
            wire: gU
          })
        })]
      })
    }
    const XU = (0, aU.memo)((function(UU) {
        let {
          wire: uU
        } = UU;
        const {
          t: FU
        } = (0, hU.C)();
        if ("capture" === uU[0]) {
          const [, UU, tU, aU, gU, pU, nU] = uU, NU = Math.round(aU / 100 * 24);
          return (0, jU.jsxs)("div", {
            className: sU()("FrontlinePlate", `Status-${tU}`, `Leader-${gU||"None"}`),
            children: [(0, jU.jsx)(TU, {}), (0, jU.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, jU.jsx)("span", {
                className: "FrontlineObjective",
                children: UU
              }), (0, jU.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, jU.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: FU("frontlineHud:objective", {
                    point: UU,
                    friendly: pU,
                    enemy: nU
                  })
                }), (0, jU.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: FU(kU[tU])
                })]
              }), (0, jU.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(aU).padStart(3, "0"), (0, jU.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, jU.jsx)(lU, {
              segments: 24,
              lit: NU
            })]
          })
        }
        if ("alert" === uU[0]) {
          const [, UU, tU, aU] = uU;
          return (0, jU.jsxs)("div", {
            className: sU()("FrontlinePlate", "FrontlineAlert", `Tone-${aU}`),
            children: [(0, jU.jsx)(TU, {}), (0, jU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: FU(BU[UU])
            }), (0, jU.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: tU
            })]
          })
        }
        return null
      })),
      RU = (0, aU.memo)((function(UU) {
        let {
          view: uU
        } = UU;
        const {
          t: FU
        } = (0, hU.C)(), tU = (0, aU.useRef)(null), gU = function(UU, uU) {
          const [FU, tU] = (0, aU.useState)(!1);
          return (0, aU.useLayoutEffect)((() => {
            const uU = UU.current;
            if (!uU) return;
            const FU = document.querySelector(`.${PU.e}`),
              aU = document.querySelector(`.${PU.f}`),
              gU = () => {
                var UU;
                const gU = uU.querySelector(".FrontlineTeamTrack"),
                  pU = (0, dU.getRemInPx)(),
                  nU = uU.getBoundingClientRect().width - 2 * (null !== (UU = null === gU || void 0 === gU ? void 0 : gU.getBoundingClientRect().width) && void 0 !== UU ? UU : 0),
                  NU = window.innerWidth / 2,
                  AU = FU ? FU.getBoundingClientRect().right : 0,
                  oU = aU ? aU.getBoundingClientRect().left : window.innerWidth,
                  WU = Math.min(NU - AU, oU - NU) - PU.b - nU / 2,
                  KU = WU < 6 * pU,
                  xU = KU ? (window.innerWidth - nU) / 2 - PU.b : WU;
                uU.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(xU,14*pU)))}px`), tU(KU)
              };
            gU();
            const pU = new ResizeObserver(gU);
            for (const UU of [uU, FU, aU]) UU && pU.observe(UU);
            return window.addEventListener("resize", gU), () => {
              pU.disconnect(), window.removeEventListener("resize", gU)
            }
          }), [UU, uU]), FU
        }(tU, "scoreboard" === uU.wire[0]);
        if ("scoreboard" !== uU.wire[0]) return null;
        const [, pU, nU, NU, AU, , oU] = uU.wire, WU = "Red" === pU ? "Blue" : "Red";
        return (0, jU.jsxs)("div", {
          className: sU()("FrontlineScoreboardContainer", {
            Below: gU
          }),
          children: [(0, jU.jsxs)("div", {
            ref: tU,
            className: "FrontlineScoreboard",
            children: [(0, jU.jsx)(TU, {}), (0, jU.jsx)(fU, {
              team: pU,
              tickets: nU,
              goal: AU,
              side: "Friendly"
            }), (0, jU.jsx)("div", {
              className: "FrontlinePoints",
              children: oU.map((UU => (0, jU.jsx)(rU, {
                className: "FrontlinePoint",
                point: UU
              }, UU[0])))
            }), (0, jU.jsx)(fU, {
              team: WU,
              tickets: NU,
              goal: AU,
              side: "Enemy"
            })]
          }), (0, jU.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, jU.jsx)(OU, {
              endsAt: uU.endsAt
            }), (0, jU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: FU("frontlineHud:ticketGoal", {
                goal: AU
              })
            })]
          })]
        })
      }));

    function fU(UU) {
      let {
        team: uU,
        tickets: FU,
        goal: tU,
        side: aU
      } = UU;
      const {
        t: gU
      } = (0, hU.C)(), pU = String(FU).padStart(3, "0"), nU = pU.search(/[1-9]/), NU = -1 === nU ? pU : pU.slice(0, nU), dU = Math.min(20, Math.floor(FU / tU * 20));
      return (0, jU.jsxs)("div", {
        className: sU()("FrontlineTeamScore", aU, `Team-${uU}`),
        children: [(0, jU.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, jU.jsx)("span", {
            className: "Lead",
            children: NU
          }), -1 !== nU && pU.slice(nU)]
        }), (0, jU.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, jU.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: gU(QU[uU])
          }), (0, jU.jsx)(lU, {
            segments: 20,
            lit: dU
          })]
        })]
      })
    }

    function lU(UU) {
      let {
        segments: uU,
        lit: FU
      } = UU;
      return (0, jU.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: uU
        }, ((UU, uU) => (0, jU.jsx)("i", {
          className: sU()({
            Lit: uU < FU
          })
        }, uU)))
      })
    }

    function OU(UU) {
      let {
        endsAt: uU
      } = UU;
      const FU = (0, yU.j)(uU);
      return (0, jU.jsx)("div", {
        className: sU()("FrontlineClock", {
          Urgent: FU <= 60
        }),
        children: (0, yU.d)(FU)
      })
    }

    function TU() {
      return (0, jU.jsxs)(jU.Fragment, {
        children: [(0, jU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, jU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var HU = FU(42943);
    class mU {
      constructor(UU) {
        this.hud = UU, this.points = new HU.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(UU, uU) {
        this.points.setRender(UU);
        const FU = this.hud.getScoreboard().wire;
        if ("scoreboard" === FU[0] && this.points.hasMarkers())
          for (const [tU, , , , , , aU] of FU[6]) aU && this.points.update(tU, aU[0], aU[1] + 2.5, aU[2], uU)
      }
    }
    var wU = FU(8114),
      YU = FU(4228);
    const VU = "frontlineRoundEndChanged";
    class DU {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      ro(UU) {
        const uU = "roundEnd" === UU[0] ? performance.now() + UU[5] : 0;
        this.view = {
          wire: UU,
          key: this.view.key + 1,
          endsAt: uU
        }, AU.h.ao(VU, this.view, !0)
      }
    }
    var Uu = FU(3589);
    const uu = (0, aU.lazy)((() => (0, YU.b)(Promise.all([FU.e(294), FU.e(247)]).then((() => FU(56825))), (UU => UU.FrontlineMvpLineup)))),
      Fu = [4800, 4e3, 3200],
      tu = [1, 0, 2],
      au = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      gu = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function pu(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, EU.h)(VU, uU.getView()),
        tU = (0, yU.g)(FU.endsAt);
      return "roundEnd" !== FU.wire[0] || 1e3 * tU < -2e3 ? null : (0, jU.jsx)(nu, {
        wire: FU.wire,
        secondsLeft: Math.max(0, Math.ceil(tU))
      }, FU.key)
    }
    const nu = (0, aU.memo)((function(UU) {
      let {
        wire: uU,
        secondsLeft: FU
      } = UU;
      const {
        t: gU
      } = (0, hU.C)();
      (0, aU.useEffect)((() => (0, Uu.g)()), []);
      const [, pU, nU, NU, dU, , AU, oU] = uU, WU = (0, aU.useMemo)((() => tu.filter((UU => UU < oU.length))), [oU]), KU = (0, aU.useMemo)((() => WU.map((UU => {
        const [, , , , , uU, FU] = oU[UU];
        return {
          cosmetics: tU.map(((UU, FU) => [UU, uU[FU]])),
          size: 0 === UU ? 1.15 : .85,
          heldGun: {
            name: FU,
            aimed: 0 === UU
          },
          showAfterMs: Fu[UU]
        }
      }))), [oU, WU]);
      return (0, jU.jsxs)("div", {
        className: sU()("FrontlineRoundEnd", `Result-${pU}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, jU.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, jU.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, jU.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, jU.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, jU.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (xU = gU(au[pU]), /\p{Script=Arabic}/u.test(xU) ? [xU] : (0, wU.d)(xU)).map(((UU, uU) => (0, jU.jsx)("span", {
              style: {
                "--letter": uU
              },
              children: UU
            }, uU)))]
          }), (0, jU.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [nU && "victory" === pU && (0, jU.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: gU("frontlineRoundEnd:comeback")
            }), (0, jU.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, jU.jsx)("b", {
                className: "Friendly",
                children: NU
              }), " \u2013 ", (0, jU.jsx)("b", {
                className: "Enemy",
                children: dU
              })]
            })]
          })]
        }), WU.length > 0 && (0, jU.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": WU.length
          },
          children: [(0, jU.jsx)(aU.Suspense, {
            fallback: null,
            children: (0, jU.jsx)(uu, {
              className: "FrontlineRoundEndLineup",
              players: KU
            })
          }), WU.map((UU => (0, jU.jsx)(Nu, {
            mvp: oU[UU],
            place: UU
          }, UU)))]
        }), (0, jU.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: gU("frontlineRoundEnd:nextFront", {
            map: AU,
            seconds: String(FU)
          })
        })]
      });
      var xU
    }));

    function Nu(UU) {
      let {
        mvp: uU,
        place: FU
      } = UU;
      const {
        t: tU
      } = (0, hU.C)(), [aU, gU, pU, nU, NU] = uU, [dU, AU] = tU(function(UU, uU) {
        return 1 === uU && "damage" !== UU ? `frontlineRoundEnd:${UU}One` : `frontlineRoundEnd:${UU}`
      }(pU, nU), {
        name: "\0",
        count: nU.toLocaleString()
      }).split("\0");
      return (0, jU.jsxs)("div", {
        className: sU()("FrontlineMvpCard", `Place-${FU+1}`, `Team-${gU}`),
        style: {
          "--revealMs": `${Fu[FU]}ms`
        },
        children: [(0, jU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, jU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, jU.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: tU(gu[FU])
        }), (0, jU.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [dU, (0, jU.jsx)("span", {
            className: "FrontlineMvpName",
            children: aU
          }), AU]
        }), (0, jU.jsx)("div", {
          className: "FrontlineMvpKit",
          children: NU
        })]
      })
    }
    const du = function(UU, uU, FU, tU) {
      let {
        localPlayerId: nU
      } = tU;
      const NU = new ZU,
        dU = new DU;
      let AU = null,
        oU = null,
        WU = null,
        KU = null,
        xU = null,
        LU = [!1, !1];
      const eU = () => {
        var UU, uU;
        const [FU, tU] = LU;
        null === (UU = oU) || void 0 === UU || UU.QG(!FU), null === (uU = WU) || void 0 === uU || uU.QG(!tU)
      };
      return {
        onCreate: UU => {
          AU = UU, oU = new vU(UU, nU), WU = new pU.d(UU, nU), KU = new mU(NU), eU(), xU = (0, gU.O)((0, aU.createElement)(aU.Fragment, null, (0, aU.createElement)(MU, {
            hud: NU,
            crosshair: oU,
            damage: WU,
            markers: KU
          }), (0, aU.createElement)(pu, {
            controller: dU
          })))
        },
        onClose: () => {
          var UU, uU, FU, tU;
          null === (UU = xU) || void 0 === UU || UU(), null === (uU = oU) || void 0 === uU || uU.dispose(), oU = null, null === (FU = WU) || void 0 === FU || FU.dispose(), WU = null, null === (tU = KU) || void 0 === tU || tU.points.dispose(), KU = null, AU = null
        },
        onAfterRender: (UU, uU) => {
          var FU, tU, aU, gU, pU;
          null === (FU = oU) || void 0 === FU || FU.frame(UU, uU.tanHalfFovY), null === (tU = WU) || void 0 === tU || tU.frame(uU.cameraHeading), null === (aU = KU) || void 0 === aU || aU.frame(uU, null !== (gU = null === (pU = AU) || void 0 === pU ? void 0 : pU.getPositionView(nU)) && void 0 !== gU ? gU : null)
        },
        onReceivedMessageFromServer: (UU, uU) => {
          "frontlineHud" === UU ? NU.ro(uU) : "frontlineScoreboard" === UU ? NU.receiveScoreboard(uU) : "frontlineRoundEnd" === UU ? dU.ro(uU) : "frontlinePrefs" === UU && (LU = uU, eU())
        }
      }
    }
  },
  42934: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(55),
      aU = FU(1548);
    const gU = (0, tU.memo)((function(UU) {
      let {
        controller: uU
      } = UU;
      return (0, aU.jsxs)("div", {
        className: "DamageFeedback",
        ref: uU.bindElement,
        children: [(0, aU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42930: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU
    });
    var tU = FU(25);
    const aU = "DamageFeedbackArcsShown",
      gU = .45,
      pU = .2;
    class nU {
      constructor(UU, uU) {
        let {
          arcs: FU = !0,
          edgeGlow: aU = !0,
          lowHealthShade: gU = !0,
          enabled: pU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = uU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.pu = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
          var uU, FU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== uU ? uU : null, this.arcLayer = null !== (FU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== FU ? FU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: FU,
          edgeGlow: aU,
          lowHealthShade: gU
        }, this.enabled = pU, this.token = tU.h.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: uU,
            au: FU
          } = UU;
          this.onHurt(uU, FU)
        })), this.syncHealth(), this.showCustomDamage()
      }
      QG(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showCustomDamage(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const uU of this.arcs) this.drawArcAngle(uU)
      }
      dispose() {
        tU.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aU)
      }
      showCustomDamage() {
        document.body.classList.toggle(aU, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const UU = this.api.getClientOption(this.localPlayerId, "_health"),
          uU = this.api.getClientOption(this.localPlayerId, "_shield"),
          FU = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(UU, this.readHealth) && Object.is(uU, this.readShield) && Object.is(FU, this.readMaxHealth)) return;
        if (this.readHealth = UU, this.readShield = uU, this.readMaxHealth = FU, null === UU || void 0 === UU || !FU) return this.lastHealthPool = null, this.maxHealth = null, this.pu = 1, this.dead = !1, void this.drawLow();
        const tU = UU + (null !== uU && void 0 !== uU ? uU : 0);
        if (null !== this.lastHealthPool && tU < this.lastHealthPool) {
          const UU = performance.now(),
            uU = (this.lastHealthPool - tU) / FU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + uU,
            at: this.lastDrop.at
          } : {
            frac: uU,
            at: UU
          }
        }
        this.dead = UU <= 0, this.dead && this.clearHits(), this.lastHealthPool = tU, this.maxHealth = FU, this.pu = UU > 0 ? UU / FU : 1, this.drawLow()
      }
      onHurt(UU, uU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const FU = Math.min(1, this.takeDamageFrac(uU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, FU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * FU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: uU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, uU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = dU((gU - this.pu) / .25),
          uU = dU((pU - this.pu) / .15000000000000002),
          FU = this.pu < gU;
        this.lowLayer.classList.toggle("Active", FU), this.lowLayer.classList.toggle("Critical", this.pu < pU), this.lowLayer.style.opacity = String(FU ? .55 + .3 * UU + .15 * uU : 0)
      }
      showArc(UU, uU) {
        var FU, tU;
        if (!this.arcLayer) return;
        let aU = this.arcs.find((uU => NU(uU.direction, UU) < .6));
        if (!aU) {
          const uU = document.createElement("div");
          uU.className = "DamageFeedbackArc", uU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(uU), aU = {
            element: uU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aU)
        }
        aU.direction = UU, this.drawArcAngle(aU);
        const gU = aU.fade ? Number(getComputedStyle(aU.element).opacity) : 0;
        null === (FU = aU.fade) || void 0 === FU || FU.cancel(), null === (tU = aU.pop) || void 0 === tU || tU.cancel(), aU.element.style.opacity = "1";
        const pU = aU.element.animate([{
          opacity: gU
        }, {
          opacity: 1
        }], 144);
        aU.fade = pU, aU.pop = aU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * uU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const nU = aU;
        pU.onfinish = () => {
          if (nU.fade !== pU) return;
          const UU = nU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = pU.startTime, nU.fade = UU, UU.onfinish = () => {
            nU.fade === UU && (nU.element.remove(), AU(this.arcs, nU))
          }
        }
      }
      drawArcAngle(UU) {
        const uU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(uU - UU.drawnAngle) > .005) && (UU.drawnAngle = uU, UU.element.style.rotate = `${uU}rad`)
      }
      flashEdge(UU, uU) {
        var FU, tU, aU;
        if (!this.root) return;
        let gU = this.flashes.find((uU => null === uU.angle || null === UU ? uU.angle === UU : NU(uU.angle, UU) < .5));
        if (!gU) {
          const uU = document.createElement("div");
          uU.className = "DamageFeedbackFlash";
          const FU = uU.appendChild(document.createElement("div"));
          FU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(uU, this.arcLayer), gU = {
            element: uU,
            glow: FU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(gU)
        }
        const pU = null === (FU = gU.animation) || void 0 === FU || null === (tU = FU.effect) || void 0 === tU ? void 0 : tU.getComputedTiming().progress,
          nU = null === pU || void 0 === pU ? 0 : gU.level * (1 - pU);
        gU.level = Math.min(1, Math.max(uU, nU + .6 * uU)), gU.angle = UU;
        const {
          x: dU,
          y: oU,
          rx: WU,
          ry: KU
        } = function(UU, uU) {
          const FU = window.innerWidth,
            tU = window.innerHeight;
          if (null === UU) return {
            x: FU / 2,
            y: tU / 2,
            rx: 0,
            ry: 0
          };
          const aU = Math.sin(UU),
            gU = -Math.cos(UU),
            pU = FU / 2 / Math.max(1e-6, Math.abs(aU)),
            nU = tU / 2 / Math.max(1e-6, Math.abs(gU)),
            NU = Math.min(pU, nU),
            dU = Math.round(FU / 2 + aU * NU),
            AU = Math.round(tU / 2 + gU * NU),
            oU = tU / 100 * (.85 + .25 * uU),
            WU = pU <= nU,
            KU = Math.round((WU ? 30 : 74) * oU),
            xU = Math.round((WU ? 58 : 26) * oU);
          return {
            x: dU,
            y: AU,
            rx: KU,
            ry: xU
          }
        }(UU, gU.level), {
          style: xU
        } = gU.glow;
        gU.glow.classList.toggle("Everywhere", null === UU), xU.setProperty("--glowX", `${dU}px`), xU.setProperty("--glowY", `${oU}px`), xU.setProperty("--glowRx", `${WU}px`), xU.setProperty("--glowRy", `${KU}px`), gU.element.style.transformOrigin = `${dU}px ${oU}px`, null === (aU = gU.animation) || void 0 === aU || aU.cancel();
        const LU = gU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: gU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * gU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * gU.level
        });
        gU.animation = LU;
        const eU = gU;
        LU.onfinish = () => {
          eU.animation === LU && (eU.element.remove(), AU(this.flashes, eU))
        }
      }
      clearHits() {
        for (const tU of this.arcs) {
          var UU, uU;
          null === (UU = tU.fade) || void 0 === UU || UU.cancel(), tU.fade = null, null === (uU = tU.pop) || void 0 === uU || uU.cancel(), tU.element.remove()
        }
        this.arcs.length = 0;
        for (const tU of this.flashes) {
          var FU;
          null === (FU = tU.animation) || void 0 === FU || FU.cancel(), tU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function NU(UU, uU) {
      return Math.abs(Math.atan2(Math.sin(UU - uU), Math.cos(UU - uU)))
    }

    function dU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function AU(UU, uU) {
      const FU = UU.indexOf(uU); - 1 !== FU && UU.splice(FU, 1)
    }
  },
  8114: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU
    });
    const tU = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function aU(UU) {
      return null === tU ? Array.from(UU) : Array.from(tU.segment(UU), (UU => {
        let {
          segment: uU
        } = UU;
        return uU
      }))
    }
  },
  41820: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => pU,
      i: () => gU
    });
    const tU = new WeakMap;

    function aU(UU) {
      let uU = tU.get(UU);
      return uU || (uU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, tU.set(UU, uU)), uU
    }

    function gU(UU, uU) {
      const FU = aU(UU);
      FU.hidden !== uU && (FU.hidden = uU, UU.hidden = uU)
    }

    function pU(UU, uU, FU) {
      const tU = aU(UU);
      tU.x === uU && tU.y === FU || (tU.x = uU, tU.y = FU, UU.style.translate = `${uU}vw ${FU}vh`)
    }
  },
  40361: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);