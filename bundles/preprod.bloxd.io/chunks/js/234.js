export const id = 234;
export const ids = [234];
export const modules = {
  36551: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      compilePagePack: () => Ab,
      prefetchCompiler: () => fb,
      reconcileHint: () => mb
    });
    var Yb = Qb(8637),
      Vb = Qb(8682),
      Hb = Qb(4895),
      Sb = Qb(8671),
      rb = Qb(8678);

    function fb() {
      (0, Yb.loadPageShaderPackCompiler)()
    }
    async function mb() {
      const bb = await (0, Yb.loadPageShaderPackCompiler)();
      await (bb ? (0, Vb.reconcileStoredShaderPackHint)(bb) : (0, Vb.forgetShaderPackActiveHint)())
    }
    async function Ab(bb) {
      var Lb;
      const Qb = await (0, Yb.loadPageShaderPackCompiler)();
      if (!Qb) return {
        status: "none"
      };
      const fb = await (0, rb.withCurrentPreset)(bb, Qb);
      let mb = null;
      const Ab = () => mb ??= Qb.f4((0, Vb.storedShaderPackFiles)(fb), (0, Hb.shaderPackTextures)()),
        Fb = await (0, Sb.e)(fb, Qb, Ab),
        wb = (0, Vb.storedPackOutcome)(Fb, Qb);
      if ("none" === wb.kind || void 0 !== (null === (Lb = bb.validation) || void 0 === Lb ? void 0 : Lb.failedInGame)) return {
        status: "none"
      };
      const Xb = Ab();
      if ("blocked" === wb.kind) return {
        status: "blocked",
        messageKey: wb.messageKey,
        variants: 0 === Xb.errors.length ? Xb.variants : null
      };
      if (Xb.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Xb.errors), {
        status: "none"
      };
      const {
        name: Gb,
        keepCircleShadows: Tb
      } = Fb.manifest, kb = (0, rb.isShaderPackPreset)(Fb.preset) ? Fb.preset : void 0;
      return {
        status: "active",
        pack: {
          name: Gb,
          variants: Xb.variants,
          keepCircleShadows: !0 === Tb,
          ...kb && {
            preset: kb,
            presetCopy: Fb
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);