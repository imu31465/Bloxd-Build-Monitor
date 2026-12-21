export const id = 39;
export const ids = [39];
export const modules = {
  10213: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      clientHintsRead: () => Ak,
      debugDeviceLines: () => Ek
    });
    var rk = jk(2471),
      Yk = jk(117),
      Qk = jk(835),
      wk = jk(803),
      Tk = jk(10219),
      ck = jk(1089),
      yk = jk(10223);
    let Uk = "pending";
    const Ak = (0, Tk.e)().then((kk => {
      Uk = kk
    }));

    function Ck() {
      const kk = (0, wk.y)(),
        Rk = null !== kk && void 0 !== kk ? kk : (0, wk.p)(),
        jk = (0, wk.l)();
      return [Rk ? `webgl ${Rk.vendor} / ${Rk.renderer} (${kk?"the renderer's context":"a probe"})` : "webgl ?", jk ? `webgpu adapter ${jk.vendor||"?"}/${jk.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Ek() {
      var kk, Rk, jk, wk, Tk, Ak;
      const Ek = (0, Yk.getUserAgentDetails)(),
        Gk = (0, Yk.getOperatingSystem)(),
        Lk = (0, yk.f)({
          os: Gk,
          userAgent: navigator.userAgent,
          agent: Ek,
          appIosVersion: ck.m,
          hintsPlatformVersion: "string" === typeof Uk ? void 0 : Uk.platformVersion
        }),
        Dk = (0, rk.t)(navigator.platform, navigator.maxTouchPoints, Qk.siteUsed, (0, Yk.getWebGpuSupported)());
      return [`os ${Gk} ${Lk}; user agent's ${null!==(kk=Ek.os.name)&&void 0!==kk?kk:"?"} ${null!==(Rk=Ek.os.version)&&void 0!==Rk?Rk:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Yk.getPlatformType)()}`, `browser ${null!==(jk=Ek.browser.name)&&void 0!==jk?jk:"?"} ${null!==(wk=Ek.browser.version)&&void 0!==wk?wk:"?"}, engine ${null!==(Tk=Ek.engine.name)&&void 0!==Tk?Tk:"?"} ${null!==(Ak=Ek.engine.version)&&void 0!==Ak?Ak:"?"}`, `client hints ${"string"===typeof Uk?Uk:(0,yk.d)(Uk)}`, `gpu ${Ck()}`, `client ${rk.r.client} (${rk.r.reason})`, `surface site ${Qk.siteUsed}, subsite ${Qk.subsiteUsed}${Qk.isIframed?", iframed":""}, device surface ${null!==Dk&&void 0!==Dk?Dk:"none"}`]
    }
  },
  10223: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      d: () => Ak,
      f: () => Tk,
      i: () => wk,
      j: () => ck
    });
    var rk = jk(1074);
    const Yk = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Qk = {
        client_hints: "client hints",
        ios_app: "the iOS app's",
        in_app_browser: "the in-app browser's iOS token",
        safari: "Safari's version, which follows iOS",
        user_agent: "user agent",
        frozen_user_agent: "user agent, which may be frozen"
      };

    function wk(kk) {
      if ("ios" === kk.os) return function(kk) {
        if (null !== kk.appIosVersion) return {
          version: kk.appIosVersion,
          source: "ios_app"
        };
        const Rk = (0, rk.f)(kk.userAgent);
        if (null !== Rk) return {
          version: Rk,
          source: "in_app_browser"
        };
        const {
          browser: jk,
          os: Yk
        } = kk.agent;
        if ("Safari" === jk.name && jk.version) return {
          version: jk.version,
          source: "safari"
        };
        const Qk = Yk.version;
        if ("iOS" !== Yk.name || !Qk) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [wk, Tk = 0] = Qk.split(".").map(Number);
        return wk < 18 || 18 === wk && Tk < 6 ? {
          version: Qk,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Qk}, frozen from iOS 26`
        }
      }(kk);
      const Rk = kk.hintsPlatformVersion;
      if (Rk) return {
        version: Rk,
        source: "client_hints"
      };
      const jk = kk.agent.os.version;
      return jk ? {
        version: jk,
        source: Yk.has(jk) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function Tk(kk) {
      const Rk = wk(kk);
      if ("none" === Rk.source) return Rk.why ? `? (${Rk.why})` : "?";
      const jk = "client_hints" === Rk.source && "windows" === kk.os ? `${ck(Rk.version)}, ` : "";
      return `${Rk.version} (${jk}${Qk[Rk.source]})`
    }

    function ck(kk) {
      const Rk = parseInt(kk, 10);
      return Rk >= 13 ? "Windows 11" : Rk >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function yk(kk) {
      var Rk;
      return (null !== (Rk = kk.fullVersionList) && void 0 !== Rk ? Rk : []).filter((kk => {
        let {
          brand: Rk
        } = kk;
        return !/not.a.brand/i.test(Rk)
      }))
    }

    function Uk(kk) {
      var Rk;
      const jk = yk(kk),
        rk = null !== (Rk = jk.find((kk => {
          let {
            brand: Rk
          } = kk;
          return "Chromium" !== Rk
        }))) && void 0 !== Rk ? Rk : jk[0];
      return null !== rk && void 0 !== rk ? rk : null
    }

    function Ak(kk) {
      const Rk = yk(kk).map((kk => {
        let {
          brand: Rk,
          version: jk
        } = kk;
        return `${Rk} ${jk}`
      }));
      return `${kk.platform} ${kk.platformVersion||"?"}, ${Rk.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
    }
  },
  10219: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    let rk = null;

    function Yk() {
      return rk ??= (async () => {
        try {
          const kk = navigator.userAgentData;
          return void 0 === kk ? "none (the browser has none)" : await kk.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (kk) {
          return `failed (${String(kk)})`
        }
      })(), rk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);