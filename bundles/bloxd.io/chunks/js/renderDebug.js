export const id = 58;
export const ids = [58];
export const modules = {
  5835: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Dx
    });
    var rx = Ox(17),
      Kx = Ox(21),
      hx = Ox(1499),
      cx = Ox(4160);
    const Jx = 3e4,
      tx = 1e3;

    function Sx() {
      return "visible" === document.visibilityState && "inGame" === rx.b.get("gameState") && (0, hx.z)()
    }

    function Dx(xx, Hx) {
      (0, cx.r)() || function(xx, Hx, Ox) {
        let rx = 0;
        const Kx = setInterval((() => {
          Hx() && (rx += tx, rx >= xx && (clearInterval(Kx), Ox()))
        }), tx)
      }(Jx, Sx, (() => {
        Hx().then((() => {
          xx(`saved for the player after ${Jx/1e3} s of play`), (0, cx.F)(), Kx.j.ao("chat", {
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
  5828: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      installRenderDebug: () => oO,
      renderDebugPlayable: () => XO,
      startRenderDebug: () => iO,
      waitForDraw: () => IO
    });
    var rx = Ox(2186),
      Kx = Ox(5835),
      hx = Ox(4160);
    const cx = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Jx(xx) {
      return 7 & xx
    }

    function tx(xx) {
      return xx >>> 11 & 1
    }

    function Sx(xx) {
      return [1 + (xx >>> 18 & 63), 1 + (xx >>> 24 & 63)]
    }

    function Dx(xx, Hx) {
      const [Ox, , rx] = xx, Kx = Jx(rx), hx = function(xx, Hx, Ox) {
        return Hx + (1 === (22 >>> xx & 1) ? 4 - Ox : Ox) & 3
      }(Kx, tx(rx), Hx), cx = Kx >>> 1, [Dx, ox] = Sx(Ox), ix = 1 === hx || 2 === hx ? Dx : 0, Xx = hx >= 2 ? ox : 0, Ix = [63 & Ox, Ox >>> 6 & 63, Ox >>> 12 & 63];
      return Ix[2 === cx ? 0 : 2] += ix, Ix[1 === cx ? 0 : 1] += Xx, Ix[1] += function(xx, Hx, Ox) {
        const rx = Hx >>> 1 !== 1;
        return (rx ? Ox >= 2 : 2 === Hx) ? -(xx >>> 12 & 15) / 16 : rx ? (xx >>> 24 & 15) / 16 : 0
      }(rx, Kx, hx), Ix
    }

    function ox(xx) {
      const Hx = Math.max(...Sx(xx[0]));
      return 1 === Hx ? "1" : Hx <= 4 ? "2-4" : Hx <= 16 ? "5-16" : "17-64"
    }
    const ix = 16;

    function Xx(xx) {
      let Hx = 2166136261;
      for (let Ox = 0; Ox < xx.length; Ox++) Hx = Math.imul(Hx ^ xx[Ox], 16777619);
      return Hx >>> 0
    }

    function Ix(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const rx = Math.max(0, Hx - Ox),
        Kx = Math.min(xx.length, Hx + Ox),
        hx = [];
      for (let cx = rx; cx < Kx; cx++) {
        const Ox = xx[cx].toString(16).padStart(2, "0");
        hx.push(cx === Hx ? `[${Ox}]` : Ox)
      }
      return hx.join(" ")
    }
    const jx = {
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
      Nx = "_vs2fs_location0";
    const Ax = 0,
      fx = 4,
      Tx = 6,
      ax = [0, 1, 2, 0, 2, 3],
      Px = 2048,
      zx = 4,
      Wx = 256,
      Yx = 64,
      Fx = 268435456,
      ux = 65536,
      dx = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Gx(xx) {
      return null === xx.name ? `#${xx.id}` : `#${xx.id} ${xx.name}`
    }
    const bx = [],
      Mx = new WeakMap,
      Qx = new WeakMap,
      mx = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let sx = 1;
    const nx = new WeakMap;

    function lx(xx) {
      if (null === xx) return 0;
      let Hx = nx.get(xx);
      return void 0 === Hx && (Hx = sx++, nx.set(xx, Hx)), Hx
    }
    class ex {
      constructor(xx, Hx) {
        this.print = xx, this.now = Hx, this.shown = 0, this.UJ = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Wo = [], this.dropped = 0
      }
      line(xx) {
        const Hx = this.now();
        if (Hx - this.second >= 1e3 && (this.second = Hx, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.UJ++, void this.store(xx);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${xx} (the last line here: the rest go to bloxdDebug.save())` : xx)
      }
      keep(xx) {
        this.sections++, this.store(xx)
      }
      store(xx) {
        this.Wo.push(`${new Date(Date.now()).toISOString()} ${xx}`), this.Wo.length > 2e4 && (this.Wo.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.UJ} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Wo].join("\n")
      }
    }
    let px = null;

    function Ex() {
      if (null === px) {
        const xx = new ex((xx => {
          (0, hx.j)("render", xx)
        }), (() => performance.now()));
        (0, hx.f)("render", (() => xx.dump())), px = xx
      }
      return px
    }

    function Rx(xx) {
      Ex().line(xx)
    }

    function Ux(xx) {
      Ex().keep(xx)
    }

    function qx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return xx.length <= Hx ? xx : `${xx.slice(0,Hx)}... (${xx.length-Hx} more characters)`
    }

    function Lx(xx, Hx, Ox, rx, Kx, hx) {
      const cx = mx.pendingCheck;
      if (null === cx) return;
      const Jx = "undefined" !== typeof WebGL2RenderingContext && xx instanceof WebGL2RenderingContext,
        tx = {
          gl: xx,
          program: Ox,
          call: rx,
          bN: Kx,
          instances: hx,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (cx.draws.push(tx), Jx) try {
        const rx = function(xx) {
          const Hx = [],
            Ox = new Map,
            rx = Math.min(16, xx.getParameter(jx.MAX_VERTEX_ATTRIBS));
          for (let Kx = 0; Kx < rx; Kx++) {
            if (!xx.getVertexAttrib(Kx, jx.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const rx = xx.getVertexAttrib(Kx, jx.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              hx = xx.getVertexAttribOffset(Kx, jx.VERTEX_ATTRIB_ARRAY_POINTER),
              cx = xx.getVertexAttrib(Kx, jx.VERTEX_ATTRIB_ARRAY_STRIDE),
              Jx = xx.getVertexAttrib(Kx, jx.VERTEX_ATTRIB_ARRAY_SIZE),
              tx = xx.getVertexAttrib(Kx, jx.VERTEX_ATTRIB_ARRAY_TYPE),
              Sx = "VERTEX_ATTRIB_ARRAY_INTEGER" in xx && xx.getVertexAttrib(Kx, jx.VERTEX_ATTRIB_ARRAY_INTEGER),
              Dx = "VERTEX_ATTRIB_ARRAY_DIVISOR" in xx ? xx.getVertexAttrib(Kx, jx.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Ox.set(Kx, {
              buffer: rx,
              offset: hx,
              stride: cx
            }), Hx.push(`@${Kx} buf#${lx(rx)} +${hx} stride ${cx} ${Jx}x0x${tx.toString(16)}${Sx?" int":""} div ${Dx}`)
          }
          return {
            lines: Hx,
            byLocation: Ox
          }
        }(xx);
        if (tx.attributes = rx.lines, "inst" === Ox.terrain) {
          const {
            group: Kx,
            chunk: Jx
          } = function(xx, Hx, Ox) {
            const rx = Hx.get(Tx),
              Kx = xx.getVertexAttrib(Tx, jx.CURRENT_VERTEX_ATTRIB),
              hx = rx ? `+${rx.offset}` : Kx ? Array.from(Kx).slice(0, 3).join(",") : "?";
            let cx = Ox.groups.get(hx);
            return void 0 === cx && (cx = Ox.groups.size, Ox.groups.set(hx, cx)), {
              group: cx,
              chunk: hx
            }
          }(xx, rx.byLocation, cx);
          tx.group = Kx, tx.chunk = Jx;
          for (const xx of [Ax, fx]) {
            var Sx;
            const Hx = null === (Sx = rx.byLocation.get(xx)) || void 0 === Sx ? void 0 : Sx.buffer;
            Hx && tx.pages.push({
              kind: "buf",
              buffer: Hx
            })
          }! function(xx, Hx, Ox, rx, Kx, hx, cx) {
            const Jx = rx.get(Ax),
              tx = cx.parts.get(hx);
            if (void 0 === tx && cx.parts.size >= zx) return;
            const Sx = Math.min(Kx, Yx, Wx - (null !== tx && void 0 !== tx ? tx : 0));
            if (null === Jx || void 0 === Jx || !Jx.buffer || Sx <= 0) return;
            const Dx = Vx(xx, Hx, Ox);
            if (!Dx) return;
            const ox = Jx.stride || 12,
              ix = Cx(xx, Jx.buffer, Jx.offset, (Sx - 1) * ox + 12),
              Xx = new DataView(ix.buffer),
              Ix = function(xx, Hx) {
                const Ox = function(xx) {
                    const Hx = vx.get(xx);
                    if (void 0 !== Hx && (null === Hx || xx.isProgram(Hx))) return Hx;
                    mx.inProbe = !0;
                    let Ox = null;
                    try {
                      Ox = wx(xx, kx, yx, "fed", "the record feed")
                    } finally {
                      mx.inProbe = !1
                    }
                    return vx.set(xx, Ox), Ox
                  }(xx),
                  rx = Ox ? gx(xx, Ox, Hx, (() => {
                    xx.drawArraysInstanced(jx.POINTS, 0, 1, Hx)
                  }), "decode probe input (the record feed)") : null;
                return rx ? new Uint32Array(rx.buffer) : null
              }(xx, Sx);
            Ix || cx.fed.failed++;
            const Nx = gx(xx, Dx, 4 * Sx, (() => {
              xx.drawArraysInstanced(jx.POINTS, 0, 4, Sx)
            }));
            if (!Nx) return;
            cx.parts.set(hx, (null !== tx && void 0 !== tx ? tx : 0) + Sx);
            for (let jx = 0; jx < Sx; jx++) {
              const xx = jx * ox,
                Hx = [Xx.getUint32(xx, !0), Xx.getUint32(xx + 4, !0), Xx.getUint32(xx + 8, !0)],
                Ox = Ix ? [Ix[3 * jx], Ix[3 * jx + 1], Ix[3 * jx + 2]] : Hx;
              Ix && (cx.fed.records++, Ox.some(((xx, Ox) => xx !== Hx[Ox])) && (cx.fed.differing++, cx.fed.first.length < 8 && cx.fed.first.push(`part ${hx} instance ${jx}: fed ${Ox.map(KH).join(" ")} buffer ${Hx.map(KH).join(" ")}`)));
              for (let rx = 0; rx < 4; rx++) {
                const xx = 3 * (4 * jx + rx);
                cx.vertices.push({
                  record: Ox,
                  slot: rx,
                  group: hx,
                  gpu: [Nx[xx], Nx[xx + 1], Nx[xx + 2]]
                })
              }
            }
          }(xx, Hx, Ox, rx.byLocation, hx, Kx, cx)
        } else {
          const rx = xH(xx, Hx, 16),
            hx = xH(xx, Hx, 8);
          for (const xx of [rx, hx]) xx && tx.pages.push({
            kind: "tex",
            texture: xx
          });
          rx && function(xx, Hx, Ox, rx, Kx, hx) {
            if (hx.parts.size >= zx) return;
            const cx = Vx(xx, Hx, Ox);
            if (!cx) return;
            let Jx = 6 * Wx;
            const tx = [];
            for (const [Xx, Ix] of Kx) {
              const xx = Math.min(Ix, Jx, Math.max(6, 6 * Math.floor(Wx / Kx.length)));
              xx > 0 && (tx.push([Xx, xx]), Jx -= xx)
            }
            const Sx = tx.reduce(((xx, Hx) => {
                let [, Ox] = Hx;
                return xx + Ox
              }), 0),
              Dx = gx(xx, cx, Sx, (() => {
                for (const [Hx, Ox] of tx) xx.drawArrays(jx.POINTS, Hx, Ox)
              }));
            if (!Dx) return;
            let ox = 0;
            for (const [Xx, Ix] of tx) {
              const Hx = Math.floor(Xx / 6),
                Ox = Math.floor((Xx + Ix - 1) / 6) - Hx + 1,
                Kx = HH(xx, rx, Px, Hx, Ox);
              for (let xx = Xx; xx < Xx + Ix; xx++, ox++) {
                var ix;
                const Ox = 4 * (Math.floor(xx / 6) - Hx),
                  rx = [Kx[Ox], Kx[Ox + 1], Kx[Ox + 2]];
                hx.parts.set(Kx[Ox + 3], (null !== (ix = hx.parts.get(Kx[Ox + 3])) && void 0 !== ix ? ix : 0) + (xx % 6 === 0 ? 1 : 0)), hx.vertices.push({
                  record: rx,
                  slot: ax[xx % 6],
                  group: Kx[Ox + 3],
                  gpu: [Dx[3 * ox], Dx[3 * ox + 1], Dx[3 * ox + 2]]
                })
              }
            }
          }(xx, Hx, Ox, rx, Kx, cx)
        }
      } catch (Dx) {
        Rx(`decode probe failed on program ${Gx(Ox)}: ${String(Dx)}`)
      }
    }

    function Vx(xx, Hx, Ox) {
      if (void 0 !== Ox.probe) return Ox.probe && Bx(xx, Hx, Ox.probe), Ox.probe;
      Ox.probe = null, mx.inProbe = !0;
      try {
        Ox.probe = function(xx, Hx) {
          return wx(xx, (Ox = Hx.vertex, Ox.replace(`\nvec3 ${Nx} = vec3(0);\n`, `\nout vec3 ${Nx};\n`)), Hx.fragment, Nx, `program ${Gx(Hx)}'s twin`);
          var Ox
        }(xx, Ox)
      } finally {
        mx.inProbe = !1
      }
      return Ox.probe && Bx(xx, Hx, Ox.probe), Ox.probe
    }

    function wx(xx, Hx, Ox, rx, Kx) {
      const hx = [xx.createShader(jx.VERTEX_SHADER), xx.createShader(jx.FRAGMENT_SHADER)],
        cx = xx.createProgram();
      if (!cx || !hx[0] || !hx[1]) return null;
      xx.shaderSource(hx[0], Hx), xx.shaderSource(hx[1], Ox);
      for (const tx of hx) xx.compileShader(tx), xx.attachShader(cx, tx);
      xx.transformFeedbackVaryings(cx, [rx], jx.INTERLEAVED_ATTRIBS), xx.linkProgram(cx);
      for (const tx of hx) xx.deleteShader(tx);
      var Jx;
      return xx.getProgramParameter(cx, jx.LINK_STATUS) ? cx : (Rx(`decode probe: ${Kx} failed to link: ${qx(null!==(Jx=xx.getProgramInfoLog(cx))&&void 0!==Jx?Jx:"",300)}`), xx.deleteProgram(cx), null)
    }

    function Bx(xx, Hx, Ox) {
      const rx = xx.getProgramParameter(Hx, jx.ACTIVE_UNIFORM_BLOCKS);
      for (let Jx = 0; Jx < rx; Jx++) {
        const rx = xx.getActiveUniformBlockName(Hx, Jx),
          Kx = null === rx ? jx.INVALID_INDEX : xx.getUniformBlockIndex(Ox, rx);
        Kx !== jx.INVALID_INDEX && xx.uniformBlockBinding(Ox, Kx, xx.getActiveUniformBlockParameter(Hx, Jx, jx.UNIFORM_BLOCK_BINDING))
      }
      const Kx = xx.getParameter(jx.CURRENT_PROGRAM);
      xx.useProgram(Ox);
      const hx = xx.getProgramParameter(Hx, jx.ACTIVE_UNIFORMS),
        cx = xx.getActiveUniforms(Hx, [...Array(hx).keys()], jx.UNIFORM_BLOCK_INDEX);
      for (let Jx = 0; Jx < hx; Jx++) {
        const rx = xx.getActiveUniform(Hx, Jx);
        if (!rx || -1 !== cx[Jx]) continue;
        const Kx = rx.name.replace(/\[0\]$/, "");
        for (let hx = 0; hx < rx.size; hx++) {
          const cx = rx.size > 1 ? `${Kx}[${hx}]` : rx.name,
            Jx = xx.getUniformLocation(Hx, cx),
            tx = xx.getUniformLocation(Ox, cx);
          Jx && tx && Zx(xx, tx, rx.type, xx.getUniform(Hx, Jx))
        }
      }
      xx.useProgram(Kx)
    }

    function Zx(xx, Hx, Ox, rx) {
      const Kx = ArrayBuffer.isView(rx) ? Array.from(rx) : [Number(rx)];
      switch (Ox) {
        case jx.FLOAT:
          return void xx.uniform1f(Hx, Kx[0]);
        case jx.FLOAT_VEC2:
          return void xx.uniform2fv(Hx, Kx);
        case jx.FLOAT_VEC3:
          return void xx.uniform3fv(Hx, Kx);
        case jx.FLOAT_VEC4:
          return void xx.uniform4fv(Hx, Kx);
        case jx.FLOAT_MAT3:
          return void xx.uniformMatrix3fv(Hx, !1, Kx);
        case jx.FLOAT_MAT4:
          return void xx.uniformMatrix4fv(Hx, !1, Kx);
        case jx.UNSIGNED_INT:
          return void xx.uniform1ui(Hx, Kx[0]);
        case jx.UNSIGNED_INT_VEC2:
          return void xx.uniform2uiv(Hx, Kx);
        case jx.UNSIGNED_INT_VEC3:
          return void xx.uniform3uiv(Hx, Kx);
        case jx.UNSIGNED_INT_VEC4:
          return void xx.uniform4uiv(Hx, Kx);
        case jx.INT_VEC2:
          return void xx.uniform2iv(Hx, Kx);
        case jx.INT_VEC3:
          return void xx.uniform3iv(Hx, Kx);
        case jx.INT_VEC4:
          return void xx.uniform4iv(Hx, Kx);
        default:
          xx.uniform1i(Hx, Kx[0])
      }
    }

    function gx(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const hx = xx.getParameter(jx.CURRENT_PROGRAM),
        cx = xx.getParameter(jx.TRANSFORM_FEEDBACK_BINDING),
        Jx = xx.getParameter(jx.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        tx = xx.getParameter(jx.COPY_READ_BUFFER_BINDING),
        Sx = xx.isEnabled(jx.RASTERIZER_DISCARD),
        Dx = xx.createTransformFeedback(),
        ox = xx.createBuffer();
      mx.inProbe = !0;
      try {
        const hx = xx.getError();
        hx !== jx.NO_ERROR && Rx(`GL error 0x${hx.toString(16)} pending before the decode probe (the renderer's)`), xx.useProgram(Hx), xx.bindTransformFeedback(jx.TRANSFORM_FEEDBACK, Dx), xx.bindBuffer(jx.TRANSFORM_FEEDBACK_BUFFER, ox), xx.bufferData(jx.TRANSFORM_FEEDBACK_BUFFER, 12 * Ox, jx.STREAM_READ), xx.bindBufferBase(jx.TRANSFORM_FEEDBACK_BUFFER, 0, ox), xx.enable(jx.RASTERIZER_DISCARD), xx.beginTransformFeedback(jx.POINTS), rx(), xx.endTransformFeedback(), xx.bindBufferBase(jx.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const cx = xx.getError();
        if (cx !== jx.NO_ERROR) return Rx(`${Kx}: GL error 0x${cx.toString(16)} on the feedback draw`), null;
        const Jx = new Float32Array(3 * Ox);
        return xx.bindBuffer(jx.COPY_READ_BUFFER, ox), xx.getBufferSubData(jx.COPY_READ_BUFFER, 0, Jx), Jx
      } finally {
        Sx || xx.disable(jx.RASTERIZER_DISCARD), xx.bindTransformFeedback(jx.TRANSFORM_FEEDBACK, cx), xx.bindBuffer(jx.TRANSFORM_FEEDBACK_BUFFER, Jx), xx.bindBuffer(jx.COPY_READ_BUFFER, tx), xx.deleteTransformFeedback(Dx), xx.deleteBuffer(ox), xx.useProgram(hx), mx.inProbe = !1
      }
    }

    function Cx(xx, Hx, Ox, rx) {
      const Kx = xx.getParameter(jx.COPY_READ_BUFFER_BINDING),
        hx = new Uint8Array(rx);
      return xx.bindBuffer(jx.COPY_READ_BUFFER, Hx), xx.getBufferSubData(jx.COPY_READ_BUFFER, Ox, hx), xx.bindBuffer(jx.COPY_READ_BUFFER, Kx), hx
    }
    const kx = `#version 300 es\nlayout(location = ${Ax}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      yx = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      vx = new WeakMap;

    function xH(xx, Hx, Ox) {
      const rx = xx.getProgramParameter(Hx, jx.ACTIVE_UNIFORMS),
        Kx = xx.getParameter(jx.ACTIVE_TEXTURE);
      try {
        for (let Kx = 0; Kx < rx; Kx++) {
          const rx = xx.getActiveUniform(Hx, Kx);
          if ((null === rx || void 0 === rx ? void 0 : rx.type) !== jx.UNSIGNED_INT_SAMPLER_2D) continue;
          const hx = xx.getUniformLocation(Hx, rx.name),
            cx = hx ? xx.getUniform(Hx, hx) : -1;
          if (cx < 0) continue;
          xx.activeTexture(jx.TEXTURE0 + cx);
          const Jx = xx.getParameter(jx.TEXTURE_BINDING_2D);
          if (Jx && Qx.get(Jx) === Ox) return Jx
        }
        return null
      } finally {
        xx.activeTexture(Kx)
      }
    }

    function HH(xx, Hx, Ox, rx, Kx) {
      const hx = new Uint32Array(4 * Kx),
        cx = xx.getParameter(jx.READ_FRAMEBUFFER_BINDING),
        Jx = xx.createFramebuffer();
      xx.bindFramebuffer(jx.READ_FRAMEBUFFER, Jx), xx.framebufferTexture2D(jx.READ_FRAMEBUFFER, jx.COLOR_ATTACHMENT0, jx.TEXTURE_2D, Hx, 0);
      try {
        let Hx = 0;
        for (; Hx < Kx;) {
          const cx = rx + Hx,
            Jx = cx % Ox,
            tx = Math.min(Kx - Hx, Ox - Jx);
          xx.readPixels(Jx, Math.floor(cx / Ox), tx, 1, jx.RGBA_INTEGER, jx.UNSIGNED_INT, hx.subarray(4 * Hx, 4 * (Hx + tx))), Hx += tx
        }
      } finally {
        xx.bindFramebuffer(jx.READ_FRAMEBUFFER, cx), xx.deleteFramebuffer(Jx)
      }
      return hx
    }

    function OH(xx, Hx, Ox) {
      let rx = 0,
        Kx = 0;
      for (let tx = 0; tx < Hx.bytes.length; tx += ux) {
        rx++;
        const xx = Math.min(tx + ux, Hx.bytes.length);
        Xx(Hx.bytes.subarray(tx, xx)) !== Xx(Ox.subarray(tx, xx)) && Kx++
      }
      const hx = `${xx} ${Hx.bytes.length} B cpu ${Xx(Hx.bytes).toString(16)} gpu ${Xx(Ox).toString(16)}, ${Kx}/${rx} blocks differ${Hx.missed?`, ${Hx.missed} GPU-side writes uncopied`:""}`;
      if (0 === Kx) return hx;
      const {
        count: cx,
        offsets: Jx
      } = function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const rx = Math.min(xx.length, Hx.length);
        let Kx = Math.abs(xx.length - Hx.length);
        const hx = [];
        for (let cx = 0; cx < rx; cx++) xx[cx] !== Hx[cx] && (Kx++, hx.length < Ox && hx.push(cx));
        return {
          count: Kx,
          offsets: hx
        }
      }(Hx.bytes, Ox);
      return Ux([`${hx}: ${cx} bytes differ`, ...Jx.map((xx => `  +${xx}: cpu ${Ix(Hx.bytes,xx)} | gpu ${Ix(Ox,xx)}`))].join("\n")), `${hx}: ${cx} bytes differ, first at ${Jx.join(", ")} (context in the saved file)`
    }

    function rH(xx) {
      if (0 === xx.vertices.length) return void Rx(`decode probe (${xx.reason}): no terrain draw probed (${xx.draws.length} seen)`);
      const Hx = function(xx) {
          const Hx = new Map;
          for (const rx of xx) {
            const xx = Hx.get(rx.group);
            xx ? xx.push(rx) : Hx.set(rx.group, [rx])
          }
          const Ox = {
            vertices: xx.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [rx, Kx] of Hx) {
            const xx = new Map,
              Hx = Kx.map((Hx => {
                const Ox = Dx(Hx.record, Hx.slot),
                  rx = [Hx.gpu[0] - Ox[0], Hx.gpu[1] - Ox[1], Hx.gpu[2] - Ox[2]],
                  Kx = rx.map((xx => Math.round(64 * xx))).join(","),
                  hx = xx.get(Kx);
                return hx ? hx.count++ : xx.set(Kx, {
                  count: 1,
                  offset: rx
                }), Ox
              }));
            let hx = [0, 0, 0],
              cx = 0;
            for (const Ox of xx.values()) Ox.count > cx && (cx = Ox.count, hx = Ox.offset);
            Ox.translations.set(rx, hx), Kx.forEach(((xx, rx) => {
              var Kx;
              const cx = [Hx[rx][0] + hx[0], Hx[rx][1] + hx[1], Hx[rx][2] + hx[2]];
              if (cx.every(((Hx, Ox) => {
                  return rx = xx.gpu[Ox], Kx = Hx, Math.abs(rx - Kx) <= Math.max(.001, 1e-6 * Math.abs(Kx));
                  var rx, Kx
                }))) return;
              Ox.mismatches++, Ox.byDirection[Jx(xx.record[2])]++, Ox.byDiagonal[tx(xx.record[2])]++;
              const Sx = ox(xx.record);
              Ox.byBand[Sx] = (null !== (Kx = Ox.byBand[Sx]) && void 0 !== Kx ? Kx : 0) + 1, Ox.first.length < ix && Ox.first.push({
                ...xx,
                expected: cx
              })
            }))
          }
          return Ox
        }(xx.vertices),
        Ox = Hx.byDirection.map(((xx, Hx) => xx ? `${cx[Hx]} ${xx}` : "")).filter(Boolean).join(" "),
        rx = Object.entries(Hx.byBand).map((xx => {
          let [Hx, Ox] = xx;
          return `${Hx}: ${Ox}`
        })).join(" ");
      if (Rx(`decode probe (${xx.reason}): ${Hx.mismatches}/${Hx.vertices} vertices differ from the CPU decode over ${xx.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Hx.mismatches ? ` by direction [${Ox}] diagonal [0: ${Hx.byDiagonal[0]} 1: ${Hx.byDiagonal[1]}] extent [${rx}]` : "")), xx.fed.records > 0 || xx.fed.failed > 0) {
        Rx(`decode probe input: ${xx.fed.differing}/${xx.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (xx.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (xx.fed.failed ? `; the feed failed on ${xx.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Hx of xx.fed.first) Rx(`  ${Hx}`)
      }
      for (const Kx of Hx.first) {
        const [xx, Hx, Ox] = Kx.record;
        Rx(`  mismatch part ${Kx.group} r0 ${xx.toString(16)} r1 ${Hx.toString(16)} r2 ${Ox.toString(16)} slot ${Kx.slot} (${cx[Jx(Ox)]}): expected ${Kx.expected.map(hH).join(",")} gpu ${Kx.gpu.map(hH).join(",")}`)
      }
      Ux(`decode probe translations: ${[...Hx.translations].map((xx=>{let[Hx,Ox]=xx;return`${Hx}: ${Ox.map(hH).join(",")}`})).join("; ")}`)
    }

    function KH(xx) {
      return xx.toString(16)
    }

    function hH(xx) {
      return Number.isInteger(xx) ? String(xx) : xx.toFixed(3)
    }

    function cH(xx) {
      return null !== mx.pendingCheck ? Promise.resolve() : new Promise((Hx => {
        let Ox = !1;
        const rx = {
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
        mx.pendingCheck = rx;
        const Kx = () => {
            mx.pendingCheck = null;
            try {
              ! function(xx) {
                Rx(`draw ranges (${xx.reason}): ${xx.terrainDraws} terrain draws in the frame, the first ${xx.draws.length} here`);
                for (const Hx of xx.draws) {
                  const xx = Hx.bN.slice(0, 8).map((xx => {
                      let [Hx, Ox] = xx;
                      return `${Hx}+${Ox}`
                    })).join(" "),
                    Ox = Hx.bN.length > 8 ? ` (+${Hx.bN.length-8} ranges)` : "";
                  Rx(`  ${Gx(Hx.program)} ${Hx.program.terrain} ${Hx.call} ${xx}${Ox} x${Hx.instances}${Hx.group>=0?` part ${Hx.group} chunk ${Hx.chunk}`:""} | ${Hx.attributes.join(" | ")}`)
                }
              }(rx), rH(rx);
              rx.draws.some((xx => "undefined" !== typeof WebGL2RenderingContext && xx.gl instanceof WebGL2RenderingContext)) || 0 === rx.draws.length ? function(xx) {
                const Hx = [],
                  Ox = new Map;
                for (const rx of xx)
                  if ("undefined" !== typeof WebGL2RenderingContext && rx.gl instanceof WebGL2RenderingContext)
                    for (const xx of rx.pages) Ox.set("buf" === xx.kind ? xx.buffer : xx.texture, {
                      page: xx,
                      gl: rx.gl
                    });
                for (const [rx, {
                    page: Kx,
                    gl: hx
                  }] of Ox) {
                  const xx = Mx.get(rx);
                  if (!xx) {
                    Hx.push(`${Kx.kind}#${lx(rx)}: no CPU copy (${mx.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Kx.kind) {
                    Hx.push(OH(`buf#${xx.id}`, xx, Cx(hx, Kx.buffer, 0, xx.bytes.length)));
                    continue
                  }
                  const Ox = HH(hx, Kx.texture, xx.width, 0, xx.width * xx.height),
                    cx = 16 === xx.texelBytes ? new Uint8Array(Ox.buffer) : new Uint8Array(new Uint16Array(Ox).buffer);
                  Hx.push(OH(`tex#${xx.id} (${16===xx.texelBytes?"records":"light"})`, xx, cx))
                }
                for (const rx of Hx) Rx(`page readback ${rx}`)
              }(rx.draws) : Rx("page readback: none on WebGL1 (no buffer readback)")
            } catch (xx) {
              Rx(`check failed: ${String(xx)}`)
            }
            Hx()
          },
          hx = () => {
            if (rx.draws.length > 0 && !Ox) return Ox = !0, void setTimeout(Kx, 0);
            Ox || requestAnimationFrame(hx)
          };
        requestAnimationFrame(hx), setTimeout((() => {
          Ox || (Ox = !0, Kx())
        }), 5e3)
      }))
    }
    var JH = Ox(5844);
    const tH = 20,
      SH = 24,
      DH = Reflect.apply;

    function oH(xx, Hx, Ox) {
      if (!xx) return;
      const rx = xx[Hx];
      if ("function" === typeof rx) {
        const Kx = Ox(rx);
        xx[Hx] = Kx, (0, JH.u)(Kx, rx)
      }
    }
    let iH = !1;
    const XH = new WeakMap,
      IH = new WeakMap,
      jH = new WeakMap,
      NH = {
        gl: 0,
        lost: 0
      };
    let AH = {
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
      fH = {
        buffer: 0,
        texture: 0
      },
      TH = 0;

    function aH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (xx instanceof ArrayBuffer) return new Uint8Array(xx, Hx, Ox || void 0);
      if (!ArrayBuffer.isView(xx)) return null;
      const rx = "BYTES_PER_ELEMENT" in xx ? xx.BYTES_PER_ELEMENT : 1,
        Kx = xx.byteOffset + Hx * rx,
        hx = Ox ? Ox * rx : xx.byteLength - Hx * rx;
      return new Uint8Array(xx.buffer, Kx, Math.max(0, hx))
    }

    function PH(xx, Hx) {
      const Ox = function(xx) {
        switch (xx) {
          case jx.ARRAY_BUFFER:
            return jx.ARRAY_BUFFER_BINDING;
          case jx.ELEMENT_ARRAY_BUFFER:
            return jx.ELEMENT_ARRAY_BUFFER_BINDING;
          case jx.COPY_READ_BUFFER:
            return jx.COPY_READ_BUFFER_BINDING;
          case jx.COPY_WRITE_BUFFER:
            return jx.COPY_WRITE_BUFFER_BINDING;
          case jx.UNIFORM_BUFFER:
            return jx.UNIFORM_BUFFER_BINDING;
          case jx.PIXEL_UNPACK_BUFFER:
            return jx.PIXEL_UNPACK_BUFFER_BINDING;
          case jx.TRANSFORM_FEEDBACK_BUFFER:
            return jx.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Hx);
      return Ox ? xx.getParameter(Ox) : null
    }

    function zH(xx) {
      const Hx = Mx.get(xx);
      Hx && (mx.shadowBytes -= Hx.bytes.length, Mx.delete(xx))
    }

    function WH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      zH(xx), mx.shadowBytes + Hx > Fx ? mx.uncopied++ : (mx.shadowBytes += Hx, Mx.set(xx, {
        id: lx(xx),
        bytes: new Uint8Array(Hx),
        width: Ox,
        height: rx,
        texelBytes: Kx,
        missed: 0
      }))
    }

    function YH(xx, Hx) {
      for (const Ox of ["deleteBuffer", "deleteTexture"]) oH(xx, Ox, (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return Ox[0] && zH(Ox[0]), DH(xx, this, Ox)
      }));
      oH(xx, "shaderSource", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return Ox[0] && "string" === typeof Ox[1] && XH.set(Ox[0], Ox[1]), DH(xx, this, Ox)
      })), oH(xx, "attachShader", (xx => function() {
        for (var Hx, Ox = arguments.length, rx = new Array(Ox), Kx = 0; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
        const hx = rx[0],
          cx = null !== (Hx = IH.get(hx)) && void 0 !== Hx ? Hx : [];
        return cx.push(rx[1]), IH.set(hx, cx), DH(xx, this, rx)
      })), oH(xx, "linkProgram", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = DH(xx, this, Ox);
        return mx.inProbe || function(xx, Hx) {
          var Ox, rx, Kx;
          "undefined" !== typeof HTMLCanvasElement && xx.canvas instanceof HTMLCanvasElement && function(xx) {
            if (MH.has(xx)) return;
            MH.add(xx);
            for (const Hx of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) xx.addEventListener(Hx, (xx => {
              NH.lost < tH && (NH.lost++, Rx(`${Hx}${"statusMessage"in xx?`: ${String(xx.statusMessage)}`:""}`))
            }))
          }(xx.canvas);
          mx.context ??= xx;
          const hx = null !== (Ox = IH.get(Hx)) && void 0 !== Ox ? Ox : [];
          let cx = "",
            Jx = "";
          for (const Dx of hx) {
            var tx;
            const xx = null !== (tx = XH.get(Dx)) && void 0 !== tx ? tx : "";
            /\bgl_Position\b/.test(xx) ? cx = xx : Jx = xx
          }
          const Sx = {
            id: lx(Hx),
            name: null !== (rx = null === (Kx = dx.exec(cx)) || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== rx ? rx : null,
            gl: xx,
            vertex: cx,
            fragment: Jx,
            terrain: uH(cx),
            checked: !1,
            firstDraw: !1
          };
          if (jH.set(Hx, Sx), bx.push([Hx, Sx]), null !== Sx.terrain) {
            const Hx = hx.map((Hx => {
              var Ox;
              return null !== (Ox = xx.getShaderInfoLog(Hx)) && void 0 !== Ox ? Ox : ""
            })).filter((xx => "" !== xx.trim()));
            Hx.length > 0 && Ux(`program ${Gx(Sx)} (${Sx.terrain}) shader logs:\n${qx(Hx.join("\n"))}`)
          }
        }(this, Ox[0]), Kx
      })), oH(xx, "bufferData", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = DH(xx, this, Ox);
        if (!mx.inProbe) {
          const xx = PH(this, Ox[0]);
          if (xx) {
            var hx, cx, Jx;
            const Hx = "number" === typeof Ox[1] ? null : aH(Ox[1], null !== (hx = Ox[3]) && void 0 !== hx ? hx : 0, null !== (cx = Ox[4]) && void 0 !== cx ? cx : 0);
            var tx;
            if (WH(xx, "number" === typeof Ox[1] ? Ox[1] : null !== (Jx = null === Hx || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Jx ? Jx : 0), Hx) null === (tx = Mx.get(xx)) || void 0 === tx || tx.bytes.set(Hx)
          }
        }
        return Kx
      })), oH(xx, "bufferSubData", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = DH(xx, this, Ox);
        if (!mx.inProbe) {
          var hx, cx;
          const xx = PH(this, Ox[0]),
            Hx = xx ? Mx.get(xx) : void 0,
            rx = aH(Ox[2], null !== (hx = Ox[3]) && void 0 !== hx ? hx : 0, null !== (cx = Ox[4]) && void 0 !== cx ? cx : 0);
          if (Hx && rx) {
            const xx = Ox[1];
            Hx.bytes.set(rx.subarray(0, Math.max(0, Hx.bytes.length - xx)), xx), FH("buffer", Hx, xx, rx.length)
          }
        }
        return Kx
      })), Hx && (oH(xx, "copyBufferSubData", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = DH(xx, this, Ox);
        if (!mx.inProbe) {
          const [xx, Hx, rx, Kx, hx] = Ox, cx = PH(this, xx), Jx = PH(this, Hx), tx = cx ? Mx.get(cx) : void 0, Sx = Jx ? Mx.get(Jx) : void 0;
          Sx && (tx ? Sx.bytes.set(tx.bytes.slice(rx, rx + hx), Kx) : Sx.missed++)
        }
        return Kx
      })), oH(xx, "texStorage2D", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = DH(xx, this, Ox),
          [, , hx, cx, Jx] = Ox;
        if (!mx.inProbe && (hx === jx.RGBA32UI || hx === jx.RGBA16UI)) {
          const xx = this.getParameter(jx.TEXTURE_BINDING_2D),
            Hx = hx === jx.RGBA32UI ? 16 : 8;
          xx && (Qx.set(xx, Hx), WH(xx, cx * Jx * Hx, cx, Jx, Hx))
        }
        return Kx
      })), oH(xx, "texSubImage2D", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = DH(xx, this, Ox);
        return !mx.inProbe && Ox.length >= 9 && Ox[0] === jx.TEXTURE_2D && 0 === Ox[1] && function(xx, Hx) {
          var Ox;
          const rx = xx.getParameter(jx.TEXTURE_BINDING_2D),
            Kx = rx ? Mx.get(rx) : void 0;
          if (!Kx) return;
          const [, , hx, cx, Jx, tx] = Hx;
          let Sx = aH(Hx[8], null !== (Ox = Hx[9]) && void 0 !== Ox ? Ox : 0);
          if (null === Sx && "number" === typeof Hx[8]) {
            const Ox = PH(xx, jx.PIXEL_UNPACK_BUFFER),
              rx = Ox ? Mx.get(Ox) : void 0;
            Sx = rx ? rx.bytes.subarray(Hx[8]) : null
          }
          if (null === Sx) return void Kx.missed++;
          const Dx = xx.getParameter(jx.UNPACK_ROW_LENGTH) || Jx,
            ox = xx.getParameter(jx.UNPACK_SKIP_ROWS),
            ix = xx.getParameter(jx.UNPACK_SKIP_PIXELS),
            Xx = Kx.texelBytes;
          for (let Ix = 0; Ix < tx; Ix++) {
            const xx = ((ox + Ix) * Dx + ix) * Xx,
              Hx = ((cx + Ix) * Kx.width + hx) * Xx;
            Kx.bytes.set(Sx.subarray(xx, xx + Jx * Xx), Hx)
          }
          FH("texture", Kx, (cx * Kx.width + hx) * Xx, Jx * tx * Xx)
        }(this, Ox), Kx
      })), oH(xx, "copyTexSubImage2D", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = Ox[0] === jx.TEXTURE_2D ? this.getParameter(jx.TEXTURE_BINDING_2D) : null,
          hx = Kx ? Mx.get(Kx) : void 0;
        return hx && hx.missed++, DH(xx, this, Ox)
      })));
      for (const Ox of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) oH(xx, Ox, (xx => function() {
        for (var Hx = arguments.length, rx = new Array(Hx), Kx = 0; Kx < Hx; Kx++) rx[Kx] = arguments[Kx];
        const hx = DH(xx, this, rx);
        return mx.inProbe || GH(this, Ox, rx), hx
      }));
      oH(xx, "getExtension", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        const Kx = DH(xx, this, Ox);
        return Kx && "object" === typeof Kx && function(xx, Hx, Ox) {
          const rx = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Hx in rx) || Ox.bloxdRenderDebug) return;
          Ox.bloxdRenderDebug = !0;
          for (const Kx of rx[Hx]) {
            const Hx = Ox[Kx];
            "function" === typeof Hx && (Ox[Kx] = function() {
              for (var rx = arguments.length, hx = new Array(rx), cx = 0; cx < rx; cx++) hx[cx] = arguments[cx];
              const Jx = DH(Hx, Ox, hx);
              return mx.inProbe || GH(xx, Kx, hx), Jx
            })
          }
        }(this, Ox[0], Kx), Kx
      }))
    }

    function FH(xx, Hx, Ox, rx) {
      fH[xx] += rx, TH < 32 && Hx.bytes.length >= 1 << 20 && (TH++, Ux(`upload ${xx} #${Hx.id} +${Ox} ${rx} B`))
    }

    function uH(xx) {
      if (!xx.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(xx) || /in uvec3 _p2vs_location0\b/.test(xx) ? "inst" : "tex"
    }

    function dH(xx, Hx, Ox) {
      var rx;
      if (Ox.checked) return;
      Ox.checked = !0;
      const Kx = xx.getProgramParameter(Hx, jx.LINK_STATUS),
        hx = (null !== (rx = xx.getProgramInfoLog(Hx)) && void 0 !== rx ? rx : "").trim();
      var cx;
      null === Ox.terrain && Kx || (Rx(`program ${Gx(Ox)} ${null!==(cx=Ox.terrain)&&void 0!==cx?cx:"other"} link ${Kx?"ok":"FAILED"}${hx?`: ${qx(hx,300)}`:""}`), hx && Ux(`program ${Gx(Ox)} link log:\n${qx(hx)}`))
    }

    function GH(xx, Hx, Ox) {
      var rx;
      const Kx = xx.getParameter(jx.CURRENT_PROGRAM),
        hx = Kx ? jH.get(Kx) : void 0;
      if (!Kx || !hx) return;
      const cx = null !== (rx = hx.terrain) && void 0 !== rx ? rx : "other",
        {
          bN: Jx,
          instances: tx
        } = function(xx, Hx) {
          switch (xx) {
            case "drawArrays":
              return {
                bN: [
                  [Hx[1], Hx[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                bN: [
                  [Hx[1], Hx[2]]
                ], instances: Hx[3]
              };
            case "drawElements":
              return {
                bN: [
                  [0, Hx[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                bN: [
                  [0, Hx[1]]
                ], instances: Hx[4]
              };
            case "multiDrawArraysWEBGL": {
              const xx = Hx[1],
                Ox = Hx[3],
                rx = Hx[2],
                Kx = Hx[4],
                hx = [];
              for (let cx = 0; cx < Hx[5]; cx++) hx.push([xx[rx + cx], Ox[Kx + cx]]);
              return {
                bN: hx,
                instances: 1
              }
            }
            default:
              return {
                bN: [], instances: 0
              }
          }
        }(Hx, Ox),
        Sx = "inst" === hx.terrain ? tx : Jx.reduce(((xx, Hx) => {
          let [, Ox] = Hx;
          return xx + Ox
        }), 0) / 6;
      if (AH[cx].draws++, AH[cx].faces += Sx, null === hx.terrain) return;
      if (mx.context = xx, !hx.firstDraw) {
        hx.firstDraw = !0, dH(xx, Kx, hx), bH || (bH = !0, Rx(function(xx) {
          var Hx;
          const Ox = xx.getParameter(jx.DEPTH_FUNC),
            rx = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Kx = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in xx && xx.getParameter(jx.DRAW_FRAMEBUFFER_BINDING)) {
            const Hx = xx;
            Kx = Hx.getFramebufferAttachmentParameter(jx.DRAW_FRAMEBUFFER, jx.DEPTH_ATTACHMENT, jx.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Hx.getFramebufferAttachmentParameter(jx.DRAW_FRAMEBUFFER,jx.DEPTH_ATTACHMENT,jx.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Hx.getFramebufferAttachmentParameter(jx.DRAW_FRAMEBUFFER,jx.DEPTH_ATTACHMENT,jx.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const hx = xx.getParameter(jx.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Hx=rx[Ox])&&void 0!==Hx?Hx:`0x${Ox.toString(16)}`} clear ${hx}${516===Ox||518===Ox?" (reverse-Z)":""}, samples ${String(xx.getParameter(jx.SAMPLES))}, ${Kx}`
        }(xx)));
        const Ox = xx.getError();
        Ox !== jx.NO_ERROR && NH.gl < tH && (NH.gl++, Rx(`GL error 0x${Ox.toString(16)} after program ${Gx(hx)}'s first terrain draw (${Hx})`))
      }
      const Dx = mx.pendingCheck;
      null !== Dx && (Dx.terrainDraws++, Dx.draws.length < SH && Lx(xx, Kx, hx, Hx, Jx, tx))
    }
    let bH = !1;
    const MH = new WeakSet;
    var QH = Ox(5605),
      mH = Ox(5846);
    const sH = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let nH = !1;
    const lH = new WeakSet,
      eH = new WeakMap,
      pH = new WeakMap,
      EH = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let RH = 0,
      UH = !1,
      qH = null,
      LH = {
        draws: 0,
        faces: 0
      };

    function VH(xx) {
      const Hx = globalThis[xx];
      return null === Hx || void 0 === Hx ? void 0 : Hx.prototype
    }

    function wH(xx) {
      return xx && "function" === typeof xx[Symbol.iterator] ? [...xx].sort().join(" ") : ""
    }

    function BH(xx, Hx) {
      const Ox = null !== xx && void 0 !== xx ? xx : {},
        rx = null !== Hx && void 0 !== Hx ? Hx : Object.keys(Object.getPrototypeOf(Ox)).concat(Object.keys(Ox));
      return [...new Set(rx)].filter((xx => "number" === typeof Ox[xx])).map((xx => `${xx} ${String(Ox[xx])}`)).join(", ")
    }

    function ZH(xx, Hx) {
      var Ox;
      const rx = null !== (Ox = Hx.vertex) && void 0 !== Ox ? Ox : {};
      if (rx.module && lH.has(rx.module)) {
        var Kx;
        const Ox = String(null !== (Kx = rx.entryPoint) && void 0 !== Kx ? Kx : "");
        if (Ox.startsWith("vs_packed") && eH.set(xx, Ox), !UH) {
          var hx, cx, Jx, tx, Sx;
          UH = !0;
          const xx = null !== (hx = Hx.depthStencil) && void 0 !== hx ? hx : {},
            rx = null !== (cx = Hx.multisample) && void 0 !== cx ? cx : {},
            Kx = String(null !== (Jx = xx.depthCompare) && void 0 !== Jx ? Jx : "");
          Rx(`WebGPU terrain pipeline ${Ox}: depth ${String(null!==(tx=xx.format)&&void 0!==tx?tx:"none")} ${Kx}${Kx.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Sx=rx.count)&&void 0!==Sx?Sx:1)}`)
        }
      }
    }

    function gH(xx) {
      oH(xx, "setPipeline", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return pH.set(this, Ox[0]), DH(xx, this, Ox)
      }));
      for (const Hx of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"]) oH(xx, Hx, (xx => function() {
        const Ox = pH.get(this),
          rx = Ox ? eH.get(Ox) : void 0;
        for (var Kx = arguments.length, hx = new Array(Kx), cx = 0; cx < Kx; cx++) hx[cx] = arguments[cx];
        return void 0 !== rx && CH(Hx, rx, hx), DH(xx, this, hx)
      }))
    }

    function CH(xx, Hx, Ox) {
      var rx;
      (LH.draws++, "draw" === xx || "drawIndexed" === xx) && (LH.faces += Ox[0] * (null !== (rx = Ox[1]) && void 0 !== rx ? rx : 1) / 6);
      if (null !== qH && qH.length < SH) {
        const rx = ("draw" === xx ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === xx ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Hx, rx) => {
          const Kx = xx.endsWith("Indirect") ? Ox[1] : Ox[rx];
          return `${Hx} ${String(null!==Kx&&void 0!==Kx?Kx:"instances"===Hx?1:0)}`
        }));
        qH.push(`  ${Hx} ${xx} ${rx.join(" ")}`)
      }
    }

    function kH() {
      if (nH || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      nH = !0, oH(VH("GPU"), "requestAdapter", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return DH(xx, this, Ox).then((xx => {
          var Hx;
          xx ? function(xx) {
            var Hx;
            const Ox = null !== (Hx = xx.info) && void 0 !== Hx ? Hx : {};
            Rx(`WebGPU adapter ${["vendor","architecture","device","description"].map((xx=>{var Hx;return`${xx} "${String(null!==(Hx=Ox[xx])&&void 0!==Hx?Hx:"")}"`})).join(" ")}${xx.isFallbackAdapter?" (fallback)":""}`), Rx(`WebGPU adapter features ${wH(xx.features)}`), Rx(`WebGPU adapter limits ${BH(xx.limits,sH)}`), Ux(`WebGPU adapter all limits ${BH(xx.limits,null)}`)
          }(xx) : Rx(`WebGPU requestAdapter(${JSON.stringify(null!==(Hx=Ox[0])&&void 0!==Hx?Hx:{})}) gave none`);
          return xx
        }))
      })), oH(VH("GPUAdapter"), "requestDevice", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return DH(xx, this, Ox).then((xx => (function(xx) {
          Rx(`WebGPU device features ${wH(xx.features)}`), Rx(`WebGPU device limits ${BH(xx.limits,sH)}`), xx.addEventListener("uncapturederror", (xx => {
            if (EH.uncaptured < tH) {
              var Hx, Ox, rx;
              EH.uncaptured++;
              const Kx = xx.error;
              Rx(`WebGPU uncaptured ${null!==(Hx=null===Kx||void 0===Kx||null===(Ox=Kx.constructor)||void 0===Ox?void 0:Ox.name)&&void 0!==Hx?Hx:"error"}: ${qx(String(null!==(rx=null===Kx||void 0===Kx?void 0:Kx.message)&&void 0!==rx?rx:""),600)}`)
            }
          }));
          const Hx = xx.lost;
          null === Hx || void 0 === Hx || Hx.then((xx => {
            var Hx;
            Rx(`WebGPU device lost (${String(xx.reason)}): ${qx(String(null!==(Hx=xx.message)&&void 0!==Hx?Hx:""),600)}`)
          }))
        }(xx), xx)), (xx => {
          throw Rx(`WebGPU requestDevice failed: ${String(xx)}`), xx
        }))
      }));
      const xx = VH("GPUDevice");
      oH(xx, "createShaderModule", (xx => function() {
        for (var Hx, Ox, rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
        const cx = DH(xx, this, Kx);
        return function(xx, Hx) {
          const Ox = Hx.includes("decodeQuad");
          Ox && lH.add(xx);
          const rx = xx.getCompilationInfo;
          null === rx || void 0 === rx || rx.call(xx).then((xx => {
            if (0 === xx.messages.length && !Ox) return;
            const Hx = {};
            for (const Ox of xx.messages) {
              var rx;
              Hx[String(Ox.type)] = (null !== (rx = Hx[String(Ox.type)]) && void 0 !== rx ? rx : 0) + 1
            }
            const Kx = xx.messages.map((xx => `${String(xx.type)} ${String(xx.lineNum)}:${String(xx.linePos)} ${String(xx.message)}`)).join("\n");
            EH.compile < tH && (EH.compile++, Rx(`WebGPU ${Ox?"terrain ":""}shader module compiled: ${JSON.stringify(Hx)}${Kx?` first: ${qx(Kx.split("\n")[0],300)}`:""}`)), Kx && Ux(`WebGPU shader module messages:\n${qx(Kx)}`)
          }))
        }(cx, String(null !== (Hx = (null !== (Ox = Kx[0]) && void 0 !== Ox ? Ox : {}).code) && void 0 !== Hx ? Hx : "")), cx
      })), oH(xx, "createRenderPipeline", (xx => function() {
        for (var Hx, Ox = arguments.length, rx = new Array(Ox), Kx = 0; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
        const hx = DH(xx, this, rx);
        return ZH(hx, null !== (Hx = rx[0]) && void 0 !== Hx ? Hx : {}), hx
      })), oH(xx, "createRenderPipelineAsync", (xx => function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return DH(xx, this, Ox).then((xx => {
          var Hx;
          return ZH(xx, null !== (Hx = Ox[0]) && void 0 !== Hx ? Hx : {}), xx
        }), (xx => {
          var Hx;
          throw function(xx, Hx) {
            var Ox, rx, Kx;
            if (EH.rejected >= tH) return;
            EH.rejected++;
            const {
              reason: hx,
              message: cx
            } = null !== Hx && void 0 !== Hx ? Hx : {}, Jx = String(null !== (Ox = (null !== (rx = xx.vertex) && void 0 !== rx ? rx : {}).entryPoint) && void 0 !== Ox ? Ox : "");
            Rx(`WebGPU pipeline "${String(null!==(Kx=xx.label)&&void 0!==Kx?Kx:"")}" ${Jx} rejected (${String(null!==hx&&void 0!==hx?hx:"no reason")}): ${qx(String(null!==cx&&void 0!==cx?cx:Hx),600)}`)
          }(null !== (Hx = Ox[0]) && void 0 !== Hx ? Hx : {}, xx), xx
        }))
      })), oH(VH("GPUCanvasContext"), "configure", (xx => function() {
        for (var Hx, Ox = arguments.length, rx = new Array(Ox), Kx = 0; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
        const hx = null !== (Hx = rx[0]) && void 0 !== Hx ? Hx : {};
        var cx, Jx;
        RH++ < 3 && Rx(`WebGPU canvas ${String(hx.format)} ${String(null!==(cx=hx.colorSpace)&&void 0!==cx?cx:"srgb")} alpha ${String(null!==(Jx=hx.alphaMode)&&void 0!==Jx?Jx:"opaque")}`);
        return DH(xx, this, rx)
      })), gH(VH("GPURenderPassEncoder")), gH(VH("GPURenderBundleEncoder"))
    }
    const yH = 1e4,
      vH = 6e4,
      xO = 5e3,
      HO = 3e3,
      OO = 100;
    let rO = null,
      KO = !1,
      hO = {
        ...QH.c
      },
      cO = !1,
      JO = null,
      tO = 0,
      SO = () => {};
    const DO = new Promise((xx => {
      SO = xx
    }));

    function oO() {
      var xx;
      KO || (KO = !0, hO = Object.assign(window.bloxdRenderDebug ??= {
        ...QH.c
      }, {
        faceCull: "0" === (0, hx.l)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (xx = (0, hx.l)("adrenoProbe")) && void 0 !== xx ? xx : ""
      }), Rx("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), iH || "undefined" === typeof window || (iH = !0, "undefined" !== typeof WebGL2RenderingContext && YH(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && YH(WebGLRenderingContext.prototype, !1)), kH(), (0, hx.d)("renderProbe", (() => {
        AO("console")
      })), jO(), setInterval(TO, xO))
    }

    function iO(xx) {
      var Hx, Ox;
      oO(), rO = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.backend) && void 0 !== Hx ? Hx : null;
      const rx = `, renderer param ${null!==(Ox=(0,hx.l)("renderer"))&&void 0!==Ox?Ox:"none"}, faceCull ${"0"===hO.faceCull?"off (whole parts)":"on"}, adrenoProbe ${hO.adrenoProbe||"none"}`;
      Rx(`${(0,mH.d)(xx)}${null===xx?"":rx}`)
    }

    function XO() {
      const xx = performance.now(),
        Hx = IO(DO, yH, vH).then((Hx => AO(`${Math.round((performance.now()-xx)/1e3)} s after playable${Hx?"":", no terrain drawn yet"}`)));
      (0, Kx.b)(Rx, (async () => {
        await Hx, await JO
      }))
    }
    async function IO(xx, Hx, Ox) {
      const Kx = (0, rx.d)(Ox).then((() => !1));
      return await (0, rx.d)(Hx), Promise.race([xx.then((() => !0)), Kx])
    }

    function jO() {
      requestAnimationFrame((() => {
        tO++, jO()
      }))
    }

    function NO() {
      var xx, Hx, Ox;
      if (cO) return;
      (cO = !0, Rx(`renderer caps ${null!==(xx=hO.caps)&&void 0!==xx?xx:"(not noted)"}; terrain fetch ${null!==(Hx=hO.fetch)&&void 0!==Hx?Hx:"(not noted)"}`), hO.adrenoProbe) && Rx(`adrenoProbe ${hO.adrenoProbe} asked; in force (storage fetch only): ${null!==(Ox=hO.probe)&&void 0!==Ox?Ox:"(not noted)"}`);
      const rx = mx.context;
      if (rx) {
        for (const xx of function(xx) {
            var Hx;
            const Ox = [],
              rx = xx.getExtension("WEBGL_debug_renderer_info"),
              Kx = rx ? xx.getParameter(rx.UNMASKED_VENDOR_WEBGL) : "(masked)",
              hx = rx ? xx.getParameter(rx.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Ox.push(`GL ${String(xx.getParameter(xx.VERSION))} | ${String(xx.getParameter(xx.SHADING_LANGUAGE_VERSION))} | ${String(xx.getParameter(xx.VENDOR))} / ${String(xx.getParameter(xx.RENDERER))}`), Ox.push(`GL unmasked ${Kx} / ${hx}`);
            const cx = [
              ["MAX_TEXTURE_SIZE", xx.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", xx.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", xx.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", xx.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", xx.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", xx.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", xx.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in xx && cx.push(["MAX_UNIFORM_BLOCK_SIZE", xx.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", xx.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", xx.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", xx.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Ox.push(`GL limits ${cx.map((Hx=>{let[Ox,rx]=Hx;return`${Ox} ${String(xx.getParameter(rx))}`})).join(", ")}`);
            const Jx = (Hx, Ox) => {
              const rx = xx.getShaderPrecisionFormat(Hx, xx.HIGH_FLOAT),
                Kx = xx.getShaderPrecisionFormat(Hx, xx.HIGH_INT);
              return `${Ox} highp float ${rx?`${rx.rangeMin}/${rx.rangeMax}/${rx.precision}`:"?"} int ${Kx?`${Kx.rangeMin}/${Kx.rangeMax}/${Kx.precision}`:"?"}`
            };
            Ox.push(`GL precision ${Jx(xx.VERTEX_SHADER,"VS")}, ${Jx(xx.FRAGMENT_SHADER,"FS")}`);
            const tx = xx.getContextAttributes();
            return Ox.push(`GL context ${JSON.stringify(tx)} drawingBuffer ${xx.drawingBufferWidth}x${xx.drawingBufferHeight}${"drawingBufferFormat"in xx?` format 0x${Number(xx.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in xx?` ${String(xx.drawingBufferColorSpace)}`:""}`), Ox.push(`GL extensions ${(null!==(Hx=xx.getSupportedExtensions())&&void 0!==Hx?Hx:[]).join(" ")}`), Ox
          }(rx)) Rx(xx);
        ! function() {
          if (!mx.context) return;
          let xx = 0,
            Hx = 0;
          for (const [Ox, rx] of bx) !rx.gl.isContextLost() && rx.gl.isProgram(Ox) && (Hx++, dH(rx.gl, Ox, rx), null !== rx.terrain && xx++);
          Rx(`programs: ${Hx} live of ${bx.length} linked, ${xx} packed terrain; CPU page copies ${Math.round(mx.shadowBytes/1048576)} MiB (${mx.uncopied} over budget)`)
        }()
      }
    }

    function AO(xx) {
      return JO ??= async function(xx) {
        NO(), "webgpu" === rO ? (fO(), "1" === hO.slotCheck && Rx("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), hO.slotCheck = "1", await
          function(xx) {
            if (null !== qH) return Promise.resolve();
            const Hx = [];
            return qH = Hx, new Promise((Ox => {
              setTimeout((() => {
                qH = null, Rx(`WebGPU draw ranges (${xx}): ${Hx.length} terrain draws recorded in a second (first ${SH}; bundles replay without new ones)`);
                for (const xx of Hx) Rx(xx);
                Ox()
              }), 1e3)
            }))
          }(xx), await async function() {
            if (await (0, QH.k)(hO, "slotCheck", ["1"], HO, OO), "1" === hO.slotCheck) return void Rx(`slot check: no answer in ${HO} ms (only the storage fetch has one; a later answer logs on its own)`);
            fO()
          }()) : await cH(xx);
        Rx(`check (${xx}) done: bloxdDebug.save() downloads it all`)
      }(xx).catch((Hx => {
        Rx(`check (${xx}) failed: ${String(Hx)}`)
      })).finally((() => {
        JO = null
      })), JO
    }

    function fO() {
      void 0 !== hO.slotCheck && "1" !== hO.slotCheck && (Rx(hO.slotCheck), delete hO.slotCheck)
    }

    function TO() {
      const xx = xx => tO ? (xx / tO).toFixed(1) : "0",
        Hx = function() {
          const xx = LH;
          return LH = {
            draws: 0,
            faces: 0
          }, xx
        }(),
        Ox = function() {
          const xx = AH;
          return AH = {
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
        rx = function() {
          const xx = fH;
          return fH = {
            buffer: 0,
            texture: 0
          }, xx
        }();
      fO(), ("webgpu" === rO ? Hx.draws : Ox.inst.draws + Ox.tex.draws) > 0 && SO();
      const Kx = "webgpu" === rO ? [`terrain ${xx(Hx.draws)} draws ${xx(Hx.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((xx => Ox[xx].draws > 0)).map((Hx => `${Hx} ${xx(Ox[Hx].draws)} draws ${xx(Ox[Hx].faces)} faces a frame`));
      Rx(`${tO} frames: ${Kx.join(", ")||"no draws"}; uploaded ${Math.round(rx.buffer/1024)} KiB to buffers, ${Math.round(rx.texture/1024)} KiB to data textures`), tO = 0
    }
  },
  5846: (xx, Hx, Ox) => {
    function rx(xx) {
      if (null === xx) return "backend: none picked (no renderer build)";
      const Hx = xx.adapter ? `${xx.adapter.vendor}/${xx.adapter.architecture}` : "none";
      return `backend ${xx.backend}: reason ${xx.reason}, source ${xx.source}, adapter ${Hx}`
    }
    Ox.d(Hx, {
      d: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);