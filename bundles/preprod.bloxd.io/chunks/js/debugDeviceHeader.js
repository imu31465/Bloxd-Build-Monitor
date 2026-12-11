export const id = 39;
export const ids = [39];
export const modules = {
  37191: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      clientHintsRead: () => Zx,
      debugDeviceLines: () => Yx
    });
    var Kx = Hx(2275),
      rx = Hx(113),
      vx = Hx(799),
      Bx = Hx(792),
      ox = Hx(1037),
      fx = Hx(1026);
    const cx = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Tx(xx) {
      if ("ios" === xx.os) return function(xx) {
        if (null !== xx.appIosVersion) return `${xx.appIosVersion} (the iOS app's)`;
        const Ex = (0, fx.g)(xx.userAgent);
        if (null !== Ex) return `${Ex} (the in-app browser's iOS token)`;
        const {
          browser: Hx,
          os: Kx
        } = xx.agent;
        if ("Safari" === Hx.name && Hx.version) return `${Hx.version} (Safari's version, which follows iOS)`;
        const rx = Kx.version;
        if ("iOS" !== Kx.name || !rx) return "? (a desktop user agent)";
        const [vx, Bx = 0] = rx.split(".").map(Number);
        return vx < 18 || 18 === vx && Bx < 6 ? `${rx} (user agent)` : `? (the user agent says ${rx}, frozen from iOS 26)`
      }(xx);
      const Ex = xx.hintsPlatformVersion;
      if (Ex) return "windows" === xx.os ? `${Ex} (${function(xx){const Ex=parseInt(xx,10);if(Ex>=13)return"Windows 11";return Ex>=1?"Windows 10":"Windows 8.1 or older"}(Ex)}, client hints)` : `${Ex} (client hints)`;
      const Hx = xx.agent.os.version;
      return Hx ? cx.has(Hx) ? `${Hx} (user agent, which may be frozen)` : `${Hx} (user agent)` : "?"
    }

    function px(xx) {
      var Ex;
      const Hx = (null !== (Ex = xx.fullVersionList) && void 0 !== Ex ? Ex : []).filter((xx => {
        let {
          brand: Ex
        } = xx;
        return !/not.a.brand/i.test(Ex)
      })).map((xx => {
        let {
          brand: Ex,
          version: Hx
        } = xx;
        return `${Ex} ${Hx}`
      }));
      return `${xx.platform} ${xx.platformVersion||"?"}, ${Hx.join(", ")||"?"}, ${xx.architecture||"?"} ${xx.bitness||"?"}-bit, model ${xx.model||"?"}, mobile ${xx.mobile}`
    }
    let hx = "pending";
    const Px = navigator.userAgentData;
    void 0 === Px && (hx = "none (the browser has none)");
    const Zx = void 0 === Px ? Promise.resolve() : Px.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((xx => {
      hx = xx
    }), (xx => {
      hx = `failed (${String(xx)})`
    }));

    function jx() {
      const xx = (0, Bx.t)(),
        Ex = null !== xx && void 0 !== xx ? xx : (0, Bx.k)(),
        Hx = (0, Bx.i)();
      return [Ex ? `webgl ${Ex.vendor} / ${Ex.renderer} (${xx?"the renderer's context":"a probe"})` : "webgl ?", Hx ? `webgpu adapter ${Hx.vendor||"?"}/${Hx.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Yx() {
      var xx, Ex, Hx, Bx, fx, cx;
      const Px = (0, rx.getUserAgentDetails)(),
        Zx = (0, rx.getOperatingSystem)(),
        Yx = Tx({
          os: Zx,
          userAgent: navigator.userAgent,
          agent: Px,
          appIosVersion: ox.i,
          hintsPlatformVersion: "string" === typeof hx ? void 0 : hx.platformVersion
        }),
        Sx = (0, Kx.y)(navigator.platform, navigator.maxTouchPoints, vx.siteUsed, (0, rx.getWebGpuSupported)());
      return [`os ${Zx} ${Yx}; user agent's ${null!==(xx=Px.os.name)&&void 0!==xx?xx:"?"} ${null!==(Ex=Px.os.version)&&void 0!==Ex?Ex:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,rx.getPlatformType)()}`, `browser ${null!==(Hx=Px.browser.name)&&void 0!==Hx?Hx:"?"} ${null!==(Bx=Px.browser.version)&&void 0!==Bx?Bx:"?"}, engine ${null!==(fx=Px.engine.name)&&void 0!==fx?fx:"?"} ${null!==(cx=Px.engine.version)&&void 0!==cx?cx:"?"}`, `client hints ${"string"===typeof hx?hx:px(hx)}`, `gpu ${jx()}`, `client ${Kx.v.client} (${Kx.v.reason})`, `surface site ${vx.siteUsed}, subsite ${vx.subsiteUsed}${vx.isIframed?", iframed":""}, device surface ${null!==Sx&&void 0!==Sx?Sx:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);