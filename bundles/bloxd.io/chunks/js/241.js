export const id = 241;
export const ids = [241];
export const modules = {
  37188: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      compilePagePack: () => fN,
      prefetchCompiler: () => HN,
      reconcileHint: () => FN
    });
    var tN = eN(9100),
      ON = eN(9140),
      VN = eN(5307),
      uN = eN(9130),
      KN = eN(9138);

    function HN() {
      (0, tN.loadPageShaderPackCompiler)()
    }
    async function FN() {
      const NN = await (0, tN.loadPageShaderPackCompiler)();
      await (NN ? (0, ON.reconcileStoredShaderPackHint)(NN) : (0, ON.forgetShaderPackActiveHint)())
    }
    async function fN(NN) {
      var nN;
      const eN = await (0, tN.loadPageShaderPackCompiler)();
      if (!eN) return {
        status: "none"
      };
      const HN = await (0, KN.withCurrentPreset)(NN, eN);
      let FN = null;
      const fN = () => FN ??= eN.Tm((0, ON.storedShaderPackFiles)(HN), (0, VN.shaderPackTextures)()),
        rN = await (0, uN.g)(HN, eN, fN),
        dN = (0, ON.storedPackOutcome)(rN, eN);
      if ("none" === dN.kind || void 0 !== (null === (nN = NN.validation) || void 0 === nN ? void 0 : nN.failedInGame)) return {
        status: "none"
      };
      const LN = fN();
      if ("blocked" === dN.kind) return {
        status: "blocked",
        messageKey: dN.messageKey,
        variants: 0 === LN.errors.length ? LN.variants : null
      };
      if (LN.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", LN.errors), {
        status: "none"
      };
      const {
        name: BN,
        keepCircleShadows: jN
      } = rN.manifest, TN = (0, KN.isShaderPackPreset)(rN.preset) ? rN.preset : void 0;
      return {
        status: "active",
        pack: {
          name: BN,
          variants: LN.variants,
          keepCircleShadows: !0 === jN,
          ...TN && {
            preset: TN,
            presetCopy: rN
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);