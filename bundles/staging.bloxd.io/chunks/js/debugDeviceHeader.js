export const id = 35;
export const ids = [35];
export const modules = {
  35578: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      clientHintsRead: () => Os,
      debugDeviceLines: () => Ms
    });
    var Ts = fs(676),
      ws = fs(101),
      Ds = fs(128),
      Ks = fs(125),
      ls = fs(4729),
      Fs = fs(750);
    const vs = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Us(ss) {
      if ("ios" === ss.os) return function(ss) {
        if (null !== ss.appIosVersion) return `${ss.appIosVersion} (the iOS app's)`;
        const Qs = (0, Fs.b)(ss.userAgent);
        if (null !== Qs) return `${Qs} (the in-app browser's iOS token)`;
        const {
          browser: fs,
          os: Ts
        } = ss.agent;
        if ("Safari" === fs.name && fs.version) return `${fs.version} (Safari's version, which follows iOS)`;
        const ws = Ts.version;
        if ("iOS" !== Ts.name || !ws) return "? (a desktop user agent)";
        const [Ds, Ks = 0] = ws.split(".").map(Number);
        return Ds < 18 || 18 === Ds && Ks < 6 ? `${ws} (user agent)` : `? (the user agent says ${ws}, frozen from iOS 26)`
      }(ss);
      const Qs = ss.hintsPlatformVersion;
      if (Qs) return "windows" === ss.os ? `${Qs} (${function(ss){const Qs=parseInt(ss,10);if(Qs>=13)return"Windows 11";return Qs>=1?"Windows 10":"Windows 8.1 or older"}(Qs)}, client hints)` : `${Qs} (client hints)`;
      const fs = ss.agent.os.version;
      return fs ? vs.has(fs) ? `${fs} (user agent, which may be frozen)` : `${fs} (user agent)` : "?"
    }

    function Hs(ss) {
      var Qs;
      const fs = (null !== (Qs = ss.fullVersionList) && void 0 !== Qs ? Qs : []).filter((ss => {
        let {
          brand: Qs
        } = ss;
        return !/not.a.brand/i.test(Qs)
      })).map((ss => {
        let {
          brand: Qs,
          version: fs
        } = ss;
        return `${Qs} ${fs}`
      }));
      return `${ss.platform} ${ss.platformVersion||"?"}, ${fs.join(", ")||"?"}, ${ss.architecture||"?"} ${ss.bitness||"?"}-bit, model ${ss.model||"?"}, mobile ${ss.mobile}`
    }
    let as = "pending";
    const Bs = navigator.userAgentData;
    void 0 === Bs && (as = "none (the browser has none)");
    const Os = void 0 === Bs ? Promise.resolve() : Bs.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ss => {
      as = ss
    }), (ss => {
      as = `failed (${String(ss)})`
    }));

    function As() {
      const ss = (0, Ks.w)(),
        Qs = null !== ss && void 0 !== ss ? ss : (0, Ks.l)(),
        fs = (0, Ks.k)();
      return [Qs ? `webgl ${Qs.vendor} / ${Qs.renderer} (${ss?"the renderer's context":"a probe"})` : "webgl ?", fs ? `webgpu adapter ${fs.vendor||"?"}/${fs.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Ms() {
      var ss, Qs, fs, Ks, Fs, vs;
      const Bs = (0, ws.getUserAgentDetails)(),
        Os = (0, ws.getOperatingSystem)(),
        Ms = Us({
          os: Os,
          userAgent: navigator.userAgent,
          agent: Bs,
          appIosVersion: ls.i,
          hintsPlatformVersion: "string" === typeof as ? void 0 : as.platformVersion
        }),
        ys = (0, Ts.n)(navigator.platform, navigator.maxTouchPoints, Ds.siteUsed, (0, ws.getWebGpuSupported)());
      return [`os ${Os} ${Ms}; user agent's ${null!==(ss=Bs.os.name)&&void 0!==ss?ss:"?"} ${null!==(Qs=Bs.os.version)&&void 0!==Qs?Qs:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,ws.getPlatformType)()}`, `browser ${null!==(fs=Bs.browser.name)&&void 0!==fs?fs:"?"} ${null!==(Ks=Bs.browser.version)&&void 0!==Ks?Ks:"?"}, engine ${null!==(Fs=Bs.engine.name)&&void 0!==Fs?Fs:"?"} ${null!==(vs=Bs.engine.version)&&void 0!==vs?vs:"?"}`, `client hints ${"string"===typeof as?as:Hs(as)}`, `gpu ${As()}`, `client ${Ts.w.client} (${Ts.w.reason})`, `surface site ${Ds.siteUsed}, subsite ${Ds.subsiteUsed}${Ds.isIframed?", iframed":""}, capped surface ${null!==ys&&void 0!==ys?ys:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);