export const id = 295;
export const ids = [295];
export const modules = {
  41561: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      i: () => Yk
    });
    const rk = "renderer",
      Yk = "bloxdRenderer"
  },
  41557: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Gj,
      f: () => bR,
      i: () => cR,
      l: () => Bj,
      n: () => KR,
      q: () => JR,
      s: () => xR,
      u: () => cj,
      y: () => SR,
      z: () => lR,
      D: () => Cj,
      H: () => Yj,
      K: () => Qj,
      O: () => Aj,
      Q: () => Uj,
      T: () => bj,
      V: () => fR,
      W: () => tR,
      X: () => zR,
      $: () => aR,
      cb: () => gR,
      db: () => mR,
      gb: () => PR,
      kb: () => sR,
      lb: () => WR,
      nb: () => OR,
      pb: () => Ej,
      rb: () => MR,
      sb: () => eR,
      vb: () => uR,
      wb: () => kj,
      xb: () => Rj,
      zb: () => QR,
      Ab: () => wj,
      Db: () => DR,
      Gb: () => dR,
      Hb: () => yj,
      Ib: () => NR,
      Nb: () => TR,
      Jb: () => wR
    });
    var rk = jk(827),
      Yk = jk(460),
      Qk = jk(972),
      wk = jk(975),
      Tk = jk(21),
      ck = jk(1720),
      yk = jk(1675),
      Uk = jk(6958),
      Ak = jk(41561),
      Ck = jk(5769),
      Ek = jk(117),
      Gk = jk(817),
      Lk = jk(835),
      Dk = jk(1040),
      bk = jk(39),
      Bk = jk(1032),
      Ik = jk(798),
      dk = jk(5792),
      lk = jk(1066),
      Sk = jk(1082),
      qk = jk(1021),
      nk = jk(1026),
      Kk = jk(810),
      ak = jk(803),
      pk = jk(800),
      zk = jk(7802),
      Fk = jk(41567),
      Hk = jk(1163),
      Zk = jk(41574),
      tk = jk(41581),
      Xk = jk(41588),
      xk = jk(41593),
      Jk = jk(39028),
      Nk = jk(41599);
    const vk = 64,
      fk = 5e3,
      ik = 8,
      Vk = 4,
      sk = vk * Vk,
      uk = [0, 0, 0, 255],
      Pk = [{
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
      mk = 4,
      hk = [{
        x: 16,
        y: 16,
        color: Pk[0].color
      }, {
        x: 48,
        y: 16,
        color: Pk[1].color
      }, {
        x: 16,
        y: 48,
        color: Pk[2].color
      }, {
        x: 48,
        y: 48,
        color: Pk[3].color
      }, {
        x: 28,
        y: 28,
        color: Pk[4].color
      }, {
        x: 35,
        y: 35,
        color: Pk[4].color
      }, {
        x: 0,
        y: 0,
        color: uk
      }, {
        x: 63,
        y: 63,
        color: uk
      }, {
        x: 1,
        y: 32,
        color: uk
      }, {
        x: 32,
        y: 1,
        color: uk
      }, {
        x: 32,
        y: 62,
        color: uk
      }, {
        x: 62,
        y: 32,
        color: uk
      }],
      gk = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function ek(kk, Rk) {
      const jk = "rgba8unorm";
      kk.pushErrorScope("validation");
      const rk = kk.createShaderModule({
          code: gk
        }),
        Yk = kk.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: rk,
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
            module: rk,
            entryPoint: "fs",
            targets: [{
              format: jk
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        Qk = (Rk, jk) => {
          const rk = kk.createBuffer({
            size: jk.byteLength,
            usage: Rk | GPUBufferUsage.COPY_DST
          });
          return kk.queue.writeBuffer(rk, 0, jk), rk
        },
        wk = Qk(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        Tk = Qk(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        ck = Qk(GPUBufferUsage.VERTEX, new Uint8Array(Pk.flatMap((kk => {
          let {
            color: Rk
          } = kk;
          return [...Rk]
        })))),
        yk = Qk(GPUBufferUsage.STORAGE, new Float32Array(Pk.flatMap((kk => {
          let {
            rect: Rk
          } = kk;
          return [...Rk]
        })))),
        Uk = kk.createBindGroup({
          layout: Yk.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: yk
            }
          }]
        }),
        Ak = kk => {
          kk.setPipeline(Yk), kk.setBindGroup(0, Uk), kk.setVertexBuffer(0, wk), kk.setVertexBuffer(1, ck), kk.setIndexBuffer(Tk, "uint16")
        };
      let Ck = null;
      if (Rk) {
        const Rk = kk.createRenderBundleEncoder({
          colorFormats: [jk],
          sampleCount: 4
        });
        Ak(Rk), Rk.drawIndexedIndirect(Qk(GPUBufferUsage.INDIRECT, new Uint32Array([6, mk, 0, 0, 0])), 0), Ck = Rk.finish()
      }
      const Ek = [vk, vk],
        Gk = kk.createTexture({
          size: Ek,
          format: jk,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Lk = kk.createTexture({
          size: Ek,
          format: jk,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        Dk = kk.createBuffer({
          size: sk * vk,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        bk = kk.createCommandEncoder(),
        Bk = bk.beginRenderPass({
          colorAttachments: [{
            view: Gk.createView(),
            resolveTarget: Lk.createView(),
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
      return Ak(Bk), null === Ck ? Bk.drawIndexed(6, mk) : (Bk.executeBundles([Ck]), Ak(Bk)), Bk.drawIndexed(6, 1, 0, 0, mk), Bk.end(), bk.copyTextureToBuffer({
        texture: Lk
      }, {
        buffer: Dk,
        bytesPerRow: sk
      }, Ek), kk.queue.submit([bk.finish()]), null !== await kk.popErrorScope() ? "error" : (await Dk.mapAsync(GPUMapMode.READ), new Uint8Array(Dk.getMappedRange().slice(0)))
    }
    async function Wk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fk,
        rk = null,
        Yk = !1;
      const Qk = async () => {
        const jk = await kk.requestAdapter({
          powerPreference: ak.d
        });
        if (null === jk) return "error";
        const Qk = await jk.requestDevice();
        if (Yk) return Qk.destroy(), "timeout";
        rk = Qk;
        const wk = rk.lost.then((() => "error")),
          Tk = await Promise.race([ek(rk, Rk), wk]);
        return "error" === Tk ? "error" : function(kk) {
          return !(kk.length < sk * vk) && hk.every((Rk => {
            let {
              x: jk,
              y: rk,
              color: Yk
            } = Rk;
            const Qk = rk * sk + jk * Vk;
            return Yk.every(((Rk, jk) => Math.abs(kk[Qk + jk] - Rk) <= ik))
          }))
        }(Tk) ? "pass" : "misdraw"
      };
      try {
        return await (0, Hk.g)(Qk(), jk, `the old Intel draw check didn't settle in ${jk/1e3} s`)
      } catch (Tk) {
        return Tk instanceof Hk.e ? (Yk = !0, "timeout") : (console.warn("The old Intel draw check failed.", Tk), "error")
      } finally {
        var wk;
        null === (wk = rk) || void 0 === wk || wk.destroy()
      }
    }
    const Ok = "oldIntelDrawCheck";

    function Mk() {
      try {
        return new URLSearchParams(window.location.search).has(Ok)
      } catch {
        return !1
      }
    }
    async function kR(kk, Rk) {
      const jk = navigator.gpu,
        rk = void 0 === jk ? "error" : await Wk(jk, Rk);
      return kk && (0, Kk.x)(rk, Rk), console.info(`Old Intel draw check: ${rk}.`), rk
    }
    var RR = jk(41606);
    const jR = "bloxd-webgpuOffAfterLoss",
      rR = "context:webgl",
      YR = "probe:threw";

    function QR(kk) {
      return kk.includes("Web page caused context loss and was blocked")
    }

    function wR() {
      const kk = document.createElement("canvas");
      let Rk = "";
      kk.addEventListener("webglcontextcreationerror", (kk => {
        Rk = kk.statusMessage
      }));
      try {
        var jk, rk;
        null === (jk = kk.getContext("webgl")) || void 0 === jk || null === (rk = jk.getExtension("WEBGL_lose_context")) || void 0 === rk || rk.loseContext()
      } catch (Yk) {
        return String(Yk)
      }
      return Rk
    }

    function TR(kk) {
      let Rk;
      try {
        Rk = kk.getContext("webgl", {
          powerPreference: ak.d
        })
      } catch {
        Rk = null
      }
      if (null === Rk) return null;
      let jk = null;
      try {
        const kk = Rk.getParameter(Rk.MAX_TEXTURE_SIZE);
        jk = "number" === typeof kk && kk > 0 ? kk : null
      } catch {
        jk = null
      }
      try {
        var rk;
        null === (rk = Rk.getExtension("WEBGL_lose_context")) || void 0 === rk || rk.loseContext()
      } catch {}
      return jk
    }
    const cR = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      yR = "mali_valhall",
      UR = "mali_bifrost",
      AR = "adreno_6",
      CR = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const ER = new Set(["nvidia_pre_turing"]),
      GR = new Set(["intel_gen7_8"]),
      LR = new Set(["intel_gen11"]);

    function DR(kk, Rk) {
      return GR.has(Rk) || "chrome_os" === kk && LR.has(Rk)
    }
    const bR = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const BR = 2,
      IR = new Set(["powervr_rogue"]);

    function dR(kk, Rk) {
      if ("chrome_os" !== kk) return !1;
      const jk = Rk();
      return null !== jk && IR.has((0, wk.k)(jk.vendor, jk.renderer))
    }

    function lR(kk) {
      return ER.has(kk)
    }

    function SR(kk, Rk, jk) {
      if ("android_qualcomm" === kk && Rk === AR && "mobileAndroid" === jk) return "adreno6_webgl2";
      if (!cR.has(kk)) return null;
      if ("android_arm" === kk && Rk === UR) return "bifrost_webgl2";
      if ("chromeos_intel" === kk) return "cros_intel_webgl2";
      const rk = "windows_intel_low" === kk ? CR.get(Rk) : void 0;
      return void 0 !== rk ? rk : "android_arm" === kk && Rk === yR && "mobileAndroid" !== jk ? "webgpu_default" : "webgl_default"
    }

    function qR(kk) {
      return HR((() => {
        var Rk, jk, rk, Yk;
        const Tk = null !== (Rk = null === (jk = kk.info) || void 0 === jk ? void 0 : jk.vendor) && void 0 !== Rk ? Rk : "";
        return "windows" === (0, Ek.getOperatingSystem)() && "" !== Tk && "intel" !== (0, Ek.normaliseGpuVendor)(Tk) ? null : ((0, Ek.seedGpuVendor)(Tk), (0, Sk.p)() ? "webgl_default" : SR((0, Qk.h)(), function(kk, Rk, jk) {
          return jk !== UR || "" !== kk && !(0, wk.o)(kk, UR) ? (0, wk.i)(kk, Rk) : UR
        }(Tk, null !== (rk = null === (Yk = kk.info) || void 0 === Yk ? void 0 : Yk.architecture) && void 0 !== rk ? rk : "", (0, wk.q)()), Lk.siteUsed))
      }))
    }

    function nR(kk) {
      return HR((() => {
        var Rk;
        const jk = function(kk, Rk, jk) {
          const rk = Rk.architecture.toLowerCase(),
            Yk = kk => "" === rk || kk.includes(rk);
          if ("windows" !== kk || "amd" !== (0, Ek.normaliseGpuVendor)(Rk.vendor) || ![...bR.values()].some(Yk)) return !1;
          const wk = jk(),
            Tk = null === wk ? void 0 : (0, Qk.m)(wk.renderer),
            ck = void 0 === Tk ? void 0 : bR.get(Tk);
          return void 0 !== ck && Yk(ck)
        }(null !== (Rk = (0, Ek.pageOperatingSystem)()) && void 0 !== Rk ? Rk : "other", kk, (() => {
          var kk;
          return null !== (kk = (0, ak.p)()) && void 0 !== kk ? kk : (0, ak.B)()
        }));
        if (!jk) return null;
        const Yk = Gk.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Yk && rk.Eb.has(Yk) ? "vega_webgl2" : Yk
      }))
    }

    function KR() {
      var kk;
      return {
        gpu: null !== (kk = navigator.gpu) && void 0 !== kk ? kk : null,
        webgl2: Nk.e,
        webgl1: () => function(kk) {
          let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fk.e;
          try {
            Rk = kk.getContext("webgl")
          } catch {
            Rk = null
          }
          if (null === Rk) return [rR];
          const rk = [];
          try {
            for (const Yk of jk.extensions) null === Rk.getExtension(Yk) && rk.push(Yk);
            for (const [Yk, Qk] of Object.entries(jk.limits)) {
              const kk = Rk[Yk],
                jk = "number" === typeof kk ? Rk.getParameter(kk) : null;
              ("number" !== typeof jk || jk < Qk) && rk.push(`limit:${Yk}`)
            }
            const kk = Rk.getShaderPrecisionFormat(Rk.VERTEX_SHADER, Rk.HIGH_FLOAT);
            (null === kk || kk.precision < jk.vertexHighFloatBits) && rk.push("precision:vertex_high_float")
          } catch {
            rk.push(YR)
          }
          try {
            var Yk;
            null === (Yk = Rk.getExtension("WEBGL_lose_context")) || void 0 === Yk || Yk.loseContext()
          } catch {}
          return rk
        }(document.createElement("canvas")),
        webgl1First: () => ZR((() => dR((0, Ek.getOperatingSystem)(), ak.B))),
        offAfterLoss: kk => ZR((() => kk ? (0, Bk.J)() : Tk.c.isWebGpuOffAfterLoss())),
        fewWasmMemories: nk.d,
        firefox148: qk.b,
        winOldChromium: () => lk.m,
        oldIntelDriver: kk => ZR((() => (0, Ik.e)(kk))),
        intelGen9: kk => ZR((() => (0, Ik.y)(kk))),
        storeIntelGen9Verdict: kk => {
          bk.k.setItem(Ik.R, kk)
        },
        gpuClassWebGlArm: qR,
        storeGpuClassVerdict: kk => {
          bk.k.setItem(Ik.Q, kk)
        },
        gpuClassOnWebGl: kk => (0, lk.d)(kk),
        webGlDefaultFamily: kk => {
          var Rk;
          const jk = (0, wk.i)(kk.vendor, kk.architecture);
          return DR(null !== (Rk = (0, Ek.pageOperatingSystem)()) && void 0 !== Rk ? Rk : "other", jk) || "vega_webgl2" === nR(kk)
        },
        storeWebGlDefaultFamilyVerdict: kk => {
          bk.k.setItem(Ik.X, kk);
          const Rk = ZR((() => {
            const Rk = (0, Ek.pageOperatingSystem)();
            if ("chrome_os" !== Rk && "windows" !== Rk) return !1;
            const jk = bk.k.getItem(Ik.Q);
            if ("windows" === Rk && !dk.b.has(jk)) return !1;
            const rk = (0, ak.l)();
            return (0, dk.f)({
              gpuClass: (0, Qk.h)(),
              webGpuSettingOn: !0 === bk.k.getItem(Yk.wc),
              classVerdict: jk,
              classVerdictOnWebGl: (0, lk.d)(jk),
              familyVerdictOnWebGl: kk,
              adapterFamily: null === rk ? null : (0, wk.i)(rk.vendor, rk.architecture)
            })
          }));
          (0, dk.i)(Rk)
        },
        vegaWebGpuArm: nR,
        storeOldIntelSeen: Kk.c,
        oldIntelDefault: () => (0, Kk.g)(),
        oldIntelDrawCheck: kR,
        drawsIndirect: (kk, Rk) => !0 !== HR((() => Rk ? VR(kk) : iR(kk, window.location.search))),
        oldIntelPassDirect: Kk.k,
        drawCheckAsked: Mk,
        override: () => {
          var kk, Rk;
          const jk = FR();
          return pR ??= null !== (kk = null === jk || void 0 === jk ? void 0 : jk.from) && void 0 !== kk ? kk : null, null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.asked) && void 0 !== Rk ? Rk : null
        },
        claimed: () => {
          const kk = oR((0, yk.g)());
          return "webgpu" === kk && (0, Sk.p)() ? null : kk
        },
        webGpuSetting: () => {
          if ((0, Sk.p)()) return null;
          const kk = bk.k.getItem(Yk.wc);
          return "boolean" === typeof kk ? kk : null
        },
        heldBack: () => lk.e,
        storeHoldbackSpared: kk => {
          bk.k.setItem(Ik.J, kk)
        },
        intelGen9OnWebGl: () => lk.h,
        ZC: () => ZR((() => (0, Ck.g)(Ek.featureFlags.settings.canUseShaderPacks))),
        windows: () => ZR((() => "windows" === (0, Ek.getOperatingSystem)())),
        defaultCompatibility: Jk.c
      }
    }

    function aR() {
      var kk, Rk;
      return null !== (kk = null === (Rk = FR(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Rk ? void 0 : Rk.asked) && void 0 !== kk ? kk : null
    }
    let pR = null;

    function zR() {
      return pR
    }

    function FR() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, ck.s)("render") && "webgl1" === (0, ck.o)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const Rk = [
        ["url", () => new URLSearchParams(window.location.search).get(Ak.e)],
        ["key", () => bk.k.getItem(Ak.i)],
        ["legacy", () => {
          const Rk = localStorage.getItem(jR);
          return null !== Rk && kk && localStorage.removeItem(jR), "1" === Rk ? "webgl2" : null
        }]
      ];
      for (const [jk, rk] of Rk) {
        let kk = null;
        try {
          kk = oR(rk())
        } catch {}
        if (null !== kk) return {
          asked: kk,
          from: jk
        }
      }
      return null
    }

    function HR(kk) {
      try {
        return kk()
      } catch {
        return null
      }
    }

    function ZR(kk) {
      try {
        return kk()
      } catch {
        return !1
      }
    }

    function oR(kk) {
      return "lite" === kk ? "webgpu" : "webgl2" === kk || "babylon" === kk ? "webgl" : null
    }

    function tR(kk) {
      return "none" === kk || "compatibility_mode" === kk
    }
    async function XR() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KR();
      const Rk = await async function(kk) {
        var Rk, jk, rk, Yk, Qk, Tk, ck, yk, Uk, Ak;
        const Ck = NR(kk),
          {
            source: Ek
          } = Ck,
          Gk = !Ck.asked,
          Lk = "gpu" in Ck && Ck.heldBack,
          Dk = function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Lk && !tR(kk) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: Ek
            } : {
              reason: kk,
              adapter: Rk,
              source: Ek
            }
          };
        if (!("gpu" in Ck)) return Dk(Ck.refused);
        let bk;
        try {
          bk = await (0, Hk.g)((0, pk.q)(Ck.gpu, {
            compatibility: JR(kk, Ck)
          }), Lj, `requestAdapter didn't settle in ${Lj/1e3} s`)
        } catch {
          return Dk("adapter_error")
        }
        if ("string" === typeof bk) return Dk(bk);
        const {
          adapter: Bk,
          compatibility: Ik
        } = bk, dk = (0, pk.b)(Bk);
        if ((0, pk.i)(Bk)) return Dk("software_adapter", dk);
        const lk = kk.windows() && lR((0, wk.i)(dk.vendor, dk.architecture));
        if (kk.storeHoldbackSpared(lk), Lk && !lk) return Dk("webgl_holdback");
        const Sk = kk.intelGen9(Bk);
        kk.storeIntelGen9Verdict(Sk);
        const qk = Sk ? null : kk.gpuClassWebGlArm(Bk);
        kk.storeGpuClassVerdict(null !== qk && void 0 !== qk && qk);
        const nk = kk.webGlDefaultFamily(dk);
        kk.storeWebGlDefaultFamilyVerdict(nk);
        const ak = kk.oldIntelDriver(Bk);
        null === (Rk = kk.storeOldIntelSeen) || void 0 === Rk || Rk.call(kk, ak);
        const zk = Gk && ak ? null !== (jk = null === (rk = kk.oldIntelDefault) || void 0 === rk ? void 0 : rk.call(kk)) && void 0 !== jk ? jk : "webgl2" : null,
          Fk = null === zk ? null : (0, Kk.s)(zk);
        if (null !== Fk) return Dk(Fk, dk);
        const Zk = Dk(null !== (Yk = xR(Ek, {
            intelGen9: Sk,
            webGlArm: qk,
            webGlDefaultFamily: nk
          }, kk)) && void 0 !== Yk ? Yk : Ik ? "compatibility_mode" : "none", dk),
          tk = tR(Zk.reason),
          Xk = tk && null !== (Qk = null === (Tk = kk.vegaWebGpuArm) || void 0 === Tk ? void 0 : Tk.call(kk, dk)) && void 0 !== Qk ? Qk : null,
          xk = null === Xk || "vega_webgl2" === Xk ? Zk : {
            ...Zk,
            vegaArm: Xk
          },
          Jk = {
            backend: "webgpu",
            ...xk
          },
          Nk = !tk || "check" !== zk && "passed" !== zk ? null : null === (ck = null === (yk = kk.drawsIndirect) || void 0 === yk ? void 0 : yk.call(kk, Jk, !0)) || void 0 === ck || ck,
          vk = "passed" === zk && !0 === Nk && !0 === (null === (Uk = kk.oldIntelPassDirect) || void 0 === Uk ? void 0 : Uk.call(kk)),
          fk = tk && ("check" === zk || vk);
        if (tk && (fk || !0 === (null === (Ak = kk.drawCheckAsked) || void 0 === Ak ? void 0 : Ak.call(kk)))) {
          var ik, Vk, sk, uk;
          const Rk = null === (ik = fk ? Nk : null === (Vk = kk.drawsIndirect) || void 0 === Vk ? void 0 : Vk.call(kk, Jk, !1)) || void 0 === ik || ik;
          if ("pass" !== (null !== (sk = await (null === (uk = kk.oldIntelDrawCheck) || void 0 === uk ? void 0 : uk.call(kk, fk, Rk))) && void 0 !== sk ? sk : "error")) return Dk("old_intel_selftest", dk)
        }
        return xk
      }(kk).finally(Kk.w);
      if (tR(Rk.reason)) return {
        backend: "webgpu",
        ...Rk
      };
      const jk = "webgl1" === kk.override(),
        rk = "not_requested" === Rk.reason && ("override" === Rk.source || "claim" === Rk.source),
        Yk = !jk && !rk && kk.webgl1First();
      if (!jk && !Yk && kk.webgl2()) return {
        backend: "webgl",
        ...Rk
      };
      const Qk = kk.webgl1();
      return 0 === Qk.length ? {
        backend: "webgl1",
        ...Rk
      } : Yk && kk.webgl2() ? {
        backend: "webgl",
        ...Rk
      } : {
        missing: Qk
      }
    }

    function xR(kk, Rk, jk) {
      let {
        intelGen9: rk,
        webGlArm: Yk,
        webGlDefaultFamily: Qk
      } = Rk;
      return "default" !== kk ? null : rk && jk.intelGen9OnWebGl() ? "intel_gen9" : null !== Yk && jk.gpuClassOnWebGl(Yk) ? "gpu_class_webgl" : Qk ? "gpu_wasm_arm" : null
    }

    function JR(kk, Rk) {
      let {
        source: jk
      } = Rk;
      return "pack" === jk || "claim" === jk ? void 0 : (0, Jk.i)(jk, kk.defaultCompatibility)
    }

    function NR(kk) {
      const Rk = kk.override(),
        jk = kk.webGpuSetting(),
        rk = null === Rk && !0 !== jk && kk.ZC(),
        Yk = null !== Rk || null !== jk || rk ? null : kk.claimed(),
        Qk = null !== Rk ? "override" : !0 === jk ? "setting" : rk ? "pack" : !1 === jk ? "setting" : null !== Yk ? "claim" : "default",
        wk = function(kk) {
          return "override" === kk || "setting" === kk
        }(Qk);
      if ("webgl" === Rk || "webgl1" === Rk || "webgl" === Yk || "setting" === Qk && !1 === jk) return {
        source: Qk,
        asked: wk,
        refused: "not_requested"
      };
      if (!kk.gpu) return {
        source: Qk,
        asked: wk,
        refused: "no_webgpu_api"
      };
      const Tk = "default" === Qk && kk.heldBack();
      if (Tk && !kk.windows()) return {
        source: Qk,
        asked: wk,
        refused: "webgl_holdback"
      };
      const ck = wk ? null : function(kk, Rk) {
        if (kk.offAfterLoss("pack" === Rk)) return "off_after_loss";
        if (kk.fewWasmMemories()) return "few_wasm_memories";
        if (kk.firefox148()) return "firefox_148";
        return "default" === Rk && kk.winOldChromium() ? "win_old_chromium" : null
      }(kk, Qk);
      return null !== ck ? {
        source: Qk,
        asked: wk,
        refused: Tk ? "webgl_holdback" : ck
      } : {
        source: Qk,
        asked: wk,
        heldBack: Tk,
        gpu: kk.gpu
      }
    }
    let vR = !1;
    async function fR(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KR();
      if (null === kk) return null;
      const jk = await XR(Rk);
      return vR = !("missing" in jk) && "webgpu" === jk.backend && "claim" === jk.source, "missing" in jk ? jk : {
        ...jk,
        load: kk[jk.backend]
      }
    }

    function iR(kk, Rk, jk) {
      var rk;
      return "webgpu" === kk.backend && (null !== (rk = rj(kk, Rk, "indirectDraws", "off", "on")) && void 0 !== rk ? rk : VR(kk, jk))
    }

    function VR(kk, Rk) {
      return "vega_webgpu_no_indirect" === kk.vegaArm || (!(null === kk.adapter || !(0, Ik.C)(kk.adapter, Rk) || "gen9_no_indirect" !== Gk.c.intel_gen9_indirect_v1) || (!(null === kk.adapter || !(0, Ik.B)(kk.adapter, Rk)) || null))
    }
    async function sR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : KR().gpu,
        rk = arguments.length > 3 ? arguments[3] : void 0;
      const Yk = iR(kk, Rk, rk);
      if (null !== Yk) return Yk;
      if (null === jk) return !1;
      try {
        var Qk;
        const kk = await (0, Hk.g)(jk.requestAdapter({
          powerPreference: "low-power"
        }).then((async kk => (null !== kk && await (0, pk.e)(kk), kk))), Lj, `the low-power requestAdapter didn't settle in ${Lj/1e3} s`);
        return (0, Ik.B)(null !== (Qk = null === kk || void 0 === kk ? void 0 : kk.info) && void 0 !== Qk ? Qk : {}, rk)
      } catch (wk) {
        return wk instanceof Hk.e
      }
    }

    function uR(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ek.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const Yk = rj(kk, Rk, "terrainFetch", "texture", "storage");
      return null !== Yk ? Yk : null !== kk.adapter && ((0, Ik.q)(kk.adapter, jk) || (0, Ik.m)(kk.adapter, rk))
    }

    function PR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ek.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const rk = rj(kk, Rk, "terrainSlots", "offset", "instance");
      return null !== rk ? rk : null !== kk.adapter && null !== jk && (0, Ik.i)(kk.adapter, jk)
    }

    function mR(kk, Rk) {
      if ("webgpu" !== kk.backend) return !1;
      const jk = rj(kk, Rk, "skyOrder", "early", "last");
      return null !== jk ? jk : null !== kk.adapter && (0, wk.i)(kk.adapter.vendor, kk.adapter.architecture) === yR
    }
    const hR = new Set(["android", "chrome_os", "linux"]);

    function gR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ek.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const rk = rj(kk, Rk, "uploadCopies", "off", "on");
      return null !== rk ? rk : !("compatibility_mode" !== kk.reason || null === jk || !hR.has(jk)) || null !== kk.adapter && "powervr_rogue" === (0, wk.i)(kk.adapter.vendor, kk.adapter.architecture)
    }

    function eR(kk, Rk, jk) {
      if ("webgpu" !== kk.backend) return !1;
      const rk = rj(kk, Rk, "sceneDepth", "off", "on");
      return null !== rk ? rk : null !== kk.adapter && (0, Ik.u)(kk.adapter, jk)
    }

    function WR(kk, Rk) {
      return "webgl" === kk.backend ? rj(kk, Rk, "instancedTerrain", "1", "0") : null
    }

    function OR(kk, Rk) {
      return "webgl" === kk.backend ? rj(kk, Rk, "lifeformFold", "1", "0") : null
    }

    function MR(kk, Rk) {
      if ("webgl" === kk.backend) {
        var jk;
        const rk = !0 === rj(kk, Rk, "glFenceTrim", "on", "off"),
          Yk = !0 === rj(kk, Rk, "constantArrays", "on", "off"),
          Qk = null !== (jk = rj(kk, Rk, "particleRecords", "inst", "tex")) && void 0 !== jk ? jk : "inst" === Gk.c.infernal_records_inst_v1;
        return (rk ? xk.g : 0) | (Yk ? xk.e : 0) | (Qk ? xk.l : 0)
      }
      if ("webgpu" === kk.backend) {
        return (!0 === rj(kk, Rk, "gpuWorkDoneTrim", "on", "off") ? xk.j : 0) | ("vega_webgpu_pacing" === kk.vegaArm ? xk.p : 0)
      }
      return 0
    }

    function kj(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Ek.pageOperatingSystem)();
      if ("webgl" !== kk.backend) return 0;
      const rk = rj(kk, Rk, "vaoPool", "1", "0");
      if (!(null !== rk && void 0 !== rk ? rk : "ios" === jk)) return 0;
      const Yk = !0 === rj(kk, Rk, "vaoPoolSize", "256", "64");
      return xk.s | (Yk ? xk.q : 0)
    }

    function Rj(kk, Rk) {
      return "webgpu" !== kk.backend || Rk && (null === kk.adapter || !(0, Bk.L)(kk.adapter))
    }

    function jj(kk, Rk, jk, rk) {
      const Yk = new URLSearchParams(Rk).get(jk),
        Qk = null !== Yk && void 0 !== Yk ? Yk : null === kk ? null : (0, yk.e)(jk);
      return null !== Qk && rk(Qk) ? (vR ||= null === Yk && "webgpu" === (null === kk || void 0 === kk ? void 0 : kk.backend), Qk) : null
    }

    function rj(kk, Rk, jk, rk, Yk) {
      const Qk = jj(kk, Rk, jk, (kk => kk === rk || kk === Yk));
      return null === Qk ? null : Qk === rk
    }

    function Yj(kk) {
      return null !== kk && "missing" in kk
    }

    function Qj(kk) {
      return 1 === kk.missing.length && kk.missing[0] === rR
    }

    function wj(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !yj(),
        jk = arguments.length > 2 ? arguments[2] : void 0;
      return Rk ? function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.c,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const rk = "start_failed" === kk || "pipeline_failed" === kk,
            Yk = (0, RR.j)(kk, jk),
            Qk = Rk.turnOffWebGpuAfterDeviceLoss(rk ? "visible" : (0, Bk.p)((0, Dk.g)()), rk, Yk);
          return vR && (0, yk.u)("webgpuLoss"), Rk.isWebGpuOffAfterLoss() && "webgpu" === oR(bk.k.getItem(Ak.i)) && bk.k.removeItem(Ak.i), (0, ck.s)("webgpuloss") && (0, Uk.e)((Rk => {
            var jk;
            Rk.noteWebGpuLoss("wasm", Qk ? kk : `${kk}, which storage didn't keep`, null !== (jk = Yk.message) && void 0 !== jk ? jk : null)
          })), Qk
        } catch {
          return !1
        }
      }(kk, Tk.c, jk) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const Tj = "framePacing";

    function cj(kk, Rk) {
      const jk = jj("webgpu" === (null === Rk || void 0 === Rk ? void 0 : Rk.backend) ? Rk : null, kk, Tj, (kk => /^\d{1,9}$/.test(kk)));
      return null !== jk ? Number(jk) : "webgpu" === (null === Rk || void 0 === Rk ? void 0 : Rk.backend) && "vega_webgpu_pacing" === Rk.vegaArm ? BR : void 0
    }

    function yj() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === oR(new URLSearchParams(kk).get(Ak.e))
      } catch {
        return !1
      }
    }

    function Uj(kk) {
      return !!Aj(kk) || kk instanceof Error && !(kk instanceof WebAssembly.RuntimeError) && kk.message.startsWith(`${zk.m.RenderSurfaceUnusable}:`)
    }

    function Aj(kk) {
      const {
        name: Rk,
        message: jk
      } = null !== kk && void 0 !== kk ? kk : {};
      return "InvalidStateError" === Rk && "string" === typeof jk && jk.startsWith("GPUDevice.")
    }

    function Cj(kk) {
      const Rk = kk;
      return "function" === typeof Rk.o5 && "function" === typeof Rk.i9 ? Rk : null
    }

    function Ej(kk) {
      return "function" === typeof kk.wE ? kk : null
    }
    const Gj = "openRenderer";
    const Lj = 5e3,
      Dj = 15e3;
    async function bj(kk, Rk, jk, rk, Yk, Qk) {
      const wk = () => (0, Hk.g)(function(kk, Rk, jk, rk, Yk, Qk) {
          const wk = (0, Zk.h)(kk, Rk, (() => kk.wE(jk, rk, Yk, Qk.indirectHangs, Qk.storagePullBreaks, Qk.splitPassBreaks, Qk.earlySky, Qk.instancedTerrain, Qk.cellLight, Qk.framesAhead, Qk.webGpuRestores, Qk.bufferCopiesCrash, Qk.khrWarmLinks, Qk.heldFrames, Qk.lifeformFold, Qk.underwaterTwins, Qk.khrWarmGate, Qk.iosWebKit15, Qk.firstInstanceBreaks))),
            {
              firstVertex: Tk
            } = Qk;
          return void 0 === Tk ? wk : wk.then((kk => ((0, Xk.d)(jk, Tk), kk)))
        }(kk, Rk, jk, rk, Yk, Qk), Dj, `${zk.m.RenderSurfaceUnusable}: the renderer didn't open in ${Dj/1e3} s`, Ij),
        Tk = new tk.g(jk);
      try {
        return await wk()
      } catch (ck) {
        if (!(0, tk.k)(ck)) throw ck;
        const kk = await Tk.waitForRestore();
        if ("restored" !== kk) throw ck.message += "not_restored" === kk ? `; not restored in ${tk.e/1e3} s` : "; no loss event", ck;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await wk()
      } finally {
        Tk.stop()
      }
    }
    async function Bj(kk, Rk, jk, rk, Yk, Qk) {
      if ("function" !== typeof kk.qRk) throw new Error("this core has no set_renderer");
      const wk = await bj(Rk, Gj, jk, Yk, rk, Qk);
      try {
        kk.qRk(wk)
      } catch (Tk) {
        throw Ij(wk), Tk
      }
    }

    function Ij(kk) {
      try {
        kk.free()
      } catch {}
    }
  },
  41567: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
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
  41612: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Lk,
      e: () => bk,
      h: () => Tk
    });
    var rk = jk(7623),
      Yk = jk(5722),
      Qk = jk(1103),
      wk = jk(5802);

    function Tk() {
      return (0, Yk.i)() || (0, wk.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Qk.g)() ? "low" : "classic"
    }
    const ck = {
        classic: 0,
        low: 1
      },
      yk = 0,
      Uk = 1,
      Ak = 2,
      Ck = 3,
      Ek = {
        [Uk]: "another build's",
        [Ak]: "altered",
        [Ck]: "not a look's file"
      },
      Gk = {};

    function Lk(kk) {
      const Rk = Gk[kk] ??= ("low" === kk ? jk.e(47).then((() => jk.t(46321, 17))) : jk.e(46).then((() => jk.t(46328, 17)))).then((kk => {
        let {
          default: Rk
        } = kk;
        return Rk
      }));
      return Rk.catch((() => {
        Gk[kk] === Rk && delete Gk[kk]
      })), Rk
    }
    class Dk {
      constructor(kk) {
        this.module = kk, this.loading = {}
      }
      pB() {
        return this.module.pB()
      }
      loaded(kk) {
        return this.module.Qjk(ck[kk])
      }
      ensure(kk) {
        if (this.loaded(kk)) return Promise.resolve();
        const Rk = this.loading[kk] ??= Lk(kk).then((Rk => {
          var jk;
          const Yk = this.module.wjk(ck[kk], Rk);
          if (Yk !== yk) throw Yk === Ak && (0, rk.o)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${kk} look's file was refused (${null!==(jk=Ek[Yk])&&void 0!==jk?jk:Yk})`)
        }));
        return Rk.catch((() => {
          this.loading[kk] === Rk && delete this.loading[kk]
        })), Rk
      }
    }

    function bk(kk) {
      const Rk = kk;
      return "function" !== typeof Rk.wjk || "function" !== typeof Rk.Qjk ? null : new Dk(Rk)
    }
  },
  41581: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      g: () => wk,
      k: () => Yk,
      l: () => Qk
    });
    const rk = 1e4;

    function Yk(kk) {
      return kk instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(kk.message)
    }

    function Qk(kk) {
      return kk instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(kk.message)
    }
    class wk {
      constructor(kk) {
        var Rk, jk;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = kk => {
          var Rk;
          kk.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Rk = this.wake) || void 0 === Rk || Rk.call(this)
        }, this.onRestored = () => {
          var kk;
          this.restoredSeen = !0, null === (kk = this.wake) || void 0 === kk || kk.call(this)
        };
        const rk = kk;
        this.target = "function" === typeof(null === rk || void 0 === rk ? void 0 : rk.addEventListener) && "function" === typeof rk.removeEventListener ? rk : null, null === (Rk = this.target) || void 0 === Rk || Rk.addEventListener("webglcontextlost", this.onLost), null === (jk = this.target) || void 0 === jk || jk.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const kk = Date.now();
        return new Promise((Rk => {
          let jk = null;
          const Yk = kk => {
              this.wake = null, null !== jk && clearTimeout(jk), Rk(kk)
            },
            Qk = () => {
              if (this.restoredSeen) return void Yk("restored");
              null !== jk && clearTimeout(jk);
              const Rk = Date.now() - kk,
                wk = this.lossSeen ? rk : 1e3;
              Rk >= wk ? Yk(this.lossSeen ? "not_restored" : "no_loss_event") : jk = setTimeout(Qk, wk - Rk)
            };
          this.wake = Qk, Qk()
        }))
      }
      stop() {
        var kk, Rk;
        this.wake = null, null === (kk = this.target) || void 0 === kk || kk.removeEventListener("webglcontextlost", this.onLost), null === (Rk = this.target) || void 0 === Rk || Rk.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41593: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      g: () => ck,
      j: () => yk,
      l: () => Gk,
      p: () => Ek,
      q: () => Ck,
      s: () => Ak,
      u: () => Dk,
      w: () => Lk
    });
    var rk = jk(817),
      Yk = jk(117);
    const Qk = 1,
      wk = 2,
      Tk = 3,
      ck = 4,
      yk = 8,
      Uk = 16,
      Ak = 32,
      Ck = 64,
      Ek = 128,
      Gk = 512;

    function Lk(kk, Rk) {
      return 0 === Rk ? kk : (null !== kk && void 0 !== kk ? kk : 0) | Rk
    }

    function Dk(kk) {
      var Rk;
      const jk = (0, Yk.pageOperatingSystem)();
      return null !== (Rk = function(kk, Rk, jk, rk) {
        if ("android" === Rk && !jk) return "flush" === rk ? "webgl" === kk ? Qk : void 0 : "pause_compiles" !== rk || "webgl" !== kk && "webgpu" !== kk ? void 0 : wk
      }(kk, jk, (0, Yk.isMobileApp)(), rk.c.android_held_frames_v1)) && void 0 !== Rk ? Rk : function(kk, Rk, jk) {
        return "windows" !== Rk || "webgl" !== kk && "webgpu" !== kk || "capped" !== jk ? void 0 : Tk
      }(kk, jk, rk.c.cpu_warm_links_v1)
    }
  },
  41548: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wR,
      h: () => Mk,
      j: () => CR,
      l: () => ek,
      p: () => GR,
      r: () => UR,
      u: () => gk,
      y: () => Ok,
      A: () => mk,
      B: () => jR,
      F: () => YR,
      G: () => dR,
      J: () => IR,
      K: () => yR,
      O: () => kR,
      Q: () => TR,
      T: () => lR,
      V: () => cR,
      X: () => LR,
      $: () => AR,
      ab: () => QR,
      db: () => SR
    });
    var rk = jk(163),
      Yk = jk(21),
      Qk = jk(6580),
      wk = jk(117),
      Tk = jk(803),
      ck = jk(2482),
      yk = jk(1040),
      Uk = jk(39),
      Ak = jk(2473),
      Ck = jk(1026),
      Ek = jk(41557),
      Gk = jk(41612),
      Lk = jk(41588),
      Dk = jk(41620),
      bk = jk(41593),
      Bk = jk(817),
      Ik = jk(41634);
    const dk = 1,
      lk = new Set(["intel_gen7_8", "intel_gen9"]),
      Sk = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      qk = lk;

    function nk(kk) {
      return function(kk, Rk, jk, rk) {
        if ("webgl" !== kk || "windows" !== Rk) return;
        const Yk = rk();
        return null !== Yk && (lk.has(Yk) || Sk.has(Yk) && "capped" === jk) ? dk : void 0
      }(kk.backend, (0, wk.pageOperatingSystem)(), Bk.c.khr_warm_links_v1, (() => (0, Ik.e)(kk)))
    }

    function Kk(kk) {
      return function(kk, Rk, jk) {
        if ("android" === Rk) return !1;
        if ("webgl" !== kk || "windows" !== Rk) return;
        const rk = jk();
        return (null === rk || !qk.has(rk)) && void 0
      }(kk.backend, (0, wk.pageOperatingSystem)(), (() => (0, Ik.e)(kk)))
    }
    var ak = jk(41641),
      pk = (jk(41676), jk(41807)),
      zk = jk(972),
      Fk = jk(975),
      Hk = jk(835),
      Zk = jk(891);
    const tk = new Set(["windows", "macos", "chrome_os"]);

    function Xk() {
      const kk = (0, wk.getOperatingSystem)();
      if ((0, wk.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === kk ? "ios" : "other",
        os: kk
      };
      if (!(0, wk.isBlink)() || !tk.has(kk)) return null;
      const Rk = (0, Tk.x)();
      if (!Rk || "none" !== (0, Zk.d)(Rk)) return null;
      const jk = (0, Fk.k)(Rk.vendor, Rk.renderer),
        rk = (0, zk.p)("");
      return "unknown" === jk || "other" === jk || null === rk ? null : {
        vendor: (0, wk.normaliseGpuVendor)(Rk.vendor),
        family: jk,
        gpuClass: rk,
        os: kk
      }
    }

    function xk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Ek.n)(),
          override: () => (0, Ek.$)(!1)
        },
        Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk;
      try {
        const jk = Rk();
        if (null === jk) return !1;
        const rk = (0, Ek.Ib)(kk);
        if (!("gpu" in rk) || rk.heldBack && (!kk.windows() || !(0, Ek.z)(jk.family))) return !1;
        if ("windows" === jk.os && "qualcomm" === jk.vendor && void 0 === (0, Ek.q)(kk, rk)) return !1;
        const Yk = "windows" === jk.os && "intel_gen9" === jk.family,
          Qk = {
            intelGen9: Yk,
            webGlArm: Yk ? null : (0, Ek.y)(jk.gpuClass, jk.family, Hk.siteUsed),
            webGlDefaultFamily: (0, Ek.Db)(jk.os, jk.family)
          };
        return null === (0, Ek.s)(rk.source, Qk, kk)
      } catch (jk) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", jk), !1
      }
    }
    var Jk = jk(41664),
      Nk = jk(2287),
      vk = jk(1060);

    function fk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (kk) {
        case "override":
          return `override:${null!==Rk&&void 0!==Rk?Rk:"unknown"}`;
        case "setting":
          return `setting:${(0,vk.k)(!1,jk)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return kk;
        default:
          return kk
      }
    }
    var ik = jk(41599);
    const Vk = "wasmJoinBuild";
    let sk = null,
      uk = null,
      Pk = null;

    function mk(kk) {
      Pk = kk
    }
    let hk = !1;

    function gk() {
      hk = !0
    }

    function ek() {
      return hk
    }
    let Wk = !1;

    function Ok() {
      Wk = !0
    }

    function Mk() {
      return Wk
    }

    function kR() {
      return Pk
    }
    let RR = null;

    function jR(kk) {
      RR = kk, (0, yk.b)(kk), Ak.b.noteOpened()
    }
    const rR = "wasmClientRenderLost";

    function YR() {
      Uk.m.setItem(rR, !0)
    }

    function QR() {
      return !0 === Uk.m.getItem(rR)
    }

    function wR() {
      RR = null
    }

    function TR() {
      return RR
    }

    function cR() {
      if (null === sk) {
        Uk.k.removeItem("wasmLastPick"), Uk.k.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, yk.i)(), sk = (0, Ck.k)().then((() => (0, Ek.V)(ak.f))).then((kk => (Ak.b.notePick(kk, (0, wk.pageOperatingSystem)()), function(kk) {
          if (null !== kk && !("missing" in kk) && "not_requested" === kk.reason) try {
            (0, Nk.c)({
              id: "device.webgpu_not_requested",
              value: fk(kk.source, (0, Ek.X)())
            })
          } catch (Rk) {
            console.error("Failed to report device.webgpu_not_requested", Rk)
          }
        }(kk), jk.e(367).then((() => jk(46319))).then((kk => {
          let {
            scheduleWebGpuOffReset: Rk
          } = kk;
          Rk()
        }), (kk => {
          console.warn("The WebGPU setting's off reset didn't load", kk)
        })), null === kk || (0, Ek.H)(kk) || (uk = pk.e[kk.backend], Yk.c.followGameGpu("webgpu" === kk.backend ? kk.adapter : null), "webgpu" === kk.backend && (0, Jk.e)()), kk)))
      }
      return sk
    }

    function yR() {
      return uk
    }

    function UR(kk) {
      return kk ? kk.load() : Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '@bloxd/wasm/client'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      })).then((kk => kk.bloxdWasmClient))
    }

    function AR(kk) {
      Uk.k.setItem(Vk, kk)
    }

    function CR() {
      return null !== Uk.k.getItem(Vk)
    }

    function ER(kk, Rk) {
      const jk = Uk.k.getItem(Vk);
      return null === jk ? function(kk) {
        if (!1 === (0, Tk.w)()) return "webgl1";
        if (void 0 !== (0, rk.b)(kk, "webgpu") && xk()) return "webgpu";
        return function() {
          try {
            return (0, Ek.Gb)((0, wk.getOperatingSystem)(), Tk.p)
          } catch (kk) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", kk), !1
          }
        }() ? "webgl1" : "webgl"
      }(kk) : "none" === jk ? null : "string" === typeof jk && void 0 !== (0, rk.b)(kk, jk) ? jk : (Rk && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(jk)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function GR() {
      if (null === ak.f) return UR(null);
      const kk = ER(ak.f, !0);
      return "webgl" === kk && (0, Gk.d)((0, Gk.h)()).catch((() => {})), null === kk ? null : ak.f[kk]()
    }

    function LR() {
      if (null !== sk || null === ak.f) return;
      const kk = ER(ak.f, !1);
      ("webgl" === kk || "webgpu" === kk && (0, Tk.s)()) && (0, ik.d)()
    }
    let DR = null,
      bR = null,
      BR = null;

    function IR() {
      return DR ??= cR().then((async kk => {
        const Rk = null !== kk && !(0, Ek.H)(kk),
          jk = Rk ? nk(kk) : void 0,
          rk = {
            indirectHangs: Rk && await (0, Ek.kb)(kk, window.location.search),
            storagePullBreaks: Rk && (0, Ek.vb)(kk, window.location.search),
            firstInstanceBreaks: Rk && (0, Ek.gb)(kk, window.location.search),
            splitPassBreaks: Rk && (0, Ek.sb)(kk, window.location.search),
            earlySky: Rk && (0, Ek.db)(kk, window.location.search),
            instancedTerrain: Rk ? (0, Ek.lb)(kk, window.location.search) : null,
            cellLight: Rk && await (0, Qk.h)("cellLight"),
            framesAhead: (0, Ek.u)(window.location.search, Rk ? kk : null),
            webGpuRestores: !Rk || (0, Ek.xb)(kk, (0, Dk.e)()),
            bufferCopiesCrash: Rk && (0, Ek.cb)(kk, window.location.search),
            firstVertex: Rk ? (0, Lk.e)(kk.backend, window.location.search) : void 0,
            khrWarmLinks: jk,
            khrWarmGate: (Yk = jk, function(kk, Rk) {
              return (void 0 === kk || "gate_off" !== Rk) && void 0
            }(Yk, Bk.c.khr_warm_gate_v1)),
            underwaterTwins: Rk ? Kk(kk) : void 0,
            heldFrames: Rk ? (0, bk.w)((0, bk.u)(kk.backend), (0, Ek.rb)(kk, window.location.search) | (0, Ek.wb)(kk, window.location.search)) : void 0,
            lifeformFold: Rk ? (0, Ek.nb)(kk, window.location.search) : null,
            iosWebKit15: Rk ? (0, ck.e)() : void 0
          };
        var Yk;
        return bR = rk.indirectHangs, BR = !rk.webGpuRestores, rk
      })), DR
    }

    function dR() {
      return bR
    }

    function lR() {
      return BR
    }
    async function SR() {
      const kk = null === sk ? null : await sk;
      return null !== kk && (0, Ek.H)(kk) && (sk = null, DR = null, bR = null, BR = null), cR()
    }
  },
  41588: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      e: () => Qk
    });
    var rk = jk(975);
    const Yk = "provokingVertex";

    function Qk(kk, Rk) {
      if ("webgl" !== kk) return;
      const jk = new URLSearchParams(Rk).get(Yk);
      return "first" === jk || "last" !== jk && null
    }
    const wk = new WeakSet;

    function Tk(kk, Rk) {
      var jk, Yk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (jk = null === (Yk = globalThis.navigator) || void 0 === Yk ? void 0 : Yk.userAgent) && void 0 !== jk ? jk : "";
      try {
        !1 === Rk || wk.has(kk) || (wk.add(kk), kk.addEventListener("webglcontextrestored", (() => {
          Tk(kk, Rk, Qk)
        })));
        const jk = kk.getContext("webgl2");
        if (null === jk || jk.isContextLost()) return !1;
        if (!(null !== Rk && void 0 !== Rk ? Rk : function(kk, Rk) {
            var jk, Yk;
            const Qk = kk.getExtension("WEBGL_debug_renderer_info");
            if (null === Qk) return !1;
            return function(kk, Rk, jk) {
              return jk.includes("Windows") && "adreno_6" === (0, rk.k)(kk, Rk)
            }(String(null !== (jk = kk.getParameter(Qk.UNMASKED_VENDOR_WEBGL)) && void 0 !== jk ? jk : ""), String(null !== (Yk = kk.getParameter(Qk.UNMASKED_RENDERER_WEBGL)) && void 0 !== Yk ? Yk : ""), Rk)
          }(jk, Qk))) return !1;
        const Yk = jk.getExtension("WEBGL_provoking_vertex");
        return null !== Yk && (Yk.provokingVertexWEBGL(Yk.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (ck) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", ck), !1
      }
    }
  },
  41606: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      g: () => Tk,
      j: () => Uk,
      n: () => wk
    });
    var rk = jk(1047),
      Yk = jk(1057);
    let Qk;

    function wk(kk) {
      var Rk;
      const jk = Qk;
      return Qk = void 0, null !== (Rk = ck(kk)) && void 0 !== Rk ? Rk : jk
    }

    function Tk(kk) {
      try {
        const Rk = ck(kk);
        void 0 !== Rk && (Qk = Rk, (0, Yk.e)((0, rk.s)(Rk.reason, Rk.message)))
      } catch (Rk) {
        console.warn("Couldn't keep the WebGPU loss's cause", Rk)
      }
    }

    function ck(kk) {
      var Rk;
      const jk = null === kk || void 0 === kk || null === (Rk = kk.rkk) || void 0 === Rk ? void 0 : Rk.call(kk),
        rk = null === kk || void 0 === kk ? void 0 : kk.jkk();
      if (void 0 === rk) return;
      const Yk = new Error(rk);
      return void 0 !== jk && (Yk.reason = jk), Yk
    }

    function yk(kk) {
      return kk instanceof Error ? kk : void 0
    }

    function Uk(kk, Rk) {
      return "lost" !== kk && "frames_refused" !== kk ? {} : (0, rk.s)("frames_refused" === kk ? kk : null === Rk || void 0 === Rk ? void 0 : Rk.reason, null === Rk || void 0 === Rk ? void 0 : Rk.message)
    }
  },
  41641: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      f: () => Qk
    });
    var rk = jk(41650);
    const Yk = new WeakSet;
    const Qk = {
        webgpu: async () => (function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === kk || Yk.has(kk.prototype)) return;
          Yk.add(kk.prototype);
          const Rk = kk.prototype.requestDevice;
          kk.prototype.requestDevice = function(kk) {
            var jk;
            const Yk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.requiredLimits) && void 0 !== jk ? jk : {},
              Qk = Object.keys(Yk).filter((kk => !(kk in this.limits)));
            if (0 === Qk.length) return Rk.call(this, kk);
            const wk = Object.fromEntries(Object.entries(Yk).filter((kk => {
              let [Rk] = kk;
              return Rk in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Qk.join(", ")}`), (0, rk.reportDroppedRequiredLimits)(Qk), Rk.call(this, {
              ...kk,
              requiredLimits: wk
            })
          }
        }(), (await jk.e(8).then((() => jk(46330)))).bloxdWasmWebgpu),
        webgl: async () => (await jk.e(6).then((() => jk(46343)))).bloxdWasmWebgl,
        webgl1: async () => (await jk.e(7).then((() => jk(46353)))).bloxdWasmWebgl1
      },
      wk = async () => (await jk.e(5).then((() => jk(46367)))).compileAnimationPackInWasm
  },
  41634: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk
    });
    var rk = jk(975),
      Yk = jk(117),
      Qk = jk(803);
    const wk = new Set(["android", "ios"]);
    let Tk = null;

    function ck() {
      return Tk ??= function() {
        let kk = null;
        try {
          var Rk, jk, Yk;
          const wk = document.createElement("canvas"),
            Tk = {
              powerPreference: Qk.d
            };
          if (kk = null !== (Rk = wk.getContext("webgl2", Tk)) && void 0 !== Rk ? Rk : wk.getContext("webgl", Tk), !kk) return null;
          const ck = kk.getExtension("WEBGL_debug_renderer_info");
          if (!ck) return "unknown";
          const yk = String(null !== (jk = kk.getParameter(ck.UNMASKED_RENDERER_WEBGL)) && void 0 !== jk ? jk : "");
          return "" === yk ? "unknown" : (0, rk.k)(String(null !== (Yk = kk.getParameter(ck.UNMASKED_VENDOR_WEBGL)) && void 0 !== Yk ? Yk : ""), yk)
        } catch {
          return null
        } finally {
          try {
            var wk, Tk;
            null === (wk = kk) || void 0 === wk || null === (Tk = wk.getExtension("WEBGL_lose_context")) || void 0 === Tk || Tk.loseContext()
          } catch {}
        }
      }(), Tk
    }

    function yk(kk) {
      const Rk = (0, Yk.pageOperatingSystem)();
      return null === Rk ? null : function(kk, Rk, jk) {
        const Yk = "software_adapter" === kk.reason ? null : kk.adapter,
          Qk = null === Yk || "" === Yk.vendor ? null : (0, rk.i)(Yk.vendor, Yk.architecture);
        return null !== Qk && "other_intel" !== Qk ? Qk : wk.has(Rk) ? null : jk()
      }(kk, Rk, ck)
    }
  },
  39028: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      f: () => Uk,
      i: () => yk
    });
    var rk = jk(975),
      Yk = jk(117),
      Qk = jk(800),
      wk = jk(1066);
    const Tk = new Set;

    function ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tk;
      if (wk.e) return;
      const Rk = (0, Yk.pageOperatingSystem)();
      if ("android" !== Rk && "windows" !== Rk) return;
      if ("windows" === Rk) {
        if ((0, wk.d)("webgl_default")) return;
        return kk => "qualcomm" === (0, Yk.normaliseGpuVendor)((0, Qk.b)(kk).vendor)
      }
      const jk = (0, rk.q)();
      return null !== jk && kk.has(jk) ? kk => (0, rk.o)((0, Qk.b)(kk).vendor, jk) : void 0
    }

    function yk(kk, Rk) {
      return "override" === kk ? () => !0 : Rk()
    }
    async function Uk() {
      try {
        const kk = ck(),
          Rk = navigator.gpu;
        if (void 0 === kk || void 0 === Rk) return !1;
        const jk = await (0, Qk.q)(Rk, {
          seed: !1,
          compatibility: kk
        });
        return "string" !== typeof jk && jk.compatibility && !(0, Qk.i)(jk.adapter)
      } catch (kk) {
        return console.error("WebGPU compatibility-mode adapter request failed.", kk), !1
      }
    }
  },
  41599: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      e: () => ck
    });
    var rk = jk(803);
    let Yk = !1;

    function Qk() {
      let kk = null;
      try {
        return kk = document.createElement("canvas").getContext("webgl2"), null !== kk
      } catch {
        return !1
      } finally {
        try {
          var Rk, jk;
          null === (Rk = kk) || void 0 === Rk || null === (jk = Rk.getExtension("WEBGL_lose_context")) || void 0 === jk || jk.loseContext()
        } catch {}
      }
    }

    function wk() {
      "hidden" === document.visibilityState && (Yk = !1, document.removeEventListener("visibilitychange", wk))
    }

    function Tk() {
      Yk || "visible" !== document.visibilityState || !(0, rk.s)() && !Qk() || (Yk = !0, document.addEventListener("visibilitychange", wk))
    }

    function ck() {
      return Yk || Qk()
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);