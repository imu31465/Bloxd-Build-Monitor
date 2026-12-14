export const id = 21;
export const ids = [21];
export const modules = {
  41701: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY,
      g: () => eY,
      j: () => CY,
      n: () => GY,
      p: () => fY,
      t: () => DY,
      x: () => KY
    });
    var lY = bY(38365),
      HY = bY(4196),
      vY = bY(4204),
      qY = bY(11844),
      BY = bY(1897),
      VY = bY(41315),
      yY = bY(64),
      pY = bY(84),
      ZY = bY(1418);

    function fY() {
      var YY;
      return (0, BY.f)(HY.g, (0, HY.I)()), (0, ZY.jsx)(ZY.Fragment, {
        children: null === (YY = (0, HY.I)()) || void 0 === YY ? void 0 : YY.content
      })
    }

    function CY(YY) {
      var QY;
      let {
        show: bY
      } = YY;
      (0, BY.f)(HY.g, (0, HY.I)());
      const VY = null === (QY = (0, HY.I)()) || void 0 === QY ? void 0 : QY.menu;
      return (0, yY.useEffect)((() => {
        var YY;
        bY || (null === VY || void 0 === VY || null === (YY = VY.onClose) || void 0 === YY || YY.call(VY), (0, vY.l)())
      }), [bY, VY]), (0, yY.useEffect)((() => bY ? (0, qY.f)(vY.v, vY.e) : void 0), [bY]), (0, ZY.jsx)(lY.b, {
        showing: bY,
        globallyUniqueKey: "clientGameMenu",
        children: null === VY || void 0 === VY ? void 0 : VY.content
      })
    }
    const oY = new Map;

    function FY(YY) {
      let QY = oY.get(YY);
      return QY || (QY = new VY.e, oY.set(YY, QY)), QY
    }

    function xY(YY) {
      let {
        placement: QY = "bottom"
      } = YY;
      const bY = (0, yY.useRef)(null);
      return (0, yY.useLayoutEffect)((() => FY(QY).claim(bY.current)), [QY]), (0, ZY.jsx)("div", {
        ref: bY,
        id: `clientGameHud-${QY}`,
        style: {
          display: "contents"
        }
      })
    }

    function KY(YY) {
      return (0, VY.h)(FY(YY))
    }

    function eY(YY) {
      let {
        children: QY,
        placement: bY = "bottom"
      } = YY;
      const lY = KY(bY);
      return lY ? (0, pY.createPortal)(QY, lY) : null
    }
    const DY = new VY.e;

    function GY() {
      const YY = (0, VY.h)(DY);
      return (0, ZY.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === YY ? void 0 : {
          "--top-hud-floor": `${YY}px`
        },
        children: (0, ZY.jsx)(xY, {
          placement: "topCentre"
        })
      })
    }
  },
  41727: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      e: () => HY,
      f: () => vY
    });
    var lY = bY(64);

    function HY(YY) {
      return BY(YY, VY)
    }

    function vY(YY) {
      return BY(YY, yY)
    }

    function qY(YY) {
      return `${Math.floor(YY/60)}:${String(YY%60).padStart(2,"0")}`
    }

    function BY(YY, QY) {
      const [, bY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        if (0 === YY) return;
        const lY = window.setInterval((() => {
          const lY = QY(YY);
          bY((QY => (null === QY || void 0 === QY ? void 0 : QY.endsAt) === YY && QY.value === lY ? QY : {
            endsAt: YY,
            value: lY
          }))
        }), 250);
        return () => {
          window.clearInterval(lY)
        }
      }), [YY, QY]), QY(YY)
    }

    function VY(YY) {
      return (YY - performance.now()) / 1e3
    }

    function yY(YY) {
      return Math.max(0, Math.ceil(VY(YY)))
    }
  },
  41759: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    const lY = [{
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

    function HY(YY, QY, bY) {
      const HY = Math.abs(YY - QY),
        vY = Date.now() - bY;
      for (const qY of lY)
        if (YY < qY.maxDist) return HY >= qY.hardUpdateDist || vY > qY.timeBetweenSoftChecks && HY >= qY.softUpdateDist;
      return !1
    }
  },
  11844: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => HY
    });
    let lY = null;
    const HY = function(YY) {
        const QY = {
          cycle: YY,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return lY = QY, () => {
          lY === QY && (lY = null)
        }
      },
      vY = () => {
        var YY;
        return null !== (YY = lY) && void 0 !== YY && YY.canCycle() ? lY.cycle : null
      }
  },
  65978: (YY, QY, bY) => {
    function lY(YY, QY, bY) {
      var lY;
      const {
        width: HY,
        height: vY
      } = bY, qY = null !== (lY = YY.text) && void 0 !== lY ? lY : YY, BY = (qY.x / 100 - .5) * HY, VY = (qY.y / 100 - .5) * vY, yY = HY / 2 - QY.x;
      if (null !== YY.text && Math.abs(BY) <= yY && VY >= QY.top - vY / 2 && VY <= vY / 2 - QY.bottom) return {
        x: qY.x,
        y: qY.y
      };
      const pY = Math.min(0 === BY ? 1 / 0 : yY / Math.abs(BY), VY > 0 ? (vY / 2 - QY.bottom) / VY : VY < 0 ? (QY.top - vY / 2) / VY : 1 / 0);
      return !Number.isFinite(pY) || pY < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + BY * pY / HY * 100,
        y: 50 + VY * pY / vY * 100
      }
    }
    bY.d(QY, {
      e: () => lY
    })
  },
  65649: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    const lY = 1e3;

    function HY(YY, QY) {
      const bY = performance.now() + YY;
      return 0 !== QY && Math.abs(bY - QY) < lY ? QY : bY
    }
  },
  65973: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY
    });
    var lY = bY(41759),
      HY = bY(1517),
      vY = bY(1561),
      qY = bY(65734),
      BY = bY(65978);
    class VY {
      constructor(YY, QY) {
        var bY;
        this.classes = YY, this.distanceKey = QY, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Sf = !1, this.WK = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.WK), null === (bY = window.visualViewport) || void 0 === bY || bY.addEventListener("resize", this.WK)
      }
      bindMarker(YY) {
        const QY = this.refs.get(YY);
        if (QY) return QY;
        const bY = QY => {
          var lY;
          null === (lY = this.markers.get(YY)) || void 0 === lY || lY.stopObserving(), this.markers.delete(YY), QY && !this.Sf ? (this.markers.set(YY, this.mount(QY)), this.refs.set(YY, bY)) : this.refs.delete(YY)
        };
        return this.refs.set(YY, bY), bY
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(YY) {
        this.render = YY
      }
      update(YY, QY, bY, lY, HY) {
        const vY = this.markers.get(YY);
        vY && (vY.target ??= [0, 0, 0], vY.target[0] = QY, vY.target[1] = bY, vY.target[2] = lY, this.place(vY), this.CY(vY, HY && Math.hypot(QY - HY[0], bY - HY[1], lY - HY[2])))
      }
      toggleClass(YY, QY, bY) {
        var lY;
        null === (lY = this.markers.get(YY)) || void 0 === lY || lY.root.classList.toggle(QY, bY)
      }
      dispose() {
        var YY;
        this.Sf = !0, window.removeEventListener("resize", this.WK), null === (YY = window.visualViewport) || void 0 === YY || YY.removeEventListener("resize", this.WK);
        for (const QY of this.markers.values()) QY.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(YY) {
        const {
          render: QY,
          viewport: bY
        } = this;
        if (!QY || !YY.target) return;
        const lY = (50 - QY.screenBandPct.y) / 100 * bY.height,
          HY = {
            x: YY.halfSize.width + 8,
            top: YY.halfSize.height + 8,
            bottom: YY.halfSize.height + YY.labelsBelow + lY
          },
          vY = QY.projectWorldPosToViewport(YY.target),
          VY = null !== vY && void 0 !== vY ? vY : QY.projectWorldPosToScreenPos(YY.target),
          yY = (0, BY.e)({
            x: VY.x,
            y: VY.y,
            text: vY
          }, HY, bY);
        (0, qY.e)(YY.root, Math.round(100 * yY.x) / 100, Math.round(100 * yY.y) / 100)
      }
      CY(YY, QY) {
        if (null === QY) return void(null !== YY.metres && (YY.metres = null, YY.distance.textContent = ""));
        const bY = Date.now();
        (null === YY.metres || (0, lY.d)(QY, YY.metres, YY.metresShownAt)) && (YY.metres = Math.round(QY), YY.metresShownAt = bY, YY.distance.textContent = (0, HY.w)(vY.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(YY.metres)
        }))
      }
      mount(YY) {
        const QY = {
            root: YY,
            distance: YY.querySelector(`.${this.classes.distance}`),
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
          bY = YY.querySelector(`.${this.classes.labels}`),
          lY = new ResizeObserver((() => {
            QY.halfSize = {
              width: Math.max(YY.offsetWidth, bY.offsetWidth) / 2,
              height: YY.offsetHeight / 2
            }, QY.labelsBelow = bY.offsetTop + bY.offsetHeight - YY.offsetHeight, this.place(QY)
          }));
        return lY.observe(YY, {
          box: "border-box"
        }), lY.observe(bY, {
          box: "border-box"
        }), QY.stopObserving = () => {
          lY.disconnect()
        }, QY
      }
    }
  },
  65960: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => yQ
    });
    const lY = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var HY = bY(64),
      vY = bY(4196),
      qY = bY(65966),
      BY = bY(42321),
      VY = bY(41737),
      yY = bY(2297),
      pY = bY(18);
    const ZY = {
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
    const fY = 32;

    function CY(YY, QY, bY, lY) {
      return {
        tag: "line",
        attrs: {
          x1: YY,
          y1: QY,
          x2: bY,
          y2: lY,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function oY(YY) {
      return {
        tag: "circle",
        attrs: {
          cx: fY,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fY,
          r: YY,
          class: "Fill"
        }
      }
    }

    function FY(YY, QY) {
      return {
        tag: "path",
        attrs: {
          d: YY,
          "stroke-width": QY
        }
      }
    }

    function xY(YY, QY, bY) {
      return {
        tag: "circle",
        attrs: {
          cx: fY,
          cy: fY,
          r: YY,
          "stroke-width": QY,
          class: bY
        }
      }
    }

    function KY(YY, QY, bY) {
      return {
        tag: "text",
        attrs: {
          x: YY,
          y: QY,
          class: "Fill Label"
        },
        text: bY
      }
    }
    const eY = {
      pistol: YY => [CY(fY, fY - YY - 5, fY, fY - YY), CY(fY - YY - 5, fY, fY - YY, fY), CY(fY + YY, fY, fY + YY + 5, fY), oY(1.4)],
      rifle: YY => [CY(fY, fY - YY - 8, fY, fY - YY), CY(fY, fY + YY, fY, fY + YY + 8), CY(fY - YY - 8, fY, fY - YY, fY), CY(fY + YY, fY, fY + YY + 8, fY), oY(1)],
      smg: YY => {
        const QY = Math.PI / 2,
          bY = [];
        for (let qY = 0; qY < 4; qY++) bY.push((HY = qY * QY + .35, vY = (qY + 1) * QY - .35, FY(`M${fY+(lY=6+YY)*Math.cos(HY)} ${fY+lY*Math.sin(HY)} A${lY} ${lY} 0 0 1 ${fY+lY*Math.cos(vY)} ${fY+lY*Math.sin(vY)}`, 2)));
        var lY, HY, vY;
        return [...bY, oY(1.4)]
      },
      shotgun: YY => [xY(YY, 3, "Ring Outline"), xY(YY, 1.5, "Ring")],
      marksman: YY => [FY(`M${26-YY/2} ${39+YY/2} L32 33 L${38+YY/2} ${39+YY/2}`, 2), CY(14 - YY, fY, 24 - YY, fY, 1.5), CY(40 + YY, fY, 50 + YY, fY, 1.5), CY(14 - YY, 30, 14 - YY, 34, 1.5), CY(50 + YY, 30, 50 + YY, 34, 1.5)],
      machineGun: YY => {
        const QY = 10 + YY,
          bY = [];
        for (const [lY, HY] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) bY.push(FY(`M${fY+lY*QY} ${fY+HY*(QY-5)} L${fY+lY*QY} ${fY+HY*QY} L${fY+lY*(QY-5)} ${fY+HY*QY}`, 2));
        return [...bY, CY(fY, 28, fY, 36, 1.5), CY(28, fY, 36, fY, 1.5)]
      },
      launcher: () => [CY(14, 30, 50, 30, 1.5), CY(fY, 24, fY, 52, 1.5), CY(28, 38, 36, 38, 1.5), CY(29, 44, 35, 44, 1.5), CY(30, 50, 34, 50, 1.5), KY(38, 40, "100"), KY(37, 46, "200"), oY(1.4, 30)],
      melee: () => [FY("M32 26 L38 32 L32 38 L26 32 Z", 1.5), oY(1.2)],
      throwable: () => [oY(1.6)]
    };

    function DY(YY) {
      let {
        tag: QY,
        attrs: bY,
        text: lY
      } = YY, HY = `<${QY}`;
      for (const [vY, qY] of Object.entries(bY)) HY += ` ${vY}="${qY}"`;
      return void 0 === lY ? `${HY}/>` : `${HY}>${lY}</${QY}>`
    }
    class GY {
      constructor(YY, QY) {
        this.api = YY, this.localPlayerId = QY, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = YY => {
          this.element = YY, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, YY && !this.enabled && (YY.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, yY.getRemInPx)()))
        }, this.tokens = [pY.n.subscribe("aimingOverlay", (YY => {
          this.sniperOverlay = "sniper" === YY
        })), pY.n.subscribe("mouseState", (YY => {
          let {
            isDown: QY
          } = YY;
          this.mouseDown = QY
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      sG(YY) {
        YY !== this.enabled && (this.enabled = YY, this.drawnVisible = null, YY || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(YY, QY) {
        var bY, lY;
        if (!this.enabled) return;
        const {
          api: HY
        } = this, vY = HY.isAlive(this.localPlayerId) && null !== (bY = null === (lY = HY.wR(this.localPlayerId)) || void 0 === lY ? void 0 : lY.name) && void 0 !== bY ? bY : null, qY = (BY = vY) && ZY[BY] || null;
        var BY;
        if (this.setOwnsCrosshair(null !== qY), !this.element) return;
        const VY = HY.getHeldGunInaccuracy(),
          yY = null !== VY,
          pY = null !== qY && !this.sniperOverlay && HY.isCrosshairShown();
        if (pY !== this.drawnVisible && (this.drawnVisible = pY, this.element.style.display = pY ? "block" : "none"), !pY) return;
        const fY = yY ? function(YY) {
            return "launcher" === YY || "melee" === YY || "throwable" === YY ? "none" : "shotgun" === YY ? "cone" : "offset"
          }(qY) : "none",
          CY = null !== VY && void 0 !== VY ? VY : 0;
        "cone" === fY ? this.drawCone(qY, this.coneRadiusVh(CY, QY) * this.gapPerVh, YY) : (this.coneDrawn = !1, this.draw(qY, "none" === fY ? 2 : this.offsetGap(CY)));
        const oY = !yY && this.mouseDown;
        oY !== this.drawnPressed && (this.drawnPressed = oY, this.element.classList.toggle("Pressed", oY))
      }
      dispose() {
        for (const YY of this.tokens) pY.n.unsubscribe(YY);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(YY, QY) {
        var bY, lY;
        YY !== this.drawnFamily ? (this.drawnFamily = YY, this.drawnGap = QY, this.element.innerHTML = function(YY, QY) {
          return `<svg viewBox="0 0 64 64">${eY[YY](QY).map(DY).join("")}</svg>`
        }(YY, QY), this.shapes = Array.from(null !== (bY = null === (lY = this.element.firstElementChild) || void 0 === lY ? void 0 : lY.children) && void 0 !== bY ? bY : [])) : QY !== this.drawnGap && (this.drawnGap = QY, function(YY, QY, bY) {
          const lY = eY[QY](bY);
          for (let HY = 0; HY < lY.length; HY++)
            for (const [QY, bY] of Object.entries(lY[HY].attrs)) {
              const lY = String(bY);
              YY[HY].getAttribute(QY) !== lY && YY[HY].setAttribute(QY, lY)
            }
        }(this.shapes, YY, QY))
      }
      drawCone(YY, QY, bY) {
        YY === this.drawnFamily && this.coneDrawn ? this.shownRadius += (QY - this.shownRadius) * (1 - Math.exp(-bY / 80)) : this.shownRadius = QY, this.coneDrawn = !0, this.draw(YY, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(YY, QY) {
        if (!(QY > 0)) return 1;
        const bY = YY * BY.h / 2;
        return Math.max(50 * Math.tan(bY) / QY, 1)
      }
      offsetGap(YY) {
        const QY = 2 + ((0, VY.f)(YY) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * QY) / 2)
      }
      setOwnsCrosshair(YY) {
        YY !== this.ownsCrosshair && (this.ownsCrosshair = YY, document.body.classList.toggle("FrontlineCustomCrosshair", YY))
      }
    }
    var AY = bY(1391),
      LY = bY.n(AY),
      mY = bY(41701),
      PY = bY(38720),
      rY = bY(1517),
      jY = bY(1897),
      cY = bY(41727),
      hY = bY(65971),
      wY = bY(65649);
    const dY = "frontlineHudChanged",
      gY = "frontlineScoreboardChanged";
    class zY {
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
      eZ(YY) {
        this.wire = YY, pY.n.Rp(dY, YY, !0)
      }
      receiveScoreboard(YY) {
        const QY = "scoreboard" === YY[0] ? (0, wY.e)(YY[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: YY,
          endsAt: QY
        }, pY.n.Rp(gY, this.scoreboard, !0)
      }
    }
    var iY = bY(1418);
    const uY = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function OY(YY) {
      let {
        className: QY,
        point: bY
      } = YY;
      const [lY, HY, vY, qY, BY, VY] = bY;
      return (0, iY.jsxs)("div", {
        className: LY()(QY, `Owner-${HY||"None"}`, `Leader-${qY||"None"}`, {
          Contested: BY,
          Here: VY
        }),
        children: [(0, iY.jsx)("span", {
          className: "FrontlinePointLetter",
          children: lY
        }), (0, iY.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${vY}%`
          }
        })]
      })
    }
    const WY = (0, HY.memo)((function(YY) {
        let {
          points: QY,
          markers: bY
        } = YY;
        const {
          t: lY
        } = (0, rY.B)();
        return QY ? (0, iY.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: QY.map((YY => {
            const [QY, , , , , , , HY] = YY;
            return (0, iY.jsxs)("div", {
              ref: bY.points.bindMarker(QY),
              className: "FrontlinePointMarker",
              children: [(0, iY.jsx)(OY, {
                className: "FrontlinePointMarkerTile",
                point: YY
              }), (0, iY.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [HY && (0, iY.jsx)("span", {
                  className: LY()("FrontlinePointMarkerHomeTurf", `Team-${HY}`),
                  children: lY("frontlineHud:homeTurf", {
                    team: lY(uY[HY])
                  })
                }), (0, iY.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, QY)
          }))
        }) : null
      })),
      tY = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      EY = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function UY(YY) {
      let {
        hud: QY,
        crosshair: bY,
        damage: lY,
        markers: HY
      } = YY;
      const vY = (0, jY.f)(dY, QY.getWire()),
        qY = (0, jY.f)(gY, QY.getScoreboard());
      return (0, iY.jsxs)(iY.Fragment, {
        children: [(0, iY.jsx)(hY.c, {
          controller: lY
        }), (0, iY.jsx)(WY, {
          points: "scoreboard" === qY.wire[0] ? qY.wire[6] : null,
          markers: HY
        }), (0, iY.jsx)(IY, {
          view: qY
        }), (0, iY.jsx)("div", {
          className: "FrontlineReticle",
          ref: bY.bindElement
        }), (0, iY.jsx)(mY.g, {
          children: (0, iY.jsx)(NY, {
            wire: vY
          })
        })]
      })
    }
    const NY = (0, HY.memo)((function(YY) {
        let {
          wire: QY
        } = YY;
        const {
          t: bY
        } = (0, rY.B)();
        if ("capture" === QY[0]) {
          const [, YY, lY, HY, vY, qY, BY] = QY, VY = Math.round(HY / 100 * 24);
          return (0, iY.jsxs)("div", {
            className: LY()("FrontlinePlate", `Status-${lY}`, `Leader-${vY||"None"}`),
            children: [(0, iY.jsx)(aY, {}), (0, iY.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, iY.jsx)("span", {
                className: "FrontlineObjective",
                children: YY
              }), (0, iY.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, iY.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: bY("frontlineHud:objective", {
                    point: YY,
                    friendly: qY,
                    enemy: BY
                  })
                }), (0, iY.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: bY(tY[lY])
                })]
              }), (0, iY.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(HY).padStart(3, "0"), (0, iY.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, iY.jsx)(nY, {
              segments: 24,
              lit: VY
            })]
          })
        }
        if ("alert" === QY[0]) {
          const [, YY, lY, HY] = QY;
          return (0, iY.jsxs)("div", {
            className: LY()("FrontlinePlate", "FrontlineAlert", `Tone-${HY}`),
            children: [(0, iY.jsx)(aY, {}), (0, iY.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: bY(EY[YY])
            }), (0, iY.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: lY
            })]
          })
        }
        return null
      })),
      IY = (0, HY.memo)((function(YY) {
        let {
          view: QY
        } = YY;
        const {
          t: bY
        } = (0, rY.B)(), lY = (0, HY.useRef)(null), vY = function(YY, QY) {
          const [bY, lY] = (0, HY.useState)(!1);
          return (0, HY.useLayoutEffect)((() => {
            const QY = YY.current;
            if (!QY) return;
            const bY = document.querySelector(`.${PY.t}`),
              HY = document.querySelector(`.${PY.x}`),
              vY = () => {
                var YY;
                const vY = QY.querySelector(".FrontlineTeamTrack"),
                  qY = (0, yY.getRemInPx)(),
                  BY = QY.getBoundingClientRect().width - 2 * (null !== (YY = null === vY || void 0 === vY ? void 0 : vY.getBoundingClientRect().width) && void 0 !== YY ? YY : 0),
                  VY = window.innerWidth / 2,
                  pY = bY ? bY.getBoundingClientRect().right : 0,
                  ZY = HY ? HY.getBoundingClientRect().left : window.innerWidth,
                  fY = Math.min(VY - pY, ZY - VY) - PY.p - BY / 2,
                  CY = fY < 6 * qY,
                  oY = CY ? (window.innerWidth - BY) / 2 - PY.p : fY;
                QY.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(oY,14*qY)))}px`), lY(CY)
              };
            vY();
            const qY = new ResizeObserver(vY);
            for (const YY of [QY, bY, HY]) YY && qY.observe(YY);
            return window.addEventListener("resize", vY), () => {
              qY.disconnect(), window.removeEventListener("resize", vY)
            }
          }), [YY, QY]), bY
        }(lY, "scoreboard" === QY.wire[0]);
        if ("scoreboard" !== QY.wire[0]) return null;
        const [, qY, BY, VY, pY, , ZY] = QY.wire, fY = "Red" === qY ? "Blue" : "Red";
        return (0, iY.jsxs)("div", {
          className: LY()("FrontlineScoreboardContainer", {
            Below: vY
          }),
          children: [(0, iY.jsxs)("div", {
            ref: lY,
            className: "FrontlineScoreboard",
            children: [(0, iY.jsx)(aY, {}), (0, iY.jsx)(sY, {
              team: qY,
              tickets: BY,
              goal: pY,
              side: "Friendly"
            }), (0, iY.jsx)("div", {
              className: "FrontlinePoints",
              children: ZY.map((YY => (0, iY.jsx)(OY, {
                className: "FrontlinePoint",
                point: YY
              }, YY[0])))
            }), (0, iY.jsx)(sY, {
              team: fY,
              tickets: VY,
              goal: pY,
              side: "Enemy"
            })]
          }), (0, iY.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, iY.jsx)(MY, {
              endsAt: QY.endsAt
            }), (0, iY.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: bY("frontlineHud:ticketGoal", {
                goal: pY
              })
            })]
          })]
        })
      }));

    function sY(YY) {
      let {
        team: QY,
        tickets: bY,
        goal: lY,
        side: HY
      } = YY;
      const {
        t: vY
      } = (0, rY.B)(), qY = String(bY).padStart(3, "0"), BY = qY.search(/[1-9]/), VY = -1 === BY ? qY : qY.slice(0, BY), yY = Math.min(20, Math.floor(bY / lY * 20));
      return (0, iY.jsxs)("div", {
        className: LY()("FrontlineTeamScore", HY, `Team-${QY}`),
        children: [(0, iY.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, iY.jsx)("span", {
            className: "Lead",
            children: VY
          }), -1 !== BY && qY.slice(BY)]
        }), (0, iY.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, iY.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: vY(uY[QY])
          }), (0, iY.jsx)(nY, {
            segments: 20,
            lit: yY
          })]
        })]
      })
    }

    function nY(YY) {
      let {
        segments: QY,
        lit: bY
      } = YY;
      return (0, iY.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: QY
        }, ((YY, QY) => (0, iY.jsx)("i", {
          className: LY()({
            Lit: QY < bY
          })
        }, QY)))
      })
    }

    function MY(YY) {
      let {
        endsAt: QY
      } = YY;
      const bY = (0, cY.f)(QY);
      return (0, iY.jsx)("div", {
        className: LY()("FrontlineClock", {
          Urgent: bY <= 60
        }),
        children: (0, cY.c)(bY)
      })
    }

    function aY() {
      return (0, iY.jsxs)(iY.Fragment, {
        children: [(0, iY.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, iY.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var XY = bY(65973);
    class TY {
      constructor(YY) {
        this.hud = YY, this.points = new XY.e({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(YY, QY) {
        this.points.setRender(YY);
        const bY = this.hud.getScoreboard().wire;
        if ("scoreboard" === bY[0] && this.points.hasMarkers())
          for (const [lY, , , , , , HY] of bY[6]) HY && this.points.update(lY, HY[0], HY[1] + 2.5, HY[2], QY)
      }
    }
    var RY = bY(9202),
      SY = bY(4723);
    const JY = "frontlineRoundEndChanged";
    class kY {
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
      eZ(YY) {
        const QY = "roundEnd" === YY[0] ? performance.now() + YY[5] : 0;
        this.view = {
          wire: YY,
          key: this.view.key + 1,
          endsAt: QY
        }, pY.n.Rp(JY, this.view, !0)
      }
    }
    var YQ = bY(3911);
    const QQ = (0, HY.lazy)((() => (0, SY.d)(Promise.all([bY.e(308), bY.e(275)]).then((() => bY(68272))), (YY => YY.FrontlineMvpLineup)))),
      bQ = [4800, 4e3, 3200],
      lQ = [1, 0, 2],
      HQ = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      vQ = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function qQ(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, jY.f)(JY, QY.getView()),
        lY = (0, cY.e)(bY.endsAt);
      return "roundEnd" !== bY.wire[0] || 1e3 * lY < -2e3 ? null : (0, iY.jsx)(BQ, {
        wire: bY.wire,
        secondsLeft: Math.max(0, Math.ceil(lY))
      }, bY.key)
    }
    const BQ = (0, HY.memo)((function(YY) {
      let {
        wire: QY,
        secondsLeft: bY
      } = YY;
      const {
        t: vY
      } = (0, rY.B)();
      (0, HY.useEffect)((() => (0, YQ.d)()), []);
      const [, qY, BY, VY, yY, , pY, ZY] = QY, fY = (0, HY.useMemo)((() => lQ.filter((YY => YY < ZY.length))), [ZY]), CY = (0, HY.useMemo)((() => fY.map((YY => {
        const [, , , , , QY, bY] = ZY[YY];
        return {
          cosmetics: lY.map(((YY, bY) => [YY, QY[bY]])),
          size: 0 === YY ? 1.15 : .85,
          heldGun: {
            name: bY,
            aimed: 0 === YY
          },
          showAfterMs: bQ[YY]
        }
      }))), [ZY, fY]);
      return (0, iY.jsxs)("div", {
        className: LY()("FrontlineRoundEnd", `Result-${qY}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, iY.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, iY.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, iY.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, iY.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, iY.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (oY = vY(HQ[qY]), /\p{Script=Arabic}/u.test(oY) ? [oY] : (0, RY.e)(oY)).map(((YY, QY) => (0, iY.jsx)("span", {
              style: {
                "--letter": QY
              },
              children: YY
            }, QY)))]
          }), (0, iY.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [BY && "victory" === qY && (0, iY.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: vY("frontlineRoundEnd:comeback")
            }), (0, iY.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, iY.jsx)("b", {
                className: "Friendly",
                children: VY
              }), " \u2013 ", (0, iY.jsx)("b", {
                className: "Enemy",
                children: yY
              })]
            })]
          })]
        }), fY.length > 0 && (0, iY.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": fY.length
          },
          children: [(0, iY.jsx)(HY.Suspense, {
            fallback: null,
            children: (0, iY.jsx)(QQ, {
              className: "FrontlineRoundEndLineup",
              players: CY
            })
          }), fY.map((YY => (0, iY.jsx)(VQ, {
            mvp: ZY[YY],
            place: YY
          }, YY)))]
        }), (0, iY.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: vY("frontlineRoundEnd:nextFront", {
            map: pY,
            seconds: String(bY)
          })
        })]
      });
      var oY
    }));

    function VQ(YY) {
      let {
        mvp: QY,
        place: bY
      } = YY;
      const {
        t: lY
      } = (0, rY.B)(), [HY, vY, qY, BY, VY] = QY, [yY, pY] = lY(function(YY, QY) {
        return 1 === QY && "damage" !== YY ? `frontlineRoundEnd:${YY}One` : `frontlineRoundEnd:${YY}`
      }(qY, BY), {
        name: "\0",
        count: BY.toLocaleString()
      }).split("\0");
      return (0, iY.jsxs)("div", {
        className: LY()("FrontlineMvpCard", `Place-${bY+1}`, `Team-${vY}`),
        style: {
          "--revealMs": `${bQ[bY]}ms`
        },
        children: [(0, iY.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, iY.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, iY.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: lY(vQ[bY])
        }), (0, iY.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [yY, (0, iY.jsx)("span", {
            className: "FrontlineMvpName",
            children: HY
          }), pY]
        }), (0, iY.jsx)("div", {
          className: "FrontlineMvpKit",
          children: VY
        })]
      })
    }
    const yQ = function(YY, QY, bY, lY) {
      let {
        localPlayerId: BY
      } = lY;
      const VY = new zY,
        yY = new kY;
      let pY = null,
        ZY = null,
        fY = null,
        CY = null,
        oY = null,
        FY = [!1, !1];
      const xY = () => {
        var YY, QY;
        const [bY, lY] = FY;
        null === (YY = ZY) || void 0 === YY || YY.sG(!bY), null === (QY = fY) || void 0 === QY || QY.sG(!lY)
      };
      return {
        onCreate: YY => {
          pY = YY, ZY = new GY(YY, BY), fY = new qY.b(YY, BY), CY = new TY(VY), xY(), oY = (0, vY.X)((0, HY.createElement)(HY.Fragment, null, (0, HY.createElement)(UY, {
            hud: VY,
            crosshair: ZY,
            damage: fY,
            markers: CY
          }), (0, HY.createElement)(qQ, {
            controller: yY
          })))
        },
        onClose: () => {
          var YY, QY, bY, lY;
          null === (YY = oY) || void 0 === YY || YY(), null === (QY = ZY) || void 0 === QY || QY.dispose(), ZY = null, null === (bY = fY) || void 0 === bY || bY.dispose(), fY = null, null === (lY = CY) || void 0 === lY || lY.points.dispose(), CY = null, pY = null
        },
        onAfterRender: (YY, QY) => {
          var bY, lY, HY, vY, qY;
          null === (bY = ZY) || void 0 === bY || bY.frame(YY, QY.tanHalfFovY), null === (lY = fY) || void 0 === lY || lY.frame(QY.cameraHeading), null === (HY = CY) || void 0 === HY || HY.frame(QY, null !== (vY = null === (qY = pY) || void 0 === qY ? void 0 : qY.getPositionView(BY)) && void 0 !== vY ? vY : null)
        },
        onReceivedMessageFromServer: (YY, QY) => {
          "frontlineHud" === YY ? VY.eZ(QY) : "frontlineScoreboard" === YY ? VY.receiveScoreboard(QY) : "frontlineRoundEnd" === YY ? yY.eZ(QY) : "frontlinePrefs" === YY && (FY = QY, xY())
        }
      }
    }
  },
  41315: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      h: () => vY
    });
    var lY = bY(64);
    class HY {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(YY) {
        if (YY !== this.value) {
          this.value = YY;
          for (const YY of this.listeners) YY()
        }
      }
      claim(YY) {
        return this.set(YY), () => {
          this.value === YY && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function vY(YY) {
      const [QY, bY] = (0, lY.useState)((() => YY.get()));
      return (0, lY.useEffect)((() => (bY(YY.get()), YY.subscribe((() => {
        bY(YY.get())
      })))), [YY]), QY
    }
  },
  9202: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    const lY = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function HY(YY) {
      return null === lY ? Array.from(YY) : Array.from(lY.segment(YY), (YY => {
        let {
          segment: QY
        } = YY;
        return QY
      }))
    }
  },
  65734: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      h: () => vY
    });
    const lY = new WeakMap;

    function HY(YY) {
      let QY = lY.get(YY);
      return QY || (QY = {
        hidden: YY.hidden,
        x: NaN,
        y: NaN
      }, lY.set(YY, QY)), QY
    }

    function vY(YY, QY) {
      const bY = HY(YY);
      bY.hidden !== QY && (bY.hidden = QY, YY.hidden = QY)
    }

    function qY(YY, QY, bY) {
      const lY = HY(YY);
      lY.x === QY && lY.y === bY || (lY.x = QY, lY.y = bY, YY.style.translate = `${QY}vw ${bY}vh`)
    }
  },
  42349: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    const lY = {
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
for (const YY in modules) Object.freeze(modules[YY]);