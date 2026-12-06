export const id = 38;
export const ids = [38];
export const modules = {
  36272: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      clientHintsRead: () => fs,
      debugDeviceLines: () => Ts
    });
    var ks = ts(994),
      os = ts(91),
      Es = ts(763),
      Ps = ts(758),
      Os = ts(1108),
      zs = ts(1093);
    const hs = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function ps(ss) {
      if ("ios" === ss.os) return function(ss) {
        if (null !== ss.appIosVersion) return `${ss.appIosVersion} (the iOS app's)`;
        const Cs = (0, zs.e)(ss.userAgent);
        if (null !== Cs) return `${Cs} (the in-app browser's iOS token)`;
        const {
          browser: ts,
          os: ks
        } = ss.agent;
        if ("Safari" === ts.name && ts.version) return `${ts.version} (Safari's version, which follows iOS)`;
        const os = ks.version;
        if ("iOS" !== ks.name || !os) return "? (a desktop user agent)";
        const [Es, Ps = 0] = os.split(".").map(Number);
        return Es < 18 || 18 === Es && Ps < 6 ? `${os} (user agent)` : `? (the user agent says ${os}, frozen from iOS 26)`
      }(ss);
      const Cs = ss.hintsPlatformVersion;
      if (Cs) return "windows" === ss.os ? `${Cs} (${function(ss){const Cs=parseInt(ss,10);if(Cs>=13)return"Windows 11";return Cs>=1?"Windows 10":"Windows 8.1 or older"}(Cs)}, client hints)` : `${Cs} (client hints)`;
      const ts = ss.agent.os.version;
      return ts ? hs.has(ts) ? `${ts} (user agent, which may be frozen)` : `${ts} (user agent)` : "?"
    }

    function xs(ss) {
      var Cs;
      const ts = (null !== (Cs = ss.fullVersionList) && void 0 !== Cs ? Cs : []).filter((ss => {
        let {
          brand: Cs
        } = ss;
        return !/not.a.brand/i.test(Cs)
      })).map((ss => {
        let {
          brand: Cs,
          version: ts
        } = ss;
        return `${Cs} ${ts}`
      }));
      return `${ss.platform} ${ss.platformVersion||"?"}, ${ts.join(", ")||"?"}, ${ss.architecture||"?"} ${ss.bitness||"?"}-bit, model ${ss.model||"?"}, mobile ${ss.mobile}`
    }
    let Ds = "pending";
    const qs = navigator.userAgentData;
    void 0 === qs && (Ds = "none (the browser has none)");
    const fs = void 0 === qs ? Promise.resolve() : qs.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ss => {
      Ds = ss
    }), (ss => {
      Ds = `failed (${String(ss)})`
    }));

    function Hs() {
      const ss = (0, Ps.z)(),
        Cs = null !== ss && void 0 !== ss ? ss : (0, Ps.n)(),
        ts = (0, Ps.k)();
      return [Cs ? `webgl ${Cs.vendor} / ${Cs.renderer} (${ss?"the renderer's context":"a probe"})` : "webgl ?", ts ? `webgpu adapter ${ts.vendor||"?"}/${ts.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Ts() {
      var ss, Cs, ts, Ps, zs, hs;
      const qs = (0, os.getUserAgentDetails)(),
        fs = (0, os.getOperatingSystem)(),
        Ts = ps({
          os: fs,
          userAgent: navigator.userAgent,
          agent: qs,
          appIosVersion: Os.d,
          hintsPlatformVersion: "string" === typeof Ds ? void 0 : Ds.platformVersion
        }),
        Ms = (0, ks.j)(navigator.platform, navigator.maxTouchPoints, Es.siteUsed, (0, os.getWebGpuSupported)());
      return [`os ${fs} ${Ts}; user agent's ${null!==(ss=qs.os.name)&&void 0!==ss?ss:"?"} ${null!==(Cs=qs.os.version)&&void 0!==Cs?Cs:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,os.getPlatformType)()}`, `browser ${null!==(ts=qs.browser.name)&&void 0!==ts?ts:"?"} ${null!==(Ps=qs.browser.version)&&void 0!==Ps?Ps:"?"}, engine ${null!==(zs=qs.engine.name)&&void 0!==zs?zs:"?"} ${null!==(hs=qs.engine.version)&&void 0!==hs?hs:"?"}`, `client hints ${"string"===typeof Ds?Ds:xs(Ds)}`, `gpu ${Hs()}`, `client ${ks.t.client} (${ks.t.reason})`, `surface site ${Es.siteUsed}, subsite ${Es.subsiteUsed}${Es.isIframed?", iframed":""}, capped surface ${null!==Ms&&void 0!==Ms?Ms:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);