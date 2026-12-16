export const id = 69;
export const ids = [69];
export const modules = {
  7657: (II, JI, iI) => {
    iI.d(JI, {
      d: () => uI
    });
    var pI = iI(12),
      rI = iI(19),
      mI = iI(1680),
      EI = iI(1746);
    const gI = 3e4,
      wI = 1e3;

    function MI() {
      return "visible" === document.visibilityState && "inGame" === pI.d.get("gameState") && (0, mI.y)()
    }

    function uI(II, JI) {
      (0, EI.u)() || function(II, JI, iI) {
        let pI = 0;
        const rI = setInterval((() => {
          JI() && (pI += wI, pI >= II && (clearInterval(rI), iI()))
        }), wI)
      }(gI, MI, (() => {
        JI().then((() => {
          II(`saved for the player after ${gI/1e3} s of play`), (0, EI.H)(), rI.p.Mx("chat", {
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
  7652: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      installRenderDebug: () => SJ,
      renderDebugPlayable: () => dJ,
      startRenderDebug: () => TJ,
      waitForDraw: () => aJ
    });
    var pI = iI(2549),
      rI = iI(7657),
      mI = iI(1746);
    const EI = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function gI(II) {
      return 7 & II
    }

    function wI(II) {
      return II >>> 11 & 1
    }

    function MI(II) {
      return [1 + (II >>> 18 & 63), 1 + (II >>> 24 & 63)]
    }

    function uI(II, JI) {
      const [iI, , pI] = II, rI = gI(pI), mI = function(II, JI, iI) {
        return JI + (1 === (22 >>> II & 1) ? 4 - iI : iI) & 3
      }(rI, wI(pI), JI), EI = rI >>> 1, [uI, xI] = MI(iI), kI = 1 === mI || 2 === mI ? uI : 0, eI = mI >= 2 ? xI : 0, PI = [63 & iI, iI >>> 6 & 63, iI >>> 12 & 63];
      return PI[2 === EI ? 0 : 2] += kI, PI[1 === EI ? 0 : 1] += eI, PI[1] += function(II, JI, iI) {
        if (II >>> 21 & 1) return 0;
        const pI = JI >>> 1 !== 1;
        return (pI ? iI >= 2 : 2 === JI) ? -(II >>> 12 & 15) / 16 : pI ? (II >>> 24 & 15) / 16 : 0
      }(pI, rI, mI), PI
    }

    function xI(II) {
      const JI = Math.max(...MI(II[0]));
      return 1 === JI ? "1" : JI <= 4 ? "2-4" : JI <= 16 ? "5-16" : "17-64"
    }
    const kI = 16;

    function eI(II) {
      let JI = 2166136261;
      for (let iI = 0; iI < II.length; iI++) JI = Math.imul(JI ^ II[iI], 16777619);
      return JI >>> 0
    }

    function PI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const pI = Math.max(0, JI - iI),
        rI = Math.min(II.length, JI + iI),
        mI = [];
      for (let EI = pI; EI < rI; EI++) {
        const iI = II[EI].toString(16).padStart(2, "0");
        mI.push(EI === JI ? `[${iI}]` : iI)
      }
      return mI.join(" ")
    }
    var DI = iI(7666);
    class LI {
      constructor(II, JI) {
        this.print = II, this.now = JI, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Px = [], this.dropped = 0
      }
      line(II) {
        const JI = this.now();
        if (JI - this.second >= 1e3 && (this.second = JI, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(II);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${II} (the last line here: the rest go to bloxdDebug.save())` : II)
      }
      keep(II) {
        this.sections++, this.store(II)
      }
      store(II) {
        this.Px.push(`${new Date(Date.now()).toISOString()} ${II}`), this.Px.length > 2e4 && (this.Px.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Px].join("\n")
      }
    }
    let XI = null;

    function HI() {
      if (null === XI) {
        const II = new LI((II => {
          (0, mI.k)("render", II)
        }), (() => performance.now()));
        (0, mI.g)("render", (() => II.dump())), XI = II
      }
      return XI
    }

    function qI(II) {
      HI().line(II)
    }

    function hI(II) {
      HI().keep(II)
    }

    function ZI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return II.length <= JI ? II : `${II.slice(0,JI)}... (${II.length-JI} more characters)`
    }

    function KI(II, JI, iI, pI, rI, mI) {
      const EI = DI.L.pendingCheck;
      if (null === EI) return;
      const gI = "undefined" !== typeof WebGL2RenderingContext && II instanceof WebGL2RenderingContext,
        wI = {
          gl: II,
          program: iI,
          call: pI,
          Lk: rI,
          instances: mI,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (EI.draws.push(wI), gI) try {
        const pI = function(II) {
          const JI = [],
            iI = new Map,
            pI = Math.min(16, II.getParameter(DI.o.MAX_VERTEX_ATTRIBS));
          for (let rI = 0; rI < pI; rI++) {
            if (!II.getVertexAttrib(rI, DI.o.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const pI = II.getVertexAttrib(rI, DI.o.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              mI = II.getVertexAttribOffset(rI, DI.o.VERTEX_ATTRIB_ARRAY_POINTER),
              EI = II.getVertexAttrib(rI, DI.o.VERTEX_ATTRIB_ARRAY_STRIDE),
              gI = II.getVertexAttrib(rI, DI.o.VERTEX_ATTRIB_ARRAY_SIZE),
              wI = II.getVertexAttrib(rI, DI.o.VERTEX_ATTRIB_ARRAY_TYPE),
              MI = "VERTEX_ATTRIB_ARRAY_INTEGER" in II && II.getVertexAttrib(rI, DI.o.VERTEX_ATTRIB_ARRAY_INTEGER),
              uI = "VERTEX_ATTRIB_ARRAY_DIVISOR" in II ? II.getVertexAttrib(rI, DI.o.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            iI.set(rI, {
              buffer: pI,
              offset: mI,
              stride: EI
            }), JI.push(`@${rI} buf#${(0,DI.N)(pI)} +${mI} stride ${EI} ${gI}x0x${wI.toString(16)}${MI?" int":""} div ${uI}`)
          }
          return {
            lines: JI,
            byLocation: iI
          }
        }(II);
        if (wI.attributes = pI.lines, "inst" === iI.terrain) {
          const {
            group: rI,
            chunk: gI
          } = function(II, JI, iI) {
            const pI = JI.get(DI.c),
              rI = II.getVertexAttrib(DI.c, DI.o.CURRENT_VERTEX_ATTRIB),
              mI = pI ? `+${pI.offset}` : rI ? Array.from(rI).slice(0, 3).join(",") : "?";
            let EI = iI.groups.get(mI);
            return void 0 === EI && (EI = iI.groups.size, iI.groups.set(mI, EI)), {
              group: EI,
              chunk: mI
            }
          }(II, pI.byLocation, EI);
          wI.group = rI, wI.chunk = gI;
          for (const II of [DI.G, DI.t]) {
            var MI;
            const JI = null === (MI = pI.byLocation.get(II)) || void 0 === MI ? void 0 : MI.buffer;
            JI && wI.pages.push({
              kind: "buf",
              buffer: JI
            })
          }! function(II, JI, iI, pI, rI, mI, EI) {
            const gI = pI.get(DI.G),
              wI = EI.parts.get(mI);
            if (void 0 === wI && EI.parts.size >= DI.w) return;
            const MI = Math.min(rI, DI.C, DI.A - (null !== wI && void 0 !== wI ? wI : 0));
            if (null === gI || void 0 === gI || !gI.buffer || MI <= 0) return;
            const uI = yI(II, JI, iI);
            if (!uI) return;
            const xI = gI.stride || 12,
              kI = NI(II, gI.buffer, gI.offset, (MI - 1) * xI + 12),
              eI = new DataView(kI.buffer),
              PI = function(II, JI) {
                const iI = function(II) {
                    const JI = bI.get(II);
                    if (void 0 !== JI && (null === JI || II.isProgram(JI))) return JI;
                    DI.L.inProbe = !0;
                    let iI = null;
                    try {
                      iI = cI(II, AI, VI, "fed", "the record feed")
                    } finally {
                      DI.L.inProbe = !1
                    }
                    return bI.set(II, iI), iI
                  }(II),
                  pI = iI ? FI(II, iI, JI, (() => {
                    II.drawArraysInstanced(DI.o.POINTS, 0, 1, JI)
                  }), "decode probe input (the record feed)") : null;
                return pI ? new Uint32Array(pI.buffer) : null
              }(II, MI);
            PI || EI.fed.failed++;
            const LI = FI(II, uI, 4 * MI, (() => {
              II.drawArraysInstanced(DI.o.POINTS, 0, 4, MI)
            }));
            if (!LI) return;
            EI.parts.set(mI, (null !== wI && void 0 !== wI ? wI : 0) + MI);
            for (let DI = 0; DI < MI; DI++) {
              const II = DI * xI,
                JI = [eI.getUint32(II, !0), eI.getUint32(II + 4, !0), eI.getUint32(II + 8, !0)],
                iI = PI ? [PI[3 * DI], PI[3 * DI + 1], PI[3 * DI + 2]] : JI;
              PI && (EI.fed.records++, iI.some(((II, iI) => II !== JI[iI])) && (EI.fed.differing++, EI.fed.first.length < 8 && EI.fed.first.push(`part ${mI} instance ${DI}: fed ${iI.map(fI).join(" ")} buffer ${JI.map(fI).join(" ")}`)));
              for (let pI = 0; pI < 4; pI++) {
                const II = 3 * (4 * DI + pI);
                EI.vertices.push({
                  record: iI,
                  slot: pI,
                  group: mI,
                  gpu: [LI[II], LI[II + 1], LI[II + 2]]
                })
              }
            }
          }(II, JI, iI, pI.byLocation, mI, rI, EI)
        } else {
          const pI = WI(II, JI, 16),
            mI = WI(II, JI, 8);
          for (const II of [pI, mI]) II && wI.pages.push({
            kind: "tex",
            texture: II
          });
          pI && function(II, JI, iI, pI, rI, mI) {
            if (mI.parts.size >= DI.w) return;
            const EI = yI(II, JI, iI);
            if (!EI) return;
            let gI = 6 * DI.A;
            const wI = [];
            for (const [eI, PI] of rI) {
              const II = Math.min(PI, gI, Math.max(6, 6 * Math.floor(DI.A / rI.length)));
              II > 0 && (wI.push([eI, II]), gI -= II)
            }
            const MI = wI.reduce(((II, JI) => {
                let [, iI] = JI;
                return II + iI
              }), 0),
              uI = FI(II, EI, MI, (() => {
                for (const [JI, iI] of wI) II.drawArrays(DI.o.POINTS, JI, iI)
              }));
            if (!uI) return;
            let xI = 0;
            for (const [eI, PI] of wI) {
              const JI = Math.floor(eI / 6),
                iI = Math.floor((eI + PI - 1) / 6) - JI + 1,
                rI = GI(II, pI, DI.k, JI, iI);
              for (let II = eI; II < eI + PI; II++, xI++) {
                var kI;
                const iI = 4 * (Math.floor(II / 6) - JI),
                  pI = [rI[iI], rI[iI + 1], rI[iI + 2]];
                mI.parts.set(rI[iI + 3], (null !== (kI = mI.parts.get(rI[iI + 3])) && void 0 !== kI ? kI : 0) + (II % 6 === 0 ? 1 : 0)), mI.vertices.push({
                  record: pI,
                  slot: DI.g[II % 6],
                  group: rI[iI + 3],
                  gpu: [uI[3 * xI], uI[3 * xI + 1], uI[3 * xI + 2]]
                })
              }
            }
          }(II, JI, iI, pI, rI, EI)
        }
      } catch (uI) {
        qI(`decode probe failed on program ${(0,DI.V)(iI)}: ${String(uI)}`)
      }
    }

    function yI(II, JI, iI) {
      if (void 0 !== iI.probe) return iI.probe && nI(II, JI, iI.probe), iI.probe;
      iI.probe = null, DI.L.inProbe = !0;
      try {
        iI.probe = function(II, JI) {
          return cI(II, (0, DI.R)(JI.vertex), JI.fragment, DI.B, `program ${(0,DI.V)(JI)}'s twin`)
        }(II, iI)
      } finally {
        DI.L.inProbe = !1
      }
      return iI.probe && nI(II, JI, iI.probe), iI.probe
    }

    function cI(II, JI, iI, pI, rI) {
      const mI = [II.createShader(DI.o.VERTEX_SHADER), II.createShader(DI.o.FRAGMENT_SHADER)],
        EI = II.createProgram();
      if (!EI || !mI[0] || !mI[1]) return null;
      II.shaderSource(mI[0], JI), II.shaderSource(mI[1], iI);
      for (const wI of mI) II.compileShader(wI), II.attachShader(EI, wI);
      II.transformFeedbackVaryings(EI, [pI], DI.o.INTERLEAVED_ATTRIBS), II.linkProgram(EI);
      for (const wI of mI) II.deleteShader(wI);
      var gI;
      return II.getProgramParameter(EI, DI.o.LINK_STATUS) ? EI : (qI(`decode probe: ${rI} failed to link: ${ZI(null!==(gI=II.getProgramInfoLog(EI))&&void 0!==gI?gI:"",300)}`), II.deleteProgram(EI), null)
    }

    function nI(II, JI, iI) {
      const pI = II.getProgramParameter(JI, DI.o.ACTIVE_UNIFORM_BLOCKS);
      for (let gI = 0; gI < pI; gI++) {
        const pI = II.getActiveUniformBlockName(JI, gI),
          rI = null === pI ? DI.o.INVALID_INDEX : II.getUniformBlockIndex(iI, pI);
        rI !== DI.o.INVALID_INDEX && II.uniformBlockBinding(iI, rI, II.getActiveUniformBlockParameter(JI, gI, DI.o.UNIFORM_BLOCK_BINDING))
      }
      const rI = II.getParameter(DI.o.CURRENT_PROGRAM);
      II.useProgram(iI);
      const mI = II.getProgramParameter(JI, DI.o.ACTIVE_UNIFORMS),
        EI = II.getActiveUniforms(JI, [...Array(mI).keys()], DI.o.UNIFORM_BLOCK_INDEX);
      for (let gI = 0; gI < mI; gI++) {
        const pI = II.getActiveUniform(JI, gI);
        if (!pI || -1 !== EI[gI]) continue;
        const rI = pI.name.replace(/\[0\]$/, "");
        for (let mI = 0; mI < pI.size; mI++) {
          const EI = pI.size > 1 ? `${rI}[${mI}]` : pI.name,
            gI = II.getUniformLocation(JI, EI),
            wI = II.getUniformLocation(iI, EI);
          gI && wI && CI(II, wI, pI.type, II.getUniform(JI, gI))
        }
      }
      II.useProgram(rI)
    }

    function CI(II, JI, iI, pI) {
      const rI = ArrayBuffer.isView(pI) ? Array.from(pI) : [Number(pI)];
      switch (iI) {
        case DI.o.FLOAT:
          return void II.uniform1f(JI, rI[0]);
        case DI.o.FLOAT_VEC2:
          return void II.uniform2fv(JI, rI);
        case DI.o.FLOAT_VEC3:
          return void II.uniform3fv(JI, rI);
        case DI.o.FLOAT_VEC4:
          return void II.uniform4fv(JI, rI);
        case DI.o.FLOAT_MAT3:
          return void II.uniformMatrix3fv(JI, !1, rI);
        case DI.o.FLOAT_MAT4:
          return void II.uniformMatrix4fv(JI, !1, rI);
        case DI.o.UNSIGNED_INT:
          return void II.uniform1ui(JI, rI[0]);
        case DI.o.UNSIGNED_INT_VEC2:
          return void II.uniform2uiv(JI, rI);
        case DI.o.UNSIGNED_INT_VEC3:
          return void II.uniform3uiv(JI, rI);
        case DI.o.UNSIGNED_INT_VEC4:
          return void II.uniform4uiv(JI, rI);
        case DI.o.INT_VEC2:
          return void II.uniform2iv(JI, rI);
        case DI.o.INT_VEC3:
          return void II.uniform3iv(JI, rI);
        case DI.o.INT_VEC4:
          return void II.uniform4iv(JI, rI);
        default:
          II.uniform1i(JI, rI[0])
      }
    }

    function FI(II, JI, iI, pI) {
      let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const mI = II.getParameter(DI.o.CURRENT_PROGRAM),
        EI = II.getParameter(DI.o.TRANSFORM_FEEDBACK_BINDING),
        gI = II.getParameter(DI.o.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        wI = II.getParameter(DI.o.COPY_READ_BUFFER_BINDING),
        MI = II.isEnabled(DI.o.RASTERIZER_DISCARD),
        uI = II.createTransformFeedback(),
        xI = II.createBuffer();
      DI.L.inProbe = !0;
      try {
        const mI = II.getError();
        mI !== DI.o.NO_ERROR && qI(`GL error 0x${mI.toString(16)} pending before the decode probe (the renderer's)`), II.useProgram(JI), II.bindTransformFeedback(DI.o.TRANSFORM_FEEDBACK, uI), II.bindBuffer(DI.o.TRANSFORM_FEEDBACK_BUFFER, xI), II.bufferData(DI.o.TRANSFORM_FEEDBACK_BUFFER, 12 * iI, DI.o.STREAM_READ), II.bindBufferBase(DI.o.TRANSFORM_FEEDBACK_BUFFER, 0, xI), II.enable(DI.o.RASTERIZER_DISCARD), II.beginTransformFeedback(DI.o.POINTS), pI(), II.endTransformFeedback(), II.bindBufferBase(DI.o.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const EI = II.getError();
        if (EI !== DI.o.NO_ERROR) return qI(`${rI}: GL error 0x${EI.toString(16)} on the feedback draw`), null;
        const gI = new Float32Array(3 * iI);
        return II.bindBuffer(DI.o.COPY_READ_BUFFER, xI), II.getBufferSubData(DI.o.COPY_READ_BUFFER, 0, gI), gI
      } finally {
        MI || II.disable(DI.o.RASTERIZER_DISCARD), II.bindTransformFeedback(DI.o.TRANSFORM_FEEDBACK, EI), II.bindBuffer(DI.o.TRANSFORM_FEEDBACK_BUFFER, gI), II.bindBuffer(DI.o.COPY_READ_BUFFER, wI), II.deleteTransformFeedback(uI), II.deleteBuffer(xI), II.useProgram(mI), DI.L.inProbe = !1
      }
    }

    function NI(II, JI, iI, pI) {
      const rI = II.getParameter(DI.o.COPY_READ_BUFFER_BINDING),
        mI = new Uint8Array(pI);
      return II.bindBuffer(DI.o.COPY_READ_BUFFER, JI), II.getBufferSubData(DI.o.COPY_READ_BUFFER, iI, mI), II.bindBuffer(DI.o.COPY_READ_BUFFER, rI), mI
    }
    const AI = `#version 300 es\nlayout(location = ${DI.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      VI = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      bI = new WeakMap;

    function WI(II, JI, iI) {
      const pI = II.getProgramParameter(JI, DI.o.ACTIVE_UNIFORMS),
        rI = II.getParameter(DI.o.ACTIVE_TEXTURE);
      try {
        for (let rI = 0; rI < pI; rI++) {
          const pI = II.getActiveUniform(JI, rI);
          if ((null === pI || void 0 === pI ? void 0 : pI.type) !== DI.o.UNSIGNED_INT_SAMPLER_2D) continue;
          const mI = II.getUniformLocation(JI, pI.name),
            EI = mI ? II.getUniform(JI, mI) : -1;
          if (EI < 0) continue;
          II.activeTexture(DI.o.TEXTURE0 + EI);
          const gI = II.getParameter(DI.o.TEXTURE_BINDING_2D);
          if (gI && DI.K.get(gI) === iI) return gI
        }
        return null
      } finally {
        II.activeTexture(rI)
      }
    }

    function GI(II, JI, iI, pI, rI) {
      const mI = new Uint32Array(4 * rI),
        EI = II.getParameter(DI.o.READ_FRAMEBUFFER_BINDING),
        gI = II.createFramebuffer();
      II.bindFramebuffer(DI.o.READ_FRAMEBUFFER, gI), II.framebufferTexture2D(DI.o.READ_FRAMEBUFFER, DI.o.COLOR_ATTACHMENT0, DI.o.TEXTURE_2D, JI, 0);
      try {
        let JI = 0;
        for (; JI < rI;) {
          const EI = pI + JI,
            gI = EI % iI,
            wI = Math.min(rI - JI, iI - gI);
          II.readPixels(gI, Math.floor(EI / iI), wI, 1, DI.o.RGBA_INTEGER, DI.o.UNSIGNED_INT, mI.subarray(4 * JI, 4 * (JI + wI))), JI += wI
        }
      } finally {
        II.bindFramebuffer(DI.o.READ_FRAMEBUFFER, EI), II.deleteFramebuffer(gI)
      }
      return mI
    }

    function jI(II, JI, iI) {
      let pI = 0,
        rI = 0;
      for (let wI = 0; wI < JI.bytes.length; wI += DI.s) {
        pI++;
        const II = Math.min(wI + DI.s, JI.bytes.length);
        eI(JI.bytes.subarray(wI, II)) !== eI(iI.subarray(wI, II)) && rI++
      }
      const mI = `${II} ${JI.bytes.length} B cpu ${eI(JI.bytes).toString(16)} gpu ${eI(iI).toString(16)}, ${rI}/${pI} blocks differ${JI.missed?`, ${JI.missed} GPU-side writes uncopied`:""}`;
      if (0 === rI) return mI;
      const {
        count: EI,
        offsets: gI
      } = function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const pI = Math.min(II.length, JI.length);
        let rI = Math.abs(II.length - JI.length);
        const mI = [];
        for (let EI = 0; EI < pI; EI++) II[EI] !== JI[EI] && (rI++, mI.length < iI && mI.push(EI));
        return {
          count: rI,
          offsets: mI
        }
      }(JI.bytes, iI);
      return hI([`${mI}: ${EI} bytes differ`, ...gI.map((II => `  +${II}: cpu ${PI(JI.bytes,II)} | gpu ${PI(iI,II)}`))].join("\n")), `${mI}: ${EI} bytes differ, first at ${gI.join(", ")} (context in the saved file)`
    }

    function oI(II) {
      if (0 === II.vertices.length) return void qI(`decode probe (${II.reason}): no terrain draw probed (${II.draws.length} seen)`);
      const JI = function(II) {
          const JI = new Map;
          for (const pI of II) {
            const II = JI.get(pI.group);
            II ? II.push(pI) : JI.set(pI.group, [pI])
          }
          const iI = {
            vertices: II.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [pI, rI] of JI) {
            const II = new Map,
              JI = rI.map((JI => {
                const iI = uI(JI.record, JI.slot),
                  pI = [JI.gpu[0] - iI[0], JI.gpu[1] - iI[1], JI.gpu[2] - iI[2]],
                  rI = pI.map((II => Math.round(64 * II))).join(","),
                  mI = II.get(rI);
                return mI ? mI.count++ : II.set(rI, {
                  count: 1,
                  offset: pI
                }), iI
              }));
            let mI = [0, 0, 0],
              EI = 0;
            for (const iI of II.values()) iI.count > EI && (EI = iI.count, mI = iI.offset);
            iI.translations.set(pI, mI), rI.forEach(((II, pI) => {
              var rI;
              const EI = [JI[pI][0] + mI[0], JI[pI][1] + mI[1], JI[pI][2] + mI[2]];
              if (EI.every(((JI, iI) => {
                  return pI = II.gpu[iI], rI = JI, Math.abs(pI - rI) <= Math.max(.001, 1e-6 * Math.abs(rI));
                  var pI, rI
                }))) return;
              iI.mismatches++, iI.byDirection[gI(II.record[2])]++, iI.byDiagonal[wI(II.record[2])]++;
              const MI = xI(II.record);
              iI.byBand[MI] = (null !== (rI = iI.byBand[MI]) && void 0 !== rI ? rI : 0) + 1, iI.first.length < kI && iI.first.push({
                ...II,
                expected: EI
              })
            }))
          }
          return iI
        }(II.vertices),
        iI = JI.byDirection.map(((II, JI) => II ? `${EI[JI]} ${II}` : "")).filter(Boolean).join(" "),
        pI = Object.entries(JI.byBand).map((II => {
          let [JI, iI] = II;
          return `${JI}: ${iI}`
        })).join(" ");
      if (qI(`decode probe (${II.reason}): ${JI.mismatches}/${JI.vertices} vertices differ from the CPU decode over ${II.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (JI.mismatches ? ` by direction [${iI}] diagonal [0: ${JI.byDiagonal[0]} 1: ${JI.byDiagonal[1]}] extent [${pI}]` : "")), II.fed.records > 0 || II.fed.failed > 0) {
        qI(`decode probe input: ${II.fed.differing}/${II.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (II.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (II.fed.failed ? `; the feed failed on ${II.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const JI of II.fed.first) qI(`  ${JI}`)
      }
      for (const rI of JI.first) {
        const [II, JI, iI] = rI.record;
        qI(`  mismatch part ${rI.group} r0 ${II.toString(16)} r1 ${JI.toString(16)} r2 ${iI.toString(16)} slot ${rI.slot} (${EI[gI(iI)]}): expected ${rI.expected.map(sI).join(",")} gpu ${rI.gpu.map(sI).join(",")}`)
      }
      hI(`decode probe translations: ${[...JI.translations].map((II=>{let[JI,iI]=II;return`${JI}: ${iI.map(sI).join(",")}`})).join("; ")}`)
    }

    function fI(II) {
      return II.toString(16)
    }

    function sI(II) {
      return Number.isInteger(II) ? String(II) : II.toFixed(3)
    }

    function tI(II) {
      return null !== DI.L.pendingCheck ? Promise.resolve() : new Promise((JI => {
        let iI = !1;
        const pI = {
          reason: II,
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
        DI.L.pendingCheck = pI;
        const rI = () => {
            DI.L.pendingCheck = null;
            try {
              ! function(II) {
                qI(`draw ranges (${II.reason}): ${II.terrainDraws} terrain draws in the frame, the first ${II.draws.length} here`);
                for (const JI of II.draws) {
                  const II = JI.Lk.slice(0, 8).map((II => {
                      let [JI, iI] = II;
                      return `${JI}+${iI}`
                    })).join(" "),
                    iI = JI.Lk.length > 8 ? ` (+${JI.Lk.length-8} ranges)` : "";
                  qI(`  ${(0,DI.V)(JI.program)} ${JI.program.terrain} ${JI.call} ${II}${iI} x${JI.instances}${JI.group>=0?` part ${JI.group} chunk ${JI.chunk}`:""} | ${JI.attributes.join(" | ")}`)
                }
              }(pI), oI(pI);
              pI.draws.some((II => "undefined" !== typeof WebGL2RenderingContext && II.gl instanceof WebGL2RenderingContext)) || 0 === pI.draws.length ? function(II) {
                const JI = [],
                  iI = new Map;
                for (const pI of II)
                  if ("undefined" !== typeof WebGL2RenderingContext && pI.gl instanceof WebGL2RenderingContext)
                    for (const II of pI.pages) iI.set("buf" === II.kind ? II.buffer : II.texture, {
                      page: II,
                      gl: pI.gl
                    });
                for (const [pI, {
                    page: rI,
                    gl: mI
                  }] of iI) {
                  const II = DI.W.get(pI);
                  if (!II) {
                    JI.push(`${rI.kind}#${(0,DI.N)(pI)}: no CPU copy (${DI.L.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === rI.kind) {
                    JI.push(jI(`buf#${II.id}`, II, NI(mI, rI.buffer, 0, II.bytes.length)));
                    continue
                  }
                  const iI = GI(mI, rI.texture, II.width, 0, II.width * II.height),
                    EI = 16 === II.texelBytes ? new Uint8Array(iI.buffer) : new Uint8Array(new Uint16Array(iI).buffer);
                  JI.push(jI(`tex#${II.id} (${16===II.texelBytes?"records":"light"})`, II, EI))
                }
                for (const pI of JI) qI(`page readback ${pI}`)
              }(pI.draws) : qI("page readback: none on WebGL1 (no buffer readback)")
            } catch (II) {
              qI(`check failed: ${String(II)}`)
            }
            JI()
          },
          mI = () => {
            if (pI.draws.length > 0 && !iI) return iI = !0, void setTimeout(rI, 0);
            iI || requestAnimationFrame(mI)
          };
        requestAnimationFrame(mI), setTimeout((() => {
          iI || (iI = !0, rI())
        }), 5e3)
      }))
    }
    var SI = iI(7668);
    let TI = !1;
    const dI = new WeakMap,
      aI = new WeakMap,
      OI = new WeakMap,
      YI = {
        gl: 0,
        lost: 0
      };
    let RI = {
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
      QI = {
        buffer: 0,
        texture: 0
      },
      UI = 0;

    function lI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (II instanceof ArrayBuffer) return new Uint8Array(II, JI, iI || void 0);
      if (!ArrayBuffer.isView(II)) return null;
      const pI = "BYTES_PER_ELEMENT" in II ? II.BYTES_PER_ELEMENT : 1,
        rI = II.byteOffset + JI * pI,
        mI = iI ? iI * pI : II.byteLength - JI * pI;
      return new Uint8Array(II.buffer, rI, Math.max(0, mI))
    }

    function vI(II, JI) {
      const iI = function(II) {
        switch (II) {
          case DI.o.ARRAY_BUFFER:
            return DI.o.ARRAY_BUFFER_BINDING;
          case DI.o.ELEMENT_ARRAY_BUFFER:
            return DI.o.ELEMENT_ARRAY_BUFFER_BINDING;
          case DI.o.COPY_READ_BUFFER:
            return DI.o.COPY_READ_BUFFER_BINDING;
          case DI.o.COPY_WRITE_BUFFER:
            return DI.o.COPY_WRITE_BUFFER_BINDING;
          case DI.o.UNIFORM_BUFFER:
            return DI.o.UNIFORM_BUFFER_BINDING;
          case DI.o.PIXEL_UNPACK_BUFFER:
            return DI.o.PIXEL_UNPACK_BUFFER_BINDING;
          case DI.o.TRANSFORM_FEEDBACK_BUFFER:
            return DI.o.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(JI);
      return iI ? II.getParameter(iI) : null
    }

    function zI(II) {
      const JI = DI.W.get(II);
      JI && (DI.L.shadowBytes -= JI.bytes.length, DI.W.delete(II))
    }

    function BI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      zI(II), DI.L.shadowBytes + JI > DI.I ? DI.L.uncopied++ : (DI.L.shadowBytes += JI, DI.W.set(II, {
        id: (0, DI.N)(II),
        bytes: new Uint8Array(JI),
        width: iI,
        height: pI,
        texelBytes: rI,
        missed: 0
      }))
    }

    function IJ(II, JI) {
      for (const iI of ["deleteBuffer", "deleteTexture"])(0, SI.j)(II, iI, (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return iI[0] && zI(iI[0]), (0, SI.i)(II, this, iI)
      }));
      (0, SI.j)(II, "shaderSource", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return iI[0] && "string" === typeof iI[1] && dI.set(iI[0], iI[1]), (0, SI.i)(II, this, iI)
      })), (0, SI.j)(II, "attachShader", (II => function() {
        for (var JI, iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
        const mI = pI[0],
          EI = null !== (JI = aI.get(mI)) && void 0 !== JI ? JI : [];
        return EI.push(pI[1]), aI.set(mI, EI), (0, SI.i)(II, this, pI)
      })), (0, SI.j)(II, "linkProgram", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = (0, SI.i)(II, this, iI);
        return DI.L.inProbe || function(II, JI) {
          var iI, pI, rI;
          "undefined" !== typeof HTMLCanvasElement && II.canvas instanceof HTMLCanvasElement && function(II) {
            if (EJ.has(II)) return;
            EJ.add(II);
            for (const JI of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) II.addEventListener(JI, (II => {
              YI.lost < SI.c && (YI.lost++, qI(`${JI}${"statusMessage"in II?`: ${String(II.statusMessage)}`:""}`))
            }))
          }(II.canvas);
          DI.L.context ??= II;
          const mI = null !== (iI = aI.get(JI)) && void 0 !== iI ? iI : [];
          let EI = "",
            gI = "";
          for (const uI of mI) {
            var wI;
            const II = null !== (wI = dI.get(uI)) && void 0 !== wI ? wI : "";
            /\bgl_Position\b/.test(II) ? EI = II : gI = II
          }
          const MI = {
            id: (0, DI.N)(JI),
            name: null !== (pI = null === (rI = DI.D.exec(EI)) || void 0 === rI ? void 0 : rI[1]) && void 0 !== pI ? pI : null,
            gl: II,
            vertex: EI,
            fragment: gI,
            terrain: iJ(EI),
            checked: !1,
            firstDraw: !1
          };
          if (OI.set(JI, MI), DI.P.push([JI, MI]), null !== MI.terrain) {
            const JI = mI.map((JI => {
              var iI;
              return null !== (iI = II.getShaderInfoLog(JI)) && void 0 !== iI ? iI : ""
            })).filter((II => "" !== II.trim()));
            JI.length > 0 && hI(`program ${(0,DI.V)(MI)} (${MI.terrain}) shader logs:\n${ZI(JI.join("\n"))}`)
          }
        }(this, iI[0]), rI
      })), (0, SI.j)(II, "bufferData", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = (0, SI.i)(II, this, iI);
        if (!DI.L.inProbe) {
          const II = vI(this, iI[0]);
          if (II) {
            var mI, EI, gI;
            const JI = "number" === typeof iI[1] ? null : lI(iI[1], null !== (mI = iI[3]) && void 0 !== mI ? mI : 0, null !== (EI = iI[4]) && void 0 !== EI ? EI : 0);
            var wI;
            if (BI(II, "number" === typeof iI[1] ? iI[1] : null !== (gI = null === JI || void 0 === JI ? void 0 : JI.length) && void 0 !== gI ? gI : 0), JI) null === (wI = DI.W.get(II)) || void 0 === wI || wI.bytes.set(JI)
          }
        }
        return rI
      })), (0, SI.j)(II, "bufferSubData", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = (0, SI.i)(II, this, iI);
        if (!DI.L.inProbe) {
          var mI, EI;
          const II = vI(this, iI[0]),
            JI = II ? DI.W.get(II) : void 0,
            pI = lI(iI[2], null !== (mI = iI[3]) && void 0 !== mI ? mI : 0, null !== (EI = iI[4]) && void 0 !== EI ? EI : 0);
          if (JI && pI) {
            const II = iI[1];
            JI.bytes.set(pI.subarray(0, Math.max(0, JI.bytes.length - II)), II), JJ("buffer", JI, II, pI.length)
          }
        }
        return rI
      })), JI && ((0, SI.j)(II, "copyBufferSubData", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = (0, SI.i)(II, this, iI);
        if (!DI.L.inProbe) {
          const [II, JI, pI, rI, mI] = iI, EI = vI(this, II), gI = vI(this, JI), wI = EI ? DI.W.get(EI) : void 0, MI = gI ? DI.W.get(gI) : void 0;
          MI && (wI ? MI.bytes.set(wI.bytes.slice(pI, pI + mI), rI) : MI.missed++)
        }
        return rI
      })), (0, SI.j)(II, "texStorage2D", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = (0, SI.i)(II, this, iI),
          [, , mI, EI, gI] = iI;
        if (!DI.L.inProbe && (mI === DI.o.RGBA32UI || mI === DI.o.RGBA16UI)) {
          const II = this.getParameter(DI.o.TEXTURE_BINDING_2D),
            JI = mI === DI.o.RGBA32UI ? 16 : 8;
          II && (DI.K.set(II, JI), BI(II, EI * gI * JI, EI, gI, JI))
        }
        return rI
      })), (0, SI.j)(II, "texSubImage2D", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = (0, SI.i)(II, this, iI);
        return !DI.L.inProbe && iI.length >= 9 && iI[0] === DI.o.TEXTURE_2D && 0 === iI[1] && function(II, JI) {
          var iI;
          const pI = II.getParameter(DI.o.TEXTURE_BINDING_2D),
            rI = pI ? DI.W.get(pI) : void 0;
          if (!rI) return;
          const [, , mI, EI, gI, wI] = JI;
          let MI = lI(JI[8], null !== (iI = JI[9]) && void 0 !== iI ? iI : 0);
          if (null === MI && "number" === typeof JI[8]) {
            const iI = vI(II, DI.o.PIXEL_UNPACK_BUFFER),
              pI = iI ? DI.W.get(iI) : void 0;
            MI = pI ? pI.bytes.subarray(JI[8]) : null
          }
          if (null === MI) return void rI.missed++;
          const uI = II.getParameter(DI.o.UNPACK_ROW_LENGTH) || gI,
            xI = II.getParameter(DI.o.UNPACK_SKIP_ROWS),
            kI = II.getParameter(DI.o.UNPACK_SKIP_PIXELS),
            eI = rI.texelBytes;
          for (let PI = 0; PI < wI; PI++) {
            const II = ((xI + PI) * uI + kI) * eI,
              JI = ((EI + PI) * rI.width + mI) * eI;
            rI.bytes.set(MI.subarray(II, II + gI * eI), JI)
          }
          JJ("texture", rI, (EI * rI.width + mI) * eI, gI * wI * eI)
        }(this, iI), rI
      })), (0, SI.j)(II, "copyTexSubImage2D", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = iI[0] === DI.o.TEXTURE_2D ? this.getParameter(DI.o.TEXTURE_BINDING_2D) : null,
          mI = rI ? DI.W.get(rI) : void 0;
        return mI && mI.missed++, (0, SI.i)(II, this, iI)
      })));
      for (const iI of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, SI.j)(II, iI, (II => function() {
        for (var JI = arguments.length, pI = new Array(JI), rI = 0; rI < JI; rI++) pI[rI] = arguments[rI];
        const mI = (0, SI.i)(II, this, pI);
        return DI.L.inProbe || rJ(this, iI, pI), mI
      }));
      (0, SI.j)(II, "getExtension", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        const rI = (0, SI.i)(II, this, iI);
        return rI && "object" === typeof rI && function(II, JI, iI) {
          const pI = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(JI in pI) || iI.bloxdRenderDebug) return;
          iI.bloxdRenderDebug = !0;
          for (const rI of pI[JI]) {
            const JI = iI[rI];
            "function" === typeof JI && (iI[rI] = function() {
              for (var pI = arguments.length, mI = new Array(pI), EI = 0; EI < pI; EI++) mI[EI] = arguments[EI];
              const gI = (0, SI.i)(JI, iI, mI);
              return DI.L.inProbe || rJ(II, rI, mI), gI
            })
          }
        }(this, iI[0], rI), rI
      }))
    }

    function JJ(II, JI, iI, pI) {
      QI[II] += pI, UI < 32 && JI.bytes.length >= 1 << 20 && (UI++, hI(`upload ${II} #${JI.id} +${iI} ${pI} B`))
    }

    function iJ(II) {
      if (!II.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(II) || /in uvec3 _p2vs_location0\b/.test(II) ? "inst" : "tex"
    }

    function pJ(II, JI, iI) {
      var pI;
      if (iI.checked) return;
      iI.checked = !0;
      const rI = II.getProgramParameter(JI, DI.o.LINK_STATUS),
        mI = (null !== (pI = II.getProgramInfoLog(JI)) && void 0 !== pI ? pI : "").trim();
      var EI;
      null === iI.terrain && rI || (qI(`program ${(0,DI.V)(iI)} ${null!==(EI=iI.terrain)&&void 0!==EI?EI:"other"} link ${rI?"ok":"FAILED"}${mI?`: ${ZI(mI,300)}`:""}`), mI && hI(`program ${(0,DI.V)(iI)} link log:\n${ZI(mI)}`))
    }

    function rJ(II, JI, iI) {
      var pI;
      const rI = II.getParameter(DI.o.CURRENT_PROGRAM),
        mI = rI ? OI.get(rI) : void 0;
      if (!rI || !mI) return;
      const EI = null !== (pI = mI.terrain) && void 0 !== pI ? pI : "other",
        {
          Lk: gI,
          instances: wI
        } = function(II, JI) {
          switch (II) {
            case "drawArrays":
              return {
                Lk: [
                  [JI[1], JI[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Lk: [
                  [JI[1], JI[2]]
                ], instances: JI[3]
              };
            case "drawElements":
              return {
                Lk: [
                  [0, JI[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Lk: [
                  [0, JI[1]]
                ], instances: JI[4]
              };
            case "multiDrawArraysWEBGL": {
              const II = JI[1],
                iI = JI[3],
                pI = JI[2],
                rI = JI[4],
                mI = [];
              for (let EI = 0; EI < JI[5]; EI++) mI.push([II[pI + EI], iI[rI + EI]]);
              return {
                Lk: mI,
                instances: 1
              }
            }
            default:
              return {
                Lk: [], instances: 0
              }
          }
        }(JI, iI),
        MI = "inst" === mI.terrain ? wI : gI.reduce(((II, JI) => {
          let [, iI] = JI;
          return II + iI
        }), 0) / 6;
      if (RI[EI].draws++, RI[EI].faces += MI, null === mI.terrain) return;
      if (DI.L.context = II, !mI.firstDraw) {
        mI.firstDraw = !0, pJ(II, rI, mI), mJ || (mJ = !0, qI(function(II) {
          var JI;
          const iI = II.getParameter(DI.o.DEPTH_FUNC),
            pI = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let rI = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in II && II.getParameter(DI.o.DRAW_FRAMEBUFFER_BINDING)) {
            const JI = II;
            rI = JI.getFramebufferAttachmentParameter(DI.o.DRAW_FRAMEBUFFER, DI.o.DEPTH_ATTACHMENT, DI.o.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(JI.getFramebufferAttachmentParameter(DI.o.DRAW_FRAMEBUFFER,DI.o.DEPTH_ATTACHMENT,DI.o.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(JI.getFramebufferAttachmentParameter(DI.o.DRAW_FRAMEBUFFER,DI.o.DEPTH_ATTACHMENT,DI.o.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const mI = II.getParameter(DI.o.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(JI=pI[iI])&&void 0!==JI?JI:`0x${iI.toString(16)}`} clear ${mI}${516===iI||518===iI?" (reverse-Z)":""}, samples ${String(II.getParameter(DI.o.SAMPLES))}, ${rI}`
        }(II)));
        const iI = II.getError();
        iI !== DI.o.NO_ERROR && YI.gl < SI.c && (YI.gl++, qI(`GL error 0x${iI.toString(16)} after program ${(0,DI.V)(mI)}'s first terrain draw (${JI})`))
      }
      const uI = DI.L.pendingCheck;
      null !== uI && (uI.terrainDraws++, uI.draws.length < SI.e && KI(II, rI, mI, JI, gI, wI))
    }
    let mJ = !1;
    const EJ = new WeakSet;
    var gJ = iI(7020),
      wJ = iI(7676);
    const MJ = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let uJ = !1;
    const xJ = new WeakSet,
      kJ = new WeakMap,
      eJ = new WeakMap,
      PJ = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let DJ = 0,
      LJ = !1,
      XJ = null,
      HJ = {
        draws: 0,
        faces: 0
      };

    function qJ(II) {
      const JI = globalThis[II];
      return null === JI || void 0 === JI ? void 0 : JI.prototype
    }

    function hJ(II) {
      return II && "function" === typeof II[Symbol.iterator] ? [...II].sort().join(" ") : ""
    }

    function ZJ(II, JI) {
      const iI = null !== II && void 0 !== II ? II : {},
        pI = null !== JI && void 0 !== JI ? JI : Object.keys(Object.getPrototypeOf(iI)).concat(Object.keys(iI));
      return [...new Set(pI)].filter((II => "number" === typeof iI[II])).map((II => `${II} ${String(iI[II])}`)).join(", ")
    }

    function KJ(II, JI) {
      var iI;
      const pI = null !== (iI = JI.vertex) && void 0 !== iI ? iI : {};
      if (pI.module && xJ.has(pI.module)) {
        var rI;
        const iI = String(null !== (rI = pI.entryPoint) && void 0 !== rI ? rI : "");
        if (iI.startsWith("vs_packed") && kJ.set(II, iI), !LJ) {
          var mI, EI, gI, wI, MI;
          LJ = !0;
          const II = null !== (mI = JI.depthStencil) && void 0 !== mI ? mI : {},
            pI = null !== (EI = JI.multisample) && void 0 !== EI ? EI : {},
            rI = String(null !== (gI = II.depthCompare) && void 0 !== gI ? gI : "");
          qI(`WebGPU terrain pipeline ${iI}: depth ${String(null!==(wI=II.format)&&void 0!==wI?wI:"none")} ${rI}${rI.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(MI=pI.count)&&void 0!==MI?MI:1)}`)
        }
      }
    }

    function yJ(II) {
      (0, SI.j)(II, "setPipeline", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return eJ.set(this, iI[0]), (0, SI.i)(II, this, iI)
      }));
      for (const JI of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, SI.j)(II, JI, (II => function() {
        const iI = eJ.get(this),
          pI = iI ? kJ.get(iI) : void 0;
        for (var rI = arguments.length, mI = new Array(rI), EI = 0; EI < rI; EI++) mI[EI] = arguments[EI];
        return void 0 !== pI && cJ(JI, pI, mI), (0, SI.i)(II, this, mI)
      }))
    }

    function cJ(II, JI, iI) {
      var pI;
      (HJ.draws++, "draw" === II || "drawIndexed" === II) && (HJ.faces += iI[0] * (null !== (pI = iI[1]) && void 0 !== pI ? pI : 1) / 6);
      if (null !== XJ && XJ.length < SI.e) {
        const pI = ("draw" === II ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === II ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((JI, pI) => {
          const rI = II.endsWith("Indirect") ? iI[1] : iI[pI];
          return `${JI} ${String(null!==rI&&void 0!==rI?rI:"instances"===JI?1:0)}`
        }));
        XJ.push(`  ${JI} ${II} ${pI.join(" ")}`)
      }
    }

    function nJ() {
      if (uJ || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      uJ = !0, (0, SI.j)(qJ("GPU"), "requestAdapter", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return (0, SI.i)(II, this, iI).then((II => {
          var JI;
          II ? function(II) {
            var JI;
            const iI = null !== (JI = II.info) && void 0 !== JI ? JI : {};
            qI(`WebGPU adapter ${["vendor","architecture","device","description"].map((II=>{var JI;return`${II} "${String(null!==(JI=iI[II])&&void 0!==JI?JI:"")}"`})).join(" ")}${II.isFallbackAdapter?" (fallback)":""}`), qI(`WebGPU adapter features ${hJ(II.features)}`), qI(`WebGPU adapter limits ${ZJ(II.limits,MJ)}`), hI(`WebGPU adapter all limits ${ZJ(II.limits,null)}`)
          }(II) : qI(`WebGPU requestAdapter(${JSON.stringify(null!==(JI=iI[0])&&void 0!==JI?JI:{})}) gave none`);
          return II
        }))
      })), (0, SI.j)(qJ("GPUAdapter"), "requestDevice", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return (0, SI.i)(II, this, iI).then((II => (function(II) {
          qI(`WebGPU device features ${hJ(II.features)}`), qI(`WebGPU device limits ${ZJ(II.limits,MJ)}`), II.addEventListener("uncapturederror", (II => {
            if (PJ.uncaptured < SI.c) {
              var JI, iI, pI;
              PJ.uncaptured++;
              const rI = II.error;
              qI(`WebGPU uncaptured ${null!==(JI=null===rI||void 0===rI||null===(iI=rI.constructor)||void 0===iI?void 0:iI.name)&&void 0!==JI?JI:"error"}: ${ZI(String(null!==(pI=null===rI||void 0===rI?void 0:rI.message)&&void 0!==pI?pI:""),600)}`)
            }
          }));
          const JI = II.lost;
          null === JI || void 0 === JI || JI.then((II => {
            var JI;
            qI(`WebGPU device lost (${String(II.reason)}): ${ZI(String(null!==(JI=II.message)&&void 0!==JI?JI:""),600)}`)
          }))
        }(II), II)), (II => {
          throw qI(`WebGPU requestDevice failed: ${String(II)}`), II
        }))
      }));
      const II = qJ("GPUDevice");
      (0, SI.j)(II, "createShaderModule", (II => function() {
        for (var JI, iI, pI = arguments.length, rI = new Array(pI), mI = 0; mI < pI; mI++) rI[mI] = arguments[mI];
        const EI = (0, SI.i)(II, this, rI);
        return function(II, JI) {
          const iI = JI.includes("decodeQuad");
          iI && xJ.add(II);
          const pI = II.getCompilationInfo;
          null === pI || void 0 === pI || pI.call(II).then((II => {
            if (0 === II.messages.length && !iI) return;
            const JI = {};
            for (const iI of II.messages) {
              var pI;
              JI[String(iI.type)] = (null !== (pI = JI[String(iI.type)]) && void 0 !== pI ? pI : 0) + 1
            }
            const rI = II.messages.map((II => `${String(II.type)} ${String(II.lineNum)}:${String(II.linePos)} ${String(II.message)}`)).join("\n");
            PJ.compile < SI.c && (PJ.compile++, qI(`WebGPU ${iI?"terrain ":""}shader module compiled: ${JSON.stringify(JI)}${rI?` first: ${ZI(rI.split("\n")[0],300)}`:""}`)), rI && hI(`WebGPU shader module messages:\n${ZI(rI)}`)
          }))
        }(EI, String(null !== (JI = (null !== (iI = rI[0]) && void 0 !== iI ? iI : {}).code) && void 0 !== JI ? JI : "")), EI
      })), (0, SI.j)(II, "createRenderPipeline", (II => function() {
        for (var JI, iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
        const mI = (0, SI.i)(II, this, pI);
        return KJ(mI, null !== (JI = pI[0]) && void 0 !== JI ? JI : {}), mI
      })), (0, SI.j)(II, "createRenderPipelineAsync", (II => function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return (0, SI.i)(II, this, iI).then((II => {
          var JI;
          return KJ(II, null !== (JI = iI[0]) && void 0 !== JI ? JI : {}), II
        }), (II => {
          var JI;
          throw function(II, JI) {
            var iI, pI, rI;
            if (PJ.rejected >= SI.c) return;
            PJ.rejected++;
            const {
              reason: mI,
              message: EI
            } = null !== JI && void 0 !== JI ? JI : {}, gI = String(null !== (iI = (null !== (pI = II.vertex) && void 0 !== pI ? pI : {}).entryPoint) && void 0 !== iI ? iI : "");
            qI(`WebGPU pipeline "${String(null!==(rI=II.label)&&void 0!==rI?rI:"")}" ${gI} rejected (${String(null!==mI&&void 0!==mI?mI:"no reason")}): ${ZI(String(null!==EI&&void 0!==EI?EI:JI),600)}`)
          }(null !== (JI = iI[0]) && void 0 !== JI ? JI : {}, II), II
        }))
      })), (0, SI.j)(qJ("GPUCanvasContext"), "configure", (II => function() {
        for (var JI, iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
        const mI = null !== (JI = pI[0]) && void 0 !== JI ? JI : {};
        var EI, gI;
        DJ++ < 3 && qI(`WebGPU canvas ${String(mI.format)} ${String(null!==(EI=mI.colorSpace)&&void 0!==EI?EI:"srgb")} alpha ${String(null!==(gI=mI.alphaMode)&&void 0!==gI?gI:"opaque")}`);
        return (0, SI.i)(II, this, pI)
      })), yJ(qJ("GPURenderPassEncoder")), yJ(qJ("GPURenderBundleEncoder"))
    }
    const CJ = 1e4,
      FJ = 6e4,
      NJ = 5e3,
      AJ = 3e3,
      VJ = 100;
    let bJ = null,
      WJ = !1,
      GJ = {
        ...gJ.e
      },
      jJ = !1,
      oJ = null,
      fJ = 0,
      sJ = () => {};
    const tJ = new Promise((II => {
      sJ = II
    }));

    function SJ() {
      var II;
      WJ || (WJ = !0, GJ = Object.assign(window.bloxdRenderDebug ??= {
        ...gJ.e
      }, {
        faceCull: "0" === (0, mI.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (II = (0, mI.n)("adrenoProbe")) && void 0 !== II ? II : ""
      }), qI("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), TI || "undefined" === typeof window || (TI = !0, "undefined" !== typeof WebGL2RenderingContext && IJ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && IJ(WebGLRenderingContext.prototype, !1)), nJ(), (0, mI.b)("renderProbe", (() => {
        RJ("console")
      })), OJ(), setInterval(UJ, NJ))
    }

    function TJ(II) {
      var JI, iI;
      SJ(), bJ = null !== (JI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== JI ? JI : null;
      const pI = `, renderer param ${null!==(iI=(0,mI.n)("renderer"))&&void 0!==iI?iI:"none"}, faceCull ${"0"===GJ.faceCull?"off (whole parts)":"on"}, adrenoProbe ${GJ.adrenoProbe||"none"}`;
      qI(`${(0,wJ.c)(II)}${null===II?"":pI}`)
    }

    function dJ() {
      const II = performance.now(),
        JI = aJ(tJ, CJ, FJ).then((JI => RJ(`${Math.round((performance.now()-II)/1e3)} s after playable${JI?"":", no terrain drawn yet"}`)));
      (0, rI.d)(qI, (async () => {
        await JI, await oJ
      }))
    }
    async function aJ(II, JI, iI) {
      const rI = (0, pI.c)(iI).then((() => !1));
      return await (0, pI.c)(JI), Promise.race([II.then((() => !0)), rI])
    }

    function OJ() {
      requestAnimationFrame((() => {
        fJ++, OJ()
      }))
    }

    function YJ() {
      var II, JI, iI;
      if (jJ) return;
      (jJ = !0, qI(`renderer caps ${null!==(II=GJ.caps)&&void 0!==II?II:"(not noted)"}; terrain fetch ${null!==(JI=GJ.fetch)&&void 0!==JI?JI:"(not noted)"}`), GJ.adrenoProbe) && qI(`adrenoProbe ${GJ.adrenoProbe} asked; in force (storage fetch only): ${null!==(iI=GJ.probe)&&void 0!==iI?iI:"(not noted)"}`);
      const pI = DI.L.context;
      if (pI) {
        for (const II of function(II) {
            var JI;
            const iI = [],
              pI = II.getExtension("WEBGL_debug_renderer_info"),
              rI = pI ? II.getParameter(pI.UNMASKED_VENDOR_WEBGL) : "(masked)",
              mI = pI ? II.getParameter(pI.UNMASKED_RENDERER_WEBGL) : "(masked)";
            iI.push(`GL ${String(II.getParameter(II.VERSION))} | ${String(II.getParameter(II.SHADING_LANGUAGE_VERSION))} | ${String(II.getParameter(II.VENDOR))} / ${String(II.getParameter(II.RENDERER))}`), iI.push(`GL unmasked ${rI} / ${mI}`);
            const EI = [
              ["MAX_TEXTURE_SIZE", II.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", II.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", II.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", II.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", II.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", II.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", II.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in II && EI.push(["MAX_UNIFORM_BLOCK_SIZE", II.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", II.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", II.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", II.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), iI.push(`GL limits ${EI.map((JI=>{let[iI,pI]=JI;return`${iI} ${String(II.getParameter(pI))}`})).join(", ")}`);
            const gI = (JI, iI) => {
              const pI = II.getShaderPrecisionFormat(JI, II.HIGH_FLOAT),
                rI = II.getShaderPrecisionFormat(JI, II.HIGH_INT);
              return `${iI} highp float ${pI?`${pI.rangeMin}/${pI.rangeMax}/${pI.precision}`:"?"} int ${rI?`${rI.rangeMin}/${rI.rangeMax}/${rI.precision}`:"?"}`
            };
            iI.push(`GL precision ${gI(II.VERTEX_SHADER,"VS")}, ${gI(II.FRAGMENT_SHADER,"FS")}`);
            const wI = II.getContextAttributes();
            return iI.push(`GL context ${JSON.stringify(wI)} drawingBuffer ${II.drawingBufferWidth}x${II.drawingBufferHeight}${"drawingBufferFormat"in II?` format 0x${Number(II.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in II?` ${String(II.drawingBufferColorSpace)}`:""}`), iI.push(`GL extensions ${(null!==(JI=II.getSupportedExtensions())&&void 0!==JI?JI:[]).join(" ")}`), iI
          }(pI)) qI(II);
        ! function() {
          if (!DI.L.context) return;
          let II = 0,
            JI = 0;
          for (const [iI, pI] of DI.P) !pI.gl.isContextLost() && pI.gl.isProgram(iI) && (JI++, pJ(pI.gl, iI, pI), null !== pI.terrain && II++);
          qI(`programs: ${JI} live of ${DI.P.length} linked, ${II} packed terrain; CPU page copies ${Math.round(DI.L.shadowBytes/1048576)} MiB (${DI.L.uncopied} over budget)`)
        }()
      }
    }

    function RJ(II) {
      return oJ ??= async function(II) {
        YJ(), "webgpu" === bJ ? (QJ(), "1" === GJ.slotCheck && qI("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), GJ.slotCheck = "1", await
          function(II) {
            if (null !== XJ) return Promise.resolve();
            const JI = [];
            return XJ = JI, new Promise((iI => {
              setTimeout((() => {
                XJ = null, qI(`WebGPU draw ranges (${II}): ${JI.length} terrain draws recorded in a second (first ${SI.e}; bundles replay without new ones)`);
                for (const II of JI) qI(II);
                iI()
              }), 1e3)
            }))
          }(II), await async function() {
            if (await (0, gJ.j)(GJ, "slotCheck", ["1"], AJ, VJ), "1" === GJ.slotCheck) return void qI(`slot check: no answer in ${AJ} ms (only the storage fetch has one; a later answer logs on its own)`);
            QJ()
          }()) : await tI(II);
        qI(`check (${II}) done: bloxdDebug.save() downloads it all`)
      }(II).catch((JI => {
        qI(`check (${II}) failed: ${String(JI)}`)
      })).finally((() => {
        oJ = null
      })), oJ
    }

    function QJ() {
      void 0 !== GJ.slotCheck && "1" !== GJ.slotCheck && (qI(GJ.slotCheck), delete GJ.slotCheck)
    }

    function UJ() {
      const II = II => fJ ? (II / fJ).toFixed(1) : "0",
        JI = function() {
          const II = HJ;
          return HJ = {
            draws: 0,
            faces: 0
          }, II
        }(),
        iI = function() {
          const II = RI;
          return RI = {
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
          }, II
        }(),
        pI = function() {
          const II = QI;
          return QI = {
            buffer: 0,
            texture: 0
          }, II
        }();
      QJ(), ("webgpu" === bJ ? JI.draws : iI.inst.draws + iI.tex.draws) > 0 && sJ();
      const rI = "webgpu" === bJ ? [`terrain ${II(JI.draws)} draws ${II(JI.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((II => iI[II].draws > 0)).map((JI => `${JI} ${II(iI[JI].draws)} draws ${II(iI[JI].faces)} faces a frame`));
      qI(`${fJ} frames: ${rI.join(", ")||"no draws"}; uploaded ${Math.round(pI.buffer/1024)} KiB to buffers, ${Math.round(pI.texture/1024)} KiB to data textures`), fJ = 0
    }
  },
  7666: (II, JI, iI) => {
    iI.d(JI, {
      A: () => kI,
      B: () => rI,
      C: () => eI,
      D: () => LI,
      G: () => EI,
      I: () => PI,
      K: () => hI,
      L: () => ZI,
      N: () => cI,
      P: () => HI,
      R: () => mI,
      V: () => XI,
      W: () => qI,
      c: () => wI,
      g: () => MI,
      k: () => uI,
      o: () => pI,
      s: () => DI,
      t: () => gI,
      w: () => xI
    });
    const pI = {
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
      rI = "_vs2fs_location0";

    function mI(II) {
      return II.replace(`\nvec3 ${rI} = vec3(0);\n`, `\nout vec3 ${rI};\n`)
    }
    const EI = 0,
      gI = 4,
      wI = 6,
      MI = [0, 1, 2, 0, 2, 3],
      uI = 2048,
      xI = 4,
      kI = 256,
      eI = 64,
      PI = 268435456,
      DI = 65536,
      LI = /^#version [^\n]*\/\/ program (\S+)$/m;

    function XI(II) {
      return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
    }
    const HI = [],
      qI = new WeakMap,
      hI = new WeakMap,
      ZI = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let KI = 1;
    const yI = new WeakMap;

    function cI(II) {
      if (null === II) return 0;
      let JI = yI.get(II);
      return void 0 === JI && (JI = KI++, yI.set(II, JI)), JI
    }
  },
  7668: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      e: () => mI,
      i: () => EI,
      j: () => gI
    });
    var pI = iI(7672);
    const rI = 20,
      mI = 24,
      EI = Reflect.apply;

    function gI(II, JI, iI) {
      if (!II) return;
      const rI = II[JI];
      if ("function" === typeof rI) {
        const mI = iI(rI);
        II[JI] = mI, (0, pI.k)(mI, rI)
      }
    }
  },
  7676: (II, JI, iI) => {
    function pI(II) {
      if (null === II) return "backend: none picked (no renderer build)";
      const JI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none";
      return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${JI}`
    }
    iI.d(JI, {
      c: () => pI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);