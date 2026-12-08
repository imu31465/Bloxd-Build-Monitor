export const id = 125;
export const ids = [123, 124, 125];
export const modules = {
  40015: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      countDecodesAs: () => gP,
      decodedAudio: () => jP
    });
    var AP = RP(5199),
      fP = RP(6921);
    const sP = fP.Howler,
      SP = new Map;
    let GP = 0;
    const lP = {
        song: 0,
        sound: 0
      },
      wP = new WeakMap,
      IP = new WeakSet;

    function gP(PP, JP) {
      return wP.set(PP, JP), PP
    }

    function jP() {
      return {
        bytes: GP,
        songsDecoded: lP.song,
        soundsDecoded: lP.sound
      }
    }

    function vP(PP) {
      if (IP.has(PP)) return;
      IP.add(PP);
      const JP = 1 === PP.decodeAudioData.length,
        RP = PP.decodeAudioData.bind(PP);
      PP.decodeAudioData = (PP, AP, fP) => {
        const IP = PP => {
          const JP = sP._howls.filter((PP => "loaded" !== PP._state));
          try {
            null === AP || void 0 === AP || AP(PP)
          } finally {
            const RP = JP.find((PP => "loaded" === PP._state));
            void 0 !== RP && "string" === typeof RP._src && function(PP, JP, RP) {
              var AP;
              GP += RP - (null !== (AP = SP.get(JP)) && void 0 !== AP ? AP : 0), SP.set(JP, RP);
              const fP = wP.get(PP);
              void 0 !== fP && lP[fP]++
            }(RP, RP._src, PP.length * PP.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return PP
        };
        if (!JP) return RP(PP, IP, fP);
        const gP = RP(PP).then(IP);
        return gP.catch((PP => {
          null === fP || void 0 === fP || fP(PP)
        })), gP
      }
    }(0, AP.f)(jP);
    const yP = fP.Howl.prototype,
      zP = yP.init;
    yP.init = function(PP) {
      return fP.Howler.volume(), sP.ctx && vP(sP.ctx), zP.call(this, PP)
    };
    const pP = yP.unload;
    yP.unload = function() {
      const PP = this._src,
        JP = pP.call(this);
      if ("string" !== typeof PP) return JP;
      const RP = SP.get(PP);
      return void 0 !== RP && function(PP) {
        return !sP._howls.some((JP => JP._src === PP || "string" === typeof JP._src && PP.indexOf(JP._src) >= 0))
      }(PP) && (SP.delete(PP), GP -= RP), JP
    }
  },
  40048: (PP, JP, RP) => {
    async function AP(PP) {
      const JP = await fetch(PP, {
        priority: "low"
      });
      if (!JP.ok) throw new Error(`Fetching ${PP} failed: HTTP ${JP.status}`);
      const RP = JP.body.getReader();
      for (; !(await RP.read()).done;);
    }
    RP.d(JP, {
      c: () => AP
    })
  },
  6921: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      Howl: () => fP.Howl,
      Howler: () => fP.Howler,
      howlerOutput: () => lP,
      howlerResumed: () => TP,
      musicOutput: () => ZP,
      readyAudioContext: () => aP,
      resumeHowler: () => DP,
      whenAudioOutput: () => pP
    });
    var AP, fP = RP(6930),
      sP = RP(5610),
      SP = RP(6333);
    const GP = fP.Howler,
      lP = GP;

    function wP() {
      var PP, JP;
      if (GP.ctx || !GP.usingWebAudio || "undefined" === typeof AudioContext || !(0, SP.k)()) return;
      const RP = navigator.audioSession;
      let AP;
      "auto" === (null === RP || void 0 === RP ? void 0 : RP.type) && (RP.type = "ambient");
      try {
        AP = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const fP = AP.createGain();
      fP.gain.setValueAtTime(GP._muted ? 0 : null !== (PP = GP._volume) && void 0 !== PP ? PP : 1, AP.currentTime), fP.connect(AP.destination), GP.ctx = AP, GP.masterGain = fP, null === (JP = GP._setup) || void 0 === JP || JP.call(GP)
    }
    GP._mobileUnloaded = !0;
    const IP = GP.volume.bind(fP.Howler);
    GP.volume = function() {
      return wP(), IP(...arguments)
    };
    const gP = GP.mute.bind(fP.Howler);
    GP.mute = PP => (wP(), gP(PP));
    const jP = fP.Howl.prototype,
      vP = jP.init;
    jP.init = function(PP) {
      return wP(), vP.call(this, PP)
    };
    let yP = [];
    const zP = GP._setup;

    function pP(PP) {
      GP.ctx && GP.masterGain ? PP() : yP.push(PP)
    }

    function xP() {
      for (; GP._html5AudioPool.length < GP.html5PoolSize;) {
        const PP = new Audio;
        PP._unlocked = !0, GP._releaseHtml5Audio(PP)
      }
      for (const JP of GP._howls)
        if (!JP._webAudio)
          for (const RP of JP._getSoundIds()) {
            var PP;
            const AP = null === (PP = JP._soundById(RP)) || void 0 === PP ? void 0 : PP._node;
            AP && !AP._unlocked && (AP._unlocked = !0, AP.load())
          }
    }
    GP._setup = function() {
      if (null === zP || void 0 === zP || zP.call(this), GP.ctx && GP.masterGain && yP.length > 0) {
        const JP = yP;
        yP = [];
        for (const RP of JP) try {
          RP()
        } catch (PP) {
          console.error("Audio output waiter failed", PP)
        }
      }
    }, (0, SP.k)() && (GP._unlockAudio = () => {
      const PP = GP.ctx;
      if (GP._audioUnlocked || !PP) return;
      GP.autoUnlock = !1;
      const JP = PP.createBuffer(1, 1, 22050);
      GP._scratchBuffer = JP;
      const RP = new AbortController;
      let AP = "afterPaint";
      const fP = () => {
          var AP;
          if (GP._audioUnlocked) return;
          null === (AP = GP._autoResume) || void 0 === AP || AP.call(GP);
          const fP = PP.createBufferSource();
          fP.buffer = JP, fP.connect(PP.destination), fP.start(0), PP.resume().catch((() => {})), fP.onended = () => {
            fP.disconnect(0), GP._audioUnlocked = !0, RP.abort();
            for (const PP of GP._howls) PP._emit("unlock")
          }
        },
        lP = () => {
          xP(), fP()
        },
        wP = JP => {
          if (xP(), "inTap" === AP) {
            if ("running" === PP.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), fP()
          } else "afterPaint" === AP && (AP = "queued", (0, sP.e)(JP.timeStamp, (() => {
            AP = "inTap", fP()
          })))
        };
      for (const sP of ["touchstart", "touchend"]) document.addEventListener(sP, lP, {
        capture: !0,
        signal: RP.signal
      });
      for (const sP of SP.c) document.addEventListener(sP, wP, {
        capture: !0,
        signal: RP.signal
      })
    });
    let LP = 0;
    const HP = null === (AP = GP._autoSuspend) || void 0 === AP ? void 0 : AP.bind(fP.Howler);

    function ZP() {
      aP();
      const {
        ctx: PP,
        masterGain: JP
      } = GP;
      return PP && JP ? {
        ctx: PP,
        destination: JP,
        holdAwake: PP => {
          var JP, RP;
          (LP += PP ? 1 : -1, PP) ? null === (JP = GP._autoResume) || void 0 === JP || JP.call(GP): null === (RP = GP._autoSuspend) || void 0 === RP || RP.call(GP)
        },
        sleep: () => {
          var JP;
          if (LP > 0 || "suspending" === GP.state || "running" !== PP.state) return;
          nP(), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP);
          const RP = GP._suspendTimer;
          if (null === RP || void 0 === RP) return;
          clearTimeout(RP), GP._suspendTimer = null, GP.state = "suspending";
          const AP = () => {
            var PP, JP;
            (GP.state = "suspended", GP._resumeAfterSuspend) && (delete GP._resumeAfterSuspend, null === (PP = GP._autoResume) || void 0 === PP || PP.call(GP), null === (JP = GP._autoSuspend) || void 0 === JP || JP.call(GP))
          };
          PP.suspend().then(AP, AP)
        },
        wake: DP
      } : null
    }

    function nP() {
      GP._suspendTimer && (clearTimeout(GP._suspendTimer), GP._suspendTimer = null)
    }

    function DP() {
      const PP = GP.ctx;
      if (PP && "running" !== PP.state) {
        if ("suspending" === GP.state) return GP._resumeAfterSuspend = !0, void PP.resume().catch((() => {}));
        nP(), PP.resume().then(hP, (() => {}))
      }
    }

    function TP() {
      "suspending" !== GP.state ? hP() : GP._resumeAfterSuspend = !0
    }

    function hP() {
      var PP;
      GP.state = "running";
      for (const JP of GP._howls) JP._emit("resume");
      null === (PP = GP._autoSuspend) || void 0 === PP || PP.call(GP)
    }

    function aP() {
      var PP;
      (GP.volume(), GP.ctx && GP.autoUnlock) && (null === (PP = GP._unlockAudio) || void 0 === PP || PP.call(GP))
    }
    HP && (GP._autoSuspend = () => LP > 0 ? fP.Howler : HP())
  },
  40039: (PP, JP, RP) => {
    function AP(PP, JP) {
      let {
        afterJoin: RP,
        joining: AP,
        idle: fP,
        fetchFile: sP,
        NR: SP = () => !1
      } = JP;
      const GP = JP => {
        JP >= PP.length || SP() || RP((() => {
          fP((() => {
            SP() || (AP() ? GP(JP) : sP(PP[JP]).catch((() => {})).finally((() => {
              GP(JP + 1)
            })))
          }))
        }))
      };
      GP(0)
    }
    RP.d(JP, {
      d: () => AP
    })
  },
  40031: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  40057: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => GP,
      g: () => SP
    });
    const AP = 4;
    let fP = null;

    function sP(PP) {
      return fP = PP, () => {
        fP === PP && (fP = null)
      }
    }

    function SP() {
      return null !== fP
    }

    function GP(PP, JP, RP, sP) {
      const SP = function(PP, JP) {
        return "randomCannon" === PP || "randomFirecracker" === PP ? "explosion" : PP.startsWith("gun") ? /_shot_|^headshot/.test(JP) ? "combat" : null : PP.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(JP) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(JP) ? "container" : null
      }(PP, JP);
      if (null === SP || !fP) return;
      RP * RP + sP * sP >= AP && fP(SP, Math.PI / 2 - Math.atan2(sP, RP))
    }
  },
  40044: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => IP,
      c: () => gP
    });
    var AP = RP(16),
      fP = RP(40004),
      sP = RP(1260),
      SP = RP(40048),
      GP = RP(6921),
      lP = RP(924),
      wP = RP(40039);
    const IP = {
        afterJoin: PP => {
          (0, sP.c)(AP.e.get("gameState"), PP)
        },
        joining: () => (0, sP.g)(AP.e.get("gameState")),
        idle: lP.d
      },
      gP = function(PP) {
        const JP = new Set,
          RP = new Set,
          AP = JP => JP.flatMap((JP => {
            const RP = (AP = (0, fP.w)(JP).src, sP = PP.canPlay, AP.find((PP => {
              var JP;
              const RP = null === (JP = /\.([^.]+)$/.exec(PP.split("?", 1)[0])) || void 0 === JP ? void 0 : JP[1];
              return void 0 !== RP && sP(RP.toLowerCase())
            })));
            var AP, sP;
            return void 0 === RP ? [] : [RP]
          }));
        return sP => {
          var SP;
          const GP = (0, fP.n)(sP),
            lP = [];
          JP.has(GP) || (JP.add(GP), lP.push(...AP((0, fP.o)(GP).filter((PP => PP !== sP)))));
          const [IP, gP] = null !== (SP = [...fP.e].find((PP => {
            let [, JP] = PP;
            return JP.includes(GP)
          }))) && void 0 !== SP ? SP : [void 0, []];
          if (void 0 !== IP && !RP.has(IP)) {
            RP.add(IP);
            for (const PP of gP) JP.has(PP) || (JP.add(PP), lP.push(...AP((0, fP.o)(PP))))
          }
          lP.length > 0 && (0, wP.d)(lP, PP)
        }
      }({
        ...IP,
        fetchFile: SP.c,
        canPlay: PP => !!GP.Howler.codecs(PP)
      })
  },
  40065: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      e: () => IP
    });
    var AP = RP(6921),
      fP = RP(924);
    const sP = {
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
      SP = 2.2,
      GP = new Map,
      lP = new WeakMap;

    function wP(PP, JP, RP) {
      var fP;
      const sP = PP,
        SP = sP._webAudio ? null === (fP = sP._soundById(JP)) || void 0 === fP ? void 0 : fP._node : void 0,
        {
          ctx: GP,
          masterGain: wP
        } = AP.howlerOutput;
      if (!SP || !GP || !wP) return;
      const IP = lP.get(SP);
      if ((null === IP || void 0 === IP ? void 0 : IP.id) === JP && IP.muffle === RP) return;
      if (IP && gP(SP, IP), null === RP) return;
      const vP = jP(GP, wP, RP);
      SP.disconnect(wP), SP.connect(vP);
      const yP = () => {
        const PP = lP.get(SP);
        (null === PP || void 0 === PP ? void 0 : PP.id) === JP && gP(SP, PP)
      };
      lP.set(SP, {
        howl: sP,
        id: JP,
        muffle: RP,
        restore: yP,
        input: vP,
        masterGain: wP
      }), sP.once("stop", yP, JP), sP.loop(JP) || sP.once("end", yP, JP)
    }

    function IP(PP) {
      (0, AP.whenAudioOutput)((() => {
        (0, fP.d)((() => {
          const {
            ctx: JP,
            masterGain: RP
          } = AP.howlerOutput;
          JP && RP && jP(JP, RP, PP)
        }))
      }))
    }

    function gP(PP, JP) {
      let {
        howl: RP,
        id: AP,
        restore: fP,
        input: sP,
        masterGain: SP
      } = JP;
      RP.off("stop", fP, AP), RP.off("end", fP, AP), lP.delete(PP), PP.disconnect(sP), PP.connect(SP)
    }

    function jP(PP, JP, RP) {
      const AP = GP.get(RP);
      if ((null === AP || void 0 === AP ? void 0 : AP.context) === PP) return AP;
      const {
        hz: fP,
        dry: lP,
        wet: wP
      } = sP[RP], IP = PP.createBiquadFilter();
      IP.type = "lowpass", IP.frequency.value = fP;
      const gP = PP.createGain();
      if (gP.gain.value = lP, IP.connect(gP).connect(JP), wP > 0) {
        const RP = PP.createConvolver();
        RP.buffer = function(PP) {
          const JP = Math.round(SP * PP.sampleRate),
            RP = PP.createBuffer(2, JP, PP.sampleRate);
          for (let AP = 0; AP < 2; AP++) {
            const PP = RP.getChannelData(AP);
            for (let RP = 0; RP < JP; RP++) PP[RP] = (2 * Math.random() - 1) * (1 - RP / JP) ** 3
          }
          return RP
        }(PP);
        const AP = PP.createGain();
        AP.gain.value = wP, IP.connect(RP).connect(AP).connect(JP)
      }
      return GP.set(RP, IP), IP
    }
  },
  40027: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      g: () => fP,
      k: () => AP
    });

    function AP(PP) {
      return PP.replace(/[_\-\s]*\d+$/, "") || PP
    }

    function fP(PP, JP, RP) {
      return RP <= 0 ? 0 : PP * RP / Math.max(JP, RP)
    }

    function sP(PP, JP) {
      const RP = PP.getDurationMs();
      return RP > 0 ? PP.loudness * Math.max(0, 1 - (JP - PP.startMs) / RP) : 0
    }
    class SP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = PP, this.maxPerGroup = JP, this.voices = []
      }
      admit(PP) {
        if (this.voices = this.voices.filter((PP => PP.isAlive())), null !== PP.group) {
          const JP = this.voices.filter((JP => JP.group === PP.group));
          if (JP.length >= this.maxPerGroup && !this.dropLeastWorth(JP, PP)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, PP)) && (this.voices.push(PP), !0)
      }
      dropLeastWorth(PP, JP) {
        let RP = null,
          AP = 1 / 0;
        for (const fP of PP) {
          if (!fP.canStop()) continue;
          const PP = sP(fP, JP.startMs);
          PP < AP && (RP = fP, AP = PP)
        }
        return !(!RP || JP.loudness < AP) && (this.voices.splice(this.voices.indexOf(RP), 1), RP.stop(), !0)
      }
    }
  },
  40053: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => xP,
      g: () => pP
    });
    var AP = RP(4492),
      fP = RP(6921);
    const sP = 1600,
      SP = 1,
      GP = .08,
      lP = .1,
      wP = 30;
    let IP = null,
      gP = !1,
      jP = !1,
      vP = null,
      yP = !1;

    function zP(PP) {
      return Math.min(2e4, PP.sampleRate / 2)
    }

    function pP(PP) {
      if (yP = PP, PP === jP) return;
      const {
        ctx: JP,
        masterGain: RP
      } = fP.howlerOutput;
      if (!JP || !RP) return jP = !1, void((0, AP.h)("audio") && (0, AP.e)("audio", `water: no audio output yet, not muffled (${PP?"under":"out"})`));
      jP = PP, null !== vP && (clearTimeout(vP), vP = null), IP && IP.context === JP && gP || (IP = JP.createBiquadFilter(), IP.type = "lowpass", IP.Q.value = SP, gP = !1);
      const pP = IP.frequency,
        xP = JP.currentTime;
      if (pP.cancelScheduledValues(xP), PP) return gP ? pP.setValueAtTime(pP.value, xP) : (pP.setValueAtTime(zP(JP), xP), IP.connect(JP.destination), RP.connect(IP), HP(RP, JP.destination), gP = !0, (0, AP.h)("audio") && (0, AP.e)("audio", `water: low-pass in the graph (context ${JP.state}, ${JP.sampleRate} Hz)`)), void pP.exponentialRampToValueAtTime(sP, xP + GP);
      pP.setValueAtTime(pP.value, xP), pP.exponentialRampToValueAtTime(zP(JP), xP + lP), vP = setTimeout(LP, 1e3 * lP + wP)
    }

    function xP() {
      yP = !1, jP = !1, null !== vP && (clearTimeout(vP), vP = null), LP()
    }

    function LP() {
      if (vP = null, !gP || !IP) return;
      gP = !1;
      const {
        masterGain: PP
      } = fP.howlerOutput, JP = IP.context;
      PP && PP.context === JP && (PP.connect(JP.destination), HP(PP, IP)), IP.disconnect(), (0, AP.h)("audio") && (0, AP.e)("audio", "water: low-pass out of the graph")
    }

    function HP(PP, JP) {
      try {
        PP.disconnect(JP)
      } catch {}
    }(0, fP.whenAudioOutput)((function() {
      yP && pP(!0)
    }))
  },
  40080: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      f: () => SP,
      i: () => AP
    });
    class AP {
      constructor(PP) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = PP
      }
      setMultiplierType(PP, JP) {
        var RP;
        this.multipliers[PP] = JP, null === (RP = this._onUpdate) || void 0 === RP || RP.call(this)
      }
      removeMultiplier(PP) {
        var JP;
        delete this.multipliers[PP], null === (JP = this._onUpdate) || void 0 === JP || JP.call(this)
      }
      getMultiplierType(PP) {
        return this.multipliers[PP]
      }
      getTotalMultipliedVal() {
        let PP = 1;
        for (const JP in this.multipliers) PP *= this.multipliers[JP];
        return PP
      }
    }
    class fP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = PP
      }
      setBooleanType(PP, JP) {
        const RP = this._getTotalBooleanVal();
        this.booleans[PP] = !!JP;
        const AP = this.getTotalBooleanVal();
        var fP;
        AP !== RP && (null === (fP = this._onUpdate) || void 0 === fP || fP.call(this, AP, this.booleans));
        return AP
      }
      removeBoolean(PP) {
        const JP = this._getTotalBooleanVal();
        delete this.booleans[PP];
        const RP = this._getTotalBooleanVal();
        var AP;
        null !== RP && RP !== JP && (null === (AP = this._onUpdate) || void 0 === AP || AP.call(this, RP, this.booleans));
        return null !== RP && void 0 !== RP && RP
      }
      getBooleanType(PP) {
        return this.booleans[PP]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var PP;
        null === (PP = this._onUpdate) || void 0 === PP || PP.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class sP extends fP {
      getTotalBooleanVal() {
        const PP = this._getTotalBooleanVal();
        if (null === PP) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return PP
      }
      _getTotalBooleanVal() {
        let PP = !1,
          JP = !0;
        for (const RP in this.booleans) PP = !0, JP &&= this.booleans[RP];
        return PP ? JP : null
      }
    }
    class SP extends fP {
      getTotalBooleanVal() {
        const PP = this._getTotalBooleanVal();
        if (null === PP) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return PP
      }
      _getTotalBooleanVal() {
        let PP = !1,
          JP = !1;
        for (const RP in this.booleans) PP = !0, JP ||= this.booleans[RP];
        return PP ? JP : null
      }
    }
  },
  40074: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      c: () => AP,
      f: () => fP
    });
    const AP = 15,
      fP = 3,
      sP = 30
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);