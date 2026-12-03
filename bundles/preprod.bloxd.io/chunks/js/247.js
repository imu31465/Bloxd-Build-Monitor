export const id = 247;
export const ids = [247];
export const modules = {
  56230: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(55),
      aU = FU(4527);

    function gU(UU, uU, FU) {
      const gU = (0, tU.useRef)(null),
        {
          width: pU,
          height: nU
        } = (0, aU.b)(UU);
      (0, tU.useEffect)((() => {
        const FU = uU(UU.current);
        return gU.current = FU, () => {
          FU.close(), gU.current = null
        }
      }), [UU, uU]), (0, tU.useEffect)((() => {
        pU <= 0 || nU <= 0 || gU.current.resize(pU, nU)
      }), [pU, nU]), (0, tU.useEffect)((() => {
        gU.current.show(FU)
      }), [FU])
    }
  },
  56226: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      f: () => oU,
      j: () => NU
    });
    var tU = FU(40463),
      aU = FU(42011);

    function gU(UU, uU) {
      let [FU, tU, aU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          MU: "catmull-rom-spline",
          point: [FU, tU, aU + (.5 === UU ? uU : 0)]
        }
      })))
    }

    function pU(UU, uU, FU) {
      return {
        QU: 3200,
        loop: !0,
        IU: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                MU: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                MU: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: gU(UU, FU)
          },
          ArmRightMesh: {
            timeline: gU(uU, -FU)
          }
        }
      }
    }
    const nU = pU([0, 0, 0], [0, 0, 0], .07),
      NU = (0, aU.c)((0, tU.g)(nU), "mobIdle"),
      dU = pU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      AU = pU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      oU = (0, aU.c)((0, tU.g)(dU), "gunReady"),
      WU = (0, aU.c)((0, tU.g)(AU), "gunAimed")
  },
  42011: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      f: () => gU
    });
    const tU = new WeakMap;

    function aU(UU, uU) {
      return tU.set(UU, uU), UU
    }

    function gU(UU) {
      var uU;
      return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : null
    }
  },
  36814: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      h: () => aU,
      i: () => oU
    });
    var tU = FU(1906);

    function aU(UU) {
      var uU;
      return {
        ...nU.store,
        yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
      }
    }
    const gU = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      pU = {
        ...gU,
        radius: 33,
        target: [0, 3.9, 0]
      },
      nU = {
        player: gU,
        store: pU,
        showcase: {
          ...pU,
          target: [0, 1.9, 0]
        }
      };

    function NU(UU, uU) {
      UU instanceof Promise ? UU.then(uU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : uU(UU)
    }
    class dU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var uU;
        this.view = UU, null === (uU = this.opened) || void 0 === uU || uU.show(UU)
      }
      resize(UU, uU) {
        var FU;
        this.size = {
          width: UU,
          height: uU
        }, null === (FU = this.opened) || void 0 === FU || FU.resize(UU, uU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class AU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), NU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, uU;
        return null !== (UU = null === (uU = this.opened) || void 0 === uU ? void 0 : uU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, uU) {
        var FU;
        null === (FU = this.opened) || void 0 === FU || FU.setCosmetic(UU, uU)
      }
      setNametag(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setNametag(UU)
      }
      playEmote(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.playEmote(UU)
      }
      setOrbit(UU) {
        var uU;
        null === (uU = this.opened) || void 0 === uU || uU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      async untilDrawn(UU) {
        var uU;
        await this.ready, await (null === (uU = this.opened) || void 0 === uU ? void 0 : uU.untilDrawn(UU))
      }
      resize() {
        for (var UU, uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        this.size = FU, null === (UU = this.opened) || void 0 === UU || UU.resize(...FU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const oU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new dU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new dU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new dU(this.current().openMobLineup(UU))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, uU) {
        return new AU(this.current().openCharacter(UU, uU))
      }
    }
  },
  36805: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU.e,
      g: () => tU.h,
      i: () => tU.i
    });
    var tU = FU(36814);
    class aU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class gU {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(98), FU.e(186)]).then((() => FU(44853))))), this.characterScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(176), FU.e(288), FU.e(304), FU.e(319), FU.e(322), FU.e(99), FU.e(242), FU.e(281), FU.e(122), FU.e(294), FU.e(224), FU.e(140), FU.e(269), FU.e(98), FU.e(305), FU.e(184)]).then((() => FU(44934)))))
      }
      openMob(UU) {
        return this.mobScene.run((uU => uU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((uU => uU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((uU => uU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, uU) {
        return this.characterScene.run((FU => FU.openCharacterPreview(UU, uU)))
      }
    }
    tU.i.setDefaultHost((() => new gU))
  },
  56825: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      FrontlineMvpLineup: () => oU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(36805),
      nU = FU(56226),
      NU = FU(56230),
      dU = FU(1548);

    function AU(UU) {
      return pU.i.openMobLineup(UU)
    }
    const oU = (0, tU.memo)((function(UU) {
      let {
        players: uU,
        className: FU
      } = UU;
      const aU = (0, tU.useRef)(null),
        pU = (0, tU.useMemo)((() => uU.map((UU => {
          let {
            cosmetics: uU,
            size: FU,
            heldGun: tU
          } = UU;
          return {
            cosmetics: uU,
            size: FU,
            Fy: tU.name,
            animation: tU.aimed ? nU.c : nU.f
          }
        }))), [uU]),
        oU = function(UU) {
          const [uU, FU] = (0, tU.useState)([]);
          return (0, tU.useEffect)((() => {
            FU(UU.map((() => !1)));
            const uU = UU.map(((UU, uU) => {
              let {
                showAfterMs: tU
              } = UU;
              return window.setTimeout((() => {
                FU((UU => UU.map(((UU, FU) => UU || FU === uU))))
              }), tU)
            }));
            return () => {
              for (const UU of uU) window.clearTimeout(UU)
            }
          }), [UU]), uU
        }(uU),
        WU = (0, tU.useMemo)((() => ({
          figures: pU,
          shown: oU
        })), [pU, oU]);
      return (0, NU.d)(aU, AU, WU), (0, dU.jsx)("div", {
        className: gU()("MobPreview", FU),
        ref: aU
      })
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);