export const id = 73;
export const ids = [73];
export const modules = {
  54371: (TT, wT, NT) => {
    NT.d(wT, {
      SpawnDebug: () => YT
    });
    var dT = NT(1608);
    const yT = 6e4;

    function rT(TT) {
      return `${TT[0].toFixed(1)}, ${TT[1].toFixed(1)}, ${TT[2].toFixed(1)}`
    }

    function xT(TT) {
      return TT ? "stored" : "NOT stored"
    }
    class YT {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = TT, this.now = wT, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = TT, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, dT.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(TT) {
        return [this.source.chunkLoaded(TT[0], TT[1], TT[2]), this.source.chunkLoaded(TT[0], TT[1] - 1, TT[2])]
      }
      poll() {
        const TT = this.now(),
          wT = this.position,
          NT = this.source.position(wT) && Number.isFinite(wT[0]) && Number.isFinite(wT[1]) && Number.isFinite(wT[2]);
        if (this.spawnMs < 0) {
          if (NT) {
            this.spawnMs = TT;
            const [NT, yT] = this.chunks(wT);
            (0, dT.h)("spawn", `spawn at ${rT(wT)}, ${Math.round(TT-this.joinedMs)} ms after join: chunk ${xT(NT)}, chunk under ${xT(yT)}`), NT && yT && this.stop()
          } else TT - this.joinedMs >= yT && ((0, dT.h)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [YT, GT] = NT ? this.chunks(wT) : [!1, !1];
        if (YT && GT)(0, dT.h)("spawn", `chunk and chunk under stored ${Math.round(TT-this.spawnMs)} ms after spawn, at ${rT(wT)}`), this.stop();
        else if (TT - this.spawnMs >= yT) {
          const TT = NT ? `at ${rT(wT)}: chunk ${xT(YT)}, chunk under ${xT(GT)}` : "position unknown";
          (0, dT.h)("spawn", `chunks still not both stored 60 s after spawn, ${TT}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);