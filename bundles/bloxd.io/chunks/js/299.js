export const id = 299;
export const ids = [299];
export const modules = {
  41771: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(63),
      SO = MO(5591);

    function HO(OO, DO, MO) {
      const HO = (0, TO.useRef)(null),
        {
          width: IO,
          height: uO
        } = (0, SO.b)(OO);
      (0, TO.useEffect)((() => {
        const MO = DO(OO.current);
        return HO.current = MO, () => {
          MO.close(), HO.current = null
        }
      }), [OO, DO]), (0, TO.useEffect)((() => {
        IO <= 0 || uO <= 0 || HO.current.resize(IO, uO)
      }), [IO, uO]), (0, TO.useEffect)((() => {
        HO.current.show(MO)
      }), [MO])
    }
  },
  41745: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      e: () => LO,
      g: () => kO
    });
    var TO = MO(41754),
      SO = MO(41749);

    function HO(OO, DO) {
      let [MO, TO, SO] = OO;
      return [0, .5, 1].map((OO => ({
        timeFraction: OO,
        rotation: {
          zT: "catmull-rom-spline",
          point: [MO, TO, SO + (.5 === OO ? DO : 0)]
        }
      })))
    }

    function IO(OO, DO, MO) {
      return {
        uT: 3200,
        loop: !0,
        aT: {
          Root: {
            timeline: [0, .5, 1].map((OO => ({
              timeFraction: OO,
              position: {
                zT: "catmull-rom-spline",
                point: [0, .5 === OO ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((OO => ({
              timeFraction: OO,
              rotation: {
                zT: "catmull-rom-spline",
                point: [0, .25 === OO ? .12 : .75 === OO ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: HO(OO, MO)
          },
          ArmRightMesh: {
            timeline: HO(DO, -MO)
          }
        }
      }
    }
    const uO = IO([0, 0, 0], [0, 0, 0], .07),
      kO = (0, SO.b)((0, TO.g)(uO), "mobIdle"),
      aO = IO([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      QO = IO([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      LO = (0, SO.b)((0, TO.g)(aO), "gunReady"),
      gO = (0, SO.b)((0, TO.g)(QO), "gunAimed")
  },
  41749: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      e: () => HO
    });
    const TO = new WeakMap;

    function SO(OO, DO) {
      return TO.set(OO, DO), OO
    }

    function HO(OO) {
      var DO;
      return null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : null
    }
  },
  39049: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      e: () => QO
    });
    var TO = MO(2048),
      SO = MO(4811),
      HO = MO(4823);

    function IO(OO) {
      var DO;
      return {
        ...SO.e.store,
        yaw: SO.e.store.yaw + (null !== (DO = TO.e[OO].previewYaw) && void 0 !== DO ? DO : 0)
      }
    }

    function uO(OO, DO) {
      OO instanceof Promise ? OO.then(DO).catch((OO => {
        console.error("Couldn't open the preview", OO)
      })) : DO(OO)
    }
    class kO {
      constructor(OO) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, uO(OO, (OO => {
          this.closed ? OO.close() : (this.opened = OO, null !== this.size && OO.resize(this.size.width, this.size.height), null !== this.view && OO.show(this.view))
        }))
      }
      show(OO) {
        var DO;
        this.view = OO, null === (DO = this.opened) || void 0 === DO || DO.show(OO)
      }
      resize(OO, DO) {
        var MO;
        this.size = {
          width: OO,
          height: DO
        }, null === (MO = this.opened) || void 0 === MO || MO.resize(OO, DO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    class aO {
      constructor(OO) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(OO).then((OO => OO.ready)), uO(OO, (OO => {
          if (this.closed) OO.close();
          else {
            this.opened = OO, null !== this.size && OO.resize(...this.size);
            for (const [DO, MO] of this.cosmetics) OO.setCosmetic(DO, MO);
            null !== this.armour && OO.setArmour(this.armour), this.still && OO.setStill(!0), this.parked && OO.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var OO, DO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO ? void 0 : DO.isReady()) && void 0 !== OO && OO
      }
      setCosmetic(OO, DO) {
        var MO;
        this.cosmetics.set(OO, DO), null === (MO = this.opened) || void 0 === MO || MO.setCosmetic(OO, DO)
      }
      setNametag(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setNametag(OO)
      }
      playEmote(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.playEmote(OO)
      }
      setArmour(OO) {
        var DO;
        this.armour = OO, null === (DO = this.opened) || void 0 === DO || DO.setArmour(OO)
      }
      setParked(OO) {
        var DO;
        this.parked = OO, null === (DO = this.opened) || void 0 === DO || DO.setParked(OO)
      }
      setStill(OO) {
        var DO;
        this.still = OO, null === (DO = this.opened) || void 0 === DO || DO.setStill(OO)
      }
      setOrbit(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setOrbit(OO)
      }
      resetCamera() {
        var OO;
        null === (OO = this.opened) || void 0 === OO || OO.resetCamera()
      }
      setZoom(OO) {
        var DO;
        null === (DO = this.opened) || void 0 === DO || DO.setZoom(OO)
      }
      async untilDrawn(OO) {
        var DO;
        await this.ready, await (null === (DO = this.opened) || void 0 === DO ? void 0 : DO.untilDrawn(OO))
      }
      drawWaitState() {
        var OO, DO, MO;
        return null === this.opened ? {
          opened: "false"
        } : null !== (OO = null === (DO = (MO = this.opened).drawWaitState) || void 0 === DO ? void 0 : DO.call(MO)) && void 0 !== OO ? OO : {}
      }
      cantDraw() {
        var OO, DO, MO;
        return null !== (OO = null === (DO = this.opened) || void 0 === DO || null === (MO = DO.cantDraw) || void 0 === MO ? void 0 : MO.call(DO)) && void 0 !== OO && OO
      }
      resize() {
        for (var OO, DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        this.size = MO, null === (OO = this.opened) || void 0 === OO || OO.resize(...MO)
      }
      close() {
        var OO;
        this.closed = !0, null === (OO = this.opened) || void 0 === OO || OO.close(), this.opened = null
      }
    }
    const QO = new class {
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
        return new kO(this.current().openMob(OO))
      }
      openPet(OO) {
        return new kO(this.current().openPet(OO))
      }
      openMobLineup(OO) {
        return new kO(this.current().openMobLineup(OO))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(OO, DO) {
        return new aO(this.current().openCharacter(OO, DO))
      }
    };
    (0, HO.e)((() => QO.client()))
  },
  39046: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO.b,
      h: () => IO,
      i: () => TO.e
    });
    var TO = MO(39049);
    class SO {
      constructor(OO) {
        this.load = OO, this.loaded = null, this.loading = null
      }
      run(OO) {
        return null !== this.loaded ? OO(this.loaded) : (this.loading ??= this.load().then((OO => (this.loaded = OO, OO)), (OO => {
          throw this.loading = null, OO
        })), this.loading.then(OO))
      }
    }
    class HO {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(137), MO.e(328), MO.e(227), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(177)]).then((() => MO(44725))))), this.characterScene = new SO((() => Promise.all([MO.e(104), MO.e(139), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(219), MO.e(364), MO.e(341), MO.e(340), MO.e(110), MO.e(262), MO.e(296), MO.e(137), MO.e(328), MO.e(227), MO.e(132), MO.e(178), MO.e(169), MO.e(363), MO.e(361), MO.e(109), MO.e(362), MO.e(127), MO.e(226)]).then((() => MO(45725)))))
      }
      openMob(OO) {
        return this.mobScene.run((DO => DO.openMobPreview(OO)))
      }
      openPet(OO) {
        return this.mobScene.run((DO => DO.openPetPreview(OO)))
      }
      openMobLineup(OO) {
        return this.mobScene.run((DO => DO.openMobLineupPreview(OO)))
      }
      openCharacter(OO, DO) {
        return this.characterScene.run((MO => MO.openCharacterPreview(OO, DO)))
      }
    }

    function IO(OO) {
      return TO.e.openMobLineup(OO)
    }
    TO.e.setDefaultHost((() => new HO))
  },
  68964: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      FrontlineMvpLineup: () => QO
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(39046),
      uO = MO(41745),
      kO = MO(41771),
      aO = MO(1386);
    const QO = (0, TO.memo)((function(OO) {
      let {
        players: DO,
        className: MO
      } = OO;
      const SO = (0, TO.useRef)(null),
        QO = (0, TO.useMemo)((() => DO.map((OO => {
          let {
            cosmetics: DO,
            size: MO,
            heldGun: TO
          } = OO;
          return {
            cosmetics: DO,
            size: MO,
            lK: TO.name,
            animation: TO.aimed ? uO.c : uO.e
          }
        }))), [DO]),
        LO = function(OO) {
          const [DO, MO] = (0, TO.useState)([]);
          return (0, TO.useEffect)((() => {
            MO(OO.map((() => !1)));
            const DO = OO.map(((OO, DO) => {
              let {
                showAfterMs: TO
              } = OO;
              return window.setTimeout((() => {
                MO((OO => OO.map(((OO, MO) => OO || MO === DO))))
              }), TO)
            }));
            return () => {
              for (const OO of DO) window.clearTimeout(OO)
            }
          }), [OO]), DO
        }(DO),
        gO = (0, TO.useMemo)((() => ({
          figures: QO,
          shown: LO
        })), [QO, LO]);
      return (0, kO.b)(SO, IO.h, gO), (0, aO.jsx)("div", {
        className: HO()("MobPreview", MO),
        ref: SO
      })
    }))
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);