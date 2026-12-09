export const id = 320;
export const ids = [320];
export const modules = {
  44238: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      playDocsSound: () => Ye
    });
    var le = je(6908),
      Me = je(39981),
      ae = je(1426),
      Re = je(39983);
    const ne = new Map;

    function Ye(ee, Qe, je, Ye, re) {
      let oe, Ke = 0;
      if (Qe) oe = new le.Howl({
        src: [`${ae.clientSideServerUrls.staticUrl}/sounds/music/${ee}.mp3`],
        html5: !0,
        volume: je
      });
      else {
        const Qe = (0, Me.u)(ee);
        Ke = Qe.ms / 1e3, oe = ne.get(ee), oe || (oe = new le.Howl({
          src: [...Qe.src],
          volume: 1
        }), ne.set(ee, oe))
      }
      const ie = Qe ? oe.play() : oe.play(Re.b);
      oe.volume(je, ie), Ye > 0 && oe.seek(Ye, ie);
      const Ae = () => {
        const ee = oe.duration();
        return Qe || ee > 0 ? ee : Ke
      };
      let we = !1;
      const fe = ee => {
          we || (we = !0, oe.off("play", Ne, ie), oe.off("end", Pe, ie), oe.off("loaderror", pe), oe.off("playerror", me, ie), Qe && oe.unload(), re.onEnd(ee))
        },
        Ne = () => {
          re.onPlay(Ae())
        },
        Pe = () => {
          fe(!1)
        },
        me = (Qe, je) => {
          console.error(`Could not play docs sound ${ee}`, je), fe(!0)
        },
        pe = (je, le) => {
          Qe || ne.get(ee) !== oe || (ne.delete(ee), oe.unload()), me(je, le)
        };
      return oe.on("play", Ne, ie), oe.once("end", Pe, ie), oe.once("loaderror", pe), oe.once("playerror", me, ie), {
        pause: () => {
          oe.pause(ie)
        },
        resume: () => {
          oe.play(ie)
        },
        seek: ee => {
          const Qe = Ae(),
            je = Math.max(ee, 0);
          oe.seek(Qe > 0 ? Math.min(je, Qe) : je, ie)
        },
        nG: () => {
          const ee = oe.seek(ie);
          return "number" === typeof ee ? Math.max(0, ee) : 0
        },
        getDuration: Ae,
        setVolume: ee => {
          oe.volume(ee, ie)
        },
        stop: () => {
          we || (oe.stop(ie), fe(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);