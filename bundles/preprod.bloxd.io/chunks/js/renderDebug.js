export const id = 63;
export const ids = [63];
export const modules = {
  6438: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs
    });
    var fs = xs(16),
      Bs = xs(19),
      Gs = xs(1530),
      Ys = xs(4348);
    const Xs = 3e4,
      rs = 1e3;

    function Es() {
      return "visible" === document.visibilityState && "inGame" === fs.c.get("gameState") && (0, Gs.u)()
    }

    function qs(ss, ds) {
      (0, Ys.q)() || function(ss, ds, xs) {
        let fs = 0;
        const Bs = setInterval((() => {
          ds() && (fs += rs, fs >= ss && (clearInterval(Bs), xs()))
        }), rs)
      }(Xs, Es, (() => {
        ds().then((() => {
          ss(`saved for the player after ${Xs/1e3} s of play`), (0, Ys.C)(), Bs.k.EE("chat", {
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
  6432: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      installRenderDebug: () => oj,
      renderDebugPlayable: () => Ij,
      startRenderDebug: () => mj,
      waitForDraw: () => Qj
    });
    var fs = xs(2221),
      Bs = xs(6438),
      Gs = xs(4348);
    const Ys = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Xs(ss) {
      return 7 & ss
    }

    function rs(ss) {
      return ss >>> 11 & 1
    }

    function Es(ss) {
      return [1 + (ss >>> 18 & 63), 1 + (ss >>> 24 & 63)]
    }

    function qs(ss, ds) {
      const [xs, , fs] = ss, Bs = Xs(fs), Gs = function(ss, ds, xs) {
        return ds + (1 === (22 >>> ss & 1) ? 4 - xs : xs) & 3
      }(Bs, rs(fs), ds), Ys = Bs >>> 1, [qs, Ns] = Es(xs), Ks = 1 === Gs || 2 === Gs ? qs : 0, ws = Gs >= 2 ? Ns : 0, Ls = [63 & xs, xs >>> 6 & 63, xs >>> 12 & 63];
      return Ls[2 === Ys ? 0 : 2] += Ks, Ls[1 === Ys ? 0 : 1] += ws, Ls[1] += function(ss, ds, xs) {
        const fs = ds >>> 1 !== 1;
        return (fs ? xs >= 2 : 2 === ds) ? -(ss >>> 12 & 15) / 16 : fs ? (ss >>> 24 & 15) / 16 : 0
      }(fs, Bs, Gs), Ls
    }

    function Ns(ss) {
      const ds = Math.max(...Es(ss[0]));
      return 1 === ds ? "1" : ds <= 4 ? "2-4" : ds <= 16 ? "5-16" : "17-64"
    }
    const Ks = 16;

    function ws(ss) {
      let ds = 2166136261;
      for (let xs = 0; xs < ss.length; xs++) ds = Math.imul(ds ^ ss[xs], 16777619);
      return ds >>> 0
    }

    function Ls(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const fs = Math.max(0, ds - xs),
        Bs = Math.min(ss.length, ds + xs),
        Gs = [];
      for (let Ys = fs; Ys < Bs; Ys++) {
        const xs = ss[Ys].toString(16).padStart(2, "0");
        Gs.push(Ys === ds ? `[${xs}]` : xs)
      }
      return Gs.join(" ")
    }
    var Vs = xs(6443);
    class Fs {
      constructor(ss, ds) {
        this.print = ss, this.now = ds, this.shown = 0, this.er = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.KE = [], this.dropped = 0
      }
      line(ss) {
        const ds = this.now();
        if (ds - this.second >= 1e3 && (this.second = ds, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.er++, void this.store(ss);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ss} (the last line here: the rest go to bloxdDebug.save())` : ss)
      }
      keep(ss) {
        this.sections++, this.store(ss)
      }
      store(ss) {
        this.KE.push(`${new Date(Date.now()).toISOString()} ${ss}`), this.KE.length > 2e4 && (this.KE.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.er} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.KE].join("\n")
      }
    }
    let is = null;

    function Os() {
      if (null === is) {
        const ss = new Fs((ss => {
          (0, Gs.k)("render", ss)
        }), (() => performance.now()));
        (0, Gs.h)("render", (() => ss.dump())), is = ss
      }
      return is
    }

    function ps(ss) {
      Os().line(ss)
    }

    function us(ss) {
      Os().keep(ss)
    }

    function gs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ss.length <= ds ? ss : `${ss.slice(0,ds)}... (${ss.length-ds} more characters)`
    }

    function es(ss, ds, xs, fs, Bs, Gs) {
      const Ys = Vs.H.pendingCheck;
      if (null === Ys) return;
      const Xs = "undefined" !== typeof WebGL2RenderingContext && ss instanceof WebGL2RenderingContext,
        rs = {
          gl: ss,
          program: xs,
          call: fs,
          pL: Bs,
          instances: Gs,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Ys.draws.push(rs), Xs) try {
        const fs = function(ss) {
          const ds = [],
            xs = new Map,
            fs = Math.min(16, ss.getParameter(Vs.l.MAX_VERTEX_ATTRIBS));
          for (let Bs = 0; Bs < fs; Bs++) {
            if (!ss.getVertexAttrib(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const fs = ss.getVertexAttrib(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Gs = ss.getVertexAttribOffset(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_POINTER),
              Ys = ss.getVertexAttrib(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_STRIDE),
              Xs = ss.getVertexAttrib(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_SIZE),
              rs = ss.getVertexAttrib(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_TYPE),
              Es = "VERTEX_ATTRIB_ARRAY_INTEGER" in ss && ss.getVertexAttrib(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_INTEGER),
              qs = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ss ? ss.getVertexAttrib(Bs, Vs.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            xs.set(Bs, {
              buffer: fs,
              offset: Gs,
              stride: Ys
            }), ds.push(`@${Bs} buf#${(0,Vs.J)(fs)} +${Gs} stride ${Ys} ${Xs}x0x${rs.toString(16)}${Es?" int":""} div ${qs}`)
          }
          return {
            lines: ds,
            byLocation: xs
          }
        }(ss);
        if (rs.attributes = fs.lines, "inst" === xs.terrain) {
          const {
            group: Bs,
            chunk: Xs
          } = function(ss, ds, xs) {
            const fs = ds.get(Vs.e),
              Bs = ss.getVertexAttrib(Vs.e, Vs.l.CURRENT_VERTEX_ATTRIB),
              Gs = fs ? `+${fs.offset}` : Bs ? Array.from(Bs).slice(0, 3).join(",") : "?";
            let Ys = xs.groups.get(Gs);
            return void 0 === Ys && (Ys = xs.groups.size, xs.groups.set(Gs, Ys)), {
              group: Ys,
              chunk: Gs
            }
          }(ss, fs.byLocation, Ys);
          rs.group = Bs, rs.chunk = Xs;
          for (const ss of [Vs.A, Vs.o]) {
            var Es;
            const ds = null === (Es = fs.byLocation.get(ss)) || void 0 === Es ? void 0 : Es.buffer;
            ds && rs.pages.push({
              kind: "buf",
              buffer: ds
            })
          }! function(ss, ds, xs, fs, Bs, Gs, Ys) {
            const Xs = fs.get(Vs.A),
              rs = Ys.parts.get(Gs);
            if (void 0 === rs && Ys.parts.size >= Vs.r) return;
            const Es = Math.min(Bs, Vs.y, Vs.t - (null !== rs && void 0 !== rs ? rs : 0));
            if (null === Xs || void 0 === Xs || !Xs.buffer || Es <= 0) return;
            const qs = Rs(ss, ds, xs);
            if (!qs) return;
            const Ns = Xs.stride || 12,
              Ks = Hs(ss, Xs.buffer, Xs.offset, (Es - 1) * Ns + 12),
              ws = new DataView(Ks.buffer),
              Ls = function(ss, ds) {
                const xs = function(ss) {
                    const ds = Ts.get(ss);
                    if (void 0 !== ds && (null === ds || ss.isProgram(ds))) return ds;
                    Vs.H.inProbe = !0;
                    let xs = null;
                    try {
                      xs = Ss(ss, vs, Us, "fed", "the record feed")
                    } finally {
                      Vs.H.inProbe = !1
                    }
                    return Ts.set(ss, xs), xs
                  }(ss),
                  fs = xs ? cs(ss, xs, ds, (() => {
                    ss.drawArraysInstanced(Vs.l.POINTS, 0, 1, ds)
                  }), "decode probe input (the record feed)") : null;
                return fs ? new Uint32Array(fs.buffer) : null
              }(ss, Es);
            Ls || Ys.fed.failed++;
            const Fs = cs(ss, qs, 4 * Es, (() => {
              ss.drawArraysInstanced(Vs.l.POINTS, 0, 4, Es)
            }));
            if (!Fs) return;
            Ys.parts.set(Gs, (null !== rs && void 0 !== rs ? rs : 0) + Es);
            for (let Vs = 0; Vs < Es; Vs++) {
              const ss = Vs * Ns,
                ds = [ws.getUint32(ss, !0), ws.getUint32(ss + 4, !0), ws.getUint32(ss + 8, !0)],
                xs = Ls ? [Ls[3 * Vs], Ls[3 * Vs + 1], Ls[3 * Vs + 2]] : ds;
              Ls && (Ys.fed.records++, xs.some(((ss, xs) => ss !== ds[xs])) && (Ys.fed.differing++, Ys.fed.first.length < 8 && Ys.fed.first.push(`part ${Gs} instance ${Vs}: fed ${xs.map(zs).join(" ")} buffer ${ds.map(zs).join(" ")}`)));
              for (let fs = 0; fs < 4; fs++) {
                const ss = 3 * (4 * Vs + fs);
                Ys.vertices.push({
                  record: xs,
                  slot: fs,
                  group: Gs,
                  gpu: [Fs[ss], Fs[ss + 1], Fs[ss + 2]]
                })
              }
            }
          }(ss, ds, xs, fs.byLocation, Gs, Bs, Ys)
        } else {
          const fs = ys(ss, ds, 16),
            Gs = ys(ss, ds, 8);
          for (const ss of [fs, Gs]) ss && rs.pages.push({
            kind: "tex",
            texture: ss
          });
          fs && function(ss, ds, xs, fs, Bs, Gs) {
            if (Gs.parts.size >= Vs.r) return;
            const Ys = Rs(ss, ds, xs);
            if (!Ys) return;
            let Xs = 6 * Vs.t;
            const rs = [];
            for (const [ws, Ls] of Bs) {
              const ss = Math.min(Ls, Xs, Math.max(6, 6 * Math.floor(Vs.t / Bs.length)));
              ss > 0 && (rs.push([ws, ss]), Xs -= ss)
            }
            const Es = rs.reduce(((ss, ds) => {
                let [, xs] = ds;
                return ss + xs
              }), 0),
              qs = cs(ss, Ys, Es, (() => {
                for (const [ds, xs] of rs) ss.drawArrays(Vs.l.POINTS, ds, xs)
              }));
            if (!qs) return;
            let Ns = 0;
            for (const [ws, Ls] of rs) {
              const ds = Math.floor(ws / 6),
                xs = Math.floor((ws + Ls - 1) / 6) - ds + 1,
                Bs = Zs(ss, fs, Vs.i, ds, xs);
              for (let ss = ws; ss < ws + Ls; ss++, Ns++) {
                var Ks;
                const xs = 4 * (Math.floor(ss / 6) - ds),
                  fs = [Bs[xs], Bs[xs + 1], Bs[xs + 2]];
                Gs.parts.set(Bs[xs + 3], (null !== (Ks = Gs.parts.get(Bs[xs + 3])) && void 0 !== Ks ? Ks : 0) + (ss % 6 === 0 ? 1 : 0)), Gs.vertices.push({
                  record: fs,
                  slot: Vs.f[ss % 6],
                  group: Bs[xs + 3],
                  gpu: [qs[3 * Ns], qs[3 * Ns + 1], qs[3 * Ns + 2]]
                })
              }
            }
          }(ss, ds, xs, fs, Bs, Ys)
        }
      } catch (qs) {
        ps(`decode probe failed on program ${(0,Vs.R)(xs)}: ${String(qs)}`)
      }
    }

    function Rs(ss, ds, xs) {
      if (void 0 !== xs.probe) return xs.probe && bs(ss, ds, xs.probe), xs.probe;
      xs.probe = null, Vs.H.inProbe = !0;
      try {
        xs.probe = function(ss, ds) {
          return Ss(ss, (0, Vs.N)(ds.vertex), ds.fragment, Vs.v, `program ${(0,Vs.R)(ds)}'s twin`)
        }(ss, xs)
      } finally {
        Vs.H.inProbe = !1
      }
      return xs.probe && bs(ss, ds, xs.probe), xs.probe
    }

    function Ss(ss, ds, xs, fs, Bs) {
      const Gs = [ss.createShader(Vs.l.VERTEX_SHADER), ss.createShader(Vs.l.FRAGMENT_SHADER)],
        Ys = ss.createProgram();
      if (!Ys || !Gs[0] || !Gs[1]) return null;
      ss.shaderSource(Gs[0], ds), ss.shaderSource(Gs[1], xs);
      for (const rs of Gs) ss.compileShader(rs), ss.attachShader(Ys, rs);
      ss.transformFeedbackVaryings(Ys, [fs], Vs.l.INTERLEAVED_ATTRIBS), ss.linkProgram(Ys);
      for (const rs of Gs) ss.deleteShader(rs);
      var Xs;
      return ss.getProgramParameter(Ys, Vs.l.LINK_STATUS) ? Ys : (ps(`decode probe: ${Bs} failed to link: ${gs(null!==(Xs=ss.getProgramInfoLog(Ys))&&void 0!==Xs?Xs:"",300)}`), ss.deleteProgram(Ys), null)
    }

    function bs(ss, ds, xs) {
      const fs = ss.getProgramParameter(ds, Vs.l.ACTIVE_UNIFORM_BLOCKS);
      for (let Xs = 0; Xs < fs; Xs++) {
        const fs = ss.getActiveUniformBlockName(ds, Xs),
          Bs = null === fs ? Vs.l.INVALID_INDEX : ss.getUniformBlockIndex(xs, fs);
        Bs !== Vs.l.INVALID_INDEX && ss.uniformBlockBinding(xs, Bs, ss.getActiveUniformBlockParameter(ds, Xs, Vs.l.UNIFORM_BLOCK_BINDING))
      }
      const Bs = ss.getParameter(Vs.l.CURRENT_PROGRAM);
      ss.useProgram(xs);
      const Gs = ss.getProgramParameter(ds, Vs.l.ACTIVE_UNIFORMS),
        Ys = ss.getActiveUniforms(ds, [...Array(Gs).keys()], Vs.l.UNIFORM_BLOCK_INDEX);
      for (let Xs = 0; Xs < Gs; Xs++) {
        const fs = ss.getActiveUniform(ds, Xs);
        if (!fs || -1 !== Ys[Xs]) continue;
        const Bs = fs.name.replace(/\[0\]$/, "");
        for (let Gs = 0; Gs < fs.size; Gs++) {
          const Ys = fs.size > 1 ? `${Bs}[${Gs}]` : fs.name,
            Xs = ss.getUniformLocation(ds, Ys),
            rs = ss.getUniformLocation(xs, Ys);
          Xs && rs && Ws(ss, rs, fs.type, ss.getUniform(ds, Xs))
        }
      }
      ss.useProgram(Bs)
    }

    function Ws(ss, ds, xs, fs) {
      const Bs = ArrayBuffer.isView(fs) ? Array.from(fs) : [Number(fs)];
      switch (xs) {
        case Vs.l.FLOAT:
          return void ss.uniform1f(ds, Bs[0]);
        case Vs.l.FLOAT_VEC2:
          return void ss.uniform2fv(ds, Bs);
        case Vs.l.FLOAT_VEC3:
          return void ss.uniform3fv(ds, Bs);
        case Vs.l.FLOAT_VEC4:
          return void ss.uniform4fv(ds, Bs);
        case Vs.l.FLOAT_MAT3:
          return void ss.uniformMatrix3fv(ds, !1, Bs);
        case Vs.l.FLOAT_MAT4:
          return void ss.uniformMatrix4fv(ds, !1, Bs);
        case Vs.l.UNSIGNED_INT:
          return void ss.uniform1ui(ds, Bs[0]);
        case Vs.l.UNSIGNED_INT_VEC2:
          return void ss.uniform2uiv(ds, Bs);
        case Vs.l.UNSIGNED_INT_VEC3:
          return void ss.uniform3uiv(ds, Bs);
        case Vs.l.UNSIGNED_INT_VEC4:
          return void ss.uniform4uiv(ds, Bs);
        case Vs.l.INT_VEC2:
          return void ss.uniform2iv(ds, Bs);
        case Vs.l.INT_VEC3:
          return void ss.uniform3iv(ds, Bs);
        case Vs.l.INT_VEC4:
          return void ss.uniform4iv(ds, Bs);
        default:
          ss.uniform1i(ds, Bs[0])
      }
    }

    function cs(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Gs = ss.getParameter(Vs.l.CURRENT_PROGRAM),
        Ys = ss.getParameter(Vs.l.TRANSFORM_FEEDBACK_BINDING),
        Xs = ss.getParameter(Vs.l.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        rs = ss.getParameter(Vs.l.COPY_READ_BUFFER_BINDING),
        Es = ss.isEnabled(Vs.l.RASTERIZER_DISCARD),
        qs = ss.createTransformFeedback(),
        Ns = ss.createBuffer();
      Vs.H.inProbe = !0;
      try {
        const Gs = ss.getError();
        Gs !== Vs.l.NO_ERROR && ps(`GL error 0x${Gs.toString(16)} pending before the decode probe (the renderer's)`), ss.useProgram(ds), ss.bindTransformFeedback(Vs.l.TRANSFORM_FEEDBACK, qs), ss.bindBuffer(Vs.l.TRANSFORM_FEEDBACK_BUFFER, Ns), ss.bufferData(Vs.l.TRANSFORM_FEEDBACK_BUFFER, 12 * xs, Vs.l.STREAM_READ), ss.bindBufferBase(Vs.l.TRANSFORM_FEEDBACK_BUFFER, 0, Ns), ss.enable(Vs.l.RASTERIZER_DISCARD), ss.beginTransformFeedback(Vs.l.POINTS), fs(), ss.endTransformFeedback(), ss.bindBufferBase(Vs.l.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Ys = ss.getError();
        if (Ys !== Vs.l.NO_ERROR) return ps(`${Bs}: GL error 0x${Ys.toString(16)} on the feedback draw`), null;
        const Xs = new Float32Array(3 * xs);
        return ss.bindBuffer(Vs.l.COPY_READ_BUFFER, Ns), ss.getBufferSubData(Vs.l.COPY_READ_BUFFER, 0, Xs), Xs
      } finally {
        Es || ss.disable(Vs.l.RASTERIZER_DISCARD), ss.bindTransformFeedback(Vs.l.TRANSFORM_FEEDBACK, Ys), ss.bindBuffer(Vs.l.TRANSFORM_FEEDBACK_BUFFER, Xs), ss.bindBuffer(Vs.l.COPY_READ_BUFFER, rs), ss.deleteTransformFeedback(qs), ss.deleteBuffer(Ns), ss.useProgram(Gs), Vs.H.inProbe = !1
      }
    }

    function Hs(ss, ds, xs, fs) {
      const Bs = ss.getParameter(Vs.l.COPY_READ_BUFFER_BINDING),
        Gs = new Uint8Array(fs);
      return ss.bindBuffer(Vs.l.COPY_READ_BUFFER, ds), ss.getBufferSubData(Vs.l.COPY_READ_BUFFER, xs, Gs), ss.bindBuffer(Vs.l.COPY_READ_BUFFER, Bs), Gs
    }
    const vs = `#version 300 es\nlayout(location = ${Vs.A}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Us = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Ts = new WeakMap;

    function ys(ss, ds, xs) {
      const fs = ss.getProgramParameter(ds, Vs.l.ACTIVE_UNIFORMS),
        Bs = ss.getParameter(Vs.l.ACTIVE_TEXTURE);
      try {
        for (let Bs = 0; Bs < fs; Bs++) {
          const fs = ss.getActiveUniform(ds, Bs);
          if ((null === fs || void 0 === fs ? void 0 : fs.type) !== Vs.l.UNSIGNED_INT_SAMPLER_2D) continue;
          const Gs = ss.getUniformLocation(ds, fs.name),
            Ys = Gs ? ss.getUniform(ds, Gs) : -1;
          if (Ys < 0) continue;
          ss.activeTexture(Vs.l.TEXTURE0 + Ys);
          const Xs = ss.getParameter(Vs.l.TEXTURE_BINDING_2D);
          if (Xs && Vs.F.get(Xs) === xs) return Xs
        }
        return null
      } finally {
        ss.activeTexture(Bs)
      }
    }

    function Zs(ss, ds, xs, fs, Bs) {
      const Gs = new Uint32Array(4 * Bs),
        Ys = ss.getParameter(Vs.l.READ_FRAMEBUFFER_BINDING),
        Xs = ss.createFramebuffer();
      ss.bindFramebuffer(Vs.l.READ_FRAMEBUFFER, Xs), ss.framebufferTexture2D(Vs.l.READ_FRAMEBUFFER, Vs.l.COLOR_ATTACHMENT0, Vs.l.TEXTURE_2D, ds, 0);
      try {
        let ds = 0;
        for (; ds < Bs;) {
          const Ys = fs + ds,
            Xs = Ys % xs,
            rs = Math.min(Bs - ds, xs - Xs);
          ss.readPixels(Xs, Math.floor(Ys / xs), rs, 1, Vs.l.RGBA_INTEGER, Vs.l.UNSIGNED_INT, Gs.subarray(4 * ds, 4 * (ds + rs))), ds += rs
        }
      } finally {
        ss.bindFramebuffer(Vs.l.READ_FRAMEBUFFER, Ys), ss.deleteFramebuffer(Xs)
      }
      return Gs
    }

    function Cs(ss, ds, xs) {
      let fs = 0,
        Bs = 0;
      for (let rs = 0; rs < ds.bytes.length; rs += Vs.n) {
        fs++;
        const ss = Math.min(rs + Vs.n, ds.bytes.length);
        ws(ds.bytes.subarray(rs, ss)) !== ws(xs.subarray(rs, ss)) && Bs++
      }
      const Gs = `${ss} ${ds.bytes.length} B cpu ${ws(ds.bytes).toString(16)} gpu ${ws(xs).toString(16)}, ${Bs}/${fs} blocks differ${ds.missed?`, ${ds.missed} GPU-side writes uncopied`:""}`;
      if (0 === Bs) return Gs;
      const {
        count: Ys,
        offsets: Xs
      } = function(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const fs = Math.min(ss.length, ds.length);
        let Bs = Math.abs(ss.length - ds.length);
        const Gs = [];
        for (let Ys = 0; Ys < fs; Ys++) ss[Ys] !== ds[Ys] && (Bs++, Gs.length < xs && Gs.push(Ys));
        return {
          count: Bs,
          offsets: Gs
        }
      }(ds.bytes, xs);
      return us([`${Gs}: ${Ys} bytes differ`, ...Xs.map((ss => `  +${ss}: cpu ${Ls(ds.bytes,ss)} | gpu ${Ls(xs,ss)}`))].join("\n")), `${Gs}: ${Ys} bytes differ, first at ${Xs.join(", ")} (context in the saved file)`
    }

    function As(ss) {
      if (0 === ss.vertices.length) return void ps(`decode probe (${ss.reason}): no terrain draw probed (${ss.draws.length} seen)`);
      const ds = function(ss) {
          const ds = new Map;
          for (const fs of ss) {
            const ss = ds.get(fs.group);
            ss ? ss.push(fs) : ds.set(fs.group, [fs])
          }
          const xs = {
            vertices: ss.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [fs, Bs] of ds) {
            const ss = new Map,
              ds = Bs.map((ds => {
                const xs = qs(ds.record, ds.slot),
                  fs = [ds.gpu[0] - xs[0], ds.gpu[1] - xs[1], ds.gpu[2] - xs[2]],
                  Bs = fs.map((ss => Math.round(64 * ss))).join(","),
                  Gs = ss.get(Bs);
                return Gs ? Gs.count++ : ss.set(Bs, {
                  count: 1,
                  offset: fs
                }), xs
              }));
            let Gs = [0, 0, 0],
              Ys = 0;
            for (const xs of ss.values()) xs.count > Ys && (Ys = xs.count, Gs = xs.offset);
            xs.translations.set(fs, Gs), Bs.forEach(((ss, fs) => {
              var Bs;
              const Ys = [ds[fs][0] + Gs[0], ds[fs][1] + Gs[1], ds[fs][2] + Gs[2]];
              if (Ys.every(((ds, xs) => {
                  return fs = ss.gpu[xs], Bs = ds, Math.abs(fs - Bs) <= Math.max(.001, 1e-6 * Math.abs(Bs));
                  var fs, Bs
                }))) return;
              xs.mismatches++, xs.byDirection[Xs(ss.record[2])]++, xs.byDiagonal[rs(ss.record[2])]++;
              const Es = Ns(ss.record);
              xs.byBand[Es] = (null !== (Bs = xs.byBand[Es]) && void 0 !== Bs ? Bs : 0) + 1, xs.first.length < Ks && xs.first.push({
                ...ss,
                expected: Ys
              })
            }))
          }
          return xs
        }(ss.vertices),
        xs = ds.byDirection.map(((ss, ds) => ss ? `${Ys[ds]} ${ss}` : "")).filter(Boolean).join(" "),
        fs = Object.entries(ds.byBand).map((ss => {
          let [ds, xs] = ss;
          return `${ds}: ${xs}`
        })).join(" ");
      if (ps(`decode probe (${ss.reason}): ${ds.mismatches}/${ds.vertices} vertices differ from the CPU decode over ${ss.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ds.mismatches ? ` by direction [${xs}] diagonal [0: ${ds.byDiagonal[0]} 1: ${ds.byDiagonal[1]}] extent [${fs}]` : "")), ss.fed.records > 0 || ss.fed.failed > 0) {
        ps(`decode probe input: ${ss.fed.differing}/${ss.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ss.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ss.fed.failed ? `; the feed failed on ${ss.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const ds of ss.fed.first) ps(`  ${ds}`)
      }
      for (const Bs of ds.first) {
        const [ss, ds, xs] = Bs.record;
        ps(`  mismatch part ${Bs.group} r0 ${ss.toString(16)} r1 ${ds.toString(16)} r2 ${xs.toString(16)} slot ${Bs.slot} (${Ys[Xs(xs)]}): expected ${Bs.expected.map(as).join(",")} gpu ${Bs.gpu.map(as).join(",")}`)
      }
      us(`decode probe translations: ${[...ds.translations].map((ss=>{let[ds,xs]=ss;return`${ds}: ${xs.map(as).join(",")}`})).join("; ")}`)
    }

    function zs(ss) {
      return ss.toString(16)
    }

    function as(ss) {
      return Number.isInteger(ss) ? String(ss) : ss.toFixed(3)
    }

    function ls(ss) {
      return null !== Vs.H.pendingCheck ? Promise.resolve() : new Promise((ds => {
        let xs = !1;
        const fs = {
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
        Vs.H.pendingCheck = fs;
        const Bs = () => {
            Vs.H.pendingCheck = null;
            try {
              ! function(ss) {
                ps(`draw ranges (${ss.reason}): ${ss.terrainDraws} terrain draws in the frame, the first ${ss.draws.length} here`);
                for (const ds of ss.draws) {
                  const ss = ds.pL.slice(0, 8).map((ss => {
                      let [ds, xs] = ss;
                      return `${ds}+${xs}`
                    })).join(" "),
                    xs = ds.pL.length > 8 ? ` (+${ds.pL.length-8} ranges)` : "";
                  ps(`  ${(0,Vs.R)(ds.program)} ${ds.program.terrain} ${ds.call} ${ss}${xs} x${ds.instances}${ds.group>=0?` part ${ds.group} chunk ${ds.chunk}`:""} | ${ds.attributes.join(" | ")}`)
                }
              }(fs), As(fs);
              fs.draws.some((ss => "undefined" !== typeof WebGL2RenderingContext && ss.gl instanceof WebGL2RenderingContext)) || 0 === fs.draws.length ? function(ss) {
                const ds = [],
                  xs = new Map;
                for (const fs of ss)
                  if ("undefined" !== typeof WebGL2RenderingContext && fs.gl instanceof WebGL2RenderingContext)
                    for (const ss of fs.pages) xs.set("buf" === ss.kind ? ss.buffer : ss.texture, {
                      page: ss,
                      gl: fs.gl
                    });
                for (const [fs, {
                    page: Bs,
                    gl: Gs
                  }] of xs) {
                  const ss = Vs.V.get(fs);
                  if (!ss) {
                    ds.push(`${Bs.kind}#${(0,Vs.J)(fs)}: no CPU copy (${Vs.H.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Bs.kind) {
                    ds.push(Cs(`buf#${ss.id}`, ss, Hs(Gs, Bs.buffer, 0, ss.bytes.length)));
                    continue
                  }
                  const xs = Zs(Gs, Bs.texture, ss.width, 0, ss.width * ss.height),
                    Ys = 16 === ss.texelBytes ? new Uint8Array(xs.buffer) : new Uint8Array(new Uint16Array(xs).buffer);
                  ds.push(Cs(`tex#${ss.id} (${16===ss.texelBytes?"records":"light"})`, ss, Ys))
                }
                for (const fs of ds) ps(`page readback ${fs}`)
              }(fs.draws) : ps("page readback: none on WebGL1 (no buffer readback)")
            } catch (ss) {
              ps(`check failed: ${String(ss)}`)
            }
            ds()
          },
          Gs = () => {
            if (fs.draws.length > 0 && !xs) return xs = !0, void setTimeout(Bs, 0);
            xs || requestAnimationFrame(Gs)
          };
        requestAnimationFrame(Gs), setTimeout((() => {
          xs || (xs = !0, Bs())
        }), 5e3)
      }))
    }
    var os = xs(6451);
    let ms = !1;
    const Is = new WeakMap,
      Qs = new WeakMap,
      ks = new WeakMap,
      Ps = {
        gl: 0,
        lost: 0
      };
    let ns = {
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
      Ms = {
        buffer: 0,
        texture: 0
      },
      ts = 0;

    function hs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return new Uint8Array(ss, ds, xs || void 0);
      if (!ArrayBuffer.isView(ss)) return null;
      const fs = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        Bs = ss.byteOffset + ds * fs,
        Gs = xs ? xs * fs : ss.byteLength - ds * fs;
      return new Uint8Array(ss.buffer, Bs, Math.max(0, Gs))
    }

    function Ds(ss, ds) {
      const xs = function(ss) {
        switch (ss) {
          case Vs.l.ARRAY_BUFFER:
            return Vs.l.ARRAY_BUFFER_BINDING;
          case Vs.l.ELEMENT_ARRAY_BUFFER:
            return Vs.l.ELEMENT_ARRAY_BUFFER_BINDING;
          case Vs.l.COPY_READ_BUFFER:
            return Vs.l.COPY_READ_BUFFER_BINDING;
          case Vs.l.COPY_WRITE_BUFFER:
            return Vs.l.COPY_WRITE_BUFFER_BINDING;
          case Vs.l.UNIFORM_BUFFER:
            return Vs.l.UNIFORM_BUFFER_BINDING;
          case Vs.l.PIXEL_UNPACK_BUFFER:
            return Vs.l.PIXEL_UNPACK_BUFFER_BINDING;
          case Vs.l.TRANSFORM_FEEDBACK_BUFFER:
            return Vs.l.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(ds);
      return xs ? ss.getParameter(xs) : null
    }

    function sj(ss) {
      const ds = Vs.V.get(ss);
      ds && (Vs.H.shadowBytes -= ds.bytes.length, Vs.V.delete(ss))
    }

    function jj(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      sj(ss), Vs.H.shadowBytes + ds > Vs.B ? Vs.H.uncopied++ : (Vs.H.shadowBytes += ds, Vs.V.set(ss, {
        id: (0, Vs.J)(ss),
        bytes: new Uint8Array(ds),
        width: xs,
        height: fs,
        texelBytes: Bs,
        missed: 0
      }))
    }

    function dj(ss, ds) {
      for (const xs of ["deleteBuffer", "deleteTexture"])(0, os.k)(ss, xs, (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return xs[0] && sj(xs[0]), (0, os.h)(ss, this, xs)
      }));
      (0, os.k)(ss, "shaderSource", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return xs[0] && "string" === typeof xs[1] && Is.set(xs[0], xs[1]), (0, os.h)(ss, this, xs)
      })), (0, os.k)(ss, "attachShader", (ss => function() {
        for (var ds, xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
        const Gs = fs[0],
          Ys = null !== (ds = Qs.get(Gs)) && void 0 !== ds ? ds : [];
        return Ys.push(fs[1]), Qs.set(Gs, Ys), (0, os.h)(ss, this, fs)
      })), (0, os.k)(ss, "linkProgram", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = (0, os.h)(ss, this, xs);
        return Vs.H.inProbe || function(ss, ds) {
          var xs, fs, Bs;
          "undefined" !== typeof HTMLCanvasElement && ss.canvas instanceof HTMLCanvasElement && function(ss) {
            if (Yj.has(ss)) return;
            Yj.add(ss);
            for (const ds of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ss.addEventListener(ds, (ss => {
              Ps.lost < os.b && (Ps.lost++, ps(`${ds}${"statusMessage"in ss?`: ${String(ss.statusMessage)}`:""}`))
            }))
          }(ss.canvas);
          Vs.H.context ??= ss;
          const Gs = null !== (xs = Qs.get(ds)) && void 0 !== xs ? xs : [];
          let Ys = "",
            Xs = "";
          for (const qs of Gs) {
            var rs;
            const ss = null !== (rs = Is.get(qs)) && void 0 !== rs ? rs : "";
            /\bgl_Position\b/.test(ss) ? Ys = ss : Xs = ss
          }
          const Es = {
            id: (0, Vs.J)(ds),
            name: null !== (fs = null === (Bs = Vs.z.exec(Ys)) || void 0 === Bs ? void 0 : Bs[1]) && void 0 !== fs ? fs : null,
            gl: ss,
            vertex: Ys,
            fragment: Xs,
            terrain: fj(Ys),
            checked: !1,
            firstDraw: !1
          };
          if (ks.set(ds, Es), Vs.L.push([ds, Es]), null !== Es.terrain) {
            const ds = Gs.map((ds => {
              var xs;
              return null !== (xs = ss.getShaderInfoLog(ds)) && void 0 !== xs ? xs : ""
            })).filter((ss => "" !== ss.trim()));
            ds.length > 0 && us(`program ${(0,Vs.R)(Es)} (${Es.terrain}) shader logs:\n${gs(ds.join("\n"))}`)
          }
        }(this, xs[0]), Bs
      })), (0, os.k)(ss, "bufferData", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = (0, os.h)(ss, this, xs);
        if (!Vs.H.inProbe) {
          const ss = Ds(this, xs[0]);
          if (ss) {
            var Gs, Ys, Xs;
            const ds = "number" === typeof xs[1] ? null : hs(xs[1], null !== (Gs = xs[3]) && void 0 !== Gs ? Gs : 0, null !== (Ys = xs[4]) && void 0 !== Ys ? Ys : 0);
            var rs;
            if (jj(ss, "number" === typeof xs[1] ? xs[1] : null !== (Xs = null === ds || void 0 === ds ? void 0 : ds.length) && void 0 !== Xs ? Xs : 0), ds) null === (rs = Vs.V.get(ss)) || void 0 === rs || rs.bytes.set(ds)
          }
        }
        return Bs
      })), (0, os.k)(ss, "bufferSubData", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = (0, os.h)(ss, this, xs);
        if (!Vs.H.inProbe) {
          var Gs, Ys;
          const ss = Ds(this, xs[0]),
            ds = ss ? Vs.V.get(ss) : void 0,
            fs = hs(xs[2], null !== (Gs = xs[3]) && void 0 !== Gs ? Gs : 0, null !== (Ys = xs[4]) && void 0 !== Ys ? Ys : 0);
          if (ds && fs) {
            const ss = xs[1];
            ds.bytes.set(fs.subarray(0, Math.max(0, ds.bytes.length - ss)), ss), xj("buffer", ds, ss, fs.length)
          }
        }
        return Bs
      })), ds && ((0, os.k)(ss, "copyBufferSubData", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = (0, os.h)(ss, this, xs);
        if (!Vs.H.inProbe) {
          const [ss, ds, fs, Bs, Gs] = xs, Ys = Ds(this, ss), Xs = Ds(this, ds), rs = Ys ? Vs.V.get(Ys) : void 0, Es = Xs ? Vs.V.get(Xs) : void 0;
          Es && (rs ? Es.bytes.set(rs.bytes.slice(fs, fs + Gs), Bs) : Es.missed++)
        }
        return Bs
      })), (0, os.k)(ss, "texStorage2D", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = (0, os.h)(ss, this, xs),
          [, , Gs, Ys, Xs] = xs;
        if (!Vs.H.inProbe && (Gs === Vs.l.RGBA32UI || Gs === Vs.l.RGBA16UI)) {
          const ss = this.getParameter(Vs.l.TEXTURE_BINDING_2D),
            ds = Gs === Vs.l.RGBA32UI ? 16 : 8;
          ss && (Vs.F.set(ss, ds), jj(ss, Ys * Xs * ds, Ys, Xs, ds))
        }
        return Bs
      })), (0, os.k)(ss, "texSubImage2D", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = (0, os.h)(ss, this, xs);
        return !Vs.H.inProbe && xs.length >= 9 && xs[0] === Vs.l.TEXTURE_2D && 0 === xs[1] && function(ss, ds) {
          var xs;
          const fs = ss.getParameter(Vs.l.TEXTURE_BINDING_2D),
            Bs = fs ? Vs.V.get(fs) : void 0;
          if (!Bs) return;
          const [, , Gs, Ys, Xs, rs] = ds;
          let Es = hs(ds[8], null !== (xs = ds[9]) && void 0 !== xs ? xs : 0);
          if (null === Es && "number" === typeof ds[8]) {
            const xs = Ds(ss, Vs.l.PIXEL_UNPACK_BUFFER),
              fs = xs ? Vs.V.get(xs) : void 0;
            Es = fs ? fs.bytes.subarray(ds[8]) : null
          }
          if (null === Es) return void Bs.missed++;
          const qs = ss.getParameter(Vs.l.UNPACK_ROW_LENGTH) || Xs,
            Ns = ss.getParameter(Vs.l.UNPACK_SKIP_ROWS),
            Ks = ss.getParameter(Vs.l.UNPACK_SKIP_PIXELS),
            ws = Bs.texelBytes;
          for (let Ls = 0; Ls < rs; Ls++) {
            const ss = ((Ns + Ls) * qs + Ks) * ws,
              ds = ((Ys + Ls) * Bs.width + Gs) * ws;
            Bs.bytes.set(Es.subarray(ss, ss + Xs * ws), ds)
          }
          xj("texture", Bs, (Ys * Bs.width + Gs) * ws, Xs * rs * ws)
        }(this, xs), Bs
      })), (0, os.k)(ss, "copyTexSubImage2D", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = xs[0] === Vs.l.TEXTURE_2D ? this.getParameter(Vs.l.TEXTURE_BINDING_2D) : null,
          Gs = Bs ? Vs.V.get(Bs) : void 0;
        return Gs && Gs.missed++, (0, os.h)(ss, this, xs)
      })));
      for (const xs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, os.k)(ss, xs, (ss => function() {
        for (var ds = arguments.length, fs = new Array(ds), Bs = 0; Bs < ds; Bs++) fs[Bs] = arguments[Bs];
        const Gs = (0, os.h)(ss, this, fs);
        return Vs.H.inProbe || Bj(this, xs, fs), Gs
      }));
      (0, os.k)(ss, "getExtension", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        const Bs = (0, os.h)(ss, this, xs);
        return Bs && "object" === typeof Bs && function(ss, ds, xs) {
          const fs = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(ds in fs) || xs.bloxdRenderDebug) return;
          xs.bloxdRenderDebug = !0;
          for (const Bs of fs[ds]) {
            const ds = xs[Bs];
            "function" === typeof ds && (xs[Bs] = function() {
              for (var fs = arguments.length, Gs = new Array(fs), Ys = 0; Ys < fs; Ys++) Gs[Ys] = arguments[Ys];
              const Xs = (0, os.h)(ds, xs, Gs);
              return Vs.H.inProbe || Bj(ss, Bs, Gs), Xs
            })
          }
        }(this, xs[0], Bs), Bs
      }))
    }

    function xj(ss, ds, xs, fs) {
      Ms[ss] += fs, ts < 32 && ds.bytes.length >= 1 << 20 && (ts++, us(`upload ${ss} #${ds.id} +${xs} ${fs} B`))
    }

    function fj(ss) {
      if (!ss.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ss) || /in uvec3 _p2vs_location0\b/.test(ss) ? "inst" : "tex"
    }

    function Jj(ss, ds, xs) {
      var fs;
      if (xs.checked) return;
      xs.checked = !0;
      const Bs = ss.getProgramParameter(ds, Vs.l.LINK_STATUS),
        Gs = (null !== (fs = ss.getProgramInfoLog(ds)) && void 0 !== fs ? fs : "").trim();
      var Ys;
      null === xs.terrain && Bs || (ps(`program ${(0,Vs.R)(xs)} ${null!==(Ys=xs.terrain)&&void 0!==Ys?Ys:"other"} link ${Bs?"ok":"FAILED"}${Gs?`: ${gs(Gs,300)}`:""}`), Gs && us(`program ${(0,Vs.R)(xs)} link log:\n${gs(Gs)}`))
    }

    function Bj(ss, ds, xs) {
      var fs;
      const Bs = ss.getParameter(Vs.l.CURRENT_PROGRAM),
        Gs = Bs ? ks.get(Bs) : void 0;
      if (!Bs || !Gs) return;
      const Ys = null !== (fs = Gs.terrain) && void 0 !== fs ? fs : "other",
        {
          pL: Xs,
          instances: rs
        } = function(ss, ds) {
          switch (ss) {
            case "drawArrays":
              return {
                pL: [
                  [ds[1], ds[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                pL: [
                  [ds[1], ds[2]]
                ], instances: ds[3]
              };
            case "drawElements":
              return {
                pL: [
                  [0, ds[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                pL: [
                  [0, ds[1]]
                ], instances: ds[4]
              };
            case "multiDrawArraysWEBGL": {
              const ss = ds[1],
                xs = ds[3],
                fs = ds[2],
                Bs = ds[4],
                Gs = [];
              for (let Ys = 0; Ys < ds[5]; Ys++) Gs.push([ss[fs + Ys], xs[Bs + Ys]]);
              return {
                pL: Gs,
                instances: 1
              }
            }
            default:
              return {
                pL: [], instances: 0
              }
          }
        }(ds, xs),
        Es = "inst" === Gs.terrain ? rs : Xs.reduce(((ss, ds) => {
          let [, xs] = ds;
          return ss + xs
        }), 0) / 6;
      if (ns[Ys].draws++, ns[Ys].faces += Es, null === Gs.terrain) return;
      if (Vs.H.context = ss, !Gs.firstDraw) {
        Gs.firstDraw = !0, Jj(ss, Bs, Gs), Gj || (Gj = !0, ps(function(ss) {
          var ds;
          const xs = ss.getParameter(Vs.l.DEPTH_FUNC),
            fs = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Bs = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ss && ss.getParameter(Vs.l.DRAW_FRAMEBUFFER_BINDING)) {
            const ds = ss;
            Bs = ds.getFramebufferAttachmentParameter(Vs.l.DRAW_FRAMEBUFFER, Vs.l.DEPTH_ATTACHMENT, Vs.l.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ds.getFramebufferAttachmentParameter(Vs.l.DRAW_FRAMEBUFFER,Vs.l.DEPTH_ATTACHMENT,Vs.l.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(ds.getFramebufferAttachmentParameter(Vs.l.DRAW_FRAMEBUFFER,Vs.l.DEPTH_ATTACHMENT,Vs.l.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Gs = ss.getParameter(Vs.l.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(ds=fs[xs])&&void 0!==ds?ds:`0x${xs.toString(16)}`} clear ${Gs}${516===xs||518===xs?" (reverse-Z)":""}, samples ${String(ss.getParameter(Vs.l.SAMPLES))}, ${Bs}`
        }(ss)));
        const xs = ss.getError();
        xs !== Vs.l.NO_ERROR && Ps.gl < os.b && (Ps.gl++, ps(`GL error 0x${xs.toString(16)} after program ${(0,Vs.R)(Gs)}'s first terrain draw (${ds})`))
      }
      const qs = Vs.H.pendingCheck;
      null !== qs && (qs.terrainDraws++, qs.draws.length < os.f && es(ss, Bs, Gs, ds, Xs, rs))
    }
    let Gj = !1;
    const Yj = new WeakSet;
    var Xj = xs(5916),
      rj = xs(6463);
    const Ej = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let qj = !1;
    const Nj = new WeakSet,
      Kj = new WeakMap,
      wj = new WeakMap,
      Lj = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Vj = 0,
      Fj = !1,
      ij = null,
      Oj = {
        draws: 0,
        faces: 0
      };

    function pj(ss) {
      const ds = globalThis[ss];
      return null === ds || void 0 === ds ? void 0 : ds.prototype
    }

    function uj(ss) {
      return ss && "function" === typeof ss[Symbol.iterator] ? [...ss].sort().join(" ") : ""
    }

    function gj(ss, ds) {
      const xs = null !== ss && void 0 !== ss ? ss : {},
        fs = null !== ds && void 0 !== ds ? ds : Object.keys(Object.getPrototypeOf(xs)).concat(Object.keys(xs));
      return [...new Set(fs)].filter((ss => "number" === typeof xs[ss])).map((ss => `${ss} ${String(xs[ss])}`)).join(", ")
    }

    function ej(ss, ds) {
      var xs;
      const fs = null !== (xs = ds.vertex) && void 0 !== xs ? xs : {};
      if (fs.module && Nj.has(fs.module)) {
        var Bs;
        const xs = String(null !== (Bs = fs.entryPoint) && void 0 !== Bs ? Bs : "");
        if (xs.startsWith("vs_packed") && Kj.set(ss, xs), !Fj) {
          var Gs, Ys, Xs, rs, Es;
          Fj = !0;
          const ss = null !== (Gs = ds.depthStencil) && void 0 !== Gs ? Gs : {},
            fs = null !== (Ys = ds.multisample) && void 0 !== Ys ? Ys : {},
            Bs = String(null !== (Xs = ss.depthCompare) && void 0 !== Xs ? Xs : "");
          ps(`WebGPU terrain pipeline ${xs}: depth ${String(null!==(rs=ss.format)&&void 0!==rs?rs:"none")} ${Bs}${Bs.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Es=fs.count)&&void 0!==Es?Es:1)}`)
        }
      }
    }

    function Rj(ss) {
      (0, os.k)(ss, "setPipeline", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return wj.set(this, xs[0]), (0, os.h)(ss, this, xs)
      }));
      for (const ds of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, os.k)(ss, ds, (ss => function() {
        const xs = wj.get(this),
          fs = xs ? Kj.get(xs) : void 0;
        for (var Bs = arguments.length, Gs = new Array(Bs), Ys = 0; Ys < Bs; Ys++) Gs[Ys] = arguments[Ys];
        return void 0 !== fs && Sj(ds, fs, Gs), (0, os.h)(ss, this, Gs)
      }))
    }

    function Sj(ss, ds, xs) {
      var fs;
      (Oj.draws++, "draw" === ss || "drawIndexed" === ss) && (Oj.faces += xs[0] * (null !== (fs = xs[1]) && void 0 !== fs ? fs : 1) / 6);
      if (null !== ij && ij.length < os.f) {
        const fs = ("draw" === ss ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ss ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((ds, fs) => {
          const Bs = ss.endsWith("Indirect") ? xs[1] : xs[fs];
          return `${ds} ${String(null!==Bs&&void 0!==Bs?Bs:"instances"===ds?1:0)}`
        }));
        ij.push(`  ${ds} ${ss} ${fs.join(" ")}`)
      }
    }

    function bj() {
      if (qj || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      qj = !0, (0, os.k)(pj("GPU"), "requestAdapter", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return (0, os.h)(ss, this, xs).then((ss => {
          var ds;
          ss ? function(ss) {
            var ds;
            const xs = null !== (ds = ss.info) && void 0 !== ds ? ds : {};
            ps(`WebGPU adapter ${["vendor","architecture","device","description"].map((ss=>{var ds;return`${ss} "${String(null!==(ds=xs[ss])&&void 0!==ds?ds:"")}"`})).join(" ")}${ss.isFallbackAdapter?" (fallback)":""}`), ps(`WebGPU adapter features ${uj(ss.features)}`), ps(`WebGPU adapter limits ${gj(ss.limits,Ej)}`), us(`WebGPU adapter all limits ${gj(ss.limits,null)}`)
          }(ss) : ps(`WebGPU requestAdapter(${JSON.stringify(null!==(ds=xs[0])&&void 0!==ds?ds:{})}) gave none`);
          return ss
        }))
      })), (0, os.k)(pj("GPUAdapter"), "requestDevice", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return (0, os.h)(ss, this, xs).then((ss => (function(ss) {
          ps(`WebGPU device features ${uj(ss.features)}`), ps(`WebGPU device limits ${gj(ss.limits,Ej)}`), ss.addEventListener("uncapturederror", (ss => {
            if (Lj.uncaptured < os.b) {
              var ds, xs, fs;
              Lj.uncaptured++;
              const Bs = ss.error;
              ps(`WebGPU uncaptured ${null!==(ds=null===Bs||void 0===Bs||null===(xs=Bs.constructor)||void 0===xs?void 0:xs.name)&&void 0!==ds?ds:"error"}: ${gs(String(null!==(fs=null===Bs||void 0===Bs?void 0:Bs.message)&&void 0!==fs?fs:""),600)}`)
            }
          }));
          const ds = ss.lost;
          null === ds || void 0 === ds || ds.then((ss => {
            var ds;
            ps(`WebGPU device lost (${String(ss.reason)}): ${gs(String(null!==(ds=ss.message)&&void 0!==ds?ds:""),600)}`)
          }))
        }(ss), ss)), (ss => {
          throw ps(`WebGPU requestDevice failed: ${String(ss)}`), ss
        }))
      }));
      const ss = pj("GPUDevice");
      (0, os.k)(ss, "createShaderModule", (ss => function() {
        for (var ds, xs, fs = arguments.length, Bs = new Array(fs), Gs = 0; Gs < fs; Gs++) Bs[Gs] = arguments[Gs];
        const Ys = (0, os.h)(ss, this, Bs);
        return function(ss, ds) {
          const xs = ds.includes("decodeQuad");
          xs && Nj.add(ss);
          const fs = ss.getCompilationInfo;
          null === fs || void 0 === fs || fs.call(ss).then((ss => {
            if (0 === ss.messages.length && !xs) return;
            const ds = {};
            for (const xs of ss.messages) {
              var fs;
              ds[String(xs.type)] = (null !== (fs = ds[String(xs.type)]) && void 0 !== fs ? fs : 0) + 1
            }
            const Bs = ss.messages.map((ss => `${String(ss.type)} ${String(ss.lineNum)}:${String(ss.linePos)} ${String(ss.message)}`)).join("\n");
            Lj.compile < os.b && (Lj.compile++, ps(`WebGPU ${xs?"terrain ":""}shader module compiled: ${JSON.stringify(ds)}${Bs?` first: ${gs(Bs.split("\n")[0],300)}`:""}`)), Bs && us(`WebGPU shader module messages:\n${gs(Bs)}`)
          }))
        }(Ys, String(null !== (ds = (null !== (xs = Bs[0]) && void 0 !== xs ? xs : {}).code) && void 0 !== ds ? ds : "")), Ys
      })), (0, os.k)(ss, "createRenderPipeline", (ss => function() {
        for (var ds, xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
        const Gs = (0, os.h)(ss, this, fs);
        return ej(Gs, null !== (ds = fs[0]) && void 0 !== ds ? ds : {}), Gs
      })), (0, os.k)(ss, "createRenderPipelineAsync", (ss => function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return (0, os.h)(ss, this, xs).then((ss => {
          var ds;
          return ej(ss, null !== (ds = xs[0]) && void 0 !== ds ? ds : {}), ss
        }), (ss => {
          var ds;
          throw function(ss, ds) {
            var xs, fs, Bs;
            if (Lj.rejected >= os.b) return;
            Lj.rejected++;
            const {
              reason: Gs,
              message: Ys
            } = null !== ds && void 0 !== ds ? ds : {}, Xs = String(null !== (xs = (null !== (fs = ss.vertex) && void 0 !== fs ? fs : {}).entryPoint) && void 0 !== xs ? xs : "");
            ps(`WebGPU pipeline "${String(null!==(Bs=ss.label)&&void 0!==Bs?Bs:"")}" ${Xs} rejected (${String(null!==Gs&&void 0!==Gs?Gs:"no reason")}): ${gs(String(null!==Ys&&void 0!==Ys?Ys:ds),600)}`)
          }(null !== (ds = xs[0]) && void 0 !== ds ? ds : {}, ss), ss
        }))
      })), (0, os.k)(pj("GPUCanvasContext"), "configure", (ss => function() {
        for (var ds, xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
        const Gs = null !== (ds = fs[0]) && void 0 !== ds ? ds : {};
        var Ys, Xs;
        Vj++ < 3 && ps(`WebGPU canvas ${String(Gs.format)} ${String(null!==(Ys=Gs.colorSpace)&&void 0!==Ys?Ys:"srgb")} alpha ${String(null!==(Xs=Gs.alphaMode)&&void 0!==Xs?Xs:"opaque")}`);
        return (0, os.h)(ss, this, fs)
      })), Rj(pj("GPURenderPassEncoder")), Rj(pj("GPURenderBundleEncoder"))
    }
    const Wj = 1e4,
      cj = 6e4,
      Hj = 5e3,
      vj = 3e3,
      Uj = 100;
    let Tj = null,
      yj = !1,
      Zj = {
        ...Xj.b
      },
      Cj = !1,
      Aj = null,
      zj = 0,
      aj = () => {};
    const lj = new Promise((ss => {
      aj = ss
    }));

    function oj() {
      var ss;
      yj || (yj = !0, Zj = Object.assign(window.bloxdRenderDebug ??= {
        ...Xj.b
      }, {
        faceCull: "0" === (0, Gs.l)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ss = (0, Gs.l)("adrenoProbe")) && void 0 !== ss ? ss : ""
      }), ps("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ms || "undefined" === typeof window || (ms = !0, "undefined" !== typeof WebGL2RenderingContext && dj(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && dj(WebGLRenderingContext.prototype, !1)), bj(), (0, Gs.d)("renderProbe", (() => {
        nj("console")
      })), kj(), setInterval(tj, Hj))
    }

    function mj(ss) {
      var ds, xs;
      oj(), Tj = null !== (ds = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== ds ? ds : null;
      const fs = `, renderer param ${null!==(xs=(0,Gs.l)("renderer"))&&void 0!==xs?xs:"none"}, faceCull ${"0"===Zj.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Zj.adrenoProbe||"none"}`;
      ps(`${(0,rj.e)(ss)}${null===ss?"":fs}`)
    }

    function Ij() {
      const ss = performance.now(),
        ds = Qj(lj, Wj, cj).then((ds => nj(`${Math.round((performance.now()-ss)/1e3)} s after playable${ds?"":", no terrain drawn yet"}`)));
      (0, Bs.d)(ps, (async () => {
        await ds, await Aj
      }))
    }
    async function Qj(ss, ds, xs) {
      const Bs = (0, fs.e)(xs).then((() => !1));
      return await (0, fs.e)(ds), Promise.race([ss.then((() => !0)), Bs])
    }

    function kj() {
      requestAnimationFrame((() => {
        zj++, kj()
      }))
    }

    function Pj() {
      var ss, ds, xs;
      if (Cj) return;
      (Cj = !0, ps(`renderer caps ${null!==(ss=Zj.caps)&&void 0!==ss?ss:"(not noted)"}; terrain fetch ${null!==(ds=Zj.fetch)&&void 0!==ds?ds:"(not noted)"}`), Zj.adrenoProbe) && ps(`adrenoProbe ${Zj.adrenoProbe} asked; in force (storage fetch only): ${null!==(xs=Zj.probe)&&void 0!==xs?xs:"(not noted)"}`);
      const fs = Vs.H.context;
      if (fs) {
        for (const ss of function(ss) {
            var ds;
            const xs = [],
              fs = ss.getExtension("WEBGL_debug_renderer_info"),
              Bs = fs ? ss.getParameter(fs.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Gs = fs ? ss.getParameter(fs.UNMASKED_RENDERER_WEBGL) : "(masked)";
            xs.push(`GL ${String(ss.getParameter(ss.VERSION))} | ${String(ss.getParameter(ss.SHADING_LANGUAGE_VERSION))} | ${String(ss.getParameter(ss.VENDOR))} / ${String(ss.getParameter(ss.RENDERER))}`), xs.push(`GL unmasked ${Bs} / ${Gs}`);
            const Ys = [
              ["MAX_TEXTURE_SIZE", ss.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ss.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ss.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ss.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ss.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ss.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ss.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ss && Ys.push(["MAX_UNIFORM_BLOCK_SIZE", ss.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ss.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ss.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ss.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), xs.push(`GL limits ${Ys.map((ds=>{let[xs,fs]=ds;return`${xs} ${String(ss.getParameter(fs))}`})).join(", ")}`);
            const Xs = (ds, xs) => {
              const fs = ss.getShaderPrecisionFormat(ds, ss.HIGH_FLOAT),
                Bs = ss.getShaderPrecisionFormat(ds, ss.HIGH_INT);
              return `${xs} highp float ${fs?`${fs.rangeMin}/${fs.rangeMax}/${fs.precision}`:"?"} int ${Bs?`${Bs.rangeMin}/${Bs.rangeMax}/${Bs.precision}`:"?"}`
            };
            xs.push(`GL precision ${Xs(ss.VERTEX_SHADER,"VS")}, ${Xs(ss.FRAGMENT_SHADER,"FS")}`);
            const rs = ss.getContextAttributes();
            return xs.push(`GL context ${JSON.stringify(rs)} drawingBuffer ${ss.drawingBufferWidth}x${ss.drawingBufferHeight}${"drawingBufferFormat"in ss?` format 0x${Number(ss.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ss?` ${String(ss.drawingBufferColorSpace)}`:""}`), xs.push(`GL extensions ${(null!==(ds=ss.getSupportedExtensions())&&void 0!==ds?ds:[]).join(" ")}`), xs
          }(fs)) ps(ss);
        ! function() {
          if (!Vs.H.context) return;
          let ss = 0,
            ds = 0;
          for (const [xs, fs] of Vs.L) !fs.gl.isContextLost() && fs.gl.isProgram(xs) && (ds++, Jj(fs.gl, xs, fs), null !== fs.terrain && ss++);
          ps(`programs: ${ds} live of ${Vs.L.length} linked, ${ss} packed terrain; CPU page copies ${Math.round(Vs.H.shadowBytes/1048576)} MiB (${Vs.H.uncopied} over budget)`)
        }()
      }
    }

    function nj(ss) {
      return Aj ??= async function(ss) {
        Pj(), "webgpu" === Tj ? (Mj(), "1" === Zj.slotCheck && ps("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Zj.slotCheck = "1", await
          function(ss) {
            if (null !== ij) return Promise.resolve();
            const ds = [];
            return ij = ds, new Promise((xs => {
              setTimeout((() => {
                ij = null, ps(`WebGPU draw ranges (${ss}): ${ds.length} terrain draws recorded in a second (first ${os.f}; bundles replay without new ones)`);
                for (const ss of ds) ps(ss);
                xs()
              }), 1e3)
            }))
          }(ss), await async function() {
            if (await (0, Xj.h)(Zj, "slotCheck", ["1"], vj, Uj), "1" === Zj.slotCheck) return void ps(`slot check: no answer in ${vj} ms (only the storage fetch has one; a later answer logs on its own)`);
            Mj()
          }()) : await ls(ss);
        ps(`check (${ss}) done: bloxdDebug.save() downloads it all`)
      }(ss).catch((ds => {
        ps(`check (${ss}) failed: ${String(ds)}`)
      })).finally((() => {
        Aj = null
      })), Aj
    }

    function Mj() {
      void 0 !== Zj.slotCheck && "1" !== Zj.slotCheck && (ps(Zj.slotCheck), delete Zj.slotCheck)
    }

    function tj() {
      const ss = ss => zj ? (ss / zj).toFixed(1) : "0",
        ds = function() {
          const ss = Oj;
          return Oj = {
            draws: 0,
            faces: 0
          }, ss
        }(),
        xs = function() {
          const ss = ns;
          return ns = {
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
        fs = function() {
          const ss = Ms;
          return Ms = {
            buffer: 0,
            texture: 0
          }, ss
        }();
      Mj(), ("webgpu" === Tj ? ds.draws : xs.inst.draws + xs.tex.draws) > 0 && aj();
      const Bs = "webgpu" === Tj ? [`terrain ${ss(ds.draws)} draws ${ss(ds.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ss => xs[ss].draws > 0)).map((ds => `${ds} ${ss(xs[ds].draws)} draws ${ss(xs[ds].faces)} faces a frame`));
      ps(`${zj} frames: ${Bs.join(", ")||"no draws"}; uploaded ${Math.round(fs.buffer/1024)} KiB to buffers, ${Math.round(fs.texture/1024)} KiB to data textures`), zj = 0
    }
  },
  6443: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Ys,
      B: () => Ls,
      F: () => us,
      H: () => gs,
      J: () => Ss,
      L: () => Os,
      N: () => Gs,
      R: () => is,
      V: () => ps,
      e: () => rs,
      f: () => Es,
      i: () => qs,
      l: () => fs,
      n: () => Vs,
      o: () => Xs,
      r: () => Ns,
      t: () => Ks,
      v: () => Bs,
      y: () => ws,
      z: () => Fs
    });
    const fs = {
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
      Bs = "_vs2fs_location0";

    function Gs(ss) {
      return ss.replace(`\nvec3 ${Bs} = vec3(0);\n`, `\nout vec3 ${Bs};\n`)
    }
    const Ys = 0,
      Xs = 4,
      rs = 6,
      Es = [0, 1, 2, 0, 2, 3],
      qs = 2048,
      Ns = 4,
      Ks = 256,
      ws = 64,
      Ls = 268435456,
      Vs = 65536,
      Fs = /^#version [^\n]*\/\/ program (\S+)$/m;

    function is(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const Os = [],
      ps = new WeakMap,
      us = new WeakMap,
      gs = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let es = 1;
    const Rs = new WeakMap;

    function Ss(ss) {
      if (null === ss) return 0;
      let ds = Rs.get(ss);
      return void 0 === ds && (ds = es++, Rs.set(ss, ds)), ds
    }
  },
  6451: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      f: () => Gs,
      h: () => Ys,
      k: () => Xs
    });
    var fs = xs(6460);
    const Bs = 20,
      Gs = 24,
      Ys = Reflect.apply;

    function Xs(ss, ds, xs) {
      if (!ss) return;
      const Bs = ss[ds];
      if ("function" === typeof Bs) {
        const Gs = xs(Bs);
        ss[ds] = Gs, (0, fs.t)(Gs, Bs)
      }
    }
  },
  6463: (ss, ds, xs) => {
    function fs(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const ds = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${ds}`
    }
    xs.d(ds, {
      e: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);