export const id = 64;
export const ids = [64];
export const modules = {
  7227: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip
    });
    var Zp = gp(18),
      Tp = gp(20),
      zp = gp(1662),
      Op = gp(1735);
    const Dp = 3e4,
      ap = 1e3;

    function Bp() {
      return "visible" === document.visibilityState && "inGame" === Zp.b.get("gameState") && (0, zp.B)()
    }

    function Ip(pp, op) {
      (0, Op.p)() || function(pp, op, gp) {
        let Zp = 0;
        const Tp = setInterval((() => {
          op() && (Zp += ap, Zp >= pp && (clearInterval(Tp), gp()))
        }), ap)
      }(Dp, Bp, (() => {
        op().then((() => {
          pp(`saved for the player after ${Dp/1e3} s of play`), (0, Op.A)(), Tp.e.Zl("chat", {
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
  7220: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      installRenderDebug: () => Yo,
      renderDebugPlayable: () => Qo,
      startRenderDebug: () => xo,
      waitForDraw: () => Eo
    });
    var Zp = gp(2478),
      Tp = gp(7227),
      zp = gp(1735);
    const Op = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Dp(pp) {
      return 7 & pp
    }

    function ap(pp) {
      return pp >>> 11 & 1
    }

    function Bp(pp) {
      return [1 + (pp >>> 18 & 63), 1 + (pp >>> 24 & 63)]
    }

    function Ip(pp, op) {
      const [gp, , Zp] = pp, Tp = Dp(Zp), zp = function(pp, op, gp) {
        return op + (1 === (22 >>> pp & 1) ? 4 - gp : gp) & 3
      }(Tp, ap(Zp), op), Op = Tp >>> 1, [Ip, lp] = Bp(gp), bp = 1 === zp || 2 === zp ? Ip : 0, jp = zp >= 2 ? lp : 0, qp = [63 & gp, gp >>> 6 & 63, gp >>> 12 & 63];
      return qp[2 === Op ? 0 : 2] += bp, qp[1 === Op ? 0 : 1] += jp, qp[1] += function(pp, op, gp) {
        if (pp >>> 21 & 1) return 0;
        const Zp = op >>> 1 !== 1;
        return (Zp ? gp >= 2 : 2 === op) ? -(pp >>> 12 & 15) / 16 : Zp ? (pp >>> 24 & 15) / 16 : 0
      }(Zp, Tp, zp), qp
    }

    function lp(pp) {
      const op = Math.max(...Bp(pp[0]));
      return 1 === op ? "1" : op <= 4 ? "2-4" : op <= 16 ? "5-16" : "17-64"
    }
    const bp = 16;

    function jp(pp) {
      let op = 2166136261;
      for (let gp = 0; gp < pp.length; gp++) op = Math.imul(op ^ pp[gp], 16777619);
      return op >>> 0
    }

    function qp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Zp = Math.max(0, op - gp),
        Tp = Math.min(pp.length, op + gp),
        zp = [];
      for (let Op = Zp; Op < Tp; Op++) {
        const gp = pp[Op].toString(16).padStart(2, "0");
        zp.push(Op === op ? `[${gp}]` : gp)
      }
      return zp.join(" ")
    }
    var Cp = gp(7235);
    class ip {
      constructor(pp, op) {
        this.print = pp, this.now = op, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Ol = [], this.dropped = 0
      }
      line(pp) {
        const op = this.now();
        if (op - this.second >= 1e3 && (this.second = op, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(pp);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${pp} (the last line here: the rest go to bloxdDebug.save())` : pp)
      }
      keep(pp) {
        this.sections++, this.store(pp)
      }
      store(pp) {
        this.Ol.push(`${new Date(Date.now()).toISOString()} ${pp}`), this.Ol.length > 2e4 && (this.Ol.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Ol].join("\n")
      }
    }
    let Up = null;

    function rp() {
      if (null === Up) {
        const pp = new ip((pp => {
          (0, zp.l)("render", pp)
        }), (() => performance.now()));
        (0, zp.j)("render", (() => pp.dump())), Up = pp
      }
      return Up
    }

    function dp(pp) {
      rp().line(pp)
    }

    function Vp(pp) {
      rp().keep(pp)
    }

    function vp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return pp.length <= op ? pp : `${pp.slice(0,op)}... (${pp.length-op} more characters)`
    }

    function Sp(pp, op, gp, Zp, Tp, zp) {
      const Op = Cp.I.pendingCheck;
      if (null === Op) return;
      const Dp = "undefined" !== typeof WebGL2RenderingContext && pp instanceof WebGL2RenderingContext,
        ap = {
          gl: pp,
          program: gp,
          call: Zp,
          tl: Tp,
          instances: zp,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Op.draws.push(ap), Dp) try {
        const Zp = function(pp) {
          const op = [],
            gp = new Map,
            Zp = Math.min(16, pp.getParameter(Cp.o.MAX_VERTEX_ATTRIBS));
          for (let Tp = 0; Tp < Zp; Tp++) {
            if (!pp.getVertexAttrib(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Zp = pp.getVertexAttrib(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              zp = pp.getVertexAttribOffset(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_POINTER),
              Op = pp.getVertexAttrib(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_STRIDE),
              Dp = pp.getVertexAttrib(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_SIZE),
              ap = pp.getVertexAttrib(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_TYPE),
              Bp = "VERTEX_ATTRIB_ARRAY_INTEGER" in pp && pp.getVertexAttrib(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_INTEGER),
              Ip = "VERTEX_ATTRIB_ARRAY_DIVISOR" in pp ? pp.getVertexAttrib(Tp, Cp.o.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            gp.set(Tp, {
              buffer: Zp,
              offset: zp,
              stride: Op
            }), op.push(`@${Tp} buf#${(0,Cp.M)(Zp)} +${zp} stride ${Op} ${Dp}x0x${ap.toString(16)}${Bp?" int":""} div ${Ip}`)
          }
          return {
            lines: op,
            byLocation: gp
          }
        }(pp);
        if (ap.attributes = Zp.lines, "inst" === gp.terrain) {
          const {
            group: Tp,
            chunk: Dp
          } = function(pp, op, gp) {
            const Zp = op.get(Cp.e),
              Tp = pp.getVertexAttrib(Cp.e, Cp.o.CURRENT_VERTEX_ATTRIB),
              zp = Zp ? `+${Zp.offset}` : Tp ? Array.from(Tp).slice(0, 3).join(",") : "?";
            let Op = gp.groups.get(zp);
            return void 0 === Op && (Op = gp.groups.size, gp.groups.set(zp, Op)), {
              group: Op,
              chunk: zp
            }
          }(pp, Zp.byLocation, Op);
          ap.group = Tp, ap.chunk = Dp;
          for (const pp of [Cp.E, Cp.q]) {
            var Bp;
            const op = null === (Bp = Zp.byLocation.get(pp)) || void 0 === Bp ? void 0 : Bp.buffer;
            op && ap.pages.push({
              kind: "buf",
              buffer: op
            })
          }! function(pp, op, gp, Zp, Tp, zp, Op) {
            const Dp = Zp.get(Cp.E),
              ap = Op.parts.get(zp);
            if (void 0 === ap && Op.parts.size >= Cp.s) return;
            const Bp = Math.min(Tp, Cp.y, Cp.t - (null !== ap && void 0 !== ap ? ap : 0));
            if (null === Dp || void 0 === Dp || !Dp.buffer || Bp <= 0) return;
            const Ip = Rp(pp, op, gp);
            if (!Ip) return;
            const lp = Dp.stride || 12,
              bp = Jp(pp, Dp.buffer, Dp.offset, (Bp - 1) * lp + 12),
              jp = new DataView(bp.buffer),
              qp = function(pp, op) {
                const gp = function(pp) {
                    const op = Mp.get(pp);
                    if (void 0 !== op && (null === op || pp.isProgram(op))) return op;
                    Cp.I.inProbe = !0;
                    let gp = null;
                    try {
                      gp = Fp(pp, Lp, kp, "fed", "the record feed")
                    } finally {
                      Cp.I.inProbe = !1
                    }
                    return Mp.set(pp, gp), gp
                  }(pp),
                  Zp = gp ? sp(pp, gp, op, (() => {
                    pp.drawArraysInstanced(Cp.o.POINTS, 0, 1, op)
                  }), "decode probe input (the record feed)") : null;
                return Zp ? new Uint32Array(Zp.buffer) : null
              }(pp, Bp);
            qp || Op.fed.failed++;
            const ip = sp(pp, Ip, 4 * Bp, (() => {
              pp.drawArraysInstanced(Cp.o.POINTS, 0, 4, Bp)
            }));
            if (!ip) return;
            Op.parts.set(zp, (null !== ap && void 0 !== ap ? ap : 0) + Bp);
            for (let Cp = 0; Cp < Bp; Cp++) {
              const pp = Cp * lp,
                op = [jp.getUint32(pp, !0), jp.getUint32(pp + 4, !0), jp.getUint32(pp + 8, !0)],
                gp = qp ? [qp[3 * Cp], qp[3 * Cp + 1], qp[3 * Cp + 2]] : op;
              qp && (Op.fed.records++, gp.some(((pp, gp) => pp !== op[gp])) && (Op.fed.differing++, Op.fed.first.length < 8 && Op.fed.first.push(`part ${zp} instance ${Cp}: fed ${gp.map(cp).join(" ")} buffer ${op.map(cp).join(" ")}`)));
              for (let Zp = 0; Zp < 4; Zp++) {
                const pp = 3 * (4 * Cp + Zp);
                Op.vertices.push({
                  record: gp,
                  slot: Zp,
                  group: zp,
                  gpu: [ip[pp], ip[pp + 1], ip[pp + 2]]
                })
              }
            }
          }(pp, op, gp, Zp.byLocation, zp, Tp, Op)
        } else {
          const Zp = np(pp, op, 16),
            zp = np(pp, op, 8);
          for (const pp of [Zp, zp]) pp && ap.pages.push({
            kind: "tex",
            texture: pp
          });
          Zp && function(pp, op, gp, Zp, Tp, zp) {
            if (zp.parts.size >= Cp.s) return;
            const Op = Rp(pp, op, gp);
            if (!Op) return;
            let Dp = 6 * Cp.t;
            const ap = [];
            for (const [jp, qp] of Tp) {
              const pp = Math.min(qp, Dp, Math.max(6, 6 * Math.floor(Cp.t / Tp.length)));
              pp > 0 && (ap.push([jp, pp]), Dp -= pp)
            }
            const Bp = ap.reduce(((pp, op) => {
                let [, gp] = op;
                return pp + gp
              }), 0),
              Ip = sp(pp, Op, Bp, (() => {
                for (const [op, gp] of ap) pp.drawArrays(Cp.o.POINTS, op, gp)
              }));
            if (!Ip) return;
            let lp = 0;
            for (const [jp, qp] of ap) {
              const op = Math.floor(jp / 6),
                gp = Math.floor((jp + qp - 1) / 6) - op + 1,
                Tp = Xp(pp, Zp, Cp.l, op, gp);
              for (let pp = jp; pp < jp + qp; pp++, lp++) {
                var bp;
                const gp = 4 * (Math.floor(pp / 6) - op),
                  Zp = [Tp[gp], Tp[gp + 1], Tp[gp + 2]];
                zp.parts.set(Tp[gp + 3], (null !== (bp = zp.parts.get(Tp[gp + 3])) && void 0 !== bp ? bp : 0) + (pp % 6 === 0 ? 1 : 0)), zp.vertices.push({
                  record: Zp,
                  slot: Cp.h[pp % 6],
                  group: Tp[gp + 3],
                  gpu: [Ip[3 * lp], Ip[3 * lp + 1], Ip[3 * lp + 2]]
                })
              }
            }
          }(pp, op, gp, Zp, Tp, Op)
        }
      } catch (Ip) {
        dp(`decode probe failed on program ${(0,Cp.T)(gp)}: ${String(Ip)}`)
      }
    }

    function Rp(pp, op, gp) {
      if (void 0 !== gp.probe) return gp.probe && Ap(pp, op, gp.probe), gp.probe;
      gp.probe = null, Cp.I.inProbe = !0;
      try {
        gp.probe = function(pp, op) {
          return Fp(pp, (0, Cp.Q)(op.vertex), op.fragment, Cp.x, `program ${(0,Cp.T)(op)}'s twin`)
        }(pp, gp)
      } finally {
        Cp.I.inProbe = !1
      }
      return gp.probe && Ap(pp, op, gp.probe), gp.probe
    }

    function Fp(pp, op, gp, Zp, Tp) {
      const zp = [pp.createShader(Cp.o.VERTEX_SHADER), pp.createShader(Cp.o.FRAGMENT_SHADER)],
        Op = pp.createProgram();
      if (!Op || !zp[0] || !zp[1]) return null;
      pp.shaderSource(zp[0], op), pp.shaderSource(zp[1], gp);
      for (const ap of zp) pp.compileShader(ap), pp.attachShader(Op, ap);
      pp.transformFeedbackVaryings(Op, [Zp], Cp.o.INTERLEAVED_ATTRIBS), pp.linkProgram(Op);
      for (const ap of zp) pp.deleteShader(ap);
      var Dp;
      return pp.getProgramParameter(Op, Cp.o.LINK_STATUS) ? Op : (dp(`decode probe: ${Tp} failed to link: ${vp(null!==(Dp=pp.getProgramInfoLog(Op))&&void 0!==Dp?Dp:"",300)}`), pp.deleteProgram(Op), null)
    }

    function Ap(pp, op, gp) {
      const Zp = pp.getProgramParameter(op, Cp.o.ACTIVE_UNIFORM_BLOCKS);
      for (let Dp = 0; Dp < Zp; Dp++) {
        const Zp = pp.getActiveUniformBlockName(op, Dp),
          Tp = null === Zp ? Cp.o.INVALID_INDEX : pp.getUniformBlockIndex(gp, Zp);
        Tp !== Cp.o.INVALID_INDEX && pp.uniformBlockBinding(gp, Tp, pp.getActiveUniformBlockParameter(op, Dp, Cp.o.UNIFORM_BLOCK_BINDING))
      }
      const Tp = pp.getParameter(Cp.o.CURRENT_PROGRAM);
      pp.useProgram(gp);
      const zp = pp.getProgramParameter(op, Cp.o.ACTIVE_UNIFORMS),
        Op = pp.getActiveUniforms(op, [...Array(zp).keys()], Cp.o.UNIFORM_BLOCK_INDEX);
      for (let Dp = 0; Dp < zp; Dp++) {
        const Zp = pp.getActiveUniform(op, Dp);
        if (!Zp || -1 !== Op[Dp]) continue;
        const Tp = Zp.name.replace(/\[0\]$/, "");
        for (let zp = 0; zp < Zp.size; zp++) {
          const Op = Zp.size > 1 ? `${Tp}[${zp}]` : Zp.name,
            Dp = pp.getUniformLocation(op, Op),
            ap = pp.getUniformLocation(gp, Op);
          Dp && ap && yp(pp, ap, Zp.type, pp.getUniform(op, Dp))
        }
      }
      pp.useProgram(Tp)
    }

    function yp(pp, op, gp, Zp) {
      const Tp = ArrayBuffer.isView(Zp) ? Array.from(Zp) : [Number(Zp)];
      switch (gp) {
        case Cp.o.FLOAT:
          return void pp.uniform1f(op, Tp[0]);
        case Cp.o.FLOAT_VEC2:
          return void pp.uniform2fv(op, Tp);
        case Cp.o.FLOAT_VEC3:
          return void pp.uniform3fv(op, Tp);
        case Cp.o.FLOAT_VEC4:
          return void pp.uniform4fv(op, Tp);
        case Cp.o.FLOAT_MAT3:
          return void pp.uniformMatrix3fv(op, !1, Tp);
        case Cp.o.FLOAT_MAT4:
          return void pp.uniformMatrix4fv(op, !1, Tp);
        case Cp.o.UNSIGNED_INT:
          return void pp.uniform1ui(op, Tp[0]);
        case Cp.o.UNSIGNED_INT_VEC2:
          return void pp.uniform2uiv(op, Tp);
        case Cp.o.UNSIGNED_INT_VEC3:
          return void pp.uniform3uiv(op, Tp);
        case Cp.o.UNSIGNED_INT_VEC4:
          return void pp.uniform4uiv(op, Tp);
        case Cp.o.INT_VEC2:
          return void pp.uniform2iv(op, Tp);
        case Cp.o.INT_VEC3:
          return void pp.uniform3iv(op, Tp);
        case Cp.o.INT_VEC4:
          return void pp.uniform4iv(op, Tp);
        default:
          pp.uniform1i(op, Tp[0])
      }
    }

    function sp(pp, op, gp, Zp) {
      let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const zp = pp.getParameter(Cp.o.CURRENT_PROGRAM),
        Op = pp.getParameter(Cp.o.TRANSFORM_FEEDBACK_BINDING),
        Dp = pp.getParameter(Cp.o.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        ap = pp.getParameter(Cp.o.COPY_READ_BUFFER_BINDING),
        Bp = pp.isEnabled(Cp.o.RASTERIZER_DISCARD),
        Ip = pp.createTransformFeedback(),
        lp = pp.createBuffer();
      Cp.I.inProbe = !0;
      try {
        const zp = pp.getError();
        zp !== Cp.o.NO_ERROR && dp(`GL error 0x${zp.toString(16)} pending before the decode probe (the renderer's)`), pp.useProgram(op), pp.bindTransformFeedback(Cp.o.TRANSFORM_FEEDBACK, Ip), pp.bindBuffer(Cp.o.TRANSFORM_FEEDBACK_BUFFER, lp), pp.bufferData(Cp.o.TRANSFORM_FEEDBACK_BUFFER, 12 * gp, Cp.o.STREAM_READ), pp.bindBufferBase(Cp.o.TRANSFORM_FEEDBACK_BUFFER, 0, lp), pp.enable(Cp.o.RASTERIZER_DISCARD), pp.beginTransformFeedback(Cp.o.POINTS), Zp(), pp.endTransformFeedback(), pp.bindBufferBase(Cp.o.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Op = pp.getError();
        if (Op !== Cp.o.NO_ERROR) return dp(`${Tp}: GL error 0x${Op.toString(16)} on the feedback draw`), null;
        const Dp = new Float32Array(3 * gp);
        return pp.bindBuffer(Cp.o.COPY_READ_BUFFER, lp), pp.getBufferSubData(Cp.o.COPY_READ_BUFFER, 0, Dp), Dp
      } finally {
        Bp || pp.disable(Cp.o.RASTERIZER_DISCARD), pp.bindTransformFeedback(Cp.o.TRANSFORM_FEEDBACK, Op), pp.bindBuffer(Cp.o.TRANSFORM_FEEDBACK_BUFFER, Dp), pp.bindBuffer(Cp.o.COPY_READ_BUFFER, ap), pp.deleteTransformFeedback(Ip), pp.deleteBuffer(lp), pp.useProgram(zp), Cp.I.inProbe = !1
      }
    }

    function Jp(pp, op, gp, Zp) {
      const Tp = pp.getParameter(Cp.o.COPY_READ_BUFFER_BINDING),
        zp = new Uint8Array(Zp);
      return pp.bindBuffer(Cp.o.COPY_READ_BUFFER, op), pp.getBufferSubData(Cp.o.COPY_READ_BUFFER, gp, zp), pp.bindBuffer(Cp.o.COPY_READ_BUFFER, Tp), zp
    }
    const Lp = `#version 300 es\nlayout(location = ${Cp.E}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      kp = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Mp = new WeakMap;

    function np(pp, op, gp) {
      const Zp = pp.getProgramParameter(op, Cp.o.ACTIVE_UNIFORMS),
        Tp = pp.getParameter(Cp.o.ACTIVE_TEXTURE);
      try {
        for (let Tp = 0; Tp < Zp; Tp++) {
          const Zp = pp.getActiveUniform(op, Tp);
          if ((null === Zp || void 0 === Zp ? void 0 : Zp.type) !== Cp.o.UNSIGNED_INT_SAMPLER_2D) continue;
          const zp = pp.getUniformLocation(op, Zp.name),
            Op = zp ? pp.getUniform(op, zp) : -1;
          if (Op < 0) continue;
          pp.activeTexture(Cp.o.TEXTURE0 + Op);
          const Dp = pp.getParameter(Cp.o.TEXTURE_BINDING_2D);
          if (Dp && Cp.G.get(Dp) === gp) return Dp
        }
        return null
      } finally {
        pp.activeTexture(Tp)
      }
    }

    function Xp(pp, op, gp, Zp, Tp) {
      const zp = new Uint32Array(4 * Tp),
        Op = pp.getParameter(Cp.o.READ_FRAMEBUFFER_BINDING),
        Dp = pp.createFramebuffer();
      pp.bindFramebuffer(Cp.o.READ_FRAMEBUFFER, Dp), pp.framebufferTexture2D(Cp.o.READ_FRAMEBUFFER, Cp.o.COLOR_ATTACHMENT0, Cp.o.TEXTURE_2D, op, 0);
      try {
        let op = 0;
        for (; op < Tp;) {
          const Op = Zp + op,
            Dp = Op % gp,
            ap = Math.min(Tp - op, gp - Dp);
          pp.readPixels(Dp, Math.floor(Op / gp), ap, 1, Cp.o.RGBA_INTEGER, Cp.o.UNSIGNED_INT, zp.subarray(4 * op, 4 * (op + ap))), op += ap
        }
      } finally {
        pp.bindFramebuffer(Cp.o.READ_FRAMEBUFFER, Op), pp.deleteFramebuffer(Dp)
      }
      return zp
    }

    function mp(pp, op, gp) {
      let Zp = 0,
        Tp = 0;
      for (let ap = 0; ap < op.bytes.length; ap += Cp.p) {
        Zp++;
        const pp = Math.min(ap + Cp.p, op.bytes.length);
        jp(op.bytes.subarray(ap, pp)) !== jp(gp.subarray(ap, pp)) && Tp++
      }
      const zp = `${pp} ${op.bytes.length} B cpu ${jp(op.bytes).toString(16)} gpu ${jp(gp).toString(16)}, ${Tp}/${Zp} blocks differ${op.missed?`, ${op.missed} GPU-side writes uncopied`:""}`;
      if (0 === Tp) return zp;
      const {
        count: Op,
        offsets: Dp
      } = function(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Zp = Math.min(pp.length, op.length);
        let Tp = Math.abs(pp.length - op.length);
        const zp = [];
        for (let Op = 0; Op < Zp; Op++) pp[Op] !== op[Op] && (Tp++, zp.length < gp && zp.push(Op));
        return {
          count: Tp,
          offsets: zp
        }
      }(op.bytes, gp);
      return Vp([`${zp}: ${Op} bytes differ`, ...Dp.map((pp => `  +${pp}: cpu ${qp(op.bytes,pp)} | gpu ${qp(gp,pp)}`))].join("\n")), `${zp}: ${Op} bytes differ, first at ${Dp.join(", ")} (context in the saved file)`
    }

    function Wp(pp) {
      if (0 === pp.vertices.length) return void dp(`decode probe (${pp.reason}): no terrain draw probed (${pp.draws.length} seen)`);
      const op = function(pp) {
          const op = new Map;
          for (const Zp of pp) {
            const pp = op.get(Zp.group);
            pp ? pp.push(Zp) : op.set(Zp.group, [Zp])
          }
          const gp = {
            vertices: pp.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Zp, Tp] of op) {
            const pp = new Map,
              op = Tp.map((op => {
                const gp = Ip(op.record, op.slot),
                  Zp = [op.gpu[0] - gp[0], op.gpu[1] - gp[1], op.gpu[2] - gp[2]],
                  Tp = Zp.map((pp => Math.round(64 * pp))).join(","),
                  zp = pp.get(Tp);
                return zp ? zp.count++ : pp.set(Tp, {
                  count: 1,
                  offset: Zp
                }), gp
              }));
            let zp = [0, 0, 0],
              Op = 0;
            for (const gp of pp.values()) gp.count > Op && (Op = gp.count, zp = gp.offset);
            gp.translations.set(Zp, zp), Tp.forEach(((pp, Zp) => {
              var Tp;
              const Op = [op[Zp][0] + zp[0], op[Zp][1] + zp[1], op[Zp][2] + zp[2]];
              if (Op.every(((op, gp) => {
                  return Zp = pp.gpu[gp], Tp = op, Math.abs(Zp - Tp) <= Math.max(.001, 1e-6 * Math.abs(Tp));
                  var Zp, Tp
                }))) return;
              gp.mismatches++, gp.byDirection[Dp(pp.record[2])]++, gp.byDiagonal[ap(pp.record[2])]++;
              const Bp = lp(pp.record);
              gp.byBand[Bp] = (null !== (Tp = gp.byBand[Bp]) && void 0 !== Tp ? Tp : 0) + 1, gp.first.length < bp && gp.first.push({
                ...pp,
                expected: Op
              })
            }))
          }
          return gp
        }(pp.vertices),
        gp = op.byDirection.map(((pp, op) => pp ? `${Op[op]} ${pp}` : "")).filter(Boolean).join(" "),
        Zp = Object.entries(op.byBand).map((pp => {
          let [op, gp] = pp;
          return `${op}: ${gp}`
        })).join(" ");
      if (dp(`decode probe (${pp.reason}): ${op.mismatches}/${op.vertices} vertices differ from the CPU decode over ${pp.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (op.mismatches ? ` by direction [${gp}] diagonal [0: ${op.byDiagonal[0]} 1: ${op.byDiagonal[1]}] extent [${Zp}]` : "")), pp.fed.records > 0 || pp.fed.failed > 0) {
        dp(`decode probe input: ${pp.fed.differing}/${pp.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (pp.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (pp.fed.failed ? `; the feed failed on ${pp.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const op of pp.fed.first) dp(`  ${op}`)
      }
      for (const Tp of op.first) {
        const [pp, op, gp] = Tp.record;
        dp(`  mismatch part ${Tp.group} r0 ${pp.toString(16)} r1 ${op.toString(16)} r2 ${gp.toString(16)} slot ${Tp.slot} (${Op[Dp(gp)]}): expected ${Tp.expected.map(Gp).join(",")} gpu ${Tp.gpu.map(Gp).join(",")}`)
      }
      Vp(`decode probe translations: ${[...op.translations].map((pp=>{let[op,gp]=pp;return`${op}: ${gp.map(Gp).join(",")}`})).join("; ")}`)
    }

    function cp(pp) {
      return pp.toString(16)
    }

    function Gp(pp) {
      return Number.isInteger(pp) ? String(pp) : pp.toFixed(3)
    }

    function wp(pp) {
      return null !== Cp.I.pendingCheck ? Promise.resolve() : new Promise((op => {
        let gp = !1;
        const Zp = {
          reason: pp,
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
        Cp.I.pendingCheck = Zp;
        const Tp = () => {
            Cp.I.pendingCheck = null;
            try {
              ! function(pp) {
                dp(`draw ranges (${pp.reason}): ${pp.terrainDraws} terrain draws in the frame, the first ${pp.draws.length} here`);
                for (const op of pp.draws) {
                  const pp = op.tl.slice(0, 8).map((pp => {
                      let [op, gp] = pp;
                      return `${op}+${gp}`
                    })).join(" "),
                    gp = op.tl.length > 8 ? ` (+${op.tl.length-8} ranges)` : "";
                  dp(`  ${(0,Cp.T)(op.program)} ${op.program.terrain} ${op.call} ${pp}${gp} x${op.instances}${op.group>=0?` part ${op.group} chunk ${op.chunk}`:""} | ${op.attributes.join(" | ")}`)
                }
              }(Zp), Wp(Zp);
              Zp.draws.some((pp => "undefined" !== typeof WebGL2RenderingContext && pp.gl instanceof WebGL2RenderingContext)) || 0 === Zp.draws.length ? function(pp) {
                const op = [],
                  gp = new Map;
                for (const Zp of pp)
                  if ("undefined" !== typeof WebGL2RenderingContext && Zp.gl instanceof WebGL2RenderingContext)
                    for (const pp of Zp.pages) gp.set("buf" === pp.kind ? pp.buffer : pp.texture, {
                      page: pp,
                      gl: Zp.gl
                    });
                for (const [Zp, {
                    page: Tp,
                    gl: zp
                  }] of gp) {
                  const pp = Cp.U.get(Zp);
                  if (!pp) {
                    op.push(`${Tp.kind}#${(0,Cp.M)(Zp)}: no CPU copy (${Cp.I.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Tp.kind) {
                    op.push(mp(`buf#${pp.id}`, pp, Jp(zp, Tp.buffer, 0, pp.bytes.length)));
                    continue
                  }
                  const gp = Xp(zp, Tp.texture, pp.width, 0, pp.width * pp.height),
                    Op = 16 === pp.texelBytes ? new Uint8Array(gp.buffer) : new Uint8Array(new Uint16Array(gp).buffer);
                  op.push(mp(`tex#${pp.id} (${16===pp.texelBytes?"records":"light"})`, pp, Op))
                }
                for (const Zp of op) dp(`page readback ${Zp}`)
              }(Zp.draws) : dp("page readback: none on WebGL1 (no buffer readback)")
            } catch (pp) {
              dp(`check failed: ${String(pp)}`)
            }
            op()
          },
          zp = () => {
            if (Zp.draws.length > 0 && !gp) return gp = !0, void setTimeout(Tp, 0);
            gp || requestAnimationFrame(zp)
          };
        requestAnimationFrame(zp), setTimeout((() => {
          gp || (gp = !0, Tp())
        }), 5e3)
      }))
    }
    var Pp = gp(7241);
    let Hp = !1;
    const Yp = new WeakMap,
      xp = new WeakMap,
      Qp = new WeakMap,
      Ep = {
        gl: 0,
        lost: 0
      };
    let hp = {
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
      tp = {
        buffer: 0,
        texture: 0
      },
      ep = 0;

    function fp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (pp instanceof ArrayBuffer) return new Uint8Array(pp, op, gp || void 0);
      if (!ArrayBuffer.isView(pp)) return null;
      const Zp = "BYTES_PER_ELEMENT" in pp ? pp.BYTES_PER_ELEMENT : 1,
        Tp = pp.byteOffset + op * Zp,
        zp = gp ? gp * Zp : pp.byteLength - op * Zp;
      return new Uint8Array(pp.buffer, Tp, Math.max(0, zp))
    }

    function Kp(pp, op) {
      const gp = function(pp) {
        switch (pp) {
          case Cp.o.ARRAY_BUFFER:
            return Cp.o.ARRAY_BUFFER_BINDING;
          case Cp.o.ELEMENT_ARRAY_BUFFER:
            return Cp.o.ELEMENT_ARRAY_BUFFER_BINDING;
          case Cp.o.COPY_READ_BUFFER:
            return Cp.o.COPY_READ_BUFFER_BINDING;
          case Cp.o.COPY_WRITE_BUFFER:
            return Cp.o.COPY_WRITE_BUFFER_BINDING;
          case Cp.o.UNIFORM_BUFFER:
            return Cp.o.UNIFORM_BUFFER_BINDING;
          case Cp.o.PIXEL_UNPACK_BUFFER:
            return Cp.o.PIXEL_UNPACK_BUFFER_BINDING;
          case Cp.o.TRANSFORM_FEEDBACK_BUFFER:
            return Cp.o.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(op);
      return gp ? pp.getParameter(gp) : null
    }

    function Np(pp) {
      const op = Cp.U.get(pp);
      op && (Cp.I.shadowBytes -= op.bytes.length, Cp.U.delete(pp))
    }

    function po(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Np(pp), Cp.I.shadowBytes + op > Cp.F ? Cp.I.uncopied++ : (Cp.I.shadowBytes += op, Cp.U.set(pp, {
        id: (0, Cp.M)(pp),
        bytes: new Uint8Array(op),
        width: gp,
        height: Zp,
        texelBytes: Tp,
        missed: 0
      }))
    }

    function oo(pp, op) {
      for (const gp of ["deleteBuffer", "deleteTexture"])(0, Pp.n)(pp, gp, (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return gp[0] && Np(gp[0]), (0, Pp.k)(pp, this, gp)
      }));
      (0, Pp.n)(pp, "shaderSource", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return gp[0] && "string" === typeof gp[1] && Yp.set(gp[0], gp[1]), (0, Pp.k)(pp, this, gp)
      })), (0, Pp.n)(pp, "attachShader", (pp => function() {
        for (var op, gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        const zp = Zp[0],
          Op = null !== (op = xp.get(zp)) && void 0 !== op ? op : [];
        return Op.push(Zp[1]), xp.set(zp, Op), (0, Pp.k)(pp, this, Zp)
      })), (0, Pp.n)(pp, "linkProgram", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = (0, Pp.k)(pp, this, gp);
        return Cp.I.inProbe || function(pp, op) {
          var gp, Zp, Tp;
          "undefined" !== typeof HTMLCanvasElement && pp.canvas instanceof HTMLCanvasElement && function(pp) {
            if (Do.has(pp)) return;
            Do.add(pp);
            for (const op of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) pp.addEventListener(op, (pp => {
              Ep.lost < Pp.e && (Ep.lost++, dp(`${op}${"statusMessage"in pp?`: ${String(pp.statusMessage)}`:""}`))
            }))
          }(pp.canvas);
          Cp.I.context ??= pp;
          const zp = null !== (gp = xp.get(op)) && void 0 !== gp ? gp : [];
          let Op = "",
            Dp = "";
          for (const Ip of zp) {
            var ap;
            const pp = null !== (ap = Yp.get(Ip)) && void 0 !== ap ? ap : "";
            /\bgl_Position\b/.test(pp) ? Op = pp : Dp = pp
          }
          const Bp = {
            id: (0, Cp.M)(op),
            name: null !== (Zp = null === (Tp = Cp.C.exec(Op)) || void 0 === Tp ? void 0 : Tp[1]) && void 0 !== Zp ? Zp : null,
            gl: pp,
            vertex: Op,
            fragment: Dp,
            terrain: Zo(Op),
            checked: !1,
            firstDraw: !1
          };
          if (Qp.set(op, Bp), Cp.O.push([op, Bp]), null !== Bp.terrain) {
            const op = zp.map((op => {
              var gp;
              return null !== (gp = pp.getShaderInfoLog(op)) && void 0 !== gp ? gp : ""
            })).filter((pp => "" !== pp.trim()));
            op.length > 0 && Vp(`program ${(0,Cp.T)(Bp)} (${Bp.terrain}) shader logs:\n${vp(op.join("\n"))}`)
          }
        }(this, gp[0]), Tp
      })), (0, Pp.n)(pp, "bufferData", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = (0, Pp.k)(pp, this, gp);
        if (!Cp.I.inProbe) {
          const pp = Kp(this, gp[0]);
          if (pp) {
            var zp, Op, Dp;
            const op = "number" === typeof gp[1] ? null : fp(gp[1], null !== (zp = gp[3]) && void 0 !== zp ? zp : 0, null !== (Op = gp[4]) && void 0 !== Op ? Op : 0);
            var ap;
            if (po(pp, "number" === typeof gp[1] ? gp[1] : null !== (Dp = null === op || void 0 === op ? void 0 : op.length) && void 0 !== Dp ? Dp : 0), op) null === (ap = Cp.U.get(pp)) || void 0 === ap || ap.bytes.set(op)
          }
        }
        return Tp
      })), (0, Pp.n)(pp, "bufferSubData", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = (0, Pp.k)(pp, this, gp);
        if (!Cp.I.inProbe) {
          var zp, Op;
          const pp = Kp(this, gp[0]),
            op = pp ? Cp.U.get(pp) : void 0,
            Zp = fp(gp[2], null !== (zp = gp[3]) && void 0 !== zp ? zp : 0, null !== (Op = gp[4]) && void 0 !== Op ? Op : 0);
          if (op && Zp) {
            const pp = gp[1];
            op.bytes.set(Zp.subarray(0, Math.max(0, op.bytes.length - pp)), pp), go("buffer", op, pp, Zp.length)
          }
        }
        return Tp
      })), op && ((0, Pp.n)(pp, "copyBufferSubData", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = (0, Pp.k)(pp, this, gp);
        if (!Cp.I.inProbe) {
          const [pp, op, Zp, Tp, zp] = gp, Op = Kp(this, pp), Dp = Kp(this, op), ap = Op ? Cp.U.get(Op) : void 0, Bp = Dp ? Cp.U.get(Dp) : void 0;
          Bp && (ap ? Bp.bytes.set(ap.bytes.slice(Zp, Zp + zp), Tp) : Bp.missed++)
        }
        return Tp
      })), (0, Pp.n)(pp, "texStorage2D", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = (0, Pp.k)(pp, this, gp),
          [, , zp, Op, Dp] = gp;
        if (!Cp.I.inProbe && (zp === Cp.o.RGBA32UI || zp === Cp.o.RGBA16UI)) {
          const pp = this.getParameter(Cp.o.TEXTURE_BINDING_2D),
            op = zp === Cp.o.RGBA32UI ? 16 : 8;
          pp && (Cp.G.set(pp, op), po(pp, Op * Dp * op, Op, Dp, op))
        }
        return Tp
      })), (0, Pp.n)(pp, "texSubImage2D", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = (0, Pp.k)(pp, this, gp);
        return !Cp.I.inProbe && gp.length >= 9 && gp[0] === Cp.o.TEXTURE_2D && 0 === gp[1] && function(pp, op) {
          var gp;
          const Zp = pp.getParameter(Cp.o.TEXTURE_BINDING_2D),
            Tp = Zp ? Cp.U.get(Zp) : void 0;
          if (!Tp) return;
          const [, , zp, Op, Dp, ap] = op;
          let Bp = fp(op[8], null !== (gp = op[9]) && void 0 !== gp ? gp : 0);
          if (null === Bp && "number" === typeof op[8]) {
            const gp = Kp(pp, Cp.o.PIXEL_UNPACK_BUFFER),
              Zp = gp ? Cp.U.get(gp) : void 0;
            Bp = Zp ? Zp.bytes.subarray(op[8]) : null
          }
          if (null === Bp) return void Tp.missed++;
          const Ip = pp.getParameter(Cp.o.UNPACK_ROW_LENGTH) || Dp,
            lp = pp.getParameter(Cp.o.UNPACK_SKIP_ROWS),
            bp = pp.getParameter(Cp.o.UNPACK_SKIP_PIXELS),
            jp = Tp.texelBytes;
          for (let qp = 0; qp < ap; qp++) {
            const pp = ((lp + qp) * Ip + bp) * jp,
              op = ((Op + qp) * Tp.width + zp) * jp;
            Tp.bytes.set(Bp.subarray(pp, pp + Dp * jp), op)
          }
          go("texture", Tp, (Op * Tp.width + zp) * jp, Dp * ap * jp)
        }(this, gp), Tp
      })), (0, Pp.n)(pp, "copyTexSubImage2D", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = gp[0] === Cp.o.TEXTURE_2D ? this.getParameter(Cp.o.TEXTURE_BINDING_2D) : null,
          zp = Tp ? Cp.U.get(Tp) : void 0;
        return zp && zp.missed++, (0, Pp.k)(pp, this, gp)
      })));
      for (const gp of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Pp.n)(pp, gp, (pp => function() {
        for (var op = arguments.length, Zp = new Array(op), Tp = 0; Tp < op; Tp++) Zp[Tp] = arguments[Tp];
        const zp = (0, Pp.k)(pp, this, Zp);
        return Cp.I.inProbe || zo(this, gp, Zp), zp
      }));
      (0, Pp.n)(pp, "getExtension", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        const Tp = (0, Pp.k)(pp, this, gp);
        return Tp && "object" === typeof Tp && function(pp, op, gp) {
          const Zp = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(op in Zp) || gp.bloxdRenderDebug) return;
          gp.bloxdRenderDebug = !0;
          for (const Tp of Zp[op]) {
            const op = gp[Tp];
            "function" === typeof op && (gp[Tp] = function() {
              for (var Zp = arguments.length, zp = new Array(Zp), Op = 0; Op < Zp; Op++) zp[Op] = arguments[Op];
              const Dp = (0, Pp.k)(op, gp, zp);
              return Cp.I.inProbe || zo(pp, Tp, zp), Dp
            })
          }
        }(this, gp[0], Tp), Tp
      }))
    }

    function go(pp, op, gp, Zp) {
      tp[pp] += Zp, ep < 32 && op.bytes.length >= 1 << 20 && (ep++, Vp(`upload ${pp} #${op.id} +${gp} ${Zp} B`))
    }

    function Zo(pp) {
      if (!pp.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(pp) || /in uvec3 _p2vs_location0\b/.test(pp) ? "inst" : "tex"
    }

    function To(pp, op, gp) {
      var Zp;
      if (gp.checked) return;
      gp.checked = !0;
      const Tp = pp.getProgramParameter(op, Cp.o.LINK_STATUS),
        zp = (null !== (Zp = pp.getProgramInfoLog(op)) && void 0 !== Zp ? Zp : "").trim();
      var Op;
      null === gp.terrain && Tp || (dp(`program ${(0,Cp.T)(gp)} ${null!==(Op=gp.terrain)&&void 0!==Op?Op:"other"} link ${Tp?"ok":"FAILED"}${zp?`: ${vp(zp,300)}`:""}`), zp && Vp(`program ${(0,Cp.T)(gp)} link log:\n${vp(zp)}`))
    }

    function zo(pp, op, gp) {
      var Zp;
      const Tp = pp.getParameter(Cp.o.CURRENT_PROGRAM),
        zp = Tp ? Qp.get(Tp) : void 0;
      if (!Tp || !zp) return;
      const Op = null !== (Zp = zp.terrain) && void 0 !== Zp ? Zp : "other",
        {
          tl: Dp,
          instances: ap
        } = function(pp, op) {
          switch (pp) {
            case "drawArrays":
              return {
                tl: [
                  [op[1], op[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                tl: [
                  [op[1], op[2]]
                ], instances: op[3]
              };
            case "drawElements":
              return {
                tl: [
                  [0, op[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                tl: [
                  [0, op[1]]
                ], instances: op[4]
              };
            case "multiDrawArraysWEBGL": {
              const pp = op[1],
                gp = op[3],
                Zp = op[2],
                Tp = op[4],
                zp = [];
              for (let Op = 0; Op < op[5]; Op++) zp.push([pp[Zp + Op], gp[Tp + Op]]);
              return {
                tl: zp,
                instances: 1
              }
            }
            default:
              return {
                tl: [], instances: 0
              }
          }
        }(op, gp),
        Bp = "inst" === zp.terrain ? ap : Dp.reduce(((pp, op) => {
          let [, gp] = op;
          return pp + gp
        }), 0) / 6;
      if (hp[Op].draws++, hp[Op].faces += Bp, null === zp.terrain) return;
      if (Cp.I.context = pp, !zp.firstDraw) {
        zp.firstDraw = !0, To(pp, Tp, zp), Oo || (Oo = !0, dp(function(pp) {
          var op;
          const gp = pp.getParameter(Cp.o.DEPTH_FUNC),
            Zp = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Tp = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in pp && pp.getParameter(Cp.o.DRAW_FRAMEBUFFER_BINDING)) {
            const op = pp;
            Tp = op.getFramebufferAttachmentParameter(Cp.o.DRAW_FRAMEBUFFER, Cp.o.DEPTH_ATTACHMENT, Cp.o.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(op.getFramebufferAttachmentParameter(Cp.o.DRAW_FRAMEBUFFER,Cp.o.DEPTH_ATTACHMENT,Cp.o.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(op.getFramebufferAttachmentParameter(Cp.o.DRAW_FRAMEBUFFER,Cp.o.DEPTH_ATTACHMENT,Cp.o.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const zp = pp.getParameter(Cp.o.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(op=Zp[gp])&&void 0!==op?op:`0x${gp.toString(16)}`} clear ${zp}${516===gp||518===gp?" (reverse-Z)":""}, samples ${String(pp.getParameter(Cp.o.SAMPLES))}, ${Tp}`
        }(pp)));
        const gp = pp.getError();
        gp !== Cp.o.NO_ERROR && Ep.gl < Pp.e && (Ep.gl++, dp(`GL error 0x${gp.toString(16)} after program ${(0,Cp.T)(zp)}'s first terrain draw (${op})`))
      }
      const Ip = Cp.I.pendingCheck;
      null !== Ip && (Ip.terrainDraws++, Ip.draws.length < Pp.h && Sp(pp, Tp, zp, op, Dp, ap))
    }
    let Oo = !1;
    const Do = new WeakSet;
    var ao = gp(6619),
      Bo = gp(7250);
    const Io = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let bo = !1;
    const jo = new WeakSet,
      qo = new WeakMap,
      Co = new WeakMap,
      io = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Uo = 0,
      ro = !1,
      Vo = null,
      vo = {
        draws: 0,
        faces: 0
      };

    function So(pp) {
      const op = globalThis[pp];
      return null === op || void 0 === op ? void 0 : op.prototype
    }

    function Ro(pp) {
      return pp && "function" === typeof pp[Symbol.iterator] ? [...pp].sort().join(" ") : ""
    }

    function Fo(pp, op) {
      const gp = null !== pp && void 0 !== pp ? pp : {},
        Zp = null !== op && void 0 !== op ? op : Object.keys(Object.getPrototypeOf(gp)).concat(Object.keys(gp));
      return [...new Set(Zp)].filter((pp => "number" === typeof gp[pp])).map((pp => `${pp} ${String(gp[pp])}`)).join(", ")
    }

    function Ao(pp, op) {
      var gp;
      const Zp = null !== (gp = op.vertex) && void 0 !== gp ? gp : {};
      if (Zp.module && jo.has(Zp.module)) {
        var Tp;
        const gp = String(null !== (Tp = Zp.entryPoint) && void 0 !== Tp ? Tp : "");
        if (gp.startsWith("vs_packed") && qo.set(pp, gp), !ro) {
          var zp, Op, Dp, ap, Bp;
          ro = !0;
          const pp = null !== (zp = op.depthStencil) && void 0 !== zp ? zp : {},
            Zp = null !== (Op = op.multisample) && void 0 !== Op ? Op : {},
            Tp = String(null !== (Dp = pp.depthCompare) && void 0 !== Dp ? Dp : "");
          dp(`WebGPU terrain pipeline ${gp}: depth ${String(null!==(ap=pp.format)&&void 0!==ap?ap:"none")} ${Tp}${Tp.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Bp=Zp.count)&&void 0!==Bp?Bp:1)}`)
        }
      }
    }

    function yo(pp) {
      (0, Pp.n)(pp, "setPipeline", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return Co.set(this, gp[0]), (0, Pp.k)(pp, this, gp)
      }));
      for (const op of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Pp.n)(pp, op, (pp => function() {
        const gp = Co.get(this),
          Zp = gp ? qo.get(gp) : void 0;
        for (var Tp = arguments.length, zp = new Array(Tp), Op = 0; Op < Tp; Op++) zp[Op] = arguments[Op];
        return void 0 !== Zp && so(op, Zp, zp), (0, Pp.k)(pp, this, zp)
      }))
    }

    function so(pp, op, gp) {
      var Zp;
      (vo.draws++, "draw" === pp || "drawIndexed" === pp) && (vo.faces += gp[0] * (null !== (Zp = gp[1]) && void 0 !== Zp ? Zp : 1) / 6);
      if (null !== Vo && Vo.length < Pp.h) {
        const Zp = ("draw" === pp ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === pp ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((op, Zp) => {
          const Tp = pp.endsWith("Indirect") ? gp[1] : gp[Zp];
          return `${op} ${String(null!==Tp&&void 0!==Tp?Tp:"instances"===op?1:0)}`
        }));
        Vo.push(`  ${op} ${pp} ${Zp.join(" ")}`)
      }
    }

    function Jo() {
      if (bo || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      bo = !0, (0, Pp.n)(So("GPU"), "requestAdapter", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return (0, Pp.k)(pp, this, gp).then((pp => {
          var op;
          pp ? function(pp) {
            var op;
            const gp = null !== (op = pp.info) && void 0 !== op ? op : {};
            dp(`WebGPU adapter ${["vendor","architecture","device","description"].map((pp=>{var op;return`${pp} "${String(null!==(op=gp[pp])&&void 0!==op?op:"")}"`})).join(" ")}${pp.isFallbackAdapter?" (fallback)":""}`), dp(`WebGPU adapter features ${Ro(pp.features)}`), dp(`WebGPU adapter limits ${Fo(pp.limits,Io)}`), Vp(`WebGPU adapter all limits ${Fo(pp.limits,null)}`)
          }(pp) : dp(`WebGPU requestAdapter(${JSON.stringify(null!==(op=gp[0])&&void 0!==op?op:{})}) gave none`);
          return pp
        }))
      })), (0, Pp.n)(So("GPUAdapter"), "requestDevice", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return (0, Pp.k)(pp, this, gp).then((pp => (function(pp) {
          dp(`WebGPU device features ${Ro(pp.features)}`), dp(`WebGPU device limits ${Fo(pp.limits,Io)}`), pp.addEventListener("uncapturederror", (pp => {
            if (io.uncaptured < Pp.e) {
              var op, gp, Zp;
              io.uncaptured++;
              const Tp = pp.error;
              dp(`WebGPU uncaptured ${null!==(op=null===Tp||void 0===Tp||null===(gp=Tp.constructor)||void 0===gp?void 0:gp.name)&&void 0!==op?op:"error"}: ${vp(String(null!==(Zp=null===Tp||void 0===Tp?void 0:Tp.message)&&void 0!==Zp?Zp:""),600)}`)
            }
          }));
          const op = pp.lost;
          null === op || void 0 === op || op.then((pp => {
            var op;
            dp(`WebGPU device lost (${String(pp.reason)}): ${vp(String(null!==(op=pp.message)&&void 0!==op?op:""),600)}`)
          }))
        }(pp), pp)), (pp => {
          throw dp(`WebGPU requestDevice failed: ${String(pp)}`), pp
        }))
      }));
      const pp = So("GPUDevice");
      (0, Pp.n)(pp, "createShaderModule", (pp => function() {
        for (var op, gp, Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
        const Op = (0, Pp.k)(pp, this, Tp);
        return function(pp, op) {
          const gp = op.includes("decodeQuad");
          gp && jo.add(pp);
          const Zp = pp.getCompilationInfo;
          null === Zp || void 0 === Zp || Zp.call(pp).then((pp => {
            if (0 === pp.messages.length && !gp) return;
            const op = {};
            for (const gp of pp.messages) {
              var Zp;
              op[String(gp.type)] = (null !== (Zp = op[String(gp.type)]) && void 0 !== Zp ? Zp : 0) + 1
            }
            const Tp = pp.messages.map((pp => `${String(pp.type)} ${String(pp.lineNum)}:${String(pp.linePos)} ${String(pp.message)}`)).join("\n");
            io.compile < Pp.e && (io.compile++, dp(`WebGPU ${gp?"terrain ":""}shader module compiled: ${JSON.stringify(op)}${Tp?` first: ${vp(Tp.split("\n")[0],300)}`:""}`)), Tp && Vp(`WebGPU shader module messages:\n${vp(Tp)}`)
          }))
        }(Op, String(null !== (op = (null !== (gp = Tp[0]) && void 0 !== gp ? gp : {}).code) && void 0 !== op ? op : "")), Op
      })), (0, Pp.n)(pp, "createRenderPipeline", (pp => function() {
        for (var op, gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        const zp = (0, Pp.k)(pp, this, Zp);
        return Ao(zp, null !== (op = Zp[0]) && void 0 !== op ? op : {}), zp
      })), (0, Pp.n)(pp, "createRenderPipelineAsync", (pp => function() {
        for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
        return (0, Pp.k)(pp, this, gp).then((pp => {
          var op;
          return Ao(pp, null !== (op = gp[0]) && void 0 !== op ? op : {}), pp
        }), (pp => {
          var op;
          throw function(pp, op) {
            var gp, Zp, Tp;
            if (io.rejected >= Pp.e) return;
            io.rejected++;
            const {
              reason: zp,
              message: Op
            } = null !== op && void 0 !== op ? op : {}, Dp = String(null !== (gp = (null !== (Zp = pp.vertex) && void 0 !== Zp ? Zp : {}).entryPoint) && void 0 !== gp ? gp : "");
            dp(`WebGPU pipeline "${String(null!==(Tp=pp.label)&&void 0!==Tp?Tp:"")}" ${Dp} rejected (${String(null!==zp&&void 0!==zp?zp:"no reason")}): ${vp(String(null!==Op&&void 0!==Op?Op:op),600)}`)
          }(null !== (op = gp[0]) && void 0 !== op ? op : {}, pp), pp
        }))
      })), (0, Pp.n)(So("GPUCanvasContext"), "configure", (pp => function() {
        for (var op, gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
        const zp = null !== (op = Zp[0]) && void 0 !== op ? op : {};
        var Op, Dp;
        Uo++ < 3 && dp(`WebGPU canvas ${String(zp.format)} ${String(null!==(Op=zp.colorSpace)&&void 0!==Op?Op:"srgb")} alpha ${String(null!==(Dp=zp.alphaMode)&&void 0!==Dp?Dp:"opaque")}`);
        return (0, Pp.k)(pp, this, Zp)
      })), yo(So("GPURenderPassEncoder")), yo(So("GPURenderBundleEncoder"))
    }
    const Lo = 1e4,
      ko = 6e4,
      Mo = 5e3,
      no = 3e3,
      Xo = 100;
    let mo = null,
      Wo = !1,
      co = {
        ...ao.e
      },
      Go = !1,
      wo = null,
      Po = 0,
      Ho = () => {};
    const uo = new Promise((pp => {
      Ho = pp
    }));

    function Yo() {
      var pp;
      Wo || (Wo = !0, co = Object.assign(window.bloxdRenderDebug ??= {
        ...ao.e
      }, {
        faceCull: "0" === (0, zp.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (pp = (0, zp.n)("adrenoProbe")) && void 0 !== pp ? pp : ""
      }), dp("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Hp || "undefined" === typeof window || (Hp = !0, "undefined" !== typeof WebGL2RenderingContext && oo(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && oo(WebGLRenderingContext.prototype, !1)), Jo(), (0, zp.c)("renderProbe", (() => {
        eo("console")
      })), ho(), setInterval(Ko, Mo))
    }

    function xo(pp) {
      var op, gp;
      Yo(), mo = null !== (op = null === pp || void 0 === pp ? void 0 : pp.backend) && void 0 !== op ? op : null;
      const Zp = `, renderer param ${null!==(gp=(0,zp.n)("renderer"))&&void 0!==gp?gp:"none"}, faceCull ${"0"===co.faceCull?"off (whole parts)":"on"}, adrenoProbe ${co.adrenoProbe||"none"}`;
      dp(`${(0,Bo.b)(pp)}${null===pp?"":Zp}`)
    }

    function Qo() {
      const pp = performance.now(),
        op = Eo(uo, Lo, ko).then((op => eo(`${Math.round((performance.now()-pp)/1e3)} s after playable${op?"":", no terrain drawn yet"}`)));
      (0, Tp.e)(dp, (async () => {
        await op, await wo
      }))
    }
    async function Eo(pp, op, gp) {
      const Tp = (0, Zp.d)(gp).then((() => !1));
      return await (0, Zp.d)(op), Promise.race([pp.then((() => !0)), Tp])
    }

    function ho() {
      requestAnimationFrame((() => {
        Po++, ho()
      }))
    }

    function to() {
      var pp, op, gp;
      if (Go) return;
      (Go = !0, dp(`renderer caps ${null!==(pp=co.caps)&&void 0!==pp?pp:"(not noted)"}; terrain fetch ${null!==(op=co.fetch)&&void 0!==op?op:"(not noted)"}`), co.adrenoProbe) && dp(`adrenoProbe ${co.adrenoProbe} asked; in force (storage fetch only): ${null!==(gp=co.probe)&&void 0!==gp?gp:"(not noted)"}`);
      const Zp = Cp.I.context;
      if (Zp) {
        for (const pp of function(pp) {
            var op;
            const gp = [],
              Zp = pp.getExtension("WEBGL_debug_renderer_info"),
              Tp = Zp ? pp.getParameter(Zp.UNMASKED_VENDOR_WEBGL) : "(masked)",
              zp = Zp ? pp.getParameter(Zp.UNMASKED_RENDERER_WEBGL) : "(masked)";
            gp.push(`GL ${String(pp.getParameter(pp.VERSION))} | ${String(pp.getParameter(pp.SHADING_LANGUAGE_VERSION))} | ${String(pp.getParameter(pp.VENDOR))} / ${String(pp.getParameter(pp.RENDERER))}`), gp.push(`GL unmasked ${Tp} / ${zp}`);
            const Op = [
              ["MAX_TEXTURE_SIZE", pp.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", pp.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", pp.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", pp.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", pp.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", pp.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", pp.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in pp && Op.push(["MAX_UNIFORM_BLOCK_SIZE", pp.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", pp.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", pp.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", pp.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), gp.push(`GL limits ${Op.map((op=>{let[gp,Zp]=op;return`${gp} ${String(pp.getParameter(Zp))}`})).join(", ")}`);
            const Dp = (op, gp) => {
              const Zp = pp.getShaderPrecisionFormat(op, pp.HIGH_FLOAT),
                Tp = pp.getShaderPrecisionFormat(op, pp.HIGH_INT);
              return `${gp} highp float ${Zp?`${Zp.rangeMin}/${Zp.rangeMax}/${Zp.precision}`:"?"} int ${Tp?`${Tp.rangeMin}/${Tp.rangeMax}/${Tp.precision}`:"?"}`
            };
            gp.push(`GL precision ${Dp(pp.VERTEX_SHADER,"VS")}, ${Dp(pp.FRAGMENT_SHADER,"FS")}`);
            const ap = pp.getContextAttributes();
            return gp.push(`GL context ${JSON.stringify(ap)} drawingBuffer ${pp.drawingBufferWidth}x${pp.drawingBufferHeight}${"drawingBufferFormat"in pp?` format 0x${Number(pp.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in pp?` ${String(pp.drawingBufferColorSpace)}`:""}`), gp.push(`GL extensions ${(null!==(op=pp.getSupportedExtensions())&&void 0!==op?op:[]).join(" ")}`), gp
          }(Zp)) dp(pp);
        ! function() {
          if (!Cp.I.context) return;
          let pp = 0,
            op = 0;
          for (const [gp, Zp] of Cp.O) !Zp.gl.isContextLost() && Zp.gl.isProgram(gp) && (op++, To(Zp.gl, gp, Zp), null !== Zp.terrain && pp++);
          dp(`programs: ${op} live of ${Cp.O.length} linked, ${pp} packed terrain; CPU page copies ${Math.round(Cp.I.shadowBytes/1048576)} MiB (${Cp.I.uncopied} over budget)`)
        }()
      }
    }

    function eo(pp) {
      return wo ??= async function(pp) {
        to(), "webgpu" === mo ? (fo(), "1" === co.slotCheck && dp("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), co.slotCheck = "1", await
          function(pp) {
            if (null !== Vo) return Promise.resolve();
            const op = [];
            return Vo = op, new Promise((gp => {
              setTimeout((() => {
                Vo = null, dp(`WebGPU draw ranges (${pp}): ${op.length} terrain draws recorded in a second (first ${Pp.h}; bundles replay without new ones)`);
                for (const pp of op) dp(pp);
                gp()
              }), 1e3)
            }))
          }(pp), await async function() {
            if (await (0, ao.k)(co, "slotCheck", ["1"], no, Xo), "1" === co.slotCheck) return void dp(`slot check: no answer in ${no} ms (only the storage fetch has one; a later answer logs on its own)`);
            fo()
          }()) : await wp(pp);
        dp(`check (${pp}) done: bloxdDebug.save() downloads it all`)
      }(pp).catch((op => {
        dp(`check (${pp}) failed: ${String(op)}`)
      })).finally((() => {
        wo = null
      })), wo
    }

    function fo() {
      void 0 !== co.slotCheck && "1" !== co.slotCheck && (dp(co.slotCheck), delete co.slotCheck)
    }

    function Ko() {
      const pp = pp => Po ? (pp / Po).toFixed(1) : "0",
        op = function() {
          const pp = vo;
          return vo = {
            draws: 0,
            faces: 0
          }, pp
        }(),
        gp = function() {
          const pp = hp;
          return hp = {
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
          }, pp
        }(),
        Zp = function() {
          const pp = tp;
          return tp = {
            buffer: 0,
            texture: 0
          }, pp
        }();
      fo(), ("webgpu" === mo ? op.draws : gp.inst.draws + gp.tex.draws) > 0 && Ho();
      const Tp = "webgpu" === mo ? [`terrain ${pp(op.draws)} draws ${pp(op.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((pp => gp[pp].draws > 0)).map((op => `${op} ${pp(gp[op].draws)} draws ${pp(gp[op].faces)} faces a frame`));
      dp(`${Po} frames: ${Tp.join(", ")||"no draws"}; uploaded ${Math.round(Zp.buffer/1024)} KiB to buffers, ${Math.round(Zp.texture/1024)} KiB to data textures`), Po = 0
    }
  },
  7235: (pp, op, gp) => {
    gp.d(op, {
      C: () => ip,
      E: () => Op,
      F: () => qp,
      G: () => Vp,
      I: () => vp,
      M: () => Fp,
      O: () => rp,
      Q: () => zp,
      T: () => Up,
      U: () => dp,
      e: () => ap,
      h: () => Bp,
      l: () => Ip,
      o: () => Zp,
      p: () => Cp,
      q: () => Dp,
      s: () => lp,
      t: () => bp,
      x: () => Tp,
      y: () => jp
    });
    const Zp = {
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
      Tp = "_vs2fs_location0";

    function zp(pp) {
      return pp.replace(`\nvec3 ${Tp} = vec3(0);\n`, `\nout vec3 ${Tp};\n`)
    }
    const Op = 0,
      Dp = 4,
      ap = 6,
      Bp = [0, 1, 2, 0, 2, 3],
      Ip = 2048,
      lp = 4,
      bp = 256,
      jp = 64,
      qp = 268435456,
      Cp = 65536,
      ip = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Up(pp) {
      return null === pp.name ? `#${pp.id}` : `#${pp.id} ${pp.name}`
    }
    const rp = [],
      dp = new WeakMap,
      Vp = new WeakMap,
      vp = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Sp = 1;
    const Rp = new WeakMap;

    function Fp(pp) {
      if (null === pp) return 0;
      let op = Rp.get(pp);
      return void 0 === op && (op = Sp++, Rp.set(pp, op)), op
    }
  },
  7241: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      h: () => zp,
      k: () => Op,
      n: () => Dp
    });
    var Zp = gp(7247);
    const Tp = 20,
      zp = 24,
      Op = Reflect.apply;

    function Dp(pp, op, gp) {
      if (!pp) return;
      const Tp = pp[op];
      if ("function" === typeof Tp) {
        const zp = gp(Tp);
        pp[op] = zp, (0, Zp.n)(zp, Tp)
      }
    }
  },
  7250: (pp, op, gp) => {
    function Zp(pp) {
      if (null === pp) return "backend: none picked (no renderer build)";
      const op = pp.adapter ? `${pp.adapter.vendor}/${pp.adapter.architecture}` : "none";
      return `backend ${pp.backend}: reason ${pp.reason}, source ${pp.source}, adapter ${op}`
    }
    gp.d(op, {
      b: () => Zp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);