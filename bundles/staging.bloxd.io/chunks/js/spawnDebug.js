export const id = 72;
export const ids = [72];
export const modules = {
  57994: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      POLL_MS: () => ON,
      SpawnDebug: () => HN,
      WATCH_MS: () => VN
    });
    var tN = eN(2892);
    const ON = 250,
      VN = 6e4;

    function uN(NN) {
      return `${NN[0].toFixed(1)}, ${NN[1].toFixed(1)}, ${NN[2].toFixed(1)}`
    }

    function KN(NN) {
      return NN ? "stored" : "NOT stored"
    }
    class HN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = NN, this.now = nN, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = NN, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), ON)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, tN.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(NN) {
        return [this.source.chunkLoaded(NN[0], NN[1], NN[2]), this.source.chunkLoaded(NN[0], NN[1] - 1, NN[2])]
      }
      poll() {
        const NN = this.now(),
          nN = this.position,
          eN = this.source.position(nN) && Number.isFinite(nN[0]) && Number.isFinite(nN[1]) && Number.isFinite(nN[2]);
        if (this.spawnMs < 0) {
          if (eN) {
            this.spawnMs = NN;
            const [eN, ON] = this.chunks(nN);
            (0, tN.l)("spawn", `spawn at ${uN(nN)}, ${Math.round(NN-this.joinedMs)} ms after join: chunk ${KN(eN)}, chunk under ${KN(ON)}`), eN && ON && this.stop()
          } else NN - this.joinedMs >= VN && ((0, tN.l)("spawn", `no spawn position ${VN/1e3} s after join`), this.stop());
          return
        }
        const [ON, HN] = eN ? this.chunks(nN) : [!1, !1];
        if (ON && HN)(0, tN.l)("spawn", `chunk and chunk under stored ${Math.round(NN-this.spawnMs)} ms after spawn, at ${uN(nN)}`), this.stop();
        else if (NN - this.spawnMs >= VN) {
          const NN = eN ? `at ${uN(nN)}: chunk ${KN(ON)}, chunk under ${KN(HN)}` : "position unknown";
          (0, tN.l)("spawn", `chunks still not both stored ${VN/1e3} s after spawn, ${NN}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);