export const id = 255;
export const ids = [255];
export const modules = {
  40489: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN
    });
    var tN = eN(77),
      ON = eN(5229);

    function VN(NN, nN, eN) {
      const VN = (0, tN.useRef)(null),
        {
          width: uN,
          height: KN
        } = (0, ON.e)(NN);
      (0, tN.useEffect)((() => {
        const eN = nN(NN.current);
        return VN.current = eN, () => {
          eN.close(), VN.current = null
        }
      }), [NN, nN]), (0, tN.useEffect)((() => {
        uN <= 0 || KN <= 0 || VN.current.resize(uN, KN)
      }), [uN, KN]), (0, tN.useEffect)((() => {
        VN.current.show(eN)
      }), [eN])
    }
  },
  40459: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => dN,
      f: () => rN,
      i: () => HN
    });
    var tN = eN(40475),
      ON = eN(40467);

    function VN(NN, nN) {
      let [eN, tN, ON] = NN;
      return [0, .5, 1].map((NN => ({
        timeFraction: NN,
        rotation: {
          Vt: "catmull-rom-spline",
          point: [eN, tN, ON + (.5 === NN ? nN : 0)]
        }
      })))
    }

    function uN(NN, nN, eN) {
      return {
        Nt: 3200,
        loop: !0,
        et: {
          Root: {
            timeline: [0, .5, 1].map((NN => ({
              timeFraction: NN,
              position: {
                Vt: "catmull-rom-spline",
                point: [0, .5 === NN ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((NN => ({
              timeFraction: NN,
              rotation: {
                Vt: "catmull-rom-spline",
                point: [0, .25 === NN ? .12 : .75 === NN ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: VN(NN, eN)
          },
          ArmRightMesh: {
            timeline: VN(nN, -eN)
          }
        }
      }
    }
    const KN = uN([0, 0, 0], [0, 0, 0], .07),
      HN = (0, ON.d)((0, tN.d)(KN), "mobIdle"),
      FN = uN([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      fN = uN([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      rN = (0, ON.d)((0, tN.d)(FN), "gunReady"),
      dN = (0, ON.d)((0, tN.d)(fN), "gunAimed")
  },
  37495: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    const tN = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ON = {
        ...tN,
        radius: 33,
        target: [0, 3.9, 0]
      },
      VN = {
        player: tN,
        store: ON,
        showcase: {
          ...ON,
          target: [0, 1.9, 0]
        }
      }
  },
  40467: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    const tN = new WeakMap;

    function ON(NN, nN) {
      return tN.set(NN, nN), NN
    }

    function VN(NN) {
      var nN;
      return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
    }
  },
  37491: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => FN
    });
    var tN = eN(1918),
      ON = eN(37495);

    function VN(NN) {
      var nN;
      return {
        ...ON.e.store,
        yaw: ON.e.store.yaw + (null !== (nN = tN.c[NN].previewYaw) && void 0 !== nN ? nN : 0)
      }
    }

    function uN(NN, nN) {
      NN instanceof Promise ? NN.then(nN).catch((NN => {
        console.error("Couldn't open the preview", NN)
      })) : nN(NN)
    }
    class KN {
      constructor(NN) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uN(NN, (NN => {
          this.closed ? NN.close() : (this.opened = NN, null !== this.size && NN.resize(this.size.width, this.size.height), null !== this.view && NN.show(this.view))
        }))
      }
      show(NN) {
        var nN;
        this.view = NN, null === (nN = this.opened) || void 0 === nN || nN.show(NN)
      }
      resize(NN, nN) {
        var eN;
        this.size = {
          width: NN,
          height: nN
        }, null === (eN = this.opened) || void 0 === eN || eN.resize(NN, nN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    class HN {
      constructor(NN) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(NN).then((NN => NN.ready)), uN(NN, (NN => {
          if (this.closed) NN.close();
          else {
            this.opened = NN, null !== this.size && NN.resize(...this.size);
            for (const [nN, eN] of this.cosmetics) NN.setCosmetic(nN, eN);
            null !== this.armour && NN.setArmour(this.armour), this.still && NN.setStill(!0), this.parked && NN.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var NN, nN;
        return null !== (NN = null === (nN = this.opened) || void 0 === nN ? void 0 : nN.isReady()) && void 0 !== NN && NN
      }
      setCosmetic(NN, nN) {
        var eN;
        this.cosmetics.set(NN, nN), null === (eN = this.opened) || void 0 === eN || eN.setCosmetic(NN, nN)
      }
      setNametag(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setNametag(NN)
      }
      playEmote(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.playEmote(NN)
      }
      setArmour(NN) {
        var nN;
        this.armour = NN, null === (nN = this.opened) || void 0 === nN || nN.setArmour(NN)
      }
      setParked(NN) {
        var nN;
        this.parked = NN, null === (nN = this.opened) || void 0 === nN || nN.setParked(NN)
      }
      setStill(NN) {
        var nN;
        this.still = NN, null === (nN = this.opened) || void 0 === nN || nN.setStill(NN)
      }
      setOrbit(NN) {
        var nN;
        null === (nN = this.opened) || void 0 === nN || nN.setOrbit(NN)
      }
      resetCamera() {
        var NN;
        null === (NN = this.opened) || void 0 === NN || NN.resetCamera()
      }
      async untilDrawn(NN) {
        var nN;
        await this.ready, await (null === (nN = this.opened) || void 0 === nN ? void 0 : nN.untilDrawn(NN))
      }
      resize() {
        for (var NN, nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        this.size = eN, null === (NN = this.opened) || void 0 === NN || NN.resize(...eN)
      }
      close() {
        var NN;
        this.closed = !0, null === (NN = this.opened) || void 0 === NN || NN.close(), this.opened = null
      }
    }
    const FN = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(NN) {
        this.host = NN
      }
      setDefaultHost(NN) {
        this.makeDefault = NN
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(NN) {
        return new KN(this.current().openMob(NN))
      }
      openPet(NN) {
        return new KN(this.current().openPet(NN))
      }
      openMobLineup(NN) {
        return new KN(this.current().openMobLineup(NN))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(NN, nN) {
        return new HN(this.current().openCharacter(NN, nN))
      }
    }
  },
  37488: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN.d,
      c: () => uN,
      g: () => tN.f
    });
    var tN = eN(37491);
    class ON {
      constructor(NN) {
        this.load = NN, this.loaded = null, this.loading = null
      }
      run(NN) {
        return null !== this.loaded ? NN(this.loaded) : (this.loading ??= this.load().then((NN => (this.loaded = NN, NN)), (NN => {
          throw this.loading = null, NN
        })), this.loading.then(NN))
      }
    }
    class VN {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new ON((() => Promise.all([eN.e(94), eN.e(127), eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(98), eN.e(95), eN.e(99), eN.e(326), eN.e(96), eN.e(97), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(325), eN.e(354), eN.e(301), eN.e(316), eN.e(331), eN.e(334), eN.e(101), eN.e(289), eN.e(292), eN.e(125), eN.e(229), eN.e(146), eN.e(100), eN.e(191)]).then((() => eN(45799))))), this.characterScene = new ON((() => Promise.all([eN.e(94), eN.e(127), eN.e(305), eN.e(304), eN.e(328), eN.e(329), eN.e(98), eN.e(95), eN.e(99), eN.e(326), eN.e(96), eN.e(97), eN.e(336), eN.e(330), eN.e(335), eN.e(333), eN.e(180), eN.e(325), eN.e(354), eN.e(301), eN.e(316), eN.e(331), eN.e(334), eN.e(101), eN.e(251), eN.e(289), eN.e(292), eN.e(280), eN.e(125), eN.e(229), eN.e(146), eN.e(100), eN.e(317), eN.e(190)]).then((() => eN(45903)))))
      }
      openMob(NN) {
        return this.mobScene.run((nN => nN.openMobPreview(NN)))
      }
      openPet(NN) {
        return this.mobScene.run((nN => nN.openPetPreview(NN)))
      }
      openMobLineup(NN) {
        return this.mobScene.run((nN => nN.openMobLineupPreview(NN)))
      }
      openCharacter(NN, nN) {
        return this.characterScene.run((eN => eN.openCharacterPreview(NN, nN)))
      }
    }

    function uN(NN) {
      return tN.f.openMobLineup(NN)
    }
    tN.f.setDefaultHost((() => new VN))
  },
  58006: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      FrontlineMvpLineup: () => fN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(37488),
      KN = eN(40459),
      HN = eN(40489),
      FN = eN(1521);
    const fN = (0, tN.memo)((function(NN) {
      let {
        players: nN,
        className: eN
      } = NN;
      const ON = (0, tN.useRef)(null),
        fN = (0, tN.useMemo)((() => nN.map((NN => {
          let {
            cosmetics: nN,
            size: eN,
            heldGun: tN
          } = NN;
          return {
            cosmetics: nN,
            size: eN,
            YG: tN.name,
            animation: tN.aimed ? KN.b : KN.f
          }
        }))), [nN]),
        rN = function(NN) {
          const [nN, eN] = (0, tN.useState)([]);
          return (0, tN.useEffect)((() => {
            eN(NN.map((() => !1)));
            const nN = NN.map(((NN, nN) => {
              let {
                showAfterMs: tN
              } = NN;
              return window.setTimeout((() => {
                eN((NN => NN.map(((NN, eN) => NN || eN === nN))))
              }), tN)
            }));
            return () => {
              for (const NN of nN) window.clearTimeout(NN)
            }
          }), [NN]), nN
        }(nN),
        dN = (0, tN.useMemo)((() => ({
          figures: fN,
          shown: rN
        })), [fN, rN]);
      return (0, HN.b)(ON, uN.c, dN), (0, FN.jsx)("div", {
        className: VN()("MobPreview", eN),
        ref: ON
      })
    }))
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);