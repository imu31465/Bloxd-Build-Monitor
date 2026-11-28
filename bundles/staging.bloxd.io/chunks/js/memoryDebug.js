export const id = 48;
export const ids = [48];
export const modules = {
  5585: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      startMemoryDebug: () => iJ
    });
    var eJ = cJ(2407),
      sJ = cJ(4010);
    const nJ = 6e4,
      WJ = 5,
      PJ = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS"];
    var xJ = cJ(680);
    const FJ = [];

    function iJ() {
      (0, sJ.t)() && (0, sJ.z)(SJ), hJ(), setInterval(hJ, nJ)
    }

    function hJ() {
      var JJ;
      const {
        client: ZJ,
        playedS: cJ,
        snapshot: nJ
      } = (0, xJ.u)(), iJ = null !== (JJ = nJ.wasmMainMiB) && void 0 !== JJ ? JJ : function() {
        try {
          return (0, xJ.T)((0, eJ.t)().buffer.byteLength)
        } catch {
          return null
        }
      }(), hJ = function(JJ) {
        let {
          client: ZJ,
          playedS: cJ,
          hidden: eJ,
          snapshot: sJ
        } = JJ;
        const nJ = [`client=${null!==ZJ&&void 0!==ZJ?ZJ:"none"}`];
        null !== cJ && nJ.push(`playedS=${cJ}`);
        const WJ = sJ.pageAgeS;
        "number" === typeof WJ && nJ.push(`pageAgeS=${WJ}`), nJ.push("hidden=" + (eJ ? 1 : 0));
        for (const xJ of PJ) {
          const JJ = sJ[xJ];
          "number" === typeof JJ && Number.isFinite(JJ) && nJ.push(`${xJ}=${JJ}`)
        }
        return nJ.join(" ")
      }({
        client: ZJ,
        playedS: cJ,
        hidden: document.hidden,
        snapshot: {
          ...nJ,
          wasmMainMiB: iJ
        }
      });
      (0, sJ.t)() ? (FJ.push(hJ), FJ.length >= WJ && SJ()) : (0, sJ.l)("memory", hJ)
    }

    function SJ() {
      for (const JJ of FJ.splice(0))(0, sJ.l)("memory", JJ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);