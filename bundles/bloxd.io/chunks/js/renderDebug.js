export const id = 58;
export const ids = [58];
export const modules = {
  5795: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us
    });
    var Ts = fs(20),
      ws = fs(28),
      Ds = fs(1369),
      Ks = fs(4071);
    const ls = 3e4,
      Fs = 1e3;

    function vs() {
      return "visible" === document.visibilityState && "inGame" === Ts.d.get("gameState") && (0, Ds.q)()
    }

    function Us(ss, Qs) {
      (0, Ks.p)() || function(ss, Qs, fs) {
        let Ts = 0;
        const ws = setInterval((() => {
          Qs() && (Ts += Fs, Ts >= ss && (clearInterval(ws), fs()))
        }), Fs)
      }(ls, vs, (() => {
        Qs().then((() => {
          ss(`saved for the player after ${ls/1e3} s of play`), (0, Ks.B)(), ws.k.oU("chat", {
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
  5790: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      installRenderDebug: () => Bf,
      renderDebugPlayable: () => Af,
      startRenderDebug: () => Of,
      waitForDraw: () => Mf
    });
    var Ts = fs(2021),
      ws = fs(5795),
      Ds = fs(4071);
    const Ks = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function ls(ss) {
      return 7 & ss
    }

    function Fs(ss) {
      return ss >>> 11 & 1
    }

    function vs(ss) {
      return [1 + (ss >>> 18 & 63), 1 + (ss >>> 24 & 63)]
    }

    function Us(ss, Qs) {
      const [fs, , Ts] = ss, ws = ls(Ts), Ds = function(ss, Qs, fs) {
        return Qs + (1 === (22 >>> ss & 1) ? 4 - fs : fs) & 3
      }(ws, Fs(Ts), Qs), Ks = ws >>> 1, [Us, Hs] = vs(fs), as = 1 === Ds || 2 === Ds ? Us : 0, Bs = Ds >= 2 ? Hs : 0, Os = [63 & fs, fs >>> 6 & 63, fs >>> 12 & 63];
      return Os[2 === Ks ? 0 : 2] += as, Os[1 === Ks ? 0 : 1] += Bs, Os[1] += function(ss, Qs, fs) {
        const Ts = Qs >>> 1 !== 1;
        return (Ts ? fs >= 2 : 2 === Qs) ? -(ss >>> 12 & 15) / 16 : Ts ? (ss >>> 24 & 15) / 16 : 0
      }(Ts, ws, Ds), Os
    }

    function Hs(ss) {
      const Qs = Math.max(...vs(ss[0]));
      return 1 === Qs ? "1" : Qs <= 4 ? "2-4" : Qs <= 16 ? "5-16" : "17-64"
    }
    const as = 16;

    function Bs(ss) {
      let Qs = 2166136261;
      for (let fs = 0; fs < ss.length; fs++) Qs = Math.imul(Qs ^ ss[fs], 16777619);
      return Qs >>> 0
    }

    function Os(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Ts = Math.max(0, Qs - fs),
        ws = Math.min(ss.length, Qs + fs),
        Ds = [];
      for (let Ks = Ts; Ks < ws; Ks++) {
        const fs = ss[Ks].toString(16).padStart(2, "0");
        Ds.push(Ks === Qs ? `[${fs}]` : fs)
      }
      return Ds.join(" ")
    }
    const As = {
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
      Ms = "_vs2fs_location0";
    const ys = 0,
      es = 4,
      ns = 6,
      Ns = [0, 1, 2, 0, 2, 3],
      cs = 2048,
      Gs = 4,
      Cs = 256,
      ks = 64,
      hs = 268435456,
      Zs = 65536,
      Ls = /^#version [^\n]*\/\/ program (\S+)$/m;

    function ds(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const ts = [],
      rs = new WeakMap,
      us = new WeakMap,
      Is = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let ps = 1;
    const xs = new WeakMap;

    function qs(ss) {
      if (null === ss) return 0;
      let Qs = xs.get(ss);
      return void 0 === Qs && (Qs = ps++, xs.set(ss, Qs)), Qs
    }
    class ms {
      constructor(ss, Qs) {
        this.print = ss, this.now = Qs, this.shown = 0, this.Vl = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.QH = [], this.dropped = 0
      }
      line(ss) {
        const Qs = this.now();
        if (Qs - this.second >= 1e3 && (this.second = Qs, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.Vl++, void this.store(ss);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ss} (the last line here: the rest go to bloxdDebug.save())` : ss)
      }
      keep(ss) {
        this.sections++, this.store(ss)
      }
      store(ss) {
        this.QH.push(`${new Date(Date.now()).toISOString()} ${ss}`), this.QH.length > 2e4 && (this.QH.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.Vl} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.QH].join("\n")
      }
    }
    let is = null;

    function Vs() {
      if (null === is) {
        const ss = new ms((ss => {
          (0, Ds.j)("render", ss)
        }), (() => performance.now()));
        (0, Ds.h)("render", (() => ss.dump())), is = ss
      }
      return is
    }

    function Es(ss) {
      Vs().line(ss)
    }

    function zs(ss) {
      Vs().keep(ss)
    }

    function Ys(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ss.length <= Qs ? ss : `${ss.slice(0,Qs)}... (${ss.length-Qs} more characters)`
    }

    function gs(ss, Qs, fs, Ts, ws, Ds) {
      const Ks = Is.pendingCheck;
      if (null === Ks) return;
      const ls = "undefined" !== typeof WebGL2RenderingContext && ss instanceof WebGL2RenderingContext,
        Fs = {
          gl: ss,
          program: fs,
          call: Ts,
          DM: ws,
          instances: Ds,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Ks.draws.push(Fs), ls) try {
        const Ts = function(ss) {
          const Qs = [],
            fs = new Map,
            Ts = Math.min(16, ss.getParameter(As.MAX_VERTEX_ATTRIBS));
          for (let ws = 0; ws < Ts; ws++) {
            if (!ss.getVertexAttrib(ws, As.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Ts = ss.getVertexAttrib(ws, As.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Ds = ss.getVertexAttribOffset(ws, As.VERTEX_ATTRIB_ARRAY_POINTER),
              Ks = ss.getVertexAttrib(ws, As.VERTEX_ATTRIB_ARRAY_STRIDE),
              ls = ss.getVertexAttrib(ws, As.VERTEX_ATTRIB_ARRAY_SIZE),
              Fs = ss.getVertexAttrib(ws, As.VERTEX_ATTRIB_ARRAY_TYPE),
              vs = "VERTEX_ATTRIB_ARRAY_INTEGER" in ss && ss.getVertexAttrib(ws, As.VERTEX_ATTRIB_ARRAY_INTEGER),
              Us = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ss ? ss.getVertexAttrib(ws, As.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            fs.set(ws, {
              buffer: Ts,
              offset: Ds,
              stride: Ks
            }), Qs.push(`@${ws} buf#${qs(Ts)} +${Ds} stride ${Ks} ${ls}x0x${Fs.toString(16)}${vs?" int":""} div ${Us}`)
          }
          return {
            lines: Qs,
            byLocation: fs
          }
        }(ss);
        if (Fs.attributes = Ts.lines, "inst" === fs.terrain) {
          const {
            group: ws,
            chunk: ls
          } = function(ss, Qs, fs) {
            const Ts = Qs.get(ns),
              ws = ss.getVertexAttrib(ns, As.CURRENT_VERTEX_ATTRIB),
              Ds = Ts ? `+${Ts.offset}` : ws ? Array.from(ws).slice(0, 3).join(",") : "?";
            let Ks = fs.groups.get(Ds);
            return void 0 === Ks && (Ks = fs.groups.size, fs.groups.set(Ds, Ks)), {
              group: Ks,
              chunk: Ds
            }
          }(ss, Ts.byLocation, Ks);
          Fs.group = ws, Fs.chunk = ls;
          for (const ss of [ys, es]) {
            var vs;
            const Qs = null === (vs = Ts.byLocation.get(ss)) || void 0 === vs ? void 0 : vs.buffer;
            Qs && Fs.pages.push({
              kind: "buf",
              buffer: Qs
            })
          }! function(ss, Qs, fs, Ts, ws, Ds, Ks) {
            const ls = Ts.get(ys),
              Fs = Ks.parts.get(Ds);
            if (void 0 === Fs && Ks.parts.size >= Gs) return;
            const vs = Math.min(ws, ks, Cs - (null !== Fs && void 0 !== Fs ? Fs : 0));
            if (null === ls || void 0 === ls || !ls.buffer || vs <= 0) return;
            const Us = bs(ss, Qs, fs);
            if (!Us) return;
            const Hs = ls.stride || 12,
              as = os(ss, ls.buffer, ls.offset, (vs - 1) * Hs + 12),
              Bs = new DataView(as.buffer),
              Os = function(ss, Qs) {
                const fs = function(ss) {
                    const Qs = QQ.get(ss);
                    if (void 0 !== Qs && (null === Qs || ss.isProgram(Qs))) return Qs;
                    Is.inProbe = !0;
                    let fs = null;
                    try {
                      fs = Ws(ss, Ss, sQ, "fed", "the record feed")
                    } finally {
                      Is.inProbe = !1
                    }
                    return QQ.set(ss, fs), fs
                  }(ss),
                  Ts = fs ? Ps(ss, fs, Qs, (() => {
                    ss.drawArraysInstanced(As.POINTS, 0, 1, Qs)
                  }), "decode probe input (the record feed)") : null;
                return Ts ? new Uint32Array(Ts.buffer) : null
              }(ss, vs);
            Os || Ks.fed.failed++;
            const Ms = Ps(ss, Us, 4 * vs, (() => {
              ss.drawArraysInstanced(As.POINTS, 0, 4, vs)
            }));
            if (!Ms) return;
            Ks.parts.set(Ds, (null !== Fs && void 0 !== Fs ? Fs : 0) + vs);
            for (let As = 0; As < vs; As++) {
              const ss = As * Hs,
                Qs = [Bs.getUint32(ss, !0), Bs.getUint32(ss + 4, !0), Bs.getUint32(ss + 8, !0)],
                fs = Os ? [Os[3 * As], Os[3 * As + 1], Os[3 * As + 2]] : Qs;
              Os && (Ks.fed.records++, fs.some(((ss, fs) => ss !== Qs[fs])) && (Ks.fed.differing++, Ks.fed.first.length < 8 && Ks.fed.first.push(`part ${Ds} instance ${As}: fed ${fs.map(KQ).join(" ")} buffer ${Qs.map(KQ).join(" ")}`)));
              for (let Ts = 0; Ts < 4; Ts++) {
                const ss = 3 * (4 * As + Ts);
                Ks.vertices.push({
                  record: fs,
                  slot: Ts,
                  group: Ds,
                  gpu: [Ms[ss], Ms[ss + 1], Ms[ss + 2]]
                })
              }
            }
          }(ss, Qs, fs, Ts.byLocation, Ds, ws, Ks)
        } else {
          const Ts = fQ(ss, Qs, 16),
            Ds = fQ(ss, Qs, 8);
          for (const ss of [Ts, Ds]) ss && Fs.pages.push({
            kind: "tex",
            texture: ss
          });
          Ts && function(ss, Qs, fs, Ts, ws, Ds) {
            if (Ds.parts.size >= Gs) return;
            const Ks = bs(ss, Qs, fs);
            if (!Ks) return;
            let ls = 6 * Cs;
            const Fs = [];
            for (const [Bs, Os] of ws) {
              const ss = Math.min(Os, ls, Math.max(6, 6 * Math.floor(Cs / ws.length)));
              ss > 0 && (Fs.push([Bs, ss]), ls -= ss)
            }
            const vs = Fs.reduce(((ss, Qs) => {
                let [, fs] = Qs;
                return ss + fs
              }), 0),
              Us = Ps(ss, Ks, vs, (() => {
                for (const [Qs, fs] of Fs) ss.drawArrays(As.POINTS, Qs, fs)
              }));
            if (!Us) return;
            let Hs = 0;
            for (const [Bs, Os] of Fs) {
              const Qs = Math.floor(Bs / 6),
                fs = Math.floor((Bs + Os - 1) / 6) - Qs + 1,
                ws = TQ(ss, Ts, cs, Qs, fs);
              for (let ss = Bs; ss < Bs + Os; ss++, Hs++) {
                var as;
                const fs = 4 * (Math.floor(ss / 6) - Qs),
                  Ts = [ws[fs], ws[fs + 1], ws[fs + 2]];
                Ds.parts.set(ws[fs + 3], (null !== (as = Ds.parts.get(ws[fs + 3])) && void 0 !== as ? as : 0) + (ss % 6 === 0 ? 1 : 0)), Ds.vertices.push({
                  record: Ts,
                  slot: Ns[ss % 6],
                  group: ws[fs + 3],
                  gpu: [Us[3 * Hs], Us[3 * Hs + 1], Us[3 * Hs + 2]]
                })
              }
            }
          }(ss, Qs, fs, Ts, ws, Ks)
        }
      } catch (Us) {
        Es(`decode probe failed on program ${ds(fs)}: ${String(Us)}`)
      }
    }

    function bs(ss, Qs, fs) {
      if (void 0 !== fs.probe) return fs.probe && Xs(ss, Qs, fs.probe), fs.probe;
      fs.probe = null, Is.inProbe = !0;
      try {
        fs.probe = function(ss, Qs) {
          return Ws(ss, (fs = Qs.vertex, fs.replace(`\nvec3 ${Ms} = vec3(0);\n`, `\nout vec3 ${Ms};\n`)), Qs.fragment, Ms, `program ${ds(Qs)}'s twin`);
          var fs
        }(ss, fs)
      } finally {
        Is.inProbe = !1
      }
      return fs.probe && Xs(ss, Qs, fs.probe), fs.probe
    }

    function Ws(ss, Qs, fs, Ts, ws) {
      const Ds = [ss.createShader(As.VERTEX_SHADER), ss.createShader(As.FRAGMENT_SHADER)],
        Ks = ss.createProgram();
      if (!Ks || !Ds[0] || !Ds[1]) return null;
      ss.shaderSource(Ds[0], Qs), ss.shaderSource(Ds[1], fs);
      for (const Fs of Ds) ss.compileShader(Fs), ss.attachShader(Ks, Fs);
      ss.transformFeedbackVaryings(Ks, [Ts], As.INTERLEAVED_ATTRIBS), ss.linkProgram(Ks);
      for (const Fs of Ds) ss.deleteShader(Fs);
      var ls;
      return ss.getProgramParameter(Ks, As.LINK_STATUS) ? Ks : (Es(`decode probe: ${ws} failed to link: ${Ys(null!==(ls=ss.getProgramInfoLog(Ks))&&void 0!==ls?ls:"",300)}`), ss.deleteProgram(Ks), null)
    }

    function Xs(ss, Qs, fs) {
      const Ts = ss.getProgramParameter(Qs, As.ACTIVE_UNIFORM_BLOCKS);
      for (let ls = 0; ls < Ts; ls++) {
        const Ts = ss.getActiveUniformBlockName(Qs, ls),
          ws = null === Ts ? As.INVALID_INDEX : ss.getUniformBlockIndex(fs, Ts);
        ws !== As.INVALID_INDEX && ss.uniformBlockBinding(fs, ws, ss.getActiveUniformBlockParameter(Qs, ls, As.UNIFORM_BLOCK_BINDING))
      }
      const ws = ss.getParameter(As.CURRENT_PROGRAM);
      ss.useProgram(fs);
      const Ds = ss.getProgramParameter(Qs, As.ACTIVE_UNIFORMS),
        Ks = ss.getActiveUniforms(Qs, [...Array(Ds).keys()], As.UNIFORM_BLOCK_INDEX);
      for (let ls = 0; ls < Ds; ls++) {
        const Ts = ss.getActiveUniform(Qs, ls);
        if (!Ts || -1 !== Ks[ls]) continue;
        const ws = Ts.name.replace(/\[0\]$/, "");
        for (let Ds = 0; Ds < Ts.size; Ds++) {
          const Ks = Ts.size > 1 ? `${ws}[${Ds}]` : Ts.name,
            ls = ss.getUniformLocation(Qs, Ks),
            Fs = ss.getUniformLocation(fs, Ks);
          ls && Fs && Rs(ss, Fs, Ts.type, ss.getUniform(Qs, ls))
        }
      }
      ss.useProgram(ws)
    }

    function Rs(ss, Qs, fs, Ts) {
      const ws = ArrayBuffer.isView(Ts) ? Array.from(Ts) : [Number(Ts)];
      switch (fs) {
        case As.FLOAT:
          return void ss.uniform1f(Qs, ws[0]);
        case As.FLOAT_VEC2:
          return void ss.uniform2fv(Qs, ws);
        case As.FLOAT_VEC3:
          return void ss.uniform3fv(Qs, ws);
        case As.FLOAT_VEC4:
          return void ss.uniform4fv(Qs, ws);
        case As.FLOAT_MAT3:
          return void ss.uniformMatrix3fv(Qs, !1, ws);
        case As.FLOAT_MAT4:
          return void ss.uniformMatrix4fv(Qs, !1, ws);
        case As.UNSIGNED_INT:
          return void ss.uniform1ui(Qs, ws[0]);
        case As.UNSIGNED_INT_VEC2:
          return void ss.uniform2uiv(Qs, ws);
        case As.UNSIGNED_INT_VEC3:
          return void ss.uniform3uiv(Qs, ws);
        case As.UNSIGNED_INT_VEC4:
          return void ss.uniform4uiv(Qs, ws);
        case As.INT_VEC2:
          return void ss.uniform2iv(Qs, ws);
        case As.INT_VEC3:
          return void ss.uniform3iv(Qs, ws);
        case As.INT_VEC4:
          return void ss.uniform4iv(Qs, ws);
        default:
          ss.uniform1i(Qs, ws[0])
      }
    }

    function Ps(ss, Qs, fs, Ts) {
      let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Ds = ss.getParameter(As.CURRENT_PROGRAM),
        Ks = ss.getParameter(As.TRANSFORM_FEEDBACK_BINDING),
        ls = ss.getParameter(As.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Fs = ss.getParameter(As.COPY_READ_BUFFER_BINDING),
        vs = ss.isEnabled(As.RASTERIZER_DISCARD),
        Us = ss.createTransformFeedback(),
        Hs = ss.createBuffer();
      Is.inProbe = !0;
      try {
        const Ds = ss.getError();
        Ds !== As.NO_ERROR && Es(`GL error 0x${Ds.toString(16)} pending before the decode probe (the renderer's)`), ss.useProgram(Qs), ss.bindTransformFeedback(As.TRANSFORM_FEEDBACK, Us), ss.bindBuffer(As.TRANSFORM_FEEDBACK_BUFFER, Hs), ss.bufferData(As.TRANSFORM_FEEDBACK_BUFFER, 12 * fs, As.STREAM_READ), ss.bindBufferBase(As.TRANSFORM_FEEDBACK_BUFFER, 0, Hs), ss.enable(As.RASTERIZER_DISCARD), ss.beginTransformFeedback(As.POINTS), Ts(), ss.endTransformFeedback(), ss.bindBufferBase(As.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Ks = ss.getError();
        if (Ks !== As.NO_ERROR) return Es(`${ws}: GL error 0x${Ks.toString(16)} on the feedback draw`), null;
        const ls = new Float32Array(3 * fs);
        return ss.bindBuffer(As.COPY_READ_BUFFER, Hs), ss.getBufferSubData(As.COPY_READ_BUFFER, 0, ls), ls
      } finally {
        vs || ss.disable(As.RASTERIZER_DISCARD), ss.bindTransformFeedback(As.TRANSFORM_FEEDBACK, Ks), ss.bindBuffer(As.TRANSFORM_FEEDBACK_BUFFER, ls), ss.bindBuffer(As.COPY_READ_BUFFER, Fs), ss.deleteTransformFeedback(Us), ss.deleteBuffer(Hs), ss.useProgram(Ds), Is.inProbe = !1
      }
    }

    function os(ss, Qs, fs, Ts) {
      const ws = ss.getParameter(As.COPY_READ_BUFFER_BINDING),
        Ds = new Uint8Array(Ts);
      return ss.bindBuffer(As.COPY_READ_BUFFER, Qs), ss.getBufferSubData(As.COPY_READ_BUFFER, fs, Ds), ss.bindBuffer(As.COPY_READ_BUFFER, ws), Ds
    }
    const Ss = `#version 300 es\nlayout(location = ${ys}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      sQ = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      QQ = new WeakMap;

    function fQ(ss, Qs, fs) {
      const Ts = ss.getProgramParameter(Qs, As.ACTIVE_UNIFORMS),
        ws = ss.getParameter(As.ACTIVE_TEXTURE);
      try {
        for (let ws = 0; ws < Ts; ws++) {
          const Ts = ss.getActiveUniform(Qs, ws);
          if ((null === Ts || void 0 === Ts ? void 0 : Ts.type) !== As.UNSIGNED_INT_SAMPLER_2D) continue;
          const Ds = ss.getUniformLocation(Qs, Ts.name),
            Ks = Ds ? ss.getUniform(Qs, Ds) : -1;
          if (Ks < 0) continue;
          ss.activeTexture(As.TEXTURE0 + Ks);
          const ls = ss.getParameter(As.TEXTURE_BINDING_2D);
          if (ls && us.get(ls) === fs) return ls
        }
        return null
      } finally {
        ss.activeTexture(ws)
      }
    }

    function TQ(ss, Qs, fs, Ts, ws) {
      const Ds = new Uint32Array(4 * ws),
        Ks = ss.getParameter(As.READ_FRAMEBUFFER_BINDING),
        ls = ss.createFramebuffer();
      ss.bindFramebuffer(As.READ_FRAMEBUFFER, ls), ss.framebufferTexture2D(As.READ_FRAMEBUFFER, As.COLOR_ATTACHMENT0, As.TEXTURE_2D, Qs, 0);
      try {
        let Qs = 0;
        for (; Qs < ws;) {
          const Ks = Ts + Qs,
            ls = Ks % fs,
            Fs = Math.min(ws - Qs, fs - ls);
          ss.readPixels(ls, Math.floor(Ks / fs), Fs, 1, As.RGBA_INTEGER, As.UNSIGNED_INT, Ds.subarray(4 * Qs, 4 * (Qs + Fs))), Qs += Fs
        }
      } finally {
        ss.bindFramebuffer(As.READ_FRAMEBUFFER, Ks), ss.deleteFramebuffer(ls)
      }
      return Ds
    }

    function wQ(ss, Qs, fs) {
      let Ts = 0,
        ws = 0;
      for (let Fs = 0; Fs < Qs.bytes.length; Fs += Zs) {
        Ts++;
        const ss = Math.min(Fs + Zs, Qs.bytes.length);
        Bs(Qs.bytes.subarray(Fs, ss)) !== Bs(fs.subarray(Fs, ss)) && ws++
      }
      const Ds = `${ss} ${Qs.bytes.length} B cpu ${Bs(Qs.bytes).toString(16)} gpu ${Bs(fs).toString(16)}, ${ws}/${Ts} blocks differ${Qs.missed?`, ${Qs.missed} GPU-side writes uncopied`:""}`;
      if (0 === ws) return Ds;
      const {
        count: Ks,
        offsets: ls
      } = function(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Ts = Math.min(ss.length, Qs.length);
        let ws = Math.abs(ss.length - Qs.length);
        const Ds = [];
        for (let Ks = 0; Ks < Ts; Ks++) ss[Ks] !== Qs[Ks] && (ws++, Ds.length < fs && Ds.push(Ks));
        return {
          count: ws,
          offsets: Ds
        }
      }(Qs.bytes, fs);
      return zs([`${Ds}: ${Ks} bytes differ`, ...ls.map((ss => `  +${ss}: cpu ${Os(Qs.bytes,ss)} | gpu ${Os(fs,ss)}`))].join("\n")), `${Ds}: ${Ks} bytes differ, first at ${ls.join(", ")} (context in the saved file)`
    }

    function DQ(ss) {
      if (0 === ss.vertices.length) return void Es(`decode probe (${ss.reason}): no terrain draw probed (${ss.draws.length} seen)`);
      const Qs = function(ss) {
          const Qs = new Map;
          for (const Ts of ss) {
            const ss = Qs.get(Ts.group);
            ss ? ss.push(Ts) : Qs.set(Ts.group, [Ts])
          }
          const fs = {
            vertices: ss.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Ts, ws] of Qs) {
            const ss = new Map,
              Qs = ws.map((Qs => {
                const fs = Us(Qs.record, Qs.slot),
                  Ts = [Qs.gpu[0] - fs[0], Qs.gpu[1] - fs[1], Qs.gpu[2] - fs[2]],
                  ws = Ts.map((ss => Math.round(64 * ss))).join(","),
                  Ds = ss.get(ws);
                return Ds ? Ds.count++ : ss.set(ws, {
                  count: 1,
                  offset: Ts
                }), fs
              }));
            let Ds = [0, 0, 0],
              Ks = 0;
            for (const fs of ss.values()) fs.count > Ks && (Ks = fs.count, Ds = fs.offset);
            fs.translations.set(Ts, Ds), ws.forEach(((ss, Ts) => {
              var ws;
              const Ks = [Qs[Ts][0] + Ds[0], Qs[Ts][1] + Ds[1], Qs[Ts][2] + Ds[2]];
              if (Ks.every(((Qs, fs) => {
                  return Ts = ss.gpu[fs], ws = Qs, Math.abs(Ts - ws) <= Math.max(.001, 1e-6 * Math.abs(ws));
                  var Ts, ws
                }))) return;
              fs.mismatches++, fs.byDirection[ls(ss.record[2])]++, fs.byDiagonal[Fs(ss.record[2])]++;
              const vs = Hs(ss.record);
              fs.byBand[vs] = (null !== (ws = fs.byBand[vs]) && void 0 !== ws ? ws : 0) + 1, fs.first.length < as && fs.first.push({
                ...ss,
                expected: Ks
              })
            }))
          }
          return fs
        }(ss.vertices),
        fs = Qs.byDirection.map(((ss, Qs) => ss ? `${Ks[Qs]} ${ss}` : "")).filter(Boolean).join(" "),
        Ts = Object.entries(Qs.byBand).map((ss => {
          let [Qs, fs] = ss;
          return `${Qs}: ${fs}`
        })).join(" ");
      if (Es(`decode probe (${ss.reason}): ${Qs.mismatches}/${Qs.vertices} vertices differ from the CPU decode over ${ss.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Qs.mismatches ? ` by direction [${fs}] diagonal [0: ${Qs.byDiagonal[0]} 1: ${Qs.byDiagonal[1]}] extent [${Ts}]` : "")), ss.fed.records > 0 || ss.fed.failed > 0) {
        Es(`decode probe input: ${ss.fed.differing}/${ss.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ss.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ss.fed.failed ? `; the feed failed on ${ss.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Qs of ss.fed.first) Es(`  ${Qs}`)
      }
      for (const ws of Qs.first) {
        const [ss, Qs, fs] = ws.record;
        Es(`  mismatch part ${ws.group} r0 ${ss.toString(16)} r1 ${Qs.toString(16)} r2 ${fs.toString(16)} slot ${ws.slot} (${Ks[ls(fs)]}): expected ${ws.expected.map(lQ).join(",")} gpu ${ws.gpu.map(lQ).join(",")}`)
      }
      zs(`decode probe translations: ${[...Qs.translations].map((ss=>{let[Qs,fs]=ss;return`${Qs}: ${fs.map(lQ).join(",")}`})).join("; ")}`)
    }

    function KQ(ss) {
      return ss.toString(16)
    }

    function lQ(ss) {
      return Number.isInteger(ss) ? String(ss) : ss.toFixed(3)
    }

    function FQ(ss) {
      return null !== Is.pendingCheck ? Promise.resolve() : new Promise((Qs => {
        let fs = !1;
        const Ts = {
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
        Is.pendingCheck = Ts;
        const ws = () => {
            Is.pendingCheck = null;
            try {
              ! function(ss) {
                Es(`draw ranges (${ss.reason}): ${ss.terrainDraws} terrain draws in the frame, the first ${ss.draws.length} here`);
                for (const Qs of ss.draws) {
                  const ss = Qs.DM.slice(0, 8).map((ss => {
                      let [Qs, fs] = ss;
                      return `${Qs}+${fs}`
                    })).join(" "),
                    fs = Qs.DM.length > 8 ? ` (+${Qs.DM.length-8} ranges)` : "";
                  Es(`  ${ds(Qs.program)} ${Qs.program.terrain} ${Qs.call} ${ss}${fs} x${Qs.instances}${Qs.group>=0?` part ${Qs.group} chunk ${Qs.chunk}`:""} | ${Qs.attributes.join(" | ")}`)
                }
              }(Ts), DQ(Ts);
              Ts.draws.some((ss => "undefined" !== typeof WebGL2RenderingContext && ss.gl instanceof WebGL2RenderingContext)) || 0 === Ts.draws.length ? function(ss) {
                const Qs = [],
                  fs = new Map;
                for (const Ts of ss)
                  if ("undefined" !== typeof WebGL2RenderingContext && Ts.gl instanceof WebGL2RenderingContext)
                    for (const ss of Ts.pages) fs.set("buf" === ss.kind ? ss.buffer : ss.texture, {
                      page: ss,
                      gl: Ts.gl
                    });
                for (const [Ts, {
                    page: ws,
                    gl: Ds
                  }] of fs) {
                  const ss = rs.get(Ts);
                  if (!ss) {
                    Qs.push(`${ws.kind}#${qs(Ts)}: no CPU copy (${Is.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === ws.kind) {
                    Qs.push(wQ(`buf#${ss.id}`, ss, os(Ds, ws.buffer, 0, ss.bytes.length)));
                    continue
                  }
                  const fs = TQ(Ds, ws.texture, ss.width, 0, ss.width * ss.height),
                    Ks = 16 === ss.texelBytes ? new Uint8Array(fs.buffer) : new Uint8Array(new Uint16Array(fs).buffer);
                  Qs.push(wQ(`tex#${ss.id} (${16===ss.texelBytes?"records":"light"})`, ss, Ks))
                }
                for (const Ts of Qs) Es(`page readback ${Ts}`)
              }(Ts.draws) : Es("page readback: none on WebGL1 (no buffer readback)")
            } catch (ss) {
              Es(`check failed: ${String(ss)}`)
            }
            Qs()
          },
          Ds = () => {
            if (Ts.draws.length > 0 && !fs) return fs = !0, void setTimeout(ws, 0);
            fs || requestAnimationFrame(Ds)
          };
        requestAnimationFrame(Ds), setTimeout((() => {
          fs || (fs = !0, ws())
        }), 5e3)
      }))
    }
    var vQ = fs(5802);
    const UQ = 20,
      HQ = 24,
      aQ = Reflect.apply;

    function BQ(ss, Qs, fs) {
      if (!ss) return;
      const Ts = ss[Qs];
      if ("function" === typeof Ts) {
        const ws = fs(Ts);
        ss[Qs] = ws, (0, vQ.x)(ws, Ts)
      }
    }
    let OQ = !1;
    const AQ = new WeakMap,
      MQ = new WeakMap,
      yQ = new WeakMap,
      eQ = {
        gl: 0,
        lost: 0
      };
    let nQ = {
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
      NQ = {
        buffer: 0,
        texture: 0
      },
      cQ = 0;

    function GQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return new Uint8Array(ss, Qs, fs || void 0);
      if (!ArrayBuffer.isView(ss)) return null;
      const Ts = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        ws = ss.byteOffset + Qs * Ts,
        Ds = fs ? fs * Ts : ss.byteLength - Qs * Ts;
      return new Uint8Array(ss.buffer, ws, Math.max(0, Ds))
    }

    function jQ(ss, Qs) {
      const fs = function(ss) {
        switch (ss) {
          case As.ARRAY_BUFFER:
            return As.ARRAY_BUFFER_BINDING;
          case As.ELEMENT_ARRAY_BUFFER:
            return As.ELEMENT_ARRAY_BUFFER_BINDING;
          case As.COPY_READ_BUFFER:
            return As.COPY_READ_BUFFER_BINDING;
          case As.COPY_WRITE_BUFFER:
            return As.COPY_WRITE_BUFFER_BINDING;
          case As.UNIFORM_BUFFER:
            return As.UNIFORM_BUFFER_BINDING;
          case As.PIXEL_UNPACK_BUFFER:
            return As.PIXEL_UNPACK_BUFFER_BINDING;
          case As.TRANSFORM_FEEDBACK_BUFFER:
            return As.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Qs);
      return fs ? ss.getParameter(fs) : null
    }

    function CQ(ss) {
      const Qs = rs.get(ss);
      Qs && (Is.shadowBytes -= Qs.bytes.length, rs.delete(ss))
    }

    function kQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      CQ(ss), Is.shadowBytes + Qs > hs ? Is.uncopied++ : (Is.shadowBytes += Qs, rs.set(ss, {
        id: qs(ss),
        bytes: new Uint8Array(Qs),
        width: fs,
        height: Ts,
        texelBytes: ws,
        missed: 0
      }))
    }

    function hQ(ss, Qs) {
      for (const fs of ["deleteBuffer", "deleteTexture"]) BQ(ss, fs, (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return fs[0] && CQ(fs[0]), aQ(ss, this, fs)
      }));
      BQ(ss, "shaderSource", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return fs[0] && "string" === typeof fs[1] && AQ.set(fs[0], fs[1]), aQ(ss, this, fs)
      })), BQ(ss, "attachShader", (ss => function() {
        for (var Qs, fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        const Ds = Ts[0],
          Ks = null !== (Qs = MQ.get(Ds)) && void 0 !== Qs ? Qs : [];
        return Ks.push(Ts[1]), MQ.set(Ds, Ks), aQ(ss, this, Ts)
      })), BQ(ss, "linkProgram", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = aQ(ss, this, fs);
        return Is.inProbe || function(ss, Qs) {
          var fs, Ts, ws;
          "undefined" !== typeof HTMLCanvasElement && ss.canvas instanceof HTMLCanvasElement && function(ss) {
            if (rQ.has(ss)) return;
            rQ.add(ss);
            for (const Qs of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ss.addEventListener(Qs, (ss => {
              eQ.lost < UQ && (eQ.lost++, Es(`${Qs}${"statusMessage"in ss?`: ${String(ss.statusMessage)}`:""}`))
            }))
          }(ss.canvas);
          Is.context ??= ss;
          const Ds = null !== (fs = MQ.get(Qs)) && void 0 !== fs ? fs : [];
          let Ks = "",
            ls = "";
          for (const Us of Ds) {
            var Fs;
            const ss = null !== (Fs = AQ.get(Us)) && void 0 !== Fs ? Fs : "";
            /\bgl_Position\b/.test(ss) ? Ks = ss : ls = ss
          }
          const vs = {
            id: qs(Qs),
            name: null !== (Ts = null === (ws = Ls.exec(Ks)) || void 0 === ws ? void 0 : ws[1]) && void 0 !== Ts ? Ts : null,
            gl: ss,
            vertex: Ks,
            fragment: ls,
            terrain: LQ(Ks),
            checked: !1,
            firstDraw: !1
          };
          if (yQ.set(Qs, vs), ts.push([Qs, vs]), null !== vs.terrain) {
            const Qs = Ds.map((Qs => {
              var fs;
              return null !== (fs = ss.getShaderInfoLog(Qs)) && void 0 !== fs ? fs : ""
            })).filter((ss => "" !== ss.trim()));
            Qs.length > 0 && zs(`program ${ds(vs)} (${vs.terrain}) shader logs:\n${Ys(Qs.join("\n"))}`)
          }
        }(this, fs[0]), ws
      })), BQ(ss, "bufferData", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = aQ(ss, this, fs);
        if (!Is.inProbe) {
          const ss = jQ(this, fs[0]);
          if (ss) {
            var Ds, Ks, ls;
            const Qs = "number" === typeof fs[1] ? null : GQ(fs[1], null !== (Ds = fs[3]) && void 0 !== Ds ? Ds : 0, null !== (Ks = fs[4]) && void 0 !== Ks ? Ks : 0);
            var Fs;
            if (kQ(ss, "number" === typeof fs[1] ? fs[1] : null !== (ls = null === Qs || void 0 === Qs ? void 0 : Qs.length) && void 0 !== ls ? ls : 0), Qs) null === (Fs = rs.get(ss)) || void 0 === Fs || Fs.bytes.set(Qs)
          }
        }
        return ws
      })), BQ(ss, "bufferSubData", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = aQ(ss, this, fs);
        if (!Is.inProbe) {
          var Ds, Ks;
          const ss = jQ(this, fs[0]),
            Qs = ss ? rs.get(ss) : void 0,
            Ts = GQ(fs[2], null !== (Ds = fs[3]) && void 0 !== Ds ? Ds : 0, null !== (Ks = fs[4]) && void 0 !== Ks ? Ks : 0);
          if (Qs && Ts) {
            const ss = fs[1];
            Qs.bytes.set(Ts.subarray(0, Math.max(0, Qs.bytes.length - ss)), ss), ZQ("buffer", Qs, ss, Ts.length)
          }
        }
        return ws
      })), Qs && (BQ(ss, "copyBufferSubData", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = aQ(ss, this, fs);
        if (!Is.inProbe) {
          const [ss, Qs, Ts, ws, Ds] = fs, Ks = jQ(this, ss), ls = jQ(this, Qs), Fs = Ks ? rs.get(Ks) : void 0, vs = ls ? rs.get(ls) : void 0;
          vs && (Fs ? vs.bytes.set(Fs.bytes.slice(Ts, Ts + Ds), ws) : vs.missed++)
        }
        return ws
      })), BQ(ss, "texStorage2D", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = aQ(ss, this, fs),
          [, , Ds, Ks, ls] = fs;
        if (!Is.inProbe && (Ds === As.RGBA32UI || Ds === As.RGBA16UI)) {
          const ss = this.getParameter(As.TEXTURE_BINDING_2D),
            Qs = Ds === As.RGBA32UI ? 16 : 8;
          ss && (us.set(ss, Qs), kQ(ss, Ks * ls * Qs, Ks, ls, Qs))
        }
        return ws
      })), BQ(ss, "texSubImage2D", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = aQ(ss, this, fs);
        return !Is.inProbe && fs.length >= 9 && fs[0] === As.TEXTURE_2D && 0 === fs[1] && function(ss, Qs) {
          var fs;
          const Ts = ss.getParameter(As.TEXTURE_BINDING_2D),
            ws = Ts ? rs.get(Ts) : void 0;
          if (!ws) return;
          const [, , Ds, Ks, ls, Fs] = Qs;
          let vs = GQ(Qs[8], null !== (fs = Qs[9]) && void 0 !== fs ? fs : 0);
          if (null === vs && "number" === typeof Qs[8]) {
            const fs = jQ(ss, As.PIXEL_UNPACK_BUFFER),
              Ts = fs ? rs.get(fs) : void 0;
            vs = Ts ? Ts.bytes.subarray(Qs[8]) : null
          }
          if (null === vs) return void ws.missed++;
          const Us = ss.getParameter(As.UNPACK_ROW_LENGTH) || ls,
            Hs = ss.getParameter(As.UNPACK_SKIP_ROWS),
            as = ss.getParameter(As.UNPACK_SKIP_PIXELS),
            Bs = ws.texelBytes;
          for (let Os = 0; Os < Fs; Os++) {
            const ss = ((Hs + Os) * Us + as) * Bs,
              Qs = ((Ks + Os) * ws.width + Ds) * Bs;
            ws.bytes.set(vs.subarray(ss, ss + ls * Bs), Qs)
          }
          ZQ("texture", ws, (Ks * ws.width + Ds) * Bs, ls * Fs * Bs)
        }(this, fs), ws
      })), BQ(ss, "copyTexSubImage2D", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = fs[0] === As.TEXTURE_2D ? this.getParameter(As.TEXTURE_BINDING_2D) : null,
          Ds = ws ? rs.get(ws) : void 0;
        return Ds && Ds.missed++, aQ(ss, this, fs)
      })));
      for (const fs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) BQ(ss, fs, (ss => function() {
        for (var Qs = arguments.length, Ts = new Array(Qs), ws = 0; ws < Qs; ws++) Ts[ws] = arguments[ws];
        const Ds = aQ(ss, this, Ts);
        return Is.inProbe || tQ(this, fs, Ts), Ds
      }));
      BQ(ss, "getExtension", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        const ws = aQ(ss, this, fs);
        return ws && "object" === typeof ws && function(ss, Qs, fs) {
          const Ts = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Qs in Ts) || fs.bloxdRenderDebug) return;
          fs.bloxdRenderDebug = !0;
          for (const ws of Ts[Qs]) {
            const Qs = fs[ws];
            "function" === typeof Qs && (fs[ws] = function() {
              for (var Ts = arguments.length, Ds = new Array(Ts), Ks = 0; Ks < Ts; Ks++) Ds[Ks] = arguments[Ks];
              const ls = aQ(Qs, fs, Ds);
              return Is.inProbe || tQ(ss, ws, Ds), ls
            })
          }
        }(this, fs[0], ws), ws
      }))
    }

    function ZQ(ss, Qs, fs, Ts) {
      NQ[ss] += Ts, cQ < 32 && Qs.bytes.length >= 1 << 20 && (cQ++, zs(`upload ${ss} #${Qs.id} +${fs} ${Ts} B`))
    }

    function LQ(ss) {
      if (!ss.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ss) || /in uvec3 _p2vs_location0\b/.test(ss) ? "inst" : "tex"
    }

    function dQ(ss, Qs, fs) {
      var Ts;
      if (fs.checked) return;
      fs.checked = !0;
      const ws = ss.getProgramParameter(Qs, As.LINK_STATUS),
        Ds = (null !== (Ts = ss.getProgramInfoLog(Qs)) && void 0 !== Ts ? Ts : "").trim();
      var Ks;
      null === fs.terrain && ws || (Es(`program ${ds(fs)} ${null!==(Ks=fs.terrain)&&void 0!==Ks?Ks:"other"} link ${ws?"ok":"FAILED"}${Ds?`: ${Ys(Ds,300)}`:""}`), Ds && zs(`program ${ds(fs)} link log:\n${Ys(Ds)}`))
    }

    function tQ(ss, Qs, fs) {
      var Ts;
      const ws = ss.getParameter(As.CURRENT_PROGRAM),
        Ds = ws ? yQ.get(ws) : void 0;
      if (!ws || !Ds) return;
      const Ks = null !== (Ts = Ds.terrain) && void 0 !== Ts ? Ts : "other",
        {
          DM: ls,
          instances: Fs
        } = function(ss, Qs) {
          switch (ss) {
            case "drawArrays":
              return {
                DM: [
                  [Qs[1], Qs[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                DM: [
                  [Qs[1], Qs[2]]
                ], instances: Qs[3]
              };
            case "drawElements":
              return {
                DM: [
                  [0, Qs[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                DM: [
                  [0, Qs[1]]
                ], instances: Qs[4]
              };
            case "multiDrawArraysWEBGL": {
              const ss = Qs[1],
                fs = Qs[3],
                Ts = Qs[2],
                ws = Qs[4],
                Ds = [];
              for (let Ks = 0; Ks < Qs[5]; Ks++) Ds.push([ss[Ts + Ks], fs[ws + Ks]]);
              return {
                DM: Ds,
                instances: 1
              }
            }
            default:
              return {
                DM: [], instances: 0
              }
          }
        }(Qs, fs),
        vs = "inst" === Ds.terrain ? Fs : ls.reduce(((ss, Qs) => {
          let [, fs] = Qs;
          return ss + fs
        }), 0) / 6;
      if (nQ[Ks].draws++, nQ[Ks].faces += vs, null === Ds.terrain) return;
      if (Is.context = ss, !Ds.firstDraw) {
        Ds.firstDraw = !0, dQ(ss, ws, Ds), JQ || (JQ = !0, Es(function(ss) {
          var Qs;
          const fs = ss.getParameter(As.DEPTH_FUNC),
            Ts = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let ws = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ss && ss.getParameter(As.DRAW_FRAMEBUFFER_BINDING)) {
            const Qs = ss;
            ws = Qs.getFramebufferAttachmentParameter(As.DRAW_FRAMEBUFFER, As.DEPTH_ATTACHMENT, As.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Qs.getFramebufferAttachmentParameter(As.DRAW_FRAMEBUFFER,As.DEPTH_ATTACHMENT,As.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Qs.getFramebufferAttachmentParameter(As.DRAW_FRAMEBUFFER,As.DEPTH_ATTACHMENT,As.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Ds = ss.getParameter(As.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Qs=Ts[fs])&&void 0!==Qs?Qs:`0x${fs.toString(16)}`} clear ${Ds}${516===fs||518===fs?" (reverse-Z)":""}, samples ${String(ss.getParameter(As.SAMPLES))}, ${ws}`
        }(ss)));
        const fs = ss.getError();
        fs !== As.NO_ERROR && eQ.gl < UQ && (eQ.gl++, Es(`GL error 0x${fs.toString(16)} after program ${ds(Ds)}'s first terrain draw (${Qs})`))
      }
      const Us = Is.pendingCheck;
      null !== Us && (Us.terrainDraws++, Us.draws.length < HQ && gs(ss, ws, Ds, Qs, ls, Fs))
    }
    let JQ = !1;
    const rQ = new WeakSet;
    var uQ = fs(5564),
      IQ = fs(5808);
    const pQ = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let xQ = !1;
    const qQ = new WeakSet,
      mQ = new WeakMap,
      iQ = new WeakMap,
      VQ = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let EQ = 0,
      zQ = !1,
      YQ = null,
      gQ = {
        draws: 0,
        faces: 0
      };

    function bQ(ss) {
      const Qs = globalThis[ss];
      return null === Qs || void 0 === Qs ? void 0 : Qs.prototype
    }

    function WQ(ss) {
      return ss && "function" === typeof ss[Symbol.iterator] ? [...ss].sort().join(" ") : ""
    }

    function XQ(ss, Qs) {
      const fs = null !== ss && void 0 !== ss ? ss : {},
        Ts = null !== Qs && void 0 !== Qs ? Qs : Object.keys(Object.getPrototypeOf(fs)).concat(Object.keys(fs));
      return [...new Set(Ts)].filter((ss => "number" === typeof fs[ss])).map((ss => `${ss} ${String(fs[ss])}`)).join(", ")
    }

    function RQ(ss, Qs) {
      var fs;
      const Ts = null !== (fs = Qs.vertex) && void 0 !== fs ? fs : {};
      if (Ts.module && qQ.has(Ts.module)) {
        var ws;
        const fs = String(null !== (ws = Ts.entryPoint) && void 0 !== ws ? ws : "");
        if (fs.startsWith("vs_packed") && mQ.set(ss, fs), !zQ) {
          var Ds, Ks, ls, Fs, vs;
          zQ = !0;
          const ss = null !== (Ds = Qs.depthStencil) && void 0 !== Ds ? Ds : {},
            Ts = null !== (Ks = Qs.multisample) && void 0 !== Ks ? Ks : {},
            ws = String(null !== (ls = ss.depthCompare) && void 0 !== ls ? ls : "");
          Es(`WebGPU terrain pipeline ${fs}: depth ${String(null!==(Fs=ss.format)&&void 0!==Fs?Fs:"none")} ${ws}${ws.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(vs=Ts.count)&&void 0!==vs?vs:1)}`)
        }
      }
    }

    function PQ(ss) {
      BQ(ss, "setPipeline", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return iQ.set(this, fs[0]), aQ(ss, this, fs)
      }));
      for (const Qs of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"]) BQ(ss, Qs, (ss => function() {
        const fs = iQ.get(this),
          Ts = fs ? mQ.get(fs) : void 0;
        for (var ws = arguments.length, Ds = new Array(ws), Ks = 0; Ks < ws; Ks++) Ds[Ks] = arguments[Ks];
        return void 0 !== Ts && oQ(Qs, Ts, Ds), aQ(ss, this, Ds)
      }))
    }

    function oQ(ss, Qs, fs) {
      var Ts;
      (gQ.draws++, "draw" === ss || "drawIndexed" === ss) && (gQ.faces += fs[0] * (null !== (Ts = fs[1]) && void 0 !== Ts ? Ts : 1) / 6);
      if (null !== YQ && YQ.length < HQ) {
        const Ts = ("draw" === ss ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ss ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Qs, Ts) => {
          const ws = ss.endsWith("Indirect") ? fs[1] : fs[Ts];
          return `${Qs} ${String(null!==ws&&void 0!==ws?ws:"instances"===Qs?1:0)}`
        }));
        YQ.push(`  ${Qs} ${ss} ${Ts.join(" ")}`)
      }
    }

    function SQ() {
      if (xQ || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      xQ = !0, BQ(bQ("GPU"), "requestAdapter", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return aQ(ss, this, fs).then((ss => {
          var Qs;
          ss ? function(ss) {
            var Qs;
            const fs = null !== (Qs = ss.info) && void 0 !== Qs ? Qs : {};
            Es(`WebGPU adapter ${["vendor","architecture","device","description"].map((ss=>{var Qs;return`${ss} "${String(null!==(Qs=fs[ss])&&void 0!==Qs?Qs:"")}"`})).join(" ")}${ss.isFallbackAdapter?" (fallback)":""}`), Es(`WebGPU adapter features ${WQ(ss.features)}`), Es(`WebGPU adapter limits ${XQ(ss.limits,pQ)}`), zs(`WebGPU adapter all limits ${XQ(ss.limits,null)}`)
          }(ss) : Es(`WebGPU requestAdapter(${JSON.stringify(null!==(Qs=fs[0])&&void 0!==Qs?Qs:{})}) gave none`);
          return ss
        }))
      })), BQ(bQ("GPUAdapter"), "requestDevice", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return aQ(ss, this, fs).then((ss => (function(ss) {
          Es(`WebGPU device features ${WQ(ss.features)}`), Es(`WebGPU device limits ${XQ(ss.limits,pQ)}`), ss.addEventListener("uncapturederror", (ss => {
            if (VQ.uncaptured < UQ) {
              var Qs, fs, Ts;
              VQ.uncaptured++;
              const ws = ss.error;
              Es(`WebGPU uncaptured ${null!==(Qs=null===ws||void 0===ws||null===(fs=ws.constructor)||void 0===fs?void 0:fs.name)&&void 0!==Qs?Qs:"error"}: ${Ys(String(null!==(Ts=null===ws||void 0===ws?void 0:ws.message)&&void 0!==Ts?Ts:""),600)}`)
            }
          }));
          const Qs = ss.lost;
          null === Qs || void 0 === Qs || Qs.then((ss => {
            var Qs;
            Es(`WebGPU device lost (${String(ss.reason)}): ${Ys(String(null!==(Qs=ss.message)&&void 0!==Qs?Qs:""),600)}`)
          }))
        }(ss), ss)), (ss => {
          throw Es(`WebGPU requestDevice failed: ${String(ss)}`), ss
        }))
      }));
      const ss = bQ("GPUDevice");
      BQ(ss, "createShaderModule", (ss => function() {
        for (var Qs, fs, Ts = arguments.length, ws = new Array(Ts), Ds = 0; Ds < Ts; Ds++) ws[Ds] = arguments[Ds];
        const Ks = aQ(ss, this, ws);
        return function(ss, Qs) {
          const fs = Qs.includes("decodeQuad");
          fs && qQ.add(ss);
          const Ts = ss.getCompilationInfo;
          null === Ts || void 0 === Ts || Ts.call(ss).then((ss => {
            if (0 === ss.messages.length && !fs) return;
            const Qs = {};
            for (const fs of ss.messages) {
              var Ts;
              Qs[String(fs.type)] = (null !== (Ts = Qs[String(fs.type)]) && void 0 !== Ts ? Ts : 0) + 1
            }
            const ws = ss.messages.map((ss => `${String(ss.type)} ${String(ss.lineNum)}:${String(ss.linePos)} ${String(ss.message)}`)).join("\n");
            VQ.compile < UQ && (VQ.compile++, Es(`WebGPU ${fs?"terrain ":""}shader module compiled: ${JSON.stringify(Qs)}${ws?` first: ${Ys(ws.split("\n")[0],300)}`:""}`)), ws && zs(`WebGPU shader module messages:\n${Ys(ws)}`)
          }))
        }(Ks, String(null !== (Qs = (null !== (fs = ws[0]) && void 0 !== fs ? fs : {}).code) && void 0 !== Qs ? Qs : "")), Ks
      })), BQ(ss, "createRenderPipeline", (ss => function() {
        for (var Qs, fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        const Ds = aQ(ss, this, Ts);
        return RQ(Ds, null !== (Qs = Ts[0]) && void 0 !== Qs ? Qs : {}), Ds
      })), BQ(ss, "createRenderPipelineAsync", (ss => function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return aQ(ss, this, fs).then((ss => {
          var Qs;
          return RQ(ss, null !== (Qs = fs[0]) && void 0 !== Qs ? Qs : {}), ss
        }), (ss => {
          var Qs;
          throw function(ss, Qs) {
            var fs, Ts, ws;
            if (VQ.rejected >= UQ) return;
            VQ.rejected++;
            const {
              reason: Ds,
              message: Ks
            } = null !== Qs && void 0 !== Qs ? Qs : {}, ls = String(null !== (fs = (null !== (Ts = ss.vertex) && void 0 !== Ts ? Ts : {}).entryPoint) && void 0 !== fs ? fs : "");
            Es(`WebGPU pipeline "${String(null!==(ws=ss.label)&&void 0!==ws?ws:"")}" ${ls} rejected (${String(null!==Ds&&void 0!==Ds?Ds:"no reason")}): ${Ys(String(null!==Ks&&void 0!==Ks?Ks:Qs),600)}`)
          }(null !== (Qs = fs[0]) && void 0 !== Qs ? Qs : {}, ss), ss
        }))
      })), BQ(bQ("GPUCanvasContext"), "configure", (ss => function() {
        for (var Qs, fs = arguments.length, Ts = new Array(fs), ws = 0; ws < fs; ws++) Ts[ws] = arguments[ws];
        const Ds = null !== (Qs = Ts[0]) && void 0 !== Qs ? Qs : {};
        var Ks, ls;
        EQ++ < 3 && Es(`WebGPU canvas ${String(Ds.format)} ${String(null!==(Ks=Ds.colorSpace)&&void 0!==Ks?Ks:"srgb")} alpha ${String(null!==(ls=Ds.alphaMode)&&void 0!==ls?ls:"opaque")}`);
        return aQ(ss, this, Ts)
      })), PQ(bQ("GPURenderPassEncoder")), PQ(bQ("GPURenderBundleEncoder"))
    }
    const sf = 1e4,
      Qf = 6e4,
      ff = 5e3,
      Tf = 3e3,
      wf = 100;
    let Df = null,
      Kf = !1,
      lf = {
        ...uQ.d
      },
      Ff = !1,
      vf = null,
      Uf = 0,
      Hf = () => {};
    const af = new Promise((ss => {
      Hf = ss
    }));

    function Bf() {
      var ss;
      Kf || (Kf = !0, lf = Object.assign(window.bloxdRenderDebug ??= {
        ...uQ.d
      }, {
        faceCull: "0" === (0, Ds.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ss = (0, Ds.n)("adrenoProbe")) && void 0 !== ss ? ss : ""
      }), Es("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), OQ || "undefined" === typeof window || (OQ = !0, "undefined" !== typeof WebGL2RenderingContext && hQ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && hQ(WebGLRenderingContext.prototype, !1)), SQ(), (0, Ds.b)("renderProbe", (() => {
        nf("console")
      })), yf(), setInterval(Gf, ff))
    }

    function Of(ss) {
      var Qs, fs;
      Bf(), Df = null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Qs ? Qs : null;
      const Ts = `, renderer param ${null!==(fs=(0,Ds.n)("renderer"))&&void 0!==fs?fs:"none"}, faceCull ${"0"===lf.faceCull?"off (whole parts)":"on"}, adrenoProbe ${lf.adrenoProbe||"none"}`;
      Es(`${(0,IQ.b)(ss)}${null===ss?"":Ts}`)
    }

    function Af() {
      const ss = performance.now(),
        Qs = Mf(af, sf, Qf).then((Qs => nf(`${Math.round((performance.now()-ss)/1e3)} s after playable${Qs?"":", no terrain drawn yet"}`)));
      (0, ws.b)(Es, (async () => {
        await Qs, await vf
      }))
    }
    async function Mf(ss, Qs, fs) {
      const ws = (0, Ts.d)(fs).then((() => !1));
      return await (0, Ts.d)(Qs), Promise.race([ss.then((() => !0)), ws])
    }

    function yf() {
      requestAnimationFrame((() => {
        Uf++, yf()
      }))
    }

    function ef() {
      var ss, Qs, fs;
      if (Ff) return;
      (Ff = !0, Es(`renderer caps ${null!==(ss=lf.caps)&&void 0!==ss?ss:"(not noted)"}; terrain fetch ${null!==(Qs=lf.fetch)&&void 0!==Qs?Qs:"(not noted)"}`), lf.adrenoProbe) && Es(`adrenoProbe ${lf.adrenoProbe} asked; in force (storage fetch only): ${null!==(fs=lf.probe)&&void 0!==fs?fs:"(not noted)"}`);
      const Ts = Is.context;
      if (Ts) {
        for (const ss of function(ss) {
            var Qs;
            const fs = [],
              Ts = ss.getExtension("WEBGL_debug_renderer_info"),
              ws = Ts ? ss.getParameter(Ts.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Ds = Ts ? ss.getParameter(Ts.UNMASKED_RENDERER_WEBGL) : "(masked)";
            fs.push(`GL ${String(ss.getParameter(ss.VERSION))} | ${String(ss.getParameter(ss.SHADING_LANGUAGE_VERSION))} | ${String(ss.getParameter(ss.VENDOR))} / ${String(ss.getParameter(ss.RENDERER))}`), fs.push(`GL unmasked ${ws} / ${Ds}`);
            const Ks = [
              ["MAX_TEXTURE_SIZE", ss.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ss.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ss.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ss.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ss.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ss.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ss.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ss && Ks.push(["MAX_UNIFORM_BLOCK_SIZE", ss.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ss.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ss.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ss.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), fs.push(`GL limits ${Ks.map((Qs=>{let[fs,Ts]=Qs;return`${fs} ${String(ss.getParameter(Ts))}`})).join(", ")}`);
            const ls = (Qs, fs) => {
              const Ts = ss.getShaderPrecisionFormat(Qs, ss.HIGH_FLOAT),
                ws = ss.getShaderPrecisionFormat(Qs, ss.HIGH_INT);
              return `${fs} highp float ${Ts?`${Ts.rangeMin}/${Ts.rangeMax}/${Ts.precision}`:"?"} int ${ws?`${ws.rangeMin}/${ws.rangeMax}/${ws.precision}`:"?"}`
            };
            fs.push(`GL precision ${ls(ss.VERTEX_SHADER,"VS")}, ${ls(ss.FRAGMENT_SHADER,"FS")}`);
            const Fs = ss.getContextAttributes();
            return fs.push(`GL context ${JSON.stringify(Fs)} drawingBuffer ${ss.drawingBufferWidth}x${ss.drawingBufferHeight}${"drawingBufferFormat"in ss?` format 0x${Number(ss.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ss?` ${String(ss.drawingBufferColorSpace)}`:""}`), fs.push(`GL extensions ${(null!==(Qs=ss.getSupportedExtensions())&&void 0!==Qs?Qs:[]).join(" ")}`), fs
          }(Ts)) Es(ss);
        ! function() {
          if (!Is.context) return;
          let ss = 0,
            Qs = 0;
          for (const [fs, Ts] of ts) !Ts.gl.isContextLost() && Ts.gl.isProgram(fs) && (Qs++, dQ(Ts.gl, fs, Ts), null !== Ts.terrain && ss++);
          Es(`programs: ${Qs} live of ${ts.length} linked, ${ss} packed terrain; CPU page copies ${Math.round(Is.shadowBytes/1048576)} MiB (${Is.uncopied} over budget)`)
        }()
      }
    }

    function nf(ss) {
      return vf ??= async function(ss) {
        ef(), "webgpu" === Df ? (Nf(), "1" === lf.slotCheck && Es("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), lf.slotCheck = "1", await
          function(ss) {
            if (null !== YQ) return Promise.resolve();
            const Qs = [];
            return YQ = Qs, new Promise((fs => {
              setTimeout((() => {
                YQ = null, Es(`WebGPU draw ranges (${ss}): ${Qs.length} terrain draws recorded in a second (first ${HQ}; bundles replay without new ones)`);
                for (const ss of Qs) Es(ss);
                fs()
              }), 1e3)
            }))
          }(ss), await async function() {
            if (await (0, uQ.i)(lf, "slotCheck", ["1"], Tf, wf), "1" === lf.slotCheck) return void Es(`slot check: no answer in ${Tf} ms (only the storage fetch has one; a later answer logs on its own)`);
            Nf()
          }()) : await FQ(ss);
        Es(`check (${ss}) done: bloxdDebug.save() downloads it all`)
      }(ss).catch((Qs => {
        Es(`check (${ss}) failed: ${String(Qs)}`)
      })).finally((() => {
        vf = null
      })), vf
    }

    function Nf() {
      void 0 !== lf.slotCheck && "1" !== lf.slotCheck && (Es(lf.slotCheck), delete lf.slotCheck)
    }

    function Gf() {
      const ss = ss => Uf ? (ss / Uf).toFixed(1) : "0",
        Qs = function() {
          const ss = gQ;
          return gQ = {
            draws: 0,
            faces: 0
          }, ss
        }(),
        fs = function() {
          const ss = nQ;
          return nQ = {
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
        Ts = function() {
          const ss = NQ;
          return NQ = {
            buffer: 0,
            texture: 0
          }, ss
        }();
      Nf(), ("webgpu" === Df ? Qs.draws : fs.inst.draws + fs.tex.draws) > 0 && Hf();
      const ws = "webgpu" === Df ? [`terrain ${ss(Qs.draws)} draws ${ss(Qs.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ss => fs[ss].draws > 0)).map((Qs => `${Qs} ${ss(fs[Qs].draws)} draws ${ss(fs[Qs].faces)} faces a frame`));
      Es(`${Uf} frames: ${ws.join(", ")||"no draws"}; uploaded ${Math.round(Ts.buffer/1024)} KiB to buffers, ${Math.round(Ts.texture/1024)} KiB to data textures`), Uf = 0
    }
  },
  5808: (ss, Qs, fs) => {
    function Ts(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const Qs = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Qs}`
    }
    fs.d(Qs, {
      b: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);