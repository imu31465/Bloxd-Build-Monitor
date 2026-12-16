export const id = 327;
export const ids = [327];
export const modules = {
  43811: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      reportLowDroppedToClassic: () => Qw,
      reportShaderPackCouldntRun: () => tw,
      reportShaderPackFailedInGame: () => ew,
      reportShaderPackSession: () => hw
    });
    var Fw = Uw(776),
      Dw = Uw(943),
      uw = Uw(1987),
      jw = Uw(2414),
      pw = Uw(1998),
      ow = Uw(41747),
      Lw = Uw(1235),
      Kw = Uw(5685);

    function tw(ww) {
      (0, jw.reportClientError)("matchmake_failed", ww, Fw.n[Fw.n.SHADER_PACK])
    }

    function ew() {
      tw("shaderPack:failedToCompile"), Kw.shaderPackPage.loadActivePreset().then((async ww => {
        if (null !== ww && void 0 !== ww && ww.presetCopy) {
          const {
            turnOffFailedPreset: Pw
          } = await Uw.e(186).then((() => Uw(9659)));
          await Pw(ww.presetCopy)
        }
      })).catch((ww => {
        console.error("Failed to turn off the shader pack preset", ww)
      }))
    }

    function Qw() {
      tw("shaderPack:lowDroppedToClassic")
    }
    async function hw(ww, Pw) {
      var Uw;
      const Fw = null === (Uw = await Kw.shaderPackPage.preload()) || void 0 === Uw ? void 0 : Uw.listing,
        jw = (0, ow.d)();
      Fw && null !== jw && await pw.e.reportShaderPackSession(ww, {
        packId: Fw.packId,
        sourceHash: Fw.sourceHash,
        game: (0, uw.i)(Pw, Dw.z, "other"),
        playSessionId: jw,
        visitSessionId: (0, Lw.getVisitSessionId)()
      })
    }
  },
  41747: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      g: () => Kw,
      k: () => Qw,
      n: () => tw
    });
    var Fw = Uw(472),
      Dw = Uw(1153),
      uw = Uw(1240),
      jw = Uw(36);
    const pw = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ow = "playSessionGameNameWithVariation",
      Lw = "wasMatchmakePlayer";

    function Kw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k;
      (0, uw.e)(ww, pw)
    }

    function tw() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).setItem(Lw, !0)
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k;
      return (0, uw.c)(ww, pw)
    }

    function Qw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw.k;
      const Uw = (0, uw.c)(Pw, pw),
        Kw = function(ww) {
          const Pw = ww.getItem(ow);
          return "string" !== typeof Pw ? null : Pw
        }(Pw),
        tw = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).getItem(Lw)
        }(Pw);
      let ew;
      return ew = null !== Uw && null !== Kw && (0, uw.d)(Pw, pw) && function(ww, Pw, Uw) {
          const Dw = (0, Fw.Wb)(ww),
            uw = (0, Fw.Wb)(Pw),
            jw = (0, Fw.Tb)(ww),
            pw = (0, Fw.Tb)(Pw);
          return !(Dw !== uw || !Uw) || Dw === uw && jw === pw
        }(Kw, ww, tw) ? Uw : (0, Dw.d)(), (0, uw.i)(Pw, pw, ew), Pw.setItem(ow, ww),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).removeItem(Lw)
        }(Pw), ew
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);