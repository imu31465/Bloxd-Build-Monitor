export const id = 35;
export const ids = [35];
export const modules = {
  35313: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      clientHintsRead: () => Tt,
      debugDeviceLines: () => ot
    });
    var dt = bt(670),
      qt = bt(75),
      Kt = bt(111),
      Wt = bt(108),
      Dt = bt(4485),
      Qt = bt(721);
    const Ct = new Set(["NT 10.0", "10", "10.15.7", "10.15"]);

    function Jt(tt) {
      if ("ios" === tt.os) return function(tt) {
        if (null !== tt.appIosVersion) return `${tt.appIosVersion} (the iOS app's)`;
        const jt = (0, Qt.d)(tt.userAgent);
        if (null !== jt) return `${jt} (the in-app browser's iOS token)`;
        const {
          browser: bt,
          os: dt
        } = tt.agent;
        if ("Safari" === bt.name && bt.version) return `${bt.version} (Safari's version, which follows iOS)`;
        const qt = dt.version;
        if ("iOS" !== dt.name || !qt) return "? (a desktop user agent)";
        const [Kt, Wt = 0] = qt.split(".").map(Number);
        return Kt < 18 || 18 === Kt && Wt < 6 ? `${qt} (user agent)` : `? (the user agent says ${qt}, frozen from iOS 26)`
      }(tt);
      const jt = tt.hintsPlatformVersion;
      if (jt) return "windows" === tt.os ? `${jt} (${function(tt){const jt=parseInt(tt,10);if(jt>=13)return"Windows 11";return jt>=1?"Windows 10":"Windows 8.1 or older"}(jt)}, client hints)` : `${jt} (client hints)`;
      const bt = tt.agent.os.version;
      return bt ? Ct.has(bt) ? `${bt} (user agent, which may be frozen)` : `${bt} (user agent)` : "?"
    }

    function Vt(tt) {
      var jt;
      const bt = (null !== (jt = tt.fullVersionList) && void 0 !== jt ? jt : []).filter((tt => {
        let {
          brand: jt
        } = tt;
        return !/not.a.brand/i.test(jt)
      })).map((tt => {
        let {
          brand: jt,
          version: bt
        } = tt;
        return `${jt} ${bt}`
      }));
      return `${tt.platform} ${tt.platformVersion||"?"}, ${bt.join(", ")||"?"}, ${tt.architecture||"?"} ${tt.bitness||"?"}-bit, model ${tt.model||"?"}, mobile ${tt.mobile}`
    }
    let pt = "pending";
    const It = navigator.userAgentData;
    void 0 === It && (pt = "none (the browser has none)");
    const Tt = void 0 === It ? Promise.resolve() : It.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"]).then((tt => {
      pt = tt
    }), (tt => {
      pt = `failed (${String(tt)})`
    }));

    function nt() {
      const tt = (0, Wt.u)(),
        jt = null !== tt && void 0 !== tt ? tt : (0, Wt.l)(),
        bt = (0, Wt.j)();
      return [jt ? `webgl ${jt.vendor} / ${jt.renderer} (${tt?"the renderer's context":"a probe"})` : "webgl ?", bt ? `webgpu adapter ${bt.vendor||"?"}/${bt.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function ot() {
      var tt, jt, bt, Wt, Qt, Ct;
      const It = (0, qt.getUserAgentDetails)(),
        Tt = (0, qt.getOperatingSystem)(),
        ot = Jt({
          os: Tt,
          userAgent: navigator.userAgent,
          agent: It,
          appIosVersion: Dt.g,
          hintsPlatformVersion: "string" === typeof pt ? void 0 : pt.platformVersion
        }),
        rt = (0, dt.l)(navigator.platform, navigator.maxTouchPoints, Kt.siteUsed, (0, qt.getWebGpuSupported)());
      return [`os ${Tt} ${ot}; user agent's ${null!==(tt=It.os.name)&&void 0!==tt?tt:"?"} ${null!==(jt=It.os.version)&&void 0!==jt?jt:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,qt.getPlatformType)()}`, `browser ${null!==(bt=It.browser.name)&&void 0!==bt?bt:"?"} ${null!==(Wt=It.browser.version)&&void 0!==Wt?Wt:"?"}, engine ${null!==(Qt=It.engine.name)&&void 0!==Qt?Qt:"?"} ${null!==(Ct=It.engine.version)&&void 0!==Ct?Ct:"?"}`, `client hints ${"string"===typeof pt?pt:Vt(pt)}`, `gpu ${nt()}`, `client ${dt.u.client} (${dt.u.reason})`, `surface site ${Kt.siteUsed}, subsite ${Kt.subsiteUsed}${Kt.isIframed?", iframed":""}, capped surface ${null!==rt&&void 0!==rt?rt:"none"}`]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);