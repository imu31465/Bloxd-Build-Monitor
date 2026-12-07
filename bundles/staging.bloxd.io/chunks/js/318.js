export const id = 318;
export const ids = [318];
export const modules = {
  43969: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      playDocsSound: () => fb
    });
    var Yb = Qb(6887),
      Vb = Qb(39763),
      Hb = Qb(1484),
      Sb = Qb(39766);
    const rb = new Map;

    function fb(bb, Lb, Qb, fb, mb) {
      let Ab, Fb = 0;
      if (Lb) Ab = new Yb.Howl({
        src: [`${Hb.clientSideServerUrls.staticUrl}/sounds/music/${bb}.mp3`],
        html5: !0,
        volume: Qb
      });
      else {
        const Lb = (0, Vb.v)(bb);
        Fb = Lb.ms / 1e3, Ab = rb.get(bb), Ab || (Ab = new Yb.Howl({
          src: [...Lb.src],
          volume: 1
        }), rb.set(bb, Ab))
      }
      const wb = Lb ? Ab.play() : Ab.play(Sb.c);
      Ab.volume(Qb, wb), fb > 0 && Ab.seek(fb, wb);
      const Xb = () => {
        const bb = Ab.duration();
        return Lb || bb > 0 ? bb : Fb
      };
      let Gb = !1;
      const Tb = bb => {
          Gb || (Gb = !0, Ab.off("play", kb, wb), Ab.off("end", ib, wb), Ab.off("loaderror", lb), Ab.off("playerror", ab, wb), Lb && Ab.unload(), mb.onEnd(bb))
        },
        kb = () => {
          mb.onPlay(Xb())
        },
        ib = () => {
          Tb(!1)
        },
        ab = (Lb, Qb) => {
          console.error(`Could not play docs sound ${bb}`, Qb), Tb(!0)
        },
        lb = (Qb, Yb) => {
          Lb || rb.get(bb) !== Ab || (rb.delete(bb), Ab.unload()), ab(Qb, Yb)
        };
      return Ab.on("play", kb, wb), Ab.once("end", ib, wb), Ab.once("loaderror", lb), Ab.once("playerror", ab, wb), {
        pause: () => {
          Ab.pause(wb)
        },
        resume: () => {
          Ab.play(wb)
        },
        seek: bb => {
          const Lb = Xb(),
            Qb = Math.max(bb, 0);
          Ab.seek(Lb > 0 ? Math.min(Qb, Lb) : Qb, wb)
        },
        KJ: () => {
          const bb = Ab.seek(wb);
          return "number" === typeof bb ? Math.max(0, bb) : 0
        },
        getDuration: Xb,
        setVolume: bb => {
          Ab.volume(bb, wb)
        },
        stop: () => {
          Gb || (Ab.stop(wb), Tb(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);