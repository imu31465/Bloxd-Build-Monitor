export const id = 130;
export const ids = [127, 129, 130];
export const modules = {
  37822: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      countDecodesAs: () => ZY,
      decodedAudio: () => fY
    });
    var lY = bY(5710),
      HY = bY(7544);
    const vY = HY.Howler,
      qY = new Map;
    let BY = 0;
    const VY = {
        song: 0,
        sound: 0
      },
      yY = new WeakMap,
      pY = new WeakSet;

    function ZY(YY, QY) {
      return yY.set(YY, QY), YY
    }

    function fY() {
      return {
        bytes: BY,
        songsDecoded: VY.song,
        soundsDecoded: VY.sound
      }
    }

    function CY(YY) {
      if (pY.has(YY)) return;
      pY.add(YY);
      const QY = 1 === YY.decodeAudioData.length,
        bY = YY.decodeAudioData.bind(YY);
      YY.decodeAudioData = (YY, lY, HY) => {
        const pY = YY => {
          const QY = vY._howls.filter((YY => "loaded" !== YY._state));
          try {
            null === lY || void 0 === lY || lY(YY)
          } finally {
            const bY = QY.find((YY => "loaded" === YY._state));
            void 0 !== bY && "string" === typeof bY._src && function(YY, QY, bY) {
              var lY;
              BY += bY - (null !== (lY = qY.get(QY)) && void 0 !== lY ? lY : 0), qY.set(QY, bY);
              const HY = yY.get(YY);
              void 0 !== HY && VY[HY]++
            }(bY, bY._src, YY.length * YY.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return YY
        };
        if (!QY) return bY(YY, pY, HY);
        const ZY = bY(YY).then(pY);
        return ZY.catch((YY => {
          null === HY || void 0 === HY || HY(YY)
        })), ZY
      }
    }(0, lY.d)(fY);
    const oY = HY.Howl.prototype,
      FY = oY.init;
    oY.init = function(YY) {
      return HY.Howler.volume(), vY.ctx && CY(vY.ctx), FY.call(this, YY)
    };
    const xY = oY.unload;
    oY.unload = function() {
      const YY = this._src,
        QY = xY.call(this);
      if ("string" !== typeof YY) return QY;
      const bY = qY.get(YY);
      return void 0 !== bY && function(YY) {
        return !vY._howls.some((QY => QY._src === YY || "string" === typeof QY._src && YY.indexOf(QY._src) >= 0))
      }(YY) && (qY.delete(YY), BY -= bY), QY
    }
  },
  37864: (YY, QY, bY) => {
    async function lY(YY) {
      const QY = await fetch(YY, {
        priority: "low"
      });
      if (!QY.ok) throw new Error(`Fetching ${YY} failed: HTTP ${QY.status}`);
      const bY = QY.body.getReader();
      for (; !(await bY.read()).done;);
    }
    bY.d(QY, {
      b: () => lY
    })
  },
  7544: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      Howl: () => HY.Howl,
      Howler: () => HY.Howler,
      howlerOutput: () => VY,
      howlerResumed: () => mY,
      musicOutput: () => GY,
      readyAudioContext: () => rY,
      resumeHowler: () => LY,
      whenAudioOutput: () => xY
    });
    var lY, HY = bY(7550),
      vY = bY(6080),
      qY = bY(6910);
    const BY = HY.Howler,
      VY = BY;

    function yY() {
      var YY, QY;
      if (BY.ctx || !BY.usingWebAudio || "undefined" === typeof AudioContext || !(0, qY.i)()) return;
      const bY = navigator.audioSession;
      let lY;
      "auto" === (null === bY || void 0 === bY ? void 0 : bY.type) && (bY.type = "ambient");
      try {
        lY = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const HY = lY.createGain();
      HY.gain.setValueAtTime(BY._muted ? 0 : null !== (YY = BY._volume) && void 0 !== YY ? YY : 1, lY.currentTime), HY.connect(lY.destination), BY.ctx = lY, BY.masterGain = HY, null === (QY = BY._setup) || void 0 === QY || QY.call(BY)
    }
    BY._mobileUnloaded = !0;
    const pY = BY.volume.bind(HY.Howler);
    BY.volume = function() {
      return yY(), pY(...arguments)
    };
    const ZY = BY.mute.bind(HY.Howler);
    BY.mute = YY => (yY(), ZY(YY));
    const fY = HY.Howl.prototype,
      CY = fY.init;
    fY.init = function(YY) {
      return yY(), CY.call(this, YY)
    };
    let oY = [];
    const FY = BY._setup;

    function xY(YY) {
      BY.ctx && BY.masterGain ? YY() : oY.push(YY)
    }

    function KY() {
      for (; BY._html5AudioPool.length < BY.html5PoolSize;) {
        const YY = new Audio;
        YY._unlocked = !0, BY._releaseHtml5Audio(YY)
      }
      for (const QY of BY._howls)
        if (!QY._webAudio)
          for (const bY of QY._getSoundIds()) {
            var YY;
            const lY = null === (YY = QY._soundById(bY)) || void 0 === YY ? void 0 : YY._node;
            lY && !lY._unlocked && (lY._unlocked = !0, lY.load())
          }
    }
    BY._setup = function() {
      if (null === FY || void 0 === FY || FY.call(this), BY.ctx && BY.masterGain && oY.length > 0) {
        const QY = oY;
        oY = [];
        for (const bY of QY) try {
          bY()
        } catch (YY) {
          console.error("Audio output waiter failed", YY)
        }
      }
    }, (0, qY.i)() && (BY._unlockAudio = () => {
      const YY = BY.ctx;
      if (BY._audioUnlocked || !YY) return;
      BY.autoUnlock = !1;
      const QY = YY.createBuffer(1, 1, 22050);
      BY._scratchBuffer = QY;
      const bY = new AbortController;
      let lY = "afterPaint";
      const HY = () => {
          var lY;
          if (BY._audioUnlocked) return;
          null === (lY = BY._autoResume) || void 0 === lY || lY.call(BY);
          const HY = YY.createBufferSource();
          HY.buffer = QY, HY.connect(YY.destination), HY.start(0), YY.resume().catch((() => {})), HY.onended = () => {
            HY.disconnect(0), BY._audioUnlocked = !0, bY.abort();
            for (const YY of BY._howls) YY._emit("unlock")
          }
        },
        VY = () => {
          KY(), HY()
        },
        yY = QY => {
          if (KY(), "inTap" === lY) {
            if ("running" === YY.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), HY()
          } else "afterPaint" === lY && (lY = "queued", (0, vY.e)(QY.timeStamp, (() => {
            lY = "inTap", HY()
          })))
        };
      for (const vY of ["touchstart", "touchend"]) document.addEventListener(vY, VY, {
        capture: !0,
        signal: bY.signal
      });
      for (const vY of qY.b) document.addEventListener(vY, yY, {
        capture: !0,
        signal: bY.signal
      })
    });
    let eY = 0;
    const DY = null === (lY = BY._autoSuspend) || void 0 === lY ? void 0 : lY.bind(HY.Howler);

    function GY() {
      rY();
      const {
        ctx: YY,
        masterGain: QY
      } = BY;
      return YY && QY ? {
        ctx: YY,
        destination: QY,
        holdAwake: YY => {
          var QY, bY;
          (eY += YY ? 1 : -1, YY) ? null === (QY = BY._autoResume) || void 0 === QY || QY.call(BY): null === (bY = BY._autoSuspend) || void 0 === bY || bY.call(BY)
        },
        sleep: () => {
          var QY;
          if (eY > 0 || "suspending" === BY.state || "running" !== YY.state) return;
          AY(), null === (QY = BY._autoSuspend) || void 0 === QY || QY.call(BY);
          const bY = BY._suspendTimer;
          if (null === bY || void 0 === bY) return;
          clearTimeout(bY), BY._suspendTimer = null, BY.state = "suspending";
          const lY = () => {
            var YY, QY;
            (BY.state = "suspended", BY._resumeAfterSuspend) && (delete BY._resumeAfterSuspend, null === (YY = BY._autoResume) || void 0 === YY || YY.call(BY), null === (QY = BY._autoSuspend) || void 0 === QY || QY.call(BY))
          };
          YY.suspend().then(lY, lY)
        },
        wake: LY
      } : null
    }

    function AY() {
      BY._suspendTimer && (clearTimeout(BY._suspendTimer), BY._suspendTimer = null)
    }

    function LY() {
      const YY = BY.ctx;
      if (YY && "running" !== YY.state) {
        if ("suspending" === BY.state) return BY._resumeAfterSuspend = !0, void YY.resume().catch((() => {}));
        AY(), YY.resume().then(PY, (() => {}))
      }
    }

    function mY() {
      "suspending" !== BY.state ? PY() : BY._resumeAfterSuspend = !0
    }

    function PY() {
      var YY;
      BY.state = "running";
      for (const QY of BY._howls) QY._emit("resume");
      null === (YY = BY._autoSuspend) || void 0 === YY || YY.call(BY)
    }

    function rY() {
      var YY;
      (BY.volume(), BY.ctx && BY.autoUnlock) && (null === (YY = BY._unlockAudio) || void 0 === YY || YY.call(BY))
    }
    DY && (BY._autoSuspend = () => eY > 0 ? HY.Howler : DY()), Promise.all([bY.e(241), bY.e(240)]).then((() => bY(12503))).catch((YY => {
      console.error("Button click sound failed to load", YY)
    }))
  },
  37846: (YY, QY, bY) => {
    function lY(YY, QY) {
      let {
        afterJoin: bY,
        joining: lY,
        idle: HY,
        fetchFile: vY,
        iQ: qY = () => !1
      } = QY;
      const BY = QY => {
        QY >= YY.length || qY() || bY((() => {
          HY((() => {
            qY() || (lY() ? BY(QY) : vY(YY[QY]).catch((() => {})).finally((() => {
              BY(QY + 1)
            })))
          }))
        }))
      };
      BY(0)
    }
    bY.d(QY, {
      e: () => lY
    })
  },
  37839: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => lY
    });
    const lY = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
  },
  37873: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      g: () => BY,
      j: () => qY
    });
    const lY = 4;
    let HY = null;

    function vY(YY) {
      return HY = YY, () => {
        HY === YY && (HY = null)
      }
    }

    function qY() {
      return null !== HY
    }

    function BY(YY, QY, bY, vY) {
      const qY = function(YY, QY) {
        return "randomCannon" === YY || "randomFirecracker" === YY ? "explosion" : YY.startsWith("gun") ? /_shot_|^headshot/.test(QY) ? "combat" : null : YY.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(QY) ? "combat" : /^(chestOpen|chestClose|doorOpen|doorClose|trapdoorOpen)/.test(QY) ? "container" : null
      }(YY, QY);
      if (null === qY || !HY) return;
      bY * bY + vY * vY >= lY && HY(qY, Math.PI / 2 - Math.atan2(vY, bY))
    }
  },
  37855: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      e: () => ZY
    });
    var lY = bY(16),
      HY = bY(12515),
      vY = bY(1294),
      qY = bY(37864),
      BY = bY(7544),
      VY = bY(945),
      yY = bY(37846);
    const pY = {
        afterJoin: YY => {
          (0, vY.c)(lY.d.get("gameState"), YY)
        },
        joining: () => (0, vY.e)(lY.d.get("gameState")),
        idle: VY.d
      },
      ZY = function(YY) {
        const QY = new Set,
          bY = new Set,
          lY = QY => QY.flatMap((QY => {
            const bY = (lY = (0, HY.s)(QY).src, vY = YY.canPlay, lY.find((YY => {
              var QY;
              const bY = null === (QY = /\.([^.]+)$/.exec(YY.split("?", 1)[0])) || void 0 === QY ? void 0 : QY[1];
              return void 0 !== bY && vY(bY.toLowerCase())
            })));
            var lY, vY;
            return void 0 === bY ? [] : [bY]
          }));
        return vY => {
          var qY;
          const BY = (0, HY.k)(vY),
            VY = [];
          QY.has(BY) || (QY.add(BY), VY.push(...lY((0, HY.n)(BY).filter((YY => YY !== vY)))));
          const [pY, ZY] = null !== (qY = [...HY.b].find((YY => {
            let [, QY] = YY;
            return QY.includes(BY)
          }))) && void 0 !== qY ? qY : [void 0, []];
          if (void 0 !== pY && !bY.has(pY)) {
            bY.add(pY);
            for (const YY of ZY) QY.has(YY) || (QY.add(YY), VY.push(...lY((0, HY.n)(YY))))
          }
          VY.length > 0 && (0, yY.e)(VY, YY)
        }
      }({
        ...pY,
        fetchFile: qY.b,
        canPlay: YY => !!BY.Howler.codecs(YY)
      })
  },
  37882: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      e: () => pY
    });
    var lY = bY(7544),
      HY = bY(945);
    const vY = {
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
      qY = 2.2,
      BY = new Map,
      VY = new WeakMap;

    function yY(YY, QY, bY) {
      var HY;
      const vY = YY,
        qY = vY._webAudio ? null === (HY = vY._soundById(QY)) || void 0 === HY ? void 0 : HY._node : void 0,
        {
          ctx: BY,
          masterGain: yY
        } = lY.howlerOutput;
      if (!qY || !BY || !yY) return;
      const pY = VY.get(qY);
      if ((null === pY || void 0 === pY ? void 0 : pY.id) === QY && pY.muffle === bY) return;
      if (pY && ZY(qY, pY), null === bY) return;
      const CY = fY(BY, yY, bY);
      qY.disconnect(yY), qY.connect(CY);
      const oY = () => {
        const YY = VY.get(qY);
        (null === YY || void 0 === YY ? void 0 : YY.id) === QY && ZY(qY, YY)
      };
      VY.set(qY, {
        howl: vY,
        id: QY,
        muffle: bY,
        restore: oY,
        input: CY,
        masterGain: yY
      }), vY.once("stop", oY, QY), vY.loop(QY) || vY.once("end", oY, QY)
    }

    function pY(YY) {
      (0, lY.whenAudioOutput)((() => {
        (0, HY.d)((() => {
          const {
            ctx: QY,
            masterGain: bY
          } = lY.howlerOutput;
          QY && bY && fY(QY, bY, YY)
        }))
      }))
    }

    function ZY(YY, QY) {
      let {
        howl: bY,
        id: lY,
        restore: HY,
        input: vY,
        masterGain: qY
      } = QY;
      bY.off("stop", HY, lY), bY.off("end", HY, lY), VY.delete(YY), YY.disconnect(vY), YY.connect(qY)
    }

    function fY(YY, QY, bY) {
      const lY = BY.get(bY);
      if ((null === lY || void 0 === lY ? void 0 : lY.context) === YY) return lY;
      const {
        hz: HY,
        dry: VY,
        wet: yY
      } = vY[bY], pY = YY.createBiquadFilter();
      pY.type = "lowpass", pY.frequency.value = HY;
      const ZY = YY.createGain();
      if (ZY.gain.value = VY, pY.connect(ZY).connect(QY), yY > 0) {
        const bY = YY.createConvolver();
        bY.buffer = function(YY) {
          const QY = Math.round(qY * YY.sampleRate),
            bY = YY.createBuffer(2, QY, YY.sampleRate);
          for (let lY = 0; lY < 2; lY++) {
            const YY = bY.getChannelData(lY);
            for (let bY = 0; bY < QY; bY++) YY[bY] = (2 * Math.random() - 1) * (1 - bY / QY) ** 3
          }
          return bY
        }(YY);
        const lY = YY.createGain();
        lY.gain.value = yY, pY.connect(bY).connect(lY).connect(QY)
      }
      return BY.set(bY, pY), pY
    }
  },
  37837: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      g: () => HY,
      j: () => lY
    });

    function lY(YY) {
      return YY.replace(/[_\-\s]*\d+$/, "") || YY
    }

    function HY(YY, QY, bY) {
      return bY <= 0 ? 0 : YY * bY / Math.max(QY, bY)
    }

    function vY(YY, QY) {
      const bY = YY.getDurationMs();
      return bY > 0 ? YY.loudness * Math.max(0, 1 - (QY - YY.startMs) / bY) : 0
    }
    class qY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 6;
        this.maxVoices = YY, this.maxPerGroup = QY, this.voices = []
      }
      admit(YY) {
        if (this.voices = this.voices.filter((YY => YY.isAlive())), null !== YY.group) {
          const QY = this.voices.filter((QY => QY.group === YY.group));
          if (QY.length >= this.maxPerGroup && !this.dropLeastWorth(QY, YY)) return !1
        }
        return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, YY)) && (this.voices.push(YY), !0)
      }
      dropLeastWorth(YY, QY) {
        let bY = null,
          lY = 1 / 0;
        for (const HY of YY) {
          if (!HY.canStop()) continue;
          const YY = vY(HY, QY.startMs);
          YY < lY && (bY = HY, lY = YY)
        }
        return !(!bY || QY.loudness < lY) && (this.voices.splice(this.voices.indexOf(bY), 1), bY.stop(), !0)
      }
    }
  },
  37868: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => DY,
      f: () => KY,
      g: () => xY
    });
    var lY = bY(1688),
      HY = bY(7544);
    const vY = {
        water: {
          hz: 1600,
          q: 1
        },
        lava: {
          hz: 650,
          q: .7
        }
      },
      qY = .08,
      BY = .1,
      VY = 30;
    let yY = null,
      pY = !1,
      ZY = null,
      fY = null,
      CY = !1,
      oY = !1;

    function FY(YY) {
      return Math.min(2e4, YY.sampleRate / 2)
    }

    function xY(YY) {
      CY = YY, eY()
    }

    function KY(YY) {
      YY !== oY && (0, lY.p)("audio") && (0, lY.j)("audio", "lava: muffle " + (YY ? "on" : "off")), oY = YY, eY()
    }

    function eY() {
      const YY = oY ? "lava" : CY ? "water" : null;
      if (YY === ZY) return;
      const {
        ctx: QY,
        masterGain: bY
      } = HY.howlerOutput;
      if (!QY || !bY) return ZY = null, void((0, lY.p)("audio") && (0, lY.j)("audio", `muffle: no audio output yet, not muffled (${null!==YY&&void 0!==YY?YY:"out"})`));
      ZY = YY, null !== fY && (clearTimeout(fY), fY = null), yY && yY.context === QY && pY || (yY = QY.createBiquadFilter(), yY.type = "lowpass", yY.Q.value = vY[null !== YY && void 0 !== YY ? YY : "water"].q, pY = !1);
      const {
        frequency: xY,
        Q: KY
      } = yY, eY = QY.currentTime;
      if (xY.cancelScheduledValues(eY), YY) {
        const {
          hz: HY,
          q: BY
        } = vY[YY];
        return pY ? (xY.setValueAtTime(xY.value, eY), KY.cancelScheduledValues(eY), KY.setValueAtTime(KY.value, eY), KY.linearRampToValueAtTime(BY, eY + qY)) : (xY.setValueAtTime(FY(QY), eY), KY.cancelScheduledValues(eY), KY.setValueAtTime(BY, eY), yY.connect(QY.destination), bY.connect(yY), AY(bY, QY.destination), pY = !0, (0, lY.p)("audio") && (0, lY.j)("audio", `${YY}: low-pass in the graph (context ${QY.state}, ${QY.sampleRate} Hz)`)), void xY.exponentialRampToValueAtTime(HY, eY + qY)
      }
      xY.setValueAtTime(xY.value, eY), xY.exponentialRampToValueAtTime(FY(QY), eY + BY), fY = setTimeout(GY, 1e3 * BY + VY)
    }

    function DY() {
      CY = !1, oY = !1, ZY = null, null !== fY && (clearTimeout(fY), fY = null), GY()
    }

    function GY() {
      if (fY = null, !pY || !yY) return;
      pY = !1;
      const {
        masterGain: YY
      } = HY.howlerOutput, QY = yY.context;
      YY && YY.context === QY && (YY.connect(QY.destination), AY(YY, yY)), yY.disconnect(), (0, lY.p)("audio") && (0, lY.j)("audio", "muffle: low-pass out of the graph")
    }

    function AY(YY, QY) {
      try {
        YY.disconnect(QY)
      } catch {}
    }(0, HY.whenAudioOutput)((function() {
      (CY || oY) && eY()
    }))
  },
  37895: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY,
      f: () => lY
    });
    class lY {
      constructor(YY) {
        this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = YY
      }
      setMultiplierType(YY, QY) {
        var bY;
        this.multipliers[YY] = QY, null === (bY = this._onUpdate) || void 0 === bY || bY.call(this)
      }
      removeMultiplier(YY) {
        var QY;
        delete this.multipliers[YY], null === (QY = this._onUpdate) || void 0 === QY || QY.call(this)
      }
      getMultiplierType(YY) {
        return this.multipliers[YY]
      }
      getTotalMultipliedVal() {
        let YY = 1;
        for (const QY in this.multipliers) YY *= this.multipliers[QY];
        return YY
      }
    }
    class HY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.booleans = {}, this._onUpdate = void 0, this._onUpdate = YY
      }
      setBooleanType(YY, QY) {
        const bY = this._getTotalBooleanVal();
        this.booleans[YY] = !!QY;
        const lY = this.getTotalBooleanVal();
        var HY;
        lY !== bY && (null === (HY = this._onUpdate) || void 0 === HY || HY.call(this, lY, this.booleans));
        return lY
      }
      removeBoolean(YY) {
        const QY = this._getTotalBooleanVal();
        delete this.booleans[YY];
        const bY = this._getTotalBooleanVal();
        var lY;
        null !== bY && bY !== QY && (null === (lY = this._onUpdate) || void 0 === lY || lY.call(this, bY, this.booleans));
        return null !== bY && void 0 !== bY && bY
      }
      getBooleanType(YY) {
        return this.booleans[YY]
      }
      getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
      forceUpdate() {
        var YY;
        null === (YY = this._onUpdate) || void 0 === YY || YY.call(this, this.getTotalBooleanVal(), this.booleans)
      }
      _getTotalBooleanVal() {
        throw new Error("This is an abstract class, use BooleanAndCombinator")
      }
    }
    class vY extends HY {
      getTotalBooleanVal() {
        const YY = this._getTotalBooleanVal();
        if (null === YY) throw new Error("Should not be gotten before at least 1 type has been initialised");
        return YY
      }
      _getTotalBooleanVal() {
        let YY = !1,
          QY = !1;
        for (const bY in this.booleans) YY = !0, QY ||= this.booleans[bY];
        return YY ? QY : null
      }
    }
  },
  37887: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY,
      f: () => HY
    });
    const lY = 15,
      HY = 3
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);