export const id = 78;
export const ids = [78];
export const modules = {
  56310: (kk, Rk, jk) => {
    jk.d(Rk, {
      SpawnDebug: () => Tk
    });
    var rk = jk(1720);
    const Yk = 6e4;

    function Qk(kk) {
      return `${kk[0].toFixed(1)}, ${kk[1].toFixed(1)}, ${kk[2].toFixed(1)}`
    }

    function wk(kk) {
      return kk ? "stored" : "NOT stored"
    }
    class Tk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = kk, this.now = Rk, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = kk, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, rk.k)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(kk) {
        return [this.source.chunkLoaded(kk[0], kk[1], kk[2]), this.source.chunkLoaded(kk[0], kk[1] - 1, kk[2])]
      }
      poll() {
        const kk = this.now(),
          Rk = this.position,
          jk = this.source.position(Rk) && Number.isFinite(Rk[0]) && Number.isFinite(Rk[1]) && Number.isFinite(Rk[2]);
        if (this.spawnMs < 0) {
          if (jk) {
            this.spawnMs = kk;
            const [jk, Yk] = this.chunks(Rk);
            (0, rk.k)("spawn", `spawn at ${Qk(Rk)}, ${Math.round(kk-this.joinedMs)} ms after join: chunk ${wk(jk)}, chunk under ${wk(Yk)}`), jk && Yk && this.stop()
          } else kk - this.joinedMs >= Yk && ((0, rk.k)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [Tk, ck] = jk ? this.chunks(Rk) : [!1, !1];
        if (Tk && ck)(0, rk.k)("spawn", `chunk and chunk under stored ${Math.round(kk-this.spawnMs)} ms after spawn, at ${Qk(Rk)}`), this.stop();
        else if (kk - this.spawnMs >= Yk) {
          const kk = jk ? `at ${Qk(Rk)}: chunk ${wk(Tk)}, chunk under ${wk(ck)}` : "position unknown";
          (0, rk.k)("spawn", `chunks still not both stored 60 s after spawn, ${kk}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);