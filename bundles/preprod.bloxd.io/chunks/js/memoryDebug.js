export const id = 52;
export const ids = [52];
export const modules = {
  6755: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      startMemoryDebug: () => TP
    });
    var AP = RP(3038),
      fP = RP(4492);
    const sP = 6e4,
      SP = 5,
      GP = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const lP = 900,
      wP = 30;
    const IP = 2e3,
      gP = 20,
      jP = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class vP {
      constructor(PP) {
        this.startMs = PP, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(PP) {
        this.samples++;
        for (const RP of jP) {
          const AP = yP(PP[RP]);
          var JP;
          if (null !== AP) this.peak.set(RP, Math.max(null !== (JP = this.peak.get(RP)) && void 0 !== JP ? JP : AP, AP))
        }
      }
      inGame(PP, JP) {
        this.sample(JP), null === this.inGameMs && (this.inGameMs = PP, this.inGameFootprintMiB = yP(JP.footprintMiB), this.inGameGpuMiB = yP(JP.gpuMiB))
      }
      due(PP) {
        return null !== this.inGameMs ? PP - this.inGameMs >= 6e4 ? "settled" : null : PP - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(PP, JP) {
        const RP = [`join peak (${PP}): joinS=${zP(JP-this.startMs)}`];
        null !== this.inGameMs && RP.push(`inGameS=${zP(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && RP.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && RP.push(`inGameGpuMiB=${this.inGameGpuMiB}`), RP.push(`samples=${this.samples}`);
        for (const AP of jP) {
          const PP = this.peak.get(AP);
          void 0 !== PP && RP.push(`${AP}=${PP}`)
        }
        return RP.join(" ")
      }
    }

    function yP(PP) {
      return "number" === typeof PP && Number.isFinite(PP) ? PP : null
    }

    function zP(PP) {
      return Math.round(PP / 100) / 10
    }
    var pP = RP(16),
      xP = RP(1059),
      LP = RP(23);
    const HP = [];
    let ZP = 0,
      nP = null,
      DP = 0;

    function TP() {
      (0, fP.k)() && (0, fP.u)(YP), aP(), setInterval(aP, sP),
        function() {
          let PP = pP.e.get("gameState");
          (0, pP.j)(PP) && WP();
          LP.m.subscribe("appManagerUpdated|gameState", (JP => {
            const RP = function(PP, JP, RP, AP) {
              return AP.loading(JP) && !AP.loading(PP) ? RP ? "restart" : "start" : RP ? AP.inGame(JP) ? "inGame" : AP.loading(JP) ? null : "end" : null
            }(PP, JP, null !== nP, iP);
            if (PP = JP, "restart" !== RP && "end" !== RP || mP("left"), "start" === RP || "restart" === RP) WP();
            else if ("inGame" === RP) {
              var AP;
              null === (AP = nP) || void 0 === AP || AP.peak.inGame(performance.now(), hP().snapshot)
            }
          }))
        }()
    }

    function hP() {
      var PP;
      const {
        client: JP,
        playedS: RP,
        snapshot: fP
      } = (0, xP.n)(), sP = null !== (PP = fP.wasmMainMiB) && void 0 !== PP ? PP : function() {
        try {
          return (0, xP.J)((0, AP.w)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: JP,
        playedS: RP,
        hidden: document.hidden,
        snapshot: {
          ...fP,
          wasmMainMiB: sP
        }
      }
    }

    function aP() {
      const PP = hP(),
        JP = function(PP) {
          let {
            client: JP,
            playedS: RP,
            hidden: AP,
            snapshot: fP
          } = PP;
          const sP = [`client=${null!==JP&&void 0!==JP?JP:"none"}`];
          null !== RP && sP.push(`playedS=${RP}`);
          const SP = fP.pageAgeS;
          "number" === typeof SP && sP.push(`pageAgeS=${SP}`), sP.push("hidden=" + (AP ? 1 : 0));
          for (const lP of GP) {
            const PP = fP[lP];
            "number" === typeof PP && Number.isFinite(PP) && sP.push(`${lP}=${PP}`)
          }
          return sP.join(" ")
        }(PP);
      if (!(0, fP.k)()) return void(0, fP.e)("memory", JP);
      HP.push(JP);
      const RP = ZP < wP && function(PP) {
        let {
          client: JP,
          playedS: RP,
          hidden: AP,
          snapshot: fP
        } = PP;
        return "home" === JP && !0 === fP.afterJoin && !AP && null !== RP && RP < lP
      }(PP);
      RP && ZP++, (RP || HP.length >= SP) && YP()
    }

    function YP() {
      for (const PP of HP.splice(0))(0, fP.e)("memory", PP)
    }
    const iP = {
      loading: pP.j,
      inGame: PP => "inGame" === PP
    };

    function WP() {
      if (DP >= gP) return;
      const PP = new vP(performance.now());
      PP.sample(hP().snapshot);
      const JP = setInterval((() => {
        PP.sample(hP().snapshot);
        const JP = PP.due(performance.now());
        null !== JP && mP(JP)
      }), IP);
      nP = {
        peak: PP,
        timer: JP
      }
    }

    function mP(PP) {
      null !== nP && (clearInterval(nP.timer), DP++, (0, fP.e)("memory", nP.peak.line(PP, performance.now())), nP = null)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);