export const id = 117;
export const ids = [116, 117];
export const modules = {
  38575: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      countDecodesAs: () => Nr,
      decodedAudio: () => yr
    });
    var pr = tr(4395),
      sr = tr(6136);
    const Kr = sr.Howler,
      Cr = new Map;
    let br = 0;
    const kr = {
        song: 0,
        sound: 0
      },
      Sr = new WeakMap,
      Rr = new WeakSet;

    function Nr(rr, Lr) {
      return Sr.set(rr, Lr), rr
    }

    function yr() {
      return {
        bytes: br,
        songsDecoded: kr.song,
        soundsDecoded: kr.sound
      }
    }

    function qr(rr) {
      if (Rr.has(rr)) return;
      Rr.add(rr);
      const Lr = 1 === rr.decodeAudioData.length,
        tr = rr.decodeAudioData.bind(rr);
      rr.decodeAudioData = (rr, pr, sr) => {
        const Rr = rr => {
          const Lr = Kr._howls.filter((rr => "loaded" !== rr._state));
          try {
            null === pr || void 0 === pr || pr(rr)
          } finally {
            const tr = Lr.find((rr => "loaded" === rr._state));
            void 0 !== tr && "string" === typeof tr._src && function(rr, Lr, tr) {
              var pr;
              br += tr - (null !== (pr = Cr.get(Lr)) && void 0 !== pr ? pr : 0), Cr.set(Lr, tr);
              const sr = Sr.get(rr);
              void 0 !== sr && kr[sr]++
            }(tr, tr._src, rr.length * rr.numberOfChannels * Float32Array.BYTES_PER_ELEMENT)
          }
          return rr
        };
        if (!Lr) return tr(rr, Rr, sr);
        const Nr = tr(rr).then(Rr);
        return Nr.catch((rr => {
          null === sr || void 0 === sr || sr(rr)
        })), Nr
      }
    }(0, pr.e)(yr);
    const Br = sr.Howl.prototype,
      ar = Br.init;
    Br.init = function(rr) {
      return sr.Howler.volume(), Kr.ctx && qr(Kr.ctx), ar.call(this, rr)
    };
    const er = Br.unload;
    Br.unload = function() {
      const rr = this._src,
        Lr = er.call(this);
      if ("string" !== typeof rr) return Lr;
      const tr = Cr.get(rr);
      return void 0 !== tr && function(rr) {
        return !Kr._howls.some((Lr => Lr._src === rr || "string" === typeof Lr._src && rr.indexOf(Lr._src) >= 0))
      }(rr) && (Cr.delete(rr), br -= tr), Lr
    }
  },
  6136: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      Howl: () => sr.Howl,
      Howler: () => sr.Howler,
      musicOutput: () => wr,
      readyAudioContext: () => xr,
      whenAudioOutput: () => ar
    });
    var pr, sr = tr(6143),
      Kr = tr(5004),
      Cr = tr(5838);
    const br = sr.Howler;

    function kr() {
      var rr, Lr;
      if (br.ctx || !br.usingWebAudio || "undefined" === typeof AudioContext || !(0, Cr.g)()) return;
      const tr = navigator.audioSession;
      let pr;
      "auto" === (null === tr || void 0 === tr ? void 0 : tr.type) && (tr.type = "ambient");
      try {
        pr = new AudioContext({
          sampleRate: 44100
        })
      } catch {
        return
      }
      const sr = pr.createGain();
      sr.gain.setValueAtTime(br._muted ? 0 : null !== (rr = br._volume) && void 0 !== rr ? rr : 1, pr.currentTime), sr.connect(pr.destination), br.ctx = pr, br.masterGain = sr, null === (Lr = br._setup) || void 0 === Lr || Lr.call(br)
    }
    br._mobileUnloaded = !0;
    const Sr = br.volume.bind(sr.Howler);
    br.volume = function() {
      return kr(), Sr(...arguments)
    };
    const Rr = br.mute.bind(sr.Howler);
    br.mute = rr => (kr(), Rr(rr));
    const Nr = sr.Howl.prototype,
      yr = Nr.init;
    Nr.init = function(rr) {
      return kr(), yr.call(this, rr)
    };
    let qr = [];
    const Br = br._setup;

    function ar(rr) {
      br.ctx && br.masterGain ? rr() : qr.push(rr)
    }

    function er() {
      for (; br._html5AudioPool.length < br.html5PoolSize;) {
        const rr = new Audio;
        rr._unlocked = !0, br._releaseHtml5Audio(rr)
      }
      for (const Lr of br._howls)
        if (!Lr._webAudio)
          for (const tr of Lr._getSoundIds()) {
            var rr;
            const pr = null === (rr = Lr._soundById(tr)) || void 0 === rr ? void 0 : rr._node;
            pr && !pr._unlocked && (pr._unlocked = !0, pr.load())
          }
    }
    br._setup = function() {
      if (null === Br || void 0 === Br || Br.call(this), br.ctx && br.masterGain && qr.length > 0) {
        const Lr = qr;
        qr = [];
        for (const tr of Lr) try {
          tr()
        } catch (rr) {
          console.error("Audio output waiter failed", rr)
        }
      }
    }, (0, Cr.g)() && (br._unlockAudio = () => {
      const rr = br.ctx;
      if (br._audioUnlocked || !rr) return;
      br.autoUnlock = !1;
      const Lr = rr.createBuffer(1, 1, 22050);
      br._scratchBuffer = Lr;
      const tr = new AbortController;
      let pr = "afterPaint";
      const sr = () => {
          var pr;
          if (br._audioUnlocked) return;
          null === (pr = br._autoResume) || void 0 === pr || pr.call(br);
          const sr = rr.createBufferSource();
          sr.buffer = Lr, sr.connect(rr.destination), sr.start(0), rr.resume().catch((() => {})), sr.onended = () => {
            sr.disconnect(0), br._audioUnlocked = !0, tr.abort();
            for (const rr of br._howls) rr._emit("unlock")
          }
        },
        kr = () => {
          er(), sr()
        },
        Sr = Lr => {
          if (er(), "inTap" === pr) {
            if ("running" === rr.state) return;
            console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sr()
          } else "afterPaint" === pr && (pr = "queued", (0, Kr.b)(Lr.timeStamp, (() => {
            pr = "inTap", sr()
          })))
        };
      for (const Kr of ["touchstart", "touchend"]) document.addEventListener(Kr, kr, {
        capture: !0,
        signal: tr.signal
      });
      for (const Kr of Cr.b) document.addEventListener(Kr, Sr, {
        capture: !0,
        signal: tr.signal
      })
    });
    let Zr = 0;
    const vr = null === (pr = br._autoSuspend) || void 0 === pr ? void 0 : pr.bind(sr.Howler);

    function wr() {
      xr();
      const {
        ctx: rr,
        masterGain: Lr
      } = br;
      return rr && Lr ? {
        ctx: rr,
        destination: Lr,
        holdAwake: rr => {
          var Lr, tr;
          (Zr += rr ? 1 : -1, rr) ? null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br): null === (tr = br._autoSuspend) || void 0 === tr || tr.call(br)
        },
        wake: () => {
          var Lr;
          "running" !== rr.state && (null === (Lr = br._autoResume) || void 0 === Lr || Lr.call(br), rr.resume().catch((() => {})))
        }
      } : null
    }

    function xr() {
      var rr;
      (br.volume(), br.ctx && br.autoUnlock) && (null === (rr = br._unlockAudio) || void 0 === rr || rr.call(br))
    }
    vr && (br._autoSuspend = () => Zr > 0 ? sr.Howler : vr())
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);