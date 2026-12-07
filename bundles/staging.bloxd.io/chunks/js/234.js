export const id = 234;
export const ids = [234];
export const modules = {
  36698: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      compilePagePack: () => kx,
      prefetchCompiler: () => fx,
      reconcileHint: () => zx
    });
    var Zx = gx(8695),
      Px = gx(8724),
      Ux = gx(4916),
      bx = gx(8715),
      Fx = gx(8720);

    function fx() {
      (0, Zx.loadPageShaderPackCompiler)()
    }
    async function zx() {
      const xx = await (0, Zx.loadPageShaderPackCompiler)();
      await (xx ? (0, Px.reconcileStoredShaderPackHint)(xx) : (0, Px.forgetShaderPackActiveHint)())
    }
    async function kx(xx) {
      var px;
      const gx = await (0, Zx.loadPageShaderPackCompiler)();
      if (!gx) return {
        status: "none"
      };
      const fx = await (0, Fx.withCurrentPreset)(xx, gx);
      let zx = null;
      const kx = () => zx ??= gx.oV((0, Px.storedShaderPackFiles)(fx), (0, Ux.shaderPackTextures)()),
        sx = await (0, bx.f)(fx, gx, kx),
        ax = (0, Px.storedPackOutcome)(sx, gx);
      if ("none" === ax.kind || void 0 !== (null === (px = xx.validation) || void 0 === px ? void 0 : px.failedInGame)) return {
        status: "none"
      };
      const wx = kx();
      if ("blocked" === ax.kind) return {
        status: "blocked",
        messageKey: ax.messageKey,
        variants: 0 === wx.errors.length ? wx.variants : null
      };
      if (wx.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", wx.errors), {
        status: "none"
      };
      const {
        name: Nx,
        keepCircleShadows: lx
      } = sx.manifest, Ix = (0, Fx.isShaderPackPreset)(sx.preset) ? sx.preset : void 0;
      return {
        status: "active",
        pack: {
          name: Nx,
          variants: wx.variants,
          keepCircleShadows: !0 === lx,
          ...Ix && {
            preset: Ix,
            presetCopy: sx
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);