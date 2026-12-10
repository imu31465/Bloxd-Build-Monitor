export const id = 241;
export const ids = [241];
export const modules = {
  37052: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      compilePagePack: () => Zs,
      prefetchCompiler: () => bs,
      reconcileHint: () => os
    });
    var us = Gs(8875),
      ns = Gs(8924),
      cs = Gs(5187),
      Es = Gs(8909),
      Ks = Gs(8917);

    function bs() {
      (0, us.loadPageShaderPackCompiler)()
    }
    async function os() {
      const ss = await (0, us.loadPageShaderPackCompiler)();
      await (ss ? (0, ns.reconcileStoredShaderPackHint)(ss) : (0, ns.forgetShaderPackActiveHint)())
    }
    async function Zs(ss) {
      var ws;
      const Gs = await (0, us.loadPageShaderPackCompiler)();
      if (!Gs) return {
        status: "none"
      };
      const bs = await (0, Ks.withCurrentPreset)(ss, Gs);
      let os = null;
      const Zs = () => os ??= Gs.Qp((0, ns.storedShaderPackFiles)(bs), (0, cs.shaderPackTextures)()),
        Us = await (0, Es.e)(bs, Gs, Zs),
        Ps = (0, ns.storedPackOutcome)(Us, Gs);
      if ("none" === Ps.kind || void 0 !== (null === (ws = ss.validation) || void 0 === ws ? void 0 : ws.failedInGame)) return {
        status: "none"
      };
      const xs = Zs();
      if ("blocked" === Ps.kind) return {
        status: "blocked",
        messageKey: Ps.messageKey,
        variants: 0 === xs.errors.length ? xs.variants : null
      };
      if (xs.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", xs.errors), {
        status: "none"
      };
      const {
        name: qs,
        keepCircleShadows: ks
      } = Us.manifest, Qs = (0, Ks.isShaderPackPreset)(Us.preset) ? Us.preset : void 0;
      return {
        status: "active",
        pack: {
          name: qs,
          variants: xs.variants,
          keepCircleShadows: !0 === ks,
          ...Qs && {
            preset: Qs,
            presetCopy: Us
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);