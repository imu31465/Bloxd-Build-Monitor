export const id = 297;
export const ids = [297];
export const modules = {
  41148: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      playDocsSound: () => Rr
    });
    var mr = or(7071),
      xr = or(40094),
      Vr = or(1343),
      Zr = or(40100);
    const dr = new Map;

    function Rr(rr, Wr, or, Rr, gr) {
      let Xr, nr = 0;
      if (Wr) Xr = new mr.Howl({
        src: [`${Vr.clientSideServerUrls.staticUrl}/sounds/music/${rr}.mp3`],
        html5: !0,
        volume: or
      });
      else {
        const Wr = (0, xr.u)(rr);
        nr = Wr.ms / 1e3, Xr = dr.get(rr), Xr || (Xr = new mr.Howl({
          src: [...Wr.src],
          volume: 1
        }), dr.set(rr, Xr))
      }
      const Sr = Wr ? Xr.play() : Xr.play(Zr.e);
      Xr.volume(or, Sr), Rr > 0 && Xr.seek(Rr, Sr);
      const Er = () => {
        const rr = Xr.duration();
        return Wr || rr > 0 ? rr : nr
      };
      let Br = !1;
      const Nr = rr => {
          Br || (Br = !0, Xr.off("play", Ur, Sr), Xr.off("end", zr, Sr), Xr.off("loaderror", pr), Xr.off("playerror", Dr, Sr), Wr && Xr.unload(), gr.onEnd(rr))
        },
        Ur = () => {
          gr.onPlay(Er())
        },
        zr = () => {
          Nr(!1)
        },
        Dr = (Wr, or) => {
          console.error(`Could not play docs sound ${rr}`, or), Nr(!0)
        },
        pr = (or, mr) => {
          Wr || dr.get(rr) !== Xr || (dr.delete(rr), Xr.unload()), Dr(or, mr)
        };
      return Xr.on("play", Ur, Sr), Xr.once("end", zr, Sr), Xr.once("loaderror", pr), Xr.once("playerror", Dr, Sr), {
        pause: () => {
          Xr.pause(Sr)
        },
        resume: () => {
          Xr.play(Sr)
        },
        seek: rr => {
          const Wr = Er(),
            or = Math.max(rr, 0);
          Xr.seek(Wr > 0 ? Math.min(or, Wr) : or, Sr)
        },
        GK: () => {
          const rr = Xr.seek(Sr);
          return "number" === typeof rr ? Math.max(0, rr) : 0
        },
        getDuration: Er,
        setVolume: rr => {
          Xr.volume(rr, Sr)
        },
        stop: () => {
          Br || (Xr.stop(Sr), Nr(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);