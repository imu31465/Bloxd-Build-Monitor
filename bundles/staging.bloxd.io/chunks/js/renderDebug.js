export const id = 69;
export const ids = [69];
export const modules = {
  7573: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Kw
    });
    var Fw = Uw(18),
      Dw = Uw(25),
      uw = Uw(1632),
      jw = Uw(1691);
    const pw = 3e4,
      ow = 1e3;

    function Lw() {
      return "visible" === document.visibilityState && "inGame" === Fw.d.get("gameState") && (0, uw.A)()
    }

    function Kw(ww, Pw) {
      (0, jw.n)() || function(ww, Pw, Uw) {
        let Fw = 0;
        const Dw = setInterval((() => {
          Pw() && (Fw += ow, Fw >= ww && (clearInterval(Dw), Uw()))
        }), ow)
      }(pw, Lw, (() => {
        Pw().then((() => {
          ww(`saved for the player after ${pw/1e3} s of play`), (0, jw.A)(), Dw.l.Kt("chat", {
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
  7568: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      installRenderDebug: () => yP,
      renderDebugPlayable: () => OP,
      startRenderDebug: () => RP,
      waitForDraw: () => cP
    });
    var Fw = Uw(2506),
      Dw = Uw(7573),
      uw = Uw(1691);
    const jw = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function pw(ww) {
      return 7 & ww
    }

    function ow(ww) {
      return ww >>> 11 & 1
    }

    function Lw(ww) {
      return [1 + (ww >>> 18 & 63), 1 + (ww >>> 24 & 63)]
    }

    function Kw(ww, Pw) {
      const [Uw, , Fw] = ww, Dw = pw(Fw), uw = function(ww, Pw, Uw) {
        return Pw + (1 === (22 >>> ww & 1) ? 4 - Uw : Uw) & 3
      }(Dw, ow(Fw), Pw), jw = Dw >>> 1, [Kw, tw] = Lw(Uw), ew = 1 === uw || 2 === uw ? Kw : 0, Qw = uw >= 2 ? tw : 0, hw = [63 & Uw, Uw >>> 6 & 63, Uw >>> 12 & 63];
      return hw[2 === jw ? 0 : 2] += ew, hw[1 === jw ? 0 : 1] += Qw, hw[1] += function(ww, Pw, Uw) {
        if (ww >>> 21 & 1) return 0;
        const Fw = Pw >>> 1 !== 1;
        return (Fw ? Uw >= 2 : 2 === Pw) ? -(ww >>> 12 & 15) / 16 : Fw ? (ww >>> 24 & 15) / 16 : 0
      }(Fw, Dw, uw), hw
    }

    function tw(ww) {
      const Pw = Math.max(...Lw(ww[0]));
      return 1 === Pw ? "1" : Pw <= 4 ? "2-4" : Pw <= 16 ? "5-16" : "17-64"
    }
    const ew = 16;

    function Qw(ww) {
      let Pw = 2166136261;
      for (let Uw = 0; Uw < ww.length; Uw++) Pw = Math.imul(Pw ^ ww[Uw], 16777619);
      return Pw >>> 0
    }

    function hw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Fw = Math.max(0, Pw - Uw),
        Dw = Math.min(ww.length, Pw + Uw),
        uw = [];
      for (let jw = Fw; jw < Dw; jw++) {
        const Uw = ww[jw].toString(16).padStart(2, "0");
        uw.push(jw === Pw ? `[${Uw}]` : Uw)
      }
      return uw.join(" ")
    }
    var Ew = Uw(7578);
    class Zw {
      constructor(ww, Pw) {
        this.print = ww, this.now = Pw, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Qt = [], this.dropped = 0
      }
      line(ww) {
        const Pw = this.now();
        if (Pw - this.second >= 1e3 && (this.second = Pw, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ww);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ww} (the last line here: the rest go to bloxdDebug.save())` : ww)
      }
      keep(ww) {
        this.sections++, this.store(ww)
      }
      store(ww) {
        this.Qt.push(`${new Date(Date.now()).toISOString()} ${ww}`), this.Qt.length > 2e4 && (this.Qt.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Qt].join("\n")
      }
    }
    let gw = null;

    function Ww() {
      if (null === gw) {
        const ww = new Zw((ww => {
          (0, uw.i)("render", ww)
        }), (() => performance.now()));
        (0, uw.h)("render", (() => ww.dump())), gw = ww
      }
      return gw
    }

    function nw(ww) {
      Ww().line(ww)
    }

    function sw(ww) {
      Ww().keep(ww)
    }

    function aw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ww.length <= Pw ? ww : `${ww.slice(0,Pw)}... (${ww.length-Pw} more characters)`
    }

    function Aw(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = Ew.P.pendingCheck;
      if (null === jw) return;
      const pw = "undefined" !== typeof WebGL2RenderingContext && ww instanceof WebGL2RenderingContext,
        ow = {
          gl: ww,
          program: Uw,
          call: Fw,
          Le: Dw,
          instances: uw,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (jw.draws.push(ow), pw) try {
        const Fw = function(ww) {
          const Pw = [],
            Uw = new Map,
            Fw = Math.min(16, ww.getParameter(Ew.k.MAX_VERTEX_ATTRIBS));
          for (let Dw = 0; Dw < Fw; Dw++) {
            if (!ww.getVertexAttrib(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Fw = ww.getVertexAttrib(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              uw = ww.getVertexAttribOffset(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_POINTER),
              jw = ww.getVertexAttrib(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_STRIDE),
              pw = ww.getVertexAttrib(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_SIZE),
              ow = ww.getVertexAttrib(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_TYPE),
              Lw = "VERTEX_ATTRIB_ARRAY_INTEGER" in ww && ww.getVertexAttrib(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_INTEGER),
              Kw = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ww ? ww.getVertexAttrib(Dw, Ew.k.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Uw.set(Dw, {
              buffer: Fw,
              offset: uw,
              stride: jw
            }), Pw.push(`@${Dw} buf#${(0,Ew.R)(Fw)} +${uw} stride ${jw} ${pw}x0x${ow.toString(16)}${Lw?" int":""} div ${Kw}`)
          }
          return {
            lines: Pw,
            byLocation: Uw
          }
        }(ww);
        if (ow.attributes = Fw.lines, "inst" === Uw.terrain) {
          const {
            group: Dw,
            chunk: pw
          } = function(ww, Pw, Uw) {
            const Fw = Pw.get(Ew.d),
              Dw = ww.getVertexAttrib(Ew.d, Ew.k.CURRENT_VERTEX_ATTRIB),
              uw = Fw ? `+${Fw.offset}` : Dw ? Array.from(Dw).slice(0, 3).join(",") : "?";
            let jw = Uw.groups.get(uw);
            return void 0 === jw && (jw = Uw.groups.size, Uw.groups.set(uw, jw)), {
              group: jw,
              chunk: uw
            }
          }(ww, Fw.byLocation, jw);
          ow.group = Dw, ow.chunk = pw;
          for (const ww of [Ew.H, Ew.r]) {
            var Lw;
            const Pw = null === (Lw = Fw.byLocation.get(ww)) || void 0 === Lw ? void 0 : Lw.buffer;
            Pw && ow.pages.push({
              kind: "buf",
              buffer: Pw
            })
          }! function(ww, Pw, Uw, Fw, Dw, uw, jw) {
            const pw = Fw.get(Ew.H),
              ow = jw.parts.get(uw);
            if (void 0 === ow && jw.parts.size >= Ew.t) return;
            const Lw = Math.min(Dw, Ew.B, Ew.x - (null !== ow && void 0 !== ow ? ow : 0));
            if (null === pw || void 0 === pw || !pw.buffer || Lw <= 0) return;
            const Kw = lw(ww, Pw, Uw);
            if (!Kw) return;
            const tw = pw.stride || 12,
              ew = mw(ww, pw.buffer, pw.offset, (Lw - 1) * tw + 12),
              Qw = new DataView(ew.buffer),
              hw = function(ww, Pw) {
                const Uw = function(ww) {
                    const Pw = zw.get(ww);
                    if (void 0 !== Pw && (null === Pw || ww.isProgram(Pw))) return Pw;
                    Ew.P.inProbe = !0;
                    let Uw = null;
                    try {
                      Uw = dw(ww, fw, Bw, "fed", "the record feed")
                    } finally {
                      Ew.P.inProbe = !1
                    }
                    return zw.set(ww, Uw), Uw
                  }(ww),
                  Fw = Uw ? Mw(ww, Uw, Pw, (() => {
                    ww.drawArraysInstanced(Ew.k.POINTS, 0, 1, Pw)
                  }), "decode probe input (the record feed)") : null;
                return Fw ? new Uint32Array(Fw.buffer) : null
              }(ww, Lw);
            hw || jw.fed.failed++;
            const Zw = Mw(ww, Kw, 4 * Lw, (() => {
              ww.drawArraysInstanced(Ew.k.POINTS, 0, 4, Lw)
            }));
            if (!Zw) return;
            jw.parts.set(uw, (null !== ow && void 0 !== ow ? ow : 0) + Lw);
            for (let Ew = 0; Ew < Lw; Ew++) {
              const ww = Ew * tw,
                Pw = [Qw.getUint32(ww, !0), Qw.getUint32(ww + 4, !0), Qw.getUint32(ww + 8, !0)],
                Uw = hw ? [hw[3 * Ew], hw[3 * Ew + 1], hw[3 * Ew + 2]] : Pw;
              hw && (jw.fed.records++, Uw.some(((ww, Uw) => ww !== Pw[Uw])) && (jw.fed.differing++, jw.fed.first.length < 8 && jw.fed.first.push(`part ${uw} instance ${Ew}: fed ${Uw.map(xw).join(" ")} buffer ${Pw.map(xw).join(" ")}`)));
              for (let Fw = 0; Fw < 4; Fw++) {
                const ww = 3 * (4 * Ew + Fw);
                jw.vertices.push({
                  record: Uw,
                  slot: Fw,
                  group: uw,
                  gpu: [Zw[ww], Zw[ww + 1], Zw[ww + 2]]
                })
              }
            }
          }(ww, Pw, Uw, Fw.byLocation, uw, Dw, jw)
        } else {
          const Fw = Yw(ww, Pw, 16),
            uw = Yw(ww, Pw, 8);
          for (const ww of [Fw, uw]) ww && ow.pages.push({
            kind: "tex",
            texture: ww
          });
          Fw && function(ww, Pw, Uw, Fw, Dw, uw) {
            if (uw.parts.size >= Ew.t) return;
            const jw = lw(ww, Pw, Uw);
            if (!jw) return;
            let pw = 6 * Ew.x;
            const ow = [];
            for (const [Qw, hw] of Dw) {
              const ww = Math.min(hw, pw, Math.max(6, 6 * Math.floor(Ew.x / Dw.length)));
              ww > 0 && (ow.push([Qw, ww]), pw -= ww)
            }
            const Lw = ow.reduce(((ww, Pw) => {
                let [, Uw] = Pw;
                return ww + Uw
              }), 0),
              Kw = Mw(ww, jw, Lw, (() => {
                for (const [Pw, Uw] of ow) ww.drawArrays(Ew.k.POINTS, Pw, Uw)
              }));
            if (!Kw) return;
            let tw = 0;
            for (const [Qw, hw] of ow) {
              const Pw = Math.floor(Qw / 6),
                Uw = Math.floor((Qw + hw - 1) / 6) - Pw + 1,
                Dw = Sw(ww, Fw, Ew.i, Pw, Uw);
              for (let ww = Qw; ww < Qw + hw; ww++, tw++) {
                var ew;
                const Uw = 4 * (Math.floor(ww / 6) - Pw),
                  Fw = [Dw[Uw], Dw[Uw + 1], Dw[Uw + 2]];
                uw.parts.set(Dw[Uw + 3], (null !== (ew = uw.parts.get(Dw[Uw + 3])) && void 0 !== ew ? ew : 0) + (ww % 6 === 0 ? 1 : 0)), uw.vertices.push({
                  record: Fw,
                  slot: Ew.h[ww % 6],
                  group: Dw[Uw + 3],
                  gpu: [Kw[3 * tw], Kw[3 * tw + 1], Kw[3 * tw + 2]]
                })
              }
            }
          }(ww, Pw, Uw, Fw, Dw, jw)
        }
      } catch (Kw) {
        nw(`decode probe failed on program ${(0,Ew.bb)(Uw)}: ${String(Kw)}`)
      }
    }

    function lw(ww, Pw, Uw) {
      if (void 0 !== Uw.probe) return Uw.probe && Hw(ww, Pw, Uw.probe), Uw.probe;
      Uw.probe = null, Ew.P.inProbe = !0;
      try {
        Uw.probe = function(ww, Pw) {
          return dw(ww, (0, Ew.Z)(Pw.vertex), Pw.fragment, Ew.z, `program ${(0,Ew.bb)(Pw)}'s twin`)
        }(ww, Uw)
      } finally {
        Ew.P.inProbe = !1
      }
      return Uw.probe && Hw(ww, Pw, Uw.probe), Uw.probe
    }

    function dw(ww, Pw, Uw, Fw, Dw) {
      const uw = [ww.createShader(Ew.k.VERTEX_SHADER), ww.createShader(Ew.k.FRAGMENT_SHADER)],
        jw = ww.createProgram();
      if (!jw || !uw[0] || !uw[1]) return null;
      ww.shaderSource(uw[0], Pw), ww.shaderSource(uw[1], Uw);
      for (const ow of uw) ww.compileShader(ow), ww.attachShader(jw, ow);
      ww.transformFeedbackVaryings(jw, [Fw], Ew.k.INTERLEAVED_ATTRIBS), ww.linkProgram(jw);
      for (const ow of uw) ww.deleteShader(ow);
      var pw;
      return ww.getProgramParameter(jw, Ew.k.LINK_STATUS) ? jw : (nw(`decode probe: ${Dw} failed to link: ${aw(null!==(pw=ww.getProgramInfoLog(jw))&&void 0!==pw?pw:"",300)}`), ww.deleteProgram(jw), null)
    }

    function Hw(ww, Pw, Uw) {
      const Fw = ww.getProgramParameter(Pw, Ew.k.ACTIVE_UNIFORM_BLOCKS);
      for (let pw = 0; pw < Fw; pw++) {
        const Fw = ww.getActiveUniformBlockName(Pw, pw),
          Dw = null === Fw ? Ew.k.INVALID_INDEX : ww.getUniformBlockIndex(Uw, Fw);
        Dw !== Ew.k.INVALID_INDEX && ww.uniformBlockBinding(Uw, Dw, ww.getActiveUniformBlockParameter(Pw, pw, Ew.k.UNIFORM_BLOCK_BINDING))
      }
      const Dw = ww.getParameter(Ew.k.CURRENT_PROGRAM);
      ww.useProgram(Uw);
      const uw = ww.getProgramParameter(Pw, Ew.k.ACTIVE_UNIFORMS),
        jw = ww.getActiveUniforms(Pw, [...Array(uw).keys()], Ew.k.UNIFORM_BLOCK_INDEX);
      for (let pw = 0; pw < uw; pw++) {
        const Fw = ww.getActiveUniform(Pw, pw);
        if (!Fw || -1 !== jw[pw]) continue;
        const Dw = Fw.name.replace(/\[0\]$/, "");
        for (let uw = 0; uw < Fw.size; uw++) {
          const jw = Fw.size > 1 ? `${Dw}[${uw}]` : Fw.name,
            pw = ww.getUniformLocation(Pw, jw),
            ow = ww.getUniformLocation(Uw, jw);
          pw && ow && qw(ww, ow, Fw.type, ww.getUniform(Pw, pw))
        }
      }
      ww.useProgram(Dw)
    }

    function qw(ww, Pw, Uw, Fw) {
      const Dw = ArrayBuffer.isView(Fw) ? Array.from(Fw) : [Number(Fw)];
      switch (Uw) {
        case Ew.k.FLOAT:
          return void ww.uniform1f(Pw, Dw[0]);
        case Ew.k.FLOAT_VEC2:
          return void ww.uniform2fv(Pw, Dw);
        case Ew.k.FLOAT_VEC3:
          return void ww.uniform3fv(Pw, Dw);
        case Ew.k.FLOAT_VEC4:
          return void ww.uniform4fv(Pw, Dw);
        case Ew.k.FLOAT_MAT3:
          return void ww.uniformMatrix3fv(Pw, !1, Dw);
        case Ew.k.FLOAT_MAT4:
          return void ww.uniformMatrix4fv(Pw, !1, Dw);
        case Ew.k.UNSIGNED_INT:
          return void ww.uniform1ui(Pw, Dw[0]);
        case Ew.k.UNSIGNED_INT_VEC2:
          return void ww.uniform2uiv(Pw, Dw);
        case Ew.k.UNSIGNED_INT_VEC3:
          return void ww.uniform3uiv(Pw, Dw);
        case Ew.k.UNSIGNED_INT_VEC4:
          return void ww.uniform4uiv(Pw, Dw);
        case Ew.k.INT_VEC2:
          return void ww.uniform2iv(Pw, Dw);
        case Ew.k.INT_VEC3:
          return void ww.uniform3iv(Pw, Dw);
        case Ew.k.INT_VEC4:
          return void ww.uniform4iv(Pw, Dw);
        default:
          ww.uniform1i(Pw, Dw[0])
      }
    }

    function Mw(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const uw = ww.getParameter(Ew.k.CURRENT_PROGRAM),
        jw = ww.getParameter(Ew.k.TRANSFORM_FEEDBACK_BINDING),
        pw = ww.getParameter(Ew.k.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        ow = ww.getParameter(Ew.k.COPY_READ_BUFFER_BINDING),
        Lw = ww.isEnabled(Ew.k.RASTERIZER_DISCARD),
        Kw = ww.createTransformFeedback(),
        tw = ww.createBuffer();
      Ew.P.inProbe = !0;
      try {
        const uw = ww.getError();
        uw !== Ew.k.NO_ERROR && nw(`GL error 0x${uw.toString(16)} pending before the decode probe (the renderer's)`), ww.useProgram(Pw), ww.bindTransformFeedback(Ew.k.TRANSFORM_FEEDBACK, Kw), ww.bindBuffer(Ew.k.TRANSFORM_FEEDBACK_BUFFER, tw), ww.bufferData(Ew.k.TRANSFORM_FEEDBACK_BUFFER, 12 * Uw, Ew.k.STREAM_READ), ww.bindBufferBase(Ew.k.TRANSFORM_FEEDBACK_BUFFER, 0, tw), ww.enable(Ew.k.RASTERIZER_DISCARD), ww.beginTransformFeedback(Ew.k.POINTS), Fw(), ww.endTransformFeedback(), ww.bindBufferBase(Ew.k.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const jw = ww.getError();
        if (jw !== Ew.k.NO_ERROR) return nw(`${Dw}: GL error 0x${jw.toString(16)} on the feedback draw`), null;
        const pw = new Float32Array(3 * Uw);
        return ww.bindBuffer(Ew.k.COPY_READ_BUFFER, tw), ww.getBufferSubData(Ew.k.COPY_READ_BUFFER, 0, pw), pw
      } finally {
        Lw || ww.disable(Ew.k.RASTERIZER_DISCARD), ww.bindTransformFeedback(Ew.k.TRANSFORM_FEEDBACK, jw), ww.bindBuffer(Ew.k.TRANSFORM_FEEDBACK_BUFFER, pw), ww.bindBuffer(Ew.k.COPY_READ_BUFFER, ow), ww.deleteTransformFeedback(Kw), ww.deleteBuffer(tw), ww.useProgram(uw), Ew.P.inProbe = !1
      }
    }

    function mw(ww, Pw, Uw, Fw) {
      const Dw = ww.getParameter(Ew.k.COPY_READ_BUFFER_BINDING),
        uw = new Uint8Array(Fw);
      return ww.bindBuffer(Ew.k.COPY_READ_BUFFER, Pw), ww.getBufferSubData(Ew.k.COPY_READ_BUFFER, Uw, uw), ww.bindBuffer(Ew.k.COPY_READ_BUFFER, Dw), uw
    }
    const fw = `#version 300 es\nlayout(location = ${Ew.H}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Bw = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      zw = new WeakMap;

    function Yw(ww, Pw, Uw) {
      const Fw = ww.getProgramParameter(Pw, Ew.k.ACTIVE_UNIFORMS),
        Dw = ww.getParameter(Ew.k.ACTIVE_TEXTURE);
      try {
        for (let Dw = 0; Dw < Fw; Dw++) {
          const Fw = ww.getActiveUniform(Pw, Dw);
          if ((null === Fw || void 0 === Fw ? void 0 : Fw.type) !== Ew.k.UNSIGNED_INT_SAMPLER_2D) continue;
          const uw = ww.getUniformLocation(Pw, Fw.name),
            jw = uw ? ww.getUniform(Pw, uw) : -1;
          if (jw < 0) continue;
          ww.activeTexture(Ew.k.TEXTURE0 + jw);
          const pw = ww.getParameter(Ew.k.TEXTURE_BINDING_2D);
          if (pw && Ew.M.get(pw) === Uw) return pw
        }
        return null
      } finally {
        ww.activeTexture(Dw)
      }
    }

    function Sw(ww, Pw, Uw, Fw, Dw) {
      const uw = new Uint32Array(4 * Dw),
        jw = ww.getParameter(Ew.k.READ_FRAMEBUFFER_BINDING),
        pw = ww.createFramebuffer();
      ww.bindFramebuffer(Ew.k.READ_FRAMEBUFFER, pw), ww.framebufferTexture2D(Ew.k.READ_FRAMEBUFFER, Ew.k.COLOR_ATTACHMENT0, Ew.k.TEXTURE_2D, Pw, 0);
      try {
        let Pw = 0;
        for (; Pw < Dw;) {
          const jw = Fw + Pw,
            pw = jw % Uw,
            ow = Math.min(Dw - Pw, Uw - pw);
          ww.readPixels(pw, Math.floor(jw / Uw), ow, 1, Ew.k.RGBA_INTEGER, Ew.k.UNSIGNED_INT, uw.subarray(4 * Pw, 4 * (Pw + ow))), Pw += ow
        }
      } finally {
        ww.bindFramebuffer(Ew.k.READ_FRAMEBUFFER, jw), ww.deleteFramebuffer(pw)
      }
      return uw
    }

    function iw(ww, Pw, Uw) {
      let Fw = 0,
        Dw = 0;
      for (let ow = 0; ow < Pw.bytes.length; ow += Ew.o) {
        Fw++;
        const ww = Math.min(ow + Ew.o, Pw.bytes.length);
        Qw(Pw.bytes.subarray(ow, ww)) !== Qw(Uw.subarray(ow, ww)) && Dw++
      }
      const uw = `${ww} ${Pw.bytes.length} B cpu ${Qw(Pw.bytes).toString(16)} gpu ${Qw(Uw).toString(16)}, ${Dw}/${Fw} blocks differ${Pw.missed?`, ${Pw.missed} GPU-side writes uncopied`:""}`;
      if (0 === Dw) return uw;
      const {
        count: jw,
        offsets: pw
      } = function(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Fw = Math.min(ww.length, Pw.length);
        let Dw = Math.abs(ww.length - Pw.length);
        const uw = [];
        for (let jw = 0; jw < Fw; jw++) ww[jw] !== Pw[jw] && (Dw++, uw.length < Uw && uw.push(jw));
        return {
          count: Dw,
          offsets: uw
        }
      }(Pw.bytes, Uw);
      return sw([`${uw}: ${jw} bytes differ`, ...pw.map((ww => `  +${ww}: cpu ${hw(Pw.bytes,ww)} | gpu ${hw(Uw,ww)}`))].join("\n")), `${uw}: ${jw} bytes differ, first at ${pw.join(", ")} (context in the saved file)`
    }

    function kw(ww) {
      if (0 === ww.vertices.length) return void nw(`decode probe (${ww.reason}): no terrain draw probed (${ww.draws.length} seen)`);
      const Pw = function(ww) {
          const Pw = new Map;
          for (const Fw of ww) {
            const ww = Pw.get(Fw.group);
            ww ? ww.push(Fw) : Pw.set(Fw.group, [Fw])
          }
          const Uw = {
            vertices: ww.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Fw, Dw] of Pw) {
            const ww = new Map,
              Pw = Dw.map((Pw => {
                const Uw = Kw(Pw.record, Pw.slot),
                  Fw = [Pw.gpu[0] - Uw[0], Pw.gpu[1] - Uw[1], Pw.gpu[2] - Uw[2]],
                  Dw = Fw.map((ww => Math.round(64 * ww))).join(","),
                  uw = ww.get(Dw);
                return uw ? uw.count++ : ww.set(Dw, {
                  count: 1,
                  offset: Fw
                }), Uw
              }));
            let uw = [0, 0, 0],
              jw = 0;
            for (const Uw of ww.values()) Uw.count > jw && (jw = Uw.count, uw = Uw.offset);
            Uw.translations.set(Fw, uw), Dw.forEach(((ww, Fw) => {
              var Dw;
              const jw = [Pw[Fw][0] + uw[0], Pw[Fw][1] + uw[1], Pw[Fw][2] + uw[2]];
              if (jw.every(((Pw, Uw) => {
                  return Fw = ww.gpu[Uw], Dw = Pw, Math.abs(Fw - Dw) <= Math.max(.001, 1e-6 * Math.abs(Dw));
                  var Fw, Dw
                }))) return;
              Uw.mismatches++, Uw.byDirection[pw(ww.record[2])]++, Uw.byDiagonal[ow(ww.record[2])]++;
              const Lw = tw(ww.record);
              Uw.byBand[Lw] = (null !== (Dw = Uw.byBand[Lw]) && void 0 !== Dw ? Dw : 0) + 1, Uw.first.length < ew && Uw.first.push({
                ...ww,
                expected: jw
              })
            }))
          }
          return Uw
        }(ww.vertices),
        Uw = Pw.byDirection.map(((ww, Pw) => ww ? `${jw[Pw]} ${ww}` : "")).filter(Boolean).join(" "),
        Fw = Object.entries(Pw.byBand).map((ww => {
          let [Pw, Uw] = ww;
          return `${Pw}: ${Uw}`
        })).join(" ");
      if (nw(`decode probe (${ww.reason}): ${Pw.mismatches}/${Pw.vertices} vertices differ from the CPU decode over ${ww.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Pw.mismatches ? ` by direction [${Uw}] diagonal [0: ${Pw.byDiagonal[0]} 1: ${Pw.byDiagonal[1]}] extent [${Fw}]` : "")), ww.fed.records > 0 || ww.fed.failed > 0) {
        nw(`decode probe input: ${ww.fed.differing}/${ww.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ww.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ww.fed.failed ? `; the feed failed on ${ww.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Pw of ww.fed.first) nw(`  ${Pw}`)
      }
      for (const Dw of Pw.first) {
        const [ww, Pw, Uw] = Dw.record;
        nw(`  mismatch part ${Dw.group} r0 ${ww.toString(16)} r1 ${Pw.toString(16)} r2 ${Uw.toString(16)} slot ${Dw.slot} (${jw[pw(Uw)]}): expected ${Dw.expected.map(Gw).join(",")} gpu ${Dw.gpu.map(Gw).join(",")}`)
      }
      sw(`decode probe translations: ${[...Pw.translations].map((ww=>{let[Pw,Uw]=ww;return`${Pw}: ${Uw.map(Gw).join(",")}`})).join("; ")}`)
    }

    function xw(ww) {
      return ww.toString(16)
    }

    function Gw(ww) {
      return Number.isInteger(ww) ? String(ww) : ww.toFixed(3)
    }

    function vw(ww) {
      return null !== Ew.P.pendingCheck ? Promise.resolve() : new Promise((Pw => {
        let Uw = !1;
        const Fw = {
          reason: ww,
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
        Ew.P.pendingCheck = Fw;
        const Dw = () => {
            Ew.P.pendingCheck = null;
            try {
              ! function(ww) {
                nw(`draw ranges (${ww.reason}): ${ww.terrainDraws} terrain draws in the frame, the first ${ww.draws.length} here`);
                for (const Pw of ww.draws) {
                  const ww = Pw.Le.slice(0, 8).map((ww => {
                      let [Pw, Uw] = ww;
                      return `${Pw}+${Uw}`
                    })).join(" "),
                    Uw = Pw.Le.length > 8 ? ` (+${Pw.Le.length-8} ranges)` : "";
                  nw(`  ${(0,Ew.bb)(Pw.program)} ${Pw.program.terrain} ${Pw.call} ${ww}${Uw} x${Pw.instances}${Pw.group>=0?` part ${Pw.group} chunk ${Pw.chunk}`:""} | ${Pw.attributes.join(" | ")}`)
                }
              }(Fw), kw(Fw);
              Fw.draws.some((ww => "undefined" !== typeof WebGL2RenderingContext && ww.gl instanceof WebGL2RenderingContext)) || 0 === Fw.draws.length ? function(ww) {
                const Pw = [],
                  Uw = new Map;
                for (const Fw of ww)
                  if ("undefined" !== typeof WebGL2RenderingContext && Fw.gl instanceof WebGL2RenderingContext)
                    for (const ww of Fw.pages) Uw.set("buf" === ww.kind ? ww.buffer : ww.texture, {
                      page: ww,
                      gl: Fw.gl
                    });
                for (const [Fw, {
                    page: Dw,
                    gl: uw
                  }] of Uw) {
                  const ww = Ew.db.get(Fw);
                  if (!ww) {
                    Pw.push(`${Dw.kind}#${(0,Ew.R)(Fw)}: no CPU copy (${Ew.P.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Dw.kind) {
                    Pw.push(iw(`buf#${ww.id}`, ww, mw(uw, Dw.buffer, 0, ww.bytes.length)));
                    continue
                  }
                  const Uw = Sw(uw, Dw.texture, ww.width, 0, ww.width * ww.height),
                    jw = 16 === ww.texelBytes ? new Uint8Array(Uw.buffer) : new Uint8Array(new Uint16Array(Uw).buffer);
                  Pw.push(iw(`tex#${ww.id} (${16===ww.texelBytes?"records":"light"})`, ww, jw))
                }
                for (const Fw of Pw) nw(`page readback ${Fw}`)
              }(Fw.draws) : nw("page readback: none on WebGL1 (no buffer readback)")
            } catch (ww) {
              nw(`check failed: ${String(ww)}`)
            }
            Pw()
          },
          uw = () => {
            if (Fw.draws.length > 0 && !Uw) return Uw = !0, void setTimeout(Dw, 0);
            Uw || requestAnimationFrame(uw)
          };
        requestAnimationFrame(uw), setTimeout((() => {
          Uw || (Uw = !0, Dw())
        }), 5e3)
      }))
    }
    var Cw = Uw(7584);
    let yw = !1;
    const Rw = new WeakMap,
      Ow = new WeakMap,
      Tw = new WeakMap,
      Jw = {
        gl: 0,
        lost: 0
      };
    let Vw = {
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
      rw = {
        buffer: 0,
        texture: 0
      },
      Iw = 0;

    function Xw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ww instanceof ArrayBuffer) return new Uint8Array(ww, Pw, Uw || void 0);
      if (!ArrayBuffer.isView(ww)) return null;
      const Fw = "BYTES_PER_ELEMENT" in ww ? ww.BYTES_PER_ELEMENT : 1,
        Dw = ww.byteOffset + Pw * Fw,
        uw = Uw ? Uw * Fw : ww.byteLength - Pw * Fw;
      return new Uint8Array(ww.buffer, Dw, Math.max(0, uw))
    }

    function Nw(ww, Pw) {
      const Uw = function(ww) {
        switch (ww) {
          case Ew.k.ARRAY_BUFFER:
            return Ew.k.ARRAY_BUFFER_BINDING;
          case Ew.k.ELEMENT_ARRAY_BUFFER:
            return Ew.k.ELEMENT_ARRAY_BUFFER_BINDING;
          case Ew.k.COPY_READ_BUFFER:
            return Ew.k.COPY_READ_BUFFER_BINDING;
          case Ew.k.COPY_WRITE_BUFFER:
            return Ew.k.COPY_WRITE_BUFFER_BINDING;
          case Ew.k.UNIFORM_BUFFER:
            return Ew.k.UNIFORM_BUFFER_BINDING;
          case Ew.k.PIXEL_UNPACK_BUFFER:
            return Ew.k.PIXEL_UNPACK_BUFFER_BINDING;
          case Ew.k.TRANSFORM_FEEDBACK_BUFFER:
            return Ew.k.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Pw);
      return Uw ? ww.getParameter(Uw) : null
    }

    function bw(ww) {
      const Pw = Ew.db.get(ww);
      Pw && (Ew.P.shadowBytes -= Pw.bytes.length, Ew.db.delete(ww))
    }

    function wP(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      bw(ww), Ew.P.shadowBytes + Pw > Ew.I ? Ew.P.uncopied++ : (Ew.P.shadowBytes += Pw, Ew.db.set(ww, {
        id: (0, Ew.R)(ww),
        bytes: new Uint8Array(Pw),
        width: Uw,
        height: Fw,
        texelBytes: Dw,
        missed: 0
      }))
    }

    function PP(ww, Pw) {
      for (const Uw of ["deleteBuffer", "deleteTexture"])(0, Cw.h)(ww, Uw, (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return Uw[0] && bw(Uw[0]), (0, Cw.d)(ww, this, Uw)
      }));
      (0, Cw.h)(ww, "shaderSource", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return Uw[0] && "string" === typeof Uw[1] && Rw.set(Uw[0], Uw[1]), (0, Cw.d)(ww, this, Uw)
      })), (0, Cw.h)(ww, "attachShader", (ww => function() {
        for (var Pw, Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        const uw = Fw[0],
          jw = null !== (Pw = Ow.get(uw)) && void 0 !== Pw ? Pw : [];
        return jw.push(Fw[1]), Ow.set(uw, jw), (0, Cw.d)(ww, this, Fw)
      })), (0, Cw.h)(ww, "linkProgram", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = (0, Cw.d)(ww, this, Uw);
        return Ew.P.inProbe || function(ww, Pw) {
          var Uw, Fw, Dw;
          "undefined" !== typeof HTMLCanvasElement && ww.canvas instanceof HTMLCanvasElement && function(ww) {
            if (pP.has(ww)) return;
            pP.add(ww);
            for (const Pw of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ww.addEventListener(Pw, (ww => {
              Jw.lost < Cw.b && (Jw.lost++, nw(`${Pw}${"statusMessage"in ww?`: ${String(ww.statusMessage)}`:""}`))
            }))
          }(ww.canvas);
          Ew.P.context ??= ww;
          const uw = null !== (Uw = Ow.get(Pw)) && void 0 !== Uw ? Uw : [];
          let jw = "",
            pw = "";
          for (const Kw of uw) {
            var ow;
            const ww = null !== (ow = Rw.get(Kw)) && void 0 !== ow ? ow : "";
            /\bgl_Position\b/.test(ww) ? jw = ww : pw = ww
          }
          const Lw = {
            id: (0, Ew.R)(Pw),
            name: null !== (Fw = null === (Dw = Ew.E.exec(jw)) || void 0 === Dw ? void 0 : Dw[1]) && void 0 !== Fw ? Fw : null,
            gl: ww,
            vertex: jw,
            fragment: pw,
            terrain: FP(jw),
            checked: !1,
            firstDraw: !1
          };
          if (Tw.set(Pw, Lw), Ew.V.push([Pw, Lw]), null !== Lw.terrain) {
            const Pw = uw.map((Pw => {
              var Uw;
              return null !== (Uw = ww.getShaderInfoLog(Pw)) && void 0 !== Uw ? Uw : ""
            })).filter((ww => "" !== ww.trim()));
            Pw.length > 0 && sw(`program ${(0,Ew.bb)(Lw)} (${Lw.terrain}) shader logs:\n${aw(Pw.join("\n"))}`)
          }
        }(this, Uw[0]), Dw
      })), (0, Cw.h)(ww, "bufferData", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = (0, Cw.d)(ww, this, Uw);
        if (!Ew.P.inProbe) {
          const ww = Nw(this, Uw[0]);
          if (ww) {
            var uw, jw, pw;
            const Pw = "number" === typeof Uw[1] ? null : Xw(Uw[1], null !== (uw = Uw[3]) && void 0 !== uw ? uw : 0, null !== (jw = Uw[4]) && void 0 !== jw ? jw : 0);
            var ow;
            if (wP(ww, "number" === typeof Uw[1] ? Uw[1] : null !== (pw = null === Pw || void 0 === Pw ? void 0 : Pw.length) && void 0 !== pw ? pw : 0), Pw) null === (ow = Ew.db.get(ww)) || void 0 === ow || ow.bytes.set(Pw)
          }
        }
        return Dw
      })), (0, Cw.h)(ww, "bufferSubData", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = (0, Cw.d)(ww, this, Uw);
        if (!Ew.P.inProbe) {
          var uw, jw;
          const ww = Nw(this, Uw[0]),
            Pw = ww ? Ew.db.get(ww) : void 0,
            Fw = Xw(Uw[2], null !== (uw = Uw[3]) && void 0 !== uw ? uw : 0, null !== (jw = Uw[4]) && void 0 !== jw ? jw : 0);
          if (Pw && Fw) {
            const ww = Uw[1];
            Pw.bytes.set(Fw.subarray(0, Math.max(0, Pw.bytes.length - ww)), ww), UP("buffer", Pw, ww, Fw.length)
          }
        }
        return Dw
      })), Pw && ((0, Cw.h)(ww, "copyBufferSubData", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = (0, Cw.d)(ww, this, Uw);
        if (!Ew.P.inProbe) {
          const [ww, Pw, Fw, Dw, uw] = Uw, jw = Nw(this, ww), pw = Nw(this, Pw), ow = jw ? Ew.db.get(jw) : void 0, Lw = pw ? Ew.db.get(pw) : void 0;
          Lw && (ow ? Lw.bytes.set(ow.bytes.slice(Fw, Fw + uw), Dw) : Lw.missed++)
        }
        return Dw
      })), (0, Cw.h)(ww, "texStorage2D", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = (0, Cw.d)(ww, this, Uw),
          [, , uw, jw, pw] = Uw;
        if (!Ew.P.inProbe && (uw === Ew.k.RGBA32UI || uw === Ew.k.RGBA16UI)) {
          const ww = this.getParameter(Ew.k.TEXTURE_BINDING_2D),
            Pw = uw === Ew.k.RGBA32UI ? 16 : 8;
          ww && (Ew.M.set(ww, Pw), wP(ww, jw * pw * Pw, jw, pw, Pw))
        }
        return Dw
      })), (0, Cw.h)(ww, "texSubImage2D", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = (0, Cw.d)(ww, this, Uw);
        return !Ew.P.inProbe && Uw.length >= 9 && Uw[0] === Ew.k.TEXTURE_2D && 0 === Uw[1] && function(ww, Pw) {
          var Uw;
          const Fw = ww.getParameter(Ew.k.TEXTURE_BINDING_2D),
            Dw = Fw ? Ew.db.get(Fw) : void 0;
          if (!Dw) return;
          const [, , uw, jw, pw, ow] = Pw;
          let Lw = Xw(Pw[8], null !== (Uw = Pw[9]) && void 0 !== Uw ? Uw : 0);
          if (null === Lw && "number" === typeof Pw[8]) {
            const Uw = Nw(ww, Ew.k.PIXEL_UNPACK_BUFFER),
              Fw = Uw ? Ew.db.get(Uw) : void 0;
            Lw = Fw ? Fw.bytes.subarray(Pw[8]) : null
          }
          if (null === Lw) return void Dw.missed++;
          const Kw = ww.getParameter(Ew.k.UNPACK_ROW_LENGTH) || pw,
            tw = ww.getParameter(Ew.k.UNPACK_SKIP_ROWS),
            ew = ww.getParameter(Ew.k.UNPACK_SKIP_PIXELS),
            Qw = Dw.texelBytes;
          for (let hw = 0; hw < ow; hw++) {
            const ww = ((tw + hw) * Kw + ew) * Qw,
              Pw = ((jw + hw) * Dw.width + uw) * Qw;
            Dw.bytes.set(Lw.subarray(ww, ww + pw * Qw), Pw)
          }
          UP("texture", Dw, (jw * Dw.width + uw) * Qw, pw * ow * Qw)
        }(this, Uw), Dw
      })), (0, Cw.h)(ww, "copyTexSubImage2D", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = Uw[0] === Ew.k.TEXTURE_2D ? this.getParameter(Ew.k.TEXTURE_BINDING_2D) : null,
          uw = Dw ? Ew.db.get(Dw) : void 0;
        return uw && uw.missed++, (0, Cw.d)(ww, this, Uw)
      })));
      for (const Uw of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Cw.h)(ww, Uw, (ww => function() {
        for (var Pw = arguments.length, Fw = new Array(Pw), Dw = 0; Dw < Pw; Dw++) Fw[Dw] = arguments[Dw];
        const uw = (0, Cw.d)(ww, this, Fw);
        return Ew.P.inProbe || uP(this, Uw, Fw), uw
      }));
      (0, Cw.h)(ww, "getExtension", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        const Dw = (0, Cw.d)(ww, this, Uw);
        return Dw && "object" === typeof Dw && function(ww, Pw, Uw) {
          const Fw = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Pw in Fw) || Uw.bloxdRenderDebug) return;
          Uw.bloxdRenderDebug = !0;
          for (const Dw of Fw[Pw]) {
            const Pw = Uw[Dw];
            "function" === typeof Pw && (Uw[Dw] = function() {
              for (var Fw = arguments.length, uw = new Array(Fw), jw = 0; jw < Fw; jw++) uw[jw] = arguments[jw];
              const pw = (0, Cw.d)(Pw, Uw, uw);
              return Ew.P.inProbe || uP(ww, Dw, uw), pw
            })
          }
        }(this, Uw[0], Dw), Dw
      }))
    }

    function UP(ww, Pw, Uw, Fw) {
      rw[ww] += Fw, Iw < 32 && Pw.bytes.length >= 1 << 20 && (Iw++, sw(`upload ${ww} #${Pw.id} +${Uw} ${Fw} B`))
    }

    function FP(ww) {
      if (!ww.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ww) || /in uvec3 _p2vs_location0\b/.test(ww) ? "inst" : "tex"
    }

    function DP(ww, Pw, Uw) {
      var Fw;
      if (Uw.checked) return;
      Uw.checked = !0;
      const Dw = ww.getProgramParameter(Pw, Ew.k.LINK_STATUS),
        uw = (null !== (Fw = ww.getProgramInfoLog(Pw)) && void 0 !== Fw ? Fw : "").trim();
      var jw;
      null === Uw.terrain && Dw || (nw(`program ${(0,Ew.bb)(Uw)} ${null!==(jw=Uw.terrain)&&void 0!==jw?jw:"other"} link ${Dw?"ok":"FAILED"}${uw?`: ${aw(uw,300)}`:""}`), uw && sw(`program ${(0,Ew.bb)(Uw)} link log:\n${aw(uw)}`))
    }

    function uP(ww, Pw, Uw) {
      var Fw;
      const Dw = ww.getParameter(Ew.k.CURRENT_PROGRAM),
        uw = Dw ? Tw.get(Dw) : void 0;
      if (!Dw || !uw) return;
      const jw = null !== (Fw = uw.terrain) && void 0 !== Fw ? Fw : "other",
        {
          Le: pw,
          instances: ow
        } = function(ww, Pw) {
          switch (ww) {
            case "drawArrays":
              return {
                Le: [
                  [Pw[1], Pw[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Le: [
                  [Pw[1], Pw[2]]
                ], instances: Pw[3]
              };
            case "drawElements":
              return {
                Le: [
                  [0, Pw[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Le: [
                  [0, Pw[1]]
                ], instances: Pw[4]
              };
            case "multiDrawArraysWEBGL": {
              const ww = Pw[1],
                Uw = Pw[3],
                Fw = Pw[2],
                Dw = Pw[4],
                uw = [];
              for (let jw = 0; jw < Pw[5]; jw++) uw.push([ww[Fw + jw], Uw[Dw + jw]]);
              return {
                Le: uw,
                instances: 1
              }
            }
            default:
              return {
                Le: [], instances: 0
              }
          }
        }(Pw, Uw),
        Lw = "inst" === uw.terrain ? ow : pw.reduce(((ww, Pw) => {
          let [, Uw] = Pw;
          return ww + Uw
        }), 0) / 6;
      if (Vw[jw].draws++, Vw[jw].faces += Lw, null === uw.terrain) return;
      if (Ew.P.context = ww, !uw.firstDraw) {
        uw.firstDraw = !0, DP(ww, Dw, uw), jP || (jP = !0, nw(function(ww) {
          var Pw;
          const Uw = ww.getParameter(Ew.k.DEPTH_FUNC),
            Fw = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Dw = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ww && ww.getParameter(Ew.k.DRAW_FRAMEBUFFER_BINDING)) {
            const Pw = ww;
            Dw = Pw.getFramebufferAttachmentParameter(Ew.k.DRAW_FRAMEBUFFER, Ew.k.DEPTH_ATTACHMENT, Ew.k.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Pw.getFramebufferAttachmentParameter(Ew.k.DRAW_FRAMEBUFFER,Ew.k.DEPTH_ATTACHMENT,Ew.k.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Pw.getFramebufferAttachmentParameter(Ew.k.DRAW_FRAMEBUFFER,Ew.k.DEPTH_ATTACHMENT,Ew.k.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const uw = ww.getParameter(Ew.k.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Pw=Fw[Uw])&&void 0!==Pw?Pw:`0x${Uw.toString(16)}`} clear ${uw}${516===Uw||518===Uw?" (reverse-Z)":""}, samples ${String(ww.getParameter(Ew.k.SAMPLES))}, ${Dw}`
        }(ww)));
        const Uw = ww.getError();
        Uw !== Ew.k.NO_ERROR && Jw.gl < Cw.b && (Jw.gl++, nw(`GL error 0x${Uw.toString(16)} after program ${(0,Ew.bb)(uw)}'s first terrain draw (${Pw})`))
      }
      const Kw = Ew.P.pendingCheck;
      null !== Kw && (Kw.terrainDraws++, Kw.draws.length < Cw.c && Aw(ww, Dw, uw, Pw, pw, ow))
    }
    let jP = !1;
    const pP = new WeakSet;
    var oP = Uw(6933),
      LP = Uw(7594);
    const KP = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let tP = !1;
    const eP = new WeakSet,
      QP = new WeakMap,
      hP = new WeakMap,
      EP = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let ZP = 0,
      gP = !1,
      WP = null,
      nP = {
        draws: 0,
        faces: 0
      };

    function sP(ww) {
      const Pw = globalThis[ww];
      return null === Pw || void 0 === Pw ? void 0 : Pw.prototype
    }

    function aP(ww) {
      return ww && "function" === typeof ww[Symbol.iterator] ? [...ww].sort().join(" ") : ""
    }

    function AP(ww, Pw) {
      const Uw = null !== ww && void 0 !== ww ? ww : {},
        Fw = null !== Pw && void 0 !== Pw ? Pw : Object.keys(Object.getPrototypeOf(Uw)).concat(Object.keys(Uw));
      return [...new Set(Fw)].filter((ww => "number" === typeof Uw[ww])).map((ww => `${ww} ${String(Uw[ww])}`)).join(", ")
    }

    function lP(ww, Pw) {
      var Uw;
      const Fw = null !== (Uw = Pw.vertex) && void 0 !== Uw ? Uw : {};
      if (Fw.module && eP.has(Fw.module)) {
        var Dw;
        const Uw = String(null !== (Dw = Fw.entryPoint) && void 0 !== Dw ? Dw : "");
        if (Uw.startsWith("vs_packed") && QP.set(ww, Uw), !gP) {
          var uw, jw, pw, ow, Lw;
          gP = !0;
          const ww = null !== (uw = Pw.depthStencil) && void 0 !== uw ? uw : {},
            Fw = null !== (jw = Pw.multisample) && void 0 !== jw ? jw : {},
            Dw = String(null !== (pw = ww.depthCompare) && void 0 !== pw ? pw : "");
          nw(`WebGPU terrain pipeline ${Uw}: depth ${String(null!==(ow=ww.format)&&void 0!==ow?ow:"none")} ${Dw}${Dw.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Lw=Fw.count)&&void 0!==Lw?Lw:1)}`)
        }
      }
    }

    function dP(ww) {
      (0, Cw.h)(ww, "setPipeline", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return hP.set(this, Uw[0]), (0, Cw.d)(ww, this, Uw)
      }));
      for (const Pw of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Cw.h)(ww, Pw, (ww => function() {
        const Uw = hP.get(this),
          Fw = Uw ? QP.get(Uw) : void 0;
        for (var Dw = arguments.length, uw = new Array(Dw), jw = 0; jw < Dw; jw++) uw[jw] = arguments[jw];
        return void 0 !== Fw && HP(Pw, Fw, uw), (0, Cw.d)(ww, this, uw)
      }))
    }

    function HP(ww, Pw, Uw) {
      var Fw;
      (nP.draws++, "draw" === ww || "drawIndexed" === ww) && (nP.faces += Uw[0] * (null !== (Fw = Uw[1]) && void 0 !== Fw ? Fw : 1) / 6);
      if (null !== WP && WP.length < Cw.c) {
        const Fw = ("draw" === ww ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ww ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Pw, Fw) => {
          const Dw = ww.endsWith("Indirect") ? Uw[1] : Uw[Fw];
          return `${Pw} ${String(null!==Dw&&void 0!==Dw?Dw:"instances"===Pw?1:0)}`
        }));
        WP.push(`  ${Pw} ${ww} ${Fw.join(" ")}`)
      }
    }

    function qP() {
      if (tP || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      tP = !0, (0, Cw.h)(sP("GPU"), "requestAdapter", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return (0, Cw.d)(ww, this, Uw).then((ww => {
          var Pw;
          ww ? function(ww) {
            var Pw;
            const Uw = null !== (Pw = ww.info) && void 0 !== Pw ? Pw : {};
            nw(`WebGPU adapter ${["vendor","architecture","device","description"].map((ww=>{var Pw;return`${ww} "${String(null!==(Pw=Uw[ww])&&void 0!==Pw?Pw:"")}"`})).join(" ")}${ww.isFallbackAdapter?" (fallback)":""}`), nw(`WebGPU adapter features ${aP(ww.features)}`), nw(`WebGPU adapter limits ${AP(ww.limits,KP)}`), sw(`WebGPU adapter all limits ${AP(ww.limits,null)}`)
          }(ww) : nw(`WebGPU requestAdapter(${JSON.stringify(null!==(Pw=Uw[0])&&void 0!==Pw?Pw:{})}) gave none`);
          return ww
        }))
      })), (0, Cw.h)(sP("GPUAdapter"), "requestDevice", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return (0, Cw.d)(ww, this, Uw).then((ww => (function(ww) {
          nw(`WebGPU device features ${aP(ww.features)}`), nw(`WebGPU device limits ${AP(ww.limits,KP)}`), ww.addEventListener("uncapturederror", (ww => {
            if (EP.uncaptured < Cw.b) {
              var Pw, Uw, Fw;
              EP.uncaptured++;
              const Dw = ww.error;
              nw(`WebGPU uncaptured ${null!==(Pw=null===Dw||void 0===Dw||null===(Uw=Dw.constructor)||void 0===Uw?void 0:Uw.name)&&void 0!==Pw?Pw:"error"}: ${aw(String(null!==(Fw=null===Dw||void 0===Dw?void 0:Dw.message)&&void 0!==Fw?Fw:""),600)}`)
            }
          }));
          const Pw = ww.lost;
          null === Pw || void 0 === Pw || Pw.then((ww => {
            var Pw;
            nw(`WebGPU device lost (${String(ww.reason)}): ${aw(String(null!==(Pw=ww.message)&&void 0!==Pw?Pw:""),600)}`)
          }))
        }(ww), ww)), (ww => {
          throw nw(`WebGPU requestDevice failed: ${String(ww)}`), ww
        }))
      }));
      const ww = sP("GPUDevice");
      (0, Cw.h)(ww, "createShaderModule", (ww => function() {
        for (var Pw, Uw, Fw = arguments.length, Dw = new Array(Fw), uw = 0; uw < Fw; uw++) Dw[uw] = arguments[uw];
        const jw = (0, Cw.d)(ww, this, Dw);
        return function(ww, Pw) {
          const Uw = Pw.includes("decodeQuad");
          Uw && eP.add(ww);
          const Fw = ww.getCompilationInfo;
          null === Fw || void 0 === Fw || Fw.call(ww).then((ww => {
            if (0 === ww.messages.length && !Uw) return;
            const Pw = {};
            for (const Uw of ww.messages) {
              var Fw;
              Pw[String(Uw.type)] = (null !== (Fw = Pw[String(Uw.type)]) && void 0 !== Fw ? Fw : 0) + 1
            }
            const Dw = ww.messages.map((ww => `${String(ww.type)} ${String(ww.lineNum)}:${String(ww.linePos)} ${String(ww.message)}`)).join("\n");
            EP.compile < Cw.b && (EP.compile++, nw(`WebGPU ${Uw?"terrain ":""}shader module compiled: ${JSON.stringify(Pw)}${Dw?` first: ${aw(Dw.split("\n")[0],300)}`:""}`)), Dw && sw(`WebGPU shader module messages:\n${aw(Dw)}`)
          }))
        }(jw, String(null !== (Pw = (null !== (Uw = Dw[0]) && void 0 !== Uw ? Uw : {}).code) && void 0 !== Pw ? Pw : "")), jw
      })), (0, Cw.h)(ww, "createRenderPipeline", (ww => function() {
        for (var Pw, Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        const uw = (0, Cw.d)(ww, this, Fw);
        return lP(uw, null !== (Pw = Fw[0]) && void 0 !== Pw ? Pw : {}), uw
      })), (0, Cw.h)(ww, "createRenderPipelineAsync", (ww => function() {
        for (var Pw = arguments.length, Uw = new Array(Pw), Fw = 0; Fw < Pw; Fw++) Uw[Fw] = arguments[Fw];
        return (0, Cw.d)(ww, this, Uw).then((ww => {
          var Pw;
          return lP(ww, null !== (Pw = Uw[0]) && void 0 !== Pw ? Pw : {}), ww
        }), (ww => {
          var Pw;
          throw function(ww, Pw) {
            var Uw, Fw, Dw;
            if (EP.rejected >= Cw.b) return;
            EP.rejected++;
            const {
              reason: uw,
              message: jw
            } = null !== Pw && void 0 !== Pw ? Pw : {}, pw = String(null !== (Uw = (null !== (Fw = ww.vertex) && void 0 !== Fw ? Fw : {}).entryPoint) && void 0 !== Uw ? Uw : "");
            nw(`WebGPU pipeline "${String(null!==(Dw=ww.label)&&void 0!==Dw?Dw:"")}" ${pw} rejected (${String(null!==uw&&void 0!==uw?uw:"no reason")}): ${aw(String(null!==jw&&void 0!==jw?jw:Pw),600)}`)
          }(null !== (Pw = Uw[0]) && void 0 !== Pw ? Pw : {}, ww), ww
        }))
      })), (0, Cw.h)(sP("GPUCanvasContext"), "configure", (ww => function() {
        for (var Pw, Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        const uw = null !== (Pw = Fw[0]) && void 0 !== Pw ? Pw : {};
        var jw, pw;
        ZP++ < 3 && nw(`WebGPU canvas ${String(uw.format)} ${String(null!==(jw=uw.colorSpace)&&void 0!==jw?jw:"srgb")} alpha ${String(null!==(pw=uw.alphaMode)&&void 0!==pw?pw:"opaque")}`);
        return (0, Cw.d)(ww, this, Fw)
      })), dP(sP("GPURenderPassEncoder")), dP(sP("GPURenderBundleEncoder"))
    }
    const MP = 1e4,
      mP = 6e4,
      fP = 5e3,
      BP = 3e3,
      zP = 100;
    let YP = null,
      SP = !1,
      iP = {
        ...oP.e
      },
      kP = !1,
      xP = null,
      GP = 0,
      vP = () => {};
    const CP = new Promise((ww => {
      vP = ww
    }));

    function yP() {
      var ww;
      SP || (SP = !0, iP = Object.assign(window.bloxdRenderDebug ??= {
        ...oP.e
      }, {
        faceCull: "0" === (0, uw.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ww = (0, uw.k)("adrenoProbe")) && void 0 !== ww ? ww : ""
      }), nw("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), yw || "undefined" === typeof window || (yw = !0, "undefined" !== typeof WebGL2RenderingContext && PP(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && PP(WebGLRenderingContext.prototype, !1)), qP(), (0, uw.c)("renderProbe", (() => {
        VP("console")
      })), TP(), setInterval(IP, fP))
    }

    function RP(ww) {
      var Pw, Uw;
      yP(), YP = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.backend) && void 0 !== Pw ? Pw : null;
      const Fw = `, renderer param ${null!==(Uw=(0,uw.k)("renderer"))&&void 0!==Uw?Uw:"none"}, faceCull ${"0"===iP.faceCull?"off (whole parts)":"on"}, adrenoProbe ${iP.adrenoProbe||"none"}`;
      nw(`${(0,LP.b)(ww)}${null===ww?"":Fw}`)
    }

    function OP() {
      const ww = performance.now(),
        Pw = cP(CP, MP, mP).then((Pw => VP(`${Math.round((performance.now()-ww)/1e3)} s after playable${Pw?"":", no terrain drawn yet"}`)));
      (0, Dw.d)(nw, (async () => {
        await Pw, await xP
      }))
    }
    async function cP(ww, Pw, Uw) {
      const Dw = (0, Fw.d)(Uw).then((() => !1));
      return await (0, Fw.d)(Pw), Promise.race([ww.then((() => !0)), Dw])
    }

    function TP() {
      requestAnimationFrame((() => {
        GP++, TP()
      }))
    }

    function JP() {
      var ww, Pw, Uw;
      if (kP) return;
      (kP = !0, nw(`renderer caps ${null!==(ww=iP.caps)&&void 0!==ww?ww:"(not noted)"}; terrain fetch ${null!==(Pw=iP.fetch)&&void 0!==Pw?Pw:"(not noted)"}`), iP.adrenoProbe) && nw(`adrenoProbe ${iP.adrenoProbe} asked; in force (storage fetch only): ${null!==(Uw=iP.probe)&&void 0!==Uw?Uw:"(not noted)"}`);
      const Fw = Ew.P.context;
      if (Fw) {
        for (const ww of function(ww) {
            var Pw;
            const Uw = [],
              Fw = ww.getExtension("WEBGL_debug_renderer_info"),
              Dw = Fw ? ww.getParameter(Fw.UNMASKED_VENDOR_WEBGL) : "(masked)",
              uw = Fw ? ww.getParameter(Fw.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Uw.push(`GL ${String(ww.getParameter(ww.VERSION))} | ${String(ww.getParameter(ww.SHADING_LANGUAGE_VERSION))} | ${String(ww.getParameter(ww.VENDOR))} / ${String(ww.getParameter(ww.RENDERER))}`), Uw.push(`GL unmasked ${Dw} / ${uw}`);
            const jw = [
              ["MAX_TEXTURE_SIZE", ww.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ww.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ww.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ww.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ww.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ww.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ww.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ww && jw.push(["MAX_UNIFORM_BLOCK_SIZE", ww.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ww.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ww.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ww.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Uw.push(`GL limits ${jw.map((Pw=>{let[Uw,Fw]=Pw;return`${Uw} ${String(ww.getParameter(Fw))}`})).join(", ")}`);
            const pw = (Pw, Uw) => {
              const Fw = ww.getShaderPrecisionFormat(Pw, ww.HIGH_FLOAT),
                Dw = ww.getShaderPrecisionFormat(Pw, ww.HIGH_INT);
              return `${Uw} highp float ${Fw?`${Fw.rangeMin}/${Fw.rangeMax}/${Fw.precision}`:"?"} int ${Dw?`${Dw.rangeMin}/${Dw.rangeMax}/${Dw.precision}`:"?"}`
            };
            Uw.push(`GL precision ${pw(ww.VERTEX_SHADER,"VS")}, ${pw(ww.FRAGMENT_SHADER,"FS")}`);
            const ow = ww.getContextAttributes();
            return Uw.push(`GL context ${JSON.stringify(ow)} drawingBuffer ${ww.drawingBufferWidth}x${ww.drawingBufferHeight}${"drawingBufferFormat"in ww?` format 0x${Number(ww.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ww?` ${String(ww.drawingBufferColorSpace)}`:""}`), Uw.push(`GL extensions ${(null!==(Pw=ww.getSupportedExtensions())&&void 0!==Pw?Pw:[]).join(" ")}`), Uw
          }(Fw)) nw(ww);
        ! function() {
          if (!Ew.P.context) return;
          let ww = 0,
            Pw = 0;
          for (const [Uw, Fw] of Ew.V) !Fw.gl.isContextLost() && Fw.gl.isProgram(Uw) && (Pw++, DP(Fw.gl, Uw, Fw), null !== Fw.terrain && ww++);
          nw(`programs: ${Pw} live of ${Ew.V.length} linked, ${ww} packed terrain; CPU page copies ${Math.round(Ew.P.shadowBytes/1048576)} MiB (${Ew.P.uncopied} over budget)`)
        }()
      }
    }

    function VP(ww) {
      return xP ??= async function(ww) {
        JP(), "webgpu" === YP ? (rP(), "1" === iP.slotCheck && nw("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), iP.slotCheck = "1", await
          function(ww) {
            if (null !== WP) return Promise.resolve();
            const Pw = [];
            return WP = Pw, new Promise((Uw => {
              setTimeout((() => {
                WP = null, nw(`WebGPU draw ranges (${ww}): ${Pw.length} terrain draws recorded in a second (first ${Cw.c}; bundles replay without new ones)`);
                for (const ww of Pw) nw(ww);
                Uw()
              }), 1e3)
            }))
          }(ww), await async function() {
            if (await (0, oP.j)(iP, "slotCheck", ["1"], BP, zP), "1" === iP.slotCheck) return void nw(`slot check: no answer in ${BP} ms (only the storage fetch has one; a later answer logs on its own)`);
            rP()
          }()) : await vw(ww);
        nw(`check (${ww}) done: bloxdDebug.save() downloads it all`)
      }(ww).catch((Pw => {
        nw(`check (${ww}) failed: ${String(Pw)}`)
      })).finally((() => {
        xP = null
      })), xP
    }

    function rP() {
      void 0 !== iP.slotCheck && "1" !== iP.slotCheck && (nw(iP.slotCheck), delete iP.slotCheck)
    }

    function IP() {
      const ww = ww => GP ? (ww / GP).toFixed(1) : "0",
        Pw = function() {
          const ww = nP;
          return nP = {
            draws: 0,
            faces: 0
          }, ww
        }(),
        Uw = function() {
          const ww = Vw;
          return Vw = {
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
          }, ww
        }(),
        Fw = function() {
          const ww = rw;
          return rw = {
            buffer: 0,
            texture: 0
          }, ww
        }();
      rP(), ("webgpu" === YP ? Pw.draws : Uw.inst.draws + Uw.tex.draws) > 0 && vP();
      const Dw = "webgpu" === YP ? [`terrain ${ww(Pw.draws)} draws ${ww(Pw.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ww => Uw[ww].draws > 0)).map((Pw => `${Pw} ${ww(Uw[Pw].draws)} draws ${ww(Uw[Pw].faces)} faces a frame`));
      nw(`${GP} frames: ${Dw.join(", ")||"no draws"}; uploaded ${Math.round(Fw.buffer/1024)} KiB to buffers, ${Math.round(Fw.texture/1024)} KiB to data textures`), GP = 0
    }
  },
  7578: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => Qw,
      E: () => Zw,
      H: () => jw,
      I: () => hw,
      M: () => sw,
      P: () => aw,
      R: () => dw,
      V: () => Ww,
      Z: () => uw,
      bb: () => gw,
      d: () => ow,
      db: () => nw,
      h: () => Lw,
      i: () => Kw,
      k: () => Fw,
      o: () => Ew,
      r: () => pw,
      t: () => tw,
      x: () => ew,
      z: () => Dw
    });
    const Fw = {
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
      Dw = "_vs2fs_location0";

    function uw(ww) {
      return ww.replace(`\nvec3 ${Dw} = vec3(0);\n`, `\nout vec3 ${Dw};\n`)
    }
    const jw = 0,
      pw = 4,
      ow = 6,
      Lw = [0, 1, 2, 0, 2, 3],
      Kw = 2048,
      tw = 4,
      ew = 256,
      Qw = 64,
      hw = 268435456,
      Ew = 65536,
      Zw = /^#version [^\n]*\/\/ program (\S+)$/m;

    function gw(ww) {
      return null === ww.name ? `#${ww.id}` : `#${ww.id} ${ww.name}`
    }
    const Ww = [],
      nw = new WeakMap,
      sw = new WeakMap,
      aw = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Aw = 1;
    const lw = new WeakMap;

    function dw(ww) {
      if (null === ww) return 0;
      let Pw = lw.get(ww);
      return void 0 === Pw && (Pw = Aw++, lw.set(ww, Pw)), Pw
    }
  },
  7584: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => uw,
      d: () => jw,
      h: () => pw
    });
    var Fw = Uw(7592);
    const Dw = 20,
      uw = 24,
      jw = Reflect.apply;

    function pw(ww, Pw, Uw) {
      if (!ww) return;
      const Dw = ww[Pw];
      if ("function" === typeof Dw) {
        const uw = Uw(Dw);
        ww[Pw] = uw, (0, Fw.i)(uw, Dw)
      }
    }
  },
  7594: (ww, Pw, Uw) => {
    function Fw(ww) {
      if (null === ww) return "backend: none picked (no renderer build)";
      const Pw = ww.adapter ? `${ww.adapter.vendor}/${ww.adapter.architecture}` : "none";
      return `backend ${ww.backend}: reason ${ww.reason}, source ${ww.source}, adapter ${Pw}`
    }
    Uw.d(Pw, {
      b: () => Fw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);