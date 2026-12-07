export const id = 249;
export const ids = [249];
export const modules = {
  56767: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(4805);

    function Hb(bb, Lb, Qb) {
      const Hb = (0, Yb.useRef)(null),
        {
          width: Sb,
          height: rb
        } = (0, Vb.c)(bb);
      (0, Yb.useEffect)((() => {
        const Qb = Lb(bb.current);
        return Hb.current = Qb, () => {
          Qb.close(), Hb.current = null
        }
      }), [bb, Lb]), (0, Yb.useEffect)((() => {
        Sb <= 0 || rb <= 0 || Hb.current.resize(Sb, rb)
      }), [Sb, rb]), (0, Yb.useEffect)((() => {
        Hb.current.show(Qb)
      }), [Qb])
    }
  },
  56758: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      e: () => Fb,
      f: () => fb
    });
    var Yb = Qb(40692),
      Vb = Qb(42316);

    function Hb(bb, Lb) {
      let [Qb, Yb, Vb] = bb;
      return [0, .5, 1].map((bb => ({
        timeFraction: bb,
        rotation: {
          AV: "catmull-rom-spline",
          point: [Qb, Yb, Vb + (.5 === bb ? Lb : 0)]
        }
      })))
    }

    function Sb(bb, Lb, Qb) {
      return {
        HV: 3200,
        loop: !0,
        rV: {
          Root: {
            timeline: [0, .5, 1].map((bb => ({
              timeFraction: bb,
              position: {
                AV: "catmull-rom-spline",
                point: [0, .5 === bb ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((bb => ({
              timeFraction: bb,
              rotation: {
                AV: "catmull-rom-spline",
                point: [0, .25 === bb ? .12 : .75 === bb ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Hb(bb, Qb)
          },
          ArmRightMesh: {
            timeline: Hb(Lb, -Qb)
          }
        }
      }
    }
    const rb = Sb([0, 0, 0], [0, 0, 0], .07),
      fb = (0, Vb.d)((0, Yb.g)(rb), "mobIdle"),
      mb = Sb([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Ab = Sb([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Fb = (0, Vb.d)((0, Yb.g)(mb), "gunReady"),
      wb = (0, Vb.d)((0, Yb.g)(Ab), "gunAimed")
  },
  36893: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    const Yb = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Vb = {
        ...Yb,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Hb = {
        player: Yb,
        store: Vb,
        showcase: {
          ...Vb,
          target: [0, 1.9, 0]
        }
      }
  },
  42316: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb, Lb) {
      return Yb.set(bb, Lb), bb
    }

    function Hb(bb) {
      var Lb;
      return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
    }
  },
  36889: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      f: () => mb
    });
    var Yb = Qb(1933),
      Vb = Qb(36893);

    function Hb(bb) {
      var Lb;
      return {
        ...Vb.c.store,
        yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
      }
    }

    function Sb(bb, Lb) {
      bb instanceof Promise ? bb.then(Lb).catch((bb => {
        console.error("Couldn't open the preview", bb)
      })) : Lb(bb)
    }
    class rb {
      constructor(bb) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Sb(bb, (bb => {
          this.closed ? bb.close() : (this.opened = bb, null !== this.size && bb.resize(this.size.width, this.size.height), null !== this.view && bb.show(this.view))
        }))
      }
      show(bb) {
        var Lb;
        this.view = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.show(bb)
      }
      resize(bb, Lb) {
        var Qb;
        this.size = {
          width: bb,
          height: Lb
        }, null === (Qb = this.opened) || void 0 === Qb || Qb.resize(bb, Lb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    class fb {
      constructor(bb) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
          if (this.closed) bb.close();
          else {
            this.opened = bb, null !== this.size && bb.resize(...this.size);
            for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
            null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
      }
      setCosmetic(bb, Lb) {
        var Qb;
        this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
      }
      setNametag(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setNametag(bb)
      }
      playEmote(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.playEmote(bb)
      }
      setArmour(bb) {
        var Lb;
        this.armour = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setArmour(bb)
      }
      setParked(bb) {
        var Lb;
        this.parked = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setParked(bb)
      }
      setStill(bb) {
        var Lb;
        this.still = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.setStill(bb)
      }
      setOrbit(bb) {
        var Lb;
        null === (Lb = this.opened) || void 0 === Lb || Lb.setOrbit(bb)
      }
      resetCamera() {
        var bb;
        null === (bb = this.opened) || void 0 === bb || bb.resetCamera()
      }
      async untilDrawn(bb) {
        var Lb;
        await this.ready, await (null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.untilDrawn(bb))
      }
      resize() {
        for (var bb, Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        this.size = Qb, null === (bb = this.opened) || void 0 === bb || bb.resize(...Qb)
      }
      close() {
        var bb;
        this.closed = !0, null === (bb = this.opened) || void 0 === bb || bb.close(), this.opened = null
      }
    }
    const mb = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(bb) {
        this.host = bb
      }
      setDefaultHost(bb) {
        this.makeDefault = bb
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(bb) {
        return new rb(this.current().openMob(bb))
      }
      openPet(bb) {
        return new rb(this.current().openPet(bb))
      }
      openMobLineup(bb) {
        return new rb(this.current().openMobLineup(bb))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(bb, Lb) {
        return new fb(this.current().openCharacter(bb, Lb))
      }
    }
  },
  36881: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb.e,
      e: () => Yb.f
    });
    var Yb = Qb(36889);
    class Vb {
      constructor(bb) {
        this.load = bb, this.loaded = null, this.loading = null
      }
      run(bb) {
        return null !== this.loaded ? bb(this.loaded) : (this.loading ??= this.load().then((bb => (this.loaded = bb, bb)), (bb => {
          throw this.loading = null, bb
        })), this.loading.then(bb))
      }
    }
    class Hb {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(348), Qb.e(294), Qb.e(311), Qb.e(325), Qb.e(328), Qb.e(100), Qb.e(285), Qb.e(124), Qb.e(300), Qb.e(227), Qb.e(145), Qb.e(99), Qb.e(191)]).then((() => Qb(45183))))), this.characterScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(180), Qb.e(348), Qb.e(294), Qb.e(311), Qb.e(325), Qb.e(328), Qb.e(100), Qb.e(285), Qb.e(124), Qb.e(300), Qb.e(227), Qb.e(273), Qb.e(145), Qb.e(99), Qb.e(312), Qb.e(189)]).then((() => Qb(45288)))))
      }
      openMob(bb) {
        return this.mobScene.run((Lb => Lb.openMobPreview(bb)))
      }
      openPet(bb) {
        return this.mobScene.run((Lb => Lb.openPetPreview(bb)))
      }
      openMobLineup(bb) {
        return this.mobScene.run((Lb => Lb.openMobLineupPreview(bb)))
      }
      openCharacter(bb, Lb) {
        return this.characterScene.run((Qb => Qb.openCharacterPreview(bb, Lb)))
      }
    }
    Yb.f.setDefaultHost((() => new Hb))
  },
  57384: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      FrontlineMvpLineup: () => Fb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(36881),
      rb = Qb(56758),
      fb = Qb(56767),
      mb = Qb(1569);

    function Ab(bb) {
      return Sb.e.openMobLineup(bb)
    }
    const Fb = (0, Yb.memo)((function(bb) {
      let {
        players: Lb,
        className: Qb
      } = bb;
      const Vb = (0, Yb.useRef)(null),
        Sb = (0, Yb.useMemo)((() => Lb.map((bb => {
          let {
            cosmetics: Lb,
            size: Qb,
            heldGun: Yb
          } = bb;
          return {
            cosmetics: Lb,
            size: Qb,
            TE: Yb.name,
            animation: Yb.aimed ? rb.c : rb.e
          }
        }))), [Lb]),
        Fb = function(bb) {
          const [Lb, Qb] = (0, Yb.useState)([]);
          return (0, Yb.useEffect)((() => {
            Qb(bb.map((() => !1)));
            const Lb = bb.map(((bb, Lb) => {
              let {
                showAfterMs: Yb
              } = bb;
              return window.setTimeout((() => {
                Qb((bb => bb.map(((bb, Qb) => bb || Qb === Lb))))
              }), Yb)
            }));
            return () => {
              for (const bb of Lb) window.clearTimeout(bb)
            }
          }), [bb]), Lb
        }(Lb),
        wb = (0, Yb.useMemo)((() => ({
          figures: Sb,
          shown: Fb
        })), [Sb, Fb]);
      return (0, fb.e)(Vb, Ab, wb), (0, mb.jsx)("div", {
        className: Hb()("MobPreview", Qb),
        ref: Vb
      })
    }))
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);