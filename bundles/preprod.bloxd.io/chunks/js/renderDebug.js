export const id = 63;
export const ids = [63];
export const modules = {
  6645: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Ab
    });
    var Yb = Qb(23),
      Vb = Qb(30),
      Hb = Qb(1577),
      Sb = Qb(4419);
    const rb = 3e4,
      fb = 1e3;

    function mb() {
      return "visible" === document.visibilityState && "inGame" === Yb.c.get("gameState") && (0, Hb.D)()
    }

    function Ab(bb, Lb) {
      (0, Sb.r)() || function(bb, Lb, Qb) {
        let Yb = 0;
        const Vb = setInterval((() => {
          Lb() && (Yb += fb, Yb >= bb && (clearInterval(Vb), Qb()))
        }), fb)
      }(rb, mb, (() => {
        Lb().then((() => {
          bb(`saved for the player after ${rb/1e3} s of play`), (0, Sb.E)(), Vb.i.YF("chat", {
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
  6638: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      installRenderDebug: () => CL,
      renderDebugPlayable: () => uL,
      startRenderDebug: () => qL,
      waitForDraw: () => cL
    });
    var Yb = Qb(2288),
      Vb = Qb(6645),
      Hb = Qb(4419);
    const Sb = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function rb(bb) {
      return 7 & bb
    }

    function fb(bb) {
      return bb >>> 11 & 1
    }

    function mb(bb) {
      return [1 + (bb >>> 18 & 63), 1 + (bb >>> 24 & 63)]
    }

    function Ab(bb, Lb) {
      const [Qb, , Yb] = bb, Vb = rb(Yb), Hb = function(bb, Lb, Qb) {
        return Lb + (1 === (22 >>> bb & 1) ? 4 - Qb : Qb) & 3
      }(Vb, fb(Yb), Lb), Sb = Vb >>> 1, [Ab, Fb] = mb(Qb), wb = 1 === Hb || 2 === Hb ? Ab : 0, Xb = Hb >= 2 ? Fb : 0, Gb = [63 & Qb, Qb >>> 6 & 63, Qb >>> 12 & 63];
      return Gb[2 === Sb ? 0 : 2] += wb, Gb[1 === Sb ? 0 : 1] += Xb, Gb[1] += function(bb, Lb, Qb) {
        if (bb >>> 21 & 1) return 0;
        const Yb = Lb >>> 1 !== 1;
        return (Yb ? Qb >= 2 : 2 === Lb) ? -(bb >>> 12 & 15) / 16 : Yb ? (bb >>> 24 & 15) / 16 : 0
      }(Yb, Vb, Hb), Gb
    }

    function Fb(bb) {
      const Lb = Math.max(...mb(bb[0]));
      return 1 === Lb ? "1" : Lb <= 4 ? "2-4" : Lb <= 16 ? "5-16" : "17-64"
    }
    const wb = 16;

    function Xb(bb) {
      let Lb = 2166136261;
      for (let Qb = 0; Qb < bb.length; Qb++) Lb = Math.imul(Lb ^ bb[Qb], 16777619);
      return Lb >>> 0
    }

    function Gb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Yb = Math.max(0, Lb - Qb),
        Vb = Math.min(bb.length, Lb + Qb),
        Hb = [];
      for (let Sb = Yb; Sb < Vb; Sb++) {
        const Qb = bb[Sb].toString(16).padStart(2, "0");
        Hb.push(Sb === Lb ? `[${Qb}]` : Qb)
      }
      return Hb.join(" ")
    }
    var Tb = Qb(6648);
    class kb {
      constructor(bb, Lb) {
        this.print = bb, this.now = Lb, this.shown = 0, this.zA = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.SF = [], this.dropped = 0
      }
      line(bb) {
        const Lb = this.now();
        if (Lb - this.second >= 1e3 && (this.second = Lb, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.zA++, void this.store(bb);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${bb} (the last line here: the rest go to bloxdDebug.save())` : bb)
      }
      keep(bb) {
        this.sections++, this.store(bb)
      }
      store(bb) {
        this.SF.push(`${new Date(Date.now()).toISOString()} ${bb}`), this.SF.length > 2e4 && (this.SF.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.zA} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.SF].join("\n")
      }
    }
    let ib = null;

    function ab() {
      if (null === ib) {
        const bb = new kb((bb => {
          (0, Hb.j)("render", bb)
        }), (() => performance.now()));
        (0, Hb.f)("render", (() => bb.dump())), ib = bb
      }
      return ib
    }

    function lb(bb) {
      ab().line(bb)
    }

    function Nb(bb) {
      ab().keep(bb)
    }

    function sb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return bb.length <= Lb ? bb : `${bb.slice(0,Lb)}... (${bb.length-Lb} more characters)`
    }

    function xb(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = Tb.F.pendingCheck;
      if (null === Sb) return;
      const rb = "undefined" !== typeof WebGL2RenderingContext && bb instanceof WebGL2RenderingContext,
        fb = {
          gl: bb,
          program: Qb,
          call: Yb,
          mk: Vb,
          instances: Hb,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Sb.draws.push(fb), rb) try {
        const Yb = function(bb) {
          const Lb = [],
            Qb = new Map,
            Yb = Math.min(16, bb.getParameter(Tb.i.MAX_VERTEX_ATTRIBS));
          for (let Vb = 0; Vb < Yb; Vb++) {
            if (!bb.getVertexAttrib(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Yb = bb.getVertexAttrib(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Hb = bb.getVertexAttribOffset(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_POINTER),
              Sb = bb.getVertexAttrib(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_STRIDE),
              rb = bb.getVertexAttrib(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_SIZE),
              fb = bb.getVertexAttrib(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_TYPE),
              mb = "VERTEX_ATTRIB_ARRAY_INTEGER" in bb && bb.getVertexAttrib(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_INTEGER),
              Ab = "VERTEX_ATTRIB_ARRAY_DIVISOR" in bb ? bb.getVertexAttrib(Vb, Tb.i.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Qb.set(Vb, {
              buffer: Yb,
              offset: Hb,
              stride: Sb
            }), Lb.push(`@${Vb} buf#${(0,Tb.G)(Yb)} +${Hb} stride ${Sb} ${rb}x0x${fb.toString(16)}${mb?" int":""} div ${Ab}`)
          }
          return {
            lines: Lb,
            byLocation: Qb
          }
        }(bb);
        if (fb.attributes = Yb.lines, "inst" === Qb.terrain) {
          const {
            group: Vb,
            chunk: rb
          } = function(bb, Lb, Qb) {
            const Yb = Lb.get(Tb.c),
              Vb = bb.getVertexAttrib(Tb.c, Tb.i.CURRENT_VERTEX_ATTRIB),
              Hb = Yb ? `+${Yb.offset}` : Vb ? Array.from(Vb).slice(0, 3).join(",") : "?";
            let Sb = Qb.groups.get(Hb);
            return void 0 === Sb && (Sb = Qb.groups.size, Qb.groups.set(Hb, Sb)), {
              group: Sb,
              chunk: Hb
            }
          }(bb, Yb.byLocation, Sb);
          fb.group = Vb, fb.chunk = rb;
          for (const bb of [Tb.B, Tb.n]) {
            var mb;
            const Lb = null === (mb = Yb.byLocation.get(bb)) || void 0 === mb ? void 0 : mb.buffer;
            Lb && fb.pages.push({
              kind: "buf",
              buffer: Lb
            })
          }! function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
            const rb = Yb.get(Tb.B),
              fb = Sb.parts.get(Hb);
            if (void 0 === fb && Sb.parts.size >= Tb.q) return;
            const mb = Math.min(Vb, Tb.x, Tb.s - (null !== fb && void 0 !== fb ? fb : 0));
            if (null === rb || void 0 === rb || !rb.buffer || mb <= 0) return;
            const Ab = zb(bb, Lb, Qb);
            if (!Ab) return;
            const Fb = rb.stride || 12,
              wb = Kb(bb, rb.buffer, rb.offset, (mb - 1) * Fb + 12),
              Xb = new DataView(wb.buffer),
              Gb = function(bb, Lb) {
                const Qb = function(bb) {
                    const Lb = ob.get(bb);
                    if (void 0 !== Lb && (null === Lb || bb.isProgram(Lb))) return Lb;
                    Tb.F.inProbe = !0;
                    let Qb = null;
                    try {
                      Qb = Pb(bb, pb, Mb, "fed", "the record feed")
                    } finally {
                      Tb.F.inProbe = !1
                    }
                    return ob.set(bb, Qb), Qb
                  }(bb),
                  Yb = Qb ? eb(bb, Qb, Lb, (() => {
                    bb.drawArraysInstanced(Tb.i.POINTS, 0, 1, Lb)
                  }), "decode probe input (the record feed)") : null;
                return Yb ? new Uint32Array(Yb.buffer) : null
              }(bb, mb);
            Gb || Sb.fed.failed++;
            const kb = eb(bb, Ab, 4 * mb, (() => {
              bb.drawArraysInstanced(Tb.i.POINTS, 0, 4, mb)
            }));
            if (!kb) return;
            Sb.parts.set(Hb, (null !== fb && void 0 !== fb ? fb : 0) + mb);
            for (let Tb = 0; Tb < mb; Tb++) {
              const bb = Tb * Fb,
                Lb = [Xb.getUint32(bb, !0), Xb.getUint32(bb + 4, !0), Xb.getUint32(bb + 8, !0)],
                Qb = Gb ? [Gb[3 * Tb], Gb[3 * Tb + 1], Gb[3 * Tb + 2]] : Lb;
              Gb && (Sb.fed.records++, Qb.some(((bb, Qb) => bb !== Lb[Qb])) && (Sb.fed.differing++, Sb.fed.first.length < 8 && Sb.fed.first.push(`part ${Hb} instance ${Tb}: fed ${Qb.map(Bb).join(" ")} buffer ${Lb.map(Bb).join(" ")}`)));
              for (let Yb = 0; Yb < 4; Yb++) {
                const bb = 3 * (4 * Tb + Yb);
                Sb.vertices.push({
                  record: Qb,
                  slot: Yb,
                  group: Hb,
                  gpu: [kb[bb], kb[bb + 1], kb[bb + 2]]
                })
              }
            }
          }(bb, Lb, Qb, Yb.byLocation, Hb, Vb, Sb)
        } else {
          const Yb = jb(bb, Lb, 16),
            Hb = jb(bb, Lb, 8);
          for (const bb of [Yb, Hb]) bb && fb.pages.push({
            kind: "tex",
            texture: bb
          });
          Yb && function(bb, Lb, Qb, Yb, Vb, Hb) {
            if (Hb.parts.size >= Tb.q) return;
            const Sb = zb(bb, Lb, Qb);
            if (!Sb) return;
            let rb = 6 * Tb.s;
            const fb = [];
            for (const [Xb, Gb] of Vb) {
              const bb = Math.min(Gb, rb, Math.max(6, 6 * Math.floor(Tb.s / Vb.length)));
              bb > 0 && (fb.push([Xb, bb]), rb -= bb)
            }
            const mb = fb.reduce(((bb, Lb) => {
                let [, Qb] = Lb;
                return bb + Qb
              }), 0),
              Ab = eb(bb, Sb, mb, (() => {
                for (const [Lb, Qb] of fb) bb.drawArrays(Tb.i.POINTS, Lb, Qb)
              }));
            if (!Ab) return;
            let Fb = 0;
            for (const [Xb, Gb] of fb) {
              const Lb = Math.floor(Xb / 6),
                Qb = Math.floor((Xb + Gb - 1) / 6) - Lb + 1,
                Vb = Ib(bb, Yb, Tb.h, Lb, Qb);
              for (let bb = Xb; bb < Xb + Gb; bb++, Fb++) {
                var wb;
                const Qb = 4 * (Math.floor(bb / 6) - Lb),
                  Yb = [Vb[Qb], Vb[Qb + 1], Vb[Qb + 2]];
                Hb.parts.set(Vb[Qb + 3], (null !== (wb = Hb.parts.get(Vb[Qb + 3])) && void 0 !== wb ? wb : 0) + (bb % 6 === 0 ? 1 : 0)), Hb.vertices.push({
                  record: Yb,
                  slot: Tb.f[bb % 6],
                  group: Vb[Qb + 3],
                  gpu: [Ab[3 * Fb], Ab[3 * Fb + 1], Ab[3 * Fb + 2]]
                })
              }
            }
          }(bb, Lb, Qb, Yb, Vb, Sb)
        }
      } catch (Ab) {
        lb(`decode probe failed on program ${(0,Tb.N)(Qb)}: ${String(Ab)}`)
      }
    }

    function zb(bb, Lb, Qb) {
      if (void 0 !== Qb.probe) return Qb.probe && gb(bb, Lb, Qb.probe), Qb.probe;
      Qb.probe = null, Tb.F.inProbe = !0;
      try {
        Qb.probe = function(bb, Lb) {
          return Pb(bb, (0, Tb.L)(Lb.vertex), Lb.fragment, Tb.w, `program ${(0,Tb.N)(Lb)}'s twin`)
        }(bb, Qb)
      } finally {
        Tb.F.inProbe = !1
      }
      return Qb.probe && gb(bb, Lb, Qb.probe), Qb.probe
    }

    function Pb(bb, Lb, Qb, Yb, Vb) {
      const Hb = [bb.createShader(Tb.i.VERTEX_SHADER), bb.createShader(Tb.i.FRAGMENT_SHADER)],
        Sb = bb.createProgram();
      if (!Sb || !Hb[0] || !Hb[1]) return null;
      bb.shaderSource(Hb[0], Lb), bb.shaderSource(Hb[1], Qb);
      for (const fb of Hb) bb.compileShader(fb), bb.attachShader(Sb, fb);
      bb.transformFeedbackVaryings(Sb, [Yb], Tb.i.INTERLEAVED_ATTRIBS), bb.linkProgram(Sb);
      for (const fb of Hb) bb.deleteShader(fb);
      var rb;
      return bb.getProgramParameter(Sb, Tb.i.LINK_STATUS) ? Sb : (lb(`decode probe: ${Vb} failed to link: ${sb(null!==(rb=bb.getProgramInfoLog(Sb))&&void 0!==rb?rb:"",300)}`), bb.deleteProgram(Sb), null)
    }

    function gb(bb, Lb, Qb) {
      const Yb = bb.getProgramParameter(Lb, Tb.i.ACTIVE_UNIFORM_BLOCKS);
      for (let rb = 0; rb < Yb; rb++) {
        const Yb = bb.getActiveUniformBlockName(Lb, rb),
          Vb = null === Yb ? Tb.i.INVALID_INDEX : bb.getUniformBlockIndex(Qb, Yb);
        Vb !== Tb.i.INVALID_INDEX && bb.uniformBlockBinding(Qb, Vb, bb.getActiveUniformBlockParameter(Lb, rb, Tb.i.UNIFORM_BLOCK_BINDING))
      }
      const Vb = bb.getParameter(Tb.i.CURRENT_PROGRAM);
      bb.useProgram(Qb);
      const Hb = bb.getProgramParameter(Lb, Tb.i.ACTIVE_UNIFORMS),
        Sb = bb.getActiveUniforms(Lb, [...Array(Hb).keys()], Tb.i.UNIFORM_BLOCK_INDEX);
      for (let rb = 0; rb < Hb; rb++) {
        const Yb = bb.getActiveUniform(Lb, rb);
        if (!Yb || -1 !== Sb[rb]) continue;
        const Vb = Yb.name.replace(/\[0\]$/, "");
        for (let Hb = 0; Hb < Yb.size; Hb++) {
          const Sb = Yb.size > 1 ? `${Vb}[${Hb}]` : Yb.name,
            rb = bb.getUniformLocation(Lb, Sb),
            fb = bb.getUniformLocation(Qb, Sb);
          rb && fb && Jb(bb, fb, Yb.type, bb.getUniform(Lb, rb))
        }
      }
      bb.useProgram(Vb)
    }

    function Jb(bb, Lb, Qb, Yb) {
      const Vb = ArrayBuffer.isView(Yb) ? Array.from(Yb) : [Number(Yb)];
      switch (Qb) {
        case Tb.i.FLOAT:
          return void bb.uniform1f(Lb, Vb[0]);
        case Tb.i.FLOAT_VEC2:
          return void bb.uniform2fv(Lb, Vb);
        case Tb.i.FLOAT_VEC3:
          return void bb.uniform3fv(Lb, Vb);
        case Tb.i.FLOAT_VEC4:
          return void bb.uniform4fv(Lb, Vb);
        case Tb.i.FLOAT_MAT3:
          return void bb.uniformMatrix3fv(Lb, !1, Vb);
        case Tb.i.FLOAT_MAT4:
          return void bb.uniformMatrix4fv(Lb, !1, Vb);
        case Tb.i.UNSIGNED_INT:
          return void bb.uniform1ui(Lb, Vb[0]);
        case Tb.i.UNSIGNED_INT_VEC2:
          return void bb.uniform2uiv(Lb, Vb);
        case Tb.i.UNSIGNED_INT_VEC3:
          return void bb.uniform3uiv(Lb, Vb);
        case Tb.i.UNSIGNED_INT_VEC4:
          return void bb.uniform4uiv(Lb, Vb);
        case Tb.i.INT_VEC2:
          return void bb.uniform2iv(Lb, Vb);
        case Tb.i.INT_VEC3:
          return void bb.uniform3iv(Lb, Vb);
        case Tb.i.INT_VEC4:
          return void bb.uniform4iv(Lb, Vb);
        default:
          bb.uniform1i(Lb, Vb[0])
      }
    }

    function eb(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Hb = bb.getParameter(Tb.i.CURRENT_PROGRAM),
        Sb = bb.getParameter(Tb.i.TRANSFORM_FEEDBACK_BINDING),
        rb = bb.getParameter(Tb.i.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        fb = bb.getParameter(Tb.i.COPY_READ_BUFFER_BINDING),
        mb = bb.isEnabled(Tb.i.RASTERIZER_DISCARD),
        Ab = bb.createTransformFeedback(),
        Fb = bb.createBuffer();
      Tb.F.inProbe = !0;
      try {
        const Hb = bb.getError();
        Hb !== Tb.i.NO_ERROR && lb(`GL error 0x${Hb.toString(16)} pending before the decode probe (the renderer's)`), bb.useProgram(Lb), bb.bindTransformFeedback(Tb.i.TRANSFORM_FEEDBACK, Ab), bb.bindBuffer(Tb.i.TRANSFORM_FEEDBACK_BUFFER, Fb), bb.bufferData(Tb.i.TRANSFORM_FEEDBACK_BUFFER, 12 * Qb, Tb.i.STREAM_READ), bb.bindBufferBase(Tb.i.TRANSFORM_FEEDBACK_BUFFER, 0, Fb), bb.enable(Tb.i.RASTERIZER_DISCARD), bb.beginTransformFeedback(Tb.i.POINTS), Yb(), bb.endTransformFeedback(), bb.bindBufferBase(Tb.i.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Sb = bb.getError();
        if (Sb !== Tb.i.NO_ERROR) return lb(`${Vb}: GL error 0x${Sb.toString(16)} on the feedback draw`), null;
        const rb = new Float32Array(3 * Qb);
        return bb.bindBuffer(Tb.i.COPY_READ_BUFFER, Fb), bb.getBufferSubData(Tb.i.COPY_READ_BUFFER, 0, rb), rb
      } finally {
        mb || bb.disable(Tb.i.RASTERIZER_DISCARD), bb.bindTransformFeedback(Tb.i.TRANSFORM_FEEDBACK, Sb), bb.bindBuffer(Tb.i.TRANSFORM_FEEDBACK_BUFFER, rb), bb.bindBuffer(Tb.i.COPY_READ_BUFFER, fb), bb.deleteTransformFeedback(Ab), bb.deleteBuffer(Fb), bb.useProgram(Hb), Tb.F.inProbe = !1
      }
    }

    function Kb(bb, Lb, Qb, Yb) {
      const Vb = bb.getParameter(Tb.i.COPY_READ_BUFFER_BINDING),
        Hb = new Uint8Array(Yb);
      return bb.bindBuffer(Tb.i.COPY_READ_BUFFER, Lb), bb.getBufferSubData(Tb.i.COPY_READ_BUFFER, Qb, Hb), bb.bindBuffer(Tb.i.COPY_READ_BUFFER, Vb), Hb
    }
    const pb = `#version 300 es\nlayout(location = ${Tb.B}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Mb = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      ob = new WeakMap;

    function jb(bb, Lb, Qb) {
      const Yb = bb.getProgramParameter(Lb, Tb.i.ACTIVE_UNIFORMS),
        Vb = bb.getParameter(Tb.i.ACTIVE_TEXTURE);
      try {
        for (let Vb = 0; Vb < Yb; Vb++) {
          const Yb = bb.getActiveUniform(Lb, Vb);
          if ((null === Yb || void 0 === Yb ? void 0 : Yb.type) !== Tb.i.UNSIGNED_INT_SAMPLER_2D) continue;
          const Hb = bb.getUniformLocation(Lb, Yb.name),
            Sb = Hb ? bb.getUniform(Lb, Hb) : -1;
          if (Sb < 0) continue;
          bb.activeTexture(Tb.i.TEXTURE0 + Sb);
          const rb = bb.getParameter(Tb.i.TEXTURE_BINDING_2D);
          if (rb && Tb.E.get(rb) === Qb) return rb
        }
        return null
      } finally {
        bb.activeTexture(Vb)
      }
    }

    function Ib(bb, Lb, Qb, Yb, Vb) {
      const Hb = new Uint32Array(4 * Vb),
        Sb = bb.getParameter(Tb.i.READ_FRAMEBUFFER_BINDING),
        rb = bb.createFramebuffer();
      bb.bindFramebuffer(Tb.i.READ_FRAMEBUFFER, rb), bb.framebufferTexture2D(Tb.i.READ_FRAMEBUFFER, Tb.i.COLOR_ATTACHMENT0, Tb.i.TEXTURE_2D, Lb, 0);
      try {
        let Lb = 0;
        for (; Lb < Vb;) {
          const Sb = Yb + Lb,
            rb = Sb % Qb,
            fb = Math.min(Vb - Lb, Qb - rb);
          bb.readPixels(rb, Math.floor(Sb / Qb), fb, 1, Tb.i.RGBA_INTEGER, Tb.i.UNSIGNED_INT, Hb.subarray(4 * Lb, 4 * (Lb + fb))), Lb += fb
        }
      } finally {
        bb.bindFramebuffer(Tb.i.READ_FRAMEBUFFER, Sb), bb.deleteFramebuffer(rb)
      }
      return Hb
    }

    function Eb(bb, Lb, Qb) {
      let Yb = 0,
        Vb = 0;
      for (let fb = 0; fb < Lb.bytes.length; fb += Tb.l) {
        Yb++;
        const bb = Math.min(fb + Tb.l, Lb.bytes.length);
        Xb(Lb.bytes.subarray(fb, bb)) !== Xb(Qb.subarray(fb, bb)) && Vb++
      }
      const Hb = `${bb} ${Lb.bytes.length} B cpu ${Xb(Lb.bytes).toString(16)} gpu ${Xb(Qb).toString(16)}, ${Vb}/${Yb} blocks differ${Lb.missed?`, ${Lb.missed} GPU-side writes uncopied`:""}`;
      if (0 === Vb) return Hb;
      const {
        count: Sb,
        offsets: rb
      } = function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Yb = Math.min(bb.length, Lb.length);
        let Vb = Math.abs(bb.length - Lb.length);
        const Hb = [];
        for (let Sb = 0; Sb < Yb; Sb++) bb[Sb] !== Lb[Sb] && (Vb++, Hb.length < Qb && Hb.push(Sb));
        return {
          count: Vb,
          offsets: Hb
        }
      }(Lb.bytes, Qb);
      return Nb([`${Hb}: ${Sb} bytes differ`, ...rb.map((bb => `  +${bb}: cpu ${Gb(Lb.bytes,bb)} | gpu ${Gb(Qb,bb)}`))].join("\n")), `${Hb}: ${Sb} bytes differ, first at ${rb.join(", ")} (context in the saved file)`
    }

    function Ob(bb) {
      if (0 === bb.vertices.length) return void lb(`decode probe (${bb.reason}): no terrain draw probed (${bb.draws.length} seen)`);
      const Lb = function(bb) {
          const Lb = new Map;
          for (const Yb of bb) {
            const bb = Lb.get(Yb.group);
            bb ? bb.push(Yb) : Lb.set(Yb.group, [Yb])
          }
          const Qb = {
            vertices: bb.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Yb, Vb] of Lb) {
            const bb = new Map,
              Lb = Vb.map((Lb => {
                const Qb = Ab(Lb.record, Lb.slot),
                  Yb = [Lb.gpu[0] - Qb[0], Lb.gpu[1] - Qb[1], Lb.gpu[2] - Qb[2]],
                  Vb = Yb.map((bb => Math.round(64 * bb))).join(","),
                  Hb = bb.get(Vb);
                return Hb ? Hb.count++ : bb.set(Vb, {
                  count: 1,
                  offset: Yb
                }), Qb
              }));
            let Hb = [0, 0, 0],
              Sb = 0;
            for (const Qb of bb.values()) Qb.count > Sb && (Sb = Qb.count, Hb = Qb.offset);
            Qb.translations.set(Yb, Hb), Vb.forEach(((bb, Yb) => {
              var Vb;
              const Sb = [Lb[Yb][0] + Hb[0], Lb[Yb][1] + Hb[1], Lb[Yb][2] + Hb[2]];
              if (Sb.every(((Lb, Qb) => {
                  return Yb = bb.gpu[Qb], Vb = Lb, Math.abs(Yb - Vb) <= Math.max(.001, 1e-6 * Math.abs(Vb));
                  var Yb, Vb
                }))) return;
              Qb.mismatches++, Qb.byDirection[rb(bb.record[2])]++, Qb.byDiagonal[fb(bb.record[2])]++;
              const mb = Fb(bb.record);
              Qb.byBand[mb] = (null !== (Vb = Qb.byBand[mb]) && void 0 !== Vb ? Vb : 0) + 1, Qb.first.length < wb && Qb.first.push({
                ...bb,
                expected: Sb
              })
            }))
          }
          return Qb
        }(bb.vertices),
        Qb = Lb.byDirection.map(((bb, Lb) => bb ? `${Sb[Lb]} ${bb}` : "")).filter(Boolean).join(" "),
        Yb = Object.entries(Lb.byBand).map((bb => {
          let [Lb, Qb] = bb;
          return `${Lb}: ${Qb}`
        })).join(" ");
      if (lb(`decode probe (${bb.reason}): ${Lb.mismatches}/${Lb.vertices} vertices differ from the CPU decode over ${bb.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Lb.mismatches ? ` by direction [${Qb}] diagonal [0: ${Lb.byDiagonal[0]} 1: ${Lb.byDiagonal[1]}] extent [${Yb}]` : "")), bb.fed.records > 0 || bb.fed.failed > 0) {
        lb(`decode probe input: ${bb.fed.differing}/${bb.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (bb.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (bb.fed.failed ? `; the feed failed on ${bb.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Lb of bb.fed.first) lb(`  ${Lb}`)
      }
      for (const Vb of Lb.first) {
        const [bb, Lb, Qb] = Vb.record;
        lb(`  mismatch part ${Vb.group} r0 ${bb.toString(16)} r1 ${Lb.toString(16)} r2 ${Qb.toString(16)} slot ${Vb.slot} (${Sb[rb(Qb)]}): expected ${Vb.expected.map(hb).join(",")} gpu ${Vb.gpu.map(hb).join(",")}`)
      }
      Nb(`decode probe translations: ${[...Lb.translations].map((bb=>{let[Lb,Qb]=bb;return`${Lb}: ${Qb.map(hb).join(",")}`})).join("; ")}`)
    }

    function Bb(bb) {
      return bb.toString(16)
    }

    function hb(bb) {
      return Number.isInteger(bb) ? String(bb) : bb.toFixed(3)
    }

    function tb(bb) {
      return null !== Tb.F.pendingCheck ? Promise.resolve() : new Promise((Lb => {
        let Qb = !1;
        const Yb = {
          reason: bb,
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
        Tb.F.pendingCheck = Yb;
        const Vb = () => {
            Tb.F.pendingCheck = null;
            try {
              ! function(bb) {
                lb(`draw ranges (${bb.reason}): ${bb.terrainDraws} terrain draws in the frame, the first ${bb.draws.length} here`);
                for (const Lb of bb.draws) {
                  const bb = Lb.mk.slice(0, 8).map((bb => {
                      let [Lb, Qb] = bb;
                      return `${Lb}+${Qb}`
                    })).join(" "),
                    Qb = Lb.mk.length > 8 ? ` (+${Lb.mk.length-8} ranges)` : "";
                  lb(`  ${(0,Tb.N)(Lb.program)} ${Lb.program.terrain} ${Lb.call} ${bb}${Qb} x${Lb.instances}${Lb.group>=0?` part ${Lb.group} chunk ${Lb.chunk}`:""} | ${Lb.attributes.join(" | ")}`)
                }
              }(Yb), Ob(Yb);
              Yb.draws.some((bb => "undefined" !== typeof WebGL2RenderingContext && bb.gl instanceof WebGL2RenderingContext)) || 0 === Yb.draws.length ? function(bb) {
                const Lb = [],
                  Qb = new Map;
                for (const Yb of bb)
                  if ("undefined" !== typeof WebGL2RenderingContext && Yb.gl instanceof WebGL2RenderingContext)
                    for (const bb of Yb.pages) Qb.set("buf" === bb.kind ? bb.buffer : bb.texture, {
                      page: bb,
                      gl: Yb.gl
                    });
                for (const [Yb, {
                    page: Vb,
                    gl: Hb
                  }] of Qb) {
                  const bb = Tb.O.get(Yb);
                  if (!bb) {
                    Lb.push(`${Vb.kind}#${(0,Tb.G)(Yb)}: no CPU copy (${Tb.F.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Vb.kind) {
                    Lb.push(Eb(`buf#${bb.id}`, bb, Kb(Hb, Vb.buffer, 0, bb.bytes.length)));
                    continue
                  }
                  const Qb = Ib(Hb, Vb.texture, bb.width, 0, bb.width * bb.height),
                    Sb = 16 === bb.texelBytes ? new Uint8Array(Qb.buffer) : new Uint8Array(new Uint16Array(Qb).buffer);
                  Lb.push(Eb(`tex#${bb.id} (${16===bb.texelBytes?"records":"light"})`, bb, Sb))
                }
                for (const Yb of Lb) lb(`page readback ${Yb}`)
              }(Yb.draws) : lb("page readback: none on WebGL1 (no buffer readback)")
            } catch (bb) {
              lb(`check failed: ${String(bb)}`)
            }
            Lb()
          },
          Hb = () => {
            if (Yb.draws.length > 0 && !Qb) return Qb = !0, void setTimeout(Vb, 0);
            Qb || requestAnimationFrame(Hb)
          };
        requestAnimationFrame(Hb), setTimeout((() => {
          Qb || (Qb = !0, Vb())
        }), 5e3)
      }))
    }
    var Cb = Qb(6653);
    let qb = !1;
    const ub = new WeakMap,
      cb = new WeakMap,
      yb = new WeakMap,
      Wb = {
        gl: 0,
        lost: 0
      };
    let Db = {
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
      Ub = {
        buffer: 0,
        texture: 0
      },
      Zb = 0;

    function nb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (bb instanceof ArrayBuffer) return new Uint8Array(bb, Lb, Qb || void 0);
      if (!ArrayBuffer.isView(bb)) return null;
      const Yb = "BYTES_PER_ELEMENT" in bb ? bb.BYTES_PER_ELEMENT : 1,
        Vb = bb.byteOffset + Lb * Yb,
        Hb = Qb ? Qb * Yb : bb.byteLength - Lb * Yb;
      return new Uint8Array(bb.buffer, Vb, Math.max(0, Hb))
    }

    function vb(bb, Lb) {
      const Qb = function(bb) {
        switch (bb) {
          case Tb.i.ARRAY_BUFFER:
            return Tb.i.ARRAY_BUFFER_BINDING;
          case Tb.i.ELEMENT_ARRAY_BUFFER:
            return Tb.i.ELEMENT_ARRAY_BUFFER_BINDING;
          case Tb.i.COPY_READ_BUFFER:
            return Tb.i.COPY_READ_BUFFER_BINDING;
          case Tb.i.COPY_WRITE_BUFFER:
            return Tb.i.COPY_WRITE_BUFFER_BINDING;
          case Tb.i.UNIFORM_BUFFER:
            return Tb.i.UNIFORM_BUFFER_BINDING;
          case Tb.i.PIXEL_UNPACK_BUFFER:
            return Tb.i.PIXEL_UNPACK_BUFFER_BINDING;
          case Tb.i.TRANSFORM_FEEDBACK_BUFFER:
            return Tb.i.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Lb);
      return Qb ? bb.getParameter(Qb) : null
    }

    function Rb(bb) {
      const Lb = Tb.O.get(bb);
      Lb && (Tb.F.shadowBytes -= Lb.bytes.length, Tb.O.delete(bb))
    }

    function db(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Rb(bb), Tb.F.shadowBytes + Lb > Tb.C ? Tb.F.uncopied++ : (Tb.F.shadowBytes += Lb, Tb.O.set(bb, {
        id: (0, Tb.G)(bb),
        bytes: new Uint8Array(Lb),
        width: Qb,
        height: Yb,
        texelBytes: Vb,
        missed: 0
      }))
    }

    function bL(bb, Lb) {
      for (const Qb of ["deleteBuffer", "deleteTexture"])(0, Cb.o)(bb, Qb, (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        return Qb[0] && Rb(Qb[0]), (0, Cb.l)(bb, this, Qb)
      }));
      (0, Cb.o)(bb, "shaderSource", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        return Qb[0] && "string" === typeof Qb[1] && ub.set(Qb[0], Qb[1]), (0, Cb.l)(bb, this, Qb)
      })), (0, Cb.o)(bb, "attachShader", (bb => function() {
        for (var Lb, Qb = arguments.length, Yb = new Array(Qb), Vb = 0; Vb < Qb; Vb++) Yb[Vb] = arguments[Vb];
        const Hb = Yb[0],
          Sb = null !== (Lb = cb.get(Hb)) && void 0 !== Lb ? Lb : [];
        return Sb.push(Yb[1]), cb.set(Hb, Sb), (0, Cb.l)(bb, this, Yb)
      })), (0, Cb.o)(bb, "linkProgram", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = (0, Cb.l)(bb, this, Qb);
        return Tb.F.inProbe || function(bb, Lb) {
          var Qb, Yb, Vb;
          "undefined" !== typeof HTMLCanvasElement && bb.canvas instanceof HTMLCanvasElement && function(bb) {
            if (SL.has(bb)) return;
            SL.add(bb);
            for (const Lb of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) bb.addEventListener(Lb, (bb => {
              Wb.lost < Cb.d && (Wb.lost++, lb(`${Lb}${"statusMessage"in bb?`: ${String(bb.statusMessage)}`:""}`))
            }))
          }(bb.canvas);
          Tb.F.context ??= bb;
          const Hb = null !== (Qb = cb.get(Lb)) && void 0 !== Qb ? Qb : [];
          let Sb = "",
            rb = "";
          for (const Ab of Hb) {
            var fb;
            const bb = null !== (fb = ub.get(Ab)) && void 0 !== fb ? fb : "";
            /\bgl_Position\b/.test(bb) ? Sb = bb : rb = bb
          }
          const mb = {
            id: (0, Tb.G)(Lb),
            name: null !== (Yb = null === (Vb = Tb.A.exec(Sb)) || void 0 === Vb ? void 0 : Vb[1]) && void 0 !== Yb ? Yb : null,
            gl: bb,
            vertex: Sb,
            fragment: rb,
            terrain: QL(Sb),
            checked: !1,
            firstDraw: !1
          };
          if (yb.set(Lb, mb), Tb.I.push([Lb, mb]), null !== mb.terrain) {
            const Lb = Hb.map((Lb => {
              var Qb;
              return null !== (Qb = bb.getShaderInfoLog(Lb)) && void 0 !== Qb ? Qb : ""
            })).filter((bb => "" !== bb.trim()));
            Lb.length > 0 && Nb(`program ${(0,Tb.N)(mb)} (${mb.terrain}) shader logs:\n${sb(Lb.join("\n"))}`)
          }
        }(this, Qb[0]), Vb
      })), (0, Cb.o)(bb, "bufferData", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = (0, Cb.l)(bb, this, Qb);
        if (!Tb.F.inProbe) {
          const bb = vb(this, Qb[0]);
          if (bb) {
            var Hb, Sb, rb;
            const Lb = "number" === typeof Qb[1] ? null : nb(Qb[1], null !== (Hb = Qb[3]) && void 0 !== Hb ? Hb : 0, null !== (Sb = Qb[4]) && void 0 !== Sb ? Sb : 0);
            var fb;
            if (db(bb, "number" === typeof Qb[1] ? Qb[1] : null !== (rb = null === Lb || void 0 === Lb ? void 0 : Lb.length) && void 0 !== rb ? rb : 0), Lb) null === (fb = Tb.O.get(bb)) || void 0 === fb || fb.bytes.set(Lb)
          }
        }
        return Vb
      })), (0, Cb.o)(bb, "bufferSubData", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = (0, Cb.l)(bb, this, Qb);
        if (!Tb.F.inProbe) {
          var Hb, Sb;
          const bb = vb(this, Qb[0]),
            Lb = bb ? Tb.O.get(bb) : void 0,
            Yb = nb(Qb[2], null !== (Hb = Qb[3]) && void 0 !== Hb ? Hb : 0, null !== (Sb = Qb[4]) && void 0 !== Sb ? Sb : 0);
          if (Lb && Yb) {
            const bb = Qb[1];
            Lb.bytes.set(Yb.subarray(0, Math.max(0, Lb.bytes.length - bb)), bb), LL("buffer", Lb, bb, Yb.length)
          }
        }
        return Vb
      })), Lb && ((0, Cb.o)(bb, "copyBufferSubData", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = (0, Cb.l)(bb, this, Qb);
        if (!Tb.F.inProbe) {
          const [bb, Lb, Yb, Vb, Hb] = Qb, Sb = vb(this, bb), rb = vb(this, Lb), fb = Sb ? Tb.O.get(Sb) : void 0, mb = rb ? Tb.O.get(rb) : void 0;
          mb && (fb ? mb.bytes.set(fb.bytes.slice(Yb, Yb + Hb), Vb) : mb.missed++)
        }
        return Vb
      })), (0, Cb.o)(bb, "texStorage2D", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = (0, Cb.l)(bb, this, Qb),
          [, , Hb, Sb, rb] = Qb;
        if (!Tb.F.inProbe && (Hb === Tb.i.RGBA32UI || Hb === Tb.i.RGBA16UI)) {
          const bb = this.getParameter(Tb.i.TEXTURE_BINDING_2D),
            Lb = Hb === Tb.i.RGBA32UI ? 16 : 8;
          bb && (Tb.E.set(bb, Lb), db(bb, Sb * rb * Lb, Sb, rb, Lb))
        }
        return Vb
      })), (0, Cb.o)(bb, "texSubImage2D", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = (0, Cb.l)(bb, this, Qb);
        return !Tb.F.inProbe && Qb.length >= 9 && Qb[0] === Tb.i.TEXTURE_2D && 0 === Qb[1] && function(bb, Lb) {
          var Qb;
          const Yb = bb.getParameter(Tb.i.TEXTURE_BINDING_2D),
            Vb = Yb ? Tb.O.get(Yb) : void 0;
          if (!Vb) return;
          const [, , Hb, Sb, rb, fb] = Lb;
          let mb = nb(Lb[8], null !== (Qb = Lb[9]) && void 0 !== Qb ? Qb : 0);
          if (null === mb && "number" === typeof Lb[8]) {
            const Qb = vb(bb, Tb.i.PIXEL_UNPACK_BUFFER),
              Yb = Qb ? Tb.O.get(Qb) : void 0;
            mb = Yb ? Yb.bytes.subarray(Lb[8]) : null
          }
          if (null === mb) return void Vb.missed++;
          const Ab = bb.getParameter(Tb.i.UNPACK_ROW_LENGTH) || rb,
            Fb = bb.getParameter(Tb.i.UNPACK_SKIP_ROWS),
            wb = bb.getParameter(Tb.i.UNPACK_SKIP_PIXELS),
            Xb = Vb.texelBytes;
          for (let Gb = 0; Gb < fb; Gb++) {
            const bb = ((Fb + Gb) * Ab + wb) * Xb,
              Lb = ((Sb + Gb) * Vb.width + Hb) * Xb;
            Vb.bytes.set(mb.subarray(bb, bb + rb * Xb), Lb)
          }
          LL("texture", Vb, (Sb * Vb.width + Hb) * Xb, rb * fb * Xb)
        }(this, Qb), Vb
      })), (0, Cb.o)(bb, "copyTexSubImage2D", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = Qb[0] === Tb.i.TEXTURE_2D ? this.getParameter(Tb.i.TEXTURE_BINDING_2D) : null,
          Hb = Vb ? Tb.O.get(Vb) : void 0;
        return Hb && Hb.missed++, (0, Cb.l)(bb, this, Qb)
      })));
      for (const Qb of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Cb.o)(bb, Qb, (bb => function() {
        for (var Lb = arguments.length, Yb = new Array(Lb), Vb = 0; Vb < Lb; Vb++) Yb[Vb] = arguments[Vb];
        const Hb = (0, Cb.l)(bb, this, Yb);
        return Tb.F.inProbe || VL(this, Qb, Yb), Hb
      }));
      (0, Cb.o)(bb, "getExtension", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        const Vb = (0, Cb.l)(bb, this, Qb);
        return Vb && "object" === typeof Vb && function(bb, Lb, Qb) {
          const Yb = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Lb in Yb) || Qb.bloxdRenderDebug) return;
          Qb.bloxdRenderDebug = !0;
          for (const Vb of Yb[Lb]) {
            const Lb = Qb[Vb];
            "function" === typeof Lb && (Qb[Vb] = function() {
              for (var Yb = arguments.length, Hb = new Array(Yb), Sb = 0; Sb < Yb; Sb++) Hb[Sb] = arguments[Sb];
              const rb = (0, Cb.l)(Lb, Qb, Hb);
              return Tb.F.inProbe || VL(bb, Vb, Hb), rb
            })
          }
        }(this, Qb[0], Vb), Vb
      }))
    }

    function LL(bb, Lb, Qb, Yb) {
      Ub[bb] += Yb, Zb < 32 && Lb.bytes.length >= 1 << 20 && (Zb++, Nb(`upload ${bb} #${Lb.id} +${Qb} ${Yb} B`))
    }

    function QL(bb) {
      if (!bb.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(bb) || /in uvec3 _p2vs_location0\b/.test(bb) ? "inst" : "tex"
    }

    function YL(bb, Lb, Qb) {
      var Yb;
      if (Qb.checked) return;
      Qb.checked = !0;
      const Vb = bb.getProgramParameter(Lb, Tb.i.LINK_STATUS),
        Hb = (null !== (Yb = bb.getProgramInfoLog(Lb)) && void 0 !== Yb ? Yb : "").trim();
      var Sb;
      null === Qb.terrain && Vb || (lb(`program ${(0,Tb.N)(Qb)} ${null!==(Sb=Qb.terrain)&&void 0!==Sb?Sb:"other"} link ${Vb?"ok":"FAILED"}${Hb?`: ${sb(Hb,300)}`:""}`), Hb && Nb(`program ${(0,Tb.N)(Qb)} link log:\n${sb(Hb)}`))
    }

    function VL(bb, Lb, Qb) {
      var Yb;
      const Vb = bb.getParameter(Tb.i.CURRENT_PROGRAM),
        Hb = Vb ? yb.get(Vb) : void 0;
      if (!Vb || !Hb) return;
      const Sb = null !== (Yb = Hb.terrain) && void 0 !== Yb ? Yb : "other",
        {
          mk: rb,
          instances: fb
        } = function(bb, Lb) {
          switch (bb) {
            case "drawArrays":
              return {
                mk: [
                  [Lb[1], Lb[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                mk: [
                  [Lb[1], Lb[2]]
                ], instances: Lb[3]
              };
            case "drawElements":
              return {
                mk: [
                  [0, Lb[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                mk: [
                  [0, Lb[1]]
                ], instances: Lb[4]
              };
            case "multiDrawArraysWEBGL": {
              const bb = Lb[1],
                Qb = Lb[3],
                Yb = Lb[2],
                Vb = Lb[4],
                Hb = [];
              for (let Sb = 0; Sb < Lb[5]; Sb++) Hb.push([bb[Yb + Sb], Qb[Vb + Sb]]);
              return {
                mk: Hb,
                instances: 1
              }
            }
            default:
              return {
                mk: [], instances: 0
              }
          }
        }(Lb, Qb),
        mb = "inst" === Hb.terrain ? fb : rb.reduce(((bb, Lb) => {
          let [, Qb] = Lb;
          return bb + Qb
        }), 0) / 6;
      if (Db[Sb].draws++, Db[Sb].faces += mb, null === Hb.terrain) return;
      if (Tb.F.context = bb, !Hb.firstDraw) {
        Hb.firstDraw = !0, YL(bb, Vb, Hb), HL || (HL = !0, lb(function(bb) {
          var Lb;
          const Qb = bb.getParameter(Tb.i.DEPTH_FUNC),
            Yb = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Vb = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in bb && bb.getParameter(Tb.i.DRAW_FRAMEBUFFER_BINDING)) {
            const Lb = bb;
            Vb = Lb.getFramebufferAttachmentParameter(Tb.i.DRAW_FRAMEBUFFER, Tb.i.DEPTH_ATTACHMENT, Tb.i.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Lb.getFramebufferAttachmentParameter(Tb.i.DRAW_FRAMEBUFFER,Tb.i.DEPTH_ATTACHMENT,Tb.i.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Lb.getFramebufferAttachmentParameter(Tb.i.DRAW_FRAMEBUFFER,Tb.i.DEPTH_ATTACHMENT,Tb.i.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Hb = bb.getParameter(Tb.i.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Lb=Yb[Qb])&&void 0!==Lb?Lb:`0x${Qb.toString(16)}`} clear ${Hb}${516===Qb||518===Qb?" (reverse-Z)":""}, samples ${String(bb.getParameter(Tb.i.SAMPLES))}, ${Vb}`
        }(bb)));
        const Qb = bb.getError();
        Qb !== Tb.i.NO_ERROR && Wb.gl < Cb.d && (Wb.gl++, lb(`GL error 0x${Qb.toString(16)} after program ${(0,Tb.N)(Hb)}'s first terrain draw (${Lb})`))
      }
      const Ab = Tb.F.pendingCheck;
      null !== Ab && (Ab.terrainDraws++, Ab.draws.length < Cb.h && xb(bb, Vb, Hb, Lb, rb, fb))
    }
    let HL = !1;
    const SL = new WeakSet;
    var rL = Qb(6080),
      fL = Qb(6676);
    const mL = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let AL = !1;
    const FL = new WeakSet,
      wL = new WeakMap,
      XL = new WeakMap,
      GL = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let TL = 0,
      kL = !1,
      iL = null,
      aL = {
        draws: 0,
        faces: 0
      };

    function lL(bb) {
      const Lb = globalThis[bb];
      return null === Lb || void 0 === Lb ? void 0 : Lb.prototype
    }

    function NL(bb) {
      return bb && "function" === typeof bb[Symbol.iterator] ? [...bb].sort().join(" ") : ""
    }

    function sL(bb, Lb) {
      const Qb = null !== bb && void 0 !== bb ? bb : {},
        Yb = null !== Lb && void 0 !== Lb ? Lb : Object.keys(Object.getPrototypeOf(Qb)).concat(Object.keys(Qb));
      return [...new Set(Yb)].filter((bb => "number" === typeof Qb[bb])).map((bb => `${bb} ${String(Qb[bb])}`)).join(", ")
    }

    function xL(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = Lb.vertex) && void 0 !== Qb ? Qb : {};
      if (Yb.module && FL.has(Yb.module)) {
        var Vb;
        const Qb = String(null !== (Vb = Yb.entryPoint) && void 0 !== Vb ? Vb : "");
        if (Qb.startsWith("vs_packed") && wL.set(bb, Qb), !kL) {
          var Hb, Sb, rb, fb, mb;
          kL = !0;
          const bb = null !== (Hb = Lb.depthStencil) && void 0 !== Hb ? Hb : {},
            Yb = null !== (Sb = Lb.multisample) && void 0 !== Sb ? Sb : {},
            Vb = String(null !== (rb = bb.depthCompare) && void 0 !== rb ? rb : "");
          lb(`WebGPU terrain pipeline ${Qb}: depth ${String(null!==(fb=bb.format)&&void 0!==fb?fb:"none")} ${Vb}${Vb.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(mb=Yb.count)&&void 0!==mb?mb:1)}`)
        }
      }
    }

    function zL(bb) {
      (0, Cb.o)(bb, "setPipeline", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        return XL.set(this, Qb[0]), (0, Cb.l)(bb, this, Qb)
      }));
      for (const Lb of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Cb.o)(bb, Lb, (bb => function() {
        const Qb = XL.get(this),
          Yb = Qb ? wL.get(Qb) : void 0;
        for (var Vb = arguments.length, Hb = new Array(Vb), Sb = 0; Sb < Vb; Sb++) Hb[Sb] = arguments[Sb];
        return void 0 !== Yb && PL(Lb, Yb, Hb), (0, Cb.l)(bb, this, Hb)
      }))
    }

    function PL(bb, Lb, Qb) {
      var Yb;
      (aL.draws++, "draw" === bb || "drawIndexed" === bb) && (aL.faces += Qb[0] * (null !== (Yb = Qb[1]) && void 0 !== Yb ? Yb : 1) / 6);
      if (null !== iL && iL.length < Cb.h) {
        const Yb = ("draw" === bb ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === bb ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Lb, Yb) => {
          const Vb = bb.endsWith("Indirect") ? Qb[1] : Qb[Yb];
          return `${Lb} ${String(null!==Vb&&void 0!==Vb?Vb:"instances"===Lb?1:0)}`
        }));
        iL.push(`  ${Lb} ${bb} ${Yb.join(" ")}`)
      }
    }

    function gL() {
      if (AL || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      AL = !0, (0, Cb.o)(lL("GPU"), "requestAdapter", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        return (0, Cb.l)(bb, this, Qb).then((bb => {
          var Lb;
          bb ? function(bb) {
            var Lb;
            const Qb = null !== (Lb = bb.info) && void 0 !== Lb ? Lb : {};
            lb(`WebGPU adapter ${["vendor","architecture","device","description"].map((bb=>{var Lb;return`${bb} "${String(null!==(Lb=Qb[bb])&&void 0!==Lb?Lb:"")}"`})).join(" ")}${bb.isFallbackAdapter?" (fallback)":""}`), lb(`WebGPU adapter features ${NL(bb.features)}`), lb(`WebGPU adapter limits ${sL(bb.limits,mL)}`), Nb(`WebGPU adapter all limits ${sL(bb.limits,null)}`)
          }(bb) : lb(`WebGPU requestAdapter(${JSON.stringify(null!==(Lb=Qb[0])&&void 0!==Lb?Lb:{})}) gave none`);
          return bb
        }))
      })), (0, Cb.o)(lL("GPUAdapter"), "requestDevice", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        return (0, Cb.l)(bb, this, Qb).then((bb => (function(bb) {
          lb(`WebGPU device features ${NL(bb.features)}`), lb(`WebGPU device limits ${sL(bb.limits,mL)}`), bb.addEventListener("uncapturederror", (bb => {
            if (GL.uncaptured < Cb.d) {
              var Lb, Qb, Yb;
              GL.uncaptured++;
              const Vb = bb.error;
              lb(`WebGPU uncaptured ${null!==(Lb=null===Vb||void 0===Vb||null===(Qb=Vb.constructor)||void 0===Qb?void 0:Qb.name)&&void 0!==Lb?Lb:"error"}: ${sb(String(null!==(Yb=null===Vb||void 0===Vb?void 0:Vb.message)&&void 0!==Yb?Yb:""),600)}`)
            }
          }));
          const Lb = bb.lost;
          null === Lb || void 0 === Lb || Lb.then((bb => {
            var Lb;
            lb(`WebGPU device lost (${String(bb.reason)}): ${sb(String(null!==(Lb=bb.message)&&void 0!==Lb?Lb:""),600)}`)
          }))
        }(bb), bb)), (bb => {
          throw lb(`WebGPU requestDevice failed: ${String(bb)}`), bb
        }))
      }));
      const bb = lL("GPUDevice");
      (0, Cb.o)(bb, "createShaderModule", (bb => function() {
        for (var Lb, Qb, Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
        const Sb = (0, Cb.l)(bb, this, Vb);
        return function(bb, Lb) {
          const Qb = Lb.includes("decodeQuad");
          Qb && FL.add(bb);
          const Yb = bb.getCompilationInfo;
          null === Yb || void 0 === Yb || Yb.call(bb).then((bb => {
            if (0 === bb.messages.length && !Qb) return;
            const Lb = {};
            for (const Qb of bb.messages) {
              var Yb;
              Lb[String(Qb.type)] = (null !== (Yb = Lb[String(Qb.type)]) && void 0 !== Yb ? Yb : 0) + 1
            }
            const Vb = bb.messages.map((bb => `${String(bb.type)} ${String(bb.lineNum)}:${String(bb.linePos)} ${String(bb.message)}`)).join("\n");
            GL.compile < Cb.d && (GL.compile++, lb(`WebGPU ${Qb?"terrain ":""}shader module compiled: ${JSON.stringify(Lb)}${Vb?` first: ${sb(Vb.split("\n")[0],300)}`:""}`)), Vb && Nb(`WebGPU shader module messages:\n${sb(Vb)}`)
          }))
        }(Sb, String(null !== (Lb = (null !== (Qb = Vb[0]) && void 0 !== Qb ? Qb : {}).code) && void 0 !== Lb ? Lb : "")), Sb
      })), (0, Cb.o)(bb, "createRenderPipeline", (bb => function() {
        for (var Lb, Qb = arguments.length, Yb = new Array(Qb), Vb = 0; Vb < Qb; Vb++) Yb[Vb] = arguments[Vb];
        const Hb = (0, Cb.l)(bb, this, Yb);
        return xL(Hb, null !== (Lb = Yb[0]) && void 0 !== Lb ? Lb : {}), Hb
      })), (0, Cb.o)(bb, "createRenderPipelineAsync", (bb => function() {
        for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
        return (0, Cb.l)(bb, this, Qb).then((bb => {
          var Lb;
          return xL(bb, null !== (Lb = Qb[0]) && void 0 !== Lb ? Lb : {}), bb
        }), (bb => {
          var Lb;
          throw function(bb, Lb) {
            var Qb, Yb, Vb;
            if (GL.rejected >= Cb.d) return;
            GL.rejected++;
            const {
              reason: Hb,
              message: Sb
            } = null !== Lb && void 0 !== Lb ? Lb : {}, rb = String(null !== (Qb = (null !== (Yb = bb.vertex) && void 0 !== Yb ? Yb : {}).entryPoint) && void 0 !== Qb ? Qb : "");
            lb(`WebGPU pipeline "${String(null!==(Vb=bb.label)&&void 0!==Vb?Vb:"")}" ${rb} rejected (${String(null!==Hb&&void 0!==Hb?Hb:"no reason")}): ${sb(String(null!==Sb&&void 0!==Sb?Sb:Lb),600)}`)
          }(null !== (Lb = Qb[0]) && void 0 !== Lb ? Lb : {}, bb), bb
        }))
      })), (0, Cb.o)(lL("GPUCanvasContext"), "configure", (bb => function() {
        for (var Lb, Qb = arguments.length, Yb = new Array(Qb), Vb = 0; Vb < Qb; Vb++) Yb[Vb] = arguments[Vb];
        const Hb = null !== (Lb = Yb[0]) && void 0 !== Lb ? Lb : {};
        var Sb, rb;
        TL++ < 3 && lb(`WebGPU canvas ${String(Hb.format)} ${String(null!==(Sb=Hb.colorSpace)&&void 0!==Sb?Sb:"srgb")} alpha ${String(null!==(rb=Hb.alphaMode)&&void 0!==rb?rb:"opaque")}`);
        return (0, Cb.l)(bb, this, Yb)
      })), zL(lL("GPURenderPassEncoder")), zL(lL("GPURenderBundleEncoder"))
    }
    const JL = 1e4,
      eL = 6e4,
      KL = 5e3,
      pL = 3e3,
      ML = 100;
    let oL = null,
      jL = !1,
      IL = {
        ...rL.c
      },
      EL = !1,
      OL = null,
      BL = 0,
      hL = () => {};
    const tL = new Promise((bb => {
      hL = bb
    }));

    function CL() {
      var bb;
      jL || (jL = !0, IL = Object.assign(window.bloxdRenderDebug ??= {
        ...rL.c
      }, {
        faceCull: "0" === (0, Hb.l)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (bb = (0, Hb.l)("adrenoProbe")) && void 0 !== bb ? bb : ""
      }), lb("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), qb || "undefined" === typeof window || (qb = !0, "undefined" !== typeof WebGL2RenderingContext && bL(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && bL(WebGLRenderingContext.prototype, !1)), gL(), (0, Hb.b)("renderProbe", (() => {
        DL("console")
      })), yL(), setInterval(ZL, KL))
    }

    function qL(bb) {
      var Lb, Qb;
      CL(), oL = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.backend) && void 0 !== Lb ? Lb : null;
      const Yb = `, renderer param ${null!==(Qb=(0,Hb.l)("renderer"))&&void 0!==Qb?Qb:"none"}, faceCull ${"0"===IL.faceCull?"off (whole parts)":"on"}, adrenoProbe ${IL.adrenoProbe||"none"}`;
      lb(`${(0,fL.e)(bb)}${null===bb?"":Yb}`)
    }

    function uL() {
      const bb = performance.now(),
        Lb = cL(tL, JL, eL).then((Lb => DL(`${Math.round((performance.now()-bb)/1e3)} s after playable${Lb?"":", no terrain drawn yet"}`)));
      (0, Vb.d)(lb, (async () => {
        await Lb, await OL
      }))
    }
    async function cL(bb, Lb, Qb) {
      const Vb = (0, Yb.e)(Qb).then((() => !1));
      return await (0, Yb.e)(Lb), Promise.race([bb.then((() => !0)), Vb])
    }

    function yL() {
      requestAnimationFrame((() => {
        BL++, yL()
      }))
    }

    function WL() {
      var bb, Lb, Qb;
      if (EL) return;
      (EL = !0, lb(`renderer caps ${null!==(bb=IL.caps)&&void 0!==bb?bb:"(not noted)"}; terrain fetch ${null!==(Lb=IL.fetch)&&void 0!==Lb?Lb:"(not noted)"}`), IL.adrenoProbe) && lb(`adrenoProbe ${IL.adrenoProbe} asked; in force (storage fetch only): ${null!==(Qb=IL.probe)&&void 0!==Qb?Qb:"(not noted)"}`);
      const Yb = Tb.F.context;
      if (Yb) {
        for (const bb of function(bb) {
            var Lb;
            const Qb = [],
              Yb = bb.getExtension("WEBGL_debug_renderer_info"),
              Vb = Yb ? bb.getParameter(Yb.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Hb = Yb ? bb.getParameter(Yb.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Qb.push(`GL ${String(bb.getParameter(bb.VERSION))} | ${String(bb.getParameter(bb.SHADING_LANGUAGE_VERSION))} | ${String(bb.getParameter(bb.VENDOR))} / ${String(bb.getParameter(bb.RENDERER))}`), Qb.push(`GL unmasked ${Vb} / ${Hb}`);
            const Sb = [
              ["MAX_TEXTURE_SIZE", bb.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", bb.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", bb.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", bb.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", bb.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", bb.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", bb.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in bb && Sb.push(["MAX_UNIFORM_BLOCK_SIZE", bb.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", bb.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", bb.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", bb.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Qb.push(`GL limits ${Sb.map((Lb=>{let[Qb,Yb]=Lb;return`${Qb} ${String(bb.getParameter(Yb))}`})).join(", ")}`);
            const rb = (Lb, Qb) => {
              const Yb = bb.getShaderPrecisionFormat(Lb, bb.HIGH_FLOAT),
                Vb = bb.getShaderPrecisionFormat(Lb, bb.HIGH_INT);
              return `${Qb} highp float ${Yb?`${Yb.rangeMin}/${Yb.rangeMax}/${Yb.precision}`:"?"} int ${Vb?`${Vb.rangeMin}/${Vb.rangeMax}/${Vb.precision}`:"?"}`
            };
            Qb.push(`GL precision ${rb(bb.VERTEX_SHADER,"VS")}, ${rb(bb.FRAGMENT_SHADER,"FS")}`);
            const fb = bb.getContextAttributes();
            return Qb.push(`GL context ${JSON.stringify(fb)} drawingBuffer ${bb.drawingBufferWidth}x${bb.drawingBufferHeight}${"drawingBufferFormat"in bb?` format 0x${Number(bb.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in bb?` ${String(bb.drawingBufferColorSpace)}`:""}`), Qb.push(`GL extensions ${(null!==(Lb=bb.getSupportedExtensions())&&void 0!==Lb?Lb:[]).join(" ")}`), Qb
          }(Yb)) lb(bb);
        ! function() {
          if (!Tb.F.context) return;
          let bb = 0,
            Lb = 0;
          for (const [Qb, Yb] of Tb.I) !Yb.gl.isContextLost() && Yb.gl.isProgram(Qb) && (Lb++, YL(Yb.gl, Qb, Yb), null !== Yb.terrain && bb++);
          lb(`programs: ${Lb} live of ${Tb.I.length} linked, ${bb} packed terrain; CPU page copies ${Math.round(Tb.F.shadowBytes/1048576)} MiB (${Tb.F.uncopied} over budget)`)
        }()
      }
    }

    function DL(bb) {
      return OL ??= async function(bb) {
        WL(), "webgpu" === oL ? (UL(), "1" === IL.slotCheck && lb("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), IL.slotCheck = "1", await
          function(bb) {
            if (null !== iL) return Promise.resolve();
            const Lb = [];
            return iL = Lb, new Promise((Qb => {
              setTimeout((() => {
                iL = null, lb(`WebGPU draw ranges (${bb}): ${Lb.length} terrain draws recorded in a second (first ${Cb.h}; bundles replay without new ones)`);
                for (const bb of Lb) lb(bb);
                Qb()
              }), 1e3)
            }))
          }(bb), await async function() {
            if (await (0, rL.h)(IL, "slotCheck", ["1"], pL, ML), "1" === IL.slotCheck) return void lb(`slot check: no answer in ${pL} ms (only the storage fetch has one; a later answer logs on its own)`);
            UL()
          }()) : await tb(bb);
        lb(`check (${bb}) done: bloxdDebug.save() downloads it all`)
      }(bb).catch((Lb => {
        lb(`check (${bb}) failed: ${String(Lb)}`)
      })).finally((() => {
        OL = null
      })), OL
    }

    function UL() {
      void 0 !== IL.slotCheck && "1" !== IL.slotCheck && (lb(IL.slotCheck), delete IL.slotCheck)
    }

    function ZL() {
      const bb = bb => BL ? (bb / BL).toFixed(1) : "0",
        Lb = function() {
          const bb = aL;
          return aL = {
            draws: 0,
            faces: 0
          }, bb
        }(),
        Qb = function() {
          const bb = Db;
          return Db = {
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
          }, bb
        }(),
        Yb = function() {
          const bb = Ub;
          return Ub = {
            buffer: 0,
            texture: 0
          }, bb
        }();
      UL(), ("webgpu" === oL ? Lb.draws : Qb.inst.draws + Qb.tex.draws) > 0 && hL();
      const Vb = "webgpu" === oL ? [`terrain ${bb(Lb.draws)} draws ${bb(Lb.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((bb => Qb[bb].draws > 0)).map((Lb => `${Lb} ${bb(Qb[Lb].draws)} draws ${bb(Qb[Lb].faces)} faces a frame`));
      lb(`${BL} frames: ${Vb.join(", ")||"no draws"}; uploaded ${Math.round(Yb.buffer/1024)} KiB to buffers, ${Math.round(Yb.texture/1024)} KiB to data textures`), BL = 0
    }
  },
  6648: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => kb,
      B: () => Sb,
      C: () => Gb,
      E: () => Nb,
      F: () => sb,
      G: () => Pb,
      I: () => ab,
      L: () => Hb,
      N: () => ib,
      O: () => lb,
      c: () => fb,
      f: () => mb,
      h: () => Ab,
      i: () => Yb,
      l: () => Tb,
      n: () => rb,
      q: () => Fb,
      s: () => wb,
      w: () => Vb,
      x: () => Xb
    });
    const Yb = {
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
      Vb = "_vs2fs_location0";

    function Hb(bb) {
      return bb.replace(`\nvec3 ${Vb} = vec3(0);\n`, `\nout vec3 ${Vb};\n`)
    }
    const Sb = 0,
      rb = 4,
      fb = 6,
      mb = [0, 1, 2, 0, 2, 3],
      Ab = 2048,
      Fb = 4,
      wb = 256,
      Xb = 64,
      Gb = 268435456,
      Tb = 65536,
      kb = /^#version [^\n]*\/\/ program (\S+)$/m;

    function ib(bb) {
      return null === bb.name ? `#${bb.id}` : `#${bb.id} ${bb.name}`
    }
    const ab = [],
      lb = new WeakMap,
      Nb = new WeakMap,
      sb = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let xb = 1;
    const zb = new WeakMap;

    function Pb(bb) {
      if (null === bb) return 0;
      let Lb = zb.get(bb);
      return void 0 === Lb && (Lb = xb++, zb.set(bb, Lb)), Lb
    }
  },
  6653: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb,
      l: () => Sb,
      o: () => rb
    });
    var Yb = Qb(6655);
    const Vb = 20,
      Hb = 24,
      Sb = Reflect.apply;

    function rb(bb, Lb, Qb) {
      if (!bb) return;
      const Vb = bb[Lb];
      if ("function" === typeof Vb) {
        const Hb = Qb(Vb);
        bb[Lb] = Hb, (0, Yb.y)(Hb, Vb)
      }
    }
  },
  6676: (bb, Lb, Qb) => {
    function Yb(bb) {
      if (null === bb) return "backend: none picked (no renderer build)";
      const Lb = bb.adapter ? `${bb.adapter.vendor}/${bb.adapter.architecture}` : "none";
      return `backend ${bb.backend}: reason ${bb.reason}, source ${bb.source}, adapter ${Lb}`
    }
    Qb.d(Lb, {
      e: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);