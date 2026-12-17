export const id = 39;
export const ids = [39];
export const modules = {
  10496: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      clientHintsRead: () => uU,
      debugDeviceLines: () => lU
    });
    var nU = eU(2534),
      FU = eU(113),
      OU = eU(858),
      pU = eU(837),
      KU = eU(10499),
      TU = eU(1099),
      wU = eU(10505);
    let qU = "pending";
    const uU = (0, KU.d)().then((UU => {
      qU = UU
    }));

    function AU() {
      const UU = (0, pU.t)(),
        jU = null !== UU && void 0 !== UU ? UU : (0, pU.h)(),
        eU = (0, pU.g)();
      return [jU ? `webgl ${jU.vendor} / ${jU.renderer} (${UU?"the renderer's context":"a probe"})` : "webgl ?", eU ? `webgpu adapter ${eU.vendor||"?"}/${eU.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function lU() {
      var UU, jU, eU, pU, KU, uU;
      const lU = (0, FU.getUserAgentDetails)(),
        JU = (0, FU.getOperatingSystem)(),
        WU = (0, wU.f)({
          os: JU,
          userAgent: navigator.userAgent,
          agent: lU,
          appIosVersion: TU.j,
          hintsPlatformVersion: "string" === typeof qU ? void 0 : qU.platformVersion
        }),
        aU = (0, nU.t)(navigator.platform, navigator.maxTouchPoints, OU.siteUsed, (0, FU.getWebGpuSupported)());
      return [`os ${JU} ${WU}; user agent's ${null!==(UU=lU.os.name)&&void 0!==UU?UU:"?"} ${null!==(jU=lU.os.version)&&void 0!==jU?jU:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,FU.getPlatformType)()}`, `browser ${null!==(eU=lU.browser.name)&&void 0!==eU?eU:"?"} ${null!==(pU=lU.browser.version)&&void 0!==pU?pU:"?"}, engine ${null!==(KU=lU.engine.name)&&void 0!==KU?KU:"?"} ${null!==(uU=lU.engine.version)&&void 0!==uU?uU:"?"}`, `client hints ${"string"===typeof qU?qU:(0,wU.d)(qU)}`, `gpu ${AU()}`, `client ${nU.p.client} (${nU.p.reason})`, `surface site ${OU.siteUsed}, subsite ${OU.subsiteUsed}${OU.isIframed?", iframed":""}, device surface ${null!==aU&&void 0!==aU?aU:"none"}`]
    }
  },
  10505: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => qU,
      d: () => uU,
      f: () => KU,
      h: () => pU,
      j: () => TU
    });
    var nU = eU(1085);
    const FU = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      OU = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function pU(UU) {
      if ("ios" === UU.os) return function(UU) {
        if (null !== UU.appIosVersion) return {
          version: UU.appIosVersion,
          source: "ios_app"
        };
        const jU = (0, nU.f)(UU.userAgent);
        if (null !== jU) return {
          version: jU,
          source: "in_app_browser"
        };
        const {
          browser: eU,
          os: FU
        } = UU.agent;
        if ("Safari" === eU.name && eU.version) return {
          version: eU.version,
          source: "safari"
        };
        const OU = FU.version;
        if ("iOS" !== FU.name || !OU) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [pU, KU = 0] = OU.split(".").map(Number);
        return pU < 18 || 18 === pU && KU < 6 ? {
          version: OU,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${OU}, frozen from iOS 26`
        }
      }(UU);
      const jU = UU.hintsPlatformVersion;
      if (jU) return {
        version: jU,
        source: "client_hints"
      };
      const eU = UU.agent.os.version;
      return eU ? {
        version: eU,
        source: FU.has(eU) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function KU(UU) {
      const jU = pU(UU);
      if ("none" === jU.source) return jU.why ? `? (${jU.why})` : "?";
      const eU = "client_hints" === jU.source && "windows" === UU.os ? `${TU(jU.version)}, ` : "";
      return `${jU.version} (${eU}${OU[jU.source]})`
    }

    function TU(UU) {
      const jU = parseInt(UU, 10);
      return jU >= 13 ? "Windows 11" : jU >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function wU(UU) {
      var jU;
      return (null !== (jU = UU.fullVersionList) && void 0 !== jU ? jU : []).filter((UU => {
        let {
          brand: jU
        } = UU;
        return !/not.a.brand/i.test(jU)
      }))
    }

    function qU(UU) {
      var jU;
      const eU = wU(UU),
        nU = null !== (jU = eU.find((UU => {
          let {
            brand: jU
          } = UU;
          return "Chromium" !== jU
        }))) && void 0 !== jU ? jU : eU[0];
      return null !== nU && void 0 !== nU ? nU : null
    }

    function uU(UU) {
      const jU = wU(UU).map((UU => {
        let {
          brand: jU,
          version: eU
        } = UU;
        return `${jU} ${eU}`
      }));
      return `${UU.platform} ${UU.platformVersion||"?"}, ${jU.join(", ")||"?"}, ${UU.architecture||"?"} ${UU.bitness||"?"}-bit, model ${UU.model||"?"}, mobile ${UU.mobile}`
    }
  },
  10499: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    let nU = null;

    function FU() {
      return nU ??= (async () => {
        try {
          const UU = navigator.userAgentData;
          return void 0 === UU ? "none (the browser has none)" : await UU.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (UU) {
          return `failed (${String(UU)})`
        }
      })(), nU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);