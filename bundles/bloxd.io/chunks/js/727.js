export const id = 727;
export const ids = [727];
export const modules = {
  68349: (ss, ws, Gs) => {
    function us(ss, ws) {
      for (const Gs of ss._frameGraph._tasks)
        if (Gs?._config && Gs._colorAttachment && (Gs._config.rt === ws.scRT || Gs._config.rst === ws.scRT)) return Gs
    }

    function ns(ss, ws) {
      const Gs = ss._renderingContexts[ss._renderingContexts.length - 1];
      if (!Gs?._frameGraph) return;
      const ns = us(ws, ss);
      if (!ns) return;
      if (1 === ss.msaaSamples) return void(ns._config.clr = !1);
      const cs = ns.enabled;
      ns._config.clr = !0, ns.enabled = !1, ws._beforeRender.unshift((() => {
        const ws = us(Gs, ss),
          Es = ws?._config.rst === ss.scRT && ws._config.rt._colorView;
        ns.enabled = !!Es && cs, ns._config.clr = !Es, Es && (ns._colorAttachment.view = Es)
      }))
    }
    Gs.r(ws), Gs.d(ws, {
      configureSwapchainOverlayScene: () => ns
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);