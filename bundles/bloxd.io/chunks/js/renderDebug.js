export const id = 69;
export const ids = [69];
export const modules = {
  7607: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk
    });
    var rk = jk(21),
      Yk = jk(29),
      Qk = jk(1650),
      wk = jk(1720);
    const Tk = 3e4,
      ck = 1e3;

    function yk() {
      return "visible" === document.visibilityState && "inGame" === rk.c.get("gameState") && (0, Qk.A)()
    }

    function Uk(kk, Rk) {
      (0, wk.v)() || function(kk, Rk, jk) {
        let rk = 0;
        const Yk = setInterval((() => {
          Rk() && (rk += ck, rk >= kk && (clearInterval(Yk), jk()))
        }), ck)
      }(Tk, yk, (() => {
        Rk().then((() => {
          kk(`saved for the player after ${Tk/1e3} s of play`), (0, wk.H)(), Yk.l.EA("chat", {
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
  7602: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      installRenderDebug: () => iR,
      renderDebugPlayable: () => sR,
      startRenderDebug: () => VR,
      waitForDraw: () => uR
    });
    var rk = jk(2503),
      Yk = jk(7607),
      Qk = jk(1720);
    const wk = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Tk(kk) {
      return 7 & kk
    }

    function ck(kk) {
      return kk >>> 11 & 1
    }

    function yk(kk) {
      return [1 + (kk >>> 18 & 63), 1 + (kk >>> 24 & 63)]
    }

    function Uk(kk, Rk) {
      const [jk, , rk] = kk, Yk = Tk(rk), Qk = function(kk, Rk, jk) {
        return Rk + (1 === (22 >>> kk & 1) ? 4 - jk : jk) & 3
      }(Yk, ck(rk), Rk), wk = Yk >>> 1, [Uk, Ak] = yk(jk), Ck = 1 === Qk || 2 === Qk ? Uk : 0, Ek = Qk >= 2 ? Ak : 0, Gk = [63 & jk, jk >>> 6 & 63, jk >>> 12 & 63];
      return Gk[2 === wk ? 0 : 2] += Ck, Gk[1 === wk ? 0 : 1] += Ek, Gk[1] += function(kk, Rk, jk) {
        if (kk >>> 21 & 1) return 0;
        const rk = Rk >>> 1 !== 1;
        return (rk ? jk >= 2 : 2 === Rk) ? -(kk >>> 12 & 15) / 16 : rk ? (kk >>> 24 & 15) / 16 : 0
      }(rk, Yk, Qk), Gk
    }

    function Ak(kk) {
      const Rk = Math.max(...yk(kk[0]));
      return 1 === Rk ? "1" : Rk <= 4 ? "2-4" : Rk <= 16 ? "5-16" : "17-64"
    }
    const Ck = 16;

    function Ek(kk) {
      let Rk = 2166136261;
      for (let jk = 0; jk < kk.length; jk++) Rk = Math.imul(Rk ^ kk[jk], 16777619);
      return Rk >>> 0
    }

    function Gk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const rk = Math.max(0, Rk - jk),
        Yk = Math.min(kk.length, Rk + jk),
        Qk = [];
      for (let wk = rk; wk < Yk; wk++) {
        const jk = kk[wk].toString(16).padStart(2, "0");
        Qk.push(wk === Rk ? `[${jk}]` : jk)
      }
      return Qk.join(" ")
    }
    var Lk = jk(7610);
    class Dk {
      constructor(kk, Rk) {
        this.print = kk, this.now = Rk, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.DA = [], this.dropped = 0
      }
      line(kk) {
        const Rk = this.now();
        if (Rk - this.second >= 1e3 && (this.second = Rk, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(kk);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${kk} (the last line here: the rest go to bloxdDebug.save())` : kk)
      }
      keep(kk) {
        this.sections++, this.store(kk)
      }
      store(kk) {
        this.DA.push(`${new Date(Date.now()).toISOString()} ${kk}`), this.DA.length > 2e4 && (this.DA.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.DA].join("\n")
      }
    }
    let bk = null;

    function Bk() {
      if (null === bk) {
        const kk = new Dk((kk => {
          (0, Qk.k)("render", kk)
        }), (() => performance.now()));
        (0, Qk.j)("render", (() => kk.dump())), bk = kk
      }
      return bk
    }

    function Ik(kk) {
      Bk().line(kk)
    }

    function dk(kk) {
      Bk().keep(kk)
    }

    function lk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return kk.length <= Rk ? kk : `${kk.slice(0,Rk)}... (${kk.length-Rk} more characters)`
    }

    function Sk(kk, Rk, jk, rk, Yk, Qk) {
      const wk = Lk.L.pendingCheck;
      if (null === wk) return;
      const Tk = "undefined" !== typeof WebGL2RenderingContext && kk instanceof WebGL2RenderingContext,
        ck = {
          gl: kk,
          program: jk,
          call: rk,
          AC: Yk,
          instances: Qk,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (wk.draws.push(ck), Tk) try {
        const rk = function(kk) {
          const Rk = [],
            jk = new Map,
            rk = Math.min(16, kk.getParameter(Lk.i.MAX_VERTEX_ATTRIBS));
          for (let Yk = 0; Yk < rk; Yk++) {
            if (!kk.getVertexAttrib(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const rk = kk.getVertexAttrib(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Qk = kk.getVertexAttribOffset(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_POINTER),
              wk = kk.getVertexAttrib(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_STRIDE),
              Tk = kk.getVertexAttrib(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_SIZE),
              ck = kk.getVertexAttrib(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_TYPE),
              yk = "VERTEX_ATTRIB_ARRAY_INTEGER" in kk && kk.getVertexAttrib(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_INTEGER),
              Uk = "VERTEX_ATTRIB_ARRAY_DIVISOR" in kk ? kk.getVertexAttrib(Yk, Lk.i.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            jk.set(Yk, {
              buffer: rk,
              offset: Qk,
              stride: wk
            }), Rk.push(`@${Yk} buf#${(0,Lk.M)(rk)} +${Qk} stride ${wk} ${Tk}x0x${ck.toString(16)}${yk?" int":""} div ${Uk}`)
          }
          return {
            lines: Rk,
            byLocation: jk
          }
        }(kk);
        if (ck.attributes = rk.lines, "inst" === jk.terrain) {
          const {
            group: Yk,
            chunk: Tk
          } = function(kk, Rk, jk) {
            const rk = Rk.get(Lk.b),
              Yk = kk.getVertexAttrib(Lk.b, Lk.i.CURRENT_VERTEX_ATTRIB),
              Qk = rk ? `+${rk.offset}` : Yk ? Array.from(Yk).slice(0, 3).join(",") : "?";
            let wk = jk.groups.get(Qk);
            return void 0 === wk && (wk = jk.groups.size, jk.groups.set(Qk, wk)), {
              group: wk,
              chunk: Qk
            }
          }(kk, rk.byLocation, wk);
          ck.group = Yk, ck.chunk = Tk;
          for (const kk of [Lk.F, Lk.q]) {
            var yk;
            const Rk = null === (yk = rk.byLocation.get(kk)) || void 0 === yk ? void 0 : yk.buffer;
            Rk && ck.pages.push({
              kind: "buf",
              buffer: Rk
            })
          }! function(kk, Rk, jk, rk, Yk, Qk, wk) {
            const Tk = rk.get(Lk.F),
              ck = wk.parts.get(Qk);
            if (void 0 === ck && wk.parts.size >= Lk.t) return;
            const yk = Math.min(Yk, Lk.C, Lk.w - (null !== ck && void 0 !== ck ? ck : 0));
            if (null === Tk || void 0 === Tk || !Tk.buffer || yk <= 0) return;
            const Uk = qk(kk, Rk, jk);
            if (!Uk) return;
            const Ak = Tk.stride || 12,
              Ck = zk(kk, Tk.buffer, Tk.offset, (yk - 1) * Ak + 12),
              Ek = new DataView(Ck.buffer),
              Gk = function(kk, Rk) {
                const jk = function(kk) {
                    const Rk = Zk.get(kk);
                    if (void 0 !== Rk && (null === Rk || kk.isProgram(Rk))) return Rk;
                    Lk.L.inProbe = !0;
                    let jk = null;
                    try {
                      jk = nk(kk, Fk, Hk, "fed", "the record feed")
                    } finally {
                      Lk.L.inProbe = !1
                    }
                    return Zk.set(kk, jk), jk
                  }(kk),
                  rk = jk ? pk(kk, jk, Rk, (() => {
                    kk.drawArraysInstanced(Lk.i.POINTS, 0, 1, Rk)
                  }), "decode probe input (the record feed)") : null;
                return rk ? new Uint32Array(rk.buffer) : null
              }(kk, yk);
            Gk || wk.fed.failed++;
            const Dk = pk(kk, Uk, 4 * yk, (() => {
              kk.drawArraysInstanced(Lk.i.POINTS, 0, 4, yk)
            }));
            if (!Dk) return;
            wk.parts.set(Qk, (null !== ck && void 0 !== ck ? ck : 0) + yk);
            for (let Lk = 0; Lk < yk; Lk++) {
              const kk = Lk * Ak,
                Rk = [Ek.getUint32(kk, !0), Ek.getUint32(kk + 4, !0), Ek.getUint32(kk + 8, !0)],
                jk = Gk ? [Gk[3 * Lk], Gk[3 * Lk + 1], Gk[3 * Lk + 2]] : Rk;
              Gk && (wk.fed.records++, jk.some(((kk, jk) => kk !== Rk[jk])) && (wk.fed.differing++, wk.fed.first.length < 8 && wk.fed.first.push(`part ${Qk} instance ${Lk}: fed ${jk.map(Nk).join(" ")} buffer ${Rk.map(Nk).join(" ")}`)));
              for (let rk = 0; rk < 4; rk++) {
                const kk = 3 * (4 * Lk + rk);
                wk.vertices.push({
                  record: jk,
                  slot: rk,
                  group: Qk,
                  gpu: [Dk[kk], Dk[kk + 1], Dk[kk + 2]]
                })
              }
            }
          }(kk, Rk, jk, rk.byLocation, Qk, Yk, wk)
        } else {
          const rk = tk(kk, Rk, 16),
            Qk = tk(kk, Rk, 8);
          for (const kk of [rk, Qk]) kk && ck.pages.push({
            kind: "tex",
            texture: kk
          });
          rk && function(kk, Rk, jk, rk, Yk, Qk) {
            if (Qk.parts.size >= Lk.t) return;
            const wk = qk(kk, Rk, jk);
            if (!wk) return;
            let Tk = 6 * Lk.w;
            const ck = [];
            for (const [Ek, Gk] of Yk) {
              const kk = Math.min(Gk, Tk, Math.max(6, 6 * Math.floor(Lk.w / Yk.length)));
              kk > 0 && (ck.push([Ek, kk]), Tk -= kk)
            }
            const yk = ck.reduce(((kk, Rk) => {
                let [, jk] = Rk;
                return kk + jk
              }), 0),
              Uk = pk(kk, wk, yk, (() => {
                for (const [Rk, jk] of ck) kk.drawArrays(Lk.i.POINTS, Rk, jk)
              }));
            if (!Uk) return;
            let Ak = 0;
            for (const [Ek, Gk] of ck) {
              const Rk = Math.floor(Ek / 6),
                jk = Math.floor((Ek + Gk - 1) / 6) - Rk + 1,
                Yk = Xk(kk, rk, Lk.f, Rk, jk);
              for (let kk = Ek; kk < Ek + Gk; kk++, Ak++) {
                var Ck;
                const jk = 4 * (Math.floor(kk / 6) - Rk),
                  rk = [Yk[jk], Yk[jk + 1], Yk[jk + 2]];
                Qk.parts.set(Yk[jk + 3], (null !== (Ck = Qk.parts.get(Yk[jk + 3])) && void 0 !== Ck ? Ck : 0) + (kk % 6 === 0 ? 1 : 0)), Qk.vertices.push({
                  record: rk,
                  slot: Lk.c[kk % 6],
                  group: Yk[jk + 3],
                  gpu: [Uk[3 * Ak], Uk[3 * Ak + 1], Uk[3 * Ak + 2]]
                })
              }
            }
          }(kk, Rk, jk, rk, Yk, wk)
        }
      } catch (Uk) {
        Ik(`decode probe failed on program ${(0,Lk.T)(jk)}: ${String(Uk)}`)
      }
    }

    function qk(kk, Rk, jk) {
      if (void 0 !== jk.probe) return jk.probe && Kk(kk, Rk, jk.probe), jk.probe;
      jk.probe = null, Lk.L.inProbe = !0;
      try {
        jk.probe = function(kk, Rk) {
          return nk(kk, (0, Lk.Q)(Rk.vertex), Rk.fragment, Lk.y, `program ${(0,Lk.T)(Rk)}'s twin`)
        }(kk, jk)
      } finally {
        Lk.L.inProbe = !1
      }
      return jk.probe && Kk(kk, Rk, jk.probe), jk.probe
    }

    function nk(kk, Rk, jk, rk, Yk) {
      const Qk = [kk.createShader(Lk.i.VERTEX_SHADER), kk.createShader(Lk.i.FRAGMENT_SHADER)],
        wk = kk.createProgram();
      if (!wk || !Qk[0] || !Qk[1]) return null;
      kk.shaderSource(Qk[0], Rk), kk.shaderSource(Qk[1], jk);
      for (const ck of Qk) kk.compileShader(ck), kk.attachShader(wk, ck);
      kk.transformFeedbackVaryings(wk, [rk], Lk.i.INTERLEAVED_ATTRIBS), kk.linkProgram(wk);
      for (const ck of Qk) kk.deleteShader(ck);
      var Tk;
      return kk.getProgramParameter(wk, Lk.i.LINK_STATUS) ? wk : (Ik(`decode probe: ${Yk} failed to link: ${lk(null!==(Tk=kk.getProgramInfoLog(wk))&&void 0!==Tk?Tk:"",300)}`), kk.deleteProgram(wk), null)
    }

    function Kk(kk, Rk, jk) {
      const rk = kk.getProgramParameter(Rk, Lk.i.ACTIVE_UNIFORM_BLOCKS);
      for (let Tk = 0; Tk < rk; Tk++) {
        const rk = kk.getActiveUniformBlockName(Rk, Tk),
          Yk = null === rk ? Lk.i.INVALID_INDEX : kk.getUniformBlockIndex(jk, rk);
        Yk !== Lk.i.INVALID_INDEX && kk.uniformBlockBinding(jk, Yk, kk.getActiveUniformBlockParameter(Rk, Tk, Lk.i.UNIFORM_BLOCK_BINDING))
      }
      const Yk = kk.getParameter(Lk.i.CURRENT_PROGRAM);
      kk.useProgram(jk);
      const Qk = kk.getProgramParameter(Rk, Lk.i.ACTIVE_UNIFORMS),
        wk = kk.getActiveUniforms(Rk, [...Array(Qk).keys()], Lk.i.UNIFORM_BLOCK_INDEX);
      for (let Tk = 0; Tk < Qk; Tk++) {
        const rk = kk.getActiveUniform(Rk, Tk);
        if (!rk || -1 !== wk[Tk]) continue;
        const Yk = rk.name.replace(/\[0\]$/, "");
        for (let Qk = 0; Qk < rk.size; Qk++) {
          const wk = rk.size > 1 ? `${Yk}[${Qk}]` : rk.name,
            Tk = kk.getUniformLocation(Rk, wk),
            ck = kk.getUniformLocation(jk, wk);
          Tk && ck && ak(kk, ck, rk.type, kk.getUniform(Rk, Tk))
        }
      }
      kk.useProgram(Yk)
    }

    function ak(kk, Rk, jk, rk) {
      const Yk = ArrayBuffer.isView(rk) ? Array.from(rk) : [Number(rk)];
      switch (jk) {
        case Lk.i.FLOAT:
          return void kk.uniform1f(Rk, Yk[0]);
        case Lk.i.FLOAT_VEC2:
          return void kk.uniform2fv(Rk, Yk);
        case Lk.i.FLOAT_VEC3:
          return void kk.uniform3fv(Rk, Yk);
        case Lk.i.FLOAT_VEC4:
          return void kk.uniform4fv(Rk, Yk);
        case Lk.i.FLOAT_MAT3:
          return void kk.uniformMatrix3fv(Rk, !1, Yk);
        case Lk.i.FLOAT_MAT4:
          return void kk.uniformMatrix4fv(Rk, !1, Yk);
        case Lk.i.UNSIGNED_INT:
          return void kk.uniform1ui(Rk, Yk[0]);
        case Lk.i.UNSIGNED_INT_VEC2:
          return void kk.uniform2uiv(Rk, Yk);
        case Lk.i.UNSIGNED_INT_VEC3:
          return void kk.uniform3uiv(Rk, Yk);
        case Lk.i.UNSIGNED_INT_VEC4:
          return void kk.uniform4uiv(Rk, Yk);
        case Lk.i.INT_VEC2:
          return void kk.uniform2iv(Rk, Yk);
        case Lk.i.INT_VEC3:
          return void kk.uniform3iv(Rk, Yk);
        case Lk.i.INT_VEC4:
          return void kk.uniform4iv(Rk, Yk);
        default:
          kk.uniform1i(Rk, Yk[0])
      }
    }

    function pk(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Qk = kk.getParameter(Lk.i.CURRENT_PROGRAM),
        wk = kk.getParameter(Lk.i.TRANSFORM_FEEDBACK_BINDING),
        Tk = kk.getParameter(Lk.i.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        ck = kk.getParameter(Lk.i.COPY_READ_BUFFER_BINDING),
        yk = kk.isEnabled(Lk.i.RASTERIZER_DISCARD),
        Uk = kk.createTransformFeedback(),
        Ak = kk.createBuffer();
      Lk.L.inProbe = !0;
      try {
        const Qk = kk.getError();
        Qk !== Lk.i.NO_ERROR && Ik(`GL error 0x${Qk.toString(16)} pending before the decode probe (the renderer's)`), kk.useProgram(Rk), kk.bindTransformFeedback(Lk.i.TRANSFORM_FEEDBACK, Uk), kk.bindBuffer(Lk.i.TRANSFORM_FEEDBACK_BUFFER, Ak), kk.bufferData(Lk.i.TRANSFORM_FEEDBACK_BUFFER, 12 * jk, Lk.i.STREAM_READ), kk.bindBufferBase(Lk.i.TRANSFORM_FEEDBACK_BUFFER, 0, Ak), kk.enable(Lk.i.RASTERIZER_DISCARD), kk.beginTransformFeedback(Lk.i.POINTS), rk(), kk.endTransformFeedback(), kk.bindBufferBase(Lk.i.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const wk = kk.getError();
        if (wk !== Lk.i.NO_ERROR) return Ik(`${Yk}: GL error 0x${wk.toString(16)} on the feedback draw`), null;
        const Tk = new Float32Array(3 * jk);
        return kk.bindBuffer(Lk.i.COPY_READ_BUFFER, Ak), kk.getBufferSubData(Lk.i.COPY_READ_BUFFER, 0, Tk), Tk
      } finally {
        yk || kk.disable(Lk.i.RASTERIZER_DISCARD), kk.bindTransformFeedback(Lk.i.TRANSFORM_FEEDBACK, wk), kk.bindBuffer(Lk.i.TRANSFORM_FEEDBACK_BUFFER, Tk), kk.bindBuffer(Lk.i.COPY_READ_BUFFER, ck), kk.deleteTransformFeedback(Uk), kk.deleteBuffer(Ak), kk.useProgram(Qk), Lk.L.inProbe = !1
      }
    }

    function zk(kk, Rk, jk, rk) {
      const Yk = kk.getParameter(Lk.i.COPY_READ_BUFFER_BINDING),
        Qk = new Uint8Array(rk);
      return kk.bindBuffer(Lk.i.COPY_READ_BUFFER, Rk), kk.getBufferSubData(Lk.i.COPY_READ_BUFFER, jk, Qk), kk.bindBuffer(Lk.i.COPY_READ_BUFFER, Yk), Qk
    }
    const Fk = `#version 300 es\nlayout(location = ${Lk.F}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Hk = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Zk = new WeakMap;

    function tk(kk, Rk, jk) {
      const rk = kk.getProgramParameter(Rk, Lk.i.ACTIVE_UNIFORMS),
        Yk = kk.getParameter(Lk.i.ACTIVE_TEXTURE);
      try {
        for (let Yk = 0; Yk < rk; Yk++) {
          const rk = kk.getActiveUniform(Rk, Yk);
          if ((null === rk || void 0 === rk ? void 0 : rk.type) !== Lk.i.UNSIGNED_INT_SAMPLER_2D) continue;
          const Qk = kk.getUniformLocation(Rk, rk.name),
            wk = Qk ? kk.getUniform(Rk, Qk) : -1;
          if (wk < 0) continue;
          kk.activeTexture(Lk.i.TEXTURE0 + wk);
          const Tk = kk.getParameter(Lk.i.TEXTURE_BINDING_2D);
          if (Tk && Lk.I.get(Tk) === jk) return Tk
        }
        return null
      } finally {
        kk.activeTexture(Yk)
      }
    }

    function Xk(kk, Rk, jk, rk, Yk) {
      const Qk = new Uint32Array(4 * Yk),
        wk = kk.getParameter(Lk.i.READ_FRAMEBUFFER_BINDING),
        Tk = kk.createFramebuffer();
      kk.bindFramebuffer(Lk.i.READ_FRAMEBUFFER, Tk), kk.framebufferTexture2D(Lk.i.READ_FRAMEBUFFER, Lk.i.COLOR_ATTACHMENT0, Lk.i.TEXTURE_2D, Rk, 0);
      try {
        let Rk = 0;
        for (; Rk < Yk;) {
          const wk = rk + Rk,
            Tk = wk % jk,
            ck = Math.min(Yk - Rk, jk - Tk);
          kk.readPixels(Tk, Math.floor(wk / jk), ck, 1, Lk.i.RGBA_INTEGER, Lk.i.UNSIGNED_INT, Qk.subarray(4 * Rk, 4 * (Rk + ck))), Rk += ck
        }
      } finally {
        kk.bindFramebuffer(Lk.i.READ_FRAMEBUFFER, wk), kk.deleteFramebuffer(Tk)
      }
      return Qk
    }

    function xk(kk, Rk, jk) {
      let rk = 0,
        Yk = 0;
      for (let ck = 0; ck < Rk.bytes.length; ck += Lk.m) {
        rk++;
        const kk = Math.min(ck + Lk.m, Rk.bytes.length);
        Ek(Rk.bytes.subarray(ck, kk)) !== Ek(jk.subarray(ck, kk)) && Yk++
      }
      const Qk = `${kk} ${Rk.bytes.length} B cpu ${Ek(Rk.bytes).toString(16)} gpu ${Ek(jk).toString(16)}, ${Yk}/${rk} blocks differ${Rk.missed?`, ${Rk.missed} GPU-side writes uncopied`:""}`;
      if (0 === Yk) return Qk;
      const {
        count: wk,
        offsets: Tk
      } = function(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const rk = Math.min(kk.length, Rk.length);
        let Yk = Math.abs(kk.length - Rk.length);
        const Qk = [];
        for (let wk = 0; wk < rk; wk++) kk[wk] !== Rk[wk] && (Yk++, Qk.length < jk && Qk.push(wk));
        return {
          count: Yk,
          offsets: Qk
        }
      }(Rk.bytes, jk);
      return dk([`${Qk}: ${wk} bytes differ`, ...Tk.map((kk => `  +${kk}: cpu ${Gk(Rk.bytes,kk)} | gpu ${Gk(jk,kk)}`))].join("\n")), `${Qk}: ${wk} bytes differ, first at ${Tk.join(", ")} (context in the saved file)`
    }

    function Jk(kk) {
      if (0 === kk.vertices.length) return void Ik(`decode probe (${kk.reason}): no terrain draw probed (${kk.draws.length} seen)`);
      const Rk = function(kk) {
          const Rk = new Map;
          for (const rk of kk) {
            const kk = Rk.get(rk.group);
            kk ? kk.push(rk) : Rk.set(rk.group, [rk])
          }
          const jk = {
            vertices: kk.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [rk, Yk] of Rk) {
            const kk = new Map,
              Rk = Yk.map((Rk => {
                const jk = Uk(Rk.record, Rk.slot),
                  rk = [Rk.gpu[0] - jk[0], Rk.gpu[1] - jk[1], Rk.gpu[2] - jk[2]],
                  Yk = rk.map((kk => Math.round(64 * kk))).join(","),
                  Qk = kk.get(Yk);
                return Qk ? Qk.count++ : kk.set(Yk, {
                  count: 1,
                  offset: rk
                }), jk
              }));
            let Qk = [0, 0, 0],
              wk = 0;
            for (const jk of kk.values()) jk.count > wk && (wk = jk.count, Qk = jk.offset);
            jk.translations.set(rk, Qk), Yk.forEach(((kk, rk) => {
              var Yk;
              const wk = [Rk[rk][0] + Qk[0], Rk[rk][1] + Qk[1], Rk[rk][2] + Qk[2]];
              if (wk.every(((Rk, jk) => {
                  return rk = kk.gpu[jk], Yk = Rk, Math.abs(rk - Yk) <= Math.max(.001, 1e-6 * Math.abs(Yk));
                  var rk, Yk
                }))) return;
              jk.mismatches++, jk.byDirection[Tk(kk.record[2])]++, jk.byDiagonal[ck(kk.record[2])]++;
              const yk = Ak(kk.record);
              jk.byBand[yk] = (null !== (Yk = jk.byBand[yk]) && void 0 !== Yk ? Yk : 0) + 1, jk.first.length < Ck && jk.first.push({
                ...kk,
                expected: wk
              })
            }))
          }
          return jk
        }(kk.vertices),
        jk = Rk.byDirection.map(((kk, Rk) => kk ? `${wk[Rk]} ${kk}` : "")).filter(Boolean).join(" "),
        rk = Object.entries(Rk.byBand).map((kk => {
          let [Rk, jk] = kk;
          return `${Rk}: ${jk}`
        })).join(" ");
      if (Ik(`decode probe (${kk.reason}): ${Rk.mismatches}/${Rk.vertices} vertices differ from the CPU decode over ${kk.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Rk.mismatches ? ` by direction [${jk}] diagonal [0: ${Rk.byDiagonal[0]} 1: ${Rk.byDiagonal[1]}] extent [${rk}]` : "")), kk.fed.records > 0 || kk.fed.failed > 0) {
        Ik(`decode probe input: ${kk.fed.differing}/${kk.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (kk.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (kk.fed.failed ? `; the feed failed on ${kk.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Rk of kk.fed.first) Ik(`  ${Rk}`)
      }
      for (const Yk of Rk.first) {
        const [kk, Rk, jk] = Yk.record;
        Ik(`  mismatch part ${Yk.group} r0 ${kk.toString(16)} r1 ${Rk.toString(16)} r2 ${jk.toString(16)} slot ${Yk.slot} (${wk[Tk(jk)]}): expected ${Yk.expected.map(vk).join(",")} gpu ${Yk.gpu.map(vk).join(",")}`)
      }
      dk(`decode probe translations: ${[...Rk.translations].map((kk=>{let[Rk,jk]=kk;return`${Rk}: ${jk.map(vk).join(",")}`})).join("; ")}`)
    }

    function Nk(kk) {
      return kk.toString(16)
    }

    function vk(kk) {
      return Number.isInteger(kk) ? String(kk) : kk.toFixed(3)
    }

    function fk(kk) {
      return null !== Lk.L.pendingCheck ? Promise.resolve() : new Promise((Rk => {
        let jk = !1;
        const rk = {
          reason: kk,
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
        Lk.L.pendingCheck = rk;
        const Yk = () => {
            Lk.L.pendingCheck = null;
            try {
              ! function(kk) {
                Ik(`draw ranges (${kk.reason}): ${kk.terrainDraws} terrain draws in the frame, the first ${kk.draws.length} here`);
                for (const Rk of kk.draws) {
                  const kk = Rk.AC.slice(0, 8).map((kk => {
                      let [Rk, jk] = kk;
                      return `${Rk}+${jk}`
                    })).join(" "),
                    jk = Rk.AC.length > 8 ? ` (+${Rk.AC.length-8} ranges)` : "";
                  Ik(`  ${(0,Lk.T)(Rk.program)} ${Rk.program.terrain} ${Rk.call} ${kk}${jk} x${Rk.instances}${Rk.group>=0?` part ${Rk.group} chunk ${Rk.chunk}`:""} | ${Rk.attributes.join(" | ")}`)
                }
              }(rk), Jk(rk);
              rk.draws.some((kk => "undefined" !== typeof WebGL2RenderingContext && kk.gl instanceof WebGL2RenderingContext)) || 0 === rk.draws.length ? function(kk) {
                const Rk = [],
                  jk = new Map;
                for (const rk of kk)
                  if ("undefined" !== typeof WebGL2RenderingContext && rk.gl instanceof WebGL2RenderingContext)
                    for (const kk of rk.pages) jk.set("buf" === kk.kind ? kk.buffer : kk.texture, {
                      page: kk,
                      gl: rk.gl
                    });
                for (const [rk, {
                    page: Yk,
                    gl: Qk
                  }] of jk) {
                  const kk = Lk.V.get(rk);
                  if (!kk) {
                    Rk.push(`${Yk.kind}#${(0,Lk.M)(rk)}: no CPU copy (${Lk.L.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Yk.kind) {
                    Rk.push(xk(`buf#${kk.id}`, kk, zk(Qk, Yk.buffer, 0, kk.bytes.length)));
                    continue
                  }
                  const jk = Xk(Qk, Yk.texture, kk.width, 0, kk.width * kk.height),
                    wk = 16 === kk.texelBytes ? new Uint8Array(jk.buffer) : new Uint8Array(new Uint16Array(jk).buffer);
                  Rk.push(xk(`tex#${kk.id} (${16===kk.texelBytes?"records":"light"})`, kk, wk))
                }
                for (const rk of Rk) Ik(`page readback ${rk}`)
              }(rk.draws) : Ik("page readback: none on WebGL1 (no buffer readback)")
            } catch (kk) {
              Ik(`check failed: ${String(kk)}`)
            }
            Rk()
          },
          Qk = () => {
            if (rk.draws.length > 0 && !jk) return jk = !0, void setTimeout(Yk, 0);
            jk || requestAnimationFrame(Qk)
          };
        requestAnimationFrame(Qk), setTimeout((() => {
          jk || (jk = !0, Yk())
        }), 5e3)
      }))
    }
    var ik = jk(7617);
    let Vk = !1;
    const sk = new WeakMap,
      uk = new WeakMap,
      Pk = new WeakMap,
      mk = {
        gl: 0,
        lost: 0
      };
    let hk = {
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
      gk = {
        buffer: 0,
        texture: 0
      },
      ek = 0;

    function Wk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (kk instanceof ArrayBuffer) return new Uint8Array(kk, Rk, jk || void 0);
      if (!ArrayBuffer.isView(kk)) return null;
      const rk = "BYTES_PER_ELEMENT" in kk ? kk.BYTES_PER_ELEMENT : 1,
        Yk = kk.byteOffset + Rk * rk,
        Qk = jk ? jk * rk : kk.byteLength - Rk * rk;
      return new Uint8Array(kk.buffer, Yk, Math.max(0, Qk))
    }

    function Ok(kk, Rk) {
      const jk = function(kk) {
        switch (kk) {
          case Lk.i.ARRAY_BUFFER:
            return Lk.i.ARRAY_BUFFER_BINDING;
          case Lk.i.ELEMENT_ARRAY_BUFFER:
            return Lk.i.ELEMENT_ARRAY_BUFFER_BINDING;
          case Lk.i.COPY_READ_BUFFER:
            return Lk.i.COPY_READ_BUFFER_BINDING;
          case Lk.i.COPY_WRITE_BUFFER:
            return Lk.i.COPY_WRITE_BUFFER_BINDING;
          case Lk.i.UNIFORM_BUFFER:
            return Lk.i.UNIFORM_BUFFER_BINDING;
          case Lk.i.PIXEL_UNPACK_BUFFER:
            return Lk.i.PIXEL_UNPACK_BUFFER_BINDING;
          case Lk.i.TRANSFORM_FEEDBACK_BUFFER:
            return Lk.i.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Rk);
      return jk ? kk.getParameter(jk) : null
    }

    function Mk(kk) {
      const Rk = Lk.V.get(kk);
      Rk && (Lk.L.shadowBytes -= Rk.bytes.length, Lk.V.delete(kk))
    }

    function kR(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Mk(kk), Lk.L.shadowBytes + Rk > Lk.H ? Lk.L.uncopied++ : (Lk.L.shadowBytes += Rk, Lk.V.set(kk, {
        id: (0, Lk.M)(kk),
        bytes: new Uint8Array(Rk),
        width: jk,
        height: rk,
        texelBytes: Yk,
        missed: 0
      }))
    }

    function RR(kk, Rk) {
      for (const jk of ["deleteBuffer", "deleteTexture"])(0, ik.h)(kk, jk, (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return jk[0] && Mk(jk[0]), (0, ik.d)(kk, this, jk)
      }));
      (0, ik.h)(kk, "shaderSource", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return jk[0] && "string" === typeof jk[1] && sk.set(jk[0], jk[1]), (0, ik.d)(kk, this, jk)
      })), (0, ik.h)(kk, "attachShader", (kk => function() {
        for (var Rk, jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
        const Qk = rk[0],
          wk = null !== (Rk = uk.get(Qk)) && void 0 !== Rk ? Rk : [];
        return wk.push(rk[1]), uk.set(Qk, wk), (0, ik.d)(kk, this, rk)
      })), (0, ik.h)(kk, "linkProgram", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = (0, ik.d)(kk, this, jk);
        return Lk.L.inProbe || function(kk, Rk) {
          var jk, rk, Yk;
          "undefined" !== typeof HTMLCanvasElement && kk.canvas instanceof HTMLCanvasElement && function(kk) {
            if (TR.has(kk)) return;
            TR.add(kk);
            for (const Rk of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) kk.addEventListener(Rk, (kk => {
              mk.lost < ik.b && (mk.lost++, Ik(`${Rk}${"statusMessage"in kk?`: ${String(kk.statusMessage)}`:""}`))
            }))
          }(kk.canvas);
          Lk.L.context ??= kk;
          const Qk = null !== (jk = uk.get(Rk)) && void 0 !== jk ? jk : [];
          let wk = "",
            Tk = "";
          for (const Uk of Qk) {
            var ck;
            const kk = null !== (ck = sk.get(Uk)) && void 0 !== ck ? ck : "";
            /\bgl_Position\b/.test(kk) ? wk = kk : Tk = kk
          }
          const yk = {
            id: (0, Lk.M)(Rk),
            name: null !== (rk = null === (Yk = Lk.D.exec(wk)) || void 0 === Yk ? void 0 : Yk[1]) && void 0 !== rk ? rk : null,
            gl: kk,
            vertex: wk,
            fragment: Tk,
            terrain: rR(wk),
            checked: !1,
            firstDraw: !1
          };
          if (Pk.set(Rk, yk), Lk.P.push([Rk, yk]), null !== yk.terrain) {
            const Rk = Qk.map((Rk => {
              var jk;
              return null !== (jk = kk.getShaderInfoLog(Rk)) && void 0 !== jk ? jk : ""
            })).filter((kk => "" !== kk.trim()));
            Rk.length > 0 && dk(`program ${(0,Lk.T)(yk)} (${yk.terrain}) shader logs:\n${lk(Rk.join("\n"))}`)
          }
        }(this, jk[0]), Yk
      })), (0, ik.h)(kk, "bufferData", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = (0, ik.d)(kk, this, jk);
        if (!Lk.L.inProbe) {
          const kk = Ok(this, jk[0]);
          if (kk) {
            var Qk, wk, Tk;
            const Rk = "number" === typeof jk[1] ? null : Wk(jk[1], null !== (Qk = jk[3]) && void 0 !== Qk ? Qk : 0, null !== (wk = jk[4]) && void 0 !== wk ? wk : 0);
            var ck;
            if (kR(kk, "number" === typeof jk[1] ? jk[1] : null !== (Tk = null === Rk || void 0 === Rk ? void 0 : Rk.length) && void 0 !== Tk ? Tk : 0), Rk) null === (ck = Lk.V.get(kk)) || void 0 === ck || ck.bytes.set(Rk)
          }
        }
        return Yk
      })), (0, ik.h)(kk, "bufferSubData", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = (0, ik.d)(kk, this, jk);
        if (!Lk.L.inProbe) {
          var Qk, wk;
          const kk = Ok(this, jk[0]),
            Rk = kk ? Lk.V.get(kk) : void 0,
            rk = Wk(jk[2], null !== (Qk = jk[3]) && void 0 !== Qk ? Qk : 0, null !== (wk = jk[4]) && void 0 !== wk ? wk : 0);
          if (Rk && rk) {
            const kk = jk[1];
            Rk.bytes.set(rk.subarray(0, Math.max(0, Rk.bytes.length - kk)), kk), jR("buffer", Rk, kk, rk.length)
          }
        }
        return Yk
      })), Rk && ((0, ik.h)(kk, "copyBufferSubData", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = (0, ik.d)(kk, this, jk);
        if (!Lk.L.inProbe) {
          const [kk, Rk, rk, Yk, Qk] = jk, wk = Ok(this, kk), Tk = Ok(this, Rk), ck = wk ? Lk.V.get(wk) : void 0, yk = Tk ? Lk.V.get(Tk) : void 0;
          yk && (ck ? yk.bytes.set(ck.bytes.slice(rk, rk + Qk), Yk) : yk.missed++)
        }
        return Yk
      })), (0, ik.h)(kk, "texStorage2D", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = (0, ik.d)(kk, this, jk),
          [, , Qk, wk, Tk] = jk;
        if (!Lk.L.inProbe && (Qk === Lk.i.RGBA32UI || Qk === Lk.i.RGBA16UI)) {
          const kk = this.getParameter(Lk.i.TEXTURE_BINDING_2D),
            Rk = Qk === Lk.i.RGBA32UI ? 16 : 8;
          kk && (Lk.I.set(kk, Rk), kR(kk, wk * Tk * Rk, wk, Tk, Rk))
        }
        return Yk
      })), (0, ik.h)(kk, "texSubImage2D", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = (0, ik.d)(kk, this, jk);
        return !Lk.L.inProbe && jk.length >= 9 && jk[0] === Lk.i.TEXTURE_2D && 0 === jk[1] && function(kk, Rk) {
          var jk;
          const rk = kk.getParameter(Lk.i.TEXTURE_BINDING_2D),
            Yk = rk ? Lk.V.get(rk) : void 0;
          if (!Yk) return;
          const [, , Qk, wk, Tk, ck] = Rk;
          let yk = Wk(Rk[8], null !== (jk = Rk[9]) && void 0 !== jk ? jk : 0);
          if (null === yk && "number" === typeof Rk[8]) {
            const jk = Ok(kk, Lk.i.PIXEL_UNPACK_BUFFER),
              rk = jk ? Lk.V.get(jk) : void 0;
            yk = rk ? rk.bytes.subarray(Rk[8]) : null
          }
          if (null === yk) return void Yk.missed++;
          const Uk = kk.getParameter(Lk.i.UNPACK_ROW_LENGTH) || Tk,
            Ak = kk.getParameter(Lk.i.UNPACK_SKIP_ROWS),
            Ck = kk.getParameter(Lk.i.UNPACK_SKIP_PIXELS),
            Ek = Yk.texelBytes;
          for (let Gk = 0; Gk < ck; Gk++) {
            const kk = ((Ak + Gk) * Uk + Ck) * Ek,
              Rk = ((wk + Gk) * Yk.width + Qk) * Ek;
            Yk.bytes.set(yk.subarray(kk, kk + Tk * Ek), Rk)
          }
          jR("texture", Yk, (wk * Yk.width + Qk) * Ek, Tk * ck * Ek)
        }(this, jk), Yk
      })), (0, ik.h)(kk, "copyTexSubImage2D", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = jk[0] === Lk.i.TEXTURE_2D ? this.getParameter(Lk.i.TEXTURE_BINDING_2D) : null,
          Qk = Yk ? Lk.V.get(Yk) : void 0;
        return Qk && Qk.missed++, (0, ik.d)(kk, this, jk)
      })));
      for (const jk of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, ik.h)(kk, jk, (kk => function() {
        for (var Rk = arguments.length, rk = new Array(Rk), Yk = 0; Yk < Rk; Yk++) rk[Yk] = arguments[Yk];
        const Qk = (0, ik.d)(kk, this, rk);
        return Lk.L.inProbe || QR(this, jk, rk), Qk
      }));
      (0, ik.h)(kk, "getExtension", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        const Yk = (0, ik.d)(kk, this, jk);
        return Yk && "object" === typeof Yk && function(kk, Rk, jk) {
          const rk = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Rk in rk) || jk.bloxdRenderDebug) return;
          jk.bloxdRenderDebug = !0;
          for (const Yk of rk[Rk]) {
            const Rk = jk[Yk];
            "function" === typeof Rk && (jk[Yk] = function() {
              for (var rk = arguments.length, Qk = new Array(rk), wk = 0; wk < rk; wk++) Qk[wk] = arguments[wk];
              const Tk = (0, ik.d)(Rk, jk, Qk);
              return Lk.L.inProbe || QR(kk, Yk, Qk), Tk
            })
          }
        }(this, jk[0], Yk), Yk
      }))
    }

    function jR(kk, Rk, jk, rk) {
      gk[kk] += rk, ek < 32 && Rk.bytes.length >= 1 << 20 && (ek++, dk(`upload ${kk} #${Rk.id} +${jk} ${rk} B`))
    }

    function rR(kk) {
      if (!kk.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(kk) || /in uvec3 _p2vs_location0\b/.test(kk) ? "inst" : "tex"
    }

    function YR(kk, Rk, jk) {
      var rk;
      if (jk.checked) return;
      jk.checked = !0;
      const Yk = kk.getProgramParameter(Rk, Lk.i.LINK_STATUS),
        Qk = (null !== (rk = kk.getProgramInfoLog(Rk)) && void 0 !== rk ? rk : "").trim();
      var wk;
      null === jk.terrain && Yk || (Ik(`program ${(0,Lk.T)(jk)} ${null!==(wk=jk.terrain)&&void 0!==wk?wk:"other"} link ${Yk?"ok":"FAILED"}${Qk?`: ${lk(Qk,300)}`:""}`), Qk && dk(`program ${(0,Lk.T)(jk)} link log:\n${lk(Qk)}`))
    }

    function QR(kk, Rk, jk) {
      var rk;
      const Yk = kk.getParameter(Lk.i.CURRENT_PROGRAM),
        Qk = Yk ? Pk.get(Yk) : void 0;
      if (!Yk || !Qk) return;
      const wk = null !== (rk = Qk.terrain) && void 0 !== rk ? rk : "other",
        {
          AC: Tk,
          instances: ck
        } = function(kk, Rk) {
          switch (kk) {
            case "drawArrays":
              return {
                AC: [
                  [Rk[1], Rk[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                AC: [
                  [Rk[1], Rk[2]]
                ], instances: Rk[3]
              };
            case "drawElements":
              return {
                AC: [
                  [0, Rk[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                AC: [
                  [0, Rk[1]]
                ], instances: Rk[4]
              };
            case "multiDrawArraysWEBGL": {
              const kk = Rk[1],
                jk = Rk[3],
                rk = Rk[2],
                Yk = Rk[4],
                Qk = [];
              for (let wk = 0; wk < Rk[5]; wk++) Qk.push([kk[rk + wk], jk[Yk + wk]]);
              return {
                AC: Qk,
                instances: 1
              }
            }
            default:
              return {
                AC: [], instances: 0
              }
          }
        }(Rk, jk),
        yk = "inst" === Qk.terrain ? ck : Tk.reduce(((kk, Rk) => {
          let [, jk] = Rk;
          return kk + jk
        }), 0) / 6;
      if (hk[wk].draws++, hk[wk].faces += yk, null === Qk.terrain) return;
      if (Lk.L.context = kk, !Qk.firstDraw) {
        Qk.firstDraw = !0, YR(kk, Yk, Qk), wR || (wR = !0, Ik(function(kk) {
          var Rk;
          const jk = kk.getParameter(Lk.i.DEPTH_FUNC),
            rk = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Yk = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in kk && kk.getParameter(Lk.i.DRAW_FRAMEBUFFER_BINDING)) {
            const Rk = kk;
            Yk = Rk.getFramebufferAttachmentParameter(Lk.i.DRAW_FRAMEBUFFER, Lk.i.DEPTH_ATTACHMENT, Lk.i.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Rk.getFramebufferAttachmentParameter(Lk.i.DRAW_FRAMEBUFFER,Lk.i.DEPTH_ATTACHMENT,Lk.i.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Rk.getFramebufferAttachmentParameter(Lk.i.DRAW_FRAMEBUFFER,Lk.i.DEPTH_ATTACHMENT,Lk.i.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Qk = kk.getParameter(Lk.i.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Rk=rk[jk])&&void 0!==Rk?Rk:`0x${jk.toString(16)}`} clear ${Qk}${516===jk||518===jk?" (reverse-Z)":""}, samples ${String(kk.getParameter(Lk.i.SAMPLES))}, ${Yk}`
        }(kk)));
        const jk = kk.getError();
        jk !== Lk.i.NO_ERROR && mk.gl < ik.b && (mk.gl++, Ik(`GL error 0x${jk.toString(16)} after program ${(0,Lk.T)(Qk)}'s first terrain draw (${Rk})`))
      }
      const Uk = Lk.L.pendingCheck;
      null !== Uk && (Uk.terrainDraws++, Uk.draws.length < ik.c && Sk(kk, Yk, Qk, Rk, Tk, ck))
    }
    let wR = !1;
    const TR = new WeakSet;
    var cR = jk(6952),
      yR = jk(7630);
    const UR = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let AR = !1;
    const CR = new WeakSet,
      ER = new WeakMap,
      GR = new WeakMap,
      LR = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let DR = 0,
      bR = !1,
      BR = null,
      IR = {
        draws: 0,
        faces: 0
      };

    function dR(kk) {
      const Rk = globalThis[kk];
      return null === Rk || void 0 === Rk ? void 0 : Rk.prototype
    }

    function lR(kk) {
      return kk && "function" === typeof kk[Symbol.iterator] ? [...kk].sort().join(" ") : ""
    }

    function SR(kk, Rk) {
      const jk = null !== kk && void 0 !== kk ? kk : {},
        rk = null !== Rk && void 0 !== Rk ? Rk : Object.keys(Object.getPrototypeOf(jk)).concat(Object.keys(jk));
      return [...new Set(rk)].filter((kk => "number" === typeof jk[kk])).map((kk => `${kk} ${String(jk[kk])}`)).join(", ")
    }

    function qR(kk, Rk) {
      var jk;
      const rk = null !== (jk = Rk.vertex) && void 0 !== jk ? jk : {};
      if (rk.module && CR.has(rk.module)) {
        var Yk;
        const jk = String(null !== (Yk = rk.entryPoint) && void 0 !== Yk ? Yk : "");
        if (jk.startsWith("vs_packed") && ER.set(kk, jk), !bR) {
          var Qk, wk, Tk, ck, yk;
          bR = !0;
          const kk = null !== (Qk = Rk.depthStencil) && void 0 !== Qk ? Qk : {},
            rk = null !== (wk = Rk.multisample) && void 0 !== wk ? wk : {},
            Yk = String(null !== (Tk = kk.depthCompare) && void 0 !== Tk ? Tk : "");
          Ik(`WebGPU terrain pipeline ${jk}: depth ${String(null!==(ck=kk.format)&&void 0!==ck?ck:"none")} ${Yk}${Yk.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(yk=rk.count)&&void 0!==yk?yk:1)}`)
        }
      }
    }

    function nR(kk) {
      (0, ik.h)(kk, "setPipeline", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return GR.set(this, jk[0]), (0, ik.d)(kk, this, jk)
      }));
      for (const Rk of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, ik.h)(kk, Rk, (kk => function() {
        const jk = GR.get(this),
          rk = jk ? ER.get(jk) : void 0;
        for (var Yk = arguments.length, Qk = new Array(Yk), wk = 0; wk < Yk; wk++) Qk[wk] = arguments[wk];
        return void 0 !== rk && KR(Rk, rk, Qk), (0, ik.d)(kk, this, Qk)
      }))
    }

    function KR(kk, Rk, jk) {
      var rk;
      (IR.draws++, "draw" === kk || "drawIndexed" === kk) && (IR.faces += jk[0] * (null !== (rk = jk[1]) && void 0 !== rk ? rk : 1) / 6);
      if (null !== BR && BR.length < ik.c) {
        const rk = ("draw" === kk ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === kk ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Rk, rk) => {
          const Yk = kk.endsWith("Indirect") ? jk[1] : jk[rk];
          return `${Rk} ${String(null!==Yk&&void 0!==Yk?Yk:"instances"===Rk?1:0)}`
        }));
        BR.push(`  ${Rk} ${kk} ${rk.join(" ")}`)
      }
    }

    function aR() {
      if (AR || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      AR = !0, (0, ik.h)(dR("GPU"), "requestAdapter", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return (0, ik.d)(kk, this, jk).then((kk => {
          var Rk;
          kk ? function(kk) {
            var Rk;
            const jk = null !== (Rk = kk.info) && void 0 !== Rk ? Rk : {};
            Ik(`WebGPU adapter ${["vendor","architecture","device","description"].map((kk=>{var Rk;return`${kk} "${String(null!==(Rk=jk[kk])&&void 0!==Rk?Rk:"")}"`})).join(" ")}${kk.isFallbackAdapter?" (fallback)":""}`), Ik(`WebGPU adapter features ${lR(kk.features)}`), Ik(`WebGPU adapter limits ${SR(kk.limits,UR)}`), dk(`WebGPU adapter all limits ${SR(kk.limits,null)}`)
          }(kk) : Ik(`WebGPU requestAdapter(${JSON.stringify(null!==(Rk=jk[0])&&void 0!==Rk?Rk:{})}) gave none`);
          return kk
        }))
      })), (0, ik.h)(dR("GPUAdapter"), "requestDevice", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return (0, ik.d)(kk, this, jk).then((kk => (function(kk) {
          Ik(`WebGPU device features ${lR(kk.features)}`), Ik(`WebGPU device limits ${SR(kk.limits,UR)}`), kk.addEventListener("uncapturederror", (kk => {
            if (LR.uncaptured < ik.b) {
              var Rk, jk, rk;
              LR.uncaptured++;
              const Yk = kk.error;
              Ik(`WebGPU uncaptured ${null!==(Rk=null===Yk||void 0===Yk||null===(jk=Yk.constructor)||void 0===jk?void 0:jk.name)&&void 0!==Rk?Rk:"error"}: ${lk(String(null!==(rk=null===Yk||void 0===Yk?void 0:Yk.message)&&void 0!==rk?rk:""),600)}`)
            }
          }));
          const Rk = kk.lost;
          null === Rk || void 0 === Rk || Rk.then((kk => {
            var Rk;
            Ik(`WebGPU device lost (${String(kk.reason)}): ${lk(String(null!==(Rk=kk.message)&&void 0!==Rk?Rk:""),600)}`)
          }))
        }(kk), kk)), (kk => {
          throw Ik(`WebGPU requestDevice failed: ${String(kk)}`), kk
        }))
      }));
      const kk = dR("GPUDevice");
      (0, ik.h)(kk, "createShaderModule", (kk => function() {
        for (var Rk, jk, rk = arguments.length, Yk = new Array(rk), Qk = 0; Qk < rk; Qk++) Yk[Qk] = arguments[Qk];
        const wk = (0, ik.d)(kk, this, Yk);
        return function(kk, Rk) {
          const jk = Rk.includes("decodeQuad");
          jk && CR.add(kk);
          const rk = kk.getCompilationInfo;
          null === rk || void 0 === rk || rk.call(kk).then((kk => {
            if (0 === kk.messages.length && !jk) return;
            const Rk = {};
            for (const jk of kk.messages) {
              var rk;
              Rk[String(jk.type)] = (null !== (rk = Rk[String(jk.type)]) && void 0 !== rk ? rk : 0) + 1
            }
            const Yk = kk.messages.map((kk => `${String(kk.type)} ${String(kk.lineNum)}:${String(kk.linePos)} ${String(kk.message)}`)).join("\n");
            LR.compile < ik.b && (LR.compile++, Ik(`WebGPU ${jk?"terrain ":""}shader module compiled: ${JSON.stringify(Rk)}${Yk?` first: ${lk(Yk.split("\n")[0],300)}`:""}`)), Yk && dk(`WebGPU shader module messages:\n${lk(Yk)}`)
          }))
        }(wk, String(null !== (Rk = (null !== (jk = Yk[0]) && void 0 !== jk ? jk : {}).code) && void 0 !== Rk ? Rk : "")), wk
      })), (0, ik.h)(kk, "createRenderPipeline", (kk => function() {
        for (var Rk, jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
        const Qk = (0, ik.d)(kk, this, rk);
        return qR(Qk, null !== (Rk = rk[0]) && void 0 !== Rk ? Rk : {}), Qk
      })), (0, ik.h)(kk, "createRenderPipelineAsync", (kk => function() {
        for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
        return (0, ik.d)(kk, this, jk).then((kk => {
          var Rk;
          return qR(kk, null !== (Rk = jk[0]) && void 0 !== Rk ? Rk : {}), kk
        }), (kk => {
          var Rk;
          throw function(kk, Rk) {
            var jk, rk, Yk;
            if (LR.rejected >= ik.b) return;
            LR.rejected++;
            const {
              reason: Qk,
              message: wk
            } = null !== Rk && void 0 !== Rk ? Rk : {}, Tk = String(null !== (jk = (null !== (rk = kk.vertex) && void 0 !== rk ? rk : {}).entryPoint) && void 0 !== jk ? jk : "");
            Ik(`WebGPU pipeline "${String(null!==(Yk=kk.label)&&void 0!==Yk?Yk:"")}" ${Tk} rejected (${String(null!==Qk&&void 0!==Qk?Qk:"no reason")}): ${lk(String(null!==wk&&void 0!==wk?wk:Rk),600)}`)
          }(null !== (Rk = jk[0]) && void 0 !== Rk ? Rk : {}, kk), kk
        }))
      })), (0, ik.h)(dR("GPUCanvasContext"), "configure", (kk => function() {
        for (var Rk, jk = arguments.length, rk = new Array(jk), Yk = 0; Yk < jk; Yk++) rk[Yk] = arguments[Yk];
        const Qk = null !== (Rk = rk[0]) && void 0 !== Rk ? Rk : {};
        var wk, Tk;
        DR++ < 3 && Ik(`WebGPU canvas ${String(Qk.format)} ${String(null!==(wk=Qk.colorSpace)&&void 0!==wk?wk:"srgb")} alpha ${String(null!==(Tk=Qk.alphaMode)&&void 0!==Tk?Tk:"opaque")}`);
        return (0, ik.d)(kk, this, rk)
      })), nR(dR("GPURenderPassEncoder")), nR(dR("GPURenderBundleEncoder"))
    }
    const pR = 1e4,
      zR = 6e4,
      FR = 5e3,
      HR = 3e3,
      ZR = 100;
    let oR = null,
      tR = !1,
      XR = {
        ...cR.e
      },
      xR = !1,
      JR = null,
      NR = 0,
      vR = () => {};
    const fR = new Promise((kk => {
      vR = kk
    }));

    function iR() {
      var kk;
      tR || (tR = !0, XR = Object.assign(window.bloxdRenderDebug ??= {
        ...cR.e
      }, {
        faceCull: "0" === (0, Qk.o)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (kk = (0, Qk.o)("adrenoProbe")) && void 0 !== kk ? kk : ""
      }), Ik("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Vk || "undefined" === typeof window || (Vk = !0, "undefined" !== typeof WebGL2RenderingContext && RR(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && RR(WebGLRenderingContext.prototype, !1)), aR(), (0, Qk.c)("renderProbe", (() => {
        hR("console")
      })), PR(), setInterval(eR, FR))
    }

    function VR(kk) {
      var Rk, jk;
      iR(), oR = null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.backend) && void 0 !== Rk ? Rk : null;
      const rk = `, renderer param ${null!==(jk=(0,Qk.o)("renderer"))&&void 0!==jk?jk:"none"}, faceCull ${"0"===XR.faceCull?"off (whole parts)":"on"}, adrenoProbe ${XR.adrenoProbe||"none"}`;
      Ik(`${(0,yR.e)(kk)}${null===kk?"":rk}`)
    }

    function sR() {
      const kk = performance.now(),
        Rk = uR(fR, pR, zR).then((Rk => hR(`${Math.round((performance.now()-kk)/1e3)} s after playable${Rk?"":", no terrain drawn yet"}`)));
      (0, Yk.c)(Ik, (async () => {
        await Rk, await JR
      }))
    }
    async function uR(kk, Rk, jk) {
      const Yk = (0, rk.e)(jk).then((() => !1));
      return await (0, rk.e)(Rk), Promise.race([kk.then((() => !0)), Yk])
    }

    function PR() {
      requestAnimationFrame((() => {
        NR++, PR()
      }))
    }

    function mR() {
      var kk, Rk, jk;
      if (xR) return;
      (xR = !0, Ik(`renderer caps ${null!==(kk=XR.caps)&&void 0!==kk?kk:"(not noted)"}; terrain fetch ${null!==(Rk=XR.fetch)&&void 0!==Rk?Rk:"(not noted)"}`), XR.adrenoProbe) && Ik(`adrenoProbe ${XR.adrenoProbe} asked; in force (storage fetch only): ${null!==(jk=XR.probe)&&void 0!==jk?jk:"(not noted)"}`);
      const rk = Lk.L.context;
      if (rk) {
        for (const kk of function(kk) {
            var Rk;
            const jk = [],
              rk = kk.getExtension("WEBGL_debug_renderer_info"),
              Yk = rk ? kk.getParameter(rk.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Qk = rk ? kk.getParameter(rk.UNMASKED_RENDERER_WEBGL) : "(masked)";
            jk.push(`GL ${String(kk.getParameter(kk.VERSION))} | ${String(kk.getParameter(kk.SHADING_LANGUAGE_VERSION))} | ${String(kk.getParameter(kk.VENDOR))} / ${String(kk.getParameter(kk.RENDERER))}`), jk.push(`GL unmasked ${Yk} / ${Qk}`);
            const wk = [
              ["MAX_TEXTURE_SIZE", kk.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", kk.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", kk.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", kk.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", kk.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", kk.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", kk.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in kk && wk.push(["MAX_UNIFORM_BLOCK_SIZE", kk.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", kk.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", kk.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", kk.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), jk.push(`GL limits ${wk.map((Rk=>{let[jk,rk]=Rk;return`${jk} ${String(kk.getParameter(rk))}`})).join(", ")}`);
            const Tk = (Rk, jk) => {
              const rk = kk.getShaderPrecisionFormat(Rk, kk.HIGH_FLOAT),
                Yk = kk.getShaderPrecisionFormat(Rk, kk.HIGH_INT);
              return `${jk} highp float ${rk?`${rk.rangeMin}/${rk.rangeMax}/${rk.precision}`:"?"} int ${Yk?`${Yk.rangeMin}/${Yk.rangeMax}/${Yk.precision}`:"?"}`
            };
            jk.push(`GL precision ${Tk(kk.VERTEX_SHADER,"VS")}, ${Tk(kk.FRAGMENT_SHADER,"FS")}`);
            const ck = kk.getContextAttributes();
            return jk.push(`GL context ${JSON.stringify(ck)} drawingBuffer ${kk.drawingBufferWidth}x${kk.drawingBufferHeight}${"drawingBufferFormat"in kk?` format 0x${Number(kk.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in kk?` ${String(kk.drawingBufferColorSpace)}`:""}`), jk.push(`GL extensions ${(null!==(Rk=kk.getSupportedExtensions())&&void 0!==Rk?Rk:[]).join(" ")}`), jk
          }(rk)) Ik(kk);
        ! function() {
          if (!Lk.L.context) return;
          let kk = 0,
            Rk = 0;
          for (const [jk, rk] of Lk.P) !rk.gl.isContextLost() && rk.gl.isProgram(jk) && (Rk++, YR(rk.gl, jk, rk), null !== rk.terrain && kk++);
          Ik(`programs: ${Rk} live of ${Lk.P.length} linked, ${kk} packed terrain; CPU page copies ${Math.round(Lk.L.shadowBytes/1048576)} MiB (${Lk.L.uncopied} over budget)`)
        }()
      }
    }

    function hR(kk) {
      return JR ??= async function(kk) {
        mR(), "webgpu" === oR ? (gR(), "1" === XR.slotCheck && Ik("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), XR.slotCheck = "1", await
          function(kk) {
            if (null !== BR) return Promise.resolve();
            const Rk = [];
            return BR = Rk, new Promise((jk => {
              setTimeout((() => {
                BR = null, Ik(`WebGPU draw ranges (${kk}): ${Rk.length} terrain draws recorded in a second (first ${ik.c}; bundles replay without new ones)`);
                for (const kk of Rk) Ik(kk);
                jk()
              }), 1e3)
            }))
          }(kk), await async function() {
            if (await (0, cR.g)(XR, "slotCheck", ["1"], HR, ZR), "1" === XR.slotCheck) return void Ik(`slot check: no answer in ${HR} ms (only the storage fetch has one; a later answer logs on its own)`);
            gR()
          }()) : await fk(kk);
        Ik(`check (${kk}) done: bloxdDebug.save() downloads it all`)
      }(kk).catch((Rk => {
        Ik(`check (${kk}) failed: ${String(Rk)}`)
      })).finally((() => {
        JR = null
      })), JR
    }

    function gR() {
      void 0 !== XR.slotCheck && "1" !== XR.slotCheck && (Ik(XR.slotCheck), delete XR.slotCheck)
    }

    function eR() {
      const kk = kk => NR ? (kk / NR).toFixed(1) : "0",
        Rk = function() {
          const kk = IR;
          return IR = {
            draws: 0,
            faces: 0
          }, kk
        }(),
        jk = function() {
          const kk = hk;
          return hk = {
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
          }, kk
        }(),
        rk = function() {
          const kk = gk;
          return gk = {
            buffer: 0,
            texture: 0
          }, kk
        }();
      gR(), ("webgpu" === oR ? Rk.draws : jk.inst.draws + jk.tex.draws) > 0 && vR();
      const Yk = "webgpu" === oR ? [`terrain ${kk(Rk.draws)} draws ${kk(Rk.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((kk => jk[kk].draws > 0)).map((Rk => `${Rk} ${kk(jk[Rk].draws)} draws ${kk(jk[Rk].faces)} faces a frame`));
      Ik(`${NR} frames: ${Yk.join(", ")||"no draws"}; uploaded ${Math.round(rk.buffer/1024)} KiB to buffers, ${Math.round(rk.texture/1024)} KiB to data textures`), NR = 0
    }
  },
  7610: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => Ek,
      D: () => Dk,
      F: () => wk,
      H: () => Gk,
      I: () => dk,
      L: () => lk,
      M: () => nk,
      P: () => Bk,
      Q: () => Qk,
      T: () => bk,
      V: () => Ik,
      b: () => ck,
      c: () => yk,
      f: () => Uk,
      i: () => rk,
      m: () => Lk,
      q: () => Tk,
      t: () => Ak,
      w: () => Ck,
      y: () => Yk
    });
    const rk = {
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
      Yk = "_vs2fs_location0";

    function Qk(kk) {
      return kk.replace(`\nvec3 ${Yk} = vec3(0);\n`, `\nout vec3 ${Yk};\n`)
    }
    const wk = 0,
      Tk = 4,
      ck = 6,
      yk = [0, 1, 2, 0, 2, 3],
      Uk = 2048,
      Ak = 4,
      Ck = 256,
      Ek = 64,
      Gk = 268435456,
      Lk = 65536,
      Dk = /^#version [^\n]*\/\/ program (\S+)$/m;

    function bk(kk) {
      return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
    }
    const Bk = [],
      Ik = new WeakMap,
      dk = new WeakMap,
      lk = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Sk = 1;
    const qk = new WeakMap;

    function nk(kk) {
      if (null === kk) return 0;
      let Rk = qk.get(kk);
      return void 0 === Rk && (Rk = Sk++, qk.set(kk, Rk)), Rk
    }
  },
  7617: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      c: () => Qk,
      d: () => wk,
      h: () => Tk
    });
    var rk = jk(7623);
    const Yk = 20,
      Qk = 24,
      wk = Reflect.apply;

    function Tk(kk, Rk, jk) {
      if (!kk) return;
      const Yk = kk[Rk];
      if ("function" === typeof Yk) {
        const Qk = jk(Yk);
        kk[Rk] = Qk, (0, rk.l)(Qk, Yk)
      }
    }
  },
  7630: (kk, Rk, jk) => {
    function rk(kk) {
      if (null === kk) return "backend: none picked (no renderer build)";
      const Rk = kk.adapter ? `${kk.adapter.vendor}/${kk.adapter.architecture}` : "none";
      return `backend ${kk.backend}: reason ${kk.reason}, source ${kk.source}, adapter ${Rk}`
    }
    jk.d(Rk, {
      e: () => rk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);