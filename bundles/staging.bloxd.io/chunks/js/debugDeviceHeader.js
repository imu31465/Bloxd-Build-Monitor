export const id = 39;
export const ids = [39];
export const modules = {
  37090: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      clientHintsRead: () => Br,
      debugDeviceLines: () => Ur
    });
    var mr = or(2181),
      xr = or(103),
      Vr = or(773),
      Zr = or(765),
      dr = or(1014),
      Rr = or(1005);
    const gr = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Xr(rr) {
      if ("ios" === rr.os) return function(rr) {
        if (null !== rr.appIosVersion) return `${rr.appIosVersion} (the iOS app's)`;
        const Wr = (0, Rr.g)(rr.userAgent);
        if (null !== Wr) return `${Wr} (the in-app browser's iOS token)`;
        const {
          browser: or,
          os: mr
        } = rr.agent;
        if ("Safari" === or.name && or.version) return `${or.version} (Safari's version, which follows iOS)`;
        const xr = mr.version;
        if ("iOS" !== mr.name || !xr) return "? (a desktop user agent)";
        const [Vr, Zr = 0] = xr.split(".").map(Number);
        return Vr < 18 || 18 === Vr && Zr < 6 ? `${xr} (user agent)` : `? (the user agent says ${xr}, frozen from iOS 26)`
      }(rr);
      const Wr = rr.hintsPlatformVersion;
      if (Wr) return "windows" === rr.os ? `${Wr} (${function(rr){const Wr=parseInt(rr,10);if(Wr>=13)return"Windows 11";return Wr>=1?"Windows 10":"Windows 8.1 or older"}(Wr)}, client hints)` : `${Wr} (client hints)`;
      const or = rr.agent.os.version;
      return or ? gr.has(or) ? `${or} (user agent, which may be frozen)` : `${or} (user agent)` : "?"
    }

    function nr(rr) {
      var Wr;
      const or = (null !== (Wr = rr.fullVersionList) && void 0 !== Wr ? Wr : []).filter((rr => {
        let {
          brand: Wr
        } = rr;
        return !/not.a.brand/i.test(Wr)
      })).map((rr => {
        let {
          brand: Wr,
          version: or
        } = rr;
        return `${Wr} ${or}`
      }));
      return `${rr.platform} ${rr.platformVersion||"?"}, ${or.join(", ")||"?"}, ${rr.architecture||"?"} ${rr.bitness||"?"}-bit, model ${rr.model||"?"}, mobile ${rr.mobile}`
    }
    let Sr = "pending";
    const Er = navigator.userAgentData;
    void 0 === Er && (Sr = "none (the browser has none)");
    const Br = void 0 === Er ? Promise.resolve() : Er.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((rr => {
      Sr = rr
    }), (rr => {
      Sr = `failed (${String(rr)})`
    }));

    function Nr() {
      const rr = (0, Zr.z)(),
        Wr = null !== rr && void 0 !== rr ? rr : (0, Zr.n)(),
        or = (0, Zr.j)();
      return [Wr ? `webgl ${Wr.vendor} / ${Wr.renderer} (${rr?"the renderer's context":"a probe"})` : "webgl ?", or ? `webgpu adapter ${or.vendor||"?"}/${or.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Ur() {
      var rr, Wr, or, Zr, Rr, gr;
      const Er = (0, xr.getUserAgentDetails)(),
        Br = (0, xr.getOperatingSystem)(),
        Ur = Xr({
          os: Br,
          userAgent: navigator.userAgent,
          agent: Er,
          appIosVersion: dr.i,
          hintsPlatformVersion: "string" === typeof Sr ? void 0 : Sr.platformVersion
        }),
        zr = (0, mr.r)(navigator.platform, navigator.maxTouchPoints, Vr.siteUsed, (0, xr.getWebGpuSupported)());
      return [`os ${Br} ${Ur}; user agent's ${null!==(rr=Er.os.name)&&void 0!==rr?rr:"?"} ${null!==(Wr=Er.os.version)&&void 0!==Wr?Wr:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,xr.getPlatformType)()}`, `browser ${null!==(or=Er.browser.name)&&void 0!==or?or:"?"} ${null!==(Zr=Er.browser.version)&&void 0!==Zr?Zr:"?"}, engine ${null!==(Rr=Er.engine.name)&&void 0!==Rr?Rr:"?"} ${null!==(gr=Er.engine.version)&&void 0!==gr?gr:"?"}`, `client hints ${"string"===typeof Sr?Sr:nr(Sr)}`, `gpu ${Nr()}`, `client ${mr.o.client} (${mr.o.reason})`, `surface site ${Vr.siteUsed}, subsite ${Vr.subsiteUsed}${Vr.isIframed?", iframed":""}, device surface ${null!==zr&&void 0!==zr?zr:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);