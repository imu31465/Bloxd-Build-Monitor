export const id = 235;
export const ids = [235];
export const modules = {
  36855: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      compilePagePack: () => IP,
      prefetchCompiler: () => lP,
      reconcileHint: () => wP
    });
    var AP = RP(8718),
      fP = RP(8754),
      sP = RP(5037),
      SP = RP(8746),
      GP = RP(8749);

    function lP() {
      (0, AP.loadPageShaderPackCompiler)()
    }
    async function wP() {
      const PP = await (0, AP.loadPageShaderPackCompiler)();
      await (PP ? (0, fP.reconcileStoredShaderPackHint)(PP) : (0, fP.forgetShaderPackActiveHint)())
    }
    async function IP(PP) {
      var JP;
      const RP = await (0, AP.loadPageShaderPackCompiler)();
      if (!RP) return {
        status: "none"
      };
      const lP = await (0, GP.withCurrentPreset)(PP, RP);
      let wP = null;
      const IP = () => wP ??= RP.gC((0, fP.storedShaderPackFiles)(lP), (0, sP.shaderPackTextures)()),
        gP = await (0, SP.e)(lP, RP, IP),
        jP = (0, fP.storedPackOutcome)(gP, RP);
      if ("none" === jP.kind || void 0 !== (null === (JP = PP.validation) || void 0 === JP ? void 0 : JP.failedInGame)) return {
        status: "none"
      };
      const vP = IP();
      if ("blocked" === jP.kind) return {
        status: "blocked",
        messageKey: jP.messageKey,
        variants: 0 === vP.errors.length ? vP.variants : null
      };
      if (vP.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", vP.errors), {
        status: "none"
      };
      const {
        name: yP,
        keepCircleShadows: zP
      } = gP.manifest, pP = (0, GP.isShaderPackPreset)(gP.preset) ? gP.preset : void 0;
      return {
        status: "active",
        pack: {
          name: yP,
          variants: vP.variants,
          keepCircleShadows: !0 === zP,
          ...pP && {
            preset: pP,
            presetCopy: gP
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);