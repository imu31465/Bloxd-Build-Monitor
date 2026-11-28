export const id = 35;
export const ids = [35];
export const modules = {
  35331: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      clientHintsRead: () => CJ,
      debugDeviceLines: () => gJ
    });
    var eJ = cJ(676),
      sJ = cJ(80),
      nJ = cJ(119),
      WJ = cJ(110),
      PJ = cJ(4562),
      xJ = cJ(727);
    const FJ = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function iJ(JJ) {
      if ("ios" === JJ.os) return function(JJ) {
        if (null !== JJ.appIosVersion) return `${JJ.appIosVersion} (the iOS app's)`;
        const ZJ = (0, xJ.c)(JJ.userAgent);
        if (null !== ZJ) return `${ZJ} (the in-app browser's iOS token)`;
        const {
          browser: cJ,
          os: eJ
        } = JJ.agent;
        if ("Safari" === cJ.name && cJ.version) return `${cJ.version} (Safari's version, which follows iOS)`;
        const sJ = eJ.version;
        if ("iOS" !== eJ.name || !sJ) return "? (a desktop user agent)";
        const [nJ, WJ = 0] = sJ.split(".").map(Number);
        return nJ < 18 || 18 === nJ && WJ < 6 ? `${sJ} (user agent)` : `? (the user agent says ${sJ}, frozen from iOS 26)`
      }(JJ);
      const ZJ = JJ.hintsPlatformVersion;
      if (ZJ) return "windows" === JJ.os ? `${ZJ} (${function(JJ){const ZJ=parseInt(JJ,10);if(ZJ>=13)return"Windows 11";return ZJ>=1?"Windows 10":"Windows 8.1 or older"}(ZJ)}, client hints)` : `${ZJ} (client hints)`;
      const cJ = JJ.agent.os.version;
      return cJ ? FJ.has(cJ) ? `${cJ} (user agent, which may be frozen)` : `${cJ} (user agent)` : "?"
    }

    function hJ(JJ) {
      var ZJ;
      const cJ = (null !== (ZJ = JJ.fullVersionList) && void 0 !== ZJ ? ZJ : []).filter((JJ => {
        let {
          brand: ZJ
        } = JJ;
        return !/not.a.brand/i.test(ZJ)
      })).map((JJ => {
        let {
          brand: ZJ,
          version: cJ
        } = JJ;
        return `${ZJ} ${cJ}`
      }));
      return `${JJ.platform} ${JJ.platformVersion||"?"}, ${cJ.join(", ")||"?"}, ${JJ.architecture||"?"} ${JJ.bitness||"?"}-bit, model ${JJ.model||"?"}, mobile ${JJ.mobile}`
    }
    let SJ = "pending";
    const RJ = navigator.userAgentData;
    void 0 === RJ && (SJ = "none (the browser has none)");
    const CJ = void 0 === RJ ? Promise.resolve() : RJ.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((JJ => {
      SJ = JJ
    }), (JJ => {
      SJ = `failed (${String(JJ)})`
    }));

    function tJ() {
      const JJ = (0, WJ.C)(),
        ZJ = null !== JJ && void 0 !== JJ ? JJ : (0, WJ.o)(),
        cJ = (0, WJ.k)();
      return [ZJ ? `webgl ${ZJ.vendor} / ${ZJ.renderer} (${JJ?"the renderer's context":"a probe"})` : "webgl ?", cJ ? `webgpu adapter ${cJ.vendor||"?"}/${cJ.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function gJ() {
      var JJ, ZJ, cJ, WJ, xJ, FJ;
      const RJ = (0, sJ.getUserAgentDetails)(),
        CJ = (0, sJ.getOperatingSystem)(),
        gJ = iJ({
          os: CJ,
          userAgent: navigator.userAgent,
          agent: RJ,
          appIosVersion: PJ.e,
          hintsPlatformVersion: "string" === typeof SJ ? void 0 : SJ.platformVersion
        }),
        pJ = (0, eJ.j)(navigator.platform, navigator.maxTouchPoints, nJ.siteUsed, (0, sJ.getWebGpuSupported)());
      return [`os ${CJ} ${gJ}; user agent's ${null!==(JJ=RJ.os.name)&&void 0!==JJ?JJ:"?"} ${null!==(ZJ=RJ.os.version)&&void 0!==ZJ?ZJ:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,sJ.getPlatformType)()}`, `browser ${null!==(cJ=RJ.browser.name)&&void 0!==cJ?cJ:"?"} ${null!==(WJ=RJ.browser.version)&&void 0!==WJ?WJ:"?"}, engine ${null!==(xJ=RJ.engine.name)&&void 0!==xJ?xJ:"?"} ${null!==(FJ=RJ.engine.version)&&void 0!==FJ?FJ:"?"}`, `client hints ${"string"===typeof SJ?SJ:hJ(SJ)}`, `gpu ${tJ()}`, `client ${eJ.u.client} (${eJ.u.reason})`, `surface site ${nJ.siteUsed}, subsite ${nJ.subsiteUsed}${nJ.isIframed?", iframed":""}, capped surface ${null!==pJ&&void 0!==pJ?pJ:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);