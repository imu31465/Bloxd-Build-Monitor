export const id = 727;
export const ids = [727];
export const modules = {
  68664: (NN, nN, eN) => {
    function tN(NN, nN) {
      for (const eN of NN._frameGraph._tasks)
        if (eN?._config && eN._colorAttachment && (eN._config.rt === nN.scRT || eN._config.rst === nN.scRT)) return eN
    }

    function ON(NN, nN) {
      const eN = NN._renderingContexts[NN._renderingContexts.length - 1];
      if (!eN?._frameGraph) return;
      const ON = tN(nN, NN);
      if (!ON) return;
      if (1 === NN.msaaSamples) return void(ON._config.clr = !1);
      const VN = ON.enabled;
      ON._config.clr = !0, ON.enabled = !1, nN._beforeRender.unshift((() => {
        const nN = tN(eN, NN),
          uN = nN?._config.rst === NN.scRT && nN._config.rt._colorView;
        ON.enabled = !!uN && VN, ON._config.clr = !uN, uN && (ON._colorAttachment.view = uN)
      }))
    }
    eN.r(nN), eN.d(nN, {
      configureSwapchainOverlayScene: () => ON
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);