export const id = 295;
export const ids = [295];
export const modules = {
  41811: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU,
      e: () => FU
    });
    const nU = "renderer",
      FU = "bloxdRenderer"
  },
  41807: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => Ae,
      f: () => aj,
      g: () => Kj,
      h: () => ae,
      j: () => Sj,
      m: () => Gj,
      p: () => Ij,
      t: () => pe,
      w: () => Dj,
      A: () => Hj,
      E: () => qe,
      G: () => ee,
      J: () => ne,
      N: () => we,
      O: () => Te,
      S: () => We,
      W: () => yj,
      Y: () => rj,
      _: () => Xj,
      bb: () => cj,
      cb: () => sj,
      eb: () => mj,
      fb: () => Qj,
      hb: () => Mj,
      ib: () => xj,
      lb: () => ue,
      nb: () => vj,
      qb: () => bj,
      sb: () => Cj,
      ub: () => Pj,
      xb: () => dj,
      zb: () => Fj,
      Ab: () => Fe,
      Db: () => Wj,
      Hb: () => tj,
      Kb: () => Ke,
      Ob: () => hj,
      Ub: () => pj,
      Sb: () => Oj
    });
    var nU = eU(852),
      FU = eU(460),
      OU = eU(974),
      pU = eU(977),
      KU = eU(15),
      TU = eU(1731),
      wU = eU(1692),
      qU = eU(7107),
      uU = eU(41811),
      AU = eU(5874),
      lU = eU(113),
      JU = eU(843),
      WU = eU(858),
      aU = eU(1040),
      zU = eU(32),
      fU = eU(1032),
      tU = eU(823),
      HU = eU(5888),
      DU = eU(1070),
      RU = eU(1093),
      LU = eU(1019),
      SU = eU(1028),
      cU = eU(839),
      NU = eU(837),
      XU = eU(832),
      oU = eU(7970),
      EU = eU(41819),
      BU = eU(1167),
      ZU = eU(41826),
      rU = eU(41834),
      YU = eU(41843),
      IU = eU(41847),
      GU = eU(39315),
      hU = eU(41854);
    const VU = 64,
      yU = 5e3,
      iU = 8,
      gU = 4,
      QU = VU * gU,
      CU = [0, 0, 0, 255],
      mU = [{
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
      kU = 4,
      sU = [{
        x: 16,
        y: 16,
        color: mU[0].color
      }, {
        x: 48,
        y: 16,
        color: mU[1].color
      }, {
        x: 16,
        y: 48,
        color: mU[2].color
      }, {
        x: 48,
        y: 48,
        color: mU[3].color
      }, {
        x: 28,
        y: 28,
        color: mU[4].color
      }, {
        x: 35,
        y: 35,
        color: mU[4].color
      }, {
        x: 0,
        y: 0,
        color: CU
      }, {
        x: 63,
        y: 63,
        color: CU
      }, {
        x: 1,
        y: 32,
        color: CU
      }, {
        x: 32,
        y: 1,
        color: CU
      }, {
        x: 32,
        y: 62,
        color: CU
      }, {
        x: 62,
        y: 32,
        color: CU
      }],
      bU = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function MU(UU, jU) {
      const eU = "rgba8unorm";
      UU.pushErrorScope("validation");
      const nU = UU.createShaderModule({
          code: bU
        }),
        FU = UU.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: nU,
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
            module: nU,
            entryPoint: "fs",
            targets: [{
              format: eU
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        OU = (jU, eU) => {
          const nU = UU.createBuffer({
            size: eU.byteLength,
            usage: jU | GPUBufferUsage.COPY_DST
          });
          return UU.queue.writeBuffer(nU, 0, eU), nU
        },
        pU = OU(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        KU = OU(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        TU = OU(GPUBufferUsage.VERTEX, new Uint8Array(mU.flatMap((UU => {
          let {
            color: jU
          } = UU;
          return [...jU]
        })))),
        wU = OU(GPUBufferUsage.STORAGE, new Float32Array(mU.flatMap((UU => {
          let {
            rect: jU
          } = UU;
          return [...jU]
        })))),
        qU = UU.createBindGroup({
          layout: FU.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: wU
            }
          }]
        }),
        uU = UU => {
          UU.setPipeline(FU), UU.setBindGroup(0, qU), UU.setVertexBuffer(0, pU), UU.setVertexBuffer(1, TU), UU.setIndexBuffer(KU, "uint16")
        };
      let AU = null;
      if (jU) {
        const jU = UU.createRenderBundleEncoder({
          colorFormats: [eU],
          sampleCount: 4
        });
        uU(jU), jU.drawIndexedIndirect(OU(GPUBufferUsage.INDIRECT, new Uint32Array([6, kU, 0, 0, 0])), 0), AU = jU.finish()
      }
      const lU = [VU, VU],
        JU = UU.createTexture({
          size: lU,
          format: eU,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        WU = UU.createTexture({
          size: lU,
          format: eU,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        aU = UU.createBuffer({
          size: QU * VU,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        zU = UU.createCommandEncoder(),
        fU = zU.beginRenderPass({
          colorAttachments: [{
            view: JU.createView(),
            resolveTarget: WU.createView(),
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
      return uU(fU), null === AU ? fU.drawIndexed(6, kU) : (fU.executeBundles([AU]), uU(fU)), fU.drawIndexed(6, 1, 0, 0, kU), fU.end(), zU.copyTextureToBuffer({
        texture: WU
      }, {
        buffer: aU,
        bytesPerRow: QU
      }, lU), UU.queue.submit([zU.finish()]), null !== await UU.popErrorScope() ? "error" : (await aU.mapAsync(GPUMapMode.READ), new Uint8Array(aU.getMappedRange().slice(0)))
    }
    async function xU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yU,
        nU = null,
        FU = !1;
      const OU = async () => {
        const eU = await UU.requestAdapter({
          powerPreference: NU.b
        });
        if (null === eU) return "error";
        const OU = await eU.requestDevice();
        if (FU) return OU.destroy(), "timeout";
        nU = OU;
        const pU = nU.lost.then((() => "error")),
          KU = await Promise.race([MU(nU, jU), pU]);
        return "error" === KU ? "error" : function(UU) {
          return !(UU.length < QU * VU) && sU.every((jU => {
            let {
              x: eU,
              y: nU,
              color: FU
            } = jU;
            const OU = nU * QU + eU * gU;
            return FU.every(((jU, eU) => Math.abs(UU[OU + eU] - jU) <= iU))
          }))
        }(KU) ? "pass" : "misdraw"
      };
      try {
        return await (0, BU.j)(OU(), eU, `the old Intel draw check didn't settle in ${eU/1e3} s`)
      } catch (KU) {
        return KU instanceof BU.h ? (FU = !0, "timeout") : (console.warn("The old Intel draw check failed.", KU), "error")
      } finally {
        var pU;
        null === (pU = nU) || void 0 === pU || pU.destroy()
      }
    }
    const vU = "oldIntelDrawCheck";

    function PU() {
      try {
        return new URLSearchParams(window.location.search).has(vU)
      } catch {
        return !1
      }
    }
    async function dU(UU, jU) {
      const eU = navigator.gpu,
        nU = void 0 === eU ? "error" : await xU(eU, jU);
      return UU && (0, cU.B)(nU, jU), console.info(`Old Intel draw check: ${nU}.`), nU
    }
    var Uj = eU(41858);
    const jj = "bloxd-webgpuOffAfterLoss",
      ej = "context:webgl",
      nj = "probe:threw";

    function Fj(UU) {
      return UU.includes("Web page caused context loss and was blocked")
    }

    function Oj() {
      const UU = document.createElement("canvas");
      let jU = "";
      UU.addEventListener("webglcontextcreationerror", (UU => {
        jU = UU.statusMessage
      }));
      try {
        var eU, nU;
        null === (eU = UU.getContext("webgl")) || void 0 === eU || null === (nU = eU.getExtension("WEBGL_lose_context")) || void 0 === nU || nU.loseContext()
      } catch (FU) {
        return String(FU)
      }
      return jU
    }

    function pj(UU) {
      let jU;
      try {
        jU = UU.getContext("webgl", {
          powerPreference: NU.b
        })
      } catch {
        jU = null
      }
      if (null === jU) return null;
      let eU = null;
      try {
        const UU = jU.getParameter(jU.MAX_TEXTURE_SIZE);
        eU = "number" === typeof UU && UU > 0 ? UU : null
      } catch {
        eU = null
      }
      try {
        var nU;
        null === (nU = jU.getExtension("WEBGL_lose_context")) || void 0 === nU || nU.loseContext()
      } catch {}
      return eU
    }
    const Kj = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Tj = "mali_valhall",
      wj = "mali_bifrost",
      qj = "adreno_6",
      uj = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const Aj = new Set(["nvidia_pre_turing"]),
      lj = new Set(["intel_gen7_8"]),
      Jj = new Set(["intel_gen11"]);

    function Wj(UU, jU) {
      return lj.has(jU) || "chrome_os" === UU && Jj.has(jU)
    }
    const aj = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const zj = 2,
      fj = new Set(["powervr_rogue"]);

    function tj(UU, jU) {
      if ("chrome_os" !== UU) return !1;
      const eU = jU();
      return null !== eU && fj.has((0, pU.l)(eU.vendor, eU.renderer))
    }

    function Hj(UU) {
      return Aj.has(UU)
    }

    function Dj(UU, jU, eU) {
      if ("android_qualcomm" === UU && jU === qj && "mobileAndroid" === eU) return "adreno6_webgl2";
      if (!Kj.has(UU)) return null;
      if ("android_arm" === UU && jU === wj) return "bifrost_webgl2";
      if ("chromeos_intel" === UU) return "cros_intel_webgl2";
      const nU = "windows_intel_low" === UU ? uj.get(jU) : void 0;
      return void 0 !== nU ? nU : "android_arm" === UU && jU === Tj && "mobileAndroid" !== eU ? "webgpu_default" : "webgl_default"
    }

    function Rj(UU) {
      return Ej((() => {
        var jU, eU, nU, FU;
        const KU = null !== (jU = null === (eU = UU.info) || void 0 === eU ? void 0 : eU.vendor) && void 0 !== jU ? jU : "";
        return "windows" === (0, lU.getOperatingSystem)() && "" !== KU && "intel" !== (0, lU.normaliseGpuVendor)(KU) ? null : ((0, lU.seedGpuVendor)(KU), (0, RU.p)() ? "webgl_default" : Dj((0, OU.g)(), function(UU, jU, eU) {
          return eU !== wj || "" !== UU && !(0, pU.q)(UU, wj) ? (0, pU.h)(UU, jU) : wj
        }(KU, null !== (nU = null === (FU = UU.info) || void 0 === FU ? void 0 : FU.architecture) && void 0 !== nU ? nU : "", (0, pU.u)()), WU.siteUsed))
      }))
    }

    function Lj(UU) {
      return Ej((() => {
        var jU;
        const eU = function(UU, jU, eU) {
          const nU = jU.architecture.toLowerCase(),
            FU = UU => "" === nU || UU.includes(nU);
          if ("windows" !== UU || "amd" !== (0, lU.normaliseGpuVendor)(jU.vendor) || ![...aj.values()].some(FU)) return !1;
          const pU = eU(),
            KU = null === pU ? void 0 : (0, OU.l)(pU.renderer),
            TU = void 0 === KU ? void 0 : aj.get(KU);
          return void 0 !== TU && FU(TU)
        }(null !== (jU = (0, lU.pageOperatingSystem)()) && void 0 !== jU ? jU : "other", UU, (() => {
          var UU;
          return null !== (UU = (0, NU.h)()) && void 0 !== UU ? UU : (0, NU.x)()
        }));
        if (!eU) return null;
        const FU = JU.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== FU && nU.ub.has(FU) ? "vega_webgl2" : FU
      }))
    }

    function Sj() {
      var UU;
      return {
        gpu: null !== (UU = navigator.gpu) && void 0 !== UU ? UU : null,
        webgl2: hU.g,
        webgl1: () => function(UU) {
          let jU, eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EU.e;
          try {
            jU = UU.getContext("webgl")
          } catch {
            jU = null
          }
          if (null === jU) return [ej];
          const nU = [];
          try {
            for (const FU of eU.extensions) null === jU.getExtension(FU) && nU.push(FU);
            for (const [FU, OU] of Object.entries(eU.limits)) {
              const UU = jU[FU],
                eU = "number" === typeof UU ? jU.getParameter(UU) : null;
              ("number" !== typeof eU || eU < OU) && nU.push(`limit:${FU}`)
            }
            const UU = jU.getShaderPrecisionFormat(jU.VERTEX_SHADER, jU.HIGH_FLOAT);
            (null === UU || UU.precision < eU.vertexHighFloatBits) && nU.push("precision:vertex_high_float")
          } catch {
            nU.push(nj)
          }
          try {
            var FU;
            null === (FU = jU.getExtension("WEBGL_lose_context")) || void 0 === FU || FU.loseContext()
          } catch {}
          return nU
        }(document.createElement("canvas")),
        webgl1First: () => Bj((() => tj((0, lU.getOperatingSystem)(), NU.x))),
        offAfterLoss: UU => Bj((() => UU ? (0, fU.P)() : KU.e.isWebGpuOffAfterLoss())),
        fewWasmMemories: SU.d,
        firefox148: LU.d,
        winOldChromium: () => DU.p,
        oldIntelDriver: UU => Bj((() => (0, tU.f)(UU))),
        intelGen9: UU => Bj((() => (0, tU.u)(UU))),
        storeIntelGen9Verdict: UU => {
          zU.g.setItem(tU.T, UU)
        },
        gpuClassWebGlArm: Rj,
        storeGpuClassVerdict: UU => {
          zU.g.setItem(tU.R, UU)
        },
        gpuClassOnWebGl: UU => (0, DU.b)(UU),
        webGlDefaultFamily: UU => {
          var jU;
          const eU = (0, pU.h)(UU.vendor, UU.architecture);
          return Wj(null !== (jU = (0, lU.pageOperatingSystem)()) && void 0 !== jU ? jU : "other", eU) || "vega_webgl2" === Lj(UU)
        },
        storeWebGlDefaultFamilyVerdict: UU => {
          zU.g.setItem(tU.X, UU);
          const jU = Bj((() => {
            if ("chrome_os" !== (0, lU.pageOperatingSystem)()) return !1;
            const jU = zU.g.getItem(tU.R),
              eU = (0, NU.g)();
            return (0, HU.h)({
              gpuClass: (0, OU.g)(),
              webGpuSettingOn: !0 === zU.g.getItem(FU.wc),
              classVerdict: jU,
              classVerdictOnWebGl: (0, DU.b)(jU),
              familyVerdictOnWebGl: UU,
              adapterFamily: null === eU ? null : (0, pU.h)(eU.vendor, eU.architecture)
            })
          }));
          (0, HU.i)(jU)
        },
        vegaWebGpuArm: Lj,
        storeOldIntelSeen: cU.e,
        oldIntelDefault: () => (0, cU.h)(),
        oldIntelDrawCheck: dU,
        drawsIndirect: (UU, jU) => !0 !== Ej((() => jU ? gj(UU) : ij(UU, window.location.search))),
        oldIntelPassDirect: cU.l,
        drawCheckAsked: PU,
        override: () => {
          var UU, jU;
          const eU = oj();
          return Nj ??= null !== (UU = null === eU || void 0 === eU ? void 0 : eU.from) && void 0 !== UU ? UU : null, null !== (jU = null === eU || void 0 === eU ? void 0 : eU.asked) && void 0 !== jU ? jU : null
        },
        claimed: () => {
          const UU = Zj((0, wU.h)());
          return "webgpu" === UU && (0, RU.p)() ? null : UU
        },
        webGpuSetting: () => {
          if ((0, RU.p)()) return null;
          const UU = zU.g.getItem(FU.wc);
          return "boolean" === typeof UU ? UU : null
        },
        heldBack: () => DU.e,
        storeHoldbackSpared: UU => {
          zU.g.setItem(tU.J, UU)
        },
        intelGen9OnWebGl: () => DU.h,
        XA: () => Bj((() => (0, AU.d)(lU.featureFlags.settings.canUseShaderPacks))),
        windows: () => Bj((() => "windows" === (0, lU.getOperatingSystem)())),
        defaultCompatibility: GU.d
      }
    }

    function cj() {
      var UU, jU;
      return null !== (UU = null === (jU = oj(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === jU ? void 0 : jU.asked) && void 0 !== UU ? UU : null
    }
    let Nj = null;

    function Xj() {
      return Nj
    }

    function oj() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, TU.k)("render") && "webgl1" === (0, TU.i)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const jU = [
        ["url", () => new URLSearchParams(window.location.search).get(uU.b)],
        ["key", () => zU.g.getItem(uU.e)],
        ["legacy", () => {
          const jU = localStorage.getItem(jj);
          return null !== jU && UU && localStorage.removeItem(jj), "1" === jU ? "webgl2" : null
        }]
      ];
      for (const [eU, nU] of jU) {
        let UU = null;
        try {
          UU = Zj(nU())
        } catch {}
        if (null !== UU) return {
          asked: UU,
          from: eU
        }
      }
      return null
    }

    function Ej(UU) {
      try {
        return UU()
      } catch {
        return null
      }
    }

    function Bj(UU) {
      try {
        return UU()
      } catch {
        return !1
      }
    }

    function Zj(UU) {
      return "lite" === UU ? "webgpu" : "webgl2" === UU || "babylon" === UU ? "webgl" : null
    }

    function rj(UU) {
      return "none" === UU || "compatibility_mode" === UU
    }
    async function Yj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sj();
      const jU = await async function(UU) {
        var jU, eU, nU, FU, OU, KU, TU, wU, qU, uU;
        const AU = hj(UU),
          {
            source: lU
          } = AU,
          JU = !AU.asked,
          WU = "gpu" in AU && AU.heldBack,
          aU = function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return WU && !rj(UU) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: lU
            } : {
              reason: UU,
              adapter: jU,
              source: lU
            }
          };
        if (!("gpu" in AU)) return aU(AU.refused);
        let zU;
        try {
          zU = await (0, BU.j)((0, XU.n)(AU.gpu, {
            compatibility: Gj(UU, AU)
          }), le, `requestAdapter didn't settle in ${le/1e3} s`)
        } catch {
          return aU("adapter_error")
        }
        if ("string" === typeof zU) return aU(zU);
        const {
          adapter: fU,
          compatibility: tU
        } = zU, HU = (0, XU.b)(fU);
        if ((0, XU.g)(fU)) return aU("software_adapter", HU);
        const DU = UU.windows() && Hj((0, pU.h)(HU.vendor, HU.architecture));
        if (UU.storeHoldbackSpared(DU), WU && !DU) return aU("webgl_holdback");
        const RU = UU.intelGen9(fU);
        UU.storeIntelGen9Verdict(RU);
        const LU = RU ? null : UU.gpuClassWebGlArm(fU);
        UU.storeGpuClassVerdict(null !== LU && void 0 !== LU && LU);
        const SU = UU.webGlDefaultFamily(HU);
        UU.storeWebGlDefaultFamilyVerdict(SU);
        const NU = UU.oldIntelDriver(fU);
        null === (jU = UU.storeOldIntelSeen) || void 0 === jU || jU.call(UU, NU);
        const oU = JU && NU ? null !== (eU = null === (nU = UU.oldIntelDefault) || void 0 === nU ? void 0 : nU.call(UU)) && void 0 !== eU ? eU : "webgl2" : null,
          EU = null === oU ? null : (0, cU.s)(oU);
        if (null !== EU) return aU(EU, HU);
        const ZU = aU(null !== (FU = Ij(lU, {
            intelGen9: RU,
            webGlArm: LU,
            webGlDefaultFamily: SU
          }, UU)) && void 0 !== FU ? FU : tU ? "compatibility_mode" : "none", HU),
          rU = rj(ZU.reason),
          YU = rU && null !== (OU = null === (KU = UU.vegaWebGpuArm) || void 0 === KU ? void 0 : KU.call(UU, HU)) && void 0 !== OU ? OU : null,
          IU = null === YU || "vega_webgl2" === YU ? ZU : {
            ...ZU,
            vegaArm: YU
          },
          GU = {
            backend: "webgpu",
            ...IU
          },
          hU = !rU || "check" !== oU && "passed" !== oU ? null : null === (TU = null === (wU = UU.drawsIndirect) || void 0 === wU ? void 0 : wU.call(UU, GU, !0)) || void 0 === TU || TU,
          VU = "passed" === oU && !0 === hU && !0 === (null === (qU = UU.oldIntelPassDirect) || void 0 === qU ? void 0 : qU.call(UU)),
          yU = rU && ("check" === oU || VU);
        if (rU && (yU || !0 === (null === (uU = UU.drawCheckAsked) || void 0 === uU ? void 0 : uU.call(UU)))) {
          var iU, gU, QU, CU;
          const jU = null === (iU = yU ? hU : null === (gU = UU.drawsIndirect) || void 0 === gU ? void 0 : gU.call(UU, GU, !1)) || void 0 === iU || iU;
          if ("pass" !== (null !== (QU = await (null === (CU = UU.oldIntelDrawCheck) || void 0 === CU ? void 0 : CU.call(UU, yU, jU))) && void 0 !== QU ? QU : "error")) return aU("old_intel_selftest", HU)
        }
        return IU
      }(UU).finally(cU.A);
      if (rj(jU.reason)) return {
        backend: "webgpu",
        ...jU
      };
      const eU = "webgl1" === UU.override(),
        nU = "not_requested" === jU.reason && ("override" === jU.source || "claim" === jU.source),
        FU = !eU && !nU && UU.webgl1First();
      if (!eU && !FU && UU.webgl2()) return {
        backend: "webgl",
        ...jU
      };
      const OU = UU.webgl1();
      return 0 === OU.length ? {
        backend: "webgl1",
        ...jU
      } : FU && UU.webgl2() ? {
        backend: "webgl",
        ...jU
      } : {
        missing: OU
      }
    }

    function Ij(UU, jU, eU) {
      let {
        intelGen9: nU,
        webGlArm: FU,
        webGlDefaultFamily: OU
      } = jU;
      return "default" !== UU ? null : nU && eU.intelGen9OnWebGl() ? "intel_gen9" : null !== FU && eU.gpuClassOnWebGl(FU) ? "gpu_class_webgl" : OU ? "gpu_wasm_arm" : null
    }

    function Gj(UU, jU) {
      let {
        source: eU
      } = jU;
      return "pack" === eU || "claim" === eU ? void 0 : (0, GU.i)(eU, UU.defaultCompatibility)
    }

    function hj(UU) {
      const jU = UU.override(),
        eU = UU.webGpuSetting(),
        nU = null === jU && !0 !== eU && UU.XA(),
        FU = null !== jU || null !== eU || nU ? null : UU.claimed(),
        OU = null !== jU ? "override" : !0 === eU ? "setting" : nU ? "pack" : !1 === eU ? "setting" : null !== FU ? "claim" : "default",
        pU = function(UU) {
          return "override" === UU || "setting" === UU
        }(OU);
      if ("webgl" === jU || "webgl1" === jU || "webgl" === FU || "setting" === OU && !1 === eU) return {
        source: OU,
        asked: pU,
        refused: "not_requested"
      };
      if (!UU.gpu) return {
        source: OU,
        asked: pU,
        refused: "no_webgpu_api"
      };
      const KU = "default" === OU && UU.heldBack();
      if (KU && !UU.windows()) return {
        source: OU,
        asked: pU,
        refused: "webgl_holdback"
      };
      const TU = pU ? null : function(UU, jU) {
        if (UU.offAfterLoss("pack" === jU)) return "off_after_loss";
        if (UU.fewWasmMemories()) return "few_wasm_memories";
        if (UU.firefox148()) return "firefox_148";
        return "default" === jU && UU.winOldChromium() ? "win_old_chromium" : null
      }(UU, OU);
      return null !== TU ? {
        source: OU,
        asked: pU,
        refused: KU ? "webgl_holdback" : TU
      } : {
        source: OU,
        asked: pU,
        heldBack: KU,
        gpu: UU.gpu
      }
    }
    let Vj = !1;
    async function yj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sj();
      if (null === UU) return null;
      const eU = await Yj(jU);
      return Vj = !("missing" in eU) && "webgpu" === eU.backend && "claim" === eU.source, "missing" in eU ? eU : {
        ...eU,
        load: UU[eU.backend]
      }
    }

    function ij(UU, jU, eU) {
      var nU;
      return "webgpu" === UU.backend && (null !== (nU = je(UU, jU, "indirectDraws", "off", "on")) && void 0 !== nU ? nU : gj(UU, eU))
    }

    function gj(UU, jU) {
      return "vega_webgpu_no_indirect" === UU.vegaArm || (!(null === UU.adapter || !(0, tU.z)(UU.adapter, jU) || "gen9_no_indirect" !== JU.c.intel_gen9_indirect_v1) || (!(null === UU.adapter || !(0, tU.x)(UU.adapter, jU)) || null))
    }
    async function Qj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sj().gpu,
        nU = arguments.length > 3 ? arguments[3] : void 0;
      const FU = ij(UU, jU, nU);
      if (null !== FU) return FU;
      if (null === eU) return !1;
      try {
        var OU;
        const UU = await (0, BU.j)(eU.requestAdapter({
          powerPreference: "low-power"
        }).then((async UU => (null !== UU && await (0, XU.e)(UU), UU))), le, `the low-power requestAdapter didn't settle in ${le/1e3} s`);
        return (0, tU.x)(null !== (OU = null === UU || void 0 === UU ? void 0 : UU.info) && void 0 !== OU ? OU : {}, nU)
      } catch (pU) {
        return pU instanceof BU.h
      }
    }

    function Cj(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, lU.pageOperatingSystem)();
      if ("webgpu" !== UU.backend) return !1;
      const FU = je(UU, jU, "terrainFetch", "texture", "storage");
      return null !== FU ? FU : null !== UU.adapter && ((0, tU.o)(UU.adapter, eU) || (0, tU.k)(UU.adapter, nU))
    }

    function mj(UU, jU) {
      if ("webgpu" !== UU.backend) return !1;
      const eU = je(UU, jU, "skyOrder", "early", "last");
      return null !== eU ? eU : null !== UU.adapter && (0, pU.h)(UU.adapter.vendor, UU.adapter.architecture) === Tj
    }
    const kj = new Set(["android", "chrome_os", "linux"]);

    function sj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, lU.pageOperatingSystem)();
      if ("webgpu" !== UU.backend) return !1;
      const nU = je(UU, jU, "uploadCopies", "off", "on");
      return null !== nU ? nU : !("compatibility_mode" !== UU.reason || null === eU || !kj.has(eU)) || null !== UU.adapter && "powervr_rogue" === (0, pU.h)(UU.adapter.vendor, UU.adapter.architecture)
    }

    function bj(UU, jU, eU) {
      if ("webgpu" !== UU.backend) return !1;
      const nU = je(UU, jU, "sceneDepth", "off", "on");
      return null !== nU ? nU : null !== UU.adapter && (0, tU.s)(UU.adapter, eU)
    }

    function Mj(UU, jU) {
      return "webgl" === UU.backend ? je(UU, jU, "instancedTerrain", "1", "0") : null
    }

    function xj(UU, jU) {
      return "webgl" === UU.backend ? je(UU, jU, "lifeformFold", "1", "0") : null
    }

    function vj(UU, jU) {
      if ("webgl" === UU.backend) {
        var eU;
        const nU = !0 === je(UU, jU, "glFenceTrim", "on", "off"),
          FU = !0 === je(UU, jU, "constantArrays", "on", "off"),
          OU = null !== (eU = je(UU, jU, "particleRecords", "inst", "tex")) && void 0 !== eU ? eU : "inst" === JU.c.infernal_records_inst_v1;
        return (nU ? IU.f : 0) | (FU ? IU.d : 0) | (OU ? IU.k : 0)
      }
      if ("webgpu" === UU.backend) {
        return (!0 === je(UU, jU, "gpuWorkDoneTrim", "on", "off") ? IU.j : 0) | ("vega_webgpu_pacing" === UU.vegaArm ? IU.m : 0)
      }
      return 0
    }

    function Pj(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, lU.pageOperatingSystem)();
      if ("webgl" !== UU.backend) return 0;
      const nU = je(UU, jU, "vaoPool", "1", "0");
      if (!(null !== nU && void 0 !== nU ? nU : "ios" === eU)) return 0;
      const FU = !0 === je(UU, jU, "vaoPoolSize", "256", "64");
      return IU.t | (FU ? IU.p : 0)
    }

    function dj(UU, jU) {
      return "webgpu" !== UU.backend || jU && (null === UU.adapter || !(0, fU.R)(UU.adapter))
    }

    function Ue(UU, jU, eU, nU) {
      const FU = new URLSearchParams(jU).get(eU),
        OU = null !== FU && void 0 !== FU ? FU : null === UU ? null : (0, wU.g)(eU);
      return null !== OU && nU(OU) ? (Vj ||= null === FU && "webgpu" === (null === UU || void 0 === UU ? void 0 : UU.backend), OU) : null
    }

    function je(UU, jU, eU, nU, FU) {
      const OU = Ue(UU, jU, eU, (UU => UU === nU || UU === FU));
      return null === OU ? null : OU === nU
    }

    function ee(UU) {
      return null !== UU && "missing" in UU
    }

    function ne(UU) {
      return 1 === UU.missing.length && UU.missing[0] === ej
    }

    function Fe(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Ke(),
        eU = arguments.length > 2 ? arguments[2] : void 0;
      return jU ? function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU.e,
          eU = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const nU = "start_failed" === UU || "pipeline_failed" === UU,
            FU = (0, Uj.l)(UU, eU),
            OU = jU.turnOffWebGpuAfterDeviceLoss(nU ? "visible" : (0, fU.o)((0, aU.e)()), nU, FU);
          return Vj && (0, wU.r)("webgpuLoss"), jU.isWebGpuOffAfterLoss() && "webgpu" === Zj(zU.g.getItem(uU.e)) && zU.g.removeItem(uU.e), (0, TU.k)("webgpuloss") && (0, qU.c)((jU => {
            var eU;
            jU.noteWebGpuLoss("wasm", OU ? UU : `${UU}, which storage didn't keep`, null !== (eU = FU.message) && void 0 !== eU ? eU : null)
          })), OU
        } catch {
          return !1
        }
      }(UU, KU.e, eU) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Oe = "framePacing";

    function pe(UU, jU) {
      const eU = Ue("webgpu" === (null === jU || void 0 === jU ? void 0 : jU.backend) ? jU : null, UU, Oe, (UU => /^\d{1,9}$/.test(UU)));
      return null !== eU ? Number(eU) : "webgpu" === (null === jU || void 0 === jU ? void 0 : jU.backend) && "vega_webgpu_pacing" === jU.vegaArm ? zj : void 0
    }

    function Ke() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === Zj(new URLSearchParams(UU).get(uU.b))
      } catch {
        return !1
      }
    }

    function Te(UU) {
      return !!we(UU) || UU instanceof Error && !(UU instanceof WebAssembly.RuntimeError) && UU.message.startsWith(`${oU.n.RenderSurfaceUnusable}:`)
    }

    function we(UU) {
      const {
        name: jU,
        message: eU
      } = null !== UU && void 0 !== UU ? UU : {};
      return "InvalidStateError" === jU && "string" === typeof eU && eU.startsWith("GPUDevice.")
    }

    function qe(UU) {
      const jU = UU;
      return "function" === typeof jU.S_ && "function" === typeof jU.E_ ? jU : null
    }

    function ue(UU) {
      return "function" === typeof UU.Ol ? UU : null
    }
    const Ae = "openRenderer";
    const le = 5e3,
      Je = 15e3;
    async function We(UU, jU, eU, nU, FU, OU) {
      const pU = () => (0, BU.j)(function(UU, jU, eU, nU, FU, OU) {
          const pU = (0, ZU.h)(UU, jU, (() => UU.Ol(eU, nU, FU, OU.indirectHangs, OU.storagePullBreaks, OU.splitPassBreaks, OU.earlySky, OU.instancedTerrain, OU.cellLight, OU.framesAhead, OU.webGpuRestores, OU.bufferCopiesCrash, OU.khrWarmLinks, OU.heldFrames, OU.lifeformFold, OU.underwaterTwins, OU.khrWarmGate, OU.iosWebKit15))),
            {
              firstVertex: KU
            } = OU;
          return void 0 === KU ? pU : pU.then((UU => ((0, YU.d)(eU, KU), UU)))
        }(UU, jU, eU, nU, FU, OU), Je, `${oU.n.RenderSurfaceUnusable}: the renderer didn't open in ${Je/1e3} s`, ze),
        KU = new rU.g(eU);
      try {
        return await pU()
      } catch (TU) {
        if (!(0, rU.j)(TU)) throw TU;
        const UU = await KU.waitForRestore();
        if ("restored" !== UU) throw TU.message += "not_restored" === UU ? `; not restored in ${rU.e/1e3} s` : "; no loss event", TU;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await pU()
      } finally {
        KU.stop()
      }
    }
    async function ae(UU, jU, eU, nU, FU, OU) {
      if ("function" !== typeof UU.MUU) throw new Error("this core has no set_renderer");
      const pU = await We(jU, Ae, eU, FU, nU, OU);
      try {
        UU.MUU(pU)
      } catch (KU) {
        throw ze(pU), KU
      }
    }

    function ze(UU) {
      try {
        UU.free()
      } catch {}
    }
  },
  41819: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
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
  41864: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      f: () => zU,
      g: () => KU
    });
    var nU = eU(7771),
      FU = eU(5829),
      OU = eU(1118),
      pU = eU(5894);

    function KU() {
      return (0, FU.f)() || (0, pU.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, OU.h)() ? "low" : "classic"
    }
    const TU = {
        classic: 0,
        low: 1
      },
      wU = 0,
      qU = 1,
      uU = 2,
      AU = 3,
      lU = {
        [qU]: "another build's",
        [uU]: "altered",
        [AU]: "not a look's file"
      },
      JU = {};

    function WU(UU) {
      const jU = JU[UU] ??= ("low" === UU ? eU.e(47).then((() => eU.t(46683, 17))) : eU.e(46).then((() => eU.t(46688, 17)))).then((UU => {
        let {
          default: jU
        } = UU;
        return jU
      }));
      return jU.catch((() => {
        JU[UU] === jU && delete JU[UU]
      })), jU
    }
    class aU {
      constructor(UU) {
        this.module = UU, this.loading = {}
      }
      eD() {
        return this.module.eD()
      }
      loaded(UU) {
        return this.module.ojU(TU[UU])
      }
      ensure(UU) {
        if (this.loaded(UU)) return Promise.resolve();
        const jU = this.loading[UU] ??= WU(UU).then((jU => {
          var eU;
          const FU = this.module.EjU(TU[UU], jU);
          if (FU !== wU) throw FU === uU && (0, nU.r)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${UU} look's file was refused (${null!==(eU=lU[FU])&&void 0!==eU?eU:FU})`)
        }));
        return jU.catch((() => {
          this.loading[UU] === jU && delete this.loading[UU]
        })), jU
      }
    }

    function zU(UU) {
      const jU = UU;
      return "function" !== typeof jU.EjU || "function" !== typeof jU.ojU ? null : new aU(jU)
    }
  },
  41834: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      g: () => pU,
      j: () => FU,
      n: () => OU
    });
    const nU = 1e4;

    function FU(UU) {
      return UU instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(UU.message)
    }

    function OU(UU) {
      return UU instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(UU.message)
    }
    class pU {
      constructor(UU) {
        var jU, eU;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = UU => {
          var jU;
          UU.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (jU = this.wake) || void 0 === jU || jU.call(this)
        }, this.onRestored = () => {
          var UU;
          this.restoredSeen = !0, null === (UU = this.wake) || void 0 === UU || UU.call(this)
        };
        const nU = UU;
        this.target = "function" === typeof(null === nU || void 0 === nU ? void 0 : nU.addEventListener) && "function" === typeof nU.removeEventListener ? nU : null, null === (jU = this.target) || void 0 === jU || jU.addEventListener("webglcontextlost", this.onLost), null === (eU = this.target) || void 0 === eU || eU.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const UU = Date.now();
        return new Promise((jU => {
          let eU = null;
          const FU = UU => {
              this.wake = null, null !== eU && clearTimeout(eU), jU(UU)
            },
            OU = () => {
              if (this.restoredSeen) return void FU("restored");
              null !== eU && clearTimeout(eU);
              const jU = Date.now() - UU,
                pU = this.lossSeen ? nU : 1e3;
              jU >= pU ? FU(this.lossSeen ? "not_restored" : "no_loss_event") : eU = setTimeout(OU, pU - jU)
            };
          this.wake = OU, OU()
        }))
      }
      stop() {
        var UU, jU;
        this.wake = null, null === (UU = this.target) || void 0 === UU || UU.removeEventListener("webglcontextlost", this.onLost), null === (jU = this.target) || void 0 === jU || jU.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41847: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => qU,
      f: () => TU,
      j: () => wU,
      k: () => JU,
      m: () => lU,
      p: () => AU,
      t: () => uU,
      v: () => aU,
      y: () => WU
    });
    var nU = eU(843),
      FU = eU(113);
    const OU = 1,
      pU = 2,
      KU = 3,
      TU = 4,
      wU = 8,
      qU = 16,
      uU = 32,
      AU = 64,
      lU = 128,
      JU = 512;

    function WU(UU, jU) {
      return 0 === jU ? UU : (null !== UU && void 0 !== UU ? UU : 0) | jU
    }

    function aU(UU) {
      var jU;
      const eU = (0, FU.pageOperatingSystem)();
      return null !== (jU = function(UU, jU, eU, nU) {
        if ("android" === jU && !eU) return "flush" === nU ? "webgl" === UU ? OU : void 0 : "pause_compiles" !== nU || "webgl" !== UU && "webgpu" !== UU ? void 0 : pU
      }(UU, eU, (0, FU.isMobileApp)(), nU.c.android_held_frames_v1)) && void 0 !== jU ? jU : function(UU, jU, eU) {
        return "windows" !== jU || "webgl" !== UU && "webgpu" !== UU || "capped" !== eU ? void 0 : KU
      }(UU, eU, nU.c.cpu_warm_links_v1)
    }
  },
  41801: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => Oj,
      g: () => PU,
      k: () => uj,
      o: () => MU,
      s: () => lj,
      v: () => wj,
      w: () => bU,
      A: () => vU,
      C: () => kU,
      F: () => jj,
      H: () => nj,
      L: () => tj,
      M: () => fj,
      N: () => Tj,
      R: () => dU,
      S: () => pj,
      U: () => Hj,
      Y: () => Kj,
      Z: () => Jj,
      bb: () => qj,
      fb: () => Fj,
      jb: () => Dj
    });
    var nU = eU(144),
      FU = eU(15),
      OU = eU(6722),
      pU = eU(113),
      KU = eU(837),
      TU = eU(2543),
      wU = eU(1040),
      qU = eU(32),
      uU = eU(2539),
      AU = eU(1028),
      lU = eU(41807),
      JU = eU(41864),
      WU = eU(41843),
      aU = eU(41868),
      zU = eU(41847),
      fU = eU(843),
      tU = eU(41890);
    const HU = 1,
      DU = new Set(["intel_gen7_8", "intel_gen9"]),
      RU = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      LU = DU;

    function SU(UU) {
      return function(UU, jU, eU, nU) {
        if ("webgl" !== UU || "windows" !== jU) return;
        const FU = nU();
        return null !== FU && (DU.has(FU) || RU.has(FU) && "capped" === eU) ? HU : void 0
      }(UU.backend, (0, pU.pageOperatingSystem)(), fU.c.khr_warm_links_v1, (() => (0, tU.b)(UU)))
    }

    function cU(UU) {
      return function(UU, jU, eU) {
        if ("android" === jU) return !1;
        if ("webgl" !== UU || "windows" !== jU) return;
        const nU = eU();
        return (null === nU || !LU.has(nU)) && void 0
      }(UU.backend, (0, pU.pageOperatingSystem)(), (() => (0, tU.b)(UU)))
    }
    var NU = eU(41898),
      XU = (eU(41928), eU(42025)),
      oU = eU(974),
      EU = eU(977),
      BU = eU(858),
      ZU = eU(906);
    const rU = new Set(["windows", "macos", "chrome_os"]);

    function YU() {
      const UU = (0, pU.getOperatingSystem)();
      if ((0, pU.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === UU ? "ios" : "other",
        os: UU
      };
      if (!(0, pU.isBlink)() || !rU.has(UU)) return null;
      const jU = (0, KU.r)();
      if (!jU || "none" !== (0, ZU.b)(jU)) return null;
      const eU = (0, EU.l)(jU.vendor, jU.renderer),
        nU = (0, oU.o)("");
      return "unknown" === eU || "other" === eU || null === nU ? null : {
        vendor: (0, pU.normaliseGpuVendor)(jU.vendor),
        family: eU,
        gpuClass: nU,
        os: UU
      }
    }

    function IU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, lU.j)(),
          override: () => (0, lU.bb)(!1)
        },
        jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YU;
      try {
        const eU = jU();
        if (null === eU) return !1;
        const nU = (0, lU.Ob)(UU);
        if (!("gpu" in nU) || nU.heldBack && (!UU.windows() || !(0, lU.A)(eU.family))) return !1;
        if ("windows" === eU.os && "qualcomm" === eU.vendor && void 0 === (0, lU.m)(UU, nU)) return !1;
        const FU = "windows" === eU.os && "intel_gen9" === eU.family,
          OU = {
            intelGen9: FU,
            webGlArm: FU ? null : (0, lU.w)(eU.gpuClass, eU.family, BU.siteUsed),
            webGlDefaultFamily: (0, lU.Db)(eU.os, eU.family)
          };
        return null === (0, lU.p)(nU.source, OU, UU)
      } catch (eU) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", eU), !1
      }
    }
    var GU = eU(41918),
      hU = eU(2323),
      VU = eU(1061);

    function yU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (UU) {
        case "override":
          return `override:${null!==jU&&void 0!==jU?jU:"unknown"}`;
        case "setting":
          return `setting:${(0,VU.n)(!1,eU)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return UU;
        default:
          return UU
      }
    }
    var iU = eU(41854);
    const gU = "wasmJoinBuild";
    let QU = null,
      CU = null,
      mU = null;

    function kU(UU) {
      mU = UU
    }
    let sU = !1;

    function bU() {
      sU = !0
    }

    function MU() {
      return sU
    }
    let xU = !1;

    function vU() {
      xU = !0
    }

    function PU() {
      return xU
    }

    function dU() {
      return mU
    }
    let Uj = null;

    function jj(UU) {
      Uj = UU, (0, wU.c)(UU), uU.e.noteOpened()
    }
    const ej = "wasmClientRenderLost";

    function nj() {
      qU.h.setItem(ej, !0)
    }

    function Fj() {
      return !0 === qU.h.getItem(ej)
    }

    function Oj() {
      Uj = null
    }

    function pj() {
      return Uj
    }

    function Kj() {
      if (null === QU) {
        qU.g.removeItem("wasmLastPick"), qU.g.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, wU.f)(), QU = (0, AU.o)().then((() => (0, lU.W)(NU.e))).then((UU => (uU.e.notePick(UU, (0, pU.pageOperatingSystem)()), function(UU) {
          if (null !== UU && !("missing" in UU) && "not_requested" === UU.reason) try {
            (0, hU.e)({
              id: "device.webgpu_not_requested",
              value: yU(UU.source, (0, lU._)())
            })
          } catch (jU) {
            console.error("Failed to report device.webgpu_not_requested", jU)
          }
        }(UU), eU.e(365).then((() => eU(46676))).then((UU => {
          let {
            scheduleWebGpuOffReset: jU
          } = UU;
          jU()
        }), (UU => {
          console.warn("The WebGPU setting's off reset didn't load", UU)
        })), null === UU || (0, lU.G)(UU) || (CU = XU.c[UU.backend], FU.e.followGameGpu("webgpu" === UU.backend ? UU.adapter : null), "webgpu" === UU.backend && (0, GU.h)()), UU)))
      }
      return QU
    }

    function Tj() {
      return CU
    }

    function wj(UU) {
      return UU ? UU.load() : Promise.resolve().then((function() {
        var UU = new Error("Cannot find module '@bloxd/wasm/client'");
        throw UU.code = "MODULE_NOT_FOUND", UU
      })).then((UU => UU.bloxdWasmClient))
    }

    function qj(UU) {
      qU.g.setItem(gU, UU)
    }

    function uj() {
      return null !== qU.g.getItem(gU)
    }

    function Aj(UU, jU) {
      const eU = qU.g.getItem(gU);
      return null === eU ? function(UU) {
        if (!1 === (0, KU.n)()) return "webgl1";
        if (void 0 !== (0, nU.c)(UU, "webgpu") && IU()) return "webgpu";
        return function() {
          try {
            return (0, lU.Hb)((0, pU.getOperatingSystem)(), KU.h)
          } catch (UU) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", UU), !1
          }
        }() ? "webgl1" : "webgl"
      }(UU) : "none" === eU ? null : "string" === typeof eU && void 0 !== (0, nU.c)(UU, eU) ? eU : (jU && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(eU)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function lj() {
      if (null === NU.e) return wj(null);
      const UU = Aj(NU.e, !0);
      return "webgl" === UU && (0, JU.e)((0, JU.g)()).catch((() => {})), null === UU ? null : NU.e[UU]()
    }

    function Jj() {
      if (null !== QU || null === NU.e) return;
      const UU = Aj(NU.e, !1);
      ("webgl" === UU || "webgpu" === UU && (0, KU.l)()) && (0, iU.e)()
    }
    let Wj = null,
      aj = null,
      zj = null;

    function fj() {
      return Wj ??= Kj().then((async UU => {
        const jU = null !== UU && !(0, lU.G)(UU),
          eU = jU ? SU(UU) : void 0,
          nU = {
            indirectHangs: jU && await (0, lU.fb)(UU, window.location.search),
            storagePullBreaks: jU && (0, lU.sb)(UU, window.location.search),
            splitPassBreaks: jU && (0, lU.qb)(UU, window.location.search),
            earlySky: jU && (0, lU.eb)(UU, window.location.search),
            instancedTerrain: jU ? (0, lU.hb)(UU, window.location.search) : null,
            cellLight: jU && await (0, OU.h)("cellLight"),
            framesAhead: (0, lU.t)(window.location.search, jU ? UU : null),
            webGpuRestores: !jU || (0, lU.xb)(UU, (0, aU.d)()),
            bufferCopiesCrash: jU && (0, lU.cb)(UU, window.location.search),
            firstVertex: jU ? (0, WU.g)(UU.backend, window.location.search) : void 0,
            khrWarmLinks: eU,
            khrWarmGate: (FU = eU, function(UU, jU) {
              return (void 0 === UU || "gate_off" !== jU) && void 0
            }(FU, fU.c.khr_warm_gate_v1)),
            underwaterTwins: jU ? cU(UU) : void 0,
            heldFrames: jU ? (0, zU.y)((0, zU.v)(UU.backend), (0, lU.nb)(UU, window.location.search) | (0, lU.ub)(UU, window.location.search)) : void 0,
            lifeformFold: jU ? (0, lU.ib)(UU, window.location.search) : null,
            iosWebKit15: jU ? (0, TU.c)() : void 0
          };
        var FU;
        return aj = nU.indirectHangs, zj = !nU.webGpuRestores, nU
      })), Wj
    }

    function tj() {
      return aj
    }

    function Hj() {
      return zj
    }
    async function Dj() {
      const UU = null === QU ? null : await QU;
      return null !== UU && (0, lU.G)(UU) && (QU = null, Wj = null, aj = null, zj = null), Kj()
    }
  },
  41843: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      g: () => OU
    });
    var nU = eU(977);
    const FU = "provokingVertex";

    function OU(UU, jU) {
      if ("webgl" !== UU) return;
      const eU = new URLSearchParams(jU).get(FU);
      return "first" === eU || "last" !== eU && null
    }
    const pU = new WeakSet;

    function KU(UU, jU) {
      var eU, FU;
      let OU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (eU = null === (FU = globalThis.navigator) || void 0 === FU ? void 0 : FU.userAgent) && void 0 !== eU ? eU : "";
      try {
        !1 === jU || pU.has(UU) || (pU.add(UU), UU.addEventListener("webglcontextrestored", (() => {
          KU(UU, jU, OU)
        })));
        const eU = UU.getContext("webgl2");
        if (null === eU || eU.isContextLost()) return !1;
        if (!(null !== jU && void 0 !== jU ? jU : function(UU, jU) {
            var eU, FU;
            const OU = UU.getExtension("WEBGL_debug_renderer_info");
            if (null === OU) return !1;
            return function(UU, jU, eU) {
              return eU.includes("Windows") && "adreno_6" === (0, nU.l)(UU, jU)
            }(String(null !== (eU = UU.getParameter(OU.UNMASKED_VENDOR_WEBGL)) && void 0 !== eU ? eU : ""), String(null !== (FU = UU.getParameter(OU.UNMASKED_RENDERER_WEBGL)) && void 0 !== FU ? FU : ""), jU)
          }(eU, OU))) return !1;
        const FU = eU.getExtension("WEBGL_provoking_vertex");
        return null !== FU && (FU.provokingVertexWEBGL(FU.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (TU) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", TU), !1
      }
    }
  },
  41858: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      h: () => KU,
      l: () => qU,
      n: () => pU
    });
    var nU = eU(1047),
      FU = eU(1056);
    let OU;

    function pU(UU) {
      var jU;
      const eU = OU;
      return OU = void 0, null !== (jU = TU(UU)) && void 0 !== jU ? jU : eU
    }

    function KU(UU) {
      try {
        const jU = TU(UU);
        void 0 !== jU && (OU = jU, (0, FU.e)((0, nU.j)(jU.reason, jU.message)))
      } catch (jU) {
        console.warn("Couldn't keep the WebGPU loss's cause", jU)
      }
    }

    function TU(UU) {
      var jU;
      const eU = null === UU || void 0 === UU || null === (jU = UU.i_) || void 0 === jU ? void 0 : jU.call(UU),
        nU = null === UU || void 0 === UU ? void 0 : UU.y_();
      if (void 0 === nU) return;
      const FU = new Error(nU);
      return void 0 !== eU && (FU.reason = eU), FU
    }

    function wU(UU) {
      return UU instanceof Error ? UU : void 0
    }

    function qU(UU, jU) {
      return "lost" !== UU && "frames_refused" !== UU ? {} : (0, nU.j)("frames_refused" === UU ? UU : null === jU || void 0 === jU ? void 0 : jU.reason, null === jU || void 0 === jU ? void 0 : jU.message)
    }
  },
  41898: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU,
      e: () => OU
    });
    var nU = eU(41900);
    const FU = new WeakSet;
    const OU = {
        webgpu: async () => (function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === UU || FU.has(UU.prototype)) return;
          FU.add(UU.prototype);
          const jU = UU.prototype.requestDevice;
          UU.prototype.requestDevice = function(UU) {
            var eU;
            const FU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.requiredLimits) && void 0 !== eU ? eU : {},
              OU = Object.keys(FU).filter((UU => !(UU in this.limits)));
            if (0 === OU.length) return jU.call(this, UU);
            const pU = Object.fromEntries(Object.entries(FU).filter((UU => {
              let [jU] = UU;
              return jU in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${OU.join(", ")}`), (0, nU.reportDroppedRequiredLimits)(OU), jU.call(this, {
              ...UU,
              requiredLimits: pU
            })
          }
        }(), (await eU.e(8).then((() => eU(46697)))).bloxdWasmWebgpu),
        webgl: async () => (await eU.e(6).then((() => eU(46707)))).bloxdWasmWebgl,
        webgl1: async () => (await eU.e(7).then((() => eU(46721)))).bloxdWasmWebgl1
      },
      pU = async () => (await eU.e(5).then((() => eU(46734)))).compileAnimationPackInWasm
  },
  41890: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => wU
    });
    var nU = eU(977),
      FU = eU(113),
      OU = eU(837);
    const pU = new Set(["android", "ios"]);
    let KU = null;

    function TU() {
      return KU ??= function() {
        let UU = null;
        try {
          var jU, eU, FU;
          const pU = document.createElement("canvas"),
            KU = {
              powerPreference: OU.b
            };
          if (UU = null !== (jU = pU.getContext("webgl2", KU)) && void 0 !== jU ? jU : pU.getContext("webgl", KU), !UU) return null;
          const TU = UU.getExtension("WEBGL_debug_renderer_info");
          if (!TU) return "unknown";
          const wU = String(null !== (eU = UU.getParameter(TU.UNMASKED_RENDERER_WEBGL)) && void 0 !== eU ? eU : "");
          return "" === wU ? "unknown" : (0, nU.l)(String(null !== (FU = UU.getParameter(TU.UNMASKED_VENDOR_WEBGL)) && void 0 !== FU ? FU : ""), wU)
        } catch {
          return null
        } finally {
          try {
            var pU, KU;
            null === (pU = UU) || void 0 === pU || null === (KU = pU.getExtension("WEBGL_lose_context")) || void 0 === KU || KU.loseContext()
          } catch {}
        }
      }(), KU
    }

    function wU(UU) {
      const jU = (0, FU.pageOperatingSystem)();
      return null === jU ? null : function(UU, jU, eU) {
        const FU = "software_adapter" === UU.reason ? null : UU.adapter,
          OU = null === FU || "" === FU.vendor ? null : (0, nU.h)(FU.vendor, FU.architecture);
        return null !== OU && "other_intel" !== OU ? OU : pU.has(jU) ? null : eU()
      }(UU, jU, TU)
    }
  },
  39315: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => TU,
      f: () => qU,
      i: () => wU
    });
    var nU = eU(977),
      FU = eU(113),
      OU = eU(832),
      pU = eU(1070);
    const KU = new Set;

    function TU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KU;
      if (pU.e) return;
      const jU = (0, FU.pageOperatingSystem)();
      if ("android" !== jU && "windows" !== jU) return;
      if ("windows" === jU) {
        if ((0, pU.b)("webgl_default")) return;
        return UU => "qualcomm" === (0, FU.normaliseGpuVendor)((0, OU.b)(UU).vendor)
      }
      const eU = (0, nU.u)();
      return null !== eU && UU.has(eU) ? UU => (0, nU.q)((0, OU.b)(UU).vendor, eU) : void 0
    }

    function wU(UU, jU) {
      return "override" === UU ? () => !0 : jU()
    }
    async function qU() {
      try {
        const UU = TU(),
          jU = navigator.gpu;
        if (void 0 === UU || void 0 === jU) return !1;
        const eU = await (0, OU.n)(jU, {
          seed: !1,
          compatibility: UU
        });
        return "string" !== typeof eU && eU.compatibility && !(0, OU.g)(eU.adapter)
      } catch (UU) {
        return console.error("WebGPU compatibility-mode adapter request failed.", UU), !1
      }
    }
  },
  41854: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      g: () => TU
    });
    var nU = eU(837);
    let FU = !1;

    function OU() {
      let UU = null;
      try {
        return UU = document.createElement("canvas").getContext("webgl2"), null !== UU
      } catch {
        return !1
      } finally {
        try {
          var jU, eU;
          null === (jU = UU) || void 0 === jU || null === (eU = jU.getExtension("WEBGL_lose_context")) || void 0 === eU || eU.loseContext()
        } catch {}
      }
    }

    function pU() {
      "hidden" === document.visibilityState && (FU = !1, document.removeEventListener("visibilitychange", pU))
    }

    function KU() {
      FU || "visible" !== document.visibilityState || !(0, nU.l)() && !OU() || (FU = !0, document.addEventListener("visibilitychange", pU))
    }

    function TU() {
      return FU || OU()
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);