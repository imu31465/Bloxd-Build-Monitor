export const id = 365;
export const ids = [365];
export const modules = {
  46388: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      RESET_AFTER_PICK_MS: () => ZO,
      chromiumMajorOf: () => XO,
      pageGpuClass: () => pO,
      resetStaleWebGpuOff: () => CO,
      scheduleWebGpuOffReset: () => UO,
      webGpuOffResetSkip: () => xO
    });
    var TO = MO(383),
      SO = MO(2218),
      HO = MO(897),
      IO = MO(96),
      uO = MO(761),
      kO = MO(732),
      aO = MO(741),
      QO = MO(27),
      LO = MO(720),
      gO = MO(1e3),
      zO = MO(994),
      EO = MO(41373);
    const PO = 134;

    function xO(OO) {
      if (OO.override()) return "override";
      if (OO.heldBack()) return "webgl_holdback";
      const DO = OO.os();
      if ("ios" === DO) return "ios";
      if ("windows" === DO) {
        const DO = OO.chromiumMajor();
        if (null !== DO && DO <= PO) return "win_old_chromium"
      }
      if (!0 === OO.stored(LO.F)) return "intel_gen9";
      const MO = OO.stored(LO.H);
      if (!0 === MO || OO.oldIntelSeen()) return "old_intel";
      const TO = OO.stored(LO.E);
      if ("string" === typeof TO || !0 === TO) return "gpu_class_verdict";
      if (!0 === OO.stored(LO.L)) return "webgl_family";
      const SO = OO.gpuClass();
      if (null === SO) return "unknown";
      if (EO.i.has(SO) || "android_qualcomm" === SO && OO.androidApp()) return "Fk";
      if ("windows_intel_unknown" === SO && !1 !== MO) return "windows_intel_unprobed";
      if ("windows" === DO && ("other" === SO || "windows_amd" === SO)) {
        const DO = OO.gpuNames();
        if (null === DO) return "unknown";
        if ("other" === SO && "qualcomm" === (0, IO.normaliseGpuVendor)(DO.vendor)) return "windows_qualcomm";
        const MO = (0, HO.n)(DO.renderer);
        if ("windows_amd" === SO && void 0 !== MO && EO.e.has(MO)) return "vega_igpu"
      }
      return null
    }

    function XO(OO, DO) {
      const MO = null === DO || void 0 === DO ? void 0 : DO.find((OO => {
        let {
          brand: DO
        } = OO;
        return "Chromium" === DO
      }));
      if (void 0 !== MO) {
        const OO = Number.parseInt(MO.version, 10);
        return Number.isFinite(OO) ? OO : null
      }
      if (/\b(Firefox|FxiOS|Edge)\//.test(OO)) return null;
      const TO = /\bChrome\/(\d+)/.exec(OO);
      return null === TO ? null : Number.parseInt(TO[1], 10)
    }

    function pO() {
      var OO;
      const DO = (0, kO.n)();
      return "windows" === (0, IO.getOperatingSystem)() ? null === DO ? null : (0, HO.u)(DO) : (0, HO.q)(null !== (OO = null === DO || void 0 === DO ? void 0 : DO.vendor) && void 0 !== OO ? OO : "")
    }
    const wO = 2592e6;

    function CO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          override: () => null !== (0, EO.U)(),
          heldBack: () => gO.g,
          os: IO.getOperatingSystem,
          chromiumMajor: () => {
            var OO;
            const DO = null === (OO = navigator.userAgentData) || void 0 === OO ? void 0 : OO.brands;
            return XO(navigator.userAgent, DO)
          },
          stored: OO => QO.g.getItem(OO),
          oldIntelSeen: aO.n,
          gpuClass: pO,
          androidApp: () => "mobileAndroid" === uO.siteUsed,
          gpuNames: kO.n
        },
        DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const MO = QO.g.getItem(TO.Hc);
      if (null !== MO) return function(OO, DO) {
        if ("object" !== typeof OO || null === OO) return null;
        const {
          at: MO,
          reset: TO
        } = OO;
        if (!0 !== TO || "number" !== typeof MO || !Number.isFinite(MO) || DO - MO >= wO) return null;
        return `after:${(0,zO.m)(DO-MO)}`
      }(MO, DO);
      const SO = !1 === QO.g.getItem(TO.Bc) && "nostamp" === (0, zO.p)(!1, DO);
      if (SO) {
        let DO;
        try {
          DO = xO(OO)
        } catch {
          DO = "unread"
        }
        if ("unknown" === DO) return DO;
        if (null !== DO) return `skip:${DO}`;
        QO.g.removeItem(TO.Bc), (0, zO.e)()
      }
      const HO = {
        at: DO,
        reset: SO
      };
      return QO.g.setItem(TO.Hc, HO), SO ? "reset" : null
    }
    const ZO = 2e4;
    let KO = !1;

    function UO() {
      KO || (KO = !0, setTimeout((() => {
        try {
          const OO = CO();
          null !== OO && (0, SO.e)({
            id: "device.webgpu_off_reset",
            value: OO
          })
        } catch (OO) {
          console.error("The WebGPU setting's off reset failed", OO)
        }
      }), ZO))
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);