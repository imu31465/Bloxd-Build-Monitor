export const id = 72;
export const ids = [72];
export const modules = {
  57792: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      POLL_MS: () => fP,
      SpawnDebug: () => lP,
      WATCH_MS: () => sP
    });
    var AP = RP(4492);
    const fP = 250,
      sP = 6e4;

    function SP(PP) {
      return `${PP[0].toFixed(1)}, ${PP[1].toFixed(1)}, ${PP[2].toFixed(1)}`
    }

    function GP(PP) {
      return PP ? "stored" : "NOT stored"
    }
    class lP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.source = PP, this.now = JP, this.position = [NaN, NaN, NaN], this.timer = null, this.joinedMs = 0, this.spawnMs = -1
      }
      joined() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.now();
        this.stop(), this.joinedMs = PP, this.spawnMs = -1, this.timer = setInterval((() => {
          this.poll()
        }), fP)
      }
      left() {
        null !== this.timer && this.spawnMs >= 0 && (0, AP.e)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
      }
      stop() {
        null !== this.timer && (clearInterval(this.timer), this.timer = null)
      }
      chunks(PP) {
        return [this.source.chunkLoaded(PP[0], PP[1], PP[2]), this.source.chunkLoaded(PP[0], PP[1] - 1, PP[2])]
      }
      poll() {
        const PP = this.now(),
          JP = this.position,
          RP = this.source.position(JP) && Number.isFinite(JP[0]) && Number.isFinite(JP[1]) && Number.isFinite(JP[2]);
        if (this.spawnMs < 0) {
          if (RP) {
            this.spawnMs = PP;
            const [RP, fP] = this.chunks(JP);
            (0, AP.e)("spawn", `spawn at ${SP(JP)}, ${Math.round(PP-this.joinedMs)} ms after join: chunk ${GP(RP)}, chunk under ${GP(fP)}`), RP && fP && this.stop()
          } else PP - this.joinedMs >= sP && ((0, AP.e)("spawn", `no spawn position ${sP/1e3} s after join`), this.stop());
          return
        }
        const [fP, lP] = RP ? this.chunks(JP) : [!1, !1];
        if (fP && lP)(0, AP.e)("spawn", `chunk and chunk under stored ${Math.round(PP-this.spawnMs)} ms after spawn, at ${SP(JP)}`), this.stop();
        else if (PP - this.spawnMs >= sP) {
          const PP = RP ? `at ${SP(JP)}: chunk ${GP(fP)}, chunk under ${GP(lP)}` : "position unknown";
          (0, AP.e)("spawn", `chunks still not both stored ${sP/1e3} s after spawn, ${PP}`), this.stop()
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);