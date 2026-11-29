export const id = 285;
export const ids = [285];
export const modules = {
  41771: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      playDocsSound: () => iX
    });
    var fX = CX(5599),
      aX = CX(37839),
      nX = CX(1288),
      AX = CX(37846);
    const oX = new Map;

    function iX(XX, RX, CX, iX, LX) {
      let cX, dX = 0;
      if (RX) cX = new fX.Howl({
        src: [`${nX.clientSideServerUrls.staticUrl}/sounds/music/${XX}.mp3`],
        html5: !0,
        volume: CX
      });
      else {
        const RX = (0, aX.u)(XX);
        dX = RX.ms / 1e3, cX = oX.get(XX), cX || (cX = new fX.Howl({
          src: [...RX.src],
          volume: 1
        }), oX.set(XX, cX))
      }
      const hX = RX ? cX.play() : cX.play(AX.e);
      cX.volume(CX, hX), iX > 0 && cX.seek(iX, hX);
      const PX = () => {
        const XX = cX.duration();
        return RX || XX > 0 ? XX : dX
      };
      let GX = !1;
      const NX = XX => {
          GX || (GX = !0, cX.off("play", eX, hX), cX.off("end", bX, hX), cX.off("loaderror", TX), cX.off("playerror", QX, hX), RX && cX.unload(), LX.onEnd(XX))
        },
        eX = () => {
          LX.onPlay(PX())
        },
        bX = () => {
          NX(!1)
        },
        QX = (RX, CX) => {
          console.error(`Could not play docs sound ${XX}`, CX), NX(!0)
        },
        TX = (CX, fX) => {
          RX || oX.get(XX) !== cX || (oX.delete(XX), cX.unload()), QX(CX, fX)
        };
      return cX.on("play", eX, hX), cX.once("end", bX, hX), cX.once("loaderror", TX), cX.once("playerror", QX, hX), {
        pause: () => {
          cX.pause(hX)
        },
        resume: () => {
          cX.play(hX)
        },
        seek: XX => {
          const RX = PX(),
            CX = Math.max(XX, 0);
          cX.seek(RX > 0 ? Math.min(CX, RX) : CX, hX)
        },
        iW: () => {
          const XX = cX.seek(hX);
          return "number" === typeof XX ? Math.max(0, XX) : 0
        },
        getDuration: PX,
        setVolume: XX => {
          cX.volume(XX, hX)
        },
        stop: () => {
          GX || (cX.stop(hX), NX(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);