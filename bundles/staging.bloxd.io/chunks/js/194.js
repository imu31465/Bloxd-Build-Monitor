export const id = 194;
export const ids = [194];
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
  64107: (ff, tf, If) => {
    If.d(tf, {
      b: () => af,
      f: () => nf,
      i: () => Ef,
      k: () => df,
      m: () => Df,
      q: () => zf,
      u: () => sf
    });
    const bf = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ef = [0, 1, 2, 0, 2, 3],
      Lf = [4, 5];

    function nf(ff, tf, If, bf, ef) {
      for (let nf = 0; nf < 6; nf++) Lf.includes(nf) === ef && uf(ff, tf, If, bf, nf)
    }

    function Ef(ff, tf, If, bf) {
      for (let ef = 0; ef < 6; ef++) uf(ff, tf, If, bf, ef)
    }

    function af(ff, tf, If, bf, ef) {
      for (let Lf = 0; Lf < 3; Lf++) {
        const [nf, af] = [(Lf + 1) % 3, (Lf + 2) % 3];
        for (const df of [-1, 1])
          for (const sf of [-1, 1]) {
            const Df = [If[0], If[1], If[2]];
            Df[nf] += df * bf[nf] / 2, Df[af] += sf * bf[af] / 2;
            const zf = [ef, ef, ef];
            zf[Lf] = bf[Lf] + ef, Ef(ff, tf, Df, zf)
          }
      }
    }

    function df(ff, tf, If, Lf, nf) {
      for (let Ef = 0; Ef < 6; Ef++)
        for (const af of [0, 1]) {
          const [df, sf, Df] = [af + 2, af + 1, (af + 3) % 4], zf = ff.length / 3;
          for (const [tf, ef] of [
              [af, sf],
              [df, sf],
              [df, Df],
              [af, Df]
            ])
            for (let af = 0; af < 3; af++) {
              const df = bf[3 * (4 * Ef + tf) + af],
                sf = bf[3 * (4 * Ef + ef) + af];
              ff.push((df + (sf - df) * nf) * Lf / 2 + If[af])
            }
          for (const ff of ef) tf.push(zf + ff)
        }
    }

    function sf(ff, tf, If) {
      const bf = [tf[0] - ff[0], tf[1] - ff[1], tf[2] - ff[2]],
        ef = [(ff[0] + tf[0]) / 2, (ff[1] + tf[1]) / 2, (ff[2] + tf[2]) / 2],
        Lf = [];
      for (let nf = 0; nf < 3; nf++) {
        const Ef = (nf + 1) % 3,
          af = (nf + 2) % 3;
        for (const df of [ff[Ef], tf[Ef]])
          for (const sf of [ff[af], tf[af]]) {
            const ff = [0, 0, 0],
              tf = [If, If, If];
            ff[nf] = ef[nf], tf[nf] = bf[nf] + If, ff[Ef] = df, ff[af] = sf, Lf.push([ff, tf])
          }
      }
      return Lf
    }

    function Df(ff, tf, If) {
      const bf = tf[0][0],
        ef = [],
        Lf = [];
      for (const [nf, af] of tf) Ef(ef, Lf, [nf[0] - bf[0], nf[1] - bf[1], nf[2] - bf[2]], af);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function zf(ff, tf, If, bf) {
      const ef = [],
        Lf = [];
      for (const [nf, af, df, sf, Df, zf] of tf) Ef(ef, Lf, [sf + .5, Df + .5, zf + .5], [nf, af, df]);
      return ff.createGameMesh({
        positions: ef,
        indices: Lf
      }, If, bf)
    }

    function uf(ff, tf, If, Lf, nf) {
      let [Ef, af, df] = If, [sf, Df, zf] = Lf;
      const uf = ff.length / 3;
      for (let ef = 4 * nf; ef < 4 * nf + 4; ef++) ff.push(bf[3 * ef] * sf / 2 + Ef, bf[3 * ef + 1] * Df / 2 + af, bf[3 * ef + 2] * zf / 2 + df);
      for (const bf of ef) tf.push(uf + bf)
    }
  },
  64300: (ff, tf, If) => {
    If.d(tf, {
      c: () => Ef
    });
    var bf = If(64294);
    const ef = 5,
      Lf = [0, 0, 0],
      nf = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Ef(ff, tf, If, Ef, af, df) {
      let [sf, Df, zf] = Ef;
      const uf = (sf + .5 - If[0]) ** 2 + (Df - If[1]) ** 2 + (zf + .5 - If[2]) ** 2;
      let Xf = null;
      uf <= df ** 2 && (Lf[0] = sf + .5, Lf[1] = Df + af, Lf[2] = zf + .5, Xf = tf.projectWorldPosToViewport(Lf));
      const of = null !== Xf && Xf.x > -ef && Xf.x < 100 + ef && Xf.y > -ef && Xf.y < 100 + ef;
      return (0, bf.d)(ff, !of), of ? (nf.x = Xf.x, nf.y = Xf.y, nf.distSq = uf, nf) : null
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
  },
  64294: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      d: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff) {
      let tf = bf.get(ff);
      return tf || (tf = {
        hidden: ff.hidden,
        x: NaN,
        y: NaN
      }, bf.set(ff, tf)), tf
    }

    function Lf(ff, tf) {
      const If = ef(ff);
      If.hidden !== tf && (If.hidden = tf, ff.hidden = tf)
    }

    function nf(ff, tf, If) {
      const bf = ef(ff);
      bf.x === tf && bf.y === If || (bf.x = tf, bf.y = If, ff.style.translate = `${tf}vw ${If}vh`)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);