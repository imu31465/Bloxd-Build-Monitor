export const id = 35;
export const ids = [35];
export const modules = {
  35835: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      clientHintsRead: () => Ix,
      debugDeviceLines: () => Nx
    });
    var rx = Ox(769),
      Kx = Ox(99),
      hx = Ox(142),
      cx = Ox(136),
      Jx = Ox(837),
      tx = Ox(828);
    const Sx = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Dx(xx) {
      if ("ios" === xx.os) return function(xx) {
        if (null !== xx.appIosVersion) return `${xx.appIosVersion} (the iOS app's)`;
        const Hx = (0, tx.f)(xx.userAgent);
        if (null !== Hx) return `${Hx} (the in-app browser's iOS token)`;
        const {
          browser: Ox,
          os: rx
        } = xx.agent;
        if ("Safari" === Ox.name && Ox.version) return `${Ox.version} (Safari's version, which follows iOS)`;
        const Kx = rx.version;
        if ("iOS" !== rx.name || !Kx) return "? (a desktop user agent)";
        const [hx, cx = 0] = Kx.split(".").map(Number);
        return hx < 18 || 18 === hx && cx < 6 ? `${Kx} (user agent)` : `? (the user agent says ${Kx}, frozen from iOS 26)`
      }(xx);
      const Hx = xx.hintsPlatformVersion;
      if (Hx) return "windows" === xx.os ? `${Hx} (${function(xx){const Hx=parseInt(xx,10);if(Hx>=13)return"Windows 11";return Hx>=1?"Windows 10":"Windows 8.1 or older"}(Hx)}, client hints)` : `${Hx} (client hints)`;
      const Ox = xx.agent.os.version;
      return Ox ? Sx.has(Ox) ? `${Ox} (user agent, which may be frozen)` : `${Ox} (user agent)` : "?"
    }

    function ox(xx) {
      var Hx;
      const Ox = (null !== (Hx = xx.fullVersionList) && void 0 !== Hx ? Hx : []).filter((xx => {
        let {
          brand: Hx
        } = xx;
        return !/not.a.brand/i.test(Hx)
      })).map((xx => {
        let {
          brand: Hx,
          version: Ox
        } = xx;
        return `${Hx} ${Ox}`
      }));
      return `${xx.platform} ${xx.platformVersion||"?"}, ${Ox.join(", ")||"?"}, ${xx.architecture||"?"} ${xx.bitness||"?"}-bit, model ${xx.model||"?"}, mobile ${xx.mobile}`
    }
    let ix = "pending";
    const Xx = navigator.userAgentData;
    void 0 === Xx && (ix = "none (the browser has none)");
    const Ix = void 0 === Xx ? Promise.resolve() : Xx.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((xx => {
      ix = xx
    }), (xx => {
      ix = `failed (${String(xx)})`
    }));

    function jx() {
      const xx = (0, cx.u)(),
        Hx = null !== xx && void 0 !== xx ? xx : (0, cx.m)(),
        Ox = (0, cx.l)();
      return [Hx ? `webgl ${Hx.vendor} / ${Hx.renderer} (${xx?"the renderer's context":"a probe"})` : "webgl ?", Ox ? `webgpu adapter ${Ox.vendor||"?"}/${Ox.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Nx() {
      var xx, Hx, Ox, cx, tx, Sx;
      const Xx = (0, Kx.getUserAgentDetails)(),
        Ix = (0, Kx.getOperatingSystem)(),
        Nx = Dx({
          os: Ix,
          userAgent: navigator.userAgent,
          agent: Xx,
          appIosVersion: Jx.g,
          hintsPlatformVersion: "string" === typeof ix ? void 0 : ix.platformVersion
        }),
        Ax = (0, rx.l)(navigator.platform, navigator.maxTouchPoints, hx.siteUsed, (0, Kx.getWebGpuSupported)());
      return [`os ${Ix} ${Nx}; user agent's ${null!==(xx=Xx.os.name)&&void 0!==xx?xx:"?"} ${null!==(Hx=Xx.os.version)&&void 0!==Hx?Hx:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Kx.getPlatformType)()}`, `browser ${null!==(Ox=Xx.browser.name)&&void 0!==Ox?Ox:"?"} ${null!==(cx=Xx.browser.version)&&void 0!==cx?cx:"?"}, engine ${null!==(tx=Xx.engine.name)&&void 0!==tx?tx:"?"} ${null!==(Sx=Xx.engine.version)&&void 0!==Sx?Sx:"?"}`, `client hints ${"string"===typeof ix?ix:ox(ix)}`, `gpu ${jx()}`, `client ${rx.u.client} (${rx.u.reason})`, `surface site ${hx.siteUsed}, subsite ${hx.subsiteUsed}${hx.isIframed?", iframed":""}, capped surface ${null!==Ax&&void 0!==Ax?Ax:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);