export const id = 290;
export const ids = [290];
export const modules = {
  41807: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(66),
      sD = FD(5516);

    function UD(DD, JD, FD) {
      const UD = (0, kD.useRef)(null),
        {
          width: xD,
          height: dD
        } = (0, sD.e)(DD);
      (0, kD.useEffect)((() => {
        const FD = JD(DD.current);
        return UD.current = FD, () => {
          FD.close(), UD.current = null
        }
      }), [DD, JD]), (0, kD.useEffect)((() => {
        xD <= 0 || dD <= 0 || UD.current.resize(xD, dD)
      }), [xD, dD]), (0, kD.useEffect)((() => {
        UD.current.show(FD)
      }), [FD])
    }
  },
  41772: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => tD,
      h: () => jD,
      k: () => uD
    });
    var kD = FD(41788),
      sD = FD(41780);

    function UD(DD, JD) {
      let [FD, kD, sD] = DD;
      return [0, .5, 1].map((DD => ({
        timeFraction: DD,
        rotation: {
          oJ: "catmull-rom-spline",
          point: [FD, kD, sD + (.5 === DD ? JD : 0)]
        }
      })))
    }

    function xD(DD, JD, FD) {
      return {
        MJ: 3200,
        loop: !0,
        aJ: {
          Root: {
            timeline: [0, .5, 1].map((DD => ({
              timeFraction: DD,
              position: {
                oJ: "catmull-rom-spline",
                point: [0, .5 === DD ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((DD => ({
              timeFraction: DD,
              rotation: {
                oJ: "catmull-rom-spline",
                point: [0, .25 === DD ? .12 : .75 === DD ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: UD(DD, FD)
          },
          ArmRightMesh: {
            timeline: UD(JD, -FD)
          }
        }
      }
    }
    const dD = xD([0, 0, 0], [0, 0, 0], .07),
      uD = (0, sD.c)((0, kD.h)(dD), "mobIdle"),
      pD = xD([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      zD = xD([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      jD = (0, sD.c)((0, kD.h)(pD), "gunReady"),
      tD = (0, sD.c)((0, kD.h)(zD), "gunAimed")
  },
  41780: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD
    });
    const kD = new WeakMap;

    function sD(DD, JD) {
      return kD.set(DD, JD), DD
    }

    function UD(DD) {
      var JD;
      return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
    }
  },
  38869: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      i: () => pD
    });
    var kD = FD(1984),
      sD = FD(4706);

    function UD(DD) {
      var JD;
      return {
        ...sD.c.store,
        yaw: sD.c.store.yaw + (null !== (JD = kD.d[DD].previewYaw) && void 0 !== JD ? JD : 0)
      }
    }

    function xD(DD, JD) {
      DD instanceof Promise ? DD.then(JD).catch((DD => {
        console.error("Couldn't open the preview", DD)
      })) : JD(DD)
    }
    class dD {
      constructor(DD) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xD(DD, (DD => {
          this.closed ? DD.close() : (this.opened = DD, null !== this.size && DD.resize(this.size.width, this.size.height), null !== this.view && DD.show(this.view))
        }))
      }
      show(DD) {
        var JD;
        this.view = DD, null === (JD = this.opened) || void 0 === JD || JD.show(DD)
      }
      resize(DD, JD) {
        var FD;
        this.size = {
          width: DD,
          height: JD
        }, null === (FD = this.opened) || void 0 === FD || FD.resize(DD, JD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    class uD {
      constructor(DD) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(DD).then((DD => DD.ready)), xD(DD, (DD => {
          if (this.closed) DD.close();
          else {
            this.opened = DD, null !== this.size && DD.resize(...this.size);
            for (const [JD, FD] of this.cosmetics) DD.setCosmetic(JD, FD);
            null !== this.armour && DD.setArmour(this.armour), this.still && DD.setStill(!0), this.parked && DD.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var DD, JD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD ? void 0 : JD.isReady()) && void 0 !== DD && DD
      }
      setCosmetic(DD, JD) {
        var FD;
        this.cosmetics.set(DD, JD), null === (FD = this.opened) || void 0 === FD || FD.setCosmetic(DD, JD)
      }
      setNametag(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setNametag(DD)
      }
      playEmote(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.playEmote(DD)
      }
      setArmour(DD) {
        var JD;
        this.armour = DD, null === (JD = this.opened) || void 0 === JD || JD.setArmour(DD)
      }
      setParked(DD) {
        var JD;
        this.parked = DD, null === (JD = this.opened) || void 0 === JD || JD.setParked(DD)
      }
      setStill(DD) {
        var JD;
        this.still = DD, null === (JD = this.opened) || void 0 === JD || JD.setStill(DD)
      }
      setOrbit(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setOrbit(DD)
      }
      resetCamera() {
        var DD;
        null === (DD = this.opened) || void 0 === DD || DD.resetCamera()
      }
      setZoom(DD) {
        var JD;
        null === (JD = this.opened) || void 0 === JD || JD.setZoom(DD)
      }
      async untilDrawn(DD) {
        var JD;
        await this.ready, await (null === (JD = this.opened) || void 0 === JD ? void 0 : JD.untilDrawn(DD))
      }
      drawWaitState() {
        var DD, JD, FD;
        return null === this.opened ? {
          opened: "false"
        } : null !== (DD = null === (JD = (FD = this.opened).drawWaitState) || void 0 === JD ? void 0 : JD.call(FD)) && void 0 !== DD ? DD : {}
      }
      cantDraw() {
        var DD, JD, FD;
        return null !== (DD = null === (JD = this.opened) || void 0 === JD || null === (FD = JD.cantDraw) || void 0 === FD ? void 0 : FD.call(JD)) && void 0 !== DD && DD
      }
      resize() {
        for (var DD, JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        this.size = FD, null === (DD = this.opened) || void 0 === DD || DD.resize(...FD)
      }
      close() {
        var DD;
        this.closed = !0, null === (DD = this.opened) || void 0 === DD || DD.close(), this.opened = null
      }
    }
    const pD = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(DD) {
        this.host = DD
      }
      setDefaultHost(DD) {
        this.makeDefault = DD
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(DD) {
        return new dD(this.current().openMob(DD))
      }
      openPet(DD) {
        return new dD(this.current().openPet(DD))
      }
      openMobLineup(DD) {
        return new dD(this.current().openMobLineup(DD))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(DD, JD) {
        return new uD(this.current().openCharacter(DD, JD))
      }
    }
  },
  38865: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD.e,
      g: () => xD,
      j: () => kD.i
    });
    var kD = FD(38869);
    class sD {
      constructor(DD) {
        this.load = DD, this.loaded = null, this.loading = null
      }
      run(DD) {
        return null !== this.loaded ? DD(this.loaded) : (this.loading ??= this.load().then((DD => (this.loaded = DD, DD)), (DD => {
          throw this.loading = null, DD
        })), this.loading.then(DD))
      }
    }
    class UD {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(132), FD.e(319), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(311)]).then((() => FD(44802))))), this.characterScene = new sD((() => Promise.all([FD.e(134), FD.e(100), FD.e(101), FD.e(104), FD.e(103), FD.e(105), FD.e(102), FD.e(206), FD.e(359), FD.e(334), FD.e(333), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(319), FD.e(127), FD.e(257), FD.e(164), FD.e(358), FD.e(214), FD.e(106), FD.e(357), FD.e(124), FD.e(213)]).then((() => FD(45759)))))
      }
      openMob(DD) {
        return this.mobScene.run((JD => JD.openMobPreview(DD)))
      }
      openPet(DD) {
        return this.mobScene.run((JD => JD.openPetPreview(DD)))
      }
      openMobLineup(DD) {
        return this.mobScene.run((JD => JD.openMobLineupPreview(DD)))
      }
      openCharacter(DD, JD) {
        return this.characterScene.run((FD => FD.openCharacterPreview(DD, JD)))
      }
    }

    function xD(DD) {
      return kD.i.openMobLineup(DD)
    }
    kD.i.setDefaultHost((() => new UD))
  },
  68869: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      FrontlineMvpLineup: () => zD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(38865),
      dD = FD(41772),
      uD = FD(41807),
      pD = FD(1349);
    const zD = (0, kD.memo)((function(DD) {
      let {
        players: JD,
        className: FD
      } = DD;
      const sD = (0, kD.useRef)(null),
        zD = (0, kD.useMemo)((() => JD.map((DD => {
          let {
            cosmetics: JD,
            size: FD,
            heldGun: kD
          } = DD;
          return {
            cosmetics: JD,
            size: FD,
            ZC: kD.name,
            animation: kD.aimed ? dD.d : dD.h
          }
        }))), [JD]),
        jD = function(DD) {
          const [JD, FD] = (0, kD.useState)([]);
          return (0, kD.useEffect)((() => {
            FD(DD.map((() => !1)));
            const JD = DD.map(((DD, JD) => {
              let {
                showAfterMs: kD
              } = DD;
              return window.setTimeout((() => {
                FD((DD => DD.map(((DD, FD) => DD || FD === JD))))
              }), kD)
            }));
            return () => {
              for (const DD of JD) window.clearTimeout(DD)
            }
          }), [DD]), JD
        }(JD),
        tD = (0, kD.useMemo)((() => ({
          figures: zD,
          shown: jD
        })), [zD, jD]);
      return (0, uD.d)(sD, xD.g, tD), (0, pD.jsx)("div", {
        className: UD()("MobPreview", FD),
        ref: sD
      })
    }))
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);