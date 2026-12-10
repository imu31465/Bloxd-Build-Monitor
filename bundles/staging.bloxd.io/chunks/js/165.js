export const id = 165;
export const ids = [165];
export const modules = {
  37238: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      f: () => uN
    });
    var tN = eN(921),
      ON = eN(812),
      VN = eN(37240);

    function uN() {
      var NN, nN, eN;
      return null !== (NN = (0, tN.o)(null !== (nN = null === (eN = (0, ON.m)()) || void 0 === eN ? void 0 : eN.renderer) && void 0 !== nN ? nN : null, (0, ON.k)())) && void 0 !== NN ? NN : "unknown"
    }

    function KN(NN, nN, eN, tN, ON) {
      const uN = null === nN ? "untimed" : `${Math.round(nN)} ms`;
      return `frames stalled, ${eN}, gpu ${(0,VN.b)(ON)}, blocking ${uN}, drawn ${Math.round(NN)} ms apart, timers ${tN.timers}, timer gap ${Math.round(tN.longestGapMs)} ms`
    }
  },
  40104: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(11792),
      ON = eN(8963),
      VN = eN(40110);
    const uN = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      KN = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function HN(NN, nN) {
      if (NN instanceof ON.f) return {
        at: uN[nN],
        code: 0
      };
      const eN = (0, tN.j)(NN),
        HN = "number" === typeof eN ? eN : 0;
      return null !== (0, VN.i)(HN).name ? {
        at: "refused",
        code: HN
      } : {
        at: KN[nN],
        code: HN
      }
    }
  },
  11792: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => HN,
      j: () => uN,
      m: () => fN,
      q: () => rN,
      s: () => LN,
      u: () => dN
    });
    var tN = eN(888),
      ON = eN(6586);

    function VN(NN) {
      return uN(NN) === tN.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function uN(NN) {
      return "object" === typeof NN && null !== NN ? NN.code : void 0
    }
    const KN = new Set([tN.b.failedConnectionArgs.code, tN.b.failedConnectionArgs2.code, tN.b.failedConnectionArgs4.code, tN.b.failedConnectionArgs5.code]);

    function HN(NN) {
      return "refused" === (null === NN || void 0 === NN ? void 0 : NN.at) && KN.has(NN.code)
    }
    let FN = 0;

    function fN() {
      return FN++, 1 === FN ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function rN(NN) {
      var nN;
      return null !== (nN = Object.keys(ON.c).find((nN => ON.c[nN] === NN))) && void 0 !== nN ? nN : null
    }

    function dN(NN) {
      return "notWhitelisted" === NN ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LN = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  37240: (NN, nN, eN) => {
    function tN(NN) {
      return String(NN).replace(/\d/g, (NN => String.fromCharCode(97 + Number(NN))))
    }
    eN.d(nN, {
      b: () => tN
    })
  },
  40077: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      f: () => uN
    });
    var tN = eN(40066);
    const ON = ["boot", "core_ready", "joined"];
    class VN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.gap = NN, this.frames = nN, this.onOver = eN, this.startMs = null, this.step = "boot", this.stepAtMs = 0, this.visibleFromMs = null, this.visibleMs = 0, this.stepVisibleMs = 0, this.hides = 0, this.frameId = null, this.over = !1, this.onFrame = () => {
          this.frameId = null, this.open && null !== this.visibleFromMs && (this.gap.animationFrame(), this.frameId = this.frames.request(this.onFrame))
        }
      }
      get open() {
        return null !== this.startMs && !this.over
      }
      start(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
        return null === this.startMs && !this.over && (this.startMs = NN, this.step = eN, this.stepAtMs = NN, nN || this.show(NN), !0)
      }
      reach(NN, nN) {
        !this.open || ON.indexOf(NN) <= ON.indexOf(this.step) || (this.step = NN, this.stepAtMs = nN, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(nN - this.visibleFromMs, 0), this.visibleFromMs = nN, this.gap.restart(nN)))
      }
      pageShown(NN) {
        this.open && null === this.visibleFromMs && this.show(NN)
      }
      done() {
        this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
      }
      end(NN, nN) {
        var eN, tN, ON, VN;
        const uN = this.startMs;
        if (null === uN || this.over) return null;
        const KN = null === this.visibleFromMs ? 0 : Math.max(nN - this.visibleFromMs, 0);
        if (this.visibleMs + KN < 2e3) return "hidden" !== NN ? this.done() : null !== this.visibleFromMs && (this.hide(nN), this.hides++), null;
        const HN = null === this.visibleFromMs ? null : this.gap.seen(nN),
          FN = {
            end: NN,
            step: this.step,
            stepVisibleMs: this.stepVisibleMs + KN,
            visibleMs: this.visibleMs + KN,
            waitedMs: Math.max(nN - uN, 0),
            stepWaitedMs: Math.max(nN - this.stepAtMs, 0),
            hides: this.hides,
            page: null === HN ? "" : this.gap.words(!1, nN),
            seenMs: null !== (eN = null === HN || void 0 === HN ? void 0 : HN.spanMs) && void 0 !== eN ? eN : 0,
            rafs: null !== (tN = null === HN || void 0 === HN ? void 0 : HN.rafs) && void 0 !== tN ? tN : 0,
            timers: null !== (ON = null === HN || void 0 === HN ? void 0 : HN.timers) && void 0 !== ON ? ON : 0,
            timerGapMs: null !== (VN = null === HN || void 0 === HN ? void 0 : HN.longestGapMs) && void 0 !== VN ? VN : 0
          };
        return this.done(), FN
      }
      show(NN) {
        this.visibleFromMs = NN, this.gap.restart(NN), this.frameId ??= this.frames.request(this.onFrame)
      }
      hide(NN) {
        if (null === this.visibleFromMs) return;
        const nN = Math.max(NN - this.visibleFromMs, 0);
        this.visibleMs += nN, this.stepVisibleMs += nN, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
      }
      stopFrames() {
        null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
      }
    }

    function uN(NN, nN) {
      const eN = [
        ["", `boot unshown, ${NN.step}, ended ${NN.end}`], ...nN.matchmaking ? [
          [", ", "matchmaking"]
        ] : [], ...nN.pack ? [
          [", ", "pack"]
        ] : [], ..."none" === nN.videoAd ? [] : [
          [", ", `ad:${nN.videoAd}`]
        ],
        [", ", `step visible ${(0,tN.k)(NN.stepVisibleMs)}`],
        [", ", `visible ${(0,tN.k)(NN.visibleMs)}`], ...NN.page.split(" ").filter((NN => "" !== NN)).map(((NN, nN) => [0 === nN ? ", " : " ", NN])), [", ", `waited ${(0,tN.k)(NN.waitedMs)}`], ...NN.hides > 0 ? [
          [", ", "hid"]
        ] : []
      ];
      return (0, tN.i)(eN)
    }
  },
  40110: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      i: () => FN,
      m: () => KN,
      q: () => VN
    });
    var tN = eN(888),
      ON = eN(3207);

    function VN(NN) {
      const nN = NN.endsWith(tN.f);
      return {
        text: (nN ? NN.slice(0, -tN.f.length) : NN) || null,
        dropsCache: nN
      }
    }
    const uN = "Either your internet isn't working or this is a bug.";

    function KN(NN, nN) {
      const eN = FN(NN);
      return null !== eN.name && "" === tN.b[eN.name].text && null !== nN ? nN : eN.reason
    }
    const HN = "You were removed from the game.";

    function FN(NN) {
      var nN;
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const VN = null !== (nN = Object.keys(tN.b).find((nN => tN.b[nN].code === NN))) && void 0 !== nN ? nN : null;
      if (null === VN) return {
        code: NN,
        name: VN,
        reason: null !== eN && void 0 !== eN ? eN : `${uN}\nCode: ${NN}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: KN,
        canReconnect: FN = !1
      } = tN.b[VN], fN = NN === tN.b.outdatedVersion.code || NN === tN.b.loadRecaptchaError.code;
      return {
        code: NN,
        name: VN,
        reason: "" !== KN ? KN : null !== eN && void 0 !== eN ? eN : NN === tN.b.gameOrPluginKick.code ? HN : `Code: ${NN}`,
        canReconnect: FN,
        automaticallyReconnect: (0, ON.u)(NN),
        requiresRefresh: fN
      }
    }
  },
  40038: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN,
      e: () => fN,
      f: () => uN,
      h: () => ON,
      i: () => KN,
      j: () => FN
    });
    class tN extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function ON(NN) {
      return NN instanceof RangeError && /call stack/i.test(NN.message) || NN instanceof Error && "InternalError" === NN.name && /recursion/i.test(NN.message)
    }
    const VN = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function uN(NN) {
      var nN;
      return NN instanceof WebAssembly.RuntimeError || NN instanceof tN || ON(NN) && VN.test(null !== (nN = NN.stack) && void 0 !== nN ? nN : "")
    }

    function KN(NN, nN) {
      if (uN(NN)) throw NN;
      console.error(nN, NN)
    }

    function HN(NN, nN, eN, ON, VN) {
      if (nN % ON !== 0 || nN + eN > NN.byteLength) throw new tN(`${VN}: ${eN} bytes at ${nN}, ${ON}-aligned, outside ${NN.byteLength} bytes of memory`)
    }

    function FN(NN, nN, eN, tN, ON) {
      return 0 === eN ? null : (HN(nN, eN, tN * NN.BYTES_PER_ELEMENT, NN.BYTES_PER_ELEMENT, ON), new NN(nN, eN, tN))
    }

    function fN(NN, nN, eN, tN, ON) {
      return 0 === nN ? null : (HN(NN, nN, eN, tN, ON), new DataView(NN, nN, eN))
    }
  },
  39927: (NN, nN, eN) => {
    eN.d(nN, {
      $: () => Yn,
      D: () => fn,
      F: () => On,
      H: () => Bn,
      L: () => Ln,
      M: () => rn,
      Q: () => Tn,
      R: () => hn,
      S: () => Dn,
      U: () => Rn,
      V: () => jn,
      X: () => dn,
      _: () => Xn,
      d: () => pn,
      db: () => IN,
      e: () => kn,
      eb: () => bn,
      f: () => sn,
      hb: () => cn,
      j: () => Mn,
      l: () => wn,
      lb: () => SN,
      nb: () => kN,
      o: () => Zn,
      q: () => Cn,
      u: () => yn,
      x: () => Sn,
      z: () => Hn
    });
    var tN = eN(435),
      ON = eN(914),
      VN = eN(921),
      uN = eN(21),
      KN = eN(2892),
      HN = eN(1100),
      FN = eN(6474),
      fN = eN(5272),
      rN = eN(5295),
      dN = eN(125),
      LN = eN(817),
      BN = eN(1017),
      jN = eN(40),
      TN = eN(1010),
      hN = eN(796),
      RN = eN(1047),
      XN = eN(1143),
      YN = eN(984),
      gN = eN(997),
      JN = eN(812),
      iN = eN(804),
      wN = eN(7217),
      ZN = eN(39935),
      bN = eN(1211),
      GN = eN(39941),
      sN = eN(39948),
      cN = eN(39953),
      oN = eN(39959),
      yN = eN(37339),
      CN = eN(39961),
      MN = eN(39963);
    const DN = "bloxd-webgpuOffAfterLoss",
      pN = "context:webgl",
      vN = "probe:threw";

    function IN(NN) {
      return NN.includes("Web page caused context loss and was blocked")
    }

    function SN() {
      const NN = document.createElement("canvas");
      let nN = "";
      NN.addEventListener("webglcontextcreationerror", (NN => {
        nN = NN.statusMessage
      }));
      try {
        var eN, tN;
        null === (eN = NN.getContext("webgl")) || void 0 === eN || null === (tN = eN.getExtension("WEBGL_lose_context")) || void 0 === tN || tN.loseContext()
      } catch (ON) {
        return String(ON)
      }
      return nN
    }

    function kN(NN) {
      let nN;
      try {
        nN = NN.getContext("webgl", {
          powerPreference: JN.d
        })
      } catch {
        nN = null
      }
      if (null === nN) return null;
      let eN = null;
      try {
        const NN = nN.getParameter(nN.MAX_TEXTURE_SIZE);
        eN = "number" === typeof NN && NN > 0 ? NN : null
      } catch {
        eN = null
      }
      try {
        var tN;
        null === (tN = nN.getExtension("WEBGL_lose_context")) || void 0 === tN || tN.loseContext()
      } catch {}
      return eN
    }
    const UN = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function QN() {
      return "ios" === (0, dN.getOperatingSystem)() ? "ios" : "other"
    }
    const lN = "mali_valhall",
      xN = "mali_bifrost",
      aN = "adreno_6",
      PN = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const EN = new Set(["nvidia_pre_turing"]),
      mN = new Set(["intel_gen7_8"]),
      WN = new Set(["intel_gen11"]);
    const zN = new Set(["powervr_rogue"]);

    function qN(NN, nN, eN) {
      if ("android_qualcomm" === NN && nN === aN && "mobileAndroid" === eN) return "adreno6_webgl2";
      if (!UN.has(NN)) return null;
      if ("android_arm" === NN && nN === xN) return "bifrost_webgl2";
      const tN = "windows_intel_low" === NN ? PN.get(nN) : void 0;
      return void 0 !== tN ? tN : "android_arm" === NN && nN === lN && "mobileAndroid" !== eN ? "webgpu_default" : "webgl_default"
    }

    function AN(NN) {
      return function(NN) {
        try {
          return NN()
        } catch {
          return null
        }
      }((() => {
        var nN, eN, tN, uN;
        const KN = null !== (nN = null === (eN = NN.info) || void 0 === eN ? void 0 : eN.vendor) && void 0 !== nN ? nN : "";
        return "windows" === (0, dN.getOperatingSystem)() && "" !== KN && "intel" !== (0, dN.normaliseGpuVendor)(KN) ? null : ((0, dN.seedGpuVendor)(KN), (0, XN.f)() ? "webgl_default" : qN((0, ON.h)(), function(NN, nN, eN) {
          return eN !== xN || "" !== NN && !(0, VN.p)(NN, xN) ? (0, VN.k)(NN, nN) : xN
        }(KN, null !== (tN = null === (uN = NN.info) || void 0 === uN ? void 0 : uN.architecture) && void 0 !== tN ? tN : "", (0, VN.q)()), LN.siteUsed))
      }))
    }

    function Nn() {
      var NN;
      return {
        gpu: null !== (NN = navigator.gpu) && void 0 !== NN ? NN : null,
        webgl2: CN.i,
        webgl1: () => function(NN) {
          let nN, eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZN.d;
          try {
            nN = NN.getContext("webgl")
          } catch {
            nN = null
          }
          if (null === nN) return [pN];
          const tN = [];
          try {
            for (const ON of eN.extensions) null === nN.getExtension(ON) && tN.push(ON);
            for (const [ON, VN] of Object.entries(eN.limits)) {
              const NN = nN[ON],
                eN = "number" === typeof NN ? nN.getParameter(NN) : null;
              ("number" !== typeof eN || eN < VN) && tN.push(`limit:${ON}`)
            }
            const NN = nN.getShaderPrecisionFormat(nN.VERTEX_SHADER, nN.HIGH_FLOAT);
            (null === NN || NN.precision < eN.vertexHighFloatBits) && tN.push("precision:vertex_high_float")
          } catch {
            tN.push(vN)
          }
          try {
            var ON;
            null === (ON = nN.getExtension("WEBGL_lose_context")) || void 0 === ON || ON.loseContext()
          } catch {}
          return tN
        }(document.createElement("canvas")),
        webgl1First: () => en((() => function(NN, nN) {
          if ("chrome_os" !== NN) return !1;
          const eN = nN();
          return null !== eN && zN.has((0, VN.n)(eN.vendor, eN.renderer))
        }((0, dN.getOperatingSystem)(), JN.t))),
        offAfterLoss: NN => en((() => NN ? (0, TN.I)() : uN.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: gN.h,
        firefox148: YN.e,
        oldIntelDriver: NN => en((() => (0, hN.i)(NN))),
        intelGen9: NN => en((() => (0, hN.p)(NN))),
        storeIntelGen9Verdict: NN => {
          jN.h.setItem(hN.E, NN)
        },
        gpuClassWebGlArm: AN,
        storeGpuClassVerdict: NN => {
          jN.h.setItem(hN.D, NN)
        },
        gpuClassOnWebGl: NN => (0, RN.b)(NN),
        webGlDefaultFamily: NN => {
          var nN;
          const eN = (0, VN.k)(NN.vendor, NN.architecture);
          return function(NN, nN) {
            return mN.has(nN) || "chrome_os" === NN && WN.has(nN)
          }(null !== (nN = (0, dN.pageOperatingSystem)()) && void 0 !== nN ? nN : "other", eN)
        },
        storeWebGlDefaultFamilyVerdict: NN => {
          jN.h.setItem(hN.J, NN)
        },
        override: () => nn(),
        claimed: () => {
          const NN = tn((0, HN.i)());
          return "webgpu" === NN && (0, XN.f)() ? null : NN
        },
        webGpuSetting: () => {
          if ((0, XN.f)()) return null;
          const NN = jN.h.getItem(tN.nc);
          return "boolean" === typeof NN ? NN : null
        },
        heldBack: () => RN.e,
        storeHoldbackSpared: NN => {
          jN.h.setItem(hN.B, NN)
        },
        intelGen9OnWebGl: () => RN.g,
        cB: () => en((() => (0, rN.h)(dN.featureFlags.settings.canUseShaderPacks))),
        windows: () => en((() => "windows" === (0, dN.getOperatingSystem)())),
        defaultCompatibility: yN.e
      }
    }

    function nn() {
      let NN = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, KN.n)("render") && "webgl1" === (0, KN.m)("renderer")) return "webgl1";
      const nN = [() => new URLSearchParams(window.location.search).get(fN.e), () => jN.h.getItem(fN.f), () => {
        const nN = localStorage.getItem(DN);
        return null !== nN && NN && localStorage.removeItem(DN), "1" === nN ? "webgl2" : null
      }];
      for (const eN of nN) {
        let NN = null;
        try {
          NN = tn(eN())
        } catch {}
        if (null !== NN) return NN
      }
      return null
    }

    function en(NN) {
      try {
        return NN()
      } catch {
        return !1
      }
    }

    function tn(NN) {
      return "lite" === NN ? "webgpu" : "webgl2" === NN || "babylon" === NN ? "webgl" : null
    }

    function On(NN) {
      return "none" === NN || "compatibility_mode" === NN
    }
    async function Vn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nn();
      const nN = await async function(NN) {
        const nN = Kn(NN),
          {
            source: eN
          } = nN,
          tN = !nN.asked,
          ON = "gpu" in nN && nN.heldBack,
          uN = function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return ON && !On(NN) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: eN
            } : {
              reason: NN,
              adapter: nN,
              source: eN
            }
          };
        if (!("gpu" in nN)) return uN(nN.refused);
        let KN;
        try {
          KN = await (0, bN.k)((0, iN.m)(nN.gpu, {
            compatibility: un(NN, nN)
          }), vn, `requestAdapter didn't settle in ${vn/1e3} s`)
        } catch {
          return uN("adapter_error")
        }
        if ("string" === typeof KN) return uN(KN);
        const {
          adapter: HN,
          compatibility: FN
        } = KN, fN = (0, iN.c)(HN);
        if ((0, iN.j)(HN)) return uN("software_adapter", fN);
        const rN = NN.windows() && function(NN) {
          return EN.has((0, VN.k)(NN.vendor, NN.architecture))
        }(fN);
        if (NN.storeHoldbackSpared(rN), ON && !rN) return uN("webgl_holdback");
        const dN = NN.intelGen9(HN);
        NN.storeIntelGen9Verdict(dN);
        const LN = dN ? null : NN.gpuClassWebGlArm(HN);
        NN.storeGpuClassVerdict(null !== LN && void 0 !== LN && LN);
        const BN = NN.webGlDefaultFamily(fN);
        if (NN.storeWebGlDefaultFamilyVerdict(BN), tN && NN.oldIntelDriver(HN)) return uN("old_intel_driver", fN);
        if ("default" === eN && dN && NN.intelGen9OnWebGl()) return uN("intel_gen9", fN);
        if ("default" === eN && null !== LN && NN.gpuClassOnWebGl(LN)) return uN("gpu_class_webgl", fN);
        if ("default" === eN && BN) return uN("gpu_wasm_arm", fN);
        return uN(FN ? "compatibility_mode" : "none", fN)
      }(NN);
      if (On(nN.reason)) return {
        backend: "webgpu",
        ...nN
      };
      const eN = "webgl1" === NN.override(),
        tN = "not_requested" === nN.reason && ("override" === nN.source || "claim" === nN.source),
        ON = !eN && !tN && NN.webgl1First();
      if (!eN && !ON && NN.webgl2()) return {
        backend: "webgl",
        ...nN
      };
      const uN = NN.webgl1();
      return 0 === uN.length ? {
        backend: "webgl1",
        ...nN
      } : ON && NN.webgl2() ? {
        backend: "webgl",
        ...nN
      } : {
        missing: uN
      }
    }

    function un(NN, nN) {
      let {
        source: eN
      } = nN;
      return "pack" === eN || "claim" === eN ? void 0 : (0, yN.h)(eN, NN.defaultCompatibility)
    }

    function Kn(NN) {
      const nN = NN.override(),
        eN = NN.webGpuSetting(),
        tN = null === nN && !0 !== eN && NN.cB(),
        ON = null !== nN || null !== eN || tN ? null : NN.claimed(),
        VN = null !== nN ? "override" : !0 === eN ? "setting" : tN ? "pack" : !1 === eN ? "setting" : null !== ON ? "claim" : "default",
        uN = function(NN) {
          return "override" === NN || "setting" === NN
        }(VN);
      if ("webgl" === nN || "webgl1" === nN || "webgl" === ON || "setting" === VN && !1 === eN) return {
        source: VN,
        asked: uN,
        refused: "not_requested"
      };
      if (!NN.gpu) return {
        source: VN,
        asked: uN,
        refused: "no_webgpu_api"
      };
      const KN = "default" === VN && NN.heldBack();
      if (KN && !NN.windows()) return {
        source: VN,
        asked: uN,
        refused: "webgl_holdback"
      };
      const HN = uN ? null : function(NN, nN) {
        if (NN.offAfterLoss(nN)) return "off_after_loss";
        if (NN.fewWasmMemories()) return "few_wasm_memories";
        return NN.firefox148() ? "firefox_148" : null
      }(NN, "pack" === VN);
      return null !== HN ? {
        source: VN,
        asked: uN,
        refused: KN ? "webgl_holdback" : HN
      } : {
        source: VN,
        asked: uN,
        heldBack: KN,
        gpu: NN.gpu
      }
    }

    function Hn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...Nn(),
          override: () => nn(!1)
        },
        nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dN.isWebKit,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QN;
      try {
        if (!nN()) return !1;
        const tN = Kn(NN);
        if (!("gpu" in tN) || tN.heldBack) return !1;
        const ON = "default" === tN.source ? qN(eN(), "apple", LN.siteUsed) : null;
        return null === ON || !NN.gpuClassOnWebGl(ON)
      } catch (tN) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", tN), !1
      }
    }
    let Fn = !1;
    async function fn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nn();
      if (null === NN) return null;
      const eN = await Vn(nN);
      return Fn = !("missing" in eN) && "webgpu" === eN.backend && "claim" === eN.source, "missing" in eN ? eN : {
        ...eN,
        load: NN[eN.backend]
      }
    }
    async function rn(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nn().gpu,
        tN = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== NN.backend) return !1;
      const ON = Jn(NN, nN, "indirectDraws", "off", "on");
      if (null !== ON) return ON;
      if (null !== NN.adapter && (0, hN.r)(NN.adapter, tN)) return !0;
      if (null === eN) return !1;
      try {
        var VN;
        const NN = await (0, bN.k)(eN.requestAdapter({
          powerPreference: "low-power"
        }).then((async NN => (null !== NN && await (0, iN.f)(NN), NN))), vn, `the low-power requestAdapter didn't settle in ${vn/1e3} s`);
        return (0, hN.r)(null !== (VN = null === NN || void 0 === NN ? void 0 : NN.info) && void 0 !== VN ? VN : {}, tN)
      } catch (uN) {
        return uN instanceof bN.d
      }
    }

    function dn(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dN.pageOperatingSystem)();
      if ("webgpu" !== NN.backend) return !1;
      const ON = Jn(NN, nN, "terrainFetch", "texture", "storage");
      return null !== ON ? ON : null !== NN.adapter && ((0, hN.n)(NN.adapter, eN) || (0, hN.l)(NN.adapter, tN))
    }

    function Ln(NN, nN) {
      if ("webgpu" !== NN.backend) return !1;
      const eN = Jn(NN, nN, "skyOrder", "early", "last");
      return null !== eN ? eN : null !== NN.adapter && (0, VN.k)(NN.adapter.vendor, NN.adapter.architecture) === lN
    }

    function Bn(NN, nN) {
      if ("webgpu" !== NN.backend) return !1;
      const eN = Jn(NN, nN, "uploadCopies", "off", "on");
      return null !== eN ? eN : null !== NN.adapter && "powervr_rogue" === (0, VN.k)(NN.adapter.vendor, NN.adapter.architecture)
    }

    function jn(NN, nN, eN) {
      if ("webgpu" !== NN.backend) return !1;
      const tN = Jn(NN, nN, "sceneDepth", "off", "on");
      return null !== tN ? tN : null !== NN.adapter && (0, hN.o)(NN.adapter, eN)
    }

    function Tn(NN, nN) {
      return "webgl" === NN.backend ? Jn(NN, nN, "instancedTerrain", "1", "0") : null
    }

    function hn(NN, nN) {
      return "webgl" === NN.backend ? Jn(NN, nN, "lifeformFold", "1", "0") : null
    }

    function Rn(NN, nN) {
      if ("webgl" === NN.backend) {
        const eN = !0 === Jn(NN, nN, "glFenceTrim", "on", "off"),
          tN = !0 === Jn(NN, nN, "constantArrays", "on", "off");
        return (eN ? oN.h : 0) | (tN ? oN.e : 0)
      }
      return "webgpu" === NN.backend && !0 === Jn(NN, nN, "gpuWorkDoneTrim", "on", "off") ? oN.j : 0
    }

    function Xn(NN, nN) {
      return "webgl" === NN.backend && !0 === Jn(NN, nN, "vaoPool", "1", "0") ? oN.n : 0
    }

    function Yn(NN, nN) {
      return "webgpu" !== NN.backend || nN && (null === NN.adapter || !(0, TN.K)(NN.adapter))
    }

    function gn(NN, nN, eN, tN) {
      const ON = new URLSearchParams(nN).get(eN),
        VN = null !== ON && void 0 !== ON ? ON : null === NN ? null : (0, HN.f)(eN);
      return null !== VN && tN(VN) ? (Fn ||= null === ON && "webgpu" === (null === NN || void 0 === NN ? void 0 : NN.backend), VN) : null
    }

    function Jn(NN, nN, eN, tN, ON) {
      const VN = gn(NN, nN, eN, (NN => NN === tN || NN === ON));
      return null === VN ? null : VN === tN
    }

    function wn(NN) {
      return null !== NN && "missing" in NN
    }

    function Zn(NN) {
      return 1 === NN.missing.length && NN.missing[0] === pN
    }

    function bn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !cn(),
        eN = arguments.length > 2 ? arguments[2] : void 0;
      return nN ? function(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uN.d,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const tN = "start_failed" === NN || "pipeline_failed" === NN,
            ON = (0, MN.g)(NN, eN),
            VN = nN.turnOffWebGpuAfterDeviceLoss(tN ? "visible" : (0, TN.o)((0, BN.j)()), tN, ON);
          return Fn && (0, HN.r)("webgpuLoss"), nN.isWebGpuOffAfterLoss() && "webgpu" === tn(jN.h.getItem(fN.f)) && jN.h.removeItem(fN.f), (0, KN.n)("webgpuloss") && (0, FN.e)((nN => {
            var eN;
            nN.noteWebGpuLoss("wasm", VN ? NN : `${NN}, which storage didn't keep`, null !== (eN = ON.message) && void 0 !== eN ? eN : null)
          })), VN
        } catch {
          return !1
        }
      }(NN, uN.d, eN) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Gn = "framePacing";

    function sn(NN, nN) {
      const eN = gn("webgpu" === (null === nN || void 0 === nN ? void 0 : nN.backend) ? nN : null, NN, Gn, (NN => /^\d{1,9}$/.test(NN)));
      return null === eN ? void 0 : Number(eN)
    }

    function cn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === tn(new URLSearchParams(NN).get(fN.e))
      } catch {
        return !1
      }
    }

    function yn(NN) {
      return !!Cn(NN) || NN instanceof Error && !(NN instanceof WebAssembly.RuntimeError) && NN.message.startsWith(`${wN.k.RenderSurfaceUnusable}:`)
    }

    function Cn(NN) {
      const {
        name: nN,
        message: eN
      } = null !== NN && void 0 !== NN ? NN : {};
      return "InvalidStateError" === nN && "string" === typeof eN && eN.startsWith("GPUDevice.")
    }

    function Mn(NN) {
      const nN = NN;
      return "function" === typeof nN.AuN && "function" === typeof nN.eKN ? nN : null
    }

    function Dn(NN) {
      return "function" === typeof NN.hh ? NN : null
    }
    const pn = "openRenderer";
    const vn = 5e3,
      In = 15e3;
    async function Sn(NN, nN, eN, tN, ON, VN) {
      const uN = () => (0, bN.k)(function(NN, nN, eN, tN, ON, VN) {
          const uN = (0, GN.g)(NN, nN, (() => NN.hh(eN, tN, ON, VN.indirectHangs, VN.storagePullBreaks, VN.splitPassBreaks, VN.earlySky, VN.instancedTerrain, VN.cellLight, VN.framesAhead, VN.webGpuRestores, VN.bufferCopiesCrash, VN.khrWarmLinks, VN.heldFrames, VN.lifeformFold, VN.underwaterTwins, VN.khrWarmGate, VN.iosWebKit15))),
            {
              firstVertex: KN
            } = VN;
          return void 0 === KN ? uN : uN.then((NN => ((0, cN.b)(eN, KN), NN)))
        }(NN, nN, eN, tN, ON, VN), In, `${wN.k.RenderSurfaceUnusable}: the renderer didn't open in ${In/1e3} s`, Un),
        KN = new sN.e(eN);
      try {
        return await uN()
      } catch (HN) {
        if (!(0, sN.f)(HN)) throw HN;
        const NN = await KN.waitForRestore();
        if ("restored" !== NN) throw HN.message += "not_restored" === NN ? `; not restored in ${sN.d/1e3} s` : "; no loss event", HN;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await uN()
      } finally {
        KN.stop()
      }
    }
    async function kn(NN, nN, eN, tN, ON, VN) {
      if ("function" !== typeof NN.hHN) throw new Error("this core has no set_renderer");
      const uN = await Sn(nN, pn, eN, ON, tN, VN);
      try {
        NN.hHN(uN)
      } catch (KN) {
        throw Un(uN), KN
      }
    }

    function Un(NN) {
      try {
        NN.free()
      } catch {}
    }
  },
  40160: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    const tN = {
      destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
      destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
      destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
      destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
      destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
      destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
      destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
      destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
      destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
      destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
    }
  },
  40014: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => BN,
      h: () => jN,
      i: () => dN,
      m: () => rN
    });
    const tN = 2e3,
      ON = "unavailable";
    let VN = () => Promise.resolve().then((() => eN(2205))),
      uN = null,
      KN = null,
      HN = FN();

    function FN() {
      let NN = () => {};
      return {
        promise: new Promise((nN => {
          NN = () => {
            nN(null)
          }
        })),
        resolve: NN
      }
    }

    function fN() {
      if (null === uN) {
        const NN = VN();
        uN = NN, NN.then((nN => {
          uN === NN && (KN = nN)
        }), (() => {
          uN === NN && (uN = null)
        }))
      }
      return uN
    }

    function rN() {
      fN().catch((() => {}))
    }

    function dN() {
      HN.resolve()
    }

    function LN(NN, nN, eN, tN) {
      if (null === NN) return {
        errorKind: nN,
        fingerprint: ON,
        dedupe: `${nN}|${tN}`
      };
      const {
        fingerprint: VN
      } = NN.clientErrorKey(nN, eN, tN);
      return {
        errorKind: nN,
        fingerprint: VN,
        dedupe: VN
      }
    }

    function BN(NN, nN, eN, tN) {
      return null === KN ? tN ? (rN(), LN(null, NN, nN, eN)) : null : LN(KN, NN, nN, eN)
    }
    async function jN(NN, nN, eN) {
      let ON;
      const VN = new Promise((NN => {
        ON = setTimeout((() => {
          NN(null)
        }), tN)
      }));
      try {
        return LN(await Promise.race([fN(), VN, HN.promise]), NN, nN, eN)
      } catch {
        return LN(null, NN, nN, eN)
      } finally {
        clearTimeout(ON)
      }
    }
  },
  40010: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      BUILT_IN_ANIMATIONS_SITE: () => nn,
      CAMERA_DIRECTOR_SITE: () => Kn,
      CORE_ERRORS_SITE: () => xN,
      EVENT_OVERFLOW_SITE: () => Nn,
      FIRST_VIEW_SITE: () => On,
      GraphicsLostError: () => He,
      JOIN_SITE: () => PN,
      LEAVE_SITE: () => EN,
      MAIN_THREAD_SITE: () => Vn,
      MODEL_FEED_SITE: () => mN,
      MODEL_POOL_SITE: () => WN,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => fn,
      NON_FATAL_REPORTS_PER_SESSION: () => yn,
      PREVIEW_ANIMATIONS_SITE: () => AN,
      RENDER_RELOAD_SITE: () => qN,
      REQUEST_DEVICE_SITE: () => un,
      TEXTURE_NAMES_SITE: () => zN,
      TEXTURE_PACK_FEED_SITE: () => en,
      TEXTURE_PACK_SWAP_SITE: () => tn,
      TurnstilePageError: () => Ye,
      WASM_LOAD_SITE: () => aN,
      countRenderLost: () => Ot,
      crashError: () => In,
      crashReportsSettled: () => Wn,
      deviceLossFields: () => ne,
      deviceLossWords: () => Nt,
      flushCrashReports: () => En,
      joinFailureCode: () => ge,
      loadRecoveryCode: () => Le,
      lokiTransport: () => Ln,
      modelFailureCode: () => se,
      readTrap: () => Oe,
      renderLoss: () => tt,
      renderReloadMessage: () => nt,
      reportBootUnshown: () => ae,
      reportCameraDirectorFault: () => We,
      reportCoreErrors: () => An,
      reportCrash: () => Sn,
      reportDataLoadFailure: () => ft,
      reportDisconnect: () => be,
      reportDroppedRequiredLimits: () => je,
      reportEventOverflow: () => pe,
      reportFirstViewNoTerrain: () => le,
      reportFirstViewUnshown: () => xe,
      reportGlOpenReload: () => Te,
      reportLightFault: () => Se,
      reportLoadRecovery: () => Be,
      reportLoadReload: () => Re,
      reportMainStall: () => Pe,
      reportMemoryShed: () => Ue,
      reportModelFailure: () => ce,
      reportModelPoolFailure: () => oe,
      reportModelsModuleRetry: () => ye,
      reportNoBackendRetry: () => re,
      reportPageJoinFailure: () => ie,
      reportReconnectGaveUp: () => Ge,
      reportRenderRecovery: () => xn,
      reportRenderReload: () => Kt,
      reportReplayFault: () => me,
      reportStaleBuildReload: () => dt,
      reportStoppedCore: () => ue,
      reportTerrainTextureFailure: () => Ht,
      reportTexturePackFeedLoadFailure: () => Me,
      reportTexturePackKeptOut: () => De,
      reportUnstreamedCoreLoad: () => Xe,
      reportUnusedSeat: () => Ze,
      reportWorkerLost: () => ve,
      reportWorkerStartTimeout: () => Ee,
      reportWorldgenGaveUp: () => ke,
      reportWorldgenLoadFailure: () => Ce,
      reportWorldgenWorkerLost: () => Ie,
      resetCrashReports: () => zn,
      setCrashAdPreload: () => Jn,
      setCrashBackend: () => gn,
      setCrashScreen: () => Rn,
      setCrashTransport: () => Tn,
      showCrash: () => Ve,
      showJoinFailure: () => Je,
      showUnsupported: () => Fe,
      unknownSkyWords: () => qn,
      unsupportedCrashScreen: () => fe,
      warmCrashCounts: () => Un
    });
    var tN = eN(757),
      ON = eN(138),
      VN = eN(878),
      uN = eN(1650),
      KN = eN(1546),
      HN = eN(2228),
      FN = eN(921),
      fN = eN(2219),
      rN = eN(6179),
      dN = eN(40014),
      LN = eN(7215),
      BN = eN(40017),
      jN = eN(37240),
      TN = eN(3207),
      hN = eN(37238),
      RN = eN(6336),
      XN = eN(817),
      YN = eN(812),
      gN = eN(3216),
      JN = eN(8963),
      iN = eN(1211),
      wN = eN(40030),
      ZN = eN(40066),
      bN = eN(40077),
      GN = eN(40084),
      sN = eN(40088),
      cN = eN(40095),
      oN = eN(39989),
      yN = eN(3143),
      CN = eN(3145),
      MN = eN(40136),
      DN = eN(40071),
      pN = eN(40154),
      vN = eN(40165),
      IN = eN(5702),
      SN = eN(39641),
      kN = eN(39941),
      UN = eN(39653),
      QN = eN(40174);
    const lN = "[bloxd-wasm-client]",
      xN = "coreErrors",
      aN = "wasmLoad",
      PN = "join",
      EN = "leave",
      mN = "modelFeed",
      WN = "modelWorkerPool",
      zN = "textureNames",
      qN = "renderReload",
      AN = "previewAnimations",
      Nn = "eventOverflow",
      nn = "builtInAnimations",
      en = "texturePackFeed",
      tn = "texturePackSwap",
      On = "firstView",
      Vn = "mainThread",
      un = "requestDevice",
      Kn = "cameraDirector",
      Hn = 300,
      Fn = 64,
      fn = 8;
    let rn = 0;
    const dn = new Set,
      Ln = (NN, nN) => {
        const eN = wn[NN.kind],
          tN = {
            backend: Xn,
            adPreload: Yn
          };
        if (null === eN) return void Bn(NN, nN, tN, null);
        const ON = (0, dN.d)(eN, NN.message, NN.code, NN.fatal);
        null === ON ? Pn("Loki", (async () => {
          Bn(NN, nN, tN, await (0, dN.h)(eN, NN.message, NN.code))
        })) : Bn(NN, nN, tN, ON)
      };

    function Bn(NN, nN, eN, tN) {
      let {
        backend: ON,
        adPreload: VN
      } = eN;
      const {
        kind: uN,
        code: HN,
        site: FN,
        fatal: rN,
        details: dN
      } = NN;
      if (!rN)
        if (null === tN || (0, fN.e)(tN.errorKind) || dn.has(tN.dedupe)) {
          if (rn >= fn) return;
          rn++
        } else dn.add(tN.dedupe);
      const LN = {
        ...dN,
        kind: uN,
        code: HN,
        site: FN,
        fatal: String(rN),
        backend: ON
      };
      VN && (LN.adPreload = "true"), null !== tN && (LN.errorKind = tN.errorKind, LN.fingerprint = tN.fingerprint), nN instanceof Error && "string" === typeof nN.stack && (LN.causeStack = nN.stack.slice(0, 2e3)), (0, KN.Qj)(In(NN, nN), LN)
    }
    let jn = Ln;

    function Tn(NN) {
      const nN = jn;
      return jn = NN, nN
    }
    let hn = () => {};

    function Rn(NN) {
      const nN = hn;
      return hn = NN, nN
    }
    let Xn = "unpicked",
      Yn = !1;

    function gn(NN) {
      Xn = NN
    }

    function Jn(NN) {
      Yn = NN
    }
    const wn = {
        crash: "wasm_load",
        unsupported: "wasm_load",
        model: "wasm_load",
        join: "matchmake_failed",
        pageJoin: null,
        coreError: null,
        meshHeap: null,
        recovered: null,
        unstreamedLoad: null,
        modelLate: null,
        worldgenLoad: null,
        texturePackLoad: null,
        texturePackKeptOut: null,
        terrainTexture: null,
        previewAnimations: null,
        builtInAnimations: null,
        seat: null,
        noTerrain: null,
        viewUnshown: null,
        bootUnshown: null,
        mainStall: null,
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load"
      },
      Zn = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        bootUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      bn = new Set(["unstreamedLoad"]),
      Gn = new Set(["linkCensus", "linksReadAfterView"]);

    function sn(NN) {
      return Gn.has(NN) || bn.has(NN)
    }
    let cn = !1;
    const yn = 20,
      Cn = new Map;
    let Mn = 0,
      Dn = 0;
    const pn = new Set,
      vn = new Set;

    function In(NN, nN) {
      const eN = Object.assign(new Error(`${NN.code}: ${NN.message}`), {
        name: "WasmClientCrash",
        cause: null !== nN && void 0 !== nN ? nN : void 0
      });
      return nN instanceof Error && nN.stack && (eN.stack = nN.stack), eN
    }

    function Sn(NN) {
      var nN, tN;
      const {
        kind: ON,
        code: VN,
        site: uN,
        fatal: KN,
        message: FN,
        error: fN
      } = NN, rN = !1 !== NN.toTransport && !bn.has(ON), dN = !KN && rN && !Gn.has(ON), LN = {
        kind: ON,
        code: VN,
        site: uN,
        fatal: KN,
        message: FN,
        details: null !== (nN = NN.details) && void 0 !== nN ? nN : {}
      }, BN = `${VN}@${uN}${void 0===NN.instance?"":`#${NN.instance}`}${KN?"!":""}`, jN = (null !== (tN = Cn.get(BN)) && void 0 !== tN ? tN : 0) + 1;
      if (Cn.set(BN, jN), 1 === jN && (sn(ON) || an((() => {
          const nN = NN.countAs;
          void 0 === nN || pn.has(nN.errorKind) ? (0, HN.j)(ON, VN, FN) : (0, HN.h)(nN.errorKind, nN.code, `${nN.error.name}: ${nN.error.message}`)
        }))), void 0 !== NN.countAs && 1 === jN && Qn(NN.countAs), jN > 1 ? 0 === (jN & jN - 1) && an((() => {
          console.warn(`${lN} ${VN} at ${uN} reported ${jN} times`)
        })) : dN && Mn >= yn ? an((() => {
          console.warn(`${lN} ${ON} ${VN} at ${uN}: ${FN} (not sent: the session's ${yn} went)`, LN.details, null !== fN && void 0 !== fN ? fN : "")
        })) : (dN && Mn++, function(NN, nN, tN, ON) {
          var VN, uN;
          const {
            kind: KN,
            code: FN,
            site: fN,
            fatal: rN,
            message: dN,
            details: LN
          } = NN;
          an((() => {
            (rN ? console.error : console.warn)(`${lN} ${KN} ${FN} at ${fN}: ${dN}`, LN, null !== nN && void 0 !== nN ? nN : "")
          }));
          const BN = Zn[KN],
            jN = null !== (VN = null !== (uN = wn[KN]) && void 0 !== uN ? uN : BN) && void 0 !== VN ? VN : null;
          ON || null === jN || kn((async () => {
            const {
              reportCappedWasmFailure: nN,
              reportUncappedWasmFailure: tN,
              reportWasmFailure: ON
            } = await eN.e(245).then((() => eN(37233))), VN = Gn.has(KN) ? tN : void 0 === BN ? ON : nN, uN = function(NN) {
              let {
                kind: nN,
                site: eN,
                fatal: tN,
                details: ON
              } = NN;
              if ("crash" !== nN) return;
              return {
                ...ON,
                site: eN,
                fatal: String(tN)
              }
            }(NN), fN = () => {
              void 0 === uN ? VN(jN, dN, FN) : VN(jN, dN, FN, uN)
            };
            sn(KN) ? (0, HN.d)(fN) : fN()
          }));
          tN && an((() => {
            jn(NN, nN)
          }))
        }(LN, fN, rN, void 0 !== NN.countAs)), KN) {
        var TN;
        const nN = null !== (TN = NN.screen) && void 0 !== TN ? TN : {
          text: (0, vN.f)(LN, !0),
          reload: !0,
          stillBlocked: null
        };
        an((() => {
          hn(nN)
        }))
      }
      return LN
    }

    function kn(NN) {
      Pn("counts", (async () => {
        const {
          peekVisitSessionId: nN
        } = await Promise.resolve().then((() => eN(1079)));
        null !== nN() && (await NN(), cn = !0)
      }))
    }

    function Un() {
      Promise.all([Promise.resolve().then((() => eN(1079))), eN.e(245).then((() => eN(37233)))]).catch((NN => {
        console.warn(`${lN} the counts' modules didn't load ahead`, NN)
      }))
    }

    function Qn(NN) {
      pn.has(NN.errorKind) || (pn.add(NN.errorKind), kn((async () => {
        const {
          reportClientError: nN
        } = await Promise.resolve().then((() => eN(2196)));
        nN(NN.errorKind, NN.error, NN.code, !0, void 0, NN.fields)
      })))
    }

    function xn(NN, nN) {
      Pn("render_lost", (async () => {
        const [{
          reportClientError: tN
        }, {
          CAPPED_COUNTS_VISIT_CAP: ON
        }] = await Promise.all([Promise.resolve().then((() => eN(2196))), eN.e(245).then((() => eN(37233)))]);
        tN("render_lost", nN, NN, !0, ON)
      }))
    }

    function an(NN) {
      try {
        NN()
      } catch (nN) {
        try {
          console.warn(`${lN} could not send a report`, nN)
        } catch {}
      }
    }

    function Pn(NN, nN) {
      try {
        const eN = nN().catch((nN => {
          console.warn(`${lN} could not send the report to ${NN}`, nN)
        })).finally((() => {
          vn.delete(eN)
        }));
        vn.add(eN)
      } catch (eN) {
        console.warn(`${lN} could not send the report to ${NN}`, eN)
      }
    }
    async function En(NN) {
      let nN;
      (0, dN.i)();
      const eN = new Promise((eN => {
        nN = setTimeout(eN, NN)
      }));
      await Promise.race([mn(), eN]), clearTimeout(nN)
    }
    async function mn() {
      if (await Promise.allSettled([...vn]), cn) try {
        const {
          flushClientAnalyticsEvents: NN
        } = await Promise.resolve().then((() => eN(1855)));
        await NN()
      } catch (NN) {
        console.warn(`${lN} could not send the counts`, NN)
      }
    }
    async function Wn() {
      for (; vn.size > 0;) await Promise.allSettled([...vn])
    }

    function zn() {
      Cn.clear(), Mn = 0, cn = !1, rn = 0, dn.clear(), Dn = 0, pn.clear(), (0, BN.w)()
    }

    function qn(NN) {
      const nN = "object" === typeof NN && null !== NN ? NN.type : NN;
      return "string" !== typeof nN ? "sky not named" : `sky ${JSON.stringify(Array.from(nN).slice(0,Fn).join(""))}`
    }

    function An(NN, nN, eN, tN) {
      Dn += nN;
      for (const {
          code: KN,
          detail: HN
        }
        of NN) {
        var ON, VN, uN;
        const NN = (0, LN.me)(KN),
          nN = (0, BN.i)(KN, HN),
          FN = (0, BN.o)(KN, HN),
          fN = nN ? "CORE-RenderLinkPending" : null !== FN ? (0, BN.n)(FN) : `CORE-${NN}`,
          rN = (0, BN.d)(KN, HN),
          dN = null === tN || void 0 === tN ? void 0 : tN(KN, HN),
          TN = void 0 !== (null === rN || void 0 === rN ? void 0 : rN.gpuDetails),
          hN = TN ? null === (ON = (0, YN.r)()) || void 0 === ON ? void 0 : ON.renderer : void 0,
          RN = TN ? ` ${(0,BN.q)()}` : "",
          XN = Array.from([hN && `gpu ${(0,jN.b)(hN)}`, dN].filter(Boolean).join("; ")).slice(0, Hn).join(""),
          gN = `core error ${NN}${null!==(VN=null===rN||void 0===rN?void 0:rN.words)&&void 0!==VN?VN:""}${RN}${XN?`: ${XN}`:""}`,
          JN = {
            errorCode: String(KN),
            detail: String(HN),
            droppedBefore: String(Dn),
            wasmBuild: eN.wasm,
            clientVersion: eN.client,
            ...null === rN || void 0 === rN ? void 0 : rN.gpuDetails,
            ...ne(KN, HN)
          };
        (0, BN.k)(KN, HN) ? an((() => {
          console.info(`${lN} coreError ${fN}: ${gN} (not sent: a session's underwater twins note, no failure)`, JN)
        })): null !== rN && (0, BN.s)(rN) ? an((() => {
          console.warn(`${lN} coreError ${fN}: ${gN} (not sent: the session's render warnings of its kind went)`, JN)
        })) : Ne(KN) ? an((() => {
          console.warn(`${lN} coreError ${fN}: ${gN} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, JN)
        })) : Sn({
          kind: nN || "recovered" === FN ? "recovered" : te(KN, HN),
          code: fN,
          site: xN,
          fatal: !1,
          message: gN,
          details: JN,
          instance: null !== (uN = null === rN || void 0 === rN ? void 0 : rN.instance) && void 0 !== uN ? uN : ee(KN, HN)
        })
      }
    }

    function Ne(NN) {
      if (NN !== LN.H.AudioUnknownSound && NN !== LN.H.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: nN,
        lobbyName: eN
      } = (0, uN.b)();
      return null !== nN && (!!(0, tN.k)(nN) || NN === LN.H.AudioUnknownSound && (0, ON.i)(nN, eN))
    }

    function ne(NN, nN) {
      if (NN !== LN.H.RenderDeviceLost) return;
      const eN = nN >>> LN.O.LINKS_IN_FLIGHT_SHIFT & LN.O.LINKS_IN_FLIGHT_MAX,
        tN = nN >>> LN.O.OLDEST_LINK_SHIFT & LN.O.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(eN),
        oldestLinkMs: String(tN * LN.O.OLDEST_LINK_UNIT_MS)
      }
    }

    function ee(NN, nN) {
      return NN === LN.H.RenderDeviceLost && 0 !== (nN & LN.O.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function te(NN, nN) {
      return NN === LN.H.JobsHeapGaveUp ? "meshHeap" : (0, BN.j)(NN, nN) ? "linksReadAfterView" : (0, BN.g)(NN, nN) ? "linkCensus" : "coreError"
    }

    function Oe(NN) {
      return (0, SN.m)(NN instanceof kN.e ? NN.trap : NN, yN.B, yN.Z)
    }

    function Ve(NN, nN, eN) {
      return Ke(NN, nN, eN, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function ue(NN, nN, eN) {
      return Ke(NN, nN, eN, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function Ke(NN, nN, eN, tN, ON) {
      let {
        memoryDetails: VN = {},
        memoryStep: uN
      } = tN;
      const {
        code: KN,
        details: HN,
        message: FN
      } = (0, wN.V)(NN, nN), fN = [];
      Object.assign(HN, (0, UN.h)(NN.error)), null !== eN && (HN.trapKind = eN.kind, null !== eN.panic && (HN.panic = (0, SN.j)(eN.panic)), eN.refusedBytes > 0 && (HN.refusedAllocation = String(eN.refusedBytes)), fN.push((0, SN.p)(eN.kind, eN.refusedBytes))), void 0 !== uN && fN.push(`memory=${uN}`);
      const rN = NN.error instanceof He;
      return Sn({
        kind: "crash",
        code: KN,
        site: NN.site,
        fatal: ON,
        message: [...fN, FN].join("; "),
        details: {
          ...HN,
          ...VN,
          ...void 0 === uN ? {} : {
            memoryStep: uN
          }
        },
        error: NN.error,
        screen: rN ? fe("graphicsLost") : void 0
      })
    }
    class He extends Error {}

    function Fe(NN, nN, eN) {
      return Sn({
        kind: "unsupported",
        code: nN,
        site: aN,
        fatal: !0,
        message: eN,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          cause: NN,
          status: nN
        },
        screen: fe(NN)
      })
    }

    function fe(NN) {
      const nN = (0, VN.y)(XN.siteUsed),
        eN = (0, vN.u)(NN, nN),
        tN = "noContext" === NN || "graphicsLost" === NN ? (0, vN.p)(NN, nN) : null;
      return {
        text: eN,
        reload: "general:tryAgain" === eN.confirm,
        stillBlocked: tN
      }
    }

    function re(NN, nN, eN) {
      return Sn({
        kind: "recovered",
        code: "reprobed" === NN ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: aN,
        fatal: !1,
        message: eN,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: nN,
          step: NN
        }
      })
    }
    const de = 9;

    function Le(NN) {
      const nN = "recovered" === NN.outcome ? "recovered" : "gave_up",
        eN = "load" === NN.step ? `wasm_load_${nN}${NN.oom?"_oom":""}` : `no_context_${nN}`;
      return "recovered" === NN.outcome ? `${eN}_t${Math.min(NN.tries,de)}` : "load" === NN.step ? `${eN}_${NN.stage}` : eN
    }

    function Be(NN) {
      const {
        step: nN,
        outcome: eN,
        tries: tN,
        detail: ON,
        details: VN = {}
      } = NN, uN = "load" === NN.step ? {
        stage: NN.stage,
        ...NN.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Sn({
        kind: "recovered",
        code: Le(NN),
        site: aN,
        fatal: !1,
        message: ON,
        details: {
          ...VN,
          step: nN,
          outcome: eN,
          tries: String(tN),
          ...uN
        }
      })
    }

    function je(NN) {
      return Sn({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: un,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: NN.join(",")
        }
      })
    }

    function Te(NN) {
      return Sn({
        kind: "recovered",
        code: "gl_open_wasm_reload",
        site: aN,
        fatal: !1,
        message: NN
      })
    }
    const he = "reload=wasm";

    function Re(NN, nN, eN) {
      return Sn({
        kind: "unsupported",
        code: nN,
        site: aN,
        fatal: !1,
        message: [he, eN].join("; "),
        details: {
          cause: NN,
          status: nN,
          fallback: "wasmReload"
        }
      })
    }

    function Xe() {
      const {
        code: NN,
        message: nN
      } = IN.b;
      return Sn({
        kind: "unstreamedLoad",
        code: NN,
        site: aN,
        fatal: !1,
        message: nN
      })
    }
    class Ye extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function ge(NN) {
      return NN instanceof sN.l ? 0 === NN.code ? "JOIN-matchmake" : `JOIN-${NN.code}` : NN instanceof sN.b ? 0 === NN.code ? `JOIN-${NN.stage}` : `JOIN-${NN.stage}-${NN.code}` : NN instanceof GN.d ? "JOIN-gameCode" : NN instanceof Ye ? "JOIN-turnstilePage" : NN instanceof sN.v ? "JOIN-trafficCheck" : NN instanceof JN.f ? "JOIN-timeout" : "JOIN-network"
    }

    function Je(NN, nN) {
      const eN = (0, UN.o)(NN),
        tN = {
          wasmBuild: nN.wasm,
          clientVersion: nN.client
        },
        ON = NN instanceof Ye ? {
          text: (0, vN.s)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        VN = (0, cN.e)(NN),
        uN = "expected" !== VN;
      return Sn({
        kind: "join",
        code: ge(NN),
        site: PN,
        fatal: !0,
        message: eN,
        details: tN,
        error: NN,
        screen: ON,
        toTransport: uN,
        instance: VN
      })
    }

    function ie(NN, nN, eN) {
      var tN;
      const ON = (0, cN.e)(NN),
        VN = {
          cause: (NN instanceof sN.b || NN instanceof sN.l) && null !== (tN = NN.serverText) && void 0 !== tN ? tN : "",
          sinceJoinStart: (0, gN.c)(eN.sinceJoinStartMs),
          game: eN.game,
          ...(0, gN.j)(),
          wasmBuild: nN.wasm,
          clientVersion: nN.client
        };
      return Sn({
        kind: "pageJoin",
        code: ge(NN),
        site: PN,
        fatal: !1,
        message: (0, UN.o)(NN),
        details: VN,
        error: NN,
        toTransport: "unrecognised" === ON,
        instance: ON
      })
    }
    const we = {
      renewed: {
        code: "CORE-seatRenewed",
        message: "the early seat outlasted the room's hold, so the join reserved another"
      },
      lost: {
        code: "CORE-seatAbandoned",
        message: "the early seat's request failed before the join, so the join reserved another"
      },
      rematched: {
        code: "CORE-seatAbandoned",
        message: "the early seat was for a place matchmaking replaced"
      },
      abandoned: {
        code: "CORE-seatAbandoned",
        message: "the early seat was abandoned by a leave or a failed boot or join"
      }
    };

    function Ze(NN, nN) {
      let {
        unused: eN,
        answered: tN,
        uE: ON
      } = NN;
      const {
        code: VN,
        message: uN
      } = we[eN], KN = {
        unused: eN,
        answered: String(tN),
        uE: String(ON),
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return Sn({
        kind: "seat",
        code: VN,
        site: PN,
        fatal: !1,
        message: uN,
        details: KN
      })
    }

    function be(NN, nN, eN) {
      var tN;
      let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (tN = NN.name) && void 0 !== tN ? tN : String(NN.code);
      const VN = {
          closeCode: String(NN.code),
          recognised: String(null !== NN.name),
          closeReason: eN.closeReason,
          sinceJoined: (0, gN.c)(eN.sinceJoinedMs),
          game: eN.game,
          ...(0, gN.j)(),
          wasmBuild: nN.wasm,
          clientVersion: nN.client
        },
        uN = null === NN.name && !(0, gN.d)(NN.code);
      return Sn({
        kind: "disconnect",
        code: ON,
        site: EN,
        fatal: !1,
        message: "Left room",
        details: VN,
        toTransport: uN
      })
    }

    function Ge(NN, nN) {
      const eN = {
        ...(0, TN.A)(NN),
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return Sn({
        kind: "disconnect",
        code: `reconnect-${(0,TN.w)(NN)}`,
        site: PN,
        fatal: !1,
        message: "Reconnect failed",
        details: eN
      })
    }

    function se(NN) {
      return NN.error instanceof CN.g ? `MODEL-${NN.error.status}` : NN.error instanceof MN.m ? "MODEL-ring" : "MODEL-network"
    }

    function ce(NN, nN) {
      const eN = se(NN),
        tN = `model file ${NN.file} ${NN.startup?"(startup) ":""}could not load`,
        ON = {
          file: String(NN.file),
          url: NN.url,
          wasmBuild: nN.wasm,
          clientVersion: nN.client
        };
      return Sn({
        kind: NN.startup ? "model" : "modelLate",
        code: eN,
        site: mN,
        fatal: NN.startup,
        message: tN,
        details: ON,
        error: NN.error
      })
    }

    function oe(NN, nN) {
      const eN = {
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return Sn({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: WN,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: eN,
        error: NN
      })
    }

    function ye(NN, nN, eN) {
      const tN = {
        delayMs: String(nN),
        wasmBuild: eN.wasm,
        clientVersion: eN.client
      };
      NN instanceof CN.g && (tN.status = String(NN.status));
      return Sn({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: WN,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: tN,
        error: NN
      })
    }

    function Ce(NN, nN) {
      const eN = {
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return Sn({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: wN.P,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: eN,
        error: NN
      })
    }

    function Me(NN, nN) {
      const eN = {
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return Sn({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: en,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: eN,
        error: NN
      })
    }

    function De(NN, nN, eN, tN) {
      const ON = {
        wasmBuild: tN.wasm,
        clientVersion: tN.client
      };
      return Sn({
        kind: "texturePackKeptOut",
        code: (0, rN.c)("wasm", NN, nN),
        site: tn,
        fatal: !1,
        message: nN.detail,
        details: ON,
        error: eN
      })
    }

    function pe(NN, nN) {
      const {
        frames: eN,
        acks: tN,
        mask: ON,
        outcome: VN
      } = NN, uN = {
        frames: String(eN),
        acks: String(tN),
        mask: String(ON),
        outcome: null !== VN && void 0 !== VN ? VN : "resynced",
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return Sn({
        kind: "recovered",
        code: "rejoined" === VN ? "CORE-eventOverflowRejoin" : "failed" === VN ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: Nn,
        fatal: !1,
        message: `the event buffer refused records in ${eN} frames`,
        details: uN
      })
    }

    function ve(NN, nN, eN) {
      return Sn({
        kind: "recovered",
        code: "CORE-workerLost",
        site: NN,
        fatal: !1,
        message: `a ${NN} worker was lost`,
        details: {
          reason: nN,
          wasmBuild: eN.wasm,
          clientVersion: eN.client
        }
      })
    }

    function Ie(NN, nN, eN, tN) {
      const ON = {
          reason: NN,
          pageBuild: tN.build,
          pageAgeMin: String(Math.floor(tN.ageMs / 6e4)),
          wasmBuild: eN.wasm,
          clientVersion: eN.client
        },
        VN = nN ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Sn({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: wN.P,
        fatal: !1,
        message: VN,
        details: ON
      })
    }

    function Se(NN, nN, eN) {
      const tN = {
        wasmBuild: eN.wasm,
        clientVersion: eN.client
      };
      return Sn({
        kind: "recovered",
        code: NN,
        site: wN.z,
        fatal: !1,
        message: nN,
        details: tN
      })
    }

    function ke(NN, nN) {
      const eN = {
        lastReason: NN,
        wasmBuild: nN.wasm,
        clientVersion: nN.client
      };
      return Sn({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: wN.P,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: eN
      })
    }

    function Ue(NN, nN, eN) {
      return Sn({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: wN.v,
        fatal: !1,
        message: `${(0,oN.q)(NN)}: the session shed load`,
        details: {
          cause: NN,
          ...nN,
          wasmBuild: eN.wasm,
          clientVersion: eN.client
        }
      })
    }

    function Qe(NN, nN, eN, tN) {
      var ON, VN;
      return {
        game: NN,
        cause: nN,
        census: null === eN ? "none" : JSON.stringify(eN),
        gpu: null !== (ON = null === (VN = (0, YN.r)()) || void 0 === VN ? void 0 : VN.renderer) && void 0 !== ON ? ON : "",
        browser: (0, BN.q)(),
        wasmBuild: tN.wasm,
        clientVersion: tN.client
      }
    }

    function le(NN, nN, eN, tN) {
      const ON = (0, BN.r)(),
        VN = {
          ...Qe(NN, nN, eN, tN),
          renderWarned: String(ON)
        },
        uN = `first view drew no whole terrain in ${DN.h/1e3} s, ${nN}${ON?", render warned":""}`;
      return Sn({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: On,
        fatal: !1,
        message: uN,
        details: VN
      })
    }

    function xe(NN, nN, eN, tN, ON) {
      const VN = {
          ...Qe(NN, eN.cause, tN, ON),
          waitedMs: String(Math.round(nN.waitedMs)),
          visibleMs: String(Math.round(nN.visibleMs)),
          drawnMs: String(Math.round(nN.drawnMs)),
          frames: String(nN.frames),
          renderPending: String(eN.renderPending),
          viewWait: null === eN.wait ? "none" : eN.wait.slice(0, 6).join(",")
        },
        uN = (0, ZN.j)(nN, eN);
      return Sn({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: On,
        fatal: !1,
        message: uN,
        details: VN
      })
    }

    function ae(NN, nN, eN, tN) {
      var ON, VN;
      const uN = {
          game: NN,
          step: nN.step,
          end: nN.end,
          matchmaking: String(eN.matchmaking),
          pack: String(eN.pack),
          videoAd: eN.videoAd,
          stepVisibleMs: String(Math.round(nN.stepVisibleMs)),
          visibleMs: String(Math.round(nN.visibleMs)),
          stepWaitedMs: String(Math.round(nN.stepWaitedMs)),
          waitedMs: String(Math.round(nN.waitedMs)),
          hides: String(nN.hides),
          seenMs: String(Math.round(nN.seenMs)),
          rafs: String(nN.rafs),
          timers: String(nN.timers),
          timerGapMs: String(Math.round(nN.timerGapMs)),
          gpu: null !== (ON = null === (VN = (0, YN.r)()) || void 0 === VN ? void 0 : VN.renderer) && void 0 !== ON ? ON : "",
          browser: (0, BN.q)(),
          wasmBuild: tN.wasm,
          clientVersion: tN.client
        },
        KN = (0, bN.f)(nN, eN);
      return Sn({
        kind: "bootUnshown",
        code: "CORE-bootUnshown",
        site: On,
        fatal: !1,
        message: KN,
        details: uN
      })
    }

    function Pe(NN, nN, eN, tN, ON) {
      const VN = (0, hN.f)(),
        uN = (0, hN.d)(NN, nN, eN, tN, VN),
        KN = {
          gpuModel: VN,
          wasmBuild: ON.wasm,
          clientVersion: ON.client
        };
      return Sn({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Vn,
        fatal: !1,
        message: uN,
        details: KN
      })
    }

    function Ee(NN, nN, eN) {
      return Sn({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: NN,
        fatal: !1,
        message: `a ${NN} worker did not start`,
        details: {
          waitedMs: String(Math.round(nN)),
          wasmBuild: eN.wasm,
          clientVersion: eN.client
        }
      })
    }

    function me(NN, nN, eN) {
      return Sn({
        kind: "recovered",
        code: "CORE-replayFault",
        site: NN,
        fatal: !1,
        message: `the replay's ${NN} failed`,
        details: {
          wasmBuild: eN.wasm,
          clientVersion: eN.client
        },
        error: nN
      })
    }

    function We(NN, nN) {
      const eN = {
          wasmBuild: nN.wasm,
          clientVersion: nN.client
        },
        tN = NN instanceof Error ? NN.message : String(NN);
      return Sn({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Kn,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: eN,
        instance: tN,
        error: NN
      })
    }
    const ze = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function qe(NN) {
      if (0 === NN) return "none";
      const nN = [60, 600, 3600].find((nN => NN < nN));
      return void 0 === nN ? "ge3600" : `lt${nN}`
    }

    function Ae(NN, nN) {
      return null === NN ? "unbound" : (0, RN.i)(nN - NN)
    }

    function Nt(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (NN & LN.O.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (NN & LN.O.LINKS_RUNNING) ? "links running" : "", `frames ${(0,jN.b)(qe(NN&LN.O.FRAMES))}`, `up ${(0,jN.b)(Ae(nN,eN))}`].filter(Boolean).join(", ")
    }

    function nt(NN, nN, eN) {
      const tN = "lost" === nN && void 0 !== eN ? ` (${eN})` : "";
      return `the ${NN} ${ze[nN]}${tN}`
    }
    const et = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function tt(NN, nN, eN, tN) {
      var ON;
      let {
        restoreLost: VN = !1,
        adapterRemembered: uN = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, KN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const HN = null === eN || void 0 === eN ? void 0 : eN.message,
        FN = "pipeline_failed" === nN ? nN : eN instanceof iN.d ? "timeout" : (0, RN.o)("frames_refused" === nN, "string" === typeof HN ? HN : ""),
        fN = null === tN.boundAtMs ? "unbound" : `up${(0,RN.f)(KN-tN.boundAtMs)}`,
        rN = null === tN.adapter ? "no adapter" : (0, RN.m)(tN.adapter),
        dN = `${!0===tN.indirectHangs?" ih":""}${!0===tN.restoresSkipped?" nr":""}${VN?" rl":""}${uN?" ar":""}`,
        LN = `${FN} ${(0,iN.g)()?"hidden":"visible"} ${fN}${dN} ${rN}`;
      if ("webgpu" !== NN || "lost" !== nN && "frames_refused" !== nN) return {
        detail: LN,
        count: void 0
      };
      return {
        detail: LN,
        count: {
          errorKind: "render_lost",
          error: new Error(LN),
          code: (0, RN.x)(FN, null !== (ON = tN.boundAtMs) && void 0 !== ON ? ON : KN, KN).code,
          fields: {
            renderBackend: QN.e.webgpu
          }
        }
      }
    }

    function Ot(NN, nN, eN) {
      const {
        count: tN
      } = tt("webgpu", NN, nN, eN);
      void 0 !== tN && Qn(tN)
    }
    const Vt = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function ut(NN) {
      var nN;
      return null !== (nN = NN instanceof Error ? NN.reason : void 0) && void 0 !== nN ? nN : ""
    }

    function Kt(NN, nN, tN) {
      var ON, VN, uN, KN, HN;
      let {
        from: fN,
        cause: rN = "lost",
        restoreLost: dN = !1,
        adapterRemembered: LN = !1,
        error: TN,
        context: hN = et,
        session: YN = Vt
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, gN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: JN,
        count: iN
      } = tt(NN, rN, TN, hN, {
        restoreLost: dN,
        adapterRemembered: LN
      }, gN), wN = {
        reloadFrom: null !== fN && void 0 !== fN ? fN : "",
        losses: String(nN),
        cause: rN,
        detail: JN,
        vendor: null !== (ON = null === (VN = hN.adapter) || void 0 === VN ? void 0 : VN.vendor) && void 0 !== ON ? ON : "",
        architecture: null !== (uN = null === (KN = hN.adapter) || void 0 === KN ? void 0 : KN.architecture) && void 0 !== uN ? uN : "",
        indirectHangs: String(hN.indirectHangs),
        restoresSkipped: String(hN.restoresSkipped),
        restoreLost: String(dN),
        adapterRemembered: String(LN),
        lossReason: ut(TN),
        samples: String(YN.samples),
        sunShadows: String(YN.sunShadows),
        renderDistance: String(YN.renderDistance),
        gpuFamily: null !== (HN = (0, FN.h)()) && void 0 !== HN ? HN : "",
        browser: (0, BN.q)(),
        siteUsed: XN.siteUsed,
        wasmBuild: tN.wasm,
        clientVersion: tN.client
      }, ZN = "webgpu" !== NN && void 0 !== fN ? function(NN, nN, eN, tN) {
        return `: ${NN}, ${nN?"restore lost":"not restored"}, up ${(0,jN.b)(Ae(eN,tN))}`
      }(fN, dN, hN.boundAtMs, gN) : "", bN = `${nt(NN,rN)}${ZN}`, GN = Sn({
        kind: "recovered",
        code: "CORE-renderLost",
        site: qN,
        fatal: !1,
        message: bN,
        details: wN,
        error: TN,
        countAs: iN
      });
      return Pn("ga", (async () => {
        const {
          logError: nN
        } = await Promise.resolve().then((() => eN(5428))), tN = `${RN.b["webgpu"===NN?"WebGPU":"WebGL2"]}\n Error: ${JN}`;
        nN("warning", tN), nN("error", tN)
      })), GN
    }

    function Ht(NN, nN) {
      var eN, tN;
      const ON = null === NN.name ? "TEXTURE-sources" : null === NN.url ? "TEXTURE-nourl" : NN.error instanceof pN.b ? `TEXTURE-${NN.error.status}` : "TEXTURE-network",
        VN = null === NN.name ? "terrain textures could not load" : `terrain texture ${NN.name} could not load`,
        uN = {
          texture: null !== (eN = NN.name) && void 0 !== eN ? eN : "",
          url: null !== (tN = NN.url) && void 0 !== tN ? tN : "",
          wasmBuild: nN.wasm,
          clientVersion: nN.client
        };
      return Sn({
        kind: "terrainTexture",
        code: ON,
        site: wN.N,
        fatal: !1,
        message: VN,
        details: uN,
        error: NN.error
      })
    }
    const Ft = {
      previewAnimations: {
        site: AN,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: nn,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function ft(NN, nN, eN, tN) {
      const {
        site: ON,
        prefix: VN,
        name: uN
      } = Ft[NN], {
        stage: KN,
        error: HN
      } = eN;
      return Sn({
        kind: NN,
        code: "decode" === KN ? null === HN ? `${VN}-decode` : `${VN}-trap` : HN instanceof CN.g ? `${VN}-${HN.status}` : `${VN}-network`,
        site: ON,
        fatal: !1,
        message: "decode" === KN ? `${uN} did not decode` : `${uN} could not load`,
        details: {
          url: nN,
          wasmBuild: tN.wasm,
          clientVersion: tN.client
        },
        error: HN
      })
    }
    const rt = "staleBuild";

    function dt(NN, nN, eN) {
      const tN = {
          failedSite: NN.site,
          url: NN.url,
          from: NN.from,
          sameBuild: String(NN.from === nN),
          reloadMs: String(Math.max(0, Date.now() - NN.at)),
          wasmBuild: eN.wasm,
          clientVersion: eN.client
        },
        ON = `reloaded into a newer build after ${NN.site} failed to load: ${NN.error}`;
      return Sn({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: rt,
        fatal: !1,
        message: ON,
        details: tN
      })
    }
  },
  40071: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      h: () => ON,
      i: () => uN,
      l: () => HN
    });
    var tN = eN(7217);
    const ON = 3e4,
      VN = 900;

    function uN(NN, nN) {
      const eN = null === NN ? 0 : nN - NN;
      return eN <= VN ? eN : 0
    }
    class KN {
      constructor(NN) {
        this.Yr = NN, this.waitedMs = 0, this.lastMs = null
      }
      frame(NN, nN) {
        return !!nN || (this.waitedMs += uN(this.lastMs, NN), this.lastMs = NN, !(this.waitedMs < ON) && (this.Yr(), !0))
      }
    }

    function HN(NN, nN) {
      return 0 === (NN & tN.V.ChunkRequested) ? "no_chunk_request" : 0 === (NN & tN.V.ChunkStored) ? "chunk_not_stored" : 0 === (NN & tN.V.MeshLanded) ? "not_meshed" : null === nN ? "no_frame_drawn" : 0 === nN.terrainParts ? "no_terrain_parts" : nN.terrainCompiling > 0 ? "terrain_compiling" : nN.terrainOpaque + nN.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  40066: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      e: () => uN,
      i: () => rN,
      j: () => fN,
      k: () => FN
    });
    var tN = eN(880),
      ON = eN(40071);
    const VN = ["view", "startup", "skipped"];

    function uN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NN;
      return 0 === NN.clientWidth || 0 === NN.clientHeight || 0 === nN.width || 0 === nN.height
    }

    function KN(NN) {
      if (null === NN) return "none";
      const [nN, eN, tN, ON] = NN, VN = [
        ["link", nN],
        ["terrain", eN],
        ["held", tN],
        ["other", ON]
      ];
      let uN = "none",
        KN = 0;
      for (const [HN, FN] of VN) FN > KN && (uN = HN, KN = FN);
      return uN
    }
    class HN {
      constructor(NN) {
        this.gap = NN, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(NN, nN) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = NN, nN || this.pageShown(NN))
      }
      pageShown(NN) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = NN, this.gap.restart(NN))
      }
      animationFrame(NN, nN, eN) {
        !this.open || null === this.visibleFromMs || NN <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === nN ? this.gap.paced() : "skipped" === nN ? this.undrawn.skipped++ : "none" === nN && this.undrawn[eN ? "startup" : "view"]++)
      }
      frame(NN) {
        this.open && (this.drawnMs += (0, ON.i)(this.lastFrameMs, NN), this.lastFrameMs = NN, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(NN, nN) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const eN = null === this.visibleFromMs ? null : this.gap.words(!1, nN);
        return this.gap.stop(), {
          end: NN,
          waitedMs: Math.max(nN - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(nN - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: eN
        }
      }
    }

    function FN(NN) {
      return NN < 5e3 ? "brief" : NN < 15e3 ? "short" : NN < 6e4 ? "long" : "very_long"
    }

    function fN(NN, nN) {
      var eN, tN;
      const ON = [...null === NN.page ? [] : NN.page.split(" "), ...VN.filter((nN => NN.undrawn[nN] > 0)).map((NN => `undrawn:${NN}`)), ...nN.canvasEmpty ? ["canvas:empty"] : []];
      return rN([
        ["", `first view unshown, ${nN.cause}, ended ${NN.end}`],
        [", ", 0 === NN.visibleMs ? "visible none" : `visible ${FN(NN.visibleMs)}`],
        [", ", 0 === NN.frames ? "no frames" : `drew ${FN(NN.drawnMs)}`], ...ON.map(((NN, nN) => [0 === nN ? ", " : " ", NN])), [", ", `waited ${FN(NN.waitedMs)}`],
        [", ", nN.bound ? "bound" : "unbound"], ...nN.preload ? [
          [", ", "preload"]
        ] : [],
        [", ", nN.startupLoaded ? "startup in" : "startup out"],
        [", ", nN.renderPending > 0 ? "render pending" : "render resolved"],
        [", ", `lacked ${KN(nN.wait)}${(null!==(eN=null===(tN=nN.wait)||void 0===tN?void 0:tN[4])&&void 0!==eN?eN:0)>0?" gapped":""}`]
      ])
    }

    function rN(NN) {
      let nN = "";
      for (const [eN, ON] of NN) {
        const NN = nN + eN + ON;
        if (NN.length > tN._) break;
        nN = NN
      }
      return nN
    }
  },
  40084: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      e: () => hN,
      i: () => jN,
      j: () => TN,
      n: () => dN,
      o: () => LN,
      s: () => fN,
      v: () => rN,
      x: () => BN
    });
    class tN extends Error {
      constructor(NN) {
        super(`the join's code did not load: ${NN instanceof Error?NN.message:String(NN)}`, {
          cause: NN
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === NN || void 0 === NN ? void 0 : NN.request
      }
    }
    let ON = null,
      VN = null,
      uN = null;
    const KN = [];
    let HN = null;

    function FN(NN, nN) {
      try {
        NN(nN)
      } catch (eN) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", eN)
      }
    }

    function fN() {
      return HN
    }

    function rN(NN) {
      KN.push(NN), null !== HN && FN(NN, HN)
    }

    function dN(NN) {
      return ON ??= Promise.all([eN.e(94), eN.e(127), eN.e(97), eN.e(180), eN.e(101), eN.e(251), eN.e(289), eN.e(280), eN.e(125), eN.e(105), eN.e(104), eN.e(146), eN.e(346), eN.e(275), eN.e(347), eN.e(250), eN.e(55), eN.e(188), eN.e(118), eN.e(232), eN.e(147), eN.e(348), eN.e(78)]).then((() => eN(46594))).then((nN => {
        nN.loadAudio(NN), HN = nN;
        for (const NN of KN) FN(NN, nN);
        return nN
      })).catch((NN => {
        throw ON = null, NN
      })), ON
    }
    async function LN(NN, nN) {
      try {
        const eN = await dN(NN);
        await eN.loadClientGame(nN)
      } catch (eN) {
        throw new tN(eN)
      }
    }

    function BN(NN, nN) {
      VN = {
        running: NN,
        shell: nN
      }
    }

    function jN() {
      return uN
    }
    async function TN(NN) {
      const nN = VN;
      if ((null === nN || void 0 === nN ? void 0 : nN.running) !== NN) throw new Error("the core's session has ended");
      const eN = await dN(nN.shell.audio).catch((NN => {
        throw new tN(NN)
      }));
      if (null !== uN) return uN;
      if (VN !== nN || NN.isStopped) throw new Error("the core stopped while the game code loaded");
      if (uN = eN.startGameHost(NN, nN.shell), null === uN) throw new Error("the core's shared tables didn't read, so the game can't start");
      return uN
    }

    function hN() {
      null !== uN && (null !== HN ? HN.endGameHost(uN) : uN.closeGame()), uN = null, VN = null
    }
  },
  39935: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = {
      extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
      limits: {
        MAX_VERTEX_ATTRIBS: 16,
        MAX_TEXTURE_SIZE: 2048,
        MAX_TEXTURE_IMAGE_UNITS: 8,
        MAX_VARYING_VECTORS: 8,
        MAX_VERTEX_UNIFORM_VECTORS: 128,
        MAX_FRAGMENT_UNIFORM_VECTORS: 34
      },
      vertexHighFloatBits: 23
    }
  },
  39948: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN,
      e: () => uN,
      f: () => ON,
      i: () => VN
    });
    const tN = 1e4;

    function ON(NN) {
      return NN instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(NN.message)
    }

    function VN(NN) {
      return NN instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(NN.message)
    }
    class uN {
      constructor(NN) {
        var nN, eN;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = NN => {
          var nN;
          NN.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (nN = this.wake) || void 0 === nN || nN.call(this)
        }, this.onRestored = () => {
          var NN;
          this.restoredSeen = !0, null === (NN = this.wake) || void 0 === NN || NN.call(this)
        };
        const tN = NN;
        this.target = "function" === typeof(null === tN || void 0 === tN ? void 0 : tN.addEventListener) && "function" === typeof tN.removeEventListener ? tN : null, null === (nN = this.target) || void 0 === nN || nN.addEventListener("webglcontextlost", this.onLost), null === (eN = this.target) || void 0 === eN || eN.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const NN = Date.now();
        return new Promise((nN => {
          let eN = null;
          const ON = NN => {
              this.wake = null, null !== eN && clearTimeout(eN), nN(NN)
            },
            VN = () => {
              if (this.restoredSeen) return void ON("restored");
              null !== eN && clearTimeout(eN);
              const nN = Date.now() - NN,
                uN = this.lossSeen ? tN : 1e3;
              nN >= uN ? ON(this.lossSeen ? "not_restored" : "no_loss_event") : eN = setTimeout(VN, uN - nN)
            };
          this.wake = VN, VN()
        }))
      }
      stop() {
        var NN, nN;
        this.wake = null, null === (NN = this.target) || void 0 === NN || NN.removeEventListener("webglcontextlost", this.onLost), null === (nN = this.target) || void 0 === nN || nN.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  39959: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => HN,
      j: () => FN,
      n: () => rN,
      r: () => LN,
      u: () => dN
    });
    var tN = eN(935),
      ON = eN(125);
    const VN = 1,
      uN = 2,
      KN = 3,
      HN = 4,
      FN = 8,
      fN = 16,
      rN = 32;

    function dN(NN, nN) {
      return 0 === nN ? NN : (null !== NN && void 0 !== NN ? NN : 0) | nN
    }

    function LN(NN) {
      var nN;
      const eN = (0, ON.pageOperatingSystem)();
      return null !== (nN = function(NN, nN, eN, tN) {
        if ("android" === nN && !eN) return "flush" === tN ? "webgl" === NN ? VN : void 0 : "pause_compiles" !== tN || "webgl" !== NN && "webgpu" !== NN ? void 0 : uN
      }(NN, eN, (0, ON.isMobileApp)(), tN.c.android_held_frames_v1)) && void 0 !== nN ? nN : function(NN, nN, eN) {
        return "windows" !== nN || "webgl" !== NN && "webgpu" !== NN || "capped" !== eN ? void 0 : KN
      }(NN, eN, tN.c.cpu_warm_links_v1)
    }
  },
  40088: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      d: () => VN,
      f: () => uN,
      i: () => ON,
      l: () => LN,
      o: () => fN,
      q: () => HN,
      s: () => dN,
      v: () => rN,
      z: () => KN
    });
    var tN = eN(2267);
    const ON = new Uint8Array([12]),
      VN = 2e3,
      uN = 257;

    function KN(NN) {
      const nN = new Uint8Array(4);
      return new DataView(nN.buffer).setUint32(0, NN, !0), nN
    }
    class HN extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class FN extends Error {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(NN), this.stage = nN, this.code = eN, this.serverText = tN, this.socketOpened = ON, this.name = "JoinError"
      }
    }
    class fN extends Error {
      constructor(NN) {
        super(NN), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class rN extends Error {
      constructor(NN) {
        super((0, tN.e)(NN), {
          cause: NN
        }), this.name = "TrafficCheckError"
      }
    }
    class dN extends Error {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(NN, {
          cause: eN
        }), this.networkLost = nN, this.httpStatus = tN, this.name = "SeatRequestError"
      }
    }
    class LN extends Error {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(NN), this.code = nN, this.serverText = eN, this.name = "MatchmakeError"
      }
    }
  },
  40095: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => LN,
      e: () => dN,
      f: () => BN
    });
    var tN = eN(4543),
      ON = eN(3216),
      VN = eN(40104),
      uN = eN(8963),
      KN = eN(40110),
      HN = eN(40088),
      FN = eN(40116);
    const fN = "seat reservation expired.",
      rN = "early_leave";

    function dN(NN) {
      if (NN instanceof uN.f) return "expected";
      if (NN instanceof HN.s) return NN.networkLost ? "expected" : "unrecognised";
      if (NN instanceof HN.b) {
        if ("closed" === NN.stage && (0 === NN.code || (0, ON.d)(NN.code))) return "expected";
        if ("roomError" === NN.stage && (NN.serverText === fN || NN.serverText === rN)) return "expected"
      }
      return NN instanceof HN.b || NN instanceof HN.l ? null === (0, KN.i)(NN.code).name ? "unrecognised" : "known" : (0, tN.f)(NN) ? "expected" : NN instanceof HN.v || NN instanceof FN.e ? "known" : "unrecognised"
    }

    function LN(NN) {
      return NN instanceof uN.f ? "timedOut" : "expected" !== dN(NN) || (0, tN.f)(NN) || NN instanceof HN.b && 1001 === NN.code ? void 0 : "failed"
    }

    function BN(NN) {
      return NN instanceof HN.b && "attach" !== NN.stage ? (0, VN.d)(NN, "closed" !== NN.stage || NN.socketOpened ? "socket" : "socket_unopened") : NN instanceof HN.s ? {
        at: "seat_lost",
        code: NN.httpStatus
      } : NN instanceof HN.l || NN instanceof uN.f ? (0, VN.d)(NN, NN instanceof uN.f ? NN.leg : "seat") : void 0
    }
  },
  40119: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => fN,
      e: () => dN,
      i: () => rN
    });
    var tN = eN(40);
    const ON = "wasmJoinWarm",
      VN = 8,
      uN = 64;

    function KN(NN) {
      return "number" === typeof NN && Number.isInteger(NN) && NN >= 0 && NN <= 4294967295
    }

    function HN(NN) {
      if ("object" !== typeof NN || null === NN) return !1;
      const {
        game: nN,
        codes: eN
      } = NN;
      return "string" === typeof nN && "" !== nN && Array.isArray(eN) && eN.every(KN)
    }

    function FN(NN) {
      const nN = NN.getItem(ON);
      return Array.isArray(nN) ? nN.filter(HN).slice(0, VN) : []
    }

    function fN(NN) {
      var nN;
      const eN = FN(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.h),
        ON = null === NN ? eN[0] : eN.find((nN => nN.game === NN));
      return Uint32Array.from(null !== (nN = null === ON || void 0 === ON ? void 0 : ON.codes.slice(0, uN)) && void 0 !== nN ? nN : [])
    }

    function rN() {
      var NN, nN;
      return null !== (NN = null === (nN = FN(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tN.h)[0]) || void 0 === nN ? void 0 : nN.game) && void 0 !== NN ? NN : null
    }

    function dN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN.h;
      const HN = Array.from(nN).filter(KN).slice(0, uN);
      if ("" === NN || 0 === HN.length) return;
      const fN = FN(eN).filter((nN => nN.game !== NN));
      eN.setItem(ON, [{
        game: NN,
        codes: HN
      }, ...fN].slice(0, VN))
    }
  },
  40136: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      h: () => FN,
      l: () => LN,
      m: () => rN
    });
    var tN = eN(3145),
      ON = eN(7215),
      VN = eN(40143),
      uN = eN(40150),
      KN = eN(39653);
    const HN = 395,
      FN = 2147483648,
      fN = new Uint8Array(0);
    class rN extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class dN extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class LN {
      constructor(NN, nN, eN) {
        var tN, ON, uN, KN;
        let HN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = NN, this.build = nN, this.onFailure = eN, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.jr = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (tN = HN.fetchFile) && void 0 !== tN ? tN : NN => (0, VN.i)(NN), this.onWritten = null !== (ON = HN.onWritten) && void 0 !== ON ? ON : null, this.onTaken = null !== (uN = HN.onTaken) && void 0 !== uN ? uN : null, this.onPackFileFailed = null !== (KN = HN.onPackFileFailed) && void 0 !== KN ? KN : null, this.startupLeft = new Set(NN.startup);
        for (const VN of NN.startup) this.request(VN)
      }
      get startupDone() {
        return 0 === this.startupLeft.size
      }
      get waiting() {
        return this.ready.length
      }
      get asking() {
        return this.pending.size
      }
      get inFlight() {
        return this.pending.size - this.ready.length
      }
      get unanswered() {
        return this.written.size
      }
      get keptBytes() {
        return this.keptTotal
      }
      drawnUrl(NN) {
        return this.drawn.get(NN)
      }
      request(NN) {
        const nN = this.pending.get(NN);
        if (!0 === (null === nN || void 0 === nN ? void 0 : nN.ask)) return;
        const eN = this.cr(NN, !0);
        eN.recheck = void 0 !== nN;
        const tN = this.drawn.get(NN);
        if (void 0 !== tN) return eN.held = !0, eN.recheck = !0, void this.fetch(NN, eN, tN);
        this.fetchWanted(NN, eN)
      }
      async refresh() {
        const NN = ++this.refreshes,
          nN = new Set;
        for (const uN of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const NN of uN) 0 === (NN & VN.g) && nN.add(NN);
        const eN = [...nN];
        let tN;
        try {
          tN = await Promise.all(eN.map((NN => this.wanted(NN))))
        } catch {
          return null
        }
        if (NN !== this.refreshes) return null;
        const ON = {
          resent: 0,
          refetched: 0,
          delivered: eN.filter((NN => this.drawn.has(NN))).length
        };
        return eN.forEach(((NN, nN) => {
          const {
            url: eN,
            inPlaceOf: VN
          } = tN[nN], uN = this.pending.get(NN);
          if (void 0 !== uN) {
            if (uN.held || void 0 === uN.url) return void(uN.recheck = !0);
            if (uN.url === eN) return;
            ON.refetched++;
            const nN = this.cr(NN, uN.ask);
            return nN.recheck = uN.recheck, void this.fetch(NN, nN, eN, VN)
          }
          const KN = this.written.get(NN);
          void 0 === KN ? this.drawn.get(NN) !== (null !== eN && void 0 !== eN ? eN : void 0) && (ON.resent++, this.fetch(NN, this.cr(NN, !1), eN, VN)) : KN.url !== (null !== eN && void 0 !== eN ? eN : "") && (KN.attempt.recheck = !0)
        })), ON
      }
      taken(NN, nN) {
        const eN = new Set,
          tN = new Set;
        for (const ON of Array.from(nN)) 0 === (ON & FN) ? eN.add(ON) : tN.add((ON & ~FN) >>> 0);
        for (const [ON, VN] of this.written) VN.seq > NN || (this.written.delete(ON), eN.has(VN.seq) ? this.refusedFile(ON, VN) : this.takenFile(ON, VN, !VN.empty && !tN.has(VN.seq)))
      }
      takenFile(NN, nN, eN) {
        const {
          attempt: tN
        } = nN;
        if (eN) {
          var ON;
          this.drawn.set(NN, nN.url), this.undrawn.delete(NN), void 0 !== tN.inPlaceOf ? this.refusedPack.set(NN, tN.inPlaceOf) : tN.held || this.refusedPack.delete(NN), null === (ON = this.onTaken) || void 0 === ON || ON.call(this, NN, !0);
          const eN = this.pending.get(NN);
          if (!0 === (null === eN || void 0 === eN ? void 0 : eN.held) && eN.url !== nN.url) {
            const eN = this.cr(NN, !0);
            eN.held = !0, eN.recheck = !0, this.fetch(NN, eN, nN.url)
          }
        } else {
          var VN;
          this.drawn.has(NN) || this.undrawn.add(NN), null === (VN = this.onTaken) || void 0 === VN || VN.call(this, NN, !1)
        }
        tN.recheck && this.resendIfChanged(NN)
      }
      refusedFile(NN, nN) {
        var eN, tN;
        if (null === (eN = this.onTaken) || void 0 === eN || eN.call(this, NN, !1), this.refusedPack.set(NN, nN.url), this.pending.has(NN)) return void(null === (tN = this.onPackFileFailed) || void 0 === tN || tN.call(this, NN, BN(nN.url)));
        const ON = this.cr(NN, nN.attempt.ask);
        ON.recheck = nN.attempt.recheck, this.afterRefusal(NN, ON, nN.url)
      }
      async afterRefusal(NN, nN, eN) {
        var tN;
        let ON;
        try {
          ON = await this.wanted(NN)
        } catch (VN) {
          return void(this.pending.get(NN) === nN && this.giveUp(NN, nN, eN, VN))
        }
        this.pending.get(NN) === nN && (ON.inPlaceOf !== eN ? nN.ask || (null !== (tN = ON.url) && void 0 !== tN ? tN : void 0) !== this.drawn.get(NN) ? this.fetch(NN, nN, ON.url, ON.inPlaceOf) : this.pending.delete(NN) : this.fallBack(NN, nN, eN, BN(eN)))
      }
      cr(NN, nN) {
        const eN = {
          url: void 0,
          ask: nN,
          held: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(NN, eN);
        for (let tN = this.ready.length - 1; tN >= 0; tN--) this.ready[tN].file === NN && this.ready.splice(tN, 1);
        return eN
      }
      async wanted(NN) {
        const nN = await this.files.url(NN);
        return null !== nN && this.refusedPack.get(NN) === nN ? {
          url: await this.files.shippedUrl(NN),
          inPlaceOf: nN
        } : {
          url: nN,
          inPlaceOf: void 0
        }
      }
      fetchWanted(NN, nN) {
        const eN = this.files.url(NN);
        eN instanceof Promise ? eN.then((eN => {
          this.fetchFound(NN, nN, eN)
        }), (eN => {
          this.pending.get(NN) === nN && this.giveUp(NN, nN, "", eN)
        })) : this.fetchFound(NN, nN, eN)
      }
      fetchFound(NN, nN, eN) {
        null !== eN && this.refusedPack.get(NN) === eN ? Promise.resolve(this.files.shippedUrl(NN)).then((tN => {
          this.fetch(NN, nN, tN, eN)
        }), (tN => {
          this.pending.get(NN) === nN && this.giveUp(NN, nN, eN, tN)
        })) : this.fetch(NN, nN, eN)
      }
      fetch(NN, nN, eN, tN) {
        this.pending.get(NN) === nN && (nN.url = eN, nN.inPlaceOf = tN, null !== eN ? this.load(NN, nN, eN) : this.buildFile(NN, nN, "", fN))
      }
      load(NN, nN, eN) {
        const tN = this.jr.get(NN);
        (null === tN || void 0 === tN ? void 0 : tN.url) !== eN ? this.fetchFile(eN).then((tN => {
          var ON, VN;
          this.pending.get(NN) === nN && (this.keptTotal += tN.byteLength - (null !== (ON = null === (VN = this.jr.get(NN)) || void 0 === VN ? void 0 : VN.glb.byteLength) && void 0 !== ON ? ON : 0), this.jr.set(NN, {
            url: eN,
            glb: tN
          }), this.buildFile(NN, nN, eN, tN))
        }), (tN => {
          this.pending.get(NN) === nN && this.fallBack(NN, nN, eN, tN)
        })) : this.buildFile(NN, nN, eN, tN.glb)
      }
      buildFile(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const uN = tN.byteLength > 0 && (0, VN.k)(eN) ? (NN | VN.e) >>> 0 : NN;
        this.queueRecord(NN, nN, eN, tN, this.build(uN, tN), ON)
      }
      queueRecord(NN, nN, eN, tN, VN, KN) {
        VN.then((VN => {
          if (this.pending.get(NN) !== nN) return;
          if (ON.p + (0, ON.He)(VN.byteLength) > ON.Pc) return void this.ringRefused(NN, nN, eN, new rN(`${jN(eN)}'s record is ${VN.byteLength-uN.c} bytes, past the cmd ring's ${ON.Pc}`), KN);
          const HN = {
            file: NN,
            url: eN,
            payload: VN,
            glb: tN,
            attempt: nN
          };
          KN ? this.ready.unshift(HN) : this.ready.push(HN)
        }))
      }
      async fallBack(NN, nN, eN, tN) {
        var ON;
        let VN = null,
          uN = tN;
        try {
          VN = await this.files.shippedUrl(NN)
        } catch (KN) {
          uN = KN
        }
        this.pending.get(NN) === nN && (null !== VN && VN !== eN ? (null === (ON = this.onPackFileFailed) || void 0 === ON || ON.call(this, NN, tN), nN.ask || this.drawn.get(NN) !== VN ? (nN.url = VN, nN.inPlaceOf = eN, this.load(NN, nN, VN)) : this.pending.delete(NN)) : this.giveUp(NN, nN, eN, uN))
      }
      ringRefused(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, VN.k)(eN) ? this.fallBack(NN, nN, eN, tN): this.giveUp(NN, nN, eN, tN, ON)
      }
      giveUp(NN, nN, eN, ON) {
        let VN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: NN,
          url: jN(eN),
          error: ON,
          startup: this.startupLeft.has(NN)
        }), nN.ask || !this.drawn.has(NN) ? (0, tN.X)(ON) ? this.queueRecord(NN, nN, eN, fN, Promise.resolve((0, uN.i)(NN, (0, KN.o)(ON))), VN) : this.buildFile(NN, nN, eN, fN, VN) : this.pending.delete(NN)
      }
      async resendIfChanged(NN) {
        var nN;
        if (0 !== (NN & VN.g)) return;
        let eN;
        try {
          eN = await this.wanted(NN)
        } catch {
          return
        }(null !== (nN = eN.url) && void 0 !== nN ? nN : void 0) === this.drawn.get(NN) || this.pending.has(NN) || this.written.has(NN) || this.fetch(NN, this.cr(NN, !1), eN.url, eN.inPlaceOf)
      }
      drain(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === NN) return;
        let eN = 0,
          tN = 0;
        for (; tN < this.ready.length && eN < 262144;) {
          const KN = this.ready[tN];
          if (this.written.has(KN.file)) {
            tN++;
            continue
          }
          const fN = this.nextSeq;
          new DataView(KN.payload.buffer, KN.payload.byteOffset, KN.payload.byteLength).setUint32(uN.e, fN, !0);
          const dN = KN.attempt.held && KN.glb.byteLength > 0 && this.drawn.get(KN.file) === KN.url;
          if (NN(HN, dN ? 1 : 0, KN.payload)) {
            if (this.nextSeq = fN >= FN - 1 ? 1 : fN + 1, this.ready.splice(tN, 1), eN += KN.payload.byteLength, this.pending.delete(KN.file), this.startupLeft.delete(KN.file), this.written.set(KN.file, {
                seq: fN,
                url: KN.url,
                empty: 0 === KN.glb.byteLength,
                attempt: KN.attempt
              }), KN.glb.byteLength > 0) try {
              var ON;
              null === (ON = this.onWritten) || void 0 === ON || ON.call(this, KN.file, KN.glb)
            } catch (VN) {
              console.warn("ModelFeed: reading the file's images failed", VN)
            }
          } else {
            if (null === nN || 0 === KN.glb.byteLength || nN(KN.payload.byteLength)) return;
            this.ready.splice(tN, 1);
            const NN = new rN(`${jN(KN.url)}'s record is ${KN.payload.byteLength-uN.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(KN.file, KN.attempt, KN.url, NN, !0)
          }
        }
      }
    }

    function BN(NN) {
      return new dN(`presentation refused ${jN(NN)}`)
    }

    function jN(NN) {
      return NN.startsWith("data:") ? `${NN.slice(0,Math.min(Math.max(NN.indexOf(","),5),64))},...` : NN
    }
  },
  40143: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN,
      i: () => fN,
      k: () => KN,
      m: () => FN,
      n: () => HN
    });
    var tN = eN(3145),
      ON = eN(5676);
    const VN = 2147483648,
      uN = 1073741824;

    function KN(NN) {
      return NN.startsWith("data:")
    }

    function HN(NN) {
      let {
        onTableFailed: nN,
        packUrl: eN
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const tN = FN();
      tN.catch((NN => {
        null === nN || void 0 === nN || nN(NN)
      }));
      const ON = async nN => (await tN).fileUrl((nN & ~VN) >>> 0, NN);
      return {
        startup: [],
        url: async NN => {
          if (eN && 0 === (NN & VN)) {
            const nN = await tN,
              ON = nN.filePackName(NN),
              VN = null === ON || "lifeform" === nN.fileSource(NN) ? null : eN(ON);
            if (null !== VN) return VN
          }
          return ON(NN)
        },
        shippedUrl: ON
      }
    }

    function FN() {
      return eN.e(55).then((() => eN(46601)))
    }
    async function fN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return NN.startsWith("data:") ? (0, ON.b)(NN.slice(NN.indexOf(",") + 1), nN) : (0, tN.L)(NN, {
        spare: nN
      })
    }
  },
  40150: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => HN,
      e: () => FN,
      g: () => BN,
      i: () => dN,
      l: () => rN,
      m: () => LN
    });
    const tN = 826427981,
      ON = 1,
      VN = 2,
      uN = 44,
      KN = 58,
      HN = 8,
      FN = 4;

    function fN(NN, nN, eN) {
      const ON = (new TextEncoder).encode(eN),
        VN = HN + 4 * (nN.length + 2),
        uN = new Uint8Array(VN + (ON.byteLength + 3 & -4)),
        KN = new DataView(uN.buffer);
      return KN.setUint32(0, NN, !0), KN.setUint32(HN, tN, !0), nN.forEach(((NN, nN) => {
        KN.setUint32(HN + 4 * (nN + 1), NN, !0)
      })), KN.setUint32(VN - 4, ON.byteLength, !0), uN.set(ON, VN), uN
    }

    function rN(NN, nN) {
      return fN(NN, [VN], nN)
    }

    function dN(NN, nN) {
      return fN(NN, [ON, KN], nN)
    }

    function LN(NN, nN) {
      return fN(NN, [ON, uN], nN)
    }

    function BN(NN) {
      const nN = HN;
      if (NN.byteLength < nN + 12) return !1;
      const eN = new DataView(NN.buffer, NN.byteOffset, NN.byteLength);
      return eN.getUint32(nN, !0) === tN && eN.getUint32(nN + 4, !0) === ON && eN.getUint32(nN + 8, !0) === uN
    }
  },
  39941: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => fN,
      h: () => uN,
      l: () => HN
    });
    var tN = eN(39653);
    class ON extends Error {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${NN}: the module trapped${eN?" in an earlier call":""}: ${String(nN)}`, {
          cause: nN
        }), this.site = NN, this.trap = nN, this.earlier = eN, this.name = "ModuleTrapError", nN instanceof Error && void 0 !== nN.stack && (this.stack = `${this.name}: ${this.message}\n${nN.stack}`)
      }
    }
    const VN = new WeakMap;

    function uN(NN) {
      return VN.has(NN)
    }

    function KN(NN, nN) {
      VN.has(NN) || VN.set(NN, nN)
    }

    function HN(NN, nN) {
      return !!(0, tN.k)(nN) && (KN(NN, nN), !0)
    }
    const FN = [
      ["error", NN => NN.error],
      ["unhandledrejection", NN => NN.reason]
    ];

    function fN(NN, nN, eN) {
      let uN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return VN.has(NN) ? Promise.reject(new ON(nN, VN.get(NN), !0)) : new Promise(((VN, HN) => {
        const fN = eN => {
            KN(NN, eN), LN(), HN(new ON(nN, eN))
          },
          rN = NN => {
            NN instanceof WebAssembly.RuntimeError ? fN(NN) : (LN(), HN(NN))
          },
          dN = FN.map((NN => {
            let [nN, eN] = NN;
            return [nN, NN => {
              const nN = eN(NN);
              (0, tN.k)(nN) && fN(nN)
            }]
          })),
          LN = () => {
            for (const [NN, nN] of dN) null === uN || void 0 === uN || uN.removeEventListener(NN, nN)
          };
        for (const [NN, nN] of dN) null === uN || void 0 === uN || uN.addEventListener(NN, nN);
        let BN;
        try {
          BN = eN()
        } catch (jN) {
          return void rN(jN)
        }
        BN.then((NN => {
          LN(), VN(NN)
        }), rN)
      }))
    }
  },
  39922: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => kN,
      e: () => vN,
      g: () => Nn,
      j: () => zN,
      k: () => pN,
      l: () => SN,
      o: () => MN,
      q: () => lN,
      t: () => aN,
      v: () => un,
      y: () => Vn,
      A: () => WN,
      B: () => UN,
      F: () => EN,
      G: () => Kn,
      I: () => mN,
      J: () => nn,
      L: () => qN,
      M: () => PN,
      O: () => Hn
    });
    var tN = eN(145),
      ON = eN(21),
      VN = eN(6082),
      uN = eN(812),
      KN = eN(1131),
      HN = eN(1017),
      FN = eN(40),
      fN = eN(1091),
      rN = eN(997),
      dN = eN(39927),
      LN = eN(39953),
      BN = eN(39967),
      jN = eN(39959),
      TN = eN(935),
      hN = eN(125),
      RN = eN(39998);
    const XN = 1,
      YN = new Set(["intel_gen7_8", "intel_gen9"]),
      gN = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      JN = YN;

    function iN(NN) {
      return function(NN, nN, eN, tN) {
        if ("webgl" !== NN || "windows" !== nN) return;
        const ON = tN();
        return null !== ON && (YN.has(ON) || gN.has(ON) && "capped" === eN) ? XN : void 0
      }(NN.backend, (0, hN.pageOperatingSystem)(), TN.c.khr_warm_links_v1, (() => (0, RN.c)(NN)))
    }

    function wN(NN) {
      return function(NN, nN, eN) {
        if ("android" === nN) return !1;
        if ("webgl" !== NN || "windows" !== nN) return;
        const tN = eN();
        return (null === tN || !JN.has(tN)) && void 0
      }(NN.backend, (0, hN.pageOperatingSystem)(), (() => (0, RN.c)(NN)))
    }
    var ZN = eN(40003),
      bN = (eN(40041), eN(40174)),
      GN = eN(40021),
      sN = eN(39961);
    const cN = "wasmJoinBuild";
    let oN = null,
      yN = null,
      CN = null;

    function MN(NN) {
      CN = NN
    }
    let DN = !1;

    function pN() {
      DN = !0
    }

    function vN() {
      return DN
    }
    let IN = !1;

    function SN() {
      IN = !0
    }

    function kN() {
      return IN
    }

    function UN() {
      return CN
    }
    let QN = null;

    function lN(NN) {
      QN = NN, (0, HN.e)(NN), fN.e.noteOpened()
    }
    const xN = "wasmClientRenderLost";

    function aN() {
      FN.i.setItem(xN, !0)
    }

    function PN() {
      return !0 === FN.i.getItem(xN)
    }

    function EN() {
      return QN
    }

    function mN() {
      if (null === oN) {
        FN.h.removeItem("wasmLastPick"), FN.h.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, HN.m)(), oN = (0, rN.o)().then((() => (0, dN.D)(ZN.g))).then((NN => (fN.e.notePick(NN), null === NN || (0, dN.l)(NN) || (yN = bN.e[NN.backend], ON.d.followGameGpu("webgpu" === NN.backend ? NN.adapter : null), "webgpu" === NN.backend && (0, GN.d)()), NN)))
      }
      return oN
    }

    function WN() {
      return yN
    }

    function zN(NN) {
      return NN ? NN.load() : Promise.resolve().then((function() {
        var NN = new Error("Cannot find module '@bloxd/wasm/client'");
        throw NN.code = "MODULE_NOT_FOUND", NN
      })).then((NN => NN.bloxdWasmClient))
    }

    function qN(NN) {
      FN.h.setItem(cN, NN)
    }

    function AN(NN, nN) {
      const eN = FN.h.getItem(cN);
      return null === eN ? function(NN) {
        if (void 0 !== (0, tN.c)(NN, "webgpu") && (0, dN.z)()) return "webgpu";
        return !1 === (0, uN.p)() ? "webgl1" : "webgl"
      }(NN) : "none" === eN ? null : "string" === typeof eN && void 0 !== (0, tN.c)(NN, eN) ? eN : (nN && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(eN)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function Nn() {
      if (null === ZN.g) return zN(null);
      const NN = AN(ZN.g, !0);
      return null === NN ? null : ZN.g[NN]()
    }

    function nn() {
      null === oN && null !== ZN.g && "webgl" === AN(ZN.g, !1) && (0, sN.e)()
    }
    let en = null,
      tn = null,
      On = null;

    function Vn() {
      return en ??= mN().then((async NN => {
        const nN = null !== NN && !(0, dN.l)(NN),
          eN = nN ? iN(NN) : void 0,
          tN = {
            indirectHangs: nN && await (0, dN.M)(NN, window.location.search),
            storagePullBreaks: nN && (0, dN.X)(NN, window.location.search),
            splitPassBreaks: nN && (0, dN.V)(NN, window.location.search),
            earlySky: nN && (0, dN.L)(NN, window.location.search),
            instancedTerrain: nN ? (0, dN.Q)(NN, window.location.search) : null,
            cellLight: nN && await (0, VN.i)("cellLight"),
            framesAhead: (0, dN.f)(window.location.search, nN ? NN : null),
            webGpuRestores: !nN || (0, dN.$)(NN, (0, BN.e)()),
            bufferCopiesCrash: nN && (0, dN.H)(NN, window.location.search),
            firstVertex: nN ? (0, LN.f)(NN.backend, window.location.search) : void 0,
            khrWarmLinks: eN,
            khrWarmGate: (ON = eN, function(NN, nN) {
              return (void 0 === NN || "gate_off" !== nN) && void 0
            }(ON, TN.c.khr_warm_gate_v1)),
            underwaterTwins: nN ? wN(NN) : void 0,
            heldFrames: nN ? (0, jN.u)((0, jN.r)(NN.backend), (0, dN.U)(NN, window.location.search) | (0, dN._)(NN, window.location.search)) : void 0,
            lifeformFold: nN ? (0, dN.R)(NN, window.location.search) : null,
            iosWebKit15: nN ? (0, KN.b)() : void 0
          };
        var ON;
        return tn = tN.indirectHangs, On = !tN.webGpuRestores, tN
      })), en
    }

    function un() {
      return tn
    }

    function Kn() {
      return On
    }
    async function Hn() {
      const NN = null === oN ? null : await oN;
      return null !== NN && (0, dN.l)(NN) && (oN = null, en = null, tn = null, On = null), mN()
    }
  },
  39953: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      f: () => VN
    });
    var tN = eN(921);
    const ON = "provokingVertex";

    function VN(NN, nN) {
      if ("webgl" !== NN) return;
      const eN = new URLSearchParams(nN).get(ON);
      return "first" === eN || "last" !== eN && null
    }
    const uN = new WeakSet;

    function KN(NN, nN) {
      var eN, ON;
      let VN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (eN = null === (ON = globalThis.navigator) || void 0 === ON ? void 0 : ON.userAgent) && void 0 !== eN ? eN : "";
      try {
        !1 === nN || uN.has(NN) || (uN.add(NN), NN.addEventListener("webglcontextrestored", (() => {
          KN(NN, nN, VN)
        })));
        const eN = NN.getContext("webgl2");
        if (null === eN || eN.isContextLost()) return !1;
        if (!(null !== nN && void 0 !== nN ? nN : function(NN, nN) {
            var eN, ON;
            const VN = NN.getExtension("WEBGL_debug_renderer_info");
            if (null === VN) return !1;
            return function(NN, nN, eN) {
              return eN.includes("Windows") && "adreno_6" === (0, tN.n)(NN, nN)
            }(String(null !== (eN = NN.getParameter(VN.UNMASKED_VENDOR_WEBGL)) && void 0 !== eN ? eN : ""), String(null !== (ON = NN.getParameter(VN.UNMASKED_RENDERER_WEBGL)) && void 0 !== ON ? ON : ""), nN)
          }(eN, VN))) return !1;
        const ON = eN.getExtension("WEBGL_provoking_vertex");
        return null !== ON && (ON.provokingVertexWEBGL(ON.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (HN) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", HN), !1
      }
    }
  },
  39963: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => FN,
      f: () => KN,
      g: () => fN,
      j: () => uN
    });
    var tN = eN(1024),
      ON = eN(1038);
    let VN;

    function uN(NN) {
      var nN;
      const eN = VN;
      return VN = void 0, null !== (nN = HN(NN)) && void 0 !== nN ? nN : eN
    }

    function KN(NN) {
      try {
        const nN = HN(NN);
        void 0 !== nN && (VN = nN, (0, ON.h)((0, tN.p)(nN.reason, nN.message)))
      } catch (nN) {
        console.warn("Couldn't keep the WebGPU loss's cause", nN)
      }
    }

    function HN(NN) {
      var nN;
      const eN = null === NN || void 0 === NN || null === (nN = NN.uKN) || void 0 === nN ? void 0 : nN.call(NN),
        tN = null === NN || void 0 === NN ? void 0 : NN.VKN();
      if (void 0 === tN) return;
      const ON = new Error(tN);
      return void 0 !== eN && (ON.reason = eN), ON
    }

    function FN(NN) {
      return NN instanceof Error ? NN : void 0
    }

    function fN(NN, nN) {
      return "lost" !== NN && "frames_refused" !== NN ? {} : (0, tN.p)("frames_refused" === NN ? NN : null === nN || void 0 === nN ? void 0 : nN.reason, null === nN || void 0 === nN ? void 0 : nN.message)
    }
  },
  40017: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => DN,
      g: () => oN,
      i: () => cN,
      j: () => sN,
      k: () => bN,
      n: () => YN,
      o: () => XN,
      q: () => MN,
      r: () => SN,
      s: () => IN,
      w: () => kN
    });
    var tN = eN(7217),
      ON = eN(40021),
      VN = eN(37240);
    const uN = 1,
      KN = 18,
      HN = 19,
      FN = 20,
      fN = 21,
      rN = 22,
      dN = 23,
      LN = 24,
      BN = {
        [uN]: "link",
        2: "draw",
        3: "draw base vertex",
        4: "draw no index buffer",
        7: "draw missing block",
        8: "draw small binding",
        9: "draw missing texture",
        10: "draw no texture storage",
        11: "draw missing sampler",
        12: "draw missing vertex buffer",
        13: "draw short constant",
        15: "draw no zero buffer",
        16: "draw feedback loop",
        17: "draw range past end",
        [KN]: "retry linked",
        [HN]: "fallback linked",
        [FN]: "fallback failed",
        [fN]: "link stalled",
        [rN]: "link left pending",
        [dN]: "moved to general",
        [LN]: "moved to unlit",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function jN(NN, nN, eN) {
      return NN === KN ? "program retry" : NN === uN ? "program link" : NN === fN ? "program link stall" : NN === rN ? "program link pending" : NN === HN || NN === FN || NN === dN || NN === LN ? `program ${nN} ${eN}` : "program"
    }
    const TN = 6,
      hN = 7,
      RN = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [TN]: "meshes pack retry recovered",
        [hN]: "meshes pack retry failed"
      };

    function XN(NN, nN) {
      return NN !== tN.k.RenderInternal ? null : nN === TN ? "recovered" : nN === hN ? "failed" : null
    }

    function YN(NN) {
      return "recovered" === NN ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const gN = {
        0: "transform",
        1: "object",
        2: "instance batch",
        3: "material",
        4: "terrain part",
        5: "particle system",
        6: "geometry",
        7: "texture",
        9: "shader pack",
        10: "text plane",
        11: "object chunk"
      },
      JN = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      iN = {
        13: "underwater twins path",
        15: "underwater twins built"
      },
      wN = {
        11: "none read after view",
        12: "some read after view"
      },
      ZN = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...wN,
        ...iN,
        14: "underwater twins tripped"
      };

    function bN(NN, nN) {
      return NN === tN.k.RenderSerialLinks && void 0 !== iN[nN]
    }
    const GN = {
      8: "view",
      9: "minute",
      10: "loss"
    };

    function sN(NN, nN) {
      return NN === tN.k.RenderSerialLinks && void 0 !== wN[nN]
    }

    function cN(NN, nN) {
      return NN === tN.k.RenderInternal && (nN >>> 8 & 255) === rN
    }

    function oN(NN, nN) {
      return NN === tN.k.RenderSerialLinks && void 0 !== GN[15 & nN]
    }
    const yN = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function CN(NN, nN) {
      var eN;
      return null !== (eN = NN[nN]) && void 0 !== eN ? eN : (0, VN.b)(nN)
    }

    function MN() {
      return (0, VN.b)((0, ON.b)())
    }

    function DN(NN, nN) {
      switch (NN) {
        case tN.k.RenderSceneRowNotDrawn:
          return {
            words: ` ${CN(gN,nN)}`, instance: String(nN), group: String(NN)
          };
        case tN.k.RenderChunkMeshNotDrawn: {
          const eN = 0 === (128 & nN) ? "" : " shortage",
            tN = nN >>> 8;
          return {
            words: ` ${CN(JN,127&nN)}${eN}${0===tN?"":` kind ${(0,VN.b)(tN)}`}`,
            instance: String(nN),
            group: String(NN)
          }
        }
        case tN.k.RenderInternal: {
          const eN = CN(RN, 255 & nN),
            tN = nN >>> 8 & 255;
          if (0 === tN) {
            const tN = XN(NN, nN);
            return null !== tN ? {
              words: ` ${eN}`,
              instance: String(nN),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: tN
              }
            } : {
              words: ` ${eN}`,
              instance: String(nN),
              group: String(NN)
            }
          }
          const ON = CN(BN, tN),
            uN = nN >>> 16;
          return {
            words: ` ${eN} ${ON} program ${(0,VN.b)(uN)}`,
            instance: `${eN} ${ON} ${uN}`,
            group: jN(tN, ON, eN),
            gpuDetails: {
              programFailure: ON,
              program: String(uN)
            }
          }
        }
        case tN.k.RenderSerialLinks: {
          if (oN(NN, nN)) {
            const NN = function(NN) {
              const nN = (nN, eN) => (0, VN.b)(NN >>> nN & (1 << eN) - 1),
                eN = NN >>> 30 & 1 ? " restored" : "";
              return `link census ${GN[15&NN]} linked ${nN(22,8)} failed ${nN(4,6)} retried ${nN(10,6)} fallback ${nN(16,6)}${eN}`
            }(nN);
            return {
              words: ` ${NN}`,
              instance: String(15 & nN),
              group: "link census",
              gpuDetails: {
                linkCensus: NN
              }
            }
          }
          const eN = CN(ZN, nN);
          return {
            words: ` ${eN}`,
            instance: String(nN),
            group: String(NN),
            gpuDetails: {
              serialLinks: eN
            }
          }
        }
        case tN.k.RenderGlErrorAfterRestore: {
          const eN = CN(yN, 65535 & nN),
            tN = nN >>> 16,
            ON = 65535 !== tN;
          return {
            words: ` ${eN}${ON?` program ${(0,VN.b)(tN)}`:""}`,
            instance: String(nN),
            group: String(NN),
            gpuDetails: ON ? {
              glError: eN,
              program: String(tN)
            } : {
              glError: eN
            }
          }
        }
        default:
          return null
      }
    }
    const pN = 2,
      vN = new Map;

    function IN(NN) {
      let {
        group: nN,
        instance: eN
      } = NN, tN = vN.get(nN);
      return void 0 === tN && (tN = [], vN.set(nN, tN)), !tN.includes(eN) && (tN.length >= pN || (tN.push(eN), !1))
    }

    function SN() {
      return vN.size > 0
    }

    function kN() {
      vN.clear()
    }
  },
  40003: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      g: () => VN
    });
    var tN = eN(40010);
    const ON = new WeakSet;
    const VN = {
        webgpu: async () => (function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === NN || ON.has(NN.prototype)) return;
          ON.add(NN.prototype);
          const nN = NN.prototype.requestDevice;
          NN.prototype.requestDevice = function(NN) {
            var eN;
            const ON = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.requiredLimits) && void 0 !== eN ? eN : {},
              VN = Object.keys(ON).filter((NN => !(NN in this.limits)));
            if (0 === VN.length) return nN.call(this, NN);
            const uN = Object.fromEntries(Object.entries(ON).filter((NN => {
              let [nN] = NN;
              return nN in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${VN.join(", ")}`), (0, tN.reportDroppedRequiredLimits)(VN), nN.call(this, {
              ...NN,
              requiredLimits: uN
            })
          }
        }(), (await eN.e(8).then((() => eN(46559)))).bloxdWasmWebgpu),
        webgl: async () => (await eN.e(6).then((() => eN(46571)))).bloxdWasmWebgl,
        webgl1: async () => (await eN.e(7).then((() => eN(46578)))).bloxdWasmWebgl1
      },
      uN = async () => (await eN.e(5).then((() => eN(46588)))).compileAnimationPackInWasm
  },
  39998: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN
    });
    var tN = eN(921),
      ON = eN(125),
      VN = eN(812);
    const uN = new Set(["android", "ios"]);
    let KN = null;

    function HN() {
      return KN ??= function() {
        let NN = null;
        try {
          var nN, eN, ON;
          const uN = document.createElement("canvas"),
            KN = {
              powerPreference: VN.d
            };
          if (NN = null !== (nN = uN.getContext("webgl2", KN)) && void 0 !== nN ? nN : uN.getContext("webgl", KN), !NN) return null;
          const HN = NN.getExtension("WEBGL_debug_renderer_info");
          if (!HN) return "unknown";
          const FN = String(null !== (eN = NN.getParameter(HN.UNMASKED_RENDERER_WEBGL)) && void 0 !== eN ? eN : "");
          return "" === FN ? "unknown" : (0, tN.n)(String(null !== (ON = NN.getParameter(HN.UNMASKED_VENDOR_WEBGL)) && void 0 !== ON ? ON : ""), FN)
        } catch {
          return null
        } finally {
          try {
            var uN, KN;
            null === (uN = NN) || void 0 === uN || null === (KN = uN.getExtension("WEBGL_lose_context")) || void 0 === KN || KN.loseContext()
          } catch {}
        }
      }(), KN
    }

    function FN(NN) {
      const nN = (0, ON.pageOperatingSystem)();
      return null === nN ? null : function(NN, nN, eN) {
        const ON = "software_adapter" === NN.reason ? null : NN.adapter,
          VN = null === ON || "" === ON.vendor ? null : (0, tN.k)(ON.vendor, ON.architecture);
        return null !== VN && "other_intel" !== VN ? VN : uN.has(nN) ? null : eN()
      }(NN, nN, HN)
    }
  },
  40116: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN,
      g: () => gN
    });
    var tN = eN(9126),
      ON = eN(27),
      VN = eN(6169),
      uN = eN(7217),
      KN = eN(40119),
      HN = eN(9117),
      FN = eN(40128);

    function fN(NN, nN) {
      const eN = (0, HN.e)(nN.variants);
      return NN.setShaderPack(eN.variantFlags, eN.hooks, eN.moduleCodes, (0, FN.F)(nN.layers), FN.o[nN.policy], nN.keepCircleShadows)
    }
    const rN = 0,
      dN = 1,
      LN = 2,
      BN = 4,
      jN = "shaderPack:failedToCompile";
    class TN extends Error {
      constructor(NN) {
        super(`the shader pack can't run in this game: ${NN}`), this.messageKey = NN, this.name = "ShaderPackJoinError"
      }
    }
    const hN = "strict";

    function RN(NN) {
      var nN;
      return null !== (nN = NN.harnessPolicy) && void 0 !== nN ? nN : hN
    }
    class XN {
      constructor(NN) {
        this.deps = NN, this.pagePack = void 0, this.loaded = null, this.policy = hN, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = NN.load().catch((nN => (NN.warn("the shader pack could not load: the game draws without it", nN), {
          status: "none"
        }))).then((async NN => (this.loaded = NN, "active" === NN.status && (this.handOverToPreviews(NN.pack, RN(NN)), this.policy = await this.homePolicy(NN), this.handOver()), NN)))
      }
      async join(NN) {
        this.leave();
        const nN = this.game,
          [eN, ON] = await Promise.all([this.pagePack, this.policyOf(NN)]);
        if (nN !== this.game || "none" === eN.status) return null;
        const VN = "active" === eN.status ? eN.pack.variants : eN.variants,
          uN = (0, tN.p)(VN, ON);
        if (uN && "active" === eN.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (uN) {
          const NN = this.cantRun(eN, ON);
          if (null !== NN) return NN
        } else if ("blocked" === eN.status || null === this.deps.core) return null;
        return this.policy = ON, this.handOver(), uN && this.refused ? jN : (this.joined = !0, this.offInThisGame = !uN, null)
      }
      async joinWithoutGame() {
        this.leave();
        const NN = await this.pagePack;
        if ("active" !== NN.status) return;
        const nN = RN(NN);
        nN !== this.policy && (this.policy = nN, this.handOver())
      }
      async replay(NN) {
        const nN = this.join(NN);
        this.replayGame = this.game;
        const eN = await nN;
        null === eN ? this.playable() : this.deps.failInGame(eN, !1)
      }
      cantRun(NN, nN) {
        const {
          core: eN,
          noWebGpu: tN
        } = this.deps;
        if ("blocked" === NN.status) {
          return "shaderPack:failedUnchecked" === NN.messageKey && null === eN && tN.noAdapter ? tN.messageKey : NN.messageKey
        }
        return this.refused || this.failedPolicies.has(nN) ? jN : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var NN;
        return this.runsInJoinedGame() && "active" === (null === (NN = this.loaded) || void 0 === NN ? void 0 : NN.status) ? function(NN, nN) {
          const eN = NN.filter((NN => (0, tN.p)([NN], nN))),
            ON = NN => eN.some((nN => nN[NN]));
          return {
            sceneDepth: ON("sceneDepth"),
            sunShadow: ON("sunShadow"),
            airShadow: ON("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(jN);
          else {
            null !== this.couldntRun ? this.notify(VN.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [NN, nN] of this.fallbackPolicies) nN.has(this.policy) && this.notifyFallback(NN)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(NN) {
        for (const {
            code: nN,
            detail: eN
          }
          of NN) {
          if (nN !== uN.k.RenderShaderPackNotRun) continue;
          const NN = 255 & eN;
          switch (NN) {
            case rN:
              this.refused = !0, this.failed();
              break;
            case dN:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case LN:
            case BN: {
              const nN = NN === BN ? "sky" : "model";
              let eN = this.fallbackPolicies.get(nN);
              eN || (eN = new Set, this.fallbackPolicies.set(nN, eN)), eN.add(this.policy), this.playing && this.notifyFallback(nN);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(jN) : this.failedWhileJoining = !0)
      }
      fail(NN) {
        const nN = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(NN, nN)
      }
      notifyFallback(NN) {
        this.notified.has(NN) || (this.notified.add(NN), this.notify(VN.j[NN].notice))
      }
      notify(NN, nN) {
        const eN = this.game;
        this.deps.notify(NN, (() => eN === this.game && this.joined), nN)
      }
      handOver() {
        var NN;
        const {
          core: nN
        } = this.deps;
        null !== nN && "active" === (null === (NN = this.loaded) || void 0 === NN ? void 0 : NN.status) && (fN(nN, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(NN, nN) {
        const {
          previews: eN
        } = this.deps;
        null !== eN && fN(eN, {
          ...NN,
          policy: nN
        })
      }
      homePolicy(NN) {
        const nN = this.deps.likelyGame();
        return null !== NN.harnessPolicy || null === nN ? Promise.resolve(RN(NN)) : this.policyOf(nN)
      }
      policyOf(NN) {
        return this.deps.policyOf(NN).catch((NN => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", NN), hN)))
      }
    }
    const YN = "wasmShaderPackNotice";

    function gN(NN, nN, tN, uN) {
      return Promise.resolve().then((() => eN(5303))).then((nN => {
        let {
          noteShaderPackPresetRenderer: eN
        } = nN;
        eN((() => Promise.resolve(null !== NN)))
      })).catch((NN => {
        uN("the shader pack preset test could not load", NN)
      })), ON.k.subscribe(YN, (NN => {
        let {
          translationKey: nN,
          stillCurrent: eN,
          reasonKey: tN
        } = NN;
        eN() && ON.k.dr("chat", (0, VN.n)(nN, tN))
      })), new XN({
        load: JN,
        policyOf: iN,
        likelyGame: KN.i,
        core: NN,
        previews: nN,
        noWebGpu: tN,
        notify: (NN, nN, eN) => {
          const tN = {
            translationKey: NN,
            stillCurrent: nN,
            reasonKey: eN
          };
          ON.k.dr(YN, tN, !0)
        },
        failInGame: (NN, nN) => {
          nN && eN.e(294).then((() => eN(43585))).then((NN => {
            let {
              reportShaderPackFailedInGame: nN
            } = NN;
            nN()
          })).catch((NN => {
            uN("the shader pack's failure could not be reported", NN)
          })), ON.k.dr(VN.g, NN)
        },
        warn: uN
      })
    }
    async function JN() {
      const [{
        shaderPackPage: NN,
        harnessShaderPackMode: nN
      }, {
        shaderPackTextures: tN
      }] = await Promise.all([Promise.resolve().then((() => eN(5279))), Promise.resolve().then((() => eN(5307)))]), ON = await NN.load();
      return "active" !== ON.status ? ON : {
        status: "active",
        pack: {
          variants: ON.pack.variants,
          layers: tN().layers,
          keepCircleShadows: ON.pack.keepCircleShadows
        },
        harnessPolicy: nN()
      }
    }
    async function iN(NN) {
      var nN;
      const [{
        shaderPackPage: tN,
        harnessShaderPackMode: ON
      }, {
        getShaderPackPolicy: VN
      }] = await Promise.all([Promise.resolve().then((() => eN(5279))), eN.e(122).then((() => eN(55351)))]);
      return await tN.load(), null !== (nN = ON()) && void 0 !== nN ? nN : VN(NN)
    }
  },
  40154: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => KN,
      c: () => TN,
      d: () => HN,
      h: () => FN,
      k: () => fN,
      m: () => dN
    });
    var tN = eN(39777),
      ON = eN(40160);
    const VN = "atlas:",
      uN = 3e4;
    class KN extends Error {
      constructor(NN, nN) {
        super(`fetching ${NN} answered HTTP ${nN}`), this.url = NN, this.status = nN, this.name = "TerrainTextureFetchError"
      }
    }

    function HN(NN) {
      if (!NN.startsWith(VN)) return null;
      const nN = Number(NN.slice(VN.length));
      return Number.isInteger(nN) && nN >= 0 ? nN : null
    }
    async function FN() {
      const NN = await eN.e(268).then((() => eN(37637)));
      return {
        atlasSheets: NN.blockAtlasUrls,
        texture: nN => {
          var eN, tN, VN;
          return null !== (eN = null !== (tN = null !== (VN = NN.animatedBlockTextures[nN]) && void 0 !== VN ? VN : NN.rotatedBlockTextures[nN]) && void 0 !== tN ? tN : ON.b[nN]) && void 0 !== eN ? eN : null
        }
      }
    }
    async function fN(NN) {
      const nN = new AbortController,
        eN = setTimeout((() => {
          nN.abort(new DOMException(`${NN} took over ${uN} ms`, "TimeoutError"))
        }), uN);
      let tN;
      try {
        const eN = await fetch(NN, {
          signal: nN.signal
        });
        if (!eN.ok) throw new KN(NN, eN.status);
        tN = await eN.blob()
      } finally {
        clearTimeout(eN)
      }
      const ON = await createImageBitmap(tN, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return dN(ON)
      } finally {
        ON.close()
      }
    }
    const rN = 8192;

    function dN(NN) {
      const {
        width: nN,
        height: eN
      } = NN, ON = Math.max(1, Math.min(eN, rN)), VN = (0, tN.c)(nN, ON, {
        willReadFrequently: !0
      });
      if (!VN) throw new Error("no 2D context to read the texture back");
      VN.globalCompositeOperation = "copy";
      const uN = new Uint8Array(nN * eN * 4);
      for (let tN = 0; tN < eN; tN += ON) {
        const KN = Math.min(ON, eN - tN);
        VN.drawImage(NN, 0, tN, nN, KN, 0, 0, nN, KN), uN.set(VN.getImageData(0, 0, nN, KN).data, tN * nN * 4)
      }
      return {
        width: nN,
        height: eN,
        pixels: uN
      }
    }
    async function LN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fN;
      const tN = [],
        ON = await Promise.all(NN.map((async NN => {
          var ON, uN;
          const KN = null !== (ON = null === (uN = nN.decoded) || void 0 === uN ? void 0 : uN.call(nN, NN)) && void 0 !== ON ? ON : null,
            FN = null === KN ? function(NN, nN) {
              if (NN.startsWith(VN)) {
                var eN;
                const tN = HN(NN);
                return null === tN ? null : null !== (eN = nN.atlasSheets[tN]) && void 0 !== eN ? eN : null
              }
              return nN.texture(NN)
            }(NN, nN) : null,
            fN = null !== KN && void 0 !== KN ? KN : null === FN ? null : eN(FN);
          if (null === fN) return tN.push({
            name: NN,
            url: FN,
            error: new Error(`no URL for terrain texture ${NN}`)
          }), null;
          try {
            const nN = await fN;
            if (nN.pixels.byteLength !== nN.width * nN.height * 4) throw new Error(`decoded ${nN.pixels.byteLength} bytes for ${nN.width}x${nN.height} texels`);
            return {
              name: NN,
              texture: nN
            }
          } catch (rN) {
            return tN.push({
              name: NN,
              url: FN,
              error: rN
            }), null
          }
        }))),
        uN = ON.filter((NN => null !== NN)),
        KN = new Uint32Array(2 * uN.length);
      uN.forEach(((NN, nN) => {
        let {
          texture: eN
        } = NN;
        KN[2 * nN] = eN.width, KN[2 * nN + 1] = eN.height
      }));
      return {
        handOver: {
          names: uN.map((NN => {
            let {
              name: nN
            } = NN;
            return nN
          })),
          textures: uN.map((NN => {
            let {
              texture: nN
            } = NN;
            return nN.pixels
          })),
          sizes: KN
        },
        failures: tN
      }
    }
    const BN = [2e3, 1e4, 3e4, 6e4, 12e4];

    function jN() {}
    class TN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BN,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = NN, this.retryMs = nN, this.keepBelow = eN, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FN,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const tN = ++this.started,
          ON = {
            decode: eN.decode,
            wholeAtlas: eN.wholeAtlas
          };
        return this.loadAndHandOver(nN, ON, NN, (() => {
          var NN;
          return tN < this.landed || !1 === (null === (NN = eN.wanted) || void 0 === NN ? void 0 : NN.call(eN))
        }), {
          onTaken: (NN, eN) => {
            this.landed = tN, this.current = {
              mine: tN,
              sources: nN,
              load: ON,
              jr: NN,
              failed: eN
            }
          }
        })
      }
      restore(NN) {
        var nN;
        const eN = this.current;
        if (null === eN) return Promise.resolve(null);
        if ((null === (nN = this.restoring) || void 0 === nN ? void 0 : nN.mine) === eN.mine) return this.restoring.done;
        const tN = {
          mine: eN.mine,
          done: this.restoreLanded(eN, NN).finally((() => {
            this.restoring === tN && (this.restoring = null)
          }))
        };
        return this.restoring = tN, tN.done
      }
      async restoreLanded(NN, nN) {
        const eN = () => this.landed !== NN.mine,
          {
            jr: tN
          } = NN;
        if (null !== tN) return this.stopped() ? null : this.core.setTerrainTextures(tN.names, tN.textures, tN.sizes);
        let ON = nN;
        for (let VN = 0;; VN++) {
          const nN = this.retryMs.at(VN),
            tN = {
              allOrNothingExcept: void 0 === nN ? void 0 : NN.failed
            },
            uN = await this.loadAndHandOver(NN.sources, NN.load, ON, eN, tN);
          if (!1 !== uN || void 0 === nN || this.stopped()) return uN;
          if (ON = jN, await new Promise((NN => {
              setTimeout(NN, nN)
            })), eN()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const VN = this.core.terrainTextureNames();
        var uN;
        if (0 === VN.length) return null === (uN = ON.onTaken) || void 0 === uN || uN.call(ON, null, new Set), !0;
        let KN, FN;
        try {
          KN = await NN(), FN = await LN(VN, KN, nN.decode)
        } catch (TN) {
          return tN() ? null : (eN({
            name: null,
            url: null,
            error: TN
          }), !1)
        }
        if (tN() || this.stopped()) return null;
        for (const HN of FN.failures) eN(HN);
        const fN = ON.allOrNothingExcept;
        if (void 0 !== fN && FN.failures.some((NN => {
            let {
              name: nN
            } = NN;
            return null === nN || !fN.has(nN)
          })) || !0 === nN.wholeAtlas && FN.failures.some((NN => {
            let {
              name: nN
            } = NN;
            return null === nN || null !== HN(nN)
          }))) return !1;
        const {
          handOver: rN
        } = FN, dN = function(NN) {
          return NN.textures.reduce(((NN, nN) => NN + nN.byteLength), 0)
        }(rN) < this.keepBelow, BN = this.core.setTerrainTextures(rN.names, rN.textures, rN.sizes, dN ? void 0 : () => {
          !async function(NN, nN) {
            await nN;
            for (const {
                buffer: tN
              }
              of NN) {
              const NN = tN;
              var eN;
              if (!NN.detached) null === (eN = NN.transfer) || void 0 === eN || eN.call(NN, 0)
            }
          }(rN.textures, KN.heldUntil)
        });
        if (BN) {
          var jN;
          const NN = new Set(FN.failures.flatMap((NN => {
            let {
              name: nN
            } = NN;
            return null === nN ? [] : [nN]
          })));
          null === (jN = ON.onTaken) || void 0 === jN || jN.call(ON, dN ? rN : null, NN)
        }
        return BN
      }
    }
  },
  37339: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      g: () => dN,
      h: () => fN
    });
    var tN = eN(921),
      ON = eN(125),
      VN = eN(804),
      uN = eN(1047);
    const KN = new Set(["mali_bifrost"]);

    function HN() {
      return !1
    }

    function FN() {
      if (uN.e) return;
      const NN = (0, ON.pageOperatingSystem)();
      if ("android" !== NN && "windows" !== NN) return;
      if ("windows" === NN) {
        if ((0, uN.b)("webgl_default")) return;
        return NN => "qualcomm" === (0, ON.normaliseGpuVendor)((0, VN.c)(NN).vendor)
      }
      const nN = (0, tN.q)();
      return null !== nN && KN.has(nN) ? (0, uN.b)("bifrost_webgl2") ? void 0 : NN => (0, tN.p)((0, VN.c)(NN).vendor, nN) : (0, uN.b)("webgl_default") ? void 0 : HN
    }

    function fN(NN, nN) {
      return "override" === NN ? () => !0 : "setting" === NN ? rN : nN()
    }

    function rN(NN) {
      const {
        vendor: nN,
        architecture: eN
      } = (0, VN.c)(NN);
      return "powervr_rogue" !== (0, tN.k)(nN, eN) || "powervr_b_d" === (0, tN.q)()
    }
    async function dN(NN) {
      try {
        const nN = fN(NN ? "setting" : "default", FN),
          eN = navigator.gpu;
        if (void 0 === nN || nN === HN || void 0 === eN) return !1;
        const tN = await (0, VN.m)(eN, {
          seed: !1,
          compatibility: nN
        });
        return "string" !== typeof tN && tN.compatibility && !(0, VN.j)(tN.adapter)
      } catch (nN) {
        return console.error("WebGPU compatibility-mode adapter request failed.", nN), !1
      }
    }
  },
  40021: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN,
      d: () => FN
    });
    var tN = eN(125),
      ON = eN(6336);
    const VN = "webgpuPipeline";

    function uN(NN) {
      return NN.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let KN = null;

    function HN() {
      if (null === KN) try {
        NN = (0, tN.getBrowserName)(), nN = (0, tN.getBrowserVersion)(), eN = (0, tN.getOperatingSystem)(), ON = (0, tN.getOperatingSystemVersion)(), KN = `${NN.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===nN?"unknown":uN(nN)}-${eN}${void 0===ON?"":`_${uN(ON)}`}`
      } catch (VN) {
        console.warn("The user agent couldn't be read for its browser code", VN), KN = "unknown"
      }
      var NN, nN, eN, ON;
      return KN
    }

    function FN() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const nN = `WGPU-${HN()}`,
        tN = (NN, tN) => {
          const {
            reason: uN,
            message: KN
          } = tN, HN = String(KN);
          if ((0, ON.t)(uN, HN)) return;
          const FN = {
            pipeline: null !== NN && void 0 !== NN ? NN : "",
            reason: String(uN),
            browserMessage: HN
          };
          Promise.resolve().then((() => eN(40010))).then((NN => {
            let {
              reportCrash: eN
            } = NN;
            eN({
              kind: "coreError",
              code: nN,
              site: VN,
              fatal: !1,
              message: `${FN.pipeline} ${FN.reason}: ${FN.browserMessage}`,
              details: FN,
              error: tN
            })
          })).catch((NN => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", NN)
          }))
        },
        uN = NN.createRenderPipelineAsync;
      NN.createRenderPipelineAsync = function(NN) {
        return uN.call(this, NN).catch((nN => {
          throw tN(NN.label, nN), nN
        }))
      };
      const KN = NN.createComputePipelineAsync;
      NN.createComputePipelineAsync = function(NN) {
        return KN.call(this, NN).catch((nN => {
          throw tN(NN.label, nN), nN
        }))
      }
    }
  },
  39961: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN,
      i: () => HN
    });
    var tN = eN(812);
    let ON = !1;

    function VN() {
      let NN = null;
      try {
        return NN = document.createElement("canvas").getContext("webgl2"), null !== NN
      } catch {
        return !1
      } finally {
        try {
          var nN, eN;
          null === (nN = NN) || void 0 === nN || null === (eN = nN.getExtension("WEBGL_lose_context")) || void 0 === eN || eN.loseContext()
        } catch {}
      }
    }

    function uN() {
      "hidden" === document.visibilityState && (ON = !1, document.removeEventListener("visibilitychange", uN))
    }

    function KN() {
      ON || "visible" !== document.visibilityState || !(0, tN.n)() && !VN() || (ON = !0, document.addEventListener("visibilitychange", uN))
    }

    function HN() {
      return ON || VN()
    }
  },
  9117: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => GN,
      g: () => sN,
      h: () => wN,
      i: () => iN
    });
    var tN = eN(9126);
    const ON = 8,
      VN = 3,
      uN = 1,
      KN = 2,
      HN = 4,
      FN = 8,
      fN = 16,
      rN = 32,
      dN = 64,
      LN = 128,
      BN = 256,
      jN = 512,
      TN = 1024,
      hN = 2048,
      RN = 16384,
      XN = 32768,
      YN = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", tN.m, tN.j];

    function gN(NN) {
      if (!NN) return 0;
      const nN = YN.indexOf(NN);
      if (nN <= 0) throw new Error(`"${NN}" is not a shader pack hook function`);
      return nN
    }

    function JN(NN) {
      if (0 === NN) return null;
      const nN = YN[NN];
      if (void 0 === nN) throw new Error(`${NN} is not a shader pack hook function id`);
      return nN
    }

    function iN(NN) {
      const nN = tN.c.length;
      return {
        strict: NN >= nN,
        program: tN.c[NN % nN]
      }
    }

    function wN(NN) {
      return Number(NN.strict) * tN.c.length + tN.c.indexOf(NN.program)
    }

    function ZN(NN) {
      return "" === NN ? [] : NN.split(" ")
    }

    function bN(NN) {
      if (null === NN) return 0;
      if (NN === tN.m) return BN;
      if (NN === tN.j) return jN;
      throw new Error(`"${NN}" is not what bloxdSky calls`)
    }

    function GN(NN) {
      const nN = {
        variantFlags: new Uint16Array(ON),
        hooks: new Uint8Array(ON * VN),
        moduleCodes: Array(ON).fill(""),
        reads: Array(2 * ON).fill("")
      };
      for (const eN of NN) {
        const NN = wN(eN.key),
          tN = (NN, nN) => null === eN.hooks.surface || eN.reads.fragment.includes(NN) ? 0 : nN;
        nN.variantFlags[NN] = (eN.sceneDepth ? uN : 0) | (eN.movesVertices ? KN : 0) | (eN.sunShadow ? HN : 0) | (eN.airShadow ? FN : 0) | (eN.discards ? fN : 0) | tN("localPosition", rN) | tN("enchantSpeed", dN) | tN("enchantTier", LN) | bN(eN.sky) | (eN.noise ? TN : 0) | (eN.stars ? hN : 0) | (eN.texel ? RN : 0) | (eN.skyCells ? XN : 0), nN.hooks[NN * VN] = gN(eN.hooks.vertex), nN.hooks[NN * VN + 1] = gN(eN.hooks.surface), nN.hooks[NN * VN + 2] = gN(eN.hooks.light), nN.moduleCodes[NN] = eN.moduleCode, nN.reads[2 * NN] = eN.reads.vertex.join(" "), nN.reads[2 * NN + 1] = eN.reads.fragment.join(" ")
      }
      if (NN.some((NN => void 0 !== NN.retryModuleCode))) {
        const eN = Array(ON).fill("");
        for (const nN of NN) eN[wN(nN.key)] = nN.retryModuleCode ?? "";
        nN.moduleCodes.push(...eN)
      }
      return nN
    }

    function sN(NN) {
      const {
        hooks: nN,
        moduleCodes: eN,
        reads: rN
      } = NN;
      return Array.from(NN.variantFlags, ((NN, dN) => {
        const LN = dN * VN,
          YN = eN[ON + dN];
        return {
          key: iN(dN),
          hooks: {
            vertex: JN(nN[LN]),
            surface: JN(nN[LN + 1]),
            light: JN(nN[LN + 2])
          },
          moduleCode: eN[dN],
          sceneDepth: 0 !== (NN & uN),
          sunShadow: 0 !== (NN & HN),
          airShadow: 0 !== (NN & FN),
          movesVertices: 0 !== (NN & KN),
          discards: 0 !== (NN & fN),
          sky: 0 !== (NN & BN) ? tN.m : 0 !== (NN & jN) ? tN.j : null,
          noise: 0 !== (NN & TN),
          stars: 0 !== (NN & hN),
          texel: 0 !== (NN & RN),
          skyCells: 0 !== (NN & XN),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(eN[dN]),
          reads: {
            vertex: ZN(rN[2 * dN]),
            fragment: ZN(rN[2 * dN + 1])
          },
          ...YN ? {
            retryModuleCode: YN
          } : {}
        }
      }))
    }
  },
  40128: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => HN,
      C: () => uN,
      F: () => XN,
      H: () => TN,
      I: () => hN,
      M: () => RN,
      e: () => ON,
      g: () => tN,
      k: () => jN,
      m: () => LN,
      o: () => YN,
      p: () => fN,
      q: () => rN,
      u: () => VN,
      v: () => FN,
      w: () => KN
    });
    const tN = 3,
      ON = 0,
      VN = 1,
      uN = 2,
      KN = {
        uniform: 3,
        dL: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      HN = 10,
      FN = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      fN = {
        texture: 14,
        sampler: 15
      },
      rN = 256,
      dN = "BloxdPackInputs",
      LN = "bloxdPackInputs",
      BN = [{
        name: "seconds",
        type: "f32",
        offset: 0
      }, {
        name: "lit",
        type: "u32",
        offset: 4
      }, {
        name: "renderOffset",
        type: "vec3i",
        offset: 16
      }, {
        name: "sunDirection",
        type: "vec3f",
        offset: 32
      }, {
        name: "eyePosition",
        type: "vec3f",
        offset: 48
      }, {
        name: "shadowDirection",
        type: "vec3f",
        offset: 64
      }],
      jN = 80;

    function TN() {
      const NN = BN.map((NN => {
          let {
            name: nN,
            type: eN
          } = NN;
          return `    ${nN}: ${eN},\n`
        })).join(""),
        nN = `@group(${tN})`,
        eN = fN;
      return `struct ${dN} {\n${NN}}\n${nN} @binding(${ON}) var<uniform> ${LN}: ${dN};\n${nN} @binding(${eN.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${nN} @binding(${eN.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function hN() {
      const NN = new Uint8Array(rN * rN * 4);
      for (let nN = 0; nN < NN.length; nN++) {
        let eN = nN ^ nN >>> 16;
        eN = Math.imul(eN, 2146121005), eN ^= eN >>> 15, eN = Math.imul(eN, 2221713035), NN[nN] = (eN ^ eN >>> 16) >>> 24
      }
      return NN
    }

    function RN(NN, nN) {
      const eN = new DataView(NN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, jN),
        [tN, ON, VN, uN, KN, HN] = BN;
      eN.setFloat32(tN.offset, nN.seconds, !0), eN.setUint32(ON.offset, nN.lit ? 1 : 0, !0);
      for (let FN = 0; FN < 3; FN++) eN.setInt32(VN.offset + 4 * FN, nN.renderOffset[FN], !0), eN.setFloat32(uN.offset + 4 * FN, nN.sunDirection[FN], !0), eN.setFloat32(KN.offset + 4 * FN, nN.eyePosition[FN], !0), eN.setFloat32(HN.offset + 4 * FN, nN.shadowDirection[FN], !0)
    }

    function XN(NN) {
      const nN = new Uint32Array(Math.max(1, NN.length));
      return NN.forEach(((NN, eN) => {
        let {
          id: tN,
          rotation: ON
        } = NN;
        nN[eN] = 65535 & tN | (3 & ON) << 16
      })), nN
    }
    const YN = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  9126: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN,
      g: () => VN,
      j: () => uN,
      m: () => ON,
      n: () => FN,
      p: () => fN,
      s: () => KN,
      v: () => HN
    });
    const tN = ["terrain", "liquid", "model", "sky"],
      ON = "bloxdSkyLight",
      VN = "bloxdSky",
      uN = "bloxdDefaultSkyLight";

    function KN() {
      const NN = [];
      for (const nN of [!1, !0])
        for (const eN of tN) NN.push({
          strict: nN,
          program: eN
        });
      return NN
    }

    function HN(NN) {
      return `${NN.strict?"strict":"allow"}.${NN.program}`
    }

    function FN(NN) {
      return !NN.hooks.vertex && !NN.hooks.surface && !NN.hooks.light
    }

    function fN(NN, nN) {
      return "off" !== nN && (null === NN || NN.some((NN => NN.key.strict === ("strict" === nN) && !FN(NN))))
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);