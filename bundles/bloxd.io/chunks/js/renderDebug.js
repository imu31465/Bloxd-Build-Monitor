export const id = 63;
export const ids = [63];
export const modules = {
  6957: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt
    });
    var Lt = ht(22),
      Rt = ht(26),
      At = ht(1516),
      bt = ht(2792);
    const Ut = 3e4,
      Gt = 1e3;

    function et() {
      return "visible" === document.visibilityState && "inGame" === Lt.b.get("gameState") && (0, At.A)()
    }

    function kt(tt, pt) {
      (0, bt.q)() || function(tt, pt, ht) {
        let Lt = 0;
        const Rt = setInterval((() => {
          pt() && (Lt += Gt, Lt >= tt && (clearInterval(Rt), ht()))
        }), Gt)
      }(Ut, et, (() => {
        pt().then((() => {
          tt(`saved for the player after ${Ut/1e3} s of play`), (0, bt.B)(), Rt.m.bm("chat", {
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
  6954: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      installRenderDebug: () => Np,
      renderDebugPlayable: () => xp,
      startRenderDebug: () => wp,
      waitForDraw: () => Hp
    });
    var Lt = ht(2270),
      Rt = ht(6957),
      At = ht(2792);
    const bt = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Ut(tt) {
      return 7 & tt
    }

    function Gt(tt) {
      return tt >>> 11 & 1
    }

    function et(tt) {
      return [1 + (tt >>> 18 & 63), 1 + (tt >>> 24 & 63)]
    }

    function kt(tt, pt) {
      const [ht, , Lt] = tt, Rt = Ut(Lt), At = function(tt, pt, ht) {
        return pt + (1 === (22 >>> tt & 1) ? 4 - ht : ht) & 3
      }(Rt, Gt(Lt), pt), bt = Rt >>> 1, [kt, mt] = et(ht), Tt = 1 === At || 2 === At ? kt : 0, Ot = At >= 2 ? mt : 0, rt = [63 & ht, ht >>> 6 & 63, ht >>> 12 & 63];
      return rt[2 === bt ? 0 : 2] += Tt, rt[1 === bt ? 0 : 1] += Ot, rt[1] += function(tt, pt, ht) {
        if (tt >>> 21 & 1) return 0;
        const Lt = pt >>> 1 !== 1;
        return (Lt ? ht >= 2 : 2 === pt) ? -(tt >>> 12 & 15) / 16 : Lt ? (tt >>> 24 & 15) / 16 : 0
      }(Lt, Rt, At), rt
    }

    function mt(tt) {
      const pt = Math.max(...et(tt[0]));
      return 1 === pt ? "1" : pt <= 4 ? "2-4" : pt <= 16 ? "5-16" : "17-64"
    }
    const Tt = 16;

    function Ot(tt) {
      let pt = 2166136261;
      for (let ht = 0; ht < tt.length; ht++) pt = Math.imul(pt ^ tt[ht], 16777619);
      return pt >>> 0
    }

    function rt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Lt = Math.max(0, pt - ht),
        Rt = Math.min(tt.length, pt + ht),
        At = [];
      for (let bt = Lt; bt < Rt; bt++) {
        const ht = tt[bt].toString(16).padStart(2, "0");
        At.push(bt === pt ? `[${ht}]` : ht)
      }
      return At.join(" ")
    }
    var ft = ht(6961);
    class Kt {
      constructor(tt, pt) {
        this.print = tt, this.now = pt, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.km = [], this.dropped = 0
      }
      line(tt) {
        const pt = this.now();
        if (pt - this.second >= 1e3 && (this.second = pt, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(tt);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${tt} (the last line here: the rest go to bloxdDebug.save())` : tt)
      }
      keep(tt) {
        this.sections++, this.store(tt)
      }
      store(tt) {
        this.km.push(`${new Date(Date.now()).toISOString()} ${tt}`), this.km.length > 2e4 && (this.km.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.km].join("\n")
      }
    }
    let it = null;

    function qt() {
      if (null === it) {
        const tt = new Kt((tt => {
          (0, At.j)("render", tt)
        }), (() => performance.now()));
        (0, At.g)("render", (() => tt.dump())), it = tt
      }
      return it
    }

    function ot(tt) {
      qt().line(tt)
    }

    function It(tt) {
      qt().keep(tt)
    }

    function Qt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return tt.length <= pt ? tt : `${tt.slice(0,pt)}... (${tt.length-pt} more characters)`
    }

    function Yt(tt, pt, ht, Lt, Rt, At) {
      const bt = ft.R.pendingCheck;
      if (null === bt) return;
      const Ut = "undefined" !== typeof WebGL2RenderingContext && tt instanceof WebGL2RenderingContext,
        Gt = {
          gl: tt,
          program: ht,
          call: Lt,
          CK: Rt,
          instances: At,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (bt.draws.push(Gt), Ut) try {
        const Lt = function(tt) {
          const pt = [],
            ht = new Map,
            Lt = Math.min(16, tt.getParameter(ft.p.MAX_VERTEX_ATTRIBS));
          for (let Rt = 0; Rt < Lt; Rt++) {
            if (!tt.getVertexAttrib(Rt, ft.p.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Lt = tt.getVertexAttrib(Rt, ft.p.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              At = tt.getVertexAttribOffset(Rt, ft.p.VERTEX_ATTRIB_ARRAY_POINTER),
              bt = tt.getVertexAttrib(Rt, ft.p.VERTEX_ATTRIB_ARRAY_STRIDE),
              Ut = tt.getVertexAttrib(Rt, ft.p.VERTEX_ATTRIB_ARRAY_SIZE),
              Gt = tt.getVertexAttrib(Rt, ft.p.VERTEX_ATTRIB_ARRAY_TYPE),
              et = "VERTEX_ATTRIB_ARRAY_INTEGER" in tt && tt.getVertexAttrib(Rt, ft.p.VERTEX_ATTRIB_ARRAY_INTEGER),
              kt = "VERTEX_ATTRIB_ARRAY_DIVISOR" in tt ? tt.getVertexAttrib(Rt, ft.p.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            ht.set(Rt, {
              buffer: Lt,
              offset: At,
              stride: bt
            }), pt.push(`@${Rt} buf#${(0,ft.V)(Lt)} +${At} stride ${bt} ${Ut}x0x${Gt.toString(16)}${et?" int":""} div ${kt}`)
          }
          return {
            lines: pt,
            byLocation: ht
          }
        }(tt);
        if (Gt.attributes = Lt.lines, "inst" === ht.terrain) {
          const {
            group: Rt,
            chunk: Ut
          } = function(tt, pt, ht) {
            const Lt = pt.get(ft.e),
              Rt = tt.getVertexAttrib(ft.e, ft.p.CURRENT_VERTEX_ATTRIB),
              At = Lt ? `+${Lt.offset}` : Rt ? Array.from(Rt).slice(0, 3).join(",") : "?";
            let bt = ht.groups.get(At);
            return void 0 === bt && (bt = ht.groups.size, ht.groups.set(At, bt)), {
              group: bt,
              chunk: At
            }
          }(tt, Lt.byLocation, bt);
          Gt.group = Rt, Gt.chunk = Ut;
          for (const tt of [ft.J, ft.s]) {
            var et;
            const pt = null === (et = Lt.byLocation.get(tt)) || void 0 === et ? void 0 : et.buffer;
            pt && Gt.pages.push({
              kind: "buf",
              buffer: pt
            })
          }! function(tt, pt, ht, Lt, Rt, At, bt) {
            const Ut = Lt.get(ft.J),
              Gt = bt.parts.get(At);
            if (void 0 === Gt && bt.parts.size >= ft.u) return;
            const et = Math.min(Rt, ft.E, ft.x - (null !== Gt && void 0 !== Gt ? Gt : 0));
            if (null === Ut || void 0 === Ut || !Ut.buffer || et <= 0) return;
            const kt = Bt(tt, pt, ht);
            if (!kt) return;
            const mt = Ut.stride || 12,
              Tt = lt(tt, Ut.buffer, Ut.offset, (et - 1) * mt + 12),
              Ot = new DataView(Tt.buffer),
              rt = function(tt, pt) {
                const ht = function(tt) {
                    const pt = dt.get(tt);
                    if (void 0 !== pt && (null === pt || tt.isProgram(pt))) return pt;
                    ft.R.inProbe = !0;
                    let ht = null;
                    try {
                      ht = Dt(tt, Xt, st, "fed", "the record feed")
                    } finally {
                      ft.R.inProbe = !1
                    }
                    return dt.set(tt, ht), ht
                  }(tt),
                  Lt = ht ? jt(tt, ht, pt, (() => {
                    tt.drawArraysInstanced(ft.p.POINTS, 0, 1, pt)
                  }), "decode probe input (the record feed)") : null;
                return Lt ? new Uint32Array(Lt.buffer) : null
              }(tt, et);
            rt || bt.fed.failed++;
            const Kt = jt(tt, kt, 4 * et, (() => {
              tt.drawArraysInstanced(ft.p.POINTS, 0, 4, et)
            }));
            if (!Kt) return;
            bt.parts.set(At, (null !== Gt && void 0 !== Gt ? Gt : 0) + et);
            for (let ft = 0; ft < et; ft++) {
              const tt = ft * mt,
                pt = [Ot.getUint32(tt, !0), Ot.getUint32(tt + 4, !0), Ot.getUint32(tt + 8, !0)],
                ht = rt ? [rt[3 * ft], rt[3 * ft + 1], rt[3 * ft + 2]] : pt;
              rt && (bt.fed.records++, ht.some(((tt, ht) => tt !== pt[ht])) && (bt.fed.differing++, bt.fed.first.length < 8 && bt.fed.first.push(`part ${At} instance ${ft}: fed ${ht.map(Ft).join(" ")} buffer ${pt.map(Ft).join(" ")}`)));
              for (let Lt = 0; Lt < 4; Lt++) {
                const tt = 3 * (4 * ft + Lt);
                bt.vertices.push({
                  record: ht,
                  slot: Lt,
                  group: At,
                  gpu: [Kt[tt], Kt[tt + 1], Kt[tt + 2]]
                })
              }
            }
          }(tt, pt, ht, Lt.byLocation, At, Rt, bt)
        } else {
          const Lt = Wt(tt, pt, 16),
            At = Wt(tt, pt, 8);
          for (const tt of [Lt, At]) tt && Gt.pages.push({
            kind: "tex",
            texture: tt
          });
          Lt && function(tt, pt, ht, Lt, Rt, At) {
            if (At.parts.size >= ft.u) return;
            const bt = Bt(tt, pt, ht);
            if (!bt) return;
            let Ut = 6 * ft.x;
            const Gt = [];
            for (const [Ot, rt] of Rt) {
              const tt = Math.min(rt, Ut, Math.max(6, 6 * Math.floor(ft.x / Rt.length)));
              tt > 0 && (Gt.push([Ot, tt]), Ut -= tt)
            }
            const et = Gt.reduce(((tt, pt) => {
                let [, ht] = pt;
                return tt + ht
              }), 0),
              kt = jt(tt, bt, et, (() => {
                for (const [pt, ht] of Gt) tt.drawArrays(ft.p.POINTS, pt, ht)
              }));
            if (!kt) return;
            let mt = 0;
            for (const [Ot, rt] of Gt) {
              const pt = Math.floor(Ot / 6),
                ht = Math.floor((Ot + rt - 1) / 6) - pt + 1,
                Rt = ut(tt, Lt, ft.m, pt, ht);
              for (let tt = Ot; tt < Ot + rt; tt++, mt++) {
                var Tt;
                const ht = 4 * (Math.floor(tt / 6) - pt),
                  Lt = [Rt[ht], Rt[ht + 1], Rt[ht + 2]];
                At.parts.set(Rt[ht + 3], (null !== (Tt = At.parts.get(Rt[ht + 3])) && void 0 !== Tt ? Tt : 0) + (tt % 6 === 0 ? 1 : 0)), At.vertices.push({
                  record: Lt,
                  slot: ft.i[tt % 6],
                  group: Rt[ht + 3],
                  gpu: [kt[3 * mt], kt[3 * mt + 1], kt[3 * mt + 2]]
                })
              }
            }
          }(tt, pt, ht, Lt, Rt, bt)
        }
      } catch (kt) {
        ot(`decode probe failed on program ${(0,ft.bb)(ht)}: ${String(kt)}`)
      }
    }

    function Bt(tt, pt, ht) {
      if (void 0 !== ht.probe) return ht.probe && Mt(tt, pt, ht.probe), ht.probe;
      ht.probe = null, ft.R.inProbe = !0;
      try {
        ht.probe = function(tt, pt) {
          return Dt(tt, (0, ft._)(pt.vertex), pt.fragment, ft.A, `program ${(0,ft.bb)(pt)}'s twin`)
        }(tt, ht)
      } finally {
        ft.R.inProbe = !1
      }
      return ht.probe && Mt(tt, pt, ht.probe), ht.probe
    }

    function Dt(tt, pt, ht, Lt, Rt) {
      const At = [tt.createShader(ft.p.VERTEX_SHADER), tt.createShader(ft.p.FRAGMENT_SHADER)],
        bt = tt.createProgram();
      if (!bt || !At[0] || !At[1]) return null;
      tt.shaderSource(At[0], pt), tt.shaderSource(At[1], ht);
      for (const Gt of At) tt.compileShader(Gt), tt.attachShader(bt, Gt);
      tt.transformFeedbackVaryings(bt, [Lt], ft.p.INTERLEAVED_ATTRIBS), tt.linkProgram(bt);
      for (const Gt of At) tt.deleteShader(Gt);
      var Ut;
      return tt.getProgramParameter(bt, ft.p.LINK_STATUS) ? bt : (ot(`decode probe: ${Rt} failed to link: ${Qt(null!==(Ut=tt.getProgramInfoLog(bt))&&void 0!==Ut?Ut:"",300)}`), tt.deleteProgram(bt), null)
    }

    function Mt(tt, pt, ht) {
      const Lt = tt.getProgramParameter(pt, ft.p.ACTIVE_UNIFORM_BLOCKS);
      for (let Ut = 0; Ut < Lt; Ut++) {
        const Lt = tt.getActiveUniformBlockName(pt, Ut),
          Rt = null === Lt ? ft.p.INVALID_INDEX : tt.getUniformBlockIndex(ht, Lt);
        Rt !== ft.p.INVALID_INDEX && tt.uniformBlockBinding(ht, Rt, tt.getActiveUniformBlockParameter(pt, Ut, ft.p.UNIFORM_BLOCK_BINDING))
      }
      const Rt = tt.getParameter(ft.p.CURRENT_PROGRAM);
      tt.useProgram(ht);
      const At = tt.getProgramParameter(pt, ft.p.ACTIVE_UNIFORMS),
        bt = tt.getActiveUniforms(pt, [...Array(At).keys()], ft.p.UNIFORM_BLOCK_INDEX);
      for (let Ut = 0; Ut < At; Ut++) {
        const Lt = tt.getActiveUniform(pt, Ut);
        if (!Lt || -1 !== bt[Ut]) continue;
        const Rt = Lt.name.replace(/\[0\]$/, "");
        for (let At = 0; At < Lt.size; At++) {
          const bt = Lt.size > 1 ? `${Rt}[${At}]` : Lt.name,
            Ut = tt.getUniformLocation(pt, bt),
            Gt = tt.getUniformLocation(ht, bt);
          Ut && Gt && Ct(tt, Gt, Lt.type, tt.getUniform(pt, Ut))
        }
      }
      tt.useProgram(Rt)
    }

    function Ct(tt, pt, ht, Lt) {
      const Rt = ArrayBuffer.isView(Lt) ? Array.from(Lt) : [Number(Lt)];
      switch (ht) {
        case ft.p.FLOAT:
          return void tt.uniform1f(pt, Rt[0]);
        case ft.p.FLOAT_VEC2:
          return void tt.uniform2fv(pt, Rt);
        case ft.p.FLOAT_VEC3:
          return void tt.uniform3fv(pt, Rt);
        case ft.p.FLOAT_VEC4:
          return void tt.uniform4fv(pt, Rt);
        case ft.p.FLOAT_MAT3:
          return void tt.uniformMatrix3fv(pt, !1, Rt);
        case ft.p.FLOAT_MAT4:
          return void tt.uniformMatrix4fv(pt, !1, Rt);
        case ft.p.UNSIGNED_INT:
          return void tt.uniform1ui(pt, Rt[0]);
        case ft.p.UNSIGNED_INT_VEC2:
          return void tt.uniform2uiv(pt, Rt);
        case ft.p.UNSIGNED_INT_VEC3:
          return void tt.uniform3uiv(pt, Rt);
        case ft.p.UNSIGNED_INT_VEC4:
          return void tt.uniform4uiv(pt, Rt);
        case ft.p.INT_VEC2:
          return void tt.uniform2iv(pt, Rt);
        case ft.p.INT_VEC3:
          return void tt.uniform3iv(pt, Rt);
        case ft.p.INT_VEC4:
          return void tt.uniform4iv(pt, Rt);
        default:
          tt.uniform1i(pt, Rt[0])
      }
    }

    function jt(tt, pt, ht, Lt) {
      let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const At = tt.getParameter(ft.p.CURRENT_PROGRAM),
        bt = tt.getParameter(ft.p.TRANSFORM_FEEDBACK_BINDING),
        Ut = tt.getParameter(ft.p.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Gt = tt.getParameter(ft.p.COPY_READ_BUFFER_BINDING),
        et = tt.isEnabled(ft.p.RASTERIZER_DISCARD),
        kt = tt.createTransformFeedback(),
        mt = tt.createBuffer();
      ft.R.inProbe = !0;
      try {
        const At = tt.getError();
        At !== ft.p.NO_ERROR && ot(`GL error 0x${At.toString(16)} pending before the decode probe (the renderer's)`), tt.useProgram(pt), tt.bindTransformFeedback(ft.p.TRANSFORM_FEEDBACK, kt), tt.bindBuffer(ft.p.TRANSFORM_FEEDBACK_BUFFER, mt), tt.bufferData(ft.p.TRANSFORM_FEEDBACK_BUFFER, 12 * ht, ft.p.STREAM_READ), tt.bindBufferBase(ft.p.TRANSFORM_FEEDBACK_BUFFER, 0, mt), tt.enable(ft.p.RASTERIZER_DISCARD), tt.beginTransformFeedback(ft.p.POINTS), Lt(), tt.endTransformFeedback(), tt.bindBufferBase(ft.p.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const bt = tt.getError();
        if (bt !== ft.p.NO_ERROR) return ot(`${Rt}: GL error 0x${bt.toString(16)} on the feedback draw`), null;
        const Ut = new Float32Array(3 * ht);
        return tt.bindBuffer(ft.p.COPY_READ_BUFFER, mt), tt.getBufferSubData(ft.p.COPY_READ_BUFFER, 0, Ut), Ut
      } finally {
        et || tt.disable(ft.p.RASTERIZER_DISCARD), tt.bindTransformFeedback(ft.p.TRANSFORM_FEEDBACK, bt), tt.bindBuffer(ft.p.TRANSFORM_FEEDBACK_BUFFER, Ut), tt.bindBuffer(ft.p.COPY_READ_BUFFER, Gt), tt.deleteTransformFeedback(kt), tt.deleteBuffer(mt), tt.useProgram(At), ft.R.inProbe = !1
      }
    }

    function lt(tt, pt, ht, Lt) {
      const Rt = tt.getParameter(ft.p.COPY_READ_BUFFER_BINDING),
        At = new Uint8Array(Lt);
      return tt.bindBuffer(ft.p.COPY_READ_BUFFER, pt), tt.getBufferSubData(ft.p.COPY_READ_BUFFER, ht, At), tt.bindBuffer(ft.p.COPY_READ_BUFFER, Rt), At
    }
    const Xt = `#version 300 es\nlayout(location = ${ft.J}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      st = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      dt = new WeakMap;

    function Wt(tt, pt, ht) {
      const Lt = tt.getProgramParameter(pt, ft.p.ACTIVE_UNIFORMS),
        Rt = tt.getParameter(ft.p.ACTIVE_TEXTURE);
      try {
        for (let Rt = 0; Rt < Lt; Rt++) {
          const Lt = tt.getActiveUniform(pt, Rt);
          if ((null === Lt || void 0 === Lt ? void 0 : Lt.type) !== ft.p.UNSIGNED_INT_SAMPLER_2D) continue;
          const At = tt.getUniformLocation(pt, Lt.name),
            bt = At ? tt.getUniform(pt, At) : -1;
          if (bt < 0) continue;
          tt.activeTexture(ft.p.TEXTURE0 + bt);
          const Ut = tt.getParameter(ft.p.TEXTURE_BINDING_2D);
          if (Ut && ft.N.get(Ut) === ht) return Ut
        }
        return null
      } finally {
        tt.activeTexture(Rt)
      }
    }

    function ut(tt, pt, ht, Lt, Rt) {
      const At = new Uint32Array(4 * Rt),
        bt = tt.getParameter(ft.p.READ_FRAMEBUFFER_BINDING),
        Ut = tt.createFramebuffer();
      tt.bindFramebuffer(ft.p.READ_FRAMEBUFFER, Ut), tt.framebufferTexture2D(ft.p.READ_FRAMEBUFFER, ft.p.COLOR_ATTACHMENT0, ft.p.TEXTURE_2D, pt, 0);
      try {
        let pt = 0;
        for (; pt < Rt;) {
          const bt = Lt + pt,
            Ut = bt % ht,
            Gt = Math.min(Rt - pt, ht - Ut);
          tt.readPixels(Ut, Math.floor(bt / ht), Gt, 1, ft.p.RGBA_INTEGER, ft.p.UNSIGNED_INT, At.subarray(4 * pt, 4 * (pt + Gt))), pt += Gt
        }
      } finally {
        tt.bindFramebuffer(ft.p.READ_FRAMEBUFFER, bt), tt.deleteFramebuffer(Ut)
      }
      return At
    }

    function Pt(tt, pt, ht) {
      let Lt = 0,
        Rt = 0;
      for (let Gt = 0; Gt < pt.bytes.length; Gt += ft.r) {
        Lt++;
        const tt = Math.min(Gt + ft.r, pt.bytes.length);
        Ot(pt.bytes.subarray(Gt, tt)) !== Ot(ht.subarray(Gt, tt)) && Rt++
      }
      const At = `${tt} ${pt.bytes.length} B cpu ${Ot(pt.bytes).toString(16)} gpu ${Ot(ht).toString(16)}, ${Rt}/${Lt} blocks differ${pt.missed?`, ${pt.missed} GPU-side writes uncopied`:""}`;
      if (0 === Rt) return At;
      const {
        count: bt,
        offsets: Ut
      } = function(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Lt = Math.min(tt.length, pt.length);
        let Rt = Math.abs(tt.length - pt.length);
        const At = [];
        for (let bt = 0; bt < Lt; bt++) tt[bt] !== pt[bt] && (Rt++, At.length < ht && At.push(bt));
        return {
          count: Rt,
          offsets: At
        }
      }(pt.bytes, ht);
      return It([`${At}: ${bt} bytes differ`, ...Ut.map((tt => `  +${tt}: cpu ${rt(pt.bytes,tt)} | gpu ${rt(ht,tt)}`))].join("\n")), `${At}: ${bt} bytes differ, first at ${Ut.join(", ")} (context in the saved file)`
    }

    function gt(tt) {
      if (0 === tt.vertices.length) return void ot(`decode probe (${tt.reason}): no terrain draw probed (${tt.draws.length} seen)`);
      const pt = function(tt) {
          const pt = new Map;
          for (const Lt of tt) {
            const tt = pt.get(Lt.group);
            tt ? tt.push(Lt) : pt.set(Lt.group, [Lt])
          }
          const ht = {
            vertices: tt.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Lt, Rt] of pt) {
            const tt = new Map,
              pt = Rt.map((pt => {
                const ht = kt(pt.record, pt.slot),
                  Lt = [pt.gpu[0] - ht[0], pt.gpu[1] - ht[1], pt.gpu[2] - ht[2]],
                  Rt = Lt.map((tt => Math.round(64 * tt))).join(","),
                  At = tt.get(Rt);
                return At ? At.count++ : tt.set(Rt, {
                  count: 1,
                  offset: Lt
                }), ht
              }));
            let At = [0, 0, 0],
              bt = 0;
            for (const ht of tt.values()) ht.count > bt && (bt = ht.count, At = ht.offset);
            ht.translations.set(Lt, At), Rt.forEach(((tt, Lt) => {
              var Rt;
              const bt = [pt[Lt][0] + At[0], pt[Lt][1] + At[1], pt[Lt][2] + At[2]];
              if (bt.every(((pt, ht) => {
                  return Lt = tt.gpu[ht], Rt = pt, Math.abs(Lt - Rt) <= Math.max(.001, 1e-6 * Math.abs(Rt));
                  var Lt, Rt
                }))) return;
              ht.mismatches++, ht.byDirection[Ut(tt.record[2])]++, ht.byDiagonal[Gt(tt.record[2])]++;
              const et = mt(tt.record);
              ht.byBand[et] = (null !== (Rt = ht.byBand[et]) && void 0 !== Rt ? Rt : 0) + 1, ht.first.length < Tt && ht.first.push({
                ...tt,
                expected: bt
              })
            }))
          }
          return ht
        }(tt.vertices),
        ht = pt.byDirection.map(((tt, pt) => tt ? `${bt[pt]} ${tt}` : "")).filter(Boolean).join(" "),
        Lt = Object.entries(pt.byBand).map((tt => {
          let [pt, ht] = tt;
          return `${pt}: ${ht}`
        })).join(" ");
      if (ot(`decode probe (${tt.reason}): ${pt.mismatches}/${pt.vertices} vertices differ from the CPU decode over ${tt.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (pt.mismatches ? ` by direction [${ht}] diagonal [0: ${pt.byDiagonal[0]} 1: ${pt.byDiagonal[1]}] extent [${Lt}]` : "")), tt.fed.records > 0 || tt.fed.failed > 0) {
        ot(`decode probe input: ${tt.fed.differing}/${tt.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (tt.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (tt.fed.failed ? `; the feed failed on ${tt.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const pt of tt.fed.first) ot(`  ${pt}`)
      }
      for (const Rt of pt.first) {
        const [tt, pt, ht] = Rt.record;
        ot(`  mismatch part ${Rt.group} r0 ${tt.toString(16)} r1 ${pt.toString(16)} r2 ${ht.toString(16)} slot ${Rt.slot} (${bt[Ut(ht)]}): expected ${Rt.expected.map(nt).join(",")} gpu ${Rt.gpu.map(nt).join(",")}`)
      }
      It(`decode probe translations: ${[...pt.translations].map((tt=>{let[pt,ht]=tt;return`${pt}: ${ht.map(nt).join(",")}`})).join("; ")}`)
    }

    function Ft(tt) {
      return tt.toString(16)
    }

    function nt(tt) {
      return Number.isInteger(tt) ? String(tt) : tt.toFixed(3)
    }

    function vt(tt) {
      return null !== ft.R.pendingCheck ? Promise.resolve() : new Promise((pt => {
        let ht = !1;
        const Lt = {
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
        ft.R.pendingCheck = Lt;
        const Rt = () => {
            ft.R.pendingCheck = null;
            try {
              ! function(tt) {
                ot(`draw ranges (${tt.reason}): ${tt.terrainDraws} terrain draws in the frame, the first ${tt.draws.length} here`);
                for (const pt of tt.draws) {
                  const tt = pt.CK.slice(0, 8).map((tt => {
                      let [pt, ht] = tt;
                      return `${pt}+${ht}`
                    })).join(" "),
                    ht = pt.CK.length > 8 ? ` (+${pt.CK.length-8} ranges)` : "";
                  ot(`  ${(0,ft.bb)(pt.program)} ${pt.program.terrain} ${pt.call} ${tt}${ht} x${pt.instances}${pt.group>=0?` part ${pt.group} chunk ${pt.chunk}`:""} | ${pt.attributes.join(" | ")}`)
                }
              }(Lt), gt(Lt);
              Lt.draws.some((tt => "undefined" !== typeof WebGL2RenderingContext && tt.gl instanceof WebGL2RenderingContext)) || 0 === Lt.draws.length ? function(tt) {
                const pt = [],
                  ht = new Map;
                for (const Lt of tt)
                  if ("undefined" !== typeof WebGL2RenderingContext && Lt.gl instanceof WebGL2RenderingContext)
                    for (const tt of Lt.pages) ht.set("buf" === tt.kind ? tt.buffer : tt.texture, {
                      page: tt,
                      gl: Lt.gl
                    });
                for (const [Lt, {
                    page: Rt,
                    gl: At
                  }] of ht) {
                  const tt = ft.eb.get(Lt);
                  if (!tt) {
                    pt.push(`${Rt.kind}#${(0,ft.V)(Lt)}: no CPU copy (${ft.R.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Rt.kind) {
                    pt.push(Pt(`buf#${tt.id}`, tt, lt(At, Rt.buffer, 0, tt.bytes.length)));
                    continue
                  }
                  const ht = ut(At, Rt.texture, tt.width, 0, tt.width * tt.height),
                    bt = 16 === tt.texelBytes ? new Uint8Array(ht.buffer) : new Uint8Array(new Uint16Array(ht).buffer);
                  pt.push(Pt(`tex#${tt.id} (${16===tt.texelBytes?"records":"light"})`, tt, bt))
                }
                for (const Lt of pt) ot(`page readback ${Lt}`)
              }(Lt.draws) : ot("page readback: none on WebGL1 (no buffer readback)")
            } catch (tt) {
              ot(`check failed: ${String(tt)}`)
            }
            pt()
          },
          At = () => {
            if (Lt.draws.length > 0 && !ht) return ht = !0, void setTimeout(Rt, 0);
            ht || requestAnimationFrame(At)
          };
        requestAnimationFrame(At), setTimeout((() => {
          ht || (ht = !0, Rt())
        }), 5e3)
      }))
    }
    var Zt = ht(6967);
    let yt = !1;
    const Nt = new WeakMap,
      wt = new WeakMap,
      xt = new WeakMap,
      Ht = {
        gl: 0,
        lost: 0
      };
    let Vt = {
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
      ct = {
        buffer: 0,
        texture: 0
      },
      zt = 0;

    function Et(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (tt instanceof ArrayBuffer) return new Uint8Array(tt, pt, ht || void 0);
      if (!ArrayBuffer.isView(tt)) return null;
      const Lt = "BYTES_PER_ELEMENT" in tt ? tt.BYTES_PER_ELEMENT : 1,
        Rt = tt.byteOffset + pt * Lt,
        At = ht ? ht * Lt : tt.byteLength - pt * Lt;
      return new Uint8Array(tt.buffer, Rt, Math.max(0, At))
    }

    function St(tt, pt) {
      const ht = function(tt) {
        switch (tt) {
          case ft.p.ARRAY_BUFFER:
            return ft.p.ARRAY_BUFFER_BINDING;
          case ft.p.ELEMENT_ARRAY_BUFFER:
            return ft.p.ELEMENT_ARRAY_BUFFER_BINDING;
          case ft.p.COPY_READ_BUFFER:
            return ft.p.COPY_READ_BUFFER_BINDING;
          case ft.p.COPY_WRITE_BUFFER:
            return ft.p.COPY_WRITE_BUFFER_BINDING;
          case ft.p.UNIFORM_BUFFER:
            return ft.p.UNIFORM_BUFFER_BINDING;
          case ft.p.PIXEL_UNPACK_BUFFER:
            return ft.p.PIXEL_UNPACK_BUFFER_BINDING;
          case ft.p.TRANSFORM_FEEDBACK_BUFFER:
            return ft.p.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(pt);
      return ht ? tt.getParameter(ht) : null
    }

    function Jt(tt) {
      const pt = ft.eb.get(tt);
      pt && (ft.R.shadowBytes -= pt.bytes.length, ft.eb.delete(tt))
    }

    function tp(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Jt(tt), ft.R.shadowBytes + pt > ft.K ? ft.R.uncopied++ : (ft.R.shadowBytes += pt, ft.eb.set(tt, {
        id: (0, ft.V)(tt),
        bytes: new Uint8Array(pt),
        width: ht,
        height: Lt,
        texelBytes: Rt,
        missed: 0
      }))
    }

    function pp(tt, pt) {
      for (const ht of ["deleteBuffer", "deleteTexture"])(0, Zt.i)(tt, ht, (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return ht[0] && Jt(ht[0]), (0, Zt.g)(tt, this, ht)
      }));
      (0, Zt.i)(tt, "shaderSource", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return ht[0] && "string" === typeof ht[1] && Nt.set(ht[0], ht[1]), (0, Zt.g)(tt, this, ht)
      })), (0, Zt.i)(tt, "attachShader", (tt => function() {
        for (var pt, ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
        const At = Lt[0],
          bt = null !== (pt = wt.get(At)) && void 0 !== pt ? pt : [];
        return bt.push(Lt[1]), wt.set(At, bt), (0, Zt.g)(tt, this, Lt)
      })), (0, Zt.i)(tt, "linkProgram", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = (0, Zt.g)(tt, this, ht);
        return ft.R.inProbe || function(tt, pt) {
          var ht, Lt, Rt;
          "undefined" !== typeof HTMLCanvasElement && tt.canvas instanceof HTMLCanvasElement && function(tt) {
            if (Up.has(tt)) return;
            Up.add(tt);
            for (const pt of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) tt.addEventListener(pt, (tt => {
              Ht.lost < Zt.b && (Ht.lost++, ot(`${pt}${"statusMessage"in tt?`: ${String(tt.statusMessage)}`:""}`))
            }))
          }(tt.canvas);
          ft.R.context ??= tt;
          const At = null !== (ht = wt.get(pt)) && void 0 !== ht ? ht : [];
          let bt = "",
            Ut = "";
          for (const kt of At) {
            var Gt;
            const tt = null !== (Gt = Nt.get(kt)) && void 0 !== Gt ? Gt : "";
            /\bgl_Position\b/.test(tt) ? bt = tt : Ut = tt
          }
          const et = {
            id: (0, ft.V)(pt),
            name: null !== (Lt = null === (Rt = ft.G.exec(bt)) || void 0 === Rt ? void 0 : Rt[1]) && void 0 !== Lt ? Lt : null,
            gl: tt,
            vertex: bt,
            fragment: Ut,
            terrain: Lp(bt),
            checked: !1,
            firstDraw: !1
          };
          if (xt.set(pt, et), ft.Y.push([pt, et]), null !== et.terrain) {
            const pt = At.map((pt => {
              var ht;
              return null !== (ht = tt.getShaderInfoLog(pt)) && void 0 !== ht ? ht : ""
            })).filter((tt => "" !== tt.trim()));
            pt.length > 0 && It(`program ${(0,ft.bb)(et)} (${et.terrain}) shader logs:\n${Qt(pt.join("\n"))}`)
          }
        }(this, ht[0]), Rt
      })), (0, Zt.i)(tt, "bufferData", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = (0, Zt.g)(tt, this, ht);
        if (!ft.R.inProbe) {
          const tt = St(this, ht[0]);
          if (tt) {
            var At, bt, Ut;
            const pt = "number" === typeof ht[1] ? null : Et(ht[1], null !== (At = ht[3]) && void 0 !== At ? At : 0, null !== (bt = ht[4]) && void 0 !== bt ? bt : 0);
            var Gt;
            if (tp(tt, "number" === typeof ht[1] ? ht[1] : null !== (Ut = null === pt || void 0 === pt ? void 0 : pt.length) && void 0 !== Ut ? Ut : 0), pt) null === (Gt = ft.eb.get(tt)) || void 0 === Gt || Gt.bytes.set(pt)
          }
        }
        return Rt
      })), (0, Zt.i)(tt, "bufferSubData", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = (0, Zt.g)(tt, this, ht);
        if (!ft.R.inProbe) {
          var At, bt;
          const tt = St(this, ht[0]),
            pt = tt ? ft.eb.get(tt) : void 0,
            Lt = Et(ht[2], null !== (At = ht[3]) && void 0 !== At ? At : 0, null !== (bt = ht[4]) && void 0 !== bt ? bt : 0);
          if (pt && Lt) {
            const tt = ht[1];
            pt.bytes.set(Lt.subarray(0, Math.max(0, pt.bytes.length - tt)), tt), hp("buffer", pt, tt, Lt.length)
          }
        }
        return Rt
      })), pt && ((0, Zt.i)(tt, "copyBufferSubData", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = (0, Zt.g)(tt, this, ht);
        if (!ft.R.inProbe) {
          const [tt, pt, Lt, Rt, At] = ht, bt = St(this, tt), Ut = St(this, pt), Gt = bt ? ft.eb.get(bt) : void 0, et = Ut ? ft.eb.get(Ut) : void 0;
          et && (Gt ? et.bytes.set(Gt.bytes.slice(Lt, Lt + At), Rt) : et.missed++)
        }
        return Rt
      })), (0, Zt.i)(tt, "texStorage2D", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = (0, Zt.g)(tt, this, ht),
          [, , At, bt, Ut] = ht;
        if (!ft.R.inProbe && (At === ft.p.RGBA32UI || At === ft.p.RGBA16UI)) {
          const tt = this.getParameter(ft.p.TEXTURE_BINDING_2D),
            pt = At === ft.p.RGBA32UI ? 16 : 8;
          tt && (ft.N.set(tt, pt), tp(tt, bt * Ut * pt, bt, Ut, pt))
        }
        return Rt
      })), (0, Zt.i)(tt, "texSubImage2D", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = (0, Zt.g)(tt, this, ht);
        return !ft.R.inProbe && ht.length >= 9 && ht[0] === ft.p.TEXTURE_2D && 0 === ht[1] && function(tt, pt) {
          var ht;
          const Lt = tt.getParameter(ft.p.TEXTURE_BINDING_2D),
            Rt = Lt ? ft.eb.get(Lt) : void 0;
          if (!Rt) return;
          const [, , At, bt, Ut, Gt] = pt;
          let et = Et(pt[8], null !== (ht = pt[9]) && void 0 !== ht ? ht : 0);
          if (null === et && "number" === typeof pt[8]) {
            const ht = St(tt, ft.p.PIXEL_UNPACK_BUFFER),
              Lt = ht ? ft.eb.get(ht) : void 0;
            et = Lt ? Lt.bytes.subarray(pt[8]) : null
          }
          if (null === et) return void Rt.missed++;
          const kt = tt.getParameter(ft.p.UNPACK_ROW_LENGTH) || Ut,
            mt = tt.getParameter(ft.p.UNPACK_SKIP_ROWS),
            Tt = tt.getParameter(ft.p.UNPACK_SKIP_PIXELS),
            Ot = Rt.texelBytes;
          for (let rt = 0; rt < Gt; rt++) {
            const tt = ((mt + rt) * kt + Tt) * Ot,
              pt = ((bt + rt) * Rt.width + At) * Ot;
            Rt.bytes.set(et.subarray(tt, tt + Ut * Ot), pt)
          }
          hp("texture", Rt, (bt * Rt.width + At) * Ot, Ut * Gt * Ot)
        }(this, ht), Rt
      })), (0, Zt.i)(tt, "copyTexSubImage2D", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = ht[0] === ft.p.TEXTURE_2D ? this.getParameter(ft.p.TEXTURE_BINDING_2D) : null,
          At = Rt ? ft.eb.get(Rt) : void 0;
        return At && At.missed++, (0, Zt.g)(tt, this, ht)
      })));
      for (const ht of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Zt.i)(tt, ht, (tt => function() {
        for (var pt = arguments.length, Lt = new Array(pt), Rt = 0; Rt < pt; Rt++) Lt[Rt] = arguments[Rt];
        const At = (0, Zt.g)(tt, this, Lt);
        return ft.R.inProbe || Ap(this, ht, Lt), At
      }));
      (0, Zt.i)(tt, "getExtension", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        const Rt = (0, Zt.g)(tt, this, ht);
        return Rt && "object" === typeof Rt && function(tt, pt, ht) {
          const Lt = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(pt in Lt) || ht.bloxdRenderDebug) return;
          ht.bloxdRenderDebug = !0;
          for (const Rt of Lt[pt]) {
            const pt = ht[Rt];
            "function" === typeof pt && (ht[Rt] = function() {
              for (var Lt = arguments.length, At = new Array(Lt), bt = 0; bt < Lt; bt++) At[bt] = arguments[bt];
              const Ut = (0, Zt.g)(pt, ht, At);
              return ft.R.inProbe || Ap(tt, Rt, At), Ut
            })
          }
        }(this, ht[0], Rt), Rt
      }))
    }

    function hp(tt, pt, ht, Lt) {
      ct[tt] += Lt, zt < 32 && pt.bytes.length >= 1 << 20 && (zt++, It(`upload ${tt} #${pt.id} +${ht} ${Lt} B`))
    }

    function Lp(tt) {
      if (!tt.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(tt) || /in uvec3 _p2vs_location0\b/.test(tt) ? "inst" : "tex"
    }

    function Rp(tt, pt, ht) {
      var Lt;
      if (ht.checked) return;
      ht.checked = !0;
      const Rt = tt.getProgramParameter(pt, ft.p.LINK_STATUS),
        At = (null !== (Lt = tt.getProgramInfoLog(pt)) && void 0 !== Lt ? Lt : "").trim();
      var bt;
      null === ht.terrain && Rt || (ot(`program ${(0,ft.bb)(ht)} ${null!==(bt=ht.terrain)&&void 0!==bt?bt:"other"} link ${Rt?"ok":"FAILED"}${At?`: ${Qt(At,300)}`:""}`), At && It(`program ${(0,ft.bb)(ht)} link log:\n${Qt(At)}`))
    }

    function Ap(tt, pt, ht) {
      var Lt;
      const Rt = tt.getParameter(ft.p.CURRENT_PROGRAM),
        At = Rt ? xt.get(Rt) : void 0;
      if (!Rt || !At) return;
      const bt = null !== (Lt = At.terrain) && void 0 !== Lt ? Lt : "other",
        {
          CK: Ut,
          instances: Gt
        } = function(tt, pt) {
          switch (tt) {
            case "drawArrays":
              return {
                CK: [
                  [pt[1], pt[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                CK: [
                  [pt[1], pt[2]]
                ], instances: pt[3]
              };
            case "drawElements":
              return {
                CK: [
                  [0, pt[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                CK: [
                  [0, pt[1]]
                ], instances: pt[4]
              };
            case "multiDrawArraysWEBGL": {
              const tt = pt[1],
                ht = pt[3],
                Lt = pt[2],
                Rt = pt[4],
                At = [];
              for (let bt = 0; bt < pt[5]; bt++) At.push([tt[Lt + bt], ht[Rt + bt]]);
              return {
                CK: At,
                instances: 1
              }
            }
            default:
              return {
                CK: [], instances: 0
              }
          }
        }(pt, ht),
        et = "inst" === At.terrain ? Gt : Ut.reduce(((tt, pt) => {
          let [, ht] = pt;
          return tt + ht
        }), 0) / 6;
      if (Vt[bt].draws++, Vt[bt].faces += et, null === At.terrain) return;
      if (ft.R.context = tt, !At.firstDraw) {
        At.firstDraw = !0, Rp(tt, Rt, At), bp || (bp = !0, ot(function(tt) {
          var pt;
          const ht = tt.getParameter(ft.p.DEPTH_FUNC),
            Lt = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Rt = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in tt && tt.getParameter(ft.p.DRAW_FRAMEBUFFER_BINDING)) {
            const pt = tt;
            Rt = pt.getFramebufferAttachmentParameter(ft.p.DRAW_FRAMEBUFFER, ft.p.DEPTH_ATTACHMENT, ft.p.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(pt.getFramebufferAttachmentParameter(ft.p.DRAW_FRAMEBUFFER,ft.p.DEPTH_ATTACHMENT,ft.p.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(pt.getFramebufferAttachmentParameter(ft.p.DRAW_FRAMEBUFFER,ft.p.DEPTH_ATTACHMENT,ft.p.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const At = tt.getParameter(ft.p.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(pt=Lt[ht])&&void 0!==pt?pt:`0x${ht.toString(16)}`} clear ${At}${516===ht||518===ht?" (reverse-Z)":""}, samples ${String(tt.getParameter(ft.p.SAMPLES))}, ${Rt}`
        }(tt)));
        const ht = tt.getError();
        ht !== ft.p.NO_ERROR && Ht.gl < Zt.b && (Ht.gl++, ot(`GL error 0x${ht.toString(16)} after program ${(0,ft.bb)(At)}'s first terrain draw (${pt})`))
      }
      const kt = ft.R.pendingCheck;
      null !== kt && (kt.terrainDraws++, kt.draws.length < Zt.f && Yt(tt, Rt, At, pt, Ut, Gt))
    }
    let bp = !1;
    const Up = new WeakSet;
    var Gp = ht(6417),
      ep = ht(6993);
    const kp = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let mp = !1;
    const Tp = new WeakSet,
      Op = new WeakMap,
      rp = new WeakMap,
      fp = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Kp = 0,
      ip = !1,
      qp = null,
      op = {
        draws: 0,
        faces: 0
      };

    function Ip(tt) {
      const pt = globalThis[tt];
      return null === pt || void 0 === pt ? void 0 : pt.prototype
    }

    function Qp(tt) {
      return tt && "function" === typeof tt[Symbol.iterator] ? [...tt].sort().join(" ") : ""
    }

    function Yp(tt, pt) {
      const ht = null !== tt && void 0 !== tt ? tt : {},
        Lt = null !== pt && void 0 !== pt ? pt : Object.keys(Object.getPrototypeOf(ht)).concat(Object.keys(ht));
      return [...new Set(Lt)].filter((tt => "number" === typeof ht[tt])).map((tt => `${tt} ${String(ht[tt])}`)).join(", ")
    }

    function Bp(tt, pt) {
      var ht;
      const Lt = null !== (ht = pt.vertex) && void 0 !== ht ? ht : {};
      if (Lt.module && Tp.has(Lt.module)) {
        var Rt;
        const ht = String(null !== (Rt = Lt.entryPoint) && void 0 !== Rt ? Rt : "");
        if (ht.startsWith("vs_packed") && Op.set(tt, ht), !ip) {
          var At, bt, Ut, Gt, et;
          ip = !0;
          const tt = null !== (At = pt.depthStencil) && void 0 !== At ? At : {},
            Lt = null !== (bt = pt.multisample) && void 0 !== bt ? bt : {},
            Rt = String(null !== (Ut = tt.depthCompare) && void 0 !== Ut ? Ut : "");
          ot(`WebGPU terrain pipeline ${ht}: depth ${String(null!==(Gt=tt.format)&&void 0!==Gt?Gt:"none")} ${Rt}${Rt.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(et=Lt.count)&&void 0!==et?et:1)}`)
        }
      }
    }

    function Dp(tt) {
      (0, Zt.i)(tt, "setPipeline", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return rp.set(this, ht[0]), (0, Zt.g)(tt, this, ht)
      }));
      for (const pt of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Zt.i)(tt, pt, (tt => function() {
        const ht = rp.get(this),
          Lt = ht ? Op.get(ht) : void 0;
        for (var Rt = arguments.length, At = new Array(Rt), bt = 0; bt < Rt; bt++) At[bt] = arguments[bt];
        return void 0 !== Lt && Mp(pt, Lt, At), (0, Zt.g)(tt, this, At)
      }))
    }

    function Mp(tt, pt, ht) {
      var Lt;
      (op.draws++, "draw" === tt || "drawIndexed" === tt) && (op.faces += ht[0] * (null !== (Lt = ht[1]) && void 0 !== Lt ? Lt : 1) / 6);
      if (null !== qp && qp.length < Zt.f) {
        const Lt = ("draw" === tt ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === tt ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((pt, Lt) => {
          const Rt = tt.endsWith("Indirect") ? ht[1] : ht[Lt];
          return `${pt} ${String(null!==Rt&&void 0!==Rt?Rt:"instances"===pt?1:0)}`
        }));
        qp.push(`  ${pt} ${tt} ${Lt.join(" ")}`)
      }
    }

    function Cp() {
      if (mp || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      mp = !0, (0, Zt.i)(Ip("GPU"), "requestAdapter", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return (0, Zt.g)(tt, this, ht).then((tt => {
          var pt;
          tt ? function(tt) {
            var pt;
            const ht = null !== (pt = tt.info) && void 0 !== pt ? pt : {};
            ot(`WebGPU adapter ${["vendor","architecture","device","description"].map((tt=>{var pt;return`${tt} "${String(null!==(pt=ht[tt])&&void 0!==pt?pt:"")}"`})).join(" ")}${tt.isFallbackAdapter?" (fallback)":""}`), ot(`WebGPU adapter features ${Qp(tt.features)}`), ot(`WebGPU adapter limits ${Yp(tt.limits,kp)}`), It(`WebGPU adapter all limits ${Yp(tt.limits,null)}`)
          }(tt) : ot(`WebGPU requestAdapter(${JSON.stringify(null!==(pt=ht[0])&&void 0!==pt?pt:{})}) gave none`);
          return tt
        }))
      })), (0, Zt.i)(Ip("GPUAdapter"), "requestDevice", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return (0, Zt.g)(tt, this, ht).then((tt => (function(tt) {
          ot(`WebGPU device features ${Qp(tt.features)}`), ot(`WebGPU device limits ${Yp(tt.limits,kp)}`), tt.addEventListener("uncapturederror", (tt => {
            if (fp.uncaptured < Zt.b) {
              var pt, ht, Lt;
              fp.uncaptured++;
              const Rt = tt.error;
              ot(`WebGPU uncaptured ${null!==(pt=null===Rt||void 0===Rt||null===(ht=Rt.constructor)||void 0===ht?void 0:ht.name)&&void 0!==pt?pt:"error"}: ${Qt(String(null!==(Lt=null===Rt||void 0===Rt?void 0:Rt.message)&&void 0!==Lt?Lt:""),600)}`)
            }
          }));
          const pt = tt.lost;
          null === pt || void 0 === pt || pt.then((tt => {
            var pt;
            ot(`WebGPU device lost (${String(tt.reason)}): ${Qt(String(null!==(pt=tt.message)&&void 0!==pt?pt:""),600)}`)
          }))
        }(tt), tt)), (tt => {
          throw ot(`WebGPU requestDevice failed: ${String(tt)}`), tt
        }))
      }));
      const tt = Ip("GPUDevice");
      (0, Zt.i)(tt, "createShaderModule", (tt => function() {
        for (var pt, ht, Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
        const bt = (0, Zt.g)(tt, this, Rt);
        return function(tt, pt) {
          const ht = pt.includes("decodeQuad");
          ht && Tp.add(tt);
          const Lt = tt.getCompilationInfo;
          null === Lt || void 0 === Lt || Lt.call(tt).then((tt => {
            if (0 === tt.messages.length && !ht) return;
            const pt = {};
            for (const ht of tt.messages) {
              var Lt;
              pt[String(ht.type)] = (null !== (Lt = pt[String(ht.type)]) && void 0 !== Lt ? Lt : 0) + 1
            }
            const Rt = tt.messages.map((tt => `${String(tt.type)} ${String(tt.lineNum)}:${String(tt.linePos)} ${String(tt.message)}`)).join("\n");
            fp.compile < Zt.b && (fp.compile++, ot(`WebGPU ${ht?"terrain ":""}shader module compiled: ${JSON.stringify(pt)}${Rt?` first: ${Qt(Rt.split("\n")[0],300)}`:""}`)), Rt && It(`WebGPU shader module messages:\n${Qt(Rt)}`)
          }))
        }(bt, String(null !== (pt = (null !== (ht = Rt[0]) && void 0 !== ht ? ht : {}).code) && void 0 !== pt ? pt : "")), bt
      })), (0, Zt.i)(tt, "createRenderPipeline", (tt => function() {
        for (var pt, ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
        const At = (0, Zt.g)(tt, this, Lt);
        return Bp(At, null !== (pt = Lt[0]) && void 0 !== pt ? pt : {}), At
      })), (0, Zt.i)(tt, "createRenderPipelineAsync", (tt => function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return (0, Zt.g)(tt, this, ht).then((tt => {
          var pt;
          return Bp(tt, null !== (pt = ht[0]) && void 0 !== pt ? pt : {}), tt
        }), (tt => {
          var pt;
          throw function(tt, pt) {
            var ht, Lt, Rt;
            if (fp.rejected >= Zt.b) return;
            fp.rejected++;
            const {
              reason: At,
              message: bt
            } = null !== pt && void 0 !== pt ? pt : {}, Ut = String(null !== (ht = (null !== (Lt = tt.vertex) && void 0 !== Lt ? Lt : {}).entryPoint) && void 0 !== ht ? ht : "");
            ot(`WebGPU pipeline "${String(null!==(Rt=tt.label)&&void 0!==Rt?Rt:"")}" ${Ut} rejected (${String(null!==At&&void 0!==At?At:"no reason")}): ${Qt(String(null!==bt&&void 0!==bt?bt:pt),600)}`)
          }(null !== (pt = ht[0]) && void 0 !== pt ? pt : {}, tt), tt
        }))
      })), (0, Zt.i)(Ip("GPUCanvasContext"), "configure", (tt => function() {
        for (var pt, ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
        const At = null !== (pt = Lt[0]) && void 0 !== pt ? pt : {};
        var bt, Ut;
        Kp++ < 3 && ot(`WebGPU canvas ${String(At.format)} ${String(null!==(bt=At.colorSpace)&&void 0!==bt?bt:"srgb")} alpha ${String(null!==(Ut=At.alphaMode)&&void 0!==Ut?Ut:"opaque")}`);
        return (0, Zt.g)(tt, this, Lt)
      })), Dp(Ip("GPURenderPassEncoder")), Dp(Ip("GPURenderBundleEncoder"))
    }
    const jp = 1e4,
      lp = 6e4,
      Xp = 5e3,
      sp = 3e3,
      dp = 100;
    let Wp = null,
      Pp = !1,
      gp = {
        ...Gp.e
      },
      Fp = !1,
      np = null,
      vp = 0,
      Zp = () => {};
    const yp = new Promise((tt => {
      Zp = tt
    }));

    function Np() {
      var tt;
      Pp || (Pp = !0, gp = Object.assign(window.bloxdRenderDebug ??= {
        ...Gp.e
      }, {
        faceCull: "0" === (0, At.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (tt = (0, At.k)("adrenoProbe")) && void 0 !== tt ? tt : ""
      }), ot("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), yt || "undefined" === typeof window || (yt = !0, "undefined" !== typeof WebGL2RenderingContext && pp(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && pp(WebGLRenderingContext.prototype, !1)), Cp(), (0, At.d)("renderProbe", (() => {
        zp("console")
      })), Vp(), setInterval(Ep, Xp))
    }

    function wp(tt) {
      var pt, ht;
      Np(), Wp = null !== (pt = null === tt || void 0 === tt ? void 0 : tt.backend) && void 0 !== pt ? pt : null;
      const Lt = `, renderer param ${null!==(ht=(0,At.k)("renderer"))&&void 0!==ht?ht:"none"}, faceCull ${"0"===gp.faceCull?"off (whole parts)":"on"}, adrenoProbe ${gp.adrenoProbe||"none"}`;
      ot(`${(0,ep.e)(tt)}${null===tt?"":Lt}`)
    }

    function xp() {
      const tt = performance.now(),
        pt = Hp(yp, jp, lp).then((pt => zp(`${Math.round((performance.now()-tt)/1e3)} s after playable${pt?"":", no terrain drawn yet"}`)));
      (0, Rt.b)(ot, (async () => {
        await pt, await np
      }))
    }
    async function Hp(tt, pt, ht) {
      const Rt = (0, Lt.d)(ht).then((() => !1));
      return await (0, Lt.d)(pt), Promise.race([tt.then((() => !0)), Rt])
    }

    function Vp() {
      requestAnimationFrame((() => {
        vp++, Vp()
      }))
    }

    function cp() {
      var tt, pt, ht;
      if (Fp) return;
      (Fp = !0, ot(`renderer caps ${null!==(tt=gp.caps)&&void 0!==tt?tt:"(not noted)"}; terrain fetch ${null!==(pt=gp.fetch)&&void 0!==pt?pt:"(not noted)"}`), gp.adrenoProbe) && ot(`adrenoProbe ${gp.adrenoProbe} asked; in force (storage fetch only): ${null!==(ht=gp.probe)&&void 0!==ht?ht:"(not noted)"}`);
      const Lt = ft.R.context;
      if (Lt) {
        for (const tt of function(tt) {
            var pt;
            const ht = [],
              Lt = tt.getExtension("WEBGL_debug_renderer_info"),
              Rt = Lt ? tt.getParameter(Lt.UNMASKED_VENDOR_WEBGL) : "(masked)",
              At = Lt ? tt.getParameter(Lt.UNMASKED_RENDERER_WEBGL) : "(masked)";
            ht.push(`GL ${String(tt.getParameter(tt.VERSION))} | ${String(tt.getParameter(tt.SHADING_LANGUAGE_VERSION))} | ${String(tt.getParameter(tt.VENDOR))} / ${String(tt.getParameter(tt.RENDERER))}`), ht.push(`GL unmasked ${Rt} / ${At}`);
            const bt = [
              ["MAX_TEXTURE_SIZE", tt.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", tt.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", tt.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", tt.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", tt.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", tt.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", tt.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in tt && bt.push(["MAX_UNIFORM_BLOCK_SIZE", tt.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", tt.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", tt.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", tt.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), ht.push(`GL limits ${bt.map((pt=>{let[ht,Lt]=pt;return`${ht} ${String(tt.getParameter(Lt))}`})).join(", ")}`);
            const Ut = (pt, ht) => {
              const Lt = tt.getShaderPrecisionFormat(pt, tt.HIGH_FLOAT),
                Rt = tt.getShaderPrecisionFormat(pt, tt.HIGH_INT);
              return `${ht} highp float ${Lt?`${Lt.rangeMin}/${Lt.rangeMax}/${Lt.precision}`:"?"} int ${Rt?`${Rt.rangeMin}/${Rt.rangeMax}/${Rt.precision}`:"?"}`
            };
            ht.push(`GL precision ${Ut(tt.VERTEX_SHADER,"VS")}, ${Ut(tt.FRAGMENT_SHADER,"FS")}`);
            const Gt = tt.getContextAttributes();
            return ht.push(`GL context ${JSON.stringify(Gt)} drawingBuffer ${tt.drawingBufferWidth}x${tt.drawingBufferHeight}${"drawingBufferFormat"in tt?` format 0x${Number(tt.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in tt?` ${String(tt.drawingBufferColorSpace)}`:""}`), ht.push(`GL extensions ${(null!==(pt=tt.getSupportedExtensions())&&void 0!==pt?pt:[]).join(" ")}`), ht
          }(Lt)) ot(tt);
        ! function() {
          if (!ft.R.context) return;
          let tt = 0,
            pt = 0;
          for (const [ht, Lt] of ft.Y) !Lt.gl.isContextLost() && Lt.gl.isProgram(ht) && (pt++, Rp(Lt.gl, ht, Lt), null !== Lt.terrain && tt++);
          ot(`programs: ${pt} live of ${ft.Y.length} linked, ${tt} packed terrain; CPU page copies ${Math.round(ft.R.shadowBytes/1048576)} MiB (${ft.R.uncopied} over budget)`)
        }()
      }
    }

    function zp(tt) {
      return np ??= async function(tt) {
        cp(), "webgpu" === Wp ? (ap(), "1" === gp.slotCheck && ot("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), gp.slotCheck = "1", await
          function(tt) {
            if (null !== qp) return Promise.resolve();
            const pt = [];
            return qp = pt, new Promise((ht => {
              setTimeout((() => {
                qp = null, ot(`WebGPU draw ranges (${tt}): ${pt.length} terrain draws recorded in a second (first ${Zt.f}; bundles replay without new ones)`);
                for (const tt of pt) ot(tt);
                ht()
              }), 1e3)
            }))
          }(tt), await async function() {
            if (await (0, Gp.i)(gp, "slotCheck", ["1"], sp, dp), "1" === gp.slotCheck) return void ot(`slot check: no answer in ${sp} ms (only the storage fetch has one; a later answer logs on its own)`);
            ap()
          }()) : await vt(tt);
        ot(`check (${tt}) done: bloxdDebug.save() downloads it all`)
      }(tt).catch((pt => {
        ot(`check (${tt}) failed: ${String(pt)}`)
      })).finally((() => {
        np = null
      })), np
    }

    function ap() {
      void 0 !== gp.slotCheck && "1" !== gp.slotCheck && (ot(gp.slotCheck), delete gp.slotCheck)
    }

    function Ep() {
      const tt = tt => vp ? (tt / vp).toFixed(1) : "0",
        pt = function() {
          const tt = op;
          return op = {
            draws: 0,
            faces: 0
          }, tt
        }(),
        ht = function() {
          const tt = Vt;
          return Vt = {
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
        Lt = function() {
          const tt = ct;
          return ct = {
            buffer: 0,
            texture: 0
          }, tt
        }();
      ap(), ("webgpu" === Wp ? pt.draws : ht.inst.draws + ht.tex.draws) > 0 && Zp();
      const Rt = "webgpu" === Wp ? [`terrain ${tt(pt.draws)} draws ${tt(pt.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((tt => ht[tt].draws > 0)).map((pt => `${pt} ${tt(ht[pt].draws)} draws ${tt(ht[pt].faces)} faces a frame`));
      ot(`${vp} frames: ${Rt.join(", ")||"no draws"}; uploaded ${Math.round(Lt.buffer/1024)} KiB to buffers, ${Math.round(Lt.texture/1024)} KiB to data textures`), vp = 0
    }
  },
  6961: (tt, pt, ht) => {
    ht.d(pt, {
      A: () => Rt,
      E: () => Ot,
      G: () => Kt,
      J: () => bt,
      K: () => rt,
      N: () => It,
      R: () => Qt,
      V: () => Dt,
      Y: () => qt,
      _: () => At,
      bb: () => it,
      e: () => Gt,
      eb: () => ot,
      i: () => et,
      m: () => kt,
      p: () => Lt,
      r: () => ft,
      s: () => Ut,
      u: () => mt,
      x: () => Tt
    });
    const Lt = {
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
      Rt = "_vs2fs_location0";

    function At(tt) {
      return tt.replace(`\nvec3 ${Rt} = vec3(0);\n`, `\nout vec3 ${Rt};\n`)
    }
    const bt = 0,
      Ut = 4,
      Gt = 6,
      et = [0, 1, 2, 0, 2, 3],
      kt = 2048,
      mt = 4,
      Tt = 256,
      Ot = 64,
      rt = 268435456,
      ft = 65536,
      Kt = /^#version [^\n]*\/\/ program (\S+)$/m;

    function it(tt) {
      return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
    }
    const qt = [],
      ot = new WeakMap,
      It = new WeakMap,
      Qt = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Yt = 1;
    const Bt = new WeakMap;

    function Dt(tt) {
      if (null === tt) return 0;
      let pt = Bt.get(tt);
      return void 0 === pt && (pt = Yt++, Bt.set(tt, pt)), pt
    }
  },
  6967: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      f: () => At,
      g: () => bt,
      i: () => Ut
    });
    var Lt = ht(6975);
    const Rt = 20,
      At = 24,
      bt = Reflect.apply;

    function Ut(tt, pt, ht) {
      if (!tt) return;
      const Rt = tt[pt];
      if ("function" === typeof Rt) {
        const At = ht(Rt);
        tt[pt] = At, (0, Lt.v)(At, Rt)
      }
    }
  },
  6993: (tt, pt, ht) => {
    function Lt(tt) {
      if (null === tt) return "backend: none picked (no renderer build)";
      const pt = tt.adapter ? `${tt.adapter.vendor}/${tt.adapter.architecture}` : "none";
      return `backend ${tt.backend}: reason ${tt.reason}, source ${tt.source}, adapter ${pt}`
    }
    ht.d(pt, {
      e: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);