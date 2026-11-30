export const id = 35;
export const ids = [35];
export const modules = {
  35686: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      clientHintsRead: () => QC,
      debugDeviceLines: () => yC
    });
    var oC = lC(728),
      aC = lC(125),
      PC = lC(157),
      AC = lC(152),
      KC = lC(4719),
      LC = lC(796);
    const vC = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function bC(CC) {
      if ("ios" === CC.os) return function(CC) {
        if (null !== CC.appIosVersion) return `${CC.appIosVersion} (the iOS app's)`;
        const DC = (0, LC.e)(CC.userAgent);
        if (null !== DC) return `${DC} (the in-app browser's iOS token)`;
        const {
          browser: lC,
          os: oC
        } = CC.agent;
        if ("Safari" === lC.name && lC.version) return `${lC.version} (Safari's version, which follows iOS)`;
        const aC = oC.version;
        if ("iOS" !== oC.name || !aC) return "? (a desktop user agent)";
        const [PC, AC = 0] = aC.split(".").map(Number);
        return PC < 18 || 18 === PC && AC < 6 ? `${aC} (user agent)` : `? (the user agent says ${aC}, frozen from iOS 26)`
      }(CC);
      const DC = CC.hintsPlatformVersion;
      if (DC) return "windows" === CC.os ? `${DC} (${function(CC){const DC=parseInt(CC,10);if(DC>=13)return"Windows 11";return DC>=1?"Windows 10":"Windows 8.1 or older"}(DC)}, client hints)` : `${DC} (client hints)`;
      const lC = CC.agent.os.version;
      return lC ? vC.has(lC) ? `${lC} (user agent, which may be frozen)` : `${lC} (user agent)` : "?"
    }

    function cC(CC) {
      var DC;
      const lC = (null !== (DC = CC.fullVersionList) && void 0 !== DC ? DC : []).filter((CC => {
        let {
          brand: DC
        } = CC;
        return !/not.a.brand/i.test(DC)
      })).map((CC => {
        let {
          brand: DC,
          version: lC
        } = CC;
        return `${DC} ${lC}`
      }));
      return `${CC.platform} ${CC.platformVersion||"?"}, ${lC.join(", ")||"?"}, ${CC.architecture||"?"} ${CC.bitness||"?"}-bit, model ${CC.model||"?"}, mobile ${CC.mobile}`
    }
    let hC = "pending";
    const kC = navigator.userAgentData;
    void 0 === kC && (hC = "none (the browser has none)");
    const QC = void 0 === kC ? Promise.resolve() : kC.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((CC => {
      hC = CC
    }), (CC => {
      hC = `failed (${String(CC)})`
    }));

    function rC() {
      const CC = (0, AC.w)(),
        DC = null !== CC && void 0 !== CC ? CC : (0, AC.p)(),
        lC = (0, AC.m)();
      return [DC ? `webgl ${DC.vendor} / ${DC.renderer} (${CC?"the renderer's context":"a probe"})` : "webgl ?", lC ? `webgpu adapter ${lC.vendor||"?"}/${lC.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function yC() {
      var CC, DC, lC, AC, LC, vC;
      const kC = (0, aC.getUserAgentDetails)(),
        QC = (0, aC.getOperatingSystem)(),
        yC = bC({
          os: QC,
          userAgent: navigator.userAgent,
          agent: kC,
          appIosVersion: KC.h,
          hintsPlatformVersion: "string" === typeof hC ? void 0 : hC.platformVersion
        }),
        iC = (0, oC.n)(navigator.platform, navigator.maxTouchPoints, PC.siteUsed, (0, aC.getWebGpuSupported)());
      return [`os ${QC} ${yC}; user agent's ${null!==(CC=kC.os.name)&&void 0!==CC?CC:"?"} ${null!==(DC=kC.os.version)&&void 0!==DC?DC:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,aC.getPlatformType)()}`, `browser ${null!==(lC=kC.browser.name)&&void 0!==lC?lC:"?"} ${null!==(AC=kC.browser.version)&&void 0!==AC?AC:"?"}, engine ${null!==(LC=kC.engine.name)&&void 0!==LC?LC:"?"} ${null!==(vC=kC.engine.version)&&void 0!==vC?vC:"?"}`, `client hints ${"string"===typeof hC?hC:cC(hC)}`, `gpu ${rC()}`, `client ${oC.y.client} (${oC.y.reason})`, `surface site ${PC.siteUsed}, subsite ${PC.subsiteUsed}${PC.isIframed?", iframed":""}, capped surface ${null!==iC&&void 0!==iC?iC:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);