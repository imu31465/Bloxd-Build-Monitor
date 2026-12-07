export const id = 38;
export const ids = [38];
export const modules = {
  36545: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      clientHintsRead: () => Gb,
      debugDeviceLines: () => kb
    });
    var Yb = Qb(1050),
      Vb = Qb(111),
      Hb = Qb(810),
      Sb = Qb(802),
      rb = Qb(1161),
      fb = Qb(1150);
    const mb = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Ab(bb) {
      if ("ios" === bb.os) return function(bb) {
        if (null !== bb.appIosVersion) return `${bb.appIosVersion} (the iOS app's)`;
        const Lb = (0, fb.g)(bb.userAgent);
        if (null !== Lb) return `${Lb} (the in-app browser's iOS token)`;
        const {
          browser: Qb,
          os: Yb
        } = bb.agent;
        if ("Safari" === Qb.name && Qb.version) return `${Qb.version} (Safari's version, which follows iOS)`;
        const Vb = Yb.version;
        if ("iOS" !== Yb.name || !Vb) return "? (a desktop user agent)";
        const [Hb, Sb = 0] = Vb.split(".").map(Number);
        return Hb < 18 || 18 === Hb && Sb < 6 ? `${Vb} (user agent)` : `? (the user agent says ${Vb}, frozen from iOS 26)`
      }(bb);
      const Lb = bb.hintsPlatformVersion;
      if (Lb) return "windows" === bb.os ? `${Lb} (${function(bb){const Lb=parseInt(bb,10);if(Lb>=13)return"Windows 11";return Lb>=1?"Windows 10":"Windows 8.1 or older"}(Lb)}, client hints)` : `${Lb} (client hints)`;
      const Qb = bb.agent.os.version;
      return Qb ? mb.has(Qb) ? `${Qb} (user agent, which may be frozen)` : `${Qb} (user agent)` : "?"
    }

    function Fb(bb) {
      var Lb;
      const Qb = (null !== (Lb = bb.fullVersionList) && void 0 !== Lb ? Lb : []).filter((bb => {
        let {
          brand: Lb
        } = bb;
        return !/not.a.brand/i.test(Lb)
      })).map((bb => {
        let {
          brand: Lb,
          version: Qb
        } = bb;
        return `${Lb} ${Qb}`
      }));
      return `${bb.platform} ${bb.platformVersion||"?"}, ${Qb.join(", ")||"?"}, ${bb.architecture||"?"} ${bb.bitness||"?"}-bit, model ${bb.model||"?"}, mobile ${bb.mobile}`
    }
    let wb = "pending";
    const Xb = navigator.userAgentData;
    void 0 === Xb && (wb = "none (the browser has none)");
    const Gb = void 0 === Xb ? Promise.resolve() : Xb.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((bb => {
      wb = bb
    }), (bb => {
      wb = `failed (${String(bb)})`
    }));

    function Tb() {
      const bb = (0, Sb.A)(),
        Lb = null !== bb && void 0 !== bb ? bb : (0, Sb.n)(),
        Qb = (0, Sb.j)();
      return [Lb ? `webgl ${Lb.vendor} / ${Lb.renderer} (${bb?"the renderer's context":"a probe"})` : "webgl ?", Qb ? `webgpu adapter ${Qb.vendor||"?"}/${Qb.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function kb() {
      var bb, Lb, Qb, Sb, fb, mb;
      const Xb = (0, Vb.getUserAgentDetails)(),
        Gb = (0, Vb.getOperatingSystem)(),
        kb = Ab({
          os: Gb,
          userAgent: navigator.userAgent,
          agent: Xb,
          appIosVersion: rb.f,
          hintsPlatformVersion: "string" === typeof wb ? void 0 : wb.platformVersion
        }),
        ib = (0, Yb.n)(navigator.platform, navigator.maxTouchPoints, Hb.siteUsed, (0, Vb.getWebGpuSupported)());
      return [`os ${Gb} ${kb}; user agent's ${null!==(bb=Xb.os.name)&&void 0!==bb?bb:"?"} ${null!==(Lb=Xb.os.version)&&void 0!==Lb?Lb:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Vb.getPlatformType)()}`, `browser ${null!==(Qb=Xb.browser.name)&&void 0!==Qb?Qb:"?"} ${null!==(Sb=Xb.browser.version)&&void 0!==Sb?Sb:"?"}, engine ${null!==(fb=Xb.engine.name)&&void 0!==fb?fb:"?"} ${null!==(mb=Xb.engine.version)&&void 0!==mb?mb:"?"}`, `client hints ${"string"===typeof wb?wb:Fb(wb)}`, `gpu ${Tb()}`, `client ${Yb.x.client} (${Yb.x.reason})`, `surface site ${Hb.siteUsed}, subsite ${Hb.subsiteUsed}${Hb.isIframed?", iframed":""}, capped surface ${null!==ib&&void 0!==ib?ib:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);