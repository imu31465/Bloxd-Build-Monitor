export const id = 713;
export const ids = [713];
export const modules = {
  67156: (FF, cF, IF) => {
    function KF(FF, cF) {
      for (const IF of FF._frameGraph._tasks)
        if (IF?._config && IF._colorAttachment && (IF._config.rt === cF.scRT || IF._config.rst === cF.scRT)) return IF
    }

    function sF(FF, cF) {
      const IF = FF._renderingContexts[FF._renderingContexts.length - 1];
      if (!IF?._frameGraph) return;
      const sF = KF(cF, FF);
      if (!sF) return;
      if (1 === FF.msaaSamples) return void(sF._config.clr = !1);
      const AF = sF.enabled;
      sF._config.clr = !0, sF.enabled = !1, cF._beforeRender.unshift((() => {
        const cF = KF(IF, FF),
          uF = cF?._config.rst === FF.scRT && cF._config.rt._colorView;
        sF.enabled = !!uF && AF, sF._config.clr = !uF, uF && (sF._colorAttachment.view = uF)
      }))
    }
    IF.r(cF), IF.d(cF, {
      configureSwapchainOverlayScene: () => sF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);