export const id = 76;
export const ids = [76];
export const modules = {
  56173: (kk, ek, Ck) => {
    Ck.d(ek, {
      SpawnDebug: () => ik
    });
    var Xk = Ck(2417);
    const Sk = 6e4;

    function Tk(kk) {
      return `${kk[0].toFixed(1)}, ${kk[1].toFixed(1)}, ${kk[2].toFixed(1)}`
    }

    function wk(kk) {
      return kk ? "stored" : "NOT stored"
    }
    class ik {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = kk, this.now = ek, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = kk, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Xk.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(kk) {
        return [this.source.chunkLoaded(kk[0], kk[1], kk[2]), this.source.chunkLoaded(kk[0], kk[1] - 1, kk[2])]
      }
      poll() {
        const kk = this.now(),
          ek = this.position,
          Ck = this.source.position(ek) && Number.isFinite(ek[0]) && Number.isFinite(ek[1]) && Number.isFinite(ek[2]);
        if (this.spawnMs < 0) {
          if (Ck) {
            this.spawnMs = kk;
            const [Ck, Sk] = this.chunks(ek);
            (0, Xk.i)("spawn", `spawn at ${Tk(ek)}, ${Math.round(kk-this.joinedMs)} ms after join: chunk ${wk(Ck)}, chunk under ${wk(Sk)}`), Ck && Sk && this.stop()
          } else kk - this.joinedMs >= Sk && ((0, Xk.i)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [ik, Gk] = Ck ? this.chunks(ek) : [!1, !1];
        if (ik && Gk)(0, Xk.i)("spawn", `chunk and chunk under stored ${Math.round(kk-this.spawnMs)} ms after spawn, at ${Tk(ek)}`), this.stop();
        else if (kk - this.spawnMs >= Sk) {
          const kk = Ck ? `at ${Tk(ek)}: chunk ${wk(ik)}, chunk under ${wk(Gk)}` : "position unknown";
          (0, Xk.i)("spawn", `chunks still not both stored 60 s after spawn, ${kk}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);