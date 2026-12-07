export const id = 38;
export const ids = [38];
export const modules = {
  36694: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      clientHintsRead: () => Nx,
      debugDeviceLines: () => Ix
    });
    var Zx = gx(1046),
      Px = gx(110),
      Ux = gx(825),
      bx = gx(819),
      Fx = gx(1169),
      fx = gx(1154);
    const zx = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function kx(xx) {
      if ("ios" === xx.os) return function(xx) {
        if (null !== xx.appIosVersion) return `${xx.appIosVersion} (the iOS app's)`;
        const px = (0, fx.h)(xx.userAgent);
        if (null !== px) return `${px} (the in-app browser's iOS token)`;
        const {
          browser: gx,
          os: Zx
        } = xx.agent;
        if ("Safari" === gx.name && gx.version) return `${gx.version} (Safari's version, which follows iOS)`;
        const Px = Zx.version;
        if ("iOS" !== Zx.name || !Px) return "? (a desktop user agent)";
        const [Ux, bx = 0] = Px.split(".").map(Number);
        return Ux < 18 || 18 === Ux && bx < 6 ? `${Px} (user agent)` : `? (the user agent says ${Px}, frozen from iOS 26)`
      }(xx);
      const px = xx.hintsPlatformVersion;
      if (px) return "windows" === xx.os ? `${px} (${function(xx){const px=parseInt(xx,10);if(px>=13)return"Windows 11";return px>=1?"Windows 10":"Windows 8.1 or older"}(px)}, client hints)` : `${px} (client hints)`;
      const gx = xx.agent.os.version;
      return gx ? zx.has(gx) ? `${gx} (user agent, which may be frozen)` : `${gx} (user agent)` : "?"
    }

    function sx(xx) {
      var px;
      const gx = (null !== (px = xx.fullVersionList) && void 0 !== px ? px : []).filter((xx => {
        let {
          brand: px
        } = xx;
        return !/not.a.brand/i.test(px)
      })).map((xx => {
        let {
          brand: px,
          version: gx
        } = xx;
        return `${px} ${gx}`
      }));
      return `${xx.platform} ${xx.platformVersion||"?"}, ${gx.join(", ")||"?"}, ${xx.architecture||"?"} ${xx.bitness||"?"}-bit, model ${xx.model||"?"}, mobile ${xx.mobile}`
    }
    let ax = "pending";
    const wx = navigator.userAgentData;
    void 0 === wx && (ax = "none (the browser has none)");
    const Nx = void 0 === wx ? Promise.resolve() : wx.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((xx => {
      ax = xx
    }), (xx => {
      ax = `failed (${String(xx)})`
    }));

    function lx() {
      const xx = (0, bx.C)(),
        px = null !== xx && void 0 !== xx ? xx : (0, bx.q)(),
        gx = (0, bx.m)();
      return [px ? `webgl ${px.vendor} / ${px.renderer} (${xx?"the renderer's context":"a probe"})` : "webgl ?", gx ? `webgpu adapter ${gx.vendor||"?"}/${gx.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Ix() {
      var xx, px, gx, bx, fx, zx;
      const wx = (0, Px.getUserAgentDetails)(),
        Nx = (0, Px.getOperatingSystem)(),
        Ix = kx({
          os: Nx,
          userAgent: navigator.userAgent,
          agent: wx,
          appIosVersion: Fx.d,
          hintsPlatformVersion: "string" === typeof ax ? void 0 : ax.platformVersion
        }),
        cx = (0, Zx.l)(navigator.platform, navigator.maxTouchPoints, Ux.siteUsed, (0, Px.getWebGpuSupported)());
      return [`os ${Nx} ${Ix}; user agent's ${null!==(xx=wx.os.name)&&void 0!==xx?xx:"?"} ${null!==(px=wx.os.version)&&void 0!==px?px:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Px.getPlatformType)()}`, `browser ${null!==(gx=wx.browser.name)&&void 0!==gx?gx:"?"} ${null!==(bx=wx.browser.version)&&void 0!==bx?bx:"?"}, engine ${null!==(fx=wx.engine.name)&&void 0!==fx?fx:"?"} ${null!==(zx=wx.engine.version)&&void 0!==zx?zx:"?"}`, `client hints ${"string"===typeof ax?ax:sx(ax)}`, `gpu ${lx()}`, `client ${Zx.s.client} (${Zx.s.reason})`, `surface site ${Ux.siteUsed}, subsite ${Ux.subsiteUsed}${Ux.isIframed?", iframed":""}, capped surface ${null!==cx&&void 0!==cx?cx:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);