export const id = 51;
export const ids = [51];
export const modules = {
  5834: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      startMemoryDebug: () => ie
    });
    var Be = Pe(2610),
      fe = Pe(4115);
    const Ee = 6e4,
      Ne = 5,
      Qe = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS", "canvasMP", "msaa"];
    const Fe = 900,
      ge = 30;
    var Ue = Pe(698);
    const Ke = [];
    let ke = 0;

    function ie() {
      (0, fe.s)() && (0, fe.C)(me), de(), setInterval(de, Ee)
    }

    function de() {
      var ee;
      const {
        client: Me,
        playedS: Pe,
        snapshot: Ee
      } = (0, Ue.t)(), ie = null !== (ee = Ee.wasmMainMiB) && void 0 !== ee ? ee : function() {
        try {
          return (0, Ue.Q)((0, Be.v)().buffer.byteLength)
        } catch {
          return null
        }
      }(), de = {
        client: Me,
        playedS: Pe,
        hidden: document.hidden,
        snapshot: {
          ...Ee,
          wasmMainMiB: ie
        }
      }, Oe = function(ee) {
        let {
          client: Me,
          playedS: Pe,
          hidden: Be,
          snapshot: fe
        } = ee;
        const Ee = [`client=${null!==Me&&void 0!==Me?Me:"none"}`];
        null !== Pe && Ee.push(`playedS=${Pe}`);
        const Ne = fe.pageAgeS;
        "number" === typeof Ne && Ee.push(`pageAgeS=${Ne}`), Ee.push("hidden=" + (Be ? 1 : 0));
        for (const Fe of Qe) {
          const ee = fe[Fe];
          "number" === typeof ee && Number.isFinite(ee) && Ee.push(`${Fe}=${ee}`)
        }
        return Ee.join(" ")
      }(de);
      if (!(0, fe.s)()) return void(0, fe.j)("memory", Oe);
      Ke.push(Oe);
      const Re = ke < ge && function(ee) {
        let {
          client: Me,
          playedS: Pe,
          hidden: Be,
          snapshot: fe
        } = ee;
        return "home" === Me && !0 === fe.afterJoin && !Be && null !== Pe && Pe < Fe
      }(de);
      Re && ke++, (Re || Ke.length >= Ne) && me()
    }

    function me() {
      for (const ee of Ke.splice(0))(0, fe.j)("memory", ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);