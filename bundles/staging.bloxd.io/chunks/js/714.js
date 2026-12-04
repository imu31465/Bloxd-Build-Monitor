export const id = 714;
export const ids = [714];
export const modules = {
  67289: (ss, ds, xs) => {
    function fs(ss, ds) {
      for (const xs of ss._frameGraph._tasks)
        if (xs?._config && xs._colorAttachment && (xs._config.rt === ds.scRT || xs._config.rst === ds.scRT)) return xs
    }

    function Bs(ss, ds) {
      const xs = ss._renderingContexts[ss._renderingContexts.length - 1];
      if (!xs?._frameGraph) return;
      const Bs = fs(ds, ss);
      if (!Bs) return;
      if (1 === ss.msaaSamples) return void(Bs._config.clr = !1);
      const Gs = Bs.enabled;
      Bs._config.clr = !0, Bs.enabled = !1, ds._beforeRender.unshift((() => {
        const ds = fs(xs, ss),
          Ys = ds?._config.rst === ss.scRT && ds._config.rt._colorView;
        Bs.enabled = !!Ys && Gs, Bs._config.clr = !Ys, Ys && (Bs._colorAttachment.view = Ys)
      }))
    }
    xs.r(ds), xs.d(ds, {
      configureSwapchainOverlayScene: () => Bs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);