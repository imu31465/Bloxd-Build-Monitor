export const id = 275;
export const ids = [275];
export const modules = {
  41097: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO
    });
    var kO = EO(58),
      LO = EO(5309);

    function zO(OO, yO, EO) {
      const zO = (0, kO.useRef)(null),
        {
          width: nO,
          height: dO
        } = (0, LO.b)(OO);
      (0, kO.useEffect)((() => {
        const EO = yO(OO.current);
        return zO.current = EO, () => {
          EO.close(), zO.current = null
        }
      }), [OO, yO]), (0, kO.useEffect)((() => {
        nO <= 0 || dO <= 0 || zO.current.resize(nO, dO)
      }), [nO, dO]), (0, kO.useEffect)((() => {
        zO.current.show(EO)
      }), [EO])
    }
  },
  41068: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => VO,
      d: () => hO,
      h: () => BO
    });
    var kO = EO(41084),
      LO = EO(41077);

    function zO(OO, yO) {
      let [EO, kO, LO] = OO;
      return [0, .5, 1].map((OO => ({
        timeFraction: OO,
        rotation: {
          Wz: "catmull-rom-spline",
          point: [EO, kO, LO + (.5 === OO ? yO : 0)]
        }
      })))
    }

    function nO(OO, yO, EO) {
      return {
        Xz: 3200,
        loop: !0,
        Cz: {
          Root: {
            timeline: [0, .5, 1].map((OO => ({
              timeFraction: OO,
              position: {
                Wz: "catmull-rom-spline",
                point: [0, .5 === OO ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((OO => ({
              timeFraction: OO,
              rotation: {
                Wz: "catmull-rom-spline",
                point: [0, .25 === OO ? .12 : .75 === OO ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: zO(OO, EO)
          },
          ArmRightMesh: {
            timeline: zO(yO, -EO)
          }
        }
      }
    }
    const dO = nO([0, 0, 0], [0, 0, 0], .07),
      BO = (0, LO.e)((0, kO.c)(dO), "mobIdle"),
      HO = nO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      QO = nO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hO = (0, LO.e)((0, kO.c)(HO), "gunReady"),
      VO = (0, LO.e)((0, kO.c)(QO), "gunAimed")
  },
  38235: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    const kO = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      LO = {
        ...kO,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zO = {
        player: kO,
        store: LO,
        showcase: {
          ...LO,
          target: [0, 1.9, 0]
        }
      }
  },
  41077: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO,
      f: () => zO
    });
    const kO = new WeakMap;

    function LO(OO, yO) {
      return kO.set(OO, yO), OO
    }

    function zO(OO) {
      var yO;
      return null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
    }
  },
  38230: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      g: () => HO
    });
    var kO = EO(1877),
      LO = EO(38235);

    function zO(OO) {
      var yO;
      return {
        ...LO.d.store,
        yaw: LO.d.store.yaw + (null !== (yO = kO.b[OO].previewYaw) && void 0 !== yO ? yO : 0)
      }
    }

    function nO(OO, yO) {
      OO instanceof Promise ? OO.then(yO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : yO(OO)
    }
    class dO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, nO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var yO;
        this.view = OO, null === (yO = this.opened) || void 0 === yO || yO.show(OO)
      }
      resize(OO, yO) {
        var EO;
        this.size = {
          width: OO,
          height: yO
        }, null === (EO = this.opened) || void 0 === EO || EO.resize(OO, yO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class BO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), nO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [yO, EO] of this.cosmetics) OO.setCosmetic(yO, EO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, yO;
        return null !== (OO = null === (yO = this.opened) || void 0 === yO ? void 0 : yO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, yO) {
        var EO;
        this.cosmetics.set(OO, yO), null === (EO = this.opened) || void 0 === EO || EO.setCosmetic(OO, yO)
      }
      setNametag(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setNametag(OO)
      }
      playEmote(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.playEmote(OO)
      }
      setArmour(OO) {
        var yO;
        this.armour = OO, null === (yO = this.opened) || void 0 === yO || yO.setArmour(OO)
      }
      setParked(OO) {
        var yO;
        this.parked = OO, null === (yO = this.opened) || void 0 === yO || yO.setParked(OO)
      }
      setStill(OO) {
        var yO;
        this.still = OO, null === (yO = this.opened) || void 0 === yO || yO.setStill(OO)
      }
      setOrbit(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var yO;
        null === (yO = this.opened) || void 0 === yO || yO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var yO;
        await this.ready, await (null === (yO = this.opened) || void 0 === yO ? void 0 : yO.untilDrawn(OO))
      }
      resize() {
        for (var OO, yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        this.size = EO, null === (OO = this.opened) || void 0 === OO || OO.resize(...EO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const HO = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(OO) {
        this.host = OO
      }
      setDefaultHost(OO) {
        this.makeDefault = OO
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(OO) {
        return new dO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new dO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new dO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, yO) {
        return new BO(this.current().openCharacter(OO, yO))
      }
    }
  },
  38226: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO.d,
      f: () => nO,
      h: () => kO.g
    });
    var kO = EO(38230);
    class LO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class zO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(130), EO.e(308), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(298)]).then((() => EO(43487))))), this.characterScene = new LO((() => Promise.all([EO.e(132), EO.e(97), EO.e(98), EO.e(101), EO.e(100), EO.e(102), EO.e(99), EO.e(199), EO.e(344), EO.e(320), EO.e(319), EO.e(104), EO.e(241), EO.e(273), EO.e(130), EO.e(308), EO.e(125), EO.e(247), EO.e(155), EO.e(208), EO.e(103), EO.e(343), EO.e(121), EO.e(206)]).then((() => EO(44444)))))
      }
      openMob(OO) {
        return this.mobScene.run((yO => yO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((yO => yO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((yO => yO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, yO) {
        return this.characterScene.run((EO => EO.openCharacterPreview(OO, yO)))
      }
    }

    function nO(OO) {
      return kO.g.openMobLineup(OO)
    }
    kO.g.setDefaultHost((() => new zO))
  },
  67691: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      FrontlineMvpLineup: () => QO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(38226),
      dO = EO(41068),
      BO = EO(41097),
      HO = EO(1265);
    const QO = (0, kO.memo)((function(OO) {
      let {
        players: yO,
        className: EO
      } = OO;
      const LO = (0, kO.useRef)(null),
        QO = (0, kO.useMemo)((() => yO.map((OO => {
          let {
            cosmetics: yO,
            size: EO,
            heldGun: kO
          } = OO;
          return {
            cosmetics: yO,
            size: EO,
            JG: kO.name,
            animation: kO.aimed ? dO.c : dO.d
          }
        }))), [yO]),
        hO = function(OO) {
          const [yO, EO] = (0, kO.useState)([]);
          return (0, kO.useEffect)((() => {
            EO(OO.map((() => !1)));
            const yO = OO.map(((OO, yO) => {
              let {
                showAfterMs: kO
              } = OO;
              return window.setTimeout((() => {
                EO((OO => OO.map(((OO, EO) => OO || EO === yO))))
              }), kO)
            }));
            return () => {
              for (const OO of yO) window.clearTimeout(OO)
            }
          }), [OO]), yO
        }(yO),
        VO = (0, kO.useMemo)((() => ({
          figures: QO,
          shown: hO
        })), [QO, hO]);
      return (0, BO.b)(LO, nO.f, VO), (0, HO.jsx)("div", {
        className: zO()("MobPreview", EO),
        ref: LO
      })
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);