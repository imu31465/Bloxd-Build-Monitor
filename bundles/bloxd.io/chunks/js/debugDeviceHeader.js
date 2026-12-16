export const id = 39;
export const ids = [39];
export const modules = {
  9979: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      clientHintsRead: () => xI,
      debugDeviceLines: () => eI
    });
    var pI = iI(2513),
      rI = iI(114),
      mI = iI(870),
      EI = iI(841),
      gI = iI(9981),
      wI = iI(1102),
      MI = iI(9985);
    let uI = "pending";
    const xI = (0, gI.e)().then((II => {
      uI = II
    }));

    function kI() {
      const II = (0, EI.w)(),
        JI = null !== II && void 0 !== II ? II : (0, EI.l)(),
        iI = (0, EI.j)();
      return [JI ? `webgl ${JI.vendor} / ${JI.renderer} (${II?"the renderer's context":"a probe"})` : "webgl ?", iI ? `webgpu adapter ${iI.vendor||"?"}/${iI.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function eI() {
      var II, JI, iI, EI, gI, xI;
      const eI = (0, rI.getUserAgentDetails)(),
        PI = (0, rI.getOperatingSystem)(),
        DI = (0, MI.i)({
          os: PI,
          userAgent: navigator.userAgent,
          agent: eI,
          appIosVersion: wI.k,
          hintsPlatformVersion: "string" === typeof uI ? void 0 : uI.platformVersion
        }),
        LI = (0, pI.v)(navigator.platform, navigator.maxTouchPoints, mI.siteUsed, (0, rI.getWebGpuSupported)());
      return [`os ${PI} ${DI}; user agent's ${null!==(II=eI.os.name)&&void 0!==II?II:"?"} ${null!==(JI=eI.os.version)&&void 0!==JI?JI:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,rI.getPlatformType)()}`, `browser ${null!==(iI=eI.browser.name)&&void 0!==iI?iI:"?"} ${null!==(EI=eI.browser.version)&&void 0!==EI?EI:"?"}, engine ${null!==(gI=eI.engine.name)&&void 0!==gI?gI:"?"} ${null!==(xI=eI.engine.version)&&void 0!==xI?xI:"?"}`, `client hints ${"string"===typeof uI?uI:(0,MI.g)(uI)}`, `gpu ${kI()}`, `client ${pI.r.client} (${pI.r.reason})`, `surface site ${mI.siteUsed}, subsite ${mI.subsiteUsed}${mI.isIframed?", iframed":""}, device surface ${null!==LI&&void 0!==LI?LI:"none"}`]
    }
  },
  9985: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI,
      g: () => xI,
      i: () => gI,
      l: () => EI,
      n: () => wI
    });
    var pI = iI(1089);
    const rI = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      mI = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function EI(II) {
      if ("ios" === II.os) return function(II) {
        if (null !== II.appIosVersion) return {
          version: II.appIosVersion,
          source: "ios_app"
        };
        const JI = (0, pI.h)(II.userAgent);
        if (null !== JI) return {
          version: JI,
          source: "in_app_browser"
        };
        const {
          browser: iI,
          os: rI
        } = II.agent;
        if ("Safari" === iI.name && iI.version) return {
          version: iI.version,
          source: "safari"
        };
        const mI = rI.version;
        if ("iOS" !== rI.name || !mI) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [EI, gI = 0] = mI.split(".").map(Number);
        return EI < 18 || 18 === EI && gI < 6 ? {
          version: mI,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${mI}, frozen from iOS 26`
        }
      }(II);
      const JI = II.hintsPlatformVersion;
      if (JI) return {
        version: JI,
        source: "client_hints"
      };
      const iI = II.agent.os.version;
      return iI ? {
        version: iI,
        source: rI.has(iI) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function gI(II) {
      const JI = EI(II);
      if ("none" === JI.source) return JI.why ? `? (${JI.why})` : "?";
      const iI = "client_hints" === JI.source && "windows" === II.os ? `${wI(JI.version)}, ` : "";
      return `${JI.version} (${iI}${mI[JI.source]})`
    }

    function wI(II) {
      const JI = parseInt(II, 10);
      return JI >= 13 ? "Windows 11" : JI >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function MI(II) {
      var JI;
      return (null !== (JI = II.fullVersionList) && void 0 !== JI ? JI : []).filter((II => {
        let {
          brand: JI
        } = II;
        return !/not.a.brand/i.test(JI)
      }))
    }

    function uI(II) {
      var JI;
      const iI = MI(II),
        pI = null !== (JI = iI.find((II => {
          let {
            brand: JI
          } = II;
          return "Chromium" !== JI
        }))) && void 0 !== JI ? JI : iI[0];
      return null !== pI && void 0 !== pI ? pI : null
    }

    function xI(II) {
      const JI = MI(II).map((II => {
        let {
          brand: JI,
          version: iI
        } = II;
        return `${JI} ${iI}`
      }));
      return `${II.platform} ${II.platformVersion||"?"}, ${JI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
    }
  },
  9981: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    let pI = null;

    function rI() {
      return pI ??= (async () => {
        try {
          const II = navigator.userAgentData;
          return void 0 === II ? "none (the browser has none)" : await II.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (II) {
          return `failed (${String(II)})`
        }
      })(), pI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);