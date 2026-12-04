export const id = 247;
export const ids = [247];
export const modules = {
  56071: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys
    });
    var Ps = qs(60),
      as = qs(4409);

    function Ys(ss, Ms, qs) {
      const Ys = (0, Ps.useRef)(null),
        {
          width: bs,
          height: gs
        } = (0, as.d)(ss);
      (0, Ps.useEffect)((() => {
        const qs = Ms(ss.current);
        return Ys.current = qs, () => {
          qs.close(), Ys.current = null
        }
      }), [ss, Ms]), (0, Ps.useEffect)((() => {
        bs <= 0 || gs <= 0 || Ys.current.resize(bs, gs)
      }), [bs, gs]), (0, Ps.useEffect)((() => {
        Ys.current.show(qs)
      }), [qs])
    }
  },
  56063: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      e: () => Xs,
      h: () => vs
    });
    var Ps = qs(40142),
      as = qs(41740);

    function Ys(ss, Ms) {
      let [qs, Ps, as] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          os: "catmull-rom-spline",
          point: [qs, Ps, as + (.5 === ss ? Ms : 0)]
        }
      })))
    }

    function bs(ss, Ms, qs) {
      return {
        vs: 3200,
        loop: !0,
        zs: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                os: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                os: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ys(ss, qs)
          },
          ArmRightMesh: {
            timeline: Ys(Ms, -qs)
          }
        }
      }
    }
    const gs = bs([0, 0, 0], [0, 0, 0], .07),
      vs = (0, as.d)((0, Ps.c)(gs), "mobIdle"),
      Fs = bs([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      zs = bs([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Xs = (0, as.d)((0, Ps.c)(Fs), "gunReady"),
      ds = (0, as.d)((0, Ps.c)(zs), "gunAimed")
  },
  36511: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    const Ps = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      as = {
        ...Ps,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ys = {
        player: Ps,
        store: as,
        showcase: {
          ...as,
          target: [0, 1.9, 0]
        }
      }
  },
  41740: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      e: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss, Ms) {
      return Ps.set(ss, Ms), ss
    }

    function Ys(ss) {
      var Ms;
      return null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : null
    }
  },
  36505: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as.b,
      e: () => Ys,
      g: () => Fs
    });
    var Ps = qs(1900),
      as = qs(36511);

    function Ys(ss) {
      var Ms;
      return {
        ...as.b.store,
        yaw: as.b.store.yaw + (null !== (Ms = Ps.b[ss].previewYaw) && void 0 !== Ms ? Ms : 0)
      }
    }

    function bs(ss, Ms) {
      ss instanceof Promise ? ss.then(Ms).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Ms(ss)
    }
    class gs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Ms;
        this.view = ss, null === (Ms = this.opened) || void 0 === Ms || Ms.show(ss)
      }
      resize(ss, Ms) {
        var qs;
        this.size = {
          width: ss,
          height: Ms
        }, null === (qs = this.opened) || void 0 === qs || qs.resize(ss, Ms)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class vs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Ms) {
        var qs;
        null === (qs = this.opened) || void 0 === qs || qs.setCosmetic(ss, Ms)
      }
      setNametag(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setNametag(ss)
      }
      playEmote(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.playEmote(ss)
      }
      setOrbit(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Ms;
        await this.ready, await (null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.untilDrawn(ss))
      }
      resize() {
        for (var ss, Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        this.size = qs, null === (ss = this.opened) || void 0 === ss || ss.resize(...qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Fs = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new gs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new gs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new gs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Ms) {
        return new vs(this.current().openCharacter(ss, Ms))
      }
    }
  },
  36498: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps.c,
      e: () => Ps.e,
      h: () => Ps.g
    });
    var Ps = qs(36505);
    class as {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ys {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(98), qs.e(186)]).then((() => qs(44557))))), this.characterScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(176), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(242), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(269), qs.e(98), qs.e(304), qs.e(184)]).then((() => qs(44660)))))
      }
      openMob(ss) {
        return this.mobScene.run((Ms => Ms.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Ms => Ms.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Ms => Ms.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Ms) {
        return this.characterScene.run((qs => qs.openCharacterPreview(ss, Ms)))
      }
    }
    Ps.g.setDefaultHost((() => new Ys))
  },
  56669: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      FrontlineMvpLineup: () => Xs
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(36498),
      gs = qs(56063),
      vs = qs(56071),
      Fs = qs(1552);

    function zs(ss) {
      return bs.h.openMobLineup(ss)
    }
    const Xs = (0, Ps.memo)((function(ss) {
      let {
        players: Ms,
        className: qs
      } = ss;
      const as = (0, Ps.useRef)(null),
        bs = (0, Ps.useMemo)((() => Ms.map((ss => {
          let {
            cosmetics: Ms,
            size: qs,
            heldGun: Ps
          } = ss;
          return {
            cosmetics: Ms,
            size: qs,
            XE: Ps.name,
            animation: Ps.aimed ? gs.b : gs.e
          }
        }))), [Ms]),
        Xs = function(ss) {
          const [Ms, qs] = (0, Ps.useState)([]);
          return (0, Ps.useEffect)((() => {
            qs(ss.map((() => !1)));
            const Ms = ss.map(((ss, Ms) => {
              let {
                showAfterMs: Ps
              } = ss;
              return window.setTimeout((() => {
                qs((ss => ss.map(((ss, qs) => ss || qs === Ms))))
              }), Ps)
            }));
            return () => {
              for (const ss of Ms) window.clearTimeout(ss)
            }
          }), [ss]), Ms
        }(Ms),
        ds = (0, Ps.useMemo)((() => ({
          figures: bs,
          shown: Xs
        })), [bs, Xs]);
      return (0, vs.e)(as, zs, ds), (0, Fs.jsx)("div", {
        className: Ys()("MobPreview", qs),
        ref: as
      })
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);