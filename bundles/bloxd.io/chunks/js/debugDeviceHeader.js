export const id = 38;
export const ids = [38];
export const modules = {
  37156: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      clientHintsRead: () => BN,
      debugDeviceLines: () => TN
    });
    var tN = eN(1060),
      ON = eN(125),
      VN = eN(817),
      uN = eN(812),
      KN = eN(1148),
      HN = eN(1138);
    const FN = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function fN(NN) {
      if ("ios" === NN.os) return function(NN) {
        if (null !== NN.appIosVersion) return `${NN.appIosVersion} (the iOS app's)`;
        const nN = (0, HN.g)(NN.userAgent);
        if (null !== nN) return `${nN} (the in-app browser's iOS token)`;
        const {
          browser: eN,
          os: tN
        } = NN.agent;
        if ("Safari" === eN.name && eN.version) return `${eN.version} (Safari's version, which follows iOS)`;
        const ON = tN.version;
        if ("iOS" !== tN.name || !ON) return "? (a desktop user agent)";
        const [VN, uN = 0] = ON.split(".").map(Number);
        return VN < 18 || 18 === VN && uN < 6 ? `${ON} (user agent)` : `? (the user agent says ${ON}, frozen from iOS 26)`
      }(NN);
      const nN = NN.hintsPlatformVersion;
      if (nN) return "windows" === NN.os ? `${nN} (${function(NN){const nN=parseInt(NN,10);if(nN>=13)return"Windows 11";return nN>=1?"Windows 10":"Windows 8.1 or older"}(nN)}, client hints)` : `${nN} (client hints)`;
      const eN = NN.agent.os.version;
      return eN ? FN.has(eN) ? `${eN} (user agent, which may be frozen)` : `${eN} (user agent)` : "?"
    }

    function rN(NN) {
      var nN;
      const eN = (null !== (nN = NN.fullVersionList) && void 0 !== nN ? nN : []).filter((NN => {
        let {
          brand: nN
        } = NN;
        return !/not.a.brand/i.test(nN)
      })).map((NN => {
        let {
          brand: nN,
          version: eN
        } = NN;
        return `${nN} ${eN}`
      }));
      return `${NN.platform} ${NN.platformVersion||"?"}, ${eN.join(", ")||"?"}, ${NN.architecture||"?"} ${NN.bitness||"?"}-bit, model ${NN.model||"?"}, mobile ${NN.mobile}`
    }
    let dN = "pending";
    const LN = navigator.userAgentData;
    void 0 === LN && (dN = "none (the browser has none)");
    const BN = void 0 === LN ? Promise.resolve() : LN.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((NN => {
      dN = NN
    }), (NN => {
      dN = `failed (${String(NN)})`
    }));

    function jN() {
      const NN = (0, uN.r)(),
        nN = null !== NN && void 0 !== NN ? NN : (0, uN.m)(),
        eN = (0, uN.k)();
      return [nN ? `webgl ${nN.vendor} / ${nN.renderer} (${NN?"the renderer's context":"a probe"})` : "webgl ?", eN ? `webgpu adapter ${eN.vendor||"?"}/${eN.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function TN() {
      var NN, nN, eN, uN, HN, FN;
      const LN = (0, ON.getUserAgentDetails)(),
        BN = (0, ON.getOperatingSystem)(),
        TN = fN({
          os: BN,
          userAgent: navigator.userAgent,
          agent: LN,
          appIosVersion: KN.e,
          hintsPlatformVersion: "string" === typeof dN ? void 0 : dN.platformVersion
        }),
        hN = (0, tN.t)(navigator.platform, navigator.maxTouchPoints, VN.siteUsed, (0, ON.getWebGpuSupported)());
      return [`os ${BN} ${TN}; user agent's ${null!==(NN=LN.os.name)&&void 0!==NN?NN:"?"} ${null!==(nN=LN.os.version)&&void 0!==nN?nN:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,ON.getPlatformType)()}`, `browser ${null!==(eN=LN.browser.name)&&void 0!==eN?eN:"?"} ${null!==(uN=LN.browser.version)&&void 0!==uN?uN:"?"}, engine ${null!==(HN=LN.engine.name)&&void 0!==HN?HN:"?"} ${null!==(FN=LN.engine.version)&&void 0!==FN?FN:"?"}`, `client hints ${"string"===typeof dN?dN:rN(dN)}`, `gpu ${jN()}`, `client ${tN.q.client} (${tN.q.reason})`, `surface site ${VN.siteUsed}, subsite ${VN.subsiteUsed}${VN.isIframed?", iframed":""}, device surface ${null!==hN&&void 0!==hN?hN:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);