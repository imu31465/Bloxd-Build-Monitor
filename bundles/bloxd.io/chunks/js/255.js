export const id = 255;
export const ids = [255];
export const modules = {
  40461: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At
    });
    var Lt = ht(64),
      Rt = ht(5143);

    function At(tt, pt, ht) {
      const At = (0, Lt.useRef)(null),
        {
          width: bt,
          height: Ut
        } = (0, Rt.e)(tt);
      (0, Lt.useEffect)((() => {
        const ht = pt(tt.current);
        return At.current = ht, () => {
          ht.close(), At.current = null
        }
      }), [tt, pt]), (0, Lt.useEffect)((() => {
        bt <= 0 || Ut <= 0 || At.current.resize(bt, Ut)
      }), [bt, Ut]), (0, Lt.useEffect)((() => {
        At.current.show(ht)
      }), [ht])
    }
  },
  40430: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt,
      h: () => mt,
      j: () => Gt
    });
    var Lt = ht(40442),
      Rt = ht(40437);

    function At(tt, pt) {
      let [ht, Lt, Rt] = tt;
      return [0, .5, 1].map((tt => ({
        timeFraction: tt,
        rotation: {
          LL: "catmull-rom-spline",
          point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
        }
      })))
    }

    function bt(tt, pt, ht) {
      return {
        Sh: 3200,
        loop: !0,
        tL: {
          Root: {
            timeline: [0, .5, 1].map((tt => ({
              timeFraction: tt,
              position: {
                LL: "catmull-rom-spline",
                point: [0, .5 === tt ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((tt => ({
              timeFraction: tt,
              rotation: {
                LL: "catmull-rom-spline",
                point: [0, .25 === tt ? .12 : .75 === tt ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: At(tt, ht)
          },
          ArmRightMesh: {
            timeline: At(pt, -ht)
          }
        }
      }
    }
    const Ut = bt([0, 0, 0], [0, 0, 0], .07),
      Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
      et = bt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      kt = bt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
      Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
  },
  37510: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At
    });
    const Lt = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Rt = {
        ...Lt,
        radius: 33,
        target: [0, 3.9, 0]
      },
      At = {
        player: Lt,
        store: Rt,
        showcase: {
          ...Rt,
          target: [0, 1.9, 0]
        }
      }
  },
  40437: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt, pt) {
      return Lt.set(tt, pt), tt
    }

    function At(tt) {
      var pt;
      return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
    }
  },
  37503: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => et
    });
    var Lt = ht(1901),
      Rt = ht(37510);

    function At(tt) {
      var pt;
      return {
        ...Rt.e.store,
        yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
      }
    }

    function bt(tt, pt) {
      tt instanceof Promise ? tt.then(pt).catch((tt => {
        console.error("Couldn't open the preview", tt)
      })) : pt(tt)
    }
    class Ut {
      constructor(tt) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bt(tt, (tt => {
          this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
        }))
      }
      show(tt) {
        var pt;
        this.view = tt, null === (pt = this.opened) || void 0 === pt || pt.show(tt)
      }
      resize(tt, pt) {
        var ht;
        this.size = {
          width: tt,
          height: pt
        }, null === (ht = this.opened) || void 0 === ht || ht.resize(tt, pt)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    class Gt {
      constructor(tt) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), bt(tt, (tt => {
          if (this.closed) tt.close();
          else {
            this.opened = tt, null !== this.size && tt.resize(...this.size);
            for (const [pt, ht] of this.cosmetics) tt.setCosmetic(pt, ht);
            null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.parked && tt.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var tt, pt;
        return null !== (tt = null === (pt = this.opened) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
      }
      setCosmetic(tt, pt) {
        var ht;
        this.cosmetics.set(tt, pt), null === (ht = this.opened) || void 0 === ht || ht.setCosmetic(tt, pt)
      }
      setNametag(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setNametag(tt)
      }
      playEmote(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.playEmote(tt)
      }
      setArmour(tt) {
        var pt;
        this.armour = tt, null === (pt = this.opened) || void 0 === pt || pt.setArmour(tt)
      }
      setParked(tt) {
        var pt;
        this.parked = tt, null === (pt = this.opened) || void 0 === pt || pt.setParked(tt)
      }
      setStill(tt) {
        var pt;
        this.still = tt, null === (pt = this.opened) || void 0 === pt || pt.setStill(tt)
      }
      setOrbit(tt) {
        var pt;
        null === (pt = this.opened) || void 0 === pt || pt.setOrbit(tt)
      }
      resetCamera() {
        var tt;
        null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
      }
      async untilDrawn(tt) {
        var pt;
        await this.ready, await (null === (pt = this.opened) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
      }
      resize() {
        for (var tt, pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        this.size = ht, null === (tt = this.opened) || void 0 === tt || tt.resize(...ht)
      }
      close() {
        var tt;
        this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
      }
    }
    const et = new class {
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
        return new Ut(this.current().openMob(tt))
      }
      openPet(tt) {
        return new Ut(this.current().openPet(tt))
      }
      openMobLineup(tt) {
        return new Ut(this.current().openMobLineup(tt))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(tt, pt) {
        return new Gt(this.current().openCharacter(tt, pt))
      }
    }
  },
  37499: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt.c,
      g: () => bt,
      j: () => Lt.g
    });
    var Lt = ht(37503);
    class Rt {
      constructor(tt) {
        this.load = tt, this.loaded = null, this.loading = null
      }
      run(tt) {
        return null !== this.loaded ? tt(this.loaded) : (this.loading ??= this.load().then((tt => (this.loaded = tt, tt)), (tt => {
          throw this.loading = null, tt
        })), this.loading.then(tt))
      }
    }
    class At {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(325), ht.e(354), ht.e(301), ht.e(316), ht.e(331), ht.e(334), ht.e(101), ht.e(289), ht.e(292), ht.e(125), ht.e(229), ht.e(146), ht.e(100), ht.e(191)]).then((() => ht(45871))))), this.characterScene = new Rt((() => Promise.all([ht.e(94), ht.e(127), ht.e(305), ht.e(304), ht.e(328), ht.e(329), ht.e(98), ht.e(95), ht.e(99), ht.e(326), ht.e(96), ht.e(97), ht.e(336), ht.e(330), ht.e(335), ht.e(333), ht.e(180), ht.e(325), ht.e(354), ht.e(301), ht.e(316), ht.e(331), ht.e(334), ht.e(101), ht.e(251), ht.e(289), ht.e(292), ht.e(280), ht.e(125), ht.e(229), ht.e(146), ht.e(100), ht.e(317), ht.e(190)]).then((() => ht(45990)))))
      }
      openMob(tt) {
        return this.mobScene.run((pt => pt.openMobPreview(tt)))
      }
      openPet(tt) {
        return this.mobScene.run((pt => pt.openPetPreview(tt)))
      }
      openMobLineup(tt) {
        return this.mobScene.run((pt => pt.openMobLineupPreview(tt)))
      }
      openCharacter(tt, pt) {
        return this.characterScene.run((ht => ht.openCharacterPreview(tt, pt)))
      }
    }

    function bt(tt) {
      return Lt.g.openMobLineup(tt)
    }
    Lt.g.setDefaultHost((() => new At))
  },
  57930: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      FrontlineMvpLineup: () => kt
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(37499),
      Ut = ht(40430),
      Gt = ht(40461),
      et = ht(1504);
    const kt = (0, Lt.memo)((function(tt) {
      let {
        players: pt,
        className: ht
      } = tt;
      const Rt = (0, Lt.useRef)(null),
        kt = (0, Lt.useMemo)((() => pt.map((tt => {
          let {
            cosmetics: pt,
            size: ht,
            heldGun: Lt
          } = tt;
          return {
            cosmetics: pt,
            size: ht,
            bC: Lt.name,
            animation: Lt.aimed ? Ut.d : Ut.h
          }
        }))), [pt]),
        mt = function(tt) {
          const [pt, ht] = (0, Lt.useState)([]);
          return (0, Lt.useEffect)((() => {
            ht(tt.map((() => !1)));
            const pt = tt.map(((tt, pt) => {
              let {
                showAfterMs: Lt
              } = tt;
              return window.setTimeout((() => {
                ht((tt => tt.map(((tt, ht) => tt || ht === pt))))
              }), Lt)
            }));
            return () => {
              for (const tt of pt) window.clearTimeout(tt)
            }
          }), [tt]), pt
        }(pt),
        Tt = (0, Lt.useMemo)((() => ({
          figures: kt,
          shown: mt
        })), [kt, mt]);
      return (0, Gt.d)(Rt, bt.g, Tt), (0, et.jsx)("div", {
        className: At()("MobPreview", ht),
        ref: Rt
      })
    }))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);