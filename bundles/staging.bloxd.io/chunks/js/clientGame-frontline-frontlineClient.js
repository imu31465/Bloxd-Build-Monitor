export const id = 21;
export const ids = [21];
export const modules = {
  41363: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      d: () => UO,
      g: () => tO,
      j: () => KO,
      n: () => VO,
      o: () => RO,
      r: () => DO
    });
    var kO = EO(38069),
      LO = EO(4114),
      zO = EO(4119),
      nO = EO(11585),
      dO = EO(1759),
      BO = EO(40989),
      HO = EO(58),
      QO = EO(74),
      hO = EO(1265);

    function VO() {
      var OO;
      return (0, dO.k)(LO.f, (0, LO.z)()), (0, hO.jsx)(hO.Fragment, {
        children: null === (OO = (0, LO.z)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function tO(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      (0, dO.k)(LO.f, (0, LO.z)());
      const BO = null === (yO = (0, LO.z)()) || void 0 === yO ? void 0 : yO.menu;
      return (0, HO.useEffect)((() => {
        var OO;
        EO || (null === BO || void 0 === BO || null === (OO = BO.onClose) || void 0 === OO || OO.call(BO), (0, zO.m)())
      }), [EO, BO]), (0, HO.useEffect)((() => EO ? (0, nO.f)(zO.s, zO.c) : void 0), [EO]), (0, hO.jsx)(kO.c, {
        showing: EO,
        globallyUniqueKey: "clientGameMenu",
        children: null === BO || void 0 === BO ? void 0 : BO.content
      })
    }
    const gO = new Map;

    function wO(OO) {
      let yO = gO.get(OO);
      return yO || (yO = new BO.c, gO.set(OO, yO)), yO
    }

    function bO(OO) {
      let {
        placement: yO = "bottom"
      } = OO;
      const EO = (0, HO.useRef)(null);
      return (0, HO.useLayoutEffect)((() => wO(yO).claim(EO.current)), [yO]), (0, hO.jsx)("div", {
        ref: EO,
        id: `clientGameHud-${yO}`,
        style: {
          display: "contents"
        }
      })
    }

    function DO(OO) {
      return (0, BO.f)(wO(OO))
    }

    function UO(OO) {
      let {
        children: yO,
        placement: EO = "bottom"
      } = OO;
      const kO = DO(EO);
      return kO ? (0, QO.createPortal)(yO, kO) : null
    }
    const RO = new BO.c;

    function KO() {
      const OO = (0, BO.f)(RO);
      return (0, hO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, hO.jsx)(bO, {
          placement: "topCentre"
        })
      })
    }
  },
  41397: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      h: () => LO,
      j: () => zO
    });
    var kO = EO(58);

    function LO(OO) {
      return dO(OO, BO)
    }

    function zO(OO) {
      return dO(OO, HO)
    }

    function nO(OO) {
      return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
    }

    function dO(OO, yO) {
      const [, EO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        if (0 === OO) return;
        const kO = window.setInterval((() => {
          const kO = yO(OO);
          EO((yO => (null === yO || void 0 === yO ? void 0 : yO.endsAt) === OO && yO.value === kO ? yO : {
            endsAt: OO,
            value: kO
          }))
        }), 250);
        return () => {
          window.clearInterval(kO)
        }
      }), [OO, yO]), yO(OO)
    }

    function BO(OO) {
      return (OO - performance.now()) / 1e3
    }

    function HO(OO) {
      return Math.max(0, Math.ceil(BO(OO)))
    }
  },
  41428: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    const kO = [{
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

    function LO(OO, yO, EO) {
      const LO = Math.abs(OO - yO),
        zO = Date.now() - EO;
      for (const nO of kO)
        if (OO < nO.maxDist) return LO >= nO.hardUpdateDist || zO > nO.timeBetweenSoftChecks && LO >= nO.softUpdateDist;
      return !1
    }
  },
  11585: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      f: () => LO
    });
    let kO = null;
    const LO = function(OO) {
        const yO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kO = yO, () => {
          kO === yO && (kO = null)
        }
      },
      zO = () => {
        var OO;
        return null !== (OO = kO) && void 0 !== OO && OO.canCycle() ? kO.cycle : null
      }
  },
  65554: (OO, yO, EO) => {
    function kO(OO, yO, EO) {
      var kO;
      const {
        width: LO,
        height: zO
      } = EO, nO = null !== (kO = OO.text) && void 0 !== kO ? kO : OO, dO = (nO.x / 100 - .5) * LO, BO = (nO.y / 100 - .5) * zO, HO = LO / 2 - yO.x;
      if (null !== OO.text && Math.abs(dO) <= HO && BO >= yO.top - zO / 2 && BO <= zO / 2 - yO.bottom) return {
        x: nO.x,
        y: nO.y
      };
      const QO = Math.min(0 === dO ? 1 / 0 : HO / Math.abs(dO), BO > 0 ? (zO / 2 - yO.bottom) / BO : BO < 0 ? (yO.top - zO / 2) / BO : 1 / 0);
      return !Number.isFinite(QO) || QO < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + dO * QO / LO * 100,
        y: 50 + BO * QO / zO * 100
      }
    }
    EO.d(yO, {
      c: () => kO
    })
  },
  65224: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    const kO = 1e3;

    function LO(OO, yO) {
      const EO = performance.now() + OO;
      return 0 !== yO && Math.abs(EO - yO) < kO ? yO : EO
    }
  },
  65550: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    var kO = EO(41428),
      LO = EO(1358),
      zO = EO(1400),
      nO = EO(65316),
      dO = EO(65554);
    class BO {
      constructor(OO, yO) {
        var EO;
        this.classes = OO, this.distanceKey = yO, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.zt = !1, this.kR = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.kR), null === (EO = window.visualViewport) || void 0 === EO || EO.addEventListener("resize", this.kR)
      }
      bindMarker(OO) {
        const yO = this.refs.get(OO);
        if (yO) return yO;
        const EO = yO => {
          var kO;
          null === (kO = this.markers.get(OO)) || void 0 === kO || kO.stopObserving(), this.markers.delete(OO), yO && !this.zt ? (this.markers.set(OO, this.mount(yO)), this.refs.set(OO, EO)) : this.refs.delete(OO)
        };
        return this.refs.set(OO, EO), EO
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(OO) {
        this.render = OO
      }
      update(OO, yO, EO, kO, LO) {
        const zO = this.markers.get(OO);
        zO && (zO.target ??= [0, 0, 0], zO.target[0] = yO, zO.target[1] = EO, zO.target[2] = kO, this.place(zO), this.tO(zO, LO && Math.hypot(yO - LO[0], EO - LO[1], kO - LO[2])))
      }
      toggleClass(OO, yO, EO) {
        var kO;
        null === (kO = this.markers.get(OO)) || void 0 === kO || kO.root.classList.toggle(yO, EO)
      }
      dispose() {
        var OO;
        this.zt = !0, window.removeEventListener("resize", this.kR), null === (OO = window.visualViewport) || void 0 === OO || OO.removeEventListener("resize", this.kR);
        for (const yO of this.markers.values()) yO.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(OO) {
        const {
          render: yO,
          viewport: EO
        } = this;
        if (!yO || !OO.target) return;
        const kO = (50 - yO.screenBandPct.y) / 100 * EO.height,
          LO = {
            x: OO.halfSize.width + 8,
            top: OO.halfSize.height + 8,
            bottom: OO.halfSize.height + OO.labelsBelow + kO
          },
          zO = yO.projectWorldPosToViewport(OO.target),
          BO = null !== zO && void 0 !== zO ? zO : yO.projectWorldPosToScreenPos(OO.target),
          HO = (0, dO.c)({
            x: BO.x,
            y: BO.y,
            text: zO
          }, LO, EO);
        (0, nO.e)(OO.root, Math.round(100 * HO.x) / 100, Math.round(100 * HO.y) / 100)
      }
      tO(OO, yO) {
        if (null === yO) return void(null !== OO.metres && (OO.metres = null, OO.distance.textContent = ""));
        const EO = Date.now();
        (null === OO.metres || (0, kO.d)(yO, OO.metres, OO.metresShownAt)) && (OO.metres = Math.round(yO), OO.metresShownAt = EO, OO.distance.textContent = (0, LO.x)(zO.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(OO.metres)
        }))
      }
      mount(OO) {
        const yO = {
            root: OO,
            distance: OO.querySelector(`.${this.classes.distance}`),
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
          EO = OO.querySelector(`.${this.classes.labels}`),
          kO = new ResizeObserver((() => {
            yO.halfSize = {
              width: Math.max(OO.offsetWidth, EO.offsetWidth) / 2,
              height: OO.offsetHeight / 2
            }, yO.labelsBelow = EO.offsetTop + EO.offsetHeight - OO.offsetHeight, this.place(yO)
          }));
        return kO.observe(OO, {
          box: "border-box"
        }), kO.observe(EO, {
          box: "border-box"
        }), yO.stopObserving = () => {
          kO.disconnect()
        }, yO
      }
    }
  },
  65529: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => Hy
    });
    const kO = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var LO = EO(58),
      zO = EO(4114),
      nO = EO(65538),
      dO = EO(41956),
      BO = EO(41413),
      HO = EO(2158),
      QO = EO(24);
    const hO = {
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
    const VO = 32;

    function tO(OO, yO, EO, kO) {
      return {
        tag: "line",
        attrs: {
          x1: OO,
          y1: yO,
          x2: EO,
          y2: kO,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function gO(OO) {
      return {
        tag: "circle",
        attrs: {
          cx: VO,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VO,
          r: OO,
          class: "Fill"
        }
      }
    }

    function wO(OO, yO) {
      return {
        tag: "path",
        attrs: {
          d: OO,
          "stroke-width": yO
        }
      }
    }

    function bO(OO, yO, EO) {
      return {
        tag: "circle",
        attrs: {
          cx: VO,
          cy: VO,
          r: OO,
          "stroke-width": yO,
          class: EO
        }
      }
    }

    function DO(OO, yO, EO) {
      return {
        tag: "text",
        attrs: {
          x: OO,
          y: yO,
          class: "Fill Label"
        },
        text: EO
      }
    }
    const UO = {
      pistol: OO => [tO(VO, VO - OO - 5, VO, VO - OO), tO(VO - OO - 5, VO, VO - OO, VO), tO(VO + OO, VO, VO + OO + 5, VO), gO(1.4)],
      rifle: OO => [tO(VO, VO - OO - 8, VO, VO - OO), tO(VO, VO + OO, VO, VO + OO + 8), tO(VO - OO - 8, VO, VO - OO, VO), tO(VO + OO, VO, VO + OO + 8, VO), gO(1)],
      smg: OO => {
        const yO = Math.PI / 2,
          EO = [];
        for (let nO = 0; nO < 4; nO++) EO.push((LO = nO * yO + .35, zO = (nO + 1) * yO - .35, wO(`M${VO+(kO=6+OO)*Math.cos(LO)} ${VO+kO*Math.sin(LO)} A${kO} ${kO} 0 0 1 ${VO+kO*Math.cos(zO)} ${VO+kO*Math.sin(zO)}`, 2)));
        var kO, LO, zO;
        return [...EO, gO(1.4)]
      },
      shotgun: OO => [bO(OO, 3, "Ring Outline"), bO(OO, 1.5, "Ring")],
      marksman: OO => [wO(`M${26-OO/2} ${39+OO/2} L32 33 L${38+OO/2} ${39+OO/2}`, 2), tO(14 - OO, VO, 24 - OO, VO, 1.5), tO(40 + OO, VO, 50 + OO, VO, 1.5), tO(14 - OO, 30, 14 - OO, 34, 1.5), tO(50 + OO, 30, 50 + OO, 34, 1.5)],
      machineGun: OO => {
        const yO = 10 + OO,
          EO = [];
        for (const [kO, LO] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) EO.push(wO(`M${VO+kO*yO} ${VO+LO*(yO-5)} L${VO+kO*yO} ${VO+LO*yO} L${VO+kO*(yO-5)} ${VO+LO*yO}`, 2));
        return [...EO, tO(VO, 28, VO, 36, 1.5), tO(28, VO, 36, VO, 1.5)]
      },
      launcher: () => [tO(14, 30, 50, 30, 1.5), tO(VO, 24, VO, 52, 1.5), tO(28, 38, 36, 38, 1.5), tO(29, 44, 35, 44, 1.5), tO(30, 50, 34, 50, 1.5), DO(38, 40, "100"), DO(37, 46, "200"), gO(1.4, 30)],
      melee: () => [wO("M32 26 L38 32 L32 38 L26 32 Z", 1.5), gO(1.2)],
      throwable: () => [gO(1.6)]
    };

    function RO(OO) {
      let {
        tag: yO,
        attrs: EO,
        text: kO
      } = OO, LO = `<${yO}`;
      for (const [zO, nO] of Object.entries(EO)) LO += ` ${zO}="${nO}"`;
      return void 0 === kO ? `${LO}/>` : `${LO}>${kO}</${yO}>`
    }
    class KO {
      constructor(OO, yO) {
        this.api = OO, this.localPlayerId = yO, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = OO => {
          this.element = OO, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, OO && !this.enabled && (OO.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, HO.getRemInPx)()))
        }, this.tokens = [QO.l.subscribe("aimingOverlay", (OO => {
          this.sniperOverlay = "sniper" === OO
        })), QO.l.subscribe("mouseState", (OO => {
          let {
            isDown: yO
          } = OO;
          this.mouseDown = yO
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      JF(OO) {
        OO !== this.enabled && (this.enabled = OO, this.drawnVisible = null, OO || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(OO, yO) {
        var EO, kO;
        if (!this.enabled) return;
        const {
          api: LO
        } = this, zO = LO.isAlive(this.localPlayerId) && null !== (EO = null === (kO = LO.fY(this.localPlayerId)) || void 0 === kO ? void 0 : kO.name) && void 0 !== EO ? EO : null, nO = (dO = zO) && hO[dO] || null;
        var dO;
        if (this.setOwnsCrosshair(null !== nO), !this.element) return;
        const BO = LO.getHeldGunInaccuracy(),
          HO = null !== BO,
          QO = null !== nO && !this.sniperOverlay && LO.isCrosshairShown();
        if (QO !== this.drawnVisible && (this.drawnVisible = QO, this.element.style.display = QO ? "block" : "none"), !QO) return;
        const VO = HO ? function(OO) {
            return "launcher" === OO || "melee" === OO || "throwable" === OO ? "none" : "shotgun" === OO ? "cone" : "offset"
          }(nO) : "none",
          tO = null !== BO && void 0 !== BO ? BO : 0;
        "cone" === VO ? this.drawCone(nO, this.coneRadiusVh(tO, yO) * this.gapPerVh, OO) : (this.coneDrawn = !1, this.draw(nO, "none" === VO ? 2 : this.offsetGap(tO)));
        const gO = !HO && this.mouseDown;
        gO !== this.drawnPressed && (this.drawnPressed = gO, this.element.classList.toggle("Pressed", gO))
      }
      dispose() {
        for (const OO of this.tokens) QO.l.unsubscribe(OO);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(OO, yO) {
        var EO, kO;
        OO !== this.drawnFamily ? (this.drawnFamily = OO, this.drawnGap = yO, this.element.innerHTML = function(OO, yO) {
          return `<svg viewBox="0 0 64 64">${UO[OO](yO).map(RO).join("")}</svg>`
        }(OO, yO), this.shapes = Array.from(null !== (EO = null === (kO = this.element.firstElementChild) || void 0 === kO ? void 0 : kO.children) && void 0 !== EO ? EO : [])) : yO !== this.drawnGap && (this.drawnGap = yO, function(OO, yO, EO) {
          const kO = UO[yO](EO);
          for (let LO = 0; LO < kO.length; LO++)
            for (const [yO, EO] of Object.entries(kO[LO].attrs)) {
              const kO = String(EO);
              OO[LO].getAttribute(yO) !== kO && OO[LO].setAttribute(yO, kO)
            }
        }(this.shapes, OO, yO))
      }
      drawCone(OO, yO, EO) {
        OO === this.drawnFamily && this.coneDrawn ? this.shownRadius += (yO - this.shownRadius) * (1 - Math.exp(-EO / 80)) : this.shownRadius = yO, this.coneDrawn = !0, this.draw(OO, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(OO, yO) {
        if (!(yO > 0)) return 1;
        const EO = OO * dO.g / 2;
        return Math.max(50 * Math.tan(EO) / yO, 1)
      }
      offsetGap(OO) {
        const yO = 2 + ((0, BO.h)(OO) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * yO) / 2)
      }
      setOwnsCrosshair(OO) {
        OO !== this.ownsCrosshair && (this.ownsCrosshair = OO, document.body.classList.toggle("FrontlineCustomCrosshair", OO))
      }
    }
    var cO = EO(1230),
      FO = EO.n(cO),
      fO = EO(41363),
      GO = EO(38415),
      ZO = EO(1358),
      vO = EO(1759),
      JO = EO(41397),
      pO = EO(65544),
      mO = EO(65224);
    const jO = "frontlineHudChanged",
      sO = "frontlineScoreboardChanged";
    class oO {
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
      Th(OO) {
        this.wire = OO, QO.l.Bh(jO, OO, !0)
      }
      receiveScoreboard(OO) {
        const yO = "scoreboard" === OO[0] ? (0, mO.d)(OO[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: OO,
          endsAt: yO
        }, QO.l.Bh(sO, this.scoreboard, !0)
      }
    }
    var iO = EO(1265);
    const lO = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function TO(OO) {
      let {
        className: yO,
        point: EO
      } = OO;
      const [kO, LO, zO, nO, dO, BO] = EO;
      return (0, iO.jsxs)("div", {
        className: FO()(yO, `Owner-${LO||"None"}`, `Leader-${nO||"None"}`, {
          Contested: dO,
          Here: BO
        }),
        children: [(0, iO.jsx)("span", {
          className: "FrontlinePointLetter",
          children: kO
        }), (0, iO.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${zO}%`
          }
        })]
      })
    }
    const uO = (0, LO.memo)((function(OO) {
        let {
          points: yO,
          markers: EO
        } = OO;
        const {
          t: kO
        } = (0, ZO.B)();
        return yO ? (0, iO.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: yO.map((OO => {
            const [yO, , , , , , , LO] = OO;
            return (0, iO.jsxs)("div", {
              ref: EO.points.bindMarker(yO),
              className: "FrontlinePointMarker",
              children: [(0, iO.jsx)(TO, {
                className: "FrontlinePointMarkerTile",
                point: OO
              }), (0, iO.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [LO && (0, iO.jsx)("span", {
                  className: FO()("FrontlinePointMarkerHomeTurf", `Team-${LO}`),
                  children: kO("frontlineHud:homeTurf", {
                    team: kO(lO[LO])
                  })
                }), (0, iO.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, yO)
          }))
        }) : null
      })),
      qO = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      xO = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function NO(OO) {
      let {
        hud: yO,
        crosshair: EO,
        damage: kO,
        markers: LO
      } = OO;
      const zO = (0, vO.k)(jO, yO.getWire()),
        nO = (0, vO.k)(sO, yO.getScoreboard());
      return (0, iO.jsxs)(iO.Fragment, {
        children: [(0, iO.jsx)(pO.c, {
          controller: kO
        }), (0, iO.jsx)(uO, {
          points: "scoreboard" === nO.wire[0] ? nO.wire[6] : null,
          markers: LO
        }), (0, iO.jsx)(YO, {
          view: nO
        }), (0, iO.jsx)("div", {
          className: "FrontlineReticle",
          ref: EO.bindElement
        }), (0, iO.jsx)(fO.d, {
          children: (0, iO.jsx)(IO, {
            wire: zO
          })
        })]
      })
    }
    const IO = (0, LO.memo)((function(OO) {
        let {
          wire: yO
        } = OO;
        const {
          t: EO
        } = (0, ZO.B)();
        if ("capture" === yO[0]) {
          const [, OO, kO, LO, zO, nO, dO] = yO, BO = Math.round(LO / 100 * 24);
          return (0, iO.jsxs)("div", {
            className: FO()("FrontlinePlate", `Status-${kO}`, `Leader-${zO||"None"}`),
            children: [(0, iO.jsx)(PO, {}), (0, iO.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, iO.jsx)("span", {
                className: "FrontlineObjective",
                children: OO
              }), (0, iO.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, iO.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: EO("frontlineHud:objective", {
                    point: OO,
                    friendly: nO,
                    enemy: dO
                  })
                }), (0, iO.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: EO(qO[kO])
                })]
              }), (0, iO.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(LO).padStart(3, "0"), (0, iO.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, iO.jsx)(aO, {
              segments: 24,
              lit: BO
            })]
          })
        }
        if ("alert" === yO[0]) {
          const [, OO, kO, LO] = yO;
          return (0, iO.jsxs)("div", {
            className: FO()("FrontlinePlate", "FrontlineAlert", `Tone-${LO}`),
            children: [(0, iO.jsx)(PO, {}), (0, iO.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: EO(xO[OO])
            }), (0, iO.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: kO
            })]
          })
        }
        return null
      })),
      YO = (0, LO.memo)((function(OO) {
        let {
          view: yO
        } = OO;
        const {
          t: EO
        } = (0, ZO.B)(), kO = (0, LO.useRef)(null), zO = function(OO, yO) {
          const [EO, kO] = (0, LO.useState)(!1);
          return (0, LO.useLayoutEffect)((() => {
            const yO = OO.current;
            if (!yO) return;
            const EO = document.querySelector(`.${GO.r}`),
              LO = document.querySelector(`.${GO.s}`),
              zO = () => {
                var OO;
                const zO = yO.querySelector(".FrontlineTeamTrack"),
                  nO = (0, HO.getRemInPx)(),
                  dO = yO.getBoundingClientRect().width - 2 * (null !== (OO = null === zO || void 0 === zO ? void 0 : zO.getBoundingClientRect().width) && void 0 !== OO ? OO : 0),
                  BO = window.innerWidth / 2,
                  QO = EO ? EO.getBoundingClientRect().right : 0,
                  hO = LO ? LO.getBoundingClientRect().left : window.innerWidth,
                  VO = Math.min(BO - QO, hO - BO) - GO.n - dO / 2,
                  tO = VO < 6 * nO,
                  gO = tO ? (window.innerWidth - dO) / 2 - GO.n : VO;
                yO.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(gO,14*nO)))}px`), kO(tO)
              };
            zO();
            const nO = new ResizeObserver(zO);
            for (const OO of [yO, EO, LO]) OO && nO.observe(OO);
            return window.addEventListener("resize", zO), () => {
              nO.disconnect(), window.removeEventListener("resize", zO)
            }
          }), [OO, yO]), EO
        }(kO, "scoreboard" === yO.wire[0]);
        if ("scoreboard" !== yO.wire[0]) return null;
        const [, nO, dO, BO, QO, , hO] = yO.wire, VO = "Red" === nO ? "Blue" : "Red";
        return (0, iO.jsxs)("div", {
          className: FO()("FrontlineScoreboardContainer", {
            Below: zO
          }),
          children: [(0, iO.jsxs)("div", {
            ref: kO,
            className: "FrontlineScoreboard",
            children: [(0, iO.jsx)(PO, {}), (0, iO.jsx)(XO, {
              team: nO,
              tickets: dO,
              goal: QO,
              side: "Friendly"
            }), (0, iO.jsx)("div", {
              className: "FrontlinePoints",
              children: hO.map((OO => (0, iO.jsx)(TO, {
                className: "FrontlinePoint",
                point: OO
              }, OO[0])))
            }), (0, iO.jsx)(XO, {
              team: VO,
              tickets: BO,
              goal: QO,
              side: "Enemy"
            })]
          }), (0, iO.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, iO.jsx)(CO, {
              endsAt: yO.endsAt
            }), (0, iO.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: EO("frontlineHud:ticketGoal", {
                goal: QO
              })
            })]
          })]
        })
      }));

    function XO(OO) {
      let {
        team: yO,
        tickets: EO,
        goal: kO,
        side: LO
      } = OO;
      const {
        t: zO
      } = (0, ZO.B)(), nO = String(EO).padStart(3, "0"), dO = nO.search(/[1-9]/), BO = -1 === dO ? nO : nO.slice(0, dO), HO = Math.min(20, Math.floor(EO / kO * 20));
      return (0, iO.jsxs)("div", {
        className: FO()("FrontlineTeamScore", LO, `Team-${yO}`),
        children: [(0, iO.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, iO.jsx)("span", {
            className: "Lead",
            children: BO
          }), -1 !== dO && nO.slice(dO)]
        }), (0, iO.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, iO.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: zO(lO[yO])
          }), (0, iO.jsx)(aO, {
            segments: 20,
            lit: HO
          })]
        })]
      })
    }

    function aO(OO) {
      let {
        segments: yO,
        lit: EO
      } = OO;
      return (0, iO.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: yO
        }, ((OO, yO) => (0, iO.jsx)("i", {
          className: FO()({
            Lit: yO < EO
          })
        }, yO)))
      })
    }

    function CO(OO) {
      let {
        endsAt: yO
      } = OO;
      const EO = (0, JO.j)(yO);
      return (0, iO.jsx)("div", {
        className: FO()("FrontlineClock", {
          Urgent: EO <= 60
        }),
        children: (0, JO.e)(EO)
      })
    }

    function PO() {
      return (0, iO.jsxs)(iO.Fragment, {
        children: [(0, iO.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, iO.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var rO = EO(65550);
    class WO {
      constructor(OO) {
        this.hud = OO, this.points = new rO.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(OO, yO) {
        this.points.setRender(OO);
        const EO = this.hud.getScoreboard().wire;
        if ("scoreboard" === EO[0] && this.points.hasMarkers())
          for (const [kO, , , , , , LO] of EO[6]) LO && this.points.update(kO, LO[0], LO[1] + 2.5, LO[2], yO)
      }
    }
    var AO = EO(8931),
      eO = EO(4618);
    const SO = "frontlineRoundEndChanged";
    class MO {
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
      Th(OO) {
        const yO = "roundEnd" === OO[0] ? performance.now() + OO[5] : 0;
        this.view = {
          wire: OO,
          key: this.view.key + 1,
          endsAt: yO
        }, QO.l.Bh(SO, this.view, !0)
      }
    }
    var Oy = EO(3852);
    const yy = (0, LO.lazy)((() => (0, eO.e)(Promise.all([EO.e(308), EO.e(275)]).then((() => EO(67691))), (OO => OO.FrontlineMvpLineup)))),
      Ey = [4800, 4e3, 3200],
      ky = [1, 0, 2],
      Ly = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      zy = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function ny(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, vO.k)(SO, yO.getView()),
        kO = (0, JO.h)(EO.endsAt);
      return "roundEnd" !== EO.wire[0] || 1e3 * kO < -2e3 ? null : (0, iO.jsx)(dy, {
        wire: EO.wire,
        secondsLeft: Math.max(0, Math.ceil(kO))
      }, EO.key)
    }
    const dy = (0, LO.memo)((function(OO) {
      let {
        wire: yO,
        secondsLeft: EO
      } = OO;
      const {
        t: zO
      } = (0, ZO.B)();
      (0, LO.useEffect)((() => (0, Oy.f)()), []);
      const [, nO, dO, BO, HO, , QO, hO] = yO, VO = (0, LO.useMemo)((() => ky.filter((OO => OO < hO.length))), [hO]), tO = (0, LO.useMemo)((() => VO.map((OO => {
        const [, , , , , yO, EO] = hO[OO];
        return {
          cosmetics: kO.map(((OO, EO) => [OO, yO[EO]])),
          size: 0 === OO ? 1.15 : .85,
          heldGun: {
            name: EO,
            aimed: 0 === OO
          },
          showAfterMs: Ey[OO]
        }
      }))), [hO, VO]);
      return (0, iO.jsxs)("div", {
        className: FO()("FrontlineRoundEnd", `Result-${nO}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, iO.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, iO.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, iO.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, iO.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, iO.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (gO = zO(Ly[nO]), /\p{Script=Arabic}/u.test(gO) ? [gO] : (0, AO.b)(gO)).map(((OO, yO) => (0, iO.jsx)("span", {
              style: {
                "--letter": yO
              },
              children: OO
            }, yO)))]
          }), (0, iO.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [dO && "victory" === nO && (0, iO.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: zO("frontlineRoundEnd:comeback")
            }), (0, iO.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, iO.jsx)("b", {
                className: "Friendly",
                children: BO
              }), " \u2013 ", (0, iO.jsx)("b", {
                className: "Enemy",
                children: HO
              })]
            })]
          })]
        }), VO.length > 0 && (0, iO.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": VO.length
          },
          children: [(0, iO.jsx)(LO.Suspense, {
            fallback: null,
            children: (0, iO.jsx)(yy, {
              className: "FrontlineRoundEndLineup",
              players: tO
            })
          }), VO.map((OO => (0, iO.jsx)(By, {
            mvp: hO[OO],
            place: OO
          }, OO)))]
        }), (0, iO.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: zO("frontlineRoundEnd:nextFront", {
            map: QO,
            seconds: String(EO)
          })
        })]
      });
      var gO
    }));

    function By(OO) {
      let {
        mvp: yO,
        place: EO
      } = OO;
      const {
        t: kO
      } = (0, ZO.B)(), [LO, zO, nO, dO, BO] = yO, [HO, QO] = kO(function(OO, yO) {
        return 1 === yO && "damage" !== OO ? `frontlineRoundEnd:${OO}One` : `frontlineRoundEnd:${OO}`
      }(nO, dO), {
        name: "\0",
        count: dO.toLocaleString()
      }).split("\0");
      return (0, iO.jsxs)("div", {
        className: FO()("FrontlineMvpCard", `Place-${EO+1}`, `Team-${zO}`),
        style: {
          "--revealMs": `${Ey[EO]}ms`
        },
        children: [(0, iO.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, iO.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, iO.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: kO(zy[EO])
        }), (0, iO.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [HO, (0, iO.jsx)("span", {
            className: "FrontlineMvpName",
            children: LO
          }), QO]
        }), (0, iO.jsx)("div", {
          className: "FrontlineMvpKit",
          children: BO
        })]
      })
    }
    const Hy = function(OO, yO, EO, kO) {
      let {
        localPlayerId: dO
      } = kO;
      const BO = new oO,
        HO = new MO;
      let QO = null,
        hO = null,
        VO = null,
        tO = null,
        gO = null,
        wO = [!1, !1];
      const bO = () => {
        var OO, yO;
        const [EO, kO] = wO;
        null === (OO = hO) || void 0 === OO || OO.JF(!EO), null === (yO = VO) || void 0 === yO || yO.JF(!kO)
      };
      return {
        onCreate: OO => {
          QO = OO, hO = new KO(OO, dO), VO = new nO.c(OO, dO), tO = new WO(BO), bO(), gO = (0, zO.S)((0, LO.createElement)(LO.Fragment, null, (0, LO.createElement)(NO, {
            hud: BO,
            crosshair: hO,
            damage: VO,
            markers: tO
          }), (0, LO.createElement)(ny, {
            controller: HO
          })))
        },
        onClose: () => {
          var OO, yO, EO, kO;
          null === (OO = gO) || void 0 === OO || OO(), null === (yO = hO) || void 0 === yO || yO.dispose(), hO = null, null === (EO = VO) || void 0 === EO || EO.dispose(), VO = null, null === (kO = tO) || void 0 === kO || kO.points.dispose(), tO = null, QO = null
        },
        onAfterRender: (OO, yO) => {
          var EO, kO, LO, zO, nO;
          null === (EO = hO) || void 0 === EO || EO.frame(OO, yO.tanHalfFovY), null === (kO = VO) || void 0 === kO || kO.frame(yO.cameraHeading), null === (LO = tO) || void 0 === LO || LO.frame(yO, null !== (zO = null === (nO = QO) || void 0 === nO ? void 0 : nO.getPositionView(dO)) && void 0 !== zO ? zO : null)
        },
        onReceivedMessageFromServer: (OO, yO) => {
          "frontlineHud" === OO ? BO.Th(yO) : "frontlineScoreboard" === OO ? BO.receiveScoreboard(yO) : "frontlineRoundEnd" === OO ? HO.Th(yO) : "frontlinePrefs" === OO && (wO = yO, bO())
        }
      }
    }
  },
  40989: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      f: () => zO
    });
    var kO = EO(58);
    class LO {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(OO) {
        if (OO !== this.value) {
          this.value = OO;
          for (const OO of this.listeners) OO()
        }
      }
      claim(OO) {
        return this.set(OO), () => {
          this.value === OO && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function zO(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }
  },
  8931: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO
    });
    const kO = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function LO(OO) {
      return null === kO ? Array.from(OO) : Array.from(kO.segment(OO), (OO => {
        let {
          segment: yO
        } = OO;
        return yO
      }))
    }
  },
  65316: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO
    });
    const kO = new WeakMap;

    function LO(OO) {
      let yO = kO.get(OO);
      return yO || (yO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, kO.set(OO, yO)), yO
    }

    function zO(OO, yO) {
      const EO = LO(OO);
      EO.hidden !== yO && (EO.hidden = yO, OO.hidden = yO)
    }

    function nO(OO, yO, EO) {
      const kO = LO(OO);
      kO.x === yO && kO.y === EO || (kO.x = yO, kO.y = EO, OO.style.translate = `${yO}vw ${EO}vh`)
    }
  },
  41987: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    const kO = {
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
for (const OO in modules) Object.freeze(modules[OO]);