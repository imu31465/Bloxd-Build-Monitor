export const id = 316;
export const ids = [316];
export const modules = {
  42553: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      g: () => Yk,
      i: () => wk,
      m: () => Sk,
      n: () => ik,
      r: () => Vk
    });
    class Xk extends Error {
      constructor() {
        super(...arguments), this.name = "CoreCorruption"
      }
    }

    function Sk(kk) {
      return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
    }
    const Tk = /wasm:\/\/|wasm-function\[|\[wasm code\]/;

    function wk(kk) {
      var ek;
      return kk instanceof WebAssembly.RuntimeError || kk instanceof Xk || Sk(kk) && Tk.test(null !== (ek = kk.stack) && void 0 !== ek ? ek : "")
    }

    function ik(kk, ek) {
      if (wk(kk)) throw kk;
      console.error(ek, kk)
    }

    function Gk(kk, ek, Ck, Sk, Tk) {
      if (ek % Sk !== 0 || ek + Ck > kk.byteLength) throw new Xk(`${Tk}: ${Ck} bytes at ${ek}, ${Sk}-aligned, outside ${kk.byteLength} bytes of memory`)
    }

    function Vk(kk, ek, Ck, Xk, Sk) {
      return 0 === Ck ? null : (Gk(ek, Ck, Xk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, Sk), new kk(ek, Ck, Xk))
    }

    function Yk(kk, ek, Ck, Xk, Sk) {
      return 0 === ek ? null : (Gk(kk, ek, Ck, Xk, Sk), new DataView(kk, ek, Ck))
    }
  },
  42435: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => yC,
      i: () => ue,
      m: () => pC,
      o: () => ae,
      s: () => se,
      t: () => Ee,
      u: () => uC,
      y: () => ne,
      A: () => pe,
      D: () => cC,
      H: () => GC,
      K: () => VC,
      L: () => PC,
      O: () => QC,
      Q: () => lC,
      U: () => We,
      X: () => he,
      _: () => re,
      bb: () => qe,
      fb: () => Fe,
      gb: () => Ne,
      jb: () => ge,
      lb: () => me,
      nb: () => eC,
      qb: () => CC,
      ub: () => AC,
      wb: () => XC,
      Ab: () => SC,
      Bb: () => kC,
      Db: () => Oe,
      Gb: () => oC,
      Hb: () => TC,
      Lb: () => Ge,
      Mb: () => Ve,
      Nb: () => YC,
      Qb: () => ye,
      Ub: () => le,
      Vb: () => KC,
      Xb: () => Ie,
      Zb: () => xC,
      $b: () => de,
      _b: () => Ye
    });
    var Xk = Ck(804),
      Sk = Ck(447),
      Tk = Ck(937),
      wk = Ck(946),
      ik = Ck(21),
      Gk = Ck(2417),
      Vk = Ck(1649),
      Yk = Ck(7677),
      dk = Ck(1024),
      uk = Ck(1015),
      Kk = Ck(6450),
      Qk = Ck(116),
      Jk = Ck(795),
      Pk = Ck(814),
      xk = Ck(1009),
      ck = Ck(34),
      Ak = Ck(1004),
      yk = Ck(775),
      Uk = Ck(6649),
      Rk = Ck(6897),
      lk = Ck(6441),
      pk = Ck(1062),
      nk = Ck(1077),
      fk = Ck(975),
      Zk = Ck(990),
      ak = Ck(791),
      qk = Ck(782),
      bk = Ck(778),
      rk = Ck(8612),
      Mk = Ck(42439),
      jk = Ck(1152),
      Lk = Ck(42441),
      zk = Ck(42450),
      hk = Ck(42456),
      Dk = Ck(40024),
      Ek = Ck(42461),
      sk = Ck(40038),
      Ik = Ck(42469);
    const tk = 64,
      Wk = 5e3,
      Hk = 8,
      vk = 4,
      mk = tk * vk,
      Ok = [0, 0, 0, 255],
      gk = [{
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
      Nk = 4,
      Bk = [{
        x: 16,
        y: 16,
        color: gk[0].color
      }, {
        x: 48,
        y: 16,
        color: gk[1].color
      }, {
        x: 16,
        y: 48,
        color: gk[2].color
      }, {
        x: 48,
        y: 48,
        color: gk[3].color
      }, {
        x: 28,
        y: 28,
        color: gk[4].color
      }, {
        x: 35,
        y: 35,
        color: gk[4].color
      }, {
        x: 0,
        y: 0,
        color: Ok
      }, {
        x: 63,
        y: 63,
        color: Ok
      }, {
        x: 1,
        y: 32,
        color: Ok
      }, {
        x: 32,
        y: 1,
        color: Ok
      }, {
        x: 32,
        y: 62,
        color: Ok
      }, {
        x: 62,
        y: 32,
        color: Ok
      }],
      Fk = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function ke(kk, ek) {
      const Ck = "rgba8unorm";
      kk.pushErrorScope("validation");
      const Xk = kk.createShaderModule({
          code: Fk
        }),
        Sk = kk.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: Xk,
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
            module: Xk,
            entryPoint: "fs",
            targets: [{
              format: Ck
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        Tk = (ek, Ck) => {
          const Xk = kk.createBuffer({
            size: Ck.byteLength,
            usage: ek | GPUBufferUsage.COPY_DST
          });
          return kk.queue.writeBuffer(Xk, 0, Ck), Xk
        },
        wk = Tk(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        ik = Tk(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        Gk = Tk(GPUBufferUsage.VERTEX, new Uint8Array(gk.flatMap((kk => {
          let {
            color: ek
          } = kk;
          return [...ek]
        })))),
        Vk = Tk(GPUBufferUsage.STORAGE, new Float32Array(gk.flatMap((kk => {
          let {
            rect: ek
          } = kk;
          return [...ek]
        })))),
        Yk = kk.createBindGroup({
          layout: Sk.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: Vk
            }
          }]
        }),
        dk = kk => {
          kk.setPipeline(Sk), kk.setBindGroup(0, Yk), kk.setVertexBuffer(0, wk), kk.setVertexBuffer(1, Gk), kk.setIndexBuffer(ik, "uint16")
        };
      let uk = null;
      if (ek) {
        const ek = kk.createRenderBundleEncoder({
          colorFormats: [Ck],
          sampleCount: 4
        });
        dk(ek), ek.drawIndexedIndirect(Tk(GPUBufferUsage.INDIRECT, new Uint32Array([6, Nk, 0, 0, 0])), 0), uk = ek.finish()
      }
      const Kk = [tk, tk],
        Qk = kk.createTexture({
          size: Kk,
          format: Ck,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Jk = kk.createTexture({
          size: Kk,
          format: Ck,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        Pk = kk.createBuffer({
          size: mk * tk,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        xk = kk.createCommandEncoder(),
        ck = xk.beginRenderPass({
          colorAttachments: [{
            view: Qk.createView(),
            resolveTarget: Jk.createView(),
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
      return dk(ck), null === uk ? ck.drawIndexed(6, Nk) : (ck.executeBundles([uk]), dk(ck)), ck.drawIndexed(6, 1, 0, 0, Nk), ck.end(), xk.copyTextureToBuffer({
        texture: Jk
      }, {
        buffer: Pk,
        bytesPerRow: mk
      }, Kk), kk.queue.submit([xk.finish()]), null !== await kk.popErrorScope() ? "error" : (await Pk.mapAsync(GPUMapMode.READ), new Uint8Array(Pk.getMappedRange().slice(0)))
    }
    async function ee(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wk,
        Xk = null,
        Sk = !1;
      const Tk = async () => {
        const Ck = await kk.requestAdapter({
          powerPreference: qk.d
        });
        if (null === Ck) return "error";
        const Tk = await Ck.requestDevice();
        if (Sk) return Tk.destroy(), "timeout";
        Xk = Tk;
        const wk = Xk.lost.then((() => "error")),
          ik = await Promise.race([ke(Xk, ek), wk]);
        return "error" === ik ? "error" : function(kk) {
          return !(kk.length < mk * tk) && Bk.every((ek => {
            let {
              x: Ck,
              y: Xk,
              color: Sk
            } = ek;
            const Tk = Xk * mk + Ck * vk;
            return Sk.every(((ek, Ck) => Math.abs(kk[Tk + Ck] - ek) <= Hk))
          }))
        }(ik) ? "pass" : "misdraw"
      };
      try {
        return await (0, jk.g)(Tk(), Ck, `the old Intel draw check didn't settle in ${Ck/1e3} s`)
      } catch (ik) {
        return ik instanceof jk.e ? (Sk = !0, "timeout") : (console.warn("The old Intel draw check failed.", ik), "error")
      } finally {
        var wk;
        null === (wk = Xk) || void 0 === wk || wk.destroy()
      }
    }
    const Ce = "oldIntelDrawCheck";

    function Xe() {
      try {
        return new URLSearchParams(window.location.search).has(Ce)
      } catch {
        return !1
      }
    }
    async function Se(kk, ek) {
      const Ck = navigator.gpu,
        Xk = void 0 === Ck ? "error" : await ee(Ck, ek);
      return kk && (0, ak.J)(Xk, ek), (0, ak.h)(Xk), console.info(`Old Intel draw check: ${Xk}.`), Xk
    }
    var oe = Ck(42473);
    const Te = "bloxd-webgpuOffAfterLoss",
      we = "context:webgl",
      ie = "probe:threw";

    function Ge(kk) {
      return kk.includes("Web page caused context loss and was blocked")
    }

    function Ve(kk) {
      return /\bGL_(?:VENDOR|RENDERER) = Disabled\b/.test(kk) || kk.includes("disabled by enterprise policy or commandline switch") || kk.includes("WebGL is currently disabled")
    }

    function Ye() {
      const kk = document.createElement("canvas");
      let ek = "";
      kk.addEventListener("webglcontextcreationerror", (kk => {
        ek = kk.statusMessage
      }));
      try {
        var Ck, Xk;
        null === (Ck = kk.getContext("webgl")) || void 0 === Ck || null === (Xk = Ck.getExtension("WEBGL_lose_context")) || void 0 === Xk || Xk.loseContext()
      } catch (Sk) {
        return String(Sk)
      }
      return ek
    }

    function de(kk) {
      let ek;
      try {
        ek = kk.getContext("webgl", {
          powerPreference: qk.d
        })
      } catch {
        ek = null
      }
      if (null === ek) return null;
      let Ck = null;
      try {
        const kk = ek.getParameter(ek.MAX_TEXTURE_SIZE);
        Ck = "number" === typeof kk && kk > 0 ? kk : null
      } catch {
        Ck = null
      }
      try {
        var Xk;
        null === (Xk = ek.getExtension("WEBGL_lose_context")) || void 0 === Xk || Xk.loseContext()
      } catch {}
      return Ck
    }
    const ue = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      Ke = "mali_valhall",
      Qe = "mali_bifrost",
      Je = "adreno_6",
      Pe = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const xe = new Set(["nvidia_pre_turing"]),
      ce = new Set(["intel_gen7_8"]),
      Ae = new Set(["intel_gen11"]);

    function ye(kk, ek) {
      return ce.has(ek) || "chrome_os" === kk && Ae.has(ek)
    }
    const Ue = 2,
      Re = new Set(["powervr_rogue"]);

    function le(kk, ek) {
      if ("chrome_os" !== kk) return !1;
      const Ck = ek();
      return null !== Ck && Re.has((0, wk.m)(Ck.vendor, Ck.renderer))
    }

    function pe(kk) {
      return xe.has(kk)
    }

    function ne(kk, ek, Ck) {
      if ("android_qualcomm" === kk && ek === Je && "mobileAndroid" === Ck) return "adreno6_webgl2";
      if (!ue.has(kk)) return null;
      if ("android_arm" === kk && ek === Qe) return "bifrost_webgl2";
      if ("chromeos_intel" === kk) return "cros_intel_webgl2";
      const Xk = "windows_intel_low" === kk ? Pe.get(ek) : void 0;
      return void 0 !== Xk ? Xk : "android_arm" === kk && ek === Ke && "mobileAndroid" !== Ck ? "webgpu_default" : "webgl_default"
    }

    function fe(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return je((() => {
        var Ck, Xk, Sk, ik;
        const Gk = null !== (Ck = null === (Xk = kk.info) || void 0 === Xk ? void 0 : Xk.vendor) && void 0 !== Ck ? Ck : "";
        return "windows" === (0, Qk.getOperatingSystem)() && "" !== Gk && "intel" !== (0, Qk.normaliseGpuVendor)(Gk) ? null : ((0, Qk.seedGpuVendor)(Gk), (0, nk.i)() ? "webgl_default" : ne((0, Tk.j)(), function(kk, ek, Ck) {
          let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
          return Ck !== Qe || "" !== kk && !(0, wk.u)(kk, Qe) ? Xk && null !== Ck && (0, wk.u)(kk, Ck) ? Ck : (0, wk.k)(kk, ek) : Qe
        }(Gk, null !== (Sk = null === (ik = kk.info) || void 0 === ik ? void 0 : ik.architecture) && void 0 !== Sk ? Sk : "", (0, wk.x)(), ek), Pk.siteUsed))
      }))
    }

    function Ze(kk) {
      return je((() => {
        var ek;
        let Ck = !1,
          Sk = null;
        const ik = function(kk, ek, Ck) {
          const Xk = ek.architecture.toLowerCase(),
            Sk = kk => "" === Xk || kk.includes(Xk);
          if ("windows" !== kk || "amd" !== (0, Qk.normaliseGpuVendor)(ek.vendor) || ![...Uk.b.values()].some(Sk)) return !1;
          const wk = Ck(),
            ik = null === wk ? void 0 : (0, Tk.o)(wk.renderer),
            Gk = void 0 === ik ? void 0 : Uk.b.get(ik);
          return void 0 !== Gk && Sk(Gk)
        }(null !== (ek = (0, Qk.pageOperatingSystem)()) && void 0 !== ek ? ek : "other", kk, (() => {
          var kk;
          return Ck = !0, Sk = null !== (kk = (0, qk.o)()) && void 0 !== kk ? kk : (0, qk.E)(), Sk
        }));
        if ((0, Uk.u)(ik, Ck ? function(kk, ek, Ck) {
            const Xk = null === Ck ? "unknown" : (0, Uk.f)(Ck.renderer);
            return kk || "other" === Xk && null !== Ck && function(kk, ek) {
              const Ck = (0, wk.m)(ek.vendor, ek.renderer),
                Xk = (0, wk.k)(kk.vendor, kk.architecture);
              if ("amd_gcn" === Ck && "amd_gcn" === Xk) return /vega/i.test(ek.renderer);
              return "other_amd" === Ck || ("other_amd" === Xk ? (0, wk.u)("amd", Ck) : Ck === Xk)
            }(ek, Ck) ? Xk : "unknown"
          }(ik, kk, Sk) : "" === kk.vendor ? "unknown" : "other"), !ik) return null;
        const Gk = Jk.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Gk && Xk.Fb.has(Gk) ? "vega_webgl2" : Gk
      }))
    }

    function ae() {
      var kk;
      return {
        gpu: null !== (kk = navigator.gpu) && void 0 !== kk ? kk : null,
        webgl2: Ik.d,
        webgl1: () => function(kk) {
          let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.c;
          try {
            ek = kk.getContext("webgl")
          } catch {
            ek = null
          }
          if (null === ek) return [we];
          const Xk = [];
          try {
            for (const Sk of Ck.extensions) null === ek.getExtension(Sk) && Xk.push(Sk);
            for (const [Sk, Tk] of Object.entries(Ck.limits)) {
              const kk = ek[Sk],
                Ck = "number" === typeof kk ? ek.getParameter(kk) : null;
              ("number" !== typeof Ck || Ck < Tk) && Xk.push(`limit:${Sk}`)
            }
            const kk = ek.getShaderPrecisionFormat(ek.VERTEX_SHADER, ek.HIGH_FLOAT);
            (null === kk || kk.precision < Ck.vertexHighFloatBits) && Xk.push("precision:vertex_high_float")
          } catch {
            Xk.push(ie)
          }
          try {
            var Sk;
            null === (Sk = ek.getExtension("WEBGL_lose_context")) || void 0 === Sk || Sk.loseContext()
          } catch {}
          return Xk
        }(document.createElement("canvas")),
        webgl1First: () => Le((() => le((0, Qk.getOperatingSystem)(), qk.E))),
        offAfterLoss: kk => Le((() => kk ? (0, Ak.C)() : ik.b.isWebGpuOffAfterLoss())),
        fewWasmMemories: Zk.c,
        firefox148: fk.d,
        winOldChromium: () => pk.j,
        oldIntelDriver: kk => Le((() => (0, yk.h)(kk))),
        intelGen9: kk => Le((() => (0, yk.s)(kk))),
        storeIntelGen9Verdict: kk => {
          ck.f.setItem(yk.K, kk)
        },
        gpuClassWebGlArm: fe,
        storeGpuClassVerdict: kk => {
          ck.f.setItem(yk.I, kk)
        },
        gpuClassOnWebGl: kk => (0, pk.d)(kk),
        webGlDefaultFamily: kk => {
          var ek;
          const Ck = (0, wk.k)(kk.vendor, kk.architecture);
          return ye(null !== (ek = (0, Qk.pageOperatingSystem)()) && void 0 !== ek ? ek : "other", Ck) || "vega_webgl2" === Ze(kk)
        },
        storeWebGlDefaultFamilyVerdict: kk => {
          ck.f.setItem(yk.R, kk);
          const ek = Le((() => {
            const ek = (0, Qk.pageOperatingSystem)();
            if ("chrome_os" !== ek && "windows" !== ek) return !1;
            const Ck = ck.f.getItem(yk.I);
            if ("windows" === ek && !lk.b.has(Ck)) return !1;
            const Xk = (0, qk.l)();
            return (0, lk.j)({
              gpuClass: (0, Tk.j)(),
              webGpuSettingOn: !0 === ck.f.getItem(Sk.Qc),
              classVerdict: Ck,
              classVerdictOnWebGl: (0, pk.d)(Ck),
              familyVerdictOnWebGl: kk,
              adapterFamily: null === Xk ? null : (0, wk.k)(Xk.vendor, Xk.architecture)
            })
          }));
          (0, lk.l)(ek)
        },
        vegaWebGpuArm: Ze,
        storeOldIntelSeen: ak.d,
        oldIntelDefault: ak.F,
        oldIntelDrawCheck: Se,
        drawsIndirect: (kk, ek) => !0 !== je((() => ek ? ve(kk) : He(kk, window.location.search))),
        oldIntelPassDirect: ak.n,
        drawCheckAsked: Xe,
        override: () => {
          var kk, ek;
          const Ck = Me();
          return be ??= null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.from) && void 0 !== kk ? kk : null, null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.asked) && void 0 !== ek ? ek : null
        },
        claimed: () => {
          const kk = ze((0, Vk.i)());
          return "webgpu" === kk && (0, nk.i)() ? null : kk
        },
        webGpuSetting: () => {
          if ((0, nk.i)()) return null;
          if ("setting" === (0, uk.l)()) return !1;
          const kk = ck.f.getItem(Sk.Qc);
          return "boolean" === typeof kk ? kk : null
        },
        heldBack: () => pk.f,
        storeHoldbackSpared: kk => {
          ck.f.setItem(yk.E, kk)
        },
        intelGen9OnWebGl: () => pk.h,
        Wu: () => Le((() => (0, Kk.h)(Qk.featureFlags.settings.canUseShaderPacks))),
        windows: () => Le((() => "windows" === (0, Qk.getOperatingSystem)())),
        defaultCompatibility: sk.d
      }
    }

    function qe() {
      var kk, ek;
      return null !== (kk = null === (ek = Me(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === ek ? void 0 : ek.asked) && void 0 !== kk ? kk : null
    }
    let be = null;

    function re() {
      return be
    }

    function Me() {
      let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, Gk.n)("render") && "webgl1" === (0, Gk.m)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const ek = [
        ["url", () => new URLSearchParams(window.location.search).get(dk.d)],
        ["key", () => ck.f.getItem(dk.g)],
        ["legacy", () => {
          const ek = localStorage.getItem(Te);
          return null !== ek && kk && localStorage.removeItem(Te), "1" === ek ? "webgl2" : null
        }]
      ];
      for (const [Ck, Xk] of ek) {
        let kk = null;
        try {
          kk = ze(Xk())
        } catch {}
        if (null !== kk) return {
          asked: kk,
          from: Ck
        }
      }
      return null
    }

    function je(kk) {
      try {
        return kk()
      } catch {
        return null
      }
    }

    function Le(kk) {
      try {
        return kk()
      } catch {
        return !1
      }
    }

    function ze(kk) {
      return "lite" === kk ? "webgpu" : "webgl2" === kk || "babylon" === kk ? "webgl" : null
    }

    function he(kk) {
      return "none" === kk || "compatibility_mode" === kk
    }
    async function De() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ae();
      const ek = await async function(kk) {
        var ek, Ck, Xk, Sk, Tk, ik, Gk, Vk, Yk, dk;
        const uk = Ie(kk),
          {
            source: Kk
          } = uk,
          Qk = !uk.asked,
          Jk = "gpu" in uk && uk.heldBack;
        let Pk = {};
        const xk = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
          return Jk && !he(kk) ? {
            reason: "webgl_holdback",
            adapter: null,
            source: Kk
          } : {
            reason: kk,
            adapter: ek,
            source: Kk,
            ...Pk
          }
        };
        if (!("gpu" in uk)) return xk(uk.refused);
        let ck;
        try {
          ck = await (0, jk.g)((0, bk.l)(uk.gpu, {
            compatibility: se(kk, uk)
          }), UC, `requestAdapter didn't settle in ${UC/1e3} s`)
        } catch {
          return xk("adapter_error")
        }
        if ("string" === typeof ck) return xk(ck);
        const {
          adapter: Ak,
          compatibility: yk
        } = ck;
        yk && (Pk = {
          featureLevel: "compatibility"
        });
        const Uk = (0, bk.e)(Ak);
        if ((0, bk.h)(Ak)) return xk("software_adapter", Uk);
        const Rk = kk.windows() && pe((0, wk.k)(Uk.vendor, Uk.architecture));
        if (kk.storeHoldbackSpared(Rk), Jk && !Rk) return xk("webgl_holdback");
        const lk = kk.intelGen9(Ak);
        kk.storeIntelGen9Verdict(lk);
        const pk = lk ? null : kk.gpuClassWebGlArm(Ak, yk);
        kk.storeGpuClassVerdict(null !== pk && void 0 !== pk && pk);
        const nk = kk.webGlDefaultFamily(Uk);
        kk.storeWebGlDefaultFamilyVerdict(nk);
        const fk = kk.oldIntelDriver(Ak);
        null === (ek = kk.storeOldIntelSeen) || void 0 === ek || ek.call(kk, fk);
        const Zk = Qk && fk ? null !== (Ck = null === (Xk = kk.oldIntelDefault) || void 0 === Xk ? void 0 : Xk.call(kk)) && void 0 !== Ck ? Ck : "webgl2" : null,
          qk = null === Zk ? null : (0, ak.u)(Zk);
        if (null !== qk) return xk(qk, Uk);
        const rk = xk(null !== (Sk = Ee(Kk, {
            intelGen9: lk,
            webGlArm: pk,
            webGlDefaultFamily: nk
          }, kk)) && void 0 !== Sk ? Sk : yk ? "compatibility_mode" : "none", Uk),
          Mk = he(rk.reason),
          Lk = Mk && null !== (Tk = null === (ik = kk.vegaWebGpuArm) || void 0 === ik ? void 0 : ik.call(kk, Uk)) && void 0 !== Tk ? Tk : null,
          zk = null === Lk || "vega_webgl2" === Lk ? rk : {
            ...rk,
            vegaArm: Lk
          },
          hk = {
            backend: "webgpu",
            ...zk
          },
          Dk = !Mk || "check" !== Zk && "passed" !== Zk ? null : null === (Gk = null === (Vk = kk.drawsIndirect) || void 0 === Vk ? void 0 : Vk.call(kk, hk, !0)) || void 0 === Gk || Gk,
          Ek = "passed" === Zk && !0 === Dk && !0 === (null === (Yk = kk.oldIntelPassDirect) || void 0 === Yk ? void 0 : Yk.call(kk)),
          sk = Mk && ("check" === Zk || Ek);
        if (Mk && (sk || !0 === (null === (dk = kk.drawCheckAsked) || void 0 === dk ? void 0 : dk.call(kk)))) {
          var Ik, tk, Wk, Hk;
          const ek = null === (Ik = sk ? Dk : null === (tk = kk.drawsIndirect) || void 0 === tk ? void 0 : tk.call(kk, hk, !1)) || void 0 === Ik || Ik;
          if ("pass" !== (null !== (Wk = await (null === (Hk = kk.oldIntelDrawCheck) || void 0 === Hk ? void 0 : Hk.call(kk, sk, ek))) && void 0 !== Wk ? Wk : "error")) return xk("old_intel_selftest", Uk)
        }
        return zk
      }(kk).finally(ak.G);
      if (he(ek.reason)) return {
        backend: "webgpu",
        ...ek
      };
      const Ck = "webgl1" === kk.override(),
        Xk = "not_requested" === ek.reason && ("override" === ek.source || "claim" === ek.source),
        Sk = !Ck && !Xk && kk.webgl1First();
      if (!Ck && !Sk && kk.webgl2()) return {
        backend: "webgl",
        ...ek
      };
      const Tk = kk.webgl1();
      return 0 === Tk.length ? {
        backend: "webgl1",
        ...ek
      } : Sk && kk.webgl2() ? {
        backend: "webgl",
        ...ek
      } : {
        missing: Tk
      }
    }

    function Ee(kk, ek, Ck) {
      let {
        intelGen9: Xk,
        webGlArm: Sk,
        webGlDefaultFamily: Tk
      } = ek;
      return "default" !== kk ? null : Xk && Ck.intelGen9OnWebGl() ? "intel_gen9" : null !== Sk && Ck.gpuClassOnWebGl(Sk) ? "gpu_class_webgl" : Tk ? "gpu_wasm_arm" : null
    }

    function se(kk, ek) {
      let {
        source: Ck
      } = ek;
      return "pack" === Ck || "claim" === Ck ? void 0 : (0, sk.h)(Ck, kk.defaultCompatibility)
    }

    function Ie(kk) {
      const ek = kk.override(),
        Ck = kk.webGpuSetting(),
        Xk = null === ek && !0 !== Ck && kk.Wu(),
        Sk = null !== ek || null !== Ck || Xk ? null : kk.claimed(),
        Tk = null !== ek ? "override" : !0 === Ck ? "setting" : Xk ? "pack" : !1 === Ck ? "setting" : null !== Sk ? "claim" : "default",
        wk = function(kk) {
          return "override" === kk || "setting" === kk
        }(Tk);
      if ("webgl" === ek || "webgl1" === ek || "webgl" === Sk || "setting" === Tk && !1 === Ck) return {
        source: Tk,
        asked: wk,
        refused: "not_requested"
      };
      if (!kk.gpu) return {
        source: Tk,
        asked: wk,
        refused: "no_webgpu_api"
      };
      const ik = "default" === Tk && kk.heldBack();
      if (ik && !kk.windows()) return {
        source: Tk,
        asked: wk,
        refused: "webgl_holdback"
      };
      const Gk = wk ? null : function(kk, ek) {
        if (kk.offAfterLoss("pack" === ek)) return "off_after_loss";
        if (kk.fewWasmMemories()) return "few_wasm_memories";
        if (kk.firefox148()) return "firefox_148";
        return "default" === ek && kk.winOldChromium() ? "win_old_chromium" : null
      }(kk, Tk);
      return null !== Gk ? {
        source: Tk,
        asked: wk,
        refused: ik ? "webgl_holdback" : Gk
      } : {
        source: Tk,
        asked: wk,
        heldBack: ik,
        gpu: kk.gpu
      }
    }
    let te = !1;
    async function We(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ae();
      if (null === kk) return null;
      const Ck = await De(ek);
      te = !("missing" in Ck) && "webgpu" === Ck.backend && "claim" === Ck.source, (0, Rk.i)(!("missing" in Ck) && "webgpu" === Ck.backend);
      const Xk = (0, qk.o)();
      return "missing" in Ck || "webgpu" === Ck.backend ? (0, Uk.w)() : null !== Xk && (0, Uk.r)(Xk.renderer), "missing" in Ck ? Ck : {
        ...Ck,
        load: kk[Ck.backend]
      }
    }

    function He(kk, ek, Ck) {
      var Xk;
      return "webgpu" === kk.backend && (null !== (Xk = iC(kk, ek, "indirectDraws", "off", "on")) && void 0 !== Xk ? Xk : ve(kk, Ck))
    }

    function ve(kk, ek) {
      return "vega_webgpu_no_indirect" === kk.vegaArm || (!(null === kk.adapter || !(0, yk.w)(kk.adapter, ek) || "gen9_no_indirect" !== Jk.c.intel_gen9_indirect_v1) || (!(null === kk.adapter || !(0, yk.u)(kk.adapter, ek)) || null))
    }
    async function me(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ae().gpu,
        Xk = arguments.length > 3 ? arguments[3] : void 0;
      const Sk = He(kk, ek, Xk);
      if (null !== Sk) return Sk;
      if (null === Ck) return !1;
      try {
        var Tk;
        const kk = await (0, jk.g)(Ck.requestAdapter({
          powerPreference: "low-power"
        }).then((async kk => (null !== kk && await (0, bk.f)(kk), kk))), UC, `the low-power requestAdapter didn't settle in ${UC/1e3} s`);
        return (0, yk.u)(null !== (Tk = null === kk || void 0 === kk ? void 0 : kk.info) && void 0 !== Tk ? Tk : {}, Xk)
      } catch (wk) {
        return wk instanceof jk.e
      }
    }

    function Oe(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Qk.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const Sk = iC(kk, ek, "terrainFetch", "texture", "storage");
      return null !== Sk ? Sk : null !== kk.adapter && ((0, yk.n)(kk.adapter, Ck) || (0, yk.m)(kk.adapter, Xk))
    }

    function ge(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Qk.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const Xk = iC(kk, ek, "terrainSlots", "offset", "instance");
      return null !== Xk ? Xk : null !== kk.adapter && null !== Ck && (0, yk.l)(kk.adapter, Ck)
    }

    function Ne(kk, ek) {
      if ("webgpu" !== kk.backend) return !1;
      const Ck = iC(kk, ek, "skyOrder", "early", "last");
      return null !== Ck ? Ck : null !== kk.adapter && (0, wk.k)(kk.adapter.vendor, kk.adapter.architecture) === Ke
    }
    const Be = new Set(["android", "chrome_os", "linux"]);

    function Fe(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Qk.pageOperatingSystem)();
      if ("webgpu" !== kk.backend) return !1;
      const Xk = iC(kk, ek, "uploadCopies", "off", "on");
      return null !== Xk ? Xk : !("compatibility_mode" !== kk.reason || null === Ck || !Be.has(Ck)) || null !== kk.adapter && "powervr_rogue" === (0, wk.k)(kk.adapter.vendor, kk.adapter.architecture)
    }

    function kC(kk, ek, Ck) {
      if ("webgpu" !== kk.backend) return !1;
      const Xk = iC(kk, ek, "sceneDepth", "off", "on");
      return null !== Xk ? Xk : null !== kk.adapter && (0, yk.r)(kk.adapter, Ck)
    }

    function eC(kk, ek) {
      return "webgl" === kk.backend || "webgl1" === kk.backend ? iC(kk, ek, "instancedTerrain", "1", "0") : null
    }

    function CC(kk, ek, Ck) {
      var Xk;
      return "webgl" !== kk.backend ? null : null !== (Xk = iC(kk, ek, "lifeformFold", "1", "0")) && void 0 !== Xk ? Xk : !Ck && null
    }

    function XC(kk, ek) {
      if ("webgl" === kk.backend) {
        var Ck;
        const Xk = !0 === iC(kk, ek, "glFenceTrim", "on", "off"),
          Sk = !0 === iC(kk, ek, "constantArrays", "on", "off"),
          Tk = null !== (Ck = iC(kk, ek, "particleRecords", "inst", "tex")) && void 0 !== Ck ? Ck : "inst" === Jk.c.infernal_records_inst_v1;
        return (Xk ? Ek.h : 0) | (Sk ? Ek.d : 0) | (Tk ? Ek.l : 0)
      }
      if ("webgpu" === kk.backend) {
        return (!0 === iC(kk, ek, "gpuWorkDoneTrim", "on", "off") ? Ek.k : 0) | ("vega_webgpu_pacing" === kk.vegaArm ? Ek.o : 0)
      }
      return 0
    }

    function SC(kk, ek) {
      if ("webgl1" !== kk.backend) return 0;
      const Ck = iC(kk, ek, "slowLinks", "on", "off");
      return null === Ck ? 0 : Ck ? Ek.t : Ek.p
    }

    function oC(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Qk.pageOperatingSystem)();
      if ("webgl" !== kk.backend) return 0;
      const Xk = iC(kk, ek, "vaoPool", "1", "0");
      if (!(null !== Xk && void 0 !== Xk ? Xk : "ios" === Ck)) return 0;
      const Sk = !0 === iC(kk, ek, "vaoPoolSize", "256", "64");
      return Ek.w | (Sk ? Ek.v : 0)
    }

    function TC(kk, ek) {
      return "webgpu" !== kk.backend || ek && (null === kk.adapter || !(0, Ak.G)(kk.adapter))
    }

    function wC(kk, ek, Ck, Xk) {
      const Sk = new URLSearchParams(ek).get(Ck),
        Tk = null !== Sk && void 0 !== Sk ? Sk : null === kk ? null : (0, Vk.h)(Ck);
      return null !== Tk && Xk(Tk) ? (te ||= null === Sk && "webgpu" === (null === kk || void 0 === kk ? void 0 : kk.backend), Tk) : null
    }

    function iC(kk, ek, Ck, Xk, Sk) {
      const Tk = wC(kk, ek, Ck, (kk => kk === Xk || kk === Sk));
      return null === Tk ? null : Tk === Xk
    }

    function GC(kk) {
      return null !== kk && "missing" in kk
    }

    function VC(kk) {
      return 1 === kk.missing.length && kk.missing[0] === we
    }

    function YC(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !KC(),
        Ck = arguments.length > 2 ? arguments[2] : void 0;
      return ek ? function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik.b,
          Ck = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Xk = "start_failed" === kk || "pipeline_failed" === kk,
            Sk = (0, oe.h)(kk, Ck),
            Tk = ek.turnOffWebGpuAfterDeviceLoss(Xk ? "visible" : (0, Ak.g)((0, xk.h)()), Xk, Sk);
          return te && (0, Vk.r)("webgpuLoss"), ek.isWebGpuOffAfterLoss() && "webgpu" === ze(ck.f.getItem(dk.g)) && ck.f.removeItem(dk.g), (0, Gk.n)("webgpuloss") && (0, Yk.d)((ek => {
            var Ck;
            ek.noteWebGpuLoss(Tk ? kk : `${kk}, which nothing kept`, null !== (Ck = Sk.message) && void 0 !== Ck ? Ck : null)
          })), Tk
        } catch {
          return !1
        }
      }(kk, ik.b, Ck) ? null : "neither storage nor the address keeps WebGPU off" : "the URL asks for WebGPU"
    }
    const dC = "framePacing";

    function uC(kk, ek) {
      const Ck = wC("webgpu" === (null === ek || void 0 === ek ? void 0 : ek.backend) ? ek : null, kk, dC, (kk => /^\d{1,9}$/.test(kk)));
      return null !== Ck ? Number(Ck) : "webgpu" === (null === ek || void 0 === ek ? void 0 : ek.backend) && "vega_webgpu_pacing" === ek.vegaArm ? Ue : void 0
    }

    function KC() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === ze(new URLSearchParams(kk).get(dk.d))
      } catch {
        return !1
      }
    }

    function QC(kk) {
      return !!PC(kk) || kk instanceof Error && !(kk instanceof WebAssembly.RuntimeError) && kk.message.startsWith(`${rk.P.RenderSurfaceUnusable}:`)
    }
    const JC = /^GPU(?:CommandEncoder\.(?:beginRenderPass|beginComputePass|finish)|RenderBundleEncoder\.finish|Texture\.createView): Unable to /;

    function PC(kk) {
      const ek = kk instanceof Lk.c ? kk.trap : kk,
        {
          name: Ck,
          message: Xk
        } = null !== ek && void 0 !== ek ? ek : {};
      return "InvalidStateError" === Ck && "string" === typeof Xk && (Xk.startsWith("GPUDevice.") || JC.test(Xk))
    }

    function xC(kk, ek) {
      return kk === yC ? QC(ek) ? "start_failed" : null : PC(ek) ? "frames_refused" : null
    }

    function cC(kk) {
      const ek = kk;
      return "function" === typeof ek.G9 && "function" === typeof ek.q4 ? ek : null
    }

    function AC(kk) {
      return "function" === typeof kk.JK ? kk : null
    }
    const yC = "openRenderer";
    const UC = 5e3,
      RC = 15e3;
    async function lC(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = () => (0, jk.g)(function(kk, ek, Ck, Xk, Sk, Tk) {
          const wk = (0, Lk.f)(kk, ek, (() => kk.JK(Ck, Xk, Sk, Tk.indirectHangs, Tk.storagePullBreaks, Tk.splitPassBreaks, Tk.earlySky, Tk.instancedTerrain, Tk.cellLight, Tk.framesAhead, Tk.webGpuRestores, Tk.bufferCopiesCrash, Tk.khrWarmLinks, Tk.heldFrames, Tk.lifeformFold, Tk.underwaterTwins, Tk.iosWebKit15, Tk.firstInstanceBreaks, Tk.ios15SerialLinks))),
            {
              firstVertex: ik
            } = Tk,
            Gk = void 0 !== kk.aek;
          return void 0 !== ik || Gk ? wk.then((kk => (void 0 !== ik && (0, hk.c)(Ck, ik), Gk && (0, Dk.c)(Ck), kk))) : wk
        }(kk, ek, Ck, Xk, Sk, Tk), RC, `${rk.P.RenderSurfaceUnusable}: the renderer didn't open in ${RC/1e3} s`, nC),
        ik = new zk.f(Ck);
      try {
        return await wk()
      } catch (Gk) {
        if (!(0, zk.i)(Gk)) throw Gk;
        const kk = await ik.waitForRestore();
        if ("restored" !== kk) throw Gk.message += "not_restored" === kk ? `; not restored in ${zk.e/1e3} s` : "; no loss event", Gk;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await wk()
      } finally {
        ik.stop()
      }
    }
    async function pC(kk, ek, Ck, Xk, Sk, Tk) {
      if ("function" !== typeof kk.zkk) throw new Error("this core has no set_renderer");
      const wk = await lC(ek, yC, Ck, Sk, Xk, Tk);
      try {
        kk.zkk(wk)
      } catch (ik) {
        throw nC(wk), ik
      }
    }

    function nC(kk) {
      try {
        kk.free()
      } catch {}
    }
  },
  42602: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      e: () => xk,
      f: () => Jk,
      g: () => Pk,
      k: () => uk,
      n: () => Kk,
      o: () => Yk,
      q: () => dk,
      r: () => Qk
    });
    class Xk extends Error {
      constructor(kk) {
        super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
          cause: kk
        }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
      }
    }
    let Sk = null,
      Tk = null,
      wk = null;
    const ik = [];
    let Gk = null;

    function Vk(kk, ek) {
      try {
        kk(ek)
      } catch (Ck) {
        console.error("[bloxd-wasm-client] the game chunk's listener failed", Ck)
      }
    }

    function Yk() {
      return Gk
    }

    function dk(kk) {
      null === Gk ? ik.push(kk) : Vk(kk, Gk)
    }

    function uk(kk) {
      return Sk ??= Promise.all([Ck.e(102), Ck.e(139), Ck.e(227), Ck.e(106), Ck.e(265), Ck.e(308), Ck.e(166), Ck.e(291), Ck.e(136), Ck.e(347), Ck.e(348), Ck.e(312), Ck.e(111), Ck.e(113), Ck.e(290), Ck.e(170), Ck.e(269), Ck.e(60), Ck.e(127), Ck.e(349), Ck.e(335), Ck.e(322), Ck.e(307), Ck.e(82)]).then((() => Ck(46023))).then((ek => {
        ek.loadAudio(kk), Gk = ek;
        for (const kk of ik.splice(0)) Vk(kk, ek);
        return ek
      })).catch((kk => {
        throw Sk = null, kk
      })), Sk
    }
    async function Kk(kk, ek) {
      try {
        const Ck = await uk(kk);
        await Ck.loadClientGame(ek)
      } catch (Ck) {
        throw new Xk(Ck)
      }
    }

    function Qk(kk, ek) {
      Tk = {
        running: kk,
        shell: ek
      }
    }

    function Jk() {
      return wk
    }
    async function Pk(kk) {
      const ek = Tk;
      if ((null === ek || void 0 === ek ? void 0 : ek.running) !== kk) throw new Error("the core's session has ended");
      const Ck = await uk(ek.shell.audio).catch((kk => {
        throw new Xk(kk)
      }));
      if (null !== wk) return wk;
      if (Tk !== ek || kk.isStopped) throw new Error("the core stopped while the game code loaded");
      if (wk = Ck.startGameHost(kk, ek.shell), null === wk) throw new Error("the core's shared tables didn't read, so the game can't start");
      return wk
    }

    function xk() {
      null !== wk && (null !== Gk ? Gk.endGameHost(wk) : wk.closeGame()), wk = null, Tk = null
    }
  },
  42439: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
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
  42478: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Jk,
      h: () => xk,
      l: () => ik
    });
    var Xk = Ck(8340),
      Sk = Ck(6452),
      Tk = Ck(1108),
      wk = Ck(6468);

    function ik() {
      return (0, Sk.l)() || (0, wk.shaderPackPresetV2ArmLowAppliesOnGl)() || (0, Tk.g)() ? "low" : "classic"
    }
    const Gk = {
        classic: 0,
        low: 1
      },
      Vk = 0,
      Yk = 1,
      dk = 2,
      uk = 3,
      Kk = {
        [Yk]: "another build's",
        [dk]: "altered",
        [uk]: "not a look's file"
      },
      Qk = {};

    function Jk(kk) {
      const ek = Qk[kk] ??= ("low" === kk ? Ck.e(46).then((() => Ck.t(45971, 17))) : Ck.e(45).then((() => Ck.t(45973, 17)))).then((kk => {
        let {
          default: ek
        } = kk;
        return ek
      }));
      return ek.catch((() => {
        Qk[kk] === ek && delete Qk[kk]
      })), ek
    }
    class Pk {
      constructor(kk) {
        this.module = kk, this.loading = {}
      }
      vx() {
        return this.module.vx()
      }
      loaded(kk) {
        return this.module.fek(Gk[kk])
      }
      ensure(kk) {
        if (this.loaded(kk)) return Promise.resolve();
        const ek = this.loading[kk] ??= Jk(kk).then((ek => {
          var Ck;
          const Sk = this.module.Zek(Gk[kk], ek);
          if (Sk !== Vk) throw Sk === dk && (0, Xk.k)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${kk} look's file was refused (${null!==(Ck=Kk[Sk])&&void 0!==Ck?Ck:Sk})`)
        }));
        return ek.catch((() => {
          this.loading[kk] === ek && delete this.loading[kk]
        })), ek
      }
    }

    function xk(kk) {
      const ek = kk;
      return "function" !== typeof ek.Zek || "function" !== typeof ek.fek ? null : new Pk(ek)
    }
  },
  42485: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      g: () => Yk,
      h: () => Vk
    });
    var Xk = Ck(1653),
      Sk = Ck(1004);
    const Tk = "wasmNoContextWaited",
      wk = "wasmNoContextBlockedAt",
      ik = Sk.b + 1e4;

    function Gk(kk, ek) {
      return kk && (0, Xk.d)(wk, ek, Xk.b), (0, Xk.d)(Tk, ek, Xk.b) ? "full" : kk && Vk(ek) > 0 ? "blockLeft" : null
    }

    function Vk(kk) {
      var ek;
      const Ck = Number(null !== (ek = (0, Xk.o)((0, Xk.z)(), wk)) && void 0 !== ek ? ek : NaN) + ik - kk;
      return Ck > 0 && Ck <= ik ? Ck : 0
    }

    function Yk() {
      try {
        var kk;
        null === (kk = (0, Xk.z)()) || void 0 === kk || kk.removeItem(wk)
      } catch {}
    }
  },
  42461: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Ak,
      D: () => ck,
      d: () => Yk,
      h: () => Gk,
      k: () => Vk,
      l: () => Qk,
      m: () => xk,
      o: () => Kk,
      p: () => Pk,
      t: () => Jk,
      v: () => uk,
      w: () => dk
    });
    var Xk = Ck(6492),
      Sk = Ck(795),
      Tk = Ck(116);
    const wk = 1,
      ik = 3,
      Gk = 4,
      Vk = 8,
      Yk = 16,
      dk = 32,
      uk = 64,
      Kk = 128,
      Qk = 512,
      Jk = 256,
      Pk = 1024,
      xk = 2048;

    function ck(kk, ek) {
      return 0 === ek ? kk : (null !== kk && void 0 !== kk ? kk : 0) | ek
    }

    function Ak(kk) {
      var ek;
      const Ck = (0, Tk.pageOperatingSystem)();
      return null !== (ek = function(kk, ek, Ck, Xk) {
        return (Ck ? Xk : "android" === ek) && "webgl" === kk ? wk : void 0
      }(kk, Ck, (0, Tk.isMobileApp)(), (0, Xk.h)())) && void 0 !== ek ? ek : function(kk, ek, Ck) {
        return "windows" !== ek || "webgl" !== kk && "webgpu" !== kk || "capped" !== Ck ? void 0 : ik
      }(kk, Ck, Sk.c.cpu_warm_links_v1)
    }
  },
  42433: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ue,
      g: () => Te,
      h: () => ce,
      i: () => Xe,
      k: () => ye,
      n: () => Pe,
      q: () => Ce,
      t: () => oe,
      w: () => ke,
      A: () => Ge,
      D: () => Ye,
      H: () => ae,
      L: () => qe,
      O: () => Ze,
      R: () => Je,
      V: () => we,
      W: () => Ke,
      Z: () => re,
      $: () => be,
      bb: () => Qe,
      db: () => Ue,
      hb: () => xe,
      lb: () => de,
      pb: () => Me
    });
    var Xk = Ck(145),
      Sk = Ck(21),
      Tk = Ck(7202),
      wk = Ck(116),
      ik = Ck(782),
      Gk = Ck(6513),
      Vk = Ck(2614),
      Yk = Ck(7556),
      dk = Ck(1009),
      uk = Ck(1004),
      Kk = Ck(34),
      Qk = Ck(2610),
      Jk = Ck(990),
      Pk = Ck(42435),
      xk = Ck(42478),
      ck = Ck(42485),
      Ak = Ck(42456),
      yk = Ck(42488),
      Uk = Ck(42461),
      Rk = Ck(795),
      lk = Ck(42510);
    const pk = 1,
      nk = new Set(["intel_gen7_8", "intel_gen9"]),
      fk = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      Zk = nk;

    function ak(kk, ek, Ck) {
      return "webgl" === kk && "windows" === ek ? Ck() : null
    }

    function qk(kk) {
      return function(kk, ek, Ck, Xk) {
        const Sk = ak(kk, ek, Xk);
        if (null !== Sk) return nk.has(Sk) || fk.has(Sk) && "capped" === Ck ? pk : void 0
      }(kk.backend, (0, wk.pageOperatingSystem)(), Rk.c.khr_warm_links_v1, (() => (0, lk.e)(kk)))
    }

    function bk(kk, ek, Ck) {
      const Xk = ak(kk, ek, Ck);
      return null !== Xk && fk.has(Xk)
    }

    function rk(kk) {
      const {
        khr_warm_links_v1: ek,
        khr_later_links_v1: Ck
      } = Rk.c;
      return Xk = kk.backend, Sk = (0, wk.pageOperatingSystem)(), Tk = Ck, ik = () => (0, lk.e)(kk), "capped" === ek && "side_by_side" === Tk && bk(Xk, Sk, ik) ? Uk.m : 0;
      var Xk, Sk, Tk, ik
    }

    function Mk(kk) {
      return function(kk, ek, Ck) {
        if ("android" === ek) return !1;
        const Xk = ak(kk, ek, Ck);
        return (null === Xk || !Zk.has(Xk)) && void 0
      }(kk.backend, (0, wk.pageOperatingSystem)(), (() => (0, lk.e)(kk)))
    }
    var jk = Ck(42517),
      Lk = (Ck(42562), Ck(42721)),
      zk = Ck(937),
      hk = Ck(946),
      Dk = Ck(814),
      Ek = Ck(872);
    const sk = new Set(["windows", "macos", "chrome_os"]);

    function Ik() {
      const kk = (0, wk.getOperatingSystem)();
      if ((0, wk.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === kk ? "ios" : "other",
        os: kk
      };
      if (!(0, wk.isBlink)() || !sk.has(kk)) return null;
      const ek = (0, ik.x)();
      if (!ek || "none" !== (0, Ek.d)(ek)) return null;
      const Ck = (0, hk.m)(ek.vendor, ek.renderer),
        Xk = (0, zk.r)("");
      return "unknown" === Ck || "other" === Ck || null === Xk ? null : {
        vendor: (0, wk.normaliseGpuVendor)(ek.vendor),
        family: Ck,
        gpuClass: Xk,
        os: kk
      }
    }

    function tk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Pk.o)(),
          override: () => (0, Pk.bb)(!1)
        },
        ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik;
      try {
        const Ck = ek();
        if (null === Ck) return !1;
        const Xk = (0, Pk.Xb)(kk);
        if (!("gpu" in Xk) || Xk.heldBack && (!kk.windows() || !(0, Pk.A)(Ck.family))) return !1;
        if ("windows" === Ck.os && "qualcomm" === Ck.vendor && void 0 === (0, Pk.s)(kk, Xk)) return !1;
        const Sk = "windows" === Ck.os && "intel_gen9" === Ck.family,
          Tk = {
            intelGen9: Sk,
            webGlArm: Sk ? null : (0, Pk.y)(Ck.gpuClass, Ck.family, Dk.siteUsed),
            webGlDefaultFamily: (0, Pk.Qb)(Ck.os, Ck.family)
          };
        return null === (0, Pk.t)(Xk.source, Tk, kk)
      } catch (Ck) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Ck), !1
      }
    }
    var Wk = Ck(42536),
      Hk = Ck(2367),
      vk = Ck(1053);

    function mk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (kk) {
        case "override":
          return `override:${null!==ek&&void 0!==ek?ek:"unknown"}`;
        case "setting":
          return `setting:${(0,vk.k)(!1,Ck)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return kk;
        default:
          return kk
      }
    }
    var Ok = Ck(42469);
    const gk = "wasmJoinBuild";
    let Nk = null,
      Bk = null,
      Fk = null;

    function ke(kk) {
      Fk = kk
    }
    let ee = !1;

    function Ce() {
      ee = !0
    }

    function Xe() {
      return ee
    }
    let Se = !1;

    function oe() {
      Se = !0
    }

    function Te() {
      return Se
    }

    function we() {
      return Fk
    }
    let ie = null;

    function Ge(kk) {
      ie = kk, (0, dk.c)(kk), Qk.b.noteOpened()
    }
    const Ve = "wasmClientRenderLost";

    function Ye() {
      Kk.g.setItem(Ve, !0)
    }

    function de() {
      return !0 === Kk.g.getItem(Ve)
    }

    function ue() {
      ie = null
    }

    function Ke() {
      return ie
    }

    function Qe() {
      if (null === Nk) {
        Kk.f.removeItem("wasmLastPick"), Kk.f.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, dk.j)(), Nk = (0, Jk.k)().then((() => (0, Pk.U)(jk.c))).then((kk => (Qk.b.notePick(kk, (0, wk.pageOperatingSystem)()), function(kk) {
          if (null !== kk && !("missing" in kk) && "not_requested" === kk.reason) try {
            (0, Hk.f)({
              id: "device.webgpu_not_requested",
              value: mk(kk.source, (0, Pk._)())
            })
          } catch (ek) {
            console.error("Failed to report device.webgpu_not_requested", ek)
          }
        }(kk), Ck.e(356).then((() => Ck(45969))).then((kk => {
          let {
            scheduleWebGpuOffReset: ek
          } = kk;
          ek()
        }), (kk => {
          console.warn("The WebGPU setting's off reset didn't load", kk)
        })), null === kk || (0, Pk.H)(kk) && (0, Pk.K)(kk) || (0, ck.g)(), null === kk || (0, Pk.H)(kk) || (Bk = Lk.e[kk.backend], (0, Yk.o)(kk), Sk.b.followGameGpu("webgpu" === kk.backend ? kk.adapter : null), "webgpu" === kk.backend && (0, Wk.i)()), kk)))
      }
      return Nk
    }

    function Je() {
      return Bk
    }

    function Pe(kk) {
      return kk ? kk.load() : Promise.resolve().then((function() {
        var kk = new Error("Cannot find module '@bloxd/wasm/client'");
        throw kk.code = "MODULE_NOT_FOUND", kk
      })).then((kk => kk.bloxdWasmClient))
    }

    function xe(kk) {
      Kk.f.setItem(gk, kk)
    }

    function ce() {
      return null !== Kk.f.getItem(gk)
    }

    function Ae(kk, ek) {
      const Ck = Kk.f.getItem(gk);
      return null === Ck ? function(kk) {
        if (!1 === (0, ik.t)()) return "webgl1";
        if (void 0 !== (0, Xk.e)(kk, "webgpu") && tk()) return "webgpu";
        return function() {
          try {
            return (0, Pk.Ub)((0, wk.getOperatingSystem)(), ik.o)
          } catch (kk) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", kk), !1
          }
        }() ? "webgl1" : "webgl"
      }(kk) : "none" === Ck ? null : "string" === typeof Ck && void 0 !== (0, Xk.e)(kk, Ck) ? Ck : (ek && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Ck)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function ye() {
      if (null === jk.c) return Pe(null);
      const kk = Ae(jk.c, !0);
      return "webgl" === kk && (0, xk.e)((0, xk.l)()).catch((() => {})), null === kk ? null : jk.c[kk]()
    }

    function Ue() {
      if (null !== Nk || null === jk.c) return;
      const kk = Ae(jk.c, !1);
      ("webgl" === kk || "webgpu" === kk && (0, ik.s)()) && (0, Ok.b)()
    }
    let Re = null,
      le = null,
      pe = !1,
      ne = null,
      fe = null;

    function Ze() {
      return Re ??= Qe().then((async kk => {
        const ek = null !== kk && !(0, Pk.H)(kk),
          Ck = ek ? qk(kk) : void 0,
          Xk = ek && (0, Vk.b)(),
          Sk = {
            indirectHangs: ek && await (0, Pk.lb)(kk, window.location.search),
            storagePullBreaks: ek && (0, Pk.Db)(kk, window.location.search),
            firstInstanceBreaks: ek && (0, Pk.jb)(kk, window.location.search),
            splitPassBreaks: ek && (0, Pk.Bb)(kk, window.location.search),
            earlySky: ek && (0, Pk.gb)(kk, window.location.search),
            instancedTerrain: ek ? (0, Pk.nb)(kk, window.location.search) : null,
            cellLight: ek && await (0, Tk.k)("cellLight"),
            framesAhead: (0, Pk.u)(window.location.search, ek ? kk : null),
            webGpuRestores: !ek || (0, Pk.Hb)(kk, (0, yk.d)()),
            bufferCopiesCrash: ek && (0, Pk.fb)(kk, window.location.search),
            firstVertex: ek ? (0, Ak.e)(kk.backend, window.location.search) : void 0,
            khrWarmLinks: Ck,
            underwaterTwins: ek ? Mk(kk) : void 0,
            heldFrames: ek ? (0, Uk.D)((0, Uk.A)(kk.backend), (0, Pk.wb)(kk, window.location.search) | (0, Pk.Gb)(kk, window.location.search) | (0, Pk.Ab)(kk, window.location.search) | rk(kk)) : void 0,
            lifeformFold: ek ? (0, Pk.qb)(kk, window.location.search, Xk) : null,
            iosWebKit15: ek ? Xk : void 0,
            ios15SerialLinks: Xk ? (0, Gk.i)() : void 0
          };
        return le = Sk.indirectHangs, pe = ek && function(kk) {
          return bk(kk.backend, (0, wk.pageOperatingSystem)(), (() => (0, lk.e)(kk)))
        }(kk), ne = !Sk.webGpuRestores, fe = ek && "webgpu" === kk.backend && null !== kk.adapter && (0, uk.G)(kk.adapter), Sk
      })), Re
    }

    function ae() {
      return le
    }

    function qe() {
      return pe
    }

    function be() {
      return ne
    }

    function re() {
      return fe
    }
    async function Me() {
      const kk = null === Nk ? null : await Nk;
      return null !== kk && (0, Pk.H)(kk) && (Nk = null, Re = null, le = null, ne = null), Qe()
    }
  },
  42456: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      e: () => Tk
    });
    var Xk = Ck(946);
    const Sk = "provokingVertex";

    function Tk(kk, ek) {
      if ("webgl" !== kk) return;
      const Ck = new URLSearchParams(ek).get(Sk);
      return "first" === Ck || "last" !== Ck && null
    }
    const wk = new WeakSet;

    function ik(kk, ek) {
      var Ck, Sk;
      let Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ck = null === (Sk = globalThis.navigator) || void 0 === Sk ? void 0 : Sk.userAgent) && void 0 !== Ck ? Ck : "";
      try {
        !1 === ek || wk.has(kk) || (wk.add(kk), kk.addEventListener("webglcontextrestored", (() => {
          ik(kk, ek, Tk)
        })));
        const Ck = kk.getContext("webgl2");
        if (null === Ck || Ck.isContextLost()) return !1;
        if (!(null !== ek && void 0 !== ek ? ek : function(kk, ek) {
            var Ck, Sk;
            const Tk = kk.getExtension("WEBGL_debug_renderer_info");
            if (null === Tk) return !1;
            return function(kk, ek, Ck) {
              return Ck.includes("Windows") && "adreno_6" === (0, Xk.m)(kk, ek)
            }(String(null !== (Ck = kk.getParameter(Tk.UNMASKED_VENDOR_WEBGL)) && void 0 !== Ck ? Ck : ""), String(null !== (Sk = kk.getParameter(Tk.UNMASKED_RENDERER_WEBGL)) && void 0 !== Sk ? Sk : ""), ek)
          }(Ck, Tk))) return !1;
        const Sk = Ck.getExtension("WEBGL_provoking_vertex");
        return null !== Sk && (Sk.provokingVertexWEBGL(Sk.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (Gk) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", Gk), !1
      }
    }
  },
  42473: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk,
      f: () => ik,
      h: () => Yk,
      l: () => wk
    });
    var Xk = Ck(1029),
      Sk = Ck(1041);
    let Tk;

    function wk(kk) {
      var ek;
      const Ck = Tk;
      return Tk = void 0, null !== (ek = Gk(kk)) && void 0 !== ek ? ek : Ck
    }

    function ik(kk) {
      let ek;
      try {
        ek = Gk(kk), void 0 !== ek && (Tk = ek, (0, Sk.g)((0, Xk.p)(ek.reason, ek.message)))
      } catch (Ck) {
        console.warn("Couldn't keep the WebGPU loss's cause", Ck)
      }
      return ek
    }

    function Gk(kk) {
      var ek;
      const Ck = null === kk || void 0 === kk || null === (ek = kk.K8) || void 0 === ek ? void 0 : ek.call(kk),
        Xk = null === kk || void 0 === kk ? void 0 : kk.I6();
      if (void 0 === Xk) return;
      const Sk = new Error(Xk);
      return void 0 !== Ck && (Sk.reason = Ck), Sk
    }

    function Vk(kk) {
      return kk instanceof Error ? kk : void 0
    }

    function Yk(kk, ek) {
      return "lost" !== kk && "frames_refused" !== kk ? {} : (0, Xk.p)("frames_refused" === kk ? kk : null === ek || void 0 === ek ? void 0 : ek.reason, null === ek || void 0 === ek ? void 0 : ek.message)
    }
  },
  42517: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      c: () => Tk
    });
    var Xk = Ck(42520);
    const Sk = new WeakSet;
    const Tk = {
        webgpu: async () => (function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === kk || Sk.has(kk.prototype)) return;
          Sk.add(kk.prototype);
          const ek = kk.prototype.requestDevice;
          kk.prototype.requestDevice = function(kk) {
            var Ck;
            const Sk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.requiredLimits) && void 0 !== Ck ? Ck : {},
              Tk = Object.keys(Sk).filter((kk => !(kk in this.limits)));
            if (0 === Tk.length) return ek.call(this, kk);
            const wk = Object.fromEntries(Object.entries(Sk).filter((kk => {
              let [ek] = kk;
              return ek in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${Tk.join(", ")}`), (0, Xk.reportDroppedRequiredLimits)(Tk), ek.call(this, {
              ...kk,
              requiredLimits: wk
            })
          }
        }(), (await Ck.e(7).then((() => Ck(45975)))).bloxdWasmWebgpu),
        webgl: async () => (await Ck.e(5).then((() => Ck(45983)))).bloxdWasmWebgl,
        webgl1: async () => (await Ck.e(6).then((() => Ck(45995)))).bloxdWasmWebgl1
      },
      wk = async () => (await Ck.e(4).then((() => Ck(46009)))).compileAnimationPackInWasm
  },
  42510: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk
    });
    var Xk = Ck(946),
      Sk = Ck(116),
      Tk = Ck(782);
    const wk = new Set(["android", "ios"]);
    let ik = null;

    function Gk() {
      return ik ??= function() {
        let kk = null;
        try {
          var ek, Ck, Sk;
          const wk = document.createElement("canvas"),
            ik = {
              powerPreference: Tk.d
            };
          if (kk = null !== (ek = wk.getContext("webgl2", ik)) && void 0 !== ek ? ek : wk.getContext("webgl", ik), !kk) return null;
          const Gk = kk.getExtension("WEBGL_debug_renderer_info");
          if (!Gk) return "unknown";
          const Vk = String(null !== (Ck = kk.getParameter(Gk.UNMASKED_RENDERER_WEBGL)) && void 0 !== Ck ? Ck : "");
          return "" === Vk ? "unknown" : (0, Xk.m)(String(null !== (Sk = kk.getParameter(Gk.UNMASKED_VENDOR_WEBGL)) && void 0 !== Sk ? Sk : ""), Vk)
        } catch {
          return null
        } finally {
          try {
            var wk, ik;
            null === (wk = kk) || void 0 === wk || null === (ik = wk.getExtension("WEBGL_lose_context")) || void 0 === ik || ik.loseContext()
          } catch {}
        }
      }(), ik
    }

    function Vk(kk) {
      const ek = (0, Sk.pageOperatingSystem)();
      return null === ek ? null : function(kk, ek, Ck) {
        const Sk = "software_adapter" === kk.reason ? null : kk.adapter,
          Tk = null === Sk || "" === Sk.vendor ? null : (0, Xk.k)(Sk.vendor, Sk.architecture);
        return null !== Tk && "other_intel" !== Tk ? Tk : wk.has(ek) ? null : Ck()
      }(kk, ek, Gk)
    }
  },
  42469: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      d: () => Gk
    });
    var Xk = Ck(782);
    let Sk = !1;

    function Tk() {
      let kk = null;
      try {
        return kk = document.createElement("canvas").getContext("webgl2"), null !== kk
      } catch {
        return !1
      } finally {
        try {
          var ek, Ck;
          null === (ek = kk) || void 0 === ek || null === (Ck = ek.getExtension("WEBGL_lose_context")) || void 0 === Ck || Ck.loseContext()
        } catch {}
      }
    }

    function wk() {
      "hidden" === document.visibilityState && (Sk = !1, document.removeEventListener("visibilitychange", wk))
    }

    function ik() {
      Sk || "visible" !== document.visibilityState || !(0, Xk.s)() && !Tk() || (Sk = !0, document.addEventListener("visibilitychange", wk))
    }

    function Gk() {
      return Sk || Tk()
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);