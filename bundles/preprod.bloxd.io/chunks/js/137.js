export const id = 137;
export const ids = [134, 136, 137];
export const modules = {
  38528: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      countDecodesAs: () => LO,
      decodedAudio: () => gO
    });
    var TO = MO(5914),
      SO = MO(7799);
    const HO = SO.Howler,
      IO = new Map;
    let uO = 0;
    const kO = {
        song: 0,
        sound: 0
      },
      aO = new WeakMap,
      QO = new WeakSet;

    function LO(OO, DO) {
      return aO.set(OO, DO), OO
    }

    function gO() {
      return {
        bytes: uO,
        songsDecoded: kO.song,
        soundsDecoded: kO.sound
      }
    }

    function zO(OO) {
      if (QO.has(OO)) return;
      QO.add(OO);
      const DO = 1 === OO.decodeAudioData.length,
        MO = OO.decodeAudioData.bind(OO);
      OO.decodeAudioData = (OO, TO, SO) => {
        const QO = OO => {
          const DO = HO._howls.filter((OO => "loaded" !== OO._state));
          try {
            null === TO || void 0 === TO || TO(OO)
          } finally {
            const MO = DO.find((OO => "loaded" === OO._state));
            void 0 !== MO && "string" === typeof MO._src && function(OO, DO, MO) {
              var TO;
              uO += MO - (null !== (TO = IO.get(DO)) && void 0 !== TO ? TO : 0), IO.set(DO, MO);
              const SO = aO.get(OO);
              void 0 !== SO && kO[SO]++
            }(MO, MO._src, OO.length * OO.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return OO
        };
        if (!DO) return MO(OO, QO, SO);
        const LO = MO(OO).then(QO);
        return LO.catch((OO => {
          null === SO || void 0 === SO || SO(OO)
        })), LO
      }
    }(0, TO.d)(gO);
    const EO = SO.Howl.prototype,
      PO = EO.init;
    EO.init = function(OO) {
      return SO.Howler.volume(), HO.ctx && zO(HO.ctx), PO.call(this, OO)
    };
    const xO = EO.unload;
    EO.unload = function() {
      const OO = this._src,
        DO = xO.call(this);
      if ("string" !== typeof OO) return DO;
      const MO = IO.get(OO);
      return void 0 !== MO && function(OO) {
        return !HO._howls.some((DO => DO._src === OO || "string" === typeof DO._src && OO.indexOf(DO._src) >= 0))
      }(OO) && (IO.delete(OO), uO -= MO), DO
    }
  },
  38563: (OO, DO, MO) => {
    async function TO(OO) {
      const DO = await fetch(OO, {
        priority: "low"
      });
      if (!DO.ok) throw new Error(`Fetching ${OO} failed: HTTP ${DO.status}`);
      const MO = DO.body.getReader();
      for (; !(await MO.read()).done;);
    }
    MO.d(DO, {
      d: () => TO
    })
  },
  7799: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      Howl: () => SO.Howl,
      Howler: () => SO.Howler,
      howlerOutput: () => kO,
      howlerResumed: () => UO,
      musicOutput: () => CO,
      readyAudioContext: () => AO,
      resumeHowler: () => KO,
      whenAudioOutput: () => xO
    });
    var TO, SO = MO(7805),
      HO = MO(2136),
      IO = MO(7203);
    const uO = SO.Howler,
      kO = uO;

    function aO() {
      var OO, DO;
      if (uO.ctx || !uO.usingWebAudio || "undefined" === typeof AudioContext || !(0, IO.m)()) return;
      const MO = navigator.audioSession;
      let TO;
      "auto" === (null === MO || void 0 === MO ? void 0 : MO.type) && (MO.type = "ambient");
      try {
        TO = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const SO = TO.createGain();
      SO.gain.setValueAtTime(uO._muted ? 0 : null !== (OO = uO._volume) && void 0 !== OO ? OO : 1, TO.currentTime), SO.connect(TO.destination), uO.ctx = TO, uO.masterGain = SO, null === (DO = uO._setup) || void 0 === DO || DO.call(uO)
    }
    uO._mobileUnloaded = !0;
    const QO = uO.volume.bind(SO.Howler);
    uO.volume = function() {
      return aO(), QO(...arguments)
    };
    const LO = uO.mute.bind(SO.Howler);
    uO.mute = OO => (aO(), LO(OO));
    const gO = SO.Howl.prototype,
      zO = gO.init;
    gO.init = function(OO) {
      return aO(), zO.call(this, OO)
    };
    let EO = [];
    const PO = uO._setup;

    function xO(OO) {
      uO.ctx && uO.masterGain ? OO() : EO.push(OO)
    }

    function XO() {
      for (; uO._html5AudioPool.length < uO.html5PoolSize;) {
        const OO = new Audio;
        OO._unlocked = !0, uO._releaseHtml5Audio(OO)
      }
      for (const DO of uO._howls)
        if (!DO._webAudio)
          for (const MO of DO._getSoundIds()) {
            var OO;
            const TO = null === (OO = DO._soundById(MO)) || void 0 === OO ? void 0 : OO._node;
            TO && !TO._unlocked && (TO._unlocked = !0, TO.load())
          }
    }
    uO._setup = function() {
      if (null === PO || void 0 === PO || PO.call(this), uO.ctx && uO.masterGain && EO.length > 0) {
        const DO = EO;
        EO = [];
        for (const MO of DO) try {
          MO()
        } catch (OO) {
          console.error("Audio output waiter failed", OO)
        }
      }
    }, (0, IO.m)() && (uO._unlockAudio = () => {
      const OO = uO.ctx;
      if (uO._audioUnlocked || !OO) return;
      uO.autoUnlock = !1;
      const DO = OO.createBuffer(1, 1, 22050);
      uO._scratchBuffer = DO;
      const MO = new AbortController;
      let TO = "afterPaint";
      const SO = () => {
          var TO;
          if (uO._audioUnlocked) return;
          null === (TO = uO._autoResume) || void 0 === TO || TO.call(uO);
          const SO = OO.createBufferSource();
          SO.buffer = DO, SO.connect(OO.destination), SO.start(0), OO.resume().catch((() => {})), SO.onended = () => {
            SO.disconnect(0), uO._audioUnlocked = !0, MO.abort();
            for (const OO of uO._howls) OO._emit("unlock")
          }
        },
        kO = () => {
          XO(), SO()
        },
        aO = DO => {
          if (XO(), "inTap" === TO) {
            if ("running" === OO.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), SO()
          } else "afterPaint" === TO && (TO = "queued", (0, HO.c)(DO.timeStamp, (() => {
            TO = "inTap", SO()
          })))
        };
      for (const HO of ["touchstart", "touchend"]) document.addEventListener(HO, kO, {
        capture: !0,
        signal: MO.signal
      });
      for (const HO of IO.e) document.addEventListener(HO, aO, {
        capture: !0,
        signal: MO.signal
      })
    });
    let pO = 0;
    const wO = null === (TO = uO._autoSuspend) || void 0 === TO ? void 0 : TO.bind(SO.Howler);

    function CO() {
      AO();
      const {
        ctx: OO,
        masterGain: DO
      } = uO;
      return OO && DO ? {
        ctx: OO,
        destination: DO,
        holdAwake: OO => {
          var DO, MO;
          (pO += OO ? 1 : -1, OO) ? null === (DO = uO._autoResume) || void 0 === DO || DO.call(uO): null === (MO = uO._autoSuspend) || void 0 === MO || MO.call(uO)
        },
        sleep: () => {
          var DO;
          if (pO > 0 || "suspending" === uO.state || "running" !== OO.state) return;
          ZO(), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO);
          const MO = uO._suspendTimer;
          if (null === MO || void 0 === MO) return;
          clearTimeout(MO), uO._suspendTimer = null, uO.state = "suspending";
          const TO = () => {
            var OO, DO;
            (uO.state = "suspended", uO._resumeAfterSuspend) && (delete uO._resumeAfterSuspend, null === (OO = uO._autoResume) || void 0 === OO || OO.call(uO), null === (DO = uO._autoSuspend) || void 0 === DO || DO.call(uO))
          };
          OO.suspend().then(TO, TO)
        },
        wake: KO
      } : null
    }

    function ZO() {
      uO._suspendTimer && (clearTimeout(uO._suspendTimer), uO._suspendTimer = null)
    }

    function KO() {
      const OO = uO.ctx;
      if (OO && "running" !== OO.state) {
        if ("suspending" === uO.state) return uO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
        ZO(), OO.resume().then(sO, (() => {}))
      }
    }

    function UO() {
      "suspending" !== uO.state ? sO() : uO._resumeAfterSuspend = !0
    }

    function sO() {
      var OO;
      uO.state = "running";
      for (const DO of uO._howls) DO._emit("resume");
      null === (OO = uO._autoSuspend) || void 0 === OO || OO.call(uO)
    }

    function AO() {
      var OO;
      (uO.volume(), uO.ctx && uO.autoUnlock) && (null === (OO = uO._unlockAudio) || void 0 === OO || OO.call(uO))
    }
    wO && (uO._autoSuspend = () => pO > 0 ? SO.Howler : wO()), Promise.all([MO.e(262), MO.e(261)]).then((() => MO(13250))).catch((OO => {
      console.error("Button click sound failed to load", OO)
    }))
  },
  38551: (OO, DO, MO) => {
    function TO(OO, DO) {
      let {
        afterJoin: MO,
        joining: TO,
        idle: SO,
        fetchFile: HO,
        WO: IO = () => !1
      } = DO;
      const uO = DO => {
        DO >= OO.length || IO() || MO((() => {
          SO((() => {
            IO() || (TO() ? uO(DO) : HO(OO[DO]).catch((() => {})).finally((() => {
              uO(DO + 1)
            })))
          }))
        }))
      };
      uO(0)
    }
    MO.d(DO, {
      e: () => TO
    })
  },
  38543: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  38572: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      f: () => uO,
      j: () => IO
    });
    const TO = 4;
    let SO = null;

    function HO(OO) {
      return SO = OO, () => {
        SO === OO && (SO = null)
      }
    }

    function IO() {
      return null !== SO
    }

    function uO(OO, DO, MO, HO) {
      const IO = function(OO, DO) {
        return "randomCannon" === OO || "randomFirecracker" === OO ? "explosion" : OO.startsWith("gun") ? /_shot_|^headshot/.test(DO) ? "combat" : null : OO.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(DO) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(DO) ? "container" : null
      }(OO, DO);
      if (null === IO || !SO) return;
      MO * MO + HO * HO >= TO && SO(IO, Math.PI / 2 - Math.atan2(HO, MO))
    }
  },
  38559: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      e: () => LO
    });
    var TO = MO(13),
      SO = MO(13260),
      HO = MO(1212),
      IO = MO(38563),
      uO = MO(7799),
      kO = MO(888),
      aO = MO(38551);
    const QO = {
        afterJoin: OO => {
          (0, HO.c)(TO.e.get("gameState"), OO)
        },
        joining: () => (0, HO.g)(TO.e.get("gameState")),
        idle: kO.d
      },
      LO = function(OO) {
        const DO = new Set,
          MO = new Set,
          TO = DO => DO.flatMap((DO => {
            const MO = (TO = (0, SO.x)(DO).src, HO = OO.canPlay, TO.find((OO => {
              var DO;
              const MO = null === (DO = /\.([^.]+)$/.exec(OO.split("?", 1)[0])) || void 0 === DO ? void 0 : DO[1];
              return void 0 !== MO && HO(MO.toLowerCase())
            })));
            var TO, HO;
            return void 0 === MO ? [] : [MO]
          }));
        return HO => {
          var IO;
          const uO = (0, SO.o)(HO),
            kO = [];
          DO.has(uO) || (DO.add(uO), kO.push(...TO((0, SO.s)(uO).filter((OO => OO !== HO)))));
          const [QO, LO] = null !== (IO = [...SO.e].find((OO => {
            let [, DO] = OO;
            return DO.includes(uO)
          }))) && void 0 !== IO ? IO : [void 0, []];
          if (void 0 !== QO && !MO.has(QO)) {
            MO.add(QO);
            for (const OO of LO) DO.has(OO) || (DO.add(OO), kO.push(...TO((0, SO.s)(OO))))
          }
          kO.length > 0 && (0, aO.e)(kO, OO)
        }
      }({
        ...QO,
        fetchFile: IO.d,
        canPlay: OO => !!uO.Howler.codecs(OO)
      })
  },
  38579: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => aO,
      f: () => QO
    });
    var TO = MO(7799),
      SO = MO(888);
    const HO = {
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
      IO = 2.2,
      uO = new Map,
      kO = new WeakMap;

    function aO(OO, DO, MO) {
      var SO;
      const HO = OO,
        IO = HO._webAudio ? null === (SO = HO._soundById(DO)) || void 0 === SO ? void 0 : SO._node : void 0,
        {
          ctx: uO,
          masterGain: aO
        } = TO.howlerOutput;
      if (!IO || !uO || !aO) return;
      const QO = kO.get(IO);
      if ((null === QO || void 0 === QO ? void 0 : QO.id) === DO && QO.muffle === MO) return;
      if (QO && LO(IO, QO), null === MO) return;
      const zO = gO(uO, aO, MO);
      IO.disconnect(aO), IO.connect(zO);
      const EO = () => {
        const OO = kO.get(IO);
        (null === OO || void 0 === OO ? void 0 : OO.id) === DO && LO(IO, OO)
      };
      kO.set(IO, {
        howl: HO,
        id: DO,
        muffle: MO,
        restore: EO,
        input: zO,
        masterGain: aO
      }), HO.once("stop", EO, DO), HO.loop(DO) || HO.once("end", EO, DO)
    }

    function QO(OO) {
      (0, TO.whenAudioOutput)((() => {
        (0, SO.d)((() => {
          const {
            ctx: DO,
            masterGain: MO
          } = TO.howlerOutput;
          DO && MO && gO(DO, MO, OO)
        }))
      }))
    }

    function LO(OO, DO) {
      let {
        howl: MO,
        id: TO,
        restore: SO,
        input: HO,
        masterGain: IO
      } = DO;
      MO.off("stop", SO, TO), MO.off("end", SO, TO), kO.delete(OO), OO.disconnect(HO), OO.connect(IO)
    }

    function gO(OO, DO, MO) {
      const TO = uO.get(MO);
      if ((null === TO || void 0 === TO ? void 0 : TO.context) === OO) return TO;
      const {
        hz: SO,
        dry: kO,
        wet: aO
      } = HO[MO], QO = OO.createBiquadFilter();
      QO.type = "lowpass", QO.frequency.value = SO;
      const LO = OO.createGain();
      if (LO.gain.value = kO, QO.connect(LO).connect(DO), aO > 0) {
        const MO = OO.createConvolver();
        MO.buffer = function(OO) {
          const DO = Math.round(IO * OO.sampleRate),
            MO = OO.createBuffer(2, DO, OO.sampleRate);
          for (let TO = 0; TO < 2; TO++) {
            const OO = MO.getChannelData(TO);
            for (let MO = 0; MO < DO; MO++) OO[MO] = (2 * Math.random() - 1) * (1 - MO / DO) ** 3
          }
          return MO
        }(OO);
        const TO = OO.createGain();
        TO.gain.value = aO, QO.connect(MO).connect(TO).connect(DO)
      }
      return uO.set(MO, QO), QO
    }
  },
  38538: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => SO,
      j: () => TO
    });

    function TO(OO) {
      return OO.replace(/[_\-\s]*\d+$/, "") || OO
    }

    function SO(OO, DO, MO) {
      return MO <= 0 ? 0 : OO * MO / Math.max(DO, MO)
    }

    function HO(OO, DO) {
      const MO = OO.getDurationMs();
      return MO > 0 ? OO.loudness * Math.max(0, 1 - (DO - OO.startMs) / MO) : 0
    }
    class IO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = OO, this.maxPerGroup = DO, this.voices = []
      }
      admit(OO) {
        if (this.voices = this.voices.filter((OO => OO.isAlive())), null !== OO.group) {
          const DO = this.voices.filter((DO => DO.group === OO.group));
          if (DO.length >= this.maxPerGroup && !this.dropLeastWorth(DO, OO)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, OO)) && (this.voices.push(OO), !0)
      }
      dropLeastWorth(OO, DO) {
        let MO = null,
          TO = 1 / 0;
        for (const SO of OO) {
          if (!SO.canStop()) continue;
          const OO = HO(SO, DO.startMs);
          OO < TO && (MO = SO, TO = OO)
        }
        return !(!MO || DO.loudness < TO) && (this.voices.splice(this.voices.indexOf(MO), 1), MO.stop(), !0)
      }
    }
  },
  38565: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => wO,
      c: () => XO,
      e: () => xO
    });
    var TO = MO(1687),
      SO = MO(7799);
    const HO = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      IO = .08,
      uO = .1,
      kO = 30;
    let aO = null,
      QO = !1,
      LO = null,
      gO = null,
      zO = !1,
      EO = !1;

    function PO(OO) {
      return Math.min(2e4, OO.sampleRate / 2)
    }

    function xO(OO) {
      zO = OO, pO()
    }

    function XO(OO) {
      OO !== EO && (0, TO.k)("audio") && (0, TO.f)("audio", "lava: muffle " + (OO ? "on" : "off")), EO = OO, pO()
    }

    function pO() {
      const OO = EO ? "lava" : zO ? "water" : null;
      if (OO === LO) return;
      const {
        ctx: DO,
        masterGain: MO
      } = SO.howlerOutput;
      if (!DO || !MO) return LO = null, void((0, TO.k)("audio") && (0, TO.f)("audio", `muffle: no audio output yet, not muffled (${null!==OO&&void 0!==OO?OO:"out"})`));
      LO = OO, null !== gO && (clearTimeout(gO), gO = null), aO && aO.context === DO && QO || (aO = DO.createBiquadFilter(), aO.type = "lowpass", aO.Q.value = HO[null !== OO && void 0 !== OO ? OO : "water"].q, QO = !1);
      const {
        frequency: xO,
        Q: XO
      } = aO, pO = DO.currentTime;
      if (xO.cancelScheduledValues(pO), OO) {
        const {
          hz: SO,
          q: uO
        } = HO[OO];
        return QO ? (xO.setValueAtTime(xO.value, pO), XO.cancelScheduledValues(pO), XO.setValueAtTime(XO.value, pO), XO.linearRampToValueAtTime(uO, pO + IO)) : (xO.setValueAtTime(PO(DO), pO), XO.cancelScheduledValues(pO), XO.setValueAtTime(uO, pO), aO.connect(DO.destination), MO.connect(aO), ZO(MO, DO.destination), QO = !0, (0, TO.k)("audio") && (0, TO.f)("audio", `${OO}: low-pass in the graph (context ${DO.state}, ${DO.sampleRate} Hz)`)), void xO.exponentialRampToValueAtTime(SO, pO + IO)
      }
      xO.setValueAtTime(xO.value, pO), xO.exponentialRampToValueAtTime(PO(DO), pO + uO), gO = setTimeout(CO, 1e3 * uO + kO)
    }

    function wO() {
      zO = !1, EO = !1, LO = null, null !== gO && (clearTimeout(gO), gO = null), CO()
    }

    function CO() {
      if (gO = null, !QO || !aO) return;
      QO = !1;
      const {
        masterGain: OO
      } = SO.howlerOutput, DO = aO.context;
      OO && OO.context === DO && (OO.connect(DO.destination), ZO(OO, aO)), aO.disconnect(), (0, TO.k)("audio") && (0, TO.f)("audio", "muffle: low-pass out of the graph")
    }

    function ZO(OO, DO) {
      try {
        OO.disconnect(DO)
      } catch {}
    }(0, SO.whenAudioOutput)((function() {
      (zO || EO) && pO()
    }))
  },
  38587: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      f: () => TO
    });
    class TO {
      constructor(OO) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = OO
      }
      setMultiplierType(OO, DO) {
        var MO;
        this.multipliers[OO] = DO, null === (MO = this._onUpdate) || void 0 === MO || MO.call(this)
      }
      removeMultiplier(OO) {
        var DO;
        delete this.multipliers[OO], null === (DO = this._onUpdate) || void 0 === DO || DO.call(this)
      }
      getMultiplierType(OO) {
        return this.multipliers[OO]
      }
      getTotalMultipliedVal() {
        let OO = 1;
        for (const DO in this.multipliers) OO *= this.multipliers[DO];
        return OO
      }
    }
    class SO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = OO
      }
      setBooleanType(OO, DO) {
        const MO = this._getTotalBooleanVal();
        this.booleans[OO] = !!DO;
        const TO = this.getTotalBooleanVal();
        var SO;
        TO !== MO && (null === (SO = this._onUpdate) || void 0 === SO || SO.call(this, TO, this.booleans));
        return TO
      }
      removeBoolean(OO) {
        const DO = this._getTotalBooleanVal();
        delete this.booleans[OO];
        const MO = this._getTotalBooleanVal();
        var TO;
        null !== MO && MO !== DO && (null === (TO = this._onUpdate) || void 0 === TO || TO.call(this, MO, this.booleans));
        return null !== MO && void 0 !== MO && MO
      }
      getBooleanType(OO) {
        return this.booleans[OO]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var OO;
        null === (OO = this._onUpdate) || void 0 === OO || OO.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class HO extends SO {
      getTotalBooleanVal() {
        const OO = this._getTotalBooleanVal();
        if (null === OO) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return OO
      }
      _getTotalBooleanVal() {
        let OO = !1,
          DO = !1;
        for (const MO in this.booleans) OO = !0, DO ||= this.booleans[MO];
        return OO ? DO : null
      }
    }
  },
  38582: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO,
      h: () => SO
    });
    const TO = 15,
      SO = 3
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);