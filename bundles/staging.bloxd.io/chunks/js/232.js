export const id = 232;
export const ids = [232];
export const modules = {
  54135: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds
    });
    var Ts = fs(53),
      ws = fs(4012);

    function Ds(ss, Qs, fs) {
      const Ds = (0, Ts.useRef)(null),
        {
          width: Ks,
          height: ls
        } = (0, ws.d)(ss);
      (0, Ts.useEffect)((() => {
        const fs = Qs(ss.current);
        return Ds.current = fs, () => {
          fs.close(), Ds.current = null
        }
      }), [ss, Qs]), (0, Ts.useEffect)((() => {
        Ks <= 0 || ls <= 0 || Ds.current.resize(Ks, ls)
      }), [Ks, ls]), (0, Ts.useEffect)((() => {
        Ds.current.show(fs)
      }), [fs])
    }
  },
  54128: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => as,
      e: () => Hs,
      h: () => Fs
    });
    var Ts = fs(39115),
      ws = fs(40713);

    function Ds(ss, Qs) {
      let [fs, Ts, ws] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          LD: "catmull-rom-spline",
          point: [fs, Ts, ws + (.5 === ss ? Qs : 0)]
        }
      })))
    }

    function Ks(ss, Qs, fs) {
      return {
        jD: 3200,
        loop: !0,
        kD: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                LD: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                LD: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Ds(ss, fs)
          },
          ArmRightMesh: {
            timeline: Ds(Qs, -fs)
          }
        }
      }
    }
    const ls = Ks([0, 0, 0], [0, 0, 0], .07),
      Fs = (0, ws.d)((0, Ts.f)(ls), "mobIdle"),
      vs = Ks([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Us = Ks([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Hs = (0, ws.d)((0, Ts.f)(vs), "gunReady"),
      as = (0, ws.d)((0, Ts.f)(Us), "gunAimed")
  },
  40713: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss, Qs) {
      return Ts.set(ss, Qs), ss
    }

    function Ds(ss) {
      var Qs;
      return null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : null
    }
  },
  35797: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ls,
      h: () => ws,
      i: () => Hs
    });
    var Ts = fs(1721);

    function ws(ss) {
      var Qs;
      return {
        ...ls.store,
        yaw: ls.store.yaw + (null !== (Qs = Ts.e[ss].previewYaw) && void 0 !== Qs ? Qs : 0)
      }
    }
    const Ds = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Ks = {
        ...Ds,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ls = {
        player: Ds,
        store: Ks,
        showcase: {
          ...Ks,
          target: [0, 1.9, 0]
        }
      };

    function Fs(ss, Qs) {
      ss instanceof Promise ? ss.then(Qs).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Qs(ss)
    }
    class vs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Qs;
        this.view = ss, null === (Qs = this.opened) || void 0 === Qs || Qs.show(ss)
      }
      resize(ss, Qs) {
        var fs;
        this.size = {
          width: ss,
          height: Qs
        }, null === (fs = this.opened) || void 0 === fs || fs.resize(ss, Qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class Us {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Fs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Qs) {
        var fs;
        null === (fs = this.opened) || void 0 === fs || fs.setCosmetic(ss, Qs)
      }
      setNametag(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setNametag(ss)
      }
      playEmote(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.playEmote(ss)
      }
      setOrbit(ss) {
        var Qs;
        null === (Qs = this.opened) || void 0 === Qs || Qs.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Qs;
        await this.ready, await (null === (Qs = this.opened) || void 0 === Qs ? void 0 : Qs.untilDrawn(ss))
      }
      resize() {
        for (var ss, Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        this.size = fs, null === (ss = this.opened) || void 0 === ss || ss.resize(...fs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Hs = new class {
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
        return new vs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new vs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new vs(this.current().openMobLineup(ss))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Qs) {
        return new Us(this.current().openCharacter(ss, Qs))
      }
    }
  },
  35793: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.e,
      e: () => Ts.h,
      f: () => Ts.i
    });
    var Ts = fs(35797);
    class ws {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ds {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(181)]).then((() => fs(43307))))), this.characterScene = new ws((() => Promise.all([fs.e(86), fs.e(272), fs.e(271), fs.e(296), fs.e(114), fs.e(297), fs.e(90), fs.e(87), fs.e(294), fs.e(88), fs.e(89), fs.e(304), fs.e(298), fs.e(303), fs.e(301), fs.e(293), fs.e(316), fs.e(173), fs.e(268), fs.e(285), fs.e(299), fs.e(302), fs.e(92), fs.e(227), fs.e(261), fs.e(113), fs.e(274), fs.e(213), fs.e(265), fs.e(137), fs.e(91), fs.e(286), fs.e(180)]).then((() => fs(43391)))))
      }
      openMob(ss) {
        return this.mobScene.run((Qs => Qs.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Qs => Qs.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Qs => Qs.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Qs) {
        return this.characterScene.run((fs => fs.openCharacterPreview(ss, Qs)))
      }
    }
    Ts.i.setDefaultHost((() => new Ds))
  },
  54610: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      FrontlineMvpLineup: () => Hs
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(35793),
      ls = fs(54128),
      Fs = fs(54135),
      vs = fs(1357);

    function Us(ss) {
      return Ks.f.openMobLineup(ss)
    }
    const Hs = (0, Ts.memo)((function(ss) {
      let {
        players: Qs,
        className: fs
      } = ss;
      const ws = (0, Ts.useRef)(null),
        Ks = (0, Ts.useMemo)((() => Qs.map((ss => {
          let {
            cosmetics: Qs,
            size: fs,
            heldGun: Ts
          } = ss;
          return {
            cosmetics: Qs,
            size: fs,
            uC: Ts.name,
            animation: Ts.aimed ? ls.b : ls.e
          }
        }))), [Qs]),
        Hs = function(ss) {
          const [Qs, fs] = (0, Ts.useState)([]);
          return (0, Ts.useEffect)((() => {
            fs(ss.map((() => !1)));
            const Qs = ss.map(((ss, Qs) => {
              let {
                showAfterMs: Ts
              } = ss;
              return window.setTimeout((() => {
                fs((ss => ss.map(((ss, fs) => ss || fs === Qs))))
              }), Ts)
            }));
            return () => {
              for (const ss of Qs) window.clearTimeout(ss)
            }
          }), [ss]), Qs
        }(Qs),
        as = (0, Ts.useMemo)((() => ({
          figures: Ks,
          shown: Hs
        })), [Ks, Hs]);
      return (0, Fs.b)(ws, Us, as), (0, vs.jsx)("div", {
        className: Ds()("MobPreview", fs),
        ref: ws
      })
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);