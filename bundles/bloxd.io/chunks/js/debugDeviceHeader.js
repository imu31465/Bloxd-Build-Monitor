export const id = 39;
export const ids = [39];
export const modules = {
  9277: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      clientHintsRead: () => hO,
      debugDeviceLines: () => tO
    });
    var kO = EO(2264),
      LO = EO(92),
      zO = EO(741),
      nO = EO(733),
      dO = EO(9281),
      BO = EO(986),
      HO = EO(9284);
    let QO = "pending";
    const hO = (0, dO.c)().then((OO => {
      QO = OO
    }));

    function VO() {
      const OO = (0, nO.A)(),
        yO = null !== OO && void 0 !== OO ? OO : (0, nO.q)(),
        EO = (0, nO.m)();
      return [yO ? `webgl ${yO.vendor} / ${yO.renderer} (${OO?"the renderer's context":"a probe"})` : "webgl ?", EO ? `webgpu adapter ${EO.vendor||"?"}/${EO.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function tO() {
      var OO, yO, EO, nO, dO, hO;
      const tO = (0, LO.getUserAgentDetails)(),
        gO = (0, LO.getOperatingSystem)(),
        wO = (0, HO.i)({
          os: gO,
          userAgent: navigator.userAgent,
          agent: tO,
          appIosVersion: BO.h,
          hintsPlatformVersion: "string" === typeof QO ? void 0 : QO.platformVersion
        }),
        bO = (0, kO.t)(navigator.platform, navigator.maxTouchPoints, zO.siteUsed, (0, LO.getWebGpuSupported)());
      return [`os ${gO} ${wO}; user agent's ${null!==(OO=tO.os.name)&&void 0!==OO?OO:"?"} ${null!==(yO=tO.os.version)&&void 0!==yO?yO:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,LO.getPlatformType)()}`, `browser ${null!==(EO=tO.browser.name)&&void 0!==EO?EO:"?"} ${null!==(nO=tO.browser.version)&&void 0!==nO?nO:"?"}, engine ${null!==(dO=tO.engine.name)&&void 0!==dO?dO:"?"} ${null!==(hO=tO.engine.version)&&void 0!==hO?hO:"?"}`, `client hints ${"string"===typeof QO?QO:(0,HO.h)(QO)}`, `gpu ${VO()}`, `client ${kO.s.client} (${kO.s.reason})`, `surface site ${zO.siteUsed}, subsite ${zO.subsiteUsed}${zO.isIframed?", iframed":""}, device surface ${null!==bO&&void 0!==bO?bO:"none"}`]
    }
  },
  9284: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => hO,
      i: () => dO,
      j: () => nO,
      m: () => BO
    });
    var kO = EO(975);
    const LO = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      zO = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function nO(OO) {
      if ("ios" === OO.os) return function(OO) {
        if (null !== OO.appIosVersion) return {
          version: OO.appIosVersion,
          source: "ios_app"
        };
        const yO = (0, kO.g)(OO.userAgent);
        if (null !== yO) return {
          version: yO,
          source: "in_app_browser"
        };
        const {
          browser: EO,
          os: LO
        } = OO.agent;
        if ("Safari" === EO.name && EO.version) return {
          version: EO.version,
          source: "safari"
        };
        const zO = LO.version;
        if ("iOS" !== LO.name || !zO) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [nO, dO = 0] = zO.split(".").map(Number);
        return nO < 18 || 18 === nO && dO < 6 ? {
          version: zO,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${zO}, frozen from iOS 26`
        }
      }(OO);
      const yO = OO.hintsPlatformVersion;
      if (yO) return {
        version: yO,
        source: "client_hints"
      };
      const EO = OO.agent.os.version;
      return EO ? {
        version: EO,
        source: LO.has(EO) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function dO(OO) {
      const yO = nO(OO);
      if ("none" === yO.source) return yO.why ? `? (${yO.why})` : "?";
      const EO = "client_hints" === yO.source && "windows" === OO.os ? `${BO(yO.version)}, ` : "";
      return `${yO.version} (${EO}${zO[yO.source]})`
    }

    function BO(OO) {
      const yO = parseInt(OO, 10);
      return yO >= 13 ? "Windows 11" : yO >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function HO(OO) {
      var yO;
      return (null !== (yO = OO.fullVersionList) && void 0 !== yO ? yO : []).filter((OO => {
        let {
          brand: yO
        } = OO;
        return !/not.a.brand/i.test(yO)
      }))
    }

    function QO(OO) {
      var yO;
      const EO = HO(OO),
        kO = null !== (yO = EO.find((OO => {
          let {
            brand: yO
          } = OO;
          return "Chromium" !== yO
        }))) && void 0 !== yO ? yO : EO[0];
      return null !== kO && void 0 !== kO ? kO : null
    }

    function hO(OO) {
      const yO = HO(OO).map((OO => {
        let {
          brand: yO,
          version: EO
        } = OO;
        return `${yO} ${EO}`
      }));
      return `${OO.platform} ${OO.platformVersion||"?"}, ${yO.join(", ")||"?"}, ${OO.architecture||"?"} ${OO.bitness||"?"}-bit, model ${OO.model||"?"}, mobile ${OO.mobile}`
    }
  },
  9281: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO
    });
    let kO = null;

    function LO() {
      return kO ??= (async () => {
        try {
          const OO = navigator.userAgentData;
          return void 0 === OO ? "none (the browser has none)" : await OO.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (OO) {
          return `failed (${String(OO)})`
        }
      })(), kO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);