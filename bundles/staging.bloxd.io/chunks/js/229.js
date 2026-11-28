export const id = 229;
export const ids = [229];
export const modules = {
  53876: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(3940);

    function nJ(JJ, ZJ, cJ) {
      const nJ = (0, eJ.useRef)(null),
        {
          width: WJ,
          height: PJ
        } = (0, sJ.b)(JJ);
      (0, eJ.useEffect)((() => {
        const cJ = ZJ(JJ.current);
        return nJ.current = cJ, () => {
          cJ.close(), nJ.current = null
        }
      }), [JJ, ZJ]), (0, eJ.useEffect)((() => {
        WJ <= 0 || PJ <= 0 || nJ.current.resize(WJ, PJ)
      }), [WJ, PJ]), (0, eJ.useEffect)((() => {
        nJ.current.show(cJ)
      }), [cJ])
    }
  },
  53870: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => SJ,
      i: () => hJ,
      k: () => xJ
    });
    var eJ = cJ(38655),
      sJ = cJ(40206);

    function nJ(JJ, ZJ) {
      let [cJ, eJ, sJ] = JJ;
      return [0, .5, 1].map((JJ => ({
        timeFraction: JJ,
        rotation: {
          wc: "catmull-rom-spline",
          point: [cJ, eJ, sJ + (.5 === JJ ? ZJ : 0)]
        }
      })))
    }

    function WJ(JJ, ZJ, cJ) {
      return {
        tc: 3200,
        loop: !0,
        qc: {
          Root: {
            timeline: [0, .5, 1].map((JJ => ({
              timeFraction: JJ,
              position: {
                wc: "catmull-rom-spline",
                point: [0, .5 === JJ ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((JJ => ({
              timeFraction: JJ,
              rotation: {
                wc: "catmull-rom-spline",
                point: [0, .25 === JJ ? .12 : .75 === JJ ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: nJ(JJ, cJ)
          },
          ArmRightMesh: {
            timeline: nJ(ZJ, -cJ)
          }
        }
      }
    }
    const PJ = WJ([0, 0, 0], [0, 0, 0], .07),
      xJ = (0, sJ.b)((0, eJ.i)(PJ), "mobIdle"),
      FJ = WJ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      iJ = WJ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      hJ = (0, sJ.b)((0, eJ.i)(FJ), "gunReady"),
      SJ = (0, sJ.b)((0, eJ.i)(iJ), "gunAimed")
  },
  40206: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ, ZJ) {
      return eJ.set(JJ, ZJ), JJ
    }

    function nJ(JJ) {
      var ZJ;
      return null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
  },
  35516: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      d: () => sJ,
      h: () => hJ
    });
    var eJ = cJ(1660);

    function sJ(JJ) {
      var ZJ;
      return {
        ...PJ.store,
        yaw: PJ.store.yaw + (null !== (ZJ = eJ.d[JJ].previewYaw) && void 0 !== ZJ ? ZJ : 0)
      }
    }
    const nJ = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      WJ = {
        ...nJ,
        radius: 33,
        target: [0, 3.9, 0]
      },
      PJ = {
        player: nJ,
        store: WJ,
        showcase: {
          ...WJ,
          target: [0, 1.9, 0]
        }
      };

    function xJ(JJ, ZJ) {
      JJ instanceof Promise ? JJ.then(ZJ).catch((JJ => {
        console.error("Couldn't open the preview", JJ)
      })) : ZJ(JJ)
    }
    class FJ {
      constructor(JJ) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height), null !== this.view && JJ.show(this.view))
        }))
      }
      show(JJ) {
        var ZJ;
        this.view = JJ, null === (ZJ = this.opened) || void 0 === ZJ || ZJ.show(JJ)
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    class iJ {
      constructor(JJ) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(JJ).then((JJ => JJ.ready)), xJ(JJ, (JJ => {
          this.closed ? JJ.close() : (this.opened = JJ, null !== this.size && JJ.resize(this.size.width, this.size.height))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.isReady()) && void 0 !== JJ && JJ
      }
      setCosmetic(JJ, ZJ) {
        var cJ;
        null === (cJ = this.opened) || void 0 === cJ || cJ.setCosmetic(JJ, ZJ)
      }
      setNametag(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setNametag(JJ)
      }
      playEmote(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.playEmote(JJ)
      }
      setOrbit(JJ) {
        var ZJ;
        null === (ZJ = this.opened) || void 0 === ZJ || ZJ.setOrbit(JJ)
      }
      resetCamera() {
        var JJ;
        null === (JJ = this.opened) || void 0 === JJ || JJ.resetCamera()
      }
      async untilDrawn(JJ) {
        var ZJ;
        await this.ready, await (null === (ZJ = this.opened) || void 0 === ZJ ? void 0 : ZJ.untilDrawn(JJ))
      }
      resize(JJ, ZJ) {
        var cJ;
        this.size = {
          width: JJ,
          height: ZJ
        }, null === (cJ = this.opened) || void 0 === cJ || cJ.resize(JJ, ZJ)
      }
      close() {
        var JJ;
        this.closed = !0, null === (JJ = this.opened) || void 0 === JJ || JJ.close(), this.opened = null
      }
    }
    const hJ = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(JJ) {
        this.host = JJ
      }
      setDefaultHost(JJ) {
        this.makeDefault = JJ
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(JJ) {
        return new FJ(this.current().openMob(JJ))
      }
      openPet(JJ) {
        return new FJ(this.current().openPet(JJ))
      }
      openMobLineup(JJ) {
        return new FJ(this.current().openMobLineup(JJ))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(JJ, ZJ) {
        return new iJ(this.current().openCharacter(JJ, ZJ))
      }
    }
  },
  35509: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ.b,
      e: () => eJ.d,
      f: () => eJ.h
    });
    var eJ = cJ(35516);
    class sJ {
      constructor(JJ) {
        this.load = JJ, this.loaded = null, this.loading = null
      }
      run(JJ) {
        return null !== this.loaded ? JJ(this.loaded) : (this.loading ??= this.load().then((JJ => (this.loaded = JJ, JJ)), (JJ => {
          throw this.loading = null, JJ
        })), this.loading.then(JJ))
      }
    }
    class nJ {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(311)]).then((() => cJ(43051))))), this.characterScene = new sJ((() => Promise.all([cJ.e(85), cJ.e(265), cJ.e(264), cJ.e(290), cJ.e(113), cJ.e(291), cJ.e(89), cJ.e(86), cJ.e(288), cJ.e(87), cJ.e(88), cJ.e(298), cJ.e(292), cJ.e(297), cJ.e(295), cJ.e(287), cJ.e(312), cJ.e(177), cJ.e(261), cJ.e(279), cJ.e(293), cJ.e(296), cJ.e(91), cJ.e(225), cJ.e(253), cJ.e(267), cJ.e(112), cJ.e(124), cJ.e(258), cJ.e(142), cJ.e(90), cJ.e(122), cJ.e(280), cJ.e(184)]).then((() => cJ(43166)))))
      }
      openMob(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobPreview(JJ)))
      }
      openPet(JJ) {
        return this.mobScene.run((ZJ => ZJ.openPetPreview(JJ)))
      }
      openMobLineup(JJ) {
        return this.mobScene.run((ZJ => ZJ.openMobLineupPreview(JJ)))
      }
      openCharacter(JJ, ZJ) {
        return this.characterScene.run((cJ => cJ.openCharacterPreview(JJ, ZJ)))
      }
    }
    eJ.h.setDefaultHost((() => new nJ))
  },
  54352: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      FrontlineMvpLineup: () => hJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(35509),
      PJ = cJ(53870),
      xJ = cJ(53876),
      FJ = cJ(1317);

    function iJ(JJ) {
      return WJ.f.openMobLineup(JJ)
    }
    const hJ = (0, eJ.memo)((function(JJ) {
      let {
        players: ZJ,
        className: cJ
      } = JJ;
      const sJ = (0, eJ.useRef)(null),
        WJ = (0, eJ.useMemo)((() => ZJ.map((JJ => {
          let {
            cosmetics: ZJ,
            size: cJ,
            heldGun: eJ
          } = JJ;
          return {
            cosmetics: ZJ,
            size: cJ,
            WE: eJ.name,
            animation: eJ.aimed ? PJ.e : PJ.i
          }
        }))), [ZJ]),
        hJ = function(JJ) {
          const [ZJ, cJ] = (0, eJ.useState)([]);
          return (0, eJ.useEffect)((() => {
            cJ(JJ.map((() => !1)));
            const ZJ = JJ.map(((JJ, ZJ) => {
              let {
                showAfterMs: eJ
              } = JJ;
              return window.setTimeout((() => {
                cJ((JJ => JJ.map(((JJ, cJ) => JJ || cJ === ZJ))))
              }), eJ)
            }));
            return () => {
              for (const JJ of ZJ) window.clearTimeout(JJ)
            }
          }), [JJ]), ZJ
        }(ZJ),
        SJ = (0, eJ.useMemo)((() => ({
          figures: WJ,
          shown: hJ
        })), [WJ, hJ]);
      return (0, xJ.e)(sJ, iJ, SJ), (0, FJ.jsx)("div", {
        className: nJ()("MobPreview", cJ),
        ref: sJ
      })
    }))
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);