export const id = 129;
export const ids = [127, 129];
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
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);