export const id = 243;
export const ids = [243];
export const modules = {
  37124: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      compilePagePack: () => Xr,
      prefetchCompiler: () => Rr,
      reconcileHint: () => gr
    });
    var mr = or(8823),
      xr = or(8866),
      Vr = or(5236),
      Zr = or(8858),
      dr = or(8864);

    function Rr() {
      (0, mr.loadPageShaderPackCompiler)()
    }
    async function gr() {
      const rr = await (0, mr.loadPageShaderPackCompiler)();
      await (rr ? (0, xr.reconcileStoredShaderPackHint)(rr) : (0, xr.forgetShaderPackActiveHint)())
    }
    async function Xr(rr) {
      var Wr;
      const or = await (0, mr.loadPageShaderPackCompiler)();
      if (!or) return {
        status: "none"
      };
      const Rr = await (0, dr.withCurrentPreset)(rr, or);
      let gr = null;
      const Xr = () => gr ??= or.PJ((0, xr.storedShaderPackFiles)(Rr), (0, Vr.shaderPackTextures)()),
        nr = await (0, Zr.f)(Rr, or, Xr),
        Sr = (0, xr.storedPackOutcome)(nr, or);
      if ("none" === Sr.kind || void 0 !== (null === (Wr = rr.validation) || void 0 === Wr ? void 0 : Wr.failedInGame)) return {
        status: "none"
      };
      const Er = Xr();
      if ("blocked" === Sr.kind) return {
        status: "blocked",
        messageKey: Sr.messageKey,
        variants: 0 === Er.errors.length ? Er.variants : null
      };
      if (Er.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Er.errors), {
        status: "none"
      };
      const {
        name: Br,
        keepCircleShadows: Nr
      } = nr.manifest, Ur = (0, dr.isShaderPackPreset)(nr.preset) ? nr.preset : void 0;
      return {
        status: "active",
        pack: {
          name: Br,
          variants: Er.variants,
          keepCircleShadows: !0 === Nr,
          ...Ur && {
            preset: Ur,
            presetCopy: nr
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);