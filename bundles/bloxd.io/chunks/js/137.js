export const id = 137;
export const ids = [134, 136, 137];
export const modules = {
  38692: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      countDecodesAs: () => Ak,
      decodedAudio: () => Ck
    });
    var rk = jk(6012),
      Yk = jk(7872);
    const Qk = Yk.Howler,
      wk = new Map;
    let Tk = 0;
    const ck = {
        song: 0,
        sound: 0
      },
      yk = new WeakMap,
      Uk = new WeakSet;

    function Ak(kk, Rk) {
      return yk.set(kk, Rk), kk
    }

    function Ck() {
      return {
        bytes: Tk,
        songsDecoded: ck.song,
        soundsDecoded: ck.sound
      }
    }

    function Ek(kk) {
      if (Uk.has(kk)) return;
      Uk.add(kk);
      const Rk = 1 === kk.decodeAudioData.length,
        jk = kk.decodeAudioData.bind(kk);
      kk.decodeAudioData = (kk, rk, Yk) => {
        const Uk = kk => {
          const Rk = Qk._howls.filter((kk => "loaded" !== kk._state));
          try {
            null === rk || void 0 === rk || rk(kk)
          } finally {
            const jk = Rk.find((kk => "loaded" === kk._state));
            void 0 !== jk && "string" === typeof jk._src && function(kk, Rk, jk) {
              var rk;
              Tk += jk - (null !== (rk = wk.get(Rk)) && void 0 !== rk ? rk : 0), wk.set(Rk, jk);
              const Yk = yk.get(kk);
              void 0 !== Yk && ck[Yk]++
            }(jk, jk._src, kk.length * kk.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return kk
        };
        if (!Rk) return jk(kk, Uk, Yk);
        const Ak = jk(kk).then(Uk);
        return Ak.catch((kk => {
          null === Yk || void 0 === Yk || Yk(kk)
        })), Ak
      }
    }(0, rk.d)(Ck);
    const Gk = Yk.Howl.prototype,
      Lk = Gk.init;
    Gk.init = function(kk) {
      return Yk.Howler.volume(), Qk.ctx && Ek(Qk.ctx), Lk.call(this, kk)
    };
    const Dk = Gk.unload;
    Gk.unload = function() {
      const kk = this._src,
        Rk = Dk.call(this);
      if ("string" !== typeof kk) return Rk;
      const jk = wk.get(kk);
      return void 0 !== jk && function(kk) {
        return !Qk._howls.some((Rk => Rk._src === kk || "string" === typeof Rk._src && kk.indexOf(Rk._src) >= 0))
      }(kk) && (wk.delete(kk), Tk -= jk), Rk
    }
  },
  38732: (kk, Rk, jk) => {
    async function rk(kk) {
      const Rk = await fetch(kk, {
        priority: "low"
      });
      if (!Rk.ok) throw new Error(`Fetching ${kk} failed: HTTP ${Rk.status}`);
      const jk = Rk.body.getReader();
      for (; !(await jk.read()).done;);
    }
    jk.d(Rk, {
      e: () => rk
    })
  },
  7872: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      Howl: () => Yk.Howl,
      Howler: () => Yk.Howler,
      howlerOutput: () => ck,
      howlerResumed: () => qk,
      musicOutput: () => dk,
      readyAudioContext: () => Kk,
      resumeHowler: () => Sk,
      whenAudioOutput: () => Dk
    });
    var rk, Yk = jk(7877),
      Qk = jk(2177),
      wk = jk(7252);
    const Tk = Yk.Howler,
      ck = Tk;

    function yk() {
      var kk, Rk;
      if (Tk.ctx || !Tk.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.m)()) return;
      const jk = navigator.audioSession;
      let rk;
      "auto" === (null === jk || void 0 === jk ? void 0 : jk.type) && (jk.type = "ambient");
      try {
        rk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Yk = rk.createGain();
      Yk.gain.setValueAtTime(Tk._muted ? 0 : null !== (kk = Tk._volume) && void 0 !== kk ? kk : 1, rk.currentTime), Yk.connect(rk.destination), Tk.ctx = rk, Tk.masterGain = Yk, null === (Rk = Tk._setup) || void 0 === Rk || Rk.call(Tk)
    }
    Tk._mobileUnloaded = !0;
    const Uk = Tk.volume.bind(Yk.Howler);
    Tk.volume = function() {
      return yk(), Uk(...arguments)
    };
    const Ak = Tk.mute.bind(Yk.Howler);
    Tk.mute = kk => (yk(), Ak(kk));
    const Ck = Yk.Howl.prototype,
      Ek = Ck.init;
    Ck.init = function(kk) {
      return yk(), Ek.call(this, kk)
    };
    let Gk = [];
    const Lk = Tk._setup;

    function Dk(kk) {
      Tk.ctx && Tk.masterGain ? kk() : Gk.push(kk)
    }

    function bk() {
      for (; Tk._html5AudioPool.length < Tk.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, Tk._releaseHtml5Audio(kk)
      }
      for (const Rk of Tk._howls)
        if (!Rk._webAudio)
          for (const jk of Rk._getSoundIds()) {
            var kk;
            const rk = null === (kk = Rk._soundById(jk)) || void 0 === kk ? void 0 : kk._node;
            rk && !rk._unlocked && (rk._unlocked = !0, rk.load())
          }
    }
    Tk._setup = function() {
      if (null === Lk || void 0 === Lk || Lk.call(this), Tk.ctx && Tk.masterGain && Gk.length > 0) {
        const Rk = Gk;
        Gk = [];
        for (const jk of Rk) try {
          jk()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, wk.m)() && (Tk._unlockAudio = () => {
      const kk = Tk.ctx;
      if (Tk._audioUnlocked || !kk) return;
      Tk.autoUnlock = !1;
      const Rk = kk.createBuffer(1, 1, 22050);
      Tk._scratchBuffer = Rk;
      const jk = new AbortController;
      let rk = "afterPaint";
      const Yk = () => {
          var rk;
          if (Tk._audioUnlocked) return;
          null === (rk = Tk._autoResume) || void 0 === rk || rk.call(Tk);
          const Yk = kk.createBufferSource();
          Yk.buffer = Rk, Yk.connect(kk.destination), Yk.start(0), kk.resume().catch((() => {})), Yk.onended = () => {
            Yk.disconnect(0), Tk._audioUnlocked = !0, jk.abort();
            for (const kk of Tk._howls) kk._emit("unlock")
          }
        },
        ck = () => {
          bk(), Yk()
        },
        yk = Rk => {
          if (bk(), "inTap" === rk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Yk()
          } else "afterPaint" === rk && (rk = "queued", (0, Qk.e)(Rk.timeStamp, (() => {
            rk = "inTap", Yk()
          })))
        };
      for (const Qk of ["touchstart", "touchend"]) document.addEventListener(Qk, ck, {
        capture: !0,
        signal: jk.signal
      });
      for (const Qk of wk.c) document.addEventListener(Qk, yk, {
        capture: !0,
        signal: jk.signal
      })
    });
    let Bk = 0;
    const Ik = null === (rk = Tk._autoSuspend) || void 0 === rk ? void 0 : rk.bind(Yk.Howler);

    function dk() {
      Kk();
      const {
        ctx: kk,
        masterGain: Rk
      } = Tk;
      return kk && Rk ? {
        ctx: kk,
        destination: Rk,
        holdAwake: kk => {
          var Rk, jk;
          (Bk += kk ? 1 : -1, kk) ? null === (Rk = Tk._autoResume) || void 0 === Rk || Rk.call(Tk): null === (jk = Tk._autoSuspend) || void 0 === jk || jk.call(Tk)
        },
        sleep: () => {
          var Rk;
          if (Bk > 0 || "suspending" === Tk.state || "running" !== kk.state) return;
          lk(), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk);
          const jk = Tk._suspendTimer;
          if (null === jk || void 0 === jk) return;
          clearTimeout(jk), Tk._suspendTimer = null, Tk.state = "suspending";
          const rk = () => {
            var kk, Rk;
            (Tk.state = "suspended", Tk._resumeAfterSuspend) && (delete Tk._resumeAfterSuspend, null === (kk = Tk._autoResume) || void 0 === kk || kk.call(Tk), null === (Rk = Tk._autoSuspend) || void 0 === Rk || Rk.call(Tk))
          };
          kk.suspend().then(rk, rk)
        },
        wake: Sk
      } : null
    }

    function lk() {
      Tk._suspendTimer && (clearTimeout(Tk._suspendTimer), Tk._suspendTimer = null)
    }

    function Sk() {
      const kk = Tk.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === Tk.state) return Tk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        lk(), kk.resume().then(nk, (() => {}))
      }
    }

    function qk() {
      "suspending" !== Tk.state ? nk() : Tk._resumeAfterSuspend = !0
    }

    function nk() {
      var kk;
      Tk.state = "running";
      for (const Rk of Tk._howls) Rk._emit("resume");
      null === (kk = Tk._autoSuspend) || void 0 === kk || kk.call(Tk)
    }

    function Kk() {
      var kk;
      (Tk.volume(), Tk.ctx && Tk.autoUnlock) && (null === (kk = Tk._unlockAudio) || void 0 === kk || kk.call(Tk))
    }
    Ik && (Tk._autoSuspend = () => Bk > 0 ? Yk.Howler : Ik()), Promise.all([jk.e(260), jk.e(259)]).then((() => jk(13230))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  },
  38715: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      let {
        afterJoin: jk,
        joining: rk,
        idle: Yk,
        fetchFile: Qk,
        ij: wk = () => !1
      } = Rk;
      const Tk = Rk => {
        Rk >= kk.length || wk() || jk((() => {
          Yk((() => {
            wk() || (rk() ? Tk(Rk) : Qk(kk[Rk]).catch((() => {})).finally((() => {
              Tk(Rk + 1)
            })))
          }))
        }))
      };
      Tk(0)
    }
    jk.d(Rk, {
      e: () => rk
    })
  },
  38711: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38724: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      f: () => Ek,
      i: () => Gk
    });
    var rk = jk(21),
      Yk = jk(1267),
      Qk = jk(5853),
      wk = jk(29),
      Tk = jk(961);

    function ck(kk, Rk, jk) {
      const rk = jk => {
          (0, Yk.e)(Rk(), (() => {
            "inGame" === Rk() ? kk.whenSettled(jk) : jk()
          }))
        },
        Qk = wk.l.subscribe("appManagerUpdated|gameState", (Rk => {
          if ("inGame" !== Rk)
            for (const jk of kk.left()) rk(jk);
          else kk.entered()
        }));
      return {
        wait: {
          afterJoin: rk,
          joining: () => {
            const jk = Rk();
            return (0, Yk.f)(jk) || "inGame" === jk && !kk.settled
          },
          idle: jk
        },
        settledIdle: (kk, Rk) => {
          let Yk = null,
            Qk = !1;
          return rk((() => {
            Qk || (Yk = jk(kk, Rk))
          })), () => {
            var kk;
            Qk = !0, null === (kk = Yk) || void 0 === kk || kk()
          }
        },
        stop: () => {
          wk.l.unsubscribe(Qk)
        }
      }
    }
    const yk = () => rk.c.get("gameState"),
      Uk = ck(Qk.h, yk, Tk.d),
      Ak = ck(Qk.i, yk, Tk.d),
      Ck = Uk.wait,
      Ek = Ak.wait,
      Gk = Ak.settledIdle
  },
  38745: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      d: () => Tk,
      h: () => wk
    });
    const rk = 4;
    let Yk = null;

    function Qk(kk) {
      return Yk = kk, () => {
        Yk === kk && (Yk = null)
      }
    }

    function wk() {
      return null !== Yk
    }

    function Tk(kk, Rk, jk, Qk) {
      const wk = function(kk, Rk) {
        return "randomCannon" === kk || "randomFirecracker" === kk ? "explosion" : kk.startsWith("gun") ? /_shot_|^headshot/.test(Rk) ? "combat" : null : kk.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(Rk) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(Rk) ? "container" : null
      }(kk, Rk);
      if (null === wk || !Yk) return;
      jk * jk + Qk * Qk >= rk && Yk(wk, Math.PI / 2 - Math.atan2(Qk, jk))
    }
  },
  38730: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk
    });
    var rk = jk(13244),
      Yk = jk(38732),
      Qk = jk(7872),
      wk = jk(38715);
    const Tk = function(kk) {
      const Rk = new Set,
        jk = new Set,
        Yk = Rk => Rk.flatMap((Rk => {
          const jk = (Yk = (0, rk.u)(Rk).src, Qk = kk.canPlay, Yk.find((kk => {
            var Rk;
            const jk = null === (Rk = /\.([^.]+)$/.exec(kk.split("?", 1)[0])) || void 0 === Rk ? void 0 : Rk[1];
            return void 0 !== jk && Qk(jk.toLowerCase())
          })));
          var Yk, Qk;
          return void 0 === jk ? [] : [jk]
        }));
      return Qk => {
        var Tk;
        const ck = (0, rk.l)(Qk),
          yk = [];
        Rk.has(ck) || (Rk.add(ck), yk.push(...Yk((0, rk.m)(ck).filter((kk => kk !== Qk)))));
        const [Uk, Ak] = null !== (Tk = [...rk.d].find((kk => {
          let [, Rk] = kk;
          return Rk.includes(ck)
        }))) && void 0 !== Tk ? Tk : [void 0, []];
        if (void 0 !== Uk && !jk.has(Uk)) {
          jk.add(Uk);
          for (const kk of Ak) Rk.has(kk) || (Rk.add(kk), yk.push(...Yk((0, rk.m)(kk))))
        }
        yk.length > 0 && (0, wk.e)(yk, kk)
      }
    }({
      ...jk(38724).c,
      fetchFile: Yk.e,
      canPlay: kk => !!Qk.Howler.codecs(kk)
    })
  },
  38751: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      e: () => Uk
    });
    var rk = jk(7872),
      Yk = jk(961);
    const Qk = {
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
      wk = 2.2,
      Tk = new Map,
      ck = new WeakMap;

    function yk(kk, Rk, jk) {
      var Yk;
      const Qk = kk,
        wk = Qk._webAudio ? null === (Yk = Qk._soundById(Rk)) || void 0 === Yk ? void 0 : Yk._node : void 0,
        {
          ctx: Tk,
          masterGain: yk
        } = rk.howlerOutput;
      if (!wk || !Tk || !yk) return;
      const Uk = ck.get(wk);
      if ((null === Uk || void 0 === Uk ? void 0 : Uk.id) === Rk && Uk.muffle === jk) return;
      if (Uk && Ak(wk, Uk), null === jk) return;
      const Ek = Ck(Tk, yk, jk);
      wk.disconnect(yk), wk.connect(Ek);
      const Gk = () => {
        const kk = ck.get(wk);
        (null === kk || void 0 === kk ? void 0 : kk.id) === Rk && Ak(wk, kk)
      };
      ck.set(wk, {
        howl: Qk,
        id: Rk,
        muffle: jk,
        restore: Gk,
        input: Ek,
        masterGain: yk
      }), Qk.once("stop", Gk, Rk), Qk.loop(Rk) || Qk.once("end", Gk, Rk)
    }

    function Uk(kk) {
      (0, rk.whenAudioOutput)((() => {
        (0, Yk.d)((() => {
          const {
            ctx: Rk,
            masterGain: jk
          } = rk.howlerOutput;
          Rk && jk && Ck(Rk, jk, kk)
        }))
      }))
    }

    function Ak(kk, Rk) {
      let {
        howl: jk,
        id: rk,
        restore: Yk,
        input: Qk,
        masterGain: wk
      } = Rk;
      jk.off("stop", Yk, rk), jk.off("end", Yk, rk), ck.delete(kk), kk.disconnect(Qk), kk.connect(wk)
    }

    function Ck(kk, Rk, jk) {
      const rk = Tk.get(jk);
      if ((null === rk || void 0 === rk ? void 0 : rk.context) === kk) return rk;
      const {
        hz: Yk,
        dry: ck,
        wet: yk
      } = Qk[jk], Uk = kk.createBiquadFilter();
      Uk.type = "lowpass", Uk.frequency.value = Yk;
      const Ak = kk.createGain();
      if (Ak.gain.value = ck, Uk.connect(Ak).connect(Rk), yk > 0) {
        const jk = kk.createConvolver();
        jk.buffer = function(kk) {
          const Rk = Math.round(wk * kk.sampleRate),
            jk = kk.createBuffer(2, Rk, kk.sampleRate);
          for (let rk = 0; rk < 2; rk++) {
            const kk = jk.getChannelData(rk);
            for (let jk = 0; jk < Rk; jk++) kk[jk] = (2 * Math.random() - 1) * (1 - jk / Rk) ** 3
          }
          return jk
        }(kk);
        const rk = kk.createGain();
        rk.gain.value = yk, Uk.connect(jk).connect(rk).connect(Rk)
      }
      return Tk.set(jk, Uk), Uk
    }
  },
  38705: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => Yk,
      d: () => rk
    });

    function rk(kk) {
      return kk.replace(/[_\-\s]*\d+$/, "") || kk
    }

    function Yk(kk, Rk, jk) {
      return jk <= 0 ? 0 : kk * jk / Math.max(Rk, jk)
    }

    function Qk(kk, Rk) {
      const jk = kk.getDurationMs();
      return jk > 0 ? kk.loudness * Math.max(0, 1 - (Rk - kk.startMs) / jk) : 0
    }
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = kk, this.maxPerGroup = Rk, this.voices = []
      }
      admit(kk) {
        if (this.voices = this.voices.filter((kk => kk.isAlive())), null !== kk.group) {
          const Rk = this.voices.filter((Rk => Rk.group === kk.group));
          if (Rk.length >= this.maxPerGroup && !this.dropLeastWorth(Rk, kk)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, kk)) && (this.voices.push(kk), !0)
      }
      dropLeastWorth(kk, Rk) {
        let jk = null,
          rk = 1 / 0;
        for (const Yk of kk) {
          if (!Yk.canStop()) continue;
          const kk = Qk(Yk, Rk.startMs);
          kk < rk && (jk = Yk, rk = kk)
        }
        return !(!jk || Rk.loudness < rk) && (this.voices.splice(this.voices.indexOf(jk), 1), jk.stop(), !0)
      }
    }
  },
  38736: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ik,
      h: () => bk,
      k: () => Dk
    });
    var rk = jk(1720),
      Yk = jk(7872);
    const Qk = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      wk = .08,
      Tk = .1,
      ck = 30;
    let yk = null,
      Uk = !1,
      Ak = null,
      Ck = null,
      Ek = !1,
      Gk = !1;

    function Lk(kk) {
      return Math.min(2e4, kk.sampleRate / 2)
    }

    function Dk(kk) {
      Ek = kk, Bk()
    }

    function bk(kk) {
      kk !== Gk && (0, rk.s)("audio") && (0, rk.k)("audio", "lava: muffle " + (kk ? "on" : "off")), Gk = kk, Bk()
    }

    function Bk() {
      const kk = Gk ? "lava" : Ek ? "water" : null;
      if (kk === Ak) return;
      const {
        ctx: Rk,
        masterGain: jk
      } = Yk.howlerOutput;
      if (!Rk || !jk) return Ak = null, void((0, rk.s)("audio") && (0, rk.k)("audio", `muffle: no audio output yet, not muffled (${null!==kk&&void 0!==kk?kk:"out"})`));
      Ak = kk, null !== Ck && (clearTimeout(Ck), Ck = null), yk && yk.context === Rk && Uk || (yk = Rk.createBiquadFilter(), yk.type = "lowpass", yk.Q.value = Qk[null !== kk && void 0 !== kk ? kk : "water"].q, Uk = !1);
      const {
        frequency: Dk,
        Q: bk
      } = yk, Bk = Rk.currentTime;
      if (Dk.cancelScheduledValues(Bk), kk) {
        const {
          hz: Yk,
          q: Tk
        } = Qk[kk];
        return Uk ? (Dk.setValueAtTime(Dk.value, Bk), bk.cancelScheduledValues(Bk), bk.setValueAtTime(bk.value, Bk), bk.linearRampToValueAtTime(Tk, Bk + wk)) : (Dk.setValueAtTime(Lk(Rk), Bk), bk.cancelScheduledValues(Bk), bk.setValueAtTime(Tk, Bk), yk.connect(Rk.destination), jk.connect(yk), lk(jk, Rk.destination), Uk = !0, (0, rk.s)("audio") && (0, rk.k)("audio", `${kk}: low-pass in the graph (context ${Rk.state}, ${Rk.sampleRate} Hz)`)), void Dk.exponentialRampToValueAtTime(Yk, Bk + wk)
      }
      Dk.setValueAtTime(Dk.value, Bk), Dk.exponentialRampToValueAtTime(Lk(Rk), Bk + Tk), Ck = setTimeout(dk, 1e3 * Tk + ck)
    }

    function Ik() {
      Ek = !1, Gk = !1, Ak = null, null !== Ck && (clearTimeout(Ck), Ck = null), dk()
    }

    function dk() {
      if (Ck = null, !Uk || !yk) return;
      Uk = !1;
      const {
        masterGain: kk
      } = Yk.howlerOutput, Rk = yk.context;
      kk && kk.context === Rk && (kk.connect(Rk.destination), lk(kk, yk)), yk.disconnect(), (0, rk.s)("audio") && (0, rk.k)("audio", "muffle: low-pass out of the graph")
    }

    function lk(kk, Rk) {
      try {
        kk.disconnect(Rk)
      } catch {}
    }(0, Yk.whenAudioOutput)((function() {
      (Ek || Gk) && Bk()
    }))
  },
  38761: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      g: () => rk
    });
    class rk {
      constructor(kk) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = kk
      }
      setMultiplierType(kk, Rk) {
        var jk;
        this.multipliers[kk] = Rk, null === (jk = this._onUpdate) || void 0 === jk || jk.call(this)
      }
      removeMultiplier(kk) {
        var Rk;
        delete this.multipliers[kk], null === (Rk = this._onUpdate) || void 0 === Rk || Rk.call(this)
      }
      getMultiplierType(kk) {
        return this.multipliers[kk]
      }
      getTotalMultipliedVal() {
        let kk = 1;
        for (const Rk in this.multipliers) kk *= this.multipliers[Rk];
        return kk
      }
    }
    class Yk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = kk
      }
      setBooleanType(kk, Rk) {
        const jk = this._getTotalBooleanVal();
        this.booleans[kk] = !!Rk;
        const rk = this.getTotalBooleanVal();
        var Yk;
        rk !== jk && (null === (Yk = this._onUpdate) || void 0 === Yk || Yk.call(this, rk, this.booleans));
        return rk
      }
      removeBoolean(kk) {
        const Rk = this._getTotalBooleanVal();
        delete this.booleans[kk];
        const jk = this._getTotalBooleanVal();
        var rk;
        null !== jk && jk !== Rk && (null === (rk = this._onUpdate) || void 0 === rk || rk.call(this, jk, this.booleans));
        return null !== jk && void 0 !== jk && jk
      }
      getBooleanType(kk) {
        return this.booleans[kk]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var kk;
        null === (kk = this._onUpdate) || void 0 === kk || kk.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class Qk extends Yk {
      getTotalBooleanVal() {
        const kk = this._getTotalBooleanVal();
        if (null === kk) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return kk
      }
      _getTotalBooleanVal() {
        let kk = !1,
          Rk = !1;
        for (const jk in this.booleans) kk = !0, Rk ||= this.booleans[jk];
        return kk ? Rk : null
      }
    }
  },
  38757: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => rk,
      g: () => Yk
    });
    const rk = 15,
      Yk = 3
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);