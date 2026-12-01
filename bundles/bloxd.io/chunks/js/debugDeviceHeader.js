export const id = 37;
export const ids = [37];
export const modules = {
  35800: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      clientHintsRead: () => Br,
      debugDeviceLines: () => er
    });
    var pr = tr(693),
      sr = tr(107),
      Kr = tr(144),
      Cr = tr(142),
      br = tr(797),
      kr = tr(785);
    const Sr = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Rr(rr) {
      if ("ios" === rr.os) return function(rr) {
        if (null !== rr.appIosVersion) return `${rr.appIosVersion} (the iOS app's)`;
        const Lr = (0, kr.f)(rr.userAgent);
        if (null !== Lr) return `${Lr} (the in-app browser's iOS token)`;
        const {
          browser: tr,
          os: pr
        } = rr.agent;
        if ("Safari" === tr.name && tr.version) return `${tr.version} (Safari's version, which follows iOS)`;
        const sr = pr.version;
        if ("iOS" !== pr.name || !sr) return "? (a desktop user agent)";
        const [Kr, Cr = 0] = sr.split(".").map(Number);
        return Kr < 18 || 18 === Kr && Cr < 6 ? `${sr} (user agent)` : `? (the user agent says ${sr}, frozen from iOS 26)`
      }(rr);
      const Lr = rr.hintsPlatformVersion;
      if (Lr) return "windows" === rr.os ? `${Lr} (${function(rr){const Lr=parseInt(rr,10);if(Lr>=13)return"Windows 11";return Lr>=1?"Windows 10":"Windows 8.1 or older"}(Lr)}, client hints)` : `${Lr} (client hints)`;
      const tr = rr.agent.os.version;
      return tr ? Sr.has(tr) ? `${tr} (user agent, which may be frozen)` : `${tr} (user agent)` : "?"
    }

    function Nr(rr) {
      var Lr;
      const tr = (null !== (Lr = rr.fullVersionList) && void 0 !== Lr ? Lr : []).filter((rr => {
        let {
          brand: Lr
        } = rr;
        return !/not.a.brand/i.test(Lr)
      })).map((rr => {
        let {
          brand: Lr,
          version: tr
        } = rr;
        return `${Lr} ${tr}`
      }));
      return `${rr.platform} ${rr.platformVersion||"?"}, ${tr.join(", ")||"?"}, ${rr.architecture||"?"} ${rr.bitness||"?"}-bit, model ${rr.model||"?"}, mobile ${rr.mobile}`
    }
    let yr = "pending";
    const qr = navigator.userAgentData;
    void 0 === qr && (yr = "none (the browser has none)");
    const Br = void 0 === qr ? Promise.resolve() : qr.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((rr => {
      yr = rr
    }), (rr => {
      yr = `failed (${String(rr)})`
    }));

    function ar() {
      const rr = (0, Cr.z)(),
        Lr = null !== rr && void 0 !== rr ? rr : (0, Cr.p)(),
        tr = (0, Cr.n)();
      return [Lr ? `webgl ${Lr.vendor} / ${Lr.renderer} (${rr?"the renderer's context":"a probe"})` : "webgl ?", tr ? `webgpu adapter ${tr.vendor||"?"}/${tr.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function er() {
      var rr, Lr, tr, Cr, kr, Sr;
      const qr = (0, sr.getUserAgentDetails)(),
        Br = (0, sr.getOperatingSystem)(),
        er = Rr({
          os: Br,
          userAgent: navigator.userAgent,
          agent: qr,
          appIosVersion: br.f,
          hintsPlatformVersion: "string" === typeof yr ? void 0 : yr.platformVersion
        }),
        Zr = (0, pr.m)(navigator.platform, navigator.maxTouchPoints, Kr.siteUsed, (0, sr.getWebGpuSupported)());
      return [`os ${Br} ${er}; user agent's ${null!==(rr=qr.os.name)&&void 0!==rr?rr:"?"} ${null!==(Lr=qr.os.version)&&void 0!==Lr?Lr:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,sr.getPlatformType)()}`, `browser ${null!==(tr=qr.browser.name)&&void 0!==tr?tr:"?"} ${null!==(Cr=qr.browser.version)&&void 0!==Cr?Cr:"?"}, engine ${null!==(kr=qr.engine.name)&&void 0!==kr?kr:"?"} ${null!==(Sr=qr.engine.version)&&void 0!==Sr?Sr:"?"}`, `client hints ${"string"===typeof yr?yr:Nr(yr)}`, `gpu ${ar()}`, `client ${pr.v.client} (${pr.v.reason})`, `surface site ${Kr.siteUsed}, subsite ${Kr.subsiteUsed}${Kr.isIframed?", iframed":""}, capped surface ${null!==Zr&&void 0!==Zr?Zr:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);