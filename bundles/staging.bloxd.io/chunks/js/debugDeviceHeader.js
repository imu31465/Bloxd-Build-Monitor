export const id = 35;
export const ids = [35];
export const modules = {
  35354: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      clientHintsRead: () => GX,
      debugDeviceLines: () => eX
    });
    var fX = CX(710),
      aX = CX(104),
      nX = CX(148),
      AX = CX(139),
      oX = CX(4488),
      iX = CX(772);
    const LX = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function cX(XX) {
      if ("ios" === XX.os) return function(XX) {
        if (null !== XX.appIosVersion) return `${XX.appIosVersion} (the iOS app's)`;
        const RX = (0, iX.b)(XX.userAgent);
        if (null !== RX) return `${RX} (the in-app browser's iOS token)`;
        const {
          browser: CX,
          os: fX
        } = XX.agent;
        if ("Safari" === CX.name && CX.version) return `${CX.version} (Safari's version, which follows iOS)`;
        const aX = fX.version;
        if ("iOS" !== fX.name || !aX) return "? (a desktop user agent)";
        const [nX, AX = 0] = aX.split(".").map(Number);
        return nX < 18 || 18 === nX && AX < 6 ? `${aX} (user agent)` : `? (the user agent says ${aX}, frozen from iOS 26)`
      }(XX);
      const RX = XX.hintsPlatformVersion;
      if (RX) return "windows" === XX.os ? `${RX} (${function(XX){const RX=parseInt(XX,10);if(RX>=13)return"Windows 11";return RX>=1?"Windows 10":"Windows 8.1 or older"}(RX)}, client hints)` : `${RX} (client hints)`;
      const CX = XX.agent.os.version;
      return CX ? LX.has(CX) ? `${CX} (user agent, which may be frozen)` : `${CX} (user agent)` : "?"
    }

    function dX(XX) {
      var RX;
      const CX = (null !== (RX = XX.fullVersionList) && void 0 !== RX ? RX : []).filter((XX => {
        let {
          brand: RX
        } = XX;
        return !/not.a.brand/i.test(RX)
      })).map((XX => {
        let {
          brand: RX,
          version: CX
        } = XX;
        return `${RX} ${CX}`
      }));
      return `${XX.platform} ${XX.platformVersion||"?"}, ${CX.join(", ")||"?"}, ${XX.architecture||"?"} ${XX.bitness||"?"}-bit, model ${XX.model||"?"}, mobile ${XX.mobile}`
    }
    let hX = "pending";
    const PX = navigator.userAgentData;
    void 0 === PX && (hX = "none (the browser has none)");
    const GX = void 0 === PX ? Promise.resolve() : PX.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((XX => {
      hX = XX
    }), (XX => {
      hX = `failed (${String(XX)})`
    }));

    function NX() {
      const XX = (0, AX.y)(),
        RX = null !== XX && void 0 !== XX ? XX : (0, AX.r)(),
        CX = (0, AX.n)();
      return [RX ? `webgl ${RX.vendor} / ${RX.renderer} (${XX?"the renderer's context":"a probe"})` : "webgl ?", CX ? `webgpu adapter ${CX.vendor||"?"}/${CX.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function eX() {
      var XX, RX, CX, AX, iX, LX;
      const PX = (0, aX.getUserAgentDetails)(),
        GX = (0, aX.getOperatingSystem)(),
        eX = cX({
          os: GX,
          userAgent: navigator.userAgent,
          agent: PX,
          appIosVersion: oX.g,
          hintsPlatformVersion: "string" === typeof hX ? void 0 : hX.platformVersion
        }),
        bX = (0, fX.m)(navigator.platform, navigator.maxTouchPoints, nX.siteUsed, (0, aX.getWebGpuSupported)());
      return [`os ${GX} ${eX}; user agent's ${null!==(XX=PX.os.name)&&void 0!==XX?XX:"?"} ${null!==(RX=PX.os.version)&&void 0!==RX?RX:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,aX.getPlatformType)()}`, `browser ${null!==(CX=PX.browser.name)&&void 0!==CX?CX:"?"} ${null!==(AX=PX.browser.version)&&void 0!==AX?AX:"?"}, engine ${null!==(iX=PX.engine.name)&&void 0!==iX?iX:"?"} ${null!==(LX=PX.engine.version)&&void 0!==LX?LX:"?"}`, `client hints ${"string"===typeof hX?hX:dX(hX)}`, `gpu ${NX()}`, `client ${fX.x.client} (${fX.x.reason})`, `surface site ${nX.siteUsed}, subsite ${nX.subsiteUsed}${nX.isIframed?", iframed":""}, capped surface ${null!==bX&&void 0!==bX?bX:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);