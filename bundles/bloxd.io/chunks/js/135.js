export const id = 135;
export const ids = [132, 134, 135];
export const modules = {
  38075: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      countDecodesAs: () => tw,
      decodedAudio: () => ew
    });
    var Fw = Uw(5956),
      Dw = Uw(7858);
    const uw = Dw.Howler,
      jw = new Map;
    let pw = 0;
    const ow = {
        song: 0,
        sound: 0
      },
      Lw = new WeakMap,
      Kw = new WeakSet;

    function tw(ww, Pw) {
      return Lw.set(ww, Pw), ww
    }

    function ew() {
      return {
        bytes: pw,
        songsDecoded: ow.song,
        soundsDecoded: ow.sound
      }
    }

    function Qw(ww) {
      if (Kw.has(ww)) return;
      Kw.add(ww);
      const Pw = 1 === ww.decodeAudioData.length,
        Uw = ww.decodeAudioData.bind(ww);
      ww.decodeAudioData = (ww, Fw, Dw) => {
        const Kw = ww => {
          const Pw = uw._howls.filter((ww => "loaded" !== ww._state));
          try {
            null === Fw || void 0 === Fw || Fw(ww)
          } finally {
            const Uw = Pw.find((ww => "loaded" === ww._state));
            void 0 !== Uw && "string" === typeof Uw._src && function(ww, Pw, Uw) {
              var Fw;
              pw += Uw - (null !== (Fw = jw.get(Pw)) && void 0 !== Fw ? Fw : 0), jw.set(Pw, Uw);
              const Dw = Lw.get(ww);
              void 0 !== Dw && ow[Dw]++
            }(Uw, Uw._src, ww.length * ww.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return ww
        };
        if (!Pw) return Uw(ww, Kw, Dw);
        const tw = Uw(ww).then(Kw);
        return tw.catch((ww => {
          null === Dw || void 0 === Dw || Dw(ww)
        })), tw
      }
    }(0, Fw.f)(ew);
    const hw = Dw.Howl.prototype,
      Ew = hw.init;
    hw.init = function(ww) {
      return Dw.Howler.volume(), uw.ctx && Qw(uw.ctx), Ew.call(this, ww)
    };
    const Zw = hw.unload;
    hw.unload = function() {
      const ww = this._src,
        Pw = Zw.call(this);
      if ("string" !== typeof ww) return Pw;
      const Uw = jw.get(ww);
      return void 0 !== Uw && function(ww) {
        return !uw._howls.some((Pw => Pw._src === ww || "string" === typeof Pw._src && ww.indexOf(Pw._src) >= 0))
      }(ww) && (jw.delete(ww), pw -= Uw), Pw
    }
  },
  38105: (ww, Pw, Uw) => {
    async function Fw(ww) {
      const Pw = await fetch(ww, {
        priority: "low"
      });
      if (!Pw.ok) throw new Error(`Fetching ${ww} failed: HTTP ${Pw.status}`);
      const Uw = Pw.body.getReader();
      for (; !(await Uw.read()).done;);
    }
    Uw.d(Pw, {
      d: () => Fw
    })
  },
  7858: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      Howl: () => Dw.Howl,
      Howler: () => Dw.Howler,
      howlerOutput: () => ow,
      howlerResumed: () => lw,
      musicOutput: () => sw,
      readyAudioContext: () => Hw,
      resumeHowler: () => Aw,
      whenAudioOutput: () => Zw
    });
    var Fw, Dw = Uw(7863),
      uw = Uw(6345),
      jw = Uw(7206);
    const pw = Dw.Howler,
      ow = pw;

    function Lw() {
      var ww, Pw;
      if (pw.ctx || !pw.usingWebAudio || "undefined" === typeof AudioContext || !(0, jw.k)()) return;
      const Uw = navigator.audioSession;
      let Fw;
      "auto" === (null === Uw || void 0 === Uw ? void 0 : Uw.type) && (Uw.type = "ambient");
      try {
        Fw = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Dw = Fw.createGain();
      Dw.gain.setValueAtTime(pw._muted ? 0 : null !== (ww = pw._volume) && void 0 !== ww ? ww : 1, Fw.currentTime), Dw.connect(Fw.destination), pw.ctx = Fw, pw.masterGain = Dw, null === (Pw = pw._setup) || void 0 === Pw || Pw.call(pw)
    }
    pw._mobileUnloaded = !0;
    const Kw = pw.volume.bind(Dw.Howler);
    pw.volume = function() {
      return Lw(), Kw(...arguments)
    };
    const tw = pw.mute.bind(Dw.Howler);
    pw.mute = ww => (Lw(), tw(ww));
    const ew = Dw.Howl.prototype,
      Qw = ew.init;
    ew.init = function(ww) {
      return Lw(), Qw.call(this, ww)
    };
    let hw = [];
    const Ew = pw._setup;

    function Zw(ww) {
      pw.ctx && pw.masterGain ? ww() : hw.push(ww)
    }

    function gw() {
      for (; pw._html5AudioPool.length < pw.html5PoolSize;) {
        const ww = new Audio;
        ww._unlocked = !0, pw._releaseHtml5Audio(ww)
      }
      for (const Pw of pw._howls)
        if (!Pw._webAudio)
          for (const Uw of Pw._getSoundIds()) {
            var ww;
            const Fw = null === (ww = Pw._soundById(Uw)) || void 0 === ww ? void 0 : ww._node;
            Fw && !Fw._unlocked && (Fw._unlocked = !0, Fw.load())
          }
    }
    pw._setup = function() {
      if (null === Ew || void 0 === Ew || Ew.call(this), pw.ctx && pw.masterGain && hw.length > 0) {
        const Pw = hw;
        hw = [];
        for (const Uw of Pw) try {
          Uw()
        } catch (ww) {
          console.error("Audio output waiter failed", ww)
        }
      }
    }, (0, jw.k)() && (pw._unlockAudio = () => {
      const ww = pw.ctx;
      if (pw._audioUnlocked || !ww) return;
      pw.autoUnlock = !1;
      const Pw = ww.createBuffer(1, 1, 22050);
      pw._scratchBuffer = Pw;
      const Uw = new AbortController;
      let Fw = "afterPaint";
      const Dw = () => {
          var Fw;
          if (pw._audioUnlocked) return;
          null === (Fw = pw._autoResume) || void 0 === Fw || Fw.call(pw);
          const Dw = ww.createBufferSource();
          Dw.buffer = Pw, Dw.connect(ww.destination), Dw.start(0), ww.resume().catch((() => {})), Dw.onended = () => {
            Dw.disconnect(0), pw._audioUnlocked = !0, Uw.abort();
            for (const ww of pw._howls) ww._emit("unlock")
          }
        },
        ow = () => {
          gw(), Dw()
        },
        Lw = Pw => {
          if (gw(), "inTap" === Fw) {
            if ("running" === ww.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Dw()
          } else "afterPaint" === Fw && (Fw = "queued", (0, uw.b)(Pw.timeStamp, (() => {
            Fw = "inTap", Dw()
          })))
        };
      for (const uw of ["touchstart", "touchend"]) document.addEventListener(uw, ow, {
        capture: !0,
        signal: Uw.signal
      });
      for (const uw of jw.b) document.addEventListener(uw, Lw, {
        capture: !0,
        signal: Uw.signal
      })
    });
    let Ww = 0;
    const nw = null === (Fw = pw._autoSuspend) || void 0 === Fw ? void 0 : Fw.bind(Dw.Howler);

    function sw() {
      Hw();
      const {
        ctx: ww,
        masterGain: Pw
      } = pw;
      return ww && Pw ? {
        ctx: ww,
        destination: Pw,
        holdAwake: ww => {
          var Pw, Uw;
          (Ww += ww ? 1 : -1, ww) ? null === (Pw = pw._autoResume) || void 0 === Pw || Pw.call(pw): null === (Uw = pw._autoSuspend) || void 0 === Uw || Uw.call(pw)
        },
        sleep: () => {
          var Pw;
          if (Ww > 0 || "suspending" === pw.state || "running" !== ww.state) return;
          aw(), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw);
          const Uw = pw._suspendTimer;
          if (null === Uw || void 0 === Uw) return;
          clearTimeout(Uw), pw._suspendTimer = null, pw.state = "suspending";
          const Fw = () => {
            var ww, Pw;
            (pw.state = "suspended", pw._resumeAfterSuspend) && (delete pw._resumeAfterSuspend, null === (ww = pw._autoResume) || void 0 === ww || ww.call(pw), null === (Pw = pw._autoSuspend) || void 0 === Pw || Pw.call(pw))
          };
          ww.suspend().then(Fw, Fw)
        },
        wake: Aw
      } : null
    }

    function aw() {
      pw._suspendTimer && (clearTimeout(pw._suspendTimer), pw._suspendTimer = null)
    }

    function Aw() {
      const ww = pw.ctx;
      if (ww && "running" !== ww.state) {
        if ("suspending" === pw.state) return pw._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
        aw(), ww.resume().then(dw, (() => {}))
      }
    }

    function lw() {
      "suspending" !== pw.state ? dw() : pw._resumeAfterSuspend = !0
    }

    function dw() {
      var ww;
      pw.state = "running";
      for (const Pw of pw._howls) Pw._emit("resume");
      null === (ww = pw._autoSuspend) || void 0 === ww || ww.call(pw)
    }

    function Hw() {
      var ww;
      (pw.volume(), pw.ctx && pw.autoUnlock) && (null === (ww = pw._unlockAudio) || void 0 === ww || ww.call(pw))
    }
    nw && (pw._autoSuspend = () => Ww > 0 ? Dw.Howler : nw()), Promise.all([Uw.e(253), Uw.e(252)]).then((() => Uw(12765))).catch((ww => {
      console.error("Button click sound failed to load", ww)
    }))
  },
  38096: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      let {
        afterJoin: Uw,
        joining: Fw,
        idle: Dw,
        fetchFile: uw,
        bP: jw = () => !1
      } = Pw;
      const pw = Pw => {
        Pw >= ww.length || jw() || Uw((() => {
          Dw((() => {
            jw() || (Fw() ? pw(Pw) : uw(ww[Pw]).catch((() => {})).finally((() => {
              pw(Pw + 1)
            })))
          }))
        }))
      };
      pw(0)
    }
    Uw.d(Pw, {
      d: () => Fw
    })
  },
  38091: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38115: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      f: () => pw,
      h: () => jw
    });
    const Fw = 4;
    let Dw = null;

    function uw(ww) {
      return Dw = ww, () => {
        Dw === ww && (Dw = null)
      }
    }

    function jw() {
      return null !== Dw
    }

    function pw(ww, Pw, Uw, uw) {
      const jw = function(ww, Pw) {
        return "randomCannon" === ww || "randomFirecracker" === ww ? "explosion" : ww.startsWith("gun") ? /_shot_|^headshot/.test(Pw) ? "combat" : null : ww.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Pw) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Pw) ? "container" : null
      }(ww, Pw);
      if (null === jw || !Dw) return;
      Uw * Uw + uw * uw >= Fw && Dw(jw, Math.PI / 2 - Math.atan2(uw, Uw))
    }
  },
  38098: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => tw
    });
    var Fw = Uw(18),
      Dw = Uw(12782),
      uw = Uw(1274),
      jw = Uw(38105),
      pw = Uw(7858),
      ow = Uw(978),
      Lw = Uw(38096);
    const Kw = {
        afterJoin: ww => {
          (0, uw.b)(Fw.d.get("gameState"), ww)
        },
        joining: () => (0, uw.e)(Fw.d.get("gameState")),
        idle: ow.d
      },
      tw = function(ww) {
        const Pw = new Set,
          Uw = new Set,
          Fw = Pw => Pw.flatMap((Pw => {
            const Uw = (Fw = (0, Dw.r)(Pw).src, uw = ww.canPlay, Fw.find((ww => {
              var Pw;
              const Uw = null === (Pw = /\.([^.]+)$/.exec(ww.split("?", 1)[0])) || void 0 === Pw ? void 0 : Pw[1];
              return void 0 !== Uw && uw(Uw.toLowerCase())
            })));
            var Fw, uw;
            return void 0 === Uw ? [] : [Uw]
          }));
        return uw => {
          var jw;
          const pw = (0, Dw.i)(uw),
            ow = [];
          Pw.has(pw) || (Pw.add(pw), ow.push(...Fw((0, Dw.k)(pw).filter((ww => ww !== uw)))));
          const [Kw, tw] = null !== (jw = [...Dw.b].find((ww => {
            let [, Pw] = ww;
            return Pw.includes(pw)
          }))) && void 0 !== jw ? jw : [void 0, []];
          if (void 0 !== Kw && !Uw.has(Kw)) {
            Uw.add(Kw);
            for (const ww of tw) Pw.has(ww) || (Pw.add(ww), ow.push(...Fw((0, Dw.k)(ww))))
          }
          ow.length > 0 && (0, Lw.d)(ow, ww)
        }
      }({
        ...Kw,
        fetchFile: jw.d,
        canPlay: ww => !!pw.Howler.codecs(ww)
      })
  },
  38123: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw,
      f: () => Kw
    });
    var Fw = Uw(7858),
      Dw = Uw(978);
    const uw = {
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
      jw = 2.2,
      pw = new Map,
      ow = new WeakMap;

    function Lw(ww, Pw, Uw) {
      var Dw;
      const uw = ww,
        jw = uw._webAudio ? null === (Dw = uw._soundById(Pw)) || void 0 === Dw ? void 0 : Dw._node : void 0,
        {
          ctx: pw,
          masterGain: Lw
        } = Fw.howlerOutput;
      if (!jw || !pw || !Lw) return;
      const Kw = ow.get(jw);
      if ((null === Kw || void 0 === Kw ? void 0 : Kw.id) === Pw && Kw.muffle === Uw) return;
      if (Kw && tw(jw, Kw), null === Uw) return;
      const Qw = ew(pw, Lw, Uw);
      jw.disconnect(Lw), jw.connect(Qw);
      const hw = () => {
        const ww = ow.get(jw);
        (null === ww || void 0 === ww ? void 0 : ww.id) === Pw && tw(jw, ww)
      };
      ow.set(jw, {
        howl: uw,
        id: Pw,
        muffle: Uw,
        restore: hw,
        input: Qw,
        masterGain: Lw
      }), uw.once("stop", hw, Pw), uw.loop(Pw) || uw.once("end", hw, Pw)
    }

    function Kw(ww) {
      (0, Fw.whenAudioOutput)((() => {
        (0, Dw.d)((() => {
          const {
            ctx: Pw,
            masterGain: Uw
          } = Fw.howlerOutput;
          Pw && Uw && ew(Pw, Uw, ww)
        }))
      }))
    }

    function tw(ww, Pw) {
      let {
        howl: Uw,
        id: Fw,
        restore: Dw,
        input: uw,
        masterGain: jw
      } = Pw;
      Uw.off("stop", Dw, Fw), Uw.off("end", Dw, Fw), ow.delete(ww), ww.disconnect(uw), ww.connect(jw)
    }

    function ew(ww, Pw, Uw) {
      const Fw = pw.get(Uw);
      if ((null === Fw || void 0 === Fw ? void 0 : Fw.context) === ww) return Fw;
      const {
        hz: Dw,
        dry: ow,
        wet: Lw
      } = uw[Uw], Kw = ww.createBiquadFilter();
      Kw.type = "lowpass", Kw.frequency.value = Dw;
      const tw = ww.createGain();
      if (tw.gain.value = ow, Kw.connect(tw).connect(Pw), Lw > 0) {
        const Uw = ww.createConvolver();
        Uw.buffer = function(ww) {
          const Pw = Math.round(jw * ww.sampleRate),
            Uw = ww.createBuffer(2, Pw, ww.sampleRate);
          for (let Fw = 0; Fw < 2; Fw++) {
            const ww = Uw.getChannelData(Fw);
            for (let Uw = 0; Uw < Pw; Uw++) ww[Uw] = (2 * Math.random() - 1) * (1 - Uw / Pw) ** 3
          }
          return Uw
        }(ww);
        const Fw = ww.createGain();
        Fw.gain.value = Lw, Kw.connect(Uw).connect(Fw).connect(Pw)
      }
      return pw.set(Uw, Kw), Kw
    }
  },
  38086: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      g: () => Dw,
      j: () => Fw
    });

    function Fw(ww) {
      return ww.replace(/[_\-\s]*\d+$/, "") || ww
    }

    function Dw(ww, Pw, Uw) {
      return Uw <= 0 ? 0 : ww * Uw / Math.max(Pw, Uw)
    }

    function uw(ww, Pw) {
      const Uw = ww.getDurationMs();
      return Uw > 0 ? ww.loudness * Math.max(0, 1 - (Pw - ww.startMs) / Uw) : 0
    }
    class jw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = ww, this.maxPerGroup = Pw, this.voices = []
      }
      admit(ww) {
        if (this.voices = this.voices.filter((ww => ww.isAlive())), null !== ww.group) {
          const Pw = this.voices.filter((Pw => Pw.group === ww.group));
          if (Pw.length >= this.maxPerGroup && !this.dropLeastWorth(Pw, ww)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, ww)) && (this.voices.push(ww), !0)
      }
      dropLeastWorth(ww, Pw) {
        let Uw = null,
          Fw = 1 / 0;
        for (const Dw of ww) {
          if (!Dw.canStop()) continue;
          const ww = uw(Dw, Pw.startMs);
          ww < Fw && (Uw = Dw, Fw = ww)
        }
        return !(!Uw || Pw.loudness < Fw) && (this.voices.splice(this.voices.indexOf(Uw), 1), Uw.stop(), !0)
      }
    }
  },
  38113: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => nw,
      i: () => gw,
      k: () => Zw
    });
    var Fw = Uw(1691),
      Dw = Uw(7858);
    const uw = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      jw = .08,
      pw = .1,
      ow = 30;
    let Lw = null,
      Kw = !1,
      tw = null,
      ew = null,
      Qw = !1,
      hw = !1;

    function Ew(ww) {
      return Math.min(2e4, ww.sampleRate / 2)
    }

    function Zw(ww) {
      Qw = ww, Ww()
    }

    function gw(ww) {
      ww !== hw && (0, Fw.l)("audio") && (0, Fw.i)("audio", "lava: muffle " + (ww ? "on" : "off")), hw = ww, Ww()
    }

    function Ww() {
      const ww = hw ? "lava" : Qw ? "water" : null;
      if (ww === tw) return;
      const {
        ctx: Pw,
        masterGain: Uw
      } = Dw.howlerOutput;
      if (!Pw || !Uw) return tw = null, void((0, Fw.l)("audio") && (0, Fw.i)("audio", `muffle: no audio output yet, not muffled (${null!==ww&&void 0!==ww?ww:"out"})`));
      tw = ww, null !== ew && (clearTimeout(ew), ew = null), Lw && Lw.context === Pw && Kw || (Lw = Pw.createBiquadFilter(), Lw.type = "lowpass", Lw.Q.value = uw[null !== ww && void 0 !== ww ? ww : "water"].q, Kw = !1);
      const {
        frequency: Zw,
        Q: gw
      } = Lw, Ww = Pw.currentTime;
      if (Zw.cancelScheduledValues(Ww), ww) {
        const {
          hz: Dw,
          q: pw
        } = uw[ww];
        return Kw ? (Zw.setValueAtTime(Zw.value, Ww), gw.cancelScheduledValues(Ww), gw.setValueAtTime(gw.value, Ww), gw.linearRampToValueAtTime(pw, Ww + jw)) : (Zw.setValueAtTime(Ew(Pw), Ww), gw.cancelScheduledValues(Ww), gw.setValueAtTime(pw, Ww), Lw.connect(Pw.destination), Uw.connect(Lw), aw(Uw, Pw.destination), Kw = !0, (0, Fw.l)("audio") && (0, Fw.i)("audio", `${ww}: low-pass in the graph (context ${Pw.state}, ${Pw.sampleRate} Hz)`)), void Zw.exponentialRampToValueAtTime(Dw, Ww + jw)
      }
      Zw.setValueAtTime(Zw.value, Ww), Zw.exponentialRampToValueAtTime(Ew(Pw), Ww + pw), ew = setTimeout(sw, 1e3 * pw + ow)
    }

    function nw() {
      Qw = !1, hw = !1, tw = null, null !== ew && (clearTimeout(ew), ew = null), sw()
    }

    function sw() {
      if (ew = null, !Kw || !Lw) return;
      Kw = !1;
      const {
        masterGain: ww
      } = Dw.howlerOutput, Pw = Lw.context;
      ww && ww.context === Pw && (ww.connect(Pw.destination), aw(ww, Lw)), Lw.disconnect(), (0, Fw.l)("audio") && (0, Fw.i)("audio", "muffle: low-pass out of the graph")
    }

    function aw(ww, Pw) {
      try {
        ww.disconnect(Pw)
      } catch {}
    }(0, Dw.whenAudioOutput)((function() {
      (Qw || hw) && Ww()
    }))
  },
  38136: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      i: () => Fw
    });
    class Fw {
      constructor(ww) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ww
      }
      setMultiplierType(ww, Pw) {
        var Uw;
        this.multipliers[ww] = Pw, null === (Uw = this._onUpdate) || void 0 === Uw || Uw.call(this)
      }
      removeMultiplier(ww) {
        var Pw;
        delete this.multipliers[ww], null === (Pw = this._onUpdate) || void 0 === Pw || Pw.call(this)
      }
      getMultiplierType(ww) {
        return this.multipliers[ww]
      }
      getTotalMultipliedVal() {
        let ww = 1;
        for (const Pw in this.multipliers) ww *= this.multipliers[Pw];
        return ww
      }
    }
    class Dw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = ww
      }
      setBooleanType(ww, Pw) {
        const Uw = this._getTotalBooleanVal();
        this.booleans[ww] = !!Pw;
        const Fw = this.getTotalBooleanVal();
        var Dw;
        Fw !== Uw && (null === (Dw = this._onUpdate) || void 0 === Dw || Dw.call(this, Fw, this.booleans));
        return Fw
      }
      removeBoolean(ww) {
        const Pw = this._getTotalBooleanVal();
        delete this.booleans[ww];
        const Uw = this._getTotalBooleanVal();
        var Fw;
        null !== Uw && Uw !== Pw && (null === (Fw = this._onUpdate) || void 0 === Fw || Fw.call(this, Uw, this.booleans));
        return null !== Uw && void 0 !== Uw && Uw
      }
      getBooleanType(ww) {
        return this.booleans[ww]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var ww;
        null === (ww = this._onUpdate) || void 0 === ww || ww.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class uw extends Dw {
      getTotalBooleanVal() {
        const ww = this._getTotalBooleanVal();
        if (null === ww) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return ww
      }
      _getTotalBooleanVal() {
        let ww = !1,
          Pw = !1;
        for (const Uw in this.booleans) ww = !0, Pw ||= this.booleans[Uw];
        return ww ? Pw : null
      }
    }
  },
  38132: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw,
      f: () => Dw
    });
    const Fw = 15,
      Dw = 3
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);