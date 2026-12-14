export const id = 39;
export const ids = [39];
export const modules = {
  9131: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      clientHintsRead: () => hT,
      debugDeviceLines: () => WT
    });
    var dT = NT(2341),
      yT = NT(120),
      rT = NT(792),
      xT = NT(786),
      YT = NT(9137),
      GT = NT(1054),
      oT = NT(9142);
    let VT = "pending";
    const hT = (0, YT.d)().then((TT => {
      VT = TT
    }));

    function mT() {
      const TT = (0, xT.z)(),
        wT = null !== TT && void 0 !== TT ? TT : (0, xT.q)(),
        NT = (0, xT.o)();
      return [wT ? `webgl ${wT.vendor} / ${wT.renderer} (${TT?"the renderer's context":"a probe"})` : "webgl ?", NT ? `webgpu adapter ${NT.vendor||"?"}/${NT.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function WT() {
      var TT, wT, NT, xT, YT, hT;
      const WT = (0, yT.getUserAgentDetails)(),
        BT = (0, yT.getOperatingSystem)(),
        FT = (0, oT.i)({
          os: BT,
          userAgent: navigator.userAgent,
          agent: WT,
          appIosVersion: GT.k,
          hintsPlatformVersion: "string" === typeof VT ? void 0 : VT.platformVersion
        }),
        RT = (0, dT.v)(navigator.platform, navigator.maxTouchPoints, rT.siteUsed, (0, yT.getWebGpuSupported)());
      return [`os ${BT} ${FT}; user agent's ${null!==(TT=WT.os.name)&&void 0!==TT?TT:"?"} ${null!==(wT=WT.os.version)&&void 0!==wT?wT:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,yT.getPlatformType)()}`, `browser ${null!==(NT=WT.browser.name)&&void 0!==NT?NT:"?"} ${null!==(xT=WT.browser.version)&&void 0!==xT?xT:"?"}, engine ${null!==(YT=WT.engine.name)&&void 0!==YT?YT:"?"} ${null!==(hT=WT.engine.version)&&void 0!==hT?hT:"?"}`, `client hints ${"string"===typeof VT?VT:(0,oT.f)(VT)}`, `gpu ${mT()}`, `client ${dT.r.client} (${dT.r.reason})`, `surface site ${rT.siteUsed}, subsite ${rT.subsiteUsed}${rT.isIframed?", iframed":""}, device surface ${null!==RT&&void 0!==RT?RT:"none"}`]
    }
  },
  9142: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      f: () => hT,
      i: () => YT,
      j: () => xT,
      n: () => GT
    });
    var dT = NT(1041);
    const yT = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      rT = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function xT(TT) {
      if ("ios" === TT.os) return function(TT) {
        if (null !== TT.appIosVersion) return {
          version: TT.appIosVersion,
          source: "ios_app"
        };
        const wT = (0, dT.c)(TT.userAgent);
        if (null !== wT) return {
          version: wT,
          source: "in_app_browser"
        };
        const {
          browser: NT,
          os: yT
        } = TT.agent;
        if ("Safari" === NT.name && NT.version) return {
          version: NT.version,
          source: "safari"
        };
        const rT = yT.version;
        if ("iOS" !== yT.name || !rT) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [xT, YT = 0] = rT.split(".").map(Number);
        return xT < 18 || 18 === xT && YT < 6 ? {
          version: rT,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${rT}, frozen from iOS 26`
        }
      }(TT);
      const wT = TT.hintsPlatformVersion;
      if (wT) return {
        version: wT,
        source: "client_hints"
      };
      const NT = TT.agent.os.version;
      return NT ? {
        version: NT,
        source: yT.has(NT) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function YT(TT) {
      const wT = xT(TT);
      if ("none" === wT.source) return wT.why ? `? (${wT.why})` : "?";
      const NT = "client_hints" === wT.source && "windows" === TT.os ? `${GT(wT.version)}, ` : "";
      return `${wT.version} (${NT}${rT[wT.source]})`
    }

    function GT(TT) {
      const wT = parseInt(TT, 10);
      return wT >= 13 ? "Windows 11" : wT >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function oT(TT) {
      var wT;
      return (null !== (wT = TT.fullVersionList) && void 0 !== wT ? wT : []).filter((TT => {
        let {
          brand: wT
        } = TT;
        return !/not.a.brand/i.test(wT)
      }))
    }

    function VT(TT) {
      var wT;
      const NT = oT(TT),
        dT = null !== (wT = NT.find((TT => {
          let {
            brand: wT
          } = TT;
          return "Chromium" !== wT
        }))) && void 0 !== wT ? wT : NT[0];
      return null !== dT && void 0 !== dT ? dT : null
    }

    function hT(TT) {
      const wT = oT(TT).map((TT => {
        let {
          brand: wT,
          version: NT
        } = TT;
        return `${wT} ${NT}`
      }));
      return `${TT.platform} ${TT.platformVersion||"?"}, ${wT.join(", ")||"?"}, ${TT.architecture||"?"} ${TT.bitness||"?"}-bit, model ${TT.model||"?"}, mobile ${TT.mobile}`
    }
  },
  9137: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => yT
    });
    let dT = null;

    function yT() {
      return dT ??= (async () => {
        try {
          const TT = navigator.userAgentData;
          return void 0 === TT ? "none (the browser has none)" : await TT.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (TT) {
          return `failed (${String(TT)})`
        }
      })(), dT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);