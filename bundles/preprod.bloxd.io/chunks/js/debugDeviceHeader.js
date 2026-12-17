export const id = 39;
export const ids = [39];
export const modules = {
  10168: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      clientHintsRead: () => LO,
      debugDeviceLines: () => zO
    });
    var TO = MO(2444),
      SO = MO(96),
      HO = MO(761),
      IO = MO(732),
      uO = MO(10174),
      kO = MO(1024),
      aO = MO(10176);
    let QO = "pending";
    const LO = (0, uO.e)().then((OO => {
      QO = OO
    }));

    function gO() {
      const OO = (0, IO.x)(),
        DO = null !== OO && void 0 !== OO ? OO : (0, IO.n)(),
        MO = (0, IO.k)();
      return [DO ? `webgl ${DO.vendor} / ${DO.renderer} (${OO?"the renderer's context":"a probe"})` : "webgl ?", MO ? `webgpu adapter ${MO.vendor||"?"}/${MO.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function zO() {
      var OO, DO, MO, IO, uO, LO;
      const zO = (0, SO.getUserAgentDetails)(),
        EO = (0, SO.getOperatingSystem)(),
        PO = (0, aO.h)({
          os: EO,
          userAgent: navigator.userAgent,
          agent: zO,
          appIosVersion: kO.k,
          hintsPlatformVersion: "string" === typeof QO ? void 0 : QO.platformVersion
        }),
        xO = (0, TO.r)(navigator.platform, navigator.maxTouchPoints, HO.siteUsed, (0, SO.getWebGpuSupported)());
      return [`os ${EO} ${PO}; user agent's ${null!==(OO=zO.os.name)&&void 0!==OO?OO:"?"} ${null!==(DO=zO.os.version)&&void 0!==DO?DO:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,SO.getPlatformType)()}`, `browser ${null!==(MO=zO.browser.name)&&void 0!==MO?MO:"?"} ${null!==(IO=zO.browser.version)&&void 0!==IO?IO:"?"}, engine ${null!==(uO=zO.engine.name)&&void 0!==uO?uO:"?"} ${null!==(LO=zO.engine.version)&&void 0!==LO?LO:"?"}`, `client hints ${"string"===typeof QO?QO:(0,aO.f)(QO)}`, `gpu ${gO()}`, `client ${TO.p.client} (${TO.p.reason})`, `surface site ${HO.siteUsed}, subsite ${HO.subsiteUsed}${HO.isIframed?", iframed":""}, device surface ${null!==xO&&void 0!==xO?xO:"none"}`]
    }
  },
  10176: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => QO,
      f: () => LO,
      h: () => uO,
      k: () => IO,
      o: () => kO
    });
    var TO = MO(1013);
    const SO = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      HO = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function IO(OO) {
      if ("ios" === OO.os) return function(OO) {
        if (null !== OO.appIosVersion) return {
          version: OO.appIosVersion,
          source: "ios_app"
        };
        const DO = (0, TO.g)(OO.userAgent);
        if (null !== DO) return {
          version: DO,
          source: "in_app_browser"
        };
        const {
          browser: MO,
          os: SO
        } = OO.agent;
        if ("Safari" === MO.name && MO.version) return {
          version: MO.version,
          source: "safari"
        };
        const HO = SO.version;
        if ("iOS" !== SO.name || !HO) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [IO, uO = 0] = HO.split(".").map(Number);
        return IO < 18 || 18 === IO && uO < 6 ? {
          version: HO,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${HO}, frozen from iOS 26`
        }
      }(OO);
      const DO = OO.hintsPlatformVersion;
      if (DO) return {
        version: DO,
        source: "client_hints"
      };
      const MO = OO.agent.os.version;
      return MO ? {
        version: MO,
        source: SO.has(MO) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function uO(OO) {
      const DO = IO(OO);
      if ("none" === DO.source) return DO.why ? `? (${DO.why})` : "?";
      const MO = "client_hints" === DO.source && "windows" === OO.os ? `${kO(DO.version)}, ` : "";
      return `${DO.version} (${MO}${HO[DO.source]})`
    }

    function kO(OO) {
      const DO = parseInt(OO, 10);
      return DO >= 13 ? "Windows 11" : DO >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function aO(OO) {
      var DO;
      return (null !== (DO = OO.fullVersionList) && void 0 !== DO ? DO : []).filter((OO => {
        let {
          brand: DO
        } = OO;
        return !/not.a.brand/i.test(DO)
      }))
    }

    function QO(OO) {
      var DO;
      const MO = aO(OO),
        TO = null !== (DO = MO.find((OO => {
          let {
            brand: DO
          } = OO;
          return "Chromium" !== DO
        }))) && void 0 !== DO ? DO : MO[0];
      return null !== TO && void 0 !== TO ? TO : null
    }

    function LO(OO) {
      const DO = aO(OO).map((OO => {
        let {
          brand: DO,
          version: MO
        } = OO;
        return `${DO} ${MO}`
      }));
      return `${OO.platform} ${OO.platformVersion||"?"}, ${DO.join(", ")||"?"}, ${OO.architecture||"?"} ${OO.bitness||"?"}-bit, model ${OO.model||"?"}, mobile ${OO.mobile}`
    }
  },
  10174: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    let TO = null;

    function SO() {
      return TO ??= (async () => {
        try {
          const OO = navigator.userAgentData;
          return void 0 === OO ? "none (the browser has none)" : await OO.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (OO) {
          return `failed (${String(OO)})`
        }
      })(), TO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);