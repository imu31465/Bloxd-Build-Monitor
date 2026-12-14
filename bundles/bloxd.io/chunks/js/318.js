export const id = 318;
export const ids = [318];
export const modules = {
  42366: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      playDocsSound: () => VY
    });
    var lY = bY(7544),
      HY = bY(12515),
      vY = bY(1521),
      qY = bY(12510);
    const BY = new Map;

    function VY(YY, QY, bY, VY, yY) {
      let pY, ZY = 0;
      if (QY) pY = new lY.Howl({
        src: [`${vY.clientSideServerUrls.staticUrl}/sounds/music/${YY}.mp3`],
        html5: !0,
        volume: bY
      });
      else {
        const QY = (0, HY.s)(YY);
        ZY = QY.ms / 1e3, pY = BY.get(YY), pY || (pY = new lY.Howl({
          src: [...QY.src],
          volume: 1
        }), BY.set(YY, pY))
      }
      const fY = QY ? pY.play() : pY.play(qY.c);
      (0, qY.d)(pY, bY, fY), VY > 0 && pY.seek(VY, fY);
      const CY = () => {
        const YY = pY.duration();
        return QY || YY > 0 ? YY : ZY
      };
      let oY = !1;
      const FY = YY => {
          oY || (oY = !0, pY.off("play", xY, fY), pY.off("end", KY, fY), pY.off("loaderror", DY), pY.off("playerror", eY, fY), QY && pY.unload(), yY.onEnd(YY))
        },
        xY = () => {
          yY.onPlay(CY())
        },
        KY = () => {
          FY(!1)
        },
        eY = (QY, bY) => {
          console.error(`Could not play docs sound ${YY}`, bY), FY(!0)
        },
        DY = (bY, lY) => {
          QY || BY.get(YY) !== pY || (BY.delete(YY), pY.unload()), eY(bY, lY)
        };
      return pY.on("play", xY, fY), pY.once("end", KY, fY), pY.once("loaderror", DY), pY.once("playerror", eY, fY), {
        pause: () => {
          pY.pause(fY)
        },
        resume: () => {
          pY.play(fY)
        },
        seek: YY => {
          const QY = CY(),
            bY = Math.max(YY, 0);
          pY.seek(QY > 0 ? Math.min(bY, QY) : bY, fY)
        },
        PD: () => {
          const YY = pY.seek(fY);
          return "number" === typeof YY ? Math.max(0, YY) : 0
        },
        getDuration: CY,
        setVolume: YY => {
          (0, qY.d)(pY, YY, fY)
        },
        stop: () => {
          oY || (pY.stop(fY), FY(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);