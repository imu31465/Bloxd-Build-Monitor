export const id = 130;
export const ids = [127, 129, 130];
export const modules = {
  37039: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      countDecodesAs: () => hT,
      decodedAudio: () => mT
    });
    var dT = NT(5598),
      yT = NT(7311);
    const rT = yT.Howler,
      xT = new Map;
    let YT = 0;
    const GT = {
        song: 0,
        sound: 0
      },
      oT = new WeakMap,
      VT = new WeakSet;

    function hT(TT, wT) {
      return oT.set(TT, wT), TT
    }

    function mT() {
      return {
        bytes: YT,
        songsDecoded: GT.song,
        soundsDecoded: GT.sound
      }
    }

    function WT(TT) {
      if (VT.has(TT)) return;
      VT.add(TT);
      const wT = 1 === TT.decodeAudioData.length,
        NT = TT.decodeAudioData.bind(TT);
      TT.decodeAudioData = (TT, dT, yT) => {
        const VT = TT => {
          const wT = rT._howls.filter((TT => "loaded" !== TT._state));
          try {
            null === dT || void 0 === dT || dT(TT)
          } finally {
            const NT = wT.find((TT => "loaded" === TT._state));
            void 0 !== NT && "string" === typeof NT._src && function(TT, wT, NT) {
              var dT;
              YT += NT - (null !== (dT = xT.get(wT)) && void 0 !== dT ? dT : 0), xT.set(wT, NT);
              const yT = oT.get(TT);
              void 0 !== yT && GT[yT]++
            }(NT, NT._src, TT.length * TT.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return TT
        };
        if (!wT) return NT(TT, VT, yT);
        const hT = NT(TT).then(VT);
        return hT.catch((TT => {
          null === yT || void 0 === yT || yT(TT)
        })), hT
      }
    }(0, dT.g)(mT);
    const BT = yT.Howl.prototype,
      FT = BT.init;
    BT.init = function(TT) {
      return yT.Howler.volume(), rT.ctx && WT(rT.ctx), FT.call(this, TT)
    };
    const RT = BT.unload;
    BT.unload = function() {
      const TT = this._src,
        wT = RT.call(this);
      if ("string" !== typeof TT) return wT;
      const NT = xT.get(TT);
      return void 0 !== NT && function(TT) {
        return !rT._howls.some((wT => wT._src === TT || "string" === typeof wT._src && TT.indexOf(wT._src) >= 0))
      }(TT) && (xT.delete(TT), YT -= NT), wT
    }
  },
  37067: (TT, wT, NT) => {
    async function dT(TT) {
      const wT = await fetch(TT, {
        priority: "low"
      });
      if (!wT.ok) throw new Error(`Fetching ${TT} failed: HTTP ${wT.status}`);
      const NT = wT.body.getReader();
      for (; !(await NT.read()).done;);
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  7311: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      Howl: () => yT.Howl,
      Howler: () => yT.Howler,
      howlerOutput: () => GT,
      howlerResumed: () => kT,
      musicOutput: () => MT,
      readyAudioContext: () => UT,
      resumeHowler: () => fT,
      whenAudioOutput: () => RT
    });
    var dT, yT = NT(7314),
      rT = NT(5962),
      xT = NT(6704);
    const YT = yT.Howler,
      GT = YT;

    function oT() {
      var TT, wT;
      if (YT.ctx || !YT.usingWebAudio || "undefined" === typeof AudioContext || !(0, xT.j)()) return;
      const NT = navigator.audioSession;
      let dT;
      "auto" === (null === NT || void 0 === NT ? void 0 : NT.type) && (NT.type = "ambient");
      try {
        dT = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const yT = dT.createGain();
      yT.gain.setValueAtTime(YT._muted ? 0 : null !== (TT = YT._volume) && void 0 !== TT ? TT : 1, dT.currentTime), yT.connect(dT.destination), YT.ctx = dT, YT.masterGain = yT, null === (wT = YT._setup) || void 0 === wT || wT.call(YT)
    }
    YT._mobileUnloaded = !0;
    const VT = YT.volume.bind(yT.Howler);
    YT.volume = function() {
      return oT(), VT(...arguments)
    };
    const hT = YT.mute.bind(yT.Howler);
    YT.mute = TT => (oT(), hT(TT));
    const mT = yT.Howl.prototype,
      WT = mT.init;
    mT.init = function(TT) {
      return oT(), WT.call(this, TT)
    };
    let BT = [];
    const FT = YT._setup;

    function RT(TT) {
      YT.ctx && YT.masterGain ? TT() : BT.push(TT)
    }

    function ST() {
      for (; YT._html5AudioPool.length < YT.html5PoolSize;) {
        const TT = new Audio;
        TT._unlocked = !0, YT._releaseHtml5Audio(TT)
      }
      for (const wT of YT._howls)
        if (!wT._webAudio)
          for (const NT of wT._getSoundIds()) {
            var TT;
            const dT = null === (TT = wT._soundById(NT)) || void 0 === TT ? void 0 : TT._node;
            dT && !dT._unlocked && (dT._unlocked = !0, dT.load())
          }
    }
    YT._setup = function() {
      if (null === FT || void 0 === FT || FT.call(this), YT.ctx && YT.masterGain && BT.length > 0) {
        const wT = BT;
        BT = [];
        for (const NT of wT) try {
          NT()
        } catch (TT) {
          console.error("Audio output waiter failed", TT)
        }
      }
    }, (0, xT.j)() && (YT._unlockAudio = () => {
      const TT = YT.ctx;
      if (YT._audioUnlocked || !TT) return;
      YT.autoUnlock = !1;
      const wT = TT.createBuffer(1, 1, 22050);
      YT._scratchBuffer = wT;
      const NT = new AbortController;
      let dT = "afterPaint";
      const yT = () => {
          var dT;
          if (YT._audioUnlocked) return;
          null === (dT = YT._autoResume) || void 0 === dT || dT.call(YT);
          const yT = TT.createBufferSource();
          yT.buffer = wT, yT.connect(TT.destination), yT.start(0), TT.resume().catch((() => {})), yT.onended = () => {
            yT.disconnect(0), YT._audioUnlocked = !0, NT.abort();
            for (const TT of YT._howls) TT._emit("unlock")
          }
        },
        GT = () => {
          ST(), yT()
        },
        oT = wT => {
          if (ST(), "inTap" === dT) {
            if ("running" === TT.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), yT()
          } else "afterPaint" === dT && (dT = "queued", (0, rT.e)(wT.timeStamp, (() => {
            dT = "inTap", yT()
          })))
        };
      for (const rT of ["touchstart", "touchend"]) document.addEventListener(rT, GT, {
        capture: !0,
        signal: NT.signal
      });
      for (const rT of xT.c) document.addEventListener(rT, oT, {
        capture: !0,
        signal: NT.signal
      })
    });
    let AT = 0;
    const DT = null === (dT = YT._autoSuspend) || void 0 === dT ? void 0 : dT.bind(yT.Howler);

    function MT() {
      UT();
      const {
        ctx: TT,
        masterGain: wT
      } = YT;
      return TT && wT ? {
        ctx: TT,
        destination: wT,
        holdAwake: TT => {
          var wT, NT;
          (AT += TT ? 1 : -1, TT) ? null === (wT = YT._autoResume) || void 0 === wT || wT.call(YT): null === (NT = YT._autoSuspend) || void 0 === NT || NT.call(YT)
        },
        sleep: () => {
          var wT;
          if (AT > 0 || "suspending" === YT.state || "running" !== TT.state) return;
          uT(), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT);
          const NT = YT._suspendTimer;
          if (null === NT || void 0 === NT) return;
          clearTimeout(NT), YT._suspendTimer = null, YT.state = "suspending";
          const dT = () => {
            var TT, wT;
            (YT.state = "suspended", YT._resumeAfterSuspend) && (delete YT._resumeAfterSuspend, null === (TT = YT._autoResume) || void 0 === TT || TT.call(YT), null === (wT = YT._autoSuspend) || void 0 === wT || wT.call(YT))
          };
          TT.suspend().then(dT, dT)
        },
        wake: fT
      } : null
    }

    function uT() {
      YT._suspendTimer && (clearTimeout(YT._suspendTimer), YT._suspendTimer = null)
    }

    function fT() {
      const TT = YT.ctx;
      if (TT && "running" !== TT.state) {
        if ("suspending" === YT.state) return YT._resumeAfterSuspend = !0, void TT.resume().catch((() => {}));
        uT(), TT.resume().then(XT, (() => {}))
      }
    }

    function kT() {
      "suspending" !== YT.state ? XT() : YT._resumeAfterSuspend = !0
    }

    function XT() {
      var TT;
      YT.state = "running";
      for (const wT of YT._howls) wT._emit("resume");
      null === (TT = YT._autoSuspend) || void 0 === TT || TT.call(YT)
    }

    function UT() {
      var TT;
      (YT.volume(), YT.ctx && YT.autoUnlock) && (null === (TT = YT._unlockAudio) || void 0 === TT || TT.call(YT))
    }
    DT && (YT._autoSuspend = () => AT > 0 ? yT.Howler : DT()), Promise.all([NT.e(239), NT.e(238)]).then((() => NT(12041))).catch((TT => {
      console.error("Button click sound failed to load", TT)
    }))
  },
  37056: (TT, wT, NT) => {
    function dT(TT, wT) {
      let {
        afterJoin: NT,
        joining: dT,
        idle: yT,
        fetchFile: rT,
        Vd: xT = () => !1
      } = wT;
      const YT = wT => {
        wT >= TT.length || xT() || NT((() => {
          yT((() => {
            xT() || (dT() ? YT(wT) : rT(TT[wT]).catch((() => {})).finally((() => {
              YT(wT + 1)
            })))
          }))
        }))
      };
      YT(0)
    }
    NT.d(wT, {
      b: () => dT
    })
  },
  37054: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    const dT = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  37075: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      f: () => YT,
      i: () => xT
    });
    const dT = 4;
    let yT = null;

    function rT(TT) {
      return yT = TT, () => {
        yT === TT && (yT = null)
      }
    }

    function xT() {
      return null !== yT
    }

    function YT(TT, wT, NT, rT) {
      const xT = function(TT, wT) {
        return "randomCannon" === TT || "randomFirecracker" === TT ? "explosion" : TT.startsWith("gun") ? /_shot_|^headshot/.test(wT) ? "combat" : null : TT.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(wT) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(wT) ? "container" : null
      }(TT, wT);
      if (null === xT || !yT) return;
      NT * NT + rT * rT >= dT && yT(xT, Math.PI / 2 - Math.atan2(rT, NT))
    }
  },
  37058: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT,
      f: () => hT
    });
    var dT = NT(26),
      yT = NT(12045),
      rT = NT(1244),
      xT = NT(37067),
      YT = NT(7311),
      GT = NT(904),
      oT = NT(37056);
    const VT = {
        afterJoin: TT => {
          (0, rT.e)(dT.b.get("gameState"), TT)
        },
        joining: () => (0, rT.f)(dT.b.get("gameState")),
        idle: GT.e
      },
      hT = function(TT) {
        const wT = new Set,
          NT = new Set,
          dT = wT => wT.flatMap((wT => {
            const NT = (dT = (0, yT.q)(wT).src, rT = TT.canPlay, dT.find((TT => {
              var wT;
              const NT = null === (wT = /\.([^.]+)$/.exec(TT.split("?", 1)[0])) || void 0 === wT ? void 0 : wT[1];
              return void 0 !== NT && rT(NT.toLowerCase())
            })));
            var dT, rT;
            return void 0 === NT ? [] : [NT]
          }));
        return rT => {
          var xT;
          const YT = (0, yT.k)(rT),
            GT = [];
          wT.has(YT) || (wT.add(YT), GT.push(...dT((0, yT.m)(YT).filter((TT => TT !== rT)))));
          const [VT, hT] = null !== (xT = [...yT.c].find((TT => {
            let [, wT] = TT;
            return wT.includes(YT)
          }))) && void 0 !== xT ? xT : [void 0, []];
          if (void 0 !== VT && !NT.has(VT)) {
            NT.add(VT);
            for (const TT of hT) wT.has(TT) || (wT.add(TT), GT.push(...dT((0, yT.m)(TT))))
          }
          GT.length > 0 && (0, oT.b)(GT, TT)
        }
      }({
        ...VT,
        fetchFile: xT.b,
        canPlay: TT => !!YT.Howler.codecs(TT)
      })
  },
  37077: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => oT,
      f: () => VT
    });
    var dT = NT(7311),
      yT = NT(904);
    const rT = {
        underground: {
          hz: 450,
          dry: .45,
          wet: .7
        },
        cabin: {
          hz: 900,
          dry: .7,
          wet: 0
        }
      },
      xT = 2.2,
      YT = new Map,
      GT = new WeakMap;

    function oT(TT, wT, NT) {
      var yT;
      const rT = TT,
        xT = rT._webAudio ? null === (yT = rT._soundById(wT)) || void 0 === yT ? void 0 : yT._node : void 0,
        {
          ctx: YT,
          masterGain: oT
        } = dT.howlerOutput;
      if (!xT || !YT || !oT) return;
      const VT = GT.get(xT);
      if ((null === VT || void 0 === VT ? void 0 : VT.id) === wT && VT.muffle === NT) return;
      if (VT && hT(xT, VT), null === NT) return;
      const WT = mT(YT, oT, NT);
      xT.disconnect(oT), xT.connect(WT);
      const BT = () => {
        const TT = GT.get(xT);
        (null === TT || void 0 === TT ? void 0 : TT.id) === wT && hT(xT, TT)
      };
      GT.set(xT, {
        howl: rT,
        id: wT,
        muffle: NT,
        restore: BT,
        input: WT,
        masterGain: oT
      }), rT.once("stop", BT, wT), rT.loop(wT) || rT.once("end", BT, wT)
    }

    function VT(TT) {
      (0, dT.whenAudioOutput)((() => {
        (0, yT.e)((() => {
          const {
            ctx: wT,
            masterGain: NT
          } = dT.howlerOutput;
          wT && NT && mT(wT, NT, TT)
        }))
      }))
    }

    function hT(TT, wT) {
      let {
        howl: NT,
        id: dT,
        restore: yT,
        input: rT,
        masterGain: xT
      } = wT;
      NT.off("stop", yT, dT), NT.off("end", yT, dT), GT.delete(TT), TT.disconnect(rT), TT.connect(xT)
    }

    function mT(TT, wT, NT) {
      const dT = YT.get(NT);
      if ((null === dT || void 0 === dT ? void 0 : dT.context) === TT) return dT;
      const {
        hz: yT,
        dry: GT,
        wet: oT
      } = rT[NT], VT = TT.createBiquadFilter();
      VT.type = "lowpass", VT.frequency.value = yT;
      const hT = TT.createGain();
      if (hT.gain.value = GT, VT.connect(hT).connect(wT), oT > 0) {
        const NT = TT.createConvolver();
        NT.buffer = function(TT) {
          const wT = Math.round(xT * TT.sampleRate),
            NT = TT.createBuffer(2, wT, TT.sampleRate);
          for (let dT = 0; dT < 2; dT++) {
            const TT = NT.getChannelData(dT);
            for (let NT = 0; NT < wT; NT++) TT[NT] = (2 * Math.random() - 1) * (1 - NT / wT) ** 3
          }
          return NT
        }(TT);
        const dT = TT.createGain();
        dT.gain.value = oT, VT.connect(NT).connect(dT).connect(wT)
      }
      return YT.set(NT, VT), VT
    }
  },
  37052: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      i: () => yT,
      m: () => dT
    });

    function dT(TT) {
      return TT.replace(/[_\-\s]*\d+$/, "") || TT
    }

    function yT(TT, wT, NT) {
      return NT <= 0 ? 0 : TT * NT / Math.max(wT, NT)
    }

    function rT(TT, wT) {
      const NT = TT.getDurationMs();
      return NT > 0 ? TT.loudness * Math.max(0, 1 - (wT - TT.startMs) / NT) : 0
    }
    class xT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = TT, this.maxPerGroup = wT, this.voices = []
      }
      admit(TT) {
        if (this.voices = this.voices.filter((TT => TT.isAlive())), null !== TT.group) {
          const wT = this.voices.filter((wT => wT.group === TT.group));
          if (wT.length >= this.maxPerGroup && !this.dropLeastWorth(wT, TT)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, TT)) && (this.voices.push(TT), !0)
      }
      dropLeastWorth(TT, wT) {
        let NT = null,
          dT = 1 / 0;
        for (const yT of TT) {
          if (!yT.canStop()) continue;
          const TT = rT(yT, wT.startMs);
          TT < dT && (NT = yT, dT = TT)
        }
        return !(!NT || wT.loudness < dT) && (this.voices.splice(this.voices.indexOf(NT), 1), NT.stop(), !0)
      }
    }
  },
  37073: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => DT,
      d: () => ST,
      g: () => RT
    });
    var dT = NT(1608),
      yT = NT(7311);
    const rT = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      xT = .08,
      YT = .1,
      GT = 30;
    let oT = null,
      VT = !1,
      hT = null,
      mT = null,
      WT = !1,
      BT = !1;

    function FT(TT) {
      return Math.min(2e4, TT.sampleRate / 2)
    }

    function RT(TT) {
      WT = TT, AT()
    }

    function ST(TT) {
      TT !== BT && (0, dT.o)("audio") && (0, dT.h)("audio", "lava: muffle " + (TT ? "on" : "off")), BT = TT, AT()
    }

    function AT() {
      const TT = BT ? "lava" : WT ? "water" : null;
      if (TT === hT) return;
      const {
        ctx: wT,
        masterGain: NT
      } = yT.howlerOutput;
      if (!wT || !NT) return hT = null, void((0, dT.o)("audio") && (0, dT.h)("audio", `muffle: no audio output yet, not muffled (${null!==TT&&void 0!==TT?TT:"out"})`));
      hT = TT, null !== mT && (clearTimeout(mT), mT = null), oT && oT.context === wT && VT || (oT = wT.createBiquadFilter(), oT.type = "lowpass", oT.Q.value = rT[null !== TT && void 0 !== TT ? TT : "water"].q, VT = !1);
      const {
        frequency: RT,
        Q: ST
      } = oT, AT = wT.currentTime;
      if (RT.cancelScheduledValues(AT), TT) {
        const {
          hz: yT,
          q: YT
        } = rT[TT];
        return VT ? (RT.setValueAtTime(RT.value, AT), ST.cancelScheduledValues(AT), ST.setValueAtTime(ST.value, AT), ST.linearRampToValueAtTime(YT, AT + xT)) : (RT.setValueAtTime(FT(wT), AT), ST.cancelScheduledValues(AT), ST.setValueAtTime(YT, AT), oT.connect(wT.destination), NT.connect(oT), uT(NT, wT.destination), VT = !0, (0, dT.o)("audio") && (0, dT.h)("audio", `${TT}: low-pass in the graph (context ${wT.state}, ${wT.sampleRate} Hz)`)), void RT.exponentialRampToValueAtTime(yT, AT + xT)
      }
      RT.setValueAtTime(RT.value, AT), RT.exponentialRampToValueAtTime(FT(wT), AT + YT), mT = setTimeout(MT, 1e3 * YT + GT)
    }

    function DT() {
      WT = !1, BT = !1, hT = null, null !== mT && (clearTimeout(mT), mT = null), MT()
    }

    function MT() {
      if (mT = null, !VT || !oT) return;
      VT = !1;
      const {
        masterGain: TT
      } = yT.howlerOutput, wT = oT.context;
      TT && TT.context === wT && (TT.connect(wT.destination), uT(TT, oT)), oT.disconnect(), (0, dT.o)("audio") && (0, dT.h)("audio", "muffle: low-pass out of the graph")
    }

    function uT(TT, wT) {
      try {
        TT.disconnect(wT)
      } catch {}
    }(0, yT.whenAudioOutput)((function() {
      (WT || BT) && AT()
    }))
  },
  37087: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      h: () => dT
    });
    class dT {
      constructor(TT) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = TT
      }
      setMultiplierType(TT, wT) {
        var NT;
        this.multipliers[TT] = wT, null === (NT = this._onUpdate) || void 0 === NT || NT.call(this)
      }
      removeMultiplier(TT) {
        var wT;
        delete this.multipliers[TT], null === (wT = this._onUpdate) || void 0 === wT || wT.call(this)
      }
      getMultiplierType(TT) {
        return this.multipliers[TT]
      }
      getTotalMultipliedVal() {
        let TT = 1;
        for (const wT in this.multipliers) TT *= this.multipliers[wT];
        return TT
      }
    }
    class yT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = TT
      }
      setBooleanType(TT, wT) {
        const NT = this._getTotalBooleanVal();
        this.booleans[TT] = !!wT;
        const dT = this.getTotalBooleanVal();
        var yT;
        dT !== NT && (null === (yT = this._onUpdate) || void 0 === yT || yT.call(this, dT, this.booleans));
        return dT
      }
      removeBoolean(TT) {
        const wT = this._getTotalBooleanVal();
        delete this.booleans[TT];
        const NT = this._getTotalBooleanVal();
        var dT;
        null !== NT && NT !== wT && (null === (dT = this._onUpdate) || void 0 === dT || dT.call(this, NT, this.booleans));
        return null !== NT && void 0 !== NT && NT
      }
      getBooleanType(TT) {
        return this.booleans[TT]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var TT;
        null === (TT = this._onUpdate) || void 0 === TT || TT.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class rT extends yT {
      getTotalBooleanVal() {
        const TT = this._getTotalBooleanVal();
        if (null === TT) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return TT
      }
      _getTotalBooleanVal() {
        let TT = !1,
          wT = !1;
        for (const NT in this.booleans) TT = !0, wT ||= this.booleans[NT];
        return TT ? wT : null
      }
    }
  },
  37079: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      d: () => yT
    });
    const dT = 15,
      yT = 3
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);