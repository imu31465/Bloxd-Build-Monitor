export const id = 57;
export const ids = [57];
export const modules = {
  5551: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => iJ
    });
    var eJ = cJ(16),
      sJ = cJ(18),
      nJ = cJ(1325),
      WJ = cJ(4010);
    const PJ = 3e4,
      xJ = 1e3;

    function FJ() {
      return "visible" === document.visibilityState && "inGame" === eJ.d.get("gameState") && (0, nJ.w)()
    }

    function iJ(JJ, ZJ) {
      (0, WJ.t)() || function(JJ, ZJ, cJ) {
        let eJ = 0;
        const sJ = setInterval((() => {
          ZJ() && (eJ += xJ, eJ >= JJ && (clearInterval(sJ), cJ()))
        }), xJ)
      }(PJ, FJ, (() => {
        ZJ().then((() => {
          JJ(`saved for the player after ${PJ/1e3} s of play`), (0, WJ.E)(), sJ.j.ph("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  5548: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      installRenderDebug: () => hc,
      renderDebugPlayable: () => Rc,
      startRenderDebug: () => Sc,
      waitForDraw: () => Cc
    });
    var eJ = cJ(1962),
      sJ = cJ(5551),
      nJ = cJ(4010);
    const WJ = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function PJ(JJ) {
      return 7 & JJ
    }

    function xJ(JJ) {
      return JJ >>> 11 & 1
    }

    function FJ(JJ) {
      return [1 + (JJ >>> 18 & 63), 1 + (JJ >>> 24 & 63)]
    }

    function iJ(JJ, ZJ) {
      const [cJ, , eJ] = JJ, sJ = PJ(eJ), nJ = function(JJ, ZJ, cJ) {
        return ZJ + (1 === (22 >>> JJ & 1) ? 4 - cJ : cJ) & 3
      }(sJ, xJ(eJ), ZJ), WJ = sJ >>> 1, [iJ, hJ] = FJ(cJ), SJ = 1 === nJ || 2 === nJ ? iJ : 0, RJ = nJ >= 2 ? hJ : 0, CJ = [63 & cJ, cJ >>> 6 & 63, cJ >>> 12 & 63];
      return CJ[2 === WJ ? 0 : 2] += SJ, CJ[1 === WJ ? 0 : 1] += RJ, CJ
    }

    function hJ(JJ) {
      const ZJ = Math.max(...FJ(JJ[0]));
      return 1 === ZJ ? "1" : ZJ <= 4 ? "2-4" : ZJ <= 16 ? "5-16" : "17-64"
    }
    const SJ = 16;

    function RJ(JJ) {
      let ZJ = 2166136261;
      for (let cJ = 0; cJ < JJ.length; cJ++) ZJ = Math.imul(ZJ ^ JJ[cJ], 16777619);
      return ZJ >>> 0
    }

    function CJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const eJ = Math.max(0, ZJ - cJ),
        sJ = Math.min(JJ.length, ZJ + cJ),
        nJ = [];
      for (let WJ = eJ; WJ < sJ; WJ++) {
        const cJ = JJ[WJ].toString(16).padStart(2, "0");
        nJ.push(WJ === ZJ ? `[${cJ}]` : cJ)
      }
      return nJ.join(" ")
    }
    const tJ = {
        NO_ERROR: 0,
        POINTS: 0,
        ARRAY_BUFFER: 34962,
        ELEMENT_ARRAY_BUFFER: 34963,
        ARRAY_BUFFER_BINDING: 34964,
        ELEMENT_ARRAY_BUFFER_BINDING: 34965,
        COPY_READ_BUFFER: 36662,
        COPY_WRITE_BUFFER: 36663,
        COPY_READ_BUFFER_BINDING: 36662,
        COPY_WRITE_BUFFER_BINDING: 36663,
        UNIFORM_BUFFER: 35345,
        UNIFORM_BUFFER_BINDING: 35368,
        PIXEL_UNPACK_BUFFER: 35052,
        PIXEL_UNPACK_BUFFER_BINDING: 35055,
        TRANSFORM_FEEDBACK_BUFFER: 35982,
        TRANSFORM_FEEDBACK_BUFFER_BINDING: 35983,
        TRANSFORM_FEEDBACK: 36386,
        TRANSFORM_FEEDBACK_BINDING: 36389,
        INTERLEAVED_ATTRIBS: 35980,
        RASTERIZER_DISCARD: 35977,
        STREAM_READ: 35041,
        CURRENT_PROGRAM: 35725,
        LINK_STATUS: 35714,
        VERTEX_SHADER: 35633,
        FRAGMENT_SHADER: 35632,
        DEPTH_FUNC: 2932,
        DEPTH_CLEAR_VALUE: 2931,
        SAMPLES: 32937,
        DRAW_FRAMEBUFFER: 36009,
        DEPTH_ATTACHMENT: 36096,
        FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE: 36048,
        FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE: 33302,
        FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE: 33297,
        DRAW_FRAMEBUFFER_BINDING: 36006,
        ACTIVE_UNIFORMS: 35718,
        ACTIVE_UNIFORM_BLOCKS: 35382,
        UNIFORM_BLOCK_BINDING: 35391,
        UNIFORM_BLOCK_INDEX: 35386,
        INVALID_INDEX: 4294967295,
        MAX_VERTEX_ATTRIBS: 34921,
        VERTEX_ATTRIB_ARRAY_ENABLED: 34338,
        VERTEX_ATTRIB_ARRAY_SIZE: 34339,
        VERTEX_ATTRIB_ARRAY_STRIDE: 34340,
        VERTEX_ATTRIB_ARRAY_TYPE: 34341,
        VERTEX_ATTRIB_ARRAY_POINTER: 34373,
        VERTEX_ATTRIB_ARRAY_BUFFER_BINDING: 34975,
        VERTEX_ATTRIB_ARRAY_INTEGER: 35069,
        VERTEX_ATTRIB_ARRAY_DIVISOR: 35070,
        CURRENT_VERTEX_ATTRIB: 34342,
        TEXTURE_2D: 3553,
        TEXTURE0: 33984,
        ACTIVE_TEXTURE: 34016,
        TEXTURE_BINDING_2D: 32873,
        READ_FRAMEBUFFER: 36008,
        READ_FRAMEBUFFER_BINDING: 36010,
        COLOR_ATTACHMENT0: 36064,
        RGBA_INTEGER: 36249,
        UNSIGNED_INT: 5125,
        RGBA32UI: 36208,
        RGBA16UI: 36214,
        UNSIGNED_INT_SAMPLER_2D: 36306,
        UNPACK_ROW_LENGTH: 3314,
        UNPACK_SKIP_ROWS: 3315,
        UNPACK_SKIP_PIXELS: 3316,
        FLOAT: 5126,
        FLOAT_VEC2: 35664,
        FLOAT_VEC3: 35665,
        FLOAT_VEC4: 35666,
        INT_VEC2: 35667,
        INT_VEC3: 35668,
        INT_VEC4: 35669,
        UNSIGNED_INT_VEC2: 36294,
        UNSIGNED_INT_VEC3: 36295,
        UNSIGNED_INT_VEC4: 36296,
        FLOAT_MAT3: 35675,
        FLOAT_MAT4: 35676
      },
      gJ = "_vs2fs_location0";
    const pJ = 0,
      qJ = 4,
      jJ = 6,
      IJ = [0, 1, 2, 0, 2, 3],
      wJ = 2048,
      LJ = 4,
      AJ = 256,
      bJ = 64,
      EJ = 268435456,
      HJ = 65536,
      aJ = /^#version [^\n]*\/\/ program (\S+)$/m;

    function vJ(JJ) {
      return null === JJ.name ? `#${JJ.id}` : `#${JJ.id} ${JJ.name}`
    }
    const zJ = [],
      QJ = new WeakMap,
      VJ = new WeakMap,
      GJ = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let kJ = 1;
    const dJ = new WeakMap;

    function MJ(JJ) {
      if (null === JJ) return 0;
      let ZJ = dJ.get(JJ);
      return void 0 === ZJ && (ZJ = kJ++, dJ.set(JJ, ZJ)), ZJ
    }
    class YJ {
      constructor(JJ, ZJ) {
        this.print = JJ, this.now = ZJ, this.shown = 0, this.xx = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Ih = [], this.dropped = 0
      }
      line(JJ) {
        const ZJ = this.now();
        if (ZJ - this.second >= 1e3 && (this.second = ZJ, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.xx++, void this.store(JJ);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${JJ} (the last line here: the rest go to bloxdDebug.save())` : JJ)
      }
      keep(JJ) {
        this.sections++, this.store(JJ)
      }
      store(JJ) {
        this.Ih.push(`${new Date(Date.now()).toISOString()} ${JJ}`), this.Ih.length > 2e4 && (this.Ih.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.xx} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Ih].join("\n")
      }
    }
    let uJ = null;

    function OJ() {
      if (null === uJ) {
        const JJ = new YJ((JJ => {
          (0, nJ.l)("render", JJ)
        }), (() => performance.now()));
        (0, nJ.h)("render", (() => JJ.dump())), uJ = JJ
      }
      return uJ
    }

    function KJ(JJ) {
      OJ().line(JJ)
    }

    function lJ(JJ) {
      OJ().keep(JJ)
    }

    function NJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return JJ.length <= ZJ ? JJ : `${JJ.slice(0,ZJ)}... (${JJ.length-ZJ} more characters)`
    }

    function yJ(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = GJ.pendingCheck;
      if (null === WJ) return;
      const PJ = "undefined" !== typeof WebGL2RenderingContext && JJ instanceof WebGL2RenderingContext,
        xJ = {
          gl: JJ,
          program: cJ,
          call: eJ,
          Mg: sJ,
          instances: nJ,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (WJ.draws.push(xJ), PJ) try {
        const eJ = function(JJ) {
          const ZJ = [],
            cJ = new Map,
            eJ = Math.min(16, JJ.getParameter(tJ.MAX_VERTEX_ATTRIBS));
          for (let sJ = 0; sJ < eJ; sJ++) {
            if (!JJ.getVertexAttrib(sJ, tJ.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const eJ = JJ.getVertexAttrib(sJ, tJ.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              nJ = JJ.getVertexAttribOffset(sJ, tJ.VERTEX_ATTRIB_ARRAY_POINTER),
              WJ = JJ.getVertexAttrib(sJ, tJ.VERTEX_ATTRIB_ARRAY_STRIDE),
              PJ = JJ.getVertexAttrib(sJ, tJ.VERTEX_ATTRIB_ARRAY_SIZE),
              xJ = JJ.getVertexAttrib(sJ, tJ.VERTEX_ATTRIB_ARRAY_TYPE),
              FJ = "VERTEX_ATTRIB_ARRAY_INTEGER" in JJ && JJ.getVertexAttrib(sJ, tJ.VERTEX_ATTRIB_ARRAY_INTEGER),
              iJ = "VERTEX_ATTRIB_ARRAY_DIVISOR" in JJ ? JJ.getVertexAttrib(sJ, tJ.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            cJ.set(sJ, {
              buffer: eJ,
              offset: nJ,
              stride: WJ
            }), ZJ.push(`@${sJ} buf#${MJ(eJ)} +${nJ} stride ${WJ} ${PJ}x0x${xJ.toString(16)}${FJ?" int":""} div ${iJ}`)
          }
          return {
            lines: ZJ,
            byLocation: cJ
          }
        }(JJ);
        if (xJ.attributes = eJ.lines, "inst" === cJ.terrain) {
          const {
            group: sJ,
            chunk: PJ
          } = function(JJ, ZJ, cJ) {
            const eJ = ZJ.get(jJ),
              sJ = JJ.getVertexAttrib(jJ, tJ.CURRENT_VERTEX_ATTRIB),
              nJ = eJ ? `+${eJ.offset}` : sJ ? Array.from(sJ).slice(0, 3).join(",") : "?";
            let WJ = cJ.groups.get(nJ);
            return void 0 === WJ && (WJ = cJ.groups.size, cJ.groups.set(nJ, WJ)), {
              group: WJ,
              chunk: nJ
            }
          }(JJ, eJ.byLocation, WJ);
          xJ.group = sJ, xJ.chunk = PJ;
          for (const JJ of [pJ, qJ]) {
            var FJ;
            const ZJ = null === (FJ = eJ.byLocation.get(JJ)) || void 0 === FJ ? void 0 : FJ.buffer;
            ZJ && xJ.pages.push({
              kind: "buf",
              buffer: ZJ
            })
          }! function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
            const PJ = eJ.get(pJ),
              xJ = WJ.parts.get(nJ);
            if (void 0 === xJ && WJ.parts.size >= LJ) return;
            const FJ = Math.min(sJ, bJ, AJ - (null !== xJ && void 0 !== xJ ? xJ : 0));
            if (null === PJ || void 0 === PJ || !PJ.buffer || FJ <= 0) return;
            const iJ = DJ(JJ, ZJ, cJ);
            if (!iJ) return;
            const hJ = PJ.stride || 12,
              SJ = XJ(JJ, PJ.buffer, PJ.offset, (FJ - 1) * hJ + 12),
              RJ = new DataView(SJ.buffer),
              CJ = function(JJ, ZJ) {
                const cJ = function(JJ) {
                    const ZJ = oJ.get(JJ);
                    if (void 0 !== ZJ && (null === ZJ || JJ.isProgram(ZJ))) return ZJ;
                    GJ.inProbe = !0;
                    let cJ = null;
                    try {
                      cJ = BJ(JJ, UJ, TJ, "fed", "the record feed")
                    } finally {
                      GJ.inProbe = !1
                    }
                    return oJ.set(JJ, cJ), cJ
                  }(JJ),
                  eJ = cJ ? fJ(JJ, cJ, ZJ, (() => {
                    JJ.drawArraysInstanced(tJ.POINTS, 0, 1, ZJ)
                  }), "decode probe input (the record feed)") : null;
                return eJ ? new Uint32Array(eJ.buffer) : null
              }(JJ, FJ);
            CJ || WJ.fed.failed++;
            const gJ = fJ(JJ, iJ, 4 * FJ, (() => {
              JJ.drawArraysInstanced(tJ.POINTS, 0, 4, FJ)
            }));
            if (!gJ) return;
            WJ.parts.set(nJ, (null !== xJ && void 0 !== xJ ? xJ : 0) + FJ);
            for (let tJ = 0; tJ < FJ; tJ++) {
              const JJ = tJ * hJ,
                ZJ = [RJ.getUint32(JJ, !0), RJ.getUint32(JJ + 4, !0), RJ.getUint32(JJ + 8, !0)],
                cJ = CJ ? [CJ[3 * tJ], CJ[3 * tJ + 1], CJ[3 * tJ + 2]] : ZJ;
              CJ && (WJ.fed.records++, cJ.some(((JJ, cJ) => JJ !== ZJ[cJ])) && (WJ.fed.differing++, WJ.fed.first.length < 8 && WJ.fed.first.push(`part ${nJ} instance ${tJ}: fed ${cJ.map(sZ).join(" ")} buffer ${ZJ.map(sZ).join(" ")}`)));
              for (let eJ = 0; eJ < 4; eJ++) {
                const JJ = 3 * (4 * tJ + eJ);
                WJ.vertices.push({
                  record: cJ,
                  slot: eJ,
                  group: nJ,
                  gpu: [gJ[JJ], gJ[JJ + 1], gJ[JJ + 2]]
                })
              }
            }
          }(JJ, ZJ, cJ, eJ.byLocation, nJ, sJ, WJ)
        } else {
          const eJ = JZ(JJ, ZJ, 16),
            nJ = JZ(JJ, ZJ, 8);
          for (const JJ of [eJ, nJ]) JJ && xJ.pages.push({
            kind: "tex",
            texture: JJ
          });
          eJ && function(JJ, ZJ, cJ, eJ, sJ, nJ) {
            if (nJ.parts.size >= LJ) return;
            const WJ = DJ(JJ, ZJ, cJ);
            if (!WJ) return;
            let PJ = 6 * AJ;
            const xJ = [];
            for (const [RJ, CJ] of sJ) {
              const JJ = Math.min(CJ, PJ, Math.max(6, 6 * Math.floor(AJ / sJ.length)));
              JJ > 0 && (xJ.push([RJ, JJ]), PJ -= JJ)
            }
            const FJ = xJ.reduce(((JJ, ZJ) => {
                let [, cJ] = ZJ;
                return JJ + cJ
              }), 0),
              iJ = fJ(JJ, WJ, FJ, (() => {
                for (const [ZJ, cJ] of xJ) JJ.drawArrays(tJ.POINTS, ZJ, cJ)
              }));
            if (!iJ) return;
            let hJ = 0;
            for (const [RJ, CJ] of xJ) {
              const ZJ = Math.floor(RJ / 6),
                cJ = Math.floor((RJ + CJ - 1) / 6) - ZJ + 1,
                sJ = ZZ(JJ, eJ, wJ, ZJ, cJ);
              for (let JJ = RJ; JJ < RJ + CJ; JJ++, hJ++) {
                var SJ;
                const cJ = 4 * (Math.floor(JJ / 6) - ZJ),
                  eJ = [sJ[cJ], sJ[cJ + 1], sJ[cJ + 2]];
                nJ.parts.set(sJ[cJ + 3], (null !== (SJ = nJ.parts.get(sJ[cJ + 3])) && void 0 !== SJ ? SJ : 0) + (JJ % 6 === 0 ? 1 : 0)), nJ.vertices.push({
                  record: eJ,
                  slot: IJ[JJ % 6],
                  group: sJ[cJ + 3],
                  gpu: [iJ[3 * hJ], iJ[3 * hJ + 1], iJ[3 * hJ + 2]]
                })
              }
            }
          }(JJ, ZJ, cJ, eJ, sJ, WJ)
        }
      } catch (iJ) {
        KJ(`decode probe failed on program ${vJ(cJ)}: ${String(iJ)}`)
      }
    }

    function DJ(JJ, ZJ, cJ) {
      if (void 0 !== cJ.probe) return cJ.probe && rJ(JJ, ZJ, cJ.probe), cJ.probe;
      cJ.probe = null, GJ.inProbe = !0;
      try {
        cJ.probe = function(JJ, ZJ) {
          return BJ(JJ, (cJ = ZJ.vertex, cJ.replace(`\nvec3 ${gJ} = vec3(0);\n`, `\nout vec3 ${gJ};\n`)), ZJ.fragment, gJ, `program ${vJ(ZJ)}'s twin`);
          var cJ
        }(JJ, cJ)
      } finally {
        GJ.inProbe = !1
      }
      return cJ.probe && rJ(JJ, ZJ, cJ.probe), cJ.probe
    }

    function BJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = [JJ.createShader(tJ.VERTEX_SHADER), JJ.createShader(tJ.FRAGMENT_SHADER)],
        WJ = JJ.createProgram();
      if (!WJ || !nJ[0] || !nJ[1]) return null;
      JJ.shaderSource(nJ[0], ZJ), JJ.shaderSource(nJ[1], cJ);
      for (const xJ of nJ) JJ.compileShader(xJ), JJ.attachShader(WJ, xJ);
      JJ.transformFeedbackVaryings(WJ, [eJ], tJ.INTERLEAVED_ATTRIBS), JJ.linkProgram(WJ);
      for (const xJ of nJ) JJ.deleteShader(xJ);
      var PJ;
      return JJ.getProgramParameter(WJ, tJ.LINK_STATUS) ? WJ : (KJ(`decode probe: ${sJ} failed to link: ${NJ(null!==(PJ=JJ.getProgramInfoLog(WJ))&&void 0!==PJ?PJ:"",300)}`), JJ.deleteProgram(WJ), null)
    }

    function rJ(JJ, ZJ, cJ) {
      const eJ = JJ.getProgramParameter(ZJ, tJ.ACTIVE_UNIFORM_BLOCKS);
      for (let PJ = 0; PJ < eJ; PJ++) {
        const eJ = JJ.getActiveUniformBlockName(ZJ, PJ),
          sJ = null === eJ ? tJ.INVALID_INDEX : JJ.getUniformBlockIndex(cJ, eJ);
        sJ !== tJ.INVALID_INDEX && JJ.uniformBlockBinding(cJ, sJ, JJ.getActiveUniformBlockParameter(ZJ, PJ, tJ.UNIFORM_BLOCK_BINDING))
      }
      const sJ = JJ.getParameter(tJ.CURRENT_PROGRAM);
      JJ.useProgram(cJ);
      const nJ = JJ.getProgramParameter(ZJ, tJ.ACTIVE_UNIFORMS),
        WJ = JJ.getActiveUniforms(ZJ, [...Array(nJ).keys()], tJ.UNIFORM_BLOCK_INDEX);
      for (let PJ = 0; PJ < nJ; PJ++) {
        const eJ = JJ.getActiveUniform(ZJ, PJ);
        if (!eJ || -1 !== WJ[PJ]) continue;
        const sJ = eJ.name.replace(/\[0\]$/, "");
        for (let nJ = 0; nJ < eJ.size; nJ++) {
          const WJ = eJ.size > 1 ? `${sJ}[${nJ}]` : eJ.name,
            PJ = JJ.getUniformLocation(ZJ, WJ),
            xJ = JJ.getUniformLocation(cJ, WJ);
          PJ && xJ && mJ(JJ, xJ, eJ.type, JJ.getUniform(ZJ, PJ))
        }
      }
      JJ.useProgram(sJ)
    }

    function mJ(JJ, ZJ, cJ, eJ) {
      const sJ = ArrayBuffer.isView(eJ) ? Array.from(eJ) : [Number(eJ)];
      switch (cJ) {
        case tJ.FLOAT:
          return void JJ.uniform1f(ZJ, sJ[0]);
        case tJ.FLOAT_VEC2:
          return void JJ.uniform2fv(ZJ, sJ);
        case tJ.FLOAT_VEC3:
          return void JJ.uniform3fv(ZJ, sJ);
        case tJ.FLOAT_VEC4:
          return void JJ.uniform4fv(ZJ, sJ);
        case tJ.FLOAT_MAT3:
          return void JJ.uniformMatrix3fv(ZJ, !1, sJ);
        case tJ.FLOAT_MAT4:
          return void JJ.uniformMatrix4fv(ZJ, !1, sJ);
        case tJ.UNSIGNED_INT:
          return void JJ.uniform1ui(ZJ, sJ[0]);
        case tJ.UNSIGNED_INT_VEC2:
          return void JJ.uniform2uiv(ZJ, sJ);
        case tJ.UNSIGNED_INT_VEC3:
          return void JJ.uniform3uiv(ZJ, sJ);
        case tJ.UNSIGNED_INT_VEC4:
          return void JJ.uniform4uiv(ZJ, sJ);
        case tJ.INT_VEC2:
          return void JJ.uniform2iv(ZJ, sJ);
        case tJ.INT_VEC3:
          return void JJ.uniform3iv(ZJ, sJ);
        case tJ.INT_VEC4:
          return void JJ.uniform4iv(ZJ, sJ);
        default:
          JJ.uniform1i(ZJ, sJ[0])
      }
    }

    function fJ(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const nJ = JJ.getParameter(tJ.CURRENT_PROGRAM),
        WJ = JJ.getParameter(tJ.TRANSFORM_FEEDBACK_BINDING),
        PJ = JJ.getParameter(tJ.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        xJ = JJ.getParameter(tJ.COPY_READ_BUFFER_BINDING),
        FJ = JJ.isEnabled(tJ.RASTERIZER_DISCARD),
        iJ = JJ.createTransformFeedback(),
        hJ = JJ.createBuffer();
      GJ.inProbe = !0;
      try {
        const nJ = JJ.getError();
        nJ !== tJ.NO_ERROR && KJ(`GL error 0x${nJ.toString(16)} pending before the decode probe (the renderer's)`), JJ.useProgram(ZJ), JJ.bindTransformFeedback(tJ.TRANSFORM_FEEDBACK, iJ), JJ.bindBuffer(tJ.TRANSFORM_FEEDBACK_BUFFER, hJ), JJ.bufferData(tJ.TRANSFORM_FEEDBACK_BUFFER, 12 * cJ, tJ.STREAM_READ), JJ.bindBufferBase(tJ.TRANSFORM_FEEDBACK_BUFFER, 0, hJ), JJ.enable(tJ.RASTERIZER_DISCARD), JJ.beginTransformFeedback(tJ.POINTS), eJ(), JJ.endTransformFeedback(), JJ.bindBufferBase(tJ.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const WJ = JJ.getError();
        if (WJ !== tJ.NO_ERROR) return KJ(`${sJ}: GL error 0x${WJ.toString(16)} on the feedback draw`), null;
        const PJ = new Float32Array(3 * cJ);
        return JJ.bindBuffer(tJ.COPY_READ_BUFFER, hJ), JJ.getBufferSubData(tJ.COPY_READ_BUFFER, 0, PJ), PJ
      } finally {
        FJ || JJ.disable(tJ.RASTERIZER_DISCARD), JJ.bindTransformFeedback(tJ.TRANSFORM_FEEDBACK, WJ), JJ.bindBuffer(tJ.TRANSFORM_FEEDBACK_BUFFER, PJ), JJ.bindBuffer(tJ.COPY_READ_BUFFER, xJ), JJ.deleteTransformFeedback(iJ), JJ.deleteBuffer(hJ), JJ.useProgram(nJ), GJ.inProbe = !1
      }
    }

    function XJ(JJ, ZJ, cJ, eJ) {
      const sJ = JJ.getParameter(tJ.COPY_READ_BUFFER_BINDING),
        nJ = new Uint8Array(eJ);
      return JJ.bindBuffer(tJ.COPY_READ_BUFFER, ZJ), JJ.getBufferSubData(tJ.COPY_READ_BUFFER, cJ, nJ), JJ.bindBuffer(tJ.COPY_READ_BUFFER, sJ), nJ
    }
    const UJ = `#version 300 es\nlayout(location = ${pJ}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      TJ = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      oJ = new WeakMap;

    function JZ(JJ, ZJ, cJ) {
      const eJ = JJ.getProgramParameter(ZJ, tJ.ACTIVE_UNIFORMS),
        sJ = JJ.getParameter(tJ.ACTIVE_TEXTURE);
      try {
        for (let sJ = 0; sJ < eJ; sJ++) {
          const eJ = JJ.getActiveUniform(ZJ, sJ);
          if ((null === eJ || void 0 === eJ ? void 0 : eJ.type) !== tJ.UNSIGNED_INT_SAMPLER_2D) continue;
          const nJ = JJ.getUniformLocation(ZJ, eJ.name),
            WJ = nJ ? JJ.getUniform(ZJ, nJ) : -1;
          if (WJ < 0) continue;
          JJ.activeTexture(tJ.TEXTURE0 + WJ);
          const PJ = JJ.getParameter(tJ.TEXTURE_BINDING_2D);
          if (PJ && VJ.get(PJ) === cJ) return PJ
        }
        return null
      } finally {
        JJ.activeTexture(sJ)
      }
    }

    function ZZ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = new Uint32Array(4 * sJ),
        WJ = JJ.getParameter(tJ.READ_FRAMEBUFFER_BINDING),
        PJ = JJ.createFramebuffer();
      JJ.bindFramebuffer(tJ.READ_FRAMEBUFFER, PJ), JJ.framebufferTexture2D(tJ.READ_FRAMEBUFFER, tJ.COLOR_ATTACHMENT0, tJ.TEXTURE_2D, ZJ, 0);
      try {
        let ZJ = 0;
        for (; ZJ < sJ;) {
          const WJ = eJ + ZJ,
            PJ = WJ % cJ,
            xJ = Math.min(sJ - ZJ, cJ - PJ);
          JJ.readPixels(PJ, Math.floor(WJ / cJ), xJ, 1, tJ.RGBA_INTEGER, tJ.UNSIGNED_INT, nJ.subarray(4 * ZJ, 4 * (ZJ + xJ))), ZJ += xJ
        }
      } finally {
        JJ.bindFramebuffer(tJ.READ_FRAMEBUFFER, WJ), JJ.deleteFramebuffer(PJ)
      }
      return nJ
    }

    function cZ(JJ, ZJ, cJ) {
      let eJ = 0,
        sJ = 0;
      for (let xJ = 0; xJ < ZJ.bytes.length; xJ += HJ) {
        eJ++;
        const JJ = Math.min(xJ + HJ, ZJ.bytes.length);
        RJ(ZJ.bytes.subarray(xJ, JJ)) !== RJ(cJ.subarray(xJ, JJ)) && sJ++
      }
      const nJ = `${JJ} ${ZJ.bytes.length} B cpu ${RJ(ZJ.bytes).toString(16)} gpu ${RJ(cJ).toString(16)}, ${sJ}/${eJ} blocks differ${ZJ.missed?`, ${ZJ.missed} GPU-side writes uncopied`:""}`;
      if (0 === sJ) return nJ;
      const {
        count: WJ,
        offsets: PJ
      } = function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const eJ = Math.min(JJ.length, ZJ.length);
        let sJ = Math.abs(JJ.length - ZJ.length);
        const nJ = [];
        for (let WJ = 0; WJ < eJ; WJ++) JJ[WJ] !== ZJ[WJ] && (sJ++, nJ.length < cJ && nJ.push(WJ));
        return {
          count: sJ,
          offsets: nJ
        }
      }(ZJ.bytes, cJ);
      return lJ([`${nJ}: ${WJ} bytes differ`, ...PJ.map((JJ => `  +${JJ}: cpu ${CJ(ZJ.bytes,JJ)} | gpu ${CJ(cJ,JJ)}`))].join("\n")), `${nJ}: ${WJ} bytes differ, first at ${PJ.join(", ")} (context in the saved file)`
    }

    function eZ(JJ) {
      if (0 === JJ.vertices.length) return void KJ(`decode probe (${JJ.reason}): no terrain draw probed (${JJ.draws.length} seen)`);
      const ZJ = function(JJ) {
          const ZJ = new Map;
          for (const eJ of JJ) {
            const JJ = ZJ.get(eJ.group);
            JJ ? JJ.push(eJ) : ZJ.set(eJ.group, [eJ])
          }
          const cJ = {
            vertices: JJ.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [eJ, sJ] of ZJ) {
            const JJ = new Map,
              ZJ = sJ.map((ZJ => {
                const cJ = iJ(ZJ.record, ZJ.slot),
                  eJ = [ZJ.gpu[0] - cJ[0], ZJ.gpu[1] - cJ[1], ZJ.gpu[2] - cJ[2]],
                  sJ = eJ.map((JJ => Math.round(64 * JJ))).join(","),
                  nJ = JJ.get(sJ);
                return nJ ? nJ.count++ : JJ.set(sJ, {
                  count: 1,
                  offset: eJ
                }), cJ
              }));
            let nJ = [0, 0, 0],
              WJ = 0;
            for (const cJ of JJ.values()) cJ.count > WJ && (WJ = cJ.count, nJ = cJ.offset);
            cJ.translations.set(eJ, nJ), sJ.forEach(((JJ, eJ) => {
              var sJ;
              const WJ = [ZJ[eJ][0] + nJ[0], ZJ[eJ][1] + nJ[1], ZJ[eJ][2] + nJ[2]];
              if (WJ.every(((ZJ, cJ) => {
                  return eJ = JJ.gpu[cJ], sJ = ZJ, Math.abs(eJ - sJ) <= Math.max(.001, 1e-6 * Math.abs(sJ));
                  var eJ, sJ
                }))) return;
              cJ.mismatches++, cJ.byDirection[PJ(JJ.record[2])]++, cJ.byDiagonal[xJ(JJ.record[2])]++;
              const FJ = hJ(JJ.record);
              cJ.byBand[FJ] = (null !== (sJ = cJ.byBand[FJ]) && void 0 !== sJ ? sJ : 0) + 1, cJ.first.length < SJ && cJ.first.push({
                ...JJ,
                expected: WJ
              })
            }))
          }
          return cJ
        }(JJ.vertices),
        cJ = ZJ.byDirection.map(((JJ, ZJ) => JJ ? `${WJ[ZJ]} ${JJ}` : "")).filter(Boolean).join(" "),
        eJ = Object.entries(ZJ.byBand).map((JJ => {
          let [ZJ, cJ] = JJ;
          return `${ZJ}: ${cJ}`
        })).join(" ");
      if (KJ(`decode probe (${JJ.reason}): ${ZJ.mismatches}/${ZJ.vertices} vertices differ from the CPU decode over ${JJ.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ZJ.mismatches ? ` by direction [${cJ}] diagonal [0: ${ZJ.byDiagonal[0]} 1: ${ZJ.byDiagonal[1]}] extent [${eJ}]` : "")), JJ.fed.records > 0 || JJ.fed.failed > 0) {
        KJ(`decode probe input: ${JJ.fed.differing}/${JJ.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (JJ.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (JJ.fed.failed ? `; the feed failed on ${JJ.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const ZJ of JJ.fed.first) KJ(`  ${ZJ}`)
      }
      for (const sJ of ZJ.first) {
        const [JJ, ZJ, cJ] = sJ.record;
        KJ(`  mismatch part ${sJ.group} r0 ${JJ.toString(16)} r1 ${ZJ.toString(16)} r2 ${cJ.toString(16)} slot ${sJ.slot} (${WJ[PJ(cJ)]}): expected ${sJ.expected.map(nZ).join(",")} gpu ${sJ.gpu.map(nZ).join(",")}`)
      }
      lJ(`decode probe translations: ${[...ZJ.translations].map((JJ=>{let[ZJ,cJ]=JJ;return`${ZJ}: ${cJ.map(nZ).join(",")}`})).join("; ")}`)
    }

    function sZ(JJ) {
      return JJ.toString(16)
    }

    function nZ(JJ) {
      return Number.isInteger(JJ) ? String(JJ) : JJ.toFixed(3)
    }

    function WZ(JJ) {
      return null !== GJ.pendingCheck ? Promise.resolve() : new Promise((ZJ => {
        let cJ = !1;
        const eJ = {
          reason: JJ,
          terrainDraws: 0,
          draws: [],
          vertices: [],
          parts: new Map,
          groups: new Map,
          fed: {
            records: 0,
            differing: 0,
            first: [],
            failed: 0
          }
        };
        GJ.pendingCheck = eJ;
        const sJ = () => {
            GJ.pendingCheck = null;
            try {
              ! function(JJ) {
                KJ(`draw ranges (${JJ.reason}): ${JJ.terrainDraws} terrain draws in the frame, the first ${JJ.draws.length} here`);
                for (const ZJ of JJ.draws) {
                  const JJ = ZJ.Mg.slice(0, 8).map((JJ => {
                      let [ZJ, cJ] = JJ;
                      return `${ZJ}+${cJ}`
                    })).join(" "),
                    cJ = ZJ.Mg.length > 8 ? ` (+${ZJ.Mg.length-8} ranges)` : "";
                  KJ(`  ${vJ(ZJ.program)} ${ZJ.program.terrain} ${ZJ.call} ${JJ}${cJ} x${ZJ.instances}${ZJ.group>=0?` part ${ZJ.group} chunk ${ZJ.chunk}`:""} | ${ZJ.attributes.join(" | ")}`)
                }
              }(eJ), eZ(eJ);
              eJ.draws.some((JJ => "undefined" !== typeof WebGL2RenderingContext && JJ.gl instanceof WebGL2RenderingContext)) || 0 === eJ.draws.length ? function(JJ) {
                const ZJ = [],
                  cJ = new Map;
                for (const eJ of JJ)
                  if ("undefined" !== typeof WebGL2RenderingContext && eJ.gl instanceof WebGL2RenderingContext)
                    for (const JJ of eJ.pages) cJ.set("buf" === JJ.kind ? JJ.buffer : JJ.texture, {
                      page: JJ,
                      gl: eJ.gl
                    });
                for (const [eJ, {
                    page: sJ,
                    gl: nJ
                  }] of cJ) {
                  const JJ = QJ.get(eJ);
                  if (!JJ) {
                    ZJ.push(`${sJ.kind}#${MJ(eJ)}: no CPU copy (${GJ.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === sJ.kind) {
                    ZJ.push(cZ(`buf#${JJ.id}`, JJ, XJ(nJ, sJ.buffer, 0, JJ.bytes.length)));
                    continue
                  }
                  const cJ = ZZ(nJ, sJ.texture, JJ.width, 0, JJ.width * JJ.height),
                    WJ = 16 === JJ.texelBytes ? new Uint8Array(cJ.buffer) : new Uint8Array(new Uint16Array(cJ).buffer);
                  ZJ.push(cZ(`tex#${JJ.id} (${16===JJ.texelBytes?"records":"light"})`, JJ, WJ))
                }
                for (const eJ of ZJ) KJ(`page readback ${eJ}`)
              }(eJ.draws) : KJ("page readback: none on WebGL1 (no buffer readback)")
            } catch (JJ) {
              KJ(`check failed: ${String(JJ)}`)
            }
            ZJ()
          },
          nJ = () => {
            if (eJ.draws.length > 0 && !cJ) return cJ = !0, void setTimeout(sJ, 0);
            cJ || requestAnimationFrame(nJ)
          };
        requestAnimationFrame(nJ), setTimeout((() => {
          cJ || (cJ = !0, sJ())
        }), 5e3)
      }))
    }
    var PZ = cJ(5560);
    const xZ = 20,
      FZ = 24,
      iZ = Reflect.apply;

    function hZ(JJ, ZJ, cJ) {
      if (!JJ) return;
      const eJ = JJ[ZJ];
      if ("function" === typeof eJ) {
        const sJ = cJ(eJ);
        JJ[ZJ] = sJ, (0, PZ.s)(sJ, eJ)
      }
    }
    let SZ = !1;
    const RZ = new WeakMap,
      CZ = new WeakMap,
      tZ = new WeakMap,
      gZ = {
        gl: 0,
        lost: 0
      };
    let pZ = {
        inst: {
          draws: 0,
          faces: 0
        },
        tex: {
          draws: 0,
          faces: 0
        },
        other: {
          draws: 0,
          faces: 0
        }
      },
      qZ = {
        buffer: 0,
        texture: 0
      },
      jZ = 0;

    function IZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (JJ instanceof ArrayBuffer) return new Uint8Array(JJ, ZJ, cJ || void 0);
      if (!ArrayBuffer.isView(JJ)) return null;
      const eJ = "BYTES_PER_ELEMENT" in JJ ? JJ.BYTES_PER_ELEMENT : 1,
        sJ = JJ.byteOffset + ZJ * eJ,
        nJ = cJ ? cJ * eJ : JJ.byteLength - ZJ * eJ;
      return new Uint8Array(JJ.buffer, sJ, Math.max(0, nJ))
    }

    function wZ(JJ, ZJ) {
      const cJ = function(JJ) {
        switch (JJ) {
          case tJ.ARRAY_BUFFER:
            return tJ.ARRAY_BUFFER_BINDING;
          case tJ.ELEMENT_ARRAY_BUFFER:
            return tJ.ELEMENT_ARRAY_BUFFER_BINDING;
          case tJ.COPY_READ_BUFFER:
            return tJ.COPY_READ_BUFFER_BINDING;
          case tJ.COPY_WRITE_BUFFER:
            return tJ.COPY_WRITE_BUFFER_BINDING;
          case tJ.UNIFORM_BUFFER:
            return tJ.UNIFORM_BUFFER_BINDING;
          case tJ.PIXEL_UNPACK_BUFFER:
            return tJ.PIXEL_UNPACK_BUFFER_BINDING;
          case tJ.TRANSFORM_FEEDBACK_BUFFER:
            return tJ.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(ZJ);
      return cJ ? JJ.getParameter(cJ) : null
    }

    function LZ(JJ) {
      const ZJ = QJ.get(JJ);
      ZJ && (GJ.shadowBytes -= ZJ.bytes.length, QJ.delete(JJ))
    }

    function AZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      LZ(JJ), GJ.shadowBytes + ZJ > EJ ? GJ.uncopied++ : (GJ.shadowBytes += ZJ, QJ.set(JJ, {
        id: MJ(JJ),
        bytes: new Uint8Array(ZJ),
        width: cJ,
        height: eJ,
        texelBytes: sJ,
        missed: 0
      }))
    }

    function bZ(JJ, ZJ) {
      for (const cJ of ["deleteBuffer", "deleteTexture"]) hZ(JJ, cJ, (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return cJ[0] && LZ(cJ[0]), iZ(JJ, this, cJ)
      }));
      hZ(JJ, "shaderSource", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return cJ[0] && "string" === typeof cJ[1] && RZ.set(cJ[0], cJ[1]), iZ(JJ, this, cJ)
      })), hZ(JJ, "attachShader", (JJ => function() {
        for (var ZJ, cJ = arguments.length, eJ = new Array(cJ), sJ = 0; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
        const nJ = eJ[0],
          WJ = null !== (ZJ = CZ.get(nJ)) && void 0 !== ZJ ? ZJ : [];
        return WJ.push(eJ[1]), CZ.set(nJ, WJ), iZ(JJ, this, eJ)
      })), hZ(JJ, "linkProgram", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = iZ(JJ, this, cJ);
        return GJ.inProbe || function(JJ, ZJ) {
          var cJ, eJ, sJ;
          "undefined" !== typeof HTMLCanvasElement && JJ.canvas instanceof HTMLCanvasElement && function(JJ) {
            if (QZ.has(JJ)) return;
            QZ.add(JJ);
            for (const ZJ of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) JJ.addEventListener(ZJ, (JJ => {
              gZ.lost < xZ && (gZ.lost++, KJ(`${ZJ}${"statusMessage"in JJ?`: ${String(JJ.statusMessage)}`:""}`))
            }))
          }(JJ.canvas);
          GJ.context ??= JJ;
          const nJ = null !== (cJ = CZ.get(ZJ)) && void 0 !== cJ ? cJ : [];
          let WJ = "",
            PJ = "";
          for (const iJ of nJ) {
            var xJ;
            const JJ = null !== (xJ = RZ.get(iJ)) && void 0 !== xJ ? xJ : "";
            /\bgl_Position\b/.test(JJ) ? WJ = JJ : PJ = JJ
          }
          const FJ = {
            id: MJ(ZJ),
            name: null !== (eJ = null === (sJ = aJ.exec(WJ)) || void 0 === sJ ? void 0 : sJ[1]) && void 0 !== eJ ? eJ : null,
            gl: JJ,
            vertex: WJ,
            fragment: PJ,
            terrain: HZ(WJ),
            checked: !1,
            firstDraw: !1
          };
          if (tZ.set(ZJ, FJ), zJ.push([ZJ, FJ]), null !== FJ.terrain) {
            const ZJ = nJ.map((ZJ => {
              var cJ;
              return null !== (cJ = JJ.getShaderInfoLog(ZJ)) && void 0 !== cJ ? cJ : ""
            })).filter((JJ => "" !== JJ.trim()));
            ZJ.length > 0 && lJ(`program ${vJ(FJ)} (${FJ.terrain}) shader logs:\n${NJ(ZJ.join("\n"))}`)
          }
        }(this, cJ[0]), sJ
      })), hZ(JJ, "bufferData", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = iZ(JJ, this, cJ);
        if (!GJ.inProbe) {
          const JJ = wZ(this, cJ[0]);
          if (JJ) {
            var nJ, WJ, PJ;
            const ZJ = "number" === typeof cJ[1] ? null : IZ(cJ[1], null !== (nJ = cJ[3]) && void 0 !== nJ ? nJ : 0, null !== (WJ = cJ[4]) && void 0 !== WJ ? WJ : 0);
            var xJ;
            if (AZ(JJ, "number" === typeof cJ[1] ? cJ[1] : null !== (PJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.length) && void 0 !== PJ ? PJ : 0), ZJ) null === (xJ = QJ.get(JJ)) || void 0 === xJ || xJ.bytes.set(ZJ)
          }
        }
        return sJ
      })), hZ(JJ, "bufferSubData", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = iZ(JJ, this, cJ);
        if (!GJ.inProbe) {
          var nJ, WJ;
          const JJ = wZ(this, cJ[0]),
            ZJ = JJ ? QJ.get(JJ) : void 0,
            eJ = IZ(cJ[2], null !== (nJ = cJ[3]) && void 0 !== nJ ? nJ : 0, null !== (WJ = cJ[4]) && void 0 !== WJ ? WJ : 0);
          if (ZJ && eJ) {
            const JJ = cJ[1];
            ZJ.bytes.set(eJ.subarray(0, Math.max(0, ZJ.bytes.length - JJ)), JJ), EZ("buffer", ZJ, JJ, eJ.length)
          }
        }
        return sJ
      })), ZJ && (hZ(JJ, "copyBufferSubData", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = iZ(JJ, this, cJ);
        if (!GJ.inProbe) {
          const [JJ, ZJ, eJ, sJ, nJ] = cJ, WJ = wZ(this, JJ), PJ = wZ(this, ZJ), xJ = WJ ? QJ.get(WJ) : void 0, FJ = PJ ? QJ.get(PJ) : void 0;
          FJ && (xJ ? FJ.bytes.set(xJ.bytes.slice(eJ, eJ + nJ), sJ) : FJ.missed++)
        }
        return sJ
      })), hZ(JJ, "texStorage2D", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = iZ(JJ, this, cJ),
          [, , nJ, WJ, PJ] = cJ;
        if (!GJ.inProbe && (nJ === tJ.RGBA32UI || nJ === tJ.RGBA16UI)) {
          const JJ = this.getParameter(tJ.TEXTURE_BINDING_2D),
            ZJ = nJ === tJ.RGBA32UI ? 16 : 8;
          JJ && (VJ.set(JJ, ZJ), AZ(JJ, WJ * PJ * ZJ, WJ, PJ, ZJ))
        }
        return sJ
      })), hZ(JJ, "texSubImage2D", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = iZ(JJ, this, cJ);
        return !GJ.inProbe && cJ.length >= 9 && cJ[0] === tJ.TEXTURE_2D && 0 === cJ[1] && function(JJ, ZJ) {
          var cJ;
          const eJ = JJ.getParameter(tJ.TEXTURE_BINDING_2D),
            sJ = eJ ? QJ.get(eJ) : void 0;
          if (!sJ) return;
          const [, , nJ, WJ, PJ, xJ] = ZJ;
          let FJ = IZ(ZJ[8], null !== (cJ = ZJ[9]) && void 0 !== cJ ? cJ : 0);
          if (null === FJ && "number" === typeof ZJ[8]) {
            const cJ = wZ(JJ, tJ.PIXEL_UNPACK_BUFFER),
              eJ = cJ ? QJ.get(cJ) : void 0;
            FJ = eJ ? eJ.bytes.subarray(ZJ[8]) : null
          }
          if (null === FJ) return void sJ.missed++;
          const iJ = JJ.getParameter(tJ.UNPACK_ROW_LENGTH) || PJ,
            hJ = JJ.getParameter(tJ.UNPACK_SKIP_ROWS),
            SJ = JJ.getParameter(tJ.UNPACK_SKIP_PIXELS),
            RJ = sJ.texelBytes;
          for (let CJ = 0; CJ < xJ; CJ++) {
            const JJ = ((hJ + CJ) * iJ + SJ) * RJ,
              ZJ = ((WJ + CJ) * sJ.width + nJ) * RJ;
            sJ.bytes.set(FJ.subarray(JJ, JJ + PJ * RJ), ZJ)
          }
          EZ("texture", sJ, (WJ * sJ.width + nJ) * RJ, PJ * xJ * RJ)
        }(this, cJ), sJ
      })), hZ(JJ, "copyTexSubImage2D", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = cJ[0] === tJ.TEXTURE_2D ? this.getParameter(tJ.TEXTURE_BINDING_2D) : null,
          nJ = sJ ? QJ.get(sJ) : void 0;
        return nJ && nJ.missed++, iZ(JJ, this, cJ)
      })));
      for (const cJ of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) hZ(JJ, cJ, (JJ => function() {
        for (var ZJ = arguments.length, eJ = new Array(ZJ), sJ = 0; sJ < ZJ; sJ++) eJ[sJ] = arguments[sJ];
        const nJ = iZ(JJ, this, eJ);
        return GJ.inProbe || vZ(this, cJ, eJ), nJ
      }));
      hZ(JJ, "getExtension", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        const sJ = iZ(JJ, this, cJ);
        return sJ && "object" === typeof sJ && function(JJ, ZJ, cJ) {
          const eJ = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(ZJ in eJ) || cJ.bloxdRenderDebug) return;
          cJ.bloxdRenderDebug = !0;
          for (const sJ of eJ[ZJ]) {
            const ZJ = cJ[sJ];
            "function" === typeof ZJ && (cJ[sJ] = function() {
              for (var eJ = arguments.length, nJ = new Array(eJ), WJ = 0; WJ < eJ; WJ++) nJ[WJ] = arguments[WJ];
              const PJ = iZ(ZJ, cJ, nJ);
              return GJ.inProbe || vZ(JJ, sJ, nJ), PJ
            })
          }
        }(this, cJ[0], sJ), sJ
      }))
    }

    function EZ(JJ, ZJ, cJ, eJ) {
      qZ[JJ] += eJ, jZ < 32 && ZJ.bytes.length >= 1 << 20 && (jZ++, lJ(`upload ${JJ} #${ZJ.id} +${cJ} ${eJ} B`))
    }

    function HZ(JJ) {
      if (!JJ.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(JJ) || /in uvec3 _p2vs_location0\b/.test(JJ) ? "inst" : "tex"
    }

    function aZ(JJ, ZJ, cJ) {
      var eJ;
      if (cJ.checked) return;
      cJ.checked = !0;
      const sJ = JJ.getProgramParameter(ZJ, tJ.LINK_STATUS),
        nJ = (null !== (eJ = JJ.getProgramInfoLog(ZJ)) && void 0 !== eJ ? eJ : "").trim();
      var WJ;
      null === cJ.terrain && sJ || (KJ(`program ${vJ(cJ)} ${null!==(WJ=cJ.terrain)&&void 0!==WJ?WJ:"other"} link ${sJ?"ok":"FAILED"}${nJ?`: ${NJ(nJ,300)}`:""}`), nJ && lJ(`program ${vJ(cJ)} link log:\n${NJ(nJ)}`))
    }

    function vZ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = JJ.getParameter(tJ.CURRENT_PROGRAM),
        nJ = sJ ? tZ.get(sJ) : void 0;
      if (!sJ || !nJ) return;
      const WJ = null !== (eJ = nJ.terrain) && void 0 !== eJ ? eJ : "other",
        {
          Mg: PJ,
          instances: xJ
        } = function(JJ, ZJ) {
          switch (JJ) {
            case "drawArrays":
              return {
                Mg: [
                  [ZJ[1], ZJ[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Mg: [
                  [ZJ[1], ZJ[2]]
                ], instances: ZJ[3]
              };
            case "drawElements":
              return {
                Mg: [
                  [0, ZJ[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Mg: [
                  [0, ZJ[1]]
                ], instances: ZJ[4]
              };
            case "multiDrawArraysWEBGL": {
              const JJ = ZJ[1],
                cJ = ZJ[3],
                eJ = ZJ[2],
                sJ = ZJ[4],
                nJ = [];
              for (let WJ = 0; WJ < ZJ[5]; WJ++) nJ.push([JJ[eJ + WJ], cJ[sJ + WJ]]);
              return {
                Mg: nJ,
                instances: 1
              }
            }
            default:
              return {
                Mg: [], instances: 0
              }
          }
        }(ZJ, cJ),
        FJ = "inst" === nJ.terrain ? xJ : PJ.reduce(((JJ, ZJ) => {
          let [, cJ] = ZJ;
          return JJ + cJ
        }), 0) / 6;
      if (pZ[WJ].draws++, pZ[WJ].faces += FJ, null === nJ.terrain) return;
      if (GJ.context = JJ, !nJ.firstDraw) {
        nJ.firstDraw = !0, aZ(JJ, sJ, nJ), zZ || (zZ = !0, KJ(function(JJ) {
          var ZJ;
          const cJ = JJ.getParameter(tJ.DEPTH_FUNC),
            eJ = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let sJ = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in JJ && JJ.getParameter(tJ.DRAW_FRAMEBUFFER_BINDING)) {
            const ZJ = JJ;
            sJ = ZJ.getFramebufferAttachmentParameter(tJ.DRAW_FRAMEBUFFER, tJ.DEPTH_ATTACHMENT, tJ.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ZJ.getFramebufferAttachmentParameter(tJ.DRAW_FRAMEBUFFER,tJ.DEPTH_ATTACHMENT,tJ.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(ZJ.getFramebufferAttachmentParameter(tJ.DRAW_FRAMEBUFFER,tJ.DEPTH_ATTACHMENT,tJ.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const nJ = JJ.getParameter(tJ.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(ZJ=eJ[cJ])&&void 0!==ZJ?ZJ:`0x${cJ.toString(16)}`} clear ${nJ}${516===cJ||518===cJ?" (reverse-Z)":""}, samples ${String(JJ.getParameter(tJ.SAMPLES))}, ${sJ}`
        }(JJ)));
        const cJ = JJ.getError();
        cJ !== tJ.NO_ERROR && gZ.gl < xZ && (gZ.gl++, KJ(`GL error 0x${cJ.toString(16)} after program ${vJ(nJ)}'s first terrain draw (${ZJ})`))
      }
      const iJ = GJ.pendingCheck;
      null !== iJ && (iJ.terrainDraws++, iJ.draws.length < FZ && yJ(JJ, sJ, nJ, ZJ, PJ, xJ))
    }
    let zZ = !1;
    const QZ = new WeakSet;
    var VZ = cJ(5310),
      GZ = cJ(5564);
    const kZ = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let dZ = !1;
    const MZ = new WeakSet,
      YZ = new WeakMap,
      uZ = new WeakMap,
      OZ = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let KZ = 0,
      lZ = !1,
      NZ = null,
      yZ = {
        draws: 0,
        faces: 0
      };

    function DZ(JJ) {
      const ZJ = globalThis[JJ];
      return null === ZJ || void 0 === ZJ ? void 0 : ZJ.prototype
    }

    function BZ(JJ) {
      return JJ && "function" === typeof JJ[Symbol.iterator] ? [...JJ].sort().join(" ") : ""
    }

    function rZ(JJ, ZJ) {
      const cJ = null !== JJ && void 0 !== JJ ? JJ : {},
        eJ = null !== ZJ && void 0 !== ZJ ? ZJ : Object.keys(Object.getPrototypeOf(cJ)).concat(Object.keys(cJ));
      return [...new Set(eJ)].filter((JJ => "number" === typeof cJ[JJ])).map((JJ => `${JJ} ${String(cJ[JJ])}`)).join(", ")
    }

    function mZ(JJ, ZJ) {
      var cJ;
      const eJ = null !== (cJ = ZJ.vertex) && void 0 !== cJ ? cJ : {};
      if (eJ.module && MZ.has(eJ.module)) {
        var sJ;
        const cJ = String(null !== (sJ = eJ.entryPoint) && void 0 !== sJ ? sJ : "");
        if (cJ.startsWith("vs_packed") && YZ.set(JJ, cJ), !lZ) {
          var nJ, WJ, PJ, xJ, FJ;
          lZ = !0;
          const JJ = null !== (nJ = ZJ.depthStencil) && void 0 !== nJ ? nJ : {},
            eJ = null !== (WJ = ZJ.multisample) && void 0 !== WJ ? WJ : {},
            sJ = String(null !== (PJ = JJ.depthCompare) && void 0 !== PJ ? PJ : "");
          KJ(`WebGPU terrain pipeline ${cJ}: depth ${String(null!==(xJ=JJ.format)&&void 0!==xJ?xJ:"none")} ${sJ}${sJ.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(FJ=eJ.count)&&void 0!==FJ?FJ:1)}`)
        }
      }
    }

    function fZ(JJ) {
      hZ(JJ, "setPipeline", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return uZ.set(this, cJ[0]), iZ(JJ, this, cJ)
      }));
      for (const ZJ of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"]) hZ(JJ, ZJ, (JJ => function() {
        const cJ = uZ.get(this),
          eJ = cJ ? YZ.get(cJ) : void 0;
        for (var sJ = arguments.length, nJ = new Array(sJ), WJ = 0; WJ < sJ; WJ++) nJ[WJ] = arguments[WJ];
        return void 0 !== eJ && XZ(ZJ, eJ, nJ), iZ(JJ, this, nJ)
      }))
    }

    function XZ(JJ, ZJ, cJ) {
      var eJ;
      (yZ.draws++, "draw" === JJ || "drawIndexed" === JJ) && (yZ.faces += cJ[0] * (null !== (eJ = cJ[1]) && void 0 !== eJ ? eJ : 1) / 6);
      if (null !== NZ && NZ.length < FZ) {
        const eJ = ("draw" === JJ ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === JJ ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((ZJ, eJ) => {
          const sJ = JJ.endsWith("Indirect") ? cJ[1] : cJ[eJ];
          return `${ZJ} ${String(null!==sJ&&void 0!==sJ?sJ:"instances"===ZJ?1:0)}`
        }));
        NZ.push(`  ${ZJ} ${JJ} ${eJ.join(" ")}`)
      }
    }

    function UZ() {
      if (dZ || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      dZ = !0, hZ(DZ("GPU"), "requestAdapter", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return iZ(JJ, this, cJ).then((JJ => {
          var ZJ;
          JJ ? function(JJ) {
            var ZJ;
            const cJ = null !== (ZJ = JJ.info) && void 0 !== ZJ ? ZJ : {};
            KJ(`WebGPU adapter ${["vendor","architecture","device","description"].map((JJ=>{var ZJ;return`${JJ} "${String(null!==(ZJ=cJ[JJ])&&void 0!==ZJ?ZJ:"")}"`})).join(" ")}${JJ.isFallbackAdapter?" (fallback)":""}`), KJ(`WebGPU adapter features ${BZ(JJ.features)}`), KJ(`WebGPU adapter limits ${rZ(JJ.limits,kZ)}`), lJ(`WebGPU adapter all limits ${rZ(JJ.limits,null)}`)
          }(JJ) : KJ(`WebGPU requestAdapter(${JSON.stringify(null!==(ZJ=cJ[0])&&void 0!==ZJ?ZJ:{})}) gave none`);
          return JJ
        }))
      })), hZ(DZ("GPUAdapter"), "requestDevice", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return iZ(JJ, this, cJ).then((JJ => (function(JJ) {
          KJ(`WebGPU device features ${BZ(JJ.features)}`), KJ(`WebGPU device limits ${rZ(JJ.limits,kZ)}`), JJ.addEventListener("uncapturederror", (JJ => {
            if (OZ.uncaptured < xZ) {
              var ZJ, cJ, eJ;
              OZ.uncaptured++;
              const sJ = JJ.error;
              KJ(`WebGPU uncaptured ${null!==(ZJ=null===sJ||void 0===sJ||null===(cJ=sJ.constructor)||void 0===cJ?void 0:cJ.name)&&void 0!==ZJ?ZJ:"error"}: ${NJ(String(null!==(eJ=null===sJ||void 0===sJ?void 0:sJ.message)&&void 0!==eJ?eJ:""),600)}`)
            }
          }));
          const ZJ = JJ.lost;
          null === ZJ || void 0 === ZJ || ZJ.then((JJ => {
            var ZJ;
            KJ(`WebGPU device lost (${String(JJ.reason)}): ${NJ(String(null!==(ZJ=JJ.message)&&void 0!==ZJ?ZJ:""),600)}`)
          }))
        }(JJ), JJ)), (JJ => {
          throw KJ(`WebGPU requestDevice failed: ${String(JJ)}`), JJ
        }))
      }));
      const JJ = DZ("GPUDevice");
      hZ(JJ, "createShaderModule", (JJ => function() {
        for (var ZJ, cJ, eJ = arguments.length, sJ = new Array(eJ), nJ = 0; nJ < eJ; nJ++) sJ[nJ] = arguments[nJ];
        const WJ = iZ(JJ, this, sJ);
        return function(JJ, ZJ) {
          const cJ = ZJ.includes("decodeQuad");
          cJ && MZ.add(JJ);
          const eJ = JJ.getCompilationInfo;
          null === eJ || void 0 === eJ || eJ.call(JJ).then((JJ => {
            if (0 === JJ.messages.length && !cJ) return;
            const ZJ = {};
            for (const cJ of JJ.messages) {
              var eJ;
              ZJ[String(cJ.type)] = (null !== (eJ = ZJ[String(cJ.type)]) && void 0 !== eJ ? eJ : 0) + 1
            }
            const sJ = JJ.messages.map((JJ => `${String(JJ.type)} ${String(JJ.lineNum)}:${String(JJ.linePos)} ${String(JJ.message)}`)).join("\n");
            OZ.compile < xZ && (OZ.compile++, KJ(`WebGPU ${cJ?"terrain ":""}shader module compiled: ${JSON.stringify(ZJ)}${sJ?` first: ${NJ(sJ.split("\n")[0],300)}`:""}`)), sJ && lJ(`WebGPU shader module messages:\n${NJ(sJ)}`)
          }))
        }(WJ, String(null !== (ZJ = (null !== (cJ = sJ[0]) && void 0 !== cJ ? cJ : {}).code) && void 0 !== ZJ ? ZJ : "")), WJ
      })), hZ(JJ, "createRenderPipeline", (JJ => function() {
        for (var ZJ, cJ = arguments.length, eJ = new Array(cJ), sJ = 0; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
        const nJ = iZ(JJ, this, eJ);
        return mZ(nJ, null !== (ZJ = eJ[0]) && void 0 !== ZJ ? ZJ : {}), nJ
      })), hZ(JJ, "createRenderPipelineAsync", (JJ => function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return iZ(JJ, this, cJ).then((JJ => {
          var ZJ;
          return mZ(JJ, null !== (ZJ = cJ[0]) && void 0 !== ZJ ? ZJ : {}), JJ
        }), (JJ => {
          var ZJ;
          throw function(JJ, ZJ) {
            var cJ, eJ, sJ;
            if (OZ.rejected >= xZ) return;
            OZ.rejected++;
            const {
              reason: nJ,
              message: WJ
            } = null !== ZJ && void 0 !== ZJ ? ZJ : {}, PJ = String(null !== (cJ = (null !== (eJ = JJ.vertex) && void 0 !== eJ ? eJ : {}).entryPoint) && void 0 !== cJ ? cJ : "");
            KJ(`WebGPU pipeline "${String(null!==(sJ=JJ.label)&&void 0!==sJ?sJ:"")}" ${PJ} rejected (${String(null!==nJ&&void 0!==nJ?nJ:"no reason")}): ${NJ(String(null!==WJ&&void 0!==WJ?WJ:ZJ),600)}`)
          }(null !== (ZJ = cJ[0]) && void 0 !== ZJ ? ZJ : {}, JJ), JJ
        }))
      })), hZ(DZ("GPUCanvasContext"), "configure", (JJ => function() {
        for (var ZJ, cJ = arguments.length, eJ = new Array(cJ), sJ = 0; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
        const nJ = null !== (ZJ = eJ[0]) && void 0 !== ZJ ? ZJ : {};
        var WJ, PJ;
        KZ++ < 3 && KJ(`WebGPU canvas ${String(nJ.format)} ${String(null!==(WJ=nJ.colorSpace)&&void 0!==WJ?WJ:"srgb")} alpha ${String(null!==(PJ=nJ.alphaMode)&&void 0!==PJ?PJ:"opaque")}`);
        return iZ(JJ, this, eJ)
      })), fZ(DZ("GPURenderPassEncoder")), fZ(DZ("GPURenderBundleEncoder"))
    }
    const TZ = 1e4,
      oZ = 6e4,
      Jc = 5e3,
      Zc = 3e3,
      cc = 100;
    let ec = null,
      sc = !1,
      nc = {
        ...VZ.e
      },
      Wc = !1,
      Pc = null,
      xc = 0,
      Fc = () => {};
    const ic = new Promise((JJ => {
      Fc = JJ
    }));

    function hc() {
      var JJ;
      sc || (sc = !0, nc = Object.assign(window.bloxdRenderDebug ??= {
        ...VZ.e
      }, {
        faceCull: "0" === (0, nJ.p)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (JJ = (0, nJ.p)("adrenoProbe")) && void 0 !== JJ ? JJ : ""
      }), KJ("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), SZ || "undefined" === typeof window || (SZ = !0, "undefined" !== typeof WebGL2RenderingContext && bZ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && bZ(WebGLRenderingContext.prototype, !1)), UZ(), (0, nJ.b)("renderProbe", (() => {
        pc("console")
      })), tc(), setInterval(jc, Jc))
    }

    function Sc(JJ) {
      var ZJ, cJ;
      hc(), ec = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.backend) && void 0 !== ZJ ? ZJ : null;
      const eJ = `, renderer param ${null!==(cJ=(0,nJ.p)("renderer"))&&void 0!==cJ?cJ:"none"}, faceCull ${"0"===nc.faceCull?"off (whole parts)":"on"}, adrenoProbe ${nc.adrenoProbe||"none"}`;
      KJ(`${(0,GZ.e)(JJ)}${null===JJ?"":eJ}`)
    }

    function Rc() {
      const JJ = performance.now(),
        ZJ = Cc(ic, TZ, oZ).then((ZJ => pc(`${Math.round((performance.now()-JJ)/1e3)} s after playable${ZJ?"":", no terrain drawn yet"}`)));
      (0, sJ.b)(KJ, (async () => {
        await ZJ, await Pc
      }))
    }
    async function Cc(JJ, ZJ, cJ) {
      const sJ = (0, eJ.c)(cJ).then((() => !1));
      return await (0, eJ.c)(ZJ), Promise.race([JJ.then((() => !0)), sJ])
    }

    function tc() {
      requestAnimationFrame((() => {
        xc++, tc()
      }))
    }

    function gc() {
      var JJ, ZJ, cJ;
      if (Wc) return;
      (Wc = !0, KJ(`renderer caps ${null!==(JJ=nc.caps)&&void 0!==JJ?JJ:"(not noted)"}; terrain fetch ${null!==(ZJ=nc.fetch)&&void 0!==ZJ?ZJ:"(not noted)"}`), nc.adrenoProbe) && KJ(`adrenoProbe ${nc.adrenoProbe} asked; in force (storage fetch only): ${null!==(cJ=nc.probe)&&void 0!==cJ?cJ:"(not noted)"}`);
      const eJ = GJ.context;
      if (eJ) {
        for (const JJ of function(JJ) {
            var ZJ;
            const cJ = [],
              eJ = JJ.getExtension("WEBGL_debug_renderer_info"),
              sJ = eJ ? JJ.getParameter(eJ.UNMASKED_VENDOR_WEBGL) : "(masked)",
              nJ = eJ ? JJ.getParameter(eJ.UNMASKED_RENDERER_WEBGL) : "(masked)";
            cJ.push(`GL ${String(JJ.getParameter(JJ.VERSION))} | ${String(JJ.getParameter(JJ.SHADING_LANGUAGE_VERSION))} | ${String(JJ.getParameter(JJ.VENDOR))} / ${String(JJ.getParameter(JJ.RENDERER))}`), cJ.push(`GL unmasked ${sJ} / ${nJ}`);
            const WJ = [
              ["MAX_TEXTURE_SIZE", JJ.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", JJ.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", JJ.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", JJ.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", JJ.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", JJ.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", JJ.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in JJ && WJ.push(["MAX_UNIFORM_BLOCK_SIZE", JJ.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", JJ.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", JJ.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", JJ.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), cJ.push(`GL limits ${WJ.map((ZJ=>{let[cJ,eJ]=ZJ;return`${cJ} ${String(JJ.getParameter(eJ))}`})).join(", ")}`);
            const PJ = (ZJ, cJ) => {
              const eJ = JJ.getShaderPrecisionFormat(ZJ, JJ.HIGH_FLOAT),
                sJ = JJ.getShaderPrecisionFormat(ZJ, JJ.HIGH_INT);
              return `${cJ} highp float ${eJ?`${eJ.rangeMin}/${eJ.rangeMax}/${eJ.precision}`:"?"} int ${sJ?`${sJ.rangeMin}/${sJ.rangeMax}/${sJ.precision}`:"?"}`
            };
            cJ.push(`GL precision ${PJ(JJ.VERTEX_SHADER,"VS")}, ${PJ(JJ.FRAGMENT_SHADER,"FS")}`);
            const xJ = JJ.getContextAttributes();
            return cJ.push(`GL context ${JSON.stringify(xJ)} drawingBuffer ${JJ.drawingBufferWidth}x${JJ.drawingBufferHeight}${"drawingBufferFormat"in JJ?` format 0x${Number(JJ.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in JJ?` ${String(JJ.drawingBufferColorSpace)}`:""}`), cJ.push(`GL extensions ${(null!==(ZJ=JJ.getSupportedExtensions())&&void 0!==ZJ?ZJ:[]).join(" ")}`), cJ
          }(eJ)) KJ(JJ);
        ! function() {
          if (!GJ.context) return;
          let JJ = 0,
            ZJ = 0;
          for (const [cJ, eJ] of zJ) !eJ.gl.isContextLost() && eJ.gl.isProgram(cJ) && (ZJ++, aZ(eJ.gl, cJ, eJ), null !== eJ.terrain && JJ++);
          KJ(`programs: ${ZJ} live of ${zJ.length} linked, ${JJ} packed terrain; CPU page copies ${Math.round(GJ.shadowBytes/1048576)} MiB (${GJ.uncopied} over budget)`)
        }()
      }
    }

    function pc(JJ) {
      return Pc ??= async function(JJ) {
        gc(), "webgpu" === ec ? (qc(), "1" === nc.slotCheck && KJ("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), nc.slotCheck = "1", await
          function(JJ) {
            if (null !== NZ) return Promise.resolve();
            const ZJ = [];
            return NZ = ZJ, new Promise((cJ => {
              setTimeout((() => {
                NZ = null, KJ(`WebGPU draw ranges (${JJ}): ${ZJ.length} terrain draws recorded in a second (first ${FZ}; bundles replay without new ones)`);
                for (const JJ of ZJ) KJ(JJ);
                cJ()
              }), 1e3)
            }))
          }(JJ), await async function() {
            if (await (0, VZ.k)(nc, "slotCheck", ["1"], Zc, cc), "1" === nc.slotCheck) return void KJ(`slot check: no answer in ${Zc} ms (only the storage fetch has one; a later answer logs on its own)`);
            qc()
          }()) : await WZ(JJ);
        KJ(`check (${JJ}) done: bloxdDebug.save() downloads it all`)
      }(JJ).catch((ZJ => {
        KJ(`check (${JJ}) failed: ${String(ZJ)}`)
      })).finally((() => {
        Pc = null
      })), Pc
    }

    function qc() {
      void 0 !== nc.slotCheck && "1" !== nc.slotCheck && (KJ(nc.slotCheck), delete nc.slotCheck)
    }

    function jc() {
      const JJ = JJ => xc ? (JJ / xc).toFixed(1) : "0",
        ZJ = function() {
          const JJ = yZ;
          return yZ = {
            draws: 0,
            faces: 0
          }, JJ
        }(),
        cJ = function() {
          const JJ = pZ;
          return pZ = {
            inst: {
              draws: 0,
              faces: 0
            },
            tex: {
              draws: 0,
              faces: 0
            },
            other: {
              draws: 0,
              faces: 0
            }
          }, JJ
        }(),
        eJ = function() {
          const JJ = qZ;
          return qZ = {
            buffer: 0,
            texture: 0
          }, JJ
        }();
      qc(), ("webgpu" === ec ? ZJ.draws : cJ.inst.draws + cJ.tex.draws) > 0 && Fc();
      const sJ = "webgpu" === ec ? [`terrain ${JJ(ZJ.draws)} draws ${JJ(ZJ.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((JJ => cJ[JJ].draws > 0)).map((ZJ => `${ZJ} ${JJ(cJ[ZJ].draws)} draws ${JJ(cJ[ZJ].faces)} faces a frame`));
      KJ(`${xc} frames: ${sJ.join(", ")||"no draws"}; uploaded ${Math.round(eJ.buffer/1024)} KiB to buffers, ${Math.round(eJ.texture/1024)} KiB to data textures`), xc = 0
    }
  },
  5564: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      if (null === JJ) return "backend: none picked (no renderer build)";
      const ZJ = JJ.adapter ? `${JJ.adapter.vendor}/${JJ.adapter.architecture}` : "none";
      return `backend ${JJ.backend}: reason ${JJ.reason}, source ${JJ.source}, adapter ${ZJ}`
    }
    cJ.d(ZJ, {
      e: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);