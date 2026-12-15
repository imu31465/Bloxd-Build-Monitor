export const id = 21;
export const ids = [21];
export const modules = {
  42121: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD,
      c: () => BD,
      g: () => eD,
      k: () => SD,
      o: () => tD,
      r: () => LD,
      s: () => GD
    });
    var kD = FD(38704),
      sD = FD(4181),
      UD = FD(4184),
      xD = FD(11924),
      dD = FD(1855),
      uD = FD(41707),
      pD = FD(66),
      zD = FD(84),
      jD = FD(1349);

    function tD() {
      var DD;
      return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
        children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function eD(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      (0, dD.i)(sD.e, (0, sD.y)());
      const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
      return (0, pD.useEffect)((() => {
        var DD;
        FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
      }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
        showing: FD,
        globallyUniqueKey: "clientGameMenu",
        children: null === uD || void 0 === uD ? void 0 : uD.content
      })
    }
    const yD = new Map;

    function hD(DD) {
      let JD = yD.get(DD);
      return JD || (JD = new uD.c, yD.set(DD, JD)), JD
    }

    function rD(DD) {
      let {
        placement: JD = "bottom"
      } = DD;
      const FD = (0, pD.useRef)(null);
      return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
        ref: FD,
        id: `clientGameHud-${JD}`,
        style: {
          display: "contents"
        }
      })
    }

    function GD(DD) {
      return (0, uD.e)(hD(DD))
    }

    function BD(DD) {
      let {
        children: JD,
        placement: FD = "bottom"
      } = DD;
      const kD = GD(FD);
      return kD ? (0, zD.createPortal)(JD, kD) : null
    }
    const LD = new uD.c;

    function SD() {
      const DD = (0, uD.e)(LD);
      return (0, jD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, jD.jsx)(rD, {
          placement: "topCentre"
        })
      })
    }
  },
  42142: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      e: () => sD,
      f: () => UD
    });
    var kD = FD(66);

    function sD(DD) {
      return dD(DD, uD)
    }

    function UD(DD) {
      return dD(DD, pD)
    }

    function xD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function dD(DD, JD) {
      const [, FD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (0 === DD) return;
        const kD = window.setInterval((() => {
          const kD = JD(DD);
          FD((JD => (null === JD || void 0 === JD ? void 0 : JD.endsAt) === DD && JD.value === kD ? JD : {
            endsAt: DD,
            value: kD
          }))
        }), 250);
        return () => {
          window.clearInterval(kD)
        }
      }), [DD, JD]), JD(DD)
    }

    function uD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function pD(DD) {
      return Math.max(0, Math.ceil(uD(DD)))
    }
  },
  42170: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    const kD = [{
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

    function sD(DD, JD, FD) {
      const sD = Math.abs(DD - JD),
        UD = Date.now() - FD;
      for (const xD of kD)
        if (DD < xD.maxDist) return sD >= xD.hardUpdateDist || UD > xD.timeBetweenSoftChecks && sD >= xD.softUpdateDist;
      return !1
    }
  },
  11924: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    let kD = null;
    const sD = function(DD) {
        const JD = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kD = JD, () => {
          kD === JD && (kD = null)
        }
      },
      UD = () => {
        var DD;
        return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
      }
  },
  66683: (DD, JD, FD) => {
    function kD(DD, JD, FD) {
      var kD;
      const {
        width: sD,
        height: UD
      } = FD, xD = null !== (kD = DD.text) && void 0 !== kD ? kD : DD, dD = (xD.x / 100 - .5) * sD, uD = (xD.y / 100 - .5) * UD, pD = sD / 2 - JD.x;
      if (null !== DD.text && Math.abs(dD) <= pD && uD >= JD.top - UD / 2 && uD <= UD / 2 - JD.bottom) return {
        x: xD.x,
        y: xD.y
      };
      const zD = Math.min(0 === dD ? 1 / 0 : pD / Math.abs(dD), uD > 0 ? (UD / 2 - JD.bottom) / uD : uD < 0 ? (JD.top - UD / 2) / uD : 1 / 0);
      return !Number.isFinite(zD) || zD < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + dD * zD / sD * 100,
        y: 50 + uD * zD / UD * 100
      }
    }
    FD.d(JD, {
      e: () => kD
    })
  },
  66339: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    const kD = 1e3;

    function sD(DD, JD) {
      const FD = performance.now() + DD;
      return 0 !== JD && Math.abs(FD - JD) < kD ? JD : FD
    }
  },
  66678: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD
    });
    var kD = FD(42170),
      sD = FD(1447),
      UD = FD(1495),
      xD = FD(66439),
      dD = FD(66683);
    class uD {
      constructor(DD, JD) {
        var FD;
        this.classes = DD, this.distanceKey = JD, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.ue = !1, this.WG = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.WG), null === (FD = window.visualViewport) || void 0 === FD || FD.addEventListener("resize", this.WG)
      }
      bindMarker(DD) {
        const JD = this.refs.get(DD);
        if (JD) return JD;
        const FD = JD => {
          var kD;
          null === (kD = this.markers.get(DD)) || void 0 === kD || kD.stopObserving(), this.markers.delete(DD), JD && !this.ue ? (this.markers.set(DD, this.mount(JD)), this.refs.set(DD, FD)) : this.refs.delete(DD)
        };
        return this.refs.set(DD, FD), FD
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(DD) {
        this.render = DD
      }
      update(DD, JD, FD, kD, sD) {
        const UD = this.markers.get(DD);
        UD && (UD.target ??= [0, 0, 0], UD.target[0] = JD, UD.target[1] = FD, UD.target[2] = kD, this.place(UD), this.ZD(UD, sD && Math.hypot(JD - sD[0], FD - sD[1], kD - sD[2])))
      }
      toggleClass(DD, JD, FD) {
        var kD;
        null === (kD = this.markers.get(DD)) || void 0 === kD || kD.root.classList.toggle(JD, FD)
      }
      dispose() {
        var DD;
        this.ue = !0, window.removeEventListener("resize", this.WG), null === (DD = window.visualViewport) || void 0 === DD || DD.removeEventListener("resize", this.WG);
        for (const JD of this.markers.values()) JD.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(DD) {
        const {
          render: JD,
          viewport: FD
        } = this;
        if (!JD || !DD.target) return;
        const kD = (50 - JD.screenBandPct.y) / 100 * FD.height,
          sD = {
            x: DD.halfSize.width + 8,
            top: DD.halfSize.height + 8,
            bottom: DD.halfSize.height + DD.labelsBelow + kD
          },
          UD = JD.projectWorldPosToViewport(DD.target),
          uD = null !== UD && void 0 !== UD ? UD : JD.projectWorldPosToScreenPos(DD.target),
          pD = (0, dD.e)({
            x: uD.x,
            y: uD.y,
            text: UD
          }, sD, FD);
        (0, xD.c)(DD.root, Math.round(100 * pD.x) / 100, Math.round(100 * pD.y) / 100)
      }
      ZD(DD, JD) {
        if (null === JD) return void(null !== DD.metres && (DD.metres = null, DD.distance.textContent = ""));
        const FD = Date.now();
        (null === DD.metres || (0, kD.d)(JD, DD.metres, DD.metresShownAt)) && (DD.metres = Math.round(JD), DD.metresShownAt = FD, DD.distance.textContent = (0, sD.B)(UD.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(DD.metres)
        }))
      }
      mount(DD) {
        const JD = {
            root: DD,
            distance: DD.querySelector(`.${this.classes.distance}`),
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
          FD = DD.querySelector(`.${this.classes.labels}`),
          kD = new ResizeObserver((() => {
            JD.halfSize = {
              width: Math.max(DD.offsetWidth, FD.offsetWidth) / 2,
              height: DD.offsetHeight / 2
            }, JD.labelsBelow = FD.offsetTop + FD.offsetHeight - DD.offsetHeight, this.place(JD)
          }));
        return kD.observe(DD, {
          box: "border-box"
        }), kD.observe(FD, {
          box: "border-box"
        }), JD.stopObserving = () => {
          kD.disconnect()
        }, JD
      }
    }
  },
  66662: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => pJ
    });
    const kD = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var sD = FD(66),
      UD = FD(4181),
      xD = FD(66664),
      dD = FD(42738),
      uD = FD(42157),
      pD = FD(2481),
      zD = FD(22);
    const jD = {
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
    const tD = 32;

    function eD(DD, JD, FD, kD) {
      return {
        tag: "line",
        attrs: {
          x1: DD,
          y1: JD,
          x2: FD,
          y2: kD,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function yD(DD) {
      return {
        tag: "circle",
        attrs: {
          cx: tD,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tD,
          r: DD,
          class: "Fill"
        }
      }
    }

    function hD(DD, JD) {
      return {
        tag: "path",
        attrs: {
          d: DD,
          "stroke-width": JD
        }
      }
    }

    function rD(DD, JD, FD) {
      return {
        tag: "circle",
        attrs: {
          cx: tD,
          cy: tD,
          r: DD,
          "stroke-width": JD,
          class: FD
        }
      }
    }

    function GD(DD, JD, FD) {
      return {
        tag: "text",
        attrs: {
          x: DD,
          y: JD,
          class: "Fill Label"
        },
        text: FD
      }
    }
    const BD = {
      pistol: DD => [eD(tD, tD - DD - 5, tD, tD - DD), eD(tD - DD - 5, tD, tD - DD, tD), eD(tD + DD, tD, tD + DD + 5, tD), yD(1.4)],
      rifle: DD => [eD(tD, tD - DD - 8, tD, tD - DD), eD(tD, tD + DD, tD, tD + DD + 8), eD(tD - DD - 8, tD, tD - DD, tD), eD(tD + DD, tD, tD + DD + 8, tD), yD(1)],
      smg: DD => {
        const JD = Math.PI / 2,
          FD = [];
        for (let xD = 0; xD < 4; xD++) FD.push((sD = xD * JD + .35, UD = (xD + 1) * JD - .35, hD(`M${tD+(kD=6+DD)*Math.cos(sD)} ${tD+kD*Math.sin(sD)} A${kD} ${kD} 0 0 1 ${tD+kD*Math.cos(UD)} ${tD+kD*Math.sin(UD)}`, 2)));
        var kD, sD, UD;
        return [...FD, yD(1.4)]
      },
      shotgun: DD => [rD(DD, 3, "Ring Outline"), rD(DD, 1.5, "Ring")],
      marksman: DD => [hD(`M${26-DD/2} ${39+DD/2} L32 33 L${38+DD/2} ${39+DD/2}`, 2), eD(14 - DD, tD, 24 - DD, tD, 1.5), eD(40 + DD, tD, 50 + DD, tD, 1.5), eD(14 - DD, 30, 14 - DD, 34, 1.5), eD(50 + DD, 30, 50 + DD, 34, 1.5)],
      machineGun: DD => {
        const JD = 10 + DD,
          FD = [];
        for (const [kD, sD] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) FD.push(hD(`M${tD+kD*JD} ${tD+sD*(JD-5)} L${tD+kD*JD} ${tD+sD*JD} L${tD+kD*(JD-5)} ${tD+sD*JD}`, 2));
        return [...FD, eD(tD, 28, tD, 36, 1.5), eD(28, tD, 36, tD, 1.5)]
      },
      launcher: () => [eD(14, 30, 50, 30, 1.5), eD(tD, 24, tD, 52, 1.5), eD(28, 38, 36, 38, 1.5), eD(29, 44, 35, 44, 1.5), eD(30, 50, 34, 50, 1.5), GD(38, 40, "100"), GD(37, 46, "200"), yD(1.4, 30)],
      melee: () => [hD("M32 26 L38 32 L32 38 L26 32 Z", 1.5), yD(1.2)],
      throwable: () => [yD(1.6)]
    };

    function LD(DD) {
      let {
        tag: JD,
        attrs: FD,
        text: kD
      } = DD, sD = `<${JD}`;
      for (const [UD, xD] of Object.entries(FD)) sD += ` ${UD}="${xD}"`;
      return void 0 === kD ? `${sD}/>` : `${sD}>${kD}</${JD}>`
    }
    class SD {
      constructor(DD, JD) {
        this.api = DD, this.localPlayerId = JD, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = DD => {
          this.element = DD, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, DD && !this.enabled && (DD.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, pD.getRemInPx)()))
        }, this.tokens = [zD.h.subscribe("aimingOverlay", (DD => {
          this.sniperOverlay = "sniper" === DD
        })), zD.h.subscribe("mouseState", (DD => {
          let {
            isDown: JD
          } = DD;
          this.mouseDown = JD
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      pI(DD) {
        DD !== this.enabled && (this.enabled = DD, this.drawnVisible = null, DD || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(DD, JD) {
        var FD, kD;
        if (!this.enabled) return;
        const {
          api: sD
        } = this, UD = sD.isAlive(this.localPlayerId) && null !== (FD = null === (kD = sD.dN(this.localPlayerId)) || void 0 === kD ? void 0 : kD.name) && void 0 !== FD ? FD : null, xD = (dD = UD) && jD[dD] || null;
        var dD;
        if (this.setOwnsCrosshair(null !== xD), !this.element) return;
        const uD = sD.getHeldGunInaccuracy(),
          pD = null !== uD,
          zD = null !== xD && !this.sniperOverlay && sD.isCrosshairShown();
        if (zD !== this.drawnVisible && (this.drawnVisible = zD, this.element.style.display = zD ? "block" : "none"), !zD) return;
        const tD = pD ? function(DD) {
            return "launcher" === DD || "melee" === DD || "throwable" === DD ? "none" : "shotgun" === DD ? "cone" : "offset"
          }(xD) : "none",
          eD = null !== uD && void 0 !== uD ? uD : 0;
        "cone" === tD ? this.drawCone(xD, this.coneRadiusVh(eD, JD) * this.gapPerVh, DD) : (this.coneDrawn = !1, this.draw(xD, "none" === tD ? 2 : this.offsetGap(eD)));
        const yD = !pD && this.mouseDown;
        yD !== this.drawnPressed && (this.drawnPressed = yD, this.element.classList.toggle("Pressed", yD))
      }
      dispose() {
        for (const DD of this.tokens) zD.h.unsubscribe(DD);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(DD, JD) {
        var FD, kD;
        DD !== this.drawnFamily ? (this.drawnFamily = DD, this.drawnGap = JD, this.element.innerHTML = function(DD, JD) {
          return `<svg viewBox="0 0 64 64">${BD[DD](JD).map(LD).join("")}</svg>`
        }(DD, JD), this.shapes = Array.from(null !== (FD = null === (kD = this.element.firstElementChild) || void 0 === kD ? void 0 : kD.children) && void 0 !== FD ? FD : [])) : JD !== this.drawnGap && (this.drawnGap = JD, function(DD, JD, FD) {
          const kD = BD[JD](FD);
          for (let sD = 0; sD < kD.length; sD++)
            for (const [JD, FD] of Object.entries(kD[sD].attrs)) {
              const kD = String(FD);
              DD[sD].getAttribute(JD) !== kD && DD[sD].setAttribute(JD, kD)
            }
        }(this.shapes, DD, JD))
      }
      drawCone(DD, JD, FD) {
        DD === this.drawnFamily && this.coneDrawn ? this.shownRadius += (JD - this.shownRadius) * (1 - Math.exp(-FD / 80)) : this.shownRadius = JD, this.coneDrawn = !0, this.draw(DD, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(DD, JD) {
        if (!(JD > 0)) return 1;
        const FD = DD * dD.h / 2;
        return Math.max(50 * Math.tan(FD) / JD, 1)
      }
      offsetGap(DD) {
        const JD = 2 + ((0, uD.f)(DD) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * JD) / 2)
      }
      setOwnsCrosshair(DD) {
        DD !== this.ownsCrosshair && (this.ownsCrosshair = DD, document.body.classList.toggle("FrontlineCustomCrosshair", DD))
      }
    }
    var fD = FD(1319),
      nD = FD.n(fD),
      qD = FD(42121),
      ID = FD(39071),
      cD = FD(1447),
      CD = FD(1855),
      ZD = FD(42142),
      VD = FD(66672),
      bD = FD(66339);
    const TD = "frontlineHudChanged",
      iD = "frontlineScoreboardChanged";
    class mD {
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
      mj(DD) {
        this.wire = DD, zD.h.zj(TD, DD, !0)
      }
      receiveScoreboard(DD) {
        const JD = "scoreboard" === DD[0] ? (0, bD.c)(DD[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: DD,
          endsAt: JD
        }, zD.h.zj(iD, this.scoreboard, !0)
      }
    }
    var KD = FD(1349);
    const ED = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function YD(DD) {
      let {
        className: JD,
        point: FD
      } = DD;
      const [kD, sD, UD, xD, dD, uD] = FD;
      return (0, KD.jsxs)("div", {
        className: nD()(JD, `Owner-${sD||"None"}`, `Leader-${xD||"None"}`, {
          Contested: dD,
          Here: uD
        }),
        children: [(0, KD.jsx)("span", {
          className: "FrontlinePointLetter",
          children: kD
        }), (0, KD.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${UD}%`
          }
        })]
      })
    }
    const MD = (0, sD.memo)((function(DD) {
        let {
          points: JD,
          markers: FD
        } = DD;
        const {
          t: kD
        } = (0, cD.I)();
        return JD ? (0, KD.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: JD.map((DD => {
            const [JD, , , , , , , sD] = DD;
            return (0, KD.jsxs)("div", {
              ref: FD.points.bindMarker(JD),
              className: "FrontlinePointMarker",
              children: [(0, KD.jsx)(YD, {
                className: "FrontlinePointMarkerTile",
                point: DD
              }), (0, KD.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [sD && (0, KD.jsx)("span", {
                  className: nD()("FrontlinePointMarkerHomeTurf", `Team-${sD}`),
                  children: kD("frontlineHud:homeTurf", {
                    team: kD(ED[sD])
                  })
                }), (0, KD.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, JD)
          }))
        }) : null
      })),
      ND = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      aD = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function RD(DD) {
      let {
        hud: JD,
        crosshair: FD,
        damage: kD,
        markers: sD
      } = DD;
      const UD = (0, CD.i)(TD, JD.getWire()),
        xD = (0, CD.i)(iD, JD.getScoreboard());
      return (0, KD.jsxs)(KD.Fragment, {
        children: [(0, KD.jsx)(VD.e, {
          controller: kD
        }), (0, KD.jsx)(MD, {
          points: "scoreboard" === xD.wire[0] ? xD.wire[6] : null,
          markers: sD
        }), (0, KD.jsx)(oD, {
          view: xD
        }), (0, KD.jsx)("div", {
          className: "FrontlineReticle",
          ref: FD.bindElement
        }), (0, KD.jsx)(qD.c, {
          children: (0, KD.jsx)(HD, {
            wire: UD
          })
        })]
      })
    }
    const HD = (0, sD.memo)((function(DD) {
        let {
          wire: JD
        } = DD;
        const {
          t: FD
        } = (0, cD.I)();
        if ("capture" === JD[0]) {
          const [, DD, kD, sD, UD, xD, dD] = JD, uD = Math.round(sD / 100 * 24);
          return (0, KD.jsxs)("div", {
            className: nD()("FrontlinePlate", `Status-${kD}`, `Leader-${UD||"None"}`),
            children: [(0, KD.jsx)(lD, {}), (0, KD.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, KD.jsx)("span", {
                className: "FrontlineObjective",
                children: DD
              }), (0, KD.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, KD.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: FD("frontlineHud:objective", {
                    point: DD,
                    friendly: xD,
                    enemy: dD
                  })
                }), (0, KD.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: FD(ND[kD])
                })]
              }), (0, KD.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(sD).padStart(3, "0"), (0, KD.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, KD.jsx)(vD, {
              segments: 24,
              lit: uD
            })]
          })
        }
        if ("alert" === JD[0]) {
          const [, DD, kD, sD] = JD;
          return (0, KD.jsxs)("div", {
            className: nD()("FrontlinePlate", "FrontlineAlert", `Tone-${sD}`),
            children: [(0, KD.jsx)(lD, {}), (0, KD.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: FD(aD[DD])
            }), (0, KD.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: kD
            })]
          })
        }
        return null
      })),
      oD = (0, sD.memo)((function(DD) {
        let {
          view: JD
        } = DD;
        const {
          t: FD
        } = (0, cD.I)(), kD = (0, sD.useRef)(null), UD = function(DD, JD) {
          const [FD, kD] = (0, sD.useState)(!1);
          return (0, sD.useLayoutEffect)((() => {
            const JD = DD.current;
            if (!JD) return;
            const FD = document.querySelector(`.${ID.n}`),
              sD = document.querySelector(`.${ID.q}`),
              UD = () => {
                var DD;
                const UD = JD.querySelector(".FrontlineTeamTrack"),
                  xD = (0, pD.getRemInPx)(),
                  dD = JD.getBoundingClientRect().width - 2 * (null !== (DD = null === UD || void 0 === UD ? void 0 : UD.getBoundingClientRect().width) && void 0 !== DD ? DD : 0),
                  uD = window.innerWidth / 2,
                  zD = FD ? FD.getBoundingClientRect().right : 0,
                  jD = sD ? sD.getBoundingClientRect().left : window.innerWidth,
                  tD = Math.min(uD - zD, jD - uD) - ID.k - dD / 2,
                  eD = tD < 6 * xD,
                  yD = eD ? (window.innerWidth - dD) / 2 - ID.k : tD;
                JD.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(yD,14*xD)))}px`), kD(eD)
              };
            UD();
            const xD = new ResizeObserver(UD);
            for (const DD of [JD, FD, sD]) DD && xD.observe(DD);
            return window.addEventListener("resize", UD), () => {
              xD.disconnect(), window.removeEventListener("resize", UD)
            }
          }), [DD, JD]), FD
        }(kD, "scoreboard" === JD.wire[0]);
        if ("scoreboard" !== JD.wire[0]) return null;
        const [, xD, dD, uD, zD, , jD] = JD.wire, tD = "Red" === xD ? "Blue" : "Red";
        return (0, KD.jsxs)("div", {
          className: nD()("FrontlineScoreboardContainer", {
            Below: UD
          }),
          children: [(0, KD.jsxs)("div", {
            ref: kD,
            className: "FrontlineScoreboard",
            children: [(0, KD.jsx)(lD, {}), (0, KD.jsx)(gD, {
              team: xD,
              tickets: dD,
              goal: zD,
              side: "Friendly"
            }), (0, KD.jsx)("div", {
              className: "FrontlinePoints",
              children: jD.map((DD => (0, KD.jsx)(YD, {
                className: "FrontlinePoint",
                point: DD
              }, DD[0])))
            }), (0, KD.jsx)(gD, {
              team: tD,
              tickets: uD,
              goal: zD,
              side: "Enemy"
            })]
          }), (0, KD.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, KD.jsx)(PD, {
              endsAt: JD.endsAt
            }), (0, KD.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: FD("frontlineHud:ticketGoal", {
                goal: zD
              })
            })]
          })]
        })
      }));

    function gD(DD) {
      let {
        team: JD,
        tickets: FD,
        goal: kD,
        side: sD
      } = DD;
      const {
        t: UD
      } = (0, cD.I)(), xD = String(FD).padStart(3, "0"), dD = xD.search(/[1-9]/), uD = -1 === dD ? xD : xD.slice(0, dD), pD = Math.min(20, Math.floor(FD / kD * 20));
      return (0, KD.jsxs)("div", {
        className: nD()("FrontlineTeamScore", sD, `Team-${JD}`),
        children: [(0, KD.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, KD.jsx)("span", {
            className: "Lead",
            children: uD
          }), -1 !== dD && xD.slice(dD)]
        }), (0, KD.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, KD.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: UD(ED[JD])
          }), (0, KD.jsx)(vD, {
            segments: 20,
            lit: pD
          })]
        })]
      })
    }

    function vD(DD) {
      let {
        segments: JD,
        lit: FD
      } = DD;
      return (0, KD.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: JD
        }, ((DD, JD) => (0, KD.jsx)("i", {
          className: nD()({
            Lit: JD < FD
          })
        }, JD)))
      })
    }

    function PD(DD) {
      let {
        endsAt: JD
      } = DD;
      const FD = (0, ZD.f)(JD);
      return (0, KD.jsx)("div", {
        className: nD()("FrontlineClock", {
          Urgent: FD <= 60
        }),
        children: (0, ZD.b)(FD)
      })
    }

    function lD() {
      return (0, KD.jsxs)(KD.Fragment, {
        children: [(0, KD.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, KD.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var OD = FD(66678);
    class QD {
      constructor(DD) {
        this.hud = DD, this.points = new OD.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(DD, JD) {
        this.points.setRender(DD);
        const FD = this.hud.getScoreboard().wire;
        if ("scoreboard" === FD[0] && this.points.hasMarkers())
          for (const [kD, , , , , , sD] of FD[6]) sD && this.points.update(kD, sD[0], sD[1] + 2.5, sD[2], JD)
      }
    }
    var XD = FD(9208),
      wD = FD(4693);
    const WD = "frontlineRoundEndChanged";
    class AD {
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
      mj(DD) {
        const JD = "roundEnd" === DD[0] ? performance.now() + DD[5] : 0;
        this.view = {
          wire: DD,
          key: this.view.key + 1,
          endsAt: JD
        }, zD.h.zj(WD, this.view, !0)
      }
    }
    var DJ = FD(3917);
    const JJ = (0, sD.lazy)((() => (0, wD.b)(Promise.all([FD.e(319), FD.e(290)]).then((() => FD(68869))), (DD => DD.FrontlineMvpLineup)))),
      FJ = [4800, 4e3, 3200],
      kJ = [1, 0, 2],
      sJ = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      UJ = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function xJ(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, CD.i)(WD, JD.getView()),
        kD = (0, ZD.e)(FD.endsAt);
      return "roundEnd" !== FD.wire[0] || 1e3 * kD < -2e3 ? null : (0, KD.jsx)(dJ, {
        wire: FD.wire,
        secondsLeft: Math.max(0, Math.ceil(kD))
      }, FD.key)
    }
    const dJ = (0, sD.memo)((function(DD) {
      let {
        wire: JD,
        secondsLeft: FD
      } = DD;
      const {
        t: UD
      } = (0, cD.I)();
      (0, sD.useEffect)((() => (0, DJ.e)()), []);
      const [, xD, dD, uD, pD, , zD, jD] = JD, tD = (0, sD.useMemo)((() => kJ.filter((DD => DD < jD.length))), [jD]), eD = (0, sD.useMemo)((() => tD.map((DD => {
        const [, , , , , JD, FD] = jD[DD];
        return {
          cosmetics: kD.map(((DD, FD) => [DD, JD[FD]])),
          size: 0 === DD ? 1.15 : .85,
          heldGun: {
            name: FD,
            aimed: 0 === DD
          },
          showAfterMs: FJ[DD]
        }
      }))), [jD, tD]);
      return (0, KD.jsxs)("div", {
        className: nD()("FrontlineRoundEnd", `Result-${xD}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, KD.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, KD.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, KD.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, KD.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, KD.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (yD = UD(sJ[xD]), /\p{Script=Arabic}/u.test(yD) ? [yD] : (0, XD.b)(yD)).map(((DD, JD) => (0, KD.jsx)("span", {
              style: {
                "--letter": JD
              },
              children: DD
            }, JD)))]
          }), (0, KD.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [dD && "victory" === xD && (0, KD.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: UD("frontlineRoundEnd:comeback")
            }), (0, KD.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, KD.jsx)("b", {
                className: "Friendly",
                children: uD
              }), " \u2013 ", (0, KD.jsx)("b", {
                className: "Enemy",
                children: pD
              })]
            })]
          })]
        }), tD.length > 0 && (0, KD.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": tD.length
          },
          children: [(0, KD.jsx)(sD.Suspense, {
            fallback: null,
            children: (0, KD.jsx)(JJ, {
              className: "FrontlineRoundEndLineup",
              players: eD
            })
          }), tD.map((DD => (0, KD.jsx)(uJ, {
            mvp: jD[DD],
            place: DD
          }, DD)))]
        }), (0, KD.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: UD("frontlineRoundEnd:nextFront", {
            map: zD,
            seconds: String(FD)
          })
        })]
      });
      var yD
    }));

    function uJ(DD) {
      let {
        mvp: JD,
        place: FD
      } = DD;
      const {
        t: kD
      } = (0, cD.I)(), [sD, UD, xD, dD, uD] = JD, [pD, zD] = kD(function(DD, JD) {
        return 1 === JD && "damage" !== DD ? `frontlineRoundEnd:${DD}One` : `frontlineRoundEnd:${DD}`
      }(xD, dD), {
        name: "\0",
        count: dD.toLocaleString()
      }).split("\0");
      return (0, KD.jsxs)("div", {
        className: nD()("FrontlineMvpCard", `Place-${FD+1}`, `Team-${UD}`),
        style: {
          "--revealMs": `${FJ[FD]}ms`
        },
        children: [(0, KD.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, KD.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, KD.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: kD(UJ[FD])
        }), (0, KD.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [pD, (0, KD.jsx)("span", {
            className: "FrontlineMvpName",
            children: sD
          }), zD]
        }), (0, KD.jsx)("div", {
          className: "FrontlineMvpKit",
          children: uD
        })]
      })
    }
    const pJ = function(DD, JD, FD, kD) {
      let {
        localPlayerId: dD
      } = kD;
      const uD = new mD,
        pD = new AD;
      let zD = null,
        jD = null,
        tD = null,
        eD = null,
        yD = null,
        hD = [!1, !1];
      const rD = () => {
        var DD, JD;
        const [FD, kD] = hD;
        null === (DD = jD) || void 0 === DD || DD.pI(!FD), null === (JD = tD) || void 0 === JD || JD.pI(!kD)
      };
      return {
        onCreate: DD => {
          zD = DD, jD = new SD(DD, dD), tD = new xD.d(DD, dD), eD = new QD(uD), rD(), yD = (0, UD.M)((0, sD.createElement)(sD.Fragment, null, (0, sD.createElement)(RD, {
            hud: uD,
            crosshair: jD,
            damage: tD,
            markers: eD
          }), (0, sD.createElement)(xJ, {
            controller: pD
          })))
        },
        onClose: () => {
          var DD, JD, FD, kD;
          null === (DD = yD) || void 0 === DD || DD(), null === (JD = jD) || void 0 === JD || JD.dispose(), jD = null, null === (FD = tD) || void 0 === FD || FD.dispose(), tD = null, null === (kD = eD) || void 0 === kD || kD.points.dispose(), eD = null, zD = null
        },
        onAfterRender: (DD, JD) => {
          var FD, kD, sD, UD, xD;
          null === (FD = jD) || void 0 === FD || FD.frame(DD, JD.tanHalfFovY), null === (kD = tD) || void 0 === kD || kD.frame(JD.cameraHeading), null === (sD = eD) || void 0 === sD || sD.frame(JD, null !== (UD = null === (xD = zD) || void 0 === xD ? void 0 : xD.getPositionView(dD)) && void 0 !== UD ? UD : null)
        },
        onReceivedMessageFromServer: (DD, JD) => {
          "frontlineHud" === DD ? uD.mj(JD) : "frontlineScoreboard" === DD ? uD.receiveScoreboard(JD) : "frontlineRoundEnd" === DD ? pD.mj(JD) : "frontlinePrefs" === DD && (hD = JD, rD())
        }
      }
    }
  },
  41707: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      e: () => UD
    });
    var kD = FD(66);
    class sD {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(DD) {
        if (DD !== this.value) {
          this.value = DD;
          for (const DD of this.listeners) DD()
        }
      }
      claim(DD) {
        return this.set(DD), () => {
          this.value === DD && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function UD(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }
  },
  9208: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    const kD = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function sD(DD) {
      return null === kD ? Array.from(DD) : Array.from(kD.segment(DD), (DD => {
        let {
          segment: JD
        } = DD;
        return JD
      }))
    }
  },
  66439: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD
    });
    const kD = new WeakMap;

    function sD(DD) {
      let JD = kD.get(DD);
      return JD || (JD = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, kD.set(DD, JD)), JD
    }

    function UD(DD, JD) {
      const FD = sD(DD);
      FD.hidden !== JD && (FD.hidden = JD, DD.hidden = JD)
    }

    function xD(DD, JD, FD) {
      const kD = sD(DD);
      kD.x === JD && kD.y === FD || (kD.x = JD, kD.y = FD, DD.style.translate = `${JD}vw ${FD}vh`)
    }
  },
  42765: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = {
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
for (const DD in modules) Object.freeze(modules[DD]);