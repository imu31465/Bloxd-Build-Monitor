export const id = 63;
export const ids = [63];
export const modules = {
  6642: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx
    });
    var Zx = gx(24),
      Px = gx(32),
      Ux = gx(1540),
      bx = gx(4468);
    const Fx = 3e4,
      fx = 1e3;

    function zx() {
      return "visible" === document.visibilityState && "inGame" === Zx.e.get("gameState") && (0, Ux.w)()
    }

    function kx(xx, px) {
      (0, bx.l)() || function(xx, px, gx) {
        let Zx = 0;
        const Px = setInterval((() => {
          px() && (Zx += fx, Zx >= xx && (clearInterval(Px), gx()))
        }), fx)
      }(Fx, zx, (() => {
        px().then((() => {
          xx(`saved for the player after ${Fx/1e3} s of play`), (0, bx.t)(), Px.m.Ak("chat", {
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
  6633: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      installRenderDebug: () => Op,
      renderDebugPlayable: () => Mp,
      startRenderDebug: () => Vp,
      waitForDraw: () => Gp
    });
    var Zx = gx(2280),
      Px = gx(6642),
      Ux = gx(4468);
    const bx = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Fx(xx) {
      return 7 & xx
    }

    function fx(xx) {
      return xx >>> 11 & 1
    }

    function zx(xx) {
      return [1 + (xx >>> 18 & 63), 1 + (xx >>> 24 & 63)]
    }

    function kx(xx, px) {
      const [gx, , Zx] = xx, Px = Fx(Zx), Ux = function(xx, px, gx) {
        return px + (1 === (22 >>> xx & 1) ? 4 - gx : gx) & 3
      }(Px, fx(Zx), px), bx = Px >>> 1, [kx, sx] = zx(gx), ax = 1 === Ux || 2 === Ux ? kx : 0, wx = Ux >= 2 ? sx : 0, Nx = [63 & gx, gx >>> 6 & 63, gx >>> 12 & 63];
      return Nx[2 === bx ? 0 : 2] += ax, Nx[1 === bx ? 0 : 1] += wx, Nx[1] += function(xx, px, gx) {
        if (xx >>> 21 & 1) return 0;
        const Zx = px >>> 1 !== 1;
        return (Zx ? gx >= 2 : 2 === px) ? -(xx >>> 12 & 15) / 16 : Zx ? (xx >>> 24 & 15) / 16 : 0
      }(Zx, Px, Ux), Nx
    }

    function sx(xx) {
      const px = Math.max(...zx(xx[0]));
      return 1 === px ? "1" : px <= 4 ? "2-4" : px <= 16 ? "5-16" : "17-64"
    }
    const ax = 16;

    function wx(xx) {
      let px = 2166136261;
      for (let gx = 0; gx < xx.length; gx++) px = Math.imul(px ^ xx[gx], 16777619);
      return px >>> 0
    }

    function Nx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Zx = Math.max(0, px - gx),
        Px = Math.min(xx.length, px + gx),
        Ux = [];
      for (let bx = Zx; bx < Px; bx++) {
        const gx = xx[bx].toString(16).padStart(2, "0");
        Ux.push(bx === px ? `[${gx}]` : gx)
      }
      return Ux.join(" ")
    }
    var lx = gx(6648);
    class Ix {
      constructor(xx, px) {
        this.print = xx, this.now = px, this.shown = 0, this.vk = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.gs = [], this.dropped = 0
      }
      line(xx) {
        const px = this.now();
        if (px - this.second >= 1e3 && (this.second = px, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.vk++, void this.store(xx);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${xx} (the last line here: the rest go to bloxdDebug.save())` : xx)
      }
      keep(xx) {
        this.sections++, this.store(xx)
      }
      store(xx) {
        this.gs.push(`${new Date(Date.now()).toISOString()} ${xx}`), this.gs.length > 2e4 && (this.gs.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.vk} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.gs].join("\n")
      }
    }
    let cx = null;

    function vx() {
      if (null === cx) {
        const xx = new Ix((xx => {
          (0, Ux.i)("render", xx)
        }), (() => performance.now()));
        (0, Ux.h)("render", (() => xx.dump())), cx = xx
      }
      return cx
    }

    function dx(xx) {
      vx().line(xx)
    }

    function Yx(xx) {
      vx().keep(xx)
    }

    function qx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return xx.length <= px ? xx : `${xx.slice(0,px)}... (${xx.length-px} more characters)`
    }

    function hx(xx, px, gx, Zx, Px, Ux) {
      const bx = lx.V.pendingCheck;
      if (null === bx) return;
      const Fx = "undefined" !== typeof WebGL2RenderingContext && xx instanceof WebGL2RenderingContext,
        fx = {
          gl: xx,
          program: gx,
          call: Zx,
          hI: Px,
          instances: Ux,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (bx.draws.push(fx), Fx) try {
        const Zx = function(xx) {
          const px = [],
            gx = new Map,
            Zx = Math.min(16, xx.getParameter(lx.p.MAX_VERTEX_ATTRIBS));
          for (let Px = 0; Px < Zx; Px++) {
            if (!xx.getVertexAttrib(Px, lx.p.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Zx = xx.getVertexAttrib(Px, lx.p.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Ux = xx.getVertexAttribOffset(Px, lx.p.VERTEX_ATTRIB_ARRAY_POINTER),
              bx = xx.getVertexAttrib(Px, lx.p.VERTEX_ATTRIB_ARRAY_STRIDE),
              Fx = xx.getVertexAttrib(Px, lx.p.VERTEX_ATTRIB_ARRAY_SIZE),
              fx = xx.getVertexAttrib(Px, lx.p.VERTEX_ATTRIB_ARRAY_TYPE),
              zx = "VERTEX_ATTRIB_ARRAY_INTEGER" in xx && xx.getVertexAttrib(Px, lx.p.VERTEX_ATTRIB_ARRAY_INTEGER),
              kx = "VERTEX_ATTRIB_ARRAY_DIVISOR" in xx ? xx.getVertexAttrib(Px, lx.p.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            gx.set(Px, {
              buffer: Zx,
              offset: Ux,
              stride: bx
            }), px.push(`@${Px} buf#${(0,lx.Y)(Zx)} +${Ux} stride ${bx} ${Fx}x0x${fx.toString(16)}${zx?" int":""} div ${kx}`)
          }
          return {
            lines: px,
            byLocation: gx
          }
        }(xx);
        if (fx.attributes = Zx.lines, "inst" === gx.terrain) {
          const {
            group: Px,
            chunk: Fx
          } = function(xx, px, gx) {
            const Zx = px.get(lx.d),
              Px = xx.getVertexAttrib(lx.d, lx.p.CURRENT_VERTEX_ATTRIB),
              Ux = Zx ? `+${Zx.offset}` : Px ? Array.from(Px).slice(0, 3).join(",") : "?";
            let bx = gx.groups.get(Ux);
            return void 0 === bx && (bx = gx.groups.size, gx.groups.set(Ux, bx)), {
              group: bx,
              chunk: Ux
            }
          }(xx, Zx.byLocation, bx);
          fx.group = Px, fx.chunk = Fx;
          for (const xx of [lx.O, lx.t]) {
            var zx;
            const px = null === (zx = Zx.byLocation.get(xx)) || void 0 === zx ? void 0 : zx.buffer;
            px && fx.pages.push({
              kind: "buf",
              buffer: px
            })
          }! function(xx, px, gx, Zx, Px, Ux, bx) {
            const Fx = Zx.get(lx.O),
              fx = bx.parts.get(Ux);
            if (void 0 === fx && bx.parts.size >= lx.x) return;
            const zx = Math.min(Px, lx.G, lx.A - (null !== fx && void 0 !== fx ? fx : 0));
            if (null === Fx || void 0 === Fx || !Fx.buffer || zx <= 0) return;
            const kx = nx(xx, px, gx);
            if (!kx) return;
            const sx = Fx.stride || 12,
              ax = Hx(xx, Fx.buffer, Fx.offset, (zx - 1) * sx + 12),
              wx = new DataView(ax.buffer),
              Nx = function(xx, px) {
                const gx = function(xx) {
                    const px = Xx.get(xx);
                    if (void 0 !== px && (null === px || xx.isProgram(px))) return px;
                    lx.V.inProbe = !0;
                    let gx = null;
                    try {
                      gx = ox(xx, Bx, ex, "fed", "the record feed")
                    } finally {
                      lx.V.inProbe = !1
                    }
                    return Xx.set(xx, gx), gx
                  }(xx),
                  Zx = gx ? Cx(xx, gx, px, (() => {
                    xx.drawArraysInstanced(lx.p.POINTS, 0, 1, px)
                  }), "decode probe input (the record feed)") : null;
                return Zx ? new Uint32Array(Zx.buffer) : null
              }(xx, zx);
            Nx || bx.fed.failed++;
            const Ix = Cx(xx, kx, 4 * zx, (() => {
              xx.drawArraysInstanced(lx.p.POINTS, 0, 4, zx)
            }));
            if (!Ix) return;
            bx.parts.set(Ux, (null !== fx && void 0 !== fx ? fx : 0) + zx);
            for (let lx = 0; lx < zx; lx++) {
              const xx = lx * sx,
                px = [wx.getUint32(xx, !0), wx.getUint32(xx + 4, !0), wx.getUint32(xx + 8, !0)],
                gx = Nx ? [Nx[3 * lx], Nx[3 * lx + 1], Nx[3 * lx + 2]] : px;
              Nx && (bx.fed.records++, gx.some(((xx, gx) => xx !== px[gx])) && (bx.fed.differing++, bx.fed.first.length < 8 && bx.fed.first.push(`part ${Ux} instance ${lx}: fed ${gx.map(Kx).join(" ")} buffer ${px.map(Kx).join(" ")}`)));
              for (let Zx = 0; Zx < 4; Zx++) {
                const xx = 3 * (4 * lx + Zx);
                bx.vertices.push({
                  record: gx,
                  slot: Zx,
                  group: Ux,
                  gpu: [Ix[xx], Ix[xx + 1], Ix[xx + 2]]
                })
              }
            }
          }(xx, px, gx, Zx.byLocation, Ux, Px, bx)
        } else {
          const Zx = yx(xx, px, 16),
            Ux = yx(xx, px, 8);
          for (const xx of [Zx, Ux]) xx && fx.pages.push({
            kind: "tex",
            texture: xx
          });
          Zx && function(xx, px, gx, Zx, Px, Ux) {
            if (Ux.parts.size >= lx.x) return;
            const bx = nx(xx, px, gx);
            if (!bx) return;
            let Fx = 6 * lx.A;
            const fx = [];
            for (const [wx, Nx] of Px) {
              const xx = Math.min(Nx, Fx, Math.max(6, 6 * Math.floor(lx.A / Px.length)));
              xx > 0 && (fx.push([wx, xx]), Fx -= xx)
            }
            const zx = fx.reduce(((xx, px) => {
                let [, gx] = px;
                return xx + gx
              }), 0),
              kx = Cx(xx, bx, zx, (() => {
                for (const [px, gx] of fx) xx.drawArrays(lx.p.POINTS, px, gx)
              }));
            if (!kx) return;
            let sx = 0;
            for (const [wx, Nx] of fx) {
              const px = Math.floor(wx / 6),
                gx = Math.floor((wx + Nx - 1) / 6) - px + 1,
                Px = Dx(xx, Zx, lx.l, px, gx);
              for (let xx = wx; xx < wx + Nx; xx++, sx++) {
                var ax;
                const gx = 4 * (Math.floor(xx / 6) - px),
                  Zx = [Px[gx], Px[gx + 1], Px[gx + 2]];
                Ux.parts.set(Px[gx + 3], (null !== (ax = Ux.parts.get(Px[gx + 3])) && void 0 !== ax ? ax : 0) + (xx % 6 === 0 ? 1 : 0)), Ux.vertices.push({
                  record: Zx,
                  slot: lx.h[xx % 6],
                  group: Px[gx + 3],
                  gpu: [kx[3 * sx], kx[3 * sx + 1], kx[3 * sx + 2]]
                })
              }
            }
          }(xx, px, gx, Zx, Px, bx)
        }
      } catch (kx) {
        dx(`decode probe failed on program ${(0,lx.db)(gx)}: ${String(kx)}`)
      }
    }

    function nx(xx, px, gx) {
      if (void 0 !== gx.probe) return gx.probe && Lx(xx, px, gx.probe), gx.probe;
      gx.probe = null, lx.V.inProbe = !0;
      try {
        gx.probe = function(xx, px) {
          return ox(xx, (0, lx.$)(px.vertex), px.fragment, lx.E, `program ${(0,lx.db)(px)}'s twin`)
        }(xx, gx)
      } finally {
        lx.V.inProbe = !1
      }
      return gx.probe && Lx(xx, px, gx.probe), gx.probe
    }

    function ox(xx, px, gx, Zx, Px) {
      const Ux = [xx.createShader(lx.p.VERTEX_SHADER), xx.createShader(lx.p.FRAGMENT_SHADER)],
        bx = xx.createProgram();
      if (!bx || !Ux[0] || !Ux[1]) return null;
      xx.shaderSource(Ux[0], px), xx.shaderSource(Ux[1], gx);
      for (const fx of Ux) xx.compileShader(fx), xx.attachShader(bx, fx);
      xx.transformFeedbackVaryings(bx, [Zx], lx.p.INTERLEAVED_ATTRIBS), xx.linkProgram(bx);
      for (const fx of Ux) xx.deleteShader(fx);
      var Fx;
      return xx.getProgramParameter(bx, lx.p.LINK_STATUS) ? bx : (dx(`decode probe: ${Px} failed to link: ${qx(null!==(Fx=xx.getProgramInfoLog(bx))&&void 0!==Fx?Fx:"",300)}`), xx.deleteProgram(bx), null)
    }

    function Lx(xx, px, gx) {
      const Zx = xx.getProgramParameter(px, lx.p.ACTIVE_UNIFORM_BLOCKS);
      for (let Fx = 0; Fx < Zx; Fx++) {
        const Zx = xx.getActiveUniformBlockName(px, Fx),
          Px = null === Zx ? lx.p.INVALID_INDEX : xx.getUniformBlockIndex(gx, Zx);
        Px !== lx.p.INVALID_INDEX && xx.uniformBlockBinding(gx, Px, xx.getActiveUniformBlockParameter(px, Fx, lx.p.UNIFORM_BLOCK_BINDING))
      }
      const Px = xx.getParameter(lx.p.CURRENT_PROGRAM);
      xx.useProgram(gx);
      const Ux = xx.getProgramParameter(px, lx.p.ACTIVE_UNIFORMS),
        bx = xx.getActiveUniforms(px, [...Array(Ux).keys()], lx.p.UNIFORM_BLOCK_INDEX);
      for (let Fx = 0; Fx < Ux; Fx++) {
        const Zx = xx.getActiveUniform(px, Fx);
        if (!Zx || -1 !== bx[Fx]) continue;
        const Px = Zx.name.replace(/\[0\]$/, "");
        for (let Ux = 0; Ux < Zx.size; Ux++) {
          const bx = Zx.size > 1 ? `${Px}[${Ux}]` : Zx.name,
            Fx = xx.getUniformLocation(px, bx),
            fx = xx.getUniformLocation(gx, bx);
          Fx && fx && Tx(xx, fx, Zx.type, xx.getUniform(px, Fx))
        }
      }
      xx.useProgram(Px)
    }

    function Tx(xx, px, gx, Zx) {
      const Px = ArrayBuffer.isView(Zx) ? Array.from(Zx) : [Number(Zx)];
      switch (gx) {
        case lx.p.FLOAT:
          return void xx.uniform1f(px, Px[0]);
        case lx.p.FLOAT_VEC2:
          return void xx.uniform2fv(px, Px);
        case lx.p.FLOAT_VEC3:
          return void xx.uniform3fv(px, Px);
        case lx.p.FLOAT_VEC4:
          return void xx.uniform4fv(px, Px);
        case lx.p.FLOAT_MAT3:
          return void xx.uniformMatrix3fv(px, !1, Px);
        case lx.p.FLOAT_MAT4:
          return void xx.uniformMatrix4fv(px, !1, Px);
        case lx.p.UNSIGNED_INT:
          return void xx.uniform1ui(px, Px[0]);
        case lx.p.UNSIGNED_INT_VEC2:
          return void xx.uniform2uiv(px, Px);
        case lx.p.UNSIGNED_INT_VEC3:
          return void xx.uniform3uiv(px, Px);
        case lx.p.UNSIGNED_INT_VEC4:
          return void xx.uniform4uiv(px, Px);
        case lx.p.INT_VEC2:
          return void xx.uniform2iv(px, Px);
        case lx.p.INT_VEC3:
          return void xx.uniform3iv(px, Px);
        case lx.p.INT_VEC4:
          return void xx.uniform4iv(px, Px);
        default:
          xx.uniform1i(px, Px[0])
      }
    }

    function Cx(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Ux = xx.getParameter(lx.p.CURRENT_PROGRAM),
        bx = xx.getParameter(lx.p.TRANSFORM_FEEDBACK_BINDING),
        Fx = xx.getParameter(lx.p.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        fx = xx.getParameter(lx.p.COPY_READ_BUFFER_BINDING),
        zx = xx.isEnabled(lx.p.RASTERIZER_DISCARD),
        kx = xx.createTransformFeedback(),
        sx = xx.createBuffer();
      lx.V.inProbe = !0;
      try {
        const Ux = xx.getError();
        Ux !== lx.p.NO_ERROR && dx(`GL error 0x${Ux.toString(16)} pending before the decode probe (the renderer's)`), xx.useProgram(px), xx.bindTransformFeedback(lx.p.TRANSFORM_FEEDBACK, kx), xx.bindBuffer(lx.p.TRANSFORM_FEEDBACK_BUFFER, sx), xx.bufferData(lx.p.TRANSFORM_FEEDBACK_BUFFER, 12 * gx, lx.p.STREAM_READ), xx.bindBufferBase(lx.p.TRANSFORM_FEEDBACK_BUFFER, 0, sx), xx.enable(lx.p.RASTERIZER_DISCARD), xx.beginTransformFeedback(lx.p.POINTS), Zx(), xx.endTransformFeedback(), xx.bindBufferBase(lx.p.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const bx = xx.getError();
        if (bx !== lx.p.NO_ERROR) return dx(`${Px}: GL error 0x${bx.toString(16)} on the feedback draw`), null;
        const Fx = new Float32Array(3 * gx);
        return xx.bindBuffer(lx.p.COPY_READ_BUFFER, sx), xx.getBufferSubData(lx.p.COPY_READ_BUFFER, 0, Fx), Fx
      } finally {
        zx || xx.disable(lx.p.RASTERIZER_DISCARD), xx.bindTransformFeedback(lx.p.TRANSFORM_FEEDBACK, bx), xx.bindBuffer(lx.p.TRANSFORM_FEEDBACK_BUFFER, Fx), xx.bindBuffer(lx.p.COPY_READ_BUFFER, fx), xx.deleteTransformFeedback(kx), xx.deleteBuffer(sx), xx.useProgram(Ux), lx.V.inProbe = !1
      }
    }

    function Hx(xx, px, gx, Zx) {
      const Px = xx.getParameter(lx.p.COPY_READ_BUFFER_BINDING),
        Ux = new Uint8Array(Zx);
      return xx.bindBuffer(lx.p.COPY_READ_BUFFER, px), xx.getBufferSubData(lx.p.COPY_READ_BUFFER, gx, Ux), xx.bindBuffer(lx.p.COPY_READ_BUFFER, Px), Ux
    }
    const Bx = `#version 300 es\nlayout(location = ${lx.O}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      ex = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Xx = new WeakMap;

    function yx(xx, px, gx) {
      const Zx = xx.getProgramParameter(px, lx.p.ACTIVE_UNIFORMS),
        Px = xx.getParameter(lx.p.ACTIVE_TEXTURE);
      try {
        for (let Px = 0; Px < Zx; Px++) {
          const Zx = xx.getActiveUniform(px, Px);
          if ((null === Zx || void 0 === Zx ? void 0 : Zx.type) !== lx.p.UNSIGNED_INT_SAMPLER_2D) continue;
          const Ux = xx.getUniformLocation(px, Zx.name),
            bx = Ux ? xx.getUniform(px, Ux) : -1;
          if (bx < 0) continue;
          xx.activeTexture(lx.p.TEXTURE0 + bx);
          const Fx = xx.getParameter(lx.p.TEXTURE_BINDING_2D);
          if (Fx && lx.T.get(Fx) === gx) return Fx
        }
        return null
      } finally {
        xx.activeTexture(Px)
      }
    }

    function Dx(xx, px, gx, Zx, Px) {
      const Ux = new Uint32Array(4 * Px),
        bx = xx.getParameter(lx.p.READ_FRAMEBUFFER_BINDING),
        Fx = xx.createFramebuffer();
      xx.bindFramebuffer(lx.p.READ_FRAMEBUFFER, Fx), xx.framebufferTexture2D(lx.p.READ_FRAMEBUFFER, lx.p.COLOR_ATTACHMENT0, lx.p.TEXTURE_2D, px, 0);
      try {
        let px = 0;
        for (; px < Px;) {
          const bx = Zx + px,
            Fx = bx % gx,
            fx = Math.min(Px - px, gx - Fx);
          xx.readPixels(Fx, Math.floor(bx / gx), fx, 1, lx.p.RGBA_INTEGER, lx.p.UNSIGNED_INT, Ux.subarray(4 * px, 4 * (px + fx))), px += fx
        }
      } finally {
        xx.bindFramebuffer(lx.p.READ_FRAMEBUFFER, bx), xx.deleteFramebuffer(Fx)
      }
      return Ux
    }

    function Jx(xx, px, gx) {
      let Zx = 0,
        Px = 0;
      for (let fx = 0; fx < px.bytes.length; fx += lx.r) {
        Zx++;
        const xx = Math.min(fx + lx.r, px.bytes.length);
        wx(px.bytes.subarray(fx, xx)) !== wx(gx.subarray(fx, xx)) && Px++
      }
      const Ux = `${xx} ${px.bytes.length} B cpu ${wx(px.bytes).toString(16)} gpu ${wx(gx).toString(16)}, ${Px}/${Zx} blocks differ${px.missed?`, ${px.missed} GPU-side writes uncopied`:""}`;
      if (0 === Px) return Ux;
      const {
        count: bx,
        offsets: Fx
      } = function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Zx = Math.min(xx.length, px.length);
        let Px = Math.abs(xx.length - px.length);
        const Ux = [];
        for (let bx = 0; bx < Zx; bx++) xx[bx] !== px[bx] && (Px++, Ux.length < gx && Ux.push(bx));
        return {
          count: Px,
          offsets: Ux
        }
      }(px.bytes, gx);
      return Yx([`${Ux}: ${bx} bytes differ`, ...Fx.map((xx => `  +${xx}: cpu ${Nx(px.bytes,xx)} | gpu ${Nx(gx,xx)}`))].join("\n")), `${Ux}: ${bx} bytes differ, first at ${Fx.join(", ")} (context in the saved file)`
    }

    function Qx(xx) {
      if (0 === xx.vertices.length) return void dx(`decode probe (${xx.reason}): no terrain draw probed (${xx.draws.length} seen)`);
      const px = function(xx) {
          const px = new Map;
          for (const Zx of xx) {
            const xx = px.get(Zx.group);
            xx ? xx.push(Zx) : px.set(Zx.group, [Zx])
          }
          const gx = {
            vertices: xx.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Zx, Px] of px) {
            const xx = new Map,
              px = Px.map((px => {
                const gx = kx(px.record, px.slot),
                  Zx = [px.gpu[0] - gx[0], px.gpu[1] - gx[1], px.gpu[2] - gx[2]],
                  Px = Zx.map((xx => Math.round(64 * xx))).join(","),
                  Ux = xx.get(Px);
                return Ux ? Ux.count++ : xx.set(Px, {
                  count: 1,
                  offset: Zx
                }), gx
              }));
            let Ux = [0, 0, 0],
              bx = 0;
            for (const gx of xx.values()) gx.count > bx && (bx = gx.count, Ux = gx.offset);
            gx.translations.set(Zx, Ux), Px.forEach(((xx, Zx) => {
              var Px;
              const bx = [px[Zx][0] + Ux[0], px[Zx][1] + Ux[1], px[Zx][2] + Ux[2]];
              if (bx.every(((px, gx) => {
                  return Zx = xx.gpu[gx], Px = px, Math.abs(Zx - Px) <= Math.max(.001, 1e-6 * Math.abs(Px));
                  var Zx, Px
                }))) return;
              gx.mismatches++, gx.byDirection[Fx(xx.record[2])]++, gx.byDiagonal[fx(xx.record[2])]++;
              const zx = sx(xx.record);
              gx.byBand[zx] = (null !== (Px = gx.byBand[zx]) && void 0 !== Px ? Px : 0) + 1, gx.first.length < ax && gx.first.push({
                ...xx,
                expected: bx
              })
            }))
          }
          return gx
        }(xx.vertices),
        gx = px.byDirection.map(((xx, px) => xx ? `${bx[px]} ${xx}` : "")).filter(Boolean).join(" "),
        Zx = Object.entries(px.byBand).map((xx => {
          let [px, gx] = xx;
          return `${px}: ${gx}`
        })).join(" ");
      if (dx(`decode probe (${xx.reason}): ${px.mismatches}/${px.vertices} vertices differ from the CPU decode over ${xx.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (px.mismatches ? ` by direction [${gx}] diagonal [0: ${px.byDiagonal[0]} 1: ${px.byDiagonal[1]}] extent [${Zx}]` : "")), xx.fed.records > 0 || xx.fed.failed > 0) {
        dx(`decode probe input: ${xx.fed.differing}/${xx.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (xx.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (xx.fed.failed ? `; the feed failed on ${xx.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const px of xx.fed.first) dx(`  ${px}`)
      }
      for (const Px of px.first) {
        const [xx, px, gx] = Px.record;
        dx(`  mismatch part ${Px.group} r0 ${xx.toString(16)} r1 ${px.toString(16)} r2 ${gx.toString(16)} slot ${Px.slot} (${bx[Fx(gx)]}): expected ${Px.expected.map(Wx).join(",")} gpu ${Px.gpu.map(Wx).join(",")}`)
      }
      Yx(`decode probe translations: ${[...px.translations].map((xx=>{let[px,gx]=xx;return`${px}: ${gx.map(Wx).join(",")}`})).join("; ")}`)
    }

    function Kx(xx) {
      return xx.toString(16)
    }

    function Wx(xx) {
      return Number.isInteger(xx) ? String(xx) : xx.toFixed(3)
    }

    function tx(xx) {
      return null !== lx.V.pendingCheck ? Promise.resolve() : new Promise((px => {
        let gx = !1;
        const Zx = {
          reason: xx,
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
        lx.V.pendingCheck = Zx;
        const Px = () => {
            lx.V.pendingCheck = null;
            try {
              ! function(xx) {
                dx(`draw ranges (${xx.reason}): ${xx.terrainDraws} terrain draws in the frame, the first ${xx.draws.length} here`);
                for (const px of xx.draws) {
                  const xx = px.hI.slice(0, 8).map((xx => {
                      let [px, gx] = xx;
                      return `${px}+${gx}`
                    })).join(" "),
                    gx = px.hI.length > 8 ? ` (+${px.hI.length-8} ranges)` : "";
                  dx(`  ${(0,lx.db)(px.program)} ${px.program.terrain} ${px.call} ${xx}${gx} x${px.instances}${px.group>=0?` part ${px.group} chunk ${px.chunk}`:""} | ${px.attributes.join(" | ")}`)
                }
              }(Zx), Qx(Zx);
              Zx.draws.some((xx => "undefined" !== typeof WebGL2RenderingContext && xx.gl instanceof WebGL2RenderingContext)) || 0 === Zx.draws.length ? function(xx) {
                const px = [],
                  gx = new Map;
                for (const Zx of xx)
                  if ("undefined" !== typeof WebGL2RenderingContext && Zx.gl instanceof WebGL2RenderingContext)
                    for (const xx of Zx.pages) gx.set("buf" === xx.kind ? xx.buffer : xx.texture, {
                      page: xx,
                      gl: Zx.gl
                    });
                for (const [Zx, {
                    page: Px,
                    gl: Ux
                  }] of gx) {
                  const xx = lx.gb.get(Zx);
                  if (!xx) {
                    px.push(`${Px.kind}#${(0,lx.Y)(Zx)}: no CPU copy (${lx.V.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Px.kind) {
                    px.push(Jx(`buf#${xx.id}`, xx, Hx(Ux, Px.buffer, 0, xx.bytes.length)));
                    continue
                  }
                  const gx = Dx(Ux, Px.texture, xx.width, 0, xx.width * xx.height),
                    bx = 16 === xx.texelBytes ? new Uint8Array(gx.buffer) : new Uint8Array(new Uint16Array(gx).buffer);
                  px.push(Jx(`tex#${xx.id} (${16===xx.texelBytes?"records":"light"})`, xx, bx))
                }
                for (const Zx of px) dx(`page readback ${Zx}`)
              }(Zx.draws) : dx("page readback: none on WebGL1 (no buffer readback)")
            } catch (xx) {
              dx(`check failed: ${String(xx)}`)
            }
            px()
          },
          Ux = () => {
            if (Zx.draws.length > 0 && !gx) return gx = !0, void setTimeout(Px, 0);
            gx || requestAnimationFrame(Ux)
          };
        requestAnimationFrame(Ux), setTimeout((() => {
          gx || (gx = !0, Px())
        }), 5e3)
      }))
    }
    var Ox = gx(6652);
    let Vx = !1;
    const Mx = new WeakMap,
      Gx = new WeakMap,
      Sx = new WeakMap,
      ux = {
        gl: 0,
        lost: 0
      };
    let ix = {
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
      rx = {
        buffer: 0,
        texture: 0
      },
      mx = 0;

    function Ex(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (xx instanceof ArrayBuffer) return new Uint8Array(xx, px, gx || void 0);
      if (!ArrayBuffer.isView(xx)) return null;
      const Zx = "BYTES_PER_ELEMENT" in xx ? xx.BYTES_PER_ELEMENT : 1,
        Px = xx.byteOffset + px * Zx,
        Ux = gx ? gx * Zx : xx.byteLength - px * Zx;
      return new Uint8Array(xx.buffer, Px, Math.max(0, Ux))
    }

    function jx(xx, px) {
      const gx = function(xx) {
        switch (xx) {
          case lx.p.ARRAY_BUFFER:
            return lx.p.ARRAY_BUFFER_BINDING;
          case lx.p.ELEMENT_ARRAY_BUFFER:
            return lx.p.ELEMENT_ARRAY_BUFFER_BINDING;
          case lx.p.COPY_READ_BUFFER:
            return lx.p.COPY_READ_BUFFER_BINDING;
          case lx.p.COPY_WRITE_BUFFER:
            return lx.p.COPY_WRITE_BUFFER_BINDING;
          case lx.p.UNIFORM_BUFFER:
            return lx.p.UNIFORM_BUFFER_BINDING;
          case lx.p.PIXEL_UNPACK_BUFFER:
            return lx.p.PIXEL_UNPACK_BUFFER_BINDING;
          case lx.p.TRANSFORM_FEEDBACK_BUFFER:
            return lx.p.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(px);
      return gx ? xx.getParameter(gx) : null
    }

    function Rx(xx) {
      const px = lx.gb.get(xx);
      px && (lx.V.shadowBytes -= px.bytes.length, lx.gb.delete(xx))
    }

    function Ax(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Rx(xx), lx.V.shadowBytes + px > lx.P ? lx.V.uncopied++ : (lx.V.shadowBytes += px, lx.gb.set(xx, {
        id: (0, lx.Y)(xx),
        bytes: new Uint8Array(px),
        width: gx,
        height: Zx,
        texelBytes: Px,
        missed: 0
      }))
    }

    function xp(xx, px) {
      for (const gx of ["deleteBuffer", "deleteTexture"])(0, Ox.j)(xx, gx, (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return gx[0] && Rx(gx[0]), (0, Ox.f)(xx, this, gx)
      }));
      (0, Ox.j)(xx, "shaderSource", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return gx[0] && "string" === typeof gx[1] && Mx.set(gx[0], gx[1]), (0, Ox.f)(xx, this, gx)
      })), (0, Ox.j)(xx, "attachShader", (xx => function() {
        for (var px, gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
        const Ux = Zx[0],
          bx = null !== (px = Gx.get(Ux)) && void 0 !== px ? px : [];
        return bx.push(Zx[1]), Gx.set(Ux, bx), (0, Ox.f)(xx, this, Zx)
      })), (0, Ox.j)(xx, "linkProgram", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = (0, Ox.f)(xx, this, gx);
        return lx.V.inProbe || function(xx, px) {
          var gx, Zx, Px;
          "undefined" !== typeof HTMLCanvasElement && xx.canvas instanceof HTMLCanvasElement && function(xx) {
            if (bp.has(xx)) return;
            bp.add(xx);
            for (const px of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) xx.addEventListener(px, (xx => {
              ux.lost < Ox.b && (ux.lost++, dx(`${px}${"statusMessage"in xx?`: ${String(xx.statusMessage)}`:""}`))
            }))
          }(xx.canvas);
          lx.V.context ??= xx;
          const Ux = null !== (gx = Gx.get(px)) && void 0 !== gx ? gx : [];
          let bx = "",
            Fx = "";
          for (const kx of Ux) {
            var fx;
            const xx = null !== (fx = Mx.get(kx)) && void 0 !== fx ? fx : "";
            /\bgl_Position\b/.test(xx) ? bx = xx : Fx = xx
          }
          const zx = {
            id: (0, lx.Y)(px),
            name: null !== (Zx = null === (Px = lx.K.exec(bx)) || void 0 === Px ? void 0 : Px[1]) && void 0 !== Zx ? Zx : null,
            gl: xx,
            vertex: bx,
            fragment: Fx,
            terrain: gp(bx),
            checked: !1,
            firstDraw: !1
          };
          if (Sx.set(px, zx), lx.Z.push([px, zx]), null !== zx.terrain) {
            const px = Ux.map((px => {
              var gx;
              return null !== (gx = xx.getShaderInfoLog(px)) && void 0 !== gx ? gx : ""
            })).filter((xx => "" !== xx.trim()));
            px.length > 0 && Yx(`program ${(0,lx.db)(zx)} (${zx.terrain}) shader logs:\n${qx(px.join("\n"))}`)
          }
        }(this, gx[0]), Px
      })), (0, Ox.j)(xx, "bufferData", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = (0, Ox.f)(xx, this, gx);
        if (!lx.V.inProbe) {
          const xx = jx(this, gx[0]);
          if (xx) {
            var Ux, bx, Fx;
            const px = "number" === typeof gx[1] ? null : Ex(gx[1], null !== (Ux = gx[3]) && void 0 !== Ux ? Ux : 0, null !== (bx = gx[4]) && void 0 !== bx ? bx : 0);
            var fx;
            if (Ax(xx, "number" === typeof gx[1] ? gx[1] : null !== (Fx = null === px || void 0 === px ? void 0 : px.length) && void 0 !== Fx ? Fx : 0), px) null === (fx = lx.gb.get(xx)) || void 0 === fx || fx.bytes.set(px)
          }
        }
        return Px
      })), (0, Ox.j)(xx, "bufferSubData", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = (0, Ox.f)(xx, this, gx);
        if (!lx.V.inProbe) {
          var Ux, bx;
          const xx = jx(this, gx[0]),
            px = xx ? lx.gb.get(xx) : void 0,
            Zx = Ex(gx[2], null !== (Ux = gx[3]) && void 0 !== Ux ? Ux : 0, null !== (bx = gx[4]) && void 0 !== bx ? bx : 0);
          if (px && Zx) {
            const xx = gx[1];
            px.bytes.set(Zx.subarray(0, Math.max(0, px.bytes.length - xx)), xx), pp("buffer", px, xx, Zx.length)
          }
        }
        return Px
      })), px && ((0, Ox.j)(xx, "copyBufferSubData", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = (0, Ox.f)(xx, this, gx);
        if (!lx.V.inProbe) {
          const [xx, px, Zx, Px, Ux] = gx, bx = jx(this, xx), Fx = jx(this, px), fx = bx ? lx.gb.get(bx) : void 0, zx = Fx ? lx.gb.get(Fx) : void 0;
          zx && (fx ? zx.bytes.set(fx.bytes.slice(Zx, Zx + Ux), Px) : zx.missed++)
        }
        return Px
      })), (0, Ox.j)(xx, "texStorage2D", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = (0, Ox.f)(xx, this, gx),
          [, , Ux, bx, Fx] = gx;
        if (!lx.V.inProbe && (Ux === lx.p.RGBA32UI || Ux === lx.p.RGBA16UI)) {
          const xx = this.getParameter(lx.p.TEXTURE_BINDING_2D),
            px = Ux === lx.p.RGBA32UI ? 16 : 8;
          xx && (lx.T.set(xx, px), Ax(xx, bx * Fx * px, bx, Fx, px))
        }
        return Px
      })), (0, Ox.j)(xx, "texSubImage2D", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = (0, Ox.f)(xx, this, gx);
        return !lx.V.inProbe && gx.length >= 9 && gx[0] === lx.p.TEXTURE_2D && 0 === gx[1] && function(xx, px) {
          var gx;
          const Zx = xx.getParameter(lx.p.TEXTURE_BINDING_2D),
            Px = Zx ? lx.gb.get(Zx) : void 0;
          if (!Px) return;
          const [, , Ux, bx, Fx, fx] = px;
          let zx = Ex(px[8], null !== (gx = px[9]) && void 0 !== gx ? gx : 0);
          if (null === zx && "number" === typeof px[8]) {
            const gx = jx(xx, lx.p.PIXEL_UNPACK_BUFFER),
              Zx = gx ? lx.gb.get(gx) : void 0;
            zx = Zx ? Zx.bytes.subarray(px[8]) : null
          }
          if (null === zx) return void Px.missed++;
          const kx = xx.getParameter(lx.p.UNPACK_ROW_LENGTH) || Fx,
            sx = xx.getParameter(lx.p.UNPACK_SKIP_ROWS),
            ax = xx.getParameter(lx.p.UNPACK_SKIP_PIXELS),
            wx = Px.texelBytes;
          for (let Nx = 0; Nx < fx; Nx++) {
            const xx = ((sx + Nx) * kx + ax) * wx,
              px = ((bx + Nx) * Px.width + Ux) * wx;
            Px.bytes.set(zx.subarray(xx, xx + Fx * wx), px)
          }
          pp("texture", Px, (bx * Px.width + Ux) * wx, Fx * fx * wx)
        }(this, gx), Px
      })), (0, Ox.j)(xx, "copyTexSubImage2D", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = gx[0] === lx.p.TEXTURE_2D ? this.getParameter(lx.p.TEXTURE_BINDING_2D) : null,
          Ux = Px ? lx.gb.get(Px) : void 0;
        return Ux && Ux.missed++, (0, Ox.f)(xx, this, gx)
      })));
      for (const gx of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Ox.j)(xx, gx, (xx => function() {
        for (var px = arguments.length, Zx = new Array(px), Px = 0; Px < px; Px++) Zx[Px] = arguments[Px];
        const Ux = (0, Ox.f)(xx, this, Zx);
        return lx.V.inProbe || Pp(this, gx, Zx), Ux
      }));
      (0, Ox.j)(xx, "getExtension", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        const Px = (0, Ox.f)(xx, this, gx);
        return Px && "object" === typeof Px && function(xx, px, gx) {
          const Zx = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(px in Zx) || gx.bloxdRenderDebug) return;
          gx.bloxdRenderDebug = !0;
          for (const Px of Zx[px]) {
            const px = gx[Px];
            "function" === typeof px && (gx[Px] = function() {
              for (var Zx = arguments.length, Ux = new Array(Zx), bx = 0; bx < Zx; bx++) Ux[bx] = arguments[bx];
              const Fx = (0, Ox.f)(px, gx, Ux);
              return lx.V.inProbe || Pp(xx, Px, Ux), Fx
            })
          }
        }(this, gx[0], Px), Px
      }))
    }

    function pp(xx, px, gx, Zx) {
      rx[xx] += Zx, mx < 32 && px.bytes.length >= 1 << 20 && (mx++, Yx(`upload ${xx} #${px.id} +${gx} ${Zx} B`))
    }

    function gp(xx) {
      if (!xx.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(xx) || /in uvec3 _p2vs_location0\b/.test(xx) ? "inst" : "tex"
    }

    function Zp(xx, px, gx) {
      var Zx;
      if (gx.checked) return;
      gx.checked = !0;
      const Px = xx.getProgramParameter(px, lx.p.LINK_STATUS),
        Ux = (null !== (Zx = xx.getProgramInfoLog(px)) && void 0 !== Zx ? Zx : "").trim();
      var bx;
      null === gx.terrain && Px || (dx(`program ${(0,lx.db)(gx)} ${null!==(bx=gx.terrain)&&void 0!==bx?bx:"other"} link ${Px?"ok":"FAILED"}${Ux?`: ${qx(Ux,300)}`:""}`), Ux && Yx(`program ${(0,lx.db)(gx)} link log:\n${qx(Ux)}`))
    }

    function Pp(xx, px, gx) {
      var Zx;
      const Px = xx.getParameter(lx.p.CURRENT_PROGRAM),
        Ux = Px ? Sx.get(Px) : void 0;
      if (!Px || !Ux) return;
      const bx = null !== (Zx = Ux.terrain) && void 0 !== Zx ? Zx : "other",
        {
          hI: Fx,
          instances: fx
        } = function(xx, px) {
          switch (xx) {
            case "drawArrays":
              return {
                hI: [
                  [px[1], px[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                hI: [
                  [px[1], px[2]]
                ], instances: px[3]
              };
            case "drawElements":
              return {
                hI: [
                  [0, px[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                hI: [
                  [0, px[1]]
                ], instances: px[4]
              };
            case "multiDrawArraysWEBGL": {
              const xx = px[1],
                gx = px[3],
                Zx = px[2],
                Px = px[4],
                Ux = [];
              for (let bx = 0; bx < px[5]; bx++) Ux.push([xx[Zx + bx], gx[Px + bx]]);
              return {
                hI: Ux,
                instances: 1
              }
            }
            default:
              return {
                hI: [], instances: 0
              }
          }
        }(px, gx),
        zx = "inst" === Ux.terrain ? fx : Fx.reduce(((xx, px) => {
          let [, gx] = px;
          return xx + gx
        }), 0) / 6;
      if (ix[bx].draws++, ix[bx].faces += zx, null === Ux.terrain) return;
      if (lx.V.context = xx, !Ux.firstDraw) {
        Ux.firstDraw = !0, Zp(xx, Px, Ux), Up || (Up = !0, dx(function(xx) {
          var px;
          const gx = xx.getParameter(lx.p.DEPTH_FUNC),
            Zx = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Px = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in xx && xx.getParameter(lx.p.DRAW_FRAMEBUFFER_BINDING)) {
            const px = xx;
            Px = px.getFramebufferAttachmentParameter(lx.p.DRAW_FRAMEBUFFER, lx.p.DEPTH_ATTACHMENT, lx.p.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(px.getFramebufferAttachmentParameter(lx.p.DRAW_FRAMEBUFFER,lx.p.DEPTH_ATTACHMENT,lx.p.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(px.getFramebufferAttachmentParameter(lx.p.DRAW_FRAMEBUFFER,lx.p.DEPTH_ATTACHMENT,lx.p.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Ux = xx.getParameter(lx.p.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(px=Zx[gx])&&void 0!==px?px:`0x${gx.toString(16)}`} clear ${Ux}${516===gx||518===gx?" (reverse-Z)":""}, samples ${String(xx.getParameter(lx.p.SAMPLES))}, ${Px}`
        }(xx)));
        const gx = xx.getError();
        gx !== lx.p.NO_ERROR && ux.gl < Ox.b && (ux.gl++, dx(`GL error 0x${gx.toString(16)} after program ${(0,lx.db)(Ux)}'s first terrain draw (${px})`))
      }
      const kx = lx.V.pendingCheck;
      null !== kx && (kx.terrainDraws++, kx.draws.length < Ox.d && hx(xx, Px, Ux, px, Fx, fx))
    }
    let Up = !1;
    const bp = new WeakSet;
    var Fp = gx(6080),
      fp = gx(6673);
    const zp = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let kp = !1;
    const sp = new WeakSet,
      ap = new WeakMap,
      wp = new WeakMap,
      Np = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let lp = 0,
      Ip = !1,
      cp = null,
      vp = {
        draws: 0,
        faces: 0
      };

    function dp(xx) {
      const px = globalThis[xx];
      return null === px || void 0 === px ? void 0 : px.prototype
    }

    function Yp(xx) {
      return xx && "function" === typeof xx[Symbol.iterator] ? [...xx].sort().join(" ") : ""
    }

    function qp(xx, px) {
      const gx = null !== xx && void 0 !== xx ? xx : {},
        Zx = null !== px && void 0 !== px ? px : Object.keys(Object.getPrototypeOf(gx)).concat(Object.keys(gx));
      return [...new Set(Zx)].filter((xx => "number" === typeof gx[xx])).map((xx => `${xx} ${String(gx[xx])}`)).join(", ")
    }

    function hp(xx, px) {
      var gx;
      const Zx = null !== (gx = px.vertex) && void 0 !== gx ? gx : {};
      if (Zx.module && sp.has(Zx.module)) {
        var Px;
        const gx = String(null !== (Px = Zx.entryPoint) && void 0 !== Px ? Px : "");
        if (gx.startsWith("vs_packed") && ap.set(xx, gx), !Ip) {
          var Ux, bx, Fx, fx, zx;
          Ip = !0;
          const xx = null !== (Ux = px.depthStencil) && void 0 !== Ux ? Ux : {},
            Zx = null !== (bx = px.multisample) && void 0 !== bx ? bx : {},
            Px = String(null !== (Fx = xx.depthCompare) && void 0 !== Fx ? Fx : "");
          dx(`WebGPU terrain pipeline ${gx}: depth ${String(null!==(fx=xx.format)&&void 0!==fx?fx:"none")} ${Px}${Px.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(zx=Zx.count)&&void 0!==zx?zx:1)}`)
        }
      }
    }

    function np(xx) {
      (0, Ox.j)(xx, "setPipeline", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return wp.set(this, gx[0]), (0, Ox.f)(xx, this, gx)
      }));
      for (const px of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Ox.j)(xx, px, (xx => function() {
        const gx = wp.get(this),
          Zx = gx ? ap.get(gx) : void 0;
        for (var Px = arguments.length, Ux = new Array(Px), bx = 0; bx < Px; bx++) Ux[bx] = arguments[bx];
        return void 0 !== Zx && op(px, Zx, Ux), (0, Ox.f)(xx, this, Ux)
      }))
    }

    function op(xx, px, gx) {
      var Zx;
      (vp.draws++, "draw" === xx || "drawIndexed" === xx) && (vp.faces += gx[0] * (null !== (Zx = gx[1]) && void 0 !== Zx ? Zx : 1) / 6);
      if (null !== cp && cp.length < Ox.d) {
        const Zx = ("draw" === xx ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === xx ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((px, Zx) => {
          const Px = xx.endsWith("Indirect") ? gx[1] : gx[Zx];
          return `${px} ${String(null!==Px&&void 0!==Px?Px:"instances"===px?1:0)}`
        }));
        cp.push(`  ${px} ${xx} ${Zx.join(" ")}`)
      }
    }

    function Lp() {
      if (kp || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      kp = !0, (0, Ox.j)(dp("GPU"), "requestAdapter", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return (0, Ox.f)(xx, this, gx).then((xx => {
          var px;
          xx ? function(xx) {
            var px;
            const gx = null !== (px = xx.info) && void 0 !== px ? px : {};
            dx(`WebGPU adapter ${["vendor","architecture","device","description"].map((xx=>{var px;return`${xx} "${String(null!==(px=gx[xx])&&void 0!==px?px:"")}"`})).join(" ")}${xx.isFallbackAdapter?" (fallback)":""}`), dx(`WebGPU adapter features ${Yp(xx.features)}`), dx(`WebGPU adapter limits ${qp(xx.limits,zp)}`), Yx(`WebGPU adapter all limits ${qp(xx.limits,null)}`)
          }(xx) : dx(`WebGPU requestAdapter(${JSON.stringify(null!==(px=gx[0])&&void 0!==px?px:{})}) gave none`);
          return xx
        }))
      })), (0, Ox.j)(dp("GPUAdapter"), "requestDevice", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return (0, Ox.f)(xx, this, gx).then((xx => (function(xx) {
          dx(`WebGPU device features ${Yp(xx.features)}`), dx(`WebGPU device limits ${qp(xx.limits,zp)}`), xx.addEventListener("uncapturederror", (xx => {
            if (Np.uncaptured < Ox.b) {
              var px, gx, Zx;
              Np.uncaptured++;
              const Px = xx.error;
              dx(`WebGPU uncaptured ${null!==(px=null===Px||void 0===Px||null===(gx=Px.constructor)||void 0===gx?void 0:gx.name)&&void 0!==px?px:"error"}: ${qx(String(null!==(Zx=null===Px||void 0===Px?void 0:Px.message)&&void 0!==Zx?Zx:""),600)}`)
            }
          }));
          const px = xx.lost;
          null === px || void 0 === px || px.then((xx => {
            var px;
            dx(`WebGPU device lost (${String(xx.reason)}): ${qx(String(null!==(px=xx.message)&&void 0!==px?px:""),600)}`)
          }))
        }(xx), xx)), (xx => {
          throw dx(`WebGPU requestDevice failed: ${String(xx)}`), xx
        }))
      }));
      const xx = dp("GPUDevice");
      (0, Ox.j)(xx, "createShaderModule", (xx => function() {
        for (var px, gx, Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
        const bx = (0, Ox.f)(xx, this, Px);
        return function(xx, px) {
          const gx = px.includes("decodeQuad");
          gx && sp.add(xx);
          const Zx = xx.getCompilationInfo;
          null === Zx || void 0 === Zx || Zx.call(xx).then((xx => {
            if (0 === xx.messages.length && !gx) return;
            const px = {};
            for (const gx of xx.messages) {
              var Zx;
              px[String(gx.type)] = (null !== (Zx = px[String(gx.type)]) && void 0 !== Zx ? Zx : 0) + 1
            }
            const Px = xx.messages.map((xx => `${String(xx.type)} ${String(xx.lineNum)}:${String(xx.linePos)} ${String(xx.message)}`)).join("\n");
            Np.compile < Ox.b && (Np.compile++, dx(`WebGPU ${gx?"terrain ":""}shader module compiled: ${JSON.stringify(px)}${Px?` first: ${qx(Px.split("\n")[0],300)}`:""}`)), Px && Yx(`WebGPU shader module messages:\n${qx(Px)}`)
          }))
        }(bx, String(null !== (px = (null !== (gx = Px[0]) && void 0 !== gx ? gx : {}).code) && void 0 !== px ? px : "")), bx
      })), (0, Ox.j)(xx, "createRenderPipeline", (xx => function() {
        for (var px, gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
        const Ux = (0, Ox.f)(xx, this, Zx);
        return hp(Ux, null !== (px = Zx[0]) && void 0 !== px ? px : {}), Ux
      })), (0, Ox.j)(xx, "createRenderPipelineAsync", (xx => function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return (0, Ox.f)(xx, this, gx).then((xx => {
          var px;
          return hp(xx, null !== (px = gx[0]) && void 0 !== px ? px : {}), xx
        }), (xx => {
          var px;
          throw function(xx, px) {
            var gx, Zx, Px;
            if (Np.rejected >= Ox.b) return;
            Np.rejected++;
            const {
              reason: Ux,
              message: bx
            } = null !== px && void 0 !== px ? px : {}, Fx = String(null !== (gx = (null !== (Zx = xx.vertex) && void 0 !== Zx ? Zx : {}).entryPoint) && void 0 !== gx ? gx : "");
            dx(`WebGPU pipeline "${String(null!==(Px=xx.label)&&void 0!==Px?Px:"")}" ${Fx} rejected (${String(null!==Ux&&void 0!==Ux?Ux:"no reason")}): ${qx(String(null!==bx&&void 0!==bx?bx:px),600)}`)
          }(null !== (px = gx[0]) && void 0 !== px ? px : {}, xx), xx
        }))
      })), (0, Ox.j)(dp("GPUCanvasContext"), "configure", (xx => function() {
        for (var px, gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
        const Ux = null !== (px = Zx[0]) && void 0 !== px ? px : {};
        var bx, Fx;
        lp++ < 3 && dx(`WebGPU canvas ${String(Ux.format)} ${String(null!==(bx=Ux.colorSpace)&&void 0!==bx?bx:"srgb")} alpha ${String(null!==(Fx=Ux.alphaMode)&&void 0!==Fx?Fx:"opaque")}`);
        return (0, Ox.f)(xx, this, Zx)
      })), np(dp("GPURenderPassEncoder")), np(dp("GPURenderBundleEncoder"))
    }
    const Tp = 1e4,
      Cp = 6e4,
      Hp = 5e3,
      Bp = 3e3,
      ep = 100;
    let Xp = null,
      yp = !1,
      Dp = {
        ...Fp.d
      },
      Jp = !1,
      Qp = null,
      Kp = 0,
      Wp = () => {};
    const tp = new Promise((xx => {
      Wp = xx
    }));

    function Op() {
      var xx;
      yp || (yp = !0, Dp = Object.assign(window.bloxdRenderDebug ??= {
        ...Fp.d
      }, {
        faceCull: "0" === (0, Ux.j)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (xx = (0, Ux.j)("adrenoProbe")) && void 0 !== xx ? xx : ""
      }), dx("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Vx || "undefined" === typeof window || (Vx = !0, "undefined" !== typeof WebGL2RenderingContext && xp(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && xp(WebGLRenderingContext.prototype, !1)), Lp(), (0, Ux.d)("renderProbe", (() => {
        rp("console")
      })), Sp(), setInterval(Ep, Hp))
    }

    function Vp(xx) {
      var px, gx;
      Op(), Xp = null !== (px = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== px ? px : null;
      const Zx = `, renderer param ${null!==(gx=(0,Ux.j)("renderer"))&&void 0!==gx?gx:"none"}, faceCull ${"0"===Dp.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Dp.adrenoProbe||"none"}`;
      dx(`${(0,fp.d)(xx)}${null===xx?"":Zx}`)
    }

    function Mp() {
      const xx = performance.now(),
        px = Gp(tp, Tp, Cp).then((px => rp(`${Math.round((performance.now()-xx)/1e3)} s after playable${px?"":", no terrain drawn yet"}`)));
      (0, Px.e)(dx, (async () => {
        await px, await Qp
      }))
    }
    async function Gp(xx, px, gx) {
      const Px = (0, Zx.d)(gx).then((() => !1));
      return await (0, Zx.d)(px), Promise.race([xx.then((() => !0)), Px])
    }

    function Sp() {
      requestAnimationFrame((() => {
        Kp++, Sp()
      }))
    }

    function ip() {
      var xx, px, gx;
      if (Jp) return;
      (Jp = !0, dx(`renderer caps ${null!==(xx=Dp.caps)&&void 0!==xx?xx:"(not noted)"}; terrain fetch ${null!==(px=Dp.fetch)&&void 0!==px?px:"(not noted)"}`), Dp.adrenoProbe) && dx(`adrenoProbe ${Dp.adrenoProbe} asked; in force (storage fetch only): ${null!==(gx=Dp.probe)&&void 0!==gx?gx:"(not noted)"}`);
      const Zx = lx.V.context;
      if (Zx) {
        for (const xx of function(xx) {
            var px;
            const gx = [],
              Zx = xx.getExtension("WEBGL_debug_renderer_info"),
              Px = Zx ? xx.getParameter(Zx.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Ux = Zx ? xx.getParameter(Zx.UNMASKED_RENDERER_WEBGL) : "(masked)";
            gx.push(`GL ${String(xx.getParameter(xx.VERSION))} | ${String(xx.getParameter(xx.SHADING_LANGUAGE_VERSION))} | ${String(xx.getParameter(xx.VENDOR))} / ${String(xx.getParameter(xx.RENDERER))}`), gx.push(`GL unmasked ${Px} / ${Ux}`);
            const bx = [
              ["MAX_TEXTURE_SIZE", xx.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", xx.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", xx.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", xx.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", xx.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", xx.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", xx.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in xx && bx.push(["MAX_UNIFORM_BLOCK_SIZE", xx.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", xx.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", xx.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", xx.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), gx.push(`GL limits ${bx.map((px=>{let[gx,Zx]=px;return`${gx} ${String(xx.getParameter(Zx))}`})).join(", ")}`);
            const Fx = (px, gx) => {
              const Zx = xx.getShaderPrecisionFormat(px, xx.HIGH_FLOAT),
                Px = xx.getShaderPrecisionFormat(px, xx.HIGH_INT);
              return `${gx} highp float ${Zx?`${Zx.rangeMin}/${Zx.rangeMax}/${Zx.precision}`:"?"} int ${Px?`${Px.rangeMin}/${Px.rangeMax}/${Px.precision}`:"?"}`
            };
            gx.push(`GL precision ${Fx(xx.VERTEX_SHADER,"VS")}, ${Fx(xx.FRAGMENT_SHADER,"FS")}`);
            const fx = xx.getContextAttributes();
            return gx.push(`GL context ${JSON.stringify(fx)} drawingBuffer ${xx.drawingBufferWidth}x${xx.drawingBufferHeight}${"drawingBufferFormat"in xx?` format 0x${Number(xx.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in xx?` ${String(xx.drawingBufferColorSpace)}`:""}`), gx.push(`GL extensions ${(null!==(px=xx.getSupportedExtensions())&&void 0!==px?px:[]).join(" ")}`), gx
          }(Zx)) dx(xx);
        ! function() {
          if (!lx.V.context) return;
          let xx = 0,
            px = 0;
          for (const [gx, Zx] of lx.Z) !Zx.gl.isContextLost() && Zx.gl.isProgram(gx) && (px++, Zp(Zx.gl, gx, Zx), null !== Zx.terrain && xx++);
          dx(`programs: ${px} live of ${lx.Z.length} linked, ${xx} packed terrain; CPU page copies ${Math.round(lx.V.shadowBytes/1048576)} MiB (${lx.V.uncopied} over budget)`)
        }()
      }
    }

    function rp(xx) {
      return Qp ??= async function(xx) {
        ip(), "webgpu" === Xp ? (mp(), "1" === Dp.slotCheck && dx("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Dp.slotCheck = "1", await
          function(xx) {
            if (null !== cp) return Promise.resolve();
            const px = [];
            return cp = px, new Promise((gx => {
              setTimeout((() => {
                cp = null, dx(`WebGPU draw ranges (${xx}): ${px.length} terrain draws recorded in a second (first ${Ox.d}; bundles replay without new ones)`);
                for (const xx of px) dx(xx);
                gx()
              }), 1e3)
            }))
          }(xx), await async function() {
            if (await (0, Fp.i)(Dp, "slotCheck", ["1"], Bp, ep), "1" === Dp.slotCheck) return void dx(`slot check: no answer in ${Bp} ms (only the storage fetch has one; a later answer logs on its own)`);
            mp()
          }()) : await tx(xx);
        dx(`check (${xx}) done: bloxdDebug.save() downloads it all`)
      }(xx).catch((px => {
        dx(`check (${xx}) failed: ${String(px)}`)
      })).finally((() => {
        Qp = null
      })), Qp
    }

    function mp() {
      void 0 !== Dp.slotCheck && "1" !== Dp.slotCheck && (dx(Dp.slotCheck), delete Dp.slotCheck)
    }

    function Ep() {
      const xx = xx => Kp ? (xx / Kp).toFixed(1) : "0",
        px = function() {
          const xx = vp;
          return vp = {
            draws: 0,
            faces: 0
          }, xx
        }(),
        gx = function() {
          const xx = ix;
          return ix = {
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
          }, xx
        }(),
        Zx = function() {
          const xx = rx;
          return rx = {
            buffer: 0,
            texture: 0
          }, xx
        }();
      mp(), ("webgpu" === Xp ? px.draws : gx.inst.draws + gx.tex.draws) > 0 && Wp();
      const Px = "webgpu" === Xp ? [`terrain ${xx(px.draws)} draws ${xx(px.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((xx => gx[xx].draws > 0)).map((px => `${px} ${xx(gx[px].draws)} draws ${xx(gx[px].faces)} faces a frame`));
      dx(`${Kp} frames: ${Px.join(", ")||"no draws"}; uploaded ${Math.round(Zx.buffer/1024)} KiB to buffers, ${Math.round(Zx.texture/1024)} KiB to data textures`), Kp = 0
    }
  },
  6648: (xx, px, gx) => {
    gx.d(px, {
      $: () => Ux,
      A: () => ax,
      E: () => Px,
      G: () => wx,
      K: () => Ix,
      O: () => bx,
      P: () => Nx,
      T: () => Yx,
      V: () => qx,
      Y: () => ox,
      Z: () => vx,
      d: () => fx,
      db: () => cx,
      gb: () => dx,
      h: () => zx,
      l: () => kx,
      p: () => Zx,
      r: () => lx,
      t: () => Fx,
      x: () => sx
    });
    const Zx = {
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
      Px = "_vs2fs_location0";

    function Ux(xx) {
      return xx.replace(`\nvec3 ${Px} = vec3(0);\n`, `\nout vec3 ${Px};\n`)
    }
    const bx = 0,
      Fx = 4,
      fx = 6,
      zx = [0, 1, 2, 0, 2, 3],
      kx = 2048,
      sx = 4,
      ax = 256,
      wx = 64,
      Nx = 268435456,
      lx = 65536,
      Ix = /^#version [^\n]*\/\/ program (\S+)$/m;

    function cx(xx) {
      return null === xx.name ? `#${xx.id}` : `#${xx.id} ${xx.name}`
    }
    const vx = [],
      dx = new WeakMap,
      Yx = new WeakMap,
      qx = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let hx = 1;
    const nx = new WeakMap;

    function ox(xx) {
      if (null === xx) return 0;
      let px = nx.get(xx);
      return void 0 === px && (px = hx++, nx.set(xx, px)), px
    }
  },
  6652: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => Ux,
      f: () => bx,
      j: () => Fx
    });
    var Zx = gx(6661);
    const Px = 20,
      Ux = 24,
      bx = Reflect.apply;

    function Fx(xx, px, gx) {
      if (!xx) return;
      const Px = xx[px];
      if ("function" === typeof Px) {
        const Ux = gx(Px);
        xx[px] = Ux, (0, Zx.z)(Ux, Px)
      }
    }
  },
  6673: (xx, px, gx) => {
    function Zx(xx) {
      if (null === xx) return "backend: none picked (no renderer build)";
      const px = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
      return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${px}`
    }
    gx.d(px, {
      d: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);