export const id = 48;
export const ids = [48];
export const modules = {
  5506: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      startMemoryDebug: () => Jt
    });
    var dt = bt(2395),
      qt = bt(3942);
    const Kt = 6e4,
      Wt = 5,
      Dt = ["wasmMainMiB", "wasmWorkersMiB", "jsHeapMiB", "gpuMiB", "footprintMiB", "footprintBudgetMiB", "decodedAudioMiB", "storedChunks", "knownChunks", "liveParticleSystems", "renderDistance", "sheds", "gcFull60s", "gcHighS"];
    var Qt = bt(672);
    const Ct = [];

    function Jt() {
      (0, qt.t)() && (0, qt.y)(pt), Vt(), setInterval(Vt, Kt)
    }

    function Vt() {
      var tt;
      const {
        client: jt,
        playedS: bt,
        snapshot: Kt
      } = (0, Qt.p)(), Jt = null !== (tt = Kt.wasmMainMiB) && void 0 !== tt ? tt : function() {
        try {
          return (0, Qt.Q)((0, dt.x)().buffer.byteLength)
        } catch {
          return null
        }
      }(), Vt = function(tt) {
        let {
          client: jt,
          playedS: bt,
          hidden: dt,
          snapshot: qt
        } = tt;
        const Kt = [`client=${null!==jt&&void 0!==jt?jt:"none"}`];
        null !== bt && Kt.push(`playedS=${bt}`);
        const Wt = qt.pageAgeS;
        "number" === typeof Wt && Kt.push(`pageAgeS=${Wt}`), Kt.push("hidden=" + (dt ? 1 : 0));
        for (const Qt of Dt) {
          const tt = qt[Qt];
          "number" === typeof tt && Number.isFinite(tt) && Kt.push(`${Qt}=${tt}`)
        }
        return Kt.join(" ")
      }({
        client: jt,
        playedS: bt,
        hidden: document.hidden,
        snapshot: {
          ...Kt,
          wasmMainMiB: Jt
        }
      });
      (0, qt.t)() ? (Ct.push(Vt), Ct.length >= Wt && pt()) : (0, qt.k)("memory", Vt)
    }

    function pt() {
      for (const tt of Ct.splice(0))(0, qt.k)("memory", tt)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);