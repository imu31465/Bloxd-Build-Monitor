export const id = 275;
export const ids = [275];
export const modules = {
  41409: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(64),
      HY = bY(5439);

    function vY(YY, QY, bY) {
      const vY = (0, lY.useRef)(null),
        {
          width: qY,
          height: BY
        } = (0, HY.b)(YY);
      (0, lY.useEffect)((() => {
        const bY = QY(YY.current);
        return vY.current = bY, () => {
          bY.close(), vY.current = null
        }
      }), [YY, QY]), (0, lY.useEffect)((() => {
        qY <= 0 || BY <= 0 || vY.current.resize(qY, BY)
      }), [qY, BY]), (0, lY.useEffect)((() => {
        vY.current.show(bY)
      }), [bY])
    }
  },
  41376: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      e: () => ZY,
      i: () => VY
    });
    var lY = bY(41388),
      HY = bY(41385);

    function vY(YY, QY) {
      let [bY, lY, HY] = YY;
      return [0, .5, 1].map((YY => ({
        timeFraction: YY,
        rotation: {
          Iv: "catmull-rom-spline",
          point: [bY, lY, HY + (.5 === YY ? QY : 0)]
        }
      })))
    }

    function qY(YY, QY, bY) {
      return {
        Wv: 3200,
        loop: !0,
        Ev: {
          Root: {
            timeline: [0, .5, 1].map((YY => ({
              timeFraction: YY,
              position: {
                Iv: "catmull-rom-spline",
                point: [0, .5 === YY ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((YY => ({
              timeFraction: YY,
              rotation: {
                Iv: "catmull-rom-spline",
                point: [0, .25 === YY ? .12 : .75 === YY ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vY(YY, bY)
          },
          ArmRightMesh: {
            timeline: vY(QY, -bY)
          }
        }
      }
    }
    const BY = qY([0, 0, 0], [0, 0, 0], .07),
      VY = (0, HY.c)((0, lY.h)(BY), "mobIdle"),
      yY = qY([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      pY = qY([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      ZY = (0, HY.c)((0, lY.h)(yY), "gunReady"),
      fY = (0, HY.c)((0, lY.h)(pY), "gunAimed")
  },
  38525: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    const lY = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      HY = {
        ...lY,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vY = {
        player: lY,
        store: HY,
        showcase: {
          ...HY,
          target: [0, 1.9, 0]
        }
      }
  },
  41385: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      d: () => vY
    });
    const lY = new WeakMap;

    function HY(YY, QY) {
      return lY.set(YY, QY), YY
    }

    function vY(YY) {
      var QY;
      return null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
    }
  },
  38520: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => yY
    });
    var lY = bY(2004),
      HY = bY(38525);

    function vY(YY) {
      var QY;
      return {
        ...HY.b.store,
        yaw: HY.b.store.yaw + (null !== (QY = lY.e[YY].previewYaw) && void 0 !== QY ? QY : 0)
      }
    }

    function qY(YY, QY) {
      YY instanceof Promise ? YY.then(QY).catch((YY => {
        console.error("Couldn't open the preview", YY)
      })) : QY(YY)
    }
    class BY {
      constructor(YY) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, qY(YY, (YY => {
          this.closed ? YY.close() : (this.opened = YY, null !== this.size && YY.resize(this.size.width, this.size.height), null !== this.view && YY.show(this.view))
        }))
      }
      show(YY) {
        var QY;
        this.view = YY, null === (QY = this.opened) || void 0 === QY || QY.show(YY)
      }
      resize(YY, QY) {
        var bY;
        this.size = {
          width: YY,
          height: QY
        }, null === (bY = this.opened) || void 0 === bY || bY.resize(YY, QY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    class VY {
      constructor(YY) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(YY).then((YY => YY.ready)), qY(YY, (YY => {
          if (this.closed) YY.close();
          else {
            this.opened = YY, null !== this.size && YY.resize(...this.size);
            for (const [QY, bY] of this.cosmetics) YY.setCosmetic(QY, bY);
            null !== this.armour && YY.setArmour(this.armour), this.still && YY.setStill(!0), this.parked && YY.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var YY, QY;
        return null !== (YY = null === (QY = this.opened) || void 0 === QY ? void 0 : QY.isReady()) && void 0 !== YY && YY
      }
      setCosmetic(YY, QY) {
        var bY;
        this.cosmetics.set(YY, QY), null === (bY = this.opened) || void 0 === bY || bY.setCosmetic(YY, QY)
      }
      setNametag(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setNametag(YY)
      }
      playEmote(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.playEmote(YY)
      }
      setArmour(YY) {
        var QY;
        this.armour = YY, null === (QY = this.opened) || void 0 === QY || QY.setArmour(YY)
      }
      setParked(YY) {
        var QY;
        this.parked = YY, null === (QY = this.opened) || void 0 === QY || QY.setParked(YY)
      }
      setStill(YY) {
        var QY;
        this.still = YY, null === (QY = this.opened) || void 0 === QY || QY.setStill(YY)
      }
      setOrbit(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setOrbit(YY)
      }
      resetCamera() {
        var YY;
        null === (YY = this.opened) || void 0 === YY || YY.resetCamera()
      }
      setZoom(YY) {
        var QY;
        null === (QY = this.opened) || void 0 === QY || QY.setZoom(YY)
      }
      async untilDrawn(YY) {
        var QY;
        await this.ready, await (null === (QY = this.opened) || void 0 === QY ? void 0 : QY.untilDrawn(YY))
      }
      resize() {
        for (var YY, QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        this.size = bY, null === (YY = this.opened) || void 0 === YY || YY.resize(...bY)
      }
      close() {
        var YY;
        this.closed = !0, null === (YY = this.opened) || void 0 === YY || YY.close(), this.opened = null
      }
    }
    const yY = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(YY) {
        this.host = YY
      }
      setDefaultHost(YY) {
        this.makeDefault = YY
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(YY) {
        return new BY(this.current().openMob(YY))
      }
      openPet(YY) {
        return new BY(this.current().openPet(YY))
      }
      openMobLineup(YY) {
        return new BY(this.current().openMobLineup(YY))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(YY, QY) {
        return new VY(this.current().openCharacter(YY, QY))
      }
    }
  },
  38514: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY.b,
      d: () => qY,
      f: () => lY.f
    });
    var lY = bY(38520);
    class HY {
      constructor(YY) {
        this.load = YY, this.loaded = null, this.loading = null
      }
      run(YY) {
        return null !== this.loaded ? YY(this.loaded) : (this.loading ??= this.load().then((YY => (this.loaded = YY, YY)), (YY => {
          throw this.loading = null, YY
        })), this.loading.then(YY))
      }
    }
    class vY {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(130), bY.e(308), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(298)]).then((() => bY(43803))))), this.characterScene = new HY((() => Promise.all([bY.e(132), bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(199), bY.e(344), bY.e(320), bY.e(319), bY.e(104), bY.e(241), bY.e(273), bY.e(130), bY.e(308), bY.e(125), bY.e(247), bY.e(155), bY.e(208), bY.e(103), bY.e(343), bY.e(121), bY.e(206)]).then((() => bY(44786)))))
      }
      openMob(YY) {
        return this.mobScene.run((QY => QY.openMobPreview(YY)))
      }
      openPet(YY) {
        return this.mobScene.run((QY => QY.openPetPreview(YY)))
      }
      openMobLineup(YY) {
        return this.mobScene.run((QY => QY.openMobLineupPreview(YY)))
      }
      openCharacter(YY, QY) {
        return this.characterScene.run((bY => bY.openCharacterPreview(YY, QY)))
      }
    }

    function qY(YY) {
      return lY.f.openMobLineup(YY)
    }
    lY.f.setDefaultHost((() => new vY))
  },
  68272: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      FrontlineMvpLineup: () => pY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(38514),
      BY = bY(41376),
      VY = bY(41409),
      yY = bY(1418);
    const pY = (0, lY.memo)((function(YY) {
      let {
        players: QY,
        className: bY
      } = YY;
      const HY = (0, lY.useRef)(null),
        pY = (0, lY.useMemo)((() => QY.map((YY => {
          let {
            cosmetics: QY,
            size: bY,
            heldGun: lY
          } = YY;
          return {
            cosmetics: QY,
            size: bY,
            Um: lY.name,
            animation: lY.aimed ? BY.b : BY.e
          }
        }))), [QY]),
        ZY = function(YY) {
          const [QY, bY] = (0, lY.useState)([]);
          return (0, lY.useEffect)((() => {
            bY(YY.map((() => !1)));
            const QY = YY.map(((YY, QY) => {
              let {
                showAfterMs: lY
              } = YY;
              return window.setTimeout((() => {
                bY((YY => YY.map(((YY, bY) => YY || bY === QY))))
              }), lY)
            }));
            return () => {
              for (const YY of QY) window.clearTimeout(YY)
            }
          }), [YY]), QY
        }(QY),
        fY = (0, lY.useMemo)((() => ({
          figures: pY,
          shown: ZY
        })), [pY, ZY]);
      return (0, VY.c)(HY, qY.d, fY), (0, yY.jsx)("div", {
        className: vY()("MobPreview", bY),
        ref: HY
      })
    }))
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);