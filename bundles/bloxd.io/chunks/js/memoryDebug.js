export const id = 56;
export const ids = [56];
export const modules = {
  7426: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      startMemoryDebug: () => qD
    });
    var kD = FD(3289),
      sD = FD(1633);
    const UD = 6e4,
      xD = 5,
      dD = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const uD = 900,
      pD = 30;
    const zD = 2e3,
      jD = 20,
      tD = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class eD {
      constructor(DD) {
        this.startMs = DD, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(DD) {
        this.samples++;
        for (const FD of tD) {
          const kD = yD(DD[FD]);
          var JD;
          if (null !== kD) this.peak.set(FD, Math.max(null !== (JD = this.peak.get(FD)) && void 0 !== JD ? JD : kD, kD))
        }
      }
      inGame(DD, JD) {
        this.sample(JD), null === this.inGameMs && (this.inGameMs = DD, this.inGameFootprintMiB = yD(JD.footprintMiB), this.inGameGpuMiB = yD(JD.gpuMiB))
      }
      due(DD) {
        return null !== this.inGameMs ? DD - this.inGameMs >= 6e4 ? "settled" : null : DD - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(DD, JD) {
        const FD = [`join peak (${DD}): joinS=${hD(JD-this.startMs)}`];
        null !== this.inGameMs && FD.push(`inGameS=${hD(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && FD.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && FD.push(`inGameGpuMiB=${this.inGameGpuMiB}`), FD.push(`samples=${this.samples}`);
        for (const kD of tD) {
          const DD = this.peak.get(kD);
          void 0 !== DD && FD.push(`${kD}=${DD}`)
        }
        return FD.join(" ")
      }
    }

    function yD(DD) {
      return "number" === typeof DD && Number.isFinite(DD) ? DD : null
    }

    function hD(DD) {
      return Math.round(DD / 100) / 10
    }
    var rD = FD(18),
      GD = FD(1183),
      BD = FD(22);
    const LD = [];
    let SD = 0,
      fD = null,
      nD = 0;

    function qD() {
      (0, sD.q)() && (0, sD.v)(CD), cD(), setInterval(cD, UD),
        function() {
          let DD = rD.e.get("gameState");
          (0, rD.l)(DD) && VD();
          BD.h.subscribe("appManagerUpdated|gameState", (JD => {
            const FD = function(DD, JD, FD, kD) {
              return kD.loading(JD) && !kD.loading(DD) ? FD ? "restart" : "start" : FD ? kD.inGame(JD) ? "inGame" : kD.loading(JD) ? null : "end" : null
            }(DD, JD, null !== fD, ZD);
            if (DD = JD, "restart" !== FD && "end" !== FD || bD("left"), "start" === FD || "restart" === FD) VD();
            else if ("inGame" === FD) {
              var kD;
              null === (kD = fD) || void 0 === kD || kD.peak.inGame(performance.now(), ID().snapshot)
            }
          }))
        }()
    }

    function ID() {
      var DD;
      const {
        client: JD,
        playedS: FD,
        snapshot: sD
      } = (0, GD.t)(), UD = null !== (DD = sD.wasmMainMiB) && void 0 !== DD ? DD : function() {
        try {
          return (0, GD.W)((0, kD.r)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: JD,
        playedS: FD,
        hidden: document.hidden,
        snapshot: {
          ...sD,
          wasmMainMiB: UD
        }
      }
    }

    function cD() {
      const DD = ID(),
        JD = function(DD) {
          let {
            client: JD,
            playedS: FD,
            hidden: kD,
            snapshot: sD
          } = DD;
          const UD = [`client=${null!==JD&&void 0!==JD?JD:"none"}`];
          null !== FD && UD.push(`playedS=${FD}`);
          const xD = sD.pageAgeS;
          "number" === typeof xD && UD.push(`pageAgeS=${xD}`), UD.push("hidden=" + (kD ? 1 : 0));
          for (const uD of dD) {
            const DD = sD[uD];
            "number" === typeof DD && Number.isFinite(DD) && UD.push(`${uD}=${DD}`)
          }
          return UD.join(" ")
        }(DD);
      if (!(0, sD.q)()) return void(0, sD.h)("memory", JD);
      LD.push(JD);
      const FD = SD < pD && function(DD) {
        let {
          client: JD,
          playedS: FD,
          hidden: kD,
          snapshot: sD
        } = DD;
        return "home" === JD && !0 === sD.afterJoin && !kD && null !== FD && FD < uD
      }(DD);
      FD && SD++, (FD || LD.length >= xD) && CD()
    }

    function CD() {
      for (const DD of LD.splice(0))(0, sD.h)("memory", DD)
    }
    const ZD = {
      loading: rD.l,
      inGame: DD => "inGame" === DD
    };

    function VD() {
      if (nD >= jD) return;
      const DD = new eD(performance.now());
      DD.sample(ID().snapshot);
      const JD = setInterval((() => {
        DD.sample(ID().snapshot);
        const JD = DD.due(performance.now());
        null !== JD && bD(JD)
      }), zD);
      fD = {
        peak: DD,
        timer: JD
      }
    }

    function bD(DD) {
      null !== fD && (clearInterval(fD.timer), nD++, (0, sD.h)("memory", fD.peak.line(DD, performance.now())), fD = null)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);