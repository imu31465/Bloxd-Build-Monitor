export const id = 339;
export const ids = [339];
export const modules = {
  42631: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      playDocsSound: () => le
    });
    var Me = Ne(7918),
      qe = Ne(13351),
      ye = Ne(1541),
      Ye = Ne(13347);
    const te = new Map;

    function le(ee, Pe, Ne, le, se) {
      let Qe, xe = 0;
      if (Pe) Qe = new Me.Howl({
        src: [`${ye.clientSideServerUrls.staticUrl}/sounds/music/${ee}.mp3`],
        html5: !0,
        volume: Ne
      });
      else {
        const Pe = (0, qe.q)(ee);
        xe = Pe.ms / 1e3, Qe = te.get(ee), Qe || (Qe = new Me.Howl({
          src: [...Pe.src],
          volume: 1
        }), te.set(ee, Qe))
      }
      const Re = Pe ? Qe.play() : Qe.play(Ye.d);
      (0, Ye.f)(Qe, Ne, Re), le > 0 && Qe.seek(le, Re);
      const Le = () => {
        const ee = Qe.duration();
        return Pe || ee > 0 ? ee : xe
      };
      let me = !1;
      const he = ee => {
          me || (me = !0, Qe.off("play", ue, Re), Qe.off("end", He, Re), Qe.off("loaderror", de), Qe.off("playerror", Xe, Re), Pe && Qe.unload(), se.onEnd(ee))
        },
        ue = () => {
          se.onPlay(Le())
        },
        He = () => {
          he(!1)
        },
        Xe = (Pe, Ne) => {
          console.error(`Could not play docs sound ${ee}`, Ne), he(!0)
        },
        de = (Ne, Me) => {
          Pe || te.get(ee) !== Qe || (te.delete(ee), Qe.unload()), Xe(Ne, Me)
        };
      return Qe.on("play", ue, Re), Qe.once("end", He, Re), Qe.once("loaderror", de), Qe.once("playerror", Xe, Re), {
        pause: () => {
          Qe.pause(Re)
        },
        resume: () => {
          Qe.play(Re)
        },
        seek: ee => {
          const Pe = Le(),
            Ne = Math.max(ee, 0);
          Qe.seek(Pe > 0 ? Math.min(Ne, Pe) : Ne, Re)
        },
        oV: () => {
          const ee = Qe.seek(Re);
          return "number" === typeof ee ? Math.max(0, ee) : 0
        },
        getDuration: Le,
        setVolume: ee => {
          (0, Ye.f)(Qe, ee, Re)
        },
        stop: () => {
          me || (Qe.stop(Re), he(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);