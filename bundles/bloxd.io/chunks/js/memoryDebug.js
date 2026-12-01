export const id = 51;
export const ids = [51];
export const modules = {
  5987: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      startMemoryDebug: () => qr
    });
    var pr = tr(2622),
      sr = tr(4217);
    const Kr = 6e4,
      Cr = 5,
      br = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const kr = 900,
      Sr = 30;
    var Rr = tr(702);
    const Nr = [];
    let yr = 0;

    function qr() {
      (0, sr.u)() && (0, sr.B)(ar), Br(), setInterval(Br, Kr)
    }

    function Br() {
      var rr;
      const {
        client: Lr,
        playedS: tr,
        snapshot: Kr
      } = (0, Rr.n)(), qr = null !== (rr = Kr.wasmMainMiB) && void 0 !== rr ? rr : function() {
        try {
          return (0, Rr.P)((0, pr.z)().buffer.byteLength)
        } catch {
          return null
        }
      }(), Br = {
        client: Lr,
        playedS: tr,
        hidden: document.hidden,
        snapshot: {
          ...Kr,
          wasmMainMiB: qr
        }
      }, er = function(rr) {
        let {
          client: Lr,
          playedS: tr,
          hidden: pr,
          snapshot: sr
        } = rr;
        const Kr = [`client=${null!==Lr&&void 0!==Lr?Lr:"none"}`];
        null !== tr && Kr.push(`playedS=${tr}`);
        const Cr = sr.pageAgeS;
        "number" === typeof Cr && Kr.push(`pageAgeS=${Cr}`), Kr.push("hidden=" + (pr ? 1 : 0));
        for (const kr of br) {
          const rr = sr[kr];
          "number" === typeof rr && Number.isFinite(rr) && Kr.push(`${kr}=${rr}`)
        }
        return Kr.join(" ")
      }(Br);
      if (!(0, sr.u)()) return void(0, sr.o)("memory", er);
      Nr.push(er);
      const Zr = yr < Sr && function(rr) {
        let {
          client: Lr,
          playedS: tr,
          hidden: pr,
          snapshot: sr
        } = rr;
        return "home" === Lr && !0 === sr.afterJoin && !pr && null !== tr && tr < kr
      }(Br);
      Zr && yr++, (Zr || Nr.length >= Cr) && ar()
    }

    function ar() {
      for (const rr of Nr.splice(0))(0, sr.o)("memory", rr)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);