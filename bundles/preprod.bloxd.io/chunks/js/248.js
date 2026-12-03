export const id = 248;
export const ids = [248];
export const modules = {
  56435: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      MobPreview: () => AI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(56054),
      gI = sI(36667),
      MI = sI(56049),
      OI = sI(1575);

    function lI(II) {
      return gI.i.openMob(II)
    }
    const AI = (0, WI.memo)((function(II) {
      let {
        mobType: RI,
        variation: sI = null,
        animation: QI = MI.j,
        className: gI
      } = II;
      const AI = (0, WI.useRef)(null),
        cI = (0, WI.useMemo)((() => ({
          mobType: RI,
          variation: sI,
          animation: QI
        })), [RI, sI, QI]);
      return (0, eI.e)(AI, lI, cI), (0, OI.jsx)("div", {
        className: TI()("MobPreview", gI),
        ref: AI
      })
    }))
  },
  56054: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(73),
      QI = sI(4472);

    function TI(II, RI, sI) {
      const TI = (0, WI.useRef)(null),
        {
          width: eI,
          height: gI
        } = (0, QI.b)(II);
      (0, WI.useEffect)((() => {
        const sI = RI(II.current);
        return TI.current = sI, () => {
          sI.close(), TI.current = null
        }
      }), [II, RI]), (0, WI.useEffect)((() => {
        eI <= 0 || gI <= 0 || TI.current.resize(eI, gI)
      }), [eI, gI]), (0, WI.useEffect)((() => {
        TI.current.show(sI)
      }), [sI])
    }
  },
  56049: (II, RI, sI) => {
    sI.d(RI, {
      d: () => cI,
      h: () => AI,
      j: () => MI
    });
    var WI = sI(40299),
      QI = sI(41869);

    function TI(II, RI) {
      let [sI, WI, QI] = II;
      return [0, .5, 1].map((II => ({
        timeFraction: II,
        rotation: {
          BI: "catmull-rom-spline",
          point: [sI, WI, QI + (.5 === II ? RI : 0)]
        }
      })))
    }

    function eI(II, RI, sI) {
      return {
        FI: 3200,
        loop: !0,
        mI: {
          Root: {
            timeline: [0, .5, 1].map((II => ({
              timeFraction: II,
              position: {
                BI: "catmull-rom-spline",
                point: [0, .5 === II ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((II => ({
              timeFraction: II,
              rotation: {
                BI: "catmull-rom-spline",
                point: [0, .25 === II ? .12 : .75 === II ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: TI(II, sI)
          },
          ArmRightMesh: {
            timeline: TI(RI, -sI)
          }
        }
      }
    }
    const gI = eI([0, 0, 0], [0, 0, 0], .07),
      MI = (0, QI.c)((0, WI.d)(gI), "mobIdle"),
      OI = eI([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      lI = eI([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      AI = (0, QI.c)((0, WI.d)(OI), "gunReady"),
      cI = (0, QI.c)((0, WI.d)(lI), "gunAimed")
  },
  36669: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      h: () => QI,
      j: () => AI
    });
    var WI = sI(1976);

    function QI(II) {
      var RI;
      return {
        ...gI.store,
        yaw: gI.store.yaw + (null !== (RI = WI.d[II].previewYaw) && void 0 !== RI ? RI : 0)
      }
    }
    const TI = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      eI = {
        ...TI,
        radius: 33,
        target: [0, 3.9, 0]
      },
      gI = {
        player: TI,
        store: eI,
        showcase: {
          ...eI,
          target: [0, 1.9, 0]
        }
      };

    function MI(II, RI) {
      II instanceof Promise ? II.then(RI).catch((II => {
        console.error("Couldn't open the preview", II)
      })) : RI(II)
    }
    class OI {
      constructor(II) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(this.size.width, this.size.height), null !== this.view && II.show(this.view))
        }))
      }
      show(II) {
        var RI;
        this.view = II, null === (RI = this.opened) || void 0 === RI || RI.show(II)
      }
      resize(II, RI) {
        var sI;
        this.size = {
          width: II,
          height: RI
        }, null === (sI = this.opened) || void 0 === sI || sI.resize(II, RI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    class lI {
      constructor(II) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(II).then((II => II.ready)), MI(II, (II => {
          this.closed ? II.close() : (this.opened = II, null !== this.size && II.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var II, RI;
        return null !== (II = null === (RI = this.opened) || void 0 === RI ? void 0 : RI.isReady()) && void 0 !== II && II
      }
      setCosmetic(II, RI) {
        var sI;
        null === (sI = this.opened) || void 0 === sI || sI.setCosmetic(II, RI)
      }
      setNametag(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setNametag(II)
      }
      playEmote(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.playEmote(II)
      }
      setOrbit(II) {
        var RI;
        null === (RI = this.opened) || void 0 === RI || RI.setOrbit(II)
      }
      resetCamera() {
        var II;
        null === (II = this.opened) || void 0 === II || II.resetCamera()
      }
      async untilDrawn(II) {
        var RI;
        await this.ready, await (null === (RI = this.opened) || void 0 === RI ? void 0 : RI.untilDrawn(II))
      }
      resize() {
        for (var II, RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        this.size = sI, null === (II = this.opened) || void 0 === II || II.resize(...sI)
      }
      close() {
        var II;
        this.closed = !0, null === (II = this.opened) || void 0 === II || II.close(), this.opened = null
      }
    }
    const AI = new class {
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
        return new OI(this.current().openMob(II))
      }
      openPet(II) {
        return new OI(this.current().openPet(II))
      }
      openMobLineup(II) {
        return new OI(this.current().openMobLineup(II))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(II, RI) {
        return new lI(this.current().openCharacter(II, RI))
      }
    }
  },
  36667: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI.d,
      e: () => WI.h,
      i: () => WI.j
    });
    var WI = sI(36669);
    class QI {
      constructor(II) {
        this.load = II, this.loaded = null, this.loading = null
      }
      run(II) {
        return null !== this.loaded ? II(this.loaded) : (this.loading ??= this.load().then((II => (this.loaded = II, II)), (II => {
          throw this.loading = null, II
        })), this.loading.then(II))
      }
    }
    class TI {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(98), sI.e(186)]).then((() => sI(44679))))), this.characterScene = new QI((() => Promise.all([sI.e(92), sI.e(292), sI.e(291), sI.e(316), sI.e(123), sI.e(317), sI.e(96), sI.e(93), sI.e(97), sI.e(314), sI.e(94), sI.e(95), sI.e(324), sI.e(318), sI.e(323), sI.e(321), sI.e(313), sI.e(341), sI.e(176), sI.e(288), sI.e(304), sI.e(319), sI.e(322), sI.e(99), sI.e(242), sI.e(281), sI.e(122), sI.e(294), sI.e(224), sI.e(140), sI.e(269), sI.e(98), sI.e(305), sI.e(184)]).then((() => sI(44795)))))
      }
      openMob(II) {
        return this.mobScene.run((RI => RI.openMobPreview(II)))
      }
      openPet(II) {
        return this.mobScene.run((RI => RI.openPetPreview(II)))
      }
      openMobLineup(II) {
        return this.mobScene.run((RI => RI.openMobLineupPreview(II)))
      }
      openCharacter(II, RI) {
        return this.characterScene.run((sI => sI.openCharacterPreview(II, RI)))
      }
    }
    WI.j.setDefaultHost((() => new TI))
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);