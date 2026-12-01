export const id = 51;
export const ids = [51];
export const modules = {
  5981: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      startMemoryDebug: () => iF
    });
    var HF = pF(2530),
      oF = pF(4155);
    const vF = 6e4,
      WF = 5,
      tF = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const KF = 900,
      zF = 30;
    var CF = pF(697);
    const qF = [];
    let gF = 0;

    function iF() {
      (0, oF.u)() && (0, oF.C)(sF), lF(), setInterval(lF, vF)
    }

    function lF() {
      var FF;
      const {
        client: jF,
        playedS: pF,
        snapshot: vF
      } = (0, CF.n)(), iF = null !== (FF = vF.wasmMainMiB) && void 0 !== FF ? FF : function() {
        try {
          return (0, CF.N)((0, HF.t)().buffer.byteLength)
        } catch {
          return null
        }
      }(), lF = {
        client: jF,
        playedS: pF,
        hidden: document.hidden,
        snapshot: {
          ...vF,
          wasmMainMiB: iF
        }
      }, ZF = function(FF) {
        let {
          client: jF,
          playedS: pF,
          hidden: HF,
          snapshot: oF
        } = FF;
        const vF = [`client=${null!==jF&&void 0!==jF?jF:"none"}`];
        null !== pF && vF.push(`playedS=${pF}`);
        const WF = oF.pageAgeS;
        "number" === typeof WF && vF.push(`pageAgeS=${WF}`), vF.push("hidden=" + (HF ? 1 : 0));
        for (const KF of tF) {
          const FF = oF[KF];
          "number" === typeof FF && Number.isFinite(FF) && vF.push(`${KF}=${FF}`)
        }
        return vF.join(" ")
      }(lF);
      if (!(0, oF.u)()) return void(0, oF.m)("memory", ZF);
      qF.push(ZF);
      const yF = gF < zF && function(FF) {
        let {
          client: jF,
          playedS: pF,
          hidden: HF,
          snapshot: oF
        } = FF;
        return "home" === jF && !0 === oF.afterJoin && !HF && null !== pF && pF < KF
      }(lF);
      yF && gF++, (yF || qF.length >= WF) && sF()
    }

    function sF() {
      for (const FF of qF.splice(0))(0, oF.m)("memory", FF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);