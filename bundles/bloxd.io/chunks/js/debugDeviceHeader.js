export const id = 39;
export const ids = [39];
export const modules = {
  37085: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      clientHintsRead: () => Xf,
      debugDeviceLines: () => Cf
    });
    var bf = If(2256),
      ef = If(99),
      Lf = If(799),
      nf = If(791),
      Ef = If(1042),
      af = If(1032);
    const df = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function sf(ff) {
      if ("ios" === ff.os) return function(ff) {
        if (null !== ff.appIosVersion) return `${ff.appIosVersion} (the iOS app's)`;
        const tf = (0, af.h)(ff.userAgent);
        if (null !== tf) return `${tf} (the in-app browser's iOS token)`;
        const {
          browser: If,
          os: bf
        } = ff.agent;
        if ("Safari" === If.name && If.version) return `${If.version} (Safari's version, which follows iOS)`;
        const ef = bf.version;
        if ("iOS" !== bf.name || !ef) return "? (a desktop user agent)";
        const [Lf, nf = 0] = ef.split(".").map(Number);
        return Lf < 18 || 18 === Lf && nf < 6 ? `${ef} (user agent)` : `? (the user agent says ${ef}, frozen from iOS 26)`
      }(ff);
      const tf = ff.hintsPlatformVersion;
      if (tf) return "windows" === ff.os ? `${tf} (${function(ff){const tf=parseInt(ff,10);if(tf>=13)return"Windows 11";return tf>=1?"Windows 10":"Windows 8.1 or older"}(tf)}, client hints)` : `${tf} (client hints)`;
      const If = ff.agent.os.version;
      return If ? df.has(If) ? `${If} (user agent, which may be frozen)` : `${If} (user agent)` : "?"
    }

    function Df(ff) {
      var tf;
      const If = (null !== (tf = ff.fullVersionList) && void 0 !== tf ? tf : []).filter((ff => {
        let {
          brand: tf
        } = ff;
        return !/not.a.brand/i.test(tf)
      })).map((ff => {
        let {
          brand: tf,
          version: If
        } = ff;
        return `${tf} ${If}`
      }));
      return `${ff.platform} ${ff.platformVersion||"?"}, ${If.join(", ")||"?"}, ${ff.architecture||"?"} ${ff.bitness||"?"}-bit, model ${ff.model||"?"}, mobile ${ff.mobile}`
    }
    let zf = "pending";
    const uf = navigator.userAgentData;
    void 0 === uf && (zf = "none (the browser has none)");
    const Xf = void 0 === uf ? Promise.resolve() : uf.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((ff => {
      zf = ff
    }), (ff => {
      zf = `failed (${String(ff)})`
    }));

    function of() {
      const ff = (0, nf.y)(),
        tf = null !== ff && void 0 !== ff ? ff : (0, nf.o)(),
        If = (0, nf.k)();
      return [tf ? `webgl ${tf.vendor} / ${tf.renderer} (${ff?"the renderer's context":"a probe"})` : "webgl ?", If ? `webgpu adapter ${If.vendor||"?"}/${If.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Cf() {
      var ff, tf, If, nf, af, df;
      const uf = (0, ef.getUserAgentDetails)(),
        Xf = (0, ef.getOperatingSystem)(),
        Cf = sf({
          os: Xf,
          userAgent: navigator.userAgent,
          agent: uf,
          appIosVersion: Ef.h,
          hintsPlatformVersion: "string" === typeof zf ? void 0 : zf.platformVersion
        }),
        wf = (0, bf.p)(navigator.platform, navigator.maxTouchPoints, Lf.siteUsed, (0, ef.getWebGpuSupported)());
      return [`os ${Xf} ${Cf}; user agent's ${null!==(ff=uf.os.name)&&void 0!==ff?ff:"?"} ${null!==(tf=uf.os.version)&&void 0!==tf?tf:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,ef.getPlatformType)()}`, `browser ${null!==(If=uf.browser.name)&&void 0!==If?If:"?"} ${null!==(nf=uf.browser.version)&&void 0!==nf?nf:"?"}, engine ${null!==(af=uf.engine.name)&&void 0!==af?af:"?"} ${null!==(df=uf.engine.version)&&void 0!==df?df:"?"}`, `client hints ${"string"===typeof zf?zf:Df(zf)}`, `gpu ${of()}`, `client ${bf.n.client} (${bf.n.reason})`, `surface site ${Lf.siteUsed}, subsite ${Lf.subsiteUsed}${Lf.isIframed?", iframed":""}, device surface ${null!==wf&&void 0!==wf?wf:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);