export const id = 311;
export const ids = [311];
export const modules = {
  41095: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      playDocsSound: () => GT
    });
    var dT = NT(7311),
      yT = NT(12045),
      rT = NT(1424),
      xT = NT(12043);
    const YT = new Map;

    function GT(TT, wT, NT, GT, oT) {
      let VT, hT = 0;
      if (wT) VT = new dT.Howl({
        src: [`${rT.clientSideServerUrls.staticUrl}/sounds/music/${TT}.mp3`],
        html5: !0,
        volume: NT
      });
      else {
        const wT = (0, yT.q)(TT);
        hT = wT.ms / 1e3, VT = YT.get(TT), VT || (VT = new dT.Howl({
          src: [...wT.src],
          volume: 1
        }), YT.set(TT, VT))
      }
      const mT = wT ? VT.play() : VT.play(xT.b);
      (0, xT.f)(VT, NT, mT), GT > 0 && VT.seek(GT, mT);
      const WT = () => {
        const TT = VT.duration();
        return wT || TT > 0 ? TT : hT
      };
      let BT = !1;
      const FT = TT => {
          BT || (BT = !0, VT.off("play", RT, mT), VT.off("end", ST, mT), VT.off("loaderror", DT), VT.off("playerror", AT, mT), wT && VT.unload(), oT.onEnd(TT))
        },
        RT = () => {
          oT.onPlay(WT())
        },
        ST = () => {
          FT(!1)
        },
        AT = (wT, NT) => {
          console.error(`Could not play docs sound ${TT}`, NT), FT(!0)
        },
        DT = (NT, dT) => {
          wT || YT.get(TT) !== VT || (YT.delete(TT), VT.unload()), AT(NT, dT)
        };
      return VT.on("play", RT, mT), VT.once("end", ST, mT), VT.once("loaderror", DT), VT.once("playerror", AT, mT), {
        pause: () => {
          VT.pause(mT)
        },
        resume: () => {
          VT.play(mT)
        },
        seek: TT => {
          const wT = WT(),
            NT = Math.max(TT, 0);
          VT.seek(wT > 0 ? Math.min(NT, wT) : NT, mT)
        },
        XM: () => {
          const TT = VT.seek(mT);
          return "number" === typeof TT ? Math.max(0, TT) : 0
        },
        getDuration: WT,
        setVolume: TT => {
          (0, xT.f)(VT, TT, mT)
        },
        stop: () => {
          BT || (VT.stop(mT), FT(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);