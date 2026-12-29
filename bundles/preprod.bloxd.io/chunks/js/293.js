export const id = 293;
export const ids = [293];
export const modules = {
  42872: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(6367);

    function Tk(kk, ek, Ck) {
      const Tk = (0, Xk.useRef)(null),
        {
          width: wk,
          height: ik
        } = (0, Sk.d)(kk);
      (0, Xk.useEffect)((() => {
        const Ck = ek(kk.current);
        return Tk.current = Ck, () => {
          Ck.close(), Tk.current = null
        }
      }), [kk, ek]), (0, Xk.useEffect)((() => {
        wk <= 0 || ik <= 0 || Tk.current.resize(wk, ik)
      }), [wk, ik]), (0, Xk.useEffect)((() => {
        Tk.current.show(Ck)
      }), [Ck])
    }
  },
  42862: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => uk,
      g: () => dk,
      j: () => Gk
    });
    var Xk = Ck(42867),
      Sk = Ck(42865);

    function Tk(kk, ek) {
      let [Ck, Xk, Sk] = kk;
      return [0, .5, 1].map((kk => ({
        timeFraction: kk,
        rotation: {
          DX: "catmull-rom-spline",
          point: [Ck, Xk, Sk + (.5 === kk ? ek : 0)]
        }
      })))
    }

    function wk(kk, ek, Ck) {
      return {
        MX: 3200,
        loop: !0,
        LX: {
          Root: {
            timeline: [0, .5, 1].map((kk => ({
              timeFraction: kk,
              position: {
                DX: "catmull-rom-spline",
                point: [0, .5 === kk ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((kk => ({
              timeFraction: kk,
              rotation: {
                DX: "catmull-rom-spline",
                point: [0, .25 === kk ? .12 : .75 === kk ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Tk(kk, Ck)
          },
          ArmRightMesh: {
            timeline: Tk(ek, -Ck)
          }
        }
      }
    }
    const ik = wk([0, 0, 0], [0, 0, 0], .07),
      Gk = (0, Sk.d)((0, Xk.d)(ik), "mobIdle"),
      Vk = wk([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Yk = wk([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      dk = (0, Sk.d)((0, Xk.d)(Vk), "gunReady"),
      uk = (0, Sk.d)((0, Xk.d)(Yk), "gunAimed")
  },
  40195: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      e: () => Vk
    });
    var Xk = Ck(2116),
      Sk = Ck(5027);

    function Tk(kk) {
      var ek;
      return {
        ...Sk.d.store,
        yaw: Sk.d.store.yaw + (null !== (ek = Xk.b[kk].previewYaw) && void 0 !== ek ? ek : 0)
      }
    }

    function wk(kk, ek) {
      kk instanceof Promise ? kk.then(ek).catch((kk => {
        console.error("Couldn't open the preview", kk)
      })) : ek(kk)
    }
    class ik {
      constructor(kk) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, wk(kk, (kk => {
          this.closed ? kk.close() : (this.opened = kk, null !== this.size && kk.resize(this.size.width, this.size.height), null !== this.view && kk.show(this.view))
        }))
      }
      show(kk) {
        var ek;
        this.view = kk, null === (ek = this.opened) || void 0 === ek || ek.show(kk)
      }
      resize(kk, ek) {
        var Ck;
        this.size = {
          width: kk,
          height: ek
        }, null === (Ck = this.opened) || void 0 === Ck || Ck.resize(kk, ek)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    class Gk {
      constructor(kk) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(kk).then((kk => kk.ready)), wk(kk, (kk => {
          if (this.closed) kk.close();
          else {
            this.opened = kk, null !== this.size && kk.resize(...this.size);
            for (const [ek, Ck] of this.cosmetics) kk.setCosmetic(ek, Ck);
            null !== this.armour && kk.setArmour(this.armour), this.still && kk.setStill(!0), this.sceneShown && kk.showScene(!0), this.parked && kk.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.isReady()) && void 0 !== kk && kk
      }
      setCosmetic(kk, ek) {
        var Ck;
        this.cosmetics.set(kk, ek), null === (Ck = this.opened) || void 0 === Ck || Ck.setCosmetic(kk, ek)
      }
      setNametag(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setNametag(kk)
      }
      playEmote(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.playEmote(kk)
      }
      setArmour(kk) {
        var ek;
        this.armour = kk, null === (ek = this.opened) || void 0 === ek || ek.setArmour(kk)
      }
      showScene(kk) {
        var ek;
        this.sceneShown = kk, null === (ek = this.opened) || void 0 === ek || ek.showScene(kk)
      }
      setParked(kk) {
        var ek;
        this.parked = kk, null === (ek = this.opened) || void 0 === ek || ek.setParked(kk)
      }
      setStill(kk) {
        var ek;
        this.still = kk, null === (ek = this.opened) || void 0 === ek || ek.setStill(kk)
      }
      setOrbit(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setOrbit(kk)
      }
      resetCamera() {
        var kk;
        null === (kk = this.opened) || void 0 === kk || kk.resetCamera()
      }
      setZoom(kk) {
        var ek;
        null === (ek = this.opened) || void 0 === ek || ek.setZoom(kk)
      }
      async untilDrawn(kk) {
        var ek;
        await this.ready, await (null === (ek = this.opened) || void 0 === ek ? void 0 : ek.untilDrawn(kk))
      }
      async untilShown() {
        var kk, ek;
        await this.ready, await (null === (kk = this.opened) || void 0 === kk || null === (ek = kk.untilShown) || void 0 === ek ? void 0 : ek.call(kk))
      }
      lastShown() {
        var kk, ek;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek ? void 0 : ek.lastShown()) && void 0 !== kk ? kk : null
      }
      drawWaitState() {
        var kk, ek, Ck;
        return null === this.opened ? {
          opened: "false"
        } : null !== (kk = null === (ek = (Ck = this.opened).drawWaitState) || void 0 === ek ? void 0 : ek.call(Ck)) && void 0 !== kk ? kk : {}
      }
      cantDraw() {
        var kk, ek, Ck;
        return null !== (kk = null === (ek = this.opened) || void 0 === ek || null === (Ck = ek.cantDraw) || void 0 === Ck ? void 0 : Ck.call(ek)) && void 0 !== kk && kk
      }
      resize() {
        for (var kk, ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        this.size = Ck, null === (kk = this.opened) || void 0 === kk || kk.resize(...Ck)
      }
      close() {
        var kk;
        this.closed = !0, null === (kk = this.opened) || void 0 === kk || kk.close(), this.opened = null
      }
    }
    const Vk = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(kk) {
        this.host = kk
      }
      setDefaultHost(kk) {
        this.makeDefault = kk
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(kk) {
        return new ik(this.current().openMob(kk))
      }
      openPet(kk) {
        return new ik(this.current().openPet(kk))
      }
      openMobLineup(kk) {
        return new ik(this.current().openMobLineup(kk))
      }
      client() {
        return this.current().client
      }
      openCharacter(kk, ek) {
        return new Gk(this.current().openCharacter(kk, ek))
      }
    }
  },
  40190: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk.b,
      f: () => Tk,
      h: () => Xk.e
    });
    var Xk = Ck(40195);
    class Sk {
      constructor() {
        this.client = "wasm"
      }
      open(kk) {
        return Ck.e(234).then((() => Ck(13898))).then((kk => kk.loadWasmPreviews())).then((() => {
          const ek = Xk.e.hostNow();
          if (ek === this) throw new Error("the wasm client's previews set no host");
          return kk(ek)
        }))
      }
      openMob(kk) {
        return this.open((ek => ek.openMob(kk)))
      }
      openPet(kk) {
        return this.open((ek => ek.openPet(kk)))
      }
      openMobLineup(kk) {
        return this.open((ek => ek.openMobLineup(kk)))
      }
      openCharacter(kk, ek) {
        return this.open((Ck => Ck.openCharacter(kk, ek)))
      }
    }

    function Tk(kk) {
      return Xk.e.openMobLineup(kk)
    }
    Xk.e.setDefaultHost((() => new Sk))
  },
  68945: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      FrontlineMvpLineup: () => Yk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(40190),
      ik = Ck(42862),
      Gk = Ck(42872),
      Vk = Ck(1402);
    const Yk = (0, Xk.memo)((function(kk) {
      let {
        players: ek,
        className: Ck
      } = kk;
      const Sk = (0, Xk.useRef)(null),
        Yk = (0, Xk.useMemo)((() => ek.map((kk => {
          let {
            cosmetics: ek,
            size: Ck,
            heldGun: Xk
          } = kk;
          return {
            cosmetics: ek,
            size: Ck,
            XM: Xk.name,
            animation: Xk.aimed ? ik.c : ik.g
          }
        }))), [ek]),
        dk = function(kk) {
          const [ek, Ck] = (0, Xk.useState)([]);
          return (0, Xk.useEffect)((() => {
            Ck(kk.map((() => !1)));
            const ek = kk.map(((kk, ek) => {
              let {
                showAfterMs: Xk
              } = kk;
              return window.setTimeout((() => {
                Ck((kk => kk.map(((kk, Ck) => kk || Ck === ek))))
              }), Xk)
            }));
            return () => {
              for (const kk of ek) window.clearTimeout(kk)
            }
          }), [kk]), ek
        }(ek),
        uk = (0, Xk.useMemo)((() => ({
          figures: Yk,
          shown: dk
        })), [Yk, dk]);
      return (0, Gk.c)(Sk, wk.f, uk), (0, Vk.jsx)("div", {
        className: Tk()("MobPreview", Ck),
        ref: Sk
      })
    }))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);