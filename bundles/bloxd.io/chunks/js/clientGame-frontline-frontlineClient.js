export const id = 20;
export const ids = [20];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  37602: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      f: () => FN,
      j: () => fN,
      n: () => rN,
      q: () => dN,
      s: () => XN
    });
    var tN = eN(77),
      ON = eN(4651),
      VN = eN(4130),
      uN = eN(27),
      KN = eN(6145);
    const HN = 8,
      FN = "InGameHeaderContainer",
      fN = "TopRightElements",
      rN = "TopRightAlerts";

    function dN(NN) {
      const [nN] = (0, ON.b)(), [eN, VN] = (0, tN.useState)(!1);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const nN = document.querySelector(`.${FN}`),
          eN = document.querySelector(`.${fN}`),
          tN = () => {
            const tN = NN.getBoundingClientRect(),
              ON = nN ? nN.getBoundingClientRect().right : 0,
              uN = eN ? eN.getBoundingClientRect().left : window.innerWidth,
              KN = tN.left < ON + HN,
              FN = tN.right > uN - HN;
            VN(KN || FN)
          };
        tN();
        const ON = new ResizeObserver(tN);
        return ON.observe(NN), nN && ON.observe(nN), eN && ON.observe(eN), () => {
          ON.disconnect()
        }
      }), [NN, nN]), eN
    }
    const LN = `.InGameUi .${FN}`,
      BN = [LN, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jN = `.InGameUi .${fN}`,
      TN = `${jN} .${KN.b}`,
      hN = 1e3,
      RN = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function XN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN,
        eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ON = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [KN, FN] = (0, tN.useState)(RN), fN = (0, tN.useRef)(null);
      return (0, tN.useLayoutEffect)((() => {
        if (!NN) return;
        const tN = new ResizeObserver((() => {
          YN()
        }));
        tN.observe(NN), nN && nN !== NN && tN.observe(nN);
        let KN = [],
          dN = null;

        function RN(NN, nN, eN) {
          FN((tN => tN.top === NN && tN.bottom === nN && tN.belowToasts === eN ? tN : {
            top: NN,
            bottom: nN,
            belowToasts: eN
          }))
        }

        function XN(NN) {
          var eN, tN;
          const ON = null !== (eN = null === nN || void 0 === nN || null === (tN = nN.offsetParent) || void 0 === tN ? void 0 : tN.getBoundingClientRect().top) && void 0 !== eN ? eN : 0;
          return Math.ceil(NN + HN / 2) - Math.round(ON)
        }

        function YN() {
          var nN;
          const VN = NN.getBoundingClientRect(),
            uN = Math.ceil(VN.bottom),
            FN = function() {
              var NN, nN;
              const eN = BN.map((NN => document.querySelector(NN))).filter((NN => null !== NN));
              dN = ON ? document.querySelector(TN) : null;
              const VN = null === (NN = dN) || void 0 === NN ? void 0 : NN.closest(jN),
                uN = null === (nN = dN) || void 0 === nN ? void 0 : nN.closest(`.${rN}`),
                HN = dN && VN && uN ? [...eN, dN, VN, uN] : eN;
              for (const ON of HN) KN.includes(ON) || tN.observe(ON);
              for (const ON of KN) HN.includes(ON) || tN.unobserve(ON);
              return KN = HN, eN
            }(),
            fN = function(NN) {
              if (!dN) return null;
              const nN = dN.getBoundingClientRect();
              return nN.height <= 0 ? null : Array.from(dN.querySelectorAll(".NotificationToast")).some((nN => {
                const eN = nN.getBoundingClientRect();
                return eN.width > 0 && NN.left < eN.right + HN && NN.right > eN.left - HN
              })) ? XN(nN.bottom) : null
            }(VN),
            hN = FN.filter((NN => {
              const nN = NN.getBoundingClientRect();
              return nN.width > 0 && nN.height > 0 && VN.left < nN.right + HN && VN.right > nN.left - HN
            }));
          if (0 === hN.length && !eN) return void RN(null, uN, fN);
          const YN = FN.find((NN => NN.matches(LN)));
          RN(XN(Math.max(null !== (nN = null === YN || void 0 === YN ? void 0 : YN.getBoundingClientRect().bottom) && void 0 !== nN ? nN : 0, ...hN.map((NN => NN.getBoundingClientRect().bottom)))), uN, fN)
        }
        fN.current = YN;
        const gN = setInterval(YN, hN);
        YN(), window.addEventListener("resize", YN);
        const JN = (0, uN.l)(VN.f, YN);
        return () => {
          fN.current = null, tN.disconnect(), clearInterval(gN), window.removeEventListener("resize", YN), JN()
        }
      }), [NN, nN, eN, ON]), (0, tN.useLayoutEffect)((() => {
        var NN;
        null === (NN = fN.current) || void 0 === NN || NN.call(fN)
      }), [KN.top, KN.belowToasts]), KN
    }
  },
  40824: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => ON,
      l: () => VN
    });
    var tN = eN(77);

    function ON(NN) {
      return KN(NN, HN)
    }

    function VN(NN) {
      return KN(NN, FN)
    }

    function uN(NN) {
      return `${Math.floor(NN/60)}:${String(NN%60).padStart(2,"0")}`
    }

    function KN(NN, nN) {
      const [, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (0 === NN) return;
        const tN = window.setInterval((() => {
          const tN = nN(NN);
          eN((nN => (null === nN || void 0 === nN ? void 0 : nN.endsAt) === NN && nN.value === tN ? nN : {
            endsAt: NN,
            value: tN
          }))
        }), 250);
        return () => {
          window.clearInterval(tN)
        }
      }), [NN, nN]), nN(NN)
    }

    function HN(NN) {
      return (NN - performance.now()) / 1e3
    }

    function FN(NN) {
      return Math.max(0, Math.ceil(HN(NN)))
    }
  },
  40859: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    const tN = [{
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

    function ON(NN, nN, eN) {
      const ON = Math.abs(NN - nN),
        VN = Date.now() - eN;
      for (const uN of tN)
        if (NN < uN.maxDist) return ON >= uN.hardUpdateDist || VN > uN.timeBetweenSoftChecks && ON >= uN.softUpdateDist;
      return !1
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  42796: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      var tN;
      const {
        width: ON,
        height: VN
      } = eN, uN = null !== (tN = NN.text) && void 0 !== tN ? tN : NN, KN = (uN.x / 100 - .5) * ON, HN = (uN.y / 100 - .5) * VN, FN = ON / 2 - nN.x;
      if (null !== NN.text && Math.abs(KN) <= FN && HN >= nN.top - VN / 2 && HN <= VN / 2 - nN.bottom) return {
        x: uN.x,
        y: uN.y
      };
      const fN = Math.min(0 === KN ? 1 / 0 : FN / Math.abs(KN), HN > 0 ? (VN / 2 - nN.bottom) / HN : HN < 0 ? (nN.top - VN / 2) / HN : 1 / 0);
      return !Number.isFinite(fN) || fN < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + KN * fN / ON * 100,
        y: 50 + HN * fN / VN * 100
      }
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  43656: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    const tN = 1e3;

    function ON(NN, nN) {
      const eN = performance.now() + NN;
      return 0 !== nN && Math.abs(eN - nN) < tN ? nN : eN
    }
  },
  43890: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(40859),
      ON = eN(1441),
      VN = eN(1485),
      uN = eN(42727),
      KN = eN(42796);
    class HN {
      constructor(NN, nN) {
        var eN;
        this.classes = NN, this.distanceKey = nN, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.SB = !1, this.ZY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.ZY), null === (eN = window.visualViewport) || void 0 === eN || eN.addEventListener("resize", this.ZY)
      }
      bindMarker(NN) {
        const nN = this.refs.get(NN);
        if (nN) return nN;
        const eN = nN => {
          var tN;
          null === (tN = this.markers.get(NN)) || void 0 === tN || tN.stopObserving(), this.markers.delete(NN), nN && !this.SB ? (this.markers.set(NN, this.mount(nN)), this.refs.set(NN, eN)) : this.refs.delete(NN)
        };
        return this.refs.set(NN, eN), eN
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(NN) {
        this.render = NN
      }
      update(NN, nN, eN, tN, ON) {
        const VN = this.markers.get(NN);
        VN && (VN.target ??= [0, 0, 0], VN.target[0] = nN, VN.target[1] = eN, VN.target[2] = tN, this.place(VN), this.mN(VN, ON && Math.hypot(nN - ON[0], eN - ON[1], tN - ON[2])))
      }
      toggleClass(NN, nN, eN) {
        var tN;
        null === (tN = this.markers.get(NN)) || void 0 === tN || tN.root.classList.toggle(nN, eN)
      }
      dispose() {
        var NN;
        this.SB = !0, window.removeEventListener("resize", this.ZY), null === (NN = window.visualViewport) || void 0 === NN || NN.removeEventListener("resize", this.ZY);
        for (const nN of this.markers.values()) nN.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(NN) {
        const {
          render: nN,
          viewport: eN
        } = this;
        if (!nN || !NN.target) return;
        const tN = (50 - nN.screenBandPct.y) / 100 * eN.height,
          ON = {
            x: NN.halfSize.width + 8,
            top: NN.halfSize.height + 8,
            bottom: NN.halfSize.height + NN.labelsBelow + tN
          },
          VN = nN.projectWorldPosToViewport(NN.target),
          HN = null !== VN && void 0 !== VN ? VN : nN.projectWorldPosToScreenPos(NN.target),
          FN = (0, KN.d)({
            x: HN.x,
            y: HN.y,
            text: VN
          }, ON, eN);
        (0, uN.e)(NN.root, Math.round(100 * FN.x) / 100, Math.round(100 * FN.y) / 100)
      }
      mN(NN, nN) {
        if (null === nN) return void(null !== NN.metres && (NN.metres = null, NN.fL.textContent = ""));
        const eN = Date.now();
        (null === NN.metres || (0, tN.b)(nN, NN.metres, NN.metresShownAt)) && (NN.metres = Math.round(nN), NN.metresShownAt = eN, NN.fL.textContent = (0, ON.x)(VN.f.get().getCurrentLanguageCode(), this.distanceKey, {
          fL: String(NN.metres)
        }))
      }
      mount(NN) {
        const nN = {
            root: NN,
            fL: NN.querySelector(`.${this.classes.fL}`),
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
          eN = NN.querySelector(`.${this.classes.labels}`),
          tN = new ResizeObserver((() => {
            nN.halfSize = {
              width: Math.max(NN.offsetWidth, eN.offsetWidth) / 2,
              height: NN.offsetHeight / 2
            }, nN.labelsBelow = eN.offsetTop + eN.offsetHeight - NN.offsetHeight, this.place(nN)
          }));
        return tN.observe(NN, {
          box: "border-box"
        }), tN.observe(eN, {
          box: "border-box"
        }), nN.stopObserving = () => {
          tN.disconnect()
        }, nN
      }
    }
  },
  43871: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => Fn
    });
    const tN = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var ON = eN(77),
      VN = eN(4036),
      uN = eN(43876),
      KN = eN(41197),
      HN = eN(40830),
      FN = eN(2152),
      fN = eN(27);
    const rN = {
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
    const dN = 32;

    function LN(NN, nN, eN, tN) {
      return {
        tag: "line",
        attrs: {
          x1: NN,
          y1: nN,
          x2: eN,
          y2: tN,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function BN(NN) {
      return {
        tag: "circle",
        attrs: {
          cx: dN,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dN,
          r: NN,
          class: "Fill"
        }
      }
    }

    function jN(NN, nN) {
      return {
        tag: "path",
        attrs: {
          d: NN,
          "stroke-width": nN
        }
      }
    }

    function TN(NN, nN, eN) {
      return {
        tag: "circle",
        attrs: {
          cx: dN,
          cy: dN,
          r: NN,
          "stroke-width": nN,
          class: eN
        }
      }
    }

    function hN(NN, nN, eN) {
      return {
        tag: "text",
        attrs: {
          x: NN,
          y: nN,
          class: "Fill Label"
        },
        text: eN
      }
    }
    const RN = {
      pistol: NN => [LN(dN, dN - NN - 5, dN, dN - NN), LN(dN - NN - 5, dN, dN - NN, dN), LN(dN + NN, dN, dN + NN + 5, dN), BN(1.4)],
      rifle: NN => [LN(dN, dN - NN - 8, dN, dN - NN), LN(dN, dN + NN, dN, dN + NN + 8), LN(dN - NN - 8, dN, dN - NN, dN), LN(dN + NN, dN, dN + NN + 8, dN), BN(1)],
      smg: NN => {
        const nN = Math.PI / 2,
          eN = [];
        for (let uN = 0; uN < 4; uN++) eN.push((ON = uN * nN + .35, VN = (uN + 1) * nN - .35, jN(`M${dN+(tN=6+NN)*Math.cos(ON)} ${dN+tN*Math.sin(ON)} A${tN} ${tN} 0 0 1 ${dN+tN*Math.cos(VN)} ${dN+tN*Math.sin(VN)}`, 2)));
        var tN, ON, VN;
        return [...eN, BN(1.4)]
      },
      shotgun: NN => [TN(NN, 3, "Ring Outline"), TN(NN, 1.5, "Ring")],
      marksman: NN => [jN(`M${26-NN/2} ${39+NN/2} L32 33 L${38+NN/2} ${39+NN/2}`, 2), LN(14 - NN, dN, 24 - NN, dN, 1.5), LN(40 + NN, dN, 50 + NN, dN, 1.5), LN(14 - NN, 30, 14 - NN, 34, 1.5), LN(50 + NN, 30, 50 + NN, 34, 1.5)],
      machineGun: NN => {
        const nN = 10 + NN,
          eN = [];
        for (const [tN, ON] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) eN.push(jN(`M${dN+tN*nN} ${dN+ON*(nN-5)} L${dN+tN*nN} ${dN+ON*nN} L${dN+tN*(nN-5)} ${dN+ON*nN}`, 2));
        return [...eN, LN(dN, 28, dN, 36, 1.5), LN(28, dN, 36, dN, 1.5)]
      },
      launcher: () => [LN(14, 30, 50, 30, 1.5), LN(dN, 24, dN, 52, 1.5), LN(28, 38, 36, 38, 1.5), LN(29, 44, 35, 44, 1.5), LN(30, 50, 34, 50, 1.5), hN(38, 40, "100"), hN(37, 46, "200"), BN(1.4, 30)],
      melee: () => [jN("M32 26 L38 32 L32 38 L26 32 Z", 1.5), BN(1.2)],
      throwable: () => [BN(1.6)]
    };

    function XN(NN) {
      let {
        tag: nN,
        attrs: eN,
        text: tN
      } = NN, ON = `<${nN}`;
      for (const [VN, uN] of Object.entries(eN)) ON += ` ${VN}="${uN}"`;
      return void 0 === tN ? `${ON}/>` : `${ON}>${tN}</${nN}>`
    }
    class YN {
      constructor(NN, nN) {
        this.api = NN, this.localPlayerId = nN, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = NN => {
          this.element = NN, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, NN && !this.enabled && (NN.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, FN.getRemInPx)()))
        }, this.tokens = [fN.k.subscribe("aimingOverlay", (NN => {
          this.sniperOverlay = "sniper" === NN
        })), fN.k.subscribe("mouseState", (NN => {
          let {
            isDown: nN
          } = NN;
          this.mouseDown = nN
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      bJ(NN) {
        NN !== this.enabled && (this.enabled = NN, this.drawnVisible = null, NN || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(NN, nN) {
        var eN, tN;
        if (!this.enabled) return;
        const {
          api: ON
        } = this, VN = ON.isAlive(this.localPlayerId) && null !== (eN = null === (tN = ON.TVN(this.localPlayerId)) || void 0 === tN ? void 0 : tN.name) && void 0 !== eN ? eN : null, uN = (KN = VN) && rN[KN] || null;
        var KN;
        if (this.setOwnsCrosshair(null !== uN), !this.element) return;
        const HN = ON.getHeldGunInaccuracy(),
          FN = null !== HN,
          fN = null !== uN && !this.sniperOverlay && ON.isCrosshairShown();
        if (fN !== this.drawnVisible && (this.drawnVisible = fN, this.element.style.display = fN ? "block" : "none"), !fN) return;
        const dN = FN ? function(NN) {
            return "launcher" === NN || "melee" === NN || "throwable" === NN ? "none" : "shotgun" === NN ? "cone" : "offset"
          }(uN) : "none",
          LN = null !== HN && void 0 !== HN ? HN : 0;
        "cone" === dN ? this.drawCone(uN, this.coneRadiusVh(LN, nN) * this.gapPerVh, NN) : (this.coneDrawn = !1, this.draw(uN, "none" === dN ? 2 : this.offsetGap(LN)));
        const BN = !FN && this.mouseDown;
        BN !== this.drawnPressed && (this.drawnPressed = BN, this.element.classList.toggle("Pressed", BN))
      }
      dispose() {
        for (const NN of this.tokens) fN.k.unsubscribe(NN);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(NN, nN) {
        var eN, tN;
        NN !== this.drawnFamily ? (this.drawnFamily = NN, this.drawnGap = nN, this.element.innerHTML = function(NN, nN) {
          return `<svg viewBox="0 0 64 64">${RN[NN](nN).map(XN).join("")}</svg>`
        }(NN, nN), this.shapes = Array.from(null !== (eN = null === (tN = this.element.firstElementChild) || void 0 === tN ? void 0 : tN.children) && void 0 !== eN ? eN : [])) : nN !== this.drawnGap && (this.drawnGap = nN, function(NN, nN, eN) {
          const tN = RN[nN](eN);
          for (let ON = 0; ON < tN.length; ON++)
            for (const [nN, eN] of Object.entries(tN[ON].attrs)) {
              const tN = String(eN);
              NN[ON].getAttribute(nN) !== tN && NN[ON].setAttribute(nN, tN)
            }
        }(this.shapes, NN, nN))
      }
      drawCone(NN, nN, eN) {
        NN === this.drawnFamily && this.coneDrawn ? this.shownRadius += (nN - this.shownRadius) * (1 - Math.exp(-eN / 80)) : this.shownRadius = nN, this.coneDrawn = !0, this.draw(NN, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(NN, nN) {
        if (!(nN > 0)) return 1;
        const eN = NN * KN.m / 2;
        return Math.max(50 * Math.tan(eN) / nN, 1)
      }
      offsetGap(NN) {
        const nN = 2 + ((0, HN.f)(NN) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * nN) / 2)
      }
      setOwnsCrosshair(NN) {
        NN !== this.ownsCrosshair && (this.ownsCrosshair = NN, document.body.classList.toggle("FrontlineCustomCrosshair", NN))
      }
    }
    var gN = eN(1354),
      JN = eN.n(gN),
      iN = eN(40798),
      wN = eN(37602),
      ZN = eN(1441),
      bN = eN(1791),
      GN = eN(40824),
      sN = eN(43882),
      cN = eN(43656);
    const oN = "frontlineHudChanged",
      yN = "frontlineScoreboardChanged";
    class CN {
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
      vr(NN) {
        this.wire = NN, fN.k.dr(oN, NN, !0)
      }
      receiveScoreboard(NN) {
        const nN = "scoreboard" === NN[0] ? (0, cN.b)(NN[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: NN,
          endsAt: nN
        }, fN.k.dr(yN, this.scoreboard, !0)
      }
    }
    var MN = eN(1521);
    const DN = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function pN(NN) {
      let {
        className: nN,
        point: eN
      } = NN;
      const [tN, ON, VN, uN, KN, HN] = eN;
      return (0, MN.jsxs)("div", {
        className: JN()(nN, `Owner-${ON||"None"}`, `Leader-${uN||"None"}`, {
          Contested: KN,
          Here: HN
        }),
        children: [(0, MN.jsx)("span", {
          className: "FrontlinePointLetter",
          children: tN
        }), (0, MN.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${VN}%`
          }
        })]
      })
    }
    const vN = (0, ON.memo)((function(NN) {
        let {
          points: nN,
          markers: eN
        } = NN;
        const {
          t: tN
        } = (0, ZN.D)();
        return nN ? (0, MN.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: nN.map((NN => {
            const [nN, , , , , , , ON] = NN;
            return (0, MN.jsxs)("div", {
              ref: eN.points.bindMarker(nN),
              className: "FrontlinePointMarker",
              children: [(0, MN.jsx)(pN, {
                className: "FrontlinePointMarkerTile",
                point: NN
              }), (0, MN.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [ON && (0, MN.jsx)("span", {
                  className: JN()("FrontlinePointMarkerHomeTurf", `Team-${ON}`),
                  children: tN("frontlineHud:homeTurf", {
                    team: tN(DN[ON])
                  })
                }), (0, MN.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, nN)
          }))
        }) : null
      })),
      IN = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      SN = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function kN(NN) {
      let {
        hud: nN,
        crosshair: eN,
        damage: tN,
        markers: ON
      } = NN;
      const VN = (0, bN.f)(oN, nN.getWire()),
        uN = (0, bN.f)(yN, nN.getScoreboard());
      return (0, MN.jsxs)(MN.Fragment, {
        children: [(0, MN.jsx)(sN.c, {
          controller: tN
        }), (0, MN.jsx)(vN, {
          points: "scoreboard" === uN.wire[0] ? uN.wire[6] : null,
          markers: ON
        }), (0, MN.jsx)(QN, {
          view: uN
        }), (0, MN.jsx)("div", {
          className: "FrontlineReticle",
          ref: eN.bindElement
        }), (0, MN.jsx)(iN.g, {
          children: (0, MN.jsx)(UN, {
            wire: VN
          })
        })]
      })
    }
    const UN = (0, ON.memo)((function(NN) {
        let {
          wire: nN
        } = NN;
        const {
          t: eN
        } = (0, ZN.D)();
        if ("capture" === nN[0]) {
          const [, NN, tN, ON, VN, uN, KN] = nN, HN = Math.round(ON / 100 * 24);
          return (0, MN.jsxs)("div", {
            className: JN()("FrontlinePlate", `Status-${tN}`, `Leader-${VN||"None"}`),
            children: [(0, MN.jsx)(PN, {}), (0, MN.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, MN.jsx)("span", {
                className: "FrontlineObjective",
                children: NN
              }), (0, MN.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, MN.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: eN("frontlineHud:objective", {
                    point: NN,
                    friendly: uN,
                    enemy: KN
                  })
                }), (0, MN.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: eN(IN[tN])
                })]
              }), (0, MN.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(ON).padStart(3, "0"), (0, MN.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, MN.jsx)(xN, {
              segments: 24,
              lit: HN
            })]
          })
        }
        if ("alert" === nN[0]) {
          const [, NN, tN, ON] = nN;
          return (0, MN.jsxs)("div", {
            className: JN()("FrontlinePlate", "FrontlineAlert", `Tone-${ON}`),
            children: [(0, MN.jsx)(PN, {}), (0, MN.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: eN(SN[NN])
            }), (0, MN.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: tN
            })]
          })
        }
        return null
      })),
      QN = (0, ON.memo)((function(NN) {
        let {
          view: nN
        } = NN;
        const {
          t: eN
        } = (0, ZN.D)(), tN = (0, ON.useRef)(null), VN = function(NN, nN) {
          const [eN, tN] = (0, ON.useState)(!1);
          return (0, ON.useLayoutEffect)((() => {
            const nN = NN.current;
            if (!nN) return;
            const eN = document.querySelector(`.${wN.f}`),
              ON = document.querySelector(`.${wN.j}`),
              VN = () => {
                var NN;
                const VN = nN.querySelector(".FrontlineTeamTrack"),
                  uN = (0, FN.getRemInPx)(),
                  KN = nN.getBoundingClientRect().width - 2 * (null !== (NN = null === VN || void 0 === VN ? void 0 : VN.getBoundingClientRect().width) && void 0 !== NN ? NN : 0),
                  HN = window.innerWidth / 2,
                  fN = eN ? eN.getBoundingClientRect().right : 0,
                  rN = ON ? ON.getBoundingClientRect().left : window.innerWidth,
                  dN = Math.min(HN - fN, rN - HN) - wN.b - KN / 2,
                  LN = dN < 6 * uN,
                  BN = LN ? (window.innerWidth - KN) / 2 - wN.b : dN;
                nN.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(BN,14*uN)))}px`), tN(LN)
              };
            VN();
            const uN = new ResizeObserver(VN);
            for (const NN of [nN, eN, ON]) NN && uN.observe(NN);
            return window.addEventListener("resize", VN), () => {
              uN.disconnect(), window.removeEventListener("resize", VN)
            }
          }), [NN, nN]), eN
        }(tN, "scoreboard" === nN.wire[0]);
        if ("scoreboard" !== nN.wire[0]) return null;
        const [, uN, KN, HN, fN, , rN] = nN.wire, dN = "Red" === uN ? "Blue" : "Red";
        return (0, MN.jsxs)("div", {
          className: JN()("FrontlineScoreboardContainer", {
            Below: VN
          }),
          children: [(0, MN.jsxs)("div", {
            ref: tN,
            className: "FrontlineScoreboard",
            children: [(0, MN.jsx)(PN, {}), (0, MN.jsx)(lN, {
              team: uN,
              tickets: KN,
              goal: fN,
              side: "Friendly"
            }), (0, MN.jsx)("div", {
              className: "FrontlinePoints",
              children: rN.map((NN => (0, MN.jsx)(pN, {
                className: "FrontlinePoint",
                point: NN
              }, NN[0])))
            }), (0, MN.jsx)(lN, {
              team: dN,
              tickets: HN,
              goal: fN,
              side: "Enemy"
            })]
          }), (0, MN.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, MN.jsx)(aN, {
              endsAt: nN.endsAt
            }), (0, MN.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: eN("frontlineHud:ticketGoal", {
                goal: fN
              })
            })]
          })]
        })
      }));

    function lN(NN) {
      let {
        team: nN,
        tickets: eN,
        goal: tN,
        side: ON
      } = NN;
      const {
        t: VN
      } = (0, ZN.D)(), uN = String(eN).padStart(3, "0"), KN = uN.search(/[1-9]/), HN = -1 === KN ? uN : uN.slice(0, KN), FN = Math.min(20, Math.floor(eN / tN * 20));
      return (0, MN.jsxs)("div", {
        className: JN()("FrontlineTeamScore", ON, `Team-${nN}`),
        children: [(0, MN.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, MN.jsx)("span", {
            className: "Lead",
            children: HN
          }), -1 !== KN && uN.slice(KN)]
        }), (0, MN.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, MN.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: VN(DN[nN])
          }), (0, MN.jsx)(xN, {
            segments: 20,
            lit: FN
          })]
        })]
      })
    }

    function xN(NN) {
      let {
        segments: nN,
        lit: eN
      } = NN;
      return (0, MN.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: nN
        }, ((NN, nN) => (0, MN.jsx)("i", {
          className: JN()({
            Lit: nN < eN
          })
        }, nN)))
      })
    }

    function aN(NN) {
      let {
        endsAt: nN
      } = NN;
      const eN = (0, GN.l)(nN);
      return (0, MN.jsx)("div", {
        className: JN()("FrontlineClock", {
          Urgent: eN <= 60
        }),
        children: (0, GN.e)(eN)
      })
    }

    function PN() {
      return (0, MN.jsxs)(MN.Fragment, {
        children: [(0, MN.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, MN.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var EN = eN(43890);
    class mN {
      constructor(NN) {
        this.hud = NN, this.points = new EN.d({
          labels: "FrontlinePointMarkerLabels",
          fL: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(NN, nN) {
        this.points.setRender(NN);
        const eN = this.hud.getScoreboard().wire;
        if ("scoreboard" === eN[0] && this.points.hasMarkers())
          for (const [tN, , , , , , ON] of eN[6]) ON && this.points.update(tN, ON[0], ON[1] + 2.5, ON[2], nN)
      }
    }
    var WN = eN(8899),
      zN = eN(4543);
    const qN = "frontlineRoundEndChanged";
    class AN {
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
      vr(NN) {
        const nN = "roundEnd" === NN[0] ? performance.now() + NN[5] : 0;
        this.view = {
          wire: NN,
          key: this.view.key + 1,
          endsAt: nN
        }, fN.k.dr(qN, this.view, !0)
      }
    }
    var Nn = eN(3778);
    const nn = (0, ON.lazy)((() => (0, zN.c)(Promise.all([eN.e(292), eN.e(255)]).then((() => eN(58006))), (NN => NN.FrontlineMvpLineup)))),
      en = [4800, 4e3, 3200],
      tn = [1, 0, 2],
      On = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Vn = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function un(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, bN.f)(qN, nN.getView()),
        tN = (0, GN.h)(eN.endsAt);
      return "roundEnd" !== eN.wire[0] || 1e3 * tN < -2e3 ? null : (0, MN.jsx)(Kn, {
        wire: eN.wire,
        secondsLeft: Math.max(0, Math.ceil(tN))
      }, eN.key)
    }
    const Kn = (0, ON.memo)((function(NN) {
      let {
        wire: nN,
        secondsLeft: eN
      } = NN;
      const {
        t: VN
      } = (0, ZN.D)();
      (0, ON.useEffect)((() => (0, Nn.d)()), []);
      const [, uN, KN, HN, FN, , fN, rN] = nN, dN = (0, ON.useMemo)((() => tn.filter((NN => NN < rN.length))), [rN]), LN = (0, ON.useMemo)((() => dN.map((NN => {
        const [, , , , , nN, eN] = rN[NN];
        return {
          cosmetics: tN.map(((NN, eN) => [NN, nN[eN]])),
          size: 0 === NN ? 1.15 : .85,
          heldGun: {
            name: eN,
            aimed: 0 === NN
          },
          showAfterMs: en[NN]
        }
      }))), [rN, dN]);
      return (0, MN.jsxs)("div", {
        className: JN()("FrontlineRoundEnd", `Result-${uN}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, MN.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, MN.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, MN.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, MN.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, MN.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (BN = VN(On[uN]), /\p{Script=Arabic}/u.test(BN) ? [BN] : (0, WN.b)(BN)).map(((NN, nN) => (0, MN.jsx)("span", {
              style: {
                "--letter": nN
              },
              children: NN
            }, nN)))]
          }), (0, MN.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [KN && "victory" === uN && (0, MN.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: VN("frontlineRoundEnd:comeback")
            }), (0, MN.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, MN.jsx)("b", {
                className: "Friendly",
                children: HN
              }), " \u2013 ", (0, MN.jsx)("b", {
                className: "Enemy",
                children: FN
              })]
            })]
          })]
        }), dN.length > 0 && (0, MN.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": dN.length
          },
          children: [(0, MN.jsx)(ON.Suspense, {
            fallback: null,
            children: (0, MN.jsx)(nn, {
              className: "FrontlineRoundEndLineup",
              players: LN
            })
          }), dN.map((NN => (0, MN.jsx)(Hn, {
            mvp: rN[NN],
            place: NN
          }, NN)))]
        }), (0, MN.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: VN("frontlineRoundEnd:nextFront", {
            map: fN,
            seconds: String(eN)
          })
        })]
      });
      var BN
    }));

    function Hn(NN) {
      let {
        mvp: nN,
        place: eN
      } = NN;
      const {
        t: tN
      } = (0, ZN.D)(), [ON, VN, uN, KN, HN] = nN, [FN, fN] = tN(function(NN, nN) {
        return 1 === nN && "damage" !== NN ? `frontlineRoundEnd:${NN}One` : `frontlineRoundEnd:${NN}`
      }(uN, KN), {
        name: "\0",
        count: KN.toLocaleString()
      }).split("\0");
      return (0, MN.jsxs)("div", {
        className: JN()("FrontlineMvpCard", `Place-${eN+1}`, `Team-${VN}`),
        style: {
          "--revealMs": `${en[eN]}ms`
        },
        children: [(0, MN.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, MN.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, MN.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: tN(Vn[eN])
        }), (0, MN.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [FN, (0, MN.jsx)("span", {
            className: "FrontlineMvpName",
            children: ON
          }), fN]
        }), (0, MN.jsx)("div", {
          className: "FrontlineMvpKit",
          children: HN
        })]
      })
    }
    const Fn = function(NN, nN, eN, tN) {
      let {
        localPlayerId: KN
      } = tN;
      const HN = new CN,
        FN = new AN;
      let fN = null,
        rN = null,
        dN = null,
        LN = null,
        BN = null,
        jN = [!1, !1];
      const TN = () => {
        var NN, nN;
        const [eN, tN] = jN;
        null === (NN = rN) || void 0 === NN || NN.bJ(!eN), null === (nN = dN) || void 0 === nN || nN.bJ(!tN)
      };
      return {
        onCreate: NN => {
          fN = NN, rN = new YN(NN, KN), dN = new uN.d(NN, KN), LN = new mN(HN), TN(), BN = (0, VN.R)((0, ON.createElement)(ON.Fragment, null, (0, ON.createElement)(kN, {
            hud: HN,
            crosshair: rN,
            damage: dN,
            markers: LN
          }), (0, ON.createElement)(un, {
            controller: FN
          })))
        },
        onClose: () => {
          var NN, nN, eN, tN;
          null === (NN = BN) || void 0 === NN || NN(), null === (nN = rN) || void 0 === nN || nN.dispose(), rN = null, null === (eN = dN) || void 0 === eN || eN.dispose(), dN = null, null === (tN = LN) || void 0 === tN || tN.points.dispose(), LN = null, fN = null
        },
        onAfterRender: (NN, nN) => {
          var eN, tN, ON, VN, uN;
          null === (eN = rN) || void 0 === eN || eN.frame(NN, nN.tanHalfFovY), null === (tN = dN) || void 0 === tN || tN.frame(nN.cameraHeading), null === (ON = LN) || void 0 === ON || ON.frame(nN, null !== (VN = null === (uN = fN) || void 0 === uN ? void 0 : uN.getPositionView(KN)) && void 0 !== VN ? VN : null)
        },
        onReceivedMessageFromServer: (NN, nN) => {
          "frontlineHud" === NN ? HN.vr(nN) : "frontlineScoreboard" === NN ? HN.receiveScoreboard(nN) : "frontlineRoundEnd" === NN ? FN.vr(nN) : "frontlinePrefs" === NN && (jN = nN, TN())
        }
      }
    }
  },
  43882: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(77),
      ON = eN(1521);
    const VN = (0, tN.memo)((function(NN) {
      let {
        controller: nN
      } = NN;
      return (0, ON.jsxs)("div", {
        className: "DamageFeedback",
        ref: nN.bindElement,
        children: [(0, ON.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, ON.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, ON.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43876: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(4016),
      ON = eN(27);
    const VN = "DamageFeedbackArcsShown",
      uN = .45,
      KN = .2;
    class HN {
      constructor(NN, nN) {
        let {
          arcs: eN = !0,
          edgeGlow: tN = !0,
          lowHealthShade: VN = !0,
          enabled: uN = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = NN, this.localPlayerId = nN, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xe = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = NN => {
          var nN, eN;
          this.clearHits(), this.root = NN, this.lowLayer = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".DamageFeedbackLow")) && void 0 !== nN ? nN : null, this.arcLayer = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.querySelector(".DamageFeedbackArcs")) && void 0 !== eN ? eN : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: eN,
          edgeGlow: tN,
          lowHealthShade: VN
        }, this.enabled = uN, this.token = ON.k.subscribe("damagedByOtherPlayer", (NN => {
          let {
            direction: nN,
            he: eN
          } = NN;
          this.onHurt(nN, eN)
        })), this.syncHealth(), this.showCustomDamage()
      }
      bJ(NN) {
        NN !== this.enabled && (this.enabled = NN, this.showCustomDamage(), NN || this.clearHits(), this.showRoot())
      }
      frame(NN) {
        this.syncHealth(), this.cameraHeading = NN;
        for (const nN of this.arcs) this.drawArcAngle(nN)
      }
      dispose() {
        ON.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(VN)
      }
      showCustomDamage() {
        document.body.classList.toggle(VN, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var NN;
        const nN = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          eN = null !== (NN = null === nN || void 0 === nN ? void 0 : nN.watchingId) && void 0 !== NN ? NN : null;
        eN !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = eN);
        const ON = (0, tN.h)(nN, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          VN = (0, tN.h)(nN, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          uN = (0, tN.h)(nN, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(ON, this.readHealth) && Object.is(VN, this.readShield) && Object.is(uN, this.readMaxHealth)) return;
        if (this.readHealth = ON, this.readShield = VN, this.readMaxHealth = uN, null === ON || void 0 === ON || !uN) return this.lastHealthPool = null, this.maxHealth = null, this.Xe = 1, this.dead = !1, void this.drawLow();
        const KN = ON + (null !== VN && void 0 !== VN ? VN : 0);
        if (null !== this.lastHealthPool && KN < this.lastHealthPool) {
          const NN = performance.now(),
            nN = (this.lastHealthPool - KN) / uN;
          this.lastDrop = NN - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + nN,
            at: this.lastDrop.at
          } : {
            frac: nN,
            at: NN
          }
        }
        this.dead = ON <= 0, this.dead && this.clearHits(), this.lastHealthPool = KN, this.maxHealth = uN, this.Xe = ON > 0 ? ON / uN : 1, this.drawLow()
      }
      onHurt(NN, nN) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const eN = Math.min(1, this.takeDamageFrac(nN) / .3);
        null !== NN && this.parts.arcs && this.showArc(NN, eN), this.parts.edgeGlow && this.flashEdge(null === NN ? null : NN - this.cameraHeading, .4 + .6 * eN)
      }
      takeDamageFrac(NN) {
        if (void 0 !== NN && this.maxHealth) return NN / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: nN
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, nN
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const NN = fN((uN - this.Xe) / .25),
          nN = fN((KN - this.Xe) / .15000000000000002),
          eN = this.Xe < uN;
        this.lowLayer.classList.toggle("Active", eN), this.lowLayer.classList.toggle("Critical", this.Xe < KN), this.lowLayer.style.opacity = String(eN ? .55 + .3 * NN + .15 * nN : 0)
      }
      showArc(NN, nN) {
        var eN, tN;
        if (!this.arcLayer) return;
        let ON = this.arcs.find((nN => FN(nN.direction, NN) < .6));
        if (!ON) {
          const nN = document.createElement("div");
          nN.className = "DamageFeedbackArc", nN.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(nN), ON = {
            element: nN,
            direction: NN,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(ON)
        }
        ON.direction = NN, this.drawArcAngle(ON);
        const VN = ON.fade ? Number(getComputedStyle(ON.element).opacity) : 0;
        null === (eN = ON.fade) || void 0 === eN || eN.cancel(), null === (tN = ON.pop) || void 0 === tN || tN.cancel(), ON.element.style.opacity = "1";
        const uN = ON.element.animate([{
          opacity: VN
        }, {
          opacity: 1
        }], 144);
        ON.fade = uN, ON.pop = ON.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * nN
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KN = ON;
        uN.onfinish = () => {
          if (KN.fade !== uN) return;
          const NN = KN.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          NN.startTime = uN.startTime, KN.fade = NN, NN.onfinish = () => {
            KN.fade === NN && (KN.element.remove(), rN(this.arcs, KN))
          }
        }
      }
      drawArcAngle(NN) {
        const nN = NN.direction - this.cameraHeading;
        (null === NN.drawnAngle || Math.abs(nN - NN.drawnAngle) > .005) && (NN.drawnAngle = nN, NN.element.style.rotate = `${nN}rad`)
      }
      flashEdge(NN, nN) {
        var eN, tN, ON;
        if (!this.root) return;
        let VN = this.flashes.find((nN => null === nN.angle || null === NN ? nN.angle === NN : FN(nN.angle, NN) < .5));
        if (!VN) {
          const nN = document.createElement("div");
          nN.className = "DamageFeedbackFlash";
          const eN = nN.appendChild(document.createElement("div"));
          eN.className = "DamageFeedbackFlashGlow", this.root.insertBefore(nN, this.arcLayer), VN = {
            element: nN,
            glow: eN,
            angle: NN,
            level: 0,
            animation: null
          }, this.flashes.push(VN)
        }
        const uN = null === (eN = VN.animation) || void 0 === eN || null === (tN = eN.effect) || void 0 === tN ? void 0 : tN.getComputedTiming().progress,
          KN = null === uN || void 0 === uN ? 0 : VN.level * (1 - uN);
        VN.level = Math.min(1, Math.max(nN, KN + .6 * nN)), VN.angle = NN;
        const {
          x: HN,
          y: fN,
          rx: dN,
          ry: LN
        } = function(NN, nN) {
          const eN = window.innerWidth,
            tN = window.innerHeight;
          if (null === NN) return {
            x: eN / 2,
            y: tN / 2,
            rx: 0,
            ry: 0
          };
          const ON = Math.sin(NN),
            VN = -Math.cos(NN),
            uN = eN / 2 / Math.max(1e-6, Math.abs(ON)),
            KN = tN / 2 / Math.max(1e-6, Math.abs(VN)),
            HN = Math.min(uN, KN),
            FN = Math.round(eN / 2 + ON * HN),
            fN = Math.round(tN / 2 + VN * HN),
            rN = tN / 100 * (.85 + .25 * nN),
            dN = uN <= KN,
            LN = Math.round((dN ? 30 : 74) * rN),
            BN = Math.round((dN ? 58 : 26) * rN);
          return {
            x: FN,
            y: fN,
            rx: LN,
            ry: BN
          }
        }(NN, VN.level), {
          style: BN
        } = VN.glow;
        VN.glow.classList.toggle("Everywhere", null === NN), BN.setProperty("--glowX", `${HN}px`), BN.setProperty("--glowY", `${fN}px`), BN.setProperty("--glowRx", `${dN}px`), BN.setProperty("--glowRy", `${LN}px`), VN.element.style.transformOrigin = `${HN}px ${fN}px`, null === (ON = VN.animation) || void 0 === ON || ON.cancel();
        const jN = VN.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: VN.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * VN.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * VN.level
        });
        VN.animation = jN;
        const TN = VN;
        jN.onfinish = () => {
          TN.animation === jN && (TN.element.remove(), rN(this.flashes, TN))
        }
      }
      clearHits() {
        for (const tN of this.arcs) {
          var NN, nN;
          null === (NN = tN.fade) || void 0 === NN || NN.cancel(), tN.fade = null, null === (nN = tN.pop) || void 0 === nN || nN.cancel(), tN.element.remove()
        }
        this.arcs.length = 0;
        for (const tN of this.flashes) {
          var eN;
          null === (eN = tN.animation) || void 0 === eN || eN.cancel(), tN.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function FN(NN, nN) {
      return Math.abs(Math.atan2(Math.sin(NN - nN), Math.cos(NN - nN)))
    }

    function fN(NN) {
      return Math.max(0, Math.min(1, NN))
    }

    function rN(NN, nN) {
      const eN = NN.indexOf(nN); - 1 !== eN && NN.splice(eN, 1)
    }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  8899: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    const tN = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function ON(NN) {
      return null === tN ? Array.from(NN) : Array.from(tN.segment(NN), (NN => {
        let {
          segment: nN
        } = NN;
        return nN
      }))
    }
  },
  42727: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    const tN = new WeakMap;

    function ON(NN) {
      let nN = tN.get(NN);
      return nN || (nN = {
        hidden: NN.hidden,
        x: NaN,
        y: NaN
      }, tN.set(NN, nN)), nN
    }

    function VN(NN, nN) {
      const eN = ON(NN);
      eN.hidden !== nN && (eN.hidden = nN, NN.hidden = nN)
    }

    function uN(NN, nN, eN) {
      const tN = ON(NN);
      tN.x === nN && tN.y === eN || (tN.x = nN, tN.y = eN, NN.style.translate = `${nN}vw ${eN}vh`)
    }
  },
  41224: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = {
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
for (const NN in modules) Object.freeze(modules[NN]);