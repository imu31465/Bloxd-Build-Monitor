export const id = 63;
export const ids = [63];
export const modules = {
  6351: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => zs
    });
    var Ps = qs(25),
      as = qs(28),
      Ys = qs(1567),
      bs = qs(4321);
    const gs = 3e4,
      vs = 1e3;

    function Fs() {
      return "visible" === document.visibilityState && "inGame" === Ps.d.get("gameState") && (0, Ys.B)()
    }

    function zs(ss, Ms) {
      (0, bs.v)() || function(ss, Ms, qs) {
        let Ps = 0;
        const as = setInterval((() => {
          Ms() && (Ps += vs, Ps >= ss && (clearInterval(as), qs()))
        }), vs)
      }(gs, Fs, (() => {
        Ms().then((() => {
          ss(`saved for the player after ${gs/1e3} s of play`), (0, bs.H)(), as.l.ez("chat", {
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
  6345: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      installRenderDebug: () => yM,
      renderDebugPlayable: () => eM,
      startRenderDebug: () => CM,
      waitForDraw: () => hM
    });
    var Ps = qs(2243),
      as = qs(6351),
      Ys = qs(4321);
    const bs = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function gs(ss) {
      return 7 & ss
    }

    function vs(ss) {
      return ss >>> 11 & 1
    }

    function Fs(ss) {
      return [1 + (ss >>> 18 & 63), 1 + (ss >>> 24 & 63)]
    }

    function zs(ss, Ms) {
      const [qs, , Ps] = ss, as = gs(Ps), Ys = function(ss, Ms, qs) {
        return Ms + (1 === (22 >>> ss & 1) ? 4 - qs : qs) & 3
      }(as, vs(Ps), Ms), bs = as >>> 1, [zs, Xs] = Fs(qs), ds = 1 === Ys || 2 === Ys ? zs : 0, os = Ys >= 2 ? Xs : 0, Bs = [63 & qs, qs >>> 6 & 63, qs >>> 12 & 63];
      return Bs[2 === bs ? 0 : 2] += ds, Bs[1 === bs ? 0 : 1] += os, Bs[1] += function(ss, Ms, qs) {
        const Ps = Ms >>> 1 !== 1;
        return (Ps ? qs >= 2 : 2 === Ms) ? -(ss >>> 12 & 15) / 16 : Ps ? (ss >>> 24 & 15) / 16 : 0
      }(Ps, as, Ys), Bs
    }

    function Xs(ss) {
      const Ms = Math.max(...Fs(ss[0]));
      return 1 === Ms ? "1" : Ms <= 4 ? "2-4" : Ms <= 16 ? "5-16" : "17-64"
    }
    const ds = 16;

    function os(ss) {
      let Ms = 2166136261;
      for (let qs = 0; qs < ss.length; qs++) Ms = Math.imul(Ms ^ ss[qs], 16777619);
      return Ms >>> 0
    }

    function Bs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Ps = Math.max(0, Ms - qs),
        as = Math.min(ss.length, Ms + qs),
        Ys = [];
      for (let bs = Ps; bs < as; bs++) {
        const qs = ss[bs].toString(16).padStart(2, "0");
        Ys.push(bs === Ms ? `[${qs}]` : qs)
      }
      return Ys.join(" ")
    }
    var Os = qs(6354);
    class is {
      constructor(ss, Ms) {
        this.print = ss, this.now = Ms, this.shown = 0, this.fb = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.uz = [], this.dropped = 0
      }
      line(ss) {
        const Ms = this.now();
        if (Ms - this.second >= 1e3 && (this.second = Ms, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.fb++, void this.store(ss);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ss} (the last line here: the rest go to bloxdDebug.save())` : ss)
      }
      keep(ss) {
        this.sections++, this.store(ss)
      }
      store(ss) {
        this.uz.push(`${new Date(Date.now()).toISOString()} ${ss}`), this.uz.length > 2e4 && (this.uz.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.fb} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.uz].join("\n")
      }
    }
    let Ds = null;

    function ts() {
      if (null === Ds) {
        const ss = new is((ss => {
          (0, Ys.k)("render", ss)
        }), (() => performance.now()));
        (0, Ys.h)("render", (() => ss.dump())), Ds = ss
      }
      return Ds
    }

    function Gs(ss) {
      ts().line(ss)
    }

    function Zs(ss) {
      ts().keep(ss)
    }

    function Us(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ss.length <= Ms ? ss : `${ss.slice(0,Ms)}... (${ss.length-Ms} more characters)`
    }

    function Qs(ss, Ms, qs, Ps, as, Ys) {
      const bs = Os.N.pendingCheck;
      if (null === bs) return;
      const gs = "undefined" !== typeof WebGL2RenderingContext && ss instanceof WebGL2RenderingContext,
        vs = {
          gl: ss,
          program: qs,
          call: Ps,
          GJ: as,
          instances: Ys,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (bs.draws.push(vs), gs) try {
        const Ps = function(ss) {
          const Ms = [],
            qs = new Map,
            Ps = Math.min(16, ss.getParameter(Os.j.MAX_VERTEX_ATTRIBS));
          for (let as = 0; as < Ps; as++) {
            if (!ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Ps = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Ys = ss.getVertexAttribOffset(as, Os.j.VERTEX_ATTRIB_ARRAY_POINTER),
              bs = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              gs = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_SIZE),
              vs = ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_TYPE),
              Fs = "VERTEX_ATTRIB_ARRAY_INTEGER" in ss && ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              zs = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ss ? ss.getVertexAttrib(as, Os.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            qs.set(as, {
              buffer: Ps,
              offset: Ys,
              stride: bs
            }), Ms.push(`@${as} buf#${(0,Os.P)(Ps)} +${Ys} stride ${bs} ${gs}x0x${vs.toString(16)}${Fs?" int":""} div ${zs}`)
          }
          return {
            lines: Ms,
            byLocation: qs
          }
        }(ss);
        if (vs.attributes = Ps.lines, "inst" === qs.terrain) {
          const {
            group: as,
            chunk: gs
          } = function(ss, Ms, qs) {
            const Ps = Ms.get(Os.b),
              as = ss.getVertexAttrib(Os.b, Os.j.CURRENT_VERTEX_ATTRIB),
              Ys = Ps ? `+${Ps.offset}` : as ? Array.from(as).slice(0, 3).join(",") : "?";
            let bs = qs.groups.get(Ys);
            return void 0 === bs && (bs = qs.groups.size, qs.groups.set(Ys, bs)), {
              group: bs,
              chunk: Ys
            }
          }(ss, Ps.byLocation, bs);
          vs.group = as, vs.chunk = gs;
          for (const ss of [Os.H, Os.p]) {
            var Fs;
            const Ms = null === (Fs = Ps.byLocation.get(ss)) || void 0 === Fs ? void 0 : Fs.buffer;
            Ms && vs.pages.push({
              kind: "buf",
              buffer: Ms
            })
          }! function(ss, Ms, qs, Ps, as, Ys, bs) {
            const gs = Ps.get(Os.H),
              vs = bs.parts.get(Ys);
            if (void 0 === vs && bs.parts.size >= Os.s) return;
            const Fs = Math.min(as, Os.z, Os.u - (null !== vs && void 0 !== vs ? vs : 0));
            if (null === gs || void 0 === gs || !gs.buffer || Fs <= 0) return;
            const zs = Ws(ss, Ms, qs);
            if (!zs) return;
            const Xs = gs.stride || 12,
              ds = Hs(ss, gs.buffer, gs.offset, (Fs - 1) * Xs + 12),
              os = new DataView(ds.buffer),
              Bs = function(ss, Ms) {
                const qs = function(ss) {
                    const Ms = Is.get(ss);
                    if (void 0 !== Ms && (null === Ms || ss.isProgram(Ms))) return Ms;
                    Os.N.inProbe = !0;
                    let qs = null;
                    try {
                      qs = Es(ss, Ks, ns, "fed", "the record feed")
                    } finally {
                      Os.N.inProbe = !1
                    }
                    return Is.set(ss, qs), qs
                  }(ss),
                  Ps = qs ? ps(ss, qs, Ms, (() => {
                    ss.drawArraysInstanced(Os.j.POINTS, 0, 1, Ms)
                  }), "decode probe input (the record feed)") : null;
                return Ps ? new Uint32Array(Ps.buffer) : null
              }(ss, Fs);
            Bs || bs.fed.failed++;
            const is = ps(ss, zs, 4 * Fs, (() => {
              ss.drawArraysInstanced(Os.j.POINTS, 0, 4, Fs)
            }));
            if (!is) return;
            bs.parts.set(Ys, (null !== vs && void 0 !== vs ? vs : 0) + Fs);
            for (let Os = 0; Os < Fs; Os++) {
              const ss = Os * Xs,
                Ms = [os.getUint32(ss, !0), os.getUint32(ss + 4, !0), os.getUint32(ss + 8, !0)],
                qs = Bs ? [Bs[3 * Os], Bs[3 * Os + 1], Bs[3 * Os + 2]] : Ms;
              Bs && (bs.fed.records++, qs.some(((ss, qs) => ss !== Ms[qs])) && (bs.fed.differing++, bs.fed.first.length < 8 && bs.fed.first.push(`part ${Ys} instance ${Os}: fed ${qs.map(ls).join(" ")} buffer ${Ms.map(ls).join(" ")}`)));
              for (let Ps = 0; Ps < 4; Ps++) {
                const ss = 3 * (4 * Os + Ps);
                bs.vertices.push({
                  record: qs,
                  slot: Ps,
                  group: Ys,
                  gpu: [is[ss], is[ss + 1], is[ss + 2]]
                })
              }
            }
          }(ss, Ms, qs, Ps.byLocation, Ys, as, bs)
        } else {
          const Ps = ks(ss, Ms, 16),
            Ys = ks(ss, Ms, 8);
          for (const ss of [Ps, Ys]) ss && vs.pages.push({
            kind: "tex",
            texture: ss
          });
          Ps && function(ss, Ms, qs, Ps, as, Ys) {
            if (Ys.parts.size >= Os.s) return;
            const bs = Ws(ss, Ms, qs);
            if (!bs) return;
            let gs = 6 * Os.u;
            const vs = [];
            for (const [os, Bs] of as) {
              const ss = Math.min(Bs, gs, Math.max(6, 6 * Math.floor(Os.u / as.length)));
              ss > 0 && (vs.push([os, ss]), gs -= ss)
            }
            const Fs = vs.reduce(((ss, Ms) => {
                let [, qs] = Ms;
                return ss + qs
              }), 0),
              zs = ps(ss, bs, Fs, (() => {
                for (const [Ms, qs] of vs) ss.drawArrays(Os.j.POINTS, Ms, qs)
              }));
            if (!zs) return;
            let Xs = 0;
            for (const [os, Bs] of vs) {
              const Ms = Math.floor(os / 6),
                qs = Math.floor((os + Bs - 1) / 6) - Ms + 1,
                as = xs(ss, Ps, Os.h, Ms, qs);
              for (let ss = os; ss < os + Bs; ss++, Xs++) {
                var ds;
                const qs = 4 * (Math.floor(ss / 6) - Ms),
                  Ps = [as[qs], as[qs + 1], as[qs + 2]];
                Ys.parts.set(as[qs + 3], (null !== (ds = Ys.parts.get(as[qs + 3])) && void 0 !== ds ? ds : 0) + (ss % 6 === 0 ? 1 : 0)), Ys.vertices.push({
                  record: Ps,
                  slot: Os.e[ss % 6],
                  group: as[qs + 3],
                  gpu: [zs[3 * Xs], zs[3 * Xs + 1], zs[3 * Xs + 2]]
                })
              }
            }
          }(ss, Ms, qs, Ps, as, bs)
        }
      } catch (zs) {
        Gs(`decode probe failed on program ${(0,Os.V)(qs)}: ${String(zs)}`)
      }
    }

    function Ws(ss, Ms, qs) {
      if (void 0 !== qs.probe) return qs.probe && cs(ss, Ms, qs.probe), qs.probe;
      qs.probe = null, Os.N.inProbe = !0;
      try {
        qs.probe = function(ss, Ms) {
          return Es(ss, (0, Os.T)(Ms.vertex), Ms.fragment, Os.w, `program ${(0,Os.V)(Ms)}'s twin`)
        }(ss, qs)
      } finally {
        Os.N.inProbe = !1
      }
      return qs.probe && cs(ss, Ms, qs.probe), qs.probe
    }

    function Es(ss, Ms, qs, Ps, as) {
      const Ys = [ss.createShader(Os.j.VERTEX_SHADER), ss.createShader(Os.j.FRAGMENT_SHADER)],
        bs = ss.createProgram();
      if (!bs || !Ys[0] || !Ys[1]) return null;
      ss.shaderSource(Ys[0], Ms), ss.shaderSource(Ys[1], qs);
      for (const vs of Ys) ss.compileShader(vs), ss.attachShader(bs, vs);
      ss.transformFeedbackVaryings(bs, [Ps], Os.j.INTERLEAVED_ATTRIBS), ss.linkProgram(bs);
      for (const vs of Ys) ss.deleteShader(vs);
      var gs;
      return ss.getProgramParameter(bs, Os.j.LINK_STATUS) ? bs : (Gs(`decode probe: ${as} failed to link: ${Us(null!==(gs=ss.getProgramInfoLog(bs))&&void 0!==gs?gs:"",300)}`), ss.deleteProgram(bs), null)
    }

    function cs(ss, Ms, qs) {
      const Ps = ss.getProgramParameter(Ms, Os.j.ACTIVE_UNIFORM_BLOCKS);
      for (let gs = 0; gs < Ps; gs++) {
        const Ps = ss.getActiveUniformBlockName(Ms, gs),
          as = null === Ps ? Os.j.INVALID_INDEX : ss.getUniformBlockIndex(qs, Ps);
        as !== Os.j.INVALID_INDEX && ss.uniformBlockBinding(qs, as, ss.getActiveUniformBlockParameter(Ms, gs, Os.j.UNIFORM_BLOCK_BINDING))
      }
      const as = ss.getParameter(Os.j.CURRENT_PROGRAM);
      ss.useProgram(qs);
      const Ys = ss.getProgramParameter(Ms, Os.j.ACTIVE_UNIFORMS),
        bs = ss.getActiveUniforms(Ms, [...Array(Ys).keys()], Os.j.UNIFORM_BLOCK_INDEX);
      for (let gs = 0; gs < Ys; gs++) {
        const Ps = ss.getActiveUniform(Ms, gs);
        if (!Ps || -1 !== bs[gs]) continue;
        const as = Ps.name.replace(/\[0\]$/, "");
        for (let Ys = 0; Ys < Ps.size; Ys++) {
          const bs = Ps.size > 1 ? `${as}[${Ys}]` : Ps.name,
            gs = ss.getUniformLocation(Ms, bs),
            vs = ss.getUniformLocation(qs, bs);
          gs && vs && Ss(ss, vs, Ps.type, ss.getUniform(Ms, gs))
        }
      }
      ss.useProgram(as)
    }

    function Ss(ss, Ms, qs, Ps) {
      const as = ArrayBuffer.isView(Ps) ? Array.from(Ps) : [Number(Ps)];
      switch (qs) {
        case Os.j.FLOAT:
          return void ss.uniform1f(Ms, as[0]);
        case Os.j.FLOAT_VEC2:
          return void ss.uniform2fv(Ms, as);
        case Os.j.FLOAT_VEC3:
          return void ss.uniform3fv(Ms, as);
        case Os.j.FLOAT_VEC4:
          return void ss.uniform4fv(Ms, as);
        case Os.j.FLOAT_MAT3:
          return void ss.uniformMatrix3fv(Ms, !1, as);
        case Os.j.FLOAT_MAT4:
          return void ss.uniformMatrix4fv(Ms, !1, as);
        case Os.j.UNSIGNED_INT:
          return void ss.uniform1ui(Ms, as[0]);
        case Os.j.UNSIGNED_INT_VEC2:
          return void ss.uniform2uiv(Ms, as);
        case Os.j.UNSIGNED_INT_VEC3:
          return void ss.uniform3uiv(Ms, as);
        case Os.j.UNSIGNED_INT_VEC4:
          return void ss.uniform4uiv(Ms, as);
        case Os.j.INT_VEC2:
          return void ss.uniform2iv(Ms, as);
        case Os.j.INT_VEC3:
          return void ss.uniform3iv(Ms, as);
        case Os.j.INT_VEC4:
          return void ss.uniform4iv(Ms, as);
        default:
          ss.uniform1i(Ms, as[0])
      }
    }

    function ps(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Ys = ss.getParameter(Os.j.CURRENT_PROGRAM),
        bs = ss.getParameter(Os.j.TRANSFORM_FEEDBACK_BINDING),
        gs = ss.getParameter(Os.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        vs = ss.getParameter(Os.j.COPY_READ_BUFFER_BINDING),
        Fs = ss.isEnabled(Os.j.RASTERIZER_DISCARD),
        zs = ss.createTransformFeedback(),
        Xs = ss.createBuffer();
      Os.N.inProbe = !0;
      try {
        const Ys = ss.getError();
        Ys !== Os.j.NO_ERROR && Gs(`GL error 0x${Ys.toString(16)} pending before the decode probe (the renderer's)`), ss.useProgram(Ms), ss.bindTransformFeedback(Os.j.TRANSFORM_FEEDBACK, zs), ss.bindBuffer(Os.j.TRANSFORM_FEEDBACK_BUFFER, Xs), ss.bufferData(Os.j.TRANSFORM_FEEDBACK_BUFFER, 12 * qs, Os.j.STREAM_READ), ss.bindBufferBase(Os.j.TRANSFORM_FEEDBACK_BUFFER, 0, Xs), ss.enable(Os.j.RASTERIZER_DISCARD), ss.beginTransformFeedback(Os.j.POINTS), Ps(), ss.endTransformFeedback(), ss.bindBufferBase(Os.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const bs = ss.getError();
        if (bs !== Os.j.NO_ERROR) return Gs(`${as}: GL error 0x${bs.toString(16)} on the feedback draw`), null;
        const gs = new Float32Array(3 * qs);
        return ss.bindBuffer(Os.j.COPY_READ_BUFFER, Xs), ss.getBufferSubData(Os.j.COPY_READ_BUFFER, 0, gs), gs
      } finally {
        Fs || ss.disable(Os.j.RASTERIZER_DISCARD), ss.bindTransformFeedback(Os.j.TRANSFORM_FEEDBACK, bs), ss.bindBuffer(Os.j.TRANSFORM_FEEDBACK_BUFFER, gs), ss.bindBuffer(Os.j.COPY_READ_BUFFER, vs), ss.deleteTransformFeedback(zs), ss.deleteBuffer(Xs), ss.useProgram(Ys), Os.N.inProbe = !1
      }
    }

    function Hs(ss, Ms, qs, Ps) {
      const as = ss.getParameter(Os.j.COPY_READ_BUFFER_BINDING),
        Ys = new Uint8Array(Ps);
      return ss.bindBuffer(Os.j.COPY_READ_BUFFER, Ms), ss.getBufferSubData(Os.j.COPY_READ_BUFFER, qs, Ys), ss.bindBuffer(Os.j.COPY_READ_BUFFER, as), Ys
    }
    const Ks = `#version 300 es\nlayout(location = ${Os.H}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      ns = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Is = new WeakMap;

    function ks(ss, Ms, qs) {
      const Ps = ss.getProgramParameter(Ms, Os.j.ACTIVE_UNIFORMS),
        as = ss.getParameter(Os.j.ACTIVE_TEXTURE);
      try {
        for (let as = 0; as < Ps; as++) {
          const Ps = ss.getActiveUniform(Ms, as);
          if ((null === Ps || void 0 === Ps ? void 0 : Ps.type) !== Os.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const Ys = ss.getUniformLocation(Ms, Ps.name),
            bs = Ys ? ss.getUniform(Ms, Ys) : -1;
          if (bs < 0) continue;
          ss.activeTexture(Os.j.TEXTURE0 + bs);
          const gs = ss.getParameter(Os.j.TEXTURE_BINDING_2D);
          if (gs && Os.K.get(gs) === qs) return gs
        }
        return null
      } finally {
        ss.activeTexture(as)
      }
    }

    function xs(ss, Ms, qs, Ps, as) {
      const Ys = new Uint32Array(4 * as),
        bs = ss.getParameter(Os.j.READ_FRAMEBUFFER_BINDING),
        gs = ss.createFramebuffer();
      ss.bindFramebuffer(Os.j.READ_FRAMEBUFFER, gs), ss.framebufferTexture2D(Os.j.READ_FRAMEBUFFER, Os.j.COLOR_ATTACHMENT0, Os.j.TEXTURE_2D, Ms, 0);
      try {
        let Ms = 0;
        for (; Ms < as;) {
          const bs = Ps + Ms,
            gs = bs % qs,
            vs = Math.min(as - Ms, qs - gs);
          ss.readPixels(gs, Math.floor(bs / qs), vs, 1, Os.j.RGBA_INTEGER, Os.j.UNSIGNED_INT, Ys.subarray(4 * Ms, 4 * (Ms + vs))), Ms += vs
        }
      } finally {
        ss.bindFramebuffer(Os.j.READ_FRAMEBUFFER, bs), ss.deleteFramebuffer(gs)
      }
      return Ys
    }

    function Ls(ss, Ms, qs) {
      let Ps = 0,
        as = 0;
      for (let vs = 0; vs < Ms.bytes.length; vs += Os.n) {
        Ps++;
        const ss = Math.min(vs + Os.n, Ms.bytes.length);
        os(Ms.bytes.subarray(vs, ss)) !== os(qs.subarray(vs, ss)) && as++
      }
      const Ys = `${ss} ${Ms.bytes.length} B cpu ${os(Ms.bytes).toString(16)} gpu ${os(qs).toString(16)}, ${as}/${Ps} blocks differ${Ms.missed?`, ${Ms.missed} GPU-side writes uncopied`:""}`;
      if (0 === as) return Ys;
      const {
        count: bs,
        offsets: gs
      } = function(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Ps = Math.min(ss.length, Ms.length);
        let as = Math.abs(ss.length - Ms.length);
        const Ys = [];
        for (let bs = 0; bs < Ps; bs++) ss[bs] !== Ms[bs] && (as++, Ys.length < qs && Ys.push(bs));
        return {
          count: as,
          offsets: Ys
        }
      }(Ms.bytes, qs);
      return Zs([`${Ys}: ${bs} bytes differ`, ...gs.map((ss => `  +${ss}: cpu ${Bs(Ms.bytes,ss)} | gpu ${Bs(qs,ss)}`))].join("\n")), `${Ys}: ${bs} bytes differ, first at ${gs.join(", ")} (context in the saved file)`
    }

    function Ts(ss) {
      if (0 === ss.vertices.length) return void Gs(`decode probe (${ss.reason}): no terrain draw probed (${ss.draws.length} seen)`);
      const Ms = function(ss) {
          const Ms = new Map;
          for (const Ps of ss) {
            const ss = Ms.get(Ps.group);
            ss ? ss.push(Ps) : Ms.set(Ps.group, [Ps])
          }
          const qs = {
            vertices: ss.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Ps, as] of Ms) {
            const ss = new Map,
              Ms = as.map((Ms => {
                const qs = zs(Ms.record, Ms.slot),
                  Ps = [Ms.gpu[0] - qs[0], Ms.gpu[1] - qs[1], Ms.gpu[2] - qs[2]],
                  as = Ps.map((ss => Math.round(64 * ss))).join(","),
                  Ys = ss.get(as);
                return Ys ? Ys.count++ : ss.set(as, {
                  count: 1,
                  offset: Ps
                }), qs
              }));
            let Ys = [0, 0, 0],
              bs = 0;
            for (const qs of ss.values()) qs.count > bs && (bs = qs.count, Ys = qs.offset);
            qs.translations.set(Ps, Ys), as.forEach(((ss, Ps) => {
              var as;
              const bs = [Ms[Ps][0] + Ys[0], Ms[Ps][1] + Ys[1], Ms[Ps][2] + Ys[2]];
              if (bs.every(((Ms, qs) => {
                  return Ps = ss.gpu[qs], as = Ms, Math.abs(Ps - as) <= Math.max(.001, 1e-6 * Math.abs(as));
                  var Ps, as
                }))) return;
              qs.mismatches++, qs.byDirection[gs(ss.record[2])]++, qs.byDiagonal[vs(ss.record[2])]++;
              const Fs = Xs(ss.record);
              qs.byBand[Fs] = (null !== (as = qs.byBand[Fs]) && void 0 !== as ? as : 0) + 1, qs.first.length < ds && qs.first.push({
                ...ss,
                expected: bs
              })
            }))
          }
          return qs
        }(ss.vertices),
        qs = Ms.byDirection.map(((ss, Ms) => ss ? `${bs[Ms]} ${ss}` : "")).filter(Boolean).join(" "),
        Ps = Object.entries(Ms.byBand).map((ss => {
          let [Ms, qs] = ss;
          return `${Ms}: ${qs}`
        })).join(" ");
      if (Gs(`decode probe (${ss.reason}): ${Ms.mismatches}/${Ms.vertices} vertices differ from the CPU decode over ${ss.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Ms.mismatches ? ` by direction [${qs}] diagonal [0: ${Ms.byDiagonal[0]} 1: ${Ms.byDiagonal[1]}] extent [${Ps}]` : "")), ss.fed.records > 0 || ss.fed.failed > 0) {
        Gs(`decode probe input: ${ss.fed.differing}/${ss.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ss.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ss.fed.failed ? `; the feed failed on ${ss.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Ms of ss.fed.first) Gs(`  ${Ms}`)
      }
      for (const as of Ms.first) {
        const [ss, Ms, qs] = as.record;
        Gs(`  mismatch part ${as.group} r0 ${ss.toString(16)} r1 ${Ms.toString(16)} r2 ${qs.toString(16)} slot ${as.slot} (${bs[gs(qs)]}): expected ${as.expected.map(As).join(",")} gpu ${as.gpu.map(As).join(",")}`)
      }
      Zs(`decode probe translations: ${[...Ms.translations].map((ss=>{let[Ms,qs]=ss;return`${Ms}: ${qs.map(As).join(",")}`})).join("; ")}`)
    }

    function ls(ss) {
      return ss.toString(16)
    }

    function As(ss) {
      return Number.isInteger(ss) ? String(ss) : ss.toFixed(3)
    }

    function fs(ss) {
      return null !== Os.N.pendingCheck ? Promise.resolve() : new Promise((Ms => {
        let qs = !1;
        const Ps = {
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
        Os.N.pendingCheck = Ps;
        const as = () => {
            Os.N.pendingCheck = null;
            try {
              ! function(ss) {
                Gs(`draw ranges (${ss.reason}): ${ss.terrainDraws} terrain draws in the frame, the first ${ss.draws.length} here`);
                for (const Ms of ss.draws) {
                  const ss = Ms.GJ.slice(0, 8).map((ss => {
                      let [Ms, qs] = ss;
                      return `${Ms}+${qs}`
                    })).join(" "),
                    qs = Ms.GJ.length > 8 ? ` (+${Ms.GJ.length-8} ranges)` : "";
                  Gs(`  ${(0,Os.V)(Ms.program)} ${Ms.program.terrain} ${Ms.call} ${ss}${qs} x${Ms.instances}${Ms.group>=0?` part ${Ms.group} chunk ${Ms.chunk}`:""} | ${Ms.attributes.join(" | ")}`)
                }
              }(Ps), Ts(Ps);
              Ps.draws.some((ss => "undefined" !== typeof WebGL2RenderingContext && ss.gl instanceof WebGL2RenderingContext)) || 0 === Ps.draws.length ? function(ss) {
                const Ms = [],
                  qs = new Map;
                for (const Ps of ss)
                  if ("undefined" !== typeof WebGL2RenderingContext && Ps.gl instanceof WebGL2RenderingContext)
                    for (const ss of Ps.pages) qs.set("buf" === ss.kind ? ss.buffer : ss.texture, {
                      page: ss,
                      gl: Ps.gl
                    });
                for (const [Ps, {
                    page: as,
                    gl: Ys
                  }] of qs) {
                  const ss = Os.X.get(Ps);
                  if (!ss) {
                    Ms.push(`${as.kind}#${(0,Os.P)(Ps)}: no CPU copy (${Os.N.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === as.kind) {
                    Ms.push(Ls(`buf#${ss.id}`, ss, Hs(Ys, as.buffer, 0, ss.bytes.length)));
                    continue
                  }
                  const qs = xs(Ys, as.texture, ss.width, 0, ss.width * ss.height),
                    bs = 16 === ss.texelBytes ? new Uint8Array(qs.buffer) : new Uint8Array(new Uint16Array(qs).buffer);
                  Ms.push(Ls(`tex#${ss.id} (${16===ss.texelBytes?"records":"light"})`, ss, bs))
                }
                for (const Ps of Ms) Gs(`page readback ${Ps}`)
              }(Ps.draws) : Gs("page readback: none on WebGL1 (no buffer readback)")
            } catch (ss) {
              Gs(`check failed: ${String(ss)}`)
            }
            Ms()
          },
          Ys = () => {
            if (Ps.draws.length > 0 && !qs) return qs = !0, void setTimeout(as, 0);
            qs || requestAnimationFrame(Ys)
          };
        requestAnimationFrame(Ys), setTimeout((() => {
          qs || (qs = !0, as())
        }), 5e3)
      }))
    }
    var Rs = qs(6361);
    let ys = !1;
    const Cs = new WeakMap,
      es = new WeakMap,
      hs = new WeakMap,
      Ns = {
        gl: 0,
        lost: 0
      };
    let us = {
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
      Vs = {
        buffer: 0,
        texture: 0
      },
      ws = 0;

    function rs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return new Uint8Array(ss, Ms, qs || void 0);
      if (!ArrayBuffer.isView(ss)) return null;
      const Ps = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        as = ss.byteOffset + Ms * Ps,
        Ys = qs ? qs * Ps : ss.byteLength - Ms * Ps;
      return new Uint8Array(ss.buffer, as, Math.max(0, Ys))
    }

    function ms(ss, Ms) {
      const qs = function(ss) {
        switch (ss) {
          case Os.j.ARRAY_BUFFER:
            return Os.j.ARRAY_BUFFER_BINDING;
          case Os.j.ELEMENT_ARRAY_BUFFER:
            return Os.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case Os.j.COPY_READ_BUFFER:
            return Os.j.COPY_READ_BUFFER_BINDING;
          case Os.j.COPY_WRITE_BUFFER:
            return Os.j.COPY_WRITE_BUFFER_BINDING;
          case Os.j.UNIFORM_BUFFER:
            return Os.j.UNIFORM_BUFFER_BINDING;
          case Os.j.PIXEL_UNPACK_BUFFER:
            return Os.j.PIXEL_UNPACK_BUFFER_BINDING;
          case Os.j.TRANSFORM_FEEDBACK_BUFFER:
            return Os.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Ms);
      return qs ? ss.getParameter(qs) : null
    }

    function sM(ss) {
      const Ms = Os.X.get(ss);
      Ms && (Os.N.shadowBytes -= Ms.bytes.length, Os.X.delete(ss))
    }

    function MM(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      sM(ss), Os.N.shadowBytes + Ms > Os.J ? Os.N.uncopied++ : (Os.N.shadowBytes += Ms, Os.X.set(ss, {
        id: (0, Os.P)(ss),
        bytes: new Uint8Array(Ms),
        width: qs,
        height: Ps,
        texelBytes: as,
        missed: 0
      }))
    }

    function qM(ss, Ms) {
      for (const qs of ["deleteBuffer", "deleteTexture"])(0, Rs.l)(ss, qs, (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return qs[0] && sM(qs[0]), (0, Rs.j)(ss, this, qs)
      }));
      (0, Rs.l)(ss, "shaderSource", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return qs[0] && "string" === typeof qs[1] && Cs.set(qs[0], qs[1]), (0, Rs.j)(ss, this, qs)
      })), (0, Rs.l)(ss, "attachShader", (ss => function() {
        for (var Ms, qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
        const Ys = Ps[0],
          bs = null !== (Ms = es.get(Ys)) && void 0 !== Ms ? Ms : [];
        return bs.push(Ps[1]), es.set(Ys, bs), (0, Rs.j)(ss, this, Ps)
      })), (0, Rs.l)(ss, "linkProgram", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = (0, Rs.j)(ss, this, qs);
        return Os.N.inProbe || function(ss, Ms) {
          var qs, Ps, as;
          "undefined" !== typeof HTMLCanvasElement && ss.canvas instanceof HTMLCanvasElement && function(ss) {
            if (vM.has(ss)) return;
            vM.add(ss);
            for (const Ms of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ss.addEventListener(Ms, (ss => {
              Ns.lost < Rs.d && (Ns.lost++, Gs(`${Ms}${"statusMessage"in ss?`: ${String(ss.statusMessage)}`:""}`))
            }))
          }(ss.canvas);
          Os.N.context ??= ss;
          const Ys = null !== (qs = es.get(Ms)) && void 0 !== qs ? qs : [];
          let bs = "",
            gs = "";
          for (const zs of Ys) {
            var vs;
            const ss = null !== (vs = Cs.get(zs)) && void 0 !== vs ? vs : "";
            /\bgl_Position\b/.test(ss) ? bs = ss : gs = ss
          }
          const Fs = {
            id: (0, Os.P)(Ms),
            name: null !== (Ps = null === (as = Os.D.exec(bs)) || void 0 === as ? void 0 : as[1]) && void 0 !== Ps ? Ps : null,
            gl: ss,
            vertex: bs,
            fragment: gs,
            terrain: aM(bs),
            checked: !1,
            firstDraw: !1
          };
          if (hs.set(Ms, Fs), Os.Q.push([Ms, Fs]), null !== Fs.terrain) {
            const Ms = Ys.map((Ms => {
              var qs;
              return null !== (qs = ss.getShaderInfoLog(Ms)) && void 0 !== qs ? qs : ""
            })).filter((ss => "" !== ss.trim()));
            Ms.length > 0 && Zs(`program ${(0,Os.V)(Fs)} (${Fs.terrain}) shader logs:\n${Us(Ms.join("\n"))}`)
          }
        }(this, qs[0]), as
      })), (0, Rs.l)(ss, "bufferData", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = (0, Rs.j)(ss, this, qs);
        if (!Os.N.inProbe) {
          const ss = ms(this, qs[0]);
          if (ss) {
            var Ys, bs, gs;
            const Ms = "number" === typeof qs[1] ? null : rs(qs[1], null !== (Ys = qs[3]) && void 0 !== Ys ? Ys : 0, null !== (bs = qs[4]) && void 0 !== bs ? bs : 0);
            var vs;
            if (MM(ss, "number" === typeof qs[1] ? qs[1] : null !== (gs = null === Ms || void 0 === Ms ? void 0 : Ms.length) && void 0 !== gs ? gs : 0), Ms) null === (vs = Os.X.get(ss)) || void 0 === vs || vs.bytes.set(Ms)
          }
        }
        return as
      })), (0, Rs.l)(ss, "bufferSubData", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = (0, Rs.j)(ss, this, qs);
        if (!Os.N.inProbe) {
          var Ys, bs;
          const ss = ms(this, qs[0]),
            Ms = ss ? Os.X.get(ss) : void 0,
            Ps = rs(qs[2], null !== (Ys = qs[3]) && void 0 !== Ys ? Ys : 0, null !== (bs = qs[4]) && void 0 !== bs ? bs : 0);
          if (Ms && Ps) {
            const ss = qs[1];
            Ms.bytes.set(Ps.subarray(0, Math.max(0, Ms.bytes.length - ss)), ss), PM("buffer", Ms, ss, Ps.length)
          }
        }
        return as
      })), Ms && ((0, Rs.l)(ss, "copyBufferSubData", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = (0, Rs.j)(ss, this, qs);
        if (!Os.N.inProbe) {
          const [ss, Ms, Ps, as, Ys] = qs, bs = ms(this, ss), gs = ms(this, Ms), vs = bs ? Os.X.get(bs) : void 0, Fs = gs ? Os.X.get(gs) : void 0;
          Fs && (vs ? Fs.bytes.set(vs.bytes.slice(Ps, Ps + Ys), as) : Fs.missed++)
        }
        return as
      })), (0, Rs.l)(ss, "texStorage2D", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = (0, Rs.j)(ss, this, qs),
          [, , Ys, bs, gs] = qs;
        if (!Os.N.inProbe && (Ys === Os.j.RGBA32UI || Ys === Os.j.RGBA16UI)) {
          const ss = this.getParameter(Os.j.TEXTURE_BINDING_2D),
            Ms = Ys === Os.j.RGBA32UI ? 16 : 8;
          ss && (Os.K.set(ss, Ms), MM(ss, bs * gs * Ms, bs, gs, Ms))
        }
        return as
      })), (0, Rs.l)(ss, "texSubImage2D", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = (0, Rs.j)(ss, this, qs);
        return !Os.N.inProbe && qs.length >= 9 && qs[0] === Os.j.TEXTURE_2D && 0 === qs[1] && function(ss, Ms) {
          var qs;
          const Ps = ss.getParameter(Os.j.TEXTURE_BINDING_2D),
            as = Ps ? Os.X.get(Ps) : void 0;
          if (!as) return;
          const [, , Ys, bs, gs, vs] = Ms;
          let Fs = rs(Ms[8], null !== (qs = Ms[9]) && void 0 !== qs ? qs : 0);
          if (null === Fs && "number" === typeof Ms[8]) {
            const qs = ms(ss, Os.j.PIXEL_UNPACK_BUFFER),
              Ps = qs ? Os.X.get(qs) : void 0;
            Fs = Ps ? Ps.bytes.subarray(Ms[8]) : null
          }
          if (null === Fs) return void as.missed++;
          const zs = ss.getParameter(Os.j.UNPACK_ROW_LENGTH) || gs,
            Xs = ss.getParameter(Os.j.UNPACK_SKIP_ROWS),
            ds = ss.getParameter(Os.j.UNPACK_SKIP_PIXELS),
            os = as.texelBytes;
          for (let Bs = 0; Bs < vs; Bs++) {
            const ss = ((Xs + Bs) * zs + ds) * os,
              Ms = ((bs + Bs) * as.width + Ys) * os;
            as.bytes.set(Fs.subarray(ss, ss + gs * os), Ms)
          }
          PM("texture", as, (bs * as.width + Ys) * os, gs * vs * os)
        }(this, qs), as
      })), (0, Rs.l)(ss, "copyTexSubImage2D", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = qs[0] === Os.j.TEXTURE_2D ? this.getParameter(Os.j.TEXTURE_BINDING_2D) : null,
          Ys = as ? Os.X.get(as) : void 0;
        return Ys && Ys.missed++, (0, Rs.j)(ss, this, qs)
      })));
      for (const qs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Rs.l)(ss, qs, (ss => function() {
        for (var Ms = arguments.length, Ps = new Array(Ms), as = 0; as < Ms; as++) Ps[as] = arguments[as];
        const Ys = (0, Rs.j)(ss, this, Ps);
        return Os.N.inProbe || bM(this, qs, Ps), Ys
      }));
      (0, Rs.l)(ss, "getExtension", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        const as = (0, Rs.j)(ss, this, qs);
        return as && "object" === typeof as && function(ss, Ms, qs) {
          const Ps = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Ms in Ps) || qs.bloxdRenderDebug) return;
          qs.bloxdRenderDebug = !0;
          for (const as of Ps[Ms]) {
            const Ms = qs[as];
            "function" === typeof Ms && (qs[as] = function() {
              for (var Ps = arguments.length, Ys = new Array(Ps), bs = 0; bs < Ps; bs++) Ys[bs] = arguments[bs];
              const gs = (0, Rs.j)(Ms, qs, Ys);
              return Os.N.inProbe || bM(ss, as, Ys), gs
            })
          }
        }(this, qs[0], as), as
      }))
    }

    function PM(ss, Ms, qs, Ps) {
      Vs[ss] += Ps, ws < 32 && Ms.bytes.length >= 1 << 20 && (ws++, Zs(`upload ${ss} #${Ms.id} +${qs} ${Ps} B`))
    }

    function aM(ss) {
      if (!ss.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ss) || /in uvec3 _p2vs_location0\b/.test(ss) ? "inst" : "tex"
    }

    function YM(ss, Ms, qs) {
      var Ps;
      if (qs.checked) return;
      qs.checked = !0;
      const as = ss.getProgramParameter(Ms, Os.j.LINK_STATUS),
        Ys = (null !== (Ps = ss.getProgramInfoLog(Ms)) && void 0 !== Ps ? Ps : "").trim();
      var bs;
      null === qs.terrain && as || (Gs(`program ${(0,Os.V)(qs)} ${null!==(bs=qs.terrain)&&void 0!==bs?bs:"other"} link ${as?"ok":"FAILED"}${Ys?`: ${Us(Ys,300)}`:""}`), Ys && Zs(`program ${(0,Os.V)(qs)} link log:\n${Us(Ys)}`))
    }

    function bM(ss, Ms, qs) {
      var Ps;
      const as = ss.getParameter(Os.j.CURRENT_PROGRAM),
        Ys = as ? hs.get(as) : void 0;
      if (!as || !Ys) return;
      const bs = null !== (Ps = Ys.terrain) && void 0 !== Ps ? Ps : "other",
        {
          GJ: gs,
          instances: vs
        } = function(ss, Ms) {
          switch (ss) {
            case "drawArrays":
              return {
                GJ: [
                  [Ms[1], Ms[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                GJ: [
                  [Ms[1], Ms[2]]
                ], instances: Ms[3]
              };
            case "drawElements":
              return {
                GJ: [
                  [0, Ms[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                GJ: [
                  [0, Ms[1]]
                ], instances: Ms[4]
              };
            case "multiDrawArraysWEBGL": {
              const ss = Ms[1],
                qs = Ms[3],
                Ps = Ms[2],
                as = Ms[4],
                Ys = [];
              for (let bs = 0; bs < Ms[5]; bs++) Ys.push([ss[Ps + bs], qs[as + bs]]);
              return {
                GJ: Ys,
                instances: 1
              }
            }
            default:
              return {
                GJ: [], instances: 0
              }
          }
        }(Ms, qs),
        Fs = "inst" === Ys.terrain ? vs : gs.reduce(((ss, Ms) => {
          let [, qs] = Ms;
          return ss + qs
        }), 0) / 6;
      if (us[bs].draws++, us[bs].faces += Fs, null === Ys.terrain) return;
      if (Os.N.context = ss, !Ys.firstDraw) {
        Ys.firstDraw = !0, YM(ss, as, Ys), gM || (gM = !0, Gs(function(ss) {
          var Ms;
          const qs = ss.getParameter(Os.j.DEPTH_FUNC),
            Ps = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let as = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ss && ss.getParameter(Os.j.DRAW_FRAMEBUFFER_BINDING)) {
            const Ms = ss;
            as = Ms.getFramebufferAttachmentParameter(Os.j.DRAW_FRAMEBUFFER, Os.j.DEPTH_ATTACHMENT, Os.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Ms.getFramebufferAttachmentParameter(Os.j.DRAW_FRAMEBUFFER,Os.j.DEPTH_ATTACHMENT,Os.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Ms.getFramebufferAttachmentParameter(Os.j.DRAW_FRAMEBUFFER,Os.j.DEPTH_ATTACHMENT,Os.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Ys = ss.getParameter(Os.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Ms=Ps[qs])&&void 0!==Ms?Ms:`0x${qs.toString(16)}`} clear ${Ys}${516===qs||518===qs?" (reverse-Z)":""}, samples ${String(ss.getParameter(Os.j.SAMPLES))}, ${as}`
        }(ss)));
        const qs = ss.getError();
        qs !== Os.j.NO_ERROR && Ns.gl < Rs.d && (Ns.gl++, Gs(`GL error 0x${qs.toString(16)} after program ${(0,Os.V)(Ys)}'s first terrain draw (${Ms})`))
      }
      const zs = Os.N.pendingCheck;
      null !== zs && (zs.terrainDraws++, zs.draws.length < Rs.g && Qs(ss, as, Ys, Ms, gs, vs))
    }
    let gM = !1;
    const vM = new WeakSet;
    var FM = qs(5861),
      zM = qs(6367);
    const XM = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let dM = !1;
    const oM = new WeakSet,
      BM = new WeakMap,
      OM = new WeakMap,
      JM = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let iM = 0,
      DM = !1,
      tM = null,
      GM = {
        draws: 0,
        faces: 0
      };

    function ZM(ss) {
      const Ms = globalThis[ss];
      return null === Ms || void 0 === Ms ? void 0 : Ms.prototype
    }

    function UM(ss) {
      return ss && "function" === typeof ss[Symbol.iterator] ? [...ss].sort().join(" ") : ""
    }

    function QM(ss, Ms) {
      const qs = null !== ss && void 0 !== ss ? ss : {},
        Ps = null !== Ms && void 0 !== Ms ? Ms : Object.keys(Object.getPrototypeOf(qs)).concat(Object.keys(qs));
      return [...new Set(Ps)].filter((ss => "number" === typeof qs[ss])).map((ss => `${ss} ${String(qs[ss])}`)).join(", ")
    }

    function WM(ss, Ms) {
      var qs;
      const Ps = null !== (qs = Ms.vertex) && void 0 !== qs ? qs : {};
      if (Ps.module && oM.has(Ps.module)) {
        var as;
        const qs = String(null !== (as = Ps.entryPoint) && void 0 !== as ? as : "");
        if (qs.startsWith("vs_packed") && BM.set(ss, qs), !DM) {
          var Ys, bs, gs, vs, Fs;
          DM = !0;
          const ss = null !== (Ys = Ms.depthStencil) && void 0 !== Ys ? Ys : {},
            Ps = null !== (bs = Ms.multisample) && void 0 !== bs ? bs : {},
            as = String(null !== (gs = ss.depthCompare) && void 0 !== gs ? gs : "");
          Gs(`WebGPU terrain pipeline ${qs}: depth ${String(null!==(vs=ss.format)&&void 0!==vs?vs:"none")} ${as}${as.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Fs=Ps.count)&&void 0!==Fs?Fs:1)}`)
        }
      }
    }

    function EM(ss) {
      (0, Rs.l)(ss, "setPipeline", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return OM.set(this, qs[0]), (0, Rs.j)(ss, this, qs)
      }));
      for (const Ms of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Rs.l)(ss, Ms, (ss => function() {
        const qs = OM.get(this),
          Ps = qs ? BM.get(qs) : void 0;
        for (var as = arguments.length, Ys = new Array(as), bs = 0; bs < as; bs++) Ys[bs] = arguments[bs];
        return void 0 !== Ps && cM(Ms, Ps, Ys), (0, Rs.j)(ss, this, Ys)
      }))
    }

    function cM(ss, Ms, qs) {
      var Ps;
      (GM.draws++, "draw" === ss || "drawIndexed" === ss) && (GM.faces += qs[0] * (null !== (Ps = qs[1]) && void 0 !== Ps ? Ps : 1) / 6);
      if (null !== tM && tM.length < Rs.g) {
        const Ps = ("draw" === ss ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ss ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Ms, Ps) => {
          const as = ss.endsWith("Indirect") ? qs[1] : qs[Ps];
          return `${Ms} ${String(null!==as&&void 0!==as?as:"instances"===Ms?1:0)}`
        }));
        tM.push(`  ${Ms} ${ss} ${Ps.join(" ")}`)
      }
    }

    function SM() {
      if (dM || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      dM = !0, (0, Rs.l)(ZM("GPU"), "requestAdapter", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return (0, Rs.j)(ss, this, qs).then((ss => {
          var Ms;
          ss ? function(ss) {
            var Ms;
            const qs = null !== (Ms = ss.info) && void 0 !== Ms ? Ms : {};
            Gs(`WebGPU adapter ${["vendor","architecture","device","description"].map((ss=>{var Ms;return`${ss} "${String(null!==(Ms=qs[ss])&&void 0!==Ms?Ms:"")}"`})).join(" ")}${ss.isFallbackAdapter?" (fallback)":""}`), Gs(`WebGPU adapter features ${UM(ss.features)}`), Gs(`WebGPU adapter limits ${QM(ss.limits,XM)}`), Zs(`WebGPU adapter all limits ${QM(ss.limits,null)}`)
          }(ss) : Gs(`WebGPU requestAdapter(${JSON.stringify(null!==(Ms=qs[0])&&void 0!==Ms?Ms:{})}) gave none`);
          return ss
        }))
      })), (0, Rs.l)(ZM("GPUAdapter"), "requestDevice", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return (0, Rs.j)(ss, this, qs).then((ss => (function(ss) {
          Gs(`WebGPU device features ${UM(ss.features)}`), Gs(`WebGPU device limits ${QM(ss.limits,XM)}`), ss.addEventListener("uncapturederror", (ss => {
            if (JM.uncaptured < Rs.d) {
              var Ms, qs, Ps;
              JM.uncaptured++;
              const as = ss.error;
              Gs(`WebGPU uncaptured ${null!==(Ms=null===as||void 0===as||null===(qs=as.constructor)||void 0===qs?void 0:qs.name)&&void 0!==Ms?Ms:"error"}: ${Us(String(null!==(Ps=null===as||void 0===as?void 0:as.message)&&void 0!==Ps?Ps:""),600)}`)
            }
          }));
          const Ms = ss.lost;
          null === Ms || void 0 === Ms || Ms.then((ss => {
            var Ms;
            Gs(`WebGPU device lost (${String(ss.reason)}): ${Us(String(null!==(Ms=ss.message)&&void 0!==Ms?Ms:""),600)}`)
          }))
        }(ss), ss)), (ss => {
          throw Gs(`WebGPU requestDevice failed: ${String(ss)}`), ss
        }))
      }));
      const ss = ZM("GPUDevice");
      (0, Rs.l)(ss, "createShaderModule", (ss => function() {
        for (var Ms, qs, Ps = arguments.length, as = new Array(Ps), Ys = 0; Ys < Ps; Ys++) as[Ys] = arguments[Ys];
        const bs = (0, Rs.j)(ss, this, as);
        return function(ss, Ms) {
          const qs = Ms.includes("decodeQuad");
          qs && oM.add(ss);
          const Ps = ss.getCompilationInfo;
          null === Ps || void 0 === Ps || Ps.call(ss).then((ss => {
            if (0 === ss.messages.length && !qs) return;
            const Ms = {};
            for (const qs of ss.messages) {
              var Ps;
              Ms[String(qs.type)] = (null !== (Ps = Ms[String(qs.type)]) && void 0 !== Ps ? Ps : 0) + 1
            }
            const as = ss.messages.map((ss => `${String(ss.type)} ${String(ss.lineNum)}:${String(ss.linePos)} ${String(ss.message)}`)).join("\n");
            JM.compile < Rs.d && (JM.compile++, Gs(`WebGPU ${qs?"terrain ":""}shader module compiled: ${JSON.stringify(Ms)}${as?` first: ${Us(as.split("\n")[0],300)}`:""}`)), as && Zs(`WebGPU shader module messages:\n${Us(as)}`)
          }))
        }(bs, String(null !== (Ms = (null !== (qs = as[0]) && void 0 !== qs ? qs : {}).code) && void 0 !== Ms ? Ms : "")), bs
      })), (0, Rs.l)(ss, "createRenderPipeline", (ss => function() {
        for (var Ms, qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
        const Ys = (0, Rs.j)(ss, this, Ps);
        return WM(Ys, null !== (Ms = Ps[0]) && void 0 !== Ms ? Ms : {}), Ys
      })), (0, Rs.l)(ss, "createRenderPipelineAsync", (ss => function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return (0, Rs.j)(ss, this, qs).then((ss => {
          var Ms;
          return WM(ss, null !== (Ms = qs[0]) && void 0 !== Ms ? Ms : {}), ss
        }), (ss => {
          var Ms;
          throw function(ss, Ms) {
            var qs, Ps, as;
            if (JM.rejected >= Rs.d) return;
            JM.rejected++;
            const {
              reason: Ys,
              message: bs
            } = null !== Ms && void 0 !== Ms ? Ms : {}, gs = String(null !== (qs = (null !== (Ps = ss.vertex) && void 0 !== Ps ? Ps : {}).entryPoint) && void 0 !== qs ? qs : "");
            Gs(`WebGPU pipeline "${String(null!==(as=ss.label)&&void 0!==as?as:"")}" ${gs} rejected (${String(null!==Ys&&void 0!==Ys?Ys:"no reason")}): ${Us(String(null!==bs&&void 0!==bs?bs:Ms),600)}`)
          }(null !== (Ms = qs[0]) && void 0 !== Ms ? Ms : {}, ss), ss
        }))
      })), (0, Rs.l)(ZM("GPUCanvasContext"), "configure", (ss => function() {
        for (var Ms, qs = arguments.length, Ps = new Array(qs), as = 0; as < qs; as++) Ps[as] = arguments[as];
        const Ys = null !== (Ms = Ps[0]) && void 0 !== Ms ? Ms : {};
        var bs, gs;
        iM++ < 3 && Gs(`WebGPU canvas ${String(Ys.format)} ${String(null!==(bs=Ys.colorSpace)&&void 0!==bs?bs:"srgb")} alpha ${String(null!==(gs=Ys.alphaMode)&&void 0!==gs?gs:"opaque")}`);
        return (0, Rs.j)(ss, this, Ps)
      })), EM(ZM("GPURenderPassEncoder")), EM(ZM("GPURenderBundleEncoder"))
    }
    const pM = 1e4,
      HM = 6e4,
      KM = 5e3,
      nM = 3e3,
      IM = 100;
    let kM = null,
      xM = !1,
      LM = {
        ...FM.c
      },
      TM = !1,
      lM = null,
      AM = 0,
      fM = () => {};
    const RM = new Promise((ss => {
      fM = ss
    }));

    function yM() {
      var ss;
      xM || (xM = !0, LM = Object.assign(window.bloxdRenderDebug ??= {
        ...FM.c
      }, {
        faceCull: "0" === (0, Ys.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ss = (0, Ys.n)("adrenoProbe")) && void 0 !== ss ? ss : ""
      }), Gs("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ys || "undefined" === typeof window || (ys = !0, "undefined" !== typeof WebGL2RenderingContext && qM(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && qM(WebGLRenderingContext.prototype, !1)), SM(), (0, Ys.b)("renderProbe", (() => {
        VM("console")
      })), NM(), setInterval(rM, KM))
    }

    function CM(ss) {
      var Ms, qs;
      yM(), kM = null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.backend) && void 0 !== Ms ? Ms : null;
      const Ps = `, renderer param ${null!==(qs=(0,Ys.n)("renderer"))&&void 0!==qs?qs:"none"}, faceCull ${"0"===LM.faceCull?"off (whole parts)":"on"}, adrenoProbe ${LM.adrenoProbe||"none"}`;
      Gs(`${(0,zM.d)(ss)}${null===ss?"":Ps}`)
    }

    function eM() {
      const ss = performance.now(),
        Ms = hM(RM, pM, HM).then((Ms => VM(`${Math.round((performance.now()-ss)/1e3)} s after playable${Ms?"":", no terrain drawn yet"}`)));
      (0, as.e)(Gs, (async () => {
        await Ms, await lM
      }))
    }
    async function hM(ss, Ms, qs) {
      const as = (0, Ps.e)(qs).then((() => !1));
      return await (0, Ps.e)(Ms), Promise.race([ss.then((() => !0)), as])
    }

    function NM() {
      requestAnimationFrame((() => {
        AM++, NM()
      }))
    }

    function uM() {
      var ss, Ms, qs;
      if (TM) return;
      (TM = !0, Gs(`renderer caps ${null!==(ss=LM.caps)&&void 0!==ss?ss:"(not noted)"}; terrain fetch ${null!==(Ms=LM.fetch)&&void 0!==Ms?Ms:"(not noted)"}`), LM.adrenoProbe) && Gs(`adrenoProbe ${LM.adrenoProbe} asked; in force (storage fetch only): ${null!==(qs=LM.probe)&&void 0!==qs?qs:"(not noted)"}`);
      const Ps = Os.N.context;
      if (Ps) {
        for (const ss of function(ss) {
            var Ms;
            const qs = [],
              Ps = ss.getExtension("WEBGL_debug_renderer_info"),
              as = Ps ? ss.getParameter(Ps.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Ys = Ps ? ss.getParameter(Ps.UNMASKED_RENDERER_WEBGL) : "(masked)";
            qs.push(`GL ${String(ss.getParameter(ss.VERSION))} | ${String(ss.getParameter(ss.SHADING_LANGUAGE_VERSION))} | ${String(ss.getParameter(ss.VENDOR))} / ${String(ss.getParameter(ss.RENDERER))}`), qs.push(`GL unmasked ${as} / ${Ys}`);
            const bs = [
              ["MAX_TEXTURE_SIZE", ss.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ss.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ss.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ss.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ss.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ss.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ss.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ss && bs.push(["MAX_UNIFORM_BLOCK_SIZE", ss.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ss.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ss.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ss.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), qs.push(`GL limits ${bs.map((Ms=>{let[qs,Ps]=Ms;return`${qs} ${String(ss.getParameter(Ps))}`})).join(", ")}`);
            const gs = (Ms, qs) => {
              const Ps = ss.getShaderPrecisionFormat(Ms, ss.HIGH_FLOAT),
                as = ss.getShaderPrecisionFormat(Ms, ss.HIGH_INT);
              return `${qs} highp float ${Ps?`${Ps.rangeMin}/${Ps.rangeMax}/${Ps.precision}`:"?"} int ${as?`${as.rangeMin}/${as.rangeMax}/${as.precision}`:"?"}`
            };
            qs.push(`GL precision ${gs(ss.VERTEX_SHADER,"VS")}, ${gs(ss.FRAGMENT_SHADER,"FS")}`);
            const vs = ss.getContextAttributes();
            return qs.push(`GL context ${JSON.stringify(vs)} drawingBuffer ${ss.drawingBufferWidth}x${ss.drawingBufferHeight}${"drawingBufferFormat"in ss?` format 0x${Number(ss.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ss?` ${String(ss.drawingBufferColorSpace)}`:""}`), qs.push(`GL extensions ${(null!==(Ms=ss.getSupportedExtensions())&&void 0!==Ms?Ms:[]).join(" ")}`), qs
          }(Ps)) Gs(ss);
        ! function() {
          if (!Os.N.context) return;
          let ss = 0,
            Ms = 0;
          for (const [qs, Ps] of Os.Q) !Ps.gl.isContextLost() && Ps.gl.isProgram(qs) && (Ms++, YM(Ps.gl, qs, Ps), null !== Ps.terrain && ss++);
          Gs(`programs: ${Ms} live of ${Os.Q.length} linked, ${ss} packed terrain; CPU page copies ${Math.round(Os.N.shadowBytes/1048576)} MiB (${Os.N.uncopied} over budget)`)
        }()
      }
    }

    function VM(ss) {
      return lM ??= async function(ss) {
        uM(), "webgpu" === kM ? (wM(), "1" === LM.slotCheck && Gs("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), LM.slotCheck = "1", await
          function(ss) {
            if (null !== tM) return Promise.resolve();
            const Ms = [];
            return tM = Ms, new Promise((qs => {
              setTimeout((() => {
                tM = null, Gs(`WebGPU draw ranges (${ss}): ${Ms.length} terrain draws recorded in a second (first ${Rs.g}; bundles replay without new ones)`);
                for (const ss of Ms) Gs(ss);
                qs()
              }), 1e3)
            }))
          }(ss), await async function() {
            if (await (0, FM.f)(LM, "slotCheck", ["1"], nM, IM), "1" === LM.slotCheck) return void Gs(`slot check: no answer in ${nM} ms (only the storage fetch has one; a later answer logs on its own)`);
            wM()
          }()) : await fs(ss);
        Gs(`check (${ss}) done: bloxdDebug.save() downloads it all`)
      }(ss).catch((Ms => {
        Gs(`check (${ss}) failed: ${String(Ms)}`)
      })).finally((() => {
        lM = null
      })), lM
    }

    function wM() {
      void 0 !== LM.slotCheck && "1" !== LM.slotCheck && (Gs(LM.slotCheck), delete LM.slotCheck)
    }

    function rM() {
      const ss = ss => AM ? (ss / AM).toFixed(1) : "0",
        Ms = function() {
          const ss = GM;
          return GM = {
            draws: 0,
            faces: 0
          }, ss
        }(),
        qs = function() {
          const ss = us;
          return us = {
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
        Ps = function() {
          const ss = Vs;
          return Vs = {
            buffer: 0,
            texture: 0
          }, ss
        }();
      wM(), ("webgpu" === kM ? Ms.draws : qs.inst.draws + qs.tex.draws) > 0 && fM();
      const as = "webgpu" === kM ? [`terrain ${ss(Ms.draws)} draws ${ss(Ms.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ss => qs[ss].draws > 0)).map((Ms => `${Ms} ${ss(qs[Ms].draws)} draws ${ss(qs[Ms].faces)} faces a frame`));
      Gs(`${AM} frames: ${as.join(", ")||"no draws"}; uploaded ${Math.round(Ps.buffer/1024)} KiB to buffers, ${Math.round(Ps.texture/1024)} KiB to data textures`), AM = 0
    }
  },
  6354: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => is,
      H: () => bs,
      J: () => Bs,
      K: () => Zs,
      N: () => Us,
      P: () => Es,
      Q: () => ts,
      T: () => Ys,
      V: () => Ds,
      X: () => Gs,
      b: () => vs,
      e: () => Fs,
      h: () => zs,
      j: () => Ps,
      n: () => Os,
      p: () => gs,
      s: () => Xs,
      u: () => ds,
      w: () => as,
      z: () => os
    });
    const Ps = {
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
      as = "_vs2fs_location0";

    function Ys(ss) {
      return ss.replace(`\nvec3 ${as} = vec3(0);\n`, `\nout vec3 ${as};\n`)
    }
    const bs = 0,
      gs = 4,
      vs = 6,
      Fs = [0, 1, 2, 0, 2, 3],
      zs = 2048,
      Xs = 4,
      ds = 256,
      os = 64,
      Bs = 268435456,
      Os = 65536,
      is = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Ds(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const ts = [],
      Gs = new WeakMap,
      Zs = new WeakMap,
      Us = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Qs = 1;
    const Ws = new WeakMap;

    function Es(ss) {
      if (null === ss) return 0;
      let Ms = Ws.get(ss);
      return void 0 === Ms && (Ms = Qs++, Ws.set(ss, Ms)), Ms
    }
  },
  6361: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      g: () => Ys,
      j: () => bs,
      l: () => gs
    });
    var Ps = qs(6364);
    const as = 20,
      Ys = 24,
      bs = Reflect.apply;

    function gs(ss, Ms, qs) {
      if (!ss) return;
      const as = ss[Ms];
      if ("function" === typeof as) {
        const Ys = qs(as);
        ss[Ms] = Ys, (0, Ps.t)(Ys, as)
      }
    }
  },
  6367: (ss, Ms, qs) => {
    function Ps(ss) {
      if (null === ss) return "backend: none picked (no renderer build)";
      const Ms = ss.adapter ? `${ss.adapter.vendor}/${ss.adapter.architecture}` : "none";
      return `backend ${ss.backend}: reason ${ss.reason}, source ${ss.source}, adapter ${Ms}`
    }
    qs.d(Ms, {
      d: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);