export const id = 232;
export const ids = [232];
export const modules = {
  36504: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      compilePagePack: () => AU,
      prefetchCompiler: () => NU,
      reconcileHint: () => dU
    });
    var tU = FU(8287),
      aU = FU(8323),
      gU = FU(4628),
      pU = FU(8314),
      nU = FU(8318);

    function NU() {
      (0, tU.loadPageShaderPackCompiler)()
    }
    async function dU() {
      const UU = await (0, tU.loadPageShaderPackCompiler)();
      await (UU ? (0, aU.reconcileStoredShaderPackHint)(UU) : (0, aU.forgetShaderPackActiveHint)())
    }
    async function AU(UU) {
      var uU;
      const FU = await (0, tU.loadPageShaderPackCompiler)();
      if (!FU) return {
        status: "none"
      };
      const NU = await (0, nU.withCurrentPreset)(UU, FU);
      let dU = null;
      const AU = () => dU ??= FU.Jm((0, aU.storedShaderPackFiles)(NU), (0, gU.shaderPackTextures)()),
        oU = await (0, pU.e)(NU, FU, AU),
        WU = (0, aU.storedPackOutcome)(oU, FU);
      if ("none" === WU.kind || void 0 !== (null === (uU = UU.validation) || void 0 === uU ? void 0 : uU.failedInGame)) return {
        status: "none"
      };
      const KU = AU();
      if ("blocked" === WU.kind) return {
        status: "blocked",
        messageKey: WU.messageKey,
        variants: 0 === KU.errors.length ? KU.variants : null
      };
      if (KU.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", KU.errors), {
        status: "none"
      };
      const {
        name: xU,
        keepCircleShadows: LU
      } = oU.manifest, eU = (0, nU.isShaderPackPreset)(oU.preset) ? oU.preset : void 0;
      return {
        status: "active",
        pack: {
          name: xU,
          variants: KU.variants,
          keepCircleShadows: !0 === LU,
          ...eU && {
            preset: eU,
            presetCopy: oU
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);