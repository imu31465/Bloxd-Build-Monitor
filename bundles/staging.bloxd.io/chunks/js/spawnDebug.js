export const id = 73;
export const ids = [73];
export const modules = {
  54227: (ff, tf, If) => {
    If.d(tf, {
      SpawnDebug: () => Ef
    });
    var bf = If(2847);
    const ef = 6e4;

    function Lf(ff) {
      return `${ff[0].toFixed(1)}, ${ff[1].toFixed(1)}, ${ff[2].toFixed(1)}`
    }

    function nf(ff) {
      return ff ? "stored" : "NOT stored"
    }
    class Ef {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ff, this.now = tf, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ff, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, bf.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ff) {
        return [this.source.chunkLoaded(ff[0], ff[1], ff[2]), this.source.chunkLoaded(ff[0], ff[1] - 1, ff[2])]
      }
      poll() {
        const ff = this.now(),
          tf = this.position,
          If = this.source.position(tf) && Number.isFinite(tf[0]) && Number.isFinite(tf[1]) && Number.isFinite(tf[2]);
        if (this.spawnMs < 0) {
          if (If) {
            this.spawnMs = ff;
            const [If, ef] = this.chunks(tf);
            (0, bf.i)("spawn", `spawn at ${Lf(tf)}, ${Math.round(ff-this.joinedMs)} ms after join: chunk ${nf(If)}, chunk under ${nf(ef)}`), If && ef && this.stop()
          } else ff - this.joinedMs >= ef && ((0, bf.i)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [Ef, af] = If ? this.chunks(tf) : [!1, !1];
        if (Ef && af)(0, bf.i)("spawn", `chunk and chunk under stored ${Math.round(ff-this.spawnMs)} ms after spawn, at ${Lf(tf)}`), this.stop();
        else if (ff - this.spawnMs >= ef) {
          const ff = If ? `at ${Lf(tf)}: chunk ${nf(Ef)}, chunk under ${nf(af)}` : "position unknown";
          (0, bf.i)("spawn", `chunks still not both stored 60 s after spawn, ${ff}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);