export const id = 38;
export const ids = [38];
export const modules = {
  36846: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      clientHintsRead: () => yP,
      debugDeviceLines: () => pP
    });
    var AP = RP(1054),
      fP = RP(115),
      sP = RP(832),
      SP = RP(825),
      GP = RP(1155),
      lP = RP(1142);
    const wP = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function IP(PP) {
      if ("ios" === PP.os) return function(PP) {
        if (null !== PP.appIosVersion) return `${PP.appIosVersion} (the iOS app's)`;
        const JP = (0, lP.d)(PP.userAgent);
        if (null !== JP) return `${JP} (the in-app browser's iOS token)`;
        const {
          browser: RP,
          os: AP
        } = PP.agent;
        if ("Safari" === RP.name && RP.version) return `${RP.version} (Safari's version, which follows iOS)`;
        const fP = AP.version;
        if ("iOS" !== AP.name || !fP) return "? (a desktop user agent)";
        const [sP, SP = 0] = fP.split(".").map(Number);
        return sP < 18 || 18 === sP && SP < 6 ? `${fP} (user agent)` : `? (the user agent says ${fP}, frozen from iOS 26)`
      }(PP);
      const JP = PP.hintsPlatformVersion;
      if (JP) return "windows" === PP.os ? `${JP} (${function(PP){const JP=parseInt(PP,10);if(JP>=13)return"Windows 11";return JP>=1?"Windows 10":"Windows 8.1 or older"}(JP)}, client hints)` : `${JP} (client hints)`;
      const RP = PP.agent.os.version;
      return RP ? wP.has(RP) ? `${RP} (user agent, which may be frozen)` : `${RP} (user agent)` : "?"
    }

    function gP(PP) {
      var JP;
      const RP = (null !== (JP = PP.fullVersionList) && void 0 !== JP ? JP : []).filter((PP => {
        let {
          brand: JP
        } = PP;
        return !/not.a.brand/i.test(JP)
      })).map((PP => {
        let {
          brand: JP,
          version: RP
        } = PP;
        return `${JP} ${RP}`
      }));
      return `${PP.platform} ${PP.platformVersion||"?"}, ${RP.join(", ")||"?"}, ${PP.architecture||"?"} ${PP.bitness||"?"}-bit, model ${PP.model||"?"}, mobile ${PP.mobile}`
    }
    let jP = "pending";
    const vP = navigator.userAgentData;
    void 0 === vP && (jP = "none (the browser has none)");
    const yP = void 0 === vP ? Promise.resolve() : vP.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((PP => {
      jP = PP
    }), (PP => {
      jP = `failed (${String(PP)})`
    }));

    function zP() {
      const PP = (0, SP.x)(),
        JP = null !== PP && void 0 !== PP ? PP : (0, SP.o)(),
        RP = (0, SP.k)();
      return [JP ? `webgl ${JP.vendor} / ${JP.renderer} (${PP?"the renderer's context":"a probe"})` : "webgl ?", RP ? `webgpu adapter ${RP.vendor||"?"}/${RP.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function pP() {
      var PP, JP, RP, SP, lP, wP;
      const vP = (0, fP.getUserAgentDetails)(),
        yP = (0, fP.getOperatingSystem)(),
        pP = IP({
          os: yP,
          userAgent: navigator.userAgent,
          agent: vP,
          appIosVersion: GP.f,
          hintsPlatformVersion: "string" === typeof jP ? void 0 : jP.platformVersion
        }),
        xP = (0, AP.x)(navigator.platform, navigator.maxTouchPoints, sP.siteUsed, (0, fP.getWebGpuSupported)());
      return [`os ${yP} ${pP}; user agent's ${null!==(PP=vP.os.name)&&void 0!==PP?PP:"?"} ${null!==(JP=vP.os.version)&&void 0!==JP?JP:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,fP.getPlatformType)()}`, `browser ${null!==(RP=vP.browser.name)&&void 0!==RP?RP:"?"} ${null!==(SP=vP.browser.version)&&void 0!==SP?SP:"?"}, engine ${null!==(lP=vP.engine.name)&&void 0!==lP?lP:"?"} ${null!==(wP=vP.engine.version)&&void 0!==wP?wP:"?"}`, `client hints ${"string"===typeof jP?jP:gP(jP)}`, `gpu ${zP()}`, `client ${AP.v.client} (${AP.v.reason})`, `surface site ${sP.siteUsed}, subsite ${sP.subsiteUsed}${sP.isIframed?", iframed":""}, device surface ${null!==xP&&void 0!==xP?xP:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);