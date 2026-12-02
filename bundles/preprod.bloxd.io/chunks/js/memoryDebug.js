export const id = 51;
export const ids = [51];
export const modules = {
  6124: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      startMemoryDebug: () => kV
    });
    var tV = PV(2732),
      pV = PV(4265);
    const fV = 6e4,
      IV = 5,
      SV = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const gV = 900,
      jV = 30;
    var ZV = PV(706);
    const cV = [];
    let bV = 0;

    function kV() {
      (0, pV.s)() && (0, pV.A)(TV), LV(), setInterval(LV, fV)
    }

    function LV() {
      var VV;
      const {
        client: XV,
        playedS: PV,
        snapshot: fV
      } = (0, ZV.p)(), kV = null !== (VV = fV.wasmMainMiB) && void 0 !== VV ? VV : function() {
        try {
          return (0, ZV.P)((0, tV.u)().buffer.byteLength)
        } catch {
          return null
        }
      }(), LV = {
        client: XV,
        playedS: PV,
        hidden: document.hidden,
        snapshot: {
          ...fV,
          wasmMainMiB: kV
        }
      }, wV = function(VV) {
        let {
          client: XV,
          playedS: PV,
          hidden: tV,
          snapshot: pV
        } = VV;
        const fV = [`client=${null!==XV&&void 0!==XV?XV:"none"}`];
        null !== PV && fV.push(`playedS=${PV}`);
        const IV = pV.pageAgeS;
        "number" === typeof IV && fV.push(`pageAgeS=${IV}`), fV.push("hidden=" + (tV ? 1 : 0));
        for (const gV of SV) {
          const VV = pV[gV];
          "number" === typeof VV && Number.isFinite(VV) && fV.push(`${gV}=${VV}`)
        }
        return fV.join(" ")
      }(LV);
      if (!(0, pV.s)()) return void(0, pV.i)("memory", wV);
      cV.push(wV);
      const nV = bV < jV && function(VV) {
        let {
          client: XV,
          playedS: PV,
          hidden: tV,
          snapshot: pV
        } = VV;
        return "home" === XV && !0 === pV.afterJoin && !tV && null !== PV && PV < gV
      }(LV);
      nV && bV++, (nV || cV.length >= IV) && TV()
    }

    function TV() {
      for (const VV of cV.splice(0))(0, pV.i)("memory", VV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);