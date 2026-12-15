export const id = 268;
export const ids = [268];
export const modules = {
  38043: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(3278);

    function sD(DD) {
      return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
    }
  },
  38034: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      soundManager: () => ZD,
      soundVolumes: () => ID
    });
    var kD = FD(12619),
      sD = FD(870),
      UD = FD(7616),
      xD = FD(12612),
      dD = FD(38040),
      uD = FD(38095),
      pD = FD(38043),
      zD = FD(439),
      jD = FD.n(zD),
      tD = FD(3278),
      eD = FD(38087),
      yD = FD(22),
      hD = FD(18),
      rD = FD(38047),
      GD = FD(38054),
      BD = FD(38059),
      LD = FD(38062),
      SD = FD(38075),
      fD = FD(38077),
      nD = FD(38084);
    const qD = new Set(["note"]),
      ID = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cD = {
      stop: () => cD,
      fade: () => cD,
      rate: () => cD,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cD,
      setPannerAttr: () => cD,
      setPosition: () => cD,
      setMuffle: () => cD
    };
    class CD {
      constructor(DD, JD) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new uD.f, this._volumeMultiplier.setMultiplierType("globalVolume", JD), this._howl = (0, dD.countDecodesAs)(new UD.Howl({
          src: [...(0, kD.z)(DD).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JD = this._howl.play(xD.c);
        DD && this._howl.loop(!0, JD);
        let FD = 1;
        (0, xD.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JD);
        const kD = {
          stop: () => {
            var DD;
            return null === (DD = this.liveHowl()) || void 0 === DD || DD.stop(JD), kD
          },
          fade: (DD, FD, sD) => {
            var UD;
            return null === (UD = this.liveHowl()) || void 0 === UD || UD.fade(DD, FD, sD, JD), kD
          },
          rate: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.rate(DD, JD), kD
          },
          stopsAtOnce: () => this._howl.playing(JD) && !this._howl._playLock,
          isAlive: () => {
            const DD = this._howl._soundById(JD);
            return !this._loadFailed && !!DD && !DD._ended
          },
          getDurationMs: () => this._howl._soundById(JD) ? 1e3 * this._howl.duration(JD) / this._howl.rate(JD) : 0,
          getVolume: () => FD * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => FD,
          setRelativeVolume: DD => {
            if (DD > 1) throw new Error("Volume should be <= 1");
            FD = hD.e.get("soundOnFromAd") ? DD : 0;
            const sD = this.liveHowl();
            return sD && (0, xD.e)(sD, Math.min(1, FD * this._volumeMultiplier.getTotalMultipliedVal()), JD), kD
          },
          setPannerAttr: DD => {
            let {
              coneInnerAngle: FD,
              coneOuterAngle: sD = 360,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            } = DD;
            return this._setPannerAttr({
              id: JD,
              coneInnerAngle: FD,
              coneOuterAngle: sD,
              coneOuterGain: UD,
              distanceModel: xD,
              maxDistance: dD,
              panningModel: uD,
              refDistance: pD,
              rolloffFactor: zD
            }), kD
          },
          setPosition: DD => {
            var FD;
            return null === (FD = this.liveHowl()) || void 0 === FD || FD.pos(DD[2], DD[1], DD[0], JD), kD
          },
          setMuffle: DD => {
            const FD = this.liveHowl();
            return FD && (0, nD.d)(FD, JD, DD), kD
          }
        };
        return kD
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xD.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(DD) {
        this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
      }
      _setPannerAttr(DD) {
        let {
          id: JD,
          coneInnerAngle: FD = 360,
          coneOuterAngle: kD = 360,
          coneOuterGain: sD = 0,
          distanceModel: UD = "inverse",
          maxDistance: xD = 1e3,
          panningModel: dD = "HRTF",
          refDistance: uD = eD.e,
          rolloffFactor: pD = 1
        } = DD;
        const zD = this.liveHowl();
        if (null === zD) return;
        zD.pannerAttr({
          coneOuterAngle: kD
        }, JD);
        const jD = {
          coneInnerAngle: FD,
          coneOuterAngle: kD,
          coneOuterGain: sD,
          distanceModel: UD,
          maxDistance: xD,
          panningModel: dD,
          refDistance: uD,
          rolloffFactor: pD
        };
        zD.pannerAttr(jD, JD)
      }
    }
    const ZD = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
          const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const FD of JD) FD.setGlobalVolume(DD)
        }))
      }
      play(DD, JD) {
        var FD;
        let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
          dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
          uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
          zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var yD;
        (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
        const hD = (0, kD.o)(DD),
          GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
        if (!UD) {
          const DD = GD.play(zD);
          return DD.setRelativeVolume(JD), DD
        }
        const BD = (0, tD.e)(),
          LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
          SD = BD.wZ.PB(BD.pY);
        if (!LD || jD().sqrDist(LD, SD) > dD * dD) return cD;
        let nD;
        if (!zD) {
          if (!this.spatialVoices.admit({
              group: qD.has(hD) ? null : (0, rD.j)(DD),
              loudness: (0, rD.g)(JD, jD().Dp(LD, SD), uD),
              startMs: performance.now(),
              getDurationMs: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.getDurationMs()) && void 0 !== DD ? DD : 0
              },
              isAlive: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.isAlive()) && void 0 !== DD && DD
              },
              canStop: () => {
                var DD, JD;
                return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.stopsAtOnce()) && void 0 !== DD && DD
              },
              stop: () => {
                var DD;
                null === (DD = nD) || void 0 === DD || DD.stop()
              }
            })) return cD
        }
        return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
          refDistance: uD
        }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
      }
      preload(DD) {
        const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
        if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
        for (const FD of JD) this.loadSound(this.stereoSounds, FD)
      }
      preloadAtIdle(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
        const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
        for (const sD of FD) this.idlePreloads.add(sD);
        const kD = this.idlePreloadGeneration;
        (0, BD.b)(FD, {
          ...JD,
          yD: () => kD !== this.idlePreloadGeneration,
          fetchFile: DD => {
            this.idlePreloads.delete(DD);
            try {
              return this.preload(DD), Promise.resolve()
            } catch (JD) {
              return Promise.reject(JD)
            }
          }
        })
      }
      loadSound(DD, JD) {
        const FD = DD[JD];
        if (FD) return FD;
        const sD = this.makeSound(DD, JD);
        for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
          var UD;
          DD[xD] || this.makeSound(DD, xD)
        }
        return sD
      }
      makeSound(DD, JD) {
        (0, LD.g)(JD);
        const FD = new CD(JD, hD.e.get("soundVolume"));
        return DD[JD] = FD, FD
      }
      freeSoundsAfterGame() {
        (0, SD.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const DD of [this.stereoSounds, this.spatialSounds])
          for (const [JD, FD] of Object.entries(DD)) !GD.c.has((0, kD.o)(JD)) && FD.loaded() && (FD.unloadOnceIdle(), delete DD[JD])
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);