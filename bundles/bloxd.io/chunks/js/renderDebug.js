export const id = 63;
export const ids = [63];
export const modules = {
  6880: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs
    });
    var us = Gs(22),
      ns = Gs(25),
      cs = Gs(1490),
      Es = Gs(2745);
    const Ks = 3e4,
      bs = 1e3;

    function os() {
      return "visible" === document.visibilityState && "inGame" === us.e.get("gameState") && (0, cs.y)()
    }

    function Zs(ss, ws) {
      (0, Es.q)() || function(ss, ws, Gs) {
        let us = 0;
        const ns = setInterval((() => {
          ws() && (us += bs, us >= ss && (clearInterval(ns), Gs()))
        }), bs)
      }(Ks, os, (() => {
        ws().then((() => {
          ss(`saved for the player after ${Ks/1e3} s of play`), (0, Es.A)(), ns.j.bo("chat", {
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
  6871: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      installRenderDebug: () => pw,
      renderDebugPlayable: () => Yw,
      startRenderDebug: () => vw,
      waitForDraw: () => aw
    });
    var us = Gs(2193),
      ns = Gs(6880),
      cs = Gs(2745);
    const Es = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Ks(ss) {
      return 7 & ss
    }

    function bs(ss) {
      return ss >>> 11 & 1
    }

    function os(ss) {
      return [1 + (ss >>> 18 & 63), 1 + (ss >>> 24 & 63)]
    }

    function Zs(ss, ws) {
      const [Gs, , us] = ss, ns = Ks(us), cs = function(ss, ws, Gs) {
        return ws + (1 === (22 >>> ss & 1) ? 4 - Gs : Gs) & 3
      }(ns, bs(us), ws), Es = ns >>> 1, [Zs, Us] = os(Gs), Ps = 1 === cs || 2 === cs ? Zs : 0, xs = cs >= 2 ? Us : 0, qs = [63 & Gs, Gs >>> 6 & 63, Gs >>> 12 & 63];
      return qs[2 === Es ? 0 : 2] += Ps, qs[1 === Es ? 0 : 1] += xs, qs[1] += function(ss, ws, Gs) {
        if (ss >>> 21 & 1) return 0;
        const us = ws >>> 1 !== 1;
        return (us ? Gs >= 2 : 2 === ws) ? -(ss >>> 12 & 15) / 16 : us ? (ss >>> 24 & 15) / 16 : 0
      }(us, ns, cs), qs
    }

    function Us(ss) {
      const ws = Math.max(...os(ss[0]));
      return 1 === ws ? "1" : ws <= 4 ? "2-4" : ws <= 16 ? "5-16" : "17-64"
    }
    const Ps = 16;

    function xs(ss) {
      let ws = 2166136261;
      for (let Gs = 0; Gs < ss.length; Gs++) ws = Math.imul(ws ^ ss[Gs], 16777619);
      return ws >>> 0
    }

    function qs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const us = Math.max(0, ws - Gs),
        ns = Math.min(ss.length, ws + Gs),
        cs = [];
      for (let Es = us; Es < ns; Es++) {
        const Gs = ss[Es].toString(16).padStart(2, "0");
        cs.push(Es === ws ? `[${Gs}]` : Gs)
      }
      return cs.join(" ")
    }
    var ks = Gs(6885);
    class Qs {
      constructor(ss, ws) {
        this.print = ss, this.now = ws, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Uo = [], this.dropped = 0
      }
      line(ss) {
        const ws = this.now();
        if (ws - this.second >= 1e3 && (this.second = ws, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ss);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ss} (the last line here: the rest go to bloxdDebug.save())` : ss)
      }
      keep(ss) {
        this.sections++, this.store(ss)
      }
      store(ss) {
        this.Uo.push(`${new Date(Date.now()).toISOString()} ${ss}`), this.Uo.length > 2e4 && (this.Uo.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Uo].join("\n")
      }
    }
    let Ms = null;

    function ls() {
      if (null === Ms) {
        const ss = new Qs((ss => {
          (0, cs.l)("render", ss)
        }), (() => performance.now()));
        (0, cs.i)("render", (() => ss.dump())), Ms = ss
      }
      return Ms
    }

    function Cs(ss) {
      ls().line(ss)
    }

    function ms(ss) {
      ls().keep(ss)
    }

    function gs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ss.length <= ws ? ss : `${ss.slice(0,ws)}... (${ss.length-ws} more characters)`
    }

    function rs(ss, ws, Gs, us, ns, cs) {
      const Es = ks.N.pendingCheck;
      if (null === Es) return;
      const Ks = "undefined" !== typeof WebGL2RenderingContext && ss instanceof WebGL2RenderingContext,
        bs = {
          gl: ss,
          program: Gs,
          call: us,
          Sq: ns,
          instances: cs,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Es.draws.push(bs), Ks) try {
        const us = function(ss) {
          const ws = [],
            Gs = new Map,
            us = Math.min(16, ss.getParameter(ks.h.MAX_VERTEX_ATTRIBS));
          for (let ns = 0; ns < us; ns++) {
            if (!ss.getVertexAttrib(ns, ks.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const us = ss.getVertexAttrib(ns, ks.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              cs = ss.getVertexAttribOffset(ns, ks.h.VERTEX_ATTRIB_ARRAY_POINTER),
              Es = ss.getVertexAttrib(ns, ks.h.VERTEX_ATTRIB_ARRAY_STRIDE),
              Ks = ss.getVertexAttrib(ns, ks.h.VERTEX_ATTRIB_ARRAY_SIZE),
              bs = ss.getVertexAttrib(ns, ks.h.VERTEX_ATTRIB_ARRAY_TYPE),
              os = "VERTEX_ATTRIB_ARRAY_INTEGER" in ss && ss.getVertexAttrib(ns, ks.h.VERTEX_ATTRIB_ARRAY_INTEGER),
              Zs = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ss ? ss.getVertexAttrib(ns, ks.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Gs.set(ns, {
              buffer: us,
              offset: cs,
              stride: Es
            }), ws.push(`@${ns} buf#${(0,ks.O)(us)} +${cs} stride ${Es} ${Ks}x0x${bs.toString(16)}${os?" int":""} div ${Zs}`)
          }
          return {
            lines: ws,
            byLocation: Gs
          }
        }(ss);
        if (bs.attributes = us.lines, "inst" === Gs.terrain) {
          const {
            group: ns,
            chunk: Ks
          } = function(ss, ws, Gs) {
            const us = ws.get(ks.e),
              ns = ss.getVertexAttrib(ks.e, ks.h.CURRENT_VERTEX_ATTRIB),
              cs = us ? `+${us.offset}` : ns ? Array.from(ns).slice(0, 3).join(",") : "?";
            let Es = Gs.groups.get(cs);
            return void 0 === Es && (Es = Gs.groups.size, Gs.groups.set(cs, Es)), {
              group: Es,
              chunk: cs
            }
          }(ss, us.byLocation, Es);
          bs.group = ns, bs.chunk = Ks;
          for (const ss of [ks.E, ks.p]) {
            var os;
            const ws = null === (os = us.byLocation.get(ss)) || void 0 === os ? void 0 : os.buffer;
            ws && bs.pages.push({
              kind: "buf",
              buffer: ws
            })
          }! function(ss, ws, Gs, us, ns, cs, Es) {
            const Ks = us.get(ks.E),
              bs = Es.parts.get(cs);
            if (void 0 === bs && Es.parts.size >= ks.s) return;
            const os = Math.min(ns, ks.B, ks.v - (null !== bs && void 0 !== bs ? bs : 0));
            if (null === Ks || void 0 === Ks || !Ks.buffer || os <= 0) return;
            const Zs = Ds(ss, ws, Gs);
            if (!Zs) return;
            const Us = Ks.stride || 12,
              Ps = Is(ss, Ks.buffer, Ks.offset, (os - 1) * Us + 12),
              xs = new DataView(Ps.buffer),
              qs = function(ss, ws) {
                const Gs = function(ss) {
                    const ws = Hs.get(ss);
                    if (void 0 !== ws && (null === ws || ss.isProgram(ws))) return ws;
                    ks.N.inProbe = !0;
                    let Gs = null;
                    try {
                      Gs = ys(ss, es, Bs, "fed", "the record feed")
                    } finally {
                      ks.N.inProbe = !1
                    }
                    return Hs.set(ss, Gs), Gs
                  }(ss),
                  us = Gs ? Os(ss, Gs, ws, (() => {
                    ss.drawArraysInstanced(ks.h.POINTS, 0, 1, ws)
                  }), "decode probe input (the record feed)") : null;
                return us ? new Uint32Array(us.buffer) : null
              }(ss, os);
            qs || Es.fed.failed++;
            const Qs = Os(ss, Zs, 4 * os, (() => {
              ss.drawArraysInstanced(ks.h.POINTS, 0, 4, os)
            }));
            if (!Qs) return;
            Es.parts.set(cs, (null !== bs && void 0 !== bs ? bs : 0) + os);
            for (let ks = 0; ks < os; ks++) {
              const ss = ks * Us,
                ws = [xs.getUint32(ss, !0), xs.getUint32(ss + 4, !0), xs.getUint32(ss + 8, !0)],
                Gs = qs ? [qs[3 * ks], qs[3 * ks + 1], qs[3 * ks + 2]] : ws;
              qs && (Es.fed.records++, Gs.some(((ss, Gs) => ss !== ws[Gs])) && (Es.fed.differing++, Es.fed.first.length < 8 && Es.fed.first.push(`part ${cs} instance ${ks}: fed ${Gs.map(Rs).join(" ")} buffer ${ws.map(Rs).join(" ")}`)));
              for (let us = 0; us < 4; us++) {
                const ss = 3 * (4 * ks + us);
                Es.vertices.push({
                  record: Gs,
                  slot: us,
                  group: cs,
                  gpu: [Qs[ss], Qs[ss + 1], Qs[ss + 2]]
                })
              }
            }
          }(ss, ws, Gs, us.byLocation, cs, ns, Es)
        } else {
          const us = Ts(ss, ws, 16),
            cs = Ts(ss, ws, 8);
          for (const ss of [us, cs]) ss && bs.pages.push({
            kind: "tex",
            texture: ss
          });
          us && function(ss, ws, Gs, us, ns, cs) {
            if (cs.parts.size >= ks.s) return;
            const Es = Ds(ss, ws, Gs);
            if (!Es) return;
            let Ks = 6 * ks.v;
            const bs = [];
            for (const [xs, qs] of ns) {
              const ss = Math.min(qs, Ks, Math.max(6, 6 * Math.floor(ks.v / ns.length)));
              ss > 0 && (bs.push([xs, ss]), Ks -= ss)
            }
            const os = bs.reduce(((ss, ws) => {
                let [, Gs] = ws;
                return ss + Gs
              }), 0),
              Zs = Os(ss, Es, os, (() => {
                for (const [ws, Gs] of bs) ss.drawArrays(ks.h.POINTS, ws, Gs)
              }));
            if (!Zs) return;
            let Us = 0;
            for (const [xs, qs] of bs) {
              const ws = Math.floor(xs / 6),
                Gs = Math.floor((xs + qs - 1) / 6) - ws + 1,
                ns = hs(ss, us, ks.g, ws, Gs);
              for (let ss = xs; ss < xs + qs; ss++, Us++) {
                var Ps;
                const Gs = 4 * (Math.floor(ss / 6) - ws),
                  us = [ns[Gs], ns[Gs + 1], ns[Gs + 2]];
                cs.parts.set(ns[Gs + 3], (null !== (Ps = cs.parts.get(ns[Gs + 3])) && void 0 !== Ps ? Ps : 0) + (ss % 6 === 0 ? 1 : 0)), cs.vertices.push({
                  record: us,
                  slot: ks.f[ss % 6],
                  group: ns[Gs + 3],
                  gpu: [Zs[3 * Us], Zs[3 * Us + 1], Zs[3 * Us + 2]]
                })
              }
            }
          }(ss, ws, Gs, us, ns, Es)
        }
      } catch (Zs) {
        Cs(`decode probe failed on program ${(0,ks.V)(Gs)}: ${String(Zs)}`)
      }
    }

    function Ds(ss, ws, Gs) {
      if (void 0 !== Gs.probe) return Gs.probe && Fs(ss, ws, Gs.probe), Gs.probe;
      Gs.probe = null, ks.N.inProbe = !0;
      try {
        Gs.probe = function(ss, ws) {
          return ys(ss, (0, ks.U)(ws.vertex), ws.fragment, ks.y, `program ${(0,ks.V)(ws)}'s twin`)
        }(ss, Gs)
      } finally {
        ks.N.inProbe = !1
      }
      return Gs.probe && Fs(ss, ws, Gs.probe), Gs.probe
    }

    function ys(ss, ws, Gs, us, ns) {
      const cs = [ss.createShader(ks.h.VERTEX_SHADER), ss.createShader(ks.h.FRAGMENT_SHADER)],
        Es = ss.createProgram();
      if (!Es || !cs[0] || !cs[1]) return null;
      ss.shaderSource(cs[0], ws), ss.shaderSource(cs[1], Gs);
      for (const bs of cs) ss.compileShader(bs), ss.attachShader(Es, bs);
      ss.transformFeedbackVaryings(Es, [us], ks.h.INTERLEAVED_ATTRIBS), ss.linkProgram(Es);
      for (const bs of cs) ss.deleteShader(bs);
      var Ks;
      return ss.getProgramParameter(Es, ks.h.LINK_STATUS) ? Es : (Cs(`decode probe: ${ns} failed to link: ${gs(null!==(Ks=ss.getProgramInfoLog(Es))&&void 0!==Ks?Ks:"",300)}`), ss.deleteProgram(Es), null)
    }

    function Fs(ss, ws, Gs) {
      const us = ss.getProgramParameter(ws, ks.h.ACTIVE_UNIFORM_BLOCKS);
      for (let Ks = 0; Ks < us; Ks++) {
        const us = ss.getActiveUniformBlockName(ws, Ks),
          ns = null === us ? ks.h.INVALID_INDEX : ss.getUniformBlockIndex(Gs, us);
        ns !== ks.h.INVALID_INDEX && ss.uniformBlockBinding(Gs, ns, ss.getActiveUniformBlockParameter(ws, Ks, ks.h.UNIFORM_BLOCK_BINDING))
      }
      const ns = ss.getParameter(ks.h.CURRENT_PROGRAM);
      ss.useProgram(Gs);
      const cs = ss.getProgramParameter(ws, ks.h.ACTIVE_UNIFORMS),
        Es = ss.getActiveUniforms(ws, [...Array(cs).keys()], ks.h.UNIFORM_BLOCK_INDEX);
      for (let Ks = 0; Ks < cs; Ks++) {
        const us = ss.getActiveUniform(ws, Ks);
        if (!us || -1 !== Es[Ks]) continue;
        const ns = us.name.replace(/\[0\]$/, "");
        for (let cs = 0; cs < us.size; cs++) {
          const Es = us.size > 1 ? `${ns}[${cs}]` : us.name,
            Ks = ss.getUniformLocation(ws, Es),
            bs = ss.getUniformLocation(Gs, Es);
          Ks && bs && zs(ss, bs, us.type, ss.getUniform(ws, Ks))
        }
      }
      ss.useProgram(ns)
    }

    function zs(ss, ws, Gs, us) {
      const ns = ArrayBuffer.isView(us) ? Array.from(us) : [Number(us)];
      switch (Gs) {
        case ks.h.FLOAT:
          return void ss.uniform1f(ws, ns[0]);
        case ks.h.FLOAT_VEC2:
          return void ss.uniform2fv(ws, ns);
        case ks.h.FLOAT_VEC3:
          return void ss.uniform3fv(ws, ns);
        case ks.h.FLOAT_VEC4:
          return void ss.uniform4fv(ws, ns);
        case ks.h.FLOAT_MAT3:
          return void ss.uniformMatrix3fv(ws, !1, ns);
        case ks.h.FLOAT_MAT4:
          return void ss.uniformMatrix4fv(ws, !1, ns);
        case ks.h.UNSIGNED_INT:
          return void ss.uniform1ui(ws, ns[0]);
        case ks.h.UNSIGNED_INT_VEC2:
          return void ss.uniform2uiv(ws, ns);
        case ks.h.UNSIGNED_INT_VEC3:
          return void ss.uniform3uiv(ws, ns);
        case ks.h.UNSIGNED_INT_VEC4:
          return void ss.uniform4uiv(ws, ns);
        case ks.h.INT_VEC2:
          return void ss.uniform2iv(ws, ns);
        case ks.h.INT_VEC3:
          return void ss.uniform3iv(ws, ns);
        case ks.h.INT_VEC4:
          return void ss.uniform4iv(ws, ns);
        default:
          ss.uniform1i(ws, ns[0])
      }
    }

    function Os(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const cs = ss.getParameter(ks.h.CURRENT_PROGRAM),
        Es = ss.getParameter(ks.h.TRANSFORM_FEEDBACK_BINDING),
        Ks = ss.getParameter(ks.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        bs = ss.getParameter(ks.h.COPY_READ_BUFFER_BINDING),
        os = ss.isEnabled(ks.h.RASTERIZER_DISCARD),
        Zs = ss.createTransformFeedback(),
        Us = ss.createBuffer();
      ks.N.inProbe = !0;
      try {
        const cs = ss.getError();
        cs !== ks.h.NO_ERROR && Cs(`GL error 0x${cs.toString(16)} pending before the decode probe (the renderer's)`), ss.useProgram(ws), ss.bindTransformFeedback(ks.h.TRANSFORM_FEEDBACK, Zs), ss.bindBuffer(ks.h.TRANSFORM_FEEDBACK_BUFFER, Us), ss.bufferData(ks.h.TRANSFORM_FEEDBACK_BUFFER, 12 * Gs, ks.h.STREAM_READ), ss.bindBufferBase(ks.h.TRANSFORM_FEEDBACK_BUFFER, 0, Us), ss.enable(ks.h.RASTERIZER_DISCARD), ss.beginTransformFeedback(ks.h.POINTS), us(), ss.endTransformFeedback(), ss.bindBufferBase(ks.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Es = ss.getError();
        if (Es !== ks.h.NO_ERROR) return Cs(`${ns}: GL error 0x${Es.toString(16)} on the feedback draw`), null;
        const Ks = new Float32Array(3 * Gs);
        return ss.bindBuffer(ks.h.COPY_READ_BUFFER, Us), ss.getBufferSubData(ks.h.COPY_READ_BUFFER, 0, Ks), Ks
      } finally {
        os || ss.disable(ks.h.RASTERIZER_DISCARD), ss.bindTransformFeedback(ks.h.TRANSFORM_FEEDBACK, Es), ss.bindBuffer(ks.h.TRANSFORM_FEEDBACK_BUFFER, Ks), ss.bindBuffer(ks.h.COPY_READ_BUFFER, bs), ss.deleteTransformFeedback(Zs), ss.deleteBuffer(Us), ss.useProgram(cs), ks.N.inProbe = !1
      }
    }

    function Is(ss, ws, Gs, us) {
      const ns = ss.getParameter(ks.h.COPY_READ_BUFFER_BINDING),
        cs = new Uint8Array(us);
      return ss.bindBuffer(ks.h.COPY_READ_BUFFER, ws), ss.getBufferSubData(ks.h.COPY_READ_BUFFER, Gs, cs), ss.bindBuffer(ks.h.COPY_READ_BUFFER, ns), cs
    }
    const es = `#version 300 es\nlayout(location = ${ks.E}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Bs = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Hs = new WeakMap;

    function Ts(ss, ws, Gs) {
      const us = ss.getProgramParameter(ws, ks.h.ACTIVE_UNIFORMS),
        ns = ss.getParameter(ks.h.ACTIVE_TEXTURE);
      try {
        for (let ns = 0; ns < us; ns++) {
          const us = ss.getActiveUniform(ws, ns);
          if ((null === us || void 0 === us ? void 0 : us.type) !== ks.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const cs = ss.getUniformLocation(ws, us.name),
            Es = cs ? ss.getUniform(ws, cs) : -1;
          if (Es < 0) continue;
          ss.activeTexture(ks.h.TEXTURE0 + Es);
          const Ks = ss.getParameter(ks.h.TEXTURE_BINDING_2D);
          if (Ks && ks.L.get(Ks) === Gs) return Ks
        }
        return null
      } finally {
        ss.activeTexture(ns)
      }
    }

    function hs(ss, ws, Gs, us, ns) {
      const cs = new Uint32Array(4 * ns),
        Es = ss.getParameter(ks.h.READ_FRAMEBUFFER_BINDING),
        Ks = ss.createFramebuffer();
      ss.bindFramebuffer(ks.h.READ_FRAMEBUFFER, Ks), ss.framebufferTexture2D(ks.h.READ_FRAMEBUFFER, ks.h.COLOR_ATTACHMENT0, ks.h.TEXTURE_2D, ws, 0);
      try {
        let ws = 0;
        for (; ws < ns;) {
          const Es = us + ws,
            Ks = Es % Gs,
            bs = Math.min(ns - ws, Gs - Ks);
          ss.readPixels(Ks, Math.floor(Es / Gs), bs, 1, ks.h.RGBA_INTEGER, ks.h.UNSIGNED_INT, cs.subarray(4 * ws, 4 * (ws + bs))), ws += bs
        }
      } finally {
        ss.bindFramebuffer(ks.h.READ_FRAMEBUFFER, Es), ss.deleteFramebuffer(Ks)
      }
      return cs
    }

    function Ss(ss, ws, Gs) {
      let us = 0,
        ns = 0;
      for (let bs = 0; bs < ws.bytes.length; bs += ks.l) {
        us++;
        const ss = Math.min(bs + ks.l, ws.bytes.length);
        xs(ws.bytes.subarray(bs, ss)) !== xs(Gs.subarray(bs, ss)) && ns++
      }
      const cs = `${ss} ${ws.bytes.length} B cpu ${xs(ws.bytes).toString(16)} gpu ${xs(Gs).toString(16)}, ${ns}/${us} blocks differ${ws.missed?`, ${ws.missed} GPU-side writes uncopied`:""}`;
      if (0 === ns) return cs;
      const {
        count: Es,
        offsets: Ks
      } = function(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const us = Math.min(ss.length, ws.length);
        let ns = Math.abs(ss.length - ws.length);
        const cs = [];
        for (let Es = 0; Es < us; Es++) ss[Es] !== ws[Es] && (ns++, cs.length < Gs && cs.push(Es));
        return {
          count: ns,
          offsets: cs
        }
      }(ws.bytes, Gs);
      return ms([`${cs}: ${Es} bytes differ`, ...Ks.map((ss => `  +${ss}: cpu ${qs(ws.bytes,ss)} | gpu ${qs(Gs,ss)}`))].join("\n")), `${cs}: ${Es} bytes differ, first at ${Ks.join(", ")} (context in the saved file)`
    }

    function ts(ss) {
      if (0 === ss.vertices.length) return void Cs(`decode probe (${ss.reason}): no terrain draw probed (${ss.draws.length} seen)`);
      const ws = function(ss) {
          const ws = new Map;
          for (const us of ss) {
            const ss = ws.get(us.group);
            ss ? ss.push(us) : ws.set(us.group, [us])
          }
          const Gs = {
            vertices: ss.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [us, ns] of ws) {
            const ss = new Map,
              ws = ns.map((ws => {
                const Gs = Zs(ws.record, ws.slot),
                  us = [ws.gpu[0] - Gs[0], ws.gpu[1] - Gs[1], ws.gpu[2] - Gs[2]],
                  ns = us.map((ss => Math.round(64 * ss))).join(","),
                  cs = ss.get(ns);
                return cs ? cs.count++ : ss.set(ns, {
                  count: 1,
                  offset: us
                }), Gs
              }));
            let cs = [0, 0, 0],
              Es = 0;
            for (const Gs of ss.values()) Gs.count > Es && (Es = Gs.count, cs = Gs.offset);
            Gs.translations.set(us, cs), ns.forEach(((ss, us) => {
              var ns;
              const Es = [ws[us][0] + cs[0], ws[us][1] + cs[1], ws[us][2] + cs[2]];
              if (Es.every(((ws, Gs) => {
                  return us = ss.gpu[Gs], ns = ws, Math.abs(us - ns) <= Math.max(.001, 1e-6 * Math.abs(ns));
                  var us, ns
                }))) return;
              Gs.mismatches++, Gs.byDirection[Ks(ss.record[2])]++, Gs.byDiagonal[bs(ss.record[2])]++;
              const os = Us(ss.record);
              Gs.byBand[os] = (null !== (ns = Gs.byBand[os]) && void 0 !== ns ? ns : 0) + 1, Gs.first.length < Ps && Gs.first.push({
                ...ss,
                expected: Es
              })
            }))
          }
          return Gs
        }(ss.vertices),
        Gs = ws.byDirection.map(((ss, ws) => ss ? `${Es[ws]} ${ss}` : "")).filter(Boolean).join(" "),
        us = Object.entries(ws.byBand).map((ss => {
          let [ws, Gs] = ss;
          return `${ws}: ${Gs}`
        })).join(" ");
      if (Cs(`decode probe (${ss.reason}): ${ws.mismatches}/${ws.vertices} vertices differ from the CPU decode over ${ss.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ws.mismatches ? ` by direction [${Gs}] diagonal [0: ${ws.byDiagonal[0]} 1: ${ws.byDiagonal[1]}] extent [${us}]` : "")), ss.fed.records > 0 || ss.fed.failed > 0) {
        Cs(`decode probe input: ${ss.fed.differing}/${ss.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ss.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ss.fed.failed ? `; the feed failed on ${ss.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const ws of ss.fed.first) Cs(`  ${ws}`)
      }
      for (const ns of ws.first) {
        const [ss, ws, Gs] = ns.record;
        Cs(`  mismatch part ${ns.group} r0 ${ss.toString(16)} r1 ${ws.toString(16)} r2 ${Gs.toString(16)} slot ${ns.slot} (${Es[Ks(Gs)]}): expected ${ns.expected.map(Ws).join(",")} gpu ${ns.gpu.map(Ws).join(",")}`)
      }
      ms(`decode probe translations: ${[...ws.translations].map((ss=>{let[ws,Gs]=ss;return`${ws}: ${Gs.map(Ws).join(",")}`})).join("; ")}`)
    }

    function Rs(ss) {
      return ss.toString(16)
    }

    function Ws(ss) {
      return Number.isInteger(ss) ? String(ss) : ss.toFixed(3)
    }

    function Vs(ss) {
      return null !== ks.N.pendingCheck ? Promise.resolve() : new Promise((ws => {
        let Gs = !1;
        const us = {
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
        ks.N.pendingCheck = us;
        const ns = () => {
            ks.N.pendingCheck = null;
            try {
              ! function(ss) {
                Cs(`draw ranges (${ss.reason}): ${ss.terrainDraws} terrain draws in the frame, the first ${ss.draws.length} here`);
                for (const ws of ss.draws) {
                  const ss = ws.Sq.slice(0, 8).map((ss => {
                      let [ws, Gs] = ss;
                      return `${ws}+${Gs}`
                    })).join(" "),
                    Gs = ws.Sq.length > 8 ? ` (+${ws.Sq.length-8} ranges)` : "";
                  Cs(`  ${(0,ks.V)(ws.program)} ${ws.program.terrain} ${ws.call} ${ss}${Gs} x${ws.instances}${ws.group>=0?` part ${ws.group} chunk ${ws.chunk}`:""} | ${ws.attributes.join(" | ")}`)
                }
              }(us), ts(us);
              us.draws.some((ss => "undefined" !== typeof WebGL2RenderingContext && ss.gl instanceof WebGL2RenderingContext)) || 0 === us.draws.length ? function(ss) {
                const ws = [],
                  Gs = new Map;
                for (const us of ss)
                  if ("undefined" !== typeof WebGL2RenderingContext && us.gl instanceof WebGL2RenderingContext)
                    for (const ss of us.pages) Gs.set("buf" === ss.kind ? ss.buffer : ss.texture, {
                      page: ss,
                      gl: us.gl
                    });
                for (const [us, {
                    page: ns,
                    gl: cs
                  }] of Gs) {
                  const ss = ks.Y.get(us);
                  if (!ss) {
                    ws.push(`${ns.kind}#${(0,ks.O)(us)}: no CPU copy (${ks.N.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === ns.kind) {
                    ws.push(Ss(`buf#${ss.id}`, ss, Is(cs, ns.buffer, 0, ss.bytes.length)));
                    continue
                  }
                  const Gs = hs(cs, ns.texture, ss.width, 0, ss.width * ss.height),
                    Es = 16 === ss.texelBytes ? new Uint8Array(Gs.buffer) : new Uint8Array(new Uint16Array(Gs).buffer);
                  ws.push(Ss(`tex#${ss.id} (${16===ss.texelBytes?"records":"light"})`, ss, Es))
                }
                for (const us of ws) Cs(`page readback ${us}`)
              }(us.draws) : Cs("page readback: none on WebGL1 (no buffer readback)")
            } catch (ss) {
              Cs(`check failed: ${String(ss)}`)
            }
            ws()
          },
          cs = () => {
            if (us.draws.length > 0 && !Gs) return Gs = !0, void setTimeout(ns, 0);
            Gs || requestAnimationFrame(cs)
          };
        requestAnimationFrame(cs), setTimeout((() => {
          Gs || (Gs = !0, ns())
        }), 5e3)
      }))
    }
    var Ls = Gs(6893);
    let ps = !1;
    const vs = new WeakMap,
      Ys = new WeakMap,
      as = new WeakMap,
      fs = {
        gl: 0,
        lost: 0
      };
    let Ns = {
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
      Xs = {
        buffer: 0,
        texture: 0
      },
      As = 0;

    function ds(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return new Uint8Array(ss, ws, Gs || void 0);
      if (!ArrayBuffer.isView(ss)) return null;
      const us = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        ns = ss.byteOffset + ws * us,
        cs = Gs ? Gs * us : ss.byteLength - ws * us;
      return new Uint8Array(ss.buffer, ns, Math.max(0, cs))
    }

    function is(ss, ws) {
      const Gs = function(ss) {
        switch (ss) {
          case ks.h.ARRAY_BUFFER:
            return ks.h.ARRAY_BUFFER_BINDING;
          case ks.h.ELEMENT_ARRAY_BUFFER:
            return ks.h.ELEMENT_ARRAY_BUFFER_BINDING;
          case ks.h.COPY_READ_BUFFER:
            return ks.h.COPY_READ_BUFFER_BINDING;
          case ks.h.COPY_WRITE_BUFFER:
            return ks.h.COPY_WRITE_BUFFER_BINDING;
          case ks.h.UNIFORM_BUFFER:
            return ks.h.UNIFORM_BUFFER_BINDING;
          case ks.h.PIXEL_UNPACK_BUFFER:
            return ks.h.PIXEL_UNPACK_BUFFER_BINDING;
          case ks.h.TRANSFORM_FEEDBACK_BUFFER:
            return ks.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(ws);
      return Gs ? ss.getParameter(Gs) : null
    }

    function sw(ss) {
      const ws = ks.Y.get(ss);
      ws && (ks.N.shadowBytes -= ws.bytes.length, ks.Y.delete(ss))
    }

    function ww(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      sw(ss), ks.N.shadowBytes + ws > ks.H ? ks.N.uncopied++ : (ks.N.shadowBytes += ws, ks.Y.set(ss, {
        id: (0, ks.O)(ss),
        bytes: new Uint8Array(ws),
        width: Gs,
        height: us,
        texelBytes: ns,
        missed: 0
      }))
    }

    function Gw(ss, ws) {
      for (const Gs of ["deleteBuffer", "deleteTexture"])(0, Ls.g)(ss, Gs, (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return Gs[0] && sw(Gs[0]), (0, Ls.e)(ss, this, Gs)
      }));
      (0, Ls.g)(ss, "shaderSource", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return Gs[0] && "string" === typeof Gs[1] && vs.set(Gs[0], Gs[1]), (0, Ls.e)(ss, this, Gs)
      })), (0, Ls.g)(ss, "attachShader", (ss => function() {
        for (var ws, Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        const cs = us[0],
          Es = null !== (ws = Ys.get(cs)) && void 0 !== ws ? ws : [];
        return Es.push(us[1]), Ys.set(cs, Es), (0, Ls.e)(ss, this, us)
      })), (0, Ls.g)(ss, "linkProgram", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = (0, Ls.e)(ss, this, Gs);
        return ks.N.inProbe || function(ss, ws) {
          var Gs, us, ns;
          "undefined" !== typeof HTMLCanvasElement && ss.canvas instanceof HTMLCanvasElement && function(ss) {
            if (jw.has(ss)) return;
            jw.add(ss);
            for (const ws of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ss.addEventListener(ws, (ss => {
              fs.lost < Ls.b && (fs.lost++, Cs(`${ws}${"statusMessage"in ss?`: ${String(ss.statusMessage)}`:""}`))
            }))
          }(ss.canvas);
          ks.N.context ??= ss;
          const cs = null !== (Gs = Ys.get(ws)) && void 0 !== Gs ? Gs : [];
          let Es = "",
            Ks = "";
          for (const Zs of cs) {
            var bs;
            const ss = null !== (bs = vs.get(Zs)) && void 0 !== bs ? bs : "";
            /\bgl_Position\b/.test(ss) ? Es = ss : Ks = ss
          }
          const os = {
            id: (0, ks.O)(ws),
            name: null !== (us = null === (ns = ks.C.exec(Es)) || void 0 === ns ? void 0 : ns[1]) && void 0 !== us ? us : null,
            gl: ss,
            vertex: Es,
            fragment: Ks,
            terrain: nw(Es),
            checked: !1,
            firstDraw: !1
          };
          if (as.set(ws, os), ks.Q.push([ws, os]), null !== os.terrain) {
            const ws = cs.map((ws => {
              var Gs;
              return null !== (Gs = ss.getShaderInfoLog(ws)) && void 0 !== Gs ? Gs : ""
            })).filter((ss => "" !== ss.trim()));
            ws.length > 0 && ms(`program ${(0,ks.V)(os)} (${os.terrain}) shader logs:\n${gs(ws.join("\n"))}`)
          }
        }(this, Gs[0]), ns
      })), (0, Ls.g)(ss, "bufferData", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = (0, Ls.e)(ss, this, Gs);
        if (!ks.N.inProbe) {
          const ss = is(this, Gs[0]);
          if (ss) {
            var cs, Es, Ks;
            const ws = "number" === typeof Gs[1] ? null : ds(Gs[1], null !== (cs = Gs[3]) && void 0 !== cs ? cs : 0, null !== (Es = Gs[4]) && void 0 !== Es ? Es : 0);
            var bs;
            if (ww(ss, "number" === typeof Gs[1] ? Gs[1] : null !== (Ks = null === ws || void 0 === ws ? void 0 : ws.length) && void 0 !== Ks ? Ks : 0), ws) null === (bs = ks.Y.get(ss)) || void 0 === bs || bs.bytes.set(ws)
          }
        }
        return ns
      })), (0, Ls.g)(ss, "bufferSubData", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = (0, Ls.e)(ss, this, Gs);
        if (!ks.N.inProbe) {
          var cs, Es;
          const ss = is(this, Gs[0]),
            ws = ss ? ks.Y.get(ss) : void 0,
            us = ds(Gs[2], null !== (cs = Gs[3]) && void 0 !== cs ? cs : 0, null !== (Es = Gs[4]) && void 0 !== Es ? Es : 0);
          if (ws && us) {
            const ss = Gs[1];
            ws.bytes.set(us.subarray(0, Math.max(0, ws.bytes.length - ss)), ss), uw("buffer", ws, ss, us.length)
          }
        }
        return ns
      })), ws && ((0, Ls.g)(ss, "copyBufferSubData", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = (0, Ls.e)(ss, this, Gs);
        if (!ks.N.inProbe) {
          const [ss, ws, us, ns, cs] = Gs, Es = is(this, ss), Ks = is(this, ws), bs = Es ? ks.Y.get(Es) : void 0, os = Ks ? ks.Y.get(Ks) : void 0;
          os && (bs ? os.bytes.set(bs.bytes.slice(us, us + cs), ns) : os.missed++)
        }
        return ns
      })), (0, Ls.g)(ss, "texStorage2D", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = (0, Ls.e)(ss, this, Gs),
          [, , cs, Es, Ks] = Gs;
        if (!ks.N.inProbe && (cs === ks.h.RGBA32UI || cs === ks.h.RGBA16UI)) {
          const ss = this.getParameter(ks.h.TEXTURE_BINDING_2D),
            ws = cs === ks.h.RGBA32UI ? 16 : 8;
          ss && (ks.L.set(ss, ws), ww(ss, Es * Ks * ws, Es, Ks, ws))
        }
        return ns
      })), (0, Ls.g)(ss, "texSubImage2D", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = (0, Ls.e)(ss, this, Gs);
        return !ks.N.inProbe && Gs.length >= 9 && Gs[0] === ks.h.TEXTURE_2D && 0 === Gs[1] && function(ss, ws) {
          var Gs;
          const us = ss.getParameter(ks.h.TEXTURE_BINDING_2D),
            ns = us ? ks.Y.get(us) : void 0;
          if (!ns) return;
          const [, , cs, Es, Ks, bs] = ws;
          let os = ds(ws[8], null !== (Gs = ws[9]) && void 0 !== Gs ? Gs : 0);
          if (null === os && "number" === typeof ws[8]) {
            const Gs = is(ss, ks.h.PIXEL_UNPACK_BUFFER),
              us = Gs ? ks.Y.get(Gs) : void 0;
            os = us ? us.bytes.subarray(ws[8]) : null
          }
          if (null === os) return void ns.missed++;
          const Zs = ss.getParameter(ks.h.UNPACK_ROW_LENGTH) || Ks,
            Us = ss.getParameter(ks.h.UNPACK_SKIP_ROWS),
            Ps = ss.getParameter(ks.h.UNPACK_SKIP_PIXELS),
            xs = ns.texelBytes;
          for (let qs = 0; qs < bs; qs++) {
            const ss = ((Us + qs) * Zs + Ps) * xs,
              ws = ((Es + qs) * ns.width + cs) * xs;
            ns.bytes.set(os.subarray(ss, ss + Ks * xs), ws)
          }
          uw("texture", ns, (Es * ns.width + cs) * xs, Ks * bs * xs)
        }(this, Gs), ns
      })), (0, Ls.g)(ss, "copyTexSubImage2D", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = Gs[0] === ks.h.TEXTURE_2D ? this.getParameter(ks.h.TEXTURE_BINDING_2D) : null,
          cs = ns ? ks.Y.get(ns) : void 0;
        return cs && cs.missed++, (0, Ls.e)(ss, this, Gs)
      })));
      for (const Gs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Ls.g)(ss, Gs, (ss => function() {
        for (var ws = arguments.length, us = new Array(ws), ns = 0; ns < ws; ns++) us[ns] = arguments[ns];
        const cs = (0, Ls.e)(ss, this, us);
        return ks.N.inProbe || Jw(this, Gs, us), cs
      }));
      (0, Ls.g)(ss, "getExtension", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        const ns = (0, Ls.e)(ss, this, Gs);
        return ns && "object" === typeof ns && function(ss, ws, Gs) {
          const us = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(ws in us) || Gs.bloxdRenderDebug) return;
          Gs.bloxdRenderDebug = !0;
          for (const ns of us[ws]) {
            const ws = Gs[ns];
            "function" === typeof ws && (Gs[ns] = function() {
              for (var us = arguments.length, cs = new Array(us), Es = 0; Es < us; Es++) cs[Es] = arguments[Es];
              const Ks = (0, Ls.e)(ws, Gs, cs);
              return ks.N.inProbe || Jw(ss, ns, cs), Ks
            })
          }
        }(this, Gs[0], ns), ns
      }))
    }

    function uw(ss, ws, Gs, us) {
      Xs[ss] += us, As < 32 && ws.bytes.length >= 1 << 20 && (As++, ms(`upload ${ss} #${ws.id} +${Gs} ${us} B`))
    }

    function nw(ss) {
      if (!ss.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ss) || /in uvec3 _p2vs_location0\b/.test(ss) ? "inst" : "tex"
    }

    function Ew(ss, ws, Gs) {
      var us;
      if (Gs.checked) return;
      Gs.checked = !0;
      const ns = ss.getProgramParameter(ws, ks.h.LINK_STATUS),
        cs = (null !== (us = ss.getProgramInfoLog(ws)) && void 0 !== us ? us : "").trim();
      var Es;
      null === Gs.terrain && ns || (Cs(`program ${(0,ks.V)(Gs)} ${null!==(Es=Gs.terrain)&&void 0!==Es?Es:"other"} link ${ns?"ok":"FAILED"}${cs?`: ${gs(cs,300)}`:""}`), cs && ms(`program ${(0,ks.V)(Gs)} link log:\n${gs(cs)}`))
    }

    function Jw(ss, ws, Gs) {
      var us;
      const ns = ss.getParameter(ks.h.CURRENT_PROGRAM),
        cs = ns ? as.get(ns) : void 0;
      if (!ns || !cs) return;
      const Es = null !== (us = cs.terrain) && void 0 !== us ? us : "other",
        {
          Sq: Ks,
          instances: bs
        } = function(ss, ws) {
          switch (ss) {
            case "drawArrays":
              return {
                Sq: [
                  [ws[1], ws[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Sq: [
                  [ws[1], ws[2]]
                ], instances: ws[3]
              };
            case "drawElements":
              return {
                Sq: [
                  [0, ws[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Sq: [
                  [0, ws[1]]
                ], instances: ws[4]
              };
            case "multiDrawArraysWEBGL": {
              const ss = ws[1],
                Gs = ws[3],
                us = ws[2],
                ns = ws[4],
                cs = [];
              for (let Es = 0; Es < ws[5]; Es++) cs.push([ss[us + Es], Gs[ns + Es]]);
              return {
                Sq: cs,
                instances: 1
              }
            }
            default:
              return {
                Sq: [], instances: 0
              }
          }
        }(ws, Gs),
        os = "inst" === cs.terrain ? bs : Ks.reduce(((ss, ws) => {
          let [, Gs] = ws;
          return ss + Gs
        }), 0) / 6;
      if (Ns[Es].draws++, Ns[Es].faces += os, null === cs.terrain) return;
      if (ks.N.context = ss, !cs.firstDraw) {
        cs.firstDraw = !0, Ew(ss, ns, cs), Kw || (Kw = !0, Cs(function(ss) {
          var ws;
          const Gs = ss.getParameter(ks.h.DEPTH_FUNC),
            us = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let ns = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ss && ss.getParameter(ks.h.DRAW_FRAMEBUFFER_BINDING)) {
            const ws = ss;
            ns = ws.getFramebufferAttachmentParameter(ks.h.DRAW_FRAMEBUFFER, ks.h.DEPTH_ATTACHMENT, ks.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ws.getFramebufferAttachmentParameter(ks.h.DRAW_FRAMEBUFFER,ks.h.DEPTH_ATTACHMENT,ks.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(ws.getFramebufferAttachmentParameter(ks.h.DRAW_FRAMEBUFFER,ks.h.DEPTH_ATTACHMENT,ks.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const cs = ss.getParameter(ks.h.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(ws=us[Gs])&&void 0!==ws?ws:`0x${Gs.toString(16)}`} clear ${cs}${516===Gs||518===Gs?" (reverse-Z)":""}, samples ${String(ss.getParameter(ks.h.SAMPLES))}, ${ns}`
        }(ss)));
        const Gs = ss.getError();
        Gs !== ks.h.NO_ERROR && fs.gl < Ls.b && (fs.gl++, Cs(`GL error 0x${Gs.toString(16)} after program ${(0,ks.V)(cs)}'s first terrain draw (${ws})`))
      }
      const Zs = ks.N.pendingCheck;
      null !== Zs && (Zs.terrainDraws++, Zs.draws.length < Ls.d && rs(ss, ns, cs, ws, Ks, bs))
    }
    let Kw = !1;
    const jw = new WeakSet;
    var bw = Gs(6319),
      ow = Gs(6912);
    const Zw = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Uw = !1;
    const Pw = new WeakSet,
      xw = new WeakMap,
      qw = new WeakMap,
      kw = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Qw = 0,
      Mw = !1,
      lw = null,
      Cw = {
        draws: 0,
        faces: 0
      };

    function mw(ss) {
      const ws = globalThis[ss];
      return null === ws || void 0 === ws ? void 0 : ws.prototype
    }

    function gw(ss) {
      return ss && "function" === typeof ss[Symbol.iterator] ? [...ss].sort().join(" ") : ""
    }

    function rw(ss, ws) {
      const Gs = null !== ss && void 0 !== ss ? ss : {},
        us = null !== ws && void 0 !== ws ? ws : Object.keys(Object.getPrototypeOf(Gs)).concat(Object.keys(Gs));
      return [...new Set(us)].filter((ss => "number" === typeof Gs[ss])).map((ss => `${ss} ${String(Gs[ss])}`)).join(", ")
    }

    function Dw(ss, ws) {
      var Gs;
      const us = null !== (Gs = ws.vertex) && void 0 !== Gs ? Gs : {};
      if (us.module && Pw.has(us.module)) {
        var ns;
        const Gs = String(null !== (ns = us.entryPoint) && void 0 !== ns ? ns : "");
        if (Gs.startsWith("vs_packed") && xw.set(ss, Gs), !Mw) {
          var cs, Es, Ks, bs, os;
          Mw = !0;
          const ss = null !== (cs = ws.depthStencil) && void 0 !== cs ? cs : {},
            us = null !== (Es = ws.multisample) && void 0 !== Es ? Es : {},
            ns = String(null !== (Ks = ss.depthCompare) && void 0 !== Ks ? Ks : "");
          Cs(`WebGPU terrain pipeline ${Gs}: depth ${String(null!==(bs=ss.format)&&void 0!==bs?bs:"none")} ${ns}${ns.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(os=us.count)&&void 0!==os?os:1)}`)
        }
      }
    }

    function yw(ss) {
      (0, Ls.g)(ss, "setPipeline", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return qw.set(this, Gs[0]), (0, Ls.e)(ss, this, Gs)
      }));
      for (const ws of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Ls.g)(ss, ws, (ss => function() {
        const Gs = qw.get(this),
          us = Gs ? xw.get(Gs) : void 0;
        for (var ns = arguments.length, cs = new Array(ns), Es = 0; Es < ns; Es++) cs[Es] = arguments[Es];
        return void 0 !== us && Fw(ws, us, cs), (0, Ls.e)(ss, this, cs)
      }))
    }

    function Fw(ss, ws, Gs) {
      var us;
      (Cw.draws++, "draw" === ss || "drawIndexed" === ss) && (Cw.faces += Gs[0] * (null !== (us = Gs[1]) && void 0 !== us ? us : 1) / 6);
      if (null !== lw && lw.length < Ls.d) {
        const us = ("draw" === ss ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ss ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((ws, us) => {
          const ns = ss.endsWith("Indirect") ? Gs[1] : Gs[us];
          return `${ws} ${String(null!==ns&&void 0!==ns?ns:"instances"===ws?1:0)}`
        }));
        lw.push(`  ${ws} ${ss} ${us.join(" ")}`)
      }
    }

    function zw() {
      if (Uw || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Uw = !0, (0, Ls.g)(mw("GPU"), "requestAdapter", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return (0, Ls.e)(ss, this, Gs).then((ss => {
          var ws;
          ss ? function(ss) {
            var ws;
            const Gs = null !== (ws = ss.info) && void 0 !== ws ? ws : {};
            Cs(`WebGPU adapter ${["vendor","architecture","device","description"].map((ss=>{var ws;return`${ss} "${String(null!==(ws=Gs[ss])&&void 0!==ws?ws:"")}"`})).join(" ")}${ss.isFallbackAdapter?" (fallback)":""}`), Cs(`WebGPU adapter features ${gw(ss.features)}`), Cs(`WebGPU adapter limits ${rw(ss.limits,Zw)}`), ms(`WebGPU adapter all limits ${rw(ss.limits,null)}`)
          }(ss) : Cs(`WebGPU requestAdapter(${JSON.stringify(null!==(ws=Gs[0])&&void 0!==ws?ws:{})}) gave none`);
          return ss
        }))
      })), (0, Ls.g)(mw("GPUAdapter"), "requestDevice", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return (0, Ls.e)(ss, this, Gs).then((ss => (function(ss) {
          Cs(`WebGPU device features ${gw(ss.features)}`), Cs(`WebGPU device limits ${rw(ss.limits,Zw)}`), ss.addEventListener("uncapturederror", (ss => {
            if (kw.uncaptured < Ls.b) {
              var ws, Gs, us;
              kw.uncaptured++;
              const ns = ss.error;
              Cs(`WebGPU uncaptured ${null!==(ws=null===ns||void 0===ns||null===(Gs=ns.constructor)||void 0===Gs?void 0:Gs.name)&&void 0!==ws?ws:"error"}: ${gs(String(null!==(us=null===ns||void 0===ns?void 0:ns.message)&&void 0!==us?us:""),600)}`)
            }
          }));
          const ws = ss.lost;
          null === ws || void 0 === ws || ws.then((ss => {
            var ws;
            Cs(`WebGPU device lost (${String(ss.reason)}): ${gs(String(null!==(ws=ss.message)&&void 0!==ws?ws:""),600)}`)
          }))
        }(ss), ss)), (ss => {
          throw Cs(`WebGPU requestDevice failed: ${String(ss)}`), ss
        }))
      }));
      const ss = mw("GPUDevice");
      (0, Ls.g)(ss, "createShaderModule", (ss => function() {
        for (var ws, Gs, us = arguments.length, ns = new Array(us), cs = 0; cs < us; cs++) ns[cs] = arguments[cs];
        const Es = (0, Ls.e)(ss, this, ns);
        return function(ss, ws) {
          const Gs = ws.includes("decodeQuad");
          Gs && Pw.add(ss);
          const us = ss.getCompilationInfo;
          null === us || void 0 === us || us.call(ss).then((ss => {
            if (0 === ss.messages.length && !Gs) return;
            const ws = {};
            for (const Gs of ss.messages) {
              var us;
              ws[String(Gs.type)] = (null !== (us = ws[String(Gs.type)]) && void 0 !== us ? us : 0) + 1
            }
            const ns = ss.messages.map((ss => `${String(ss.type)} ${String(ss.lineNum)}:${String(ss.linePos)} ${String(ss.message)}`)).join("\n");
            kw.compile < Ls.b && (kw.compile++, Cs(`WebGPU ${Gs?"terrain ":""}shader module compiled: ${JSON.stringify(ws)}${ns?` first: ${gs(ns.split("\n")[0],300)}`:""}`)), ns && ms(`WebGPU shader module messages:\n${gs(ns)}`)
          }))
        }(Es, String(null !== (ws = (null !== (Gs = ns[0]) && void 0 !== Gs ? Gs : {}).code) && void 0 !== ws ? ws : "")), Es
      })), (0, Ls.g)(ss, "createRenderPipeline", (ss => function() {
        for (var ws, Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        const cs = (0, Ls.e)(ss, this, us);
        return Dw(cs, null !== (ws = us[0]) && void 0 !== ws ? ws : {}), cs
      })), (0, Ls.g)(ss, "createRenderPipelineAsync", (ss => function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return (0, Ls.e)(ss, this, Gs).then((ss => {
          var ws;
          return Dw(ss, null !== (ws = Gs[0]) && void 0 !== ws ? ws : {}), ss
        }), (ss => {
          var ws;
          throw function(ss, ws) {
            var Gs, us, ns;
            if (kw.rejected >= Ls.b) return;
            kw.rejected++;
            const {
              reason: cs,
              message: Es
            } = null !== ws && void 0 !== ws ? ws : {}, Ks = String(null !== (Gs = (null !== (us = ss.vertex) && void 0 !== us ? us : {}).entryPoint) && void 0 !== Gs ? Gs : "");
            Cs(`WebGPU pipeline "${String(null!==(ns=ss.label)&&void 0!==ns?ns:"")}" ${Ks} rejected (${String(null!==cs&&void 0!==cs?cs:"no reason")}): ${gs(String(null!==Es&&void 0!==Es?Es:ws),600)}`)
          }(null !== (ws = Gs[0]) && void 0 !== ws ? ws : {}, ss), ss
        }))
      })), (0, Ls.g)(mw("GPUCanvasContext"), "configure", (ss => function() {
        for (var ws, Gs = arguments.length, us = new Array(Gs), ns = 0; ns < Gs; ns++) us[ns] = arguments[ns];
        const cs = null !== (ws = us[0]) && void 0 !== ws ? ws : {};
        var Es, Ks;
        Qw++ < 3 && Cs(`WebGPU canvas ${String(cs.format)} ${String(null!==(Es=cs.colorSpace)&&void 0!==Es?Es:"srgb")} alpha ${String(null!==(Ks=cs.alphaMode)&&void 0!==Ks?Ks:"opaque")}`);
        return (0, Ls.e)(ss, this, us)
      })), yw(mw("GPURenderPassEncoder")), yw(mw("GPURenderBundleEncoder"))
    }
    const Ow = 1e4,
      Iw = 6e4,
      ew = 5e3,
      Bw = 3e3,
      Hw = 100;
    let Tw = null,
      hw = !1,
      Sw = {
        ...bw.d
      },
      tw = !1,
      Rw = null,
      Ww = 0,
      Vw = () => {};
    const Lw = new Promise((ss => {
      Vw = ss
    }));

    function pw() {
      var ss;
      hw || (hw = !0, Sw = Object.assign(window.bloxdRenderDebug ??= {
        ...bw.d
      }, {
        faceCull: "0" === (0, cs.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ss = (0, cs.m)("adrenoProbe")) && void 0 !== ss ? ss : ""
      }), Cs("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ps || "undefined" === typeof window || (ps = !0, "undefined" !== typeof WebGL2RenderingContext && Gw(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Gw(WebGLRenderingContext.prototype, !1)), zw(), (0, cs.e)("renderProbe", (() => {
        Xw("console")
      })), fw(), setInterval(dw, ew))
    }

    function vw(ss) {
      var ws, Gs;
      pw(), Tw = null !== (ws = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== ws ? ws : null;
      const us = `, renderer param ${null!==(Gs=(0,cs.m)("renderer"))&&void 0!==Gs?Gs:"none"}, faceCull ${"0"===Sw.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Sw.adrenoProbe||"none"}`;
      Cs(`${(0,ow.e)(ss)}${null===ss?"":us}`)
    }

    function Yw() {
      const ss = performance.now(),
        ws = aw(Lw, Ow, Iw).then((ws => Xw(`${Math.round((performance.now()-ss)/1e3)} s after playable${ws?"":", no terrain drawn yet"}`)));
      (0, ns.b)(Cs, (async () => {
        await ws, await Rw
      }))
    }
    async function aw(ss, ws, Gs) {
      const ns = (0, us.d)(Gs).then((() => !1));
      return await (0, us.d)(ws), Promise.race([ss.then((() => !0)), ns])
    }

    function fw() {
      requestAnimationFrame((() => {
        Ww++, fw()
      }))
    }

    function Nw() {
      var ss, ws, Gs;
      if (tw) return;
      (tw = !0, Cs(`renderer caps ${null!==(ss=Sw.caps)&&void 0!==ss?ss:"(not noted)"}; terrain fetch ${null!==(ws=Sw.fetch)&&void 0!==ws?ws:"(not noted)"}`), Sw.adrenoProbe) && Cs(`adrenoProbe ${Sw.adrenoProbe} asked; in force (storage fetch only): ${null!==(Gs=Sw.probe)&&void 0!==Gs?Gs:"(not noted)"}`);
      const us = ks.N.context;
      if (us) {
        for (const ss of function(ss) {
            var ws;
            const Gs = [],
              us = ss.getExtension("WEBGL_debug_renderer_info"),
              ns = us ? ss.getParameter(us.UNMASKED_VENDOR_WEBGL) : "(masked)",
              cs = us ? ss.getParameter(us.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Gs.push(`GL ${String(ss.getParameter(ss.VERSION))} | ${String(ss.getParameter(ss.SHADING_LANGUAGE_VERSION))} | ${String(ss.getParameter(ss.VENDOR))} / ${String(ss.getParameter(ss.RENDERER))}`), Gs.push(`GL unmasked ${ns} / ${cs}`);
            const Es = [
              ["MAX_TEXTURE_SIZE", ss.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ss.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ss.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ss.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ss.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ss.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ss.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ss && Es.push(["MAX_UNIFORM_BLOCK_SIZE", ss.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ss.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ss.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ss.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Gs.push(`GL limits ${Es.map((ws=>{let[Gs,us]=ws;return`${Gs} ${String(ss.getParameter(us))}`})).join(", ")}`);
            const Ks = (ws, Gs) => {
              const us = ss.getShaderPrecisionFormat(ws, ss.HIGH_FLOAT),
                ns = ss.getShaderPrecisionFormat(ws, ss.HIGH_INT);
              return `${Gs} highp float ${us?`${us.rangeMin}/${us.rangeMax}/${us.precision}`:"?"} int ${ns?`${ns.rangeMin}/${ns.rangeMax}/${ns.precision}`:"?"}`
            };
            Gs.push(`GL precision ${Ks(ss.VERTEX_SHADER,"VS")}, ${Ks(ss.FRAGMENT_SHADER,"FS")}`);
            const bs = ss.getContextAttributes();
            return Gs.push(`GL context ${JSON.stringify(bs)} drawingBuffer ${ss.drawingBufferWidth}x${ss.drawingBufferHeight}${"drawingBufferFormat"in ss?` format 0x${Number(ss.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ss?` ${String(ss.drawingBufferColorSpace)}`:""}`), Gs.push(`GL extensions ${(null!==(ws=ss.getSupportedExtensions())&&void 0!==ws?ws:[]).join(" ")}`), Gs
          }(us)) Cs(ss);
        ! function() {
          if (!ks.N.context) return;
          let ss = 0,
            ws = 0;
          for (const [Gs, us] of ks.Q) !us.gl.isContextLost() && us.gl.isProgram(Gs) && (ws++, Ew(us.gl, Gs, us), null !== us.terrain && ss++);
          Cs(`programs: ${ws} live of ${ks.Q.length} linked, ${ss} packed terrain; CPU page copies ${Math.round(ks.N.shadowBytes/1048576)} MiB (${ks.N.uncopied} over budget)`)
        }()
      }
    }

    function Xw(ss) {
      return Rw ??= async function(ss) {
        Nw(), "webgpu" === Tw ? (Aw(), "1" === Sw.slotCheck && Cs("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Sw.slotCheck = "1", await
          function(ss) {
            if (null !== lw) return Promise.resolve();
            const ws = [];
            return lw = ws, new Promise((Gs => {
              setTimeout((() => {
                lw = null, Cs(`WebGPU draw ranges (${ss}): ${ws.length} terrain draws recorded in a second (first ${Ls.d}; bundles replay without new ones)`);
                for (const ss of ws) Cs(ss);
                Gs()
              }), 1e3)
            }))
          }(ss), await async function() {
            if (await (0, bw.g)(Sw, "slotCheck", ["1"], Bw, Hw), "1" === Sw.slotCheck) return void Cs(`slot check: no answer in ${Bw} ms (only the storage fetch has one; a later answer logs on its own)`);
            Aw()
          }()) : await Vs(ss);
        Cs(`check (${ss}) done: bloxdDebug.save() downloads it all`)
      }(ss).catch((ws => {
        Cs(`check (${ss}) failed: ${String(ws)}`)
      })).finally((() => {
        Rw = null
      })), Rw
    }

    function Aw() {
      void 0 !== Sw.slotCheck && "1" !== Sw.slotCheck && (Cs(Sw.slotCheck), delete Sw.slotCheck)
    }

    function dw() {
      const ss = ss => Ww ? (ss / Ww).toFixed(1) : "0",
        ws = function() {
          const ss = Cw;
          return Cw = {
            draws: 0,
            faces: 0
          }, ss
        }(),
        Gs = function() {
          const ss = Ns;
          return Ns = {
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
        us = function() {
          const ss = Xs;
          return Xs = {
            buffer: 0,
            texture: 0
          }, ss
        }();
      Aw(), ("webgpu" === Tw ? ws.draws : Gs.inst.draws + Gs.tex.draws) > 0 && Vw();
      const ns = "webgpu" === Tw ? [`terrain ${ss(ws.draws)} draws ${ss(ws.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ss => Gs[ss].draws > 0)).map((ws => `${ws} ${ss(Gs[ws].draws)} draws ${ss(Gs[ws].faces)} faces a frame`));
      Cs(`${Ww} frames: ${ns.join(", ")||"no draws"}; uploaded ${Math.round(us.buffer/1024)} KiB to buffers, ${Math.round(us.texture/1024)} KiB to data textures`), Ww = 0
    }
  },
  6885: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => xs,
      C: () => Qs,
      E: () => Es,
      H: () => qs,
      L: () => ms,
      N: () => gs,
      O: () => ys,
      Q: () => ls,
      U: () => cs,
      V: () => Ms,
      Y: () => Cs,
      e: () => bs,
      f: () => os,
      g: () => Zs,
      h: () => us,
      l: () => ks,
      p: () => Ks,
      s: () => Us,
      v: () => Ps,
      y: () => ns
    });
    const us = {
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
      ns = "_vs2fs_location0";

    function cs(ss) {
      return ss.replace(`\nvec3 ${ns} = vec3(0);\n`, `\nout vec3 ${ns};\n`)
    }
    const Es = 0,
      Ks = 4,
      bs = 6,
      os = [0, 1, 2, 0, 2, 3],
      Zs = 2048,
      Us = 4,
      Ps = 256,
      xs = 64,
      qs = 268435456,
      ks = 65536,
      Qs = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Ms(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const ls = [],
      Cs = new WeakMap,
      ms = new WeakMap,
      gs = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let rs = 1;
    const Ds = new WeakMap;

    function ys(ss) {
      if (null === ss) return 0;
      let ws = Ds.get(ss);
      return void 0 === ws && (ws = rs++, Ds.set(ss, ws)), ws
    }
  },
  6893: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      d: () => cs,
      e: () => Es,
      g: () => Ks
    });
    var us = Gs(6900);
    const ns = 20,
      cs = 24,
      Es = Reflect.apply;

    function Ks(ss, ws, Gs) {
      if (!ss) return;
      const ns = ss[ws];
      if ("function" === typeof ns) {
        const cs = Gs(ns);
        ss[ws] = cs, (0, us.F)(cs, ns)
      }
    }
  },
  6912: (ss, ws, Gs) => {
    function us(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const ws = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${ws}`
    }
    Gs.d(ws, {
      e: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);