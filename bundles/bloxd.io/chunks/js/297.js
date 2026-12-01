export const id = 297;
export const ids = [297];
export const modules = {
  42832: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      playDocsSound: () => Fe
    });
    var Be = Pe(6016),
      fe = Pe(38855),
      Ee = Pe(1363),
      Ne = Pe(38859);
    const Qe = new Map;

    function Fe(ee, Me, Pe, Fe, ge) {
      let Ue, Ke = 0;
      if (Me) Ue = new Be.Howl({
        src: [`${Ee.clientSideServerUrls.staticUrl}/sounds/music/${ee}.mp3`],
        html5: !0,
        volume: Pe
      });
      else {
        const Me = (0, fe.y)(ee);
        Ke = Me.ms / 1e3, Ue = Qe.get(ee), Ue || (Ue = new Be.Howl({
          src: [...Me.src],
          volume: 1
        }), Qe.set(ee, Ue))
      }
      const ke = Me ? Ue.play() : Ue.play(Ne.b);
      Ue.volume(Pe, ke), Fe > 0 && Ue.seek(Fe, ke);
      const ie = () => {
        const ee = Ue.duration();
        return Me || ee > 0 ? ee : Ke
      };
      let de = !1;
      const me = ee => {
          de || (de = !0, Ue.off("play", Oe, ke), Ue.off("end", Re, ke), Ue.off("loaderror", Ze), Ue.off("playerror", ue, ke), Me && Ue.unload(), ge.onEnd(ee))
        },
        Oe = () => {
          ge.onPlay(ie())
        },
        Re = () => {
          me(!1)
        },
        ue = (Me, Pe) => {
          console.error(`Could not play docs sound ${ee}`, Pe), me(!0)
        },
        Ze = (Pe, Be) => {
          Me || Qe.get(ee) !== Ue || (Qe.delete(ee), Ue.unload()), ue(Pe, Be)
        };
      return Ue.on("play", Oe, ke), Ue.once("end", Re, ke), Ue.once("loaderror", Ze), Ue.once("playerror", ue, ke), {
        pause: () => {
          Ue.pause(ke)
        },
        resume: () => {
          Ue.play(ke)
        },
        seek: ee => {
          const Me = ie(),
            Pe = Math.max(ee, 0);
          Ue.seek(Me > 0 ? Math.min(Pe, Me) : Pe, ke)
        },
        pI: () => {
          const ee = Ue.seek(ke);
          return "number" === typeof ee ? Math.max(0, ee) : 0
        },
        getDuration: ie,
        setVolume: ee => {
          Ue.volume(ee, ke)
        },
        stop: () => {
          de || (Ue.stop(ke), me(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);