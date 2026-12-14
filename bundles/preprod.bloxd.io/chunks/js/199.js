export const id = 199;
export const ids = [199];
export const modules = {
  40474: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      g: () => AT,
      k: () => WT,
      m: () => MT,
      o: () => mT,
      r: () => DT,
      t: () => ST
    });
    var dT = NT(37346),
      yT = NT(4103),
      rT = NT(4105),
      xT = NT(11384),
      YT = NT(1826),
      GT = NT(40089),
      oT = NT(78),
      VT = NT(93),
      hT = NT(1513);

    function mT() {
      var TT;
      return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
        children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
      })
    }

    function WT(TT) {
      var wT;
      let {
        show: NT
      } = TT;
      (0, YT.j)(yT.h, (0, yT.D)());
      const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
      return (0, oT.useEffect)((() => {
        var TT;
        NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
      }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
        showing: NT,
        globallyUniqueKey: "clientGameMenu",
        children: null === GT || void 0 === GT ? void 0 : GT.content
      })
    }
    const BT = new Map;

    function FT(TT) {
      let wT = BT.get(TT);
      return wT || (wT = new GT.e, BT.set(TT, wT)), wT
    }

    function RT(TT) {
      let {
        placement: wT = "bottom"
      } = TT;
      const NT = (0, oT.useRef)(null);
      return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
        ref: NT,
        id: `clientGameHud-${wT}`,
        style: {
          display: "contents"
        }
      })
    }

    function ST(TT) {
      return (0, GT.h)(FT(TT))
    }

    function AT(TT) {
      let {
        children: wT,
        placement: NT = "bottom"
      } = TT;
      const dT = ST(NT);
      return dT ? (0, VT.createPortal)(wT, dT) : null
    }
    const DT = new GT.e;

    function MT() {
      const TT = (0, GT.h)(DT);
      return (0, hT.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === TT ? void 0 : {
          "--top-hud-floor": `${TT}px`
        },
        children: (0, hT.jsx)(RT, {
          placement: "topCentre"
        })
      })
    }
  },
  37346: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(6498),
      yT = NT(6485);

    function rT(TT) {
      let {
        children: wT,
        showing: NT,
        globallyUniqueKey: rT,
        alwaysMountChildren: xT = !1,
        doGameplayStartStopOnShow: YT = !0,
        keepsMovement: GT = !1
      } = TT;
      return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
    }
  },
  37589: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => MT,
      B: () => uT,
      E: () => mT,
      F: () => UT,
      c: () => AT,
      e: () => ST,
      g: () => FT,
      i: () => RT,
      m: () => GT,
      n: () => oT,
      r: () => VT,
      u: () => hT,
      w: () => DT
    });
    var dT = NT(78),
      yT = NT(4720),
      rT = NT(4203),
      xT = NT(32),
      YT = NT(6174);
    const GT = 8,
      oT = "InGameHeaderContainer",
      VT = "TopRightElements",
      hT = "TopRightAlerts";

    function mT(TT) {
      const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const wT = document.querySelector(`.${oT}`),
          NT = document.querySelector(`.${VT}`),
          dT = () => {
            const dT = TT.getBoundingClientRect(),
              yT = wT ? wT.getBoundingClientRect().right : 0,
              xT = NT ? NT.getBoundingClientRect().left : window.innerWidth,
              YT = dT.left < yT + GT,
              oT = dT.right > xT - GT;
            rT(YT || oT)
          };
        dT();
        const yT = new ResizeObserver(dT);
        return yT.observe(TT), wT && yT.observe(wT), NT && yT.observe(NT), () => {
          yT.disconnect()
        }
      }), [TT, wT]), NT
    }
    const WT = `.InGameUi .${oT}`,
      BT = [WT, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FT = `.InGameUi .${VT}`,
      RT = `${FT} .${YT.c}`,
      ST = "cornerPushed",
      AT = 1e3;

    function DT(TT, wT, NT) {
      for (const dT of NT) wT.includes(dT) || TT.observe(dT);
      for (const dT of wT) NT.includes(dT) || TT.unobserve(dT);
      return NT
    }

    function MT(TT, wT) {
      return fT(TT).some((TT => kT(TT, wT)))
    }

    function uT(TT, wT) {
      return fT(TT).some((TT => {
        var NT;
        return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
      }))
    }

    function fT(TT) {
      return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
    }

    function kT(TT, wT) {
      const NT = TT.getBoundingClientRect(),
        dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
      return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
    }
    const XT = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
        NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [YT, oT] = (0, dT.useState)(XT), VT = (0, dT.useRef)(null);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const dT = new ResizeObserver((() => {
          fT()
        }));
        dT.observe(TT), wT && wT !== TT && dT.observe(wT);
        let YT = [],
          mT = null;

        function ST(TT, wT, NT) {
          oT((dT => dT.top === TT && dT.bottom === wT && dT.belowToasts === NT ? dT : {
            top: TT,
            bottom: wT,
            belowToasts: NT
          }))
        }

        function uT(TT) {
          var NT, dT;
          const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
          return Math.ceil(TT + GT / 2) - Math.round(yT)
        }

        function fT() {
          var wT;
          const rT = TT.getBoundingClientRect(),
            xT = Math.ceil(rT.bottom),
            oT = function() {
              var TT, wT;
              const NT = BT.map((TT => document.querySelector(TT))).filter((TT => null !== TT));
              mT = yT ? document.querySelector(RT) : null;
              const rT = null === (TT = mT) || void 0 === TT ? void 0 : TT.closest(FT),
                xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
              return YT = DT(dT, YT, mT && rT && xT ? [...NT, mT, rT, xT] : NT), NT
            }(),
            VT = function(TT) {
              if (!mT) return null;
              const wT = mT.getBoundingClientRect();
              return wT.height <= 0 ? null : MT(mT, TT) ? uT(wT.bottom) : null
            }(rT),
            AT = oT.filter((TT => {
              const wT = TT.getBoundingClientRect();
              return wT.width > 0 && wT.height > 0 && rT.left < wT.right + GT && rT.right > wT.left - GT
            }));
          if (0 === AT.length && !NT) return void ST(null, xT, VT);
          const fT = oT.find((TT => TT.matches(WT)));
          ST(uT(Math.max(null !== (wT = null === fT || void 0 === fT ? void 0 : fT.getBoundingClientRect().bottom) && void 0 !== wT ? wT : 0, ...AT.map((TT => TT.getBoundingClientRect().bottom)))), xT, VT)
        }
        VT.current = fT;
        const kT = setInterval(fT, AT);
        fT(), window.addEventListener("resize", fT);
        const XT = (0, xT.i)(rT.f, fT);
        return () => {
          VT.current = null, dT.disconnect(), clearInterval(kT), window.removeEventListener("resize", fT), XT()
        }
      }), [TT, wT, NT, yT]), (0, dT.useLayoutEffect)((() => {
        var TT;
        null === (TT = VT.current) || void 0 === TT || TT.call(VT)
      }), [YT.top, YT.belowToasts]), YT
    }
  },
  40498: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => yT,
      i: () => rT
    });
    var dT = NT(78);

    function yT(TT) {
      return YT(TT, GT)
    }

    function rT(TT) {
      return YT(TT, oT)
    }

    function xT(TT) {
      return `${Math.floor(TT/60)}:${String(TT%60).padStart(2,"0")}`
    }

    function YT(TT, wT) {
      const [, NT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        if (0 === TT) return;
        const dT = window.setInterval((() => {
          const dT = wT(TT);
          NT((wT => (null === wT || void 0 === wT ? void 0 : wT.endsAt) === TT && wT.value === dT ? wT : {
            endsAt: TT,
            value: dT
          }))
        }), 250);
        return () => {
          window.clearInterval(dT)
        }
      }), [TT, wT]), wT(TT)
    }

    function GT(TT) {
      return (TT - performance.now()) / 1e3
    }

    function oT(TT) {
      return Math.max(0, Math.ceil(GT(TT)))
    }
  },
  11384: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    let dT = null;
    const yT = function(TT) {
        const wT = {
          cycle: TT,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dT = wT, () => {
          dT === wT && (dT = null)
        }
      },
      rT = () => {
        var TT;
        return null !== (TT = dT) && void 0 !== TT && TT.canCycle() ? dT.cycle : null
      }
  },
  64083: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      e: () => rT
    });
    const dT = 1 / .6,
      yT = {
        kind: "smokePuff"
      };
    class rT {
      constructor(TT, wT, NT) {
        this.style = TT, this.capacity = wT, this.half = NT, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(TT, wT, NT) {
        var dT;
        let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (NT === this.lastFrame) return !1;
        if (this.lastFrame = NT, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const rT = null !== (dT = this.particles) && void 0 !== dT ? dT : this.make(TT, wT, NT);
        return rT && (rT.moveTo(wT, this.half), rT.emit(yT)), !0
      }
      make(TT, wT, NT) {
        if (NT - this.failedFrame < this.retryFrames && NT >= this.failedFrame) return null;
        const rT = TT.createParticles(function(TT, wT) {
          var NT;
          const [
            [rT, xT, YT],
            [GT, oT, VT]
          ] = TT.colours, [hT, mT] = "number" === typeof TT.alpha ? [TT.alpha, TT.alpha] : TT.alpha, WT = {
            minColor: [rT, xT, YT, hT],
            maxColor: [GT, oT, VT, mT]
          }, BT = [{
            timeFraction: 0,
            ...WT
          }];
          return TT.hold && BT.push({
            timeFraction: TT.hold,
            ...WT
          }), BT.push({
            timeFraction: 1,
            minColor: [rT, xT, YT, 0],
            maxColor: [GT, oT, VT, 0]
          }), {
            texture: null !== (NT = TT.texture) && void 0 !== NT ? NT : TT.soft ? yT : "square_particle",
            capacity: wT,
            minLifeTime: TT.life[0] / dT,
            maxLifeTime: TT.life[1] / dT,
            minEmitPower: TT.power[0] * dT,
            maxEmitPower: TT.power[1] * dT,
            minSize: TT.size[0],
            maxSize: TT.size[1],
            emitRate: 0,
            gravity: [0, TT.lift * dT * dT, 0],
            dir1: [-TT.spread, 1, -TT.spread],
            dir2: [TT.spread, 1, TT.spread],
            colorGradients: BT,
            blendMode: TT.blendMode
          }
        }(this.style, this.capacity), {
          pos: wT,
          half: this.half
        });
        return rT.isLive() ? (this.retryFrames = 0, this.particles = rT, rT) : (rT.dispose(), this.failedFrame = NT, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var TT;
        null === (TT = this.particles) || void 0 === TT || TT.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  64583: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT
    });
    var dT = NT(120);
    class yT {
      constructor(TT, wT) {
        this.api = TT, this.style = wT, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, dT.isMobile)() ? wT.touch : wT.desktop;
        const {
          half: NT,
          low: yT,
          high: rT
        } = wT.box;
        this.boxHalfExtents = [NT, (rT - yT) / 2, NT]
      }
      onAfterRender(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const NT = performance.now(),
          dT = 0 === this.lastMs ? 0 : Math.min(NT - this.lastMs, 250) / 1e3;
        this.lastMs = NT;
        const {
          half: yT,
          low: rT,
          high: xT
        } = this.style.box, YT = Math.hypot(TT[0] - this.last[0], TT[1] - this.last[1], TT[2] - this.last[2]) > yT;
        if (this.last[0] = TT[0], this.last[1] = TT[1], this.last[2] = TT[2], YT && this.dispose(), (YT || NT >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = NT + 250, this.roofed = this.hasRoof(TT)), !this.api.particlesEnabled()) return void this.dispose();
        const GT = this.tier.perS * wT;
        if (this.roofed || GT <= 0) return void(this.budget = 0);
        const oT = this.at;
        let VT;
        oT[0] = TT[0], oT[1] = TT[1] + (rT + xT) / 2, oT[2] = TT[2], this.system ? (this.budget = Math.min(this.budget + GT * dT, GT / 4), VT = Math.floor(this.budget), this.budget -= VT) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: oT,
          half: this.boxHalfExtents
        }), VT = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), VT > 0 && (this.system.moveTo(oT, this.boxHalfExtents), this.system.emit(VT))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var TT;
        null === (TT = this.system) || void 0 === TT || TT.dispose(), this.system = null
      }
      hasRoof(TT) {
        let [wT, NT, dT] = TT;
        const yT = Math.floor(wT),
          rT = Math.floor(dT);
        let xT = 0;
        for (let YT = Math.floor(NT) + 1; YT <= Math.floor(NT) + this.style.box.high; YT++)
          if (xT = this.api.isSolidToPlayerBlockId(this.api.getBlockId(yT, YT, rT)) ? xT + 1 : 0, xT >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  64588: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => hT,
      f: () => GT
    });
    var dT = NT(3777),
      yT = NT(64083);

    function rT(TT, wT, NT, dT) {
      let [yT, rT, xT] = TT;
      return [{
        timeFraction: 0,
        minColor: [yT, rT, xT, 0]
      }, {
        timeFraction: NT,
        minColor: [yT, rT, xT, wT]
      }, {
        timeFraction: dT,
        minColor: [yT, rT, xT, wT]
      }, {
        timeFraction: 1,
        minColor: [yT, rT, xT, 0]
      }]
    }
    const xT = [8, 12],
      YT = .3,
      GT = {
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
          minLifeTime: xT[0] / yT.c,
          maxLifeTime: xT[1] / yT.c,
          minEmitPower: 1.1 * yT.c * .8,
          maxEmitPower: 1.1 * yT.c * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [YT, -1, YT],
          colorGradients: rT([245, 250, 255], .9, .12, .85),
          blendMode: dT.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      oT = [.9, 1.2],
      VT = [.04, .1],
      hT = {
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
          minLifeTime: oT[0] / yT.c,
          maxLifeTime: oT[1] / yT.c,
          minEmitPower: 14 * yT.c * .9,
          maxEmitPower: 14 * yT.c * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [VT[0], -1, VT[0]],
          dir2: [VT[1], -1, VT[1]],
          colorGradients: rT([190, 210, 235], .6, .08, .9),
          blendMode: dT.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40089: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => rT
    });
    var dT = NT(78);
    class yT {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(TT) {
        if (TT !== this.value) {
          this.value = TT;
          for (const TT of this.listeners) TT()
        }
      }
      claim(TT) {
        return this.set(TT), () => {
          this.value === TT && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function rT(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);