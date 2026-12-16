export const id = 78;
export const ids = [78];
export const modules = {
  56409: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      SpawnDebug: () => pw
    });
    var Fw = Uw(1691);
    const Dw = 6e4;

    function uw(ww) {
      return `${ww[0].toFixed(1)}, ${ww[1].toFixed(1)}, ${ww[2].toFixed(1)}`
    }

    function jw(ww) {
      return ww ? "stored" : "NOT stored"
    }
    class pw {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ww, this.now = Pw, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ww, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Fw.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ww) {
        return [this.source.chunkLoaded(ww[0], ww[1], ww[2]), this.source.chunkLoaded(ww[0], ww[1] - 1, ww[2])]
      }
      poll() {
        const ww = this.now(),
          Pw = this.position,
          Uw = this.source.position(Pw) && Number.isFinite(Pw[0]) && Number.isFinite(Pw[1]) && Number.isFinite(Pw[2]);
        if (this.spawnMs < 0) {
          if (Uw) {
            this.spawnMs = ww;
            const [Uw, Dw] = this.chunks(Pw);
            (0, Fw.i)("spawn", `spawn at ${uw(Pw)}, ${Math.round(ww-this.joinedMs)} ms after join: chunk ${jw(Uw)}, chunk under ${jw(Dw)}`), Uw && Dw && this.stop()
          } else ww - this.joinedMs >= Dw && ((0, Fw.i)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [pw, ow] = Uw ? this.chunks(Pw) : [!1, !1];
        if (pw && ow)(0, Fw.i)("spawn", `chunk and chunk under stored ${Math.round(ww-this.spawnMs)} ms after spawn, at ${uw(Pw)}`), this.stop();
        else if (ww - this.spawnMs >= Dw) {
          const ww = Uw ? `at ${uw(Pw)}: chunk ${jw(pw)}, chunk under ${jw(ow)}` : "position unknown";
          (0, Fw.i)("spawn", `chunks still not both stored 60 s after spawn, ${ww}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);