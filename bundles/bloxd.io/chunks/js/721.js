export const id = 721;
export const ids = [721];
export const modules = {
  67724: (xx, px, gx) => {
    function Zx(xx, px) {
      for (const gx of xx._frameGraph._tasks)
        if (gx?._config && gx._colorAttachment && (gx._config.rt === px.scRT || gx._config.rst === px.scRT)) return gx
    }

    function Px(xx, px) {
      const gx = xx._renderingContexts[xx._renderingContexts.length - 1];
      if (!gx?._frameGraph) return;
      const Px = Zx(px, xx);
      if (!Px) return;
      if (1 === xx.msaaSamples) return void(Px._config.clr = !1);
      const Ux = Px.enabled;
      Px._config.clr = !0, Px.enabled = !1, px._beforeRender.unshift((() => {
        const px = Zx(gx, xx),
          bx = px?._config.rst === xx.scRT && px._config.rt._colorView;
        Px.enabled = !!bx && Ux, Px._config.clr = !bx, bx && (Px._colorAttachment.view = bx)
      }))
    }
    gx.r(px), gx.d(px, {
      configureSwapchainOverlayScene: () => Px
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);