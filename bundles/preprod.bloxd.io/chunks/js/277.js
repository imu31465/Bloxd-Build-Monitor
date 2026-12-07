export const id = 277;
export const ids = [277];
export const modules = {
  39580: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      capturePreviewPicture: () => ib,
      holdPreviewsLow: () => Xb,
      openLiveFigure: () => kb,
      pageRenderBackend: () => wb,
      rasterNametag: () => Ab.rasterNametag,
      yoursOnly: () => Fb
    });
    var Yb = Qb(36893),
      Vb = Qb(36881),
      Hb = Qb(4768),
      Sb = Qb(5536),
      rb = Qb(39157),
      fb = Qb(39177),
      mb = Qb(39181),
      Ab = Qb(39186);
    const Fb = !0;

    function wb() {
      return "js"
    }

    function Xb() {
      return () => {}
    }

    function Gb() {
      return new Promise((bb => {
        requestAnimationFrame((() => {
          bb()
        }))
      }))
    }
    const Tb = {
      resize: () => {},
      turn: () => {},
      readHitMask: () => {},
      hitMask: () => null,
      close: () => {}
    };

    function kb(bb, Lb, Qb, Ab) {
      let Fb;
      try {
        Fb = Vb.e.openCharacter(bb, "player")
      } catch (Nb) {
        return console.warn("[loading-character] your figure couldn't open", Nb), Tb
      }
      let wb = !1,
        Xb = {
          alpha: Yb.c.player.yaw,
          beta: Yb.c.player.pitch
        },
        kb = null,
        ib = 0;
      const ab = () => !wb && Fb.isReady(),
        lb = () => Fb.dev.canvas();
      return Fb.ready.then((() => !wb && (Fb.playEmote(null), (0, mb.f)(Fb, Lb, (bb => {
        bb()
      }))))).then((async bb => {
        ab() && await async function(bb, Lb, Qb) {
          for (let Yb = Qb; Yb > 0; Yb--) {
            if (await Gb(), !Lb()) return !1;
            const Qb = bb();
            if (Qb.isConnected && (0, fb.d)(Qb)) return !0
          }
          return !1
        }(lb, ab, mb.e) && (Qb(!0), bb && await async function(bb, Lb, Qb) {
          for (let Yb = mb.e; Yb > 0; Yb--) {
            if (!Lb() || !bb().isConnected) return;
            const Yb = (0, rb.d)(bb()),
              Vb = (0, rb.j)(Yb);
            if (null === Vb) return;
            if ("SF" === Qb.wanted(Vb.height)) return void Qb.SF();
            const Hb = (0, Sb.k)(),
              fb = (0, rb.i)(Yb);
            if (null !== fb) return void Qb.taken(fb, Vb.height, Hb);
            await Gb()
          }
        }(lb, ab, Ab))
      })).catch((bb => {
        console.warn("[loading-character] your figure couldn't draw", bb)
      })), {
        resize: (bb, Lb) => {
          Fb.resize(bb, Lb)
        },
        turn: (bb, Lb) => {
          ab() && (Xb = (0, Hb.k)(Xb, bb, Lb), Fb.setOrbit({
            yaw: Xb.alpha,
            pitch: Xb.beta
          }))
        },
        readHitMask: () => {
          const bb = ++ib;
          (async () => {
            for (let Lb = mb.e; Lb > 0; Lb--) {
              if (await Gb(), !ab() || bb !== ib) return;
              const Lb = lb(),
                Qb = Lb.isConnected ? (0, fb.h)(Lb) : null;
              if (null !== Qb) return void(kb = Qb)
            }
          })()
        },
        hitMask: () => kb,
        close: () => {
          wb = !0, Fb.close()
        }
      }
    }
    async function ib(bb, Lb) {
      await Gb();
      for (let Qb = mb.e; Qb > 0; Qb--) {
        if (await Gb(), !Lb() || !bb.isConnected) return null;
        const Qb = (0, rb.i)((0, rb.d)(bb));
        if (null !== Qb) return Qb
      }
      return null
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);