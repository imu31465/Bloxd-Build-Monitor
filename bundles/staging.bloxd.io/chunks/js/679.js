export const id = 679;
export const ids = [679];
export const modules = {
  64756: (tt, jt, bt) => {
    function dt(tt, jt) {
      for (const bt of tt._frameGraph._tasks)
        if (bt?._config && bt._colorAttachment && (bt._config.rt === jt.scRT || bt._config.rst === jt.scRT)) return bt
    }

    function qt(tt, jt) {
      const bt = tt._renderingContexts[tt._renderingContexts.length - 1];
      if (!bt?._frameGraph) return;
      const qt = dt(jt, tt);
      if (!qt) return;
      if (1 === tt.msaaSamples) return void(qt._config.clr = !1);
      const Kt = qt.enabled;
      qt._config.clr = !0, qt.enabled = !1, jt._beforeRender.unshift((() => {
        const jt = dt(bt, tt),
          Wt = jt?._config.rst === tt.scRT && jt._config.rt._colorView;
        qt.enabled = !!Wt && Kt, qt._config.clr = !Wt, Wt && (qt._colorAttachment.view = Wt)
      }))
    }
    bt.r(jt), bt.d(jt, {
      configureSwapchainOverlayScene: () => qt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);