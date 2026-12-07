export const id = 287;
export const ids = [287];
export const modules = {
  42901: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      reportShaderPackCouldntRun: () => Fb,
      reportShaderPackFailedInGame: () => wb,
      reportShaderPackSession: () => Xb
    });
    var Yb = Qb(725),
      Vb = Qb(885),
      Hb = Qb(1858),
      Sb = Qb(2219),
      rb = Qb(1868),
      fb = Qb(39928),
      mb = Qb(1066),
      Ab = Qb(4848);

    function Fb(bb) {
      (0, Sb.reportClientError)("matchmake_failed", bb, Yb.m[Yb.m.SHADER_PACK])
    }

    function wb() {
      Fb("shaderPack:failedToCompile"), Ab.shaderPackPage.loadActive().then((async bb => {
        if (null !== bb && void 0 !== bb && bb.presetCopy) {
          const {
            turnOffFailedPreset: Lb
          } = await Qb.e(162).then((() => Qb(8678)));
          await Lb(bb.presetCopy)
        }
      })).catch((bb => {
        console.error("Failed to turn off the shader pack preset", bb)
      }))
    }
    async function Xb(bb, Lb) {
      var Qb;
      const Yb = null === (Qb = await Ab.shaderPackPage.preload()) || void 0 === Qb ? void 0 : Qb.listing,
        Sb = (0, fb.e)();
      Yb && null !== Sb && await rb.c.reportShaderPackSession(bb, {
        packId: Yb.packId,
        sourceHash: Yb.sourceHash,
        game: (0, Hb.c)(Lb, Vb.x, "other"),
        playSessionId: Sb,
        visitSessionId: (0, mb.getVisitSessionId)()
      })
    }
  },
  39928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      h: () => Ab,
      j: () => Xb,
      n: () => Fb
    });
    var Yb = Qb(445),
      Vb = Qb(1060),
      Hb = Qb(1074),
      Sb = Qb(40);
    const rb = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fb = "playSessionGameNameWithVariation",
      mb = "wasMatchmakePlayer";

    function Ab() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      (0, Hb.l)(bb, rb)
    }

    function Fb() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).setItem(mb, !0)
    }

    function wb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m;
      return (0, Hb.e)(bb, rb)
    }

    function Xb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.m;
      const Qb = (0, Hb.e)(Lb, rb),
        Ab = function(bb) {
          const Lb = bb.getItem(fb);
          return "string" !== typeof Lb ? null : Lb
        }(Lb),
        Fb = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).getItem(mb)
        }(Lb);
      let wb;
      return wb = null !== Qb && null !== Ab && (0, Hb.h)(Lb, rb) && function(bb, Lb, Qb) {
          const Vb = (0, Yb.dc)(bb),
            Hb = (0, Yb.dc)(Lb),
            Sb = (0, Yb.Zb)(bb),
            rb = (0, Yb.Zb)(Lb);
          return !(Vb !== Hb || !Qb) || Vb === Hb && Sb === rb
        }(Ab, bb, Fb) ? Qb : (0, Vb.d)(), (0, Hb.p)(Lb, rb, wb), Lb.setItem(fb, bb),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sb.m).removeItem(mb)
        }(Lb), wb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);