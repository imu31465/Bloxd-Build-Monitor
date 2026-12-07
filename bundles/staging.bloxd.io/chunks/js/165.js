export const id = 165;
export const ids = [165];
export const modules = {
  36592: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Sb
    });
    var Yb = Qb(954),
      Vb = Qb(802),
      Hb = Qb(36601);

    function Sb() {
      var bb, Lb, Qb;
      return null !== (bb = (0, Yb.m)(null !== (Lb = null === (Qb = (0, Vb.n)()) || void 0 === Qb ? void 0 : Qb.renderer) && void 0 !== Lb ? Lb : null, (0, Vb.j)())) && void 0 !== bb ? bb : "unknown"
    }

    function rb(bb, Lb, Qb, Yb, Vb) {
      const Sb = null === Lb ? "untimed" : `${Math.round(Lb)} ms`;
      return `frames stalled, ${Qb}, gpu ${(0,Hb.b)(Vb)}, blocking ${Sb}, drawn ${Math.round(bb)} ms apart, timers ${Yb.timers}, timer gap ${Math.round(Yb.longestGapMs)} ms`
    }
  },
  39502: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb
    });
    var Yb = Qb(11149),
      Vb = Qb(8486),
      Hb = Qb(39511);
    const Sb = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      rb = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function fb(bb, Lb) {
      if (bb instanceof Vb.f) return {
        at: Sb[Lb],
        code: 0
      };
      const Qb = (0, Yb.k)(bb),
        fb = "number" === typeof Qb ? Qb : 0;
      return null !== (0, Hb.f)(fb).name ? {
        at: "refused",
        code: fb
      } : {
        at: rb[Lb],
        code: fb
      }
    }
  },
  11149: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => fb,
      k: () => Sb,
      l: () => Ab,
      m: () => Fb,
      q: () => Xb,
      s: () => wb
    });
    var Yb = Qb(901),
      Vb = Qb(6206);

    function Hb(bb) {
      return Sb(bb) === Yb.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Sb(bb) {
      return "object" === typeof bb && null !== bb ? bb.code : void 0
    }
    const rb = new Set([Yb.d.failedConnectionArgs.code, Yb.d.failedConnectionArgs2.code, Yb.d.failedConnectionArgs4.code, Yb.d.failedConnectionArgs5.code]);

    function fb(bb) {
      return "refused" === (null === bb || void 0 === bb ? void 0 : bb.at) && rb.has(bb.code)
    }
    let mb = 0;

    function Ab() {
      return mb++, 1 === mb ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Fb(bb) {
      var Lb;
      return null !== (Lb = Object.keys(Vb.c).find((Lb => Vb.c[Lb] === bb))) && void 0 !== Lb ? Lb : null
    }

    function wb(bb) {
      return "notWhitelisted" === bb ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Xb = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  36601: (bb, Lb, Qb) => {
    function Yb(bb) {
      return String(bb).replace(/\d/g, (bb => String.fromCharCode(97 + Number(bb))))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  39511: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => mb,
      h: () => rb,
      l: () => Hb
    });
    var Yb = Qb(901),
      Vb = Qb(3054);

    function Hb(bb) {
      const Lb = bb.endsWith(Yb.h);
      return {
        text: (Lb ? bb.slice(0, -Yb.h.length) : bb) || null,
        dropsCache: Lb
      }
    }
    const Sb = "Either your internet isn't working or this is a bug.";

    function rb(bb, Lb) {
      const Qb = mb(bb);
      return null !== Qb.name && "" === Yb.d[Qb.name].text && null !== Lb ? Lb : Qb.reason
    }
    const fb = "You were removed from the game.";

    function mb(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Hb = null !== (Lb = Object.keys(Yb.d).find((Lb => Yb.d[Lb].code === bb))) && void 0 !== Lb ? Lb : null;
      if (null === Hb) return {
        code: bb,
        name: Hb,
        reason: null !== Qb && void 0 !== Qb ? Qb : `${Sb}\nCode: ${bb}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: rb,
        canReconnect: mb = !1
      } = Yb.d[Hb], Ab = bb === Yb.d.outdatedVersion.code || bb === Yb.d.loadRecaptchaError.code;
      return {
        code: bb,
        name: Hb,
        reason: "" !== rb ? rb : null !== Qb && void 0 !== Qb ? Qb : bb === Yb.d.gameOrPluginKick.code ? fb : `Code: ${bb}`,
        canReconnect: mb,
        automaticallyReconnect: (0, Vb.q)(bb),
        requiresRefresh: Ab
      }
    }
  },
  39446: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Ab,
      e: () => Sb,
      h: () => Vb,
      l: () => rb,
      n: () => mb
    });
    class Yb extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Vb(bb) {
      return bb instanceof RangeError && /call stack/i.test(bb.message) || bb instanceof Error && "InternalError" === bb.name && /recursion/i.test(bb.message)
    }
    const Hb = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Sb(bb) {
      var Lb;
      return bb instanceof WebAssembly.RuntimeError || bb instanceof Yb || Vb(bb) && Hb.test(null !== (Lb = bb.stack) && void 0 !== Lb ? Lb : "")
    }

    function rb(bb, Lb) {
      if (Sb(bb)) throw bb;
      console.error(Lb, bb)
    }

    function fb(bb, Lb, Qb, Vb, Hb) {
      if (Lb % Vb !== 0 || Lb + Qb > bb.byteLength) throw new Yb(`${Hb}: ${Qb} bytes at ${Lb}, ${Vb}-aligned, outside ${bb.byteLength} bytes of memory`)
    }

    function mb(bb, Lb, Qb, Yb, Vb) {
      return 0 === Qb ? null : (fb(Lb, Qb, Yb * bb.BYTES_PER_ELEMENT, bb.BYTES_PER_ELEMENT, Vb), new bb(Lb, Qb, Yb))
    }

    function Ab(bb, Lb, Qb, Yb, Vb) {
      return 0 === Lb ? null : (fb(bb, Lb, Qb, Yb, Vb), new DataView(bb, Lb, Qb))
    }
  },
  39343: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      $: () => FL,
      D: () => bL,
      H: () => AL,
      L: () => mL,
      M: () => rL,
      Q: () => wL,
      U: () => XL,
      Y: () => JL,
      c: () => eL,
      cb: () => fL,
      f: () => oL,
      fb: () => GL,
      g: () => sL,
      hb: () => Eb,
      j: () => gL,
      jb: () => lL,
      k: () => iL,
      m: () => aL,
      n: () => PL,
      nb: () => xL,
      o: () => zL,
      qb: () => Ob,
      s: () => ML,
      sb: () => Bb,
      w: () => VL,
      z: () => SL
    });
    var Yb = Qb(430),
      Vb = Qb(950),
      Hb = Qb(954),
      Sb = Qb(23),
      rb = Qb(4419),
      fb = Qb(1091),
      mb = Qb(6088),
      Ab = Qb(4844),
      Fb = Qb(4884),
      wb = Qb(111),
      Xb = Qb(810),
      Gb = Qb(1016),
      Tb = Qb(40),
      kb = Qb(1014),
      ib = Qb(789),
      ab = Qb(1043),
      lb = Qb(1159),
      Nb = Qb(1005),
      sb = Qb(802),
      xb = Qb(796),
      zb = Qb(6817),
      Pb = Qb(39345),
      gb = Qb(1231),
      Jb = Qb(39353),
      eb = Qb(39361),
      Kb = Qb(36733),
      pb = Qb(39365),
      Mb = Qb(39374);
    const ob = "bloxd-webgpuOffAfterLoss",
      jb = "context:webgl",
      Ib = "probe:threw";

    function Eb(bb) {
      return bb.includes("Web page caused context loss and was blocked")
    }

    function Ob() {
      const bb = document.createElement("canvas");
      let Lb = "";
      bb.addEventListener("webglcontextcreationerror", (bb => {
        Lb = bb.statusMessage
      }));
      try {
        var Qb, Yb;
        null === (Qb = bb.getContext("webgl")) || void 0 === Qb || null === (Yb = Qb.getExtension("WEBGL_lose_context")) || void 0 === Yb || Yb.loseContext()
      } catch (Vb) {
        return String(Vb)
      }
      return Lb
    }

    function Bb(bb) {
      let Lb;
      try {
        Lb = bb.getContext("webgl", {
          powerPreference: sb.d
        })
      } catch {
        Lb = null
      }
      if (null === Lb) return null;
      let Qb = null;
      try {
        const bb = Lb.getParameter(Lb.MAX_TEXTURE_SIZE);
        Qb = "number" === typeof bb && bb > 0 ? bb : null
      } catch {
        Qb = null
      }
      try {
        var Yb;
        null === (Yb = Lb.getExtension("WEBGL_lose_context")) || void 0 === Yb || Yb.loseContext()
      } catch {}
      return Qb
    }
    const hb = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function tb() {
      return "ios" === (0, wb.getOperatingSystem)() ? "ios" : "other"
    }
    const Cb = "mali_valhall",
      qb = "mali_bifrost",
      ub = "adreno_6";
    const cb = new Set(["nvidia_pre_turing"]),
      yb = new Set(["intel_gen7_8"]),
      Wb = new Set(["intel_gen11"]);
    const Db = new Set(["powervr_rogue"]);

    function Ub(bb, Lb, Qb) {
      return "android_qualcomm" === bb && Lb === ub && "mobileAndroid" === Qb ? "adreno6_webgl2" : hb.has(bb) ? "android_arm" === bb && Lb === qb ? "bifrost_webgl2" : "android_arm" === bb && Lb === Cb && "mobileAndroid" !== Qb ? "webgpu_default" : "webgl_default" : null
    }

    function Zb(bb) {
      return function(bb) {
        try {
          return bb()
        } catch {
          return null
        }
      }((() => {
        var Lb, Qb, Yb, Sb;
        const rb = null !== (Lb = null === (Qb = bb.info) || void 0 === Qb ? void 0 : Qb.vendor) && void 0 !== Lb ? Lb : "";
        return "windows" === (0, wb.getOperatingSystem)() && "" !== rb && "intel" !== (0, wb.normaliseGpuVendor)(rb) ? null : ((0, wb.seedGpuVendor)(rb), (0, lb.h)() ? "webgl_default" : Ub((0, Vb.h)(), function(bb, Lb, Qb) {
          return Qb !== qb || "" !== bb && !(0, Hb.n)(bb, qb) ? (0, Hb.i)(bb, Lb) : qb
        }(rb, null !== (Yb = null === (Sb = bb.info) || void 0 === Sb ? void 0 : Sb.architecture) && void 0 !== Yb ? Yb : "", (0, Hb.o)()), Xb.siteUsed))
      }))
    }

    function nb() {
      var bb;
      return {
        gpu: null !== (bb = navigator.gpu) && void 0 !== bb ? bb : null,
        webgl2: pb.g,
        webgl1: () => function(bb) {
          let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pb.e;
          try {
            Lb = bb.getContext("webgl")
          } catch {
            Lb = null
          }
          if (null === Lb) return [jb];
          const Yb = [];
          try {
            for (const Vb of Qb.extensions) null === Lb.getExtension(Vb) && Yb.push(Vb);
            for (const [Vb, Hb] of Object.entries(Qb.limits)) {
              const bb = Lb[Vb],
                Qb = "number" === typeof bb ? Lb.getParameter(bb) : null;
              ("number" !== typeof Qb || Qb < Hb) && Yb.push(`limit:${Vb}`)
            }
            const bb = Lb.getShaderPrecisionFormat(Lb.VERTEX_SHADER, Lb.HIGH_FLOAT);
            (null === bb || bb.precision < Qb.vertexHighFloatBits) && Yb.push("precision:vertex_high_float")
          } catch {
            Yb.push(Ib)
          }
          try {
            var Vb;
            null === (Vb = Lb.getExtension("WEBGL_lose_context")) || void 0 === Vb || Vb.loseContext()
          } catch {}
          return Yb
        }(document.createElement("canvas")),
        webgl1First: () => Rb((() => function(bb, Lb) {
          if ("chrome_os" !== bb) return !1;
          const Qb = Lb();
          return null !== Qb && Db.has((0, Hb.j)(Qb.vendor, Qb.renderer))
        }((0, wb.getOperatingSystem)(), sb.C))),
        offAfterLoss: bb => Rb((() => bb ? (0, kb.O)() : Sb.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: Nb.f,
        oldIntelDriver: bb => Rb((() => (0, ib.k)(bb))),
        intelGen9: bb => Rb((() => (0, ib.r)(bb))),
        storeIntelGen9Verdict: bb => {
          Tb.j.setItem(ib.O, bb)
        },
        gpuClassWebGlArm: Zb,
        storeGpuClassVerdict: bb => {
          Tb.j.setItem(ib.L, bb)
        },
        gpuClassOnWebGl: bb => (0, ab.b)(bb),
        webGlDefaultFamily: bb => {
          var Lb;
          const Qb = (0, Hb.i)(bb.vendor, bb.architecture);
          return function(bb, Lb) {
            return yb.has(Lb) || "chrome_os" === bb && Wb.has(Lb)
          }(null !== (Lb = (0, wb.pageOperatingSystem)()) && void 0 !== Lb ? Lb : "other", Qb)
        },
        storeWebGlDefaultFamilyVerdict: bb => {
          Tb.j.setItem(ib.X, bb)
        },
        override: () => vb(),
        claimed: () => {
          const bb = db((0, fb.m)());
          return "webgpu" === bb && (0, lb.h)() ? null : bb
        },
        webGpuSetting: () => {
          if ((0, lb.h)()) return null;
          const bb = Tb.j.getItem(Yb.qc);
          return "boolean" === typeof bb ? bb : null
        },
        heldBack: () => ab.f,
        storeHoldbackSpared: bb => {
          Tb.j.setItem(ib.G, bb)
        },
        intelGen9OnWebGl: () => ab.j,
        FG: () => Rb((() => (0, Fb.g)(wb.featureFlags.settings.canUseShaderPacks))),
        windows: () => Rb((() => "windows" === (0, wb.getOperatingSystem)())),
        defaultCompatibility: Kb.d
      }
    }

    function vb() {
      let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, rb.p)("render") && "webgl1" === (0, rb.l)("renderer")) return "webgl1";
      const Lb = [() => new URLSearchParams(window.location.search).get(Ab.e), () => Tb.j.getItem(Ab.f), () => {
        const Lb = localStorage.getItem(ob);
        return null !== Lb && bb && localStorage.removeItem(ob), "1" === Lb ? "webgl2" : null
      }];
      for (const Qb of Lb) {
        let bb = null;
        try {
          bb = db(Qb())
        } catch {}
        if (null !== bb) return bb
      }
      return null
    }

    function Rb(bb) {
      try {
        return bb()
      } catch {
        return !1
      }
    }

    function db(bb) {
      return "lite" === bb ? "webgpu" : "webgl2" === bb || "babylon" === bb ? "webgl" : null
    }

    function bL(bb) {
      return "none" === bb || "compatibility_mode" === bb
    }
    async function LL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nb();
      const Lb = await async function(bb) {
        const Lb = YL(bb),
          {
            source: Qb
          } = Lb,
          Yb = !Lb.asked,
          Vb = "gpu" in Lb && Lb.heldBack,
          Sb = function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Vb && !bL(bb) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: Qb
            } : {
              reason: bb,
              adapter: Lb,
              source: Qb
            }
          };
        if (!("gpu" in Lb)) return Sb(Lb.refused);
        let rb;
        try {
          rb = await (0, gb.m)((0, xb.m)(Lb.gpu, {
            compatibility: QL(bb, Lb)
          }), KL, `requestAdapter didn't settle in ${KL/1e3} s`)
        } catch {
          return Sb("adapter_error")
        }
        if ("string" === typeof rb) return Sb(rb);
        const {
          adapter: fb,
          compatibility: mb
        } = rb, Ab = (0, xb.c)(fb);
        if ((0, xb.j)(fb)) return Sb("software_adapter", Ab);
        const Fb = bb.windows() && function(bb) {
          return cb.has((0, Hb.i)(bb.vendor, bb.architecture))
        }(Ab);
        if (bb.storeHoldbackSpared(Fb), Vb && !Fb) return Sb("webgl_holdback");
        const wb = bb.intelGen9(fb);
        bb.storeIntelGen9Verdict(wb);
        const Xb = wb ? null : bb.gpuClassWebGlArm(fb);
        bb.storeGpuClassVerdict(null !== Xb && void 0 !== Xb && Xb);
        const Gb = bb.webGlDefaultFamily(Ab);
        if (bb.storeWebGlDefaultFamilyVerdict(Gb), Yb && bb.oldIntelDriver(fb)) return Sb("old_intel_driver", Ab);
        if ("default" === Qb && wb && bb.intelGen9OnWebGl()) return Sb("intel_gen9", Ab);
        if ("default" === Qb && null !== Xb && bb.gpuClassOnWebGl(Xb)) return Sb("gpu_class_webgl", Ab);
        if ("default" === Qb && Gb) return Sb("gpu_wasm_arm", Ab);
        return Sb(mb ? "compatibility_mode" : "none", Ab)
      }(bb);
      if (bL(Lb.reason)) return {
        backend: "webgpu",
        ...Lb
      };
      const Qb = "webgl1" === bb.override(),
        Yb = "not_requested" === Lb.reason && ("override" === Lb.source || "claim" === Lb.source),
        Vb = !Qb && !Yb && bb.webgl1First();
      if (!Qb && !Vb && bb.webgl2()) return {
        backend: "webgl",
        ...Lb
      };
      const Sb = bb.webgl1();
      return 0 === Sb.length ? {
        backend: "webgl1",
        ...Lb
      } : Vb && bb.webgl2() ? {
        backend: "webgl",
        ...Lb
      } : {
        missing: Sb
      }
    }

    function QL(bb, Lb) {
      let {
        source: Qb
      } = Lb;
      return "pack" === Qb || "claim" === Qb ? void 0 : (0, Kb.h)(Qb, bb.defaultCompatibility)
    }

    function YL(bb) {
      const Lb = bb.override(),
        Qb = bb.webGpuSetting(),
        Yb = null === Lb && !0 !== Qb && bb.FG(),
        Vb = null !== Lb || null !== Qb || Yb ? null : bb.claimed(),
        Hb = null !== Lb ? "override" : !0 === Qb ? "setting" : Yb ? "pack" : !1 === Qb ? "setting" : null !== Vb ? "claim" : "default",
        Sb = function(bb) {
          return "override" === bb || "setting" === bb
        }(Hb);
      if ("webgl" === Lb || "webgl1" === Lb || "webgl" === Vb || "setting" === Hb && !1 === Qb) return {
        source: Hb,
        asked: Sb,
        refused: "not_requested"
      };
      if (!bb.gpu) return {
        source: Hb,
        asked: Sb,
        refused: "no_webgpu_api"
      };
      const rb = "default" === Hb && bb.heldBack();
      if (rb && !bb.windows()) return {
        source: Hb,
        asked: Sb,
        refused: "webgl_holdback"
      };
      const fb = Sb ? null : bb.offAfterLoss("pack" === Hb) ? "off_after_loss" : bb.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== fb ? {
        source: Hb,
        asked: Sb,
        refused: rb ? "webgl_holdback" : fb
      } : {
        source: Hb,
        asked: Sb,
        heldBack: rb,
        gpu: bb.gpu
      }
    }

    function VL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...nb(),
          override: () => vb(!1)
        },
        Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wb.isWebKit,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tb;
      try {
        if (!Lb()) return !1;
        const Yb = YL(bb);
        if (!("gpu" in Yb) || Yb.heldBack) return !1;
        const Vb = "default" === Yb.source ? Ub(Qb(), "apple", Xb.siteUsed) : null;
        return null === Vb || !bb.gpuClassOnWebGl(Vb)
      } catch (Yb) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Yb), !1
      }
    }
    let HL = !1;
    async function SL(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nb();
      if (null === bb) return null;
      const Qb = await LL(Lb);
      return HL = !("missing" in Qb) && "webgpu" === Qb.backend && "claim" === Qb.source, "missing" in Qb ? Qb : {
        ...Qb,
        load: bb[Qb.backend]
      }
    }
    async function rL(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nb().gpu,
        Yb = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== bb.backend) return !1;
      const Vb = kL(bb, Lb, "indirectDraws", "off", "on");
      if (null !== Vb) return Vb;
      if (null !== bb.adapter && (0, ib.v)(bb.adapter, Yb)) return !0;
      if (null === Qb) return !1;
      try {
        var Hb;
        const bb = await (0, gb.m)(Qb.requestAdapter({
          powerPreference: "low-power"
        }).then((async bb => (null !== bb && await (0, xb.g)(bb), bb))), KL, `the low-power requestAdapter didn't settle in ${KL/1e3} s`);
        return (0, ib.v)(null !== (Hb = null === bb || void 0 === bb ? void 0 : bb.info) && void 0 !== Hb ? Hb : {}, Yb)
      } catch (Sb) {
        return Sb instanceof gb.g
      }
    }

    function fL(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, wb.pageOperatingSystem)();
      if ("webgpu" !== bb.backend) return !1;
      const Vb = kL(bb, Lb, "terrainFetch", "texture", "storage");
      return null !== Vb ? Vb : null !== bb.adapter && ((0, ib.o)(bb.adapter, Qb) || (0, ib.n)(bb.adapter, Yb))
    }

    function mL(bb, Lb) {
      if ("webgpu" !== bb.backend) return !1;
      const Qb = kL(bb, Lb, "skyOrder", "early", "last");
      return null !== Qb ? Qb : null !== bb.adapter && (0, Hb.i)(bb.adapter.vendor, bb.adapter.architecture) === Cb
    }

    function AL(bb, Lb) {
      if ("webgpu" !== bb.backend) return !1;
      const Qb = kL(bb, Lb, "uploadCopies", "off", "on");
      return null !== Qb ? Qb : null !== bb.adapter && "powervr_rogue" === (0, Hb.i)(bb.adapter.vendor, bb.adapter.architecture)
    }

    function FL(bb, Lb, Qb) {
      if ("webgpu" !== bb.backend) return !1;
      const Yb = kL(bb, Lb, "sceneDepth", "off", "on");
      return null !== Yb ? Yb : null !== bb.adapter && (0, ib.q)(bb.adapter, Qb)
    }

    function wL(bb, Lb) {
      return "webgl" === bb.backend ? kL(bb, Lb, "instancedTerrain", "1", "0") : null
    }

    function XL(bb, Lb) {
      return "webgl" === bb.backend ? kL(bb, Lb, "lifeformFold", "1", "0") : null
    }

    function GL(bb, Lb) {
      return "webgpu" !== bb.backend || Lb && (null === bb.adapter || !(0, kb.S)(bb.adapter))
    }

    function TL(bb, Lb, Qb, Yb) {
      const Vb = new URLSearchParams(Lb).get(Qb),
        Hb = null !== Vb && void 0 !== Vb ? Vb : null === bb ? null : (0, fb.f)(Qb);
      return null !== Hb && Yb(Hb) ? (HL ||= null === Vb && "webgpu" === (null === bb || void 0 === bb ? void 0 : bb.backend), Hb) : null
    }

    function kL(bb, Lb, Qb, Yb, Vb) {
      const Hb = TL(bb, Lb, Qb, (bb => bb === Yb || bb === Vb));
      return null === Hb ? null : Hb === Yb
    }

    function iL(bb) {
      return null !== bb && "missing" in bb
    }

    function aL(bb) {
      return 1 === bb.missing.length && bb.missing[0] === jb
    }

    function lL(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !xL(),
        Qb = arguments.length > 2 ? arguments[2] : void 0;
      return Lb ? function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sb.c,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Yb = "start_failed" === bb || "pipeline_failed" === bb,
            Vb = (0, Mb.i)(bb, Qb),
            Hb = Lb.turnOffWebGpuAfterDeviceLoss(Yb ? "visible" : (0, kb.o)((0, Gb.g)()), Yb, Vb);
          return HL && (0, fb.w)("webgpuLoss"), Lb.isWebGpuOffAfterLoss() && "webgpu" === db(Tb.j.getItem(Ab.f)) && Tb.j.removeItem(Ab.f), (0, rb.p)("webgpuloss") && (0, mb.e)((Lb => {
            var Qb;
            Lb.noteWebGpuLoss("wasm", Hb ? bb : `${bb}, which storage didn't keep`, null !== (Qb = Vb.message) && void 0 !== Qb ? Qb : null)
          })), Hb
        } catch {
          return !1
        }
      }(bb, Sb.c, Qb) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const NL = "framePacing";

    function sL(bb, Lb) {
      const Qb = TL("webgpu" === (null === Lb || void 0 === Lb ? void 0 : Lb.backend) ? Lb : null, bb, NL, (bb => /^\d{1,9}$/.test(bb)));
      return null === Qb ? void 0 : Number(Qb)
    }

    function xL() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === db(new URLSearchParams(bb).get(Ab.e))
      } catch {
        return !1
      }
    }

    function zL(bb) {
      return !!PL(bb) || bb instanceof Error && !(bb instanceof WebAssembly.RuntimeError) && bb.message.startsWith(`${zb.n.RenderSurfaceUnusable}:`)
    }

    function PL(bb) {
      const {
        name: Lb,
        message: Qb
      } = null !== bb && void 0 !== bb ? bb : {};
      return "InvalidStateError" === Lb && "string" === typeof Qb && Qb.startsWith("GPUDevice.")
    }

    function gL(bb) {
      const Lb = bb;
      return "function" === typeof Lb.urb && "function" === typeof Lb.Wrb ? Lb : null
    }

    function JL(bb) {
      return "function" === typeof bb.Fi ? bb : null
    }
    const eL = "openRenderer";
    const KL = 5e3,
      pL = 15e3;

    function ML(bb, Lb, Qb, Yb, Vb, Hb) {
      return (0, gb.m)(function(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = (0, Jb.d)(bb, Lb, (() => bb.Fi(Qb, Yb, Vb, Hb.indirectHangs, Hb.storagePullBreaks, Hb.splitPassBreaks, Hb.earlySky, Hb.instancedTerrain, Hb.cellLight, Hb.framesAhead, Hb.webGpuRestores, Hb.bufferCopiesCrash, Hb.khrWarmLinks, Hb.heldFrames, Hb.lifeformFold, Hb.underwaterTwins))),
          {
            firstVertex: rb
          } = Hb;
        return void 0 === rb ? Sb : Sb.then((bb => ((0, eb.e)(Qb, rb), bb)))
      }(bb, Lb, Qb, Yb, Vb, Hb), pL, `${zb.n.RenderSurfaceUnusable}: the renderer didn't open in ${pL/1e3} s`, jL)
    }
    async function oL(bb, Lb, Qb, Yb, Vb, Hb) {
      if ("function" !== typeof bb.Fmb) throw new Error("this core has no set_renderer");
      const Sb = await ML(Lb, eL, Qb, Vb, Yb, Hb);
      try {
        bb.Fmb(Sb)
      } catch (rb) {
        throw jL(Sb), rb
      }
    }

    function jL(bb) {
      try {
        bb.free()
      } catch {}
    }
  },
  39564: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    const Yb = {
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
  39417: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Gb,
      e: () => Tb,
      g: () => wb,
      j: () => Fb
    });
    const Yb = 2e3,
      Vb = "unavailable";
    let Hb = () => Promise.resolve().then((() => Qb(2226))),
      Sb = null,
      rb = null,
      fb = mb();

    function mb() {
      let bb = () => {};
      return {
        promise: new Promise((Lb => {
          bb = () => {
            Lb(null)
          }
        })),
        resolve: bb
      }
    }

    function Ab() {
      if (null === Sb) {
        const bb = Hb();
        Sb = bb, bb.then((Lb => {
          Sb === bb && (rb = Lb)
        }), (() => {
          Sb === bb && (Sb = null)
        }))
      }
      return Sb
    }

    function Fb() {
      Ab().catch((() => {}))
    }

    function wb() {
      fb.resolve()
    }

    function Xb(bb, Lb, Qb, Yb) {
      if (null === bb) return {
        errorKind: Lb,
        fingerprint: Vb,
        dedupe: `${Lb}|${Yb}`
      };
      const {
        fingerprint: Hb
      } = bb.clientErrorKey(Lb, Qb, Yb);
      return {
        errorKind: Lb,
        fingerprint: Hb,
        dedupe: Hb
      }
    }

    function Gb(bb, Lb, Qb, Yb) {
      return null === rb ? Yb ? (Fb(), Xb(null, bb, Lb, Qb)) : null : Xb(rb, bb, Lb, Qb)
    }
    async function Tb(bb, Lb, Qb) {
      let Vb;
      const Hb = new Promise((bb => {
        Vb = setTimeout((() => {
          bb(null)
        }), Yb)
      }));
      try {
        return Xb(await Promise.race([Ab(), Hb, fb.promise]), bb, Lb, Qb)
      } catch {
        return Xb(null, bb, Lb, Qb)
      } finally {
        clearTimeout(Vb)
      }
    }
  },
  39413: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      BUILT_IN_ANIMATIONS_SITE: () => LL,
      CAMERA_DIRECTOR_SITE: () => rL,
      CORE_ERRORS_SITE: () => yb,
      EVENT_OVERFLOW_SITE: () => bL,
      FIRST_VIEW_SITE: () => VL,
      GraphicsLostError: () => HQ,
      JOIN_SITE: () => Db,
      LEAVE_SITE: () => Ub,
      MAIN_THREAD_SITE: () => HL,
      MODEL_FEED_SITE: () => Zb,
      MODEL_POOL_SITE: () => nb,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => AL,
      NON_FATAL_REPORTS_PER_SESSION: () => pL,
      PREVIEW_ANIMATIONS_SITE: () => db,
      RENDER_RELOAD_SITE: () => Rb,
      REQUEST_DEVICE_SITE: () => SL,
      TEXTURE_NAMES_SITE: () => vb,
      TEXTURE_PACK_FEED_SITE: () => QL,
      TEXTURE_PACK_SWAP_SITE: () => YL,
      TurnstilePageError: () => kQ,
      WASM_LOAD_SITE: () => Wb,
      countRenderLost: () => dQ,
      crashError: () => OL,
      crashReportsSettled: () => DL,
      deviceLossFields: () => RL,
      deviceLossWords: () => ZQ,
      flushCrashReports: () => yL,
      joinFailureCode: () => iQ,
      loadRecoveryCode: () => AQ,
      lokiTransport: () => XL,
      modelFailureCode: () => PQ,
      readTrap: () => LQ,
      renderLoss: () => RQ,
      renderReloadMessage: () => nQ,
      reportCameraDirectorFault: () => yQ,
      reportCoreErrors: () => nL,
      reportCrash: () => BL,
      reportDataLoadFailure: () => HY,
      reportDisconnect: () => xQ,
      reportDroppedRequiredLimits: () => wQ,
      reportEventOverflow: () => oQ,
      reportFirstViewNoTerrain: () => tQ,
      reportFirstViewUnshown: () => CQ,
      reportLightFault: () => EQ,
      reportLoadRecovery: () => FQ,
      reportLoadReload: () => GQ,
      reportMainStall: () => qQ,
      reportMemoryShed: () => BQ,
      reportModelFailure: () => gQ,
      reportModelPoolFailure: () => JQ,
      reportModelsModuleRetry: () => eQ,
      reportNoBackendRetry: () => fQ,
      reportPageJoinFailure: () => lQ,
      reportReconnectGaveUp: () => zQ,
      reportRenderRecovery: () => qL,
      reportRenderReload: () => QY,
      reportReplayFault: () => cQ,
      reportStaleBuildReload: () => rY,
      reportStoppedCore: () => YQ,
      reportTerrainTextureFailure: () => YY,
      reportTexturePackFeedLoadFailure: () => pQ,
      reportTexturePackKeptOut: () => MQ,
      reportUnstreamedCoreLoad: () => TQ,
      reportUnusedSeat: () => sQ,
      reportWorkerLost: () => jQ,
      reportWorkerStartTimeout: () => uQ,
      reportWorldgenGaveUp: () => OQ,
      reportWorldgenLoadFailure: () => KQ,
      reportWorldgenWorkerLost: () => IQ,
      resetCrashReports: () => UL,
      setCrashAdPreload: () => xL,
      setCrashBackend: () => sL,
      setCrashScreen: () => aL,
      setCrashTransport: () => kL,
      showCrash: () => QQ,
      showJoinFailure: () => aQ,
      showUnsupported: () => SQ,
      unknownSkyWords: () => ZL,
      unsupportedCrashScreen: () => rQ,
      warmCrashCounts: () => tL
    });
    var Yb = Qb(760),
      Vb = Qb(125),
      Hb = Qb(877),
      Sb = Qb(1676),
      rb = Qb(1594),
      fb = Qb(2242),
      mb = Qb(954),
      Ab = Qb(2236),
      Fb = Qb(5773),
      wb = Qb(39417),
      Xb = Qb(6814),
      Gb = Qb(39425),
      Tb = Qb(36601),
      kb = Qb(3054),
      ib = Qb(36592),
      ab = Qb(5944),
      lb = Qb(810),
      Nb = Qb(802),
      sb = Qb(3058),
      xb = Qb(8486),
      zb = Qb(1231),
      Pb = Qb(39437),
      gb = Qb(39474),
      Jb = Qb(39482),
      eb = Qb(39491),
      Kb = Qb(39494),
      pb = Qb(39393),
      Mb = Qb(2975),
      ob = Qb(2979),
      jb = Qb(39540),
      Ib = Qb(39476),
      Eb = Qb(39557),
      Ob = Qb(39571),
      Bb = Qb(1050),
      hb = Qb(5305),
      tb = Qb(39099),
      Cb = Qb(39353),
      qb = Qb(39109),
      ub = Qb(39573);
    const cb = "[bloxd-wasm-client]",
      yb = "coreErrors",
      Wb = "wasmLoad",
      Db = "join",
      Ub = "leave",
      Zb = "modelFeed",
      nb = "modelWorkerPool",
      vb = "textureNames",
      Rb = "renderReload",
      db = "previewAnimations",
      bL = "eventOverflow",
      LL = "builtInAnimations",
      QL = "texturePackFeed",
      YL = "texturePackSwap",
      VL = "firstView",
      HL = "mainThread",
      SL = "requestDevice",
      rL = "cameraDirector",
      fL = 300,
      mL = 64,
      AL = 8;
    let FL = 0;
    const wL = new Set,
      XL = (bb, Lb) => {
        const Qb = zL[bb.kind],
          Yb = {
            backend: lL,
            adPreload: NL
          };
        if (null === Qb) return void GL(bb, Lb, Yb, null);
        const Vb = (0, wb.c)(Qb, bb.message, bb.code, bb.fatal);
        null === Vb ? cL("Loki", (async () => {
          GL(bb, Lb, Yb, await (0, wb.e)(Qb, bb.message, bb.code))
        })) : GL(bb, Lb, Yb, Vb)
      };

    function GL(bb, Lb, Qb, Yb) {
      let {
        backend: Vb,
        adPreload: Hb
      } = Qb;
      const {
        kind: Sb,
        code: fb,
        site: mb,
        fatal: Fb,
        details: wb
      } = bb;
      if (!Fb)
        if (null === Yb || (0, Ab.d)(Yb.errorKind) || wL.has(Yb.dedupe)) {
          if (FL >= AL) return;
          FL++
        } else wL.add(Yb.dedupe);
      const Xb = {
        ...wb,
        kind: Sb,
        code: fb,
        site: mb,
        fatal: String(Fb),
        backend: Vb
      };
      Hb && (Xb.adPreload = "true"), null !== Yb && (Xb.errorKind = Yb.errorKind, Xb.fingerprint = Yb.fingerprint), Lb instanceof Error && "string" === typeof Lb.stack && (Xb.causeStack = Lb.stack.slice(0, 2e3)), (0, rb.sT)(OL(bb, Lb), Xb)
    }
    let TL = XL;

    function kL(bb) {
      const Lb = TL;
      return TL = bb, Lb
    }
    let iL = () => {};

    function aL(bb) {
      const Lb = iL;
      return iL = bb, Lb
    }
    let lL = "unpicked",
      NL = !1;

    function sL(bb) {
      lL = bb
    }

    function xL(bb) {
      NL = bb
    }
    const zL = {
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
      PL = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      gL = new Set(["unstreamedLoad"]),
      JL = new Set(["linkCensus", "linksReadAfterView"]);

    function eL(bb) {
      return JL.has(bb) || gL.has(bb)
    }
    let KL = !1;
    const pL = 20,
      ML = new Map;
    let oL = 0,
      jL = 0;
    const IL = new Set,
      EL = new Set;

    function OL(bb, Lb) {
      const Qb = Object.assign(new Error(`${bb.code}: ${bb.message}`), {
        name: "WasmClientCrash",
        cause: null !== Lb && void 0 !== Lb ? Lb : void 0
      });
      return Lb instanceof Error && Lb.stack && (Qb.stack = Lb.stack), Qb
    }

    function BL(bb) {
      var Lb, Yb;
      const {
        kind: Vb,
        code: Hb,
        site: Sb,
        fatal: rb,
        message: mb,
        error: Ab
      } = bb, Fb = !1 !== bb.toTransport && !gL.has(Vb), wb = !rb && Fb && !JL.has(Vb), Xb = {
        kind: Vb,
        code: Hb,
        site: Sb,
        fatal: rb,
        message: mb,
        details: null !== (Lb = bb.details) && void 0 !== Lb ? Lb : {}
      }, Gb = `${Hb}@${Sb}${void 0===bb.instance?"":`#${bb.instance}`}${rb?"!":""}`, Tb = (null !== (Yb = ML.get(Gb)) && void 0 !== Yb ? Yb : 0) + 1;
      if (ML.set(Gb, Tb), 1 === Tb && (eL(Vb) || uL((() => {
          const Lb = bb.countAs;
          void 0 === Lb || IL.has(Lb.errorKind) ? (0, fb.l)(Vb, Hb, mb) : (0, fb.i)(Lb.errorKind, Lb.code, `${Lb.error.name}: ${Lb.error.message}`)
        }))), void 0 !== bb.countAs && 1 === Tb && CL(bb.countAs), Tb > 1 ? 0 === (Tb & Tb - 1) && uL((() => {
          console.warn(`${cb} ${Hb} at ${Sb} reported ${Tb} times`)
        })) : wb && oL >= pL ? uL((() => {
          console.warn(`${cb} ${Vb} ${Hb} at ${Sb}: ${mb} (not sent: the session's ${pL} went)`, Xb.details, null !== Ab && void 0 !== Ab ? Ab : "")
        })) : (wb && oL++, function(bb, Lb, Yb, Vb) {
          var Hb, Sb;
          const {
            kind: rb,
            code: mb,
            site: Ab,
            fatal: Fb,
            message: wb,
            details: Xb
          } = bb;
          uL((() => {
            (Fb ? console.error : console.warn)(`${cb} ${rb} ${mb} at ${Ab}: ${wb}`, Xb, null !== Lb && void 0 !== Lb ? Lb : "")
          }));
          const Gb = PL[rb],
            Tb = null !== (Hb = null !== (Sb = zL[rb]) && void 0 !== Sb ? Sb : Gb) && void 0 !== Hb ? Hb : null;
          Vb || null === Tb || hL((async () => {
            const {
              reportCappedWasmFailure: Lb,
              reportUncappedWasmFailure: Yb,
              reportWasmFailure: Vb
            } = await Qb.e(238).then((() => Qb(36587))), Hb = JL.has(rb) ? Yb : void 0 === Gb ? Vb : Lb, Sb = function(bb) {
              let {
                kind: Lb,
                site: Qb,
                fatal: Yb,
                details: Vb
              } = bb;
              if ("crash" !== Lb) return;
              return {
                ...Vb,
                site: Qb,
                fatal: String(Yb)
              }
            }(bb), Ab = () => {
              void 0 === Sb ? Hb(Tb, wb, mb) : Hb(Tb, wb, mb, Sb)
            };
            eL(rb) ? (0, fb.c)(Ab) : Ab()
          }));
          Yb && uL((() => {
            TL(bb, Lb)
          }))
        }(Xb, Ab, Fb, void 0 !== bb.countAs)), rb) {
        var kb;
        const Lb = null !== (kb = bb.screen) && void 0 !== kb ? kb : {
          text: (0, Ob.c)(Xb, !0),
          reload: !0,
          stillBlocked: null
        };
        uL((() => {
          iL(Lb)
        }))
      }
      return Xb
    }

    function hL(bb) {
      cL("counts", (async () => {
        const {
          peekVisitSessionId: Lb
        } = await Promise.resolve().then((() => Qb(1066)));
        null !== Lb() && (await bb(), KL = !0)
      }))
    }

    function tL() {
      Promise.all([Promise.resolve().then((() => Qb(1066))), Qb.e(238).then((() => Qb(36587)))]).catch((bb => {
        console.warn(`${cb} the counts' modules didn't load ahead`, bb)
      }))
    }

    function CL(bb) {
      IL.has(bb.errorKind) || (IL.add(bb.errorKind), hL((async () => {
        const {
          reportClientError: Lb
        } = await Promise.resolve().then((() => Qb(2219)));
        Lb(bb.errorKind, bb.error, bb.code, !0, void 0, bb.fields)
      })))
    }

    function qL(bb, Lb) {
      cL("render_lost", (async () => {
        const [{
          reportClientError: Yb
        }, {
          CAPPED_COUNTS_VISIT_CAP: Vb
        }] = await Promise.all([Promise.resolve().then((() => Qb(2219))), Qb.e(238).then((() => Qb(36587)))]);
        Yb("render_lost", Lb, bb, !0, Vb)
      }))
    }

    function uL(bb) {
      try {
        bb()
      } catch (Lb) {
        try {
          console.warn(`${cb} could not send a report`, Lb)
        } catch {}
      }
    }

    function cL(bb, Lb) {
      try {
        const Qb = Lb().catch((Lb => {
          console.warn(`${cb} could not send the report to ${bb}`, Lb)
        })).finally((() => {
          EL.delete(Qb)
        }));
        EL.add(Qb)
      } catch (Qb) {
        console.warn(`${cb} could not send the report to ${bb}`, Qb)
      }
    }
    async function yL(bb) {
      let Lb;
      (0, wb.g)();
      const Qb = new Promise((Qb => {
        Lb = setTimeout(Qb, bb)
      }));
      await Promise.race([WL(), Qb]), clearTimeout(Lb)
    }
    async function WL() {
      if (await Promise.allSettled([...EL]), KL) try {
        const {
          flushClientAnalyticsEvents: bb
        } = await Promise.resolve().then((() => Qb(1862)));
        await bb()
      } catch (bb) {
        console.warn(`${cb} could not send the counts`, bb)
      }
    }
    async function DL() {
      for (; EL.size > 0;) await Promise.allSettled([...EL])
    }

    function UL() {
      ML.clear(), oL = 0, KL = !1, FL = 0, wL.clear(), jL = 0, IL.clear(), (0, Gb.D)()
    }

    function ZL(bb) {
      const Lb = "object" === typeof bb && null !== bb ? bb.type : bb;
      return "string" !== typeof Lb ? "sky not named" : `sky ${JSON.stringify(Array.from(Lb).slice(0,mL).join(""))}`
    }

    function nL(bb, Lb, Qb, Yb) {
      jL += Lb;
      for (const {
          code: rb,
          detail: fb
        }
        of bb) {
        var Vb, Hb, Sb;
        const bb = (0, Xb.he)(rb),
          Lb = (0, Gb.l)(rb, fb),
          mb = (0, Gb.r)(rb, fb),
          Ab = Lb ? "CORE-RenderLinkPending" : null !== mb ? (0, Gb.p)(mb) : `CORE-${bb}`,
          Fb = (0, Gb.e)(rb, fb),
          wb = null === Yb || void 0 === Yb ? void 0 : Yb(rb, fb),
          kb = void 0 !== (null === Fb || void 0 === Fb ? void 0 : Fb.gpuDetails),
          ib = kb ? null === (Vb = (0, Nb.A)()) || void 0 === Vb ? void 0 : Vb.renderer : void 0,
          ab = kb ? ` ${(0,Gb.v)()}` : "",
          lb = Array.from([ib && `gpu ${(0,Tb.b)(ib)}`, wb].filter(Boolean).join("; ")).slice(0, fL).join(""),
          sb = `core error ${bb}${null!==(Hb=null===Fb||void 0===Fb?void 0:Fb.words)&&void 0!==Hb?Hb:""}${ab}${lb?`: ${lb}`:""}`,
          xb = {
            errorCode: String(rb),
            detail: String(fb),
            droppedBefore: String(jL),
            wasmBuild: Qb.wasm,
            clientVersion: Qb.client,
            ...null === Fb || void 0 === Fb ? void 0 : Fb.gpuDetails,
            ...RL(rb, fb)
          };
        null !== Fb && (0, Gb.C)(Fb) ? uL((() => {
          console.warn(`${cb} coreError ${Ab}: ${sb} (not sent: the session's render warnings of its kind went)`, xb)
        })) : vL(rb) ? uL((() => {
          console.warn(`${cb} coreError ${Ab}: ${sb} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, xb)
        })) : BL({
          kind: Lb || "recovered" === mb ? "recovered" : bQ(rb, fb),
          code: Ab,
          site: yb,
          fatal: !1,
          message: sb,
          details: xb,
          instance: null !== (Sb = null === Fb || void 0 === Fb ? void 0 : Fb.instance) && void 0 !== Sb ? Sb : dL(rb, fb)
        })
      }
    }

    function vL(bb) {
      if (bb !== Xb.D.AudioUnknownSound && bb !== Xb.D.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Lb,
        lobbyName: Qb
      } = (0, Sb.e)();
      return null !== Lb && (!!(0, Yb.l)(Lb) || bb === Xb.D.AudioUnknownSound && (0, Vb.g)(Lb, Qb))
    }

    function RL(bb, Lb) {
      if (bb !== Xb.D.RenderDeviceLost) return;
      const Qb = Lb >>> Xb.I.LINKS_IN_FLIGHT_SHIFT & Xb.I.LINKS_IN_FLIGHT_MAX,
        Yb = Lb >>> Xb.I.OLDEST_LINK_SHIFT & Xb.I.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(Qb),
        oldestLinkMs: String(Yb * Xb.I.OLDEST_LINK_UNIT_MS)
      }
    }

    function dL(bb, Lb) {
      return bb === Xb.D.RenderDeviceLost && 0 !== (Lb & Xb.I.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function bQ(bb, Lb) {
      return bb === Xb.D.JobsHeapGaveUp ? "meshHeap" : (0, Gb.n)(bb, Lb) ? "linksReadAfterView" : (0, Gb.i)(bb, Lb) ? "linkCensus" : "coreError"
    }

    function LQ(bb) {
      return (0, tb.j)(bb instanceof Cb.b ? bb.trap : bb, Mb.E, Mb.gb)
    }

    function QQ(bb, Lb, Qb) {
      return VQ(bb, Lb, Qb, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function YQ(bb, Lb, Qb) {
      return VQ(bb, Lb, Qb, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function VQ(bb, Lb, Qb, Yb, Vb) {
      let {
        memoryDetails: Hb = {},
        memoryStep: Sb
      } = Yb;
      const {
        code: rb,
        details: fb,
        message: mb
      } = (0, Pb.O)(bb, Lb), Ab = [];
      Object.assign(fb, (0, qb.e)(bb.error)), null !== Qb && (fb.trapKind = Qb.kind, null !== Qb.panic && (fb.panic = (0, tb.f)(Qb.panic)), Qb.refusedBytes > 0 && (fb.refusedAllocation = String(Qb.refusedBytes)), Ab.push((0, tb.l)(Qb.kind, Qb.refusedBytes))), void 0 !== Sb && Ab.push(`memory=${Sb}`);
      const Fb = bb.error instanceof HQ;
      return Fb && (0, Bb.F)(), BL({
        kind: "crash",
        code: rb,
        site: bb.site,
        fatal: Vb,
        message: [...Ab, mb].join("; "),
        details: {
          ...fb,
          ...Hb,
          ...void 0 === Sb ? {} : {
            memoryStep: Sb
          }
        },
        error: bb.error,
        screen: Fb ? rQ("graphicsLost") : void 0
      })
    }
    class HQ extends Error {}

    function SQ(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== bb && (0, Bb.F)(), BL({
        kind: "unsupported",
        code: Lb,
        site: Wb,
        fatal: !0,
        message: Qb,
        details: {
          ...Yb,
          cause: bb,
          status: Lb
        },
        screen: rQ(bb)
      })
    }

    function rQ(bb) {
      const Lb = (0, Hb.u)(lb.siteUsed),
        Qb = (0, Ob.o)(bb, Lb),
        Yb = "noContext" === bb || "graphicsLost" === bb ? (0, Ob.j)(bb, Lb) : null;
      return {
        text: Qb,
        reload: "general:tryAgain" === Qb.confirm,
        stillBlocked: Yb
      }
    }

    function fQ(bb, Lb, Qb) {
      return BL({
        kind: "recovered",
        code: "reprobed" === bb ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Wb,
        fatal: !1,
        message: Qb,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Lb,
          step: bb
        }
      })
    }
    const mQ = 9;

    function AQ(bb) {
      const Lb = "recovered" === bb.outcome ? "recovered" : "gave_up",
        Qb = "load" === bb.step ? `wasm_load_${Lb}${bb.oom?"_oom":""}` : `no_context_${Lb}`;
      return "recovered" === bb.outcome ? `${Qb}_t${Math.min(bb.tries,mQ)}` : "load" === bb.step ? `${Qb}_${bb.stage}` : Qb
    }

    function FQ(bb) {
      const {
        step: Lb,
        outcome: Qb,
        tries: Yb,
        detail: Vb,
        details: Hb = {}
      } = bb, Sb = "load" === bb.step ? {
        stage: bb.stage,
        ...bb.oom ? {
          oom: "true"
        } : {}
      } : {};
      return BL({
        kind: "recovered",
        code: AQ(bb),
        site: Wb,
        fatal: !1,
        message: Vb,
        details: {
          ...Hb,
          step: Lb,
          outcome: Qb,
          tries: String(Yb),
          ...Sb
        }
      })
    }

    function wQ(bb) {
      return BL({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: SL,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: bb.join(",")
        }
      })
    }
    const XQ = "reload=wasm";

    function GQ(bb, Lb, Qb) {
      return BL({
        kind: "unsupported",
        code: Lb,
        site: Wb,
        fatal: !1,
        message: [XQ, Qb].join("; "),
        details: {
          cause: bb,
          status: Lb,
          fallback: "wasmReload"
        }
      })
    }

    function TQ() {
      const {
        code: bb,
        message: Lb
      } = hb.e;
      return BL({
        kind: "unstreamedLoad",
        code: bb,
        site: Wb,
        fatal: !1,
        message: Lb
      })
    }
    class kQ extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function iQ(bb) {
      return bb instanceof eb.n ? 0 === bb.code ? "JOIN-matchmake" : `JOIN-${bb.code}` : bb instanceof eb.c ? 0 === bb.code ? `JOIN-${bb.stage}` : `JOIN-${bb.stage}-${bb.code}` : bb instanceof Jb.b ? "JOIN-gameCode" : bb instanceof kQ ? "JOIN-turnstilePage" : bb instanceof eb.w ? "JOIN-trafficCheck" : bb instanceof xb.f ? "JOIN-timeout" : "JOIN-network"
    }

    function aQ(bb, Lb) {
      const Qb = (0, qb.i)(bb),
        Yb = {
          wasmBuild: Lb.wasm,
          clientVersion: Lb.client
        },
        Vb = bb instanceof kQ ? {
          text: (0, Ob.m)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Hb = (0, Kb.c)(bb),
        Sb = "expected" !== Hb;
      return BL({
        kind: "join",
        code: iQ(bb),
        site: Db,
        fatal: !0,
        message: Qb,
        details: Yb,
        error: bb,
        screen: Vb,
        toTransport: Sb,
        instance: Hb
      })
    }

    function lQ(bb, Lb, Qb) {
      var Yb;
      const Vb = (0, Kb.c)(bb),
        Hb = {
          cause: (bb instanceof eb.c || bb instanceof eb.n) && null !== (Yb = bb.serverText) && void 0 !== Yb ? Yb : "",
          sinceJoinStart: (0, sb.c)(Qb.sinceJoinStartMs),
          game: Qb.game,
          ...(0, sb.m)(),
          wasmBuild: Lb.wasm,
          clientVersion: Lb.client
        };
      return BL({
        kind: "pageJoin",
        code: iQ(bb),
        site: Db,
        fatal: !1,
        message: (0, qb.i)(bb),
        details: Hb,
        error: bb,
        toTransport: "unrecognised" === Vb,
        instance: Vb
      })
    }
    const NQ = {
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

    function sQ(bb, Lb) {
      let {
        unused: Qb,
        answered: Yb,
        fR: Vb
      } = bb;
      const {
        code: Hb,
        message: Sb
      } = NQ[Qb], rb = {
        unused: Qb,
        answered: String(Yb),
        fR: String(Vb),
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return BL({
        kind: "seat",
        code: Hb,
        site: Db,
        fatal: !1,
        message: Sb,
        details: rb
      })
    }

    function xQ(bb, Lb, Qb) {
      var Yb;
      let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (Yb = bb.name) && void 0 !== Yb ? Yb : String(bb.code);
      const Hb = {
          closeCode: String(bb.code),
          recognised: String(null !== bb.name),
          closeReason: Qb.closeReason,
          sinceJoined: (0, sb.c)(Qb.sinceJoinedMs),
          game: Qb.game,
          ...(0, sb.m)(),
          wasmBuild: Lb.wasm,
          clientVersion: Lb.client
        },
        Sb = null === bb.name && !(0, sb.g)(bb.code);
      return BL({
        kind: "disconnect",
        code: Vb,
        site: Ub,
        fatal: !1,
        message: "Left room",
        details: Hb,
        toTransport: Sb
      })
    }

    function zQ(bb, Lb) {
      const Qb = {
        ...(0, kb.t)(bb),
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return BL({
        kind: "disconnect",
        code: `reconnect-${bb.reason}`,
        site: Db,
        fatal: !1,
        message: "Reconnect failed",
        details: Qb
      })
    }

    function PQ(bb) {
      return bb.error instanceof ob.g ? `MODEL-${bb.error.status}` : bb.error instanceof jb.l ? "MODEL-ring" : "MODEL-network"
    }

    function gQ(bb, Lb) {
      const Qb = PQ(bb),
        Yb = `model file ${bb.file} ${bb.startup?"(startup) ":""}could not load`,
        Vb = {
          file: String(bb.file),
          url: bb.url,
          wasmBuild: Lb.wasm,
          clientVersion: Lb.client
        };
      return BL({
        kind: bb.startup ? "model" : "modelLate",
        code: Qb,
        site: Zb,
        fatal: bb.startup,
        message: Yb,
        details: Vb,
        error: bb.error
      })
    }

    function JQ(bb, Lb) {
      const Qb = {
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return BL({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: nb,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: Qb,
        error: bb
      })
    }

    function eQ(bb, Lb, Qb) {
      const Yb = {
        delayMs: String(Lb),
        wasmBuild: Qb.wasm,
        clientVersion: Qb.client
      };
      bb instanceof ob.g && (Yb.status = String(bb.status));
      return BL({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: nb,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: Yb,
        error: bb
      })
    }

    function KQ(bb, Lb) {
      const Qb = {
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return BL({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: Pb.K,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: Qb,
        error: bb
      })
    }

    function pQ(bb, Lb) {
      const Qb = {
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return BL({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: QL,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: Qb,
        error: bb
      })
    }

    function MQ(bb, Lb, Qb, Yb) {
      const Vb = {
        wasmBuild: Yb.wasm,
        clientVersion: Yb.client
      };
      return BL({
        kind: "texturePackKeptOut",
        code: (0, Fb.e)("wasm", bb, Lb),
        site: YL,
        fatal: !1,
        message: Lb.detail,
        details: Vb,
        error: Qb
      })
    }

    function oQ(bb, Lb) {
      const {
        frames: Qb,
        acks: Yb,
        mask: Vb,
        outcome: Hb
      } = bb, Sb = {
        frames: String(Qb),
        acks: String(Yb),
        mask: String(Vb),
        outcome: null !== Hb && void 0 !== Hb ? Hb : "resynced",
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return BL({
        kind: "recovered",
        code: "rejoined" === Hb ? "CORE-eventOverflowRejoin" : "failed" === Hb ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: bL,
        fatal: !1,
        message: `the event buffer refused records in ${Qb} frames`,
        details: Sb
      })
    }

    function jQ(bb, Lb, Qb) {
      return BL({
        kind: "recovered",
        code: "CORE-workerLost",
        site: bb,
        fatal: !1,
        message: `a ${bb} worker was lost`,
        details: {
          reason: Lb,
          wasmBuild: Qb.wasm,
          clientVersion: Qb.client
        }
      })
    }

    function IQ(bb, Lb, Qb, Yb) {
      const Vb = {
          reason: bb,
          pageBuild: Yb.build,
          pageAgeMin: String(Math.floor(Yb.ageMs / 6e4)),
          wasmBuild: Qb.wasm,
          clientVersion: Qb.client
        },
        Hb = Lb ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return BL({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: Pb.K,
        fatal: !1,
        message: Hb,
        details: Vb
      })
    }

    function EQ(bb, Lb, Qb) {
      const Yb = {
        wasmBuild: Qb.wasm,
        clientVersion: Qb.client
      };
      return BL({
        kind: "recovered",
        code: bb,
        site: Pb.t,
        fatal: !1,
        message: Lb,
        details: Yb
      })
    }

    function OQ(bb, Lb) {
      const Qb = {
        lastReason: bb,
        wasmBuild: Lb.wasm,
        clientVersion: Lb.client
      };
      return BL({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: Pb.K,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: Qb
      })
    }

    function BQ(bb, Lb, Qb) {
      return BL({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: Pb.s,
        fatal: !1,
        message: `${(0,pb.y)(bb)}: the session shed load`,
        details: {
          cause: bb,
          ...Lb,
          wasmBuild: Qb.wasm,
          clientVersion: Qb.client
        }
      })
    }

    function hQ(bb, Lb, Qb, Yb) {
      var Vb, Hb;
      return {
        game: bb,
        cause: Lb,
        census: null === Qb ? "none" : JSON.stringify(Qb),
        gpu: null !== (Vb = null === (Hb = (0, Nb.A)()) || void 0 === Hb ? void 0 : Hb.renderer) && void 0 !== Vb ? Vb : "",
        browser: (0, Gb.v)(),
        wasmBuild: Yb.wasm,
        clientVersion: Yb.client
      }
    }

    function tQ(bb, Lb, Qb, Yb) {
      const Vb = (0, Gb.y)(),
        Hb = {
          ...hQ(bb, Lb, Qb, Yb),
          renderWarned: String(Vb)
        },
        Sb = `first view drew no whole terrain in ${Ib.e/1e3} s, ${Lb}${Vb?", render warned":""}`;
      return BL({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: VL,
        fatal: !1,
        message: Sb,
        details: Hb
      })
    }

    function CQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = {
          ...hQ(bb, Qb.cause, Yb, Vb),
          waitedMs: String(Math.round(Lb.waitedMs)),
          visibleMs: String(Math.round(Lb.visibleMs)),
          drawnMs: String(Math.round(Lb.drawnMs)),
          frames: String(Lb.frames),
          renderPending: String(Qb.renderPending),
          viewWait: null === Qb.wait ? "none" : Qb.wait.slice(0, 6).join(",")
        },
        Sb = (0, gb.g)(Lb, Qb);
      return BL({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: VL,
        fatal: !1,
        message: Sb,
        details: Hb
      })
    }

    function qQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = (0, ib.e)(),
        Sb = (0, ib.b)(bb, Lb, Qb, Yb, Hb),
        rb = {
          gpuModel: Hb,
          wasmBuild: Vb.wasm,
          clientVersion: Vb.client
        };
      return BL({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: HL,
        fatal: !1,
        message: Sb,
        details: rb
      })
    }

    function uQ(bb, Lb, Qb) {
      return BL({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: bb,
        fatal: !1,
        message: `a ${bb} worker did not start`,
        details: {
          waitedMs: String(Math.round(Lb)),
          wasmBuild: Qb.wasm,
          clientVersion: Qb.client
        }
      })
    }

    function cQ(bb, Lb, Qb) {
      return BL({
        kind: "recovered",
        code: "CORE-replayFault",
        site: bb,
        fatal: !1,
        message: `the replay's ${bb} failed`,
        details: {
          wasmBuild: Qb.wasm,
          clientVersion: Qb.client
        },
        error: Lb
      })
    }

    function yQ(bb, Lb) {
      const Qb = {
          wasmBuild: Lb.wasm,
          clientVersion: Lb.client
        },
        Yb = bb instanceof Error ? bb.message : String(bb);
      return BL({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: rL,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: Qb,
        instance: Yb,
        error: bb
      })
    }
    const WQ = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function DQ(bb) {
      if (0 === bb) return "none";
      const Lb = [60, 600, 3600].find((Lb => bb < Lb));
      return void 0 === Lb ? "ge3600" : `lt${Lb}`
    }

    function UQ(bb, Lb) {
      return null === bb ? "unbound" : (0, ab.k)(Lb - bb)
    }

    function ZQ(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (bb & Xb.I.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (bb & Xb.I.LINKS_RUNNING) ? "links running" : "", `frames ${(0,Tb.b)(DQ(bb&Xb.I.FRAMES))}`, `up ${(0,Tb.b)(UQ(Lb,Qb))}`].filter(Boolean).join(", ")
    }

    function nQ(bb, Lb, Qb) {
      const Yb = "lost" === Lb && void 0 !== Qb ? ` (${Qb})` : "";
      return `the ${bb} ${WQ[Lb]}${Yb}`
    }
    const vQ = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function RQ(bb, Lb, Qb, Yb) {
      var Vb;
      let {
        restoreLost: Hb = !1,
        adapterRemembered: Sb = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const fb = null === Qb || void 0 === Qb ? void 0 : Qb.message,
        mb = "pipeline_failed" === Lb ? Lb : Qb instanceof zb.g ? "timeout" : (0, ab.t)("frames_refused" === Lb, "string" === typeof fb ? fb : ""),
        Ab = null === Yb.boundAtMs ? "unbound" : `up${(0,ab.h)(rb-Yb.boundAtMs)}`,
        Fb = null === Yb.adapter ? "no adapter" : (0, ab.p)(Yb.adapter),
        wb = `${!0===Yb.indirectHangs?" ih":""}${!0===Yb.restoresSkipped?" nr":""}${Hb?" rl":""}${Sb?" ar":""}`,
        Xb = `${mb} ${(0,zb.k)()?"hidden":"visible"} ${Ab}${wb} ${Fb}`;
      if ("webgpu" !== bb || "lost" !== Lb && "frames_refused" !== Lb) return {
        detail: Xb,
        count: void 0
      };
      return {
        detail: Xb,
        count: {
          errorKind: "render_lost",
          error: new Error(Xb),
          code: (0, ab.D)(mb, null !== (Vb = Yb.boundAtMs) && void 0 !== Vb ? Vb : rb, rb).code,
          fields: {
            renderBackend: ub.d.webgpu
          }
        }
      }
    }

    function dQ(bb, Lb, Qb) {
      const {
        count: Yb
      } = RQ("webgpu", bb, Lb, Qb);
      void 0 !== Yb && CL(Yb)
    }
    const bY = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function LY(bb) {
      var Lb;
      return null !== (Lb = bb instanceof Error ? bb.reason : void 0) && void 0 !== Lb ? Lb : ""
    }

    function QY(bb, Lb, Yb) {
      var Vb, Hb, Sb, rb, fb;
      let {
        from: Ab,
        cause: Fb = "lost",
        restoreLost: wb = !1,
        adapterRemembered: Xb = !1,
        error: kb,
        context: ib = vQ,
        session: Nb = bY
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, sb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: xb,
        count: zb
      } = RQ(bb, Fb, kb, ib, {
        restoreLost: wb,
        adapterRemembered: Xb
      }, sb), Pb = {
        reloadFrom: null !== Ab && void 0 !== Ab ? Ab : "",
        losses: String(Lb),
        cause: Fb,
        detail: xb,
        vendor: null !== (Vb = null === (Hb = ib.adapter) || void 0 === Hb ? void 0 : Hb.vendor) && void 0 !== Vb ? Vb : "",
        architecture: null !== (Sb = null === (rb = ib.adapter) || void 0 === rb ? void 0 : rb.architecture) && void 0 !== Sb ? Sb : "",
        indirectHangs: String(ib.indirectHangs),
        restoresSkipped: String(ib.restoresSkipped),
        restoreLost: String(wb),
        adapterRemembered: String(Xb),
        lossReason: LY(kb),
        samples: String(Nb.samples),
        sunShadows: String(Nb.sunShadows),
        renderDistance: String(Nb.renderDistance),
        gpuFamily: null !== (fb = (0, mb.h)()) && void 0 !== fb ? fb : "",
        browser: (0, Gb.v)(),
        siteUsed: lb.siteUsed,
        wasmBuild: Yb.wasm,
        clientVersion: Yb.client
      }, gb = "webgpu" !== bb && void 0 !== Ab ? function(bb, Lb, Qb, Yb) {
        return `: ${bb}, ${Lb?"restore lost":"not restored"}, up ${(0,Tb.b)(UQ(Qb,Yb))}`
      }(Ab, wb, ib.boundAtMs, sb) : "", Jb = `${nQ(bb,Fb)}${gb}`, eb = BL({
        kind: "recovered",
        code: "CORE-renderLost",
        site: Rb,
        fatal: !1,
        message: Jb,
        details: Pb,
        error: kb,
        countAs: zb
      });
      return cL("ga", (async () => {
        const {
          logError: Lb
        } = await Promise.resolve().then((() => Qb(5003))), Yb = `${ab.e["webgpu"===bb?"WebGPU":"WebGL2"]}\n Error: ${xb}`;
        Lb("warning", Yb), Lb("error", Yb)
      })), eb
    }

    function YY(bb, Lb) {
      var Qb, Yb;
      const Vb = null === bb.name ? "TEXTURE-sources" : null === bb.url ? "TEXTURE-nourl" : bb.error instanceof Eb.c ? `TEXTURE-${bb.error.status}` : "TEXTURE-network",
        Hb = null === bb.name ? "terrain textures could not load" : `terrain texture ${bb.name} could not load`,
        Sb = {
          texture: null !== (Qb = bb.name) && void 0 !== Qb ? Qb : "",
          url: null !== (Yb = bb.url) && void 0 !== Yb ? Yb : "",
          wasmBuild: Lb.wasm,
          clientVersion: Lb.client
        };
      return BL({
        kind: "terrainTexture",
        code: Vb,
        site: Pb.H,
        fatal: !1,
        message: Hb,
        details: Sb,
        error: bb.error
      })
    }
    const VY = {
      previewAnimations: {
        site: db,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: LL,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function HY(bb, Lb, Qb, Yb) {
      const {
        site: Vb,
        prefix: Hb,
        name: Sb
      } = VY[bb], {
        stage: rb,
        error: fb
      } = Qb;
      return BL({
        kind: bb,
        code: "decode" === rb ? null === fb ? `${Hb}-decode` : `${Hb}-trap` : fb instanceof ob.g ? `${Hb}-${fb.status}` : `${Hb}-network`,
        site: Vb,
        fatal: !1,
        message: "decode" === rb ? `${Sb} did not decode` : `${Sb} could not load`,
        details: {
          url: Lb,
          wasmBuild: Yb.wasm,
          clientVersion: Yb.client
        },
        error: fb
      })
    }
    const SY = "staleBuild";

    function rY(bb, Lb, Qb) {
      const Yb = {
          failedSite: bb.site,
          url: bb.url,
          from: bb.from,
          sameBuild: String(bb.from === Lb),
          reloadMs: String(Math.max(0, Date.now() - bb.at)),
          wasmBuild: Qb.wasm,
          clientVersion: Qb.client
        },
        Vb = `reloaded into a newer build after ${bb.site} failed to load: ${bb.error}`;
      return BL({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: SY,
        fatal: !1,
        message: Vb,
        details: Yb
      })
    }
  },
  39476: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => Vb,
      g: () => Sb,
      j: () => fb
    });
    var Yb = Qb(6817);
    const Vb = 3e4,
      Hb = 900;

    function Sb(bb, Lb) {
      const Qb = null === bb ? 0 : Lb - bb;
      return Qb <= Hb ? Qb : 0
    }
    class rb {
      constructor(bb) {
        this.FF = bb, this.waitedMs = 0, this.lastMs = null
      }
      frame(bb, Lb) {
        return !!Lb || (this.waitedMs += Sb(this.lastMs, bb), this.lastMs = bb, !(this.waitedMs < Vb) && (this.FF(), !0))
      }
    }

    function fb(bb, Lb) {
      return 0 === (bb & Yb.V.ChunkRequested) ? "no_chunk_request" : 0 === (bb & Yb.V.ChunkStored) ? "chunk_not_stored" : 0 === (bb & Yb.V.MeshLanded) ? "not_meshed" : null === Lb ? "no_frame_drawn" : 0 === Lb.terrainParts ? "no_terrain_parts" : Lb.terrainCompiling > 0 ? "terrain_compiling" : Lb.terrainOpaque + Lb.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  39474: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      e: () => Sb,
      g: () => Ab
    });
    var Yb = Qb(885),
      Vb = Qb(39476);
    const Hb = ["view", "startup", "skipped"];

    function Sb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb;
      return 0 === bb.clientWidth || 0 === bb.clientHeight || 0 === Lb.width || 0 === Lb.height
    }

    function rb(bb) {
      if (null === bb) return "none";
      const [Lb, Qb, Yb, Vb] = bb, Hb = [
        ["link", Lb],
        ["terrain", Qb],
        ["zA", Yb],
        ["other", Vb]
      ];
      let Sb = "none",
        rb = 0;
      for (const [fb, mb] of Hb) mb > rb && (Sb = fb, rb = mb);
      return Sb
    }
    class fb {
      constructor(bb) {
        this.gap = bb, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(bb, Lb) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = bb, Lb || this.pageShown(bb))
      }
      pageShown(bb) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = bb, this.gap.restart(bb))
      }
      animationFrame(bb, Lb, Qb) {
        !this.open || null === this.visibleFromMs || bb <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Lb ? this.gap.paced() : "skipped" === Lb ? this.undrawn.skipped++ : "none" === Lb && this.undrawn[Qb ? "startup" : "view"]++)
      }
      frame(bb) {
        this.open && (this.drawnMs += (0, Vb.g)(this.lastFrameMs, bb), this.lastFrameMs = bb, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(bb, Lb) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const Qb = null === this.visibleFromMs ? null : this.gap.words(!1, Lb);
        return this.gap.stop(), {
          end: bb,
          waitedMs: Math.max(Lb - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Lb - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: Qb
        }
      }
    }

    function mb(bb) {
      return bb < 5e3 ? "brief" : bb < 15e3 ? "short" : bb < 6e4 ? "long" : "very_long"
    }

    function Ab(bb, Lb) {
      var Qb, Vb;
      const Sb = [...null === bb.page ? [] : bb.page.split(" "), ...Hb.filter((Lb => bb.undrawn[Lb] > 0)).map((bb => `undrawn:${bb}`)), ...Lb.canvasEmpty ? ["canvas:empty"] : []],
        fb = [
          ["", `first view unshown, ${Lb.cause}, ended ${bb.end}`],
          [", ", 0 === bb.visibleMs ? "visible none" : `visible ${mb(bb.visibleMs)}`],
          [", ", 0 === bb.frames ? "no frames" : `drew ${mb(bb.drawnMs)}`], ...Sb.map(((bb, Lb) => [0 === Lb ? ", " : " ", bb])), [", ", `waited ${mb(bb.waitedMs)}`],
          [", ", Lb.bound ? "bound" : "unbound"], ...Lb.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Lb.startupLoaded ? "startup in" : "startup out"],
          [", ", Lb.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${rb(Lb.wait)}${(null!==(Qb=null===(Vb=Lb.wait)||void 0===Vb?void 0:Vb[4])&&void 0!==Qb?Qb:0)>0?" gapped":""}`]
        ];
      let Ab = "";
      for (const [Hb, rb] of fb) {
        const bb = Ab + Hb + rb;
        if (bb.length > Yb.Y) break;
        Ab = bb
      }
      return Ab
    }
  },
  39482: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      c: () => ib,
      e: () => Tb,
      g: () => kb,
      k: () => wb,
      m: () => Xb,
      n: () => Ab,
      q: () => Fb,
      u: () => Gb
    });
    class Yb extends Error {
      constructor(bb) {
        super(`the join's code did not load: ${bb instanceof Error?bb.message:String(bb)}`, {
          cause: bb
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === bb || void 0 === bb ? void 0 : bb.request
      }
    }
    let Vb = null,
      Hb = null,
      Sb = null;
    const rb = [];
    let fb = null;

    function mb(bb, Lb) {
      try {
        bb(Lb)
      } catch (Qb) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Qb)
      }
    }

    function Ab() {
      return fb
    }

    function Fb(bb) {
      rb.push(bb), null !== fb && mb(bb, fb)
    }

    function wb(bb) {
      return Vb ??= Promise.all([Qb.e(93), Qb.e(126), Qb.e(96), Qb.e(180), Qb.e(100), Qb.e(245), Qb.e(285), Qb.e(124), Qb.e(273), Qb.e(104), Qb.e(145), Qb.e(269), Qb.e(103), Qb.e(340), Qb.e(244), Qb.e(341), Qb.e(55), Qb.e(187), Qb.e(117), Qb.e(230), Qb.e(146), Qb.e(342), Qb.e(77)]).then((() => Qb(46018))).then((Lb => {
        Lb.loadAudio(bb), fb = Lb;
        for (const bb of rb) mb(bb, Lb);
        return Lb
      })).catch((bb => {
        throw Vb = null, bb
      })), Vb
    }
    async function Xb(bb, Lb) {
      try {
        const Qb = await wb(bb);
        await Qb.loadClientGame(Lb)
      } catch (Qb) {
        throw new Yb(Qb)
      }
    }

    function Gb(bb, Lb) {
      Hb = {
        running: bb,
        shell: Lb
      }
    }

    function Tb() {
      return Sb
    }
    async function kb(bb) {
      const Lb = Hb;
      if ((null === Lb || void 0 === Lb ? void 0 : Lb.running) !== bb) throw new Error("the core's session has ended");
      const Qb = await wb(Lb.shell.audio).catch((bb => {
        throw new Yb(bb)
      }));
      if (null !== Sb) return Sb;
      if (Hb !== Lb || bb.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Sb = Qb.startGameHost(bb, Lb.shell), null === Sb) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Sb
    }

    function ib() {
      null !== Sb && (null !== fb ? fb.endGameHost(Sb) : Sb.closeGame()), Sb = null, Hb = null
    }
  },
  39345: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Yb
    });
    const Yb = {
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
  39491: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb,
      g: () => Hb,
      h: () => Sb,
      l: () => Vb,
      n: () => Xb,
      q: () => Ab,
      r: () => fb,
      v: () => wb,
      w: () => Fb,
      z: () => rb
    });
    var Yb = Qb(2273);
    const Vb = new Uint8Array([12]),
      Hb = 2e3,
      Sb = 257;

    function rb(bb) {
      const Lb = new Uint8Array(4);
      return new DataView(Lb.buffer).setUint32(0, bb, !0), Lb
    }
    class fb extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class mb extends Error {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(bb), this.stage = Lb, this.code = Qb, this.serverText = Yb, this.socketOpened = Vb, this.name = "JoinError"
      }
    }
    class Ab extends Error {
      constructor(bb) {
        super(bb), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Fb extends Error {
      constructor(bb) {
        super((0, Yb.g)(bb), {
          cause: bb
        }), this.name = "TrafficCheckError"
      }
    }
    class wb extends Error {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(bb, {
          cause: Qb
        }), this.networkLost = Lb, this.httpStatus = Yb, this.name = "SeatRequestError"
      }
    }
    class Xb extends Error {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(bb), this.code = Lb, this.serverText = Qb, this.name = "MatchmakeError"
      }
    }
  },
  39494: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Xb,
      c: () => wb,
      e: () => Gb
    });
    var Yb = Qb(4332),
      Vb = Qb(3058),
      Hb = Qb(39502),
      Sb = Qb(8486),
      rb = Qb(39511),
      fb = Qb(39491),
      mb = Qb(39514);
    const Ab = "seat reservation expired.",
      Fb = "early_leave";

    function wb(bb) {
      if (bb instanceof Sb.f) return "expected";
      if (bb instanceof fb.v) return bb.networkLost ? "expected" : "unrecognised";
      if (bb instanceof fb.c) {
        if ("closed" === bb.stage && (0 === bb.code || (0, Vb.g)(bb.code))) return "expected";
        if ("roomError" === bb.stage && (bb.serverText === Ab || bb.serverText === Fb)) return "expected"
      }
      return bb instanceof fb.c || bb instanceof fb.n ? null === (0, rb.f)(bb.code).name ? "unrecognised" : "known" : (0, Yb.e)(bb) ? "expected" : bb instanceof fb.w || bb instanceof mb.d ? "known" : "unrecognised"
    }

    function Xb(bb) {
      return bb instanceof Sb.f ? "timedOut" : "expected" !== wb(bb) || (0, Yb.e)(bb) || bb instanceof fb.c && 1001 === bb.code ? void 0 : "failed"
    }

    function Gb(bb) {
      return bb instanceof fb.c && "attach" !== bb.stage ? (0, Hb.d)(bb, "closed" !== bb.stage || bb.socketOpened ? "socket" : "socket_unopened") : bb instanceof fb.v ? {
        at: "seat_lost",
        code: bb.httpStatus
      } : bb instanceof fb.n || bb instanceof Sb.f ? (0, Hb.d)(bb, bb instanceof Sb.f ? bb.leg : "seat") : void 0
    }
  },
  39522: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab,
      e: () => wb,
      g: () => Fb
    });
    var Yb = Qb(40);
    const Vb = "wasmJoinWarm",
      Hb = 8,
      Sb = 64;

    function rb(bb) {
      return "number" === typeof bb && Number.isInteger(bb) && bb >= 0 && bb <= 4294967295
    }

    function fb(bb) {
      if ("object" !== typeof bb || null === bb) return !1;
      const {
        game: Lb,
        codes: Qb
      } = bb;
      return "string" === typeof Lb && "" !== Lb && Array.isArray(Qb) && Qb.every(rb)
    }

    function mb(bb) {
      const Lb = bb.getItem(Vb);
      return Array.isArray(Lb) ? Lb.filter(fb).slice(0, Hb) : []
    }

    function Ab(bb) {
      var Lb;
      const Qb = mb(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.j),
        Vb = null === bb ? Qb[0] : Qb.find((Lb => Lb.game === bb));
      return Uint32Array.from(null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.codes.slice(0, Sb)) && void 0 !== Lb ? Lb : [])
    }

    function Fb() {
      var bb, Lb;
      return null !== (bb = null === (Lb = mb(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb.j)[0]) || void 0 === Lb ? void 0 : Lb.game) && void 0 !== bb ? bb : null
    }

    function wb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yb.j;
      const fb = Array.from(Lb).filter(rb).slice(0, Sb);
      if ("" === bb || 0 === fb.length) return;
      const Ab = mb(Qb).filter((Lb => Lb.game !== bb));
      Qb.setItem(Vb, [{
        game: bb,
        codes: fb
      }, ...Ab].slice(0, Hb))
    }
  },
  39540: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      f: () => mb,
      h: () => Xb,
      l: () => Fb
    });
    var Yb = Qb(2979),
      Vb = Qb(6814),
      Hb = Qb(39543),
      Sb = Qb(39551),
      rb = Qb(39109);
    const fb = 395,
      mb = 2147483648,
      Ab = new Uint8Array(0);
    class Fb extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class wb extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class Xb {
      constructor(bb, Lb, Qb) {
        var Yb, Vb, Sb, rb;
        let fb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = bb, this.build = Lb, this.onFailure = Qb, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.SF = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (Yb = fb.fetchFile) && void 0 !== Yb ? Yb : bb => (0, Hb.f)(bb), this.onWritten = null !== (Vb = fb.onWritten) && void 0 !== Vb ? Vb : null, this.onTaken = null !== (Sb = fb.onTaken) && void 0 !== Sb ? Sb : null, this.onPackFileFailed = null !== (rb = fb.onPackFileFailed) && void 0 !== rb ? rb : null, this.startupLeft = new Set(bb.startup);
        for (const Hb of bb.startup) this.request(Hb)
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
      drawnUrl(bb) {
        return this.drawn.get(bb)
      }
      request(bb) {
        const Lb = this.pending.get(bb);
        if (!0 === (null === Lb || void 0 === Lb ? void 0 : Lb.ask)) return;
        const Qb = this.NF(bb, !0);
        Qb.recheck = void 0 !== Lb;
        const Yb = this.drawn.get(bb);
        if (void 0 !== Yb) return Qb.zA = !0, Qb.recheck = !0, void this.fetch(bb, Qb, Yb);
        this.fetchWanted(bb, Qb)
      }
      async refresh() {
        const bb = ++this.refreshes,
          Lb = new Set;
        for (const Sb of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const bb of Sb) 0 === (bb & Hb.e) && Lb.add(bb);
        const Qb = [...Lb];
        let Yb;
        try {
          Yb = await Promise.all(Qb.map((bb => this.wanted(bb))))
        } catch {
          return null
        }
        if (bb !== this.refreshes) return null;
        const Vb = {
          resent: 0,
          refetched: 0,
          delivered: Qb.filter((bb => this.drawn.has(bb))).length
        };
        return Qb.forEach(((bb, Lb) => {
          const {
            url: Qb,
            inPlaceOf: Hb
          } = Yb[Lb], Sb = this.pending.get(bb);
          if (void 0 !== Sb) {
            if (Sb.zA || void 0 === Sb.url) return void(Sb.recheck = !0);
            if (Sb.url === Qb) return;
            Vb.refetched++;
            const Lb = this.NF(bb, Sb.ask);
            return Lb.recheck = Sb.recheck, void this.fetch(bb, Lb, Qb, Hb)
          }
          const rb = this.written.get(bb);
          void 0 === rb ? this.drawn.get(bb) !== (null !== Qb && void 0 !== Qb ? Qb : void 0) && (Vb.resent++, this.fetch(bb, this.NF(bb, !1), Qb, Hb)) : rb.url !== (null !== Qb && void 0 !== Qb ? Qb : "") && (rb.attempt.recheck = !0)
        })), Vb
      }
      taken(bb, Lb) {
        const Qb = new Set,
          Yb = new Set;
        for (const Vb of Array.from(Lb)) 0 === (Vb & mb) ? Qb.add(Vb) : Yb.add((Vb & ~mb) >>> 0);
        for (const [Vb, Hb] of this.written) Hb.seq > bb || (this.written.delete(Vb), Qb.has(Hb.seq) ? this.refusedFile(Vb, Hb) : this.takenFile(Vb, Hb, !Hb.empty && !Yb.has(Hb.seq)))
      }
      takenFile(bb, Lb, Qb) {
        const {
          attempt: Yb
        } = Lb;
        if (Qb) {
          var Vb;
          this.drawn.set(bb, Lb.url), this.undrawn.delete(bb), void 0 !== Yb.inPlaceOf ? this.refusedPack.set(bb, Yb.inPlaceOf) : Yb.zA || this.refusedPack.delete(bb), null === (Vb = this.onTaken) || void 0 === Vb || Vb.call(this, bb, !0);
          const Qb = this.pending.get(bb);
          if (!0 === (null === Qb || void 0 === Qb ? void 0 : Qb.zA) && Qb.url !== Lb.url) {
            const Qb = this.NF(bb, !0);
            Qb.zA = !0, Qb.recheck = !0, this.fetch(bb, Qb, Lb.url)
          }
        } else {
          var Hb;
          this.drawn.has(bb) || this.undrawn.add(bb), null === (Hb = this.onTaken) || void 0 === Hb || Hb.call(this, bb, !1)
        }
        Yb.recheck && this.resendIfChanged(bb)
      }
      refusedFile(bb, Lb) {
        var Qb, Yb;
        if (null === (Qb = this.onTaken) || void 0 === Qb || Qb.call(this, bb, !1), this.refusedPack.set(bb, Lb.url), this.pending.has(bb)) return void(null === (Yb = this.onPackFileFailed) || void 0 === Yb || Yb.call(this, bb, Gb(Lb.url)));
        const Vb = this.NF(bb, Lb.attempt.ask);
        Vb.recheck = Lb.attempt.recheck, this.afterRefusal(bb, Vb, Lb.url)
      }
      async afterRefusal(bb, Lb, Qb) {
        var Yb;
        let Vb;
        try {
          Vb = await this.wanted(bb)
        } catch (Hb) {
          return void(this.pending.get(bb) === Lb && this.giveUp(bb, Lb, Qb, Hb))
        }
        this.pending.get(bb) === Lb && (Vb.inPlaceOf !== Qb ? Lb.ask || (null !== (Yb = Vb.url) && void 0 !== Yb ? Yb : void 0) !== this.drawn.get(bb) ? this.fetch(bb, Lb, Vb.url, Vb.inPlaceOf) : this.pending.delete(bb) : this.fallBack(bb, Lb, Qb, Gb(Qb)))
      }
      NF(bb, Lb) {
        const Qb = {
          url: void 0,
          ask: Lb,
          zA: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(bb, Qb);
        for (let Yb = this.ready.length - 1; Yb >= 0; Yb--) this.ready[Yb].file === bb && this.ready.splice(Yb, 1);
        return Qb
      }
      async wanted(bb) {
        const Lb = await this.files.url(bb);
        return null !== Lb && this.refusedPack.get(bb) === Lb ? {
          url: await this.files.shippedUrl(bb),
          inPlaceOf: Lb
        } : {
          url: Lb,
          inPlaceOf: void 0
        }
      }
      fetchWanted(bb, Lb) {
        const Qb = this.files.url(bb);
        Qb instanceof Promise ? Qb.then((Qb => {
          this.fetchFound(bb, Lb, Qb)
        }), (Qb => {
          this.pending.get(bb) === Lb && this.giveUp(bb, Lb, "", Qb)
        })) : this.fetchFound(bb, Lb, Qb)
      }
      fetchFound(bb, Lb, Qb) {
        null !== Qb && this.refusedPack.get(bb) === Qb ? Promise.resolve(this.files.shippedUrl(bb)).then((Yb => {
          this.fetch(bb, Lb, Yb, Qb)
        }), (Yb => {
          this.pending.get(bb) === Lb && this.giveUp(bb, Lb, Qb, Yb)
        })) : this.fetch(bb, Lb, Qb)
      }
      fetch(bb, Lb, Qb, Yb) {
        this.pending.get(bb) === Lb && (Lb.url = Qb, Lb.inPlaceOf = Yb, null !== Qb ? this.load(bb, Lb, Qb) : this.buildFile(bb, Lb, "", Ab))
      }
      load(bb, Lb, Qb) {
        const Yb = this.SF.get(bb);
        (null === Yb || void 0 === Yb ? void 0 : Yb.url) !== Qb ? this.fetchFile(Qb).then((Yb => {
          var Vb, Hb;
          this.pending.get(bb) === Lb && (this.keptTotal += Yb.byteLength - (null !== (Vb = null === (Hb = this.SF.get(bb)) || void 0 === Hb ? void 0 : Hb.glb.byteLength) && void 0 !== Vb ? Vb : 0), this.SF.set(bb, {
            url: Qb,
            glb: Yb
          }), this.buildFile(bb, Lb, Qb, Yb))
        }), (Yb => {
          this.pending.get(bb) === Lb && this.fallBack(bb, Lb, Qb, Yb)
        })) : this.buildFile(bb, Lb, Qb, Yb.glb)
      }
      buildFile(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Sb = Yb.byteLength > 0 && (0, Hb.h)(Qb) ? (bb | Hb.b) >>> 0 : bb;
        this.queueRecord(bb, Lb, Qb, Yb, this.build(Sb, Yb), Vb)
      }
      queueRecord(bb, Lb, Qb, Yb, Hb, rb) {
        Hb.then((Hb => {
          if (this.pending.get(bb) !== Lb) return;
          if (Vb.p + (0, Vb.Ie)(Hb.byteLength) > Vb.Lc) return void this.ringRefused(bb, Lb, Qb, new Fb(`${Tb(Qb)}'s record is ${Hb.byteLength-Sb.b} bytes, past the cmd ring's ${Vb.Lc}`), rb);
          const fb = {
            file: bb,
            url: Qb,
            payload: Hb,
            glb: Yb,
            attempt: Lb
          };
          rb ? this.ready.unshift(fb) : this.ready.push(fb)
        }))
      }
      async fallBack(bb, Lb, Qb, Yb) {
        var Vb;
        let Hb = null,
          Sb = Yb;
        try {
          Hb = await this.files.shippedUrl(bb)
        } catch (rb) {
          Sb = rb
        }
        this.pending.get(bb) === Lb && (null !== Hb && Hb !== Qb ? (null === (Vb = this.onPackFileFailed) || void 0 === Vb || Vb.call(this, bb, Yb), Lb.ask || this.drawn.get(bb) !== Hb ? (Lb.url = Hb, Lb.inPlaceOf = Qb, this.load(bb, Lb, Hb)) : this.pending.delete(bb)) : this.giveUp(bb, Lb, Qb, Sb))
      }
      ringRefused(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Hb.h)(Qb) ? this.fallBack(bb, Lb, Qb, Yb): this.giveUp(bb, Lb, Qb, Yb, Vb)
      }
      giveUp(bb, Lb, Qb, Vb) {
        let Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: bb,
          url: Tb(Qb),
          error: Vb,
          startup: this.startupLeft.has(bb)
        }), Lb.ask || !this.drawn.has(bb) ? (0, Yb.R)(Vb) ? this.queueRecord(bb, Lb, Qb, Ab, Promise.resolve((0, Sb.m)(bb, (0, rb.i)(Vb))), Hb) : this.buildFile(bb, Lb, Qb, Ab, Hb) : this.pending.delete(bb)
      }
      async resendIfChanged(bb) {
        var Lb;
        if (0 !== (bb & Hb.e)) return;
        let Qb;
        try {
          Qb = await this.wanted(bb)
        } catch {
          return
        }(null !== (Lb = Qb.url) && void 0 !== Lb ? Lb : void 0) === this.drawn.get(bb) || this.pending.has(bb) || this.written.has(bb) || this.fetch(bb, this.NF(bb, !1), Qb.url, Qb.inPlaceOf)
      }
      drain(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === bb) return;
        let Qb = 0,
          Yb = 0;
        for (; Yb < this.ready.length && Qb < 262144;) {
          const rb = this.ready[Yb];
          if (this.written.has(rb.file)) {
            Yb++;
            continue
          }
          const Ab = this.nextSeq;
          new DataView(rb.payload.buffer, rb.payload.byteOffset, rb.payload.byteLength).setUint32(Sb.f, Ab, !0);
          const wb = rb.attempt.zA && rb.glb.byteLength > 0 && this.drawn.get(rb.file) === rb.url;
          if (bb(fb, wb ? 1 : 0, rb.payload)) {
            if (this.nextSeq = Ab >= mb - 1 ? 1 : Ab + 1, this.ready.splice(Yb, 1), Qb += rb.payload.byteLength, this.pending.delete(rb.file), this.startupLeft.delete(rb.file), this.written.set(rb.file, {
                seq: Ab,
                url: rb.url,
                empty: 0 === rb.glb.byteLength,
                attempt: rb.attempt
              }), rb.glb.byteLength > 0) try {
              var Vb;
              null === (Vb = this.onWritten) || void 0 === Vb || Vb.call(this, rb.file, rb.glb)
            } catch (Hb) {
              console.warn("ModelFeed: reading the file's images failed", Hb)
            }
          } else {
            if (null === Lb || 0 === rb.glb.byteLength || Lb(rb.payload.byteLength)) return;
            this.ready.splice(Yb, 1);
            const bb = new Fb(`${Tb(rb.url)}'s record is ${rb.payload.byteLength-Sb.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(rb.file, rb.attempt, rb.url, bb, !0)
          }
        }
      }
    }

    function Gb(bb) {
      return new wb(`presentation refused ${Tb(bb)}`)
    }

    function Tb(bb) {
      return bb.startsWith("data:") ? `${bb.slice(0,Math.min(Math.max(bb.indexOf(","),5),64))},...` : bb
    }
  },
  39543: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      e: () => Hb,
      f: () => Ab,
      h: () => rb,
      k: () => mb,
      n: () => fb
    });
    var Yb = Qb(2979),
      Vb = Qb(5281);
    const Hb = 2147483648,
      Sb = 1073741824;

    function rb(bb) {
      return bb.startsWith("data:")
    }

    function fb(bb) {
      let {
        onTableFailed: Lb,
        packUrl: Qb
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Yb = mb();
      Yb.catch((bb => {
        null === Lb || void 0 === Lb || Lb(bb)
      }));
      const Vb = async Lb => (await Yb).fileUrl((Lb & ~Hb) >>> 0, bb);
      return {
        startup: [],
        url: async bb => {
          if (Qb && 0 === (bb & Hb)) {
            const Lb = await Yb,
              Vb = Lb.filePackName(bb),
              Hb = null === Vb || "lifeform" === Lb.fileSource(bb) ? null : Qb(Vb);
            if (null !== Hb) return Hb
          }
          return Vb(bb)
        },
        shippedUrl: Vb
      }
    }

    function mb() {
      return Qb.e(55).then((() => Qb(46023)))
    }
    async function Ab(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return bb.startsWith("data:") ? (0, Vb.b)(bb.slice(bb.indexOf(",") + 1), Lb) : (0, Yb.G)(bb, {
        spare: Lb
      })
    }
  },
  39551: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => fb,
      f: () => mb,
      j: () => Gb,
      m: () => wb,
      p: () => Fb,
      r: () => Xb
    });
    const Yb = 826427981,
      Vb = 1,
      Hb = 2,
      Sb = 44,
      rb = 58,
      fb = 8,
      mb = 4;

    function Ab(bb, Lb, Qb) {
      const Vb = (new TextEncoder).encode(Qb),
        Hb = fb + 4 * (Lb.length + 2),
        Sb = new Uint8Array(Hb + (Vb.byteLength + 3 & -4)),
        rb = new DataView(Sb.buffer);
      return rb.setUint32(0, bb, !0), rb.setUint32(fb, Yb, !0), Lb.forEach(((bb, Lb) => {
        rb.setUint32(fb + 4 * (Lb + 1), bb, !0)
      })), rb.setUint32(Hb - 4, Vb.byteLength, !0), Sb.set(Vb, Hb), Sb
    }

    function Fb(bb, Lb) {
      return Ab(bb, [Hb], Lb)
    }

    function wb(bb, Lb) {
      return Ab(bb, [Vb, rb], Lb)
    }

    function Xb(bb, Lb) {
      return Ab(bb, [Vb, Sb], Lb)
    }

    function Gb(bb) {
      const Lb = fb;
      if (bb.byteLength < Lb + 12) return !1;
      const Qb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
      return Qb.getUint32(Lb, !0) === Yb && Qb.getUint32(Lb + 4, !0) === Vb && Qb.getUint32(Lb + 8, !0) === Sb
    }
  },
  39353: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb,
      d: () => Ab,
      f: () => Sb,
      i: () => fb
    });
    var Yb = Qb(39109);
    class Vb extends Error {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${bb}: the module trapped${Qb?" in an earlier call":""}: ${String(Lb)}`, {
          cause: Lb
        }), this.site = bb, this.trap = Lb, this.earlier = Qb, this.name = "ModuleTrapError", Lb instanceof Error && void 0 !== Lb.stack && (this.stack = `${this.name}: ${this.message}\n${Lb.stack}`)
      }
    }
    const Hb = new WeakMap;

    function Sb(bb) {
      return Hb.has(bb)
    }

    function rb(bb, Lb) {
      Hb.has(bb) || Hb.set(bb, Lb)
    }

    function fb(bb, Lb) {
      return !!(0, Yb.g)(Lb) && (rb(bb, Lb), !0)
    }
    const mb = [
      ["error", bb => bb.error],
      ["unhandledrejection", bb => bb.reason]
    ];

    function Ab(bb, Lb, Qb) {
      let Sb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Hb.has(bb) ? Promise.reject(new Vb(Lb, Hb.get(bb), !0)) : new Promise(((Hb, fb) => {
        const Ab = Qb => {
            rb(bb, Qb), Xb(), fb(new Vb(Lb, Qb))
          },
          Fb = bb => {
            bb instanceof WebAssembly.RuntimeError ? Ab(bb) : (Xb(), fb(bb))
          },
          wb = mb.map((bb => {
            let [Lb, Qb] = bb;
            return [Lb, bb => {
              const Lb = Qb(bb);
              (0, Yb.g)(Lb) && Ab(Lb)
            }]
          })),
          Xb = () => {
            for (const [bb, Lb] of wb) null === Sb || void 0 === Sb || Sb.removeEventListener(bb, Lb)
          };
        for (const [bb, Lb] of wb) null === Sb || void 0 === Sb || Sb.addEventListener(bb, Lb);
        let Gb;
        try {
          Gb = Qb()
        } catch (Tb) {
          return void Fb(Tb)
        }
        Gb.then((bb => {
          Xb(), Hb(bb)
        }), Fb)
      }))
    }
  },
  39335: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => tb,
      g: () => Ob,
      i: () => db,
      k: () => nb,
      m: () => Eb,
      p: () => hb,
      s: () => jb,
      w: () => ub,
      x: () => yb,
      B: () => HL,
      C: () => VL,
      E: () => Zb,
      F: () => Cb,
      I: () => Db,
      K: () => SL,
      L: () => Ub,
      P: () => bL,
      Q: () => vb,
      U: () => Wb,
      W: () => rL
    });
    var Yb = Qb(134),
      Vb = Qb(23),
      Hb = Qb(5651),
      Sb = Qb(802),
      rb = Qb(1016),
      fb = Qb(40),
      mb = Qb(1115),
      Ab = Qb(1005),
      Fb = Qb(39343),
      wb = Qb(39361),
      Xb = Qb(39379),
      Gb = Qb(967),
      Tb = Qb(111);
    const kb = 1,
      ib = 2;

    function ab(bb) {
      return function(bb, Lb, Qb, Yb) {
        if ("android" === Lb && !Qb) return "flush" === Yb ? "webgl" === bb ? kb : void 0 : "pause_compiles" !== Yb || "webgl" !== bb && "webgpu" !== bb ? void 0 : ib
      }(bb, (0, Tb.pageOperatingSystem)(), (0, Tb.isMobileApp)(), Gb.c.android_held_frames_v1)
    }
    var lb = Qb(39402);
    const Nb = 1,
      sb = new Set(["intel_gen7_8", "intel_gen9"]);

    function xb(bb) {
      return function(bb, Lb, Qb) {
        if ("webgl" !== bb || "windows" !== Lb) return;
        const Yb = Qb();
        return null !== Yb && sb.has(Yb) ? Nb : void 0
      }(bb.backend, (0, Tb.pageOperatingSystem)(), (() => (0, lb.e)(bb)))
    }

    function zb(bb) {
      return function(bb, Lb, Qb) {
        if ("webgl" !== bb || "windows" !== Lb) return;
        const Yb = Qb();
        return (null === Yb || !sb.has(Yb)) && void 0
      }(bb.backend, (0, Tb.pageOperatingSystem)(), (() => (0, lb.e)(bb)))
    }
    var Pb = Qb(39406),
      gb = (Qb(39452), Qb(39573)),
      Jb = Qb(39429),
      eb = Qb(39365);
    const Kb = "wasmJoinBuild";
    let pb = null,
      Mb = null,
      ob = null;

    function jb(bb) {
      ob = bb
    }
    let Ib = !1;

    function Eb() {
      Ib = !0
    }

    function Ob() {
      return Ib
    }
    let Bb = !1;

    function hb() {
      Bb = !0
    }

    function tb() {
      return Bb
    }

    function Cb() {
      return ob
    }
    let qb = null;

    function ub(bb) {
      qb = bb, (0, rb.c)(bb), mb.b.noteOpened()
    }
    const cb = "wasmClientRenderLost";

    function yb() {
      fb.m.setItem(cb, !0)
    }

    function Wb() {
      return !0 === fb.m.getItem(cb)
    }

    function Db() {
      return qb
    }

    function Ub() {
      if (null === pb) {
        fb.j.removeItem("wasmLastPick"), fb.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, rb.j)(), pb = (0, Ab.l)().then((() => (0, Fb.z)(Pb.i))).then((bb => (mb.b.notePick(bb), null === bb || (0, Fb.k)(bb) || (Mb = gb.d[bb.backend], Vb.c.followGameGpu("webgpu" === bb.backend ? bb.adapter : null), "webgpu" === bb.backend && (0, Jb.e)()), bb)))
      }
      return pb
    }

    function Zb() {
      return Mb
    }

    function nb(bb) {
      return bb ? bb.load() : Promise.resolve().then((function() {
        var bb = new Error("Cannot find module '@bloxd/wasm/client'");
        throw bb.code = "MODULE_NOT_FOUND", bb
      })).then((bb => bb.bloxdWasmClient))
    }

    function vb(bb) {
      fb.j.setItem(Kb, bb)
    }

    function Rb(bb, Lb) {
      const Qb = fb.j.getItem(Kb);
      return null === Qb ? function(bb) {
        if (void 0 !== (0, Yb.b)(bb, "webgpu") && (0, Fb.w)()) return "webgpu";
        return !1 === (0, Sb.u)() ? "webgl1" : "webgl"
      }(bb) : "none" === Qb ? null : "string" === typeof Qb && void 0 !== (0, Yb.b)(bb, Qb) ? Qb : (Lb && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Qb)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function db() {
      if (null === Pb.i) return nb(null);
      const bb = Rb(Pb.i, !0);
      return null === bb ? null : Pb.i[bb]()
    }

    function bL() {
      null === pb && null !== Pb.i && "webgl" === Rb(Pb.i, !1) && (0, eb.c)()
    }
    let LL = null,
      QL = null,
      YL = null;

    function VL() {
      return LL ??= Ub().then((async bb => {
        const Lb = null !== bb && !(0, Fb.k)(bb),
          Qb = {
            indirectHangs: Lb && await (0, Fb.M)(bb, window.location.search),
            storagePullBreaks: Lb && (0, Fb.cb)(bb, window.location.search),
            splitPassBreaks: Lb && (0, Fb.$)(bb, window.location.search),
            earlySky: Lb && (0, Fb.L)(bb, window.location.search),
            instancedTerrain: Lb ? (0, Fb.Q)(bb, window.location.search) : null,
            cellLight: Lb && await (0, Hb.i)("cellLight"),
            framesAhead: (0, Fb.g)(window.location.search, Lb ? bb : null),
            webGpuRestores: !Lb || (0, Fb.fb)(bb, (0, Xb.d)()),
            bufferCopiesCrash: Lb && (0, Fb.H)(bb, window.location.search),
            firstVertex: Lb ? (0, wb.h)(bb.backend, window.location.search) : void 0,
            khrWarmLinks: Lb ? xb(bb) : void 0,
            underwaterTwins: Lb ? zb(bb) : void 0,
            heldFrames: Lb ? ab(bb.backend) : void 0,
            lifeformFold: Lb ? (0, Fb.U)(bb, window.location.search) : null
          };
        return QL = Qb.indirectHangs, YL = !Qb.webGpuRestores, Qb
      })), LL
    }

    function HL() {
      return QL
    }

    function SL() {
      return YL
    }
    async function rL() {
      const bb = null === pb ? null : await pb;
      return null !== bb && (0, Fb.k)(bb) && (pb = null, LL = null, QL = null, YL = null), Ub()
    }
  },
  39361: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb,
      h: () => Hb
    });
    var Yb = Qb(954);
    const Vb = "provokingVertex";

    function Hb(bb, Lb) {
      if ("webgl" !== bb) return;
      const Qb = new URLSearchParams(Lb).get(Vb);
      return "first" === Qb || "last" !== Qb && null
    }
    const Sb = new WeakSet;

    function rb(bb, Lb) {
      var Qb, Vb;
      let Hb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Qb = null === (Vb = globalThis.navigator) || void 0 === Vb ? void 0 : Vb.userAgent) && void 0 !== Qb ? Qb : "";
      try {
        !1 === Lb || Sb.has(bb) || (Sb.add(bb), bb.addEventListener("webglcontextrestored", (() => {
          rb(bb, Lb, Hb)
        })));
        const Qb = bb.getContext("webgl2");
        if (null === Qb || Qb.isContextLost()) return !1;
        if (!(null !== Lb && void 0 !== Lb ? Lb : function(bb, Lb) {
            var Qb, Vb;
            const Hb = bb.getExtension("WEBGL_debug_renderer_info");
            if (null === Hb) return !1;
            return function(bb, Lb, Qb) {
              return Qb.includes("Windows") && "adreno_6" === (0, Yb.j)(bb, Lb)
            }(String(null !== (Qb = bb.getParameter(Hb.UNMASKED_VENDOR_WEBGL)) && void 0 !== Qb ? Qb : ""), String(null !== (Vb = bb.getParameter(Hb.UNMASKED_RENDERER_WEBGL)) && void 0 !== Vb ? Vb : ""), Lb)
          }(Qb, Hb))) return !1;
        const Vb = Qb.getExtension("WEBGL_provoking_vertex");
        return null !== Vb && (Vb.provokingVertexWEBGL(Vb.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (fb) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", fb), !1
      }
    }
  },
  39374: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      e: () => rb,
      i: () => Ab,
      k: () => Sb
    });
    var Yb = Qb(1024),
      Vb = Qb(1037);
    let Hb;

    function Sb(bb) {
      var Lb;
      const Qb = Hb;
      return Hb = void 0, null !== (Lb = fb(bb)) && void 0 !== Lb ? Lb : Qb
    }

    function rb(bb) {
      try {
        const Lb = fb(bb);
        void 0 !== Lb && (Hb = Lb, (0, Vb.f)((0, Yb.s)(Lb.reason, Lb.message)))
      } catch (Lb) {
        console.warn("Couldn't keep the WebGPU loss's cause", Lb)
      }
    }

    function fb(bb) {
      var Lb;
      const Qb = null === bb || void 0 === bb || null === (Lb = bb.nrb) || void 0 === Lb ? void 0 : Lb.call(bb),
        Yb = null === bb || void 0 === bb ? void 0 : bb.Zrb();
      if (void 0 === Yb) return;
      const Vb = new Error(Yb);
      return void 0 !== Qb && (Vb.reason = Qb), Vb
    }

    function mb(bb) {
      return bb instanceof Error ? bb : void 0
    }

    function Ab(bb, Lb) {
      return "lost" !== bb && "frames_refused" !== bb ? {} : (0, Yb.s)("frames_refused" === bb ? bb : null === Lb || void 0 === Lb ? void 0 : Lb.reason, null === Lb || void 0 === Lb ? void 0 : Lb.message)
    }
  },
  39425: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Eb,
      D: () => Bb,
      e: () => ob,
      i: () => eb,
      l: () => Jb,
      n: () => gb,
      p: () => lb,
      r: () => ab,
      v: () => Mb,
      y: () => Ob
    });
    var Yb = Qb(6817),
      Vb = Qb(39429),
      Hb = Qb(36601);
    const Sb = 1,
      rb = 18,
      fb = 19,
      mb = 20,
      Ab = 21,
      Fb = 22,
      wb = 23,
      Xb = {
        [Sb]: "link",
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
        [rb]: "retry linked",
        [fb]: "fallback linked",
        [mb]: "fallback failed",
        [Ab]: "link stalled",
        [Fb]: "link left pending",
        [wb]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Gb(bb, Lb, Qb) {
      return bb === rb ? "program retry" : bb === Sb ? "program link" : bb === Ab ? "program link stall" : bb === Fb ? "program link pending" : bb === fb || bb === mb || bb === wb ? `program ${Lb} ${Qb}` : "program"
    }
    const Tb = 6,
      kb = 7,
      ib = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck",
        [Tb]: "meshes pack retry recovered",
        [kb]: "meshes pack retry failed"
      };

    function ab(bb, Lb) {
      return bb !== Yb.n.RenderInternal ? null : Lb === Tb ? "recovered" : Lb === kb ? "failed" : null
    }

    function lb(bb) {
      return "recovered" === bb ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
    }
    const Nb = {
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
      sb = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      xb = {
        11: "none read after view",
        12: "some read after view"
      },
      zb = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...xb,
        13: "underwater twins path",
        14: "underwater twins tripped",
        15: "underwater twins built"
      },
      Pb = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function gb(bb, Lb) {
      return bb === Yb.n.RenderSerialLinks && void 0 !== xb[Lb]
    }

    function Jb(bb, Lb) {
      return bb === Yb.n.RenderInternal && (Lb >>> 8 & 255) === Fb
    }

    function eb(bb, Lb) {
      return bb === Yb.n.RenderSerialLinks && void 0 !== Pb[15 & Lb]
    }
    const Kb = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function pb(bb, Lb) {
      var Qb;
      return null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : (0, Hb.b)(Lb)
    }

    function Mb() {
      return (0, Hb.b)((0, Vb.d)())
    }

    function ob(bb, Lb) {
      switch (bb) {
        case Yb.n.RenderSceneRowNotDrawn:
          return {
            words: ` ${pb(Nb,Lb)}`, instance: String(Lb), group: String(bb)
          };
        case Yb.n.RenderChunkMeshNotDrawn: {
          const Qb = 0 === (128 & Lb) ? "" : " shortage",
            Yb = Lb >>> 8;
          return {
            words: ` ${pb(sb,127&Lb)}${Qb}${0===Yb?"":` kind ${(0,Hb.b)(Yb)}`}`,
            instance: String(Lb),
            group: String(bb)
          }
        }
        case Yb.n.RenderInternal: {
          const Qb = pb(ib, 255 & Lb),
            Yb = Lb >>> 8 & 255;
          if (0 === Yb) {
            const Yb = ab(bb, Lb);
            return null !== Yb ? {
              words: ` ${Qb}`,
              instance: String(Lb),
              group: "model pack retry",
              gpuDetails: {
                modelPackRetry: Yb
              }
            } : {
              words: ` ${Qb}`,
              instance: String(Lb),
              group: String(bb)
            }
          }
          const Vb = pb(Xb, Yb),
            Sb = Lb >>> 16;
          return {
            words: ` ${Qb} ${Vb} program ${(0,Hb.b)(Sb)}`,
            instance: `${Qb} ${Vb} ${Sb}`,
            group: Gb(Yb, Vb, Qb),
            gpuDetails: {
              programFailure: Vb,
              program: String(Sb)
            }
          }
        }
        case Yb.n.RenderSerialLinks: {
          if (eb(bb, Lb)) {
            const bb = function(bb) {
              const Lb = (Lb, Qb) => (0, Hb.b)(bb >>> Lb & (1 << Qb) - 1),
                Qb = bb >>> 30 & 1 ? " restored" : "";
              return `link census ${Pb[15&bb]} linked ${Lb(22,8)} failed ${Lb(4,6)} retried ${Lb(10,6)} fallback ${Lb(16,6)}${Qb}`
            }(Lb);
            return {
              words: ` ${bb}`,
              instance: String(15 & Lb),
              group: "link census",
              gpuDetails: {
                linkCensus: bb
              }
            }
          }
          const Qb = pb(zb, Lb);
          return {
            words: ` ${Qb}`,
            instance: String(Lb),
            group: String(bb),
            gpuDetails: {
              serialLinks: Qb
            }
          }
        }
        case Yb.n.RenderGlErrorAfterRestore: {
          const Qb = pb(Kb, 65535 & Lb),
            Yb = Lb >>> 16,
            Vb = 65535 !== Yb;
          return {
            words: ` ${Qb}${Vb?` program ${(0,Hb.b)(Yb)}`:""}`,
            instance: String(Lb),
            group: String(bb),
            gpuDetails: Vb ? {
              glError: Qb,
              program: String(Yb)
            } : {
              glError: Qb
            }
          }
        }
        default:
          return null
      }
    }
    const jb = 2,
      Ib = new Map;

    function Eb(bb) {
      let {
        group: Lb,
        instance: Qb
      } = bb, Yb = Ib.get(Lb);
      return void 0 === Yb && (Yb = [], Ib.set(Lb, Yb)), !Yb.includes(Qb) && (Yb.length >= jb || (Yb.push(Qb), !1))
    }

    function Ob() {
      return Ib.size > 0
    }

    function Bb() {
      Ib.clear()
    }
  },
  39406: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      i: () => Hb
    });
    var Yb = Qb(39413);
    const Vb = new WeakSet;
    const Hb = {
        webgpu: async () => (function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === bb || Vb.has(bb.prototype)) return;
          Vb.add(bb.prototype);
          const Lb = bb.prototype.requestDevice;
          bb.prototype.requestDevice = function(bb) {
            var Qb;
            const Vb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.requiredLimits) && void 0 !== Qb ? Qb : {},
              Hb = Object.keys(Vb).filter((bb => !(bb in this.limits)));
            if (0 === Hb.length) return Lb.call(this, bb);
            const Sb = Object.fromEntries(Object.entries(Vb).filter((bb => {
              let [Lb] = bb;
              return Lb in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Hb.join(", ")}`), (0, Yb.reportDroppedRequiredLimits)(Hb), Lb.call(this, {
              ...bb,
              requiredLimits: Sb
            })
          }
        }(), (await Qb.e(8).then((() => Qb(45968)))).bloxdWasmWebgpu),
        webgl: async () => (await Qb.e(6).then((() => Qb(45976)))).bloxdWasmWebgl,
        webgl1: async () => (await Qb.e(7).then((() => Qb(45994)))).bloxdWasmWebgl1
      },
      Sb = async () => (await Qb.e(5).then((() => Qb(46004)))).compileAnimationPackInWasm
  },
  39402: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb
    });
    var Yb = Qb(954),
      Vb = Qb(111),
      Hb = Qb(802);
    const Sb = new Set(["android", "ios"]);
    let rb = null;

    function fb() {
      return rb ??= function() {
        let bb = null;
        try {
          var Lb, Qb, Vb;
          const Sb = document.createElement("canvas"),
            rb = {
              powerPreference: Hb.d
            };
          if (bb = null !== (Lb = Sb.getContext("webgl2", rb)) && void 0 !== Lb ? Lb : Sb.getContext("webgl", rb), !bb) return null;
          const fb = bb.getExtension("WEBGL_debug_renderer_info");
          if (!fb) return "unknown";
          const mb = String(null !== (Qb = bb.getParameter(fb.UNMASKED_RENDERER_WEBGL)) && void 0 !== Qb ? Qb : "");
          return "" === mb ? "unknown" : (0, Yb.j)(String(null !== (Vb = bb.getParameter(fb.UNMASKED_VENDOR_WEBGL)) && void 0 !== Vb ? Vb : ""), mb)
        } catch {
          return null
        } finally {
          try {
            var Sb, rb;
            null === (Sb = bb) || void 0 === Sb || null === (rb = Sb.getExtension("WEBGL_lose_context")) || void 0 === rb || rb.loseContext()
          } catch {}
        }
      }(), rb
    }

    function mb(bb) {
      const Lb = (0, Vb.pageOperatingSystem)();
      return null === Lb ? null : function(bb, Lb, Qb) {
        const Vb = "software_adapter" === bb.reason ? null : bb.adapter,
          Hb = null === Vb || "" === Vb.vendor ? null : (0, Yb.i)(Vb.vendor, Vb.architecture);
        return null !== Hb && "other_intel" !== Hb ? Hb : Sb.has(Lb) ? null : Qb()
      }(bb, Lb, fb)
    }
  },
  39514: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => kb,
      f: () => sb
    });
    var Yb = Qb(8663),
      Vb = Qb(30),
      Hb = Qb(5760),
      Sb = Qb(6817),
      rb = Qb(39522),
      fb = Qb(8654),
      mb = Qb(39531);

    function Ab(bb, Lb) {
      const Qb = (0, fb.c)(Lb.variants);
      return bb.setShaderPack(Qb.variantFlags, Qb.hooks, Qb.moduleCodes, (0, mb.I)(Lb.layers), mb.n[Lb.policy], Lb.keepCircleShadows)
    }
    const Fb = 0,
      wb = 1,
      Xb = 2,
      Gb = 4,
      Tb = "shaderPack:failedToCompile";
    class kb extends Error {
      constructor(bb) {
        super(`the shader pack can't run in this game: ${bb}`), this.messageKey = bb, this.name = "ShaderPackJoinError"
      }
    }
    const ib = "strict";

    function ab(bb) {
      var Lb;
      return null !== (Lb = bb.harnessPolicy) && void 0 !== Lb ? Lb : ib
    }
    class lb {
      constructor(bb) {
        this.deps = bb, this.pagePack = void 0, this.loaded = null, this.policy = ib, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = bb.load().catch((Lb => (bb.warn("the shader pack could not load: the game draws without it", Lb), {
          status: "none"
        }))).then((async bb => (this.loaded = bb, "active" === bb.status && (this.handOverToPreviews(bb.pack, ab(bb)), this.policy = await this.homePolicy(bb), this.handOver()), bb)))
      }
      async join(bb) {
        this.leave();
        const Lb = this.game,
          [Qb, Vb] = await Promise.all([this.pagePack, this.policyOf(bb)]);
        if (Lb !== this.game || "none" === Qb.status) return null;
        const Hb = "active" === Qb.status ? Qb.pack.variants : Qb.variants,
          Sb = (0, Yb.o)(Hb, Vb);
        if (Sb && "active" === Qb.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Sb) {
          const bb = this.cantRun(Qb, Vb);
          if (null !== bb) return bb
        } else if ("blocked" === Qb.status || null === this.deps.core) return null;
        return this.policy = Vb, this.handOver(), Sb && this.refused ? Tb : (this.joined = !0, this.offInThisGame = !Sb, null)
      }
      async joinWithoutGame() {
        this.leave();
        const bb = await this.pagePack;
        if ("active" !== bb.status) return;
        const Lb = ab(bb);
        Lb !== this.policy && (this.policy = Lb, this.handOver())
      }
      async replay(bb) {
        const Lb = this.join(bb);
        this.replayGame = this.game;
        const Qb = await Lb;
        null === Qb ? this.playable() : this.deps.failInGame(Qb, !1)
      }
      cantRun(bb, Lb) {
        const {
          core: Qb,
          noWebGpu: Yb
        } = this.deps;
        if ("blocked" === bb.status) {
          return "shaderPack:failedUnchecked" === bb.messageKey && null === Qb && Yb.noAdapter ? Yb.messageKey : bb.messageKey
        }
        return this.refused || this.failedPolicies.has(Lb) ? Tb : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var bb;
        return this.runsInJoinedGame() && "active" === (null === (bb = this.loaded) || void 0 === bb ? void 0 : bb.status) ? function(bb, Lb) {
          const Qb = bb.filter((bb => (0, Yb.o)([bb], Lb))),
            Vb = bb => Qb.some((Lb => Lb[bb]));
          return {
            sceneDepth: Vb("sceneDepth"),
            sunShadow: Vb("sunShadow"),
            airShadow: Vb("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Tb);
          else {
            null !== this.couldntRun ? this.notify(Hb.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [bb, Lb] of this.fallbackPolicies) Lb.has(this.policy) && this.notifyFallback(bb)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(bb) {
        for (const {
            code: Lb,
            detail: Qb
          }
          of bb) {
          if (Lb !== Sb.n.RenderShaderPackNotRun) continue;
          const bb = 255 & Qb;
          switch (bb) {
            case Fb:
              this.refused = !0, this.failed();
              break;
            case wb:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case Xb:
            case Gb: {
              const Lb = bb === Gb ? "sky" : "model";
              let Qb = this.fallbackPolicies.get(Lb);
              Qb || (Qb = new Set, this.fallbackPolicies.set(Lb, Qb)), Qb.add(this.policy), this.playing && this.notifyFallback(Lb);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Tb) : this.failedWhileJoining = !0)
      }
      fail(bb) {
        const Lb = this.replayGame !== this.game;
        this.leave(), this.deps.failInGame(bb, Lb)
      }
      notifyFallback(bb) {
        this.notified.has(bb) || (this.notified.add(bb), this.notify(Hb.j[bb].notice))
      }
      notify(bb, Lb) {
        const Qb = this.game;
        this.deps.notify(bb, (() => Qb === this.game && this.joined), Lb)
      }
      handOver() {
        var bb;
        const {
          core: Lb
        } = this.deps;
        null !== Lb && "active" === (null === (bb = this.loaded) || void 0 === bb ? void 0 : bb.status) && (Ab(Lb, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(bb, Lb) {
        const {
          previews: Qb
        } = this.deps;
        null !== Qb && Ab(Qb, {
          ...bb,
          policy: Lb
        })
      }
      homePolicy(bb) {
        const Lb = this.deps.likelyGame();
        return null !== bb.harnessPolicy || null === Lb ? Promise.resolve(ab(bb)) : this.policyOf(Lb)
      }
      policyOf(bb) {
        return this.deps.policyOf(bb).catch((bb => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", bb), ib)))
      }
    }
    const Nb = "wasmShaderPackNotice";

    function sb(bb, Lb, Yb, Sb) {
      return Promise.resolve().then((() => Qb(4892))).then((Lb => {
        let {
          noteShaderPackPresetRenderer: Qb
        } = Lb;
        Qb((() => Promise.resolve(null !== bb)))
      })).catch((bb => {
        Sb("the shader pack preset test could not load", bb)
      })), Vb.i.subscribe(Nb, (bb => {
        let {
          translationKey: Lb,
          stillCurrent: Qb,
          reasonKey: Yb
        } = bb;
        Qb() && Vb.i.YF("chat", (0, Hb.k)(Lb, Yb))
      })), new lb({
        load: xb,
        policyOf: zb,
        likelyGame: rb.g,
        core: bb,
        previews: Lb,
        noWebGpu: Yb,
        notify: (bb, Lb, Qb) => {
          const Yb = {
            translationKey: bb,
            stillCurrent: Lb,
            reasonKey: Qb
          };
          Vb.i.YF(Nb, Yb, !0)
        },
        failInGame: (bb, Lb) => {
          Lb && Qb.e(287).then((() => Qb(42901))).then((bb => {
            let {
              reportShaderPackFailedInGame: Lb
            } = bb;
            Lb()
          })).catch((bb => {
            Sb("the shader pack's failure could not be reported", bb)
          })), Vb.i.YF(Hb.f, bb)
        },
        warn: Sb
      })
    }
    async function xb() {
      const [{
        shaderPackPage: bb,
        harnessShaderPackMode: Lb
      }, {
        shaderPackTextures: Yb
      }] = await Promise.all([Promise.resolve().then((() => Qb(4848))), Promise.resolve().then((() => Qb(4895)))]), Vb = await bb.load();
      return "active" !== Vb.status ? Vb : {
        status: "active",
        pack: {
          variants: Vb.pack.variants,
          layers: Yb().layers,
          keepCircleShadows: Vb.pack.keepCircleShadows
        },
        harnessPolicy: Lb()
      }
    }
    async function zb(bb) {
      var Lb;
      const [{
        shaderPackPage: Yb,
        harnessShaderPackMode: Vb
      }, {
        getShaderPackPolicy: Hb
      }] = await Promise.all([Promise.resolve().then((() => Qb(4848))), Qb.e(121).then((() => Qb(54649)))]);
      return await Yb.load(), null !== (Lb = Vb()) && void 0 !== Lb ? Lb : Hb(bb)
    }
  },
  39557: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      e: () => kb,
      i: () => fb,
      l: () => mb,
      m: () => Ab,
      q: () => wb
    });
    var Yb = Qb(39200),
      Vb = Qb(39564);
    const Hb = "atlas:",
      Sb = 3e4;
    class rb extends Error {
      constructor(bb, Lb) {
        super(`fetching ${bb} answered HTTP ${Lb}`), this.url = bb, this.status = Lb, this.name = "TerrainTextureFetchError"
      }
    }

    function fb(bb) {
      if (!bb.startsWith(Hb)) return null;
      const Lb = Number(bb.slice(Hb.length));
      return Number.isInteger(Lb) && Lb >= 0 ? Lb : null
    }
    async function mb() {
      const bb = await Qb.e(262).then((() => Qb(37066)));
      return {
        atlasSheets: bb.blockAtlasUrls,
        texture: Lb => {
          var Qb, Yb, Hb;
          return null !== (Qb = null !== (Yb = null !== (Hb = bb.animatedBlockTextures[Lb]) && void 0 !== Hb ? Hb : bb.rotatedBlockTextures[Lb]) && void 0 !== Yb ? Yb : Vb.c[Lb]) && void 0 !== Qb ? Qb : null
        }
      }
    }
    async function Ab(bb) {
      const Lb = new AbortController,
        Qb = setTimeout((() => {
          Lb.abort(new DOMException(`${bb} took over ${Sb} ms`, "TimeoutError"))
        }), Sb);
      let Yb;
      try {
        const Qb = await fetch(bb, {
          signal: Lb.signal
        });
        if (!Qb.ok) throw new rb(bb, Qb.status);
        Yb = await Qb.blob()
      } finally {
        clearTimeout(Qb)
      }
      const Vb = await createImageBitmap(Yb, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return wb(Vb)
      } finally {
        Vb.close()
      }
    }
    const Fb = 8192;

    function wb(bb) {
      const {
        width: Lb,
        height: Qb
      } = bb, Vb = Math.max(1, Math.min(Qb, Fb)), Hb = (0, Yb.d)(Lb, Vb, {
        willReadFrequently: !0
      });
      if (!Hb) throw new Error("no 2D context to read the texture back");
      Hb.globalCompositeOperation = "copy";
      const Sb = new Uint8Array(Lb * Qb * 4);
      for (let Yb = 0; Yb < Qb; Yb += Vb) {
        const rb = Math.min(Vb, Qb - Yb);
        Hb.drawImage(bb, 0, Yb, Lb, rb, 0, 0, Lb, rb), Sb.set(Hb.getImageData(0, 0, Lb, rb).data, Yb * Lb * 4)
      }
      return {
        width: Lb,
        height: Qb,
        pixels: Sb
      }
    }
    async function Xb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ab;
      const Yb = [],
        Vb = await Promise.all(bb.map((async bb => {
          var Vb, Sb;
          const rb = null !== (Vb = null === (Sb = Lb.decoded) || void 0 === Sb ? void 0 : Sb.call(Lb, bb)) && void 0 !== Vb ? Vb : null,
            mb = null === rb ? function(bb, Lb) {
              if (bb.startsWith(Hb)) {
                var Qb;
                const Yb = fb(bb);
                return null === Yb ? null : null !== (Qb = Lb.atlasSheets[Yb]) && void 0 !== Qb ? Qb : null
              }
              return Lb.texture(bb)
            }(bb, Lb) : null,
            Ab = null !== rb && void 0 !== rb ? rb : null === mb ? null : Qb(mb);
          if (null === Ab) return Yb.push({
            name: bb,
            url: mb,
            error: new Error(`no URL for terrain texture ${bb}`)
          }), null;
          try {
            const Lb = await Ab;
            if (Lb.pixels.byteLength !== Lb.width * Lb.height * 4) throw new Error(`decoded ${Lb.pixels.byteLength} bytes for ${Lb.width}x${Lb.height} texels`);
            return {
              name: bb,
              texture: Lb
            }
          } catch (Fb) {
            return Yb.push({
              name: bb,
              url: mb,
              error: Fb
            }), null
          }
        }))),
        Sb = Vb.filter((bb => null !== bb)),
        rb = new Uint32Array(2 * Sb.length);
      Sb.forEach(((bb, Lb) => {
        let {
          texture: Qb
        } = bb;
        rb[2 * Lb] = Qb.width, rb[2 * Lb + 1] = Qb.height
      }));
      return {
        handOver: {
          names: Sb.map((bb => {
            let {
              name: Lb
            } = bb;
            return Lb
          })),
          textures: Sb.map((bb => {
            let {
              texture: Lb
            } = bb;
            return Lb.pixels
          })),
          sizes: rb
        },
        failures: Yb
      }
    }
    const Gb = [2e3, 1e4, 3e4, 6e4, 12e4];

    function Tb() {}
    class kb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gb,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = bb, this.retryMs = Lb, this.keepBelow = Qb, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mb,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Yb = ++this.started,
          Vb = {
            decode: Qb.decode,
            wholeAtlas: Qb.wholeAtlas
          };
        return this.loadAndHandOver(Lb, Vb, bb, (() => {
          var bb;
          return Yb < this.landed || !1 === (null === (bb = Qb.wanted) || void 0 === bb ? void 0 : bb.call(Qb))
        }), {
          onTaken: (bb, Qb) => {
            this.landed = Yb, this.current = {
              mine: Yb,
              sources: Lb,
              load: Vb,
              SF: bb,
              failed: Qb
            }
          }
        })
      }
      restore(bb) {
        var Lb;
        const Qb = this.current;
        if (null === Qb) return Promise.resolve(null);
        if ((null === (Lb = this.restoring) || void 0 === Lb ? void 0 : Lb.mine) === Qb.mine) return this.restoring.done;
        const Yb = {
          mine: Qb.mine,
          done: this.restoreLanded(Qb, bb).finally((() => {
            this.restoring === Yb && (this.restoring = null)
          }))
        };
        return this.restoring = Yb, Yb.done
      }
      async restoreLanded(bb, Lb) {
        const Qb = () => this.landed !== bb.mine,
          {
            SF: Yb
          } = bb;
        if (null !== Yb) return this.stopped() ? null : this.core.setTerrainTextures(Yb.names, Yb.textures, Yb.sizes);
        let Vb = Lb;
        for (let Hb = 0;; Hb++) {
          const Lb = this.retryMs.at(Hb),
            Yb = {
              allOrNothingExcept: void 0 === Lb ? void 0 : bb.failed
            },
            Sb = await this.loadAndHandOver(bb.sources, bb.load, Vb, Qb, Yb);
          if (!1 !== Sb || void 0 === Lb || this.stopped()) return Sb;
          if (Vb = Tb, await new Promise((bb => {
              setTimeout(bb, Lb)
            })), Qb()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Hb = this.core.terrainTextureNames();
        var Sb;
        if (0 === Hb.length) return null === (Sb = Vb.onTaken) || void 0 === Sb || Sb.call(Vb, null, new Set), !0;
        let rb, mb;
        try {
          rb = await bb(), mb = await Xb(Hb, rb, Lb.decode)
        } catch (kb) {
          return Yb() ? null : (Qb({
            name: null,
            url: null,
            error: kb
          }), !1)
        }
        if (Yb() || this.stopped()) return null;
        for (const fb of mb.failures) Qb(fb);
        const Ab = Vb.allOrNothingExcept;
        if (void 0 !== Ab && mb.failures.some((bb => {
            let {
              name: Lb
            } = bb;
            return null === Lb || !Ab.has(Lb)
          })) || !0 === Lb.wholeAtlas && mb.failures.some((bb => {
            let {
              name: Lb
            } = bb;
            return null === Lb || null !== fb(Lb)
          }))) return !1;
        const {
          handOver: Fb
        } = mb, wb = function(bb) {
          return bb.textures.reduce(((bb, Lb) => bb + Lb.byteLength), 0)
        }(Fb) < this.keepBelow, Gb = this.core.setTerrainTextures(Fb.names, Fb.textures, Fb.sizes, wb ? void 0 : () => {
          !async function(bb, Lb) {
            await Lb;
            for (const {
                buffer: Yb
              }
              of bb) {
              const bb = Yb;
              var Qb;
              if (!bb.detached) null === (Qb = bb.transfer) || void 0 === Qb || Qb.call(bb, 0)
            }
          }(Fb.textures, rb.heldUntil)
        });
        if (Gb) {
          var Tb;
          const bb = new Set(mb.failures.flatMap((bb => {
            let {
              name: Lb
            } = bb;
            return null === Lb ? [] : [Lb]
          })));
          null === (Tb = Vb.onTaken) || void 0 === Tb || Tb.call(Vb, wb ? Fb : null, bb)
        }
        return Gb
      }
    }
  },
  36733: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      g: () => wb,
      h: () => Ab
    });
    var Yb = Qb(954),
      Vb = Qb(111),
      Hb = Qb(796),
      Sb = Qb(1043);
    const rb = new Set(["mali_bifrost"]);

    function fb() {
      return !1
    }

    function mb() {
      if (Sb.f) return;
      const bb = (0, Vb.pageOperatingSystem)();
      if ("android" !== bb && "windows" !== bb) return;
      if ("windows" === bb) {
        if ((0, Sb.b)("webgl_default")) return;
        return bb => "qualcomm" === (0, Vb.normaliseGpuVendor)((0, Hb.c)(bb).vendor)
      }
      const Lb = (0, Yb.o)();
      return null !== Lb && rb.has(Lb) ? (0, Sb.b)("bifrost_webgl2") ? void 0 : bb => (0, Yb.n)((0, Hb.c)(bb).vendor, Lb) : (0, Sb.b)("webgl_default") ? void 0 : fb
    }

    function Ab(bb, Lb) {
      return "override" === bb ? () => !0 : "setting" === bb ? Fb : Lb()
    }

    function Fb(bb) {
      const {
        vendor: Lb,
        architecture: Qb
      } = (0, Hb.c)(bb);
      return "powervr_rogue" !== (0, Yb.i)(Lb, Qb) || "powervr_b_d" === (0, Yb.o)()
    }
    async function wb(bb) {
      try {
        const Lb = Ab(bb ? "setting" : "default", mb),
          Qb = navigator.gpu;
        if (void 0 === Lb || Lb === fb || void 0 === Qb) return !1;
        const Yb = await (0, Hb.m)(Qb, {
          seed: !1,
          compatibility: Lb
        });
        return "string" !== typeof Yb && Yb.compatibility && !(0, Hb.j)(Yb.adapter)
      } catch (Lb) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Lb), !1
      }
    }
  },
  39429: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      e: () => mb
    });
    var Yb = Qb(111),
      Vb = Qb(5944);
    const Hb = "webgpuPipeline";

    function Sb(bb) {
      return bb.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let rb = null;

    function fb() {
      if (null === rb) try {
        bb = (0, Yb.getBrowserName)(), Lb = (0, Yb.getBrowserVersion)(), Qb = (0, Yb.getOperatingSystem)(), Vb = (0, Yb.getOperatingSystemVersion)(), rb = `${bb.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Lb?"unknown":Sb(Lb)}-${Qb}${void 0===Vb?"":`_${Sb(Vb)}`}`
      } catch (Hb) {
        console.warn("The user agent couldn't be read for its browser code", Hb), rb = "unknown"
      }
      var bb, Lb, Qb, Vb;
      return rb
    }

    function mb() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Lb = `WGPU-${fb()}`,
        Yb = (bb, Yb) => {
          const {
            reason: Sb,
            message: rb
          } = Yb, fb = String(rb);
          if ((0, Vb.A)(Sb, fb)) return;
          const mb = {
            pipeline: null !== bb && void 0 !== bb ? bb : "",
            reason: String(Sb),
            browserMessage: fb
          };
          Promise.resolve().then((() => Qb(39413))).then((bb => {
            let {
              reportCrash: Qb
            } = bb;
            Qb({
              kind: "coreError",
              code: Lb,
              site: Hb,
              fatal: !1,
              message: `${mb.pipeline} ${mb.reason}: ${mb.browserMessage}`,
              details: mb,
              error: Yb
            })
          })).catch((bb => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", bb)
          }))
        },
        Sb = bb.createRenderPipelineAsync;
      bb.createRenderPipelineAsync = function(bb) {
        return Sb.call(this, bb).catch((Lb => {
          throw Yb(bb.label, Lb), Lb
        }))
      };
      const rb = bb.createComputePipelineAsync;
      bb.createComputePipelineAsync = function(bb) {
        return rb.call(this, bb).catch((Lb => {
          throw Yb(bb.label, Lb), Lb
        }))
      }
    }
  },
  39365: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb,
      g: () => fb
    });
    var Yb = Qb(802);
    let Vb = !1;

    function Hb() {
      let bb = null;
      try {
        return bb = document.createElement("canvas").getContext("webgl2"), null !== bb
      } catch {
        return !1
      } finally {
        try {
          var Lb, Qb;
          null === (Lb = bb) || void 0 === Lb || null === (Qb = Lb.getExtension("WEBGL_lose_context")) || void 0 === Qb || Qb.loseContext()
        } catch {}
      }
    }

    function Sb() {
      "hidden" === document.visibilityState && (Vb = !1, document.removeEventListener("visibilitychange", Sb))
    }

    function rb() {
      Vb || "visible" !== document.visibilityState || !(0, Yb.q)() && !Hb() || (Vb = !0, document.addEventListener("visibilitychange", Sb))
    }

    function fb() {
      return Vb || Hb()
    }
  },
  8654: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => eb,
      f: () => Kb,
      i: () => Pb,
      k: () => zb
    });
    var Yb = Qb(8663);
    const Vb = 8,
      Hb = 3,
      Sb = 1,
      rb = 2,
      fb = 4,
      mb = 8,
      Ab = 16,
      Fb = 32,
      wb = 64,
      Xb = 128,
      Gb = 256,
      Tb = 512,
      kb = 1024,
      ib = 2048,
      ab = 16384,
      lb = 32768,
      Nb = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Yb.l, Yb.h];

    function sb(bb) {
      if (!bb) return 0;
      const Lb = Nb.indexOf(bb);
      if (Lb <= 0) throw new Error(`"${bb}" is not a shader pack hook function`);
      return Lb
    }

    function xb(bb) {
      if (0 === bb) return null;
      const Lb = Nb[bb];
      if (void 0 === Lb) throw new Error(`${bb} is not a shader pack hook function id`);
      return Lb
    }

    function zb(bb) {
      const Lb = Yb.c.length;
      return {
        strict: bb >= Lb,
        program: Yb.c[bb % Lb]
      }
    }

    function Pb(bb) {
      return Number(bb.strict) * Yb.c.length + Yb.c.indexOf(bb.program)
    }

    function gb(bb) {
      return "" === bb ? [] : bb.split(" ")
    }

    function Jb(bb) {
      if (null === bb) return 0;
      if (bb === Yb.l) return Gb;
      if (bb === Yb.h) return Tb;
      throw new Error(`"${bb}" is not what bloxdSky calls`)
    }

    function eb(bb) {
      const Lb = {
        variantFlags: new Uint16Array(Vb),
        hooks: new Uint8Array(Vb * Hb),
        moduleCodes: Array(Vb).fill(""),
        reads: Array(2 * Vb).fill("")
      };
      for (const Qb of bb) {
        const bb = Pb(Qb.key),
          Yb = (bb, Lb) => null === Qb.hooks.surface || Qb.reads.fragment.includes(bb) ? 0 : Lb;
        Lb.variantFlags[bb] = (Qb.sceneDepth ? Sb : 0) | (Qb.movesVertices ? rb : 0) | (Qb.sunShadow ? fb : 0) | (Qb.airShadow ? mb : 0) | (Qb.discards ? Ab : 0) | Yb("localPosition", Fb) | Yb("enchantSpeed", wb) | Yb("enchantTier", Xb) | Jb(Qb.sky) | (Qb.noise ? kb : 0) | (Qb.stars ? ib : 0) | (Qb.texel ? ab : 0) | (Qb.skyCells ? lb : 0), Lb.hooks[bb * Hb] = sb(Qb.hooks.vertex), Lb.hooks[bb * Hb + 1] = sb(Qb.hooks.surface), Lb.hooks[bb * Hb + 2] = sb(Qb.hooks.light), Lb.moduleCodes[bb] = Qb.moduleCode, Lb.reads[2 * bb] = Qb.reads.vertex.join(" "), Lb.reads[2 * bb + 1] = Qb.reads.fragment.join(" ")
      }
      if (bb.some((bb => void 0 !== bb.retryModuleCode))) {
        const Qb = Array(Vb).fill("");
        for (const Lb of bb) Qb[Pb(Lb.key)] = Lb.retryModuleCode ?? "";
        Lb.moduleCodes.push(...Qb)
      }
      return Lb
    }

    function Kb(bb) {
      const {
        hooks: Lb,
        moduleCodes: Qb,
        reads: Fb
      } = bb;
      return Array.from(bb.variantFlags, ((bb, wb) => {
        const Xb = wb * Hb,
          Nb = Qb[Vb + wb];
        return {
          key: zb(wb),
          hooks: {
            vertex: xb(Lb[Xb]),
            surface: xb(Lb[Xb + 1]),
            light: xb(Lb[Xb + 2])
          },
          moduleCode: Qb[wb],
          sceneDepth: 0 !== (bb & Sb),
          sunShadow: 0 !== (bb & fb),
          airShadow: 0 !== (bb & mb),
          movesVertices: 0 !== (bb & rb),
          discards: 0 !== (bb & Ab),
          sky: 0 !== (bb & Gb) ? Yb.l : 0 !== (bb & Tb) ? Yb.h : null,
          noise: 0 !== (bb & kb),
          stars: 0 !== (bb & ib),
          texel: 0 !== (bb & ab),
          skyCells: 0 !== (bb & lb),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(Qb[wb]),
          reads: {
            vertex: gb(Fb[2 * wb]),
            fragment: gb(Fb[2 * wb + 1])
          },
          ...Nb ? {
            retryModuleCode: Nb
          } : {}
        }
      }))
    }
  },
  39531: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      B: () => fb,
      F: () => Sb,
      I: () => lb,
      M: () => kb,
      Q: () => ib,
      S: () => ab,
      d: () => Vb,
      h: () => Yb,
      i: () => Tb,
      m: () => Xb,
      n: () => Nb,
      q: () => Ab,
      r: () => Fb,
      v: () => Hb,
      x: () => mb,
      y: () => rb
    });
    const Yb = 3,
      Vb = 0,
      Hb = 1,
      Sb = 2,
      rb = {
        uniform: 3,
        Uw: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      fb = 10,
      mb = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Ab = {
        texture: 14,
        sampler: 15
      },
      Fb = 256,
      wb = "BloxdPackInputs",
      Xb = "bloxdPackInputs",
      Gb = [{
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
      Tb = 80;

    function kb() {
      const bb = Gb.map((bb => {
          let {
            name: Lb,
            type: Qb
          } = bb;
          return `    ${Lb}: ${Qb},\n`
        })).join(""),
        Lb = `@group(${Yb})`,
        Qb = Ab;
      return `struct ${wb} {\n${bb}}\n${Lb} @binding(${Vb}) var<uniform> ${Xb}: ${wb};\n${Lb} @binding(${Qb.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Lb} @binding(${Qb.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function ib() {
      const bb = new Uint8Array(Fb * Fb * 4);
      for (let Lb = 0; Lb < bb.length; Lb++) {
        let Qb = Lb ^ Lb >>> 16;
        Qb = Math.imul(Qb, 2146121005), Qb ^= Qb >>> 15, Qb = Math.imul(Qb, 2221713035), bb[Lb] = (Qb ^ Qb >>> 16) >>> 24
      }
      return bb
    }

    function ab(bb, Lb) {
      const Qb = new DataView(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Tb),
        [Yb, Vb, Hb, Sb, rb, fb] = Gb;
      Qb.setFloat32(Yb.offset, Lb.seconds, !0), Qb.setUint32(Vb.offset, Lb.lit ? 1 : 0, !0);
      for (let mb = 0; mb < 3; mb++) Qb.setInt32(Hb.offset + 4 * mb, Lb.renderOffset[mb], !0), Qb.setFloat32(Sb.offset + 4 * mb, Lb.sunDirection[mb], !0), Qb.setFloat32(rb.offset + 4 * mb, Lb.eyePosition[mb], !0), Qb.setFloat32(fb.offset + 4 * mb, Lb.shadowDirection[mb], !0)
    }

    function lb(bb) {
      const Lb = new Uint32Array(Math.max(1, bb.length));
      return bb.forEach(((bb, Qb) => {
        let {
          id: Yb,
          rotation: Vb
        } = bb;
        Lb[Qb] = 65535 & Yb | (3 & Vb) << 16
      })), Lb
    }
    const Nb = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  8663: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      g: () => Hb,
      h: () => Sb,
      l: () => Vb,
      n: () => mb,
      o: () => Ab,
      p: () => rb,
      t: () => fb
    });
    const Yb = ["terrain", "liquid", "model", "sky"],
      Vb = "bloxdSkyLight",
      Hb = "bloxdSky",
      Sb = "bloxdDefaultSkyLight";

    function rb() {
      const bb = [];
      for (const Lb of [!1, !0])
        for (const Qb of Yb) bb.push({
          strict: Lb,
          program: Qb
        });
      return bb
    }

    function fb(bb) {
      return `${bb.strict?"strict":"allow"}.${bb.program}`
    }

    function mb(bb) {
      return !bb.hooks.vertex && !bb.hooks.surface && !bb.hooks.light
    }

    function Ab(bb, Lb) {
      return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);