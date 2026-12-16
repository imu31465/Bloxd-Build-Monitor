export const id = 295;
export const ids = [295];
export const modules = {
  42162: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI
    });
    var pI = iI(66),
      rI = iI(5779);

    function mI(II, JI, iI) {
      const mI = (0, pI.useRef)(null),
        {
          width: EI,
          height: gI
        } = (0, rI.c)(II);
      (0, pI.useEffect)((() => {
        const iI = JI(II.current);
        return mI.current = iI, () => {
          iI.close(), mI.current = null
        }
      }), [II, JI]), (0, pI.useEffect)((() => {
        EI <= 0 || gI <= 0 || mI.current.resize(EI, gI)
      }), [EI, gI]), (0, pI.useEffect)((() => {
        mI.current.show(iI)
      }), [iI])
    }
  },
  42143: (II, JI, iI) => {
    iI.d(JI, {
      e: () => kI,
      f: () => xI,
      j: () => wI
    });
    var pI = iI(42152),
      rI = iI(42145);

    function mI(II, JI) {
      let [iI, pI, rI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          ci: "catmull-rom-spline",
          point: [iI, pI, rI + (.5 === II ? JI : 0)]
        }
      })))
    }

    function EI(II, JI, iI) {
      return {
        Hi: 3200,
        loop: !0,
        Zi: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                ci: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                ci: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: mI(II, iI)
          },
          ArmRightMesh: {
            timeline: mI(JI, -iI)
          }
        }
      }
    }
    const gI = EI([0, 0, 0], [0, 0, 0], .07),
      wI = (0, rI.b)((0, pI.h)(gI), "mobIdle"),
      MI = EI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      uI = EI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      xI = (0, rI.b)((0, pI.h)(MI), "gunReady"),
      kI = (0, rI.b)((0, pI.h)(uI), "gunAimed")
  },
  42145: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      e: () => mI
    });
    const pI = new WeakMap;

    function rI(II, JI) {
      return pI.set(II, JI), II
    }

    function mI(II) {
      var JI;
      return null !== (JI = pI.get(II)) && void 0 !== JI ? JI : null
    }
  },
  39205: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      f: () => uI
    });
    var pI = iI(2129),
      rI = iI(4984),
      mI = iI(5007);

    function EI(II) {
      var JI;
      return {
        ...rI.e.store,
        yaw: rI.e.store.yaw + (null !== (JI = pI.d[II].previewYaw) && void 0 !== JI ? JI : 0)
      }
    }

    function gI(II, JI) {
      II instanceof Promise ? II.then(JI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : JI(II)
    }
    class wI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, gI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var JI;
        this.view = II, null === (JI = this.opened) || void 0 === JI || JI.show(II)
      }
      resize(II, JI) {
        var iI;
        this.size = {
          width: II,
          height: JI
        }, null === (iI = this.opened) || void 0 === iI || iI.resize(II, JI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class MI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), gI(II, (II => {
          if (this.closed) II.close();
          else {
            this.opened = II, null !== this.size && II.resize(...this.size);
            for (const [JI, iI] of this.cosmetics) II.setCosmetic(JI, iI);
            null !== this.armour && II.setArmour(this.armour), this.still && II.setStill(!0), this.parked && II.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, JI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, JI) {
        var iI;
        this.cosmetics.set(II, JI), null === (iI = this.opened) || void 0 === iI || iI.setCosmetic(II, JI)
      }
      setNametag(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setNametag(II)
      }
      playEmote(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.playEmote(II)
      }
      setArmour(II) {
        var JI;
        this.armour = II, null === (JI = this.opened) || void 0 === JI || JI.setArmour(II)
      }
      setParked(II) {
        var JI;
        this.parked = II, null === (JI = this.opened) || void 0 === JI || JI.setParked(II)
      }
      setStill(II) {
        var JI;
        this.still = II, null === (JI = this.opened) || void 0 === JI || JI.setStill(II)
      }
      setOrbit(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      setZoom(II) {
        var JI;
        null === (JI = this.opened) || void 0 === JI || JI.setZoom(II)
      }
      async untilDrawn(II) {
        var JI;
        await this.ready, await (null === (JI = this.opened) || void 0 === JI ? void 0 : JI.untilDrawn(II))
      }
      drawWaitState() {
        var II, JI, iI;
        return null === this.opened ? {
          opened: "false"
        } : null !== (II = null === (JI = (iI = this.opened).drawWaitState) || void 0 === JI ? void 0 : JI.call(iI)) && void 0 !== II ? II : {}
      }
      cantDraw() {
        var II, JI, iI;
        return null !== (II = null === (JI = this.opened) || void 0 === JI || null === (iI = JI.cantDraw) || void 0 === iI ? void 0 : iI.call(JI)) && void 0 !== II && II
      }
      resize() {
        for (var II, JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        this.size = iI, null === (II = this.opened) || void 0 === II || II.resize(...iI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const uI = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(II) {
        this.host = II
      }
      setDefaultHost(II) {
        this.makeDefault = II
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(II) {
        return new wI(this.current().openMob(II))
      }
      openPet(II) {
        return new wI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new wI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, JI) {
        return new MI(this.current().openCharacter(II, JI))
      }
    };
    (0, mI.e)((() => uI.client()))
  },
  39196: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI.c,
      c: () => EI,
      g: () => pI.f
    });
    var pI = iI(39205);
    class rI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class mI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(135), iI.e(325), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(317)]).then((() => iI(45225))))), this.characterScene = new rI((() => Promise.all([iI.e(137), iI.e(103), iI.e(104), iI.e(107), iI.e(106), iI.e(108), iI.e(105), iI.e(211), iI.e(365), iI.e(340), iI.e(339), iI.e(110), iI.e(253), iI.e(292), iI.e(135), iI.e(325), iI.e(130), iI.e(259), iI.e(167), iI.e(364), iI.e(220), iI.e(109), iI.e(363), iI.e(127), iI.e(219)]).then((() => iI(46239)))))
      }
      openMob(II) {
        return this.mobScene.run((JI => JI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((JI => JI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((JI => JI.openMobLineupPreview(II)))
      }
      openCharacter(II, JI) {
        return this.characterScene.run((iI => iI.openCharacterPreview(II, JI)))
      }
    }

    function EI(II) {
      return pI.f.openMobLineup(II)
    }
    pI.f.setDefaultHost((() => new mI))
  },
  69280: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      FrontlineMvpLineup: () => uI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(39196),
      gI = iI(42143),
      wI = iI(42162),
      MI = iI(1453);
    const uI = (0, pI.memo)((function(II) {
      let {
        players: JI,
        className: iI
      } = II;
      const rI = (0, pI.useRef)(null),
        uI = (0, pI.useMemo)((() => JI.map((II => {
          let {
            cosmetics: JI,
            size: iI,
            heldGun: pI
          } = II;
          return {
            cosmetics: JI,
            size: iI,
            fn: pI.name,
            animation: pI.aimed ? gI.e : gI.f
          }
        }))), [JI]),
        xI = function(II) {
          const [JI, iI] = (0, pI.useState)([]);
          return (0, pI.useEffect)((() => {
            iI(II.map((() => !1)));
            const JI = II.map(((II, JI) => {
              let {
                showAfterMs: pI
              } = II;
              return window.setTimeout((() => {
                iI((II => II.map(((II, iI) => II || iI === JI))))
              }), pI)
            }));
            return () => {
              for (const II of JI) window.clearTimeout(II)
            }
          }), [II]), JI
        }(JI),
        kI = (0, pI.useMemo)((() => ({
          figures: uI,
          shown: xI
        })), [uI, xI]);
      return (0, wI.d)(rI, EI.c, kI), (0, MI.jsx)("div", {
        className: mI()("MobPreview", iI),
        ref: rI
      })
    }))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);