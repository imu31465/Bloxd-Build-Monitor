export const id = 247;
export const ids = [247];
export const modules = {
  56009: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    var ks = ts(49),
      os = ts(4499);

    function Es(ss, Cs, ts) {
      const Es = (0, ks.useRef)(null),
        {
          width: Ps,
          height: Os
        } = (0, os.e)(ss);
      (0, ks.useEffect)((() => {
        const ts = Cs(ss.current);
        return Es.current = ts, () => {
          ts.close(), Es.current = null
        }
      }), [ss, Cs]), (0, ks.useEffect)((() => {
        Ps <= 0 || Os <= 0 || Es.current.resize(Ps, Os)
      }), [Ps, Os]), (0, ks.useEffect)((() => {
        Es.current.show(ts)
      }), [ts])
    }
  },
  56007: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ds,
      g: () => xs,
      j: () => zs
    });
    var ks = ts(40230),
      os = ts(41834);

    function Es(ss, Cs) {
      let [ts, ks, os] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          qs: "catmull-rom-spline",
          point: [ts, ks, os + (.5 === ss ? Cs : 0)]
        }
      })))
    }

    function Ps(ss, Cs, ts) {
      return {
        zs: 3200,
        loop: !0,
        ps: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                qs: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                qs: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Es(ss, ts)
          },
          ArmRightMesh: {
            timeline: Es(Cs, -ts)
          }
        }
      }
    }
    const Os = Ps([0, 0, 0], [0, 0, 0], .07),
      zs = (0, os.e)((0, ks.h)(Os), "mobIdle"),
      hs = Ps([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      ps = Ps([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xs = (0, os.e)((0, ks.h)(hs), "gunReady"),
      Ds = (0, os.e)((0, ks.h)(ps), "gunAimed")
  },
  36610: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es
    });
    const ks = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      os = {
        ...ks,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Es = {
        player: ks,
        store: os,
        showcase: {
          ...os,
          target: [0, 1.9, 0]
        }
      }
  },
  41834: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss, Cs) {
      return ks.set(ss, Cs), ss
    }

    function Es(ss) {
      var Cs;
      return null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : null
    }
  },
  36605: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os.d,
      d: () => Es,
      e: () => hs
    });
    var ks = ts(1902),
      os = ts(36610);

    function Es(ss) {
      var Cs;
      return {
        ...os.d.store,
        yaw: os.d.store.yaw + (null !== (Cs = ks.d[ss].previewYaw) && void 0 !== Cs ? Cs : 0)
      }
    }

    function Ps(ss, Cs) {
      ss instanceof Promise ? ss.then(Cs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Cs(ss)
    }
    class Os {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Cs;
        this.view = ss, null === (Cs = this.opened) || void 0 === Cs || Cs.show(ss)
      }
      resize(ss, Cs) {
        var ts;
        this.size = {
          width: ss,
          height: Cs
        }, null === (ts = this.opened) || void 0 === ts || ts.resize(ss, Cs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class zs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Ps(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Cs) {
        var ts;
        null === (ts = this.opened) || void 0 === ts || ts.setCosmetic(ss, Cs)
      }
      setNametag(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setNametag(ss)
      }
      playEmote(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.playEmote(ss)
      }
      setOrbit(ss) {
        var Cs;
        null === (Cs = this.opened) || void 0 === Cs || Cs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Cs;
        await this.ready, await (null === (Cs = this.opened) || void 0 === Cs ? void 0 : Cs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        this.size = ts, null === (ss = this.opened) || void 0 === ss || ss.resize(...ts)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const hs = new class {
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
        return new Os(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Os(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Os(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Cs) {
        return new zs(this.current().openCharacter(ss, Cs))
      }
    }
  },
  36597: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks.b,
      f: () => ks.d,
      g: () => ks.e
    });
    var ks = ts(36605);
    class os {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Es {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(98), ts.e(186)]).then((() => ts(44609))))), this.characterScene = new os((() => Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(315), ts.e(123), ts.e(316), ts.e(96), ts.e(93), ts.e(97), ts.e(313), ts.e(94), ts.e(95), ts.e(323), ts.e(317), ts.e(322), ts.e(320), ts.e(312), ts.e(340), ts.e(176), ts.e(287), ts.e(303), ts.e(318), ts.e(321), ts.e(99), ts.e(242), ts.e(280), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(269), ts.e(98), ts.e(304), ts.e(184)]).then((() => ts(44712)))))
      }
      openMob(ss) {
        return this.mobScene.run((Cs => Cs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Cs => Cs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Cs => Cs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Cs) {
        return this.characterScene.run((ts => ts.openCharacterPreview(ss, Cs)))
      }
    }
    ks.e.setDefaultHost((() => new Es))
  },
  56647: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      FrontlineMvpLineup: () => xs
    });
    var ks = ts(49),
      os = ts(1325),
      Es = ts.n(os),
      Ps = ts(36597),
      Os = ts(56007),
      zs = ts(56009),
      hs = ts(1516);

    function ps(ss) {
      return Ps.g.openMobLineup(ss)
    }
    const xs = (0, ks.memo)((function(ss) {
      let {
        players: Cs,
        className: ts
      } = ss;
      const os = (0, ks.useRef)(null),
        Ps = (0, ks.useMemo)((() => Cs.map((ss => {
          let {
            cosmetics: Cs,
            size: ts,
            heldGun: ks
          } = ss;
          return {
            cosmetics: Cs,
            size: ts,
            uF: ks.name,
            animation: ks.aimed ? Os.e : Os.g
          }
        }))), [Cs]),
        xs = function(ss) {
          const [Cs, ts] = (0, ks.useState)([]);
          return (0, ks.useEffect)((() => {
            ts(ss.map((() => !1)));
            const Cs = ss.map(((ss, Cs) => {
              let {
                showAfterMs: ks
              } = ss;
              return window.setTimeout((() => {
                ts((ss => ss.map(((ss, ts) => ss || ts === Cs))))
              }), ks)
            }));
            return () => {
              for (const ss of Cs) window.clearTimeout(ss)
            }
          }), [ss]), Cs
        }(Cs),
        Ds = (0, ks.useMemo)((() => ({
          figures: Ps,
          shown: xs
        })), [Ps, xs]);
      return (0, zs.d)(os, ps, Ds), (0, hs.jsx)("div", {
        className: Es()("MobPreview", ts),
        ref: os
      })
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);