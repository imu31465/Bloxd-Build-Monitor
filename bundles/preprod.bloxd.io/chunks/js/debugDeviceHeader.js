export const id = 39;
export const ids = [39];
export const modules = {
  9383: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      clientHintsRead: () => lp,
      debugDeviceLines: () => jp
    });
    var Zp = gp(2453),
      Tp = gp(106),
      zp = gp(848),
      Op = gp(843),
      Dp = gp(9388),
      ap = gp(1129),
      Bp = gp(9394);
    let Ip = "pending";
    const lp = (0, Dp.e)().then((pp => {
      Ip = pp
    }));

    function bp() {
      const pp = (0, Op.A)(),
        op = null !== pp && void 0 !== pp ? pp : (0, Op.n)(),
        gp = (0, Op.m)();
      return [op ? `webgl ${op.vendor} / ${op.renderer} (${pp?"the renderer's context":"a probe"})` : "webgl ?", gp ? `webgpu adapter ${gp.vendor||"?"}/${gp.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function jp() {
      var pp, op, gp, Op, Dp, lp;
      const jp = (0, Tp.getUserAgentDetails)(),
        qp = (0, Tp.getOperatingSystem)(),
        Cp = (0, Bp.g)({
          os: qp,
          userAgent: navigator.userAgent,
          agent: jp,
          appIosVersion: ap.m,
          hintsPlatformVersion: "string" === typeof Ip ? void 0 : Ip.platformVersion
        }),
        ip = (0, Zp.n)(navigator.platform, navigator.maxTouchPoints, zp.siteUsed, (0, Tp.getWebGpuSupported)());
      return [`os ${qp} ${Cp}; user agent's ${null!==(pp=jp.os.name)&&void 0!==pp?pp:"?"} ${null!==(op=jp.os.version)&&void 0!==op?op:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Tp.getPlatformType)()}`, `browser ${null!==(gp=jp.browser.name)&&void 0!==gp?gp:"?"} ${null!==(Op=jp.browser.version)&&void 0!==Op?Op:"?"}, engine ${null!==(Dp=jp.engine.name)&&void 0!==Dp?Dp:"?"} ${null!==(lp=jp.engine.version)&&void 0!==lp?lp:"?"}`, `client hints ${"string"===typeof Ip?Ip:(0,Bp.f)(Ip)}`, `gpu ${bp()}`, `client ${Zp.l.client} (${Zp.l.reason})`, `surface site ${zp.siteUsed}, subsite ${zp.subsiteUsed}${zp.isIframed?", iframed":""}, device surface ${null!==ip&&void 0!==ip?ip:"none"}`]
    }
  },
  9394: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      f: () => lp,
      g: () => Dp,
      j: () => Op,
      m: () => ap
    });
    var Zp = gp(1119);
    const Tp = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      zp = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function Op(pp) {
      if ("ios" === pp.os) return function(pp) {
        if (null !== pp.appIosVersion) return {
          version: pp.appIosVersion,
          source: "ios_app"
        };
        const op = (0, Zp.h)(pp.userAgent);
        if (null !== op) return {
          version: op,
          source: "in_app_browser"
        };
        const {
          browser: gp,
          os: Tp
        } = pp.agent;
        if ("Safari" === gp.name && gp.version) return {
          version: gp.version,
          source: "safari"
        };
        const zp = Tp.version;
        if ("iOS" !== Tp.name || !zp) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [Op, Dp = 0] = zp.split(".").map(Number);
        return Op < 18 || 18 === Op && Dp < 6 ? {
          version: zp,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${zp}, frozen from iOS 26`
        }
      }(pp);
      const op = pp.hintsPlatformVersion;
      if (op) return {
        version: op,
        source: "client_hints"
      };
      const gp = pp.agent.os.version;
      return gp ? {
        version: gp,
        source: Tp.has(gp) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Dp(pp) {
      const op = Op(pp);
      if ("none" === op.source) return op.why ? `? (${op.why})` : "?";
      const gp = "client_hints" === op.source && "windows" === pp.os ? `${ap(op.version)}, ` : "";
      return `${op.version} (${gp}${zp[op.source]})`
    }

    function ap(pp) {
      const op = parseInt(pp, 10);
      return op >= 13 ? "Windows 11" : op >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Bp(pp) {
      var op;
      return (null !== (op = pp.fullVersionList) && void 0 !== op ? op : []).filter((pp => {
        let {
          brand: op
        } = pp;
        return !/not.a.brand/i.test(op)
      }))
    }

    function Ip(pp) {
      var op;
      const gp = Bp(pp),
        Zp = null !== (op = gp.find((pp => {
          let {
            brand: op
          } = pp;
          return "Chromium" !== op
        }))) && void 0 !== op ? op : gp[0];
      return null !== Zp && void 0 !== Zp ? Zp : null
    }

    function lp(pp) {
      const op = Bp(pp).map((pp => {
        let {
          brand: op,
          version: gp
        } = pp;
        return `${op} ${gp}`
      }));
      return `${pp.platform} ${pp.platformVersion||"?"}, ${op.join(", ")||"?"}, ${pp.architecture||"?"} ${pp.bitness||"?"}-bit, model ${pp.model||"?"}, mobile ${pp.mobile}`
    }
  },
  9388: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    let Zp = null;

    function Tp() {
      return Zp ??= (async () => {
        try {
          const pp = navigator.userAgentData;
          return void 0 === pp ? "none (the browser has none)" : await pp.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (pp) {
          return `failed (${String(pp)})`
        }
      })(), Zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);