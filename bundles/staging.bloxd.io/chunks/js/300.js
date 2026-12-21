export const id = 300;
export const ids = [300];
export const modules = {
  41946: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk
    });
    var rk = jk(76),
      Yk = jk(5675);

    function Qk(kk, Rk, jk) {
      const Qk = (0, rk.useRef)(null),
        {
          width: wk,
          height: Tk
        } = (0, Yk.e)(kk);
      (0, rk.useEffect)((() => {
        const jk = Rk(kk.current);
        return Qk.current = jk, () => {
          jk.close(), Qk.current = null
        }
      }), [kk, Rk]), (0, rk.useEffect)((() => {
        wk <= 0 || Tk <= 0 || Qk.current.resize(wk, Tk)
      }), [wk, Tk]), (0, rk.useEffect)((() => {
        Qk.current.show(jk)
      }), [jk])
    }
  },
  41919: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      d: () => Ak,
      g: () => ck
    });
    var rk = jk(41929),
      Yk = jk(41923);

    function Qk(kk, Rk) {
      let [jk, rk, Yk] = kk;
      return [0, .5, 1].map((kk => ({
        timeFraction: kk,
        rotation: {
          sQ: "catmull-rom-spline",
          point: [jk, rk, Yk + (.5 === kk ? Rk : 0)]
        }
      })))
    }

    function wk(kk, Rk, jk) {
      return {
        NQ: 3200,
        loop: !0,
        fQ: {
          Root: {
            timeline: [0, .5, 1].map((kk => ({
              timeFraction: kk,
              position: {
                sQ: "catmull-rom-spline",
                point: [0, .5 === kk ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((kk => ({
              timeFraction: kk,
              rotation: {
                sQ: "catmull-rom-spline",
                point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Qk(kk, jk)
          },
          ArmRightMesh: {
            timeline: Qk(Rk, -jk)
          }
        }
      }
    }
    const Tk = wk([0, 0, 0], [0, 0, 0], .07),
      ck = (0, Yk.d)((0, rk.f)(Tk), "mobIdle"),
      yk = wk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Uk = wk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Ak = (0, Yk.d)((0, rk.f)(yk), "gunReady"),
      Ck = (0, Yk.d)((0, rk.f)(Uk), "gunAimed")
  },
  41923: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      e: () => Qk
    });
    const rk = new WeakMap;

    function Yk(kk, Rk) {
      return rk.set(kk, Rk), kk
    }

    function Qk(kk) {
      var Rk;
      return null !== (Rk = rk.get(kk)) && void 0 !== Rk ? Rk : null
    }
  },
  39181: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => wk,
      g: () => Uk
    });
    var rk = jk(2082),
      Yk = jk(4904),
      Qk = jk(4921);

    function wk(kk) {
      var Rk;
      return {
        ...Yk.e.store,
        yaw: Yk.e.store.yaw + (null !== (Rk = rk.d[kk].previewYaw) && void 0 !== Rk ? Rk : 0)
      }
    }

    function Tk(kk, Rk) {
      kk instanceof Promise ? kk.then(Rk).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : Rk(kk)
    }
    class ck {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, Tk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var Rk;
        this.view = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.show(kk)
      }
      resize(kk, Rk) {
        var jk;
        this.size = {
          width: kk,
          height: Rk
        }, null === (jk = this.opened) || void 0 === jk || jk.resize(kk, Rk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class yk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), Tk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [Rk, jk] of this.cosmetics) kk.setCosmetic(Rk, jk);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, Rk) {
        var jk;
        this.cosmetics.set(kk, Rk), null === (jk = this.opened) || void 0 === jk || jk.setCosmetic(kk, Rk)
      }
      setNametag(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setNametag(kk)
      }
      playEmote(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.playEmote(kk)
      }
      setArmour(kk) {
        var Rk;
        this.armour = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setArmour(kk)
      }
      showScene(kk) {
        var Rk;
        this.sceneShown = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.showScene(kk)
      }
      setParked(kk) {
        var Rk;
        this.parked = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setParked(kk)
      }
      setStill(kk) {
        var Rk;
        this.still = kk, null === (Rk = this.opened) || void 0 === Rk || Rk.setStill(kk)
      }
      setOrbit(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var Rk;
        null === (Rk = this.opened) || void 0 === Rk || Rk.setZoom(kk)
      }
      async untilDrawn(kk) {
        var Rk;
        await this.ready, await (null === (Rk = this.opened) || void 0 === Rk ? void 0 : Rk.untilDrawn(kk))
      }
      drawWaitState() {
        var kk, Rk, jk;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (Rk = (jk = this.opened).drawWaitState) || void 0 === Rk ? void 0 : Rk.call(jk)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, Rk, jk;
        return null !== (kk = null === (Rk = this.opened) || void 0 === Rk || null === (jk = Rk.cantDraw) || void 0 === jk ? void 0 : jk.call(Rk)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        this.size = jk, null === (kk = this.opened) || void 0 === kk || kk.resize(...jk)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Uk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ck(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ck(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ck(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(kk, Rk) {
        return new yk(this.current().openCharacter(kk, Rk))
      }
    };
    (0, Qk.e)((() => Uk.client()))
  },
  39173: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk.e,
      e: () => wk,
      f: () => rk.g
    });
    var rk = jk(39181);
    class Yk {
      constructor(kk) {
        this.load = kk, this.loaded = null, this.loading = null
      }
      run(kk) {
        return null !== this.loaded ? kk(this.loaded) : (this.loading ??= this.load().then((kk => (this.loaded = kk, kk)), (kk => {
          throw this.loading = null, kk
        })), this.loading.then(kk))
      }
    }
    class Qk {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(137), jk.e(227), jk.e(328), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(177)]).then((() => jk(44757))))), this.characterScene = new Yk((() => Promise.all([jk.e(104), jk.e(139), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(219), jk.e(366), jk.e(341), jk.e(340), jk.e(110), jk.e(260), jk.e(296), jk.e(137), jk.e(227), jk.e(328), jk.e(132), jk.e(178), jk.e(169), jk.e(365), jk.e(363), jk.e(109), jk.e(364), jk.e(127), jk.e(226)]).then((() => jk(45660)))))
      }
      openMob(kk) {
        return this.mobScene.run((Rk => Rk.openMobPreview(kk)))
      }
      openPet(kk) {
        return this.mobScene.run((Rk => Rk.openPetPreview(kk)))
      }
      openMobLineup(kk) {
        return this.mobScene.run((Rk => Rk.openMobLineupPreview(kk)))
      }
      openCharacter(kk, Rk) {
        return this.characterScene.run((jk => jk.openCharacterPreview(kk, Rk)))
      }
    }

    function wk(kk) {
      return rk.g.openMobLineup(kk)
    }
    rk.g.setDefaultHost((() => new Qk))
  },
  68706: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      FrontlineMvpLineup: () => Uk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(39173),
      Tk = jk(41919),
      ck = jk(41946),
      yk = jk(1413);
    const Uk = (0, rk.memo)((function(kk) {
      let {
        players: Rk,
        className: jk
      } = kk;
      const Yk = (0, rk.useRef)(null),
        Uk = (0, rk.useMemo)((() => Rk.map((kk => {
          let {
            cosmetics: Rk,
            size: jk,
            heldGun: rk
          } = kk;
          return {
            cosmetics: Rk,
            size: jk,
            Cz: rk.name,
            animation: rk.aimed ? Tk.c : Tk.d
          }
        }))), [Rk]),
        Ak = function(kk) {
          const [Rk, jk] = (0, rk.useState)([]);
          return (0, rk.useEffect)((() => {
            jk(kk.map((() => !1)));
            const Rk = kk.map(((kk, Rk) => {
              let {
                showAfterMs: rk
              } = kk;
              return window.setTimeout((() => {
                jk((kk => kk.map(((kk, jk) => kk || jk === Rk))))
              }), rk)
            }));
            return () => {
              for (const kk of Rk) window.clearTimeout(kk)
            }
          }), [kk]), Rk
        }(Rk),
        Ck = (0, rk.useMemo)((() => ({
          figures: Uk,
          shown: Ak
        })), [Uk, Ak]);
      return (0, ck.d)(Yk, wk.e, Ck), (0, yk.jsx)("div", {
        className: Qk()("MobPreview", jk),
        ref: Yk
      })
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);