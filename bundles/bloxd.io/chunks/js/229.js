export const id = 229;
export const ids = [229];
export const modules = {
  53716: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt
    });
    var dt = bt(44),
      qt = bt(3886);

    function Kt(tt, jt, bt) {
      const Kt = (0, dt.useRef)(null),
        {
          width: Wt,
          height: Dt
        } = (0, qt.c)(tt);
      (0, dt.useEffect)((() => {
        const bt = jt(tt.current);
        return Kt.current = bt, () => {
          bt.close(), Kt.current = null
        }
      }), [tt, jt]), (0, dt.useEffect)((() => {
        Wt <= 0 || Dt <= 0 || Kt.current.resize(Wt, Dt)
      }), [Wt, Dt]), (0, dt.useEffect)((() => {
        Kt.current.show(bt)
      }), [bt])
    }
  },
  53712: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      e: () => Vt,
      g: () => Qt
    });
    var dt = bt(38614),
      qt = bt(40148);

    function Kt(tt, jt) {
      let [bt, dt, qt] = tt;
      return [0, .5, 1].map((tt => ({
        timeFraction: tt,
        rotation: {
          Nb: "catmull-rom-spline",
          point: [bt, dt, qt + (.5 === tt ? jt : 0)]
        }
      })))
    }

    function Wt(tt, jt, bt) {
      return {
        Rb: 3200,
        loop: !0,
        lb: {
          Root: {
            timeline: [0, .5, 1].map((tt => ({
              timeFraction: tt,
              position: {
                Nb: "catmull-rom-spline",
                point: [0, .5 === tt ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((tt => ({
              timeFraction: tt,
              rotation: {
                Nb: "catmull-rom-spline",
                point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Kt(tt, bt)
          },
          ArmRightMesh: {
            timeline: Kt(jt, -bt)
          }
        }
      }
    }
    const Dt = Wt([0, 0, 0], [0, 0, 0], .07),
      Qt = (0, qt.d)((0, dt.e)(Dt), "mobIdle"),
      Ct = Wt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Jt = Wt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Vt = (0, qt.d)((0, dt.e)(Ct), "gunReady"),
      pt = (0, qt.d)((0, dt.e)(Jt), "gunAimed")
  },
  40148: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt, jt) {
      return dt.set(tt, jt), tt
    }

    function Kt(tt) {
      var jt;
      return null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : null
    }
  },
  35510: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => qt,
      g: () => Vt
    });
    var dt = bt(1653);

    function qt(tt) {
      var jt;
      return {
        ...Dt.store,
        yaw: Dt.store.yaw + (null !== (jt = dt.c[tt].previewYaw) && void 0 !== jt ? jt : 0)
      }
    }
    const Kt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Wt = {
        ...Kt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Dt = {
        player: Kt,
        store: Wt,
        showcase: {
          ...Wt,
          target: [0, 1.9, 0]
        }
      };

    function Qt(tt, jt) {
      tt instanceof Promise ? tt.then(jt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : jt(tt)
    }
    class Ct {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var jt;
        this.view = tt, null === (jt = this.opened) || void 0 === jt || jt.show(tt)
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Jt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), Qt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, jt;
        return null !== (tt = null === (jt = this.opened) || void 0 === jt ? void 0 : jt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, jt) {
        var bt;
        null === (bt = this.opened) || void 0 === bt || bt.setCosmetic(tt, jt)
      }
      setNametag(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setNametag(tt)
      }
      playEmote(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.playEmote(tt)
      }
      setOrbit(tt) {
        var jt;
        null === (jt = this.opened) || void 0 === jt || jt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var jt;
        await this.ready, await (null === (jt = this.opened) || void 0 === jt ? void 0 : jt.untilDrawn(tt))
      }
      resize(tt, jt) {
        var bt;
        this.size = {
          width: tt,
          height: jt
        }, null === (bt = this.opened) || void 0 === bt || bt.resize(tt, jt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const Vt = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(tt) {
        this.host = tt
      }
      setDefaultHost(tt) {
        this.makeDefault = tt
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(tt) {
        return new Ct(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ct(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ct(this.current().openMobLineup(tt))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, jt) {
        return new Jt(this.current().openCharacter(tt, jt))
      }
    }
  },
  35503: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt.b,
      c: () => dt.e,
      g: () => dt.g
    });
    var dt = bt(35510);
    class qt {
      constructor(tt) {
        this.load = tt, this.loaded = null, this.loading = null
      }
      run(tt) {
        return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
          throw this.loading = null, tt
        })), this.loading.then(tt))
      }
    }
    class Kt {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(311)]).then((() => bt(42909))))), this.characterScene = new qt((() => Promise.all([bt.e(85), bt.e(265), bt.e(264), bt.e(290), bt.e(113), bt.e(291), bt.e(89), bt.e(86), bt.e(288), bt.e(87), bt.e(88), bt.e(298), bt.e(292), bt.e(297), bt.e(295), bt.e(287), bt.e(312), bt.e(177), bt.e(261), bt.e(279), bt.e(293), bt.e(296), bt.e(91), bt.e(225), bt.e(253), bt.e(267), bt.e(112), bt.e(124), bt.e(258), bt.e(142), bt.e(90), bt.e(122), bt.e(280), bt.e(184)]).then((() => bt(43012)))))
      }
      openMob(tt) {
        return this.mobScene.run((jt => jt.openMobPreview(tt)))
      }
      openPet(tt) {
        return this.mobScene.run((jt => jt.openPetPreview(tt)))
      }
      openMobLineup(tt) {
        return this.mobScene.run((jt => jt.openMobLineupPreview(tt)))
      }
      openCharacter(tt, jt) {
        return this.characterScene.run((bt => bt.openCharacterPreview(tt, jt)))
      }
    }
    dt.g.setDefaultHost((() => new Kt))
  },
  54139: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      FrontlineMvpLineup: () => Vt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(35503),
      Dt = bt(53712),
      Qt = bt(53716),
      Ct = bt(1317);

    function Jt(tt) {
      return Wt.g.openMobLineup(tt)
    }
    const Vt = (0, dt.memo)((function(tt) {
      let {
        players: jt,
        className: bt
      } = tt;
      const qt = (0, dt.useRef)(null),
        Wt = (0, dt.useMemo)((() => jt.map((tt => {
          let {
            cosmetics: jt,
            size: bt,
            heldGun: dt
          } = tt;
          return {
            cosmetics: jt,
            size: bt,
            oN: dt.name,
            animation: dt.aimed ? Dt.b : Dt.e
          }
        }))), [jt]),
        Vt = function(tt) {
          const [jt, bt] = (0, dt.useState)([]);
          return (0, dt.useEffect)((() => {
            bt(tt.map((() => !1)));
            const jt = tt.map(((tt, jt) => {
              let {
                showAfterMs: dt
              } = tt;
              return window.setTimeout((() => {
                bt((tt => tt.map(((tt, bt) => tt || bt === jt))))
              }), dt)
            }));
            return () => {
              for (const tt of jt) window.clearTimeout(tt)
            }
          }), [tt]), jt
        }(jt),
        pt = (0, dt.useMemo)((() => ({
          figures: Wt,
          shown: Vt
        })), [Wt, Vt]);
      return (0, Qt.e)(qt, Jt, pt), (0, Ct.jsx)("div", {
        className: Kt()("MobPreview", bt),
        ref: qt
      })
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);