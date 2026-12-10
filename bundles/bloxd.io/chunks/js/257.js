export const id = 257;
export const ids = [257];
export const modules = {
  53212: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      CharacterPreview: () => wf
    });
    var bf = If(77),
      ef = If(5132),
      Lf = If(755),
      nf = If(4240),
      Ef = If(37471),
      af = If(37459),
      df = If(5085),
      sf = If(4534),
      Df = If(1494),
      zf = If(1474);

    function uf(ff, tf, If) {
      let {
        framing: bf,
        owner: ef
      } = If;
      try {
        (0, Df.logClientErrorFromEveryPage)(tf, {
          site: "characterPreview",
          step: ff,
          framing: bf,
          owner: ef,
          client: af.e.client()
        })
      } catch (Lf) {
        console.warn("Failed to log the character preview's failure", Lf)
      }
    }
    let Xf = null;
    const of = [], Cf = .6 * Math.PI, wf = (0, bf.memo)((0, bf.forwardRef)((function(ff, tf) {
      let {
        onReady: If,
        onDrawn: Df,
        onSetupFailed: wf,
        owner: Uf = "other",
        framing: Jf = "player",
        forcedCosmetics: rf,
        uc: Tf,
        emotePlaySeq: Of,
        turntableFromYaw: kf = null,
        nametag: Kf
      } = ff;
      const lf = (0, bf.useRef)(null),
        {
          width: Bf,
          height: Qf
        } = (0, ef.b)(lf),
        Yf = (0, bf.useRef)({
          width: Bf,
          height: Qf
        });
      Yf.current = {
        width: Bf,
        height: Qf
      };
      const Af = (0, bf.useRef)(null),
        Sf = (0, bf.useRef)({}),
        Vf = (0, bf.useRef)({}),
        [jf, Rf] = (0, bf.useState)(!1),
        Pf = (0, bf.useRef)(If);
      Pf.current = If;
      const yf = (0, bf.useRef)(Df);
      yf.current = Df;
      const mf = (0, bf.useRef)(wf);
      mf.current = wf;
      const hf = (0, bf.useRef)(null),
        vf = (0, bf.useRef)(!1),
        Nf = (0, bf.useRef)(Kf);
      Nf.current = Kf;
      const Gf = (0, bf.useRef)(0),
        Zf = (0, bf.useRef)(!1),
        xf = (0, bf.useRef)({
          framing: Jf,
          owner: Uf
        }),
        Mf = (0, bf.useCallback)((() => {
          const ff = Af.current;
          if (!ff || !yf.current || vf.current || !Zf.current) return;
          const tf = {};
          hf.current = tf, queueMicrotask((() => {
            if (hf.current !== tf) return;
            const If = Promise.all(Lf.t.map((tf => ff.untilDrawn(tf)))).then((() => !0), (tf => (console.error("Failed to draw the character preview", tf), Af.current === ff && ff.isReady() && uf("draw", tf, xf.current), !1))),
              bf = new Promise((ff => {
                setTimeout((() => {
                  ff(!1)
                }), 1e4)
              }));
            Promise.race([If, bf]).then((If => {
              const bf = yf.current;
              Af.current === ff && hf.current === tf && !vf.current && bf && (vf.current = !0, bf(If))
            }))
          }))
        }), []);
      return (0, bf.useImperativeHandle)(tf, (() => {
        const ff = (ff, tf) => {
          var If;
          (Sf.current[ff] = tf, null !== rf && void 0 !== rf && rf[ff]) || (null === (If = Af.current) || void 0 === If || If.setCosmetic(ff, tf), Mf())
        };
        return {
          updateCosmetic: ff,
          setAllCosmetics(tf) {
            for (const bf of Lf.t) {
              var If;
              ff(bf, null !== (If = tf[bf]) && void 0 !== If ? If : (0, nf.c)(bf))
            }
          },
          isReady() {
            var ff, tf;
            return null !== (ff = null === (tf = Af.current) || void 0 === tf ? void 0 : tf.isReady()) && void 0 !== ff && ff
          },
          resetCamera() {
            var ff;
            null === (ff = Af.current) || void 0 === ff || ff.resetCamera()
          },
          setOrbit(ff) {
            var tf;
            null === (tf = Af.current) || void 0 === tf || tf.setOrbit(ff)
          },
          turnCamera(ff) {
            var tf;
            const If = Ef.e[Jf];
            null === (tf = Af.current) || void 0 === tf || tf.setOrbit({
              ...If,
              yaw: If.yaw + ff
            })
          },
          async ensureReadyForCapture(ff) {
            var tf;
            await (null === (tf = Af.current) || void 0 === tf ? void 0 : tf.untilDrawn(ff))
          },
          getDevTools() {
            var ff;
            return null !== (ff = Af.current) && void 0 !== ff && ff.isReady() ? Af.current.dev : null
          },
          hideNametag() {
            var ff;
            return Gf.current++, null === (ff = Af.current) || void 0 === ff || ff.setNametag(null), () => {
              var ff, tf;
              (Gf.current--, 0 === Gf.current) && (null === (ff = Af.current) || void 0 === ff || ff.setNametag(null !== (tf = Nf.current) && void 0 !== tf ? tf : null))
            }
          }
        }
      }), [rf, Jf, Mf]), (0, bf.useEffect)((() => {
        const ff = df.d.register(Uf);
        let tf = !0;
        const If = ff => {
          const If = Af.current,
            bf = af.e.openCharacter(lf.current, Jf);
          if (Af.current = bf, Xf = bf, If) {
            If.close();
            const {
              width: ff,
              height: tf
            } = Yf.current;
            ff > 0 && tf > 0 && bf.resize(ff, tf)
          }
          Vf.current = {}, Rf(!1), bf.ready.then((() => {
            if (tf && Af.current === bf)
              if (Rf(!0), ff) {
                bf.resetCamera();
                for (const ff of Lf.t) {
                  var If;
                  bf.setCosmetic(ff, null !== (If = Sf.current[ff]) && void 0 !== If ? If : (0, nf.c)(ff))
                }
              } else Pf.current()
          })).catch((ff => {
            var If;
            (console.error("Failed to set up the character preview", ff), tf && Af.current === bf) && (uf("setup", ff, xf.current), null === (If = mf.current) || void 0 === If || If.call(mf))
          }))
        };
        If(!1);
        const bf = {
          reopen: () => {
            If(!0)
          }
        };
        return of.push(bf), () => {
          tf = !1, ff();
          const If = Af.current;
          Xf === If && (If.resetCamera(), Xf = null), If.close(), Af.current = null;
          const ef = of.indexOf(bf);
          if (of.splice(ef, 1), ef === of.length && ef > 0) {
            const ff = of [ef - 1];
            queueMicrotask((() => {
              of.at(-1) === ff && null === Xf && af.e.sharesCharacter() && ff.reopen()
            }))
          }
        }
      }), []), (0, bf.useEffect)((() => {
        Bf <= 0 || Qf <= 0 || Af.current.resize(Bf, Qf)
      }), [Bf, Qf]), (0, bf.useEffect)((() => {
        if (!jf) return;
        const ff = Vf.current;
        for (const tf of Lf.t) {
          const If = null === rf || void 0 === rf ? void 0 : rf[tf],
            bf = ff[tf];
          If && If !== bf ? Af.current.setCosmetic(tf, If) : !If && bf && Sf.current[tf] && Af.current.setCosmetic(tf, Sf.current[tf])
        }
        Vf.current = {
          ...rf
        }, Zf.current = !0, Mf()
      }), [rf, jf, Mf]), (0, bf.useEffect)((() => {
        jf && Af.current.playEmote(null !== Tf && void 0 !== Tf ? Tf : null)
      }), [Tf, Of, jf]), (0, bf.useEffect)((() => {
        jf && 0 === Gf.current && Af.current.setNametag(null !== Kf && void 0 !== Kf ? Kf : null)
      }), [Kf, jf]), (0, bf.useEffect)((() => {
        if (!jf || null === kf) return;
        const ff = Af.current,
          {
            pitch: tf,
            radius: If
          } = Ef.e[Jf];
        if ((0, sf.d)()) return ff.setOrbit({
          yaw: kf + Cf,
          pitch: tf,
          radius: If
        }), () => {
          Xf === ff && ff.resetCamera()
        };
        const bf = performance.now();
        let ef = 0;
        const Lf = nf => {
          Af.current === ff && (ff.setOrbit({
            yaw: kf + (nf - bf) / 6e3 * 2 * Math.PI,
            pitch: tf,
            radius: If
          }), ef = requestAnimationFrame(Lf))
        };
        return ef = requestAnimationFrame(Lf), () => {
          cancelAnimationFrame(ef), Xf === ff && ff.resetCamera()
        }
      }), [jf, kf]), (0, zf.jsx)("div", {
        className: "CharCustomisationPreview",
        ref: lf
      })
    })))
  },
  37471: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    const bf = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ef = {
        ...bf,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Lf = {
        player: bf,
        store: ef,
        showcase: {
          ...ef,
          target: [0, 1.9, 0]
        }
      }
  },
  37467: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      d: () => df
    });
    var bf = If(1903),
      ef = If(37471);

    function Lf(ff) {
      var tf;
      return {
        ...ef.e.store,
        yaw: ef.e.store.yaw + (null !== (tf = bf.b[ff].previewYaw) && void 0 !== tf ? tf : 0)
      }
    }

    function nf(ff, tf) {
      ff instanceof Promise ? ff.then(tf).catch((ff => {
        console.error("Couldn't open the preview", ff)
      })) : tf(ff)
    }
    class Ef {
      constructor(ff) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nf(ff, (ff => {
          this.closed ? ff.close() : (this.opened = ff, null !== this.size && ff.resize(this.size.width, this.size.height), null !== this.view && ff.show(this.view))
        }))
      }
      show(ff) {
        var tf;
        this.view = ff, null === (tf = this.opened) || void 0 === tf || tf.show(ff)
      }
      resize(ff, tf) {
        var If;
        this.size = {
          width: ff,
          height: tf
        }, null === (If = this.opened) || void 0 === If || If.resize(ff, tf)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    class af {
      constructor(ff) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ff).then((ff => ff.ready)), nf(ff, (ff => {
          if (this.closed) ff.close();
          else {
            this.opened = ff, null !== this.size && ff.resize(...this.size);
            for (const [tf, If] of this.cosmetics) ff.setCosmetic(tf, If);
            null !== this.armour && ff.setArmour(this.armour), this.still && ff.setStill(!0), this.parked && ff.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ff, tf;
        return null !== (ff = null === (tf = this.opened) || void 0 === tf ? void 0 : tf.isReady()) && void 0 !== ff && ff
      }
      setCosmetic(ff, tf) {
        var If;
        this.cosmetics.set(ff, tf), null === (If = this.opened) || void 0 === If || If.setCosmetic(ff, tf)
      }
      setNametag(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setNametag(ff)
      }
      playEmote(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.playEmote(ff)
      }
      setArmour(ff) {
        var tf;
        this.armour = ff, null === (tf = this.opened) || void 0 === tf || tf.setArmour(ff)
      }
      setParked(ff) {
        var tf;
        this.parked = ff, null === (tf = this.opened) || void 0 === tf || tf.setParked(ff)
      }
      setStill(ff) {
        var tf;
        this.still = ff, null === (tf = this.opened) || void 0 === tf || tf.setStill(ff)
      }
      setOrbit(ff) {
        var tf;
        null === (tf = this.opened) || void 0 === tf || tf.setOrbit(ff)
      }
      resetCamera() {
        var ff;
        null === (ff = this.opened) || void 0 === ff || ff.resetCamera()
      }
      async untilDrawn(ff) {
        var tf;
        await this.ready, await (null === (tf = this.opened) || void 0 === tf ? void 0 : tf.untilDrawn(ff))
      }
      resize() {
        for (var ff, tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        this.size = If, null === (ff = this.opened) || void 0 === ff || ff.resize(...If)
      }
      close() {
        var ff;
        this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
      }
    }
    const df = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ff) {
        this.host = ff
      }
      setDefaultHost(ff) {
        this.makeDefault = ff
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ff) {
        return new Ef(this.current().openMob(ff))
      }
      openPet(ff) {
        return new Ef(this.current().openPet(ff))
      }
      openMobLineup(ff) {
        return new Ef(this.current().openMobLineup(ff))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ff, tf) {
        return new af(this.current().openCharacter(ff, tf))
      }
    }
  },
  37459: (ff, tf, If) => {
    If.d(tf, {
      b: () => bf.b,
      c: () => nf,
      e: () => bf.d
    });
    var bf = If(37467);
    class ef {
      constructor(ff) {
        this.load = ff, this.loaded = null, this.loading = null
      }
      run(ff) {
        return null !== this.loaded ? ff(this.loaded) : (this.loading ??= this.load().then((ff => (this.loaded = ff, ff)), (ff => {
          throw this.loading = null, ff
        })), this.loading.then(ff))
      }
    }
    class Lf {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ef((() => Promise.all([If.e(97), If.e(131), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(319), If.e(299), If.e(298), If.e(104), If.e(284), If.e(129), If.e(287), If.e(233), If.e(153), If.e(198), If.e(103), If.e(318), If.e(121), If.e(277)]).then((() => If(42441))))), this.characterScene = new ef((() => Promise.all([If.e(97), If.e(131), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(190), If.e(319), If.e(299), If.e(298), If.e(104), If.e(253), If.e(284), If.e(129), If.e(287), If.e(125), If.e(233), If.e(153), If.e(198), If.e(103), If.e(318), If.e(121), If.e(197)]).then((() => If(43457)))))
      }
      openMob(ff) {
        return this.mobScene.run((tf => tf.openMobPreview(ff)))
      }
      openPet(ff) {
        return this.mobScene.run((tf => tf.openPetPreview(ff)))
      }
      openMobLineup(ff) {
        return this.mobScene.run((tf => tf.openMobLineupPreview(ff)))
      }
      openCharacter(ff, tf) {
        return this.characterScene.run((If => If.openCharacterPreview(ff, tf)))
      }
    }

    function nf(ff) {
      return bf.d.openMobLineup(ff)
    }
    bf.d.setDefaultHost((() => new Lf))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);