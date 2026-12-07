export const id = 287;
export const ids = [287];
export const modules = {
  42954: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      reportShaderPackCouldntRun: () => sx,
      reportShaderPackFailedInGame: () => ax,
      reportShaderPackSession: () => wx
    });
    var Zx = gx(739),
      Px = gx(897),
      Ux = gx(1825),
      bx = gx(2215),
      Fx = gx(1834),
      fx = gx(39935),
      zx = gx(1061),
      kx = gx(4873);

    function sx(xx) {
      (0, bx.reportClientError)("matchmake_failed", xx, Zx.i[Zx.i.SHADER_PACK])
    }

    function ax() {
      sx("shaderPack:failedToCompile"), kx.shaderPackPage.loadActive().then((async xx => {
        if (null !== xx && void 0 !== xx && xx.presetCopy) {
          const {
            turnOffFailedPreset: px
          } = await gx.e(162).then((() => gx(8720)));
          await px(xx.presetCopy)
        }
      })).catch((xx => {
        console.error("Failed to turn off the shader pack preset", xx)
      }))
    }
    async function wx(xx, px) {
      var gx;
      const Zx = null === (gx = await kx.shaderPackPage.preload()) || void 0 === gx ? void 0 : gx.listing,
        bx = (0, fx.d)();
      Zx && null !== bx && await Fx.e.reportShaderPackSession(xx, {
        packId: Zx.packId,
        sourceHash: Zx.sourceHash,
        game: (0, Ux.e)(px, Px.A, "other"),
        playSessionId: bx,
        visitSessionId: (0, zx.getVisitSessionId)()
      })
    }
  },
  39935: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => kx,
      i: () => wx,
      j: () => sx
    });
    var Zx = gx(488),
      Px = gx(1056),
      Ux = gx(1064),
      bx = gx(47);
    const Fx = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fx = "playSessionGameNameWithVariation",
      zx = "wasMatchmakePlayer";

    function kx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      (0, Ux.h)(xx, Fx)
    }

    function sx() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).setItem(zx, !0)
    }

    function ax() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g;
      return (0, Ux.c)(xx, Fx)
    }

    function wx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bx.g;
      const gx = (0, Ux.c)(px, Fx),
        kx = function(xx) {
          const px = xx.getItem(fx);
          return "string" !== typeof px ? null : px
        }(px),
        sx = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).getItem(zx)
        }(px);
      let ax;
      return ax = null !== gx && null !== kx && (0, Ux.f)(px, Fx) && function(xx, px, gx) {
          const Px = (0, Zx.ac)(xx),
            Ux = (0, Zx.ac)(px),
            bx = (0, Zx.Zb)(xx),
            Fx = (0, Zx.Zb)(px);
          return !(Px !== Ux || !gx) || Px === Ux && bx === Fx
        }(kx, xx, sx) ? gx : (0, Px.e)(), (0, Ux.l)(px, Fx, ax), px.setItem(fx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bx.g).removeItem(zx)
        }(px), ax
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);