export const id = 299;
export const ids = [299];
export const modules = {
  42168: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU
    });
    var nU = eU(70),
      FU = eU(5792);

    function OU(UU, jU, eU) {
      const OU = (0, nU.useRef)(null),
        {
          width: pU,
          height: KU
        } = (0, FU.e)(UU);
      (0, nU.useEffect)((() => {
        const eU = jU(UU.current);
        return OU.current = eU, () => {
          eU.close(), OU.current = null
        }
      }), [UU, jU]), (0, nU.useEffect)((() => {
        pU <= 0 || KU <= 0 || OU.current.resize(pU, KU)
      }), [pU, KU]), (0, nU.useEffect)((() => {
        OU.current.show(eU)
      }), [eU])
    }
  },
  42137: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      e: () => uU,
      g: () => TU
    });
    var nU = eU(42146),
      FU = eU(42143);

    function OU(UU, jU) {
      let [eU, nU, FU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          tn: "catmull-rom-spline",
          point: [eU, nU, FU + (.5 === UU ? jU : 0)]
        }
      })))
    }

    function pU(UU, jU, eU) {
      return {
        un: 3200,
        loop: !0,
        Wn: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                tn: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                tn: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: OU(UU, eU)
          },
          ArmRightMesh: {
            timeline: OU(jU, -eU)
          }
        }
      }
    }
    const KU = pU([0, 0, 0], [0, 0, 0], .07),
      TU = (0, FU.c)((0, nU.f)(KU), "mobIdle"),
      wU = pU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      qU = pU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      uU = (0, FU.c)((0, nU.f)(wU), "gunReady"),
      AU = (0, FU.c)((0, nU.f)(qU), "gunAimed")
  },
  42143: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU
    });
    const nU = new WeakMap;

    function FU(UU, jU) {
      return nU.set(UU, jU), UU
    }

    function OU(UU) {
      var jU;
      return null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : null
    }
  },
  39477: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      i: () => qU
    });
    var nU = eU(2098),
      FU = eU(4964),
      OU = eU(4985);

    function pU(UU) {
      var jU;
      return {
        ...FU.b.store,
        yaw: FU.b.store.yaw + (null !== (jU = nU.e[UU].previewYaw) && void 0 !== jU ? jU : 0)
      }
    }

    function KU(UU, jU) {
      UU instanceof Promise ? UU.then(jU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : jU(UU)
    }
    class TU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, KU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var jU;
        this.view = UU, null === (jU = this.opened) || void 0 === jU || jU.show(UU)
      }
      resize(UU, jU) {
        var eU;
        this.size = {
          width: UU,
          height: jU
        }, null === (eU = this.opened) || void 0 === eU || eU.resize(UU, jU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class wU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), KU(UU, (UU => {
          if (this.closed) UU.close();
          else {
            this.opened = UU, null !== this.size && UU.resize(...this.size);
            for (const [jU, eU] of this.cosmetics) UU.setCosmetic(jU, eU);
            null !== this.armour && UU.setArmour(this.armour), this.still && UU.setStill(!0), this.parked && UU.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, jU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU ? void 0 : jU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, jU) {
        var eU;
        this.cosmetics.set(UU, jU), null === (eU = this.opened) || void 0 === eU || eU.setCosmetic(UU, jU)
      }
      setNametag(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setNametag(UU)
      }
      playEmote(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.playEmote(UU)
      }
      setArmour(UU) {
        var jU;
        this.armour = UU, null === (jU = this.opened) || void 0 === jU || jU.setArmour(UU)
      }
      setParked(UU) {
        var jU;
        this.parked = UU, null === (jU = this.opened) || void 0 === jU || jU.setParked(UU)
      }
      setStill(UU) {
        var jU;
        this.still = UU, null === (jU = this.opened) || void 0 === jU || jU.setStill(UU)
      }
      setOrbit(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      setZoom(UU) {
        var jU;
        null === (jU = this.opened) || void 0 === jU || jU.setZoom(UU)
      }
      async untilDrawn(UU) {
        var jU;
        await this.ready, await (null === (jU = this.opened) || void 0 === jU ? void 0 : jU.untilDrawn(UU))
      }
      drawWaitState() {
        var UU, jU, eU;
        return null === this.opened ? {
          opened: "false"
        } : null !== (UU = null === (jU = (eU = this.opened).drawWaitState) || void 0 === jU ? void 0 : jU.call(eU)) && void 0 !== UU ? UU : {}
      }
      cantDraw() {
        var UU, jU, eU;
        return null !== (UU = null === (jU = this.opened) || void 0 === jU || null === (eU = jU.cantDraw) || void 0 === eU ? void 0 : eU.call(jU)) && void 0 !== UU && UU
      }
      resize() {
        for (var UU, jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        this.size = eU, null === (UU = this.opened) || void 0 === UU || UU.resize(...eU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const qU = new class {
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
        return new TU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new TU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new TU(this.current().openMobLineup(UU))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, jU) {
        return new wU(this.current().openCharacter(UU, jU))
      }
    };
    (0, OU.e)((() => qU.client()))
  },
  39472: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU.e,
      d: () => pU,
      g: () => nU.i
    });
    var nU = eU(39477);
    class FU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class OU {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(137), eU.e(328), eU.e(227), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(177)]).then((() => eU(45066))))), this.characterScene = new FU((() => Promise.all([eU.e(104), eU.e(139), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(219), eU.e(364), eU.e(341), eU.e(340), eU.e(110), eU.e(262), eU.e(296), eU.e(137), eU.e(328), eU.e(227), eU.e(132), eU.e(178), eU.e(169), eU.e(363), eU.e(361), eU.e(109), eU.e(362), eU.e(127), eU.e(226)]).then((() => eU(46021)))))
      }
      openMob(UU) {
        return this.mobScene.run((jU => jU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((jU => jU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((jU => jU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, jU) {
        return this.characterScene.run((eU => eU.openCharacterPreview(UU, jU)))
      }
    }

    function pU(UU) {
      return nU.i.openMobLineup(UU)
    }
    nU.i.setDefaultHost((() => new OU))
  },
  69087: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      FrontlineMvpLineup: () => qU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(39472),
      KU = eU(42137),
      TU = eU(42168),
      wU = eU(1435);
    const qU = (0, nU.memo)((function(UU) {
      let {
        players: jU,
        className: eU
      } = UU;
      const FU = (0, nU.useRef)(null),
        qU = (0, nU.useMemo)((() => jU.map((UU => {
          let {
            cosmetics: jU,
            size: eU,
            heldGun: nU
          } = UU;
          return {
            cosmetics: jU,
            size: eU,
            yN: nU.name,
            animation: nU.aimed ? KU.d : KU.e
          }
        }))), [jU]),
        uU = function(UU) {
          const [jU, eU] = (0, nU.useState)([]);
          return (0, nU.useEffect)((() => {
            eU(UU.map((() => !1)));
            const jU = UU.map(((UU, jU) => {
              let {
                showAfterMs: nU
              } = UU;
              return window.setTimeout((() => {
                eU((UU => UU.map(((UU, eU) => UU || eU === jU))))
              }), nU)
            }));
            return () => {
              for (const UU of jU) window.clearTimeout(UU)
            }
          }), [UU]), jU
        }(jU),
        AU = (0, nU.useMemo)((() => ({
          figures: qU,
          shown: uU
        })), [qU, uU]);
      return (0, TU.e)(FU, pU.d, AU), (0, wU.jsx)("div", {
        className: OU()("MobPreview", eU),
        ref: FU
      })
    }))
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);