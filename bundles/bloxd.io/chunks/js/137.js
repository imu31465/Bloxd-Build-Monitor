export const id = 137;
export const ids = [134, 136, 137];
export const modules = {
  38939: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      countDecodesAs: () => uU,
      decodedAudio: () => AU
    });
    var nU = eU(6116),
      FU = eU(8051);
    const OU = FU.Howler,
      pU = new Map;
    let KU = 0;
    const TU = {
        song: 0,
        sound: 0
      },
      wU = new WeakMap,
      qU = new WeakSet;

    function uU(UU, jU) {
      return wU.set(UU, jU), UU
    }

    function AU() {
      return {
        bytes: KU,
        songsDecoded: TU.song,
        soundsDecoded: TU.sound
      }
    }

    function lU(UU) {
      if (qU.has(UU)) return;
      qU.add(UU);
      const jU = 1 === UU.decodeAudioData.length,
        eU = UU.decodeAudioData.bind(UU);
      UU.decodeAudioData = (UU, nU, FU) => {
        const qU = UU => {
          const jU = OU._howls.filter((UU => "loaded" !== UU._state));
          try {
            null === nU || void 0 === nU || nU(UU)
          } finally {
            const eU = jU.find((UU => "loaded" === UU._state));
            void 0 !== eU && "string" === typeof eU._src && function(UU, jU, eU) {
              var nU;
              KU += eU - (null !== (nU = pU.get(jU)) && void 0 !== nU ? nU : 0), pU.set(jU, eU);
              const FU = wU.get(UU);
              void 0 !== FU && TU[FU]++
            }(eU, eU._src, UU.length * UU.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return UU
        };
        if (!jU) return eU(UU, qU, FU);
        const uU = eU(UU).then(qU);
        return uU.catch((UU => {
          null === FU || void 0 === FU || FU(UU)
        })), uU
      }
    }(0, nU.g)(AU);
    const JU = FU.Howl.prototype,
      WU = JU.init;
    JU.init = function(UU) {
      return FU.Howler.volume(), OU.ctx && lU(OU.ctx), WU.call(this, UU)
    };
    const aU = JU.unload;
    JU.unload = function() {
      const UU = this._src,
        jU = aU.call(this);
      if ("string" !== typeof UU) return jU;
      const eU = pU.get(UU);
      return void 0 !== eU && function(UU) {
        return !OU._howls.some((jU => jU._src === UU || "string" === typeof jU._src && UU.indexOf(jU._src) >= 0))
      }(UU) && (pU.delete(UU), KU -= eU), jU
    }
  },
  38967: (UU, jU, eU) => {
    async function nU(UU) {
      const jU = await fetch(UU, {
        priority: "low"
      });
      if (!jU.ok) throw new Error(`Fetching ${UU} failed: HTTP ${jU.status}`);
      const eU = jU.body.getReader();
      for (; !(await eU.read()).done;);
    }
    eU.d(jU, {
      c: () => nU
    })
  },
  8051: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      Howl: () => FU.Howl,
      Howler: () => FU.Howler,
      howlerOutput: () => TU,
      howlerResumed: () => LU,
      musicOutput: () => HU,
      readyAudioContext: () => cU,
      resumeHowler: () => RU,
      whenAudioOutput: () => aU
    });
    var nU, FU = eU(8058),
      OU = eU(2207),
      pU = eU(7371);
    const KU = FU.Howler,
      TU = KU;

    function wU() {
      var UU, jU;
      if (KU.ctx || !KU.usingWebAudio || "undefined" === typeof AudioContext || !(0, pU.o)()) return;
      const eU = navigator.audioSession;
      let nU;
      "auto" === (null === eU || void 0 === eU ? void 0 : eU.type) && (eU.type = "ambient");
      try {
        nU = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const FU = nU.createGain();
      FU.gain.setValueAtTime(KU._muted ? 0 : null !== (UU = KU._volume) && void 0 !== UU ? UU : 1, nU.currentTime), FU.connect(nU.destination), KU.ctx = nU, KU.masterGain = FU, null === (jU = KU._setup) || void 0 === jU || jU.call(KU)
    }
    KU._mobileUnloaded = !0;
    const qU = KU.volume.bind(FU.Howler);
    KU.volume = function() {
      return wU(), qU(...arguments)
    };
    const uU = KU.mute.bind(FU.Howler);
    KU.mute = UU => (wU(), uU(UU));
    const AU = FU.Howl.prototype,
      lU = AU.init;
    AU.init = function(UU) {
      return wU(), lU.call(this, UU)
    };
    let JU = [];
    const WU = KU._setup;

    function aU(UU) {
      KU.ctx && KU.masterGain ? UU() : JU.push(UU)
    }

    function zU() {
      for (; KU._html5AudioPool.length < KU.html5PoolSize;) {
        const UU = new Audio;
        UU._unlocked = !0, KU._releaseHtml5Audio(UU)
      }
      for (const jU of KU._howls)
        if (!jU._webAudio)
          for (const eU of jU._getSoundIds()) {
            var UU;
            const nU = null === (UU = jU._soundById(eU)) || void 0 === UU ? void 0 : UU._node;
            nU && !nU._unlocked && (nU._unlocked = !0, nU.load())
          }
    }
    KU._setup = function() {
      if (null === WU || void 0 === WU || WU.call(this), KU.ctx && KU.masterGain && JU.length > 0) {
        const jU = JU;
        JU = [];
        for (const eU of jU) try {
          eU()
        } catch (UU) {
          console.error("Audio output waiter failed", UU)
        }
      }
    }, (0, pU.o)() && (KU._unlockAudio = () => {
      const UU = KU.ctx;
      if (KU._audioUnlocked || !UU) return;
      KU.autoUnlock = !1;
      const jU = UU.createBuffer(1, 1, 22050);
      KU._scratchBuffer = jU;
      const eU = new AbortController;
      let nU = "afterPaint";
      const FU = () => {
          var nU;
          if (KU._audioUnlocked) return;
          null === (nU = KU._autoResume) || void 0 === nU || nU.call(KU);
          const FU = UU.createBufferSource();
          FU.buffer = jU, FU.connect(UU.destination), FU.start(0), UU.resume().catch((() => {})), FU.onended = () => {
            FU.disconnect(0), KU._audioUnlocked = !0, eU.abort();
            for (const UU of KU._howls) UU._emit("unlock")
          }
        },
        TU = () => {
          zU(), FU()
        },
        wU = jU => {
          if (zU(), "inTap" === nU) {
            if ("running" === UU.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), FU()
          } else "afterPaint" === nU && (nU = "queued", (0, OU.e)(jU.timeStamp, (() => {
            nU = "inTap", FU()
          })))
        };
      for (const OU of ["touchstart", "touchend"]) document.addEventListener(OU, TU, {
        capture: !0,
        signal: eU.signal
      });
      for (const OU of pU.e) document.addEventListener(OU, wU, {
        capture: !0,
        signal: eU.signal
      })
    });
    let fU = 0;
    const tU = null === (nU = KU._autoSuspend) || void 0 === nU ? void 0 : nU.bind(FU.Howler);

    function HU() {
      cU();
      const {
        ctx: UU,
        masterGain: jU
      } = KU;
      return UU && jU ? {
        ctx: UU,
        destination: jU,
        holdAwake: UU => {
          var jU, eU;
          (fU += UU ? 1 : -1, UU) ? null === (jU = KU._autoResume) || void 0 === jU || jU.call(KU): null === (eU = KU._autoSuspend) || void 0 === eU || eU.call(KU)
        },
        sleep: () => {
          var jU;
          if (fU > 0 || "suspending" === KU.state || "running" !== UU.state) return;
          DU(), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU);
          const eU = KU._suspendTimer;
          if (null === eU || void 0 === eU) return;
          clearTimeout(eU), KU._suspendTimer = null, KU.state = "suspending";
          const nU = () => {
            var UU, jU;
            (KU.state = "suspended", KU._resumeAfterSuspend) && (delete KU._resumeAfterSuspend, null === (UU = KU._autoResume) || void 0 === UU || UU.call(KU), null === (jU = KU._autoSuspend) || void 0 === jU || jU.call(KU))
          };
          UU.suspend().then(nU, nU)
        },
        wake: RU
      } : null
    }

    function DU() {
      KU._suspendTimer && (clearTimeout(KU._suspendTimer), KU._suspendTimer = null)
    }

    function RU() {
      const UU = KU.ctx;
      if (UU && "running" !== UU.state) {
        if ("suspending" === KU.state) return KU._resumeAfterSuspend = !0, void UU.resume().catch((() => {}));
        DU(), UU.resume().then(SU, (() => {}))
      }
    }

    function LU() {
      "suspending" !== KU.state ? SU() : KU._resumeAfterSuspend = !0
    }

    function SU() {
      var UU;
      KU.state = "running";
      for (const jU of KU._howls) jU._emit("resume");
      null === (UU = KU._autoSuspend) || void 0 === UU || UU.call(KU)
    }

    function cU() {
      var UU;
      (KU.volume(), KU.ctx && KU.autoUnlock) && (null === (UU = KU._unlockAudio) || void 0 === UU || UU.call(KU))
    }
    tU && (KU._autoSuspend = () => fU > 0 ? FU.Howler : tU()), Promise.all([eU.e(262), eU.e(261)]).then((() => eU(13536))).catch((UU => {
      console.error("Button click sound failed to load", UU)
    }))
  },
  38957: (UU, jU, eU) => {
    function nU(UU, jU) {
      let {
        afterJoin: eU,
        joining: nU,
        idle: FU,
        fetchFile: OU,
        ZU: pU = () => !1
      } = jU;
      const KU = jU => {
        jU >= UU.length || pU() || eU((() => {
          FU((() => {
            pU() || (nU() ? KU(jU) : OU(UU[jU]).catch((() => {})).finally((() => {
              KU(jU + 1)
            })))
          }))
        }))
      };
      KU(0)
    }
    eU.d(jU, {
      b: () => nU
    })
  },
  38949: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38974: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => OU,
      i: () => KU,
      m: () => pU
    });
    const nU = 4;
    let FU = null;

    function OU(UU) {
      return FU = UU, () => {
        FU === UU && (FU = null)
      }
    }

    function pU() {
      return null !== FU
    }

    function KU(UU, jU, eU, OU) {
      const pU = function(UU, jU) {
        return "randomCannon" === UU || "randomFirecracker" === UU ? "explosion" : UU.startsWith("gun") ? /_shot_|^headshot/.test(jU) ? "combat" : null : UU.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(jU) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(jU) ? "container" : null
      }(UU, jU);
      if (null === pU || !FU) return;
      eU * eU + OU * OU >= nU && FU(pU, Math.PI / 2 - Math.atan2(OU, eU))
    }
  },
  38959: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU,
      i: () => uU
    });
    var nU = eU(15),
      FU = eU(13544),
      OU = eU(1285),
      pU = eU(38967),
      KU = eU(8051),
      TU = eU(966),
      wU = eU(38957);
    const qU = {
        afterJoin: UU => {
          (0, OU.b)(nU.e.get("gameState"), UU)
        },
        joining: () => (0, OU.f)(nU.e.get("gameState")),
        idle: TU.c
      },
      uU = function(UU) {
        const jU = new Set,
          eU = new Set,
          nU = jU => jU.flatMap((jU => {
            const eU = (nU = (0, FU.r)(jU).src, OU = UU.canPlay, nU.find((UU => {
              var jU;
              const eU = null === (jU = /\.([^.]+)$/.exec(UU.split("?", 1)[0])) || void 0 === jU ? void 0 : jU[1];
              return void 0 !== eU && OU(eU.toLowerCase())
            })));
            var nU, OU;
            return void 0 === eU ? [] : [eU]
          }));
        return OU => {
          var pU;
          const KU = (0, FU.j)(OU),
            TU = [];
          jU.has(KU) || (jU.add(KU), TU.push(...nU((0, FU.l)(KU).filter((UU => UU !== OU)))));
          const [qU, uU] = null !== (pU = [...FU.d].find((UU => {
            let [, jU] = UU;
            return jU.includes(KU)
          }))) && void 0 !== pU ? pU : [void 0, []];
          if (void 0 !== qU && !eU.has(qU)) {
            eU.add(qU);
            for (const UU of uU) jU.has(UU) || (jU.add(UU), TU.push(...nU((0, FU.l)(UU))))
          }
          TU.length > 0 && (0, wU.b)(TU, UU)
        }
      }({
        ...qU,
        fetchFile: pU.c,
        canPlay: UU => !!KU.Howler.codecs(UU)
      })
  },
  38980: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      g: () => qU
    });
    var nU = eU(8051),
      FU = eU(966);
    const OU = {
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
      pU = 2.2,
      KU = new Map,
      TU = new WeakMap;

    function wU(UU, jU, eU) {
      var FU;
      const OU = UU,
        pU = OU._webAudio ? null === (FU = OU._soundById(jU)) || void 0 === FU ? void 0 : FU._node : void 0,
        {
          ctx: KU,
          masterGain: wU
        } = nU.howlerOutput;
      if (!pU || !KU || !wU) return;
      const qU = TU.get(pU);
      if ((null === qU || void 0 === qU ? void 0 : qU.id) === jU && qU.muffle === eU) return;
      if (qU && uU(pU, qU), null === eU) return;
      const lU = AU(KU, wU, eU);
      pU.disconnect(wU), pU.connect(lU);
      const JU = () => {
        const UU = TU.get(pU);
        (null === UU || void 0 === UU ? void 0 : UU.id) === jU && uU(pU, UU)
      };
      TU.set(pU, {
        howl: OU,
        id: jU,
        muffle: eU,
        restore: JU,
        input: lU,
        masterGain: wU
      }), OU.once("stop", JU, jU), OU.loop(jU) || OU.once("end", JU, jU)
    }

    function qU(UU) {
      (0, nU.whenAudioOutput)((() => {
        (0, FU.c)((() => {
          const {
            ctx: jU,
            masterGain: eU
          } = nU.howlerOutput;
          jU && eU && AU(jU, eU, UU)
        }))
      }))
    }

    function uU(UU, jU) {
      let {
        howl: eU,
        id: nU,
        restore: FU,
        input: OU,
        masterGain: pU
      } = jU;
      eU.off("stop", FU, nU), eU.off("end", FU, nU), TU.delete(UU), UU.disconnect(OU), UU.connect(pU)
    }

    function AU(UU, jU, eU) {
      const nU = KU.get(eU);
      if ((null === nU || void 0 === nU ? void 0 : nU.context) === UU) return nU;
      const {
        hz: FU,
        dry: TU,
        wet: wU
      } = OU[eU], qU = UU.createBiquadFilter();
      qU.type = "lowpass", qU.frequency.value = FU;
      const uU = UU.createGain();
      if (uU.gain.value = TU, qU.connect(uU).connect(jU), wU > 0) {
        const eU = UU.createConvolver();
        eU.buffer = function(UU) {
          const jU = Math.round(pU * UU.sampleRate),
            eU = UU.createBuffer(2, jU, UU.sampleRate);
          for (let nU = 0; nU < 2; nU++) {
            const UU = eU.getChannelData(nU);
            for (let eU = 0; eU < jU; eU++) UU[eU] = (2 * Math.random() - 1) * (1 - eU / jU) ** 3
          }
          return eU
        }(UU);
        const nU = UU.createGain();
        nU.gain.value = wU, qU.connect(eU).connect(nU).connect(jU)
      }
      return KU.set(eU, qU), qU
    }
  },
  38947: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => FU,
      h: () => nU
    });

    function nU(UU) {
      return UU.replace(/[_\-\s]*\d+$/, "") || UU
    }

    function FU(UU, jU, eU) {
      return eU <= 0 ? 0 : UU * eU / Math.max(jU, eU)
    }

    function OU(UU, jU) {
      const eU = UU.getDurationMs();
      return eU > 0 ? UU.loudness * Math.max(0, 1 - (jU - UU.startMs) / eU) : 0
    }
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = UU, this.maxPerGroup = jU, this.voices = []
      }
      admit(UU) {
        if (this.voices = this.voices.filter((UU => UU.isAlive())), null !== UU.group) {
          const jU = this.voices.filter((jU => jU.group === UU.group));
          if (jU.length >= this.maxPerGroup && !this.dropLeastWorth(jU, UU)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, UU)) && (this.voices.push(UU), !0)
      }
      dropLeastWorth(UU, jU) {
        let eU = null,
          nU = 1 / 0;
        for (const FU of UU) {
          if (!FU.canStop()) continue;
          const UU = OU(FU, jU.startMs);
          UU < nU && (eU = FU, nU = UU)
        }
        return !(!eU || jU.loudness < nU) && (this.voices.splice(this.voices.indexOf(eU), 1), eU.stop(), !0)
      }
    }
  },
  38969: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => tU,
      f: () => zU,
      i: () => aU
    });
    var nU = eU(1731),
      FU = eU(8051);
    const OU = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      pU = .08,
      KU = .1,
      TU = 30;
    let wU = null,
      qU = !1,
      uU = null,
      AU = null,
      lU = !1,
      JU = !1;

    function WU(UU) {
      return Math.min(2e4, UU.sampleRate / 2)
    }

    function aU(UU) {
      lU = UU, fU()
    }

    function zU(UU) {
      UU !== JU && (0, nU.k)("audio") && (0, nU.h)("audio", "lava: muffle " + (UU ? "on" : "off")), JU = UU, fU()
    }

    function fU() {
      const UU = JU ? "lava" : lU ? "water" : null;
      if (UU === uU) return;
      const {
        ctx: jU,
        masterGain: eU
      } = FU.howlerOutput;
      if (!jU || !eU) return uU = null, void((0, nU.k)("audio") && (0, nU.h)("audio", `muffle: no audio output yet, not muffled (${null!==UU&&void 0!==UU?UU:"out"})`));
      uU = UU, null !== AU && (clearTimeout(AU), AU = null), wU && wU.context === jU && qU || (wU = jU.createBiquadFilter(), wU.type = "lowpass", wU.Q.value = OU[null !== UU && void 0 !== UU ? UU : "water"].q, qU = !1);
      const {
        frequency: aU,
        Q: zU
      } = wU, fU = jU.currentTime;
      if (aU.cancelScheduledValues(fU), UU) {
        const {
          hz: FU,
          q: KU
        } = OU[UU];
        return qU ? (aU.setValueAtTime(aU.value, fU), zU.cancelScheduledValues(fU), zU.setValueAtTime(zU.value, fU), zU.linearRampToValueAtTime(KU, fU + pU)) : (aU.setValueAtTime(WU(jU), fU), zU.cancelScheduledValues(fU), zU.setValueAtTime(KU, fU), wU.connect(jU.destination), eU.connect(wU), DU(eU, jU.destination), qU = !0, (0, nU.k)("audio") && (0, nU.h)("audio", `${UU}: low-pass in the graph (context ${jU.state}, ${jU.sampleRate} Hz)`)), void aU.exponentialRampToValueAtTime(FU, fU + pU)
      }
      aU.setValueAtTime(aU.value, fU), aU.exponentialRampToValueAtTime(WU(jU), fU + KU), AU = setTimeout(HU, 1e3 * KU + TU)
    }

    function tU() {
      lU = !1, JU = !1, uU = null, null !== AU && (clearTimeout(AU), AU = null), HU()
    }

    function HU() {
      if (AU = null, !qU || !wU) return;
      qU = !1;
      const {
        masterGain: UU
      } = FU.howlerOutput, jU = wU.context;
      UU && UU.context === jU && (UU.connect(jU.destination), DU(UU, wU)), wU.disconnect(), (0, nU.k)("audio") && (0, nU.h)("audio", "muffle: low-pass out of the graph")
    }

    function DU(UU, jU) {
      try {
        UU.disconnect(jU)
      } catch {}
    }(0, FU.whenAudioOutput)((function() {
      (lU || JU) && fU()
    }))
  },
  38993: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      e: () => nU
    });
    class nU {
      constructor(UU) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = UU
      }
      setMultiplierType(UU, jU) {
        var eU;
        this.multipliers[UU] = jU, null === (eU = this._onUpdate) || void 0 === eU || eU.call(this)
      }
      removeMultiplier(UU) {
        var jU;
        delete this.multipliers[UU], null === (jU = this._onUpdate) || void 0 === jU || jU.call(this)
      }
      getMultiplierType(UU) {
        return this.multipliers[UU]
      }
      getTotalMultipliedVal() {
        let UU = 1;
        for (const jU in this.multipliers) UU *= this.multipliers[jU];
        return UU
      }
    }
    class FU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = UU
      }
      setBooleanType(UU, jU) {
        const eU = this._getTotalBooleanVal();
        this.booleans[UU] = !!jU;
        const nU = this.getTotalBooleanVal();
        var FU;
        nU !== eU && (null === (FU = this._onUpdate) || void 0 === FU || FU.call(this, nU, this.booleans));
        return nU
      }
      removeBoolean(UU) {
        const jU = this._getTotalBooleanVal();
        delete this.booleans[UU];
        const eU = this._getTotalBooleanVal();
        var nU;
        null !== eU && eU !== jU && (null === (nU = this._onUpdate) || void 0 === nU || nU.call(this, eU, this.booleans));
        return null !== eU && void 0 !== eU && eU
      }
      getBooleanType(UU) {
        return this.booleans[UU]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var UU;
        null === (UU = this._onUpdate) || void 0 === UU || UU.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class OU extends FU {
      getTotalBooleanVal() {
        const UU = this._getTotalBooleanVal();
        if (null === UU) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return UU
      }
      _getTotalBooleanVal() {
        let UU = !1,
          jU = !1;
        for (const eU in this.booleans) UU = !0, jU ||= this.booleans[eU];
        return UU ? jU : null
      }
    }
  },
  38984: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU,
      e: () => FU
    });
    const nU = 15,
      FU = 3
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);