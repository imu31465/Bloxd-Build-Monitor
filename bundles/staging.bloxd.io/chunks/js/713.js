export const id = 713;
export const ids = [713];
export const modules = {
  67282: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      for (const ts of ss._frameGraph._tasks)
        if (ts?._config && ts._colorAttachment && (ts._config.rt === Cs.scRT || ts._config.rst === Cs.scRT)) return ts
    }

    function os(ss, Cs) {
      const ts = ss._renderingContexts[ss._renderingContexts.length - 1];
      if (!ts?._frameGraph) return;
      const os = ks(Cs, ss);
      if (!os) return;
      if (1 === ss.msaaSamples) return void(os._config.clr = !1);
      const Es = os.enabled;
      os._config.clr = !0, os.enabled = !1, Cs._beforeRender.unshift((() => {
        const Cs = ks(ts, ss),
          Ps = Cs?._config.rst === ss.scRT && Cs._config.rt._colorView;
        os.enabled = !!Ps && Es, os._config.clr = !Ps, Ps && (os._colorAttachment.view = Ps)
      }))
    }
    ts.r(Cs), ts.d(Cs, {
      configureSwapchainOverlayScene: () => os
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);