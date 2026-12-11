export const id = 64;
export const ids = [64];
export const modules = {
  6980: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx
    });
    var Kx = Hx(25),
      rx = Hx(30),
      vx = Hx(1513),
      Bx = Hx(2888);
    const ox = 3e4,
      fx = 1e3;

    function cx() {
      return "visible" === document.visibilityState && "inGame" === Kx.d.get("gameState") && (0, vx.r)()
    }

    function Tx(xx, Ex) {
      (0, Bx.s)() || function(xx, Ex, Hx) {
        let Kx = 0;
        const rx = setInterval((() => {
          Ex() && (Kx += fx, Kx >= xx && (clearInterval(rx), Hx()))
        }), fx)
      }(ox, cx, (() => {
        Ex().then((() => {
          xx(`saved for the player after ${ox/1e3} s of play`), (0, Bx.G)(), rx.l.ap("chat", {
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
  6972: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      installRenderDebug: () => kE,
      renderDebugPlayable: () => JE,
      startRenderDebug: () => ME,
      waitForDraw: () => eE
    });
    var Kx = Hx(2308),
      rx = Hx(6980),
      vx = Hx(2888);
    const Bx = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function ox(xx) {
      return 7 & xx
    }

    function fx(xx) {
      return xx >>> 11 & 1
    }

    function cx(xx) {
      return [1 + (xx >>> 18 & 63), 1 + (xx >>> 24 & 63)]
    }

    function Tx(xx, Ex) {
      const [Hx, , Kx] = xx, rx = ox(Kx), vx = function(xx, Ex, Hx) {
        return Ex + (1 === (22 >>> xx & 1) ? 4 - Hx : Hx) & 3
      }(rx, fx(Kx), Ex), Bx = rx >>> 1, [Tx, px] = cx(Hx), hx = 1 === vx || 2 === vx ? Tx : 0, Px = vx >= 2 ? px : 0, Zx = [63 & Hx, Hx >>> 6 & 63, Hx >>> 12 & 63];
      return Zx[2 === Bx ? 0 : 2] += hx, Zx[1 === Bx ? 0 : 1] += Px, Zx[1] += function(xx, Ex, Hx) {
        if (xx >>> 21 & 1) return 0;
        const Kx = Ex >>> 1 !== 1;
        return (Kx ? Hx >= 2 : 2 === Ex) ? -(xx >>> 12 & 15) / 16 : Kx ? (xx >>> 24 & 15) / 16 : 0
      }(Kx, rx, vx), Zx
    }

    function px(xx) {
      const Ex = Math.max(...cx(xx[0]));
      return 1 === Ex ? "1" : Ex <= 4 ? "2-4" : Ex <= 16 ? "5-16" : "17-64"
    }
    const hx = 16;

    function Px(xx) {
      let Ex = 2166136261;
      for (let Hx = 0; Hx < xx.length; Hx++) Ex = Math.imul(Ex ^ xx[Hx], 16777619);
      return Ex >>> 0
    }

    function Zx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Kx = Math.max(0, Ex - Hx),
        rx = Math.min(xx.length, Ex + Hx),
        vx = [];
      for (let Bx = Kx; Bx < rx; Bx++) {
        const Hx = xx[Bx].toString(16).padStart(2, "0");
        vx.push(Bx === Ex ? `[${Hx}]` : Hx)
      }
      return vx.join(" ")
    }
    var jx = Hx(6989);
    class Yx {
      constructor(xx, Ex) {
        this.print = xx, this.now = Ex, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Ap = [], this.dropped = 0
      }
      line(xx) {
        const Ex = this.now();
        if (Ex - this.second >= 1e3 && (this.second = Ex, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(xx);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${xx} (the last line here: the rest go to bloxdDebug.save())` : xx)
      }
      keep(xx) {
        this.sections++, this.store(xx)
      }
      store(xx) {
        this.Ap.push(`${new Date(Date.now()).toISOString()} ${xx}`), this.Ap.length > 2e4 && (this.Ap.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Ap].join("\n")
      }
    }
    let Sx = null;

    function dx() {
      if (null === Sx) {
        const xx = new Yx((xx => {
          (0, vx.m)("render", xx)
        }), (() => performance.now()));
        (0, vx.i)("render", (() => xx.dump())), Sx = xx
      }
      return Sx
    }

    function Gx(xx) {
      dx().line(xx)
    }

    function ux(xx) {
      dx().keep(xx)
    }

    function ax(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return xx.length <= Ex ? xx : `${xx.slice(0,Ex)}... (${xx.length-Ex} more characters)`
    }

    function Rx(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = jx.M.pendingCheck;
      if (null === Bx) return;
      const ox = "undefined" !== typeof WebGL2RenderingContext && xx instanceof WebGL2RenderingContext,
        fx = {
          gl: xx,
          program: Hx,
          call: Kx,
          Ph: rx,
          instances: vx,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Bx.draws.push(fx), ox) try {
        const Kx = function(xx) {
          const Ex = [],
            Hx = new Map,
            Kx = Math.min(16, xx.getParameter(jx.k.MAX_VERTEX_ATTRIBS));
          for (let rx = 0; rx < Kx; rx++) {
            if (!xx.getVertexAttrib(rx, jx.k.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Kx = xx.getVertexAttrib(rx, jx.k.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              vx = xx.getVertexAttribOffset(rx, jx.k.VERTEX_ATTRIB_ARRAY_POINTER),
              Bx = xx.getVertexAttrib(rx, jx.k.VERTEX_ATTRIB_ARRAY_STRIDE),
              ox = xx.getVertexAttrib(rx, jx.k.VERTEX_ATTRIB_ARRAY_SIZE),
              fx = xx.getVertexAttrib(rx, jx.k.VERTEX_ATTRIB_ARRAY_TYPE),
              cx = "VERTEX_ATTRIB_ARRAY_INTEGER" in xx && xx.getVertexAttrib(rx, jx.k.VERTEX_ATTRIB_ARRAY_INTEGER),
              Tx = "VERTEX_ATTRIB_ARRAY_DIVISOR" in xx ? xx.getVertexAttrib(rx, jx.k.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Hx.set(rx, {
              buffer: Kx,
              offset: vx,
              stride: Bx
            }), Ex.push(`@${rx} buf#${(0,jx.Q)(Kx)} +${vx} stride ${Bx} ${ox}x0x${fx.toString(16)}${cx?" int":""} div ${Tx}`)
          }
          return {
            lines: Ex,
            byLocation: Hx
          }
        }(xx);
        if (fx.attributes = Kx.lines, "inst" === Hx.terrain) {
          const {
            group: rx,
            chunk: ox
          } = function(xx, Ex, Hx) {
            const Kx = Ex.get(jx.d),
              rx = xx.getVertexAttrib(jx.d, jx.k.CURRENT_VERTEX_ATTRIB),
              vx = Kx ? `+${Kx.offset}` : rx ? Array.from(rx).slice(0, 3).join(",") : "?";
            let Bx = Hx.groups.get(vx);
            return void 0 === Bx && (Bx = Hx.groups.size, Hx.groups.set(vx, Bx)), {
              group: Bx,
              chunk: vx
            }
          }(xx, Kx.byLocation, Bx);
          fx.group = rx, fx.chunk = ox;
          for (const xx of [jx.H, jx.o]) {
            var cx;
            const Ex = null === (cx = Kx.byLocation.get(xx)) || void 0 === cx ? void 0 : cx.buffer;
            Ex && fx.pages.push({
              kind: "buf",
              buffer: Ex
            })
          }! function(xx, Ex, Hx, Kx, rx, vx, Bx) {
            const ox = Kx.get(jx.H),
              fx = Bx.parts.get(vx);
            if (void 0 === fx && Bx.parts.size >= jx.s) return;
            const cx = Math.min(rx, jx.A, jx.t - (null !== fx && void 0 !== fx ? fx : 0));
            if (null === ox || void 0 === ox || !ox.buffer || cx <= 0) return;
            const Tx = tx(xx, Ex, Hx);
            if (!Tx) return;
            const px = ox.stride || 12,
              hx = wx(xx, ox.buffer, ox.offset, (cx - 1) * px + 12),
              Px = new DataView(hx.buffer),
              Zx = function(xx, Ex) {
                const Hx = function(xx) {
                    const Ex = Xx.get(xx);
                    if (void 0 !== Ex && (null === Ex || xx.isProgram(Ex))) return Ex;
                    jx.M.inProbe = !0;
                    let Hx = null;
                    try {
                      Hx = Ax(xx, Dx, Fx, "fed", "the record feed")
                    } finally {
                      jx.M.inProbe = !1
                    }
                    return Xx.set(xx, Hx), Hx
                  }(xx),
                  Kx = Hx ? nx(xx, Hx, Ex, (() => {
                    xx.drawArraysInstanced(jx.k.POINTS, 0, 1, Ex)
                  }), "decode probe input (the record feed)") : null;
                return Kx ? new Uint32Array(Kx.buffer) : null
              }(xx, cx);
            Zx || Bx.fed.failed++;
            const Yx = nx(xx, Tx, 4 * cx, (() => {
              xx.drawArraysInstanced(jx.k.POINTS, 0, 4, cx)
            }));
            if (!Yx) return;
            Bx.parts.set(vx, (null !== fx && void 0 !== fx ? fx : 0) + cx);
            for (let jx = 0; jx < cx; jx++) {
              const xx = jx * px,
                Ex = [Px.getUint32(xx, !0), Px.getUint32(xx + 4, !0), Px.getUint32(xx + 8, !0)],
                Hx = Zx ? [Zx[3 * jx], Zx[3 * jx + 1], Zx[3 * jx + 2]] : Ex;
              Zx && (Bx.fed.records++, Hx.some(((xx, Hx) => xx !== Ex[Hx])) && (Bx.fed.differing++, Bx.fed.first.length < 8 && Bx.fed.first.push(`part ${vx} instance ${jx}: fed ${Hx.map(lx).join(" ")} buffer ${Ex.map(lx).join(" ")}`)));
              for (let Kx = 0; Kx < 4; Kx++) {
                const xx = 3 * (4 * jx + Kx);
                Bx.vertices.push({
                  record: Hx,
                  slot: Kx,
                  group: vx,
                  gpu: [Yx[xx], Yx[xx + 1], Yx[xx + 2]]
                })
              }
            }
          }(xx, Ex, Hx, Kx.byLocation, vx, rx, Bx)
        } else {
          const Kx = qx(xx, Ex, 16),
            vx = qx(xx, Ex, 8);
          for (const xx of [Kx, vx]) xx && fx.pages.push({
            kind: "tex",
            texture: xx
          });
          Kx && function(xx, Ex, Hx, Kx, rx, vx) {
            if (vx.parts.size >= jx.s) return;
            const Bx = tx(xx, Ex, Hx);
            if (!Bx) return;
            let ox = 6 * jx.t;
            const fx = [];
            for (const [Px, Zx] of rx) {
              const xx = Math.min(Zx, ox, Math.max(6, 6 * Math.floor(jx.t / rx.length)));
              xx > 0 && (fx.push([Px, xx]), ox -= xx)
            }
            const cx = fx.reduce(((xx, Ex) => {
                let [, Hx] = Ex;
                return xx + Hx
              }), 0),
              Tx = nx(xx, Bx, cx, (() => {
                for (const [Ex, Hx] of fx) xx.drawArrays(jx.k.POINTS, Ex, Hx)
              }));
            if (!Tx) return;
            let px = 0;
            for (const [Px, Zx] of fx) {
              const Ex = Math.floor(Px / 6),
                Hx = Math.floor((Px + Zx - 1) / 6) - Ex + 1,
                rx = gx(xx, Kx, jx.j, Ex, Hx);
              for (let xx = Px; xx < Px + Zx; xx++, px++) {
                var hx;
                const Hx = 4 * (Math.floor(xx / 6) - Ex),
                  Kx = [rx[Hx], rx[Hx + 1], rx[Hx + 2]];
                vx.parts.set(rx[Hx + 3], (null !== (hx = vx.parts.get(rx[Hx + 3])) && void 0 !== hx ? hx : 0) + (xx % 6 === 0 ? 1 : 0)), vx.vertices.push({
                  record: Kx,
                  slot: jx.g[xx % 6],
                  group: rx[Hx + 3],
                  gpu: [Tx[3 * px], Tx[3 * px + 1], Tx[3 * px + 2]]
                })
              }
            }
          }(xx, Ex, Hx, Kx, rx, Bx)
        }
      } catch (Tx) {
        Gx(`decode probe failed on program ${(0,jx.W)(Hx)}: ${String(Tx)}`)
      }
    }

    function tx(xx, Ex, Hx) {
      if (void 0 !== Hx.probe) return Hx.probe && bx(xx, Ex, Hx.probe), Hx.probe;
      Hx.probe = null, jx.M.inProbe = !0;
      try {
        Hx.probe = function(xx, Ex) {
          return Ax(xx, (0, jx.U)(Ex.vertex), Ex.fragment, jx.x, `program ${(0,jx.W)(Ex)}'s twin`)
        }(xx, Hx)
      } finally {
        jx.M.inProbe = !1
      }
      return Hx.probe && bx(xx, Ex, Hx.probe), Hx.probe
    }

    function Ax(xx, Ex, Hx, Kx, rx) {
      const vx = [xx.createShader(jx.k.VERTEX_SHADER), xx.createShader(jx.k.FRAGMENT_SHADER)],
        Bx = xx.createProgram();
      if (!Bx || !vx[0] || !vx[1]) return null;
      xx.shaderSource(vx[0], Ex), xx.shaderSource(vx[1], Hx);
      for (const fx of vx) xx.compileShader(fx), xx.attachShader(Bx, fx);
      xx.transformFeedbackVaryings(Bx, [Kx], jx.k.INTERLEAVED_ATTRIBS), xx.linkProgram(Bx);
      for (const fx of vx) xx.deleteShader(fx);
      var ox;
      return xx.getProgramParameter(Bx, jx.k.LINK_STATUS) ? Bx : (Gx(`decode probe: ${rx} failed to link: ${ax(null!==(ox=xx.getProgramInfoLog(Bx))&&void 0!==ox?ox:"",300)}`), xx.deleteProgram(Bx), null)
    }

    function bx(xx, Ex, Hx) {
      const Kx = xx.getProgramParameter(Ex, jx.k.ACTIVE_UNIFORM_BLOCKS);
      for (let ox = 0; ox < Kx; ox++) {
        const Kx = xx.getActiveUniformBlockName(Ex, ox),
          rx = null === Kx ? jx.k.INVALID_INDEX : xx.getUniformBlockIndex(Hx, Kx);
        rx !== jx.k.INVALID_INDEX && xx.uniformBlockBinding(Hx, rx, xx.getActiveUniformBlockParameter(Ex, ox, jx.k.UNIFORM_BLOCK_BINDING))
      }
      const rx = xx.getParameter(jx.k.CURRENT_PROGRAM);
      xx.useProgram(Hx);
      const vx = xx.getProgramParameter(Ex, jx.k.ACTIVE_UNIFORMS),
        Bx = xx.getActiveUniforms(Ex, [...Array(vx).keys()], jx.k.UNIFORM_BLOCK_INDEX);
      for (let ox = 0; ox < vx; ox++) {
        const Kx = xx.getActiveUniform(Ex, ox);
        if (!Kx || -1 !== Bx[ox]) continue;
        const rx = Kx.name.replace(/\[0\]$/, "");
        for (let vx = 0; vx < Kx.size; vx++) {
          const Bx = Kx.size > 1 ? `${rx}[${vx}]` : Kx.name,
            ox = xx.getUniformLocation(Ex, Bx),
            fx = xx.getUniformLocation(Hx, Bx);
          ox && fx && Qx(xx, fx, Kx.type, xx.getUniform(Ex, ox))
        }
      }
      xx.useProgram(rx)
    }

    function Qx(xx, Ex, Hx, Kx) {
      const rx = ArrayBuffer.isView(Kx) ? Array.from(Kx) : [Number(Kx)];
      switch (Hx) {
        case jx.k.FLOAT:
          return void xx.uniform1f(Ex, rx[0]);
        case jx.k.FLOAT_VEC2:
          return void xx.uniform2fv(Ex, rx);
        case jx.k.FLOAT_VEC3:
          return void xx.uniform3fv(Ex, rx);
        case jx.k.FLOAT_VEC4:
          return void xx.uniform4fv(Ex, rx);
        case jx.k.FLOAT_MAT3:
          return void xx.uniformMatrix3fv(Ex, !1, rx);
        case jx.k.FLOAT_MAT4:
          return void xx.uniformMatrix4fv(Ex, !1, rx);
        case jx.k.UNSIGNED_INT:
          return void xx.uniform1ui(Ex, rx[0]);
        case jx.k.UNSIGNED_INT_VEC2:
          return void xx.uniform2uiv(Ex, rx);
        case jx.k.UNSIGNED_INT_VEC3:
          return void xx.uniform3uiv(Ex, rx);
        case jx.k.UNSIGNED_INT_VEC4:
          return void xx.uniform4uiv(Ex, rx);
        case jx.k.INT_VEC2:
          return void xx.uniform2iv(Ex, rx);
        case jx.k.INT_VEC3:
          return void xx.uniform3iv(Ex, rx);
        case jx.k.INT_VEC4:
          return void xx.uniform4iv(Ex, rx);
        default:
          xx.uniform1i(Ex, rx[0])
      }
    }

    function nx(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const vx = xx.getParameter(jx.k.CURRENT_PROGRAM),
        Bx = xx.getParameter(jx.k.TRANSFORM_FEEDBACK_BINDING),
        ox = xx.getParameter(jx.k.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        fx = xx.getParameter(jx.k.COPY_READ_BUFFER_BINDING),
        cx = xx.isEnabled(jx.k.RASTERIZER_DISCARD),
        Tx = xx.createTransformFeedback(),
        px = xx.createBuffer();
      jx.M.inProbe = !0;
      try {
        const vx = xx.getError();
        vx !== jx.k.NO_ERROR && Gx(`GL error 0x${vx.toString(16)} pending before the decode probe (the renderer's)`), xx.useProgram(Ex), xx.bindTransformFeedback(jx.k.TRANSFORM_FEEDBACK, Tx), xx.bindBuffer(jx.k.TRANSFORM_FEEDBACK_BUFFER, px), xx.bufferData(jx.k.TRANSFORM_FEEDBACK_BUFFER, 12 * Hx, jx.k.STREAM_READ), xx.bindBufferBase(jx.k.TRANSFORM_FEEDBACK_BUFFER, 0, px), xx.enable(jx.k.RASTERIZER_DISCARD), xx.beginTransformFeedback(jx.k.POINTS), Kx(), xx.endTransformFeedback(), xx.bindBufferBase(jx.k.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Bx = xx.getError();
        if (Bx !== jx.k.NO_ERROR) return Gx(`${rx}: GL error 0x${Bx.toString(16)} on the feedback draw`), null;
        const ox = new Float32Array(3 * Hx);
        return xx.bindBuffer(jx.k.COPY_READ_BUFFER, px), xx.getBufferSubData(jx.k.COPY_READ_BUFFER, 0, ox), ox
      } finally {
        cx || xx.disable(jx.k.RASTERIZER_DISCARD), xx.bindTransformFeedback(jx.k.TRANSFORM_FEEDBACK, Bx), xx.bindBuffer(jx.k.TRANSFORM_FEEDBACK_BUFFER, ox), xx.bindBuffer(jx.k.COPY_READ_BUFFER, fx), xx.deleteTransformFeedback(Tx), xx.deleteBuffer(px), xx.useProgram(vx), jx.M.inProbe = !1
      }
    }

    function wx(xx, Ex, Hx, Kx) {
      const rx = xx.getParameter(jx.k.COPY_READ_BUFFER_BINDING),
        vx = new Uint8Array(Kx);
      return xx.bindBuffer(jx.k.COPY_READ_BUFFER, Ex), xx.getBufferSubData(jx.k.COPY_READ_BUFFER, Hx, vx), xx.bindBuffer(jx.k.COPY_READ_BUFFER, rx), vx
    }
    const Dx = `#version 300 es\nlayout(location = ${jx.H}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Fx = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Xx = new WeakMap;

    function qx(xx, Ex, Hx) {
      const Kx = xx.getProgramParameter(Ex, jx.k.ACTIVE_UNIFORMS),
        rx = xx.getParameter(jx.k.ACTIVE_TEXTURE);
      try {
        for (let rx = 0; rx < Kx; rx++) {
          const Kx = xx.getActiveUniform(Ex, rx);
          if ((null === Kx || void 0 === Kx ? void 0 : Kx.type) !== jx.k.UNSIGNED_INT_SAMPLER_2D) continue;
          const vx = xx.getUniformLocation(Ex, Kx.name),
            Bx = vx ? xx.getUniform(Ex, vx) : -1;
          if (Bx < 0) continue;
          xx.activeTexture(jx.k.TEXTURE0 + Bx);
          const ox = xx.getParameter(jx.k.TEXTURE_BINDING_2D);
          if (ox && jx.J.get(ox) === Hx) return ox
        }
        return null
      } finally {
        xx.activeTexture(rx)
      }
    }

    function gx(xx, Ex, Hx, Kx, rx) {
      const vx = new Uint32Array(4 * rx),
        Bx = xx.getParameter(jx.k.READ_FRAMEBUFFER_BINDING),
        ox = xx.createFramebuffer();
      xx.bindFramebuffer(jx.k.READ_FRAMEBUFFER, ox), xx.framebufferTexture2D(jx.k.READ_FRAMEBUFFER, jx.k.COLOR_ATTACHMENT0, jx.k.TEXTURE_2D, Ex, 0);
      try {
        let Ex = 0;
        for (; Ex < rx;) {
          const Bx = Kx + Ex,
            ox = Bx % Hx,
            fx = Math.min(rx - Ex, Hx - ox);
          xx.readPixels(ox, Math.floor(Bx / Hx), fx, 1, jx.k.RGBA_INTEGER, jx.k.UNSIGNED_INT, vx.subarray(4 * Ex, 4 * (Ex + fx))), Ex += fx
        }
      } finally {
        xx.bindFramebuffer(jx.k.READ_FRAMEBUFFER, Bx), xx.deleteFramebuffer(ox)
      }
      return vx
    }

    function Vx(xx, Ex, Hx) {
      let Kx = 0,
        rx = 0;
      for (let fx = 0; fx < Ex.bytes.length; fx += jx.m) {
        Kx++;
        const xx = Math.min(fx + jx.m, Ex.bytes.length);
        Px(Ex.bytes.subarray(fx, xx)) !== Px(Hx.subarray(fx, xx)) && rx++
      }
      const vx = `${xx} ${Ex.bytes.length} B cpu ${Px(Ex.bytes).toString(16)} gpu ${Px(Hx).toString(16)}, ${rx}/${Kx} blocks differ${Ex.missed?`, ${Ex.missed} GPU-side writes uncopied`:""}`;
      if (0 === rx) return vx;
      const {
        count: Bx,
        offsets: ox
      } = function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Kx = Math.min(xx.length, Ex.length);
        let rx = Math.abs(xx.length - Ex.length);
        const vx = [];
        for (let Bx = 0; Bx < Kx; Bx++) xx[Bx] !== Ex[Bx] && (rx++, vx.length < Hx && vx.push(Bx));
        return {
          count: rx,
          offsets: vx
        }
      }(Ex.bytes, Hx);
      return ux([`${vx}: ${Bx} bytes differ`, ...ox.map((xx => `  +${xx}: cpu ${Zx(Ex.bytes,xx)} | gpu ${Zx(Hx,xx)}`))].join("\n")), `${vx}: ${Bx} bytes differ, first at ${ox.join(", ")} (context in the saved file)`
    }

    function Ix(xx) {
      if (0 === xx.vertices.length) return void Gx(`decode probe (${xx.reason}): no terrain draw probed (${xx.draws.length} seen)`);
      const Ex = function(xx) {
          const Ex = new Map;
          for (const Kx of xx) {
            const xx = Ex.get(Kx.group);
            xx ? xx.push(Kx) : Ex.set(Kx.group, [Kx])
          }
          const Hx = {
            vertices: xx.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Kx, rx] of Ex) {
            const xx = new Map,
              Ex = rx.map((Ex => {
                const Hx = Tx(Ex.record, Ex.slot),
                  Kx = [Ex.gpu[0] - Hx[0], Ex.gpu[1] - Hx[1], Ex.gpu[2] - Hx[2]],
                  rx = Kx.map((xx => Math.round(64 * xx))).join(","),
                  vx = xx.get(rx);
                return vx ? vx.count++ : xx.set(rx, {
                  count: 1,
                  offset: Kx
                }), Hx
              }));
            let vx = [0, 0, 0],
              Bx = 0;
            for (const Hx of xx.values()) Hx.count > Bx && (Bx = Hx.count, vx = Hx.offset);
            Hx.translations.set(Kx, vx), rx.forEach(((xx, Kx) => {
              var rx;
              const Bx = [Ex[Kx][0] + vx[0], Ex[Kx][1] + vx[1], Ex[Kx][2] + vx[2]];
              if (Bx.every(((Ex, Hx) => {
                  return Kx = xx.gpu[Hx], rx = Ex, Math.abs(Kx - rx) <= Math.max(.001, 1e-6 * Math.abs(rx));
                  var Kx, rx
                }))) return;
              Hx.mismatches++, Hx.byDirection[ox(xx.record[2])]++, Hx.byDiagonal[fx(xx.record[2])]++;
              const cx = px(xx.record);
              Hx.byBand[cx] = (null !== (rx = Hx.byBand[cx]) && void 0 !== rx ? rx : 0) + 1, Hx.first.length < hx && Hx.first.push({
                ...xx,
                expected: Bx
              })
            }))
          }
          return Hx
        }(xx.vertices),
        Hx = Ex.byDirection.map(((xx, Ex) => xx ? `${Bx[Ex]} ${xx}` : "")).filter(Boolean).join(" "),
        Kx = Object.entries(Ex.byBand).map((xx => {
          let [Ex, Hx] = xx;
          return `${Ex}: ${Hx}`
        })).join(" ");
      if (Gx(`decode probe (${xx.reason}): ${Ex.mismatches}/${Ex.vertices} vertices differ from the CPU decode over ${xx.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Ex.mismatches ? ` by direction [${Hx}] diagonal [0: ${Ex.byDiagonal[0]} 1: ${Ex.byDiagonal[1]}] extent [${Kx}]` : "")), xx.fed.records > 0 || xx.fed.failed > 0) {
        Gx(`decode probe input: ${xx.fed.differing}/${xx.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (xx.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (xx.fed.failed ? `; the feed failed on ${xx.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Ex of xx.fed.first) Gx(`  ${Ex}`)
      }
      for (const rx of Ex.first) {
        const [xx, Ex, Hx] = rx.record;
        Gx(`  mismatch part ${rx.group} r0 ${xx.toString(16)} r1 ${Ex.toString(16)} r2 ${Hx.toString(16)} slot ${rx.slot} (${Bx[ox(Hx)]}): expected ${rx.expected.map(yx).join(",")} gpu ${rx.gpu.map(yx).join(",")}`)
      }
      ux(`decode probe translations: ${[...Ex.translations].map((xx=>{let[Ex,Hx]=xx;return`${Ex}: ${Hx.map(yx).join(",")}`})).join("; ")}`)
    }

    function lx(xx) {
      return xx.toString(16)
    }

    function yx(xx) {
      return Number.isInteger(xx) ? String(xx) : xx.toFixed(3)
    }

    function Ux(xx) {
      return null !== jx.M.pendingCheck ? Promise.resolve() : new Promise((Ex => {
        let Hx = !1;
        const Kx = {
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
        jx.M.pendingCheck = Kx;
        const rx = () => {
            jx.M.pendingCheck = null;
            try {
              ! function(xx) {
                Gx(`draw ranges (${xx.reason}): ${xx.terrainDraws} terrain draws in the frame, the first ${xx.draws.length} here`);
                for (const Ex of xx.draws) {
                  const xx = Ex.Ph.slice(0, 8).map((xx => {
                      let [Ex, Hx] = xx;
                      return `${Ex}+${Hx}`
                    })).join(" "),
                    Hx = Ex.Ph.length > 8 ? ` (+${Ex.Ph.length-8} ranges)` : "";
                  Gx(`  ${(0,jx.W)(Ex.program)} ${Ex.program.terrain} ${Ex.call} ${xx}${Hx} x${Ex.instances}${Ex.group>=0?` part ${Ex.group} chunk ${Ex.chunk}`:""} | ${Ex.attributes.join(" | ")}`)
                }
              }(Kx), Ix(Kx);
              Kx.draws.some((xx => "undefined" !== typeof WebGL2RenderingContext && xx.gl instanceof WebGL2RenderingContext)) || 0 === Kx.draws.length ? function(xx) {
                const Ex = [],
                  Hx = new Map;
                for (const Kx of xx)
                  if ("undefined" !== typeof WebGL2RenderingContext && Kx.gl instanceof WebGL2RenderingContext)
                    for (const xx of Kx.pages) Hx.set("buf" === xx.kind ? xx.buffer : xx.texture, {
                      page: xx,
                      gl: Kx.gl
                    });
                for (const [Kx, {
                    page: rx,
                    gl: vx
                  }] of Hx) {
                  const xx = jx.X.get(Kx);
                  if (!xx) {
                    Ex.push(`${rx.kind}#${(0,jx.Q)(Kx)}: no CPU copy (${jx.M.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === rx.kind) {
                    Ex.push(Vx(`buf#${xx.id}`, xx, wx(vx, rx.buffer, 0, xx.bytes.length)));
                    continue
                  }
                  const Hx = gx(vx, rx.texture, xx.width, 0, xx.width * xx.height),
                    Bx = 16 === xx.texelBytes ? new Uint8Array(Hx.buffer) : new Uint8Array(new Uint16Array(Hx).buffer);
                  Ex.push(Vx(`tex#${xx.id} (${16===xx.texelBytes?"records":"light"})`, xx, Bx))
                }
                for (const Kx of Ex) Gx(`page readback ${Kx}`)
              }(Kx.draws) : Gx("page readback: none on WebGL1 (no buffer readback)")
            } catch (xx) {
              Gx(`check failed: ${String(xx)}`)
            }
            Ex()
          },
          vx = () => {
            if (Kx.draws.length > 0 && !Hx) return Hx = !0, void setTimeout(rx, 0);
            Hx || requestAnimationFrame(vx)
          };
        requestAnimationFrame(vx), setTimeout((() => {
          Hx || (Hx = !0, rx())
        }), 5e3)
      }))
    }
    var kx = Hx(6996);
    let Mx = !1;
    const Jx = new WeakMap,
      ex = new WeakMap,
      mx = new WeakMap,
      Lx = {
        gl: 0,
        lost: 0
      };
    let Ox = {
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
      Wx = {
        buffer: 0,
        texture: 0
      },
      ix = 0;

    function zx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (xx instanceof ArrayBuffer) return new Uint8Array(xx, Ex, Hx || void 0);
      if (!ArrayBuffer.isView(xx)) return null;
      const Kx = "BYTES_PER_ELEMENT" in xx ? xx.BYTES_PER_ELEMENT : 1,
        rx = xx.byteOffset + Ex * Kx,
        vx = Hx ? Hx * Kx : xx.byteLength - Ex * Kx;
      return new Uint8Array(xx.buffer, rx, Math.max(0, vx))
    }

    function Nx(xx, Ex) {
      const Hx = function(xx) {
        switch (xx) {
          case jx.k.ARRAY_BUFFER:
            return jx.k.ARRAY_BUFFER_BINDING;
          case jx.k.ELEMENT_ARRAY_BUFFER:
            return jx.k.ELEMENT_ARRAY_BUFFER_BINDING;
          case jx.k.COPY_READ_BUFFER:
            return jx.k.COPY_READ_BUFFER_BINDING;
          case jx.k.COPY_WRITE_BUFFER:
            return jx.k.COPY_WRITE_BUFFER_BINDING;
          case jx.k.UNIFORM_BUFFER:
            return jx.k.UNIFORM_BUFFER_BINDING;
          case jx.k.PIXEL_UNPACK_BUFFER:
            return jx.k.PIXEL_UNPACK_BUFFER_BINDING;
          case jx.k.TRANSFORM_FEEDBACK_BUFFER:
            return jx.k.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Ex);
      return Hx ? xx.getParameter(Hx) : null
    }

    function Cx(xx) {
      const Ex = jx.X.get(xx);
      Ex && (jx.M.shadowBytes -= Ex.bytes.length, jx.X.delete(xx))
    }

    function sx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Cx(xx), jx.M.shadowBytes + Ex > jx.I ? jx.M.uncopied++ : (jx.M.shadowBytes += Ex, jx.X.set(xx, {
        id: (0, jx.Q)(xx),
        bytes: new Uint8Array(Ex),
        width: Hx,
        height: Kx,
        texelBytes: rx,
        missed: 0
      }))
    }

    function xE(xx, Ex) {
      for (const Hx of ["deleteBuffer", "deleteTexture"])(0, kx.m)(xx, Hx, (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return Hx[0] && Cx(Hx[0]), (0, kx.i)(xx, this, Hx)
      }));
      (0, kx.m)(xx, "shaderSource", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return Hx[0] && "string" === typeof Hx[1] && Jx.set(Hx[0], Hx[1]), (0, kx.i)(xx, this, Hx)
      })), (0, kx.m)(xx, "attachShader", (xx => function() {
        for (var Ex, Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        const vx = Kx[0],
          Bx = null !== (Ex = ex.get(vx)) && void 0 !== Ex ? Ex : [];
        return Bx.push(Kx[1]), ex.set(vx, Bx), (0, kx.i)(xx, this, Kx)
      })), (0, kx.m)(xx, "linkProgram", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = (0, kx.i)(xx, this, Hx);
        return jx.M.inProbe || function(xx, Ex) {
          var Hx, Kx, rx;
          "undefined" !== typeof HTMLCanvasElement && xx.canvas instanceof HTMLCanvasElement && function(xx) {
            if (BE.has(xx)) return;
            BE.add(xx);
            for (const Ex of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) xx.addEventListener(Ex, (xx => {
              Lx.lost < kx.e && (Lx.lost++, Gx(`${Ex}${"statusMessage"in xx?`: ${String(xx.statusMessage)}`:""}`))
            }))
          }(xx.canvas);
          jx.M.context ??= xx;
          const vx = null !== (Hx = ex.get(Ex)) && void 0 !== Hx ? Hx : [];
          let Bx = "",
            ox = "";
          for (const Tx of vx) {
            var fx;
            const xx = null !== (fx = Jx.get(Tx)) && void 0 !== fx ? fx : "";
            /\bgl_Position\b/.test(xx) ? Bx = xx : ox = xx
          }
          const cx = {
            id: (0, jx.Q)(Ex),
            name: null !== (Kx = null === (rx = jx.D.exec(Bx)) || void 0 === rx ? void 0 : rx[1]) && void 0 !== Kx ? Kx : null,
            gl: xx,
            vertex: Bx,
            fragment: ox,
            terrain: HE(Bx),
            checked: !1,
            firstDraw: !1
          };
          if (mx.set(Ex, cx), jx.T.push([Ex, cx]), null !== cx.terrain) {
            const Ex = vx.map((Ex => {
              var Hx;
              return null !== (Hx = xx.getShaderInfoLog(Ex)) && void 0 !== Hx ? Hx : ""
            })).filter((xx => "" !== xx.trim()));
            Ex.length > 0 && ux(`program ${(0,jx.W)(cx)} (${cx.terrain}) shader logs:\n${ax(Ex.join("\n"))}`)
          }
        }(this, Hx[0]), rx
      })), (0, kx.m)(xx, "bufferData", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = (0, kx.i)(xx, this, Hx);
        if (!jx.M.inProbe) {
          const xx = Nx(this, Hx[0]);
          if (xx) {
            var vx, Bx, ox;
            const Ex = "number" === typeof Hx[1] ? null : zx(Hx[1], null !== (vx = Hx[3]) && void 0 !== vx ? vx : 0, null !== (Bx = Hx[4]) && void 0 !== Bx ? Bx : 0);
            var fx;
            if (sx(xx, "number" === typeof Hx[1] ? Hx[1] : null !== (ox = null === Ex || void 0 === Ex ? void 0 : Ex.length) && void 0 !== ox ? ox : 0), Ex) null === (fx = jx.X.get(xx)) || void 0 === fx || fx.bytes.set(Ex)
          }
        }
        return rx
      })), (0, kx.m)(xx, "bufferSubData", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = (0, kx.i)(xx, this, Hx);
        if (!jx.M.inProbe) {
          var vx, Bx;
          const xx = Nx(this, Hx[0]),
            Ex = xx ? jx.X.get(xx) : void 0,
            Kx = zx(Hx[2], null !== (vx = Hx[3]) && void 0 !== vx ? vx : 0, null !== (Bx = Hx[4]) && void 0 !== Bx ? Bx : 0);
          if (Ex && Kx) {
            const xx = Hx[1];
            Ex.bytes.set(Kx.subarray(0, Math.max(0, Ex.bytes.length - xx)), xx), EE("buffer", Ex, xx, Kx.length)
          }
        }
        return rx
      })), Ex && ((0, kx.m)(xx, "copyBufferSubData", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = (0, kx.i)(xx, this, Hx);
        if (!jx.M.inProbe) {
          const [xx, Ex, Kx, rx, vx] = Hx, Bx = Nx(this, xx), ox = Nx(this, Ex), fx = Bx ? jx.X.get(Bx) : void 0, cx = ox ? jx.X.get(ox) : void 0;
          cx && (fx ? cx.bytes.set(fx.bytes.slice(Kx, Kx + vx), rx) : cx.missed++)
        }
        return rx
      })), (0, kx.m)(xx, "texStorage2D", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = (0, kx.i)(xx, this, Hx),
          [, , vx, Bx, ox] = Hx;
        if (!jx.M.inProbe && (vx === jx.k.RGBA32UI || vx === jx.k.RGBA16UI)) {
          const xx = this.getParameter(jx.k.TEXTURE_BINDING_2D),
            Ex = vx === jx.k.RGBA32UI ? 16 : 8;
          xx && (jx.J.set(xx, Ex), sx(xx, Bx * ox * Ex, Bx, ox, Ex))
        }
        return rx
      })), (0, kx.m)(xx, "texSubImage2D", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = (0, kx.i)(xx, this, Hx);
        return !jx.M.inProbe && Hx.length >= 9 && Hx[0] === jx.k.TEXTURE_2D && 0 === Hx[1] && function(xx, Ex) {
          var Hx;
          const Kx = xx.getParameter(jx.k.TEXTURE_BINDING_2D),
            rx = Kx ? jx.X.get(Kx) : void 0;
          if (!rx) return;
          const [, , vx, Bx, ox, fx] = Ex;
          let cx = zx(Ex[8], null !== (Hx = Ex[9]) && void 0 !== Hx ? Hx : 0);
          if (null === cx && "number" === typeof Ex[8]) {
            const Hx = Nx(xx, jx.k.PIXEL_UNPACK_BUFFER),
              Kx = Hx ? jx.X.get(Hx) : void 0;
            cx = Kx ? Kx.bytes.subarray(Ex[8]) : null
          }
          if (null === cx) return void rx.missed++;
          const Tx = xx.getParameter(jx.k.UNPACK_ROW_LENGTH) || ox,
            px = xx.getParameter(jx.k.UNPACK_SKIP_ROWS),
            hx = xx.getParameter(jx.k.UNPACK_SKIP_PIXELS),
            Px = rx.texelBytes;
          for (let Zx = 0; Zx < fx; Zx++) {
            const xx = ((px + Zx) * Tx + hx) * Px,
              Ex = ((Bx + Zx) * rx.width + vx) * Px;
            rx.bytes.set(cx.subarray(xx, xx + ox * Px), Ex)
          }
          EE("texture", rx, (Bx * rx.width + vx) * Px, ox * fx * Px)
        }(this, Hx), rx
      })), (0, kx.m)(xx, "copyTexSubImage2D", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = Hx[0] === jx.k.TEXTURE_2D ? this.getParameter(jx.k.TEXTURE_BINDING_2D) : null,
          vx = rx ? jx.X.get(rx) : void 0;
        return vx && vx.missed++, (0, kx.i)(xx, this, Hx)
      })));
      for (const Hx of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, kx.m)(xx, Hx, (xx => function() {
        for (var Ex = arguments.length, Kx = new Array(Ex), rx = 0; rx < Ex; rx++) Kx[rx] = arguments[rx];
        const vx = (0, kx.i)(xx, this, Kx);
        return jx.M.inProbe || rE(this, Hx, Kx), vx
      }));
      (0, kx.m)(xx, "getExtension", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        const rx = (0, kx.i)(xx, this, Hx);
        return rx && "object" === typeof rx && function(xx, Ex, Hx) {
          const Kx = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Ex in Kx) || Hx.bloxdRenderDebug) return;
          Hx.bloxdRenderDebug = !0;
          for (const rx of Kx[Ex]) {
            const Ex = Hx[rx];
            "function" === typeof Ex && (Hx[rx] = function() {
              for (var Kx = arguments.length, vx = new Array(Kx), Bx = 0; Bx < Kx; Bx++) vx[Bx] = arguments[Bx];
              const ox = (0, kx.i)(Ex, Hx, vx);
              return jx.M.inProbe || rE(xx, rx, vx), ox
            })
          }
        }(this, Hx[0], rx), rx
      }))
    }

    function EE(xx, Ex, Hx, Kx) {
      Wx[xx] += Kx, ix < 32 && Ex.bytes.length >= 1 << 20 && (ix++, ux(`upload ${xx} #${Ex.id} +${Hx} ${Kx} B`))
    }

    function HE(xx) {
      if (!xx.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(xx) || /in uvec3 _p2vs_location0\b/.test(xx) ? "inst" : "tex"
    }

    function KE(xx, Ex, Hx) {
      var Kx;
      if (Hx.checked) return;
      Hx.checked = !0;
      const rx = xx.getProgramParameter(Ex, jx.k.LINK_STATUS),
        vx = (null !== (Kx = xx.getProgramInfoLog(Ex)) && void 0 !== Kx ? Kx : "").trim();
      var Bx;
      null === Hx.terrain && rx || (Gx(`program ${(0,jx.W)(Hx)} ${null!==(Bx=Hx.terrain)&&void 0!==Bx?Bx:"other"} link ${rx?"ok":"FAILED"}${vx?`: ${ax(vx,300)}`:""}`), vx && ux(`program ${(0,jx.W)(Hx)} link log:\n${ax(vx)}`))
    }

    function rE(xx, Ex, Hx) {
      var Kx;
      const rx = xx.getParameter(jx.k.CURRENT_PROGRAM),
        vx = rx ? mx.get(rx) : void 0;
      if (!rx || !vx) return;
      const Bx = null !== (Kx = vx.terrain) && void 0 !== Kx ? Kx : "other",
        {
          Ph: ox,
          instances: fx
        } = function(xx, Ex) {
          switch (xx) {
            case "drawArrays":
              return {
                Ph: [
                  [Ex[1], Ex[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Ph: [
                  [Ex[1], Ex[2]]
                ], instances: Ex[3]
              };
            case "drawElements":
              return {
                Ph: [
                  [0, Ex[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Ph: [
                  [0, Ex[1]]
                ], instances: Ex[4]
              };
            case "multiDrawArraysWEBGL": {
              const xx = Ex[1],
                Hx = Ex[3],
                Kx = Ex[2],
                rx = Ex[4],
                vx = [];
              for (let Bx = 0; Bx < Ex[5]; Bx++) vx.push([xx[Kx + Bx], Hx[rx + Bx]]);
              return {
                Ph: vx,
                instances: 1
              }
            }
            default:
              return {
                Ph: [], instances: 0
              }
          }
        }(Ex, Hx),
        cx = "inst" === vx.terrain ? fx : ox.reduce(((xx, Ex) => {
          let [, Hx] = Ex;
          return xx + Hx
        }), 0) / 6;
      if (Ox[Bx].draws++, Ox[Bx].faces += cx, null === vx.terrain) return;
      if (jx.M.context = xx, !vx.firstDraw) {
        vx.firstDraw = !0, KE(xx, rx, vx), vE || (vE = !0, Gx(function(xx) {
          var Ex;
          const Hx = xx.getParameter(jx.k.DEPTH_FUNC),
            Kx = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let rx = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in xx && xx.getParameter(jx.k.DRAW_FRAMEBUFFER_BINDING)) {
            const Ex = xx;
            rx = Ex.getFramebufferAttachmentParameter(jx.k.DRAW_FRAMEBUFFER, jx.k.DEPTH_ATTACHMENT, jx.k.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Ex.getFramebufferAttachmentParameter(jx.k.DRAW_FRAMEBUFFER,jx.k.DEPTH_ATTACHMENT,jx.k.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Ex.getFramebufferAttachmentParameter(jx.k.DRAW_FRAMEBUFFER,jx.k.DEPTH_ATTACHMENT,jx.k.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const vx = xx.getParameter(jx.k.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Ex=Kx[Hx])&&void 0!==Ex?Ex:`0x${Hx.toString(16)}`} clear ${vx}${516===Hx||518===Hx?" (reverse-Z)":""}, samples ${String(xx.getParameter(jx.k.SAMPLES))}, ${rx}`
        }(xx)));
        const Hx = xx.getError();
        Hx !== jx.k.NO_ERROR && Lx.gl < kx.e && (Lx.gl++, Gx(`GL error 0x${Hx.toString(16)} after program ${(0,jx.W)(vx)}'s first terrain draw (${Ex})`))
      }
      const Tx = jx.M.pendingCheck;
      null !== Tx && (Tx.terrainDraws++, Tx.draws.length < kx.h && Rx(xx, rx, vx, Ex, ox, fx))
    }
    let vE = !1;
    const BE = new WeakSet;
    var oE = Hx(6382),
      fE = Hx(7008);
    const cE = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let TE = !1;
    const pE = new WeakSet,
      hE = new WeakMap,
      PE = new WeakMap,
      ZE = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let jE = 0,
      YE = !1,
      SE = null,
      dE = {
        draws: 0,
        faces: 0
      };

    function GE(xx) {
      const Ex = globalThis[xx];
      return null === Ex || void 0 === Ex ? void 0 : Ex.prototype
    }

    function uE(xx) {
      return xx && "function" === typeof xx[Symbol.iterator] ? [...xx].sort().join(" ") : ""
    }

    function aE(xx, Ex) {
      const Hx = null !== xx && void 0 !== xx ? xx : {},
        Kx = null !== Ex && void 0 !== Ex ? Ex : Object.keys(Object.getPrototypeOf(Hx)).concat(Object.keys(Hx));
      return [...new Set(Kx)].filter((xx => "number" === typeof Hx[xx])).map((xx => `${xx} ${String(Hx[xx])}`)).join(", ")
    }

    function RE(xx, Ex) {
      var Hx;
      const Kx = null !== (Hx = Ex.vertex) && void 0 !== Hx ? Hx : {};
      if (Kx.module && pE.has(Kx.module)) {
        var rx;
        const Hx = String(null !== (rx = Kx.entryPoint) && void 0 !== rx ? rx : "");
        if (Hx.startsWith("vs_packed") && hE.set(xx, Hx), !YE) {
          var vx, Bx, ox, fx, cx;
          YE = !0;
          const xx = null !== (vx = Ex.depthStencil) && void 0 !== vx ? vx : {},
            Kx = null !== (Bx = Ex.multisample) && void 0 !== Bx ? Bx : {},
            rx = String(null !== (ox = xx.depthCompare) && void 0 !== ox ? ox : "");
          Gx(`WebGPU terrain pipeline ${Hx}: depth ${String(null!==(fx=xx.format)&&void 0!==fx?fx:"none")} ${rx}${rx.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(cx=Kx.count)&&void 0!==cx?cx:1)}`)
        }
      }
    }

    function tE(xx) {
      (0, kx.m)(xx, "setPipeline", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return PE.set(this, Hx[0]), (0, kx.i)(xx, this, Hx)
      }));
      for (const Ex of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, kx.m)(xx, Ex, (xx => function() {
        const Hx = PE.get(this),
          Kx = Hx ? hE.get(Hx) : void 0;
        for (var rx = arguments.length, vx = new Array(rx), Bx = 0; Bx < rx; Bx++) vx[Bx] = arguments[Bx];
        return void 0 !== Kx && AE(Ex, Kx, vx), (0, kx.i)(xx, this, vx)
      }))
    }

    function AE(xx, Ex, Hx) {
      var Kx;
      (dE.draws++, "draw" === xx || "drawIndexed" === xx) && (dE.faces += Hx[0] * (null !== (Kx = Hx[1]) && void 0 !== Kx ? Kx : 1) / 6);
      if (null !== SE && SE.length < kx.h) {
        const Kx = ("draw" === xx ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === xx ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Ex, Kx) => {
          const rx = xx.endsWith("Indirect") ? Hx[1] : Hx[Kx];
          return `${Ex} ${String(null!==rx&&void 0!==rx?rx:"instances"===Ex?1:0)}`
        }));
        SE.push(`  ${Ex} ${xx} ${Kx.join(" ")}`)
      }
    }

    function bE() {
      if (TE || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      TE = !0, (0, kx.m)(GE("GPU"), "requestAdapter", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return (0, kx.i)(xx, this, Hx).then((xx => {
          var Ex;
          xx ? function(xx) {
            var Ex;
            const Hx = null !== (Ex = xx.info) && void 0 !== Ex ? Ex : {};
            Gx(`WebGPU adapter ${["vendor","architecture","device","description"].map((xx=>{var Ex;return`${xx} "${String(null!==(Ex=Hx[xx])&&void 0!==Ex?Ex:"")}"`})).join(" ")}${xx.isFallbackAdapter?" (fallback)":""}`), Gx(`WebGPU adapter features ${uE(xx.features)}`), Gx(`WebGPU adapter limits ${aE(xx.limits,cE)}`), ux(`WebGPU adapter all limits ${aE(xx.limits,null)}`)
          }(xx) : Gx(`WebGPU requestAdapter(${JSON.stringify(null!==(Ex=Hx[0])&&void 0!==Ex?Ex:{})}) gave none`);
          return xx
        }))
      })), (0, kx.m)(GE("GPUAdapter"), "requestDevice", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return (0, kx.i)(xx, this, Hx).then((xx => (function(xx) {
          Gx(`WebGPU device features ${uE(xx.features)}`), Gx(`WebGPU device limits ${aE(xx.limits,cE)}`), xx.addEventListener("uncapturederror", (xx => {
            if (ZE.uncaptured < kx.e) {
              var Ex, Hx, Kx;
              ZE.uncaptured++;
              const rx = xx.error;
              Gx(`WebGPU uncaptured ${null!==(Ex=null===rx||void 0===rx||null===(Hx=rx.constructor)||void 0===Hx?void 0:Hx.name)&&void 0!==Ex?Ex:"error"}: ${ax(String(null!==(Kx=null===rx||void 0===rx?void 0:rx.message)&&void 0!==Kx?Kx:""),600)}`)
            }
          }));
          const Ex = xx.lost;
          null === Ex || void 0 === Ex || Ex.then((xx => {
            var Ex;
            Gx(`WebGPU device lost (${String(xx.reason)}): ${ax(String(null!==(Ex=xx.message)&&void 0!==Ex?Ex:""),600)}`)
          }))
        }(xx), xx)), (xx => {
          throw Gx(`WebGPU requestDevice failed: ${String(xx)}`), xx
        }))
      }));
      const xx = GE("GPUDevice");
      (0, kx.m)(xx, "createShaderModule", (xx => function() {
        for (var Ex, Hx, Kx = arguments.length, rx = new Array(Kx), vx = 0; vx < Kx; vx++) rx[vx] = arguments[vx];
        const Bx = (0, kx.i)(xx, this, rx);
        return function(xx, Ex) {
          const Hx = Ex.includes("decodeQuad");
          Hx && pE.add(xx);
          const Kx = xx.getCompilationInfo;
          null === Kx || void 0 === Kx || Kx.call(xx).then((xx => {
            if (0 === xx.messages.length && !Hx) return;
            const Ex = {};
            for (const Hx of xx.messages) {
              var Kx;
              Ex[String(Hx.type)] = (null !== (Kx = Ex[String(Hx.type)]) && void 0 !== Kx ? Kx : 0) + 1
            }
            const rx = xx.messages.map((xx => `${String(xx.type)} ${String(xx.lineNum)}:${String(xx.linePos)} ${String(xx.message)}`)).join("\n");
            ZE.compile < kx.e && (ZE.compile++, Gx(`WebGPU ${Hx?"terrain ":""}shader module compiled: ${JSON.stringify(Ex)}${rx?` first: ${ax(rx.split("\n")[0],300)}`:""}`)), rx && ux(`WebGPU shader module messages:\n${ax(rx)}`)
          }))
        }(Bx, String(null !== (Ex = (null !== (Hx = rx[0]) && void 0 !== Hx ? Hx : {}).code) && void 0 !== Ex ? Ex : "")), Bx
      })), (0, kx.m)(xx, "createRenderPipeline", (xx => function() {
        for (var Ex, Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        const vx = (0, kx.i)(xx, this, Kx);
        return RE(vx, null !== (Ex = Kx[0]) && void 0 !== Ex ? Ex : {}), vx
      })), (0, kx.m)(xx, "createRenderPipelineAsync", (xx => function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return (0, kx.i)(xx, this, Hx).then((xx => {
          var Ex;
          return RE(xx, null !== (Ex = Hx[0]) && void 0 !== Ex ? Ex : {}), xx
        }), (xx => {
          var Ex;
          throw function(xx, Ex) {
            var Hx, Kx, rx;
            if (ZE.rejected >= kx.e) return;
            ZE.rejected++;
            const {
              reason: vx,
              message: Bx
            } = null !== Ex && void 0 !== Ex ? Ex : {}, ox = String(null !== (Hx = (null !== (Kx = xx.vertex) && void 0 !== Kx ? Kx : {}).entryPoint) && void 0 !== Hx ? Hx : "");
            Gx(`WebGPU pipeline "${String(null!==(rx=xx.label)&&void 0!==rx?rx:"")}" ${ox} rejected (${String(null!==vx&&void 0!==vx?vx:"no reason")}): ${ax(String(null!==Bx&&void 0!==Bx?Bx:Ex),600)}`)
          }(null !== (Ex = Hx[0]) && void 0 !== Ex ? Ex : {}, xx), xx
        }))
      })), (0, kx.m)(GE("GPUCanvasContext"), "configure", (xx => function() {
        for (var Ex, Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
        const vx = null !== (Ex = Kx[0]) && void 0 !== Ex ? Ex : {};
        var Bx, ox;
        jE++ < 3 && Gx(`WebGPU canvas ${String(vx.format)} ${String(null!==(Bx=vx.colorSpace)&&void 0!==Bx?Bx:"srgb")} alpha ${String(null!==(ox=vx.alphaMode)&&void 0!==ox?ox:"opaque")}`);
        return (0, kx.i)(xx, this, Kx)
      })), tE(GE("GPURenderPassEncoder")), tE(GE("GPURenderBundleEncoder"))
    }
    const QE = 1e4,
      nE = 6e4,
      wE = 5e3,
      DE = 3e3,
      FE = 100;
    let XE = null,
      qE = !1,
      gE = {
        ...oE.d
      },
      VE = !1,
      IE = null,
      lE = 0,
      yE = () => {};
    const UE = new Promise((xx => {
      yE = xx
    }));

    function kE() {
      var xx;
      qE || (qE = !0, gE = Object.assign(window.bloxdRenderDebug ??= {
        ...oE.d
      }, {
        faceCull: "0" === (0, vx.p)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (xx = (0, vx.p)("adrenoProbe")) && void 0 !== xx ? xx : ""
      }), Gx("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Mx || "undefined" === typeof window || (Mx = !0, "undefined" !== typeof WebGL2RenderingContext && xE(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && xE(WebGLRenderingContext.prototype, !1)), bE(), (0, vx.d)("renderProbe", (() => {
        OE("console")
      })), mE(), setInterval(iE, wE))
    }

    function ME(xx) {
      var Ex, Hx;
      kE(), XE = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== Ex ? Ex : null;
      const Kx = `, renderer param ${null!==(Hx=(0,vx.p)("renderer"))&&void 0!==Hx?Hx:"none"}, faceCull ${"0"===gE.faceCull?"off (whole parts)":"on"}, adrenoProbe ${gE.adrenoProbe||"none"}`;
      Gx(`${(0,fE.d)(xx)}${null===xx?"":Kx}`)
    }

    function JE() {
      const xx = performance.now(),
        Ex = eE(UE, QE, nE).then((Ex => OE(`${Math.round((performance.now()-xx)/1e3)} s after playable${Ex?"":", no terrain drawn yet"}`)));
      (0, rx.c)(Gx, (async () => {
        await Ex, await IE
      }))
    }
    async function eE(xx, Ex, Hx) {
      const rx = (0, Kx.e)(Hx).then((() => !1));
      return await (0, Kx.e)(Ex), Promise.race([xx.then((() => !0)), rx])
    }

    function mE() {
      requestAnimationFrame((() => {
        lE++, mE()
      }))
    }

    function LE() {
      var xx, Ex, Hx;
      if (VE) return;
      (VE = !0, Gx(`renderer caps ${null!==(xx=gE.caps)&&void 0!==xx?xx:"(not noted)"}; terrain fetch ${null!==(Ex=gE.fetch)&&void 0!==Ex?Ex:"(not noted)"}`), gE.adrenoProbe) && Gx(`adrenoProbe ${gE.adrenoProbe} asked; in force (storage fetch only): ${null!==(Hx=gE.probe)&&void 0!==Hx?Hx:"(not noted)"}`);
      const Kx = jx.M.context;
      if (Kx) {
        for (const xx of function(xx) {
            var Ex;
            const Hx = [],
              Kx = xx.getExtension("WEBGL_debug_renderer_info"),
              rx = Kx ? xx.getParameter(Kx.UNMASKED_VENDOR_WEBGL) : "(masked)",
              vx = Kx ? xx.getParameter(Kx.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Hx.push(`GL ${String(xx.getParameter(xx.VERSION))} | ${String(xx.getParameter(xx.SHADING_LANGUAGE_VERSION))} | ${String(xx.getParameter(xx.VENDOR))} / ${String(xx.getParameter(xx.RENDERER))}`), Hx.push(`GL unmasked ${rx} / ${vx}`);
            const Bx = [
              ["MAX_TEXTURE_SIZE", xx.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", xx.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", xx.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", xx.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", xx.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", xx.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", xx.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in xx && Bx.push(["MAX_UNIFORM_BLOCK_SIZE", xx.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", xx.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", xx.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", xx.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Hx.push(`GL limits ${Bx.map((Ex=>{let[Hx,Kx]=Ex;return`${Hx} ${String(xx.getParameter(Kx))}`})).join(", ")}`);
            const ox = (Ex, Hx) => {
              const Kx = xx.getShaderPrecisionFormat(Ex, xx.HIGH_FLOAT),
                rx = xx.getShaderPrecisionFormat(Ex, xx.HIGH_INT);
              return `${Hx} highp float ${Kx?`${Kx.rangeMin}/${Kx.rangeMax}/${Kx.precision}`:"?"} int ${rx?`${rx.rangeMin}/${rx.rangeMax}/${rx.precision}`:"?"}`
            };
            Hx.push(`GL precision ${ox(xx.VERTEX_SHADER,"VS")}, ${ox(xx.FRAGMENT_SHADER,"FS")}`);
            const fx = xx.getContextAttributes();
            return Hx.push(`GL context ${JSON.stringify(fx)} drawingBuffer ${xx.drawingBufferWidth}x${xx.drawingBufferHeight}${"drawingBufferFormat"in xx?` format 0x${Number(xx.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in xx?` ${String(xx.drawingBufferColorSpace)}`:""}`), Hx.push(`GL extensions ${(null!==(Ex=xx.getSupportedExtensions())&&void 0!==Ex?Ex:[]).join(" ")}`), Hx
          }(Kx)) Gx(xx);
        ! function() {
          if (!jx.M.context) return;
          let xx = 0,
            Ex = 0;
          for (const [Hx, Kx] of jx.T) !Kx.gl.isContextLost() && Kx.gl.isProgram(Hx) && (Ex++, KE(Kx.gl, Hx, Kx), null !== Kx.terrain && xx++);
          Gx(`programs: ${Ex} live of ${jx.T.length} linked, ${xx} packed terrain; CPU page copies ${Math.round(jx.M.shadowBytes/1048576)} MiB (${jx.M.uncopied} over budget)`)
        }()
      }
    }

    function OE(xx) {
      return IE ??= async function(xx) {
        LE(), "webgpu" === XE ? (WE(), "1" === gE.slotCheck && Gx("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), gE.slotCheck = "1", await
          function(xx) {
            if (null !== SE) return Promise.resolve();
            const Ex = [];
            return SE = Ex, new Promise((Hx => {
              setTimeout((() => {
                SE = null, Gx(`WebGPU draw ranges (${xx}): ${Ex.length} terrain draws recorded in a second (first ${kx.h}; bundles replay without new ones)`);
                for (const xx of Ex) Gx(xx);
                Hx()
              }), 1e3)
            }))
          }(xx), await async function() {
            if (await (0, oE.i)(gE, "slotCheck", ["1"], DE, FE), "1" === gE.slotCheck) return void Gx(`slot check: no answer in ${DE} ms (only the storage fetch has one; a later answer logs on its own)`);
            WE()
          }()) : await Ux(xx);
        Gx(`check (${xx}) done: bloxdDebug.save() downloads it all`)
      }(xx).catch((Ex => {
        Gx(`check (${xx}) failed: ${String(Ex)}`)
      })).finally((() => {
        IE = null
      })), IE
    }

    function WE() {
      void 0 !== gE.slotCheck && "1" !== gE.slotCheck && (Gx(gE.slotCheck), delete gE.slotCheck)
    }

    function iE() {
      const xx = xx => lE ? (xx / lE).toFixed(1) : "0",
        Ex = function() {
          const xx = dE;
          return dE = {
            draws: 0,
            faces: 0
          }, xx
        }(),
        Hx = function() {
          const xx = Ox;
          return Ox = {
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
        Kx = function() {
          const xx = Wx;
          return Wx = {
            buffer: 0,
            texture: 0
          }, xx
        }();
      WE(), ("webgpu" === XE ? Ex.draws : Hx.inst.draws + Hx.tex.draws) > 0 && yE();
      const rx = "webgpu" === XE ? [`terrain ${xx(Ex.draws)} draws ${xx(Ex.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((xx => Hx[xx].draws > 0)).map((Ex => `${Ex} ${xx(Hx[Ex].draws)} draws ${xx(Hx[Ex].faces)} faces a frame`));
      Gx(`${lE} frames: ${rx.join(", ")||"no draws"}; uploaded ${Math.round(Kx.buffer/1024)} KiB to buffers, ${Math.round(Kx.texture/1024)} KiB to data textures`), lE = 0
    }
  },
  6989: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => Px,
      D: () => Yx,
      H: () => Bx,
      I: () => Zx,
      J: () => ux,
      M: () => ax,
      Q: () => Ax,
      T: () => dx,
      U: () => vx,
      W: () => Sx,
      X: () => Gx,
      d: () => fx,
      g: () => cx,
      j: () => Tx,
      k: () => Kx,
      m: () => jx,
      o: () => ox,
      s: () => px,
      t: () => hx,
      x: () => rx
    });
    const Kx = {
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
      rx = "_vs2fs_location0";

    function vx(xx) {
      return xx.replace(`\nvec3 ${rx} = vec3(0);\n`, `\nout vec3 ${rx};\n`)
    }
    const Bx = 0,
      ox = 4,
      fx = 6,
      cx = [0, 1, 2, 0, 2, 3],
      Tx = 2048,
      px = 4,
      hx = 256,
      Px = 64,
      Zx = 268435456,
      jx = 65536,
      Yx = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Sx(xx) {
      return null === xx.name ? `#${xx.id}` : `#${xx.id} ${xx.name}`
    }
    const dx = [],
      Gx = new WeakMap,
      ux = new WeakMap,
      ax = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Rx = 1;
    const tx = new WeakMap;

    function Ax(xx) {
      if (null === xx) return 0;
      let Ex = tx.get(xx);
      return void 0 === Ex && (Ex = Rx++, tx.set(xx, Ex)), Ex
    }
  },
  6996: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => vx,
      i: () => Bx,
      m: () => ox
    });
    var Kx = Hx(6999);
    const rx = 20,
      vx = 24,
      Bx = Reflect.apply;

    function ox(xx, Ex, Hx) {
      if (!xx) return;
      const rx = xx[Ex];
      if ("function" === typeof rx) {
        const vx = Hx(rx);
        xx[Ex] = vx, (0, Kx.i)(vx, rx)
      }
    }
  },
  7008: (xx, Ex, Hx) => {
    function Kx(xx) {
      if (null === xx) return "backend: none picked (no renderer build)";
      const Ex = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
      return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${Ex}`
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);