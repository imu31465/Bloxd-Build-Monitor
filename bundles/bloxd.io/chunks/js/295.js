export const id = 295;
export const ids = [295];
export const modules = {
  41712: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw
    });
    var Fw = Uw(76),
      Dw = Uw(5645);

    function uw(ww, Pw, Uw) {
      const uw = (0, Fw.useRef)(null),
        {
          width: jw,
          height: pw
        } = (0, Dw.b)(ww);
      (0, Fw.useEffect)((() => {
        const Uw = Pw(ww.current);
        return uw.current = Uw, () => {
          Uw.close(), uw.current = null
        }
      }), [ww, Pw]), (0, Fw.useEffect)((() => {
        jw <= 0 || pw <= 0 || uw.current.resize(jw, pw)
      }), [jw, pw]), (0, Fw.useEffect)((() => {
        uw.current.show(Uw)
      }), [Uw])
    }
  },
  41692: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => tw,
      j: () => ow
    });
    var Fw = Uw(41699),
      Dw = Uw(41695);

    function uw(ww, Pw) {
      let [Uw, Fw, Dw] = ww;
      return [0, .5, 1].map((ww => ({
        timeFraction: ww,
        rotation: {
          HU: "catmull-rom-spline",
          point: [Uw, Fw, Dw + (.5 === ww ? Pw : 0)]
        }
      })))
    }

    function jw(ww, Pw, Uw) {
      return {
        sU: 3200,
        loop: !0,
        AU: {
          Root: {
            timeline: [0, .5, 1].map((ww => ({
              timeFraction: ww,
              position: {
                HU: "catmull-rom-spline",
                point: [0, .5 === ww ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((ww => ({
              timeFraction: ww,
              rotation: {
                HU: "catmull-rom-spline",
                point: [0, .25 === ww ? .12 : .75 === ww ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: uw(ww, Uw)
          },
          ArmRightMesh: {
            timeline: uw(Pw, -Uw)
          }
        }
      }
    }
    const pw = jw([0, 0, 0], [0, 0, 0], .07),
      ow = (0, Dw.b)((0, Fw.g)(pw), "mobIdle"),
      Lw = jw([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Kw = jw([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      tw = (0, Dw.b)((0, Fw.g)(Lw), "gunReady"),
      ew = (0, Dw.b)((0, Fw.g)(Kw), "gunAimed")
  },
  41695: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      d: () => uw
    });
    const Fw = new WeakMap;

    function Dw(ww, Pw) {
      return Fw.set(ww, Pw), ww
    }

    function uw(ww) {
      var Pw;
      return null !== (Pw = Fw.get(ww)) && void 0 !== Pw ? Pw : null
    }
  },
  38838: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => Kw
    });
    var Fw = Uw(2069),
      Dw = Uw(4905),
      uw = Uw(4920);

    function jw(ww) {
      var Pw;
      return {
        ...Dw.c.store,
        yaw: Dw.c.store.yaw + (null !== (Pw = Fw.c[ww].previewYaw) && void 0 !== Pw ? Pw : 0)
      }
    }

    function pw(ww, Pw) {
      ww instanceof Promise ? ww.then(Pw).catch((ww => {
        console.error("Couldn't open the preview", ww)
      })) : Pw(ww)
    }
    class ow {
      constructor(ww) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, pw(ww, (ww => {
          this.closed ? ww.close() : (this.opened = ww, null !== this.size && ww.resize(this.size.width, this.size.height), null !== this.view && ww.show(this.view))
        }))
      }
      show(ww) {
        var Pw;
        this.view = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.show(ww)
      }
      resize(ww, Pw) {
        var Uw;
        this.size = {
          width: ww,
          height: Pw
        }, null === (Uw = this.opened) || void 0 === Uw || Uw.resize(ww, Pw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    class Lw {
      constructor(ww) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(ww).then((ww => ww.ready)), pw(ww, (ww => {
          if (this.closed) ww.close();
          else {
            this.opened = ww, null !== this.size && ww.resize(...this.size);
            for (const [Pw, Uw] of this.cosmetics) ww.setCosmetic(Pw, Uw);
            null !== this.armour && ww.setArmour(this.armour), this.still && ww.setStill(!0), this.parked && ww.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.isReady()) && void 0 !== ww && ww
      }
      setCosmetic(ww, Pw) {
        var Uw;
        this.cosmetics.set(ww, Pw), null === (Uw = this.opened) || void 0 === Uw || Uw.setCosmetic(ww, Pw)
      }
      setNametag(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setNametag(ww)
      }
      playEmote(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.playEmote(ww)
      }
      setArmour(ww) {
        var Pw;
        this.armour = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setArmour(ww)
      }
      setParked(ww) {
        var Pw;
        this.parked = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setParked(ww)
      }
      setStill(ww) {
        var Pw;
        this.still = ww, null === (Pw = this.opened) || void 0 === Pw || Pw.setStill(ww)
      }
      setOrbit(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setOrbit(ww)
      }
      resetCamera() {
        var ww;
        null === (ww = this.opened) || void 0 === ww || ww.resetCamera()
      }
      setZoom(ww) {
        var Pw;
        null === (Pw = this.opened) || void 0 === Pw || Pw.setZoom(ww)
      }
      async untilDrawn(ww) {
        var Pw;
        await this.ready, await (null === (Pw = this.opened) || void 0 === Pw ? void 0 : Pw.untilDrawn(ww))
      }
      drawWaitState() {
        var ww, Pw, Uw;
        return null === this.opened ? {
          opened: "false"
        } : null !== (ww = null === (Pw = (Uw = this.opened).drawWaitState) || void 0 === Pw ? void 0 : Pw.call(Uw)) && void 0 !== ww ? ww : {}
      }
      cantDraw() {
        var ww, Pw, Uw;
        return null !== (ww = null === (Pw = this.opened) || void 0 === Pw || null === (Uw = Pw.cantDraw) || void 0 === Uw ? void 0 : Uw.call(Pw)) && void 0 !== ww && ww
      }
      resize() {
        for (var ww, Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        this.size = Uw, null === (ww = this.opened) || void 0 === ww || ww.resize(...Uw)
      }
      close() {
        var ww;
        this.closed = !0, null === (ww = this.opened) || void 0 === ww || ww.close(), this.opened = null
      }
    }
    const Kw = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ww) {
        this.host = ww
      }
      setDefaultHost(ww) {
        this.makeDefault = ww
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ww) {
        return new ow(this.current().openMob(ww))
      }
      openPet(ww) {
        return new ow(this.current().openPet(ww))
      }
      openMobLineup(ww) {
        return new ow(this.current().openMobLineup(ww))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ww, Pw) {
        return new Lw(this.current().openCharacter(ww, Pw))
      }
    };
    (0, uw.e)((() => Kw.client()))
  },
  38831: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw.e,
      d: () => jw,
      e: () => Fw.f
    });
    var Fw = Uw(38838);
    class Dw {
      constructor(ww) {
        this.load = ww, this.loaded = null, this.loading = null
      }
      run(ww) {
        return null !== this.loaded ? ww(this.loaded) : (this.loading ??= this.load().then((ww => (this.loaded = ww, ww)), (ww => {
          throw this.loading = null, ww
        })), this.loading.then(ww))
      }
    }
    class uw {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(135), Uw.e(325), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(317)]).then((() => Uw(44683))))), this.characterScene = new Dw((() => Promise.all([Uw.e(137), Uw.e(103), Uw.e(104), Uw.e(107), Uw.e(106), Uw.e(108), Uw.e(105), Uw.e(211), Uw.e(365), Uw.e(340), Uw.e(339), Uw.e(110), Uw.e(253), Uw.e(292), Uw.e(135), Uw.e(325), Uw.e(130), Uw.e(259), Uw.e(167), Uw.e(364), Uw.e(220), Uw.e(109), Uw.e(363), Uw.e(127), Uw.e(219)]).then((() => Uw(45661)))))
      }
      openMob(ww) {
        return this.mobScene.run((Pw => Pw.openMobPreview(ww)))
      }
      openPet(ww) {
        return this.mobScene.run((Pw => Pw.openPetPreview(ww)))
      }
      openMobLineup(ww) {
        return this.mobScene.run((Pw => Pw.openMobLineupPreview(ww)))
      }
      openCharacter(ww, Pw) {
        return this.characterScene.run((Uw => Uw.openCharacterPreview(ww, Pw)))
      }
    }

    function jw(ww) {
      return Fw.f.openMobLineup(ww)
    }
    Fw.f.setDefaultHost((() => new uw))
  },
  68865: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      FrontlineMvpLineup: () => Kw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(38831),
      pw = Uw(41692),
      ow = Uw(41712),
      Lw = Uw(1428);
    const Kw = (0, Fw.memo)((function(ww) {
      let {
        players: Pw,
        className: Uw
      } = ww;
      const Dw = (0, Fw.useRef)(null),
        Kw = (0, Fw.useMemo)((() => Pw.map((ww => {
          let {
            cosmetics: Pw,
            size: Uw,
            heldGun: Fw
          } = ww;
          return {
            cosmetics: Pw,
            size: Uw,
            YB: Fw.name,
            animation: Fw.aimed ? pw.e : pw.f
          }
        }))), [Pw]),
        tw = function(ww) {
          const [Pw, Uw] = (0, Fw.useState)([]);
          return (0, Fw.useEffect)((() => {
            Uw(ww.map((() => !1)));
            const Pw = ww.map(((ww, Pw) => {
              let {
                showAfterMs: Fw
              } = ww;
              return window.setTimeout((() => {
                Uw((ww => ww.map(((ww, Uw) => ww || Uw === Pw))))
              }), Fw)
            }));
            return () => {
              for (const ww of Pw) window.clearTimeout(ww)
            }
          }), [ww]), Pw
        }(Pw),
        ew = (0, Fw.useMemo)((() => ({
          figures: Kw,
          shown: tw
        })), [Kw, tw]);
      return (0, ow.c)(Dw, jw.d, ew), (0, Lw.jsx)("div", {
        className: uw()("MobPreview", Uw),
        ref: Dw
      })
    }))
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);