export const id = 723;
export const ids = [723];
export const modules = {
  68284: (ee, Qe, je) => {
    function le(ee, Qe) {
      for (const je of ee._frameGraph._tasks)
        if (je?._config && je._colorAttachment && (je._config.rt === Qe.scRT || je._config.rst === Qe.scRT)) return je
    }

    function Me(ee, Qe) {
      const je = ee._renderingContexts[ee._renderingContexts.length - 1];
      if (!je?._frameGraph) return;
      const Me = le(Qe, ee);
      if (!Me) return;
      if (1 === ee.msaaSamples) return void(Me._config.clr = !1);
      const ae = Me.enabled;
      Me._config.clr = !0, Me.enabled = !1, Qe._beforeRender.unshift((() => {
        const Qe = le(je, ee),
          Re = Qe?._config.rst === ee.scRT && Qe._config.rt._colorView;
        Me.enabled = !!Re && ae, Me._config.clr = !Re, Re && (Me._colorAttachment.view = Re)
      }))
    }
    je.r(Qe), je.d(Qe, {
      configureSwapchainOverlayScene: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);