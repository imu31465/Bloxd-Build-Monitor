export const id = 53;
export const ids = [53];
export const modules = {
  7372: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      startMemoryDebug: () => mY
    });
    var lY = bY(3224),
      HY = bY(1688);
    const vY = 6e4,
      qY = 5,
      BY = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const VY = 900,
      yY = 30;
    const pY = 2e3,
      ZY = 20,
      fY = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "decodedAudioMiB", "storedChunks"];
    class CY {
      constructor(YY) {
        this.startMs = YY, this.peak = new Map, this.samples = 0, this.inGameMs = null, this.inGameFootprintMiB = null, this.inGameGpuMiB = null
      }
      sample(YY) {
        this.samples++;
        for (const bY of fY) {
          const lY = oY(YY[bY]);
          var QY;
          if (null !== lY) this.peak.set(bY, Math.max(null !== (QY = this.peak.get(bY)) && void 0 !== QY ? QY : lY, lY))
        }
      }
      inGame(YY, QY) {
        this.sample(QY), null === this.inGameMs && (this.inGameMs = YY, this.inGameFootprintMiB = oY(QY.footprintMiB), this.inGameGpuMiB = oY(QY.gpuMiB))
      }
      due(YY) {
        return null !== this.inGameMs ? YY - this.inGameMs >= 6e4 ? "settled" : null : YY - this.startMs >= 3e5 ? "unplayable" : null
      }
      line(YY, QY) {
        const bY = [`join peak (${YY}): joinS=${FY(QY-this.startMs)}`];
        null !== this.inGameMs && bY.push(`inGameS=${FY(this.inGameMs-this.startMs)}`), null !== this.inGameFootprintMiB && bY.push(`inGameFootprintMiB=${this.inGameFootprintMiB}`), null !== this.inGameGpuMiB && bY.push(`inGameGpuMiB=${this.inGameGpuMiB}`), bY.push(`samples=${this.samples}`);
        for (const lY of fY) {
          const YY = this.peak.get(lY);
          void 0 !== YY && bY.push(`${lY}=${YY}`)
        }
        return bY.join(" ")
      }
    }

    function oY(YY) {
      return "number" === typeof YY && Number.isFinite(YY) ? YY : null
    }

    function FY(YY) {
      return Math.round(YY / 100) / 10
    }
    var xY = bY(16),
      KY = bY(1254),
      eY = bY(18);
    const DY = [];
    let GY = 0,
      AY = null,
      LY = 0;

    function mY() {
      (0, HY.r)() && (0, HY.y)(jY), rY(), setInterval(rY, vY),
        function() {
          let YY = xY.d.get("gameState");
          (0, xY.j)(YY) && hY();
          eY.n.subscribe("appManagerUpdated|gameState", (QY => {
            const bY = function(YY, QY, bY, lY) {
              return lY.loading(QY) && !lY.loading(YY) ? bY ? "restart" : "start" : bY ? lY.inGame(QY) ? "inGame" : lY.loading(QY) ? null : "end" : null
            }(YY, QY, null !== AY, cY);
            if (YY = QY, "restart" !== bY && "end" !== bY || wY("left"), "start" === bY || "restart" === bY) hY();
            else if ("inGame" === bY) {
              var lY;
              null === (lY = AY) || void 0 === lY || lY.peak.inGame(performance.now(), PY().snapshot)
            }
          }))
        }()
    }

    function PY() {
      var YY;
      const {
        client: QY,
        playedS: bY,
        snapshot: HY
      } = (0, KY.u)(), vY = null !== (YY = HY.wasmMainMiB) && void 0 !== YY ? YY : function() {
        try {
          return (0, KY.cb)((0, lY.n)().buffer.byteLength)
        } catch {
          return null
        }
      }();
      return {
        client: QY,
        playedS: bY,
        hidden: document.hidden,
        snapshot: {
          ...HY,
          wasmMainMiB: vY
        }
      }
    }

    function rY() {
      const YY = PY(),
        QY = function(YY) {
          let {
            client: QY,
            playedS: bY,
            hidden: lY,
            snapshot: HY
          } = YY;
          const vY = [`client=${null!==QY&&void 0!==QY?QY:"none"}`];
          null !== bY && vY.push(`playedS=${bY}`);
          const qY = HY.pageAgeS;
          "number" === typeof qY && vY.push(`pageAgeS=${qY}`), vY.push("hidden=" + (lY ? 1 : 0));
          for (const VY of BY) {
            const YY = HY[VY];
            "number" === typeof YY && Number.isFinite(YY) && vY.push(`${VY}=${YY}`)
          }
          return vY.join(" ")
        }(YY);
      if (!(0, HY.r)()) return void(0, HY.j)("memory", QY);
      DY.push(QY);
      const bY = GY < yY && function(YY) {
        let {
          client: QY,
          playedS: bY,
          hidden: lY,
          snapshot: HY
        } = YY;
        return "home" === QY && !0 === HY.afterJoin && !lY && null !== bY && bY < VY
      }(YY);
      bY && GY++, (bY || DY.length >= qY) && jY()
    }

    function jY() {
      for (const YY of DY.splice(0))(0, HY.j)("memory", YY)
    }
    const cY = {
      loading: xY.j,
      inGame: YY => "inGame" === YY
    };

    function hY() {
      if (LY >= ZY) return;
      const YY = new CY(performance.now());
      YY.sample(PY().snapshot);
      const QY = setInterval((() => {
        YY.sample(PY().snapshot);
        const QY = YY.due(performance.now());
        null !== QY && wY(QY)
      }), pY);
      AY = {
        peak: YY,
        timer: QY
      }
    }

    function wY(YY) {
      null !== AY && (clearInterval(AY.timer), LY++, (0, HY.j)("memory", AY.peak.line(YY, performance.now())), AY = null)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);