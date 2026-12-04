export const id = 247;
export const ids = [247];
export const modules = {
  55928: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(83),
      sF = IF(4390);

    function AF(FF, cF, IF) {
      const AF = (0, KF.useRef)(null),
        {
          width: uF,
          height: iF
        } = (0, sF.b)(FF);
      (0, KF.useEffect)((() => {
        const IF = cF(FF.current);
        return AF.current = IF, () => {
          IF.close(), AF.current = null
        }
      }), [FF, cF]), (0, KF.useEffect)((() => {
        uF <= 0 || iF <= 0 || AF.current.resize(uF, iF)
      }), [uF, iF]), (0, KF.useEffect)((() => {
        AF.current.show(IF)
      }), [IF])
    }
  },
  55926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      c: () => GF,
      d: () => bF
    });
    var KF = IF(40133),
      sF = IF(41680);

    function AF(FF, cF) {
      let [IF, KF, sF] = FF;
      return [0, .5, 1].map((FF => ({
        timeFraction: FF,
        rotation: {
          kF: "catmull-rom-spline",
          point: [IF, KF, sF + (.5 === FF ? cF : 0)]
        }
      })))
    }

    function uF(FF, cF, IF) {
      return {
        iF: 3200,
        loop: !0,
        oF: {
          Root: {
            timeline: [0, .5, 1].map((FF => ({
              timeFraction: FF,
              position: {
                kF: "catmull-rom-spline",
                point: [0, .5 === FF ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((FF => ({
              timeFraction: FF,
              rotation: {
                kF: "catmull-rom-spline",
                point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: AF(FF, IF)
          },
          ArmRightMesh: {
            timeline: AF(cF, -IF)
          }
        }
      }
    }
    const iF = uF([0, 0, 0], [0, 0, 0], .07),
      bF = (0, sF.c)((0, KF.d)(iF), "mobIdle"),
      oF = uF([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      rF = uF([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      GF = (0, sF.c)((0, KF.d)(oF), "gunReady"),
      kF = (0, sF.c)((0, KF.d)(rF), "gunAimed")
  },
  36544: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    const KF = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      sF = {
        ...KF,
        radius: 33,
        target: [0, 3.9, 0]
      },
      AF = {
        player: KF,
        store: sF,
        showcase: {
          ...sF,
          target: [0, 1.9, 0]
        }
      }
  },
  41680: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => AF
    });
    const KF = new WeakMap;

    function sF(FF, cF) {
      return KF.set(FF, cF), FF
    }

    function AF(FF) {
      var cF;
      return null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : null
    }
  },
  36538: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF.d,
      g: () => AF,
      j: () => oF
    });
    var KF = IF(1826),
      sF = IF(36544);

    function AF(FF) {
      var cF;
      return {
        ...sF.d.store,
        yaw: sF.d.store.yaw + (null !== (cF = KF.c[FF].previewYaw) && void 0 !== cF ? cF : 0)
      }
    }

    function uF(FF, cF) {
      FF instanceof Promise ? FF.then(cF).catch((FF => {
        console.error("Couldn't open the preview", FF)
      })) : cF(FF)
    }
    class iF {
      constructor(FF) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(this.size.width, this.size.height), null !== this.view && FF.show(this.view))
        }))
      }
      show(FF) {
        var cF;
        this.view = FF, null === (cF = this.opened) || void 0 === cF || cF.show(FF)
      }
      resize(FF, cF) {
        var IF;
        this.size = {
          width: FF,
          height: cF
        }, null === (IF = this.opened) || void 0 === IF || IF.resize(FF, cF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    class bF {
      constructor(FF) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(FF).then((FF => FF.ready)), uF(FF, (FF => {
          this.closed ? FF.close() : (this.opened = FF, null !== this.size && FF.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var FF, cF;
        return null !== (FF = null === (cF = this.opened) || void 0 === cF ? void 0 : cF.isReady()) && void 0 !== FF && FF
      }
      setCosmetic(FF, cF) {
        var IF;
        null === (IF = this.opened) || void 0 === IF || IF.setCosmetic(FF, cF)
      }
      setNametag(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setNametag(FF)
      }
      playEmote(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.playEmote(FF)
      }
      setOrbit(FF) {
        var cF;
        null === (cF = this.opened) || void 0 === cF || cF.setOrbit(FF)
      }
      resetCamera() {
        var FF;
        null === (FF = this.opened) || void 0 === FF || FF.resetCamera()
      }
      async untilDrawn(FF) {
        var cF;
        await this.ready, await (null === (cF = this.opened) || void 0 === cF ? void 0 : cF.untilDrawn(FF))
      }
      resize() {
        for (var FF, cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        this.size = IF, null === (FF = this.opened) || void 0 === FF || FF.resize(...IF)
      }
      close() {
        var FF;
        this.closed = !0, null === (FF = this.opened) || void 0 === FF || FF.close(), this.opened = null
      }
    }
    const oF = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(FF) {
        this.host = FF
      }
      setDefaultHost(FF) {
        this.makeDefault = FF
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(FF) {
        return new iF(this.current().openMob(FF))
      }
      openPet(FF) {
        return new iF(this.current().openPet(FF))
      }
      openMobLineup(FF) {
        return new iF(this.current().openMobLineup(FF))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(FF, cF) {
        return new bF(this.current().openCharacter(FF, cF))
      }
    }
  },
  36535: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF.e,
      f: () => KF.g,
      i: () => KF.j
    });
    var KF = IF(36538);
    class sF {
      constructor(FF) {
        this.load = FF, this.loaded = null, this.loading = null
      }
      run(FF) {
        return null !== this.loaded ? FF(this.loaded) : (this.loading ??= this.load().then((FF => (this.loaded = FF, FF)), (FF => {
          throw this.loading = null, FF
        })), this.loading.then(FF))
      }
    }
    class AF {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(98), IF.e(186)]).then((() => IF(44450))))), this.characterScene = new sF((() => Promise.all([IF.e(92), IF.e(291), IF.e(290), IF.e(315), IF.e(123), IF.e(316), IF.e(96), IF.e(93), IF.e(97), IF.e(313), IF.e(94), IF.e(95), IF.e(323), IF.e(317), IF.e(322), IF.e(320), IF.e(312), IF.e(340), IF.e(176), IF.e(287), IF.e(303), IF.e(318), IF.e(321), IF.e(99), IF.e(242), IF.e(280), IF.e(122), IF.e(293), IF.e(224), IF.e(140), IF.e(269), IF.e(98), IF.e(304), IF.e(184)]).then((() => IF(44559)))))
      }
      openMob(FF) {
        return this.mobScene.run((cF => cF.openMobPreview(FF)))
      }
      openPet(FF) {
        return this.mobScene.run((cF => cF.openPetPreview(FF)))
      }
      openMobLineup(FF) {
        return this.mobScene.run((cF => cF.openMobLineupPreview(FF)))
      }
      openCharacter(FF, cF) {
        return this.characterScene.run((IF => IF.openCharacterPreview(FF, cF)))
      }
    }
    KF.j.setDefaultHost((() => new AF))
  },
  56582: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      FrontlineMvpLineup: () => GF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(36535),
      iF = IF(55926),
      bF = IF(55928),
      oF = IF(1490);

    function rF(FF) {
      return uF.i.openMobLineup(FF)
    }
    const GF = (0, KF.memo)((function(FF) {
      let {
        players: cF,
        className: IF
      } = FF;
      const sF = (0, KF.useRef)(null),
        uF = (0, KF.useMemo)((() => cF.map((FF => {
          let {
            cosmetics: cF,
            size: IF,
            heldGun: KF
          } = FF;
          return {
            cosmetics: cF,
            size: IF,
            pD: KF.name,
            animation: KF.aimed ? iF.b : iF.c
          }
        }))), [cF]),
        GF = function(FF) {
          const [cF, IF] = (0, KF.useState)([]);
          return (0, KF.useEffect)((() => {
            IF(FF.map((() => !1)));
            const cF = FF.map(((FF, cF) => {
              let {
                showAfterMs: KF
              } = FF;
              return window.setTimeout((() => {
                IF((FF => FF.map(((FF, IF) => FF || IF === cF))))
              }), KF)
            }));
            return () => {
              for (const FF of cF) window.clearTimeout(FF)
            }
          }), [FF]), cF
        }(cF),
        kF = (0, KF.useMemo)((() => ({
          figures: uF,
          shown: GF
        })), [uF, GF]);
      return (0, bF.d)(sF, rF, kF), (0, oF.jsx)("div", {
        className: AF()("MobPreview", IF),
        ref: sF
      })
    }))
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);