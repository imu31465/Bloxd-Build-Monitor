export const id = 20;
export const ids = [20, 34];
export const modules = {
  39550: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      d: () => wU,
      h: () => hU,
      i: () => TU
    });
    var qU = yU(36417),
      RU = yU(3796),
      DU = yU(3799),
      VU = yU(10471),
      kU = yU(1793),
      MU = yU(68),
      ZU = yU(76),
      nU = yU(1548);

    function TU() {
      var UU;
      return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
        children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function hU(UU) {
      var oU;
      let {
        show: yU
      } = UU;
      (0, kU.l)(RU.f, (0, RU.D)());
      const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
      return (0, MU.useEffect)((() => {
        var UU;
        yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
      }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
        showing: yU,
        globallyUniqueKey: "clientGameMenu",
        children: null === ZU || void 0 === ZU ? void 0 : ZU.content
      })
    }
    const PU = new Map,
      pU = new Set;

    function mU(UU, oU) {
      oU ? PU.set(UU, oU) : PU.delete(UU);
      for (const yU of pU) yU()
    }

    function CU(UU) {
      let {
        placement: oU = "bottom"
      } = UU;
      const yU = (0, MU.useRef)(null);
      return (0, MU.useLayoutEffect)((() => {
        const UU = yU.current;
        return mU(oU, UU), () => {
          PU.get(oU) === UU && mU(oU, null)
        }
      }), [oU]), (0, nU.jsx)("div", {
        ref: yU,
        id: `clientGameHud-${oU}`,
        style: {
          display: "contents"
        }
      })
    }

    function wU(UU) {
      let {
        children: oU,
        placement: yU = "bottom"
      } = UU;
      const [qU, RU] = (0, MU.useState)((() => {
        var UU;
        return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
      }));
      return (0, MU.useEffect)((() => {
        const UU = () => {
          var UU;
          RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
        };
        return pU.add(UU), UU(), () => {
          pU.delete(UU)
        }
      }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
    }
  },
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  36608: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      e: () => MU,
      h: () => ZU,
      l: () => nU,
      n: () => pU
    });
    var qU = yU(68),
      RU = yU(4929),
      DU = yU(3884),
      VU = yU(28);
    const kU = 8,
      MU = "InGameHeaderContainer",
      ZU = "TopRightElements";

    function nU(UU) {
      const [oU] = (0, RU.c)(), [yU, DU] = (0, qU.useState)(!1);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const oU = document.querySelector(`.${MU}`),
          yU = document.querySelector(`.${ZU}`),
          qU = () => {
            const qU = UU.getBoundingClientRect(),
              RU = oU ? oU.getBoundingClientRect().right : 0,
              VU = yU ? yU.getBoundingClientRect().left : window.innerWidth,
              MU = qU.left < RU + kU,
              ZU = qU.right > VU - kU;
            DU(MU || ZU)
          };
        qU();
        const RU = new ResizeObserver(qU);
        return RU.observe(UU), oU && RU.observe(oU), yU && RU.observe(yU), () => {
          RU.disconnect()
        }
      }), [UU, oU]), yU
    }
    const TU = `.InGameUi .${MU}`,
      hU = [TU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PU = 1e3;

    function pU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [RU, MU] = (0, qU.useState)(null);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const qU = new ResizeObserver((() => {
          ZU()
        }));
        qU.observe(UU), oU && oU !== UU && qU.observe(oU);
        let RU = [];

        function ZU() {
          var DU, VU, ZU;
          const nU = UU.getBoundingClientRect(),
            PU = function() {
              const UU = hU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const oU of UU) RU.includes(oU) || qU.observe(oU);
              for (const oU of RU) UU.includes(oU) || qU.unobserve(oU);
              return RU = UU, UU
            }(),
            pU = PU.filter((UU => {
              const oU = UU.getBoundingClientRect();
              return oU.width > 0 && oU.height > 0 && nU.left < oU.right + kU && nU.right > oU.left - kU
            }));
          if (0 === pU.length && !yU) return void MU(null);
          const mU = PU.find((UU => UU.matches(TU))),
            CU = Math.max(null !== (DU = null === mU || void 0 === mU ? void 0 : mU.getBoundingClientRect().bottom) && void 0 !== DU ? DU : 0, ...pU.map((UU => UU.getBoundingClientRect().bottom))),
            wU = null !== (VU = null === oU || void 0 === oU || null === (ZU = oU.offsetParent) || void 0 === ZU ? void 0 : ZU.getBoundingClientRect().top) && void 0 !== VU ? VU : 0;
          MU(Math.ceil(CU + kU / 2) - Math.round(wU))
        }
        const nU = setInterval(ZU, PU);
        ZU(), window.addEventListener("resize", ZU);
        const pU = (0, VU.o)(DU.h, ZU);
        return () => {
          qU.disconnect(), clearInterval(nU), window.removeEventListener("resize", ZU), pU()
        }
      }), [UU, oU, yU]), RU
    }
  },
  39579: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU,
      i: () => RU,
      m: () => DU
    });
    var qU = yU(68);

    function RU(UU) {
      return kU(UU, MU)
    }

    function DU(UU) {
      return kU(UU, ZU)
    }

    function VU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function kU(UU, oU) {
      const [, yU] = (0, qU.useState)(null);
      return (0, qU.useEffect)((() => {
        if (0 === UU) return;
        const qU = window.setInterval((() => {
          const qU = oU(UU);
          yU((oU => (null === oU || void 0 === oU ? void 0 : oU.endsAt) === UU && oU.value === qU ? oU : {
            endsAt: UU,
            value: qU
          }))
        }), 250);
        return () => {
          window.clearInterval(qU)
        }
      }), [UU, oU]), oU(UU)
    }

    function MU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function ZU(UU) {
      return Math.max(0, Math.ceil(MU(UU)))
    }
  },
  39602: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU
    });
    const qU = [{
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

    function RU(UU, oU, yU) {
      const RU = Math.abs(UU - oU),
        DU = Date.now() - yU;
      for (const VU of qU)
        if (UU < VU.maxDist) return RU >= VU.hardUpdateDist || DU > VU.timeBetweenSoftChecks && RU >= VU.softUpdateDist;
      return !1
    }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  41480: (UU, oU, yU) => {
    function qU(UU, oU, yU) {
      var qU;
      const {
        width: RU,
        height: DU
      } = yU, VU = null !== (qU = UU.text) && void 0 !== qU ? qU : UU, kU = (VU.x / 100 - .5) * RU, MU = (VU.y / 100 - .5) * DU, ZU = RU / 2 - oU.x;
      if (null !== UU.text && Math.abs(kU) <= ZU && MU >= oU.top - DU / 2 && MU <= DU / 2 - oU.bottom) return {
        x: VU.x,
        y: VU.y
      };
      const nU = Math.min(0 === kU ? 1 / 0 : ZU / Math.abs(kU), MU > 0 ? (DU / 2 - oU.bottom) / MU : MU < 0 ? (oU.top - DU / 2) / MU : 1 / 0);
      return !Number.isFinite(nU) || nU < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + kU * nU / RU * 100,
        y: 50 + MU * nU / DU * 100
      }
    }
    yU.d(oU, {
      e: () => qU
    })
  },
  42283: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => RU
    });
    const qU = 1e3;

    function RU(UU, oU) {
      const yU = performance.now() + UU;
      return 0 !== oU && Math.abs(yU - oU) < qU ? oU : yU
    }
  },
  42552: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => MU
    });
    var qU = yU(39602),
      RU = yU(1440),
      DU = yU(1510),
      VU = yU(41426),
      kU = yU(41480);
    class MU {
      constructor(UU, oU) {
        var yU;
        this.classes = UU, this.distanceKey = oU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Np = !1, this.mF = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mF), null === (yU = window.visualViewport) || void 0 === yU || yU.addEventListener("resize", this.mF)
      }
      bindMarker(UU) {
        const oU = this.refs.get(UU);
        if (oU) return oU;
        const yU = oU => {
          var qU;
          null === (qU = this.markers.get(UU)) || void 0 === qU || qU.stopObserving(), this.markers.delete(UU), oU && !this.Np ? (this.markers.set(UU, this.mount(oU)), this.refs.set(UU, yU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, yU), yU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, oU, yU, qU, RU) {
        const DU = this.markers.get(UU);
        DU && (DU.target ??= [0, 0, 0], DU.target[0] = oU, DU.target[1] = yU, DU.target[2] = qU, this.place(DU), this.mo(DU, RU && Math.hypot(oU - RU[0], yU - RU[1], qU - RU[2])))
      }
      dispose() {
        var UU;
        this.Np = !0, window.removeEventListener("resize", this.mF), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.mF);
        for (const oU of this.markers.values()) oU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: oU,
          viewport: yU
        } = this;
        if (!oU || !UU.target) return;
        const qU = (50 - oU.screenBandPct.y) / 100 * yU.height,
          RU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + qU
          },
          DU = oU.projectWorldPosToViewport(UU.target),
          MU = null !== DU && void 0 !== DU ? DU : oU.projectWorldPosToScreenPos(UU.target),
          ZU = (0, kU.e)({
            x: MU.x,
            y: MU.y,
            text: DU
          }, RU, yU);
        (0, VU.c)(UU.root, Math.round(100 * ZU.x) / 100, Math.round(100 * ZU.y) / 100)
      }
      mo(UU, oU) {
        if (null === oU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const yU = Date.now();
        (null === UU.metres || (0, qU.e)(oU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(oU), UU.metresShownAt = yU, UU.distance.textContent = (0, RU.B)(DU.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const oU = {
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
          yU = UU.querySelector(`.${this.classes.labels}`),
          qU = new ResizeObserver((() => {
            oU.halfSize = {
              width: Math.max(UU.offsetWidth, yU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, oU.labelsBelow = yU.offsetTop + yU.offsetHeight - UU.offsetHeight, this.place(oU)
          }));
        return qU.observe(UU, {
          box: "border-box"
        }), qU.observe(yU, {
          box: "border-box"
        }), oU.stopObserving = () => {
          qU.disconnect()
        }, oU
      }
    }
  },
  42536: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => Zo
    });
    const qU = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var RU = yU(68),
      DU = yU(3796),
      VU = yU(42543),
      kU = yU(39906),
      MU = yU(39584),
      ZU = yU(2105),
      nU = yU(28);
    const TU = {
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
    const hU = 32;

    function PU(UU, oU, yU, qU) {
      return {
        tag: "line",
        attrs: {
          x1: UU,
          y1: oU,
          x2: yU,
          y2: qU,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function pU(UU) {
      return {
        tag: "circle",
        attrs: {
          cx: hU,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hU,
          r: UU,
          class: "Fill"
        }
      }
    }

    function mU(UU, oU) {
      return {
        tag: "path",
        attrs: {
          d: UU,
          "stroke-width": oU
        }
      }
    }

    function CU(UU, oU, yU) {
      return {
        tag: "circle",
        attrs: {
          cx: hU,
          cy: hU,
          r: UU,
          "stroke-width": oU,
          class: yU
        }
      }
    }

    function wU(UU, oU, yU) {
      return {
        tag: "text",
        attrs: {
          x: UU,
          y: oU,
          class: "Fill Label"
        },
        text: yU
      }
    }
    const KU = {
      pistol: UU => [PU(hU, hU - UU - 5, hU, hU - UU), PU(hU - UU - 5, hU, hU - UU, hU), PU(hU + UU, hU, hU + UU + 5, hU), pU(1.4)],
      rifle: UU => [PU(hU, hU - UU - 8, hU, hU - UU), PU(hU, hU + UU, hU, hU + UU + 8), PU(hU - UU - 8, hU, hU - UU, hU), PU(hU + UU, hU, hU + UU + 8, hU), pU(1)],
      smg: UU => {
        const oU = Math.PI / 2,
          yU = [];
        for (let VU = 0; VU < 4; VU++) yU.push((RU = VU * oU + .35, DU = (VU + 1) * oU - .35, mU(`M${hU+(qU=6+UU)*Math.cos(RU)} ${hU+qU*Math.sin(RU)} A${qU} ${qU} 0 0 1 ${hU+qU*Math.cos(DU)} ${hU+qU*Math.sin(DU)}`, 2)));
        var qU, RU, DU;
        return [...yU, pU(1.4)]
      },
      shotgun: UU => [CU(UU, 3, "Ring Outline"), CU(UU, 1.5, "Ring")],
      marksman: UU => [mU(`M${26-UU/2} ${39+UU/2} L32 33 L${38+UU/2} ${39+UU/2}`, 2), PU(14 - UU, hU, 24 - UU, hU, 1.5), PU(40 + UU, hU, 50 + UU, hU, 1.5), PU(14 - UU, 30, 14 - UU, 34, 1.5), PU(50 + UU, 30, 50 + UU, 34, 1.5)],
      machineGun: UU => {
        const oU = 10 + UU,
          yU = [];
        for (const [qU, RU] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) yU.push(mU(`M${hU+qU*oU} ${hU+RU*(oU-5)} L${hU+qU*oU} ${hU+RU*oU} L${hU+qU*(oU-5)} ${hU+RU*oU}`, 2));
        return [...yU, PU(hU, 28, hU, 36, 1.5), PU(28, hU, 36, hU, 1.5)]
      },
      launcher: () => [PU(14, 30, 50, 30, 1.5), PU(hU, 24, hU, 52, 1.5), PU(28, 38, 36, 38, 1.5), PU(29, 44, 35, 44, 1.5), PU(30, 50, 34, 50, 1.5), wU(38, 40, "100"), wU(37, 46, "200"), pU(1.4, 30)],
      melee: () => [mU("M32 26 L38 32 L32 38 L26 32 Z", 1.5), pU(1.2)],
      throwable: () => [pU(1.6)]
    };

    function FU(UU) {
      let {
        tag: oU,
        attrs: yU,
        text: qU
      } = UU, RU = `<${oU}`;
      for (const [DU, VU] of Object.entries(yU)) RU += ` ${DU}="${VU}"`;
      return void 0 === qU ? `${RU}/>` : `${RU}>${qU}</${oU}>`
    }
    class eU {
      constructor(UU, oU) {
        this.api = UU, this.localPlayerId = oU, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = UU => {
          this.element = UU, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, UU && !this.enabled && (UU.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, ZU.getRemInPx)()))
        }, this.tokens = [nU.m.subscribe("aimingOverlay", (UU => {
          this.sniperOverlay = "sniper" === UU
        })), nU.m.subscribe("mouseState", (UU => {
          let {
            isDown: oU
          } = UU;
          this.mouseDown = oU
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      KJ(UU) {
        UU !== this.enabled && (this.enabled = UU, this.drawnVisible = null, UU || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(UU, oU) {
        var yU, qU;
        if (!this.enabled) return;
        const {
          api: RU
        } = this, DU = RU.isAlive(this.localPlayerId) && null !== (yU = null === (qU = RU.PDU(this.localPlayerId)) || void 0 === qU ? void 0 : qU.name) && void 0 !== yU ? yU : null, VU = (kU = DU) && TU[kU] || null;
        var kU;
        if (this.setOwnsCrosshair(null !== VU), !this.element) return;
        const MU = RU.getHeldGunInaccuracy(),
          ZU = null !== MU,
          nU = null !== VU && !this.sniperOverlay && RU.isCrosshairShown();
        if (nU !== this.drawnVisible && (this.drawnVisible = nU, this.element.style.display = nU ? "block" : "none"), !nU) return;
        const hU = ZU ? function(UU) {
            return "launcher" === UU || "melee" === UU || "throwable" === UU ? "none" : "shotgun" === UU ? "cone" : "offset"
          }(VU) : "none",
          PU = null !== MU && void 0 !== MU ? MU : 0;
        "cone" === hU ? this.drawCone(VU, this.coneRadiusVh(PU, oU) * this.gapPerVh, UU) : (this.coneDrawn = !1, this.draw(VU, "none" === hU ? 2 : this.offsetGap(PU)));
        const pU = !ZU && this.mouseDown;
        pU !== this.drawnPressed && (this.drawnPressed = pU, this.element.classList.toggle("Pressed", pU))
      }
      dispose() {
        for (const UU of this.tokens) nU.m.unsubscribe(UU);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(UU, oU) {
        var yU, qU;
        UU !== this.drawnFamily ? (this.drawnFamily = UU, this.drawnGap = oU, this.element.innerHTML = function(UU, oU) {
          return `<svg viewBox="0 0 64 64">${KU[UU](oU).map(FU).join("")}</svg>`
        }(UU, oU), this.shapes = Array.from(null !== (yU = null === (qU = this.element.firstElementChild) || void 0 === qU ? void 0 : qU.children) && void 0 !== yU ? yU : [])) : oU !== this.drawnGap && (this.drawnGap = oU, function(UU, oU, yU) {
          const qU = KU[oU](yU);
          for (let RU = 0; RU < qU.length; RU++)
            for (const [oU, yU] of Object.entries(qU[RU].attrs)) {
              const qU = String(yU);
              UU[RU].getAttribute(oU) !== qU && UU[RU].setAttribute(oU, qU)
            }
        }(this.shapes, UU, oU))
      }
      drawCone(UU, oU, yU) {
        UU === this.drawnFamily && this.coneDrawn ? this.shownRadius += (oU - this.shownRadius) * (1 - Math.exp(-yU / 80)) : this.shownRadius = oU, this.coneDrawn = !0, this.draw(UU, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(UU, oU) {
        if (!(oU > 0)) return 1;
        const yU = UU * kU.j / 2;
        return Math.max(50 * Math.tan(yU) / oU, 1)
      }
      offsetGap(UU) {
        const oU = 2 + ((0, MU.h)(UU) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * oU) / 2)
      }
      setOwnsCrosshair(UU) {
        UU !== this.ownsCrosshair && (this.ownsCrosshair = UU, document.body.classList.toggle("FrontlineCustomCrosshair", UU))
      }
    }
    var lU = yU(1350),
      sU = yU.n(lU),
      rU = yU(39550),
      aU = yU(36608),
      OU = yU(1440),
      JU = yU(1793),
      GU = yU(39579),
      YU = yU(42549),
      QU = yU(42283);
    const AU = "frontlineHudChanged",
      HU = "frontlineScoreboardChanged";
    class bU {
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
      HT(UU) {
        this.wire = UU, nU.m.MT(AU, UU, !0)
      }
      receiveScoreboard(UU) {
        const oU = "scoreboard" === UU[0] ? (0, QU.b)(UU[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: UU,
          endsAt: oU
        }, nU.m.MT(HU, this.scoreboard, !0)
      }
    }
    var xU = yU(1548);
    const NU = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function zU(UU) {
      let {
        className: oU,
        point: yU
      } = UU;
      const [qU, RU, DU, VU, kU, MU] = yU;
      return (0, xU.jsxs)("div", {
        className: sU()(oU, `Owner-${RU||"None"}`, `Leader-${VU||"None"}`, {
          Contested: kU,
          Here: MU
        }),
        children: [(0, xU.jsx)("span", {
          className: "FrontlinePointLetter",
          children: qU
        }), (0, xU.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${DU}%`
          }
        })]
      })
    }
    const vU = (0, RU.memo)((function(UU) {
        let {
          points: oU,
          markers: yU
        } = UU;
        const {
          t: qU
        } = (0, OU.J)();
        return oU ? (0, xU.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: oU.map((UU => {
            const [oU, , , , , , , RU] = UU;
            return (0, xU.jsxs)("div", {
              ref: yU.points.bindMarker(oU),
              className: "FrontlinePointMarker",
              children: [(0, xU.jsx)(zU, {
                className: "FrontlinePointMarkerTile",
                point: UU
              }), (0, xU.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [RU && (0, xU.jsx)("span", {
                  className: sU()("FrontlinePointMarkerHomeTurf", `Team-${RU}`),
                  children: qU("frontlineHud:homeTurf", {
                    team: qU(NU[RU])
                  })
                }), (0, xU.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, oU)
          }))
        }) : null
      })),
      tU = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      gU = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function LU(UU) {
      let {
        hud: oU,
        crosshair: yU,
        damage: qU,
        markers: RU
      } = UU;
      const DU = (0, JU.l)(AU, oU.getWire()),
        VU = (0, JU.l)(HU, oU.getScoreboard());
      return (0, xU.jsxs)(xU.Fragment, {
        children: [(0, xU.jsx)(YU.d, {
          controller: qU
        }), (0, xU.jsx)(vU, {
          points: "scoreboard" === VU.wire[0] ? VU.wire[6] : null,
          markers: RU
        }), (0, xU.jsx)(BU, {
          view: VU
        }), (0, xU.jsx)("div", {
          className: "FrontlineReticle",
          ref: yU.bindElement
        }), (0, xU.jsx)(rU.d, {
          children: (0, xU.jsx)(IU, {
            wire: DU
          })
        })]
      })
    }
    const IU = (0, RU.memo)((function(UU) {
        let {
          wire: oU
        } = UU;
        const {
          t: yU
        } = (0, OU.J)();
        if ("capture" === oU[0]) {
          const [, UU, qU, RU, DU, VU, kU] = oU, MU = Math.round(RU / 100 * 24);
          return (0, xU.jsxs)("div", {
            className: sU()("FrontlinePlate", `Status-${qU}`, `Leader-${DU||"None"}`),
            children: [(0, xU.jsx)(uU, {}), (0, xU.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, xU.jsx)("span", {
                className: "FrontlineObjective",
                children: UU
              }), (0, xU.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, xU.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: yU("frontlineHud:objective", {
                    point: UU,
                    friendly: VU,
                    enemy: kU
                  })
                }), (0, xU.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: yU(tU[qU])
                })]
              }), (0, xU.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(RU).padStart(3, "0"), (0, xU.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, xU.jsx)(SU, {
              segments: 24,
              lit: MU
            })]
          })
        }
        if ("alert" === oU[0]) {
          const [, UU, qU, RU] = oU;
          return (0, xU.jsxs)("div", {
            className: sU()("FrontlinePlate", "FrontlineAlert", `Tone-${RU}`),
            children: [(0, xU.jsx)(uU, {}), (0, xU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: yU(gU[UU])
            }), (0, xU.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: qU
            })]
          })
        }
        return null
      })),
      BU = (0, RU.memo)((function(UU) {
        let {
          view: oU
        } = UU;
        const {
          t: yU
        } = (0, OU.J)(), qU = (0, RU.useRef)(null), DU = function(UU, oU) {
          const [yU, qU] = (0, RU.useState)(!1);
          return (0, RU.useLayoutEffect)((() => {
            const oU = UU.current;
            if (!oU) return;
            const yU = document.querySelector(`.${aU.e}`),
              RU = document.querySelector(`.${aU.h}`),
              DU = () => {
                var UU;
                const DU = oU.querySelector(".FrontlineTeamTrack"),
                  VU = (0, ZU.getRemInPx)(),
                  kU = oU.getBoundingClientRect().width - 2 * (null !== (UU = null === DU || void 0 === DU ? void 0 : DU.getBoundingClientRect().width) && void 0 !== UU ? UU : 0),
                  MU = window.innerWidth / 2,
                  nU = yU ? yU.getBoundingClientRect().right : 0,
                  TU = RU ? RU.getBoundingClientRect().left : window.innerWidth,
                  hU = Math.min(MU - nU, TU - MU) - aU.d - kU / 2,
                  PU = hU < 6 * VU,
                  pU = PU ? (window.innerWidth - kU) / 2 - aU.d : hU;
                oU.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(pU,14*VU)))}px`), qU(PU)
              };
            DU();
            const VU = new ResizeObserver(DU);
            for (const UU of [oU, yU, RU]) UU && VU.observe(UU);
            return window.addEventListener("resize", DU), () => {
              VU.disconnect(), window.removeEventListener("resize", DU)
            }
          }), [UU, oU]), yU
        }(qU, "scoreboard" === oU.wire[0]);
        if ("scoreboard" !== oU.wire[0]) return null;
        const [, VU, kU, MU, nU, , TU] = oU.wire, hU = "Red" === VU ? "Blue" : "Red";
        return (0, xU.jsxs)("div", {
          className: sU()("FrontlineScoreboardContainer", {
            Below: DU
          }),
          children: [(0, xU.jsxs)("div", {
            ref: qU,
            className: "FrontlineScoreboard",
            children: [(0, xU.jsx)(uU, {}), (0, xU.jsx)(jU, {
              team: VU,
              tickets: kU,
              goal: nU,
              side: "Friendly"
            }), (0, xU.jsx)("div", {
              className: "FrontlinePoints",
              children: TU.map((UU => (0, xU.jsx)(zU, {
                className: "FrontlinePoint",
                point: UU
              }, UU[0])))
            }), (0, xU.jsx)(jU, {
              team: hU,
              tickets: MU,
              goal: nU,
              side: "Enemy"
            })]
          }), (0, xU.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, xU.jsx)(dU, {
              endsAt: oU.endsAt
            }), (0, xU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: yU("frontlineHud:ticketGoal", {
                goal: nU
              })
            })]
          })]
        })
      }));

    function jU(UU) {
      let {
        team: oU,
        tickets: yU,
        goal: qU,
        side: RU
      } = UU;
      const {
        t: DU
      } = (0, OU.J)(), VU = String(yU).padStart(3, "0"), kU = VU.search(/[1-9]/), MU = -1 === kU ? VU : VU.slice(0, kU), ZU = Math.min(20, Math.floor(yU / qU * 20));
      return (0, xU.jsxs)("div", {
        className: sU()("FrontlineTeamScore", RU, `Team-${oU}`),
        children: [(0, xU.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, xU.jsx)("span", {
            className: "Lead",
            children: MU
          }), -1 !== kU && VU.slice(kU)]
        }), (0, xU.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, xU.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: DU(NU[oU])
          }), (0, xU.jsx)(SU, {
            segments: 20,
            lit: ZU
          })]
        })]
      })
    }

    function SU(UU) {
      let {
        segments: oU,
        lit: yU
      } = UU;
      return (0, xU.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: oU
        }, ((UU, oU) => (0, xU.jsx)("i", {
          className: sU()({
            Lit: oU < yU
          })
        }, oU)))
      })
    }

    function dU(UU) {
      let {
        endsAt: oU
      } = UU;
      const yU = (0, GU.m)(oU);
      return (0, xU.jsx)("div", {
        className: sU()("FrontlineClock", {
          Urgent: yU <= 60
        }),
        children: (0, GU.e)(yU)
      })
    }

    function uU() {
      return (0, xU.jsxs)(xU.Fragment, {
        children: [(0, xU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, xU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var XU = yU(42552);
    class EU {
      constructor(UU) {
        this.hud = UU, this.points = new XU.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(UU, oU) {
        this.points.setRender(UU);
        const yU = this.hud.getScoreboard().wire;
        if ("scoreboard" === yU[0] && this.points.hasMarkers())
          for (const [qU, , , , , , RU] of yU[6]) RU && this.points.update(qU, RU[0], RU[1] + 2.5, RU[2], oU)
      }
    }
    var WU = yU(7911),
      cU = yU(4118);
    const iU = "frontlineRoundEndChanged";
    class fU {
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
      HT(UU) {
        const oU = "roundEnd" === UU[0] ? performance.now() + UU[5] : 0;
        this.view = {
          wire: UU,
          key: this.view.key + 1,
          endsAt: oU
        }, nU.m.MT(iU, this.view, !0)
      }
    }
    var Uo = yU(3513);
    const oo = (0, RU.lazy)((() => (0, cU.b)(Promise.all([yU.e(292), yU.e(244)]).then((() => yU(56206))), (UU => UU.FrontlineMvpLineup)))),
      yo = [4800, 4e3, 3200],
      qo = [1, 0, 2],
      Ro = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Do = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Vo(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, JU.l)(iU, oU.getView()),
        qU = (0, GU.i)(yU.endsAt);
      return "roundEnd" !== yU.wire[0] || 1e3 * qU < -2e3 ? null : (0, xU.jsx)(ko, {
        wire: yU.wire,
        secondsLeft: Math.max(0, Math.ceil(qU))
      }, yU.key)
    }
    const ko = (0, RU.memo)((function(UU) {
      let {
        wire: oU,
        secondsLeft: yU
      } = UU;
      const {
        t: DU
      } = (0, OU.J)();
      (0, RU.useEffect)((() => (0, Uo.e)()), []);
      const [, VU, kU, MU, ZU, , nU, TU] = oU, hU = (0, RU.useMemo)((() => qo.filter((UU => UU < TU.length))), [TU]), PU = (0, RU.useMemo)((() => hU.map((UU => {
        const [, , , , , oU, yU] = TU[UU];
        return {
          cosmetics: qU.map(((UU, yU) => [UU, oU[yU]])),
          size: 0 === UU ? 1.15 : .85,
          heldGun: {
            name: yU,
            aimed: 0 === UU
          },
          showAfterMs: yo[UU]
        }
      }))), [TU, hU]);
      return (0, xU.jsxs)("div", {
        className: sU()("FrontlineRoundEnd", `Result-${VU}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, xU.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, xU.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, xU.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, xU.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, xU.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (pU = DU(Ro[VU]), /\p{Script=Arabic}/u.test(pU) ? [pU] : (0, WU.c)(pU)).map(((UU, oU) => (0, xU.jsx)("span", {
              style: {
                "--letter": oU
              },
              children: UU
            }, oU)))]
          }), (0, xU.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [kU && "victory" === VU && (0, xU.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: DU("frontlineRoundEnd:comeback")
            }), (0, xU.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, xU.jsx)("b", {
                className: "Friendly",
                children: MU
              }), " \u2013 ", (0, xU.jsx)("b", {
                className: "Enemy",
                children: ZU
              })]
            })]
          })]
        }), hU.length > 0 && (0, xU.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": hU.length
          },
          children: [(0, xU.jsx)(RU.Suspense, {
            fallback: null,
            children: (0, xU.jsx)(oo, {
              className: "FrontlineRoundEndLineup",
              players: PU
            })
          }), hU.map((UU => (0, xU.jsx)(Mo, {
            mvp: TU[UU],
            place: UU
          }, UU)))]
        }), (0, xU.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: DU("frontlineRoundEnd:nextFront", {
            map: nU,
            seconds: String(yU)
          })
        })]
      });
      var pU
    }));

    function Mo(UU) {
      let {
        mvp: oU,
        place: yU
      } = UU;
      const {
        t: qU
      } = (0, OU.J)(), [RU, DU, VU, kU, MU] = oU, [ZU, nU] = qU(function(UU, oU) {
        return 1 === oU && "damage" !== UU ? `frontlineRoundEnd:${UU}One` : `frontlineRoundEnd:${UU}`
      }(VU, kU), {
        name: "\0",
        count: kU.toLocaleString()
      }).split("\0");
      return (0, xU.jsxs)("div", {
        className: sU()("FrontlineMvpCard", `Place-${yU+1}`, `Team-${DU}`),
        style: {
          "--revealMs": `${yo[yU]}ms`
        },
        children: [(0, xU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, xU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, xU.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: qU(Do[yU])
        }), (0, xU.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [ZU, (0, xU.jsx)("span", {
            className: "FrontlineMvpName",
            children: RU
          }), nU]
        }), (0, xU.jsx)("div", {
          className: "FrontlineMvpKit",
          children: MU
        })]
      })
    }
    const Zo = function(UU, oU, yU, qU) {
      let {
        localPlayerId: kU
      } = qU;
      const MU = new bU,
        ZU = new fU;
      let nU = null,
        TU = null,
        hU = null,
        PU = null,
        pU = null,
        mU = [!1, !1];
      const CU = () => {
        var UU, oU;
        const [yU, qU] = mU;
        null === (UU = TU) || void 0 === UU || UU.KJ(!yU), null === (oU = hU) || void 0 === oU || oU.KJ(!qU)
      };
      return {
        onCreate: UU => {
          nU = UU, TU = new eU(UU, kU), hU = new VU.c(UU, kU), PU = new EU(MU), CU(), pU = (0, DU.T)((0, RU.createElement)(RU.Fragment, null, (0, RU.createElement)(LU, {
            hud: MU,
            crosshair: TU,
            damage: hU,
            markers: PU
          }), (0, RU.createElement)(Vo, {
            controller: ZU
          })))
        },
        onClose: () => {
          var UU, oU, yU, qU;
          null === (UU = pU) || void 0 === UU || UU(), null === (oU = TU) || void 0 === oU || oU.dispose(), TU = null, null === (yU = hU) || void 0 === yU || yU.dispose(), hU = null, null === (qU = PU) || void 0 === qU || qU.points.dispose(), PU = null, nU = null
        },
        onAfterRender: (UU, oU) => {
          var yU, qU, RU, DU, VU;
          null === (yU = TU) || void 0 === yU || yU.frame(UU, oU.tanHalfFovY), null === (qU = hU) || void 0 === qU || qU.frame(oU.cameraHeading), null === (RU = PU) || void 0 === RU || RU.frame(oU, null !== (DU = null === (VU = nU) || void 0 === VU ? void 0 : VU.getPositionView(kU)) && void 0 !== DU ? DU : null)
        },
        onReceivedMessageFromServer: (UU, oU) => {
          "frontlineHud" === UU ? MU.HT(oU) : "frontlineScoreboard" === UU ? MU.receiveScoreboard(oU) : "frontlineRoundEnd" === UU ? ZU.HT(oU) : "frontlinePrefs" === UU && (mU = oU, CU())
        }
      }
    }
  },
  42549: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => DU
    });
    var qU = yU(68),
      RU = yU(1548);
    const DU = (0, qU.memo)((function(UU) {
      let {
        controller: oU
      } = UU;
      return (0, RU.jsxs)("div", {
        className: "DamageFeedback",
        ref: oU.bindElement,
        children: [(0, RU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, RU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, RU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42543: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => kU
    });
    var qU = yU(28);
    const RU = "DamageFeedbackArcsShown",
      DU = .45,
      VU = .2;
    class kU {
      constructor(UU, oU) {
        let {
          arcs: yU = !0,
          edgeGlow: RU = !0,
          lowHealthShade: DU = !0,
          enabled: VU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = oU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Jq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
          var oU, yU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== oU ? oU : null, this.arcLayer = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== yU ? yU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: yU,
          edgeGlow: RU,
          lowHealthShade: DU
        }, this.enabled = VU, this.token = qU.m.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: oU,
            aq: yU
          } = UU;
          this.onHurt(oU, yU)
        })), this.syncHealth(), this.showCustomDamage()
      }
      KJ(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showCustomDamage(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const oU of this.arcs) this.drawArcAngle(oU)
      }
      dispose() {
        qU.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(RU)
      }
      showCustomDamage() {
        document.body.classList.toggle(RU, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const UU = this.api.getClientOption(this.localPlayerId, "_health"),
          oU = this.api.getClientOption(this.localPlayerId, "_shield"),
          yU = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(UU, this.readHealth) && Object.is(oU, this.readShield) && Object.is(yU, this.readMaxHealth)) return;
        if (this.readHealth = UU, this.readShield = oU, this.readMaxHealth = yU, null === UU || void 0 === UU || !yU) return this.lastHealthPool = null, this.maxHealth = null, this.Jq = 1, this.dead = !1, void this.drawLow();
        const qU = UU + (null !== oU && void 0 !== oU ? oU : 0);
        if (null !== this.lastHealthPool && qU < this.lastHealthPool) {
          const UU = performance.now(),
            oU = (this.lastHealthPool - qU) / yU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + oU,
            at: this.lastDrop.at
          } : {
            frac: oU,
            at: UU
          }
        }
        this.dead = UU <= 0, this.dead && this.clearHits(), this.lastHealthPool = qU, this.maxHealth = yU, this.Jq = UU > 0 ? UU / yU : 1, this.drawLow()
      }
      onHurt(UU, oU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const yU = Math.min(1, this.takeDamageFrac(oU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, yU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * yU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: oU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, oU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = ZU((DU - this.Jq) / .25),
          oU = ZU((VU - this.Jq) / .15000000000000002),
          yU = this.Jq < DU;
        this.lowLayer.classList.toggle("Active", yU), this.lowLayer.classList.toggle("Critical", this.Jq < VU), this.lowLayer.style.opacity = String(yU ? .55 + .3 * UU + .15 * oU : 0)
      }
      showArc(UU, oU) {
        var yU, qU;
        if (!this.arcLayer) return;
        let RU = this.arcs.find((oU => MU(oU.direction, UU) < .6));
        if (!RU) {
          const oU = document.createElement("div");
          oU.className = "DamageFeedbackArc", oU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(oU), RU = {
            element: oU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(RU)
        }
        RU.direction = UU, this.drawArcAngle(RU);
        const DU = RU.fade ? Number(getComputedStyle(RU.element).opacity) : 0;
        null === (yU = RU.fade) || void 0 === yU || yU.cancel(), null === (qU = RU.pop) || void 0 === qU || qU.cancel(), RU.element.style.opacity = "1";
        const VU = RU.element.animate([{
          opacity: DU
        }, {
          opacity: 1
        }], 144);
        RU.fade = VU, RU.pop = RU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * oU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const kU = RU;
        VU.onfinish = () => {
          if (kU.fade !== VU) return;
          const UU = kU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = VU.startTime, kU.fade = UU, UU.onfinish = () => {
            kU.fade === UU && (kU.element.remove(), nU(this.arcs, kU))
          }
        }
      }
      drawArcAngle(UU) {
        const oU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(oU - UU.drawnAngle) > .005) && (UU.drawnAngle = oU, UU.element.style.rotate = `${oU}rad`)
      }
      flashEdge(UU, oU) {
        var yU, qU, RU;
        if (!this.root) return;
        let DU = this.flashes.find((oU => null === oU.angle || null === UU ? oU.angle === UU : MU(oU.angle, UU) < .5));
        if (!DU) {
          const oU = document.createElement("div");
          oU.className = "DamageFeedbackFlash";
          const yU = oU.appendChild(document.createElement("div"));
          yU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(oU, this.arcLayer), DU = {
            element: oU,
            glow: yU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(DU)
        }
        const VU = null === (yU = DU.animation) || void 0 === yU || null === (qU = yU.effect) || void 0 === qU ? void 0 : qU.getComputedTiming().progress,
          kU = null === VU || void 0 === VU ? 0 : DU.level * (1 - VU);
        DU.level = Math.min(1, Math.max(oU, kU + .6 * oU)), DU.angle = UU;
        const {
          x: ZU,
          y: TU,
          rx: hU,
          ry: PU
        } = function(UU, oU) {
          const yU = window.innerWidth,
            qU = window.innerHeight;
          if (null === UU) return {
            x: yU / 2,
            y: qU / 2,
            rx: 0,
            ry: 0
          };
          const RU = Math.sin(UU),
            DU = -Math.cos(UU),
            VU = yU / 2 / Math.max(1e-6, Math.abs(RU)),
            kU = qU / 2 / Math.max(1e-6, Math.abs(DU)),
            MU = Math.min(VU, kU),
            ZU = Math.round(yU / 2 + RU * MU),
            nU = Math.round(qU / 2 + DU * MU),
            TU = qU / 100 * (.85 + .25 * oU),
            hU = VU <= kU,
            PU = Math.round((hU ? 30 : 74) * TU),
            pU = Math.round((hU ? 58 : 26) * TU);
          return {
            x: ZU,
            y: nU,
            rx: PU,
            ry: pU
          }
        }(UU, DU.level), {
          style: pU
        } = DU.glow;
        DU.glow.classList.toggle("Everywhere", null === UU), pU.setProperty("--glowX", `${ZU}px`), pU.setProperty("--glowY", `${TU}px`), pU.setProperty("--glowRx", `${hU}px`), pU.setProperty("--glowRy", `${PU}px`), DU.element.style.transformOrigin = `${ZU}px ${TU}px`, null === (RU = DU.animation) || void 0 === RU || RU.cancel();
        const mU = DU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: DU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * DU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * DU.level
        });
        DU.animation = mU;
        const CU = DU;
        mU.onfinish = () => {
          CU.animation === mU && (CU.element.remove(), nU(this.flashes, CU))
        }
      }
      clearHits() {
        for (const qU of this.arcs) {
          var UU, oU;
          null === (UU = qU.fade) || void 0 === UU || UU.cancel(), qU.fade = null, null === (oU = qU.pop) || void 0 === oU || oU.cancel(), qU.element.remove()
        }
        this.arcs.length = 0;
        for (const qU of this.flashes) {
          var yU;
          null === (yU = qU.animation) || void 0 === yU || yU.cancel(), qU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function MU(UU, oU) {
      return Math.abs(Math.atan2(Math.sin(UU - oU), Math.cos(UU - oU)))
    }

    function ZU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function nU(UU, oU) {
      const yU = UU.indexOf(oU); - 1 !== yU && UU.splice(yU, 1)
    }
  },
  7911: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => RU
    });
    const qU = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function RU(UU) {
      return null === qU ? Array.from(UU) : Array.from(qU.segment(UU), (UU => {
        let {
          segment: oU
        } = UU;
        return oU
      }))
    }
  },
  41426: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => VU,
      d: () => DU
    });
    const qU = new WeakMap;

    function RU(UU) {
      let oU = qU.get(UU);
      return oU || (oU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, qU.set(UU, oU)), oU
    }

    function DU(UU, oU) {
      const yU = RU(UU);
      yU.hidden !== oU && (yU.hidden = oU, UU.hidden = oU)
    }

    function VU(UU, oU, yU) {
      const qU = RU(UU);
      qU.x === oU && qU.y === yU || (qU.x = oU, qU.y = yU, UU.style.translate = `${oU}vw ${yU}vh`)
    }
  },
  39933: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU
    });
    const qU = {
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