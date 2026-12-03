export const id = 232;
export const ids = [232];
export const modules = {
  36361: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      compilePagePack: () => lI,
      prefetchCompiler: () => MI,
      reconcileHint: () => OI
    });
    var WI = sI(8387),
      QI = sI(8425),
      TI = sI(4561),
      eI = sI(8413),
      gI = sI(8421);

    function MI() {
      (0, WI.loadPageShaderPackCompiler)()
    }
    async function OI() {
      const II = await (0, WI.loadPageShaderPackCompiler)();
      await (II ? (0, QI.reconcileStoredShaderPackHint)(II) : (0, QI.forgetShaderPackActiveHint)())
    }
    async function lI(II) {
      var RI;
      const sI = await (0, WI.loadPageShaderPackCompiler)();
      if (!sI) return {
        status: "none"
      };
      const MI = await (0, gI.withCurrentPreset)(II, sI);
      let OI = null;
      const lI = () => OI ??= sI.bY((0, QI.storedShaderPackFiles)(MI), (0, TI.shaderPackTextures)()),
        AI = await (0, eI.e)(MI, sI, lI),
        cI = (0, QI.storedPackOutcome)(AI, sI);
      if ("none" === cI.kind || void 0 !== (null === (RI = II.validation) || void 0 === RI ? void 0 : RI.failedInGame)) return {
        status: "none"
      };
      const zI = lI();
      if ("blocked" === cI.kind) return {
        status: "blocked",
        messageKey: cI.messageKey,
        variants: 0 === zI.errors.length ? zI.variants : null
      };
      if (zI.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", zI.errors), {
        status: "none"
      };
      const {
        name: JI,
        keepCircleShadows: qI
      } = AI.manifest, XI = (0, gI.isShaderPackPreset)(AI.preset) ? AI.preset : void 0;
      return {
        status: "active",
        pack: {
          name: JI,
          variants: zI.variants,
          keepCircleShadows: !0 === qI,
          ...XI && {
            preset: XI,
            presetCopy: AI
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);