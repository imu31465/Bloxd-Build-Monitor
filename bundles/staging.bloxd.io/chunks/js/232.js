export const id = 232;
export const ids = [232];
export const modules = {
  36192: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      compilePagePack: () => rF,
      prefetchCompiler: () => bF,
      reconcileHint: () => oF
    });
    var KF = IF(8422),
      sF = IF(8463),
      AF = IF(4476),
      uF = IF(8449),
      iF = IF(8456);

    function bF() {
      (0, KF.loadPageShaderPackCompiler)()
    }
    async function oF() {
      const FF = await (0, KF.loadPageShaderPackCompiler)();
      await (FF ? (0, sF.reconcileStoredShaderPackHint)(FF) : (0, sF.forgetShaderPackActiveHint)())
    }
    async function rF(FF) {
      var cF;
      const IF = await (0, KF.loadPageShaderPackCompiler)();
      if (!IF) return {
        status: "none"
      };
      const bF = await (0, iF.withCurrentPreset)(FF, IF);
      let oF = null;
      const rF = () => oF ??= IF.bZ((0, sF.storedShaderPackFiles)(bF), (0, AF.shaderPackTextures)()),
        GF = await (0, uF.h)(bF, IF, rF),
        kF = (0, sF.storedPackOutcome)(GF, IF);
      if ("none" === kF.kind || void 0 !== (null === (cF = FF.validation) || void 0 === cF ? void 0 : cF.failedInGame)) return {
        status: "none"
      };
      const QF = rF();
      if ("blocked" === kF.kind) return {
        status: "blocked",
        messageKey: kF.messageKey,
        variants: 0 === QF.errors.length ? QF.variants : null
      };
      if (QF.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", QF.errors), {
        status: "none"
      };
      const {
        name: YF,
        keepCircleShadows: zF
      } = GF.manifest, BF = (0, iF.isShaderPackPreset)(GF.preset) ? GF.preset : void 0;
      return {
        status: "active",
        pack: {
          name: YF,
          variants: QF.variants,
          keepCircleShadows: !0 === zF,
          ...BF && {
            preset: BF,
            presetCopy: GF
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);