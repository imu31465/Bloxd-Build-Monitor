export const id = 48;
export const ids = [48];
export const modules = {
  5457: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      startMemoryDebug: () => cX
    });
    var fX = CX(2471),
      aX = CX(3947);
    const nX = 6e4,
      AX = 5,
      oX = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS"];
    var iX = CX(713);
    const LX = [];

    function cX() {
      (0, aX.t)() && (0, aX.B)(hX), dX(), setInterval(dX, nX)
    }

    function dX() {
      var XX;
      const {
        client: RX,
        playedS: CX,
        snapshot: nX
      } = (0, iX.q)(), cX = null !== (XX = nX.wasmMainMiB) && void 0 !== XX ? XX : function() {
        try {
          return (0, iX.$)((0, fX.y)().buffer.byteLength)
        } catch {
          return null
        }
      }(), dX = function(XX) {
        let {
          client: RX,
          playedS: CX,
          hidden: fX,
          snapshot: aX
        } = XX;
        const nX = [`client=${null!==RX&&void 0!==RX?RX:"none"}`];
        null !== CX && nX.push(`playedS=${CX}`);
        const AX = aX.pageAgeS;
        "number" === typeof AX && nX.push(`pageAgeS=${AX}`), nX.push("hidden=" + (fX ? 1 : 0));
        for (const iX of oX) {
          const XX = aX[iX];
          "number" === typeof XX && Number.isFinite(XX) && nX.push(`${iX}=${XX}`)
        }
        return nX.join(" ")
      }({
        client: RX,
        playedS: CX,
        hidden: document.hidden,
        snapshot: {
          ...nX,
          wasmMainMiB: cX
        }
      });
      (0, aX.t)() ? (LX.push(dX), LX.length >= AX && hX()) : (0, aX.n)("memory", dX)
    }

    function hX() {
      for (const XX of LX.splice(0))(0, aX.n)("memory", XX)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);