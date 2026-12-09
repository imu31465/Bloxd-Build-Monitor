export const id = 72;
export const ids = [72];
export const modules = {
  57556: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      POLL_MS: () => Me,
      SpawnDebug: () => Ye,
      WATCH_MS: () => ae
    });
    var le = je(4462);
    const Me = 250,
      ae = 6e4;

    function Re(ee) {
      return `${ee[0].toFixed(1)}, ${ee[1].toFixed(1)}, ${ee[2].toFixed(1)}`
    }

    function ne(ee) {
      return ee ? "stored" : "NOT stored"
    }
    class Ye {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ee, this.now = Qe, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ee, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), Me)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, le.p)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ee) {
        return [this.source.chunkLoaded(ee[0], ee[1], ee[2]), this.source.chunkLoaded(ee[0], ee[1] - 1, ee[2])]
      }
      poll() {
        const ee = this.now(),
          Qe = this.position,
          je = this.source.position(Qe) && Number.isFinite(Qe[0]) && Number.isFinite(Qe[1]) && Number.isFinite(Qe[2]);
        if (this.spawnMs < 0) {
          if (je) {
            this.spawnMs = ee;
            const [je, Me] = this.chunks(Qe);
            (0, le.p)("spawn", `spawn at ${Re(Qe)}, ${Math.round(ee-this.joinedMs)} ms after join: chunk ${ne(je)}, chunk under ${ne(Me)}`), je && Me && this.stop()
          } else ee - this.joinedMs >= ae && ((0, le.p)("spawn", `no spawn position ${ae/1e3} s after join`), this.stop());
          return
        }
        const [Me, Ye] = je ? this.chunks(Qe) : [!1, !1];
        if (Me && Ye)(0, le.p)("spawn", `chunk and chunk under stored ${Math.round(ee-this.spawnMs)} ms after spawn, at ${Re(Qe)}`), this.stop();
        else if (ee - this.spawnMs >= ae) {
          const ee = je ? `at ${Re(Qe)}: chunk ${ne(Me)}, chunk under ${ne(Ye)}` : "position unknown";
          (0, le.p)("spawn", `chunks still not both stored ${ae/1e3} s after spawn, ${ee}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);