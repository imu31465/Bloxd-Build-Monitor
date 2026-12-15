export const id = 132;
export const ids = [129, 131, 132];
export const modules = {
  38040: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      countDecodesAs: () => jD,
      decodedAudio: () => tD
    });
    var kD = FD(5813),
      sD = FD(7616);
    const UD = sD.Howler,
      xD = new Map;
    let dD = 0;
    const uD = {
        song: 0,
        sound: 0
      },
      pD = new WeakMap,
      zD = new WeakSet;

    function jD(DD, JD) {
      return pD.set(DD, JD), DD
    }

    function tD() {
      return {
        bytes: dD,
        songsDecoded: uD.song,
        soundsDecoded: uD.sound
      }
    }

    function eD(DD) {
      if (zD.has(DD)) return;
      zD.add(DD);
      const JD = 1 === DD.decodeAudioData.length,
        FD = DD.decodeAudioData.bind(DD);
      DD.decodeAudioData = (DD, kD, sD) => {
        const zD = DD => {
          const JD = UD._howls.filter((DD => "loaded" !== DD._state));
          try {
            null === kD || void 0 === kD || kD(DD)
          } finally {
            const FD = JD.find((DD => "loaded" === DD._state));
            void 0 !== FD && "string" === typeof FD._src && function(DD, JD, FD) {
              var kD;
              dD += FD - (null !== (kD = xD.get(JD)) && void 0 !== kD ? kD : 0), xD.set(JD, FD);
              const sD = pD.get(DD);
              void 0 !== sD && uD[sD]++
            }(FD, FD._src, DD.length * DD.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return DD
        };
        if (!JD) return FD(DD, zD, sD);
        const jD = FD(DD).then(zD);
        return jD.catch((DD => {
          null === sD || void 0 === sD || sD(DD)
        })), jD
      }
    }(0, kD.c)(tD);
    const yD = sD.Howl.prototype,
      hD = yD.init;
    yD.init = function(DD) {
      return sD.Howler.volume(), UD.ctx && eD(UD.ctx), hD.call(this, DD)
    };
    const rD = yD.unload;
    yD.unload = function() {
      const DD = this._src,
        JD = rD.call(this);
      if ("string" !== typeof DD) return JD;
      const FD = xD.get(DD);
      return void 0 !== FD && function(DD) {
        return !UD._howls.some((JD => JD._src === DD || "string" === typeof JD._src && DD.indexOf(JD._src) >= 0))
      }(DD) && (xD.delete(DD), dD -= FD), JD
    }
  },
  38066: (DD, JD, FD) => {
    async function kD(DD) {
      const JD = await fetch(DD, {
        priority: "low"
      });
      if (!JD.ok) throw new Error(`Fetching ${DD} failed: HTTP ${JD.status}`);
      const FD = JD.body.getReader();
      for (; !(await FD.read()).done;);
    }
    FD.d(JD, {
      b: () => kD
    })
  },
  7616: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      Howl: () => sD.Howl,
      Howler: () => sD.Howler,
      howlerOutput: () => uD,
      howlerResumed: () => qD,
      musicOutput: () => SD,
      readyAudioContext: () => cD,
      resumeHowler: () => nD,
      whenAudioOutput: () => rD
    });
    var kD, sD = FD(7620),
      UD = FD(6184),
      xD = FD(6942);
    const dD = sD.Howler,
      uD = dD;

    function pD() {
      var DD, JD;
      if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
      const FD = navigator.audioSession;
      let kD;
      "auto" === (null === FD || void 0 === FD ? void 0 : FD.type) && (FD.type = "ambient");
      try {
        kD = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sD = kD.createGain();
      sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
    }
    dD._mobileUnloaded = !0;
    const zD = dD.volume.bind(sD.Howler);
    dD.volume = function() {
      return pD(), zD(...arguments)
    };
    const jD = dD.mute.bind(sD.Howler);
    dD.mute = DD => (pD(), jD(DD));
    const tD = sD.Howl.prototype,
      eD = tD.init;
    tD.init = function(DD) {
      return pD(), eD.call(this, DD)
    };
    let yD = [];
    const hD = dD._setup;

    function rD(DD) {
      dD.ctx && dD.masterGain ? DD() : yD.push(DD)
    }

    function GD() {
      for (; dD._html5AudioPool.length < dD.html5PoolSize;) {
        const DD = new Audio;
        DD._unlocked = !0, dD._releaseHtml5Audio(DD)
      }
      for (const JD of dD._howls)
        if (!JD._webAudio)
          for (const FD of JD._getSoundIds()) {
            var DD;
            const kD = null === (DD = JD._soundById(FD)) || void 0 === DD ? void 0 : DD._node;
            kD && !kD._unlocked && (kD._unlocked = !0, kD.load())
          }
    }
    dD._setup = function() {
      if (null === hD || void 0 === hD || hD.call(this), dD.ctx && dD.masterGain && yD.length > 0) {
        const JD = yD;
        yD = [];
        for (const FD of JD) try {
          FD()
        } catch (DD) {
          console.error("Audio output waiter failed", DD)
        }
      }
    }, (0, xD.l)() && (dD._unlockAudio = () => {
      const DD = dD.ctx;
      if (dD._audioUnlocked || !DD) return;
      dD.autoUnlock = !1;
      const JD = DD.createBuffer(1, 1, 22050);
      dD._scratchBuffer = JD;
      const FD = new AbortController;
      let kD = "afterPaint";
      const sD = () => {
          var kD;
          if (dD._audioUnlocked) return;
          null === (kD = dD._autoResume) || void 0 === kD || kD.call(dD);
          const sD = DD.createBufferSource();
          sD.buffer = JD, sD.connect(DD.destination), sD.start(0), DD.resume().catch((() => {})), sD.onended = () => {
            sD.disconnect(0), dD._audioUnlocked = !0, FD.abort();
            for (const DD of dD._howls) DD._emit("unlock")
          }
        },
        uD = () => {
          GD(), sD()
        },
        pD = JD => {
          if (GD(), "inTap" === kD) {
            if ("running" === DD.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sD()
          } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
            kD = "inTap", sD()
          })))
        };
      for (const UD of ["touchstart", "touchend"]) document.addEventListener(UD, uD, {
        capture: !0,
        signal: FD.signal
      });
      for (const UD of xD.b) document.addEventListener(UD, pD, {
        capture: !0,
        signal: FD.signal
      })
    });
    let BD = 0;
    const LD = null === (kD = dD._autoSuspend) || void 0 === kD ? void 0 : kD.bind(sD.Howler);

    function SD() {
      cD();
      const {
        ctx: DD,
        masterGain: JD
      } = dD;
      return DD && JD ? {
        ctx: DD,
        destination: JD,
        holdAwake: DD => {
          var JD, FD;
          (BD += DD ? 1 : -1, DD) ? null === (JD = dD._autoResume) || void 0 === JD || JD.call(dD): null === (FD = dD._autoSuspend) || void 0 === FD || FD.call(dD)
        },
        sleep: () => {
          var JD;
          if (BD > 0 || "suspending" === dD.state || "running" !== DD.state) return;
          fD(), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD);
          const FD = dD._suspendTimer;
          if (null === FD || void 0 === FD) return;
          clearTimeout(FD), dD._suspendTimer = null, dD.state = "suspending";
          const kD = () => {
            var DD, JD;
            (dD.state = "suspended", dD._resumeAfterSuspend) && (delete dD._resumeAfterSuspend, null === (DD = dD._autoResume) || void 0 === DD || DD.call(dD), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD))
          };
          DD.suspend().then(kD, kD)
        },
        wake: nD
      } : null
    }

    function fD() {
      dD._suspendTimer && (clearTimeout(dD._suspendTimer), dD._suspendTimer = null)
    }

    function nD() {
      const DD = dD.ctx;
      if (DD && "running" !== DD.state) {
        if ("suspending" === dD.state) return dD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
        fD(), DD.resume().then(ID, (() => {}))
      }
    }

    function qD() {
      "suspending" !== dD.state ? ID() : dD._resumeAfterSuspend = !0
    }

    function ID() {
      var DD;
      dD.state = "running";
      for (const JD of dD._howls) JD._emit("resume");
      null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
    }

    function cD() {
      var DD;
      (dD.volume(), dD.ctx && dD.autoUnlock) && (null === (DD = dD._unlockAudio) || void 0 === DD || DD.call(dD))
    }
    LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
      console.error("Button click sound failed to load", DD)
    }))
  },
  38059: (DD, JD, FD) => {
    function kD(DD, JD) {
      let {
        afterJoin: FD,
        joining: kD,
        idle: sD,
        fetchFile: UD,
        yD: xD = () => !1
      } = JD;
      const dD = JD => {
        JD >= DD.length || xD() || FD((() => {
          sD((() => {
            xD() || (kD() ? dD(JD) : UD(DD[JD]).catch((() => {})).finally((() => {
              dD(JD + 1)
            })))
          }))
        }))
      };
      dD(0)
    }
    FD.d(JD, {
      b: () => kD
    })
  },
  38054: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    const kD = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38077: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => dD,
      k: () => xD
    });
    const kD = 4;
    let sD = null;

    function UD(DD) {
      return sD = DD, () => {
        sD === DD && (sD = null)
      }
    }

    function xD() {
      return null !== sD
    }

    function dD(DD, JD, FD, UD) {
      const xD = function(DD, JD) {
        return "randomCannon" === DD || "randomFirecracker" === DD ? "explosion" : DD.startsWith("gun") ? /_shot_|^headshot/.test(JD) ? "combat" : null : DD.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(JD) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(JD) ? "container" : null
      }(DD, JD);
      if (null === xD || !sD) return;
      FD * FD + UD * UD >= kD && sD(xD, Math.PI / 2 - Math.atan2(UD, FD))
    }
  },
  38062: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      g: () => jD
    });
    var kD = FD(18),
      sD = FD(12619),
      UD = FD(1226),
      xD = FD(38066),
      dD = FD(7616),
      uD = FD(892),
      pD = FD(38059);
    const zD = {
        afterJoin: DD => {
          (0, UD.c)(kD.e.get("gameState"), DD)
        },
        joining: () => (0, UD.d)(kD.e.get("gameState")),
        idle: uD.d
      },
      jD = function(DD) {
        const JD = new Set,
          FD = new Set,
          kD = JD => JD.flatMap((JD => {
            const FD = (kD = (0, sD.z)(JD).src, UD = DD.canPlay, kD.find((DD => {
              var JD;
              const FD = null === (JD = /\.([^.]+)$/.exec(DD.split("?", 1)[0])) || void 0 === JD ? void 0 : JD[1];
              return void 0 !== FD && UD(FD.toLowerCase())
            })));
            var kD, UD;
            return void 0 === FD ? [] : [FD]
          }));
        return UD => {
          var xD;
          const dD = (0, sD.o)(UD),
            uD = [];
          JD.has(dD) || (JD.add(dD), uD.push(...kD((0, sD.s)(dD).filter((DD => DD !== UD)))));
          const [zD, jD] = null !== (xD = [...sD.e].find((DD => {
            let [, JD] = DD;
            return JD.includes(dD)
          }))) && void 0 !== xD ? xD : [void 0, []];
          if (void 0 !== zD && !FD.has(zD)) {
            FD.add(zD);
            for (const DD of jD) JD.has(DD) || (JD.add(DD), uD.push(...kD((0, sD.s)(DD))))
          }
          uD.length > 0 && (0, pD.b)(uD, DD)
        }
      }({
        ...zD,
        fetchFile: xD.b,
        canPlay: DD => !!dD.Howler.codecs(DD)
      })
  },
  38084: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      f: () => zD
    });
    var kD = FD(7616),
      sD = FD(892);
    const UD = {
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
      xD = 2.2,
      dD = new Map,
      uD = new WeakMap;

    function pD(DD, JD, FD) {
      var sD;
      const UD = DD,
        xD = UD._webAudio ? null === (sD = UD._soundById(JD)) || void 0 === sD ? void 0 : sD._node : void 0,
        {
          ctx: dD,
          masterGain: pD
        } = kD.howlerOutput;
      if (!xD || !dD || !pD) return;
      const zD = uD.get(xD);
      if ((null === zD || void 0 === zD ? void 0 : zD.id) === JD && zD.muffle === FD) return;
      if (zD && jD(xD, zD), null === FD) return;
      const eD = tD(dD, pD, FD);
      xD.disconnect(pD), xD.connect(eD);
      const yD = () => {
        const DD = uD.get(xD);
        (null === DD || void 0 === DD ? void 0 : DD.id) === JD && jD(xD, DD)
      };
      uD.set(xD, {
        howl: UD,
        id: JD,
        muffle: FD,
        restore: yD,
        input: eD,
        masterGain: pD
      }), UD.once("stop", yD, JD), UD.loop(JD) || UD.once("end", yD, JD)
    }

    function zD(DD) {
      (0, kD.whenAudioOutput)((() => {
        (0, sD.d)((() => {
          const {
            ctx: JD,
            masterGain: FD
          } = kD.howlerOutput;
          JD && FD && tD(JD, FD, DD)
        }))
      }))
    }

    function jD(DD, JD) {
      let {
        howl: FD,
        id: kD,
        restore: sD,
        input: UD,
        masterGain: xD
      } = JD;
      FD.off("stop", sD, kD), FD.off("end", sD, kD), uD.delete(DD), DD.disconnect(UD), DD.connect(xD)
    }

    function tD(DD, JD, FD) {
      const kD = dD.get(FD);
      if ((null === kD || void 0 === kD ? void 0 : kD.context) === DD) return kD;
      const {
        hz: sD,
        dry: uD,
        wet: pD
      } = UD[FD], zD = DD.createBiquadFilter();
      zD.type = "lowpass", zD.frequency.value = sD;
      const jD = DD.createGain();
      if (jD.gain.value = uD, zD.connect(jD).connect(JD), pD > 0) {
        const FD = DD.createConvolver();
        FD.buffer = function(DD) {
          const JD = Math.round(xD * DD.sampleRate),
            FD = DD.createBuffer(2, JD, DD.sampleRate);
          for (let kD = 0; kD < 2; kD++) {
            const DD = FD.getChannelData(kD);
            for (let FD = 0; FD < JD; FD++) DD[FD] = (2 * Math.random() - 1) * (1 - FD / JD) ** 3
          }
          return FD
        }(DD);
        const kD = DD.createGain();
        kD.gain.value = pD, zD.connect(FD).connect(kD).connect(JD)
      }
      return dD.set(FD, zD), zD
    }
  },
  38047: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => sD,
      j: () => kD
    });

    function kD(DD) {
      return DD.replace(/[_\-\s]*\d+$/, "") || DD
    }

    function sD(DD, JD, FD) {
      return FD <= 0 ? 0 : DD * FD / Math.max(JD, FD)
    }

    function UD(DD, JD) {
      const FD = DD.getDurationMs();
      return FD > 0 ? DD.loudness * Math.max(0, 1 - (JD - DD.startMs) / FD) : 0
    }
    class xD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = DD, this.maxPerGroup = JD, this.voices = []
      }
      admit(DD) {
        if (this.voices = this.voices.filter((DD => DD.isAlive())), null !== DD.group) {
          const JD = this.voices.filter((JD => JD.group === DD.group));
          if (JD.length >= this.maxPerGroup && !this.dropLeastWorth(JD, DD)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, DD)) && (this.voices.push(DD), !0)
      }
      dropLeastWorth(DD, JD) {
        let FD = null,
          kD = 1 / 0;
        for (const sD of DD) {
          if (!sD.canStop()) continue;
          const DD = UD(sD, JD.startMs);
          DD < kD && (FD = sD, kD = DD)
        }
        return !(!FD || JD.loudness < kD) && (this.voices.splice(this.voices.indexOf(FD), 1), FD.stop(), !0)
      }
    }
  },
  38075: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => LD,
      d: () => GD,
      h: () => rD
    });
    var kD = FD(1633),
      sD = FD(7616);
    const UD = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      xD = .08,
      dD = .1,
      uD = 30;
    let pD = null,
      zD = !1,
      jD = null,
      tD = null,
      eD = !1,
      yD = !1;

    function hD(DD) {
      return Math.min(2e4, DD.sampleRate / 2)
    }

    function rD(DD) {
      eD = DD, BD()
    }

    function GD(DD) {
      DD !== yD && (0, kD.n)("audio") && (0, kD.h)("audio", "lava: muffle " + (DD ? "on" : "off")), yD = DD, BD()
    }

    function BD() {
      const DD = yD ? "lava" : eD ? "water" : null;
      if (DD === jD) return;
      const {
        ctx: JD,
        masterGain: FD
      } = sD.howlerOutput;
      if (!JD || !FD) return jD = null, void((0, kD.n)("audio") && (0, kD.h)("audio", `muffle: no audio output yet, not muffled (${null!==DD&&void 0!==DD?DD:"out"})`));
      jD = DD, null !== tD && (clearTimeout(tD), tD = null), pD && pD.context === JD && zD || (pD = JD.createBiquadFilter(), pD.type = "lowpass", pD.Q.value = UD[null !== DD && void 0 !== DD ? DD : "water"].q, zD = !1);
      const {
        frequency: rD,
        Q: GD
      } = pD, BD = JD.currentTime;
      if (rD.cancelScheduledValues(BD), DD) {
        const {
          hz: sD,
          q: dD
        } = UD[DD];
        return zD ? (rD.setValueAtTime(rD.value, BD), GD.cancelScheduledValues(BD), GD.setValueAtTime(GD.value, BD), GD.linearRampToValueAtTime(dD, BD + xD)) : (rD.setValueAtTime(hD(JD), BD), GD.cancelScheduledValues(BD), GD.setValueAtTime(dD, BD), pD.connect(JD.destination), FD.connect(pD), fD(FD, JD.destination), zD = !0, (0, kD.n)("audio") && (0, kD.h)("audio", `${DD}: low-pass in the graph (context ${JD.state}, ${JD.sampleRate} Hz)`)), void rD.exponentialRampToValueAtTime(sD, BD + xD)
      }
      rD.setValueAtTime(rD.value, BD), rD.exponentialRampToValueAtTime(hD(JD), BD + dD), tD = setTimeout(SD, 1e3 * dD + uD)
    }

    function LD() {
      eD = !1, yD = !1, jD = null, null !== tD && (clearTimeout(tD), tD = null), SD()
    }

    function SD() {
      if (tD = null, !zD || !pD) return;
      zD = !1;
      const {
        masterGain: DD
      } = sD.howlerOutput, JD = pD.context;
      DD && DD.context === JD && (DD.connect(JD.destination), fD(DD, pD)), pD.disconnect(), (0, kD.n)("audio") && (0, kD.h)("audio", "muffle: low-pass out of the graph")
    }

    function fD(DD, JD) {
      try {
        DD.disconnect(JD)
      } catch {}
    }(0, sD.whenAudioOutput)((function() {
      (eD || yD) && BD()
    }))
  },
  38095: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      f: () => kD
    });
    class kD {
      constructor(DD) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = DD
      }
      setMultiplierType(DD, JD) {
        var FD;
        this.multipliers[DD] = JD, null === (FD = this._onUpdate) || void 0 === FD || FD.call(this)
      }
      removeMultiplier(DD) {
        var JD;
        delete this.multipliers[DD], null === (JD = this._onUpdate) || void 0 === JD || JD.call(this)
      }
      getMultiplierType(DD) {
        return this.multipliers[DD]
      }
      getTotalMultipliedVal() {
        let DD = 1;
        for (const JD in this.multipliers) DD *= this.multipliers[JD];
        return DD
      }
    }
    class sD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = DD
      }
      setBooleanType(DD, JD) {
        const FD = this._getTotalBooleanVal();
        this.booleans[DD] = !!JD;
        const kD = this.getTotalBooleanVal();
        var sD;
        kD !== FD && (null === (sD = this._onUpdate) || void 0 === sD || sD.call(this, kD, this.booleans));
        return kD
      }
      removeBoolean(DD) {
        const JD = this._getTotalBooleanVal();
        delete this.booleans[DD];
        const FD = this._getTotalBooleanVal();
        var kD;
        null !== FD && FD !== JD && (null === (kD = this._onUpdate) || void 0 === kD || kD.call(this, FD, this.booleans));
        return null !== FD && void 0 !== FD && FD
      }
      getBooleanType(DD) {
        return this.booleans[DD]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var DD;
        null === (DD = this._onUpdate) || void 0 === DD || DD.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class UD extends sD {
      getTotalBooleanVal() {
        const DD = this._getTotalBooleanVal();
        if (null === DD) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return DD
      }
      _getTotalBooleanVal() {
        let DD = !1,
          JD = !1;
        for (const FD in this.booleans) DD = !0, JD ||= this.booleans[FD];
        return DD ? JD : null
      }
    }
  },
  38087: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      e: () => sD
    });
    const kD = 15,
      sD = 3
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);