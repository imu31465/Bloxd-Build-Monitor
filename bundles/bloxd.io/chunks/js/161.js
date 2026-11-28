export const id = 161;
export const ids = [161];
export const modules = {
  35290: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      e: () => Wt
    });
    var dt = bt(261),
      qt = bt(108),
      Kt = bt(35297);

    function Wt() {
      var tt, jt, bt;
      return null !== (tt = (0, dt.j)(null !== (jt = null === (bt = (0, qt.l)()) || void 0 === bt ? void 0 : bt.renderer) && void 0 !== jt ? jt : null, (0, qt.j)())) && void 0 !== tt ? tt : "unknown"
    }

    function Dt(tt, jt, bt, dt, qt) {
      const Wt = null === jt ? "untimed" : `${Math.round(jt)} ms`;
      return `frames stalled, ${bt}, gpu ${(0,Kt.b)(qt)}, blocking ${Wt}, drawn ${Math.round(tt)} ms apart, timers ${dt.timers}, timer gap ${Math.round(dt.longestGapMs)} ms`
    }
  },
  40548: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt
    });
    var dt = bt(10105),
      qt = bt(37988),
      Kt = bt(40550);
    const Wt = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Dt = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Qt(tt, jt) {
      if (tt instanceof qt.g) return {
        at: Wt[jt],
        code: 0
      };
      const bt = (0, dt.f)(tt),
        Qt = "number" === typeof bt ? bt : 0;
      return null !== (0, Kt.f)(Qt).name ? {
        at: "refused",
        code: Qt
      } : {
        at: Dt[jt],
        code: Qt
      }
    }
  },
  10105: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => Wt,
      g: () => Dt,
      k: () => Ct,
      l: () => Qt
    });
    var dt = bt(182),
      qt = bt(5363);

    function Kt(tt) {
      return Wt(tt) === dt.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Wt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }

    function Dt(tt) {
      var jt;
      return null !== (jt = Object.keys(qt.b).find((jt => qt.b[jt] === tt))) && void 0 !== jt ? jt : null
    }

    function Qt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ct = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35297: (tt, jt, bt) => {
    function dt(tt) {
      return String(tt).replace(/\d/g, (tt => String.fromCharCode(97 + Number(tt))))
    }
    bt.d(jt, {
      b: () => dt
    })
  },
  40550: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => Qt,
      j: () => Wt,
      l: () => qt
    });
    var dt = bt(182);

    function qt(tt) {
      const jt = tt.endsWith(dt.j);
      return {
        text: (jt ? tt.slice(0, -dt.j.length) : tt) || null,
        dropsCache: jt
      }
    }
    const Kt = "Either your internet isn't working or this is a bug.";

    function Wt(tt, jt) {
      const bt = Qt(tt);
      return null !== bt.name && "" === dt.b[bt.name].text && null !== jt ? jt : bt.reason
    }
    const Dt = "You were removed from the game.";

    function Qt(tt) {
      var jt;
      let bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const qt = null !== (jt = Object.keys(dt.b).find((jt => dt.b[jt].code === tt))) && void 0 !== jt ? jt : null;
      if (null === qt) return {
        code: tt,
        name: qt,
        reason: null !== bt && void 0 !== bt ? bt : `${Kt}\nCode: ${tt}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Wt,
        canReconnect: Qt = !1
      } = dt.b[qt], Ct = tt === dt.b.outdatedVersion.code || tt === dt.b.loadRecaptchaError.code;
      return {
        code: tt,
        name: qt,
        reason: "" !== Wt ? Wt : null !== bt && void 0 !== bt ? bt : tt === dt.b.gameOrPluginKick.code ? Dt : `Code: ${tt}`,
        canReconnect: Qt,
        automaticallyReconnect: tt === dt.b.customGameUpdated.code || tt === dt.b.duplicateLobbyNameError.code,
        requiresRefresh: Ct
      }
    }
  },
  42485: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => dt,
      c: () => Jt,
      f: () => Wt,
      i: () => qt,
      j: () => Dt,
      m: () => Ct
    });
    class dt extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function qt(tt) {
      return tt instanceof RangeError && /call stack/i.test(tt.message) || tt instanceof Error && "InternalError" === tt.name && /recursion/i.test(tt.message)
    }
    const Kt = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Wt(tt) {
      var jt;
      return tt instanceof WebAssembly.RuntimeError || tt instanceof dt || qt(tt) && Kt.test(null !== (jt = tt.stack) && void 0 !== jt ? jt : "")
    }

    function Dt(tt, jt) {
      if (Wt(tt)) throw tt;
      console.error(jt, tt)
    }

    function Qt(tt, jt, bt, qt, Kt) {
      if (jt % qt !== 0 || jt + bt > tt.byteLength) throw new dt(`${Kt}: ${bt} bytes at ${jt}, ${qt}-aligned, outside ${tt.byteLength} bytes of memory`)
    }

    function Ct(tt, jt, bt, dt, qt) {
      return 0 === bt ? null : (Qt(jt, bt, dt * tt.BYTES_PER_ELEMENT, tt.BYTES_PER_ELEMENT, qt), new tt(jt, bt, dt))
    }

    function Jt(tt, jt, bt, dt, qt) {
      return 0 === jt ? null : (Qt(tt, jt, bt, dt, qt), new DataView(tt, jt, bt))
    }
  },
  42551: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Dj,
      C: () => Wj,
      E: () => qj,
      F: () => Qj,
      I: () => zj,
      K: () => aj,
      M: () => Kj,
      N: () => Cj,
      O: () => et,
      P: () => Ij,
      T: () => oj,
      V: () => Ut,
      X: () => Gt,
      e: () => st,
      g: () => lj,
      j: () => vj,
      l: () => nj,
      m: () => Rj,
      n: () => pj,
      o: () => ij,
      p: () => rj,
      r: () => Nj,
      t: () => jj,
      u: () => dj,
      y: () => ft
    });
    var dt = bt(331),
      qt = bt(253),
      Kt = bt(261),
      Wt = bt(16),
      Dt = bt(3942),
      Qt = bt(704),
      Ct = bt(5269),
      Jt = bt(3919),
      Vt = bt(4710),
      pt = bt(75),
      It = bt(111),
      Tt = bt(322),
      nt = bt(27),
      ot = bt(319),
      rt = bt(100),
      it = bt(665),
      Rt = bt(307),
      zt = bt(108),
      lt = bt(106),
      Bt = bt(5593),
      Yt = bt(42554),
      Nt = bt(1775),
      vt = bt(42558),
      Ot = bt(42560),
      St = bt(35399),
      Mt = bt(42565),
      Ht = bt(42567);
    const ct = "bloxd-webgpuOffAfterLoss",
      st = "context:webgl",
      mt = "probe:threw";

    function et(tt) {
      return tt.includes("Web page caused context loss and was blocked")
    }

    function Ut() {
      const tt = document.createElement("canvas");
      let jt = "";
      tt.addEventListener("webglcontextcreationerror", (tt => {
        jt = tt.statusMessage
      }));
      try {
        var bt, dt;
        null === (bt = tt.getContext("webgl")) || void 0 === bt || null === (dt = bt.getExtension("WEBGL_lose_context")) || void 0 === dt || dt.loseContext()
      } catch (qt) {
        return String(qt)
      }
      return jt
    }

    function Gt(tt) {
      let jt;
      try {
        jt = tt.getContext("webgl", {
          powerPreference: zt.d
        })
      } catch {
        jt = null
      }
      if (null === jt) return null;
      let bt = null;
      try {
        const tt = jt.getParameter(jt.MAX_TEXTURE_SIZE);
        bt = "number" === typeof tt && tt > 0 ? tt : null
      } catch {
        bt = null
      }
      try {
        var dt;
        null === (dt = jt.getExtension("WEBGL_lose_context")) || void 0 === dt || dt.loseContext()
      } catch {}
      return bt
    }
    const xt = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function ht() {
      return "ios" === (0, pt.getOperatingSystem)() ? "ios" : "other"
    }
    const Zt = "mali_valhall",
      Pt = new Set(["nvidia_pre_turing"]),
      ut = new Set(["intel_gen7_8"]),
      gt = new Set(["powervr_rogue"]);

    function Xt(tt, jt, bt) {
      return xt.has(tt) ? "android_arm" === tt && jt === Zt && "mobileAndroid" !== bt ? "webgpu_default" : "webgl_default" : null
    }

    function Et(tt) {
      return function(tt) {
        try {
          return tt()
        } catch {
          return null
        }
      }((() => {
        var jt, bt, dt, Wt;
        const Dt = null !== (jt = null === (bt = tt.info) || void 0 === bt ? void 0 : bt.vendor) && void 0 !== jt ? jt : "";
        return "windows" === (0, pt.getOperatingSystem)() && "" !== Dt && "intel" !== (0, pt.normaliseGpuVendor)(Dt) ? null : ((0, pt.seedGpuVendor)(Dt), Xt((0, qt.h)(), (0, Kt.c)(Dt, null !== (dt = null === (Wt = tt.info) || void 0 === Wt ? void 0 : Wt.architecture) && void 0 !== dt ? dt : ""), It.siteUsed))
      }))
    }

    function Ft() {
      var tt;
      return {
        gpu: null !== (tt = navigator.gpu) && void 0 !== tt ? tt : null,
        webgl2: Mt.h,
        webgl1: () => function(tt) {
          let jt, bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yt.d;
          try {
            jt = tt.getContext("webgl")
          } catch {
            jt = null
          }
          if (null === jt) return [st];
          const dt = [];
          try {
            for (const qt of bt.extensions) null === jt.getExtension(qt) && dt.push(qt);
            for (const [qt, Kt] of Object.entries(bt.limits)) {
              const tt = jt[qt],
                bt = "number" === typeof tt ? jt.getParameter(tt) : null;
              ("number" !== typeof bt || bt < Kt) && dt.push(`limit:${qt}`)
            }
            const tt = jt.getShaderPrecisionFormat(jt.VERTEX_SHADER, jt.HIGH_FLOAT);
            (null === tt || tt.precision < bt.vertexHighFloatBits) && dt.push("precision:vertex_high_float")
          } catch {
            dt.push(mt)
          }
          try {
            var qt;
            null === (qt = jt.getExtension("WEBGL_lose_context")) || void 0 === qt || qt.loseContext()
          } catch {}
          return dt
        }(document.createElement("canvas")),
        webgl1First: () => Lt((() => function(tt, jt) {
          if ("chrome_os" !== tt) return !1;
          const bt = jt();
          return null !== bt && gt.has((0, Kt.f)(bt.vendor, bt.renderer))
        }((0, pt.getOperatingSystem)(), zt.v))),
        offAfterLoss: tt => Lt((() => tt ? (0, ot.L)() : Wt.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: Rt.f,
        oldIntelDriver: tt => Lt((() => (0, rt.f)(tt))),
        intelGen9: tt => Lt((() => (0, rt.o)(tt))),
        storeIntelGen9Verdict: tt => {
          nt.f.setItem(rt.K, tt)
        },
        gpuClassWebGlArm: Et,
        storeGpuClassVerdict: tt => {
          nt.f.setItem(rt.I, tt)
        },
        gpuClassOnWebGl: tt => (0, it.d)(tt),
        webGlDefaultFamily: tt => ut.has((0, Kt.c)(tt.vendor, tt.architecture)),
        storeWebGlDefaultFamilyVerdict: tt => {
          nt.f.setItem(rt.Q, tt)
        },
        override: () => yt(),
        claimed: () => kt((0, Qt.j)()),
        webGpuSetting: () => {
          const tt = nt.f.getItem(dt.rc);
          return "boolean" === typeof tt ? tt : null
        },
        heldBack: () => it.e,
        storeHoldbackSpared: tt => {
          nt.f.setItem(rt.E, tt)
        },
        intelGen9OnWebGl: () => it.i,
        JI: () => Lt((() => (0, Vt.g)(pt.featureFlags.settings.canUseShaderPacks))),
        windows: () => Lt((() => "windows" === (0, pt.getOperatingSystem)())),
        defaultCompatibility: St.d
      }
    }

    function yt() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Dt.p)("render") && "webgl1" === (0, Dt.m)("renderer")) return "webgl1";
      const jt = [() => new URLSearchParams(window.location.search).get(Jt.e), () => nt.f.getItem(Jt.i), () => {
        const jt = localStorage.getItem(ct);
        return null !== jt && tt && localStorage.removeItem(ct), "1" === jt ? "webgl2" : null
      }];
      for (const bt of jt) {
        let tt = null;
        try {
          tt = kt(bt())
        } catch {}
        if (null !== tt) return tt
      }
      return null
    }

    function Lt(tt) {
      try {
        return tt()
      } catch {
        return !1
      }
    }

    function kt(tt) {
      return "lite" === tt ? "webgpu" : "webgl2" === tt || "babylon" === tt ? "webgl" : null
    }

    function ft(tt) {
      return "none" === tt || "compatibility_mode" === tt
    }
    async function wt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ft();
      const jt = await async function(tt) {
        const jt = tj(tt),
          {
            source: bt
          } = jt,
          dt = !jt.asked,
          qt = "gpu" in jt && jt.heldBack,
          Wt = function(tt) {
            let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return qt && !ft(tt) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: bt
            } : {
              reason: tt,
              adapter: jt,
              source: bt
            }
          };
        if (!("gpu" in jt)) return Wt(jt.refused);
        let Dt;
        try {
          Dt = await (0, Nt.h)((0, lt.p)(jt.gpu, {
            compatibility: At(tt, jt)
          }), Bj, `requestAdapter didn't settle in ${Bj/1e3} s`)
        } catch {
          return Wt("adapter_error")
        }
        if ("string" === typeof Dt) return Wt(Dt);
        const {
          adapter: Qt,
          compatibility: Ct
        } = Dt, Jt = (0, lt.e)(Qt);
        if ((0, lt.j)(Qt)) return Wt("software_adapter", Jt);
        const Vt = tt.windows() && function(tt) {
          return Pt.has((0, Kt.c)(tt.vendor, tt.architecture))
        }(Jt);
        if (tt.storeHoldbackSpared(Vt), qt && !Vt) return Wt("webgl_holdback");
        const pt = tt.intelGen9(Qt);
        tt.storeIntelGen9Verdict(pt);
        const It = pt ? null : tt.gpuClassWebGlArm(Qt);
        tt.storeGpuClassVerdict(null !== It && void 0 !== It && It);
        const Tt = tt.webGlDefaultFamily(Jt);
        if (tt.storeWebGlDefaultFamilyVerdict(Tt), dt && tt.oldIntelDriver(Qt)) return Wt("old_intel_driver", Jt);
        if ("default" === bt && pt && tt.intelGen9OnWebGl()) return Wt("intel_gen9", Jt);
        if ("default" === bt && null !== It && tt.gpuClassOnWebGl(It)) return Wt("gpu_class_webgl", Jt);
        if ("default" === bt && Tt) return Wt("gpu_wasm_arm", Jt);
        return Wt(Ct ? "compatibility_mode" : "none", Jt)
      }(tt);
      if (ft(jt.reason)) return {
        backend: "webgpu",
        ...jt
      };
      const bt = "webgl1" === tt.override(),
        dt = "not_requested" === jt.reason && ("override" === jt.source || "claim" === jt.source),
        qt = !bt && !dt && tt.webgl1First();
      if (!bt && !qt && tt.webgl2()) return {
        backend: "webgl",
        ...jt
      };
      const Wt = tt.webgl1();
      return 0 === Wt.length ? {
        backend: "webgl1",
        ...jt
      } : qt && tt.webgl2() ? {
        backend: "webgl",
        ...jt
      } : {
        missing: Wt
      }
    }

    function At(tt, jt) {
      let {
        source: bt,
        asked: dt
      } = jt;
      return dt || "default" === bt ? (0, St.j)(dt, tt.defaultCompatibility) : void 0
    }

    function tj(tt) {
      const jt = tt.override(),
        bt = tt.webGpuSetting(),
        dt = null === jt && !0 !== bt && tt.JI(),
        qt = null !== jt || null !== bt || dt ? null : tt.claimed(),
        Kt = null !== jt ? "override" : !0 === bt ? "setting" : dt ? "pack" : !1 === bt ? "setting" : null !== qt ? "claim" : "default",
        Wt = function(tt) {
          return "override" === tt || "setting" === tt
        }(Kt);
      if ("webgl" === jt || "webgl1" === jt || "webgl" === qt || "setting" === Kt && !1 === bt) return {
        source: Kt,
        asked: Wt,
        refused: "not_requested"
      };
      if (!tt.gpu) return {
        source: Kt,
        asked: Wt,
        refused: "no_webgpu_api"
      };
      const Dt = "default" === Kt && tt.heldBack();
      if (Dt && !tt.windows()) return {
        source: Kt,
        asked: Wt,
        refused: "webgl_holdback"
      };
      const Qt = Wt ? null : tt.offAfterLoss("pack" === Kt) ? "off_after_loss" : tt.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== Qt ? {
        source: Kt,
        asked: Wt,
        refused: Dt ? "webgl_holdback" : Qt
      } : {
        source: Kt,
        asked: Wt,
        heldBack: Dt,
        gpu: tt.gpu
      }
    }

    function jj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...Ft(),
          override: () => yt(!1)
        },
        jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pt.isWebKit,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ht;
      try {
        if (!jt()) return !1;
        const dt = tj(tt);
        if (!("gpu" in dt) || dt.heldBack) return !1;
        const qt = "default" === dt.source ? Xt(bt(), "apple", It.siteUsed) : null;
        return null === qt || !tt.gpuClassOnWebGl(qt)
      } catch (dt) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", dt), !1
      }
    }
    let bj = !1;
    async function dj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ft();
      if (null === tt) return null;
      const bt = await wt(jt);
      return bj = !("missing" in bt) && "webgpu" === bt.backend && "claim" === bt.source, "missing" in bt ? bt : {
        ...bt,
        load: tt[bt.backend]
      }
    }
    async function qj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ft().gpu,
        dt = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== tt.backend) return !1;
      const qt = Vj(tt, jt, "indirectDraws", "off", "on");
      if (null !== qt) return qt;
      if (null !== tt.adapter && (0, rt.s)(tt.adapter, dt)) return !0;
      if (null === bt) return !1;
      try {
        var Kt;
        const tt = await (0, Nt.h)(bt.requestAdapter({
          powerPreference: "low-power"
        }).then((async tt => (null !== tt && await (0, lt.g)(tt), tt))), Bj, `the low-power requestAdapter didn't settle in ${Bj/1e3} s`);
        return (0, rt.s)(null !== (Kt = null === tt || void 0 === tt ? void 0 : tt.info) && void 0 !== Kt ? Kt : {}, dt)
      } catch (Wt) {
        return Wt instanceof Nt.d
      }
    }

    function Kj(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pt.pageOperatingSystem)();
      if ("webgpu" !== tt.backend) return !1;
      const qt = Vj(tt, jt, "terrainFetch", "texture", "storage");
      return null !== qt ? qt : null !== tt.adapter && ((0, rt.j)(tt.adapter, bt) || (0, rt.g)(tt.adapter, dt))
    }

    function Wj(tt, jt) {
      if ("webgpu" !== tt.backend) return !1;
      const bt = Vj(tt, jt, "skyOrder", "early", "last");
      return null !== bt ? bt : null !== tt.adapter && (0, Kt.c)(tt.adapter.vendor, tt.adapter.architecture) === Zt
    }

    function Dj(tt, jt) {
      if ("webgpu" !== tt.backend) return !1;
      const bt = Vj(tt, jt, "uploadCopies", "off", "on");
      return null !== bt ? bt : null !== tt.adapter && "powervr_rogue" === (0, Kt.c)(tt.adapter.vendor, tt.adapter.architecture)
    }

    function aj(tt, jt, bt) {
      if ("webgpu" !== tt.backend) return !1;
      const dt = Vj(tt, jt, "sceneDepth", "off", "on");
      return null !== dt ? dt : null !== tt.adapter && (0, rt.k)(tt.adapter, bt)
    }

    function Qj(tt, jt) {
      return "webgl" === tt.backend ? Vj(tt, jt, "instancedTerrain", "1", "0") : null
    }

    function Cj(tt, jt) {
      return "webgpu" !== tt.backend || jt && (null === tt.adapter || !(0, ot.O)(tt.adapter))
    }

    function Jj(tt, jt, bt, dt) {
      const qt = new URLSearchParams(jt).get(bt),
        Kt = null !== qt && void 0 !== qt ? qt : null === tt ? null : (0, Qt.e)(bt);
      return null !== Kt && dt(Kt) ? (bj ||= null === qt && "webgpu" === (null === tt || void 0 === tt ? void 0 : tt.backend), Kt) : null
    }

    function Vj(tt, jt, bt, dt, qt) {
      const Kt = Jj(tt, jt, bt, (tt => tt === dt || tt === qt));
      return null === Kt ? null : Kt === dt
    }

    function pj(tt) {
      return null !== tt && "missing" in tt
    }

    function Ij(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !oj(),
        bt = arguments.length > 2 ? arguments[2] : void 0;
      return jt ? function(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wt.e,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const dt = "start_failed" === tt || "pipeline_failed" === tt,
            qt = (0, Ht.d)(tt, bt),
            Kt = jt.turnOffWebGpuAfterDeviceLoss(dt ? "visible" : (0, ot.r)((0, Tt.g)()), dt, qt);
          return bj && (0, Qt.t)("webgpuLoss"), jt.isWebGpuOffAfterLoss() && "webgpu" === kt(nt.f.getItem(Jt.i)) && nt.f.removeItem(Jt.i), (0, Dt.p)("webgpuloss") && (0, Ct.c)((jt => {
            var bt;
            jt.noteWebGpuLoss("wasm", Kt ? tt : `${tt}, which storage didn't keep`, null !== (bt = qt.message) && void 0 !== bt ? bt : null)
          })), Kt
        } catch {
          return !1
        }
      }(tt, Wt.e, bt) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Tj = "framePacing";

    function nj(tt, jt) {
      const bt = Jj("webgpu" === (null === jt || void 0 === jt ? void 0 : jt.backend) ? jt : null, tt, Tj, (tt => /^\d{1,9}$/.test(tt)));
      return null === bt ? void 0 : Number(bt)
    }

    function oj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === kt(new URLSearchParams(tt).get(Jt.e))
      } catch {
        return !1
      }
    }

    function rj(tt) {
      return !!ij(tt) || tt instanceof Error && !(tt instanceof WebAssembly.RuntimeError) && tt.message.startsWith(`${Bt.l.RenderSurfaceUnusable}:`)
    }

    function ij(tt) {
      const {
        name: jt,
        message: bt
      } = null !== tt && void 0 !== tt ? tt : {};
      return "InvalidStateError" === jt && "string" === typeof bt && bt.startsWith("GPUDevice.")
    }

    function Rj(tt) {
      const jt = tt;
      return "function" === typeof jt.IKt && "function" === typeof jt.TKt ? jt : null
    }

    function zj(tt) {
      return "function" === typeof tt.Wo ? tt : null
    }
    const lj = "openRenderer";
    const Bj = 5e3,
      Yj = 15e3;

    function Nj(tt, jt, bt, dt, qt, Kt) {
      return (0, Nt.h)(function(tt, jt, bt, dt, qt, Kt) {
        const Wt = (0, vt.g)(tt, jt, (() => tt.Wo(bt, dt, qt, Kt.indirectHangs, Kt.storagePullBreaks, Kt.splitPassBreaks, Kt.earlySky, Kt.instancedTerrain, Kt.cellLight, Kt.framesAhead, Kt.webGpuRestores, Kt.bufferCopiesCrash))),
          {
            firstVertex: Dt
          } = Kt;
        return void 0 === Dt ? Wt : Wt.then((tt => ((0, Ot.b)(bt, Dt), tt)))
      }(tt, jt, bt, dt, qt, Kt), Yj, `${Bt.l.RenderSurfaceUnusable}: the renderer didn't open in ${Yj/1e3} s`, Oj)
    }
    async function vj(tt, jt, bt, dt, qt, Kt) {
      if ("function" !== typeof tt.DKt) throw new Error("this core has no set_renderer");
      const Wt = await Nj(jt, lj, bt, qt, dt, Kt);
      try {
        tt.DKt(Wt)
      } catch (Dt) {
        throw Oj(Wt), Dt
      }
    }

    function Oj(tt) {
      try {
        tt.free()
      } catch {}
    }
  },
  42686: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = {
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
  42607: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Tt,
      e: () => nt,
      h: () => pt,
      l: () => Vt
    });
    const dt = 2e3,
      qt = "unavailable";
    let Kt = () => Promise.resolve().then((() => bt(1916))),
      Wt = null,
      Dt = null,
      Qt = Ct();

    function Ct() {
      let tt = () => {};
      return {
        promise: new Promise((jt => {
          tt = () => {
            jt(null)
          }
        })),
        resolve: tt
      }
    }

    function Jt() {
      if (null === Wt) {
        const tt = Kt();
        Wt = tt, tt.then((jt => {
          Wt === tt && (Dt = jt)
        }), (() => {
          Wt === tt && (Wt = null)
        }))
      }
      return Wt
    }

    function Vt() {
      Jt().catch((() => {}))
    }

    function pt() {
      Qt.resolve()
    }

    function It(tt, jt, bt, dt) {
      if (null === tt) return {
        errorKind: jt,
        fingerprint: qt,
        dedupe: `${jt}|${dt}`
      };
      const {
        fingerprint: Kt
      } = tt.clientErrorKey(jt, bt, dt);
      return {
        errorKind: jt,
        fingerprint: Kt,
        dedupe: Kt
      }
    }

    function Tt(tt, jt, bt, dt) {
      return null === Dt ? dt ? (Vt(), It(null, tt, jt, bt)) : null : It(Dt, tt, jt, bt)
    }
    async function nt(tt, jt, bt) {
      let qt;
      const Kt = new Promise((tt => {
        qt = setTimeout((() => {
          tt(null)
        }), dt)
      }));
      try {
        return It(await Promise.race([Jt(), Kt, Qt.promise]), tt, jt, bt)
      } catch {
        return It(null, tt, jt, bt)
      } finally {
        clearTimeout(qt)
      }
    }
  },
  42601: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      BUILT_IN_ANIMATIONS_SITE: () => jj,
      CAMERA_DIRECTOR_SITE: () => Dj,
      CORE_ERRORS_SITE: () => Xt,
      EVENT_OVERFLOW_SITE: () => tj,
      FIRST_VIEW_SITE: () => qj,
      GraphicsLostError: () => qb,
      JOIN_SITE: () => Ft,
      LEAVE_SITE: () => yt,
      MAIN_THREAD_SITE: () => Kj,
      MODEL_FEED_SITE: () => Lt,
      MODEL_POOL_SITE: () => kt,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => Cj,
      NON_FATAL_REPORTS_PER_SESSION: () => Sj,
      PREVIEW_ANIMATIONS_SITE: () => At,
      RENDER_RELOAD_SITE: () => wt,
      REQUEST_DEVICE_SITE: () => Wj,
      TEXTURE_NAMES_SITE: () => ft,
      TEXTURE_PACK_FEED_SITE: () => bj,
      TEXTURE_PACK_SWAP_SITE: () => dj,
      TurnstilePageError: () => Tb,
      WASM_LOAD_SITE: () => Et,
      countRenderLost: () => wb,
      crashError: () => ej,
      crashReportsSettled: () => Ej,
      deviceLossFields: () => fj,
      deviceLossWords: () => yb,
      flushCrashReports: () => gj,
      joinFailureCode: () => nb,
      loadRecoveryCode: () => Qb,
      lokiTransport: () => pj,
      modelFailureCode: () => Bb,
      readTrap: () => tb,
      renderLoss: () => fb,
      renderReloadMessage: () => Lb,
      reportCameraDirectorFault: () => gb,
      reportCoreErrors: () => Lj,
      reportCrash: () => Uj,
      reportDataLoadFailure: () => qd,
      reportDisconnect: () => zb,
      reportDroppedRequiredLimits: () => Jb,
      reportEventOverflow: () => Hb,
      reportFirstViewNoTerrain: () => xb,
      reportFirstViewUnshown: () => hb,
      reportLightFault: () => mb,
      reportLoadRecovery: () => Cb,
      reportLoadReload: () => pb,
      reportMainStall: () => Zb,
      reportMemoryShed: () => Ub,
      reportModelFailure: () => Yb,
      reportModelPoolFailure: () => Nb,
      reportModelsModuleRetry: () => vb,
      reportNoBackendRetry: () => Db,
      reportPageJoinFailure: () => rb,
      reportReconnectGaveUp: () => lb,
      reportRenderRecovery: () => Zj,
      reportRenderReload: () => jd,
      reportReplayFault: () => ub,
      reportStaleBuildReload: () => Wd,
      reportStoppedCore: () => bb,
      reportTerrainTextureFailure: () => bd,
      reportTexturePackFeedLoadFailure: () => Sb,
      reportTexturePackKeptOut: () => Mb,
      reportUnstreamedCoreLoad: () => Ib,
      reportUnusedSeat: () => Rb,
      reportWorkerLost: () => cb,
      reportWorkerStartTimeout: () => Pb,
      reportWorldgenGaveUp: () => eb,
      reportWorldgenLoadFailure: () => Ob,
      reportWorldgenWorkerLost: () => sb,
      resetCrashReports: () => Fj,
      setCrashAdPreload: () => lj,
      setCrashBackend: () => zj,
      setCrashScreen: () => rj,
      setCrashTransport: () => nj,
      showCrash: () => jb,
      showJoinFailure: () => ob,
      showUnsupported: () => Kb,
      unknownSkyWords: () => yj,
      unsupportedCrashScreen: () => Wb,
      warmCrashCounts: () => xj
    });
    var dt = bt(1076),
      qt = bt(1412),
      Kt = bt(171),
      Wt = bt(1403),
      Dt = bt(1344),
      Qt = bt(261),
      Ct = bt(1925),
      Jt = bt(5009),
      Vt = bt(42607),
      pt = bt(5589),
      It = bt(42612),
      Tt = bt(35297),
      nt = bt(2461),
      ot = bt(35290),
      rt = bt(5140),
      it = bt(111),
      Rt = bt(108),
      zt = bt(2464),
      lt = bt(37988),
      Bt = bt(1775),
      Yt = bt(42621),
      Nt = bt(42632),
      vt = bt(42435),
      Ot = bt(42641),
      St = bt(42648),
      Mt = bt(37981),
      Ht = bt(2395),
      ct = bt(2404),
      st = bt(42659),
      mt = bt(42638),
      et = bt(42678),
      Ut = bt(38295),
      Gt = bt(670),
      xt = bt(4451),
      ht = bt(37536),
      Zt = bt(42558),
      Pt = bt(37546),
      ut = bt(42690);
    const gt = "[bloxd-wasm-client]",
      Xt = "coreErrors",
      Et = "wasmLoad",
      Ft = "join",
      yt = "leave",
      Lt = "modelFeed",
      kt = "modelWorkerPool",
      ft = "textureNames",
      wt = "renderReload",
      At = "previewAnimations",
      tj = "eventOverflow",
      jj = "builtInAnimations",
      bj = "texturePackFeed",
      dj = "texturePackSwap",
      qj = "firstView",
      Kj = "mainThread",
      Wj = "requestDevice",
      Dj = "cameraDirector",
      aj = 300,
      Qj = 64,
      Cj = 8;
    let Jj = 0;
    const Vj = new Set,
      pj = (tt, jt) => {
        const bt = Bj[tt.kind],
          dt = {
            backend: ij,
            adPreload: Rj
          };
        if (null === bt) return void Ij(tt, jt, dt, null);
        const qt = (0, Vt.b)(bt, tt.message, tt.code, tt.fatal);
        null === qt ? uj("Loki", (async () => {
          Ij(tt, jt, dt, await (0, Vt.e)(bt, tt.message, tt.code))
        })) : Ij(tt, jt, dt, qt)
      };

    function Ij(tt, jt, bt, dt) {
      let {
        backend: qt,
        adPreload: Kt
      } = bt;
      const {
        kind: Wt,
        code: Qt,
        site: Jt,
        fatal: Vt,
        details: pt
      } = tt;
      if (!Vt)
        if (null === dt || (0, Ct.c)(dt.errorKind) || Vj.has(dt.dedupe)) {
          if (Jj >= Cj) return;
          Jj++
        } else Vj.add(dt.dedupe);
      const It = {
        ...pt,
        kind: Wt,
        code: Qt,
        site: Jt,
        fatal: String(Vt),
        backend: qt
      };
      Kt && (It.adPreload = "true"), null !== dt && (It.errorKind = dt.errorKind, It.fingerprint = dt.fingerprint), jt instanceof Error && "string" === typeof jt.stack && (It.causeStack = jt.stack.slice(0, 2e3)), (0, Dt.zT)(ej(tt, jt), It)
    }
    let Tj = pj;

    function nj(tt) {
      const jt = Tj;
      return Tj = tt, jt
    }
    let oj = () => {};

    function rj(tt) {
      const jt = oj;
      return oj = tt, jt
    }
    let ij = "unpicked",
      Rj = !1;

    function zj(tt) {
      ij = tt
    }

    function lj(tt) {
      Rj = tt
    }
    const Bj = {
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
      Yj = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      Nj = new Set(["unstreamedLoad"]),
      vj = new Set(["linkCensus", "linksReadAfterView"]);
    let Oj = !1;
    const Sj = 20,
      Mj = new Map;
    let Hj = 0,
      cj = 0;
    const sj = new Set,
      mj = new Set;

    function ej(tt, jt) {
      const bt = Object.assign(new Error(`${tt.code}: ${tt.message}`), {
        name: "WasmClientCrash",
        cause: null !== jt && void 0 !== jt ? jt : void 0
      });
      return jt instanceof Error && jt.stack && (bt.stack = jt.stack), bt
    }

    function Uj(tt) {
      var jt, dt;
      const {
        kind: qt,
        code: Kt,
        site: Wt,
        fatal: Dt,
        message: Qt,
        error: Ct
      } = tt, Jt = !1 !== tt.toTransport && !Nj.has(qt), Vt = !Dt && Jt && !vj.has(qt), pt = {
        kind: qt,
        code: Kt,
        site: Wt,
        fatal: Dt,
        message: Qt,
        details: null !== (jt = tt.details) && void 0 !== jt ? jt : {}
      }, It = `${Kt}@${Wt}${void 0===tt.instance?"":`#${tt.instance}`}${Dt?"!":""}`, Tt = (null !== (dt = Mj.get(It)) && void 0 !== dt ? dt : 0) + 1;
      if (Mj.set(It, Tt), void 0 !== tt.countAs && 1 === Tt && hj(tt.countAs), Tt > 1 ? 0 === (Tt & Tt - 1) && Pj((() => {
          console.warn(`${gt} ${Kt} at ${Wt} reported ${Tt} times`)
        })) : Vt && Hj >= Sj ? Pj((() => {
          console.warn(`${gt} ${qt} ${Kt} at ${Wt}: ${Qt} (not sent: the session's ${Sj} went)`, pt.details, null !== Ct && void 0 !== Ct ? Ct : "")
        })) : (Vt && Hj++, function(tt, jt, dt, qt) {
          var Kt, Wt;
          const {
            kind: Dt,
            code: Qt,
            site: Ct,
            fatal: Jt,
            message: Vt,
            details: pt
          } = tt;
          Pj((() => {
            (Jt ? console.error : console.warn)(`${gt} ${Dt} ${Qt} at ${Ct}: ${Vt}`, pt, null !== jt && void 0 !== jt ? jt : "")
          }));
          const It = Yj[Dt],
            Tt = null !== (Kt = null !== (Wt = Bj[Dt]) && void 0 !== Wt ? Wt : It) && void 0 !== Kt ? Kt : null;
          qt || null === Tt || Gj((async () => {
            const {
              reportCappedWasmFailure: jt,
              reportUncappedWasmFailure: dt,
              reportWasmFailure: qt
            } = await bt.e(218).then((() => bt(35284))), Kt = vj.has(Dt) ? dt : void 0 === It ? qt : jt, Wt = function(tt) {
              let {
                kind: jt,
                site: bt,
                fatal: dt,
                details: qt
              } = tt;
              if ("crash" !== jt) return;
              return {
                ...qt,
                site: bt,
                fatal: String(dt)
              }
            }(tt);
            void 0 === Wt ? Kt(Tt, Vt, Qt) : Kt(Tt, Vt, Qt, Wt)
          }));
          dt && Pj((() => {
            Tj(tt, jt)
          }))
        }(pt, Ct, Jt, void 0 !== tt.countAs)), Dt) {
        var nt;
        const jt = null !== (nt = tt.screen) && void 0 !== nt ? nt : {
          text: (0, Ut.g)(pt, !0),
          reload: !0,
          stillBlocked: null
        };
        Pj((() => {
          oj(jt)
        }))
      }
      return pt
    }

    function Gj(tt) {
      uj("counts", (async () => {
        const {
          peekVisitSessionId: jt
        } = await Promise.resolve().then((() => bt(684)));
        null !== jt() && (await tt(), Oj = !0)
      }))
    }

    function xj() {
      Promise.all([Promise.resolve().then((() => bt(684))), bt.e(218).then((() => bt(35284)))]).catch((tt => {
        console.warn(`${gt} the counts' modules didn't load ahead`, tt)
      }))
    }

    function hj(tt) {
      sj.has(tt.errorKind) || (sj.add(tt.errorKind), Gj((async () => {
        const {
          reportClientError: jt
        } = await Promise.resolve().then((() => bt(1908)));
        jt(tt.errorKind, tt.error, tt.code, !0, void 0, tt.fields)
      })))
    }

    function Zj(tt, jt) {
      uj("render_lost", (async () => {
        const [{
          reportClientError: dt
        }, {
          CAPPED_COUNTS_VISIT_CAP: qt
        }] = await Promise.all([Promise.resolve().then((() => bt(1908))), bt.e(218).then((() => bt(35284)))]);
        dt("render_lost", jt, tt, !0, qt)
      }))
    }

    function Pj(tt) {
      try {
        tt()
      } catch (jt) {
        try {
          console.warn(`${gt} could not send a report`, jt)
        } catch {}
      }
    }

    function uj(tt, jt) {
      try {
        const bt = jt().catch((jt => {
          console.warn(`${gt} could not send the report to ${tt}`, jt)
        })).finally((() => {
          mj.delete(bt)
        }));
        mj.add(bt)
      } catch (bt) {
        console.warn(`${gt} could not send the report to ${tt}`, bt)
      }
    }
    async function gj(tt) {
      let jt;
      (0, Vt.h)();
      const bt = new Promise((bt => {
        jt = setTimeout(bt, tt)
      }));
      await Promise.race([Xj(), bt]), clearTimeout(jt)
    }
    async function Xj() {
      if (await Promise.allSettled([...mj]), Oj) try {
        const {
          flushClientAnalyticsEvents: tt
        } = await Promise.resolve().then((() => bt(1587)));
        await tt()
      } catch (tt) {
        console.warn(`${gt} could not send the counts`, tt)
      }
    }
    async function Ej() {
      for (; mj.size > 0;) await Promise.allSettled([...mj])
    }

    function Fj() {
      Mj.clear(), Hj = 0, Oj = !1, Jj = 0, Vj.clear(), cj = 0, sj.clear(), (0, It.q)()
    }

    function yj(tt) {
      const jt = "object" === typeof tt && null !== tt ? tt.type : tt;
      return "string" !== typeof jt ? "sky not named" : `sky ${JSON.stringify(Array.from(jt).slice(0,Qj).join(""))}`
    }

    function Lj(tt, jt, bt, dt) {
      cj += jt;
      for (const {
          code: Dt,
          detail: Qt
        }
        of tt) {
        var qt, Kt, Wt;
        const tt = (0, pt.je)(Dt),
          jt = (0, It.h)(Dt, Qt),
          Ct = jt ? "CORE-RenderLinkPending" : `CORE-${tt}`,
          Jt = (0, It.e)(Dt, Qt),
          Vt = null === dt || void 0 === dt ? void 0 : dt(Dt, Qt),
          nt = void 0 !== (null === Jt || void 0 === Jt ? void 0 : Jt.gpuDetails),
          ot = nt ? null === (qt = (0, Rt.u)()) || void 0 === qt ? void 0 : qt.renderer : void 0,
          rt = nt ? ` ${(0,It.l)()}` : "",
          it = Array.from([ot && `gpu ${(0,Tt.b)(ot)}`, Vt].filter(Boolean).join("; ")).slice(0, aj).join(""),
          zt = `core error ${tt}${null!==(Kt=null===Jt||void 0===Jt?void 0:Jt.words)&&void 0!==Kt?Kt:""}${rt}${it?`: ${it}`:""}`,
          lt = {
            errorCode: String(Dt),
            detail: String(Qt),
            droppedBefore: String(cj),
            wasmBuild: bt.wasm,
            clientVersion: bt.client,
            ...null === Jt || void 0 === Jt ? void 0 : Jt.gpuDetails,
            ...fj(Dt, Qt)
          };
        null !== Jt && (0, It.p)(Jt) ? Pj((() => {
          console.warn(`${gt} coreError ${Ct}: ${zt} (not sent: the session's render warnings of its kind went)`, lt)
        })) : kj(Dt) ? Pj((() => {
          console.warn(`${gt} coreError ${Ct}: ${zt} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, lt)
        })) : Uj({
          kind: jt ? "recovered" : Aj(Dt, Qt),
          code: Ct,
          site: Xt,
          fatal: !1,
          message: zt,
          details: lt,
          instance: null !== (Wt = null === Jt || void 0 === Jt ? void 0 : Jt.instance) && void 0 !== Wt ? Wt : wj(Dt, Qt)
        })
      }
    }

    function kj(tt) {
      if (tt !== pt.R.AudioUnknownSound && tt !== pt.R.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: jt,
        lobbyName: bt
      } = (0, Wt.e)();
      return null !== jt && (!!(0, dt.m)(jt) || tt === pt.R.AudioUnknownSound && (0, qt.j)(jt, bt))
    }

    function fj(tt, jt) {
      if (tt !== pt.R.RenderDeviceLost) return;
      const bt = jt >>> pt.W.LINKS_IN_FLIGHT_SHIFT & pt.W.LINKS_IN_FLIGHT_MAX,
        dt = jt >>> pt.W.OLDEST_LINK_SHIFT & pt.W.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(bt),
        oldestLinkMs: String(dt * pt.W.OLDEST_LINK_UNIT_MS)
      }
    }

    function wj(tt, jt) {
      return tt === pt.R.RenderDeviceLost && 0 !== (jt & pt.W.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function Aj(tt, jt) {
      return tt === pt.R.JobsHeapGaveUp ? "meshHeap" : (0, It.k)(tt, jt) ? "linksReadAfterView" : (0, It.g)(tt, jt) ? "linkCensus" : "coreError"
    }

    function tb(tt) {
      return (0, ht.j)(tt instanceof Zt.d ? tt.trap : tt, Ht.I, Ht.ib)
    }

    function jb(tt, jt, bt) {
      return db(tt, jt, bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function bb(tt, jt, bt) {
      return db(tt, jt, bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function db(tt, jt, bt, dt, qt) {
      let {
        memoryDetails: Kt = {},
        memoryStep: Wt
      } = dt;
      const {
        code: Dt,
        details: Qt,
        message: Ct
      } = (0, Yt.J)(tt, jt), Jt = [];
      Object.assign(Qt, (0, Pt.g)(tt.error)), null !== bt && (Qt.trapKind = bt.kind, null !== bt.panic && (Qt.panic = (0, ht.h)(bt.panic)), bt.refusedBytes > 0 && (Qt.refusedAllocation = String(bt.refusedBytes)), Jt.push((0, ht.m)(bt.kind, bt.refusedBytes))), void 0 !== Wt && Jt.push(`memory=${Wt}`);
      const Vt = tt.error instanceof qb;
      return Vt && (0, Gt.B)(), Uj({
        kind: "crash",
        code: Dt,
        site: tt.site,
        fatal: qt,
        message: [...Jt, Ct].join("; "),
        details: {
          ...Qt,
          ...Kt,
          ...void 0 === Wt ? {} : {
            memoryStep: Wt
          }
        },
        error: tt.error,
        screen: Vt ? Wb("graphicsLost") : void 0
      })
    }
    class qb extends Error {}

    function Kb(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== tt && (0, Gt.B)(), Uj({
        kind: "unsupported",
        code: jt,
        site: Et,
        fatal: !0,
        message: bt,
        details: {
          ...dt,
          cause: tt,
          status: jt
        },
        screen: Wb(tt)
      })
    }

    function Wb(tt) {
      const jt = (0, Kt.s)(it.siteUsed),
        bt = (0, Ut.t)(tt, jt),
        dt = "noContext" === tt || "graphicsLost" === tt ? (0, Ut.l)(tt, jt) : null;
      return {
        text: bt,
        reload: "general:tryAgain" === bt.confirm,
        stillBlocked: dt
      }
    }

    function Db(tt, jt, bt) {
      return Uj({
        kind: "recovered",
        code: "reprobed" === tt ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Et,
        fatal: !1,
        message: bt,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: jt,
          step: tt
        }
      })
    }
    const ab = 9;

    function Qb(tt) {
      const jt = "recovered" === tt.outcome ? "recovered" : "gave_up",
        bt = "load" === tt.step ? `wasm_load_${jt}${tt.oom?"_oom":""}` : `no_context_${jt}`;
      return "recovered" === tt.outcome ? `${bt}_t${Math.min(tt.tries,ab)}` : "load" === tt.step ? `${bt}_${tt.stage}` : bt
    }

    function Cb(tt) {
      const {
        step: jt,
        outcome: bt,
        tries: dt,
        detail: qt,
        details: Kt = {}
      } = tt, Wt = "load" === tt.step ? {
        stage: tt.stage,
        ...tt.oom ? {
          oom: "true"
        } : {}
      } : {};
      return Uj({
        kind: "recovered",
        code: Qb(tt),
        site: Et,
        fatal: !1,
        message: qt,
        details: {
          ...Kt,
          step: jt,
          outcome: bt,
          tries: String(dt),
          ...Wt
        }
      })
    }

    function Jb(tt) {
      return Uj({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: Wj,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: tt.join(",")
        }
      })
    }
    const Vb = "reload=wasm";

    function pb(tt, jt, bt) {
      return Uj({
        kind: "unsupported",
        code: jt,
        site: Et,
        fatal: !1,
        message: [Vb, bt].join("; "),
        details: {
          cause: tt,
          status: jt,
          fallback: "wasmReload"
        }
      })
    }

    function Ib() {
      const {
        code: tt,
        message: jt
      } = xt.b;
      return Uj({
        kind: "unstreamedLoad",
        code: tt,
        site: Et,
        fatal: !1,
        message: jt
      })
    }
    class Tb extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function nb(tt) {
      return tt instanceof Ot.l ? 0 === tt.code ? "JOIN-matchmake" : `JOIN-${tt.code}` : tt instanceof Ot.b ? 0 === tt.code ? `JOIN-${tt.stage}` : `JOIN-${tt.stage}-${tt.code}` : tt instanceof vt.e ? "JOIN-gameCode" : tt instanceof Tb ? "JOIN-turnstilePage" : tt instanceof Ot.u ? "JOIN-trafficCheck" : tt instanceof lt.g ? "JOIN-timeout" : "JOIN-network"
    }

    function ob(tt, jt) {
      const bt = (0, Pt.j)(tt),
        dt = {
          wasmBuild: jt.wasm,
          clientVersion: jt.client
        },
        qt = tt instanceof Tb ? {
          text: (0, Ut.p)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Kt = (0, St.f)(tt),
        Wt = "expected" !== Kt;
      return Uj({
        kind: "join",
        code: nb(tt),
        site: Ft,
        fatal: !0,
        message: bt,
        details: dt,
        error: tt,
        screen: qt,
        toTransport: Wt,
        instance: Kt
      })
    }

    function rb(tt, jt, bt) {
      var dt;
      const qt = (0, St.f)(tt),
        Kt = {
          cause: (tt instanceof Ot.b || tt instanceof Ot.l) && null !== (dt = tt.serverText) && void 0 !== dt ? dt : "",
          sinceJoinStart: (0, zt.d)(bt.sinceJoinStartMs),
          game: bt.game,
          ...(0, zt.j)(),
          wasmBuild: jt.wasm,
          clientVersion: jt.client
        };
      return Uj({
        kind: "pageJoin",
        code: nb(tt),
        site: Ft,
        fatal: !1,
        message: (0, Pt.j)(tt),
        details: Kt,
        error: tt,
        toTransport: "unrecognised" === qt,
        instance: qt
      })
    }
    const ib = {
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

    function Rb(tt, jt) {
      let {
        unused: bt,
        answered: dt,
        pG: qt
      } = tt;
      const {
        code: Kt,
        message: Wt
      } = ib[bt], Dt = {
        unused: bt,
        answered: String(dt),
        pG: String(qt),
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Uj({
        kind: "seat",
        code: Kt,
        site: Ft,
        fatal: !1,
        message: Wt,
        details: Dt
      })
    }

    function zb(tt, jt, bt) {
      var dt;
      let qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (dt = tt.name) && void 0 !== dt ? dt : String(tt.code);
      const Kt = {
          closeCode: String(tt.code),
          recognised: String(null !== tt.name),
          closeReason: bt.closeReason,
          sinceJoined: (0, zt.d)(bt.sinceJoinedMs),
          game: bt.game,
          ...(0, zt.j)(),
          wasmBuild: jt.wasm,
          clientVersion: jt.client
        },
        Wt = null === tt.name && !(0, zt.e)(tt.code);
      return Uj({
        kind: "disconnect",
        code: qt,
        site: yt,
        fatal: !1,
        message: "Left room",
        details: Kt,
        toTransport: Wt
      })
    }

    function lb(tt, jt) {
      const bt = {
        ...(0, nt.r)(tt),
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Uj({
        kind: "disconnect",
        code: `reconnect-${tt.reason}`,
        site: Ft,
        fatal: !1,
        message: "Reconnect failed",
        details: bt
      })
    }

    function Bb(tt) {
      return tt.error instanceof ct.f ? `MODEL-${tt.error.status}` : tt.error instanceof st.k ? "MODEL-ring" : "MODEL-network"
    }

    function Yb(tt, jt) {
      const bt = Bb(tt),
        dt = `model file ${tt.file} ${tt.startup?"(startup) ":""}could not load`,
        qt = {
          file: String(tt.file),
          url: tt.url,
          wasmBuild: jt.wasm,
          clientVersion: jt.client
        };
      return Uj({
        kind: tt.startup ? "model" : "modelLate",
        code: bt,
        site: Lt,
        fatal: tt.startup,
        message: dt,
        details: qt,
        error: tt.error
      })
    }

    function Nb(tt, jt) {
      const bt = {
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Uj({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: kt,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: bt,
        error: tt
      })
    }

    function vb(tt, jt, bt) {
      const dt = {
        delayMs: String(jt),
        wasmBuild: bt.wasm,
        clientVersion: bt.client
      };
      tt instanceof ct.f && (dt.status = String(tt.status));
      return Uj({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: kt,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: dt,
        error: tt
      })
    }

    function Ob(tt, jt) {
      const bt = {
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Uj({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Yt.F,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: bt,
        error: tt
      })
    }

    function Sb(tt, jt) {
      const bt = {
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Uj({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: bj,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: bt,
        error: tt
      })
    }

    function Mb(tt, jt, bt, dt) {
      const qt = {
        wasmBuild: dt.wasm,
        clientVersion: dt.client
      };
      return Uj({
        kind: "texturePackKeptOut",
        code: (0, Jt.h)("wasm", tt, jt),
        site: dj,
        fatal: !1,
        message: jt.detail,
        details: qt,
        error: bt
      })
    }

    function Hb(tt, jt) {
      const {
        frames: bt,
        acks: dt,
        mask: qt,
        outcome: Kt
      } = tt, Wt = {
        frames: String(bt),
        acks: String(dt),
        mask: String(qt),
        outcome: null !== Kt && void 0 !== Kt ? Kt : "resynced",
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Uj({
        kind: "recovered",
        code: "rejoined" === Kt ? "CORE-eventOverflowRejoin" : "failed" === Kt ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: tj,
        fatal: !1,
        message: `the event buffer refused records in ${bt} frames`,
        details: Wt
      })
    }

    function cb(tt, jt, bt) {
      return Uj({
        kind: "recovered",
        code: "CORE-workerLost",
        site: tt,
        fatal: !1,
        message: `a ${tt} worker was lost`,
        details: {
          reason: jt,
          wasmBuild: bt.wasm,
          clientVersion: bt.client
        }
      })
    }

    function sb(tt, jt, bt, dt) {
      const qt = {
          reason: tt,
          pageBuild: dt.build,
          pageAgeMin: String(Math.floor(dt.ageMs / 6e4)),
          wasmBuild: bt.wasm,
          clientVersion: bt.client
        },
        Kt = jt ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return Uj({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Yt.F,
        fatal: !1,
        message: Kt,
        details: qt
      })
    }

    function mb(tt, jt, bt) {
      const dt = {
        wasmBuild: bt.wasm,
        clientVersion: bt.client
      };
      return Uj({
        kind: "recovered",
        code: tt,
        site: Yt.p,
        fatal: !1,
        message: jt,
        details: dt
      })
    }

    function eb(tt, jt) {
      const bt = {
        lastReason: tt,
        wasmBuild: jt.wasm,
        clientVersion: jt.client
      };
      return Uj({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Yt.F,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: bt
      })
    }

    function Ub(tt, jt, bt) {
      return Uj({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Yt.n,
        fatal: !1,
        message: `${(0,Mt.A)(tt)}: the session shed load`,
        details: {
          cause: tt,
          ...jt,
          wasmBuild: bt.wasm,
          clientVersion: bt.client
        }
      })
    }

    function Gb(tt, jt, bt, dt) {
      var qt, Kt;
      return {
        game: tt,
        cause: jt,
        census: null === bt ? "none" : JSON.stringify(bt),
        gpu: null !== (qt = null === (Kt = (0, Rt.u)()) || void 0 === Kt ? void 0 : Kt.renderer) && void 0 !== qt ? qt : "",
        browser: (0, It.l)(),
        wasmBuild: dt.wasm,
        clientVersion: dt.client
      }
    }

    function xb(tt, jt, bt, dt) {
      const qt = (0, It.n)(),
        Kt = {
          ...Gb(tt, jt, bt, dt),
          renderWarned: String(qt)
        },
        Wt = `first view drew no whole terrain in ${mt.c/1e3} s, ${jt}${qt?", render warned":""}`;
      return Uj({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: qj,
        fatal: !1,
        message: Wt,
        details: Kt
      })
    }

    function hb(tt, jt, bt, dt, qt) {
      const Kt = {
          ...Gb(tt, bt.cause, dt, qt),
          waitedMs: String(Math.round(jt.waitedMs)),
          visibleMs: String(Math.round(jt.visibleMs)),
          drawnMs: String(Math.round(jt.drawnMs)),
          frames: String(jt.frames),
          renderPending: String(bt.renderPending),
          viewWait: null === bt.wait ? "none" : bt.wait.slice(0, 6).join(",")
        },
        Wt = (0, Nt.k)(jt, bt);
      return Uj({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: qj,
        fatal: !1,
        message: Wt,
        details: Kt
      })
    }

    function Zb(tt, jt, bt, dt, qt) {
      const Kt = (0, ot.e)(),
        Wt = (0, ot.c)(tt, jt, bt, dt, Kt),
        Dt = {
          gpuModel: Kt,
          wasmBuild: qt.wasm,
          clientVersion: qt.client
        };
      return Uj({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: Kj,
        fatal: !1,
        message: Wt,
        details: Dt
      })
    }

    function Pb(tt, jt, bt) {
      return Uj({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: tt,
        fatal: !1,
        message: `a ${tt} worker did not start`,
        details: {
          waitedMs: String(Math.round(jt)),
          wasmBuild: bt.wasm,
          clientVersion: bt.client
        }
      })
    }

    function ub(tt, jt, bt) {
      return Uj({
        kind: "recovered",
        code: "CORE-replayFault",
        site: tt,
        fatal: !1,
        message: `the replay's ${tt} failed`,
        details: {
          wasmBuild: bt.wasm,
          clientVersion: bt.client
        },
        error: jt
      })
    }

    function gb(tt, jt) {
      const bt = {
          wasmBuild: jt.wasm,
          clientVersion: jt.client
        },
        dt = tt instanceof Error ? tt.message : String(tt);
      return Uj({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: Dj,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: bt,
        instance: dt,
        error: tt
      })
    }
    const Xb = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function Eb(tt) {
      if (0 === tt) return "none";
      const jt = [60, 600, 3600].find((jt => tt < jt));
      return void 0 === jt ? "ge3600" : `lt${jt}`
    }

    function Fb(tt, jt) {
      return null === tt ? "unbound" : (0, rt.e)(jt - tt)
    }

    function yb(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (tt & pt.W.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (tt & pt.W.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Tt.b)(Eb(tt&pt.W.FRAMES))}`, `up ${(0,Tt.b)(Fb(jt,bt))}`].filter(Boolean).join(", ")
    }

    function Lb(tt, jt, bt) {
      const dt = "lost" === jt && void 0 !== bt ? ` (${bt})` : "";
      return `the ${tt} ${Xb[jt]}${dt}`
    }
    const kb = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function fb(tt, jt, bt, dt) {
      var qt;
      let {
        restoreLost: Kt = !1,
        adapterRemembered: Wt = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, Dt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const Qt = null === bt || void 0 === bt ? void 0 : bt.message,
        Ct = "pipeline_failed" === jt ? jt : bt instanceof Bt.d ? "timeout" : (0, rt.m)("frames_refused" === jt, "string" === typeof Qt ? Qt : ""),
        Jt = null === dt.boundAtMs ? "unbound" : `up${(0,rt.d)(Dt-dt.boundAtMs)}`,
        Vt = null === dt.adapter ? "no adapter" : (0, rt.k)(dt.adapter),
        pt = `${!0===dt.indirectHangs?" ih":""}${!0===dt.restoresSkipped?" nr":""}${Kt?" rl":""}${Wt?" ar":""}`,
        It = `${Ct} ${(0,Bt.e)()?"hidden":"visible"} ${Jt}${pt} ${Vt}`;
      if ("webgpu" !== tt || "lost" !== jt && "frames_refused" !== jt) return {
        detail: It,
        count: void 0
      };
      return {
        detail: It,
        count: {
          errorKind: "render_lost",
          error: new Error(It),
          code: (0, rt.x)(Ct, null !== (qt = dt.boundAtMs) && void 0 !== qt ? qt : Dt, Dt).code,
          fields: {
            renderBackend: ut.b.webgpu
          }
        }
      }
    }

    function wb(tt, jt, bt) {
      const {
        count: dt
      } = fb("webgpu", tt, jt, bt);
      void 0 !== dt && hj(dt)
    }
    const Ab = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function td(tt) {
      var jt;
      return null !== (jt = tt instanceof Error ? tt.reason : void 0) && void 0 !== jt ? jt : ""
    }

    function jd(tt, jt, dt) {
      var qt, Kt, Wt, Dt, Ct;
      let {
        from: Jt,
        cause: Vt = "lost",
        restoreLost: pt = !1,
        adapterRemembered: nt = !1,
        error: ot,
        context: Rt = kb,
        session: zt = Ab
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, lt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: Bt,
        count: Yt
      } = fb(tt, Vt, ot, Rt, {
        restoreLost: pt,
        adapterRemembered: nt
      }, lt), Nt = {
        reloadFrom: null !== Jt && void 0 !== Jt ? Jt : "",
        losses: String(jt),
        cause: Vt,
        detail: Bt,
        vendor: null !== (qt = null === (Kt = Rt.adapter) || void 0 === Kt ? void 0 : Kt.vendor) && void 0 !== qt ? qt : "",
        architecture: null !== (Wt = null === (Dt = Rt.adapter) || void 0 === Dt ? void 0 : Dt.architecture) && void 0 !== Wt ? Wt : "",
        indirectHangs: String(Rt.indirectHangs),
        restoresSkipped: String(Rt.restoresSkipped),
        restoreLost: String(pt),
        adapterRemembered: String(nt),
        lossReason: td(ot),
        samples: String(zt.samples),
        sunShadows: String(zt.sunShadows),
        renderDistance: String(zt.renderDistance),
        gpuFamily: null !== (Ct = (0, Qt.b)()) && void 0 !== Ct ? Ct : "",
        browser: (0, It.l)(),
        siteUsed: it.siteUsed,
        wasmBuild: dt.wasm,
        clientVersion: dt.client
      }, vt = "webgpu" !== tt && void 0 !== Jt ? function(tt, jt, bt, dt) {
        return `: ${tt}, ${jt?"restore lost":"not restored"}, up ${(0,Tt.b)(Fb(bt,dt))}`
      }(Jt, pt, Rt.boundAtMs, lt) : "", Ot = `${Lb(tt,Vt)}${vt}`, St = Uj({
        kind: "recovered",
        code: "CORE-renderLost",
        site: wt,
        fatal: !1,
        message: Ot,
        details: Nt,
        error: ot,
        countAs: Yt
      });
      return uj("ga", (async () => {
        const {
          logError: jt
        } = await Promise.resolve().then((() => bt(4024))), dt = `${rt.c["webgpu"===tt?"WebGPU":"WebGL2"]}\n Error: ${Bt}`;
        jt("warning", dt), jt("error", dt)
      })), St
    }

    function bd(tt, jt) {
      var bt, dt;
      const qt = null === tt.name ? "TEXTURE-sources" : null === tt.url ? "TEXTURE-nourl" : tt.error instanceof et.b ? `TEXTURE-${tt.error.status}` : "TEXTURE-network",
        Kt = null === tt.name ? "terrain textures could not load" : `terrain texture ${tt.name} could not load`,
        Wt = {
          texture: null !== (bt = tt.name) && void 0 !== bt ? bt : "",
          url: null !== (dt = tt.url) && void 0 !== dt ? dt : "",
          wasmBuild: jt.wasm,
          clientVersion: jt.client
        };
      return Uj({
        kind: "terrainTexture",
        code: qt,
        site: Yt.E,
        fatal: !1,
        message: Kt,
        details: Wt,
        error: tt.error
      })
    }
    const dd = {
      previewAnimations: {
        site: At,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: jj,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function qd(tt, jt, bt, dt) {
      const {
        site: qt,
        prefix: Kt,
        name: Wt
      } = dd[tt], {
        stage: Dt,
        error: Qt
      } = bt;
      return Uj({
        kind: tt,
        code: "decode" === Dt ? null === Qt ? `${Kt}-decode` : `${Kt}-trap` : Qt instanceof ct.f ? `${Kt}-${Qt.status}` : `${Kt}-network`,
        site: qt,
        fatal: !1,
        message: "decode" === Dt ? `${Wt} did not decode` : `${Wt} could not load`,
        details: {
          url: jt,
          wasmBuild: dt.wasm,
          clientVersion: dt.client
        },
        error: Qt
      })
    }
    const Kd = "staleBuild";

    function Wd(tt, jt, bt) {
      const dt = {
          failedSite: tt.site,
          url: tt.url,
          from: tt.from,
          sameBuild: String(tt.from === jt),
          reloadMs: String(Math.max(0, Date.now() - tt.at)),
          wasmBuild: bt.wasm,
          clientVersion: bt.client
        },
        qt = `reloaded into a newer build after ${tt.site} failed to load: ${tt.error}`;
      return Uj({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: Kd,
        fatal: !1,
        message: qt,
        details: dt
      })
    }
  },
  42638: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      c: () => qt,
      d: () => Wt,
      g: () => Qt
    });
    var dt = bt(5593);
    const qt = 3e4,
      Kt = 900;

    function Wt(tt, jt) {
      const bt = null === tt ? 0 : jt - tt;
      return bt <= Kt ? bt : 0
    }
    class Dt {
      constructor(tt) {
        this.KJ = tt, this.waitedMs = 0, this.lastMs = null
      }
      frame(tt, jt) {
        return !!jt || (this.waitedMs += Wt(this.lastMs, tt), this.lastMs = tt, !(this.waitedMs < qt) && (this.KJ(), !0))
      }
    }

    function Qt(tt, jt) {
      return 0 === (tt & dt.U.ChunkRequested) ? "no_chunk_request" : 0 === (tt & dt.U.ChunkStored) ? "chunk_not_stored" : 0 === (tt & dt.U.MeshLanded) ? "not_meshed" : null === jt ? "no_frame_drawn" : 0 === jt.terrainParts ? "no_terrain_parts" : jt.terrainCompiling > 0 ? "terrain_compiling" : jt.terrainOpaque + jt.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  42632: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Qt,
      g: () => Wt,
      k: () => Jt
    });
    var dt = bt(175),
      qt = bt(42638);
    const Kt = ["view", "startup", "skipped"];

    function Wt(tt) {
      return 0 === tt.clientWidth || 0 === tt.clientHeight || 0 === tt.width || 0 === tt.height
    }

    function Dt(tt) {
      if (null === tt) return "none";
      const [jt, bt, dt, qt] = tt, Kt = [
        ["link", jt],
        ["terrain", bt],
        ["ED", dt],
        ["other", qt]
      ];
      let Wt = "none",
        Dt = 0;
      for (const [Qt, Ct] of Kt) Ct > Dt && (Wt = Qt, Dt = Ct);
      return Wt
    }
    class Qt {
      constructor(tt) {
        this.gap = tt, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(tt, jt) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = tt, jt || this.pageShown(tt))
      }
      pageShown(tt) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = tt, this.gap.restart(tt))
      }
      animationFrame(tt, jt, bt) {
        !this.open || null === this.visibleFromMs || tt <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === jt ? this.gap.paced() : "skipped" === jt ? this.undrawn.skipped++ : "none" === jt && this.undrawn[bt ? "startup" : "view"]++)
      }
      frame(tt) {
        this.open && (this.drawnMs += (0, qt.d)(this.lastFrameMs, tt), this.lastFrameMs = tt, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(tt, jt) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const bt = null === this.visibleFromMs ? null : this.gap.words(!1, jt);
        return this.gap.stop(), {
          end: tt,
          waitedMs: Math.max(jt - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(jt - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: bt
        }
      }
    }

    function Ct(tt) {
      return tt < 5e3 ? "brief" : tt < 15e3 ? "short" : tt < 6e4 ? "long" : "very_long"
    }

    function Jt(tt, jt) {
      var bt, qt;
      const Wt = [...null === tt.page ? [] : tt.page.split(" "), ...Kt.filter((jt => tt.undrawn[jt] > 0)).map((tt => `undrawn:${tt}`)), ...jt.canvasEmpty ? ["canvas:empty"] : []],
        Qt = [
          ["", `first view unshown, ${jt.cause}, ended ${tt.end}`],
          [", ", 0 === tt.visibleMs ? "visible none" : `visible ${Ct(tt.visibleMs)}`],
          [", ", 0 === tt.frames ? "no frames" : `drew ${Ct(tt.drawnMs)}`], ...Wt.map(((tt, jt) => [0 === jt ? ", " : " ", tt])), [", ", `waited ${Ct(tt.waitedMs)}`],
          [", ", jt.bound ? "bound" : "unbound"], ...jt.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", jt.startupLoaded ? "startup in" : "startup out"],
          [", ", jt.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${Dt(jt.wait)}${(null!==(bt=null===(qt=jt.wait)||void 0===qt?void 0:qt[4])&&void 0!==bt?bt:0)>0?" gapped":""}`]
        ];
      let Jt = "";
      for (const [Kt, Dt] of Qt) {
        const tt = Jt + Kt + Dt;
        if (tt.length > dt.Y) break;
        Jt = tt
      }
      return Jt
    }
  },
  42435: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      g: () => rt,
      k: () => nt,
      o: () => ot,
      p: () => pt,
      r: () => It,
      u: () => Jt,
      w: () => Vt,
      x: () => Tt
    });
    class dt extends Error {
      constructor(tt) {
        super(`the join's code did not load: ${tt instanceof Error?tt.message:String(tt)}`, {
          cause: tt
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === tt || void 0 === tt ? void 0 : tt.request
      }
    }
    let qt = null,
      Kt = null,
      Wt = null;
    const Dt = [];
    let Qt = null;

    function Ct(tt, jt) {
      try {
        tt(jt)
      } catch (bt) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", bt)
      }
    }

    function Jt() {
      return Qt
    }

    function Vt(tt) {
      Dt.push(tt), null !== Qt && Ct(tt, Qt)
    }

    function pt(tt) {
      return qt ??= Promise.all([bt.e(85), bt.e(113), bt.e(88), bt.e(177), bt.e(91), bt.e(225), bt.e(253), bt.e(112), bt.e(142), bt.e(246), bt.e(245), bt.e(307), bt.e(244), bt.e(223), bt.e(50), bt.e(224), bt.e(127), bt.e(214), bt.e(281), bt.e(143), bt.e(103), bt.e(69)]).then((() => bt(54958))).then((jt => {
        jt.loadAudio(tt), Qt = jt;
        for (const tt of Dt) Ct(tt, jt);
        return jt
      })).catch((tt => {
        throw qt = null, tt
      })), qt
    }
    async function It(tt, jt) {
      try {
        const bt = await pt(tt);
        await bt.loadClientGame(jt)
      } catch (bt) {
        throw new dt(bt)
      }
    }

    function Tt(tt, jt) {
      Kt = {
        running: tt,
        shell: jt
      }
    }

    function nt() {
      return Wt
    }
    async function ot(tt) {
      const jt = Kt;
      if ((null === jt || void 0 === jt ? void 0 : jt.running) !== tt) throw new Error("the core's session has ended");
      const bt = await pt(jt.shell.audio).catch((tt => {
        throw new dt(tt)
      }));
      if (null !== Wt) return Wt;
      if (Kt !== jt || tt.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Wt = bt.startGameHost(tt, jt.shell), null === Wt) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Wt
    }

    function rt() {
      null !== Wt && (null !== Qt ? Qt.endGameHost(Wt) : Wt.closeGame()), Wt = null, Kt = null
    }
  },
  42554: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = {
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
  42641: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct,
      d: () => Kt,
      h: () => Wt,
      k: () => qt,
      l: () => It,
      n: () => Jt,
      p: () => Qt,
      r: () => pt,
      u: () => Vt,
      v: () => Dt
    });
    var dt = bt(1943);
    const qt = new Uint8Array([12]),
      Kt = 2e3,
      Wt = 257;

    function Dt(tt) {
      const jt = new Uint8Array(4);
      return new DataView(jt.buffer).setUint32(0, tt, !0), jt
    }
    class Qt extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Ct extends Error {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(tt), this.stage = jt, this.code = bt, this.serverText = dt, this.socketOpened = qt, this.name = "JoinError"
      }
    }
    class Jt extends Error {
      constructor(tt) {
        super(tt), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Vt extends Error {
      constructor(tt) {
        super((0, dt.c)(tt), {
          cause: tt
        }), this.name = "TrafficCheckError"
      }
    }
    class pt extends Error {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(tt, {
          cause: bt
        }), this.networkLost = jt, this.httpStatus = dt, this.name = "SeatRequestError"
      }
    }
    class It extends Error {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(tt), this.code = jt, this.serverText = bt, this.name = "MatchmakeError"
      }
    }
  },
  42648: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => It,
      f: () => pt,
      j: () => Tt
    });
    var dt = bt(3702),
      qt = bt(2464),
      Kt = bt(40548),
      Wt = bt(37988),
      Dt = bt(40550),
      Qt = bt(42641),
      Ct = bt(42654);
    const Jt = "seat reservation expired.",
      Vt = "early_leave";

    function pt(tt) {
      if (tt instanceof Wt.g) return "expected";
      if (tt instanceof Qt.r) return tt.networkLost ? "expected" : "unrecognised";
      if (tt instanceof Qt.b) {
        if ("closed" === tt.stage && (0 === tt.code || (0, qt.e)(tt.code))) return "expected";
        if ("roomError" === tt.stage && (tt.serverText === Jt || tt.serverText === Vt)) return "expected"
      }
      return tt instanceof Qt.b || tt instanceof Qt.l ? null === (0, Dt.f)(tt.code).name ? "unrecognised" : "known" : (0, dt.g)(tt) ? "expected" : tt instanceof Qt.u || tt instanceof Ct.e ? "known" : "unrecognised"
    }

    function It(tt) {
      return tt instanceof Wt.g ? "timedOut" : "expected" !== pt(tt) || (0, dt.g)(tt) || tt instanceof Qt.b && 1001 === tt.code ? void 0 : "failed"
    }

    function Tt(tt) {
      return tt instanceof Qt.b && "attach" !== tt.stage ? (0, Kt.d)(tt, "closed" !== tt.stage || tt.socketOpened ? "socket" : "socket_unopened") : tt instanceof Qt.r ? {
        at: "seat_lost",
        code: tt.httpStatus
      } : tt instanceof Qt.l || tt instanceof Wt.g ? (0, Kt.d)(tt, tt instanceof Wt.g ? tt.leg : "seat") : void 0
    }
  },
  42659: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt,
      c: () => Ct,
      g: () => It,
      k: () => Vt
    });
    var dt = bt(2404),
      qt = bt(5589),
      Kt = bt(42666),
      Wt = bt(42671),
      Dt = bt(37546);
    const Qt = 395,
      Ct = 2147483648,
      Jt = new Uint8Array(0);
    class Vt extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class pt extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class It {
      constructor(tt, jt, bt) {
        var dt, qt, Wt, Dt;
        let Qt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = tt, this.build = jt, this.onFailure = bt, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.tJ = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (dt = Qt.fetchFile) && void 0 !== dt ? dt : tt => (0, Kt.h)(tt), this.onWritten = null !== (qt = Qt.onWritten) && void 0 !== qt ? qt : null, this.onTaken = null !== (Wt = Qt.onTaken) && void 0 !== Wt ? Wt : null, this.onPackFileFailed = null !== (Dt = Qt.onPackFileFailed) && void 0 !== Dt ? Dt : null, this.startupLeft = new Set(tt.startup);
        for (const Kt of tt.startup) this.request(Kt)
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
      drawnUrl(tt) {
        return this.drawn.get(tt)
      }
      request(tt) {
        const jt = this.pending.get(tt);
        if (!0 === (null === jt || void 0 === jt ? void 0 : jt.ask)) return;
        const bt = this.IJ(tt, !0);
        bt.recheck = void 0 !== jt;
        const dt = this.drawn.get(tt);
        if (void 0 !== dt) return bt.ED = !0, bt.recheck = !0, void this.fetch(tt, bt, dt);
        this.fetchWanted(tt, bt)
      }
      async refresh() {
        const tt = ++this.refreshes,
          jt = new Set;
        for (const Wt of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const tt of Wt) 0 === (tt & Kt.d) && jt.add(tt);
        const bt = [...jt];
        let dt;
        try {
          dt = await Promise.all(bt.map((tt => this.wanted(tt))))
        } catch {
          return null
        }
        if (tt !== this.refreshes) return null;
        const qt = {
          resent: 0,
          refetched: 0,
          delivered: bt.filter((tt => this.drawn.has(tt))).length
        };
        return bt.forEach(((tt, jt) => {
          const {
            url: bt,
            inPlaceOf: Kt
          } = dt[jt], Wt = this.pending.get(tt);
          if (void 0 !== Wt) {
            if (Wt.ED || void 0 === Wt.url) return void(Wt.recheck = !0);
            if (Wt.url === bt) return;
            qt.refetched++;
            const jt = this.IJ(tt, Wt.ask);
            return jt.recheck = Wt.recheck, void this.fetch(tt, jt, bt, Kt)
          }
          const Dt = this.written.get(tt);
          void 0 === Dt ? this.drawn.get(tt) !== (null !== bt && void 0 !== bt ? bt : void 0) && (qt.resent++, this.fetch(tt, this.IJ(tt, !1), bt, Kt)) : Dt.url !== (null !== bt && void 0 !== bt ? bt : "") && (Dt.attempt.recheck = !0)
        })), qt
      }
      taken(tt, jt) {
        const bt = new Set,
          dt = new Set;
        for (const qt of Array.from(jt)) 0 === (qt & Ct) ? bt.add(qt) : dt.add((qt & ~Ct) >>> 0);
        for (const [qt, Kt] of this.written) Kt.seq > tt || (this.written.delete(qt), bt.has(Kt.seq) ? this.refusedFile(qt, Kt) : this.takenFile(qt, Kt, !Kt.empty && !dt.has(Kt.seq)))
      }
      takenFile(tt, jt, bt) {
        const {
          attempt: dt
        } = jt;
        if (bt) {
          var qt;
          this.drawn.set(tt, jt.url), this.undrawn.delete(tt), void 0 !== dt.inPlaceOf ? this.refusedPack.set(tt, dt.inPlaceOf) : dt.ED || this.refusedPack.delete(tt), null === (qt = this.onTaken) || void 0 === qt || qt.call(this, tt, !0);
          const bt = this.pending.get(tt);
          if (!0 === (null === bt || void 0 === bt ? void 0 : bt.ED) && bt.url !== jt.url) {
            const bt = this.IJ(tt, !0);
            bt.ED = !0, bt.recheck = !0, this.fetch(tt, bt, jt.url)
          }
        } else {
          var Kt;
          this.drawn.has(tt) || this.undrawn.add(tt), null === (Kt = this.onTaken) || void 0 === Kt || Kt.call(this, tt, !1)
        }
        dt.recheck && this.resendIfChanged(tt)
      }
      refusedFile(tt, jt) {
        var bt, dt;
        if (null === (bt = this.onTaken) || void 0 === bt || bt.call(this, tt, !1), this.refusedPack.set(tt, jt.url), this.pending.has(tt)) return void(null === (dt = this.onPackFileFailed) || void 0 === dt || dt.call(this, tt, Tt(jt.url)));
        const qt = this.IJ(tt, jt.attempt.ask);
        qt.recheck = jt.attempt.recheck, this.afterRefusal(tt, qt, jt.url)
      }
      async afterRefusal(tt, jt, bt) {
        var dt;
        let qt;
        try {
          qt = await this.wanted(tt)
        } catch (Kt) {
          return void(this.pending.get(tt) === jt && this.giveUp(tt, jt, bt, Kt))
        }
        this.pending.get(tt) === jt && (qt.inPlaceOf !== bt ? jt.ask || (null !== (dt = qt.url) && void 0 !== dt ? dt : void 0) !== this.drawn.get(tt) ? this.fetch(tt, jt, qt.url, qt.inPlaceOf) : this.pending.delete(tt) : this.fallBack(tt, jt, bt, Tt(bt)))
      }
      IJ(tt, jt) {
        const bt = {
          url: void 0,
          ask: jt,
          ED: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(tt, bt);
        for (let dt = this.ready.length - 1; dt >= 0; dt--) this.ready[dt].file === tt && this.ready.splice(dt, 1);
        return bt
      }
      async wanted(tt) {
        const jt = await this.files.url(tt);
        return null !== jt && this.refusedPack.get(tt) === jt ? {
          url: await this.files.shippedUrl(tt),
          inPlaceOf: jt
        } : {
          url: jt,
          inPlaceOf: void 0
        }
      }
      fetchWanted(tt, jt) {
        const bt = this.files.url(tt);
        bt instanceof Promise ? bt.then((bt => {
          this.fetchFound(tt, jt, bt)
        }), (bt => {
          this.pending.get(tt) === jt && this.giveUp(tt, jt, "", bt)
        })) : this.fetchFound(tt, jt, bt)
      }
      fetchFound(tt, jt, bt) {
        null !== bt && this.refusedPack.get(tt) === bt ? Promise.resolve(this.files.shippedUrl(tt)).then((dt => {
          this.fetch(tt, jt, dt, bt)
        }), (dt => {
          this.pending.get(tt) === jt && this.giveUp(tt, jt, bt, dt)
        })) : this.fetch(tt, jt, bt)
      }
      fetch(tt, jt, bt, dt) {
        this.pending.get(tt) === jt && (jt.url = bt, jt.inPlaceOf = dt, null !== bt ? this.load(tt, jt, bt) : this.buildFile(tt, jt, "", Jt))
      }
      load(tt, jt, bt) {
        const dt = this.tJ.get(tt);
        (null === dt || void 0 === dt ? void 0 : dt.url) !== bt ? this.fetchFile(bt).then((dt => {
          var qt, Kt;
          this.pending.get(tt) === jt && (this.keptTotal += dt.byteLength - (null !== (qt = null === (Kt = this.tJ.get(tt)) || void 0 === Kt ? void 0 : Kt.glb.byteLength) && void 0 !== qt ? qt : 0), this.tJ.set(tt, {
            url: bt,
            glb: dt
          }), this.buildFile(tt, jt, bt, dt))
        }), (dt => {
          this.pending.get(tt) === jt && this.fallBack(tt, jt, bt, dt)
        })) : this.buildFile(tt, jt, bt, dt.glb)
      }
      buildFile(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Wt = dt.byteLength > 0 && (0, Kt.j)(bt) ? (tt | Kt.c) >>> 0 : tt;
        this.queueRecord(tt, jt, bt, dt, this.build(Wt, dt), qt)
      }
      queueRecord(tt, jt, bt, dt, Kt, Dt) {
        Kt.then((Kt => {
          if (this.pending.get(tt) !== jt) return;
          if (qt.u + (0, qt.Ce)(Kt.byteLength) > qt.Sc) return void this.ringRefused(tt, jt, bt, new Vt(`${nt(bt)}'s record is ${Kt.byteLength-Wt.c} bytes, past the cmd ring's ${qt.Sc}`), Dt);
          const Qt = {
            file: tt,
            url: bt,
            payload: Kt,
            glb: dt,
            attempt: jt
          };
          Dt ? this.ready.unshift(Qt) : this.ready.push(Qt)
        }))
      }
      async fallBack(tt, jt, bt, dt) {
        var qt;
        let Kt = null,
          Wt = dt;
        try {
          Kt = await this.files.shippedUrl(tt)
        } catch (Dt) {
          Wt = Dt
        }
        this.pending.get(tt) === jt && (null !== Kt && Kt !== bt ? (null === (qt = this.onPackFileFailed) || void 0 === qt || qt.call(this, tt, dt), jt.ask || this.drawn.get(tt) !== Kt ? (jt.url = Kt, jt.inPlaceOf = bt, this.load(tt, jt, Kt)) : this.pending.delete(tt)) : this.giveUp(tt, jt, bt, Wt))
      }
      ringRefused(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Kt.j)(bt) ? this.fallBack(tt, jt, bt, dt): this.giveUp(tt, jt, bt, dt, qt)
      }
      giveUp(tt, jt, bt, qt) {
        let Kt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: tt,
          url: nt(bt),
          error: qt,
          startup: this.startupLeft.has(tt)
        }), jt.ask || !this.drawn.has(tt) ? (0, dt.S)(qt) ? this.queueRecord(tt, jt, bt, Jt, Promise.resolve((0, Wt.m)(tt, (0, Dt.j)(qt))), Kt) : this.buildFile(tt, jt, bt, Jt, Kt) : this.pending.delete(tt)
      }
      async resendIfChanged(tt) {
        var jt;
        if (0 !== (tt & Kt.d)) return;
        let bt;
        try {
          bt = await this.wanted(tt)
        } catch {
          return
        }(null !== (jt = bt.url) && void 0 !== jt ? jt : void 0) === this.drawn.get(tt) || this.pending.has(tt) || this.written.has(tt) || this.fetch(tt, this.IJ(tt, !1), bt.url, bt.inPlaceOf)
      }
      drain(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === tt) return;
        let bt = 0,
          dt = 0;
        for (; dt < this.ready.length && bt < 262144;) {
          const Dt = this.ready[dt];
          if (this.written.has(Dt.file)) {
            dt++;
            continue
          }
          const Jt = this.nextSeq;
          new DataView(Dt.payload.buffer, Dt.payload.byteOffset, Dt.payload.byteLength).setUint32(Wt.g, Jt, !0);
          const pt = Dt.attempt.ED && Dt.glb.byteLength > 0 && this.drawn.get(Dt.file) === Dt.url;
          if (tt(Qt, pt ? 1 : 0, Dt.payload)) {
            if (this.nextSeq = Jt >= Ct - 1 ? 1 : Jt + 1, this.ready.splice(dt, 1), bt += Dt.payload.byteLength, this.pending.delete(Dt.file), this.startupLeft.delete(Dt.file), this.written.set(Dt.file, {
                seq: Jt,
                url: Dt.url,
                empty: 0 === Dt.glb.byteLength,
                attempt: Dt.attempt
              }), Dt.glb.byteLength > 0) try {
              var qt;
              null === (qt = this.onWritten) || void 0 === qt || qt.call(this, Dt.file, Dt.glb)
            } catch (Kt) {
              console.warn("ModelFeed: reading the file's images failed", Kt)
            }
          } else {
            if (null === jt || 0 === Dt.glb.byteLength || jt(Dt.payload.byteLength)) return;
            this.ready.splice(dt, 1);
            const tt = new Vt(`${nt(Dt.url)}'s record is ${Dt.payload.byteLength-Wt.c} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(Dt.file, Dt.attempt, Dt.url, tt, !0)
          }
        }
      }
    }

    function Tt(tt) {
      return new pt(`presentation refused ${nt(tt)}`)
    }

    function nt(tt) {
      return tt.startsWith("data:") ? `${tt.slice(0,Math.min(Math.max(tt.indexOf(","),5),64))},...` : tt
    }
  },
  42666: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      d: () => Kt,
      h: () => Jt,
      j: () => Dt,
      k: () => Ct,
      n: () => Qt
    });
    var dt = bt(2404),
      qt = bt(4431);
    const Kt = 2147483648,
      Wt = 1073741824;

    function Dt(tt) {
      return tt.startsWith("data:")
    }

    function Qt(tt) {
      let {
        onTableFailed: jt,
        packUrl: bt
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const dt = Ct();
      dt.catch((tt => {
        null === jt || void 0 === jt || jt(tt)
      }));
      const qt = async jt => (await dt).fileUrl((jt & ~Kt) >>> 0, tt);
      return {
        startup: [],
        url: async tt => {
          if (bt && 0 === (tt & Kt)) {
            const jt = await dt,
              qt = jt.filePackName(tt),
              Kt = null === qt || "lifeform" === jt.fileSource(tt) ? null : bt(qt);
            if (null !== Kt) return Kt
          }
          return qt(tt)
        },
        shippedUrl: qt
      }
    }

    function Ct() {
      return bt.e(50).then((() => bt(45300)))
    }
    async function Jt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return tt.startsWith("data:") ? (0, qt.b)(tt.slice(tt.indexOf(",") + 1), jt) : (0, dt.G)(tt, {
        spare: jt
      })
    }
  },
  42671: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt,
      g: () => Ct,
      j: () => Tt,
      m: () => pt,
      p: () => Vt,
      q: () => It
    });
    const dt = 826427981,
      qt = 1,
      Kt = 2,
      Wt = 44,
      Dt = 58,
      Qt = 8,
      Ct = 4;

    function Jt(tt, jt, bt) {
      const qt = (new TextEncoder).encode(bt),
        Kt = Qt + 4 * (jt.length + 2),
        Wt = new Uint8Array(Kt + (qt.byteLength + 3 & -4)),
        Dt = new DataView(Wt.buffer);
      return Dt.setUint32(0, tt, !0), Dt.setUint32(Qt, dt, !0), jt.forEach(((tt, jt) => {
        Dt.setUint32(Qt + 4 * (jt + 1), tt, !0)
      })), Dt.setUint32(Kt - 4, qt.byteLength, !0), Wt.set(qt, Kt), Wt
    }

    function Vt(tt, jt) {
      return Jt(tt, [Kt], jt)
    }

    function pt(tt, jt) {
      return Jt(tt, [qt, Dt], jt)
    }

    function It(tt, jt) {
      return Jt(tt, [qt, Wt], jt)
    }

    function Tt(tt) {
      const jt = Qt;
      if (tt.byteLength < jt + 12) return !1;
      const bt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      return bt.getUint32(jt, !0) === dt && bt.getUint32(jt + 4, !0) === qt && bt.getUint32(jt + 8, !0) === Wt
    }
  },
  42558: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt,
      g: () => Jt,
      i: () => Wt,
      k: () => Qt
    });
    var dt = bt(37546);
    class qt extends Error {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${tt}: the module trapped${bt?" in an earlier call":""}: ${String(jt)}`, {
          cause: jt
        }), this.site = tt, this.trap = jt, this.earlier = bt, this.name = "ModuleTrapError", jt instanceof Error && void 0 !== jt.stack && (this.stack = `${this.name}: ${this.message}\n${jt.stack}`)
      }
    }
    const Kt = new WeakMap;

    function Wt(tt) {
      return Kt.has(tt)
    }

    function Dt(tt, jt) {
      Kt.has(tt) || Kt.set(tt, jt)
    }

    function Qt(tt, jt) {
      return !!(0, dt.h)(jt) && (Dt(tt, jt), !0)
    }
    const Ct = [
      ["error", tt => tt.error],
      ["unhandledrejection", tt => tt.reason]
    ];

    function Jt(tt, jt, bt) {
      let Wt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Kt.has(tt) ? Promise.reject(new qt(jt, Kt.get(tt), !0)) : new Promise(((Kt, Qt) => {
        const Jt = bt => {
            Dt(tt, bt), It(), Qt(new qt(jt, bt))
          },
          Vt = tt => {
            tt instanceof WebAssembly.RuntimeError ? Jt(tt) : (It(), Qt(tt))
          },
          pt = Ct.map((tt => {
            let [jt, bt] = tt;
            return [jt, tt => {
              const jt = bt(tt);
              (0, dt.h)(jt) && Jt(jt)
            }]
          })),
          It = () => {
            for (const [tt, jt] of pt) null === Wt || void 0 === Wt || Wt.removeEventListener(tt, jt)
          };
        for (const [tt, jt] of pt) null === Wt || void 0 === Wt || Wt.addEventListener(tt, jt);
        let Tt;
        try {
          Tt = bt()
        } catch (nt) {
          return void Vt(nt)
        }
        Tt.then((tt => {
          It(), Kt(tt)
        }), Vt)
      }))
    }
  },
  42587: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => ct,
      E: () => mt,
      F: () => Lt,
      I: () => yt,
      K: () => xt,
      O: () => Mt,
      Q: () => Ut,
      S: () => kt,
      U: () => Gt,
      W: () => gt,
      X: () => Zt,
      Y: () => et,
      Z: () => ft,
      e: () => St,
      i: () => Nt,
      m: () => ut,
      n: () => ht,
      p: () => Yt,
      t: () => Ot,
      w: () => lt
    });
    var dt = bt(193),
      qt = bt(16),
      Kt = bt(4829),
      Wt = bt(108),
      Dt = bt(322),
      Qt = bt(27),
      Ct = bt(307),
      Jt = bt(42551),
      Vt = bt(42560),
      pt = bt(37968),
      It = bt(42592),
      Tt = (bt(42576), bt(42690)),
      nt = bt(42618),
      ot = bt(42565);
    const rt = "wasmJoinBuild";
    let it = null,
      Rt = null,
      zt = null;

    function lt(tt) {
      zt = tt
    }
    let Bt = !1;

    function Yt() {
      Bt = !0
    }

    function Nt() {
      return Bt
    }
    let vt = !1;

    function Ot() {
      vt = !0
    }

    function St() {
      return vt
    }

    function Mt() {
      return zt
    }
    let Ht = null;

    function ct(tt) {
      Ht = tt, (0, Dt.d)(tt)
    }
    const st = "wasmClientRenderLost";

    function mt() {
      Qt.j.setItem(st, !0)
    }

    function et() {
      return !0 === Qt.j.getItem(st)
    }

    function Ut() {
      return Ht
    }

    function Gt() {
      if (null === it) {
        Qt.f.removeItem("wasmLastPick"), Qt.f.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Dt.k)(), it = (0, Ct.n)().then((() => (0, Jt.u)(It.e))).then((tt => (null === tt || (0, Jt.n)(tt) || (Rt = Tt.b[tt.backend], qt.e.followGameGpu("webgpu" === tt.backend ? tt.adapter : null), "webgpu" === tt.backend && (0, nt.f)()), tt)))
      }
      return it
    }

    function xt() {
      return Rt
    }

    function ht(tt) {
      return tt ? tt.load() : Promise.resolve().then((function() {
        var tt = new Error("Cannot find module '@bloxd/wasm/client'");
        throw tt.code = "MODULE_NOT_FOUND", tt
      })).then((tt => tt.bloxdWasmClient))
    }

    function Zt(tt) {
      Qt.f.setItem(rt, tt)
    }

    function Pt(tt, jt) {
      const bt = Qt.f.getItem(rt);
      return null === bt ? function(tt) {
        if (void 0 !== (0, dt.d)(tt, "webgpu") && (0, Jt.t)()) return "webgpu";
        return !1 === (0, Wt.q)() ? "webgl1" : "webgl"
      }(tt) : "none" === bt ? null : "string" === typeof bt && void 0 !== (0, dt.d)(tt, bt) ? bt : (jt && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(bt)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function ut() {
      if (null === It.e) return ht(null);
      const tt = Pt(It.e, !0);
      return null === tt ? null : It.e[tt]()
    }

    function gt() {
      null === it && null !== It.e && "webgl" === Pt(It.e, !1) && (0, ot.d)()
    }
    let Xt = null,
      Et = null,
      Ft = null;

    function yt() {
      return Xt ??= Gt().then((async tt => {
        const jt = null !== tt && !(0, Jt.n)(tt),
          bt = {
            indirectHangs: jt && await (0, Jt.E)(tt, window.location.search),
            storagePullBreaks: jt && (0, Jt.M)(tt, window.location.search),
            splitPassBreaks: jt && (0, Jt.K)(tt, window.location.search),
            earlySky: jt && (0, Jt.C)(tt, window.location.search),
            instancedTerrain: jt ? (0, Jt.F)(tt, window.location.search) : null,
            cellLight: jt && await (0, Kt.k)("cellLight"),
            framesAhead: (0, Jt.l)(window.location.search, jt ? tt : null),
            webGpuRestores: !jt || (0, Jt.N)(tt, (0, pt.c)()),
            bufferCopiesCrash: jt && (0, Jt.A)(tt, window.location.search),
            firstVertex: jt ? (0, Vt.e)(tt.backend, window.location.search) : void 0
          };
        return Et = bt.indirectHangs, Ft = !bt.webGpuRestores, bt
      })), Xt
    }

    function Lt() {
      return Et
    }

    function kt() {
      return Ft
    }
    async function ft() {
      const tt = null === it ? null : await it;
      return null !== tt && (0, Jt.n)(tt) && (it = null, Xt = null, Et = null, Ft = null), Gt()
    }
  },
  42692: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt,
      e: () => Ct
    });
    var dt = bt(37577),
      qt = bt(42531),
      Kt = bt(5130),
      Wt = bt(307),
      Dt = bt(37968);
    async function Qt(tt, jt) {
      return await Promise.all([(0, Kt.j)(void 0, !0), (0, Wt.n)()]), (0, dt.m)(tt, qt.i, {
        ...jt,
        memoryMaximumBytes: (0, Dt.o)()
      })
    }
    async function Ct() {
      return await (0, Kt.j)(void 0, !0), (0, dt.p)((0, Dt.o)())
    }
  },
  42560: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => Kt
    });
    var dt = bt(261);
    const qt = "provokingVertex";

    function Kt(tt, jt) {
      if ("webgl" !== tt) return;
      const bt = new URLSearchParams(jt).get(qt);
      return "first" === bt || "last" !== bt && null
    }
    const Wt = new WeakSet;

    function Dt(tt, jt) {
      var bt, qt;
      let Kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (bt = null === (qt = globalThis.navigator) || void 0 === qt ? void 0 : qt.userAgent) && void 0 !== bt ? bt : "";
      try {
        !1 === jt || Wt.has(tt) || (Wt.add(tt), tt.addEventListener("webglcontextrestored", (() => {
          Dt(tt, jt, Kt)
        })));
        const bt = tt.getContext("webgl2");
        if (null === bt || bt.isContextLost()) return !1;
        if (!(null !== jt && void 0 !== jt ? jt : function(tt, jt) {
            var bt, qt;
            const Kt = tt.getExtension("WEBGL_debug_renderer_info");
            if (null === Kt) return !1;
            return function(tt, jt, bt) {
              return bt.includes("Windows") && "adreno_6" === (0, dt.f)(tt, jt)
            }(String(null !== (bt = tt.getParameter(Kt.UNMASKED_VENDOR_WEBGL)) && void 0 !== bt ? bt : ""), String(null !== (qt = tt.getParameter(Kt.UNMASKED_RENDERER_WEBGL)) && void 0 !== qt ? qt : ""), jt)
          }(bt, Kt))) return !1;
        const qt = bt.getExtension("WEBGL_provoking_vertex");
        return null !== qt && (qt.provokingVertexWEBGL(qt.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Qt) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Qt), !1
      }
    }
  },
  42567: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct,
      c: () => Dt,
      d: () => Jt,
      h: () => Wt
    });
    var dt = bt(345),
      qt = bt(662);
    let Kt;

    function Wt(tt) {
      var jt;
      const bt = Kt;
      return Kt = void 0, null !== (jt = Qt(tt)) && void 0 !== jt ? jt : bt
    }

    function Dt(tt) {
      try {
        const jt = Qt(tt);
        void 0 !== jt && (Kt = jt, (0, qt.e)((0, dt.q)(jt.reason, jt.message)))
      } catch (jt) {
        console.warn("Couldn't keep the WebGPU loss's cause", jt)
      }
    }

    function Qt(tt) {
      var jt;
      const bt = null === tt || void 0 === tt || null === (jt = tt.NDt) || void 0 === jt ? void 0 : jt.call(tt),
        dt = null === tt || void 0 === tt ? void 0 : tt.YDt();
      if (void 0 === dt) return;
      const qt = new Error(dt);
      return void 0 !== bt && (qt.reason = bt), qt
    }

    function Ct(tt) {
      return tt instanceof Error ? tt : void 0
    }

    function Jt(tt, jt) {
      return "lost" !== tt && "frames_refused" !== tt ? {} : (0, dt.q)("frames_refused" === tt ? tt : null === jt || void 0 === jt ? void 0 : jt.reason, null === jt || void 0 === jt ? void 0 : jt.message)
    }
  },
  42612: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => St,
      g: () => Yt,
      h: () => Bt,
      k: () => lt,
      l: () => Ot,
      n: () => st,
      p: () => ct,
      q: () => mt
    });
    var dt = bt(5593),
      qt = bt(42618),
      Kt = bt(35297);
    const Wt = 1,
      Dt = 18,
      Qt = 19,
      Ct = 20,
      Jt = 21,
      Vt = 22,
      pt = 23,
      It = {
        [Wt]: "link",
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
        [Dt]: "retry linked",
        [Qt]: "fallback linked",
        [Ct]: "fallback failed",
        [Jt]: "link stalled",
        [Vt]: "link left pending",
        [pt]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Tt(tt, jt, bt) {
      return tt === Dt ? "program retry" : tt === Wt ? "program link" : tt === Jt ? "program link stall" : tt === Vt ? "program link pending" : tt === Qt || tt === Ct || tt === pt ? `program ${jt} ${bt}` : "program"
    }
    const nt = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      ot = {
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
      rt = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      it = {
        11: "none read after view",
        12: "some read after view"
      },
      Rt = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...it
      },
      zt = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function lt(tt, jt) {
      return tt === dt.l.RenderSerialLinks && void 0 !== it[jt]
    }

    function Bt(tt, jt) {
      return tt === dt.l.RenderInternal && (jt >>> 8 & 255) === Vt
    }

    function Yt(tt, jt) {
      return tt === dt.l.RenderSerialLinks && void 0 !== zt[15 & jt]
    }
    const Nt = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function vt(tt, jt) {
      var bt;
      return null !== (bt = tt[jt]) && void 0 !== bt ? bt : (0, Kt.b)(jt)
    }

    function Ot() {
      return (0, Kt.b)((0, qt.b)())
    }

    function St(tt, jt) {
      switch (tt) {
        case dt.l.RenderSceneRowNotDrawn:
          return {
            words: ` ${vt(ot,jt)}`, instance: String(jt), group: String(tt)
          };
        case dt.l.RenderChunkMeshNotDrawn: {
          const bt = 0 === (128 & jt) ? "" : " shortage",
            dt = jt >>> 8;
          return {
            words: ` ${vt(rt,127&jt)}${bt}${0===dt?"":` kind ${(0,Kt.b)(dt)}`}`,
            instance: String(jt),
            group: String(tt)
          }
        }
        case dt.l.RenderInternal: {
          const bt = vt(nt, 255 & jt),
            dt = jt >>> 8 & 255;
          if (0 === dt) return {
            words: ` ${bt}`,
            instance: String(jt),
            group: String(tt)
          };
          const qt = vt(It, dt),
            Wt = jt >>> 16;
          return {
            words: ` ${bt} ${qt} program ${(0,Kt.b)(Wt)}`,
            instance: `${bt} ${qt} ${Wt}`,
            group: Tt(dt, qt, bt),
            gpuDetails: {
              programFailure: qt,
              program: String(Wt)
            }
          }
        }
        case dt.l.RenderSerialLinks: {
          if (Yt(tt, jt)) {
            const tt = function(tt) {
              const jt = (jt, bt) => (0, Kt.b)(tt >>> jt & (1 << bt) - 1),
                bt = tt >>> 30 & 1 ? " restored" : "";
              return `link census ${zt[15&tt]} linked ${jt(22,8)} failed ${jt(4,6)} retried ${jt(10,6)} fallback ${jt(16,6)}${bt}`
            }(jt);
            return {
              words: ` ${tt}`,
              instance: String(15 & jt),
              group: "link census",
              gpuDetails: {
                linkCensus: tt
              }
            }
          }
          const bt = vt(Rt, jt);
          return {
            words: ` ${bt}`,
            instance: String(jt),
            group: String(tt),
            gpuDetails: {
              serialLinks: bt
            }
          }
        }
        case dt.l.RenderGlErrorAfterRestore: {
          const bt = vt(Nt, 65535 & jt),
            dt = jt >>> 16,
            qt = 65535 !== dt;
          return {
            words: ` ${bt}${qt?` program ${(0,Kt.b)(dt)}`:""}`,
            instance: String(jt),
            group: String(tt),
            gpuDetails: qt ? {
              glError: bt,
              program: String(dt)
            } : {
              glError: bt
            }
          }
        }
        default:
          return null
      }
    }
    const Mt = 2,
      Ht = new Map;

    function ct(tt) {
      let {
        group: jt,
        instance: bt
      } = tt, dt = Ht.get(jt);
      return void 0 === dt && (dt = [], Ht.set(jt, dt)), !dt.includes(bt) && (dt.length >= Mt || (dt.push(bt), !1))
    }

    function st() {
      return Ht.size > 0
    }

    function mt() {
      Ht.clear()
    }
  },
  42592: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      e: () => Kt
    });
    var dt = bt(42601);
    const qt = new WeakSet;
    const Kt = {
        webgpu: async () => (function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === tt || qt.has(tt.prototype)) return;
          qt.add(tt.prototype);
          const jt = tt.prototype.requestDevice;
          tt.prototype.requestDevice = function(tt) {
            var bt;
            const qt = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.requiredLimits) && void 0 !== bt ? bt : {},
              Kt = Object.keys(qt).filter((tt => !(tt in this.limits)));
            if (0 === Kt.length) return jt.call(this, tt);
            const Wt = Object.fromEntries(Object.entries(qt).filter((tt => {
              let [jt] = tt;
              return jt in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Kt.join(", ")}`), (0, dt.reportDroppedRequiredLimits)(Kt), jt.call(this, {
              ...tt,
              requiredLimits: Wt
            })
          }
        }(), (await bt.e(8).then((() => bt(54980)))).bloxdWasmWebgpu),
        webgl: async () => (await bt.e(6).then((() => bt(54995)))).bloxdWasmWebgl,
        webgl1: async () => (await bt.e(7).then((() => bt(55008)))).bloxdWasmWebgl1
      },
      Wt = async () => (await bt.e(5).then((() => bt(55022)))).compileAnimationPackInWasm
  },
  42654: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => rt,
      f: () => ot,
      i: () => lt
    });
    var dt = bt(7605),
      qt = bt(19),
      Kt = bt(4994),
      Wt = bt(5593),
      Dt = bt(7597),
      Qt = bt(42657);

    function Ct(tt, jt) {
      const bt = (0, Dt.e)(jt.variants);
      return tt.setShaderPack(bt.variantFlags, bt.hooks, bt.moduleCodes, (0, Qt.w)(jt.layers), Qt.n[jt.policy], jt.keepCircleShadows)
    }
    const Jt = 0,
      Vt = 1,
      pt = 2,
      It = "shaderPack:failedToCompile",
      Tt = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      nt = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function ot(tt, jt, bt) {
      var dt;
      const qt = null !== (dt = null === tt || void 0 === tt ? void 0 : tt.reason) && void 0 !== dt ? dt : "none";
      return Tt.has(qt) ? {
        messageKey: jt ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === qt && "override" === (null === tt || void 0 === tt ? void 0 : tt.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: nt.has(qt) && !bt ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class rt extends Error {
      constructor(tt) {
        super(`the shader pack can't run in this game: ${tt}`), this.messageKey = tt, this.name = "ShaderPackJoinError"
      }
    }
    const it = "strict";
    class Rt {
      constructor(tt) {
        this.deps = tt, this.pagePack = void 0, this.loaded = null, this.policy = it, this.failedPolicies = new Set, this.failedModelPolicies = new Set, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1, this.pagePack = tt.load().catch((jt => (tt.warn("the shader pack could not load: the game draws without it", jt), {
          status: "none"
        }))).then((tt => (this.loaded = tt, "active" === tt.status && (this.handOverToPreviews(tt), null !== tt.harnessPolicy && (this.policy = tt.harnessPolicy, this.handOver())), tt)))
      }
      async join(tt) {
        this.leave();
        const jt = this.game,
          [bt, qt] = await Promise.all([this.pagePack, this.policyOf(tt)]);
        if (jt !== this.game || "none" === bt.status) return null;
        const Kt = "active" === bt.status ? bt.pack.variants : bt.variants,
          Wt = (0, dt.m)(Kt, qt);
        if (Wt && "active" === bt.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Wt) {
          const tt = this.cantRun(bt, qt);
          if (null !== tt) return tt
        } else if ("blocked" === bt.status || null === this.deps.core) return null;
        return this.policy = qt, this.handOver(), Wt && this.refused ? It : (this.joined = !0, this.offInThisGame = !Wt, null)
      }
      async replay(tt) {
        const jt = await this.join(tt);
        null === jt ? this.playable() : this.deps.failInGame(jt)
      }
      cantRun(tt, jt) {
        const {
          core: bt,
          noWebGpu: dt
        } = this.deps;
        if ("blocked" === tt.status) {
          return "shaderPack:failedUnchecked" === tt.messageKey && null === bt && dt.noAdapter ? dt.messageKey : tt.messageKey
        }
        return this.refused || this.failedPolicies.has(jt) ? It : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var tt;
        return this.runsInJoinedGame() && "active" === (null === (tt = this.loaded) || void 0 === tt ? void 0 : tt.status) ? function(tt, jt) {
          const bt = tt.filter((tt => (0, dt.m)([tt], jt))),
            qt = tt => bt.some((jt => jt[tt]));
          return {
            sceneDepth: qt("sceneDepth"),
            sunShadow: qt("sunShadow"),
            airShadow: qt("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        this.joined && !this.playing && (this.playing = !0, this.failedWhileJoining ? this.fail(It) : (null !== this.couldntRun ? this.notify(Kt.c, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame"), this.failedModelPolicies.has(this.policy) && this.notifyModelFallback()))
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.modelsNotified = !1
      }
      coreErrors(tt) {
        for (const {
            code: jt,
            detail: bt
          }
          of tt)
          if (jt === Wt.l.RenderShaderPackNotRun) switch (255 & bt) {
            case Jt:
              this.refused = !0, this.failed();
              break;
            case Vt:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case pt:
              this.failedModelPolicies.add(this.policy), this.playing && this.notifyModelFallback()
          }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(It) : this.failedWhileJoining = !0)
      }
      fail(tt) {
        this.leave(), this.deps.failInGame(tt)
      }
      notifyModelFallback() {
        this.modelsNotified || (this.modelsNotified = !0, this.notify("shaderPack:modelsWithoutPack"))
      }
      notify(tt, jt) {
        const bt = this.game;
        this.deps.notify(tt, (() => bt === this.game && this.joined), jt)
      }
      handOver() {
        var tt;
        const {
          core: jt
        } = this.deps;
        null !== jt && "active" === (null === (tt = this.loaded) || void 0 === tt ? void 0 : tt.status) && (Ct(jt, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(tt) {
        let {
          pack: jt,
          harnessPolicy: bt
        } = tt;
        const {
          previews: dt
        } = this.deps;
        null !== dt && Ct(dt, {
          ...jt,
          policy: null !== bt && void 0 !== bt ? bt : it
        })
      }
      policyOf(tt) {
        return this.deps.policyOf(tt).catch((tt => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", tt), it)))
      }
    }
    const zt = "wasmShaderPackNotice";

    function lt(tt, jt, bt, dt) {
      return qt.k.subscribe(zt, (tt => {
        let {
          translationKey: jt,
          stillCurrent: bt,
          reasonKey: dt
        } = tt;
        bt() && qt.k.kC("chat", (0, Kt.i)(jt, dt))
      })), new Rt({
        load: Bt,
        policyOf: Yt,
        core: tt,
        previews: jt,
        noWebGpu: bt,
        notify: (tt, jt, bt) => {
          const dt = {
            translationKey: tt,
            stillCurrent: jt,
            reasonKey: bt
          };
          qt.k.kC(zt, dt, !0)
        },
        failInGame: tt => {
          qt.k.kC(Kt.e, tt)
        },
        warn: dt
      })
    }
    async function Bt() {
      const [{
        shaderPackPage: tt,
        harnessShaderPackMode: jt
      }, {
        shaderPackTextures: dt
      }] = await Promise.all([bt.e(138).then((() => bt(40710))), bt.e(139).then((() => bt(7588)))]), qt = await tt.load();
      return "active" !== qt.status ? qt : {
        status: "active",
        pack: {
          variants: qt.pack.variants,
          layers: dt().layers,
          keepCircleShadows: qt.pack.keepCircleShadows
        },
        harnessPolicy: jt()
      }
    }
    async function Yt(tt) {
      var jt;
      const [{
        shaderPackPage: dt,
        harnessShaderPackMode: qt
      }, {
        getShaderPackPolicy: Kt
      }] = await Promise.all([bt.e(138).then((() => bt(40710))), bt.e(108).then((() => bt(45255)))]);
      return await dt.load(), null !== (jt = qt()) && void 0 !== jt ? jt : Kt(tt)
    }
  },
  42678: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt,
      e: () => ot,
      h: () => Qt,
      i: () => Ct,
      l: () => Jt,
      m: () => pt
    });
    var dt = bt(37613),
      qt = bt(42686);
    const Kt = "atlas:",
      Wt = 3e4;
    class Dt extends Error {
      constructor(tt, jt) {
        super(`fetching ${tt} answered HTTP ${jt}`), this.url = tt, this.status = jt, this.name = "TerrainTextureFetchError"
      }
    }

    function Qt(tt) {
      if (!tt.startsWith(Kt)) return null;
      const jt = Number(tt.slice(Kt.length));
      return Number.isInteger(jt) && jt >= 0 ? jt : null
    }
    async function Ct() {
      const tt = await bt.e(235).then((() => bt(35575)));
      return {
        atlasSheets: tt.blockAtlasUrls,
        texture: jt => {
          var bt, dt, Kt;
          return null !== (bt = null !== (dt = null !== (Kt = tt.animatedBlockTextures[jt]) && void 0 !== Kt ? Kt : tt.rotatedBlockTextures[jt]) && void 0 !== dt ? dt : qt.d[jt]) && void 0 !== bt ? bt : null
        }
      }
    }
    async function Jt(tt) {
      const jt = new AbortController,
        bt = setTimeout((() => {
          jt.abort(new DOMException(`${tt} took over ${Wt} ms`, "TimeoutError"))
        }), Wt);
      let dt;
      try {
        const bt = await fetch(tt, {
          signal: jt.signal
        });
        if (!bt.ok) throw new Dt(tt, bt.status);
        dt = await bt.blob()
      } finally {
        clearTimeout(bt)
      }
      const qt = await createImageBitmap(dt, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return pt(qt)
      } finally {
        qt.close()
      }
    }
    const Vt = 8192;

    function pt(tt) {
      const {
        width: jt,
        height: bt
      } = tt, qt = Math.max(1, Math.min(bt, Vt)), Kt = (0, dt.h)(jt, qt, {
        willReadFrequently: !0
      });
      if (!Kt) throw new Error("no 2D context to read the texture back");
      Kt.globalCompositeOperation = "copy";
      const Wt = new Uint8Array(jt * bt * 4);
      for (let dt = 0; dt < bt; dt += qt) {
        const Dt = Math.min(qt, bt - dt);
        Kt.drawImage(tt, 0, dt, jt, Dt, 0, 0, jt, Dt), Wt.set(Kt.getImageData(0, 0, jt, Dt).data, dt * jt * 4)
      }
      return {
        width: jt,
        height: bt,
        pixels: Wt
      }
    }
    async function It(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Jt;
      const dt = [],
        qt = await Promise.all(tt.map((async tt => {
          var qt, Wt;
          const Dt = null !== (qt = null === (Wt = jt.decoded) || void 0 === Wt ? void 0 : Wt.call(jt, tt)) && void 0 !== qt ? qt : null,
            Ct = null === Dt ? function(tt, jt) {
              if (tt.startsWith(Kt)) {
                var bt;
                const dt = Qt(tt);
                return null === dt ? null : null !== (bt = jt.atlasSheets[dt]) && void 0 !== bt ? bt : null
              }
              return jt.texture(tt)
            }(tt, jt) : null,
            Jt = null !== Dt && void 0 !== Dt ? Dt : null === Ct ? null : bt(Ct);
          if (null === Jt) return dt.push({
            name: tt,
            url: Ct,
            error: new Error(`no URL for terrain texture ${tt}`)
          }), null;
          try {
            const jt = await Jt;
            if (jt.pixels.byteLength !== jt.width * jt.height * 4) throw new Error(`decoded ${jt.pixels.byteLength} bytes for ${jt.width}x${jt.height} texels`);
            return {
              name: tt,
              texture: jt
            }
          } catch (Vt) {
            return dt.push({
              name: tt,
              url: Ct,
              error: Vt
            }), null
          }
        }))),
        Wt = qt.filter((tt => null !== tt)),
        Dt = new Uint32Array(2 * Wt.length);
      Wt.forEach(((tt, jt) => {
        let {
          texture: bt
        } = tt;
        Dt[2 * jt] = bt.width, Dt[2 * jt + 1] = bt.height
      }));
      return {
        handOver: {
          names: Wt.map((tt => {
            let {
              name: jt
            } = tt;
            return jt
          })),
          textures: Wt.map((tt => {
            let {
              texture: jt
            } = tt;
            return jt.pixels
          })),
          sizes: Dt
        },
        failures: dt
      }
    }
    const Tt = [2e3, 1e4, 3e4, 6e4, 12e4];

    function nt() {}
    class ot {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tt,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = tt, this.retryMs = jt, this.keepBelow = bt, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ct,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const dt = ++this.started,
          qt = {
            decode: bt.decode,
            wholeAtlas: bt.wholeAtlas
          };
        return this.loadAndHandOver(jt, qt, tt, (() => {
          var tt;
          return dt < this.landed || !1 === (null === (tt = bt.wanted) || void 0 === tt ? void 0 : tt.call(bt))
        }), {
          onTaken: (tt, bt) => {
            this.landed = dt, this.current = {
              mine: dt,
              sources: jt,
              load: qt,
              tJ: tt,
              failed: bt
            }
          }
        })
      }
      restore(tt) {
        var jt;
        const bt = this.current;
        if (null === bt) return Promise.resolve(null);
        if ((null === (jt = this.restoring) || void 0 === jt ? void 0 : jt.mine) === bt.mine) return this.restoring.done;
        const dt = {
          mine: bt.mine,
          done: this.restoreLanded(bt, tt).finally((() => {
            this.restoring === dt && (this.restoring = null)
          }))
        };
        return this.restoring = dt, dt.done
      }
      async restoreLanded(tt, jt) {
        const bt = () => this.landed !== tt.mine,
          {
            tJ: dt
          } = tt;
        if (null !== dt) return this.stopped() ? null : this.core.setTerrainTextures(dt.names, dt.textures, dt.sizes);
        let qt = jt;
        for (let Kt = 0;; Kt++) {
          const jt = this.retryMs.at(Kt),
            dt = {
              allOrNothingExcept: void 0 === jt ? void 0 : tt.failed
            },
            Wt = await this.loadAndHandOver(tt.sources, tt.load, qt, bt, dt);
          if (!1 !== Wt || void 0 === jt || this.stopped()) return Wt;
          if (qt = nt, await new Promise((tt => {
              setTimeout(tt, jt)
            })), bt()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Kt = this.core.terrainTextureNames();
        var Wt;
        if (0 === Kt.length) return null === (Wt = qt.onTaken) || void 0 === Wt || Wt.call(qt, null, new Set), !0;
        let Dt, Ct;
        try {
          Dt = await tt(), Ct = await It(Kt, Dt, jt.decode)
        } catch (ot) {
          return dt() ? null : (bt({
            name: null,
            url: null,
            error: ot
          }), !1)
        }
        if (dt() || this.stopped()) return null;
        for (const Qt of Ct.failures) bt(Qt);
        const Jt = qt.allOrNothingExcept;
        if (void 0 !== Jt && Ct.failures.some((tt => {
            let {
              name: jt
            } = tt;
            return null === jt || !Jt.has(jt)
          })) || !0 === jt.wholeAtlas && Ct.failures.some((tt => {
            let {
              name: jt
            } = tt;
            return null === jt || null !== Qt(jt)
          }))) return !1;
        const {
          handOver: Vt
        } = Ct, pt = function(tt) {
          return tt.textures.reduce(((tt, jt) => tt + jt.byteLength), 0)
        }(Vt) < this.keepBelow, Tt = this.core.setTerrainTextures(Vt.names, Vt.textures, Vt.sizes, pt ? void 0 : () => {
          !async function(tt, jt) {
            await jt;
            for (const {
                buffer: dt
              }
              of tt) {
              const tt = dt;
              var bt;
              if (!tt.detached) null === (bt = tt.transfer) || void 0 === bt || bt.call(tt, 0)
            }
          }(Vt.textures, Dt.heldUntil)
        });
        if (Tt) {
          var nt;
          const tt = new Set(Ct.failures.flatMap((tt => {
            let {
              name: jt
            } = tt;
            return null === jt ? [] : [jt]
          })));
          null === (nt = qt.onTaken) || void 0 === nt || nt.call(qt, pt ? Vt : null, tt)
        }
        return Tt
      }
    }
  },
  35399: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Ct,
      f: () => Vt,
      j: () => Jt
    });
    var dt = bt(261),
      qt = bt(75),
      Kt = bt(108),
      Wt = bt(106),
      Dt = bt(665);
    const Qt = new Set(["mali_bifrost"]);

    function Ct() {
      if (Dt.e) return;
      const tt = (0, qt.pageOperatingSystem)();
      if ("android" !== tt && "windows" !== tt || (0, Dt.d)("webgl_default")) return;
      if ("windows" === tt) return tt => "qualcomm" === (0, qt.normaliseGpuVendor)((0, Wt.e)(tt).vendor);
      const jt = (0, Kt.l)(),
        bt = null === jt ? (0, dt.r)() : (0, dt.f)(jt.vendor, jt.renderer);
      return null !== bt && Qt.has(bt) ? tt => (0, dt.l)((0, Wt.e)(tt).vendor, bt) : void 0
    }

    function Jt(tt, jt) {
      return tt ? () => !0 : jt()
    }
    async function Vt(tt) {
      try {
        const jt = Jt(tt, Ct),
          bt = navigator.gpu;
        if (void 0 === jt || void 0 === bt) return !1;
        const dt = await (0, Wt.p)(bt, {
          seed: !1,
          compatibility: jt
        });
        return "string" !== typeof dt && dt.compatibility && !(0, Wt.j)(dt.adapter)
      } catch (jt) {
        return console.error("WebGPU compatibility-mode adapter request failed.", jt), !1
      }
    }
  },
  42618: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Qt,
      f: () => Ct
    });
    var dt = bt(75),
      qt = bt(5140);
    const Kt = "webgpuPipeline";

    function Wt(tt) {
      return tt.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let Dt = null;

    function Qt() {
      if (null === Dt) try {
        tt = (0, dt.getBrowserName)(), jt = (0, dt.getBrowserVersion)(), bt = (0, dt.getOperatingSystem)(), qt = (0, dt.getOperatingSystemVersion)(), Dt = `${tt.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===jt?"unknown":Wt(jt)}-${bt}${void 0===qt?"":`_${Wt(qt)}`}`
      } catch (Kt) {
        console.warn("The user agent couldn't be read for its browser code", Kt), Dt = "unknown"
      }
      var tt, jt, bt, qt;
      return Dt
    }

    function Ct() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const jt = `WGPU-${Qt()}`,
        dt = (tt, dt) => {
          const {
            reason: Wt,
            message: Dt
          } = dt, Qt = String(Dt);
          if ((0, qt.t)(Wt, Qt)) return;
          const Ct = {
            pipeline: null !== tt && void 0 !== tt ? tt : "",
            reason: String(Wt),
            browserMessage: Qt
          };
          Promise.resolve().then((() => bt(42601))).then((tt => {
            let {
              reportCrash: bt
            } = tt;
            bt({
              kind: "coreError",
              code: jt,
              site: Kt,
              fatal: !1,
              message: `${Ct.pipeline} ${Ct.reason}: ${Ct.browserMessage}`,
              details: Ct,
              error: dt
            })
          })).catch((tt => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", tt)
          }))
        },
        Wt = tt.createRenderPipelineAsync;
      tt.createRenderPipelineAsync = function(tt) {
        return Wt.call(this, tt).catch((jt => {
          throw dt(tt.label, jt), jt
        }))
      };
      const Dt = tt.createComputePipelineAsync;
      tt.createComputePipelineAsync = function(tt) {
        return Dt.call(this, tt).catch((jt => {
          throw dt(tt.label, jt), jt
        }))
      }
    }
  },
  42565: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      h: () => Qt
    });
    var dt = bt(108);
    let qt = !1;

    function Kt() {
      let tt = null;
      try {
        return tt = document.createElement("canvas").getContext("webgl2"), null !== tt
      } catch {
        return !1
      } finally {
        try {
          var jt, bt;
          null === (jt = tt) || void 0 === jt || null === (bt = jt.getExtension("WEBGL_lose_context")) || void 0 === bt || bt.loseContext()
        } catch {}
      }
    }

    function Wt() {
      "hidden" === document.visibilityState && (qt = !1, document.removeEventListener("visibilitychange", Wt))
    }

    function Dt() {
      qt || "visible" !== document.visibilityState || !(0, dt.p)() && !Kt() || (qt = !0, document.addEventListener("visibilitychange", Wt))
    }

    function Qt() {
      return qt || Kt()
    }
  },
  42545: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_models_bg.7ea0beb34bfd069d3cf9.wasm"
  },
  42539: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/bloxd_wasm_workers_bg.e83cad0da00eadbba86a.wasm"
  },
  42531: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt,
      i: () => dt
    });
    const dt = {
      name: "bloxd_wasm_workers",
      url: function() {
        return new bt.U(bt(42539))
      }
    };
    const qt = {
      name: "bloxd_wasm_models",
      url: function() {
        return new bt.U(bt(42545))
      }
    }
  },
  7597: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => zt,
      h: () => lt,
      k: () => it,
      m: () => rt
    });
    var dt = bt(7605);
    const qt = 6,
      Kt = 3,
      Wt = 1,
      Dt = 2,
      Qt = 4,
      Ct = 8,
      Jt = 16,
      Vt = 32,
      pt = 64,
      It = 128,
      Tt = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];

    function nt(tt) {
      if (!tt) return 0;
      const jt = Tt.indexOf(tt);
      if (jt <= 0) throw new Error(`"${tt}" is not a shader pack hook function`);
      return jt
    }

    function ot(tt) {
      if (0 === tt) return null;
      const jt = Tt[tt];
      if (void 0 === jt) throw new Error(`${tt} is not a shader pack hook function id`);
      return jt
    }

    function rt(tt) {
      const jt = dt.e.length;
      return {
        strict: tt >= jt,
        program: dt.e[tt % jt]
      }
    }

    function it(tt) {
      return Number(tt.strict) * dt.e.length + dt.e.indexOf(tt.program)
    }

    function Rt(tt) {
      return "" === tt ? [] : tt.split(" ")
    }

    function zt(tt) {
      const jt = {
        variantFlags: new Uint8Array(qt),
        hooks: new Uint8Array(qt * Kt),
        moduleCodes: Array(qt).fill(""),
        reads: Array(2 * qt).fill("")
      };
      for (const bt of tt) {
        const tt = it(bt.key),
          dt = (tt, jt) => null === bt.hooks.surface || bt.reads.fragment.includes(tt) ? 0 : jt;
        jt.variantFlags[tt] = (bt.sceneDepth ? Wt : 0) | (bt.movesVertices ? Dt : 0) | (bt.sunShadow ? Qt : 0) | (bt.airShadow ? Ct : 0) | (bt.discards ? Jt : 0) | dt("localPosition", Vt) | dt("enchantSpeed", pt) | dt("enchantTier", It), jt.hooks[tt * Kt] = nt(bt.hooks.vertex), jt.hooks[tt * Kt + 1] = nt(bt.hooks.surface), jt.hooks[tt * Kt + 2] = nt(bt.hooks.light), jt.moduleCodes[tt] = bt.moduleCode, jt.reads[2 * tt] = bt.reads.vertex.join(" "), jt.reads[2 * tt + 1] = bt.reads.fragment.join(" ")
      }
      return jt
    }

    function lt(tt) {
      const {
        hooks: jt,
        moduleCodes: bt,
        reads: dt
      } = tt;
      return Array.from(tt.variantFlags, ((tt, qt) => {
        const Vt = qt * Kt;
        return {
          key: rt(qt),
          hooks: {
            vertex: ot(jt[Vt]),
            surface: ot(jt[Vt + 1]),
            light: ot(jt[Vt + 2])
          },
          moduleCode: bt[qt],
          sceneDepth: 0 !== (tt & Wt),
          sunShadow: 0 !== (tt & Qt),
          airShadow: 0 !== (tt & Ct),
          movesVertices: 0 !== (tt & Dt),
          discards: 0 !== (tt & Jt),
          reads: {
            vertex: Rt(dt[2 * qt]),
            fragment: Rt(dt[2 * qt + 1])
          }
        }
      }))
    }
  },
  42657: (tt, jt, bt) => {
    bt.d(jt, {
      A: () => Tt,
      e: () => qt,
      f: () => dt,
      j: () => pt,
      m: () => Jt,
      n: () => ot,
      o: () => Kt,
      p: () => Dt,
      r: () => Qt,
      u: () => Wt,
      w: () => nt,
      y: () => It
    });
    const dt = 3,
      qt = 0,
      Kt = 1,
      Wt = 2,
      Dt = {
        uniform: 3,
        XV: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      Qt = 10,
      Ct = "BloxdPackInputs",
      Jt = "bloxdPackInputs",
      Vt = [{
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
      pt = 80;

    function It() {
      const tt = Vt.map((tt => {
        let {
          name: jt,
          type: bt
        } = tt;
        return `    ${jt}: ${bt},\n`
      })).join("");
      return `struct ${Ct} {\n${tt}}\n@group(${dt}) @binding(${qt}) var<uniform> ${Jt}: ${Ct};\n`
    }

    function Tt(tt, jt) {
      const bt = new DataView(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, pt),
        [dt, qt, Kt, Wt, Dt, Qt] = Vt;
      bt.setFloat32(dt.offset, jt.seconds, !0), bt.setUint32(qt.offset, jt.lit ? 1 : 0, !0);
      for (let Ct = 0; Ct < 3; Ct++) bt.setInt32(Kt.offset + 4 * Ct, jt.renderOffset[Ct], !0), bt.setFloat32(Wt.offset + 4 * Ct, jt.sjt[Ct], !0), bt.setFloat32(Dt.offset + 4 * Ct, jt.eyePosition[Ct], !0), bt.setFloat32(Qt.offset + 4 * Ct, jt.shadowDirection[Ct], !0)
    }

    function nt(tt) {
      const jt = new Uint32Array(Math.max(1, tt.length));
      return tt.forEach(((tt, bt) => {
        let {
          id: dt,
          rotation: qt
        } = tt;
        jt[bt] = 65535 & dt | (3 & qt) << 16
      })), jt
    }
    const ot = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7605: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt,
      i: () => Wt,
      m: () => Dt,
      n: () => qt,
      p: () => Kt
    });
    const dt = ["terrain", "liquid", "model"];

    function qt() {
      const tt = [];
      for (const jt of [!1, !0])
        for (const bt of dt) tt.push({
          strict: jt,
          program: bt
        });
      return tt
    }

    function Kt(tt) {
      return `${tt.strict?"strict":"allow"}.${tt.program}`
    }

    function Wt(tt) {
      return !tt.hooks.vertex && !tt.hooks.surface && !tt.hooks.light
    }

    function Dt(tt, jt) {
      return "off" !== jt && (null === tt || tt.some((tt => tt.key.strict === ("strict" === jt) && !Wt(tt))))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);