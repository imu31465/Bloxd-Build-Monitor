export const id = 365;
export const ids = [365];
export const modules = {
  46676: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      RESET_AFTER_PICK_MS: () => DU,
      chromiumMajorOf: () => zU,
      pageGpuClass: () => fU,
      resetStaleWebGpuOff: () => HU,
      scheduleWebGpuOffReset: () => LU,
      webGpuOffResetSkip: () => aU
    });
    var nU = eU(460),
      FU = eU(2323),
      OU = eU(974),
      pU = eU(113),
      KU = eU(858),
      TU = eU(837),
      wU = eU(839),
      qU = eU(32),
      uU = eU(823),
      AU = eU(1070),
      lU = eU(1061),
      JU = eU(41807);
    const WU = 134;

    function aU(UU) {
      if (UU.override()) return "override";
      if (UU.heldBack()) return "webgl_holdback";
      const jU = UU.os();
      if ("ios" === jU) return "ios";
      if ("windows" === jU) {
        const jU = UU.chromiumMajor();
        if (null !== jU && jU <= WU) return "win_old_chromium"
      }
      if (!0 === UU.stored(uU.T)) return "intel_gen9";
      const eU = UU.stored(uU.V);
      if (!0 === eU || UU.oldIntelSeen()) return "old_intel";
      const nU = UU.stored(uU.R);
      if ("string" === typeof nU || !0 === nU) return "gpu_class_verdict";
      if (!0 === UU.stored(uU.X)) return "webgl_family";
      const FU = UU.gpuClass();
      if (null === FU) return "unknown";
      if (JU.g.has(FU) || "android_qualcomm" === FU && UU.androidApp()) return "PT";
      if ("windows_intel_unknown" === FU && !1 !== eU) return "windows_intel_unprobed";
      if ("windows" === jU && ("other" === FU || "windows_amd" === FU)) {
        const jU = UU.gpuNames();
        if (null === jU) return "unknown";
        if ("other" === FU && "qualcomm" === (0, pU.normaliseGpuVendor)(jU.vendor)) return "windows_qualcomm";
        const eU = (0, OU.l)(jU.renderer);
        if ("windows_amd" === FU && void 0 !== eU && JU.f.has(eU)) return "vega_igpu"
      }
      return null
    }

    function zU(UU, jU) {
      const eU = null === jU || void 0 === jU ? void 0 : jU.find((UU => {
        let {
          brand: jU
        } = UU;
        return "Chromium" === jU
      }));
      if (void 0 !== eU) {
        const UU = Number.parseInt(eU.version, 10);
        return Number.isFinite(UU) ? UU : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(UU)) return null;
      const nU = /\bChrome\/(\d+)/.exec(UU);
      return null === nU ? null : Number.parseInt(nU[1], 10)
    }

    function fU() {
      var UU;
      const jU = (0, TU.h)();
      return "windows" === (0, pU.getOperatingSystem)() ? null === jU ? null : (0, OU.p)(jU) : (0, OU.o)(null !== (UU = null === jU || void 0 === jU ? void 0 : jU.vendor) && void 0 !== UU ? UU : "")
    }
    const tU = 2592e6;

    function HU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, JU._)(),
          heldBack: () => AU.e,
          os: pU.getOperatingSystem,
          chromiumMajor: () => {
            var UU;
            const jU = null === (UU = navigator.userAgentData) || void 0 === UU ? void 0 : UU.brands;
            return zU(navigator.userAgent, jU)
          },
          stored: UU => qU.g.getItem(UU),
          oldIntelSeen: wU.w,
          gpuClass: fU,
          androidApp: () => "mobileAndroid" === KU.siteUsed,
          gpuNames: TU.h
        },
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const eU = qU.g.getItem(nU.Bc);
      if (null !== eU) return function(UU, jU) {
        if ("object" !== typeof UU || null === UU) return null;
        const {
          at: eU,
          reset: nU
        } = UU;
        if (!0 !== nU || "number" !== typeof eU || !Number.isFinite(eU) || jU - eU >= tU) return null;
        return `after:${(0,lU.l)(jU-eU)}`
      }(eU, jU);
      const FU = !1 === qU.g.getItem(nU.wc) && "nostamp" === (0, lU.n)(!1, jU);
      if (FU) {
        let jU;
        try {
          jU = aU(UU)
        } catch {
          jU = "unread"
        }
        if ("unknown" === jU) return jU;
        if (null !== jU) return `skip:${jU}`;
        qU.g.removeItem(nU.wc), (0, lU.e)()
      }
      const OU = {
        at: jU,
        reset: FU
      };
      return qU.g.setItem(nU.Bc, OU), FU ? "reset" : null
    }
    const DU = 2e4;
    let RU = !1;

    function LU() {
      RU || (RU = !0, setTimeout((() => {
        try {
          const UU = HU();
          null !== UU && (0, FU.e)({
            id: "device.webgpu_off_reset",
            value: UU
          })
        } catch (UU) {
          console.error("The WebGPU setting's off reset failed", UU)
        }
      }), DU))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);