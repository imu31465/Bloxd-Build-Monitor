export const id = 37;
export const ids = [37];
export const modules = {
  35901: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      clientHintsRead: () => lF,
      debugDeviceLines: () => ZF
    });
    var HF = pF(691),
      oF = pF(84),
      vF = pF(121),
      WF = pF(117),
      tF = pF(798),
      KF = pF(789);
    const zF = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function CF(FF) {
      if ("ios" === FF.os) return function(FF) {
        if (null !== FF.appIosVersion) return `${FF.appIosVersion} (the iOS app's)`;
        const jF = (0, KF.e)(FF.userAgent);
        if (null !== jF) return `${jF} (the in-app browser's iOS token)`;
        const {
          browser: pF,
          os: HF
        } = FF.agent;
        if ("Safari" === pF.name && pF.version) return `${pF.version} (Safari's version, which follows iOS)`;
        const oF = HF.version;
        if ("iOS" !== HF.name || !oF) return "? (a desktop user agent)";
        const [vF, WF = 0] = oF.split(".").map(Number);
        return vF < 18 || 18 === vF && WF < 6 ? `${oF} (user agent)` : `? (the user agent says ${oF}, frozen from iOS 26)`
      }(FF);
      const jF = FF.hintsPlatformVersion;
      if (jF) return "windows" === FF.os ? `${jF} (${function(FF){const jF=parseInt(FF,10);if(jF>=13)return"Windows 11";return jF>=1?"Windows 10":"Windows 8.1 or older"}(jF)}, client hints)` : `${jF} (client hints)`;
      const pF = FF.agent.os.version;
      return pF ? zF.has(pF) ? `${pF} (user agent, which may be frozen)` : `${pF} (user agent)` : "?"
    }

    function qF(FF) {
      var jF;
      const pF = (null !== (jF = FF.fullVersionList) && void 0 !== jF ? jF : []).filter((FF => {
        let {
          brand: jF
        } = FF;
        return !/not.a.brand/i.test(jF)
      })).map((FF => {
        let {
          brand: jF,
          version: pF
        } = FF;
        return `${jF} ${pF}`
      }));
      return `${FF.platform} ${FF.platformVersion||"?"}, ${pF.join(", ")||"?"}, ${FF.architecture||"?"} ${FF.bitness||"?"}-bit, model ${FF.model||"?"}, mobile ${FF.mobile}`
    }
    let gF = "pending";
    const iF = navigator.userAgentData;
    void 0 === iF && (gF = "none (the browser has none)");
    const lF = void 0 === iF ? Promise.resolve() : iF.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((FF => {
      gF = FF
    }), (FF => {
      gF = `failed (${String(FF)})`
    }));

    function sF() {
      const FF = (0, WF.x)(),
        jF = null !== FF && void 0 !== FF ? FF : (0, WF.n)(),
        pF = (0, WF.l)();
      return [jF ? `webgl ${jF.vendor} / ${jF.renderer} (${FF?"the renderer's context":"a probe"})` : "webgl ?", pF ? `webgpu adapter ${pF.vendor||"?"}/${pF.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function ZF() {
      var FF, jF, pF, WF, KF, zF;
      const iF = (0, oF.getUserAgentDetails)(),
        lF = (0, oF.getOperatingSystem)(),
        ZF = CF({
          os: lF,
          userAgent: navigator.userAgent,
          agent: iF,
          appIosVersion: tF.d,
          hintsPlatformVersion: "string" === typeof gF ? void 0 : gF.platformVersion
        }),
        yF = (0, HF.k)(navigator.platform, navigator.maxTouchPoints, vF.siteUsed, (0, oF.getWebGpuSupported)());
      return [`os ${lF} ${ZF}; user agent's ${null!==(FF=iF.os.name)&&void 0!==FF?FF:"?"} ${null!==(jF=iF.os.version)&&void 0!==jF?jF:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,oF.getPlatformType)()}`, `browser ${null!==(pF=iF.browser.name)&&void 0!==pF?pF:"?"} ${null!==(WF=iF.browser.version)&&void 0!==WF?WF:"?"}, engine ${null!==(KF=iF.engine.name)&&void 0!==KF?KF:"?"} ${null!==(zF=iF.engine.version)&&void 0!==zF?zF:"?"}`, `client hints ${"string"===typeof gF?gF:qF(gF)}`, `gpu ${sF()}`, `client ${HF.t.client} (${HF.t.reason})`, `surface site ${vF.siteUsed}, subsite ${vF.subsiteUsed}${vF.isIframed?", iframed":""}, capped surface ${null!==yF&&void 0!==yF?yF:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);