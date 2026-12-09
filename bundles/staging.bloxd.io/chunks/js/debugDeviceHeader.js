export const id = 38;
export const ids = [38];
export const modules = {
  36845: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      clientHintsRead: () => we,
      debugDeviceLines: () => Ne
    });
    var le = je(1019),
      Me = je(117),
      ae = je(799),
      Re = je(795),
      ne = je(1111),
      Ye = je(1097);
    const re = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function oe(ee) {
      if ("ios" === ee.os) return function(ee) {
        if (null !== ee.appIosVersion) return `${ee.appIosVersion} (the iOS app's)`;
        const Qe = (0, Ye.f)(ee.userAgent);
        if (null !== Qe) return `${Qe} (the in-app browser's iOS token)`;
        const {
          browser: je,
          os: le
        } = ee.agent;
        if ("Safari" === je.name && je.version) return `${je.version} (Safari's version, which follows iOS)`;
        const Me = le.version;
        if ("iOS" !== le.name || !Me) return "? (a desktop user agent)";
        const [ae, Re = 0] = Me.split(".").map(Number);
        return ae < 18 || 18 === ae && Re < 6 ? `${Me} (user agent)` : `? (the user agent says ${Me}, frozen from iOS 26)`
      }(ee);
      const Qe = ee.hintsPlatformVersion;
      if (Qe) return "windows" === ee.os ? `${Qe} (${function(ee){const Qe=parseInt(ee,10);if(Qe>=13)return"Windows 11";return Qe>=1?"Windows 10":"Windows 8.1 or older"}(Qe)}, client hints)` : `${Qe} (client hints)`;
      const je = ee.agent.os.version;
      return je ? re.has(je) ? `${je} (user agent, which may be frozen)` : `${je} (user agent)` : "?"
    }

    function Ke(ee) {
      var Qe;
      const je = (null !== (Qe = ee.fullVersionList) && void 0 !== Qe ? Qe : []).filter((ee => {
        let {
          brand: Qe
        } = ee;
        return !/not.a.brand/i.test(Qe)
      })).map((ee => {
        let {
          brand: Qe,
          version: je
        } = ee;
        return `${Qe} ${je}`
      }));
      return `${ee.platform} ${ee.platformVersion||"?"}, ${je.join(", ")||"?"}, ${ee.architecture||"?"} ${ee.bitness||"?"}-bit, model ${ee.model||"?"}, mobile ${ee.mobile}`
    }
    let ie = "pending";
    const Ae = navigator.userAgentData;
    void 0 === Ae && (ie = "none (the browser has none)");
    const we = void 0 === Ae ? Promise.resolve() : Ae.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ee => {
      ie = ee
    }), (ee => {
      ie = `failed (${String(ee)})`
    }));

    function fe() {
      const ee = (0, Re.m)(),
        Qe = null !== ee && void 0 !== ee ? ee : (0, Re.h)(),
        je = (0, Re.g)();
      return [Qe ? `webgl ${Qe.vendor} / ${Qe.renderer} (${ee?"the renderer's context":"a probe"})` : "webgl ?", je ? `webgpu adapter ${je.vendor||"?"}/${je.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Ne() {
      var ee, Qe, je, Re, Ye, re;
      const Ae = (0, Me.getUserAgentDetails)(),
        we = (0, Me.getOperatingSystem)(),
        Ne = oe({
          os: we,
          userAgent: navigator.userAgent,
          agent: Ae,
          appIosVersion: ne.h,
          hintsPlatformVersion: "string" === typeof ie ? void 0 : ie.platformVersion
        }),
        Pe = (0, le.m)(navigator.platform, navigator.maxTouchPoints, ae.siteUsed, (0, Me.getWebGpuSupported)());
      return [`os ${we} ${Ne}; user agent's ${null!==(ee=Ae.os.name)&&void 0!==ee?ee:"?"} ${null!==(Qe=Ae.os.version)&&void 0!==Qe?Qe:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Me.getPlatformType)()}`, `browser ${null!==(je=Ae.browser.name)&&void 0!==je?je:"?"} ${null!==(Re=Ae.browser.version)&&void 0!==Re?Re:"?"}, engine ${null!==(Ye=Ae.engine.name)&&void 0!==Ye?Ye:"?"} ${null!==(re=Ae.engine.version)&&void 0!==re?re:"?"}`, `client hints ${"string"===typeof ie?ie:Ke(ie)}`, `gpu ${fe()}`, `client ${le.l.client} (${le.l.reason})`, `surface site ${ae.siteUsed}, subsite ${ae.subsiteUsed}${ae.isIframed?", iframed":""}, device surface ${null!==Pe&&void 0!==Pe?Pe:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);