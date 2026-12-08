export const id = 250;
export const ids = [250];
export const modules = {
  57209: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(71),
      fP = RP(4940);

    function sP(PP, JP, RP) {
      const sP = (0, AP.useRef)(null),
        {
          width: SP,
          height: GP
        } = (0, fP.b)(PP);
      (0, AP.useEffect)((() => {
        const RP = JP(PP.current);
        return sP.current = RP, () => {
          RP.close(), sP.current = null
        }
      }), [PP, JP]), (0, AP.useEffect)((() => {
        SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
      }), [SP, GP]), (0, AP.useEffect)((() => {
        sP.current.show(RP)
      }), [RP])
    }
  },
  57206: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP,
      h: () => gP,
      l: () => lP
    });
    var AP = RP(41034),
      fP = RP(42643);

    function sP(PP, JP) {
      let [RP, AP, fP] = PP;
      return [0, .5, 1].map((PP => ({
        timeFraction: PP,
        rotation: {
          aP: "catmull-rom-spline",
          point: [RP, AP, fP + (.5 === PP ? JP : 0)]
        }
      })))
    }

    function SP(PP, JP, RP) {
      return {
        ZP: 3200,
        loop: !0,
        DP: {
          Root: {
            timeline: [0, .5, 1].map((PP => ({
              timeFraction: PP,
              position: {
                aP: "catmull-rom-spline",
                point: [0, .5 === PP ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((PP => ({
              timeFraction: PP,
              rotation: {
                aP: "catmull-rom-spline",
                point: [0, .25 === PP ? .12 : .75 === PP ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: sP(PP, RP)
          },
          ArmRightMesh: {
            timeline: sP(JP, -RP)
          }
        }
      }
    }
    const GP = SP([0, 0, 0], [0, 0, 0], .07),
      lP = (0, fP.d)((0, AP.g)(GP), "mobIdle"),
      wP = SP([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      IP = SP([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      gP = (0, fP.d)((0, AP.g)(wP), "gunReady"),
      jP = (0, fP.d)((0, AP.g)(IP), "gunAimed")
  },
  37190: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    const AP = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      fP = {
        ...AP,
        radius: 33,
        target: [0, 3.9, 0]
      },
      sP = {
        player: AP,
        store: fP,
        showcase: {
          ...fP,
          target: [0, 1.9, 0]
        }
      }
  },
  42643: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP, JP) {
      return AP.set(PP, JP), PP
    }

    function sP(PP) {
      var JP;
      return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
    }
  },
  37188: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => wP
    });
    var AP = RP(1918),
      fP = RP(37190);

    function sP(PP) {
      var JP;
      return {
        ...fP.d.store,
        yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
      }
    }

    function SP(PP, JP) {
      PP instanceof Promise ? PP.then(JP).catch((PP => {
        console.error("Couldn't open the preview", PP)
      })) : JP(PP)
    }
    class GP {
      constructor(PP) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
          this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
        }))
      }
      show(PP) {
        var JP;
        this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
      }
      resize(PP, JP) {
        var RP;
        this.size = {
          width: PP,
          height: JP
        }, null === (RP = this.opened) || void 0 === RP || RP.resize(PP, JP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    class lP {
      constructor(PP) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
          if (this.closed) PP.close();
          else {
            this.opened = PP, null !== this.size && PP.resize(...this.size);
            for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
            null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var PP, JP;
        return null !== (PP = null === (JP = this.opened) || void 0 === JP ? void 0 : JP.isReady()) && void 0 !== PP && PP
      }
      setCosmetic(PP, JP) {
        var RP;
        this.cosmetics.set(PP, JP), null === (RP = this.opened) || void 0 === RP || RP.setCosmetic(PP, JP)
      }
      setNametag(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setNametag(PP)
      }
      playEmote(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.playEmote(PP)
      }
      setArmour(PP) {
        var JP;
        this.armour = PP, null === (JP = this.opened) || void 0 === JP || JP.setArmour(PP)
      }
      setParked(PP) {
        var JP;
        this.parked = PP, null === (JP = this.opened) || void 0 === JP || JP.setParked(PP)
      }
      setStill(PP) {
        var JP;
        this.still = PP, null === (JP = this.opened) || void 0 === JP || JP.setStill(PP)
      }
      setOrbit(PP) {
        var JP;
        null === (JP = this.opened) || void 0 === JP || JP.setOrbit(PP)
      }
      resetCamera() {
        var PP;
        null === (PP = this.opened) || void 0 === PP || PP.resetCamera()
      }
      async untilDrawn(PP) {
        var JP;
        await this.ready, await (null === (JP = this.opened) || void 0 === JP ? void 0 : JP.untilDrawn(PP))
      }
      resize() {
        for (var PP, JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        this.size = RP, null === (PP = this.opened) || void 0 === PP || PP.resize(...RP)
      }
      close() {
        var PP;
        this.closed = !0, null === (PP = this.opened) || void 0 === PP || PP.close(), this.opened = null
      }
    }
    const wP = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(PP) {
        this.host = PP
      }
      setDefaultHost(PP) {
        this.makeDefault = PP
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(PP) {
        return new GP(this.current().openMob(PP))
      }
      openPet(PP) {
        return new GP(this.current().openPet(PP))
      }
      openMobLineup(PP) {
        return new GP(this.current().openMobLineup(PP))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(PP, JP) {
        return new lP(this.current().openCharacter(PP, JP))
      }
    }
  },
  37184: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP.d,
      i: () => AP.e
    });
    var AP = RP(37188);
    class fP {
      constructor(PP) {
        this.load = PP, this.loaded = null, this.loading = null
      }
      run(PP) {
        return null !== this.loaded ? PP(this.loaded) : (this.loading ??= this.load().then((PP => (this.loaded = PP, PP)), (PP => {
          throw this.loading = null, PP
        })), this.loading.then(PP))
      }
    }
    class sP {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(350), RP.e(295), RP.e(312), RP.e(327), RP.e(330), RP.e(101), RP.e(286), RP.e(125), RP.e(301), RP.e(228), RP.e(146), RP.e(100), RP.e(192)]).then((() => RP(45590))))), this.characterScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), RP.e(181), RP.e(350), RP.e(295), RP.e(312), RP.e(327), RP.e(330), RP.e(101), RP.e(286), RP.e(125), RP.e(301), RP.e(228), RP.e(274), RP.e(146), RP.e(100), RP.e(313), RP.e(190)]).then((() => RP(45700)))))
      }
      openMob(PP) {
        return this.mobScene.run((JP => JP.openMobPreview(PP)))
      }
      openPet(PP) {
        return this.mobScene.run((JP => JP.openPetPreview(PP)))
      }
      openMobLineup(PP) {
        return this.mobScene.run((JP => JP.openMobLineupPreview(PP)))
      }
      openCharacter(PP, JP) {
        return this.characterScene.run((RP => RP.openCharacterPreview(PP, JP)))
      }
    }
    AP.e.setDefaultHost((() => new sP))
  },
  57803: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      FrontlineMvpLineup: () => gP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(37184),
      GP = RP(57206),
      lP = RP(57209),
      wP = RP(1536);

    function IP(PP) {
      return SP.i.openMobLineup(PP)
    }
    const gP = (0, AP.memo)((function(PP) {
      let {
        players: JP,
        className: RP
      } = PP;
      const fP = (0, AP.useRef)(null),
        SP = (0, AP.useMemo)((() => JP.map((PP => {
          let {
            cosmetics: JP,
            size: RP,
            heldGun: AP
          } = PP;
          return {
            cosmetics: JP,
            size: RP,
            XT: AP.name,
            animation: AP.aimed ? GP.e : GP.h
          }
        }))), [JP]),
        gP = function(PP) {
          const [JP, RP] = (0, AP.useState)([]);
          return (0, AP.useEffect)((() => {
            RP(PP.map((() => !1)));
            const JP = PP.map(((PP, JP) => {
              let {
                showAfterMs: AP
              } = PP;
              return window.setTimeout((() => {
                RP((PP => PP.map(((PP, RP) => PP || RP === JP))))
              }), AP)
            }));
            return () => {
              for (const PP of JP) window.clearTimeout(PP)
            }
          }), [PP]), JP
        }(JP),
        jP = (0, AP.useMemo)((() => ({
          figures: SP,
          shown: gP
        })), [SP, gP]);
      return (0, lP.e)(fP, IP, jP), (0, wP.jsx)("div", {
        className: sP()("MobPreview", RP),
        ref: fP
      })
    }))
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);