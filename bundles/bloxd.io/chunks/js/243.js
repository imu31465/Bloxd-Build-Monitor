export const id = 243;
export const ids = [243];
export const modules = {
  37122: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      compilePagePack: () => sf,
      prefetchCompiler: () => af,
      reconcileHint: () => df
    });
    var bf = If(8747),
      ef = If(8794),
      Lf = If(5205),
      nf = If(8783),
      Ef = If(8792);

    function af() {
      (0, bf.loadPageShaderPackCompiler)()
    }
    async function df() {
      const ff = await (0, bf.loadPageShaderPackCompiler)();
      await (ff ? (0, ef.reconcileStoredShaderPackHint)(ff) : (0, ef.forgetShaderPackActiveHint)())
    }
    async function sf(ff) {
      var tf;
      const If = await (0, bf.loadPageShaderPackCompiler)();
      if (!If) return {
        status: "none"
      };
      const af = await (0, Ef.withCurrentPreset)(ff, If);
      let df = null;
      const sf = () => df ??= If.rR((0, ef.storedShaderPackFiles)(af), (0, Lf.shaderPackTextures)()),
        Df = await (0, nf.f)(af, If, sf),
        zf = (0, ef.storedPackOutcome)(Df, If);
      if ("none" === zf.kind || void 0 !== (null === (tf = ff.validation) || void 0 === tf ? void 0 : tf.failedInGame)) return {
        status: "none"
      };
      const uf = sf();
      if ("blocked" === zf.kind) return {
        status: "blocked",
        messageKey: zf.messageKey,
        variants: 0 === uf.errors.length ? uf.variants : null
      };
      if (uf.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", uf.errors), {
        status: "none"
      };
      const {
        name: Xf,
        keepCircleShadows: of
      } = Df.manifest, Cf = (0, Ef.isShaderPackPreset)(Df.preset) ? Df.preset : void 0;
      return {
        status: "active",
        pack: {
          name: Xf,
          variants: uf.variants,
          keepCircleShadows: !0 === of,
          ...Cf && {
            preset: Cf,
            presetCopy: Df
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);