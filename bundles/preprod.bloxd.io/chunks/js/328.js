export const id = 328;
export const ids = [328];
export const modules = {
  44803: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      reportLowDroppedToClassic: () => Kk,
      reportShaderPackCouldntRun: () => dk,
      reportShaderPackFailedInGame: () => uk,
      reportShaderPackSession: () => Qk
    });
    var Xk = Ck(417),
      Sk = Ck(891),
      Tk = Ck(2053),
      wk = Ck(2534),
      ik = Ck(2058),
      Gk = Ck(42911),
      Vk = Ck(1227),
      Yk = Ck(42894);

    function dk(kk) {
      (0, wk.reportClientError)("matchmake_failed", kk, Xk.k[Xk.k.SHADER_PACK])
    }

    function uk() {
      dk("shaderPack:failedToCompile"), Yk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: ek
          } = await Ck.e(202).then((() => Ck(11193)));
          await ek(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: kk
          } = await Promise.resolve().then((() => Ck(6468)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the shader pack preset", kk)
      }))
    }

    function Kk() {
      dk("shaderPack:lowDroppedToClassic"), Yk.shaderPackPage.loadActivePreset().then((async kk => {
        if (null !== kk && void 0 !== kk && kk.presetCopy) {
          const {
            turnOffFailedPreset: ek
          } = await Ck.e(202).then((() => Ck(11193)));
          await ek(kk.presetCopy)
        } else if (null !== kk && void 0 !== kk && kk.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: kk
          } = await Promise.resolve().then((() => Ck(6468)));
          kk()
        }
      })).catch((kk => {
        console.error("Failed to turn off the Low WebGL2 dropped", kk)
      }))
    }
    async function Qk(kk, ek) {
      var Ck;
      const Xk = null === (Ck = await Yk.shaderPackPage.preload()) || void 0 === Ck ? void 0 : Ck.listing,
        wk = (0, Gk.e)();
      Xk && null !== wk && await ik.c.reportShaderPackSession(kk, {
        packId: Xk.packId,
        sourceHash: Xk.sourceHash,
        game: (0, Tk.e)(ek, Sk.E, "other"),
        playSessionId: wk,
        visitSessionId: (0, Vk.g)()
      })
    }
  },
  42911: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      f: () => Yk,
      h: () => Kk,
      k: () => dk
    });
    var Xk = Ck(156),
      Sk = Ck(1148),
      Tk = Ck(1236),
      wk = Ck(34);
    const ik = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gk = "playSessionGameNameWithVariation",
      Vk = "wasMatchmakePlayer";

    function Yk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
      (0, Tk.f)(kk, ik)
    }

    function dk() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).setItem(Vk, !0)
    }

    function uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
      return (0, Tk.c)(kk, ik)
    }

    function Kk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.g;
      const Ck = (0, Tk.c)(ek, ik),
        Yk = function(kk) {
          const ek = kk.getItem(Gk);
          return "string" !== typeof ek ? null : ek
        }(ek),
        dk = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).getItem(Vk)
        }(ek);
      let uk;
      return uk = null !== Ck && null !== Yk && (0, Tk.e)(ek, ik) && function(kk, ek, Ck) {
          const Sk = (0, Xk.Kb)(kk),
            Tk = (0, Xk.Kb)(ek),
            wk = (0, Xk.Db)(kk),
            ik = (0, Xk.Db)(ek);
          return !(Sk !== Tk || !Ck) || Sk === Tk && wk === ik
        }(Yk, kk, dk) ? Ck : (0, Sk.c)(), (0, Tk.i)(ek, ik, uk), ek.setItem(Gk, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).removeItem(Vk)
        }(ek), uk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);