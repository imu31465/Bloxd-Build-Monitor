export const id = 291;
export const ids = [291];
export const modules = {
  42337: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      playDocsSound: () => LC
    });
    var oC = lC(5990),
      aC = lC(38480),
      PC = lC(1321),
      AC = lC(38488);
    const KC = new Map;

    function LC(CC, DC, lC, LC, vC) {
      let bC, cC = 0;
      if (DC) bC = new oC.Howl({
        src: [`${PC.clientSideServerUrls.staticUrl}/sounds/music/${CC}.mp3`],
        html5: !0,
        volume: lC
      });
      else {
        const DC = (0, aC.y)(CC);
        cC = DC.ms / 1e3, bC = KC.get(CC), bC || (bC = new oC.Howl({
          src: [...DC.src],
          volume: 1
        }), KC.set(CC, bC))
      }
      const hC = DC ? bC.play() : bC.play(AC.c);
      bC.volume(lC, hC), LC > 0 && bC.seek(LC, hC);
      const kC = () => {
        const CC = bC.duration();
        return DC || CC > 0 ? CC : cC
      };
      let QC = !1;
      const rC = CC => {
          QC || (QC = !0, bC.off("play", yC, hC), bC.off("end", iC, hC), bC.off("loaderror", RC), bC.off("playerror", XC, hC), DC && bC.unload(), vC.onEnd(CC))
        },
        yC = () => {
          vC.onPlay(kC())
        },
        iC = () => {
          rC(!1)
        },
        XC = (DC, lC) => {
          console.error(`Could not play docs sound ${CC}`, lC), rC(!0)
        },
        RC = (lC, oC) => {
          DC || KC.get(CC) !== bC || (KC.delete(CC), bC.unload()), XC(lC, oC)
        };
      return bC.on("play", yC, hC), bC.once("end", iC, hC), bC.once("loaderror", RC), bC.once("playerror", XC, hC), {
        pause: () => {
          bC.pause(hC)
        },
        resume: () => {
          bC.play(hC)
        },
        seek: CC => {
          const DC = kC(),
            lC = Math.max(CC, 0);
          bC.seek(DC > 0 ? Math.min(lC, DC) : lC, hC)
        },
        ZE: () => {
          const CC = bC.seek(hC);
          return "number" === typeof CC ? Math.max(0, CC) : 0
        },
        getDuration: kC,
        setVolume: CC => {
          bC.volume(CC, hC)
        },
        stop: () => {
          QC || (bC.stop(hC), rC(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);