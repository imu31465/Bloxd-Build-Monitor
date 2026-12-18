export const id = 39;
export const ids = [39];
export const modules = {
  10338: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      clientHintsRead: () => xe,
      debugDeviceLines: () => Le
    });
    var Me = Ne(2488),
      qe = Ne(99),
      ye = Ne(846),
      Ye = Ne(818),
      te = Ne(10343),
      le = Ne(1082),
      se = Ne(10351);
    let Qe = "pending";
    const xe = (0, te.b)().then((ee => {
      Qe = ee
    }));

    function Re() {
      const ee = (0, Ye.v)(),
        Pe = null !== ee && void 0 !== ee ? ee : (0, Ye.n)(),
        Ne = (0, Ye.l)();
      return [Pe ? `webgl ${Pe.vendor} / ${Pe.renderer} (${ee?"the renderer's context":"a probe"})` : "webgl ?", Ne ? `webgpu adapter ${Ne.vendor||"?"}/${Ne.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Le() {
      var ee, Pe, Ne, Ye, te, xe;
      const Le = (0, qe.getUserAgentDetails)(),
        me = (0, qe.getOperatingSystem)(),
        he = (0, se.h)({
          os: me,
          userAgent: navigator.userAgent,
          agent: Le,
          appIosVersion: le.n,
          hintsPlatformVersion: "string" === typeof Qe ? void 0 : Qe.platformVersion
        }),
        ue = (0, Me.t)(navigator.platform, navigator.maxTouchPoints, ye.siteUsed, (0, qe.getWebGpuSupported)());
      return [`os ${me} ${he}; user agent's ${null!==(ee=Le.os.name)&&void 0!==ee?ee:"?"} ${null!==(Pe=Le.os.version)&&void 0!==Pe?Pe:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,qe.getPlatformType)()}`, `browser ${null!==(Ne=Le.browser.name)&&void 0!==Ne?Ne:"?"} ${null!==(Ye=Le.browser.version)&&void 0!==Ye?Ye:"?"}, engine ${null!==(te=Le.engine.name)&&void 0!==te?te:"?"} ${null!==(xe=Le.engine.version)&&void 0!==xe?xe:"?"}`, `client hints ${"string"===typeof Qe?Qe:(0,se.f)(Qe)}`, `gpu ${Re()}`, `client ${Me.r.client} (${Me.r.reason})`, `surface site ${ye.siteUsed}, subsite ${ye.subsiteUsed}${ye.isIframed?", iframed":""}, device surface ${null!==ue&&void 0!==ue?ue:"none"}`]
    }
  },
  10351: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Qe,
      f: () => xe,
      h: () => te,
      j: () => Ye,
      n: () => le
    });
    var Me = Ne(1068);
    const qe = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      ye = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Ye(ee) {
      if ("ios" === ee.os) return function(ee) {
        if (null !== ee.appIosVersion) return {
          version: ee.appIosVersion,
          source: "ios_app"
        };
        const Pe = (0, Me.d)(ee.userAgent);
        if (null !== Pe) return {
          version: Pe,
          source: "in_app_browser"
        };
        const {
          browser: Ne,
          os: qe
        } = ee.agent;
        if ("Safari" === Ne.name && Ne.version) return {
          version: Ne.version,
          source: "safari"
        };
        const ye = qe.version;
        if ("iOS" !== qe.name || !ye) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Ye, te = 0] = ye.split(".").map(Number);
        return Ye < 18 || 18 === Ye && te < 6 ? {
          version: ye,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${ye}, frozen from iOS 26`
        }
      }(ee);
      const Pe = ee.hintsPlatformVersion;
      if (Pe) return {
        version: Pe,
        source: "client_hints"
      };
      const Ne = ee.agent.os.version;
      return Ne ? {
        version: Ne,
        source: qe.has(Ne) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function te(ee) {
      const Pe = Ye(ee);
      if ("none" === Pe.source) return Pe.why ? `? (${Pe.why})` : "?";
      const Ne = "client_hints" === Pe.source && "windows" === ee.os ? `${le(Pe.version)}, ` : "";
      return `${Pe.version} (${Ne}${ye[Pe.source]})`
    }

    function le(ee) {
      const Pe = parseInt(ee, 10);
      return Pe >= 13 ? "Windows 11" : Pe >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function se(ee) {
      var Pe;
      return (null !== (Pe = ee.fullVersionList) && void 0 !== Pe ? Pe : []).filter((ee => {
        let {
          brand: Pe
        } = ee;
        return !/not.a.brand/i.test(Pe)
      }))
    }

    function Qe(ee) {
      var Pe;
      const Ne = se(ee),
        Me = null !== (Pe = Ne.find((ee => {
          let {
            brand: Pe
          } = ee;
          return "Chromium" !== Pe
        }))) && void 0 !== Pe ? Pe : Ne[0];
      return null !== Me && void 0 !== Me ? Me : null
    }

    function xe(ee) {
      const Pe = se(ee).map((ee => {
        let {
          brand: Pe,
          version: Ne
        } = ee;
        return `${Pe} ${Ne}`
      }));
      return `${ee.platform} ${ee.platformVersion||"?"}, ${Pe.join(", ")||"?"}, ${ee.architecture||"?"} ${ee.bitness||"?"}-bit, model ${ee.model||"?"}, mobile ${ee.mobile}`
    }
  },
  10343: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    let Me = null;

    function qe() {
      return Me ??= (async () => {
        try {
          const ee = navigator.userAgentData;
          return void 0 === ee ? "none (the browser has none)" : await ee.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (ee) {
          return `failed (${String(ee)})`
        }
      })(), Me
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);