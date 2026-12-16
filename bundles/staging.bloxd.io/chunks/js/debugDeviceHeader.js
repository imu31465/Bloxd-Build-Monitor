export const id = 39;
export const ids = [39];
export const modules = {
  9742: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      clientHintsRead: () => tw,
      debugDeviceLines: () => Qw
    });
    var Fw = Uw(2464),
      Dw = Uw(127),
      uw = Uw(868),
      jw = Uw(840),
      pw = Uw(9749),
      ow = Uw(1098),
      Lw = Uw(9753);
    let Kw = "pending";
    const tw = (0, pw.d)().then((ww => {
      Kw = ww
    }));

    function ew() {
      const ww = (0, jw.D)(),
        Pw = null !== ww && void 0 !== ww ? ww : (0, jw.o)(),
        Uw = (0, jw.l)();
      return [Pw ? `webgl ${Pw.vendor} / ${Pw.renderer} (${ww?"the renderer's context":"a probe"})` : "webgl ?", Uw ? `webgpu adapter ${Uw.vendor||"?"}/${Uw.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Qw() {
      var ww, Pw, Uw, jw, pw, tw;
      const Qw = (0, Dw.getUserAgentDetails)(),
        hw = (0, Dw.getOperatingSystem)(),
        Ew = (0, Lw.e)({
          os: hw,
          userAgent: navigator.userAgent,
          agent: Qw,
          appIosVersion: ow.k,
          hintsPlatformVersion: "string" === typeof Kw ? void 0 : Kw.platformVersion
        }),
        Zw = (0, Fw.p)(navigator.platform, navigator.maxTouchPoints, uw.siteUsed, (0, Dw.getWebGpuSupported)());
      return [`os ${hw} ${Ew}; user agent's ${null!==(ww=Qw.os.name)&&void 0!==ww?ww:"?"} ${null!==(Pw=Qw.os.version)&&void 0!==Pw?Pw:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Dw.getPlatformType)()}`, `browser ${null!==(Uw=Qw.browser.name)&&void 0!==Uw?Uw:"?"} ${null!==(jw=Qw.browser.version)&&void 0!==jw?jw:"?"}, engine ${null!==(pw=Qw.engine.name)&&void 0!==pw?pw:"?"} ${null!==(tw=Qw.engine.version)&&void 0!==tw?tw:"?"}`, `client hints ${"string"===typeof Kw?Kw:(0,Lw.c)(Kw)}`, `gpu ${ew()}`, `client ${Fw.m.client} (${Fw.m.reason})`, `surface site ${uw.siteUsed}, subsite ${uw.subsiteUsed}${uw.isIframed?", iframed":""}, device surface ${null!==Zw&&void 0!==Zw?Zw:"none"}`]
    }
  },
  9753: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      c: () => tw,
      e: () => pw,
      g: () => jw,
      i: () => ow
    });
    var Fw = Uw(1091);
    const Dw = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      uw = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function jw(ww) {
      if ("ios" === ww.os) return function(ww) {
        if (null !== ww.appIosVersion) return {
          version: ww.appIosVersion,
          source: "ios_app"
        };
        const Pw = (0, Fw.e)(ww.userAgent);
        if (null !== Pw) return {
          version: Pw,
          source: "in_app_browser"
        };
        const {
          browser: Uw,
          os: Dw
        } = ww.agent;
        if ("Safari" === Uw.name && Uw.version) return {
          version: Uw.version,
          source: "safari"
        };
        const uw = Dw.version;
        if ("iOS" !== Dw.name || !uw) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [jw, pw = 0] = uw.split(".").map(Number);
        return jw < 18 || 18 === jw && pw < 6 ? {
          version: uw,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${uw}, frozen from iOS 26`
        }
      }(ww);
      const Pw = ww.hintsPlatformVersion;
      if (Pw) return {
        version: Pw,
        source: "client_hints"
      };
      const Uw = ww.agent.os.version;
      return Uw ? {
        version: Uw,
        source: Dw.has(Uw) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function pw(ww) {
      const Pw = jw(ww);
      if ("none" === Pw.source) return Pw.why ? `? (${Pw.why})` : "?";
      const Uw = "client_hints" === Pw.source && "windows" === ww.os ? `${ow(Pw.version)}, ` : "";
      return `${Pw.version} (${Uw}${uw[Pw.source]})`
    }

    function ow(ww) {
      const Pw = parseInt(ww, 10);
      return Pw >= 13 ? "Windows 11" : Pw >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Lw(ww) {
      var Pw;
      return (null !== (Pw = ww.fullVersionList) && void 0 !== Pw ? Pw : []).filter((ww => {
        let {
          brand: Pw
        } = ww;
        return !/not.a.brand/i.test(Pw)
      }))
    }

    function Kw(ww) {
      var Pw;
      const Uw = Lw(ww),
        Fw = null !== (Pw = Uw.find((ww => {
          let {
            brand: Pw
          } = ww;
          return "Chromium" !== Pw
        }))) && void 0 !== Pw ? Pw : Uw[0];
      return null !== Fw && void 0 !== Fw ? Fw : null
    }

    function tw(ww) {
      const Pw = Lw(ww).map((ww => {
        let {
          brand: Pw,
          version: Uw
        } = ww;
        return `${Pw} ${Uw}`
      }));
      return `${ww.platform} ${ww.platformVersion||"?"}, ${Pw.join(", ")||"?"}, ${ww.architecture||"?"} ${ww.bitness||"?"}-bit, model ${ww.model||"?"}, mobile ${ww.mobile}`
    }
  },
  9749: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    let Fw = null;

    function Dw() {
      return Fw ??= (async () => {
        try {
          const ww = navigator.userAgentData;
          return void 0 === ww ? "none (the browser has none)" : await ww.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ww) {
          return `failed (${String(ww)})`
        }
      })(), Fw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);