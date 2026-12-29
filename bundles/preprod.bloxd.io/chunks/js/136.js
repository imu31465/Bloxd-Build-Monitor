export const id = 136;
export const ids = [134, 136, 137];
export const modules = {
  39839: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      countDecodesAs: () => uk,
      decodedAudio: () => Kk
    });
    var Xk = Ck(6597),
      Sk = Ck(1964),
      Tk = Ck(8679);
    const wk = Tk.Howler,
      ik = new Map;
    let Gk = 0;
    const Vk = {
        song: 0,
        sound: 0
      },
      Yk = new WeakMap,
      dk = new WeakSet;

    function uk(kk, ek) {
      return Yk.set(kk, ek), kk
    }

    function Kk() {
      return {
        bytes: Gk,
        songsDecoded: Vk.song,
        soundsDecoded: Vk.sound
      }
    }

    function Qk(kk) {
      if (dk.has(kk)) return;
      dk.add(kk);
      const ek = 1 === kk.decodeAudioData.length,
        Ck = kk.decodeAudioData.bind(kk);
      kk.decodeAudioData = (kk, Xk, Sk) => {
        const Tk = kk => {
          const ek = wk._howls.filter((kk => "loaded" !== kk._state));
          try {
            null === Xk || void 0 === Xk || Xk(kk)
          } finally {
            const Ck = ek.find((kk => "loaded" === kk._state));
            void 0 !== Ck && "string" === typeof Ck._src && function(kk, ek, Ck) {
              var Xk, Sk;
              const Tk = Ck.length * Ck.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
                wk = Yk.get(kk);
              Gk += Tk - (null !== (Xk = null === (Sk = ik.get(ek)) || void 0 === Sk ? void 0 : Sk.bytes) && void 0 !== Xk ? Xk : 0), ik.set(ek, {
                bytes: Tk,
                songBuffer: Jk(kk) ? Ck : null
              }), void 0 !== wk && Vk[wk]++
            }(Ck, Ck._src, kk)
          }
          return kk
        };
        if (!ek) return Ck(kk, Tk, Sk);
        const dk = Ck(kk).then(Tk);
        return dk.catch((kk => {
          null === Sk || void 0 === Sk || Sk(kk)
        })), dk
      }
    }

    function Jk(kk) {
      return "song" === Yk.get(kk) && (0, Sk.l)("userAgentData" in navigator, navigator.userAgent)
    }(0, Xk.d)(Kk);
    const Pk = Tk.Howl.prototype,
      xk = Pk.init;
    Pk.init = function(kk) {
      return Tk.Howler.volume(), wk.ctx && Qk(wk.ctx), xk.call(this, kk)
    };
    const ck = Pk.unload;
    Pk.unload = function() {
      const kk = this._src,
        ek = ck.call(this);
      if ("string" !== typeof kk) return ek;
      const Ck = ik.get(kk);
      return void 0 !== Ck && function(kk) {
        return !wk._howls.some((ek => ek._src === kk || "string" === typeof ek._src && kk.indexOf(ek._src) >= 0))
      }(kk) && (ik.delete(kk), Gk -= Ck.bytes, null !== Ck.songBuffer && function(kk) {
        const {
          port1: ek,
          port2: Ck
        } = new MessageChannel;
        try {
          for (let Ck = 0; Ck < kk.numberOfChannels; Ck++) {
            const Xk = kk.getChannelData(Ck).buffer;
            ek.postMessage(Xk, [Xk])
          }
        } catch (Xk) {
          console.warn("A stopped song's memory waits for the garbage collector:", Xk)
        } finally {
          ek.close(), Ck.close()
        }
      }(Ck.songBuffer)), ek
    };
    const Ak = Pk._cleanBuffer;
    Pk._cleanBuffer = function(kk) {
      const ek = kk.bufferSource,
        Ck = Ak.call(this, kk);
      return ek && Jk(this) && (ek.buffer = null), Ck
    }
  },
  14271: (kk, ek, Ck) => {
    async function Xk(kk) {
      const ek = await fetch(kk, {
        priority: "low"
      });
      if (!ek.ok) throw new Error(`Fetching ${kk} failed: HTTP ${ek.status}`);
      const Ck = ek.body.getReader();
      for (; !(await Ck.read()).done;);
    }
    Ck.d(ek, {
      d: () => Xk
    })
  },
  8679: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      Howl: () => Sk.Howl,
      Howler: () => Sk.Howler,
      howlerOutput: () => Gk,
      howlerResumed: () => lk,
      musicOutput: () => yk,
      readyAudioContext: () => nk,
      resumeHowler: () => Rk,
      whenAudioOutput: () => Pk
    });
    var Xk, Sk = Ck(8684),
      Tk = Ck(1175),
      wk = Ck(7909);
    const ik = Sk.Howler,
      Gk = ik;

    function Vk() {
      var kk, ek;
      if (ik.ctx || !ik.usingWebAudio || "undefined" === typeof AudioContext || !(0, wk.h)()) return;
      const Ck = navigator.audioSession;
      let Xk;
      "auto" === (null === Ck || void 0 === Ck ? void 0 : Ck.type) && (Ck.type = "ambient");
      try {
        Xk = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const Sk = Xk.createGain();
      Sk.gain.setValueAtTime(ik._muted ? 0 : null !== (kk = ik._volume) && void 0 !== kk ? kk : 1, Xk.currentTime), Sk.connect(Xk.destination), ik.ctx = Xk, ik.masterGain = Sk, null === (ek = ik._setup) || void 0 === ek || ek.call(ik)
    }
    ik._mobileUnloaded = !0;
    const Yk = ik.volume.bind(Sk.Howler);
    ik.volume = function() {
      return Vk(), Yk(...arguments)
    };
    const dk = ik.mute.bind(Sk.Howler);
    ik.mute = kk => (Vk(), dk(kk));
    const uk = Sk.Howl.prototype,
      Kk = uk.init;
    uk.init = function(kk) {
      return Vk(), Kk.call(this, kk)
    };
    let Qk = [];
    const Jk = ik._setup;

    function Pk(kk) {
      ik.ctx && ik.masterGain ? kk() : Qk.push(kk)
    }

    function xk() {
      for (; ik._html5AudioPool.length < ik.html5PoolSize;) {
        const kk = new Audio;
        kk._unlocked = !0, ik._releaseHtml5Audio(kk)
      }
      for (const ek of ik._howls)
        if (!ek._webAudio)
          for (const Ck of ek._getSoundIds()) {
            var kk;
            const Xk = null === (kk = ek._soundById(Ck)) || void 0 === kk ? void 0 : kk._node;
            Xk && !Xk._unlocked && (Xk._unlocked = !0, Xk.load())
          }
    }
    ik._setup = function() {
      if (null === Jk || void 0 === Jk || Jk.call(this), ik.ctx && ik.masterGain && Qk.length > 0) {
        const ek = Qk;
        Qk = [];
        for (const Ck of ek) try {
          Ck()
        } catch (kk) {
          console.error("Audio output waiter failed", kk)
        }
      }
    }, (0, wk.h)() && (ik._unlockAudio = () => {
      const kk = ik.ctx;
      if (ik._audioUnlocked || !kk) return;
      ik.autoUnlock = !1;
      const ek = kk.createBuffer(1, 1, 22050);
      ik._scratchBuffer = ek;
      const Ck = new AbortController;
      let Xk = "afterPaint";
      const Sk = () => {
          var Xk;
          if (ik._audioUnlocked) return;
          null === (Xk = ik._autoResume) || void 0 === Xk || Xk.call(ik);
          const Sk = kk.createBufferSource();
          Sk.buffer = ek, Sk.connect(kk.destination), Sk.start(0), kk.resume().catch((() => {})), Sk.onended = () => {
            Sk.disconnect(0), ik._audioUnlocked = !0, Ck.abort();
            for (const kk of ik._howls) kk._emit("unlock")
          }
        },
        Gk = () => {
          xk(), Sk()
        },
        Vk = ek => {
          if (xk(), "inTap" === Xk) {
            if ("running" === kk.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Sk()
          } else "afterPaint" === Xk && (Xk = "queued", (0, Tk.e)(ek.timeStamp, (() => {
            Xk = "inTap", Sk()
          })))
        };
      for (const Tk of ["touchstart", "touchend"]) document.addEventListener(Tk, Gk, {
        capture: !0,
        signal: Ck.signal
      });
      for (const Tk of wk.d) document.addEventListener(Tk, Vk, {
        capture: !0,
        signal: Ck.signal
      })
    });
    let ck = 0;
    const Ak = null === (Xk = ik._autoSuspend) || void 0 === Xk ? void 0 : Xk.bind(Sk.Howler);

    function yk() {
      nk();
      const {
        ctx: kk,
        masterGain: ek
      } = ik;
      return kk && ek ? {
        ctx: kk,
        destination: ek,
        holdAwake: kk => {
          var ek, Ck;
          (ck += kk ? 1 : -1, kk) ? null === (ek = ik._autoResume) || void 0 === ek || ek.call(ik): null === (Ck = ik._autoSuspend) || void 0 === Ck || Ck.call(ik)
        },
        sleep: () => {
          var ek;
          if (ck > 0 || "suspending" === ik.state || "running" !== kk.state) return;
          Uk(), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik);
          const Ck = ik._suspendTimer;
          if (null === Ck || void 0 === Ck) return;
          clearTimeout(Ck), ik._suspendTimer = null, ik.state = "suspending";
          const Xk = () => {
            var kk, ek;
            (ik.state = "suspended", ik._resumeAfterSuspend) && (delete ik._resumeAfterSuspend, null === (kk = ik._autoResume) || void 0 === kk || kk.call(ik), null === (ek = ik._autoSuspend) || void 0 === ek || ek.call(ik))
          };
          kk.suspend().then(Xk, Xk)
        },
        wake: Rk
      } : null
    }

    function Uk() {
      ik._suspendTimer && (clearTimeout(ik._suspendTimer), ik._suspendTimer = null)
    }

    function Rk() {
      const kk = ik.ctx;
      if (kk && "running" !== kk.state) {
        if ("suspending" === ik.state) return ik._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
        Uk(), kk.resume().then(pk, (() => {}))
      }
    }

    function lk() {
      "suspending" !== ik.state ? pk() : ik._resumeAfterSuspend = !0
    }

    function pk() {
      var kk;
      ik.state = "running";
      for (const ek of ik._howls) ek._emit("resume");
      null === (kk = ik._autoSuspend) || void 0 === kk || kk.call(ik)
    }

    function nk() {
      var kk;
      (ik.volume(), ik.ctx && ik.autoUnlock) && (null === (kk = ik._unlockAudio) || void 0 === kk || kk.call(ik))
    }
    Ak && (ik._autoSuspend = () => ck > 0 ? Sk.Howler : Ak()), Promise.all([Ck.e(265), Ck.e(264)]).then((() => Ck(14263))).catch((kk => {
      console.error("Button click sound failed to load", kk)
    }))
  },
  14296: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      let {
        afterJoin: Ck,
        joining: Xk,
        idle: Sk,
        fetchFile: Tk,
        ik: wk = () => !1
      } = ek;
      const ik = ek => {
        ek >= kk.length || wk() || Ck((() => {
          Sk((() => {
            wk() || (Xk() ? ik(ek) : Tk(kk[ek]).catch((() => {})).finally((() => {
              ik(ek + 1)
            })))
          }))
        }))
      };
      ik(0)
    }
    Ck.d(ek, {
      c: () => Xk
    })
  },
  14307: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => wk,
      j: () => Tk,
      n: () => Sk
    });
    class Xk {
      constructor(kk) {
        this.maxMs = kk, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
      }
      get settled() {
        return "settled" === this.phase
      }
      entered() {
        "out" === this.phase && this.start()
      }
      chunkArrived() {
        "settling" === this.phase && (this.lastChunkAt = performance.now())
      }
      worldReset() {
        "out" !== this.phase && this.start()
      }
      left() {
        return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
      }
      whenSettled(kk) {
        this.entered(), "settled" === this.phase ? kk() : this.waiters.push(kk)
      }
      start() {
        clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
      }
      arm() {
        const kk = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
        if (kk > 0) this.timer = setTimeout((() => {
          this.timer = void 0, this.arm()
        }), kk);
        else {
          this.phase = "settled";
          for (const kk of this.waiters.splice(0)) try {
            kk()
          } catch (ek) {
            console.error("A wait for the join's chunks failed", ek)
          }
        }
      }
    }
    const Sk = new Xk(8e3),
      Tk = new Xk(6e4);

    function wk() {
      Sk.chunkArrived(), Tk.chunkArrived()
    }

    function ik() {
      Sk.worldReset(), Tk.worldReset()
    }
  },
  39841: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  14299: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      h: () => Kk,
      k: () => Qk
    });
    var Xk = Ck(21),
      Sk = Ck(1271),
      Tk = Ck(14307),
      wk = Ck(26),
      ik = Ck(931);

    function Gk(kk, ek, Ck) {
      const Xk = Ck => {
          (0, Sk.b)(ek(), (() => {
            "inGame" === ek() ? kk.whenSettled(Ck) : Ck()
          }))
        },
        Tk = wk.k.subscribe("appManagerUpdated|gameState", (ek => {
          if ("inGame" !== ek)
            for (const Ck of kk.left()) Xk(Ck);
          else kk.entered()
        }));
      return {
        wait: {
          afterJoin: Xk,
          joining: () => {
            const Ck = ek();
            return (0, Sk.d)(Ck) || "inGame" === Ck && !kk.settled
          },
          idle: Ck
        },
        settledIdle: (kk, ek) => {
          let Sk = null,
            Tk = !1;
          return Xk((() => {
            Tk || (Sk = Ck(kk, ek))
          })), () => {
            var kk;
            Tk = !0, null === (kk = Sk) || void 0 === kk || kk()
          }
        },
        stop: () => {
          wk.k.unsubscribe(Tk)
        }
      }
    }
    const Vk = () => Xk.b.get("gameState"),
      Yk = Gk(Tk.j, Vk, ik.h),
      dk = Gk(Tk.n, Vk, ik.h),
      uk = Yk.wait,
      Kk = dk.wait,
      Qk = dk.settledIdle
  },
  14282: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Gk
    });
    var Xk = Ck(14288),
      Sk = Ck(14271),
      Tk = Ck(8679),
      wk = Ck(14296);

    function ik(kk, ek) {
      return kk.find((kk => {
        var Ck;
        const Xk = null === (Ck = /\.([^.]+)$/.exec(kk.split("?", 1)[0])) || void 0 === Ck ? void 0 : Ck[1];
        return void 0 !== Xk && ek(Xk.toLowerCase())
      }))
    }
    const Gk = function(kk) {
      const ek = new Set,
        Ck = new Set,
        Sk = ek => ek.flatMap((ek => {
          const Ck = ik((0, Xk.q)(ek).src, kk.canPlay);
          return void 0 === Ck ? [] : [Ck]
        }));
      return Tk => {
        var ik;
        const Gk = (0, Xk.g)(Tk),
          Vk = [];
        ek.has(Gk) || (ek.add(Gk), Vk.push(...Sk((0, Xk.i)(Gk).filter((kk => kk !== Tk)))));
        const [Yk, dk] = null !== (ik = [...Xk.c].find((kk => {
          let [, ek] = kk;
          return ek.includes(Gk)
        }))) && void 0 !== ik ? ik : [void 0, []];
        if (void 0 !== Yk && !Ck.has(Yk)) {
          Ck.add(Yk);
          for (const kk of dk) ek.has(kk) || (ek.add(kk), Vk.push(...Sk((0, Xk.i)(kk))))
        }
        Vk.length > 0 && (0, wk.c)(Vk, kk)
      }
    }({
      ...Ck(14299).e,
      fetchFile: Sk.d,
      canPlay: kk => !!Tk.Howler.codecs(kk)
    })
  },
  39844: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Ak,
      f: () => xk,
      h: () => Pk
    });
    var Xk = Ck(2417),
      Sk = Ck(8679);
    const Tk = {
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
      ik = .1,
      Gk = 30;
    let Vk = null,
      Yk = !1,
      dk = null,
      uk = null,
      Kk = !1,
      Qk = !1;

    function Jk(kk) {
      return Math.min(2e4, kk.sampleRate / 2)
    }

    function Pk(kk) {
      Kk = kk, ck()
    }

    function xk(kk) {
      kk !== Qk && (0, Xk.n)("audio") && (0, Xk.i)("audio", "lava: muffle " + (kk ? "on" : "off")), Qk = kk, ck()
    }

    function ck() {
      const kk = Qk ? "lava" : Kk ? "water" : null;
      if (kk === dk) return;
      const {
        ctx: ek,
        masterGain: Ck
      } = Sk.howlerOutput;
      if (!ek || !Ck) return dk = null, void((0, Xk.n)("audio") && (0, Xk.i)("audio", `muffle: no audio output yet, not muffled (${null!==kk&&void 0!==kk?kk:"out"})`));
      dk = kk, null !== uk && (clearTimeout(uk), uk = null), Vk && Vk.context === ek && Yk || (Vk = ek.createBiquadFilter(), Vk.type = "lowpass", Vk.Q.value = Tk[null !== kk && void 0 !== kk ? kk : "water"].q, Yk = !1);
      const {
        frequency: Pk,
        Q: xk
      } = Vk, ck = ek.currentTime;
      if (Pk.cancelScheduledValues(ck), kk) {
        const {
          hz: Sk,
          q: ik
        } = Tk[kk];
        return Yk ? (Pk.setValueAtTime(Pk.value, ck), xk.cancelScheduledValues(ck), xk.setValueAtTime(xk.value, ck), xk.linearRampToValueAtTime(ik, ck + wk)) : (Pk.setValueAtTime(Jk(ek), ck), xk.cancelScheduledValues(ck), xk.setValueAtTime(ik, ck), Vk.connect(ek.destination), Ck.connect(Vk), Uk(Ck, ek.destination), Yk = !0, (0, Xk.n)("audio") && (0, Xk.i)("audio", `${kk}: low-pass in the graph (context ${ek.state}, ${ek.sampleRate} Hz)`)), void Pk.exponentialRampToValueAtTime(Sk, ck + wk)
      }
      Pk.setValueAtTime(Pk.value, ck), Pk.exponentialRampToValueAtTime(Jk(ek), ck + ik), uk = setTimeout(yk, 1e3 * ik + Gk)
    }

    function Ak() {
      Kk = !1, Qk = !1, dk = null, null !== uk && (clearTimeout(uk), uk = null), yk()
    }

    function yk() {
      if (uk = null, !Yk || !Vk) return;
      Yk = !1;
      const {
        masterGain: kk
      } = Sk.howlerOutput, ek = Vk.context;
      kk && kk.context === ek && (kk.connect(ek.destination), Uk(kk, Vk)), Vk.disconnect(), (0, Xk.n)("audio") && (0, Xk.i)("audio", "muffle: low-pass out of the graph")
    }

    function Uk(kk, ek) {
      try {
        kk.disconnect(ek)
      } catch {}
    }(0, Sk.whenAudioOutput)((function() {
      (Kk || Qk) && ck()
    }))
  },
  39850: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      h: () => Xk
    });
    class Xk {
      constructor(kk) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = kk
      }
      setMultiplierType(kk, ek) {
        var Ck;
        this.multipliers[kk] = ek, null === (Ck = this._onUpdate) || void 0 === Ck || Ck.call(this)
      }
      removeMultiplier(kk) {
        var ek;
        delete this.multipliers[kk], null === (ek = this._onUpdate) || void 0 === ek || ek.call(this)
      }
      getMultiplierType(kk) {
        return this.multipliers[kk]
      }
      getTotalMultipliedVal() {
        let kk = 1;
        for (const ek in this.multipliers) kk *= this.multipliers[ek];
        return kk
      }
    }
    class Sk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = kk
      }
      setBooleanType(kk, ek) {
        const Ck = this._getTotalBooleanVal();
        this.booleans[kk] = !!ek;
        const Xk = this.getTotalBooleanVal();
        var Sk;
        Xk !== Ck && (null === (Sk = this._onUpdate) || void 0 === Sk || Sk.call(this, Xk, this.booleans));
        return Xk
      }
      removeBoolean(kk) {
        const ek = this._getTotalBooleanVal();
        delete this.booleans[kk];
        const Ck = this._getTotalBooleanVal();
        var Xk;
        null !== Ck && Ck !== ek && (null === (Xk = this._onUpdate) || void 0 === Xk || Xk.call(this, Ck, this.booleans));
        return null !== Ck && void 0 !== Ck && Ck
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
    class Tk extends Sk {
      getTotalBooleanVal() {
        const kk = this._getTotalBooleanVal();
        if (null === kk) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return kk
      }
      _getTotalBooleanVal() {
        let kk = !1,
          ek = !1;
        for (const Ck in this.booleans) kk = !0, ek ||= this.booleans[Ck];
        return kk ? ek : null
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);