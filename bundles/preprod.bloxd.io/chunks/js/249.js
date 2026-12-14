export const id = 249;
export const ids = [249];
export const modules = {
  37048: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(3200);

    function yT(TT) {
      return TT === (0, dT.e)().ZC ? (0, dT.e)().wZ : TT
    }
  },
  37034: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      soundManager: () => bT,
      soundVolumes: () => XT
    });
    var dT = NT(12045),
      yT = NT(884),
      rT = NT(7311),
      xT = NT(12043),
      YT = NT(37039),
      GT = NT(37087),
      oT = NT(37048),
      VT = NT(443),
      hT = NT.n(VT),
      mT = NT(3200),
      WT = NT(37079),
      BT = NT(32),
      FT = NT(26),
      RT = NT(37052),
      ST = NT(37054),
      AT = NT(37056),
      DT = NT(37058),
      MT = NT(37073),
      uT = NT(37075),
      fT = NT(37077);
    const kT = new Set(["note"]),
      XT = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const UT = {
      stop: () => UT,
      fade: () => UT,
      rate: () => UT,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => UT,
      setPannerAttr: () => UT,
      setPosition: () => UT,
      setMuffle: () => UT
    };
    class lT {
      constructor(TT, wT) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new GT.h, this._volumeMultiplier.setMultiplierType("globalVolume", wT), this._howl = (0, YT.countDecodesAs)(new rT.Howl({
          src: [...(0, dT.q)(TT).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const wT = this._howl.play(xT.b);
        TT && this._howl.loop(!0, wT);
        let NT = 1;
        (0, xT.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), wT);
        const dT = {
          stop: () => {
            var TT;
            return null === (TT = this.liveHowl()) || void 0 === TT || TT.stop(wT), dT
          },
          fade: (TT, NT, yT) => {
            var rT;
            return null === (rT = this.liveHowl()) || void 0 === rT || rT.fade(TT, NT, yT, wT), dT
          },
          rate: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.rate(TT, wT), dT
          },
          stopsAtOnce: () => this._howl.playing(wT) && !this._howl._playLock,
          isAlive: () => {
            const TT = this._howl._soundById(wT);
            return !this._loadFailed && !!TT && !TT._ended
          },
          getDurationMs: () => this._howl._soundById(wT) ? 1e3 * this._howl.duration(wT) / this._howl.rate(wT) : 0,
          getVolume: () => NT * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => NT,
          setRelativeVolume: TT => {
            if (TT > 1) throw new Error("Volume should be <= 1");
            NT = FT.b.get("soundOnFromAd") ? TT : 0;
            const yT = this.liveHowl();
            return yT && (0, xT.f)(yT, Math.min(1, NT * this._volumeMultiplier.getTotalMultipliedVal()), wT), dT
          },
          setPannerAttr: TT => {
            let {
              coneInnerAngle: NT,
              coneOuterAngle: yT = 360,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            } = TT;
            return this._setPannerAttr({
              id: wT,
              coneInnerAngle: NT,
              coneOuterAngle: yT,
              coneOuterGain: rT,
              distanceModel: xT,
              maxDistance: YT,
              panningModel: GT,
              refDistance: oT,
              rolloffFactor: VT
            }), dT
          },
          setPosition: TT => {
            var NT;
            return null === (NT = this.liveHowl()) || void 0 === NT || NT.pos(TT[2], TT[1], TT[0], wT), dT
          },
          setMuffle: TT => {
            const NT = this.liveHowl();
            return NT && (0, fT.d)(NT, wT, TT), dT
          }
        };
        return dT
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, xT.h)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(TT) {
        this._volumeMultiplier.setMultiplierType("globalVolume", TT), this._howl.volume(TT)
      }
      _setPannerAttr(TT) {
        let {
          id: wT,
          coneInnerAngle: NT = 360,
          coneOuterAngle: dT = 360,
          coneOuterGain: yT = 0,
          distanceModel: rT = "inverse",
          maxDistance: xT = 1e3,
          panningModel: YT = "HRTF",
          refDistance: GT = WT.d,
          rolloffFactor: oT = 1
        } = TT;
        const VT = this.liveHowl();
        if (null === VT) return;
        VT.pannerAttr({
          coneOuterAngle: dT
        }, wT);
        const hT = {
          coneInnerAngle: NT,
          coneOuterAngle: dT,
          coneOuterGain: yT,
          distanceModel: rT,
          maxDistance: xT,
          panningModel: YT,
          refDistance: GT,
          rolloffFactor: oT
        };
        VT.pannerAttr(hT, wT)
      }
    }
    const bT = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new RT.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, BT.h.subscribe("appManagerUpdated|soundVolume", (TT => {
          const wT = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const NT of wT) NT.setGlobalVolume(TT)
        }))
      }
      play(TT, wT) {
        var NT;
        let rT, xT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (NT = (0, mT.e)()) || void 0 === NT ? void 0 : NT.wZ,
          YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WT.c,
          GT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WT.d,
          VT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var BT;
        (0, mT.e)() ? rT = !!Array.isArray(xT) || (0, oT.b)(xT) !== (null === (BT = (0, mT.e)()) || void 0 === BT ? void 0 : BT.wZ): rT = !1;
        const FT = (0, dT.k)(TT),
          ST = this.loadSound(rT ? this.spatialSounds : this.stereoSounds, TT);
        if (!rT) {
          const TT = ST.play(VT);
          return TT.setRelativeVolume(wT), TT
        }
        const AT = (0, mT.e)(),
          DT = Array.isArray(xT) ? xT : AT.lK.XM(xT),
          MT = AT.lK.XM(AT.wZ);
        if (!DT || hT().sqrDist(DT, MT) > YT * YT) return UT;
        let fT;
        if (!VT) {
          if (!this.spatialVoices.admit({
              group: kT.has(FT) ? null : (0, RT.m)(TT),
              loudness: (0, RT.i)(wT, hT().gx(DT, MT), GT),
              startMs: performance.now(),
              getDurationMs: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.getDurationMs()) && void 0 !== TT ? TT : 0
              },
              isAlive: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.isAlive()) && void 0 !== TT && TT
              },
              canStop: () => {
                var TT, wT;
                return null !== (TT = null === (wT = fT) || void 0 === wT ? void 0 : wT.stopsAtOnce()) && void 0 !== TT && TT
              },
              stop: () => {
                var TT;
                null === (TT = fT) || void 0 === TT || TT.stop()
              }
            })) return UT
        }
        return fT = ST.play(VT), fT.setRelativeVolume(wT), fT.setPannerAttr({
          refDistance: GT
        }), fT.setPosition([DT[0], DT[1] + yT.e.FW * yT.e.playerEyeToHeightRatio, DT[2]]), !VT && (0, uT.i)() && (0, uT.f)(FT, TT, DT[0] - MT[0], DT[2] - MT[2]), fT
      }
      preload(TT) {
        const wT = (0, dT.n)(TT) ? [TT] : (0, dT.r)(TT);
        if (0 === wT.length) throw new Error(`Invalid sound name ${TT} (no sound has it or starts with it)`);
        for (const NT of wT) this.loadSound(this.stereoSounds, NT)
      }
      preloadAtIdle(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DT.c;
        const NT = TT.filter((TT => !this.idlePreloads.has(TT)));
        for (const yT of NT) this.idlePreloads.add(yT);
        const dT = this.idlePreloadGeneration;
        (0, AT.b)(NT, {
          ...wT,
          Vd: () => dT !== this.idlePreloadGeneration,
          fetchFile: TT => {
            this.idlePreloads.delete(TT);
            try {
              return this.preload(TT), Promise.resolve()
            } catch (wT) {
              return Promise.reject(wT)
            }
          }
        })
      }
      loadSound(TT, wT) {
        const NT = TT[wT];
        if (NT) return NT;
        const yT = this.makeSound(TT, wT);
        for (const xT of null !== (rT = (0, dT.o)(wT)) && void 0 !== rT ? rT : []) {
          var rT;
          TT[xT] || this.makeSound(TT, xT)
        }
        return yT
      }
      makeSound(TT, wT) {
        (0, DT.f)(wT);
        const NT = new lT(wT, FT.b.get("soundVolume"));
        return TT[wT] = NT, NT
      }
      freeSoundsAfterGame() {
        (0, MT.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const TT of [this.stereoSounds, this.spatialSounds])
          for (const [wT, NT] of Object.entries(TT)) !ST.b.has((0, dT.k)(wT)) && NT.loaded() && (NT.unloadOnceIdle(), delete TT[wT])
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);