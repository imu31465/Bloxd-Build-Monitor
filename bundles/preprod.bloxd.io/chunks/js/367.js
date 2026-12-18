export const id = 367;
export const ids = [367];
export const modules = {
  46159: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      RESET_AFTER_PICK_MS: () => Se,
      WEBGPU_OFF_RESET_SKIP_VALUES: () => he,
      chromiumMajorOf: () => Xe,
      pageGpuClass: () => de,
      resetStaleWebGpuOff: () => Fe,
      scheduleWebGpuOffReset: () => je,
      webGpuOffResetSkip: () => He
    });
    var Me = Ne(449),
      qe = Ne(2308),
      ye = Ne(957),
      Ye = Ne(99),
      te = Ne(846),
      le = Ne(818),
      se = Ne(822),
      Qe = Ne(37),
      xe = Ne(806),
      Re = Ne(1053),
      Le = Ne(1051),
      me = Ne(41311);
    const he = {
        override: "skip:override",
        webgl_holdback: "skip:webgl_holdback",
        ios: "skip:ios",
        win_old_chromium: "skip:win_old_chromium",
        intel_gen9: "skip:intel_gen9",
        old_intel: "skip:old_intel",
        gpu_class_verdict: "skip:gpu_class_verdict",
        webgl_family: "skip:webgl_family",
        gs: "skip:gpu_class",
        windows_intel_unprobed: "skip:windows_intel_unprobed",
        windows_qualcomm: "skip:windows_qualcomm",
        vega_igpu: "skip:vega_igpu",
        unread: "skip:unread"
      },
      ue = 134;

    function He(ee) {
      if (ee.override()) return "override";
      if (ee.heldBack()) return "webgl_holdback";
      const Pe = ee.os();
      if ("ios" === Pe) return "ios";
      if ("windows" === Pe) {
        const Pe = ee.chromiumMajor();
        if (null !== Pe && Pe <= ue) return "win_old_chromium"
      }
      if (!0 === ee.stored(xe.K)) return "intel_gen9";
      const Ne = ee.stored(xe.N);
      if (!0 === Ne || ee.oldIntelSeen()) return "old_intel";
      const Me = ee.stored(xe.I);
      if ("string" === typeof Me || !0 === Me) return "gpu_class_verdict";
      if (!0 === ee.stored(xe.T)) return "webgl_family";
      const qe = ee.gpuClass();
      if (null === qe) return "unknown";
      if (me.h.has(qe) || "android_qualcomm" === qe && ee.androidApp()) return "gs";
      if ("windows_intel_unknown" === qe && !1 !== Ne) return "windows_intel_unprobed";
      if ("windows" === Pe && ("other" === qe || "windows_amd" === qe)) {
        const Pe = ee.gpuNames();
        if (null === Pe) return "unknown";
        if ("other" === qe && "qualcomm" === (0, Ye.normaliseGpuVendor)(Pe.vendor)) return "windows_qualcomm";
        const Ne = (0, ye.m)(Pe.renderer);
        if ("windows_amd" === qe && void 0 !== Ne && me.d.has(Ne)) return "vega_igpu"
      }
      return null
    }

    function Xe(ee, Pe) {
      const Ne = null === Pe || void 0 === Pe ? void 0 : Pe.find((ee => {
        let {
          brand: Pe
        } = ee;
        return "Chromium" === Pe
      }));
      if (void 0 !== Ne) {
        const ee = Number.parseInt(Ne.version, 10);
        return Number.isFinite(ee) ? ee : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(ee)) return null;
      const Me = /\bChrome\/(\d+)/.exec(ee);
      return null === Me ? null : Number.parseInt(Me[1], 10)
    }

    function de() {
      var ee;
      const Pe = (0, le.n)();
      return "windows" === (0, Ye.getOperatingSystem)() ? null === Pe ? null : (0, ye.t)(Pe) : (0, ye.p)(null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.vendor) && void 0 !== ee ? ee : "")
    }
    const Ve = 2592e6;

    function Fe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, me.M)(),
          heldBack: () => Re.d,
          os: Ye.getOperatingSystem,
          chromiumMajor: () => {
            var ee;
            const Pe = null === (ee = navigator.userAgentData) || void 0 === ee ? void 0 : ee.brands;
            return Xe(navigator.userAgent, Pe)
          },
          stored: ee => Qe.k.getItem(ee),
          oldIntelSeen: se.q,
          gpuClass: de,
          androidApp: () => "mobileAndroid" === te.siteUsed,
          gpuNames: le.n
        },
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Ne = Qe.k.getItem(Me.nc);
      if (null !== Ne) return function(ee, Pe) {
        if ("object" !== typeof ee || null === ee) return null;
        const {
          at: Ne,
          reset: Me
        } = ee;
        if (!0 !== Me || "number" !== typeof Ne || !Number.isFinite(Ne) || Pe - Ne >= Ve) return null;
        return `after:${(0,Le.g)(Pe-Ne)}`
      }(Ne, Pe);
      const qe = !1 === Qe.k.getItem(Me.jc) && "nostamp" === (0, Le.j)(!1, Pe);
      if (qe) {
        let Pe;
        try {
          Pe = He(ee)
        } catch {
          Pe = "unread"
        }
        if ("unknown" === Pe) return Pe;
        if (null !== Pe) return he[Pe];
        Qe.k.removeItem(Me.jc), (0, Le.c)()
      }
      const ye = {
        at: Pe,
        reset: qe
      };
      return Qe.k.setItem(Me.nc, ye), qe ? "reset" : null
    }
    const Se = 2e4;
    let Ze = !1;

    function je() {
      Ze || (Ze = !0, setTimeout((() => {
        try {
          const ee = Fe();
          null !== ee && (0, qe.h)({
            id: "device.webgpu_off_reset",
            value: ee
          })
        } catch (ee) {
          console.error("The WebGPU setting's off reset failed", ee)
        }
      }), Se))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);