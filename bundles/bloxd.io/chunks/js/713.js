export const id = 713;
export const ids = [713];
export const modules = {
  67405: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      for (const qs of ss._frameGraph._tasks)
        if (qs?._config && qs._colorAttachment && (qs._config.rt === Ms.scRT || qs._config.rst === Ms.scRT)) return qs
    }

    function as(ss, Ms) {
      const qs = ss._renderingContexts[ss._renderingContexts.length - 1];
      if (!qs?._frameGraph) return;
      const as = Ps(Ms, ss);
      if (!as) return;
      if (1 === ss.msaaSamples) return void(as._config.clr = !1);
      const Ys = as.enabled;
      as._config.clr = !0, as.enabled = !1, Ms._beforeRender.unshift((() => {
        const Ms = Ps(qs, ss),
          bs = Ms?._config.rst === ss.scRT && Ms._config.rt._colorView;
        as.enabled = !!bs && Ys, as._config.clr = !bs, bs && (as._colorAttachment.view = bs)
      }))
    }
    qs.r(Ms), qs.d(Ms, {
      configureSwapchainOverlayScene: () => as
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);