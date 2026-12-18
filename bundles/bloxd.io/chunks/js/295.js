export const id = 295;
export const ids = [295];
export const modules = {
  41318: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me,
      d: () => qe
    });
    const Me = "renderer",
      qe = "bloxdRenderer"
  },
  41311: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => LN,
      d: () => uP,
      h: () => tP,
      i: () => HN,
      j: () => jP,
      n: () => UP,
      p: () => nP,
      r: () => tN,
      s: () => FP,
      u: () => VP,
      x: () => xN,
      z: () => MN,
      A: () => qN,
      D: () => QN,
      F: () => sN,
      H: () => uN,
      I: () => TP,
      K: () => pP,
      M: () => WP,
      O: () => KP,
      Q: () => IP,
      U: () => CP,
      Y: () => BP,
      ab: () => GP,
      cb: () => OP,
      db: () => cP,
      gb: () => RN,
      jb: () => aP,
      nb: () => iP,
      rb: () => rP,
      ub: () => bP,
      vb: () => eN,
      xb: () => qP,
      Ab: () => yN,
      Cb: () => hP,
      Gb: () => dP,
      Ib: () => lN,
      Kb: () => wP,
      Sb: () => YP,
      Ob: () => yP
    });
    var Me = Ne(841),
      qe = Ne(449),
      ye = Ne(957),
      Ye = Ne(961),
      te = Ne(23),
      le = Ne(1723),
      se = Ne(1673),
      Qe = Ne(6997),
      xe = Ne(41318),
      Re = Ne(5818),
      Le = Ne(99),
      me = Ne(827),
      he = Ne(846),
      ue = Ne(1033),
      He = Ne(37),
      Xe = Ne(1024),
      de = Ne(806),
      Ve = Ne(5831),
      Fe = Ne(1053),
      Se = Ne(1074),
      Ze = Ne(1007),
      je = Ne(1014),
      Ke = Ne(822),
      ze = Ne(818),
      We = Ne(815),
      ke = Ne(7850),
      De = Ne(41323),
      Je = Ne(1136),
      ve = Ne(41330),
      pe = Ne(41332),
      Ae = Ne(41341),
      ne = Ne(41349),
      Ue = Ne(38841),
      we = Ne(41355);
    const Ee = 64,
      Te = 5e3,
      oe = 8,
      ge = 4,
      Ge = Ee * ge,
      re = [0, 0, 0, 255],
      Be = [{
        rect: [-.9, .1, .8, .8],
        color: [255, 0, 0, 255]
      }, {
        rect: [.1, .1, .8, .8],
        color: [0, 255, 0, 255]
      }, {
        rect: [-.9, -.9, .8, .8],
        color: [0, 0, 255, 255]
      }, {
        rect: [.1, -.9, .8, .8],
        color: [255, 255, 0, 255]
      }, {
        rect: [-.25, -.25, .5, .5],
        color: [255, 0, 255, 255]
      }],
      Ce = 4,
      fe = [{
        x: 16,
        y: 16,
        color: Be[0].color
      }, {
        x: 48,
        y: 16,
        color: Be[1].color
      }, {
        x: 16,
        y: 48,
        color: Be[2].color
      }, {
        x: 48,
        y: 48,
        color: Be[3].color
      }, {
        x: 28,
        y: 28,
        color: Be[4].color
      }, {
        x: 35,
        y: 35,
        color: Be[4].color
      }, {
        x: 0,
        y: 0,
        color: re
      }, {
        x: 63,
        y: 63,
        color: re
      }, {
        x: 1,
        y: 32,
        color: re
      }, {
        x: 32,
        y: 1,
        color: re
      }, {
        x: 32,
        y: 62,
        color: re
      }, {
        x: 62,
        y: 32,
        color: re
      }],
      Ie = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function ie(ee, Pe) {
      const Ne = "rgba8unorm";
      ee.pushErrorScope("validation");
      const Me = ee.createShaderModule({
          code: Ie
        }),
        qe = ee.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: Me,
            entryPoint: "vs",
            buffers: [{
              arrayStride: 8,
              stepMode: "vertex",
              attributes: [{
                shaderLocation: 0,
                offset: 0,
                format: "float32x2"
              }]
            }, {
              arrayStride: 4,
              stepMode: "instance",
              attributes: [{
                shaderLocation: 1,
                offset: 0,
                format: "unorm8x4"
              }]
            }]
          },
          fragment: {
            module: Me,
            entryPoint: "fs",
            targets: [{
              format: Ne
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        ye = (Pe, Ne) => {
          const Me = ee.createBuffer({
            size: Ne.byteLength,
            usage: Pe | GPUBufferUsage.COPY_DST
          });
          return ee.queue.writeBuffer(Me, 0, Ne), Me
        },
        Ye = ye(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        te = ye(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        le = ye(GPUBufferUsage.VERTEX, new Uint8Array(Be.flatMap((ee => {
          let {
            color: Pe
          } = ee;
          return [...Pe]
        })))),
        se = ye(GPUBufferUsage.STORAGE, new Float32Array(Be.flatMap((ee => {
          let {
            rect: Pe
          } = ee;
          return [...Pe]
        })))),
        Qe = ee.createBindGroup({
          layout: qe.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: se
            }
          }]
        }),
        xe = ee => {
          ee.setPipeline(qe), ee.setBindGroup(0, Qe), ee.setVertexBuffer(0, Ye), ee.setVertexBuffer(1, le), ee.setIndexBuffer(te, "uint16")
        };
      let Re = null;
      if (Pe) {
        const Pe = ee.createRenderBundleEncoder({
          colorFormats: [Ne],
          sampleCount: 4
        });
        xe(Pe), Pe.drawIndexedIndirect(ye(GPUBufferUsage.INDIRECT, new Uint32Array([6, Ce, 0, 0, 0])), 0), Re = Pe.finish()
      }
      const Le = [Ee, Ee],
        me = ee.createTexture({
          size: Le,
          format: Ne,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        he = ee.createTexture({
          size: Le,
          format: Ne,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        ue = ee.createBuffer({
          size: Ge * Ee,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        He = ee.createCommandEncoder(),
        Xe = He.beginRenderPass({
          colorAttachments: [{
            view: me.createView(),
            resolveTarget: he.createView(),
            clearValue: {
              r: 0,
              g: 0,
              b: 0,
              a: 1
            },
            loadOp: "clear",
            storeOp: "discard"
          }]
        });
      return xe(Xe), null === Re ? Xe.drawIndexed(6, Ce) : (Xe.executeBundles([Re]), xe(Xe)), Xe.drawIndexed(6, 1, 0, 0, Ce), Xe.end(), He.copyTextureToBuffer({
        texture: he
      }, {
        buffer: ue,
        bytesPerRow: Ge
      }, Le), ee.queue.submit([He.finish()]), null !== await ee.popErrorScope() ? "error" : (await ue.mapAsync(GPUMapMode.READ), new Uint8Array(ue.getMappedRange().slice(0)))
    }
    async function Oe(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Te,
        Me = null,
        qe = !1;
      const ye = async () => {
        const Ne = await ee.requestAdapter({
          powerPreference: ze.c
        });
        if (null === Ne) return "error";
        const ye = await Ne.requestDevice();
        if (qe) return ye.destroy(), "timeout";
        Me = ye;
        const Ye = Me.lost.then((() => "error")),
          te = await Promise.race([ie(Me, Pe), Ye]);
        return "error" === te ? "error" : function(ee) {
          return !(ee.length < Ge * Ee) && fe.every((Pe => {
            let {
              x: Ne,
              y: Me,
              color: qe
            } = Pe;
            const ye = Me * Ge + Ne * ge;
            return qe.every(((Pe, Ne) => Math.abs(ee[ye + Ne] - Pe) <= oe))
          }))
        }(te) ? "pass" : "misdraw"
      };
      try {
        return await (0, Je.m)(ye(), Ne, `the old Intel draw check didn't settle in ${Ne/1e3} s`)
      } catch (te) {
        return te instanceof Je.h ? (qe = !0, "timeout") : (console.warn("The old Intel draw check failed.", te), "error")
      } finally {
        var Ye;
        null === (Ye = Me) || void 0 === Ye || Ye.destroy()
      }
    }
    const ce = "oldIntelDrawCheck";

    function ae() {
      try {
        return new URLSearchParams(window.location.search).has(ce)
      } catch {
        return !1
      }
    }
    async function be(ee, Pe) {
      const Ne = navigator.gpu,
        Me = void 0 === Ne ? "error" : await Oe(Ne, Pe);
      return ee && (0, Ke.y)(Me, Pe), console.info(`Old Intel draw check: ${Me}.`), Me
    }
    var eP = Ne(41361);
    const PP = "bloxd-webgpuOffAfterLoss",
      NP = "context:webgl",
      MP = "probe:threw";

    function qP(ee) {
      return ee.includes("Web page caused context loss and was blocked")
    }

    function yP() {
      const ee = document.createElement("canvas");
      let Pe = "";
      ee.addEventListener("webglcontextcreationerror", (ee => {
        Pe = ee.statusMessage
      }));
      try {
        var Ne, Me;
        null === (Ne = ee.getContext("webgl")) || void 0 === Ne || null === (Me = Ne.getExtension("WEBGL_lose_context")) || void 0 === Me || Me.loseContext()
      } catch (qe) {
        return String(qe)
      }
      return Pe
    }

    function YP(ee) {
      let Pe;
      try {
        Pe = ee.getContext("webgl", {
          powerPreference: ze.c
        })
      } catch {
        Pe = null
      }
      if (null === Pe) return null;
      let Ne = null;
      try {
        const ee = Pe.getParameter(Pe.MAX_TEXTURE_SIZE);
        Ne = "number" === typeof ee && ee > 0 ? ee : null
      } catch {
        Ne = null
      }
      try {
        var Me;
        null === (Me = Pe.getExtension("WEBGL_lose_context")) || void 0 === Me || Me.loseContext()
      } catch {}
      return Ne
    }
    const tP = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      lP = "mali_valhall",
      sP = "mali_bifrost",
      QP = "adreno_6",
      xP = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const RP = new Set(["nvidia_pre_turing"]),
      LP = new Set(["intel_gen7_8"]),
      mP = new Set(["intel_gen11"]);

    function hP(ee, Pe) {
      return LP.has(Pe) || "chrome_os" === ee && mP.has(Pe)
    }
    const uP = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const HP = 2,
      XP = new Set(["powervr_rogue"]);

    function dP(ee, Pe) {
      if ("chrome_os" !== ee) return !1;
      const Ne = Pe();
      return null !== Ne && XP.has((0, Ye.l)(Ne.vendor, Ne.renderer))
    }

    function VP(ee) {
      return RP.has(ee)
    }

    function FP(ee, Pe, Ne) {
      if ("android_qualcomm" === ee && Pe === QP && "mobileAndroid" === Ne) return "adreno6_webgl2";
      if (!tP.has(ee)) return null;
      if ("android_arm" === ee && Pe === sP) return "bifrost_webgl2";
      if ("chromeos_intel" === ee) return "cros_intel_webgl2";
      const Me = "windows_intel_low" === ee ? xP.get(Pe) : void 0;
      return void 0 !== Me ? Me : "android_arm" === ee && Pe === lP && "mobileAndroid" !== Ne ? "webgpu_default" : "webgl_default"
    }

    function SP(ee) {
      return DP((() => {
        var Pe, Ne, Me, qe;
        const te = null !== (Pe = null === (Ne = ee.info) || void 0 === Ne ? void 0 : Ne.vendor) && void 0 !== Pe ? Pe : "";
        return "windows" === (0, Le.getOperatingSystem)() && "" !== te && "intel" !== (0, Le.normaliseGpuVendor)(te) ? null : ((0, Le.seedGpuVendor)(te), (0, Se.k)() ? "webgl_default" : FP((0, ye.i)(), function(ee, Pe, Ne) {
          return Ne !== sP || "" !== ee && !(0, Ye.o)(ee, sP) ? (0, Ye.h)(ee, Pe) : sP
        }(te, null !== (Me = null === (qe = ee.info) || void 0 === qe ? void 0 : qe.architecture) && void 0 !== Me ? Me : "", (0, Ye.s)()), he.siteUsed))
      }))
    }

    function ZP(ee) {
      return DP((() => {
        var Pe;
        const Ne = function(ee, Pe, Ne) {
          const Me = Pe.architecture.toLowerCase(),
            qe = ee => "" === Me || ee.includes(Me);
          if ("windows" !== ee || "amd" !== (0, Le.normaliseGpuVendor)(Pe.vendor) || ![...uP.values()].some(qe)) return !1;
          const Ye = Ne(),
            te = null === Ye ? void 0 : (0, ye.m)(Ye.renderer),
            le = void 0 === te ? void 0 : uP.get(te);
          return void 0 !== le && qe(le)
        }(null !== (Pe = (0, Le.pageOperatingSystem)()) && void 0 !== Pe ? Pe : "other", ee, (() => {
          var ee;
          return null !== (ee = (0, ze.n)()) && void 0 !== ee ? ee : (0, ze.z)()
        }));
        if (!Ne) return null;
        const qe = me.e.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== qe && Me.Db.has(qe) ? "vega_webgl2" : qe
      }))
    }

    function jP() {
      var ee;
      return {
        gpu: null !== (ee = navigator.gpu) && void 0 !== ee ? ee : null,
        webgl2: we.e,
        webgl1: () => function(ee) {
          let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : De.e;
          try {
            Pe = ee.getContext("webgl")
          } catch {
            Pe = null
          }
          if (null === Pe) return [NP];
          const Me = [];
          try {
            for (const qe of Ne.extensions) null === Pe.getExtension(qe) && Me.push(qe);
            for (const [qe, ye] of Object.entries(Ne.limits)) {
              const ee = Pe[qe],
                Ne = "number" === typeof ee ? Pe.getParameter(ee) : null;
              ("number" !== typeof Ne || Ne < ye) && Me.push(`limit:${qe}`)
            }
            const ee = Pe.getShaderPrecisionFormat(Pe.VERTEX_SHADER, Pe.HIGH_FLOAT);
            (null === ee || ee.precision < Ne.vertexHighFloatBits) && Me.push("precision:vertex_high_float")
          } catch {
            Me.push(MP)
          }
          try {
            var qe;
            null === (qe = Pe.getExtension("WEBGL_lose_context")) || void 0 === qe || qe.loseContext()
          } catch {}
          return Me
        }(document.createElement("canvas")),
        webgl1First: () => JP((() => dP((0, Le.getOperatingSystem)(), ze.z))),
        offAfterLoss: ee => JP((() => ee ? (0, Xe.D)() : te.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: je.b,
        firefox148: Ze.e,
        winOldChromium: () => Fe.j,
        oldIntelDriver: ee => JP((() => (0, de.f)(ee))),
        intelGen9: ee => JP((() => (0, de.o)(ee))),
        storeIntelGen9Verdict: ee => {
          He.k.setItem(de.K, ee)
        },
        gpuClassWebGlArm: SP,
        storeGpuClassVerdict: ee => {
          He.k.setItem(de.I, ee)
        },
        gpuClassOnWebGl: ee => (0, Fe.b)(ee),
        webGlDefaultFamily: ee => {
          var Pe;
          const Ne = (0, Ye.h)(ee.vendor, ee.architecture);
          return hP(null !== (Pe = (0, Le.pageOperatingSystem)()) && void 0 !== Pe ? Pe : "other", Ne) || "vega_webgl2" === ZP(ee)
        },
        storeWebGlDefaultFamilyVerdict: ee => {
          He.k.setItem(de.T, ee);
          const Pe = JP((() => {
            const Pe = (0, Le.pageOperatingSystem)();
            if ("chrome_os" !== Pe && "windows" !== Pe) return !1;
            const Ne = He.k.getItem(de.I);
            if ("windows" === Pe && !Ve.b.has(Ne)) return !1;
            const Me = (0, ze.l)();
            return (0, Ve.h)({
              gpuClass: (0, ye.i)(),
              webGpuSettingOn: !0 === He.k.getItem(qe.jc),
              classVerdict: Ne,
              classVerdictOnWebGl: (0, Fe.b)(Ne),
              familyVerdictOnWebGl: ee,
              adapterFamily: null === Me ? null : (0, Ye.h)(Me.vendor, Me.architecture)
            })
          }));
          (0, Ve.k)(Pe)
        },
        vegaWebGpuArm: ZP,
        storeOldIntelSeen: Ke.e,
        oldIntelDefault: () => (0, Ke.h)(),
        oldIntelDrawCheck: be,
        drawsIndirect: (ee, Pe) => !0 !== DP((() => Pe ? gP(ee) : oP(ee, window.location.search))),
        oldIntelPassDirect: Ke.k,
        drawCheckAsked: ae,
        override: () => {
          var ee, Pe;
          const Ne = kP();
          return zP ??= null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.from) && void 0 !== ee ? ee : null, null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.asked) && void 0 !== Pe ? Pe : null
        },
        claimed: () => {
          const ee = vP((0, se.g)());
          return "webgpu" === ee && (0, Se.k)() ? null : ee
        },
        webGpuSetting: () => {
          if ((0, Se.k)()) return null;
          const ee = He.k.getItem(qe.jc);
          return "boolean" === typeof ee ? ee : null
        },
        heldBack: () => Fe.d,
        storeHoldbackSpared: ee => {
          He.k.setItem(de.D, ee)
        },
        intelGen9OnWebGl: () => Fe.g,
        fR: () => JP((() => (0, Re.h)(Le.featureFlags.settings.canUseShaderPacks))),
        windows: () => JP((() => "windows" === (0, Le.getOperatingSystem)())),
        defaultCompatibility: Ue.b
      }
    }

    function KP() {
      var ee, Pe;
      return null !== (ee = null === (Pe = kP(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Pe ? void 0 : Pe.asked) && void 0 !== ee ? ee : null
    }
    let zP = null;

    function WP() {
      return zP
    }

    function kP() {
      let ee = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, le.p)("render") && "webgl1" === (0, le.n)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const Pe = [
        ["url", () => new URLSearchParams(window.location.search).get(xe.c)],
        ["key", () => He.k.getItem(xe.d)],
        ["legacy", () => {
          const Pe = localStorage.getItem(PP);
          return null !== Pe && ee && localStorage.removeItem(PP), "1" === Pe ? "webgl2" : null
        }]
      ];
      for (const [Ne, Me] of Pe) {
        let ee = null;
        try {
          ee = vP(Me())
        } catch {}
        if (null !== ee) return {
          asked: ee,
          from: Ne
        }
      }
      return null
    }

    function DP(ee) {
      try {
        return ee()
      } catch {
        return null
      }
    }

    function JP(ee) {
      try {
        return ee()
      } catch {
        return !1
      }
    }

    function vP(ee) {
      return "lite" === ee ? "webgpu" : "webgl2" === ee || "babylon" === ee ? "webgl" : null
    }

    function pP(ee) {
      return "none" === ee || "compatibility_mode" === ee
    }
    async function AP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jP();
      const Pe = await async function(ee) {
        var Pe, Ne, Me, qe, ye, te, le, se, Qe, xe;
        const Re = wP(ee),
          {
            source: Le
          } = Re,
          me = !Re.asked,
          he = "gpu" in Re && Re.heldBack,
          ue = function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return he && !pP(ee) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: Le
            } : {
              reason: ee,
              adapter: Pe,
              source: Le
            }
          };
        if (!("gpu" in Re)) return ue(Re.refused);
        let He;
        try {
          He = await (0, Je.m)((0, We.n)(Re.gpu, {
            compatibility: UP(ee, Re)
          }), mN, `requestAdapter didn't settle in ${mN/1e3} s`)
        } catch {
          return ue("adapter_error")
        }
        if ("string" === typeof He) return ue(He);
        const {
          adapter: Xe,
          compatibility: de
        } = He, Ve = (0, We.d)(Xe);
        if ((0, We.j)(Xe)) return ue("software_adapter", Ve);
        const Fe = ee.windows() && VP((0, Ye.h)(Ve.vendor, Ve.architecture));
        if (ee.storeHoldbackSpared(Fe), he && !Fe) return ue("webgl_holdback");
        const Se = ee.intelGen9(Xe);
        ee.storeIntelGen9Verdict(Se);
        const Ze = Se ? null : ee.gpuClassWebGlArm(Xe);
        ee.storeGpuClassVerdict(null !== Ze && void 0 !== Ze && Ze);
        const je = ee.webGlDefaultFamily(Ve);
        ee.storeWebGlDefaultFamilyVerdict(je);
        const ze = ee.oldIntelDriver(Xe);
        null === (Pe = ee.storeOldIntelSeen) || void 0 === Pe || Pe.call(ee, ze);
        const ke = me && ze ? null !== (Ne = null === (Me = ee.oldIntelDefault) || void 0 === Me ? void 0 : Me.call(ee)) && void 0 !== Ne ? Ne : "webgl2" : null,
          De = null === ke ? null : (0, Ke.p)(ke);
        if (null !== De) return ue(De, Ve);
        const ve = ue(null !== (qe = nP(Le, {
            intelGen9: Se,
            webGlArm: Ze,
            webGlDefaultFamily: je
          }, ee)) && void 0 !== qe ? qe : de ? "compatibility_mode" : "none", Ve),
          pe = pP(ve.reason),
          Ae = pe && null !== (ye = null === (te = ee.vegaWebGpuArm) || void 0 === te ? void 0 : te.call(ee, Ve)) && void 0 !== ye ? ye : null,
          ne = null === Ae || "vega_webgl2" === Ae ? ve : {
            ...ve,
            vegaArm: Ae
          },
          Ue = {
            backend: "webgpu",
            ...ne
          },
          we = !pe || "check" !== ke && "passed" !== ke ? null : null === (le = null === (se = ee.drawsIndirect) || void 0 === se ? void 0 : se.call(ee, Ue, !0)) || void 0 === le || le,
          Ee = "passed" === ke && !0 === we && !0 === (null === (Qe = ee.oldIntelPassDirect) || void 0 === Qe ? void 0 : Qe.call(ee)),
          Te = pe && ("check" === ke || Ee);
        if (pe && (Te || !0 === (null === (xe = ee.drawCheckAsked) || void 0 === xe ? void 0 : xe.call(ee)))) {
          var oe, ge, Ge, re;
          const Pe = null === (oe = Te ? we : null === (ge = ee.drawsIndirect) || void 0 === ge ? void 0 : ge.call(ee, Ue, !1)) || void 0 === oe || oe;
          if ("pass" !== (null !== (Ge = await (null === (re = ee.oldIntelDrawCheck) || void 0 === re ? void 0 : re.call(ee, Te, Pe))) && void 0 !== Ge ? Ge : "error")) return ue("old_intel_selftest", Ve)
        }
        return ne
      }(ee).finally(Ke.u);
      if (pP(Pe.reason)) return {
        backend: "webgpu",
        ...Pe
      };
      const Ne = "webgl1" === ee.override(),
        Me = "not_requested" === Pe.reason && ("override" === Pe.source || "claim" === Pe.source),
        qe = !Ne && !Me && ee.webgl1First();
      if (!Ne && !qe && ee.webgl2()) return {
        backend: "webgl",
        ...Pe
      };
      const ye = ee.webgl1();
      return 0 === ye.length ? {
        backend: "webgl1",
        ...Pe
      } : qe && ee.webgl2() ? {
        backend: "webgl",
        ...Pe
      } : {
        missing: ye
      }
    }

    function nP(ee, Pe, Ne) {
      let {
        intelGen9: Me,
        webGlArm: qe,
        webGlDefaultFamily: ye
      } = Pe;
      return "default" !== ee ? null : Me && Ne.intelGen9OnWebGl() ? "intel_gen9" : null !== qe && Ne.gpuClassOnWebGl(qe) ? "gpu_class_webgl" : ye ? "gpu_wasm_arm" : null
    }

    function UP(ee, Pe) {
      let {
        source: Ne
      } = Pe;
      return "pack" === Ne || "claim" === Ne ? void 0 : (0, Ue.i)(Ne, ee.defaultCompatibility)
    }

    function wP(ee) {
      const Pe = ee.override(),
        Ne = ee.webGpuSetting(),
        Me = null === Pe && !0 !== Ne && ee.fR(),
        qe = null !== Pe || null !== Ne || Me ? null : ee.claimed(),
        ye = null !== Pe ? "override" : !0 === Ne ? "setting" : Me ? "pack" : !1 === Ne ? "setting" : null !== qe ? "claim" : "default",
        Ye = function(ee) {
          return "override" === ee || "setting" === ee
        }(ye);
      if ("webgl" === Pe || "webgl1" === Pe || "webgl" === qe || "setting" === ye && !1 === Ne) return {
        source: ye,
        asked: Ye,
        refused: "not_requested"
      };
      if (!ee.gpu) return {
        source: ye,
        asked: Ye,
        refused: "no_webgpu_api"
      };
      const te = "default" === ye && ee.heldBack();
      if (te && !ee.windows()) return {
        source: ye,
        asked: Ye,
        refused: "webgl_holdback"
      };
      const le = Ye ? null : function(ee, Pe) {
        if (ee.offAfterLoss("pack" === Pe)) return "off_after_loss";
        if (ee.fewWasmMemories()) return "few_wasm_memories";
        if (ee.firefox148()) return "firefox_148";
        return "default" === Pe && ee.winOldChromium() ? "win_old_chromium" : null
      }(ee, ye);
      return null !== le ? {
        source: ye,
        asked: Ye,
        refused: te ? "webgl_holdback" : le
      } : {
        source: ye,
        asked: Ye,
        heldBack: te,
        gpu: ee.gpu
      }
    }
    let EP = !1;
    async function TP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP();
      if (null === ee) return null;
      const Ne = await AP(Pe);
      return EP = !("missing" in Ne) && "webgpu" === Ne.backend && "claim" === Ne.source, "missing" in Ne ? Ne : {
        ...Ne,
        load: ee[Ne.backend]
      }
    }

    function oP(ee, Pe, Ne) {
      var Me;
      return "webgpu" === ee.backend && (null !== (Me = NN(ee, Pe, "indirectDraws", "off", "on")) && void 0 !== Me ? Me : gP(ee, Ne))
    }

    function gP(ee, Pe) {
      return "vega_webgpu_no_indirect" === ee.vegaArm || (!(null === ee.adapter || !(0, de.u)(ee.adapter, Pe) || "gen9_no_indirect" !== me.e.intel_gen9_indirect_v1) || (!(null === ee.adapter || !(0, de.r)(ee.adapter, Pe)) || null))
    }
    async function GP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jP().gpu,
        Me = arguments.length > 3 ? arguments[3] : void 0;
      const qe = oP(ee, Pe, Me);
      if (null !== qe) return qe;
      if (null === Ne) return !1;
      try {
        var ye;
        const ee = await (0, Je.m)(Ne.requestAdapter({
          powerPreference: "low-power"
        }).then((async ee => (null !== ee && await (0, We.h)(ee), ee))), mN, `the low-power requestAdapter didn't settle in ${mN/1e3} s`);
        return (0, de.r)(null !== (ye = null === ee || void 0 === ee ? void 0 : ee.info) && void 0 !== ye ? ye : {}, Me)
      } catch (Ye) {
        return Ye instanceof Je.h
      }
    }

    function rP(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Le.pageOperatingSystem)();
      if ("webgpu" !== ee.backend) return !1;
      const qe = NN(ee, Pe, "terrainFetch", "texture", "storage");
      return null !== qe ? qe : null !== ee.adapter && ((0, de.i)(ee.adapter, Ne) || (0, de.h)(ee.adapter, Me))
    }

    function BP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Le.pageOperatingSystem)();
      if ("webgpu" !== ee.backend) return !1;
      const Me = NN(ee, Pe, "terrainSlots", "offset", "instance");
      return null !== Me ? Me : null !== ee.adapter && null !== Ne && (0, de.g)(ee.adapter, Ne)
    }

    function CP(ee, Pe) {
      if ("webgpu" !== ee.backend) return !1;
      const Ne = NN(ee, Pe, "skyOrder", "early", "last");
      return null !== Ne ? Ne : null !== ee.adapter && (0, Ye.h)(ee.adapter.vendor, ee.adapter.architecture) === lP
    }
    const fP = new Set(["android", "chrome_os", "linux"]);

    function IP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Le.pageOperatingSystem)();
      if ("webgpu" !== ee.backend) return !1;
      const Me = NN(ee, Pe, "uploadCopies", "off", "on");
      return null !== Me ? Me : !("compatibility_mode" !== ee.reason || null === Ne || !fP.has(Ne)) || null !== ee.adapter && "powervr_rogue" === (0, Ye.h)(ee.adapter.vendor, ee.adapter.architecture)
    }

    function iP(ee, Pe, Ne) {
      if ("webgpu" !== ee.backend) return !1;
      const Me = NN(ee, Pe, "sceneDepth", "off", "on");
      return null !== Me ? Me : null !== ee.adapter && (0, de.m)(ee.adapter, Ne)
    }

    function OP(ee, Pe) {
      return "webgl" === ee.backend ? NN(ee, Pe, "instancedTerrain", "1", "0") : null
    }

    function cP(ee, Pe) {
      return "webgl" === ee.backend ? NN(ee, Pe, "lifeformFold", "1", "0") : null
    }

    function aP(ee, Pe) {
      if ("webgl" === ee.backend) {
        var Ne;
        const Me = !0 === NN(ee, Pe, "glFenceTrim", "on", "off"),
          qe = !0 === NN(ee, Pe, "constantArrays", "on", "off"),
          ye = null !== (Ne = NN(ee, Pe, "particleRecords", "inst", "tex")) && void 0 !== Ne ? Ne : "inst" === me.e.infernal_records_inst_v1;
        return (Me ? ne.i : 0) | (qe ? ne.e : 0) | (ye ? ne.m : 0)
      }
      if ("webgpu" === ee.backend) {
        return (!0 === NN(ee, Pe, "gpuWorkDoneTrim", "on", "off") ? ne.l : 0) | ("vega_webgpu_pacing" === ee.vegaArm ? ne.q : 0)
      }
      return 0
    }

    function bP(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Le.pageOperatingSystem)();
      if ("webgl" !== ee.backend) return 0;
      const Me = NN(ee, Pe, "vaoPool", "1", "0");
      if (!(null !== Me && void 0 !== Me ? Me : "ios" === Ne)) return 0;
      const qe = !0 === NN(ee, Pe, "vaoPoolSize", "256", "64");
      return ne.w | (qe ? ne.u : 0)
    }

    function eN(ee, Pe) {
      return "webgpu" !== ee.backend || Pe && (null === ee.adapter || !(0, Xe.F)(ee.adapter))
    }

    function PN(ee, Pe, Ne, Me) {
      const qe = new URLSearchParams(Pe).get(Ne),
        ye = null !== qe && void 0 !== qe ? qe : null === ee ? null : (0, se.f)(Ne);
      return null !== ye && Me(ye) ? (EP ||= null === qe && "webgpu" === (null === ee || void 0 === ee ? void 0 : ee.backend), ye) : null
    }

    function NN(ee, Pe, Ne, Me, qe) {
      const ye = PN(ee, Pe, Ne, (ee => ee === Me || ee === qe));
      return null === ye ? null : ye === Me
    }

    function MN(ee) {
      return null !== ee && "missing" in ee
    }

    function qN(ee) {
      return 1 === ee.missing.length && ee.missing[0] === NP
    }

    function yN(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !lN(),
        Ne = arguments.length > 2 ? arguments[2] : void 0;
      return Pe ? function(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : te.d,
          Ne = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Me = "start_failed" === ee || "pipeline_failed" === ee,
            qe = (0, eP.g)(ee, Ne),
            ye = Pe.turnOffWebGpuAfterDeviceLoss(Me ? "visible" : (0, Xe.h)((0, ue.l)()), Me, qe);
          return EP && (0, se.q)("webgpuLoss"), Pe.isWebGpuOffAfterLoss() && "webgpu" === vP(He.k.getItem(xe.d)) && He.k.removeItem(xe.d), (0, le.p)("webgpuloss") && (0, Qe.b)((Pe => {
            var Ne;
            Pe.noteWebGpuLoss("wasm", ye ? ee : `${ee}, which storage didn't keep`, null !== (Ne = qe.message) && void 0 !== Ne ? Ne : null)
          })), ye
        } catch {
          return !1
        }
      }(ee, te.d, Ne) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const YN = "framePacing";

    function tN(ee, Pe) {
      const Ne = PN("webgpu" === (null === Pe || void 0 === Pe ? void 0 : Pe.backend) ? Pe : null, ee, YN, (ee => /^\d{1,9}$/.test(ee)));
      return null !== Ne ? Number(Ne) : "webgpu" === (null === Pe || void 0 === Pe ? void 0 : Pe.backend) && "vega_webgpu_pacing" === Pe.vegaArm ? HP : void 0
    }

    function lN() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === vP(new URLSearchParams(ee).get(xe.c))
      } catch {
        return !1
      }
    }

    function sN(ee) {
      return !!QN(ee) || ee instanceof Error && !(ee instanceof WebAssembly.RuntimeError) && ee.message.startsWith(`${ke.k.RenderSurfaceUnusable}:`)
    }

    function QN(ee) {
      const {
        name: Pe,
        message: Ne
      } = null !== ee && void 0 !== ee ? ee : {};
      return "InvalidStateError" === Pe && "string" === typeof Ne && Ne.startsWith("GPUDevice.")
    }

    function xN(ee) {
      const Pe = ee;
      return "function" === typeof Pe.N_ && "function" === typeof Pe.Y_ ? Pe : null
    }

    function RN(ee) {
      return "function" === typeof ee.VL ? ee : null
    }
    const LN = "openRenderer";
    const mN = 5e3,
      hN = 15e3;
    async function uN(ee, Pe, Ne, Me, qe, ye) {
      const Ye = () => (0, Je.m)(function(ee, Pe, Ne, Me, qe, ye) {
          const Ye = (0, ve.g)(ee, Pe, (() => ee.VL(Ne, Me, qe, ye.indirectHangs, ye.storagePullBreaks, ye.splitPassBreaks, ye.earlySky, ye.instancedTerrain, ye.cellLight, ye.framesAhead, ye.webGpuRestores, ye.bufferCopiesCrash, ye.khrWarmLinks, ye.heldFrames, ye.lifeformFold, ye.underwaterTwins, ye.khrWarmGate, ye.iosWebKit15, ye.firstInstanceBreaks))),
            {
              firstVertex: te
            } = ye;
          return void 0 === te ? Ye : Ye.then((ee => ((0, Ae.e)(Ne, te), ee)))
        }(ee, Pe, Ne, Me, qe, ye), hN, `${ke.k.RenderSurfaceUnusable}: the renderer didn't open in ${hN/1e3} s`, XN),
        te = new pe.g(Ne);
      try {
        return await Ye()
      } catch (le) {
        if (!(0, pe.i)(le)) throw le;
        const ee = await te.waitForRestore();
        if ("restored" !== ee) throw le.message += "not_restored" === ee ? `; not restored in ${pe.e/1e3} s` : "; no loss event", le;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Ye()
      } finally {
        te.stop()
      }
    }
    async function HN(ee, Pe, Ne, Me, qe, ye) {
      if ("function" !== typeof ee.YPe) throw new Error("this core has no set_renderer");
      const Ye = await uN(Pe, LN, Ne, qe, Me, ye);
      try {
        ee.YPe(Ye)
      } catch (te) {
        throw XN(Ye), te
      }
    }

    function XN(ee) {
      try {
        ee.free()
      } catch {}
    }
  },
  41323: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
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
  41370: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he,
      h: () => He,
      k: () => te
    });
    var Me = Ne(7653),
      qe = Ne(5766),
      ye = Ne(1091),
      Ye = Ne(5839);

    function te() {
      return (0, qe.h)() || (0, Ye.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, ye.h)() ? "low" : "classic"
    }
    const le = {
        classic: 0,
        low: 1
      },
      se = 0,
      Qe = 1,
      xe = 2,
      Re = 3,
      Le = {
        [Qe]: "another build's",
        [xe]: "altered",
        [Re]: "not a look's file"
      },
      me = {};

    function he(ee) {
      const Pe = me[ee] ??= ("low" === ee ? Ne.e(47).then((() => Ne.t(46168, 17))) : Ne.e(46).then((() => Ne.t(46176, 17)))).then((ee => {
        let {
          default: Pe
        } = ee;
        return Pe
      }));
      return Pe.catch((() => {
        me[ee] === Pe && delete me[ee]
      })), Pe
    }
    class ue {
      constructor(ee) {
        this.module = ee, this.loading = {}
      }
      BX() {
        return this.module.BX()
      }
      loaded(ee) {
        return this.module.BPe(le[ee])
      }
      ensure(ee) {
        if (this.loaded(ee)) return Promise.resolve();
        const Pe = this.loading[ee] ??= he(ee).then((Pe => {
          var Ne;
          const qe = this.module.CPe(le[ee], Pe);
          if (qe !== se) throw qe === xe && (0, Me.n)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ee} look's file was refused (${null!==(Ne=Le[qe])&&void 0!==Ne?Ne:qe})`)
        }));
        return Pe.catch((() => {
          this.loading[ee] === Pe && delete this.loading[ee]
        })), Pe
      }
    }

    function He(ee) {
      const Pe = ee;
      return "function" !== typeof Pe.CPe || "function" !== typeof Pe.BPe ? null : new ue(Pe)
    }
  },
  41332: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      g: () => Ye,
      i: () => qe,
      m: () => ye
    });
    const Me = 1e4;

    function qe(ee) {
      return ee instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ee.message)
    }

    function ye(ee) {
      return ee instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ee.message)
    }
    class Ye {
      constructor(ee) {
        var Pe, Ne;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ee => {
          var Pe;
          ee.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Pe = this.wake) || void 0 === Pe || Pe.call(this)
        }, this.onRestored = () => {
          var ee;
          this.restoredSeen = !0, null === (ee = this.wake) || void 0 === ee || ee.call(this)
        };
        const Me = ee;
        this.target = "function" === typeof(null === Me || void 0 === Me ? void 0 : Me.addEventListener) && "function" === typeof Me.removeEventListener ? Me : null, null === (Pe = this.target) || void 0 === Pe || Pe.addEventListener("webglcontextlost", this.onLost), null === (Ne = this.target) || void 0 === Ne || Ne.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ee = Date.now();
        return new Promise((Pe => {
          let Ne = null;
          const qe = ee => {
              this.wake = null, null !== Ne && clearTimeout(Ne), Pe(ee)
            },
            ye = () => {
              if (this.restoredSeen) return void qe("restored");
              null !== Ne && clearTimeout(Ne);
              const Pe = Date.now() - ee,
                Ye = this.lossSeen ? Me : 1e3;
              Pe >= Ye ? qe(this.lossSeen ? "not_restored" : "no_loss_event") : Ne = setTimeout(ye, Ye - Pe)
            };
          this.wake = ye, ye()
        }))
      }
      stop() {
        var ee, Pe;
        this.wake = null, null === (ee = this.target) || void 0 === ee || ee.removeEventListener("webglcontextlost", this.onLost), null === (Pe = this.target) || void 0 === Pe || Pe.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41349: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => he,
      e: () => Qe,
      i: () => le,
      l: () => se,
      m: () => me,
      q: () => Le,
      u: () => Re,
      w: () => xe,
      z: () => ue
    });
    var Me = Ne(827),
      qe = Ne(99);
    const ye = 1,
      Ye = 2,
      te = 3,
      le = 4,
      se = 8,
      Qe = 16,
      xe = 32,
      Re = 64,
      Le = 128,
      me = 512;

    function he(ee, Pe) {
      return 0 === Pe ? ee : (null !== ee && void 0 !== ee ? ee : 0) | Pe
    }

    function ue(ee) {
      var Pe;
      const Ne = (0, qe.pageOperatingSystem)();
      return null !== (Pe = function(ee, Pe, Ne, Me) {
        if ("android" === Pe && !Ne) return "flush" === Me ? "webgl" === ee ? ye : void 0 : "pause_compiles" !== Me || "webgl" !== ee && "webgpu" !== ee ? void 0 : Ye
      }(ee, Ne, (0, qe.isMobileApp)(), Me.e.android_held_frames_v1)) && void 0 !== Pe ? Pe : function(ee, Pe, Ne) {
        return "windows" !== Pe || "webgl" !== ee && "webgpu" !== ee || "capped" !== Ne ? void 0 : te
      }(ee, Ne, Me.e.cpu_warm_links_v1)
    }
  },
  41307: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => yP,
      g: () => ae,
      k: () => xP,
      o: () => ie,
      s: () => LP,
      t: () => sP,
      v: () => Ie,
      x: () => ce,
      A: () => Ce,
      D: () => PP,
      F: () => MP,
      J: () => dP,
      M: () => XP,
      Q: () => lP,
      U: () => be,
      W: () => YP,
      _: () => VP,
      cb: () => tP,
      eb: () => mP,
      gb: () => QP,
      jb: () => qP,
      nb: () => FP
    });
    var Me = Ne(141),
      qe = Ne(23),
      ye = Ne(6606),
      Ye = Ne(99),
      te = Ne(818),
      le = Ne(2501),
      se = Ne(1033),
      Qe = Ne(37),
      xe = Ne(2495),
      Re = Ne(1014),
      Le = Ne(41311),
      me = Ne(41370),
      he = Ne(41341),
      ue = Ne(41374),
      He = Ne(41349),
      Xe = Ne(827),
      de = Ne(41400);
    const Ve = 1,
      Fe = new Set(["intel_gen7_8", "intel_gen9"]),
      Se = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      Ze = Fe;

    function je(ee) {
      return function(ee, Pe, Ne, Me) {
        if ("webgl" !== ee || "windows" !== Pe) return;
        const qe = Me();
        return null !== qe && (Fe.has(qe) || Se.has(qe) && "capped" === Ne) ? Ve : void 0
      }(ee.backend, (0, Ye.pageOperatingSystem)(), Xe.e.khr_warm_links_v1, (() => (0, de.e)(ee)))
    }

    function Ke(ee) {
      return function(ee, Pe, Ne) {
        if ("android" === Pe) return !1;
        if ("webgl" !== ee || "windows" !== Pe) return;
        const Me = Ne();
        return (null === Me || !Ze.has(Me)) && void 0
      }(ee.backend, (0, Ye.pageOperatingSystem)(), (() => (0, de.e)(ee)))
    }
    var ze = Ne(41405),
      We = (Ne(41455), Ne(41590)),
      ke = Ne(957),
      De = Ne(961),
      Je = Ne(846),
      ve = Ne(898);
    const pe = new Set(["windows", "macos", "chrome_os"]);

    function Ae() {
      const ee = (0, Ye.getOperatingSystem)();
      if ((0, Ye.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === ee ? "ios" : "other",
        os: ee
      };
      if (!(0, Ye.isBlink)() || !pe.has(ee)) return null;
      const Pe = (0, te.u)();
      if (!Pe || "none" !== (0, ve.d)(Pe)) return null;
      const Ne = (0, De.l)(Pe.vendor, Pe.renderer),
        Me = (0, ke.p)("");
      return "unknown" === Ne || "other" === Ne || null === Me ? null : {
        vendor: (0, Ye.normaliseGpuVendor)(Pe.vendor),
        family: Ne,
        gpuClass: Me,
        os: ee
      }
    }

    function ne() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Le.j)(),
          override: () => (0, Le.O)(!1)
        },
        Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ae;
      try {
        const Ne = Pe();
        if (null === Ne) return !1;
        const Me = (0, Le.Kb)(ee);
        if (!("gpu" in Me) || Me.heldBack && (!ee.windows() || !(0, Le.u)(Ne.family))) return !1;
        if ("windows" === Ne.os && "qualcomm" === Ne.vendor && void 0 === (0, Le.n)(ee, Me)) return !1;
        const qe = "windows" === Ne.os && "intel_gen9" === Ne.family,
          ye = {
            intelGen9: qe,
            webGlArm: qe ? null : (0, Le.s)(Ne.gpuClass, Ne.family, Je.siteUsed),
            webGlDefaultFamily: (0, Le.Cb)(Ne.os, Ne.family)
          };
        return null === (0, Le.p)(Me.source, ye, ee)
      } catch (Ne) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Ne), !1
      }
    }
    var Ue = Ne(41431),
      we = Ne(2308),
      Ee = Ne(1051);

    function Te(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (ee) {
        case "override":
          return `override:${null!==Pe&&void 0!==Pe?Pe:"unknown"}`;
        case "setting":
          return `setting:${(0,Ee.j)(!1,Ne)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return ee;
        default:
          return ee
      }
    }
    var oe = Ne(41355);
    const ge = "wasmJoinBuild";
    let Ge = null,
      re = null,
      Be = null;

    function Ce(ee) {
      Be = ee
    }
    let fe = !1;

    function Ie() {
      fe = !0
    }

    function ie() {
      return fe
    }
    let Oe = !1;

    function ce() {
      Oe = !0
    }

    function ae() {
      return Oe
    }

    function be() {
      return Be
    }
    let eP = null;

    function PP(ee) {
      eP = ee, (0, se.e)(ee), xe.d.noteOpened()
    }
    const NP = "wasmClientRenderLost";

    function MP() {
      Qe.n.setItem(NP, !0)
    }

    function qP() {
      return !0 === Qe.n.getItem(NP)
    }

    function yP() {
      eP = null
    }

    function YP() {
      return eP
    }

    function tP() {
      if (null === Ge) {
        Qe.k.removeItem("wasmLastPick"), Qe.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, se.o)(), Ge = (0, Re.n)().then((() => (0, Le.I)(ze.h))).then((ee => (xe.d.notePick(ee, (0, Ye.pageOperatingSystem)()), function(ee) {
          if (null !== ee && !("missing" in ee) && "not_requested" === ee.reason) try {
            (0, we.h)({
              id: "device.webgpu_not_requested",
              value: Te(ee.source, (0, Le.M)())
            })
          } catch (Pe) {
            console.error("Failed to report device.webgpu_not_requested", Pe)
          }
        }(ee), Ne.e(367).then((() => Ne(46159))).then((ee => {
          let {
            scheduleWebGpuOffReset: Pe
          } = ee;
          Pe()
        }), (ee => {
          console.warn("The WebGPU setting's off reset didn't load", ee)
        })), null === ee || (0, Le.z)(ee) || (re = We.d[ee.backend], qe.d.followGameGpu("webgpu" === ee.backend ? ee.adapter : null), "webgpu" === ee.backend && (0, Ue.f)()), ee)))
      }
      return Ge
    }

    function lP() {
      return re
    }

    function sP(ee) {
      return ee ? ee.load() : Promise.resolve().then((function() {
        var ee = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ee.code = "MODULE_NOT_FOUND", ee
      })).then((ee => ee.bloxdWasmClient))
    }

    function QP(ee) {
      Qe.k.setItem(ge, ee)
    }

    function xP() {
      return null !== Qe.k.getItem(ge)
    }

    function RP(ee, Pe) {
      const Ne = Qe.k.getItem(ge);
      return null === Ne ? function(ee) {
        if (!1 === (0, te.s)()) return "webgl1";
        if (void 0 !== (0, Me.e)(ee, "webgpu") && ne()) return "webgpu";
        return function() {
          try {
            return (0, Le.Gb)((0, Ye.getOperatingSystem)(), te.n)
          } catch (ee) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ee), !1
          }
        }() ? "webgl1" : "webgl"
      }(ee) : "none" === Ne ? null : "string" === typeof Ne && void 0 !== (0, Me.e)(ee, Ne) ? Ne : (Pe && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Ne)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function LP() {
      if (null === ze.h) return sP(null);
      const ee = RP(ze.h, !0);
      return "webgl" === ee && (0, me.e)((0, me.k)()).catch((() => {})), null === ee ? null : ze.h[ee]()
    }

    function mP() {
      if (null !== Ge || null === ze.h) return;
      const ee = RP(ze.h, !1);
      ("webgl" === ee || "webgpu" === ee && (0, te.p)()) && (0, oe.b)()
    }
    let hP = null,
      uP = null,
      HP = null;

    function XP() {
      return hP ??= tP().then((async ee => {
        const Pe = null !== ee && !(0, Le.z)(ee),
          Ne = Pe ? je(ee) : void 0,
          Me = {
            indirectHangs: Pe && await (0, Le.ab)(ee, window.location.search),
            storagePullBreaks: Pe && (0, Le.rb)(ee, window.location.search),
            firstInstanceBreaks: Pe && (0, Le.Y)(ee, window.location.search),
            splitPassBreaks: Pe && (0, Le.nb)(ee, window.location.search),
            earlySky: Pe && (0, Le.U)(ee, window.location.search),
            instancedTerrain: Pe ? (0, Le.cb)(ee, window.location.search) : null,
            cellLight: Pe && await (0, ye.g)("cellLight"),
            framesAhead: (0, Le.r)(window.location.search, Pe ? ee : null),
            webGpuRestores: !Pe || (0, Le.vb)(ee, (0, ue.e)()),
            bufferCopiesCrash: Pe && (0, Le.Q)(ee, window.location.search),
            firstVertex: Pe ? (0, he.h)(ee.backend, window.location.search) : void 0,
            khrWarmLinks: Ne,
            khrWarmGate: (qe = Ne, function(ee, Pe) {
              return (void 0 === ee || "gate_off" !== Pe) && void 0
            }(qe, Xe.e.khr_warm_gate_v1)),
            underwaterTwins: Pe ? Ke(ee) : void 0,
            heldFrames: Pe ? (0, He.D)((0, He.z)(ee.backend), (0, Le.jb)(ee, window.location.search) | (0, Le.ub)(ee, window.location.search)) : void 0,
            lifeformFold: Pe ? (0, Le.db)(ee, window.location.search) : null,
            iosWebKit15: Pe ? (0, le.c)() : void 0
          };
        var qe;
        return uP = Me.indirectHangs, HP = !Me.webGpuRestores, Me
      })), hP
    }

    function dP() {
      return uP
    }

    function VP() {
      return HP
    }
    async function FP() {
      const ee = null === Ge ? null : await Ge;
      return null !== ee && (0, Le.z)(ee) && (Ge = null, hP = null, uP = null, HP = null), tP()
    }
  },
  41341: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      h: () => ye
    });
    var Me = Ne(961);
    const qe = "provokingVertex";

    function ye(ee, Pe) {
      if ("webgl" !== ee) return;
      const Ne = new URLSearchParams(Pe).get(qe);
      return "first" === Ne || "last" !== Ne && null
    }
    const Ye = new WeakSet;

    function te(ee, Pe) {
      var Ne, qe;
      let ye = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ne = null === (qe = globalThis.navigator) || void 0 === qe ? void 0 : qe.userAgent) && void 0 !== Ne ? Ne : "";
      try {
        !1 === Pe || Ye.has(ee) || (Ye.add(ee), ee.addEventListener("webglcontextrestored", (() => {
          te(ee, Pe, ye)
        })));
        const Ne = ee.getContext("webgl2");
        if (null === Ne || Ne.isContextLost()) return !1;
        if (!(null !== Pe && void 0 !== Pe ? Pe : function(ee, Pe) {
            var Ne, qe;
            const ye = ee.getExtension("WEBGL_debug_renderer_info");
            if (null === ye) return !1;
            return function(ee, Pe, Ne) {
              return Ne.includes("Windows") && "adreno_6" === (0, Me.l)(ee, Pe)
            }(String(null !== (Ne = ee.getParameter(ye.UNMASKED_VENDOR_WEBGL)) && void 0 !== Ne ? Ne : ""), String(null !== (qe = ee.getParameter(ye.UNMASKED_RENDERER_WEBGL)) && void 0 !== qe ? qe : ""), Pe)
          }(Ne, ye))) return !1;
        const qe = Ne.getExtension("WEBGL_provoking_vertex");
        return null !== qe && (qe.provokingVertexWEBGL(qe.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (le) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", le), !1
      }
    }
  },
  41361: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      e: () => te,
      g: () => Qe,
      h: () => Ye
    });
    var Me = Ne(1035),
      qe = Ne(1048);
    let ye;

    function Ye(ee) {
      var Pe;
      const Ne = ye;
      return ye = void 0, null !== (Pe = le(ee)) && void 0 !== Pe ? Pe : Ne
    }

    function te(ee) {
      try {
        const Pe = le(ee);
        void 0 !== Pe && (ye = Pe, (0, qe.i)((0, Me.t)(Pe.reason, Pe.message)))
      } catch (Pe) {
        console.warn("Couldn't keep the WebGPU loss's cause", Pe)
      }
    }

    function le(ee) {
      var Pe;
      const Ne = null === ee || void 0 === ee || null === (Pe = ee.F_) || void 0 === Pe ? void 0 : Pe.call(ee),
        Me = null === ee || void 0 === ee ? void 0 : ee.h_();
      if (void 0 === Me) return;
      const qe = new Error(Me);
      return void 0 !== Ne && (qe.reason = Ne), qe
    }

    function se(ee) {
      return ee instanceof Error ? ee : void 0
    }

    function Qe(ee, Pe) {
      return "lost" !== ee && "frames_refused" !== ee ? {} : (0, Me.t)("frames_refused" === ee ? ee : null === Pe || void 0 === Pe ? void 0 : Pe.reason, null === Pe || void 0 === Pe ? void 0 : Pe.message)
    }
  },
  41405: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye
    });
    var Me = Ne(41408);
    const qe = new WeakSet;
    const ye = {
        webgpu: async () => (function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ee || qe.has(ee.prototype)) return;
          qe.add(ee.prototype);
          const Pe = ee.prototype.requestDevice;
          ee.prototype.requestDevice = function(ee) {
            var Ne;
            const qe = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.requiredLimits) && void 0 !== Ne ? Ne : {},
              ye = Object.keys(qe).filter((ee => !(ee in this.limits)));
            if (0 === ye.length) return Pe.call(this, ee);
            const Ye = Object.fromEntries(Object.entries(qe).filter((ee => {
              let [Pe] = ee;
              return Pe in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${ye.join(", ")}`), (0, Me.reportDroppedRequiredLimits)(ye), Pe.call(this, {
              ...ee,
              requiredLimits: Ye
            })
          }
        }(), (await Ne.e(8).then((() => Ne(46184)))).bloxdWasmWebgpu),
        webgl: async () => (await Ne.e(6).then((() => Ne(46192)))).bloxdWasmWebgl,
        webgl1: async () => (await Ne.e(7).then((() => Ne(46210)))).bloxdWasmWebgl1
      },
      Ye = async () => (await Ne.e(5).then((() => Ne(46227)))).compileAnimationPackInWasm
  },
  41400: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se
    });
    var Me = Ne(961),
      qe = Ne(99),
      ye = Ne(818);
    const Ye = new Set(["android", "ios"]);
    let te = null;

    function le() {
      return te ??= function() {
        let ee = null;
        try {
          var Pe, Ne, qe;
          const Ye = document.createElement("canvas"),
            te = {
              powerPreference: ye.c
            };
          if (ee = null !== (Pe = Ye.getContext("webgl2", te)) && void 0 !== Pe ? Pe : Ye.getContext("webgl", te), !ee) return null;
          const le = ee.getExtension("WEBGL_debug_renderer_info");
          if (!le) return "unknown";
          const se = String(null !== (Ne = ee.getParameter(le.UNMASKED_RENDERER_WEBGL)) && void 0 !== Ne ? Ne : "");
          return "" === se ? "unknown" : (0, Me.l)(String(null !== (qe = ee.getParameter(le.UNMASKED_VENDOR_WEBGL)) && void 0 !== qe ? qe : ""), se)
        } catch {
          return null
        } finally {
          try {
            var Ye, te;
            null === (Ye = ee) || void 0 === Ye || null === (te = Ye.getExtension("WEBGL_lose_context")) || void 0 === te || te.loseContext()
          } catch {}
        }
      }(), te
    }

    function se(ee) {
      const Pe = (0, qe.pageOperatingSystem)();
      return null === Pe ? null : function(ee, Pe, Ne) {
        const qe = "software_adapter" === ee.reason ? null : ee.adapter,
          ye = null === qe || "" === qe.vendor ? null : (0, Me.h)(qe.vendor, qe.architecture);
        return null !== ye && "other_intel" !== ye ? ye : Ye.has(Pe) ? null : Ne()
      }(ee, Pe, le)
    }
  },
  38841: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      e: () => Qe,
      i: () => se
    });
    var Me = Ne(961),
      qe = Ne(99),
      ye = Ne(815),
      Ye = Ne(1053);
    const te = new Set;

    function le() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : te;
      if (Ye.d) return;
      const Pe = (0, qe.pageOperatingSystem)();
      if ("android" !== Pe && "windows" !== Pe) return;
      if ("windows" === Pe) {
        if ((0, Ye.b)("webgl_default")) return;
        return ee => "qualcomm" === (0, qe.normaliseGpuVendor)((0, ye.d)(ee).vendor)
      }
      const Ne = (0, Me.s)();
      return null !== Ne && ee.has(Ne) ? ee => (0, Me.o)((0, ye.d)(ee).vendor, Ne) : void 0
    }

    function se(ee, Pe) {
      return "override" === ee ? () => !0 : Pe()
    }
    async function Qe() {
      try {
        const ee = le(),
          Pe = navigator.gpu;
        if (void 0 === ee || void 0 === Pe) return !1;
        const Ne = await (0, ye.n)(Pe, {
          seed: !1,
          compatibility: ee
        });
        return "string" !== typeof Ne && Ne.compatibility && !(0, ye.j)(Ne.adapter)
      } catch (ee) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ee), !1
      }
    }
  },
  41355: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      e: () => le
    });
    var Me = Ne(818);
    let qe = !1;

    function ye() {
      let ee = null;
      try {
        return ee = document.createElement("canvas").getContext("webgl2"), null !== ee
      } catch {
        return !1
      } finally {
        try {
          var Pe, Ne;
          null === (Pe = ee) || void 0 === Pe || null === (Ne = Pe.getExtension("WEBGL_lose_context")) || void 0 === Ne || Ne.loseContext()
        } catch {}
      }
    }

    function Ye() {
      "hidden" === document.visibilityState && (qe = !1, document.removeEventListener("visibilitychange", Ye))
    }

    function te() {
      qe || "visible" !== document.visibilityState || !(0, Me.p)() && !ye() || (qe = !0, document.addEventListener("visibilitychange", Ye))
    }

    function le() {
      return qe || ye()
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);