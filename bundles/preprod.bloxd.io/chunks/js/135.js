export const id = 135;
export const ids = [132, 134, 135];
export const modules = {
  38402: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      countDecodesAs: () => xI,
      decodedAudio: () => kI
    });
    var pI = iI(6074),
      rI = iI(7927);
    const mI = rI.Howler,
      EI = new Map;
    let gI = 0;
    const wI = {
        song: 0,
        sound: 0
      },
      MI = new WeakMap,
      uI = new WeakSet;

    function xI(II, JI) {
      return MI.set(II, JI), II
    }

    function kI() {
      return {
        bytes: gI,
        songsDecoded: wI.song,
        soundsDecoded: wI.sound
      }
    }

    function eI(II) {
      if (uI.has(II)) return;
      uI.add(II);
      const JI = 1 === II.decodeAudioData.length,
        iI = II.decodeAudioData.bind(II);
      II.decodeAudioData = (II, pI, rI) => {
        const uI = II => {
          const JI = mI._howls.filter((II => "loaded" !== II._state));
          try {
            null === pI || void 0 === pI || pI(II)
          } finally {
            const iI = JI.find((II => "loaded" === II._state));
            void 0 !== iI && "string" === typeof iI._src && function(II, JI, iI) {
              var pI;
              gI += iI - (null !== (pI = EI.get(JI)) && void 0 !== pI ? pI : 0), EI.set(JI, iI);
              const rI = MI.get(II);
              void 0 !== rI && wI[rI]++
            }(iI, iI._src, II.length * II.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return II
        };
        if (!JI) return iI(II, uI, rI);
        const xI = iI(II).then(uI);
        return xI.catch((II => {
          null === rI || void 0 === rI || rI(II)
        })), xI
      }
    }(0, pI.f)(kI);
    const PI = rI.Howl.prototype,
      DI = PI.init;
    PI.init = function(II) {
      return rI.Howler.volume(), mI.ctx && eI(mI.ctx), DI.call(this, II)
    };
    const LI = PI.unload;
    PI.unload = function() {
      const II = this._src,
        JI = LI.call(this);
      if ("string" !== typeof II) return JI;
      const iI = EI.get(II);
      return void 0 !== iI && function(II) {
        return !mI._howls.some((JI => JI._src === II || "string" === typeof JI._src && II.indexOf(JI._src) >= 0))
      }(II) && (EI.delete(II), gI -= iI), JI
    }
  },
  38436: (II, JI, iI) => {
    async function pI(II) {
      const JI = await fetch(II, {
        priority: "low"
      });
      if (!JI.ok) throw new Error(`Fetching ${II} failed: HTTP ${JI.status}`);
      const iI = JI.body.getReader();
      for (; !(await iI.read()).done;);
    }
    iI.d(JI, {
      e: () => pI
    })
  },
  7927: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      Howl: () => rI.Howl,
      Howler: () => rI.Howler,
      howlerOutput: () => wI,
      howlerResumed: () => yI,
      musicOutput: () => hI,
      readyAudioContext: () => nI,
      resumeHowler: () => KI,
      whenAudioOutput: () => LI
    });
    var pI, rI = iI(7931),
      mI = iI(6468),
      EI = iI(7280);
    const gI = rI.Howler,
      wI = gI;

    function MI() {
      var II, JI;
      if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, EI.k)()) return;
      const iI = navigator.audioSession;
      let pI;
      "auto" === (null === iI || void 0 === iI ? void 0 : iI.type) && (iI.type = "ambient");
      try {
        pI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const rI = pI.createGain();
      rI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, pI.currentTime), rI.connect(pI.destination), gI.ctx = pI, gI.masterGain = rI, null === (JI = gI._setup) || void 0 === JI || JI.call(gI)
    }
    gI._mobileUnloaded = !0;
    const uI = gI.volume.bind(rI.Howler);
    gI.volume = function() {
      return MI(), uI(...arguments)
    };
    const xI = gI.mute.bind(rI.Howler);
    gI.mute = II => (MI(), xI(II));
    const kI = rI.Howl.prototype,
      eI = kI.init;
    kI.init = function(II) {
      return MI(), eI.call(this, II)
    };
    let PI = [];
    const DI = gI._setup;

    function LI(II) {
      gI.ctx && gI.masterGain ? II() : PI.push(II)
    }

    function XI() {
      for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, gI._releaseHtml5Audio(II)
      }
      for (const JI of gI._howls)
        if (!JI._webAudio)
          for (const iI of JI._getSoundIds()) {
            var II;
            const pI = null === (II = JI._soundById(iI)) || void 0 === II ? void 0 : II._node;
            pI && !pI._unlocked && (pI._unlocked = !0, pI.load())
          }
    }
    gI._setup = function() {
      if (null === DI || void 0 === DI || DI.call(this), gI.ctx && gI.masterGain && PI.length > 0) {
        const JI = PI;
        PI = [];
        for (const iI of JI) try {
          iI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, EI.k)() && (gI._unlockAudio = () => {
      const II = gI.ctx;
      if (gI._audioUnlocked || !II) return;
      gI.autoUnlock = !1;
      const JI = II.createBuffer(1, 1, 22050);
      gI._scratchBuffer = JI;
      const iI = new AbortController;
      let pI = "afterPaint";
      const rI = () => {
          var pI;
          if (gI._audioUnlocked) return;
          null === (pI = gI._autoResume) || void 0 === pI || pI.call(gI);
          const rI = II.createBufferSource();
          rI.buffer = JI, rI.connect(II.destination), rI.start(0), II.resume().catch((() => {})), rI.onended = () => {
            rI.disconnect(0), gI._audioUnlocked = !0, iI.abort();
            for (const II of gI._howls) II._emit("unlock")
          }
        },
        wI = () => {
          XI(), rI()
        },
        MI = JI => {
          if (XI(), "inTap" === pI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), rI()
          } else "afterPaint" === pI && (pI = "queued", (0, mI.e)(JI.timeStamp, (() => {
            pI = "inTap", rI()
          })))
        };
      for (const mI of ["touchstart", "touchend"]) document.addEventListener(mI, wI, {
        capture: !0,
        signal: iI.signal
      });
      for (const mI of EI.c) document.addEventListener(mI, MI, {
        capture: !0,
        signal: iI.signal
      })
    });
    let HI = 0;
    const qI = null === (pI = gI._autoSuspend) || void 0 === pI ? void 0 : pI.bind(rI.Howler);

    function hI() {
      nI();
      const {
        ctx: II,
        masterGain: JI
      } = gI;
      return II && JI ? {
        ctx: II,
        destination: JI,
        holdAwake: II => {
          var JI, iI;
          (HI += II ? 1 : -1, II) ? null === (JI = gI._autoResume) || void 0 === JI || JI.call(gI): null === (iI = gI._autoSuspend) || void 0 === iI || iI.call(gI)
        },
        sleep: () => {
          var JI;
          if (HI > 0 || "suspending" === gI.state || "running" !== II.state) return;
          ZI(), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI);
          const iI = gI._suspendTimer;
          if (null === iI || void 0 === iI) return;
          clearTimeout(iI), gI._suspendTimer = null, gI.state = "suspending";
          const pI = () => {
            var II, JI;
            (gI.state = "suspended", gI._resumeAfterSuspend) && (delete gI._resumeAfterSuspend, null === (II = gI._autoResume) || void 0 === II || II.call(gI), null === (JI = gI._autoSuspend) || void 0 === JI || JI.call(gI))
          };
          II.suspend().then(pI, pI)
        },
        wake: KI
      } : null
    }

    function ZI() {
      gI._suspendTimer && (clearTimeout(gI._suspendTimer), gI._suspendTimer = null)
    }

    function KI() {
      const II = gI.ctx;
      if (II && "running" !== II.state) {
        if ("suspending" === gI.state) return gI._resumeAfterSuspend = !0, void II.resume().catch((() => {}));
        ZI(), II.resume().then(cI, (() => {}))
      }
    }

    function yI() {
      "suspending" !== gI.state ? cI() : gI._resumeAfterSuspend = !0
    }

    function cI() {
      var II;
      gI.state = "running";
      for (const JI of gI._howls) JI._emit("resume");
      null === (II = gI._autoSuspend) || void 0 === II || II.call(gI)
    }

    function nI() {
      var II;
      (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
    }
    qI && (gI._autoSuspend = () => HI > 0 ? rI.Howler : qI()), Promise.all([iI.e(253), iI.e(252)]).then((() => iI(12950))).catch((II => {
      console.error("Button click sound failed to load", II)
    }))
  },
  38428: (II, JI, iI) => {
    function pI(II, JI) {
      let {
        afterJoin: iI,
        joining: pI,
        idle: rI,
        fetchFile: mI,
        lJ: EI = () => !1
      } = JI;
      const gI = JI => {
        JI >= II.length || EI() || iI((() => {
          rI((() => {
            EI() || (pI() ? gI(JI) : mI(II[JI]).catch((() => {})).finally((() => {
              gI(JI + 1)
            })))
          }))
        }))
      };
      gI(0)
    }
    iI.d(JI, {
      e: () => pI
    })
  },
  38419: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI
    });
    const pI = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38449: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      e: () => gI,
      g: () => EI
    });
    const pI = 4;
    let rI = null;

    function mI(II) {
      return rI = II, () => {
        rI === II && (rI = null)
      }
    }

    function EI() {
      return null !== rI
    }

    function gI(II, JI, iI, mI) {
      const EI = function(II, JI) {
        return "randomCannon" === II || "randomFirecracker" === II ? "explosion" : II.startsWith("gun") ? /_shot_|^headshot/.test(JI) ? "combat" : null : II.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(JI) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(JI) ? "container" : null
      }(II, JI);
      if (null === EI || !rI) return;
      iI * iI + mI * mI >= pI && rI(EI, Math.PI / 2 - Math.atan2(mI, iI))
    }
  },
  38432: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      f: () => xI
    });
    var pI = iI(12),
      rI = iI(12961),
      mI = iI(1301),
      EI = iI(38436),
      gI = iI(7927),
      wI = iI(976),
      MI = iI(38428);
    const uI = {
        afterJoin: II => {
          (0, mI.e)(pI.d.get("gameState"), II)
        },
        joining: () => (0, mI.g)(pI.d.get("gameState")),
        idle: wI.b
      },
      xI = function(II) {
        const JI = new Set,
          iI = new Set,
          pI = JI => JI.flatMap((JI => {
            const iI = (pI = (0, rI.w)(JI).src, mI = II.canPlay, pI.find((II => {
              var JI;
              const iI = null === (JI = /\.([^.]+)$/.exec(II.split("?", 1)[0])) || void 0 === JI ? void 0 : JI[1];
              return void 0 !== iI && mI(iI.toLowerCase())
            })));
            var pI, mI;
            return void 0 === iI ? [] : [iI]
          }));
        return mI => {
          var EI;
          const gI = (0, rI.l)(mI),
            wI = [];
          JI.has(gI) || (JI.add(gI), wI.push(...pI((0, rI.n)(gI).filter((II => II !== mI)))));
          const [uI, xI] = null !== (EI = [...rI.c].find((II => {
            let [, JI] = II;
            return JI.includes(gI)
          }))) && void 0 !== EI ? EI : [void 0, []];
          if (void 0 !== uI && !iI.has(uI)) {
            iI.add(uI);
            for (const II of xI) JI.has(II) || (JI.add(II), wI.push(...pI((0, rI.n)(II))))
          }
          wI.length > 0 && (0, MI.e)(wI, II)
        }
      }({
        ...uI,
        fetchFile: EI.e,
        canPlay: II => !!gI.Howler.codecs(II)
      })
  },
  38453: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      f: () => uI
    });
    var pI = iI(7927),
      rI = iI(976);
    const mI = {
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
      EI = 2.2,
      gI = new Map,
      wI = new WeakMap;

    function MI(II, JI, iI) {
      var rI;
      const mI = II,
        EI = mI._webAudio ? null === (rI = mI._soundById(JI)) || void 0 === rI ? void 0 : rI._node : void 0,
        {
          ctx: gI,
          masterGain: MI
        } = pI.howlerOutput;
      if (!EI || !gI || !MI) return;
      const uI = wI.get(EI);
      if ((null === uI || void 0 === uI ? void 0 : uI.id) === JI && uI.muffle === iI) return;
      if (uI && xI(EI, uI), null === iI) return;
      const eI = kI(gI, MI, iI);
      EI.disconnect(MI), EI.connect(eI);
      const PI = () => {
        const II = wI.get(EI);
        (null === II || void 0 === II ? void 0 : II.id) === JI && xI(EI, II)
      };
      wI.set(EI, {
        howl: mI,
        id: JI,
        muffle: iI,
        restore: PI,
        input: eI,
        masterGain: MI
      }), mI.once("stop", PI, JI), mI.loop(JI) || mI.once("end", PI, JI)
    }

    function uI(II) {
      (0, pI.whenAudioOutput)((() => {
        (0, rI.b)((() => {
          const {
            ctx: JI,
            masterGain: iI
          } = pI.howlerOutput;
          JI && iI && kI(JI, iI, II)
        }))
      }))
    }

    function xI(II, JI) {
      let {
        howl: iI,
        id: pI,
        restore: rI,
        input: mI,
        masterGain: EI
      } = JI;
      iI.off("stop", rI, pI), iI.off("end", rI, pI), wI.delete(II), II.disconnect(mI), II.connect(EI)
    }

    function kI(II, JI, iI) {
      const pI = gI.get(iI);
      if ((null === pI || void 0 === pI ? void 0 : pI.context) === II) return pI;
      const {
        hz: rI,
        dry: wI,
        wet: MI
      } = mI[iI], uI = II.createBiquadFilter();
      uI.type = "lowpass", uI.frequency.value = rI;
      const xI = II.createGain();
      if (xI.gain.value = wI, uI.connect(xI).connect(JI), MI > 0) {
        const iI = II.createConvolver();
        iI.buffer = function(II) {
          const JI = Math.round(EI * II.sampleRate),
            iI = II.createBuffer(2, JI, II.sampleRate);
          for (let pI = 0; pI < 2; pI++) {
            const II = iI.getChannelData(pI);
            for (let iI = 0; iI < JI; iI++) II[iI] = (2 * Math.random() - 1) * (1 - iI / JI) ** 3
          }
          return iI
        }(II);
        const pI = II.createGain();
        pI.gain.value = MI, uI.connect(iI).connect(pI).connect(JI)
      }
      return gI.set(iI, uI), uI
    }
  },
  38413: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      h: () => rI,
      l: () => pI
    });

    function pI(II) {
      return II.replace(/[_\-\s]*\d+$/, "") || II
    }

    function rI(II, JI, iI) {
      return iI <= 0 ? 0 : II * iI / Math.max(JI, iI)
    }

    function mI(II, JI) {
      const iI = II.getDurationMs();
      return iI > 0 ? II.loudness * Math.max(0, 1 - (JI - II.startMs) / iI) : 0
    }
    class EI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = II, this.maxPerGroup = JI, this.voices = []
      }
      admit(II) {
        if (this.voices = this.voices.filter((II => II.isAlive())), null !== II.group) {
          const JI = this.voices.filter((JI => JI.group === II.group));
          if (JI.length >= this.maxPerGroup && !this.dropLeastWorth(JI, II)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, II)) && (this.voices.push(II), !0)
      }
      dropLeastWorth(II, JI) {
        let iI = null,
          pI = 1 / 0;
        for (const rI of II) {
          if (!rI.canStop()) continue;
          const II = mI(rI, JI.startMs);
          II < pI && (iI = rI, pI = II)
        }
        return !(!iI || JI.loudness < pI) && (this.voices.splice(this.voices.indexOf(iI), 1), iI.stop(), !0)
      }
    }
  },
  38443: (II, JI, iI) => {
    iI.d(JI, {
      d: () => qI,
      h: () => XI,
      j: () => LI
    });
    var pI = iI(1746),
      rI = iI(7927);
    const mI = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      EI = .08,
      gI = .1,
      wI = 30;
    let MI = null,
      uI = !1,
      xI = null,
      kI = null,
      eI = !1,
      PI = !1;

    function DI(II) {
      return Math.min(2e4, II.sampleRate / 2)
    }

    function LI(II) {
      eI = II, HI()
    }

    function XI(II) {
      II !== PI && (0, pI.r)("audio") && (0, pI.k)("audio", "lava: muffle " + (II ? "on" : "off")), PI = II, HI()
    }

    function HI() {
      const II = PI ? "lava" : eI ? "water" : null;
      if (II === xI) return;
      const {
        ctx: JI,
        masterGain: iI
      } = rI.howlerOutput;
      if (!JI || !iI) return xI = null, void((0, pI.r)("audio") && (0, pI.k)("audio", `muffle: no audio output yet, not muffled (${null!==II&&void 0!==II?II:"out"})`));
      xI = II, null !== kI && (clearTimeout(kI), kI = null), MI && MI.context === JI && uI || (MI = JI.createBiquadFilter(), MI.type = "lowpass", MI.Q.value = mI[null !== II && void 0 !== II ? II : "water"].q, uI = !1);
      const {
        frequency: LI,
        Q: XI
      } = MI, HI = JI.currentTime;
      if (LI.cancelScheduledValues(HI), II) {
        const {
          hz: rI,
          q: gI
        } = mI[II];
        return uI ? (LI.setValueAtTime(LI.value, HI), XI.cancelScheduledValues(HI), XI.setValueAtTime(XI.value, HI), XI.linearRampToValueAtTime(gI, HI + EI)) : (LI.setValueAtTime(DI(JI), HI), XI.cancelScheduledValues(HI), XI.setValueAtTime(gI, HI), MI.connect(JI.destination), iI.connect(MI), ZI(iI, JI.destination), uI = !0, (0, pI.r)("audio") && (0, pI.k)("audio", `${II}: low-pass in the graph (context ${JI.state}, ${JI.sampleRate} Hz)`)), void LI.exponentialRampToValueAtTime(rI, HI + EI)
      }
      LI.setValueAtTime(LI.value, HI), LI.exponentialRampToValueAtTime(DI(JI), HI + gI), kI = setTimeout(hI, 1e3 * gI + wI)
    }

    function qI() {
      eI = !1, PI = !1, xI = null, null !== kI && (clearTimeout(kI), kI = null), hI()
    }

    function hI() {
      if (kI = null, !uI || !MI) return;
      uI = !1;
      const {
        masterGain: II
      } = rI.howlerOutput, JI = MI.context;
      II && II.context === JI && (II.connect(JI.destination), ZI(II, MI)), MI.disconnect(), (0, pI.r)("audio") && (0, pI.k)("audio", "muffle: low-pass out of the graph")
    }

    function ZI(II, JI) {
      try {
        II.disconnect(JI)
      } catch {}
    }(0, rI.whenAudioOutput)((function() {
      (eI || PI) && HI()
    }))
  },
  38469: (II, JI, iI) => {
    iI.d(JI, {
      d: () => mI,
      g: () => pI
    });
    class pI {
      constructor(II) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = II
      }
      setMultiplierType(II, JI) {
        var iI;
        this.multipliers[II] = JI, null === (iI = this._onUpdate) || void 0 === iI || iI.call(this)
      }
      removeMultiplier(II) {
        var JI;
        delete this.multipliers[II], null === (JI = this._onUpdate) || void 0 === JI || JI.call(this)
      }
      getMultiplierType(II) {
        return this.multipliers[II]
      }
      getTotalMultipliedVal() {
        let II = 1;
        for (const JI in this.multipliers) II *= this.multipliers[JI];
        return II
      }
    }
    class rI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = II
      }
      setBooleanType(II, JI) {
        const iI = this._getTotalBooleanVal();
        this.booleans[II] = !!JI;
        const pI = this.getTotalBooleanVal();
        var rI;
        pI !== iI && (null === (rI = this._onUpdate) || void 0 === rI || rI.call(this, pI, this.booleans));
        return pI
      }
      removeBoolean(II) {
        const JI = this._getTotalBooleanVal();
        delete this.booleans[II];
        const iI = this._getTotalBooleanVal();
        var pI;
        null !== iI && iI !== JI && (null === (pI = this._onUpdate) || void 0 === pI || pI.call(this, iI, this.booleans));
        return null !== iI && void 0 !== iI && iI
      }
      getBooleanType(II) {
        return this.booleans[II]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var II;
        null === (II = this._onUpdate) || void 0 === II || II.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class mI extends rI {
      getTotalBooleanVal() {
        const II = this._getTotalBooleanVal();
        if (null === II) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return II
      }
      _getTotalBooleanVal() {
        let II = !1,
          JI = !1;
        for (const iI in this.booleans) II = !0, JI ||= this.booleans[iI];
        return II ? JI : null
      }
    }
  },
  38461: (II, JI, iI) => {
    iI.d(JI, {
      e: () => pI,
      h: () => rI
    });
    const pI = 15,
      rI = 3
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);