export const id = 295;
export const ids = [295];
export const modules = {
  42223: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      reportShaderPackCouldntRun: () => px,
      reportShaderPackFailedInGame: () => hx,
      reportShaderPackSession: () => Px
    });
    var Kx = Hx(727),
      rx = Hx(864),
      vx = Hx(1828),
      Bx = Hx(2225),
      ox = Hx(1834),
      fx = Hx(40441),
      cx = Hx(1171),
      Tx = Hx(5269);

    function px(xx) {
      (0, Bx.reportClientError)("matchmake_failed", xx, Kx.q[Kx.q.SHADER_PACK])
    }

    function hx() {
      px("shaderPack:failedToCompile"), Tx.shaderPackPage.loadActivePreset().then((async xx => {
        if (null !== xx && void 0 !== xx && xx.presetCopy) {
          const {
            turnOffFailedPreset: Ex
          } = await Hx.e(174).then((() => Hx(9069)));
          await Ex(xx.presetCopy)
        }
      })).catch((xx => {
        console.error("Failed to turn off the shader pack preset", xx)
      }))
    }
    async function Px(xx, Ex) {
      var Hx;
      const Kx = null === (Hx = await Tx.shaderPackPage.preload()) || void 0 === Hx ? void 0 : Hx.listing,
        Bx = (0, fx.d)();
      Kx && null !== Bx && await ox.d.reportShaderPackSession(xx, {
        packId: Kx.packId,
        sourceHash: Kx.sourceHash,
        game: (0, vx.i)(Ex, rx.y, "other"),
        playSessionId: Bx,
        visitSessionId: (0, cx.getVisitSessionId)()
      })
    }
  },
  40441: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      g: () => Tx,
      j: () => Px,
      n: () => px
    });
    var Kx = Hx(468),
      rx = Hx(1105),
      vx = Hx(1176),
      Bx = Hx(42);
    const ox = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fx = "playSessionGameNameWithVariation",
      cx = "wasMatchmakePlayer";

    function Tx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
      (0, vx.h)(xx, ox)
    }

    function px() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
    }

    function hx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
      return (0, vx.e)(xx, ox)
    }

    function Px(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
      const Hx = (0, vx.e)(Ex, ox),
        Tx = function(xx) {
          const Ex = xx.getItem(fx);
          return "string" !== typeof Ex ? null : Ex
        }(Ex),
        px = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
        }(Ex);
      let hx;
      return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
          const rx = (0, Kx.Vb)(xx),
            vx = (0, Kx.Vb)(Ex),
            Bx = (0, Kx.Qb)(xx),
            ox = (0, Kx.Qb)(Ex);
          return !(rx !== vx || !Hx) || rx === vx && Bx === ox
        }(Tx, xx, px) ? Hx : (0, rx.g)(), (0, vx.l)(Ex, ox, hx), Ex.setItem(fx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).removeItem(cx)
        }(Ex), hx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);