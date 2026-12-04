export const id = 38;
export const ids = [38];
export const modules = {
  36188: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      clientHintsRead: () => YF,
      debugDeviceLines: () => BF
    });
    var KF = IF(1032),
      sF = IF(120),
      AF = IF(810),
      uF = IF(804),
      iF = IF(1131),
      bF = IF(1116);
    const oF = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function rF(FF) {
      if ("ios" === FF.os) return function(FF) {
        if (null !== FF.appIosVersion) return `${FF.appIosVersion} (the iOS app's)`;
        const cF = (0, bF.d)(FF.userAgent);
        if (null !== cF) return `${cF} (the in-app browser's iOS token)`;
        const {
          browser: IF,
          os: KF
        } = FF.agent;
        if ("Safari" === IF.name && IF.version) return `${IF.version} (Safari's version, which follows iOS)`;
        const sF = KF.version;
        if ("iOS" !== KF.name || !sF) return "? (a desktop user agent)";
        const [AF, uF = 0] = sF.split(".").map(Number);
        return AF < 18 || 18 === AF && uF < 6 ? `${sF} (user agent)` : `? (the user agent says ${sF}, frozen from iOS 26)`
      }(FF);
      const cF = FF.hintsPlatformVersion;
      if (cF) return "windows" === FF.os ? `${cF} (${function(FF){const cF=parseInt(FF,10);if(cF>=13)return"Windows 11";return cF>=1?"Windows 10":"Windows 8.1 or older"}(cF)}, client hints)` : `${cF} (client hints)`;
      const IF = FF.agent.os.version;
      return IF ? oF.has(IF) ? `${IF} (user agent, which may be frozen)` : `${IF} (user agent)` : "?"
    }

    function GF(FF) {
      var cF;
      const IF = (null !== (cF = FF.fullVersionList) && void 0 !== cF ? cF : []).filter((FF => {
        let {
          brand: cF
        } = FF;
        return !/not.a.brand/i.test(cF)
      })).map((FF => {
        let {
          brand: cF,
          version: IF
        } = FF;
        return `${cF} ${IF}`
      }));
      return `${FF.platform} ${FF.platformVersion||"?"}, ${IF.join(", ")||"?"}, ${FF.architecture||"?"} ${FF.bitness||"?"}-bit, model ${FF.model||"?"}, mobile ${FF.mobile}`
    }
    let kF = "pending";
    const QF = navigator.userAgentData;
    void 0 === QF && (kF = "none (the browser has none)");
    const YF = void 0 === QF ? Promise.resolve() : QF.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((FF => {
      kF = FF
    }), (FF => {
      kF = `failed (${String(FF)})`
    }));

    function zF() {
      const FF = (0, uF.v)(),
        cF = null !== FF && void 0 !== FF ? FF : (0, uF.l)(),
        IF = (0, uF.j)();
      return [cF ? `webgl ${cF.vendor} / ${cF.renderer} (${FF?"the renderer's context":"a probe"})` : "webgl ?", IF ? `webgpu adapter ${IF.vendor||"?"}/${IF.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function BF() {
      var FF, cF, IF, uF, bF, oF;
      const QF = (0, sF.getUserAgentDetails)(),
        YF = (0, sF.getOperatingSystem)(),
        BF = rF({
          os: YF,
          userAgent: navigator.userAgent,
          agent: QF,
          appIosVersion: iF.f,
          hintsPlatformVersion: "string" === typeof kF ? void 0 : kF.platformVersion
        }),
        JF = (0, KF.l)(navigator.platform, navigator.maxTouchPoints, AF.siteUsed, (0, sF.getWebGpuSupported)());
      return [`os ${YF} ${BF}; user agent's ${null!==(FF=QF.os.name)&&void 0!==FF?FF:"?"} ${null!==(cF=QF.os.version)&&void 0!==cF?cF:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,sF.getPlatformType)()}`, `browser ${null!==(IF=QF.browser.name)&&void 0!==IF?IF:"?"} ${null!==(uF=QF.browser.version)&&void 0!==uF?uF:"?"}, engine ${null!==(bF=QF.engine.name)&&void 0!==bF?bF:"?"} ${null!==(oF=QF.engine.version)&&void 0!==oF?oF:"?"}`, `client hints ${"string"===typeof kF?kF:GF(kF)}`, `gpu ${zF()}`, `client ${KF.t.client} (${KF.t.reason})`, `surface site ${AF.siteUsed}, subsite ${AF.subsiteUsed}${AF.isIframed?", iframed":""}, capped surface ${null!==JF&&void 0!==JF?JF:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);