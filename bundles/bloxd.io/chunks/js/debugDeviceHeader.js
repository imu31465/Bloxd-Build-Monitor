export const id = 38;
export const ids = [38];
export const modules = {
  37132: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      clientHintsRead: () => rt,
      debugDeviceLines: () => Kt
    });
    var Lt = ht(1026),
      Rt = ht(97),
      At = ht(781),
      bt = ht(776),
      Ut = ht(1091),
      Gt = ht(1085);
    const et = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function kt(tt) {
      if ("ios" === tt.os) return function(tt) {
        if (null !== tt.appIosVersion) return `${tt.appIosVersion} (the iOS app's)`;
        const pt = (0, Gt.e)(tt.userAgent);
        if (null !== pt) return `${pt} (the in-app browser's iOS token)`;
        const {
          browser: ht,
          os: Lt
        } = tt.agent;
        if ("Safari" === ht.name && ht.version) return `${ht.version} (Safari's version, which follows iOS)`;
        const Rt = Lt.version;
        if ("iOS" !== Lt.name || !Rt) return "? (a desktop user agent)";
        const [At, bt = 0] = Rt.split(".").map(Number);
        return At < 18 || 18 === At && bt < 6 ? `${Rt} (user agent)` : `? (the user agent says ${Rt}, frozen from iOS 26)`
      }(tt);
      const pt = tt.hintsPlatformVersion;
      if (pt) return "windows" === tt.os ? `${pt} (${function(tt){const pt=parseInt(tt,10);if(pt>=13)return"Windows 11";return pt>=1?"Windows 10":"Windows 8.1 or older"}(pt)}, client hints)` : `${pt} (client hints)`;
      const ht = tt.agent.os.version;
      return ht ? et.has(ht) ? `${ht} (user agent, which may be frozen)` : `${ht} (user agent)` : "?"
    }

    function mt(tt) {
      var pt;
      const ht = (null !== (pt = tt.fullVersionList) && void 0 !== pt ? pt : []).filter((tt => {
        let {
          brand: pt
        } = tt;
        return !/not.a.brand/i.test(pt)
      })).map((tt => {
        let {
          brand: pt,
          version: ht
        } = tt;
        return `${pt} ${ht}`
      }));
      return `${tt.platform} ${tt.platformVersion||"?"}, ${ht.join(", ")||"?"}, ${tt.architecture||"?"} ${tt.bitness||"?"}-bit, model ${tt.model||"?"}, mobile ${tt.mobile}`
    }
    let Tt = "pending";
    const Ot = navigator.userAgentData;
    void 0 === Ot && (Tt = "none (the browser has none)");
    const rt = void 0 === Ot ? Promise.resolve() : Ot.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((tt => {
      Tt = tt
    }), (tt => {
      Tt = `failed (${String(tt)})`
    }));

    function ft() {
      const tt = (0, bt.x)(),
        pt = null !== tt && void 0 !== tt ? tt : (0, bt.n)(),
        ht = (0, bt.k)();
      return [pt ? `webgl ${pt.vendor} / ${pt.renderer} (${tt?"the renderer's context":"a probe"})` : "webgl ?", ht ? `webgpu adapter ${ht.vendor||"?"}/${ht.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Kt() {
      var tt, pt, ht, bt, Gt, et;
      const Ot = (0, Rt.getUserAgentDetails)(),
        rt = (0, Rt.getOperatingSystem)(),
        Kt = kt({
          os: rt,
          userAgent: navigator.userAgent,
          agent: Ot,
          appIosVersion: Ut.c,
          hintsPlatformVersion: "string" === typeof Tt ? void 0 : Tt.platformVersion
        }),
        it = (0, Lt.r)(navigator.platform, navigator.maxTouchPoints, At.siteUsed, (0, Rt.getWebGpuSupported)());
      return [`os ${rt} ${Kt}; user agent's ${null!==(tt=Ot.os.name)&&void 0!==tt?tt:"?"} ${null!==(pt=Ot.os.version)&&void 0!==pt?pt:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Rt.getPlatformType)()}`, `browser ${null!==(ht=Ot.browser.name)&&void 0!==ht?ht:"?"} ${null!==(bt=Ot.browser.version)&&void 0!==bt?bt:"?"}, engine ${null!==(Gt=Ot.engine.name)&&void 0!==Gt?Gt:"?"} ${null!==(et=Ot.engine.version)&&void 0!==et?et:"?"}`, `client hints ${"string"===typeof Tt?Tt:mt(Tt)}`, `gpu ${ft()}`, `client ${Lt.p.client} (${Lt.p.reason})`, `surface site ${At.siteUsed}, subsite ${At.subsiteUsed}${At.isIframed?", iframed":""}, device surface ${null!==it&&void 0!==it?it:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);