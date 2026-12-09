export const id = 235;
export const ids = [235];
export const modules = {
  36851: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      compilePagePack: () => oe,
      prefetchCompiler: () => Ye,
      reconcileHint: () => re
    });
    var le = je(8649),
      Me = je(8699),
      ae = je(5014),
      Re = je(8683),
      ne = je(8691);

    function Ye() {
      (0, le.loadPageShaderPackCompiler)()
    }
    async function re() {
      const ee = await (0, le.loadPageShaderPackCompiler)();
      await (ee ? (0, Me.reconcileStoredShaderPackHint)(ee) : (0, Me.forgetShaderPackActiveHint)())
    }
    async function oe(ee) {
      var Qe;
      const je = await (0, le.loadPageShaderPackCompiler)();
      if (!je) return {
        status: "none"
      };
      const Ye = await (0, ne.withCurrentPreset)(ee, je);
      let re = null;
      const oe = () => re ??= je.Wk((0, Me.storedShaderPackFiles)(Ye), (0, ae.shaderPackTextures)()),
        Ke = await (0, Re.f)(Ye, je, oe),
        ie = (0, Me.storedPackOutcome)(Ke, je);
      if ("none" === ie.kind || void 0 !== (null === (Qe = ee.validation) || void 0 === Qe ? void 0 : Qe.failedInGame)) return {
        status: "none"
      };
      const Ae = oe();
      if ("blocked" === ie.kind) return {
        status: "blocked",
        messageKey: ie.messageKey,
        variants: 0 === Ae.errors.length ? Ae.variants : null
      };
      if (Ae.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Ae.errors), {
        status: "none"
      };
      const {
        name: we,
        keepCircleShadows: fe
      } = Ke.manifest, Ne = (0, ne.isShaderPackPreset)(Ke.preset) ? Ke.preset : void 0;
      return {
        status: "active",
        pack: {
          name: we,
          variants: Ae.variants,
          keepCircleShadows: !0 === fe,
          ...Ne && {
            preset: Ne,
            presetCopy: Ke
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);