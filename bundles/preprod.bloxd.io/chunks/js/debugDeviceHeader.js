export const id = 39;
export const ids = [39];
export const modules = {
  9600: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      clientHintsRead: () => jD,
      debugDeviceLines: () => eD
    });
    var kD = FD(2578),
      sD = FD(105),
      UD = FD(791),
      xD = FD(786),
      dD = FD(9608),
      uD = FD(1048),
      pD = FD(9612);
    let zD = "pending";
    const jD = (0, dD.e)().then((DD => {
      zD = DD
    }));

    function tD() {
      const DD = (0, xD.B)(),
        JD = null !== DD && void 0 !== DD ? DD : (0, xD.q)(),
        FD = (0, xD.m)();
      return [JD ? `webgl ${JD.vendor} / ${JD.renderer} (${DD?"the renderer's context":"a probe"})` : "webgl ?", FD ? `webgpu adapter ${FD.vendor||"?"}/${FD.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function eD() {
      var DD, JD, FD, xD, dD, jD;
      const eD = (0, sD.getUserAgentDetails)(),
        yD = (0, sD.getOperatingSystem)(),
        hD = (0, pD.j)({
          os: yD,
          userAgent: navigator.userAgent,
          agent: eD,
          appIosVersion: uD.i,
          hintsPlatformVersion: "string" === typeof zD ? void 0 : zD.platformVersion
        }),
        rD = (0, kD.v)(navigator.platform, navigator.maxTouchPoints, UD.siteUsed, (0, sD.getWebGpuSupported)());
      return [`os ${yD} ${hD}; user agent's ${null!==(DD=eD.os.name)&&void 0!==DD?DD:"?"} ${null!==(JD=eD.os.version)&&void 0!==JD?JD:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,sD.getPlatformType)()}`, `browser ${null!==(FD=eD.browser.name)&&void 0!==FD?FD:"?"} ${null!==(xD=eD.browser.version)&&void 0!==xD?xD:"?"}, engine ${null!==(dD=eD.engine.name)&&void 0!==dD?dD:"?"} ${null!==(jD=eD.engine.version)&&void 0!==jD?jD:"?"}`, `client hints ${"string"===typeof zD?zD:(0,pD.h)(zD)}`, `gpu ${tD()}`, `client ${kD.r.client} (${kD.r.reason})`, `surface site ${UD.siteUsed}, subsite ${UD.subsiteUsed}${UD.isIframed?", iframed":""}, device surface ${null!==rD&&void 0!==rD?rD:"none"}`]
    }
  },
  9612: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => jD,
      j: () => dD,
      k: () => xD,
      o: () => uD
    });
    var kD = FD(1037);
    const sD = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      UD = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function xD(DD) {
      if ("ios" === DD.os) return function(DD) {
        if (null !== DD.appIosVersion) return {
          version: DD.appIosVersion,
          source: "ios_app"
        };
        const JD = (0, kD.f)(DD.userAgent);
        if (null !== JD) return {
          version: JD,
          source: "in_app_browser"
        };
        const {
          browser: FD,
          os: sD
        } = DD.agent;
        if ("Safari" === FD.name && FD.version) return {
          version: FD.version,
          source: "safari"
        };
        const UD = sD.version;
        if ("iOS" !== sD.name || !UD) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [xD, dD = 0] = UD.split(".").map(Number);
        return xD < 18 || 18 === xD && dD < 6 ? {
          version: UD,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${UD}, frozen from iOS 26`
        }
      }(DD);
      const JD = DD.hintsPlatformVersion;
      if (JD) return {
        version: JD,
        source: "client_hints"
      };
      const FD = DD.agent.os.version;
      return FD ? {
        version: FD,
        source: sD.has(FD) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function dD(DD) {
      const JD = xD(DD);
      if ("none" === JD.source) return JD.why ? `? (${JD.why})` : "?";
      const FD = "client_hints" === JD.source && "windows" === DD.os ? `${uD(JD.version)}, ` : "";
      return `${JD.version} (${FD}${UD[JD.source]})`
    }

    function uD(DD) {
      const JD = parseInt(DD, 10);
      return JD >= 13 ? "Windows 11" : JD >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function pD(DD) {
      var JD;
      return (null !== (JD = DD.fullVersionList) && void 0 !== JD ? JD : []).filter((DD => {
        let {
          brand: JD
        } = DD;
        return !/not.a.brand/i.test(JD)
      }))
    }

    function zD(DD) {
      var JD;
      const FD = pD(DD),
        kD = null !== (JD = FD.find((DD => {
          let {
            brand: JD
          } = DD;
          return "Chromium" !== JD
        }))) && void 0 !== JD ? JD : FD[0];
      return null !== kD && void 0 !== kD ? kD : null
    }

    function jD(DD) {
      const JD = pD(DD).map((DD => {
        let {
          brand: JD,
          version: FD
        } = DD;
        return `${JD} ${FD}`
      }));
      return `${DD.platform} ${DD.platformVersion||"?"}, ${JD.join(", ")||"?"}, ${DD.architecture||"?"} ${DD.bitness||"?"}-bit, model ${DD.model||"?"}, mobile ${DD.mobile}`
    }
  },
  9608: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    let kD = null;

    function sD() {
      return kD ??= (async () => {
        try {
          const DD = navigator.userAgentData;
          return void 0 === DD ? "none (the browser has none)" : await DD.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (DD) {
          return `failed (${String(DD)})`
        }
      })(), kD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);