export const id = 193;
export const ids = [193];
export const modules = {
  40495: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      i: () => Uf,
      j: () => uf,
      k: () => rf,
      o: () => zf,
      q: () => Jf,
      s: () => wf
    });
    var bf = If(37375),
      ef = If(3982),
      Lf = If(3984),
      nf = If(11211),
      Ef = If(1761),
      af = If(40070),
      df = If(77),
      sf = If(88),
      Df = If(1474);

    function zf() {
      var ff;
      return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
        children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
      })
    }

    function uf(ff) {
      var tf;
      let {
        show: If
      } = ff;
      (0, Ef.f)(ef.h, (0, ef.D)());
      const af = null === (tf = (0, ef.D)()) || void 0 === tf ? void 0 : tf.menu;
      return (0, df.useEffect)((() => {
        var ff;
        If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
      }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
        showing: If,
        globallyUniqueKey: "clientGameMenu",
        children: null === af || void 0 === af ? void 0 : af.content
      })
    }
    const Xf = new Map;

    function of(ff) {
      let tf = Xf.get(ff);
      return tf || (tf = new af.d, Xf.set(ff, tf)), tf
    }

    function Cf(ff) {
      let {
        placement: tf = "bottom"
      } = ff;
      const If = (0, df.useRef)(null);
      return (0, df.useLayoutEffect)((() => of(tf).claim(If.current)), [tf]), (0, Df.jsx)("div", {
        ref: If,
        id: `clientGameHud-${tf}`,
        style: {
          display: "contents"
        }
      })
    }

    function wf(ff) {
      return (0, af.g)(of(ff))
    }

    function Uf(ff) {
      let {
        children: tf,
        placement: If = "bottom"
      } = ff;
      const bf = wf(If);
      return bf ? (0, sf.createPortal)(tf, bf) : null
    }
    const Jf = new af.d;

    function rf() {
      const ff = (0, af.g)(Jf);
      return (0, Df.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ff ? void 0 : {
          "--top-hud-floor": `${ff}px`
        },
        children: (0, Df.jsx)(Cf, {
          placement: "topCentre"
        })
      })
    }
  },
  37375: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(6279),
      ef = If(6282);

    function Lf(ff) {
      let {
        children: tf,
        showing: If,
        globallyUniqueKey: Lf,
        alwaysMountChildren: nf = !1,
        doGameplayStartStopOnShow: Ef = !0,
        keepsMovement: af = !1
      } = ff;
      return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
    }
  },
  37571: (ff, tf, If) => {
    If.d(tf, {
      D: () => zf,
      G: () => lf,
      e: () => Uf,
      g: () => wf,
      k: () => of,
      l: () => Cf,
      m: () => af,
      n: () => df,
      q: () => sf,
      r: () => Df,
      s: () => Jf,
      v: () => rf,
      z: () => Tf
    });
    var bf = If(77),
      ef = If(4531),
      Lf = If(4089),
      nf = If(28),
      Ef = If(5975);
    const af = 8,
      df = "InGameHeaderContainer",
      sf = "TopRightElements",
      Df = "TopRightAlerts";

    function zf(ff) {
      const [tf] = (0, ef.b)(), [If, Lf] = (0, bf.useState)(!1);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const tf = document.querySelector(`.${df}`),
          If = document.querySelector(`.${sf}`),
          bf = () => {
            const bf = ff.getBoundingClientRect(),
              ef = tf ? tf.getBoundingClientRect().right : 0,
              nf = If ? If.getBoundingClientRect().left : window.innerWidth,
              Ef = bf.left < ef + af,
              df = bf.right > nf - af;
            Lf(Ef || df)
          };
        bf();
        const ef = new ResizeObserver(bf);
        return ef.observe(ff), tf && ef.observe(tf), If && ef.observe(If), () => {
          ef.disconnect()
        }
      }), [ff, tf]), If
    }
    const uf = `.InGameUi .${df}`,
      Xf = [uf, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      of = `.InGameUi .${sf}`,
      Cf = `${of} .${Ef.d}`,
      wf = "cornerPushed",
      Uf = 1e3;

    function Jf(ff, tf, If) {
      for (const bf of If) tf.includes(bf) || ff.observe(bf);
      for (const bf of tf) If.includes(bf) || ff.unobserve(bf);
      return If
    }

    function rf(ff, tf) {
      return Of(ff).some((ff => kf(ff, tf)))
    }

    function Tf(ff, tf) {
      return Of(ff).some((ff => {
        var If;
        return ff.getBoundingClientRect().bottom > tf.top && 0 !== (null === (If = ff.closest(`.${Ef.g}-exit`)) || void 0 === If ? void 0 : If.getBoundingClientRect().height) && kf(ff, tf)
      }))
    }

    function Of(ff) {
      return Array.from(ff.querySelectorAll(`:scope > .${Ef.g} .NotificationToast`))
    }

    function kf(ff, tf) {
      const If = ff.getBoundingClientRect(),
        bf = new DOMMatrixReadOnly(getComputedStyle(ff).transform).m41;
      return If.width > 0 && tf.left < If.right - bf + af && tf.right > If.left - bf - af
    }
    const Kf = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff,
        If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ef, df] = (0, bf.useState)(Kf), sf = (0, bf.useRef)(null);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const bf = new ResizeObserver((() => {
          Of()
        }));
        bf.observe(ff), tf && tf !== ff && bf.observe(tf);
        let Ef = [],
          zf = null;

        function wf(ff, tf, If) {
          df((bf => bf.top === ff && bf.bottom === tf && bf.belowToasts === If ? bf : {
            top: ff,
            bottom: tf,
            belowToasts: If
          }))
        }

        function Tf(ff) {
          var If, bf;
          const ef = null !== (If = null === tf || void 0 === tf || null === (bf = tf.offsetParent) || void 0 === bf ? void 0 : bf.getBoundingClientRect().top) && void 0 !== If ? If : 0;
          return Math.ceil(ff + af / 2) - Math.round(ef)
        }

        function Of() {
          var tf;
          const Lf = ff.getBoundingClientRect(),
            nf = Math.ceil(Lf.bottom),
            df = function() {
              var ff, tf;
              const If = Xf.map((ff => document.querySelector(ff))).filter((ff => null !== ff));
              zf = ef ? document.querySelector(Cf) : null;
              const Lf = null === (ff = zf) || void 0 === ff ? void 0 : ff.closest(of),
                nf = null === (tf = zf) || void 0 === tf ? void 0 : tf.closest(`.${Df}`);
              return Ef = Jf(bf, Ef, zf && Lf && nf ? [...If, zf, Lf, nf] : If), If
            }(),
            sf = function(ff) {
              if (!zf) return null;
              const tf = zf.getBoundingClientRect();
              return tf.height <= 0 ? null : rf(zf, ff) ? Tf(tf.bottom) : null
            }(Lf),
            Uf = df.filter((ff => {
              const tf = ff.getBoundingClientRect();
              return tf.width > 0 && tf.height > 0 && Lf.left < tf.right + af && Lf.right > tf.left - af
            }));
          if (0 === Uf.length && !If) return void wf(null, nf, sf);
          const Of = df.find((ff => ff.matches(uf)));
          wf(Tf(Math.max(null !== (tf = null === Of || void 0 === Of ? void 0 : Of.getBoundingClientRect().bottom) && void 0 !== tf ? tf : 0, ...Uf.map((ff => ff.getBoundingClientRect().bottom)))), nf, sf)
        }
        sf.current = Of;
        const kf = setInterval(Of, Uf);
        Of(), window.addEventListener("resize", Of);
        const Kf = (0, nf.g)(Lf.i, Of);
        return () => {
          sf.current = null, bf.disconnect(), clearInterval(kf), window.removeEventListener("resize", Of), Kf()
        }
      }), [ff, tf, If, ef]), (0, bf.useLayoutEffect)((() => {
        var ff;
        null === (ff = sf.current) || void 0 === ff || ff.call(sf)
      }), [Ef.top, Ef.belowToasts]), Ef
    }
  },
  40519: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => ef,
      f: () => Lf
    });
    var bf = If(77);

    function ef(ff) {
      return Ef(ff, af)
    }

    function Lf(ff) {
      return Ef(ff, df)
    }

    function nf(ff) {
      return `${Math.floor(ff/60)}:${String(ff%60).padStart(2,"0")}`
    }

    function Ef(ff, tf) {
      const [, If] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        if (0 === ff) return;
        const bf = window.setInterval((() => {
          const bf = tf(ff);
          If((tf => (null === tf || void 0 === tf ? void 0 : tf.endsAt) === ff && tf.value === bf ? tf : {
            endsAt: ff,
            value: bf
          }))
        }), 250);
        return () => {
          window.clearInterval(bf)
        }
      }), [ff, tf]), tf(ff)
    }

    function af(ff) {
      return (ff - performance.now()) / 1e3
    }

    function df(ff) {
      return Math.max(0, Math.ceil(af(ff)))
    }
  },
  11211: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      e: () => ef
    });
    let bf = null;
    const ef = function(ff) {
        const tf = {
          cycle: ff,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return bf = tf, () => {
          bf === tf && (bf = null)
        }
      },
      Lf = () => {
        var ff;
        return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
      }
  },
  64095: (ff, tf, If) => {
    If.d(tf, {
      d: () => bf,
      h: () => Lf
    });
    const bf = 1 / .6,
      ef = {
        kind: "smokePuff"
      };
    class Lf {
      constructor(ff, tf, If) {
        this.style = ff, this.capacity = tf, this.half = If, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ff, tf, If) {
        var bf;
        let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (If === this.lastFrame) return !1;
        if (this.lastFrame = If, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Lf = null !== (bf = this.particles) && void 0 !== bf ? bf : this.make(ff, tf, If);
        return Lf && (Lf.moveTo(tf, this.half), Lf.emit(ef)), !0
      }
      make(ff, tf, If) {
        if (If - this.failedFrame < this.retryFrames && If >= this.failedFrame) return null;
        const Lf = ff.createParticles(function(ff, tf) {
          var If;
          const [
            [Lf, nf, Ef],
            [af, df, sf]
          ] = ff.colours, [Df, zf] = "number" === typeof ff.alpha ? [ff.alpha, ff.alpha] : ff.alpha;
          return {
            texture: null !== (If = ff.texture) && void 0 !== If ? If : ff.soft ? ef : "square_particle",
            capacity: tf,
            minLifeTime: ff.life[0] / bf,
            maxLifeTime: ff.life[1] / bf,
            minEmitPower: ff.power[0] * bf,
            maxEmitPower: ff.power[1] * bf,
            minSize: ff.size[0],
            maxSize: ff.size[1],
            emitRate: 0,
            gravity: [0, ff.lift * bf * bf, 0],
            dir1: [-ff.spread, 1, -ff.spread],
            dir2: [ff.spread, 1, ff.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Lf, nf, Ef, Df],
              maxColor: [af, df, sf, zf]
            }, {
              timeFraction: 1,
              minColor: [Lf, nf, Ef, 0],
              maxColor: [af, df, sf, 0]
            }],
            blendMode: ff.blendMode
          }
        }(this.style, this.capacity), {
          pos: tf,
          half: this.half
        });
        return Lf.isLive() ? (this.retryFrames = 0, this.particles = Lf, Lf) : (Lf.dispose(), this.failedFrame = If, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ff;
        null === (ff = this.particles) || void 0 === ff || ff.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  64607: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    var bf = If(99);
    class ef {
      constructor(ff, tf) {
        this.api = ff, this.style = tf, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, bf.isMobile)() ? tf.touch : tf.desktop;
        const {
          half: If,
          low: ef,
          high: Lf
        } = tf.box;
        this.boxHalfExtents = [If, (Lf - ef) / 2, If]
      }
      onAfterRender(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const If = performance.now(),
          bf = 0 === this.lastMs ? 0 : Math.min(If - this.lastMs, 250) / 1e3;
        this.lastMs = If;
        const {
          half: ef,
          low: Lf,
          high: nf
        } = this.style.box, Ef = Math.hypot(ff[0] - this.last[0], ff[1] - this.last[1], ff[2] - this.last[2]) > ef;
        if (this.last[0] = ff[0], this.last[1] = ff[1], this.last[2] = ff[2], Ef && this.dispose(), (Ef || If >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = If + 250, this.roofed = this.hasRoof(ff)), !this.api.particlesEnabled()) return void this.dispose();
        const af = this.tier.perS * tf;
        if (this.roofed || af <= 0) return void(this.budget = 0);
        const df = this.at;
        let sf;
        df[0] = ff[0], df[1] = ff[1] + (Lf + nf) / 2, df[2] = ff[2], this.system ? (this.budget = Math.min(this.budget + af * bf, af / 4), sf = Math.floor(this.budget), this.budget -= sf) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: df,
          half: this.boxHalfExtents
        }), sf = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), sf > 0 && (this.system.moveTo(df, this.boxHalfExtents), this.system.emit(sf))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ff;
        null === (ff = this.system) || void 0 === ff || ff.dispose(), this.system = null
      }
      hasRoof(ff) {
        let [tf, If, bf] = ff;
        const ef = Math.floor(tf),
          Lf = Math.floor(bf);
        let nf = 0;
        for (let Ef = Math.floor(If) + 1; Ef <= Math.floor(If) + this.style.box.high; Ef++)
          if (nf = this.api.isSolidToPlayerBlockId(this.api.getBlockId(ef, Ef, Lf)) ? nf + 1 : 0, nf >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  64612: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      d: () => af
    });
    var bf = If(3658),
      ef = If(64095);

    function Lf(ff, tf, If, bf) {
      let [ef, Lf, nf] = ff;
      return [{
        timeFraction: 0,
        minColor: [ef, Lf, nf, 0]
      }, {
        timeFraction: If,
        minColor: [ef, Lf, nf, tf]
      }, {
        timeFraction: bf,
        minColor: [ef, Lf, nf, tf]
      }, {
        timeFraction: 1,
        minColor: [ef, Lf, nf, 0]
      }]
    }
    const nf = [8, 12],
      Ef = .3,
      af = {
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
          minLifeTime: nf[0] / ef.d,
          maxLifeTime: nf[1] / ef.d,
          minEmitPower: 1.1 * ef.d * .8,
          maxEmitPower: 1.1 * ef.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Ef, -1, Ef],
          colorGradients: Lf([245, 250, 255], .9, .12, .85),
          blendMode: bf.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      df = [.9, 1.2],
      sf = [.04, .1],
      Df = {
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
          minLifeTime: df[0] / ef.d,
          maxLifeTime: df[1] / ef.d,
          minEmitPower: 14 * ef.d * .9,
          maxEmitPower: 14 * ef.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [sf[0], -1, sf[0]],
          dir2: [sf[1], -1, sf[1]],
          colorGradients: Lf([190, 210, 235], .6, .08, .9),
          blendMode: bf.f.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40070: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => Lf
    });
    var bf = If(77);
    class ef {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ff) {
        if (ff !== this.value) {
          this.value = ff;
          for (const ff of this.listeners) ff()
        }
      }
      claim(ff) {
        return this.set(ff), () => {
          this.value === ff && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Lf(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);