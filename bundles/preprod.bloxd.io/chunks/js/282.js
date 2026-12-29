export const id = 282;
export const ids = [282];
export const modules = {
  39836: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      soundManager: () => xk,
      soundVolumes: () => Jk
    });
    var Xk = Ck(14288),
      Sk = Ck(8679),
      Tk = Ck(14273),
      wk = Ck(39839),
      ik = Ck(39850),
      Gk = Ck(26),
      Vk = Ck(21),
      Yk = Ck(39841),
      dk = Ck(14296),
      uk = Ck(14299),
      Kk = Ck(14282),
      Qk = Ck(39844);
    const Jk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Pk {
      constructor(kk, ek) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new ik.h, this._volumeMultiplier.setMultiplierType("globalVolume", ek), this._howl = (0, wk.countDecodesAs)(new Sk.Howl({
          src: [...(0, Xk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(Tk.b);
        (0, Tk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const ek = {
          stop: () => {
            var Ck;
            return null === (Ck = this.liveHowl()) || void 0 === Ck || Ck.stop(kk), ek
          },
          fade: (Ck, Xk, Sk) => {
            var Tk;
            return null === (Tk = this.liveHowl()) || void 0 === Tk || Tk.fade(Ck, Xk, Sk, kk), ek
          },
          rate: Ck => {
            var Xk;
            return null === (Xk = this.liveHowl()) || void 0 === Xk || Xk.rate(Ck, kk), ek
          },
          setRelativeVolume: Ck => {
            if (Ck > 1) throw new Error("Volume should be <= 1");
            const Xk = Vk.b.get("soundOnFromAd") ? Ck : 0,
              Sk = this.liveHowl();
            return Sk && (0, Tk.f)(Sk, Math.min(1, Xk * this._volumeMultiplier.getTotalMultipliedVal()), kk), ek
          }
        };
        return ek
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Tk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const xk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const ek of Object.values(this.stereoSounds)) ek.setGlobalVolume(kk)
        }))
      }
      play(kk, ek) {
        const Ck = this.loadSound(this.stereoSounds, kk).play();
        return Ck.setRelativeVolume(ek), Ck
      }
      preload(kk) {
        const ek = (0, Xk.m)(kk) ? [kk] : (0, Xk.r)(kk);
        if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Ck of ek) this.loadSound(this.stereoSounds, Ck)
      }
      preloadAtIdle(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
        const Ck = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Sk of Ck) this.idlePreloads.add(Sk);
        const Xk = this.idlePreloadGeneration;
        (0, dk.c)(Ck, {
          ...ek,
          ik: () => Xk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (ek) {
              return Promise.reject(ek)
            }
          }
        })
      }
      loadSound(kk, ek) {
        const Ck = kk[ek];
        if (Ck) return Ck;
        const Sk = this.makeSound(kk, ek);
        for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
          var Tk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Sk
      }
      makeSound(kk, ek) {
        (0, Kk.h)(ek);
        const Ck = new Pk(ek, Vk.b.get("soundVolume"));
        return kk[ek] = Ck, Ck
      }
      freeSoundsAfterGame() {
        (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);