export const id = 19;
export const ids = [19, 33];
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
  39047: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    const HF = [{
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

    function oF(FF, jF, pF) {
      const oF = Math.abs(FF - jF),
        vF = Date.now() - pF;
      for (const WF of HF)
        if (FF < WF.maxDist) return oF >= WF.hardUpdateDist || vF > WF.timeBetweenSoftChecks && oF >= WF.softUpdateDist;
      return !1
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
  40889: (FF, jF, pF) => {
    function HF(FF, jF, pF) {
      var HF;
      const {
        width: oF,
        height: vF
      } = pF, WF = null !== (HF = FF.text) && void 0 !== HF ? HF : FF, tF = (WF.x / 100 - .5) * oF, KF = (WF.y / 100 - .5) * vF, zF = oF / 2 - jF.x;
      if (null !== FF.text && Math.abs(tF) <= zF && KF >= jF.top - vF / 2 && KF <= vF / 2 - jF.bottom) return {
        x: WF.x,
        y: WF.y
      };
      const CF = Math.min(0 === tF ? 1 / 0 : zF / Math.abs(tF), KF > 0 ? (vF / 2 - jF.bottom) / KF : KF < 0 ? (jF.top - vF / 2) / KF : 1 / 0);
      return !Number.isFinite(CF) || CF < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + tF * CF / oF * 100,
        y: 50 + KF * CF / vF * 100
      }
    }
    pF.d(jF, {
      d: () => HF
    })
  },
  41695: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    const HF = 1e3;

    function oF(FF, jF) {
      const pF = performance.now() + FF;
      return 0 !== jF && Math.abs(pF - jF) < HF ? jF : pF
    }
  },
  41949: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF
    });
    var HF = pF(39047),
      oF = pF(1314),
      vF = pF(1389),
      WF = pF(40825),
      tF = pF(40889);
    class KF {
      constructor(FF, jF) {
        var pF;
        this.classes = FF, this.distanceKey = jF, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.xl = !1, this.RJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.RJ), null === (pF = window.visualViewport) || void 0 === pF || pF.addEventListener("resize", this.RJ)
      }
      bindMarker(FF) {
        const jF = this.refs.get(FF);
        if (jF) return jF;
        const pF = jF => {
          var HF;
          null === (HF = this.markers.get(FF)) || void 0 === HF || HF.stopObserving(), this.markers.delete(FF), jF && !this.xl ? (this.markers.set(FF, this.mount(jF)), this.refs.set(FF, pF)) : this.refs.delete(FF)
        };
        return this.refs.set(FF, pF), pF
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(FF) {
        this.render = FF
      }
      update(FF, jF, pF, HF, oF) {
        const vF = this.markers.get(FF);
        vF && (vF.target ??= [0, 0, 0], vF.target[0] = jF, vF.target[1] = pF, vF.target[2] = HF, this.place(vF), this.Wv(vF, oF && Math.hypot(jF - oF[0], pF - oF[1], HF - oF[2])))
      }
      dispose() {
        var FF;
        this.xl = !0, window.removeEventListener("resize", this.RJ), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", this.RJ);
        for (const jF of this.markers.values()) jF.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(FF) {
        const {
          render: jF,
          viewport: pF
        } = this;
        if (!jF || !FF.target) return;
        const HF = (50 - jF.screenBandPct.y) / 100 * pF.height,
          oF = {
            x: FF.halfSize.width + 8,
            top: FF.halfSize.height + 8,
            bottom: FF.halfSize.height + FF.labelsBelow + HF
          },
          vF = jF.projectWorldPosToViewport(FF.target),
          KF = null !== vF && void 0 !== vF ? vF : jF.projectWorldPosToScreenPos(FF.target),
          zF = (0, tF.d)({
            x: KF.x,
            y: KF.y,
            text: vF
          }, oF, pF);
        (0, WF.e)(FF.root, Math.round(100 * zF.x) / 100, Math.round(100 * zF.y) / 100)
      }
      Wv(FF, jF) {
        if (null === jF) return void(null !== FF.metres && (FF.metres = null, FF.distance.textContent = ""));
        const pF = Date.now();
        (null === FF.metres || (0, HF.d)(jF, FF.metres, FF.metresShownAt)) && (FF.metres = Math.round(jF), FF.metresShownAt = pF, FF.distance.textContent = (0, oF.v)(vF.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(FF.metres)
        }))
      }
      mount(FF) {
        const jF = {
            root: FF,
            distance: FF.querySelector(`.${this.classes.distance}`),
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
          pF = FF.querySelector(`.${this.classes.labels}`),
          HF = new ResizeObserver((() => {
            jF.halfSize = {
              width: Math.max(FF.offsetWidth, pF.offsetWidth) / 2,
              height: FF.offsetHeight / 2
            }, jF.labelsBelow = pF.offsetTop + pF.offsetHeight - FF.offsetHeight, this.place(jF)
          }));
        return HF.observe(FF, {
          box: "border-box"
        }), HF.observe(pF, {
          box: "border-box"
        }), jF.stopObserving = () => {
          HF.disconnect()
        }, jF
      }
    }
  },
  41934: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => Cj
    });
    const HF = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var oF = pF(51),
      vF = pF(3581),
      WF = pF(41939),
      tF = pF(39362),
      KF = pF(39029),
      zF = pF(2007),
      CF = pF(23);
    const qF = {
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
    const gF = 32;

    function iF(FF, jF, pF, HF) {
      return {
        tag: "line",
        attrs: {
          x1: FF,
          y1: jF,
          x2: pF,
          y2: HF,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function lF(FF) {
      return {
        tag: "circle",
        attrs: {
          cx: gF,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gF,
          r: FF,
          class: "Fill"
        }
      }
    }

    function sF(FF, jF) {
      return {
        tag: "path",
        attrs: {
          d: FF,
          "stroke-width": jF
        }
      }
    }

    function ZF(FF, jF, pF) {
      return {
        tag: "circle",
        attrs: {
          cx: gF,
          cy: gF,
          r: FF,
          "stroke-width": jF,
          class: pF
        }
      }
    }

    function yF(FF, jF, pF) {
      return {
        tag: "text",
        attrs: {
          x: FF,
          y: jF,
          class: "Fill Label"
        },
        text: pF
      }
    }
    const JF = {
      pistol: FF => [iF(gF, gF - FF - 5, gF, gF - FF), iF(gF - FF - 5, gF, gF - FF, gF), iF(gF + FF, gF, gF + FF + 5, gF), lF(1.4)],
      rifle: FF => [iF(gF, gF - FF - 8, gF, gF - FF), iF(gF, gF + FF, gF, gF + FF + 8), iF(gF - FF - 8, gF, gF - FF, gF), iF(gF + FF, gF, gF + FF + 8, gF), lF(1)],
      smg: FF => {
        const jF = Math.PI / 2,
          pF = [];
        for (let WF = 0; WF < 4; WF++) pF.push((oF = WF * jF + .35, vF = (WF + 1) * jF - .35, sF(`M${gF+(HF=6+FF)*Math.cos(oF)} ${gF+HF*Math.sin(oF)} A${HF} ${HF} 0 0 1 ${gF+HF*Math.cos(vF)} ${gF+HF*Math.sin(vF)}`, 2)));
        var HF, oF, vF;
        return [...pF, lF(1.4)]
      },
      shotgun: FF => [ZF(FF, 3, "Ring Outline"), ZF(FF, 1.5, "Ring")],
      marksman: FF => [sF(`M${26-FF/2} ${39+FF/2} L32 33 L${38+FF/2} ${39+FF/2}`, 2), iF(14 - FF, gF, 24 - FF, gF, 1.5), iF(40 + FF, gF, 50 + FF, gF, 1.5), iF(14 - FF, 30, 14 - FF, 34, 1.5), iF(50 + FF, 30, 50 + FF, 34, 1.5)],
      machineGun: FF => {
        const jF = 10 + FF,
          pF = [];
        for (const [HF, oF] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) pF.push(sF(`M${gF+HF*jF} ${gF+oF*(jF-5)} L${gF+HF*jF} ${gF+oF*jF} L${gF+HF*(jF-5)} ${gF+oF*jF}`, 2));
        return [...pF, iF(gF, 28, gF, 36, 1.5), iF(28, gF, 36, gF, 1.5)]
      },
      launcher: () => [iF(14, 30, 50, 30, 1.5), iF(gF, 24, gF, 52, 1.5), iF(28, 38, 36, 38, 1.5), iF(29, 44, 35, 44, 1.5), iF(30, 50, 34, 50, 1.5), yF(38, 40, "100"), yF(37, 46, "200"), lF(1.4, 30)],
      melee: () => [sF("M32 26 L38 32 L32 38 L26 32 Z", 1.5), lF(1.2)],
      throwable: () => [lF(1.6)]
    };

    function RF(FF) {
      let {
        tag: jF,
        attrs: pF,
        text: HF
      } = FF, oF = `<${jF}`;
      for (const [vF, WF] of Object.entries(pF)) oF += ` ${vF}="${WF}"`;
      return void 0 === HF ? `${oF}/>` : `${oF}>${HF}</${jF}>`
    }
    class DF {
      constructor(FF, jF) {
        this.api = FF, this.localPlayerId = jF, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = FF => {
          this.element = FF, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, FF && !this.enabled && (FF.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, zF.getRemInPx)()))
        }, this.tokens = [CF.l.subscribe("aimingOverlay", (FF => {
          this.sniperOverlay = "sniper" === FF
        })), CF.l.subscribe("mouseState", (FF => {
          let {
            isDown: jF
          } = FF;
          this.mouseDown = jF
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      gR(FF) {
        FF !== this.enabled && (this.enabled = FF, this.drawnVisible = null, FF || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(FF, jF) {
        var pF, HF;
        if (!this.enabled) return;
        const {
          api: oF
        } = this, vF = oF.isAlive(this.localPlayerId) && null !== (pF = null === (HF = oF.cHF(this.localPlayerId)) || void 0 === HF ? void 0 : HF.name) && void 0 !== pF ? pF : null, WF = (tF = vF) && qF[tF] || null;
        var tF;
        if (this.setOwnsCrosshair(null !== WF), !this.element) return;
        const KF = oF.getHeldGunInaccuracy(),
          zF = null !== KF,
          CF = null !== WF && !this.sniperOverlay && oF.isCrosshairShown();
        if (CF !== this.drawnVisible && (this.drawnVisible = CF, this.element.style.display = CF ? "block" : "none"), !CF) return;
        const gF = zF ? function(FF) {
            return "launcher" === FF || "melee" === FF || "throwable" === FF ? "none" : "shotgun" === FF ? "cone" : "offset"
          }(WF) : "none",
          iF = null !== KF && void 0 !== KF ? KF : 0;
        "cone" === gF ? this.drawCone(WF, this.coneRadiusVh(iF, jF) * this.gapPerVh, FF) : (this.coneDrawn = !1, this.draw(WF, "none" === gF ? 2 : this.offsetGap(iF)));
        const lF = !zF && this.mouseDown;
        lF !== this.drawnPressed && (this.drawnPressed = lF, this.element.classList.toggle("Pressed", lF))
      }
      dispose() {
        for (const FF of this.tokens) CF.l.unsubscribe(FF);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(FF, jF) {
        var pF, HF;
        FF !== this.drawnFamily ? (this.drawnFamily = FF, this.drawnGap = jF, this.element.innerHTML = function(FF, jF) {
          return `<svg viewBox="0 0 64 64">${JF[FF](jF).map(RF).join("")}</svg>`
        }(FF, jF), this.shapes = Array.from(null !== (pF = null === (HF = this.element.firstElementChild) || void 0 === HF ? void 0 : HF.children) && void 0 !== pF ? pF : [])) : jF !== this.drawnGap && (this.drawnGap = jF, function(FF, jF, pF) {
          const HF = JF[jF](pF);
          for (let oF = 0; oF < HF.length; oF++)
            for (const [jF, pF] of Object.entries(HF[oF].attrs)) {
              const HF = String(pF);
              FF[oF].getAttribute(jF) !== HF && FF[oF].setAttribute(jF, HF)
            }
        }(this.shapes, FF, jF))
      }
      drawCone(FF, jF, pF) {
        FF === this.drawnFamily && this.coneDrawn ? this.shownRadius += (jF - this.shownRadius) * (1 - Math.exp(-pF / 80)) : this.shownRadius = jF, this.coneDrawn = !0, this.draw(FF, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(FF, jF) {
        if (!(jF > 0)) return 1;
        const pF = FF * tF.g / 2;
        return Math.max(50 * Math.tan(pF) / jF, 1)
      }
      offsetGap(FF) {
        const jF = 2 + ((0, KF.h)(FF) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * jF) / 2)
      }
      setOwnsCrosshair(FF) {
        FF !== this.ownsCrosshair && (this.ownsCrosshair = FF, document.body.classList.toggle("FrontlineCustomCrosshair", FF))
      }
    }
    var hF = pF(1233),
      bF = pF.n(hF),
      OF = pF(38984),
      YF = pF(36217),
      XF = pF(2355),
      QF = pF(1314),
      mF = pF(1659),
      IF = pF(39019),
      MF = pF(41943),
      TF = pF(41695);
    const LF = "frontlineHudChanged",
      xF = "frontlineScoreboardChanged";
    class fF {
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
      Qq(FF) {
        this.wire = FF, CF.l.Hq(LF, FF, !0)
      }
      receiveScoreboard(FF) {
        const jF = "scoreboard" === FF[0] ? (0, TF.c)(FF[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: FF,
          endsAt: jF
        }, CF.l.Hq(xF, this.scoreboard, !0)
      }
    }
    var aF = pF(1429);
    const VF = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function EF(FF) {
      let {
        className: jF,
        point: pF
      } = FF;
      const [HF, oF, vF, WF, tF, KF] = pF;
      return (0, aF.jsxs)("div", {
        className: bF()(jF, `Owner-${oF||"None"}`, `Leader-${WF||"None"}`, {
          Contested: tF,
          Here: KF
        }),
        children: [(0, aF.jsx)("span", {
          className: "FrontlinePointLetter",
          children: HF
        }), (0, aF.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${vF}%`
          }
        })]
      })
    }
    const dF = (0, oF.memo)((function(FF) {
        let {
          points: jF,
          markers: pF
        } = FF;
        const {
          t: HF
        } = (0, QF.C)();
        return jF ? (0, aF.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: jF.map((FF => {
            const [jF, , , , , , , oF] = FF;
            return (0, aF.jsxs)("div", {
              ref: pF.points.bindMarker(jF),
              className: "FrontlinePointMarker",
              children: [(0, aF.jsx)(EF, {
                className: "FrontlinePointMarkerTile",
                point: FF
              }), (0, aF.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [oF && (0, aF.jsx)("span", {
                  className: bF()("FrontlinePointMarkerHomeTurf", `Team-${oF}`),
                  children: HF("frontlineHud:homeTurf", {
                    team: HF(VF[oF])
                  })
                }), (0, aF.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, jF)
          }))
        }) : null
      })),
      nF = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      BF = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function AF(FF) {
      let {
        hud: jF,
        crosshair: pF,
        damage: HF,
        markers: oF
      } = FF;
      const vF = (0, mF.j)(LF, jF.getWire()),
        WF = (0, mF.j)(xF, jF.getScoreboard());
      return (0, aF.jsxs)(aF.Fragment, {
        children: [(0, aF.jsx)(MF.d, {
          controller: HF
        }), (0, aF.jsx)(dF, {
          points: "scoreboard" === WF.wire[0] ? WF.wire[6] : null,
          markers: oF
        }), (0, aF.jsx)(eF, {
          view: WF
        }), (0, aF.jsx)("div", {
          className: "FrontlineReticle",
          ref: pF.bindElement
        }), (0, aF.jsx)(OF.h, {
          children: (0, aF.jsx)(UF, {
            wire: vF
          })
        })]
      })
    }
    const UF = (0, oF.memo)((function(FF) {
        let {
          wire: jF
        } = FF;
        const {
          t: pF
        } = (0, QF.C)();
        if ("capture" === jF[0]) {
          const [, FF, HF, oF, vF, WF, tF] = jF, KF = Math.round(oF / 100 * 24);
          return (0, aF.jsxs)("div", {
            className: bF()("FrontlinePlate", `Status-${HF}`, `Leader-${vF||"None"}`),
            children: [(0, aF.jsx)(cF, {}), (0, aF.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, aF.jsx)("span", {
                className: "FrontlineObjective",
                children: FF
              }), (0, aF.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, aF.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: pF("frontlineHud:objective", {
                    point: FF,
                    friendly: WF,
                    enemy: tF
                  })
                }), (0, aF.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: pF(nF[HF])
                })]
              }), (0, aF.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(oF).padStart(3, "0"), (0, aF.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, aF.jsx)(SF, {
              segments: 24,
              lit: KF
            })]
          })
        }
        if ("alert" === jF[0]) {
          const [, FF, HF, oF] = jF;
          return (0, aF.jsxs)("div", {
            className: bF()("FrontlinePlate", "FrontlineAlert", `Tone-${oF}`),
            children: [(0, aF.jsx)(cF, {}), (0, aF.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: pF(BF[FF])
            }), (0, aF.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: HF
            })]
          })
        }
        return null
      })),
      eF = (0, oF.memo)((function(FF) {
        let {
          view: jF
        } = FF;
        const {
          t: pF
        } = (0, QF.C)(), HF = (0, oF.useRef)(null), vF = function(FF, jF) {
          const [pF, HF] = (0, oF.useState)(!1);
          return (0, oF.useLayoutEffect)((() => {
            const jF = FF.current;
            if (!jF) return;
            const pF = document.querySelector(`.${YF.f}`),
              oF = document.querySelector(`.${YF.i}`),
              vF = () => {
                var FF;
                const vF = jF.querySelector(".FrontlineTeamTrack"),
                  WF = (0, zF.getRemInPx)(),
                  tF = jF.getBoundingClientRect().width - 2 * (null !== (FF = null === vF || void 0 === vF ? void 0 : vF.getBoundingClientRect().width) && void 0 !== FF ? FF : 0),
                  KF = window.innerWidth / 2,
                  CF = pF ? pF.getBoundingClientRect().right : 0,
                  qF = oF ? oF.getBoundingClientRect().left : window.innerWidth,
                  gF = Math.min(KF - CF, qF - KF) - YF.d - tF / 2,
                  iF = gF < 6 * WF,
                  lF = iF ? (window.innerWidth - tF) / 2 - YF.d : gF;
                jF.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(lF,14*WF)))}px`), HF(iF)
              };
            vF();
            const WF = new ResizeObserver(vF);
            for (const FF of [jF, pF, oF]) FF && WF.observe(FF);
            return window.addEventListener("resize", vF), () => {
              WF.disconnect(), window.removeEventListener("resize", vF)
            }
          }), [FF, jF]), pF
        }(HF, "scoreboard" === jF.wire[0]), [WF, tF] = (0, oF.useState)(null);
        if ((0, XF.g)(WF, {
            placement: vF
          }), "scoreboard" !== jF.wire[0]) return null;
        const [, KF, CF, qF, gF, , iF] = jF.wire, lF = "Red" === KF ? "Blue" : "Red";
        return (0, aF.jsxs)("div", {
          ref: tF,
          className: bF()("FrontlineScoreboardContainer", {
            Below: vF
          }),
          children: [(0, aF.jsxs)("div", {
            ref: HF,
            className: "FrontlineScoreboard",
            children: [(0, aF.jsx)(cF, {}), (0, aF.jsx)(GF, {
              team: KF,
              tickets: CF,
              goal: gF,
              side: "Friendly"
            }), (0, aF.jsx)("div", {
              className: "FrontlinePoints",
              children: iF.map((FF => (0, aF.jsx)(EF, {
                className: "FrontlinePoint",
                point: FF
              }, FF[0])))
            }), (0, aF.jsx)(GF, {
              team: lF,
              tickets: qF,
              goal: gF,
              side: "Enemy"
            })]
          }), (0, aF.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, aF.jsx)(wF, {
              endsAt: jF.endsAt
            }), (0, aF.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: pF("frontlineHud:ticketGoal", {
                goal: gF
              })
            })]
          })]
        })
      }));

    function GF(FF) {
      let {
        team: jF,
        tickets: pF,
        goal: HF,
        side: oF
      } = FF;
      const {
        t: vF
      } = (0, QF.C)(), WF = String(pF).padStart(3, "0"), tF = WF.search(/[1-9]/), KF = -1 === tF ? WF : WF.slice(0, tF), zF = Math.min(20, Math.floor(pF / HF * 20));
      return (0, aF.jsxs)("div", {
        className: bF()("FrontlineTeamScore", oF, `Team-${jF}`),
        children: [(0, aF.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, aF.jsx)("span", {
            className: "Lead",
            children: KF
          }), -1 !== tF && WF.slice(tF)]
        }), (0, aF.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, aF.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: vF(VF[jF])
          }), (0, aF.jsx)(SF, {
            segments: 20,
            lit: zF
          })]
        })]
      })
    }

    function SF(FF) {
      let {
        segments: jF,
        lit: pF
      } = FF;
      return (0, aF.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: jF
        }, ((FF, jF) => (0, aF.jsx)("i", {
          className: bF()({
            Lit: jF < pF
          })
        }, jF)))
      })
    }

    function wF(FF) {
      let {
        endsAt: jF
      } = FF;
      const pF = (0, IF.h)(jF);
      return (0, aF.jsx)("div", {
        className: bF()("FrontlineClock", {
          Urgent: pF <= 60
        }),
        children: (0, IF.c)(pF)
      })
    }

    function cF() {
      return (0, aF.jsxs)(aF.Fragment, {
        children: [(0, aF.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, aF.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var uF = pF(41949);
    class rF {
      constructor(FF) {
        this.hud = FF, this.points = new uF.e({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(FF, jF) {
        this.points.setRender(FF);
        const pF = this.hud.getScoreboard().wire;
        if ("scoreboard" === pF[0] && this.points.hasMarkers())
          for (const [HF, , , , , , oF] of pF[6]) oF && this.points.update(HF, oF[0], oF[1] + 2.5, oF[2], jF)
      }
    }
    var kF = pF(7730),
      PF = pF(3873);
    const NF = "frontlineRoundEndChanged";
    class Fj {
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
      Qq(FF) {
        const jF = "roundEnd" === FF[0] ? performance.now() + FF[5] : 0;
        this.view = {
          wire: FF,
          key: this.view.key + 1,
          endsAt: jF
        }, CF.l.Hq(NF, this.view, !0)
      }
    }
    var jj = pF(3290);
    const pj = (0, oF.lazy)((() => (0, PF.c)(Promise.all([pF.e(280), pF.e(241)]).then((() => pF(55162))), (FF => FF.FrontlineMvpLineup)))),
      Hj = [4800, 4e3, 3200],
      oj = [1, 0, 2],
      vj = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Wj = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function tj(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, mF.j)(NF, jF.getView()),
        HF = (0, IF.e)(pF.endsAt);
      return "roundEnd" !== pF.wire[0] || 1e3 * HF < -2e3 ? null : (0, aF.jsx)(Kj, {
        wire: pF.wire,
        secondsLeft: Math.max(0, Math.ceil(HF))
      }, pF.key)
    }
    const Kj = (0, oF.memo)((function(FF) {
      let {
        wire: jF,
        secondsLeft: pF
      } = FF;
      const {
        t: vF
      } = (0, QF.C)();
      (0, oF.useEffect)((() => (0, jj.f)()), []);
      const [, WF, tF, KF, zF, , CF, qF] = jF, gF = (0, oF.useMemo)((() => oj.filter((FF => FF < qF.length))), [qF]), iF = (0, oF.useMemo)((() => gF.map((FF => {
        const [, , , , , jF, pF] = qF[FF];
        return {
          cosmetics: HF.map(((FF, pF) => [FF, jF[pF]])),
          size: 0 === FF ? 1.15 : .85,
          heldGun: {
            name: pF,
            aimed: 0 === FF
          },
          showAfterMs: Hj[FF]
        }
      }))), [qF, gF]);
      return (0, aF.jsxs)("div", {
        className: bF()("FrontlineRoundEnd", `Result-${WF}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, aF.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, aF.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, aF.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, aF.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, aF.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (lF = vF(vj[WF]), /\p{Script=Arabic}/u.test(lF) ? [lF] : (0, kF.e)(lF)).map(((FF, jF) => (0, aF.jsx)("span", {
              style: {
                "--letter": jF
              },
              children: FF
            }, jF)))]
          }), (0, aF.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [tF && "victory" === WF && (0, aF.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: vF("frontlineRoundEnd:comeback")
            }), (0, aF.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, aF.jsx)("b", {
                className: "Friendly",
                children: KF
              }), " \u2013 ", (0, aF.jsx)("b", {
                className: "Enemy",
                children: zF
              })]
            })]
          })]
        }), gF.length > 0 && (0, aF.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": gF.length
          },
          children: [(0, aF.jsx)(oF.Suspense, {
            fallback: null,
            children: (0, aF.jsx)(pj, {
              className: "FrontlineRoundEndLineup",
              players: iF
            })
          }), gF.map((FF => (0, aF.jsx)(zj, {
            mvp: qF[FF],
            place: FF
          }, FF)))]
        }), (0, aF.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: vF("frontlineRoundEnd:nextFront", {
            map: CF,
            seconds: String(pF)
          })
        })]
      });
      var lF
    }));

    function zj(FF) {
      let {
        mvp: jF,
        place: pF
      } = FF;
      const {
        t: HF
      } = (0, QF.C)(), [oF, vF, WF, tF, KF] = jF, [zF, CF] = HF(function(FF, jF) {
        return 1 === jF && "damage" !== FF ? `frontlineRoundEnd:${FF}One` : `frontlineRoundEnd:${FF}`
      }(WF, tF), {
        name: "\0",
        count: tF.toLocaleString()
      }).split("\0");
      return (0, aF.jsxs)("div", {
        className: bF()("FrontlineMvpCard", `Place-${pF+1}`, `Team-${vF}`),
        style: {
          "--revealMs": `${Hj[pF]}ms`
        },
        children: [(0, aF.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, aF.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, aF.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: HF(Wj[pF])
        }), (0, aF.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [zF, (0, aF.jsx)("span", {
            className: "FrontlineMvpName",
            children: oF
          }), CF]
        }), (0, aF.jsx)("div", {
          className: "FrontlineMvpKit",
          children: KF
        })]
      })
    }
    const Cj = function(FF, jF, pF, HF) {
      let {
        localPlayerId: tF
      } = HF;
      const KF = new fF,
        zF = new Fj;
      let CF = null,
        qF = null,
        gF = null,
        iF = null,
        lF = null,
        sF = [!1, !1];
      const ZF = () => {
        var FF, jF;
        const [pF, HF] = sF;
        null === (FF = qF) || void 0 === FF || FF.gR(!pF), null === (jF = gF) || void 0 === jF || jF.gR(!HF)
      };
      return {
        onCreate: FF => {
          CF = FF, qF = new DF(FF, tF), gF = new WF.e(FF, tF), iF = new rF(KF), ZF(), lF = (0, vF.P)((0, oF.createElement)(oF.Fragment, null, (0, oF.createElement)(AF, {
            hud: KF,
            crosshair: qF,
            damage: gF,
            markers: iF
          }), (0, oF.createElement)(tj, {
            controller: zF
          })))
        },
        onClose: () => {
          var FF, jF, pF, HF;
          null === (FF = lF) || void 0 === FF || FF(), null === (jF = qF) || void 0 === jF || jF.dispose(), qF = null, null === (pF = gF) || void 0 === pF || pF.dispose(), gF = null, null === (HF = iF) || void 0 === HF || HF.points.dispose(), iF = null, CF = null
        },
        onAfterRender: (FF, jF) => {
          var pF, HF, oF, vF, WF;
          null === (pF = qF) || void 0 === pF || pF.frame(FF, jF.tanHalfFovY), null === (HF = gF) || void 0 === HF || HF.frame(jF.cameraHeading), null === (oF = iF) || void 0 === oF || oF.frame(jF, null !== (vF = null === (WF = CF) || void 0 === WF ? void 0 : WF.getPositionView(tF)) && void 0 !== vF ? vF : null)
        },
        onReceivedMessageFromServer: (FF, jF) => {
          "frontlineHud" === FF ? KF.Qq(jF) : "frontlineScoreboard" === FF ? KF.receiveScoreboard(jF) : "frontlineRoundEnd" === FF ? zF.Qq(jF) : "frontlinePrefs" === FF && (sF = jF, ZF())
        }
      }
    }
  },
  41943: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF
    });
    var HF = pF(51),
      oF = pF(1429);
    const vF = (0, HF.memo)((function(FF) {
      let {
        controller: jF
      } = FF;
      return (0, oF.jsxs)("div", {
        className: "DamageFeedback",
        ref: jF.bindElement,
        children: [(0, oF.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, oF.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, oF.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41939: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF
    });
    var HF = pF(23);
    const oF = "DamageFeedbackArcsShown",
      vF = .45,
      WF = .2;
    class tF {
      constructor(FF, jF) {
        let {
          arcs: pF = !0,
          edgeGlow: oF = !0,
          lowHealthShade: vF = !0,
          enabled: WF = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = FF, this.localPlayerId = jF, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.fo = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = FF => {
          var jF, pF;
          this.clearHits(), this.root = FF, this.lowLayer = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== jF ? jF : null, this.arcLayer = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackArcs")) && void 0 !== pF ? pF : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: pF,
          edgeGlow: oF,
          lowHealthShade: vF
        }, this.enabled = WF, this.token = HF.l.subscribe("damagedByOtherPlayer", (FF => {
          let {
            direction: jF,
            Mo: pF
          } = FF;
          this.onHurt(jF, pF)
        })), this.syncHealth(), this.showCustomDamage()
      }
      gR(FF) {
        FF !== this.enabled && (this.enabled = FF, this.showCustomDamage(), FF || this.clearHits(), this.showRoot())
      }
      frame(FF) {
        this.syncHealth(), this.cameraHeading = FF;
        for (const jF of this.arcs) this.drawArcAngle(jF)
      }
      dispose() {
        HF.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(oF)
      }
      showCustomDamage() {
        document.body.classList.toggle(oF, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const FF = this.api.getClientOption(this.localPlayerId, "_health"),
          jF = this.api.getClientOption(this.localPlayerId, "_shield"),
          pF = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(FF, this.readHealth) && Object.is(jF, this.readShield) && Object.is(pF, this.readMaxHealth)) return;
        if (this.readHealth = FF, this.readShield = jF, this.readMaxHealth = pF, null === FF || void 0 === FF || !pF) return this.lastHealthPool = null, this.maxHealth = null, this.fo = 1, this.dead = !1, void this.drawLow();
        const HF = FF + (null !== jF && void 0 !== jF ? jF : 0);
        if (null !== this.lastHealthPool && HF < this.lastHealthPool) {
          const FF = performance.now(),
            jF = (this.lastHealthPool - HF) / pF;
          this.lastDrop = FF - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + jF,
            at: this.lastDrop.at
          } : {
            frac: jF,
            at: FF
          }
        }
        this.dead = FF <= 0, this.dead && this.clearHits(), this.lastHealthPool = HF, this.maxHealth = pF, this.fo = FF > 0 ? FF / pF : 1, this.drawLow()
      }
      onHurt(FF, jF) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const pF = Math.min(1, this.takeDamageFrac(jF) / .3);
        null !== FF && this.parts.arcs && this.showArc(FF, pF), this.parts.edgeGlow && this.flashEdge(null === FF ? null : FF - this.cameraHeading, .4 + .6 * pF)
      }
      takeDamageFrac(FF) {
        if (void 0 !== FF && this.maxHealth) return FF / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: jF
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, jF
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const FF = zF((vF - this.fo) / .25),
          jF = zF((WF - this.fo) / .15000000000000002),
          pF = this.fo < vF;
        this.lowLayer.classList.toggle("Active", pF), this.lowLayer.classList.toggle("Critical", this.fo < WF), this.lowLayer.style.opacity = String(pF ? .55 + .3 * FF + .15 * jF : 0)
      }
      showArc(FF, jF) {
        var pF, HF;
        if (!this.arcLayer) return;
        let oF = this.arcs.find((jF => KF(jF.direction, FF) < .6));
        if (!oF) {
          const jF = document.createElement("div");
          jF.className = "DamageFeedbackArc", jF.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(jF), oF = {
            element: jF,
            direction: FF,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(oF)
        }
        oF.direction = FF, this.drawArcAngle(oF);
        const vF = oF.fade ? Number(getComputedStyle(oF.element).opacity) : 0;
        null === (pF = oF.fade) || void 0 === pF || pF.cancel(), null === (HF = oF.pop) || void 0 === HF || HF.cancel(), oF.element.style.opacity = "1";
        const WF = oF.element.animate([{
          opacity: vF
        }, {
          opacity: 1
        }], 144);
        oF.fade = WF, oF.pop = oF.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * jF
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const tF = oF;
        WF.onfinish = () => {
          if (tF.fade !== WF) return;
          const FF = tF.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          FF.startTime = WF.startTime, tF.fade = FF, FF.onfinish = () => {
            tF.fade === FF && (tF.element.remove(), CF(this.arcs, tF))
          }
        }
      }
      drawArcAngle(FF) {
        const jF = FF.direction - this.cameraHeading;
        (null === FF.drawnAngle || Math.abs(jF - FF.drawnAngle) > .005) && (FF.drawnAngle = jF, FF.element.style.rotate = `${jF}rad`)
      }
      flashEdge(FF, jF) {
        var pF, HF, oF;
        if (!this.root) return;
        let vF = this.flashes.find((jF => null === jF.angle || null === FF ? jF.angle === FF : KF(jF.angle, FF) < .5));
        if (!vF) {
          const jF = document.createElement("div");
          jF.className = "DamageFeedbackFlash";
          const pF = jF.appendChild(document.createElement("div"));
          pF.className = "DamageFeedbackFlashGlow", this.root.insertBefore(jF, this.arcLayer), vF = {
            element: jF,
            glow: pF,
            angle: FF,
            level: 0,
            animation: null
          }, this.flashes.push(vF)
        }
        const WF = null === (pF = vF.animation) || void 0 === pF || null === (HF = pF.effect) || void 0 === HF ? void 0 : HF.getComputedTiming().progress,
          tF = null === WF || void 0 === WF ? 0 : vF.level * (1 - WF);
        vF.level = Math.min(1, Math.max(jF, tF + .6 * jF)), vF.angle = FF;
        const {
          x: zF,
          y: qF,
          rx: gF,
          ry: iF
        } = function(FF, jF) {
          const pF = window.innerWidth,
            HF = window.innerHeight;
          if (null === FF) return {
            x: pF / 2,
            y: HF / 2,
            rx: 0,
            ry: 0
          };
          const oF = Math.sin(FF),
            vF = -Math.cos(FF),
            WF = pF / 2 / Math.max(1e-6, Math.abs(oF)),
            tF = HF / 2 / Math.max(1e-6, Math.abs(vF)),
            KF = Math.min(WF, tF),
            zF = Math.round(pF / 2 + oF * KF),
            CF = Math.round(HF / 2 + vF * KF),
            qF = HF / 100 * (.85 + .25 * jF),
            gF = WF <= tF,
            iF = Math.round((gF ? 30 : 74) * qF),
            lF = Math.round((gF ? 58 : 26) * qF);
          return {
            x: zF,
            y: CF,
            rx: iF,
            ry: lF
          }
        }(FF, vF.level), {
          style: lF
        } = vF.glow;
        vF.glow.classList.toggle("Everywhere", null === FF), lF.setProperty("--glowX", `${zF}px`), lF.setProperty("--glowY", `${qF}px`), lF.setProperty("--glowRx", `${gF}px`), lF.setProperty("--glowRy", `${iF}px`), vF.element.style.transformOrigin = `${zF}px ${qF}px`, null === (oF = vF.animation) || void 0 === oF || oF.cancel();
        const sF = vF.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: vF.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * vF.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * vF.level
        });
        vF.animation = sF;
        const ZF = vF;
        sF.onfinish = () => {
          ZF.animation === sF && (ZF.element.remove(), CF(this.flashes, ZF))
        }
      }
      clearHits() {
        for (const HF of this.arcs) {
          var FF, jF;
          null === (FF = HF.fade) || void 0 === FF || FF.cancel(), HF.fade = null, null === (jF = HF.pop) || void 0 === jF || jF.cancel(), HF.element.remove()
        }
        this.arcs.length = 0;
        for (const HF of this.flashes) {
          var pF;
          null === (pF = HF.animation) || void 0 === pF || pF.cancel(), HF.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function KF(FF, jF) {
      return Math.abs(Math.atan2(Math.sin(FF - jF), Math.cos(FF - jF)))
    }

    function zF(FF) {
      return Math.max(0, Math.min(1, FF))
    }

    function CF(FF, jF) {
      const pF = FF.indexOf(jF); - 1 !== pF && FF.splice(pF, 1)
    }
  },
  7730: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    const HF = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function oF(FF) {
      return null === HF ? Array.from(FF) : Array.from(HF.segment(FF), (FF => {
        let {
          segment: jF
        } = FF;
        return jF
      }))
    }
  },
  40825: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    const HF = new WeakMap;

    function oF(FF) {
      let jF = HF.get(FF);
      return jF || (jF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, HF.set(FF, jF)), jF
    }

    function vF(FF, jF) {
      const pF = oF(FF);
      pF.hidden !== jF && (pF.hidden = jF, FF.hidden = jF)
    }

    function WF(FF, jF, pF) {
      const HF = oF(FF);
      HF.x === jF && HF.y === pF || (HF.x = jF, HF.y = pF, FF.style.translate = `${jF}vw ${pF}vh`)
    }
  },
  39390: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF
    });
    const HF = {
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
for (const FF in modules) Object.freeze(modules[FF]);