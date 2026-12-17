export const id = 278;
export const ids = [278];
export const modules = {
  38531: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(3320);

    function SO(OO) {
      return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
    }
  },
  38521: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      soundManager: () => jO,
      soundVolumes: () => sO
    });
    var TO = MO(13260),
      SO = MO(861),
      HO = MO(7799),
      IO = MO(13258),
      uO = MO(38528),
      kO = MO(38587),
      aO = MO(38531),
      QO = MO(398),
      LO = MO.n(QO),
      gO = MO(3320),
      zO = MO(38582),
      EO = MO(18),
      PO = MO(13),
      xO = MO(38538),
      XO = MO(38543),
      pO = MO(38551),
      wO = MO(38559),
      CO = MO(38565),
      ZO = MO(38572),
      KO = MO(38579);
    const UO = new Set(["note"]),
      sO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const AO = {
      stop: () => AO,
      fade: () => AO,
      rate: () => AO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => AO,
      setPannerAttr: () => AO,
      setPosition: () => AO,
      setMuffle: () => AO
    };
    class RO {
      constructor(OO, DO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
          src: [...(0, TO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DO = this._howl.play(IO.e);
        OO && this._howl.loop(!0, DO);
        let MO = 1;
        (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
        const TO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(DO), TO
          },
          fade: (OO, MO, SO) => {
            var HO;
            return null === (HO = this.liveHowl()) || void 0 === HO || HO.fade(OO, MO, SO, DO), TO
          },
          rate: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.rate(OO, DO), TO
          },
          stopsAtOnce: () => this._howl.playing(DO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(DO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(DO) ? 1e3 * this._howl.duration(DO) / this._howl.rate(DO) : 0,
          getVolume: () => MO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => MO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            MO = PO.e.get("soundOnFromAd") ? OO : 0;
            const SO = this.liveHowl();
            return SO && (0, IO.h)(SO, Math.min(1, MO * this._volumeMultiplier.getTotalMultipliedVal()), DO), TO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: MO,
              coneOuterAngle: SO = 360,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: DO,
              coneInnerAngle: MO,
              coneOuterAngle: SO,
              coneOuterGain: HO,
              distanceModel: IO,
              maxDistance: uO,
              panningModel: kO,
              refDistance: aO,
              rolloffFactor: QO
            }), TO
          },
          setPosition: OO => {
            var MO;
            return null === (MO = this.liveHowl()) || void 0 === MO || MO.pos(OO[2], OO[1], OO[0], DO), TO
          },
          setMuffle: OO => {
            const MO = this.liveHowl();
            return MO && (0, KO.e)(MO, DO, OO), TO
          }
        };
        return TO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, IO.k)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: DO,
          coneInnerAngle: MO = 360,
          coneOuterAngle: TO = 360,
          coneOuterGain: SO = 0,
          distanceModel: HO = "inverse",
          maxDistance: IO = 1e3,
          panningModel: uO = "HRTF",
          refDistance: kO = zO.h,
          rolloffFactor: aO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: TO
        }, DO);
        const LO = {
          coneInnerAngle: MO,
          coneOuterAngle: TO,
          coneOuterGain: SO,
          distanceModel: HO,
          maxDistance: IO,
          panningModel: uO,
          refDistance: kO,
          rolloffFactor: aO
        };
        QO.pannerAttr(LO, DO)
      }
    }
    const jO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
          const DO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const MO of DO) MO.setGlobalVolume(OO)
        }))
      }
      play(OO, DO) {
        var MO;
        let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
          uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
          kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var EO;
        (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
        const PO = (0, TO.o)(OO),
          XO = this.loadSound(HO ? this.spatialSounds : this.stereoSounds, OO);
        if (!HO) {
          const OO = XO.play(QO);
          return OO.setRelativeVolume(DO), OO
        }
        const pO = (0, gO.f)(),
          wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
          CO = pO.pU.gC(pO.wW);
        if (!wO || LO().sqrDist(wO, CO) > uO * uO) return AO;
        let KO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: UO.has(PO) ? null : (0, xO.j)(OO),
              loudness: (0, xO.g)(DO, LO().KQ(wO, CO), kO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, DO;
                return null !== (OO = null === (DO = KO) || void 0 === DO ? void 0 : DO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = KO) || void 0 === OO || OO.stop()
              }
            })) return AO
        }
        return KO = XO.play(QO), KO.setRelativeVolume(DO), KO.setPannerAttr({
          refDistance: kO
        }), KO.setPosition([wO[0], wO[1] + SO.g.mg * SO.g.playerEyeToHeightRatio, wO[2]]), !QO && (0, ZO.j)() && (0, ZO.f)(PO, OO, wO[0] - CO[0], wO[2] - CO[2]), KO
      }
      preload(OO) {
        const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
        if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const MO of DO) this.loadSound(this.stereoSounds, MO)
      }
      preloadAtIdle(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
        const MO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const SO of MO) this.idlePreloads.add(SO);
        const TO = this.idlePreloadGeneration;
        (0, pO.e)(MO, {
          ...DO,
          WO: () => TO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (DO) {
              return Promise.reject(DO)
            }
          }
        })
      }
      loadSound(OO, DO) {
        const MO = OO[DO];
        if (MO) return MO;
        const SO = this.makeSound(OO, DO);
        for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
          var HO;
          OO[IO] || this.makeSound(OO, IO)
        }
        return SO
      }
      makeSound(OO, DO) {
        (0, wO.e)(DO);
        const MO = new RO(DO, PO.e.get("soundVolume"));
        return OO[DO] = MO, MO
      }
      freeSoundsAfterGame() {
        (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);