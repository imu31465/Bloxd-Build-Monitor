export const id = 255;
export const ids = [255];
export const modules = {
  37830: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(3213);

    function HY(YY) {
      return YY === (0, lY.d)().YM ? (0, lY.d)().pM : YY
    }
  },
  37820: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      soundManager: () => cY,
      soundVolumes: () => PY
    });
    var lY = bY(12515),
      HY = bY(912),
      vY = bY(7544),
      qY = bY(12510),
      BY = bY(37822),
      VY = bY(37895),
      yY = bY(37830),
      pY = bY(457),
      ZY = bY.n(pY),
      fY = bY(3213),
      CY = bY(37887),
      oY = bY(18),
      FY = bY(16),
      xY = bY(37837),
      KY = bY(37839),
      eY = bY(37846),
      DY = bY(37855),
      GY = bY(37868),
      AY = bY(37873),
      LY = bY(37882);
    const mY = new Set(["note"]),
      PY = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const rY = {
      stop: () => rY,
      fade: () => rY,
      rate: () => rY,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rY,
      setPannerAttr: () => rY,
      setPosition: () => rY,
      setMuffle: () => rY
    };
    class jY {
      constructor(YY, QY) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new VY.f, this._volumeMultiplier.setMultiplierType("globalVolume", QY), this._howl = (0, BY.countDecodesAs)(new vY.Howl({
          src: [...(0, lY.s)(YY).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const QY = this._howl.play(qY.c);
        YY && this._howl.loop(!0, QY);
        let bY = 1;
        (0, qY.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), QY);
        const lY = {
          stop: () => {
            var YY;
            return null === (YY = this.liveHowl()) || void 0 === YY || YY.stop(QY), lY
          },
          fade: (YY, bY, HY) => {
            var vY;
            return null === (vY = this.liveHowl()) || void 0 === vY || vY.fade(YY, bY, HY, QY), lY
          },
          rate: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.rate(YY, QY), lY
          },
          stopsAtOnce: () => this._howl.playing(QY) && !this._howl._playLock,
          isAlive: () => {
            const YY = this._howl._soundById(QY);
            return !this._loadFailed && !!YY && !YY._ended
          },
          getDurationMs: () => this._howl._soundById(QY) ? 1e3 * this._howl.duration(QY) / this._howl.rate(QY) : 0,
          getVolume: () => bY * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => bY,
          setRelativeVolume: YY => {
            if (YY > 1) throw new Error("Volume should be <= 1");
            bY = FY.d.get("soundOnFromAd") ? YY : 0;
            const HY = this.liveHowl();
            return HY && (0, qY.d)(HY, Math.min(1, bY * this._volumeMultiplier.getTotalMultipliedVal()), QY), lY
          },
          setPannerAttr: YY => {
            let {
              coneInnerAngle: bY,
              coneOuterAngle: HY = 360,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            } = YY;
            return this._setPannerAttr({
              id: QY,
              coneInnerAngle: bY,
              coneOuterAngle: HY,
              coneOuterGain: vY,
              distanceModel: qY,
              maxDistance: BY,
              panningModel: VY,
              refDistance: yY,
              rolloffFactor: pY
            }), lY
          },
          setPosition: YY => {
            var bY;
            return null === (bY = this.liveHowl()) || void 0 === bY || bY.pos(YY[2], YY[1], YY[0], QY), lY
          },
          setMuffle: YY => {
            const bY = this.liveHowl();
            return bY && (0, LY.c)(bY, QY, YY), lY
          }
        };
        return lY
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, qY.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(YY) {
        this._volumeMultiplier.setMultiplierType("globalVolume", YY), this._howl.volume(YY)
      }
      _setPannerAttr(YY) {
        let {
          id: QY,
          coneInnerAngle: bY = 360,
          coneOuterAngle: lY = 360,
          coneOuterGain: HY = 0,
          distanceModel: vY = "inverse",
          maxDistance: qY = 1e3,
          panningModel: BY = "HRTF",
          refDistance: VY = CY.f,
          rolloffFactor: yY = 1
        } = YY;
        const pY = this.liveHowl();
        if (null === pY) return;
        pY.pannerAttr({
          coneOuterAngle: lY
        }, QY);
        const ZY = {
          coneInnerAngle: bY,
          coneOuterAngle: lY,
          coneOuterGain: HY,
          distanceModel: vY,
          maxDistance: qY,
          panningModel: BY,
          refDistance: VY,
          rolloffFactor: yY
        };
        pY.pannerAttr(ZY, QY)
      }
    }
    const cY = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xY.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, oY.n.subscribe("appManagerUpdated|soundVolume", (YY => {
          const QY = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const bY of QY) bY.setGlobalVolume(YY)
        }))
      }
      play(YY, QY) {
        var bY;
        let vY, qY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (bY = (0, fY.d)()) || void 0 === bY ? void 0 : bY.pM,
          BY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CY.c,
          VY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CY.f,
          pY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var oY;
        (0, fY.d)() ? vY = !!Array.isArray(qY) || (0, yY.d)(qY) !== (null === (oY = (0, fY.d)()) || void 0 === oY ? void 0 : oY.pM): vY = !1;
        const FY = (0, lY.k)(YY),
          KY = this.loadSound(vY ? this.spatialSounds : this.stereoSounds, YY);
        if (!vY) {
          const YY = KY.play(pY);
          return YY.setRelativeVolume(QY), YY
        }
        const eY = (0, fY.d)(),
          DY = Array.isArray(qY) ? qY : eY.Xw.PD(qY),
          GY = eY.Xw.PD(eY.pM);
        if (!DY || ZY().sqrDist(DY, GY) > BY * BY) return rY;
        let LY;
        if (!pY) {
          if (!this.spatialVoices.admit({
              group: mY.has(FY) ? null : (0, xY.j)(YY),
              loudness: (0, xY.g)(QY, ZY().GV(DY, GY), VY),
              startMs: performance.now(),
              getDurationMs: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.getDurationMs()) && void 0 !== YY ? YY : 0
              },
              isAlive: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.isAlive()) && void 0 !== YY && YY
              },
              canStop: () => {
                var YY, QY;
                return null !== (YY = null === (QY = LY) || void 0 === QY ? void 0 : QY.stopsAtOnce()) && void 0 !== YY && YY
              },
              stop: () => {
                var YY;
                null === (YY = LY) || void 0 === YY || YY.stop()
              }
            })) return rY
        }
        return LY = KY.play(pY), LY.setRelativeVolume(QY), LY.setPannerAttr({
          refDistance: VY
        }), LY.setPosition([DY[0], DY[1] + HY.f.Mf * HY.f.playerEyeToHeightRatio, DY[2]]), !pY && (0, AY.j)() && (0, AY.g)(FY, YY, DY[0] - GY[0], DY[2] - GY[2]), LY
      }
      preload(YY) {
        const QY = (0, lY.q)(YY) ? [YY] : (0, lY.w)(YY);
        if (0 === QY.length) throw new Error(`Invalid sound name ${YY} (no sound has it or starts with it)`);
        for (const bY of QY) this.loadSound(this.stereoSounds, bY)
      }
      preloadAtIdle(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DY.d;
        const bY = YY.filter((YY => !this.idlePreloads.has(YY)));
        for (const HY of bY) this.idlePreloads.add(HY);
        const lY = this.idlePreloadGeneration;
        (0, eY.e)(bY, {
          ...QY,
          iQ: () => lY !== this.idlePreloadGeneration,
          fetchFile: YY => {
            this.idlePreloads.delete(YY);
            try {
              return this.preload(YY), Promise.resolve()
            } catch (QY) {
              return Promise.reject(QY)
            }
          }
        })
      }
      loadSound(YY, QY) {
        const bY = YY[QY];
        if (bY) return bY;
        const HY = this.makeSound(YY, QY);
        for (const qY of null !== (vY = (0, lY.r)(QY)) && void 0 !== vY ? vY : []) {
          var vY;
          YY[qY] || this.makeSound(YY, qY)
        }
        return HY
      }
      makeSound(YY, QY) {
        (0, DY.e)(QY);
        const bY = new jY(QY, FY.d.get("soundVolume"));
        return YY[QY] = bY, bY
      }
      freeSoundsAfterGame() {
        (0, GY.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const YY of [this.stereoSounds, this.spatialSounds])
          for (const [QY, bY] of Object.entries(YY)) !KY.e.has((0, lY.k)(QY)) && bY.loaded() && (bY.unloadOnceIdle(), delete YY[QY])
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);