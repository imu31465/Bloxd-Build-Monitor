export const id = 21;
export const ids = [21];
export const modules = {
  42433: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      g: () => fU,
      i: () => lU,
      l: () => HU,
      p: () => AU,
      r: () => tU,
      s: () => zU
    });
    var nU = eU(39368),
      FU = eU(4375),
      OU = eU(4383),
      pU = eU(12883),
      KU = eU(1970),
      TU = eU(6818),
      wU = eU(70),
      qU = eU(91),
      uU = eU(1435);

    function AU() {
      var UU;
      return (0, KU.i)(FU.f, (0, FU.z)()), (0, uU.jsx)(uU.Fragment, {
        children: null === (UU = (0, FU.z)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function lU(UU) {
      var jU;
      let {
        show: eU
      } = UU;
      (0, KU.i)(FU.f, (0, FU.z)());
      const TU = null === (jU = (0, FU.z)()) || void 0 === jU ? void 0 : jU.menu;
      return (0, wU.useEffect)((() => {
        var UU;
        eU || (null === TU || void 0 === TU || null === (UU = TU.onClose) || void 0 === UU || UU.call(TU), (0, OU.l)())
      }), [eU, TU]), (0, wU.useEffect)((() => eU ? (0, pU.f)(OU.t, OU.e) : void 0), [eU]), (0, uU.jsx)(nU.c, {
        showing: eU,
        globallyUniqueKey: "clientGameMenu",
        children: null === TU || void 0 === TU ? void 0 : TU.content
      })
    }
    const JU = new Map;

    function WU(UU) {
      let jU = JU.get(UU);
      return jU || (jU = new TU.d, JU.set(UU, jU)), jU
    }

    function aU(UU) {
      let {
        placement: jU = "bottom"
      } = UU;
      const eU = (0, wU.useRef)(null);
      return (0, wU.useLayoutEffect)((() => WU(jU).claim(eU.current)), [jU]), (0, uU.jsx)("div", {
        ref: eU,
        id: `clientGameHud-${jU}`,
        style: {
          display: "contents"
        }
      })
    }

    function zU(UU) {
      return (0, TU.f)(WU(UU))
    }

    function fU(UU) {
      let {
        children: jU,
        placement: eU = "bottom"
      } = UU;
      const nU = zU(eU);
      return nU ? (0, qU.createPortal)(jU, nU) : null
    }
    const tU = new TU.d;

    function HU() {
      const UU = (0, TU.f)(tU);
      return (0, uU.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === UU ? void 0 : {
          "--top-hud-floor": `${UU}px`
        },
        children: (0, uU.jsx)(aU, {
          placement: "topCentre"
        })
      })
    }
  },
  39368: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(7148),
      FU = eU(7132);

    function OU(UU) {
      let {
        children: jU,
        showing: eU,
        globallyUniqueKey: OU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: KU = !0,
        keepsMovement: TU = !1
      } = UU;
      return (0, FU.c)(!0, eU, OU, TU), (0, nU.b)(KU, eU), eU || pU ? jU : null
    }
  },
  42487: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => HU,
      E: () => DU,
      G: () => AU,
      K: () => cU,
      e: () => fU,
      g: () => zU,
      i: () => WU,
      k: () => aU,
      o: () => TU,
      s: () => wU,
      t: () => qU,
      x: () => uU,
      y: () => tU
    });
    var nU = eU(70),
      FU = eU(5099),
      OU = eU(4478),
      pU = eU(22),
      KU = eU(6800);
    const TU = 8,
      wU = "InGameHeaderContainer",
      qU = "TopRightElements",
      uU = "TopRightAlerts";

    function AU(UU) {
      const [jU] = (0, FU.e)(), [eU, OU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const jU = document.querySelector(`.${wU}`),
          eU = document.querySelector(`.${qU}`),
          nU = () => {
            const nU = UU.getBoundingClientRect(),
              FU = jU ? jU.getBoundingClientRect().right : 0,
              pU = eU ? eU.getBoundingClientRect().left : window.innerWidth,
              KU = nU.left < FU + TU,
              wU = nU.right > pU - TU;
            OU(KU || wU)
          };
        nU();
        const FU = new ResizeObserver(nU);
        return FU.observe(UU), jU && FU.observe(jU), eU && FU.observe(eU), () => {
          FU.disconnect()
        }
      }), [UU, jU]), eU
    }
    const lU = `.InGameUi .${wU}`,
      JU = [lU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      WU = `.InGameUi .${qU}`,
      aU = `${WU} .${KU.c}`,
      zU = "cornerPushed",
      fU = 1e3;

    function tU(UU, jU, eU) {
      for (const nU of eU) jU.includes(nU) || UU.observe(nU);
      for (const nU of jU) eU.includes(nU) || UU.unobserve(nU);
      return eU
    }

    function HU(UU, jU) {
      return RU(UU).some((UU => LU(UU, jU)))
    }

    function DU(UU, jU) {
      return RU(UU).some((UU => {
        var eU;
        return UU.getBoundingClientRect().bottom > jU.top && 0 !== (null === (eU = UU.closest(`.${KU.g}-exit`)) || void 0 === eU ? void 0 : eU.getBoundingClientRect().height) && LU(UU, jU)
      }))
    }

    function RU(UU) {
      return Array.from(UU.querySelectorAll(`:scope > .${KU.g} .NotificationToast`))
    }

    function LU(UU, jU) {
      const eU = UU.getBoundingClientRect(),
        nU = new DOMMatrixReadOnly(getComputedStyle(UU).transform).m41;
      return eU.width > 0 && jU.left < eU.right - nU + TU && jU.right > eU.left - nU - TU
    }
    const SU = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        FU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KU, wU] = (0, nU.useState)(SU), qU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        if (!UU) return;
        const nU = new ResizeObserver((() => {
          RU()
        }));
        nU.observe(UU), jU && jU !== UU && nU.observe(jU);
        let KU = [],
          AU = null;

        function zU(UU, jU, eU) {
          wU((nU => nU.top === UU && nU.bottom === jU && nU.belowToasts === eU ? nU : {
            top: UU,
            bottom: jU,
            belowToasts: eU
          }))
        }

        function DU(UU) {
          var eU, nU;
          const FU = null !== (eU = null === jU || void 0 === jU || null === (nU = jU.offsetParent) || void 0 === nU ? void 0 : nU.getBoundingClientRect().top) && void 0 !== eU ? eU : 0;
          return Math.ceil(UU + TU / 2) - Math.round(FU)
        }

        function RU() {
          var jU;
          const OU = UU.getBoundingClientRect(),
            pU = Math.ceil(OU.bottom),
            wU = function() {
              var UU, jU;
              const eU = JU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              AU = FU ? document.querySelector(aU) : null;
              const OU = null === (UU = AU) || void 0 === UU ? void 0 : UU.closest(WU),
                pU = null === (jU = AU) || void 0 === jU ? void 0 : jU.closest(`.${uU}`);
              return KU = tU(nU, KU, AU && OU && pU ? [...eU, AU, OU, pU] : eU), eU
            }(),
            qU = function(UU) {
              if (!AU) return null;
              const jU = AU.getBoundingClientRect();
              return jU.height <= 0 ? null : HU(AU, UU) ? DU(jU.bottom) : null
            }(OU),
            fU = wU.filter((UU => {
              const jU = UU.getBoundingClientRect();
              return jU.width > 0 && jU.height > 0 && OU.left < jU.right + TU && OU.right > jU.left - TU
            }));
          if (0 === fU.length && !eU) return void zU(null, pU, qU);
          const RU = wU.find((UU => UU.matches(lU)));
          zU(DU(Math.max(null !== (jU = null === RU || void 0 === RU ? void 0 : RU.getBoundingClientRect().bottom) && void 0 !== jU ? jU : 0, ...fU.map((UU => UU.getBoundingClientRect().bottom)))), pU, qU)
        }
        qU.current = RU;
        const LU = setInterval(RU, fU);
        RU(), window.addEventListener("resize", RU);
        const SU = (0, pU.q)(OU.g, RU);
        return () => {
          qU.current = null, nU.disconnect(), clearInterval(LU), window.removeEventListener("resize", RU), SU()
        }
      }), [UU, jU, eU, FU]), (0, nU.useLayoutEffect)((() => {
        var UU;
        null === (UU = qU.current) || void 0 === UU || UU.call(qU)
      }), [KU.top, KU.belowToasts]), KU
    }
  },
  42466: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => FU,
      g: () => OU
    });
    var nU = eU(70);

    function FU(UU) {
      return KU(UU, TU)
    }

    function OU(UU) {
      return KU(UU, wU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function KU(UU, jU) {
      const [, eU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        if (0 === UU) return;
        const nU = window.setInterval((() => {
          const nU = jU(UU);
          eU((jU => (null === jU || void 0 === jU ? void 0 : jU.endsAt) === UU && jU.value === nU ? jU : {
            endsAt: UU,
            value: nU
          }))
        }), 250);
        return () => {
          window.clearInterval(nU)
        }
      }), [UU, jU]), jU(UU)
    }

    function TU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function wU(UU) {
      return Math.max(0, Math.ceil(TU(UU)))
    }
  },
  42497: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    const nU = [{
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

    function FU(UU, jU, eU) {
      const FU = Math.abs(UU - jU),
        OU = Date.now() - eU;
      for (const pU of nU)
        if (UU < pU.maxDist) return FU >= pU.hardUpdateDist || OU > pU.timeBetweenSoftChecks && FU >= pU.softUpdateDist;
      return !1
    }
  },
  12883: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => FU
    });
    let nU = null;
    const FU = function(UU) {
        const jU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return nU = jU, () => {
          nU === jU && (nU = null)
        }
      },
      OU = () => {
        var UU;
        return null !== (UU = nU) && void 0 !== UU && UU.canCycle() ? nU.cycle : null
      }
  },
  66822: (UU, jU, eU) => {
    function nU(UU, jU, eU) {
      var nU;
      const {
        width: FU,
        height: OU
      } = eU, pU = null !== (nU = UU.text) && void 0 !== nU ? nU : UU, KU = (pU.x / 100 - .5) * FU, TU = (pU.y / 100 - .5) * OU, wU = FU / 2 - jU.x;
      if (null !== UU.text && Math.abs(KU) <= wU && TU >= jU.top - OU / 2 && TU <= OU / 2 - jU.bottom) return {
        x: pU.x,
        y: pU.y
      };
      const qU = Math.min(0 === KU ? 1 / 0 : wU / Math.abs(KU), TU > 0 ? (OU / 2 - jU.bottom) / TU : TU < 0 ? (jU.top - OU / 2) / TU : 1 / 0);
      return !Number.isFinite(qU) || qU < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + KU * qU / FU * 100,
        y: 50 + TU * qU / OU * 100
      }
    }
    eU.d(jU, {
      b: () => nU
    })
  },
  66466: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    const nU = 1e3;

    function FU(UU, jU) {
      const eU = performance.now() + UU;
      return 0 !== jU && Math.abs(eU - jU) < nU ? jU : eU
    }
  },
  66820: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(42497),
      FU = eU(1527),
      OU = eU(1586),
      pU = eU(66576),
      KU = eU(66822);
    class TU {
      constructor(UU, jU) {
        var eU;
        this.classes = UU, this.distanceKey = jU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.ll = !1, this.nD = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.nD), null === (eU = window.visualViewport) || void 0 === eU || eU.addEventListener("resize", this.nD)
      }
      bindMarker(UU) {
        const jU = this.refs.get(UU);
        if (jU) return jU;
        const eU = jU => {
          var nU;
          null === (nU = this.markers.get(UU)) || void 0 === nU || nU.stopObserving(), this.markers.delete(UU), jU && !this.ll ? (this.markers.set(UU, this.mount(jU)), this.refs.set(UU, eU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, eU), eU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, jU, eU, nU, FU) {
        const OU = this.markers.get(UU);
        OU && (OU.target ??= [0, 0, 0], OU.target[0] = jU, OU.target[1] = eU, OU.target[2] = nU, this.place(OU), this.Kp(OU, FU && Math.hypot(jU - FU[0], eU - FU[1], nU - FU[2])))
      }
      toggleClass(UU, jU, eU) {
        var nU;
        null === (nU = this.markers.get(UU)) || void 0 === nU || nU.root.classList.toggle(jU, eU)
      }
      dispose() {
        var UU;
        this.ll = !0, window.removeEventListener("resize", this.nD), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.nD);
        for (const jU of this.markers.values()) jU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: jU,
          viewport: eU
        } = this;
        if (!jU || !UU.target) return;
        const nU = (50 - jU.screenBandPct.y) / 100 * eU.height,
          FU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + nU
          },
          OU = jU.projectWorldPosToViewport(UU.target),
          TU = null !== OU && void 0 !== OU ? OU : jU.projectWorldPosToScreenPos(UU.target),
          wU = (0, KU.b)({
            x: TU.x,
            y: TU.y,
            text: OU
          }, FU, eU);
        (0, pU.d)(UU.root, Math.round(100 * wU.x) / 100, Math.round(100 * wU.y) / 100)
      }
      Kp(UU, jU) {
        if (null === jU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const eU = Date.now();
        (null === UU.metres || (0, nU.b)(jU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(jU), UU.metresShownAt = eU, UU.distance.textContent = (0, FU.H)(OU.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const jU = {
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
          eU = UU.querySelector(`.${this.classes.labels}`),
          nU = new ResizeObserver((() => {
            jU.halfSize = {
              width: Math.max(UU.offsetWidth, eU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, jU.labelsBelow = eU.offsetTop + eU.offsetHeight - UU.offsetHeight, this.place(jU)
          }));
        return nU.observe(UU, {
          box: "border-box"
        }), nU.observe(eU, {
          box: "border-box"
        }), jU.stopObserving = () => {
          nU.disconnect()
        }, jU
      }
    }
  },
  66805: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => wj
    });
    const nU = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var FU = eU(70),
      OU = eU(4375),
      pU = eU(66809),
      KU = eU(9937),
      TU = eU(42474),
      wU = eU(2427),
      qU = eU(22);
    const uU = {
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
    const AU = 32;

    function lU(UU, jU, eU, nU) {
      return {
        tag: "line",
        attrs: {
          x1: UU,
          y1: jU,
          x2: eU,
          y2: nU,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function JU(UU) {
      return {
        tag: "circle",
        attrs: {
          cx: AU,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AU,
          r: UU,
          class: "Fill"
        }
      }
    }

    function WU(UU, jU) {
      return {
        tag: "path",
        attrs: {
          d: UU,
          "stroke-width": jU
        }
      }
    }

    function aU(UU, jU, eU) {
      return {
        tag: "circle",
        attrs: {
          cx: AU,
          cy: AU,
          r: UU,
          "stroke-width": jU,
          class: eU
        }
      }
    }

    function zU(UU, jU, eU) {
      return {
        tag: "text",
        attrs: {
          x: UU,
          y: jU,
          class: "Fill Label"
        },
        text: eU
      }
    }
    const fU = {
      pistol: UU => [lU(AU, AU - UU - 5, AU, AU - UU), lU(AU - UU - 5, AU, AU - UU, AU), lU(AU + UU, AU, AU + UU + 5, AU), JU(1.4)],
      rifle: UU => [lU(AU, AU - UU - 8, AU, AU - UU), lU(AU, AU + UU, AU, AU + UU + 8), lU(AU - UU - 8, AU, AU - UU, AU), lU(AU + UU, AU, AU + UU + 8, AU), JU(1)],
      smg: UU => {
        const jU = Math.PI / 2,
          eU = [];
        for (let pU = 0; pU < 4; pU++) eU.push((FU = pU * jU + .35, OU = (pU + 1) * jU - .35, WU(`M${AU+(nU=6+UU)*Math.cos(FU)} ${AU+nU*Math.sin(FU)} A${nU} ${nU} 0 0 1 ${AU+nU*Math.cos(OU)} ${AU+nU*Math.sin(OU)}`, 2)));
        var nU, FU, OU;
        return [...eU, JU(1.4)]
      },
      shotgun: UU => [aU(UU, 3, "Ring Outline"), aU(UU, 1.5, "Ring")],
      marksman: UU => [WU(`M${26-UU/2} ${39+UU/2} L32 33 L${38+UU/2} ${39+UU/2}`, 2), lU(14 - UU, AU, 24 - UU, AU, 1.5), lU(40 + UU, AU, 50 + UU, AU, 1.5), lU(14 - UU, 30, 14 - UU, 34, 1.5), lU(50 + UU, 30, 50 + UU, 34, 1.5)],
      machineGun: UU => {
        const jU = 10 + UU,
          eU = [];
        for (const [nU, FU] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) eU.push(WU(`M${AU+nU*jU} ${AU+FU*(jU-5)} L${AU+nU*jU} ${AU+FU*jU} L${AU+nU*(jU-5)} ${AU+FU*jU}`, 2));
        return [...eU, lU(AU, 28, AU, 36, 1.5), lU(28, AU, 36, AU, 1.5)]
      },
      launcher: () => [lU(14, 30, 50, 30, 1.5), lU(AU, 24, AU, 52, 1.5), lU(28, 38, 36, 38, 1.5), lU(29, 44, 35, 44, 1.5), lU(30, 50, 34, 50, 1.5), zU(38, 40, "100"), zU(37, 46, "200"), JU(1.4, 30)],
      melee: () => [WU("M32 26 L38 32 L32 38 L26 32 Z", 1.5), JU(1.2)],
      throwable: () => [JU(1.6)]
    };

    function tU(UU) {
      let {
        tag: jU,
        attrs: eU,
        text: nU
      } = UU, FU = `<${jU}`;
      for (const [OU, pU] of Object.entries(eU)) FU += ` ${OU}="${pU}"`;
      return void 0 === nU ? `${FU}/>` : `${FU}>${nU}</${jU}>`
    }
    class HU {
      constructor(UU, jU) {
        this.api = UU, this.localPlayerId = jU, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = UU => {
          this.element = UU, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, UU && !this.enabled && (UU.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, wU.getRemInPx)()))
        }, this.tokens = [qU.m.subscribe("aimingOverlay", (UU => {
          this.sniperOverlay = "sniper" === UU
        })), qU.m.subscribe("mouseState", (UU => {
          let {
            isDown: jU
          } = UU;
          this.mouseDown = jU
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      iL(UU) {
        UU !== this.enabled && (this.enabled = UU, this.drawnVisible = null, UU || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(UU, jU) {
        var eU, nU;
        if (!this.enabled) return;
        const {
          api: FU
        } = this, OU = FU.isAlive(this.localPlayerId) && null !== (eU = null === (nU = FU.yV(this.localPlayerId)) || void 0 === nU ? void 0 : nU.name) && void 0 !== eU ? eU : null, pU = (KU = OU) && uU[KU] || null;
        var KU;
        if (this.setOwnsCrosshair(null !== pU), !this.element) return;
        const TU = FU.getHeldGunInaccuracy(),
          wU = null !== TU,
          qU = null !== pU && !this.sniperOverlay && FU.isCrosshairShown();
        if (qU !== this.drawnVisible && (this.drawnVisible = qU, this.element.style.display = qU ? "block" : "none"), !qU) return;
        const AU = wU ? function(UU) {
            return "launcher" === UU || "melee" === UU || "throwable" === UU ? "none" : "shotgun" === UU ? "cone" : "offset"
          }(pU) : "none",
          lU = null !== TU && void 0 !== TU ? TU : 0;
        "cone" === AU ? this.drawCone(pU, this.coneRadiusVh(lU, jU) * this.gapPerVh, UU) : (this.coneDrawn = !1, this.draw(pU, "none" === AU ? 2 : this.offsetGap(lU)));
        const JU = !wU && this.mouseDown;
        JU !== this.drawnPressed && (this.drawnPressed = JU, this.element.classList.toggle("Pressed", JU))
      }
      dispose() {
        for (const UU of this.tokens) qU.m.unsubscribe(UU);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(UU, jU) {
        var eU, nU;
        UU !== this.drawnFamily ? (this.drawnFamily = UU, this.drawnGap = jU, this.element.innerHTML = function(UU, jU) {
          return `<svg viewBox="0 0 64 64">${fU[UU](jU).map(tU).join("")}</svg>`
        }(UU, jU), this.shapes = Array.from(null !== (eU = null === (nU = this.element.firstElementChild) || void 0 === nU ? void 0 : nU.children) && void 0 !== eU ? eU : [])) : jU !== this.drawnGap && (this.drawnGap = jU, function(UU, jU, eU) {
          const nU = fU[jU](eU);
          for (let FU = 0; FU < nU.length; FU++)
            for (const [jU, eU] of Object.entries(nU[FU].attrs)) {
              const nU = String(eU);
              UU[FU].getAttribute(jU) !== nU && UU[FU].setAttribute(jU, nU)
            }
        }(this.shapes, UU, jU))
      }
      drawCone(UU, jU, eU) {
        UU === this.drawnFamily && this.coneDrawn ? this.shownRadius += (jU - this.shownRadius) * (1 - Math.exp(-eU / 80)) : this.shownRadius = jU, this.coneDrawn = !0, this.draw(UU, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(UU, jU) {
        if (!(jU > 0)) return 1;
        const eU = UU * KU.l / 2;
        return Math.max(50 * Math.tan(eU) / jU, 1)
      }
      offsetGap(UU) {
        const jU = 2 + ((0, TU.f)(UU) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * jU) / 2)
      }
      setOwnsCrosshair(UU) {
        UU !== this.ownsCrosshair && (this.ownsCrosshair = UU, document.body.classList.toggle("FrontlineCustomCrosshair", UU))
      }
    }
    var DU = eU(1406),
      RU = eU.n(DU),
      LU = eU(42433),
      SU = eU(42487),
      cU = eU(1527),
      NU = eU(1970),
      XU = eU(42466),
      oU = eU(66817),
      EU = eU(66466);
    const BU = "frontlineHudChanged",
      ZU = "frontlineScoreboardChanged";
    class rU {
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
      Gu(UU) {
        this.wire = UU, qU.m.Au(BU, UU, !0)
      }
      receiveScoreboard(UU) {
        const jU = "scoreboard" === UU[0] ? (0, EU.d)(UU[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: UU,
          endsAt: jU
        }, qU.m.Au(ZU, this.scoreboard, !0)
      }
    }
    var YU = eU(1435);
    const IU = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function GU(UU) {
      let {
        className: jU,
        point: eU
      } = UU;
      const [nU, FU, OU, pU, KU, TU] = eU;
      return (0, YU.jsxs)("div", {
        className: RU()(jU, `Owner-${FU||"None"}`, `Leader-${pU||"None"}`, {
          Contested: KU,
          Here: TU
        }),
        children: [(0, YU.jsx)("span", {
          className: "FrontlinePointLetter",
          children: nU
        }), (0, YU.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${OU}%`
          }
        })]
      })
    }
    const hU = (0, FU.memo)((function(UU) {
        let {
          points: jU,
          markers: eU
        } = UU;
        const {
          t: nU
        } = (0, cU.P)();
        return jU ? (0, YU.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: jU.map((UU => {
            const [jU, , , , , , , FU] = UU;
            return (0, YU.jsxs)("div", {
              ref: eU.points.bindMarker(jU),
              className: "FrontlinePointMarker",
              children: [(0, YU.jsx)(GU, {
                className: "FrontlinePointMarkerTile",
                point: UU
              }), (0, YU.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [FU && (0, YU.jsx)("span", {
                  className: RU()("FrontlinePointMarkerHomeTurf", `Team-${FU}`),
                  children: nU("frontlineHud:homeTurf", {
                    team: nU(IU[FU])
                  })
                }), (0, YU.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, jU)
          }))
        }) : null
      })),
      VU = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      yU = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function iU(UU) {
      let {
        hud: jU,
        crosshair: eU,
        damage: nU,
        markers: FU
      } = UU;
      const OU = (0, NU.i)(BU, jU.getWire()),
        pU = (0, NU.i)(ZU, jU.getScoreboard());
      return (0, YU.jsxs)(YU.Fragment, {
        children: [(0, YU.jsx)(oU.d, {
          controller: nU
        }), (0, YU.jsx)(hU, {
          points: "scoreboard" === pU.wire[0] ? pU.wire[6] : null,
          markers: FU
        }), (0, YU.jsx)(QU, {
          view: pU
        }), (0, YU.jsx)("div", {
          className: "FrontlineReticle",
          ref: eU.bindElement
        }), (0, YU.jsx)(LU.g, {
          children: (0, YU.jsx)(gU, {
            wire: OU
          })
        })]
      })
    }
    const gU = (0, FU.memo)((function(UU) {
        let {
          wire: jU
        } = UU;
        const {
          t: eU
        } = (0, cU.P)();
        if ("capture" === jU[0]) {
          const [, UU, nU, FU, OU, pU, KU] = jU, TU = Math.round(FU / 100 * 24);
          return (0, YU.jsxs)("div", {
            className: RU()("FrontlinePlate", `Status-${nU}`, `Leader-${OU||"None"}`),
            children: [(0, YU.jsx)(sU, {}), (0, YU.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, YU.jsx)("span", {
                className: "FrontlineObjective",
                children: UU
              }), (0, YU.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, YU.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: eU("frontlineHud:objective", {
                    point: UU,
                    friendly: pU,
                    enemy: KU
                  })
                }), (0, YU.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: eU(VU[nU])
                })]
              }), (0, YU.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(FU).padStart(3, "0"), (0, YU.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, YU.jsx)(mU, {
              segments: 24,
              lit: TU
            })]
          })
        }
        if ("alert" === jU[0]) {
          const [, UU, nU, FU] = jU;
          return (0, YU.jsxs)("div", {
            className: RU()("FrontlinePlate", "FrontlineAlert", `Tone-${FU}`),
            children: [(0, YU.jsx)(sU, {}), (0, YU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: eU(yU[UU])
            }), (0, YU.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: nU
            })]
          })
        }
        return null
      })),
      QU = (0, FU.memo)((function(UU) {
        let {
          view: jU
        } = UU;
        const {
          t: eU
        } = (0, cU.P)(), nU = (0, FU.useRef)(null), OU = function(UU, jU) {
          const [eU, nU] = (0, FU.useState)(!1);
          return (0, FU.useLayoutEffect)((() => {
            const jU = UU.current;
            if (!jU) return;
            const eU = document.querySelector(`.${SU.s}`),
              FU = document.querySelector(`.${SU.t}`),
              OU = () => {
                var UU;
                const OU = jU.querySelector(".FrontlineTeamTrack"),
                  pU = (0, wU.getRemInPx)(),
                  KU = jU.getBoundingClientRect().width - 2 * (null !== (UU = null === OU || void 0 === OU ? void 0 : OU.getBoundingClientRect().width) && void 0 !== UU ? UU : 0),
                  TU = window.innerWidth / 2,
                  qU = eU ? eU.getBoundingClientRect().right : 0,
                  uU = FU ? FU.getBoundingClientRect().left : window.innerWidth,
                  AU = Math.min(TU - qU, uU - TU) - SU.o - KU / 2,
                  lU = AU < 6 * pU,
                  JU = lU ? (window.innerWidth - KU) / 2 - SU.o : AU;
                jU.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(JU,14*pU)))}px`), nU(lU)
              };
            OU();
            const pU = new ResizeObserver(OU);
            for (const UU of [jU, eU, FU]) UU && pU.observe(UU);
            return window.addEventListener("resize", OU), () => {
              pU.disconnect(), window.removeEventListener("resize", OU)
            }
          }), [UU, jU]), eU
        }(nU, "scoreboard" === jU.wire[0]);
        if ("scoreboard" !== jU.wire[0]) return null;
        const [, pU, KU, TU, qU, , uU] = jU.wire, AU = "Red" === pU ? "Blue" : "Red";
        return (0, YU.jsxs)("div", {
          className: RU()("FrontlineScoreboardContainer", {
            Below: OU
          }),
          children: [(0, YU.jsxs)("div", {
            ref: nU,
            className: "FrontlineScoreboard",
            children: [(0, YU.jsx)(sU, {}), (0, YU.jsx)(CU, {
              team: pU,
              tickets: KU,
              goal: qU,
              side: "Friendly"
            }), (0, YU.jsx)("div", {
              className: "FrontlinePoints",
              children: uU.map((UU => (0, YU.jsx)(GU, {
                className: "FrontlinePoint",
                point: UU
              }, UU[0])))
            }), (0, YU.jsx)(CU, {
              team: AU,
              tickets: TU,
              goal: qU,
              side: "Enemy"
            })]
          }), (0, YU.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, YU.jsx)(kU, {
              endsAt: jU.endsAt
            }), (0, YU.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: eU("frontlineHud:ticketGoal", {
                goal: qU
              })
            })]
          })]
        })
      }));

    function CU(UU) {
      let {
        team: jU,
        tickets: eU,
        goal: nU,
        side: FU
      } = UU;
      const {
        t: OU
      } = (0, cU.P)(), pU = String(eU).padStart(3, "0"), KU = pU.search(/[1-9]/), TU = -1 === KU ? pU : pU.slice(0, KU), wU = Math.min(20, Math.floor(eU / nU * 20));
      return (0, YU.jsxs)("div", {
        className: RU()("FrontlineTeamScore", FU, `Team-${jU}`),
        children: [(0, YU.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, YU.jsx)("span", {
            className: "Lead",
            children: TU
          }), -1 !== KU && pU.slice(KU)]
        }), (0, YU.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, YU.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: OU(IU[jU])
          }), (0, YU.jsx)(mU, {
            segments: 20,
            lit: wU
          })]
        })]
      })
    }

    function mU(UU) {
      let {
        segments: jU,
        lit: eU
      } = UU;
      return (0, YU.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: jU
        }, ((UU, jU) => (0, YU.jsx)("i", {
          className: RU()({
            Lit: jU < eU
          })
        }, jU)))
      })
    }

    function kU(UU) {
      let {
        endsAt: jU
      } = UU;
      const eU = (0, XU.g)(jU);
      return (0, YU.jsx)("div", {
        className: RU()("FrontlineClock", {
          Urgent: eU <= 60
        }),
        children: (0, XU.b)(eU)
      })
    }

    function sU() {
      return (0, YU.jsxs)(YU.Fragment, {
        children: [(0, YU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, YU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var bU = eU(66820);
    class MU {
      constructor(UU) {
        this.hud = UU, this.points = new bU.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(UU, jU) {
        this.points.setRender(UU);
        const eU = this.hud.getScoreboard().wire;
        if ("scoreboard" === eU[0] && this.points.hasMarkers())
          for (const [nU, , , , , , FU] of eU[6]) FU && this.points.update(nU, FU[0], FU[1] + 2.5, FU[2], jU)
      }
    }
    var xU = eU(9735),
      vU = eU(4995);
    const PU = "frontlineRoundEndChanged";
    class dU {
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
      Gu(UU) {
        const jU = "roundEnd" === UU[0] ? performance.now() + UU[5] : 0;
        this.view = {
          wire: UU,
          key: this.view.key + 1,
          endsAt: jU
        }, qU.m.Au(PU, this.view, !0)
      }
    }
    var Uj = eU(4070);
    const jj = (0, FU.lazy)((() => (0, vU.d)(Promise.all([eU.e(328), eU.e(299)]).then((() => eU(69087))), (UU => UU.FrontlineMvpLineup)))),
      ej = [4800, 4e3, 3200],
      nj = [1, 0, 2],
      Fj = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Oj = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function pj(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, NU.i)(PU, jU.getView()),
        nU = (0, XU.e)(eU.endsAt);
      return "roundEnd" !== eU.wire[0] || 1e3 * nU < -2e3 ? null : (0, YU.jsx)(Kj, {
        wire: eU.wire,
        secondsLeft: Math.max(0, Math.ceil(nU))
      }, eU.key)
    }
    const Kj = (0, FU.memo)((function(UU) {
      let {
        wire: jU,
        secondsLeft: eU
      } = UU;
      const {
        t: OU
      } = (0, cU.P)();
      (0, FU.useEffect)((() => (0, Uj.g)()), []);
      const [, pU, KU, TU, wU, , qU, uU] = jU, AU = (0, FU.useMemo)((() => nj.filter((UU => UU < uU.length))), [uU]), lU = (0, FU.useMemo)((() => AU.map((UU => {
        const [, , , , , jU, eU] = uU[UU];
        return {
          cosmetics: nU.map(((UU, eU) => [UU, jU[eU]])),
          size: 0 === UU ? 1.15 : .85,
          heldGun: {
            name: eU,
            aimed: 0 === UU
          },
          showAfterMs: ej[UU]
        }
      }))), [uU, AU]);
      return (0, YU.jsxs)("div", {
        className: RU()("FrontlineRoundEnd", `Result-${pU}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, YU.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, YU.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, YU.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, YU.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, YU.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (JU = OU(Fj[pU]), /\p{Script=Arabic}/u.test(JU) ? [JU] : (0, xU.d)(JU)).map(((UU, jU) => (0, YU.jsx)("span", {
              style: {
                "--letter": jU
              },
              children: UU
            }, jU)))]
          }), (0, YU.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [KU && "victory" === pU && (0, YU.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: OU("frontlineRoundEnd:comeback")
            }), (0, YU.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, YU.jsx)("b", {
                className: "Friendly",
                children: TU
              }), " \u2013 ", (0, YU.jsx)("b", {
                className: "Enemy",
                children: wU
              })]
            })]
          })]
        }), AU.length > 0 && (0, YU.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": AU.length
          },
          children: [(0, YU.jsx)(FU.Suspense, {
            fallback: null,
            children: (0, YU.jsx)(jj, {
              className: "FrontlineRoundEndLineup",
              players: lU
            })
          }), AU.map((UU => (0, YU.jsx)(Tj, {
            mvp: uU[UU],
            place: UU
          }, UU)))]
        }), (0, YU.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: OU("frontlineRoundEnd:nextFront", {
            map: qU,
            seconds: String(eU)
          })
        })]
      });
      var JU
    }));

    function Tj(UU) {
      let {
        mvp: jU,
        place: eU
      } = UU;
      const {
        t: nU
      } = (0, cU.P)(), [FU, OU, pU, KU, TU] = jU, [wU, qU] = nU(function(UU, jU) {
        return 1 === jU && "damage" !== UU ? `frontlineRoundEnd:${UU}One` : `frontlineRoundEnd:${UU}`
      }(pU, KU), {
        name: "\0",
        count: KU.toLocaleString()
      }).split("\0");
      return (0, YU.jsxs)("div", {
        className: RU()("FrontlineMvpCard", `Place-${eU+1}`, `Team-${OU}`),
        style: {
          "--revealMs": `${ej[eU]}ms`
        },
        children: [(0, YU.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, YU.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, YU.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: nU(Oj[eU])
        }), (0, YU.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [wU, (0, YU.jsx)("span", {
            className: "FrontlineMvpName",
            children: FU
          }), qU]
        }), (0, YU.jsx)("div", {
          className: "FrontlineMvpKit",
          children: TU
        })]
      })
    }
    const wj = function(UU, jU, eU, nU) {
      let {
        localPlayerId: KU
      } = nU;
      const TU = new rU,
        wU = new dU;
      let qU = null,
        uU = null,
        AU = null,
        lU = null,
        JU = null,
        WU = [!1, !1];
      const aU = () => {
        var UU, jU;
        const [eU, nU] = WU;
        null === (UU = uU) || void 0 === UU || UU.iL(!eU), null === (jU = AU) || void 0 === jU || jU.iL(!nU)
      };
      return {
        onCreate: UU => {
          qU = UU, uU = new HU(UU, KU), AU = new pU.c(UU, KU), lU = new MU(TU), aU(), JU = (0, OU.K)((0, FU.createElement)(FU.Fragment, null, (0, FU.createElement)(iU, {
            hud: TU,
            crosshair: uU,
            damage: AU,
            markers: lU
          }), (0, FU.createElement)(pj, {
            controller: wU
          })))
        },
        onClose: () => {
          var UU, jU, eU, nU;
          null === (UU = JU) || void 0 === UU || UU(), null === (jU = uU) || void 0 === jU || jU.dispose(), uU = null, null === (eU = AU) || void 0 === eU || eU.dispose(), AU = null, null === (nU = lU) || void 0 === nU || nU.points.dispose(), lU = null, qU = null
        },
        onAfterRender: (UU, jU) => {
          var eU, nU, FU, OU, pU;
          null === (eU = uU) || void 0 === eU || eU.frame(UU, jU.tanHalfFovY), null === (nU = AU) || void 0 === nU || nU.frame(jU.cameraHeading), null === (FU = lU) || void 0 === FU || FU.frame(jU, null !== (OU = null === (pU = qU) || void 0 === pU ? void 0 : pU.getPositionView(KU)) && void 0 !== OU ? OU : null)
        },
        onReceivedMessageFromServer: (UU, jU) => {
          "frontlineHud" === UU ? TU.Gu(jU) : "frontlineScoreboard" === UU ? TU.receiveScoreboard(jU) : "frontlineRoundEnd" === UU ? wU.Gu(jU) : "frontlinePrefs" === UU && (WU = jU, aU())
        }
      }
    }
  },
  66817: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = eU(70),
      FU = eU(1435);
    const OU = (0, nU.memo)((function(UU) {
      let {
        controller: jU
      } = UU;
      return (0, FU.jsxs)("div", {
        className: "DamageFeedback",
        ref: jU.bindElement,
        children: [(0, FU.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, FU.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, FU.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66809: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU
    });
    var nU = eU(4354),
      FU = eU(22);
    const OU = "DamageFeedbackArcsShown",
      pU = "DamageFeedbackLowShown",
      KU = .45,
      TU = .2;
    class wU {
      constructor(UU, jU) {
        let {
          arcs: eU = !0,
          edgeGlow: nU = !0,
          lowHealthShade: OU = !0,
          enabled: pU = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = UU, this.localPlayerId = jU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.xe = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = UU => {
          var jU, eU;
          this.clearHits(), this.root = UU, this.lowLayer = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== jU ? jU : null, this.arcLayer = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackArcs")) && void 0 !== eU ? eU : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: eU,
          edgeGlow: nU,
          lowHealthShade: OU
        }, this.enabled = pU, this.token = FU.m.subscribe("damagedByOtherPlayer", (UU => {
          let {
            direction: jU,
            se: eU
          } = UU;
          this.onHurt(jU, eU)
        })), this.syncHealth(), this.showBodyClasses()
      }
      iL(UU) {
        UU !== this.enabled && (this.enabled = UU, this.showBodyClasses(), UU || this.clearHits(), this.showRoot())
      }
      frame(UU) {
        this.syncHealth(), this.cameraHeading = UU;
        for (const jU of this.arcs) this.drawArcAngle(jU)
      }
      dispose() {
        FU.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(OU, pU)
      }
      showBodyClasses() {
        document.body.classList.toggle(OU, this.enabled && this.parts.arcs), document.body.classList.toggle(pU, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var UU;
        const jU = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          eU = null !== (UU = null === jU || void 0 === jU ? void 0 : jU.watchingId) && void 0 !== UU ? UU : null;
        eU !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = eU);
        const FU = (0, nU.g)(jU, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          OU = (0, nU.g)(jU, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          pU = (0, nU.g)(jU, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(FU, this.readHealth) && Object.is(OU, this.readShield) && Object.is(pU, this.readMaxHealth)) return;
        if (this.readHealth = FU, this.readShield = OU, this.readMaxHealth = pU, null === FU || void 0 === FU || !pU) return this.lastHealthPool = null, this.maxHealth = null, this.xe = 1, this.dead = !1, void this.drawLow();
        const KU = FU + (null !== OU && void 0 !== OU ? OU : 0);
        if (null !== this.lastHealthPool && KU < this.lastHealthPool) {
          const UU = performance.now(),
            jU = (this.lastHealthPool - KU) / pU;
          this.lastDrop = UU - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + jU,
            at: this.lastDrop.at
          } : {
            frac: jU,
            at: UU
          }
        }
        this.dead = FU <= 0, this.dead && this.clearHits(), this.lastHealthPool = KU, this.maxHealth = pU, this.xe = FU > 0 ? FU / pU : 1, this.drawLow()
      }
      onHurt(UU, jU) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const eU = Math.min(1, this.takeDamageFrac(jU) / .3);
        null !== UU && this.parts.arcs && this.showArc(UU, eU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * eU)
      }
      takeDamageFrac(UU) {
        if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: jU
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, jU
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const UU = uU((KU - this.xe) / .25),
          jU = uU((TU - this.xe) / .15000000000000002),
          eU = this.xe < KU;
        this.lowLayer.classList.toggle("Active", eU), this.lowLayer.classList.toggle("Critical", this.xe < TU), this.lowLayer.style.opacity = String(eU ? .55 + .3 * UU + .15 * jU : 0)
      }
      showArc(UU, jU) {
        var eU, nU;
        if (!this.arcLayer) return;
        let FU = this.arcs.find((jU => qU(jU.direction, UU) < .6));
        if (!FU) {
          const jU = document.createElement("div");
          jU.className = "DamageFeedbackArc", jU.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(jU), FU = {
            element: jU,
            direction: UU,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(FU)
        }
        FU.direction = UU, this.drawArcAngle(FU);
        const OU = FU.fade ? Number(getComputedStyle(FU.element).opacity) : 0;
        null === (eU = FU.fade) || void 0 === eU || eU.cancel(), null === (nU = FU.pop) || void 0 === nU || nU.cancel(), FU.element.style.opacity = "1";
        const pU = FU.element.animate([{
          opacity: OU
        }, {
          opacity: 1
        }], 144);
        FU.fade = pU, FU.pop = FU.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * jU
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KU = FU;
        pU.onfinish = () => {
          if (KU.fade !== pU) return;
          const UU = KU.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          UU.startTime = pU.startTime, KU.fade = UU, UU.onfinish = () => {
            KU.fade === UU && (KU.element.remove(), AU(this.arcs, KU))
          }
        }
      }
      drawArcAngle(UU) {
        const jU = UU.direction - this.cameraHeading;
        (null === UU.drawnAngle || Math.abs(jU - UU.drawnAngle) > .005) && (UU.drawnAngle = jU, UU.element.style.rotate = `${jU}rad`)
      }
      flashEdge(UU, jU) {
        var eU, nU, FU;
        if (!this.root) return;
        let OU = this.flashes.find((jU => null === jU.angle || null === UU ? jU.angle === UU : qU(jU.angle, UU) < .5));
        if (!OU) {
          const jU = document.createElement("div");
          jU.className = "DamageFeedbackFlash";
          const eU = jU.appendChild(document.createElement("div"));
          eU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(jU, this.arcLayer), OU = {
            element: jU,
            glow: eU,
            angle: UU,
            level: 0,
            animation: null
          }, this.flashes.push(OU)
        }
        const pU = null === (eU = OU.animation) || void 0 === eU || null === (nU = eU.effect) || void 0 === nU ? void 0 : nU.getComputedTiming().progress,
          KU = null === pU || void 0 === pU ? 0 : OU.level * (1 - pU);
        OU.level = Math.min(1, Math.max(jU, KU + .6 * jU)), OU.angle = UU;
        const {
          x: TU,
          y: wU,
          rx: uU,
          ry: lU
        } = function(UU, jU) {
          const eU = window.innerWidth,
            nU = window.innerHeight;
          if (null === UU) return {
            x: eU / 2,
            y: nU / 2,
            rx: 0,
            ry: 0
          };
          const FU = Math.sin(UU),
            OU = -Math.cos(UU),
            pU = eU / 2 / Math.max(1e-6, Math.abs(FU)),
            KU = nU / 2 / Math.max(1e-6, Math.abs(OU)),
            TU = Math.min(pU, KU),
            wU = Math.round(eU / 2 + FU * TU),
            qU = Math.round(nU / 2 + OU * TU),
            uU = nU / 100 * (.85 + .25 * jU),
            AU = pU <= KU,
            lU = Math.round((AU ? 30 : 74) * uU),
            JU = Math.round((AU ? 58 : 26) * uU);
          return {
            x: wU,
            y: qU,
            rx: lU,
            ry: JU
          }
        }(UU, OU.level), {
          style: JU
        } = OU.glow;
        OU.glow.classList.toggle("Everywhere", null === UU), JU.setProperty("--glowX", `${TU}px`), JU.setProperty("--glowY", `${wU}px`), JU.setProperty("--glowRx", `${uU}px`), JU.setProperty("--glowRy", `${lU}px`), OU.element.style.transformOrigin = `${TU}px ${wU}px`, null === (FU = OU.animation) || void 0 === FU || FU.cancel();
        const WU = OU.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: OU.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * OU.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * OU.level
        });
        OU.animation = WU;
        const aU = OU;
        WU.onfinish = () => {
          aU.animation === WU && (aU.element.remove(), AU(this.flashes, aU))
        }
      }
      clearHits() {
        for (const nU of this.arcs) {
          var UU, jU;
          null === (UU = nU.fade) || void 0 === UU || UU.cancel(), nU.fade = null, null === (jU = nU.pop) || void 0 === jU || jU.cancel(), nU.element.remove()
        }
        this.arcs.length = 0;
        for (const nU of this.flashes) {
          var eU;
          null === (eU = nU.animation) || void 0 === eU || eU.cancel(), nU.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function qU(UU, jU) {
      return Math.abs(Math.atan2(Math.sin(UU - jU), Math.cos(UU - jU)))
    }

    function uU(UU) {
      return Math.max(0, Math.min(1, UU))
    }

    function AU(UU, jU) {
      const eU = UU.indexOf(jU); - 1 !== eU && UU.splice(eU, 1)
    }
  },
  9735: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    const nU = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function FU(UU) {
      return null === nU ? Array.from(UU) : Array.from(nU.segment(UU), (UU => {
        let {
          segment: jU
        } = UU;
        return jU
      }))
    }
  },
  66576: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU
    });
    const nU = new WeakMap;

    function FU(UU) {
      let jU = nU.get(UU);
      return jU || (jU = {
        hidden: UU.hidden,
        x: NaN,
        y: NaN
      }, nU.set(UU, jU)), jU
    }

    function OU(UU, jU) {
      const eU = FU(UU);
      eU.hidden !== jU && (eU.hidden = jU, UU.hidden = jU)
    }

    function pU(UU, jU, eU) {
      const nU = FU(UU);
      nU.x === jU && nU.y === eU || (nU.x = jU, nU.y = eU, UU.style.translate = `${jU}vw ${eU}vh`)
    }
  },
  10123: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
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