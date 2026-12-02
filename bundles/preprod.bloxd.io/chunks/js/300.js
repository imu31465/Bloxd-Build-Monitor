export const id = 300;
export const ids = [300];
export const modules = {
  43135: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      playDocsSound: () => gV
    });
    var tV = PV(6303),
      pV = PV(39215),
      fV = PV(1351),
      IV = PV(39218);
    const SV = new Map;

    function gV(VV, XV, PV, gV, jV) {
      let ZV, cV = 0;
      if (XV) ZV = new tV.Howl({
        src: [`${fV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
        html5: !0,
        volume: PV
      });
      else {
        const XV = (0, pV.y)(VV);
        cV = XV.ms / 1e3, ZV = SV.get(VV), ZV || (ZV = new tV.Howl({
          src: [...XV.src],
          volume: 1
        }), SV.set(VV, ZV))
      }
      const bV = XV ? ZV.play() : ZV.play(IV.e);
      ZV.volume(PV, bV), gV > 0 && ZV.seek(gV, bV);
      const kV = () => {
        const VV = ZV.duration();
        return XV || VV > 0 ? VV : cV
      };
      let LV = !1;
      const TV = VV => {
          LV || (LV = !0, ZV.off("play", wV, bV), ZV.off("end", nV, bV), ZV.off("loaderror", sV), ZV.off("playerror", eV, bV), XV && ZV.unload(), jV.onEnd(VV))
        },
        wV = () => {
          jV.onPlay(kV())
        },
        nV = () => {
          TV(!1)
        },
        eV = (XV, PV) => {
          console.error(`Could not play docs sound ${VV}`, PV), TV(!0)
        },
        sV = (PV, tV) => {
          XV || SV.get(VV) !== ZV || (SV.delete(VV), ZV.unload()), eV(PV, tV)
        };
      return ZV.on("play", wV, bV), ZV.once("end", nV, bV), ZV.once("loaderror", sV), ZV.once("playerror", eV, bV), {
        pause: () => {
          ZV.pause(bV)
        },
        resume: () => {
          ZV.play(bV)
        },
        seek: VV => {
          const XV = kV(),
            PV = Math.max(VV, 0);
          ZV.seek(XV > 0 ? Math.min(PV, XV) : PV, bV)
        },
        jU: () => {
          const VV = ZV.seek(bV);
          return "number" === typeof VV ? Math.max(0, VV) : 0
        },
        getDuration: kV,
        setVolume: VV => {
          ZV.volume(VV, bV)
        },
        stop: () => {
          LV || (ZV.stop(bV), TV(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);