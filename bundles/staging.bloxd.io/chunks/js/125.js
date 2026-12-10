export const id = 125;
export const ids = [123, 124, 125];
export const modules = {
  40333: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      countDecodesAs: () => rN,
      decodedAudio: () => dN
    });
    var tN = eN(5500),
      ON = eN(7287);
    const VN = ON.Howler,
      uN = new Map;
    let KN = 0;
    const HN = {
        song: 0,
        sound: 0
      },
      FN = new WeakMap,
      fN = new WeakSet;

    function rN(NN, nN) {
      return FN.set(NN, nN), NN
    }

    function dN() {
      return {
        bytes: KN,
        songsDecoded: HN.song,
        soundsDecoded: HN.sound
      }
    }

    function LN(NN) {
      if (fN.has(NN)) return;
      fN.add(NN);
      const nN = 1 === NN.decodeAudioData.length,
        eN = NN.decodeAudioData.bind(NN);
      NN.decodeAudioData = (NN, tN, ON) => {
        const fN = NN => {
          const nN = VN._howls.filter((NN => "loaded" !== NN._state));
          try {
            null === tN || void 0 === tN || tN(NN)
          } finally {
            const eN = nN.find((NN => "loaded" === NN._state));
            void 0 !== eN && "string" === typeof eN._src && function(NN, nN, eN) {
              var tN;
              KN += eN - (null !== (tN = uN.get(nN)) && void 0 !== tN ? tN : 0), uN.set(nN, eN);
              const ON = FN.get(NN);
              void 0 !== ON && HN[ON]++
            }(eN, eN._src, NN.length * NN.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return NN
        };
        if (!nN) return eN(NN, fN, ON);
        const rN = eN(NN).then(fN);
        return rN.catch((NN => {
          null === ON || void 0 === ON || ON(NN)
        })), rN
      }
    }(0, tN.i)(dN);
    const BN = ON.Howl.prototype,
      jN = BN.init;
    BN.init = function(NN) {
      return ON.Howler.volume(), VN.ctx && LN(VN.ctx), jN.call(this, NN)
    };
    const TN = BN.unload;
    BN.unload = function() {
      const NN = this._src,
        nN = TN.call(this);
      if ("string" !== typeof NN) return nN;
      const eN = uN.get(NN);
      return void 0 !== eN && function(NN) {
        return !VN._howls.some((nN => nN._src === NN || "string" === typeof nN._src && NN.indexOf(nN._src) >= 0))
      }(NN) && (uN.delete(NN), KN -= eN), nN
    }
  },
  40363: (NN, nN, eN) => {
    async function tN(NN) {
      const nN = await fetch(NN, {
        priority: "low"
      });
      if (!nN.ok) throw new Error(`Fetching ${NN} failed: HTTP ${nN.status}`);
      const eN = nN.body.getReader();
      for (; !(await eN.read()).done;);
    }
    eN.d(nN, {
      d: () => tN
    })
  },
  7287: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      Howl: () => ON.Howl,
      Howler: () => ON.Howler,
      howlerOutput: () => HN,
      howlerResumed: () => iN,
      musicOutput: () => YN,
      readyAudioContext: () => ZN,
      resumeHowler: () => JN,
      whenAudioOutput: () => TN
    });
    var tN, ON = eN(7289),
      VN = eN(5911),
      uN = eN(6675);
    const KN = ON.Howler,
      HN = KN;

    function FN() {
      var NN, nN;
      if (KN.ctx || !KN.usingWebAudio || "undefined" === typeof AudioContext || !(0, uN.j)()) return;
      const eN = navigator.audioSession;
      let tN;
      "auto" === (null === eN || void 0 === eN ? void 0 : eN.type) && (eN.type = "ambient");
      try {
        tN = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const ON = tN.createGain();
      ON.gain.setValueAtTime(KN._muted ? 0 : null !== (NN = KN._volume) && void 0 !== NN ? NN : 1, tN.currentTime), ON.connect(tN.destination), KN.ctx = tN, KN.masterGain = ON, null === (nN = KN._setup) || void 0 === nN || nN.call(KN)
    }
    KN._mobileUnloaded = !0;
    const fN = KN.volume.bind(ON.Howler);
    KN.volume = function() {
      return FN(), fN(...arguments)
    };
    const rN = KN.mute.bind(ON.Howler);
    KN.mute = NN => (FN(), rN(NN));
    const dN = ON.Howl.prototype,
      LN = dN.init;
    dN.init = function(NN) {
      return FN(), LN.call(this, NN)
    };
    let BN = [];
    const jN = KN._setup;

    function TN(NN) {
      KN.ctx && KN.masterGain ? NN() : BN.push(NN)
    }

    function hN() {
      for (; KN._html5AudioPool.length < KN.html5PoolSize;) {
        const NN = new Audio;
        NN._unlocked = !0, KN._releaseHtml5Audio(NN)
      }
      for (const nN of KN._howls)
        if (!nN._webAudio)
          for (const eN of nN._getSoundIds()) {
            var NN;
            const tN = null === (NN = nN._soundById(eN)) || void 0 === NN ? void 0 : NN._node;
            tN && !tN._unlocked && (tN._unlocked = !0, tN.load())
          }
    }
    KN._setup = function() {
      if (null === jN || void 0 === jN || jN.call(this), KN.ctx && KN.masterGain && BN.length > 0) {
        const nN = BN;
        BN = [];
        for (const eN of nN) try {
          eN()
        } catch (NN) {
          console.error("Audio output waiter failed", NN)
        }
      }
    }, (0, uN.j)() && (KN._unlockAudio = () => {
      const NN = KN.ctx;
      if (KN._audioUnlocked || !NN) return;
      KN.autoUnlock = !1;
      const nN = NN.createBuffer(1, 1, 22050);
      KN._scratchBuffer = nN;
      const eN = new AbortController;
      let tN = "afterPaint";
      const ON = () => {
          var tN;
          if (KN._audioUnlocked) return;
          null === (tN = KN._autoResume) || void 0 === tN || tN.call(KN);
          const ON = NN.createBufferSource();
          ON.buffer = nN, ON.connect(NN.destination), ON.start(0), NN.resume().catch((() => {})), ON.onended = () => {
            ON.disconnect(0), KN._audioUnlocked = !0, eN.abort();
            for (const NN of KN._howls) NN._emit("unlock")
          }
        },
        HN = () => {
          hN(), ON()
        },
        FN = nN => {
          if (hN(), "inTap" === tN) {
            if ("running" === NN.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), ON()
          } else "afterPaint" === tN && (tN = "queued", (0, VN.b)(nN.timeStamp, (() => {
            tN = "inTap", ON()
          })))
        };
      for (const VN of ["touchstart", "touchend"]) document.addEventListener(VN, HN, {
        capture: !0,
        signal: eN.signal
      });
      for (const VN of uN.b) document.addEventListener(VN, FN, {
        capture: !0,
        signal: eN.signal
      })
    });
    let RN = 0;
    const XN = null === (tN = KN._autoSuspend) || void 0 === tN ? void 0 : tN.bind(ON.Howler);

    function YN() {
      ZN();
      const {
        ctx: NN,
        masterGain: nN
      } = KN;
      return NN && nN ? {
        ctx: NN,
        destination: nN,
        holdAwake: NN => {
          var nN, eN;
          (RN += NN ? 1 : -1, NN) ? null === (nN = KN._autoResume) || void 0 === nN || nN.call(KN): null === (eN = KN._autoSuspend) || void 0 === eN || eN.call(KN)
        },
        sleep: () => {
          var nN;
          if (RN > 0 || "suspending" === KN.state || "running" !== NN.state) return;
          gN(), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN);
          const eN = KN._suspendTimer;
          if (null === eN || void 0 === eN) return;
          clearTimeout(eN), KN._suspendTimer = null, KN.state = "suspending";
          const tN = () => {
            var NN, nN;
            (KN.state = "suspended", KN._resumeAfterSuspend) && (delete KN._resumeAfterSuspend, null === (NN = KN._autoResume) || void 0 === NN || NN.call(KN), null === (nN = KN._autoSuspend) || void 0 === nN || nN.call(KN))
          };
          NN.suspend().then(tN, tN)
        },
        wake: JN
      } : null
    }

    function gN() {
      KN._suspendTimer && (clearTimeout(KN._suspendTimer), KN._suspendTimer = null)
    }

    function JN() {
      const NN = KN.ctx;
      if (NN && "running" !== NN.state) {
        if ("suspending" === KN.state) return KN._resumeAfterSuspend = !0, void NN.resume().catch((() => {}));
        gN(), NN.resume().then(wN, (() => {}))
      }
    }

    function iN() {
      "suspending" !== KN.state ? wN() : KN._resumeAfterSuspend = !0
    }

    function wN() {
      var NN;
      KN.state = "running";
      for (const nN of KN._howls) nN._emit("resume");
      null === (NN = KN._autoSuspend) || void 0 === NN || NN.call(KN)
    }

    function ZN() {
      var NN;
      (KN.volume(), KN.ctx && KN.autoUnlock) && (null === (NN = KN._unlockAudio) || void 0 === NN || NN.call(KN))
    }
    XN && (KN._autoSuspend = () => RN > 0 ? ON.Howler : XN())
  },
  40352: (NN, nN, eN) => {
    function tN(NN, nN) {
      let {
        afterJoin: eN,
        joining: tN,
        idle: ON,
        fetchFile: VN,
        HV: uN = () => !1
      } = nN;
      const KN = nN => {
        nN >= NN.length || uN() || eN((() => {
          ON((() => {
            uN() || (tN() ? KN(nN) : VN(NN[nN]).catch((() => {})).finally((() => {
              KN(nN + 1)
            })))
          }))
        }))
      };
      KN(0)
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  40344: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => tN
    });
    const tN = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40378: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      f: () => KN,
      g: () => uN
    });
    const tN = 4;
    let ON = null;

    function VN(NN) {
      return ON = NN, () => {
        ON === NN && (ON = null)
      }
    }

    function uN() {
      return null !== ON
    }

    function KN(NN, nN, eN, VN) {
      const uN = function(NN, nN) {
        return "randomCannon" === NN || "randomFirecracker" === NN ? "explosion" : NN.startsWith("gun") ? /_shot_|^headshot/.test(nN) ? "combat" : null : NN.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(nN) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(nN) ? "container" : null
      }(NN, nN);
      if (null === uN || !ON) return;
      eN * eN + VN * VN >= tN && ON(uN, Math.PI / 2 - Math.atan2(VN, eN))
    }
  },
  40355: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => rN
    });
    var tN = eN(21),
      ON = eN(40324),
      VN = eN(1269),
      uN = eN(40363),
      KN = eN(7287),
      HN = eN(906),
      FN = eN(40352);
    const fN = {
        afterJoin: NN => {
          (0, VN.b)(tN.d.get("gameState"), NN)
        },
        joining: () => (0, VN.f)(tN.d.get("gameState")),
        idle: HN.b
      },
      rN = function(NN) {
        const nN = new Set,
          eN = new Set,
          tN = nN => nN.flatMap((nN => {
            const eN = (tN = (0, ON.q)(nN).src, VN = NN.canPlay, tN.find((NN => {
              var nN;
              const eN = null === (nN = /\.([^.]+)$/.exec(NN.split("?", 1)[0])) || void 0 === nN ? void 0 : nN[1];
              return void 0 !== eN && VN(eN.toLowerCase())
            })));
            var tN, VN;
            return void 0 === eN ? [] : [eN]
          }));
        return VN => {
          var uN;
          const KN = (0, ON.i)(VN),
            HN = [];
          nN.has(KN) || (nN.add(KN), HN.push(...tN((0, ON.k)(KN).filter((NN => NN !== VN)))));
          const [fN, rN] = null !== (uN = [...ON.d].find((NN => {
            let [, nN] = NN;
            return nN.includes(KN)
          }))) && void 0 !== uN ? uN : [void 0, []];
          if (void 0 !== fN && !eN.has(fN)) {
            eN.add(fN);
            for (const NN of rN) nN.has(NN) || (nN.add(NN), HN.push(...tN((0, ON.k)(NN))))
          }
          HN.length > 0 && (0, FN.c)(HN, NN)
        }
      }({
        ...fN,
        fetchFile: uN.d,
        canPlay: NN => !!KN.Howler.codecs(NN)
      })
  },
  40387: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      g: () => fN
    });
    var tN = eN(7287),
      ON = eN(906);
    const VN = {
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
      uN = 2.2,
      KN = new Map,
      HN = new WeakMap;

    function FN(NN, nN, eN) {
      var ON;
      const VN = NN,
        uN = VN._webAudio ? null === (ON = VN._soundById(nN)) || void 0 === ON ? void 0 : ON._node : void 0,
        {
          ctx: KN,
          masterGain: FN
        } = tN.howlerOutput;
      if (!uN || !KN || !FN) return;
      const fN = HN.get(uN);
      if ((null === fN || void 0 === fN ? void 0 : fN.id) === nN && fN.muffle === eN) return;
      if (fN && rN(uN, fN), null === eN) return;
      const LN = dN(KN, FN, eN);
      uN.disconnect(FN), uN.connect(LN);
      const BN = () => {
        const NN = HN.get(uN);
        (null === NN || void 0 === NN ? void 0 : NN.id) === nN && rN(uN, NN)
      };
      HN.set(uN, {
        howl: VN,
        id: nN,
        muffle: eN,
        restore: BN,
        input: LN,
        masterGain: FN
      }), VN.once("stop", BN, nN), VN.loop(nN) || VN.once("end", BN, nN)
    }

    function fN(NN) {
      (0, tN.whenAudioOutput)((() => {
        (0, ON.b)((() => {
          const {
            ctx: nN,
            masterGain: eN
          } = tN.howlerOutput;
          nN && eN && dN(nN, eN, NN)
        }))
      }))
    }

    function rN(NN, nN) {
      let {
        howl: eN,
        id: tN,
        restore: ON,
        input: VN,
        masterGain: uN
      } = nN;
      eN.off("stop", ON, tN), eN.off("end", ON, tN), HN.delete(NN), NN.disconnect(VN), NN.connect(uN)
    }

    function dN(NN, nN, eN) {
      const tN = KN.get(eN);
      if ((null === tN || void 0 === tN ? void 0 : tN.context) === NN) return tN;
      const {
        hz: ON,
        dry: HN,
        wet: FN
      } = VN[eN], fN = NN.createBiquadFilter();
      fN.type = "lowpass", fN.frequency.value = ON;
      const rN = NN.createGain();
      if (rN.gain.value = HN, fN.connect(rN).connect(nN), FN > 0) {
        const eN = NN.createConvolver();
        eN.buffer = function(NN) {
          const nN = Math.round(uN * NN.sampleRate),
            eN = NN.createBuffer(2, nN, NN.sampleRate);
          for (let tN = 0; tN < 2; tN++) {
            const NN = eN.getChannelData(tN);
            for (let eN = 0; eN < nN; eN++) NN[eN] = (2 * Math.random() - 1) * (1 - eN / nN) ** 3
          }
          return eN
        }(NN);
        const tN = NN.createGain();
        tN.gain.value = FN, fN.connect(eN).connect(tN).connect(nN)
      }
      return KN.set(eN, fN), fN
    }
  },
  40342: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => ON,
      h: () => tN
    });

    function tN(NN) {
      return NN.replace(/[_\-\s]*\d+$/, "") || NN
    }

    function ON(NN, nN, eN) {
      return eN <= 0 ? 0 : NN * eN / Math.max(nN, eN)
    }

    function VN(NN, nN) {
      const eN = NN.getDurationMs();
      return eN > 0 ? NN.loudness * Math.max(0, 1 - (nN - NN.startMs) / eN) : 0
    }
    class uN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = NN, this.maxPerGroup = nN, this.voices = []
      }
      admit(NN) {
        if (this.voices = this.voices.filter((NN => NN.isAlive())), null !== NN.group) {
          const nN = this.voices.filter((nN => nN.group === NN.group));
          if (nN.length >= this.maxPerGroup && !this.dropLeastWorth(nN, NN)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, NN)) && (this.voices.push(NN), !0)
      }
      dropLeastWorth(NN, nN) {
        let eN = null,
          tN = 1 / 0;
        for (const ON of NN) {
          if (!ON.canStop()) continue;
          const NN = VN(ON, nN.startMs);
          NN < tN && (eN = ON, tN = NN)
        }
        return !(!eN || nN.loudness < tN) && (this.voices.splice(this.voices.indexOf(eN), 1), eN.stop(), !0)
      }
    }
  },
  40369: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => hN,
      d: () => TN
    });
    var tN = eN(2892),
      ON = eN(7287);
    const VN = 1600,
      uN = 1,
      KN = .08,
      HN = .1,
      FN = 30;
    let fN = null,
      rN = !1,
      dN = !1,
      LN = null,
      BN = !1;

    function jN(NN) {
      return Math.min(2e4, NN.sampleRate / 2)
    }

    function TN(NN) {
      if (BN = NN, NN === dN) return;
      const {
        ctx: nN,
        masterGain: eN
      } = ON.howlerOutput;
      if (!nN || !eN) return dN = !1, void((0, tN.n)("audio") && (0, tN.l)("audio", `water: no audio output yet, not muffled (${NN?"under":"out"})`));
      dN = NN, null !== LN && (clearTimeout(LN), LN = null), fN && fN.context === nN && rN || (fN = nN.createBiquadFilter(), fN.type = "lowpass", fN.Q.value = uN, rN = !1);
      const TN = fN.frequency,
        hN = nN.currentTime;
      if (TN.cancelScheduledValues(hN), NN) return rN ? TN.setValueAtTime(TN.value, hN) : (TN.setValueAtTime(jN(nN), hN), fN.connect(nN.destination), eN.connect(fN), XN(eN, nN.destination), rN = !0, (0, tN.n)("audio") && (0, tN.l)("audio", `water: low-pass in the graph (context ${nN.state}, ${nN.sampleRate} Hz)`)), void TN.exponentialRampToValueAtTime(VN, hN + KN);
      TN.setValueAtTime(TN.value, hN), TN.exponentialRampToValueAtTime(jN(nN), hN + HN), LN = setTimeout(RN, 1e3 * HN + FN)
    }

    function hN() {
      BN = !1, dN = !1, null !== LN && (clearTimeout(LN), LN = null), RN()
    }

    function RN() {
      if (LN = null, !rN || !fN) return;
      rN = !1;
      const {
        masterGain: NN
      } = ON.howlerOutput, nN = fN.context;
      NN && NN.context === nN && (NN.connect(nN.destination), XN(NN, fN)), fN.disconnect(), (0, tN.n)("audio") && (0, tN.l)("audio", "water: low-pass out of the graph")
    }

    function XN(NN, nN) {
      try {
        NN.disconnect(nN)
      } catch {}
    }(0, ON.whenAudioOutput)((function() {
      BN && TN(!0)
    }))
  },
  40394: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => uN,
      h: () => tN
    });
    class tN {
      constructor(NN) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = NN
      }
      setMultiplierType(NN, nN) {
        var eN;
        this.multipliers[NN] = nN, null === (eN = this._onUpdate) || void 0 === eN || eN.call(this)
      }
      removeMultiplier(NN) {
        var nN;
        delete this.multipliers[NN], null === (nN = this._onUpdate) || void 0 === nN || nN.call(this)
      }
      getMultiplierType(NN) {
        return this.multipliers[NN]
      }
      getTotalMultipliedVal() {
        let NN = 1;
        for (const nN in this.multipliers) NN *= this.multipliers[nN];
        return NN
      }
    }
    class ON {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = NN
      }
      setBooleanType(NN, nN) {
        const eN = this._getTotalBooleanVal();
        this.booleans[NN] = !!nN;
        const tN = this.getTotalBooleanVal();
        var ON;
        tN !== eN && (null === (ON = this._onUpdate) || void 0 === ON || ON.call(this, tN, this.booleans));
        return tN
      }
      removeBoolean(NN) {
        const nN = this._getTotalBooleanVal();
        delete this.booleans[NN];
        const eN = this._getTotalBooleanVal();
        var tN;
        null !== eN && eN !== nN && (null === (tN = this._onUpdate) || void 0 === tN || tN.call(this, eN, this.booleans));
        return null !== eN && void 0 !== eN && eN
      }
      getBooleanType(NN) {
        return this.booleans[NN]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var NN;
        null === (NN = this._onUpdate) || void 0 === NN || NN.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class VN extends ON {
      getTotalBooleanVal() {
        const NN = this._getTotalBooleanVal();
        if (null === NN) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return NN
      }
      _getTotalBooleanVal() {
        let NN = !1,
          nN = !0;
        for (const eN in this.booleans) NN = !0, nN &&= this.booleans[eN];
        return NN ? nN : null
      }
    }
    class uN extends ON {
      getTotalBooleanVal() {
        const NN = this._getTotalBooleanVal();
        if (null === NN) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return NN
      }
      _getTotalBooleanVal() {
        let NN = !1,
          nN = !1;
        for (const eN in this.booleans) NN = !0, nN ||= this.booleans[eN];
        return NN ? nN : null
      }
    }
  },
  40391: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => tN,
      g: () => ON
    });
    const tN = 15,
      ON = 3,
      VN = 30
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);