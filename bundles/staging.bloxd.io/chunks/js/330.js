export const id = 330;
export const ids = [330];
export const modules = {
  44022: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      reportLowDroppedToClassic: () => Ek,
      reportShaderPackCouldntRun: () => Ak,
      reportShaderPackFailedInGame: () => Ck,
      reportShaderPackSession: () => Gk
    });
    var rk = jk(761),
      Yk = jk(920),
      Qk = jk(2005),
      wk = jk(2421),
      Tk = jk(2015),
      ck = jk(41976),
      yk = jk(1245),
      Uk = jk(5713);

    function Ak(kk) {
      (0, wk.reportClientError)("matchmake_failed", kk, rk.k[rk.k.SHADER_PACK])
    }

    function Ck() {
      Ak("shaderPack:failedToCompile"), Uk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: Rk
          } = await jk.e(196).then((() => jk(10138)));
          await Rk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: kk
          } = await Promise.resolve().then((() => jk(5802)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the shader pack preset", kk)
      }))
    }

    function Ek() {
      Ak("shaderPack:lowDroppedToClassic"), Uk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: Rk
          } = await jk.e(196).then((() => jk(10138)));
          await Rk(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: kk
          } = await Promise.resolve().then((() => jk(5802)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the Low WebGL2 dropped", kk)
      }))
    }
    async function Gk(kk, Rk) {
      var jk;
      const rk = null === (jk = await Uk.shaderPackPage.preload()) || void 0 === jk ? void 0 : jk.listing,
        wk = (0, ck.d)();
      rk && null !== wk && await Tk.d.reportShaderPackSession(kk, {
        packId: rk.packId,
        sourceHash: rk.sourceHash,
        game: (0, Qk.f)(Rk, Yk.C, "other"),
        playSessionId: wk,
        visitSessionId: (0, yk.getVisitSessionId)()
      })
    }
  },
  41976: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      h: () => Uk,
      i: () => Ek,
      k: () => Ak
    });
    var rk = jk(472),
      Yk = jk(1158),
      Qk = jk(1247),
      wk = jk(39);
    const Tk = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ck = "playSessionGameNameWithVariation",
      yk = "wasMatchmakePlayer";

    function Uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
      (0, Qk.f)(kk, Tk)
    }

    function Ak() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).setItem(yk, !0)
    }

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
      return (0, Qk.b)(kk, Tk)
    }

    function Ek(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.m;
      const jk = (0, Qk.b)(Rk, Tk),
        Uk = function(kk) {
          const Rk = kk.getItem(ck);
          return "string" !== typeof Rk ? null : Rk
        }(Rk),
        Ak = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).getItem(yk)
        }(Rk);
      let Ck;
      return Ck = null !== jk && null !== Uk && (0, Qk.c)(Rk, Tk) && function(kk, Rk, jk) {
          const Yk = (0, rk.Tb)(kk),
            Qk = (0, rk.Tb)(Rk),
            wk = (0, rk.Qb)(kk),
            Tk = (0, rk.Qb)(Rk);
          return !(Yk !== Qk || !jk) || Yk === Qk && wk === Tk
        }(Uk, kk, Ak) ? jk : (0, Yk.f)(), (0, Qk.h)(Rk, Tk, Ck), Rk.setItem(ck, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).removeItem(yk)
        }(Rk), Ck
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);