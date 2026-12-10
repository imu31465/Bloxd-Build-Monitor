export const id = 52;
export const ids = [52];
export const modules = {
  7113: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      startMemoryDebug: () => iN
    });
    var tN = eN(3143),
      ON = eN(2892);
    const VN = 6e4,
      uN = 5,
      KN = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const HN = 900,
      FN = 30;
    const fN = 2e3,
      rN = 20,
      dN = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class LN {
      constructor(NN) {
        this.startMs = NN, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(NN) {
        this.samples++;
        for (const eN of dN) {
          const tN = BN(NN[eN]);
          var nN;
          if (null !== tN) this.peak.set(eN, Math.max(null !== (nN = this.peak.get(eN)) && void 0 !== nN ? nN : tN, tN))
        }
      }
      inGame(NN, nN) {
        this.sample(nN), null === this.inGameMs && (this.inGameMs = NN, this.inGameFootprintMiB = BN(nN.footprintMiB), this.inGameGpuMiB = BN(nN.gpuMiB))
      }
      due(NN) {
        return null !== this.inGameMs ? NN - this.inGameMs >= 6e4 ? "settled" : null : NN - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(NN, nN) {
        const eN = [`join peak (${NN}): joinS=${jN(nN-this.startMs)}`];
        null !== this.inGameMs && eN.push(`inGameS=${jN(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && eN.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && eN.push(`inGameGpuMiB=${this.inGameGpuMiB}`), eN.push(`samples=${this.samples}`);
        for (const tN of dN) {
          const NN = this.peak.get(tN);
          void 0 !== NN && eN.push(`${tN}=${NN}`)
        }
        return eN.join(" ")
      }
    }

    function BN(NN) {
      return "number" === typeof NN && Number.isFinite(NN) ? NN : null
    }

    function jN(NN) {
      return Math.round(NN / 100) / 10
    }
    var TN = eN(21),
      hN = eN(1069),
      RN = eN(27);
    const XN = [];
    let YN = 0,
      gN = null,
      JN = 0;

    function iN() {
      (0, ON.p)() && (0, ON.x)(bN), ZN(), setInterval(ZN, VN),
        function() {
          let NN = TN.d.get("gameState");
          (0, TN.k)(NN) && sN();
          RN.k.subscribe("appManagerUpdated|gameState", (nN => {
            const eN = function(NN, nN, eN, tN) {
              return tN.loading(nN) && !tN.loading(NN) ? eN ? "restart" : "start" : eN ? tN.inGame(nN) ? "inGame" : tN.loading(nN) ? null : "end" : null
            }(NN, nN, null !== gN, GN);
            if (NN = nN, "restart" !== eN && "end" !== eN || cN("left"), "start" === eN || "restart" === eN) sN();
            else if ("inGame" === eN) {
              var tN;
              null === (tN = gN) || void 0 === tN || tN.peak.inGame(performance.now(), wN().snapshot)
            }
          }))
        }()
    }

    function wN() {
      var NN;
      const {
        client: nN,
        playedS: eN,
        snapshot: ON
      } = (0, hN.r)(), VN = null !== (NN = ON.wasmMainMiB) && void 0 !== NN ? NN : function() {
        try {
          return (0, hN.P)((0, tN.p)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: nN,
        playedS: eN,
        hidden: document.hidden,
        snapshot: {
          ...ON,
          wasmMainMiB: VN
        }
      }
    }

    function ZN() {
      const NN = wN(),
        nN = function(NN) {
          let {
            client: nN,
            playedS: eN,
            hidden: tN,
            snapshot: ON
          } = NN;
          const VN = [`client=${null!==nN&&void 0!==nN?nN:"none"}`];
          null !== eN && VN.push(`playedS=${eN}`);
          const uN = ON.pageAgeS;
          "number" === typeof uN && VN.push(`pageAgeS=${uN}`), VN.push("hidden=" + (tN ? 1 : 0));
          for (const HN of KN) {
            const NN = ON[HN];
            "number" === typeof NN && Number.isFinite(NN) && VN.push(`${HN}=${NN}`)
          }
          return VN.join(" ")
        }(NN);
      if (!(0, ON.p)()) return void(0, ON.l)("memory", nN);
      XN.push(nN);
      const eN = YN < FN && function(NN) {
        let {
          client: nN,
          playedS: eN,
          hidden: tN,
          snapshot: ON
        } = NN;
        return "home" === nN && !0 === ON.afterJoin && !tN && null !== eN && eN < HN
      }(NN);
      eN && YN++, (eN || XN.length >= uN) && bN()
    }

    function bN() {
      for (const NN of XN.splice(0))(0, ON.l)("memory", NN)
    }
    const GN = {
      loading: TN.k,
      inGame: NN => "inGame" === NN
    };

    function sN() {
      if (JN >= rN) return;
      const NN = new LN(performance.now());
      NN.sample(wN().snapshot);
      const nN = setInterval((() => {
        NN.sample(wN().snapshot);
        const nN = NN.due(performance.now());
        null !== nN && cN(nN)
      }), fN);
      gN = {
        peak: NN,
        timer: nN
      }
    }

    function cN(NN) {
      null !== gN && (clearInterval(gN.timer), JN++, (0, ON.l)("memory", gN.peak.line(NN, performance.now())), gN = null)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);