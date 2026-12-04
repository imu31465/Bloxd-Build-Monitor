export const id = 232;
export const ids = [232];
export const modules = {
  36205: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      compilePagePack: () => zs,
      prefetchCompiler: () => vs,
      reconcileHint: () => Fs
    });
    var Ps = qs(8328),
      as = qs(8366),
      Ys = qs(4495),
      bs = qs(8355),
      gs = qs(8360);

    function vs() {
      (0, Ps.loadPageShaderPackCompiler)()
    }
    async function Fs() {
      const ss = await (0, Ps.loadPageShaderPackCompiler)();
      await (ss ? (0, as.reconcileStoredShaderPackHint)(ss) : (0, as.forgetShaderPackActiveHint)())
    }
    async function zs(ss) {
      var Ms;
      const qs = await (0, Ps.loadPageShaderPackCompiler)();
      if (!qs) return {
        status: "none"
      };
      const vs = await (0, gs.withCurrentPreset)(ss, qs);
      let Fs = null;
      const zs = () => Fs ??= qs.WC((0, as.storedShaderPackFiles)(vs), (0, Ys.shaderPackTextures)()),
        Xs = await (0, bs.c)(vs, qs, zs),
        ds = (0, as.storedPackOutcome)(Xs, qs);
      if ("none" === ds.kind || void 0 !== (null === (Ms = ss.validation) || void 0 === Ms ? void 0 : Ms.failedInGame)) return {
        status: "none"
      };
      const os = zs();
      if ("blocked" === ds.kind) return {
        status: "blocked",
        messageKey: ds.messageKey,
        variants: 0 === os.errors.length ? os.variants : null
      };
      if (os.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", os.errors), {
        status: "none"
      };
      const {
        name: Bs,
        keepCircleShadows: Os
      } = Xs.manifest, is = (0, gs.isShaderPackPreset)(Xs.preset) ? Xs.preset : void 0;
      return {
        status: "active",
        pack: {
          name: Bs,
          variants: os.variants,
          keepCircleShadows: !0 === Os,
          ...is && {
            preset: is,
            presetCopy: Xs
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);