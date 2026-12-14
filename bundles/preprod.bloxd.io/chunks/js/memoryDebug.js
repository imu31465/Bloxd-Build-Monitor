export const id = 53;
export const ids = [53];
export const modules = {
  7155: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      startMemoryDebug: () => kT
    });
    var dT = NT(3207),
      yT = NT(1608);
    const rT = 6e4,
      xT = 5,
      YT = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const GT = 900,
      oT = 30;
    const VT = 2e3,
      hT = 20,
      mT = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class WT {
      constructor(TT) {
        this.startMs = TT, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(TT) {
        this.samples++;
        for (const NT of mT) {
          const dT = BT(TT[NT]);
          var wT;
          if (null !== dT) this.peak.set(NT, Math.max(null !== (wT = this.peak.get(NT)) && void 0 !== wT ? wT : dT, dT))
        }
      }
      inGame(TT, wT) {
        this.sample(wT), null === this.inGameMs && (this.inGameMs = TT, this.inGameFootprintMiB = BT(wT.footprintMiB), this.inGameGpuMiB = BT(wT.gpuMiB))
      }
      due(TT) {
        return null !== this.inGameMs ? TT - this.inGameMs >= 6e4 ? "settled" : null : TT - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(TT, wT) {
        const NT = [`join peak (${TT}): joinS=${FT(wT-this.startMs)}`];
        null !== this.inGameMs && NT.push(`inGameS=${FT(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && NT.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && NT.push(`inGameGpuMiB=${this.inGameGpuMiB}`), NT.push(`samples=${this.samples}`);
        for (const dT of mT) {
          const TT = this.peak.get(dT);
          void 0 !== TT && NT.push(`${dT}=${TT}`)
        }
        return NT.join(" ")
      }
    }

    function BT(TT) {
      return "number" === typeof TT && Number.isFinite(TT) ? TT : null
    }

    function FT(TT) {
      return Math.round(TT / 100) / 10
    }
    var RT = NT(26),
      ST = NT(1198),
      AT = NT(32);
    const DT = [];
    let MT = 0,
      uT = null,
      fT = 0;

    function kT() {
      (0, yT.p)() && (0, yT.B)(lT), UT(), setInterval(UT, rT),
        function() {
          let TT = RT.b.get("gameState");
          (0, RT.e)(TT) && gT();
          AT.h.subscribe("appManagerUpdated|gameState", (wT => {
            const NT = function(TT, wT, NT, dT) {
              return dT.loading(wT) && !dT.loading(TT) ? NT ? "restart" : "start" : NT ? dT.inGame(wT) ? "inGame" : dT.loading(wT) ? null : "end" : null
            }(TT, wT, null !== uT, bT);
            if (TT = wT, "restart" !== NT && "end" !== NT || eT("left"), "start" === NT || "restart" === NT) gT();
            else if ("inGame" === NT) {
              var dT;
              null === (dT = uT) || void 0 === dT || dT.peak.inGame(performance.now(), XT().snapshot)
            }
          }))
        }()
    }

    function XT() {
      var TT;
      const {
        client: wT,
        playedS: NT,
        snapshot: yT
      } = (0, ST.q)(), rT = null !== (TT = yT.wasmMainMiB) && void 0 !== TT ? TT : function() {
        try {
          return (0, ST.S)((0, dT.u)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: wT,
        playedS: NT,
        hidden: document.hidden,
        snapshot: {
          ...yT,
          wasmMainMiB: rT
        }
      }
    }

    function UT() {
      const TT = XT(),
        wT = function(TT) {
          let {
            client: wT,
            playedS: NT,
            hidden: dT,
            snapshot: yT
          } = TT;
          const rT = [`client=${null!==wT&&void 0!==wT?wT:"none"}`];
          null !== NT && rT.push(`playedS=${NT}`);
          const xT = yT.pageAgeS;
          "number" === typeof xT && rT.push(`pageAgeS=${xT}`), rT.push("hidden=" + (dT ? 1 : 0));
          for (const GT of YT) {
            const TT = yT[GT];
            "number" === typeof TT && Number.isFinite(TT) && rT.push(`${GT}=${TT}`)
          }
          return rT.join(" ")
        }(TT);
      if (!(0, yT.p)()) return void(0, yT.h)("memory", wT);
      DT.push(wT);
      const NT = MT < oT && function(TT) {
        let {
          client: wT,
          playedS: NT,
          hidden: dT,
          snapshot: yT
        } = TT;
        return "home" === wT && !0 === yT.afterJoin && !dT && null !== NT && NT < GT
      }(TT);
      NT && MT++, (NT || DT.length >= xT) && lT()
    }

    function lT() {
      for (const TT of DT.splice(0))(0, yT.h)("memory", TT)
    }
    const bT = {
      loading: RT.e,
      inGame: TT => "inGame" === TT
    };

    function gT() {
      if (fT >= hT) return;
      const TT = new WT(performance.now());
      TT.sample(XT().snapshot);
      const wT = setInterval((() => {
        TT.sample(XT().snapshot);
        const wT = TT.due(performance.now());
        null !== wT && eT(wT)
      }), VT);
      uT = {
        peak: TT,
        timer: wT
      }
    }

    function eT(TT) {
      null !== uT && (clearInterval(uT.timer), fT++, (0, yT.h)("memory", uT.peak.line(TT, performance.now())), uT = null)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);