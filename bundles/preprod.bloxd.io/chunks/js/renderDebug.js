export const id = 60;
export const ids = [60];
export const modules = {
  5912: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => CF
    });
    var HF = pF(20),
      oF = pF(23),
      vF = pF(1433),
      WF = pF(4155);
    const tF = 3e4,
      KF = 1e3;

    function zF() {
      return "visible" === document.visibilityState && "inGame" === HF.e.get("gameState") && (0, vF.o)()
    }

    function CF(FF, jF) {
      (0, WF.u)() || function(FF, jF, pF) {
        let HF = 0;
        const oF = setInterval((() => {
          jF() && (HF += KF, HF >= FF && (clearInterval(oF), pF()))
        }), KF)
      }(tF, zF, (() => {
        jF().then((() => {
          FF(`saved for the player after ${tF/1e3} s of play`), (0, WF.H)(), oF.l.Hq("chat", {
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
  5908: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      installRenderDebug: () => Bj,
      renderDebugPlayable: () => Uj,
      startRenderDebug: () => Aj,
      waitForDraw: () => ej
    });
    var HF = pF(2108),
      oF = pF(5912),
      vF = pF(4155);
    const WF = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function tF(FF) {
      return 7 & FF
    }

    function KF(FF) {
      return FF >>> 11 & 1
    }

    function zF(FF) {
      return [1 + (FF >>> 18 & 63), 1 + (FF >>> 24 & 63)]
    }

    function CF(FF, jF) {
      const [pF, , HF] = FF, oF = tF(HF), vF = function(FF, jF, pF) {
        return jF + (1 === (22 >>> FF & 1) ? 4 - pF : pF) & 3
      }(oF, KF(HF), jF), WF = oF >>> 1, [CF, qF] = zF(pF), gF = 1 === vF || 2 === vF ? CF : 0, iF = vF >= 2 ? qF : 0, lF = [63 & pF, pF >>> 6 & 63, pF >>> 12 & 63];
      return lF[2 === WF ? 0 : 2] += gF, lF[1 === WF ? 0 : 1] += iF, lF[1] += function(FF, jF, pF) {
        const HF = jF >>> 1 !== 1;
        return (HF ? pF >= 2 : 2 === jF) ? -(FF >>> 12 & 15) / 16 : HF ? (FF >>> 24 & 15) / 16 : 0
      }(HF, oF, vF), lF
    }

    function qF(FF) {
      const jF = Math.max(...zF(FF[0]));
      return 1 === jF ? "1" : jF <= 4 ? "2-4" : jF <= 16 ? "5-16" : "17-64"
    }
    const gF = 16;

    function iF(FF) {
      let jF = 2166136261;
      for (let pF = 0; pF < FF.length; pF++) jF = Math.imul(jF ^ FF[pF], 16777619);
      return jF >>> 0
    }

    function lF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const HF = Math.max(0, jF - pF),
        oF = Math.min(FF.length, jF + pF),
        vF = [];
      for (let WF = HF; WF < oF; WF++) {
        const pF = FF[WF].toString(16).padStart(2, "0");
        vF.push(WF === jF ? `[${pF}]` : pF)
      }
      return vF.join(" ")
    }
    var sF = pF(5920);
    class ZF {
      constructor(FF, jF) {
        this.print = FF, this.now = jF, this.shown = 0, this.dz = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Wq = [], this.dropped = 0
      }
      line(FF) {
        const jF = this.now();
        if (jF - this.second >= 1e3 && (this.second = jF, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.dz++, void this.store(FF);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${FF} (the last line here: the rest go to bloxdDebug.save())` : FF)
      }
      keep(FF) {
        this.sections++, this.store(FF)
      }
      store(FF) {
        this.Wq.push(`${new Date(Date.now()).toISOString()} ${FF}`), this.Wq.length > 2e4 && (this.Wq.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.dz} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Wq].join("\n")
      }
    }
    let yF = null;

    function JF() {
      if (null === yF) {
        const FF = new ZF((FF => {
          (0, vF.m)("render", FF)
        }), (() => performance.now()));
        (0, vF.l)("render", (() => FF.dump())), yF = FF
      }
      return yF
    }

    function RF(FF) {
      JF().line(FF)
    }

    function DF(FF) {
      JF().keep(FF)
    }

    function hF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return FF.length <= jF ? FF : `${FF.slice(0,jF)}... (${FF.length-jF} more characters)`
    }

    function bF(FF, jF, pF, HF, oF, vF) {
      const WF = sF.H.pendingCheck;
      if (null === WF) return;
      const tF = "undefined" !== typeof WebGL2RenderingContext && FF instanceof WebGL2RenderingContext,
        KF = {
          gl: FF,
          program: pF,
          call: HF,
          TZ: oF,
          instances: vF,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (WF.draws.push(KF), tF) try {
        const HF = function(FF) {
          const jF = [],
            pF = new Map,
            HF = Math.min(16, FF.getParameter(sF.l.MAX_VERTEX_ATTRIBS));
          for (let oF = 0; oF < HF; oF++) {
            if (!FF.getVertexAttrib(oF, sF.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const HF = FF.getVertexAttrib(oF, sF.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              vF = FF.getVertexAttribOffset(oF, sF.l.VERTEX_ATTRIB_ARRAY_POINTER),
              WF = FF.getVertexAttrib(oF, sF.l.VERTEX_ATTRIB_ARRAY_STRIDE),
              tF = FF.getVertexAttrib(oF, sF.l.VERTEX_ATTRIB_ARRAY_SIZE),
              KF = FF.getVertexAttrib(oF, sF.l.VERTEX_ATTRIB_ARRAY_TYPE),
              zF = "VERTEX_ATTRIB_ARRAY_INTEGER" in FF && FF.getVertexAttrib(oF, sF.l.VERTEX_ATTRIB_ARRAY_INTEGER),
              CF = "VERTEX_ATTRIB_ARRAY_DIVISOR" in FF ? FF.getVertexAttrib(oF, sF.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            pF.set(oF, {
              buffer: HF,
              offset: vF,
              stride: WF
            }), jF.push(`@${oF} buf#${(0,sF.I)(HF)} +${vF} stride ${WF} ${tF}x0x${KF.toString(16)}${zF?" int":""} div ${CF}`)
          }
          return {
            lines: jF,
            byLocation: pF
          }
        }(FF);
        if (KF.attributes = HF.lines, "inst" === pF.terrain) {
          const {
            group: oF,
            chunk: tF
          } = function(FF, jF, pF) {
            const HF = jF.get(sF.d),
              oF = FF.getVertexAttrib(sF.d, sF.l.CURRENT_VERTEX_ATTRIB),
              vF = HF ? `+${HF.offset}` : oF ? Array.from(oF).slice(0, 3).join(",") : "?";
            let WF = pF.groups.get(vF);
            return void 0 === WF && (WF = pF.groups.size, pF.groups.set(vF, WF)), {
              group: WF,
              chunk: vF
            }
          }(FF, HF.byLocation, WF);
          KF.group = oF, KF.chunk = tF;
          for (const FF of [sF.B, sF.r]) {
            var zF;
            const jF = null === (zF = HF.byLocation.get(FF)) || void 0 === zF ? void 0 : zF.buffer;
            jF && KF.pages.push({
              kind: "buf",
              buffer: jF
            })
          }! function(FF, jF, pF, HF, oF, vF, WF) {
            const tF = HF.get(sF.B),
              KF = WF.parts.get(vF);
            if (void 0 === KF && WF.parts.size >= sF.s) return;
            const zF = Math.min(oF, sF.z, sF.u - (null !== KF && void 0 !== KF ? KF : 0));
            if (null === tF || void 0 === tF || !tF.buffer || zF <= 0) return;
            const CF = OF(FF, jF, pF);
            if (!CF) return;
            const qF = tF.stride || 12,
              gF = IF(FF, tF.buffer, tF.offset, (zF - 1) * qF + 12),
              iF = new DataView(gF.buffer),
              lF = function(FF, jF) {
                const pF = function(FF) {
                    const jF = LF.get(FF);
                    if (void 0 !== jF && (null === jF || FF.isProgram(jF))) return jF;
                    sF.H.inProbe = !0;
                    let pF = null;
                    try {
                      pF = YF(FF, MF, TF, "fed", "the record feed")
                    } finally {
                      sF.H.inProbe = !1
                    }
                    return LF.set(FF, pF), pF
                  }(FF),
                  HF = pF ? mF(FF, pF, jF, (() => {
                    FF.drawArraysInstanced(sF.l.POINTS, 0, 1, jF)
                  }), "decode probe input (the record feed)") : null;
                return HF ? new Uint32Array(HF.buffer) : null
              }(FF, zF);
            lF || WF.fed.failed++;
            const ZF = mF(FF, CF, 4 * zF, (() => {
              FF.drawArraysInstanced(sF.l.POINTS, 0, 4, zF)
            }));
            if (!ZF) return;
            WF.parts.set(vF, (null !== KF && void 0 !== KF ? KF : 0) + zF);
            for (let sF = 0; sF < zF; sF++) {
              const FF = sF * qF,
                jF = [iF.getUint32(FF, !0), iF.getUint32(FF + 4, !0), iF.getUint32(FF + 8, !0)],
                pF = lF ? [lF[3 * sF], lF[3 * sF + 1], lF[3 * sF + 2]] : jF;
              lF && (WF.fed.records++, pF.some(((FF, pF) => FF !== jF[pF])) && (WF.fed.differing++, WF.fed.first.length < 8 && WF.fed.first.push(`part ${vF} instance ${sF}: fed ${pF.map(EF).join(" ")} buffer ${jF.map(EF).join(" ")}`)));
              for (let HF = 0; HF < 4; HF++) {
                const FF = 3 * (4 * sF + HF);
                WF.vertices.push({
                  record: pF,
                  slot: HF,
                  group: vF,
                  gpu: [ZF[FF], ZF[FF + 1], ZF[FF + 2]]
                })
              }
            }
          }(FF, jF, pF, HF.byLocation, vF, oF, WF)
        } else {
          const HF = xF(FF, jF, 16),
            vF = xF(FF, jF, 8);
          for (const FF of [HF, vF]) FF && KF.pages.push({
            kind: "tex",
            texture: FF
          });
          HF && function(FF, jF, pF, HF, oF, vF) {
            if (vF.parts.size >= sF.s) return;
            const WF = OF(FF, jF, pF);
            if (!WF) return;
            let tF = 6 * sF.u;
            const KF = [];
            for (const [iF, lF] of oF) {
              const FF = Math.min(lF, tF, Math.max(6, 6 * Math.floor(sF.u / oF.length)));
              FF > 0 && (KF.push([iF, FF]), tF -= FF)
            }
            const zF = KF.reduce(((FF, jF) => {
                let [, pF] = jF;
                return FF + pF
              }), 0),
              CF = mF(FF, WF, zF, (() => {
                for (const [jF, pF] of KF) FF.drawArrays(sF.l.POINTS, jF, pF)
              }));
            if (!CF) return;
            let qF = 0;
            for (const [iF, lF] of KF) {
              const jF = Math.floor(iF / 6),
                pF = Math.floor((iF + lF - 1) / 6) - jF + 1,
                oF = fF(FF, HF, sF.i, jF, pF);
              for (let FF = iF; FF < iF + lF; FF++, qF++) {
                var gF;
                const pF = 4 * (Math.floor(FF / 6) - jF),
                  HF = [oF[pF], oF[pF + 1], oF[pF + 2]];
                vF.parts.set(oF[pF + 3], (null !== (gF = vF.parts.get(oF[pF + 3])) && void 0 !== gF ? gF : 0) + (FF % 6 === 0 ? 1 : 0)), vF.vertices.push({
                  record: HF,
                  slot: sF.h[FF % 6],
                  group: oF[pF + 3],
                  gpu: [CF[3 * qF], CF[3 * qF + 1], CF[3 * qF + 2]]
                })
              }
            }
          }(FF, jF, pF, HF, oF, WF)
        }
      } catch (CF) {
        RF(`decode probe failed on program ${(0,sF.N)(pF)}: ${String(CF)}`)
      }
    }

    function OF(FF, jF, pF) {
      if (void 0 !== pF.probe) return pF.probe && XF(FF, jF, pF.probe), pF.probe;
      pF.probe = null, sF.H.inProbe = !0;
      try {
        pF.probe = function(FF, jF) {
          return YF(FF, (0, sF.L)(jF.vertex), jF.fragment, sF.w, `program ${(0,sF.N)(jF)}'s twin`)
        }(FF, pF)
      } finally {
        sF.H.inProbe = !1
      }
      return pF.probe && XF(FF, jF, pF.probe), pF.probe
    }

    function YF(FF, jF, pF, HF, oF) {
      const vF = [FF.createShader(sF.l.VERTEX_SHADER), FF.createShader(sF.l.FRAGMENT_SHADER)],
        WF = FF.createProgram();
      if (!WF || !vF[0] || !vF[1]) return null;
      FF.shaderSource(vF[0], jF), FF.shaderSource(vF[1], pF);
      for (const KF of vF) FF.compileShader(KF), FF.attachShader(WF, KF);
      FF.transformFeedbackVaryings(WF, [HF], sF.l.INTERLEAVED_ATTRIBS), FF.linkProgram(WF);
      for (const KF of vF) FF.deleteShader(KF);
      var tF;
      return FF.getProgramParameter(WF, sF.l.LINK_STATUS) ? WF : (RF(`decode probe: ${oF} failed to link: ${hF(null!==(tF=FF.getProgramInfoLog(WF))&&void 0!==tF?tF:"",300)}`), FF.deleteProgram(WF), null)
    }

    function XF(FF, jF, pF) {
      const HF = FF.getProgramParameter(jF, sF.l.ACTIVE_UNIFORM_BLOCKS);
      for (let tF = 0; tF < HF; tF++) {
        const HF = FF.getActiveUniformBlockName(jF, tF),
          oF = null === HF ? sF.l.INVALID_INDEX : FF.getUniformBlockIndex(pF, HF);
        oF !== sF.l.INVALID_INDEX && FF.uniformBlockBinding(pF, oF, FF.getActiveUniformBlockParameter(jF, tF, sF.l.UNIFORM_BLOCK_BINDING))
      }
      const oF = FF.getParameter(sF.l.CURRENT_PROGRAM);
      FF.useProgram(pF);
      const vF = FF.getProgramParameter(jF, sF.l.ACTIVE_UNIFORMS),
        WF = FF.getActiveUniforms(jF, [...Array(vF).keys()], sF.l.UNIFORM_BLOCK_INDEX);
      for (let tF = 0; tF < vF; tF++) {
        const HF = FF.getActiveUniform(jF, tF);
        if (!HF || -1 !== WF[tF]) continue;
        const oF = HF.name.replace(/\[0\]$/, "");
        for (let vF = 0; vF < HF.size; vF++) {
          const WF = HF.size > 1 ? `${oF}[${vF}]` : HF.name,
            tF = FF.getUniformLocation(jF, WF),
            KF = FF.getUniformLocation(pF, WF);
          tF && KF && QF(FF, KF, HF.type, FF.getUniform(jF, tF))
        }
      }
      FF.useProgram(oF)
    }

    function QF(FF, jF, pF, HF) {
      const oF = ArrayBuffer.isView(HF) ? Array.from(HF) : [Number(HF)];
      switch (pF) {
        case sF.l.FLOAT:
          return void FF.uniform1f(jF, oF[0]);
        case sF.l.FLOAT_VEC2:
          return void FF.uniform2fv(jF, oF);
        case sF.l.FLOAT_VEC3:
          return void FF.uniform3fv(jF, oF);
        case sF.l.FLOAT_VEC4:
          return void FF.uniform4fv(jF, oF);
        case sF.l.FLOAT_MAT3:
          return void FF.uniformMatrix3fv(jF, !1, oF);
        case sF.l.FLOAT_MAT4:
          return void FF.uniformMatrix4fv(jF, !1, oF);
        case sF.l.UNSIGNED_INT:
          return void FF.uniform1ui(jF, oF[0]);
        case sF.l.UNSIGNED_INT_VEC2:
          return void FF.uniform2uiv(jF, oF);
        case sF.l.UNSIGNED_INT_VEC3:
          return void FF.uniform3uiv(jF, oF);
        case sF.l.UNSIGNED_INT_VEC4:
          return void FF.uniform4uiv(jF, oF);
        case sF.l.INT_VEC2:
          return void FF.uniform2iv(jF, oF);
        case sF.l.INT_VEC3:
          return void FF.uniform3iv(jF, oF);
        case sF.l.INT_VEC4:
          return void FF.uniform4iv(jF, oF);
        default:
          FF.uniform1i(jF, oF[0])
      }
    }

    function mF(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const vF = FF.getParameter(sF.l.CURRENT_PROGRAM),
        WF = FF.getParameter(sF.l.TRANSFORM_FEEDBACK_BINDING),
        tF = FF.getParameter(sF.l.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        KF = FF.getParameter(sF.l.COPY_READ_BUFFER_BINDING),
        zF = FF.isEnabled(sF.l.RASTERIZER_DISCARD),
        CF = FF.createTransformFeedback(),
        qF = FF.createBuffer();
      sF.H.inProbe = !0;
      try {
        const vF = FF.getError();
        vF !== sF.l.NO_ERROR && RF(`GL error 0x${vF.toString(16)} pending before the decode probe (the renderer's)`), FF.useProgram(jF), FF.bindTransformFeedback(sF.l.TRANSFORM_FEEDBACK, CF), FF.bindBuffer(sF.l.TRANSFORM_FEEDBACK_BUFFER, qF), FF.bufferData(sF.l.TRANSFORM_FEEDBACK_BUFFER, 12 * pF, sF.l.STREAM_READ), FF.bindBufferBase(sF.l.TRANSFORM_FEEDBACK_BUFFER, 0, qF), FF.enable(sF.l.RASTERIZER_DISCARD), FF.beginTransformFeedback(sF.l.POINTS), HF(), FF.endTransformFeedback(), FF.bindBufferBase(sF.l.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const WF = FF.getError();
        if (WF !== sF.l.NO_ERROR) return RF(`${oF}: GL error 0x${WF.toString(16)} on the feedback draw`), null;
        const tF = new Float32Array(3 * pF);
        return FF.bindBuffer(sF.l.COPY_READ_BUFFER, qF), FF.getBufferSubData(sF.l.COPY_READ_BUFFER, 0, tF), tF
      } finally {
        zF || FF.disable(sF.l.RASTERIZER_DISCARD), FF.bindTransformFeedback(sF.l.TRANSFORM_FEEDBACK, WF), FF.bindBuffer(sF.l.TRANSFORM_FEEDBACK_BUFFER, tF), FF.bindBuffer(sF.l.COPY_READ_BUFFER, KF), FF.deleteTransformFeedback(CF), FF.deleteBuffer(qF), FF.useProgram(vF), sF.H.inProbe = !1
      }
    }

    function IF(FF, jF, pF, HF) {
      const oF = FF.getParameter(sF.l.COPY_READ_BUFFER_BINDING),
        vF = new Uint8Array(HF);
      return FF.bindBuffer(sF.l.COPY_READ_BUFFER, jF), FF.getBufferSubData(sF.l.COPY_READ_BUFFER, pF, vF), FF.bindBuffer(sF.l.COPY_READ_BUFFER, oF), vF
    }
    const MF = `#version 300 es\nlayout(location = ${sF.B}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      TF = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      LF = new WeakMap;

    function xF(FF, jF, pF) {
      const HF = FF.getProgramParameter(jF, sF.l.ACTIVE_UNIFORMS),
        oF = FF.getParameter(sF.l.ACTIVE_TEXTURE);
      try {
        for (let oF = 0; oF < HF; oF++) {
          const HF = FF.getActiveUniform(jF, oF);
          if ((null === HF || void 0 === HF ? void 0 : HF.type) !== sF.l.UNSIGNED_INT_SAMPLER_2D) continue;
          const vF = FF.getUniformLocation(jF, HF.name),
            WF = vF ? FF.getUniform(jF, vF) : -1;
          if (WF < 0) continue;
          FF.activeTexture(sF.l.TEXTURE0 + WF);
          const tF = FF.getParameter(sF.l.TEXTURE_BINDING_2D);
          if (tF && sF.G.get(tF) === pF) return tF
        }
        return null
      } finally {
        FF.activeTexture(oF)
      }
    }

    function fF(FF, jF, pF, HF, oF) {
      const vF = new Uint32Array(4 * oF),
        WF = FF.getParameter(sF.l.READ_FRAMEBUFFER_BINDING),
        tF = FF.createFramebuffer();
      FF.bindFramebuffer(sF.l.READ_FRAMEBUFFER, tF), FF.framebufferTexture2D(sF.l.READ_FRAMEBUFFER, sF.l.COLOR_ATTACHMENT0, sF.l.TEXTURE_2D, jF, 0);
      try {
        let jF = 0;
        for (; jF < oF;) {
          const WF = HF + jF,
            tF = WF % pF,
            KF = Math.min(oF - jF, pF - tF);
          FF.readPixels(tF, Math.floor(WF / pF), KF, 1, sF.l.RGBA_INTEGER, sF.l.UNSIGNED_INT, vF.subarray(4 * jF, 4 * (jF + KF))), jF += KF
        }
      } finally {
        FF.bindFramebuffer(sF.l.READ_FRAMEBUFFER, WF), FF.deleteFramebuffer(tF)
      }
      return vF
    }

    function aF(FF, jF, pF) {
      let HF = 0,
        oF = 0;
      for (let KF = 0; KF < jF.bytes.length; KF += sF.n) {
        HF++;
        const FF = Math.min(KF + sF.n, jF.bytes.length);
        iF(jF.bytes.subarray(KF, FF)) !== iF(pF.subarray(KF, FF)) && oF++
      }
      const vF = `${FF} ${jF.bytes.length} B cpu ${iF(jF.bytes).toString(16)} gpu ${iF(pF).toString(16)}, ${oF}/${HF} blocks differ${jF.missed?`, ${jF.missed} GPU-side writes uncopied`:""}`;
      if (0 === oF) return vF;
      const {
        count: WF,
        offsets: tF
      } = function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const HF = Math.min(FF.length, jF.length);
        let oF = Math.abs(FF.length - jF.length);
        const vF = [];
        for (let WF = 0; WF < HF; WF++) FF[WF] !== jF[WF] && (oF++, vF.length < pF && vF.push(WF));
        return {
          count: oF,
          offsets: vF
        }
      }(jF.bytes, pF);
      return DF([`${vF}: ${WF} bytes differ`, ...tF.map((FF => `  +${FF}: cpu ${lF(jF.bytes,FF)} | gpu ${lF(pF,FF)}`))].join("\n")), `${vF}: ${WF} bytes differ, first at ${tF.join(", ")} (context in the saved file)`
    }

    function VF(FF) {
      if (0 === FF.vertices.length) return void RF(`decode probe (${FF.reason}): no terrain draw probed (${FF.draws.length} seen)`);
      const jF = function(FF) {
          const jF = new Map;
          for (const HF of FF) {
            const FF = jF.get(HF.group);
            FF ? FF.push(HF) : jF.set(HF.group, [HF])
          }
          const pF = {
            vertices: FF.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [HF, oF] of jF) {
            const FF = new Map,
              jF = oF.map((jF => {
                const pF = CF(jF.record, jF.slot),
                  HF = [jF.gpu[0] - pF[0], jF.gpu[1] - pF[1], jF.gpu[2] - pF[2]],
                  oF = HF.map((FF => Math.round(64 * FF))).join(","),
                  vF = FF.get(oF);
                return vF ? vF.count++ : FF.set(oF, {
                  count: 1,
                  offset: HF
                }), pF
              }));
            let vF = [0, 0, 0],
              WF = 0;
            for (const pF of FF.values()) pF.count > WF && (WF = pF.count, vF = pF.offset);
            pF.translations.set(HF, vF), oF.forEach(((FF, HF) => {
              var oF;
              const WF = [jF[HF][0] + vF[0], jF[HF][1] + vF[1], jF[HF][2] + vF[2]];
              if (WF.every(((jF, pF) => {
                  return HF = FF.gpu[pF], oF = jF, Math.abs(HF - oF) <= Math.max(.001, 1e-6 * Math.abs(oF));
                  var HF, oF
                }))) return;
              pF.mismatches++, pF.byDirection[tF(FF.record[2])]++, pF.byDiagonal[KF(FF.record[2])]++;
              const zF = qF(FF.record);
              pF.byBand[zF] = (null !== (oF = pF.byBand[zF]) && void 0 !== oF ? oF : 0) + 1, pF.first.length < gF && pF.first.push({
                ...FF,
                expected: WF
              })
            }))
          }
          return pF
        }(FF.vertices),
        pF = jF.byDirection.map(((FF, jF) => FF ? `${WF[jF]} ${FF}` : "")).filter(Boolean).join(" "),
        HF = Object.entries(jF.byBand).map((FF => {
          let [jF, pF] = FF;
          return `${jF}: ${pF}`
        })).join(" ");
      if (RF(`decode probe (${FF.reason}): ${jF.mismatches}/${jF.vertices} vertices differ from the CPU decode over ${FF.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (jF.mismatches ? ` by direction [${pF}] diagonal [0: ${jF.byDiagonal[0]} 1: ${jF.byDiagonal[1]}] extent [${HF}]` : "")), FF.fed.records > 0 || FF.fed.failed > 0) {
        RF(`decode probe input: ${FF.fed.differing}/${FF.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (FF.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (FF.fed.failed ? `; the feed failed on ${FF.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const jF of FF.fed.first) RF(`  ${jF}`)
      }
      for (const oF of jF.first) {
        const [FF, jF, pF] = oF.record;
        RF(`  mismatch part ${oF.group} r0 ${FF.toString(16)} r1 ${jF.toString(16)} r2 ${pF.toString(16)} slot ${oF.slot} (${WF[tF(pF)]}): expected ${oF.expected.map(dF).join(",")} gpu ${oF.gpu.map(dF).join(",")}`)
      }
      DF(`decode probe translations: ${[...jF.translations].map((FF=>{let[jF,pF]=FF;return`${jF}: ${pF.map(dF).join(",")}`})).join("; ")}`)
    }

    function EF(FF) {
      return FF.toString(16)
    }

    function dF(FF) {
      return Number.isInteger(FF) ? String(FF) : FF.toFixed(3)
    }

    function nF(FF) {
      return null !== sF.H.pendingCheck ? Promise.resolve() : new Promise((jF => {
        let pF = !1;
        const HF = {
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
        sF.H.pendingCheck = HF;
        const oF = () => {
            sF.H.pendingCheck = null;
            try {
              ! function(FF) {
                RF(`draw ranges (${FF.reason}): ${FF.terrainDraws} terrain draws in the frame, the first ${FF.draws.length} here`);
                for (const jF of FF.draws) {
                  const FF = jF.TZ.slice(0, 8).map((FF => {
                      let [jF, pF] = FF;
                      return `${jF}+${pF}`
                    })).join(" "),
                    pF = jF.TZ.length > 8 ? ` (+${jF.TZ.length-8} ranges)` : "";
                  RF(`  ${(0,sF.N)(jF.program)} ${jF.program.terrain} ${jF.call} ${FF}${pF} x${jF.instances}${jF.group>=0?` part ${jF.group} chunk ${jF.chunk}`:""} | ${jF.attributes.join(" | ")}`)
                }
              }(HF), VF(HF);
              HF.draws.some((FF => "undefined" !== typeof WebGL2RenderingContext && FF.gl instanceof WebGL2RenderingContext)) || 0 === HF.draws.length ? function(FF) {
                const jF = [],
                  pF = new Map;
                for (const HF of FF)
                  if ("undefined" !== typeof WebGL2RenderingContext && HF.gl instanceof WebGL2RenderingContext)
                    for (const FF of HF.pages) pF.set("buf" === FF.kind ? FF.buffer : FF.texture, {
                      page: FF,
                      gl: HF.gl
                    });
                for (const [HF, {
                    page: oF,
                    gl: vF
                  }] of pF) {
                  const FF = sF.P.get(HF);
                  if (!FF) {
                    jF.push(`${oF.kind}#${(0,sF.I)(HF)}: no CPU copy (${sF.H.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === oF.kind) {
                    jF.push(aF(`buf#${FF.id}`, FF, IF(vF, oF.buffer, 0, FF.bytes.length)));
                    continue
                  }
                  const pF = fF(vF, oF.texture, FF.width, 0, FF.width * FF.height),
                    WF = 16 === FF.texelBytes ? new Uint8Array(pF.buffer) : new Uint8Array(new Uint16Array(pF).buffer);
                  jF.push(aF(`tex#${FF.id} (${16===FF.texelBytes?"records":"light"})`, FF, WF))
                }
                for (const HF of jF) RF(`page readback ${HF}`)
              }(HF.draws) : RF("page readback: none on WebGL1 (no buffer readback)")
            } catch (FF) {
              RF(`check failed: ${String(FF)}`)
            }
            jF()
          },
          vF = () => {
            if (HF.draws.length > 0 && !pF) return pF = !0, void setTimeout(oF, 0);
            pF || requestAnimationFrame(vF)
          };
        requestAnimationFrame(vF), setTimeout((() => {
          pF || (pF = !0, oF())
        }), 5e3)
      }))
    }
    var BF = pF(5925);
    let AF = !1;
    const UF = new WeakMap,
      eF = new WeakMap,
      GF = new WeakMap,
      SF = {
        gl: 0,
        lost: 0
      };
    let wF = {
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
      cF = {
        buffer: 0,
        texture: 0
      },
      uF = 0;

    function rF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (FF instanceof ArrayBuffer) return new Uint8Array(FF, jF, pF || void 0);
      if (!ArrayBuffer.isView(FF)) return null;
      const HF = "BYTES_PER_ELEMENT" in FF ? FF.BYTES_PER_ELEMENT : 1,
        oF = FF.byteOffset + jF * HF,
        vF = pF ? pF * HF : FF.byteLength - jF * HF;
      return new Uint8Array(FF.buffer, oF, Math.max(0, vF))
    }

    function kF(FF, jF) {
      const pF = function(FF) {
        switch (FF) {
          case sF.l.ARRAY_BUFFER:
            return sF.l.ARRAY_BUFFER_BINDING;
          case sF.l.ELEMENT_ARRAY_BUFFER:
            return sF.l.ELEMENT_ARRAY_BUFFER_BINDING;
          case sF.l.COPY_READ_BUFFER:
            return sF.l.COPY_READ_BUFFER_BINDING;
          case sF.l.COPY_WRITE_BUFFER:
            return sF.l.COPY_WRITE_BUFFER_BINDING;
          case sF.l.UNIFORM_BUFFER:
            return sF.l.UNIFORM_BUFFER_BINDING;
          case sF.l.PIXEL_UNPACK_BUFFER:
            return sF.l.PIXEL_UNPACK_BUFFER_BINDING;
          case sF.l.TRANSFORM_FEEDBACK_BUFFER:
            return sF.l.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(jF);
      return pF ? FF.getParameter(pF) : null
    }

    function PF(FF) {
      const jF = sF.P.get(FF);
      jF && (sF.H.shadowBytes -= jF.bytes.length, sF.P.delete(FF))
    }

    function NF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      PF(FF), sF.H.shadowBytes + jF > sF.F ? sF.H.uncopied++ : (sF.H.shadowBytes += jF, sF.P.set(FF, {
        id: (0, sF.I)(FF),
        bytes: new Uint8Array(jF),
        width: pF,
        height: HF,
        texelBytes: oF,
        missed: 0
      }))
    }

    function Fj(FF, jF) {
      for (const pF of ["deleteBuffer", "deleteTexture"])(0, BF.l)(FF, pF, (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return pF[0] && PF(pF[0]), (0, BF.i)(FF, this, pF)
      }));
      (0, BF.l)(FF, "shaderSource", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return pF[0] && "string" === typeof pF[1] && UF.set(pF[0], pF[1]), (0, BF.i)(FF, this, pF)
      })), (0, BF.l)(FF, "attachShader", (FF => function() {
        for (var jF, pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        const vF = HF[0],
          WF = null !== (jF = eF.get(vF)) && void 0 !== jF ? jF : [];
        return WF.push(HF[1]), eF.set(vF, WF), (0, BF.i)(FF, this, HF)
      })), (0, BF.l)(FF, "linkProgram", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = (0, BF.i)(FF, this, pF);
        return sF.H.inProbe || function(FF, jF) {
          var pF, HF, oF;
          "undefined" !== typeof HTMLCanvasElement && FF.canvas instanceof HTMLCanvasElement && function(FF) {
            if (Wj.has(FF)) return;
            Wj.add(FF);
            for (const jF of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) FF.addEventListener(jF, (FF => {
              SF.lost < BF.d && (SF.lost++, RF(`${jF}${"statusMessage"in FF?`: ${String(FF.statusMessage)}`:""}`))
            }))
          }(FF.canvas);
          sF.H.context ??= FF;
          const vF = null !== (pF = eF.get(jF)) && void 0 !== pF ? pF : [];
          let WF = "",
            tF = "";
          for (const CF of vF) {
            var KF;
            const FF = null !== (KF = UF.get(CF)) && void 0 !== KF ? KF : "";
            /\bgl_Position\b/.test(FF) ? WF = FF : tF = FF
          }
          const zF = {
            id: (0, sF.I)(jF),
            name: null !== (HF = null === (oF = sF.A.exec(WF)) || void 0 === oF ? void 0 : oF[1]) && void 0 !== HF ? HF : null,
            gl: FF,
            vertex: WF,
            fragment: tF,
            terrain: pj(WF),
            checked: !1,
            firstDraw: !1
          };
          if (GF.set(jF, zF), sF.K.push([jF, zF]), null !== zF.terrain) {
            const jF = vF.map((jF => {
              var pF;
              return null !== (pF = FF.getShaderInfoLog(jF)) && void 0 !== pF ? pF : ""
            })).filter((FF => "" !== FF.trim()));
            jF.length > 0 && DF(`program ${(0,sF.N)(zF)} (${zF.terrain}) shader logs:\n${hF(jF.join("\n"))}`)
          }
        }(this, pF[0]), oF
      })), (0, BF.l)(FF, "bufferData", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = (0, BF.i)(FF, this, pF);
        if (!sF.H.inProbe) {
          const FF = kF(this, pF[0]);
          if (FF) {
            var vF, WF, tF;
            const jF = "number" === typeof pF[1] ? null : rF(pF[1], null !== (vF = pF[3]) && void 0 !== vF ? vF : 0, null !== (WF = pF[4]) && void 0 !== WF ? WF : 0);
            var KF;
            if (NF(FF, "number" === typeof pF[1] ? pF[1] : null !== (tF = null === jF || void 0 === jF ? void 0 : jF.length) && void 0 !== tF ? tF : 0), jF) null === (KF = sF.P.get(FF)) || void 0 === KF || KF.bytes.set(jF)
          }
        }
        return oF
      })), (0, BF.l)(FF, "bufferSubData", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = (0, BF.i)(FF, this, pF);
        if (!sF.H.inProbe) {
          var vF, WF;
          const FF = kF(this, pF[0]),
            jF = FF ? sF.P.get(FF) : void 0,
            HF = rF(pF[2], null !== (vF = pF[3]) && void 0 !== vF ? vF : 0, null !== (WF = pF[4]) && void 0 !== WF ? WF : 0);
          if (jF && HF) {
            const FF = pF[1];
            jF.bytes.set(HF.subarray(0, Math.max(0, jF.bytes.length - FF)), FF), jj("buffer", jF, FF, HF.length)
          }
        }
        return oF
      })), jF && ((0, BF.l)(FF, "copyBufferSubData", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = (0, BF.i)(FF, this, pF);
        if (!sF.H.inProbe) {
          const [FF, jF, HF, oF, vF] = pF, WF = kF(this, FF), tF = kF(this, jF), KF = WF ? sF.P.get(WF) : void 0, zF = tF ? sF.P.get(tF) : void 0;
          zF && (KF ? zF.bytes.set(KF.bytes.slice(HF, HF + vF), oF) : zF.missed++)
        }
        return oF
      })), (0, BF.l)(FF, "texStorage2D", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = (0, BF.i)(FF, this, pF),
          [, , vF, WF, tF] = pF;
        if (!sF.H.inProbe && (vF === sF.l.RGBA32UI || vF === sF.l.RGBA16UI)) {
          const FF = this.getParameter(sF.l.TEXTURE_BINDING_2D),
            jF = vF === sF.l.RGBA32UI ? 16 : 8;
          FF && (sF.G.set(FF, jF), NF(FF, WF * tF * jF, WF, tF, jF))
        }
        return oF
      })), (0, BF.l)(FF, "texSubImage2D", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = (0, BF.i)(FF, this, pF);
        return !sF.H.inProbe && pF.length >= 9 && pF[0] === sF.l.TEXTURE_2D && 0 === pF[1] && function(FF, jF) {
          var pF;
          const HF = FF.getParameter(sF.l.TEXTURE_BINDING_2D),
            oF = HF ? sF.P.get(HF) : void 0;
          if (!oF) return;
          const [, , vF, WF, tF, KF] = jF;
          let zF = rF(jF[8], null !== (pF = jF[9]) && void 0 !== pF ? pF : 0);
          if (null === zF && "number" === typeof jF[8]) {
            const pF = kF(FF, sF.l.PIXEL_UNPACK_BUFFER),
              HF = pF ? sF.P.get(pF) : void 0;
            zF = HF ? HF.bytes.subarray(jF[8]) : null
          }
          if (null === zF) return void oF.missed++;
          const CF = FF.getParameter(sF.l.UNPACK_ROW_LENGTH) || tF,
            qF = FF.getParameter(sF.l.UNPACK_SKIP_ROWS),
            gF = FF.getParameter(sF.l.UNPACK_SKIP_PIXELS),
            iF = oF.texelBytes;
          for (let lF = 0; lF < KF; lF++) {
            const FF = ((qF + lF) * CF + gF) * iF,
              jF = ((WF + lF) * oF.width + vF) * iF;
            oF.bytes.set(zF.subarray(FF, FF + tF * iF), jF)
          }
          jj("texture", oF, (WF * oF.width + vF) * iF, tF * KF * iF)
        }(this, pF), oF
      })), (0, BF.l)(FF, "copyTexSubImage2D", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = pF[0] === sF.l.TEXTURE_2D ? this.getParameter(sF.l.TEXTURE_BINDING_2D) : null,
          vF = oF ? sF.P.get(oF) : void 0;
        return vF && vF.missed++, (0, BF.i)(FF, this, pF)
      })));
      for (const pF of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, BF.l)(FF, pF, (FF => function() {
        for (var jF = arguments.length, HF = new Array(jF), oF = 0; oF < jF; oF++) HF[oF] = arguments[oF];
        const vF = (0, BF.i)(FF, this, HF);
        return sF.H.inProbe || oj(this, pF, HF), vF
      }));
      (0, BF.l)(FF, "getExtension", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        const oF = (0, BF.i)(FF, this, pF);
        return oF && "object" === typeof oF && function(FF, jF, pF) {
          const HF = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(jF in HF) || pF.bloxdRenderDebug) return;
          pF.bloxdRenderDebug = !0;
          for (const oF of HF[jF]) {
            const jF = pF[oF];
            "function" === typeof jF && (pF[oF] = function() {
              for (var HF = arguments.length, vF = new Array(HF), WF = 0; WF < HF; WF++) vF[WF] = arguments[WF];
              const tF = (0, BF.i)(jF, pF, vF);
              return sF.H.inProbe || oj(FF, oF, vF), tF
            })
          }
        }(this, pF[0], oF), oF
      }))
    }

    function jj(FF, jF, pF, HF) {
      cF[FF] += HF, uF < 32 && jF.bytes.length >= 1 << 20 && (uF++, DF(`upload ${FF} #${jF.id} +${pF} ${HF} B`))
    }

    function pj(FF) {
      if (!FF.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(FF) || /in uvec3 _p2vs_location0\b/.test(FF) ? "inst" : "tex"
    }

    function Hj(FF, jF, pF) {
      var HF;
      if (pF.checked) return;
      pF.checked = !0;
      const oF = FF.getProgramParameter(jF, sF.l.LINK_STATUS),
        vF = (null !== (HF = FF.getProgramInfoLog(jF)) && void 0 !== HF ? HF : "").trim();
      var WF;
      null === pF.terrain && oF || (RF(`program ${(0,sF.N)(pF)} ${null!==(WF=pF.terrain)&&void 0!==WF?WF:"other"} link ${oF?"ok":"FAILED"}${vF?`: ${hF(vF,300)}`:""}`), vF && DF(`program ${(0,sF.N)(pF)} link log:\n${hF(vF)}`))
    }

    function oj(FF, jF, pF) {
      var HF;
      const oF = FF.getParameter(sF.l.CURRENT_PROGRAM),
        vF = oF ? GF.get(oF) : void 0;
      if (!oF || !vF) return;
      const WF = null !== (HF = vF.terrain) && void 0 !== HF ? HF : "other",
        {
          TZ: tF,
          instances: KF
        } = function(FF, jF) {
          switch (FF) {
            case "drawArrays":
              return {
                TZ: [
                  [jF[1], jF[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                TZ: [
                  [jF[1], jF[2]]
                ], instances: jF[3]
              };
            case "drawElements":
              return {
                TZ: [
                  [0, jF[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                TZ: [
                  [0, jF[1]]
                ], instances: jF[4]
              };
            case "multiDrawArraysWEBGL": {
              const FF = jF[1],
                pF = jF[3],
                HF = jF[2],
                oF = jF[4],
                vF = [];
              for (let WF = 0; WF < jF[5]; WF++) vF.push([FF[HF + WF], pF[oF + WF]]);
              return {
                TZ: vF,
                instances: 1
              }
            }
            default:
              return {
                TZ: [], instances: 0
              }
          }
        }(jF, pF),
        zF = "inst" === vF.terrain ? KF : tF.reduce(((FF, jF) => {
          let [, pF] = jF;
          return FF + pF
        }), 0) / 6;
      if (wF[WF].draws++, wF[WF].faces += zF, null === vF.terrain) return;
      if (sF.H.context = FF, !vF.firstDraw) {
        vF.firstDraw = !0, Hj(FF, oF, vF), vj || (vj = !0, RF(function(FF) {
          var jF;
          const pF = FF.getParameter(sF.l.DEPTH_FUNC),
            HF = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let oF = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in FF && FF.getParameter(sF.l.DRAW_FRAMEBUFFER_BINDING)) {
            const jF = FF;
            oF = jF.getFramebufferAttachmentParameter(sF.l.DRAW_FRAMEBUFFER, sF.l.DEPTH_ATTACHMENT, sF.l.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(jF.getFramebufferAttachmentParameter(sF.l.DRAW_FRAMEBUFFER,sF.l.DEPTH_ATTACHMENT,sF.l.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(jF.getFramebufferAttachmentParameter(sF.l.DRAW_FRAMEBUFFER,sF.l.DEPTH_ATTACHMENT,sF.l.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const vF = FF.getParameter(sF.l.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(jF=HF[pF])&&void 0!==jF?jF:`0x${pF.toString(16)}`} clear ${vF}${516===pF||518===pF?" (reverse-Z)":""}, samples ${String(FF.getParameter(sF.l.SAMPLES))}, ${oF}`
        }(FF)));
        const pF = FF.getError();
        pF !== sF.l.NO_ERROR && SF.gl < BF.d && (SF.gl++, RF(`GL error 0x${pF.toString(16)} after program ${(0,sF.N)(vF)}'s first terrain draw (${jF})`))
      }
      const CF = sF.H.pendingCheck;
      null !== CF && (CF.terrainDraws++, CF.draws.length < BF.e && bF(FF, oF, vF, jF, tF, KF))
    }
    let vj = !1;
    const Wj = new WeakSet;
    var tj = pF(5666),
      Kj = pF(5935);
    const zj = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Cj = !1;
    const qj = new WeakSet,
      gj = new WeakMap,
      ij = new WeakMap,
      lj = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let sj = 0,
      Zj = !1,
      yj = null,
      Jj = {
        draws: 0,
        faces: 0
      };

    function Rj(FF) {
      const jF = globalThis[FF];
      return null === jF || void 0 === jF ? void 0 : jF.prototype
    }

    function Dj(FF) {
      return FF && "function" === typeof FF[Symbol.iterator] ? [...FF].sort().join(" ") : ""
    }

    function hj(FF, jF) {
      const pF = null !== FF && void 0 !== FF ? FF : {},
        HF = null !== jF && void 0 !== jF ? jF : Object.keys(Object.getPrototypeOf(pF)).concat(Object.keys(pF));
      return [...new Set(HF)].filter((FF => "number" === typeof pF[FF])).map((FF => `${FF} ${String(pF[FF])}`)).join(", ")
    }

    function bj(FF, jF) {
      var pF;
      const HF = null !== (pF = jF.vertex) && void 0 !== pF ? pF : {};
      if (HF.module && qj.has(HF.module)) {
        var oF;
        const pF = String(null !== (oF = HF.entryPoint) && void 0 !== oF ? oF : "");
        if (pF.startsWith("vs_packed") && gj.set(FF, pF), !Zj) {
          var vF, WF, tF, KF, zF;
          Zj = !0;
          const FF = null !== (vF = jF.depthStencil) && void 0 !== vF ? vF : {},
            HF = null !== (WF = jF.multisample) && void 0 !== WF ? WF : {},
            oF = String(null !== (tF = FF.depthCompare) && void 0 !== tF ? tF : "");
          RF(`WebGPU terrain pipeline ${pF}: depth ${String(null!==(KF=FF.format)&&void 0!==KF?KF:"none")} ${oF}${oF.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(zF=HF.count)&&void 0!==zF?zF:1)}`)
        }
      }
    }

    function Oj(FF) {
      (0, BF.l)(FF, "setPipeline", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return ij.set(this, pF[0]), (0, BF.i)(FF, this, pF)
      }));
      for (const jF of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, BF.l)(FF, jF, (FF => function() {
        const pF = ij.get(this),
          HF = pF ? gj.get(pF) : void 0;
        for (var oF = arguments.length, vF = new Array(oF), WF = 0; WF < oF; WF++) vF[WF] = arguments[WF];
        return void 0 !== HF && Yj(jF, HF, vF), (0, BF.i)(FF, this, vF)
      }))
    }

    function Yj(FF, jF, pF) {
      var HF;
      (Jj.draws++, "draw" === FF || "drawIndexed" === FF) && (Jj.faces += pF[0] * (null !== (HF = pF[1]) && void 0 !== HF ? HF : 1) / 6);
      if (null !== yj && yj.length < BF.e) {
        const HF = ("draw" === FF ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === FF ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((jF, HF) => {
          const oF = FF.endsWith("Indirect") ? pF[1] : pF[HF];
          return `${jF} ${String(null!==oF&&void 0!==oF?oF:"instances"===jF?1:0)}`
        }));
        yj.push(`  ${jF} ${FF} ${HF.join(" ")}`)
      }
    }

    function Xj() {
      if (Cj || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Cj = !0, (0, BF.l)(Rj("GPU"), "requestAdapter", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return (0, BF.i)(FF, this, pF).then((FF => {
          var jF;
          FF ? function(FF) {
            var jF;
            const pF = null !== (jF = FF.info) && void 0 !== jF ? jF : {};
            RF(`WebGPU adapter ${["vendor","architecture","device","description"].map((FF=>{var jF;return`${FF} "${String(null!==(jF=pF[FF])&&void 0!==jF?jF:"")}"`})).join(" ")}${FF.isFallbackAdapter?" (fallback)":""}`), RF(`WebGPU adapter features ${Dj(FF.features)}`), RF(`WebGPU adapter limits ${hj(FF.limits,zj)}`), DF(`WebGPU adapter all limits ${hj(FF.limits,null)}`)
          }(FF) : RF(`WebGPU requestAdapter(${JSON.stringify(null!==(jF=pF[0])&&void 0!==jF?jF:{})}) gave none`);
          return FF
        }))
      })), (0, BF.l)(Rj("GPUAdapter"), "requestDevice", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return (0, BF.i)(FF, this, pF).then((FF => (function(FF) {
          RF(`WebGPU device features ${Dj(FF.features)}`), RF(`WebGPU device limits ${hj(FF.limits,zj)}`), FF.addEventListener("uncapturederror", (FF => {
            if (lj.uncaptured < BF.d) {
              var jF, pF, HF;
              lj.uncaptured++;
              const oF = FF.error;
              RF(`WebGPU uncaptured ${null!==(jF=null===oF||void 0===oF||null===(pF=oF.constructor)||void 0===pF?void 0:pF.name)&&void 0!==jF?jF:"error"}: ${hF(String(null!==(HF=null===oF||void 0===oF?void 0:oF.message)&&void 0!==HF?HF:""),600)}`)
            }
          }));
          const jF = FF.lost;
          null === jF || void 0 === jF || jF.then((FF => {
            var jF;
            RF(`WebGPU device lost (${String(FF.reason)}): ${hF(String(null!==(jF=FF.message)&&void 0!==jF?jF:""),600)}`)
          }))
        }(FF), FF)), (FF => {
          throw RF(`WebGPU requestDevice failed: ${String(FF)}`), FF
        }))
      }));
      const FF = Rj("GPUDevice");
      (0, BF.l)(FF, "createShaderModule", (FF => function() {
        for (var jF, pF, HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
        const WF = (0, BF.i)(FF, this, oF);
        return function(FF, jF) {
          const pF = jF.includes("decodeQuad");
          pF && qj.add(FF);
          const HF = FF.getCompilationInfo;
          null === HF || void 0 === HF || HF.call(FF).then((FF => {
            if (0 === FF.messages.length && !pF) return;
            const jF = {};
            for (const pF of FF.messages) {
              var HF;
              jF[String(pF.type)] = (null !== (HF = jF[String(pF.type)]) && void 0 !== HF ? HF : 0) + 1
            }
            const oF = FF.messages.map((FF => `${String(FF.type)} ${String(FF.lineNum)}:${String(FF.linePos)} ${String(FF.message)}`)).join("\n");
            lj.compile < BF.d && (lj.compile++, RF(`WebGPU ${pF?"terrain ":""}shader module compiled: ${JSON.stringify(jF)}${oF?` first: ${hF(oF.split("\n")[0],300)}`:""}`)), oF && DF(`WebGPU shader module messages:\n${hF(oF)}`)
          }))
        }(WF, String(null !== (jF = (null !== (pF = oF[0]) && void 0 !== pF ? pF : {}).code) && void 0 !== jF ? jF : "")), WF
      })), (0, BF.l)(FF, "createRenderPipeline", (FF => function() {
        for (var jF, pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        const vF = (0, BF.i)(FF, this, HF);
        return bj(vF, null !== (jF = HF[0]) && void 0 !== jF ? jF : {}), vF
      })), (0, BF.l)(FF, "createRenderPipelineAsync", (FF => function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return (0, BF.i)(FF, this, pF).then((FF => {
          var jF;
          return bj(FF, null !== (jF = pF[0]) && void 0 !== jF ? jF : {}), FF
        }), (FF => {
          var jF;
          throw function(FF, jF) {
            var pF, HF, oF;
            if (lj.rejected >= BF.d) return;
            lj.rejected++;
            const {
              reason: vF,
              message: WF
            } = null !== jF && void 0 !== jF ? jF : {}, tF = String(null !== (pF = (null !== (HF = FF.vertex) && void 0 !== HF ? HF : {}).entryPoint) && void 0 !== pF ? pF : "");
            RF(`WebGPU pipeline "${String(null!==(oF=FF.label)&&void 0!==oF?oF:"")}" ${tF} rejected (${String(null!==vF&&void 0!==vF?vF:"no reason")}): ${hF(String(null!==WF&&void 0!==WF?WF:jF),600)}`)
          }(null !== (jF = pF[0]) && void 0 !== jF ? jF : {}, FF), FF
        }))
      })), (0, BF.l)(Rj("GPUCanvasContext"), "configure", (FF => function() {
        for (var jF, pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
        const vF = null !== (jF = HF[0]) && void 0 !== jF ? jF : {};
        var WF, tF;
        sj++ < 3 && RF(`WebGPU canvas ${String(vF.format)} ${String(null!==(WF=vF.colorSpace)&&void 0!==WF?WF:"srgb")} alpha ${String(null!==(tF=vF.alphaMode)&&void 0!==tF?tF:"opaque")}`);
        return (0, BF.i)(FF, this, HF)
      })), Oj(Rj("GPURenderPassEncoder")), Oj(Rj("GPURenderBundleEncoder"))
    }
    const Qj = 1e4,
      mj = 6e4,
      Ij = 5e3,
      Mj = 3e3,
      Tj = 100;
    let Lj = null,
      xj = !1,
      fj = {
        ...tj.c
      },
      aj = !1,
      Vj = null,
      Ej = 0,
      dj = () => {};
    const nj = new Promise((FF => {
      dj = FF
    }));

    function Bj() {
      var FF;
      xj || (xj = !0, fj = Object.assign(window.bloxdRenderDebug ??= {
        ...tj.c
      }, {
        faceCull: "0" === (0, vF.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (FF = (0, vF.n)("adrenoProbe")) && void 0 !== FF ? FF : ""
      }), RF("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), AF || "undefined" === typeof window || (AF = !0, "undefined" !== typeof WebGL2RenderingContext && Fj(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Fj(WebGLRenderingContext.prototype, !1)), Xj(), (0, vF.e)("renderProbe", (() => {
        wj("console")
      })), Gj(), setInterval(uj, Ij))
    }

    function Aj(FF) {
      var jF, pF;
      Bj(), Lj = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== jF ? jF : null;
      const HF = `, renderer param ${null!==(pF=(0,vF.n)("renderer"))&&void 0!==pF?pF:"none"}, faceCull ${"0"===fj.faceCull?"off (whole parts)":"on"}, adrenoProbe ${fj.adrenoProbe||"none"}`;
      RF(`${(0,Kj.b)(FF)}${null===FF?"":HF}`)
    }

    function Uj() {
      const FF = performance.now(),
        jF = ej(nj, Qj, mj).then((jF => wj(`${Math.round((performance.now()-FF)/1e3)} s after playable${jF?"":", no terrain drawn yet"}`)));
      (0, oF.b)(RF, (async () => {
        await jF, await Vj
      }))
    }
    async function ej(FF, jF, pF) {
      const oF = (0, HF.e)(pF).then((() => !1));
      return await (0, HF.e)(jF), Promise.race([FF.then((() => !0)), oF])
    }

    function Gj() {
      requestAnimationFrame((() => {
        Ej++, Gj()
      }))
    }

    function Sj() {
      var FF, jF, pF;
      if (aj) return;
      (aj = !0, RF(`renderer caps ${null!==(FF=fj.caps)&&void 0!==FF?FF:"(not noted)"}; terrain fetch ${null!==(jF=fj.fetch)&&void 0!==jF?jF:"(not noted)"}`), fj.adrenoProbe) && RF(`adrenoProbe ${fj.adrenoProbe} asked; in force (storage fetch only): ${null!==(pF=fj.probe)&&void 0!==pF?pF:"(not noted)"}`);
      const HF = sF.H.context;
      if (HF) {
        for (const FF of function(FF) {
            var jF;
            const pF = [],
              HF = FF.getExtension("WEBGL_debug_renderer_info"),
              oF = HF ? FF.getParameter(HF.UNMASKED_VENDOR_WEBGL) : "(masked)",
              vF = HF ? FF.getParameter(HF.UNMASKED_RENDERER_WEBGL) : "(masked)";
            pF.push(`GL ${String(FF.getParameter(FF.VERSION))} | ${String(FF.getParameter(FF.SHADING_LANGUAGE_VERSION))} | ${String(FF.getParameter(FF.VENDOR))} / ${String(FF.getParameter(FF.RENDERER))}`), pF.push(`GL unmasked ${oF} / ${vF}`);
            const WF = [
              ["MAX_TEXTURE_SIZE", FF.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", FF.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", FF.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", FF.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", FF.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", FF.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", FF.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in FF && WF.push(["MAX_UNIFORM_BLOCK_SIZE", FF.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", FF.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", FF.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", FF.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), pF.push(`GL limits ${WF.map((jF=>{let[pF,HF]=jF;return`${pF} ${String(FF.getParameter(HF))}`})).join(", ")}`);
            const tF = (jF, pF) => {
              const HF = FF.getShaderPrecisionFormat(jF, FF.HIGH_FLOAT),
                oF = FF.getShaderPrecisionFormat(jF, FF.HIGH_INT);
              return `${pF} highp float ${HF?`${HF.rangeMin}/${HF.rangeMax}/${HF.precision}`:"?"} int ${oF?`${oF.rangeMin}/${oF.rangeMax}/${oF.precision}`:"?"}`
            };
            pF.push(`GL precision ${tF(FF.VERTEX_SHADER,"VS")}, ${tF(FF.FRAGMENT_SHADER,"FS")}`);
            const KF = FF.getContextAttributes();
            return pF.push(`GL context ${JSON.stringify(KF)} drawingBuffer ${FF.drawingBufferWidth}x${FF.drawingBufferHeight}${"drawingBufferFormat"in FF?` format 0x${Number(FF.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in FF?` ${String(FF.drawingBufferColorSpace)}`:""}`), pF.push(`GL extensions ${(null!==(jF=FF.getSupportedExtensions())&&void 0!==jF?jF:[]).join(" ")}`), pF
          }(HF)) RF(FF);
        ! function() {
          if (!sF.H.context) return;
          let FF = 0,
            jF = 0;
          for (const [pF, HF] of sF.K) !HF.gl.isContextLost() && HF.gl.isProgram(pF) && (jF++, Hj(HF.gl, pF, HF), null !== HF.terrain && FF++);
          RF(`programs: ${jF} live of ${sF.K.length} linked, ${FF} packed terrain; CPU page copies ${Math.round(sF.H.shadowBytes/1048576)} MiB (${sF.H.uncopied} over budget)`)
        }()
      }
    }

    function wj(FF) {
      return Vj ??= async function(FF) {
        Sj(), "webgpu" === Lj ? (cj(), "1" === fj.slotCheck && RF("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), fj.slotCheck = "1", await
          function(FF) {
            if (null !== yj) return Promise.resolve();
            const jF = [];
            return yj = jF, new Promise((pF => {
              setTimeout((() => {
                yj = null, RF(`WebGPU draw ranges (${FF}): ${jF.length} terrain draws recorded in a second (first ${BF.e}; bundles replay without new ones)`);
                for (const FF of jF) RF(FF);
                pF()
              }), 1e3)
            }))
          }(FF), await async function() {
            if (await (0, tj.j)(fj, "slotCheck", ["1"], Mj, Tj), "1" === fj.slotCheck) return void RF(`slot check: no answer in ${Mj} ms (only the storage fetch has one; a later answer logs on its own)`);
            cj()
          }()) : await nF(FF);
        RF(`check (${FF}) done: bloxdDebug.save() downloads it all`)
      }(FF).catch((jF => {
        RF(`check (${FF}) failed: ${String(jF)}`)
      })).finally((() => {
        Vj = null
      })), Vj
    }

    function cj() {
      void 0 !== fj.slotCheck && "1" !== fj.slotCheck && (RF(fj.slotCheck), delete fj.slotCheck)
    }

    function uj() {
      const FF = FF => Ej ? (FF / Ej).toFixed(1) : "0",
        jF = function() {
          const FF = Jj;
          return Jj = {
            draws: 0,
            faces: 0
          }, FF
        }(),
        pF = function() {
          const FF = wF;
          return wF = {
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
        HF = function() {
          const FF = cF;
          return cF = {
            buffer: 0,
            texture: 0
          }, FF
        }();
      cj(), ("webgpu" === Lj ? jF.draws : pF.inst.draws + pF.tex.draws) > 0 && dj();
      const oF = "webgpu" === Lj ? [`terrain ${FF(jF.draws)} draws ${FF(jF.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((FF => pF[FF].draws > 0)).map((jF => `${jF} ${FF(pF[jF].draws)} draws ${FF(pF[jF].faces)} faces a frame`));
      RF(`${Ej} frames: ${oF.join(", ")||"no draws"}; uploaded ${Math.round(HF.buffer/1024)} KiB to buffers, ${Math.round(HF.texture/1024)} KiB to data textures`), Ej = 0
    }
  },
  5920: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => ZF,
      B: () => WF,
      F: () => lF,
      G: () => DF,
      H: () => hF,
      I: () => YF,
      K: () => JF,
      L: () => vF,
      N: () => yF,
      P: () => RF,
      d: () => KF,
      h: () => zF,
      i: () => CF,
      l: () => HF,
      n: () => sF,
      r: () => tF,
      s: () => qF,
      u: () => gF,
      w: () => oF,
      z: () => iF
    });
    const HF = {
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
      oF = "_vs2fs_location0";

    function vF(FF) {
      return FF.replace(`\nvec3 ${oF} = vec3(0);\n`, `\nout vec3 ${oF};\n`)
    }
    const WF = 0,
      tF = 4,
      KF = 6,
      zF = [0, 1, 2, 0, 2, 3],
      CF = 2048,
      qF = 4,
      gF = 256,
      iF = 64,
      lF = 268435456,
      sF = 65536,
      ZF = /^#version [^\n]*\/\/ program (\S+)$/m;

    function yF(FF) {
      return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
    }
    const JF = [],
      RF = new WeakMap,
      DF = new WeakMap,
      hF = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let bF = 1;
    const OF = new WeakMap;

    function YF(FF) {
      if (null === FF) return 0;
      let jF = OF.get(FF);
      return void 0 === jF && (jF = bF++, OF.set(FF, jF)), jF
    }
  },
  5925: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      e: () => vF,
      i: () => WF,
      l: () => tF
    });
    var HF = pF(5933);
    const oF = 20,
      vF = 24,
      WF = Reflect.apply;

    function tF(FF, jF, pF) {
      if (!FF) return;
      const oF = FF[jF];
      if ("function" === typeof oF) {
        const vF = pF(oF);
        FF[jF] = vF, (0, HF.u)(vF, oF)
      }
    }
  },
  5935: (FF, jF, pF) => {
    function HF(FF) {
      if (null === FF) return "backend: none picked (no renderer build)";
      const jF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none";
      return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${jF}`
    }
    pF.d(jF, {
      b: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);