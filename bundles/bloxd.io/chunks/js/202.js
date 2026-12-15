export const id = 202;
export const ids = [202];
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
  38069: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(6510),
      LO = EO(6496);

    function zO(OO) {
      let {
        children: yO,
        showing: EO,
        globallyUniqueKey: zO,
        alwaysMountChildren: nO = !1,
        doGameplayStartStopOnShow: dO = !0,
        keepsMovement: BO = !1
      } = OO;
      return (0, LO.b)(!0, EO, zO, BO), (0, kO.c)(dO, EO), EO || nO ? yO : null
    }
  },
  38415: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => cO,
      B: () => VO,
      F: () => ZO,
      d: () => UO,
      e: () => DO,
      h: () => wO,
      k: () => bO,
      n: () => BO,
      r: () => HO,
      s: () => QO,
      t: () => hO,
      w: () => RO,
      z: () => KO
    });
    var kO = EO(58),
      LO = EO(4692),
      zO = EO(4185),
      nO = EO(24),
      dO = EO(6173);
    const BO = 8,
      HO = "InGameHeaderContainer",
      QO = "TopRightElements",
      hO = "TopRightAlerts";

    function VO(OO) {
      const [yO] = (0, LO.c)(), [EO, zO] = (0, kO.useState)(!1);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const yO = document.querySelector(`.${HO}`),
          EO = document.querySelector(`.${QO}`),
          kO = () => {
            const kO = OO.getBoundingClientRect(),
              LO = yO ? yO.getBoundingClientRect().right : 0,
              nO = EO ? EO.getBoundingClientRect().left : window.innerWidth,
              dO = kO.left < LO + BO,
              HO = kO.right > nO - BO;
            zO(dO || HO)
          };
        kO();
        const LO = new ResizeObserver(kO);
        return LO.observe(OO), yO && LO.observe(yO), EO && LO.observe(EO), () => {
          LO.disconnect()
        }
      }), [OO, yO]), EO
    }
    const tO = `.InGameUi .${HO}`,
      gO = [tO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      wO = `.InGameUi .${QO}`,
      bO = `${wO} .${dO.b}`,
      DO = "cornerPushed",
      UO = 1e3;

    function RO(OO, yO, EO) {
      for (const kO of EO) yO.includes(kO) || OO.observe(kO);
      for (const kO of yO) EO.includes(kO) || OO.unobserve(kO);
      return EO
    }

    function KO(OO, yO) {
      return FO(OO).some((OO => fO(OO, yO)))
    }

    function cO(OO, yO) {
      return FO(OO).some((OO => {
        var EO;
        return OO.getBoundingClientRect().bottom > yO.top && 0 !== (null === (EO = OO.closest(`.${dO.e}-exit`)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().height) && fO(OO, yO)
      }))
    }

    function FO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${dO.e} .NotificationToast`))
    }

    function fO(OO, yO) {
      const EO = OO.getBoundingClientRect(),
        kO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return EO.width > 0 && yO.left < EO.right - kO + BO && yO.right > EO.left - kO - BO
    }
    const GO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ZO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dO, HO] = (0, kO.useState)(GO), QO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const kO = new ResizeObserver((() => {
          FO()
        }));
        kO.observe(OO), yO && yO !== OO && kO.observe(yO);
        let dO = [],
          VO = null;

        function DO(OO, yO, EO) {
          HO((kO => kO.top === OO && kO.bottom === yO && kO.belowToasts === EO ? kO : {
            top: OO,
            bottom: yO,
            belowToasts: EO
          }))
        }

        function cO(OO) {
          var EO, kO;
          const LO = null !== (EO = null === yO || void 0 === yO || null === (kO = yO.offsetParent) || void 0 === kO ? void 0 : kO.getBoundingClientRect().top) && void 0 !== EO ? EO : 0;
          return Math.ceil(OO + BO / 2) - Math.round(LO)
        }

        function FO() {
          var yO;
          const zO = OO.getBoundingClientRect(),
            nO = Math.ceil(zO.bottom),
            HO = function() {
              var OO, yO;
              const EO = gO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              VO = LO ? document.querySelector(bO) : null;
              const zO = null === (OO = VO) || void 0 === OO ? void 0 : OO.closest(wO),
                nO = null === (yO = VO) || void 0 === yO ? void 0 : yO.closest(`.${hO}`);
              return dO = RO(kO, dO, VO && zO && nO ? [...EO, VO, zO, nO] : EO), EO
            }(),
            QO = function(OO) {
              if (!VO) return null;
              const yO = VO.getBoundingClientRect();
              return yO.height <= 0 ? null : KO(VO, OO) ? cO(yO.bottom) : null
            }(zO),
            UO = HO.filter((OO => {
              const yO = OO.getBoundingClientRect();
              return yO.width > 0 && yO.height > 0 && zO.left < yO.right + BO && zO.right > yO.left - BO
            }));
          if (0 === UO.length && !EO) return void DO(null, nO, QO);
          const FO = HO.find((OO => OO.matches(tO)));
          DO(cO(Math.max(null !== (yO = null === FO || void 0 === FO ? void 0 : FO.getBoundingClientRect().bottom) && void 0 !== yO ? yO : 0, ...UO.map((OO => OO.getBoundingClientRect().bottom)))), nO, QO)
        }
        QO.current = FO;
        const fO = setInterval(FO, UO);
        FO(), window.addEventListener("resize", FO);
        const GO = (0, nO.n)(zO.c, FO);
        return () => {
          QO.current = null, kO.disconnect(), clearInterval(fO), window.removeEventListener("resize", FO), GO()
        }
      }), [OO, yO, EO, LO]), (0, kO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [dO.top, dO.belowToasts]), dO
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
  65130: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => zO
    });
    const kO = 1 / .6,
      LO = {
        kind: "smokePuff"
      };
    class zO {
      constructor(OO, yO, EO) {
        this.style = OO, this.capacity = yO, this.half = EO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, yO, EO) {
        var kO;
        let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (EO === this.lastFrame) return !1;
        if (this.lastFrame = EO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const zO = null !== (kO = this.particles) && void 0 !== kO ? kO : this.make(OO, yO, EO);
        return zO && (zO.moveTo(yO, this.half), zO.emit(LO)), !0
      }
      make(OO, yO, EO) {
        if (EO - this.failedFrame < this.retryFrames && EO >= this.failedFrame) return null;
        const zO = OO.createParticles(function(OO, yO) {
          var EO;
          const [
            [zO, nO, dO],
            [BO, HO, QO]
          ] = OO.colours, [hO, VO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, tO = {
            minColor: [zO, nO, dO, hO],
            maxColor: [BO, HO, QO, VO]
          }, gO = [{
            timeFraction: 0,
            ...tO
          }];
          return OO.hold && gO.push({
            timeFraction: OO.hold,
            ...tO
          }), gO.push({
            timeFraction: 1,
            minColor: [zO, nO, dO, 0],
            maxColor: [BO, HO, QO, 0]
          }), {
            texture: null !== (EO = OO.texture) && void 0 !== EO ? EO : OO.soft ? LO : "square_particle",
            capacity: yO,
            minLifeTime: OO.life[0] / kO,
            maxLifeTime: OO.life[1] / kO,
            minEmitPower: OO.power[0] * kO,
            maxEmitPower: OO.power[1] * kO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * kO * kO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: gO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: yO,
          half: this.half
        });
        return zO.isLive() ? (this.retryFrames = 0, this.particles = zO, zO) : (zO.dispose(), this.failedFrame = EO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65646: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(92);
    class LO {
      constructor(OO, yO) {
        this.api = OO, this.style = yO, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kO.isMobile)() ? yO.touch : yO.desktop;
        const {
          half: EO,
          low: LO,
          high: zO
        } = yO.box;
        this.boxHalfExtents = [EO, (zO - LO) / 2, EO]
      }
      onAfterRender(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const EO = performance.now(),
          kO = 0 === this.lastMs ? 0 : Math.min(EO - this.lastMs, 250) / 1e3;
        this.lastMs = EO;
        const {
          half: LO,
          low: zO,
          high: nO
        } = this.style.box, dO = Math.hypot(OO[0] - this.last[0], OO[1] - this.last[1], OO[2] - this.last[2]) > LO;
        if (this.last[0] = OO[0], this.last[1] = OO[1], this.last[2] = OO[2], dO && this.dispose(), (dO || EO >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = EO + 250, this.roofed = this.hasRoof(OO)), !this.api.particlesEnabled()) return void this.dispose();
        const BO = this.tier.perS * yO;
        if (this.roofed || BO <= 0) return void(this.budget = 0);
        const HO = this.at;
        let QO;
        HO[0] = OO[0], HO[1] = OO[1] + (zO + nO) / 2, HO[2] = OO[2], this.system ? (this.budget = Math.min(this.budget + BO * kO, BO / 4), QO = Math.floor(this.budget), this.budget -= QO) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: HO,
          half: this.boxHalfExtents
        }), QO = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), QO > 0 && (this.system.moveTo(HO, this.boxHalfExtents), this.system.emit(QO))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var OO;
        null === (OO = this.system) || void 0 === OO || OO.dispose(), this.system = null
      }
      hasRoof(OO) {
        let [yO, EO, kO] = OO;
        const LO = Math.floor(yO),
          zO = Math.floor(kO);
        let nO = 0;
        for (let dO = Math.floor(EO) + 1; dO <= Math.floor(EO) + this.style.box.high; dO++)
          if (nO = this.api.isSolidToPlayerBlockId(this.api.getBlockId(LO, dO, zO)) ? nO + 1 : 0, nO >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65648: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      f: () => BO
    });
    var kO = EO(3784),
      LO = EO(65130);

    function zO(OO, yO, EO, kO) {
      let [LO, zO, nO] = OO;
      return [{
        timeFraction: 0,
        minColor: [LO, zO, nO, 0]
      }, {
        timeFraction: EO,
        minColor: [LO, zO, nO, yO]
      }, {
        timeFraction: kO,
        minColor: [LO, zO, nO, yO]
      }, {
        timeFraction: 1,
        minColor: [LO, zO, nO, 0]
      }]
    }
    const nO = [8, 12],
      dO = .3,
      BO = {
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
          minLifeTime: nO[0] / LO.d,
          maxLifeTime: nO[1] / LO.d,
          minEmitPower: 1.1 * LO.d * .8,
          maxEmitPower: 1.1 * LO.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [dO, -1, dO],
          colorGradients: zO([245, 250, 255], .9, .12, .85),
          blendMode: kO.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      HO = [.9, 1.2],
      QO = [.04, .1],
      hO = {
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
          minLifeTime: HO[0] / LO.d,
          maxLifeTime: HO[1] / LO.d,
          minEmitPower: 14 * LO.d * .9,
          maxEmitPower: 14 * LO.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [QO[0], -1, QO[0]],
          dir2: [QO[1], -1, QO[1]],
          colorGradients: zO([190, 210, 235], .6, .08, .9),
          blendMode: kO.f.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);