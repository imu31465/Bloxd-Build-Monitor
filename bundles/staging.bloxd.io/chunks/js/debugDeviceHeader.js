export const id = 38;
export const ids = [38];
export const modules = {
  36413: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      clientHintsRead: () => Ls,
      debugDeviceLines: () => Fs
    });
    var fs = xs(1015),
      Bs = xs(117),
      Gs = xs(803),
      Ys = xs(801),
      Xs = xs(1110),
      rs = xs(1103);
    const Es = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function qs(ss) {
      if ("ios" === ss.os) return function(ss) {
        if (null !== ss.appIosVersion) return `${ss.appIosVersion} (the iOS app's)`;
        const ds = (0, rs.h)(ss.userAgent);
        if (null !== ds) return `${ds} (the in-app browser's iOS token)`;
        const {
          browser: xs,
          os: fs
        } = ss.agent;
        if ("Safari" === xs.name && xs.version) return `${xs.version} (Safari's version, which follows iOS)`;
        const Bs = fs.version;
        if ("iOS" !== fs.name || !Bs) return "? (a desktop user agent)";
        const [Gs, Ys = 0] = Bs.split(".").map(Number);
        return Gs < 18 || 18 === Gs && Ys < 6 ? `${Bs} (user agent)` : `? (the user agent says ${Bs}, frozen from iOS 26)`
      }(ss);
      const ds = ss.hintsPlatformVersion;
      if (ds) return "windows" === ss.os ? `${ds} (${function(ss){const ds=parseInt(ss,10);if(ds>=13)return"Windows 11";return ds>=1?"Windows 10":"Windows 8.1 or older"}(ds)}, client hints)` : `${ds} (client hints)`;
      const xs = ss.agent.os.version;
      return xs ? Es.has(xs) ? `${xs} (user agent, which may be frozen)` : `${xs} (user agent)` : "?"
    }

    function Ns(ss) {
      var ds;
      const xs = (null !== (ds = ss.fullVersionList) && void 0 !== ds ? ds : []).filter((ss => {
        let {
          brand: ds
        } = ss;
        return !/not.a.brand/i.test(ds)
      })).map((ss => {
        let {
          brand: ds,
          version: xs
        } = ss;
        return `${ds} ${xs}`
      }));
      return `${ss.platform} ${ss.platformVersion||"?"}, ${xs.join(", ")||"?"}, ${ss.architecture||"?"} ${ss.bitness||"?"}-bit, model ${ss.model||"?"}, mobile ${ss.mobile}`
    }
    let Ks = "pending";
    const ws = navigator.userAgentData;
    void 0 === ws && (Ks = "none (the browser has none)");
    const Ls = void 0 === ws ? Promise.resolve() : ws.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ss => {
      Ks = ss
    }), (ss => {
      Ks = `failed (${String(ss)})`
    }));

    function Vs() {
      const ss = (0, Ys.x)(),
        ds = null !== ss && void 0 !== ss ? ss : (0, Ys.o)(),
        xs = (0, Ys.m)();
      return [ds ? `webgl ${ds.vendor} / ${ds.renderer} (${ss?"the renderer's context":"a probe"})` : "webgl ?", xs ? `webgpu adapter ${xs.vendor||"?"}/${xs.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Fs() {
      var ss, ds, xs, Ys, rs, Es;
      const ws = (0, Bs.getUserAgentDetails)(),
        Ls = (0, Bs.getOperatingSystem)(),
        Fs = qs({
          os: Ls,
          userAgent: navigator.userAgent,
          agent: ws,
          appIosVersion: Xs.c,
          hintsPlatformVersion: "string" === typeof Ks ? void 0 : Ks.platformVersion
        }),
        is = (0, fs.i)(navigator.platform, navigator.maxTouchPoints, Gs.siteUsed, (0, Bs.getWebGpuSupported)());
      return [`os ${Ls} ${Fs}; user agent's ${null!==(ss=ws.os.name)&&void 0!==ss?ss:"?"} ${null!==(ds=ws.os.version)&&void 0!==ds?ds:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Bs.getPlatformType)()}`, `browser ${null!==(xs=ws.browser.name)&&void 0!==xs?xs:"?"} ${null!==(Ys=ws.browser.version)&&void 0!==Ys?Ys:"?"}, engine ${null!==(rs=ws.engine.name)&&void 0!==rs?rs:"?"} ${null!==(Es=ws.engine.version)&&void 0!==Es?Es:"?"}`, `client hints ${"string"===typeof Ks?Ks:Ns(Ks)}`, `gpu ${Vs()}`, `client ${fs.r.client} (${fs.r.reason})`, `surface site ${Gs.siteUsed}, subsite ${Gs.subsiteUsed}${Gs.isIframed?", iframed":""}, capped surface ${null!==is&&void 0!==is?is:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);