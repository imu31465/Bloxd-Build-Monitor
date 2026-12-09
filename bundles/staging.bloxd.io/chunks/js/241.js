export const id = 241;
export const ids = [241];
export const modules = {
  37161: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      compilePagePack: () => kt,
      prefetchCompiler: () => Gt,
      reconcileHint: () => et
    });
    var Lt = ht(8993),
      Rt = ht(9026),
      At = ht(5227),
      bt = ht(9016),
      Ut = ht(9023);

    function Gt() {
      (0, Lt.loadPageShaderPackCompiler)()
    }
    async function et() {
      const tt = await (0, Lt.loadPageShaderPackCompiler)();
      await (tt ? (0, Rt.reconcileStoredShaderPackHint)(tt) : (0, Rt.forgetShaderPackActiveHint)())
    }
    async function kt(tt) {
      var pt;
      const ht = await (0, Lt.loadPageShaderPackCompiler)();
      if (!ht) return {
        status: "none"
      };
      const Gt = await (0, Ut.withCurrentPreset)(tt, ht);
      let et = null;
      const kt = () => et ??= ht.cV((0, Rt.storedShaderPackFiles)(Gt), (0, At.shaderPackTextures)()),
        mt = await (0, bt.g)(Gt, ht, kt),
        Tt = (0, Rt.storedPackOutcome)(mt, ht);
      if ("none" === Tt.kind || void 0 !== (null === (pt = tt.validation) || void 0 === pt ? void 0 : pt.failedInGame)) return {
        status: "none"
      };
      const Ot = kt();
      if ("blocked" === Tt.kind) return {
        status: "blocked",
        messageKey: Tt.messageKey,
        variants: 0 === Ot.errors.length ? Ot.variants : null
      };
      if (Ot.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Ot.errors), {
        status: "none"
      };
      const {
        name: rt,
        keepCircleShadows: ft
      } = mt.manifest, Kt = (0, Ut.isShaderPackPreset)(mt.preset) ? mt.preset : void 0;
      return {
        status: "active",
        pack: {
          name: rt,
          variants: Ot.variants,
          keepCircleShadows: !0 === ft,
          ...Kt && {
            preset: Kt,
            presetCopy: mt
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);