export const id = 160;
export const ids = [160];
export const modules = {
  35771: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Cr
    });
    var pr = tr(278),
      sr = tr(142),
      Kr = tr(35773);

    function Cr() {
      var rr, Lr, tr;
      return null !== (rr = (0, pr.h)(null !== (Lr = null === (tr = (0, sr.p)()) || void 0 === tr ? void 0 : tr.renderer) && void 0 !== Lr ? Lr : null, (0, sr.n)())) && void 0 !== rr ? rr : "unknown"
    }

    function br(rr, Lr, tr, pr, sr) {
      const Cr = null === Lr ? "untimed" : `${Math.round(Lr)} ms`;
      return `frames stalled, ${tr}, gpu ${(0,Kr.d)(sr)}, blocking ${Cr}, drawn ${Math.round(rr)} ms apart, timers ${pr.timers}, timer gap ${Math.round(pr.longestGapMs)} ms`
    }
  },
  38432: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr
    });
    var pr = tr(10360),
      sr = tr(7747),
      Kr = tr(38439);
    const Cr = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      br = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function kr(rr, Lr) {
      if (rr instanceof sr.i) return {
        at: Cr[Lr],
        code: 0
      };
      const tr = (0, pr.d)(rr),
        kr = "number" === typeof tr ? tr : 0;
      return null !== (0, Kr.c)(kr).name ? {
        at: "refused",
        code: kr
      } : {
        at: br[Lr],
        code: kr
      }
    }
  },
  10360: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => Cr,
      h: () => br,
      k: () => Sr,
      n: () => kr
    });
    var pr = tr(192),
      sr = tr(5780);

    function Kr(rr) {
      return Cr(rr) === pr.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Cr(rr) {
      return "object" === typeof rr && null !== rr ? rr.code : void 0
    }

    function br(rr) {
      var Lr;
      return null !== (Lr = Object.keys(sr.d).find((Lr => sr.d[Lr] === rr))) && void 0 !== Lr ? Lr : null
    }

    function kr(rr) {
      return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sr = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  35773: (rr, Lr, tr) => {
    function pr(rr) {
      return String(rr).replace(/\d/g, (rr => String.fromCharCode(97 + Number(rr))))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  38439: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      c: () => kr,
      f: () => Cr,
      j: () => sr
    });
    var pr = tr(192);

    function sr(rr) {
      const Lr = rr.endsWith(pr.q);
      return {
        text: (Lr ? rr.slice(0, -pr.q.length) : rr) || null,
        dropsCache: Lr
      }
    }
    const Kr = "Either your internet isn't working or this is a bug.";

    function Cr(rr, Lr) {
      const tr = kr(rr);
      return null !== tr.name && "" === pr.e[tr.name].text && null !== Lr ? Lr : tr.reason
    }
    const br = "You were removed from the game.";

    function kr(rr) {
      var Lr;
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const sr = null !== (Lr = Object.keys(pr.e).find((Lr => pr.e[Lr].code === rr))) && void 0 !== Lr ? Lr : null;
      if (null === sr) return {
        code: rr,
        name: sr,
        reason: null !== tr && void 0 !== tr ? tr : `${Kr}\nCode: ${rr}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Cr,
        canReconnect: kr = !1
      } = pr.e[sr], Sr = rr === pr.e.outdatedVersion.code || rr === pr.e.loadRecaptchaError.code;
      return {
        code: rr,
        name: sr,
        reason: "" !== Cr ? Cr : null !== tr && void 0 !== tr ? tr : rr === pr.e.gameOrPluginKick.code ? br : `Code: ${rr}`,
        canReconnect: kr,
        automaticallyReconnect: rr === pr.e.customGameUpdated.code || rr === pr.e.duplicateLobbyNameError.code,
        requiresRefresh: Sr
      }
    }
  },
  38376: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr,
      g: () => Rr,
      i: () => Cr,
      l: () => sr,
      o: () => br,
      r: () => Sr
    });
    class pr extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function sr(rr) {
      return rr instanceof RangeError && /call stack/i.test(rr.message) || rr instanceof Error && "InternalError" === rr.name && /recursion/i.test(rr.message)
    }
    const Kr = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function Cr(rr) {
      var Lr;
      return rr instanceof WebAssembly.RuntimeError || rr instanceof pr || sr(rr) && Kr.test(null !== (Lr = rr.stack) && void 0 !== Lr ? Lr : "")
    }

    function br(rr, Lr) {
      if (Cr(rr)) throw rr;
      console.error(Lr, rr)
    }

    function kr(rr, Lr, tr, sr, Kr) {
      if (Lr % sr !== 0 || Lr + tr > rr.byteLength) throw new pr(`${Kr}: ${tr} bytes at ${Lr}, ${sr}-aligned, outside ${rr.byteLength} bytes of memory`)
    }

    function Sr(rr, Lr, tr, pr, sr) {
      return 0 === tr ? null : (kr(Lr, tr, pr * rr.BYTES_PER_ELEMENT, rr.BYTES_PER_ELEMENT, sr), new rr(Lr, tr, pr))
    }

    function Rr(rr, Lr, tr, pr, sr) {
      return 0 === Lr ? null : (kr(rr, Lr, tr, pr, sr), new DataView(rr, Lr, tr))
    }
  },
  38273: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => uL,
      F: () => tL,
      J: () => sL,
      K: () => zr,
      N: () => kL,
      P: () => bL,
      R: () => KL,
      U: () => RL,
      V: () => gL,
      X: () => SL,
      _: () => CL,
      ab: () => NL,
      cb: () => Tr,
      db: () => aL,
      e: () => nr,
      eb: () => vL,
      h: () => cL,
      ib: () => Jr,
      k: () => HL,
      lb: () => Wr,
      m: () => ZL,
      p: () => jL,
      t: () => BL,
      u: () => xL,
      y: () => wL
    });
    var pr = tr(375),
      sr = tr(271),
      Kr = tr(278),
      Cr = tr(26),
      br = tr(4217),
      kr = tr(733),
      Sr = tr(5645),
      Rr = tr(4153),
      Nr = tr(4176),
      yr = tr(107),
      qr = tr(144),
      Br = tr(367),
      ar = tr(50),
      er = tr(359),
      Zr = tr(129),
      vr = tr(684),
      wr = tr(794),
      xr = tr(346),
      jr = tr(142),
      gr = tr(137),
      cr = tr(6082),
      lr = tr(38275),
      fr = tr(1894),
      ur = tr(38277),
      Hr = tr(38285),
      Er = tr(35879),
      Yr = tr(38294),
      Fr = tr(38299);
    const ir = "bloxd-webgpuOffAfterLoss",
      nr = "context:webgl",
      Dr = "probe:threw";

    function Tr(rr) {
      return rr.includes("Web page caused context loss and was blocked")
    }

    function Jr() {
      const rr = document.createElement("canvas");
      let Lr = "";
      rr.addEventListener("webglcontextcreationerror", (rr => {
        Lr = rr.statusMessage
      }));
      try {
        var tr, pr;
        null === (tr = rr.getContext("webgl")) || void 0 === tr || null === (pr = tr.getExtension("WEBGL_lose_context")) || void 0 === pr || pr.loseContext()
      } catch (sr) {
        return String(sr)
      }
      return Lr
    }

    function Wr(rr) {
      let Lr;
      try {
        Lr = rr.getContext("webgl", {
          powerPreference: jr.d
        })
      } catch {
        Lr = null
      }
      if (null === Lr) return null;
      let tr = null;
      try {
        const rr = Lr.getParameter(Lr.MAX_TEXTURE_SIZE);
        tr = "number" === typeof rr && rr > 0 ? rr : null
      } catch {
        tr = null
      }
      try {
        var pr;
        null === (pr = Lr.getExtension("WEBGL_lose_context")) || void 0 === pr || pr.loseContext()
      } catch {}
      return tr
    }
    const Pr = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]);

    function or() {
      return "ios" === (0, yr.getOperatingSystem)() ? "ios" : "other"
    }
    const Or = "mali_valhall",
      Ar = new Set(["nvidia_pre_turing"]),
      dr = new Set(["intel_gen7_8"]),
      Ir = new Set(["intel_gen11"]);
    const Xr = new Set(["powervr_rogue"]);

    function Mr(rr, Lr, tr) {
      return Pr.has(rr) ? "android_arm" === rr && Lr === Or && "mobileAndroid" !== tr ? "webgpu_default" : "webgl_default" : null
    }

    function hr(rr) {
      return function(rr) {
        try {
          return rr()
        } catch {
          return null
        }
      }((() => {
        var Lr, tr, pr, Cr;
        const br = null !== (Lr = null === (tr = rr.info) || void 0 === tr ? void 0 : tr.vendor) && void 0 !== Lr ? Lr : "";
        return "windows" === (0, yr.getOperatingSystem)() && "" !== br && "intel" !== (0, yr.normaliseGpuVendor)(br) ? null : ((0, yr.seedGpuVendor)(br), (0, wr.j)() ? "webgl_default" : Mr((0, sr.f)(), (0, Kr.e)(br, null !== (pr = null === (Cr = rr.info) || void 0 === Cr ? void 0 : Cr.architecture) && void 0 !== pr ? pr : ""), qr.siteUsed))
      }))
    }

    function mr() {
      var rr;
      return {
        gpu: null !== (rr = navigator.gpu) && void 0 !== rr ? rr : null,
        webgl2: Yr.h,
        webgl1: () => function(rr) {
          let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lr.b;
          try {
            Lr = rr.getContext("webgl")
          } catch {
            Lr = null
          }
          if (null === Lr) return [nr];
          const pr = [];
          try {
            for (const sr of tr.extensions) null === Lr.getExtension(sr) && pr.push(sr);
            for (const [sr, Kr] of Object.entries(tr.limits)) {
              const rr = Lr[sr],
                tr = "number" === typeof rr ? Lr.getParameter(rr) : null;
              ("number" !== typeof tr || tr < Kr) && pr.push(`limit:${sr}`)
            }
            const rr = Lr.getShaderPrecisionFormat(Lr.VERTEX_SHADER, Lr.HIGH_FLOAT);
            (null === rr || rr.precision < tr.vertexHighFloatBits) && pr.push("precision:vertex_high_float")
          } catch {
            pr.push(Dr)
          }
          try {
            var sr;
            null === (sr = Lr.getExtension("WEBGL_lose_context")) || void 0 === sr || sr.loseContext()
          } catch {}
          return pr
        }(document.createElement("canvas")),
        webgl1First: () => Qr((() => function(rr, Lr) {
          if ("chrome_os" !== rr) return !1;
          const tr = Lr();
          return null !== tr && Xr.has((0, Kr.g)(tr.vendor, tr.renderer))
        }((0, yr.getOperatingSystem)(), jr.C))),
        offAfterLoss: rr => Qr((() => rr ? (0, er.D)() : Cr.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: xr.e,
        oldIntelDriver: rr => Qr((() => (0, Zr.k)(rr))),
        intelGen9: rr => Qr((() => (0, Zr.x)(rr))),
        storeIntelGen9Verdict: rr => {
          ar.h.setItem(Zr.V, rr)
        },
        gpuClassWebGlArm: hr,
        storeGpuClassVerdict: rr => {
          ar.h.setItem(Zr.R, rr)
        },
        gpuClassOnWebGl: rr => (0, vr.e)(rr),
        webGlDefaultFamily: rr => {
          var Lr;
          const tr = (0, Kr.e)(rr.vendor, rr.architecture);
          return function(rr, Lr) {
            return dr.has(Lr) || "chrome_os" === rr && Ir.has(Lr)
          }(null !== (Lr = (0, yr.pageOperatingSystem)()) && void 0 !== Lr ? Lr : "other", tr)
        },
        storeWebGlDefaultFamilyVerdict: rr => {
          ar.h.setItem(Zr.eb, rr)
        },
        override: () => Gr(),
        claimed: () => {
          const rr = Vr((0, kr.o)());
          return "webgpu" === rr && (0, wr.j)() ? null : rr
        },
        webGpuSetting: () => {
          const rr = ar.h.getItem(pr.cc);
          return "boolean" === typeof rr ? rr : null
        },
        heldBack: () => vr.h,
        storeHoldbackSpared: rr => {
          ar.h.setItem(Zr.M, rr)
        },
        intelGen9OnWebGl: () => vr.i,
        FB: () => Qr((() => (0, Nr.e)(yr.featureFlags.settings.canUseShaderPacks))),
        windows: () => Qr((() => "windows" === (0, yr.getOperatingSystem)())),
        defaultCompatibility: Er.c
      }
    }

    function Gr() {
      let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, br.t)("render") && "webgl1" === (0, br.r)("renderer")) return "webgl1";
      const Lr = [() => new URLSearchParams(window.location.search).get(Rr.e), () => ar.h.getItem(Rr.f), () => {
        const Lr = localStorage.getItem(ir);
        return null !== Lr && rr && localStorage.removeItem(ir), "1" === Lr ? "webgl2" : null
      }];
      for (const tr of Lr) {
        let rr = null;
        try {
          rr = Vr(tr())
        } catch {}
        if (null !== rr) return rr
      }
      return null
    }

    function Qr(rr) {
      try {
        return rr()
      } catch {
        return !1
      }
    }

    function Vr(rr) {
      return "lite" === rr ? "webgpu" : "webgl2" === rr || "babylon" === rr ? "webgl" : null
    }

    function zr(rr) {
      return "none" === rr || "compatibility_mode" === rr
    }
    async function Ur() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mr();
      const Lr = await async function(rr) {
        const Lr = LL(rr),
          {
            source: tr
          } = Lr,
          pr = !Lr.asked,
          sr = "gpu" in Lr && Lr.heldBack,
          Cr = function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return sr && !zr(rr) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: tr
            } : {
              reason: rr,
              adapter: Lr,
              source: tr
            }
          };
        if (!("gpu" in Lr)) return Cr(Lr.refused);
        let br;
        try {
          br = await (0, fr.h)((0, gr.q)(Lr.gpu, {
            compatibility: rL(rr, Lr)
          }), lL, `requestAdapter didn't settle in ${lL/1e3} s`)
        } catch {
          return Cr("adapter_error")
        }
        if ("string" === typeof br) return Cr(br);
        const {
          adapter: kr,
          compatibility: Sr
        } = br, Rr = (0, gr.d)(kr);
        if ((0, gr.k)(kr)) return Cr("software_adapter", Rr);
        const Nr = rr.windows() && function(rr) {
          return Ar.has((0, Kr.e)(rr.vendor, rr.architecture))
        }(Rr);
        if (rr.storeHoldbackSpared(Nr), sr && !Nr) return Cr("webgl_holdback");
        const yr = rr.intelGen9(kr);
        rr.storeIntelGen9Verdict(yr);
        const qr = yr ? null : rr.gpuClassWebGlArm(kr);
        rr.storeGpuClassVerdict(null !== qr && void 0 !== qr && qr);
        const Br = rr.webGlDefaultFamily(Rr);
        if (rr.storeWebGlDefaultFamilyVerdict(Br), pr && rr.oldIntelDriver(kr)) return Cr("old_intel_driver", Rr);
        if ("default" === tr && yr && rr.intelGen9OnWebGl()) return Cr("intel_gen9", Rr);
        if ("default" === tr && null !== qr && rr.gpuClassOnWebGl(qr)) return Cr("gpu_class_webgl", Rr);
        if ("default" === tr && Br) return Cr("gpu_wasm_arm", Rr);
        return Cr(Sr ? "compatibility_mode" : "none", Rr)
      }(rr);
      if (zr(Lr.reason)) return {
        backend: "webgpu",
        ...Lr
      };
      const tr = "webgl1" === rr.override(),
        pr = "not_requested" === Lr.reason && ("override" === Lr.source || "claim" === Lr.source),
        sr = !tr && !pr && rr.webgl1First();
      if (!tr && !sr && rr.webgl2()) return {
        backend: "webgl",
        ...Lr
      };
      const Cr = rr.webgl1();
      return 0 === Cr.length ? {
        backend: "webgl1",
        ...Lr
      } : sr && rr.webgl2() ? {
        backend: "webgl",
        ...Lr
      } : {
        missing: Cr
      }
    }

    function rL(rr, Lr) {
      let {
        source: tr,
        asked: pr
      } = Lr;
      return pr || "default" === tr ? (0, Er.f)(pr, rr.defaultCompatibility) : void 0
    }

    function LL(rr) {
      const Lr = rr.override(),
        tr = rr.webGpuSetting(),
        pr = null === Lr && !0 !== tr && rr.FB(),
        sr = null !== Lr || null !== tr || pr ? null : rr.claimed(),
        Kr = null !== Lr ? "override" : !0 === tr ? "setting" : pr ? "pack" : !1 === tr ? "setting" : null !== sr ? "claim" : "default",
        Cr = function(rr) {
          return "override" === rr || "setting" === rr
        }(Kr);
      if ("webgl" === Lr || "webgl1" === Lr || "webgl" === sr || "setting" === Kr && !1 === tr) return {
        source: Kr,
        asked: Cr,
        refused: "not_requested"
      };
      if (!rr.gpu) return {
        source: Kr,
        asked: Cr,
        refused: "no_webgpu_api"
      };
      const br = "default" === Kr && rr.heldBack();
      if (br && !rr.windows()) return {
        source: Kr,
        asked: Cr,
        refused: "webgl_holdback"
      };
      const kr = Cr ? null : rr.offAfterLoss("pack" === Kr) ? "off_after_loss" : rr.fewWasmMemories() ? "few_wasm_memories" : null;
      return null !== kr ? {
        source: Kr,
        asked: Cr,
        refused: br ? "webgl_holdback" : kr
      } : {
        source: Kr,
        asked: Cr,
        heldBack: br,
        gpu: rr.gpu
      }
    }

    function tL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...mr(),
          override: () => Gr(!1)
        },
        Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yr.isWebKit,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : or;
      try {
        if (!Lr()) return !1;
        const pr = LL(rr);
        if (!("gpu" in pr) || pr.heldBack) return !1;
        const sr = "default" === pr.source ? Mr(tr(), "apple", qr.siteUsed) : null;
        return null === sr || !rr.gpuClassOnWebGl(sr)
      } catch (pr) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", pr), !1
      }
    }
    let pL = !1;
    async function sL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr();
      if (null === rr) return null;
      const tr = await Ur(Lr);
      return pL = !("missing" in tr) && "webgpu" === tr.backend && "claim" === tr.source, "missing" in tr ? tr : {
        ...tr,
        load: rr[tr.backend]
      }
    }
    async function KL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr().gpu,
        pr = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== rr.backend) return !1;
      const sr = qL(rr, Lr, "indirectDraws", "off", "on");
      if (null !== sr) return sr;
      if (null !== rr.adapter && (0, Zr.y)(rr.adapter, pr)) return !0;
      if (null === tr) return !1;
      try {
        var Kr;
        const rr = await (0, fr.h)(tr.requestAdapter({
          powerPreference: "low-power"
        }).then((async rr => (null !== rr && await (0, gr.h)(rr), rr))), lL, `the low-power requestAdapter didn't settle in ${lL/1e3} s`);
        return (0, Zr.y)(null !== (Kr = null === rr || void 0 === rr ? void 0 : rr.info) && void 0 !== Kr ? Kr : {}, pr)
      } catch (Cr) {
        return Cr instanceof fr.d
      }
    }

    function CL(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yr.pageOperatingSystem)();
      if ("webgpu" !== rr.backend) return !1;
      const sr = qL(rr, Lr, "terrainFetch", "texture", "storage");
      return null !== sr ? sr : null !== rr.adapter && ((0, Zr.s)(rr.adapter, tr) || (0, Zr.o)(rr.adapter, pr))
    }

    function bL(rr, Lr) {
      if ("webgpu" !== rr.backend) return !1;
      const tr = qL(rr, Lr, "skyOrder", "early", "last");
      return null !== tr ? tr : null !== rr.adapter && (0, Kr.e)(rr.adapter.vendor, rr.adapter.architecture) === Or
    }

    function kL(rr, Lr) {
      if ("webgpu" !== rr.backend) return !1;
      const tr = qL(rr, Lr, "uploadCopies", "off", "on");
      return null !== tr ? tr : null !== rr.adapter && "powervr_rogue" === (0, Kr.e)(rr.adapter.vendor, rr.adapter.architecture)
    }

    function SL(rr, Lr, tr) {
      if ("webgpu" !== rr.backend) return !1;
      const pr = qL(rr, Lr, "sceneDepth", "off", "on");
      return null !== pr ? pr : null !== rr.adapter && (0, Zr.w)(rr.adapter, tr)
    }

    function RL(rr, Lr) {
      return "webgl" === rr.backend ? qL(rr, Lr, "instancedTerrain", "1", "0") : null
    }

    function NL(rr, Lr) {
      return "webgpu" !== rr.backend || Lr && (null === rr.adapter || !(0, er.E)(rr.adapter))
    }

    function yL(rr, Lr, tr, pr) {
      const sr = new URLSearchParams(Lr).get(tr),
        Kr = null !== sr && void 0 !== sr ? sr : null === rr ? null : (0, kr.g)(tr);
      return null !== Kr && pr(Kr) ? (pL ||= null === sr && "webgpu" === (null === rr || void 0 === rr ? void 0 : rr.backend), Kr) : null
    }

    function qL(rr, Lr, tr, pr, sr) {
      const Kr = yL(rr, Lr, tr, (rr => rr === pr || rr === sr));
      return null === Kr ? null : Kr === pr
    }

    function BL(rr) {
      return null !== rr && "missing" in rr
    }

    function aL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !vL(),
        tr = arguments.length > 2 ? arguments[2] : void 0;
      return Lr ? function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr.d,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const pr = "start_failed" === rr || "pipeline_failed" === rr,
            sr = (0, Fr.h)(rr, tr),
            Kr = Lr.turnOffWebGpuAfterDeviceLoss(pr ? "visible" : (0, er.p)((0, Br.e)()), pr, sr);
          return pL && (0, kr.C)("webgpuLoss"), Lr.isWebGpuOffAfterLoss() && "webgpu" === Vr(ar.h.getItem(Rr.f)) && ar.h.removeItem(Rr.f), (0, br.t)("webgpuloss") && (0, Sr.e)((Lr => {
            var tr;
            Lr.noteWebGpuLoss("wasm", Kr ? rr : `${rr}, which storage didn't keep`, null !== (tr = sr.message) && void 0 !== tr ? tr : null)
          })), Kr
        } catch {
          return !1
        }
      }(rr, Cr.d, tr) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const eL = "framePacing";

    function ZL(rr, Lr) {
      const tr = yL("webgpu" === (null === Lr || void 0 === Lr ? void 0 : Lr.backend) ? Lr : null, rr, eL, (rr => /^\d{1,9}$/.test(rr)));
      return null === tr ? void 0 : Number(tr)
    }

    function vL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Vr(new URLSearchParams(rr).get(Rr.e))
      } catch {
        return !1
      }
    }

    function wL(rr) {
      return !!xL(rr) || rr instanceof Error && !(rr instanceof WebAssembly.RuntimeError) && rr.message.startsWith(`${cr.m.RenderSurfaceUnusable}:`)
    }

    function xL(rr) {
      const {
        name: Lr,
        message: tr
      } = null !== rr && void 0 !== rr ? rr : {};
      return "InvalidStateError" === Lr && "string" === typeof tr && tr.startsWith("GPUDevice.")
    }

    function jL(rr) {
      const Lr = rr;
      return "function" === typeof Lr.LCr && "function" === typeof Lr.KCr ? Lr : null
    }

    function gL(rr) {
      return "function" === typeof rr.vZ ? rr : null
    }
    const cL = "openRenderer";
    const lL = 5e3,
      fL = 15e3;

    function uL(rr, Lr, tr, pr, sr, Kr) {
      return (0, fr.h)(function(rr, Lr, tr, pr, sr, Kr) {
        const Cr = (0, ur.g)(rr, Lr, (() => rr.vZ(tr, pr, sr, Kr.indirectHangs, Kr.storagePullBreaks, Kr.splitPassBreaks, Kr.earlySky, Kr.instancedTerrain, Kr.cellLight, Kr.framesAhead, Kr.webGpuRestores, Kr.bufferCopiesCrash, Kr.khrWarmLinks, Kr.heldFrames))),
          {
            firstVertex: br
          } = Kr;
        return void 0 === br ? Cr : Cr.then((rr => ((0, Hr.c)(tr, br), rr)))
      }(rr, Lr, tr, pr, sr, Kr), fL, `${cr.m.RenderSurfaceUnusable}: the renderer didn't open in ${fL/1e3} s`, EL)
    }
    async function HL(rr, Lr, tr, pr, sr, Kr) {
      if ("function" !== typeof rr.Hbr) throw new Error("this core has no set_renderer");
      const Cr = await uL(Lr, cL, tr, sr, pr, Kr);
      try {
        rr.Hbr(Cr)
      } catch (br) {
        throw EL(Cr), br
      }
    }

    function EL(rr) {
      try {
        rr.free()
      } catch {}
    }
  },
  38479: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    const pr = {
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
  38350: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Br,
      e: () => ar,
      f: () => yr,
      h: () => Nr
    });
    const pr = 2e3,
      sr = "unavailable";
    let Kr = () => Promise.resolve().then((() => tr(2046))),
      Cr = null,
      br = null,
      kr = Sr();

    function Sr() {
      let rr = () => {};
      return {
        promise: new Promise((Lr => {
          rr = () => {
            Lr(null)
          }
        })),
        resolve: rr
      }
    }

    function Rr() {
      if (null === Cr) {
        const rr = Kr();
        Cr = rr, rr.then((Lr => {
          Cr === rr && (br = Lr)
        }), (() => {
          Cr === rr && (Cr = null)
        }))
      }
      return Cr
    }

    function Nr() {
      Rr().catch((() => {}))
    }

    function yr() {
      kr.resolve()
    }

    function qr(rr, Lr, tr, pr) {
      if (null === rr) return {
        errorKind: Lr,
        fingerprint: sr,
        dedupe: `${Lr}|${pr}`
      };
      const {
        fingerprint: Kr
      } = rr.clientErrorKey(Lr, tr, pr);
      return {
        errorKind: Lr,
        fingerprint: Kr,
        dedupe: Kr
      }
    }

    function Br(rr, Lr, tr, pr) {
      return null === br ? pr ? (Nr(), qr(null, rr, Lr, tr)) : null : qr(br, rr, Lr, tr)
    }
    async function ar(rr, Lr, tr) {
      let sr;
      const Kr = new Promise((rr => {
        sr = setTimeout((() => {
          rr(null)
        }), pr)
      }));
      try {
        return qr(await Promise.race([Rr(), Kr, kr.promise]), rr, Lr, tr)
      } catch {
        return qr(null, rr, Lr, tr)
      } finally {
        clearTimeout(sr)
      }
    }
  },
  38343: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BUILT_IN_ANIMATIONS_SITE: () => LL,
      CAMERA_DIRECTOR_SITE: () => bL,
      CORE_ERRORS_SITE: () => Xr,
      EVENT_OVERFLOW_SITE: () => rL,
      FIRST_VIEW_SITE: () => sL,
      GraphicsLostError: () => Kt,
      JOIN_SITE: () => hr,
      LEAVE_SITE: () => mr,
      MAIN_THREAD_SITE: () => KL,
      MODEL_FEED_SITE: () => Gr,
      MODEL_POOL_SITE: () => Qr,
      NON_FATAL_LOKI_REPORTS_PER_PAGE: () => RL,
      NON_FATAL_REPORTS_PER_SESSION: () => YL,
      PREVIEW_ANIMATIONS_SITE: () => Ur,
      RENDER_RELOAD_SITE: () => zr,
      REQUEST_DEVICE_SITE: () => CL,
      TEXTURE_NAMES_SITE: () => Vr,
      TEXTURE_PACK_FEED_SITE: () => tL,
      TEXTURE_PACK_SWAP_SITE: () => pL,
      TurnstilePageError: () => Zt,
      WASM_LOAD_SITE: () => Mr,
      countRenderLost: () => rp,
      crashError: () => JL,
      crashReportsSettled: () => hL,
      deviceLossFields: () => zL,
      deviceLossWords: () => Qt,
      flushCrashReports: () => XL,
      joinFailureCode: () => vt,
      loadRecoveryCode: () => Rt,
      lokiTransport: () => qL,
      modelFailureCode: () => ft,
      readTrap: () => Lt,
      renderLoss: () => Ut,
      renderReloadMessage: () => Vt,
      reportCameraDirectorFault: () => Mt,
      reportCoreErrors: () => QL,
      reportCrash: () => WL,
      reportDataLoadFailure: () => Cp,
      reportDisconnect: () => ct,
      reportDroppedRequiredLimits: () => yt,
      reportEventOverflow: () => nt,
      reportFirstViewNoTerrain: () => Ot,
      reportFirstViewUnshown: () => At,
      reportLightFault: () => Jt,
      reportLoadRecovery: () => Nt,
      reportLoadReload: () => Bt,
      reportMainStall: () => dt,
      reportMemoryShed: () => Pt,
      reportModelFailure: () => ut,
      reportModelPoolFailure: () => Ht,
      reportModelsModuleRetry: () => Et,
      reportNoBackendRetry: () => kt,
      reportPageJoinFailure: () => xt,
      reportReconnectGaveUp: () => lt,
      reportRenderRecovery: () => AL,
      reportRenderReload: () => pp,
      reportReplayFault: () => Xt,
      reportStaleBuildReload: () => kp,
      reportStoppedCore: () => pt,
      reportTerrainTextureFailure: () => sp,
      reportTexturePackFeedLoadFailure: () => Ft,
      reportTexturePackKeptOut: () => it,
      reportUnstreamedCoreLoad: () => et,
      reportUnusedSeat: () => gt,
      reportWorkerLost: () => Dt,
      reportWorkerStartTimeout: () => It,
      reportWorldgenGaveUp: () => Wt,
      reportWorldgenLoadFailure: () => Yt,
      reportWorldgenWorkerLost: () => Tt,
      resetCrashReports: () => mL,
      setCrashAdPreload: () => gL,
      setCrashBackend: () => jL,
      setCrashScreen: () => vL,
      setCrashTransport: () => eL,
      showCrash: () => tt,
      showJoinFailure: () => wt,
      showUnsupported: () => Ct,
      unknownSkyWords: () => GL,
      unsupportedCrashScreen: () => bt,
      warmCrashCounts: () => oL
    });
    var pr = tr(1190),
      sr = tr(1534),
      Kr = tr(180),
      Cr = tr(1516),
      br = tr(1446),
      kr = tr(2071),
      Sr = tr(278),
      Rr = tr(2062),
      Nr = tr(5340),
      yr = tr(38350),
      qr = tr(6077),
      Br = tr(38359),
      ar = tr(35773),
      er = tr(2683),
      Zr = tr(35771),
      vr = tr(5502),
      wr = tr(144),
      xr = tr(142),
      jr = tr(2692),
      gr = tr(7747),
      cr = tr(1894),
      lr = tr(38370),
      fr = tr(38404),
      ur = tr(38416),
      Hr = tr(38425),
      Er = tr(38429),
      Yr = tr(38325),
      Fr = tr(2622),
      ir = tr(2627),
      nr = tr(38457),
      Dr = tr(38412),
      Tr = tr(38473),
      Jr = tr(38487),
      Wr = tr(693),
      Pr = tr(4790),
      or = tr(38057),
      Or = tr(38277),
      Ar = tr(38070),
      dr = tr(38490);
    const Ir = "[bloxd-wasm-client]",
      Xr = "coreErrors",
      Mr = "wasmLoad",
      hr = "join",
      mr = "leave",
      Gr = "modelFeed",
      Qr = "modelWorkerPool",
      Vr = "textureNames",
      zr = "renderReload",
      Ur = "previewAnimations",
      rL = "eventOverflow",
      LL = "builtInAnimations",
      tL = "texturePackFeed",
      pL = "texturePackSwap",
      sL = "firstView",
      KL = "mainThread",
      CL = "requestDevice",
      bL = "cameraDirector",
      kL = 300,
      SL = 64,
      RL = 8;
    let NL = 0;
    const yL = new Set,
      qL = (rr, Lr) => {
        const tr = cL[rr.kind],
          pr = {
            backend: wL,
            adPreload: xL
          };
        if (null === tr) return void BL(rr, Lr, pr, null);
        const sr = (0, yr.d)(tr, rr.message, rr.code, rr.fatal);
        null === sr ? IL("Loki", (async () => {
          BL(rr, Lr, pr, await (0, yr.e)(tr, rr.message, rr.code))
        })) : BL(rr, Lr, pr, sr)
      };

    function BL(rr, Lr, tr, pr) {
      let {
        backend: sr,
        adPreload: Kr
      } = tr;
      const {
        kind: Cr,
        code: kr,
        site: Sr,
        fatal: Nr,
        details: yr
      } = rr;
      if (!Nr)
        if (null === pr || (0, Rr.c)(pr.errorKind) || yL.has(pr.dedupe)) {
          if (NL >= RL) return;
          NL++
        } else yL.add(pr.dedupe);
      const qr = {
        ...yr,
        kind: Cr,
        code: kr,
        site: Sr,
        fatal: String(Nr),
        backend: sr
      };
      Kr && (qr.adPreload = "true"), null !== pr && (qr.errorKind = pr.errorKind, qr.fingerprint = pr.fingerprint), Lr instanceof Error && "string" === typeof Lr.stack && (qr.causeStack = Lr.stack.slice(0, 2e3)), (0, br.Xa)(JL(rr, Lr), qr)
    }
    let aL = qL;

    function eL(rr) {
      const Lr = aL;
      return aL = rr, Lr
    }
    let ZL = () => {};

    function vL(rr) {
      const Lr = ZL;
      return ZL = rr, Lr
    }
    let wL = "unpicked",
      xL = !1;

    function jL(rr) {
      wL = rr
    }

    function gL(rr) {
      xL = rr
    }
    const cL = {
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
      lL = {
        coreError: "wasm_load",
        recovered: "wasm_load",
        unstreamedLoad: "wasm_load",
        noTerrain: "wasm_load",
        viewUnshown: "wasm_load",
        mainStall: "wasm_load",
        texturePackKeptOut: "texture_pack"
      },
      fL = new Set(["unstreamedLoad"]),
      uL = new Set(["linkCensus", "linksReadAfterView"]);

    function HL(rr) {
      return uL.has(rr) || fL.has(rr)
    }
    let EL = !1;
    const YL = 20,
      FL = new Map;
    let iL = 0,
      nL = 0;
    const DL = new Set,
      TL = new Set;

    function JL(rr, Lr) {
      const tr = Object.assign(new Error(`${rr.code}: ${rr.message}`), {
        name: "WasmClientCrash",
        cause: null !== Lr && void 0 !== Lr ? Lr : void 0
      });
      return Lr instanceof Error && Lr.stack && (tr.stack = Lr.stack), tr
    }

    function WL(rr) {
      var Lr, pr;
      const {
        kind: sr,
        code: Kr,
        site: Cr,
        fatal: br,
        message: Sr,
        error: Rr
      } = rr, Nr = !1 !== rr.toTransport && !fL.has(sr), yr = !br && Nr && !uL.has(sr), qr = {
        kind: sr,
        code: Kr,
        site: Cr,
        fatal: br,
        message: Sr,
        details: null !== (Lr = rr.details) && void 0 !== Lr ? Lr : {}
      }, Br = `${Kr}@${Cr}${void 0===rr.instance?"":`#${rr.instance}`}${br?"!":""}`, ar = (null !== (pr = FL.get(Br)) && void 0 !== pr ? pr : 0) + 1;
      if (FL.set(Br, ar), 1 === ar && (HL(sr) || dL((() => {
          const Lr = rr.countAs;
          void 0 === Lr || DL.has(Lr.errorKind) ? (0, kr.k)(sr, Kr, Sr) : (0, kr.i)(Lr.errorKind, Lr.code, `${Lr.error.name}: ${Lr.error.message}`)
        }))), void 0 !== rr.countAs && 1 === ar && OL(rr.countAs), ar > 1 ? 0 === (ar & ar - 1) && dL((() => {
          console.warn(`${Ir} ${Kr} at ${Cr} reported ${ar} times`)
        })) : yr && iL >= YL ? dL((() => {
          console.warn(`${Ir} ${sr} ${Kr} at ${Cr}: ${Sr} (not sent: the session's ${YL} went)`, qr.details, null !== Rr && void 0 !== Rr ? Rr : "")
        })) : (yr && iL++, function(rr, Lr, pr, sr) {
          var Kr, Cr;
          const {
            kind: br,
            code: Sr,
            site: Rr,
            fatal: Nr,
            message: yr,
            details: qr
          } = rr;
          dL((() => {
            (Nr ? console.error : console.warn)(`${Ir} ${br} ${Sr} at ${Rr}: ${yr}`, qr, null !== Lr && void 0 !== Lr ? Lr : "")
          }));
          const Br = lL[br],
            ar = null !== (Kr = null !== (Cr = cL[br]) && void 0 !== Cr ? Cr : Br) && void 0 !== Kr ? Kr : null;
          sr || null === ar || PL((async () => {
            const {
              reportCappedWasmFailure: Lr,
              reportUncappedWasmFailure: pr,
              reportWasmFailure: sr
            } = await tr.e(230).then((() => tr(35768))), Kr = uL.has(br) ? pr : void 0 === Br ? sr : Lr, Cr = function(rr) {
              let {
                kind: Lr,
                site: tr,
                fatal: pr,
                details: sr
              } = rr;
              if ("crash" !== Lr) return;
              return {
                ...sr,
                site: tr,
                fatal: String(pr)
              }
            }(rr), Rr = () => {
              void 0 === Cr ? Kr(ar, yr, Sr) : Kr(ar, yr, Sr, Cr)
            };
            HL(br) ? (0, kr.c)(Rr) : Rr()
          }));
          pr && dL((() => {
            aL(rr, Lr)
          }))
        }(qr, Rr, Nr, void 0 !== rr.countAs)), br) {
        var er;
        const Lr = null !== (er = rr.screen) && void 0 !== er ? er : {
          text: (0, Jr.i)(qr, !0),
          reload: !0,
          stillBlocked: null
        };
        dL((() => {
          ZL(Lr)
        }))
      }
      return qr
    }

    function PL(rr) {
      IL("counts", (async () => {
        const {
          peekVisitSessionId: Lr
        } = await Promise.resolve().then((() => tr(713)));
        null !== Lr() && (await rr(), EL = !0)
      }))
    }

    function oL() {
      Promise.all([Promise.resolve().then((() => tr(713))), tr.e(230).then((() => tr(35768)))]).catch((rr => {
        console.warn(`${Ir} the counts' modules didn't load ahead`, rr)
      }))
    }

    function OL(rr) {
      DL.has(rr.errorKind) || (DL.add(rr.errorKind), PL((async () => {
        const {
          reportClientError: Lr
        } = await Promise.resolve().then((() => tr(2039)));
        Lr(rr.errorKind, rr.error, rr.code, !0, void 0, rr.fields)
      })))
    }

    function AL(rr, Lr) {
      IL("render_lost", (async () => {
        const [{
          reportClientError: pr
        }, {
          CAPPED_COUNTS_VISIT_CAP: sr
        }] = await Promise.all([Promise.resolve().then((() => tr(2039))), tr.e(230).then((() => tr(35768)))]);
        pr("render_lost", Lr, rr, !0, sr)
      }))
    }

    function dL(rr) {
      try {
        rr()
      } catch (Lr) {
        try {
          console.warn(`${Ir} could not send a report`, Lr)
        } catch {}
      }
    }

    function IL(rr, Lr) {
      try {
        const tr = Lr().catch((Lr => {
          console.warn(`${Ir} could not send the report to ${rr}`, Lr)
        })).finally((() => {
          TL.delete(tr)
        }));
        TL.add(tr)
      } catch (tr) {
        console.warn(`${Ir} could not send the report to ${rr}`, tr)
      }
    }
    async function XL(rr) {
      let Lr;
      (0, yr.f)();
      const tr = new Promise((tr => {
        Lr = setTimeout(tr, rr)
      }));
      await Promise.race([ML(), tr]), clearTimeout(Lr)
    }
    async function ML() {
      if (await Promise.allSettled([...TL]), EL) try {
        const {
          flushClientAnalyticsEvents: rr
        } = await Promise.resolve().then((() => tr(1711)));
        await rr()
      } catch (rr) {
        console.warn(`${Ir} could not send the counts`, rr)
      }
    }
    async function hL() {
      for (; TL.size > 0;) await Promise.allSettled([...TL])
    }

    function mL() {
      FL.clear(), iL = 0, EL = !1, NL = 0, yL.clear(), nL = 0, DL.clear(), (0, Br.s)()
    }

    function GL(rr) {
      const Lr = "object" === typeof rr && null !== rr ? rr.type : rr;
      return "string" !== typeof Lr ? "sky not named" : `sky ${JSON.stringify(Array.from(Lr).slice(0,SL).join(""))}`
    }

    function QL(rr, Lr, tr, pr) {
      nL += Lr;
      for (const {
          code: br,
          detail: kr
        }
        of rr) {
        var sr, Kr, Cr;
        const rr = (0, qr.ge)(br),
          Lr = (0, Br.g)(br, kr),
          Sr = Lr ? "CORE-RenderLinkPending" : `CORE-${rr}`,
          Rr = (0, Br.b)(br, kr),
          Nr = null === pr || void 0 === pr ? void 0 : pr(br, kr),
          yr = void 0 !== (null === Rr || void 0 === Rr ? void 0 : Rr.gpuDetails),
          er = yr ? null === (sr = (0, xr.z)()) || void 0 === sr ? void 0 : sr.renderer : void 0,
          Zr = yr ? ` ${(0,Br.k)()}` : "",
          vr = Array.from([er && `gpu ${(0,ar.d)(er)}`, Nr].filter(Boolean).join("; ")).slice(0, kL).join(""),
          wr = `core error ${rr}${null!==(Kr=null===Rr||void 0===Rr?void 0:Rr.words)&&void 0!==Kr?Kr:""}${Zr}${vr?`: ${vr}`:""}`,
          jr = {
            errorCode: String(br),
            detail: String(kr),
            droppedBefore: String(nL),
            wasmBuild: tr.wasm,
            clientVersion: tr.client,
            ...null === Rr || void 0 === Rr ? void 0 : Rr.gpuDetails,
            ...zL(br, kr)
          };
        null !== Rr && (0, Br.q)(Rr) ? dL((() => {
          console.warn(`${Ir} coreError ${Sr}: ${wr} (not sent: the session's render warnings of its kind went)`, jr)
        })) : VL(br) ? dL((() => {
          console.warn(`${Ir} coreError ${Sr}: ${wr} (not sent: World Code's own sound or clip name, a warning as in the JS client)`, jr)
        })) : WL({
          kind: Lr ? "recovered" : rt(br, kr),
          code: Sr,
          site: Xr,
          fatal: !1,
          message: wr,
          details: jr,
          instance: null !== (Cr = null === Rr || void 0 === Rr ? void 0 : Rr.instance) && void 0 !== Cr ? Cr : UL(br, kr)
        })
      }
    }

    function VL(rr) {
      if (rr !== qr.R.AudioUnknownSound && rr !== qr.R.PresentationClipUnplayable) return !1;
      const {
        gameNameWithVariation: Lr,
        lobbyName: tr
      } = (0, Cr.b)();
      return null !== Lr && (!!(0, pr.g)(Lr) || rr === qr.R.AudioUnknownSound && (0, sr.h)(Lr, tr))
    }

    function zL(rr, Lr) {
      if (rr !== qr.R.RenderDeviceLost) return;
      const tr = Lr >>> qr.Y.LINKS_IN_FLIGHT_SHIFT & qr.Y.LINKS_IN_FLIGHT_MAX,
        pr = Lr >>> qr.Y.OLDEST_LINK_SHIFT & qr.Y.OLDEST_LINK_MAX;
      return {
        linksInFlight: String(tr),
        oldestLinkMs: String(pr * qr.Y.OLDEST_LINK_UNIT_MS)
      }
    }

    function UL(rr, Lr) {
      return rr === qr.R.RenderDeviceLost && 0 !== (Lr & qr.Y.RESTORE_UNHELD) ? "restoreUnheld" : void 0
    }

    function rt(rr, Lr) {
      return rr === qr.R.JobsHeapGaveUp ? "meshHeap" : (0, Br.h)(rr, Lr) ? "linksReadAfterView" : (0, Br.c)(rr, Lr) ? "linkCensus" : "coreError"
    }

    function Lt(rr) {
      return (0, or.j)(rr instanceof Or.e ? rr.trap : rr, Fr.I, Fr.hb)
    }

    function tt(rr, Lr, tr) {
      return st(rr, Lr, tr, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
    }

    function pt(rr, Lr, tr) {
      return st(rr, Lr, tr, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !1)
    }

    function st(rr, Lr, tr, pr, sr) {
      let {
        memoryDetails: Kr = {},
        memoryStep: Cr
      } = pr;
      const {
        code: br,
        details: kr,
        message: Sr
      } = (0, lr.I)(rr, Lr), Rr = [];
      Object.assign(kr, (0, Ar.f)(rr.error)), null !== tr && (kr.trapKind = tr.kind, null !== tr.panic && (kr.panic = (0, or.i)(tr.panic)), tr.refusedBytes > 0 && (kr.refusedAllocation = String(tr.refusedBytes)), Rr.push((0, or.n)(tr.kind, tr.refusedBytes))), void 0 !== Cr && Rr.push(`memory=${Cr}`);
      const Nr = rr.error instanceof Kt;
      return Nr && (0, Wr.B)(), WL({
        kind: "crash",
        code: br,
        site: rr.site,
        fatal: sr,
        message: [...Rr, Sr].join("; "),
        details: {
          ...kr,
          ...Kr,
          ...void 0 === Cr ? {} : {
            memoryStep: Cr
          }
        },
        error: rr.error,
        screen: Nr ? bt("graphicsLost") : void 0
      })
    }
    class Kt extends Error {}

    function Ct(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      return "download" !== rr && (0, Wr.B)(), WL({
        kind: "unsupported",
        code: Lr,
        site: Mr,
        fatal: !0,
        message: tr,
        details: {
          ...pr,
          cause: rr,
          status: Lr
        },
        screen: bt(rr)
      })
    }

    function bt(rr) {
      const Lr = (0, Kr.x)(wr.siteUsed),
        tr = (0, Jr.v)(rr, Lr),
        pr = "noContext" === rr || "graphicsLost" === rr ? (0, Jr.r)(rr, Lr) : null;
      return {
        text: tr,
        reload: "general:tryAgain" === tr.confirm,
        stillBlocked: pr
      }
    }

    function kt(rr, Lr, tr) {
      return WL({
        kind: "recovered",
        code: "reprobed" === rr ? "no_backend_reprobed" : "no_backend_wasm_reload",
        site: Mr,
        fatal: !1,
        message: tr,
        details: {
          ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
          decline: Lr,
          step: rr
        }
      })
    }
    const St = 9;

    function Rt(rr) {
      const Lr = "recovered" === rr.outcome ? "recovered" : "gave_up",
        tr = "load" === rr.step ? `wasm_load_${Lr}${rr.oom?"_oom":""}` : `no_context_${Lr}`;
      return "recovered" === rr.outcome ? `${tr}_t${Math.min(rr.tries,St)}` : "load" === rr.step ? `${tr}_${rr.stage}` : tr
    }

    function Nt(rr) {
      const {
        step: Lr,
        outcome: tr,
        tries: pr,
        detail: sr,
        details: Kr = {}
      } = rr, Cr = "load" === rr.step ? {
        stage: rr.stage,
        ...rr.oom ? {
          oom: "true"
        } : {}
      } : {};
      return WL({
        kind: "recovered",
        code: Rt(rr),
        site: Mr,
        fatal: !1,
        message: sr,
        details: {
          ...Kr,
          step: Lr,
          outcome: tr,
          tries: String(pr),
          ...Cr
        }
      })
    }

    function yt(rr) {
      return WL({
        kind: "recovered",
        code: "WEBGPU-unknownLimits",
        site: CL,
        fatal: !1,
        message: "WebGPU dropped required limits the browser doesn't name",
        details: {
          limits: rr.join(",")
        }
      })
    }
    const qt = "reload=wasm";

    function Bt(rr, Lr, tr) {
      return WL({
        kind: "unsupported",
        code: Lr,
        site: Mr,
        fatal: !1,
        message: [qt, tr].join("; "),
        details: {
          cause: rr,
          status: Lr,
          fallback: "wasmReload"
        }
      })
    }

    function et() {
      const {
        code: rr,
        message: Lr
      } = Pr.d;
      return WL({
        kind: "unstreamedLoad",
        code: rr,
        site: Mr,
        fatal: !1,
        message: Lr
      })
    }
    class Zt extends Error {
      constructor() {
        super("the shell's page can't run the Turnstile check: join from /play"), this.name = "TurnstilePageError"
      }
    }

    function vt(rr) {
      return rr instanceof Hr.j ? 0 === rr.code ? "JOIN-matchmake" : `JOIN-${rr.code}` : rr instanceof Hr.c ? 0 === rr.code ? `JOIN-${rr.stage}` : `JOIN-${rr.stage}-${rr.code}` : rr instanceof ur.e ? "JOIN-gameCode" : rr instanceof Zt ? "JOIN-turnstilePage" : rr instanceof Hr.v ? "JOIN-trafficCheck" : rr instanceof gr.i ? "JOIN-timeout" : "JOIN-network"
    }

    function wt(rr, Lr) {
      const tr = (0, Ar.n)(rr),
        pr = {
          wasmBuild: Lr.wasm,
          clientVersion: Lr.client
        },
        sr = rr instanceof Zt ? {
          text: (0, Jr.t)(),
          reload: !1,
          stillBlocked: null
        } : void 0,
        Kr = (0, Er.c)(rr),
        Cr = "expected" !== Kr;
      return WL({
        kind: "join",
        code: vt(rr),
        site: hr,
        fatal: !0,
        message: tr,
        details: pr,
        error: rr,
        screen: sr,
        toTransport: Cr,
        instance: Kr
      })
    }

    function xt(rr, Lr, tr) {
      var pr;
      const sr = (0, Er.c)(rr),
        Kr = {
          cause: (rr instanceof Hr.c || rr instanceof Hr.j) && null !== (pr = rr.serverText) && void 0 !== pr ? pr : "",
          sinceJoinStart: (0, jr.c)(tr.sinceJoinStartMs),
          game: tr.game,
          ...(0, jr.l)(),
          wasmBuild: Lr.wasm,
          clientVersion: Lr.client
        };
      return WL({
        kind: "pageJoin",
        code: vt(rr),
        site: hr,
        fatal: !1,
        message: (0, Ar.n)(rr),
        details: Kr,
        error: rr,
        toTransport: "unrecognised" === sr,
        instance: sr
      })
    }
    const jt = {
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

    function gt(rr, Lr) {
      let {
        unused: tr,
        answered: pr,
        dW: sr
      } = rr;
      const {
        code: Kr,
        message: Cr
      } = jt[tr], br = {
        unused: tr,
        answered: String(pr),
        dW: String(sr),
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return WL({
        kind: "seat",
        code: Kr,
        site: hr,
        fatal: !1,
        message: Cr,
        details: br
      })
    }

    function ct(rr, Lr, tr) {
      var pr;
      let sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null !== (pr = rr.name) && void 0 !== pr ? pr : String(rr.code);
      const Kr = {
          closeCode: String(rr.code),
          recognised: String(null !== rr.name),
          closeReason: tr.closeReason,
          sinceJoined: (0, jr.c)(tr.sinceJoinedMs),
          game: tr.game,
          ...(0, jr.l)(),
          wasmBuild: Lr.wasm,
          clientVersion: Lr.client
        },
        Cr = null === rr.name && !(0, jr.f)(rr.code);
      return WL({
        kind: "disconnect",
        code: sr,
        site: mr,
        fatal: !1,
        message: "Left room",
        details: Kr,
        toTransport: Cr
      })
    }

    function lt(rr, Lr) {
      const tr = {
        ...(0, er.o)(rr),
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return WL({
        kind: "disconnect",
        code: `reconnect-${rr.reason}`,
        site: hr,
        fatal: !1,
        message: "Reconnect failed",
        details: tr
      })
    }

    function ft(rr) {
      return rr.error instanceof ir.d ? `MODEL-${rr.error.status}` : rr.error instanceof nr.k ? "MODEL-ring" : "MODEL-network"
    }

    function ut(rr, Lr) {
      const tr = ft(rr),
        pr = `model file ${rr.file} ${rr.startup?"(startup) ":""}could not load`,
        sr = {
          file: String(rr.file),
          url: rr.url,
          wasmBuild: Lr.wasm,
          clientVersion: Lr.client
        };
      return WL({
        kind: rr.startup ? "model" : "modelLate",
        code: tr,
        site: Gr,
        fatal: rr.startup,
        message: pr,
        details: sr,
        error: rr.error
      })
    }

    function Ht(rr, Lr) {
      const tr = {
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return WL({
        kind: "model",
        code: "CORE-modelWorkerPool",
        site: Qr,
        fatal: !1,
        message: "the model workers could not start: no model can build",
        details: tr,
        error: rr
      })
    }

    function Et(rr, Lr, tr) {
      const pr = {
        delayMs: String(Lr),
        wasmBuild: tr.wasm,
        clientVersion: tr.client
      };
      rr instanceof ir.d && (pr.status = String(rr.status));
      return WL({
        kind: "recovered",
        code: "CORE-modelsModuleRetry",
        site: Qr,
        fatal: !1,
        message: "the models module didn't download: fetching it again",
        details: pr,
        error: rr
      })
    }

    function Yt(rr, Lr) {
      const tr = {
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return WL({
        kind: "worldgenLoad",
        code: "CORE-worldgenLoad",
        site: lr.C,
        fatal: !1,
        message: "world-gen worker code could not load",
        details: tr,
        error: rr
      })
    }

    function Ft(rr, Lr) {
      const tr = {
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return WL({
        kind: "texturePackLoad",
        code: "CORE-texturePackLoad",
        site: tL,
        fatal: !1,
        message: "texture pack feed code could not load",
        details: tr,
        error: rr
      })
    }

    function it(rr, Lr, tr, pr) {
      const sr = {
        wasmBuild: pr.wasm,
        clientVersion: pr.client
      };
      return WL({
        kind: "texturePackKeptOut",
        code: (0, Nr.f)("wasm", rr, Lr),
        site: pL,
        fatal: !1,
        message: Lr.detail,
        details: sr,
        error: tr
      })
    }

    function nt(rr, Lr) {
      const {
        frames: tr,
        acks: pr,
        mask: sr,
        outcome: Kr
      } = rr, Cr = {
        frames: String(tr),
        acks: String(pr),
        mask: String(sr),
        outcome: null !== Kr && void 0 !== Kr ? Kr : "resynced",
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return WL({
        kind: "recovered",
        code: "rejoined" === Kr ? "CORE-eventOverflowRejoin" : "failed" === Kr ? "CORE-eventOverflowFailed" : "CORE-eventOverflow",
        site: rL,
        fatal: !1,
        message: `the event buffer refused records in ${tr} frames`,
        details: Cr
      })
    }

    function Dt(rr, Lr, tr) {
      return WL({
        kind: "recovered",
        code: "CORE-workerLost",
        site: rr,
        fatal: !1,
        message: `a ${rr} worker was lost`,
        details: {
          reason: Lr,
          wasmBuild: tr.wasm,
          clientVersion: tr.client
        }
      })
    }

    function Tt(rr, Lr, tr, pr) {
      const sr = {
          reason: rr,
          pageBuild: pr.build,
          pageAgeMin: String(Math.floor(pr.ageMs / 6e4)),
          wasmBuild: tr.wasm,
          clientVersion: tr.client
        },
        Kr = Lr ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
      return WL({
        kind: "recovered",
        code: "CORE-worldgenWorkerLost",
        site: lr.C,
        fatal: !1,
        message: Kr,
        details: sr
      })
    }

    function Jt(rr, Lr, tr) {
      const pr = {
        wasmBuild: tr.wasm,
        clientVersion: tr.client
      };
      return WL({
        kind: "recovered",
        code: rr,
        site: lr.n,
        fatal: !1,
        message: Lr,
        details: pr
      })
    }

    function Wt(rr, Lr) {
      const tr = {
        lastReason: rr,
        wasmBuild: Lr.wasm,
        clientVersion: Lr.client
      };
      return WL({
        kind: "recovered",
        code: "CORE-worldgenGaveUp",
        site: lr.C,
        fatal: !1,
        message: "no world-gen worker generated: chunks come whole",
        details: tr
      })
    }

    function Pt(rr, Lr, tr) {
      return WL({
        kind: "recovered",
        code: "CORE-memoryShed",
        site: lr.j,
        fatal: !1,
        message: `${(0,Yr.q)(rr)}: the session shed load`,
        details: {
          cause: rr,
          ...Lr,
          wasmBuild: tr.wasm,
          clientVersion: tr.client
        }
      })
    }

    function ot(rr, Lr, tr, pr) {
      var sr, Kr;
      return {
        game: rr,
        cause: Lr,
        census: null === tr ? "none" : JSON.stringify(tr),
        gpu: null !== (sr = null === (Kr = (0, xr.z)()) || void 0 === Kr ? void 0 : Kr.renderer) && void 0 !== sr ? sr : "",
        browser: (0, Br.k)(),
        wasmBuild: pr.wasm,
        clientVersion: pr.client
      }
    }

    function Ot(rr, Lr, tr, pr) {
      const sr = (0, Br.o)(),
        Kr = {
          ...ot(rr, Lr, tr, pr),
          renderWarned: String(sr)
        },
        Cr = `first view drew no whole terrain in ${Dr.h/1e3} s, ${Lr}${sr?", render warned":""}`;
      return WL({
        kind: "noTerrain",
        code: "CORE-firstViewNoTerrain",
        site: sL,
        fatal: !1,
        message: Cr,
        details: Kr
      })
    }

    function At(rr, Lr, tr, pr, sr) {
      const Kr = {
          ...ot(rr, tr.cause, pr, sr),
          waitedMs: String(Math.round(Lr.waitedMs)),
          visibleMs: String(Math.round(Lr.visibleMs)),
          drawnMs: String(Math.round(Lr.drawnMs)),
          frames: String(Lr.frames),
          renderPending: String(tr.renderPending),
          viewWait: null === tr.wait ? "none" : tr.wait.slice(0, 6).join(",")
        },
        Cr = (0, fr.h)(Lr, tr);
      return WL({
        kind: "viewUnshown",
        code: "CORE-firstViewUnshown",
        site: sL,
        fatal: !1,
        message: Cr,
        details: Kr
      })
    }

    function dt(rr, Lr, tr, pr, sr) {
      const Kr = (0, Zr.h)(),
        Cr = (0, Zr.d)(rr, Lr, tr, pr, Kr),
        br = {
          gpuModel: Kr,
          wasmBuild: sr.wasm,
          clientVersion: sr.client
        };
      return WL({
        kind: "mainStall",
        code: "CORE-mainStall",
        site: KL,
        fatal: !1,
        message: Cr,
        details: br
      })
    }

    function It(rr, Lr, tr) {
      return WL({
        kind: "recovered",
        code: "CORE-workerStartTimeout",
        site: rr,
        fatal: !1,
        message: `a ${rr} worker did not start`,
        details: {
          waitedMs: String(Math.round(Lr)),
          wasmBuild: tr.wasm,
          clientVersion: tr.client
        }
      })
    }

    function Xt(rr, Lr, tr) {
      return WL({
        kind: "recovered",
        code: "CORE-replayFault",
        site: rr,
        fatal: !1,
        message: `the replay's ${rr} failed`,
        details: {
          wasmBuild: tr.wasm,
          clientVersion: tr.client
        },
        error: Lr
      })
    }

    function Mt(rr, Lr) {
      const tr = {
          wasmBuild: Lr.wasm,
          clientVersion: Lr.client
        },
        pr = rr instanceof Error ? rr.message : String(rr);
      return WL({
        kind: "recovered",
        code: "CORE-cameraDirector",
        site: bL,
        fatal: !1,
        message: "the scripted camera's director threw",
        details: tr,
        instance: pr,
        error: rr
      })
    }
    const ht = {
      lost: "render device was lost",
      frames_refused: "render device refused a frame",
      start_failed: "renderer couldn't start",
      pipeline_failed: "renderer's pipeline failed"
    };

    function mt(rr) {
      if (0 === rr) return "none";
      const Lr = [60, 600, 3600].find((Lr => rr < Lr));
      return void 0 === Lr ? "ge3600" : `lt${Lr}`
    }

    function Gt(rr, Lr) {
      return null === rr ? "unbound" : (0, vr.i)(Lr - rr)
    }

    function Qt(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
      return [0 !== (rr & qr.Y.RESTORE_UNHELD) ? "restore unheld" : "", 0 !== (rr & qr.Y.LINKS_RUNNING) ? "links running" : "", `frames ${(0,ar.d)(mt(rr&qr.Y.FRAMES))}`, `up ${(0,ar.d)(Gt(Lr,tr))}`].filter(Boolean).join(", ")
    }

    function Vt(rr, Lr, tr) {
      const pr = "lost" === Lr && void 0 !== tr ? ` (${tr})` : "";
      return `the ${rr} ${ht[Lr]}${pr}`
    }
    const zt = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };

    function Ut(rr, Lr, tr, pr) {
      var sr;
      let {
        restoreLost: Kr = !1,
        adapterRemembered: Cr = !1
      } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {}, br = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : performance.now();
      const kr = null === tr || void 0 === tr ? void 0 : tr.message,
        Sr = "pipeline_failed" === Lr ? Lr : tr instanceof cr.d ? "timeout" : (0, vr.s)("frames_refused" === Lr, "string" === typeof kr ? kr : ""),
        Rr = null === pr.boundAtMs ? "unbound" : `up${(0,vr.f)(br-pr.boundAtMs)}`,
        Nr = null === pr.adapter ? "no adapter" : (0, vr.o)(pr.adapter),
        yr = `${!0===pr.indirectHangs?" ih":""}${!0===pr.restoresSkipped?" nr":""}${Kr?" rl":""}${Cr?" ar":""}`,
        qr = `${Sr} ${(0,cr.f)()?"hidden":"visible"} ${Rr}${yr} ${Nr}`;
      if ("webgpu" !== rr || "lost" !== Lr && "frames_refused" !== Lr) return {
        detail: qr,
        count: void 0
      };
      return {
        detail: qr,
        count: {
          errorKind: "render_lost",
          error: new Error(qr),
          code: (0, vr.y)(Sr, null !== (sr = pr.boundAtMs) && void 0 !== sr ? sr : br, br).code,
          fields: {
            renderBackend: dr.c.webgpu
          }
        }
      }
    }

    function rp(rr, Lr, tr) {
      const {
        count: pr
      } = Ut("webgpu", rr, Lr, tr);
      void 0 !== pr && OL(pr)
    }
    const Lp = {
      samples: null,
      sunShadows: null,
      renderDistance: null
    };

    function tp(rr) {
      var Lr;
      return null !== (Lr = rr instanceof Error ? rr.reason : void 0) && void 0 !== Lr ? Lr : ""
    }

    function pp(rr, Lr, pr) {
      var sr, Kr, Cr, br, kr;
      let {
        from: Rr,
        cause: Nr = "lost",
        restoreLost: yr = !1,
        adapterRemembered: qr = !1,
        error: er,
        context: Zr = zt,
        session: xr = Lp
      } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, jr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : performance.now();
      const {
        detail: gr,
        count: cr
      } = Ut(rr, Nr, er, Zr, {
        restoreLost: yr,
        adapterRemembered: qr
      }, jr), lr = {
        reloadFrom: null !== Rr && void 0 !== Rr ? Rr : "",
        losses: String(Lr),
        cause: Nr,
        detail: gr,
        vendor: null !== (sr = null === (Kr = Zr.adapter) || void 0 === Kr ? void 0 : Kr.vendor) && void 0 !== sr ? sr : "",
        architecture: null !== (Cr = null === (br = Zr.adapter) || void 0 === br ? void 0 : br.architecture) && void 0 !== Cr ? Cr : "",
        indirectHangs: String(Zr.indirectHangs),
        restoresSkipped: String(Zr.restoresSkipped),
        restoreLost: String(yr),
        adapterRemembered: String(qr),
        lossReason: tp(er),
        samples: String(xr.samples),
        sunShadows: String(xr.sunShadows),
        renderDistance: String(xr.renderDistance),
        gpuFamily: null !== (kr = (0, Sr.b)()) && void 0 !== kr ? kr : "",
        browser: (0, Br.k)(),
        siteUsed: wr.siteUsed,
        wasmBuild: pr.wasm,
        clientVersion: pr.client
      }, fr = "webgpu" !== rr && void 0 !== Rr ? function(rr, Lr, tr, pr) {
        return `: ${rr}, ${Lr?"restore lost":"not restored"}, up ${(0,ar.d)(Gt(tr,pr))}`
      }(Rr, yr, Zr.boundAtMs, jr) : "", ur = `${Vt(rr,Nr)}${fr}`, Hr = WL({
        kind: "recovered",
        code: "CORE-renderLost",
        site: zr,
        fatal: !1,
        message: ur,
        details: lr,
        error: er,
        countAs: cr
      });
      return IL("ga", (async () => {
        const {
          logError: Lr
        } = await Promise.resolve().then((() => tr(4314))), pr = `${vr.c["webgpu"===rr?"WebGPU":"WebGL2"]}\n Error: ${gr}`;
        Lr("warning", pr), Lr("error", pr)
      })), Hr
    }

    function sp(rr, Lr) {
      var tr, pr;
      const sr = null === rr.name ? "TEXTURE-sources" : null === rr.url ? "TEXTURE-nourl" : rr.error instanceof Tr.d ? `TEXTURE-${rr.error.status}` : "TEXTURE-network",
        Kr = null === rr.name ? "terrain textures could not load" : `terrain texture ${rr.name} could not load`,
        Cr = {
          texture: null !== (tr = rr.name) && void 0 !== tr ? tr : "",
          url: null !== (pr = rr.url) && void 0 !== pr ? pr : "",
          wasmBuild: Lr.wasm,
          clientVersion: Lr.client
        };
      return WL({
        kind: "terrainTexture",
        code: sr,
        site: lr.A,
        fatal: !1,
        message: Kr,
        details: Cr,
        error: rr.error
      })
    }
    const Kp = {
      previewAnimations: {
        site: Ur,
        prefix: "ANIMS",
        name: "the previews' animations"
      },
      builtInAnimations: {
        site: LL,
        prefix: "BUILTIN",
        name: "the built-in animations"
      }
    };

    function Cp(rr, Lr, tr, pr) {
      const {
        site: sr,
        prefix: Kr,
        name: Cr
      } = Kp[rr], {
        stage: br,
        error: kr
      } = tr;
      return WL({
        kind: rr,
        code: "decode" === br ? null === kr ? `${Kr}-decode` : `${Kr}-trap` : kr instanceof ir.d ? `${Kr}-${kr.status}` : `${Kr}-network`,
        site: sr,
        fatal: !1,
        message: "decode" === br ? `${Cr} did not decode` : `${Cr} could not load`,
        details: {
          url: Lr,
          wasmBuild: pr.wasm,
          clientVersion: pr.client
        },
        error: kr
      })
    }
    const bp = "staleBuild";

    function kp(rr, Lr, tr) {
      const pr = {
          failedSite: rr.site,
          url: rr.url,
          from: rr.from,
          sameBuild: String(rr.from === Lr),
          reloadMs: String(Math.max(0, Date.now() - rr.at)),
          wasmBuild: tr.wasm,
          clientVersion: tr.client
        },
        sr = `reloaded into a newer build after ${rr.site} failed to load: ${rr.error}`;
      return WL({
        kind: "staleBuild",
        code: "CORE-staleBuild",
        site: bp,
        fatal: !1,
        message: sr,
        details: pr
      })
    }
  },
  38412: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      h: () => sr,
      i: () => Cr,
      l: () => kr
    });
    var pr = tr(6082);
    const sr = 3e4,
      Kr = 900;

    function Cr(rr, Lr) {
      const tr = null === rr ? 0 : Lr - rr;
      return tr <= Kr ? tr : 0
    }
    class br {
      constructor(rr) {
        this.jN = rr, this.waitedMs = 0, this.lastMs = null
      }
      frame(rr, Lr) {
        return !!Lr || (this.waitedMs += Cr(this.lastMs, rr), this.lastMs = rr, !(this.waitedMs < sr) && (this.jN(), !0))
      }
    }

    function kr(rr, Lr) {
      return 0 === (rr & pr.Y.ChunkRequested) ? "no_chunk_request" : 0 === (rr & pr.Y.ChunkStored) ? "chunk_not_stored" : 0 === (rr & pr.Y.MeshLanded) ? "not_meshed" : null === Lr ? "no_frame_drawn" : 0 === Lr.terrainParts ? "no_terrain_parts" : Lr.terrainCompiling > 0 ? "terrain_compiling" : Lr.terrainOpaque + Lr.terrainTransparent === 0 ? "terrain_not_drawn" : "view_incomplete"
    }
  },
  38404: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr,
      g: () => Cr,
      h: () => Rr
    });
    var pr = tr(183),
      sr = tr(38412);
    const Kr = ["view", "startup", "skipped"];

    function Cr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
      return 0 === rr.clientWidth || 0 === rr.clientHeight || 0 === Lr.width || 0 === Lr.height
    }

    function br(rr) {
      if (null === rr) return "none";
      const [Lr, tr, pr, sr] = rr, Kr = [
        ["link", Lr],
        ["terrain", tr],
        ["QS", pr],
        ["other", sr]
      ];
      let Cr = "none",
        br = 0;
      for (const [kr, Sr] of Kr) Sr > br && (Cr = kr, br = Sr);
      return Cr
    }
    class kr {
      constructor(rr) {
        this.gap = rr, this.chunkAtMs = null, this.lastFrameMs = null, this.drawnMs = 0, this.frames = 0, this.visibleFromMs = null, this.undrawn = {
          view: 0,
          startup: 0,
          skipped: 0
        }, this.over = !1
      }
      get open() {
        return null !== this.chunkAtMs && !this.over
      }
      playerChunk(rr, Lr) {
        null !== this.chunkAtMs || this.over || (this.chunkAtMs = rr, Lr || this.pageShown(rr))
      }
      pageShown(rr) {
        this.open && null === this.visibleFromMs && (this.visibleFromMs = rr, this.gap.restart(rr))
      }
      animationFrame(rr, Lr, tr) {
        !this.open || null === this.visibleFromMs || rr <= this.visibleFromMs || (this.gap.animationFrame(), "paced" === Lr ? this.gap.paced() : "skipped" === Lr ? this.undrawn.skipped++ : "none" === Lr && this.undrawn[tr ? "startup" : "view"]++)
      }
      frame(rr) {
        this.open && (this.drawnMs += (0, sr.i)(this.lastFrameMs, rr), this.lastFrameMs = rr, this.frames++)
      }
      shown() {
        this.over = !0, this.gap.stop()
      }
      end(rr, Lr) {
        if (null === this.chunkAtMs || this.over) return null;
        this.over = !0;
        const tr = null === this.visibleFromMs ? null : this.gap.words(!1, Lr);
        return this.gap.stop(), {
          end: rr,
          waitedMs: Math.max(Lr - this.chunkAtMs, 0),
          visibleMs: null === this.visibleFromMs ? 0 : Math.max(Lr - this.visibleFromMs, 0),
          drawnMs: this.drawnMs,
          frames: this.frames,
          undrawn: {
            ...this.undrawn
          },
          page: tr
        }
      }
    }

    function Sr(rr) {
      return rr < 5e3 ? "brief" : rr < 15e3 ? "short" : rr < 6e4 ? "long" : "very_long"
    }

    function Rr(rr, Lr) {
      var tr, sr;
      const Cr = [...null === rr.page ? [] : rr.page.split(" "), ...Kr.filter((Lr => rr.undrawn[Lr] > 0)).map((rr => `undrawn:${rr}`)), ...Lr.canvasEmpty ? ["canvas:empty"] : []],
        kr = [
          ["", `first view unshown, ${Lr.cause}, ended ${rr.end}`],
          [", ", 0 === rr.visibleMs ? "visible none" : `visible ${Sr(rr.visibleMs)}`],
          [", ", 0 === rr.frames ? "no frames" : `drew ${Sr(rr.drawnMs)}`], ...Cr.map(((rr, Lr) => [0 === Lr ? ", " : " ", rr])), [", ", `waited ${Sr(rr.waitedMs)}`],
          [", ", Lr.bound ? "bound" : "unbound"], ...Lr.preload ? [
            [", ", "preload"]
          ] : [],
          [", ", Lr.startupLoaded ? "startup in" : "startup out"],
          [", ", Lr.renderPending > 0 ? "render pending" : "render resolved"],
          [", ", `lacked ${br(Lr.wait)}${(null!==(tr=null===(sr=Lr.wait)||void 0===sr?void 0:sr[4])&&void 0!==tr?tr:0)>0?" gapped":""}`]
        ];
      let Rr = "";
      for (const [Kr, br] of kr) {
        const rr = Rr + Kr + br;
        if (rr.length > pr.Y) break;
        Rr = rr
      }
      return Rr
    }
  },
  38416: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr,
      f: () => Zr,
      g: () => ar,
      j: () => er,
      m: () => yr,
      o: () => qr,
      p: () => Rr,
      q: () => Nr,
      s: () => Br
    });
    class pr extends Error {
      constructor(rr) {
        super(`the join's code did not load: ${rr instanceof Error?rr.message:String(rr)}`, {
          cause: rr
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === rr || void 0 === rr ? void 0 : rr.request
      }
    }
    let sr = null,
      Kr = null,
      Cr = null;
    const br = [];
    let kr = null;

    function Sr(rr, Lr) {
      try {
        rr(Lr)
      } catch (tr) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", tr)
      }
    }

    function Rr() {
      return kr
    }

    function Nr(rr) {
      br.push(rr), null !== kr && Sr(rr, kr)
    }

    function yr(rr) {
      return sr ??= Promise.all([tr.e(89), tr.e(119), tr.e(92), tr.e(177), tr.e(95), tr.e(236), tr.e(268), tr.e(118), tr.e(257), tr.e(136), tr.e(98), tr.e(320), tr.e(97), tr.e(235), tr.e(53), tr.e(190), tr.e(222), tr.e(224), tr.e(293), tr.e(137), tr.e(110), tr.e(73)]).then((() => tr(44485))).then((Lr => {
        Lr.loadAudio(rr), kr = Lr;
        for (const rr of br) Sr(rr, Lr);
        return Lr
      })).catch((rr => {
        throw sr = null, rr
      })), sr
    }
    async function qr(rr, Lr) {
      try {
        const tr = await yr(rr);
        await tr.loadClientGame(Lr)
      } catch (tr) {
        throw new pr(tr)
      }
    }

    function Br(rr, Lr) {
      Kr = {
        running: rr,
        shell: Lr
      }
    }

    function ar() {
      return Cr
    }
    async function er(rr) {
      const Lr = Kr;
      if ((null === Lr || void 0 === Lr ? void 0 : Lr.running) !== rr) throw new Error("the core's session has ended");
      const tr = await yr(Lr.shell.audio).catch((rr => {
        throw new pr(rr)
      }));
      if (null !== Cr) return Cr;
      if (Kr !== Lr || rr.isStopped) throw new Error("the core stopped while the game code loaded");
      if (Cr = tr.startGameHost(rr, Lr.shell), null === Cr) throw new Error("the core's shared tables didn't read, so the game can't start");
      return Cr
    }

    function Zr() {
      null !== Cr && (null !== kr ? kr.endGameHost(Cr) : Cr.closeGame()), Cr = null, Kr = null
    }
  },
  38275: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    const pr = {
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
  38425: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      d: () => Kr,
      f: () => Cr,
      i: () => sr,
      j: () => qr,
      m: () => Rr,
      p: () => kr,
      s: () => yr,
      v: () => Nr,
      w: () => br
    });
    var pr = tr(2100);
    const sr = new Uint8Array([12]),
      Kr = 2e3,
      Cr = 257;

    function br(rr) {
      const Lr = new Uint8Array(4);
      return new DataView(Lr.buffer).setUint32(0, rr, !0), Lr
    }
    class kr extends Error {
      constructor() {
        super("the game was left while it reconnected"), this.name = "AbortError"
      }
    }
    class Sr extends Error {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        super(rr), this.stage = Lr, this.code = tr, this.serverText = pr, this.socketOpened = sr, this.name = "JoinError"
      }
    }
    class Rr extends Error {
      constructor(rr) {
        super(rr), this.final = !0, this.name = "ResumeRefusedError"
      }
    }
    class Nr extends Error {
      constructor(rr) {
        super((0, pr.g)(rr), {
          cause: rr
        }), this.name = "TrafficCheckError"
      }
    }
    class yr extends Error {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        super(rr, {
          cause: tr
        }), this.networkLost = Lr, this.httpStatus = pr, this.name = "SeatRequestError"
      }
    }
    class qr extends Error {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        super(rr), this.code = Lr, this.serverText = tr, this.name = "MatchmakeError"
      }
    }
  },
  38429: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => qr,
      c: () => yr,
      d: () => Br
    });
    var pr = tr(3966),
      sr = tr(2692),
      Kr = tr(38432),
      Cr = tr(7747),
      br = tr(38439),
      kr = tr(38425),
      Sr = tr(38446);
    const Rr = "seat reservation expired.",
      Nr = "early_leave";

    function yr(rr) {
      if (rr instanceof Cr.i) return "expected";
      if (rr instanceof kr.s) return rr.networkLost ? "expected" : "unrecognised";
      if (rr instanceof kr.c) {
        if ("closed" === rr.stage && (0 === rr.code || (0, sr.f)(rr.code))) return "expected";
        if ("roomError" === rr.stage && (rr.serverText === Rr || rr.serverText === Nr)) return "expected"
      }
      return rr instanceof kr.c || rr instanceof kr.j ? null === (0, br.c)(rr.code).name ? "unrecognised" : "known" : (0, pr.f)(rr) ? "expected" : rr instanceof kr.v || rr instanceof Sr.b ? "known" : "unrecognised"
    }

    function qr(rr) {
      return rr instanceof Cr.i ? "timedOut" : "expected" !== yr(rr) || (0, pr.f)(rr) || rr instanceof kr.c && 1001 === rr.code ? void 0 : "failed"
    }

    function Br(rr) {
      return rr instanceof kr.c && "attach" !== rr.stage ? (0, Kr.c)(rr, "closed" !== rr.stage || rr.socketOpened ? "socket" : "socket_unopened") : rr instanceof kr.s ? {
        at: "seat_lost",
        code: rr.httpStatus
      } : rr instanceof kr.j || rr instanceof Cr.i ? (0, Kr.c)(rr, rr instanceof Cr.i ? rr.leg : "seat") : void 0
    }
  },
  38457: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      f: () => Sr,
      h: () => qr,
      k: () => Nr
    });
    var pr = tr(2627),
      sr = tr(6077),
      Kr = tr(38463),
      Cr = tr(38470),
      br = tr(38070);
    const kr = 395,
      Sr = 2147483648,
      Rr = new Uint8Array(0);
    class Nr extends Error {
      constructor() {
        super(...arguments), this.name = "ModelRingError"
      }
    }
    class yr extends Error {
      constructor() {
        super(...arguments), this.name = "ModelPackRefusedError"
      }
    }
    class qr {
      constructor(rr, Lr, tr) {
        var pr, sr, Cr, br;
        let kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
        this.files = rr, this.build = Lr, this.onFailure = tr, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.eN = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this.onWritten = void 0, this.onTaken = void 0, this.onPackFileFailed = void 0, this.refreshes = 0, this.nextSeq = 1, this.fetchFile = null !== (pr = kr.fetchFile) && void 0 !== pr ? pr : rr => (0, Kr.i)(rr), this.onWritten = null !== (sr = kr.onWritten) && void 0 !== sr ? sr : null, this.onTaken = null !== (Cr = kr.onTaken) && void 0 !== Cr ? Cr : null, this.onPackFileFailed = null !== (br = kr.onPackFileFailed) && void 0 !== br ? br : null, this.startupLeft = new Set(rr.startup);
        for (const Kr of rr.startup) this.request(Kr)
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
      drawnUrl(rr) {
        return this.drawn.get(rr)
      }
      request(rr) {
        const Lr = this.pending.get(rr);
        if (!0 === (null === Lr || void 0 === Lr ? void 0 : Lr.ask)) return;
        const tr = this.FN(rr, !0);
        tr.recheck = void 0 !== Lr;
        const pr = this.drawn.get(rr);
        if (void 0 !== pr) return tr.QS = !0, tr.recheck = !0, void this.fetch(rr, tr, pr);
        this.fetchWanted(rr, tr)
      }
      async refresh() {
        const rr = ++this.refreshes,
          Lr = new Set;
        for (const Cr of [this.drawn.keys(), this.written.keys(), this.pending.keys(), this.undrawn.values()])
          for (const rr of Cr) 0 === (rr & Kr.f) && Lr.add(rr);
        const tr = [...Lr];
        let pr;
        try {
          pr = await Promise.all(tr.map((rr => this.wanted(rr))))
        } catch {
          return null
        }
        if (rr !== this.refreshes) return null;
        const sr = {
          resent: 0,
          refetched: 0,
          delivered: tr.filter((rr => this.drawn.has(rr))).length
        };
        return tr.forEach(((rr, Lr) => {
          const {
            url: tr,
            inPlaceOf: Kr
          } = pr[Lr], Cr = this.pending.get(rr);
          if (void 0 !== Cr) {
            if (Cr.QS || void 0 === Cr.url) return void(Cr.recheck = !0);
            if (Cr.url === tr) return;
            sr.refetched++;
            const Lr = this.FN(rr, Cr.ask);
            return Lr.recheck = Cr.recheck, void this.fetch(rr, Lr, tr, Kr)
          }
          const br = this.written.get(rr);
          void 0 === br ? this.drawn.get(rr) !== (null !== tr && void 0 !== tr ? tr : void 0) && (sr.resent++, this.fetch(rr, this.FN(rr, !1), tr, Kr)) : br.url !== (null !== tr && void 0 !== tr ? tr : "") && (br.attempt.recheck = !0)
        })), sr
      }
      taken(rr, Lr) {
        const tr = new Set,
          pr = new Set;
        for (const sr of Array.from(Lr)) 0 === (sr & Sr) ? tr.add(sr) : pr.add((sr & ~Sr) >>> 0);
        for (const [sr, Kr] of this.written) Kr.seq > rr || (this.written.delete(sr), tr.has(Kr.seq) ? this.refusedFile(sr, Kr) : this.takenFile(sr, Kr, !Kr.empty && !pr.has(Kr.seq)))
      }
      takenFile(rr, Lr, tr) {
        const {
          attempt: pr
        } = Lr;
        if (tr) {
          var sr;
          this.drawn.set(rr, Lr.url), this.undrawn.delete(rr), void 0 !== pr.inPlaceOf ? this.refusedPack.set(rr, pr.inPlaceOf) : pr.QS || this.refusedPack.delete(rr), null === (sr = this.onTaken) || void 0 === sr || sr.call(this, rr, !0);
          const tr = this.pending.get(rr);
          if (!0 === (null === tr || void 0 === tr ? void 0 : tr.QS) && tr.url !== Lr.url) {
            const tr = this.FN(rr, !0);
            tr.QS = !0, tr.recheck = !0, this.fetch(rr, tr, Lr.url)
          }
        } else {
          var Kr;
          this.drawn.has(rr) || this.undrawn.add(rr), null === (Kr = this.onTaken) || void 0 === Kr || Kr.call(this, rr, !1)
        }
        pr.recheck && this.resendIfChanged(rr)
      }
      refusedFile(rr, Lr) {
        var tr, pr;
        if (null === (tr = this.onTaken) || void 0 === tr || tr.call(this, rr, !1), this.refusedPack.set(rr, Lr.url), this.pending.has(rr)) return void(null === (pr = this.onPackFileFailed) || void 0 === pr || pr.call(this, rr, Br(Lr.url)));
        const sr = this.FN(rr, Lr.attempt.ask);
        sr.recheck = Lr.attempt.recheck, this.afterRefusal(rr, sr, Lr.url)
      }
      async afterRefusal(rr, Lr, tr) {
        var pr;
        let sr;
        try {
          sr = await this.wanted(rr)
        } catch (Kr) {
          return void(this.pending.get(rr) === Lr && this.giveUp(rr, Lr, tr, Kr))
        }
        this.pending.get(rr) === Lr && (sr.inPlaceOf !== tr ? Lr.ask || (null !== (pr = sr.url) && void 0 !== pr ? pr : void 0) !== this.drawn.get(rr) ? this.fetch(rr, Lr, sr.url, sr.inPlaceOf) : this.pending.delete(rr) : this.fallBack(rr, Lr, tr, Br(tr)))
      }
      FN(rr, Lr) {
        const tr = {
          url: void 0,
          ask: Lr,
          QS: !1,
          recheck: !1,
          inPlaceOf: void 0
        };
        this.pending.set(rr, tr);
        for (let pr = this.ready.length - 1; pr >= 0; pr--) this.ready[pr].file === rr && this.ready.splice(pr, 1);
        return tr
      }
      async wanted(rr) {
        const Lr = await this.files.url(rr);
        return null !== Lr && this.refusedPack.get(rr) === Lr ? {
          url: await this.files.shippedUrl(rr),
          inPlaceOf: Lr
        } : {
          url: Lr,
          inPlaceOf: void 0
        }
      }
      fetchWanted(rr, Lr) {
        const tr = this.files.url(rr);
        tr instanceof Promise ? tr.then((tr => {
          this.fetchFound(rr, Lr, tr)
        }), (tr => {
          this.pending.get(rr) === Lr && this.giveUp(rr, Lr, "", tr)
        })) : this.fetchFound(rr, Lr, tr)
      }
      fetchFound(rr, Lr, tr) {
        null !== tr && this.refusedPack.get(rr) === tr ? Promise.resolve(this.files.shippedUrl(rr)).then((pr => {
          this.fetch(rr, Lr, pr, tr)
        }), (pr => {
          this.pending.get(rr) === Lr && this.giveUp(rr, Lr, tr, pr)
        })) : this.fetch(rr, Lr, tr)
      }
      fetch(rr, Lr, tr, pr) {
        this.pending.get(rr) === Lr && (Lr.url = tr, Lr.inPlaceOf = pr, null !== tr ? this.load(rr, Lr, tr) : this.buildFile(rr, Lr, "", Rr))
      }
      load(rr, Lr, tr) {
        const pr = this.eN.get(rr);
        (null === pr || void 0 === pr ? void 0 : pr.url) !== tr ? this.fetchFile(tr).then((pr => {
          var sr, Kr;
          this.pending.get(rr) === Lr && (this.keptTotal += pr.byteLength - (null !== (sr = null === (Kr = this.eN.get(rr)) || void 0 === Kr ? void 0 : Kr.glb.byteLength) && void 0 !== sr ? sr : 0), this.eN.set(rr, {
            url: tr,
            glb: pr
          }), this.buildFile(rr, Lr, tr, pr))
        }), (pr => {
          this.pending.get(rr) === Lr && this.fallBack(rr, Lr, tr, pr)
        })) : this.buildFile(rr, Lr, tr, pr.glb)
      }
      buildFile(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Cr = pr.byteLength > 0 && (0, Kr.j)(tr) ? (rr | Kr.c) >>> 0 : rr;
        this.queueRecord(rr, Lr, tr, pr, this.build(Cr, pr), sr)
      }
      queueRecord(rr, Lr, tr, pr, Kr, br) {
        Kr.then((Kr => {
          if (this.pending.get(rr) !== Lr) return;
          if (sr.t + (0, sr.ve)(Kr.byteLength) > sr.Vc) return void this.ringRefused(rr, Lr, tr, new Nr(`${ar(tr)}'s record is ${Kr.byteLength-Cr.b} bytes, past the cmd ring's ${sr.Vc}`), br);
          const kr = {
            file: rr,
            url: tr,
            payload: Kr,
            glb: pr,
            attempt: Lr
          };
          br ? this.ready.unshift(kr) : this.ready.push(kr)
        }))
      }
      async fallBack(rr, Lr, tr, pr) {
        var sr;
        let Kr = null,
          Cr = pr;
        try {
          Kr = await this.files.shippedUrl(rr)
        } catch (br) {
          Cr = br
        }
        this.pending.get(rr) === Lr && (null !== Kr && Kr !== tr ? (null === (sr = this.onPackFileFailed) || void 0 === sr || sr.call(this, rr, pr), Lr.ask || this.drawn.get(rr) !== Kr ? (Lr.url = Kr, Lr.inPlaceOf = tr, this.load(rr, Lr, Kr)) : this.pending.delete(rr)) : this.giveUp(rr, Lr, tr, Cr))
      }
      ringRefused(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        (0, Kr.j)(tr) ? this.fallBack(rr, Lr, tr, pr): this.giveUp(rr, Lr, tr, pr, sr)
      }
      giveUp(rr, Lr, tr, sr) {
        let Kr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        this.onFailure({
          file: rr,
          url: ar(tr),
          error: sr,
          startup: this.startupLeft.has(rr)
        }), Lr.ask || !this.drawn.has(rr) ? (0, pr.O)(sr) ? this.queueRecord(rr, Lr, tr, Rr, Promise.resolve((0, Cr.j)(rr, (0, br.n)(sr))), Kr) : this.buildFile(rr, Lr, tr, Rr, Kr) : this.pending.delete(rr)
      }
      async resendIfChanged(rr) {
        var Lr;
        if (0 !== (rr & Kr.f)) return;
        let tr;
        try {
          tr = await this.wanted(rr)
        } catch {
          return
        }(null !== (Lr = tr.url) && void 0 !== Lr ? Lr : void 0) === this.drawn.get(rr) || this.pending.has(rr) || this.written.has(rr) || this.fetch(rr, this.FN(rr, !1), tr.url, tr.inPlaceOf)
      }
      drain(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (null === rr) return;
        let tr = 0,
          pr = 0;
        for (; pr < this.ready.length && tr < 262144;) {
          const br = this.ready[pr];
          if (this.written.has(br.file)) {
            pr++;
            continue
          }
          const Rr = this.nextSeq;
          new DataView(br.payload.buffer, br.payload.byteOffset, br.payload.byteLength).setUint32(Cr.d, Rr, !0);
          const yr = br.attempt.QS && br.glb.byteLength > 0 && this.drawn.get(br.file) === br.url;
          if (rr(kr, yr ? 1 : 0, br.payload)) {
            if (this.nextSeq = Rr >= Sr - 1 ? 1 : Rr + 1, this.ready.splice(pr, 1), tr += br.payload.byteLength, this.pending.delete(br.file), this.startupLeft.delete(br.file), this.written.set(br.file, {
                seq: Rr,
                url: br.url,
                empty: 0 === br.glb.byteLength,
                attempt: br.attempt
              }), br.glb.byteLength > 0) try {
              var sr;
              null === (sr = this.onWritten) || void 0 === sr || sr.call(this, br.file, br.glb)
            } catch (Kr) {
              console.warn("ModelFeed: reading the file's images failed", Kr)
            }
          } else {
            if (null === Lr || 0 === br.glb.byteLength || Lr(br.payload.byteLength)) return;
            this.ready.splice(pr, 1);
            const rr = new Nr(`${ar(br.url)}'s record is ${br.payload.byteLength-Cr.b} bytes, more than the cmd ring can grow to take`);
            this.ringRefused(br.file, br.attempt, br.url, rr, !0)
          }
        }
      }
    }

    function Br(rr) {
      return new yr(`presentation refused ${ar(rr)}`)
    }

    function ar(rr) {
      return rr.startsWith("data:") ? `${rr.slice(0,Math.min(Math.max(rr.indexOf(","),5),64))},...` : rr
    }
  },
  38463: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      f: () => Kr,
      i: () => Rr,
      j: () => br,
      m: () => Sr,
      n: () => kr
    });
    var pr = tr(2627),
      sr = tr(4766);
    const Kr = 2147483648,
      Cr = 1073741824;

    function br(rr) {
      return rr.startsWith("data:")
    }

    function kr(rr) {
      let {
        onTableFailed: Lr,
        packUrl: tr
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const pr = Sr();
      pr.catch((rr => {
        null === Lr || void 0 === Lr || Lr(rr)
      }));
      const sr = async Lr => (await pr).fileUrl((Lr & ~Kr) >>> 0, rr);
      return {
        startup: [],
        url: async rr => {
          if (tr && 0 === (rr & Kr)) {
            const Lr = await pr,
              sr = Lr.filePackName(rr),
              Kr = null === sr || "lifeform" === Lr.fileSource(rr) ? null : tr(sr);
            if (null !== Kr) return Kr
          }
          return sr(rr)
        },
        shippedUrl: sr
      }
    }

    function Sr() {
      return tr.e(53).then((() => tr(44490)))
    }
    async function Rr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
      return rr.startsWith("data:") ? (0, sr.e)(rr.slice(rr.indexOf(",") + 1), Lr) : (0, pr.E)(rr, {
        spare: Lr
      })
    }
  },
  38470: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => kr,
      d: () => Sr,
      f: () => Br,
      j: () => yr,
      k: () => Nr,
      n: () => qr
    });
    const pr = 826427981,
      sr = 1,
      Kr = 2,
      Cr = 44,
      br = 58,
      kr = 8,
      Sr = 4;

    function Rr(rr, Lr, tr) {
      const sr = (new TextEncoder).encode(tr),
        Kr = kr + 4 * (Lr.length + 2),
        Cr = new Uint8Array(Kr + (sr.byteLength + 3 & -4)),
        br = new DataView(Cr.buffer);
      return br.setUint32(0, rr, !0), br.setUint32(kr, pr, !0), Lr.forEach(((rr, Lr) => {
        br.setUint32(kr + 4 * (Lr + 1), rr, !0)
      })), br.setUint32(Kr - 4, sr.byteLength, !0), Cr.set(sr, Kr), Cr
    }

    function Nr(rr, Lr) {
      return Rr(rr, [Kr], Lr)
    }

    function yr(rr, Lr) {
      return Rr(rr, [sr, br], Lr)
    }

    function qr(rr, Lr) {
      return Rr(rr, [sr, Cr], Lr)
    }

    function Br(rr) {
      const Lr = kr;
      if (rr.byteLength < Lr + 12) return !1;
      const tr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
      return tr.getUint32(Lr, !0) === pr && tr.getUint32(Lr + 4, !0) === sr && tr.getUint32(Lr + 8, !0) === Cr
    }
  },
  38277: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Rr,
      i: () => Cr,
      k: () => kr
    });
    var pr = tr(38070);
    class sr extends Error {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${rr}: the module trapped${tr?" in an earlier call":""}: ${String(Lr)}`, {
          cause: Lr
        }), this.site = rr, this.trap = Lr, this.earlier = tr, this.name = "ModuleTrapError", Lr instanceof Error && void 0 !== Lr.stack && (this.stack = `${this.name}: ${this.message}\n${Lr.stack}`)
      }
    }
    const Kr = new WeakMap;

    function Cr(rr) {
      return Kr.has(rr)
    }

    function br(rr, Lr) {
      Kr.has(rr) || Kr.set(rr, Lr)
    }

    function kr(rr, Lr) {
      return !!(0, pr.j)(Lr) && (br(rr, Lr), !0)
    }
    const Sr = [
      ["error", rr => rr.error],
      ["unhandledrejection", rr => rr.reason]
    ];

    function Rr(rr, Lr, tr) {
      let Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return Kr.has(rr) ? Promise.reject(new sr(Lr, Kr.get(rr), !0)) : new Promise(((Kr, kr) => {
        const Rr = tr => {
            br(rr, tr), qr(), kr(new sr(Lr, tr))
          },
          Nr = rr => {
            rr instanceof WebAssembly.RuntimeError ? Rr(rr) : (qr(), kr(rr))
          },
          yr = Sr.map((rr => {
            let [Lr, tr] = rr;
            return [Lr, rr => {
              const Lr = tr(rr);
              (0, pr.j)(Lr) && Rr(Lr)
            }]
          })),
          qr = () => {
            for (const [rr, Lr] of yr) null === Cr || void 0 === Cr || Cr.removeEventListener(rr, Lr)
          };
        for (const [rr, Lr] of yr) null === Cr || void 0 === Cr || Cr.addEventListener(rr, Lr);
        let Br;
        try {
          Br = tr()
        } catch (ar) {
          return void Nr(ar)
        }
        Br.then((rr => {
          qr(), Kr(rr)
        }), Nr)
      }))
    }
  },
  38271: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Pr,
      g: () => Tr,
      k: () => zr,
      m: () => Gr,
      o: () => Dr,
      p: () => Wr,
      r: () => ir,
      s: () => Ar,
      u: () => Ir,
      v: () => sL,
      y: () => pL,
      z: () => mr,
      C: () => or,
      E: () => Mr,
      F: () => KL,
      H: () => hr,
      K: () => Ur,
      M: () => Qr,
      Q: () => Xr,
      R: () => CL
    });
    var pr = tr(205),
      sr = tr(26),
      Kr = tr(5159),
      Cr = tr(142),
      br = tr(367),
      kr = tr(50),
      Sr = tr(754),
      Rr = tr(346),
      Nr = tr(38273),
      yr = tr(38285),
      qr = tr(38308),
      Br = tr(289),
      ar = tr(107);
    const er = 1,
      Zr = 2;

    function vr(rr) {
      return function(rr, Lr, tr, pr) {
        if ("android" === Lr && !tr) return "flush" === pr ? "webgl" === rr ? er : void 0 : "pause_compiles" !== pr || "webgl" !== rr && "webgpu" !== rr ? void 0 : Zr
      }(rr, (0, ar.pageOperatingSystem)(), (0, ar.isMobileApp)(), Br.e.android_held_frames_v1)
    }
    var wr = tr(38329);
    const xr = 1,
      jr = new Set(["intel_gen7_8", "intel_gen9"]);

    function gr(rr) {
      return function(rr, Lr, tr, pr) {
        if ("capped" !== tr || "webgl" !== rr || "windows" !== Lr) return;
        const sr = pr();
        return null !== sr && jr.has(sr) ? xr : void 0
      }(rr.backend, (0, ar.pageOperatingSystem)(), Br.e.khr_warm_links_v1, (() => (0, wr.c)(rr)))
    }
    var cr = tr(38338),
      lr = (tr(38385), tr(38490)),
      fr = tr(38367),
      ur = tr(38294);
    const Hr = "wasmJoinBuild";
    let Er = null,
      Yr = null,
      Fr = null;

    function ir(rr) {
      Fr = rr
    }
    let nr = !1;

    function Dr() {
      nr = !0
    }

    function Tr() {
      return nr
    }
    let Jr = !1;

    function Wr() {
      Jr = !0
    }

    function Pr() {
      return Jr
    }

    function or() {
      return Fr
    }
    let Or = null;

    function Ar(rr) {
      Or = rr, (0, br.c)(rr), Sr.d.noteOpened()
    }
    const dr = "wasmClientRenderLost";

    function Ir() {
      kr.l.setItem(dr, !0)
    }

    function Xr() {
      return !0 === kr.l.getItem(dr)
    }

    function Mr() {
      return Or
    }

    function hr() {
      if (null === Er) {
        kr.h.removeItem("wasmLastPick"), kr.h.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, br.g)(), Er = (0, Rr.l)().then((() => (0, Nr.J)(cr.g))).then((rr => (Sr.d.notePick(rr), null === rr || (0, Nr.t)(rr) || (Yr = lr.c[rr.backend], sr.d.followGameGpu("webgpu" === rr.backend ? rr.adapter : null), "webgpu" === rr.backend && (0, fr.f)()), rr)))
      }
      return Er
    }

    function mr() {
      return Yr
    }

    function Gr(rr) {
      return rr ? rr.load() : Promise.resolve().then((function() {
        var rr = new Error("Cannot find module '@bloxd/wasm/client'");
        throw rr.code = "MODULE_NOT_FOUND", rr
      })).then((rr => rr.bloxdWasmClient))
    }

    function Qr(rr) {
      kr.h.setItem(Hr, rr)
    }

    function Vr(rr, Lr) {
      const tr = kr.h.getItem(Hr);
      return null === tr ? function(rr) {
        if (void 0 !== (0, pr.c)(rr, "webgpu") && (0, Nr.F)()) return "webgpu";
        return !1 === (0, Cr.v)() ? "webgl1" : "webgl"
      }(rr) : "none" === tr ? null : "string" === typeof tr && void 0 !== (0, pr.c)(rr, tr) ? tr : (Lr && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(tr)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function zr() {
      if (null === cr.g) return Gr(null);
      const rr = Vr(cr.g, !0);
      return null === rr ? null : cr.g[rr]()
    }

    function Ur() {
      null === Er && null !== cr.g && "webgl" === Vr(cr.g, !1) && (0, ur.e)()
    }
    let rL = null,
      LL = null,
      tL = null;

    function pL() {
      return rL ??= hr().then((async rr => {
        const Lr = null !== rr && !(0, Nr.t)(rr),
          tr = {
            indirectHangs: Lr && await (0, Nr.R)(rr, window.location.search),
            storagePullBreaks: Lr && (0, Nr._)(rr, window.location.search),
            splitPassBreaks: Lr && (0, Nr.X)(rr, window.location.search),
            earlySky: Lr && (0, Nr.P)(rr, window.location.search),
            instancedTerrain: Lr ? (0, Nr.U)(rr, window.location.search) : null,
            cellLight: Lr && await (0, Kr.j)("cellLight"),
            framesAhead: (0, Nr.m)(window.location.search, Lr ? rr : null),
            webGpuRestores: !Lr || (0, Nr.ab)(rr, (0, qr.c)()),
            bufferCopiesCrash: Lr && (0, Nr.N)(rr, window.location.search),
            firstVertex: Lr ? (0, yr.g)(rr.backend, window.location.search) : void 0,
            khrWarmLinks: Lr ? gr(rr) : void 0,
            heldFrames: Lr ? vr(rr.backend) : void 0
          };
        return LL = tr.indirectHangs, tL = !tr.webGpuRestores, tr
      })), rL
    }

    function sL() {
      return LL
    }

    function KL() {
      return tL
    }
    async function CL() {
      const rr = null === Er ? null : await Er;
      return null !== rr && (0, Nr.t)(rr) && (Er = null, rL = null, LL = null, tL = null), hr()
    }
  },
  38285: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      g: () => Kr
    });
    var pr = tr(278);
    const sr = "provokingVertex";

    function Kr(rr, Lr) {
      if ("webgl" !== rr) return;
      const tr = new URLSearchParams(Lr).get(sr);
      return "first" === tr || "last" !== tr && null
    }
    const Cr = new WeakSet;

    function br(rr, Lr) {
      var tr, sr;
      let Kr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (tr = null === (sr = globalThis.navigator) || void 0 === sr ? void 0 : sr.userAgent) && void 0 !== tr ? tr : "";
      try {
        !1 === Lr || Cr.has(rr) || (Cr.add(rr), rr.addEventListener("webglcontextrestored", (() => {
          br(rr, Lr, Kr)
        })));
        const tr = rr.getContext("webgl2");
        if (null === tr || tr.isContextLost()) return !1;
        if (!(null !== Lr && void 0 !== Lr ? Lr : function(rr, Lr) {
            var tr, sr;
            const Kr = rr.getExtension("WEBGL_debug_renderer_info");
            if (null === Kr) return !1;
            return function(rr, Lr, tr) {
              return tr.includes("Windows") && "adreno_6" === (0, pr.g)(rr, Lr)
            }(String(null !== (tr = rr.getParameter(Kr.UNMASKED_VENDOR_WEBGL)) && void 0 !== tr ? tr : ""), String(null !== (sr = rr.getParameter(Kr.UNMASKED_RENDERER_WEBGL)) && void 0 !== sr ? sr : ""), Lr)
          }(tr, Kr))) return !1;
        const sr = tr.getExtension("WEBGL_provoking_vertex");
        return null !== sr && (sr.provokingVertexWEBGL(sr.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (kr) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", kr), !1
      }
    }
  },
  38299: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr,
      f: () => br,
      h: () => Rr,
      k: () => Cr
    });
    var pr = tr(384),
      sr = tr(682);
    let Kr;

    function Cr(rr) {
      var Lr;
      const tr = Kr;
      return Kr = void 0, null !== (Lr = kr(rr)) && void 0 !== Lr ? Lr : tr
    }

    function br(rr) {
      try {
        const Lr = kr(rr);
        void 0 !== Lr && (Kr = Lr, (0, sr.d)((0, pr.u)(Lr.reason, Lr.message)))
      } catch (Lr) {
        console.warn("Couldn't keep the WebGPU loss's cause", Lr)
      }
    }

    function kr(rr) {
      var Lr;
      const tr = null === rr || void 0 === rr || null === (Lr = rr.RCr) || void 0 === Lr ? void 0 : Lr.call(rr),
        pr = null === rr || void 0 === rr ? void 0 : rr.kCr();
      if (void 0 === pr) return;
      const sr = new Error(pr);
      return void 0 !== tr && (sr.reason = tr), sr
    }

    function Sr(rr) {
      return rr instanceof Error ? rr : void 0
    }

    function Rr(rr, Lr) {
      return "lost" !== rr && "frames_refused" !== rr ? {} : (0, pr.u)("frames_refused" === rr ? rr : null === Lr || void 0 === Lr ? void 0 : Lr.reason, null === Lr || void 0 === Lr ? void 0 : Lr.message)
    }
  },
  38359: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Hr,
      c: () => cr,
      g: () => gr,
      h: () => jr,
      k: () => ur,
      o: () => ir,
      q: () => Fr,
      s: () => nr
    });
    var pr = tr(6082),
      sr = tr(38367),
      Kr = tr(35773);
    const Cr = 1,
      br = 18,
      kr = 19,
      Sr = 20,
      Rr = 21,
      Nr = 22,
      yr = 23,
      qr = {
        [Cr]: "link",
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
        [br]: "retry linked",
        [kr]: "fallback linked",
        [Sr]: "fallback failed",
        [Rr]: "link stalled",
        [Nr]: "link left pending",
        [yr]: "moved to general",
        32: "compile validation",
        33: "compile internal",
        34: "compile timeout"
      };

    function Br(rr, Lr, tr) {
      return rr === br ? "program retry" : rr === Cr ? "program link" : rr === Rr ? "program link stall" : rr === Nr ? "program link pending" : rr === kr || rr === Sr || rr === yr ? `program ${Lr} ${tr}` : "program"
    }
    const ar = {
        1: "renderer",
        2: "sky",
        3: "meshes",
        4: "terrain",
        5: "scene warm stuck"
      },
      er = {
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
      Zr = {
        1: "mesh undecodable",
        2: "part refused",
        3: "terrain ids full",
        4: "unknown terrain id",
        5: "buffer failed"
      },
      vr = {
        11: "none read after view",
        12: "some read after view"
      },
      wr = {
        1: "view waited drained",
        2: "view waited capped",
        3: "none after view",
        4: "some after view",
        5: "no wait no clock",
        6: "no wait parallel links",
        7: "view shown unheld",
        ...vr
      },
      xr = {
        8: "view",
        9: "minute",
        10: "loss"
      };

    function jr(rr, Lr) {
      return rr === pr.m.RenderSerialLinks && void 0 !== vr[Lr]
    }

    function gr(rr, Lr) {
      return rr === pr.m.RenderInternal && (Lr >>> 8 & 255) === Nr
    }

    function cr(rr, Lr) {
      return rr === pr.m.RenderSerialLinks && void 0 !== xr[15 & Lr]
    }
    const lr = {
      1280: "invalid enum",
      1281: "invalid value",
      1282: "invalid operation",
      1285: "out of memory",
      1286: "invalid framebuffer operation",
      37442: "context lost"
    };

    function fr(rr, Lr) {
      var tr;
      return null !== (tr = rr[Lr]) && void 0 !== tr ? tr : (0, Kr.d)(Lr)
    }

    function ur() {
      return (0, Kr.d)((0, sr.c)())
    }

    function Hr(rr, Lr) {
      switch (rr) {
        case pr.m.RenderSceneRowNotDrawn:
          return {
            words: ` ${fr(er,Lr)}`, instance: String(Lr), group: String(rr)
          };
        case pr.m.RenderChunkMeshNotDrawn: {
          const tr = 0 === (128 & Lr) ? "" : " shortage",
            pr = Lr >>> 8;
          return {
            words: ` ${fr(Zr,127&Lr)}${tr}${0===pr?"":` kind ${(0,Kr.d)(pr)}`}`,
            instance: String(Lr),
            group: String(rr)
          }
        }
        case pr.m.RenderInternal: {
          const tr = fr(ar, 255 & Lr),
            pr = Lr >>> 8 & 255;
          if (0 === pr) return {
            words: ` ${tr}`,
            instance: String(Lr),
            group: String(rr)
          };
          const sr = fr(qr, pr),
            Cr = Lr >>> 16;
          return {
            words: ` ${tr} ${sr} program ${(0,Kr.d)(Cr)}`,
            instance: `${tr} ${sr} ${Cr}`,
            group: Br(pr, sr, tr),
            gpuDetails: {
              programFailure: sr,
              program: String(Cr)
            }
          }
        }
        case pr.m.RenderSerialLinks: {
          if (cr(rr, Lr)) {
            const rr = function(rr) {
              const Lr = (Lr, tr) => (0, Kr.d)(rr >>> Lr & (1 << tr) - 1),
                tr = rr >>> 30 & 1 ? " restored" : "";
              return `link census ${xr[15&rr]} linked ${Lr(22,8)} failed ${Lr(4,6)} retried ${Lr(10,6)} fallback ${Lr(16,6)}${tr}`
            }(Lr);
            return {
              words: ` ${rr}`,
              instance: String(15 & Lr),
              group: "link census",
              gpuDetails: {
                linkCensus: rr
              }
            }
          }
          const tr = fr(wr, Lr);
          return {
            words: ` ${tr}`,
            instance: String(Lr),
            group: String(rr),
            gpuDetails: {
              serialLinks: tr
            }
          }
        }
        case pr.m.RenderGlErrorAfterRestore: {
          const tr = fr(lr, 65535 & Lr),
            pr = Lr >>> 16,
            sr = 65535 !== pr;
          return {
            words: ` ${tr}${sr?` program ${(0,Kr.d)(pr)}`:""}`,
            instance: String(Lr),
            group: String(rr),
            gpuDetails: sr ? {
              glError: tr,
              program: String(pr)
            } : {
              glError: tr
            }
          }
        }
        default:
          return null
      }
    }
    const Er = 2,
      Yr = new Map;

    function Fr(rr) {
      let {
        group: Lr,
        instance: tr
      } = rr, pr = Yr.get(Lr);
      return void 0 === pr && (pr = [], Yr.set(Lr, pr)), !pr.includes(tr) && (pr.length >= Er || (pr.push(tr), !1))
    }

    function ir() {
      return Yr.size > 0
    }

    function nr() {
      Yr.clear()
    }
  },
  38338: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      g: () => Kr
    });
    var pr = tr(38343);
    const sr = new WeakSet;
    const Kr = {
        webgpu: async () => (function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === rr || sr.has(rr.prototype)) return;
          sr.add(rr.prototype);
          const Lr = rr.prototype.requestDevice;
          rr.prototype.requestDevice = function(rr) {
            var tr;
            const sr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.requiredLimits) && void 0 !== tr ? tr : {},
              Kr = Object.keys(sr).filter((rr => !(rr in this.limits)));
            if (0 === Kr.length) return Lr.call(this, rr);
            const Cr = Object.fromEntries(Object.entries(sr).filter((rr => {
              let [Lr] = rr;
              return Lr in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Kr.join(", ")}`), (0, pr.reportDroppedRequiredLimits)(Kr), Lr.call(this, {
              ...rr,
              requiredLimits: Cr
            })
          }
        }(), (await tr.e(8).then((() => tr(44456)))).bloxdWasmWebgpu),
        webgl: async () => (await tr.e(6).then((() => tr(44467)))).bloxdWasmWebgl,
        webgl1: async () => (await tr.e(7).then((() => tr(44475)))).bloxdWasmWebgl1
      },
      Cr = async () => (await tr.e(5).then((() => tr(44480)))).compileAnimationPackInWasm
  },
  38329: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr
    });
    var pr = tr(278),
      sr = tr(107),
      Kr = tr(142);
    const Cr = new Set(["android", "ios"]);
    let br = null;

    function kr() {
      return br ??= function() {
        let rr = null;
        try {
          var Lr, tr, sr;
          const Cr = document.createElement("canvas"),
            br = {
              powerPreference: Kr.d
            };
          if (rr = null !== (Lr = Cr.getContext("webgl2", br)) && void 0 !== Lr ? Lr : Cr.getContext("webgl", br), !rr) return null;
          const kr = rr.getExtension("WEBGL_debug_renderer_info");
          if (!kr) return "unknown";
          const Sr = String(null !== (tr = rr.getParameter(kr.UNMASKED_RENDERER_WEBGL)) && void 0 !== tr ? tr : "");
          return "" === Sr ? "unknown" : (0, pr.g)(String(null !== (sr = rr.getParameter(kr.UNMASKED_VENDOR_WEBGL)) && void 0 !== sr ? sr : ""), Sr)
        } catch {
          return null
        } finally {
          try {
            var Cr, br;
            null === (Cr = rr) || void 0 === Cr || null === (br = Cr.getExtension("WEBGL_lose_context")) || void 0 === br || br.loseContext()
          } catch {}
        }
      }(), br
    }

    function Sr(rr) {
      const Lr = (0, sr.pageOperatingSystem)();
      return null === Lr ? null : function(rr, Lr, tr) {
        const sr = "software_adapter" === rr.reason ? null : rr.adapter,
          Kr = null === sr || "" === sr.vendor ? null : (0, pr.e)(sr.vendor, sr.architecture);
        return null !== Kr && "other_intel" !== Kr ? Kr : Cr.has(Lr) ? null : tr()
      }(rr, Lr, kr)
    }
  },
  38446: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => vr,
      d: () => Zr,
      f: () => gr
    });
    var pr = tr(7927),
      sr = tr(33),
      Kr = tr(5326),
      Cr = tr(6082),
      br = tr(7922),
      kr = tr(38449);

    function Sr(rr, Lr) {
      const tr = (0, br.b)(Lr.variants);
      return rr.setShaderPack(tr.variantFlags, tr.hooks, tr.moduleCodes, (0, kr.G)(Lr.layers), kr.l[Lr.policy], Lr.keepCircleShadows)
    }
    const Rr = 0,
      Nr = 1,
      yr = 2,
      qr = 4,
      Br = "shaderPack:failedToCompile",
      ar = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      er = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm"]);

    function Zr(rr, Lr, tr) {
      var pr;
      const sr = null !== (pr = null === rr || void 0 === rr ? void 0 : rr.reason) && void 0 !== pr ? pr : "none";
      return ar.has(sr) ? {
        messageKey: Lr ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
        noAdapter: !0
      } : "not_requested" === sr && "override" === (null === rr || void 0 === rr ? void 0 : rr.source) ? {
        messageKey: "shaderPack:failedRendererOverride",
        noAdapter: !1
      } : {
        messageKey: er.has(sr) && !tr ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
        noAdapter: !1
      }
    }
    class vr extends Error {
      constructor(rr) {
        super(`the shader pack can't run in this game: ${rr}`), this.messageKey = rr, this.name = "ShaderPackJoinError"
      }
    }
    const wr = "strict";
    class xr {
      constructor(rr) {
        this.deps = rr, this.pagePack = void 0, this.loaded = null, this.policy = wr, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified = new Set, this.pagePack = rr.load().catch((Lr => (rr.warn("the shader pack could not load: the game draws without it", Lr), {
          status: "none"
        }))).then((rr => (this.loaded = rr, "active" === rr.status && (this.handOverToPreviews(rr), null !== rr.harnessPolicy && (this.policy = rr.harnessPolicy, this.handOver())), rr)))
      }
      async join(rr) {
        this.leave();
        const Lr = this.game,
          [tr, sr] = await Promise.all([this.pagePack, this.policyOf(rr)]);
        if (Lr !== this.game || "none" === tr.status) return null;
        const Kr = "active" === tr.status ? tr.pack.variants : tr.variants,
          Cr = (0, pr.q)(Kr, sr);
        if (Cr && "active" === tr.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
        if (Cr) {
          const rr = this.cantRun(tr, sr);
          if (null !== rr) return rr
        } else if ("blocked" === tr.status || null === this.deps.core) return null;
        return this.policy = sr, this.handOver(), Cr && this.refused ? Br : (this.joined = !0, this.offInThisGame = !Cr, null)
      }
      async replay(rr) {
        const Lr = await this.join(rr);
        null === Lr ? this.playable() : this.deps.failInGame(Lr)
      }
      cantRun(rr, Lr) {
        const {
          core: tr,
          noWebGpu: pr
        } = this.deps;
        if ("blocked" === rr.status) {
          return "shaderPack:failedUnchecked" === rr.messageKey && null === tr && pr.noAdapter ? pr.messageKey : rr.messageKey
        }
        return this.refused || this.failedPolicies.has(Lr) ? Br : null
      }
      runsInJoinedGame() {
        return this.joined && !this.offInThisGame
      }
      reachInJoinedGame() {
        var rr;
        return this.runsInJoinedGame() && "active" === (null === (rr = this.loaded) || void 0 === rr ? void 0 : rr.status) ? function(rr, Lr) {
          const tr = rr.filter((rr => (0, pr.q)([rr], Lr))),
            sr = rr => tr.some((Lr => Lr[rr]));
          return {
            sceneDepth: sr("sceneDepth"),
            sunShadow: sr("sunShadow"),
            airShadow: sr("airShadow")
          }
        }(this.loaded.pack.variants, this.policy) : null
      }
      couldntRunInJoinedGame() {
        return this.couldntRun
      }
      playable() {
        if (this.joined && !this.playing)
          if (this.playing = !0, this.failedWhileJoining) this.fail(Br);
          else {
            null !== this.couldntRun ? this.notify(Kr.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
            for (const [rr, Lr] of this.fallbackPolicies) Lr.has(this.policy) && this.notifyFallback(rr)
          }
      }
      leave() {
        this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
      }
      coreErrors(rr) {
        for (const {
            code: Lr,
            detail: tr
          }
          of rr) {
          if (Lr !== Cr.m.RenderShaderPackNotRun) continue;
          const rr = 255 & tr;
          switch (rr) {
            case Rr:
              this.refused = !0, this.failed();
              break;
            case Nr:
              this.failedPolicies.add(this.policy), this.failed();
              break;
            case yr:
            case qr: {
              const Lr = rr === qr ? "sky" : "model";
              let tr = this.fallbackPolicies.get(Lr);
              tr || (tr = new Set, this.fallbackPolicies.set(Lr, tr)), tr.add(this.policy), this.playing && this.notifyFallback(Lr);
              break
            }
          }
        }
      }
      failed() {
        this.joined && !this.offInThisGame && (this.playing ? this.fail(Br) : this.failedWhileJoining = !0)
      }
      fail(rr) {
        this.leave(), this.deps.failInGame(rr)
      }
      notifyFallback(rr) {
        this.notified.has(rr) || (this.notified.add(rr), this.notify(Kr.f[rr].notice))
      }
      notify(rr, Lr) {
        const tr = this.game;
        this.deps.notify(rr, (() => tr === this.game && this.joined), Lr)
      }
      handOver() {
        var rr;
        const {
          core: Lr
        } = this.deps;
        null !== Lr && "active" === (null === (rr = this.loaded) || void 0 === rr ? void 0 : rr.status) && (Sr(Lr, {
          ...this.loaded.pack,
          policy: this.policy
        }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
      }
      handOverToPreviews(rr) {
        let {
          pack: Lr,
          harnessPolicy: tr
        } = rr;
        const {
          previews: pr
        } = this.deps;
        null !== pr && Sr(pr, {
          ...Lr,
          policy: null !== tr && void 0 !== tr ? tr : wr
        })
      }
      policyOf(rr) {
        return this.deps.policyOf(rr).catch((rr => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", rr), wr)))
      }
    }
    const jr = "wasmShaderPackNotice";

    function gr(rr, Lr, pr, Cr) {
      return Promise.resolve().then((() => tr(4180))).then((Lr => {
        let {
          noteShaderPackPresetRenderer: tr
        } = Lr;
        tr((() => Promise.resolve(null !== rr)))
      })).catch((rr => {
        Cr("the shader pack preset test could not load", rr)
      })), sr.l.subscribe(jr, (rr => {
        let {
          translationKey: Lr,
          stillCurrent: tr,
          reasonKey: pr
        } = rr;
        tr() && sr.l.qN("chat", (0, Kr.g)(Lr, pr))
      })), new xr({
        load: cr,
        policyOf: lr,
        core: rr,
        previews: Lr,
        noWebGpu: pr,
        notify: (rr, Lr, tr) => {
          const pr = {
            translationKey: rr,
            stillCurrent: Lr,
            reasonKey: tr
          };
          sr.l.qN(jr, pr, !0)
        },
        failInGame: rr => {
          sr.l.qN(Kr.d, rr)
        },
        warn: Cr
      })
    }
    async function cr() {
      const [{
        shaderPackPage: rr,
        harnessShaderPackMode: Lr
      }, {
        shaderPackTextures: pr
      }] = await Promise.all([Promise.resolve().then((() => tr(4158))), Promise.resolve().then((() => tr(4186)))]), sr = await rr.load();
      return "active" !== sr.status ? sr : {
        status: "active",
        pack: {
          variants: sr.pack.variants,
          layers: pr().layers,
          keepCircleShadows: sr.pack.keepCircleShadows
        },
        harnessPolicy: Lr()
      }
    }
    async function lr(rr) {
      var Lr;
      const [{
        shaderPackPage: pr,
        harnessShaderPackMode: sr
      }, {
        getShaderPackPolicy: Kr
      }] = await Promise.all([Promise.resolve().then((() => tr(4158))), tr.e(114).then((() => tr(52908)))]);
      return await pr.load(), null !== (Lr = sr()) && void 0 !== Lr ? Lr : Kr(rr)
    }
  },
  38473: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      e: () => er,
      g: () => kr,
      j: () => Sr,
      m: () => Rr,
      q: () => yr
    });
    var pr = tr(38138),
      sr = tr(38479);
    const Kr = "atlas:",
      Cr = 3e4;
    class br extends Error {
      constructor(rr, Lr) {
        super(`fetching ${rr} answered HTTP ${Lr}`), this.url = rr, this.status = Lr, this.name = "TerrainTextureFetchError"
      }
    }

    function kr(rr) {
      if (!rr.startsWith(Kr)) return null;
      const Lr = Number(rr.slice(Kr.length));
      return Number.isInteger(Lr) && Lr >= 0 ? Lr : null
    }
    async function Sr() {
      const rr = await tr.e(250).then((() => tr(36146)));
      return {
        atlasSheets: rr.blockAtlasUrls,
        texture: Lr => {
          var tr, pr, Kr;
          return null !== (tr = null !== (pr = null !== (Kr = rr.animatedBlockTextures[Lr]) && void 0 !== Kr ? Kr : rr.rotatedBlockTextures[Lr]) && void 0 !== pr ? pr : sr.b[Lr]) && void 0 !== tr ? tr : null
        }
      }
    }
    async function Rr(rr) {
      const Lr = new AbortController,
        tr = setTimeout((() => {
          Lr.abort(new DOMException(`${rr} took over ${Cr} ms`, "TimeoutError"))
        }), Cr);
      let pr;
      try {
        const tr = await fetch(rr, {
          signal: Lr.signal
        });
        if (!tr.ok) throw new br(rr, tr.status);
        pr = await tr.blob()
      } finally {
        clearTimeout(tr)
      }
      const sr = await createImageBitmap(pr, {
        premultiplyAlpha: "none",
        colorSpaceConversion: "none"
      });
      try {
        return yr(sr)
      } finally {
        sr.close()
      }
    }
    const Nr = 8192;

    function yr(rr) {
      const {
        width: Lr,
        height: tr
      } = rr, sr = Math.max(1, Math.min(tr, Nr)), Kr = (0, pr.g)(Lr, sr, {
        willReadFrequently: !0
      });
      if (!Kr) throw new Error("no 2D context to read the texture back");
      Kr.globalCompositeOperation = "copy";
      const Cr = new Uint8Array(Lr * tr * 4);
      for (let pr = 0; pr < tr; pr += sr) {
        const br = Math.min(sr, tr - pr);
        Kr.drawImage(rr, 0, pr, Lr, br, 0, 0, Lr, br), Cr.set(Kr.getImageData(0, 0, Lr, br).data, pr * Lr * 4)
      }
      return {
        width: Lr,
        height: tr,
        pixels: Cr
      }
    }
    async function qr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Rr;
      const pr = [],
        sr = await Promise.all(rr.map((async rr => {
          var sr, Cr;
          const br = null !== (sr = null === (Cr = Lr.decoded) || void 0 === Cr ? void 0 : Cr.call(Lr, rr)) && void 0 !== sr ? sr : null,
            Sr = null === br ? function(rr, Lr) {
              if (rr.startsWith(Kr)) {
                var tr;
                const pr = kr(rr);
                return null === pr ? null : null !== (tr = Lr.atlasSheets[pr]) && void 0 !== tr ? tr : null
              }
              return Lr.texture(rr)
            }(rr, Lr) : null,
            Rr = null !== br && void 0 !== br ? br : null === Sr ? null : tr(Sr);
          if (null === Rr) return pr.push({
            name: rr,
            url: Sr,
            error: new Error(`no URL for terrain texture ${rr}`)
          }), null;
          try {
            const Lr = await Rr;
            if (Lr.pixels.byteLength !== Lr.width * Lr.height * 4) throw new Error(`decoded ${Lr.pixels.byteLength} bytes for ${Lr.width}x${Lr.height} texels`);
            return {
              name: rr,
              texture: Lr
            }
          } catch (Nr) {
            return pr.push({
              name: rr,
              url: Sr,
              error: Nr
            }), null
          }
        }))),
        Cr = sr.filter((rr => null !== rr)),
        br = new Uint32Array(2 * Cr.length);
      Cr.forEach(((rr, Lr) => {
        let {
          texture: tr
        } = rr;
        br[2 * Lr] = tr.width, br[2 * Lr + 1] = tr.height
      }));
      return {
        handOver: {
          names: Cr.map((rr => {
            let {
              name: Lr
            } = rr;
            return Lr
          })),
          textures: Cr.map((rr => {
            let {
              texture: Lr
            } = rr;
            return Lr.pixels
          })),
          sizes: br
        },
        failures: pr
      }
    }
    const Br = [2e3, 1e4, 3e4, 6e4, 12e4];

    function ar() {}
    class er {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Br,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
        this.core = rr, this.retryMs = Lr, this.keepBelow = tr, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
      }
      async swap(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sr,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pr = ++this.started,
          sr = {
            decode: tr.decode,
            wholeAtlas: tr.wholeAtlas
          };
        return this.loadAndHandOver(Lr, sr, rr, (() => {
          var rr;
          return pr < this.landed || !1 === (null === (rr = tr.wanted) || void 0 === rr ? void 0 : rr.call(tr))
        }), {
          onTaken: (rr, tr) => {
            this.landed = pr, this.current = {
              mine: pr,
              sources: Lr,
              load: sr,
              eN: rr,
              failed: tr
            }
          }
        })
      }
      restore(rr) {
        var Lr;
        const tr = this.current;
        if (null === tr) return Promise.resolve(null);
        if ((null === (Lr = this.restoring) || void 0 === Lr ? void 0 : Lr.mine) === tr.mine) return this.restoring.done;
        const pr = {
          mine: tr.mine,
          done: this.restoreLanded(tr, rr).finally((() => {
            this.restoring === pr && (this.restoring = null)
          }))
        };
        return this.restoring = pr, pr.done
      }
      async restoreLanded(rr, Lr) {
        const tr = () => this.landed !== rr.mine,
          {
            eN: pr
          } = rr;
        if (null !== pr) return this.stopped() ? null : this.core.setTerrainTextures(pr.names, pr.textures, pr.sizes);
        let sr = Lr;
        for (let Kr = 0;; Kr++) {
          const Lr = this.retryMs.at(Kr),
            pr = {
              allOrNothingExcept: void 0 === Lr ? void 0 : rr.failed
            },
            Cr = await this.loadAndHandOver(rr.sources, rr.load, sr, tr, pr);
          if (!1 !== Cr || void 0 === Lr || this.stopped()) return Cr;
          if (sr = ar, await new Promise((rr => {
              setTimeout(rr, Lr)
            })), tr()) return null
        }
      }
      stopped() {
        return !0 === this.core.isStopped
      }
      async loadAndHandOver(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
        if (this.stopped()) return null;
        const Kr = this.core.terrainTextureNames();
        var Cr;
        if (0 === Kr.length) return null === (Cr = sr.onTaken) || void 0 === Cr || Cr.call(sr, null, new Set), !0;
        let br, Sr;
        try {
          br = await rr(), Sr = await qr(Kr, br, Lr.decode)
        } catch (er) {
          return pr() ? null : (tr({
            name: null,
            url: null,
            error: er
          }), !1)
        }
        if (pr() || this.stopped()) return null;
        for (const kr of Sr.failures) tr(kr);
        const Rr = sr.allOrNothingExcept;
        if (void 0 !== Rr && Sr.failures.some((rr => {
            let {
              name: Lr
            } = rr;
            return null === Lr || !Rr.has(Lr)
          })) || !0 === Lr.wholeAtlas && Sr.failures.some((rr => {
            let {
              name: Lr
            } = rr;
            return null === Lr || null !== kr(Lr)
          }))) return !1;
        const {
          handOver: Nr
        } = Sr, yr = function(rr) {
          return rr.textures.reduce(((rr, Lr) => rr + Lr.byteLength), 0)
        }(Nr) < this.keepBelow, Br = this.core.setTerrainTextures(Nr.names, Nr.textures, Nr.sizes, yr ? void 0 : () => {
          !async function(rr, Lr) {
            await Lr;
            for (const {
                buffer: pr
              }
              of rr) {
              const rr = pr;
              var tr;
              if (!rr.detached) null === (tr = rr.transfer) || void 0 === tr || tr.call(rr, 0)
            }
          }(Nr.textures, br.heldUntil)
        });
        if (Br) {
          var ar;
          const rr = new Set(Sr.failures.flatMap((rr => {
            let {
              name: Lr
            } = rr;
            return null === Lr ? [] : [Lr]
          })));
          null === (ar = sr.onTaken) || void 0 === ar || ar.call(sr, yr ? Nr : null, rr)
        }
        return Br
      }
    }
  },
  35879: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      d: () => Nr,
      f: () => Rr
    });
    var pr = tr(278),
      sr = tr(107),
      Kr = tr(142),
      Cr = tr(137),
      br = tr(684);
    const kr = new Set(["mali_bifrost"]);

    function Sr() {
      if (br.h) return;
      const rr = (0, sr.pageOperatingSystem)();
      if ("android" !== rr && "windows" !== rr || (0, br.e)("webgl_default")) return;
      if ("windows" === rr) return rr => "qualcomm" === (0, sr.normaliseGpuVendor)((0, Cr.d)(rr).vendor);
      const Lr = (0, Kr.p)(),
        tr = null === Lr ? (0, pr.l)() : (0, pr.g)(Lr.vendor, Lr.renderer);
      return null !== tr && kr.has(tr) ? rr => (0, pr.i)((0, Cr.d)(rr).vendor, tr) : void 0
    }

    function Rr(rr, Lr) {
      return rr ? () => !0 : Lr()
    }
    async function Nr(rr) {
      try {
        const Lr = Rr(rr, Sr),
          tr = navigator.gpu;
        if (void 0 === Lr || void 0 === tr) return !1;
        const pr = await (0, Cr.q)(tr, {
          seed: !1,
          compatibility: Lr
        });
        return "string" !== typeof pr && pr.compatibility && !(0, Cr.k)(pr.adapter)
      } catch (Lr) {
        return console.error("WebGPU compatibility-mode adapter request failed.", Lr), !1
      }
    }
  },
  38367: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr,
      f: () => Sr
    });
    var pr = tr(107),
      sr = tr(5502);
    const Kr = "webgpuPipeline";

    function Cr(rr) {
      return rr.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
    }
    let br = null;

    function kr() {
      if (null === br) try {
        rr = (0, pr.getBrowserName)(), Lr = (0, pr.getBrowserVersion)(), tr = (0, pr.getOperatingSystem)(), sr = (0, pr.getOperatingSystemVersion)(), br = `${rr.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Lr?"unknown":Cr(Lr)}-${tr}${void 0===sr?"":`_${Cr(sr)}`}`
      } catch (Kr) {
        console.warn("The user agent couldn't be read for its browser code", Kr), br = "unknown"
      }
      var rr, Lr, tr, sr;
      return br
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
      const Lr = `WGPU-${kr()}`,
        pr = (rr, pr) => {
          const {
            reason: Cr,
            message: br
          } = pr, kr = String(br);
          if ((0, sr.w)(Cr, kr)) return;
          const Sr = {
            pipeline: null !== rr && void 0 !== rr ? rr : "",
            reason: String(Cr),
            browserMessage: kr
          };
          Promise.resolve().then((() => tr(38343))).then((rr => {
            let {
              reportCrash: tr
            } = rr;
            tr({
              kind: "coreError",
              code: Lr,
              site: Kr,
              fatal: !1,
              message: `${Sr.pipeline} ${Sr.reason}: ${Sr.browserMessage}`,
              details: Sr,
              error: pr
            })
          })).catch((rr => {
            console.warn("A rejected WebGPU pipeline compile couldn't be reported", rr)
          }))
        },
        Cr = rr.createRenderPipelineAsync;
      rr.createRenderPipelineAsync = function(rr) {
        return Cr.call(this, rr).catch((Lr => {
          throw pr(rr.label, Lr), Lr
        }))
      };
      const br = rr.createComputePipelineAsync;
      rr.createComputePipelineAsync = function(rr) {
        return br.call(this, rr).catch((Lr => {
          throw pr(rr.label, Lr), Lr
        }))
      }
    }
  },
  38294: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      h: () => kr
    });
    var pr = tr(142);
    let sr = !1;

    function Kr() {
      let rr = null;
      try {
        return rr = document.createElement("canvas").getContext("webgl2"), null !== rr
      } catch {
        return !1
      } finally {
        try {
          var Lr, tr;
          null === (Lr = rr) || void 0 === Lr || null === (tr = Lr.getExtension("WEBGL_lose_context")) || void 0 === tr || tr.loseContext()
        } catch {}
      }
    }

    function Cr() {
      "hidden" === document.visibilityState && (sr = !1, document.removeEventListener("visibilitychange", Cr))
    }

    function br() {
      sr || "visible" !== document.visibilityState || !(0, pr.s)() && !Kr() || (sr = !0, document.addEventListener("visibilitychange", Cr))
    }

    function kr() {
      return sr || Kr()
    }
  },
  7922: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Hr,
      c: () => Er,
      f: () => lr,
      i: () => cr
    });
    var pr = tr(7927);
    const sr = 8,
      Kr = 3,
      Cr = 1,
      br = 2,
      kr = 4,
      Sr = 8,
      Rr = 16,
      Nr = 32,
      yr = 64,
      qr = 128,
      Br = 256,
      ar = 512,
      er = 1024,
      Zr = 2048,
      vr = 16384,
      wr = 32768,
      xr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", pr.k, pr.i];

    function jr(rr) {
      if (!rr) return 0;
      const Lr = xr.indexOf(rr);
      if (Lr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
      return Lr
    }

    function gr(rr) {
      if (0 === rr) return null;
      const Lr = xr[rr];
      if (void 0 === Lr) throw new Error(`${rr} is not a shader pack hook function id`);
      return Lr
    }

    function cr(rr) {
      const Lr = pr.c.length;
      return {
        strict: rr >= Lr,
        program: pr.c[rr % Lr]
      }
    }

    function lr(rr) {
      return Number(rr.strict) * pr.c.length + pr.c.indexOf(rr.program)
    }

    function fr(rr) {
      return "" === rr ? [] : rr.split(" ")
    }

    function ur(rr) {
      if (null === rr) return 0;
      if (rr === pr.k) return Br;
      if (rr === pr.i) return ar;
      throw new Error(`"${rr}" is not what bloxdSky calls`)
    }

    function Hr(rr) {
      const Lr = {
        variantFlags: new Uint16Array(sr),
        hooks: new Uint8Array(sr * Kr),
        moduleCodes: Array(sr).fill(""),
        reads: Array(2 * sr).fill("")
      };
      for (const tr of rr) {
        const rr = lr(tr.key),
          pr = (rr, Lr) => null === tr.hooks.surface || tr.reads.fragment.includes(rr) ? 0 : Lr;
        Lr.variantFlags[rr] = (tr.sceneDepth ? Cr : 0) | (tr.movesVertices ? br : 0) | (tr.sunShadow ? kr : 0) | (tr.airShadow ? Sr : 0) | (tr.discards ? Rr : 0) | pr("localPosition", Nr) | pr("enchantSpeed", yr) | pr("enchantTier", qr) | ur(tr.sky) | (tr.noise ? er : 0) | (tr.stars ? Zr : 0) | (tr.texel ? vr : 0) | (tr.skyCells ? wr : 0), Lr.hooks[rr * Kr] = jr(tr.hooks.vertex), Lr.hooks[rr * Kr + 1] = jr(tr.hooks.surface), Lr.hooks[rr * Kr + 2] = jr(tr.hooks.light), Lr.moduleCodes[rr] = tr.moduleCode, Lr.reads[2 * rr] = tr.reads.vertex.join(" "), Lr.reads[2 * rr + 1] = tr.reads.fragment.join(" ")
      }
      return Lr
    }

    function Er(rr) {
      const {
        hooks: Lr,
        moduleCodes: tr,
        reads: sr
      } = rr;
      return Array.from(rr.variantFlags, ((rr, Nr) => {
        const yr = Nr * Kr;
        return {
          key: cr(Nr),
          hooks: {
            vertex: gr(Lr[yr]),
            surface: gr(Lr[yr + 1]),
            light: gr(Lr[yr + 2])
          },
          moduleCode: tr[Nr],
          sceneDepth: 0 !== (rr & Cr),
          sunShadow: 0 !== (rr & kr),
          airShadow: 0 !== (rr & Sr),
          movesVertices: 0 !== (rr & br),
          discards: 0 !== (rr & Rr),
          sky: 0 !== (rr & Br) ? pr.k : 0 !== (rr & ar) ? pr.i : null,
          noise: 0 !== (rr & er),
          stars: 0 !== (rr & Zr),
          texel: 0 !== (rr & vr),
          skyCells: 0 !== (rr & wr),
          skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(tr[Nr]),
          reads: {
            vertex: fr(sr[2 * Nr]),
            fragment: fr(sr[2 * Nr + 1])
          }
        }
      }))
    }
  },
  38449: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => kr,
      E: () => Cr,
      G: () => wr,
      H: () => er,
      J: () => Zr,
      L: () => vr,
      c: () => sr,
      f: () => pr,
      h: () => ar,
      k: () => qr,
      l: () => xr,
      o: () => Rr,
      p: () => Nr,
      r: () => Kr,
      s: () => Sr,
      w: () => br
    });
    const pr = 3,
      sr = 0,
      Kr = 1,
      Cr = 2,
      br = {
        uniform: 3,
        qq: 4,
        special: 5,
        volume: 6,
        sampler: 7,
        entities: 8,
        entityGrids: 9
      },
      kr = 10,
      Sr = {
        uniform: 11,
        cube: 12,
        sampler: 13,
        lookup: 22,
        lookupSampler: 23
      },
      Rr = {
        texture: 14,
        sampler: 15
      },
      Nr = 256,
      yr = "BloxdPackInputs",
      qr = "bloxdPackInputs",
      Br = [{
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
      ar = 80;

    function er() {
      const rr = Br.map((rr => {
          let {
            name: Lr,
            type: tr
          } = rr;
          return `    ${Lr}: ${tr},\n`
        })).join(""),
        Lr = `@group(${pr})`,
        tr = Rr;
      return `struct ${yr} {\n${rr}}\n${Lr} @binding(${sr}) var<uniform> ${qr}: ${yr};\n${Lr} @binding(${tr.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Lr} @binding(${tr.sampler}) var bloxdNoiseSampler: sampler;\n`
    }

    function Zr() {
      const rr = new Uint8Array(Nr * Nr * 4);
      for (let Lr = 0; Lr < rr.length; Lr++) {
        let tr = Lr ^ Lr >>> 16;
        tr = Math.imul(tr, 2146121005), tr ^= tr >>> 15, tr = Math.imul(tr, 2221713035), rr[Lr] = (tr ^ tr >>> 16) >>> 24
      }
      return rr
    }

    function vr(rr, Lr) {
      const tr = new DataView(rr, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ar),
        [pr, sr, Kr, Cr, br, kr] = Br;
      tr.setFloat32(pr.offset, Lr.seconds, !0), tr.setUint32(sr.offset, Lr.lit ? 1 : 0, !0);
      for (let Sr = 0; Sr < 3; Sr++) tr.setInt32(Kr.offset + 4 * Sr, Lr.renderOffset[Sr], !0), tr.setFloat32(Cr.offset + 4 * Sr, Lr.sunDirection[Sr], !0), tr.setFloat32(br.offset + 4 * Sr, Lr.eyePosition[Sr], !0), tr.setFloat32(kr.offset + 4 * Sr, Lr.shadowDirection[Sr], !0)
    }

    function wr(rr) {
      const Lr = new Uint32Array(Math.max(1, rr.length));
      return rr.forEach(((rr, tr) => {
        let {
          id: pr,
          rotation: sr
        } = rr;
        Lr[tr] = 65535 & pr | (3 & sr) << 16
      })), Lr
    }
    const xr = {
      off: 0,
      strict: 1,
      allow: 2
    }
  },
  7927: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => pr,
      e: () => Kr,
      i: () => Cr,
      k: () => sr,
      o: () => Sr,
      q: () => Rr,
      r: () => br,
      s: () => kr
    });
    const pr = ["terrain", "liquid", "model", "sky"],
      sr = "bloxdSkyLight",
      Kr = "bloxdSky",
      Cr = "bloxdDefaultSkyLight";

    function br() {
      const rr = [];
      for (const Lr of [!1, !0])
        for (const tr of pr) rr.push({
          strict: Lr,
          program: tr
        });
      return rr
    }

    function kr(rr) {
      return `${rr.strict?"strict":"allow"}.${rr.program}`
    }

    function Sr(rr) {
      return !rr.hooks.vertex && !rr.hooks.surface && !rr.hooks.light
    }

    function Rr(rr, Lr) {
      return "off" !== Lr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Lr) && !Sr(rr))))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);