export const id = 338;
export const ids = [338];
export const modules = {
  42637: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      playDocsSound: () => ow
    });
    var Fw = Uw(7858),
      Dw = Uw(12782),
      uw = Uw(1538),
      jw = Uw(12773);
    const pw = new Map;

    function ow(ww, Pw, Uw, ow, Lw) {
      let Kw, tw = 0;
      if (Pw) Kw = new Fw.Howl({
        src: [`${uw.clientSideServerUrls.staticUrl}/sounds/music/${ww}.mp3`],
        html5: !0,
        volume: Uw
      });
      else {
        const Pw = (0, Dw.r)(ww);
        tw = Pw.ms / 1e3, Kw = pw.get(ww), Kw || (Kw = new Fw.Howl({
          src: [...Pw.src],
          volume: 1
        }), pw.set(ww, Kw))
      }
      const ew = Pw ? Kw.play() : Kw.play(jw.c);
      (0, jw.g)(Kw, Uw, ew), ow > 0 && Kw.seek(ow, ew);
      const Qw = () => {
        const ww = Kw.duration();
        return Pw || ww > 0 ? ww : tw
      };
      let hw = !1;
      const Ew = ww => {
          hw || (hw = !0, Kw.off("play", Zw, ew), Kw.off("end", gw, ew), Kw.off("loaderror", nw), Kw.off("playerror", Ww, ew), Pw && Kw.unload(), Lw.onEnd(ww))
        },
        Zw = () => {
          Lw.onPlay(Qw())
        },
        gw = () => {
          Ew(!1)
        },
        Ww = (Pw, Uw) => {
          console.error(`Could not play docs sound ${ww}`, Uw), Ew(!0)
        },
        nw = (Uw, Fw) => {
          Pw || pw.get(ww) !== Kw || (pw.delete(ww), Kw.unload()), Ww(Uw, Fw)
        };
      return Kw.on("play", Zw, ew), Kw.once("end", gw, ew), Kw.once("loaderror", nw), Kw.once("playerror", Ww, ew), {
        pause: () => {
          Kw.pause(ew)
        },
        resume: () => {
          Kw.play(ew)
        },
        seek: ww => {
          const Pw = Qw(),
            Uw = Math.max(ww, 0);
          Kw.seek(Pw > 0 ? Math.min(Uw, Pw) : Uw, ew)
        },
        pH: () => {
          const ww = Kw.seek(ew);
          return "number" === typeof ww ? Math.max(0, ww) : 0
        },
        getDuration: Qw,
        setVolume: ww => {
          (0, jw.g)(Kw, ww, ew)
        },
        stop: () => {
          hw || (Kw.stop(ew), Ew(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);