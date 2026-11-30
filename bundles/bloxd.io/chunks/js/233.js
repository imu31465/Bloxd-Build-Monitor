export const id = 233;
export const ids = [233];
export const modules = {
  54385: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      MobPreview: () => cC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(54183),
      KC = lC(35897),
      LC = lC(54180),
      vC = lC(1431);

    function bC(CC) {
      return KC.i.openMob(CC)
    }
    const cC = (0, oC.memo)((function(CC) {
      let {
        mobType: DC,
        variation: lC = null,
        animation: aC = LC.j,
        className: KC
      } = CC;
      const cC = (0, oC.useRef)(null),
        hC = (0, oC.useMemo)((() => ({
          mobType: DC,
          variation: lC,
          animation: aC
        })), [DC, lC, aC]);
      return (0, AC.c)(cC, bC, hC), (0, vC.jsx)("div", {
        className: PC()("MobPreview", KC),
        ref: cC
      })
    }))
  },
  54183: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(81),
      aC = lC(4038);

    function PC(CC, DC, lC) {
      const PC = (0, oC.useRef)(null),
        {
          width: AC,
          height: KC
        } = (0, aC.e)(CC);
      (0, oC.useEffect)((() => {
        const lC = DC(CC.current);
        return PC.current = lC, () => {
          lC.close(), PC.current = null
        }
      }), [CC, DC]), (0, oC.useEffect)((() => {
        AC <= 0 || KC <= 0 || PC.current.resize(AC, KC)
      }), [AC, KC]), (0, oC.useEffect)((() => {
        PC.current.show(lC)
      }), [lC])
    }
  },
  54180: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => hC,
      g: () => cC,
      j: () => LC
    });
    var oC = lC(39204),
      aC = lC(40763);

    function PC(CC, DC) {
      let [lC, oC, aC] = CC;
      return [0, .5, 1].map((CC => ({
        timeFraction: CC,
        rotation: {
          uP: "catmull-rom-spline",
          point: [lC, oC, aC + (.5 === CC ? DC : 0)]
        }
      })))
    }

    function AC(CC, DC, lC) {
      return {
        RP: 3200,
        loop: !0,
        xP: {
          Root: {
            timeline: [0, .5, 1].map((CC => ({
              timeFraction: CC,
              position: {
                uP: "catmull-rom-spline",
                point: [0, .5 === CC ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((CC => ({
              timeFraction: CC,
              rotation: {
                uP: "catmull-rom-spline",
                point: [0, .25 === CC ? .12 : .75 === CC ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: PC(CC, lC)
          },
          ArmRightMesh: {
            timeline: PC(DC, -lC)
          }
        }
      }
    }
    const KC = AC([0, 0, 0], [0, 0, 0], .07),
      LC = (0, aC.b)((0, oC.g)(KC), "mobIdle"),
      vC = AC([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      bC = AC([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      cC = (0, aC.b)((0, oC.g)(vC), "gunReady"),
      hC = (0, aC.b)((0, oC.g)(bC), "gunAimed")
  },
  35903: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      d: () => aC,
      h: () => cC
    });
    var oC = lC(1811);

    function aC(CC) {
      var DC;
      return {
        ...KC.store,
        yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
      }
    }
    const PC = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      AC = {
        ...PC,
        radius: 33,
        target: [0, 3.9, 0]
      },
      KC = {
        player: PC,
        store: AC,
        showcase: {
          ...AC,
          target: [0, 1.9, 0]
        }
      };

    function LC(CC, DC) {
      CC instanceof Promise ? CC.then(DC).catch((CC => {
        console.error("Couldn't open the preview", CC)
      })) : DC(CC)
    }
    class vC {
      constructor(CC) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
        }))
      }
      show(CC) {
        var DC;
        this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
      }
      resize(CC, DC) {
        var lC;
        this.size = {
          width: CC,
          height: DC
        }, null === (lC = this.opened) || void 0 === lC || lC.resize(CC, DC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    class bC {
      constructor(CC) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), LC(CC, (CC => {
          this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var CC, DC;
        return null !== (CC = null === (DC = this.opened) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
      }
      setCosmetic(CC, DC) {
        var lC;
        null === (lC = this.opened) || void 0 === lC || lC.setCosmetic(CC, DC)
      }
      setNametag(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setNametag(CC)
      }
      playEmote(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.playEmote(CC)
      }
      setOrbit(CC) {
        var DC;
        null === (DC = this.opened) || void 0 === DC || DC.setOrbit(CC)
      }
      resetCamera() {
        var CC;
        null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
      }
      async untilDrawn(CC) {
        var DC;
        await this.ready, await (null === (DC = this.opened) || void 0 === DC ? void 0 : DC.untilDrawn(CC))
      }
      resize() {
        for (var CC, DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        this.size = lC, null === (CC = this.opened) || void 0 === CC || CC.resize(...lC)
      }
      close() {
        var CC;
        this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
      }
    }
    const cC = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(CC) {
        this.host = CC
      }
      setDefaultHost(CC) {
        this.makeDefault = CC
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(CC) {
        return new vC(this.current().openMob(CC))
      }
      openPet(CC) {
        return new vC(this.current().openPet(CC))
      }
      openMobLineup(CC) {
        return new vC(this.current().openMobLineup(CC))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(CC, DC) {
        return new bC(this.current().openCharacter(CC, DC))
      }
    }
  },
  35897: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC.c,
      g: () => oC.d,
      i: () => oC.h
    });
    var oC = lC(35903);
    class aC {
      constructor(CC) {
        this.load = CC, this.loaded = null, this.loading = null
      }
      run(CC) {
        return null !== this.loaded ? CC(this.loaded) : (this.loading ??= this.load().then((CC => (this.loaded = CC, CC)), (CC => {
          throw this.loading = null, CC
        })), this.loading.then(CC))
      }
    }
    class PC {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(181)]).then((() => lC(43420))))), this.characterScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(173), lC.e(268), lC.e(285), lC.e(299), lC.e(302), lC.e(92), lC.e(227), lC.e(261), lC.e(113), lC.e(274), lC.e(213), lC.e(265), lC.e(137), lC.e(91), lC.e(286), lC.e(180)]).then((() => lC(43520)))))
      }
      openMob(CC) {
        return this.mobScene.run((DC => DC.openMobPreview(CC)))
      }
      openPet(CC) {
        return this.mobScene.run((DC => DC.openPetPreview(CC)))
      }
      openMobLineup(CC) {
        return this.mobScene.run((DC => DC.openMobLineupPreview(CC)))
      }
      openCharacter(CC, DC) {
        return this.characterScene.run((lC => lC.openCharacterPreview(CC, DC)))
      }
    }
    oC.h.setDefaultHost((() => new PC))
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);