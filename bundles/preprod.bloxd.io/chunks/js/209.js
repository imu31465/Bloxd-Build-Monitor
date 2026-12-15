export const id = 209;
export const ids = [209];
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
  38704: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(6745),
      sD = FD(6733);

    function UD(DD) {
      let {
        children: JD,
        showing: FD,
        globallyUniqueKey: UD,
        alwaysMountChildren: xD = !1,
        doGameplayStartStopOnShow: dD = !0,
        keepsMovement: uD = !1
      } = DD;
      return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
    }
  },
  39071: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => fD,
      F: () => tD,
      G: () => cD,
      d: () => BD,
      e: () => GD,
      f: () => hD,
      h: () => rD,
      k: () => uD,
      n: () => pD,
      q: () => zD,
      t: () => jD,
      x: () => LD,
      z: () => SD
    });
    var kD = FD(66),
      sD = FD(4812),
      UD = FD(4261),
      xD = FD(22),
      dD = FD(6432);
    const uD = 8,
      pD = "InGameHeaderContainer",
      zD = "TopRightElements",
      jD = "TopRightAlerts";

    function tD(DD) {
      const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const JD = document.querySelector(`.${pD}`),
          FD = document.querySelector(`.${zD}`),
          kD = () => {
            const kD = DD.getBoundingClientRect(),
              sD = JD ? JD.getBoundingClientRect().right : 0,
              xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
              dD = kD.left < sD + uD,
              pD = kD.right > xD - uD;
            UD(dD || pD)
          };
        kD();
        const sD = new ResizeObserver(kD);
        return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
          sD.disconnect()
        }
      }), [DD, JD]), FD
    }
    const eD = `.InGameUi .${pD}`,
      yD = [eD, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      hD = `.InGameUi .${zD}`,
      rD = `${hD} .${dD.d}`,
      GD = "cornerPushed",
      BD = 1e3;

    function LD(DD, JD, FD) {
      for (const kD of FD) JD.includes(kD) || DD.observe(kD);
      for (const kD of JD) FD.includes(kD) || DD.unobserve(kD);
      return FD
    }

    function SD(DD, JD) {
      return nD(DD).some((DD => qD(DD, JD)))
    }

    function fD(DD, JD) {
      return nD(DD).some((DD => {
        var FD;
        return DD.getBoundingClientRect().bottom > JD.top && 0 !== (null === (FD = DD.closest(`.${dD.i}-exit`)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().height) && qD(DD, JD)
      }))
    }

    function nD(DD) {
      return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
    }

    function qD(DD, JD) {
      const FD = DD.getBoundingClientRect(),
        kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
      return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
    }
    const ID = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
        FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const kD = new ResizeObserver((() => {
          nD()
        }));
        kD.observe(DD), JD && JD !== DD && kD.observe(JD);
        let dD = [],
          tD = null;

        function GD(DD, JD, FD) {
          pD((kD => kD.top === DD && kD.bottom === JD && kD.belowToasts === FD ? kD : {
            top: DD,
            bottom: JD,
            belowToasts: FD
          }))
        }

        function fD(DD) {
          var FD, kD;
          const sD = null !== (FD = null === JD || void 0 === JD || null === (kD = JD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : 0;
          return Math.ceil(DD + uD / 2) - Math.round(sD)
        }

        function nD() {
          var JD;
          const UD = DD.getBoundingClientRect(),
            xD = Math.ceil(UD.bottom),
            pD = function() {
              var DD, JD;
              const FD = yD.map((DD => document.querySelector(DD))).filter((DD => null !== DD));
              tD = sD ? document.querySelector(rD) : null;
              const UD = null === (DD = tD) || void 0 === DD ? void 0 : DD.closest(hD),
                xD = null === (JD = tD) || void 0 === JD ? void 0 : JD.closest(`.${jD}`);
              return dD = LD(kD, dD, tD && UD && xD ? [...FD, tD, UD, xD] : FD), FD
            }(),
            zD = function(DD) {
              if (!tD) return null;
              const JD = tD.getBoundingClientRect();
              return JD.height <= 0 ? null : SD(tD, DD) ? fD(JD.bottom) : null
            }(UD),
            BD = pD.filter((DD => {
              const JD = DD.getBoundingClientRect();
              return JD.width > 0 && JD.height > 0 && UD.left < JD.right + uD && UD.right > JD.left - uD
            }));
          if (0 === BD.length && !FD) return void GD(null, xD, zD);
          const nD = pD.find((DD => DD.matches(eD)));
          GD(fD(Math.max(null !== (JD = null === nD || void 0 === nD ? void 0 : nD.getBoundingClientRect().bottom) && void 0 !== JD ? JD : 0, ...BD.map((DD => DD.getBoundingClientRect().bottom)))), xD, zD)
        }
        zD.current = nD;
        const qD = setInterval(nD, BD);
        nD(), window.addEventListener("resize", nD);
        const ID = (0, xD.j)(UD.e, nD);
        return () => {
          zD.current = null, kD.disconnect(), clearInterval(qD), window.removeEventListener("resize", nD), ID()
        }
      }), [DD, JD, FD, sD]), (0, kD.useLayoutEffect)((() => {
        var DD;
        null === (DD = zD.current) || void 0 === DD || DD.call(zD)
      }), [dD.top, dD.belowToasts]), dD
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
  66278: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      g: () => UD
    });
    const kD = 1 / .6,
      sD = {
        kind: "smokePuff"
      };
    class UD {
      constructor(DD, JD, FD) {
        this.style = DD, this.capacity = JD, this.half = FD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, JD, FD) {
        var kD;
        let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FD === this.lastFrame) return !1;
        if (this.lastFrame = FD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const UD = null !== (kD = this.particles) && void 0 !== kD ? kD : this.make(DD, JD, FD);
        return UD && (UD.moveTo(JD, this.half), UD.emit(sD)), !0
      }
      make(DD, JD, FD) {
        if (FD - this.failedFrame < this.retryFrames && FD >= this.failedFrame) return null;
        const UD = DD.createParticles(function(DD, JD) {
          var FD;
          const [
            [UD, xD, dD],
            [uD, pD, zD]
          ] = DD.colours, [jD, tD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, eD = {
            minColor: [UD, xD, dD, jD],
            maxColor: [uD, pD, zD, tD]
          }, yD = [{
            timeFraction: 0,
            ...eD
          }];
          return DD.hold && yD.push({
            timeFraction: DD.hold,
            ...eD
          }), yD.push({
            timeFraction: 1,
            minColor: [UD, xD, dD, 0],
            maxColor: [uD, pD, zD, 0]
          }), {
            texture: null !== (FD = DD.texture) && void 0 !== FD ? FD : DD.soft ? sD : "square_particle",
            capacity: JD,
            minLifeTime: DD.life[0] / kD,
            maxLifeTime: DD.life[1] / kD,
            minEmitPower: DD.power[0] * kD,
            maxEmitPower: DD.power[1] * kD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * kD * kD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: yD,
            blendMode: DD.blendMode
          }
        }(this.style, this.capacity), {
          pos: JD,
          half: this.half
        });
        return UD.isLive() ? (this.retryFrames = 0, this.particles = UD, UD) : (UD.dispose(), this.failedFrame = FD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  66785: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(105);
    class sD {
      constructor(DD, JD) {
        this.api = DD, this.style = JD, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kD.isMobile)() ? JD.touch : JD.desktop;
        const {
          half: FD,
          low: sD,
          high: UD
        } = JD.box;
        this.boxHalfExtents = [FD, (UD - sD) / 2, FD]
      }
      onAfterRender(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FD = performance.now(),
          kD = 0 === this.lastMs ? 0 : Math.min(FD - this.lastMs, 250) / 1e3;
        this.lastMs = FD;
        const {
          half: sD,
          low: UD,
          high: xD
        } = this.style.box, dD = Math.hypot(DD[0] - this.last[0], DD[1] - this.last[1], DD[2] - this.last[2]) > sD;
        if (this.last[0] = DD[0], this.last[1] = DD[1], this.last[2] = DD[2], dD && this.dispose(), (dD || FD >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = FD + 250, this.roofed = this.hasRoof(DD)), !this.api.particlesEnabled()) return void this.dispose();
        const uD = this.tier.perS * JD;
        if (this.roofed || uD <= 0) return void(this.budget = 0);
        const pD = this.at;
        let zD;
        pD[0] = DD[0], pD[1] = DD[1] + (UD + xD) / 2, pD[2] = DD[2], this.system ? (this.budget = Math.min(this.budget + uD * kD, uD / 4), zD = Math.floor(this.budget), this.budget -= zD) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: pD,
          half: this.boxHalfExtents
        }), zD = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), zD > 0 && (this.system.moveTo(pD, this.boxHalfExtents), this.system.emit(zD))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var DD;
        null === (DD = this.system) || void 0 === DD || DD.dispose(), this.system = null
      }
      hasRoof(DD) {
        let [JD, FD, kD] = DD;
        const sD = Math.floor(JD),
          UD = Math.floor(kD);
        let xD = 0;
        for (let dD = Math.floor(FD) + 1; dD <= Math.floor(FD) + this.style.box.high; dD++)
          if (xD = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sD, dD, UD)) ? xD + 1 : 0, xD >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  66792: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => jD,
      g: () => uD
    });
    var kD = FD(3853),
      sD = FD(66278);

    function UD(DD, JD, FD, kD) {
      let [sD, UD, xD] = DD;
      return [{
        timeFraction: 0,
        minColor: [sD, UD, xD, 0]
      }, {
        timeFraction: FD,
        minColor: [sD, UD, xD, JD]
      }, {
        timeFraction: kD,
        minColor: [sD, UD, xD, JD]
      }, {
        timeFraction: 1,
        minColor: [sD, UD, xD, 0]
      }]
    }
    const xD = [8, 12],
      dD = .3,
      uD = {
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
          minLifeTime: xD[0] / sD.c,
          maxLifeTime: xD[1] / sD.c,
          minEmitPower: 1.1 * sD.c * .8,
          maxEmitPower: 1.1 * sD.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [dD, -1, dD],
          colorGradients: UD([245, 250, 255], .9, .12, .85),
          blendMode: kD.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      pD = [.9, 1.2],
      zD = [.04, .1],
      jD = {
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
          minLifeTime: pD[0] / sD.c,
          maxLifeTime: pD[1] / sD.c,
          minEmitPower: 14 * sD.c * .9,
          maxEmitPower: 14 * sD.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [zD[0], -1, zD[0]],
          dir2: [zD[1], -1, zD[1]],
          colorGradients: UD([190, 210, 235], .6, .08, .9),
          blendMode: kD.e.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);