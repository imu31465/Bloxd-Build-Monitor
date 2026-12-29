export const id = 356;
export const ids = [356];
export const modules = {
  45969: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      RESET_AFTER_PICK_MS: () => lk,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => Pk,
      chromiumMajorOf: () => Ak,
      pageGpuClass: () => yk,
      resetStaleWebGpuOff: () => Rk,
      scheduleWebGpuOffReset: () => nk,
      webGpuOffResetSkip: () => ck
    });
    var Xk = Ck(447),
      Sk = Ck(2367),
      Tk = Ck(937),
      wk = Ck(116),
      ik = Ck(814),
      Gk = Ck(782),
      Vk = Ck(791),
      Yk = Ck(34),
      dk = Ck(775),
      uk = Ck(6649),
      Kk = Ck(1062),
      Qk = Ck(1053),
      Jk = Ck(42435);
    const Pk = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        xY: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      xk = 134;

    function ck(kk) {
      if (kk.override()) return "override";
      if (kk.heldBack()) return "webgl_holdback";
      const ek = kk.os();
      if ("ios" === ek) return "ios";
      if ("windows" === ek) {
        const ek = kk.chromiumMajor();
        if (null !== ek && ek <= xk) return "win_old_chromium"
      }
      if (!0 === kk.stored(dk.K)) return "intel_gen9";
      const Ck = kk.stored(dk.N);
      if (!0 === Ck || kk.oldIntelSeen()) return "old_intel";
      const Xk = kk.stored(dk.I);
      if ("string" === typeof Xk || !0 === Xk) return "gpu_class_verdict";
      if (!0 === kk.stored(dk.R)) return "webgl_family";
      const Sk = kk.gpuClass();
      if (null === Sk) return "unknown";
      if (Jk.i.has(Sk) || "android_qualcomm" === Sk && kk.androidApp()) return "xY";
      if ("windows_intel_unknown" === Sk && !1 !== Ck) return "windows_intel_unprobed";
      if ("windows" === ek && ("other" === Sk || "windows_amd" === Sk)) {
        const ek = kk.gpuNames();
        if (null === ek) return "unknown";
        if ("other" === Sk && "qualcomm" === (0, wk.normaliseGpuVendor)(ek.vendor)) return "windows_qualcomm";
        const Ck = (0, Tk.o)(ek.renderer);
        if ("windows_amd" === Sk && void 0 !== Ck && uk.b.has(Ck)) return "vega_igpu"
      }
      return null
    }

    function Ak(kk, ek) {
      const Ck = null === ek || void 0 === ek ? void 0 : ek.find((kk => {
        let {
          brand: ek
        } = kk;
        return "Chromium" === ek
      }));
      if (void 0 !== Ck) {
        const kk = Number.parseInt(Ck.version, 10);
        return Number.isFinite(kk) ? kk : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(kk)) return null;
      const Xk = /\bChrome\/(\d+)/.exec(kk);
      return null === Xk ? null : Number.parseInt(Xk[1], 10)
    }

    function yk() {
      var kk;
      const ek = (0, Gk.o)();
      return "windows" === (0, wk.getOperatingSystem)() ? null === ek ? null : (0, Tk.v)(ek) : (0, Tk.r)(null !== (kk = null === ek || void 0 === ek ? void 0 : ek.vendor) && void 0 !== kk ? kk : "")
    }
    const Uk = 2592e6;

    function Rk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, Jk._)(),
          heldBack: () => Kk.f,
          os: wk.getOperatingSystem,
          chromiumMajor: () => {
            var kk;
            const ek = null === (kk = navigator.userAgentData) || void 0 === kk ? void 0 : kk.brands;
            return Ak(navigator.userAgent, ek)
          },
          stored: kk => Yk.f.getItem(kk),
          oldIntelSeen: Vk.w,
          gpuClass: yk,
          androidApp: () => "mobileAndroid" === ik.siteUsed,
          gpuNames: Gk.o
        },
        ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Ck = Yk.f.getItem(Xk.Uc);
      if (null !== Ck) return function(kk, ek) {
        if ("object" !== typeof kk || null === kk) return null;
        const {
          at: Ck,
          reset: Xk
        } = kk;
        if (!0 !== Xk || "number" !== typeof Ck || !Number.isFinite(Ck) || ek - Ck >= Uk) return null;
        return `after:${(0,Qk.j)(ek-Ck)}`
      }(Ck, ek);
      const Sk = !1 === Yk.f.getItem(Xk.Qc) && "nostamp" === (0, Qk.k)(!1, ek);
      if (Sk) {
        let ek;
        try {
          ek = ck(kk)
        } catch {
          ek = "unread"
        }
        if ("unknown" === ek) return ek;
        if (null !== ek) return Pk[ek];
        Yk.f.removeItem(Xk.Qc), (0, Qk.e)()
      }
      const Tk = {
        at: ek,
        reset: Sk
      };
      return Yk.f.setItem(Xk.Uc, Tk), Sk ? "reset" : null
    }
    const lk = 2e4;
    let pk = !1;

    function nk() {
      pk || (pk = !0, setTimeout((() => {
        try {
          const kk = Rk();
          null !== kk && (0, Sk.f)({
            id: "device.webgpu_off_reset",
            value: kk
          })
        } catch (kk) {
          console.error("The WebGPU setting's off reset failed", kk)
        }
      }), lk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);