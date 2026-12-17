export const id = 78;
export const ids = [78];
export const modules = {
  56726: (UU, jU, eU) => {
    eU.d(jU, {
      SpawnDebug: () => KU
    });
    var nU = eU(1731);
    const FU = 6e4;

    function OU(UU) {
      return `${UU[0].toFixed(1)}, ${UU[1].toFixed(1)}, ${UU[2].toFixed(1)}`
    }

    function pU(UU) {
      return UU ? "stored" : "NOT stored"
    }
    class KU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = UU, this.now = jU, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = UU, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, nU.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(UU) {
        return [this.source.chunkLoaded(UU[0], UU[1], UU[2]), this.source.chunkLoaded(UU[0], UU[1] - 1, UU[2])]
      }
      poll() {
        const UU = this.now(),
          jU = this.position,
          eU = this.source.position(jU) && Number.isFinite(jU[0]) && Number.isFinite(jU[1]) && Number.isFinite(jU[2]);
        if (this.spawnMs < 0) {
          if (eU) {
            this.spawnMs = UU;
            const [eU, FU] = this.chunks(jU);
            (0, nU.h)("spawn", `spawn at ${OU(jU)}, ${Math.round(UU-this.joinedMs)} ms after join: chunk ${pU(eU)}, chunk under ${pU(FU)}`), eU && FU && this.stop()
          } else UU - this.joinedMs >= FU && ((0, nU.h)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [KU, TU] = eU ? this.chunks(jU) : [!1, !1];
        if (KU && TU)(0, nU.h)("spawn", `chunk and chunk under stored ${Math.round(UU-this.spawnMs)} ms after spawn, at ${OU(jU)}`), this.stop();
        else if (UU - this.spawnMs >= FU) {
          const UU = eU ? `at ${OU(jU)}: chunk ${pU(KU)}, chunk under ${pU(TU)}` : "position unknown";
          (0, nU.h)("spawn", `chunks still not both stored 60 s after spawn, ${UU}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);