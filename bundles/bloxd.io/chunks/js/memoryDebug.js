export const id = 58;
export const ids = [58];
export const modules = {
  7743: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      startMemoryDebug: () => yI
    });
    var pI = iI(3453),
      rI = iI(1746);
    const mI = 6e4,
      EI = 5,
      gI = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const wI = 900,
      MI = 30;
    const uI = 2e3,
      xI = 20,
      kI = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class eI {
      constructor(II) {
        this.startMs = II, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(II) {
        this.samples++;
        for (const iI of kI) {
          const pI = PI(II[iI]);
          var JI;
          if (null !== pI) this.peak.set(iI, Math.max(null !== (JI = this.peak.get(iI)) && void 0 !== JI ? JI : pI, pI))
        }
      }
      inGame(II, JI) {
        this.sample(JI), null === this.inGameMs && (this.inGameMs = II, this.inGameFootprintMiB = PI(JI.footprintMiB), this.inGameGpuMiB = PI(JI.gpuMiB))
      }
      due(II) {
        return null !== this.inGameMs ? II - this.inGameMs >= 6e4 ? "settled" : null : II - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(II, JI) {
        const iI = [`join peak (${II}): joinS=${DI(JI-this.startMs)}`];
        null !== this.inGameMs && iI.push(`inGameS=${DI(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && iI.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && iI.push(`inGameGpuMiB=${this.inGameGpuMiB}`), iI.push(`samples=${this.samples}`);
        for (const pI of kI) {
          const II = this.peak.get(pI);
          void 0 !== II && iI.push(`${pI}=${II}`)
        }
        return iI.join(" ")
      }
    }

    function PI(II) {
      return "number" === typeof II && Number.isFinite(II) ? II : null
    }

    function DI(II) {
      return Math.round(II / 100) / 10
    }
    var LI = iI(12),
      XI = iI(1257),
      HI = iI(19);
    const qI = [];
    let hI = 0,
      ZI = null,
      KI = 0;

    function yI() {
      (0, rI.u)() && (0, rI.A)(CI), nI(), setInterval(nI, mI),
        function() {
          let II = LI.d.get("gameState");
          (0, LI.i)(II) && NI();
          HI.p.subscribe("appManagerUpdated|gameState", (JI => {
            const iI = function(II, JI, iI, pI) {
              return pI.loading(JI) && !pI.loading(II) ? iI ? "restart" : "start" : iI ? pI.inGame(JI) ? "inGame" : pI.loading(JI) ? null : "end" : null
            }(II, JI, null !== ZI, FI);
            if (II = JI, "restart" !== iI && "end" !== iI || AI("left"), "start" === iI || "restart" === iI) NI();
            else if ("inGame" === iI) {
              var pI;
              null === (pI = ZI) || void 0 === pI || pI.peak.inGame(performance.now(), cI().snapshot)
            }
          }))
        }()
    }

    function cI() {
      var II;
      const {
        client: JI,
        playedS: iI,
        snapshot: rI
      } = (0, XI.o)(), mI = null !== (II = rI.wasmMainMiB) && void 0 !== II ? II : function() {
        try {
          return (0, XI.Z)((0, pI.t)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: JI,
        playedS: iI,
        hidden: document.hidden,
        snapshot: {
          ...rI,
          wasmMainMiB: mI
        }
      }
    }

    function nI() {
      const II = cI(),
        JI = function(II) {
          let {
            client: JI,
            playedS: iI,
            hidden: pI,
            snapshot: rI
          } = II;
          const mI = [`client=${null!==JI&&void 0!==JI?JI:"none"}`];
          null !== iI && mI.push(`playedS=${iI}`);
          const EI = rI.pageAgeS;
          "number" === typeof EI && mI.push(`pageAgeS=${EI}`), mI.push("hidden=" + (pI ? 1 : 0));
          for (const wI of gI) {
            const II = rI[wI];
            "number" === typeof II && Number.isFinite(II) && mI.push(`${wI}=${II}`)
          }
          return mI.join(" ")
        }(II);
      if (!(0, rI.u)()) return void(0, rI.k)("memory", JI);
      qI.push(JI);
      const iI = hI < MI && function(II) {
        let {
          client: JI,
          playedS: iI,
          hidden: pI,
          snapshot: rI
        } = II;
        return "home" === JI && !0 === rI.afterJoin && !pI && null !== iI && iI < wI
      }(II);
      iI && hI++, (iI || qI.length >= EI) && CI()
    }

    function CI() {
      for (const II of qI.splice(0))(0, rI.k)("memory", II)
    }
    const FI = {
      loading: LI.i,
      inGame: II => "inGame" === II
    };

    function NI() {
      if (KI >= xI) return;
      const II = new eI(performance.now());
      II.sample(cI().snapshot);
      const JI = setInterval((() => {
        II.sample(cI().snapshot);
        const JI = II.due(performance.now());
        null !== JI && AI(JI)
      }), uI);
      ZI = {
        peak: II,
        timer: JI
      }
    }

    function AI(II) {
      null !== ZI && (clearInterval(ZI.timer), KI++, (0, rI.k)("memory", ZI.peak.line(II, performance.now())), ZI = null)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);