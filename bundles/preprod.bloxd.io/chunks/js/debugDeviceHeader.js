export const id = 38;
export const ids = [38];
export const modules = {
  36358: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      clientHintsRead: () => JI,
      debugDeviceLines: () => XI
    });
    var WI = sI(777),
      QI = sI(117),
      TI = sI(157),
      eI = sI(155),
      gI = sI(878),
      MI = sI(871);
    const OI = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function lI(II) {
      if ("ios" === II.os) return function(II) {
        if (null !== II.appIosVersion) return `${II.appIosVersion} (the iOS app's)`;
        const RI = (0, MI.g)(II.userAgent);
        if (null !== RI) return `${RI} (the in-app browser's iOS token)`;
        const {
          browser: sI,
          os: WI
        } = II.agent;
        if ("Safari" === sI.name && sI.version) return `${sI.version} (Safari's version, which follows iOS)`;
        const QI = WI.version;
        if ("iOS" !== WI.name || !QI) return "? (a desktop user agent)";
        const [TI, eI = 0] = QI.split(".").map(Number);
        return TI < 18 || 18 === TI && eI < 6 ? `${QI} (user agent)` : `? (the user agent says ${QI}, frozen from iOS 26)`
      }(II);
      const RI = II.hintsPlatformVersion;
      if (RI) return "windows" === II.os ? `${RI} (${function(II){const RI=parseInt(II,10);if(RI>=13)return"Windows 11";return RI>=1?"Windows 10":"Windows 8.1 or older"}(RI)}, client hints)` : `${RI} (client hints)`;
      const sI = II.agent.os.version;
      return sI ? OI.has(sI) ? `${sI} (user agent, which may be frozen)` : `${sI} (user agent)` : "?"
    }

    function AI(II) {
      var RI;
      const sI = (null !== (RI = II.fullVersionList) && void 0 !== RI ? RI : []).filter((II => {
        let {
          brand: RI
        } = II;
        return !/not.a.brand/i.test(RI)
      })).map((II => {
        let {
          brand: RI,
          version: sI
        } = II;
        return `${RI} ${sI}`
      }));
      return `${II.platform} ${II.platformVersion||"?"}, ${sI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
    }
    let cI = "pending";
    const zI = navigator.userAgentData;
    void 0 === zI && (cI = "none (the browser has none)");
    const JI = void 0 === zI ? Promise.resolve() : zI.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((II => {
      cI = II
    }), (II => {
      cI = `failed (${String(II)})`
    }));

    function qI() {
      const II = (0, eI.u)(),
        RI = null !== II && void 0 !== II ? II : (0, eI.m)(),
        sI = (0, eI.j)();
      return [RI ? `webgl ${RI.vendor} / ${RI.renderer} (${II?"the renderer's context":"a probe"})` : "webgl ?", sI ? `webgpu adapter ${sI.vendor||"?"}/${sI.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function XI() {
      var II, RI, sI, eI, MI, OI;
      const zI = (0, QI.getUserAgentDetails)(),
        JI = (0, QI.getOperatingSystem)(),
        XI = lI({
          os: JI,
          userAgent: navigator.userAgent,
          agent: zI,
          appIosVersion: gI.f,
          hintsPlatformVersion: "string" === typeof cI ? void 0 : cI.platformVersion
        }),
        wI = (0, WI.l)(navigator.platform, navigator.maxTouchPoints, TI.siteUsed, (0, QI.getWebGpuSupported)());
      return [`os ${JI} ${XI}; user agent's ${null!==(II=zI.os.name)&&void 0!==II?II:"?"} ${null!==(RI=zI.os.version)&&void 0!==RI?RI:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,QI.getPlatformType)()}`, `browser ${null!==(sI=zI.browser.name)&&void 0!==sI?sI:"?"} ${null!==(eI=zI.browser.version)&&void 0!==eI?eI:"?"}, engine ${null!==(MI=zI.engine.name)&&void 0!==MI?MI:"?"} ${null!==(OI=zI.engine.version)&&void 0!==OI?OI:"?"}`, `client hints ${"string"===typeof cI?cI:AI(cI)}`, `gpu ${qI()}`, `client ${WI.v.client} (${WI.v.reason})`, `surface site ${TI.siteUsed}, subsite ${TI.subsiteUsed}${TI.isIframed?", iframed":""}, capped surface ${null!==wI&&void 0!==wI?wI:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);