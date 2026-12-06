export const id = 232;
export const ids = [232];
export const modules = {
  36277: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      compilePagePack: () => ps,
      prefetchCompiler: () => zs,
      reconcileHint: () => hs
    });
    var ks = ts(8550),
      os = ts(8592),
      Es = ts(4579),
      Ps = ts(8579),
      Os = ts(8587);

    function zs() {
      (0, ks.loadPageShaderPackCompiler)()
    }
    async function hs() {
      const ss = await (0, ks.loadPageShaderPackCompiler)();
      await (ss ? (0, os.reconcileStoredShaderPackHint)(ss) : (0, os.forgetShaderPackActiveHint)())
    }
    async function ps(ss) {
      var Cs;
      const ts = await (0, ks.loadPageShaderPackCompiler)();
      if (!ts) return {
        status: "none"
      };
      const zs = await (0, Os.withCurrentPreset)(ss, ts);
      let hs = null;
      const ps = () => hs ??= ts.JI((0, os.storedShaderPackFiles)(zs), (0, Es.shaderPackTextures)()),
        xs = await (0, Ps.f)(zs, ts, ps),
        Ds = (0, os.storedPackOutcome)(xs, ts);
      if ("none" === Ds.kind || void 0 !== (null === (Cs = ss.validation) || void 0 === Cs ? void 0 : Cs.failedInGame)) return {
        status: "none"
      };
      const qs = ps();
      if ("blocked" === Ds.kind) return {
        status: "blocked",
        messageKey: Ds.messageKey,
        variants: 0 === qs.errors.length ? qs.variants : null
      };
      if (qs.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", qs.errors), {
        status: "none"
      };
      const {
        name: fs,
        keepCircleShadows: Hs
      } = xs.manifest, Ts = (0, Os.isShaderPackPreset)(xs.preset) ? xs.preset : void 0;
      return {
        status: "active",
        pack: {
          name: fs,
          variants: qs.variants,
          keepCircleShadows: !0 === Hs,
          ...Ts && {
            preset: Ts,
            presetCopy: xs
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);