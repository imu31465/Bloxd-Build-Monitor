export const id = 19;
export const ids = [19, 33];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  36623: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => gV,
      h: () => jV,
      k: () => ZV,
      n: () => LV
    });
    var tV = PV(70),
      pV = PV(4906),
      fV = PV(3860),
      IV = PV(32);
    const SV = 8,
      gV = "InGameHeaderContainer",
      jV = "TopRightElements";

    function ZV(VV) {
      const [XV] = (0, pV.b)(), [PV, fV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const XV = document.querySelector(`.${gV}`),
          PV = document.querySelector(`.${jV}`),
          tV = () => {
            const tV = VV.getBoundingClientRect(),
              pV = XV ? XV.getBoundingClientRect().right : 0,
              IV = PV ? PV.getBoundingClientRect().left : window.innerWidth,
              gV = tV.left < pV + SV,
              jV = tV.right > IV - SV;
            fV(gV || jV)
          };
        tV();
        const pV = new ResizeObserver(tV);
        return pV.observe(VV), XV && pV.observe(XV), PV && pV.observe(PV), () => {
          pV.disconnect()
        }
      }), [VV, XV]), PV
    }
    const cV = `.InGameUi .${gV}`,
      bV = [cV, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kV = 1e3;

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [pV, gV] = (0, tV.useState)(null);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const tV = new ResizeObserver((() => {
          jV()
        }));
        tV.observe(VV), XV && XV !== VV && tV.observe(XV);
        let pV = [];

        function jV() {
          var fV, IV, jV;
          const ZV = VV.getBoundingClientRect(),
            kV = function() {
              const VV = bV.map((VV => document.querySelector(VV))).filter((VV => null !== VV));
              for (const XV of VV) pV.includes(XV) || tV.observe(XV);
              for (const XV of pV) VV.includes(XV) || tV.unobserve(XV);
              return pV = VV, VV
            }(),
            LV = kV.filter((VV => {
              const XV = VV.getBoundingClientRect();
              return XV.width > 0 && XV.height > 0 && ZV.left < XV.right + SV && ZV.right > XV.left - SV
            }));
          if (0 === LV.length && !PV) return void gV(null);
          const TV = kV.find((VV => VV.matches(cV))),
            wV = Math.max(null !== (fV = null === TV || void 0 === TV ? void 0 : TV.getBoundingClientRect().bottom) && void 0 !== fV ? fV : 0, ...LV.map((VV => VV.getBoundingClientRect().bottom))),
            nV = null !== (IV = null === XV || void 0 === XV || null === (jV = XV.offsetParent) || void 0 === jV ? void 0 : jV.getBoundingClientRect().top) && void 0 !== IV ? IV : 0;
          gV(Math.ceil(wV + SV / 2) - Math.round(nV))
        }
        const ZV = setInterval(jV, kV);
        jV(), window.addEventListener("resize", jV);
        const LV = (0, IV.n)(fV.g, jV);
        return () => {
          tV.disconnect(), clearInterval(ZV), window.removeEventListener("resize", jV), LV()
        }
      }), [VV, XV, PV]), pV
    }
  },
  39555: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      e: () => pV,
      g: () => fV
    });
    var tV = PV(70);

    function pV(VV) {
      return SV(VV, gV)
    }

    function fV(VV) {
      return SV(VV, jV)
    }

    function IV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function SV(VV, XV) {
      const [, PV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        if (0 === VV) return;
        const tV = window.setInterval((() => {
          const tV = XV(VV);
          PV((XV => (null === XV || void 0 === XV ? void 0 : XV.endsAt) === VV && XV.value === tV ? XV : {
            endsAt: VV,
            value: tV
          }))
        }), 250);
        return () => {
          window.clearInterval(tV)
        }
      }), [VV, XV]), XV(VV)
    }

    function gV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function jV(VV) {
      return Math.max(0, Math.ceil(gV(VV)))
    }
  },
  39595: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    const tV = [{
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

    function pV(VV, XV, PV) {
      const pV = Math.abs(VV - XV),
        fV = Date.now() - PV;
      for (const IV of tV)
        if (VV < IV.maxDist) return pV >= IV.hardUpdateDist || fV > IV.timeBetweenSoftChecks && pV >= IV.softUpdateDist;
      return !1
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  41491: (VV, XV, PV) => {
    function tV(VV, XV, PV) {
      var tV;
      const {
        width: pV,
        height: fV
      } = PV, IV = null !== (tV = VV.text) && void 0 !== tV ? tV : VV, SV = (IV.x / 100 - .5) * pV, gV = (IV.y / 100 - .5) * fV, jV = pV / 2 - XV.x;
      if (null !== VV.text && Math.abs(SV) <= jV && gV >= XV.top - fV / 2 && gV <= fV / 2 - XV.bottom) return {
        x: IV.x,
        y: IV.y
      };
      const ZV = Math.min(0 === SV ? 1 / 0 : jV / Math.abs(SV), gV > 0 ? (fV / 2 - XV.bottom) / gV : gV < 0 ? (XV.top - fV / 2) / gV : 1 / 0);
      return !Number.isFinite(ZV) || ZV < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + SV * ZV / pV * 100,
        y: 50 + gV * ZV / fV * 100
      }
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  42261: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV
    });
    const tV = 1e3;

    function pV(VV, XV) {
      const PV = performance.now() + VV;
      return 0 !== XV && Math.abs(PV - XV) < tV ? XV : PV
    }
  },
  42493: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => gV
    });
    var tV = PV(39595),
      pV = PV(1338),
      fV = PV(1406),
      IV = PV(41440),
      SV = PV(41491);
    class gV {
      constructor(VV, XV) {
        var PV;
        this.classes = VV, this.distanceKey = XV, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.KL = !1, this.AY = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.AY), null === (PV = window.visualViewport) || void 0 === PV || PV.addEventListener("resize", this.AY)
      }
      bindMarker(VV) {
        const XV = this.refs.get(VV);
        if (XV) return XV;
        const PV = XV => {
          var tV;
          null === (tV = this.markers.get(VV)) || void 0 === tV || tV.stopObserving(), this.markers.delete(VV), XV && !this.KL ? (this.markers.set(VV, this.mount(XV)), this.refs.set(VV, PV)) : this.refs.delete(VV)
        };
        return this.refs.set(VV, PV), PV
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(VV) {
        this.render = VV
      }
      update(VV, XV, PV, tV, pV) {
        const fV = this.markers.get(VV);
        fV && (fV.target ??= [0, 0, 0], fV.target[0] = XV, fV.target[1] = PV, fV.target[2] = tV, this.place(fV), this.Vf(fV, pV && Math.hypot(XV - pV[0], PV - pV[1], tV - pV[2])))
      }
      dispose() {
        var VV;
        this.KL = !0, window.removeEventListener("resize", this.AY), null === (VV = window.visualViewport) || void 0 === VV || VV.removeEventListener("resize", this.AY);
        for (const XV of this.markers.values()) XV.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(VV) {
        const {
          render: XV,
          viewport: PV
        } = this;
        if (!XV || !VV.target) return;
        const tV = (50 - XV.screenBandPct.y) / 100 * PV.height,
          pV = {
            x: VV.halfSize.width + 8,
            top: VV.halfSize.height + 8,
            bottom: VV.halfSize.height + VV.labelsBelow + tV
          },
          fV = XV.projectWorldPosToViewport(VV.target),
          gV = null !== fV && void 0 !== fV ? fV : XV.projectWorldPosToScreenPos(VV.target),
          jV = (0, SV.b)({
            x: gV.x,
            y: gV.y,
            text: fV
          }, pV, PV);
        (0, IV.e)(VV.root, Math.round(100 * jV.x) / 100, Math.round(100 * jV.y) / 100)
      }
      Vf(VV, XV) {
        if (null === XV) return void(null !== VV.metres && (VV.metres = null, VV.distance.textContent = ""));
        const PV = Date.now();
        (null === VV.metres || (0, tV.c)(XV, VV.metres, VV.metresShownAt)) && (VV.metres = Math.round(XV), VV.metresShownAt = PV, VV.distance.textContent = (0, pV.B)(fV.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(VV.metres)
        }))
      }
      mount(VV) {
        const XV = {
            root: VV,
            distance: VV.querySelector(`.${this.classes.distance}`),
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
          PV = VV.querySelector(`.${this.classes.labels}`),
          tV = new ResizeObserver((() => {
            XV.halfSize = {
              width: Math.max(VV.offsetWidth, PV.offsetWidth) / 2,
              height: VV.offsetHeight / 2
            }, XV.labelsBelow = PV.offsetTop + PV.offsetHeight - VV.offsetHeight, this.place(XV)
          }));
        return tV.observe(VV, {
          box: "border-box"
        }), tV.observe(PV, {
          box: "border-box"
        }), XV.stopObserving = () => {
          tV.disconnect()
        }, XV
      }
    }
  },
  42480: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => jX
    });
    const tV = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var pV = PV(70),
      fV = PV(3750),
      IV = PV(42487),
      SV = PV(39921),
      gV = PV(39564),
      jV = PV(2068),
      ZV = PV(32);
    const cV = {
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
    const bV = 32;

    function kV(VV, XV, PV, tV) {
      return {
        tag: "line",
        attrs: {
          x1: VV,
          y1: XV,
          x2: PV,
          y2: tV,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function LV(VV) {
      return {
        tag: "circle",
        attrs: {
          cx: bV,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bV,
          r: VV,
          class: "Fill"
        }
      }
    }

    function TV(VV, XV) {
      return {
        tag: "path",
        attrs: {
          d: VV,
          "stroke-width": XV
        }
      }
    }

    function wV(VV, XV, PV) {
      return {
        tag: "circle",
        attrs: {
          cx: bV,
          cy: bV,
          r: VV,
          "stroke-width": XV,
          class: PV
        }
      }
    }

    function nV(VV, XV, PV) {
      return {
        tag: "text",
        attrs: {
          x: VV,
          y: XV,
          class: "Fill Label"
        },
        text: PV
      }
    }
    const eV = {
      pistol: VV => [kV(bV, bV - VV - 5, bV, bV - VV), kV(bV - VV - 5, bV, bV - VV, bV), kV(bV + VV, bV, bV + VV + 5, bV), LV(1.4)],
      rifle: VV => [kV(bV, bV - VV - 8, bV, bV - VV), kV(bV, bV + VV, bV, bV + VV + 8), kV(bV - VV - 8, bV, bV - VV, bV), kV(bV + VV, bV, bV + VV + 8, bV), LV(1)],
      smg: VV => {
        const XV = Math.PI / 2,
          PV = [];
        for (let IV = 0; IV < 4; IV++) PV.push((pV = IV * XV + .35, fV = (IV + 1) * XV - .35, TV(`M${bV+(tV=6+VV)*Math.cos(pV)} ${bV+tV*Math.sin(pV)} A${tV} ${tV} 0 0 1 ${bV+tV*Math.cos(fV)} ${bV+tV*Math.sin(fV)}`, 2)));
        var tV, pV, fV;
        return [...PV, LV(1.4)]
      },
      shotgun: VV => [wV(VV, 3, "Ring Outline"), wV(VV, 1.5, "Ring")],
      marksman: VV => [TV(`M${26-VV/2} ${39+VV/2} L32 33 L${38+VV/2} ${39+VV/2}`, 2), kV(14 - VV, bV, 24 - VV, bV, 1.5), kV(40 + VV, bV, 50 + VV, bV, 1.5), kV(14 - VV, 30, 14 - VV, 34, 1.5), kV(50 + VV, 30, 50 + VV, 34, 1.5)],
      machineGun: VV => {
        const XV = 10 + VV,
          PV = [];
        for (const [tV, pV] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) PV.push(TV(`M${bV+tV*XV} ${bV+pV*(XV-5)} L${bV+tV*XV} ${bV+pV*XV} L${bV+tV*(XV-5)} ${bV+pV*XV}`, 2));
        return [...PV, kV(bV, 28, bV, 36, 1.5), kV(28, bV, 36, bV, 1.5)]
      },
      launcher: () => [kV(14, 30, 50, 30, 1.5), kV(bV, 24, bV, 52, 1.5), kV(28, 38, 36, 38, 1.5), kV(29, 44, 35, 44, 1.5), kV(30, 50, 34, 50, 1.5), nV(38, 40, "100"), nV(37, 46, "200"), LV(1.4, 30)],
      melee: () => [TV("M32 26 L38 32 L32 38 L26 32 Z", 1.5), LV(1.2)],
      throwable: () => [LV(1.6)]
    };

    function sV(VV) {
      let {
        tag: XV,
        attrs: PV,
        text: tV
      } = VV, pV = `<${XV}`;
      for (const [fV, IV] of Object.entries(PV)) pV += ` ${fV}="${IV}"`;
      return void 0 === tV ? `${pV}/>` : `${pV}>${tV}</${XV}>`
    }
    class YV {
      constructor(VV, XV) {
        this.api = VV, this.localPlayerId = XV, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = VV => {
          this.element = VV, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, VV && !this.enabled && (VV.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, jV.getRemInPx)()))
        }, this.tokens = [ZV.j.subscribe("aimingOverlay", (VV => {
          this.sniperOverlay = "sniper" === VV
        })), ZV.j.subscribe("mouseState", (VV => {
          let {
            isDown: XV
          } = VV;
          this.mouseDown = XV
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      bC(VV) {
        VV !== this.enabled && (this.enabled = VV, this.drawnVisible = null, VV || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(VV, XV) {
        var PV, tV;
        if (!this.enabled) return;
        const {
          api: pV
        } = this, fV = pV.isAlive(this.localPlayerId) && null !== (PV = null === (tV = pV.HtV(this.localPlayerId)) || void 0 === tV ? void 0 : tV.name) && void 0 !== PV ? PV : null, IV = (SV = fV) && cV[SV] || null;
        var SV;
        if (this.setOwnsCrosshair(null !== IV), !this.element) return;
        const gV = pV.getHeldGunInaccuracy(),
          jV = null !== gV,
          ZV = null !== IV && !this.sniperOverlay && pV.isCrosshairShown();
        if (ZV !== this.drawnVisible && (this.drawnVisible = ZV, this.element.style.display = ZV ? "block" : "none"), !ZV) return;
        const bV = jV ? function(VV) {
            return "launcher" === VV || "melee" === VV || "throwable" === VV ? "none" : "shotgun" === VV ? "cone" : "offset"
          }(IV) : "none",
          kV = null !== gV && void 0 !== gV ? gV : 0;
        "cone" === bV ? this.drawCone(IV, this.coneRadiusVh(kV, XV) * this.gapPerVh, VV) : (this.coneDrawn = !1, this.draw(IV, "none" === bV ? 2 : this.offsetGap(kV)));
        const LV = !jV && this.mouseDown;
        LV !== this.drawnPressed && (this.drawnPressed = LV, this.element.classList.toggle("Pressed", LV))
      }
      dispose() {
        for (const VV of this.tokens) ZV.j.unsubscribe(VV);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(VV, XV) {
        var PV, tV;
        VV !== this.drawnFamily ? (this.drawnFamily = VV, this.drawnGap = XV, this.element.innerHTML = function(VV, XV) {
          return `<svg viewBox="0 0 64 64">${eV[VV](XV).map(sV).join("")}</svg>`
        }(VV, XV), this.shapes = Array.from(null !== (PV = null === (tV = this.element.firstElementChild) || void 0 === tV ? void 0 : tV.children) && void 0 !== PV ? PV : [])) : XV !== this.drawnGap && (this.drawnGap = XV, function(VV, XV, PV) {
          const tV = eV[XV](PV);
          for (let pV = 0; pV < tV.length; pV++)
            for (const [XV, PV] of Object.entries(tV[pV].attrs)) {
              const tV = String(PV);
              VV[pV].getAttribute(XV) !== tV && VV[pV].setAttribute(XV, tV)
            }
        }(this.shapes, VV, XV))
      }
      drawCone(VV, XV, PV) {
        VV === this.drawnFamily && this.coneDrawn ? this.shownRadius += (XV - this.shownRadius) * (1 - Math.exp(-PV / 80)) : this.shownRadius = XV, this.coneDrawn = !0, this.draw(VV, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(VV, XV) {
        if (!(XV > 0)) return 1;
        const PV = VV * SV.j / 2;
        return Math.max(50 * Math.tan(PV) / XV, 1)
      }
      offsetGap(VV) {
        const XV = 2 + ((0, gV.d)(VV) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * XV) / 2)
      }
      setOwnsCrosshair(VV) {
        VV !== this.ownsCrosshair && (this.ownsCrosshair = VV, document.body.classList.toggle("FrontlineCustomCrosshair", VV))
      }
    }
    var UV = PV(1250),
      CV = PV.n(UV),
      lV = PV(39510),
      EV = PV(36623),
      OV = PV(1338),
      FV = PV(1728),
      KV = PV(39555),
      rV = PV(42490),
      WV = PV(42261);
    const dV = "frontlineHudChanged",
      aV = "frontlineScoreboardChanged";
    class iV {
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
      Oc(VV) {
        this.wire = VV, ZV.j.mZ(dV, VV, !0)
      }
      receiveScoreboard(VV) {
        const XV = "scoreboard" === VV[0] ? (0, WV.b)(VV[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: VV,
          endsAt: XV
        }, ZV.j.mZ(aV, this.scoreboard, !0)
      }
    }
    var zV = PV(1452);
    const uV = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function vV(VV) {
      let {
        className: XV,
        point: PV
      } = VV;
      const [tV, pV, fV, IV, SV, gV] = PV;
      return (0, zV.jsxs)("div", {
        className: CV()(XV, `Owner-${pV||"None"}`, `Leader-${IV||"None"}`, {
          Contested: SV,
          Here: gV
        }),
        children: [(0, zV.jsx)("span", {
          className: "FrontlinePointLetter",
          children: tV
        }), (0, zV.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${fV}%`
          }
        })]
      })
    }
    const DV = (0, pV.memo)((function(VV) {
        let {
          points: XV,
          markers: PV
        } = VV;
        const {
          t: tV
        } = (0, OV.F)();
        return XV ? (0, zV.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: XV.map((VV => {
            const [XV, , , , , , , pV] = VV;
            return (0, zV.jsxs)("div", {
              ref: PV.points.bindMarker(XV),
              className: "FrontlinePointMarker",
              children: [(0, zV.jsx)(vV, {
                className: "FrontlinePointMarkerTile",
                point: VV
              }), (0, zV.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [pV && (0, zV.jsx)("span", {
                  className: CV()("FrontlinePointMarkerHomeTurf", `Team-${pV}`),
                  children: tV("frontlineHud:homeTurf", {
                    team: tV(uV[pV])
                  })
                }), (0, zV.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, XV)
          }))
        }) : null
      })),
      BV = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      QV = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function oV(VV) {
      let {
        hud: XV,
        crosshair: PV,
        damage: tV,
        markers: pV
      } = VV;
      const fV = (0, FV.j)(dV, XV.getWire()),
        IV = (0, FV.j)(aV, XV.getScoreboard());
      return (0, zV.jsxs)(zV.Fragment, {
        children: [(0, zV.jsx)(rV.d, {
          controller: tV
        }), (0, zV.jsx)(DV, {
          points: "scoreboard" === IV.wire[0] ? IV.wire[6] : null,
          markers: pV
        }), (0, zV.jsx)(qV, {
          view: IV
        }), (0, zV.jsx)("div", {
          className: "FrontlineReticle",
          ref: PV.bindElement
        }), (0, zV.jsx)(lV.g, {
          children: (0, zV.jsx)(hV, {
            wire: fV
          })
        })]
      })
    }
    const hV = (0, pV.memo)((function(VV) {
        let {
          wire: XV
        } = VV;
        const {
          t: PV
        } = (0, OV.F)();
        if ("capture" === XV[0]) {
          const [, VV, tV, pV, fV, IV, SV] = XV, gV = Math.round(pV / 100 * 24);
          return (0, zV.jsxs)("div", {
            className: CV()("FrontlinePlate", `Status-${tV}`, `Leader-${fV||"None"}`),
            children: [(0, zV.jsx)(RV, {}), (0, zV.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, zV.jsx)("span", {
                className: "FrontlineObjective",
                children: VV
              }), (0, zV.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, zV.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: PV("frontlineHud:objective", {
                    point: VV,
                    friendly: IV,
                    enemy: SV
                  })
                }), (0, zV.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: PV(BV[tV])
                })]
              }), (0, zV.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(pV).padStart(3, "0"), (0, zV.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, zV.jsx)(JV, {
              segments: 24,
              lit: gV
            })]
          })
        }
        if ("alert" === XV[0]) {
          const [, VV, tV, pV] = XV;
          return (0, zV.jsxs)("div", {
            className: CV()("FrontlinePlate", "FrontlineAlert", `Tone-${pV}`),
            children: [(0, zV.jsx)(RV, {}), (0, zV.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: PV(QV[VV])
            }), (0, zV.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: tV
            })]
          })
        }
        return null
      })),
      qV = (0, pV.memo)((function(VV) {
        let {
          view: XV
        } = VV;
        const {
          t: PV
        } = (0, OV.F)(), tV = (0, pV.useRef)(null), fV = function(VV, XV) {
          const [PV, tV] = (0, pV.useState)(!1);
          return (0, pV.useLayoutEffect)((() => {
            const XV = VV.current;
            if (!XV) return;
            const PV = document.querySelector(`.${EV.f}`),
              pV = document.querySelector(`.${EV.h}`),
              fV = () => {
                var VV;
                const fV = XV.querySelector(".FrontlineTeamTrack"),
                  IV = (0, jV.getRemInPx)(),
                  SV = XV.getBoundingClientRect().width - 2 * (null !== (VV = null === fV || void 0 === fV ? void 0 : fV.getBoundingClientRect().width) && void 0 !== VV ? VV : 0),
                  gV = window.innerWidth / 2,
                  ZV = PV ? PV.getBoundingClientRect().right : 0,
                  cV = pV ? pV.getBoundingClientRect().left : window.innerWidth,
                  bV = Math.min(gV - ZV, cV - gV) - EV.b - SV / 2,
                  kV = bV < 6 * IV,
                  LV = kV ? (window.innerWidth - SV) / 2 - EV.b : bV;
                XV.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(LV,14*IV)))}px`), tV(kV)
              };
            fV();
            const IV = new ResizeObserver(fV);
            for (const VV of [XV, PV, pV]) VV && IV.observe(VV);
            return window.addEventListener("resize", fV), () => {
              IV.disconnect(), window.removeEventListener("resize", fV)
            }
          }), [VV, XV]), PV
        }(tV, "scoreboard" === XV.wire[0]);
        if ("scoreboard" !== XV.wire[0]) return null;
        const [, IV, SV, gV, ZV, , cV] = XV.wire, bV = "Red" === IV ? "Blue" : "Red";
        return (0, zV.jsxs)("div", {
          className: CV()("FrontlineScoreboardContainer", {
            Below: fV
          }),
          children: [(0, zV.jsxs)("div", {
            ref: tV,
            className: "FrontlineScoreboard",
            children: [(0, zV.jsx)(RV, {}), (0, zV.jsx)(GV, {
              team: IV,
              tickets: SV,
              goal: ZV,
              side: "Friendly"
            }), (0, zV.jsx)("div", {
              className: "FrontlinePoints",
              children: cV.map((VV => (0, zV.jsx)(vV, {
                className: "FrontlinePoint",
                point: VV
              }, VV[0])))
            }), (0, zV.jsx)(GV, {
              team: bV,
              tickets: gV,
              goal: ZV,
              side: "Enemy"
            })]
          }), (0, zV.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, zV.jsx)(NV, {
              endsAt: XV.endsAt
            }), (0, zV.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: PV("frontlineHud:ticketGoal", {
                goal: ZV
              })
            })]
          })]
        })
      }));

    function GV(VV) {
      let {
        team: XV,
        tickets: PV,
        goal: tV,
        side: pV
      } = VV;
      const {
        t: fV
      } = (0, OV.F)(), IV = String(PV).padStart(3, "0"), SV = IV.search(/[1-9]/), gV = -1 === SV ? IV : IV.slice(0, SV), jV = Math.min(20, Math.floor(PV / tV * 20));
      return (0, zV.jsxs)("div", {
        className: CV()("FrontlineTeamScore", pV, `Team-${XV}`),
        children: [(0, zV.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, zV.jsx)("span", {
            className: "Lead",
            children: gV
          }), -1 !== SV && IV.slice(SV)]
        }), (0, zV.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, zV.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: fV(uV[XV])
          }), (0, zV.jsx)(JV, {
            segments: 20,
            lit: jV
          })]
        })]
      })
    }

    function JV(VV) {
      let {
        segments: XV,
        lit: PV
      } = VV;
      return (0, zV.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: XV
        }, ((VV, XV) => (0, zV.jsx)("i", {
          className: CV()({
            Lit: XV < PV
          })
        }, XV)))
      })
    }

    function NV(VV) {
      let {
        endsAt: XV
      } = VV;
      const PV = (0, KV.g)(XV);
      return (0, zV.jsx)("div", {
        className: CV()("FrontlineClock", {
          Urgent: PV <= 60
        }),
        children: (0, KV.c)(PV)
      })
    }

    function RV() {
      return (0, zV.jsxs)(zV.Fragment, {
        children: [(0, zV.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, zV.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var MV = PV(42493);
    class AV {
      constructor(VV) {
        this.hud = VV, this.points = new MV.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(VV, XV) {
        this.points.setRender(VV);
        const PV = this.hud.getScoreboard().wire;
        if ("scoreboard" === PV[0] && this.points.hasMarkers())
          for (const [tV, , , , , , pV] of PV[6]) pV && this.points.update(tV, pV[0], pV[1] + 2.5, pV[2], XV)
      }
    }
    var yV = PV(7893),
      xV = PV(4067);
    const HV = "frontlineRoundEndChanged";
    class mV {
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
      Oc(VV) {
        const XV = "roundEnd" === VV[0] ? performance.now() + VV[5] : 0;
        this.view = {
          wire: VV,
          key: this.view.key + 1,
          endsAt: XV
        }, ZV.j.mZ(HV, this.view, !0)
      }
    }
    var VX = PV(3468);
    const XX = (0, pV.lazy)((() => (0, xV.c)(Promise.all([PV.e(281), PV.e(241)]).then((() => PV(55510))), (VV => VV.FrontlineMvpLineup)))),
      PX = [4800, 4e3, 3200],
      tX = [1, 0, 2],
      pX = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      fX = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function IX(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, FV.j)(HV, XV.getView()),
        tV = (0, KV.e)(PV.endsAt);
      return "roundEnd" !== PV.wire[0] || 1e3 * tV < -2e3 ? null : (0, zV.jsx)(SX, {
        wire: PV.wire,
        secondsLeft: Math.max(0, Math.ceil(tV))
      }, PV.key)
    }
    const SX = (0, pV.memo)((function(VV) {
      let {
        wire: XV,
        secondsLeft: PV
      } = VV;
      const {
        t: fV
      } = (0, OV.F)();
      (0, pV.useEffect)((() => (0, VX.h)()), []);
      const [, IV, SV, gV, jV, , ZV, cV] = XV, bV = (0, pV.useMemo)((() => tX.filter((VV => VV < cV.length))), [cV]), kV = (0, pV.useMemo)((() => bV.map((VV => {
        const [, , , , , XV, PV] = cV[VV];
        return {
          cosmetics: tV.map(((VV, PV) => [VV, XV[PV]])),
          size: 0 === VV ? 1.15 : .85,
          heldGun: {
            name: PV,
            aimed: 0 === VV
          },
          showAfterMs: PX[VV]
        }
      }))), [cV, bV]);
      return (0, zV.jsxs)("div", {
        className: CV()("FrontlineRoundEnd", `Result-${IV}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, zV.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, zV.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, zV.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, zV.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, zV.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (LV = fV(pX[IV]), /\p{Script=Arabic}/u.test(LV) ? [LV] : (0, yV.d)(LV)).map(((VV, XV) => (0, zV.jsx)("span", {
              style: {
                "--letter": XV
              },
              children: VV
            }, XV)))]
          }), (0, zV.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [SV && "victory" === IV && (0, zV.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: fV("frontlineRoundEnd:comeback")
            }), (0, zV.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, zV.jsx)("b", {
                className: "Friendly",
                children: gV
              }), " \u2013 ", (0, zV.jsx)("b", {
                className: "Enemy",
                children: jV
              })]
            })]
          })]
        }), bV.length > 0 && (0, zV.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": bV.length
          },
          children: [(0, zV.jsx)(pV.Suspense, {
            fallback: null,
            children: (0, zV.jsx)(XX, {
              className: "FrontlineRoundEndLineup",
              players: kV
            })
          }), bV.map((VV => (0, zV.jsx)(gX, {
            mvp: cV[VV],
            place: VV
          }, VV)))]
        }), (0, zV.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: fV("frontlineRoundEnd:nextFront", {
            map: ZV,
            seconds: String(PV)
          })
        })]
      });
      var LV
    }));

    function gX(VV) {
      let {
        mvp: XV,
        place: PV
      } = VV;
      const {
        t: tV
      } = (0, OV.F)(), [pV, fV, IV, SV, gV] = XV, [jV, ZV] = tV(function(VV, XV) {
        return 1 === XV && "damage" !== VV ? `frontlineRoundEnd:${VV}One` : `frontlineRoundEnd:${VV}`
      }(IV, SV), {
        name: "\0",
        count: SV.toLocaleString()
      }).split("\0");
      return (0, zV.jsxs)("div", {
        className: CV()("FrontlineMvpCard", `Place-${PV+1}`, `Team-${fV}`),
        style: {
          "--revealMs": `${PX[PV]}ms`
        },
        children: [(0, zV.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, zV.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, zV.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: tV(fX[PV])
        }), (0, zV.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [jV, (0, zV.jsx)("span", {
            className: "FrontlineMvpName",
            children: pV
          }), ZV]
        }), (0, zV.jsx)("div", {
          className: "FrontlineMvpKit",
          children: gV
        })]
      })
    }
    const jX = function(VV, XV, PV, tV) {
      let {
        localPlayerId: SV
      } = tV;
      const gV = new iV,
        jV = new mV;
      let ZV = null,
        cV = null,
        bV = null,
        kV = null,
        LV = null,
        TV = [!1, !1];
      const wV = () => {
        var VV, XV;
        const [PV, tV] = TV;
        null === (VV = cV) || void 0 === VV || VV.bC(!PV), null === (XV = bV) || void 0 === XV || XV.bC(!tV)
      };
      return {
        onCreate: VV => {
          ZV = VV, cV = new YV(VV, SV), bV = new IV.b(VV, SV), kV = new AV(gV), wV(), LV = (0, fV.U)((0, pV.createElement)(pV.Fragment, null, (0, pV.createElement)(oV, {
            hud: gV,
            crosshair: cV,
            damage: bV,
            markers: kV
          }), (0, pV.createElement)(IX, {
            controller: jV
          })))
        },
        onClose: () => {
          var VV, XV, PV, tV;
          null === (VV = LV) || void 0 === VV || VV(), null === (XV = cV) || void 0 === XV || XV.dispose(), cV = null, null === (PV = bV) || void 0 === PV || PV.dispose(), bV = null, null === (tV = kV) || void 0 === tV || tV.points.dispose(), kV = null, ZV = null
        },
        onAfterRender: (VV, XV) => {
          var PV, tV, pV, fV, IV;
          null === (PV = cV) || void 0 === PV || PV.frame(VV, XV.tanHalfFovY), null === (tV = bV) || void 0 === tV || tV.frame(XV.cameraHeading), null === (pV = kV) || void 0 === pV || pV.frame(XV, null !== (fV = null === (IV = ZV) || void 0 === IV ? void 0 : IV.getPositionView(SV)) && void 0 !== fV ? fV : null)
        },
        onReceivedMessageFromServer: (VV, XV) => {
          "frontlineHud" === VV ? gV.Oc(XV) : "frontlineScoreboard" === VV ? gV.receiveScoreboard(XV) : "frontlineRoundEnd" === VV ? jV.Oc(XV) : "frontlinePrefs" === VV && (TV = XV, wV())
        }
      }
    }
  },
  42490: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(70),
      pV = PV(1452);
    const fV = (0, tV.memo)((function(VV) {
      let {
        controller: XV
      } = VV;
      return (0, pV.jsxs)("div", {
        className: "DamageFeedback",
        ref: XV.bindElement,
        children: [(0, pV.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, pV.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, pV.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42487: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV
    });
    var tV = PV(32);
    const pV = "DamageFeedbackArcsShown",
      fV = .45,
      IV = .2;
    class SV {
      constructor(VV, XV) {
        let {
          arcs: PV = !0,
          edgeGlow: pV = !0,
          lowHealthShade: fV = !0,
          enabled: IV = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = VV, this.localPlayerId = XV, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.rp = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = VV => {
          var XV, PV;
          this.clearHits(), this.root = VV, this.lowLayer = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackLow")) && void 0 !== XV ? XV : null, this.arcLayer = null !== (PV = null === VV || void 0 === VV ? void 0 : VV.querySelector(".DamageFeedbackArcs")) && void 0 !== PV ? PV : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: PV,
          edgeGlow: pV,
          lowHealthShade: fV
        }, this.enabled = IV, this.token = tV.j.subscribe("damagedByOtherPlayer", (VV => {
          let {
            direction: XV,
            Fp: PV
          } = VV;
          this.onHurt(XV, PV)
        })), this.syncHealth(), this.showCustomDamage()
      }
      bC(VV) {
        VV !== this.enabled && (this.enabled = VV, this.showCustomDamage(), VV || this.clearHits(), this.showRoot())
      }
      frame(VV) {
        this.syncHealth(), this.cameraHeading = VV;
        for (const XV of this.arcs) this.drawArcAngle(XV)
      }
      dispose() {
        tV.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(pV)
      }
      showCustomDamage() {
        document.body.classList.toggle(pV, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const VV = this.api.getClientOption(this.localPlayerId, "_health"),
          XV = this.api.getClientOption(this.localPlayerId, "_shield"),
          PV = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(VV, this.readHealth) && Object.is(XV, this.readShield) && Object.is(PV, this.readMaxHealth)) return;
        if (this.readHealth = VV, this.readShield = XV, this.readMaxHealth = PV, null === VV || void 0 === VV || !PV) return this.lastHealthPool = null, this.maxHealth = null, this.rp = 1, this.dead = !1, void this.drawLow();
        const tV = VV + (null !== XV && void 0 !== XV ? XV : 0);
        if (null !== this.lastHealthPool && tV < this.lastHealthPool) {
          const VV = performance.now(),
            XV = (this.lastHealthPool - tV) / PV;
          this.lastDrop = VV - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + XV,
            at: this.lastDrop.at
          } : {
            frac: XV,
            at: VV
          }
        }
        this.dead = VV <= 0, this.dead && this.clearHits(), this.lastHealthPool = tV, this.maxHealth = PV, this.rp = VV > 0 ? VV / PV : 1, this.drawLow()
      }
      onHurt(VV, XV) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const PV = Math.min(1, this.takeDamageFrac(XV) / .3);
        null !== VV && this.parts.arcs && this.showArc(VV, PV), this.parts.edgeGlow && this.flashEdge(null === VV ? null : VV - this.cameraHeading, .4 + .6 * PV)
      }
      takeDamageFrac(VV) {
        if (void 0 !== VV && this.maxHealth) return VV / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: XV
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, XV
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const VV = jV((fV - this.rp) / .25),
          XV = jV((IV - this.rp) / .15000000000000002),
          PV = this.rp < fV;
        this.lowLayer.classList.toggle("Active", PV), this.lowLayer.classList.toggle("Critical", this.rp < IV), this.lowLayer.style.opacity = String(PV ? .55 + .3 * VV + .15 * XV : 0)
      }
      showArc(VV, XV) {
        var PV, tV;
        if (!this.arcLayer) return;
        let pV = this.arcs.find((XV => gV(XV.direction, VV) < .6));
        if (!pV) {
          const XV = document.createElement("div");
          XV.className = "DamageFeedbackArc", XV.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(XV), pV = {
            element: XV,
            direction: VV,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(pV)
        }
        pV.direction = VV, this.drawArcAngle(pV);
        const fV = pV.fade ? Number(getComputedStyle(pV.element).opacity) : 0;
        null === (PV = pV.fade) || void 0 === PV || PV.cancel(), null === (tV = pV.pop) || void 0 === tV || tV.cancel(), pV.element.style.opacity = "1";
        const IV = pV.element.animate([{
          opacity: fV
        }, {
          opacity: 1
        }], 144);
        pV.fade = IV, pV.pop = pV.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * XV
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const SV = pV;
        IV.onfinish = () => {
          if (SV.fade !== IV) return;
          const VV = SV.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          VV.startTime = IV.startTime, SV.fade = VV, VV.onfinish = () => {
            SV.fade === VV && (SV.element.remove(), ZV(this.arcs, SV))
          }
        }
      }
      drawArcAngle(VV) {
        const XV = VV.direction - this.cameraHeading;
        (null === VV.drawnAngle || Math.abs(XV - VV.drawnAngle) > .005) && (VV.drawnAngle = XV, VV.element.style.rotate = `${XV}rad`)
      }
      flashEdge(VV, XV) {
        var PV, tV, pV;
        if (!this.root) return;
        let fV = this.flashes.find((XV => null === XV.angle || null === VV ? XV.angle === VV : gV(XV.angle, VV) < .5));
        if (!fV) {
          const XV = document.createElement("div");
          XV.className = "DamageFeedbackFlash";
          const PV = XV.appendChild(document.createElement("div"));
          PV.className = "DamageFeedbackFlashGlow", this.root.insertBefore(XV, this.arcLayer), fV = {
            element: XV,
            glow: PV,
            angle: VV,
            level: 0,
            animation: null
          }, this.flashes.push(fV)
        }
        const IV = null === (PV = fV.animation) || void 0 === PV || null === (tV = PV.effect) || void 0 === tV ? void 0 : tV.getComputedTiming().progress,
          SV = null === IV || void 0 === IV ? 0 : fV.level * (1 - IV);
        fV.level = Math.min(1, Math.max(XV, SV + .6 * XV)), fV.angle = VV;
        const {
          x: jV,
          y: cV,
          rx: bV,
          ry: kV
        } = function(VV, XV) {
          const PV = window.innerWidth,
            tV = window.innerHeight;
          if (null === VV) return {
            x: PV / 2,
            y: tV / 2,
            rx: 0,
            ry: 0
          };
          const pV = Math.sin(VV),
            fV = -Math.cos(VV),
            IV = PV / 2 / Math.max(1e-6, Math.abs(pV)),
            SV = tV / 2 / Math.max(1e-6, Math.abs(fV)),
            gV = Math.min(IV, SV),
            jV = Math.round(PV / 2 + pV * gV),
            ZV = Math.round(tV / 2 + fV * gV),
            cV = tV / 100 * (.85 + .25 * XV),
            bV = IV <= SV,
            kV = Math.round((bV ? 30 : 74) * cV),
            LV = Math.round((bV ? 58 : 26) * cV);
          return {
            x: jV,
            y: ZV,
            rx: kV,
            ry: LV
          }
        }(VV, fV.level), {
          style: LV
        } = fV.glow;
        fV.glow.classList.toggle("Everywhere", null === VV), LV.setProperty("--glowX", `${jV}px`), LV.setProperty("--glowY", `${cV}px`), LV.setProperty("--glowRx", `${bV}px`), LV.setProperty("--glowRy", `${kV}px`), fV.element.style.transformOrigin = `${jV}px ${cV}px`, null === (pV = fV.animation) || void 0 === pV || pV.cancel();
        const TV = fV.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: fV.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * fV.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * fV.level
        });
        fV.animation = TV;
        const wV = fV;
        TV.onfinish = () => {
          wV.animation === TV && (wV.element.remove(), ZV(this.flashes, wV))
        }
      }
      clearHits() {
        for (const tV of this.arcs) {
          var VV, XV;
          null === (VV = tV.fade) || void 0 === VV || VV.cancel(), tV.fade = null, null === (XV = tV.pop) || void 0 === XV || XV.cancel(), tV.element.remove()
        }
        this.arcs.length = 0;
        for (const tV of this.flashes) {
          var PV;
          null === (PV = tV.animation) || void 0 === PV || PV.cancel(), tV.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function gV(VV, XV) {
      return Math.abs(Math.atan2(Math.sin(VV - XV), Math.cos(VV - XV)))
    }

    function jV(VV) {
      return Math.max(0, Math.min(1, VV))
    }

    function ZV(VV, XV) {
      const PV = VV.indexOf(XV); - 1 !== PV && VV.splice(PV, 1)
    }
  },
  7893: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    const tV = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function pV(VV) {
      return null === tV ? Array.from(VV) : Array.from(tV.segment(VV), (VV => {
        let {
          segment: XV
        } = VV;
        return XV
      }))
    }
  },
  41440: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      f: () => fV
    });
    const tV = new WeakMap;

    function pV(VV) {
      let XV = tV.get(VV);
      return XV || (XV = {
        hidden: VV.hidden,
        x: NaN,
        y: NaN
      }, tV.set(VV, XV)), XV
    }

    function fV(VV, XV) {
      const PV = pV(VV);
      PV.hidden !== XV && (PV.hidden = XV, VV.hidden = XV)
    }

    function IV(VV, XV, PV) {
      const tV = pV(VV);
      tV.x === XV && tV.y === PV || (tV.x = XV, tV.y = PV, VV.style.translate = `${XV}vw ${PV}vh`)
    }
  },
  39948: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    const tV = {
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
for (const VV in modules) Object.freeze(modules[VV]);