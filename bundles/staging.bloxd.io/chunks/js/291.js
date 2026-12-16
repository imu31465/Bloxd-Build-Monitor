export const id = 291;
export const ids = [291];
export const modules = {
  41301: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw,
      f: () => Dw
    });
    const Fw = "renderer",
      Dw = "bloxdRenderer"
  },
  41297: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => QU,
      f: () => gU,
      h: () => HP,
      k: () => xP,
      m: () => kP,
      n: () => pU,
      p: () => AP,
      q: () => aP,
      u: () => tU,
      x: () => FU,
      z: () => DU,
      A: () => KU,
      B: () => LU,
      F: () => ZU,
      J: () => CP,
      K: () => SP,
      M: () => mP,
      N: () => qP,
      R: () => VP,
      V: () => TP,
      W: () => OP,
      X: () => IP,
      Y: () => XP,
      Z: () => eU,
      bb: () => NP,
      db: () => rP,
      hb: () => cP,
      ib: () => bP,
      kb: () => wU,
      nb: () => uP,
      pb: () => uU,
      sb: () => ZP,
      vb: () => sP,
      wb: () => oU,
      yb: () => GP,
      Cb: () => pP,
      zb: () => jP
    });
    var Fw = Uw(866),
      Dw = Uw(459),
      uw = Uw(989),
      jw = Uw(997),
      pw = Uw(18),
      ow = Uw(1691),
      Lw = Uw(1651),
      Kw = Uw(6938),
      tw = Uw(41301),
      ew = Uw(5742),
      Qw = Uw(127),
      hw = Uw(849),
      Ew = Uw(868),
      Zw = Uw(1051),
      gw = Uw(36),
      Ww = Uw(1045),
      nw = Uw(836),
      sw = Uw(5761),
      aw = Uw(1083),
      Aw = Uw(1096),
      lw = Uw(1026),
      dw = Uw(1037),
      Hw = Uw(842),
      qw = Uw(840),
      Mw = Uw(838),
      mw = Uw(7782),
      fw = Uw(41306),
      Bw = Uw(1161),
      zw = Uw(41311),
      Yw = Uw(41318),
      Sw = Uw(41323),
      iw = Uw(41331),
      kw = Uw(38533),
      xw = Uw(41340);
    const Gw = 64,
      vw = 5e3,
      Cw = 8,
      yw = 4,
      Rw = Gw * yw,
      Ow = [0, 0, 0, 255],
      Tw = [{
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
      Jw = 4,
      Vw = [{
        x: 16,
        y: 16,
        color: Tw[0].color
      }, {
        x: 48,
        y: 16,
        color: Tw[1].color
      }, {
        x: 16,
        y: 48,
        color: Tw[2].color
      }, {
        x: 48,
        y: 48,
        color: Tw[3].color
      }, {
        x: 28,
        y: 28,
        color: Tw[4].color
      }, {
        x: 35,
        y: 35,
        color: Tw[4].color
      }, {
        x: 0,
        y: 0,
        color: Ow
      }, {
        x: 63,
        y: 63,
        color: Ow
      }, {
        x: 1,
        y: 32,
        color: Ow
      }, {
        x: 32,
        y: 1,
        color: Ow
      }, {
        x: 32,
        y: 62,
        color: Ow
      }, {
        x: 62,
        y: 32,
        color: Ow
      }],
      rw = "\n@group(0) @binding(0) var<storage, read> rects: array<vec4f>;\n\nstruct Out {\n\t@builtin(position) position: vec4f,\n\t@location(0) color: vec4f,\n}\n\n@vertex\nfn vs(@location(0) corner: vec2f, @location(1) color: vec4f, @builtin(instance_index) instance: u32) -> Out {\n\tlet rect = rects[instance];\n\tvar out: Out;\n\tout.position = vec4f(rect.xy + corner * rect.zw, 0.0, 1.0);\n\tout.color = color;\n\treturn out;\n}\n\n@fragment\nfn fs(@location(0) color: vec4f) -> @location(0) vec4f {\n\treturn color;\n}\n";
    async function Iw(ww, Pw) {
      const Uw = "rgba8unorm";
      ww.pushErrorScope("validation");
      const Fw = ww.createShaderModule({
          code: rw
        }),
        Dw = ww.createRenderPipeline({
          layout: "auto",
          vertex: {
            module: Fw,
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
            module: Fw,
            entryPoint: "fs",
            targets: [{
              format: Uw
            }]
          },
          primitive: {
            topology: "triangle-list"
          },
          multisample: {
            count: 4
          }
        }),
        uw = (Pw, Uw) => {
          const Fw = ww.createBuffer({
            size: Uw.byteLength,
            usage: Pw | GPUBufferUsage.COPY_DST
          });
          return ww.queue.writeBuffer(Fw, 0, Uw), Fw
        },
        jw = uw(GPUBufferUsage.VERTEX, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])),
        pw = uw(GPUBufferUsage.INDEX, new Uint16Array([0, 1, 2, 2, 1, 3])),
        ow = uw(GPUBufferUsage.VERTEX, new Uint8Array(Tw.flatMap((ww => {
          let {
            color: Pw
          } = ww;
          return [...Pw]
        })))),
        Lw = uw(GPUBufferUsage.STORAGE, new Float32Array(Tw.flatMap((ww => {
          let {
            rect: Pw
          } = ww;
          return [...Pw]
        })))),
        Kw = ww.createBindGroup({
          layout: Dw.getBindGroupLayout(0),
          entries: [{
            binding: 0,
            resource: {
              buffer: Lw
            }
          }]
        }),
        tw = ww => {
          ww.setPipeline(Dw), ww.setBindGroup(0, Kw), ww.setVertexBuffer(0, jw), ww.setVertexBuffer(1, ow), ww.setIndexBuffer(pw, "uint16")
        };
      let ew = null;
      if (Pw) {
        const Pw = ww.createRenderBundleEncoder({
          colorFormats: [Uw],
          sampleCount: 4
        });
        tw(Pw), Pw.drawIndexedIndirect(uw(GPUBufferUsage.INDIRECT, new Uint32Array([6, Jw, 0, 0, 0])), 0), ew = Pw.finish()
      }
      const Qw = [Gw, Gw],
        hw = ww.createTexture({
          size: Qw,
          format: Uw,
          sampleCount: 4,
          usage: GPUTextureUsage.RENDER_ATTACHMENT
        }),
        Ew = ww.createTexture({
          size: Qw,
          format: Uw,
          usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC
        }),
        Zw = ww.createBuffer({
          size: Rw * Gw,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        }),
        gw = ww.createCommandEncoder(),
        Ww = gw.beginRenderPass({
          colorAttachments: [{
            view: hw.createView(),
            resolveTarget: Ew.createView(),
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
      return tw(Ww), null === ew ? Ww.drawIndexed(6, Jw) : (Ww.executeBundles([ew]), tw(Ww)), Ww.drawIndexed(6, 1, 0, 0, Jw), Ww.end(), gw.copyTextureToBuffer({
        texture: Ew
      }, {
        buffer: Zw,
        bytesPerRow: Rw
      }, Qw), ww.queue.submit([gw.finish()]), null !== await ww.popErrorScope() ? "error" : (await Zw.mapAsync(GPUMapMode.READ), new Uint8Array(Zw.getMappedRange().slice(0)))
    }
    async function Xw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vw,
        Fw = null,
        Dw = !1;
      const uw = async () => {
        const Uw = await ww.requestAdapter({
          powerPreference: qw.d
        });
        if (null === Uw) return "error";
        const uw = await Uw.requestDevice();
        if (Dw) return uw.destroy(), "timeout";
        Fw = uw;
        const jw = Fw.lost.then((() => "error")),
          pw = await Promise.race([Iw(Fw, Pw), jw]);
        return "error" === pw ? "error" : function(ww) {
          return !(ww.length < Rw * Gw) && Vw.every((Pw => {
            let {
              x: Uw,
              y: Fw,
              color: Dw
            } = Pw;
            const uw = Fw * Rw + Uw * yw;
            return Dw.every(((Pw, Uw) => Math.abs(ww[uw + Uw] - Pw) <= Cw))
          }))
        }(pw) ? "pass" : "misdraw"
      };
      try {
        return await (0, Bw.n)(uw(), Uw, `the old Intel draw check didn't settle in ${Uw/1e3} s`)
      } catch (pw) {
        return pw instanceof Bw.h ? (Dw = !0, "timeout") : (console.warn("The old Intel draw check failed.", pw), "error")
      } finally {
        var jw;
        null === (jw = Fw) || void 0 === jw || jw.destroy()
      }
    }
    const Nw = "oldIntelDrawCheck";

    function bw() {
      try {
        return new URLSearchParams(window.location.search).has(Nw)
      } catch {
        return !1
      }
    }
    async function wP(ww, Pw) {
      const Uw = navigator.gpu,
        Fw = void 0 === Uw ? "error" : await Xw(Uw, Pw);
      return ww && (0, Hw.r)(Fw, Pw), console.info(`Old Intel draw check: ${Fw}.`), Fw
    }
    var PP = Uw(41347);
    const UP = "bloxd-webgpuOffAfterLoss",
      FP = "context:webgl",
      DP = "probe:threw";

    function uP(ww) {
      return ww.includes("Web page caused context loss and was blocked")
    }

    function jP() {
      const ww = document.createElement("canvas");
      let Pw = "";
      ww.addEventListener("webglcontextcreationerror", (ww => {
        Pw = ww.statusMessage
      }));
      try {
        var Uw, Fw;
        null === (Uw = ww.getContext("webgl")) || void 0 === Uw || null === (Fw = Uw.getExtension("WEBGL_lose_context")) || void 0 === Fw || Fw.loseContext()
      } catch (Dw) {
        return String(Dw)
      }
      return Pw
    }

    function pP(ww) {
      let Pw;
      try {
        Pw = ww.getContext("webgl", {
          powerPreference: qw.d
        })
      } catch {
        Pw = null
      }
      if (null === Pw) return null;
      let Uw = null;
      try {
        const ww = Pw.getParameter(Pw.MAX_TEXTURE_SIZE);
        Uw = "number" === typeof ww && ww > 0 ? ww : null
      } catch {
        Uw = null
      }
      try {
        var Fw;
        null === (Fw = Pw.getExtension("WEBGL_lose_context")) || void 0 === Fw || Fw.loseContext()
      } catch {}
      return Uw
    }
    const oP = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
      LP = "mali_valhall",
      KP = "mali_bifrost",
      tP = "adreno_6",
      eP = new Map([
        ["intel_gen11", "gen11_low_webgl2"],
        ["intel_xe_lp", "n100_webgl2"]
      ]);
    const QP = new Set(["nvidia_pre_turing"]),
      hP = new Set(["intel_gen7_8"]),
      EP = new Set(["intel_gen11"]);

    function ZP(ww, Pw) {
      return hP.has(Pw) || "chrome_os" === ww && EP.has(Pw)
    }
    const gP = new Map([
      ["1636", ["gcn-5"]],
      ["1638", ["gcn-5"]],
      ["164c", ["rdna-2", "gcn-5"]],
      ["15e7", ["rdna-2", "gcn-5"]]
    ]);
    const WP = 2,
      nP = new Set(["powervr_rogue"]);

    function sP(ww, Pw) {
      if ("chrome_os" !== ww) return !1;
      const Uw = Pw();
      return null !== Uw && nP.has((0, jw.i)(Uw.vendor, Uw.renderer))
    }

    function aP(ww) {
      return QP.has(ww)
    }

    function AP(ww, Pw, Uw) {
      if ("android_qualcomm" === ww && Pw === tP && "mobileAndroid" === Uw) return "adreno6_webgl2";
      if (!oP.has(ww)) return null;
      if ("android_arm" === ww && Pw === KP) return "bifrost_webgl2";
      if ("chromeos_intel" === ww) return "cros_intel_webgl2";
      const Fw = "windows_intel_low" === ww ? eP.get(Pw) : void 0;
      return void 0 !== Fw ? Fw : "android_arm" === ww && Pw === LP && "mobileAndroid" !== Uw ? "webgpu_default" : "webgl_default"
    }

    function lP(ww) {
      return BP((() => {
        var Pw, Uw, Fw, Dw;
        const pw = null !== (Pw = null === (Uw = ww.info) || void 0 === Uw ? void 0 : Uw.vendor) && void 0 !== Pw ? Pw : "";
        return "windows" === (0, Qw.getOperatingSystem)() && "" !== pw && "intel" !== (0, Qw.normaliseGpuVendor)(pw) ? null : ((0, Qw.seedGpuVendor)(pw), (0, Aw.p)() ? "webgl_default" : AP((0, uw.i)(), function(ww, Pw, Uw) {
          return Uw !== KP || "" !== ww && !(0, jw.k)(ww, KP) ? (0, jw.g)(ww, Pw) : KP
        }(pw, null !== (Fw = null === (Dw = ww.info) || void 0 === Dw ? void 0 : Dw.architecture) && void 0 !== Fw ? Fw : "", (0, jw.o)()), Ew.siteUsed))
      }))
    }

    function dP(ww) {
      return BP((() => {
        var Pw;
        const Uw = function(ww, Pw, Uw) {
          const Fw = Pw.architecture.toLowerCase(),
            Dw = ww => "" === Fw || ww.includes(Fw);
          if ("windows" !== ww || "amd" !== (0, Qw.normaliseGpuVendor)(Pw.vendor) || ![...gP.values()].some(Dw)) return !1;
          const jw = Uw(),
            pw = null === jw ? void 0 : (0, uw.k)(jw.renderer),
            ow = void 0 === pw ? void 0 : gP.get(pw);
          return void 0 !== ow && Dw(ow)
        }(null !== (Pw = (0, Qw.pageOperatingSystem)()) && void 0 !== Pw ? Pw : "other", ww, (() => {
          var ww;
          return null !== (ww = (0, qw.o)()) && void 0 !== ww ? ww : (0, qw.H)()
        }));
        if (!Uw) return null;
        const Dw = hw.c.vega_igpu_webgpu_v1;
        return "vega_webgl2" !== Dw && Fw.eb.has(Dw) ? "vega_webgl2" : Dw
      }))
    }

    function HP() {
      var ww;
      return {
        gpu: null !== (ww = navigator.gpu) && void 0 !== ww ? ww : null,
        webgl2: xw.f,
        webgl1: () => function(ww) {
          let Pw, Uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fw.e;
          try {
            Pw = ww.getContext("webgl")
          } catch {
            Pw = null
          }
          if (null === Pw) return [FP];
          const Fw = [];
          try {
            for (const Dw of Uw.extensions) null === Pw.getExtension(Dw) && Fw.push(Dw);
            for (const [Dw, uw] of Object.entries(Uw.limits)) {
              const ww = Pw[Dw],
                Uw = "number" === typeof ww ? Pw.getParameter(ww) : null;
              ("number" !== typeof Uw || Uw < uw) && Fw.push(`limit:${Dw}`)
            }
            const ww = Pw.getShaderPrecisionFormat(Pw.VERTEX_SHADER, Pw.HIGH_FLOAT);
            (null === ww || ww.precision < Uw.vertexHighFloatBits) && Fw.push("precision:vertex_high_float")
          } catch {
            Fw.push(DP)
          }
          try {
            var Dw;
            null === (Dw = Pw.getExtension("WEBGL_lose_context")) || void 0 === Dw || Dw.loseContext()
          } catch {}
          return Fw
        }(document.createElement("canvas")),
        webgl1First: () => zP((() => sP((0, Qw.getOperatingSystem)(), qw.H))),
        offAfterLoss: ww => zP((() => ww ? (0, Ww.Q)() : pw.d.isWebGpuOffAfterLoss())),
        fewWasmMemories: dw.c,
        firefox148: lw.c,
        oldIntelDriver: ww => zP((() => (0, nw.g)(ww))),
        intelGen9: ww => zP((() => (0, nw.q)(ww))),
        storeIntelGen9Verdict: ww => {
          gw.h.setItem(nw.Q, ww)
        },
        gpuClassWebGlArm: lP,
        storeGpuClassVerdict: ww => {
          gw.h.setItem(nw.M, ww)
        },
        gpuClassOnWebGl: ww => (0, aw.c)(ww),
        webGlDefaultFamily: ww => {
          var Pw;
          const Uw = (0, jw.g)(ww.vendor, ww.architecture);
          return ZP(null !== (Pw = (0, Qw.pageOperatingSystem)()) && void 0 !== Pw ? Pw : "other", Uw) || "vega_webgl2" === dP(ww)
        },
        storeWebGlDefaultFamilyVerdict: ww => {
          gw.h.setItem(nw.Z, ww);
          const Pw = zP((() => {
            if ("chrome_os" !== (0, Qw.pageOperatingSystem)()) return !1;
            const Pw = gw.h.getItem(nw.M),
              Uw = (0, qw.l)();
            return (0, sw.e)({
              gpuClass: (0, uw.i)(),
              webGpuSettingOn: !0 === gw.h.getItem(Dw.Bc),
              classVerdict: Pw,
              classVerdictOnWebGl: (0, aw.c)(Pw),
              familyVerdictOnWebGl: ww,
              adapterFamily: null === Uw ? null : (0, jw.g)(Uw.vendor, Uw.architecture)
            })
          }));
          (0, sw.h)(Pw)
        },
        vegaWebGpuArm: dP,
        storeOldIntelSeen: Hw.e,
        oldIntelDefault: () => (0, Hw.f)(),
        oldIntelDrawCheck: wP,
        drawsIndirect: (ww, Pw) => !0 !== BP((() => Pw ? RP(ww) : yP(ww, window.location.search))),
        oldIntelPassDirect: Hw.g,
        drawCheckAsked: bw,
        override: () => {
          var ww, Pw;
          const Uw = fP();
          return MP ??= null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.from) && void 0 !== ww ? ww : null, null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.asked) && void 0 !== Pw ? Pw : null
        },
        claimed: () => {
          const ww = YP((0, Lw.h)());
          return "webgpu" === ww && (0, Aw.p)() ? null : ww
        },
        webGpuSetting: () => {
          if ((0, Aw.p)()) return null;
          const ww = gw.h.getItem(Dw.Bc);
          return "boolean" === typeof ww ? ww : null
        },
        heldBack: () => aw.g,
        storeHoldbackSpared: ww => {
          gw.h.setItem(nw.G, ww)
        },
        intelGen9OnWebGl: () => aw.k,
        me: () => zP((() => (0, ew.h)(Qw.featureFlags.settings.canUseShaderPacks))),
        windows: () => zP((() => "windows" === (0, Qw.getOperatingSystem)())),
        defaultCompatibility: kw.c
      }
    }

    function qP() {
      var ww, Pw;
      return null !== (ww = null === (Pw = fP(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === Pw ? void 0 : Pw.asked) && void 0 !== ww ? ww : null
    }
    let MP = null;

    function mP() {
      return MP
    }

    function fP() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      if ((0, ow.l)("render") && "webgl1" === (0, ow.k)("renderer")) return {
        asked: "webgl1",
        from: "debug"
      };
      const Pw = [
        ["url", () => new URLSearchParams(window.location.search).get(tw.e)],
        ["key", () => gw.h.getItem(tw.f)],
        ["legacy", () => {
          const Pw = localStorage.getItem(UP);
          return null !== Pw && ww && localStorage.removeItem(UP), "1" === Pw ? "webgl2" : null
        }]
      ];
      for (const [Uw, Fw] of Pw) {
        let ww = null;
        try {
          ww = YP(Fw())
        } catch {}
        if (null !== ww) return {
          asked: ww,
          from: Uw
        }
      }
      return null
    }

    function BP(ww) {
      try {
        return ww()
      } catch {
        return null
      }
    }

    function zP(ww) {
      try {
        return ww()
      } catch {
        return !1
      }
    }

    function YP(ww) {
      return "lite" === ww ? "webgpu" : "webgl2" === ww || "babylon" === ww ? "webgl" : null
    }

    function SP(ww) {
      return "none" === ww || "compatibility_mode" === ww
    }
    async function iP() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HP();
      const Pw = await async function(ww) {
        var Pw, Uw, Fw, Dw, uw, pw, ow, Lw, Kw, tw;
        const ew = GP(ww),
          {
            source: Qw
          } = ew,
          hw = !ew.asked,
          Ew = "gpu" in ew && ew.heldBack,
          Zw = function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
            return Ew && !SP(ww) ? {
              reason: "webgl_holdback",
              adapter: null,
              source: Qw
            } : {
              reason: ww,
              adapter: Pw,
              source: Qw
            }
          };
        if (!("gpu" in ew)) return Zw(ew.refused);
        let gw;
        try {
          gw = await (0, Bw.n)((0, Mw.q)(ew.gpu, {
            compatibility: xP(ww, ew)
          }), hU, `requestAdapter didn't settle in ${hU/1e3} s`)
        } catch {
          return Zw("adapter_error")
        }
        if ("string" === typeof gw) return Zw(gw);
        const {
          adapter: Ww,
          compatibility: nw
        } = gw, sw = (0, Mw.d)(Ww);
        if ((0, Mw.j)(Ww)) return Zw("software_adapter", sw);
        const aw = ww.windows() && aP((0, jw.g)(sw.vendor, sw.architecture));
        if (ww.storeHoldbackSpared(aw), Ew && !aw) return Zw("webgl_holdback");
        const Aw = ww.intelGen9(Ww);
        ww.storeIntelGen9Verdict(Aw);
        const lw = Aw ? null : ww.gpuClassWebGlArm(Ww);
        ww.storeGpuClassVerdict(null !== lw && void 0 !== lw && lw);
        const dw = ww.webGlDefaultFamily(sw);
        ww.storeWebGlDefaultFamilyVerdict(dw);
        const qw = ww.oldIntelDriver(Ww);
        null === (Pw = ww.storeOldIntelSeen) || void 0 === Pw || Pw.call(ww, qw);
        const mw = hw && qw ? null !== (Uw = null === (Fw = ww.oldIntelDefault) || void 0 === Fw ? void 0 : Fw.call(ww)) && void 0 !== Uw ? Uw : "webgl2" : null,
          fw = null === mw ? null : (0, Hw.m)(mw);
        if (null !== fw) return Zw(fw, sw);
        const zw = Zw(null !== (Dw = kP(Qw, {
            intelGen9: Aw,
            webGlArm: lw,
            webGlDefaultFamily: dw
          }, ww)) && void 0 !== Dw ? Dw : nw ? "compatibility_mode" : "none", sw),
          Yw = SP(zw.reason),
          Sw = Yw && null !== (uw = null === (pw = ww.vegaWebGpuArm) || void 0 === pw ? void 0 : pw.call(ww, sw)) && void 0 !== uw ? uw : null,
          iw = null === Sw || "vega_webgl2" === Sw ? zw : {
            ...zw,
            vegaArm: Sw
          },
          kw = {
            backend: "webgpu",
            ...iw
          },
          xw = !Yw || "check" !== mw && "passed" !== mw ? null : null === (ow = null === (Lw = ww.drawsIndirect) || void 0 === Lw ? void 0 : Lw.call(ww, kw, !0)) || void 0 === ow || ow,
          Gw = "passed" === mw && !0 === xw && !0 === (null === (Kw = ww.oldIntelPassDirect) || void 0 === Kw ? void 0 : Kw.call(ww)),
          vw = Yw && ("check" === mw || Gw);
        if (Yw && (vw || !0 === (null === (tw = ww.drawCheckAsked) || void 0 === tw ? void 0 : tw.call(ww)))) {
          var Cw, yw, Rw, Ow;
          const Pw = null === (Cw = vw ? xw : null === (yw = ww.drawsIndirect) || void 0 === yw ? void 0 : yw.call(ww, kw, !1)) || void 0 === Cw || Cw;
          if ("pass" !== (null !== (Rw = await (null === (Ow = ww.oldIntelDrawCheck) || void 0 === Ow ? void 0 : Ow.call(ww, vw, Pw))) && void 0 !== Rw ? Rw : "error")) return Zw("old_intel_selftest", sw)
        }
        return iw
      }(ww);
      if (SP(Pw.reason)) return {
        backend: "webgpu",
        ...Pw
      };
      const Uw = "webgl1" === ww.override(),
        Fw = "not_requested" === Pw.reason && ("override" === Pw.source || "claim" === Pw.source),
        Dw = !Uw && !Fw && ww.webgl1First();
      if (!Uw && !Dw && ww.webgl2()) return {
        backend: "webgl",
        ...Pw
      };
      const uw = ww.webgl1();
      return 0 === uw.length ? {
        backend: "webgl1",
        ...Pw
      } : Dw && ww.webgl2() ? {
        backend: "webgl",
        ...Pw
      } : {
        missing: uw
      }
    }

    function kP(ww, Pw, Uw) {
      let {
        intelGen9: Fw,
        webGlArm: Dw,
        webGlDefaultFamily: uw
      } = Pw;
      return "default" !== ww ? null : Fw && Uw.intelGen9OnWebGl() ? "intel_gen9" : null !== Dw && Uw.gpuClassOnWebGl(Dw) ? "gpu_class_webgl" : uw ? "gpu_wasm_arm" : null
    }

    function xP(ww, Pw) {
      let {
        source: Uw
      } = Pw;
      return "pack" === Uw || "claim" === Uw ? void 0 : (0, kw.g)(Uw, ww.defaultCompatibility)
    }

    function GP(ww) {
      const Pw = ww.override(),
        Uw = ww.webGpuSetting(),
        Fw = null === Pw && !0 !== Uw && ww.me(),
        Dw = null !== Pw || null !== Uw || Fw ? null : ww.claimed(),
        uw = null !== Pw ? "override" : !0 === Uw ? "setting" : Fw ? "pack" : !1 === Uw ? "setting" : null !== Dw ? "claim" : "default",
        jw = function(ww) {
          return "override" === ww || "setting" === ww
        }(uw);
      if ("webgl" === Pw || "webgl1" === Pw || "webgl" === Dw || "setting" === uw && !1 === Uw) return {
        source: uw,
        asked: jw,
        refused: "not_requested"
      };
      if (!ww.gpu) return {
        source: uw,
        asked: jw,
        refused: "no_webgpu_api"
      };
      const pw = "default" === uw && ww.heldBack();
      if (pw && !ww.windows()) return {
        source: uw,
        asked: jw,
        refused: "webgl_holdback"
      };
      const ow = jw ? null : function(ww, Pw) {
        if (ww.offAfterLoss(Pw)) return "off_after_loss";
        if (ww.fewWasmMemories()) return "few_wasm_memories";
        return ww.firefox148() ? "firefox_148" : null
      }(ww, "pack" === uw);
      return null !== ow ? {
        source: uw,
        asked: jw,
        refused: pw ? "webgl_holdback" : ow
      } : {
        source: uw,
        asked: jw,
        heldBack: pw,
        gpu: ww.gpu
      }
    }
    let vP = !1;
    async function CP(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP();
      if (null === ww) return null;
      const Uw = await iP(Pw);
      return vP = !("missing" in Uw) && "webgpu" === Uw.backend && "claim" === Uw.source, "missing" in Uw ? Uw : {
        ...Uw,
        load: ww[Uw.backend]
      }
    }

    function yP(ww, Pw, Uw) {
      var Fw;
      return "webgpu" === ww.backend && (null !== (Fw = UU(ww, Pw, "indirectDraws", "off", "on")) && void 0 !== Fw ? Fw : RP(ww, Uw))
    }

    function RP(ww, Pw) {
      return "vega_webgpu_no_indirect" === ww.vegaArm || (!(null === ww.adapter || !(0, nw.x)(ww.adapter, Pw) || "gen9_no_indirect" !== hw.c.intel_gen9_indirect_v1) || (!(null === ww.adapter || !(0, nw.u)(ww.adapter, Pw)) || null))
    }
    async function OP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HP().gpu,
        Fw = arguments.length > 3 ? arguments[3] : void 0;
      const Dw = yP(ww, Pw, Fw);
      if (null !== Dw) return Dw;
      if (null === Uw) return !1;
      try {
        var uw;
        const ww = await (0, Bw.n)(Uw.requestAdapter({
          powerPreference: "low-power"
        }).then((async ww => (null !== ww && await (0, Mw.f)(ww), ww))), hU, `the low-power requestAdapter didn't settle in ${hU/1e3} s`);
        return (0, nw.u)(null !== (uw = null === ww || void 0 === ww ? void 0 : ww.info) && void 0 !== uw ? uw : {}, Fw)
      } catch (jw) {
        return jw instanceof Bw.h
      }
    }

    function cP(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Qw.pageOperatingSystem)();
      if ("webgpu" !== ww.backend) return !1;
      const Dw = UU(ww, Pw, "terrainFetch", "texture", "storage");
      return null !== Dw ? Dw : null !== ww.adapter && ((0, nw.k)(ww.adapter, Uw) || (0, nw.j)(ww.adapter, Fw))
    }

    function TP(ww, Pw) {
      if ("webgpu" !== ww.backend) return !1;
      const Uw = UU(ww, Pw, "skyOrder", "early", "last");
      return null !== Uw ? Uw : null !== ww.adapter && (0, jw.g)(ww.adapter.vendor, ww.adapter.architecture) === LP
    }
    const JP = new Set(["android", "chrome_os", "linux"]);

    function VP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Qw.pageOperatingSystem)();
      if ("webgpu" !== ww.backend) return !1;
      const Fw = UU(ww, Pw, "uploadCopies", "off", "on");
      return null !== Fw ? Fw : !("compatibility_mode" !== ww.reason || null === Uw || !JP.has(Uw)) || null !== ww.adapter && "powervr_rogue" === (0, jw.g)(ww.adapter.vendor, ww.adapter.architecture)
    }

    function rP(ww, Pw, Uw) {
      if ("webgpu" !== ww.backend) return !1;
      const Fw = UU(ww, Pw, "sceneDepth", "off", "on");
      return null !== Fw ? Fw : null !== ww.adapter && (0, nw.o)(ww.adapter, Uw)
    }

    function IP(ww, Pw) {
      return "webgl" === ww.backend ? UU(ww, Pw, "instancedTerrain", "1", "0") : null
    }

    function XP(ww, Pw) {
      return "webgl" === ww.backend ? UU(ww, Pw, "lifeformFold", "1", "0") : null
    }

    function NP(ww, Pw) {
      if ("webgl" === ww.backend) {
        const Uw = !0 === UU(ww, Pw, "glFenceTrim", "on", "off"),
          Fw = !0 === UU(ww, Pw, "constantArrays", "on", "off");
        return (Uw ? iw.d : 0) | (Fw ? iw.b : 0)
      }
      if ("webgpu" === ww.backend) {
        return (!0 === UU(ww, Pw, "gpuWorkDoneTrim", "on", "off") ? iw.e : 0) | ("vega_webgpu_pacing" === ww.vegaArm ? iw.g : 0)
      }
      return 0
    }

    function bP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Qw.pageOperatingSystem)();
      if ("webgl" !== ww.backend) return 0;
      const Fw = UU(ww, Pw, "vaoPool", "1", "0");
      if (!(null !== Fw && void 0 !== Fw ? Fw : "ios" === Uw)) return 0;
      const Dw = !0 === UU(ww, Pw, "vaoPoolSize", "256", "64");
      return iw.j | (Dw ? iw.i : 0)
    }

    function wU(ww, Pw) {
      return "webgpu" !== ww.backend || Pw && (null === ww.adapter || !(0, Ww.U)(ww.adapter))
    }

    function PU(ww, Pw, Uw, Fw) {
      const Dw = new URLSearchParams(Pw).get(Uw),
        uw = null !== Dw && void 0 !== Dw ? Dw : null === ww ? null : (0, Lw.e)(Uw);
      return null !== uw && Fw(uw) ? (vP ||= null === Dw && "webgpu" === (null === ww || void 0 === ww ? void 0 : ww.backend), uw) : null
    }

    function UU(ww, Pw, Uw, Fw, Dw) {
      const uw = PU(ww, Pw, Uw, (ww => ww === Fw || ww === Dw));
      return null === uw ? null : uw === Fw
    }

    function FU(ww) {
      return null !== ww && "missing" in ww
    }

    function DU(ww) {
      return 1 === ww.missing.length && ww.missing[0] === FP
    }

    function uU(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !oU(),
        Uw = arguments.length > 2 ? arguments[2] : void 0;
      return Pw ? function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pw.d,
          Uw = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Fw = "start_failed" === ww || "pipeline_failed" === ww,
            Dw = (0, PP.h)(ww, Uw),
            uw = Pw.turnOffWebGpuAfterDeviceLoss(Fw ? "visible" : (0, Ww.o)((0, Zw.i)()), Fw, Dw);
          return vP && (0, Lw.v)("webgpuLoss"), Pw.isWebGpuOffAfterLoss() && "webgpu" === YP(gw.h.getItem(tw.f)) && gw.h.removeItem(tw.f), (0, ow.l)("webgpuloss") && (0, Kw.b)((Pw => {
            var Uw;
            Pw.noteWebGpuLoss("wasm", uw ? ww : `${ww}, which storage didn't keep`, null !== (Uw = Dw.message) && void 0 !== Uw ? Uw : null)
          })), uw
        } catch {
          return !1
        }
      }(ww, pw.d, Uw) ? null : "storage won't keep WebGPU off" : "the URL asks for WebGPU"
    }
    const jU = "framePacing";

    function pU(ww, Pw) {
      const Uw = PU("webgpu" === (null === Pw || void 0 === Pw ? void 0 : Pw.backend) ? Pw : null, ww, jU, (ww => /^\d{1,9}$/.test(ww)));
      return null !== Uw ? Number(Uw) : "webgpu" === (null === Pw || void 0 === Pw ? void 0 : Pw.backend) && "vega_webgpu_pacing" === Pw.vegaArm ? WP : void 0
    }

    function oU() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
      try {
        return "webgpu" === YP(new URLSearchParams(ww).get(tw.e))
      } catch {
        return !1
      }
    }

    function LU(ww) {
      return !!KU(ww) || ww instanceof Error && !(ww instanceof WebAssembly.RuntimeError) && ww.message.startsWith(`${mw.o.RenderSurfaceUnusable}:`)
    }

    function KU(ww) {
      const {
        name: Pw,
        message: Uw
      } = null !== ww && void 0 !== ww ? ww : {};
      return "InvalidStateError" === Pw && "string" === typeof Uw && Uw.startsWith("GPUDevice.")
    }

    function tU(ww) {
      const Pw = ww;
      return "function" === typeof Pw.h_ && "function" === typeof Pw.A_ ? Pw : null
    }

    function eU(ww) {
      return "function" === typeof ww.wQ ? ww : null
    }
    const QU = "openRenderer";
    const hU = 5e3,
      EU = 15e3;
    async function ZU(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = () => (0, Bw.n)(function(ww, Pw, Uw, Fw, Dw, uw) {
          const jw = (0, zw.h)(ww, Pw, (() => ww.wQ(Uw, Fw, Dw, uw.indirectHangs, uw.storagePullBreaks, uw.splitPassBreaks, uw.earlySky, uw.instancedTerrain, uw.cellLight, uw.framesAhead, uw.webGpuRestores, uw.bufferCopiesCrash, uw.khrWarmLinks, uw.heldFrames, uw.lifeformFold, uw.underwaterTwins, uw.khrWarmGate, uw.iosWebKit15))),
            {
              firstVertex: pw
            } = uw;
          return void 0 === pw ? jw : jw.then((ww => ((0, Sw.c)(Uw, pw), ww)))
        }(ww, Pw, Uw, Fw, Dw, uw), EU, `${mw.o.RenderSurfaceUnusable}: the renderer didn't open in ${EU/1e3} s`, WU),
        pw = new Yw.g(Uw);
      try {
        return await jw()
      } catch (ow) {
        if (!(0, Yw.j)(ow)) throw ow;
        const ww = await pw.waitForRestore();
        if ("restored" !== ww) throw ow.message += "not_restored" === ww ? `; not restored in ${Yw.c/1e3} s` : "; no loss event", ow;
        return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await jw()
      } finally {
        pw.stop()
      }
    }
    async function gU(ww, Pw, Uw, Fw, Dw, uw) {
      if ("function" !== typeof ww.Xww) throw new Error("this core has no set_renderer");
      const jw = await ZU(Pw, QU, Uw, Dw, Fw, uw);
      try {
        ww.Xww(jw)
      } catch (pw) {
        throw WU(jw), pw
      }
    }

    function WU(ww) {
      try {
        ww.free()
      } catch {}
    }
  },
  41306: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    const Fw = {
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
  41356: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Qw,
      f: () => Ew,
      g: () => uw
    });
    var Fw = Uw(7592),
      Dw = Uw(5692);

    function uw() {
      return (0, Dw.j)() ? "low" : "classic"
    }
    const jw = {
        classic: 0,
        low: 1
      },
      pw = 0,
      ow = 1,
      Lw = 2,
      Kw = 3,
      tw = {
        [ow]: "another build's",
        [Lw]: "altered",
        [Kw]: "not a look's file"
      },
      ew = {};

    function Qw(ww) {
      const Pw = ew[ww] ??= ("low" === ww ? Uw.e(47).then((() => Uw.t(46370, 17))) : Uw.e(46).then((() => Uw.t(46377, 17)))).then((ww => {
        let {
          default: Pw
        } = ww;
        return Pw
      }));
      return Pw.catch((() => {
        ew[ww] === Pw && delete ew[ww]
      })), Pw
    }
    class hw {
      constructor(ww) {
        this.module = ww, this.loading = {}
      }
      fW() {
        return this.module.fW()
      }
      loaded(ww) {
        return this.module.fPw(jw[ww])
      }
      ensure(ww) {
        if (this.loaded(ww)) return Promise.resolve();
        const Pw = this.loading[ww] ??= Qw(ww).then((Pw => {
          var Uw;
          const Dw = this.module.BPw(jw[ww], Pw);
          if (Dw !== pw) throw Dw === Lw && (0, Fw.m)("bloxd_wasm_webgl", "optional"), new Error(`WebGL2's ${ww} look's file was refused (${null!==(Uw=tw[Dw])&&void 0!==Uw?Uw:Dw})`)
        }));
        return Pw.catch((() => {
          this.loading[ww] === Pw && delete this.loading[ww]
        })), Pw
      }
    }

    function Ew(ww) {
      const Pw = ww;
      return "function" !== typeof Pw.BPw || "function" !== typeof Pw.fPw ? null : new hw(Pw)
    }
  },
  41318: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      g: () => jw,
      j: () => Dw,
      k: () => uw
    });
    const Fw = 1e4;

    function Dw(ww) {
      return ww instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(ww.message)
    }

    function uw(ww) {
      return ww instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(ww.message)
    }
    class jw {
      constructor(ww) {
        var Pw, Uw;
        this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = ww => {
          var Pw;
          ww.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (Pw = this.wake) || void 0 === Pw || Pw.call(this)
        }, this.onRestored = () => {
          var ww;
          this.restoredSeen = !0, null === (ww = this.wake) || void 0 === ww || ww.call(this)
        };
        const Fw = ww;
        this.target = "function" === typeof(null === Fw || void 0 === Fw ? void 0 : Fw.addEventListener) && "function" === typeof Fw.removeEventListener ? Fw : null, null === (Pw = this.target) || void 0 === Pw || Pw.addEventListener("webglcontextlost", this.onLost), null === (Uw = this.target) || void 0 === Uw || Uw.addEventListener("webglcontextrestored", this.onRestored)
      }
      waitForRestore() {
        if (null === this.target) return Promise.resolve("no_loss_event");
        const ww = Date.now();
        return new Promise((Pw => {
          let Uw = null;
          const Dw = ww => {
              this.wake = null, null !== Uw && clearTimeout(Uw), Pw(ww)
            },
            uw = () => {
              if (this.restoredSeen) return void Dw("restored");
              null !== Uw && clearTimeout(Uw);
              const Pw = Date.now() - ww,
                jw = this.lossSeen ? Fw : 1e3;
              Pw >= jw ? Dw(this.lossSeen ? "not_restored" : "no_loss_event") : Uw = setTimeout(uw, jw - Pw)
            };
          this.wake = uw, uw()
        }))
      }
      stop() {
        var ww, Pw;
        this.wake = null, null === (ww = this.target) || void 0 === ww || ww.removeEventListener("webglcontextlost", this.onLost), null === (Pw = this.target) || void 0 === Pw || Pw.removeEventListener("webglcontextrestored", this.onRestored)
      }
    }
  },
  41331: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Kw,
      d: () => ow,
      e: () => Lw,
      g: () => Qw,
      i: () => ew,
      j: () => tw,
      m: () => Ew,
      n: () => hw
    });
    var Fw = Uw(849),
      Dw = Uw(127);
    const uw = 1,
      jw = 2,
      pw = 3,
      ow = 4,
      Lw = 8,
      Kw = 16,
      tw = 32,
      ew = 64,
      Qw = 128;

    function hw(ww, Pw) {
      return 0 === Pw ? ww : (null !== ww && void 0 !== ww ? ww : 0) | Pw
    }

    function Ew(ww) {
      var Pw;
      const Uw = (0, Dw.pageOperatingSystem)();
      return null !== (Pw = function(ww, Pw, Uw, Fw) {
        if ("android" === Pw && !Uw) return "flush" === Fw ? "webgl" === ww ? uw : void 0 : "pause_compiles" !== Fw || "webgl" !== ww && "webgpu" !== ww ? void 0 : jw
      }(ww, Uw, (0, Dw.isMobileApp)(), Fw.c.android_held_frames_v1)) && void 0 !== Pw ? Pw : function(ww, Pw, Uw) {
        return "windows" !== Pw || "webgl" !== ww && "webgpu" !== ww || "capped" !== Uw ? void 0 : pw
      }(ww, Uw, Fw.c.cpu_warm_links_v1)
    }
  },
  41293: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jP,
      e: () => bw,
      h: () => eP,
      l: () => Iw,
      o: () => hP,
      q: () => KP,
      u: () => rw,
      w: () => Nw,
      x: () => Jw,
      B: () => UP,
      C: () => DP,
      F: () => sP,
      G: () => nP,
      H: () => LP,
      I: () => wP,
      J: () => pP,
      N: () => aP,
      O: () => oP,
      S: () => EP,
      U: () => tP,
      W: () => uP,
      _: () => AP
    });
    var Fw = Uw(166),
      Dw = Uw(18),
      uw = Uw(6499),
      jw = Uw(127),
      pw = Uw(840),
      ow = Uw(2478),
      Lw = Uw(1051),
      Kw = Uw(36),
      tw = Uw(2472),
      ew = Uw(1037),
      Qw = Uw(41297),
      hw = Uw(41356),
      Ew = Uw(41323),
      Zw = Uw(41358),
      gw = Uw(41331),
      Ww = Uw(849),
      nw = Uw(41382);
    const sw = 1,
      aw = new Set(["intel_gen7_8", "intel_gen9"]),
      Aw = new Set(["intel_gen11", "intel_xe_lp", "other_intel"]),
      lw = aw;

    function dw(ww) {
      return function(ww, Pw, Uw, Fw) {
        if ("webgl" !== ww || "windows" !== Pw) return;
        const Dw = Fw();
        return null !== Dw && (aw.has(Dw) || Aw.has(Dw) && "capped" === Uw) ? sw : void 0
      }(ww.backend, (0, jw.pageOperatingSystem)(), Ww.c.khr_warm_links_v1, (() => (0, nw.e)(ww)))
    }

    function Hw(ww) {
      return function(ww, Pw, Uw) {
        if ("android" === Pw) return !1;
        if ("webgl" !== ww || "windows" !== Pw) return;
        const Fw = Uw();
        return (null === Fw || !lw.has(Fw)) && void 0
      }(ww.backend, (0, jw.pageOperatingSystem)(), (() => (0, nw.e)(ww)))
    }
    var qw = Uw(41388),
      Mw = (Uw(41421), Uw(41570)),
      mw = Uw(989),
      fw = Uw(997),
      Bw = Uw(868),
      zw = Uw(922);
    const Yw = new Set(["windows", "macos", "chrome_os"]);

    function Sw() {
      const ww = (0, jw.getOperatingSystem)();
      if ((0, jw.isWebKit)()) return {
        vendor: "apple",
        family: "apple",
        gpuClass: "ios" === ww ? "ios" : "other",
        os: ww
      };
      if (!(0, jw.isBlink)() || !Yw.has(ww)) return null;
      const Pw = (0, pw.z)();
      if (!Pw || "none" !== (0, zw.b)(Pw)) return null;
      const Uw = (0, fw.i)(Pw.vendor, Pw.renderer),
        Fw = (0, mw.m)("");
      return "unknown" === Uw || "other" === Uw || null === Fw ? null : {
        vendor: (0, jw.normaliseGpuVendor)(Pw.vendor),
        family: Uw,
        gpuClass: Fw,
        os: ww
      }
    }

    function iw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          ...(0, Qw.h)(),
          override: () => (0, Qw.N)(!1)
        },
        Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sw;
      try {
        const Uw = Pw();
        if (null === Uw) return !1;
        const Fw = (0, Qw.yb)(ww);
        if (!("gpu" in Fw) || Fw.heldBack && (!ww.windows() || !(0, Qw.q)(Uw.family))) return !1;
        if ("windows" === Uw.os && "qualcomm" === Uw.vendor && void 0 === (0, Qw.k)(ww, Fw)) return !1;
        const Dw = "windows" === Uw.os && "intel_gen9" === Uw.family,
          uw = {
            intelGen9: Dw,
            webGlArm: Dw ? null : (0, Qw.p)(Uw.gpuClass, Uw.family, Bw.siteUsed),
            webGlDefaultFamily: (0, Qw.sb)(Uw.os, Uw.family)
          };
        return null === (0, Qw.m)(Fw.source, uw, ww)
      } catch (Uw) {
        return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", Uw), !1
      }
    }
    var kw = Uw(41402),
      xw = Uw(2265),
      Gw = Uw(1078);

    function vw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      switch (ww) {
        case "override":
          return `override:${null!==Pw&&void 0!==Pw?Pw:"unknown"}`;
        case "setting":
          return `setting:${(0,Gw.f)(!1,Uw)}`;
        case "claim":
          return "claim:diag";
        case "pack":
        case "default":
          return ww;
        default:
          return ww
      }
    }
    var Cw = Uw(41340);
    const yw = "wasmJoinBuild";
    let Rw = null,
      Ow = null,
      Tw = null;

    function Jw(ww) {
      Tw = ww
    }
    let Vw = !1;

    function rw() {
      Vw = !0
    }

    function Iw() {
      return Vw
    }
    let Xw = !1;

    function Nw() {
      Xw = !0
    }

    function bw() {
      return Xw
    }

    function wP() {
      return Tw
    }
    let PP = null;

    function UP(ww) {
      PP = ww, (0, Lw.d)(ww), tw.c.noteOpened()
    }
    const FP = "wasmClientRenderLost";

    function DP() {
      Kw.k.setItem(FP, !0)
    }

    function uP() {
      return !0 === Kw.k.getItem(FP)
    }

    function jP() {
      PP = null
    }

    function pP() {
      return PP
    }

    function oP() {
      if (null === Rw) {
        Kw.h.removeItem("wasmLastPick"), Kw.h.removeItem("wasmGuessVerdict");
        try {
          localStorage.removeItem("wasmClientMisdrawnGpu"), localStorage.removeItem("wasmClientGameGpu")
        } catch {}(0, Lw.k)(), Rw = (0, ew.i)().then((() => (0, Qw.J)(qw.f))).then((ww => (tw.c.notePick(ww, (0, jw.pageOperatingSystem)()), function(ww) {
          if (null !== ww && !("missing" in ww) && "not_requested" === ww.reason) try {
            (0, xw.g)({
              id: "device.webgpu_not_requested",
              value: vw(ww.source, (0, Qw.M)())
            })
          } catch (Pw) {
            console.error("Failed to report device.webgpu_not_requested", Pw)
          }
        }(ww), null === ww || (0, Qw.x)(ww) || (Ow = Mw.c[ww.backend], Dw.d.followGameGpu("webgpu" === ww.backend ? ww.adapter : null), "webgpu" === ww.backend && (0, kw.d)()), ww)))
      }
      return Rw
    }

    function LP() {
      return Ow
    }

    function KP(ww) {
      return ww ? ww.load() : Promise.resolve().then((function() {
        var ww = new Error("Cannot find module '@bloxd/wasm/client'");
        throw ww.code = "MODULE_NOT_FOUND", ww
      })).then((ww => ww.bloxdWasmClient))
    }

    function tP(ww) {
      Kw.h.setItem(yw, ww)
    }

    function eP() {
      return null !== Kw.h.getItem(yw)
    }

    function QP(ww, Pw) {
      const Uw = Kw.h.getItem(yw);
      return null === Uw ? function(ww) {
        if (!1 === (0, pw.v)()) return "webgl1";
        if (void 0 !== (0, Fw.e)(ww, "webgpu") && iw()) return "webgpu";
        return function() {
          try {
            return (0, Qw.vb)((0, jw.getOperatingSystem)(), pw.o)
          } catch (ww) {
            return console.warn("[bloxd-wasm-client] the WebGL1 guess failed: guessing WebGL2", ww), !1
          }
        }() ? "webgl1" : "webgl"
      }(ww) : "none" === Uw ? null : "string" === typeof Uw && void 0 !== (0, Fw.e)(ww, Uw) ? Uw : (Pw && console.warn(`[bloxd-wasm-client] the last join's build, ${JSON.stringify(Uw)}, is none of this client's: guessing WebGL2's`), "webgl")
    }
    async function hP() {
      if (null === qw.f) return KP(null);
      const ww = QP(qw.f, !0);
      return "webgl" === ww && (0, hw.b)((0, hw.g)()).catch((() => {})), null === ww ? null : qw.f[ww]()
    }

    function EP() {
      if (null !== Rw || null === qw.f) return;
      const ww = QP(qw.f, !1);
      ("webgl" === ww || "webgpu" === ww && (0, pw.r)()) && (0, Cw.c)()
    }
    let ZP = null,
      gP = null,
      WP = null;

    function nP() {
      return ZP ??= oP().then((async ww => {
        const Pw = null !== ww && !(0, Qw.x)(ww),
          Uw = Pw ? dw(ww) : void 0,
          Fw = {
            indirectHangs: Pw && await (0, Qw.W)(ww, window.location.search),
            storagePullBreaks: Pw && (0, Qw.hb)(ww, window.location.search),
            splitPassBreaks: Pw && (0, Qw.db)(ww, window.location.search),
            earlySky: Pw && (0, Qw.V)(ww, window.location.search),
            instancedTerrain: Pw ? (0, Qw.X)(ww, window.location.search) : null,
            cellLight: Pw && await (0, uw.k)("cellLight"),
            framesAhead: (0, Qw.n)(window.location.search, Pw ? ww : null),
            webGpuRestores: !Pw || (0, Qw.kb)(ww, (0, Zw.d)()),
            bufferCopiesCrash: Pw && (0, Qw.R)(ww, window.location.search),
            firstVertex: Pw ? (0, Ew.d)(ww.backend, window.location.search) : void 0,
            khrWarmLinks: Uw,
            khrWarmGate: (Dw = Uw, function(ww, Pw) {
              return (void 0 === ww || "gate_off" !== Pw) && void 0
            }(Dw, Ww.c.khr_warm_gate_v1)),
            underwaterTwins: Pw ? Hw(ww) : void 0,
            heldFrames: Pw ? (0, gw.n)((0, gw.m)(ww.backend), (0, Qw.bb)(ww, window.location.search) | (0, Qw.ib)(ww, window.location.search)) : void 0,
            lifeformFold: Pw ? (0, Qw.Y)(ww, window.location.search) : null,
            iosWebKit15: Pw ? (0, ow.e)() : void 0
          };
        var Dw;
        return gP = Fw.indirectHangs, WP = !Fw.webGpuRestores, Fw
      })), ZP
    }

    function sP() {
      return gP
    }

    function aP() {
      return WP
    }
    async function AP() {
      const ww = null === Rw ? null : await Rw;
      return null !== ww && (0, Qw.x)(ww) && (Rw = null, ZP = null, gP = null, WP = null), oP()
    }
  },
  41323: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      d: () => uw
    });
    var Fw = Uw(997);
    const Dw = "provokingVertex";

    function uw(ww, Pw) {
      if ("webgl" !== ww) return;
      const Uw = new URLSearchParams(Pw).get(Dw);
      return "first" === Uw || "last" !== Uw && null
    }
    const jw = new WeakSet;

    function pw(ww, Pw) {
      var Uw, Dw;
      let uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Uw = null === (Dw = globalThis.navigator) || void 0 === Dw ? void 0 : Dw.userAgent) && void 0 !== Uw ? Uw : "";
      try {
        !1 === Pw || jw.has(ww) || (jw.add(ww), ww.addEventListener("webglcontextrestored", (() => {
          pw(ww, Pw, uw)
        })));
        const Uw = ww.getContext("webgl2");
        if (null === Uw || Uw.isContextLost()) return !1;
        if (!(null !== Pw && void 0 !== Pw ? Pw : function(ww, Pw) {
            var Uw, Dw;
            const uw = ww.getExtension("WEBGL_debug_renderer_info");
            if (null === uw) return !1;
            return function(ww, Pw, Uw) {
              return Uw.includes("Windows") && "adreno_6" === (0, Fw.i)(ww, Pw)
            }(String(null !== (Uw = ww.getParameter(uw.UNMASKED_VENDOR_WEBGL)) && void 0 !== Uw ? Uw : ""), String(null !== (Dw = ww.getParameter(uw.UNMASKED_RENDERER_WEBGL)) && void 0 !== Dw ? Dw : ""), Pw)
          }(Uw, uw))) return !1;
        const Dw = Uw.getExtension("WEBGL_provoking_vertex");
        return null !== Dw && (Dw.provokingVertexWEBGL(Dw.FIRST_VERTEX_CONVENTION_WEBGL), console.info("WebGL2 draws flat varyings from the first vertex (WEBGL_provoking_vertex)"), !0)
      } catch (ow) {
        return console.warn("WebGL2's provoking vertex couldn't be set: flat varyings draw from the last vertex", ow), !1
      }
    }
  },
  41347: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Lw,
      e: () => pw,
      h: () => Kw,
      j: () => jw
    });
    var Fw = Uw(1060),
      Dw = Uw(1073);
    let uw;

    function jw(ww) {
      var Pw;
      const Uw = uw;
      return uw = void 0, null !== (Pw = ow(ww)) && void 0 !== Pw ? Pw : Uw
    }

    function pw(ww) {
      try {
        const Pw = ow(ww);
        void 0 !== Pw && (uw = Pw, (0, Dw.c)((0, Fw.s)(Pw.reason, Pw.message)))
      } catch (Pw) {
        console.warn("Couldn't keep the WebGPU loss's cause", Pw)
      }
    }

    function ow(ww) {
      var Pw;
      const Uw = null === ww || void 0 === ww || null === (Pw = ww.S_) || void 0 === Pw ? void 0 : Pw.call(ww),
        Fw = null === ww || void 0 === ww ? void 0 : ww.f_();
      if (void 0 === Fw) return;
      const Dw = new Error(Fw);
      return void 0 !== Uw && (Dw.reason = Uw), Dw
    }

    function Lw(ww) {
      return ww instanceof Error ? ww : void 0
    }

    function Kw(ww, Pw) {
      return "lost" !== ww && "frames_refused" !== ww ? {} : (0, Fw.s)("frames_refused" === ww ? ww : null === Pw || void 0 === Pw ? void 0 : Pw.reason, null === Pw || void 0 === Pw ? void 0 : Pw.message)
    }
  },
  41388: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      f: () => uw
    });
    var Fw = Uw(41390);
    const Dw = new WeakSet;
    const uw = {
        webgpu: async () => (function() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : globalThis.GPUAdapter;
          if (void 0 === ww || Dw.has(ww.prototype)) return;
          Dw.add(ww.prototype);
          const Pw = ww.prototype.requestDevice;
          ww.prototype.requestDevice = function(ww) {
            var Uw;
            const Dw = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.requiredLimits) && void 0 !== Uw ? Uw : {},
              uw = Object.keys(Dw).filter((ww => !(ww in this.limits)));
            if (0 === uw.length) return Pw.call(this, ww);
            const jw = Object.fromEntries(Object.entries(Dw).filter((ww => {
              let [Pw] = ww;
              return Pw in this.limits
            })));
            return console.warn(`WebGPU: dropped required limits this browser doesn't name: ${uw.join(", ")}`), (0, Fw.reportDroppedRequiredLimits)(uw), Pw.call(this, {
              ...ww,
              requiredLimits: jw
            })
          }
        }(), (await Uw.e(8).then((() => Uw(46381)))).bloxdWasmWebgpu),
        webgl: async () => (await Uw.e(6).then((() => Uw(46386)))).bloxdWasmWebgl,
        webgl1: async () => (await Uw.e(7).then((() => Uw(46400)))).bloxdWasmWebgl1
      },
      jw = async () => (await Uw.e(5).then((() => Uw(46409)))).compileAnimationPackInWasm
  },
  41382: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Lw
    });
    var Fw = Uw(997),
      Dw = Uw(127),
      uw = Uw(840);
    const jw = new Set(["android", "ios"]);
    let pw = null;

    function ow() {
      return pw ??= function() {
        let ww = null;
        try {
          var Pw, Uw, Dw;
          const jw = document.createElement("canvas"),
            pw = {
              powerPreference: uw.d
            };
          if (ww = null !== (Pw = jw.getContext("webgl2", pw)) && void 0 !== Pw ? Pw : jw.getContext("webgl", pw), !ww) return null;
          const ow = ww.getExtension("WEBGL_debug_renderer_info");
          if (!ow) return "unknown";
          const Lw = String(null !== (Uw = ww.getParameter(ow.UNMASKED_RENDERER_WEBGL)) && void 0 !== Uw ? Uw : "");
          return "" === Lw ? "unknown" : (0, Fw.i)(String(null !== (Dw = ww.getParameter(ow.UNMASKED_VENDOR_WEBGL)) && void 0 !== Dw ? Dw : ""), Lw)
        } catch {
          return null
        } finally {
          try {
            var jw, pw;
            null === (jw = ww) || void 0 === jw || null === (pw = jw.getExtension("WEBGL_lose_context")) || void 0 === pw || pw.loseContext()
          } catch {}
        }
      }(), pw
    }

    function Lw(ww) {
      const Pw = (0, Dw.pageOperatingSystem)();
      return null === Pw ? null : function(ww, Pw, Uw) {
        const Dw = "software_adapter" === ww.reason ? null : ww.adapter,
          uw = null === Dw || "" === Dw.vendor ? null : (0, Fw.g)(Dw.vendor, Dw.architecture);
        return null !== uw && "other_intel" !== uw ? uw : jw.has(Pw) ? null : Uw()
      }(ww, Pw, ow)
    }
  },
  38533: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => Kw,
      g: () => Lw
    });
    var Fw = Uw(997),
      Dw = Uw(127),
      uw = Uw(838),
      jw = Uw(1083);
    const pw = new Set;

    function ow() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pw;
      if (jw.g) return;
      const Pw = (0, Dw.pageOperatingSystem)();
      if ("android" !== Pw && "windows" !== Pw) return;
      if ("windows" === Pw) {
        if ((0, jw.c)("webgl_default")) return;
        return ww => "qualcomm" === (0, Dw.normaliseGpuVendor)((0, uw.d)(ww).vendor)
      }
      const Uw = (0, Fw.o)();
      return null !== Uw && ww.has(Uw) ? ww => (0, Fw.k)((0, uw.d)(ww).vendor, Uw) : void 0
    }

    function Lw(ww, Pw) {
      return "override" === ww ? () => !0 : Pw()
    }
    async function Kw() {
      try {
        const ww = ow(),
          Pw = navigator.gpu;
        if (void 0 === ww || void 0 === Pw) return !1;
        const Uw = await (0, uw.q)(Pw, {
          seed: !1,
          compatibility: ww
        });
        return "string" !== typeof Uw && Uw.compatibility && !(0, uw.j)(Uw.adapter)
      } catch (ww) {
        return console.error("WebGPU compatibility-mode adapter request failed.", ww), !1
      }
    }
  },
  41340: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw,
      f: () => ow
    });
    var Fw = Uw(840);
    let Dw = !1;

    function uw() {
      let ww = null;
      try {
        return ww = document.createElement("canvas").getContext("webgl2"), null !== ww
      } catch {
        return !1
      } finally {
        try {
          var Pw, Uw;
          null === (Pw = ww) || void 0 === Pw || null === (Uw = Pw.getExtension("WEBGL_lose_context")) || void 0 === Uw || Uw.loseContext()
        } catch {}
      }
    }

    function jw() {
      "hidden" === document.visibilityState && (Dw = !1, document.removeEventListener("visibilitychange", jw))
    }

    function pw() {
      Dw || "visible" !== document.visibilityState || !(0, Fw.r)() && !uw() || (Dw = !0, document.addEventListener("visibilitychange", jw))
    }

    function ow() {
      return Dw || uw()
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);