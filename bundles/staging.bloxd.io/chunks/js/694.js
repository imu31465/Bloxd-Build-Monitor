export const id = 694;
export const ids = [694];
export const modules = {
  65601: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      for (const tr of rr._frameGraph._tasks)
        if (tr?._config && tr._colorAttachment && (tr._config.rt === Lr.scRT || tr._config.rst === Lr.scRT)) return tr
    }

    function sr(rr, Lr) {
      const tr = rr._renderingContexts[rr._renderingContexts.length - 1];
      if (!tr?._frameGraph) return;
      const sr = pr(Lr, rr);
      if (!sr) return;
      if (1 === rr.msaaSamples) return void(sr._config.clr = !1);
      const Kr = sr.enabled;
      sr._config.clr = !0, sr.enabled = !1, Lr._beforeRender.unshift((() => {
        const Lr = pr(tr, rr),
          Cr = Lr?._config.rst === rr.scRT && Lr._config.rt._colorView;
        sr.enabled = !!Cr && Kr, sr._config.clr = !Cr, Cr && (sr._colorAttachment.view = Cr)
      }))
    }
    tr.r(Lr), tr.d(Lr, {
      configureSwapchainOverlayScene: () => sr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);