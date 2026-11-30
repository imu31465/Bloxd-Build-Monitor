export const id = 157;
export const ids = [157];
export const modules = {
  35648: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => AC
    });
    var oC = lC(299),
      aC = lC(152),
      PC = lC(35654);

    function AC() {
      var CC, DC, lC;
      return null !== (CC = (0, oC.l)(null !== (DC = null === (lC = (0, aC.p)()) || void 0 === lC ? void 0 : lC.renderer) && void 0 !== DC ? DC : null, (0, aC.m)())) && void 0 !== CC ? CC : "unknown"
    }

    function KC(CC, DC, lC, oC, aC) {
      const AC = null === DC ? "untimed" : `${Math.round(DC)} ms`;
      return `frames stalled, ${lC}, gpu ${(0,PC.d)(aC)}, blocking ${AC}, drawn ${Math.round(CC)} ms apart, timers ${oC.timers}, timer gap ${Math.round(oC.longestGapMs)} ms`
    }
  },
  38326: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC
    });
    var oC = lC(10335),
      aC = lC(38277),
      PC = lC(38334);
    const AC = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      KC = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function LC(CC, DC) {
      if (CC instanceof aC.d) return {
        at: AC[DC],
        code: 0
      };
      const lC = (0, oC.g)(CC),
        LC = "number" === typeof lC ? lC : 0;
      return null !== (0, PC.f)(LC).name ? {
        at: "refused",
        code: LC
      } : {
        at: KC[DC],
        code: LC
      }
    }
  },
  10335: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => AC,
      h: () => KC,
      l: () => vC,
      p: () => LC
    });
    var oC = lC(226),
      aC = lC(5671);

    function PC(CC) {
      return AC(CC) === oC.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function AC(CC) {
      return "object" === typeof CC && null !== CC ? CC.code : void 0
    }

    function KC(CC) {
      var DC;
      return null !== (DC = Object.keys(aC.b).find((DC => aC.b[DC] === CC))) && void 0 !== DC ? DC : null
    }

    function LC(CC) {
      return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vC = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35654: (CC, DC, lC) => {
    function oC(CC) {
      return String(CC).replace(/\d/g, (CC => String.fromCharCode(97 + Number(CC))))
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  38334: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => LC,
      i: () => AC,
      m: () => aC
    });
    var oC = lC(226);

    function aC(CC) {
      const DC = CC.endsWith(oC.h);
      return {
        text: (DC ? CC.slice(0, -oC.h.length) : CC) || null,
        dropsCache: DC
      }
    }
    const PC = "Either your internet isn't working or this is a bug.";

    function AC(CC, DC) {
      const lC = LC(CC);
      return null !== lC.name && "" === oC.b[lC.name].text && null !== DC ? DC : lC.reason
    }
    const KC = "You were removed from the game.";

    function LC(CC) {
      var DC;
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const aC = null !== (DC = Object.keys(oC.b).find((DC => oC.b[DC].code === CC))) && void 0 !== DC ? DC : null;
      if (null === aC) return {
        code: CC,
        name: aC,
        reason: null !== lC && void 0 !== lC ? lC : `${PC}\nCode: ${CC}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: AC,
        canReconnect: LC = !1
      } = oC.b[aC], vC = CC === oC.b.outdatedVersion.code || CC === oC.b.loadRecaptchaError.code;
      return {
        code: CC,
        name: aC,
        reason: "" !== AC ? AC : null !== lC && void 0 !== lC ? lC : CC === oC.b.gameOrPluginKick.code ? KC : `Code: ${CC}`,
        canReconnect: LC,
        automaticallyReconnect: CC === oC.b.customGameUpdated.code || CC === oC.b.duplicateLobbyNameError.code,
        requiresRefresh: vC
      }
    }
  },
  38286: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      f: () => bC,
      g: () => AC,
      j: () => aC,
      k: () => KC,
      n: () => vC
    });
    class oC extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function aC(CC) {
      return CC instanceof RangeError && /call stack/i.test(CC.message) || CC instanceof Error && "InternalError" === CC.name && /recursion/i.test(CC.message)
    }
    const PC = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function AC(CC) {
      var DC;
      return CC instanceof WebAssembly.RuntimeError || CC instanceof oC || aC(CC) && PC.test(null !== (DC = CC.stack) && void 0 !== DC ? DC : "")
    }

    function KC(CC, DC) {
      if (AC(CC)) throw CC;
      console.error(DC, CC)
    }

    function LC(CC, DC, lC, aC, PC) {
      if (DC % aC !== 0 || DC + lC > CC.byteLength) throw new oC(`${PC}: ${lC} bytes at ${DC}, ${aC}-aligned, outside ${CC.byteLength} bytes of memory`)
    }

    function vC(CC, DC, lC, oC, aC) {
      return 0 === lC ? null : (LC(DC, lC, oC * CC.BYTES_PER_ELEMENT, CC.BYTES_PER_ELEMENT, aC), new CC(DC, lC, oC))
    }

    function bC(CC, DC, lC, oC, aC) {
      return 0 === DC ? null : (LC(CC, DC, lC, oC, aC), new DataView(CC, DC, lC))
    }
  },
  38188: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => uD,
      D: () => CD,
      E: () => lD,
      H: () => zC,
      I: () => AD,
      J: () => PD,
      L: () => oD,
      O: () => LD,
      P: () => ED,
      S: () => KD,
      T: () => aD,
      V: () => vD,
      X: () => MC,
      Y: () => kD,
      Z: () => yD,
      bb: () => IC,
      e: () => TC,
      fb: () => eC,
      h: () => xD,
      k: () => jD,
      m: () => rD,
      q: () => RD,
      u: () => hD,
      v: () => XD,
      z: () => iD
    });
    var oC = lC(368),
      aC = lC(295),
      PC = lC(299),
      AC = lC(22),
      KC = lC(4101),
      LC = lC(775),
      vC = lC(5571),
      bC = lC(4075),
      cC = lC(4965),
      hC = lC(125),
      kC = lC(157),
      QC = lC(361),
      rC = lC(46),
      yC = lC(359),
      iC = lC(143),
      XC = lC(723),
      RC = lC(346),
      EC = lC(152),
      xC = lC(146),
      nC = lC(5932),
      wC = lC(38195),
      uC = lC(1907),
      jC = lC(38202),
      SC = lC(38207),
      BC = lC(35763),
      sC = lC(38210),
      ZC = lC(38213);
    const UC = "bloxd-webgpuOffAfterLoss",
      TC = "context:webgl",
      dC = "probe:threw";

    function MC(CC) {
      return CC.includes("Web page caused context loss and was blocked")
    }

    function IC() {
      const CC = document.createElement("canvas");
      let DC = "";
      CC.addEventListener("webglcontextcreationerror", (CC => {
        DC = CC.statusMessage
      }));
      try {
        var lC, oC;
        null === (lC = CC.getContext("webgl")) || void 0 === lC || null === (oC = lC.getExtension("WEBGL_lose_context")) || void 0 === oC || oC.loseContext()
      } catch (aC) {
        return String(aC)
      }
      return DC
    }

    function eC(CC) {
      let DC;
      try {
        DC = CC.getContext("webgl", {
          powerPreference: EC.e
        })
      } catch {
        DC = null
      }
      if (null === DC) return null;
      let lC = null;
      try {
        const CC = DC.getParameter(DC.MAX_TEXTURE_SIZE);
        lC = "number" === typeof CC && CC > 0 ? CC : null
      } catch {
        lC = null
      }
      try {
        var oC;
        null === (oC = DC.getExtension("WEBGL_lose_context")) || void 0 === oC || oC.loseContext()
      } catch {}
      return lC
    }
    const qC = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function tC() {
      return "ios" === (0, hC.getOperatingSystem)() ? "ios" : "other"
    }
    const FC = "mali_valhall",
      JC = new Set(["nvidia_pre_turing"]),
      OC = new Set(["intel_gen7_8"]),
      VC = new Set(["powervr_rogue"]);

    function HC(CC, DC, lC) {
      return qC.has(CC) ? "android_arm" === CC && DC === FC && "mobileAndroid" !== lC ? "webgpu_default" : "webgl_default" : null
    }

    function WC(CC) {
      return function(CC) {
        try {
          return CC()
        } catch {
          return null
        }
      }((() => {
        var DC, lC, oC, AC;
        const KC = null !== (DC = null === (lC = CC.info) || void 0 === lC ? void 0 : lC.vendor) && void 0 !== DC ? DC : "";
        return "windows" === (0, hC.getOperatingSystem)() && "" !== KC && "intel" !== (0, hC.normaliseGpuVendor)(KC) ? null : ((0, hC.seedGpuVendor)(KC), HC((0, aC.h)(), (0, PC.f)(KC, null !== (oC = null === (AC = CC.info) || void 0 === AC ? void 0 : AC.architecture) && void 0 !== oC ? oC : ""), kC.siteUsed))
      }))
    }

    function mC() {
      var CC;
      return {
        gpu: null !== (CC = navigator.gpu) && void 0 !== CC ? CC : null,
        webgl2: sC.f,
        webgl1: () => function(CC) {
          let DC, lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC.b;
          try {
            DC = CC.getContext("webgl")
          } catch {
            DC = null
          }
          if (null === DC) return [TC];
          const oC = [];
          try {
            for (const aC of lC.extensions) null === DC.getExtension(aC) && oC.push(aC);
            for (const [aC, PC] of Object.entries(lC.limits)) {
              const CC = DC[aC],
                lC = "number" === typeof CC ? DC.getParameter(CC) : null;
              ("number" !== typeof lC || lC < PC) && oC.push(`limit:${aC}`)
            }
            const CC = DC.getShaderPrecisionFormat(DC.VERTEX_SHADER, DC.HIGH_FLOAT);
            (null === CC || CC.precision < lC.vertexHighFloatBits) && oC.push("precision:vertex_high_float")
          } catch {
            oC.push(dC)
          }
          try {
            var aC;
            null === (aC = DC.getExtension("WEBGL_lose_context")) || void 0 === aC || aC.loseContext()
          } catch {}
          return oC
        }(document.createElement("canvas")),
        webgl1First: () => GC((() => function(CC, DC) {
          if ("chrome_os" !== CC) return !1;
          const lC = DC();
          return null !== lC && VC.has((0, PC.j)(lC.vendor, lC.renderer))
        }((0, hC.getOperatingSystem)(), EC.A))),
        offAfterLoss: CC => GC((() => CC ? (0, yC.L)() : AC.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: RC.h,
        oldIntelDriver: CC => GC((() => (0, iC.h)(CC))),
        intelGen9: CC => GC((() => (0, iC.q)(CC))),
        storeIntelGen9Verdict: CC => {
          rC.i.setItem(iC.I, CC)
        },
        gpuClassWebGlArm: WC,
        storeGpuClassVerdict: CC => {
          rC.i.setItem(iC.F, CC)
        },
        gpuClassOnWebGl: CC => (0, XC.c)(CC),
        webGlDefaultFamily: CC => OC.has((0, PC.f)(CC.vendor, CC.architecture)),
        storeWebGlDefaultFamilyVerdict: CC => {
          rC.i.setItem(iC.N, CC)
        },
        override: () => fC(),
        claimed: () => gC((0, LC.l)()),
        webGpuSetting: () => {
          const CC = rC.i.getItem(oC.nc);
          return "boolean" === typeof CC ? CC : null
        },
        heldBack: () => XC.e,
        storeHoldbackSpared: CC => {
          rC.i.setItem(iC.C, CC)
        },
        intelGen9OnWebGl: () => XC.i,
        yQ: () => GC((() => (0, cC.h)(hC.featureFlags.settings.canUseShaderPacks))),
        windows: () => GC((() => "windows" === (0, hC.getOperatingSystem)())),
        defaultCompatibility: BC.c
      }
    }

    function fC() {
      let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, KC.s)("render") && "webgl1" === (0, KC.o)("renderer")) return "webgl1";
      const DC = [() => new URLSearchParams(window.location.search).get(bC.b), () => rC.i.getItem(bC.f), () => {
        const DC = localStorage.getItem(UC);
        return null !== DC && CC && localStorage.removeItem(UC), "1" === DC ? "webgl2" : null
      }];
      for (const lC of DC) {
        let CC = null;
        try {
          CC = gC(lC())
        } catch {}
        if (null !== CC) return CC
      }
      return null
    }

    function GC(CC) {
      try {
        return CC()
      } catch {
        return !1
      }
    }

    function gC(CC) {
      return "lite" === CC ? "webgpu" : "webgl2" === CC || "babylon" === CC ? "webgl" : null
    }

    function zC(CC) {
      return "none" === CC || "compatibility_mode" === CC
    }
    async function YC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mC();
      const DC = await async function(CC) {
        const DC = pC(CC),
          {
            source: lC
          } = DC,
          oC = !DC.asked,
          aC = "gpu" in DC && DC.heldBack,
          AC = function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return aC && !zC(CC) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: lC
            } : {
              reason: CC,
              adapter: DC,
              source: lC
            }
          };
        if (!("gpu" in DC)) return AC(DC.refused);
        let KC;
        try {
          KC = await (0, uC.j)((0, xC.m)(DC.gpu, {
            compatibility: NC(CC, DC)
          }), nD, `requestAdapter didn't settle in ${nD/1e3} s`)
        } catch {
          return AC("adapter_error")
        }
        if ("string" === typeof KC) return AC(KC);
        const {
          adapter: LC,
          compatibility: vC
        } = KC, bC = (0, xC.c)(LC);
        if ((0, xC.h)(LC)) return AC("software_adapter", bC);
        const cC = CC.windows() && function(CC) {
          return JC.has((0, PC.f)(CC.vendor, CC.architecture))
        }(bC);
        if (CC.storeHoldbackSpared(cC), aC && !cC) return AC("webgl_holdback");
        const hC = CC.intelGen9(LC);
        CC.storeIntelGen9Verdict(hC);
        const kC = hC ? null : CC.gpuClassWebGlArm(LC);
        CC.storeGpuClassVerdict(null !== kC && void 0 !== kC && kC);
        const QC = CC.webGlDefaultFamily(bC);
        if (CC.storeWebGlDefaultFamilyVerdict(QC), oC && CC.oldIntelDriver(LC)) return AC("old_intel_driver", bC);
        if ("default" === lC && hC && CC.intelGen9OnWebGl()) return AC("intel_gen9", bC);
        if ("default" === lC && null !== kC && CC.gpuClassOnWebGl(kC)) return AC("gpu_class_webgl", bC);
        if ("default" === lC && QC) return AC("gpu_wasm_arm", bC);
        return AC(vC ? "compatibility_mode" : "none", bC)
      }(CC);
      if (zC(DC.reason)) return {
        backend: "webgpu",
        ...DC
      };
      const lC = "webgl1" === CC.override(),
        oC = "not_requested" === DC.reason && ("override" === DC.source || "claim" === DC.source),
        aC = !lC && !oC && CC.webgl1First();
      if (!lC && !aC && CC.webgl2()) return {
        backend: "webgl",
        ...DC
      };
      const AC = CC.webgl1();
      return 0 === AC.length ? {
        backend: "webgl1",
        ...DC
      } : aC && CC.webgl2() ? {
        backend: "webgl",
        ...DC
      } : {
        missing: AC
      }
    }

    function NC(CC, DC) {
      let {
        source: lC,
        asked: oC
      } = DC;
      return oC || "default" === lC ? (0, BC.e)(oC, CC.defaultCompatibility) : void 0
    }

    function pC(CC) {
      const DC = CC.override(),
        lC = CC.webGpuSetting(),
        oC = null === DC && !0 !== lC && CC.yQ(),
        aC = null !== DC || null !== lC || oC ? null : CC.claimed(),
        PC = null !== DC ? "override" : !0 === lC ? "setting" : oC ? "pack" : !1 === lC ? "setting" : null !== aC ? "claim" : "default",
        AC = function(CC) {
          return "override" === CC || "setting" === CC
        }(PC);
      if ("webgl" === DC || "webgl1" === DC || "webgl" === aC || "setting" === PC && !1 === lC) return {
        source: PC,
        asked: AC,
        refused: "not_requested"
      };
      if (!CC.gpu) return {
        source: PC,
        asked: AC,
        refused: "no_webgpu_api"
      };
      const KC = "default" === PC && CC.heldBack();
      if (KC && !CC.windows()) return {
        source: PC,
        asked: AC,
        refused: "webgl_holdback"
      };
      const LC = AC ? null : CC.offAfterLoss("pack" === PC) ? "off_after_loss" : CC.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== LC ? {
        source: PC,
        asked: AC,
        refused: KC ? "webgl_holdback" : LC
      } : {
        source: PC,
        asked: AC,
        heldBack: KC,
        gpu: CC.gpu
      }
    }

    function CD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...mC(),
          override: () => fC(!1)
        },
        DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hC.isWebKit,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tC;
      try {
        if (!DC()) return !1;
        const oC = pC(CC);
        if (!("gpu" in oC) || oC.heldBack) return !1;
        const aC = "default" === oC.source ? HC(lC(), "apple", kC.siteUsed) : null;
        return null === aC || !CC.gpuClassOnWebGl(aC)
      } catch (oC) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", oC), !1
      }
    }
    let DD = !1;
    async function lD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mC();
      if (null === CC) return null;
      const lC = await YC(DC);
      return DD = !("missing" in lC) && "webgpu" === lC.backend && "claim" === lC.source, "missing" in lC ? lC : {
        ...lC,
        load: CC[lC.backend]
      }
    }
    async function oD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mC().gpu,
        oC = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== CC.backend) return !1;
      const aC = cD(CC, DC, "indirectDraws", "off", "on");
      if (null !== aC) return aC;
      if (null !== CC.adapter && (0, iC.r)(CC.adapter, oC)) return !0;
      if (null === lC) return !1;
      try {
        var PC;
        const CC = await (0, uC.j)(lC.requestAdapter({
          powerPreference: "low-power"
        }).then((async CC => (null !== CC && await (0, xC.g)(CC), CC))), nD, `the low-power requestAdapter didn't settle in ${nD/1e3} s`);
        return (0, iC.r)(null !== (PC = null === CC || void 0 === CC ? void 0 : CC.info) && void 0 !== PC ? PC : {}, oC)
      } catch (AC) {
        return AC instanceof uC.f
      }
    }

    function aD(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, hC.pageOperatingSystem)();
      if ("webgpu" !== CC.backend) return !1;
      const aC = cD(CC, DC, "terrainFetch", "texture", "storage");
      return null !== aC ? aC : null !== CC.adapter && ((0, iC.m)(CC.adapter, lC) || (0, iC.j)(CC.adapter, oC))
    }

    function PD(CC, DC) {
      if ("webgpu" !== CC.backend) return !1;
      const lC = cD(CC, DC, "skyOrder", "early", "last");
      return null !== lC ? lC : null !== CC.adapter && (0, PC.f)(CC.adapter.vendor, CC.adapter.architecture) === FC
    }

    function AD(CC, DC) {
      if ("webgpu" !== CC.backend) return !1;
      const lC = cD(CC, DC, "uploadCopies", "off", "on");
      return null !== lC ? lC : null !== CC.adapter && "powervr_rogue" === (0, PC.f)(CC.adapter.vendor, CC.adapter.architecture)
    }

    function KD(CC, DC, lC) {
      if ("webgpu" !== CC.backend) return !1;
      const oC = cD(CC, DC, "sceneDepth", "off", "on");
      return null !== oC ? oC : null !== CC.adapter && (0, iC.p)(CC.adapter, lC)
    }

    function LD(CC, DC) {
      return "webgl" === CC.backend ? cD(CC, DC, "instancedTerrain", "1", "0") : null
    }

    function vD(CC, DC) {
      return "webgpu" !== CC.backend || DC && (null === CC.adapter || !(0, yC.O)(CC.adapter))
    }

    function bD(CC, DC, lC, oC) {
      const aC = new URLSearchParams(DC).get(lC),
        PC = null !== aC && void 0 !== aC ? aC : null === CC ? null : (0, LC.g)(lC);
      return null !== PC && oC(PC) ? (DD ||= null === aC && "webgpu" === (null === CC || void 0 === CC ? void 0 : CC.backend), PC) : null
    }

    function cD(CC, DC, lC, oC, aC) {
      const PC = bD(CC, DC, lC, (CC => CC === oC || CC === aC));
      return null === PC ? null : PC === oC
    }

    function hD(CC) {
      return null !== CC && "missing" in CC
    }

    function kD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !yD(),
        lC = arguments.length > 2 ? arguments[2] : void 0;
      return DC ? function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AC.e,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const oC = "start_failed" === CC || "pipeline_failed" === CC,
            aC = (0, ZC.h)(CC, lC),
            PC = DC.turnOffWebGpuAfterDeviceLoss(oC ? "visible" : (0, yC.s)((0, QC.h)()), oC, aC);
          return DD && (0, LC.w)("webgpuLoss"), DC.isWebGpuOffAfterLoss() && "webgpu" === gC(rC.i.getItem(bC.f)) && rC.i.removeItem(bC.f), (0, KC.s)("webgpuloss") && (0, vC.b)((DC => {
            var lC;
            DC.noteWebGpuLoss("wasm", PC ? CC : `${CC}, which storage didn't keep`, null !== (lC = aC.message) && void 0 !== lC ? lC : null)
          })), PC
        } catch {
          return !1
        }
      }(CC, AC.e, lC) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const QD = "framePacing";

    function rD(CC, DC) {
      const lC = bD("webgpu" === (null === DC || void 0 === DC ? void 0 : DC.backend) ? DC : null, CC, QD, (CC => /^\d{1,9}$/.test(CC)));
      return null === lC ? void 0 : Number(lC)
    }

    function yD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === gC(new URLSearchParams(CC).get(bC.b))
      } catch {
        return !1
      }
    }

    function iD(CC) {
      return !!XD(CC) || CC instanceof Error && !(CC instanceof WebAssembly.RuntimeError) && CC.message.startsWith(`${nC.l.RenderSurfaceUnusable}:`)
    }

    function XD(CC) {
      const {
        name: DC,
        message: lC
      } = null !== CC && void 0 !== CC ? CC : {};
      return "InvalidStateError" === DC && "string" === typeof lC && lC.startsWith("GPUDevice.")
    }

    function RD(CC) {
      const DC = CC;
      return "function" === typeof DC.maC && "function" === typeof DC.zaC ? DC : null
    }

    function ED(CC) {
      return "function" === typeof CC.yi ? CC : null
    }
    const xD = "openRenderer";
    const nD = 5e3,
      wD = 15e3;

    function uD(CC, DC, lC, oC, aC, PC) {
      return (0, uC.j)(function(CC, DC, lC, oC, aC, PC) {
        const AC = (0, jC.i)(CC, DC, (() => CC.yi(lC, oC, aC, PC.indirectHangs, PC.storagePullBreaks, PC.splitPassBreaks, PC.earlySky, PC.instancedTerrain, PC.cellLight, PC.framesAhead, PC.webGpuRestores, PC.bufferCopiesCrash, PC.khrWarmLinks, PC.heldFrames))),
          {
            firstVertex: KC
          } = PC;
        return void 0 === KC ? AC : AC.then((CC => ((0, SC.d)(lC, KC), CC)))
      }(CC, DC, lC, oC, aC, PC), wD, `${nC.l.RenderSurfaceUnusable}: the renderer didn't open in ${wD/1e3} s`, SD)
    }
    async function jD(CC, DC, lC, oC, aC, PC) {
      if ("function" !== typeof CC.EAC) throw new Error("this core has no set_renderer");
      const AC = await uD(DC, xD, lC, aC, oC, PC);
      try {
        CC.EAC(AC)
      } catch (KC) {
        throw SD(AC), KC
      }
    }

    function SD(CC) {
      try {
        CC.free()
      } catch {}
    }
  },
  38363: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    const oC = {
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
  38263: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => QC,
      c: () => rC,
      f: () => hC,
      h: () => cC
    });
    const oC = 2e3,
      aC = "unavailable";
    let PC = () => Promise.resolve().then((() => lC(2038))),
      AC = null,
      KC = null,
      LC = vC();

    function vC() {
      let CC = () => {};
      return {
        promise: new Promise((DC => {
          CC = () => {
            DC(null)
          }
        })),
        resolve: CC
      }
    }

    function bC() {
      if (null === AC) {
        const CC = PC();
        AC = CC, CC.then((DC => {
          AC === CC && (KC = DC)
        }), (() => {
          AC === CC && (AC = null)
        }))
      }
      return AC
    }

    function cC() {
      bC().catch((() => {}))
    }

    function hC() {
      LC.resolve()
    }

    function kC(CC, DC, lC, oC) {
      if (null === CC) return {
        errorKind: DC,
        fingerprint: aC,
        dedupe: `${DC}|${oC}`
      };
      const {
        fingerprint: PC
      } = CC.clientErrorKey(DC, lC, oC);
      return {
        errorKind: DC,
        fingerprint: PC,
        dedupe: PC
      }
    }

    function QC(CC, DC, lC, oC) {
      return null === KC ? oC ? (cC(), kC(null, CC, DC, lC)) : null : kC(KC, CC, DC, lC)
    }
    async function rC(CC, DC, lC) {
      let aC;
      const PC = new Promise((CC => {
        aC = setTimeout((() => {
          CC(null)
        }), oC)
      }));
      try {
        return kC(await Promise.race([bC(), PC, LC.promise]), CC, DC, lC)
      } catch {
        return kC(null, CC, DC, lC)
      } finally {
        clearTimeout(aC)
      }
    }
  },
  38257: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      BUILT_IN_ANIMATIONS_SITE: () => DD,
      CAMERA_DIRECTOR_SITE: () => KD,
      CORE_ERRORS_SITE: () => WC,
      EVENT_OVERFLOW_SITE: () => CD,
      FIRST_VIEW_SITE: () => aD,
      GraphicsLostError: () => Pl,
      JOIN_SITE: () => fC,
      LEAVE_SITE: () => GC,
      MAIN_THREAD_SITE: () => PD,
      MODEL_FEED_SITE: () => gC,
      MODEL_POOL_SITE: () => zC,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => bD,
      NON_FATAL_REPORTS_PER_SESSION: () => ZD,
      PREVIEW_ANIMATIONS_SITE: () => pC,
      RENDER_RELOAD_SITE: () => NC,
      REQUEST_DEVICE_SITE: () => AD,
      TEXTURE_NAMES_SITE: () => YC,
      TEXTURE_PACK_FEED_SITE: () => lD,
      TEXTURE_PACK_SWAP_SITE: () => oD,
      TurnstilePageError: () => yl,
      WASM_LOAD_SITE: () => mC,
      countRenderLost: () => pl,
      crashError: () => eD,
      crashReportsSettled: () => fD,
      deviceLossFields: () => ND,
      deviceLossWords: () => gl,
      flushCrashReports: () => WD,
      joinFailureCode: () => il,
      loadRecoveryCode: () => bl,
      lokiTransport: () => kD,
      modelFailureCode: () => ul,
      readTrap: () => Dl,
      renderLoss: () => Nl,
      renderReloadMessage: () => zl,
      reportCameraDirectorFault: () => Wl,
      reportCoreErrors: () => zD,
      reportCrash: () => qD,
      reportDataLoadFailure: () => Ao,
      reportDisconnect: () => nl,
      reportDroppedRequiredLimits: () => hl,
      reportEventOverflow: () => Tl,
      reportFirstViewNoTerrain: () => Fl,
      reportFirstViewUnshown: () => Jl,
      reportLightFault: () => Il,
      reportLoadRecovery: () => cl,
      reportLoadReload: () => Ql,
      reportMainStall: () => Ol,
      reportMemoryShed: () => ql,
      reportModelFailure: () => jl,
      reportModelPoolFailure: () => Sl,
      reportModelsModuleRetry: () => Bl,
      reportNoBackendRetry: () => Ll,
      reportPageJoinFailure: () => Rl,
      reportReconnectGaveUp: () => wl,
      reportRenderRecovery: () => OD,
      reportRenderReload: () => oo,
      reportReplayFault: () => Hl,
      reportStaleBuildReload: () => Lo,
      reportStoppedCore: () => ol,
      reportTerrainTextureFailure: () => ao,
      reportTexturePackFeedLoadFailure: () => Zl,
      reportTexturePackKeptOut: () => Ul,
      reportUnstreamedCoreLoad: () => rl,
      reportUnusedSeat: () => xl,
      reportWorkerLost: () => dl,
      reportWorkerStartTimeout: () => Vl,
      reportWorldgenGaveUp: () => el,
      reportWorldgenLoadFailure: () => sl,
      reportWorldgenWorkerLost: () => Ml,
      resetCrashReports: () => GD,
      setCrashAdPreload: () => nD,
      setCrashBackend: () => xD,
      setCrashScreen: () => XD,
      setCrashTransport: () => yD,
      showCrash: () => ll,
      showJoinFailure: () => Xl,
      showUnsupported: () => Al,
      unknownSkyWords: () => gD,
      unsupportedCrashScreen: () => Kl,
      warmCrashCounts: () => FD
    });
    var oC = lC(1180),
      aC = lC(1557),
      PC = lC(211),
      AC = lC(1541),
      KC = lC(1458),
      LC = lC(2055),
      vC = lC(299),
      bC = lC(2051),
      cC = lC(5291),
      hC = lC(38263),
      kC = lC(5928),
      QC = lC(38271),
      rC = lC(35654),
      yC = lC(2636),
      iC = lC(35648),
      XC = lC(5434),
      RC = lC(157),
      EC = lC(152),
      xC = lC(2641),
      nC = lC(38277),
      wC = lC(1907),
      uC = lC(38282),
      jC = lC(38305),
      SC = lC(38313),
      BC = lC(38320),
      sC = lC(38323),
      ZC = lC(38236),
      UC = lC(2567),
      TC = lC(2571),
      dC = lC(38350),
      MC = lC(38309),
      IC = lC(38360),
      eC = lC(38369),
      qC = lC(728),
      tC = lC(4682),
      FC = lC(37977),
      JC = lC(38202),
      OC = lC(37988),
      VC = lC(38373);
    const HC = "[bloxd-wasm-client]",
      WC = "coreErrors",
      mC = "wasmLoad",
      fC = "join",
      GC = "leave",
      gC = "modelFeed",
      zC = "modelWorkerPool",
      YC = "textureNames",
      NC = "renderReload",
      pC = "previewAnimations",
      CD = "eventOverflow",
      DD = "builtInAnimations",
      lD = "texturePackFeed",
      oD = "texturePackSwap",
      aD = "firstView",
      PD = "mainThread",
      AD = "requestDevice",
      KD = "cameraDirector",
      LD = 300,
      vD = 64,
      bD = 8;
    let cD = 0;
    const hD = new Set,
      kD = (CC, DC) => {
        const lC = wD[CC.kind],
          oC = {
            backend: RD,
            adPreload: ED
          };
        if (null === lC) return void QD(CC, DC, oC, null);
        const aC = (0, hC.b)(lC, CC.message, CC.code, CC.fatal);
        null === aC ? HD("Loki", (async () => {
          QD(CC, DC, oC, await (0, hC.c)(lC, CC.message, CC.code))
        })) : QD(CC, DC, oC, aC)
      };

    function QD(CC, DC, lC, oC) {
      let {
        backend: aC,
        adPreload: PC
      } = lC;
      const {
        kind: AC,
        code: LC,
        site: vC,
        fatal: cC,
        details: hC
      } = CC;
      if (!cC)
        if (null === oC || (0, bC.b)(oC.errorKind) || hD.has(oC.dedupe)) {
          if (cD >= bD) return;
          cD++
        } else hD.add(oC.dedupe);
      const kC = {
        ...hC,
        kind: AC,
        code: LC,
        site: vC,
        fatal: String(cC),
        backend: aC
      };
      PC && (kC.adPreload = "true"), null !== oC && (kC.errorKind = oC.errorKind, kC.fingerprint = oC.fingerprint), DC instanceof Error && "string" === typeof DC.stack && (kC.causeStack = DC.stack.slice(0, 2e3)), (0, KC.sr)(eD(CC, DC), kC)
    }
    let rD = kD;

    function yD(CC) {
      const DC = rD;
      return rD = CC, DC
    }
    let iD = () => {};

    function XD(CC) {
      const DC = iD;
      return iD = CC, DC
    }
    let RD = "unpicked",
      ED = !1;

    function xD(CC) {
      RD = CC
    }

    function nD(CC) {
      ED = CC
    }
    const wD = {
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
        mainStall: null,
        staleBuild: "wasm_load",
        disconnect: "disconnect",
        linkCensus: "wasm_load",
        linksReadAfterView: "wasm_load"
      },
      uD = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      jD = new Set(["unstreamedLoad"]),
      SD = new Set(["linkCensus", "linksReadAfterView"]);

    function BD(CC) {
      return SD.has(CC) || jD.has(CC)
    }
    let sD = !1;
    const ZD = 20,
      UD = new Map;
    let TD = 0,
      dD = 0;
    const MD = new Set,
      ID = new Set;

    function eD(CC, DC) {
      const lC = Object.assign(new Error(`${CC.code}: ${CC.message}`), {
        name: "WasmClientCrash",
        cause: null !== DC && void 0 !== DC ? DC : void 0
      });
      return DC instanceof Error && DC.stack && (lC.stack = DC.stack), lC
    }

    function qD(CC) {
      var DC, oC;
      const {
        kind: aC,
        code: PC,
        site: AC,
        fatal: KC,
        message: vC,
        error: bC
      } = CC, cC = !1 !== CC.toTransport && !jD.has(aC), hC = !KC && cC && !SD.has(aC), kC = {
        kind: aC,
        code: PC,
        site: AC,
        fatal: KC,
        message: vC,
        details: null !== (DC = CC.details) && void 0 !== DC ? DC : {}
      }, QC = `${PC}@${AC}${void 0===CC.instance?"":`#${CC.instance}`}${KC?"!":""}`, rC = (null !== (oC = UD.get(QC)) && void 0 !== oC ? oC : 0) + 1;
      if (UD.set(QC, rC), 1 === rC && (BD(aC) || VD((() => {
          const DC = CC.countAs;
          void 0 === DC || MD.has(DC.errorKind) ? (0, LC.m)(aC, PC, vC) : (0, LC.j)(DC.errorKind, DC.code, `${DC.error.name}: ${DC.error.message}`)
        }))), void 0 !== CC.countAs && 1 === rC && JD(CC.countAs), rC > 1 ? 0 === (rC & rC - 1) && VD((() => {
          console.warn(`${HC} ${PC} at ${AC} reported ${rC} times`)
        })) : hC && TD >= ZD ? VD((() => {
          console.warn(`${HC} ${aC} ${PC} at ${AC}: ${vC} (not sent: the session's ${ZD} went)`, kC.details, null !== bC && void 0 !== bC ? bC : "")
        })) : (hC && TD++, function(CC, DC, oC, aC) {
          var PC, AC;
          const {
            kind: KC,
            code: vC,
            site: bC,
            fatal: cC,
            message: hC,
            details: kC
          } = CC;
          VD((() => {
            (cC ? console.error : console.warn)(`${HC} ${KC} ${vC} at ${bC}: ${hC}`, kC, null !== DC && void 0 !== DC ? DC : "")
          }));
          const QC = uD[KC],
            rC = null !== (PC = null !== (AC = wD[KC]) && void 0 !== AC ? AC : QC) && void 0 !== PC ? PC : null;
          aC || null === rC || tD((async () => {
            const {
              reportCappedWasmFailure: DC,
              reportUncappedWasmFailure: oC,
              reportWasmFailure: aC
            } = await lC.e(221).then((() => lC(35644))), PC = SD.has(KC) ? oC : void 0 === QC ? aC : DC, AC = function(CC) {
              let {
                kind: DC,
                site: lC,
                fatal: oC,
                details: aC
              } = CC;
              if ("crash" !== DC) return;
              return {
                ...aC,
                site: lC,
                fatal: String(oC)
              }
            }(CC), bC = () => {
              void 0 === AC ? PC(rC, hC, vC) : PC(rC, hC, vC, AC)
            };
            BD(KC) ? (0, LC.e)(bC) : bC()
          }));
          oC && VD((() => {
            rD(CC, DC)
          }))
        }(kC, bC, cC, void 0 !== CC.countAs)), KC) {
        var yC;
        const DC = null !== (yC = CC.screen) && void 0 !== yC ? yC : {
          text: (0, eC.d)(kC, !0),
          reload: !0,
          stillBlocked: null
        };
        VD((() => {
          iD(DC)
        }))
      }
      return kC
    }

    function tD(CC) {
      HD("counts", (async () => {
        const {
          peekVisitSessionId: DC
        } = await Promise.resolve().then((() => lC(748)));
        null !== DC() && (await CC(), sD = !0)
      }))
    }

    function FD() {
      Promise.all([Promise.resolve().then((() => lC(748))), lC.e(221).then((() => lC(35644)))]).catch((CC => {
        console.warn(`${HC} the counts' modules didn't load ahead`, CC)
      }))
    }

    function JD(CC) {
      MD.has(CC.errorKind) || (MD.add(CC.errorKind), tD((async () => {
        const {
          reportClientError: DC
        } = await Promise.resolve().then((() => lC(2033)));
        DC(CC.errorKind, CC.error, CC.code, !0, void 0, CC.fields)
      })))
    }

    function OD(CC, DC) {
      HD("render_lost", (async () => {
        const [{
          reportClientError: oC
        }, {
          CAPPED_COUNTS_VISIT_CAP: aC
        }] = await Promise.all([Promise.resolve().then((() => lC(2033))), lC.e(221).then((() => lC(35644)))]);
        oC("render_lost", DC, CC, !0, aC)
      }))
    }

    function VD(CC) {
      try {
        CC()
      } catch (DC) {
        try {
          console.warn(`${HC} could not send a report`, DC)
        } catch {}
      }
    }

    function HD(CC, DC) {
      try {
        const lC = DC().catch((DC => {
          console.warn(`${HC} could not send the report to ${CC}`, DC)
        })).finally((() => {
          ID.delete(lC)
        }));
        ID.add(lC)
      } catch (lC) {
        console.warn(`${HC} could not send the report to ${CC}`, lC)
      }
    }
    async function WD(CC) {
      let DC;
      (0, hC.f)();
      const lC = new Promise((lC => {
        DC = setTimeout(lC, CC)
      }));
      await Promise.race([mD(), lC]), clearTimeout(DC)
    }
    async function mD() {
      if (await Promise.allSettled([...ID]), sD) try {
        const {
          flushClientAnalyticsEvents: CC
        } = await Promise.resolve().then((() => lC(1744)));
        await CC()
      } catch (CC) {
        console.warn(`${HC} could not send the counts`, CC)
      }
    }
    async function fD() {
      for (; ID.size > 0;) await Promise.allSettled([...ID])
    }

    function GD() {
      UD.clear(), TD = 0, sD = !1, cD = 0, hD.clear(), dD = 0, MD.clear(), (0, QC.r)()
    }

    function gD(CC) {
      const DC = "object" === typeof CC && null !== CC ? CC.type : CC;
      return "string" !== typeof DC ? "sky not named" : `sky ${JSON.stringify(Array.from(DC).slice(0,vD).join(""))}`
    }

    function zD(CC, DC, lC, oC) {
      dD += DC;
      for (const {
          code: KC,
          detail: LC
        }
        of CC) {
        var aC, PC, AC;
        const CC = (0, kC.ae)(KC),
          DC = (0, QC.g)(KC, LC),
          vC = DC ? "CORE-RenderLinkPending" : `CORE-${CC}`,
          bC = (0, QC.b)(KC, LC),
          cC = null === oC || void 0 === oC ? void 0 : oC(KC, LC),
          hC = void 0 !== (null === bC || void 0 === bC ? void 0 : bC.gpuDetails),
          yC = hC ? null === (aC = (0, EC.w)()) || void 0 === aC ? void 0 : aC.renderer : void 0,
          iC = hC ? ` ${(0,QC.l)()}` : "",
          XC = Array.from([yC && `gpu ${(0,rC.d)(yC)}`, cC].filter(Boolean).join("; ")).slice(0, LD).join(""),
          RC = `core error ${CC}${null!==(PC=null===bC||void 0===bC?void 0:bC.words)&&void 0!==PC?PC:""}${iC}${XC?`: ${XC}`:""}`,
          xC = {
            errorCode: String(KC),
            detail: String(LC),
            droppedBefore: String(dD),
            wasmBuild: lC.wasm,
            clientVersion: lC.client,
            ...null === bC || void 0 === bC ? void 0 : bC.gpuDetails,
            ...ND(KC, LC)
          };
        null !== bC && (0, QC.p)(bC) ? VD((() => {
          console.warn(`${HC} coreError ${vC}: ${RC} (not sent: the session's render warnings of its kind went)`, xC)
        })) : YD(KC) ? VD((() => {
          console.warn(`${HC} coreError ${vC}: ${RC} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, xC)
        })) : qD({
          kind: DC ? "recovered" : Cl(KC, LC),
          code: vC,
          site: WC,
          fatal: !1,
          message: RC,
          details: xC,
          instance: null !== (AC = null === bC || void 0 === bC ? void 0 : bC.instance) && void 0 !== AC ? AC : pD(KC, LC)
        })
      }
    }

    function YD(CC) {
      if (CC !== kC.J.AudioUnknownSound && CC !== kC.J.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: DC,
        lobbyName: lC
      } = (0, AC.e)();
      return null !== DC && (!!(0, oC.l)(DC) || CC === kC.J.AudioUnknownSound && (0, aC.l)(DC, lC))
    }

    function ND(CC, DC) {
      if (CC !== kC.J.RenderDeviceLost) return;
      const lC = DC >>> kC.Q.LINKS_IN_FLIGHT_SHIFT & kC.Q.LINKS_IN_FLIGHT_MAX,
        oC = DC >>> kC.Q.OLDEST_LINK_SHIFT & kC.Q.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(lC),
        oldestLinkMs: String(oC * kC.Q.OLDEST_LINK_UNIT_MS)
      }
    }

    function pD(CC, DC) {
      return CC === kC.J.RenderDeviceLost && 0 !== (DC & kC.Q.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Cl(CC, DC) {
      return CC === kC.J.JobsHeapGaveUp ? "meshHeap" : (0, QC.i)(CC, DC) ? "linksReadAfterView" : (0, QC.f)(CC, DC) ? "linkCensus" : "coreError"
    }

    function Dl(CC) {
      return (0, FC.k)(CC instanceof JC.e ? CC.trap : CC, UC.G, UC.lb)
    }

    function ll(CC, DC, lC) {
      return al(CC, DC, lC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function ol(CC, DC, lC) {
      return al(CC, DC, lC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function al(CC, DC, lC, oC, aC) {
      let {
        memoryDetails: PC = {},
        memoryStep: AC
      } = oC;
      const {
        code: KC,
        details: LC,
        message: vC
      } = (0, uC.D)(CC, DC), bC = [];
      Object.assign(LC, (0, OC.f)(CC.error)), null !== lC && (LC.trapKind = lC.kind, null !== lC.panic && (LC.panic = (0, FC.h)(lC.panic)), lC.refusedBytes > 0 && (LC.refusedAllocation = String(lC.refusedBytes)), bC.push((0, FC.l)(lC.kind, lC.refusedBytes))), void 0 !== AC && bC.push(`memory=${AC}`);
      const cC = CC.error instanceof Pl;
      return cC && (0, qC.E)(), qD({
        kind: "crash",
        code: KC,
        site: CC.site,
        fatal: aC,
        message: [...bC, vC].join("; "),
        details: {
          ...LC,
          ...PC,
          ...void 0 === AC ? {} : {
            memoryStep: AC
          }
        },
        error: CC.error,
        screen: cC ? Kl("graphicsLost") : void 0
      })
    }
    class Pl extends Error {}

    function Al(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== CC && (0, qC.E)(), qD({
        kind: "unsupported",
        code: DC,
        site: mC,
        fatal: !0,
        message: lC,
        details: {
          ...oC,
          cause: CC,
          status: DC
        },
        screen: Kl(CC)
      })
    }

    function Kl(CC) {
      const DC = (0, PC.v)(RC.siteUsed),
        lC = (0, eC.r)(CC, DC),
        oC = "noContext" === CC || "graphicsLost" === CC ? (0, eC.j)(CC, DC) : null;
      return {
        text: lC,
        reload: "general:tryAgain" === lC.confirm,
        stillBlocked: oC
      }
    }

    function Ll(CC, DC, lC) {
      return qD({
        kind: "recovered",
        code: "reprobed" === CC ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: mC,
        fatal: !1,
        message: lC,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: DC,
          step: CC
        }
      })
    }
    const vl = 9;

    function bl(CC) {
      const DC = "recovered" === CC.outcome ? "recovered" : "gave_up",
        lC = "load" === CC.step ? `wasm_load_${DC}${CC.oom?"_oom":""}` : `no_context_${DC}`;
      return "recovered" === CC.outcome ? `${lC}_t${Math.min(CC.tries,vl)}` : "load" === CC.step ? `${lC}_${CC.stage}` : lC
    }

    function cl(CC) {
      const {
        step: DC,
        outcome: lC,
        tries: oC,
        detail: aC,
        details: PC = {}
      } = CC, AC = "load" === CC.step ? {
        stage: CC.stage,
        ...CC.oom ? {
          oom: "true"
        } : {}
      } : {};
      return qD({
        kind: "recovered",
        code: bl(CC),
        site: mC,
        fatal: !1,
        message: aC,
        details: {
          ...PC,
          step: DC,
          outcome: lC,
          tries: String(oC),
          ...AC
        }
      })
    }

    function hl(CC) {
      return qD({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: AD,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: CC.join(",")
        }
      })
    }
    const kl = "reload=wasm";

    function Ql(CC, DC, lC) {
      return qD({
        kind: "unsupported",
        code: DC,
        site: mC,
        fatal: !1,
        message: [kl, lC].join("; "),
        details: {
          cause: CC,
          status: DC,
          fallback: "wasmReload"
        }
      })
    }

    function rl() {
      const {
        code: CC,
        message: DC
      } = tC.b;
      return qD({
        kind: "unstreamedLoad",
        code: CC,
        site: mC,
        fatal: !1,
        message: DC
      })
    }
    class yl extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function il(CC) {
      return CC instanceof BC.q ? 0 === CC.code ? "JOIN-matchmake" : `JOIN-${CC.code}` : CC instanceof BC.e ? 0 === CC.code ? `JOIN-${CC.stage}` : `JOIN-${CC.stage}-${CC.code}` : CC instanceof SC.c ? "JOIN-gameCode" : CC instanceof yl ? "JOIN-turnstilePage" : CC instanceof BC.C ? "JOIN-trafficCheck" : CC instanceof nC.d ? "JOIN-timeout" : "JOIN-network"
    }

    function Xl(CC, DC) {
      const lC = (0, OC.l)(CC),
        oC = {
          wasmBuild: DC.wasm,
          clientVersion: DC.client
        },
        aC = CC instanceof yl ? {
          text: (0, eC.l)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        PC = (0, sC.g)(CC),
        AC = "expected" !== PC;
      return qD({
        kind: "join",
        code: il(CC),
        site: fC,
        fatal: !0,
        message: lC,
        details: oC,
        error: CC,
        screen: aC,
        toTransport: AC,
        instance: PC
      })
    }

    function Rl(CC, DC, lC) {
      var oC;
      const aC = (0, sC.g)(CC),
        PC = {
          cause: (CC instanceof BC.e || CC instanceof BC.q) && null !== (oC = CC.serverText) && void 0 !== oC ? oC : "",
          sinceJoinStart: (0, xC.c)(lC.sinceJoinStartMs),
          game: lC.game,
          ...(0, xC.i)(),
          wasmBuild: DC.wasm,
          clientVersion: DC.client
        };
      return qD({
        kind: "pageJoin",
        code: il(CC),
        site: fC,
        fatal: !1,
        message: (0, OC.l)(CC),
        details: PC,
        error: CC,
        toTransport: "unrecognised" === aC,
        instance: aC
      })
    }
    const El = {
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

    function xl(CC, DC) {
      let {
        unused: lC,
        answered: oC,
        gJ: aC
      } = CC;
      const {
        code: PC,
        message: AC
      } = El[lC], KC = {
        unused: lC,
        answered: String(oC),
        gJ: String(aC),
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return qD({
        kind: "seat",
        code: PC,
        site: fC,
        fatal: !1,
        message: AC,
        details: KC
      })
    }

    function nl(CC, DC, lC) {
      var oC;
      let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (oC = CC.name) && void 0 !== oC ? oC : String(CC.code);
      const PC = {
          closeCode: String(CC.code),
          recognised: String(null !== CC.name),
          closeReason: lC.closeReason,
          sinceJoined: (0, xC.c)(lC.sinceJoinedMs),
          game: lC.game,
          ...(0, xC.i)(),
          wasmBuild: DC.wasm,
          clientVersion: DC.client
        },
        AC = null === CC.name && !(0, xC.e)(CC.code);
      return qD({
        kind: "disconnect",
        code: aC,
        site: GC,
        fatal: !1,
        message: "Left room",
        details: PC,
        toTransport: AC
      })
    }

    function wl(CC, DC) {
      const lC = {
        ...(0, yC.o)(CC),
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return qD({
        kind: "disconnect",
        code: `reconnect-${CC.reason}`,
        site: fC,
        fatal: !1,
        message: "Reconnect failed",
        details: lC
      })
    }

    function ul(CC) {
      return CC.error instanceof TC.f ? `MODEL-${CC.error.status}` : CC.error instanceof dC.j ? "MODEL-ring" : "MODEL-network"
    }

    function jl(CC, DC) {
      const lC = ul(CC),
        oC = `model file ${CC.file} ${CC.startup?"(startup) ":""}could not load`,
        aC = {
          file: String(CC.file),
          url: CC.url,
          wasmBuild: DC.wasm,
          clientVersion: DC.client
        };
      return qD({
        kind: CC.startup ? "model" : "modelLate",
        code: lC,
        site: gC,
        fatal: CC.startup,
        message: oC,
        details: aC,
        error: CC.error
      })
    }

    function Sl(CC, DC) {
      const lC = {
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return qD({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: zC,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: lC,
        error: CC
      })
    }

    function Bl(CC, DC, lC) {
      const oC = {
        delayMs: String(DC),
        wasmBuild: lC.wasm,
        clientVersion: lC.client
      };
      CC instanceof TC.f && (oC.status = String(CC.status));
      return qD({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: zC,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: oC,
        error: CC
      })
    }

    function sl(CC, DC) {
      const lC = {
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return qD({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: uC.y,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: lC,
        error: CC
      })
    }

    function Zl(CC, DC) {
      const lC = {
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return qD({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: lD,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: lC,
        error: CC
      })
    }

    function Ul(CC, DC, lC, oC) {
      const aC = {
        wasmBuild: oC.wasm,
        clientVersion: oC.client
      };
      return qD({
        kind: "texturePackKeptOut",
        code: (0, cC.f)("wasm", CC, DC),
        site: oD,
        fatal: !1,
        message: DC.detail,
        details: aC,
        error: lC
      })
    }

    function Tl(CC, DC) {
      const {
        frames: lC,
        acks: oC,
        mask: aC,
        outcome: PC
      } = CC, AC = {
        frames: String(lC),
        acks: String(oC),
        mask: String(aC),
        outcome: null !== PC && void 0 !== PC ? PC : "resynced",
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return qD({
        kind: "recovered",
        code: "rejoined" === PC ? "CORE-eventOverflowRejoin" : "failed" === PC ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: CD,
        fatal: !1,
        message: `the event buffer refused records in ${lC} frames`,
        details: AC
      })
    }

    function dl(CC, DC, lC) {
      return qD({
        kind: "recovered",
        code: "CORE-workerLost",
        site: CC,
        fatal: !1,
        message: `a ${CC} worker was lost`,
        details: {
          reason: DC,
          wasmBuild: lC.wasm,
          clientVersion: lC.client
        }
      })
    }

    function Ml(CC, DC, lC, oC) {
      const aC = {
          reason: CC,
          pageBuild: oC.build,
          pageAgeMin: String(Math.floor(oC.ageMs / 6e4)),
          wasmBuild: lC.wasm,
          clientVersion: lC.client
        },
        PC = DC ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return qD({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: uC.y,
        fatal: !1,
        message: PC,
        details: aC
      })
    }

    function Il(CC, DC, lC) {
      const oC = {
        wasmBuild: lC.wasm,
        clientVersion: lC.client
      };
      return qD({
        kind: "recovered",
        code: CC,
        site: uC.o,
        fatal: !1,
        message: DC,
        details: oC
      })
    }

    function el(CC, DC) {
      const lC = {
        lastReason: CC,
        wasmBuild: DC.wasm,
        clientVersion: DC.client
      };
      return qD({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: uC.y,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: lC
      })
    }

    function ql(CC, DC, lC) {
      return qD({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: uC.m,
        fatal: !1,
        message: `${(0,ZC.B)(CC)}: the session shed load`,
        details: {
          cause: CC,
          ...DC,
          wasmBuild: lC.wasm,
          clientVersion: lC.client
        }
      })
    }

    function tl(CC, DC, lC, oC) {
      var aC, PC;
      return {
        game: CC,
        cause: DC,
        census: null === lC ? "none" : JSON.stringify(lC),
        gpu: null !== (aC = null === (PC = (0, EC.w)()) || void 0 === PC ? void 0 : PC.renderer) && void 0 !== aC ? aC : "",
        browser: (0, QC.l)(),
        wasmBuild: oC.wasm,
        clientVersion: oC.client
      }
    }

    function Fl(CC, DC, lC, oC) {
      const aC = (0, QC.n)(),
        PC = {
          ...tl(CC, DC, lC, oC),
          renderWarned: String(aC)
        },
        AC = `first view drew no whole terrain in ${MC.h/1e3} s, ${DC}${aC?", render warned":""}`;
      return qD({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: aD,
        fatal: !1,
        message: AC,
        details: PC
      })
    }

    function Jl(CC, DC, lC, oC, aC) {
      const PC = {
          ...tl(CC, lC.cause, oC, aC),
          waitedMs: String(Math.round(DC.waitedMs)),
          visibleMs: String(Math.round(DC.visibleMs)),
          drawnMs: String(Math.round(DC.drawnMs)),
          frames: String(DC.frames),
          renderPending: String(lC.renderPending),
          viewWait: null === lC.wait ? "none" : lC.wait.slice(0, 6).join(",")
        },
        AC = (0, jC.k)(DC, lC);
      return qD({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: aD,
        fatal: !1,
        message: AC,
        details: PC
      })
    }

    function Ol(CC, DC, lC, oC, aC) {
      const PC = (0, iC.g)(),
        AC = (0, iC.e)(CC, DC, lC, oC, PC),
        KC = {
          gpuModel: PC,
          wasmBuild: aC.wasm,
          clientVersion: aC.client
        };
      return qD({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: PD,
        fatal: !1,
        message: AC,
        details: KC
      })
    }

    function Vl(CC, DC, lC) {
      return qD({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: CC,
        fatal: !1,
        message: `a ${CC} worker did not start`,
        details: {
          waitedMs: String(Math.round(DC)),
          wasmBuild: lC.wasm,
          clientVersion: lC.client
        }
      })
    }

    function Hl(CC, DC, lC) {
      return qD({
        kind: "recovered",
        code: "CORE-replayFault",
        site: CC,
        fatal: !1,
        message: `the replay's ${CC} failed`,
        details: {
          wasmBuild: lC.wasm,
          clientVersion: lC.client
        },
        error: DC
      })
    }

    function Wl(CC, DC) {
      const lC = {
          wasmBuild: DC.wasm,
          clientVersion: DC.client
        },
        oC = CC instanceof Error ? CC.message : String(CC);
      return qD({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: KD,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: lC,
        instance: oC,
        error: CC
      })
    }
    const ml = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function fl(CC) {
      if (0 === CC) return "none";
      const DC = [60, 600, 3600].find((DC => CC < DC));
      return void 0 === DC ? "ge3600" : `lt${DC}`
    }

    function Gl(CC, DC) {
      return null === CC ? "unbound" : (0, XC.k)(DC - CC)
    }

    function gl(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (CC & kC.Q.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (CC & kC.Q.LINKS_RUNNING) ? "links running" : "", `frames ${(0,rC.d)(fl(CC&kC.Q.FRAMES))}`, `up ${(0,rC.d)(Gl(DC,lC))}`].filter(Boolean).join(", ")
    }

    function zl(CC, DC, lC) {
      const oC = "lost" === DC && void 0 !== lC ? ` (${lC})` : "";
      return `the ${CC} ${ml[DC]}${oC}`
    }
    const Yl = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Nl(CC, DC, lC, oC) {
      var aC;
      let {
        restoreLost: PC = !1,
        adapterRemembered: AC = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, KC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const LC = null === lC || void 0 === lC ? void 0 : lC.message,
        vC = "pipeline_failed" === DC ? DC : lC instanceof wC.f ? "timeout" : (0, XC.t)("frames_refused" === DC, "string" === typeof LC ? LC : ""),
        bC = null === oC.boundAtMs ? "unbound" : `up${(0,XC.h)(KC-oC.boundAtMs)}`,
        cC = null === oC.adapter ? "no adapter" : (0, XC.q)(oC.adapter),
        hC = `${!0===oC.indirectHangs?" ih":""}${!0===oC.restoresSkipped?" nr":""}${PC?" rl":""}${AC?" ar":""}`,
        kC = `${vC} ${(0,wC.g)()?"hidden":"visible"} ${bC}${hC} ${cC}`;
      if ("webgpu" !== CC || "lost" !== DC && "frames_refused" !== DC) return {
        detail: kC,
        count: void 0
      };
      return {
        detail: kC,
        count: {
          errorKind: "render_lost",
          error: new Error(kC),
          code: (0, XC.C)(vC, null !== (aC = oC.boundAtMs) && void 0 !== aC ? aC : KC, KC).code,
          fields: {
            renderBackend: VC.d.webgpu
          }
        }
      }
    }

    function pl(CC, DC, lC) {
      const {
        count: oC
      } = Nl("webgpu", CC, DC, lC);
      void 0 !== oC && JD(oC)
    }
    const Co = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function Do(CC) {
      var DC;
      return null !== (DC = CC instanceof Error ? CC.reason : void 0) && void 0 !== DC ? DC : ""
    }

    function oo(CC, DC, oC) {
      var aC, PC, AC, KC, LC;
      let {
        from: bC,
        cause: cC = "lost",
        restoreLost: hC = !1,
        adapterRemembered: kC = !1,
        error: yC,
        context: iC = Yl,
        session: EC = Co
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, xC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: nC,
        count: wC
      } = Nl(CC, cC, yC, iC, {
        restoreLost: hC,
        adapterRemembered: kC
      }, xC), uC = {
        reloadFrom: null !== bC && void 0 !== bC ? bC : "",
        losses: String(DC),
        cause: cC,
        detail: nC,
        vendor: null !== (aC = null === (PC = iC.adapter) || void 0 === PC ? void 0 : PC.vendor) && void 0 !== aC ? aC : "",
        architecture: null !== (AC = null === (KC = iC.adapter) || void 0 === KC ? void 0 : KC.architecture) && void 0 !== AC ? AC : "",
        indirectHangs: String(iC.indirectHangs),
        restoresSkipped: String(iC.restoresSkipped),
        restoreLost: String(hC),
        adapterRemembered: String(kC),
        lossReason: Do(yC),
        samples: String(EC.samples),
        sunShadows: String(EC.sunShadows),
        renderDistance: String(EC.renderDistance),
        gpuFamily: null !== (LC = (0, vC.b)()) && void 0 !== LC ? LC : "",
        browser: (0, QC.l)(),
        siteUsed: RC.siteUsed,
        wasmBuild: oC.wasm,
        clientVersion: oC.client
      }, jC = "webgpu" !== CC && void 0 !== bC ? function(CC, DC, lC, oC) {
        return `: ${CC}, ${DC?"restore lost":"not restored"}, up ${(0,rC.d)(Gl(lC,oC))}`
      }(bC, hC, iC.boundAtMs, xC) : "", SC = `${zl(CC,cC)}${jC}`, BC = qD({
        kind: "recovered",
        code: "CORE-renderLost",
        site: NC,
        fatal: !1,
        message: SC,
        details: uC,
        error: yC,
        countAs: wC
      });
      return HD("ga", (async () => {
        const {
          logError: DC
        } = await Promise.resolve().then((() => lC(4178))), oC = `${XC.d["webgpu"===CC?"WebGPU":"WebGL2"]}\n Error: ${nC}`;
        DC("warning", oC), DC("error", oC)
      })), BC
    }

    function ao(CC, DC) {
      var lC, oC;
      const aC = null === CC.name ? "TEXTURE-sources" : null === CC.url ? "TEXTURE-nourl" : CC.error instanceof IC.d ? `TEXTURE-${CC.error.status}` : "TEXTURE-network",
        PC = null === CC.name ? "terrain textures could not load" : `terrain texture ${CC.name} could not load`,
        AC = {
          texture: null !== (lC = CC.name) && void 0 !== lC ? lC : "",
          url: null !== (oC = CC.url) && void 0 !== oC ? oC : "",
          wasmBuild: DC.wasm,
          clientVersion: DC.client
        };
      return qD({
        kind: "terrainTexture",
        code: aC,
        site: uC.v,
        fatal: !1,
        message: PC,
        details: AC,
        error: CC.error
      })
    }
    const Po = {
      previewAnimations: {
        site: pC,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: DD,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Ao(CC, DC, lC, oC) {
      const {
        site: aC,
        prefix: PC,
        name: AC
      } = Po[CC], {
        stage: KC,
        error: LC
      } = lC;
      return qD({
        kind: CC,
        code: "decode" === KC ? null === LC ? `${PC}-decode` : `${PC}-trap` : LC instanceof TC.f ? `${PC}-${LC.status}` : `${PC}-network`,
        site: aC,
        fatal: !1,
        message: "decode" === KC ? `${AC} did not decode` : `${AC} could not load`,
        details: {
          url: DC,
          wasmBuild: oC.wasm,
          clientVersion: oC.client
        },
        error: LC
      })
    }
    const Ko = "staleBuild";

    function Lo(CC, DC, lC) {
      const oC = {
          failedSite: CC.site,
          url: CC.url,
          from: CC.from,
          sameBuild: String(CC.from === DC),
          reloadMs: String(Math.max(0, Date.now() - CC.at)),
          wasmBuild: lC.wasm,
          clientVersion: lC.client
        },
        aC = `reloaded into a newer build after ${CC.site} failed to load: ${CC.error}`;
      return qD({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Ko,
        fatal: !1,
        message: aC,
        details: oC
      })
    }
  },
  38309: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      h: () => aC,
      l: () => AC,
      p: () => LC
    });
    var oC = lC(5932);
    const aC = 3e4,
      PC = 900;

    function AC(CC, DC) {
      const lC = null === CC ? 0 : DC - CC;
      return lC <= PC ? lC : 0
    }
    class KC {
      constructor(CC) {
        this.Pc = CC, this.waitedMs = 0, this.lastMs = null
      }
      frame(CC, DC) {
        return !!DC || (this.waitedMs += AC(this.lastMs, CC), this.lastMs = CC, !(this.waitedMs < aC) && (this.Pc(), !0))
      }
    }

    function LC(CC, DC) {
      return 0 === (CC & oC._.ChunkRequested) ? "no_chunk_request" : 0 === (CC & oC._.ChunkStored) ? "chunk_not_stored" : 0 === (CC & oC._.MeshLanded) ? "not_meshed" : null === DC ? "no_frame_drawn" : 0 === DC.terrainParts ? "no_terrain_parts" : DC.terrainCompiling > 0 ? "terrain_compiling" : DC.terrainOpaque + DC.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  38305: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => LC,
      g: () => AC,
      k: () => bC
    });
    var oC = lC(216),
      aC = lC(38309);
    const PC = ["view", "startup", "skipped"];

    function AC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
      return 0 === CC.clientWidth || 0 === CC.clientHeight || 0 === DC.width || 0 === DC.height
    }

    function KC(CC) {
      if (null === CC) return "none";
      const [DC, lC, oC, aC] = CC, PC = [
        ["link", DC],
        ["terrain", lC],
        ["eK", oC],
        ["other", aC]
      ];
      let AC = "none",
        KC = 0;
      for (const [LC, vC] of PC) vC > KC && (AC = LC, KC = vC);
      return AC
    }
    class LC {
      constructor(CC) {
        this.gap = CC, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(CC, DC) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = CC, DC || this.pageShown(CC))
      }
      pageShown(CC) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = CC, this.gap.restart(CC))
      }
      animationFrame(CC, DC, lC) {
        !this.open || null === this.visibleFromMs || CC <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === DC ? this.gap.paced() : "skipped" === DC ? this.undrawn.skipped++ : "none" === DC && this.undrawn[lC ? "startup" : "view"]++)
      }
      frame(CC) {
        this.open && (this.drawnMs += (0, aC.l)(this.lastFrameMs, CC), this.lastFrameMs = CC, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(CC, DC) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const lC = null === this.visibleFromMs ? null : this.gap.words(!1, DC);
        return this.gap.stop(), {
          end: CC,
          waitedMs: Math.max(DC - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(DC - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: lC
        }
      }
    }

    function vC(CC) {
      return CC < 5e3 ? "brief" : CC < 15e3 ? "short" : CC < 6e4 ? "long" : "very_long"
    }

    function bC(CC, DC) {
      var lC, aC;
      const AC = [...null === CC.page ? [] : CC.page.split(" "), ...PC.filter((DC => CC.undrawn[DC] > 0)).map((CC => `undrawn:${CC}`)), ...DC.canvasEmpty ? ["canvas:empty"] : []],
        LC = [
          ["", `first view unshown, ${DC.cause}, ended ${CC.end}`],
          [", ", 0 === CC.visibleMs ? "visible none" : `visible ${vC(CC.visibleMs)}`],
          [", ", 0 === CC.frames ? "no frames" : `drew ${vC(CC.drawnMs)}`], ...AC.map(((CC, DC) => [0 === DC ? ", " : " ", CC])), [", ", `waited ${vC(CC.waitedMs)}`],
          [", ", DC.bound ? "bound" : "unbound"], ...DC.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", DC.startupLoaded ? "startup in" : "startup out"],
          [", ", DC.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${KC(DC.wait)}${(null!==(lC=null===(aC=DC.wait)||void 0===aC?void 0:aC[4])&&void 0!==lC?lC:0)>0?" gapped":""}`]
        ];
      let bC = "";
      for (const [PC, KC] of LC) {
        const CC = bC + PC + KC;
        if (CC.length > oC.db) break;
        bC = CC
      }
      return bC
    }
  },
  38313: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      d: () => iC,
      h: () => rC,
      k: () => yC,
      m: () => hC,
      p: () => kC,
      q: () => bC,
      s: () => cC,
      u: () => QC
    });
    class oC extends Error {
      constructor(CC) {
        super(`the join's code did not load: ${CC instanceof Error?CC.message:String(CC)}`, {
          cause: CC
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === CC || void 0 === CC ? void 0 : CC.request
      }
    }
    let aC = null,
      PC = null,
      AC = null;
    const KC = [];
    let LC = null;

    function vC(CC, DC) {
      try {
        CC(DC)
      } catch (lC) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", lC)
      }
    }

    function bC() {
      return LC
    }

    function cC(CC) {
      KC.push(CC), null !== LC && vC(CC, LC)
    }

    function hC(CC) {
      return aC ??= Promise.all([lC.e(86), lC.e(114), lC.e(89), lC.e(173), lC.e(92), lC.e(227), lC.e(261), lC.e(113), lC.e(246), lC.e(137), lC.e(251), lC.e(313), lC.e(250), lC.e(226), lC.e(51), lC.e(184), lC.e(216), lC.e(217), lC.e(287), lC.e(138), lC.e(104), lC.e(70)]).then((() => lC(44255))).then((DC => {
        DC.loadAudio(CC), LC = DC;
        for (const CC of KC) vC(CC, DC);
        return DC
      })).catch((CC => {
        throw aC = null, CC
      })), aC
    }
    async function kC(CC, DC) {
      try {
        const lC = await hC(CC);
        await lC.loadClientGame(DC)
      } catch (lC) {
        throw new oC(lC)
      }
    }

    function QC(CC, DC) {
      PC = {
        running: CC,
        shell: DC
      }
    }

    function rC() {
      return AC
    }
    async function yC(CC) {
      const DC = PC;
      if ((null === DC || void 0 === DC ? void 0 : DC.running) !== CC) throw new Error("the core's session has ended");
      const lC = await hC(DC.shell.audio).catch((CC => {
        throw new oC(CC)
      }));
      if (null !== AC) return AC;
      if (PC !== DC || CC.isStopped) throw new Error("the core stopped while the game code loaded");
      if (AC = lC.startGameHost(CC, DC.shell), null === AC) throw new Error("the core's shared tables didn't read, so the game can't start");
      return AC
    }

    function iC() {
      null !== AC && (null !== LC ? LC.endGameHost(AC) : AC.closeGame()), AC = null, PC = null
    }
  },
  38195: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    const oC = {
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
  38320: (CC, DC, lC) => {
    lC.d(DC, {
      C: () => cC,
      E: () => KC,
      e: () => vC,
      i: () => PC,
      l: () => AC,
      m: () => aC,
      q: () => kC,
      s: () => bC,
      w: () => LC,
      y: () => hC
    });
    var oC = lC(2079);
    const aC = new Uint8Array([12]),
      PC = 2e3,
      AC = 257;

    function KC(CC) {
      const DC = new Uint8Array(4);
      return new DataView(DC.buffer).setUint32(0, CC, !0), DC
    }
    class LC extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class vC extends Error {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(CC), this.stage = DC, this.code = lC, this.serverText = oC, this.socketOpened = aC, this.name = "JoinError"
      }
    }
    class bC extends Error {
      constructor(CC) {
        super(CC), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class cC extends Error {
      constructor(CC) {
        super((0, oC.e)(CC), {
          cause: CC
        }), this.name = "TrafficCheckError"
      }
    }
    class hC extends Error {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(CC, {
          cause: lC
        }), this.networkLost = DC, this.httpStatus = oC, this.name = "SeatRequestError"
      }
    }
    class kC extends Error {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(CC), this.code = DC, this.serverText = lC, this.name = "MatchmakeError"
      }
    }
  },
  38323: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => kC,
      g: () => hC,
      j: () => QC
    });
    var oC = lC(3907),
      aC = lC(2641),
      PC = lC(38326),
      AC = lC(38277),
      KC = lC(38334),
      LC = lC(38320),
      vC = lC(38337);
    const bC = "seat reservation expired.",
      cC = "early_leave";

    function hC(CC) {
      if (CC instanceof AC.d) return "expected";
      if (CC instanceof LC.y) return CC.networkLost ? "expected" : "unrecognised";
      if (CC instanceof LC.e) {
        if ("closed" === CC.stage && (0 === CC.code || (0, aC.e)(CC.code))) return "expected";
        if ("roomError" === CC.stage && (CC.serverText === bC || CC.serverText === cC)) return "expected"
      }
      return CC instanceof LC.e || CC instanceof LC.q ? null === (0, KC.f)(CC.code).name ? "unrecognised" : "known" : (0, oC.h)(CC) ? "expected" : CC instanceof LC.C || CC instanceof vC.e ? "known" : "unrecognised"
    }

    function kC(CC) {
      return CC instanceof AC.d ? "timedOut" : "expected" !== hC(CC) || (0, oC.h)(CC) || CC instanceof LC.e && 1001 === CC.code ? void 0 : "failed"
    }

    function QC(CC) {
      return CC instanceof LC.e && "attach" !== CC.stage ? (0, PC.b)(CC, "closed" !== CC.stage || CC.socketOpened ? "socket" : "socket_unopened") : CC instanceof LC.y ? {
        at: "seat_lost",
        code: CC.httpStatus
      } : CC instanceof LC.q || CC instanceof AC.d ? (0, PC.b)(CC, CC instanceof AC.d ? CC.leg : "seat") : void 0
    }
  },
  38350: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC,
      e: () => vC,
      g: () => kC,
      j: () => cC
    });
    var oC = lC(2571),
      aC = lC(5928),
      PC = lC(38353),
      AC = lC(38355),
      KC = lC(37988);
    const LC = 395,
      vC = 2147483648,
      bC = new Uint8Array(0);
    class cC extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class hC extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class kC {
      constructor(CC, DC, lC) {
        var oC, aC, AC, KC;
        let LC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = CC, this.build = DC, this.onFailure = lC, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.pb = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (oC = LC.fetchFile) && void 0 !== oC ? oC : CC => (0, PC.k)(CC), this.onWritten = null !== (aC = LC.onWritten) && void 0 !== aC ? aC : null, this.onTaken = null !== (AC = LC.onTaken) && void 0 !== AC ? AC : null, this.onPackFileFailed = null !== (KC = LC.onPackFileFailed) && void 0 !== KC ? KC : null, this.startupLeft = new Set(CC.startup);
        for (const PC of CC.startup) this.request(PC)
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
      drawnUrl(CC) {
        return this.drawn.get(CC)
      }
      request(CC) {
        const DC = this.pending.get(CC);
        if (!0 === (null === DC || void 0 === DC ? void 0 : DC.ask)) return;
        const lC = this.rc(CC, !0);
        lC.recheck = void 0 !== DC;
        const oC = this.drawn.get(CC);
        if (void 0 !== oC) return lC.eK = !0, lC.recheck = !0, void this.fetch(CC, lC, oC);
        this.fetchWanted(CC, lC)
      }
      async refresh() {
        const CC = ++this.refreshes,
          DC = new Set;
        for (const AC of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const CC of AC) 0 === (CC & PC.h) && DC.add(CC);
        const lC = [...DC];
        let oC;
        try {
          oC = await Promise.all(lC.map((CC => this.wanted(CC))))
        } catch {
          return null
        }
        if (CC !== this.refreshes) return null;
        const aC = {
          resent: 0,
          refetched: 0,
          delivered: lC.filter((CC => this.drawn.has(CC))).length
        };
        return lC.forEach(((CC, DC) => {
          const {
            url: lC,
            inPlaceOf: PC
          } = oC[DC], AC = this.pending.get(CC);
          if (void 0 !== AC) {
            if (AC.eK || void 0 === AC.url) return void(AC.recheck = !0);
            if (AC.url === lC) return;
            aC.refetched++;
            const DC = this.rc(CC, AC.ask);
            return DC.recheck = AC.recheck, void this.fetch(CC, DC, lC, PC)
          }
          const KC = this.written.get(CC);
          void 0 === KC ? this.drawn.get(CC) !== (null !== lC && void 0 !== lC ? lC : void 0) && (aC.resent++, this.fetch(CC, this.rc(CC, !1), lC, PC)) : KC.url !== (null !== lC && void 0 !== lC ? lC : "") && (KC.attempt.recheck = !0)
        })), aC
      }
      taken(CC, DC) {
        const lC = new Set,
          oC = new Set;
        for (const aC of Array.from(DC)) 0 === (aC & vC) ? lC.add(aC) : oC.add((aC & ~vC) >>> 0);
        for (const [aC, PC] of this.written) PC.seq > CC || (this.written.delete(aC), lC.has(PC.seq) ? this.refusedFile(aC, PC) : this.takenFile(aC, PC, !PC.empty && !oC.has(PC.seq)))
      }
      takenFile(CC, DC, lC) {
        const {
          attempt: oC
        } = DC;
        if (lC) {
          var aC;
          this.drawn.set(CC, DC.url), this.undrawn.delete(CC), void 0 !== oC.inPlaceOf ? this.refusedPack.set(CC, oC.inPlaceOf) : oC.eK || this.refusedPack.delete(CC), null === (aC = this.onTaken) || void 0 === aC || aC.call(this, CC, !0);
          const lC = this.pending.get(CC);
          if (!0 === (null === lC || void 0 === lC ? void 0 : lC.eK) && lC.url !== DC.url) {
            const lC = this.rc(CC, !0);
            lC.eK = !0, lC.recheck = !0, this.fetch(CC, lC, DC.url)
          }
        } else {
          var PC;
          this.drawn.has(CC) || this.undrawn.add(CC), null === (PC = this.onTaken) || void 0 === PC || PC.call(this, CC, !1)
        }
        oC.recheck && this.resendIfChanged(CC)
      }
      refusedFile(CC, DC) {
        var lC, oC;
        if (null === (lC = this.onTaken) || void 0 === lC || lC.call(this, CC, !1), this.refusedPack.set(CC, DC.url), this.pending.has(CC)) return void(null === (oC = this.onPackFileFailed) || void 0 === oC || oC.call(this, CC, QC(DC.url)));
        const aC = this.rc(CC, DC.attempt.ask);
        aC.recheck = DC.attempt.recheck, this.afterRefusal(CC, aC, DC.url)
      }
      async afterRefusal(CC, DC, lC) {
        var oC;
        let aC;
        try {
          aC = await this.wanted(CC)
        } catch (PC) {
          return void(this.pending.get(CC) === DC && this.giveUp(CC, DC, lC, PC))
        }
        this.pending.get(CC) === DC && (aC.inPlaceOf !== lC ? DC.ask || (null !== (oC = aC.url) && void 0 !== oC ? oC : void 0) !== this.drawn.get(CC) ? this.fetch(CC, DC, aC.url, aC.inPlaceOf) : this.pending.delete(CC) : this.fallBack(CC, DC, lC, QC(lC)))
      }
      rc(CC, DC) {
        const lC = {
          url: void 0,
          ask: DC,
          eK: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(CC, lC);
        for (let oC = this.ready.length - 1; oC >= 0; oC--) this.ready[oC].file === CC && this.ready.splice(oC, 1);
        return lC
      }
      async wanted(CC) {
        const DC = await this.files.url(CC);
        return null !== DC && this.refusedPack.get(CC) === DC ? {
          url: await this.files.shippedUrl(CC),
          inPlaceOf: DC
        } : {
          url: DC,
          inPlaceOf: void 0
        }
      }
      fetchWanted(CC, DC) {
        const lC = this.files.url(CC);
        lC instanceof Promise ? lC.then((lC => {
          this.fetchFound(CC, DC, lC)
        }), (lC => {
          this.pending.get(CC) === DC && this.giveUp(CC, DC, "", lC)
        })) : this.fetchFound(CC, DC, lC)
      }
      fetchFound(CC, DC, lC) {
        null !== lC && this.refusedPack.get(CC) === lC ? Promise.resolve(this.files.shippedUrl(CC)).then((oC => {
          this.fetch(CC, DC, oC, lC)
        }), (oC => {
          this.pending.get(CC) === DC && this.giveUp(CC, DC, lC, oC)
        })) : this.fetch(CC, DC, lC)
      }
      fetch(CC, DC, lC, oC) {
        this.pending.get(CC) === DC && (DC.url = lC, DC.inPlaceOf = oC, null !== lC ? this.load(CC, DC, lC) : this.buildFile(CC, DC, "", bC))
      }
      load(CC, DC, lC) {
        const oC = this.pb.get(CC);
        (null === oC || void 0 === oC ? void 0 : oC.url) !== lC ? this.fetchFile(lC).then((oC => {
          var aC, PC;
          this.pending.get(CC) === DC && (this.keptTotal += oC.byteLength - (null !== (aC = null === (PC = this.pb.get(CC)) || void 0 === PC ? void 0 : PC.glb.byteLength) && void 0 !== aC ? aC : 0), this.pb.set(CC, {
            url: lC,
            glb: oC
          }), this.buildFile(CC, DC, lC, oC))
        }), (oC => {
          this.pending.get(CC) === DC && this.fallBack(CC, DC, lC, oC)
        })) : this.buildFile(CC, DC, lC, oC.glb)
      }
      buildFile(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const AC = oC.byteLength > 0 && (0, PC.n)(lC) ? (CC | PC.e) >>> 0 : CC;
        this.queueRecord(CC, DC, lC, oC, this.build(AC, oC), aC)
      }
      queueRecord(CC, DC, lC, oC, PC, KC) {
        PC.then((PC => {
          if (this.pending.get(CC) !== DC) return;
          if (aC.q + (0, aC.pe)(PC.byteLength) > aC.Kc) return void this.ringRefused(CC, DC, lC, new cC(`${rC(lC)}'s record is ${PC.byteLength-AC.c} bytes, past the cmd ring's ${aC.Kc}`), KC);
          const LC = {
            file: CC,
            url: lC,
            payload: PC,
            glb: oC,
            attempt: DC
          };
          KC ? this.ready.unshift(LC) : this.ready.push(LC)
        }))
      }
      async fallBack(CC, DC, lC, oC) {
        var aC;
        let PC = null,
          AC = oC;
        try {
          PC = await this.files.shippedUrl(CC)
        } catch (KC) {
          AC = KC
        }
        this.pending.get(CC) === DC && (null !== PC && PC !== lC ? (null === (aC = this.onPackFileFailed) || void 0 === aC || aC.call(this, CC, oC), DC.ask || this.drawn.get(CC) !== PC ? (DC.url = PC, DC.inPlaceOf = lC, this.load(CC, DC, PC)) : this.pending.delete(CC)) : this.giveUp(CC, DC, lC, AC))
      }
      ringRefused(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, PC.n)(lC) ? this.fallBack(CC, DC, lC, oC): this.giveUp(CC, DC, lC, oC, aC)
      }
      giveUp(CC, DC, lC, aC) {
        let PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: CC,
          url: rC(lC),
          error: aC,
          startup: this.startupLeft.has(CC)
        }), DC.ask || !this.drawn.has(CC) ? (0, oC.ab)(aC) ? this.queueRecord(CC, DC, lC, bC, Promise.resolve((0, AC.h)(CC, (0, KC.l)(aC))), PC) : this.buildFile(CC, DC, lC, bC, PC) : this.pending.delete(CC)
      }
      async resendIfChanged(CC) {
        var DC;
        if (0 !== (CC & PC.h)) return;
        let lC;
        try {
          lC = await this.wanted(CC)
        } catch {
          return
        }(null !== (DC = lC.url) && void 0 !== DC ? DC : void 0) === this.drawn.get(CC) || this.pending.has(CC) || this.written.has(CC) || this.fetch(CC, this.rc(CC, !1), lC.url, lC.inPlaceOf)
      }
      drain(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === CC) return;
        let lC = 0,
          oC = 0;
        for (; oC < this.ready.length && lC < 262144;) {
          const KC = this.ready[oC];
          if (this.written.has(KC.file)) {
            oC++;
            continue
          }
          const bC = this.nextSeq;
          new DataView(KC.payload.buffer, KC.payload.byteOffset, KC.payload.byteLength).setUint32(AC.e, bC, !0);
          const hC = KC.attempt.eK && KC.glb.byteLength > 0 && this.drawn.get(KC.file) === KC.url;
          if (CC(LC, hC ? 1 : 0, KC.payload)) {
            if (this.nextSeq = bC >= vC - 1 ? 1 : bC + 1, this.ready.splice(oC, 1), lC += KC.payload.byteLength, this.pending.delete(KC.file), this.startupLeft.delete(KC.file), this.written.set(KC.file, {
                seq: bC,
                url: KC.url,
                empty: 0 === KC.glb.byteLength,
                attempt: KC.attempt
              }), KC.glb.byteLength > 0) try {
              var aC;
              null === (aC = this.onWritten) || void 0 === aC || aC.call(this, KC.file, KC.glb)
            } catch (PC) {
              console.warn("ModelFeed: reading the file's images failed", PC)
            }
          } else {
            if (null === DC || 0 === KC.glb.byteLength || DC(KC.payload.byteLength)) return;
            this.ready.splice(oC, 1);
            const CC = new cC(`${rC(KC.url)}'s record is ${KC.payload.byteLength-AC.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(KC.file, KC.attempt, KC.url, CC, !0)
          }
        }
      }
    }

    function QC(CC) {
      return new hC(`presentation refused ${rC(CC)}`)
    }

    function rC(CC) {
      return CC.startsWith("data:") ? `${CC.slice(0,Math.min(Math.max(CC.indexOf(","),5),64))},...` : CC
    }
  },
  38353: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      h: () => PC,
      k: () => bC,
      n: () => KC,
      r: () => vC,
      s: () => LC
    });
    var oC = lC(2571),
      aC = lC(4656);
    const PC = 2147483648,
      AC = 1073741824;

    function KC(CC) {
      return CC.startsWith("data:")
    }

    function LC(CC) {
      let {
        onTableFailed: DC,
        packUrl: lC
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const oC = vC();
      oC.catch((CC => {
        null === DC || void 0 === DC || DC(CC)
      }));
      const aC = async DC => (await oC).fileUrl((DC & ~PC) >>> 0, CC);
      return {
        startup: [],
        url: async CC => {
          if (lC && 0 === (CC & PC)) {
            const DC = await oC,
              aC = DC.filePackName(CC),
              PC = null === aC || "lifeform" === DC.fileSource(CC) ? null : lC(aC);
            if (null !== PC) return PC
          }
          return aC(CC)
        },
        shippedUrl: aC
      }
    }

    function vC() {
      return lC.e(51).then((() => lC(44257)))
    }
    async function bC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return CC.startsWith("data:") ? (0, aC.b)(CC.slice(CC.indexOf(",") + 1), DC) : (0, oC.R)(CC, {
        spare: DC
      })
    }
  },
  38355: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => LC,
      e: () => vC,
      g: () => QC,
      h: () => hC,
      l: () => cC,
      n: () => kC
    });
    const oC = 826427981,
      aC = 1,
      PC = 2,
      AC = 44,
      KC = 58,
      LC = 8,
      vC = 4;

    function bC(CC, DC, lC) {
      const aC = (new TextEncoder).encode(lC),
        PC = LC + 4 * (DC.length + 2),
        AC = new Uint8Array(PC + (aC.byteLength + 3 & -4)),
        KC = new DataView(AC.buffer);
      return KC.setUint32(0, CC, !0), KC.setUint32(LC, oC, !0), DC.forEach(((CC, DC) => {
        KC.setUint32(LC + 4 * (DC + 1), CC, !0)
      })), KC.setUint32(PC - 4, aC.byteLength, !0), AC.set(aC, PC), AC
    }

    function cC(CC, DC) {
      return bC(CC, [PC], DC)
    }

    function hC(CC, DC) {
      return bC(CC, [aC, KC], DC)
    }

    function kC(CC, DC) {
      return bC(CC, [aC, AC], DC)
    }

    function QC(CC) {
      const DC = LC;
      if (CC.byteLength < DC + 12) return !1;
      const lC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      return lC.getUint32(DC, !0) === oC && lC.getUint32(DC + 4, !0) === aC && lC.getUint32(DC + 8, !0) === AC
    }
  },
  38202: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => bC,
      k: () => AC,
      n: () => LC
    });
    var oC = lC(37988);
    class aC extends Error {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${CC}: the module trapped${lC?" in an earlier call":""}: ${String(DC)}`, {
          cause: DC
        }), this.site = CC, this.trap = DC, this.earlier = lC, this.name = "ModuleTrapError", DC instanceof Error && void 0 !== DC.stack && (this.stack = `${this.name}: ${this.message}\n${DC.stack}`)
      }
    }
    const PC = new WeakMap;

    function AC(CC) {
      return PC.has(CC)
    }

    function KC(CC, DC) {
      PC.has(CC) || PC.set(CC, DC)
    }

    function LC(CC, DC) {
      return !!(0, oC.j)(DC) && (KC(CC, DC), !0)
    }
    const vC = [
      ["error", CC => CC.error],
      ["unhandledrejection", CC => CC.reason]
    ];

    function bC(CC, DC, lC) {
      let AC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return PC.has(CC) ? Promise.reject(new aC(DC, PC.get(CC), !0)) : new Promise(((PC, LC) => {
        const bC = lC => {
            KC(CC, lC), kC(), LC(new aC(DC, lC))
          },
          cC = CC => {
            CC instanceof WebAssembly.RuntimeError ? bC(CC) : (kC(), LC(CC))
          },
          hC = vC.map((CC => {
            let [DC, lC] = CC;
            return [DC, CC => {
              const DC = lC(CC);
              (0, oC.j)(DC) && bC(DC)
            }]
          })),
          kC = () => {
            for (const [CC, DC] of hC) null === AC || void 0 === AC || AC.removeEventListener(CC, DC)
          };
        for (const [CC, DC] of hC) null === AC || void 0 === AC || AC.addEventListener(CC, DC);
        let QC;
        try {
          QC = lC()
        } catch (rC) {
          return void cC(rC)
        }
        QC.then((CC => {
          kC(), PC(CC)
        }), cC)
      }))
    }
  },
  38179: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => qC,
      f: () => MC,
      g: () => YC,
      h: () => GC,
      k: () => dC,
      o: () => eC,
      q: () => UC,
      t: () => JC,
      u: () => VC,
      x: () => oD,
      A: () => lD,
      E: () => fC,
      F: () => tC,
      H: () => WC,
      J: () => aD,
      L: () => mC,
      O: () => NC,
      Q: () => gC,
      S: () => HC,
      W: () => PD
    });
    var oC = lC(235),
      aC = lC(22),
      PC = lC(5118),
      AC = lC(152),
      KC = lC(361),
      LC = lC(46),
      vC = lC(346),
      bC = lC(38188),
      cC = lC(38207),
      hC = lC(38221),
      kC = lC(305),
      QC = lC(125);
    const rC = 1,
      yC = 2;

    function iC(CC) {
      return function(CC, DC, lC, oC) {
        if ("android" === DC && !lC) return "flush" === oC ? "webgl" === CC ? rC : void 0 : "pause_compiles" !== oC || "webgl" !== CC && "webgpu" !== CC ? void 0 : yC
      }(CC, (0, QC.pageOperatingSystem)(), (0, QC.isMobileApp)(), kC.e.android_held_frames_v1)
    }
    var XC = lC(38245);
    const RC = 1,
      EC = new Set(["intel_gen7_8", "intel_gen9"]);

    function xC(CC) {
      return function(CC, DC, lC, oC) {
        if ("capped" !== lC || "webgl" !== CC || "windows" !== DC) return;
        const aC = oC();
        return null !== aC && EC.has(aC) ? RC : void 0
      }(CC.backend, (0, QC.pageOperatingSystem)(), kC.e.khr_warm_links_v1, (() => (0, XC.b)(CC)))
    }
    var nC = lC(38254),
      wC = (lC(38291), lC(38373)),
      uC = lC(38275),
      jC = lC(38210);
    const SC = "wasmJoinBuild";
    let BC = null,
      sC = null,
      ZC = null;

    function UC(CC) {
      ZC = CC
    }
    let TC = !1;

    function dC() {
      TC = !0
    }

    function MC() {
      return TC
    }
    let IC = !1;

    function eC() {
      IC = !0
    }

    function qC() {
      return IC
    }

    function tC() {
      return ZC
    }
    let FC = null;

    function JC(CC) {
      FC = CC, (0, KC.e)(CC)
    }
    const OC = "wasmClientRenderLost";

    function VC() {
      LC.m.setItem(OC, !0)
    }

    function HC() {
      return !0 === LC.m.getItem(OC)
    }

    function WC() {
      return FC
    }

    function mC() {
      if (null === BC) {
        LC.i.removeItem("wasmLastPick"), LC.i.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, KC.j)(), BC = (0, vC.o)().then((() => (0, bC.E)(nC.c))).then((CC => (null === CC || (0, bC.u)(CC) || (sC = wC.d[CC.backend], aC.e.followGameGpu("webgpu" === CC.backend ? CC.adapter : null), "webgpu" === CC.backend && (0, uC.i)()), CC)))
      }
      return BC
    }

    function fC() {
      return sC
    }

    function GC(CC) {
      return CC ? CC.load() : Promise.resolve().then((function() {
        var CC = new Error("Cannot find module '@bloxd/wasm/client'");
        throw CC.code = "MODULE_NOT_FOUND", CC
      })).then((CC => CC.bloxdWasmClient))
    }

    function gC(CC) {
      LC.i.setItem(SC, CC)
    }

    function zC(CC, DC) {
      const lC = LC.i.getItem(SC);
      return null === lC ? function(CC) {
        if (void 0 !== (0, oC.d)(CC, "webgpu") && (0, bC.D)()) return "webgpu";
        return !1 === (0, AC.s)() ? "webgl1" : "webgl"
      }(CC) : "none" === lC ? null : "string" === typeof lC && void 0 !== (0, oC.d)(CC, lC) ? lC : (DC && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(lC)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function YC() {
      if (null === nC.c) return GC(null);
      const CC = zC(nC.c, !0);
      return null === CC ? null : nC.c[CC]()
    }

    function NC() {
      null === BC && null !== nC.c && "webgl" === zC(nC.c, !1) && (0, jC.d)()
    }
    let pC = null,
      CD = null,
      DD = null;

    function lD() {
      return pC ??= mC().then((async CC => {
        const DC = null !== CC && !(0, bC.u)(CC),
          lC = {
            indirectHangs: DC && await (0, bC.L)(CC, window.location.search),
            storagePullBreaks: DC && (0, bC.T)(CC, window.location.search),
            splitPassBreaks: DC && (0, bC.S)(CC, window.location.search),
            earlySky: DC && (0, bC.J)(CC, window.location.search),
            instancedTerrain: DC ? (0, bC.O)(CC, window.location.search) : null,
            cellLight: DC && await (0, PC.h)("cellLight"),
            framesAhead: (0, bC.m)(window.location.search, DC ? CC : null),
            webGpuRestores: !DC || (0, bC.V)(CC, (0, hC.b)()),
            bufferCopiesCrash: DC && (0, bC.I)(CC, window.location.search),
            firstVertex: DC ? (0, cC.e)(CC.backend, window.location.search) : void 0,
            khrWarmLinks: DC ? xC(CC) : void 0,
            heldFrames: DC ? iC(CC.backend) : void 0
          };
        return CD = lC.indirectHangs, DD = !lC.webGpuRestores, lC
      })), pC
    }

    function oD() {
      return CD
    }

    function aD() {
      return DD
    }
    async function PD() {
      const CC = null === BC ? null : await BC;
      return null !== CC && (0, bC.u)(CC) && (BC = null, pC = null, CD = null, DD = null), mC()
    }
  },
  38207: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      e: () => PC
    });
    var oC = lC(299);
    const aC = "provokingVertex";

    function PC(CC, DC) {
      if ("webgl" !== CC) return;
      const lC = new URLSearchParams(DC).get(aC);
      return "first" === lC || "last" !== lC && null
    }
    const AC = new WeakSet;

    function KC(CC, DC) {
      var lC, aC;
      let PC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (lC = null === (aC = globalThis.navigator) || void 0 === aC ? void 0 : aC.userAgent) && void 0 !== lC ? lC : "";
      try {
        !1 === DC || AC.has(CC) || (AC.add(CC), CC.addEventListener("webglcontextrestored", (() => {
          KC(CC, DC, PC)
        })));
        const lC = CC.getContext("webgl2");
        if (null === lC || lC.isContextLost()) return !1;
        if (!(null !== DC && void 0 !== DC ? DC : function(CC, DC) {
            var lC, aC;
            const PC = CC.getExtension("WEBGL_debug_renderer_info");
            if (null === PC) return !1;
            return function(CC, DC, lC) {
              return lC.includes("Windows") && "adreno_6" === (0, oC.j)(CC, DC)
            }(String(null !== (lC = CC.getParameter(PC.UNMASKED_VENDOR_WEBGL)) && void 0 !== lC ? lC : ""), String(null !== (aC = CC.getParameter(PC.UNMASKED_RENDERER_WEBGL)) && void 0 !== aC ? aC : ""), DC)
          }(lC, PC))) return !1;
        const aC = lC.getExtension("WEBGL_provoking_vertex");
        return null !== aC && (aC.provokingVertexWEBGL(aC.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (LC) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", LC), !1
      }
    }
  },
  38213: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC,
      d: () => KC,
      h: () => bC,
      j: () => AC
    });
    var oC = lC(378),
      aC = lC(718);
    let PC;

    function AC(CC) {
      var DC;
      const lC = PC;
      return PC = void 0, null !== (DC = LC(CC)) && void 0 !== DC ? DC : lC
    }

    function KC(CC) {
      try {
        const DC = LC(CC);
        void 0 !== DC && (PC = DC, (0, aC.e)((0, oC.p)(DC.reason, DC.message)))
      } catch (DC) {
        console.warn("Couldn't keep the WebGPU loss's cause", DC)
      }
    }

    function LC(CC) {
      var DC;
      const lC = null === CC || void 0 === CC || null === (DC = CC.CPC) || void 0 === DC ? void 0 : DC.call(CC),
        oC = null === CC || void 0 === CC ? void 0 : CC.paC();
      if (void 0 === oC) return;
      const aC = new Error(oC);
      return void 0 !== lC && (aC.reason = lC), aC
    }

    function vC(CC) {
      return CC instanceof Error ? CC : void 0
    }

    function bC(CC, DC) {
      return "lost" !== CC && "frames_refused" !== CC ? {} : (0, oC.p)("frames_refused" === CC ? CC : null === DC || void 0 === DC ? void 0 : DC.reason, null === DC || void 0 === DC ? void 0 : DC.message)
    }
  },
  38271: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => BC,
      f: () => wC,
      g: () => nC,
      i: () => xC,
      l: () => SC,
      n: () => TC,
      p: () => UC,
      r: () => dC
    });
    var oC = lC(5932),
      aC = lC(38275),
      PC = lC(35654);
    const AC = 1,
      KC = 18,
      LC = 19,
      vC = 20,
      bC = 21,
      cC = 22,
      hC = 23,
      kC = {
        [AC]: "link",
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
        [KC]: "retry linked",
        [LC]: "fallback linked",
        [vC]: "fallback failed",
        [bC]: "link stalled",
        [cC]: "link left pending",
        [hC]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function QC(CC, DC, lC) {
      return CC === KC ? "program retry" : CC === AC ? "program link" : CC === bC ? "program link stall" : CC === cC ? "program link pending" : CC === LC || CC === vC || CC === hC ? `program ${DC} ${lC}` : "program"
    }
    const rC = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      yC = {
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
      iC = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      XC = {
        11: "none read after view",
        12: "some read after view"
      },
      RC = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...XC
      },
      EC = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function xC(CC, DC) {
      return CC === oC.l.RenderSerialLinks && void 0 !== XC[DC]
    }

    function nC(CC, DC) {
      return CC === oC.l.RenderInternal && (DC >>> 8 & 255) === cC
    }

    function wC(CC, DC) {
      return CC === oC.l.RenderSerialLinks && void 0 !== EC[15 & DC]
    }
    const uC = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function jC(CC, DC) {
      var lC;
      return null !== (lC = CC[DC]) && void 0 !== lC ? lC : (0, PC.d)(DC)
    }

    function SC() {
      return (0, PC.d)((0, aC.e)())
    }

    function BC(CC, DC) {
      switch (CC) {
        case oC.l.RenderSceneRowNotDrawn:
          return {
            words: ` ${jC(yC,DC)}`, instance: String(DC), group: String(CC)
          };
        case oC.l.RenderChunkMeshNotDrawn: {
          const lC = 0 === (128 & DC) ? "" : " shortage",
            oC = DC >>> 8;
          return {
            words: ` ${jC(iC,127&DC)}${lC}${0===oC?"":` kind ${(0,PC.d)(oC)}`}`,
            instance: String(DC),
            group: String(CC)
          }
        }
        case oC.l.RenderInternal: {
          const lC = jC(rC, 255 & DC),
            oC = DC >>> 8 & 255;
          if (0 === oC) return {
            words: ` ${lC}`,
            instance: String(DC),
            group: String(CC)
          };
          const aC = jC(kC, oC),
            AC = DC >>> 16;
          return {
            words: ` ${lC} ${aC} program ${(0,PC.d)(AC)}`,
            instance: `${lC} ${aC} ${AC}`,
            group: QC(oC, aC, lC),
            gpuDetails: {
              programFailure: aC,
              program: String(AC)
            }
          }
        }
        case oC.l.RenderSerialLinks: {
          if (wC(CC, DC)) {
            const CC = function(CC) {
              const DC = (DC, lC) => (0, PC.d)(CC >>> DC & (1 << lC) - 1),
                lC = CC >>> 30 & 1 ? " restored" : "";
              return `link census ${EC[15&CC]} linked ${DC(22,8)} failed ${DC(4,6)} retried ${DC(10,6)} fallback ${DC(16,6)}${lC}`
            }(DC);
            return {
              words: ` ${CC}`,
              instance: String(15 & DC),
              group: "link census",
              gpuDetails: {
                linkCensus: CC
              }
            }
          }
          const lC = jC(RC, DC);
          return {
            words: ` ${lC}`,
            instance: String(DC),
            group: String(CC),
            gpuDetails: {
              serialLinks: lC
            }
          }
        }
        case oC.l.RenderGlErrorAfterRestore: {
          const lC = jC(uC, 65535 & DC),
            oC = DC >>> 16,
            aC = 65535 !== oC;
          return {
            words: ` ${lC}${aC?` program ${(0,PC.d)(oC)}`:""}`,
            instance: String(DC),
            group: String(CC),
            gpuDetails: aC ? {
              glError: lC,
              program: String(oC)
            } : {
              glError: lC
            }
          }
        }
        default:
          return null
      }
    }
    const sC = 2,
      ZC = new Map;

    function UC(CC) {
      let {
        group: DC,
        instance: lC
      } = CC, oC = ZC.get(DC);
      return void 0 === oC && (oC = [], ZC.set(DC, oC)), !oC.includes(lC) && (oC.length >= sC || (oC.push(lC), !1))
    }

    function TC() {
      return ZC.size > 0
    }

    function dC() {
      ZC.clear()
    }
  },
  38254: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC,
      c: () => PC
    });
    var oC = lC(38257);
    const aC = new WeakSet;
    const PC = {
        webgpu: async () => (function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === CC || aC.has(CC.prototype)) return;
          aC.add(CC.prototype);
          const DC = CC.prototype.requestDevice;
          CC.prototype.requestDevice = function(CC) {
            var lC;
            const aC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.requiredLimits) && void 0 !== lC ? lC : {},
              PC = Object.keys(aC).filter((CC => !(CC in this.limits)));
            if (0 === PC.length) return DC.call(this, CC);
            const AC = Object.fromEntries(Object.entries(aC).filter((CC => {
              let [DC] = CC;
              return DC in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${PC.join(", ")}`), (0, oC.reportDroppedRequiredLimits)(PC), DC.call(this, {
              ...CC,
              requiredLimits: AC
            })
          }
        }(), (await lC.e(8).then((() => lC(44213)))).bloxdWasmWebgpu),
        webgl: async () => (await lC.e(6).then((() => lC(44224)))).bloxdWasmWebgl,
        webgl1: async () => (await lC.e(7).then((() => lC(44237)))).bloxdWasmWebgl1
      },
      AC = async () => (await lC.e(5).then((() => lC(44247)))).compileAnimationPackInWasm
  },
  38245: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC
    });
    var oC = lC(299),
      aC = lC(125),
      PC = lC(152);
    const AC = new Set(["android", "ios"]);
    let KC = null;

    function LC() {
      return KC ??= function() {
        let CC = null;
        try {
          var DC, lC, aC;
          const AC = document.createElement("canvas"),
            KC = {
              powerPreference: PC.e
            };
          if (CC = null !== (DC = AC.getContext("webgl2", KC)) && void 0 !== DC ? DC : AC.getContext("webgl", KC), !CC) return null;
          const LC = CC.getExtension("WEBGL_debug_renderer_info");
          if (!LC) return "unknown";
          const vC = String(null !== (lC = CC.getParameter(LC.UNMASKED_RENDERER_WEBGL)) && void 0 !== lC ? lC : "");
          return "" === vC ? "unknown" : (0, oC.j)(String(null !== (aC = CC.getParameter(LC.UNMASKED_VENDOR_WEBGL)) && void 0 !== aC ? aC : ""), vC)
        } catch {
          return null
        } finally {
          try {
            var AC, KC;
            null === (AC = CC) || void 0 === AC || null === (KC = AC.getExtension("WEBGL_lose_context")) || void 0 === KC || KC.loseContext()
          } catch {}
        }
      }(), KC
    }

    function vC(CC) {
      const DC = (0, aC.pageOperatingSystem)();
      return null === DC ? null : function(CC, DC, lC) {
        const aC = "software_adapter" === CC.reason ? null : CC.adapter,
          PC = null === aC || "" === aC.vendor ? null : (0, oC.f)(aC.vendor, aC.architecture);
        return null !== PC && "other_intel" !== PC ? PC : AC.has(DC) ? null : lC()
      }(CC, DC, LC)
    }
  },
  38337: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => iC,
      g: () => yC,
      h: () => xC
    });
    var oC = lC(7874),
      aC = lC(29),
      PC = lC(5282),
      AC = lC(5932),
      KC = lC(7872),
      LC = lC(38342);

    function vC(CC, DC) {
      const lC = (0, KC.b)(DC.variants);
      return CC.setShaderPack(lC.variantFlags, lC.hooks, lC.moduleCodes, (0, LC.t)(DC.layers), LC.h[DC.policy], DC.keepCircleShadows)
    }
    const bC = 0,
      cC = 1,
      hC = 2,
      kC = "shaderPack:failedToCompile",
      QC = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      rC = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function yC(CC, DC, lC) {
      var oC;
      const aC = null !== (oC = null === CC || void 0 === CC ? void 0 : CC.reason) && void 0 !== oC ? oC : "none";
      return QC.has(aC) ? {
        messageKey: DC ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === aC && "override" === (null === CC || void 0 === CC ? void 0 : CC.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: rC.has(aC) && !lC ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class iC extends Error {
      constructor(CC) {
        super(`the shader pack can't run in this game: ${CC}`), this.messageKey = CC, this.name = "ShaderPackJoinError"
      }
    }
    const XC = "strict";
    class RC {
      constructor(CC) {
        this.deps = CC, this.pagePack = void 0, this.loaded = null, this.policy = XC, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1, this.pagePack = CC.load().catch((DC => (CC.warn("the shader pack could not load: the game draws without it", DC), {
          status: "none"
        }))).then((CC => (this.loaded = CC, "active" === CC.status && (this.handOverToPreviews(CC), null !== CC.harnessPolicy && (this.policy = CC.harnessPolicy, this.handOver())), CC)))
      }
      async join(CC) {
        this.leave();
        const DC = this.game,
          [lC, aC] = await Promise.all([this.pagePack, this.policyOf(CC)]);
        if (DC !== this.game || "none" === lC.status) return null;
        const PC = "active" === lC.status ? lC.pack.variants : lC.variants,
          AC = (0, oC.j)(PC, aC);
        if (AC && "active" === lC.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (AC) {
          const CC = this.cantRun(lC, aC);
          if (null !== CC) return CC
        } else if ("blocked" === lC.status || null === this.deps.core) return null;
        return this.policy = aC, this.handOver(), AC && this.refused ? kC : (this.joined = !0, this.offInThisGame = !AC, null)
      }
      async replay(CC) {
        const DC = await this.join(CC);
        null === DC ? this.playable() : this.deps.failInGame(DC)
      }
      cantRun(CC, DC) {
        const {
          core: lC,
          noWebGpu: oC
        } = this.deps;
        if ("blocked" === CC.status) {
          return "shaderPack:failedUnchecked" === CC.messageKey && null === lC && oC.noAdapter ? oC.messageKey : CC.messageKey
        }
        return this.refused || this.failedPolicies.has(DC) ? kC : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var CC;
        return this.runsInJoinedGame() && "active" === (null === (CC = this.loaded) || void 0 === CC ? void 0 : CC.status) ? function(CC, DC) {
          const lC = CC.filter((CC => (0, oC.j)([CC], DC))),
            aC = CC => lC.some((DC => DC[CC]));
          return {
            sceneDepth: aC("sceneDepth"),
            sunShadow: aC("sunShadow"),
            airShadow: aC("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(kC) : (null !== this.couldntRun ? this.notify(PC.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this.notifyModelFallback()))
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1
      }
      coreErrors(CC) {
        for (const {
            code: DC,
            detail: lC
          }
          of CC)
          if (DC === AC.l.RenderShaderPackNotRun) switch (255 & lC) {
            case bC:
              this.refused = !0, this.failed();
              break;
            case cC:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case hC:
              this.failedModelPolicies.add(this.policy), this.playing && this.notifyModelFallback()
          }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(kC) : this.failedWhileJoining = !0)
      }
      fail(CC) {
        this.leave(), this.deps.failInGame(CC)
      }
      notifyModelFallback() {
        this.modelsNotified || (this.modelsNotified = !0, this.notify("shaderPack:modelsWithoutPack"))
      }
      notify(CC, DC) {
        const lC = this.game;
        this.deps.notify(CC, (() => lC === this.game && this.joined), DC)
      }
      handOver() {
        var CC;
        const {
          core: DC
        } = this.deps;
        null !== DC && "active" === (null === (CC = this.loaded) || void 0 === CC ? void 0 : CC.status) && (vC(DC, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(CC) {
        let {
          pack: DC,
          harnessPolicy: lC
        } = CC;
        const {
          previews: oC
        } = this.deps;
        null !== oC && vC(oC, {
          ...DC,
          policy: null !== lC && void 0 !== lC ? lC : XC
        })
      }
      policyOf(CC) {
        return this.deps.policyOf(CC).catch((CC => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", CC), XC)))
      }
    }
    const EC = "wasmShaderPackNotice";

    function xC(CC, DC, lC, oC) {
      return aC.h.subscribe(EC, (CC => {
        let {
          translationKey: DC,
          stillCurrent: lC,
          reasonKey: oC
        } = CC;
        lC() && aC.h.zb("chat", (0, PC.j)(DC, oC))
      })), new RC({
        load: nC,
        policyOf: wC,
        core: CC,
        previews: DC,
        noWebGpu: lC,
        notify: (CC, DC, lC) => {
          const oC = {
            translationKey: CC,
            stillCurrent: DC,
            reasonKey: lC
          };
          aC.h.zb(EC, oC, !0)
        },
        failInGame: CC => {
          aC.h.zb(PC.f, CC)
        },
        warn: oC
      })
    }
    async function nC() {
      const [{
        shaderPackPage: CC,
        harnessShaderPackMode: DC
      }, {
        shaderPackTextures: oC
      }] = await Promise.all([lC.e(133).then((() => lC(41335))), lC.e(134).then((() => lC(7869)))]), aC = await CC.load();
      return "active" !== aC.status ? aC : {
        status: "active",
        pack: {
          variants: aC.pack.variants,
          layers: oC().layers,
          keepCircleShadows: aC.pack.keepCircleShadows
        },
        harnessPolicy: DC()
      }
    }
    async function wC(CC) {
      var DC;
      const [{
        shaderPackPage: oC,
        harnessShaderPackMode: aC
      }, {
        getShaderPackPolicy: PC
      }] = await Promise.all([lC.e(133).then((() => lC(41335))), lC.e(109).then((() => lC(52461)))]);
      return await oC.load(), null !== (DC = aC()) && void 0 !== DC ? DC : PC(CC)
    }
  },
  38360: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      e: () => yC,
      h: () => LC,
      i: () => vC,
      l: () => bC,
      p: () => hC
    });
    var oC = lC(38051),
      aC = lC(38363);
    const PC = "atlas:",
      AC = 3e4;
    class KC extends Error {
      constructor(CC, DC) {
        super(`fetching ${CC} answered HTTP ${DC}`), this.url = CC, this.status = DC, this.name = "TerrainTextureFetchError"
      }
    }

    function LC(CC) {
      if (!CC.startsWith(PC)) return null;
      const DC = Number(CC.slice(PC.length));
      return Number.isInteger(DC) && DC >= 0 ? DC : null
    }
    async function vC() {
      const CC = await lC.e(239).then((() => lC(36008)));
      return {
        atlasSheets: CC.blockAtlasUrls,
        texture: DC => {
          var lC, oC, PC;
          return null !== (lC = null !== (oC = null !== (PC = CC.animatedBlockTextures[DC]) && void 0 !== PC ? PC : CC.rotatedBlockTextures[DC]) && void 0 !== oC ? oC : aC.d[DC]) && void 0 !== lC ? lC : null
        }
      }
    }
    async function bC(CC) {
      const DC = new AbortController,
        lC = setTimeout((() => {
          DC.abort(new DOMException(`${CC} took over ${AC} ms`, "TimeoutError"))
        }), AC);
      let oC;
      try {
        const lC = await fetch(CC, {
          signal: DC.signal
        });
        if (!lC.ok) throw new KC(CC, lC.status);
        oC = await lC.blob()
      } finally {
        clearTimeout(lC)
      }
      const aC = await createImageBitmap(oC, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return hC(aC)
      } finally {
        aC.close()
      }
    }
    const cC = 8192;

    function hC(CC) {
      const {
        width: DC,
        height: lC
      } = CC, aC = Math.max(1, Math.min(lC, cC)), PC = (0, oC.g)(DC, aC, {
        willReadFrequently: !0
      });
      if (!PC) throw new Error("no 2D context to read the texture back");
      PC.globalCompositeOperation = "copy";
      const AC = new Uint8Array(DC * lC * 4);
      for (let oC = 0; oC < lC; oC += aC) {
        const KC = Math.min(aC, lC - oC);
        PC.drawImage(CC, 0, oC, DC, KC, 0, 0, DC, KC), AC.set(PC.getImageData(0, 0, DC, KC).data, oC * DC * 4)
      }
      return {
        width: DC,
        height: lC,
        pixels: AC
      }
    }
    async function kC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bC;
      const oC = [],
        aC = await Promise.all(CC.map((async CC => {
          var aC, AC;
          const KC = null !== (aC = null === (AC = DC.decoded) || void 0 === AC ? void 0 : AC.call(DC, CC)) && void 0 !== aC ? aC : null,
            vC = null === KC ? function(CC, DC) {
              if (CC.startsWith(PC)) {
                var lC;
                const oC = LC(CC);
                return null === oC ? null : null !== (lC = DC.atlasSheets[oC]) && void 0 !== lC ? lC : null
              }
              return DC.texture(CC)
            }(CC, DC) : null,
            bC = null !== KC && void 0 !== KC ? KC : null === vC ? null : lC(vC);
          if (null === bC) return oC.push({
            name: CC,
            url: vC,
            error: new Error(`no URL for terrain texture ${CC}`)
          }), null;
          try {
            const DC = await bC;
            if (DC.pixels.byteLength !== DC.width * DC.height * 4) throw new Error(`decoded ${DC.pixels.byteLength} bytes for ${DC.width}x${DC.height} texels`);
            return {
              name: CC,
              texture: DC
            }
          } catch (cC) {
            return oC.push({
              name: CC,
              url: vC,
              error: cC
            }), null
          }
        }))),
        AC = aC.filter((CC => null !== CC)),
        KC = new Uint32Array(2 * AC.length);
      AC.forEach(((CC, DC) => {
        let {
          texture: lC
        } = CC;
        KC[2 * DC] = lC.width, KC[2 * DC + 1] = lC.height
      }));
      return {
        handOver: {
          names: AC.map((CC => {
            let {
              name: DC
            } = CC;
            return DC
          })),
          textures: AC.map((CC => {
            let {
              texture: DC
            } = CC;
            return DC.pixels
          })),
          sizes: KC
        },
        failures: oC
      }
    }
    const QC = [2e3, 1e4, 3e4, 6e4, 12e4];

    function rC() {}
    class yC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QC,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = CC, this.retryMs = DC, this.keepBelow = lC, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vC,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const oC = ++this.started,
          aC = {
            decode: lC.decode,
            wholeAtlas: lC.wholeAtlas
          };
        return this.loadAndHandOver(DC, aC, CC, (() => {
          var CC;
          return oC < this.landed || !1 === (null === (CC = lC.wanted) || void 0 === CC ? void 0 : CC.call(lC))
        }), {
          onTaken: (CC, lC) => {
            this.landed = oC, this.current = {
              mine: oC,
              sources: DC,
              load: aC,
              pb: CC,
              failed: lC
            }
          }
        })
      }
      restore(CC) {
        var DC;
        const lC = this.current;
        if (null === lC) return Promise.resolve(null);
        if ((null === (DC = this.restoring) || void 0 === DC ? void 0 : DC.mine) === lC.mine) return this.restoring.done;
        const oC = {
          mine: lC.mine,
          done: this.restoreLanded(lC, CC).finally((() => {
            this.restoring === oC && (this.restoring = null)
          }))
        };
        return this.restoring = oC, oC.done
      }
      async restoreLanded(CC, DC) {
        const lC = () => this.landed !== CC.mine,
          {
            pb: oC
          } = CC;
        if (null !== oC) return this.stopped() ? null : this.core.setTerrainTextures(oC.names, oC.textures, oC.sizes);
        let aC = DC;
        for (let PC = 0;; PC++) {
          const DC = this.retryMs.at(PC),
            oC = {
              allOrNothingExcept: void 0 === DC ? void 0 : CC.failed
            },
            AC = await this.loadAndHandOver(CC.sources, CC.load, aC, lC, oC);
          if (!1 !== AC || void 0 === DC || this.stopped()) return AC;
          if (aC = rC, await new Promise((CC => {
              setTimeout(CC, DC)
            })), lC()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const PC = this.core.terrainTextureNames();
        var AC;
        if (0 === PC.length) return null === (AC = aC.onTaken) || void 0 === AC || AC.call(aC, null, new Set), !0;
        let KC, vC;
        try {
          KC = await CC(), vC = await kC(PC, KC, DC.decode)
        } catch (yC) {
          return oC() ? null : (lC({
            name: null,
            url: null,
            error: yC
          }), !1)
        }
        if (oC() || this.stopped()) return null;
        for (const LC of vC.failures) lC(LC);
        const bC = aC.allOrNothingExcept;
        if (void 0 !== bC && vC.failures.some((CC => {
            let {
              name: DC
            } = CC;
            return null === DC || !bC.has(DC)
          })) || !0 === DC.wholeAtlas && vC.failures.some((CC => {
            let {
              name: DC
            } = CC;
            return null === DC || null !== LC(DC)
          }))) return !1;
        const {
          handOver: cC
        } = vC, hC = function(CC) {
          return CC.textures.reduce(((CC, DC) => CC + DC.byteLength), 0)
        }(cC) < this.keepBelow, QC = this.core.setTerrainTextures(cC.names, cC.textures, cC.sizes, hC ? void 0 : () => {
          !async function(CC, DC) {
            await DC;
            for (const {
                buffer: oC
              }
              of CC) {
              const CC = oC;
              var lC;
              if (!CC.detached) null === (lC = CC.transfer) || void 0 === lC || lC.call(CC, 0)
            }
          }(cC.textures, KC.heldUntil)
        });
        if (QC) {
          var rC;
          const CC = new Set(vC.failures.flatMap((CC => {
            let {
              name: DC
            } = CC;
            return null === DC ? [] : [DC]
          })));
          null === (rC = aC.onTaken) || void 0 === rC || rC.call(aC, hC ? cC : null, CC)
        }
        return QC
      }
    }
  },
  35763: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      d: () => cC,
      e: () => bC
    });
    var oC = lC(299),
      aC = lC(125),
      PC = lC(152),
      AC = lC(146),
      KC = lC(723);
    const LC = new Set(["mali_bifrost"]);

    function vC() {
      if (KC.e) return;
      const CC = (0, aC.pageOperatingSystem)();
      if ("android" !== CC && "windows" !== CC || (0, KC.c)("webgl_default")) return;
      if ("windows" === CC) return CC => "qualcomm" === (0, aC.normaliseGpuVendor)((0, AC.c)(CC).vendor);
      const DC = (0, PC.p)(),
        lC = null === DC ? (0, oC.p)() : (0, oC.j)(DC.vendor, DC.renderer);
      return null !== lC && LC.has(lC) ? CC => (0, oC.m)((0, AC.c)(CC).vendor, lC) : void 0
    }

    function bC(CC, DC) {
      return CC ? () => !0 : DC()
    }
    async function cC(CC) {
      try {
        const DC = bC(CC, vC),
          lC = navigator.gpu;
        if (void 0 === DC || void 0 === lC) return !1;
        const oC = await (0, AC.m)(lC, {
          seed: !1,
          compatibility: DC
        });
        return "string" !== typeof oC && oC.compatibility && !(0, AC.h)(oC.adapter)
      } catch (DC) {
        return console.error("WebGPU compatibility-mode adapter request failed.", DC), !1
      }
    }
  },
  38275: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      i: () => vC
    });
    var oC = lC(125),
      aC = lC(5434);
    const PC = "webgpuPipeline";

    function AC(CC) {
      return CC.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let KC = null;

    function LC() {
      if (null === KC) try {
        CC = (0, oC.getBrowserName)(), DC = (0, oC.getBrowserVersion)(), lC = (0, oC.getOperatingSystem)(), aC = (0, oC.getOperatingSystemVersion)(), KC = `${CC.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===DC?"unknown":AC(DC)}-${lC}${void 0===aC?"":`_${AC(aC)}`}`
      } catch (PC) {
        console.warn("The user agent couldn't be read for its browser code", PC), KC = "unknown"
      }
      var CC, DC, lC, aC;
      return KC
    }

    function vC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const DC = `WGPU-${LC()}`,
        oC = (CC, oC) => {
          const {
            reason: AC,
            message: KC
          } = oC, LC = String(KC);
          if ((0, aC.A)(AC, LC)) return;
          const vC = {
            pipeline: null !== CC && void 0 !== CC ? CC : "",
            reason: String(AC),
            browserMessage: LC
          };
          Promise.resolve().then((() => lC(38257))).then((CC => {
            let {
              reportCrash: lC
            } = CC;
            lC({
              kind: "coreError",
              code: DC,
              site: PC,
              fatal: !1,
              message: `${vC.pipeline} ${vC.reason}: ${vC.browserMessage}`,
              details: vC,
              error: oC
            })
          })).catch((CC => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", CC)
          }))
        },
        AC = CC.createRenderPipelineAsync;
      CC.createRenderPipelineAsync = function(CC) {
        return AC.call(this, CC).catch((DC => {
          throw oC(CC.label, DC), DC
        }))
      };
      const KC = CC.createComputePipelineAsync;
      CC.createComputePipelineAsync = function(CC) {
        return KC.call(this, CC).catch((DC => {
          throw oC(CC.label, DC), DC
        }))
      }
    }
  },
  38210: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      f: () => LC
    });
    var oC = lC(152);
    let aC = !1;

    function PC() {
      let CC = null;
      try {
        return CC = document.createElement("canvas").getContext("webgl2"), null !== CC
      } catch {
        return !1
      } finally {
        try {
          var DC, lC;
          null === (DC = CC) || void 0 === DC || null === (lC = DC.getExtension("WEBGL_lose_context")) || void 0 === lC || lC.loseContext()
        } catch {}
      }
    }

    function AC() {
      "hidden" === document.visibilityState && (aC = !1, document.removeEventListener("visibilitychange", AC))
    }

    function KC() {
      aC || "visible" !== document.visibilityState || !(0, oC.r)() && !PC() || (aC = !0, document.addEventListener("visibilitychange", AC))
    }

    function LC() {
      return aC || PC()
    }
  },
  7872: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => EC,
      c: () => xC,
      d: () => XC,
      f: () => iC
    });
    var oC = lC(7874);
    const aC = 6,
      PC = 3,
      AC = 1,
      KC = 2,
      LC = 4,
      vC = 8,
      bC = 16,
      cC = 32,
      hC = 64,
      kC = 128,
      QC = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function rC(CC) {
      if (!CC) return 0;
      const DC = QC.indexOf(CC);
      if (DC <= 0) throw new Error(`"${CC}" is not a shader pack hook function`);
      return DC
    }

    function yC(CC) {
      if (0 === CC) return null;
      const DC = QC[CC];
      if (void 0 === DC) throw new Error(`${CC} is not a shader pack hook function id`);
      return DC
    }

    function iC(CC) {
      const DC = oC.d.length;
      return {
        strict: CC >= DC,
        program: oC.d[CC % DC]
      }
    }

    function XC(CC) {
      return Number(CC.strict) * oC.d.length + oC.d.indexOf(CC.program)
    }

    function RC(CC) {
      return "" === CC ? [] : CC.split(" ")
    }

    function EC(CC) {
      const DC = {
        variantFlags: new Uint8Array(aC),
        hooks: new Uint8Array(aC * PC),
        moduleCodes: Array(aC).fill(""),
        reads: Array(2 * aC).fill("")
      };
      for (const lC of CC) {
        const CC = XC(lC.key),
          oC = (CC, DC) => null === lC.hooks.surface || lC.reads.fragment.includes(CC) ? 0 : DC;
        DC.variantFlags[CC] = (lC.sceneDepth ? AC : 0) | (lC.movesVertices ? KC : 0) | (lC.sunShadow ? LC : 0) | (lC.airShadow ? vC : 0) | (lC.discards ? bC : 0) | oC("localPosition", cC) | oC("enchantSpeed", hC) | oC("enchantTier", kC), DC.hooks[CC * PC] = rC(lC.hooks.vertex), DC.hooks[CC * PC + 1] = rC(lC.hooks.surface), DC.hooks[CC * PC + 2] = rC(lC.hooks.light), DC.moduleCodes[CC] = lC.moduleCode, DC.reads[2 * CC] = lC.reads.vertex.join(" "), DC.reads[2 * CC + 1] = lC.reads.fragment.join(" ")
      }
      return DC
    }

    function xC(CC) {
      const {
        hooks: DC,
        moduleCodes: lC,
        reads: oC
      } = CC;
      return Array.from(CC.variantFlags, ((CC, aC) => {
        const cC = aC * PC;
        return {
          key: iC(aC),
          hooks: {
            vertex: yC(DC[cC]),
            surface: yC(DC[cC + 1]),
            light: yC(DC[cC + 2])
          },
          moduleCode: lC[aC],
          sceneDepth: 0 !== (CC & AC),
          sunShadow: 0 !== (CC & LC),
          airShadow: 0 !== (CC & vC),
          movesVertices: 0 !== (CC & KC),
          discards: 0 !== (CC & bC),
          reads: {
            vertex: RC(oC[2 * aC]),
            fragment: RC(oC[2 * aC + 1])
          }
        }
      }))
    }
  },
  38342: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      d: () => oC,
      e: () => hC,
      g: () => bC,
      h: () => yC,
      j: () => PC,
      l: () => KC,
      p: () => LC,
      r: () => AC,
      t: () => rC,
      v: () => kC,
      x: () => QC
    });
    const oC = 3,
      aC = 0,
      PC = 1,
      AC = 2,
      KC = {
        uniform: 3,
        Yh: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      LC = 10,
      vC = "BloxdPackInputs",
      bC = "bloxdPackInputs",
      cC = [{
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
      hC = 80;

    function kC() {
      const CC = cC.map((CC => {
        let {
          name: DC,
          type: lC
        } = CC;
        return `    ${DC}: ${lC},\n`
      })).join("");
      return `struct ${vC} {\n${CC}}\n@group(${oC}) @binding(${aC}) var<uniform> ${bC}: ${vC};\n`
    }

    function QC(CC, DC) {
      const lC = new DataView(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, hC),
        [oC, aC, PC, AC, KC, LC] = cC;
      lC.setFloat32(oC.offset, DC.seconds, !0), lC.setUint32(aC.offset, DC.lit ? 1 : 0, !0);
      for (let vC = 0; vC < 3; vC++) lC.setInt32(PC.offset + 4 * vC, DC.renderOffset[vC], !0), lC.setFloat32(AC.offset + 4 * vC, DC.ODC[vC], !0), lC.setFloat32(KC.offset + 4 * vC, DC.eyePosition[vC], !0), lC.setFloat32(LC.offset + 4 * vC, DC.shadowDirection[vC], !0)
    }

    function rC(CC) {
      const DC = new Uint32Array(Math.max(1, CC.length));
      return CC.forEach(((CC, lC) => {
        let {
          id: oC,
          rotation: aC
        } = CC;
        DC[lC] = 65535 & oC | (3 & aC) << 16
      })), DC
    }
    const yC = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7874: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC,
      g: () => AC,
      j: () => KC,
      l: () => aC,
      m: () => PC
    });
    const oC = ["terrain", "liquid", "model"];

    function aC() {
      const CC = [];
      for (const DC of [!1, !0])
        for (const lC of oC) CC.push({
          strict: DC,
          program: lC
        });
      return CC
    }

    function PC(CC) {
      return `${CC.strict?"strict":"allow"}.${CC.program}`
    }

    function AC(CC) {
      return !CC.hooks.vertex && !CC.hooks.surface && !CC.hooks.light
    }

    function KC(CC, DC) {
      return "off" !== DC && (null === CC || CC.some((CC => CC.key.strict === ("strict" === DC) && !AC(CC))))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);