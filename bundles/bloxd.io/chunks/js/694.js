export const id = 694;
export const ids = [694];
export const modules = {
  66101: (ee, Me, Pe) => {
    function Be(ee, Me) {
      for (const Pe of ee._frameGraph._tasks)
        if (Pe?._config && Pe._colorAttachment && (Pe._config.rt === Me.scRT || Pe._config.rst === Me.scRT)) return Pe
    }

    function fe(ee, Me) {
      const Pe = ee._renderingContexts[ee._renderingContexts.length - 1];
      if (!Pe?._frameGraph) return;
      const fe = Be(Me, ee);
      if (!fe) return;
      if (1 === ee.msaaSamples) return void(fe._config.clr = !1);
      const Ee = fe.enabled;
      fe._config.clr = !0, fe.enabled = !1, Me._beforeRender.unshift((() => {
        const Me = Be(Pe, ee),
          Ne = Me?._config.rst === ee.scRT && Me._config.rt._colorView;
        fe.enabled = !!Ne && Ee, fe._config.clr = !Ne, Ne && (fe._colorAttachment.view = Ne)
      }))
    }
    Pe.r(Me), Pe.d(Me, {
      configureSwapchainOverlayScene: () => fe
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);