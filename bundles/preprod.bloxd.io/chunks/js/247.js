export const id = 247;
export const ids = [247];
export const modules = {
  56053: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(66),
      Bs = xs(4454);

    function Gs(ss, ds, xs) {
      const Gs = (0, fs.useRef)(null),
        {
          width: Ys,
          height: Xs
        } = (0, Bs.b)(ss);
      (0, fs.useEffect)((() => {
        const xs = ds(ss.current);
        return Gs.current = xs, () => {
          xs.close(), Gs.current = null
        }
      }), [ss, ds]), (0, fs.useEffect)((() => {
        Ys <= 0 || Xs <= 0 || Gs.current.resize(Ys, Xs)
      }), [Ys, Xs]), (0, fs.useEffect)((() => {
        Gs.current.show(xs)
      }), [xs])
    }
  },
  56046: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      g: () => Ns,
      i: () => rs
    });
    var fs = xs(40337),
      Bs = xs(41966);

    function Gs(ss, ds) {
      let [xs, fs, Bs] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          bJ: "catmull-rom-spline",
          point: [xs, fs, Bs + (.5 === ss ? ds : 0)]
        }
      })))
    }

    function Ys(ss, ds, xs) {
      return {
        uJ: 3200,
        loop: !0,
        eJ: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                bJ: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                bJ: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Gs(ss, xs)
          },
          ArmRightMesh: {
            timeline: Gs(ds, -xs)
          }
        }
      }
    }
    const Xs = Ys([0, 0, 0], [0, 0, 0], .07),
      rs = (0, Bs.c)((0, fs.e)(Xs), "mobIdle"),
      Es = Ys([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      qs = Ys([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ns = (0, Bs.c)((0, fs.e)(Es), "gunReady"),
      Ks = (0, Bs.c)((0, fs.e)(qs), "gunAimed")
  },
  36745: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs
    });
    const fs = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Bs = {
        ...fs,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Gs = {
        player: fs,
        store: Bs,
        showcase: {
          ...Bs,
          target: [0, 1.9, 0]
        }
      }
  },
  41966: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss, ds) {
      return fs.set(ss, ds), ss
    }

    function Gs(ss) {
      var ds;
      return null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : null
    }
  },
  36742: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs.d,
      f: () => Gs,
      h: () => Es
    });
    var fs = xs(1890),
      Bs = xs(36745);

    function Gs(ss) {
      var ds;
      return {
        ...Bs.d.store,
        yaw: Bs.d.store.yaw + (null !== (ds = fs.d[ss].previewYaw) && void 0 !== ds ? ds : 0)
      }
    }

    function Ys(ss, ds) {
      ss instanceof Promise ? ss.then(ds).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ds(ss)
    }
    class Xs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ds;
        this.view = ss, null === (ds = this.opened) || void 0 === ds || ds.show(ss)
      }
      resize(ss, ds) {
        var xs;
        this.size = {
          width: ss,
          height: ds
        }, null === (xs = this.opened) || void 0 === xs || xs.resize(ss, ds)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class rs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ys(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ds;
        return null !== (ss = null === (ds = this.opened) || void 0 === ds ? void 0 : ds.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ds) {
        var xs;
        null === (xs = this.opened) || void 0 === xs || xs.setCosmetic(ss, ds)
      }
      setNametag(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setNametag(ss)
      }
      playEmote(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.playEmote(ss)
      }
      setOrbit(ss) {
        var ds;
        null === (ds = this.opened) || void 0 === ds || ds.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ds;
        await this.ready, await (null === (ds = this.opened) || void 0 === ds ? void 0 : ds.untilDrawn(ss))
      }
      resize() {
        for (var ss, ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        this.size = xs, null === (ss = this.opened) || void 0 === ss || ss.resize(...xs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Es = new class {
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
        return new Xs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Xs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Xs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ds) {
        return new rs(this.current().openCharacter(ss, ds))
      }
    }
  },
  36740: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs.e,
      f: () => fs.f,
      j: () => fs.h
    });
    var fs = xs(36742);
    class Bs {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Gs {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(98), xs.e(186)]).then((() => xs(44802))))), this.characterScene = new Bs((() => Promise.all([xs.e(92), xs.e(292), xs.e(291), xs.e(316), xs.e(123), xs.e(317), xs.e(96), xs.e(93), xs.e(97), xs.e(314), xs.e(94), xs.e(95), xs.e(324), xs.e(318), xs.e(323), xs.e(321), xs.e(313), xs.e(341), xs.e(176), xs.e(288), xs.e(304), xs.e(319), xs.e(322), xs.e(99), xs.e(242), xs.e(281), xs.e(122), xs.e(294), xs.e(224), xs.e(140), xs.e(269), xs.e(98), xs.e(305), xs.e(184)]).then((() => xs(44916)))))
      }
      openMob(ss) {
        return this.mobScene.run((ds => ds.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((ds => ds.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((ds => ds.openMobLineupPreview(ss)))
      }
      openCharacter(ss, ds) {
        return this.characterScene.run((xs => xs.openCharacterPreview(ss, ds)))
      }
    }
    fs.h.setDefaultHost((() => new Gs))
  },
  56667: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      FrontlineMvpLineup: () => Ns
    });
    var fs = xs(66),
      Bs = xs(1311),
      Gs = xs.n(Bs),
      Ys = xs(36740),
      Xs = xs(56046),
      rs = xs(56053),
      Es = xs(1518);

    function qs(ss) {
      return Ys.j.openMobLineup(ss)
    }
    const Ns = (0, fs.memo)((function(ss) {
      let {
        players: ds,
        className: xs
      } = ss;
      const Bs = (0, fs.useRef)(null),
        Ys = (0, fs.useMemo)((() => ds.map((ss => {
          let {
            cosmetics: ds,
            size: xs,
            heldGun: fs
          } = ss;
          return {
            cosmetics: ds,
            size: xs,
            YH: fs.name,
            animation: fs.aimed ? Xs.c : Xs.g
          }
        }))), [ds]),
        Ns = function(ss) {
          const [ds, xs] = (0, fs.useState)([]);
          return (0, fs.useEffect)((() => {
            xs(ss.map((() => !1)));
            const ds = ss.map(((ss, ds) => {
              let {
                showAfterMs: fs
              } = ss;
              return window.setTimeout((() => {
                xs((ss => ss.map(((ss, xs) => ss || xs === ds))))
              }), fs)
            }));
            return () => {
              for (const ss of ds) window.clearTimeout(ss)
            }
          }), [ss]), ds
        }(ds),
        Ks = (0, fs.useMemo)((() => ({
          figures: Ys,
          shown: Ns
        })), [Ys, Ns]);
      return (0, rs.e)(Bs, qs, Ks), (0, Es.jsx)("div", {
        className: Gs()("MobPreview", xs),
        ref: Bs
      })
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);