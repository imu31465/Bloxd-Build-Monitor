export const id = 294;
export const ids = [294];
export const modules = {
  43588: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      reportShaderPackCouldntRun: () => mt,
      reportShaderPackFailedInGame: () => Tt,
      reportShaderPackSession: () => Ot
    });
    var Lt = ht(707),
      Rt = ht(856),
      At = ht(1809),
      bt = ht(2215),
      Ut = ht(1823),
      Gt = ht(40510),
      et = ht(1036),
      kt = ht(5186);

    function mt(tt) {
      (0, bt.reportClientError)("matchmake_failed", tt, Lt.k[Lt.k.SHADER_PACK])
    }

    function Tt() {
      mt("shaderPack:failedToCompile"), kt.shaderPackPage.loadActive().then((async tt => {
        if (null !== tt && void 0 !== tt && tt.presetCopy) {
          const {
            turnOffFailedPreset: pt
          } = await ht.e(162).then((() => ht(9023)));
          await pt(tt.presetCopy)
        }
      })).catch((tt => {
        console.error("Failed to turn off the shader pack preset", tt)
      }))
    }
    async function Ot(tt, pt) {
      var ht;
      const Lt = null === (ht = await kt.shaderPackPage.preload()) || void 0 === ht ? void 0 : ht.listing,
        bt = (0, Gt.b)();
      Lt && null !== bt && await Ut.d.reportShaderPackSession(tt, {
        packId: Lt.packId,
        sourceHash: Lt.sourceHash,
        game: (0, At.g)(pt, Rt.x, "other"),
        playSessionId: bt,
        visitSessionId: (0, et.getVisitSessionId)()
      })
    }
  },
  40510: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt,
      f: () => kt,
      j: () => Ot,
      m: () => mt
    });
    var Lt = ht(432),
      Rt = ht(1033),
      At = ht(1040),
      bt = ht(39);
    const Ut = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gt = "playSessionGameNameWithVariation",
      et = "wasMatchmakePlayer";

    function kt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      (0, At.l)(tt, Ut)
    }

    function mt() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).setItem(et, !0)
    }

    function Tt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h;
      return (0, At.e)(tt, Ut)
    }

    function Ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt.h;
      const ht = (0, At.e)(pt, Ut),
        kt = function(tt) {
          const pt = tt.getItem(Gt);
          return "string" !== typeof pt ? null : pt
        }(pt),
        mt = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).getItem(et)
        }(pt);
      let Tt;
      return Tt = null !== ht && null !== kt && (0, At.h)(pt, Ut) && function(tt, pt, ht) {
          const Rt = (0, Lt.gc)(tt),
            At = (0, Lt.gc)(pt),
            bt = (0, Lt._b)(tt),
            Ut = (0, Lt._b)(pt);
          return !(Rt !== At || !ht) || Rt === At && bt === Ut
        }(kt, tt, mt) ? ht : (0, Rt.c)(), (0, At.p)(pt, Ut, Tt), pt.setItem(Gt, tt),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt.h).removeItem(et)
        }(pt), Tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);