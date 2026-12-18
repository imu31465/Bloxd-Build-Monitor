export const id = 78;
export const ids = [78];
export const modules = {
  56033: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      SpawnDebug: () => te
    });
    var Me = Ne(1723);
    const qe = 6e4;

    function ye(ee) {
      return `${ee[0].toFixed(1)}, ${ee[1].toFixed(1)}, ${ee[2].toFixed(1)}`
    }

    function Ye(ee) {
      return ee ? "stored" : "NOT stored"
    }
    class te {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = ee, this.now = Pe, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = ee, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), 250)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, Me.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(ee) {
        return [this.source.chunkLoaded(ee[0], ee[1], ee[2]), this.source.chunkLoaded(ee[0], ee[1] - 1, ee[2])]
      }
      poll() {
        const ee = this.now(),
          Pe = this.position,
          Ne = this.source.position(Pe) && Number.isFinite(Pe[0]) && Number.isFinite(Pe[1]) && Number.isFinite(Pe[2]);
        if (this.spawnMs < 0) {
          if (Ne) {
            this.spawnMs = ee;
            const [Ne, qe] = this.chunks(Pe);
            (0, Me.l)("spawn", `spawn at ${ye(Pe)}, ${Math.round(ee-this.joinedMs)} ms after join: chunk ${Ye(Ne)}, chunk under ${Ye(qe)}`), Ne && qe && this.stop()
          } else ee - this.joinedMs >= qe && ((0, Me.l)("spawn", "no spawn position 60 s after join"), this.stop());
          return
        }
        const [te, le] = Ne ? this.chunks(Pe) : [!1, !1];
        if (te && le)(0, Me.l)("spawn", `chunk and chunk under stored ${Math.round(ee-this.spawnMs)} ms after spawn, at ${ye(Pe)}`), this.stop();
        else if (ee - this.spawnMs >= qe) {
          const ee = Ne ? `at ${ye(Pe)}: chunk ${Ye(te)}, chunk under ${Ye(le)}` : "position unknown";
          (0, Me.l)("spawn", `chunks still not both stored 60 s after spawn, ${ee}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);