export const id = 160;
export const ids = [160];
export const modules = {
  35929: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      f: () => Ne
    });
    var Be = Pe(270),
      fe = Pe(143),
      Ee = Pe(35932);

    function Ne() {
      var ee, Me, Pe;
      return null !== (ee = (0, Be.f)(null !== (Me = null === (Pe = (0, fe.s)()) || void 0 === Pe ? void 0 : Pe.renderer) && void 0 !== Me ? Me : null, (0, fe.o)())) && void 0 !== ee ? ee : "unknown"
    }

    function Qe(ee, Me, Pe, Be, fe) {
      const Ne = null === Me ? "untimed" : `${Math.round(Me)} ms`;
      return `frames stalled, ${Pe}, gpu ${(0,Ee.e)(fe)}, blocking ${Ne}, drawn ${Math.round(ee)} ms apart, timers ${Be.timers}, timer gap ${Math.round(Be.longestGapMs)} ms`
    }
  },
  38730: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe
    });
    var Be = Pe(10404),
      fe = Pe(7661),
      Ee = Pe(38733);
    const Ne = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Qe = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Fe(ee, Me) {
      if (ee instanceof fe.i) return {
        at: Ne[Me],
        code: 0
      };
      const Pe = (0, Be.g)(ee),
        Fe = "number" === typeof Pe ? Pe : 0;
      return null !== (0, Ee.f)(Fe).name ? {
        at: "refused",
        code: Fe
      } : {
        at: Qe[Me],
        code: Fe
      }
    }
  },
  10404: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne,
      j: () => Qe,
      m: () => ge,
      p: () => Fe
    });
    var Be = Pe(219),
      fe = Pe(5607);

    function Ee(ee) {
      return Ne(ee) === Be.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ne(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }

    function Qe(ee) {
      var Me;
      return null !== (Me = Object.keys(fe.d).find((Me => fe.d[Me] === ee))) && void 0 !== Me ? Me : null
    }

    function Fe(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ge = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35932: (ee, Me, Pe) => {
    function Be(ee) {
      return String(ee).replace(/\d/g, (ee => String.fromCharCode(97 + Number(ee))))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  38733: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => Fe,
      h: () => Ne,
      i: () => fe
    });
    var Be = Pe(219);

    function fe(ee) {
      const Me = ee.endsWith(Be.l);
      return {
        text: (Me ? ee.slice(0, -Be.l.length) : ee) || null,
        dropsCache: Me
      }
    }
    const Ee = "Either your internet isn't working or this is a bug.";

    function Ne(ee, Me) {
      const Pe = Fe(ee);
      return null !== Pe.name && "" === Be.c[Pe.name].text && null !== Me ? Me : Pe.reason
    }
    const Qe = "You were removed from the game.";

    function Fe(ee) {
      var Me;
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const fe = null !== (Me = Object.keys(Be.c).find((Me => Be.c[Me].code === ee))) && void 0 !== Me ? Me : null;
      if (null === fe) return {
        code: ee,
        name: fe,
        reason: null !== Pe && void 0 !== Pe ? Pe : `${Ee}\nCode: ${ee}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ne,
        canReconnect: Fe = !1
      } = Be.c[fe], ge = ee === Be.c.outdatedVersion.code || ee === Be.c.loadRecaptchaError.code;
      return {
        code: ee,
        name: fe,
        reason: "" !== Ne ? Ne : null !== Pe && void 0 !== Pe ? Pe : ee === Be.c.gameOrPluginKick.code ? Qe : `Code: ${ee}`,
        canReconnect: Fe,
        automaticallyReconnect: ee === Be.c.customGameUpdated.code || ee === Be.c.duplicateLobbyNameError.code,
        requiresRefresh: ge
      }
    }
  },
  38676: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be,
      g: () => Ue,
      k: () => Ne,
      m: () => fe,
      o: () => Qe,
      p: () => ge
    });
    class Be extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function fe(ee) {
      return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
    }
    const Ee = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Ne(ee) {
      var Me;
      return ee instanceof WebAssembly.RuntimeError || ee instanceof Be || fe(ee) && Ee.test(null !== (Me = ee.stack) && void 0 !== Me ? Me : "")
    }

    function Qe(ee, Me) {
      if (Ne(ee)) throw ee;
      console.error(Me, ee)
    }

    function Fe(ee, Me, Pe, fe, Ee) {
      if (Me % fe !== 0 || Me + Pe > ee.byteLength) throw new Be(`${Ee}: ${Pe} bytes at ${Me}, ${fe}-aligned, outside ${ee.byteLength} bytes of memory`)
    }

    function ge(ee, Me, Pe, Be, fe) {
      return 0 === Pe ? null : (Fe(Me, Pe, Be * ee.BYTES_PER_ELEMENT, ee.BYTES_PER_ELEMENT, fe), new ee(Me, Pe, Be))
    }

    function Ue(ee, Me, Pe, Be, fe) {
      return 0 === Me ? null : (Fe(ee, Me, Pe, Be, fe), new DataView(ee, Me, Pe))
    }
  },
  38573: (ee, Me, Pe) => {
    Pe.d(Me, {
      $: () => Ge,
      D: () => fM,
      F: () => he,
      H: () => FM,
      I: () => QM,
      M: () => EM,
      N: () => UM,
      Q: () => IM,
      S: () => gM,
      W: () => NM,
      _: () => KM,
      b: () => Xe,
      db: () => mM,
      eb: () => uM,
      f: () => DM,
      i: () => AM,
      ib: () => Ve,
      k: () => RM,
      kb: () => ye,
      l: () => rM,
      p: () => dM,
      r: () => SM,
      u: () => ZM,
      x: () => nM,
      z: () => PM
    });
    var Be = Pe(340),
      fe = Pe(266),
      Ee = Pe(270),
      Ne = Pe(24),
      Qe = Pe(4115),
      Fe = Pe(740),
      ge = Pe(5506),
      Ue = Pe(4047),
      Ke = Pe(4067),
      ke = Pe(105),
      ie = Pe(151),
      de = Pe(336),
      me = Pe(36),
      Oe = Pe(333),
      Re = Pe(135),
      ue = Pe(683),
      Ze = Pe(794),
      Se = Pe(322),
      re = Pe(143),
      Ie = Pe(137),
      De = Pe(5949),
      be = Pe(38575),
      ve = Pe(1924),
      ne = Pe(38577),
      Ae = Pe(38580),
      ae = Pe(36053),
      oe = Pe(38585),
      we = Pe(38592);
    const Je = "bloxd-webgpuOffAfterLoss",
      Xe = "context:webgl",
      le = "probe:threw";

    function Ge(ee) {
      return ee.includes("Web page caused context loss and was blocked")
    }

    function Ve() {
      const ee = document.createElement("canvas");
      let Me = "";
      ee.addEventListener("webglcontextcreationerror", (ee => {
        Me = ee.statusMessage
      }));
      try {
        var Pe, Be;
        null === (Pe = ee.getContext("webgl")) || void 0 === Pe || null === (Be = Pe.getExtension("WEBGL_lose_context")) || void 0 === Be || Be.loseContext()
      } catch (fe) {
        return String(fe)
      }
      return Me
    }

    function ye(ee) {
      let Me;
      try {
        Me = ee.getContext("webgl", {
          powerPreference: re.e
        })
      } catch {
        Me = null
      }
      if (null === Me) return null;
      let Pe = null;
      try {
        const ee = Me.getParameter(Me.MAX_TEXTURE_SIZE);
        Pe = "number" === typeof ee && ee > 0 ? ee : null
      } catch {
        Pe = null
      }
      try {
        var Be;
        null === (Be = Me.getExtension("WEBGL_lose_context")) || void 0 === Be || Be.loseContext()
      } catch {}
      return Pe
    }
    const Le = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function Ce() {
      return "ios" === (0, ke.getOperatingSystem)() ? "ios" : "other"
    }
    const We = "mali_valhall",
      Ye = new Set(["nvidia_pre_turing"]),
      Te = new Set(["intel_gen7_8"]),
      xe = new Set(["intel_gen11"]);
    const He = new Set(["powervr_rogue"]);

    function qe(ee, Me, Pe) {
      return Le.has(ee) ? "android_arm" === ee && Me === We && "mobileAndroid" !== Pe ? "webgpu_default" : "webgl_default" : null
    }

    function ze(ee) {
      return function(ee) {
        try {
          return ee()
        } catch {
          return null
        }
      }((() => {
        var Me, Pe, Be, Ne;
        const Qe = null !== (Me = null === (Pe = ee.info) || void 0 === Pe ? void 0 : Pe.vendor) && void 0 !== Me ? Me : "";
        return "windows" === (0, ke.getOperatingSystem)() && "" !== Qe && "intel" !== (0, ke.normaliseGpuVendor)(Qe) ? null : ((0, ke.seedGpuVendor)(Qe), (0, Ze.h)() ? "webgl_default" : qe((0, fe.i)(), (0, Ee.c)(Qe, null !== (Be = null === (Ne = ee.info) || void 0 === Ne ? void 0 : Ne.architecture) && void 0 !== Be ? Be : ""), ie.siteUsed))
      }))
    }

    function pe() {
      var ee;
      return {
        gpu: null !== (ee = navigator.gpu) && void 0 !== ee ? ee : null,
        webgl2: oe.d,
        webgl1: () => function(ee) {
          let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : be.b;
          try {
            Me = ee.getContext("webgl")
          } catch {
            Me = null
          }
          if (null === Me) return [Xe];
          const Be = [];
          try {
            for (const fe of Pe.extensions) null === Me.getExtension(fe) && Be.push(fe);
            for (const [fe, Ee] of Object.entries(Pe.limits)) {
              const ee = Me[fe],
                Pe = "number" === typeof ee ? Me.getParameter(ee) : null;
              ("number" !== typeof Pe || Pe < Ee) && Be.push(`limit:${fe}`)
            }
            const ee = Me.getShaderPrecisionFormat(Me.VERTEX_SHADER, Me.HIGH_FLOAT);
            (null === ee || ee.precision < Pe.vertexHighFloatBits) && Be.push("precision:vertex_high_float")
          } catch {
            Be.push(le)
          }
          try {
            var fe;
            null === (fe = Me.getExtension("WEBGL_lose_context")) || void 0 === fe || fe.loseContext()
          } catch {}
          return Be
        }(document.createElement("canvas")),
        webgl1First: () => je((() => function(ee, Me) {
          if ("chrome_os" !== ee) return !1;
          const Pe = Me();
          return null !== Pe && He.has((0, Ee.e)(Pe.vendor, Pe.renderer))
        }((0, ke.getOperatingSystem)(), re.G))),
        offAfterLoss: ee => je((() => ee ? (0, Oe.I)() : Ne.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: Se.h,
        oldIntelDriver: ee => je((() => (0, Re.n)(ee))),
        intelGen9: ee => je((() => (0, Re.w)(ee))),
        storeIntelGen9Verdict: ee => {
          me.k.setItem(Re.J, ee)
        },
        gpuClassWebGlArm: ze,
        storeGpuClassVerdict: ee => {
          me.k.setItem(Re.H, ee)
        },
        gpuClassOnWebGl: ee => (0, ue.e)(ee),
        webGlDefaultFamily: ee => {
          var Me;
          const Pe = (0, Ee.c)(ee.vendor, ee.architecture);
          return function(ee, Me) {
            return Te.has(Me) || "chrome_os" === ee && xe.has(Me)
          }(null !== (Me = (0, ke.pageOperatingSystem)()) && void 0 !== Me ? Me : "other", Pe)
        },
        storeWebGlDefaultFamilyVerdict: ee => {
          me.k.setItem(Re.P, ee)
        },
        override: () => ce(),
        claimed: () => {
          const ee = se((0, Fe.k)());
          return "webgpu" === ee && (0, Ze.h)() ? null : ee
        },
        webGpuSetting: () => {
          const ee = me.k.getItem(Be.Bc);
          return "boolean" === typeof ee ? ee : null
        },
        heldBack: () => ue.f,
        storeHoldbackSpared: ee => {
          me.k.setItem(Re.F, ee)
        },
        intelGen9OnWebGl: () => ue.g,
        rd: () => je((() => (0, Ke.d)(ke.featureFlags.settings.canUseShaderPacks))),
        windows: () => je((() => "windows" === (0, ke.getOperatingSystem)())),
        defaultCompatibility: ae.e
      }
    }

    function ce() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Qe.o)("render") && "webgl1" === (0, Qe.k)("renderer")) return "webgl1";
      const Me = [() => new URLSearchParams(window.location.search).get(Ue.e), () => me.k.getItem(Ue.h), () => {
        const Me = localStorage.getItem(Je);
        return null !== Me && ee && localStorage.removeItem(Je), "1" === Me ? "webgl2" : null
      }];
      for (const Pe of Me) {
        let ee = null;
        try {
          ee = se(Pe())
        } catch {}
        if (null !== ee) return ee
      }
      return null
    }

    function je(ee) {
      try {
        return ee()
      } catch {
        return !1
      }
    }

    function se(ee) {
      return "lite" === ee ? "webgpu" : "webgl2" === ee || "babylon" === ee ? "webgl" : null
    }

    function he(ee) {
      return "none" === ee || "compatibility_mode" === ee
    }
    async function te() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pe();
      const Me = await async function(ee) {
        const Me = MM(ee),
          {
            source: Pe
          } = Me,
          Be = !Me.asked,
          fe = "gpu" in Me && Me.heldBack,
          Ne = function(ee) {
            let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return fe && !he(ee) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: Pe
            } : {
              reason: ee,
              adapter: Me,
              source: Pe
            }
          };
        if (!("gpu" in Me)) return Ne(Me.refused);
        let Qe;
        try {
          Qe = await (0, ve.n)((0, Ie.p)(Me.gpu, {
            compatibility: eM(ee, Me)
          }), bM, `requestAdapter didn't settle in ${bM/1e3} s`)
        } catch {
          return Ne("adapter_error")
        }
        if ("string" === typeof Qe) return Ne(Qe);
        const {
          adapter: Fe,
          compatibility: ge
        } = Qe, Ue = (0, Ie.e)(Fe);
        if ((0, Ie.k)(Fe)) return Ne("software_adapter", Ue);
        const Ke = ee.windows() && function(ee) {
          return Ye.has((0, Ee.c)(ee.vendor, ee.architecture))
        }(Ue);
        if (ee.storeHoldbackSpared(Ke), fe && !Ke) return Ne("webgl_holdback");
        const ke = ee.intelGen9(Fe);
        ee.storeIntelGen9Verdict(ke);
        const ie = ke ? null : ee.gpuClassWebGlArm(Fe);
        ee.storeGpuClassVerdict(null !== ie && void 0 !== ie && ie);
        const de = ee.webGlDefaultFamily(Ue);
        if (ee.storeWebGlDefaultFamilyVerdict(de), Be && ee.oldIntelDriver(Fe)) return Ne("old_intel_driver", Ue);
        if ("default" === Pe && ke && ee.intelGen9OnWebGl()) return Ne("intel_gen9", Ue);
        if ("default" === Pe && null !== ie && ee.gpuClassOnWebGl(ie)) return Ne("gpu_class_webgl", Ue);
        if ("default" === Pe && de) return Ne("gpu_wasm_arm", Ue);
        return Ne(ge ? "compatibility_mode" : "none", Ue)
      }(ee);
      if (he(Me.reason)) return {
        backend: "webgpu",
        ...Me
      };
      const Pe = "webgl1" === ee.override(),
        Be = "not_requested" === Me.reason && ("override" === Me.source || "claim" === Me.source),
        fe = !Pe && !Be && ee.webgl1First();
      if (!Pe && !fe && ee.webgl2()) return {
        backend: "webgl",
        ...Me
      };
      const Ne = ee.webgl1();
      return 0 === Ne.length ? {
        backend: "webgl1",
        ...Me
      } : fe && ee.webgl2() ? {
        backend: "webgl",
        ...Me
      } : {
        missing: Ne
      }
    }

    function eM(ee, Me) {
      let {
        source: Pe,
        asked: Be
      } = Me;
      return Be || "default" === Pe ? (0, ae.j)(Be, ee.defaultCompatibility) : void 0
    }

    function MM(ee) {
      const Me = ee.override(),
        Pe = ee.webGpuSetting(),
        Be = null === Me && !0 !== Pe && ee.rd(),
        fe = null !== Me || null !== Pe || Be ? null : ee.claimed(),
        Ee = null !== Me ? "override" : !0 === Pe ? "setting" : Be ? "pack" : !1 === Pe ? "setting" : null !== fe ? "claim" : "default",
        Ne = function(ee) {
          return "override" === ee || "setting" === ee
        }(Ee);
      if ("webgl" === Me || "webgl1" === Me || "webgl" === fe || "setting" === Ee && !1 === Pe) return {
        source: Ee,
        asked: Ne,
        refused: "not_requested"
      };
      if (!ee.gpu) return {
        source: Ee,
        asked: Ne,
        refused: "no_webgpu_api"
      };
      const Qe = "default" === Ee && ee.heldBack();
      if (Qe && !ee.windows()) return {
        source: Ee,
        asked: Ne,
        refused: "webgl_holdback"
      };
      const Fe = Ne ? null : ee.offAfterLoss("pack" === Ee) ? "off_after_loss" : ee.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== Fe ? {
        source: Ee,
        asked: Ne,
        refused: Qe ? "webgl_holdback" : Fe
      } : {
        source: Ee,
        asked: Ne,
        heldBack: Qe,
        gpu: ee.gpu
      }
    }

    function PM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...pe(),
          override: () => ce(!1)
        },
        Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ke.isWebKit,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ce;
      try {
        if (!Me()) return !1;
        const Be = MM(ee);
        if (!("gpu" in Be) || Be.heldBack) return !1;
        const fe = "default" === Be.source ? qe(Pe(), "apple", ie.siteUsed) : null;
        return null === fe || !ee.gpuClassOnWebGl(fe)
      } catch (Be) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Be), !1
      }
    }
    let BM = !1;
    async function fM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pe();
      if (null === ee) return null;
      const Pe = await te(Me);
      return BM = !("missing" in Pe) && "webgpu" === Pe.backend && "claim" === Pe.source, "missing" in Pe ? Pe : {
        ...Pe,
        load: ee[Pe.backend]
      }
    }
    async function EM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pe().gpu,
        Be = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== ee.backend) return !1;
      const fe = iM(ee, Me, "indirectDraws", "off", "on");
      if (null !== fe) return fe;
      if (null !== ee.adapter && (0, Re.x)(ee.adapter, Be)) return !0;
      if (null === Pe) return !1;
      try {
        var Ee;
        const ee = await (0, ve.n)(Pe.requestAdapter({
          powerPreference: "low-power"
        }).then((async ee => (null !== ee && await (0, Ie.g)(ee), ee))), bM, `the low-power requestAdapter didn't settle in ${bM/1e3} s`);
        return (0, Re.x)(null !== (Ee = null === ee || void 0 === ee ? void 0 : ee.info) && void 0 !== Ee ? Ee : {}, Be)
      } catch (Ne) {
        return Ne instanceof ve.i
      }
    }

    function NM(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ke.pageOperatingSystem)();
      if ("webgpu" !== ee.backend) return !1;
      const fe = iM(ee, Me, "terrainFetch", "texture", "storage");
      return null !== fe ? fe : null !== ee.adapter && ((0, Re.s)(ee.adapter, Pe) || (0, Re.q)(ee.adapter, Be))
    }

    function QM(ee, Me) {
      if ("webgpu" !== ee.backend) return !1;
      const Pe = iM(ee, Me, "skyOrder", "early", "last");
      return null !== Pe ? Pe : null !== ee.adapter && (0, Ee.c)(ee.adapter.vendor, ee.adapter.architecture) === We
    }

    function FM(ee, Me) {
      if ("webgpu" !== ee.backend) return !1;
      const Pe = iM(ee, Me, "uploadCopies", "off", "on");
      return null !== Pe ? Pe : null !== ee.adapter && "powervr_rogue" === (0, Ee.c)(ee.adapter.vendor, ee.adapter.architecture)
    }

    function gM(ee, Me, Pe) {
      if ("webgpu" !== ee.backend) return !1;
      const Be = iM(ee, Me, "sceneDepth", "off", "on");
      return null !== Be ? Be : null !== ee.adapter && (0, Re.u)(ee.adapter, Pe)
    }

    function UM(ee, Me) {
      return "webgl" === ee.backend ? iM(ee, Me, "instancedTerrain", "1", "0") : null
    }

    function KM(ee, Me) {
      return "webgpu" !== ee.backend || Me && (null === ee.adapter || !(0, Oe.J)(ee.adapter))
    }

    function kM(ee, Me, Pe, Be) {
      const fe = new URLSearchParams(Me).get(Pe),
        Ee = null !== fe && void 0 !== fe ? fe : null === ee ? null : (0, Fe.f)(Pe);
      return null !== Ee && Be(Ee) ? (BM ||= null === fe && "webgpu" === (null === ee || void 0 === ee ? void 0 : ee.backend), Ee) : null
    }

    function iM(ee, Me, Pe, Be, fe) {
      const Ee = kM(ee, Me, Pe, (ee => ee === Be || ee === fe));
      return null === Ee ? null : Ee === Be
    }

    function dM(ee) {
      return null !== ee && "missing" in ee
    }

    function mM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !uM(),
        Pe = arguments.length > 2 ? arguments[2] : void 0;
      return Me ? function(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ne.d,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Be = "start_failed" === ee || "pipeline_failed" === ee,
            fe = (0, we.i)(ee, Pe),
            Ee = Me.turnOffWebGpuAfterDeviceLoss(Be ? "visible" : (0, Oe.l)((0, de.k)()), Be, fe);
          return BM && (0, Fe.w)("webgpuLoss"), Me.isWebGpuOffAfterLoss() && "webgpu" === se(me.k.getItem(Ue.h)) && me.k.removeItem(Ue.h), (0, Qe.o)("webgpuloss") && (0, ge.c)((Me => {
            var Pe;
            Me.noteWebGpuLoss("wasm", Ee ? ee : `${ee}, which storage didn't keep`, null !== (Pe = fe.message) && void 0 !== Pe ? Pe : null)
          })), Ee
        } catch {
          return !1
        }
      }(ee, Ne.d, Pe) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const OM = "framePacing";

    function RM(ee, Me) {
      const Pe = kM("webgpu" === (null === Me || void 0 === Me ? void 0 : Me.backend) ? Me : null, ee, OM, (ee => /^\d{1,9}$/.test(ee)));
      return null === Pe ? void 0 : Number(Pe)
    }

    function uM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === se(new URLSearchParams(ee).get(Ue.e))
      } catch {
        return !1
      }
    }

    function ZM(ee) {
      return !!SM(ee) || ee instanceof Error && !(ee instanceof WebAssembly.RuntimeError) && ee.message.startsWith(`${De.m.RenderSurfaceUnusable}:`)
    }

    function SM(ee) {
      const {
        name: Me,
        message: Pe
      } = null !== ee && void 0 !== ee ? ee : {};
      return "InvalidStateError" === Me && "string" === typeof Pe && Pe.startsWith("GPUDevice.")
    }

    function rM(ee) {
      const Me = ee;
      return "function" === typeof Me.CEe && "function" === typeof Me.TEe ? Me : null
    }

    function IM(ee) {
      return "function" === typeof ee.FR ? ee : null
    }
    const DM = "openRenderer";
    const bM = 5e3,
      vM = 15e3;

    function nM(ee, Me, Pe, Be, fe, Ee) {
      return (0, ve.n)(function(ee, Me, Pe, Be, fe, Ee) {
        const Ne = (0, ne.h)(ee, Me, (() => ee.FR(Pe, Be, fe, Ee.indirectHangs, Ee.storagePullBreaks, Ee.splitPassBreaks, Ee.earlySky, Ee.instancedTerrain, Ee.cellLight, Ee.framesAhead, Ee.webGpuRestores, Ee.bufferCopiesCrash, Ee.khrWarmLinks, Ee.heldFrames))),
          {
            firstVertex: Qe
          } = Ee;
        return void 0 === Qe ? Ne : Ne.then((ee => ((0, Ae.e)(Pe, Qe), ee)))
      }(ee, Me, Pe, Be, fe, Ee), vM, `${De.m.RenderSurfaceUnusable}: the renderer didn't open in ${vM/1e3} s`, aM)
    }
    async function AM(ee, Me, Pe, Be, fe, Ee) {
      if ("function" !== typeof ee.QQe) throw new Error("this core has no set_renderer");
      const Ne = await nM(Me, DM, Pe, fe, Be, Ee);
      try {
        ee.QQe(Ne)
      } catch (Qe) {
        throw aM(Ne), Qe
      }
    }

    function aM(ee) {
      try {
        ee.free()
      } catch {}
    }
  },
  38769: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    const Be = {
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
  38647: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => de,
      c: () => me,
      g: () => ke,
      h: () => Ke
    });
    const Be = 2e3,
      fe = "unavailable";
    let Ee = () => Promise.resolve().then((() => Pe(2079))),
      Ne = null,
      Qe = null,
      Fe = ge();

    function ge() {
      let ee = () => {};
      return {
        promise: new Promise((Me => {
          ee = () => {
            Me(null)
          }
        })),
        resolve: ee
      }
    }

    function Ue() {
      if (null === Ne) {
        const ee = Ee();
        Ne = ee, ee.then((Me => {
          Ne === ee && (Qe = Me)
        }), (() => {
          Ne === ee && (Ne = null)
        }))
      }
      return Ne
    }

    function Ke() {
      Ue().catch((() => {}))
    }

    function ke() {
      Fe.resolve()
    }

    function ie(ee, Me, Pe, Be) {
      if (null === ee) return {
        errorKind: Me,
        fingerprint: fe,
        dedupe: `${Me}|${Be}`
      };
      const {
        fingerprint: Ee
      } = ee.clientErrorKey(Me, Pe, Be);
      return {
        errorKind: Me,
        fingerprint: Ee,
        dedupe: Ee
      }
    }

    function de(ee, Me, Pe, Be) {
      return null === Qe ? Be ? (Ke(), ie(null, ee, Me, Pe)) : null : ie(Qe, ee, Me, Pe)
    }
    async function me(ee, Me, Pe) {
      let fe;
      const Ee = new Promise((ee => {
        fe = setTimeout((() => {
          ee(null)
        }), Be)
      }));
      try {
        return ie(await Promise.race([Ue(), Ee, Fe.promise]), ee, Me, Pe)
      } catch {
        return ie(null, ee, Me, Pe)
      } finally {
        clearTimeout(fe)
      }
    }
  },
  38640: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      BUILT_IN_ANIMATIONS_SITE: () => MM,
      CAMERA_DIRECTOR_SITE: () => QM,
      CORE_ERRORS_SITE: () => He,
      EVENT_OVERFLOW_SITE: () => eM,
      FIRST_VIEW_SITE: () => fM,
      GraphicsLostError: () => EP,
      JOIN_SITE: () => ze,
      LEAVE_SITE: () => pe,
      MAIN_THREAD_SITE: () => EM,
      MODEL_FEED_SITE: () => ce,
      MODEL_POOL_SITE: () => je,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => UM,
      NON_FATAL_REPORTS_PER_SESSION: () => oM,
      PREVIEW_ANIMATIONS_SITE: () => te,
      RENDER_RELOAD_SITE: () => he,
      REQUEST_DEVICE_SITE: () => NM,
      TEXTURE_NAMES_SITE: () => se,
      TEXTURE_PACK_FEED_SITE: () => PM,
      TEXTURE_PACK_SWAP_SITE: () => BM,
      TurnstilePageError: () => OP,
      WASM_LOAD_SITE: () => qe,
      countRenderLost: () => tP,
      crashError: () => VM,
      crashReportsSettled: () => zM,
      deviceLossFields: () => hM,
      deviceLossWords: () => cP,
      flushCrashReports: () => HM,
      joinFailureCode: () => RP,
      loadRecoveryCode: () => UP,
      lokiTransport: () => iM,
      modelFailureCode: () => bP,
      readTrap: () => MP,
      renderLoss: () => hP,
      renderReloadMessage: () => jP,
      reportCameraDirectorFault: () => HP,
      reportCoreErrors: () => jM,
      reportCrash: () => yM,
      reportDataLoadFailure: () => EB,
      reportDisconnect: () => IP,
      reportDroppedRequiredLimits: () => kP,
      reportEventOverflow: () => JP,
      reportFirstViewNoTerrain: () => CP,
      reportFirstViewUnshown: () => WP,
      reportLightFault: () => GP,
      reportLoadRecovery: () => KP,
      reportLoadReload: () => dP,
      reportMainStall: () => YP,
      reportMemoryShed: () => yP,
      reportModelFailure: () => vP,
      reportModelPoolFailure: () => nP,
      reportModelsModuleRetry: () => AP,
      reportNoBackendRetry: () => FP,
      reportPageJoinFailure: () => ZP,
      reportReconnectGaveUp: () => DP,
      reportRenderRecovery: () => YM,
      reportRenderReload: () => PB,
      reportReplayFault: () => xP,
      reportStaleBuildReload: () => QB,
      reportStoppedCore: () => BP,
      reportTerrainTextureFailure: () => BB,
      reportTexturePackFeedLoadFailure: () => oP,
      reportTexturePackKeptOut: () => wP,
      reportUnstreamedCoreLoad: () => mP,
      reportUnusedSeat: () => rP,
      reportWorkerLost: () => XP,
      reportWorkerStartTimeout: () => TP,
      reportWorldgenGaveUp: () => VP,
      reportWorldgenLoadFailure: () => aP,
      reportWorldgenWorkerLost: () => lP,
      resetCrashReports: () => pM,
      setCrashAdPreload: () => IM,
      setCrashBackend: () => rM,
      setCrashScreen: () => uM,
      setCrashTransport: () => OM,
      showCrash: () => PP,
      showJoinFailure: () => uP,
      showUnsupported: () => NP,
      unknownSkyWords: () => cM,
      unsupportedCrashScreen: () => QP,
      warmCrashCounts: () => CM
    });
    var Be = Pe(1211),
      fe = Pe(1564),
      Ee = Pe(205),
      Ne = Pe(1551),
      Qe = Pe(1478),
      Fe = Pe(2099),
      ge = Pe(270),
      Ue = Pe(2097),
      Ke = Pe(5213),
      ke = Pe(38647),
      ie = Pe(5944),
      de = Pe(38650),
      me = Pe(35932),
      Oe = Pe(2672),
      Re = Pe(35929),
      ue = Pe(5362),
      Ze = Pe(151),
      Se = Pe(143),
      re = Pe(2674),
      Ie = Pe(7661),
      De = Pe(1924),
      be = Pe(38667),
      ve = Pe(38699),
      ne = Pe(38712),
      Ae = Pe(38719),
      ae = Pe(38722),
      oe = Pe(38624),
      we = Pe(2610),
      Je = Pe(2614),
      Xe = Pe(38748),
      le = Pe(38703),
      Ge = Pe(38765),
      Ve = Pe(38774),
      ye = Pe(696),
      Le = Pe(4680),
      Ce = Pe(38350),
      We = Pe(38577),
      Ye = Pe(38361),
      Te = Pe(38781);
    const xe = "[bloxd-wasm-client]",
      He = "coreErrors",
      qe = "wasmLoad",
      ze = "join",
      pe = "leave",
      ce = "modelFeed",
      je = "modelWorkerPool",
      se = "textureNames",
      he = "renderReload",
      te = "previewAnimations",
      eM = "eventOverflow",
      MM = "builtInAnimations",
      PM = "texturePackFeed",
      BM = "texturePackSwap",
      fM = "firstView",
      EM = "mainThread",
      NM = "requestDevice",
      QM = "cameraDirector",
      FM = 300,
      gM = 64,
      UM = 8;
    let KM = 0;
    const kM = new Set,
      iM = (ee, Me) => {
        const Pe = DM[ee.kind],
          Be = {
            backend: ZM,
            adPreload: SM
          };
        if (null === Pe) return void dM(ee, Me, Be, null);
        const fe = (0, ke.b)(Pe, ee.message, ee.code, ee.fatal);
        null === fe ? xM("Loki", (async () => {
          dM(ee, Me, Be, await (0, ke.c)(Pe, ee.message, ee.code))
        })) : dM(ee, Me, Be, fe)
      };

    function dM(ee, Me, Pe, Be) {
      let {
        backend: fe,
        adPreload: Ee
      } = Pe;
      const {
        kind: Ne,
        code: Fe,
        site: ge,
        fatal: Ke,
        details: ke
      } = ee;
      if (!Ke)
        if (null === Be || (0, Ue.b)(Be.errorKind) || kM.has(Be.dedupe)) {
          if (KM >= UM) return;
          KM++
        } else kM.add(Be.dedupe);
      const ie = {
        ...ke,
        kind: Ne,
        code: Fe,
        site: ge,
        fatal: String(Ke),
        backend: fe
      };
      Ee && (ie.adPreload = "true"), null !== Be && (ie.errorKind = Be.errorKind, ie.fingerprint = Be.fingerprint), Me instanceof Error && "string" === typeof Me.stack && (ie.causeStack = Me.stack.slice(0, 2e3)), (0, Qe.ym)(VM(ee, Me), ie)
    }
    let mM = iM;

    function OM(ee) {
      const Me = mM;
      return mM = ee, Me
    }
    let RM = () => {};

    function uM(ee) {
      const Me = RM;
      return RM = ee, Me
    }
    let ZM = "unpicked",
      SM = !1;

    function rM(ee) {
      ZM = ee
    }

    function IM(ee) {
      SM = ee
    }
    const DM = {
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
      bM = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      vM = new Set(["unstreamedLoad"]),
      nM = new Set(["linkCensus", "linksReadAfterView"]);

    function AM(ee) {
      return nM.has(ee) || vM.has(ee)
    }
    let aM = !1;
    const oM = 20,
      wM = new Map;
    let JM = 0,
      XM = 0;
    const lM = new Set,
      GM = new Set;

    function VM(ee, Me) {
      const Pe = Object.assign(new Error(`${ee.code}: ${ee.message}`), {
        name: "WasmClientCrash",
        cause: null !== Me && void 0 !== Me ? Me : void 0
      });
      return Me instanceof Error && Me.stack && (Pe.stack = Me.stack), Pe
    }

    function yM(ee) {
      var Me, Be;
      const {
        kind: fe,
        code: Ee,
        site: Ne,
        fatal: Qe,
        message: ge,
        error: Ue
      } = ee, Ke = !1 !== ee.toTransport && !vM.has(fe), ke = !Qe && Ke && !nM.has(fe), ie = {
        kind: fe,
        code: Ee,
        site: Ne,
        fatal: Qe,
        message: ge,
        details: null !== (Me = ee.details) && void 0 !== Me ? Me : {}
      }, de = `${Ee}@${Ne}${void 0===ee.instance?"":`#${ee.instance}`}${Qe?"!":""}`, me = (null !== (Be = wM.get(de)) && void 0 !== Be ? Be : 0) + 1;
      if (wM.set(de, me), 1 === me && (AM(fe) || TM((() => {
          const Me = ee.countAs;
          void 0 === Me || lM.has(Me.errorKind) ? (0, Fe.i)(fe, Ee, ge) : (0, Fe.f)(Me.errorKind, Me.code, `${Me.error.name}: ${Me.error.message}`)
        }))), void 0 !== ee.countAs && 1 === me && WM(ee.countAs), me > 1 ? 0 === (me & me - 1) && TM((() => {
          console.warn(`${xe} ${Ee} at ${Ne} reported ${me} times`)
        })) : ke && JM >= oM ? TM((() => {
          console.warn(`${xe} ${fe} ${Ee} at ${Ne}: ${ge} (not sent: the session's ${oM} went)`, ie.details, null !== Ue && void 0 !== Ue ? Ue : "")
        })) : (ke && JM++, function(ee, Me, Be, fe) {
          var Ee, Ne;
          const {
            kind: Qe,
            code: ge,
            site: Ue,
            fatal: Ke,
            message: ke,
            details: ie
          } = ee;
          TM((() => {
            (Ke ? console.error : console.warn)(`${xe} ${Qe} ${ge} at ${Ue}: ${ke}`, ie, null !== Me && void 0 !== Me ? Me : "")
          }));
          const de = bM[Qe],
            me = null !== (Ee = null !== (Ne = DM[Qe]) && void 0 !== Ne ? Ne : de) && void 0 !== Ee ? Ee : null;
          fe || null === me || LM((async () => {
            const {
              reportCappedWasmFailure: Me,
              reportUncappedWasmFailure: Be,
              reportWasmFailure: fe
            } = await Pe.e(230).then((() => Pe(35920))), Ee = nM.has(Qe) ? Be : void 0 === de ? fe : Me, Ne = function(ee) {
              let {
                kind: Me,
                site: Pe,
                fatal: Be,
                details: fe
              } = ee;
              if ("crash" !== Me) return;
              return {
                ...fe,
                site: Pe,
                fatal: String(Be)
              }
            }(ee), Ue = () => {
              void 0 === Ne ? Ee(me, ke, ge) : Ee(me, ke, ge, Ne)
            };
            AM(Qe) ? (0, Fe.c)(Ue) : Ue()
          }));
          Be && TM((() => {
            mM(ee, Me)
          }))
        }(ie, Ue, Ke, void 0 !== ee.countAs)), Qe) {
        var Oe;
        const Me = null !== (Oe = ee.screen) && void 0 !== Oe ? Oe : {
          text: (0, Ve.d)(ie, !0),
          reload: !0,
          stillBlocked: null
        };
        TM((() => {
          RM(Me)
        }))
      }
      return ie
    }

    function LM(ee) {
      xM("counts", (async () => {
        const {
          peekVisitSessionId: Me
        } = await Promise.resolve().then((() => Pe(712)));
        null !== Me() && (await ee(), aM = !0)
      }))
    }

    function CM() {
      Promise.all([Promise.resolve().then((() => Pe(712))), Pe.e(230).then((() => Pe(35920)))]).catch((ee => {
        console.warn(`${xe} the counts' modules didn't load ahead`, ee)
      }))
    }

    function WM(ee) {
      lM.has(ee.errorKind) || (lM.add(ee.errorKind), LM((async () => {
        const {
          reportClientError: Me
        } = await Promise.resolve().then((() => Pe(2070)));
        Me(ee.errorKind, ee.error, ee.code, !0, void 0, ee.fields)
      })))
    }

    function YM(ee, Me) {
      xM("render_lost", (async () => {
        const [{
          reportClientError: Be
        }, {
          CAPPED_COUNTS_VISIT_CAP: fe
        }] = await Promise.all([Promise.resolve().then((() => Pe(2070))), Pe.e(230).then((() => Pe(35920)))]);
        Be("render_lost", Me, ee, !0, fe)
      }))
    }

    function TM(ee) {
      try {
        ee()
      } catch (Me) {
        try {
          console.warn(`${xe} could not send a report`, Me)
        } catch {}
      }
    }

    function xM(ee, Me) {
      try {
        const Pe = Me().catch((Me => {
          console.warn(`${xe} could not send the report to ${ee}`, Me)
        })).finally((() => {
          GM.delete(Pe)
        }));
        GM.add(Pe)
      } catch (Pe) {
        console.warn(`${xe} could not send the report to ${ee}`, Pe)
      }
    }
    async function HM(ee) {
      let Me;
      (0, ke.g)();
      const Pe = new Promise((Pe => {
        Me = setTimeout(Pe, ee)
      }));
      await Promise.race([qM(), Pe]), clearTimeout(Me)
    }
    async function qM() {
      if (await Promise.allSettled([...GM]), aM) try {
        const {
          flushClientAnalyticsEvents: ee
        } = await Promise.resolve().then((() => Pe(1745)));
        await ee()
      } catch (ee) {
        console.warn(`${xe} could not send the counts`, ee)
      }
    }
    async function zM() {
      for (; GM.size > 0;) await Promise.allSettled([...GM])
    }

    function pM() {
      wM.clear(), JM = 0, aM = !1, KM = 0, kM.clear(), XM = 0, lM.clear(), (0, de.D)()
    }

    function cM(ee) {
      const Me = "object" === typeof ee && null !== ee ? ee.type : ee;
      return "string" !== typeof Me ? "sky not named" : `sky ${JSON.stringify(Array.from(Me).slice(0,gM).join(""))}`
    }

    function jM(ee, Me, Pe, Be) {
      XM += Me;
      for (const {
          code: Qe,
          detail: Fe
        }
        of ee) {
        var fe, Ee, Ne;
        const ee = (0, ie.Xd)(Qe),
          Me = (0, de.k)(Qe, Fe),
          ge = Me ? "CORE-RenderLinkPending" : `CORE-${ee}`,
          Ue = (0, de.e)(Qe, Fe),
          Ke = null === Be || void 0 === Be ? void 0 : Be(Qe, Fe),
          ke = void 0 !== (null === Ue || void 0 === Ue ? void 0 : Ue.gpuDetails),
          Oe = ke ? null === (fe = (0, Se.C)()) || void 0 === fe ? void 0 : fe.renderer : void 0,
          Re = ke ? ` ${(0,de.s)()}` : "",
          ue = Array.from([Oe && `gpu ${(0,me.e)(Oe)}`, Ke].filter(Boolean).join("; ")).slice(0, FM).join(""),
          Ze = `core error ${ee}${null!==(Ee=null===Ue||void 0===Ue?void 0:Ue.words)&&void 0!==Ee?Ee:""}${Re}${ue?`: ${ue}`:""}`,
          re = {
            errorCode: String(Qe),
            detail: String(Fe),
            droppedBefore: String(XM),
            wasmBuild: Pe.wasm,
            clientVersion: Pe.client,
            ...null === Ue || void 0 === Ue ? void 0 : Ue.gpuDetails,
            ...hM(Qe, Fe)
          };
        null !== Ue && (0, de.z)(Ue) ? TM((() => {
          console.warn(`${xe} coreError ${ge}: ${Ze} (not sent: the session's render warnings of its kind went)`, re)
        })) : sM(Qe) ? TM((() => {
          console.warn(`${xe} coreError ${ge}: ${Ze} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, re)
        })) : yM({
          kind: Me ? "recovered" : eP(Qe, Fe),
          code: ge,
          site: He,
          fatal: !1,
          message: Ze,
          details: re,
          instance: null !== (Ne = null === Ue || void 0 === Ue ? void 0 : Ue.instance) && void 0 !== Ne ? Ne : tM(Qe, Fe)
        })
      }
    }

    function sM(ee) {
      if (ee !== ie.B.AudioUnknownSound && ee !== ie.B.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Me,
        lobbyName: Pe
      } = (0, Ne.c)();
      return null !== Me && (!!(0, Be.m)(Me) || ee === ie.B.AudioUnknownSound && (0, fe.i)(Me, Pe))
    }

    function hM(ee, Me) {
      if (ee !== ie.B.RenderDeviceLost) return;
      const Pe = Me >>> ie.J.LINKS_IN_FLIGHT_SHIFT & ie.J.LINKS_IN_FLIGHT_MAX,
        Be = Me >>> ie.J.OLDEST_LINK_SHIFT & ie.J.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Pe),
        oldestLinkMs: String(Be * ie.J.OLDEST_LINK_UNIT_MS)
      }
    }

    function tM(ee, Me) {
      return ee === ie.B.RenderDeviceLost && 0 !== (Me & ie.J.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function eP(ee, Me) {
      return ee === ie.B.JobsHeapGaveUp ? "meshHeap" : (0, de.o)(ee, Me) ? "linksReadAfterView" : (0, de.i)(ee, Me) ? "linkCensus" : "coreError"
    }

    function MP(ee) {
      return (0, Ce.h)(ee instanceof We.e ? ee.trap : ee, we.G, we.gb)
    }

    function PP(ee, Me, Pe) {
      return fP(ee, Me, Pe, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function BP(ee, Me, Pe) {
      return fP(ee, Me, Pe, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function fP(ee, Me, Pe, Be, fe) {
      let {
        memoryDetails: Ee = {},
        memoryStep: Ne
      } = Be;
      const {
        code: Qe,
        details: Fe,
        message: ge
      } = (0, be.V)(ee, Me), Ue = [];
      Object.assign(Fe, (0, Ye.f)(ee.error)), null !== Pe && (Fe.trapKind = Pe.kind, null !== Pe.panic && (Fe.panic = (0, Ce.g)(Pe.panic)), Pe.refusedBytes > 0 && (Fe.refusedAllocation = String(Pe.refusedBytes)), Ue.push((0, Ce.k)(Pe.kind, Pe.refusedBytes))), void 0 !== Ne && Ue.push(`memory=${Ne}`);
      const Ke = ee.error instanceof EP;
      return Ke && (0, ye.D)(), yM({
        kind: "crash",
        code: Qe,
        site: ee.site,
        fatal: fe,
        message: [...Ue, ge].join("; "),
        details: {
          ...Fe,
          ...Ee,
          ...void 0 === Ne ? {} : {
            memoryStep: Ne
          }
        },
        error: ee.error,
        screen: Ke ? QP("graphicsLost") : void 0
      })
    }
    class EP extends Error {}

    function NP(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== ee && (0, ye.D)(), yM({
        kind: "unsupported",
        code: Me,
        site: qe,
        fatal: !0,
        message: Pe,
        details: {
          ...Be,
          cause: ee,
          status: Me
        },
        screen: QP(ee)
      })
    }

    function QP(ee) {
      const Me = (0, Ee.n)(Ze.siteUsed),
        Pe = (0, Ve.q)(ee, Me),
        Be = "noContext" === ee || "graphicsLost" === ee ? (0, Ve.k)(ee, Me) : null;
      return {
        text: Pe,
        reload: "general:tryAgain" === Pe.confirm,
        stillBlocked: Be
      }
    }

    function FP(ee, Me, Pe) {
      return yM({
        kind: "recovered",
        code: "reprobed" === ee ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: qe,
        fatal: !1,
        message: Pe,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Me,
          step: ee
        }
      })
    }
    const gP = 9;

    function UP(ee) {
      const Me = "recovered" === ee.outcome ? "recovered" : "gave_up",
        Pe = "load" === ee.step ? `wasm_load_${Me}${ee.oom?"_oom":""}` : `no_context_${Me}`;
      return "recovered" === ee.outcome ? `${Pe}_t${Math.min(ee.tries,gP)}` : "load" === ee.step ? `${Pe}_${ee.stage}` : Pe
    }

    function KP(ee) {
      const {
        step: Me,
        outcome: Pe,
        tries: Be,
        detail: fe,
        details: Ee = {}
      } = ee, Ne = "load" === ee.step ? {
        stage: ee.stage,
        ...ee.oom ? {
          oom: "true"
        } : {}
      } : {};
      return yM({
        kind: "recovered",
        code: UP(ee),
        site: qe,
        fatal: !1,
        message: fe,
        details: {
          ...Ee,
          step: Me,
          outcome: Pe,
          tries: String(Be),
          ...Ne
        }
      })
    }

    function kP(ee) {
      return yM({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: NM,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: ee.join(",")
        }
      })
    }
    const iP = "reload=wasm";

    function dP(ee, Me, Pe) {
      return yM({
        kind: "unsupported",
        code: Me,
        site: qe,
        fatal: !1,
        message: [iP, Pe].join("; "),
        details: {
          cause: ee,
          status: Me,
          fallback: "wasmReload"
        }
      })
    }

    function mP() {
      const {
        code: ee,
        message: Me
      } = Le.e;
      return yM({
        kind: "unstreamedLoad",
        code: ee,
        site: qe,
        fatal: !1,
        message: Me
      })
    }
    class OP extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function RP(ee) {
      return ee instanceof Ae.j ? 0 === ee.code ? "JOIN-matchmake" : `JOIN-${ee.code}` : ee instanceof Ae.c ? 0 === ee.code ? `JOIN-${ee.stage}` : `JOIN-${ee.stage}-${ee.code}` : ee instanceof ne.b ? "JOIN-gameCode" : ee instanceof OP ? "JOIN-turnstilePage" : ee instanceof Ae.v ? "JOIN-trafficCheck" : ee instanceof Ie.i ? "JOIN-timeout" : "JOIN-network"
    }

    function uP(ee, Me) {
      const Pe = (0, Ye.k)(ee),
        Be = {
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        },
        fe = ee instanceof OP ? {
          text: (0, Ve.o)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Ee = (0, ae.d)(ee),
        Ne = "expected" !== Ee;
      return yM({
        kind: "join",
        code: RP(ee),
        site: ze,
        fatal: !0,
        message: Pe,
        details: Be,
        error: ee,
        screen: fe,
        toTransport: Ne,
        instance: Ee
      })
    }

    function ZP(ee, Me, Pe) {
      var Be;
      const fe = (0, ae.d)(ee),
        Ee = {
          cause: (ee instanceof Ae.c || ee instanceof Ae.j) && null !== (Be = ee.serverText) && void 0 !== Be ? Be : "",
          sinceJoinStart: (0, re.b)(Pe.sinceJoinStartMs),
          game: Pe.game,
          ...(0, re.k)(),
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        };
      return yM({
        kind: "pageJoin",
        code: RP(ee),
        site: ze,
        fatal: !1,
        message: (0, Ye.k)(ee),
        details: Ee,
        error: ee,
        toTransport: "unrecognised" === fe,
        instance: fe
      })
    }
    const SP = {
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

    function rP(ee, Me) {
      let {
        unused: Pe,
        answered: Be,
        mC: fe
      } = ee;
      const {
        code: Ee,
        message: Ne
      } = SP[Pe], Qe = {
        unused: Pe,
        answered: String(Be),
        mC: String(fe),
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return yM({
        kind: "seat",
        code: Ee,
        site: ze,
        fatal: !1,
        message: Ne,
        details: Qe
      })
    }

    function IP(ee, Me, Pe) {
      var Be;
      let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Be = ee.name) && void 0 !== Be ? Be : String(ee.code);
      const Ee = {
          closeCode: String(ee.code),
          recognised: String(null !== ee.name),
          closeReason: Pe.closeReason,
          sinceJoined: (0, re.b)(Pe.sinceJoinedMs),
          game: Pe.game,
          ...(0, re.k)(),
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        },
        Ne = null === ee.name && !(0, re.d)(ee.code);
      return yM({
        kind: "disconnect",
        code: fe,
        site: pe,
        fatal: !1,
        message: "Left room",
        details: Ee,
        toTransport: Ne
      })
    }

    function DP(ee, Me) {
      const Pe = {
        ...(0, Oe.o)(ee),
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return yM({
        kind: "disconnect",
        code: `reconnect-${ee.reason}`,
        site: ze,
        fatal: !1,
        message: "Reconnect failed",
        details: Pe
      })
    }

    function bP(ee) {
      return ee.error instanceof Je.f ? `MODEL-${ee.error.status}` : ee.error instanceof Xe.k ? "MODEL-ring" : "MODEL-network"
    }

    function vP(ee, Me) {
      const Pe = bP(ee),
        Be = `model file ${ee.file} ${ee.startup?"(startup) ":""}could not load`,
        fe = {
          file: String(ee.file),
          url: ee.url,
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        };
      return yM({
        kind: ee.startup ? "model" : "modelLate",
        code: Pe,
        site: ce,
        fatal: ee.startup,
        message: Be,
        details: fe,
        error: ee.error
      })
    }

    function nP(ee, Me) {
      const Pe = {
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return yM({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: je,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Pe,
        error: ee
      })
    }

    function AP(ee, Me, Pe) {
      const Be = {
        delayMs: String(Me),
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      ee instanceof Je.f && (Be.status = String(ee.status));
      return yM({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: je,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Be,
        error: ee
      })
    }

    function aP(ee, Me) {
      const Pe = {
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return yM({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: be.R,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Pe,
        error: ee
      })
    }

    function oP(ee, Me) {
      const Pe = {
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return yM({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: PM,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Pe,
        error: ee
      })
    }

    function wP(ee, Me, Pe, Be) {
      const fe = {
        wasmBuild: Be.wasm,
        clientVersion: Be.client
      };
      return yM({
        kind: "texturePackKeptOut",
        code: (0, Ke.i)("wasm", ee, Me),
        site: BM,
        fatal: !1,
        message: Me.detail,
        details: fe,
        error: Pe
      })
    }

    function JP(ee, Me) {
      const {
        frames: Pe,
        acks: Be,
        mask: fe,
        outcome: Ee
      } = ee, Ne = {
        frames: String(Pe),
        acks: String(Be),
        mask: String(fe),
        outcome: null !== Ee && void 0 !== Ee ? Ee : "resynced",
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return yM({
        kind: "recovered",
        code: "rejoined" === Ee ? "CORE-eventOverflowRejoin" : "failed" === Ee ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: eM,
        fatal: !1,
        message: `the event buffer refused records in ${Pe} frames`,
        details: Ne
      })
    }

    function XP(ee, Me, Pe) {
      return yM({
        kind: "recovered",
        code: "CORE-workerLost",
        site: ee,
        fatal: !1,
        message: `a ${ee} worker was lost`,
        details: {
          reason: Me,
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        }
      })
    }

    function lP(ee, Me, Pe, Be) {
      const fe = {
          reason: ee,
          pageBuild: Be.build,
          pageAgeMin: String(Math.floor(Be.ageMs / 6e4)),
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        },
        Ee = Me ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return yM({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: be.R,
        fatal: !1,
        message: Ee,
        details: fe
      })
    }

    function GP(ee, Me, Pe) {
      const Be = {
        wasmBuild: Pe.wasm,
        clientVersion: Pe.client
      };
      return yM({
        kind: "recovered",
        code: ee,
        site: be.A,
        fatal: !1,
        message: Me,
        details: Be
      })
    }

    function VP(ee, Me) {
      const Pe = {
        lastReason: ee,
        wasmBuild: Me.wasm,
        clientVersion: Me.client
      };
      return yM({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: be.R,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Pe
      })
    }

    function yP(ee, Me, Pe) {
      return yM({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: be.w,
        fatal: !1,
        message: `${(0,oe.x)(ee)}: the session shed load`,
        details: {
          cause: ee,
          ...Me,
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        }
      })
    }

    function LP(ee, Me, Pe, Be) {
      var fe, Ee;
      return {
        game: ee,
        cause: Me,
        census: null === Pe ? "none" : JSON.stringify(Pe),
        gpu: null !== (fe = null === (Ee = (0, Se.C)()) || void 0 === Ee ? void 0 : Ee.renderer) && void 0 !== fe ? fe : "",
        browser: (0, de.s)(),
        wasmBuild: Be.wasm,
        clientVersion: Be.client
      }
    }

    function CP(ee, Me, Pe, Be) {
      const fe = (0, de.v)(),
        Ee = {
          ...LP(ee, Me, Pe, Be),
          renderWarned: String(fe)
        },
        Ne = `first view drew no whole terrain in ${le.d/1e3} s, ${Me}${fe?", render warned":""}`;
      return yM({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: fM,
        fatal: !1,
        message: Ne,
        details: Ee
      })
    }

    function WP(ee, Me, Pe, Be, fe) {
      const Ee = {
          ...LP(ee, Pe.cause, Be, fe),
          waitedMs: String(Math.round(Me.waitedMs)),
          visibleMs: String(Math.round(Me.visibleMs)),
          drawnMs: String(Math.round(Me.drawnMs)),
          frames: String(Me.frames),
          renderPending: String(Pe.renderPending),
          viewWait: null === Pe.wait ? "none" : Pe.wait.slice(0, 6).join(",")
        },
        Ne = (0, ve.f)(Me, Pe);
      return yM({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: fM,
        fatal: !1,
        message: Ne,
        details: Ee
      })
    }

    function YP(ee, Me, Pe, Be, fe) {
      const Ee = (0, Re.f)(),
        Ne = (0, Re.d)(ee, Me, Pe, Be, Ee),
        Qe = {
          gpuModel: Ee,
          wasmBuild: fe.wasm,
          clientVersion: fe.client
        };
      return yM({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: EM,
        fatal: !1,
        message: Ne,
        details: Qe
      })
    }

    function TP(ee, Me, Pe) {
      return yM({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: ee,
        fatal: !1,
        message: `a ${ee} worker did not start`,
        details: {
          waitedMs: String(Math.round(Me)),
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        }
      })
    }

    function xP(ee, Me, Pe) {
      return yM({
        kind: "recovered",
        code: "CORE-replayFault",
        site: ee,
        fatal: !1,
        message: `the replay's ${ee} failed`,
        details: {
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        },
        error: Me
      })
    }

    function HP(ee, Me) {
      const Pe = {
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        },
        Be = ee instanceof Error ? ee.message : String(ee);
      return yM({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: QM,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Pe,
        instance: Be,
        error: ee
      })
    }
    const qP = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function zP(ee) {
      if (0 === ee) return "none";
      const Me = [60, 600, 3600].find((Me => ee < Me));
      return void 0 === Me ? "ge3600" : `lt${Me}`
    }

    function pP(ee, Me) {
      return null === ee ? "unbound" : (0, ue.e)(Me - ee)
    }

    function cP(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (ee & ie.J.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (ee & ie.J.LINKS_RUNNING) ? "links running" : "", `frames ${(0,me.e)(zP(ee&ie.J.FRAMES))}`, `up ${(0,me.e)(pP(Me,Pe))}`].filter(Boolean).join(", ")
    }

    function jP(ee, Me, Pe) {
      const Be = "lost" === Me && void 0 !== Pe ? ` (${Pe})` : "";
      return `the ${ee} ${qP[Me]}${Be}`
    }
    const sP = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function hP(ee, Me, Pe, Be) {
      var fe;
      let {
        restoreLost: Ee = !1,
        adapterRemembered: Ne = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Fe = null === Pe || void 0 === Pe ? void 0 : Pe.message,
        ge = "pipeline_failed" === Me ? Me : Pe instanceof De.i ? "timeout" : (0, ue.k)("frames_refused" === Me, "string" === typeof Fe ? Fe : ""),
        Ue = null === Be.boundAtMs ? "unbound" : `up${(0,ue.d)(Qe-Be.boundAtMs)}`,
        Ke = null === Be.adapter ? "no adapter" : (0, ue.g)(Be.adapter),
        ke = `${!0===Be.indirectHangs?" ih":""}${!0===Be.restoresSkipped?" nr":""}${Ee?" rl":""}${Ne?" ar":""}`,
        ie = `${ge} ${(0,De.l)()?"hidden":"visible"} ${Ue}${ke} ${Ke}`;
      if ("webgpu" !== ee || "lost" !== Me && "frames_refused" !== Me) return {
        detail: ie,
        count: void 0
      };
      return {
        detail: ie,
        count: {
          errorKind: "render_lost",
          error: new Error(ie),
          code: (0, ue.t)(ge, null !== (fe = Be.boundAtMs) && void 0 !== fe ? fe : Qe, Qe).code,
          fields: {
            renderBackend: Te.e.webgpu
          }
        }
      }
    }

    function tP(ee, Me, Pe) {
      const {
        count: Be
      } = hP("webgpu", ee, Me, Pe);
      void 0 !== Be && WM(Be)
    }
    const eB = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function MB(ee) {
      var Me;
      return null !== (Me = ee instanceof Error ? ee.reason : void 0) && void 0 !== Me ? Me : ""
    }

    function PB(ee, Me, Be) {
      var fe, Ee, Ne, Qe, Fe;
      let {
        from: Ue,
        cause: Ke = "lost",
        restoreLost: ke = !1,
        adapterRemembered: ie = !1,
        error: Oe,
        context: Re = sP,
        session: Se = eB
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, re = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Ie,
        count: De
      } = hP(ee, Ke, Oe, Re, {
        restoreLost: ke,
        adapterRemembered: ie
      }, re), be = {
        reloadFrom: null !== Ue && void 0 !== Ue ? Ue : "",
        losses: String(Me),
        cause: Ke,
        detail: Ie,
        vendor: null !== (fe = null === (Ee = Re.adapter) || void 0 === Ee ? void 0 : Ee.vendor) && void 0 !== fe ? fe : "",
        architecture: null !== (Ne = null === (Qe = Re.adapter) || void 0 === Qe ? void 0 : Qe.architecture) && void 0 !== Ne ? Ne : "",
        indirectHangs: String(Re.indirectHangs),
        restoresSkipped: String(Re.restoresSkipped),
        restoreLost: String(ke),
        adapterRemembered: String(ie),
        lossReason: MB(Oe),
        samples: String(Se.samples),
        sunShadows: String(Se.sunShadows),
        renderDistance: String(Se.renderDistance),
        gpuFamily: null !== (Fe = (0, ge.b)()) && void 0 !== Fe ? Fe : "",
        browser: (0, de.s)(),
        siteUsed: Ze.siteUsed,
        wasmBuild: Be.wasm,
        clientVersion: Be.client
      }, ve = "webgpu" !== ee && void 0 !== Ue ? function(ee, Me, Pe, Be) {
        return `: ${ee}, ${Me?"restore lost":"not restored"}, up ${(0,me.e)(pP(Pe,Be))}`
      }(Ue, ke, Re.boundAtMs, re) : "", ne = `${jP(ee,Ke)}${ve}`, Ae = yM({
        kind: "recovered",
        code: "CORE-renderLost",
        site: he,
        fatal: !1,
        message: ne,
        details: be,
        error: Oe,
        countAs: De
      });
      return xM("ga", (async () => {
        const {
          logError: Me
        } = await Promise.resolve().then((() => Pe(4178))), Be = `${ue.c["webgpu"===ee?"WebGPU":"WebGL2"]}\n Error: ${Ie}`;
        Me("warning", Be), Me("error", Be)
      })), Ae
    }

    function BB(ee, Me) {
      var Pe, Be;
      const fe = null === ee.name ? "TEXTURE-sources" : null === ee.url ? "TEXTURE-nourl" : ee.error instanceof Ge.e ? `TEXTURE-${ee.error.status}` : "TEXTURE-network",
        Ee = null === ee.name ? "terrain textures could not load" : `terrain texture ${ee.name} could not load`,
        Ne = {
          texture: null !== (Pe = ee.name) && void 0 !== Pe ? Pe : "",
          url: null !== (Be = ee.url) && void 0 !== Be ? Be : "",
          wasmBuild: Me.wasm,
          clientVersion: Me.client
        };
      return yM({
        kind: "terrainTexture",
        code: fe,
        site: be.N,
        fatal: !1,
        message: Ee,
        details: Ne,
        error: ee.error
      })
    }
    const fB = {
      previewAnimations: {
        site: te,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: MM,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function EB(ee, Me, Pe, Be) {
      const {
        site: fe,
        prefix: Ee,
        name: Ne
      } = fB[ee], {
        stage: Qe,
        error: Fe
      } = Pe;
      return yM({
        kind: ee,
        code: "decode" === Qe ? null === Fe ? `${Ee}-decode` : `${Ee}-trap` : Fe instanceof Je.f ? `${Ee}-${Fe.status}` : `${Ee}-network`,
        site: fe,
        fatal: !1,
        message: "decode" === Qe ? `${Ne} did not decode` : `${Ne} could not load`,
        details: {
          url: Me,
          wasmBuild: Be.wasm,
          clientVersion: Be.client
        },
        error: Fe
      })
    }
    const NB = "staleBuild";

    function QB(ee, Me, Pe) {
      const Be = {
          failedSite: ee.site,
          url: ee.url,
          from: ee.from,
          sameBuild: String(ee.from === Me),
          reloadMs: String(Math.max(0, Date.now() - ee.at)),
          wasmBuild: Pe.wasm,
          clientVersion: Pe.client
        },
        fe = `reloaded into a newer build after ${ee.site} failed to load: ${ee.error}`;
      return yM({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: NB,
        fatal: !1,
        message: fe,
        details: Be
      })
    }
  },
  38703: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      d: () => fe,
      h: () => Ne,
      k: () => Fe
    });
    var Be = Pe(5949);
    const fe = 3e4,
      Ee = 900;

    function Ne(ee, Me) {
      const Pe = null === ee ? 0 : Me - ee;
      return Pe <= Ee ? Pe : 0
    }
    class Qe {
      constructor(ee) {
        this.BK = ee, this.waitedMs = 0, this.lastMs = null
      }
      frame(ee, Me) {
        return !!Me || (this.waitedMs += Ne(this.lastMs, ee), this.lastMs = ee, !(this.waitedMs < fe) && (this.BK(), !0))
      }
    }

    function Fe(ee, Me) {
      return 0 === (ee & Be.U.ChunkRequested) ? "no_chunk_request" : 0 === (ee & Be.U.ChunkStored) ? "chunk_not_stored" : 0 === (ee & Be.U.MeshLanded) ? "not_meshed" : null === Me ? "no_frame_drawn" : 0 === Me.terrainParts ? "no_terrain_parts" : Me.terrainCompiling > 0 ? "terrain_compiling" : Me.terrainOpaque + Me.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  38699: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      d: () => Ne,
      f: () => Ue
    });
    var Be = Pe(207),
      fe = Pe(38703);
    const Ee = ["view", "startup", "skipped"];

    function Ne(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
      return 0 === ee.clientWidth || 0 === ee.clientHeight || 0 === Me.width || 0 === Me.height
    }

    function Qe(ee) {
      if (null === ee) return "none";
      const [Me, Pe, Be, fe] = ee, Ee = [
        ["link", Me],
        ["terrain", Pe],
        ["Gg", Be],
        ["other", fe]
      ];
      let Ne = "none",
        Qe = 0;
      for (const [Fe, ge] of Ee) ge > Qe && (Ne = Fe, Qe = ge);
      return Ne
    }
    class Fe {
      constructor(ee) {
        this.gap = ee, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(ee, Me) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = ee, Me || this.pageShown(ee))
      }
      pageShown(ee) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = ee, this.gap.restart(ee))
      }
      animationFrame(ee, Me, Pe) {
        !this.open || null === this.visibleFromMs || ee <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Me ? this.gap.paced() : "skipped" === Me ? this.undrawn.skipped++ : "none" === Me && this.undrawn[Pe ? "startup" : "view"]++)
      }
      frame(ee) {
        this.open && (this.drawnMs += (0, fe.h)(this.lastFrameMs, ee), this.lastFrameMs = ee, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(ee, Me) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const Pe = null === this.visibleFromMs ? null : this.gap.words(!1, Me);
        return this.gap.stop(), {
          end: ee,
          waitedMs: Math.max(Me - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Me - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Pe
        }
      }
    }

    function ge(ee) {
      return ee < 5e3 ? "brief" : ee < 15e3 ? "short" : ee < 6e4 ? "long" : "very_long"
    }

    function Ue(ee, Me) {
      var Pe, fe;
      const Ne = [...null === ee.page ? [] : ee.page.split(" "), ...Ee.filter((Me => ee.undrawn[Me] > 0)).map((ee => `undrawn:${ee}`)), ...Me.canvasEmpty ? ["canvas:empty"] : []],
        Fe = [
          ["", `first view unshown, ${Me.cause}, ended ${ee.end}`],
          [", ", 0 === ee.visibleMs ? "visible none" : `visible ${ge(ee.visibleMs)}`],
          [", ", 0 === ee.frames ? "no frames" : `drew ${ge(ee.drawnMs)}`], ...Ne.map(((ee, Me) => [0 === Me ? ", " : " ", ee])), [", ", `waited ${ge(ee.waitedMs)}`],
          [", ", Me.bound ? "bound" : "unbound"], ...Me.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Me.startupLoaded ? "startup in" : "startup out"],
          [", ", Me.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${Qe(Me.wait)}${(null!==(Pe=null===(fe=Me.wait)||void 0===fe?void 0:fe[4])&&void 0!==Pe?Pe:0)>0?" gapped":""}`]
        ];
      let Ue = "";
      for (const [Ee, Qe] of Fe) {
        const ee = Ue + Ee + Qe;
        if (ee.length > Be.hb) break;
        Ue = ee
      }
      return Ue
    }
  },
  38712: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be,
      d: () => Re,
      e: () => me,
      g: () => Oe,
      i: () => ke,
      j: () => ie,
      k: () => Ue,
      o: () => Ke,
      s: () => de
    });
    class Be extends Error {
      constructor(ee) {
        super(`the join's code did not load: ${ee instanceof Error?ee.message:String(ee)}`, {
          cause: ee
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === ee || void 0 === ee ? void 0 : ee.request
      }
    }
    let fe = null,
      Ee = null,
      Ne = null;
    const Qe = [];
    let Fe = null;

    function ge(ee, Me) {
      try {
        ee(Me)
      } catch (Pe) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Pe)
      }
    }

    function Ue() {
      return Fe
    }

    function Ke(ee) {
      Qe.push(ee), null !== Fe && ge(ee, Fe)
    }

    function ke(ee) {
      return fe ??= Promise.all([Pe.e(89), Pe.e(119), Pe.e(92), Pe.e(177), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(256), Pe.e(136), Pe.e(98), Pe.e(319), Pe.e(97), Pe.e(235), Pe.e(53), Pe.e(190), Pe.e(222), Pe.e(224), Pe.e(292), Pe.e(137), Pe.e(110), Pe.e(73)]).then((() => Pe(44674))).then((Me => {
        Me.loadAudio(ee), Fe = Me;
        for (const ee of Qe) ge(ee, Me);
        return Me
      })).catch((ee => {
        throw fe = null, ee
      })), fe
    }
    async function ie(ee, Me) {
      try {
        const Pe = await ke(ee);
        await Pe.loadClientGame(Me)
      } catch (Pe) {
        throw new Be(Pe)
      }
    }

    function de(ee, Me) {
      Ee = {
        running: ee,
        shell: Me
      }
    }

    function me() {
      return Ne
    }
    async function Oe(ee) {
      const Me = Ee;
      if ((null === Me || void 0 === Me ? void 0 : Me.running) !== ee) throw new Error("the core's session has ended");
      const Pe = await ke(Me.shell.audio).catch((ee => {
        throw new Be(ee)
      }));
      if (null !== Ne) return Ne;
      if (Ee !== Me || ee.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Ne = Pe.startGameHost(ee, Me.shell), null === Ne) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Ne
    }

    function Re() {
      null !== Ne && (null !== Fe ? Fe.endGameHost(Ne) : Ne.closeGame()), Ne = null, Ee = null
    }
  },
  38575: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    const Be = {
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
  38719: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ge,
      e: () => Ee,
      f: () => Ne,
      h: () => fe,
      j: () => ie,
      m: () => Ue,
      o: () => Fe,
      r: () => ke,
      v: () => Ke,
      w: () => Qe
    });
    var Be = Pe(2134);
    const fe = new Uint8Array([12]),
      Ee = 2e3,
      Ne = 257;

    function Qe(ee) {
      const Me = new Uint8Array(4);
      return new DataView(Me.buffer).setUint32(0, ee, !0), Me
    }
    class Fe extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class ge extends Error {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(ee), this.stage = Me, this.code = Pe, this.serverText = Be, this.socketOpened = fe, this.name = "JoinError"
      }
    }
    class Ue extends Error {
      constructor(ee) {
        super(ee), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Ke extends Error {
      constructor(ee) {
        super((0, Be.e)(ee), {
          cause: ee
        }), this.name = "TrafficCheckError"
      }
    }
    class ke extends Error {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(ee, {
          cause: Pe
        }), this.networkLost = Me, this.httpStatus = Be, this.name = "SeatRequestError"
      }
    }
    class ie extends Error {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(ee), this.code = Me, this.serverText = Pe, this.name = "MatchmakeError"
      }
    }
  },
  38722: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ie,
      d: () => ke,
      f: () => de
    });
    var Be = Pe(3847),
      fe = Pe(2674),
      Ee = Pe(38730),
      Ne = Pe(7661),
      Qe = Pe(38733),
      Fe = Pe(38719),
      ge = Pe(38742);
    const Ue = "seat reservation expired.",
      Ke = "early_leave";

    function ke(ee) {
      if (ee instanceof Ne.i) return "expected";
      if (ee instanceof Fe.r) return ee.networkLost ? "expected" : "unrecognised";
      if (ee instanceof Fe.c) {
        if ("closed" === ee.stage && (0 === ee.code || (0, fe.d)(ee.code))) return "expected";
        if ("roomError" === ee.stage && (ee.serverText === Ue || ee.serverText === Ke)) return "expected"
      }
      return ee instanceof Fe.c || ee instanceof Fe.j ? null === (0, Qe.f)(ee.code).name ? "unrecognised" : "known" : (0, Be.i)(ee) ? "expected" : ee instanceof Fe.v || ee instanceof ge.b ? "known" : "unrecognised"
    }

    function ie(ee) {
      return ee instanceof Ne.i ? "timedOut" : "expected" !== ke(ee) || (0, Be.i)(ee) || ee instanceof Fe.c && 1001 === ee.code ? void 0 : "failed"
    }

    function de(ee) {
      return ee instanceof Fe.c && "attach" !== ee.stage ? (0, Ee.e)(ee, "closed" !== ee.stage || ee.socketOpened ? "socket" : "socket_unopened") : ee instanceof Fe.r ? {
        at: "seat_lost",
        code: ee.httpStatus
      } : ee instanceof Fe.j || ee instanceof Ne.i ? (0, Ee.e)(ee, ee instanceof Ne.i ? ee.leg : "seat") : void 0
    }
  },
  38748: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Fe,
      e: () => ge,
      g: () => ie,
      k: () => Ke
    });
    var Be = Pe(2614),
      fe = Pe(5944),
      Ee = Pe(38757),
      Ne = Pe(38759),
      Qe = Pe(38361);
    const Fe = 395,
      ge = 2147483648,
      Ue = new Uint8Array(0);
    class Ke extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class ke extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class ie {
      constructor(ee, Me, Pe) {
        var Be, fe, Ne, Qe;
        let Fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = ee, this.build = Me, this.onFailure = Pe, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.hU = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (Be = Fe.fetchFile) && void 0 !== Be ? Be : ee => (0, Ee.j)(ee), this.onWritten = null !== (fe = Fe.onWritten) && void 0 !== fe ? fe : null, this.onTaken = null !== (Ne = Fe.onTaken) && void 0 !== Ne ? Ne : null, this.onPackFileFailed = null !== (Qe = Fe.onPackFileFailed) && void 0 !== Qe ? Qe : null, this.startupLeft = new Set(ee.startup);
        for (const Ee of ee.startup) this.request(Ee)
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
      drawnUrl(ee) {
        return this.drawn.get(ee)
      }
      request(ee) {
        const Me = this.pending.get(ee);
        if (!0 === (null === Me || void 0 === Me ? void 0 : Me.ask)) return;
        const Pe = this.kK(ee, !0);
        Pe.recheck = void 0 !== Me;
        const Be = this.drawn.get(ee);
        if (void 0 !== Be) return Pe.Gg = !0, Pe.recheck = !0, void this.fetch(ee, Pe, Be);
        this.fetchWanted(ee, Pe)
      }
      async refresh() {
        const ee = ++this.refreshes,
          Me = new Set;
        for (const Ne of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const ee of Ne) 0 === (ee & Ee.g) && Me.add(ee);
        const Pe = [...Me];
        let Be;
        try {
          Be = await Promise.all(Pe.map((ee => this.wanted(ee))))
        } catch {
          return null
        }
        if (ee !== this.refreshes) return null;
        const fe = {
          resent: 0,
          refetched: 0,
          delivered: Pe.filter((ee => this.drawn.has(ee))).length
        };
        return Pe.forEach(((ee, Me) => {
          const {
            url: Pe,
            inPlaceOf: Ee
          } = Be[Me], Ne = this.pending.get(ee);
          if (void 0 !== Ne) {
            if (Ne.Gg || void 0 === Ne.url) return void(Ne.recheck = !0);
            if (Ne.url === Pe) return;
            fe.refetched++;
            const Me = this.kK(ee, Ne.ask);
            return Me.recheck = Ne.recheck, void this.fetch(ee, Me, Pe, Ee)
          }
          const Qe = this.written.get(ee);
          void 0 === Qe ? this.drawn.get(ee) !== (null !== Pe && void 0 !== Pe ? Pe : void 0) && (fe.resent++, this.fetch(ee, this.kK(ee, !1), Pe, Ee)) : Qe.url !== (null !== Pe && void 0 !== Pe ? Pe : "") && (Qe.attempt.recheck = !0)
        })), fe
      }
      taken(ee, Me) {
        const Pe = new Set,
          Be = new Set;
        for (const fe of Array.from(Me)) 0 === (fe & ge) ? Pe.add(fe) : Be.add((fe & ~ge) >>> 0);
        for (const [fe, Ee] of this.written) Ee.seq > ee || (this.written.delete(fe), Pe.has(Ee.seq) ? this.refusedFile(fe, Ee) : this.takenFile(fe, Ee, !Ee.empty && !Be.has(Ee.seq)))
      }
      takenFile(ee, Me, Pe) {
        const {
          attempt: Be
        } = Me;
        if (Pe) {
          var fe;
          this.drawn.set(ee, Me.url), this.undrawn.delete(ee), void 0 !== Be.inPlaceOf ? this.refusedPack.set(ee, Be.inPlaceOf) : Be.Gg || this.refusedPack.delete(ee), null === (fe = this.onTaken) || void 0 === fe || fe.call(this, ee, !0);
          const Pe = this.pending.get(ee);
          if (!0 === (null === Pe || void 0 === Pe ? void 0 : Pe.Gg) && Pe.url !== Me.url) {
            const Pe = this.kK(ee, !0);
            Pe.Gg = !0, Pe.recheck = !0, this.fetch(ee, Pe, Me.url)
          }
        } else {
          var Ee;
          this.drawn.has(ee) || this.undrawn.add(ee), null === (Ee = this.onTaken) || void 0 === Ee || Ee.call(this, ee, !1)
        }
        Be.recheck && this.resendIfChanged(ee)
      }
      refusedFile(ee, Me) {
        var Pe, Be;
        if (null === (Pe = this.onTaken) || void 0 === Pe || Pe.call(this, ee, !1), this.refusedPack.set(ee, Me.url), this.pending.has(ee)) return void(null === (Be = this.onPackFileFailed) || void 0 === Be || Be.call(this, ee, de(Me.url)));
        const fe = this.kK(ee, Me.attempt.ask);
        fe.recheck = Me.attempt.recheck, this.afterRefusal(ee, fe, Me.url)
      }
      async afterRefusal(ee, Me, Pe) {
        var Be;
        let fe;
        try {
          fe = await this.wanted(ee)
        } catch (Ee) {
          return void(this.pending.get(ee) === Me && this.giveUp(ee, Me, Pe, Ee))
        }
        this.pending.get(ee) === Me && (fe.inPlaceOf !== Pe ? Me.ask || (null !== (Be = fe.url) && void 0 !== Be ? Be : void 0) !== this.drawn.get(ee) ? this.fetch(ee, Me, fe.url, fe.inPlaceOf) : this.pending.delete(ee) : this.fallBack(ee, Me, Pe, de(Pe)))
      }
      kK(ee, Me) {
        const Pe = {
          url: void 0,
          ask: Me,
          Gg: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(ee, Pe);
        for (let Be = this.ready.length - 1; Be >= 0; Be--) this.ready[Be].file === ee && this.ready.splice(Be, 1);
        return Pe
      }
      async wanted(ee) {
        const Me = await this.files.url(ee);
        return null !== Me && this.refusedPack.get(ee) === Me ? {
          url: await this.files.shippedUrl(ee),
          inPlaceOf: Me
        } : {
          url: Me,
          inPlaceOf: void 0
        }
      }
      fetchWanted(ee, Me) {
        const Pe = this.files.url(ee);
        Pe instanceof Promise ? Pe.then((Pe => {
          this.fetchFound(ee, Me, Pe)
        }), (Pe => {
          this.pending.get(ee) === Me && this.giveUp(ee, Me, "", Pe)
        })) : this.fetchFound(ee, Me, Pe)
      }
      fetchFound(ee, Me, Pe) {
        null !== Pe && this.refusedPack.get(ee) === Pe ? Promise.resolve(this.files.shippedUrl(ee)).then((Be => {
          this.fetch(ee, Me, Be, Pe)
        }), (Be => {
          this.pending.get(ee) === Me && this.giveUp(ee, Me, Pe, Be)
        })) : this.fetch(ee, Me, Pe)
      }
      fetch(ee, Me, Pe, Be) {
        this.pending.get(ee) === Me && (Me.url = Pe, Me.inPlaceOf = Be, null !== Pe ? this.load(ee, Me, Pe) : this.buildFile(ee, Me, "", Ue))
      }
      load(ee, Me, Pe) {
        const Be = this.hU.get(ee);
        (null === Be || void 0 === Be ? void 0 : Be.url) !== Pe ? this.fetchFile(Pe).then((Be => {
          var fe, Ee;
          this.pending.get(ee) === Me && (this.keptTotal += Be.byteLength - (null !== (fe = null === (Ee = this.hU.get(ee)) || void 0 === Ee ? void 0 : Ee.glb.byteLength) && void 0 !== fe ? fe : 0), this.hU.set(ee, {
            url: Pe,
            glb: Be
          }), this.buildFile(ee, Me, Pe, Be))
        }), (Be => {
          this.pending.get(ee) === Me && this.fallBack(ee, Me, Pe, Be)
        })) : this.buildFile(ee, Me, Pe, Be.glb)
      }
      buildFile(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ne = Be.byteLength > 0 && (0, Ee.k)(Pe) ? (ee | Ee.e) >>> 0 : ee;
        this.queueRecord(ee, Me, Pe, Be, this.build(Ne, Be), fe)
      }
      queueRecord(ee, Me, Pe, Be, Ee, Qe) {
        Ee.then((Ee => {
          if (this.pending.get(ee) !== Me) return;
          if (fe.p + (0, fe.ne)(Ee.byteLength) > fe.Ac) return void this.ringRefused(ee, Me, Pe, new Ke(`${me(Pe)}'s record is ${Ee.byteLength-Ne.e} bytes, past the cmd ring's ${fe.Ac}`), Qe);
          const Fe = {
            file: ee,
            url: Pe,
            payload: Ee,
            glb: Be,
            attempt: Me
          };
          Qe ? this.ready.unshift(Fe) : this.ready.push(Fe)
        }))
      }
      async fallBack(ee, Me, Pe, Be) {
        var fe;
        let Ee = null,
          Ne = Be;
        try {
          Ee = await this.files.shippedUrl(ee)
        } catch (Qe) {
          Ne = Qe
        }
        this.pending.get(ee) === Me && (null !== Ee && Ee !== Pe ? (null === (fe = this.onPackFileFailed) || void 0 === fe || fe.call(this, ee, Be), Me.ask || this.drawn.get(ee) !== Ee ? (Me.url = Ee, Me.inPlaceOf = Pe, this.load(ee, Me, Ee)) : this.pending.delete(ee)) : this.giveUp(ee, Me, Pe, Ne))
      }
      ringRefused(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Ee.k)(Pe) ? this.fallBack(ee, Me, Pe, Be): this.giveUp(ee, Me, Pe, Be, fe)
      }
      giveUp(ee, Me, Pe, fe) {
        let Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: ee,
          url: me(Pe),
          error: fe,
          startup: this.startupLeft.has(ee)
        }), Me.ask || !this.drawn.has(ee) ? (0, Be.J)(fe) ? this.queueRecord(ee, Me, Pe, Ue, Promise.resolve((0, Ne.l)(ee, (0, Qe.k)(fe))), Ee) : this.buildFile(ee, Me, Pe, Ue, Ee) : this.pending.delete(ee)
      }
      async resendIfChanged(ee) {
        var Me;
        if (0 !== (ee & Ee.g)) return;
        let Pe;
        try {
          Pe = await this.wanted(ee)
        } catch {
          return
        }(null !== (Me = Pe.url) && void 0 !== Me ? Me : void 0) === this.drawn.get(ee) || this.pending.has(ee) || this.written.has(ee) || this.fetch(ee, this.kK(ee, !1), Pe.url, Pe.inPlaceOf)
      }
      drain(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === ee) return;
        let Pe = 0,
          Be = 0;
        for (; Be < this.ready.length && Pe < 262144;) {
          const Qe = this.ready[Be];
          if (this.written.has(Qe.file)) {
            Be++;
            continue
          }
          const Ue = this.nextSeq;
          new DataView(Qe.payload.buffer, Qe.payload.byteOffset, Qe.payload.byteLength).setUint32(Ne.g, Ue, !0);
          const ke = Qe.attempt.Gg && Qe.glb.byteLength > 0 && this.drawn.get(Qe.file) === Qe.url;
          if (ee(Fe, ke ? 1 : 0, Qe.payload)) {
            if (this.nextSeq = Ue >= ge - 1 ? 1 : Ue + 1, this.ready.splice(Be, 1), Pe += Qe.payload.byteLength, this.pending.delete(Qe.file), this.startupLeft.delete(Qe.file), this.written.set(Qe.file, {
                seq: Ue,
                url: Qe.url,
                empty: 0 === Qe.glb.byteLength,
                attempt: Qe.attempt
              }), Qe.glb.byteLength > 0) try {
              var fe;
              null === (fe = this.onWritten) || void 0 === fe || fe.call(this, Qe.file, Qe.glb)
            } catch (Ee) {
              console.warn("ModelFeed: reading the file's images failed", Ee)
            }
          } else {
            if (null === Me || 0 === Qe.glb.byteLength || Me(Qe.payload.byteLength)) return;
            this.ready.splice(Be, 1);
            const ee = new Ke(`${me(Qe.url)}'s record is ${Qe.payload.byteLength-Ne.e} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Qe.file, Qe.attempt, Qe.url, ee, !0)
          }
        }
      }
    }

    function de(ee) {
      return new ke(`presentation refused ${me(ee)}`)
    }

    function me(ee) {
      return ee.startsWith("data:") ? `${ee.slice(0,Math.min(Math.max(ee.indexOf(","),5),64))},...` : ee
    }
  },
  38757: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Ee,
      j: () => Ue,
      k: () => Qe,
      o: () => ge,
      q: () => Fe
    });
    var Be = Pe(2614),
      fe = Pe(4656);
    const Ee = 2147483648,
      Ne = 1073741824;

    function Qe(ee) {
      return ee.startsWith("data:")
    }

    function Fe(ee) {
      let {
        onTableFailed: Me,
        packUrl: Pe
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Be = ge();
      Be.catch((ee => {
        null === Me || void 0 === Me || Me(ee)
      }));
      const fe = async Me => (await Be).fileUrl((Me & ~Ee) >>> 0, ee);
      return {
        startup: [],
        url: async ee => {
          if (Pe && 0 === (ee & Ee)) {
            const Me = await Be,
              fe = Me.filePackName(ee),
              Ee = null === fe || "lifeform" === Me.fileSource(ee) ? null : Pe(fe);
            if (null !== Ee) return Ee
          }
          return fe(ee)
        },
        shippedUrl: fe
      }
    }

    function ge() {
      return Pe.e(53).then((() => Pe(44680)))
    }
    async function Ue(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return ee.startsWith("data:") ? (0, fe.c)(ee.slice(ee.indexOf(",") + 1), Me) : (0, Be.C)(ee, {
        spare: Me
      })
    }
  },
  38759: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => ge,
      j: () => de,
      l: () => ke,
      n: () => Ke,
      r: () => ie
    });
    const Be = 826427981,
      fe = 1,
      Ee = 2,
      Ne = 44,
      Qe = 58,
      Fe = 8,
      ge = 4;

    function Ue(ee, Me, Pe) {
      const fe = (new TextEncoder).encode(Pe),
        Ee = Fe + 4 * (Me.length + 2),
        Ne = new Uint8Array(Ee + (fe.byteLength + 3 & -4)),
        Qe = new DataView(Ne.buffer);
      return Qe.setUint32(0, ee, !0), Qe.setUint32(Fe, Be, !0), Me.forEach(((ee, Me) => {
        Qe.setUint32(Fe + 4 * (Me + 1), ee, !0)
      })), Qe.setUint32(Ee - 4, fe.byteLength, !0), Ne.set(fe, Ee), Ne
    }

    function Ke(ee, Me) {
      return Ue(ee, [Ee], Me)
    }

    function ke(ee, Me) {
      return Ue(ee, [fe, Qe], Me)
    }

    function ie(ee, Me) {
      return Ue(ee, [fe, Ne], Me)
    }

    function de(ee) {
      const Me = Fe;
      if (ee.byteLength < Me + 12) return !1;
      const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
      return Pe.getUint32(Me, !0) === Be && Pe.getUint32(Me + 4, !0) === fe && Pe.getUint32(Me + 8, !0) === Ne
    }
  },
  38577: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ue,
      l: () => Ne,
      p: () => Fe
    });
    var Be = Pe(38361);
    class fe extends Error {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${ee}: the module trapped${Pe?" in an earlier call":""}: ${String(Me)}`, {
          cause: Me
        }), this.site = ee, this.trap = Me, this.earlier = Pe, this.name = "ModuleTrapError", Me instanceof Error && void 0 !== Me.stack && (this.stack = `${this.name}: ${this.message}\n${Me.stack}`)
      }
    }
    const Ee = new WeakMap;

    function Ne(ee) {
      return Ee.has(ee)
    }

    function Qe(ee, Me) {
      Ee.has(ee) || Ee.set(ee, Me)
    }

    function Fe(ee, Me) {
      return !!(0, Be.i)(Me) && (Qe(ee, Me), !0)
    }
    const ge = [
      ["error", ee => ee.error],
      ["unhandledrejection", ee => ee.reason]
    ];

    function Ue(ee, Me, Pe) {
      let Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Ee.has(ee) ? Promise.reject(new fe(Me, Ee.get(ee), !0)) : new Promise(((Ee, Fe) => {
        const Ue = Pe => {
            Qe(ee, Pe), ie(), Fe(new fe(Me, Pe))
          },
          Ke = ee => {
            ee instanceof WebAssembly.RuntimeError ? Ue(ee) : (ie(), Fe(ee))
          },
          ke = ge.map((ee => {
            let [Me, Pe] = ee;
            return [Me, ee => {
              const Me = Pe(ee);
              (0, Be.i)(Me) && Ue(Me)
            }]
          })),
          ie = () => {
            for (const [ee, Me] of ke) null === Ne || void 0 === Ne || Ne.removeEventListener(ee, Me)
          };
        for (const [ee, Me] of ke) null === Ne || void 0 === Ne || Ne.addEventListener(ee, Me);
        let de;
        try {
          de = Pe()
        } catch (me) {
          return void Ke(me)
        }
        de.then((ee => {
          ie(), Ee(ee)
        }), Ke)
      }))
    }
  },
  38569: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Le,
      e: () => Ge,
      h: () => he,
      i: () => ce,
      m: () => le,
      p: () => ye,
      q: () => Je,
      s: () => Ye,
      v: () => xe,
      y: () => fM,
      z: () => BM,
      C: () => pe,
      D: () => Ce,
      G: () => qe,
      I: () => EM,
      K: () => ze,
      M: () => te,
      Q: () => je,
      T: () => He,
      W: () => NM
    });
    var Be = Pe(228),
      fe = Pe(24),
      Ee = Pe(5044),
      Ne = Pe(143),
      Qe = Pe(336),
      Fe = Pe(36),
      ge = Pe(767),
      Ue = Pe(322),
      Ke = Pe(38573),
      ke = Pe(38580),
      ie = Pe(38601),
      de = Pe(282),
      me = Pe(105);
    const Oe = 1,
      Re = 2;

    function ue(ee) {
      return function(ee, Me, Pe, Be) {
        if ("android" === Me && !Pe) return "flush" === Be ? "webgl" === ee ? Oe : void 0 : "pause_compiles" !== Be || "webgl" !== ee && "webgpu" !== ee ? void 0 : Re
      }(ee, (0, me.pageOperatingSystem)(), (0, me.isMobileApp)(), de.c.android_held_frames_v1)
    }
    var Ze = Pe(38630);
    const Se = 1,
      re = new Set(["intel_gen7_8", "intel_gen9"]);

    function Ie(ee) {
      return function(ee, Me, Pe, Be) {
        if ("capped" !== Pe || "webgl" !== ee || "windows" !== Me) return;
        const fe = Be();
        return null !== fe && re.has(fe) ? Se : void 0
      }(ee.backend, (0, me.pageOperatingSystem)(), de.c.khr_warm_links_v1, (() => (0, Ze.e)(ee)))
    }
    var De = Pe(38635),
      be = (Pe(38680), Pe(38781)),
      ve = Pe(38658),
      ne = Pe(38585);
    const Ae = "wasmJoinBuild";
    let ae = null,
      oe = null,
      we = null;

    function Je(ee) {
      we = ee
    }
    let Xe = !1;

    function le() {
      Xe = !0
    }

    function Ge() {
      return Xe
    }
    let Ve = !1;

    function ye() {
      Ve = !0
    }

    function Le() {
      return Ve
    }

    function Ce() {
      return we
    }
    let We = null;

    function Ye(ee) {
      We = ee, (0, Qe.e)(ee), ge.d.noteOpened()
    }
    const Te = "wasmClientRenderLost";

    function xe() {
      Fe.l.setItem(Te, !0)
    }

    function He() {
      return !0 === Fe.l.getItem(Te)
    }

    function qe() {
      return We
    }

    function ze() {
      if (null === ae) {
        Fe.k.removeItem("wasmLastPick"), Fe.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Qe.l)(), ae = (0, Ue.l)().then((() => (0, Ke.D)(De.c))).then((ee => (ge.d.notePick(ee), null === ee || (0, Ke.p)(ee) || (oe = be.e[ee.backend], fe.d.followGameGpu("webgpu" === ee.backend ? ee.adapter : null), "webgpu" === ee.backend && (0, ve.h)()), ee)))
      }
      return ae
    }

    function pe() {
      return oe
    }

    function ce(ee) {
      return ee ? ee.load() : Promise.resolve().then((function() {
        var ee = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ee.code = "MODULE_NOT_FOUND", ee
      })).then((ee => ee.bloxdWasmClient))
    }

    function je(ee) {
      Fe.k.setItem(Ae, ee)
    }

    function se(ee, Me) {
      const Pe = Fe.k.getItem(Ae);
      return null === Pe ? function(ee) {
        if (void 0 !== (0, Be.c)(ee, "webgpu") && (0, Ke.z)()) return "webgpu";
        return !1 === (0, Ne.w)() ? "webgl1" : "webgl"
      }(ee) : "none" === Pe ? null : "string" === typeof Pe && void 0 !== (0, Be.c)(ee, Pe) ? Pe : (Me && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Pe)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function he() {
      if (null === De.c) return ce(null);
      const ee = se(De.c, !0);
      return null === ee ? null : De.c[ee]()
    }

    function te() {
      null === ae && null !== De.c && "webgl" === se(De.c, !1) && (0, ne.c)()
    }
    let eM = null,
      MM = null,
      PM = null;

    function BM() {
      return eM ??= ze().then((async ee => {
        const Me = null !== ee && !(0, Ke.p)(ee),
          Pe = {
            indirectHangs: Me && await (0, Ke.M)(ee, window.location.search),
            storagePullBreaks: Me && (0, Ke.W)(ee, window.location.search),
            splitPassBreaks: Me && (0, Ke.S)(ee, window.location.search),
            earlySky: Me && (0, Ke.I)(ee, window.location.search),
            instancedTerrain: Me ? (0, Ke.N)(ee, window.location.search) : null,
            cellLight: Me && await (0, Ee.i)("cellLight"),
            framesAhead: (0, Ke.k)(window.location.search, Me ? ee : null),
            webGpuRestores: !Me || (0, Ke._)(ee, (0, ie.b)()),
            bufferCopiesCrash: Me && (0, Ke.H)(ee, window.location.search),
            firstVertex: Me ? (0, ke.h)(ee.backend, window.location.search) : void 0,
            khrWarmLinks: Me ? Ie(ee) : void 0,
            heldFrames: Me ? ue(ee.backend) : void 0
          };
        return MM = Pe.indirectHangs, PM = !Pe.webGpuRestores, Pe
      })), eM
    }

    function fM() {
      return MM
    }

    function EM() {
      return PM
    }
    async function NM() {
      const ee = null === ae ? null : await ae;
      return null !== ee && (0, Ke.p)(ee) && (ae = null, eM = null, MM = null, PM = null), ze()
    }
  },
  38580: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      h: () => Ee
    });
    var Be = Pe(270);
    const fe = "provokingVertex";

    function Ee(ee, Me) {
      if ("webgl" !== ee) return;
      const Pe = new URLSearchParams(Me).get(fe);
      return "first" === Pe || "last" !== Pe && null
    }
    const Ne = new WeakSet;

    function Qe(ee, Me) {
      var Pe, fe;
      let Ee = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Pe = null === (fe = globalThis.navigator) || void 0 === fe ? void 0 : fe.userAgent) && void 0 !== Pe ? Pe : "";
      try {
        !1 === Me || Ne.has(ee) || (Ne.add(ee), ee.addEventListener("webglcontextrestored", (() => {
          Qe(ee, Me, Ee)
        })));
        const Pe = ee.getContext("webgl2");
        if (null === Pe || Pe.isContextLost()) return !1;
        if (!(null !== Me && void 0 !== Me ? Me : function(ee, Me) {
            var Pe, fe;
            const Ee = ee.getExtension("WEBGL_debug_renderer_info");
            if (null === Ee) return !1;
            return function(ee, Me, Pe) {
              return Pe.includes("Windows") && "adreno_6" === (0, Be.e)(ee, Me)
            }(String(null !== (Pe = ee.getParameter(Ee.UNMASKED_VENDOR_WEBGL)) && void 0 !== Pe ? Pe : ""), String(null !== (fe = ee.getParameter(Ee.UNMASKED_RENDERER_WEBGL)) && void 0 !== fe ? fe : ""), Me)
          }(Pe, Ee))) return !1;
        const fe = Pe.getExtension("WEBGL_provoking_vertex");
        return null !== fe && (fe.provokingVertexWEBGL(fe.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Fe) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Fe), !1
      }
    }
  },
  38592: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      f: () => Qe,
      i: () => Ue,
      m: () => Ne
    });
    var Be = Pe(347),
      fe = Pe(678);
    let Ee;

    function Ne(ee) {
      var Me;
      const Pe = Ee;
      return Ee = void 0, null !== (Me = Fe(ee)) && void 0 !== Me ? Me : Pe
    }

    function Qe(ee) {
      try {
        const Me = Fe(ee);
        void 0 !== Me && (Ee = Me, (0, fe.f)((0, Be.r)(Me.reason, Me.message)))
      } catch (Me) {
        console.warn("Couldn't keep the WebGPU loss's cause", Me)
      }
    }

    function Fe(ee) {
      var Me;
      const Pe = null === ee || void 0 === ee || null === (Me = ee.zEe) || void 0 === Me ? void 0 : Me.call(ee),
        Be = null === ee || void 0 === ee ? void 0 : ee.qEe();
      if (void 0 === Be) return;
      const fe = new Error(Be);
      return void 0 !== Pe && (fe.reason = Pe), fe
    }

    function ge(ee) {
      return ee instanceof Error ? ee : void 0
    }

    function Ue(ee, Me) {
      return "lost" !== ee && "frames_refused" !== ee ? {} : (0, Be.r)("frames_refused" === ee ? ee : null === Me || void 0 === Me ? void 0 : Me.reason, null === Me || void 0 === Me ? void 0 : Me.message)
    }
  },
  38650: (ee, Me, Pe) => {
    Pe.d(Me, {
      D: () => Xe,
      e: () => Ae,
      i: () => De,
      k: () => Ie,
      o: () => re,
      s: () => ne,
      v: () => Je,
      z: () => we
    });
    var Be = Pe(5949),
      fe = Pe(38658),
      Ee = Pe(35932);
    const Ne = 1,
      Qe = 18,
      Fe = 19,
      ge = 20,
      Ue = 21,
      Ke = 22,
      ke = 23,
      ie = {
        [Ne]: "link",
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
        [Qe]: "retry linked",
        [Fe]: "fallback linked",
        [ge]: "fallback failed",
        [Ue]: "link stalled",
        [Ke]: "link left pending",
        [ke]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function de(ee, Me, Pe) {
      return ee === Qe ? "program retry" : ee === Ne ? "program link" : ee === Ue ? "program link stall" : ee === Ke ? "program link pending" : ee === Fe || ee === ge || ee === ke ? `program ${Me} ${Pe}` : "program"
    }
    const me = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      Oe = {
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
      Re = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      ue = {
        11: "none read after view",
        12: "some read after view"
      },
      Ze = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...ue
      },
      Se = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function re(ee, Me) {
      return ee === Be.m.RenderSerialLinks && void 0 !== ue[Me]
    }

    function Ie(ee, Me) {
      return ee === Be.m.RenderInternal && (Me >>> 8 & 255) === Ke
    }

    function De(ee, Me) {
      return ee === Be.m.RenderSerialLinks && void 0 !== Se[15 & Me]
    }
    const be = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function ve(ee, Me) {
      var Pe;
      return null !== (Pe = ee[Me]) && void 0 !== Pe ? Pe : (0, Ee.e)(Me)
    }

    function ne() {
      return (0, Ee.e)((0, fe.e)())
    }

    function Ae(ee, Me) {
      switch (ee) {
        case Be.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${ve(Oe,Me)}`, instance: String(Me), group: String(ee)
          };
        case Be.m.RenderChunkMeshNotDrawn: {
          const Pe = 0 === (128 & Me) ? "" : " shortage",
            Be = Me >>> 8;
          return {
            words: ` ${ve(Re,127&Me)}${Pe}${0===Be?"":` kind ${(0,Ee.e)(Be)}`}`,
            instance: String(Me),
            group: String(ee)
          }
        }
        case Be.m.RenderInternal: {
          const Pe = ve(me, 255 & Me),
            Be = Me >>> 8 & 255;
          if (0 === Be) return {
            words: ` ${Pe}`,
            instance: String(Me),
            group: String(ee)
          };
          const fe = ve(ie, Be),
            Ne = Me >>> 16;
          return {
            words: ` ${Pe} ${fe} program ${(0,Ee.e)(Ne)}`,
            instance: `${Pe} ${fe} ${Ne}`,
            group: de(Be, fe, Pe),
            gpuDetails: {
              programFailure: fe,
              program: String(Ne)
            }
          }
        }
        case Be.m.RenderSerialLinks: {
          if (De(ee, Me)) {
            const ee = function(ee) {
              const Me = (Me, Pe) => (0, Ee.e)(ee >>> Me & (1 << Pe) - 1),
                Pe = ee >>> 30 & 1 ? " restored" : "";
              return `link census ${Se[15&ee]} linked ${Me(22,8)} failed ${Me(4,6)} retried ${Me(10,6)} fallback ${Me(16,6)}${Pe}`
            }(Me);
            return {
              words: ` ${ee}`,
              instance: String(15 & Me),
              group: "link census",
              gpuDetails: {
                linkCensus: ee
              }
            }
          }
          const Pe = ve(Ze, Me);
          return {
            words: ` ${Pe}`,
            instance: String(Me),
            group: String(ee),
            gpuDetails: {
              serialLinks: Pe
            }
          }
        }
        case Be.m.RenderGlErrorAfterRestore: {
          const Pe = ve(be, 65535 & Me),
            Be = Me >>> 16,
            fe = 65535 !== Be;
          return {
            words: ` ${Pe}${fe?` program ${(0,Ee.e)(Be)}`:""}`,
            instance: String(Me),
            group: String(ee),
            gpuDetails: fe ? {
              glError: Pe,
              program: String(Be)
            } : {
              glError: Pe
            }
          }
        }
        default:
          return null
      }
    }
    const ae = 2,
      oe = new Map;

    function we(ee) {
      let {
        group: Me,
        instance: Pe
      } = ee, Be = oe.get(Me);
      return void 0 === Be && (Be = [], oe.set(Me, Be)), !Be.includes(Pe) && (Be.length >= ae || (Be.push(Pe), !1))
    }

    function Je() {
      return oe.size > 0
    }

    function Xe() {
      oe.clear()
    }
  },
  38635: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => Ee
    });
    var Be = Pe(38640);
    const fe = new WeakSet;
    const Ee = {
        webgpu: async () => (function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ee || fe.has(ee.prototype)) return;
          fe.add(ee.prototype);
          const Me = ee.prototype.requestDevice;
          ee.prototype.requestDevice = function(ee) {
            var Pe;
            const fe = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.requiredLimits) && void 0 !== Pe ? Pe : {},
              Ee = Object.keys(fe).filter((ee => !(ee in this.limits)));
            if (0 === Ee.length) return Me.call(this, ee);
            const Ne = Object.fromEntries(Object.entries(fe).filter((ee => {
              let [Me] = ee;
              return Me in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Ee.join(", ")}`), (0, Be.reportDroppedRequiredLimits)(Ee), Me.call(this, {
              ...ee,
              requiredLimits: Ne
            })
          }
        }(), (await Pe.e(8).then((() => Pe(44628)))).bloxdWasmWebgpu),
        webgl: async () => (await Pe.e(6).then((() => Pe(44642)))).bloxdWasmWebgl,
        webgl1: async () => (await Pe.e(7).then((() => Pe(44653)))).bloxdWasmWebgl1
      },
      Ne = async () => (await Pe.e(5).then((() => Pe(44659)))).compileAnimationPackInWasm
  },
  38630: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge
    });
    var Be = Pe(270),
      fe = Pe(105),
      Ee = Pe(143);
    const Ne = new Set(["android", "ios"]);
    let Qe = null;

    function Fe() {
      return Qe ??= function() {
        let ee = null;
        try {
          var Me, Pe, fe;
          const Ne = document.createElement("canvas"),
            Qe = {
              powerPreference: Ee.e
            };
          if (ee = null !== (Me = Ne.getContext("webgl2", Qe)) && void 0 !== Me ? Me : Ne.getContext("webgl", Qe), !ee) return null;
          const Fe = ee.getExtension("WEBGL_debug_renderer_info");
          if (!Fe) return "unknown";
          const ge = String(null !== (Pe = ee.getParameter(Fe.UNMASKED_RENDERER_WEBGL)) && void 0 !== Pe ? Pe : "");
          return "" === ge ? "unknown" : (0, Be.e)(String(null !== (fe = ee.getParameter(Fe.UNMASKED_VENDOR_WEBGL)) && void 0 !== fe ? fe : ""), ge)
        } catch {
          return null
        } finally {
          try {
            var Ne, Qe;
            null === (Ne = ee) || void 0 === Ne || null === (Qe = Ne.getExtension("WEBGL_lose_context")) || void 0 === Qe || Qe.loseContext()
          } catch {}
        }
      }(), Qe
    }

    function ge(ee) {
      const Me = (0, fe.pageOperatingSystem)();
      return null === Me ? null : function(ee, Me, Pe) {
        const fe = "software_adapter" === ee.reason ? null : ee.adapter,
          Ee = null === fe || "" === fe.vendor ? null : (0, Be.c)(fe.vendor, fe.architecture);
        return null !== Ee && "other_intel" !== Ee ? Ee : Ne.has(Me) ? null : Pe()
      }(ee, Me, Fe)
    }
  },
  38742: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ue,
      f: () => Re,
      g: () => Ie
    });
    var Be = Pe(7852),
      fe = Pe(26),
      Ee = Pe(5199),
      Ne = Pe(5949),
      Qe = Pe(7849),
      Fe = Pe(38744);

    function ge(ee, Me) {
      const Pe = (0, Qe.c)(Me.variants);
      return ee.setShaderPack(Pe.variantFlags, Pe.hooks, Pe.moduleCodes, (0, Fe.E)(Me.layers), Fe.k[Me.policy], Me.keepCircleShadows)
    }
    const Ue = 0,
      Ke = 1,
      ke = 2,
      ie = 4,
      de = "shaderPack:failedToCompile",
      me = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      Oe = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function Re(ee, Me, Pe) {
      var Be;
      const fe = null !== (Be = null === ee || void 0 === ee ? void 0 : ee.reason) && void 0 !== Be ? Be : "none";
      return me.has(fe) ? {
        messageKey: Me ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === fe && "override" === (null === ee || void 0 === ee ? void 0 : ee.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: Oe.has(fe) && !Pe ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class ue extends Error {
      constructor(ee) {
        super(`the shader pack can't run in this game: ${ee}`), this.messageKey = ee, this.name = "ShaderPackJoinError"
      }
    }
    const Ze = "strict";
    class Se {
      constructor(ee) {
        this.deps = ee, this.pagePack = void 0, this.loaded = null, this.policy = Ze, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = ee.load().catch((Me => (ee.warn("the shader pack could not load: the game draws without it", Me), {
          status: "none"
        }))).then((ee => (this.loaded = ee, "active" === ee.status && (this.handOverToPreviews(ee), null !== ee.harnessPolicy && (this.policy = ee.harnessPolicy, this.handOver())), ee)))
      }
      async join(ee) {
        this.leave();
        const Me = this.game,
          [Pe, fe] = await Promise.all([this.pagePack, this.policyOf(ee)]);
        if (Me !== this.game || "none" === Pe.status) return null;
        const Ee = "active" === Pe.status ? Pe.pack.variants : Pe.variants,
          Ne = (0, Be.m)(Ee, fe);
        if (Ne && "active" === Pe.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Ne) {
          const ee = this.cantRun(Pe, fe);
          if (null !== ee) return ee
        } else if ("blocked" === Pe.status || null === this.deps.core) return null;
        return this.policy = fe, this.handOver(), Ne && this.refused ? de : (this.joined = !0, this.offInThisGame = !Ne, null)
      }
      async replay(ee) {
        const Me = await this.join(ee);
        null === Me ? this.playable() : this.deps.failInGame(Me)
      }
      cantRun(ee, Me) {
        const {
          core: Pe,
          noWebGpu: Be
        } = this.deps;
        if ("blocked" === ee.status) {
          return "shaderPack:failedUnchecked" === ee.messageKey && null === Pe && Be.noAdapter ? Be.messageKey : ee.messageKey
        }
        return this.refused || this.failedPolicies.has(Me) ? de : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var ee;
        return this.runsInJoinedGame() && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) ? function(ee, Me) {
          const Pe = ee.filter((ee => (0, Be.m)([ee], Me))),
            fe = ee => Pe.some((Me => Me[ee]));
          return {
            sceneDepth: fe("sceneDepth"),
            sunShadow: fe("sunShadow"),
            airShadow: fe("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(de);
          else {
            null !== this.couldntRun ? this.notify(Ee.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [ee, Me] of this.fallbackPolicies) Me.has(this.policy) && this.notifyFallback(ee)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(ee) {
        for (const {
            code: Me,
            detail: Pe
          }
          of ee) {
          if (Me !== Ne.m.RenderShaderPackNotRun) continue;
          const ee = 255 & Pe;
          switch (ee) {
            case Ue:
              this.refused = !0, this.failed();
              break;
            case Ke:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case ke:
            case ie: {
              const Me = ee === ie ? "sky" : "model";
              let Pe = this.fallbackPolicies.get(Me);
              Pe || (Pe = new Set, this.fallbackPolicies.set(Me, Pe)), Pe.add(this.policy), this.playing && this.notifyFallback(Me);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(de) : this.failedWhileJoining = !0)
      }
      fail(ee) {
        this.leave(), this.deps.failInGame(ee)
      }
      notifyFallback(ee) {
        this.notified.has(ee) || (this.notified.add(ee), this.notify(Ee.g[ee].notice))
      }
      notify(ee, Me) {
        const Pe = this.game;
        this.deps.notify(ee, (() => Pe === this.game && this.joined), Me)
      }
      handOver() {
        var ee;
        const {
          core: Me
        } = this.deps;
        null !== Me && "active" === (null === (ee = this.loaded) || void 0 === ee ? void 0 : ee.status) && (ge(Me, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(ee) {
        let {
          pack: Me,
          harnessPolicy: Pe
        } = ee;
        const {
          previews: Be
        } = this.deps;
        null !== Be && ge(Be, {
          ...Me,
          policy: null !== Pe && void 0 !== Pe ? Pe : Ze
        })
      }
      policyOf(ee) {
        return this.deps.policyOf(ee).catch((ee => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", ee), Ze)))
      }
    }
    const re = "wasmShaderPackNotice";

    function Ie(ee, Me, Be, Ne) {
      return Promise.resolve().then((() => Pe(4079))).then((Me => {
        let {
          noteShaderPackPresetRenderer: Pe
        } = Me;
        Pe((() => Promise.resolve(null !== ee)))
      })).catch((ee => {
        Ne("the shader pack preset test could not load", ee)
      })), fe.i.subscribe(re, (ee => {
        let {
          translationKey: Me,
          stillCurrent: Pe,
          reasonKey: Be
        } = ee;
        Pe() && fe.i.cU("chat", (0, Ee.k)(Me, Be))
      })), new Se({
        load: De,
        policyOf: be,
        core: ee,
        previews: Me,
        noWebGpu: Be,
        notify: (ee, Me, Pe) => {
          const Be = {
            translationKey: ee,
            stillCurrent: Me,
            reasonKey: Pe
          };
          fe.i.cU(re, Be, !0)
        },
        failInGame: ee => {
          fe.i.cU(Ee.d, ee)
        },
        warn: Ne
      })
    }
    async function De() {
      const [{
        shaderPackPage: ee,
        harnessShaderPackMode: Me
      }, {
        shaderPackTextures: Be
      }] = await Promise.all([Promise.resolve().then((() => Pe(4050))), Promise.resolve().then((() => Pe(4086)))]), fe = await ee.load();
      return "active" !== fe.status ? fe : {
        status: "active",
        pack: {
          variants: fe.pack.variants,
          layers: Be().layers,
          keepCircleShadows: fe.pack.keepCircleShadows
        },
        harnessPolicy: Me()
      }
    }
    async function be(ee) {
      var Me;
      const [{
        shaderPackPage: Be,
        harnessShaderPackMode: fe
      }, {
        getShaderPackPolicy: Ee
      }] = await Promise.all([Promise.resolve().then((() => Pe(4050))), Pe.e(114).then((() => Pe(53276)))]);
      return await Be.load(), null !== (Me = fe()) && void 0 !== Me ? Me : Ee(ee)
    }
  },
  38765: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      h: () => Oe,
      k: () => Fe,
      l: () => ge,
      m: () => Ue,
      n: () => ke
    });
    var Be = Pe(38433),
      fe = Pe(38769);
    const Ee = "atlas:",
      Ne = 3e4;
    class Qe extends Error {
      constructor(ee, Me) {
        super(`fetching ${ee} answered HTTP ${Me}`), this.url = ee, this.status = Me, this.name = "TerrainTextureFetchError"
      }
    }

    function Fe(ee) {
      if (!ee.startsWith(Ee)) return null;
      const Me = Number(ee.slice(Ee.length));
      return Number.isInteger(Me) && Me >= 0 ? Me : null
    }
    async function ge() {
      const ee = await Pe.e(249).then((() => Pe(36333)));
      return {
        atlasSheets: ee.blockAtlasUrls,
        texture: Me => {
          var Pe, Be, Ee;
          return null !== (Pe = null !== (Be = null !== (Ee = ee.animatedBlockTextures[Me]) && void 0 !== Ee ? Ee : ee.rotatedBlockTextures[Me]) && void 0 !== Be ? Be : fe.d[Me]) && void 0 !== Pe ? Pe : null
        }
      }
    }
    async function Ue(ee) {
      const Me = new AbortController,
        Pe = setTimeout((() => {
          Me.abort(new DOMException(`${ee} took over ${Ne} ms`, "TimeoutError"))
        }), Ne);
      let Be;
      try {
        const Pe = await fetch(ee, {
          signal: Me.signal
        });
        if (!Pe.ok) throw new Qe(ee, Pe.status);
        Be = await Pe.blob()
      } finally {
        clearTimeout(Pe)
      }
      const fe = await createImageBitmap(Be, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return ke(fe)
      } finally {
        fe.close()
      }
    }
    const Ke = 8192;

    function ke(ee) {
      const {
        width: Me,
        height: Pe
      } = ee, fe = Math.max(1, Math.min(Pe, Ke)), Ee = (0, Be.f)(Me, fe, {
        willReadFrequently: !0
      });
      if (!Ee) throw new Error("no 2D context to read the texture back");
      Ee.globalCompositeOperation = "copy";
      const Ne = new Uint8Array(Me * Pe * 4);
      for (let Be = 0; Be < Pe; Be += fe) {
        const Qe = Math.min(fe, Pe - Be);
        Ee.drawImage(ee, 0, Be, Me, Qe, 0, 0, Me, Qe), Ne.set(Ee.getImageData(0, 0, Me, Qe).data, Be * Me * 4)
      }
      return {
        width: Me,
        height: Pe,
        pixels: Ne
      }
    }
    async function ie(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ue;
      const Be = [],
        fe = await Promise.all(ee.map((async ee => {
          var fe, Ne;
          const Qe = null !== (fe = null === (Ne = Me.decoded) || void 0 === Ne ? void 0 : Ne.call(Me, ee)) && void 0 !== fe ? fe : null,
            ge = null === Qe ? function(ee, Me) {
              if (ee.startsWith(Ee)) {
                var Pe;
                const Be = Fe(ee);
                return null === Be ? null : null !== (Pe = Me.atlasSheets[Be]) && void 0 !== Pe ? Pe : null
              }
              return Me.texture(ee)
            }(ee, Me) : null,
            Ue = null !== Qe && void 0 !== Qe ? Qe : null === ge ? null : Pe(ge);
          if (null === Ue) return Be.push({
            name: ee,
            url: ge,
            error: new Error(`no URL for terrain texture ${ee}`)
          }), null;
          try {
            const Me = await Ue;
            if (Me.pixels.byteLength !== Me.width * Me.height * 4) throw new Error(`decoded ${Me.pixels.byteLength} bytes for ${Me.width}x${Me.height} texels`);
            return {
              name: ee,
              texture: Me
            }
          } catch (Ke) {
            return Be.push({
              name: ee,
              url: ge,
              error: Ke
            }), null
          }
        }))),
        Ne = fe.filter((ee => null !== ee)),
        Qe = new Uint32Array(2 * Ne.length);
      Ne.forEach(((ee, Me) => {
        let {
          texture: Pe
        } = ee;
        Qe[2 * Me] = Pe.width, Qe[2 * Me + 1] = Pe.height
      }));
      return {
        handOver: {
          names: Ne.map((ee => {
            let {
              name: Me
            } = ee;
            return Me
          })),
          textures: Ne.map((ee => {
            let {
              texture: Me
            } = ee;
            return Me.pixels
          })),
          sizes: Qe
        },
        failures: Be
      }
    }
    const de = [2e3, 1e4, 3e4, 6e4, 12e4];

    function me() {}
    class Oe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : de,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = ee, this.retryMs = Me, this.keepBelow = Pe, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ge,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Be = ++this.started,
          fe = {
            decode: Pe.decode,
            wholeAtlas: Pe.wholeAtlas
          };
        return this.loadAndHandOver(Me, fe, ee, (() => {
          var ee;
          return Be < this.landed || !1 === (null === (ee = Pe.wanted) || void 0 === ee ? void 0 : ee.call(Pe))
        }), {
          onTaken: (ee, Pe) => {
            this.landed = Be, this.current = {
              mine: Be,
              sources: Me,
              load: fe,
              hU: ee,
              failed: Pe
            }
          }
        })
      }
      restore(ee) {
        var Me;
        const Pe = this.current;
        if (null === Pe) return Promise.resolve(null);
        if ((null === (Me = this.restoring) || void 0 === Me ? void 0 : Me.mine) === Pe.mine) return this.restoring.done;
        const Be = {
          mine: Pe.mine,
          done: this.restoreLanded(Pe, ee).finally((() => {
            this.restoring === Be && (this.restoring = null)
          }))
        };
        return this.restoring = Be, Be.done
      }
      async restoreLanded(ee, Me) {
        const Pe = () => this.landed !== ee.mine,
          {
            hU: Be
          } = ee;
        if (null !== Be) return this.stopped() ? null : this.core.setTerrainTextures(Be.names, Be.textures, Be.sizes);
        let fe = Me;
        for (let Ee = 0;; Ee++) {
          const Me = this.retryMs.at(Ee),
            Be = {
              allOrNothingExcept: void 0 === Me ? void 0 : ee.failed
            },
            Ne = await this.loadAndHandOver(ee.sources, ee.load, fe, Pe, Be);
          if (!1 !== Ne || void 0 === Me || this.stopped()) return Ne;
          if (fe = me, await new Promise((ee => {
              setTimeout(ee, Me)
            })), Pe()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Ee = this.core.terrainTextureNames();
        var Ne;
        if (0 === Ee.length) return null === (Ne = fe.onTaken) || void 0 === Ne || Ne.call(fe, null, new Set), !0;
        let Qe, ge;
        try {
          Qe = await ee(), ge = await ie(Ee, Qe, Me.decode)
        } catch (Oe) {
          return Be() ? null : (Pe({
            name: null,
            url: null,
            error: Oe
          }), !1)
        }
        if (Be() || this.stopped()) return null;
        for (const Fe of ge.failures) Pe(Fe);
        const Ue = fe.allOrNothingExcept;
        if (void 0 !== Ue && ge.failures.some((ee => {
            let {
              name: Me
            } = ee;
            return null === Me || !Ue.has(Me)
          })) || !0 === Me.wholeAtlas && ge.failures.some((ee => {
            let {
              name: Me
            } = ee;
            return null === Me || null !== Fe(Me)
          }))) return !1;
        const {
          handOver: Ke
        } = ge, ke = function(ee) {
          return ee.textures.reduce(((ee, Me) => ee + Me.byteLength), 0)
        }(Ke) < this.keepBelow, de = this.core.setTerrainTextures(Ke.names, Ke.textures, Ke.sizes, ke ? void 0 : () => {
          !async function(ee, Me) {
            await Me;
            for (const {
                buffer: Be
              }
              of ee) {
              const ee = Be;
              var Pe;
              if (!ee.detached) null === (Pe = ee.transfer) || void 0 === Pe || Pe.call(ee, 0)
            }
          }(Ke.textures, Qe.heldUntil)
        });
        if (de) {
          var me;
          const ee = new Set(ge.failures.flatMap((ee => {
            let {
              name: Me
            } = ee;
            return null === Me ? [] : [Me]
          })));
          null === (me = fe.onTaken) || void 0 === me || me.call(fe, ke ? Ke : null, ee)
        }
        return de
      }
    }
  },
  36053: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => ge,
      g: () => Ke,
      j: () => Ue
    });
    var Be = Pe(270),
      fe = Pe(105),
      Ee = Pe(143),
      Ne = Pe(137),
      Qe = Pe(683);
    const Fe = new Set(["mali_bifrost"]);

    function ge() {
      if (Qe.f) return;
      const ee = (0, fe.pageOperatingSystem)();
      if ("android" !== ee && "windows" !== ee || (0, Qe.e)("webgl_default")) return;
      if ("windows" === ee) return ee => "qualcomm" === (0, fe.normaliseGpuVendor)((0, Ne.e)(ee).vendor);
      const Me = (0, Ee.s)(),
        Pe = null === Me ? (0, Be.m)() : (0, Be.e)(Me.vendor, Me.renderer);
      return null !== Pe && Fe.has(Pe) ? ee => (0, Be.j)((0, Ne.e)(ee).vendor, Pe) : void 0
    }

    function Ue(ee, Me) {
      return ee ? () => !0 : Me()
    }
    async function Ke(ee) {
      try {
        const Me = Ue(ee, ge),
          Pe = navigator.gpu;
        if (void 0 === Me || void 0 === Pe) return !1;
        const Be = await (0, Ne.p)(Pe, {
          seed: !1,
          compatibility: Me
        });
        return "string" !== typeof Be && Be.compatibility && !(0, Ne.k)(Be.adapter)
      } catch (Me) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Me), !1
      }
    }
  },
  38658: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      h: () => ge
    });
    var Be = Pe(105),
      fe = Pe(5362);
    const Ee = "webgpuPipeline";

    function Ne(ee) {
      return ee.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Qe = null;

    function Fe() {
      if (null === Qe) try {
        ee = (0, Be.getBrowserName)(), Me = (0, Be.getBrowserVersion)(), Pe = (0, Be.getOperatingSystem)(), fe = (0, Be.getOperatingSystemVersion)(), Qe = `${ee.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Me?"unknown":Ne(Me)}-${Pe}${void 0===fe?"":`_${Ne(fe)}`}`
      } catch (Ee) {
        console.warn("The user agent couldn't be read for its browser code", Ee), Qe = "unknown"
      }
      var ee, Me, Pe, fe;
      return Qe
    }

    function ge() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Me = `WGPU-${Fe()}`,
        Be = (ee, Be) => {
          const {
            reason: Ne,
            message: Qe
          } = Be, Fe = String(Qe);
          if ((0, fe.p)(Ne, Fe)) return;
          const ge = {
            pipeline: null !== ee && void 0 !== ee ? ee : "",
            reason: String(Ne),
            browserMessage: Fe
          };
          Promise.resolve().then((() => Pe(38640))).then((ee => {
            let {
              reportCrash: Pe
            } = ee;
            Pe({
              kind: "coreError",
              code: Me,
              site: Ee,
              fatal: !1,
              message: `${ge.pipeline} ${ge.reason}: ${ge.browserMessage}`,
              details: ge,
              error: Be
            })
          })).catch((ee => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", ee)
          }))
        },
        Ne = ee.createRenderPipelineAsync;
      ee.createRenderPipelineAsync = function(ee) {
        return Ne.call(this, ee).catch((Me => {
          throw Be(ee.label, Me), Me
        }))
      };
      const Qe = ee.createComputePipelineAsync;
      ee.createComputePipelineAsync = function(ee) {
        return Qe.call(this, ee).catch((Me => {
          throw Be(ee.label, Me), Me
        }))
      }
    }
  },
  38585: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      d: () => Fe
    });
    var Be = Pe(143);
    let fe = !1;

    function Ee() {
      let ee = null;
      try {
        return ee = document.createElement("canvas").getContext("webgl2"), null !== ee
      } catch {
        return !1
      } finally {
        try {
          var Me, Pe;
          null === (Me = ee) || void 0 === Me || null === (Pe = Me.getExtension("WEBGL_lose_context")) || void 0 === Pe || Pe.loseContext()
        } catch {}
      }
    }

    function Ne() {
      "hidden" === document.visibilityState && (fe = !1, document.removeEventListener("visibilitychange", Ne))
    }

    function Qe() {
      fe || "visible" !== document.visibilityState || !(0, Be.v)() && !Ee() || (fe = !0, document.addEventListener("visibilitychange", Ne))
    }

    function Fe() {
      return fe || Ee()
    }
  },
  7849: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ae,
      e: () => ae,
      h: () => be,
      l: () => De
    });
    var Be = Pe(7852);
    const fe = 8,
      Ee = 3,
      Ne = 1,
      Qe = 2,
      Fe = 4,
      ge = 8,
      Ue = 16,
      Ke = 32,
      ke = 64,
      ie = 128,
      de = 256,
      me = 512,
      Oe = 1024,
      Re = 2048,
      ue = 16384,
      Ze = 32768,
      Se = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Be.g, Be.e];

    function re(ee) {
      if (!ee) return 0;
      const Me = Se.indexOf(ee);
      if (Me <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
      return Me
    }

    function Ie(ee) {
      if (0 === ee) return null;
      const Me = Se[ee];
      if (void 0 === Me) throw new Error(`${ee} is not a shader pack hook function id`);
      return Me
    }

    function De(ee) {
      const Me = Be.b.length;
      return {
        strict: ee >= Me,
        program: Be.b[ee % Me]
      }
    }

    function be(ee) {
      return Number(ee.strict) * Be.b.length + Be.b.indexOf(ee.program)
    }

    function ve(ee) {
      return "" === ee ? [] : ee.split(" ")
    }

    function ne(ee) {
      if (null === ee) return 0;
      if (ee === Be.g) return de;
      if (ee === Be.e) return me;
      throw new Error(`"${ee}" is not what bloxdSky calls`)
    }

    function Ae(ee) {
      const Me = {
        variantFlags: new Uint16Array(fe),
        hooks: new Uint8Array(fe * Ee),
        moduleCodes: Array(fe).fill(""),
        reads: Array(2 * fe).fill("")
      };
      for (const Pe of ee) {
        const ee = be(Pe.key),
          Be = (ee, Me) => null === Pe.hooks.surface || Pe.reads.fragment.includes(ee) ? 0 : Me;
        Me.variantFlags[ee] = (Pe.sceneDepth ? Ne : 0) | (Pe.movesVertices ? Qe : 0) | (Pe.sunShadow ? Fe : 0) | (Pe.airShadow ? ge : 0) | (Pe.discards ? Ue : 0) | Be("localPosition", Ke) | Be("enchantSpeed", ke) | Be("enchantTier", ie) | ne(Pe.sky) | (Pe.noise ? Oe : 0) | (Pe.stars ? Re : 0) | (Pe.texel ? ue : 0) | (Pe.skyCells ? Ze : 0), Me.hooks[ee * Ee] = re(Pe.hooks.vertex), Me.hooks[ee * Ee + 1] = re(Pe.hooks.surface), Me.hooks[ee * Ee + 2] = re(Pe.hooks.light), Me.moduleCodes[ee] = Pe.moduleCode, Me.reads[2 * ee] = Pe.reads.vertex.join(" "), Me.reads[2 * ee + 1] = Pe.reads.fragment.join(" ")
      }
      return Me
    }

    function ae(ee) {
      const {
        hooks: Me,
        moduleCodes: Pe,
        reads: fe
      } = ee;
      return Array.from(ee.variantFlags, ((ee, Ke) => {
        const ke = Ke * Ee;
        return {
          key: De(Ke),
          hooks: {
            vertex: Ie(Me[ke]),
            surface: Ie(Me[ke + 1]),
            light: Ie(Me[ke + 2])
          },
          moduleCode: Pe[Ke],
          sceneDepth: 0 !== (ee & Ne),
          sunShadow: 0 !== (ee & Fe),
          airShadow: 0 !== (ee & ge),
          movesVertices: 0 !== (ee & Qe),
          discards: 0 !== (ee & Ue),
          sky: 0 !== (ee & de) ? Be.g : 0 !== (ee & me) ? Be.e : null,
          noise: 0 !== (ee & Oe),
          stars: 0 !== (ee & Re),
          texel: 0 !== (ee & ue),
          skyCells: 0 !== (ee & Ze),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Pe[Ke]),
          reads: {
            vertex: ve(fe[2 * Ke]),
            fragment: ve(fe[2 * Ke + 1])
          }
        }
      }))
    }
  },
  38744: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => Fe,
      D: () => Ne,
      E: () => Ze,
      F: () => Oe,
      H: () => Re,
      J: () => ue,
      b: () => fe,
      d: () => Be,
      e: () => me,
      g: () => ie,
      k: () => Se,
      n: () => Ue,
      r: () => Ke,
      t: () => Ee,
      u: () => ge,
      x: () => Qe
    });
    const Be = 3,
      fe = 0,
      Ee = 1,
      Ne = 2,
      Qe = {
        uniform: 3,
        Hk: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Fe = 10,
      ge = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Ue = {
        texture: 14,
        sampler: 15
      },
      Ke = 256,
      ke = "BloxdPackInputs",
      ie = "bloxdPackInputs",
      de = [{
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
      me = 80;

    function Oe() {
      const ee = de.map((ee => {
          let {
            name: Me,
            type: Pe
          } = ee;
          return `    ${Me}: ${Pe},\n`
        })).join(""),
        Me = `@group(${Be})`,
        Pe = Ue;
      return `struct ${ke} {\n${ee}}\n${Me} @binding(${fe}) var<uniform> ${ie}: ${ke};\n${Me} @binding(${Pe.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Me} @binding(${Pe.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Re() {
      const ee = new Uint8Array(Ke * Ke * 4);
      for (let Me = 0; Me < ee.length; Me++) {
        let Pe = Me ^ Me >>> 16;
        Pe = Math.imul(Pe, 2146121005), Pe ^= Pe >>> 15, Pe = Math.imul(Pe, 2221713035), ee[Me] = (Pe ^ Pe >>> 16) >>> 24
      }
      return ee
    }

    function ue(ee, Me) {
      const Pe = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, me),
        [Be, fe, Ee, Ne, Qe, Fe] = de;
      Pe.setFloat32(Be.offset, Me.seconds, !0), Pe.setUint32(fe.offset, Me.lit ? 1 : 0, !0);
      for (let ge = 0; ge < 3; ge++) Pe.setInt32(Ee.offset + 4 * ge, Me.renderOffset[ge], !0), Pe.setFloat32(Ne.offset + 4 * ge, Me.sunDirection[ge], !0), Pe.setFloat32(Qe.offset + 4 * ge, Me.eyePosition[ge], !0), Pe.setFloat32(Fe.offset + 4 * ge, Me.shadowDirection[ge], !0)
    }

    function Ze(ee) {
      const Me = new Uint32Array(Math.max(1, ee.length));
      return ee.forEach(((ee, Pe) => {
        let {
          id: Be,
          rotation: fe
        } = ee;
        Me[Pe] = 65535 & Be | (3 & fe) << 16
      })), Me
    }
    const Se = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7852: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be,
      d: () => Ee,
      e: () => Ne,
      g: () => fe,
      i: () => ge,
      m: () => Ue,
      n: () => Qe,
      p: () => Fe
    });
    const Be = ["terrain", "liquid", "model", "sky"],
      fe = "bloxdSkyLight",
      Ee = "bloxdSky",
      Ne = "bloxdDefaultSkyLight";

    function Qe() {
      const ee = [];
      for (const Me of [!1, !0])
        for (const Pe of Be) ee.push({
          strict: Me,
          program: Pe
        });
      return ee
    }

    function Fe(ee) {
      return `${ee.strict?"strict":"allow"}.${ee.program}`
    }

    function ge(ee) {
      return !ee.hooks.vertex && !ee.hooks.surface && !ee.hooks.light
    }

    function Ue(ee, Me) {
      return "off" !== Me && (null === ee || ee.some((ee => ee.key.strict === ("strict" === Me) && !ge(ee))))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);