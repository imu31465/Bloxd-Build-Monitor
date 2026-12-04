export const id = 232;
export const ids = [232];
export const modules = {
  36419: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      compilePagePack: () => qs,
      prefetchCompiler: () => rs,
      reconcileHint: () => Es
    });
    var fs = xs(8393),
      Bs = xs(8428),
      Gs = xs(4532),
      Ys = xs(8416),
      Xs = xs(8421);

    function rs() {
      (0, fs.loadPageShaderPackCompiler)()
    }
    async function Es() {
      const ss = await (0, fs.loadPageShaderPackCompiler)();
      await (ss ? (0, Bs.reconcileStoredShaderPackHint)(ss) : (0, Bs.forgetShaderPackActiveHint)())
    }
    async function qs(ss) {
      var ds;
      const xs = await (0, fs.loadPageShaderPackCompiler)();
      if (!xs) return {
        status: "none"
      };
      const rs = await (0, Xs.withCurrentPreset)(ss, xs);
      let Es = null;
      const qs = () => Es ??= xs.K4((0, Bs.storedShaderPackFiles)(rs), (0, Gs.shaderPackTextures)()),
        Ns = await (0, Ys.f)(rs, xs, qs),
        Ks = (0, Bs.storedPackOutcome)(Ns, xs);
      if ("none" === Ks.kind || void 0 !== (null === (ds = ss.validation) || void 0 === ds ? void 0 : ds.failedInGame)) return {
        status: "none"
      };
      const ws = qs();
      if ("blocked" === Ks.kind) return {
        status: "blocked",
        messageKey: Ks.messageKey,
        variants: 0 === ws.errors.length ? ws.variants : null
      };
      if (ws.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", ws.errors), {
        status: "none"
      };
      const {
        name: Ls,
        keepCircleShadows: Vs
      } = Ns.manifest, Fs = (0, Xs.isShaderPackPreset)(Ns.preset) ? Ns.preset : void 0;
      return {
        status: "active",
        pack: {
          name: Ls,
          variants: ws.variants,
          keepCircleShadows: !0 === Vs,
          ...Fs && {
            preset: Fs,
            presetCopy: Ns
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);