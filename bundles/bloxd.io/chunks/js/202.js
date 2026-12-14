export const id = 202;
export const ids = [202];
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
  38365: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(6691),
      HY = bY(6673);

    function vY(YY) {
      let {
        children: QY,
        showing: bY,
        globallyUniqueKey: vY,
        alwaysMountChildren: qY = !1,
        doGameplayStartStopOnShow: BY = !0,
        keepsMovement: VY = !1
      } = YY;
      return (0, HY.d)(!0, bY, vY, VY), (0, lY.b)(BY, bY), bY || qY ? QY : null
    }
  },
  38720: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => DY,
      D: () => GY,
      H: () => AY,
      J: () => fY,
      N: () => rY,
      d: () => eY,
      e: () => KY,
      h: () => FY,
      l: () => xY,
      p: () => VY,
      t: () => yY,
      x: () => pY,
      y: () => ZY
    });
    var lY = bY(64),
      HY = bY(4809),
      vY = bY(4293),
      qY = bY(18),
      BY = bY(6335);
    const VY = 8,
      yY = "InGameHeaderContainer",
      pY = "TopRightElements",
      ZY = "TopRightAlerts";

    function fY(YY) {
      const [QY] = (0, HY.c)(), [bY, vY] = (0, lY.useState)(!1);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const QY = document.querySelector(`.${yY}`),
          bY = document.querySelector(`.${pY}`),
          lY = () => {
            const lY = YY.getBoundingClientRect(),
              HY = QY ? QY.getBoundingClientRect().right : 0,
              qY = bY ? bY.getBoundingClientRect().left : window.innerWidth,
              BY = lY.left < HY + VY,
              yY = lY.right > qY - VY;
            vY(BY || yY)
          };
        lY();
        const HY = new ResizeObserver(lY);
        return HY.observe(YY), QY && HY.observe(QY), bY && HY.observe(bY), () => {
          HY.disconnect()
        }
      }), [YY, QY]), bY
    }
    const CY = `.InGameUi .${yY}`,
      oY = [CY, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FY = `.InGameUi .${pY}`,
      xY = `${FY} .${BY.b}`,
      KY = "cornerPushed",
      eY = 1e3;

    function DY(YY, QY, bY) {
      for (const lY of bY) QY.includes(lY) || YY.observe(lY);
      for (const lY of QY) bY.includes(lY) || YY.unobserve(lY);
      return bY
    }

    function GY(YY, QY) {
      return LY(YY).some((YY => mY(YY, QY)))
    }

    function AY(YY, QY) {
      return LY(YY).some((YY => {
        var bY;
        return YY.getBoundingClientRect().bottom > QY.top && 0 !== (null === (bY = YY.closest(`.${BY.f}-exit`)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().height) && mY(YY, QY)
      }))
    }

    function LY(YY) {
      return Array.from(YY.querySelectorAll(`:scope > .${BY.f} .NotificationToast`))
    }

    function mY(YY, QY) {
      const bY = YY.getBoundingClientRect(),
        lY = new DOMMatrixReadOnly(getComputedStyle(YY).transform).m41;
      return bY.width > 0 && QY.left < bY.right - lY + VY && QY.right > bY.left - lY - VY
    }
    const PY = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function rY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY,
        bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [BY, yY] = (0, lY.useState)(PY), pY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const lY = new ResizeObserver((() => {
          LY()
        }));
        lY.observe(YY), QY && QY !== YY && lY.observe(QY);
        let BY = [],
          fY = null;

        function KY(YY, QY, bY) {
          yY((lY => lY.top === YY && lY.bottom === QY && lY.belowToasts === bY ? lY : {
            top: YY,
            bottom: QY,
            belowToasts: bY
          }))
        }

        function AY(YY) {
          var bY, lY;
          const HY = null !== (bY = null === QY || void 0 === QY || null === (lY = QY.offsetParent) || void 0 === lY ? void 0 : lY.getBoundingClientRect().top) && void 0 !== bY ? bY : 0;
          return Math.ceil(YY + VY / 2) - Math.round(HY)
        }

        function LY() {
          var QY;
          const vY = YY.getBoundingClientRect(),
            qY = Math.ceil(vY.bottom),
            yY = function() {
              var YY, QY;
              const bY = oY.map((YY => document.querySelector(YY))).filter((YY => null !== YY));
              fY = HY ? document.querySelector(xY) : null;
              const vY = null === (YY = fY) || void 0 === YY ? void 0 : YY.closest(FY),
                qY = null === (QY = fY) || void 0 === QY ? void 0 : QY.closest(`.${ZY}`);
              return BY = DY(lY, BY, fY && vY && qY ? [...bY, fY, vY, qY] : bY), bY
            }(),
            pY = function(YY) {
              if (!fY) return null;
              const QY = fY.getBoundingClientRect();
              return QY.height <= 0 ? null : GY(fY, YY) ? AY(QY.bottom) : null
            }(vY),
            eY = yY.filter((YY => {
              const QY = YY.getBoundingClientRect();
              return QY.width > 0 && QY.height > 0 && vY.left < QY.right + VY && vY.right > QY.left - VY
            }));
          if (0 === eY.length && !bY) return void KY(null, qY, pY);
          const LY = yY.find((YY => YY.matches(CY)));
          KY(AY(Math.max(null !== (QY = null === LY || void 0 === LY ? void 0 : LY.getBoundingClientRect().bottom) && void 0 !== QY ? QY : 0, ...eY.map((YY => YY.getBoundingClientRect().bottom)))), qY, pY)
        }
        pY.current = LY;
        const mY = setInterval(LY, eY);
        LY(), window.addEventListener("resize", LY);
        const PY = (0, qY.p)(vY.f, LY);
        return () => {
          pY.current = null, lY.disconnect(), clearInterval(mY), window.removeEventListener("resize", LY), PY()
        }
      }), [YY, QY, bY, HY]), (0, lY.useLayoutEffect)((() => {
        var YY;
        null === (YY = pY.current) || void 0 === YY || YY.call(pY)
      }), [BY.top, BY.belowToasts]), BY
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
  65576: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => vY
    });
    const lY = 1 / .6,
      HY = {
        kind: "smokePuff"
      };
    class vY {
      constructor(YY, QY, bY) {
        this.style = YY, this.capacity = QY, this.half = bY, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(YY, QY, bY) {
        var lY;
        let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (bY === this.lastFrame) return !1;
        if (this.lastFrame = bY, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const vY = null !== (lY = this.particles) && void 0 !== lY ? lY : this.make(YY, QY, bY);
        return vY && (vY.moveTo(QY, this.half), vY.emit(HY)), !0
      }
      make(YY, QY, bY) {
        if (bY - this.failedFrame < this.retryFrames && bY >= this.failedFrame) return null;
        const vY = YY.createParticles(function(YY, QY) {
          var bY;
          const [
            [vY, qY, BY],
            [VY, yY, pY]
          ] = YY.colours, [ZY, fY] = "number" === typeof YY.alpha ? [YY.alpha, YY.alpha] : YY.alpha, CY = {
            minColor: [vY, qY, BY, ZY],
            maxColor: [VY, yY, pY, fY]
          }, oY = [{
            timeFraction: 0,
            ...CY
          }];
          return YY.hold && oY.push({
            timeFraction: YY.hold,
            ...CY
          }), oY.push({
            timeFraction: 1,
            minColor: [vY, qY, BY, 0],
            maxColor: [VY, yY, pY, 0]
          }), {
            texture: null !== (bY = YY.texture) && void 0 !== bY ? bY : YY.soft ? HY : "square_particle",
            capacity: QY,
            minLifeTime: YY.life[0] / lY,
            maxLifeTime: YY.life[1] / lY,
            minEmitPower: YY.power[0] * lY,
            maxEmitPower: YY.power[1] * lY,
            minSize: YY.size[0],
            maxSize: YY.size[1],
            emitRate: 0,
            gravity: [0, YY.lift * lY * lY, 0],
            dir1: [-YY.spread, 1, -YY.spread],
            dir2: [YY.spread, 1, YY.spread],
            colorGradients: oY,
            blendMode: YY.blendMode
          }
        }(this.style, this.capacity), {
          pos: QY,
          half: this.half
        });
        return vY.isLive() ? (this.retryFrames = 0, this.particles = vY, vY) : (vY.dispose(), this.failedFrame = bY, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var YY;
        null === (YY = this.particles) || void 0 === YY || YY.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66068: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    var lY = bY(105);
    class HY {
      constructor(YY, QY) {
        this.api = YY, this.style = QY, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, lY.isMobile)() ? QY.touch : QY.desktop;
        const {
          half: bY,
          low: HY,
          high: vY
        } = QY.box;
        this.boxHalfExtents = [bY, (vY - HY) / 2, bY]
      }
      onAfterRender(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const bY = performance.now(),
          lY = 0 === this.lastMs ? 0 : Math.min(bY - this.lastMs, 250) / 1e3;
        this.lastMs = bY;
        const {
          half: HY,
          low: vY,
          high: qY
        } = this.style.box, BY = Math.hypot(YY[0] - this.last[0], YY[1] - this.last[1], YY[2] - this.last[2]) > HY;
        if (this.last[0] = YY[0], this.last[1] = YY[1], this.last[2] = YY[2], BY && this.dispose(), (BY || bY >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = bY + 250, this.roofed = this.hasRoof(YY)), !this.api.particlesEnabled()) return void this.dispose();
        const VY = this.tier.perS * QY;
        if (this.roofed || VY <= 0) return void(this.budget = 0);
        const yY = this.at;
        let pY;
        yY[0] = YY[0], yY[1] = YY[1] + (vY + qY) / 2, yY[2] = YY[2], this.system ? (this.budget = Math.min(this.budget + VY * lY, VY / 4), pY = Math.floor(this.budget), this.budget -= pY) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: yY,
          half: this.boxHalfExtents
        }), pY = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), pY > 0 && (this.system.moveTo(yY, this.boxHalfExtents), this.system.emit(pY))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var YY;
        null === (YY = this.system) || void 0 === YY || YY.dispose(), this.system = null
      }
      hasRoof(YY) {
        let [QY, bY, lY] = YY;
        const HY = Math.floor(QY),
          vY = Math.floor(lY);
        let qY = 0;
        for (let BY = Math.floor(bY) + 1; BY <= Math.floor(bY) + this.style.box.high; BY++)
          if (qY = this.api.isSolidToPlayerBlockId(this.api.getBlockId(HY, BY, vY)) ? qY + 1 : 0, qY >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66075: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY,
      d: () => VY
    });
    var lY = bY(3848),
      HY = bY(65576);

    function vY(YY, QY, bY, lY) {
      let [HY, vY, qY] = YY;
      return [{
        timeFraction: 0,
        minColor: [HY, vY, qY, 0]
      }, {
        timeFraction: bY,
        minColor: [HY, vY, qY, QY]
      }, {
        timeFraction: lY,
        minColor: [HY, vY, qY, QY]
      }, {
        timeFraction: 1,
        minColor: [HY, vY, qY, 0]
      }]
    }
    const qY = [8, 12],
      BY = .3,
      VY = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: qY[0] / HY.b,
          maxLifeTime: qY[1] / HY.b,
          minEmitPower: 1.1 * HY.b * .8,
          maxEmitPower: 1.1 * HY.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [BY, -1, BY],
          colorGradients: vY([245, 250, 255], .9, .12, .85),
          blendMode: lY.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      yY = [.9, 1.2],
      pY = [.04, .1],
      ZY = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: yY[0] / HY.b,
          maxLifeTime: yY[1] / HY.b,
          minEmitPower: 14 * HY.b * .9,
          maxEmitPower: 14 * HY.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [pY[0], -1, pY[0]],
          dir2: [pY[1], -1, pY[1]],
          colorGradients: vY([190, 210, 235], .6, .08, .9),
          blendMode: lY.g.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);