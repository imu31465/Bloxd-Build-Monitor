export const id = 255;
export const ids = [255];
export const modules = {
  37513: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(3154);

    function LO(OO) {
      return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
    }
  },
  37505: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      soundManager: () => JO,
      soundVolumes: () => GO
    });
    var kO = EO(12277),
      LO = EO(809),
      zO = EO(7338),
      nO = EO(12273),
      dO = EO(37510),
      BO = EO(37571),
      HO = EO(37513),
      QO = EO(412),
      hO = EO.n(QO),
      VO = EO(3154),
      tO = EO(37566),
      gO = EO(24),
      wO = EO(21),
      bO = EO(37517),
      DO = EO(37520),
      UO = EO(37528),
      RO = EO(37535),
      KO = EO(37546),
      cO = EO(37552),
      FO = EO(37559);
    const fO = new Set(["note"]),
      GO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ZO = {
      stop: () => ZO,
      fade: () => ZO,
      rate: () => ZO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ZO,
      setPannerAttr: () => ZO,
      setPosition: () => ZO,
      setMuffle: () => ZO
    };
    class vO {
      constructor(OO, yO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new BO.i, this._volumeMultiplier.setMultiplierType("globalVolume", yO), this._howl = (0, dO.countDecodesAs)(new zO.Howl({
          src: [...(0, kO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = this._howl.play(nO.e);
        OO && this._howl.loop(!0, yO);
        let EO = 1;
        (0, nO.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), yO);
        const kO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(yO), kO
          },
          fade: (OO, EO, LO) => {
            var zO;
            return null === (zO = this.liveHowl()) || void 0 === zO || zO.fade(OO, EO, LO, yO), kO
          },
          rate: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.rate(OO, yO), kO
          },
          stopsAtOnce: () => this._howl.playing(yO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(yO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(yO) ? 1e3 * this._howl.duration(yO) / this._howl.rate(yO) : 0,
          getVolume: () => EO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => EO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            EO = wO.e.get("soundOnFromAd") ? OO : 0;
            const LO = this.liveHowl();
            return LO && (0, nO.g)(LO, Math.min(1, EO * this._volumeMultiplier.getTotalMultipliedVal()), yO), kO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: EO,
              coneOuterAngle: LO = 360,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: yO,
              coneInnerAngle: EO,
              coneOuterAngle: LO,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            }), kO
          },
          setPosition: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.pos(OO[2], OO[1], OO[0], yO), kO
          },
          setMuffle: OO => {
            const EO = this.liveHowl();
            return EO && (0, FO.b)(EO, yO, OO), kO
          }
        };
        return kO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, nO.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: yO,
          coneInnerAngle: EO = 360,
          coneOuterAngle: kO = 360,
          coneOuterGain: LO = 0,
          distanceModel: zO = "inverse",
          maxDistance: nO = 1e3,
          panningModel: dO = "HRTF",
          refDistance: BO = tO.e,
          rolloffFactor: HO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: kO
        }, yO);
        const hO = {
          coneInnerAngle: EO,
          coneOuterAngle: kO,
          coneOuterGain: LO,
          distanceModel: zO,
          maxDistance: nO,
          panningModel: dO,
          refDistance: BO,
          rolloffFactor: HO
        };
        QO.pannerAttr(hO, yO)
      }
    }
    const JO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new bO.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, gO.l.subscribe("appManagerUpdated|soundVolume", (OO => {
          const yO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const EO of yO) EO.setGlobalVolume(OO)
        }))
      }
      play(OO, yO) {
        var EO;
        let zO, nO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (EO = (0, VO.h)()) || void 0 === EO ? void 0 : EO.Nx,
          dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tO.b,
          BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tO.e,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var gO;
        (0, VO.h)() ? zO = !!Array.isArray(nO) || (0, HO.d)(nO) !== (null === (gO = (0, VO.h)()) || void 0 === gO ? void 0 : gO.Nx): zO = !1;
        const wO = (0, kO.n)(OO),
          DO = this.loadSound(zO ? this.spatialSounds : this.stereoSounds, OO);
        if (!zO) {
          const OO = DO.play(QO);
          return OO.setRelativeVolume(yO), OO
        }
        const UO = (0, VO.h)(),
          RO = Array.isArray(nO) ? nO : UO.WG.oR(nO),
          KO = UO.WG.oR(UO.Nx);
        if (!RO || hO().sqrDist(RO, KO) > dO * dO) return ZO;
        let FO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: fO.has(wO) ? null : (0, bO.i)(OO),
              loudness: (0, bO.f)(yO, hO().qB(RO, KO), BO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = FO) || void 0 === OO || OO.stop()
              }
            })) return ZO
        }
        return FO = DO.play(QO), FO.setRelativeVolume(yO), FO.setPannerAttr({
          refDistance: BO
        }), FO.setPosition([RO[0], RO[1] + LO.i.Ot * LO.i.playerEyeToHeightRatio, RO[2]]), !QO && (0, cO.g)() && (0, cO.e)(wO, OO, RO[0] - KO[0], RO[2] - KO[2]), FO
      }
      preload(OO) {
        const yO = (0, kO.r)(OO) ? [OO] : (0, kO.y)(OO);
        if (0 === yO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const EO of yO) this.loadSound(this.stereoSounds, EO)
      }
      preloadAtIdle(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO.c;
        const EO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const LO of EO) this.idlePreloads.add(LO);
        const kO = this.idlePreloadGeneration;
        (0, UO.d)(EO, {
          ...yO,
          xy: () => kO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (yO) {
              return Promise.reject(yO)
            }
          }
        })
      }
      loadSound(OO, yO) {
        const EO = OO[yO];
        if (EO) return EO;
        const LO = this.makeSound(OO, yO);
        for (const nO of null !== (zO = (0, kO.t)(yO)) && void 0 !== zO ? zO : []) {
          var zO;
          OO[nO] || this.makeSound(OO, nO)
        }
        return LO
      }
      makeSound(OO, yO) {
        (0, RO.g)(yO);
        const EO = new vO(yO, wO.e.get("soundVolume"));
        return OO[yO] = EO, EO
      }
      freeSoundsAfterGame() {
        (0, KO.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [yO, EO] of Object.entries(OO)) !DO.b.has((0, kO.n)(yO)) && EO.loaded() && (EO.unloadOnceIdle(), delete OO[yO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);