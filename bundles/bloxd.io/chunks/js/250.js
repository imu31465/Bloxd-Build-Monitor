export const id = 250;
export const ids = [250];
export const modules = {
  56931: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(69),
      Me = je(4941);

    function ae(ee, Qe, je) {
      const ae = (0, le.useRef)(null),
        {
          width: Re,
          height: ne
        } = (0, Me.e)(ee);
      (0, le.useEffect)((() => {
        const je = Qe(ee.current);
        return ae.current = je, () => {
          je.close(), ae.current = null
        }
      }), [ee, Qe]), (0, le.useEffect)((() => {
        Re <= 0 || ne <= 0 || ae.current.resize(Re, ne)
      }), [Re, ne]), (0, le.useEffect)((() => {
        ae.current.show(je)
      }), [je])
    }
  },
  56928: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      f: () => Ke,
      h: () => Ye
    });
    var le = je(40982),
      Me = je(42615);

    function ae(ee, Qe) {
      let [je, le, Me] = ee;
      return [0, .5, 1].map((ee => ({
        timeFraction: ee,
        rotation: {
          Le: "catmull-rom-spline",
          point: [je, le, Me + (.5 === ee ? Qe : 0)]
        }
      })))
    }

    function Re(ee, Qe, je) {
      return {
        Fe: 3200,
        loop: !0,
        te: {
          Root: {
            timeline: [0, .5, 1].map((ee => ({
              timeFraction: ee,
              position: {
                Le: "catmull-rom-spline",
                point: [0, .5 === ee ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ee => ({
              timeFraction: ee,
              rotation: {
                Le: "catmull-rom-spline",
                point: [0, .25 === ee ? .12 : .75 === ee ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: ae(ee, je)
          },
          ArmRightMesh: {
            timeline: ae(Qe, -je)
          }
        }
      }
    }
    const ne = Re([0, 0, 0], [0, 0, 0], .07),
      Ye = (0, Me.c)((0, le.d)(ne), "mobIdle"),
      re = Re([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      oe = Re([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ke = (0, Me.c)((0, le.d)(re), "gunReady"),
      ie = (0, Me.c)((0, le.d)(oe), "gunAimed")
  },
  37185: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae
    });
    const le = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Me = {
        ...le,
        radius: 33,
        target: [0, 3.9, 0]
      },
      ae = {
        player: le,
        store: Me,
        showcase: {
          ...Me,
          target: [0, 1.9, 0]
        }
      }
  },
  42615: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me,
      f: () => ae
    });
    const le = new WeakMap;

    function Me(ee, Qe) {
      return le.set(ee, Qe), ee
    }

    function ae(ee) {
      var Qe;
      return null !== (Qe = le.get(ee)) && void 0 !== Qe ? Qe : null
    }
  },
  37182: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      f: () => re
    });
    var le = je(1902),
      Me = je(37185);

    function ae(ee) {
      var Qe;
      return {
        ...Me.d.store,
        yaw: Me.d.store.yaw + (null !== (Qe = le.d[ee].previewYaw) && void 0 !== Qe ? Qe : 0)
      }
    }

    function Re(ee, Qe) {
      ee instanceof Promise ? ee.then(Qe).catch((ee => {
        console.error("Couldn't open the preview", ee)
      })) : Qe(ee)
    }
    class ne {
      constructor(ee) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Re(ee, (ee => {
          this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
        }))
      }
      show(ee) {
        var Qe;
        this.view = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.show(ee)
      }
      resize(ee, Qe) {
        var je;
        this.size = {
          width: ee,
          height: Qe
        }, null === (je = this.opened) || void 0 === je || je.resize(ee, Qe)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    class Ye {
      constructor(ee) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Re(ee, (ee => {
          if (this.closed) ee.close();
          else {
            this.opened = ee, null !== this.size && ee.resize(...this.size);
            for (const [Qe, je] of this.cosmetics) ee.setCosmetic(Qe, je);
            null !== this.armour && ee.setArmour(this.armour), this.still && ee.setStill(!0), this.parked && ee.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ee, Qe;
        return null !== (ee = null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.isReady()) && void 0 !== ee && ee
      }
      setCosmetic(ee, Qe) {
        var je;
        this.cosmetics.set(ee, Qe), null === (je = this.opened) || void 0 === je || je.setCosmetic(ee, Qe)
      }
      setNametag(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setNametag(ee)
      }
      playEmote(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.playEmote(ee)
      }
      setArmour(ee) {
        var Qe;
        this.armour = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setArmour(ee)
      }
      setParked(ee) {
        var Qe;
        this.parked = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setParked(ee)
      }
      setStill(ee) {
        var Qe;
        this.still = ee, null === (Qe = this.opened) || void 0 === Qe || Qe.setStill(ee)
      }
      setOrbit(ee) {
        var Qe;
        null === (Qe = this.opened) || void 0 === Qe || Qe.setOrbit(ee)
      }
      resetCamera() {
        var ee;
        null === (ee = this.opened) || void 0 === ee || ee.resetCamera()
      }
      async untilDrawn(ee) {
        var Qe;
        await this.ready, await (null === (Qe = this.opened) || void 0 === Qe ? void 0 : Qe.untilDrawn(ee))
      }
      resize() {
        for (var ee, Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        this.size = je, null === (ee = this.opened) || void 0 === ee || ee.resize(...je)
      }
      close() {
        var ee;
        this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
      }
    }
    const re = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ee) {
        this.host = ee
      }
      setDefaultHost(ee) {
        this.makeDefault = ee
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ee) {
        return new ne(this.current().openMob(ee))
      }
      openPet(ee) {
        return new ne(this.current().openPet(ee))
      }
      openMobLineup(ee) {
        return new ne(this.current().openMobLineup(ee))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ee, Qe) {
        return new Ye(this.current().openCharacter(ee, Qe))
      }
    }
  },
  37179: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le.c,
      f: () => le.f
    });
    var le = je(37182);
    class Me {
      constructor(ee) {
        this.load = ee, this.loaded = null, this.loading = null
      }
      run(ee) {
        return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
          throw this.loading = null, ee
        })), this.loading.then(ee))
      }
    }
    class ae {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(350), je.e(295), je.e(312), je.e(327), je.e(330), je.e(101), je.e(286), je.e(125), je.e(301), je.e(228), je.e(146), je.e(100), je.e(192)]).then((() => je(45497))))), this.characterScene = new Me((() => Promise.all([je.e(94), je.e(127), je.e(299), je.e(298), je.e(324), je.e(325), je.e(98), je.e(95), je.e(99), je.e(322), je.e(96), je.e(97), je.e(332), je.e(326), je.e(331), je.e(329), je.e(321), je.e(181), je.e(350), je.e(295), je.e(312), je.e(327), je.e(330), je.e(101), je.e(286), je.e(125), je.e(301), je.e(228), je.e(274), je.e(146), je.e(100), je.e(313), je.e(190)]).then((() => je(45594)))))
      }
      openMob(ee) {
        return this.mobScene.run((Qe => Qe.openMobPreview(ee)))
      }
      openPet(ee) {
        return this.mobScene.run((Qe => Qe.openPetPreview(ee)))
      }
      openMobLineup(ee) {
        return this.mobScene.run((Qe => Qe.openMobLineupPreview(ee)))
      }
      openCharacter(ee, Qe) {
        return this.characterScene.run((je => je.openCharacterPreview(ee, Qe)))
      }
    }
    le.f.setDefaultHost((() => new ae))
  },
  57566: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      FrontlineMvpLineup: () => Ke
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(37179),
      ne = je(56928),
      Ye = je(56931),
      re = je(1515);

    function oe(ee) {
      return Re.f.openMobLineup(ee)
    }
    const Ke = (0, le.memo)((function(ee) {
      let {
        players: Qe,
        className: je
      } = ee;
      const Me = (0, le.useRef)(null),
        Re = (0, le.useMemo)((() => Qe.map((ee => {
          let {
            cosmetics: Qe,
            size: je,
            heldGun: le
          } = ee;
          return {
            cosmetics: Qe,
            size: je,
            YL: le.name,
            animation: le.aimed ? ne.c : ne.f
          }
        }))), [Qe]),
        Ke = function(ee) {
          const [Qe, je] = (0, le.useState)([]);
          return (0, le.useEffect)((() => {
            je(ee.map((() => !1)));
            const Qe = ee.map(((ee, Qe) => {
              let {
                showAfterMs: le
              } = ee;
              return window.setTimeout((() => {
                je((ee => ee.map(((ee, je) => ee || je === Qe))))
              }), le)
            }));
            return () => {
              for (const ee of Qe) window.clearTimeout(ee)
            }
          }), [ee]), Qe
        }(Qe),
        ie = (0, le.useMemo)((() => ({
          figures: Re,
          shown: Ke
        })), [Re, Ke]);
      return (0, Ye.b)(Me, oe, ie), (0, re.jsx)("div", {
        className: ae()("MobPreview", je),
        ref: Me
      })
    }))
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);