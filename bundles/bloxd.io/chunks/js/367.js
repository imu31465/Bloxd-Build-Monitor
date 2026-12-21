export const id = 367;
export const ids = [367];
export const modules = {
  46319: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      RESET_AFTER_PICK_MS: () => Sk,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => Lk,
      chromiumMajorOf: () => Bk,
      pageGpuClass: () => Ik,
      resetStaleWebGpuOff: () => lk,
      scheduleWebGpuOffReset: () => nk,
      webGpuOffResetSkip: () => bk
    });
    var rk = jk(460),
      Yk = jk(2287),
      Qk = jk(972),
      wk = jk(117),
      Tk = jk(835),
      ck = jk(803),
      yk = jk(810),
      Uk = jk(39),
      Ak = jk(798),
      Ck = jk(1066),
      Ek = jk(1060),
      Gk = jk(41557);
    const Lk = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        ty: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      Dk = 134;

    function bk(kk) {
      if (kk.override()) return "override";
      if (kk.heldBack()) return "webgl_holdback";
      const Rk = kk.os();
      if ("ios" === Rk) return "ios";
      if ("windows" === Rk) {
        const Rk = kk.chromiumMajor();
        if (null !== Rk && Rk <= Dk) return "win_old_chromium"
      }
      if (!0 === kk.stored(Ak.R)) return "intel_gen9";
      const jk = kk.stored(Ak.S);
      if (!0 === jk || kk.oldIntelSeen()) return "old_intel";
      const rk = kk.stored(Ak.Q);
      if ("string" === typeof rk || !0 === rk) return "gpu_class_verdict";
      if (!0 === kk.stored(Ak.X)) return "webgl_family";
      const Yk = kk.gpuClass();
      if (null === Yk) return "unknown";
      if (Gk.i.has(Yk) || "android_qualcomm" === Yk && kk.androidApp()) return "ty";
      if ("windows_intel_unknown" === Yk && !1 !== jk) return "windows_intel_unprobed";
      if ("windows" === Rk && ("other" === Yk || "windows_amd" === Yk)) {
        const Rk = kk.gpuNames();
        if (null === Rk) return "unknown";
        if ("other" === Yk && "qualcomm" === (0, wk.normaliseGpuVendor)(Rk.vendor)) return "windows_qualcomm";
        const jk = (0, Qk.m)(Rk.renderer);
        if ("windows_amd" === Yk && void 0 !== jk && Gk.f.has(jk)) return "vega_igpu"
      }
      return null
    }

    function Bk(kk, Rk) {
      const jk = null === Rk || void 0 === Rk ? void 0 : Rk.find((kk => {
        let {
          brand: Rk
        } = kk;
        return "Chromium" === Rk
      }));
      if (void 0 !== jk) {
        const kk = Number.parseInt(jk.version, 10);
        return Number.isFinite(kk) ? kk : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(kk)) return null;
      const rk = /\bChrome\/(\d+)/.exec(kk);
      return null === rk ? null : Number.parseInt(rk[1], 10)
    }

    function Ik() {
      var kk;
      const Rk = (0, ck.p)();
      return "windows" === (0, wk.getOperatingSystem)() ? null === Rk ? null : (0, Qk.t)(Rk) : (0, Qk.p)(null !== (kk = null === Rk || void 0 === Rk ? void 0 : Rk.vendor) && void 0 !== kk ? kk : "")
    }
    const dk = 2592e6;

    function lk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, Gk.X)(),
          heldBack: () => Ck.e,
          os: wk.getOperatingSystem,
          chromiumMajor: () => {
            var kk;
            const Rk = null === (kk = navigator.userAgentData) || void 0 === kk ? void 0 : kk.brands;
            return Bk(navigator.userAgent, Rk)
          },
          stored: kk => Uk.k.getItem(kk),
          oldIntelSeen: yk.t,
          gpuClass: Ik,
          androidApp: () => "mobileAndroid" === Tk.siteUsed,
          gpuNames: ck.p
        },
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const jk = Uk.k.getItem(rk.Bc);
      if (null !== jk) return function(kk, Rk) {
        if ("object" !== typeof kk || null === kk) return null;
        const {
          at: jk,
          reset: rk
        } = kk;
        if (!0 !== rk || "number" !== typeof jk || !Number.isFinite(jk) || Rk - jk >= dk) return null;
        return `after:${(0,Ek.h)(Rk-jk)}`
      }(jk, Rk);
      const Yk = !1 === Uk.k.getItem(rk.wc) && "nostamp" === (0, Ek.k)(!1, Rk);
      if (Yk) {
        let Rk;
        try {
          Rk = bk(kk)
        } catch {
          Rk = "unread"
        }
        if ("unknown" === Rk) return Rk;
        if (null !== Rk) return Lk[Rk];
        Uk.k.removeItem(rk.wc), (0, Ek.b)()
      }
      const Qk = {
        at: Rk,
        reset: Yk
      };
      return Uk.k.setItem(rk.Bc, Qk), Yk ? "reset" : null
    }
    const Sk = 2e4;
    let qk = !1;

    function nk() {
      qk || (qk = !0, setTimeout((() => {
        try {
          const kk = lk();
          null !== kk && (0, Yk.c)({
            id: "device.webgpu_off_reset",
            value: kk
          })
        } catch (kk) {
          console.error("The WebGPU setting's off reset failed", kk)
        }
      }), Sk))
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);