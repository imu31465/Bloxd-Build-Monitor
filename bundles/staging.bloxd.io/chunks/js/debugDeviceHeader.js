export const id = 38;
export const ids = [38];
export const modules = {
  36197: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      clientHintsRead: () => Bs,
      debugDeviceLines: () => is
    });
    var Ps = qs(1048),
      as = qs(90),
      Ys = qs(830),
      bs = qs(821),
      gs = qs(1137),
      vs = qs(1125);
    const Fs = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function zs(ss) {
      if ("ios" === ss.os) return function(ss) {
        if (null !== ss.appIosVersion) return `${ss.appIosVersion} (the iOS app's)`;
        const Ms = (0, vs.d)(ss.userAgent);
        if (null !== Ms) return `${Ms} (the in-app browser's iOS token)`;
        const {
          browser: qs,
          os: Ps
        } = ss.agent;
        if ("Safari" === qs.name && qs.version) return `${qs.version} (Safari's version, which follows iOS)`;
        const as = Ps.version;
        if ("iOS" !== Ps.name || !as) return "? (a desktop user agent)";
        const [Ys, bs = 0] = as.split(".").map(Number);
        return Ys < 18 || 18 === Ys && bs < 6 ? `${as} (user agent)` : `? (the user agent says ${as}, frozen from iOS 26)`
      }(ss);
      const Ms = ss.hintsPlatformVersion;
      if (Ms) return "windows" === ss.os ? `${Ms} (${function(ss){const Ms=parseInt(ss,10);if(Ms>=13)return"Windows 11";return Ms>=1?"Windows 10":"Windows 8.1 or older"}(Ms)}, client hints)` : `${Ms} (client hints)`;
      const qs = ss.agent.os.version;
      return qs ? Fs.has(qs) ? `${qs} (user agent, which may be frozen)` : `${qs} (user agent)` : "?"
    }

    function Xs(ss) {
      var Ms;
      const qs = (null !== (Ms = ss.fullVersionList) && void 0 !== Ms ? Ms : []).filter((ss => {
        let {
          brand: Ms
        } = ss;
        return !/not.a.brand/i.test(Ms)
      })).map((ss => {
        let {
          brand: Ms,
          version: qs
        } = ss;
        return `${Ms} ${qs}`
      }));
      return `${ss.platform} ${ss.platformVersion||"?"}, ${qs.join(", ")||"?"}, ${ss.architecture||"?"} ${ss.bitness||"?"}-bit, model ${ss.model||"?"}, mobile ${ss.mobile}`
    }
    let ds = "pending";
    const os = navigator.userAgentData;
    void 0 === os && (ds = "none (the browser has none)");
    const Bs = void 0 === os ? Promise.resolve() : os.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ss => {
      ds = ss
    }), (ss => {
      ds = `failed (${String(ss)})`
    }));

    function Os() {
      const ss = (0, bs.v)(),
        Ms = null !== ss && void 0 !== ss ? ss : (0, bs.l)(),
        qs = (0, bs.j)();
      return [Ms ? `webgl ${Ms.vendor} / ${Ms.renderer} (${ss?"the renderer's context":"a probe"})` : "webgl ?", qs ? `webgpu adapter ${qs.vendor||"?"}/${qs.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function is() {
      var ss, Ms, qs, bs, vs, Fs;
      const os = (0, as.getUserAgentDetails)(),
        Bs = (0, as.getOperatingSystem)(),
        is = zs({
          os: Bs,
          userAgent: navigator.userAgent,
          agent: os,
          appIosVersion: gs.h,
          hintsPlatformVersion: "string" === typeof ds ? void 0 : ds.platformVersion
        }),
        Ds = (0, Ps.p)(navigator.platform, navigator.maxTouchPoints, Ys.siteUsed, (0, as.getWebGpuSupported)());
      return [`os ${Bs} ${is}; user agent's ${null!==(ss=os.os.name)&&void 0!==ss?ss:"?"} ${null!==(Ms=os.os.version)&&void 0!==Ms?Ms:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,as.getPlatformType)()}`, `browser ${null!==(qs=os.browser.name)&&void 0!==qs?qs:"?"} ${null!==(bs=os.browser.version)&&void 0!==bs?bs:"?"}, engine ${null!==(vs=os.engine.name)&&void 0!==vs?vs:"?"} ${null!==(Fs=os.engine.version)&&void 0!==Fs?Fs:"?"}`, `client hints ${"string"===typeof ds?ds:Xs(ds)}`, `gpu ${Os()}`, `client ${Ps.z.client} (${Ps.z.reason})`, `surface site ${Ys.siteUsed}, subsite ${Ys.subsiteUsed}${Ys.isIframed?", iframed":""}, capped surface ${null!==Ds&&void 0!==Ds?Ds:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);