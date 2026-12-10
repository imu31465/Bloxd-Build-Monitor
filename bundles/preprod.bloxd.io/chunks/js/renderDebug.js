export const id = 64;
export const ids = [64];
export const modules = {
  6801: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Xr
    });
    var mr = or(20),
      xr = or(25),
      Vr = or(1432),
      Zr = or(2763);
    const dr = 3e4,
      Rr = 1e3;

    function gr() {
      return "visible" === document.visibilityState && "inGame" === mr.d.get("gameState") && (0, Vr.x)()
    }

    function Xr(rr, Wr) {
      (0, Zr.s)() || function(rr, Wr, or) {
        let mr = 0;
        const xr = setInterval((() => {
          Wr() && (mr += Rr, mr >= rr && (clearInterval(xr), or()))
        }), Rr)
      }(dr, gr, (() => {
        Wr().then((() => {
          rr(`saved for the player after ${dr/1e3} s of play`), (0, Zr.E)(), xr.l.Un("chat", {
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
  6794: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      installRenderDebug: () => vW,
      renderDebugPlayable: () => JW,
      startRenderDebug: () => MW,
      waitForDraw: () => qW
    });
    var mr = or(2208),
      xr = or(6801),
      Vr = or(2763);
    const Zr = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function dr(rr) {
      return 7 & rr
    }

    function Rr(rr) {
      return rr >>> 11 & 1
    }

    function gr(rr) {
      return [1 + (rr >>> 18 & 63), 1 + (rr >>> 24 & 63)]
    }

    function Xr(rr, Wr) {
      const [or, , mr] = rr, xr = dr(mr), Vr = function(rr, Wr, or) {
        return Wr + (1 === (22 >>> rr & 1) ? 4 - or : or) & 3
      }(xr, Rr(mr), Wr), Zr = xr >>> 1, [Xr, nr] = gr(or), Sr = 1 === Vr || 2 === Vr ? Xr : 0, Er = Vr >= 2 ? nr : 0, Br = [63 & or, or >>> 6 & 63, or >>> 12 & 63];
      return Br[2 === Zr ? 0 : 2] += Sr, Br[1 === Zr ? 0 : 1] += Er, Br[1] += function(rr, Wr, or) {
        if (rr >>> 21 & 1) return 0;
        const mr = Wr >>> 1 !== 1;
        return (mr ? or >= 2 : 2 === Wr) ? -(rr >>> 12 & 15) / 16 : mr ? (rr >>> 24 & 15) / 16 : 0
      }(mr, xr, Vr), Br
    }

    function nr(rr) {
      const Wr = Math.max(...gr(rr[0]));
      return 1 === Wr ? "1" : Wr <= 4 ? "2-4" : Wr <= 16 ? "5-16" : "17-64"
    }
    const Sr = 16;

    function Er(rr) {
      let Wr = 2166136261;
      for (let or = 0; or < rr.length; or++) Wr = Math.imul(Wr ^ rr[or], 16777619);
      return Wr >>> 0
    }

    function Br(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const mr = Math.max(0, Wr - or),
        xr = Math.min(rr.length, Wr + or),
        Vr = [];
      for (let Zr = mr; Zr < xr; Zr++) {
        const or = rr[Zr].toString(16).padStart(2, "0");
        Vr.push(Zr === Wr ? `[${or}]` : or)
      }
      return Vr.join(" ")
    }
    var Nr = or(6808);
    class Ur {
      constructor(rr, Wr) {
        this.print = rr, this.now = Wr, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.pn = [], this.dropped = 0
      }
      line(rr) {
        const Wr = this.now();
        if (Wr - this.second >= 1e3 && (this.second = Wr, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(rr);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${rr} (the last line here: the rest go to bloxdDebug.save())` : rr)
      }
      keep(rr) {
        this.sections++, this.store(rr)
      }
      store(rr) {
        this.pn.push(`${new Date(Date.now()).toISOString()} ${rr}`), this.pn.length > 2e4 && (this.pn.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.pn].join("\n")
      }
    }
    let zr = null;

    function Dr() {
      if (null === zr) {
        const rr = new Ur((rr => {
          (0, Vr.k)("render", rr)
        }), (() => performance.now()));
        (0, Vr.i)("render", (() => rr.dump())), zr = rr
      }
      return zr
    }

    function pr(rr) {
      Dr().line(rr)
    }

    function Kr(rr) {
      Dr().keep(rr)
    }

    function Lr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return rr.length <= Wr ? rr : `${rr.slice(0,Wr)}... (${rr.length-Wr} more characters)`
    }

    function lr(rr, Wr, or, mr, xr, Vr) {
      const Zr = Nr.G.pendingCheck;
      if (null === Zr) return;
      const dr = "undefined" !== typeof WebGL2RenderingContext && rr instanceof WebGL2RenderingContext,
        Rr = {
          gl: rr,
          program: or,
          call: mr,
          zS: xr,
          instances: Vr,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Zr.draws.push(Rr), dr) try {
        const mr = function(rr) {
          const Wr = [],
            or = new Map,
            mr = Math.min(16, rr.getParameter(Nr.g.MAX_VERTEX_ATTRIBS));
          for (let xr = 0; xr < mr; xr++) {
            if (!rr.getVertexAttrib(xr, Nr.g.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const mr = rr.getVertexAttrib(xr, Nr.g.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Vr = rr.getVertexAttribOffset(xr, Nr.g.VERTEX_ATTRIB_ARRAY_POINTER),
              Zr = rr.getVertexAttrib(xr, Nr.g.VERTEX_ATTRIB_ARRAY_STRIDE),
              dr = rr.getVertexAttrib(xr, Nr.g.VERTEX_ATTRIB_ARRAY_SIZE),
              Rr = rr.getVertexAttrib(xr, Nr.g.VERTEX_ATTRIB_ARRAY_TYPE),
              gr = "VERTEX_ATTRIB_ARRAY_INTEGER" in rr && rr.getVertexAttrib(xr, Nr.g.VERTEX_ATTRIB_ARRAY_INTEGER),
              Xr = "VERTEX_ATTRIB_ARRAY_DIVISOR" in rr ? rr.getVertexAttrib(xr, Nr.g.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            or.set(xr, {
              buffer: mr,
              offset: Vr,
              stride: Zr
            }), Wr.push(`@${xr} buf#${(0,Nr.I)(mr)} +${Vr} stride ${Zr} ${dr}x0x${Rr.toString(16)}${gr?" int":""} div ${Xr}`)
          }
          return {
            lines: Wr,
            byLocation: or
          }
        }(rr);
        if (Rr.attributes = mr.lines, "inst" === or.terrain) {
          const {
            group: xr,
            chunk: dr
          } = function(rr, Wr, or) {
            const mr = Wr.get(Nr.b),
              xr = rr.getVertexAttrib(Nr.b, Nr.g.CURRENT_VERTEX_ATTRIB),
              Vr = mr ? `+${mr.offset}` : xr ? Array.from(xr).slice(0, 3).join(",") : "?";
            let Zr = or.groups.get(Vr);
            return void 0 === Zr && (Zr = or.groups.size, or.groups.set(Vr, Zr)), {
              group: Zr,
              chunk: Vr
            }
          }(rr, mr.byLocation, Zr);
          Rr.group = xr, Rr.chunk = dr;
          for (const rr of [Nr.x, Nr.l]) {
            var gr;
            const Wr = null === (gr = mr.byLocation.get(rr)) || void 0 === gr ? void 0 : gr.buffer;
            Wr && Rr.pages.push({
              kind: "buf",
              buffer: Wr
            })
          }! function(rr, Wr, or, mr, xr, Vr, Zr) {
            const dr = mr.get(Nr.x),
              Rr = Zr.parts.get(Vr);
            if (void 0 === Rr && Zr.parts.size >= Nr.n) return;
            const gr = Math.min(xr, Nr.r, Nr.p - (null !== Rr && void 0 !== Rr ? Rr : 0));
            if (null === dr || void 0 === dr || !dr.buffer || gr <= 0) return;
            const Xr = Qr(rr, Wr, or);
            if (!Xr) return;
            const nr = dr.stride || 12,
              Sr = fr(rr, dr.buffer, dr.offset, (gr - 1) * nr + 12),
              Er = new DataView(Sr.buffer),
              Br = function(rr, Wr) {
                const or = function(rr) {
                    const Wr = kr.get(rr);
                    if (void 0 !== Wr && (null === Wr || rr.isProgram(Wr))) return Wr;
                    Nr.G.inProbe = !0;
                    let or = null;
                    try {
                      or = Fr(rr, wr, Or, "fed", "the record feed")
                    } finally {
                      Nr.G.inProbe = !1
                    }
                    return kr.set(rr, or), or
                  }(rr),
                  mr = or ? Ar(rr, or, Wr, (() => {
                    rr.drawArraysInstanced(Nr.g.POINTS, 0, 1, Wr)
                  }), "decode probe input (the record feed)") : null;
                return mr ? new Uint32Array(mr.buffer) : null
              }(rr, gr);
            Br || Zr.fed.failed++;
            const Ur = Ar(rr, Xr, 4 * gr, (() => {
              rr.drawArraysInstanced(Nr.g.POINTS, 0, 4, gr)
            }));
            if (!Ur) return;
            Zr.parts.set(Vr, (null !== Rr && void 0 !== Rr ? Rr : 0) + gr);
            for (let Nr = 0; Nr < gr; Nr++) {
              const rr = Nr * nr,
                Wr = [Er.getUint32(rr, !0), Er.getUint32(rr + 4, !0), Er.getUint32(rr + 8, !0)],
                or = Br ? [Br[3 * Nr], Br[3 * Nr + 1], Br[3 * Nr + 2]] : Wr;
              Br && (Zr.fed.records++, or.some(((rr, or) => rr !== Wr[or])) && (Zr.fed.differing++, Zr.fed.first.length < 8 && Zr.fed.first.push(`part ${Vr} instance ${Nr}: fed ${or.map(tr).join(" ")} buffer ${Wr.map(tr).join(" ")}`)));
              for (let mr = 0; mr < 4; mr++) {
                const rr = 3 * (4 * Nr + mr);
                Zr.vertices.push({
                  record: or,
                  slot: mr,
                  group: Vr,
                  gpu: [Ur[rr], Ur[rr + 1], Ur[rr + 2]]
                })
              }
            }
          }(rr, Wr, or, mr.byLocation, Vr, xr, Zr)
        } else {
          const mr = hr(rr, Wr, 16),
            Vr = hr(rr, Wr, 8);
          for (const rr of [mr, Vr]) rr && Rr.pages.push({
            kind: "tex",
            texture: rr
          });
          mr && function(rr, Wr, or, mr, xr, Vr) {
            if (Vr.parts.size >= Nr.n) return;
            const Zr = Qr(rr, Wr, or);
            if (!Zr) return;
            let dr = 6 * Nr.p;
            const Rr = [];
            for (const [Er, Br] of xr) {
              const rr = Math.min(Br, dr, Math.max(6, 6 * Math.floor(Nr.p / xr.length)));
              rr > 0 && (Rr.push([Er, rr]), dr -= rr)
            }
            const gr = Rr.reduce(((rr, Wr) => {
                let [, or] = Wr;
                return rr + or
              }), 0),
              Xr = Ar(rr, Zr, gr, (() => {
                for (const [Wr, or] of Rr) rr.drawArrays(Nr.g.POINTS, Wr, or)
              }));
            if (!Xr) return;
            let nr = 0;
            for (const [Er, Br] of Rr) {
              const Wr = Math.floor(Er / 6),
                or = Math.floor((Er + Br - 1) / 6) - Wr + 1,
                xr = cr(rr, mr, Nr.e, Wr, or);
              for (let rr = Er; rr < Er + Br; rr++, nr++) {
                var Sr;
                const or = 4 * (Math.floor(rr / 6) - Wr),
                  mr = [xr[or], xr[or + 1], xr[or + 2]];
                Vr.parts.set(xr[or + 3], (null !== (Sr = Vr.parts.get(xr[or + 3])) && void 0 !== Sr ? Sr : 0) + (rr % 6 === 0 ? 1 : 0)), Vr.vertices.push({
                  record: mr,
                  slot: Nr.d[rr % 6],
                  group: xr[or + 3],
                  gpu: [Xr[3 * nr], Xr[3 * nr + 1], Xr[3 * nr + 2]]
                })
              }
            }
          }(rr, Wr, or, mr, xr, Zr)
        }
      } catch (Xr) {
        pr(`decode probe failed on program ${(0,Nr.O)(or)}: ${String(Xr)}`)
      }
    }

    function Qr(rr, Wr, or) {
      if (void 0 !== or.probe) return or.probe && ar(rr, Wr, or.probe), or.probe;
      or.probe = null, Nr.G.inProbe = !0;
      try {
        or.probe = function(rr, Wr) {
          return Fr(rr, (0, Nr.K)(Wr.vertex), Wr.fragment, Nr.q, `program ${(0,Nr.O)(Wr)}'s twin`)
        }(rr, or)
      } finally {
        Nr.G.inProbe = !1
      }
      return or.probe && ar(rr, Wr, or.probe), or.probe
    }

    function Fr(rr, Wr, or, mr, xr) {
      const Vr = [rr.createShader(Nr.g.VERTEX_SHADER), rr.createShader(Nr.g.FRAGMENT_SHADER)],
        Zr = rr.createProgram();
      if (!Zr || !Vr[0] || !Vr[1]) return null;
      rr.shaderSource(Vr[0], Wr), rr.shaderSource(Vr[1], or);
      for (const Rr of Vr) rr.compileShader(Rr), rr.attachShader(Zr, Rr);
      rr.transformFeedbackVaryings(Zr, [mr], Nr.g.INTERLEAVED_ATTRIBS), rr.linkProgram(Zr);
      for (const Rr of Vr) rr.deleteShader(Rr);
      var dr;
      return rr.getProgramParameter(Zr, Nr.g.LINK_STATUS) ? Zr : (pr(`decode probe: ${xr} failed to link: ${Lr(null!==(dr=rr.getProgramInfoLog(Zr))&&void 0!==dr?dr:"",300)}`), rr.deleteProgram(Zr), null)
    }

    function ar(rr, Wr, or) {
      const mr = rr.getProgramParameter(Wr, Nr.g.ACTIVE_UNIFORM_BLOCKS);
      for (let dr = 0; dr < mr; dr++) {
        const mr = rr.getActiveUniformBlockName(Wr, dr),
          xr = null === mr ? Nr.g.INVALID_INDEX : rr.getUniformBlockIndex(or, mr);
        xr !== Nr.g.INVALID_INDEX && rr.uniformBlockBinding(or, xr, rr.getActiveUniformBlockParameter(Wr, dr, Nr.g.UNIFORM_BLOCK_BINDING))
      }
      const xr = rr.getParameter(Nr.g.CURRENT_PROGRAM);
      rr.useProgram(or);
      const Vr = rr.getProgramParameter(Wr, Nr.g.ACTIVE_UNIFORMS),
        Zr = rr.getActiveUniforms(Wr, [...Array(Vr).keys()], Nr.g.UNIFORM_BLOCK_INDEX);
      for (let dr = 0; dr < Vr; dr++) {
        const mr = rr.getActiveUniform(Wr, dr);
        if (!mr || -1 !== Zr[dr]) continue;
        const xr = mr.name.replace(/\[0\]$/, "");
        for (let Vr = 0; Vr < mr.size; Vr++) {
          const Zr = mr.size > 1 ? `${xr}[${Vr}]` : mr.name,
            dr = rr.getUniformLocation(Wr, Zr),
            Rr = rr.getUniformLocation(or, Zr);
          dr && Rr && Cr(rr, Rr, mr.type, rr.getUniform(Wr, dr))
        }
      }
      rr.useProgram(xr)
    }

    function Cr(rr, Wr, or, mr) {
      const xr = ArrayBuffer.isView(mr) ? Array.from(mr) : [Number(mr)];
      switch (or) {
        case Nr.g.FLOAT:
          return void rr.uniform1f(Wr, xr[0]);
        case Nr.g.FLOAT_VEC2:
          return void rr.uniform2fv(Wr, xr);
        case Nr.g.FLOAT_VEC3:
          return void rr.uniform3fv(Wr, xr);
        case Nr.g.FLOAT_VEC4:
          return void rr.uniform4fv(Wr, xr);
        case Nr.g.FLOAT_MAT3:
          return void rr.uniformMatrix3fv(Wr, !1, xr);
        case Nr.g.FLOAT_MAT4:
          return void rr.uniformMatrix4fv(Wr, !1, xr);
        case Nr.g.UNSIGNED_INT:
          return void rr.uniform1ui(Wr, xr[0]);
        case Nr.g.UNSIGNED_INT_VEC2:
          return void rr.uniform2uiv(Wr, xr);
        case Nr.g.UNSIGNED_INT_VEC3:
          return void rr.uniform3uiv(Wr, xr);
        case Nr.g.UNSIGNED_INT_VEC4:
          return void rr.uniform4uiv(Wr, xr);
        case Nr.g.INT_VEC2:
          return void rr.uniform2iv(Wr, xr);
        case Nr.g.INT_VEC3:
          return void rr.uniform3iv(Wr, xr);
        case Nr.g.INT_VEC4:
          return void rr.uniform4iv(Wr, xr);
        default:
          rr.uniform1i(Wr, xr[0])
      }
    }

    function Ar(rr, Wr, or, mr) {
      let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Vr = rr.getParameter(Nr.g.CURRENT_PROGRAM),
        Zr = rr.getParameter(Nr.g.TRANSFORM_FEEDBACK_BINDING),
        dr = rr.getParameter(Nr.g.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Rr = rr.getParameter(Nr.g.COPY_READ_BUFFER_BINDING),
        gr = rr.isEnabled(Nr.g.RASTERIZER_DISCARD),
        Xr = rr.createTransformFeedback(),
        nr = rr.createBuffer();
      Nr.G.inProbe = !0;
      try {
        const Vr = rr.getError();
        Vr !== Nr.g.NO_ERROR && pr(`GL error 0x${Vr.toString(16)} pending before the decode probe (the renderer's)`), rr.useProgram(Wr), rr.bindTransformFeedback(Nr.g.TRANSFORM_FEEDBACK, Xr), rr.bindBuffer(Nr.g.TRANSFORM_FEEDBACK_BUFFER, nr), rr.bufferData(Nr.g.TRANSFORM_FEEDBACK_BUFFER, 12 * or, Nr.g.STREAM_READ), rr.bindBufferBase(Nr.g.TRANSFORM_FEEDBACK_BUFFER, 0, nr), rr.enable(Nr.g.RASTERIZER_DISCARD), rr.beginTransformFeedback(Nr.g.POINTS), mr(), rr.endTransformFeedback(), rr.bindBufferBase(Nr.g.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Zr = rr.getError();
        if (Zr !== Nr.g.NO_ERROR) return pr(`${xr}: GL error 0x${Zr.toString(16)} on the feedback draw`), null;
        const dr = new Float32Array(3 * or);
        return rr.bindBuffer(Nr.g.COPY_READ_BUFFER, nr), rr.getBufferSubData(Nr.g.COPY_READ_BUFFER, 0, dr), dr
      } finally {
        gr || rr.disable(Nr.g.RASTERIZER_DISCARD), rr.bindTransformFeedback(Nr.g.TRANSFORM_FEEDBACK, Zr), rr.bindBuffer(Nr.g.TRANSFORM_FEEDBACK_BUFFER, dr), rr.bindBuffer(Nr.g.COPY_READ_BUFFER, Rr), rr.deleteTransformFeedback(Xr), rr.deleteBuffer(nr), rr.useProgram(Vr), Nr.G.inProbe = !1
      }
    }

    function fr(rr, Wr, or, mr) {
      const xr = rr.getParameter(Nr.g.COPY_READ_BUFFER_BINDING),
        Vr = new Uint8Array(mr);
      return rr.bindBuffer(Nr.g.COPY_READ_BUFFER, Wr), rr.getBufferSubData(Nr.g.COPY_READ_BUFFER, or, Vr), rr.bindBuffer(Nr.g.COPY_READ_BUFFER, xr), Vr
    }
    const wr = `#version 300 es\nlayout(location = ${Nr.x}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Or = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      kr = new WeakMap;

    function hr(rr, Wr, or) {
      const mr = rr.getProgramParameter(Wr, Nr.g.ACTIVE_UNIFORMS),
        xr = rr.getParameter(Nr.g.ACTIVE_TEXTURE);
      try {
        for (let xr = 0; xr < mr; xr++) {
          const mr = rr.getActiveUniform(Wr, xr);
          if ((null === mr || void 0 === mr ? void 0 : mr.type) !== Nr.g.UNSIGNED_INT_SAMPLER_2D) continue;
          const Vr = rr.getUniformLocation(Wr, mr.name),
            Zr = Vr ? rr.getUniform(Wr, Vr) : -1;
          if (Zr < 0) continue;
          rr.activeTexture(Nr.g.TEXTURE0 + Zr);
          const dr = rr.getParameter(Nr.g.TEXTURE_BINDING_2D);
          if (dr && Nr.F.get(dr) === or) return dr
        }
        return null
      } finally {
        rr.activeTexture(xr)
      }
    }

    function cr(rr, Wr, or, mr, xr) {
      const Vr = new Uint32Array(4 * xr),
        Zr = rr.getParameter(Nr.g.READ_FRAMEBUFFER_BINDING),
        dr = rr.createFramebuffer();
      rr.bindFramebuffer(Nr.g.READ_FRAMEBUFFER, dr), rr.framebufferTexture2D(Nr.g.READ_FRAMEBUFFER, Nr.g.COLOR_ATTACHMENT0, Nr.g.TEXTURE_2D, Wr, 0);
      try {
        let Wr = 0;
        for (; Wr < xr;) {
          const Zr = mr + Wr,
            dr = Zr % or,
            Rr = Math.min(xr - Wr, or - dr);
          rr.readPixels(dr, Math.floor(Zr / or), Rr, 1, Nr.g.RGBA_INTEGER, Nr.g.UNSIGNED_INT, Vr.subarray(4 * Wr, 4 * (Wr + Rr))), Wr += Rr
        }
      } finally {
        rr.bindFramebuffer(Nr.g.READ_FRAMEBUFFER, Zr), rr.deleteFramebuffer(dr)
      }
      return Vr
    }

    function br(rr, Wr, or) {
      let mr = 0,
        xr = 0;
      for (let Rr = 0; Rr < Wr.bytes.length; Rr += Nr.k) {
        mr++;
        const rr = Math.min(Rr + Nr.k, Wr.bytes.length);
        Er(Wr.bytes.subarray(Rr, rr)) !== Er(or.subarray(Rr, rr)) && xr++
      }
      const Vr = `${rr} ${Wr.bytes.length} B cpu ${Er(Wr.bytes).toString(16)} gpu ${Er(or).toString(16)}, ${xr}/${mr} blocks differ${Wr.missed?`, ${Wr.missed} GPU-side writes uncopied`:""}`;
      if (0 === xr) return Vr;
      const {
        count: Zr,
        offsets: dr
      } = function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const mr = Math.min(rr.length, Wr.length);
        let xr = Math.abs(rr.length - Wr.length);
        const Vr = [];
        for (let Zr = 0; Zr < mr; Zr++) rr[Zr] !== Wr[Zr] && (xr++, Vr.length < or && Vr.push(Zr));
        return {
          count: xr,
          offsets: Vr
        }
      }(Wr.bytes, or);
      return Kr([`${Vr}: ${Zr} bytes differ`, ...dr.map((rr => `  +${rr}: cpu ${Br(Wr.bytes,rr)} | gpu ${Br(or,rr)}`))].join("\n")), `${Vr}: ${Zr} bytes differ, first at ${dr.join(", ")} (context in the saved file)`
    }

    function Gr(rr) {
      if (0 === rr.vertices.length) return void pr(`decode probe (${rr.reason}): no terrain draw probed (${rr.draws.length} seen)`);
      const Wr = function(rr) {
          const Wr = new Map;
          for (const mr of rr) {
            const rr = Wr.get(mr.group);
            rr ? rr.push(mr) : Wr.set(mr.group, [mr])
          }
          const or = {
            vertices: rr.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [mr, xr] of Wr) {
            const rr = new Map,
              Wr = xr.map((Wr => {
                const or = Xr(Wr.record, Wr.slot),
                  mr = [Wr.gpu[0] - or[0], Wr.gpu[1] - or[1], Wr.gpu[2] - or[2]],
                  xr = mr.map((rr => Math.round(64 * rr))).join(","),
                  Vr = rr.get(xr);
                return Vr ? Vr.count++ : rr.set(xr, {
                  count: 1,
                  offset: mr
                }), or
              }));
            let Vr = [0, 0, 0],
              Zr = 0;
            for (const or of rr.values()) or.count > Zr && (Zr = or.count, Vr = or.offset);
            or.translations.set(mr, Vr), xr.forEach(((rr, mr) => {
              var xr;
              const Zr = [Wr[mr][0] + Vr[0], Wr[mr][1] + Vr[1], Wr[mr][2] + Vr[2]];
              if (Zr.every(((Wr, or) => {
                  return mr = rr.gpu[or], xr = Wr, Math.abs(mr - xr) <= Math.max(.001, 1e-6 * Math.abs(xr));
                  var mr, xr
                }))) return;
              or.mismatches++, or.byDirection[dr(rr.record[2])]++, or.byDiagonal[Rr(rr.record[2])]++;
              const gr = nr(rr.record);
              or.byBand[gr] = (null !== (xr = or.byBand[gr]) && void 0 !== xr ? xr : 0) + 1, or.first.length < Sr && or.first.push({
                ...rr,
                expected: Zr
              })
            }))
          }
          return or
        }(rr.vertices),
        or = Wr.byDirection.map(((rr, Wr) => rr ? `${Zr[Wr]} ${rr}` : "")).filter(Boolean).join(" "),
        mr = Object.entries(Wr.byBand).map((rr => {
          let [Wr, or] = rr;
          return `${Wr}: ${or}`
        })).join(" ");
      if (pr(`decode probe (${rr.reason}): ${Wr.mismatches}/${Wr.vertices} vertices differ from the CPU decode over ${rr.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Wr.mismatches ? ` by direction [${or}] diagonal [0: ${Wr.byDiagonal[0]} 1: ${Wr.byDiagonal[1]}] extent [${mr}]` : "")), rr.fed.records > 0 || rr.fed.failed > 0) {
        pr(`decode probe input: ${rr.fed.differing}/${rr.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (rr.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (rr.fed.failed ? `; the feed failed on ${rr.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Wr of rr.fed.first) pr(`  ${Wr}`)
      }
      for (const xr of Wr.first) {
        const [rr, Wr, or] = xr.record;
        pr(`  mismatch part ${xr.group} r0 ${rr.toString(16)} r1 ${Wr.toString(16)} r2 ${or.toString(16)} slot ${xr.slot} (${Zr[dr(or)]}): expected ${xr.expected.map(er).join(",")} gpu ${xr.gpu.map(er).join(",")}`)
      }
      Kr(`decode probe translations: ${[...Wr.translations].map((rr=>{let[Wr,or]=rr;return`${Wr}: ${or.map(er).join(",")}`})).join("; ")}`)
    }

    function tr(rr) {
      return rr.toString(16)
    }

    function er(rr) {
      return Number.isInteger(rr) ? String(rr) : rr.toFixed(3)
    }

    function Ir(rr) {
      return null !== Nr.G.pendingCheck ? Promise.resolve() : new Promise((Wr => {
        let or = !1;
        const mr = {
          reason: rr,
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
        Nr.G.pendingCheck = mr;
        const xr = () => {
            Nr.G.pendingCheck = null;
            try {
              ! function(rr) {
                pr(`draw ranges (${rr.reason}): ${rr.terrainDraws} terrain draws in the frame, the first ${rr.draws.length} here`);
                for (const Wr of rr.draws) {
                  const rr = Wr.zS.slice(0, 8).map((rr => {
                      let [Wr, or] = rr;
                      return `${Wr}+${or}`
                    })).join(" "),
                    or = Wr.zS.length > 8 ? ` (+${Wr.zS.length-8} ranges)` : "";
                  pr(`  ${(0,Nr.O)(Wr.program)} ${Wr.program.terrain} ${Wr.call} ${rr}${or} x${Wr.instances}${Wr.group>=0?` part ${Wr.group} chunk ${Wr.chunk}`:""} | ${Wr.attributes.join(" | ")}`)
                }
              }(mr), Gr(mr);
              mr.draws.some((rr => "undefined" !== typeof WebGL2RenderingContext && rr.gl instanceof WebGL2RenderingContext)) || 0 === mr.draws.length ? function(rr) {
                const Wr = [],
                  or = new Map;
                for (const mr of rr)
                  if ("undefined" !== typeof WebGL2RenderingContext && mr.gl instanceof WebGL2RenderingContext)
                    for (const rr of mr.pages) or.set("buf" === rr.kind ? rr.buffer : rr.texture, {
                      page: rr,
                      gl: mr.gl
                    });
                for (const [mr, {
                    page: xr,
                    gl: Vr
                  }] of or) {
                  const rr = Nr.R.get(mr);
                  if (!rr) {
                    Wr.push(`${xr.kind}#${(0,Nr.I)(mr)}: no CPU copy (${Nr.G.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === xr.kind) {
                    Wr.push(br(`buf#${rr.id}`, rr, fr(Vr, xr.buffer, 0, rr.bytes.length)));
                    continue
                  }
                  const or = cr(Vr, xr.texture, rr.width, 0, rr.width * rr.height),
                    Zr = 16 === rr.texelBytes ? new Uint8Array(or.buffer) : new Uint8Array(new Uint16Array(or).buffer);
                  Wr.push(br(`tex#${rr.id} (${16===rr.texelBytes?"records":"light"})`, rr, Zr))
                }
                for (const mr of Wr) pr(`page readback ${mr}`)
              }(mr.draws) : pr("page readback: none on WebGL1 (no buffer readback)")
            } catch (rr) {
              pr(`check failed: ${String(rr)}`)
            }
            Wr()
          },
          Vr = () => {
            if (mr.draws.length > 0 && !or) return or = !0, void setTimeout(xr, 0);
            or || requestAnimationFrame(Vr)
          };
        requestAnimationFrame(Vr), setTimeout((() => {
          or || (or = !0, xr())
        }), 5e3)
      }))
    }
    var vr = or(6817);
    let Mr = !1;
    const Jr = new WeakMap,
      qr = new WeakMap,
      Hr = new WeakMap,
      ur = {
        gl: 0,
        lost: 0
      };
    let Tr = {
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
      Yr = {
        buffer: 0,
        texture: 0
      },
      sr = 0;

    function yr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (rr instanceof ArrayBuffer) return new Uint8Array(rr, Wr, or || void 0);
      if (!ArrayBuffer.isView(rr)) return null;
      const mr = "BYTES_PER_ELEMENT" in rr ? rr.BYTES_PER_ELEMENT : 1,
        xr = rr.byteOffset + Wr * mr,
        Vr = or ? or * mr : rr.byteLength - Wr * mr;
      return new Uint8Array(rr.buffer, xr, Math.max(0, Vr))
    }

    function ir(rr, Wr) {
      const or = function(rr) {
        switch (rr) {
          case Nr.g.ARRAY_BUFFER:
            return Nr.g.ARRAY_BUFFER_BINDING;
          case Nr.g.ELEMENT_ARRAY_BUFFER:
            return Nr.g.ELEMENT_ARRAY_BUFFER_BINDING;
          case Nr.g.COPY_READ_BUFFER:
            return Nr.g.COPY_READ_BUFFER_BINDING;
          case Nr.g.COPY_WRITE_BUFFER:
            return Nr.g.COPY_WRITE_BUFFER_BINDING;
          case Nr.g.UNIFORM_BUFFER:
            return Nr.g.UNIFORM_BUFFER_BINDING;
          case Nr.g.PIXEL_UNPACK_BUFFER:
            return Nr.g.PIXEL_UNPACK_BUFFER_BINDING;
          case Nr.g.TRANSFORM_FEEDBACK_BUFFER:
            return Nr.g.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Wr);
      return or ? rr.getParameter(or) : null
    }

    function Pr(rr) {
      const Wr = Nr.R.get(rr);
      Wr && (Nr.G.shadowBytes -= Wr.bytes.length, Nr.R.delete(rr))
    }

    function jr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Pr(rr), Nr.G.shadowBytes + Wr > Nr.B ? Nr.G.uncopied++ : (Nr.G.shadowBytes += Wr, Nr.R.set(rr, {
        id: (0, Nr.I)(rr),
        bytes: new Uint8Array(Wr),
        width: or,
        height: mr,
        texelBytes: xr,
        missed: 0
      }))
    }

    function rW(rr, Wr) {
      for (const or of ["deleteBuffer", "deleteTexture"])(0, vr.j)(rr, or, (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return or[0] && Pr(or[0]), (0, vr.i)(rr, this, or)
      }));
      (0, vr.j)(rr, "shaderSource", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return or[0] && "string" === typeof or[1] && Jr.set(or[0], or[1]), (0, vr.i)(rr, this, or)
      })), (0, vr.j)(rr, "attachShader", (rr => function() {
        for (var Wr, or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        const Vr = mr[0],
          Zr = null !== (Wr = qr.get(Vr)) && void 0 !== Wr ? Wr : [];
        return Zr.push(mr[1]), qr.set(Vr, Zr), (0, vr.i)(rr, this, mr)
      })), (0, vr.j)(rr, "linkProgram", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = (0, vr.i)(rr, this, or);
        return Nr.G.inProbe || function(rr, Wr) {
          var or, mr, xr;
          "undefined" !== typeof HTMLCanvasElement && rr.canvas instanceof HTMLCanvasElement && function(rr) {
            if (ZW.has(rr)) return;
            ZW.add(rr);
            for (const Wr of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) rr.addEventListener(Wr, (rr => {
              ur.lost < vr.e && (ur.lost++, pr(`${Wr}${"statusMessage"in rr?`: ${String(rr.statusMessage)}`:""}`))
            }))
          }(rr.canvas);
          Nr.G.context ??= rr;
          const Vr = null !== (or = qr.get(Wr)) && void 0 !== or ? or : [];
          let Zr = "",
            dr = "";
          for (const Xr of Vr) {
            var Rr;
            const rr = null !== (Rr = Jr.get(Xr)) && void 0 !== Rr ? Rr : "";
            /\bgl_Position\b/.test(rr) ? Zr = rr : dr = rr
          }
          const gr = {
            id: (0, Nr.I)(Wr),
            name: null !== (mr = null === (xr = Nr.v.exec(Zr)) || void 0 === xr ? void 0 : xr[1]) && void 0 !== mr ? mr : null,
            gl: rr,
            vertex: Zr,
            fragment: dr,
            terrain: oW(Zr),
            checked: !1,
            firstDraw: !1
          };
          if (Hr.set(Wr, gr), Nr.J.push([Wr, gr]), null !== gr.terrain) {
            const Wr = Vr.map((Wr => {
              var or;
              return null !== (or = rr.getShaderInfoLog(Wr)) && void 0 !== or ? or : ""
            })).filter((rr => "" !== rr.trim()));
            Wr.length > 0 && Kr(`program ${(0,Nr.O)(gr)} (${gr.terrain}) shader logs:\n${Lr(Wr.join("\n"))}`)
          }
        }(this, or[0]), xr
      })), (0, vr.j)(rr, "bufferData", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = (0, vr.i)(rr, this, or);
        if (!Nr.G.inProbe) {
          const rr = ir(this, or[0]);
          if (rr) {
            var Vr, Zr, dr;
            const Wr = "number" === typeof or[1] ? null : yr(or[1], null !== (Vr = or[3]) && void 0 !== Vr ? Vr : 0, null !== (Zr = or[4]) && void 0 !== Zr ? Zr : 0);
            var Rr;
            if (jr(rr, "number" === typeof or[1] ? or[1] : null !== (dr = null === Wr || void 0 === Wr ? void 0 : Wr.length) && void 0 !== dr ? dr : 0), Wr) null === (Rr = Nr.R.get(rr)) || void 0 === Rr || Rr.bytes.set(Wr)
          }
        }
        return xr
      })), (0, vr.j)(rr, "bufferSubData", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = (0, vr.i)(rr, this, or);
        if (!Nr.G.inProbe) {
          var Vr, Zr;
          const rr = ir(this, or[0]),
            Wr = rr ? Nr.R.get(rr) : void 0,
            mr = yr(or[2], null !== (Vr = or[3]) && void 0 !== Vr ? Vr : 0, null !== (Zr = or[4]) && void 0 !== Zr ? Zr : 0);
          if (Wr && mr) {
            const rr = or[1];
            Wr.bytes.set(mr.subarray(0, Math.max(0, Wr.bytes.length - rr)), rr), WW("buffer", Wr, rr, mr.length)
          }
        }
        return xr
      })), Wr && ((0, vr.j)(rr, "copyBufferSubData", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = (0, vr.i)(rr, this, or);
        if (!Nr.G.inProbe) {
          const [rr, Wr, mr, xr, Vr] = or, Zr = ir(this, rr), dr = ir(this, Wr), Rr = Zr ? Nr.R.get(Zr) : void 0, gr = dr ? Nr.R.get(dr) : void 0;
          gr && (Rr ? gr.bytes.set(Rr.bytes.slice(mr, mr + Vr), xr) : gr.missed++)
        }
        return xr
      })), (0, vr.j)(rr, "texStorage2D", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = (0, vr.i)(rr, this, or),
          [, , Vr, Zr, dr] = or;
        if (!Nr.G.inProbe && (Vr === Nr.g.RGBA32UI || Vr === Nr.g.RGBA16UI)) {
          const rr = this.getParameter(Nr.g.TEXTURE_BINDING_2D),
            Wr = Vr === Nr.g.RGBA32UI ? 16 : 8;
          rr && (Nr.F.set(rr, Wr), jr(rr, Zr * dr * Wr, Zr, dr, Wr))
        }
        return xr
      })), (0, vr.j)(rr, "texSubImage2D", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = (0, vr.i)(rr, this, or);
        return !Nr.G.inProbe && or.length >= 9 && or[0] === Nr.g.TEXTURE_2D && 0 === or[1] && function(rr, Wr) {
          var or;
          const mr = rr.getParameter(Nr.g.TEXTURE_BINDING_2D),
            xr = mr ? Nr.R.get(mr) : void 0;
          if (!xr) return;
          const [, , Vr, Zr, dr, Rr] = Wr;
          let gr = yr(Wr[8], null !== (or = Wr[9]) && void 0 !== or ? or : 0);
          if (null === gr && "number" === typeof Wr[8]) {
            const or = ir(rr, Nr.g.PIXEL_UNPACK_BUFFER),
              mr = or ? Nr.R.get(or) : void 0;
            gr = mr ? mr.bytes.subarray(Wr[8]) : null
          }
          if (null === gr) return void xr.missed++;
          const Xr = rr.getParameter(Nr.g.UNPACK_ROW_LENGTH) || dr,
            nr = rr.getParameter(Nr.g.UNPACK_SKIP_ROWS),
            Sr = rr.getParameter(Nr.g.UNPACK_SKIP_PIXELS),
            Er = xr.texelBytes;
          for (let Br = 0; Br < Rr; Br++) {
            const rr = ((nr + Br) * Xr + Sr) * Er,
              Wr = ((Zr + Br) * xr.width + Vr) * Er;
            xr.bytes.set(gr.subarray(rr, rr + dr * Er), Wr)
          }
          WW("texture", xr, (Zr * xr.width + Vr) * Er, dr * Rr * Er)
        }(this, or), xr
      })), (0, vr.j)(rr, "copyTexSubImage2D", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = or[0] === Nr.g.TEXTURE_2D ? this.getParameter(Nr.g.TEXTURE_BINDING_2D) : null,
          Vr = xr ? Nr.R.get(xr) : void 0;
        return Vr && Vr.missed++, (0, vr.i)(rr, this, or)
      })));
      for (const or of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, vr.j)(rr, or, (rr => function() {
        for (var Wr = arguments.length, mr = new Array(Wr), xr = 0; xr < Wr; xr++) mr[xr] = arguments[xr];
        const Vr = (0, vr.i)(rr, this, mr);
        return Nr.G.inProbe || xW(this, or, mr), Vr
      }));
      (0, vr.j)(rr, "getExtension", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        const xr = (0, vr.i)(rr, this, or);
        return xr && "object" === typeof xr && function(rr, Wr, or) {
          const mr = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Wr in mr) || or.bloxdRenderDebug) return;
          or.bloxdRenderDebug = !0;
          for (const xr of mr[Wr]) {
            const Wr = or[xr];
            "function" === typeof Wr && (or[xr] = function() {
              for (var mr = arguments.length, Vr = new Array(mr), Zr = 0; Zr < mr; Zr++) Vr[Zr] = arguments[Zr];
              const dr = (0, vr.i)(Wr, or, Vr);
              return Nr.G.inProbe || xW(rr, xr, Vr), dr
            })
          }
        }(this, or[0], xr), xr
      }))
    }

    function WW(rr, Wr, or, mr) {
      Yr[rr] += mr, sr < 32 && Wr.bytes.length >= 1 << 20 && (sr++, Kr(`upload ${rr} #${Wr.id} +${or} ${mr} B`))
    }

    function oW(rr) {
      if (!rr.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(rr) || /in uvec3 _p2vs_location0\b/.test(rr) ? "inst" : "tex"
    }

    function mW(rr, Wr, or) {
      var mr;
      if (or.checked) return;
      or.checked = !0;
      const xr = rr.getProgramParameter(Wr, Nr.g.LINK_STATUS),
        Vr = (null !== (mr = rr.getProgramInfoLog(Wr)) && void 0 !== mr ? mr : "").trim();
      var Zr;
      null === or.terrain && xr || (pr(`program ${(0,Nr.O)(or)} ${null!==(Zr=or.terrain)&&void 0!==Zr?Zr:"other"} link ${xr?"ok":"FAILED"}${Vr?`: ${Lr(Vr,300)}`:""}`), Vr && Kr(`program ${(0,Nr.O)(or)} link log:\n${Lr(Vr)}`))
    }

    function xW(rr, Wr, or) {
      var mr;
      const xr = rr.getParameter(Nr.g.CURRENT_PROGRAM),
        Vr = xr ? Hr.get(xr) : void 0;
      if (!xr || !Vr) return;
      const Zr = null !== (mr = Vr.terrain) && void 0 !== mr ? mr : "other",
        {
          zS: dr,
          instances: Rr
        } = function(rr, Wr) {
          switch (rr) {
            case "drawArrays":
              return {
                zS: [
                  [Wr[1], Wr[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                zS: [
                  [Wr[1], Wr[2]]
                ], instances: Wr[3]
              };
            case "drawElements":
              return {
                zS: [
                  [0, Wr[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                zS: [
                  [0, Wr[1]]
                ], instances: Wr[4]
              };
            case "multiDrawArraysWEBGL": {
              const rr = Wr[1],
                or = Wr[3],
                mr = Wr[2],
                xr = Wr[4],
                Vr = [];
              for (let Zr = 0; Zr < Wr[5]; Zr++) Vr.push([rr[mr + Zr], or[xr + Zr]]);
              return {
                zS: Vr,
                instances: 1
              }
            }
            default:
              return {
                zS: [], instances: 0
              }
          }
        }(Wr, or),
        gr = "inst" === Vr.terrain ? Rr : dr.reduce(((rr, Wr) => {
          let [, or] = Wr;
          return rr + or
        }), 0) / 6;
      if (Tr[Zr].draws++, Tr[Zr].faces += gr, null === Vr.terrain) return;
      if (Nr.G.context = rr, !Vr.firstDraw) {
        Vr.firstDraw = !0, mW(rr, xr, Vr), VW || (VW = !0, pr(function(rr) {
          var Wr;
          const or = rr.getParameter(Nr.g.DEPTH_FUNC),
            mr = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let xr = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in rr && rr.getParameter(Nr.g.DRAW_FRAMEBUFFER_BINDING)) {
            const Wr = rr;
            xr = Wr.getFramebufferAttachmentParameter(Nr.g.DRAW_FRAMEBUFFER, Nr.g.DEPTH_ATTACHMENT, Nr.g.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Wr.getFramebufferAttachmentParameter(Nr.g.DRAW_FRAMEBUFFER,Nr.g.DEPTH_ATTACHMENT,Nr.g.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Wr.getFramebufferAttachmentParameter(Nr.g.DRAW_FRAMEBUFFER,Nr.g.DEPTH_ATTACHMENT,Nr.g.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Vr = rr.getParameter(Nr.g.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Wr=mr[or])&&void 0!==Wr?Wr:`0x${or.toString(16)}`} clear ${Vr}${516===or||518===or?" (reverse-Z)":""}, samples ${String(rr.getParameter(Nr.g.SAMPLES))}, ${xr}`
        }(rr)));
        const or = rr.getError();
        or !== Nr.g.NO_ERROR && ur.gl < vr.e && (ur.gl++, pr(`GL error 0x${or.toString(16)} after program ${(0,Nr.O)(Vr)}'s first terrain draw (${Wr})`))
      }
      const Xr = Nr.G.pendingCheck;
      null !== Xr && (Xr.terrainDraws++, Xr.draws.length < vr.g && lr(rr, xr, Vr, Wr, dr, Rr))
    }
    let VW = !1;
    const ZW = new WeakSet;
    var dW = or(6254),
      RW = or(6822);
    const gW = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let XW = !1;
    const nW = new WeakSet,
      SW = new WeakMap,
      EW = new WeakMap,
      BW = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let NW = 0,
      UW = !1,
      zW = null,
      DW = {
        draws: 0,
        faces: 0
      };

    function pW(rr) {
      const Wr = globalThis[rr];
      return null === Wr || void 0 === Wr ? void 0 : Wr.prototype
    }

    function KW(rr) {
      return rr && "function" === typeof rr[Symbol.iterator] ? [...rr].sort().join(" ") : ""
    }

    function LW(rr, Wr) {
      const or = null !== rr && void 0 !== rr ? rr : {},
        mr = null !== Wr && void 0 !== Wr ? Wr : Object.keys(Object.getPrototypeOf(or)).concat(Object.keys(or));
      return [...new Set(mr)].filter((rr => "number" === typeof or[rr])).map((rr => `${rr} ${String(or[rr])}`)).join(", ")
    }

    function lW(rr, Wr) {
      var or;
      const mr = null !== (or = Wr.vertex) && void 0 !== or ? or : {};
      if (mr.module && nW.has(mr.module)) {
        var xr;
        const or = String(null !== (xr = mr.entryPoint) && void 0 !== xr ? xr : "");
        if (or.startsWith("vs_packed") && SW.set(rr, or), !UW) {
          var Vr, Zr, dr, Rr, gr;
          UW = !0;
          const rr = null !== (Vr = Wr.depthStencil) && void 0 !== Vr ? Vr : {},
            mr = null !== (Zr = Wr.multisample) && void 0 !== Zr ? Zr : {},
            xr = String(null !== (dr = rr.depthCompare) && void 0 !== dr ? dr : "");
          pr(`WebGPU terrain pipeline ${or}: depth ${String(null!==(Rr=rr.format)&&void 0!==Rr?Rr:"none")} ${xr}${xr.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(gr=mr.count)&&void 0!==gr?gr:1)}`)
        }
      }
    }

    function QW(rr) {
      (0, vr.j)(rr, "setPipeline", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return EW.set(this, or[0]), (0, vr.i)(rr, this, or)
      }));
      for (const Wr of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, vr.j)(rr, Wr, (rr => function() {
        const or = EW.get(this),
          mr = or ? SW.get(or) : void 0;
        for (var xr = arguments.length, Vr = new Array(xr), Zr = 0; Zr < xr; Zr++) Vr[Zr] = arguments[Zr];
        return void 0 !== mr && FW(Wr, mr, Vr), (0, vr.i)(rr, this, Vr)
      }))
    }

    function FW(rr, Wr, or) {
      var mr;
      (DW.draws++, "draw" === rr || "drawIndexed" === rr) && (DW.faces += or[0] * (null !== (mr = or[1]) && void 0 !== mr ? mr : 1) / 6);
      if (null !== zW && zW.length < vr.g) {
        const mr = ("draw" === rr ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === rr ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Wr, mr) => {
          const xr = rr.endsWith("Indirect") ? or[1] : or[mr];
          return `${Wr} ${String(null!==xr&&void 0!==xr?xr:"instances"===Wr?1:0)}`
        }));
        zW.push(`  ${Wr} ${rr} ${mr.join(" ")}`)
      }
    }

    function aW() {
      if (XW || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      XW = !0, (0, vr.j)(pW("GPU"), "requestAdapter", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return (0, vr.i)(rr, this, or).then((rr => {
          var Wr;
          rr ? function(rr) {
            var Wr;
            const or = null !== (Wr = rr.info) && void 0 !== Wr ? Wr : {};
            pr(`WebGPU adapter ${["vendor","architecture","device","description"].map((rr=>{var Wr;return`${rr} "${String(null!==(Wr=or[rr])&&void 0!==Wr?Wr:"")}"`})).join(" ")}${rr.isFallbackAdapter?" (fallback)":""}`), pr(`WebGPU adapter features ${KW(rr.features)}`), pr(`WebGPU adapter limits ${LW(rr.limits,gW)}`), Kr(`WebGPU adapter all limits ${LW(rr.limits,null)}`)
          }(rr) : pr(`WebGPU requestAdapter(${JSON.stringify(null!==(Wr=or[0])&&void 0!==Wr?Wr:{})}) gave none`);
          return rr
        }))
      })), (0, vr.j)(pW("GPUAdapter"), "requestDevice", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return (0, vr.i)(rr, this, or).then((rr => (function(rr) {
          pr(`WebGPU device features ${KW(rr.features)}`), pr(`WebGPU device limits ${LW(rr.limits,gW)}`), rr.addEventListener("uncapturederror", (rr => {
            if (BW.uncaptured < vr.e) {
              var Wr, or, mr;
              BW.uncaptured++;
              const xr = rr.error;
              pr(`WebGPU uncaptured ${null!==(Wr=null===xr||void 0===xr||null===(or=xr.constructor)||void 0===or?void 0:or.name)&&void 0!==Wr?Wr:"error"}: ${Lr(String(null!==(mr=null===xr||void 0===xr?void 0:xr.message)&&void 0!==mr?mr:""),600)}`)
            }
          }));
          const Wr = rr.lost;
          null === Wr || void 0 === Wr || Wr.then((rr => {
            var Wr;
            pr(`WebGPU device lost (${String(rr.reason)}): ${Lr(String(null!==(Wr=rr.message)&&void 0!==Wr?Wr:""),600)}`)
          }))
        }(rr), rr)), (rr => {
          throw pr(`WebGPU requestDevice failed: ${String(rr)}`), rr
        }))
      }));
      const rr = pW("GPUDevice");
      (0, vr.j)(rr, "createShaderModule", (rr => function() {
        for (var Wr, or, mr = arguments.length, xr = new Array(mr), Vr = 0; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
        const Zr = (0, vr.i)(rr, this, xr);
        return function(rr, Wr) {
          const or = Wr.includes("decodeQuad");
          or && nW.add(rr);
          const mr = rr.getCompilationInfo;
          null === mr || void 0 === mr || mr.call(rr).then((rr => {
            if (0 === rr.messages.length && !or) return;
            const Wr = {};
            for (const or of rr.messages) {
              var mr;
              Wr[String(or.type)] = (null !== (mr = Wr[String(or.type)]) && void 0 !== mr ? mr : 0) + 1
            }
            const xr = rr.messages.map((rr => `${String(rr.type)} ${String(rr.lineNum)}:${String(rr.linePos)} ${String(rr.message)}`)).join("\n");
            BW.compile < vr.e && (BW.compile++, pr(`WebGPU ${or?"terrain ":""}shader module compiled: ${JSON.stringify(Wr)}${xr?` first: ${Lr(xr.split("\n")[0],300)}`:""}`)), xr && Kr(`WebGPU shader module messages:\n${Lr(xr)}`)
          }))
        }(Zr, String(null !== (Wr = (null !== (or = xr[0]) && void 0 !== or ? or : {}).code) && void 0 !== Wr ? Wr : "")), Zr
      })), (0, vr.j)(rr, "createRenderPipeline", (rr => function() {
        for (var Wr, or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        const Vr = (0, vr.i)(rr, this, mr);
        return lW(Vr, null !== (Wr = mr[0]) && void 0 !== Wr ? Wr : {}), Vr
      })), (0, vr.j)(rr, "createRenderPipelineAsync", (rr => function() {
        for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
        return (0, vr.i)(rr, this, or).then((rr => {
          var Wr;
          return lW(rr, null !== (Wr = or[0]) && void 0 !== Wr ? Wr : {}), rr
        }), (rr => {
          var Wr;
          throw function(rr, Wr) {
            var or, mr, xr;
            if (BW.rejected >= vr.e) return;
            BW.rejected++;
            const {
              reason: Vr,
              message: Zr
            } = null !== Wr && void 0 !== Wr ? Wr : {}, dr = String(null !== (or = (null !== (mr = rr.vertex) && void 0 !== mr ? mr : {}).entryPoint) && void 0 !== or ? or : "");
            pr(`WebGPU pipeline "${String(null!==(xr=rr.label)&&void 0!==xr?xr:"")}" ${dr} rejected (${String(null!==Vr&&void 0!==Vr?Vr:"no reason")}): ${Lr(String(null!==Zr&&void 0!==Zr?Zr:Wr),600)}`)
          }(null !== (Wr = or[0]) && void 0 !== Wr ? Wr : {}, rr), rr
        }))
      })), (0, vr.j)(pW("GPUCanvasContext"), "configure", (rr => function() {
        for (var Wr, or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
        const Vr = null !== (Wr = mr[0]) && void 0 !== Wr ? Wr : {};
        var Zr, dr;
        NW++ < 3 && pr(`WebGPU canvas ${String(Vr.format)} ${String(null!==(Zr=Vr.colorSpace)&&void 0!==Zr?Zr:"srgb")} alpha ${String(null!==(dr=Vr.alphaMode)&&void 0!==dr?dr:"opaque")}`);
        return (0, vr.i)(rr, this, mr)
      })), QW(pW("GPURenderPassEncoder")), QW(pW("GPURenderBundleEncoder"))
    }
    const CW = 1e4,
      AW = 6e4,
      fW = 5e3,
      wW = 3e3,
      OW = 100;
    let kW = null,
      hW = !1,
      cW = {
        ...dW.d
      },
      bW = !1,
      GW = null,
      tW = 0,
      eW = () => {};
    const IW = new Promise((rr => {
      eW = rr
    }));

    function vW() {
      var rr;
      hW || (hW = !0, cW = Object.assign(window.bloxdRenderDebug ??= {
        ...dW.d
      }, {
        faceCull: "0" === (0, Vr.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (rr = (0, Vr.n)("adrenoProbe")) && void 0 !== rr ? rr : ""
      }), pr("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Mr || "undefined" === typeof window || (Mr = !0, "undefined" !== typeof WebGL2RenderingContext && rW(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && rW(WebGLRenderingContext.prototype, !1)), aW(), (0, Vr.e)("renderProbe", (() => {
        TW("console")
      })), HW(), setInterval(sW, fW))
    }

    function MW(rr) {
      var Wr, or;
      vW(), kW = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.backend) && void 0 !== Wr ? Wr : null;
      const mr = `, renderer param ${null!==(or=(0,Vr.n)("renderer"))&&void 0!==or?or:"none"}, faceCull ${"0"===cW.faceCull?"off (whole parts)":"on"}, adrenoProbe ${cW.adrenoProbe||"none"}`;
      pr(`${(0,RW.c)(rr)}${null===rr?"":mr}`)
    }

    function JW() {
      const rr = performance.now(),
        Wr = qW(IW, CW, AW).then((Wr => TW(`${Math.round((performance.now()-rr)/1e3)} s after playable${Wr?"":", no terrain drawn yet"}`)));
      (0, xr.d)(pr, (async () => {
        await Wr, await GW
      }))
    }
    async function qW(rr, Wr, or) {
      const xr = (0, mr.e)(or).then((() => !1));
      return await (0, mr.e)(Wr), Promise.race([rr.then((() => !0)), xr])
    }

    function HW() {
      requestAnimationFrame((() => {
        tW++, HW()
      }))
    }

    function uW() {
      var rr, Wr, or;
      if (bW) return;
      (bW = !0, pr(`renderer caps ${null!==(rr=cW.caps)&&void 0!==rr?rr:"(not noted)"}; terrain fetch ${null!==(Wr=cW.fetch)&&void 0!==Wr?Wr:"(not noted)"}`), cW.adrenoProbe) && pr(`adrenoProbe ${cW.adrenoProbe} asked; in force (storage fetch only): ${null!==(or=cW.probe)&&void 0!==or?or:"(not noted)"}`);
      const mr = Nr.G.context;
      if (mr) {
        for (const rr of function(rr) {
            var Wr;
            const or = [],
              mr = rr.getExtension("WEBGL_debug_renderer_info"),
              xr = mr ? rr.getParameter(mr.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Vr = mr ? rr.getParameter(mr.UNMASKED_RENDERER_WEBGL) : "(masked)";
            or.push(`GL ${String(rr.getParameter(rr.VERSION))} | ${String(rr.getParameter(rr.SHADING_LANGUAGE_VERSION))} | ${String(rr.getParameter(rr.VENDOR))} / ${String(rr.getParameter(rr.RENDERER))}`), or.push(`GL unmasked ${xr} / ${Vr}`);
            const Zr = [
              ["MAX_TEXTURE_SIZE", rr.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", rr.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", rr.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", rr.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", rr.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", rr.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", rr.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in rr && Zr.push(["MAX_UNIFORM_BLOCK_SIZE", rr.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", rr.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", rr.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", rr.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), or.push(`GL limits ${Zr.map((Wr=>{let[or,mr]=Wr;return`${or} ${String(rr.getParameter(mr))}`})).join(", ")}`);
            const dr = (Wr, or) => {
              const mr = rr.getShaderPrecisionFormat(Wr, rr.HIGH_FLOAT),
                xr = rr.getShaderPrecisionFormat(Wr, rr.HIGH_INT);
              return `${or} highp float ${mr?`${mr.rangeMin}/${mr.rangeMax}/${mr.precision}`:"?"} int ${xr?`${xr.rangeMin}/${xr.rangeMax}/${xr.precision}`:"?"}`
            };
            or.push(`GL precision ${dr(rr.VERTEX_SHADER,"VS")}, ${dr(rr.FRAGMENT_SHADER,"FS")}`);
            const Rr = rr.getContextAttributes();
            return or.push(`GL context ${JSON.stringify(Rr)} drawingBuffer ${rr.drawingBufferWidth}x${rr.drawingBufferHeight}${"drawingBufferFormat"in rr?` format 0x${Number(rr.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in rr?` ${String(rr.drawingBufferColorSpace)}`:""}`), or.push(`GL extensions ${(null!==(Wr=rr.getSupportedExtensions())&&void 0!==Wr?Wr:[]).join(" ")}`), or
          }(mr)) pr(rr);
        ! function() {
          if (!Nr.G.context) return;
          let rr = 0,
            Wr = 0;
          for (const [or, mr] of Nr.J) !mr.gl.isContextLost() && mr.gl.isProgram(or) && (Wr++, mW(mr.gl, or, mr), null !== mr.terrain && rr++);
          pr(`programs: ${Wr} live of ${Nr.J.length} linked, ${rr} packed terrain; CPU page copies ${Math.round(Nr.G.shadowBytes/1048576)} MiB (${Nr.G.uncopied} over budget)`)
        }()
      }
    }

    function TW(rr) {
      return GW ??= async function(rr) {
        uW(), "webgpu" === kW ? (YW(), "1" === cW.slotCheck && pr("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), cW.slotCheck = "1", await
          function(rr) {
            if (null !== zW) return Promise.resolve();
            const Wr = [];
            return zW = Wr, new Promise((or => {
              setTimeout((() => {
                zW = null, pr(`WebGPU draw ranges (${rr}): ${Wr.length} terrain draws recorded in a second (first ${vr.g}; bundles replay without new ones)`);
                for (const rr of Wr) pr(rr);
                or()
              }), 1e3)
            }))
          }(rr), await async function() {
            if (await (0, dW.h)(cW, "slotCheck", ["1"], wW, OW), "1" === cW.slotCheck) return void pr(`slot check: no answer in ${wW} ms (only the storage fetch has one; a later answer logs on its own)`);
            YW()
          }()) : await Ir(rr);
        pr(`check (${rr}) done: bloxdDebug.save() downloads it all`)
      }(rr).catch((Wr => {
        pr(`check (${rr}) failed: ${String(Wr)}`)
      })).finally((() => {
        GW = null
      })), GW
    }

    function YW() {
      void 0 !== cW.slotCheck && "1" !== cW.slotCheck && (pr(cW.slotCheck), delete cW.slotCheck)
    }

    function sW() {
      const rr = rr => tW ? (rr / tW).toFixed(1) : "0",
        Wr = function() {
          const rr = DW;
          return DW = {
            draws: 0,
            faces: 0
          }, rr
        }(),
        or = function() {
          const rr = Tr;
          return Tr = {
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
          }, rr
        }(),
        mr = function() {
          const rr = Yr;
          return Yr = {
            buffer: 0,
            texture: 0
          }, rr
        }();
      YW(), ("webgpu" === kW ? Wr.draws : or.inst.draws + or.tex.draws) > 0 && eW();
      const xr = "webgpu" === kW ? [`terrain ${rr(Wr.draws)} draws ${rr(Wr.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((rr => or[rr].draws > 0)).map((Wr => `${Wr} ${rr(or[Wr].draws)} draws ${rr(or[Wr].faces)} faces a frame`));
      pr(`${tW} frames: ${xr.join(", ")||"no draws"}; uploaded ${Math.round(mr.buffer/1024)} KiB to buffers, ${Math.round(mr.texture/1024)} KiB to data textures`), tW = 0
    }
  },
  6808: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Br,
      F: () => Kr,
      G: () => Lr,
      I: () => Fr,
      J: () => Dr,
      K: () => Vr,
      O: () => zr,
      R: () => pr,
      b: () => Rr,
      d: () => gr,
      e: () => Xr,
      g: () => mr,
      k: () => Nr,
      l: () => dr,
      n: () => nr,
      p: () => Sr,
      q: () => xr,
      r: () => Er,
      v: () => Ur,
      x: () => Zr
    });
    const mr = {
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
      xr = "_vs2fs_location0";

    function Vr(rr) {
      return rr.replace(`\nvec3 ${xr} = vec3(0);\n`, `\nout vec3 ${xr};\n`)
    }
    const Zr = 0,
      dr = 4,
      Rr = 6,
      gr = [0, 1, 2, 0, 2, 3],
      Xr = 2048,
      nr = 4,
      Sr = 256,
      Er = 64,
      Br = 268435456,
      Nr = 65536,
      Ur = /^#version [^\n]*\/\/ program (\S+)$/m;

    function zr(rr) {
      return null === rr.name ? `#${rr.id}` : `#${rr.id} ${rr.name}`
    }
    const Dr = [],
      pr = new WeakMap,
      Kr = new WeakMap,
      Lr = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let lr = 1;
    const Qr = new WeakMap;

    function Fr(rr) {
      if (null === rr) return 0;
      let Wr = Qr.get(rr);
      return void 0 === Wr && (Wr = lr++, Qr.set(rr, Wr)), Wr
    }
  },
  6817: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      g: () => Vr,
      i: () => Zr,
      j: () => dr
    });
    var mr = or(6820);
    const xr = 20,
      Vr = 24,
      Zr = Reflect.apply;

    function dr(rr, Wr, or) {
      if (!rr) return;
      const xr = rr[Wr];
      if ("function" === typeof xr) {
        const Vr = or(xr);
        rr[Wr] = Vr, (0, mr.k)(Vr, xr)
      }
    }
  },
  6822: (rr, Wr, or) => {
    function mr(rr) {
      if (null === rr) return "backend: none picked (no renderer build)";
      const Wr = rr.adapter ? `${rr.adapter.vendor}/${rr.adapter.architecture}` : "none";
      return `backend ${rr.backend}: reason ${rr.reason}, source ${rr.source}, adapter ${Wr}`
    }
    or.d(Wr, {
      c: () => mr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);