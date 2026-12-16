export const id = 274;
export const ids = [274];
export const modules = {
  38082: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw
    });
    var Fw = Uw(3381);

    function Dw(ww) {
      return ww === (0, Fw.f)().gC ? (0, Fw.f)().nC : ww
    }
  },
  38072: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      soundManager: () => Mw,
      soundVolumes: () => dw
    });
    var Fw = Uw(12782),
      Dw = Uw(958),
      uw = Uw(7858),
      jw = Uw(12773),
      pw = Uw(38075),
      ow = Uw(38136),
      Lw = Uw(38082),
      Kw = Uw(478),
      tw = Uw.n(Kw),
      ew = Uw(3381),
      Qw = Uw(38132),
      hw = Uw(25),
      Ew = Uw(18),
      Zw = Uw(38086),
      gw = Uw(38091),
      Ww = Uw(38096),
      nw = Uw(38098),
      sw = Uw(38113),
      aw = Uw(38115),
      Aw = Uw(38123);
    const lw = new Set(["note"]),
      dw = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Hw = {
      stop: () => Hw,
      fade: () => Hw,
      rate: () => Hw,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Hw,
      setPannerAttr: () => Hw,
      setPosition: () => Hw,
      setMuffle: () => Hw
    };
    class qw {
      constructor(ww, Pw) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ow.i, this._volumeMultiplier.setMultiplierType("globalVolume", Pw), this._howl = (0, pw.countDecodesAs)(new uw.Howl({
          src: [...(0, Fw.r)(ww).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Pw = this._howl.play(jw.c);
        ww && this._howl.loop(!0, Pw);
        let Uw = 1;
        (0, jw.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Pw);
        const Fw = {
          stop: () => {
            var ww;
            return null === (ww = this.liveHowl()) || void 0 === ww || ww.stop(Pw), Fw
          },
          fade: (ww, Uw, Dw) => {
            var uw;
            return null === (uw = this.liveHowl()) || void 0 === uw || uw.fade(ww, Uw, Dw, Pw), Fw
          },
          rate: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.rate(ww, Pw), Fw
          },
          stopsAtOnce: () => this._howl.playing(Pw) && !this._howl._playLock,
          isAlive: () => {
            const ww = this._howl._soundById(Pw);
            return !this._loadFailed && !!ww && !ww._ended
          },
          getDurationMs: () => this._howl._soundById(Pw) ? 1e3 * this._howl.duration(Pw) / this._howl.rate(Pw) : 0,
          getVolume: () => Uw * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Uw,
          setRelativeVolume: ww => {
            if (ww > 1) throw new Error("Volume should be <= 1");
            Uw = Ew.d.get("soundOnFromAd") ? ww : 0;
            const Dw = this.liveHowl();
            return Dw && (0, jw.g)(Dw, Math.min(1, Uw * this._volumeMultiplier.getTotalMultipliedVal()), Pw), Fw
          },
          setPannerAttr: ww => {
            let {
              coneInnerAngle: Uw,
              coneOuterAngle: Dw = 360,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            } = ww;
            return this._setPannerAttr({
              id: Pw,
              coneInnerAngle: Uw,
              coneOuterAngle: Dw,
              coneOuterGain: uw,
              distanceModel: jw,
              maxDistance: pw,
              panningModel: ow,
              refDistance: Lw,
              rolloffFactor: Kw
            }), Fw
          },
          setPosition: ww => {
            var Uw;
            return null === (Uw = this.liveHowl()) || void 0 === Uw || Uw.pos(ww[2], ww[1], ww[0], Pw), Fw
          },
          setMuffle: ww => {
            const Uw = this.liveHowl();
            return Uw && (0, Aw.b)(Uw, Pw, ww), Fw
          }
        };
        return Fw
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, jw.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ww) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ww), this._howl.volume(ww)
      }
      _setPannerAttr(ww) {
        let {
          id: Pw,
          coneInnerAngle: Uw = 360,
          coneOuterAngle: Fw = 360,
          coneOuterGain: Dw = 0,
          distanceModel: uw = "inverse",
          maxDistance: jw = 1e3,
          panningModel: pw = "HRTF",
          refDistance: ow = Qw.f,
          rolloffFactor: Lw = 1
        } = ww;
        const Kw = this.liveHowl();
        if (null === Kw) return;
        Kw.pannerAttr({
          coneOuterAngle: Fw
        }, Pw);
        const tw = {
          coneInnerAngle: Uw,
          coneOuterAngle: Fw,
          coneOuterGain: Dw,
          distanceModel: uw,
          maxDistance: jw,
          panningModel: pw,
          refDistance: ow,
          rolloffFactor: Lw
        };
        Kw.pannerAttr(tw, Pw)
      }
    }
    const Mw = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Zw.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, hw.l.subscribe("appManagerUpdated|soundVolume", (ww => {
          const Pw = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Uw of Pw) Uw.setGlobalVolume(ww)
        }))
      }
      play(ww, Pw) {
        var Uw;
        let uw, jw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Uw = (0, ew.f)()) || void 0 === Uw ? void 0 : Uw.nC,
          pw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qw.b,
          ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Qw.f,
          Kw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var hw;
        (0, ew.f)() ? uw = !!Array.isArray(jw) || (0, Lw.b)(jw) !== (null === (hw = (0, ew.f)()) || void 0 === hw ? void 0 : hw.nC): uw = !1;
        const Ew = (0, Fw.i)(ww),
          gw = this.loadSound(uw ? this.spatialSounds : this.stereoSounds, ww);
        if (!uw) {
          const ww = gw.play(Kw);
          return ww.setRelativeVolume(Pw), ww
        }
        const Ww = (0, ew.f)(),
          nw = Array.isArray(jw) ? jw : Ww.vY.pH(jw),
          sw = Ww.vY.pH(Ww.nC);
        if (!nw || tw().sqrDist(nw, sw) > pw * pw) return Hw;
        let Aw;
        if (!Kw) {
          if (!this.spatialVoices.admit({
              group: lw.has(Ew) ? null : (0, Zw.j)(ww),
              loudness: (0, Zw.g)(Pw, tw().rK(nw, sw), ow),
              startMs: performance.now(),
              getDurationMs: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.getDurationMs()) && void 0 !== ww ? ww : 0
              },
              isAlive: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.isAlive()) && void 0 !== ww && ww
              },
              canStop: () => {
                var ww, Pw;
                return null !== (ww = null === (Pw = Aw) || void 0 === Pw ? void 0 : Pw.stopsAtOnce()) && void 0 !== ww && ww
              },
              stop: () => {
                var ww;
                null === (ww = Aw) || void 0 === ww || ww.stop()
              }
            })) return Hw
        }
        return Aw = gw.play(Kw), Aw.setRelativeVolume(Pw), Aw.setPannerAttr({
          refDistance: ow
        }), Aw.setPosition([nw[0], nw[1] + Dw.h.FQ * Dw.h.playerEyeToHeightRatio, nw[2]]), !Kw && (0, aw.h)() && (0, aw.f)(Ew, ww, nw[0] - sw[0], nw[2] - sw[2]), Aw
      }
      preload(ww) {
        const Pw = (0, Fw.l)(ww) ? [ww] : (0, Fw.v)(ww);
        if (0 === Pw.length) throw new Error(`Invalid sound name ${ww} (no sound has it or starts with it)`);
        for (const Uw of Pw) this.loadSound(this.stereoSounds, Uw)
      }
      preloadAtIdle(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nw.e;
        const Uw = ww.filter((ww => !this.idlePreloads.has(ww)));
        for (const Dw of Uw) this.idlePreloads.add(Dw);
        const Fw = this.idlePreloadGeneration;
        (0, Ww.d)(Uw, {
          ...Pw,
          bP: () => Fw !== this.idlePreloadGeneration,
          fetchFile: ww => {
            this.idlePreloads.delete(ww);
            try {
              return this.preload(ww), Promise.resolve()
            } catch (Pw) {
              return Promise.reject(Pw)
            }
          }
        })
      }
      loadSound(ww, Pw) {
        const Uw = ww[Pw];
        if (Uw) return Uw;
        const Dw = this.makeSound(ww, Pw);
        for (const jw of null !== (uw = (0, Fw.o)(Pw)) && void 0 !== uw ? uw : []) {
          var uw;
          ww[jw] || this.makeSound(ww, jw)
        }
        return Dw
      }
      makeSound(ww, Pw) {
        (0, nw.g)(Pw);
        const Uw = new qw(Pw, Ew.d.get("soundVolume"));
        return ww[Pw] = Uw, Uw
      }
      freeSoundsAfterGame() {
        (0, sw.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ww of [this.stereoSounds, this.spatialSounds])
          for (const [Pw, Uw] of Object.entries(ww)) !gw.b.has((0, Fw.i)(Pw)) && Uw.loaded() && (Uw.unloadOnceIdle(), delete ww[Pw])
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);