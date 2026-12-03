export const id = 38;
export const ids = [38];
export const modules = {
  36495: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      clientHintsRead: () => xU,
      debugDeviceLines: () => eU
    });
    var tU = FU(755),
      aU = FU(101),
      gU = FU(147),
      pU = FU(139),
      nU = FU(845),
      NU = FU(831);
    const dU = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function AU(UU) {
      if ("ios" === UU.os) return function(UU) {
        if (null !== UU.appIosVersion) return `${UU.appIosVersion} (the iOS app's)`;
        const uU = (0, NU.d)(UU.userAgent);
        if (null !== uU) return `${uU} (the in-app browser's iOS token)`;
        const {
          browser: FU,
          os: tU
        } = UU.agent;
        if ("Safari" === FU.name && FU.version) return `${FU.version} (Safari's version, which follows iOS)`;
        const aU = tU.version;
        if ("iOS" !== tU.name || !aU) return "? (a desktop user agent)";
        const [gU, pU = 0] = aU.split(".").map(Number);
        return gU < 18 || 18 === gU && pU < 6 ? `${aU} (user agent)` : `? (the user agent says ${aU}, frozen from iOS 26)`
      }(UU);
      const uU = UU.hintsPlatformVersion;
      if (uU) return "windows" === UU.os ? `${uU} (${function(UU){const uU=parseInt(UU,10);if(uU>=13)return"Windows 11";return uU>=1?"Windows 10":"Windows 8.1 or older"}(uU)}, client hints)` : `${uU} (client hints)`;
      const FU = UU.agent.os.version;
      return FU ? dU.has(FU) ? `${FU} (user agent, which may be frozen)` : `${FU} (user agent)` : "?"
    }

    function oU(UU) {
      var uU;
      const FU = (null !== (uU = UU.fullVersionList) && void 0 !== uU ? uU : []).filter((UU => {
        let {
          brand: uU
        } = UU;
        return !/not.a.brand/i.test(uU)
      })).map((UU => {
        let {
          brand: uU,
          version: FU
        } = UU;
        return `${uU} ${FU}`
      }));
      return `${UU.platform} ${UU.platformVersion||"?"}, ${FU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
    }
    let WU = "pending";
    const KU = navigator.userAgentData;
    void 0 === KU && (WU = "none (the browser has none)");
    const xU = void 0 === KU ? Promise.resolve() : KU.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((UU => {
      WU = UU
    }), (UU => {
      WU = `failed (${String(UU)})`
    }));

    function LU() {
      const UU = (0, pU.s)(),
        uU = null !== UU && void 0 !== UU ? UU : (0, pU.l)(),
        FU = (0, pU.h)();
      return [uU ? `webgl ${uU.vendor} / ${uU.renderer} (${UU?"the renderer's context":"a probe"})` : "webgl ?", FU ? `webgpu adapter ${FU.vendor||"?"}/${FU.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function eU() {
      var UU, uU, FU, pU, NU, dU;
      const KU = (0, aU.getUserAgentDetails)(),
        xU = (0, aU.getOperatingSystem)(),
        eU = AU({
          os: xU,
          userAgent: navigator.userAgent,
          agent: KU,
          appIosVersion: nU.d,
          hintsPlatformVersion: "string" === typeof WU ? void 0 : WU.platformVersion
        }),
        bU = (0, tU.k)(navigator.platform, navigator.maxTouchPoints, gU.siteUsed, (0, aU.getWebGpuSupported)());
      return [`os ${xU} ${eU}; user agent's ${null!==(UU=KU.os.name)&&void 0!==UU?UU:"?"} ${null!==(uU=KU.os.version)&&void 0!==uU?uU:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,aU.getPlatformType)()}`, `browser ${null!==(FU=KU.browser.name)&&void 0!==FU?FU:"?"} ${null!==(pU=KU.browser.version)&&void 0!==pU?pU:"?"}, engine ${null!==(NU=KU.engine.name)&&void 0!==NU?NU:"?"} ${null!==(dU=KU.engine.version)&&void 0!==dU?dU:"?"}`, `client hints ${"string"===typeof WU?WU:oU(WU)}`, `gpu ${LU()}`, `client ${tU.x.client} (${tU.x.reason})`, `surface site ${gU.siteUsed}, subsite ${gU.subsiteUsed}${gU.isIframed?", iframed":""}, capped surface ${null!==bU&&void 0!==bU?bU:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);