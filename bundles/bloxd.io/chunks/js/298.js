export const id = 298;
export const ids = [298];
export const modules = {
  42578: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      playDocsSound: () => kr
    });
    var pr = tr(6136),
      sr = tr(38565),
      Kr = tr(1330),
      Cr = tr(38573);
    const br = new Map;

    function kr(rr, Lr, tr, kr, Sr) {
      let Rr, Nr = 0;
      if (Lr) Rr = new pr.Howl({
        src: [`${Kr.clientSideServerUrls.staticUrl}/sounds/music/${rr}.mp3`],
        html5: !0,
        volume: tr
      });
      else {
        const Lr = (0, sr.x)(rr);
        Nr = Lr.ms / 1e3, Rr = br.get(rr), Rr || (Rr = new pr.Howl({
          src: [...Lr.src],
          volume: 1
        }), br.set(rr, Rr))
      }
      const yr = Lr ? Rr.play() : Rr.play(Cr.c);
      Rr.volume(tr, yr), kr > 0 && Rr.seek(kr, yr);
      const qr = () => {
        const rr = Rr.duration();
        return Lr || rr > 0 ? rr : Nr
      };
      let Br = !1;
      const ar = rr => {
          Br || (Br = !0, Rr.off("play", er, yr), Rr.off("end", Zr, yr), Rr.off("loaderror", wr), Rr.off("playerror", vr, yr), Lr && Rr.unload(), Sr.onEnd(rr))
        },
        er = () => {
          Sr.onPlay(qr())
        },
        Zr = () => {
          ar(!1)
        },
        vr = (Lr, tr) => {
          console.error(`Could not play docs sound ${rr}`, tr), ar(!0)
        },
        wr = (tr, pr) => {
          Lr || br.get(rr) !== Rr || (br.delete(rr), Rr.unload()), vr(tr, pr)
        };
      return Rr.on("play", er, yr), Rr.once("end", Zr, yr), Rr.once("loaderror", wr), Rr.once("playerror", vr, yr), {
        pause: () => {
          Rr.pause(yr)
        },
        resume: () => {
          Rr.play(yr)
        },
        seek: rr => {
          const Lr = qr(),
            tr = Math.max(rr, 0);
          Rr.seek(Lr > 0 ? Math.min(tr, Lr) : tr, yr)
        },
        ZH: () => {
          const rr = Rr.seek(yr);
          return "number" === typeof rr ? Math.max(0, rr) : 0
        },
        getDuration: qr,
        setVolume: rr => {
          Rr.volume(rr, yr)
        },
        stop: () => {
          Br || (Rr.stop(yr), ar(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);