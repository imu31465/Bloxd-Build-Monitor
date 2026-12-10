export const id = 255;
export const ids = [255];
export const modules = {
  40334: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs
    });
    var us = Gs(67),
      ns = Gs(5103);

    function cs(ss, ws, Gs) {
      const cs = (0, us.useRef)(null),
        {
          width: Es,
          height: Ks
        } = (0, ns.e)(ss);
      (0, us.useEffect)((() => {
        const Gs = ws(ss.current);
        return cs.current = Gs, () => {
          Gs.close(), cs.current = null
        }
      }), [ss, ws]), (0, us.useEffect)((() => {
        Es <= 0 || Ks <= 0 || cs.current.resize(Es, Ks)
      }), [Es, Ks]), (0, us.useEffect)((() => {
        cs.current.show(Gs)
      }), [Gs])
    }
  },
  40304: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps,
      e: () => Us,
      i: () => bs
    });
    var us = Gs(40317),
      ns = Gs(40311);

    function cs(ss, ws) {
      let [Gs, us, ns] = ss;
      return [0, .5, 1].map((ss => ({
        timeFraction: ss,
        rotation: {
          nu: "catmull-rom-spline",
          point: [Gs, us, ns + (.5 === ss ? ws : 0)]
        }
      })))
    }

    function Es(ss, ws, Gs) {
      return {
        iG: 3200,
        loop: !0,
        wu: {
          Root: {
            timeline: [0, .5, 1].map((ss => ({
              timeFraction: ss,
              position: {
                nu: "catmull-rom-spline",
                point: [0, .5 === ss ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ss => ({
              timeFraction: ss,
              rotation: {
                nu: "catmull-rom-spline",
                point: [0, .25 === ss ? .12 : .75 === ss ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: cs(ss, Gs)
          },
          ArmRightMesh: {
            timeline: cs(ws, -Gs)
          }
        }
      }
    }
    const Ks = Es([0, 0, 0], [0, 0, 0], .07),
      bs = (0, ns.e)((0, us.g)(Ks), "mobIdle"),
      os = Es([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Zs = Es([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Us = (0, ns.e)((0, us.g)(os), "gunReady"),
      Ps = (0, ns.e)((0, us.g)(Zs), "gunAimed")
  },
  37408: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    const us = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ns = {
        ...us,
        radius: 33,
        target: [0, 3.9, 0]
      },
      cs = {
        player: us,
        store: ns,
        showcase: {
          ...ns,
          target: [0, 1.9, 0]
        }
      }
  },
  40311: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => cs
    });
    const us = new WeakMap;

    function ns(ss, ws) {
      return us.set(ss, ws), ss
    }

    function cs(ss) {
      var ws;
      return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
    }
  },
  37401: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      d: () => os
    });
    var us = Gs(1860),
      ns = Gs(37408);

    function cs(ss) {
      var ws;
      return {
        ...ns.e.store,
        yaw: ns.e.store.yaw + (null !== (ws = us.d[ss].previewYaw) && void 0 !== ws ? ws : 0)
      }
    }

    function Es(ss, ws) {
      ss instanceof Promise ? ss.then(ws).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : ws(ss)
    }
    class Ks {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Es(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var ws;
        this.view = ss, null === (ws = this.opened) || void 0 === ws || ws.show(ss)
      }
      resize(ss, ws) {
        var Gs;
        this.size = {
          width: ss,
          height: ws
        }, null === (Gs = this.opened) || void 0 === Gs || Gs.resize(ss, ws)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class bs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), Es(ss, (ss => {
          if (this.closed) ss.close();
          else {
            this.opened = ss, null !== this.size && ss.resize(...this.size);
            for (const [ws, Gs] of this.cosmetics) ss.setCosmetic(ws, Gs);
            null !== this.armour && ss.setArmour(this.armour), this.still && ss.setStill(!0), this.parked && ss.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, ws;
        return null !== (ss = null === (ws = this.opened) || void 0 === ws ? void 0 : ws.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, ws) {
        var Gs;
        this.cosmetics.set(ss, ws), null === (Gs = this.opened) || void 0 === Gs || Gs.setCosmetic(ss, ws)
      }
      setNametag(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setNametag(ss)
      }
      playEmote(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.playEmote(ss)
      }
      setArmour(ss) {
        var ws;
        this.armour = ss, null === (ws = this.opened) || void 0 === ws || ws.setArmour(ss)
      }
      setParked(ss) {
        var ws;
        this.parked = ss, null === (ws = this.opened) || void 0 === ws || ws.setParked(ss)
      }
      setStill(ss) {
        var ws;
        this.still = ss, null === (ws = this.opened) || void 0 === ws || ws.setStill(ss)
      }
      setOrbit(ss) {
        var ws;
        null === (ws = this.opened) || void 0 === ws || ws.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var ws;
        await this.ready, await (null === (ws = this.opened) || void 0 === ws ? void 0 : ws.untilDrawn(ss))
      }
      resize() {
        for (var ss, ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        this.size = Gs, null === (ss = this.opened) || void 0 === ss || ss.resize(...Gs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const os = new class {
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
        return new Ks(this.current().openMob(ss))
      }
      openPet(ss) {
        return new Ks(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new Ks(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, ws) {
        return new bs(this.current().openCharacter(ss, ws))
      }
    }
  },
  37396: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us.c,
      f: () => Es,
      i: () => us.d
    });
    var us = Gs(37401);
    class ns {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class cs {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(325), Gs.e(354), Gs.e(301), Gs.e(316), Gs.e(331), Gs.e(334), Gs.e(101), Gs.e(289), Gs.e(292), Gs.e(125), Gs.e(229), Gs.e(146), Gs.e(100), Gs.e(191)]).then((() => Gs(45521))))), this.characterScene = new ns((() => Promise.all([Gs.e(94), Gs.e(127), Gs.e(305), Gs.e(304), Gs.e(328), Gs.e(329), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(326), Gs.e(96), Gs.e(97), Gs.e(336), Gs.e(330), Gs.e(335), Gs.e(333), Gs.e(180), Gs.e(325), Gs.e(354), Gs.e(301), Gs.e(316), Gs.e(331), Gs.e(334), Gs.e(101), Gs.e(251), Gs.e(289), Gs.e(292), Gs.e(280), Gs.e(125), Gs.e(229), Gs.e(146), Gs.e(100), Gs.e(317), Gs.e(190)]).then((() => Gs(45625)))))
      }
      openMob(ss) {
        return this.mobScene.run((ws => ws.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((ws => ws.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((ws => ws.openMobLineupPreview(ss)))
      }
      openCharacter(ss, ws) {
        return this.characterScene.run((Gs => Gs.openCharacterPreview(ss, ws)))
      }
    }

    function Es(ss) {
      return us.d.openMobLineup(ss)
    }
    us.d.setDefaultHost((() => new cs))
  },
  57641: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      FrontlineMvpLineup: () => Zs
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(37396),
      Ks = Gs(40304),
      bs = Gs(40334),
      os = Gs(1481);
    const Zs = (0, us.memo)((function(ss) {
      let {
        players: ws,
        className: Gs
      } = ss;
      const ns = (0, us.useRef)(null),
        Zs = (0, us.useMemo)((() => ws.map((ss => {
          let {
            cosmetics: ws,
            size: Gs,
            heldGun: us
          } = ss;
          return {
            cosmetics: ws,
            size: Gs,
            Sy: us.name,
            animation: us.aimed ? Ks.c : Ks.e
          }
        }))), [ws]),
        Us = function(ss) {
          const [ws, Gs] = (0, us.useState)([]);
          return (0, us.useEffect)((() => {
            Gs(ss.map((() => !1)));
            const ws = ss.map(((ss, ws) => {
              let {
                showAfterMs: us
              } = ss;
              return window.setTimeout((() => {
                Gs((ss => ss.map(((ss, Gs) => ss || Gs === ws))))
              }), us)
            }));
            return () => {
              for (const ss of ws) window.clearTimeout(ss)
            }
          }), [ss]), ws
        }(ws),
        Ps = (0, us.useMemo)((() => ({
          figures: Zs,
          shown: Us
        })), [Zs, Us]);
      return (0, bs.d)(ns, Es.f, Ps), (0, os.jsx)("div", {
        className: cs()("MobPreview", Gs),
        ref: ns
      })
    }))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);