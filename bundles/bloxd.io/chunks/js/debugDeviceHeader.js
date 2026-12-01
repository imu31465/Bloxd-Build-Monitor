export const id = 37;
export const ids = [37];
export const modules = {
  35959: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      clientHintsRead: () => de,
      debugDeviceLines: () => Oe
    });
    var Be = Pe(696),
      fe = Pe(105),
      Ee = Pe(151),
      Ne = Pe(143),
      Qe = Pe(798),
      Fe = Pe(789);
    const ge = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Ue(ee) {
      if ("ios" === ee.os) return function(ee) {
        if (null !== ee.appIosVersion) return `${ee.appIosVersion} (the iOS app's)`;
        const Me = (0, Fe.h)(ee.userAgent);
        if (null !== Me) return `${Me} (the in-app browser's iOS token)`;
        const {
          browser: Pe,
          os: Be
        } = ee.agent;
        if ("Safari" === Pe.name && Pe.version) return `${Pe.version} (Safari's version, which follows iOS)`;
        const fe = Be.version;
        if ("iOS" !== Be.name || !fe) return "? (a desktop user agent)";
        const [Ee, Ne = 0] = fe.split(".").map(Number);
        return Ee < 18 || 18 === Ee && Ne < 6 ? `${fe} (user agent)` : `? (the user agent says ${fe}, frozen from iOS 26)`
      }(ee);
      const Me = ee.hintsPlatformVersion;
      if (Me) return "windows" === ee.os ? `${Me} (${function(ee){const Me=parseInt(ee,10);if(Me>=13)return"Windows 11";return Me>=1?"Windows 10":"Windows 8.1 or older"}(Me)}, client hints)` : `${Me} (client hints)`;
      const Pe = ee.agent.os.version;
      return Pe ? ge.has(Pe) ? `${Pe} (user agent, which may be frozen)` : `${Pe} (user agent)` : "?"
    }

    function Ke(ee) {
      var Me;
      const Pe = (null !== (Me = ee.fullVersionList) && void 0 !== Me ? Me : []).filter((ee => {
        let {
          brand: Me
        } = ee;
        return !/not.a.brand/i.test(Me)
      })).map((ee => {
        let {
          brand: Me,
          version: Pe
        } = ee;
        return `${Me} ${Pe}`
      }));
      return `${ee.platform} ${ee.platformVersion||"?"}, ${Pe.join(", ")||"?"}, ${ee.architecture||"?"} ${ee.bitness||"?"}-bit, model ${ee.model||"?"}, mobile ${ee.mobile}`
    }
    let ke = "pending";
    const ie = navigator.userAgentData;
    void 0 === ie && (ke = "none (the browser has none)");
    const de = void 0 === ie ? Promise.resolve() : ie.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ee => {
      ke = ee
    }), (ee => {
      ke = `failed (${String(ee)})`
    }));

    function me() {
      const ee = (0, Ne.C)(),
        Me = null !== ee && void 0 !== ee ? ee : (0, Ne.s)(),
        Pe = (0, Ne.o)();
      return [Me ? `webgl ${Me.vendor} / ${Me.renderer} (${ee?"the renderer's context":"a probe"})` : "webgl ?", Pe ? `webgpu adapter ${Pe.vendor||"?"}/${Pe.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Oe() {
      var ee, Me, Pe, Ne, Fe, ge;
      const ie = (0, fe.getUserAgentDetails)(),
        de = (0, fe.getOperatingSystem)(),
        Oe = Ue({
          os: de,
          userAgent: navigator.userAgent,
          agent: ie,
          appIosVersion: Qe.e,
          hintsPlatformVersion: "string" === typeof ke ? void 0 : ke.platformVersion
        }),
        Re = (0, Be.m)(navigator.platform, navigator.maxTouchPoints, Ee.siteUsed, (0, fe.getWebGpuSupported)());
      return [`os ${de} ${Oe}; user agent's ${null!==(ee=ie.os.name)&&void 0!==ee?ee:"?"} ${null!==(Me=ie.os.version)&&void 0!==Me?Me:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,fe.getPlatformType)()}`, `browser ${null!==(Pe=ie.browser.name)&&void 0!==Pe?Pe:"?"} ${null!==(Ne=ie.browser.version)&&void 0!==Ne?Ne:"?"}, engine ${null!==(Fe=ie.engine.name)&&void 0!==Fe?Fe:"?"} ${null!==(ge=ie.engine.version)&&void 0!==ge?ge:"?"}`, `client hints ${"string"===typeof ke?ke:Ke(ke)}`, `gpu ${me()}`, `client ${Be.v.client} (${Be.v.reason})`, `surface site ${Ee.siteUsed}, subsite ${Ee.subsiteUsed}${Ee.isIframed?", iframed":""}, capped surface ${null!==Re&&void 0!==Re?Re:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);