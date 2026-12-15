export const id = 130;
export const ids = [127, 129, 130];
export const modules = {
  37510: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      countDecodesAs: () => hO,
      decodedAudio: () => VO
    });
    var kO = EO(5601),
      LO = EO(7338);
    const zO = LO.Howler,
      nO = new Map;
    let dO = 0;
    const BO = {
        song: 0,
        sound: 0
      },
      HO = new WeakMap,
      QO = new WeakSet;

    function hO(OO, yO) {
      return HO.set(OO, yO), OO
    }

    function VO() {
      return {
        bytes: dO,
        songsDecoded: BO.song,
        soundsDecoded: BO.sound
      }
    }

    function tO(OO) {
      if (QO.has(OO)) return;
      QO.add(OO);
      const yO = 1 === OO.decodeAudioData.length,
        EO = OO.decodeAudioData.bind(OO);
      OO.decodeAudioData = (OO, kO, LO) => {
        const QO = OO => {
          const yO = zO._howls.filter((OO => "loaded" !== OO._state));
          try {
            null === kO || void 0 === kO || kO(OO)
          } finally {
            const EO = yO.find((OO => "loaded" === OO._state));
            void 0 !== EO && "string" === typeof EO._src && function(OO, yO, EO) {
              var kO;
              dO += EO - (null !== (kO = nO.get(yO)) && void 0 !== kO ? kO : 0), nO.set(yO, EO);
              const LO = HO.get(OO);
              void 0 !== LO && BO[LO]++
            }(EO, EO._src, OO.length * OO.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return OO
        };
        if (!yO) return EO(OO, QO, LO);
        const hO = EO(OO).then(QO);
        return hO.catch((OO => {
          null === LO || void 0 === LO || LO(OO)
        })), hO
      }
    }(0, kO.f)(VO);
    const gO = LO.Howl.prototype,
      wO = gO.init;
    gO.init = function(OO) {
      return LO.Howler.volume(), zO.ctx && tO(zO.ctx), wO.call(this, OO)
    };
    const bO = gO.unload;
    gO.unload = function() {
      const OO = this._src,
        yO = bO.call(this);
      if ("string" !== typeof OO) return yO;
      const EO = nO.get(OO);
      return void 0 !== EO && function(OO) {
        return !zO._howls.some((yO => yO._src === OO || "string" === typeof yO._src && OO.indexOf(yO._src) >= 0))
      }(OO) && (nO.delete(OO), dO -= EO), yO
    }
  },
  37541: (OO, yO, EO) => {
    async function kO(OO) {
      const yO = await fetch(OO, {
        priority: "low"
      });
      if (!yO.ok) throw new Error(`Fetching ${OO} failed: HTTP ${yO.status}`);
      const EO = yO.body.getReader();
      for (; !(await EO.read()).done;);
    }
    EO.d(yO, {
      b: () => kO
    })
  },
  7338: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      Howl: () => LO.Howl,
      Howler: () => LO.Howler,
      howlerOutput: () => BO,
      howlerResumed: () => fO,
      musicOutput: () => KO,
      readyAudioContext: () => ZO,
      resumeHowler: () => FO,
      whenAudioOutput: () => bO
    });
    var kO, LO = EO(7344),
      zO = EO(5947),
      nO = EO(6713);
    const dO = LO.Howler,
      BO = dO;

    function HO() {
      var OO, yO;
      if (dO.ctx || !dO.usingWebAudio || "undefined" === typeof AudioContext || !(0, nO.n)()) return;
      const EO = navigator.audioSession;
      let kO;
      "auto" === (null === EO || void 0 === EO ? void 0 : EO.type) && (EO.type = "ambient");
      try {
        kO = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const LO = kO.createGain();
      LO.gain.setValueAtTime(dO._muted ? 0 : null !== (OO = dO._volume) && void 0 !== OO ? OO : 1, kO.currentTime), LO.connect(kO.destination), dO.ctx = kO, dO.masterGain = LO, null === (yO = dO._setup) || void 0 === yO || yO.call(dO)
    }
    dO._mobileUnloaded = !0;
    const QO = dO.volume.bind(LO.Howler);
    dO.volume = function() {
      return HO(), QO(...arguments)
    };
    const hO = dO.mute.bind(LO.Howler);
    dO.mute = OO => (HO(), hO(OO));
    const VO = LO.Howl.prototype,
      tO = VO.init;
    VO.init = function(OO) {
      return HO(), tO.call(this, OO)
    };
    let gO = [];
    const wO = dO._setup;

    function bO(OO) {
      dO.ctx && dO.masterGain ? OO() : gO.push(OO)
    }

    function DO() {
      for (; dO._html5AudioPool.length < dO.html5PoolSize;) {
        const OO = new Audio;
        OO._unlocked = !0, dO._releaseHtml5Audio(OO)
      }
      for (const yO of dO._howls)
        if (!yO._webAudio)
          for (const EO of yO._getSoundIds()) {
            var OO;
            const kO = null === (OO = yO._soundById(EO)) || void 0 === OO ? void 0 : OO._node;
            kO && !kO._unlocked && (kO._unlocked = !0, kO.load())
          }
    }
    dO._setup = function() {
      if (null === wO || void 0 === wO || wO.call(this), dO.ctx && dO.masterGain && gO.length > 0) {
        const yO = gO;
        gO = [];
        for (const EO of yO) try {
          EO()
        } catch (OO) {
          console.error("Audio output waiter failed", OO)
        }
      }
    }, (0, nO.n)() && (dO._unlockAudio = () => {
      const OO = dO.ctx;
      if (dO._audioUnlocked || !OO) return;
      dO.autoUnlock = !1;
      const yO = OO.createBuffer(1, 1, 22050);
      dO._scratchBuffer = yO;
      const EO = new AbortController;
      let kO = "afterPaint";
      const LO = () => {
          var kO;
          if (dO._audioUnlocked) return;
          null === (kO = dO._autoResume) || void 0 === kO || kO.call(dO);
          const LO = OO.createBufferSource();
          LO.buffer = yO, LO.connect(OO.destination), LO.start(0), OO.resume().catch((() => {})), LO.onended = () => {
            LO.disconnect(0), dO._audioUnlocked = !0, EO.abort();
            for (const OO of dO._howls) OO._emit("unlock")
          }
        },
        BO = () => {
          DO(), LO()
        },
        HO = yO => {
          if (DO(), "inTap" === kO) {
            if ("running" === OO.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), LO()
          } else "afterPaint" === kO && (kO = "queued", (0, zO.b)(yO.timeStamp, (() => {
            kO = "inTap", LO()
          })))
        };
      for (const zO of ["touchstart", "touchend"]) document.addEventListener(zO, BO, {
        capture: !0,
        signal: EO.signal
      });
      for (const zO of nO.e) document.addEventListener(zO, HO, {
        capture: !0,
        signal: EO.signal
      })
    });
    let UO = 0;
    const RO = null === (kO = dO._autoSuspend) || void 0 === kO ? void 0 : kO.bind(LO.Howler);

    function KO() {
      ZO();
      const {
        ctx: OO,
        masterGain: yO
      } = dO;
      return OO && yO ? {
        ctx: OO,
        destination: yO,
        holdAwake: OO => {
          var yO, EO;
          (UO += OO ? 1 : -1, OO) ? null === (yO = dO._autoResume) || void 0 === yO || yO.call(dO): null === (EO = dO._autoSuspend) || void 0 === EO || EO.call(dO)
        },
        sleep: () => {
          var yO;
          if (UO > 0 || "suspending" === dO.state || "running" !== OO.state) return;
          cO(), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO);
          const EO = dO._suspendTimer;
          if (null === EO || void 0 === EO) return;
          clearTimeout(EO), dO._suspendTimer = null, dO.state = "suspending";
          const kO = () => {
            var OO, yO;
            (dO.state = "suspended", dO._resumeAfterSuspend) && (delete dO._resumeAfterSuspend, null === (OO = dO._autoResume) || void 0 === OO || OO.call(dO), null === (yO = dO._autoSuspend) || void 0 === yO || yO.call(dO))
          };
          OO.suspend().then(kO, kO)
        },
        wake: FO
      } : null
    }

    function cO() {
      dO._suspendTimer && (clearTimeout(dO._suspendTimer), dO._suspendTimer = null)
    }

    function FO() {
      const OO = dO.ctx;
      if (OO && "running" !== OO.state) {
        if ("suspending" === dO.state) return dO._resumeAfterSuspend = !0, void OO.resume().catch((() => {}));
        cO(), OO.resume().then(GO, (() => {}))
      }
    }

    function fO() {
      "suspending" !== dO.state ? GO() : dO._resumeAfterSuspend = !0
    }

    function GO() {
      var OO;
      dO.state = "running";
      for (const yO of dO._howls) yO._emit("resume");
      null === (OO = dO._autoSuspend) || void 0 === OO || OO.call(dO)
    }

    function ZO() {
      var OO;
      (dO.volume(), dO.ctx && dO.autoUnlock) && (null === (OO = dO._unlockAudio) || void 0 === OO || OO.call(dO))
    }
    RO && (dO._autoSuspend = () => UO > 0 ? LO.Howler : RO()), Promise.all([EO.e(241), EO.e(240)]).then((() => EO(12267))).catch((OO => {
      console.error("Button click sound failed to load", OO)
    }))
  },
  37528: (OO, yO, EO) => {
    function kO(OO, yO) {
      let {
        afterJoin: EO,
        joining: kO,
        idle: LO,
        fetchFile: zO,
        xy: nO = () => !1
      } = yO;
      const dO = yO => {
        yO >= OO.length || nO() || EO((() => {
          LO((() => {
            nO() || (kO() ? dO(yO) : zO(OO[yO]).catch((() => {})).finally((() => {
              dO(yO + 1)
            })))
          }))
        }))
      };
      dO(0)
    }
    EO.d(yO, {
      d: () => kO
    })
  },
  37520: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO
    });
    const kO = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  37552: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      e: () => dO,
      g: () => nO
    });
    const kO = 4;
    let LO = null;

    function zO(OO) {
      return LO = OO, () => {
        LO === OO && (LO = null)
      }
    }

    function nO() {
      return null !== LO
    }

    function dO(OO, yO, EO, zO) {
      const nO = function(OO, yO) {
        return "randomCannon" === OO || "randomFirecracker" === OO ? "explosion" : OO.startsWith("gun") ? /_shot_|^headshot/.test(yO) ? "combat" : null : OO.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(yO) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(yO) ? "container" : null
      }(OO, yO);
      if (null === nO || !LO) return;
      EO * EO + zO * zO >= kO && LO(nO, Math.PI / 2 - Math.atan2(zO, EO))
    }
  },
  37535: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      g: () => hO
    });
    var kO = EO(21),
      LO = EO(12277),
      zO = EO(1161),
      nO = EO(37541),
      dO = EO(7338),
      BO = EO(834),
      HO = EO(37528);
    const QO = {
        afterJoin: OO => {
          (0, zO.e)(kO.e.get("gameState"), OO)
        },
        joining: () => (0, zO.i)(kO.e.get("gameState")),
        idle: BO.b
      },
      hO = function(OO) {
        const yO = new Set,
          EO = new Set,
          kO = yO => yO.flatMap((yO => {
            const EO = (kO = (0, LO.x)(yO).src, zO = OO.canPlay, kO.find((OO => {
              var yO;
              const EO = null === (yO = /\.([^.]+)$/.exec(OO.split("?", 1)[0])) || void 0 === yO ? void 0 : yO[1];
              return void 0 !== EO && zO(EO.toLowerCase())
            })));
            var kO, zO;
            return void 0 === EO ? [] : [EO]
          }));
        return zO => {
          var nO;
          const dO = (0, LO.n)(zO),
            BO = [];
          yO.has(dO) || (yO.add(dO), BO.push(...kO((0, LO.p)(dO).filter((OO => OO !== zO)))));
          const [QO, hO] = null !== (nO = [...LO.d].find((OO => {
            let [, yO] = OO;
            return yO.includes(dO)
          }))) && void 0 !== nO ? nO : [void 0, []];
          if (void 0 !== QO && !EO.has(QO)) {
            EO.add(QO);
            for (const OO of hO) yO.has(OO) || (yO.add(OO), BO.push(...kO((0, LO.p)(OO))))
          }
          BO.length > 0 && (0, HO.d)(BO, OO)
        }
      }({
        ...QO,
        fetchFile: nO.b,
        canPlay: OO => !!dO.Howler.codecs(OO)
      })
  },
  37559: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO,
      e: () => QO
    });
    var kO = EO(7338),
      LO = EO(834);
    const zO = {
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
      nO = 2.2,
      dO = new Map,
      BO = new WeakMap;

    function HO(OO, yO, EO) {
      var LO;
      const zO = OO,
        nO = zO._webAudio ? null === (LO = zO._soundById(yO)) || void 0 === LO ? void 0 : LO._node : void 0,
        {
          ctx: dO,
          masterGain: HO
        } = kO.howlerOutput;
      if (!nO || !dO || !HO) return;
      const QO = BO.get(nO);
      if ((null === QO || void 0 === QO ? void 0 : QO.id) === yO && QO.muffle === EO) return;
      if (QO && hO(nO, QO), null === EO) return;
      const tO = VO(dO, HO, EO);
      nO.disconnect(HO), nO.connect(tO);
      const gO = () => {
        const OO = BO.get(nO);
        (null === OO || void 0 === OO ? void 0 : OO.id) === yO && hO(nO, OO)
      };
      BO.set(nO, {
        howl: zO,
        id: yO,
        muffle: EO,
        restore: gO,
        input: tO,
        masterGain: HO
      }), zO.once("stop", gO, yO), zO.loop(yO) || zO.once("end", gO, yO)
    }

    function QO(OO) {
      (0, kO.whenAudioOutput)((() => {
        (0, LO.b)((() => {
          const {
            ctx: yO,
            masterGain: EO
          } = kO.howlerOutput;
          yO && EO && VO(yO, EO, OO)
        }))
      }))
    }

    function hO(OO, yO) {
      let {
        howl: EO,
        id: kO,
        restore: LO,
        input: zO,
        masterGain: nO
      } = yO;
      EO.off("stop", LO, kO), EO.off("end", LO, kO), BO.delete(OO), OO.disconnect(zO), OO.connect(nO)
    }

    function VO(OO, yO, EO) {
      const kO = dO.get(EO);
      if ((null === kO || void 0 === kO ? void 0 : kO.context) === OO) return kO;
      const {
        hz: LO,
        dry: BO,
        wet: HO
      } = zO[EO], QO = OO.createBiquadFilter();
      QO.type = "lowpass", QO.frequency.value = LO;
      const hO = OO.createGain();
      if (hO.gain.value = BO, QO.connect(hO).connect(yO), HO > 0) {
        const EO = OO.createConvolver();
        EO.buffer = function(OO) {
          const yO = Math.round(nO * OO.sampleRate),
            EO = OO.createBuffer(2, yO, OO.sampleRate);
          for (let kO = 0; kO < 2; kO++) {
            const OO = EO.getChannelData(kO);
            for (let EO = 0; EO < yO; EO++) OO[EO] = (2 * Math.random() - 1) * (1 - EO / yO) ** 3
          }
          return EO
        }(OO);
        const kO = OO.createGain();
        kO.gain.value = HO, QO.connect(EO).connect(kO).connect(yO)
      }
      return dO.set(EO, QO), QO
    }
  },
  37517: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      f: () => LO,
      i: () => kO
    });

    function kO(OO) {
      return OO.replace(/[_\-\s]*\d+$/, "") || OO
    }

    function LO(OO, yO, EO) {
      return EO <= 0 ? 0 : OO * EO / Math.max(yO, EO)
    }

    function zO(OO, yO) {
      const EO = OO.getDurationMs();
      return EO > 0 ? OO.loudness * Math.max(0, 1 - (yO - OO.startMs) / EO) : 0
    }
    class nO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = OO, this.maxPerGroup = yO, this.voices = []
      }
      admit(OO) {
        if (this.voices = this.voices.filter((OO => OO.isAlive())), null !== OO.group) {
          const yO = this.voices.filter((yO => yO.group === OO.group));
          if (yO.length >= this.maxPerGroup && !this.dropLeastWorth(yO, OO)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, OO)) && (this.voices.push(OO), !0)
      }
      dropLeastWorth(OO, yO) {
        let EO = null,
          kO = 1 / 0;
        for (const LO of OO) {
          if (!LO.canStop()) continue;
          const OO = zO(LO, yO.startMs);
          OO < kO && (EO = LO, kO = OO)
        }
        return !(!EO || yO.loudness < kO) && (this.voices.splice(this.voices.indexOf(EO), 1), EO.stop(), !0)
      }
    }
  },
  37546: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => RO,
      d: () => DO,
      f: () => bO
    });
    var kO = EO(1527),
      LO = EO(7338);
    const zO = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      nO = .08,
      dO = .1,
      BO = 30;
    let HO = null,
      QO = !1,
      hO = null,
      VO = null,
      tO = !1,
      gO = !1;

    function wO(OO) {
      return Math.min(2e4, OO.sampleRate / 2)
    }

    function bO(OO) {
      tO = OO, UO()
    }

    function DO(OO) {
      OO !== gO && (0, kO.n)("audio") && (0, kO.j)("audio", "lava: muffle " + (OO ? "on" : "off")), gO = OO, UO()
    }

    function UO() {
      const OO = gO ? "lava" : tO ? "water" : null;
      if (OO === hO) return;
      const {
        ctx: yO,
        masterGain: EO
      } = LO.howlerOutput;
      if (!yO || !EO) return hO = null, void((0, kO.n)("audio") && (0, kO.j)("audio", `muffle: no audio output yet, not muffled (${null!==OO&&void 0!==OO?OO:"out"})`));
      hO = OO, null !== VO && (clearTimeout(VO), VO = null), HO && HO.context === yO && QO || (HO = yO.createBiquadFilter(), HO.type = "lowpass", HO.Q.value = zO[null !== OO && void 0 !== OO ? OO : "water"].q, QO = !1);
      const {
        frequency: bO,
        Q: DO
      } = HO, UO = yO.currentTime;
      if (bO.cancelScheduledValues(UO), OO) {
        const {
          hz: LO,
          q: dO
        } = zO[OO];
        return QO ? (bO.setValueAtTime(bO.value, UO), DO.cancelScheduledValues(UO), DO.setValueAtTime(DO.value, UO), DO.linearRampToValueAtTime(dO, UO + nO)) : (bO.setValueAtTime(wO(yO), UO), DO.cancelScheduledValues(UO), DO.setValueAtTime(dO, UO), HO.connect(yO.destination), EO.connect(HO), cO(EO, yO.destination), QO = !0, (0, kO.n)("audio") && (0, kO.j)("audio", `${OO}: low-pass in the graph (context ${yO.state}, ${yO.sampleRate} Hz)`)), void bO.exponentialRampToValueAtTime(LO, UO + nO)
      }
      bO.setValueAtTime(bO.value, UO), bO.exponentialRampToValueAtTime(wO(yO), UO + dO), VO = setTimeout(KO, 1e3 * dO + BO)
    }

    function RO() {
      tO = !1, gO = !1, hO = null, null !== VO && (clearTimeout(VO), VO = null), KO()
    }

    function KO() {
      if (VO = null, !QO || !HO) return;
      QO = !1;
      const {
        masterGain: OO
      } = LO.howlerOutput, yO = HO.context;
      OO && OO.context === yO && (OO.connect(yO.destination), cO(OO, HO)), HO.disconnect(), (0, kO.n)("audio") && (0, kO.j)("audio", "muffle: low-pass out of the graph")
    }

    function cO(OO, yO) {
      try {
        OO.disconnect(yO)
      } catch {}
    }(0, LO.whenAudioOutput)((function() {
      (tO || gO) && UO()
    }))
  },
  37571: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => zO,
      i: () => kO
    });
    class kO {
      constructor(OO) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = OO
      }
      setMultiplierType(OO, yO) {
        var EO;
        this.multipliers[OO] = yO, null === (EO = this._onUpdate) || void 0 === EO || EO.call(this)
      }
      removeMultiplier(OO) {
        var yO;
        delete this.multipliers[OO], null === (yO = this._onUpdate) || void 0 === yO || yO.call(this)
      }
      getMultiplierType(OO) {
        return this.multipliers[OO]
      }
      getTotalMultipliedVal() {
        let OO = 1;
        for (const yO in this.multipliers) OO *= this.multipliers[yO];
        return OO
      }
    }
    class LO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = OO
      }
      setBooleanType(OO, yO) {
        const EO = this._getTotalBooleanVal();
        this.booleans[OO] = !!yO;
        const kO = this.getTotalBooleanVal();
        var LO;
        kO !== EO && (null === (LO = this._onUpdate) || void 0 === LO || LO.call(this, kO, this.booleans));
        return kO
      }
      removeBoolean(OO) {
        const yO = this._getTotalBooleanVal();
        delete this.booleans[OO];
        const EO = this._getTotalBooleanVal();
        var kO;
        null !== EO && EO !== yO && (null === (kO = this._onUpdate) || void 0 === kO || kO.call(this, EO, this.booleans));
        return null !== EO && void 0 !== EO && EO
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
    class zO extends LO {
      getTotalBooleanVal() {
        const OO = this._getTotalBooleanVal();
        if (null === OO) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return OO
      }
      _getTotalBooleanVal() {
        let OO = !1,
          yO = !1;
        for (const EO in this.booleans) OO = !0, yO ||= this.booleans[EO];
        return OO ? yO : null
      }
    }
  },
  37566: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => kO,
      e: () => LO
    });
    const kO = 15,
      LO = 3
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);