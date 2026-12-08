export const id = 278;
export const ids = [278];
export const modules = {
  39854: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      capturePreviewPicture: () => xP,
      holdPreviewsLow: () => vP,
      openLiveFigure: () => pP,
      pageRenderBackend: () => jP,
      rasterNametag: () => IP.rasterNametag,
      yoursOnly: () => gP
    });
    var AP = RP(37190),
      fP = RP(37184),
      sP = RP(4882),
      SP = RP(5640),
      GP = RP(39487),
      lP = RP(39503),
      wP = RP(39507),
      IP = RP(39513);
    const gP = !0;

    function jP() {
      return "js"
    }

    function vP() {
      return () => {}
    }

    function yP() {
      return new Promise((PP => {
        requestAnimationFrame((() => {
          PP()
        }))
      }))
    }
    const zP = {
      resize: () => {},
      turn: () => {},
      readHitMask: () => {},
      hitMask: () => null,
      close: () => {}
    };

    function pP(PP, JP, RP, IP) {
      let gP;
      try {
        gP = fP.i.openCharacter(PP, "player")
      } catch (ZP) {
        return console.warn("[loading-character] your figure couldn't open", ZP), zP
      }
      let jP = !1,
        vP = {
          alpha: AP.d.player.yaw,
          beta: AP.d.player.pitch
        },
        pP = null,
        xP = 0;
      const LP = () => !jP && gP.isReady(),
        HP = () => gP.dev.canvas();
      return gP.ready.then((() => !jP && (gP.playEmote(null), (0, wP.d)(gP, JP, (PP => {
        PP()
      }))))).then((async PP => {
        LP() && await async function(PP, JP, RP) {
          for (let AP = RP; AP > 0; AP--) {
            if (await yP(), !JP()) return !1;
            const RP = PP();
            if (RP.isConnected && (0, lP.d)(RP)) return !0
          }
          return !1
        }(HP, LP, wP.c) && (RP(!0), PP && await async function(PP, JP, RP) {
          for (let AP = wP.c; AP > 0; AP--) {
            if (!JP() || !PP().isConnected) return;
            const AP = (0, GP.b)(PP()),
              fP = (0, GP.j)(AP);
            if (null === fP) return;
            if ("jg" === RP.wanted(fP.height)) return void RP.jg();
            const sP = (0, SP.q)(),
              lP = (0, GP.g)(AP);
            if (null !== lP) return void RP.taken(lP, fP.height, sP);
            await yP()
          }
        }(HP, LP, IP))
      })).catch((PP => {
        console.warn("[loading-character] your figure couldn't draw", PP)
      })), {
        resize: (PP, JP) => {
          gP.resize(PP, JP)
        },
        turn: (PP, JP) => {
          LP() && (vP = (0, sP.g)(vP, PP, JP), gP.setOrbit({
            yaw: vP.alpha,
            pitch: vP.beta
          }))
        },
        readHitMask: () => {
          const PP = ++xP;
          (async () => {
            for (let JP = wP.c; JP > 0; JP--) {
              if (await yP(), !LP() || PP !== xP) return;
              const JP = HP(),
                RP = JP.isConnected ? (0, lP.h)(JP) : null;
              if (null !== RP) return void(pP = RP)
            }
          })()
        },
        hitMask: () => pP,
        close: () => {
          jP = !0, gP.close()
        }
      }
    }
    async function xP(PP, JP) {
      await yP();
      for (let RP = wP.c; RP > 0; RP--) {
        if (await yP(), !JP() || !PP.isConnected) return null;
        const RP = (0, GP.g)((0, GP.b)(PP));
        if (null !== RP) return RP
      }
      return null
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);