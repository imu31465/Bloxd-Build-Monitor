export const id = 37;
export const ids = [37];
export const modules = {
  36193: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      clientHintsRead: () => LV,
      debugDeviceLines: () => wV
    });
    var tV = PV(701),
      pV = PV(112),
      fV = PV(146),
      IV = PV(143),
      SV = PV(803),
      gV = PV(792);
    const jV = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function ZV(VV) {
      if ("ios" === VV.os) return function(VV) {
        if (null !== VV.appIosVersion) return `${VV.appIosVersion} (the iOS app's)`;
        const XV = (0, gV.i)(VV.userAgent);
        if (null !== XV) return `${XV} (the in-app browser's iOS token)`;
        const {
          browser: PV,
          os: tV
        } = VV.agent;
        if ("Safari" === PV.name && PV.version) return `${PV.version} (Safari's version, which follows iOS)`;
        const pV = tV.version;
        if ("iOS" !== tV.name || !pV) return "? (a desktop user agent)";
        const [fV, IV = 0] = pV.split(".").map(Number);
        return fV < 18 || 18 === fV && IV < 6 ? `${pV} (user agent)` : `? (the user agent says ${pV}, frozen from iOS 26)`
      }(VV);
      const XV = VV.hintsPlatformVersion;
      if (XV) return "windows" === VV.os ? `${XV} (${function(VV){const XV=parseInt(VV,10);if(XV>=13)return"Windows 11";return XV>=1?"Windows 10":"Windows 8.1 or older"}(XV)}, client hints)` : `${XV} (client hints)`;
      const PV = VV.agent.os.version;
      return PV ? jV.has(PV) ? `${PV} (user agent, which may be frozen)` : `${PV} (user agent)` : "?"
    }

    function cV(VV) {
      var XV;
      const PV = (null !== (XV = VV.fullVersionList) && void 0 !== XV ? XV : []).filter((VV => {
        let {
          brand: XV
        } = VV;
        return !/not.a.brand/i.test(XV)
      })).map((VV => {
        let {
          brand: XV,
          version: PV
        } = VV;
        return `${XV} ${PV}`
      }));
      return `${VV.platform} ${VV.platformVersion||"?"}, ${PV.join(", ")||"?"}, ${VV.architecture||"?"} ${VV.bitness||"?"}-bit, model ${VV.model||"?"}, mobile ${VV.mobile}`
    }
    let bV = "pending";
    const kV = navigator.userAgentData;
    void 0 === kV && (bV = "none (the browser has none)");
    const LV = void 0 === kV ? Promise.resolve() : kV.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((VV => {
      bV = VV
    }), (VV => {
      bV = `failed (${String(VV)})`
    }));

    function TV() {
      const VV = (0, IV.t)(),
        XV = null !== VV && void 0 !== VV ? VV : (0, IV.l)(),
        PV = (0, IV.i)();
      return [XV ? `webgl ${XV.vendor} / ${XV.renderer} (${VV?"the renderer's context":"a probe"})` : "webgl ?", PV ? `webgpu adapter ${PV.vendor||"?"}/${PV.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function wV() {
      var VV, XV, PV, IV, gV, jV;
      const kV = (0, pV.getUserAgentDetails)(),
        LV = (0, pV.getOperatingSystem)(),
        wV = ZV({
          os: LV,
          userAgent: navigator.userAgent,
          agent: kV,
          appIosVersion: SV.g,
          hintsPlatformVersion: "string" === typeof bV ? void 0 : bV.platformVersion
        }),
        nV = (0, tV.l)(navigator.platform, navigator.maxTouchPoints, fV.siteUsed, (0, pV.getWebGpuSupported)());
      return [`os ${LV} ${wV}; user agent's ${null!==(VV=kV.os.name)&&void 0!==VV?VV:"?"} ${null!==(XV=kV.os.version)&&void 0!==XV?XV:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,pV.getPlatformType)()}`, `browser ${null!==(PV=kV.browser.name)&&void 0!==PV?PV:"?"} ${null!==(IV=kV.browser.version)&&void 0!==IV?IV:"?"}, engine ${null!==(gV=kV.engine.name)&&void 0!==gV?gV:"?"} ${null!==(jV=kV.engine.version)&&void 0!==jV?jV:"?"}`, `client hints ${"string"===typeof bV?bV:cV(bV)}`, `gpu ${TV()}`, `client ${tV.v.client} (${tV.v.reason})`, `surface site ${fV.siteUsed}, subsite ${fV.subsiteUsed}${fV.isIframed?", iframed":""}, capped surface ${null!==nV&&void 0!==nV?nV:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);