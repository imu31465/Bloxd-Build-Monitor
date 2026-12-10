export const id = 255;
export const ids = [255];
export const modules = {
  40238: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(77),
      ef = If(5132);

    function Lf(ff, tf, If) {
      const Lf = (0, bf.useRef)(null),
        {
          width: nf,
          height: Ef
        } = (0, ef.b)(ff);
      (0, bf.useEffect)((() => {
        const If = tf(ff.current);
        return Lf.current = If, () => {
          If.close(), Lf.current = null
        }
      }), [ff, tf]), (0, bf.useEffect)((() => {
        nf <= 0 || Ef <= 0 || Lf.current.resize(nf, Ef)
      }), [nf, Ef]), (0, bf.useEffect)((() => {
        Lf.current.show(If)
      }), [If])
    }
  },
  40216: (ff, tf, If) => {
    If.d(tf, {
      e: () => zf,
      f: () => Df,
      i: () => af
    });
    var bf = If(40228),
      ef = If(40223);

    function Lf(ff, tf) {
      let [If, bf, ef] = ff;
      return [0, .5, 1].map((ff => ({
        timeFraction: ff,
        rotation: {
          nn: "catmull-rom-spline",
          point: [If, bf, ef + (.5 === ff ? tf : 0)]
        }
      })))
    }

    function nf(ff, tf, If) {
      return {
        HL: 3200,
        loop: !0,
        tn: {
          Root: {
            timeline: [0, .5, 1].map((ff => ({
              timeFraction: ff,
              position: {
                nn: "catmull-rom-spline",
                point: [0, .5 === ff ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ff => ({
              timeFraction: ff,
              rotation: {
                nn: "catmull-rom-spline",
                point: [0, .25 === ff ? .12 : .75 === ff ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Lf(ff, If)
          },
          ArmRightMesh: {
            timeline: Lf(tf, -If)
          }
        }
      }
    }
    const Ef = nf([0, 0, 0], [0, 0, 0], .07),
      af = (0, ef.c)((0, bf.e)(Ef), "mobIdle"),
      df = nf([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      sf = nf([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Df = (0, ef.c)((0, bf.e)(df), "gunReady"),
      zf = (0, ef.c)((0, bf.e)(sf), "gunAimed")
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
  40223: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      e: () => Lf
    });
    const bf = new WeakMap;

    function ef(ff, tf) {
      return bf.set(ff, tf), ff
    }

    function Lf(ff) {
      var tf;
      return null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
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
  },
  66660: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      FrontlineMvpLineup: () => sf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(37459),
      Ef = If(40216),
      af = If(40238),
      df = If(1474);
    const sf = (0, bf.memo)((function(ff) {
      let {
        players: tf,
        className: If
      } = ff;
      const ef = (0, bf.useRef)(null),
        sf = (0, bf.useMemo)((() => tf.map((ff => {
          let {
            cosmetics: tf,
            size: If,
            heldGun: bf
          } = ff;
          return {
            cosmetics: tf,
            size: If,
            Gk: bf.name,
            animation: bf.aimed ? Ef.e : Ef.f
          }
        }))), [tf]),
        Df = function(ff) {
          const [tf, If] = (0, bf.useState)([]);
          return (0, bf.useEffect)((() => {
            If(ff.map((() => !1)));
            const tf = ff.map(((ff, tf) => {
              let {
                showAfterMs: bf
              } = ff;
              return window.setTimeout((() => {
                If((ff => ff.map(((ff, If) => ff || If === tf))))
              }), bf)
            }));
            return () => {
              for (const ff of tf) window.clearTimeout(ff)
            }
          }), [ff]), tf
        }(tf),
        zf = (0, bf.useMemo)((() => ({
          figures: sf,
          shown: Df
        })), [sf, Df]);
      return (0, af.c)(ef, nf.c, zf), (0, df.jsx)("div", {
        className: Lf()("MobPreview", If),
        ref: ef
      })
    }))
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);