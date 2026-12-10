export const id = 73;
export const ids = [73];
export const modules = {
  54230: (rr, Wr, or) => {
    or.d(Wr, {
      SpawnDebug: () => dr
    });
    var mr = or(2763);
    const xr = 6e4;

    function Vr(rr) {
      return `${rr[0].toFixed(1)}, ${rr[1].toFixed(1)}, ${rr[2].toFixed(1)}`
    }

    function Zr(rr) {
      return rr ? "stored" : "NOT stored"
    }
    class dr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = rr, this.now = Wr, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = rr, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, mr.k)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(rr) {
        return [this.source.chunkLoaded(rr[0], rr[1], rr[2]), this.source.chunkLoaded(rr[0], rr[1] - 1, rr[2])]
      }
      poll() {
        const rr = this.now(),
          Wr = this.position,
          or = this.source.position(Wr) && Number.isFinite(Wr[0]) && Number.isFinite(Wr[1]) && Number.isFinite(Wr[2]);
        if (this.spawnMs < 0) {
          if (or) {
            this.spawnMs = rr;
            const [or, xr] = this.chunks(Wr);
            (0, mr.k)("spawn", `spawn at ${Vr(Wr)}, ${Math.round(rr-this.joinedMs)} ms after join: chunk ${Zr(or)}, chunk under ${Zr(xr)}`), or && xr && this.stop()
          } else rr - this.joinedMs >= xr && ((0, mr.k)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [dr, Rr] = or ? this.chunks(Wr) : [!1, !1];
        if (dr && Rr)(0, mr.k)("spawn", `chunk and chunk under stored ${Math.round(rr-this.spawnMs)} ms after spawn, at ${Vr(Wr)}`), this.stop();
        else if (rr - this.spawnMs >= xr) {
          const rr = or ? `at ${Vr(Wr)}: chunk ${Zr(dr)}, chunk under ${Zr(Rr)}` : "position unknown";
          (0, mr.k)("spawn", `chunks still not both stored 60 s after spawn, ${rr}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);