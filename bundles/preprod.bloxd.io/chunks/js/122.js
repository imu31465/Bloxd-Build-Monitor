export const id = 122;
export const ids = [120, 121, 122];
export const modules = {
  39456: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      countDecodesAs: () => AI,
      decodedAudio: () => cI
    });
    var WI = sI(4720),
      QI = sI(6515);
    const TI = QI.Howler,
      eI = new Map;
    let gI = 0;
    const MI = {
        song: 0,
        sound: 0
      },
      OI = new WeakMap,
      lI = new WeakSet;

    function AI(II, RI) {
      return OI.set(II, RI), II
    }

    function cI() {
      return {
        bytes: gI,
        songsDecoded: MI.song,
        soundsDecoded: MI.sound
      }
    }

    function zI(II) {
      if (lI.has(II)) return;
      lI.add(II);
      const RI = 1 === II.decodeAudioData.length,
        sI = II.decodeAudioData.bind(II);
      II.decodeAudioData = (II, WI, QI) => {
        const lI = II => {
          const RI = TI._howls.filter((II => "loaded" !== II._state));
          try {
            null === WI || void 0 === WI || WI(II)
          } finally {
            const sI = RI.find((II => "loaded" === II._state));
            void 0 !== sI && "string" === typeof sI._src && function(II, RI, sI) {
              var WI;
              gI += sI - (null !== (WI = eI.get(RI)) && void 0 !== WI ? WI : 0), eI.set(RI, sI);
              const QI = OI.get(II);
              void 0 !== QI && MI[QI]++
            }(sI, sI._src, II.length * II.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return II
        };
        if (!RI) return sI(II, lI, QI);
        const AI = sI(II).then(lI);
        return AI.catch((II => {
          null === QI || void 0 === QI || QI(II)
        })), AI
      }
    }(0, WI.d)(cI);
    const JI = QI.Howl.prototype,
      qI = JI.init;
    JI.init = function(II) {
      return QI.Howler.volume(), TI.ctx && zI(TI.ctx), qI.call(this, II)
    };
    const XI = JI.unload;
    JI.unload = function() {
      const II = this._src,
        RI = XI.call(this);
      if ("string" !== typeof II) return RI;
      const sI = eI.get(II);
      return void 0 !== sI && function(II) {
        return !TI._howls.some((RI => RI._src === II || "string" === typeof RI._src && II.indexOf(RI._src) >= 0))
      }(II) && (eI.delete(II), gI -= sI), RI
    }
  },
  39483: (II, RI, sI) => {
    async function WI(II) {
      const RI = await fetch(II, {
        priority: "low"
      });
      if (!RI.ok) throw new Error(`Fetching ${II} failed: HTTP ${RI.status}`);
      const sI = RI.body.getReader();
      for (; !(await sI.read()).done;);
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  6515: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      Howl: () => QI.Howl,
      Howler: () => QI.Howler,
      musicOutput: () => kI,
      readyAudioContext: () => bI,
      whenAudioOutput: () => qI
    });
    var WI, QI = sI(6517),
      TI = sI(5379),
      eI = sI(6167);
    const gI = QI.Howler;

    function MI() {
      var II, RI;
      if (gI.ctx || !gI.usingWebAudio || "undefined" === typeof AudioContext || !(0, eI.g)()) return;
      const sI = navigator.audioSession;
      let WI;
      "auto" === (null === sI || void 0 === sI ? void 0 : sI.type) && (sI.type = "ambient");
      try {
        WI = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const QI = WI.createGain();
      QI.gain.setValueAtTime(gI._muted ? 0 : null !== (II = gI._volume) && void 0 !== II ? II : 1, WI.currentTime), QI.connect(WI.destination), gI.ctx = WI, gI.masterGain = QI, null === (RI = gI._setup) || void 0 === RI || RI.call(gI)
    }
    gI._mobileUnloaded = !0;
    const OI = gI.volume.bind(QI.Howler);
    gI.volume = function() {
      return MI(), OI(...arguments)
    };
    const lI = gI.mute.bind(QI.Howler);
    gI.mute = II => (MI(), lI(II));
    const AI = QI.Howl.prototype,
      cI = AI.init;
    AI.init = function(II) {
      return MI(), cI.call(this, II)
    };
    let zI = [];
    const JI = gI._setup;

    function qI(II) {
      gI.ctx && gI.masterGain ? II() : zI.push(II)
    }

    function XI() {
      for (; gI._html5AudioPool.length < gI.html5PoolSize;) {
        const II = new Audio;
        II._unlocked = !0, gI._releaseHtml5Audio(II)
      }
      for (const RI of gI._howls)
        if (!RI._webAudio)
          for (const sI of RI._getSoundIds()) {
            var II;
            const WI = null === (II = RI._soundById(sI)) || void 0 === II ? void 0 : II._node;
            WI && !WI._unlocked && (WI._unlocked = !0, WI.load())
          }
    }
    gI._setup = function() {
      if (null === JI || void 0 === JI || JI.call(this), gI.ctx && gI.masterGain && zI.length > 0) {
        const RI = zI;
        zI = [];
        for (const sI of RI) try {
          sI()
        } catch (II) {
          console.error("Audio output waiter failed", II)
        }
      }
    }, (0, eI.g)() && (gI._unlockAudio = () => {
      const II = gI.ctx;
      if (gI._audioUnlocked || !II) return;
      gI.autoUnlock = !1;
      const RI = II.createBuffer(1, 1, 22050);
      gI._scratchBuffer = RI;
      const sI = new AbortController;
      let WI = "afterPaint";
      const QI = () => {
          var WI;
          if (gI._audioUnlocked) return;
          null === (WI = gI._autoResume) || void 0 === WI || WI.call(gI);
          const QI = II.createBufferSource();
          QI.buffer = RI, QI.connect(II.destination), QI.start(0), II.resume().catch((() => {})), QI.onended = () => {
            QI.disconnect(0), gI._audioUnlocked = !0, sI.abort();
            for (const II of gI._howls) II._emit("unlock")
          }
        },
        MI = () => {
          XI(), QI()
        },
        OI = RI => {
          if (XI(), "inTap" === WI) {
            if ("running" === II.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), QI()
          } else "afterPaint" === WI && (WI = "queued", (0, TI.c)(RI.timeStamp, (() => {
            WI = "inTap", QI()
          })))
        };
      for (const TI of ["touchstart", "touchend"]) document.addEventListener(TI, MI, {
        capture: !0,
        signal: sI.signal
      });
      for (const TI of eI.b) document.addEventListener(TI, OI, {
        capture: !0,
        signal: sI.signal
      })
    });
    let wI = 0;
    const EI = null === (WI = gI._autoSuspend) || void 0 === WI ? void 0 : WI.bind(QI.Howler);

    function kI() {
      bI();
      const {
        ctx: II,
        masterGain: RI
      } = gI;
      return II && RI ? {
        ctx: II,
        destination: RI,
        holdAwake: II => {
          var RI, sI;
          (wI += II ? 1 : -1, II) ? null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI): null === (sI = gI._autoSuspend) || void 0 === sI || sI.call(gI)
        },
        wake: () => {
          var RI;
          "running" !== II.state && (null === (RI = gI._autoResume) || void 0 === RI || RI.call(gI), II.resume().catch((() => {})))
        }
      } : null
    }

    function bI() {
      var II;
      (gI.volume(), gI.ctx && gI.autoUnlock) && (null === (II = gI._unlockAudio) || void 0 === II || II.call(gI))
    }
    EI && (gI._autoSuspend = () => wI > 0 ? QI.Howler : EI())
  },
  39469: (II, RI, sI) => {
    function WI(II, RI) {
      let {
        afterJoin: sI,
        joining: WI,
        idle: QI,
        fetchFile: TI,
        AI: eI = () => !1
      } = RI;
      const gI = RI => {
        RI >= II.length || eI() || sI((() => {
          QI((() => {
            eI() || (WI() ? gI(RI) : TI(II[RI]).catch((() => {})).finally((() => {
              gI(RI + 1)
            })))
          }))
        }))
      };
      gI(0)
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  39464: (II, RI, sI) => {
    sI.d(RI, {
      b: () => WI
    });
    const WI = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  39494: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI,
      f: () => gI,
      i: () => eI
    });
    const WI = 4;
    let QI = null;

    function TI(II) {
      return QI = II, () => {
        QI === II && (QI = null)
      }
    }

    function eI() {
      return null !== QI
    }

    function gI(II, RI, sI, TI) {
      const eI = function(II, RI) {
        return "randomCannon" === II || "randomFirecracker" === II ? "explosion" : II.startsWith("gun") ? /_shot_|^headshot/.test(RI) ? "combat" : null : II.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(RI) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(RI) ? "container" : null
      }(II, RI);
      if (null === eI || !QI) return;
      sI * sI + TI * TI >= WI && QI(eI, Math.PI / 2 - Math.atan2(TI, sI))
    }
  },
  39474: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      f: () => AI
    });
    var WI = sI(30),
      QI = sI(39444),
      TI = sI(982),
      eI = sI(39483),
      gI = sI(6515),
      MI = sI(299),
      OI = sI(39469);
    const lI = {
        afterJoin: II => {
          (0, TI.d)(WI.b.get("gameState"), II)
        },
        joining: () => (0, TI.f)(WI.b.get("gameState")),
        idle: MI.e
      },
      AI = function(II) {
        const RI = new Set,
          sI = new Set,
          WI = RI => RI.flatMap((RI => {
            const sI = (WI = (0, QI.y)(RI).src, TI = II.canPlay, WI.find((II => {
              var RI;
              const sI = null === (RI = /\.([^.]+)$/.exec(II.split("?", 1)[0])) || void 0 === RI ? void 0 : RI[1];
              return void 0 !== sI && TI(sI.toLowerCase())
            })));
            var WI, TI;
            return void 0 === sI ? [] : [sI]
          }));
        return TI => {
          var eI;
          const gI = (0, QI.n)(TI),
            MI = [];
          RI.has(gI) || (RI.add(gI), MI.push(...WI((0, QI.q)(gI).filter((II => II !== TI)))));
          const [lI, AI] = null !== (eI = [...QI.e].find((II => {
            let [, RI] = II;
            return RI.includes(gI)
          }))) && void 0 !== eI ? eI : [void 0, []];
          if (void 0 !== lI && !sI.has(lI)) {
            sI.add(lI);
            for (const II of AI) RI.has(II) || (RI.add(II), MI.push(...WI((0, QI.q)(II))))
          }
          MI.length > 0 && (0, OI.b)(MI, II)
        }
      }({
        ...lI,
        fetchFile: eI.e,
        canPlay: II => !!gI.Howler.codecs(II)
      })
  },
  39461: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      e: () => QI,
      f: () => WI
    });

    function WI(II) {
      return II.replace(/[_\-\s]*\d+$/, "") || II
    }

    function QI(II, RI, sI) {
      return sI <= 0 ? 0 : II * sI / Math.max(RI, sI)
    }

    function TI(II, RI) {
      const sI = II.getDurationMs();
      return sI > 0 ? II.loudness * Math.max(0, 1 - (RI - II.startMs) / sI) : 0
    }
    class eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = II, this.maxPerGroup = RI, this.voices = []
      }
      admit(II) {
        if (this.voices = this.voices.filter((II => II.isAlive())), null !== II.group) {
          const RI = this.voices.filter((RI => RI.group === II.group));
          if (RI.length >= this.maxPerGroup && !this.dropLeastWorth(RI, II)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, II)) && (this.voices.push(II), !0)
      }
      dropLeastWorth(II, RI) {
        let sI = null,
          WI = 1 / 0;
        for (const QI of II) {
          if (!QI.canStop()) continue;
          const II = TI(QI, RI.startMs);
          II < WI && (sI = QI, WI = II)
        }
        return !(!sI || RI.loudness < WI) && (this.voices.splice(this.voices.indexOf(sI), 1), sI.stop(), !0)
      }
    }
  },
  39491: (II, RI, sI) => {
    sI.d(RI, {
      e: () => wI,
      f: () => XI
    });
    var WI = sI(4371),
      QI = sI(6515);
    const TI = 1600,
      eI = 1,
      gI = .08,
      MI = .1,
      OI = 30;
    let lI = null,
      AI = !1,
      cI = !1,
      zI = null,
      JI = !1;

    function qI(II) {
      return Math.min(2e4, II.sampleRate / 2)
    }

    function XI(II) {
      if (JI = II, II === cI) return;
      const {
        ctx: RI,
        masterGain: sI
      } = QI.Howler;
      if (!RI || !sI) return cI = !1, void((0, WI.w)("audio") && (0, WI.o)("audio", `water: no audio output yet, not muffled (${II?"under":"out"})`));
      cI = II, null !== zI && (clearTimeout(zI), zI = null), lI && lI.context === RI && AI || (lI = RI.createBiquadFilter(), lI.type = "lowpass", lI.Q.value = eI, AI = !1);
      const XI = lI.frequency,
        wI = RI.currentTime;
      if (XI.cancelScheduledValues(wI), II) return AI ? XI.setValueAtTime(XI.value, wI) : (XI.setValueAtTime(qI(RI), wI), lI.connect(RI.destination), sI.connect(lI), kI(sI, RI.destination), AI = !0, (0, WI.w)("audio") && (0, WI.o)("audio", `water: low-pass in the graph (context ${RI.state}, ${RI.sampleRate} Hz)`)), void XI.exponentialRampToValueAtTime(TI, wI + gI);
      XI.setValueAtTime(XI.value, wI), XI.exponentialRampToValueAtTime(qI(RI), wI + MI), zI = setTimeout(EI, 1e3 * MI + OI)
    }

    function wI() {
      JI = !1, cI = !1, null !== zI && (clearTimeout(zI), zI = null), EI()
    }

    function EI() {
      if (zI = null, !AI || !lI) return;
      AI = !1;
      const {
        masterGain: II
      } = QI.Howler, RI = lI.context;
      II && II.context === RI && (II.connect(RI.destination), kI(II, lI)), lI.disconnect(), (0, WI.w)("audio") && (0, WI.o)("audio", "water: low-pass out of the graph")
    }

    function kI(II, RI) {
      try {
        II.disconnect(RI)
      } catch {}
    }(0, QI.whenAudioOutput)((function() {
      JI && XI(!0)
    }))
  },
  39504: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      c: () => eI,
      g: () => WI
    });
    class WI {
      constructor(II) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = II
      }
      setMultiplierType(II, RI) {
        var sI;
        this.multipliers[II] = RI, null === (sI = this._onUpdate) || void 0 === sI || sI.call(this)
      }
      removeMultiplier(II) {
        var RI;
        delete this.multipliers[II], null === (RI = this._onUpdate) || void 0 === RI || RI.call(this)
      }
      getMultiplierType(II) {
        return this.multipliers[II]
      }
      getTotalMultipliedVal() {
        let II = 1;
        for (const RI in this.multipliers) II *= this.multipliers[RI];
        return II
      }
    }
    class QI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = II
      }
      setBooleanType(II, RI) {
        const sI = this._getTotalBooleanVal();
        this.booleans[II] = !!RI;
        const WI = this.getTotalBooleanVal();
        var QI;
        WI !== sI && (null === (QI = this._onUpdate) || void 0 === QI || QI.call(this, WI, this.booleans));
        return WI
      }
      removeBoolean(II) {
        const RI = this._getTotalBooleanVal();
        delete this.booleans[II];
        const sI = this._getTotalBooleanVal();
        var WI;
        null !== sI && sI !== RI && (null === (WI = this._onUpdate) || void 0 === WI || WI.call(this, sI, this.booleans));
        return null !== sI && void 0 !== sI && sI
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
    class TI extends QI {
      getTotalBooleanVal() {
        const II = this._getTotalBooleanVal();
        if (null === II) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return II
      }
      _getTotalBooleanVal() {
        let II = !1,
          RI = !0;
        for (const sI in this.booleans) II = !0, RI &&= this.booleans[sI];
        return II ? RI : null
      }
    }
    class eI extends QI {
      getTotalBooleanVal() {
        const II = this._getTotalBooleanVal();
        if (null === II) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return II
      }
      _getTotalBooleanVal() {
        let II = !1,
          RI = !1;
        for (const sI in this.booleans) II = !0, RI ||= this.booleans[sI];
        return II ? RI : null
      }
    }
  },
  39498: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      e: () => WI,
      g: () => QI
    });
    const WI = 15,
      QI = 3,
      TI = 30
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);