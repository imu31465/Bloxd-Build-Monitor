export const id = 721;
export const ids = [721];
export const modules = {
  68157: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      for (const Qb of bb._frameGraph._tasks)
        if (Qb?._config && Qb._colorAttachment && (Qb._config.rt === Lb.scRT || Qb._config.rst === Lb.scRT)) return Qb
    }

    function Vb(bb, Lb) {
      const Qb = bb._renderingContexts[bb._renderingContexts.length - 1];
      if (!Qb?._frameGraph) return;
      const Vb = Yb(Lb, bb);
      if (!Vb) return;
      if (1 === bb.msaaSamples) return void(Vb._config.clr = !1);
      const Hb = Vb.enabled;
      Vb._config.clr = !0, Vb.enabled = !1, Lb._beforeRender.unshift((() => {
        const Lb = Yb(Qb, bb),
          Sb = Lb?._config.rst === bb.scRT && Lb._config.rt._colorView;
        Vb.enabled = !!Sb && Hb, Vb._config.clr = !Sb, Sb && (Vb._colorAttachment.view = Sb)
      }))
    }
    Qb.r(Lb), Qb.d(Lb, {
      configureSwapchainOverlayScene: () => Vb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);