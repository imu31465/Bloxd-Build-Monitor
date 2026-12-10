export const id = 289;
export const ids = [289];
export const modules = {
  42028: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      reportShaderPackCouldntRun: () => Df,
      reportShaderPackFailedInGame: () => zf,
      reportShaderPackSession: () => uf
    });
    var bf = If(723),
      ef = If(861),
      Lf = If(1811),
      nf = If(2200),
      Ef = If(1827),
      af = If(40265),
      df = If(1198),
      sf = If(5163);

    function Df(ff) {
      (0, nf.reportClientError)("matchmake_failed", ff, bf.o[bf.o.SHADER_PACK])
    }

    function zf() {
      Df("shaderPack:failedToCompile"), sf.shaderPackPage.loadActive().then((async ff => {
        if (null !== ff && void 0 !== ff && ff.presetCopy) {
          const {
            turnOffFailedPreset: tf
          } = await If.e(170).then((() => If(8792)));
          await tf(ff.presetCopy)
        }
      })).catch((ff => {
        console.error("Failed to turn off the shader pack preset", ff)
      }))
    }
    async function uf(ff, tf) {
      var If;
      const bf = null === (If = await sf.shaderPackPage.preload()) || void 0 === If ? void 0 : If.listing,
        nf = (0, af.b)();
      bf && null !== nf && await Ef.d.reportShaderPackSession(ff, {
        packId: bf.packId,
        sourceHash: bf.sourceHash,
        game: (0, Lf.f)(tf, ef.C, "other"),
        playSessionId: nf,
        visitSessionId: (0, df.getVisitSessionId)()
      })
    }
  },
  40265: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf,
      c: () => sf,
      d: () => uf,
      h: () => Df
    });
    var bf = If(452),
      ef = If(1119),
      Lf = If(1200),
      nf = If(36);
    const Ef = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      af = "playSessionGameNameWithVariation",
      df = "wasMatchmakePlayer";

    function sf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
      (0, Lf.g)(ff, Ef)
    }

    function Df() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).setItem(df, !0)
    }

    function zf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
      return (0, Lf.e)(ff, Ef)
    }

    function uf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf.m;
      const If = (0, Lf.e)(tf, Ef),
        sf = function(ff) {
          const tf = ff.getItem(af);
          return "string" !== typeof tf ? null : tf
        }(tf),
        Df = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).getItem(df)
        }(tf);
      let zf;
      return zf = null !== If && null !== sf && (0, Lf.f)(tf, Ef) && function(ff, tf, If) {
          const ef = (0, bf.Tb)(ff),
            Lf = (0, bf.Tb)(tf),
            nf = (0, bf.Pb)(ff),
            Ef = (0, bf.Pb)(tf);
          return !(ef !== Lf || !If) || ef === Lf && nf === Ef
        }(sf, ff, Df) ? If : (0, ef.h)(), (0, Lf.k)(tf, Ef, zf), tf.setItem(af, ff),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).removeItem(df)
        }(tf), zf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);