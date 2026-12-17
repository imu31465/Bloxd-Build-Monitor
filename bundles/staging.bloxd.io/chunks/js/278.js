export const id = 278;
export const ids = [278];
export const modules = {
  38943: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(3454);

    function FU(UU) {
      return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
    }
  },
  38931: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      soundManager: () => XU,
      soundVolumes: () => SU
    });
    var nU = eU(13544),
      FU = eU(938),
      OU = eU(8051),
      pU = eU(13538),
      KU = eU(38939),
      TU = eU(38993),
      wU = eU(38943),
      qU = eU(486),
      uU = eU.n(qU),
      AU = eU(3454),
      lU = eU(38984),
      JU = eU(22),
      WU = eU(15),
      aU = eU(38947),
      zU = eU(38949),
      fU = eU(38957),
      tU = eU(38959),
      HU = eU(38969),
      DU = eU(38974),
      RU = eU(38980);
    const LU = new Set(["note"]),
      SU = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cU = {
      stop: () => cU,
      fade: () => cU,
      rate: () => cU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cU,
      setPannerAttr: () => cU,
      setPosition: () => cU,
      setMuffle: () => cU
    };
    class NU {
      constructor(UU, jU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
          src: [...(0, nU.r)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = this._howl.play(pU.b);
        UU && this._howl.loop(!0, jU);
        let eU = 1;
        (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
        const nU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(jU), nU
          },
          fade: (UU, eU, FU) => {
            var OU;
            return null === (OU = this.liveHowl()) || void 0 === OU || OU.fade(UU, eU, FU, jU), nU
          },
          rate: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.rate(UU, jU), nU
          },
          stopsAtOnce: () => this._howl.playing(jU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(jU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(jU) ? 1e3 * this._howl.duration(jU) / this._howl.rate(jU) : 0,
          getVolume: () => eU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => eU,
          setRelativeVolume: UU => {
            if (UU > 1) throw new Error("Volume should be <= 1");
            eU = WU.e.get("soundOnFromAd") ? UU : 0;
            const FU = this.liveHowl();
            return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: eU,
              coneOuterAngle: FU = 360,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            } = UU;
            return this._setPannerAttr({
              id: jU,
              coneInnerAngle: eU,
              coneOuterAngle: FU,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            }), nU
          },
          setPosition: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.pos(UU[2], UU[1], UU[0], jU), nU
          },
          setMuffle: UU => {
            const eU = this.liveHowl();
            return eU && (0, RU.c)(eU, jU, UU), nU
          }
        };
        return nU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, pU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: jU,
          coneInnerAngle: eU = 360,
          coneOuterAngle: nU = 360,
          coneOuterGain: FU = 0,
          distanceModel: OU = "inverse",
          maxDistance: pU = 1e3,
          panningModel: KU = "HRTF",
          refDistance: TU = lU.e,
          rolloffFactor: wU = 1
        } = UU;
        const qU = this.liveHowl();
        if (null === qU) return;
        qU.pannerAttr({
          coneOuterAngle: nU
        }, jU);
        const uU = {
          coneInnerAngle: eU,
          coneOuterAngle: nU,
          coneOuterGain: FU,
          distanceModel: OU,
          maxDistance: pU,
          panningModel: KU,
          refDistance: TU,
          rolloffFactor: wU
        };
        qU.pannerAttr(uU, jU)
      }
    }
    const XU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
          const jU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const eU of jU) eU.setGlobalVolume(UU)
        }))
      }
      play(UU, jU) {
        var eU;
        let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
          KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
          TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
          qU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var JU;
        (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
        const WU = (0, nU.j)(UU),
          zU = this.loadSound(OU ? this.spatialSounds : this.stereoSounds, UU);
        if (!OU) {
          const UU = zU.play(qU);
          return UU.setRelativeVolume(jU), UU
        }
        const fU = (0, AU.h)(),
          tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
          HU = fU.OE.jR(fU.rG);
        if (!tU || uU().sqrDist(tU, HU) > KU * KU) return cU;
        let RU;
        if (!qU) {
          if (!this.spatialVoices.admit({
              group: LU.has(WU) ? null : (0, aU.h)(UU),
              loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = RU) || void 0 === UU || UU.stop()
              }
            })) return cU
        }
        return RU = zU.play(qU), RU.setRelativeVolume(jU), RU.setPannerAttr({
          refDistance: TU
        }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
      }
      preload(UU) {
        const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
        if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const eU of jU) this.loadSound(this.stereoSounds, eU)
      }
      preloadAtIdle(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
        const eU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const FU of eU) this.idlePreloads.add(FU);
        const nU = this.idlePreloadGeneration;
        (0, fU.b)(eU, {
          ...jU,
          ZU: () => nU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (jU) {
              return Promise.reject(jU)
            }
          }
        })
      }
      loadSound(UU, jU) {
        const eU = UU[jU];
        if (eU) return eU;
        const FU = this.makeSound(UU, jU);
        for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
          var OU;
          UU[pU] || this.makeSound(UU, pU)
        }
        return FU
      }
      makeSound(UU, jU) {
        (0, tU.i)(jU);
        const eU = new NU(jU, WU.e.get("soundVolume"));
        return UU[jU] = eU, eU
      }
      freeSoundsAfterGame() {
        (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);