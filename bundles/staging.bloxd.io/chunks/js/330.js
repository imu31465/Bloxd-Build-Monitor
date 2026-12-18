export const id = 330;
export const ids = [330];
export const modules = {
  43839: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      reportLowDroppedToClassic: () => Le,
      reportShaderPackCouldntRun: () => xe,
      reportShaderPackFailedInGame: () => Re,
      reportShaderPackSession: () => me
    });
    var Me = Ne(742),
      qe = Ne(916),
      ye = Ne(1998),
      Ye = Ne(2429),
      te = Ne(2006),
      le = Ne(41760),
      se = Ne(1235),
      Qe = Ne(5762);

    function xe(ee) {
      (0, Ye.reportClientError)("matchmake_failed", ee, Me.m[Me.m.SHADER_PACK])
    }

    function Re() {
      xe("shaderPack:failedToCompile"), Qe.shaderPackPage.loadActivePreset().then((async ee => {
        if (null !== ee && void 0 !== ee && ee.presetCopy) {
          const {
            turnOffFailedPreset: Pe
          } = await Ne.e(196).then((() => Ne(10251)));
          await Pe(ee.presetCopy)
        } else if (null !== ee && void 0 !== ee && ee.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: ee
          } = await Promise.resolve().then((() => Ne(5839)));
          ee()
        }
      })).catch((ee => {
        console.error("Failed to turn off the shader pack preset", ee)
      }))
    }

    function Le() {
      xe("shaderPack:lowDroppedToClassic"), Qe.shaderPackPage.loadActivePreset().then((async ee => {
        if (null !== ee && void 0 !== ee && ee.presetCopy) {
          const {
            turnOffFailedPreset: Pe
          } = await Ne.e(196).then((() => Ne(10251)));
          await Pe(ee.presetCopy)
        } else if (null !== ee && void 0 !== ee && ee.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: ee
          } = await Promise.resolve().then((() => Ne(5839)));
          ee()
        }
      })).catch((ee => {
        console.error("Failed to turn off the Low WebGL2 dropped", ee)
      }))
    }
    async function me(ee, Pe) {
      var Ne;
      const Me = null === (Ne = await Qe.shaderPackPage.preload()) || void 0 === Ne ? void 0 : Ne.listing,
        Ye = (0, le.e)();
      Me && null !== Ye && await te.c.reportShaderPackSession(ee, {
        packId: Me.packId,
        sourceHash: Me.sourceHash,
        game: (0, ye.e)(Pe, qe.I, "other"),
        playSessionId: Ye,
        visitSessionId: (0, se.getVisitSessionId)()
      })
    }
  },
  41760: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => Qe,
      j: () => Le,
      n: () => xe
    });
    var Me = Ne(459),
      qe = Ne(1133),
      ye = Ne(1238),
      Ye = Ne(37);
    const te = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      le = "playSessionGameNameWithVariation",
      se = "wasMatchmakePlayer";

    function Qe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
      (0, ye.g)(ee, te)
    }

    function xe() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).setItem(se, !0)
    }

    function Re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
      return (0, ye.b)(ee, te)
    }

    function Le(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.n;
      const Ne = (0, ye.b)(Pe, te),
        Qe = function(ee) {
          const Pe = ee.getItem(le);
          return "string" !== typeof Pe ? null : Pe
        }(Pe),
        xe = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).getItem(se)
        }(Pe);
      let Re;
      return Re = null !== Ne && null !== Qe && (0, ye.d)(Pe, te) && function(ee, Pe, Ne) {
          const qe = (0, Me.Qb)(ee),
            ye = (0, Me.Qb)(Pe),
            Ye = (0, Me.Jb)(ee),
            te = (0, Me.Jb)(Pe);
          return !(qe !== ye || !Ne) || qe === ye && Ye === te
        }(Qe, ee, xe) ? Ne : (0, qe.d)(), (0, ye.k)(Pe, te, Re), Pe.setItem(le, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).removeItem(se)
        }(Pe), Re
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);