export const id = 723;
export const ids = [723];
export const modules = {
  68349: (PP, JP, RP) => {
    function AP(PP, JP) {
      for (const RP of PP._frameGraph._tasks)
        if (RP?._config && RP._colorAttachment && (RP._config.rt === JP.scRT || RP._config.rst === JP.scRT)) return RP
    }

    function fP(PP, JP) {
      const RP = PP._renderingContexts[PP._renderingContexts.length - 1];
      if (!RP?._frameGraph) return;
      const fP = AP(JP, PP);
      if (!fP) return;
      if (1 === PP.msaaSamples) return void(fP._config.clr = !1);
      const sP = fP.enabled;
      fP._config.clr = !0, fP.enabled = !1, JP._beforeRender.unshift((() => {
        const JP = AP(RP, PP),
          SP = JP?._config.rst === PP.scRT && JP._config.rt._colorView;
        fP.enabled = !!SP && sP, fP._config.clr = !SP, SP && (fP._colorAttachment.view = SP)
      }))
    }
    RP.r(JP), RP.d(JP, {
      configureSwapchainOverlayScene: () => fP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);