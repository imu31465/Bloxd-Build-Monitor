export const id = 318;
export const ids = [318];
export const modules = {
  42101: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      playDocsSound: () => ap
    });
    var Zp = gp(7501),
      Tp = gp(12324),
      zp = gp(1531),
      Op = gp(12316);
    const Dp = new Map;

    function ap(pp, op, gp, ap, Bp) {
      let Ip, lp = 0;
      if (op) Ip = new Zp.Howl({
        src: [`${zp.clientSideServerUrls.staticUrl}/sounds/music/${pp}.mp3`],
        html5: !0,
        volume: gp
      });
      else {
        const op = (0, Tp.u)(pp);
        lp = op.ms / 1e3, Ip = Dp.get(pp), Ip || (Ip = new Zp.Howl({
          src: [...op.src],
          volume: 1
        }), Dp.set(pp, Ip))
      }
      const bp = op ? Ip.play() : Ip.play(Op.e);
      (0, Op.h)(Ip, gp, bp), ap > 0 && Ip.seek(ap, bp);
      const jp = () => {
        const pp = Ip.duration();
        return op || pp > 0 ? pp : lp
      };
      let qp = !1;
      const Cp = pp => {
          qp || (qp = !0, Ip.off("play", ip, bp), Ip.off("end", Up, bp), Ip.off("loaderror", dp), Ip.off("playerror", rp, bp), op && Ip.unload(), Bp.onEnd(pp))
        },
        ip = () => {
          Bp.onPlay(jp())
        },
        Up = () => {
          Cp(!1)
        },
        rp = (op, gp) => {
          console.error(`Could not play docs sound ${pp}`, gp), Cp(!0)
        },
        dp = (gp, Zp) => {
          op || Dp.get(pp) !== Ip || (Dp.delete(pp), Ip.unload()), rp(gp, Zp)
        };
      return Ip.on("play", ip, bp), Ip.once("end", Up, bp), Ip.once("loaderror", dp), Ip.once("playerror", rp, bp), {
        pause: () => {
          Ip.pause(bp)
        },
        resume: () => {
          Ip.play(bp)
        },
        seek: pp => {
          const op = jp(),
            gp = Math.max(pp, 0);
          Ip.seek(op > 0 ? Math.min(gp, op) : gp, bp)
        },
        kS: () => {
          const pp = Ip.seek(bp);
          return "number" === typeof pp ? Math.max(0, pp) : 0
        },
        getDuration: jp,
        setVolume: pp => {
          (0, Op.h)(Ip, pp, bp)
        },
        stop: () => {
          qp || (Ip.stop(bp), Cp(!1))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);