export const id = 63;
export const ids = [63];
export const modules = {
  6490: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ps
    });
    var ks = ts(12),
      os = ts(14),
      Es = ts(1528),
      Ps = ts(4391);
    const Os = 3e4,
      zs = 1e3;

    function hs() {
      return "visible" === document.visibilityState && "inGame" === ks.c.get("gameState") && (0, Es.w)()
    }

    function ps(ss, Cs) {
      (0, Ps.s)() || function(ss, Cs, ts) {
        let ks = 0;
        const os = setInterval((() => {
          Cs() && (ks += zs, ks >= ss && (clearInterval(os), ts()))
        }), zs)
      }(Os, hs, (() => {
        Cs().then((() => {
          ss(`saved for the player after ${Os/1e3} s of play`), (0, Ps.I)(), os.j.vx("chat", {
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
  6482: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      installRenderDebug: () => rC,
      renderDebugPlayable: () => QC,
      startRenderDebug: () => ZC,
      waitForDraw: () => JC
    });
    var ks = ts(2202),
      os = ts(6490),
      Es = ts(4391);
    const Ps = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Os(ss) {
      return 7 & ss
    }

    function zs(ss) {
      return ss >>> 11 & 1
    }

    function hs(ss) {
      return [1 + (ss >>> 18 & 63), 1 + (ss >>> 24 & 63)]
    }

    function ps(ss, Cs) {
      const [ts, , ks] = ss, os = Os(ks), Es = function(ss, Cs, ts) {
        return Cs + (1 === (22 >>> ss & 1) ? 4 - ts : ts) & 3
      }(os, zs(ks), Cs), Ps = os >>> 1, [ps, xs] = hs(ts), Ds = 1 === Es || 2 === Es ? ps : 0, qs = Es >= 2 ? xs : 0, fs = [63 & ts, ts >>> 6 & 63, ts >>> 12 & 63];
      return fs[2 === Ps ? 0 : 2] += Ds, fs[1 === Ps ? 0 : 1] += qs, fs[1] += function(ss, Cs, ts) {
        const ks = Cs >>> 1 !== 1;
        return (ks ? ts >= 2 : 2 === Cs) ? -(ss >>> 12 & 15) / 16 : ks ? (ss >>> 24 & 15) / 16 : 0
      }(ks, os, Es), fs
    }

    function xs(ss) {
      const Cs = Math.max(...hs(ss[0]));
      return 1 === Cs ? "1" : Cs <= 4 ? "2-4" : Cs <= 16 ? "5-16" : "17-64"
    }
    const Ds = 16;

    function qs(ss) {
      let Cs = 2166136261;
      for (let ts = 0; ts < ss.length; ts++) Cs = Math.imul(Cs ^ ss[ts], 16777619);
      return Cs >>> 0
    }

    function fs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const ks = Math.max(0, Cs - ts),
        os = Math.min(ss.length, Cs + ts),
        Es = [];
      for (let Ps = ks; Ps < os; Ps++) {
        const ts = ss[Ps].toString(16).padStart(2, "0");
        Es.push(Ps === Cs ? `[${ts}]` : ts)
      }
      return Es.join(" ")
    }
    var Hs = ts(6494);
    class Ts {
      constructor(ss, Cs) {
        this.print = ss, this.now = Cs, this.shown = 0, this.hO = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Gx = [], this.dropped = 0
      }
      line(ss) {
        const Cs = this.now();
        if (Cs - this.second >= 1e3 && (this.second = Cs, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.hO++, void this.store(ss);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ss} (the last line here: the rest go to bloxdDebug.save())` : ss)
      }
      keep(ss) {
        this.sections++, this.store(ss)
      }
      store(ss) {
        this.Gx.push(`${new Date(Date.now()).toISOString()} ${ss}`), this.Gx.length > 2e4 && (this.Gx.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.hO} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Gx].join("\n")
      }
    }
    let Ms = null;

    function ws() {
      if (null === Ms) {
        const ss = new Ts((ss => {
          (0, Es.k)("render", ss)
        }), (() => performance.now()));
        (0, Es.g)("render", (() => ss.dump())), Ms = ss
      }
      return Ms
    }

    function Xs(ss) {
      ws().line(ss)
    }

    function As(ss) {
      ws().keep(ss)
    }

    function Ss(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ss.length <= Cs ? ss : `${ss.slice(0,Cs)}... (${ss.length-Cs} more characters)`
    }

    function us(ss, Cs, ts, ks, os, Es) {
      const Ps = Hs.M.pendingCheck;
      if (null === Ps) return;
      const Os = "undefined" !== typeof WebGL2RenderingContext && ss instanceof WebGL2RenderingContext,
        zs = {
          gl: ss,
          program: ts,
          call: ks,
          LT: os,
          instances: Es,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Ps.draws.push(zs), Os) try {
        const ks = function(ss) {
          const Cs = [],
            ts = new Map,
            ks = Math.min(16, ss.getParameter(Hs.i.MAX_VERTEX_ATTRIBS));
          for (let os = 0; os < ks; os++) {
            if (!ss.getVertexAttrib(os, Hs.i.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const ks = ss.getVertexAttrib(os, Hs.i.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Es = ss.getVertexAttribOffset(os, Hs.i.VERTEX_ATTRIB_ARRAY_POINTER),
              Ps = ss.getVertexAttrib(os, Hs.i.VERTEX_ATTRIB_ARRAY_STRIDE),
              Os = ss.getVertexAttrib(os, Hs.i.VERTEX_ATTRIB_ARRAY_SIZE),
              zs = ss.getVertexAttrib(os, Hs.i.VERTEX_ATTRIB_ARRAY_TYPE),
              hs = "VERTEX_ATTRIB_ARRAY_INTEGER" in ss && ss.getVertexAttrib(os, Hs.i.VERTEX_ATTRIB_ARRAY_INTEGER),
              ps = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ss ? ss.getVertexAttrib(os, Hs.i.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            ts.set(os, {
              buffer: ks,
              offset: Es,
              stride: Ps
            }), Cs.push(`@${os} buf#${(0,Hs.N)(ks)} +${Es} stride ${Ps} ${Os}x0x${zs.toString(16)}${hs?" int":""} div ${ps}`)
          }
          return {
            lines: Cs,
            byLocation: ts
          }
        }(ss);
        if (zs.attributes = ks.lines, "inst" === ts.terrain) {
          const {
            group: os,
            chunk: Os
          } = function(ss, Cs, ts) {
            const ks = Cs.get(Hs.c),
              os = ss.getVertexAttrib(Hs.c, Hs.i.CURRENT_VERTEX_ATTRIB),
              Es = ks ? `+${ks.offset}` : os ? Array.from(os).slice(0, 3).join(",") : "?";
            let Ps = ts.groups.get(Es);
            return void 0 === Ps && (Ps = ts.groups.size, ts.groups.set(Es, Ps)), {
              group: Ps,
              chunk: Es
            }
          }(ss, ks.byLocation, Ps);
          zs.group = os, zs.chunk = Os;
          for (const ss of [Hs.B, Hs.o]) {
            var hs;
            const Cs = null === (hs = ks.byLocation.get(ss)) || void 0 === hs ? void 0 : hs.buffer;
            Cs && zs.pages.push({
              kind: "buf",
              buffer: Cs
            })
          }! function(ss, Cs, ts, ks, os, Es, Ps) {
            const Os = ks.get(Hs.B),
              zs = Ps.parts.get(Es);
            if (void 0 === zs && Ps.parts.size >= Hs.s) return;
            const hs = Math.min(os, Hs.y, Hs.t - (null !== zs && void 0 !== zs ? zs : 0));
            if (null === Os || void 0 === Os || !Os.buffer || hs <= 0) return;
            const ps = ns(ss, Cs, ts);
            if (!ps) return;
            const xs = Os.stride || 12,
              Ds = as(ss, Os.buffer, Os.offset, (hs - 1) * xs + 12),
              qs = new DataView(Ds.buffer),
              fs = function(ss, Cs) {
                const ts = function(ss) {
                    const Cs = bs.get(ss);
                    if (void 0 !== Cs && (null === Cs || ss.isProgram(Cs))) return Cs;
                    Hs.M.inProbe = !0;
                    let ts = null;
                    try {
                      ts = vs(ss, Fs, Bs, "fed", "the record feed")
                    } finally {
                      Hs.M.inProbe = !1
                    }
                    return bs.set(ss, ts), ts
                  }(ss),
                  ks = ts ? Gs(ss, ts, Cs, (() => {
                    ss.drawArraysInstanced(Hs.i.POINTS, 0, 1, Cs)
                  }), "decode probe input (the record feed)") : null;
                return ks ? new Uint32Array(ks.buffer) : null
              }(ss, hs);
            fs || Ps.fed.failed++;
            const Ts = Gs(ss, ps, 4 * hs, (() => {
              ss.drawArraysInstanced(Hs.i.POINTS, 0, 4, hs)
            }));
            if (!Ts) return;
            Ps.parts.set(Es, (null !== zs && void 0 !== zs ? zs : 0) + hs);
            for (let Hs = 0; Hs < hs; Hs++) {
              const ss = Hs * xs,
                Cs = [qs.getUint32(ss, !0), qs.getUint32(ss + 4, !0), qs.getUint32(ss + 8, !0)],
                ts = fs ? [fs[3 * Hs], fs[3 * Hs + 1], fs[3 * Hs + 2]] : Cs;
              fs && (Ps.fed.records++, ts.some(((ss, ts) => ss !== Cs[ts])) && (Ps.fed.differing++, Ps.fed.first.length < 8 && Ps.fed.first.push(`part ${Es} instance ${Hs}: fed ${ts.map(gs).join(" ")} buffer ${Cs.map(gs).join(" ")}`)));
              for (let ks = 0; ks < 4; ks++) {
                const ss = 3 * (4 * Hs + ks);
                Ps.vertices.push({
                  record: ts,
                  slot: ks,
                  group: Es,
                  gpu: [Ts[ss], Ts[ss + 1], Ts[ss + 2]]
                })
              }
            }
          }(ss, Cs, ts, ks.byLocation, Es, os, Ps)
        } else {
          const ks = cs(ss, Cs, 16),
            Es = cs(ss, Cs, 8);
          for (const ss of [ks, Es]) ss && zs.pages.push({
            kind: "tex",
            texture: ss
          });
          ks && function(ss, Cs, ts, ks, os, Es) {
            if (Es.parts.size >= Hs.s) return;
            const Ps = ns(ss, Cs, ts);
            if (!Ps) return;
            let Os = 6 * Hs.t;
            const zs = [];
            for (const [qs, fs] of os) {
              const ss = Math.min(fs, Os, Math.max(6, 6 * Math.floor(Hs.t / os.length)));
              ss > 0 && (zs.push([qs, ss]), Os -= ss)
            }
            const hs = zs.reduce(((ss, Cs) => {
                let [, ts] = Cs;
                return ss + ts
              }), 0),
              ps = Gs(ss, Ps, hs, (() => {
                for (const [Cs, ts] of zs) ss.drawArrays(Hs.i.POINTS, Cs, ts)
              }));
            if (!ps) return;
            let xs = 0;
            for (const [qs, fs] of zs) {
              const Cs = Math.floor(qs / 6),
                ts = Math.floor((qs + fs - 1) / 6) - Cs + 1,
                os = Ks(ss, ks, Hs.g, Cs, ts);
              for (let ss = qs; ss < qs + fs; ss++, xs++) {
                var Ds;
                const ts = 4 * (Math.floor(ss / 6) - Cs),
                  ks = [os[ts], os[ts + 1], os[ts + 2]];
                Es.parts.set(os[ts + 3], (null !== (Ds = Es.parts.get(os[ts + 3])) && void 0 !== Ds ? Ds : 0) + (ss % 6 === 0 ? 1 : 0)), Es.vertices.push({
                  record: ks,
                  slot: Hs.e[ss % 6],
                  group: os[ts + 3],
                  gpu: [ps[3 * xs], ps[3 * xs + 1], ps[3 * xs + 2]]
                })
              }
            }
          }(ss, Cs, ts, ks, os, Ps)
        }
      } catch (ps) {
        Xs(`decode probe failed on program ${(0,Hs.T)(ts)}: ${String(ps)}`)
      }
    }

    function ns(ss, Cs, ts) {
      if (void 0 !== ts.probe) return ts.probe && ls(ss, Cs, ts.probe), ts.probe;
      ts.probe = null, Hs.M.inProbe = !0;
      try {
        ts.probe = function(ss, Cs) {
          return vs(ss, (0, Hs.S)(Cs.vertex), Cs.fragment, Hs.x, `program ${(0,Hs.T)(Cs)}'s twin`)
        }(ss, ts)
      } finally {
        Hs.M.inProbe = !1
      }
      return ts.probe && ls(ss, Cs, ts.probe), ts.probe
    }

    function vs(ss, Cs, ts, ks, os) {
      const Es = [ss.createShader(Hs.i.VERTEX_SHADER), ss.createShader(Hs.i.FRAGMENT_SHADER)],
        Ps = ss.createProgram();
      if (!Ps || !Es[0] || !Es[1]) return null;
      ss.shaderSource(Es[0], Cs), ss.shaderSource(Es[1], ts);
      for (const zs of Es) ss.compileShader(zs), ss.attachShader(Ps, zs);
      ss.transformFeedbackVaryings(Ps, [ks], Hs.i.INTERLEAVED_ATTRIBS), ss.linkProgram(Ps);
      for (const zs of Es) ss.deleteShader(zs);
      var Os;
      return ss.getProgramParameter(Ps, Hs.i.LINK_STATUS) ? Ps : (Xs(`decode probe: ${os} failed to link: ${Ss(null!==(Os=ss.getProgramInfoLog(Ps))&&void 0!==Os?Os:"",300)}`), ss.deleteProgram(Ps), null)
    }

    function ls(ss, Cs, ts) {
      const ks = ss.getProgramParameter(Cs, Hs.i.ACTIVE_UNIFORM_BLOCKS);
      for (let Os = 0; Os < ks; Os++) {
        const ks = ss.getActiveUniformBlockName(Cs, Os),
          os = null === ks ? Hs.i.INVALID_INDEX : ss.getUniformBlockIndex(ts, ks);
        os !== Hs.i.INVALID_INDEX && ss.uniformBlockBinding(ts, os, ss.getActiveUniformBlockParameter(Cs, Os, Hs.i.UNIFORM_BLOCK_BINDING))
      }
      const os = ss.getParameter(Hs.i.CURRENT_PROGRAM);
      ss.useProgram(ts);
      const Es = ss.getProgramParameter(Cs, Hs.i.ACTIVE_UNIFORMS),
        Ps = ss.getActiveUniforms(Cs, [...Array(Es).keys()], Hs.i.UNIFORM_BLOCK_INDEX);
      for (let Os = 0; Os < Es; Os++) {
        const ks = ss.getActiveUniform(Cs, Os);
        if (!ks || -1 !== Ps[Os]) continue;
        const os = ks.name.replace(/\[0\]$/, "");
        for (let Es = 0; Es < ks.size; Es++) {
          const Ps = ks.size > 1 ? `${os}[${Es}]` : ks.name,
            Os = ss.getUniformLocation(Cs, Ps),
            zs = ss.getUniformLocation(ts, Ps);
          Os && zs && Vs(ss, zs, ks.type, ss.getUniform(Cs, Os))
        }
      }
      ss.useProgram(os)
    }

    function Vs(ss, Cs, ts, ks) {
      const os = ArrayBuffer.isView(ks) ? Array.from(ks) : [Number(ks)];
      switch (ts) {
        case Hs.i.FLOAT:
          return void ss.uniform1f(Cs, os[0]);
        case Hs.i.FLOAT_VEC2:
          return void ss.uniform2fv(Cs, os);
        case Hs.i.FLOAT_VEC3:
          return void ss.uniform3fv(Cs, os);
        case Hs.i.FLOAT_VEC4:
          return void ss.uniform4fv(Cs, os);
        case Hs.i.FLOAT_MAT3:
          return void ss.uniformMatrix3fv(Cs, !1, os);
        case Hs.i.FLOAT_MAT4:
          return void ss.uniformMatrix4fv(Cs, !1, os);
        case Hs.i.UNSIGNED_INT:
          return void ss.uniform1ui(Cs, os[0]);
        case Hs.i.UNSIGNED_INT_VEC2:
          return void ss.uniform2uiv(Cs, os);
        case Hs.i.UNSIGNED_INT_VEC3:
          return void ss.uniform3uiv(Cs, os);
        case Hs.i.UNSIGNED_INT_VEC4:
          return void ss.uniform4uiv(Cs, os);
        case Hs.i.INT_VEC2:
          return void ss.uniform2iv(Cs, os);
        case Hs.i.INT_VEC3:
          return void ss.uniform3iv(Cs, os);
        case Hs.i.INT_VEC4:
          return void ss.uniform4iv(Cs, os);
        default:
          ss.uniform1i(Cs, os[0])
      }
    }

    function Gs(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Es = ss.getParameter(Hs.i.CURRENT_PROGRAM),
        Ps = ss.getParameter(Hs.i.TRANSFORM_FEEDBACK_BINDING),
        Os = ss.getParameter(Hs.i.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        zs = ss.getParameter(Hs.i.COPY_READ_BUFFER_BINDING),
        hs = ss.isEnabled(Hs.i.RASTERIZER_DISCARD),
        ps = ss.createTransformFeedback(),
        xs = ss.createBuffer();
      Hs.M.inProbe = !0;
      try {
        const Es = ss.getError();
        Es !== Hs.i.NO_ERROR && Xs(`GL error 0x${Es.toString(16)} pending before the decode probe (the renderer's)`), ss.useProgram(Cs), ss.bindTransformFeedback(Hs.i.TRANSFORM_FEEDBACK, ps), ss.bindBuffer(Hs.i.TRANSFORM_FEEDBACK_BUFFER, xs), ss.bufferData(Hs.i.TRANSFORM_FEEDBACK_BUFFER, 12 * ts, Hs.i.STREAM_READ), ss.bindBufferBase(Hs.i.TRANSFORM_FEEDBACK_BUFFER, 0, xs), ss.enable(Hs.i.RASTERIZER_DISCARD), ss.beginTransformFeedback(Hs.i.POINTS), ks(), ss.endTransformFeedback(), ss.bindBufferBase(Hs.i.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Ps = ss.getError();
        if (Ps !== Hs.i.NO_ERROR) return Xs(`${os}: GL error 0x${Ps.toString(16)} on the feedback draw`), null;
        const Os = new Float32Array(3 * ts);
        return ss.bindBuffer(Hs.i.COPY_READ_BUFFER, xs), ss.getBufferSubData(Hs.i.COPY_READ_BUFFER, 0, Os), Os
      } finally {
        hs || ss.disable(Hs.i.RASTERIZER_DISCARD), ss.bindTransformFeedback(Hs.i.TRANSFORM_FEEDBACK, Ps), ss.bindBuffer(Hs.i.TRANSFORM_FEEDBACK_BUFFER, Os), ss.bindBuffer(Hs.i.COPY_READ_BUFFER, zs), ss.deleteTransformFeedback(ps), ss.deleteBuffer(xs), ss.useProgram(Es), Hs.M.inProbe = !1
      }
    }

    function as(ss, Cs, ts, ks) {
      const os = ss.getParameter(Hs.i.COPY_READ_BUFFER_BINDING),
        Es = new Uint8Array(ks);
      return ss.bindBuffer(Hs.i.COPY_READ_BUFFER, Cs), ss.getBufferSubData(Hs.i.COPY_READ_BUFFER, ts, Es), ss.bindBuffer(Hs.i.COPY_READ_BUFFER, os), Es
    }
    const Fs = `#version 300 es\nlayout(location = ${Hs.B}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Bs = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      bs = new WeakMap;

    function cs(ss, Cs, ts) {
      const ks = ss.getProgramParameter(Cs, Hs.i.ACTIVE_UNIFORMS),
        os = ss.getParameter(Hs.i.ACTIVE_TEXTURE);
      try {
        for (let os = 0; os < ks; os++) {
          const ks = ss.getActiveUniform(Cs, os);
          if ((null === ks || void 0 === ks ? void 0 : ks.type) !== Hs.i.UNSIGNED_INT_SAMPLER_2D) continue;
          const Es = ss.getUniformLocation(Cs, ks.name),
            Ps = Es ? ss.getUniform(Cs, Es) : -1;
          if (Ps < 0) continue;
          ss.activeTexture(Hs.i.TEXTURE0 + Ps);
          const Os = ss.getParameter(Hs.i.TEXTURE_BINDING_2D);
          if (Os && Hs.J.get(Os) === ts) return Os
        }
        return null
      } finally {
        ss.activeTexture(os)
      }
    }

    function Ks(ss, Cs, ts, ks, os) {
      const Es = new Uint32Array(4 * os),
        Ps = ss.getParameter(Hs.i.READ_FRAMEBUFFER_BINDING),
        Os = ss.createFramebuffer();
      ss.bindFramebuffer(Hs.i.READ_FRAMEBUFFER, Os), ss.framebufferTexture2D(Hs.i.READ_FRAMEBUFFER, Hs.i.COLOR_ATTACHMENT0, Hs.i.TEXTURE_2D, Cs, 0);
      try {
        let Cs = 0;
        for (; Cs < os;) {
          const Ps = ks + Cs,
            Os = Ps % ts,
            zs = Math.min(os - Cs, ts - Os);
          ss.readPixels(Os, Math.floor(Ps / ts), zs, 1, Hs.i.RGBA_INTEGER, Hs.i.UNSIGNED_INT, Es.subarray(4 * Cs, 4 * (Cs + zs))), Cs += zs
        }
      } finally {
        ss.bindFramebuffer(Hs.i.READ_FRAMEBUFFER, Ps), ss.deleteFramebuffer(Os)
      }
      return Es
    }

    function Rs(ss, Cs, ts) {
      let ks = 0,
        os = 0;
      for (let zs = 0; zs < Cs.bytes.length; zs += Hs.l) {
        ks++;
        const ss = Math.min(zs + Hs.l, Cs.bytes.length);
        qs(Cs.bytes.subarray(zs, ss)) !== qs(ts.subarray(zs, ss)) && os++
      }
      const Es = `${ss} ${Cs.bytes.length} B cpu ${qs(Cs.bytes).toString(16)} gpu ${qs(ts).toString(16)}, ${os}/${ks} blocks differ${Cs.missed?`, ${Cs.missed} GPU-side writes uncopied`:""}`;
      if (0 === os) return Es;
      const {
        count: Ps,
        offsets: Os
      } = function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const ks = Math.min(ss.length, Cs.length);
        let os = Math.abs(ss.length - Cs.length);
        const Es = [];
        for (let Ps = 0; Ps < ks; Ps++) ss[Ps] !== Cs[Ps] && (os++, Es.length < ts && Es.push(Ps));
        return {
          count: os,
          offsets: Es
        }
      }(Cs.bytes, ts);
      return As([`${Es}: ${Ps} bytes differ`, ...Os.map((ss => `  +${ss}: cpu ${fs(Cs.bytes,ss)} | gpu ${fs(ts,ss)}`))].join("\n")), `${Es}: ${Ps} bytes differ, first at ${Os.join(", ")} (context in the saved file)`
    }

    function Ls(ss) {
      if (0 === ss.vertices.length) return void Xs(`decode probe (${ss.reason}): no terrain draw probed (${ss.draws.length} seen)`);
      const Cs = function(ss) {
          const Cs = new Map;
          for (const ks of ss) {
            const ss = Cs.get(ks.group);
            ss ? ss.push(ks) : Cs.set(ks.group, [ks])
          }
          const ts = {
            vertices: ss.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [ks, os] of Cs) {
            const ss = new Map,
              Cs = os.map((Cs => {
                const ts = ps(Cs.record, Cs.slot),
                  ks = [Cs.gpu[0] - ts[0], Cs.gpu[1] - ts[1], Cs.gpu[2] - ts[2]],
                  os = ks.map((ss => Math.round(64 * ss))).join(","),
                  Es = ss.get(os);
                return Es ? Es.count++ : ss.set(os, {
                  count: 1,
                  offset: ks
                }), ts
              }));
            let Es = [0, 0, 0],
              Ps = 0;
            for (const ts of ss.values()) ts.count > Ps && (Ps = ts.count, Es = ts.offset);
            ts.translations.set(ks, Es), os.forEach(((ss, ks) => {
              var os;
              const Ps = [Cs[ks][0] + Es[0], Cs[ks][1] + Es[1], Cs[ks][2] + Es[2]];
              if (Ps.every(((Cs, ts) => {
                  return ks = ss.gpu[ts], os = Cs, Math.abs(ks - os) <= Math.max(.001, 1e-6 * Math.abs(os));
                  var ks, os
                }))) return;
              ts.mismatches++, ts.byDirection[Os(ss.record[2])]++, ts.byDiagonal[zs(ss.record[2])]++;
              const hs = xs(ss.record);
              ts.byBand[hs] = (null !== (os = ts.byBand[hs]) && void 0 !== os ? os : 0) + 1, ts.first.length < Ds && ts.first.push({
                ...ss,
                expected: Ps
              })
            }))
          }
          return ts
        }(ss.vertices),
        ts = Cs.byDirection.map(((ss, Cs) => ss ? `${Ps[Cs]} ${ss}` : "")).filter(Boolean).join(" "),
        ks = Object.entries(Cs.byBand).map((ss => {
          let [Cs, ts] = ss;
          return `${Cs}: ${ts}`
        })).join(" ");
      if (Xs(`decode probe (${ss.reason}): ${Cs.mismatches}/${Cs.vertices} vertices differ from the CPU decode over ${ss.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Cs.mismatches ? ` by direction [${ts}] diagonal [0: ${Cs.byDiagonal[0]} 1: ${Cs.byDiagonal[1]}] extent [${ks}]` : "")), ss.fed.records > 0 || ss.fed.failed > 0) {
        Xs(`decode probe input: ${ss.fed.differing}/${ss.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ss.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ss.fed.failed ? `; the feed failed on ${ss.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Cs of ss.fed.first) Xs(`  ${Cs}`)
      }
      for (const os of Cs.first) {
        const [ss, Cs, ts] = os.record;
        Xs(`  mismatch part ${os.group} r0 ${ss.toString(16)} r1 ${Cs.toString(16)} r2 ${ts.toString(16)} slot ${os.slot} (${Ps[Os(ts)]}): expected ${os.expected.map(Us).join(",")} gpu ${os.gpu.map(Us).join(",")}`)
      }
      As(`decode probe translations: ${[...Cs.translations].map((ss=>{let[Cs,ts]=ss;return`${Cs}: ${ts.map(Us).join(",")}`})).join("; ")}`)
    }

    function gs(ss) {
      return ss.toString(16)
    }

    function Us(ss) {
      return Number.isInteger(ss) ? String(ss) : ss.toFixed(3)
    }

    function ys(ss) {
      return null !== Hs.M.pendingCheck ? Promise.resolve() : new Promise((Cs => {
        let ts = !1;
        const ks = {
          reason: ss,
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
        Hs.M.pendingCheck = ks;
        const os = () => {
            Hs.M.pendingCheck = null;
            try {
              ! function(ss) {
                Xs(`draw ranges (${ss.reason}): ${ss.terrainDraws} terrain draws in the frame, the first ${ss.draws.length} here`);
                for (const Cs of ss.draws) {
                  const ss = Cs.LT.slice(0, 8).map((ss => {
                      let [Cs, ts] = ss;
                      return `${Cs}+${ts}`
                    })).join(" "),
                    ts = Cs.LT.length > 8 ? ` (+${Cs.LT.length-8} ranges)` : "";
                  Xs(`  ${(0,Hs.T)(Cs.program)} ${Cs.program.terrain} ${Cs.call} ${ss}${ts} x${Cs.instances}${Cs.group>=0?` part ${Cs.group} chunk ${Cs.chunk}`:""} | ${Cs.attributes.join(" | ")}`)
                }
              }(ks), Ls(ks);
              ks.draws.some((ss => "undefined" !== typeof WebGL2RenderingContext && ss.gl instanceof WebGL2RenderingContext)) || 0 === ks.draws.length ? function(ss) {
                const Cs = [],
                  ts = new Map;
                for (const ks of ss)
                  if ("undefined" !== typeof WebGL2RenderingContext && ks.gl instanceof WebGL2RenderingContext)
                    for (const ss of ks.pages) ts.set("buf" === ss.kind ? ss.buffer : ss.texture, {
                      page: ss,
                      gl: ks.gl
                    });
                for (const [ks, {
                    page: os,
                    gl: Es
                  }] of ts) {
                  const ss = Hs.X.get(ks);
                  if (!ss) {
                    Cs.push(`${os.kind}#${(0,Hs.N)(ks)}: no CPU copy (${Hs.M.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === os.kind) {
                    Cs.push(Rs(`buf#${ss.id}`, ss, as(Es, os.buffer, 0, ss.bytes.length)));
                    continue
                  }
                  const ts = Ks(Es, os.texture, ss.width, 0, ss.width * ss.height),
                    Ps = 16 === ss.texelBytes ? new Uint8Array(ts.buffer) : new Uint8Array(new Uint16Array(ts).buffer);
                  Cs.push(Rs(`tex#${ss.id} (${16===ss.texelBytes?"records":"light"})`, ss, Ps))
                }
                for (const ks of Cs) Xs(`page readback ${ks}`)
              }(ks.draws) : Xs("page readback: none on WebGL1 (no buffer readback)")
            } catch (ss) {
              Xs(`check failed: ${String(ss)}`)
            }
            Cs()
          },
          Es = () => {
            if (ks.draws.length > 0 && !ts) return ts = !0, void setTimeout(os, 0);
            ts || requestAnimationFrame(Es)
          };
        requestAnimationFrame(Es), setTimeout((() => {
          ts || (ts = !0, os())
        }), 5e3)
      }))
    }
    var Ws = ts(6503);
    let is = !1;
    const rs = new WeakMap,
      Zs = new WeakMap,
      Qs = new WeakMap,
      Is = {
        gl: 0,
        lost: 0
      };
    let Ys = {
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
      ds = {
        buffer: 0,
        texture: 0
      },
      es = 0;

    function Ns(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return new Uint8Array(ss, Cs, ts || void 0);
      if (!ArrayBuffer.isView(ss)) return null;
      const ks = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        os = ss.byteOffset + Cs * ks,
        Es = ts ? ts * ks : ss.byteLength - Cs * ks;
      return new Uint8Array(ss.buffer, os, Math.max(0, Es))
    }

    function ms(ss, Cs) {
      const ts = function(ss) {
        switch (ss) {
          case Hs.i.ARRAY_BUFFER:
            return Hs.i.ARRAY_BUFFER_BINDING;
          case Hs.i.ELEMENT_ARRAY_BUFFER:
            return Hs.i.ELEMENT_ARRAY_BUFFER_BINDING;
          case Hs.i.COPY_READ_BUFFER:
            return Hs.i.COPY_READ_BUFFER_BINDING;
          case Hs.i.COPY_WRITE_BUFFER:
            return Hs.i.COPY_WRITE_BUFFER_BINDING;
          case Hs.i.UNIFORM_BUFFER:
            return Hs.i.UNIFORM_BUFFER_BINDING;
          case Hs.i.PIXEL_UNPACK_BUFFER:
            return Hs.i.PIXEL_UNPACK_BUFFER_BINDING;
          case Hs.i.TRANSFORM_FEEDBACK_BUFFER:
            return Hs.i.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Cs);
      return ts ? ss.getParameter(ts) : null
    }

    function sC(ss) {
      const Cs = Hs.X.get(ss);
      Cs && (Hs.M.shadowBytes -= Cs.bytes.length, Hs.X.delete(ss))
    }

    function CC(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      sC(ss), Hs.M.shadowBytes + Cs > Hs.F ? Hs.M.uncopied++ : (Hs.M.shadowBytes += Cs, Hs.X.set(ss, {
        id: (0, Hs.N)(ss),
        bytes: new Uint8Array(Cs),
        width: ts,
        height: ks,
        texelBytes: os,
        missed: 0
      }))
    }

    function tC(ss, Cs) {
      for (const ts of ["deleteBuffer", "deleteTexture"])(0, Ws.o)(ss, ts, (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return ts[0] && sC(ts[0]), (0, Ws.k)(ss, this, ts)
      }));
      (0, Ws.o)(ss, "shaderSource", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return ts[0] && "string" === typeof ts[1] && rs.set(ts[0], ts[1]), (0, Ws.k)(ss, this, ts)
      })), (0, Ws.o)(ss, "attachShader", (ss => function() {
        for (var Cs, ts = arguments.length, ks = new Array(ts), os = 0; os < ts; os++) ks[os] = arguments[os];
        const Es = ks[0],
          Ps = null !== (Cs = Zs.get(Es)) && void 0 !== Cs ? Cs : [];
        return Ps.push(ks[1]), Zs.set(Es, Ps), (0, Ws.k)(ss, this, ks)
      })), (0, Ws.o)(ss, "linkProgram", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = (0, Ws.k)(ss, this, ts);
        return Hs.M.inProbe || function(ss, Cs) {
          var ts, ks, os;
          "undefined" !== typeof HTMLCanvasElement && ss.canvas instanceof HTMLCanvasElement && function(ss) {
            if (zC.has(ss)) return;
            zC.add(ss);
            for (const Cs of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ss.addEventListener(Cs, (ss => {
              Is.lost < Ws.e && (Is.lost++, Xs(`${Cs}${"statusMessage"in ss?`: ${String(ss.statusMessage)}`:""}`))
            }))
          }(ss.canvas);
          Hs.M.context ??= ss;
          const Es = null !== (ts = Zs.get(Cs)) && void 0 !== ts ? ts : [];
          let Ps = "",
            Os = "";
          for (const ps of Es) {
            var zs;
            const ss = null !== (zs = rs.get(ps)) && void 0 !== zs ? zs : "";
            /\bgl_Position\b/.test(ss) ? Ps = ss : Os = ss
          }
          const hs = {
            id: (0, Hs.N)(Cs),
            name: null !== (ks = null === (os = Hs.A.exec(Ps)) || void 0 === os ? void 0 : os[1]) && void 0 !== ks ? ks : null,
            gl: ss,
            vertex: Ps,
            fragment: Os,
            terrain: oC(Ps),
            checked: !1,
            firstDraw: !1
          };
          if (Qs.set(Cs, hs), Hs.Q.push([Cs, hs]), null !== hs.terrain) {
            const Cs = Es.map((Cs => {
              var ts;
              return null !== (ts = ss.getShaderInfoLog(Cs)) && void 0 !== ts ? ts : ""
            })).filter((ss => "" !== ss.trim()));
            Cs.length > 0 && As(`program ${(0,Hs.T)(hs)} (${hs.terrain}) shader logs:\n${Ss(Cs.join("\n"))}`)
          }
        }(this, ts[0]), os
      })), (0, Ws.o)(ss, "bufferData", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = (0, Ws.k)(ss, this, ts);
        if (!Hs.M.inProbe) {
          const ss = ms(this, ts[0]);
          if (ss) {
            var Es, Ps, Os;
            const Cs = "number" === typeof ts[1] ? null : Ns(ts[1], null !== (Es = ts[3]) && void 0 !== Es ? Es : 0, null !== (Ps = ts[4]) && void 0 !== Ps ? Ps : 0);
            var zs;
            if (CC(ss, "number" === typeof ts[1] ? ts[1] : null !== (Os = null === Cs || void 0 === Cs ? void 0 : Cs.length) && void 0 !== Os ? Os : 0), Cs) null === (zs = Hs.X.get(ss)) || void 0 === zs || zs.bytes.set(Cs)
          }
        }
        return os
      })), (0, Ws.o)(ss, "bufferSubData", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = (0, Ws.k)(ss, this, ts);
        if (!Hs.M.inProbe) {
          var Es, Ps;
          const ss = ms(this, ts[0]),
            Cs = ss ? Hs.X.get(ss) : void 0,
            ks = Ns(ts[2], null !== (Es = ts[3]) && void 0 !== Es ? Es : 0, null !== (Ps = ts[4]) && void 0 !== Ps ? Ps : 0);
          if (Cs && ks) {
            const ss = ts[1];
            Cs.bytes.set(ks.subarray(0, Math.max(0, Cs.bytes.length - ss)), ss), kC("buffer", Cs, ss, ks.length)
          }
        }
        return os
      })), Cs && ((0, Ws.o)(ss, "copyBufferSubData", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = (0, Ws.k)(ss, this, ts);
        if (!Hs.M.inProbe) {
          const [ss, Cs, ks, os, Es] = ts, Ps = ms(this, ss), Os = ms(this, Cs), zs = Ps ? Hs.X.get(Ps) : void 0, hs = Os ? Hs.X.get(Os) : void 0;
          hs && (zs ? hs.bytes.set(zs.bytes.slice(ks, ks + Es), os) : hs.missed++)
        }
        return os
      })), (0, Ws.o)(ss, "texStorage2D", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = (0, Ws.k)(ss, this, ts),
          [, , Es, Ps, Os] = ts;
        if (!Hs.M.inProbe && (Es === Hs.i.RGBA32UI || Es === Hs.i.RGBA16UI)) {
          const ss = this.getParameter(Hs.i.TEXTURE_BINDING_2D),
            Cs = Es === Hs.i.RGBA32UI ? 16 : 8;
          ss && (Hs.J.set(ss, Cs), CC(ss, Ps * Os * Cs, Ps, Os, Cs))
        }
        return os
      })), (0, Ws.o)(ss, "texSubImage2D", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = (0, Ws.k)(ss, this, ts);
        return !Hs.M.inProbe && ts.length >= 9 && ts[0] === Hs.i.TEXTURE_2D && 0 === ts[1] && function(ss, Cs) {
          var ts;
          const ks = ss.getParameter(Hs.i.TEXTURE_BINDING_2D),
            os = ks ? Hs.X.get(ks) : void 0;
          if (!os) return;
          const [, , Es, Ps, Os, zs] = Cs;
          let hs = Ns(Cs[8], null !== (ts = Cs[9]) && void 0 !== ts ? ts : 0);
          if (null === hs && "number" === typeof Cs[8]) {
            const ts = ms(ss, Hs.i.PIXEL_UNPACK_BUFFER),
              ks = ts ? Hs.X.get(ts) : void 0;
            hs = ks ? ks.bytes.subarray(Cs[8]) : null
          }
          if (null === hs) return void os.missed++;
          const ps = ss.getParameter(Hs.i.UNPACK_ROW_LENGTH) || Os,
            xs = ss.getParameter(Hs.i.UNPACK_SKIP_ROWS),
            Ds = ss.getParameter(Hs.i.UNPACK_SKIP_PIXELS),
            qs = os.texelBytes;
          for (let fs = 0; fs < zs; fs++) {
            const ss = ((xs + fs) * ps + Ds) * qs,
              Cs = ((Ps + fs) * os.width + Es) * qs;
            os.bytes.set(hs.subarray(ss, ss + Os * qs), Cs)
          }
          kC("texture", os, (Ps * os.width + Es) * qs, Os * zs * qs)
        }(this, ts), os
      })), (0, Ws.o)(ss, "copyTexSubImage2D", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = ts[0] === Hs.i.TEXTURE_2D ? this.getParameter(Hs.i.TEXTURE_BINDING_2D) : null,
          Es = os ? Hs.X.get(os) : void 0;
        return Es && Es.missed++, (0, Ws.k)(ss, this, ts)
      })));
      for (const ts of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Ws.o)(ss, ts, (ss => function() {
        for (var Cs = arguments.length, ks = new Array(Cs), os = 0; os < Cs; os++) ks[os] = arguments[os];
        const Es = (0, Ws.k)(ss, this, ks);
        return Hs.M.inProbe || PC(this, ts, ks), Es
      }));
      (0, Ws.o)(ss, "getExtension", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        const os = (0, Ws.k)(ss, this, ts);
        return os && "object" === typeof os && function(ss, Cs, ts) {
          const ks = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Cs in ks) || ts.bloxdRenderDebug) return;
          ts.bloxdRenderDebug = !0;
          for (const os of ks[Cs]) {
            const Cs = ts[os];
            "function" === typeof Cs && (ts[os] = function() {
              for (var ks = arguments.length, Es = new Array(ks), Ps = 0; Ps < ks; Ps++) Es[Ps] = arguments[Ps];
              const Os = (0, Ws.k)(Cs, ts, Es);
              return Hs.M.inProbe || PC(ss, os, Es), Os
            })
          }
        }(this, ts[0], os), os
      }))
    }

    function kC(ss, Cs, ts, ks) {
      ds[ss] += ks, es < 32 && Cs.bytes.length >= 1 << 20 && (es++, As(`upload ${ss} #${Cs.id} +${ts} ${ks} B`))
    }

    function oC(ss) {
      if (!ss.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ss) || /in uvec3 _p2vs_location0\b/.test(ss) ? "inst" : "tex"
    }

    function EC(ss, Cs, ts) {
      var ks;
      if (ts.checked) return;
      ts.checked = !0;
      const os = ss.getProgramParameter(Cs, Hs.i.LINK_STATUS),
        Es = (null !== (ks = ss.getProgramInfoLog(Cs)) && void 0 !== ks ? ks : "").trim();
      var Ps;
      null === ts.terrain && os || (Xs(`program ${(0,Hs.T)(ts)} ${null!==(Ps=ts.terrain)&&void 0!==Ps?Ps:"other"} link ${os?"ok":"FAILED"}${Es?`: ${Ss(Es,300)}`:""}`), Es && As(`program ${(0,Hs.T)(ts)} link log:\n${Ss(Es)}`))
    }

    function PC(ss, Cs, ts) {
      var ks;
      const os = ss.getParameter(Hs.i.CURRENT_PROGRAM),
        Es = os ? Qs.get(os) : void 0;
      if (!os || !Es) return;
      const Ps = null !== (ks = Es.terrain) && void 0 !== ks ? ks : "other",
        {
          LT: Os,
          instances: zs
        } = function(ss, Cs) {
          switch (ss) {
            case "drawArrays":
              return {
                LT: [
                  [Cs[1], Cs[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                LT: [
                  [Cs[1], Cs[2]]
                ], instances: Cs[3]
              };
            case "drawElements":
              return {
                LT: [
                  [0, Cs[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                LT: [
                  [0, Cs[1]]
                ], instances: Cs[4]
              };
            case "multiDrawArraysWEBGL": {
              const ss = Cs[1],
                ts = Cs[3],
                ks = Cs[2],
                os = Cs[4],
                Es = [];
              for (let Ps = 0; Ps < Cs[5]; Ps++) Es.push([ss[ks + Ps], ts[os + Ps]]);
              return {
                LT: Es,
                instances: 1
              }
            }
            default:
              return {
                LT: [], instances: 0
              }
          }
        }(Cs, ts),
        hs = "inst" === Es.terrain ? zs : Os.reduce(((ss, Cs) => {
          let [, ts] = Cs;
          return ss + ts
        }), 0) / 6;
      if (Ys[Ps].draws++, Ys[Ps].faces += hs, null === Es.terrain) return;
      if (Hs.M.context = ss, !Es.firstDraw) {
        Es.firstDraw = !0, EC(ss, os, Es), OC || (OC = !0, Xs(function(ss) {
          var Cs;
          const ts = ss.getParameter(Hs.i.DEPTH_FUNC),
            ks = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let os = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ss && ss.getParameter(Hs.i.DRAW_FRAMEBUFFER_BINDING)) {
            const Cs = ss;
            os = Cs.getFramebufferAttachmentParameter(Hs.i.DRAW_FRAMEBUFFER, Hs.i.DEPTH_ATTACHMENT, Hs.i.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Cs.getFramebufferAttachmentParameter(Hs.i.DRAW_FRAMEBUFFER,Hs.i.DEPTH_ATTACHMENT,Hs.i.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Cs.getFramebufferAttachmentParameter(Hs.i.DRAW_FRAMEBUFFER,Hs.i.DEPTH_ATTACHMENT,Hs.i.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Es = ss.getParameter(Hs.i.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Cs=ks[ts])&&void 0!==Cs?Cs:`0x${ts.toString(16)}`} clear ${Es}${516===ts||518===ts?" (reverse-Z)":""}, samples ${String(ss.getParameter(Hs.i.SAMPLES))}, ${os}`
        }(ss)));
        const ts = ss.getError();
        ts !== Hs.i.NO_ERROR && Is.gl < Ws.e && (Is.gl++, Xs(`GL error 0x${ts.toString(16)} after program ${(0,Hs.T)(Es)}'s first terrain draw (${Cs})`))
      }
      const ps = Hs.M.pendingCheck;
      null !== ps && (ps.terrainDraws++, ps.draws.length < Ws.i && us(ss, os, Es, Cs, Os, zs))
    }
    let OC = !1;
    const zC = new WeakSet;
    var hC = ts(5950),
      pC = ts(6519);
    const xC = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let DC = !1;
    const qC = new WeakSet,
      fC = new WeakMap,
      HC = new WeakMap,
      TC = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let MC = 0,
      wC = !1,
      XC = null,
      AC = {
        draws: 0,
        faces: 0
      };

    function SC(ss) {
      const Cs = globalThis[ss];
      return null === Cs || void 0 === Cs ? void 0 : Cs.prototype
    }

    function uC(ss) {
      return ss && "function" === typeof ss[Symbol.iterator] ? [...ss].sort().join(" ") : ""
    }

    function nC(ss, Cs) {
      const ts = null !== ss && void 0 !== ss ? ss : {},
        ks = null !== Cs && void 0 !== Cs ? Cs : Object.keys(Object.getPrototypeOf(ts)).concat(Object.keys(ts));
      return [...new Set(ks)].filter((ss => "number" === typeof ts[ss])).map((ss => `${ss} ${String(ts[ss])}`)).join(", ")
    }

    function vC(ss, Cs) {
      var ts;
      const ks = null !== (ts = Cs.vertex) && void 0 !== ts ? ts : {};
      if (ks.module && qC.has(ks.module)) {
        var os;
        const ts = String(null !== (os = ks.entryPoint) && void 0 !== os ? os : "");
        if (ts.startsWith("vs_packed") && fC.set(ss, ts), !wC) {
          var Es, Ps, Os, zs, hs;
          wC = !0;
          const ss = null !== (Es = Cs.depthStencil) && void 0 !== Es ? Es : {},
            ks = null !== (Ps = Cs.multisample) && void 0 !== Ps ? Ps : {},
            os = String(null !== (Os = ss.depthCompare) && void 0 !== Os ? Os : "");
          Xs(`WebGPU terrain pipeline ${ts}: depth ${String(null!==(zs=ss.format)&&void 0!==zs?zs:"none")} ${os}${os.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(hs=ks.count)&&void 0!==hs?hs:1)}`)
        }
      }
    }

    function lC(ss) {
      (0, Ws.o)(ss, "setPipeline", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return HC.set(this, ts[0]), (0, Ws.k)(ss, this, ts)
      }));
      for (const Cs of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Ws.o)(ss, Cs, (ss => function() {
        const ts = HC.get(this),
          ks = ts ? fC.get(ts) : void 0;
        for (var os = arguments.length, Es = new Array(os), Ps = 0; Ps < os; Ps++) Es[Ps] = arguments[Ps];
        return void 0 !== ks && VC(Cs, ks, Es), (0, Ws.k)(ss, this, Es)
      }))
    }

    function VC(ss, Cs, ts) {
      var ks;
      (AC.draws++, "draw" === ss || "drawIndexed" === ss) && (AC.faces += ts[0] * (null !== (ks = ts[1]) && void 0 !== ks ? ks : 1) / 6);
      if (null !== XC && XC.length < Ws.i) {
        const ks = ("draw" === ss ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ss ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Cs, ks) => {
          const os = ss.endsWith("Indirect") ? ts[1] : ts[ks];
          return `${Cs} ${String(null!==os&&void 0!==os?os:"instances"===Cs?1:0)}`
        }));
        XC.push(`  ${Cs} ${ss} ${ks.join(" ")}`)
      }
    }

    function GC() {
      if (DC || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      DC = !0, (0, Ws.o)(SC("GPU"), "requestAdapter", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return (0, Ws.k)(ss, this, ts).then((ss => {
          var Cs;
          ss ? function(ss) {
            var Cs;
            const ts = null !== (Cs = ss.info) && void 0 !== Cs ? Cs : {};
            Xs(`WebGPU adapter ${["vendor","architecture","device","description"].map((ss=>{var Cs;return`${ss} "${String(null!==(Cs=ts[ss])&&void 0!==Cs?Cs:"")}"`})).join(" ")}${ss.isFallbackAdapter?" (fallback)":""}`), Xs(`WebGPU adapter features ${uC(ss.features)}`), Xs(`WebGPU adapter limits ${nC(ss.limits,xC)}`), As(`WebGPU adapter all limits ${nC(ss.limits,null)}`)
          }(ss) : Xs(`WebGPU requestAdapter(${JSON.stringify(null!==(Cs=ts[0])&&void 0!==Cs?Cs:{})}) gave none`);
          return ss
        }))
      })), (0, Ws.o)(SC("GPUAdapter"), "requestDevice", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return (0, Ws.k)(ss, this, ts).then((ss => (function(ss) {
          Xs(`WebGPU device features ${uC(ss.features)}`), Xs(`WebGPU device limits ${nC(ss.limits,xC)}`), ss.addEventListener("uncapturederror", (ss => {
            if (TC.uncaptured < Ws.e) {
              var Cs, ts, ks;
              TC.uncaptured++;
              const os = ss.error;
              Xs(`WebGPU uncaptured ${null!==(Cs=null===os||void 0===os||null===(ts=os.constructor)||void 0===ts?void 0:ts.name)&&void 0!==Cs?Cs:"error"}: ${Ss(String(null!==(ks=null===os||void 0===os?void 0:os.message)&&void 0!==ks?ks:""),600)}`)
            }
          }));
          const Cs = ss.lost;
          null === Cs || void 0 === Cs || Cs.then((ss => {
            var Cs;
            Xs(`WebGPU device lost (${String(ss.reason)}): ${Ss(String(null!==(Cs=ss.message)&&void 0!==Cs?Cs:""),600)}`)
          }))
        }(ss), ss)), (ss => {
          throw Xs(`WebGPU requestDevice failed: ${String(ss)}`), ss
        }))
      }));
      const ss = SC("GPUDevice");
      (0, Ws.o)(ss, "createShaderModule", (ss => function() {
        for (var Cs, ts, ks = arguments.length, os = new Array(ks), Es = 0; Es < ks; Es++) os[Es] = arguments[Es];
        const Ps = (0, Ws.k)(ss, this, os);
        return function(ss, Cs) {
          const ts = Cs.includes("decodeQuad");
          ts && qC.add(ss);
          const ks = ss.getCompilationInfo;
          null === ks || void 0 === ks || ks.call(ss).then((ss => {
            if (0 === ss.messages.length && !ts) return;
            const Cs = {};
            for (const ts of ss.messages) {
              var ks;
              Cs[String(ts.type)] = (null !== (ks = Cs[String(ts.type)]) && void 0 !== ks ? ks : 0) + 1
            }
            const os = ss.messages.map((ss => `${String(ss.type)} ${String(ss.lineNum)}:${String(ss.linePos)} ${String(ss.message)}`)).join("\n");
            TC.compile < Ws.e && (TC.compile++, Xs(`WebGPU ${ts?"terrain ":""}shader module compiled: ${JSON.stringify(Cs)}${os?` first: ${Ss(os.split("\n")[0],300)}`:""}`)), os && As(`WebGPU shader module messages:\n${Ss(os)}`)
          }))
        }(Ps, String(null !== (Cs = (null !== (ts = os[0]) && void 0 !== ts ? ts : {}).code) && void 0 !== Cs ? Cs : "")), Ps
      })), (0, Ws.o)(ss, "createRenderPipeline", (ss => function() {
        for (var Cs, ts = arguments.length, ks = new Array(ts), os = 0; os < ts; os++) ks[os] = arguments[os];
        const Es = (0, Ws.k)(ss, this, ks);
        return vC(Es, null !== (Cs = ks[0]) && void 0 !== Cs ? Cs : {}), Es
      })), (0, Ws.o)(ss, "createRenderPipelineAsync", (ss => function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return (0, Ws.k)(ss, this, ts).then((ss => {
          var Cs;
          return vC(ss, null !== (Cs = ts[0]) && void 0 !== Cs ? Cs : {}), ss
        }), (ss => {
          var Cs;
          throw function(ss, Cs) {
            var ts, ks, os;
            if (TC.rejected >= Ws.e) return;
            TC.rejected++;
            const {
              reason: Es,
              message: Ps
            } = null !== Cs && void 0 !== Cs ? Cs : {}, Os = String(null !== (ts = (null !== (ks = ss.vertex) && void 0 !== ks ? ks : {}).entryPoint) && void 0 !== ts ? ts : "");
            Xs(`WebGPU pipeline "${String(null!==(os=ss.label)&&void 0!==os?os:"")}" ${Os} rejected (${String(null!==Es&&void 0!==Es?Es:"no reason")}): ${Ss(String(null!==Ps&&void 0!==Ps?Ps:Cs),600)}`)
          }(null !== (Cs = ts[0]) && void 0 !== Cs ? Cs : {}, ss), ss
        }))
      })), (0, Ws.o)(SC("GPUCanvasContext"), "configure", (ss => function() {
        for (var Cs, ts = arguments.length, ks = new Array(ts), os = 0; os < ts; os++) ks[os] = arguments[os];
        const Es = null !== (Cs = ks[0]) && void 0 !== Cs ? Cs : {};
        var Ps, Os;
        MC++ < 3 && Xs(`WebGPU canvas ${String(Es.format)} ${String(null!==(Ps=Es.colorSpace)&&void 0!==Ps?Ps:"srgb")} alpha ${String(null!==(Os=Es.alphaMode)&&void 0!==Os?Os:"opaque")}`);
        return (0, Ws.k)(ss, this, ks)
      })), lC(SC("GPURenderPassEncoder")), lC(SC("GPURenderBundleEncoder"))
    }
    const aC = 1e4,
      FC = 6e4,
      BC = 5e3,
      bC = 3e3,
      cC = 100;
    let KC = null,
      RC = !1,
      LC = {
        ...hC.c
      },
      gC = !1,
      UC = null,
      yC = 0,
      WC = () => {};
    const iC = new Promise((ss => {
      WC = ss
    }));

    function rC() {
      var ss;
      RC || (RC = !0, LC = Object.assign(window.bloxdRenderDebug ??= {
        ...hC.c
      }, {
        faceCull: "0" === (0, Es.l)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ss = (0, Es.l)("adrenoProbe")) && void 0 !== ss ? ss : ""
      }), Xs("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), is || "undefined" === typeof window || (is = !0, "undefined" !== typeof WebGL2RenderingContext && tC(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && tC(WebGLRenderingContext.prototype, !1)), GC(), (0, Es.b)("renderProbe", (() => {
        dC("console")
      })), IC(), setInterval(NC, BC))
    }

    function ZC(ss) {
      var Cs, ts;
      rC(), KC = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Cs ? Cs : null;
      const ks = `, renderer param ${null!==(ts=(0,Es.l)("renderer"))&&void 0!==ts?ts:"none"}, faceCull ${"0"===LC.faceCull?"off (whole parts)":"on"}, adrenoProbe ${LC.adrenoProbe||"none"}`;
      Xs(`${(0,pC.c)(ss)}${null===ss?"":ks}`)
    }

    function QC() {
      const ss = performance.now(),
        Cs = JC(iC, aC, FC).then((Cs => dC(`${Math.round((performance.now()-ss)/1e3)} s after playable${Cs?"":", no terrain drawn yet"}`)));
      (0, os.c)(Xs, (async () => {
        await Cs, await UC
      }))
    }
    async function JC(ss, Cs, ts) {
      const os = (0, ks.e)(ts).then((() => !1));
      return await (0, ks.e)(Cs), Promise.race([ss.then((() => !0)), os])
    }

    function IC() {
      requestAnimationFrame((() => {
        yC++, IC()
      }))
    }

    function YC() {
      var ss, Cs, ts;
      if (gC) return;
      (gC = !0, Xs(`renderer caps ${null!==(ss=LC.caps)&&void 0!==ss?ss:"(not noted)"}; terrain fetch ${null!==(Cs=LC.fetch)&&void 0!==Cs?Cs:"(not noted)"}`), LC.adrenoProbe) && Xs(`adrenoProbe ${LC.adrenoProbe} asked; in force (storage fetch only): ${null!==(ts=LC.probe)&&void 0!==ts?ts:"(not noted)"}`);
      const ks = Hs.M.context;
      if (ks) {
        for (const ss of function(ss) {
            var Cs;
            const ts = [],
              ks = ss.getExtension("WEBGL_debug_renderer_info"),
              os = ks ? ss.getParameter(ks.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Es = ks ? ss.getParameter(ks.UNMASKED_RENDERER_WEBGL) : "(masked)";
            ts.push(`GL ${String(ss.getParameter(ss.VERSION))} | ${String(ss.getParameter(ss.SHADING_LANGUAGE_VERSION))} | ${String(ss.getParameter(ss.VENDOR))} / ${String(ss.getParameter(ss.RENDERER))}`), ts.push(`GL unmasked ${os} / ${Es}`);
            const Ps = [
              ["MAX_TEXTURE_SIZE", ss.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ss.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ss.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ss.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ss.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ss.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ss.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ss && Ps.push(["MAX_UNIFORM_BLOCK_SIZE", ss.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ss.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ss.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ss.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), ts.push(`GL limits ${Ps.map((Cs=>{let[ts,ks]=Cs;return`${ts} ${String(ss.getParameter(ks))}`})).join(", ")}`);
            const Os = (Cs, ts) => {
              const ks = ss.getShaderPrecisionFormat(Cs, ss.HIGH_FLOAT),
                os = ss.getShaderPrecisionFormat(Cs, ss.HIGH_INT);
              return `${ts} highp float ${ks?`${ks.rangeMin}/${ks.rangeMax}/${ks.precision}`:"?"} int ${os?`${os.rangeMin}/${os.rangeMax}/${os.precision}`:"?"}`
            };
            ts.push(`GL precision ${Os(ss.VERTEX_SHADER,"VS")}, ${Os(ss.FRAGMENT_SHADER,"FS")}`);
            const zs = ss.getContextAttributes();
            return ts.push(`GL context ${JSON.stringify(zs)} drawingBuffer ${ss.drawingBufferWidth}x${ss.drawingBufferHeight}${"drawingBufferFormat"in ss?` format 0x${Number(ss.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ss?` ${String(ss.drawingBufferColorSpace)}`:""}`), ts.push(`GL extensions ${(null!==(Cs=ss.getSupportedExtensions())&&void 0!==Cs?Cs:[]).join(" ")}`), ts
          }(ks)) Xs(ss);
        ! function() {
          if (!Hs.M.context) return;
          let ss = 0,
            Cs = 0;
          for (const [ts, ks] of Hs.Q) !ks.gl.isContextLost() && ks.gl.isProgram(ts) && (Cs++, EC(ks.gl, ts, ks), null !== ks.terrain && ss++);
          Xs(`programs: ${Cs} live of ${Hs.Q.length} linked, ${ss} packed terrain; CPU page copies ${Math.round(Hs.M.shadowBytes/1048576)} MiB (${Hs.M.uncopied} over budget)`)
        }()
      }
    }

    function dC(ss) {
      return UC ??= async function(ss) {
        YC(), "webgpu" === KC ? (eC(), "1" === LC.slotCheck && Xs("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), LC.slotCheck = "1", await
          function(ss) {
            if (null !== XC) return Promise.resolve();
            const Cs = [];
            return XC = Cs, new Promise((ts => {
              setTimeout((() => {
                XC = null, Xs(`WebGPU draw ranges (${ss}): ${Cs.length} terrain draws recorded in a second (first ${Ws.i}; bundles replay without new ones)`);
                for (const ss of Cs) Xs(ss);
                ts()
              }), 1e3)
            }))
          }(ss), await async function() {
            if (await (0, hC.e)(LC, "slotCheck", ["1"], bC, cC), "1" === LC.slotCheck) return void Xs(`slot check: no answer in ${bC} ms (only the storage fetch has one; a later answer logs on its own)`);
            eC()
          }()) : await ys(ss);
        Xs(`check (${ss}) done: bloxdDebug.save() downloads it all`)
      }(ss).catch((Cs => {
        Xs(`check (${ss}) failed: ${String(Cs)}`)
      })).finally((() => {
        UC = null
      })), UC
    }

    function eC() {
      void 0 !== LC.slotCheck && "1" !== LC.slotCheck && (Xs(LC.slotCheck), delete LC.slotCheck)
    }

    function NC() {
      const ss = ss => yC ? (ss / yC).toFixed(1) : "0",
        Cs = function() {
          const ss = AC;
          return AC = {
            draws: 0,
            faces: 0
          }, ss
        }(),
        ts = function() {
          const ss = Ys;
          return Ys = {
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
          }, ss
        }(),
        ks = function() {
          const ss = ds;
          return ds = {
            buffer: 0,
            texture: 0
          }, ss
        }();
      eC(), ("webgpu" === KC ? Cs.draws : ts.inst.draws + ts.tex.draws) > 0 && WC();
      const os = "webgpu" === KC ? [`terrain ${ss(Cs.draws)} draws ${ss(Cs.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ss => ts[ss].draws > 0)).map((Cs => `${Cs} ${ss(ts[Cs].draws)} draws ${ss(ts[Cs].faces)} faces a frame`));
      Xs(`${yC} frames: ${os.join(", ")||"no draws"}; uploaded ${Math.round(ks.buffer/1024)} KiB to buffers, ${Math.round(ks.texture/1024)} KiB to data textures`), yC = 0
    }
  },
  6494: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => Ts,
      B: () => Ps,
      F: () => fs,
      J: () => As,
      M: () => Ss,
      N: () => vs,
      Q: () => ws,
      S: () => Es,
      T: () => Ms,
      X: () => Xs,
      c: () => zs,
      e: () => hs,
      g: () => ps,
      i: () => ks,
      l: () => Hs,
      o: () => Os,
      s: () => xs,
      t: () => Ds,
      x: () => os,
      y: () => qs
    });
    const ks = {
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
      os = "_vs2fs_location0";

    function Es(ss) {
      return ss.replace(`\nvec3 ${os} = vec3(0);\n`, `\nout vec3 ${os};\n`)
    }
    const Ps = 0,
      Os = 4,
      zs = 6,
      hs = [0, 1, 2, 0, 2, 3],
      ps = 2048,
      xs = 4,
      Ds = 256,
      qs = 64,
      fs = 268435456,
      Hs = 65536,
      Ts = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Ms(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const ws = [],
      Xs = new WeakMap,
      As = new WeakMap,
      Ss = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let us = 1;
    const ns = new WeakMap;

    function vs(ss) {
      if (null === ss) return 0;
      let Cs = ns.get(ss);
      return void 0 === Cs && (Cs = us++, ns.set(ss, Cs)), Cs
    }
  },
  6503: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      i: () => Es,
      k: () => Ps,
      o: () => Os
    });
    var ks = ts(6511);
    const os = 20,
      Es = 24,
      Ps = Reflect.apply;

    function Os(ss, Cs, ts) {
      if (!ss) return;
      const os = ss[Cs];
      if ("function" === typeof os) {
        const Es = ts(os);
        ss[Cs] = Es, (0, ks.B)(Es, os)
      }
    }
  },
  6519: (ss, Cs, ts) => {
    function ks(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const Cs = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Cs}`
    }
    ts.d(Cs, {
      c: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);