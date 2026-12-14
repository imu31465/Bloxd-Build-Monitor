export const id = 271;
export const ids = [271];
export const modules = {
  40790: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp,
      f: () => Tp
    });
    const Zp = "renderer",
      Tp = "bloxdRenderer"
  },
  40781: (pp, op, gp) => {
    gp.d(op, {
      A: () => to,
      Ab: () => To,
      C: () => Po,
      Db: () => Qo,
      E: () => Ho,
      Gb: () => Ro,
      H: () => ho,
      Ib: () => Yp,
      Kb: () => xp,
      L: () => Eo,
      M: () => pg,
      N: () => Ao,
      P: () => ro,
      S: () => jo,
      T: () => Io,
      W: () => ko,
      X: () => Jo,
      _: () => yo,
      ab: () => no,
      bb: () => Xo,
      cb: () => eo,
      db: () => mo,
      e: () => fo,
      fb: () => Mo,
      hb: () => so,
      i: () => og,
      j: () => Bo,
      jb: () => Wo,
      m: () => So,
      mb: () => co,
      ob: () => Hp,
      p: () => vo,
      sb: () => uo,
      t: () => xo,
      u: () => Oo,
      w: () => zo,
      wb: () => po
    });
    var Zp = gp(1001),
      Tp = gp(432),
      zp = gp(973),
      Op = gp(976),
      Dp = gp(18),
      ap = gp(1735),
      Bp = gp(1689),
      Ip = gp(6625),
      lp = gp(40790),
      bp = gp(5614),
      jp = gp(106),
      qp = gp(988),
      Cp = gp(848),
      ip = gp(1068),
      Up = gp(33),
      rp = gp(1064),
      dp = gp(834),
      Vp = gp(5632),
      vp = gp(1102),
      Sp = gp(1125),
      Rp = gp(1043),
      Fp = gp(1050),
      Ap = gp(843),
      yp = gp(839),
      sp = gp(7419),
      Jp = gp(40792),
      Lp = gp(1190),
      kp = gp(40797),
      Mp = gp(40802),
      np = gp(40811),
      Xp = gp(40816),
      mp = gp(38069),
      Wp = gp(40823),
      cp = gp(40828);
    const Gp = "bloxd-webgpuOffAfterLoss",
      wp = "context:webgl",
      Pp = "probe:threw";

    function Hp(pp) {
      return pp.includes("Web page caused context loss and was blocked")
    }

    function Yp() {
      const pp = document.createElement("canvas");
      let op = "";
      pp.addEventListener("webglcontextcreationerror", (pp => {
        op = pp.statusMessage
      }));
      try {
        var gp, Zp;
        null === (gp = pp.getContext("webgl")) || void 0 === gp || null === (Zp = gp.getExtension("WEBGL_lose_context")) || void 0 === Zp || Zp.loseContext()
      } catch (Tp) {
        return String(Tp)
      }
      return op
    }

    function xp(pp) {
      let op;
      try {
        op = pp.getContext("webgl", {
          powerPreference: Ap.d
        })
      } catch {
        op = null
      }
      if (null === op) return null;
      let gp = null;
      try {
        const pp = op.getParameter(op.MAX_TEXTURE_SIZE);
        gp = "number" === typeof pp && pp > 0 ? pp : null
      } catch {
        gp = null
      }
      try {
        var Zp;
        null === (Zp = op.getExtension("WEBGL_lose_context")) || void 0 === Zp || Zp.loseContext()
      } catch {}
      return gp
    }
    const Qp = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Ep = "mali_valhall",
      hp = "mali_bifrost",
      tp = "adreno_6",
      ep = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const fp = new Set(["nvidia_pre_turing"]),
      Kp = new Set(["intel_gen7_8"]),
      Np = new Set(["intel_gen11"]);

    function po(pp, op) {
      return Kp.has(op) || "chrome_os" === pp && Np.has(op)
    }
    const oo = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const go = 2,
      Zo = new Set(["powervr_rogue"]);

    function To(pp, op) {
      if ("chrome_os" !== pp) return !1;
      const gp = op();
      return null !== gp && Zo.has((0, Op.p)(gp.vendor, gp.renderer))
    }

    function zo(pp) {
      return fp.has(pp)
    }

    function Oo(pp, op, gp) {
      if ("android_qualcomm" === pp && op === tp && "mobileAndroid" === gp) return "adreno6_webgl2";
      if (!Qp.has(pp)) return null;
      if ("android_arm" === pp && op === hp) return "bifrost_webgl2";
      if ("chromeos_intel" === pp && "intel_gen9" !== op) return "cros_intel_webgl2";
      const Zp = "windows_intel_low" === pp ? ep.get(op) : void 0;
      return void 0 !== Zp ? Zp : "android_arm" === pp && op === Ep && "mobileAndroid" !== gp ? "webgpu_default" : "webgl_default"
    }

    function Do(pp) {
      return Co((() => {
        var op, gp, Zp, Tp;
        const Dp = null !== (op = null === (gp = pp.info) || void 0 === gp ? void 0 : gp.vendor) && void 0 !== op ? op : "";
        return "windows" === (0, jp.getOperatingSystem)() && "" !== Dp && "intel" !== (0, jp.normaliseGpuVendor)(Dp) ? null : ((0, jp.seedGpuVendor)(Dp), (0, Sp.h)() ? "webgl_default" : Oo((0, zp.m)(), function(pp, op, gp) {
          return gp !== hp || "" !== pp && !(0, Op.t)(pp, hp) ? (0, Op.l)(pp, op) : hp
        }(Dp, null !== (Zp = null === (Tp = pp.info) || void 0 === Tp ? void 0 : Tp.architecture) && void 0 !== Zp ? Zp : "", (0, Op.u)()), Cp.siteUsed))
      }))
    }

    function ao(pp) {
      return Co((() => {
        var op;
        const gp = function(pp, op, gp) {
          const Zp = op.architecture.toLowerCase(),
            Tp = pp => "" === Zp || pp.includes(Zp);
          if ("windows" !== pp || "amd" !== (0, jp.normaliseGpuVendor)(op.vendor) || ![...oo.values()].some(Tp)) return !1;
          const Op = gp(),
            Dp = null === Op ? void 0 : (0, zp.r)(Op.renderer),
            ap = void 0 === Dp ? void 0 : oo.get(Dp);
          return void 0 !== ap && Tp(ap)
        }(null !== (op = (0, jp.pageOperatingSystem)()) && void 0 !== op ? op : "other", pp, (() => {
          var pp;
          return null !== (pp = (0, Ap.n)()) && void 0 !== pp ? pp : (0, Ap.E)()
        }));
        if (!gp) return null;
        const Tp = qp.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Tp && Zp.mb.has(Tp) ? "vega_webgl2" : Tp
      }))
    }

    function Bo() {
      var pp;
      return {
        gpu: null !== (pp = navigator.gpu) && void 0 !== pp ? pp : null,
        webgl2: Wp.f,
        webgl1: () => function(pp) {
          let op, gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jp.c;
          try {
            op = pp.getContext("webgl")
          } catch {
            op = null
          }
          if (null === op) return [wp];
          const Zp = [];
          try {
            for (const Tp of gp.extensions) null === op.getExtension(Tp) && Zp.push(Tp);
            for (const [Tp, zp] of Object.entries(gp.limits)) {
              const pp = op[Tp],
                gp = "number" === typeof pp ? op.getParameter(pp) : null;
              ("number" !== typeof gp || gp < zp) && Zp.push(`limit:${Tp}`)
            }
            const pp = op.getShaderPrecisionFormat(op.VERTEX_SHADER, op.HIGH_FLOAT);
            (null === pp || pp.precision < gp.vertexHighFloatBits) && Zp.push("precision:vertex_high_float")
          } catch {
            Zp.push(Pp)
          }
          try {
            var Tp;
            null === (Tp = op.getExtension("WEBGL_lose_context")) || void 0 === Tp || Tp.loseContext()
          } catch {}
          return Zp
        }(document.createElement("canvas")),
        webgl1First: () => io((() => To((0, jp.getOperatingSystem)(), Ap.E))),
        offAfterLoss: pp => io((() => pp ? (0, rp.S)() : Dp.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: Fp.e,
        firefox148: Rp.e,
        oldIntelDriver: pp => io((() => (0, dp.g)(pp))),
        intelGen9: pp => io((() => (0, dp.s)(pp))),
        storeIntelGen9Verdict: pp => {
          Up.j.setItem(dp.K, pp)
        },
        gpuClassWebGlArm: Do,
        storeGpuClassVerdict: pp => {
          Up.j.setItem(dp.J, pp)
        },
        gpuClassOnWebGl: pp => (0, vp.e)(pp),
        webGlDefaultFamily: pp => {
          var op;
          const gp = (0, Op.l)(pp.vendor, pp.architecture);
          return po(null !== (op = (0, jp.pageOperatingSystem)()) && void 0 !== op ? op : "other", gp) || "vega_webgl2" === ao(pp)
        },
        storeWebGlDefaultFamilyVerdict: pp => {
          Up.j.setItem(dp.Q, pp);
          const op = io((() => {
            if ("chrome_os" !== (0, jp.pageOperatingSystem)()) return !1;
            const op = Up.j.getItem(dp.J),
              gp = (0, Ap.m)();
            return (0, Vp.i)({
              gpuClass: (0, zp.m)(),
              webGpuSettingOn: !0 === Up.j.getItem(Tp.mc),
              classVerdict: op,
              classVerdictOnWebGl: (0, vp.e)(op),
              familyVerdictOnWebGl: pp,
              adapterFamily: null === gp ? null : (0, Op.l)(gp.vendor, gp.architecture)
            })
          }));
          (0, Vp.k)(op)
        },
        vegaWebGpuArm: ao,
        override: () => {
          var pp, op;
          const gp = qo();
          return bo ??= null !== (pp = null === gp || void 0 === gp ? void 0 : gp.from) && void 0 !== pp ? pp : null, null !== (op = null === gp || void 0 === gp ? void 0 : gp.asked) && void 0 !== op ? op : null
        },
        claimed: () => {
          const pp = Uo((0, Bp.g)());
          return "webgpu" === pp && (0, Sp.h)() ? null : pp
        },
        webGpuSetting: () => {
          if ((0, Sp.h)()) return null;
          const pp = Up.j.getItem(Tp.mc);
          return "boolean" === typeof pp ? pp : null
        },
        heldBack: () => vp.g,
        storeHoldbackSpared: pp => {
          Up.j.setItem(dp.E, pp)
        },
        intelGen9OnWebGl: () => vp.j,
        jb: () => io((() => (0, bp.d)(jp.featureFlags.settings.canUseShaderPacks))),
        windows: () => io((() => "windows" === (0, jp.getOperatingSystem)())),
        defaultCompatibility: mp.b
      }
    }

    function Io() {
      var pp, op;
      return null !== (pp = null === (op = qo(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === op ? void 0 : op.asked) && void 0 !== pp ? pp : null
    }
    let bo = null;

    function jo() {
      return bo
    }

    function qo() {
      let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, ap.o)("render") && "webgl1" === (0, ap.n)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const op = [
        ["url", () => new URLSearchParams(window.location.search).get(lp.c)],
        ["key", () => Up.j.getItem(lp.f)],
        ["legacy", () => {
          const op = localStorage.getItem(Gp);
          return null !== op && pp && localStorage.removeItem(Gp), "1" === op ? "webgl2" : null
        }]
      ];
      for (const [gp, Zp] of op) {
        let pp = null;
        try {
          pp = Uo(Zp())
        } catch {}
        if (null !== pp) return {
          asked: pp,
          from: gp
        }
      }
      return null
    }

    function Co(pp) {
      try {
        return pp()
      } catch {
        return null
      }
    }

    function io(pp) {
      try {
        return pp()
      } catch {
        return !1
      }
    }

    function Uo(pp) {
      return "lite" === pp ? "webgpu" : "webgl2" === pp || "babylon" === pp ? "webgl" : null
    }

    function ro(pp) {
      return "none" === pp || "compatibility_mode" === pp
    }
    async function Vo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bo();
      const op = await async function(pp) {
        var op, gp, Zp;
        const Tp = Ro(pp),
          {
            source: zp
          } = Tp,
          Dp = !Tp.asked,
          ap = "gpu" in Tp && Tp.heldBack,
          Bp = function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return ap && !ro(pp) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: zp
            } : {
              reason: pp,
              adapter: op,
              source: zp
            }
          };
        if (!("gpu" in Tp)) return Bp(Tp.refused);
        let Ip;
        try {
          Ip = await (0, Lp.m)((0, yp.i)(Tp.gpu, {
            compatibility: So(pp, Tp)
          }), Ko, `requestAdapter didn't settle in ${Ko/1e3} s`)
        } catch {
          return Bp("adapter_error")
        }
        if ("string" === typeof Ip) return Bp(Ip);
        const {
          adapter: lp,
          compatibility: bp
        } = Ip, jp = (0, yp.b)(lp);
        if ((0, yp.e)(lp)) return Bp("software_adapter", jp);
        const qp = pp.windows() && zo((0, Op.l)(jp.vendor, jp.architecture));
        if (pp.storeHoldbackSpared(qp), ap && !qp) return Bp("webgl_holdback");
        const Cp = pp.intelGen9(lp);
        pp.storeIntelGen9Verdict(Cp);
        const ip = Cp ? null : pp.gpuClassWebGlArm(lp);
        pp.storeGpuClassVerdict(null !== ip && void 0 !== ip && ip);
        const Up = pp.webGlDefaultFamily(jp);
        if (pp.storeWebGlDefaultFamilyVerdict(Up), Dp && pp.oldIntelDriver(lp)) return Bp("old_intel_driver", jp);
        const rp = Bp(null !== (op = vo(zp, {
            intelGen9: Cp,
            webGlArm: ip,
            webGlDefaultFamily: Up
          }, pp)) && void 0 !== op ? op : bp ? "compatibility_mode" : "none", jp),
          dp = ro(rp.reason) && null !== (gp = null === (Zp = pp.vegaWebGpuArm) || void 0 === Zp ? void 0 : Zp.call(pp, jp)) && void 0 !== gp ? gp : null;
        return null === dp || "vega_webgl2" === dp ? rp : {
          ...rp,
          vegaArm: dp
        }
      }(pp);
      if (ro(op.reason)) return {
        backend: "webgpu",
        ...op
      };
      const gp = "webgl1" === pp.override(),
        Zp = "not_requested" === op.reason && ("override" === op.source || "claim" === op.source),
        Tp = !gp && !Zp && pp.webgl1First();
      if (!gp && !Tp && pp.webgl2()) return {
        backend: "webgl",
        ...op
      };
      const zp = pp.webgl1();
      return 0 === zp.length ? {
        backend: "webgl1",
        ...op
      } : Tp && pp.webgl2() ? {
        backend: "webgl",
        ...op
      } : {
        missing: zp
      }
    }

    function vo(pp, op, gp) {
      let {
        intelGen9: Zp,
        webGlArm: Tp,
        webGlDefaultFamily: zp
      } = op;
      return "default" !== pp ? null : Zp && gp.intelGen9OnWebGl() ? "intel_gen9" : null !== Tp && gp.gpuClassOnWebGl(Tp) ? "gpu_class_webgl" : zp ? "gpu_wasm_arm" : null
    }

    function So(pp, op) {
      let {
        source: gp
      } = op;
      return "pack" === gp || "claim" === gp ? void 0 : (0, mp.e)(gp, pp.defaultCompatibility)
    }

    function Ro(pp) {
      const op = pp.override(),
        gp = pp.webGpuSetting(),
        Zp = null === op && !0 !== gp && pp.jb(),
        Tp = null !== op || null !== gp || Zp ? null : pp.claimed(),
        zp = null !== op ? "override" : !0 === gp ? "setting" : Zp ? "pack" : !1 === gp ? "setting" : null !== Tp ? "claim" : "default",
        Op = function(pp) {
          return "override" === pp || "setting" === pp
        }(zp);
      if ("webgl" === op || "webgl1" === op || "webgl" === Tp || "setting" === zp && !1 === gp) return {
        source: zp,
        asked: Op,
        refused: "not_requested"
      };
      if (!pp.gpu) return {
        source: zp,
        asked: Op,
        refused: "no_webgpu_api"
      };
      const Dp = "default" === zp && pp.heldBack();
      if (Dp && !pp.windows()) return {
        source: zp,
        asked: Op,
        refused: "webgl_holdback"
      };
      const ap = Op ? null : function(pp, op) {
        if (pp.offAfterLoss(op)) return "off_after_loss";
        if (pp.fewWasmMemories()) return "few_wasm_memories";
        return pp.firefox148() ? "firefox_148" : null
      }(pp, "pack" === zp);
      return null !== ap ? {
        source: zp,
        asked: Op,
        refused: Dp ? "webgl_holdback" : ap
      } : {
        source: zp,
        asked: Op,
        heldBack: Dp,
        gpu: pp.gpu
      }
    }
    let Fo = !1;
    async function Ao(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bo();
      if (null === pp) return null;
      const gp = await Vo(op);
      return Fo = !("missing" in gp) && "webgpu" === gp.backend && "claim" === gp.source, "missing" in gp ? gp : {
        ...gp,
        load: pp[gp.backend]
      }
    }
    async function yo(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bo().gpu,
        Zp = arguments.length > 3 ? arguments[3] : void 0;
      if ("webgpu" !== pp.backend) return !1;
      const Tp = wo(pp, op, "indirectDraws", "off", "on");
      if (null !== Tp) return Tp;
      if ("vega_webgpu_no_indirect" === pp.vegaArm) return !0;
      if (null !== pp.adapter && (0, dp.w)(pp.adapter, Zp)) return !0;
      if (null === gp) return !1;
      try {
        var zp;
        const pp = await (0, Lp.m)(gp.requestAdapter({
          powerPreference: "low-power"
        }).then((async pp => (null !== pp && await (0, yp.d)(pp), pp))), Ko, `the low-power requestAdapter didn't settle in ${Ko/1e3} s`);
        return (0, dp.w)(null !== (zp = null === pp || void 0 === pp ? void 0 : pp.info) && void 0 !== zp ? zp : {}, Zp)
      } catch (Op) {
        return Op instanceof Lp.f
      }
    }

    function so(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jp.pageOperatingSystem)();
      if ("webgpu" !== pp.backend) return !1;
      const Tp = wo(pp, op, "terrainFetch", "texture", "storage");
      return null !== Tp ? Tp : null !== pp.adapter && ((0, dp.m)(pp.adapter, gp) || (0, dp.l)(pp.adapter, Zp))
    }

    function Jo(pp, op) {
      if ("webgpu" !== pp.backend) return !1;
      const gp = wo(pp, op, "skyOrder", "early", "last");
      return null !== gp ? gp : null !== pp.adapter && (0, Op.l)(pp.adapter.vendor, pp.adapter.architecture) === Ep
    }
    const Lo = new Set(["android", "chrome_os", "linux"]);

    function ko(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jp.pageOperatingSystem)();
      if ("webgpu" !== pp.backend) return !1;
      const Zp = wo(pp, op, "uploadCopies", "off", "on");
      return null !== Zp ? Zp : !("compatibility_mode" !== pp.reason || null === gp || !Lo.has(gp)) || null !== pp.adapter && "powervr_rogue" === (0, Op.l)(pp.adapter.vendor, pp.adapter.architecture)
    }

    function Mo(pp, op, gp) {
      if ("webgpu" !== pp.backend) return !1;
      const Zp = wo(pp, op, "sceneDepth", "off", "on");
      return null !== Zp ? Zp : null !== pp.adapter && (0, dp.o)(pp.adapter, gp)
    }

    function no(pp, op) {
      return "webgl" === pp.backend ? wo(pp, op, "instancedTerrain", "1", "0") : null
    }

    function Xo(pp, op) {
      return "webgl" === pp.backend ? wo(pp, op, "lifeformFold", "1", "0") : null
    }

    function mo(pp, op) {
      if ("webgl" === pp.backend) {
        const gp = !0 === wo(pp, op, "glFenceTrim", "on", "off"),
          Zp = !0 === wo(pp, op, "constantArrays", "on", "off");
        return (gp ? Xp.g : 0) | (Zp ? Xp.d : 0)
      }
      if ("webgpu" === pp.backend) {
        return (!0 === wo(pp, op, "gpuWorkDoneTrim", "on", "off") ? Xp.k : 0) | ("vega_webgpu_pacing" === pp.vegaArm ? Xp.l : 0)
      }
      return 0
    }

    function Wo(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jp.pageOperatingSystem)();
      if ("webgl" !== pp.backend) return 0;
      const Zp = wo(pp, op, "vaoPool", "1", "0");
      if (!(null !== Zp && void 0 !== Zp ? Zp : "ios" === gp)) return 0;
      const Tp = !0 === wo(pp, op, "vaoPoolSize", "256", "64");
      return Xp.p | (Tp ? Xp.m : 0)
    }

    function co(pp, op) {
      return "webgpu" !== pp.backend || op && (null === pp.adapter || !(0, rp.T)(pp.adapter))
    }

    function Go(pp, op, gp, Zp) {
      const Tp = new URLSearchParams(op).get(gp),
        zp = null !== Tp && void 0 !== Tp ? Tp : null === pp ? null : (0, Bp.d)(gp);
      return null !== zp && Zp(zp) ? (Fo ||= null === Tp && "webgpu" === (null === pp || void 0 === pp ? void 0 : pp.backend), zp) : null
    }

    function wo(pp, op, gp, Zp, Tp) {
      const zp = Go(pp, op, gp, (pp => pp === Zp || pp === Tp));
      return null === zp ? null : zp === Zp
    }

    function Po(pp) {
      return null !== pp && "missing" in pp
    }

    function Ho(pp) {
      return 1 === pp.missing.length && pp.missing[0] === wp
    }

    function uo(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Qo(),
        gp = arguments.length > 2 ? arguments[2] : void 0;
      return op ? function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp.b,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Zp = "start_failed" === pp || "pipeline_failed" === pp,
            Tp = (0, cp.k)(pp, gp),
            zp = op.turnOffWebGpuAfterDeviceLoss(Zp ? "visible" : (0, rp.p)((0, ip.f)()), Zp, Tp);
          return Fo && (0, Bp.s)("webgpuLoss"), op.isWebGpuOffAfterLoss() && "webgpu" === Uo(Up.j.getItem(lp.f)) && Up.j.removeItem(lp.f), (0, ap.o)("webgpuloss") && (0, Ip.d)((op => {
            var gp;
            op.noteWebGpuLoss("wasm", zp ? pp : `${pp}, which storage didn't keep`, null !== (gp = Tp.message) && void 0 !== gp ? gp : null)
          })), zp
        } catch {
          return !1
        }
      }(pp, Dp.b, gp) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Yo = "framePacing";

    function xo(pp, op) {
      const gp = Go("webgpu" === (null === op || void 0 === op ? void 0 : op.backend) ? op : null, pp, Yo, (pp => /^\d{1,9}$/.test(pp)));
      return null !== gp ? Number(gp) : "webgpu" === (null === op || void 0 === op ? void 0 : op.backend) && "vega_webgpu_pacing" === op.vegaArm ? go : void 0
    }

    function Qo() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Uo(new URLSearchParams(pp).get(lp.c))
      } catch {
        return !1
      }
    }

    function Eo(pp) {
      return !!ho(pp) || pp instanceof Error && !(pp instanceof WebAssembly.RuntimeError) && pp.message.startsWith(`${sp.l.RenderSurfaceUnusable}:`)
    }

    function ho(pp) {
      const {
        name: op,
        message: gp
      } = null !== pp && void 0 !== pp ? pp : {};
      return "InvalidStateError" === op && "string" === typeof gp && gp.startsWith("GPUDevice.")
    }

    function to(pp) {
      const op = pp;
      return "function" === typeof op.K4 && "function" === typeof op.p_ ? op : null
    }

    function eo(pp) {
      return "function" === typeof pp.Gb ? pp : null
    }
    const fo = "openRenderer";
    const Ko = 5e3,
      No = 15e3;
    async function pg(pp, op, gp, Zp, Tp, zp) {
      const Op = () => (0, Lp.m)(function(pp, op, gp, Zp, Tp, zp) {
          const Op = (0, kp.e)(pp, op, (() => pp.Gb(gp, Zp, Tp, zp.indirectHangs, zp.storagePullBreaks, zp.splitPassBreaks, zp.earlySky, zp.instancedTerrain, zp.cellLight, zp.framesAhead, zp.webGpuRestores, zp.bufferCopiesCrash, zp.khrWarmLinks, zp.heldFrames, zp.lifeformFold, zp.underwaterTwins, zp.khrWarmGate, zp.iosWebKit15))),
            {
              firstVertex: Dp
            } = zp;
          return void 0 === Dp ? Op : Op.then((pp => ((0, np.c)(gp, Dp), pp)))
        }(pp, op, gp, Zp, Tp, zp), No, `${sp.l.RenderSurfaceUnusable}: the renderer didn't open in ${No/1e3} s`, gg),
        Dp = new Mp.i(gp);
      try {
        return await Op()
      } catch (ap) {
        if (!(0, Mp.m)(ap)) throw ap;
        const pp = await Dp.waitForRestore();
        if ("restored" !== pp) throw ap.message += "not_restored" === pp ? `; not restored in ${Mp.e/1e3} s` : "; no loss event", ap;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Op()
      } finally {
        Dp.stop()
      }
    }
    async function og(pp, op, gp, Zp, Tp, zp) {
      if ("function" !== typeof pp.spp) throw new Error("this core has no set_renderer");
      const Op = await pg(op, fo, gp, Tp, Zp, zp);
      try {
        pp.spp(Op)
      } catch (Dp) {
        throw gg(Op), Dp
      }
    }

    function gg(pp) {
      try {
        pp.free()
      } catch {}
    }
  },
  40792: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = {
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
  40802: (pp, op, gp) => {
    gp.d(op, {
      e: () => Zp,
      i: () => Op,
      m: () => Tp,
      n: () => zp
    });
    const Zp = 1e4;

    function Tp(pp) {
      return pp instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(pp.message)
    }

    function zp(pp) {
      return pp instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(pp.message)
    }
    class Op {
      constructor(pp) {
        var op, gp;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = pp => {
          var op;
          pp.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (op = this.wake) || void 0 === op || op.call(this)
        }, this.onRestored = () => {
          var pp;
          this.restoredSeen = !0, null === (pp = this.wake) || void 0 === pp || pp.call(this)
        };
        const Zp = pp;
        this.target = "function" === typeof(null === Zp || void 0 === Zp ? void 0 : Zp.addEventListener) && "function" === typeof Zp.removeEventListener ? Zp : null, null === (op = this.target) || void 0 === op || op.addEventListener("webglcontextlost", this.onLost), null === (gp = this.target) || void 0 === gp || gp.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const pp = Date.now();
        return new Promise((op => {
          let gp = null;
          const Tp = pp => {
              this.wake = null, null !== gp && clearTimeout(gp), op(pp)
            },
            zp = () => {
              if (this.restoredSeen) return void Tp("restored");
              null !== gp && clearTimeout(gp);
              const op = Date.now() - pp,
                Op = this.lossSeen ? Zp : 1e3;
              op >= Op ? Tp(this.lossSeen ? "not_restored" : "no_loss_event") : gp = setTimeout(zp, Op - op)
            };
          this.wake = zp, zp()
        }))
      }
      stop() {
        var pp, op;
        this.wake = null, null === (pp = this.target) || void 0 === pp || pp.removeEventListener("webglcontextlost", this.onLost), null === (op = this.target) || void 0 === op || op.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  40816: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      g: () => ap,
      k: () => Bp,
      l: () => jp,
      m: () => bp,
      p: () => lp,
      s: () => Cp,
      u: () => qp
    });
    var Zp = gp(988),
      Tp = gp(106);
    const zp = 1,
      Op = 2,
      Dp = 3,
      ap = 4,
      Bp = 8,
      Ip = 16,
      lp = 32,
      bp = 64,
      jp = 128;

    function qp(pp, op) {
      return 0 === op ? pp : (null !== pp && void 0 !== pp ? pp : 0) | op
    }

    function Cp(pp) {
      var op;
      const gp = (0, Tp.pageOperatingSystem)();
      return null !== (op = function(pp, op, gp, Zp) {
        if ("android" === op && !gp) return "flush" === Zp ? "webgl" === pp ? zp : void 0 : "pause_compiles" !== Zp || "webgl" !== pp && "webgpu" !== pp ? void 0 : Op
      }(pp, gp, (0, Tp.isMobileApp)(), Zp.c.android_held_frames_v1)) && void 0 !== op ? op : function(pp, op, gp) {
        return "windows" !== op || "webgl" !== pp && "webgpu" !== pp || "capped" !== gp ? void 0 : Dp
      }(pp, gp, Zp.c.cpu_warm_links_v1)
    }
  },
  40776: (pp, op, gp) => {
    gp.d(op, {
      e: () => zo,
      g: () => Kp,
      j: () => bo,
      n: () => tp,
      r: () => qo,
      t: () => Bo,
      x: () => hp,
      y: () => fp,
      B: () => Qp,
      E: () => oo,
      I: () => Zo,
      L: () => vo,
      P: () => Vo,
      R: () => ao,
      U: () => Np,
      W: () => Oo,
      Y: () => So,
      Z: () => Do,
      $: () => Co,
      db: () => Io,
      eb: () => To,
      hb: () => Ro
    });
    var Zp = gp(133),
      Tp = gp(18),
      zp = gp(6319),
      Op = gp(106),
      Dp = gp(843),
      ap = gp(2462),
      Bp = gp(1068),
      Ip = gp(33),
      lp = gp(2456),
      bp = gp(1050),
      jp = gp(40781),
      qp = gp(40811),
      Cp = gp(40831),
      ip = gp(40816),
      Up = gp(988),
      rp = gp(40850);
    const dp = 1,
      Vp = new Set(["intel_gen7_8", "intel_gen9"]),
      vp = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      Sp = Vp;

    function Rp(pp) {
      return function(pp, op, gp, Zp) {
        if ("webgl" !== pp || "windows" !== op) return;
        const Tp = Zp();
        return null !== Tp && (Vp.has(Tp) || vp.has(Tp) && "capped" === gp) ? dp : void 0
      }(pp.backend, (0, Op.pageOperatingSystem)(), Up.c.khr_warm_links_v1, (() => (0, rp.b)(pp)))
    }

    function Fp(pp) {
      return function(pp, op, gp) {
        if ("android" === op) return !1;
        if ("webgl" !== pp || "windows" !== op) return;
        const Zp = gp();
        return (null === Zp || !Sp.has(Zp)) && void 0
      }(pp.backend, (0, Op.pageOperatingSystem)(), (() => (0, rp.b)(pp)))
    }
    var Ap = gp(40859),
      yp = (gp(40898), gp(41012)),
      sp = gp(973),
      Jp = gp(976),
      Lp = gp(848),
      kp = gp(890);
    const Mp = new Set(["windows", "macos", "chrome_os"]);

    function np() {
      const pp = (0, Op.getOperatingSystem)();
      if ((0, Op.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === pp ? "ios" : "other",
        os: pp
      };
      if (!(0, Op.isBlink)() || !Mp.has(pp)) return null;
      const op = (0, Dp.w)();
      if (!op || "none" !== (0, kp.d)(op)) return null;
      const gp = (0, Jp.p)(op.vendor, op.renderer),
        Zp = (0, sp.v)("");
      return "unknown" === gp || "other" === gp || null === Zp ? null : {
        vendor: (0, Op.normaliseGpuVendor)(op.vendor),
        family: gp,
        gpuClass: Zp,
        os: pp
      }
    }

    function Xp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, jp.j)(),
          override: () => (0, jp.T)(!1)
        },
        op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : np;
      try {
        const gp = op();
        if (null === gp) return !1;
        const Zp = (0, jp.Gb)(pp);
        if (!("gpu" in Zp) || Zp.heldBack && (!pp.windows() || !(0, jp.w)(gp.family))) return !1;
        if ("windows" === gp.os && "qualcomm" === gp.vendor && void 0 === (0, jp.m)(pp, Zp)) return !1;
        const Tp = "windows" === gp.os && "intel_gen9" === gp.family,
          zp = {
            intelGen9: Tp,
            webGlArm: Tp ? null : (0, jp.u)(gp.gpuClass, gp.family, Lp.siteUsed),
            webGlDefaultFamily: (0, jp.wb)(gp.os, gp.family)
          };
        return null === (0, jp.p)(Zp.source, zp, pp)
      } catch (gp) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", gp), !1
      }
    }
    var mp = gp(40884),
      Wp = gp(2246),
      cp = gp(1099);

    function Gp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (pp) {
        case "override":
          return `override:${null!==op&&void 0!==op?op:"unknown"}`;
        case "setting":
          return `setting:${(0,cp.h)(!1,gp)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return pp;
        default:
          return pp
      }
    }
    var wp = gp(40823);
    const Pp = "wasmJoinBuild";
    let Hp = null,
      Yp = null,
      xp = null;

    function Qp(pp) {
      xp = pp
    }
    let Ep = !1;

    function hp() {
      Ep = !0
    }

    function tp() {
      return Ep
    }
    let ep = !1;

    function fp() {
      ep = !0
    }

    function Kp() {
      return ep
    }

    function Np() {
      return xp
    }
    let po = null;

    function oo(pp) {
      po = pp, (0, Bp.d)(pp), lp.b.noteOpened()
    }
    const go = "wasmClientRenderLost";

    function Zo() {
      Ip.n.setItem(go, !0)
    }

    function To() {
      return !0 === Ip.n.getItem(go)
    }

    function zo() {
      po = null
    }

    function Oo() {
      return po
    }

    function Do() {
      if (null === Hp) {
        Ip.j.removeItem("wasmLastPick"), Ip.j.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Bp.j)(), Hp = (0, bp.o)().then((() => (0, jp.N)(Ap.f))).then((pp => (lp.b.notePick(pp, (0, Op.pageOperatingSystem)()), function(pp) {
          if (null !== pp && !("missing" in pp) && "not_requested" === pp.reason) try {
            (0, Wp.f)({
              id: "device.webgpu_not_requested",
              value: Gp(pp.source, (0, jp.S)())
            })
          } catch (op) {
            console.error("Failed to report device.webgpu_not_requested", op)
          }
        }(pp), null === pp || (0, jp.C)(pp) || (Yp = yp.b[pp.backend], Tp.b.followGameGpu("webgpu" === pp.backend ? pp.adapter : null), "webgpu" === pp.backend && (0, mp.e)()), pp)))
      }
      return Hp
    }

    function ao() {
      return Yp
    }

    function Bo(pp) {
      return pp ? pp.load() : Promise.resolve().then((function() {
        var pp = new Error("Cannot find module '@bloxd/wasm/client'");
        throw pp.code = "MODULE_NOT_FOUND", pp
      })).then((pp => pp.bloxdWasmClient))
    }

    function Io(pp) {
      Ip.j.setItem(Pp, pp)
    }

    function bo() {
      return null !== Ip.j.getItem(Pp)
    }

    function jo(pp, op) {
      const gp = Ip.j.getItem(Pp);
      return null === gp ? function(pp) {
        if (!1 === (0, Dp.s)()) return "webgl1";
        if (void 0 !== (0, Zp.b)(pp, "webgpu") && Xp()) return "webgpu";
        return function() {
          try {
            return (0, jp.Ab)((0, Op.getOperatingSystem)(), Dp.n)
          } catch (pp) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", pp), !1
          }
        }() ? "webgl1" : "webgl"
      }(pp) : "none" === gp ? null : "string" === typeof gp && void 0 !== (0, Zp.b)(pp, gp) ? gp : (op && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(gp)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function qo() {
      if (null === Ap.f) return Bo(null);
      const pp = jo(Ap.f, !0);
      return null === pp ? null : Ap.f[pp]()
    }

    function Co() {
      if (null !== Hp || null === Ap.f) return;
      const pp = jo(Ap.f, !1);
      ("webgl" === pp || "webgpu" === pp && (0, Dp.q)()) && (0, wp.e)()
    }
    let io = null,
      Uo = null,
      ro = null;

    function Vo() {
      return io ??= Do().then((async pp => {
        const op = null !== pp && !(0, jp.C)(pp),
          gp = op ? Rp(pp) : void 0,
          Zp = {
            indirectHangs: op && await (0, jp._)(pp, window.location.search),
            storagePullBreaks: op && (0, jp.hb)(pp, window.location.search),
            splitPassBreaks: op && (0, jp.fb)(pp, window.location.search),
            earlySky: op && (0, jp.X)(pp, window.location.search),
            instancedTerrain: op ? (0, jp.ab)(pp, window.location.search) : null,
            cellLight: op && await (0, zp.g)("cellLight"),
            framesAhead: (0, jp.t)(window.location.search, op ? pp : null),
            webGpuRestores: !op || (0, jp.mb)(pp, (0, Cp.d)()),
            bufferCopiesCrash: op && (0, jp.W)(pp, window.location.search),
            firstVertex: op ? (0, qp.f)(pp.backend, window.location.search) : void 0,
            khrWarmLinks: gp,
            khrWarmGate: (Tp = gp, function(pp, op) {
              return (void 0 === pp || "gate_off" !== op) && void 0
            }(Tp, Up.c.khr_warm_gate_v1)),
            underwaterTwins: op ? Fp(pp) : void 0,
            heldFrames: op ? (0, ip.u)((0, ip.s)(pp.backend), (0, jp.db)(pp, window.location.search) | (0, jp.jb)(pp, window.location.search)) : void 0,
            lifeformFold: op ? (0, jp.bb)(pp, window.location.search) : null,
            iosWebKit15: op ? (0, ap.c)() : void 0
          };
        var Tp;
        return Uo = Zp.indirectHangs, ro = !Zp.webGpuRestores, Zp
      })), io
    }

    function vo() {
      return Uo
    }

    function So() {
      return ro
    }
    async function Ro() {
      const pp = null === Hp ? null : await Hp;
      return null !== pp && (0, jp.C)(pp) && (Hp = null, io = null, Uo = null, ro = null), Do()
    }
  },
  40811: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      f: () => zp
    });
    var Zp = gp(976);
    const Tp = "provokingVertex";

    function zp(pp, op) {
      if ("webgl" !== pp) return;
      const gp = new URLSearchParams(op).get(Tp);
      return "first" === gp || "last" !== gp && null
    }
    const Op = new WeakSet;

    function Dp(pp, op) {
      var gp, Tp;
      let zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (gp = null === (Tp = globalThis.navigator) || void 0 === Tp ? void 0 : Tp.userAgent) && void 0 !== gp ? gp : "";
      try {
        !1 === op || Op.has(pp) || (Op.add(pp), pp.addEventListener("webglcontextrestored", (() => {
          Dp(pp, op, zp)
        })));
        const gp = pp.getContext("webgl2");
        if (null === gp || gp.isContextLost()) return !1;
        if (!(null !== op && void 0 !== op ? op : function(pp, op) {
            var gp, Tp;
            const zp = pp.getExtension("WEBGL_debug_renderer_info");
            if (null === zp) return !1;
            return function(pp, op, gp) {
              return gp.includes("Windows") && "adreno_6" === (0, Zp.p)(pp, op)
            }(String(null !== (gp = pp.getParameter(zp.UNMASKED_VENDOR_WEBGL)) && void 0 !== gp ? gp : ""), String(null !== (Tp = pp.getParameter(zp.UNMASKED_RENDERER_WEBGL)) && void 0 !== Tp ? Tp : ""), op)
          }(gp, zp))) return !1;
        const Tp = gp.getExtension("WEBGL_provoking_vertex");
        return null !== Tp && (Tp.provokingVertexWEBGL(Tp.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (ap) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", ap), !1
      }
    }
  },
  40828: (pp, op, gp) => {
    gp.d(op, {
      c: () => Bp,
      g: () => Dp,
      k: () => Ip,
      l: () => Op
    });
    var Zp = gp(1077),
      Tp = gp(1092);
    let zp;

    function Op(pp) {
      var op;
      const gp = zp;
      return zp = void 0, null !== (op = ap(pp)) && void 0 !== op ? op : gp
    }

    function Dp(pp) {
      try {
        const op = ap(pp);
        void 0 !== op && (zp = op, (0, Tp.d)((0, Zp.r)(op.reason, op.message)))
      } catch (op) {
        console.warn("Couldn't keep the WebGPU loss's cause", op)
      }
    }

    function ap(pp) {
      var op;
      const gp = null === pp || void 0 === pp || null === (op = pp.b_) || void 0 === op ? void 0 : op.call(pp),
        Zp = null === pp || void 0 === pp ? void 0 : pp.l_();
      if (void 0 === Zp) return;
      const Tp = new Error(Zp);
      return void 0 !== gp && (Tp.reason = gp), Tp
    }

    function Bp(pp) {
      return pp instanceof Error ? pp : void 0
    }

    function Ip(pp, op) {
      return "lost" !== pp && "frames_refused" !== pp ? {} : (0, Zp.r)("frames_refused" === pp ? pp : null === op || void 0 === op ? void 0 : op.reason, null === op || void 0 === op ? void 0 : op.message)
    }
  },
  40859: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      f: () => zp
    });
    var Zp = gp(40864);
    const Tp = new WeakSet;
    const zp = {
        webgpu: async () => (function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === pp || Tp.has(pp.prototype)) return;
          Tp.add(pp.prototype);
          const op = pp.prototype.requestDevice;
          pp.prototype.requestDevice = function(pp) {
            var gp;
            const Tp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.requiredLimits) && void 0 !== gp ? gp : {},
              zp = Object.keys(Tp).filter((pp => !(pp in this.limits)));
            if (0 === zp.length) return op.call(this, pp);
            const Op = Object.fromEntries(Object.entries(Tp).filter((pp => {
              let [op] = pp;
              return op in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${zp.join(", ")}`), (0, Zp.reportDroppedRequiredLimits)(zp), op.call(this, {
              ...pp,
              requiredLimits: Op
            })
          }
        }(), (await gp.e(8).then((() => gp(45292)))).bloxdWasmWebgpu),
        webgl: async () => (await gp.e(6).then((() => gp(45301)))).bloxdWasmWebgl,
        webgl1: async () => (await gp.e(7).then((() => gp(45308)))).bloxdWasmWebgl1
      },
      Op = async () => (await gp.e(5).then((() => gp(45322)))).compileAnimationPackInWasm
  },
  40850: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp
    });
    var Zp = gp(976),
      Tp = gp(106),
      zp = gp(843);
    const Op = new Set(["android", "ios"]);
    let Dp = null;

    function ap() {
      return Dp ??= function() {
        let pp = null;
        try {
          var op, gp, Tp;
          const Op = document.createElement("canvas"),
            Dp = {
              powerPreference: zp.d
            };
          if (pp = null !== (op = Op.getContext("webgl2", Dp)) && void 0 !== op ? op : Op.getContext("webgl", Dp), !pp) return null;
          const ap = pp.getExtension("WEBGL_debug_renderer_info");
          if (!ap) return "unknown";
          const Bp = String(null !== (gp = pp.getParameter(ap.UNMASKED_RENDERER_WEBGL)) && void 0 !== gp ? gp : "");
          return "" === Bp ? "unknown" : (0, Zp.p)(String(null !== (Tp = pp.getParameter(ap.UNMASKED_VENDOR_WEBGL)) && void 0 !== Tp ? Tp : ""), Bp)
        } catch {
          return null
        } finally {
          try {
            var Op, Dp;
            null === (Op = pp) || void 0 === Op || null === (Dp = Op.getExtension("WEBGL_lose_context")) || void 0 === Dp || Dp.loseContext()
          } catch {}
        }
      }(), Dp
    }

    function Bp(pp) {
      const op = (0, Tp.pageOperatingSystem)();
      return null === op ? null : function(pp, op, gp) {
        const Tp = "software_adapter" === pp.reason ? null : pp.adapter,
          zp = null === Tp || "" === Tp.vendor ? null : (0, Zp.l)(Tp.vendor, Tp.architecture);
        return null !== zp && "other_intel" !== zp ? zp : Op.has(op) ? null : gp()
      }(pp, op, ap)
    }
  },
  38069: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      d: () => Ip,
      e: () => Bp
    });
    var Zp = gp(976),
      Tp = gp(106),
      zp = gp(839),
      Op = gp(1102);
    const Dp = new Set;

    function ap() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dp;
      if (Op.g) return;
      const op = (0, Tp.pageOperatingSystem)();
      if ("android" !== op && "windows" !== op) return;
      if ("windows" === op) {
        if ((0, Op.e)("webgl_default")) return;
        return pp => "qualcomm" === (0, Tp.normaliseGpuVendor)((0, zp.b)(pp).vendor)
      }
      const gp = (0, Zp.u)();
      return null !== gp && pp.has(gp) ? pp => (0, Zp.t)((0, zp.b)(pp).vendor, gp) : void 0
    }

    function Bp(pp, op) {
      return "override" === pp ? () => !0 : op()
    }
    async function Ip() {
      try {
        const pp = ap(),
          op = navigator.gpu;
        if (void 0 === pp || void 0 === op) return !1;
        const gp = await (0, zp.i)(op, {
          seed: !1,
          compatibility: pp
        });
        return "string" !== typeof gp && gp.compatibility && !(0, zp.e)(gp.adapter)
      } catch (pp) {
        return console.error("WebGPU compatibility-mode adapter request failed.", pp), !1
      }
    }
  },
  40823: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      f: () => ap
    });
    var Zp = gp(843);
    let Tp = !1;

    function zp() {
      let pp = null;
      try {
        return pp = document.createElement("canvas").getContext("webgl2"), null !== pp
      } catch {
        return !1
      } finally {
        try {
          var op, gp;
          null === (op = pp) || void 0 === op || null === (gp = op.getExtension("WEBGL_lose_context")) || void 0 === gp || gp.loseContext()
        } catch {}
      }
    }

    function Op() {
      "hidden" === document.visibilityState && (Tp = !1, document.removeEventListener("visibilitychange", Op))
    }

    function Dp() {
      Tp || "visible" !== document.visibilityState || !(0, Zp.q)() && !zp() || (Tp = !0, document.addEventListener("visibilitychange", Op))
    }

    function ap() {
      return Tp || zp()
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);