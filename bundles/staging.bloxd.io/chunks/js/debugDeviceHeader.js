export const id = 39;
export const ids = [39];
export const modules = {
  9537: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      clientHintsRead: () => ZY,
      debugDeviceLines: () => CY
    });
    var lY = bY(2393),
      HY = bY(105),
      vY = bY(802),
      qY = bY(799),
      BY = bY(9540),
      VY = bY(1101),
      yY = bY(9546);
    let pY = "pending";
    const ZY = (0, BY.e)().then((YY => {
      pY = YY
    }));

    function fY() {
      const YY = (0, qY.A)(),
        QY = null !== YY && void 0 !== YY ? YY : (0, qY.p)(),
        bY = (0, qY.o)();
      return [QY ? `webgl ${QY.vendor} / ${QY.renderer} (${YY?"the renderer's context":"a probe"})` : "webgl ?", bY ? `webgpu adapter ${bY.vendor||"?"}/${bY.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function CY() {
      var YY, QY, bY, qY, BY, ZY;
      const CY = (0, HY.getUserAgentDetails)(),
        oY = (0, HY.getOperatingSystem)(),
        FY = (0, yY.i)({
          os: oY,
          userAgent: navigator.userAgent,
          agent: CY,
          appIosVersion: VY.g,
          hintsPlatformVersion: "string" === typeof pY ? void 0 : pY.platformVersion
        }),
        xY = (0, lY.s)(navigator.platform, navigator.maxTouchPoints, vY.siteUsed, (0, HY.getWebGpuSupported)());
      return [`os ${oY} ${FY}; user agent's ${null!==(YY=CY.os.name)&&void 0!==YY?YY:"?"} ${null!==(QY=CY.os.version)&&void 0!==QY?QY:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,HY.getPlatformType)()}`, `browser ${null!==(bY=CY.browser.name)&&void 0!==bY?bY:"?"} ${null!==(qY=CY.browser.version)&&void 0!==qY?qY:"?"}, engine ${null!==(BY=CY.engine.name)&&void 0!==BY?BY:"?"} ${null!==(ZY=CY.engine.version)&&void 0!==ZY?ZY:"?"}`, `client hints ${"string"===typeof pY?pY:(0,yY.g)(pY)}`, `gpu ${fY()}`, `client ${lY.p.client} (${lY.p.reason})`, `surface site ${vY.siteUsed}, subsite ${vY.subsiteUsed}${vY.isIframed?", iframed":""}, device surface ${null!==xY&&void 0!==xY?xY:"none"}`]
    }
  },
  9546: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      g: () => ZY,
      i: () => BY,
      m: () => qY,
      q: () => VY
    });
    var lY = bY(1086);
    const HY = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      vY = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function qY(YY) {
      if ("ios" === YY.os) return function(YY) {
        if (null !== YY.appIosVersion) return {
          version: YY.appIosVersion,
          source: "ios_app"
        };
        const QY = (0, lY.d)(YY.userAgent);
        if (null !== QY) return {
          version: QY,
          source: "in_app_browser"
        };
        const {
          browser: bY,
          os: HY
        } = YY.agent;
        if ("Safari" === bY.name && bY.version) return {
          version: bY.version,
          source: "safari"
        };
        const vY = HY.version;
        if ("iOS" !== HY.name || !vY) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [qY, BY = 0] = vY.split(".").map(Number);
        return qY < 18 || 18 === qY && BY < 6 ? {
          version: vY,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${vY}, frozen from iOS 26`
        }
      }(YY);
      const QY = YY.hintsPlatformVersion;
      if (QY) return {
        version: QY,
        source: "client_hints"
      };
      const bY = YY.agent.os.version;
      return bY ? {
        version: bY,
        source: HY.has(bY) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function BY(YY) {
      const QY = qY(YY);
      if ("none" === QY.source) return QY.why ? `? (${QY.why})` : "?";
      const bY = "client_hints" === QY.source && "windows" === YY.os ? `${VY(QY.version)}, ` : "";
      return `${QY.version} (${bY}${vY[QY.source]})`
    }

    function VY(YY) {
      const QY = parseInt(YY, 10);
      return QY >= 13 ? "Windows 11" : QY >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function yY(YY) {
      var QY;
      return (null !== (QY = YY.fullVersionList) && void 0 !== QY ? QY : []).filter((YY => {
        let {
          brand: QY
        } = YY;
        return !/not.a.brand/i.test(QY)
      }))
    }

    function pY(YY) {
      var QY;
      const bY = yY(YY),
        lY = null !== (QY = bY.find((YY => {
          let {
            brand: QY
          } = YY;
          return "Chromium" !== QY
        }))) && void 0 !== QY ? QY : bY[0];
      return null !== lY && void 0 !== lY ? lY : null
    }

    function ZY(YY) {
      const QY = yY(YY).map((YY => {
        let {
          brand: QY,
          version: bY
        } = YY;
        return `${QY} ${bY}`
      }));
      return `${YY.platform} ${YY.platformVersion||"?"}, ${QY.join(", ")||"?"}, ${YY.architecture||"?"} ${YY.bitness||"?"}-bit, model ${YY.model||"?"}, mobile ${YY.mobile}`
    }
  },
  9540: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    let lY = null;

    function HY() {
      return lY ??= (async () => {
        try {
          const YY = navigator.userAgentData;
          return void 0 === YY ? "none (the browser has none)" : await YY.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (YY) {
          return `failed (${String(YY)})`
        }
      })(), lY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);