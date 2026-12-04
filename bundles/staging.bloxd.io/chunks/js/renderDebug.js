export const id = 63;
export const ids = [63];
export const modules = {
  6345: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF
    });
    var KF = IF(26),
      sF = IF(34),
      AF = IF(1496),
      uF = IF(4290);
    const iF = 3e4,
      bF = 1e3;

    function oF() {
      return "visible" === document.visibilityState && "inGame" === KF.c.get("gameState") && (0, AF.v)()
    }

    function rF(FF, cF) {
      (0, uF.r)() || function(FF, cF, IF) {
        let KF = 0;
        const sF = setInterval((() => {
          cF() && (KF += bF, KF >= FF && (clearInterval(sF), IF()))
        }), bF)
      }(iF, oF, (() => {
        cF().then((() => {
          FF(`saved for the player after ${iF/1e3} s of play`), (0, uF.D)(), sF.k.YG("chat", {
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
  6340: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      installRenderDebug: () => Oc,
      renderDebugPlayable: () => hc,
      startRenderDebug: () => Uc,
      waitForDraw: () => mc
    });
    var KF = IF(2140),
      sF = IF(6345),
      AF = IF(4290);
    const uF = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function iF(FF) {
      return 7 & FF
    }

    function bF(FF) {
      return FF >>> 11 & 1
    }

    function oF(FF) {
      return [1 + (FF >>> 18 & 63), 1 + (FF >>> 24 & 63)]
    }

    function rF(FF, cF) {
      const [IF, , KF] = FF, sF = iF(KF), AF = function(FF, cF, IF) {
        return cF + (1 === (22 >>> FF & 1) ? 4 - IF : IF) & 3
      }(sF, bF(KF), cF), uF = sF >>> 1, [rF, GF] = oF(IF), kF = 1 === AF || 2 === AF ? rF : 0, QF = AF >= 2 ? GF : 0, YF = [63 & IF, IF >>> 6 & 63, IF >>> 12 & 63];
      return YF[2 === uF ? 0 : 2] += kF, YF[1 === uF ? 0 : 1] += QF, YF[1] += function(FF, cF, IF) {
        const KF = cF >>> 1 !== 1;
        return (KF ? IF >= 2 : 2 === cF) ? -(FF >>> 12 & 15) / 16 : KF ? (FF >>> 24 & 15) / 16 : 0
      }(KF, sF, AF), YF
    }

    function GF(FF) {
      const cF = Math.max(...oF(FF[0]));
      return 1 === cF ? "1" : cF <= 4 ? "2-4" : cF <= 16 ? "5-16" : "17-64"
    }
    const kF = 16;

    function QF(FF) {
      let cF = 2166136261;
      for (let IF = 0; IF < FF.length; IF++) cF = Math.imul(cF ^ FF[IF], 16777619);
      return cF >>> 0
    }

    function YF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const KF = Math.max(0, cF - IF),
        sF = Math.min(FF.length, cF + IF),
        AF = [];
      for (let uF = KF; uF < sF; uF++) {
        const IF = FF[uF].toString(16).padStart(2, "0");
        AF.push(uF === cF ? `[${IF}]` : IF)
      }
      return AF.join(" ")
    }
    var zF = IF(6354);
    class BF {
      constructor(FF, cF) {
        this.print = FF, this.now = cF, this.shown = 0, this.nu = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.SG = [], this.dropped = 0
      }
      line(FF) {
        const cF = this.now();
        if (cF - this.second >= 1e3 && (this.second = cF, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.nu++, void this.store(FF);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${FF} (the last line here: the rest go to bloxdDebug.save())` : FF)
      }
      keep(FF) {
        this.sections++, this.store(FF)
      }
      store(FF) {
        this.SG.push(`${new Date(Date.now()).toISOString()} ${FF}`), this.SG.length > 2e4 && (this.SG.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.nu} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.SG].join("\n")
      }
    }
    let JF = null;

    function SF() {
      if (null === JF) {
        const FF = new BF((FF => {
          (0, AF.i)("render", FF)
        }), (() => performance.now()));
        (0, AF.f)("render", (() => FF.dump())), JF = FF
      }
      return JF
    }

    function VF(FF) {
      SF().line(FF)
    }

    function tF(FF) {
      SF().keep(FF)
    }

    function RF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return FF.length <= cF ? FF : `${FF.slice(0,cF)}... (${FF.length-cF} more characters)`
    }

    function pF(FF, cF, IF, KF, sF, AF) {
      const uF = zF.I.pendingCheck;
      if (null === uF) return;
      const iF = "undefined" !== typeof WebGL2RenderingContext && FF instanceof WebGL2RenderingContext,
        bF = {
          gl: FF,
          program: IF,
          call: KF,
          xB: sF,
          instances: AF,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (uF.draws.push(bF), iF) try {
        const KF = function(FF) {
          const cF = [],
            IF = new Map,
            KF = Math.min(16, FF.getParameter(zF.i.MAX_VERTEX_ATTRIBS));
          for (let sF = 0; sF < KF; sF++) {
            if (!FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const KF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              AF = FF.getVertexAttribOffset(sF, zF.i.VERTEX_ATTRIB_ARRAY_POINTER),
              uF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_STRIDE),
              iF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_SIZE),
              bF = FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_TYPE),
              oF = "VERTEX_ATTRIB_ARRAY_INTEGER" in FF && FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_INTEGER),
              rF = "VERTEX_ATTRIB_ARRAY_DIVISOR" in FF ? FF.getVertexAttrib(sF, zF.i.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            IF.set(sF, {
              buffer: KF,
              offset: AF,
              stride: uF
            }), cF.push(`@${sF} buf#${(0,zF.L)(KF)} +${AF} stride ${uF} ${iF}x0x${bF.toString(16)}${oF?" int":""} div ${rF}`)
          }
          return {
            lines: cF,
            byLocation: IF
          }
        }(FF);
        if (bF.attributes = KF.lines, "inst" === IF.terrain) {
          const {
            group: sF,
            chunk: iF
          } = function(FF, cF, IF) {
            const KF = cF.get(zF.d),
              sF = FF.getVertexAttrib(zF.d, zF.i.CURRENT_VERTEX_ATTRIB),
              AF = KF ? `+${KF.offset}` : sF ? Array.from(sF).slice(0, 3).join(",") : "?";
            let uF = IF.groups.get(AF);
            return void 0 === uF && (uF = IF.groups.size, IF.groups.set(AF, uF)), {
              group: uF,
              chunk: AF
            }
          }(FF, KF.byLocation, uF);
          bF.group = sF, bF.chunk = iF;
          for (const FF of [zF.B, zF.n]) {
            var oF;
            const cF = null === (oF = KF.byLocation.get(FF)) || void 0 === oF ? void 0 : oF.buffer;
            cF && bF.pages.push({
              kind: "buf",
              buffer: cF
            })
          }! function(FF, cF, IF, KF, sF, AF, uF) {
            const iF = KF.get(zF.B),
              bF = uF.parts.get(AF);
            if (void 0 === bF && uF.parts.size >= zF.r) return;
            const oF = Math.min(sF, zF.x, zF.s - (null !== bF && void 0 !== bF ? bF : 0));
            if (null === iF || void 0 === iF || !iF.buffer || oF <= 0) return;
            const rF = fF(FF, cF, IF);
            if (!rF) return;
            const GF = iF.stride || 12,
              kF = CF(FF, iF.buffer, iF.offset, (oF - 1) * GF + 12),
              QF = new DataView(kF.buffer),
              YF = function(FF, cF) {
                const IF = function(FF) {
                    const cF = qF.get(FF);
                    if (void 0 !== cF && (null === cF || FF.isProgram(cF))) return cF;
                    zF.I.inProbe = !0;
                    let IF = null;
                    try {
                      IF = MF(FF, xF, aF, "fed", "the record feed")
                    } finally {
                      zF.I.inProbe = !1
                    }
                    return qF.set(FF, IF), IF
                  }(FF),
                  KF = IF ? LF(FF, IF, cF, (() => {
                    FF.drawArraysInstanced(zF.i.POINTS, 0, 1, cF)
                  }), "decode probe input (the record feed)") : null;
                return KF ? new Uint32Array(KF.buffer) : null
              }(FF, oF);
            YF || uF.fed.failed++;
            const BF = LF(FF, rF, 4 * oF, (() => {
              FF.drawArraysInstanced(zF.i.POINTS, 0, 4, oF)
            }));
            if (!BF) return;
            uF.parts.set(AF, (null !== bF && void 0 !== bF ? bF : 0) + oF);
            for (let zF = 0; zF < oF; zF++) {
              const FF = zF * GF,
                cF = [QF.getUint32(FF, !0), QF.getUint32(FF + 4, !0), QF.getUint32(FF + 8, !0)],
                IF = YF ? [YF[3 * zF], YF[3 * zF + 1], YF[3 * zF + 2]] : cF;
              YF && (uF.fed.records++, IF.some(((FF, IF) => FF !== cF[IF])) && (uF.fed.differing++, uF.fed.first.length < 8 && uF.fed.first.push(`part ${AF} instance ${zF}: fed ${IF.map(yF).join(" ")} buffer ${cF.map(yF).join(" ")}`)));
              for (let KF = 0; KF < 4; KF++) {
                const FF = 3 * (4 * zF + KF);
                uF.vertices.push({
                  record: IF,
                  slot: KF,
                  group: AF,
                  gpu: [BF[FF], BF[FF + 1], BF[FF + 2]]
                })
              }
            }
          }(FF, cF, IF, KF.byLocation, AF, sF, uF)
        } else {
          const KF = PF(FF, cF, 16),
            AF = PF(FF, cF, 8);
          for (const FF of [KF, AF]) FF && bF.pages.push({
            kind: "tex",
            texture: FF
          });
          KF && function(FF, cF, IF, KF, sF, AF) {
            if (AF.parts.size >= zF.r) return;
            const uF = fF(FF, cF, IF);
            if (!uF) return;
            let iF = 6 * zF.s;
            const bF = [];
            for (const [QF, YF] of sF) {
              const FF = Math.min(YF, iF, Math.max(6, 6 * Math.floor(zF.s / sF.length)));
              FF > 0 && (bF.push([QF, FF]), iF -= FF)
            }
            const oF = bF.reduce(((FF, cF) => {
                let [, IF] = cF;
                return FF + IF
              }), 0),
              rF = LF(FF, uF, oF, (() => {
                for (const [cF, IF] of bF) FF.drawArrays(zF.i.POINTS, cF, IF)
              }));
            if (!rF) return;
            let GF = 0;
            for (const [QF, YF] of bF) {
              const cF = Math.floor(QF / 6),
                IF = Math.floor((QF + YF - 1) / 6) - cF + 1,
                sF = TF(FF, KF, zF.h, cF, IF);
              for (let FF = QF; FF < QF + YF; FF++, GF++) {
                var kF;
                const IF = 4 * (Math.floor(FF / 6) - cF),
                  KF = [sF[IF], sF[IF + 1], sF[IF + 2]];
                AF.parts.set(sF[IF + 3], (null !== (kF = AF.parts.get(sF[IF + 3])) && void 0 !== kF ? kF : 0) + (FF % 6 === 0 ? 1 : 0)), AF.vertices.push({
                  record: KF,
                  slot: zF.e[FF % 6],
                  group: sF[IF + 3],
                  gpu: [rF[3 * GF], rF[3 * GF + 1], rF[3 * GF + 2]]
                })
              }
            }
          }(FF, cF, IF, KF, sF, uF)
        }
      } catch (rF) {
        VF(`decode probe failed on program ${(0,zF.Q)(IF)}: ${String(rF)}`)
      }
    }

    function fF(FF, cF, IF) {
      if (void 0 !== IF.probe) return IF.probe && eF(FF, cF, IF.probe), IF.probe;
      IF.probe = null, zF.I.inProbe = !0;
      try {
        IF.probe = function(FF, cF) {
          return MF(FF, (0, zF.O)(cF.vertex), cF.fragment, zF.w, `program ${(0,zF.Q)(cF)}'s twin`)
        }(FF, IF)
      } finally {
        zF.I.inProbe = !1
      }
      return IF.probe && eF(FF, cF, IF.probe), IF.probe
    }

    function MF(FF, cF, IF, KF, sF) {
      const AF = [FF.createShader(zF.i.VERTEX_SHADER), FF.createShader(zF.i.FRAGMENT_SHADER)],
        uF = FF.createProgram();
      if (!uF || !AF[0] || !AF[1]) return null;
      FF.shaderSource(AF[0], cF), FF.shaderSource(AF[1], IF);
      for (const bF of AF) FF.compileShader(bF), FF.attachShader(uF, bF);
      FF.transformFeedbackVaryings(uF, [KF], zF.i.INTERLEAVED_ATTRIBS), FF.linkProgram(uF);
      for (const bF of AF) FF.deleteShader(bF);
      var iF;
      return FF.getProgramParameter(uF, zF.i.LINK_STATUS) ? uF : (VF(`decode probe: ${sF} failed to link: ${RF(null!==(iF=FF.getProgramInfoLog(uF))&&void 0!==iF?iF:"",300)}`), FF.deleteProgram(uF), null)
    }

    function eF(FF, cF, IF) {
      const KF = FF.getProgramParameter(cF, zF.i.ACTIVE_UNIFORM_BLOCKS);
      for (let iF = 0; iF < KF; iF++) {
        const KF = FF.getActiveUniformBlockName(cF, iF),
          sF = null === KF ? zF.i.INVALID_INDEX : FF.getUniformBlockIndex(IF, KF);
        sF !== zF.i.INVALID_INDEX && FF.uniformBlockBinding(IF, sF, FF.getActiveUniformBlockParameter(cF, iF, zF.i.UNIFORM_BLOCK_BINDING))
      }
      const sF = FF.getParameter(zF.i.CURRENT_PROGRAM);
      FF.useProgram(IF);
      const AF = FF.getProgramParameter(cF, zF.i.ACTIVE_UNIFORMS),
        uF = FF.getActiveUniforms(cF, [...Array(AF).keys()], zF.i.UNIFORM_BLOCK_INDEX);
      for (let iF = 0; iF < AF; iF++) {
        const KF = FF.getActiveUniform(cF, iF);
        if (!KF || -1 !== uF[iF]) continue;
        const sF = KF.name.replace(/\[0\]$/, "");
        for (let AF = 0; AF < KF.size; AF++) {
          const uF = KF.size > 1 ? `${sF}[${AF}]` : KF.name,
            iF = FF.getUniformLocation(cF, uF),
            bF = FF.getUniformLocation(IF, uF);
          iF && bF && DF(FF, bF, KF.type, FF.getUniform(cF, iF))
        }
      }
      FF.useProgram(sF)
    }

    function DF(FF, cF, IF, KF) {
      const sF = ArrayBuffer.isView(KF) ? Array.from(KF) : [Number(KF)];
      switch (IF) {
        case zF.i.FLOAT:
          return void FF.uniform1f(cF, sF[0]);
        case zF.i.FLOAT_VEC2:
          return void FF.uniform2fv(cF, sF);
        case zF.i.FLOAT_VEC3:
          return void FF.uniform3fv(cF, sF);
        case zF.i.FLOAT_VEC4:
          return void FF.uniform4fv(cF, sF);
        case zF.i.FLOAT_MAT3:
          return void FF.uniformMatrix3fv(cF, !1, sF);
        case zF.i.FLOAT_MAT4:
          return void FF.uniformMatrix4fv(cF, !1, sF);
        case zF.i.UNSIGNED_INT:
          return void FF.uniform1ui(cF, sF[0]);
        case zF.i.UNSIGNED_INT_VEC2:
          return void FF.uniform2uiv(cF, sF);
        case zF.i.UNSIGNED_INT_VEC3:
          return void FF.uniform3uiv(cF, sF);
        case zF.i.UNSIGNED_INT_VEC4:
          return void FF.uniform4uiv(cF, sF);
        case zF.i.INT_VEC2:
          return void FF.uniform2iv(cF, sF);
        case zF.i.INT_VEC3:
          return void FF.uniform3iv(cF, sF);
        case zF.i.INT_VEC4:
          return void FF.uniform4iv(cF, sF);
        default:
          FF.uniform1i(cF, sF[0])
      }
    }

    function LF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const AF = FF.getParameter(zF.i.CURRENT_PROGRAM),
        uF = FF.getParameter(zF.i.TRANSFORM_FEEDBACK_BINDING),
        iF = FF.getParameter(zF.i.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        bF = FF.getParameter(zF.i.COPY_READ_BUFFER_BINDING),
        oF = FF.isEnabled(zF.i.RASTERIZER_DISCARD),
        rF = FF.createTransformFeedback(),
        GF = FF.createBuffer();
      zF.I.inProbe = !0;
      try {
        const AF = FF.getError();
        AF !== zF.i.NO_ERROR && VF(`GL error 0x${AF.toString(16)} pending before the decode probe (the renderer's)`), FF.useProgram(cF), FF.bindTransformFeedback(zF.i.TRANSFORM_FEEDBACK, rF), FF.bindBuffer(zF.i.TRANSFORM_FEEDBACK_BUFFER, GF), FF.bufferData(zF.i.TRANSFORM_FEEDBACK_BUFFER, 12 * IF, zF.i.STREAM_READ), FF.bindBufferBase(zF.i.TRANSFORM_FEEDBACK_BUFFER, 0, GF), FF.enable(zF.i.RASTERIZER_DISCARD), FF.beginTransformFeedback(zF.i.POINTS), KF(), FF.endTransformFeedback(), FF.bindBufferBase(zF.i.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const uF = FF.getError();
        if (uF !== zF.i.NO_ERROR) return VF(`${sF}: GL error 0x${uF.toString(16)} on the feedback draw`), null;
        const iF = new Float32Array(3 * IF);
        return FF.bindBuffer(zF.i.COPY_READ_BUFFER, GF), FF.getBufferSubData(zF.i.COPY_READ_BUFFER, 0, iF), iF
      } finally {
        oF || FF.disable(zF.i.RASTERIZER_DISCARD), FF.bindTransformFeedback(zF.i.TRANSFORM_FEEDBACK, uF), FF.bindBuffer(zF.i.TRANSFORM_FEEDBACK_BUFFER, iF), FF.bindBuffer(zF.i.COPY_READ_BUFFER, bF), FF.deleteTransformFeedback(rF), FF.deleteBuffer(GF), FF.useProgram(AF), zF.I.inProbe = !1
      }
    }

    function CF(FF, cF, IF, KF) {
      const sF = FF.getParameter(zF.i.COPY_READ_BUFFER_BINDING),
        AF = new Uint8Array(KF);
      return FF.bindBuffer(zF.i.COPY_READ_BUFFER, cF), FF.getBufferSubData(zF.i.COPY_READ_BUFFER, IF, AF), FF.bindBuffer(zF.i.COPY_READ_BUFFER, sF), AF
    }
    const xF = `#version 300 es\nlayout(location = ${zF.B}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      aF = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      qF = new WeakMap;

    function PF(FF, cF, IF) {
      const KF = FF.getProgramParameter(cF, zF.i.ACTIVE_UNIFORMS),
        sF = FF.getParameter(zF.i.ACTIVE_TEXTURE);
      try {
        for (let sF = 0; sF < KF; sF++) {
          const KF = FF.getActiveUniform(cF, sF);
          if ((null === KF || void 0 === KF ? void 0 : KF.type) !== zF.i.UNSIGNED_INT_SAMPLER_2D) continue;
          const AF = FF.getUniformLocation(cF, KF.name),
            uF = AF ? FF.getUniform(cF, AF) : -1;
          if (uF < 0) continue;
          FF.activeTexture(zF.i.TEXTURE0 + uF);
          const iF = FF.getParameter(zF.i.TEXTURE_BINDING_2D);
          if (iF && zF.H.get(iF) === IF) return iF
        }
        return null
      } finally {
        FF.activeTexture(sF)
      }
    }

    function TF(FF, cF, IF, KF, sF) {
      const AF = new Uint32Array(4 * sF),
        uF = FF.getParameter(zF.i.READ_FRAMEBUFFER_BINDING),
        iF = FF.createFramebuffer();
      FF.bindFramebuffer(zF.i.READ_FRAMEBUFFER, iF), FF.framebufferTexture2D(zF.i.READ_FRAMEBUFFER, zF.i.COLOR_ATTACHMENT0, zF.i.TEXTURE_2D, cF, 0);
      try {
        let cF = 0;
        for (; cF < sF;) {
          const uF = KF + cF,
            iF = uF % IF,
            bF = Math.min(sF - cF, IF - iF);
          FF.readPixels(iF, Math.floor(uF / IF), bF, 1, zF.i.RGBA_INTEGER, zF.i.UNSIGNED_INT, AF.subarray(4 * cF, 4 * (cF + bF))), cF += bF
        }
      } finally {
        FF.bindFramebuffer(zF.i.READ_FRAMEBUFFER, uF), FF.deleteFramebuffer(iF)
      }
      return AF
    }

    function dF(FF, cF, IF) {
      let KF = 0,
        sF = 0;
      for (let bF = 0; bF < cF.bytes.length; bF += zF.l) {
        KF++;
        const FF = Math.min(bF + zF.l, cF.bytes.length);
        QF(cF.bytes.subarray(bF, FF)) !== QF(IF.subarray(bF, FF)) && sF++
      }
      const AF = `${FF} ${cF.bytes.length} B cpu ${QF(cF.bytes).toString(16)} gpu ${QF(IF).toString(16)}, ${sF}/${KF} blocks differ${cF.missed?`, ${cF.missed} GPU-side writes uncopied`:""}`;
      if (0 === sF) return AF;
      const {
        count: uF,
        offsets: iF
      } = function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const KF = Math.min(FF.length, cF.length);
        let sF = Math.abs(FF.length - cF.length);
        const AF = [];
        for (let uF = 0; uF < KF; uF++) FF[uF] !== cF[uF] && (sF++, AF.length < IF && AF.push(uF));
        return {
          count: sF,
          offsets: AF
        }
      }(cF.bytes, IF);
      return tF([`${AF}: ${uF} bytes differ`, ...iF.map((FF => `  +${FF}: cpu ${YF(cF.bytes,FF)} | gpu ${YF(IF,FF)}`))].join("\n")), `${AF}: ${uF} bytes differ, first at ${iF.join(", ")} (context in the saved file)`
    }

    function XF(FF) {
      if (0 === FF.vertices.length) return void VF(`decode probe (${FF.reason}): no terrain draw probed (${FF.draws.length} seen)`);
      const cF = function(FF) {
          const cF = new Map;
          for (const KF of FF) {
            const FF = cF.get(KF.group);
            FF ? FF.push(KF) : cF.set(KF.group, [KF])
          }
          const IF = {
            vertices: FF.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [KF, sF] of cF) {
            const FF = new Map,
              cF = sF.map((cF => {
                const IF = rF(cF.record, cF.slot),
                  KF = [cF.gpu[0] - IF[0], cF.gpu[1] - IF[1], cF.gpu[2] - IF[2]],
                  sF = KF.map((FF => Math.round(64 * FF))).join(","),
                  AF = FF.get(sF);
                return AF ? AF.count++ : FF.set(sF, {
                  count: 1,
                  offset: KF
                }), IF
              }));
            let AF = [0, 0, 0],
              uF = 0;
            for (const IF of FF.values()) IF.count > uF && (uF = IF.count, AF = IF.offset);
            IF.translations.set(KF, AF), sF.forEach(((FF, KF) => {
              var sF;
              const uF = [cF[KF][0] + AF[0], cF[KF][1] + AF[1], cF[KF][2] + AF[2]];
              if (uF.every(((cF, IF) => {
                  return KF = FF.gpu[IF], sF = cF, Math.abs(KF - sF) <= Math.max(.001, 1e-6 * Math.abs(sF));
                  var KF, sF
                }))) return;
              IF.mismatches++, IF.byDirection[iF(FF.record[2])]++, IF.byDiagonal[bF(FF.record[2])]++;
              const oF = GF(FF.record);
              IF.byBand[oF] = (null !== (sF = IF.byBand[oF]) && void 0 !== sF ? sF : 0) + 1, IF.first.length < kF && IF.first.push({
                ...FF,
                expected: uF
              })
            }))
          }
          return IF
        }(FF.vertices),
        IF = cF.byDirection.map(((FF, cF) => FF ? `${uF[cF]} ${FF}` : "")).filter(Boolean).join(" "),
        KF = Object.entries(cF.byBand).map((FF => {
          let [cF, IF] = FF;
          return `${cF}: ${IF}`
        })).join(" ");
      if (VF(`decode probe (${FF.reason}): ${cF.mismatches}/${cF.vertices} vertices differ from the CPU decode over ${FF.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (cF.mismatches ? ` by direction [${IF}] diagonal [0: ${cF.byDiagonal[0]} 1: ${cF.byDiagonal[1]}] extent [${KF}]` : "")), FF.fed.records > 0 || FF.fed.failed > 0) {
        VF(`decode probe input: ${FF.fed.differing}/${FF.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (FF.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (FF.fed.failed ? `; the feed failed on ${FF.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const cF of FF.fed.first) VF(`  ${cF}`)
      }
      for (const sF of cF.first) {
        const [FF, cF, IF] = sF.record;
        VF(`  mismatch part ${sF.group} r0 ${FF.toString(16)} r1 ${cF.toString(16)} r2 ${IF.toString(16)} slot ${sF.slot} (${uF[iF(IF)]}): expected ${sF.expected.map(lF).join(",")} gpu ${sF.gpu.map(lF).join(",")}`)
      }
      tF(`decode probe translations: ${[...cF.translations].map((FF=>{let[cF,IF]=FF;return`${cF}: ${IF.map(lF).join(",")}`})).join("; ")}`)
    }

    function yF(FF) {
      return FF.toString(16)
    }

    function lF(FF) {
      return Number.isInteger(FF) ? String(FF) : FF.toFixed(3)
    }

    function HF(FF) {
      return null !== zF.I.pendingCheck ? Promise.resolve() : new Promise((cF => {
        let IF = !1;
        const KF = {
          reason: FF,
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
        zF.I.pendingCheck = KF;
        const sF = () => {
            zF.I.pendingCheck = null;
            try {
              ! function(FF) {
                VF(`draw ranges (${FF.reason}): ${FF.terrainDraws} terrain draws in the frame, the first ${FF.draws.length} here`);
                for (const cF of FF.draws) {
                  const FF = cF.xB.slice(0, 8).map((FF => {
                      let [cF, IF] = FF;
                      return `${cF}+${IF}`
                    })).join(" "),
                    IF = cF.xB.length > 8 ? ` (+${cF.xB.length-8} ranges)` : "";
                  VF(`  ${(0,zF.Q)(cF.program)} ${cF.program.terrain} ${cF.call} ${FF}${IF} x${cF.instances}${cF.group>=0?` part ${cF.group} chunk ${cF.chunk}`:""} | ${cF.attributes.join(" | ")}`)
                }
              }(KF), XF(KF);
              KF.draws.some((FF => "undefined" !== typeof WebGL2RenderingContext && FF.gl instanceof WebGL2RenderingContext)) || 0 === KF.draws.length ? function(FF) {
                const cF = [],
                  IF = new Map;
                for (const KF of FF)
                  if ("undefined" !== typeof WebGL2RenderingContext && KF.gl instanceof WebGL2RenderingContext)
                    for (const FF of KF.pages) IF.set("buf" === FF.kind ? FF.buffer : FF.texture, {
                      page: FF,
                      gl: KF.gl
                    });
                for (const [KF, {
                    page: sF,
                    gl: AF
                  }] of IF) {
                  const FF = zF.S.get(KF);
                  if (!FF) {
                    cF.push(`${sF.kind}#${(0,zF.L)(KF)}: no CPU copy (${zF.I.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === sF.kind) {
                    cF.push(dF(`buf#${FF.id}`, FF, CF(AF, sF.buffer, 0, FF.bytes.length)));
                    continue
                  }
                  const IF = TF(AF, sF.texture, FF.width, 0, FF.width * FF.height),
                    uF = 16 === FF.texelBytes ? new Uint8Array(IF.buffer) : new Uint8Array(new Uint16Array(IF).buffer);
                  cF.push(dF(`tex#${FF.id} (${16===FF.texelBytes?"records":"light"})`, FF, uF))
                }
                for (const KF of cF) VF(`page readback ${KF}`)
              }(KF.draws) : VF("page readback: none on WebGL1 (no buffer readback)")
            } catch (FF) {
              VF(`check failed: ${String(FF)}`)
            }
            cF()
          },
          AF = () => {
            if (KF.draws.length > 0 && !IF) return IF = !0, void setTimeout(sF, 0);
            IF || requestAnimationFrame(AF)
          };
        requestAnimationFrame(AF), setTimeout((() => {
          IF || (IF = !0, sF())
        }), 5e3)
      }))
    }
    var OF = IF(6359);
    let UF = !1;
    const hF = new WeakMap,
      mF = new WeakMap,
      nF = new WeakMap,
      ZF = {
        gl: 0,
        lost: 0
      };
    let jF = {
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
      NF = {
        buffer: 0,
        texture: 0
      },
      wF = 0;

    function EF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (FF instanceof ArrayBuffer) return new Uint8Array(FF, cF, IF || void 0);
      if (!ArrayBuffer.isView(FF)) return null;
      const KF = "BYTES_PER_ELEMENT" in FF ? FF.BYTES_PER_ELEMENT : 1,
        sF = FF.byteOffset + cF * KF,
        AF = IF ? IF * KF : FF.byteLength - cF * KF;
      return new Uint8Array(FF.buffer, sF, Math.max(0, AF))
    }

    function gF(FF, cF) {
      const IF = function(FF) {
        switch (FF) {
          case zF.i.ARRAY_BUFFER:
            return zF.i.ARRAY_BUFFER_BINDING;
          case zF.i.ELEMENT_ARRAY_BUFFER:
            return zF.i.ELEMENT_ARRAY_BUFFER_BINDING;
          case zF.i.COPY_READ_BUFFER:
            return zF.i.COPY_READ_BUFFER_BINDING;
          case zF.i.COPY_WRITE_BUFFER:
            return zF.i.COPY_WRITE_BUFFER_BINDING;
          case zF.i.UNIFORM_BUFFER:
            return zF.i.UNIFORM_BUFFER_BINDING;
          case zF.i.PIXEL_UNPACK_BUFFER:
            return zF.i.PIXEL_UNPACK_BUFFER_BINDING;
          case zF.i.TRANSFORM_FEEDBACK_BUFFER:
            return zF.i.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(cF);
      return IF ? FF.getParameter(IF) : null
    }

    function WF(FF) {
      const cF = zF.S.get(FF);
      cF && (zF.I.shadowBytes -= cF.bytes.length, zF.S.delete(FF))
    }

    function vF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      WF(FF), zF.I.shadowBytes + cF > zF.E ? zF.I.uncopied++ : (zF.I.shadowBytes += cF, zF.S.set(FF, {
        id: (0, zF.L)(FF),
        bytes: new Uint8Array(cF),
        width: IF,
        height: KF,
        texelBytes: sF,
        missed: 0
      }))
    }

    function Fc(FF, cF) {
      for (const IF of ["deleteBuffer", "deleteTexture"])(0, OF.i)(FF, IF, (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return IF[0] && WF(IF[0]), (0, OF.g)(FF, this, IF)
      }));
      (0, OF.i)(FF, "shaderSource", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return IF[0] && "string" === typeof IF[1] && hF.set(IF[0], IF[1]), (0, OF.g)(FF, this, IF)
      })), (0, OF.i)(FF, "attachShader", (FF => function() {
        for (var cF, IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        const AF = KF[0],
          uF = null !== (cF = mF.get(AF)) && void 0 !== cF ? cF : [];
        return uF.push(KF[1]), mF.set(AF, uF), (0, OF.g)(FF, this, KF)
      })), (0, OF.i)(FF, "linkProgram", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = (0, OF.g)(FF, this, IF);
        return zF.I.inProbe || function(FF, cF) {
          var IF, KF, sF;
          "undefined" !== typeof HTMLCanvasElement && FF.canvas instanceof HTMLCanvasElement && function(FF) {
            if (uc.has(FF)) return;
            uc.add(FF);
            for (const cF of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) FF.addEventListener(cF, (FF => {
              ZF.lost < OF.d && (ZF.lost++, VF(`${cF}${"statusMessage"in FF?`: ${String(FF.statusMessage)}`:""}`))
            }))
          }(FF.canvas);
          zF.I.context ??= FF;
          const AF = null !== (IF = mF.get(cF)) && void 0 !== IF ? IF : [];
          let uF = "",
            iF = "";
          for (const rF of AF) {
            var bF;
            const FF = null !== (bF = hF.get(rF)) && void 0 !== bF ? bF : "";
            /\bgl_Position\b/.test(FF) ? uF = FF : iF = FF
          }
          const oF = {
            id: (0, zF.L)(cF),
            name: null !== (KF = null === (sF = zF.A.exec(uF)) || void 0 === sF ? void 0 : sF[1]) && void 0 !== KF ? KF : null,
            gl: FF,
            vertex: uF,
            fragment: iF,
            terrain: Ic(uF),
            checked: !1,
            firstDraw: !1
          };
          if (nF.set(cF, oF), zF.M.push([cF, oF]), null !== oF.terrain) {
            const cF = AF.map((cF => {
              var IF;
              return null !== (IF = FF.getShaderInfoLog(cF)) && void 0 !== IF ? IF : ""
            })).filter((FF => "" !== FF.trim()));
            cF.length > 0 && tF(`program ${(0,zF.Q)(oF)} (${oF.terrain}) shader logs:\n${RF(cF.join("\n"))}`)
          }
        }(this, IF[0]), sF
      })), (0, OF.i)(FF, "bufferData", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = (0, OF.g)(FF, this, IF);
        if (!zF.I.inProbe) {
          const FF = gF(this, IF[0]);
          if (FF) {
            var AF, uF, iF;
            const cF = "number" === typeof IF[1] ? null : EF(IF[1], null !== (AF = IF[3]) && void 0 !== AF ? AF : 0, null !== (uF = IF[4]) && void 0 !== uF ? uF : 0);
            var bF;
            if (vF(FF, "number" === typeof IF[1] ? IF[1] : null !== (iF = null === cF || void 0 === cF ? void 0 : cF.length) && void 0 !== iF ? iF : 0), cF) null === (bF = zF.S.get(FF)) || void 0 === bF || bF.bytes.set(cF)
          }
        }
        return sF
      })), (0, OF.i)(FF, "bufferSubData", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = (0, OF.g)(FF, this, IF);
        if (!zF.I.inProbe) {
          var AF, uF;
          const FF = gF(this, IF[0]),
            cF = FF ? zF.S.get(FF) : void 0,
            KF = EF(IF[2], null !== (AF = IF[3]) && void 0 !== AF ? AF : 0, null !== (uF = IF[4]) && void 0 !== uF ? uF : 0);
          if (cF && KF) {
            const FF = IF[1];
            cF.bytes.set(KF.subarray(0, Math.max(0, cF.bytes.length - FF)), FF), cc("buffer", cF, FF, KF.length)
          }
        }
        return sF
      })), cF && ((0, OF.i)(FF, "copyBufferSubData", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = (0, OF.g)(FF, this, IF);
        if (!zF.I.inProbe) {
          const [FF, cF, KF, sF, AF] = IF, uF = gF(this, FF), iF = gF(this, cF), bF = uF ? zF.S.get(uF) : void 0, oF = iF ? zF.S.get(iF) : void 0;
          oF && (bF ? oF.bytes.set(bF.bytes.slice(KF, KF + AF), sF) : oF.missed++)
        }
        return sF
      })), (0, OF.i)(FF, "texStorage2D", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = (0, OF.g)(FF, this, IF),
          [, , AF, uF, iF] = IF;
        if (!zF.I.inProbe && (AF === zF.i.RGBA32UI || AF === zF.i.RGBA16UI)) {
          const FF = this.getParameter(zF.i.TEXTURE_BINDING_2D),
            cF = AF === zF.i.RGBA32UI ? 16 : 8;
          FF && (zF.H.set(FF, cF), vF(FF, uF * iF * cF, uF, iF, cF))
        }
        return sF
      })), (0, OF.i)(FF, "texSubImage2D", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = (0, OF.g)(FF, this, IF);
        return !zF.I.inProbe && IF.length >= 9 && IF[0] === zF.i.TEXTURE_2D && 0 === IF[1] && function(FF, cF) {
          var IF;
          const KF = FF.getParameter(zF.i.TEXTURE_BINDING_2D),
            sF = KF ? zF.S.get(KF) : void 0;
          if (!sF) return;
          const [, , AF, uF, iF, bF] = cF;
          let oF = EF(cF[8], null !== (IF = cF[9]) && void 0 !== IF ? IF : 0);
          if (null === oF && "number" === typeof cF[8]) {
            const IF = gF(FF, zF.i.PIXEL_UNPACK_BUFFER),
              KF = IF ? zF.S.get(IF) : void 0;
            oF = KF ? KF.bytes.subarray(cF[8]) : null
          }
          if (null === oF) return void sF.missed++;
          const rF = FF.getParameter(zF.i.UNPACK_ROW_LENGTH) || iF,
            GF = FF.getParameter(zF.i.UNPACK_SKIP_ROWS),
            kF = FF.getParameter(zF.i.UNPACK_SKIP_PIXELS),
            QF = sF.texelBytes;
          for (let YF = 0; YF < bF; YF++) {
            const FF = ((GF + YF) * rF + kF) * QF,
              cF = ((uF + YF) * sF.width + AF) * QF;
            sF.bytes.set(oF.subarray(FF, FF + iF * QF), cF)
          }
          cc("texture", sF, (uF * sF.width + AF) * QF, iF * bF * QF)
        }(this, IF), sF
      })), (0, OF.i)(FF, "copyTexSubImage2D", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = IF[0] === zF.i.TEXTURE_2D ? this.getParameter(zF.i.TEXTURE_BINDING_2D) : null,
          AF = sF ? zF.S.get(sF) : void 0;
        return AF && AF.missed++, (0, OF.g)(FF, this, IF)
      })));
      for (const IF of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, OF.i)(FF, IF, (FF => function() {
        for (var cF = arguments.length, KF = new Array(cF), sF = 0; sF < cF; sF++) KF[sF] = arguments[sF];
        const AF = (0, OF.g)(FF, this, KF);
        return zF.I.inProbe || sc(this, IF, KF), AF
      }));
      (0, OF.i)(FF, "getExtension", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        const sF = (0, OF.g)(FF, this, IF);
        return sF && "object" === typeof sF && function(FF, cF, IF) {
          const KF = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(cF in KF) || IF.bloxdRenderDebug) return;
          IF.bloxdRenderDebug = !0;
          for (const sF of KF[cF]) {
            const cF = IF[sF];
            "function" === typeof cF && (IF[sF] = function() {
              for (var KF = arguments.length, AF = new Array(KF), uF = 0; uF < KF; uF++) AF[uF] = arguments[uF];
              const iF = (0, OF.g)(cF, IF, AF);
              return zF.I.inProbe || sc(FF, sF, AF), iF
            })
          }
        }(this, IF[0], sF), sF
      }))
    }

    function cc(FF, cF, IF, KF) {
      NF[FF] += KF, wF < 32 && cF.bytes.length >= 1 << 20 && (wF++, tF(`upload ${FF} #${cF.id} +${IF} ${KF} B`))
    }

    function Ic(FF) {
      if (!FF.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(FF) || /in uvec3 _p2vs_location0\b/.test(FF) ? "inst" : "tex"
    }

    function Kc(FF, cF, IF) {
      var KF;
      if (IF.checked) return;
      IF.checked = !0;
      const sF = FF.getProgramParameter(cF, zF.i.LINK_STATUS),
        AF = (null !== (KF = FF.getProgramInfoLog(cF)) && void 0 !== KF ? KF : "").trim();
      var uF;
      null === IF.terrain && sF || (VF(`program ${(0,zF.Q)(IF)} ${null!==(uF=IF.terrain)&&void 0!==uF?uF:"other"} link ${sF?"ok":"FAILED"}${AF?`: ${RF(AF,300)}`:""}`), AF && tF(`program ${(0,zF.Q)(IF)} link log:\n${RF(AF)}`))
    }

    function sc(FF, cF, IF) {
      var KF;
      const sF = FF.getParameter(zF.i.CURRENT_PROGRAM),
        AF = sF ? nF.get(sF) : void 0;
      if (!sF || !AF) return;
      const uF = null !== (KF = AF.terrain) && void 0 !== KF ? KF : "other",
        {
          xB: iF,
          instances: bF
        } = function(FF, cF) {
          switch (FF) {
            case "drawArrays":
              return {
                xB: [
                  [cF[1], cF[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                xB: [
                  [cF[1], cF[2]]
                ], instances: cF[3]
              };
            case "drawElements":
              return {
                xB: [
                  [0, cF[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                xB: [
                  [0, cF[1]]
                ], instances: cF[4]
              };
            case "multiDrawArraysWEBGL": {
              const FF = cF[1],
                IF = cF[3],
                KF = cF[2],
                sF = cF[4],
                AF = [];
              for (let uF = 0; uF < cF[5]; uF++) AF.push([FF[KF + uF], IF[sF + uF]]);
              return {
                xB: AF,
                instances: 1
              }
            }
            default:
              return {
                xB: [], instances: 0
              }
          }
        }(cF, IF),
        oF = "inst" === AF.terrain ? bF : iF.reduce(((FF, cF) => {
          let [, IF] = cF;
          return FF + IF
        }), 0) / 6;
      if (jF[uF].draws++, jF[uF].faces += oF, null === AF.terrain) return;
      if (zF.I.context = FF, !AF.firstDraw) {
        AF.firstDraw = !0, Kc(FF, sF, AF), Ac || (Ac = !0, VF(function(FF) {
          var cF;
          const IF = FF.getParameter(zF.i.DEPTH_FUNC),
            KF = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let sF = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in FF && FF.getParameter(zF.i.DRAW_FRAMEBUFFER_BINDING)) {
            const cF = FF;
            sF = cF.getFramebufferAttachmentParameter(zF.i.DRAW_FRAMEBUFFER, zF.i.DEPTH_ATTACHMENT, zF.i.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(cF.getFramebufferAttachmentParameter(zF.i.DRAW_FRAMEBUFFER,zF.i.DEPTH_ATTACHMENT,zF.i.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(cF.getFramebufferAttachmentParameter(zF.i.DRAW_FRAMEBUFFER,zF.i.DEPTH_ATTACHMENT,zF.i.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const AF = FF.getParameter(zF.i.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(cF=KF[IF])&&void 0!==cF?cF:`0x${IF.toString(16)}`} clear ${AF}${516===IF||518===IF?" (reverse-Z)":""}, samples ${String(FF.getParameter(zF.i.SAMPLES))}, ${sF}`
        }(FF)));
        const IF = FF.getError();
        IF !== zF.i.NO_ERROR && ZF.gl < OF.d && (ZF.gl++, VF(`GL error 0x${IF.toString(16)} after program ${(0,zF.Q)(AF)}'s first terrain draw (${cF})`))
      }
      const rF = zF.I.pendingCheck;
      null !== rF && (rF.terrainDraws++, rF.draws.length < OF.f && pF(FF, sF, AF, cF, iF, bF))
    }
    let Ac = !1;
    const uc = new WeakSet;
    var ic = IF(5839),
      bc = IF(6368);
    const oc = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let rc = !1;
    const Gc = new WeakSet,
      kc = new WeakMap,
      Qc = new WeakMap,
      Yc = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let zc = 0,
      Bc = !1,
      Jc = null,
      Sc = {
        draws: 0,
        faces: 0
      };

    function Vc(FF) {
      const cF = globalThis[FF];
      return null === cF || void 0 === cF ? void 0 : cF.prototype
    }

    function tc(FF) {
      return FF && "function" === typeof FF[Symbol.iterator] ? [...FF].sort().join(" ") : ""
    }

    function Rc(FF, cF) {
      const IF = null !== FF && void 0 !== FF ? FF : {},
        KF = null !== cF && void 0 !== cF ? cF : Object.keys(Object.getPrototypeOf(IF)).concat(Object.keys(IF));
      return [...new Set(KF)].filter((FF => "number" === typeof IF[FF])).map((FF => `${FF} ${String(IF[FF])}`)).join(", ")
    }

    function pc(FF, cF) {
      var IF;
      const KF = null !== (IF = cF.vertex) && void 0 !== IF ? IF : {};
      if (KF.module && Gc.has(KF.module)) {
        var sF;
        const IF = String(null !== (sF = KF.entryPoint) && void 0 !== sF ? sF : "");
        if (IF.startsWith("vs_packed") && kc.set(FF, IF), !Bc) {
          var AF, uF, iF, bF, oF;
          Bc = !0;
          const FF = null !== (AF = cF.depthStencil) && void 0 !== AF ? AF : {},
            KF = null !== (uF = cF.multisample) && void 0 !== uF ? uF : {},
            sF = String(null !== (iF = FF.depthCompare) && void 0 !== iF ? iF : "");
          VF(`WebGPU terrain pipeline ${IF}: depth ${String(null!==(bF=FF.format)&&void 0!==bF?bF:"none")} ${sF}${sF.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(oF=KF.count)&&void 0!==oF?oF:1)}`)
        }
      }
    }

    function fc(FF) {
      (0, OF.i)(FF, "setPipeline", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return Qc.set(this, IF[0]), (0, OF.g)(FF, this, IF)
      }));
      for (const cF of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, OF.i)(FF, cF, (FF => function() {
        const IF = Qc.get(this),
          KF = IF ? kc.get(IF) : void 0;
        for (var sF = arguments.length, AF = new Array(sF), uF = 0; uF < sF; uF++) AF[uF] = arguments[uF];
        return void 0 !== KF && Mc(cF, KF, AF), (0, OF.g)(FF, this, AF)
      }))
    }

    function Mc(FF, cF, IF) {
      var KF;
      (Sc.draws++, "draw" === FF || "drawIndexed" === FF) && (Sc.faces += IF[0] * (null !== (KF = IF[1]) && void 0 !== KF ? KF : 1) / 6);
      if (null !== Jc && Jc.length < OF.f) {
        const KF = ("draw" === FF ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === FF ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((cF, KF) => {
          const sF = FF.endsWith("Indirect") ? IF[1] : IF[KF];
          return `${cF} ${String(null!==sF&&void 0!==sF?sF:"instances"===cF?1:0)}`
        }));
        Jc.push(`  ${cF} ${FF} ${KF.join(" ")}`)
      }
    }

    function ec() {
      if (rc || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      rc = !0, (0, OF.i)(Vc("GPU"), "requestAdapter", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return (0, OF.g)(FF, this, IF).then((FF => {
          var cF;
          FF ? function(FF) {
            var cF;
            const IF = null !== (cF = FF.info) && void 0 !== cF ? cF : {};
            VF(`WebGPU adapter ${["vendor","architecture","device","description"].map((FF=>{var cF;return`${FF} "${String(null!==(cF=IF[FF])&&void 0!==cF?cF:"")}"`})).join(" ")}${FF.isFallbackAdapter?" (fallback)":""}`), VF(`WebGPU adapter features ${tc(FF.features)}`), VF(`WebGPU adapter limits ${Rc(FF.limits,oc)}`), tF(`WebGPU adapter all limits ${Rc(FF.limits,null)}`)
          }(FF) : VF(`WebGPU requestAdapter(${JSON.stringify(null!==(cF=IF[0])&&void 0!==cF?cF:{})}) gave none`);
          return FF
        }))
      })), (0, OF.i)(Vc("GPUAdapter"), "requestDevice", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return (0, OF.g)(FF, this, IF).then((FF => (function(FF) {
          VF(`WebGPU device features ${tc(FF.features)}`), VF(`WebGPU device limits ${Rc(FF.limits,oc)}`), FF.addEventListener("uncapturederror", (FF => {
            if (Yc.uncaptured < OF.d) {
              var cF, IF, KF;
              Yc.uncaptured++;
              const sF = FF.error;
              VF(`WebGPU uncaptured ${null!==(cF=null===sF||void 0===sF||null===(IF=sF.constructor)||void 0===IF?void 0:IF.name)&&void 0!==cF?cF:"error"}: ${RF(String(null!==(KF=null===sF||void 0===sF?void 0:sF.message)&&void 0!==KF?KF:""),600)}`)
            }
          }));
          const cF = FF.lost;
          null === cF || void 0 === cF || cF.then((FF => {
            var cF;
            VF(`WebGPU device lost (${String(FF.reason)}): ${RF(String(null!==(cF=FF.message)&&void 0!==cF?cF:""),600)}`)
          }))
        }(FF), FF)), (FF => {
          throw VF(`WebGPU requestDevice failed: ${String(FF)}`), FF
        }))
      }));
      const FF = Vc("GPUDevice");
      (0, OF.i)(FF, "createShaderModule", (FF => function() {
        for (var cF, IF, KF = arguments.length, sF = new Array(KF), AF = 0; AF < KF; AF++) sF[AF] = arguments[AF];
        const uF = (0, OF.g)(FF, this, sF);
        return function(FF, cF) {
          const IF = cF.includes("decodeQuad");
          IF && Gc.add(FF);
          const KF = FF.getCompilationInfo;
          null === KF || void 0 === KF || KF.call(FF).then((FF => {
            if (0 === FF.messages.length && !IF) return;
            const cF = {};
            for (const IF of FF.messages) {
              var KF;
              cF[String(IF.type)] = (null !== (KF = cF[String(IF.type)]) && void 0 !== KF ? KF : 0) + 1
            }
            const sF = FF.messages.map((FF => `${String(FF.type)} ${String(FF.lineNum)}:${String(FF.linePos)} ${String(FF.message)}`)).join("\n");
            Yc.compile < OF.d && (Yc.compile++, VF(`WebGPU ${IF?"terrain ":""}shader module compiled: ${JSON.stringify(cF)}${sF?` first: ${RF(sF.split("\n")[0],300)}`:""}`)), sF && tF(`WebGPU shader module messages:\n${RF(sF)}`)
          }))
        }(uF, String(null !== (cF = (null !== (IF = sF[0]) && void 0 !== IF ? IF : {}).code) && void 0 !== cF ? cF : "")), uF
      })), (0, OF.i)(FF, "createRenderPipeline", (FF => function() {
        for (var cF, IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        const AF = (0, OF.g)(FF, this, KF);
        return pc(AF, null !== (cF = KF[0]) && void 0 !== cF ? cF : {}), AF
      })), (0, OF.i)(FF, "createRenderPipelineAsync", (FF => function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return (0, OF.g)(FF, this, IF).then((FF => {
          var cF;
          return pc(FF, null !== (cF = IF[0]) && void 0 !== cF ? cF : {}), FF
        }), (FF => {
          var cF;
          throw function(FF, cF) {
            var IF, KF, sF;
            if (Yc.rejected >= OF.d) return;
            Yc.rejected++;
            const {
              reason: AF,
              message: uF
            } = null !== cF && void 0 !== cF ? cF : {}, iF = String(null !== (IF = (null !== (KF = FF.vertex) && void 0 !== KF ? KF : {}).entryPoint) && void 0 !== IF ? IF : "");
            VF(`WebGPU pipeline "${String(null!==(sF=FF.label)&&void 0!==sF?sF:"")}" ${iF} rejected (${String(null!==AF&&void 0!==AF?AF:"no reason")}): ${RF(String(null!==uF&&void 0!==uF?uF:cF),600)}`)
          }(null !== (cF = IF[0]) && void 0 !== cF ? cF : {}, FF), FF
        }))
      })), (0, OF.i)(Vc("GPUCanvasContext"), "configure", (FF => function() {
        for (var cF, IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
        const AF = null !== (cF = KF[0]) && void 0 !== cF ? cF : {};
        var uF, iF;
        zc++ < 3 && VF(`WebGPU canvas ${String(AF.format)} ${String(null!==(uF=AF.colorSpace)&&void 0!==uF?uF:"srgb")} alpha ${String(null!==(iF=AF.alphaMode)&&void 0!==iF?iF:"opaque")}`);
        return (0, OF.g)(FF, this, KF)
      })), fc(Vc("GPURenderPassEncoder")), fc(Vc("GPURenderBundleEncoder"))
    }
    const Dc = 1e4,
      Lc = 6e4,
      Cc = 5e3,
      xc = 3e3,
      ac = 100;
    let qc = null,
      Pc = !1,
      Tc = {
        ...ic.c
      },
      dc = !1,
      Xc = null,
      yc = 0,
      lc = () => {};
    const Hc = new Promise((FF => {
      lc = FF
    }));

    function Oc() {
      var FF;
      Pc || (Pc = !0, Tc = Object.assign(window.bloxdRenderDebug ??= {
        ...ic.c
      }, {
        faceCull: "0" === (0, AF.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (FF = (0, AF.k)("adrenoProbe")) && void 0 !== FF ? FF : ""
      }), VF("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), UF || "undefined" === typeof window || (UF = !0, "undefined" !== typeof WebGL2RenderingContext && Fc(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Fc(WebGLRenderingContext.prototype, !1)), ec(), (0, AF.c)("renderProbe", (() => {
        jc("console")
      })), nc(), setInterval(wc, Cc))
    }

    function Uc(FF) {
      var cF, IF;
      Oc(), qc = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== cF ? cF : null;
      const KF = `, renderer param ${null!==(IF=(0,AF.k)("renderer"))&&void 0!==IF?IF:"none"}, faceCull ${"0"===Tc.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Tc.adrenoProbe||"none"}`;
      VF(`${(0,bc.d)(FF)}${null===FF?"":KF}`)
    }

    function hc() {
      const FF = performance.now(),
        cF = mc(Hc, Dc, Lc).then((cF => jc(`${Math.round((performance.now()-FF)/1e3)} s after playable${cF?"":", no terrain drawn yet"}`)));
      (0, sF.e)(VF, (async () => {
        await cF, await Xc
      }))
    }
    async function mc(FF, cF, IF) {
      const sF = (0, KF.e)(IF).then((() => !1));
      return await (0, KF.e)(cF), Promise.race([FF.then((() => !0)), sF])
    }

    function nc() {
      requestAnimationFrame((() => {
        yc++, nc()
      }))
    }

    function Zc() {
      var FF, cF, IF;
      if (dc) return;
      (dc = !0, VF(`renderer caps ${null!==(FF=Tc.caps)&&void 0!==FF?FF:"(not noted)"}; terrain fetch ${null!==(cF=Tc.fetch)&&void 0!==cF?cF:"(not noted)"}`), Tc.adrenoProbe) && VF(`adrenoProbe ${Tc.adrenoProbe} asked; in force (storage fetch only): ${null!==(IF=Tc.probe)&&void 0!==IF?IF:"(not noted)"}`);
      const KF = zF.I.context;
      if (KF) {
        for (const FF of function(FF) {
            var cF;
            const IF = [],
              KF = FF.getExtension("WEBGL_debug_renderer_info"),
              sF = KF ? FF.getParameter(KF.UNMASKED_VENDOR_WEBGL) : "(masked)",
              AF = KF ? FF.getParameter(KF.UNMASKED_RENDERER_WEBGL) : "(masked)";
            IF.push(`GL ${String(FF.getParameter(FF.VERSION))} | ${String(FF.getParameter(FF.SHADING_LANGUAGE_VERSION))} | ${String(FF.getParameter(FF.VENDOR))} / ${String(FF.getParameter(FF.RENDERER))}`), IF.push(`GL unmasked ${sF} / ${AF}`);
            const uF = [
              ["MAX_TEXTURE_SIZE", FF.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", FF.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", FF.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", FF.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", FF.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", FF.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", FF.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in FF && uF.push(["MAX_UNIFORM_BLOCK_SIZE", FF.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", FF.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", FF.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", FF.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), IF.push(`GL limits ${uF.map((cF=>{let[IF,KF]=cF;return`${IF} ${String(FF.getParameter(KF))}`})).join(", ")}`);
            const iF = (cF, IF) => {
              const KF = FF.getShaderPrecisionFormat(cF, FF.HIGH_FLOAT),
                sF = FF.getShaderPrecisionFormat(cF, FF.HIGH_INT);
              return `${IF} highp float ${KF?`${KF.rangeMin}/${KF.rangeMax}/${KF.precision}`:"?"} int ${sF?`${sF.rangeMin}/${sF.rangeMax}/${sF.precision}`:"?"}`
            };
            IF.push(`GL precision ${iF(FF.VERTEX_SHADER,"VS")}, ${iF(FF.FRAGMENT_SHADER,"FS")}`);
            const bF = FF.getContextAttributes();
            return IF.push(`GL context ${JSON.stringify(bF)} drawingBuffer ${FF.drawingBufferWidth}x${FF.drawingBufferHeight}${"drawingBufferFormat"in FF?` format 0x${Number(FF.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in FF?` ${String(FF.drawingBufferColorSpace)}`:""}`), IF.push(`GL extensions ${(null!==(cF=FF.getSupportedExtensions())&&void 0!==cF?cF:[]).join(" ")}`), IF
          }(KF)) VF(FF);
        ! function() {
          if (!zF.I.context) return;
          let FF = 0,
            cF = 0;
          for (const [IF, KF] of zF.M) !KF.gl.isContextLost() && KF.gl.isProgram(IF) && (cF++, Kc(KF.gl, IF, KF), null !== KF.terrain && FF++);
          VF(`programs: ${cF} live of ${zF.M.length} linked, ${FF} packed terrain; CPU page copies ${Math.round(zF.I.shadowBytes/1048576)} MiB (${zF.I.uncopied} over budget)`)
        }()
      }
    }

    function jc(FF) {
      return Xc ??= async function(FF) {
        Zc(), "webgpu" === qc ? (Nc(), "1" === Tc.slotCheck && VF("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Tc.slotCheck = "1", await
          function(FF) {
            if (null !== Jc) return Promise.resolve();
            const cF = [];
            return Jc = cF, new Promise((IF => {
              setTimeout((() => {
                Jc = null, VF(`WebGPU draw ranges (${FF}): ${cF.length} terrain draws recorded in a second (first ${OF.f}; bundles replay without new ones)`);
                for (const FF of cF) VF(FF);
                IF()
              }), 1e3)
            }))
          }(FF), await async function() {
            if (await (0, ic.i)(Tc, "slotCheck", ["1"], xc, ac), "1" === Tc.slotCheck) return void VF(`slot check: no answer in ${xc} ms (only the storage fetch has one; a later answer logs on its own)`);
            Nc()
          }()) : await HF(FF);
        VF(`check (${FF}) done: bloxdDebug.save() downloads it all`)
      }(FF).catch((cF => {
        VF(`check (${FF}) failed: ${String(cF)}`)
      })).finally((() => {
        Xc = null
      })), Xc
    }

    function Nc() {
      void 0 !== Tc.slotCheck && "1" !== Tc.slotCheck && (VF(Tc.slotCheck), delete Tc.slotCheck)
    }

    function wc() {
      const FF = FF => yc ? (FF / yc).toFixed(1) : "0",
        cF = function() {
          const FF = Sc;
          return Sc = {
            draws: 0,
            faces: 0
          }, FF
        }(),
        IF = function() {
          const FF = jF;
          return jF = {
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
          }, FF
        }(),
        KF = function() {
          const FF = NF;
          return NF = {
            buffer: 0,
            texture: 0
          }, FF
        }();
      Nc(), ("webgpu" === qc ? cF.draws : IF.inst.draws + IF.tex.draws) > 0 && lc();
      const sF = "webgpu" === qc ? [`terrain ${FF(cF.draws)} draws ${FF(cF.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((FF => IF[FF].draws > 0)).map((cF => `${cF} ${FF(IF[cF].draws)} draws ${FF(IF[cF].faces)} faces a frame`));
      VF(`${yc} frames: ${sF.join(", ")||"no draws"}; uploaded ${Math.round(KF.buffer/1024)} KiB to buffers, ${Math.round(KF.texture/1024)} KiB to data textures`), yc = 0
    }
  },
  6354: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => BF,
      B: () => uF,
      E: () => YF,
      H: () => tF,
      I: () => RF,
      L: () => MF,
      M: () => SF,
      O: () => AF,
      Q: () => JF,
      S: () => VF,
      d: () => bF,
      e: () => oF,
      h: () => rF,
      i: () => KF,
      l: () => zF,
      n: () => iF,
      r: () => GF,
      s: () => kF,
      w: () => sF,
      x: () => QF
    });
    const KF = {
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
        FRAMEBUFFER: 36160,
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
        TEXTURE_CUBE_MAP: 34067,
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
      sF = "_vs2fs_location0";

    function AF(FF) {
      return FF.replace(`\nvec3 ${sF} = vec3(0);\n`, `\nout vec3 ${sF};\n`)
    }
    const uF = 0,
      iF = 4,
      bF = 6,
      oF = [0, 1, 2, 0, 2, 3],
      rF = 2048,
      GF = 4,
      kF = 256,
      QF = 64,
      YF = 268435456,
      zF = 65536,
      BF = /^#version [^\n]*\/\/ program (\S+)$/m;

    function JF(FF) {
      return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
    }
    const SF = [],
      VF = new WeakMap,
      tF = new WeakMap,
      RF = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let pF = 1;
    const fF = new WeakMap;

    function MF(FF) {
      if (null === FF) return 0;
      let cF = fF.get(FF);
      return void 0 === cF && (cF = pF++, fF.set(FF, cF)), cF
    }
  },
  6359: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      f: () => AF,
      g: () => uF,
      i: () => iF
    });
    var KF = IF(6362);
    const sF = 20,
      AF = 24,
      uF = Reflect.apply;

    function iF(FF, cF, IF) {
      if (!FF) return;
      const sF = FF[cF];
      if ("function" === typeof sF) {
        const AF = IF(sF);
        FF[cF] = AF, (0, KF.v)(AF, sF)
      }
    }
  },
  6368: (FF, cF, IF) => {
    function KF(FF) {
      if (null === FF) return "backend: none picked (no renderer build)";
      const cF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none";
      return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${cF}`
    }
    IF.d(cF, {
      d: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);