export const id = 67;
export const ids = [67];
export const modules = {
  8325: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk
    });
    var Xk = Ck(21),
      Sk = Ck(26),
      Tk = Ck(1627),
      wk = Ck(2417);
    const ik = 3e4,
      Gk = 1e3;

    function Vk() {
      return "visible" === document.visibilityState && "inGame" === Xk.b.get("gameState") && (0, Tk.q)()
    }

    function Yk(kk, ek) {
      (0, wk.r)() || function(kk, ek, Ck) {
        let Xk = 0;
        const Sk = setInterval((() => {
          ek() && (Xk += Gk, Xk >= kk && (clearInterval(Sk), Ck()))
        }), Gk)
      }(ik, Vk, (() => {
        ek().then((() => {
          kk(`saved for the player after ${ik/1e3} s of play`), (0, wk.G)(), Sk.k.Xd("chat", {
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
  8322: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      installRenderDebug: () => We,
      renderDebugPlayable: () => ve,
      startRenderDebug: () => He,
      waitForDraw: () => me
    });
    var Xk = Ck(2453),
      Sk = Ck(8325),
      Tk = Ck(2417);
    const wk = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function ik(kk) {
      return 7 & kk
    }

    function Gk(kk) {
      return kk >>> 11 & 1
    }

    function Vk(kk) {
      return [1 + (kk >>> 18 & 63), 1 + (kk >>> 24 & 63)]
    }
    const Yk = 9 / 16,
      dk = 7 / 16,
      uk = 9 / 16;

    function Kk(kk, ek) {
      const [Ck, , Xk] = kk, Sk = ik(Xk), Tk = function(kk, ek, Ck) {
        return ek + (1 === (22 >>> kk & 1) ? 4 - Ck : Ck) & 3
      }(Sk, Gk(Xk), ek), wk = Sk >>> 1, [Kk, Qk] = Vk(Ck), Jk = 1 === Tk || 2 === Tk ? Kk : 0, Pk = Tk >= 2 ? Qk : 0, xk = [63 & Ck, Ck >>> 6 & 63, Ck >>> 12 & 63], ck = [...xk];
      return ck[2 === wk ? 0 : 2] += Jk, ck[1 === wk ? 0 : 1] += Pk, ck[1] += function(kk, ek, Ck) {
          if (kk >>> 21 & 1) return 0;
          const Xk = ek >>> 1 !== 1;
          return (Xk ? Ck >= 2 : 2 === ek) ? -(kk >>> 12 & 15) / 16 : Xk ? (kk >>> 24 & 15) / 16 : 0
        }(Xk, Sk, Tk),
        function(kk, ek, Ck, Xk) {
          if (0 === (kk >>> 21 & 1)) return;
          const Sk = kk >>> 25 & 15;
          if (0 !== Sk) {
            const Tk = 3 === (kk >>> 22 & 3),
              wk = Tk ? (3 + 2 * (3 & Sk)) / 16 : [0, 7 / 16, 9 / 16, 11 / 16][3 & Sk],
              ik = Tk ? (5 + 2 * (Sk >>> 2)) / 16 : [1, 9 / 16, 7 / 16, 5 / 16][Sk >>> 2],
              Gk = (kk >>> 22 & 1 ? ek >>> 1 === 2 : 1 === (kk >>> 24 & 1)) ? 0 : 2;
            Xk[Gk] = Ck[Gk] + (Xk[Gk] > Ck[Gk] ? ik : wk)
          }
          if (kk >>> 22 & 1) Xk[ek >>> 1] += 0 === (1 & ek) ? Yk : -Yk;
          else if (kk >>> 23 & 1) {
            const ek = kk >>> 24 & 1 ? 2 : 0;
            Xk[ek] = Ck[ek] + (Xk[ek] > Ck[ek] ? uk : dk)
          }
        }(Xk, Sk, xk, ck), ck
    }

    function Qk(kk) {
      const ek = Math.max(...Vk(kk[0]));
      return 1 === ek ? "1" : ek <= 4 ? "2-4" : ek <= 16 ? "5-16" : "17-64"
    }
    const Jk = 16;

    function Pk(kk) {
      let ek = 2166136261;
      for (let Ck = 0; Ck < kk.length; Ck++) ek = Math.imul(ek ^ kk[Ck], 16777619);
      return ek >>> 0
    }

    function xk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Xk = Math.max(0, ek - Ck),
        Sk = Math.min(kk.length, ek + Ck),
        Tk = [];
      for (let wk = Xk; wk < Sk; wk++) {
        const Ck = kk[wk].toString(16).padStart(2, "0");
        Tk.push(wk === ek ? `[${Ck}]` : Ck)
      }
      return Tk.join(" ")
    }
    var ck = Ck(8329);
    class Ak {
      constructor(kk, ek) {
        this.print = kk, this.now = ek, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.od = [], this.dropped = 0
      }
      line(kk) {
        const ek = this.now();
        if (ek - this.second >= 1e3 && (this.second = ek, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(kk);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${kk} (the last line here: the rest go to bloxdDebug.save())` : kk)
      }
      keep(kk) {
        this.sections++, this.store(kk)
      }
      store(kk) {
        this.od.push(`${new Date(Date.now()).toISOString()} ${kk}`), this.od.length > 2e4 && (this.od.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.od].join("\n")
      }
    }
    let yk = null;

    function Uk() {
      if (null === yk) {
        const kk = new Ak((kk => {
          (0, Tk.i)("render", kk)
        }), (() => performance.now()));
        (0, Tk.g)("render", (() => kk.dump())), yk = kk
      }
      return yk
    }

    function Rk(kk) {
      Uk().line(kk)
    }

    function lk(kk) {
      Uk().keep(kk)
    }

    function pk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return kk.length <= ek ? kk : `${kk.slice(0,ek)}... (${kk.length-ek} more characters)`
    }

    function nk(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = ck.K.pendingCheck;
      if (null === wk) return;
      const ik = "undefined" !== typeof WebGL2RenderingContext && kk instanceof WebGL2RenderingContext,
        Gk = {
          gl: kk,
          program: Ck,
          call: Xk,
          Ld: Sk,
          instances: Tk,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (wk.draws.push(Gk), ik) try {
        const Xk = function(kk) {
          const ek = [],
            Ck = new Map,
            Xk = Math.min(16, kk.getParameter(ck.j.MAX_VERTEX_ATTRIBS));
          for (let Sk = 0; Sk < Xk; Sk++) {
            if (!kk.getVertexAttrib(Sk, ck.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Xk = kk.getVertexAttrib(Sk, ck.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Tk = kk.getVertexAttribOffset(Sk, ck.j.VERTEX_ATTRIB_ARRAY_POINTER),
              wk = kk.getVertexAttrib(Sk, ck.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              ik = kk.getVertexAttrib(Sk, ck.j.VERTEX_ATTRIB_ARRAY_SIZE),
              Gk = kk.getVertexAttrib(Sk, ck.j.VERTEX_ATTRIB_ARRAY_TYPE),
              Vk = "VERTEX_ATTRIB_ARRAY_INTEGER" in kk && kk.getVertexAttrib(Sk, ck.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              Yk = "VERTEX_ATTRIB_ARRAY_DIVISOR" in kk ? kk.getVertexAttrib(Sk, ck.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Ck.set(Sk, {
              buffer: Xk,
              offset: Tk,
              stride: wk
            }), ek.push(`@${Sk} buf#${(0,ck.O)(Xk)} +${Tk} stride ${wk} ${ik}x0x${Gk.toString(16)}${Vk?" int":""} div ${Yk}`)
          }
          return {
            lines: ek,
            byLocation: Ck
          }
        }(kk);
        if (Gk.attributes = Xk.lines, "inst" === Ck.terrain) {
          const {
            group: Sk,
            chunk: ik
          } = function(kk, ek, Ck) {
            const Xk = ek.get(ck.b),
              Sk = kk.getVertexAttrib(ck.b, ck.j.CURRENT_VERTEX_ATTRIB),
              Tk = Xk ? `+${Xk.offset}` : Sk ? Array.from(Sk).slice(0, 3).join(",") : "?";
            let wk = Ck.groups.get(Tk);
            return void 0 === wk && (wk = Ck.groups.size, Ck.groups.set(Tk, wk)), {
              group: wk,
              chunk: Tk
            }
          }(kk, Xk.byLocation, wk);
          Gk.group = Sk, Gk.chunk = ik;
          for (const kk of [ck.C, ck.n]) {
            var Vk;
            const ek = null === (Vk = Xk.byLocation.get(kk)) || void 0 === Vk ? void 0 : Vk.buffer;
            ek && Gk.pages.push({
              kind: "buf",
              buffer: ek
            })
          }! function(kk, ek, Ck, Xk, Sk, Tk, wk) {
            const ik = Xk.get(ck.C),
              Gk = wk.parts.get(Tk);
            if (void 0 === Gk && wk.parts.size >= ck.p) return;
            const Vk = Math.min(Sk, ck.w, ck.q - (null !== Gk && void 0 !== Gk ? Gk : 0));
            if (null === ik || void 0 === ik || !ik.buffer || Vk <= 0) return;
            const Yk = fk(kk, ek, Ck);
            if (!Yk) return;
            const dk = ik.stride || 12,
              uk = rk(kk, ik.buffer, ik.offset, (Vk - 1) * dk + 12),
              Kk = new DataView(uk.buffer),
              Qk = function(kk, ek) {
                const Ck = function(kk) {
                    const ek = Lk.get(kk);
                    if (void 0 !== ek && (null === ek || kk.isProgram(ek))) return ek;
                    ck.K.inProbe = !0;
                    let Ck = null;
                    try {
                      Ck = Zk(kk, Mk, jk, "fed", "the record feed")
                    } finally {
                      ck.K.inProbe = !1
                    }
                    return Lk.set(kk, Ck), Ck
                  }(kk),
                  Xk = Ck ? bk(kk, Ck, ek, (() => {
                    kk.drawArraysInstanced(ck.j.POINTS, 0, 1, ek)
                  }), "decode probe input (the record feed)") : null;
                return Xk ? new Uint32Array(Xk.buffer) : null
              }(kk, Vk);
            Qk || wk.fed.failed++;
            const Jk = bk(kk, Yk, 4 * Vk, (() => {
              kk.drawArraysInstanced(ck.j.POINTS, 0, 4, Vk)
            }));
            if (!Jk) return;
            wk.parts.set(Tk, (null !== Gk && void 0 !== Gk ? Gk : 0) + Vk);
            for (let Pk = 0; Pk < Vk; Pk++) {
              const kk = Pk * dk,
                ek = [Kk.getUint32(kk, !0), Kk.getUint32(kk + 4, !0), Kk.getUint32(kk + 8, !0)],
                Ck = Qk ? [Qk[3 * Pk], Qk[3 * Pk + 1], Qk[3 * Pk + 2]] : ek;
              Qk && (wk.fed.records++, Ck.some(((kk, Ck) => kk !== ek[Ck])) && (wk.fed.differing++, wk.fed.first.length < 8 && wk.fed.first.push(`part ${Tk} instance ${Pk}: fed ${Ck.map(sk).join(" ")} buffer ${ek.map(sk).join(" ")}`)));
              for (let Xk = 0; Xk < 4; Xk++) {
                const kk = 3 * (4 * Pk + Xk);
                wk.vertices.push({
                  record: Ck,
                  slot: Xk,
                  group: Tk,
                  gpu: [Jk[kk], Jk[kk + 1], Jk[kk + 2]]
                })
              }
            }
          }(kk, ek, Ck, Xk.byLocation, Tk, Sk, wk)
        } else {
          const Xk = zk(kk, ek, 16),
            Tk = zk(kk, ek, 8);
          for (const kk of [Xk, Tk]) kk && Gk.pages.push({
            kind: "tex",
            texture: kk
          });
          Xk && function(kk, ek, Ck, Xk, Sk, Tk) {
            if (Tk.parts.size >= ck.p) return;
            const wk = fk(kk, ek, Ck);
            if (!wk) return;
            let ik = 6 * ck.q;
            const Gk = [];
            for (const [Kk, Qk] of Sk) {
              const kk = Math.min(Qk, ik, Math.max(6, 6 * Math.floor(ck.q / Sk.length)));
              kk > 0 && (Gk.push([Kk, kk]), ik -= kk)
            }
            const Vk = Gk.reduce(((kk, ek) => {
                let [, Ck] = ek;
                return kk + Ck
              }), 0),
              Yk = bk(kk, wk, Vk, (() => {
                for (const [ek, Ck] of Gk) kk.drawArrays(ck.j.POINTS, ek, Ck)
              }));
            if (!Yk) return;
            let dk = 0;
            for (const [Kk, Qk] of Gk) {
              const ek = Math.floor(Kk / 6),
                Ck = Math.floor((Kk + Qk - 1) / 6) - ek + 1,
                Sk = hk(kk, Xk, ck.g, ek, Ck);
              for (let kk = Kk; kk < Kk + Qk; kk++, dk++) {
                var uk;
                const Ck = 4 * (Math.floor(kk / 6) - ek),
                  Xk = [Sk[Ck], Sk[Ck + 1], Sk[Ck + 2]];
                Tk.parts.set(Sk[Ck + 3], (null !== (uk = Tk.parts.get(Sk[Ck + 3])) && void 0 !== uk ? uk : 0) + (kk % 6 === 0 ? 1 : 0)), Tk.vertices.push({
                  record: Xk,
                  slot: ck.e[kk % 6],
                  group: Sk[Ck + 3],
                  gpu: [Yk[3 * dk], Yk[3 * dk + 1], Yk[3 * dk + 2]]
                })
              }
            }
          }(kk, ek, Ck, Xk, Sk, wk)
        }
      } catch (Yk) {
        Rk(`decode probe failed on program ${(0,ck.U)(Ck)}: ${String(Yk)}`)
      }
    }

    function fk(kk, ek, Ck) {
      if (void 0 !== Ck.probe) return Ck.probe && ak(kk, ek, Ck.probe), Ck.probe;
      Ck.probe = null, ck.K.inProbe = !0;
      try {
        Ck.probe = function(kk, ek) {
          return Zk(kk, (0, ck.R)(ek.vertex), ek.fragment, ck.s, `program ${(0,ck.U)(ek)}'s twin`)
        }(kk, Ck)
      } finally {
        ck.K.inProbe = !1
      }
      return Ck.probe && ak(kk, ek, Ck.probe), Ck.probe
    }

    function Zk(kk, ek, Ck, Xk, Sk) {
      const Tk = [kk.createShader(ck.j.VERTEX_SHADER), kk.createShader(ck.j.FRAGMENT_SHADER)],
        wk = kk.createProgram();
      if (!wk || !Tk[0] || !Tk[1]) return null;
      kk.shaderSource(Tk[0], ek), kk.shaderSource(Tk[1], Ck);
      for (const Gk of Tk) kk.compileShader(Gk), kk.attachShader(wk, Gk);
      kk.transformFeedbackVaryings(wk, [Xk], ck.j.INTERLEAVED_ATTRIBS), kk.linkProgram(wk);
      for (const Gk of Tk) kk.deleteShader(Gk);
      var ik;
      return kk.getProgramParameter(wk, ck.j.LINK_STATUS) ? wk : (Rk(`decode probe: ${Sk} failed to link: ${pk(null!==(ik=kk.getProgramInfoLog(wk))&&void 0!==ik?ik:"",300)}`), kk.deleteProgram(wk), null)
    }

    function ak(kk, ek, Ck) {
      const Xk = kk.getProgramParameter(ek, ck.j.ACTIVE_UNIFORM_BLOCKS);
      for (let ik = 0; ik < Xk; ik++) {
        const Xk = kk.getActiveUniformBlockName(ek, ik),
          Sk = null === Xk ? ck.j.INVALID_INDEX : kk.getUniformBlockIndex(Ck, Xk);
        Sk !== ck.j.INVALID_INDEX && kk.uniformBlockBinding(Ck, Sk, kk.getActiveUniformBlockParameter(ek, ik, ck.j.UNIFORM_BLOCK_BINDING))
      }
      const Sk = kk.getParameter(ck.j.CURRENT_PROGRAM);
      kk.useProgram(Ck);
      const Tk = kk.getProgramParameter(ek, ck.j.ACTIVE_UNIFORMS),
        wk = kk.getActiveUniforms(ek, [...Array(Tk).keys()], ck.j.UNIFORM_BLOCK_INDEX);
      for (let ik = 0; ik < Tk; ik++) {
        const Xk = kk.getActiveUniform(ek, ik);
        if (!Xk || -1 !== wk[ik]) continue;
        const Sk = Xk.name.replace(/\[0\]$/, "");
        for (let Tk = 0; Tk < Xk.size; Tk++) {
          const wk = Xk.size > 1 ? `${Sk}[${Tk}]` : Xk.name,
            ik = kk.getUniformLocation(ek, wk),
            Gk = kk.getUniformLocation(Ck, wk);
          ik && Gk && qk(kk, Gk, Xk.type, kk.getUniform(ek, ik))
        }
      }
      kk.useProgram(Sk)
    }

    function qk(kk, ek, Ck, Xk) {
      const Sk = ArrayBuffer.isView(Xk) ? Array.from(Xk) : [Number(Xk)];
      switch (Ck) {
        case ck.j.FLOAT:
          return void kk.uniform1f(ek, Sk[0]);
        case ck.j.FLOAT_VEC2:
          return void kk.uniform2fv(ek, Sk);
        case ck.j.FLOAT_VEC3:
          return void kk.uniform3fv(ek, Sk);
        case ck.j.FLOAT_VEC4:
          return void kk.uniform4fv(ek, Sk);
        case ck.j.FLOAT_MAT3:
          return void kk.uniformMatrix3fv(ek, !1, Sk);
        case ck.j.FLOAT_MAT4:
          return void kk.uniformMatrix4fv(ek, !1, Sk);
        case ck.j.UNSIGNED_INT:
          return void kk.uniform1ui(ek, Sk[0]);
        case ck.j.UNSIGNED_INT_VEC2:
          return void kk.uniform2uiv(ek, Sk);
        case ck.j.UNSIGNED_INT_VEC3:
          return void kk.uniform3uiv(ek, Sk);
        case ck.j.UNSIGNED_INT_VEC4:
          return void kk.uniform4uiv(ek, Sk);
        case ck.j.INT_VEC2:
          return void kk.uniform2iv(ek, Sk);
        case ck.j.INT_VEC3:
          return void kk.uniform3iv(ek, Sk);
        case ck.j.INT_VEC4:
          return void kk.uniform4iv(ek, Sk);
        default:
          kk.uniform1i(ek, Sk[0])
      }
    }

    function bk(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Tk = kk.getParameter(ck.j.CURRENT_PROGRAM),
        wk = kk.getParameter(ck.j.TRANSFORM_FEEDBACK_BINDING),
        ik = kk.getParameter(ck.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Gk = kk.getParameter(ck.j.COPY_READ_BUFFER_BINDING),
        Vk = kk.isEnabled(ck.j.RASTERIZER_DISCARD),
        Yk = kk.createTransformFeedback(),
        dk = kk.createBuffer();
      ck.K.inProbe = !0;
      try {
        const Tk = kk.getError();
        Tk !== ck.j.NO_ERROR && Rk(`GL error 0x${Tk.toString(16)} pending before the decode probe (the renderer's)`), kk.useProgram(ek), kk.bindTransformFeedback(ck.j.TRANSFORM_FEEDBACK, Yk), kk.bindBuffer(ck.j.TRANSFORM_FEEDBACK_BUFFER, dk), kk.bufferData(ck.j.TRANSFORM_FEEDBACK_BUFFER, 12 * Ck, ck.j.STREAM_READ), kk.bindBufferBase(ck.j.TRANSFORM_FEEDBACK_BUFFER, 0, dk), kk.enable(ck.j.RASTERIZER_DISCARD), kk.beginTransformFeedback(ck.j.POINTS), Xk(), kk.endTransformFeedback(), kk.bindBufferBase(ck.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const wk = kk.getError();
        if (wk !== ck.j.NO_ERROR) return Rk(`${Sk}: GL error 0x${wk.toString(16)} on the feedback draw`), null;
        const ik = new Float32Array(3 * Ck);
        return kk.bindBuffer(ck.j.COPY_READ_BUFFER, dk), kk.getBufferSubData(ck.j.COPY_READ_BUFFER, 0, ik), ik
      } finally {
        Vk || kk.disable(ck.j.RASTERIZER_DISCARD), kk.bindTransformFeedback(ck.j.TRANSFORM_FEEDBACK, wk), kk.bindBuffer(ck.j.TRANSFORM_FEEDBACK_BUFFER, ik), kk.bindBuffer(ck.j.COPY_READ_BUFFER, Gk), kk.deleteTransformFeedback(Yk), kk.deleteBuffer(dk), kk.useProgram(Tk), ck.K.inProbe = !1
      }
    }

    function rk(kk, ek, Ck, Xk) {
      const Sk = kk.getParameter(ck.j.COPY_READ_BUFFER_BINDING),
        Tk = new Uint8Array(Xk);
      return kk.bindBuffer(ck.j.COPY_READ_BUFFER, ek), kk.getBufferSubData(ck.j.COPY_READ_BUFFER, Ck, Tk), kk.bindBuffer(ck.j.COPY_READ_BUFFER, Sk), Tk
    }
    const Mk = `#version 300 es\nlayout(location = ${ck.C}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      jk = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Lk = new WeakMap;

    function zk(kk, ek, Ck) {
      const Xk = kk.getProgramParameter(ek, ck.j.ACTIVE_UNIFORMS),
        Sk = kk.getParameter(ck.j.ACTIVE_TEXTURE);
      try {
        for (let Sk = 0; Sk < Xk; Sk++) {
          const Xk = kk.getActiveUniform(ek, Sk);
          if ((null === Xk || void 0 === Xk ? void 0 : Xk.type) !== ck.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const Tk = kk.getUniformLocation(ek, Xk.name),
            wk = Tk ? kk.getUniform(ek, Tk) : -1;
          if (wk < 0) continue;
          kk.activeTexture(ck.j.TEXTURE0 + wk);
          const ik = kk.getParameter(ck.j.TEXTURE_BINDING_2D);
          if (ik && ck.I.get(ik) === Ck) return ik
        }
        return null
      } finally {
        kk.activeTexture(Sk)
      }
    }

    function hk(kk, ek, Ck, Xk, Sk) {
      const Tk = new Uint32Array(4 * Sk),
        wk = kk.getParameter(ck.j.READ_FRAMEBUFFER_BINDING),
        ik = kk.createFramebuffer();
      kk.bindFramebuffer(ck.j.READ_FRAMEBUFFER, ik), kk.framebufferTexture2D(ck.j.READ_FRAMEBUFFER, ck.j.COLOR_ATTACHMENT0, ck.j.TEXTURE_2D, ek, 0);
      try {
        let ek = 0;
        for (; ek < Sk;) {
          const wk = Xk + ek,
            ik = wk % Ck,
            Gk = Math.min(Sk - ek, Ck - ik);
          kk.readPixels(ik, Math.floor(wk / Ck), Gk, 1, ck.j.RGBA_INTEGER, ck.j.UNSIGNED_INT, Tk.subarray(4 * ek, 4 * (ek + Gk))), ek += Gk
        }
      } finally {
        kk.bindFramebuffer(ck.j.READ_FRAMEBUFFER, wk), kk.deleteFramebuffer(ik)
      }
      return Tk
    }

    function Dk(kk, ek, Ck) {
      let Xk = 0,
        Sk = 0;
      for (let Gk = 0; Gk < ek.bytes.length; Gk += ck.m) {
        Xk++;
        const kk = Math.min(Gk + ck.m, ek.bytes.length);
        Pk(ek.bytes.subarray(Gk, kk)) !== Pk(Ck.subarray(Gk, kk)) && Sk++
      }
      const Tk = `${kk} ${ek.bytes.length} B cpu ${Pk(ek.bytes).toString(16)} gpu ${Pk(Ck).toString(16)}, ${Sk}/${Xk} blocks differ${ek.missed?`, ${ek.missed} GPU-side writes uncopied`:""}`;
      if (0 === Sk) return Tk;
      const {
        count: wk,
        offsets: ik
      } = function(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Xk = Math.min(kk.length, ek.length);
        let Sk = Math.abs(kk.length - ek.length);
        const Tk = [];
        for (let wk = 0; wk < Xk; wk++) kk[wk] !== ek[wk] && (Sk++, Tk.length < Ck && Tk.push(wk));
        return {
          count: Sk,
          offsets: Tk
        }
      }(ek.bytes, Ck);
      return lk([`${Tk}: ${wk} bytes differ`, ...ik.map((kk => `  +${kk}: cpu ${xk(ek.bytes,kk)} | gpu ${xk(Ck,kk)}`))].join("\n")), `${Tk}: ${wk} bytes differ, first at ${ik.join(", ")} (context in the saved file)`
    }

    function Ek(kk) {
      if (0 === kk.vertices.length) return void Rk(`decode probe (${kk.reason}): no terrain draw probed (${kk.draws.length} seen)`);
      const ek = function(kk) {
          const ek = new Map;
          for (const Xk of kk) {
            const kk = ek.get(Xk.group);
            kk ? kk.push(Xk) : ek.set(Xk.group, [Xk])
          }
          const Ck = {
            vertices: kk.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Xk, Sk] of ek) {
            const kk = new Map,
              ek = Sk.map((ek => {
                const Ck = Kk(ek.record, ek.slot),
                  Xk = [ek.gpu[0] - Ck[0], ek.gpu[1] - Ck[1], ek.gpu[2] - Ck[2]],
                  Sk = Xk.map((kk => Math.round(64 * kk))).join(","),
                  Tk = kk.get(Sk);
                return Tk ? Tk.count++ : kk.set(Sk, {
                  count: 1,
                  offset: Xk
                }), Ck
              }));
            let Tk = [0, 0, 0],
              wk = 0;
            for (const Ck of kk.values()) Ck.count > wk && (wk = Ck.count, Tk = Ck.offset);
            Ck.translations.set(Xk, Tk), Sk.forEach(((kk, Xk) => {
              var Sk;
              const wk = [ek[Xk][0] + Tk[0], ek[Xk][1] + Tk[1], ek[Xk][2] + Tk[2]];
              if (wk.every(((ek, Ck) => {
                  return Xk = kk.gpu[Ck], Sk = ek, Math.abs(Xk - Sk) <= Math.max(.001, 1e-6 * Math.abs(Sk));
                  var Xk, Sk
                }))) return;
              Ck.mismatches++, Ck.byDirection[ik(kk.record[2])]++, Ck.byDiagonal[Gk(kk.record[2])]++;
              const Vk = Qk(kk.record);
              Ck.byBand[Vk] = (null !== (Sk = Ck.byBand[Vk]) && void 0 !== Sk ? Sk : 0) + 1, Ck.first.length < Jk && Ck.first.push({
                ...kk,
                expected: wk
              })
            }))
          }
          return Ck
        }(kk.vertices),
        Ck = ek.byDirection.map(((kk, ek) => kk ? `${wk[ek]} ${kk}` : "")).filter(Boolean).join(" "),
        Xk = Object.entries(ek.byBand).map((kk => {
          let [ek, Ck] = kk;
          return `${ek}: ${Ck}`
        })).join(" ");
      if (Rk(`decode probe (${kk.reason}): ${ek.mismatches}/${ek.vertices} vertices differ from the CPU decode over ${kk.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ek.mismatches ? ` by direction [${Ck}] diagonal [0: ${ek.byDiagonal[0]} 1: ${ek.byDiagonal[1]}] extent [${Xk}]` : "")), kk.fed.records > 0 || kk.fed.failed > 0) {
        Rk(`decode probe input: ${kk.fed.differing}/${kk.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (kk.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (kk.fed.failed ? `; the feed failed on ${kk.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const ek of kk.fed.first) Rk(`  ${ek}`)
      }
      for (const Sk of ek.first) {
        const [kk, ek, Ck] = Sk.record;
        Rk(`  mismatch part ${Sk.group} r0 ${kk.toString(16)} r1 ${ek.toString(16)} r2 ${Ck.toString(16)} slot ${Sk.slot} (${wk[ik(Ck)]}): expected ${Sk.expected.map(Ik).join(",")} gpu ${Sk.gpu.map(Ik).join(",")}`)
      }
      lk(`decode probe translations: ${[...ek.translations].map((kk=>{let[ek,Ck]=kk;return`${ek}: ${Ck.map(Ik).join(",")}`})).join("; ")}`)
    }

    function sk(kk) {
      return kk.toString(16)
    }

    function Ik(kk) {
      return Number.isInteger(kk) ? String(kk) : kk.toFixed(3)
    }

    function tk(kk) {
      return null !== ck.K.pendingCheck ? Promise.resolve() : new Promise((ek => {
        let Ck = !1;
        const Xk = {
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
        ck.K.pendingCheck = Xk;
        const Sk = () => {
            ck.K.pendingCheck = null;
            try {
              ! function(kk) {
                Rk(`draw ranges (${kk.reason}): ${kk.terrainDraws} terrain draws in the frame, the first ${kk.draws.length} here`);
                for (const ek of kk.draws) {
                  const kk = ek.Ld.slice(0, 8).map((kk => {
                      let [ek, Ck] = kk;
                      return `${ek}+${Ck}`
                    })).join(" "),
                    Ck = ek.Ld.length > 8 ? ` (+${ek.Ld.length-8} ranges)` : "";
                  Rk(`  ${(0,ck.U)(ek.program)} ${ek.program.terrain} ${ek.call} ${kk}${Ck} x${ek.instances}${ek.group>=0?` part ${ek.group} chunk ${ek.chunk}`:""} | ${ek.attributes.join(" | ")}`)
                }
              }(Xk), Ek(Xk);
              Xk.draws.some((kk => "undefined" !== typeof WebGL2RenderingContext && kk.gl instanceof WebGL2RenderingContext)) || 0 === Xk.draws.length ? function(kk) {
                const ek = [],
                  Ck = new Map;
                for (const Xk of kk)
                  if ("undefined" !== typeof WebGL2RenderingContext && Xk.gl instanceof WebGL2RenderingContext)
                    for (const kk of Xk.pages) Ck.set("buf" === kk.kind ? kk.buffer : kk.texture, {
                      page: kk,
                      gl: Xk.gl
                    });
                for (const [Xk, {
                    page: Sk,
                    gl: Tk
                  }] of Ck) {
                  const kk = ck.X.get(Xk);
                  if (!kk) {
                    ek.push(`${Sk.kind}#${(0,ck.O)(Xk)}: no CPU copy (${ck.K.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Sk.kind) {
                    ek.push(Dk(`buf#${kk.id}`, kk, rk(Tk, Sk.buffer, 0, kk.bytes.length)));
                    continue
                  }
                  const Ck = hk(Tk, Sk.texture, kk.width, 0, kk.width * kk.height),
                    wk = 16 === kk.texelBytes ? new Uint8Array(Ck.buffer) : new Uint8Array(new Uint16Array(Ck).buffer);
                  ek.push(Dk(`tex#${kk.id} (${16===kk.texelBytes?"records":"light"})`, kk, wk))
                }
                for (const Xk of ek) Rk(`page readback ${Xk}`)
              }(Xk.draws) : Rk("page readback: none on WebGL1 (no buffer readback)")
            } catch (kk) {
              Rk(`check failed: ${String(kk)}`)
            }
            ek()
          },
          Tk = () => {
            if (Xk.draws.length > 0 && !Ck) return Ck = !0, void setTimeout(Sk, 0);
            Ck || requestAnimationFrame(Tk)
          };
        requestAnimationFrame(Tk), setTimeout((() => {
          Ck || (Ck = !0, Sk())
        }), 5e3)
      }))
    }
    var Wk = Ck(8338);
    let Hk = !1;
    const vk = new WeakMap,
      mk = new WeakMap,
      Ok = new WeakMap,
      gk = {
        gl: 0,
        lost: 0
      };
    let Nk = {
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
      Bk = {
        buffer: 0,
        texture: 0
      },
      Fk = 0;

    function ke(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (kk instanceof ArrayBuffer) return new Uint8Array(kk, ek, Ck || void 0);
      if (!ArrayBuffer.isView(kk)) return null;
      const Xk = "BYTES_PER_ELEMENT" in kk ? kk.BYTES_PER_ELEMENT : 1,
        Sk = kk.byteOffset + ek * Xk,
        Tk = Ck ? Ck * Xk : kk.byteLength - ek * Xk;
      return new Uint8Array(kk.buffer, Sk, Math.max(0, Tk))
    }

    function ee(kk, ek) {
      const Ck = function(kk) {
        switch (kk) {
          case ck.j.ARRAY_BUFFER:
            return ck.j.ARRAY_BUFFER_BINDING;
          case ck.j.ELEMENT_ARRAY_BUFFER:
            return ck.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case ck.j.COPY_READ_BUFFER:
            return ck.j.COPY_READ_BUFFER_BINDING;
          case ck.j.COPY_WRITE_BUFFER:
            return ck.j.COPY_WRITE_BUFFER_BINDING;
          case ck.j.UNIFORM_BUFFER:
            return ck.j.UNIFORM_BUFFER_BINDING;
          case ck.j.PIXEL_UNPACK_BUFFER:
            return ck.j.PIXEL_UNPACK_BUFFER_BINDING;
          case ck.j.TRANSFORM_FEEDBACK_BUFFER:
            return ck.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(ek);
      return Ck ? kk.getParameter(Ck) : null
    }

    function Ce(kk) {
      const ek = ck.X.get(kk);
      ek && (ck.K.shadowBytes -= ek.bytes.length, ck.X.delete(kk))
    }

    function Xe(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Ce(kk), ck.K.shadowBytes + ek > ck.G ? ck.K.uncopied++ : (ck.K.shadowBytes += ek, ck.X.set(kk, {
        id: (0, ck.O)(kk),
        bytes: new Uint8Array(ek),
        width: Ck,
        height: Xk,
        texelBytes: Sk,
        missed: 0
      }))
    }

    function Se(kk, ek) {
      for (const Ck of ["deleteBuffer", "deleteTexture"])(0, Wk.m)(kk, Ck, (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return Ck[0] && Ce(Ck[0]), (0, Wk.k)(kk, this, Ck)
      }));
      (0, Wk.m)(kk, "shaderSource", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return Ck[0] && "string" === typeof Ck[1] && vk.set(Ck[0], Ck[1]), (0, Wk.k)(kk, this, Ck)
      })), (0, Wk.m)(kk, "attachShader", (kk => function() {
        for (var ek, Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        const Tk = Xk[0],
          wk = null !== (ek = mk.get(Tk)) && void 0 !== ek ? ek : [];
        return wk.push(Xk[1]), mk.set(Tk, wk), (0, Wk.k)(kk, this, Xk)
      })), (0, Wk.m)(kk, "linkProgram", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = (0, Wk.k)(kk, this, Ck);
        return ck.K.inProbe || function(kk, ek) {
          var Ck, Xk, Sk;
          "undefined" !== typeof HTMLCanvasElement && kk.canvas instanceof HTMLCanvasElement && function(kk) {
            if (Ve.has(kk)) return;
            Ve.add(kk);
            for (const ek of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) kk.addEventListener(ek, (kk => {
              gk.lost < Wk.e && (gk.lost++, Rk(`${ek}${"statusMessage"in kk?`: ${String(kk.statusMessage)}`:""}`))
            }))
          }(kk.canvas);
          ck.K.context ??= kk;
          const Tk = null !== (Ck = mk.get(ek)) && void 0 !== Ck ? Ck : [];
          let wk = "",
            ik = "";
          for (const Yk of Tk) {
            var Gk;
            const kk = null !== (Gk = vk.get(Yk)) && void 0 !== Gk ? Gk : "";
            /\bgl_Position\b/.test(kk) ? wk = kk : ik = kk
          }
          const Vk = {
            id: (0, ck.O)(ek),
            name: null !== (Xk = null === (Sk = ck.y.exec(wk)) || void 0 === Sk ? void 0 : Sk[1]) && void 0 !== Xk ? Xk : null,
            gl: kk,
            vertex: wk,
            fragment: ik,
            terrain: Te(wk),
            checked: !1,
            firstDraw: !1
          };
          if (Ok.set(ek, Vk), ck.Q.push([ek, Vk]), null !== Vk.terrain) {
            const ek = Tk.map((ek => {
              var Ck;
              return null !== (Ck = kk.getShaderInfoLog(ek)) && void 0 !== Ck ? Ck : ""
            })).filter((kk => "" !== kk.trim()));
            ek.length > 0 && lk(`program ${(0,ck.U)(Vk)} (${Vk.terrain}) shader logs:\n${pk(ek.join("\n"))}`)
          }
        }(this, Ck[0]), Sk
      })), (0, Wk.m)(kk, "bufferData", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = (0, Wk.k)(kk, this, Ck);
        if (!ck.K.inProbe) {
          const kk = ee(this, Ck[0]);
          if (kk) {
            var Tk, wk, ik;
            const ek = "number" === typeof Ck[1] ? null : ke(Ck[1], null !== (Tk = Ck[3]) && void 0 !== Tk ? Tk : 0, null !== (wk = Ck[4]) && void 0 !== wk ? wk : 0);
            var Gk;
            if (Xe(kk, "number" === typeof Ck[1] ? Ck[1] : null !== (ik = null === ek || void 0 === ek ? void 0 : ek.length) && void 0 !== ik ? ik : 0), ek) null === (Gk = ck.X.get(kk)) || void 0 === Gk || Gk.bytes.set(ek)
          }
        }
        return Sk
      })), (0, Wk.m)(kk, "bufferSubData", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = (0, Wk.k)(kk, this, Ck);
        if (!ck.K.inProbe) {
          var Tk, wk;
          const kk = ee(this, Ck[0]),
            ek = kk ? ck.X.get(kk) : void 0,
            Xk = ke(Ck[2], null !== (Tk = Ck[3]) && void 0 !== Tk ? Tk : 0, null !== (wk = Ck[4]) && void 0 !== wk ? wk : 0);
          if (ek && Xk) {
            const kk = Ck[1];
            ek.bytes.set(Xk.subarray(0, Math.max(0, ek.bytes.length - kk)), kk), oe("buffer", ek, kk, Xk.length)
          }
        }
        return Sk
      })), ek && ((0, Wk.m)(kk, "copyBufferSubData", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = (0, Wk.k)(kk, this, Ck);
        if (!ck.K.inProbe) {
          const [kk, ek, Xk, Sk, Tk] = Ck, wk = ee(this, kk), ik = ee(this, ek), Gk = wk ? ck.X.get(wk) : void 0, Vk = ik ? ck.X.get(ik) : void 0;
          Vk && (Gk ? Vk.bytes.set(Gk.bytes.slice(Xk, Xk + Tk), Sk) : Vk.missed++)
        }
        return Sk
      })), (0, Wk.m)(kk, "texStorage2D", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = (0, Wk.k)(kk, this, Ck),
          [, , Tk, wk, ik] = Ck;
        if (!ck.K.inProbe && (Tk === ck.j.RGBA32UI || Tk === ck.j.RGBA16UI)) {
          const kk = this.getParameter(ck.j.TEXTURE_BINDING_2D),
            ek = Tk === ck.j.RGBA32UI ? 16 : 8;
          kk && (ck.I.set(kk, ek), Xe(kk, wk * ik * ek, wk, ik, ek))
        }
        return Sk
      })), (0, Wk.m)(kk, "texSubImage2D", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = (0, Wk.k)(kk, this, Ck);
        return !ck.K.inProbe && Ck.length >= 9 && Ck[0] === ck.j.TEXTURE_2D && 0 === Ck[1] && function(kk, ek) {
          var Ck;
          const Xk = kk.getParameter(ck.j.TEXTURE_BINDING_2D),
            Sk = Xk ? ck.X.get(Xk) : void 0;
          if (!Sk) return;
          const [, , Tk, wk, ik, Gk] = ek;
          let Vk = ke(ek[8], null !== (Ck = ek[9]) && void 0 !== Ck ? Ck : 0);
          if (null === Vk && "number" === typeof ek[8]) {
            const Ck = ee(kk, ck.j.PIXEL_UNPACK_BUFFER),
              Xk = Ck ? ck.X.get(Ck) : void 0;
            Vk = Xk ? Xk.bytes.subarray(ek[8]) : null
          }
          if (null === Vk) return void Sk.missed++;
          const Yk = kk.getParameter(ck.j.UNPACK_ROW_LENGTH) || ik,
            dk = kk.getParameter(ck.j.UNPACK_SKIP_ROWS),
            uk = kk.getParameter(ck.j.UNPACK_SKIP_PIXELS),
            Kk = Sk.texelBytes;
          for (let Qk = 0; Qk < Gk; Qk++) {
            const kk = ((dk + Qk) * Yk + uk) * Kk,
              ek = ((wk + Qk) * Sk.width + Tk) * Kk;
            Sk.bytes.set(Vk.subarray(kk, kk + ik * Kk), ek)
          }
          oe("texture", Sk, (wk * Sk.width + Tk) * Kk, ik * Gk * Kk)
        }(this, Ck), Sk
      })), (0, Wk.m)(kk, "copyTexSubImage2D", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = Ck[0] === ck.j.TEXTURE_2D ? this.getParameter(ck.j.TEXTURE_BINDING_2D) : null,
          Tk = Sk ? ck.X.get(Sk) : void 0;
        return Tk && Tk.missed++, (0, Wk.k)(kk, this, Ck)
      })));
      for (const Ck of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Wk.m)(kk, Ck, (kk => function() {
        for (var ek = arguments.length, Xk = new Array(ek), Sk = 0; Sk < ek; Sk++) Xk[Sk] = arguments[Sk];
        const Tk = (0, Wk.k)(kk, this, Xk);
        return ck.K.inProbe || ie(this, Ck, Xk), Tk
      }));
      (0, Wk.m)(kk, "getExtension", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        const Sk = (0, Wk.k)(kk, this, Ck);
        return Sk && "object" === typeof Sk && function(kk, ek, Ck) {
          const Xk = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(ek in Xk) || Ck.bloxdRenderDebug) return;
          Ck.bloxdRenderDebug = !0;
          for (const Sk of Xk[ek]) {
            const ek = Ck[Sk];
            "function" === typeof ek && (Ck[Sk] = function() {
              for (var Xk = arguments.length, Tk = new Array(Xk), wk = 0; wk < Xk; wk++) Tk[wk] = arguments[wk];
              const ik = (0, Wk.k)(ek, Ck, Tk);
              return ck.K.inProbe || ie(kk, Sk, Tk), ik
            })
          }
        }(this, Ck[0], Sk), Sk
      }))
    }

    function oe(kk, ek, Ck, Xk) {
      Bk[kk] += Xk, Fk < 32 && ek.bytes.length >= 1 << 20 && (Fk++, lk(`upload ${kk} #${ek.id} +${Ck} ${Xk} B`))
    }

    function Te(kk) {
      if (!kk.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(kk) || /in uvec3 _p2vs_location0\b/.test(kk) ? "inst" : "tex"
    }

    function we(kk, ek, Ck) {
      var Xk;
      if (Ck.checked) return;
      Ck.checked = !0;
      const Sk = kk.getProgramParameter(ek, ck.j.LINK_STATUS),
        Tk = (null !== (Xk = kk.getProgramInfoLog(ek)) && void 0 !== Xk ? Xk : "").trim();
      var wk;
      null === Ck.terrain && Sk || (Rk(`program ${(0,ck.U)(Ck)} ${null!==(wk=Ck.terrain)&&void 0!==wk?wk:"other"} link ${Sk?"ok":"FAILED"}${Tk?`: ${pk(Tk,300)}`:""}`), Tk && lk(`program ${(0,ck.U)(Ck)} link log:\n${pk(Tk)}`))
    }

    function ie(kk, ek, Ck) {
      var Xk;
      const Sk = kk.getParameter(ck.j.CURRENT_PROGRAM),
        Tk = Sk ? Ok.get(Sk) : void 0;
      if (!Sk || !Tk) return;
      const wk = null !== (Xk = Tk.terrain) && void 0 !== Xk ? Xk : "other",
        {
          Ld: ik,
          instances: Gk
        } = function(kk, ek) {
          switch (kk) {
            case "drawArrays":
              return {
                Ld: [
                  [ek[1], ek[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Ld: [
                  [ek[1], ek[2]]
                ], instances: ek[3]
              };
            case "drawElements":
              return {
                Ld: [
                  [0, ek[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Ld: [
                  [0, ek[1]]
                ], instances: ek[4]
              };
            case "multiDrawArraysWEBGL": {
              const kk = ek[1],
                Ck = ek[3],
                Xk = ek[2],
                Sk = ek[4],
                Tk = [];
              for (let wk = 0; wk < ek[5]; wk++) Tk.push([kk[Xk + wk], Ck[Sk + wk]]);
              return {
                Ld: Tk,
                instances: 1
              }
            }
            default:
              return {
                Ld: [], instances: 0
              }
          }
        }(ek, Ck),
        Vk = "inst" === Tk.terrain ? Gk : ik.reduce(((kk, ek) => {
          let [, Ck] = ek;
          return kk + Ck
        }), 0) / 6;
      if (Nk[wk].draws++, Nk[wk].faces += Vk, null === Tk.terrain) return;
      if (ck.K.context = kk, !Tk.firstDraw) {
        Tk.firstDraw = !0, we(kk, Sk, Tk), Ge || (Ge = !0, Rk(function(kk) {
          var ek;
          const Ck = kk.getParameter(ck.j.DEPTH_FUNC),
            Xk = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Sk = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in kk && kk.getParameter(ck.j.DRAW_FRAMEBUFFER_BINDING)) {
            const ek = kk;
            Sk = ek.getFramebufferAttachmentParameter(ck.j.DRAW_FRAMEBUFFER, ck.j.DEPTH_ATTACHMENT, ck.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ek.getFramebufferAttachmentParameter(ck.j.DRAW_FRAMEBUFFER,ck.j.DEPTH_ATTACHMENT,ck.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(ek.getFramebufferAttachmentParameter(ck.j.DRAW_FRAMEBUFFER,ck.j.DEPTH_ATTACHMENT,ck.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Tk = kk.getParameter(ck.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(ek=Xk[Ck])&&void 0!==ek?ek:`0x${Ck.toString(16)}`} clear ${Tk}${516===Ck||518===Ck?" (reverse-Z)":""}, samples ${String(kk.getParameter(ck.j.SAMPLES))}, ${Sk}`
        }(kk)));
        const Ck = kk.getError();
        Ck !== ck.j.NO_ERROR && gk.gl < Wk.e && (gk.gl++, Rk(`GL error 0x${Ck.toString(16)} after program ${(0,ck.U)(Tk)}'s first terrain draw (${ek})`))
      }
      const Yk = ck.K.pendingCheck;
      null !== Yk && (Yk.terrainDraws++, Yk.draws.length < Wk.i && nk(kk, Sk, Tk, ek, ik, Gk))
    }
    let Ge = !1;
    const Ve = new WeakSet;
    var Ye = Ck(7671),
      de = Ck(8345);
    const ue = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Ke = !1;
    const Qe = new WeakSet,
      Je = new WeakMap,
      Pe = new WeakMap,
      xe = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let ce = 0,
      Ae = !1,
      ye = null,
      Ue = {
        draws: 0,
        faces: 0
      };

    function Re(kk) {
      const ek = globalThis[kk];
      return null === ek || void 0 === ek ? void 0 : ek.prototype
    }

    function le(kk) {
      return kk && "function" === typeof kk[Symbol.iterator] ? [...kk].sort().join(" ") : ""
    }

    function pe(kk, ek) {
      const Ck = null !== kk && void 0 !== kk ? kk : {},
        Xk = null !== ek && void 0 !== ek ? ek : Object.keys(Object.getPrototypeOf(Ck)).concat(Object.keys(Ck));
      return [...new Set(Xk)].filter((kk => "number" === typeof Ck[kk])).map((kk => `${kk} ${String(Ck[kk])}`)).join(", ")
    }

    function ne(kk, ek) {
      var Ck;
      const Xk = null !== (Ck = ek.vertex) && void 0 !== Ck ? Ck : {};
      if (Xk.module && Qe.has(Xk.module)) {
        var Sk;
        const Ck = String(null !== (Sk = Xk.entryPoint) && void 0 !== Sk ? Sk : "");
        if (Ck.startsWith("vs_packed") && Je.set(kk, Ck), !Ae) {
          var Tk, wk, ik, Gk, Vk;
          Ae = !0;
          const kk = null !== (Tk = ek.depthStencil) && void 0 !== Tk ? Tk : {},
            Xk = null !== (wk = ek.multisample) && void 0 !== wk ? wk : {},
            Sk = String(null !== (ik = kk.depthCompare) && void 0 !== ik ? ik : "");
          Rk(`WebGPU terrain pipeline ${Ck}: depth ${String(null!==(Gk=kk.format)&&void 0!==Gk?Gk:"none")} ${Sk}${Sk.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Vk=Xk.count)&&void 0!==Vk?Vk:1)}`)
        }
      }
    }

    function fe(kk) {
      (0, Wk.m)(kk, "setPipeline", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return Pe.set(this, Ck[0]), (0, Wk.k)(kk, this, Ck)
      }));
      for (const ek of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Wk.m)(kk, ek, (kk => function() {
        const Ck = Pe.get(this),
          Xk = Ck ? Je.get(Ck) : void 0;
        for (var Sk = arguments.length, Tk = new Array(Sk), wk = 0; wk < Sk; wk++) Tk[wk] = arguments[wk];
        return void 0 !== Xk && Ze(ek, Xk, Tk), (0, Wk.k)(kk, this, Tk)
      }))
    }

    function Ze(kk, ek, Ck) {
      var Xk;
      (Ue.draws++, "draw" === kk || "drawIndexed" === kk) && (Ue.faces += Ck[0] * (null !== (Xk = Ck[1]) && void 0 !== Xk ? Xk : 1) / 6);
      if (null !== ye && ye.length < Wk.i) {
        const Xk = ("draw" === kk ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === kk ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((ek, Xk) => {
          const Sk = kk.endsWith("Indirect") ? Ck[1] : Ck[Xk];
          return `${ek} ${String(null!==Sk&&void 0!==Sk?Sk:"instances"===ek?1:0)}`
        }));
        ye.push(`  ${ek} ${kk} ${Xk.join(" ")}`)
      }
    }

    function ae() {
      if (Ke || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Ke = !0, (0, Wk.m)(Re("GPU"), "requestAdapter", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return (0, Wk.k)(kk, this, Ck).then((kk => {
          var ek;
          kk ? function(kk) {
            var ek;
            const Ck = null !== (ek = kk.info) && void 0 !== ek ? ek : {};
            Rk(`WebGPU adapter ${["vendor","architecture","device","description"].map((kk=>{var ek;return`${kk} "${String(null!==(ek=Ck[kk])&&void 0!==ek?ek:"")}"`})).join(" ")}${kk.isFallbackAdapter?" (fallback)":""}`), Rk(`WebGPU adapter features ${le(kk.features)}`), Rk(`WebGPU adapter limits ${pe(kk.limits,ue)}`), lk(`WebGPU adapter all limits ${pe(kk.limits,null)}`)
          }(kk) : Rk(`WebGPU requestAdapter(${JSON.stringify(null!==(ek=Ck[0])&&void 0!==ek?ek:{})}) gave none`);
          return kk
        }))
      })), (0, Wk.m)(Re("GPUAdapter"), "requestDevice", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return (0, Wk.k)(kk, this, Ck).then((kk => (function(kk) {
          Rk(`WebGPU device features ${le(kk.features)}`), Rk(`WebGPU device limits ${pe(kk.limits,ue)}`), kk.addEventListener("uncapturederror", (kk => {
            if (xe.uncaptured < Wk.e) {
              var ek, Ck, Xk;
              xe.uncaptured++;
              const Sk = kk.error;
              Rk(`WebGPU uncaptured ${null!==(ek=null===Sk||void 0===Sk||null===(Ck=Sk.constructor)||void 0===Ck?void 0:Ck.name)&&void 0!==ek?ek:"error"}: ${pk(String(null!==(Xk=null===Sk||void 0===Sk?void 0:Sk.message)&&void 0!==Xk?Xk:""),600)}`)
            }
          }));
          const ek = kk.lost;
          null === ek || void 0 === ek || ek.then((kk => {
            var ek;
            Rk(`WebGPU device lost (${String(kk.reason)}): ${pk(String(null!==(ek=kk.message)&&void 0!==ek?ek:""),600)}`)
          }))
        }(kk), kk)), (kk => {
          throw Rk(`WebGPU requestDevice failed: ${String(kk)}`), kk
        }))
      }));
      const kk = Re("GPUDevice");
      (0, Wk.m)(kk, "createShaderModule", (kk => function() {
        for (var ek, Ck, Xk = arguments.length, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++) Sk[Tk] = arguments[Tk];
        const wk = (0, Wk.k)(kk, this, Sk);
        return function(kk, ek) {
          const Ck = ek.includes("decodeQuad");
          Ck && Qe.add(kk);
          const Xk = kk.getCompilationInfo;
          null === Xk || void 0 === Xk || Xk.call(kk).then((kk => {
            if (0 === kk.messages.length && !Ck) return;
            const ek = {};
            for (const Ck of kk.messages) {
              var Xk;
              ek[String(Ck.type)] = (null !== (Xk = ek[String(Ck.type)]) && void 0 !== Xk ? Xk : 0) + 1
            }
            const Sk = kk.messages.map((kk => `${String(kk.type)} ${String(kk.lineNum)}:${String(kk.linePos)} ${String(kk.message)}`)).join("\n");
            xe.compile < Wk.e && (xe.compile++, Rk(`WebGPU ${Ck?"terrain ":""}shader module compiled: ${JSON.stringify(ek)}${Sk?` first: ${pk(Sk.split("\n")[0],300)}`:""}`)), Sk && lk(`WebGPU shader module messages:\n${pk(Sk)}`)
          }))
        }(wk, String(null !== (ek = (null !== (Ck = Sk[0]) && void 0 !== Ck ? Ck : {}).code) && void 0 !== ek ? ek : "")), wk
      })), (0, Wk.m)(kk, "createRenderPipeline", (kk => function() {
        for (var ek, Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        const Tk = (0, Wk.k)(kk, this, Xk);
        return ne(Tk, null !== (ek = Xk[0]) && void 0 !== ek ? ek : {}), Tk
      })), (0, Wk.m)(kk, "createRenderPipelineAsync", (kk => function() {
        for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
        return (0, Wk.k)(kk, this, Ck).then((kk => {
          var ek;
          return ne(kk, null !== (ek = Ck[0]) && void 0 !== ek ? ek : {}), kk
        }), (kk => {
          var ek;
          throw function(kk, ek) {
            var Ck, Xk, Sk;
            if (xe.rejected >= Wk.e) return;
            xe.rejected++;
            const {
              reason: Tk,
              message: wk
            } = null !== ek && void 0 !== ek ? ek : {}, ik = String(null !== (Ck = (null !== (Xk = kk.vertex) && void 0 !== Xk ? Xk : {}).entryPoint) && void 0 !== Ck ? Ck : "");
            Rk(`WebGPU pipeline "${String(null!==(Sk=kk.label)&&void 0!==Sk?Sk:"")}" ${ik} rejected (${String(null!==Tk&&void 0!==Tk?Tk:"no reason")}): ${pk(String(null!==wk&&void 0!==wk?wk:ek),600)}`)
          }(null !== (ek = Ck[0]) && void 0 !== ek ? ek : {}, kk), kk
        }))
      })), (0, Wk.m)(Re("GPUCanvasContext"), "configure", (kk => function() {
        for (var ek, Ck = arguments.length, Xk = new Array(Ck), Sk = 0; Sk < Ck; Sk++) Xk[Sk] = arguments[Sk];
        const Tk = null !== (ek = Xk[0]) && void 0 !== ek ? ek : {};
        var wk, ik;
        ce++ < 3 && Rk(`WebGPU canvas ${String(Tk.format)} ${String(null!==(wk=Tk.colorSpace)&&void 0!==wk?wk:"srgb")} alpha ${String(null!==(ik=Tk.alphaMode)&&void 0!==ik?ik:"opaque")}`);
        return (0, Wk.k)(kk, this, Xk)
      })), fe(Re("GPURenderPassEncoder")), fe(Re("GPURenderBundleEncoder"))
    }
    const qe = 1e4,
      be = 6e4,
      re = 5e3,
      Me = 3e3,
      je = 100;
    let Le = null,
      ze = !1,
      he = {
        ...Ye.d
      },
      De = !1,
      Ee = null,
      se = 0,
      Ie = () => {};
    const te = new Promise((kk => {
      Ie = kk
    }));

    function We() {
      var kk;
      ze || (ze = !0, he = Object.assign(window.bloxdRenderDebug ??= {
        ...Ye.d
      }, {
        faceCull: "0" === (0, Tk.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (kk = (0, Tk.m)("adrenoProbe")) && void 0 !== kk ? kk : ""
      }), Rk("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Hk || "undefined" === typeof window || (Hk = !0, "undefined" !== typeof WebGL2RenderingContext && Se(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Se(WebGLRenderingContext.prototype, !1)), ae(), (0, Tk.c)("renderProbe", (() => {
        Ne("console")
      })), Oe(), setInterval(Fe, re))
    }

    function He(kk) {
      var ek, Ck;
      We(), Le = null !== (ek = null === kk || void 0 === kk ? void 0 : kk.backend) && void 0 !== ek ? ek : null;
      const Xk = `, renderer param ${null!==(Ck=(0,Tk.m)("renderer"))&&void 0!==Ck?Ck:"none"}, faceCull ${"0"===he.faceCull?"off (whole parts)":"on"}, adrenoProbe ${he.adrenoProbe||"none"}`;
      Rk(`${(0,de.e)(kk)}${null===kk?"":Xk}`)
    }

    function ve() {
      const kk = performance.now(),
        ek = me(te, qe, be).then((ek => Ne(`${Math.round((performance.now()-kk)/1e3)} s after playable${ek?"":", no terrain drawn yet"}`)));
      (0, Sk.e)(Rk, (async () => {
        await ek, await Ee
      }))
    }
    async function me(kk, ek, Ck) {
      const Sk = (0, Xk.c)(Ck).then((() => !1));
      return await (0, Xk.c)(ek), Promise.race([kk.then((() => !0)), Sk])
    }

    function Oe() {
      requestAnimationFrame((() => {
        se++, Oe()
      }))
    }

    function ge() {
      var kk, ek, Ck;
      if (De) return;
      (De = !0, Rk(`renderer caps ${null!==(kk=he.caps)&&void 0!==kk?kk:"(not noted)"}; terrain fetch ${null!==(ek=he.fetch)&&void 0!==ek?ek:"(not noted)"}`), he.adrenoProbe) && Rk(`adrenoProbe ${he.adrenoProbe} asked; in force (storage fetch only): ${null!==(Ck=he.probe)&&void 0!==Ck?Ck:"(not noted)"}`);
      const Xk = ck.K.context;
      if (Xk) {
        for (const kk of function(kk) {
            var ek;
            const Ck = [],
              Xk = kk.getExtension("WEBGL_debug_renderer_info"),
              Sk = Xk ? kk.getParameter(Xk.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Tk = Xk ? kk.getParameter(Xk.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Ck.push(`GL ${String(kk.getParameter(kk.VERSION))} | ${String(kk.getParameter(kk.SHADING_LANGUAGE_VERSION))} | ${String(kk.getParameter(kk.VENDOR))} / ${String(kk.getParameter(kk.RENDERER))}`), Ck.push(`GL unmasked ${Sk} / ${Tk}`);
            const wk = [
              ["MAX_TEXTURE_SIZE", kk.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", kk.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", kk.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", kk.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", kk.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", kk.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", kk.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in kk && wk.push(["MAX_UNIFORM_BLOCK_SIZE", kk.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", kk.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", kk.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", kk.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Ck.push(`GL limits ${wk.map((ek=>{let[Ck,Xk]=ek;return`${Ck} ${String(kk.getParameter(Xk))}`})).join(", ")}`);
            const ik = (ek, Ck) => {
              const Xk = kk.getShaderPrecisionFormat(ek, kk.HIGH_FLOAT),
                Sk = kk.getShaderPrecisionFormat(ek, kk.HIGH_INT);
              return `${Ck} highp float ${Xk?`${Xk.rangeMin}/${Xk.rangeMax}/${Xk.precision}`:"?"} int ${Sk?`${Sk.rangeMin}/${Sk.rangeMax}/${Sk.precision}`:"?"}`
            };
            Ck.push(`GL precision ${ik(kk.VERTEX_SHADER,"VS")}, ${ik(kk.FRAGMENT_SHADER,"FS")}`);
            const Gk = kk.getContextAttributes();
            return Ck.push(`GL context ${JSON.stringify(Gk)} drawingBuffer ${kk.drawingBufferWidth}x${kk.drawingBufferHeight}${"drawingBufferFormat"in kk?` format 0x${Number(kk.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in kk?` ${String(kk.drawingBufferColorSpace)}`:""}`), Ck.push(`GL extensions ${(null!==(ek=kk.getSupportedExtensions())&&void 0!==ek?ek:[]).join(" ")}`), Ck
          }(Xk)) Rk(kk);
        ! function() {
          if (!ck.K.context) return;
          let kk = 0,
            ek = 0;
          for (const [Ck, Xk] of ck.Q) !Xk.gl.isContextLost() && Xk.gl.isProgram(Ck) && (ek++, we(Xk.gl, Ck, Xk), null !== Xk.terrain && kk++);
          Rk(`programs: ${ek} live of ${ck.Q.length} linked, ${kk} packed terrain; CPU page copies ${Math.round(ck.K.shadowBytes/1048576)} MiB (${ck.K.uncopied} over budget)`)
        }()
      }
    }

    function Ne(kk) {
      return Ee ??= async function(kk) {
        ge(), "webgpu" === Le ? (Be(), "1" === he.slotCheck && Rk("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), he.slotCheck = "1", await
          function(kk) {
            if (null !== ye) return Promise.resolve();
            const ek = [];
            return ye = ek, new Promise((Ck => {
              setTimeout((() => {
                ye = null, Rk(`WebGPU draw ranges (${kk}): ${ek.length} terrain draws recorded in a second (first ${Wk.i}; bundles replay without new ones)`);
                for (const kk of ek) Rk(kk);
                Ck()
              }), 1e3)
            }))
          }(kk), await async function() {
            if (await (0, Ye.j)(he, "slotCheck", ["1"], Me, je), "1" === he.slotCheck) return void Rk(`slot check: no answer in ${Me} ms (only the storage fetch has one; a later answer logs on its own)`);
            Be()
          }()) : await tk(kk);
        Rk(`check (${kk}) done: bloxdDebug.save() downloads it all`)
      }(kk).catch((ek => {
        Rk(`check (${kk}) failed: ${String(ek)}`)
      })).finally((() => {
        Ee = null
      })), Ee
    }

    function Be() {
      void 0 !== he.slotCheck && "1" !== he.slotCheck && (Rk(he.slotCheck), delete he.slotCheck)
    }

    function Fe() {
      const kk = kk => se ? (kk / se).toFixed(1) : "0",
        ek = function() {
          const kk = Ue;
          return Ue = {
            draws: 0,
            faces: 0
          }, kk
        }(),
        Ck = function() {
          const kk = Nk;
          return Nk = {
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
        Xk = function() {
          const kk = Bk;
          return Bk = {
            buffer: 0,
            texture: 0
          }, kk
        }();
      Be(), ("webgpu" === Le ? ek.draws : Ck.inst.draws + Ck.tex.draws) > 0 && Ie();
      const Sk = "webgpu" === Le ? [`terrain ${kk(ek.draws)} draws ${kk(ek.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((kk => Ck[kk].draws > 0)).map((ek => `${ek} ${kk(Ck[ek].draws)} draws ${kk(Ck[ek].faces)} faces a frame`));
      Rk(`${se} frames: ${Sk.join(", ")||"no draws"}; uploaded ${Math.round(Xk.buffer/1024)} KiB to buffers, ${Math.round(Xk.texture/1024)} KiB to data textures`), se = 0
    }
  },
  8329: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => wk,
      G: () => Qk,
      I: () => yk,
      K: () => Uk,
      O: () => pk,
      Q: () => ck,
      R: () => Tk,
      U: () => xk,
      X: () => Ak,
      b: () => Gk,
      e: () => Vk,
      g: () => Yk,
      j: () => Xk,
      m: () => Jk,
      n: () => ik,
      p: () => dk,
      q: () => uk,
      s: () => Sk,
      w: () => Kk,
      y: () => Pk
    });
    const Xk = {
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
      Sk = "_vs2fs_location0";

    function Tk(kk) {
      return kk.replace(`\nvec3 ${Sk} = vec3(0);\n`, `\nout vec3 ${Sk};\n`)
    }
    const wk = 0,
      ik = 4,
      Gk = 6,
      Vk = [0, 1, 2, 0, 2, 3],
      Yk = 2048,
      dk = 4,
      uk = 256,
      Kk = 64,
      Qk = 268435456,
      Jk = 65536,
      Pk = /^#version [^\n]*\/\/ program (\S+)$/m;

    function xk(kk) {
      return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
    }
    const ck = [],
      Ak = new WeakMap,
      yk = new WeakMap,
      Uk = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Rk = 1;
    const lk = new WeakMap;

    function pk(kk) {
      if (null === kk) return 0;
      let ek = lk.get(kk);
      return void 0 === ek && (ek = Rk++, lk.set(kk, ek)), ek
    }
  },
  8338: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk,
      k: () => wk,
      m: () => ik
    });
    var Xk = Ck(8340);
    const Sk = 20,
      Tk = 24,
      wk = Reflect.apply;

    function ik(kk, ek, Ck) {
      if (!kk) return;
      const Sk = kk[ek];
      if ("function" === typeof Sk) {
        const Tk = Ck(Sk);
        kk[ek] = Tk, (0, Xk.h)(Tk, Sk)
      }
    }
  },
  8345: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(6524);

    function Sk(kk) {
      var ek;
      let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, Xk.d)();
      if (null === kk) return "backend: none picked (no renderer build)";
      const Sk = kk.adapter ? `${kk.adapter.vendor}/${kk.adapter.architecture}` : "none",
        Tk = null !== (ek = kk.featureLevel) && void 0 !== ek ? ek : kk.adapter ? "core" : "none",
        wk = null === Ck ? "" : `, android_compat_webgpu_v1 ${Ck}`;
      return `backend ${kk.backend}: reason ${kk.reason}, source ${kk.source}, adapter ${Sk}, featureLevel ${Tk}${wk}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);