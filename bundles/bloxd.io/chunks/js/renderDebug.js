export const id = 57;
export const ids = [57];
export const modules = {
  5475: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt
    });
    var dt = bt(16),
      qt = bt(19),
      Kt = bt(1328),
      Wt = bt(3942);
    const Dt = 3e4,
      Qt = 1e3;

    function Ct() {
      return "visible" === document.visibilityState && "inGame" === dt.e.get("gameState") && (0, Kt.z)()
    }

    function Jt(tt, jt) {
      (0, Wt.t)() || function(tt, jt, bt) {
        let dt = 0;
        const qt = setInterval((() => {
          jt() && (dt += Qt, dt >= tt && (clearInterval(qt), bt()))
        }), Qt)
      }(Dt, Ct, (() => {
        jt().then((() => {
          tt(`saved for the player after ${Dt/1e3} s of play`), (0, Wt.B)(), qt.k.kC("chat", {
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
  5472: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      installRenderDebug: () => Vb,
      renderDebugPlayable: () => Ib,
      startRenderDebug: () => pb,
      waitForDraw: () => Tb
    });
    var dt = bt(1955),
      qt = bt(5475),
      Kt = bt(3942);
    const Wt = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Dt(tt) {
      return 7 & tt
    }

    function Qt(tt) {
      return tt >>> 11 & 1
    }

    function Ct(tt) {
      return [1 + (tt >>> 18 & 63), 1 + (tt >>> 24 & 63)]
    }

    function Jt(tt, jt) {
      const [bt, , dt] = tt, qt = Dt(dt), Kt = function(tt, jt, bt) {
        return jt + (1 === (22 >>> tt & 1) ? 4 - bt : bt) & 3
      }(qt, Qt(dt), jt), Wt = qt >>> 1, [Jt, Vt] = Ct(bt), pt = 1 === Kt || 2 === Kt ? Jt : 0, It = Kt >= 2 ? Vt : 0, Tt = [63 & bt, bt >>> 6 & 63, bt >>> 12 & 63];
      return Tt[2 === Wt ? 0 : 2] += pt, Tt[1 === Wt ? 0 : 1] += It, Tt
    }

    function Vt(tt) {
      const jt = Math.max(...Ct(tt[0]));
      return 1 === jt ? "1" : jt <= 4 ? "2-4" : jt <= 16 ? "5-16" : "17-64"
    }
    const pt = 16;

    function It(tt) {
      let jt = 2166136261;
      for (let bt = 0; bt < tt.length; bt++) jt = Math.imul(jt ^ tt[bt], 16777619);
      return jt >>> 0
    }

    function Tt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const dt = Math.max(0, jt - bt),
        qt = Math.min(tt.length, jt + bt),
        Kt = [];
      for (let Wt = dt; Wt < qt; Wt++) {
        const bt = tt[Wt].toString(16).padStart(2, "0");
        Kt.push(Wt === jt ? `[${bt}]` : bt)
      }
      return Kt.join(" ")
    }
    const nt = {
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
      ot = "_vs2fs_location0";
    const rt = 0,
      it = 4,
      Rt = 6,
      zt = [0, 1, 2, 0, 2, 3],
      lt = 2048,
      Bt = 4,
      Yt = 256,
      Nt = 64,
      vt = 268435456,
      Ot = 65536,
      St = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Mt(tt) {
      return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
    }
    const Ht = [],
      ct = new WeakMap,
      st = new WeakMap,
      mt = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let et = 1;
    const Ut = new WeakMap;

    function Gt(tt) {
      if (null === tt) return 0;
      let jt = Ut.get(tt);
      return void 0 === jt && (jt = et++, Ut.set(tt, jt)), jt
    }
    class xt {
      constructor(tt, jt) {
        this.print = tt, this.now = jt, this.shown = 0, this.ED = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.tJ = [], this.dropped = 0
      }
      line(tt) {
        const jt = this.now();
        if (jt - this.second >= 1e3 && (this.second = jt, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.ED++, void this.store(tt);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${tt} (the last line here: the rest go to bloxdDebug.save())` : tt)
      }
      keep(tt) {
        this.sections++, this.store(tt)
      }
      store(tt) {
        this.tJ.push(`${new Date(Date.now()).toISOString()} ${tt}`), this.tJ.length > 2e4 && (this.tJ.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.ED} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.tJ].join("\n")
      }
    }
    let ht = null;

    function Zt() {
      if (null === ht) {
        const tt = new xt((tt => {
          (0, Kt.k)("render", tt)
        }), (() => performance.now()));
        (0, Kt.i)("render", (() => tt.dump())), ht = tt
      }
      return ht
    }

    function Pt(tt) {
      Zt().line(tt)
    }

    function ut(tt) {
      Zt().keep(tt)
    }

    function gt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return tt.length <= jt ? tt : `${tt.slice(0,jt)}... (${tt.length-jt} more characters)`
    }

    function Xt(tt, jt, bt, dt, qt, Kt) {
      const Wt = mt.pendingCheck;
      if (null === Wt) return;
      const Dt = "undefined" !== typeof WebGL2RenderingContext && tt instanceof WebGL2RenderingContext,
        Qt = {
          gl: tt,
          program: bt,
          call: dt,
          Dn: qt,
          instances: Kt,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Wt.draws.push(Qt), Dt) try {
        const dt = function(tt) {
          const jt = [],
            bt = new Map,
            dt = Math.min(16, tt.getParameter(nt.MAX_VERTEX_ATTRIBS));
          for (let qt = 0; qt < dt; qt++) {
            if (!tt.getVertexAttrib(qt, nt.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const dt = tt.getVertexAttrib(qt, nt.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Kt = tt.getVertexAttribOffset(qt, nt.VERTEX_ATTRIB_ARRAY_POINTER),
              Wt = tt.getVertexAttrib(qt, nt.VERTEX_ATTRIB_ARRAY_STRIDE),
              Dt = tt.getVertexAttrib(qt, nt.VERTEX_ATTRIB_ARRAY_SIZE),
              Qt = tt.getVertexAttrib(qt, nt.VERTEX_ATTRIB_ARRAY_TYPE),
              Ct = "VERTEX_ATTRIB_ARRAY_INTEGER" in tt && tt.getVertexAttrib(qt, nt.VERTEX_ATTRIB_ARRAY_INTEGER),
              Jt = "VERTEX_ATTRIB_ARRAY_DIVISOR" in tt ? tt.getVertexAttrib(qt, nt.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            bt.set(qt, {
              buffer: dt,
              offset: Kt,
              stride: Wt
            }), jt.push(`@${qt} buf#${Gt(dt)} +${Kt} stride ${Wt} ${Dt}x0x${Qt.toString(16)}${Ct?" int":""} div ${Jt}`)
          }
          return {
            lines: jt,
            byLocation: bt
          }
        }(tt);
        if (Qt.attributes = dt.lines, "inst" === bt.terrain) {
          const {
            group: qt,
            chunk: Dt
          } = function(tt, jt, bt) {
            const dt = jt.get(Rt),
              qt = tt.getVertexAttrib(Rt, nt.CURRENT_VERTEX_ATTRIB),
              Kt = dt ? `+${dt.offset}` : qt ? Array.from(qt).slice(0, 3).join(",") : "?";
            let Wt = bt.groups.get(Kt);
            return void 0 === Wt && (Wt = bt.groups.size, bt.groups.set(Kt, Wt)), {
              group: Wt,
              chunk: Kt
            }
          }(tt, dt.byLocation, Wt);
          Qt.group = qt, Qt.chunk = Dt;
          for (const tt of [rt, it]) {
            var Ct;
            const jt = null === (Ct = dt.byLocation.get(tt)) || void 0 === Ct ? void 0 : Ct.buffer;
            jt && Qt.pages.push({
              kind: "buf",
              buffer: jt
            })
          }! function(tt, jt, bt, dt, qt, Kt, Wt) {
            const Dt = dt.get(rt),
              Qt = Wt.parts.get(Kt);
            if (void 0 === Qt && Wt.parts.size >= Bt) return;
            const Ct = Math.min(qt, Nt, Yt - (null !== Qt && void 0 !== Qt ? Qt : 0));
            if (null === Dt || void 0 === Dt || !Dt.buffer || Ct <= 0) return;
            const Jt = Et(tt, jt, bt);
            if (!Jt) return;
            const Vt = Dt.stride || 12,
              pt = ft(tt, Dt.buffer, Dt.offset, (Ct - 1) * Vt + 12),
              It = new DataView(pt.buffer),
              Tt = function(tt, jt) {
                const bt = function(tt) {
                    const jt = tj.get(tt);
                    if (void 0 !== jt && (null === jt || tt.isProgram(jt))) return jt;
                    mt.inProbe = !0;
                    let bt = null;
                    try {
                      bt = Ft(tt, wt, At, "fed", "the record feed")
                    } finally {
                      mt.inProbe = !1
                    }
                    return tj.set(tt, bt), bt
                  }(tt),
                  dt = bt ? kt(tt, bt, jt, (() => {
                    tt.drawArraysInstanced(nt.POINTS, 0, 1, jt)
                  }), "decode probe input (the record feed)") : null;
                return dt ? new Uint32Array(dt.buffer) : null
              }(tt, Ct);
            Tt || Wt.fed.failed++;
            const ot = kt(tt, Jt, 4 * Ct, (() => {
              tt.drawArraysInstanced(nt.POINTS, 0, 4, Ct)
            }));
            if (!ot) return;
            Wt.parts.set(Kt, (null !== Qt && void 0 !== Qt ? Qt : 0) + Ct);
            for (let nt = 0; nt < Ct; nt++) {
              const tt = nt * Vt,
                jt = [It.getUint32(tt, !0), It.getUint32(tt + 4, !0), It.getUint32(tt + 8, !0)],
                bt = Tt ? [Tt[3 * nt], Tt[3 * nt + 1], Tt[3 * nt + 2]] : jt;
              Tt && (Wt.fed.records++, bt.some(((tt, bt) => tt !== jt[bt])) && (Wt.fed.differing++, Wt.fed.first.length < 8 && Wt.fed.first.push(`part ${Kt} instance ${nt}: fed ${bt.map(Kj).join(" ")} buffer ${jt.map(Kj).join(" ")}`)));
              for (let dt = 0; dt < 4; dt++) {
                const tt = 3 * (4 * nt + dt);
                Wt.vertices.push({
                  record: bt,
                  slot: dt,
                  group: Kt,
                  gpu: [ot[tt], ot[tt + 1], ot[tt + 2]]
                })
              }
            }
          }(tt, jt, bt, dt.byLocation, Kt, qt, Wt)
        } else {
          const dt = jj(tt, jt, 16),
            Kt = jj(tt, jt, 8);
          for (const tt of [dt, Kt]) tt && Qt.pages.push({
            kind: "tex",
            texture: tt
          });
          dt && function(tt, jt, bt, dt, qt, Kt) {
            if (Kt.parts.size >= Bt) return;
            const Wt = Et(tt, jt, bt);
            if (!Wt) return;
            let Dt = 6 * Yt;
            const Qt = [];
            for (const [It, Tt] of qt) {
              const tt = Math.min(Tt, Dt, Math.max(6, 6 * Math.floor(Yt / qt.length)));
              tt > 0 && (Qt.push([It, tt]), Dt -= tt)
            }
            const Ct = Qt.reduce(((tt, jt) => {
                let [, bt] = jt;
                return tt + bt
              }), 0),
              Jt = kt(tt, Wt, Ct, (() => {
                for (const [jt, bt] of Qt) tt.drawArrays(nt.POINTS, jt, bt)
              }));
            if (!Jt) return;
            let Vt = 0;
            for (const [It, Tt] of Qt) {
              const jt = Math.floor(It / 6),
                bt = Math.floor((It + Tt - 1) / 6) - jt + 1,
                qt = bj(tt, dt, lt, jt, bt);
              for (let tt = It; tt < It + Tt; tt++, Vt++) {
                var pt;
                const bt = 4 * (Math.floor(tt / 6) - jt),
                  dt = [qt[bt], qt[bt + 1], qt[bt + 2]];
                Kt.parts.set(qt[bt + 3], (null !== (pt = Kt.parts.get(qt[bt + 3])) && void 0 !== pt ? pt : 0) + (tt % 6 === 0 ? 1 : 0)), Kt.vertices.push({
                  record: dt,
                  slot: zt[tt % 6],
                  group: qt[bt + 3],
                  gpu: [Jt[3 * Vt], Jt[3 * Vt + 1], Jt[3 * Vt + 2]]
                })
              }
            }
          }(tt, jt, bt, dt, qt, Wt)
        }
      } catch (Jt) {
        Pt(`decode probe failed on program ${Mt(bt)}: ${String(Jt)}`)
      }
    }

    function Et(tt, jt, bt) {
      if (void 0 !== bt.probe) return bt.probe && yt(tt, jt, bt.probe), bt.probe;
      bt.probe = null, mt.inProbe = !0;
      try {
        bt.probe = function(tt, jt) {
          return Ft(tt, (bt = jt.vertex, bt.replace(`\nvec3 ${ot} = vec3(0);\n`, `\nout vec3 ${ot};\n`)), jt.fragment, ot, `program ${Mt(jt)}'s twin`);
          var bt
        }(tt, bt)
      } finally {
        mt.inProbe = !1
      }
      return bt.probe && yt(tt, jt, bt.probe), bt.probe
    }

    function Ft(tt, jt, bt, dt, qt) {
      const Kt = [tt.createShader(nt.VERTEX_SHADER), tt.createShader(nt.FRAGMENT_SHADER)],
        Wt = tt.createProgram();
      if (!Wt || !Kt[0] || !Kt[1]) return null;
      tt.shaderSource(Kt[0], jt), tt.shaderSource(Kt[1], bt);
      for (const Qt of Kt) tt.compileShader(Qt), tt.attachShader(Wt, Qt);
      tt.transformFeedbackVaryings(Wt, [dt], nt.INTERLEAVED_ATTRIBS), tt.linkProgram(Wt);
      for (const Qt of Kt) tt.deleteShader(Qt);
      var Dt;
      return tt.getProgramParameter(Wt, nt.LINK_STATUS) ? Wt : (Pt(`decode probe: ${qt} failed to link: ${gt(null!==(Dt=tt.getProgramInfoLog(Wt))&&void 0!==Dt?Dt:"",300)}`), tt.deleteProgram(Wt), null)
    }

    function yt(tt, jt, bt) {
      const dt = tt.getProgramParameter(jt, nt.ACTIVE_UNIFORM_BLOCKS);
      for (let Dt = 0; Dt < dt; Dt++) {
        const dt = tt.getActiveUniformBlockName(jt, Dt),
          qt = null === dt ? nt.INVALID_INDEX : tt.getUniformBlockIndex(bt, dt);
        qt !== nt.INVALID_INDEX && tt.uniformBlockBinding(bt, qt, tt.getActiveUniformBlockParameter(jt, Dt, nt.UNIFORM_BLOCK_BINDING))
      }
      const qt = tt.getParameter(nt.CURRENT_PROGRAM);
      tt.useProgram(bt);
      const Kt = tt.getProgramParameter(jt, nt.ACTIVE_UNIFORMS),
        Wt = tt.getActiveUniforms(jt, [...Array(Kt).keys()], nt.UNIFORM_BLOCK_INDEX);
      for (let Dt = 0; Dt < Kt; Dt++) {
        const dt = tt.getActiveUniform(jt, Dt);
        if (!dt || -1 !== Wt[Dt]) continue;
        const qt = dt.name.replace(/\[0\]$/, "");
        for (let Kt = 0; Kt < dt.size; Kt++) {
          const Wt = dt.size > 1 ? `${qt}[${Kt}]` : dt.name,
            Dt = tt.getUniformLocation(jt, Wt),
            Qt = tt.getUniformLocation(bt, Wt);
          Dt && Qt && Lt(tt, Qt, dt.type, tt.getUniform(jt, Dt))
        }
      }
      tt.useProgram(qt)
    }

    function Lt(tt, jt, bt, dt) {
      const qt = ArrayBuffer.isView(dt) ? Array.from(dt) : [Number(dt)];
      switch (bt) {
        case nt.FLOAT:
          return void tt.uniform1f(jt, qt[0]);
        case nt.FLOAT_VEC2:
          return void tt.uniform2fv(jt, qt);
        case nt.FLOAT_VEC3:
          return void tt.uniform3fv(jt, qt);
        case nt.FLOAT_VEC4:
          return void tt.uniform4fv(jt, qt);
        case nt.FLOAT_MAT3:
          return void tt.uniformMatrix3fv(jt, !1, qt);
        case nt.FLOAT_MAT4:
          return void tt.uniformMatrix4fv(jt, !1, qt);
        case nt.UNSIGNED_INT:
          return void tt.uniform1ui(jt, qt[0]);
        case nt.UNSIGNED_INT_VEC2:
          return void tt.uniform2uiv(jt, qt);
        case nt.UNSIGNED_INT_VEC3:
          return void tt.uniform3uiv(jt, qt);
        case nt.UNSIGNED_INT_VEC4:
          return void tt.uniform4uiv(jt, qt);
        case nt.INT_VEC2:
          return void tt.uniform2iv(jt, qt);
        case nt.INT_VEC3:
          return void tt.uniform3iv(jt, qt);
        case nt.INT_VEC4:
          return void tt.uniform4iv(jt, qt);
        default:
          tt.uniform1i(jt, qt[0])
      }
    }

    function kt(tt, jt, bt, dt) {
      let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Kt = tt.getParameter(nt.CURRENT_PROGRAM),
        Wt = tt.getParameter(nt.TRANSFORM_FEEDBACK_BINDING),
        Dt = tt.getParameter(nt.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Qt = tt.getParameter(nt.COPY_READ_BUFFER_BINDING),
        Ct = tt.isEnabled(nt.RASTERIZER_DISCARD),
        Jt = tt.createTransformFeedback(),
        Vt = tt.createBuffer();
      mt.inProbe = !0;
      try {
        const Kt = tt.getError();
        Kt !== nt.NO_ERROR && Pt(`GL error 0x${Kt.toString(16)} pending before the decode probe (the renderer's)`), tt.useProgram(jt), tt.bindTransformFeedback(nt.TRANSFORM_FEEDBACK, Jt), tt.bindBuffer(nt.TRANSFORM_FEEDBACK_BUFFER, Vt), tt.bufferData(nt.TRANSFORM_FEEDBACK_BUFFER, 12 * bt, nt.STREAM_READ), tt.bindBufferBase(nt.TRANSFORM_FEEDBACK_BUFFER, 0, Vt), tt.enable(nt.RASTERIZER_DISCARD), tt.beginTransformFeedback(nt.POINTS), dt(), tt.endTransformFeedback(), tt.bindBufferBase(nt.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Wt = tt.getError();
        if (Wt !== nt.NO_ERROR) return Pt(`${qt}: GL error 0x${Wt.toString(16)} on the feedback draw`), null;
        const Dt = new Float32Array(3 * bt);
        return tt.bindBuffer(nt.COPY_READ_BUFFER, Vt), tt.getBufferSubData(nt.COPY_READ_BUFFER, 0, Dt), Dt
      } finally {
        Ct || tt.disable(nt.RASTERIZER_DISCARD), tt.bindTransformFeedback(nt.TRANSFORM_FEEDBACK, Wt), tt.bindBuffer(nt.TRANSFORM_FEEDBACK_BUFFER, Dt), tt.bindBuffer(nt.COPY_READ_BUFFER, Qt), tt.deleteTransformFeedback(Jt), tt.deleteBuffer(Vt), tt.useProgram(Kt), mt.inProbe = !1
      }
    }

    function ft(tt, jt, bt, dt) {
      const qt = tt.getParameter(nt.COPY_READ_BUFFER_BINDING),
        Kt = new Uint8Array(dt);
      return tt.bindBuffer(nt.COPY_READ_BUFFER, jt), tt.getBufferSubData(nt.COPY_READ_BUFFER, bt, Kt), tt.bindBuffer(nt.COPY_READ_BUFFER, qt), Kt
    }
    const wt = `#version 300 es\nlayout(location = ${rt}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      At = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      tj = new WeakMap;

    function jj(tt, jt, bt) {
      const dt = tt.getProgramParameter(jt, nt.ACTIVE_UNIFORMS),
        qt = tt.getParameter(nt.ACTIVE_TEXTURE);
      try {
        for (let qt = 0; qt < dt; qt++) {
          const dt = tt.getActiveUniform(jt, qt);
          if ((null === dt || void 0 === dt ? void 0 : dt.type) !== nt.UNSIGNED_INT_SAMPLER_2D) continue;
          const Kt = tt.getUniformLocation(jt, dt.name),
            Wt = Kt ? tt.getUniform(jt, Kt) : -1;
          if (Wt < 0) continue;
          tt.activeTexture(nt.TEXTURE0 + Wt);
          const Dt = tt.getParameter(nt.TEXTURE_BINDING_2D);
          if (Dt && st.get(Dt) === bt) return Dt
        }
        return null
      } finally {
        tt.activeTexture(qt)
      }
    }

    function bj(tt, jt, bt, dt, qt) {
      const Kt = new Uint32Array(4 * qt),
        Wt = tt.getParameter(nt.READ_FRAMEBUFFER_BINDING),
        Dt = tt.createFramebuffer();
      tt.bindFramebuffer(nt.READ_FRAMEBUFFER, Dt), tt.framebufferTexture2D(nt.READ_FRAMEBUFFER, nt.COLOR_ATTACHMENT0, nt.TEXTURE_2D, jt, 0);
      try {
        let jt = 0;
        for (; jt < qt;) {
          const Wt = dt + jt,
            Dt = Wt % bt,
            Qt = Math.min(qt - jt, bt - Dt);
          tt.readPixels(Dt, Math.floor(Wt / bt), Qt, 1, nt.RGBA_INTEGER, nt.UNSIGNED_INT, Kt.subarray(4 * jt, 4 * (jt + Qt))), jt += Qt
        }
      } finally {
        tt.bindFramebuffer(nt.READ_FRAMEBUFFER, Wt), tt.deleteFramebuffer(Dt)
      }
      return Kt
    }

    function dj(tt, jt, bt) {
      let dt = 0,
        qt = 0;
      for (let Qt = 0; Qt < jt.bytes.length; Qt += Ot) {
        dt++;
        const tt = Math.min(Qt + Ot, jt.bytes.length);
        It(jt.bytes.subarray(Qt, tt)) !== It(bt.subarray(Qt, tt)) && qt++
      }
      const Kt = `${tt} ${jt.bytes.length} B cpu ${It(jt.bytes).toString(16)} gpu ${It(bt).toString(16)}, ${qt}/${dt} blocks differ${jt.missed?`, ${jt.missed} GPU-side writes uncopied`:""}`;
      if (0 === qt) return Kt;
      const {
        count: Wt,
        offsets: Dt
      } = function(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const dt = Math.min(tt.length, jt.length);
        let qt = Math.abs(tt.length - jt.length);
        const Kt = [];
        for (let Wt = 0; Wt < dt; Wt++) tt[Wt] !== jt[Wt] && (qt++, Kt.length < bt && Kt.push(Wt));
        return {
          count: qt,
          offsets: Kt
        }
      }(jt.bytes, bt);
      return ut([`${Kt}: ${Wt} bytes differ`, ...Dt.map((tt => `  +${tt}: cpu ${Tt(jt.bytes,tt)} | gpu ${Tt(bt,tt)}`))].join("\n")), `${Kt}: ${Wt} bytes differ, first at ${Dt.join(", ")} (context in the saved file)`
    }

    function qj(tt) {
      if (0 === tt.vertices.length) return void Pt(`decode probe (${tt.reason}): no terrain draw probed (${tt.draws.length} seen)`);
      const jt = function(tt) {
          const jt = new Map;
          for (const dt of tt) {
            const tt = jt.get(dt.group);
            tt ? tt.push(dt) : jt.set(dt.group, [dt])
          }
          const bt = {
            vertices: tt.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [dt, qt] of jt) {
            const tt = new Map,
              jt = qt.map((jt => {
                const bt = Jt(jt.record, jt.slot),
                  dt = [jt.gpu[0] - bt[0], jt.gpu[1] - bt[1], jt.gpu[2] - bt[2]],
                  qt = dt.map((tt => Math.round(64 * tt))).join(","),
                  Kt = tt.get(qt);
                return Kt ? Kt.count++ : tt.set(qt, {
                  count: 1,
                  offset: dt
                }), bt
              }));
            let Kt = [0, 0, 0],
              Wt = 0;
            for (const bt of tt.values()) bt.count > Wt && (Wt = bt.count, Kt = bt.offset);
            bt.translations.set(dt, Kt), qt.forEach(((tt, dt) => {
              var qt;
              const Wt = [jt[dt][0] + Kt[0], jt[dt][1] + Kt[1], jt[dt][2] + Kt[2]];
              if (Wt.every(((jt, bt) => {
                  return dt = tt.gpu[bt], qt = jt, Math.abs(dt - qt) <= Math.max(.001, 1e-6 * Math.abs(qt));
                  var dt, qt
                }))) return;
              bt.mismatches++, bt.byDirection[Dt(tt.record[2])]++, bt.byDiagonal[Qt(tt.record[2])]++;
              const Ct = Vt(tt.record);
              bt.byBand[Ct] = (null !== (qt = bt.byBand[Ct]) && void 0 !== qt ? qt : 0) + 1, bt.first.length < pt && bt.first.push({
                ...tt,
                expected: Wt
              })
            }))
          }
          return bt
        }(tt.vertices),
        bt = jt.byDirection.map(((tt, jt) => tt ? `${Wt[jt]} ${tt}` : "")).filter(Boolean).join(" "),
        dt = Object.entries(jt.byBand).map((tt => {
          let [jt, bt] = tt;
          return `${jt}: ${bt}`
        })).join(" ");
      if (Pt(`decode probe (${tt.reason}): ${jt.mismatches}/${jt.vertices} vertices differ from the CPU decode over ${tt.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (jt.mismatches ? ` by direction [${bt}] diagonal [0: ${jt.byDiagonal[0]} 1: ${jt.byDiagonal[1]}] extent [${dt}]` : "")), tt.fed.records > 0 || tt.fed.failed > 0) {
        Pt(`decode probe input: ${tt.fed.differing}/${tt.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (tt.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (tt.fed.failed ? `; the feed failed on ${tt.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const jt of tt.fed.first) Pt(`  ${jt}`)
      }
      for (const qt of jt.first) {
        const [tt, jt, bt] = qt.record;
        Pt(`  mismatch part ${qt.group} r0 ${tt.toString(16)} r1 ${jt.toString(16)} r2 ${bt.toString(16)} slot ${qt.slot} (${Wt[Dt(bt)]}): expected ${qt.expected.map(Wj).join(",")} gpu ${qt.gpu.map(Wj).join(",")}`)
      }
      ut(`decode probe translations: ${[...jt.translations].map((tt=>{let[jt,bt]=tt;return`${jt}: ${bt.map(Wj).join(",")}`})).join("; ")}`)
    }

    function Kj(tt) {
      return tt.toString(16)
    }

    function Wj(tt) {
      return Number.isInteger(tt) ? String(tt) : tt.toFixed(3)
    }

    function Dj(tt) {
      return null !== mt.pendingCheck ? Promise.resolve() : new Promise((jt => {
        let bt = !1;
        const dt = {
          reason: tt,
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
        mt.pendingCheck = dt;
        const qt = () => {
            mt.pendingCheck = null;
            try {
              ! function(tt) {
                Pt(`draw ranges (${tt.reason}): ${tt.terrainDraws} terrain draws in the frame, the first ${tt.draws.length} here`);
                for (const jt of tt.draws) {
                  const tt = jt.Dn.slice(0, 8).map((tt => {
                      let [jt, bt] = tt;
                      return `${jt}+${bt}`
                    })).join(" "),
                    bt = jt.Dn.length > 8 ? ` (+${jt.Dn.length-8} ranges)` : "";
                  Pt(`  ${Mt(jt.program)} ${jt.program.terrain} ${jt.call} ${tt}${bt} x${jt.instances}${jt.group>=0?` part ${jt.group} chunk ${jt.chunk}`:""} | ${jt.attributes.join(" | ")}`)
                }
              }(dt), qj(dt);
              dt.draws.some((tt => "undefined" !== typeof WebGL2RenderingContext && tt.gl instanceof WebGL2RenderingContext)) || 0 === dt.draws.length ? function(tt) {
                const jt = [],
                  bt = new Map;
                for (const dt of tt)
                  if ("undefined" !== typeof WebGL2RenderingContext && dt.gl instanceof WebGL2RenderingContext)
                    for (const tt of dt.pages) bt.set("buf" === tt.kind ? tt.buffer : tt.texture, {
                      page: tt,
                      gl: dt.gl
                    });
                for (const [dt, {
                    page: qt,
                    gl: Kt
                  }] of bt) {
                  const tt = ct.get(dt);
                  if (!tt) {
                    jt.push(`${qt.kind}#${Gt(dt)}: no CPU copy (${mt.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === qt.kind) {
                    jt.push(dj(`buf#${tt.id}`, tt, ft(Kt, qt.buffer, 0, tt.bytes.length)));
                    continue
                  }
                  const bt = bj(Kt, qt.texture, tt.width, 0, tt.width * tt.height),
                    Wt = 16 === tt.texelBytes ? new Uint8Array(bt.buffer) : new Uint8Array(new Uint16Array(bt).buffer);
                  jt.push(dj(`tex#${tt.id} (${16===tt.texelBytes?"records":"light"})`, tt, Wt))
                }
                for (const dt of jt) Pt(`page readback ${dt}`)
              }(dt.draws) : Pt("page readback: none on WebGL1 (no buffer readback)")
            } catch (tt) {
              Pt(`check failed: ${String(tt)}`)
            }
            jt()
          },
          Kt = () => {
            if (dt.draws.length > 0 && !bt) return bt = !0, void setTimeout(qt, 0);
            bt || requestAnimationFrame(Kt)
          };
        requestAnimationFrame(Kt), setTimeout((() => {
          bt || (bt = !0, qt())
        }), 5e3)
      }))
    }
    var aj = bt(5479);
    const Qj = 20,
      Cj = 24,
      Jj = Reflect.apply;

    function Vj(tt, jt, bt) {
      if (!tt) return;
      const dt = tt[jt];
      if ("function" === typeof dt) {
        const qt = bt(dt);
        tt[jt] = qt, (0, aj.y)(qt, dt)
      }
    }
    let pj = !1;
    const Ij = new WeakMap,
      Tj = new WeakMap,
      nj = new WeakMap,
      oj = {
        gl: 0,
        lost: 0
      };
    let rj = {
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
      ij = {
        buffer: 0,
        texture: 0
      },
      Rj = 0;

    function zj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (tt instanceof ArrayBuffer) return new Uint8Array(tt, jt, bt || void 0);
      if (!ArrayBuffer.isView(tt)) return null;
      const dt = "BYTES_PER_ELEMENT" in tt ? tt.BYTES_PER_ELEMENT : 1,
        qt = tt.byteOffset + jt * dt,
        Kt = bt ? bt * dt : tt.byteLength - jt * dt;
      return new Uint8Array(tt.buffer, qt, Math.max(0, Kt))
    }

    function lj(tt, jt) {
      const bt = function(tt) {
        switch (tt) {
          case nt.ARRAY_BUFFER:
            return nt.ARRAY_BUFFER_BINDING;
          case nt.ELEMENT_ARRAY_BUFFER:
            return nt.ELEMENT_ARRAY_BUFFER_BINDING;
          case nt.COPY_READ_BUFFER:
            return nt.COPY_READ_BUFFER_BINDING;
          case nt.COPY_WRITE_BUFFER:
            return nt.COPY_WRITE_BUFFER_BINDING;
          case nt.UNIFORM_BUFFER:
            return nt.UNIFORM_BUFFER_BINDING;
          case nt.PIXEL_UNPACK_BUFFER:
            return nt.PIXEL_UNPACK_BUFFER_BINDING;
          case nt.TRANSFORM_FEEDBACK_BUFFER:
            return nt.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(jt);
      return bt ? tt.getParameter(bt) : null
    }

    function Bj(tt) {
      const jt = ct.get(tt);
      jt && (mt.shadowBytes -= jt.bytes.length, ct.delete(tt))
    }

    function Yj(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Bj(tt), mt.shadowBytes + jt > vt ? mt.uncopied++ : (mt.shadowBytes += jt, ct.set(tt, {
        id: Gt(tt),
        bytes: new Uint8Array(jt),
        width: bt,
        height: dt,
        texelBytes: qt,
        missed: 0
      }))
    }

    function Nj(tt, jt) {
      for (const bt of ["deleteBuffer", "deleteTexture"]) Vj(tt, bt, (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return bt[0] && Bj(bt[0]), Jj(tt, this, bt)
      }));
      Vj(tt, "shaderSource", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return bt[0] && "string" === typeof bt[1] && Ij.set(bt[0], bt[1]), Jj(tt, this, bt)
      })), Vj(tt, "attachShader", (tt => function() {
        for (var jt, bt = arguments.length, dt = new Array(bt), qt = 0; qt < bt; qt++) dt[qt] = arguments[qt];
        const Kt = dt[0],
          Wt = null !== (jt = Tj.get(Kt)) && void 0 !== jt ? jt : [];
        return Wt.push(dt[1]), Tj.set(Kt, Wt), Jj(tt, this, dt)
      })), Vj(tt, "linkProgram", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = Jj(tt, this, bt);
        return mt.inProbe || function(tt, jt) {
          var bt, dt, qt;
          "undefined" !== typeof HTMLCanvasElement && tt.canvas instanceof HTMLCanvasElement && function(tt) {
            if (cj.has(tt)) return;
            cj.add(tt);
            for (const jt of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) tt.addEventListener(jt, (tt => {
              oj.lost < Qj && (oj.lost++, Pt(`${jt}${"statusMessage"in tt?`: ${String(tt.statusMessage)}`:""}`))
            }))
          }(tt.canvas);
          mt.context ??= tt;
          const Kt = null !== (bt = Tj.get(jt)) && void 0 !== bt ? bt : [];
          let Wt = "",
            Dt = "";
          for (const Jt of Kt) {
            var Qt;
            const tt = null !== (Qt = Ij.get(Jt)) && void 0 !== Qt ? Qt : "";
            /\bgl_Position\b/.test(tt) ? Wt = tt : Dt = tt
          }
          const Ct = {
            id: Gt(jt),
            name: null !== (dt = null === (qt = St.exec(Wt)) || void 0 === qt ? void 0 : qt[1]) && void 0 !== dt ? dt : null,
            gl: tt,
            vertex: Wt,
            fragment: Dt,
            terrain: Oj(Wt),
            checked: !1,
            firstDraw: !1
          };
          if (nj.set(jt, Ct), Ht.push([jt, Ct]), null !== Ct.terrain) {
            const jt = Kt.map((jt => {
              var bt;
              return null !== (bt = tt.getShaderInfoLog(jt)) && void 0 !== bt ? bt : ""
            })).filter((tt => "" !== tt.trim()));
            jt.length > 0 && ut(`program ${Mt(Ct)} (${Ct.terrain}) shader logs:\n${gt(jt.join("\n"))}`)
          }
        }(this, bt[0]), qt
      })), Vj(tt, "bufferData", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = Jj(tt, this, bt);
        if (!mt.inProbe) {
          const tt = lj(this, bt[0]);
          if (tt) {
            var Kt, Wt, Dt;
            const jt = "number" === typeof bt[1] ? null : zj(bt[1], null !== (Kt = bt[3]) && void 0 !== Kt ? Kt : 0, null !== (Wt = bt[4]) && void 0 !== Wt ? Wt : 0);
            var Qt;
            if (Yj(tt, "number" === typeof bt[1] ? bt[1] : null !== (Dt = null === jt || void 0 === jt ? void 0 : jt.length) && void 0 !== Dt ? Dt : 0), jt) null === (Qt = ct.get(tt)) || void 0 === Qt || Qt.bytes.set(jt)
          }
        }
        return qt
      })), Vj(tt, "bufferSubData", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = Jj(tt, this, bt);
        if (!mt.inProbe) {
          var Kt, Wt;
          const tt = lj(this, bt[0]),
            jt = tt ? ct.get(tt) : void 0,
            dt = zj(bt[2], null !== (Kt = bt[3]) && void 0 !== Kt ? Kt : 0, null !== (Wt = bt[4]) && void 0 !== Wt ? Wt : 0);
          if (jt && dt) {
            const tt = bt[1];
            jt.bytes.set(dt.subarray(0, Math.max(0, jt.bytes.length - tt)), tt), vj("buffer", jt, tt, dt.length)
          }
        }
        return qt
      })), jt && (Vj(tt, "copyBufferSubData", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = Jj(tt, this, bt);
        if (!mt.inProbe) {
          const [tt, jt, dt, qt, Kt] = bt, Wt = lj(this, tt), Dt = lj(this, jt), Qt = Wt ? ct.get(Wt) : void 0, Ct = Dt ? ct.get(Dt) : void 0;
          Ct && (Qt ? Ct.bytes.set(Qt.bytes.slice(dt, dt + Kt), qt) : Ct.missed++)
        }
        return qt
      })), Vj(tt, "texStorage2D", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = Jj(tt, this, bt),
          [, , Kt, Wt, Dt] = bt;
        if (!mt.inProbe && (Kt === nt.RGBA32UI || Kt === nt.RGBA16UI)) {
          const tt = this.getParameter(nt.TEXTURE_BINDING_2D),
            jt = Kt === nt.RGBA32UI ? 16 : 8;
          tt && (st.set(tt, jt), Yj(tt, Wt * Dt * jt, Wt, Dt, jt))
        }
        return qt
      })), Vj(tt, "texSubImage2D", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = Jj(tt, this, bt);
        return !mt.inProbe && bt.length >= 9 && bt[0] === nt.TEXTURE_2D && 0 === bt[1] && function(tt, jt) {
          var bt;
          const dt = tt.getParameter(nt.TEXTURE_BINDING_2D),
            qt = dt ? ct.get(dt) : void 0;
          if (!qt) return;
          const [, , Kt, Wt, Dt, Qt] = jt;
          let Ct = zj(jt[8], null !== (bt = jt[9]) && void 0 !== bt ? bt : 0);
          if (null === Ct && "number" === typeof jt[8]) {
            const bt = lj(tt, nt.PIXEL_UNPACK_BUFFER),
              dt = bt ? ct.get(bt) : void 0;
            Ct = dt ? dt.bytes.subarray(jt[8]) : null
          }
          if (null === Ct) return void qt.missed++;
          const Jt = tt.getParameter(nt.UNPACK_ROW_LENGTH) || Dt,
            Vt = tt.getParameter(nt.UNPACK_SKIP_ROWS),
            pt = tt.getParameter(nt.UNPACK_SKIP_PIXELS),
            It = qt.texelBytes;
          for (let Tt = 0; Tt < Qt; Tt++) {
            const tt = ((Vt + Tt) * Jt + pt) * It,
              jt = ((Wt + Tt) * qt.width + Kt) * It;
            qt.bytes.set(Ct.subarray(tt, tt + Dt * It), jt)
          }
          vj("texture", qt, (Wt * qt.width + Kt) * It, Dt * Qt * It)
        }(this, bt), qt
      })), Vj(tt, "copyTexSubImage2D", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = bt[0] === nt.TEXTURE_2D ? this.getParameter(nt.TEXTURE_BINDING_2D) : null,
          Kt = qt ? ct.get(qt) : void 0;
        return Kt && Kt.missed++, Jj(tt, this, bt)
      })));
      for (const bt of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) Vj(tt, bt, (tt => function() {
        for (var jt = arguments.length, dt = new Array(jt), qt = 0; qt < jt; qt++) dt[qt] = arguments[qt];
        const Kt = Jj(tt, this, dt);
        return mt.inProbe || Mj(this, bt, dt), Kt
      }));
      Vj(tt, "getExtension", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        const qt = Jj(tt, this, bt);
        return qt && "object" === typeof qt && function(tt, jt, bt) {
          const dt = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(jt in dt) || bt.bloxdRenderDebug) return;
          bt.bloxdRenderDebug = !0;
          for (const qt of dt[jt]) {
            const jt = bt[qt];
            "function" === typeof jt && (bt[qt] = function() {
              for (var dt = arguments.length, Kt = new Array(dt), Wt = 0; Wt < dt; Wt++) Kt[Wt] = arguments[Wt];
              const Dt = Jj(jt, bt, Kt);
              return mt.inProbe || Mj(tt, qt, Kt), Dt
            })
          }
        }(this, bt[0], qt), qt
      }))
    }

    function vj(tt, jt, bt, dt) {
      ij[tt] += dt, Rj < 32 && jt.bytes.length >= 1 << 20 && (Rj++, ut(`upload ${tt} #${jt.id} +${bt} ${dt} B`))
    }

    function Oj(tt) {
      if (!tt.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(tt) || /in uvec3 _p2vs_location0\b/.test(tt) ? "inst" : "tex"
    }

    function Sj(tt, jt, bt) {
      var dt;
      if (bt.checked) return;
      bt.checked = !0;
      const qt = tt.getProgramParameter(jt, nt.LINK_STATUS),
        Kt = (null !== (dt = tt.getProgramInfoLog(jt)) && void 0 !== dt ? dt : "").trim();
      var Wt;
      null === bt.terrain && qt || (Pt(`program ${Mt(bt)} ${null!==(Wt=bt.terrain)&&void 0!==Wt?Wt:"other"} link ${qt?"ok":"FAILED"}${Kt?`: ${gt(Kt,300)}`:""}`), Kt && ut(`program ${Mt(bt)} link log:\n${gt(Kt)}`))
    }

    function Mj(tt, jt, bt) {
      var dt;
      const qt = tt.getParameter(nt.CURRENT_PROGRAM),
        Kt = qt ? nj.get(qt) : void 0;
      if (!qt || !Kt) return;
      const Wt = null !== (dt = Kt.terrain) && void 0 !== dt ? dt : "other",
        {
          Dn: Dt,
          instances: Qt
        } = function(tt, jt) {
          switch (tt) {
            case "drawArrays":
              return {
                Dn: [
                  [jt[1], jt[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Dn: [
                  [jt[1], jt[2]]
                ], instances: jt[3]
              };
            case "drawElements":
              return {
                Dn: [
                  [0, jt[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Dn: [
                  [0, jt[1]]
                ], instances: jt[4]
              };
            case "multiDrawArraysWEBGL": {
              const tt = jt[1],
                bt = jt[3],
                dt = jt[2],
                qt = jt[4],
                Kt = [];
              for (let Wt = 0; Wt < jt[5]; Wt++) Kt.push([tt[dt + Wt], bt[qt + Wt]]);
              return {
                Dn: Kt,
                instances: 1
              }
            }
            default:
              return {
                Dn: [], instances: 0
              }
          }
        }(jt, bt),
        Ct = "inst" === Kt.terrain ? Qt : Dt.reduce(((tt, jt) => {
          let [, bt] = jt;
          return tt + bt
        }), 0) / 6;
      if (rj[Wt].draws++, rj[Wt].faces += Ct, null === Kt.terrain) return;
      if (mt.context = tt, !Kt.firstDraw) {
        Kt.firstDraw = !0, Sj(tt, qt, Kt), Hj || (Hj = !0, Pt(function(tt) {
          var jt;
          const bt = tt.getParameter(nt.DEPTH_FUNC),
            dt = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let qt = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in tt && tt.getParameter(nt.DRAW_FRAMEBUFFER_BINDING)) {
            const jt = tt;
            qt = jt.getFramebufferAttachmentParameter(nt.DRAW_FRAMEBUFFER, nt.DEPTH_ATTACHMENT, nt.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(jt.getFramebufferAttachmentParameter(nt.DRAW_FRAMEBUFFER,nt.DEPTH_ATTACHMENT,nt.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(jt.getFramebufferAttachmentParameter(nt.DRAW_FRAMEBUFFER,nt.DEPTH_ATTACHMENT,nt.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Kt = tt.getParameter(nt.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(jt=dt[bt])&&void 0!==jt?jt:`0x${bt.toString(16)}`} clear ${Kt}${516===bt||518===bt?" (reverse-Z)":""}, samples ${String(tt.getParameter(nt.SAMPLES))}, ${qt}`
        }(tt)));
        const bt = tt.getError();
        bt !== nt.NO_ERROR && oj.gl < Qj && (oj.gl++, Pt(`GL error 0x${bt.toString(16)} after program ${Mt(Kt)}'s first terrain draw (${jt})`))
      }
      const Jt = mt.pendingCheck;
      null !== Jt && (Jt.terrainDraws++, Jt.draws.length < Cj && Xt(tt, qt, Kt, jt, Dt, Qt))
    }
    let Hj = !1;
    const cj = new WeakSet;
    var sj = bt(5264),
      mj = bt(5483);
    const ej = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Uj = !1;
    const Gj = new WeakSet,
      xj = new WeakMap,
      hj = new WeakMap,
      Zj = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Pj = 0,
      uj = !1,
      gj = null,
      Xj = {
        draws: 0,
        faces: 0
      };

    function Ej(tt) {
      const jt = globalThis[tt];
      return null === jt || void 0 === jt ? void 0 : jt.prototype
    }

    function Fj(tt) {
      return tt && "function" === typeof tt[Symbol.iterator] ? [...tt].sort().join(" ") : ""
    }

    function yj(tt, jt) {
      const bt = null !== tt && void 0 !== tt ? tt : {},
        dt = null !== jt && void 0 !== jt ? jt : Object.keys(Object.getPrototypeOf(bt)).concat(Object.keys(bt));
      return [...new Set(dt)].filter((tt => "number" === typeof bt[tt])).map((tt => `${tt} ${String(bt[tt])}`)).join(", ")
    }

    function Lj(tt, jt) {
      var bt;
      const dt = null !== (bt = jt.vertex) && void 0 !== bt ? bt : {};
      if (dt.module && Gj.has(dt.module)) {
        var qt;
        const bt = String(null !== (qt = dt.entryPoint) && void 0 !== qt ? qt : "");
        if (bt.startsWith("vs_packed") && xj.set(tt, bt), !uj) {
          var Kt, Wt, Dt, Qt, Ct;
          uj = !0;
          const tt = null !== (Kt = jt.depthStencil) && void 0 !== Kt ? Kt : {},
            dt = null !== (Wt = jt.multisample) && void 0 !== Wt ? Wt : {},
            qt = String(null !== (Dt = tt.depthCompare) && void 0 !== Dt ? Dt : "");
          Pt(`WebGPU terrain pipeline ${bt}: depth ${String(null!==(Qt=tt.format)&&void 0!==Qt?Qt:"none")} ${qt}${qt.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Ct=dt.count)&&void 0!==Ct?Ct:1)}`)
        }
      }
    }

    function kj(tt) {
      Vj(tt, "setPipeline", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return hj.set(this, bt[0]), Jj(tt, this, bt)
      }));
      for (const jt of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"]) Vj(tt, jt, (tt => function() {
        const bt = hj.get(this),
          dt = bt ? xj.get(bt) : void 0;
        for (var qt = arguments.length, Kt = new Array(qt), Wt = 0; Wt < qt; Wt++) Kt[Wt] = arguments[Wt];
        return void 0 !== dt && fj(jt, dt, Kt), Jj(tt, this, Kt)
      }))
    }

    function fj(tt, jt, bt) {
      var dt;
      (Xj.draws++, "draw" === tt || "drawIndexed" === tt) && (Xj.faces += bt[0] * (null !== (dt = bt[1]) && void 0 !== dt ? dt : 1) / 6);
      if (null !== gj && gj.length < Cj) {
        const dt = ("draw" === tt ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === tt ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((jt, dt) => {
          const qt = tt.endsWith("Indirect") ? bt[1] : bt[dt];
          return `${jt} ${String(null!==qt&&void 0!==qt?qt:"instances"===jt?1:0)}`
        }));
        gj.push(`  ${jt} ${tt} ${dt.join(" ")}`)
      }
    }

    function wj() {
      if (Uj || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Uj = !0, Vj(Ej("GPU"), "requestAdapter", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return Jj(tt, this, bt).then((tt => {
          var jt;
          tt ? function(tt) {
            var jt;
            const bt = null !== (jt = tt.info) && void 0 !== jt ? jt : {};
            Pt(`WebGPU adapter ${["vendor","architecture","device","description"].map((tt=>{var jt;return`${tt} "${String(null!==(jt=bt[tt])&&void 0!==jt?jt:"")}"`})).join(" ")}${tt.isFallbackAdapter?" (fallback)":""}`), Pt(`WebGPU adapter features ${Fj(tt.features)}`), Pt(`WebGPU adapter limits ${yj(tt.limits,ej)}`), ut(`WebGPU adapter all limits ${yj(tt.limits,null)}`)
          }(tt) : Pt(`WebGPU requestAdapter(${JSON.stringify(null!==(jt=bt[0])&&void 0!==jt?jt:{})}) gave none`);
          return tt
        }))
      })), Vj(Ej("GPUAdapter"), "requestDevice", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return Jj(tt, this, bt).then((tt => (function(tt) {
          Pt(`WebGPU device features ${Fj(tt.features)}`), Pt(`WebGPU device limits ${yj(tt.limits,ej)}`), tt.addEventListener("uncapturederror", (tt => {
            if (Zj.uncaptured < Qj) {
              var jt, bt, dt;
              Zj.uncaptured++;
              const qt = tt.error;
              Pt(`WebGPU uncaptured ${null!==(jt=null===qt||void 0===qt||null===(bt=qt.constructor)||void 0===bt?void 0:bt.name)&&void 0!==jt?jt:"error"}: ${gt(String(null!==(dt=null===qt||void 0===qt?void 0:qt.message)&&void 0!==dt?dt:""),600)}`)
            }
          }));
          const jt = tt.lost;
          null === jt || void 0 === jt || jt.then((tt => {
            var jt;
            Pt(`WebGPU device lost (${String(tt.reason)}): ${gt(String(null!==(jt=tt.message)&&void 0!==jt?jt:""),600)}`)
          }))
        }(tt), tt)), (tt => {
          throw Pt(`WebGPU requestDevice failed: ${String(tt)}`), tt
        }))
      }));
      const tt = Ej("GPUDevice");
      Vj(tt, "createShaderModule", (tt => function() {
        for (var jt, bt, dt = arguments.length, qt = new Array(dt), Kt = 0; Kt < dt; Kt++) qt[Kt] = arguments[Kt];
        const Wt = Jj(tt, this, qt);
        return function(tt, jt) {
          const bt = jt.includes("decodeQuad");
          bt && Gj.add(tt);
          const dt = tt.getCompilationInfo;
          null === dt || void 0 === dt || dt.call(tt).then((tt => {
            if (0 === tt.messages.length && !bt) return;
            const jt = {};
            for (const bt of tt.messages) {
              var dt;
              jt[String(bt.type)] = (null !== (dt = jt[String(bt.type)]) && void 0 !== dt ? dt : 0) + 1
            }
            const qt = tt.messages.map((tt => `${String(tt.type)} ${String(tt.lineNum)}:${String(tt.linePos)} ${String(tt.message)}`)).join("\n");
            Zj.compile < Qj && (Zj.compile++, Pt(`WebGPU ${bt?"terrain ":""}shader module compiled: ${JSON.stringify(jt)}${qt?` first: ${gt(qt.split("\n")[0],300)}`:""}`)), qt && ut(`WebGPU shader module messages:\n${gt(qt)}`)
          }))
        }(Wt, String(null !== (jt = (null !== (bt = qt[0]) && void 0 !== bt ? bt : {}).code) && void 0 !== jt ? jt : "")), Wt
      })), Vj(tt, "createRenderPipeline", (tt => function() {
        for (var jt, bt = arguments.length, dt = new Array(bt), qt = 0; qt < bt; qt++) dt[qt] = arguments[qt];
        const Kt = Jj(tt, this, dt);
        return Lj(Kt, null !== (jt = dt[0]) && void 0 !== jt ? jt : {}), Kt
      })), Vj(tt, "createRenderPipelineAsync", (tt => function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return Jj(tt, this, bt).then((tt => {
          var jt;
          return Lj(tt, null !== (jt = bt[0]) && void 0 !== jt ? jt : {}), tt
        }), (tt => {
          var jt;
          throw function(tt, jt) {
            var bt, dt, qt;
            if (Zj.rejected >= Qj) return;
            Zj.rejected++;
            const {
              reason: Kt,
              message: Wt
            } = null !== jt && void 0 !== jt ? jt : {}, Dt = String(null !== (bt = (null !== (dt = tt.vertex) && void 0 !== dt ? dt : {}).entryPoint) && void 0 !== bt ? bt : "");
            Pt(`WebGPU pipeline "${String(null!==(qt=tt.label)&&void 0!==qt?qt:"")}" ${Dt} rejected (${String(null!==Kt&&void 0!==Kt?Kt:"no reason")}): ${gt(String(null!==Wt&&void 0!==Wt?Wt:jt),600)}`)
          }(null !== (jt = bt[0]) && void 0 !== jt ? jt : {}, tt), tt
        }))
      })), Vj(Ej("GPUCanvasContext"), "configure", (tt => function() {
        for (var jt, bt = arguments.length, dt = new Array(bt), qt = 0; qt < bt; qt++) dt[qt] = arguments[qt];
        const Kt = null !== (jt = dt[0]) && void 0 !== jt ? jt : {};
        var Wt, Dt;
        Pj++ < 3 && Pt(`WebGPU canvas ${String(Kt.format)} ${String(null!==(Wt=Kt.colorSpace)&&void 0!==Wt?Wt:"srgb")} alpha ${String(null!==(Dt=Kt.alphaMode)&&void 0!==Dt?Dt:"opaque")}`);
        return Jj(tt, this, dt)
      })), kj(Ej("GPURenderPassEncoder")), kj(Ej("GPURenderBundleEncoder"))
    }
    const Aj = 1e4,
      tb = 6e4,
      jb = 5e3,
      bb = 3e3,
      db = 100;
    let qb = null,
      Kb = !1,
      Wb = {
        ...sj.d
      },
      Db = !1,
      ab = null,
      Qb = 0,
      Cb = () => {};
    const Jb = new Promise((tt => {
      Cb = tt
    }));

    function Vb() {
      var tt;
      Kb || (Kb = !0, Wb = Object.assign(window.bloxdRenderDebug ??= {
        ...sj.d
      }, {
        faceCull: "0" === (0, Kt.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (tt = (0, Kt.m)("adrenoProbe")) && void 0 !== tt ? tt : ""
      }), Pt("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), pj || "undefined" === typeof window || (pj = !0, "undefined" !== typeof WebGL2RenderingContext && Nj(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Nj(WebGLRenderingContext.prototype, !1)), wj(), (0, Kt.d)("renderProbe", (() => {
        rb("console")
      })), nb(), setInterval(Rb, jb))
    }

    function pb(tt) {
      var jt, bt;
      Vb(), qb = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== jt ? jt : null;
      const dt = `, renderer param ${null!==(bt=(0,Kt.m)("renderer"))&&void 0!==bt?bt:"none"}, faceCull ${"0"===Wb.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Wb.adrenoProbe||"none"}`;
      Pt(`${(0,mj.b)(tt)}${null===tt?"":dt}`)
    }

    function Ib() {
      const tt = performance.now(),
        jt = Tb(Jb, Aj, tb).then((jt => rb(`${Math.round((performance.now()-tt)/1e3)} s after playable${jt?"":", no terrain drawn yet"}`)));
      (0, qt.b)(Pt, (async () => {
        await jt, await ab
      }))
    }
    async function Tb(tt, jt, bt) {
      const qt = (0, dt.b)(bt).then((() => !1));
      return await (0, dt.b)(jt), Promise.race([tt.then((() => !0)), qt])
    }

    function nb() {
      requestAnimationFrame((() => {
        Qb++, nb()
      }))
    }

    function ob() {
      var tt, jt, bt;
      if (Db) return;
      (Db = !0, Pt(`renderer caps ${null!==(tt=Wb.caps)&&void 0!==tt?tt:"(not noted)"}; terrain fetch ${null!==(jt=Wb.fetch)&&void 0!==jt?jt:"(not noted)"}`), Wb.adrenoProbe) && Pt(`adrenoProbe ${Wb.adrenoProbe} asked; in force (storage fetch only): ${null!==(bt=Wb.probe)&&void 0!==bt?bt:"(not noted)"}`);
      const dt = mt.context;
      if (dt) {
        for (const tt of function(tt) {
            var jt;
            const bt = [],
              dt = tt.getExtension("WEBGL_debug_renderer_info"),
              qt = dt ? tt.getParameter(dt.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Kt = dt ? tt.getParameter(dt.UNMASKED_RENDERER_WEBGL) : "(masked)";
            bt.push(`GL ${String(tt.getParameter(tt.VERSION))} | ${String(tt.getParameter(tt.SHADING_LANGUAGE_VERSION))} | ${String(tt.getParameter(tt.VENDOR))} / ${String(tt.getParameter(tt.RENDERER))}`), bt.push(`GL unmasked ${qt} / ${Kt}`);
            const Wt = [
              ["MAX_TEXTURE_SIZE", tt.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", tt.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", tt.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", tt.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", tt.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", tt.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", tt.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in tt && Wt.push(["MAX_UNIFORM_BLOCK_SIZE", tt.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", tt.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", tt.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", tt.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), bt.push(`GL limits ${Wt.map((jt=>{let[bt,dt]=jt;return`${bt} ${String(tt.getParameter(dt))}`})).join(", ")}`);
            const Dt = (jt, bt) => {
              const dt = tt.getShaderPrecisionFormat(jt, tt.HIGH_FLOAT),
                qt = tt.getShaderPrecisionFormat(jt, tt.HIGH_INT);
              return `${bt} highp float ${dt?`${dt.rangeMin}/${dt.rangeMax}/${dt.precision}`:"?"} int ${qt?`${qt.rangeMin}/${qt.rangeMax}/${qt.precision}`:"?"}`
            };
            bt.push(`GL precision ${Dt(tt.VERTEX_SHADER,"VS")}, ${Dt(tt.FRAGMENT_SHADER,"FS")}`);
            const Qt = tt.getContextAttributes();
            return bt.push(`GL context ${JSON.stringify(Qt)} drawingBuffer ${tt.drawingBufferWidth}x${tt.drawingBufferHeight}${"drawingBufferFormat"in tt?` format 0x${Number(tt.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in tt?` ${String(tt.drawingBufferColorSpace)}`:""}`), bt.push(`GL extensions ${(null!==(jt=tt.getSupportedExtensions())&&void 0!==jt?jt:[]).join(" ")}`), bt
          }(dt)) Pt(tt);
        ! function() {
          if (!mt.context) return;
          let tt = 0,
            jt = 0;
          for (const [bt, dt] of Ht) !dt.gl.isContextLost() && dt.gl.isProgram(bt) && (jt++, Sj(dt.gl, bt, dt), null !== dt.terrain && tt++);
          Pt(`programs: ${jt} live of ${Ht.length} linked, ${tt} packed terrain; CPU page copies ${Math.round(mt.shadowBytes/1048576)} MiB (${mt.uncopied} over budget)`)
        }()
      }
    }

    function rb(tt) {
      return ab ??= async function(tt) {
        ob(), "webgpu" === qb ? (ib(), "1" === Wb.slotCheck && Pt("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Wb.slotCheck = "1", await
          function(tt) {
            if (null !== gj) return Promise.resolve();
            const jt = [];
            return gj = jt, new Promise((bt => {
              setTimeout((() => {
                gj = null, Pt(`WebGPU draw ranges (${tt}): ${jt.length} terrain draws recorded in a second (first ${Cj}; bundles replay without new ones)`);
                for (const tt of jt) Pt(tt);
                bt()
              }), 1e3)
            }))
          }(tt), await async function() {
            if (await (0, sj.j)(Wb, "slotCheck", ["1"], bb, db), "1" === Wb.slotCheck) return void Pt(`slot check: no answer in ${bb} ms (only the storage fetch has one; a later answer logs on its own)`);
            ib()
          }()) : await Dj(tt);
        Pt(`check (${tt}) done: bloxdDebug.save() downloads it all`)
      }(tt).catch((jt => {
        Pt(`check (${tt}) failed: ${String(jt)}`)
      })).finally((() => {
        ab = null
      })), ab
    }

    function ib() {
      void 0 !== Wb.slotCheck && "1" !== Wb.slotCheck && (Pt(Wb.slotCheck), delete Wb.slotCheck)
    }

    function Rb() {
      const tt = tt => Qb ? (tt / Qb).toFixed(1) : "0",
        jt = function() {
          const tt = Xj;
          return Xj = {
            draws: 0,
            faces: 0
          }, tt
        }(),
        bt = function() {
          const tt = rj;
          return rj = {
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
          }, tt
        }(),
        dt = function() {
          const tt = ij;
          return ij = {
            buffer: 0,
            texture: 0
          }, tt
        }();
      ib(), ("webgpu" === qb ? jt.draws : bt.inst.draws + bt.tex.draws) > 0 && Cb();
      const qt = "webgpu" === qb ? [`terrain ${tt(jt.draws)} draws ${tt(jt.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((tt => bt[tt].draws > 0)).map((jt => `${jt} ${tt(bt[jt].draws)} draws ${tt(bt[jt].faces)} faces a frame`));
      Pt(`${Qb} frames: ${qt.join(", ")||"no draws"}; uploaded ${Math.round(dt.buffer/1024)} KiB to buffers, ${Math.round(dt.texture/1024)} KiB to data textures`), Qb = 0
    }
  },
  5483: (tt, jt, bt) => {
    function dt(tt) {
      if (null === tt) return "backend: none picked (no renderer build)";
      const jt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
      return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${jt}`
    }
    bt.d(jt, {
      b: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);