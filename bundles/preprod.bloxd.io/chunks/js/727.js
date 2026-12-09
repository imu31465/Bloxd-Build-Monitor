export const id = 727;
export const ids = [727];
export const modules = {
  68543: (tt, pt, ht) => {
    function Lt(tt, pt) {
      for (const ht of tt._frameGraph._tasks)
        if (ht?._config && ht._colorAttachment && (ht._config.rt === pt.scRT || ht._config.rst === pt.scRT)) return ht
    }

    function Rt(tt, pt) {
      const ht = tt._renderingContexts[tt._renderingContexts.length - 1];
      if (!ht?._frameGraph) return;
      const Rt = Lt(pt, tt);
      if (!Rt) return;
      if (1 === tt.msaaSamples) return void(Rt._config.clr = !1);
      const At = Rt.enabled;
      Rt._config.clr = !0, Rt.enabled = !1, pt._beforeRender.unshift((() => {
        const pt = Lt(ht, tt),
          bt = pt?._config.rst === tt.scRT && pt._config.rt._colorView;
        Rt.enabled = !!bt && At, Rt._config.clr = !bt, bt && (Rt._colorAttachment.view = bt)
      }))
    }
    ht.r(pt), ht.d(pt, {
      configureSwapchainOverlayScene: () => Rt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);