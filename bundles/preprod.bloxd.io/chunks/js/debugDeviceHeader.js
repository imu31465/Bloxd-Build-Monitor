export const id = 38;
export const ids = [38];
export const modules = {
  14312: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      clientHintsRead: () => dk,
      debugDeviceLines: () => Kk
    });
    var Xk = Ck(2607),
      Sk = Ck(116),
      Tk = Ck(814),
      wk = Ck(782),
      ik = Ck(14320),
      Gk = Ck(1086),
      Vk = Ck(14322);
    let Yk = "pending";
    const dk = (0, ik.c)().then((kk => {
      Yk = kk
    }));

    function uk() {
      const kk = (0, wk.A)(),
        ek = null !== kk && void 0 !== kk ? kk : (0, wk.o)(),
        Ck = (0, wk.l)();
      return [ek ? `webgl ${ek.vendor} / ${ek.renderer} (${kk?"the renderer's context":"a probe"})` : "webgl ?", Ck ? `webgpu adapter ${Ck.vendor||"?"}/${Ck.architecture||"?"}` : "webgpu adapter ?"].join("; ")
    }

    function Kk() {
      var kk, ek, Ck, wk, ik, dk;
      const Kk = (0, Sk.getUserAgentDetails)(),
        Qk = (0, Sk.getOperatingSystem)(),
        Jk = (0, Vk.i)({
          os: Qk,
          userAgent: navigator.userAgent,
          agent: Kk,
          appIosVersion: Gk.o,
          hintsPlatformVersion: "string" === typeof Yk ? void 0 : Yk.platformVersion
        }),
        Pk = (0, Xk.m)(navigator.platform, navigator.maxTouchPoints, Tk.siteUsed, (0, Sk.getWebGpuSupported)());
      return [`os ${Qk} ${Jk}; user agent's ${null!==(kk=Kk.os.name)&&void 0!==kk?kk:"?"} ${null!==(ek=Kk.os.version)&&void 0!==ek?ek:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Sk.getPlatformType)()}`, `browser ${null!==(Ck=Kk.browser.name)&&void 0!==Ck?Ck:"?"} ${null!==(wk=Kk.browser.version)&&void 0!==wk?wk:"?"}, engine ${null!==(ik=Kk.engine.name)&&void 0!==ik?ik:"?"} ${null!==(dk=Kk.engine.version)&&void 0!==dk?dk:"?"}`, `client hints ${"string"===typeof Yk?Yk:(0,Vk.g)(Yk)}`, `gpu ${uk()}`, `client ${Xk.l.client} (${Xk.l.reason})`, `surface site ${Tk.siteUsed}, subsite ${Tk.subsiteUsed}${Tk.isIframed?", iframed":""}, device surface ${null!==Pk&&void 0!==Pk?Pk:"none"}`]
    }
  },
  14322: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk,
      g: () => dk,
      i: () => ik,
      m: () => wk,
      o: () => Gk
    });
    var Xk = Ck(1075);
    const Sk = new Set(["NT 10.0", "10", "10.15.7", "10.15"]),
      Tk = {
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
        const ek = (0, Xk.e)(kk.userAgent);
        if (null !== ek) return {
          version: ek,
          source: "in_app_browser"
        };
        const {
          browser: Ck,
          os: Sk
        } = kk.agent;
        if ("Safari" === Ck.name && Ck.version) return {
          version: Ck.version,
          source: "safari"
        };
        const Tk = Sk.version;
        if ("iOS" !== Sk.name || !Tk) return {
          source: "none",
          why: "a desktop user agent"
        };
        const [wk, ik = 0] = Tk.split(".").map(Number);
        return wk < 18 || 18 === wk && ik < 6 ? {
          version: Tk,
          source: "user_agent"
        } : {
          source: "none",
          why: `the user agent says ${Tk}, frozen from iOS 26`
        }
      }(kk);
      const ek = kk.hintsPlatformVersion;
      if (ek) return {
        version: ek,
        source: "client_hints"
      };
      const Ck = kk.agent.os.version;
      return Ck ? {
        version: Ck,
        source: Sk.has(Ck) ? "frozen_user_agent" : "user_agent"
      } : {
        source: "none"
      }
    }

    function ik(kk) {
      const ek = wk(kk);
      if ("none" === ek.source) return ek.why ? `? (${ek.why})` : "?";
      const Ck = "client_hints" === ek.source && "windows" === kk.os ? `${Gk(ek.version)}, ` : "";
      return `${ek.version} (${Ck}${Tk[ek.source]})`
    }

    function Gk(kk) {
      const ek = parseInt(kk, 10);
      return ek >= 13 ? "Windows 11" : ek >= 1 ? "Windows 10" : "Windows 8.1 or older"
    }

    function Vk(kk) {
      var ek;
      return (null !== (ek = kk.fullVersionList) && void 0 !== ek ? ek : []).filter((kk => {
        let {
          brand: ek
        } = kk;
        return !/not.a.brand/i.test(ek)
      }))
    }

    function Yk(kk) {
      var ek;
      const Ck = Vk(kk),
        Xk = null !== (ek = Ck.find((kk => {
          let {
            brand: ek
          } = kk;
          return "Chromium" !== ek
        }))) && void 0 !== ek ? ek : Ck[0];
      return null !== Xk && void 0 !== Xk ? Xk : null
    }

    function dk(kk) {
      const ek = Vk(kk).map((kk => {
        let {
          brand: ek,
          version: Ck
        } = kk;
        return `${ek} ${Ck}`
      }));
      return `${kk.platform} ${kk.platformVersion||"?"}, ${ek.join(", ")||"?"}, ${kk.architecture||"?"} ${kk.bitness||"?"}-bit, model ${kk.model||"?"}, mobile ${kk.mobile}`
    }
  },
  14320: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    let Xk = null;

    function Sk() {
      return Xk ??= (async () => {
        try {
          const kk = navigator.userAgentData;
          return void 0 === kk ? "none (the browser has none)" : await kk.getHighEntropyValues(["platformVersion", "fullVersionList", "architecture", "bitness", "model"])
        } catch (kk) {
          return `failed (${String(kk)})`
        }
      })(), Xk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);