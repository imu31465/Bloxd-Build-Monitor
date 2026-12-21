export const id = 278;
export const ids = [278];
export const modules = {
  38696: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(3354);

    function Yk(kk) {
      return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
    }
  },
  38685: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      soundManager: () => zk,
      soundVolumes: () => Kk
    });
    var rk = jk(13244),
      Yk = jk(933),
      Qk = jk(7872),
      wk = jk(13239),
      Tk = jk(38692),
      ck = jk(38761),
      yk = jk(38696),
      Uk = jk(484),
      Ak = jk.n(Uk),
      Ck = jk(3354),
      Ek = jk(38757),
      Gk = jk(29),
      Lk = jk(21),
      Dk = jk(38705),
      bk = jk(38711),
      Bk = jk(38715),
      Ik = jk(38724),
      dk = jk(38730),
      lk = jk(38736),
      Sk = jk(38745),
      qk = jk(38751);
    const nk = new Set(["note"]),
      Kk = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ak = {
      stop: () => ak,
      fade: () => ak,
      rate: () => ak,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ak,
      setPannerAttr: () => ak,
      setPosition: () => ak,
      setMuffle: () => ak
    };
    class pk {
      constructor(kk, Rk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
          src: [...(0, rk.u)(kk).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = this._howl.play(wk.d);
        kk && this._howl.loop(!0, Rk);
        let jk = 1;
        (0, wk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Rk);
        const rk = {
          stop: () => {
            var kk;
            return null === (kk = this.liveHowl()) || void 0 === kk || kk.stop(Rk), rk
          },
          fade: (kk, jk, Yk) => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.fade(kk, jk, Yk, Rk), rk
          },
          rate: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.rate(kk, Rk), rk
          },
          stopsAtOnce: () => this._howl.playing(Rk) && !this._howl._playLock,
          isAlive: () => {
            const kk = this._howl._soundById(Rk);
            return !this._loadFailed && !!kk && !kk._ended
          },
          getDurationMs: () => this._howl._soundById(Rk) ? 1e3 * this._howl.duration(Rk) / this._howl.rate(Rk) : 0,
          getVolume: () => jk * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => jk,
          setRelativeVolume: kk => {
            if (kk > 1) throw new Error("Volume should be <= 1");
            jk = Lk.c.get("soundOnFromAd") ? kk : 0;
            const Yk = this.liveHowl();
            return Yk && (0, wk.f)(Yk, Math.min(1, jk * this._volumeMultiplier.getTotalMultipliedVal()), Rk), rk
          },
          setPannerAttr: kk => {
            let {
              coneInnerAngle: jk,
              coneOuterAngle: Yk = 360,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            } = kk;
            return this._setPannerAttr({
              id: Rk,
              coneInnerAngle: jk,
              coneOuterAngle: Yk,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            }), rk
          },
          setPosition: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.pos(kk[2], kk[1], kk[0], Rk), rk
          },
          setMuffle: kk => {
            const jk = this.liveHowl();
            return jk && (0, qk.d)(jk, Rk, kk), rk
          }
        };
        return rk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, wk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
      _setPannerAttr(kk) {
        let {
          id: Rk,
          coneInnerAngle: jk = 360,
          coneOuterAngle: rk = 360,
          coneOuterGain: Yk = 0,
          distanceModel: Qk = "inverse",
          maxDistance: wk = 1e3,
          panningModel: Tk = "HRTF",
          refDistance: ck = Ek.g,
          rolloffFactor: yk = 1
        } = kk;
        const Uk = this.liveHowl();
        if (null === Uk) return;
        Uk.pannerAttr({
          coneOuterAngle: rk
        }, Rk);
        const Ak = {
          coneInnerAngle: jk,
          coneOuterAngle: rk,
          coneOuterGain: Yk,
          distanceModel: Qk,
          maxDistance: wk,
          panningModel: Tk,
          refDistance: ck,
          rolloffFactor: yk
        };
        Uk.pannerAttr(Ak, Rk)
      }
    }
    const zk = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Dk.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          const Rk = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const jk of Rk) jk.setGlobalVolume(kk)
        }))
      }
      play(kk, Rk) {
        var jk;
        let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
          Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ek.d,
          ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
          Uk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Gk;
        (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
        const Lk = (0, rk.l)(kk),
          bk = this.loadSound(Qk ? this.spatialSounds : this.stereoSounds, kk);
        if (!Qk) {
          const kk = bk.play(Uk);
          return kk.setRelativeVolume(Rk), kk
        }
        const Bk = (0, Ck.g)(),
          Ik = Array.isArray(wk) ? wk : Bk.jH.kS(wk),
          dk = Bk.jH.kS(Bk.yN);
        if (!Ik || Ak().sqrDist(Ik, dk) > Tk * Tk) return ak;
        let lk;
        if (!Uk) {
          if (!this.spatialVoices.admit({
              group: nk.has(Lk) ? null : (0, Dk.d)(kk),
              loudness: (0, Dk.c)(Rk, Ak().MT(Ik, dk), ck),
              startMs: performance.now(),
              getDurationMs: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.getDurationMs()) && void 0 !== kk ? kk : 0
              },
              isAlive: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.isAlive()) && void 0 !== kk && kk
              },
              canStop: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.stopsAtOnce()) && void 0 !== kk && kk
              },
              stop: () => {
                var kk;
                null === (kk = lk) || void 0 === kk || kk.stop()
              }
            })) return ak
        }
        return lk = bk.play(Uk), lk.setRelativeVolume(Rk), lk.setPannerAttr({
          refDistance: ck
        }), lk.setPosition([Ik[0], Ik[1] + Yk.e.yE * Yk.e.playerEyeToHeightRatio, Ik[2]]), !Uk && (0, Sk.h)() && (0, Sk.d)(Lk, kk, Ik[0] - dk[0], Ik[2] - dk[2]), lk
      }
      preload(kk) {
        const Rk = (0, rk.p)(kk) ? [kk] : (0, rk.x)(kk);
        if (0 === Rk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const jk of Rk) this.loadSound(this.stereoSounds, jk)
      }
      preloadAtIdle(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik.f;
        const jk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Yk of jk) this.idlePreloads.add(Yk);
        const rk = this.idlePreloadGeneration;
        (0, Bk.e)(jk, {
          ...Rk,
          ij: () => rk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (Rk) {
              return Promise.reject(Rk)
            }
          }
        })
      }
      loadSound(kk, Rk) {
        const jk = kk[Rk];
        if (jk) return jk;
        const Yk = this.makeSound(kk, Rk);
        for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
          var Qk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Yk
      }
      makeSound(kk, Rk) {
        (0, dk.b)(Rk);
        const jk = new pk(Rk, Lk.c.get("soundVolume"));
        return kk[Rk] = jk, jk
      }
      freeSoundsAfterGame() {
        (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const kk of [this.stereoSounds, this.spatialSounds])
          for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);