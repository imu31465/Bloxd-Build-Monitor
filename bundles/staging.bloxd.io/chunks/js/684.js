export const id = 684;
export const ids = [684];
export const modules = {
  65596: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      for (const Ox of xx._frameGraph._tasks)
        if (Ox?._config && Ox._colorAttachment && (Ox._config.rt === Hx.scRT || Ox._config.rst === Hx.scRT)) return Ox
    }

    function Kx(xx, Hx) {
      const Ox = xx._renderingContexts[xx._renderingContexts.length - 1];
      if (!Ox?._frameGraph) return;
      const Kx = rx(Hx, xx);
      if (!Kx) return;
      if (1 === xx.msaaSamples) return void(Kx._config.clr = !1);
      const hx = Kx.enabled;
      Kx._config.clr = !0, Kx.enabled = !1, Hx._beforeRender.unshift((() => {
        const Hx = rx(Ox, xx),
          cx = Hx?._config.rst === xx.scRT && Hx._config.rt._colorView;
        Kx.enabled = !!cx && hx, Kx._config.clr = !cx, cx && (Kx._colorAttachment.view = cx)
      }))
    }
    Ox.r(Hx), Ox.d(Hx, {
      configureSwapchainOverlayScene: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);