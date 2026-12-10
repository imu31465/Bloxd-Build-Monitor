export const id = 38;
export const ids = [38];
export const modules = {
  37037: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      clientHintsRead: () => qs,
      debugDeviceLines: () => Qs
    });
    var us = Gs(987),
      ns = Gs(100),
      cs = Gs(763),
      Es = Gs(761),
      Ks = Gs(1090),
      bs = Gs(1074);
    const os = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Zs(ss) {
      if ("ios" === ss.os) return function(ss) {
        if (null !== ss.appIosVersion) return `${ss.appIosVersion} (the iOS app's)`;
        const ws = (0, bs.e)(ss.userAgent);
        if (null !== ws) return `${ws} (the in-app browser's iOS token)`;
        const {
          browser: Gs,
          os: us
        } = ss.agent;
        if ("Safari" === Gs.name && Gs.version) return `${Gs.version} (Safari's version, which follows iOS)`;
        const ns = us.version;
        if ("iOS" !== us.name || !ns) return "? (a desktop user agent)";
        const [cs, Es = 0] = ns.split(".").map(Number);
        return cs < 18 || 18 === cs && Es < 6 ? `${ns} (user agent)` : `? (the user agent says ${ns}, frozen from iOS 26)`
      }(ss);
      const ws = ss.hintsPlatformVersion;
      if (ws) return "windows" === ss.os ? `${ws} (${function(ss){const ws=parseInt(ss,10);if(ws>=13)return"Windows 11";return ws>=1?"Windows 10":"Windows 8.1 or older"}(ws)}, client hints)` : `${ws} (client hints)`;
      const Gs = ss.agent.os.version;
      return Gs ? os.has(Gs) ? `${Gs} (user agent, which may be frozen)` : `${Gs} (user agent)` : "?"
    }

    function Us(ss) {
      var ws;
      const Gs = (null !== (ws = ss.fullVersionList) && void 0 !== ws ? ws : []).filter((ss => {
        let {
          brand: ws
        } = ss;
        return !/not.a.brand/i.test(ws)
      })).map((ss => {
        let {
          brand: ws,
          version: Gs
        } = ss;
        return `${ws} ${Gs}`
      }));
      return `${ss.platform} ${ss.platformVersion||"?"}, ${Gs.join(", ")||"?"}, ${ss.architecture||"?"} ${ss.bitness||"?"}-bit, model ${ss.model||"?"}, mobile ${ss.mobile}`
    }
    let Ps = "pending";
    const xs = navigator.userAgentData;
    void 0 === xs && (Ps = "none (the browser has none)");
    const qs = void 0 === xs ? Promise.resolve() : xs.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ss => {
      Ps = ss
    }), (ss => {
      Ps = `failed (${String(ss)})`
    }));

    function ks() {
      const ss = (0, Es.w)(),
        ws = null !== ss && void 0 !== ss ? ss : (0, Es.k)(),
        Gs = (0, Es.j)();
      return [ws ? `webgl ${ws.vendor} / ${ws.renderer} (${ss?"the renderer's context":"a probe"})` : "webgl ?", Gs ? `webgpu adapter ${Gs.vendor||"?"}/${Gs.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Qs() {
      var ss, ws, Gs, Es, bs, os;
      const xs = (0, ns.getUserAgentDetails)(),
        qs = (0, ns.getOperatingSystem)(),
        Qs = Zs({
          os: qs,
          userAgent: navigator.userAgent,
          agent: xs,
          appIosVersion: Ks.f,
          hintsPlatformVersion: "string" === typeof Ps ? void 0 : Ps.platformVersion
        }),
        Ms = (0, us.q)(navigator.platform, navigator.maxTouchPoints, cs.siteUsed, (0, ns.getWebGpuSupported)());
      return [`os ${qs} ${Qs}; user agent's ${null!==(ss=xs.os.name)&&void 0!==ss?ss:"?"} ${null!==(ws=xs.os.version)&&void 0!==ws?ws:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,ns.getPlatformType)()}`, `browser ${null!==(Gs=xs.browser.name)&&void 0!==Gs?Gs:"?"} ${null!==(Es=xs.browser.version)&&void 0!==Es?Es:"?"}, engine ${null!==(bs=xs.engine.name)&&void 0!==bs?bs:"?"} ${null!==(os=xs.engine.version)&&void 0!==os?os:"?"}`, `client hints ${"string"===typeof Ps?Ps:Us(Ps)}`, `gpu ${ks()}`, `client ${us.o.client} (${us.o.reason})`, `surface site ${cs.siteUsed}, subsite ${cs.subsiteUsed}${cs.isIframed?", iframed":""}, device surface ${null!==Ms&&void 0!==Ms?Ms:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);