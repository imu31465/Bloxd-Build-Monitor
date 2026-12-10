export const id = 63;
export const ids = [63];
export const modules = {
  7007: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => fN
    });
    var tN = eN(21),
      ON = eN(27),
      VN = eN(1531),
      uN = eN(2892);
    const KN = 3e4,
      HN = 1e3;

    function FN() {
      return "visible" === document.visibilityState && "inGame" === tN.d.get("gameState") && (0, VN.A)()
    }

    function fN(NN, nN) {
      (0, uN.p)() || function(NN, nN, eN) {
        let tN = 0;
        const ON = setInterval((() => {
          nN() && (tN += HN, tN >= NN && (clearInterval(ON), eN()))
        }), HN)
      }(KN, FN, (() => {
        nN().then((() => {
          NN(`saved for the player after ${KN/1e3} s of play`), (0, uN.F)(), ON.k.dr("chat", {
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
  6998: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      installRenderDebug: () => Qn,
      renderDebugPlayable: () => an,
      startRenderDebug: () => xn,
      waitForDraw: () => Pn
    });
    var tN = eN(2284),
      ON = eN(7007),
      VN = eN(2892);
    const uN = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function KN(NN) {
      return 7 & NN
    }

    function HN(NN) {
      return NN >>> 11 & 1
    }

    function FN(NN) {
      return [1 + (NN >>> 18 & 63), 1 + (NN >>> 24 & 63)]
    }

    function fN(NN, nN) {
      const [eN, , tN] = NN, ON = KN(tN), VN = function(NN, nN, eN) {
        return nN + (1 === (22 >>> NN & 1) ? 4 - eN : eN) & 3
      }(ON, HN(tN), nN), uN = ON >>> 1, [fN, rN] = FN(eN), dN = 1 === VN || 2 === VN ? fN : 0, LN = VN >= 2 ? rN : 0, BN = [63 & eN, eN >>> 6 & 63, eN >>> 12 & 63];
      return BN[2 === uN ? 0 : 2] += dN, BN[1 === uN ? 0 : 1] += LN, BN[1] += function(NN, nN, eN) {
        if (NN >>> 21 & 1) return 0;
        const tN = nN >>> 1 !== 1;
        return (tN ? eN >= 2 : 2 === nN) ? -(NN >>> 12 & 15) / 16 : tN ? (NN >>> 24 & 15) / 16 : 0
      }(tN, ON, VN), BN
    }

    function rN(NN) {
      const nN = Math.max(...FN(NN[0]));
      return 1 === nN ? "1" : nN <= 4 ? "2-4" : nN <= 16 ? "5-16" : "17-64"
    }
    const dN = 16;

    function LN(NN) {
      let nN = 2166136261;
      for (let eN = 0; eN < NN.length; eN++) nN = Math.imul(nN ^ NN[eN], 16777619);
      return nN >>> 0
    }

    function BN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const tN = Math.max(0, nN - eN),
        ON = Math.min(NN.length, nN + eN),
        VN = [];
      for (let uN = tN; uN < ON; uN++) {
        const eN = NN[uN].toString(16).padStart(2, "0");
        VN.push(uN === nN ? `[${eN}]` : eN)
      }
      return VN.join(" ")
    }
    var jN = eN(7014);
    class TN {
      constructor(NN, nN) {
        this.print = NN, this.now = nN, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.jr = [], this.dropped = 0
      }
      line(NN) {
        const nN = this.now();
        if (nN - this.second >= 1e3 && (this.second = nN, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(NN);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${NN} (the last line here: the rest go to bloxdDebug.save())` : NN)
      }
      keep(NN) {
        this.sections++, this.store(NN)
      }
      store(NN) {
        this.jr.push(`${new Date(Date.now()).toISOString()} ${NN}`), this.jr.length > 2e4 && (this.jr.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.jr].join("\n")
      }
    }
    let hN = null;

    function RN() {
      if (null === hN) {
        const NN = new TN((NN => {
          (0, VN.l)("render", NN)
        }), (() => performance.now()));
        (0, VN.k)("render", (() => NN.dump())), hN = NN
      }
      return hN
    }

    function XN(NN) {
      RN().line(NN)
    }

    function YN(NN) {
      RN().keep(NN)
    }

    function gN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return NN.length <= nN ? NN : `${NN.slice(0,nN)}... (${NN.length-nN} more characters)`
    }

    function JN(NN, nN, eN, tN, ON, VN) {
      const uN = jN.I.pendingCheck;
      if (null === uN) return;
      const KN = "undefined" !== typeof WebGL2RenderingContext && NN instanceof WebGL2RenderingContext,
        HN = {
          gl: NN,
          program: eN,
          call: tN,
          bT: ON,
          instances: VN,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (uN.draws.push(HN), KN) try {
        const tN = function(NN) {
          const nN = [],
            eN = new Map,
            tN = Math.min(16, NN.getParameter(jN.h.MAX_VERTEX_ATTRIBS));
          for (let ON = 0; ON < tN; ON++) {
            if (!NN.getVertexAttrib(ON, jN.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const tN = NN.getVertexAttrib(ON, jN.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              VN = NN.getVertexAttribOffset(ON, jN.h.VERTEX_ATTRIB_ARRAY_POINTER),
              uN = NN.getVertexAttrib(ON, jN.h.VERTEX_ATTRIB_ARRAY_STRIDE),
              KN = NN.getVertexAttrib(ON, jN.h.VERTEX_ATTRIB_ARRAY_SIZE),
              HN = NN.getVertexAttrib(ON, jN.h.VERTEX_ATTRIB_ARRAY_TYPE),
              FN = "VERTEX_ATTRIB_ARRAY_INTEGER" in NN && NN.getVertexAttrib(ON, jN.h.VERTEX_ATTRIB_ARRAY_INTEGER),
              fN = "VERTEX_ATTRIB_ARRAY_DIVISOR" in NN ? NN.getVertexAttrib(ON, jN.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            eN.set(ON, {
              buffer: tN,
              offset: VN,
              stride: uN
            }), nN.push(`@${ON} buf#${(0,jN.J)(tN)} +${VN} stride ${uN} ${KN}x0x${HN.toString(16)}${FN?" int":""} div ${fN}`)
          }
          return {
            lines: nN,
            byLocation: eN
          }
        }(NN);
        if (HN.attributes = tN.lines, "inst" === eN.terrain) {
          const {
            group: ON,
            chunk: KN
          } = function(NN, nN, eN) {
            const tN = nN.get(jN.e),
              ON = NN.getVertexAttrib(jN.e, jN.h.CURRENT_VERTEX_ATTRIB),
              VN = tN ? `+${tN.offset}` : ON ? Array.from(ON).slice(0, 3).join(",") : "?";
            let uN = eN.groups.get(VN);
            return void 0 === uN && (uN = eN.groups.size, eN.groups.set(VN, uN)), {
              group: uN,
              chunk: VN
            }
          }(NN, tN.byLocation, uN);
          HN.group = ON, HN.chunk = KN;
          for (const NN of [jN.z, jN.m]) {
            var FN;
            const nN = null === (FN = tN.byLocation.get(NN)) || void 0 === FN ? void 0 : FN.buffer;
            nN && HN.pages.push({
              kind: "buf",
              buffer: nN
            })
          }! function(NN, nN, eN, tN, ON, VN, uN) {
            const KN = tN.get(jN.z),
              HN = uN.parts.get(VN);
            if (void 0 === HN && uN.parts.size >= jN.q) return;
            const FN = Math.min(ON, jN.u, jN.r - (null !== HN && void 0 !== HN ? HN : 0));
            if (null === KN || void 0 === KN || !KN.buffer || FN <= 0) return;
            const fN = iN(NN, nN, eN);
            if (!fN) return;
            const rN = KN.stride || 12,
              dN = sN(NN, KN.buffer, KN.offset, (FN - 1) * rN + 12),
              LN = new DataView(dN.buffer),
              BN = function(NN, nN) {
                const eN = function(NN) {
                    const nN = yN.get(NN);
                    if (void 0 !== nN && (null === nN || NN.isProgram(nN))) return nN;
                    jN.I.inProbe = !0;
                    let eN = null;
                    try {
                      eN = wN(NN, cN, oN, "fed", "the record feed")
                    } finally {
                      jN.I.inProbe = !1
                    }
                    return yN.set(NN, eN), eN
                  }(NN),
                  tN = eN ? GN(NN, eN, nN, (() => {
                    NN.drawArraysInstanced(jN.h.POINTS, 0, 1, nN)
                  }), "decode probe input (the record feed)") : null;
                return tN ? new Uint32Array(tN.buffer) : null
              }(NN, FN);
            BN || uN.fed.failed++;
            const TN = GN(NN, fN, 4 * FN, (() => {
              NN.drawArraysInstanced(jN.h.POINTS, 0, 4, FN)
            }));
            if (!TN) return;
            uN.parts.set(VN, (null !== HN && void 0 !== HN ? HN : 0) + FN);
            for (let jN = 0; jN < FN; jN++) {
              const NN = jN * rN,
                nN = [LN.getUint32(NN, !0), LN.getUint32(NN + 4, !0), LN.getUint32(NN + 8, !0)],
                eN = BN ? [BN[3 * jN], BN[3 * jN + 1], BN[3 * jN + 2]] : nN;
              BN && (uN.fed.records++, eN.some(((NN, eN) => NN !== nN[eN])) && (uN.fed.differing++, uN.fed.first.length < 8 && uN.fed.first.push(`part ${VN} instance ${jN}: fed ${eN.map(vN).join(" ")} buffer ${nN.map(vN).join(" ")}`)));
              for (let tN = 0; tN < 4; tN++) {
                const NN = 3 * (4 * jN + tN);
                uN.vertices.push({
                  record: eN,
                  slot: tN,
                  group: VN,
                  gpu: [TN[NN], TN[NN + 1], TN[NN + 2]]
                })
              }
            }
          }(NN, nN, eN, tN.byLocation, VN, ON, uN)
        } else {
          const tN = CN(NN, nN, 16),
            VN = CN(NN, nN, 8);
          for (const NN of [tN, VN]) NN && HN.pages.push({
            kind: "tex",
            texture: NN
          });
          tN && function(NN, nN, eN, tN, ON, VN) {
            if (VN.parts.size >= jN.q) return;
            const uN = iN(NN, nN, eN);
            if (!uN) return;
            let KN = 6 * jN.r;
            const HN = [];
            for (const [LN, BN] of ON) {
              const NN = Math.min(BN, KN, Math.max(6, 6 * Math.floor(jN.r / ON.length)));
              NN > 0 && (HN.push([LN, NN]), KN -= NN)
            }
            const FN = HN.reduce(((NN, nN) => {
                let [, eN] = nN;
                return NN + eN
              }), 0),
              fN = GN(NN, uN, FN, (() => {
                for (const [nN, eN] of HN) NN.drawArrays(jN.h.POINTS, nN, eN)
              }));
            if (!fN) return;
            let rN = 0;
            for (const [LN, BN] of HN) {
              const nN = Math.floor(LN / 6),
                eN = Math.floor((LN + BN - 1) / 6) - nN + 1,
                ON = MN(NN, tN, jN.g, nN, eN);
              for (let NN = LN; NN < LN + BN; NN++, rN++) {
                var dN;
                const eN = 4 * (Math.floor(NN / 6) - nN),
                  tN = [ON[eN], ON[eN + 1], ON[eN + 2]];
                VN.parts.set(ON[eN + 3], (null !== (dN = VN.parts.get(ON[eN + 3])) && void 0 !== dN ? dN : 0) + (NN % 6 === 0 ? 1 : 0)), VN.vertices.push({
                  record: tN,
                  slot: jN.f[NN % 6],
                  group: ON[eN + 3],
                  gpu: [fN[3 * rN], fN[3 * rN + 1], fN[3 * rN + 2]]
                })
              }
            }
          }(NN, nN, eN, tN, ON, uN)
        }
      } catch (fN) {
        XN(`decode probe failed on program ${(0,jN.U)(eN)}: ${String(fN)}`)
      }
    }

    function iN(NN, nN, eN) {
      if (void 0 !== eN.probe) return eN.probe && ZN(NN, nN, eN.probe), eN.probe;
      eN.probe = null, jN.I.inProbe = !0;
      try {
        eN.probe = function(NN, nN) {
          return wN(NN, (0, jN.R)(nN.vertex), nN.fragment, jN.t, `program ${(0,jN.U)(nN)}'s twin`)
        }(NN, eN)
      } finally {
        jN.I.inProbe = !1
      }
      return eN.probe && ZN(NN, nN, eN.probe), eN.probe
    }

    function wN(NN, nN, eN, tN, ON) {
      const VN = [NN.createShader(jN.h.VERTEX_SHADER), NN.createShader(jN.h.FRAGMENT_SHADER)],
        uN = NN.createProgram();
      if (!uN || !VN[0] || !VN[1]) return null;
      NN.shaderSource(VN[0], nN), NN.shaderSource(VN[1], eN);
      for (const HN of VN) NN.compileShader(HN), NN.attachShader(uN, HN);
      NN.transformFeedbackVaryings(uN, [tN], jN.h.INTERLEAVED_ATTRIBS), NN.linkProgram(uN);
      for (const HN of VN) NN.deleteShader(HN);
      var KN;
      return NN.getProgramParameter(uN, jN.h.LINK_STATUS) ? uN : (XN(`decode probe: ${ON} failed to link: ${gN(null!==(KN=NN.getProgramInfoLog(uN))&&void 0!==KN?KN:"",300)}`), NN.deleteProgram(uN), null)
    }

    function ZN(NN, nN, eN) {
      const tN = NN.getProgramParameter(nN, jN.h.ACTIVE_UNIFORM_BLOCKS);
      for (let KN = 0; KN < tN; KN++) {
        const tN = NN.getActiveUniformBlockName(nN, KN),
          ON = null === tN ? jN.h.INVALID_INDEX : NN.getUniformBlockIndex(eN, tN);
        ON !== jN.h.INVALID_INDEX && NN.uniformBlockBinding(eN, ON, NN.getActiveUniformBlockParameter(nN, KN, jN.h.UNIFORM_BLOCK_BINDING))
      }
      const ON = NN.getParameter(jN.h.CURRENT_PROGRAM);
      NN.useProgram(eN);
      const VN = NN.getProgramParameter(nN, jN.h.ACTIVE_UNIFORMS),
        uN = NN.getActiveUniforms(nN, [...Array(VN).keys()], jN.h.UNIFORM_BLOCK_INDEX);
      for (let KN = 0; KN < VN; KN++) {
        const tN = NN.getActiveUniform(nN, KN);
        if (!tN || -1 !== uN[KN]) continue;
        const ON = tN.name.replace(/\[0\]$/, "");
        for (let VN = 0; VN < tN.size; VN++) {
          const uN = tN.size > 1 ? `${ON}[${VN}]` : tN.name,
            KN = NN.getUniformLocation(nN, uN),
            HN = NN.getUniformLocation(eN, uN);
          KN && HN && bN(NN, HN, tN.type, NN.getUniform(nN, KN))
        }
      }
      NN.useProgram(ON)
    }

    function bN(NN, nN, eN, tN) {
      const ON = ArrayBuffer.isView(tN) ? Array.from(tN) : [Number(tN)];
      switch (eN) {
        case jN.h.FLOAT:
          return void NN.uniform1f(nN, ON[0]);
        case jN.h.FLOAT_VEC2:
          return void NN.uniform2fv(nN, ON);
        case jN.h.FLOAT_VEC3:
          return void NN.uniform3fv(nN, ON);
        case jN.h.FLOAT_VEC4:
          return void NN.uniform4fv(nN, ON);
        case jN.h.FLOAT_MAT3:
          return void NN.uniformMatrix3fv(nN, !1, ON);
        case jN.h.FLOAT_MAT4:
          return void NN.uniformMatrix4fv(nN, !1, ON);
        case jN.h.UNSIGNED_INT:
          return void NN.uniform1ui(nN, ON[0]);
        case jN.h.UNSIGNED_INT_VEC2:
          return void NN.uniform2uiv(nN, ON);
        case jN.h.UNSIGNED_INT_VEC3:
          return void NN.uniform3uiv(nN, ON);
        case jN.h.UNSIGNED_INT_VEC4:
          return void NN.uniform4uiv(nN, ON);
        case jN.h.INT_VEC2:
          return void NN.uniform2iv(nN, ON);
        case jN.h.INT_VEC3:
          return void NN.uniform3iv(nN, ON);
        case jN.h.INT_VEC4:
          return void NN.uniform4iv(nN, ON);
        default:
          NN.uniform1i(nN, ON[0])
      }
    }

    function GN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const VN = NN.getParameter(jN.h.CURRENT_PROGRAM),
        uN = NN.getParameter(jN.h.TRANSFORM_FEEDBACK_BINDING),
        KN = NN.getParameter(jN.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        HN = NN.getParameter(jN.h.COPY_READ_BUFFER_BINDING),
        FN = NN.isEnabled(jN.h.RASTERIZER_DISCARD),
        fN = NN.createTransformFeedback(),
        rN = NN.createBuffer();
      jN.I.inProbe = !0;
      try {
        const VN = NN.getError();
        VN !== jN.h.NO_ERROR && XN(`GL error 0x${VN.toString(16)} pending before the decode probe (the renderer's)`), NN.useProgram(nN), NN.bindTransformFeedback(jN.h.TRANSFORM_FEEDBACK, fN), NN.bindBuffer(jN.h.TRANSFORM_FEEDBACK_BUFFER, rN), NN.bufferData(jN.h.TRANSFORM_FEEDBACK_BUFFER, 12 * eN, jN.h.STREAM_READ), NN.bindBufferBase(jN.h.TRANSFORM_FEEDBACK_BUFFER, 0, rN), NN.enable(jN.h.RASTERIZER_DISCARD), NN.beginTransformFeedback(jN.h.POINTS), tN(), NN.endTransformFeedback(), NN.bindBufferBase(jN.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const uN = NN.getError();
        if (uN !== jN.h.NO_ERROR) return XN(`${ON}: GL error 0x${uN.toString(16)} on the feedback draw`), null;
        const KN = new Float32Array(3 * eN);
        return NN.bindBuffer(jN.h.COPY_READ_BUFFER, rN), NN.getBufferSubData(jN.h.COPY_READ_BUFFER, 0, KN), KN
      } finally {
        FN || NN.disable(jN.h.RASTERIZER_DISCARD), NN.bindTransformFeedback(jN.h.TRANSFORM_FEEDBACK, uN), NN.bindBuffer(jN.h.TRANSFORM_FEEDBACK_BUFFER, KN), NN.bindBuffer(jN.h.COPY_READ_BUFFER, HN), NN.deleteTransformFeedback(fN), NN.deleteBuffer(rN), NN.useProgram(VN), jN.I.inProbe = !1
      }
    }

    function sN(NN, nN, eN, tN) {
      const ON = NN.getParameter(jN.h.COPY_READ_BUFFER_BINDING),
        VN = new Uint8Array(tN);
      return NN.bindBuffer(jN.h.COPY_READ_BUFFER, nN), NN.getBufferSubData(jN.h.COPY_READ_BUFFER, eN, VN), NN.bindBuffer(jN.h.COPY_READ_BUFFER, ON), VN
    }
    const cN = `#version 300 es\nlayout(location = ${jN.z}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      oN = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      yN = new WeakMap;

    function CN(NN, nN, eN) {
      const tN = NN.getProgramParameter(nN, jN.h.ACTIVE_UNIFORMS),
        ON = NN.getParameter(jN.h.ACTIVE_TEXTURE);
      try {
        for (let ON = 0; ON < tN; ON++) {
          const tN = NN.getActiveUniform(nN, ON);
          if ((null === tN || void 0 === tN ? void 0 : tN.type) !== jN.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const VN = NN.getUniformLocation(nN, tN.name),
            uN = VN ? NN.getUniform(nN, VN) : -1;
          if (uN < 0) continue;
          NN.activeTexture(jN.h.TEXTURE0 + uN);
          const KN = NN.getParameter(jN.h.TEXTURE_BINDING_2D);
          if (KN && jN.F.get(KN) === eN) return KN
        }
        return null
      } finally {
        NN.activeTexture(ON)
      }
    }

    function MN(NN, nN, eN, tN, ON) {
      const VN = new Uint32Array(4 * ON),
        uN = NN.getParameter(jN.h.READ_FRAMEBUFFER_BINDING),
        KN = NN.createFramebuffer();
      NN.bindFramebuffer(jN.h.READ_FRAMEBUFFER, KN), NN.framebufferTexture2D(jN.h.READ_FRAMEBUFFER, jN.h.COLOR_ATTACHMENT0, jN.h.TEXTURE_2D, nN, 0);
      try {
        let nN = 0;
        for (; nN < ON;) {
          const uN = tN + nN,
            KN = uN % eN,
            HN = Math.min(ON - nN, eN - KN);
          NN.readPixels(KN, Math.floor(uN / eN), HN, 1, jN.h.RGBA_INTEGER, jN.h.UNSIGNED_INT, VN.subarray(4 * nN, 4 * (nN + HN))), nN += HN
        }
      } finally {
        NN.bindFramebuffer(jN.h.READ_FRAMEBUFFER, uN), NN.deleteFramebuffer(KN)
      }
      return VN
    }

    function DN(NN, nN, eN) {
      let tN = 0,
        ON = 0;
      for (let HN = 0; HN < nN.bytes.length; HN += jN.k) {
        tN++;
        const NN = Math.min(HN + jN.k, nN.bytes.length);
        LN(nN.bytes.subarray(HN, NN)) !== LN(eN.subarray(HN, NN)) && ON++
      }
      const VN = `${NN} ${nN.bytes.length} B cpu ${LN(nN.bytes).toString(16)} gpu ${LN(eN).toString(16)}, ${ON}/${tN} blocks differ${nN.missed?`, ${nN.missed} GPU-side writes uncopied`:""}`;
      if (0 === ON) return VN;
      const {
        count: uN,
        offsets: KN
      } = function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const tN = Math.min(NN.length, nN.length);
        let ON = Math.abs(NN.length - nN.length);
        const VN = [];
        for (let uN = 0; uN < tN; uN++) NN[uN] !== nN[uN] && (ON++, VN.length < eN && VN.push(uN));
        return {
          count: ON,
          offsets: VN
        }
      }(nN.bytes, eN);
      return YN([`${VN}: ${uN} bytes differ`, ...KN.map((NN => `  +${NN}: cpu ${BN(nN.bytes,NN)} | gpu ${BN(eN,NN)}`))].join("\n")), `${VN}: ${uN} bytes differ, first at ${KN.join(", ")} (context in the saved file)`
    }

    function pN(NN) {
      if (0 === NN.vertices.length) return void XN(`decode probe (${NN.reason}): no terrain draw probed (${NN.draws.length} seen)`);
      const nN = function(NN) {
          const nN = new Map;
          for (const tN of NN) {
            const NN = nN.get(tN.group);
            NN ? NN.push(tN) : nN.set(tN.group, [tN])
          }
          const eN = {
            vertices: NN.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [tN, ON] of nN) {
            const NN = new Map,
              nN = ON.map((nN => {
                const eN = fN(nN.record, nN.slot),
                  tN = [nN.gpu[0] - eN[0], nN.gpu[1] - eN[1], nN.gpu[2] - eN[2]],
                  ON = tN.map((NN => Math.round(64 * NN))).join(","),
                  VN = NN.get(ON);
                return VN ? VN.count++ : NN.set(ON, {
                  count: 1,
                  offset: tN
                }), eN
              }));
            let VN = [0, 0, 0],
              uN = 0;
            for (const eN of NN.values()) eN.count > uN && (uN = eN.count, VN = eN.offset);
            eN.translations.set(tN, VN), ON.forEach(((NN, tN) => {
              var ON;
              const uN = [nN[tN][0] + VN[0], nN[tN][1] + VN[1], nN[tN][2] + VN[2]];
              if (uN.every(((nN, eN) => {
                  return tN = NN.gpu[eN], ON = nN, Math.abs(tN - ON) <= Math.max(.001, 1e-6 * Math.abs(ON));
                  var tN, ON
                }))) return;
              eN.mismatches++, eN.byDirection[KN(NN.record[2])]++, eN.byDiagonal[HN(NN.record[2])]++;
              const FN = rN(NN.record);
              eN.byBand[FN] = (null !== (ON = eN.byBand[FN]) && void 0 !== ON ? ON : 0) + 1, eN.first.length < dN && eN.first.push({
                ...NN,
                expected: uN
              })
            }))
          }
          return eN
        }(NN.vertices),
        eN = nN.byDirection.map(((NN, nN) => NN ? `${uN[nN]} ${NN}` : "")).filter(Boolean).join(" "),
        tN = Object.entries(nN.byBand).map((NN => {
          let [nN, eN] = NN;
          return `${nN}: ${eN}`
        })).join(" ");
      if (XN(`decode probe (${NN.reason}): ${nN.mismatches}/${nN.vertices} vertices differ from the CPU decode over ${NN.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (nN.mismatches ? ` by direction [${eN}] diagonal [0: ${nN.byDiagonal[0]} 1: ${nN.byDiagonal[1]}] extent [${tN}]` : "")), NN.fed.records > 0 || NN.fed.failed > 0) {
        XN(`decode probe input: ${NN.fed.differing}/${NN.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (NN.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (NN.fed.failed ? `; the feed failed on ${NN.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const nN of NN.fed.first) XN(`  ${nN}`)
      }
      for (const ON of nN.first) {
        const [NN, nN, eN] = ON.record;
        XN(`  mismatch part ${ON.group} r0 ${NN.toString(16)} r1 ${nN.toString(16)} r2 ${eN.toString(16)} slot ${ON.slot} (${uN[KN(eN)]}): expected ${ON.expected.map(IN).join(",")} gpu ${ON.gpu.map(IN).join(",")}`)
      }
      YN(`decode probe translations: ${[...nN.translations].map((NN=>{let[nN,eN]=NN;return`${nN}: ${eN.map(IN).join(",")}`})).join("; ")}`)
    }

    function vN(NN) {
      return NN.toString(16)
    }

    function IN(NN) {
      return Number.isInteger(NN) ? String(NN) : NN.toFixed(3)
    }

    function SN(NN) {
      return null !== jN.I.pendingCheck ? Promise.resolve() : new Promise((nN => {
        let eN = !1;
        const tN = {
          reason: NN,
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
        jN.I.pendingCheck = tN;
        const ON = () => {
            jN.I.pendingCheck = null;
            try {
              ! function(NN) {
                XN(`draw ranges (${NN.reason}): ${NN.terrainDraws} terrain draws in the frame, the first ${NN.draws.length} here`);
                for (const nN of NN.draws) {
                  const NN = nN.bT.slice(0, 8).map((NN => {
                      let [nN, eN] = NN;
                      return `${nN}+${eN}`
                    })).join(" "),
                    eN = nN.bT.length > 8 ? ` (+${nN.bT.length-8} ranges)` : "";
                  XN(`  ${(0,jN.U)(nN.program)} ${nN.program.terrain} ${nN.call} ${NN}${eN} x${nN.instances}${nN.group>=0?` part ${nN.group} chunk ${nN.chunk}`:""} | ${nN.attributes.join(" | ")}`)
                }
              }(tN), pN(tN);
              tN.draws.some((NN => "undefined" !== typeof WebGL2RenderingContext && NN.gl instanceof WebGL2RenderingContext)) || 0 === tN.draws.length ? function(NN) {
                const nN = [],
                  eN = new Map;
                for (const tN of NN)
                  if ("undefined" !== typeof WebGL2RenderingContext && tN.gl instanceof WebGL2RenderingContext)
                    for (const NN of tN.pages) eN.set("buf" === NN.kind ? NN.buffer : NN.texture, {
                      page: NN,
                      gl: tN.gl
                    });
                for (const [tN, {
                    page: ON,
                    gl: VN
                  }] of eN) {
                  const NN = jN.V.get(tN);
                  if (!NN) {
                    nN.push(`${ON.kind}#${(0,jN.J)(tN)}: no CPU copy (${jN.I.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === ON.kind) {
                    nN.push(DN(`buf#${NN.id}`, NN, sN(VN, ON.buffer, 0, NN.bytes.length)));
                    continue
                  }
                  const eN = MN(VN, ON.texture, NN.width, 0, NN.width * NN.height),
                    uN = 16 === NN.texelBytes ? new Uint8Array(eN.buffer) : new Uint8Array(new Uint16Array(eN).buffer);
                  nN.push(DN(`tex#${NN.id} (${16===NN.texelBytes?"records":"light"})`, NN, uN))
                }
                for (const tN of nN) XN(`page readback ${tN}`)
              }(tN.draws) : XN("page readback: none on WebGL1 (no buffer readback)")
            } catch (NN) {
              XN(`check failed: ${String(NN)}`)
            }
            nN()
          },
          VN = () => {
            if (tN.draws.length > 0 && !eN) return eN = !0, void setTimeout(ON, 0);
            eN || requestAnimationFrame(VN)
          };
        requestAnimationFrame(VN), setTimeout((() => {
          eN || (eN = !0, ON())
        }), 5e3)
      }))
    }
    var kN = eN(7021);
    let UN = !1;
    const QN = new WeakMap,
      lN = new WeakMap,
      xN = new WeakMap,
      aN = {
        gl: 0,
        lost: 0
      };
    let PN = {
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
      EN = {
        buffer: 0,
        texture: 0
      },
      mN = 0;

    function WN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (NN instanceof ArrayBuffer) return new Uint8Array(NN, nN, eN || void 0);
      if (!ArrayBuffer.isView(NN)) return null;
      const tN = "BYTES_PER_ELEMENT" in NN ? NN.BYTES_PER_ELEMENT : 1,
        ON = NN.byteOffset + nN * tN,
        VN = eN ? eN * tN : NN.byteLength - nN * tN;
      return new Uint8Array(NN.buffer, ON, Math.max(0, VN))
    }

    function zN(NN, nN) {
      const eN = function(NN) {
        switch (NN) {
          case jN.h.ARRAY_BUFFER:
            return jN.h.ARRAY_BUFFER_BINDING;
          case jN.h.ELEMENT_ARRAY_BUFFER:
            return jN.h.ELEMENT_ARRAY_BUFFER_BINDING;
          case jN.h.COPY_READ_BUFFER:
            return jN.h.COPY_READ_BUFFER_BINDING;
          case jN.h.COPY_WRITE_BUFFER:
            return jN.h.COPY_WRITE_BUFFER_BINDING;
          case jN.h.UNIFORM_BUFFER:
            return jN.h.UNIFORM_BUFFER_BINDING;
          case jN.h.PIXEL_UNPACK_BUFFER:
            return jN.h.PIXEL_UNPACK_BUFFER_BINDING;
          case jN.h.TRANSFORM_FEEDBACK_BUFFER:
            return jN.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(nN);
      return eN ? NN.getParameter(eN) : null
    }

    function qN(NN) {
      const nN = jN.V.get(NN);
      nN && (jN.I.shadowBytes -= nN.bytes.length, jN.V.delete(NN))
    }

    function AN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      qN(NN), jN.I.shadowBytes + nN > jN.B ? jN.I.uncopied++ : (jN.I.shadowBytes += nN, jN.V.set(NN, {
        id: (0, jN.J)(NN),
        bytes: new Uint8Array(nN),
        width: eN,
        height: tN,
        texelBytes: ON,
        missed: 0
      }))
    }

    function Nn(NN, nN) {
      for (const eN of ["deleteBuffer", "deleteTexture"])(0, kN.j)(NN, eN, (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return eN[0] && qN(eN[0]), (0, kN.f)(NN, this, eN)
      }));
      (0, kN.j)(NN, "shaderSource", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return eN[0] && "string" === typeof eN[1] && QN.set(eN[0], eN[1]), (0, kN.f)(NN, this, eN)
      })), (0, kN.j)(NN, "attachShader", (NN => function() {
        for (var nN, eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        const VN = tN[0],
          uN = null !== (nN = lN.get(VN)) && void 0 !== nN ? nN : [];
        return uN.push(tN[1]), lN.set(VN, uN), (0, kN.f)(NN, this, tN)
      })), (0, kN.j)(NN, "linkProgram", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = (0, kN.f)(NN, this, eN);
        return jN.I.inProbe || function(NN, nN) {
          var eN, tN, ON;
          "undefined" !== typeof HTMLCanvasElement && NN.canvas instanceof HTMLCanvasElement && function(NN) {
            if (un.has(NN)) return;
            un.add(NN);
            for (const nN of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) NN.addEventListener(nN, (NN => {
              aN.lost < kN.b && (aN.lost++, XN(`${nN}${"statusMessage"in NN?`: ${String(NN.statusMessage)}`:""}`))
            }))
          }(NN.canvas);
          jN.I.context ??= NN;
          const VN = null !== (eN = lN.get(nN)) && void 0 !== eN ? eN : [];
          let uN = "",
            KN = "";
          for (const fN of VN) {
            var HN;
            const NN = null !== (HN = QN.get(fN)) && void 0 !== HN ? HN : "";
            /\bgl_Position\b/.test(NN) ? uN = NN : KN = NN
          }
          const FN = {
            id: (0, jN.J)(nN),
            name: null !== (tN = null === (ON = jN.v.exec(uN)) || void 0 === ON ? void 0 : ON[1]) && void 0 !== tN ? tN : null,
            gl: NN,
            vertex: uN,
            fragment: KN,
            terrain: en(uN),
            checked: !1,
            firstDraw: !1
          };
          if (xN.set(nN, FN), jN.N.push([nN, FN]), null !== FN.terrain) {
            const nN = VN.map((nN => {
              var eN;
              return null !== (eN = NN.getShaderInfoLog(nN)) && void 0 !== eN ? eN : ""
            })).filter((NN => "" !== NN.trim()));
            nN.length > 0 && YN(`program ${(0,jN.U)(FN)} (${FN.terrain}) shader logs:\n${gN(nN.join("\n"))}`)
          }
        }(this, eN[0]), ON
      })), (0, kN.j)(NN, "bufferData", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = (0, kN.f)(NN, this, eN);
        if (!jN.I.inProbe) {
          const NN = zN(this, eN[0]);
          if (NN) {
            var VN, uN, KN;
            const nN = "number" === typeof eN[1] ? null : WN(eN[1], null !== (VN = eN[3]) && void 0 !== VN ? VN : 0, null !== (uN = eN[4]) && void 0 !== uN ? uN : 0);
            var HN;
            if (AN(NN, "number" === typeof eN[1] ? eN[1] : null !== (KN = null === nN || void 0 === nN ? void 0 : nN.length) && void 0 !== KN ? KN : 0), nN) null === (HN = jN.V.get(NN)) || void 0 === HN || HN.bytes.set(nN)
          }
        }
        return ON
      })), (0, kN.j)(NN, "bufferSubData", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = (0, kN.f)(NN, this, eN);
        if (!jN.I.inProbe) {
          var VN, uN;
          const NN = zN(this, eN[0]),
            nN = NN ? jN.V.get(NN) : void 0,
            tN = WN(eN[2], null !== (VN = eN[3]) && void 0 !== VN ? VN : 0, null !== (uN = eN[4]) && void 0 !== uN ? uN : 0);
          if (nN && tN) {
            const NN = eN[1];
            nN.bytes.set(tN.subarray(0, Math.max(0, nN.bytes.length - NN)), NN), nn("buffer", nN, NN, tN.length)
          }
        }
        return ON
      })), nN && ((0, kN.j)(NN, "copyBufferSubData", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = (0, kN.f)(NN, this, eN);
        if (!jN.I.inProbe) {
          const [NN, nN, tN, ON, VN] = eN, uN = zN(this, NN), KN = zN(this, nN), HN = uN ? jN.V.get(uN) : void 0, FN = KN ? jN.V.get(KN) : void 0;
          FN && (HN ? FN.bytes.set(HN.bytes.slice(tN, tN + VN), ON) : FN.missed++)
        }
        return ON
      })), (0, kN.j)(NN, "texStorage2D", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = (0, kN.f)(NN, this, eN),
          [, , VN, uN, KN] = eN;
        if (!jN.I.inProbe && (VN === jN.h.RGBA32UI || VN === jN.h.RGBA16UI)) {
          const NN = this.getParameter(jN.h.TEXTURE_BINDING_2D),
            nN = VN === jN.h.RGBA32UI ? 16 : 8;
          NN && (jN.F.set(NN, nN), AN(NN, uN * KN * nN, uN, KN, nN))
        }
        return ON
      })), (0, kN.j)(NN, "texSubImage2D", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = (0, kN.f)(NN, this, eN);
        return !jN.I.inProbe && eN.length >= 9 && eN[0] === jN.h.TEXTURE_2D && 0 === eN[1] && function(NN, nN) {
          var eN;
          const tN = NN.getParameter(jN.h.TEXTURE_BINDING_2D),
            ON = tN ? jN.V.get(tN) : void 0;
          if (!ON) return;
          const [, , VN, uN, KN, HN] = nN;
          let FN = WN(nN[8], null !== (eN = nN[9]) && void 0 !== eN ? eN : 0);
          if (null === FN && "number" === typeof nN[8]) {
            const eN = zN(NN, jN.h.PIXEL_UNPACK_BUFFER),
              tN = eN ? jN.V.get(eN) : void 0;
            FN = tN ? tN.bytes.subarray(nN[8]) : null
          }
          if (null === FN) return void ON.missed++;
          const fN = NN.getParameter(jN.h.UNPACK_ROW_LENGTH) || KN,
            rN = NN.getParameter(jN.h.UNPACK_SKIP_ROWS),
            dN = NN.getParameter(jN.h.UNPACK_SKIP_PIXELS),
            LN = ON.texelBytes;
          for (let BN = 0; BN < HN; BN++) {
            const NN = ((rN + BN) * fN + dN) * LN,
              nN = ((uN + BN) * ON.width + VN) * LN;
            ON.bytes.set(FN.subarray(NN, NN + KN * LN), nN)
          }
          nn("texture", ON, (uN * ON.width + VN) * LN, KN * HN * LN)
        }(this, eN), ON
      })), (0, kN.j)(NN, "copyTexSubImage2D", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = eN[0] === jN.h.TEXTURE_2D ? this.getParameter(jN.h.TEXTURE_BINDING_2D) : null,
          VN = ON ? jN.V.get(ON) : void 0;
        return VN && VN.missed++, (0, kN.f)(NN, this, eN)
      })));
      for (const eN of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, kN.j)(NN, eN, (NN => function() {
        for (var nN = arguments.length, tN = new Array(nN), ON = 0; ON < nN; ON++) tN[ON] = arguments[ON];
        const VN = (0, kN.f)(NN, this, tN);
        return jN.I.inProbe || On(this, eN, tN), VN
      }));
      (0, kN.j)(NN, "getExtension", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        const ON = (0, kN.f)(NN, this, eN);
        return ON && "object" === typeof ON && function(NN, nN, eN) {
          const tN = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(nN in tN) || eN.bloxdRenderDebug) return;
          eN.bloxdRenderDebug = !0;
          for (const ON of tN[nN]) {
            const nN = eN[ON];
            "function" === typeof nN && (eN[ON] = function() {
              for (var tN = arguments.length, VN = new Array(tN), uN = 0; uN < tN; uN++) VN[uN] = arguments[uN];
              const KN = (0, kN.f)(nN, eN, VN);
              return jN.I.inProbe || On(NN, ON, VN), KN
            })
          }
        }(this, eN[0], ON), ON
      }))
    }

    function nn(NN, nN, eN, tN) {
      EN[NN] += tN, mN < 32 && nN.bytes.length >= 1 << 20 && (mN++, YN(`upload ${NN} #${nN.id} +${eN} ${tN} B`))
    }

    function en(NN) {
      if (!NN.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(NN) || /in uvec3 _p2vs_location0\b/.test(NN) ? "inst" : "tex"
    }

    function tn(NN, nN, eN) {
      var tN;
      if (eN.checked) return;
      eN.checked = !0;
      const ON = NN.getProgramParameter(nN, jN.h.LINK_STATUS),
        VN = (null !== (tN = NN.getProgramInfoLog(nN)) && void 0 !== tN ? tN : "").trim();
      var uN;
      null === eN.terrain && ON || (XN(`program ${(0,jN.U)(eN)} ${null!==(uN=eN.terrain)&&void 0!==uN?uN:"other"} link ${ON?"ok":"FAILED"}${VN?`: ${gN(VN,300)}`:""}`), VN && YN(`program ${(0,jN.U)(eN)} link log:\n${gN(VN)}`))
    }

    function On(NN, nN, eN) {
      var tN;
      const ON = NN.getParameter(jN.h.CURRENT_PROGRAM),
        VN = ON ? xN.get(ON) : void 0;
      if (!ON || !VN) return;
      const uN = null !== (tN = VN.terrain) && void 0 !== tN ? tN : "other",
        {
          bT: KN,
          instances: HN
        } = function(NN, nN) {
          switch (NN) {
            case "drawArrays":
              return {
                bT: [
                  [nN[1], nN[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                bT: [
                  [nN[1], nN[2]]
                ], instances: nN[3]
              };
            case "drawElements":
              return {
                bT: [
                  [0, nN[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                bT: [
                  [0, nN[1]]
                ], instances: nN[4]
              };
            case "multiDrawArraysWEBGL": {
              const NN = nN[1],
                eN = nN[3],
                tN = nN[2],
                ON = nN[4],
                VN = [];
              for (let uN = 0; uN < nN[5]; uN++) VN.push([NN[tN + uN], eN[ON + uN]]);
              return {
                bT: VN,
                instances: 1
              }
            }
            default:
              return {
                bT: [], instances: 0
              }
          }
        }(nN, eN),
        FN = "inst" === VN.terrain ? HN : KN.reduce(((NN, nN) => {
          let [, eN] = nN;
          return NN + eN
        }), 0) / 6;
      if (PN[uN].draws++, PN[uN].faces += FN, null === VN.terrain) return;
      if (jN.I.context = NN, !VN.firstDraw) {
        VN.firstDraw = !0, tn(NN, ON, VN), Vn || (Vn = !0, XN(function(NN) {
          var nN;
          const eN = NN.getParameter(jN.h.DEPTH_FUNC),
            tN = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let ON = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in NN && NN.getParameter(jN.h.DRAW_FRAMEBUFFER_BINDING)) {
            const nN = NN;
            ON = nN.getFramebufferAttachmentParameter(jN.h.DRAW_FRAMEBUFFER, jN.h.DEPTH_ATTACHMENT, jN.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(nN.getFramebufferAttachmentParameter(jN.h.DRAW_FRAMEBUFFER,jN.h.DEPTH_ATTACHMENT,jN.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(nN.getFramebufferAttachmentParameter(jN.h.DRAW_FRAMEBUFFER,jN.h.DEPTH_ATTACHMENT,jN.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const VN = NN.getParameter(jN.h.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(nN=tN[eN])&&void 0!==nN?nN:`0x${eN.toString(16)}`} clear ${VN}${516===eN||518===eN?" (reverse-Z)":""}, samples ${String(NN.getParameter(jN.h.SAMPLES))}, ${ON}`
        }(NN)));
        const eN = NN.getError();
        eN !== jN.h.NO_ERROR && aN.gl < kN.b && (aN.gl++, XN(`GL error 0x${eN.toString(16)} after program ${(0,jN.U)(VN)}'s first terrain draw (${nN})`))
      }
      const fN = jN.I.pendingCheck;
      null !== fN && (fN.terrainDraws++, fN.draws.length < kN.e && JN(NN, ON, VN, nN, KN, HN))
    }
    let Vn = !1;
    const un = new WeakSet;
    var Kn = eN(6466),
      Hn = eN(7041);
    const Fn = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let fn = !1;
    const rn = new WeakSet,
      dn = new WeakMap,
      Ln = new WeakMap,
      Bn = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let jn = 0,
      Tn = !1,
      hn = null,
      Rn = {
        draws: 0,
        faces: 0
      };

    function Xn(NN) {
      const nN = globalThis[NN];
      return null === nN || void 0 === nN ? void 0 : nN.prototype
    }

    function Yn(NN) {
      return NN && "function" === typeof NN[Symbol.iterator] ? [...NN].sort().join(" ") : ""
    }

    function gn(NN, nN) {
      const eN = null !== NN && void 0 !== NN ? NN : {},
        tN = null !== nN && void 0 !== nN ? nN : Object.keys(Object.getPrototypeOf(eN)).concat(Object.keys(eN));
      return [...new Set(tN)].filter((NN => "number" === typeof eN[NN])).map((NN => `${NN} ${String(eN[NN])}`)).join(", ")
    }

    function Jn(NN, nN) {
      var eN;
      const tN = null !== (eN = nN.vertex) && void 0 !== eN ? eN : {};
      if (tN.module && rn.has(tN.module)) {
        var ON;
        const eN = String(null !== (ON = tN.entryPoint) && void 0 !== ON ? ON : "");
        if (eN.startsWith("vs_packed") && dn.set(NN, eN), !Tn) {
          var VN, uN, KN, HN, FN;
          Tn = !0;
          const NN = null !== (VN = nN.depthStencil) && void 0 !== VN ? VN : {},
            tN = null !== (uN = nN.multisample) && void 0 !== uN ? uN : {},
            ON = String(null !== (KN = NN.depthCompare) && void 0 !== KN ? KN : "");
          XN(`WebGPU terrain pipeline ${eN}: depth ${String(null!==(HN=NN.format)&&void 0!==HN?HN:"none")} ${ON}${ON.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(FN=tN.count)&&void 0!==FN?FN:1)}`)
        }
      }
    }

    function wn(NN) {
      (0, kN.j)(NN, "setPipeline", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return Ln.set(this, eN[0]), (0, kN.f)(NN, this, eN)
      }));
      for (const nN of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, kN.j)(NN, nN, (NN => function() {
        const eN = Ln.get(this),
          tN = eN ? dn.get(eN) : void 0;
        for (var ON = arguments.length, VN = new Array(ON), uN = 0; uN < ON; uN++) VN[uN] = arguments[uN];
        return void 0 !== tN && Zn(nN, tN, VN), (0, kN.f)(NN, this, VN)
      }))
    }

    function Zn(NN, nN, eN) {
      var tN;
      (Rn.draws++, "draw" === NN || "drawIndexed" === NN) && (Rn.faces += eN[0] * (null !== (tN = eN[1]) && void 0 !== tN ? tN : 1) / 6);
      if (null !== hn && hn.length < kN.e) {
        const tN = ("draw" === NN ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === NN ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((nN, tN) => {
          const ON = NN.endsWith("Indirect") ? eN[1] : eN[tN];
          return `${nN} ${String(null!==ON&&void 0!==ON?ON:"instances"===nN?1:0)}`
        }));
        hn.push(`  ${nN} ${NN} ${tN.join(" ")}`)
      }
    }

    function bn() {
      if (fn || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      fn = !0, (0, kN.j)(Xn("GPU"), "requestAdapter", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return (0, kN.f)(NN, this, eN).then((NN => {
          var nN;
          NN ? function(NN) {
            var nN;
            const eN = null !== (nN = NN.info) && void 0 !== nN ? nN : {};
            XN(`WebGPU adapter ${["vendor","architecture","device","description"].map((NN=>{var nN;return`${NN} "${String(null!==(nN=eN[NN])&&void 0!==nN?nN:"")}"`})).join(" ")}${NN.isFallbackAdapter?" (fallback)":""}`), XN(`WebGPU adapter features ${Yn(NN.features)}`), XN(`WebGPU adapter limits ${gn(NN.limits,Fn)}`), YN(`WebGPU adapter all limits ${gn(NN.limits,null)}`)
          }(NN) : XN(`WebGPU requestAdapter(${JSON.stringify(null!==(nN=eN[0])&&void 0!==nN?nN:{})}) gave none`);
          return NN
        }))
      })), (0, kN.j)(Xn("GPUAdapter"), "requestDevice", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return (0, kN.f)(NN, this, eN).then((NN => (function(NN) {
          XN(`WebGPU device features ${Yn(NN.features)}`), XN(`WebGPU device limits ${gn(NN.limits,Fn)}`), NN.addEventListener("uncapturederror", (NN => {
            if (Bn.uncaptured < kN.b) {
              var nN, eN, tN;
              Bn.uncaptured++;
              const ON = NN.error;
              XN(`WebGPU uncaptured ${null!==(nN=null===ON||void 0===ON||null===(eN=ON.constructor)||void 0===eN?void 0:eN.name)&&void 0!==nN?nN:"error"}: ${gN(String(null!==(tN=null===ON||void 0===ON?void 0:ON.message)&&void 0!==tN?tN:""),600)}`)
            }
          }));
          const nN = NN.lost;
          null === nN || void 0 === nN || nN.then((NN => {
            var nN;
            XN(`WebGPU device lost (${String(NN.reason)}): ${gN(String(null!==(nN=NN.message)&&void 0!==nN?nN:""),600)}`)
          }))
        }(NN), NN)), (NN => {
          throw XN(`WebGPU requestDevice failed: ${String(NN)}`), NN
        }))
      }));
      const NN = Xn("GPUDevice");
      (0, kN.j)(NN, "createShaderModule", (NN => function() {
        for (var nN, eN, tN = arguments.length, ON = new Array(tN), VN = 0; VN < tN; VN++) ON[VN] = arguments[VN];
        const uN = (0, kN.f)(NN, this, ON);
        return function(NN, nN) {
          const eN = nN.includes("decodeQuad");
          eN && rn.add(NN);
          const tN = NN.getCompilationInfo;
          null === tN || void 0 === tN || tN.call(NN).then((NN => {
            if (0 === NN.messages.length && !eN) return;
            const nN = {};
            for (const eN of NN.messages) {
              var tN;
              nN[String(eN.type)] = (null !== (tN = nN[String(eN.type)]) && void 0 !== tN ? tN : 0) + 1
            }
            const ON = NN.messages.map((NN => `${String(NN.type)} ${String(NN.lineNum)}:${String(NN.linePos)} ${String(NN.message)}`)).join("\n");
            Bn.compile < kN.b && (Bn.compile++, XN(`WebGPU ${eN?"terrain ":""}shader module compiled: ${JSON.stringify(nN)}${ON?` first: ${gN(ON.split("\n")[0],300)}`:""}`)), ON && YN(`WebGPU shader module messages:\n${gN(ON)}`)
          }))
        }(uN, String(null !== (nN = (null !== (eN = ON[0]) && void 0 !== eN ? eN : {}).code) && void 0 !== nN ? nN : "")), uN
      })), (0, kN.j)(NN, "createRenderPipeline", (NN => function() {
        for (var nN, eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        const VN = (0, kN.f)(NN, this, tN);
        return Jn(VN, null !== (nN = tN[0]) && void 0 !== nN ? nN : {}), VN
      })), (0, kN.j)(NN, "createRenderPipelineAsync", (NN => function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return (0, kN.f)(NN, this, eN).then((NN => {
          var nN;
          return Jn(NN, null !== (nN = eN[0]) && void 0 !== nN ? nN : {}), NN
        }), (NN => {
          var nN;
          throw function(NN, nN) {
            var eN, tN, ON;
            if (Bn.rejected >= kN.b) return;
            Bn.rejected++;
            const {
              reason: VN,
              message: uN
            } = null !== nN && void 0 !== nN ? nN : {}, KN = String(null !== (eN = (null !== (tN = NN.vertex) && void 0 !== tN ? tN : {}).entryPoint) && void 0 !== eN ? eN : "");
            XN(`WebGPU pipeline "${String(null!==(ON=NN.label)&&void 0!==ON?ON:"")}" ${KN} rejected (${String(null!==VN&&void 0!==VN?VN:"no reason")}): ${gN(String(null!==uN&&void 0!==uN?uN:nN),600)}`)
          }(null !== (nN = eN[0]) && void 0 !== nN ? nN : {}, NN), NN
        }))
      })), (0, kN.j)(Xn("GPUCanvasContext"), "configure", (NN => function() {
        for (var nN, eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
        const VN = null !== (nN = tN[0]) && void 0 !== nN ? nN : {};
        var uN, KN;
        jn++ < 3 && XN(`WebGPU canvas ${String(VN.format)} ${String(null!==(uN=VN.colorSpace)&&void 0!==uN?uN:"srgb")} alpha ${String(null!==(KN=VN.alphaMode)&&void 0!==KN?KN:"opaque")}`);
        return (0, kN.f)(NN, this, tN)
      })), wn(Xn("GPURenderPassEncoder")), wn(Xn("GPURenderBundleEncoder"))
    }
    const Gn = 1e4,
      sn = 6e4,
      cn = 5e3,
      yn = 3e3,
      Cn = 100;
    let Mn = null,
      Dn = !1,
      pn = {
        ...Kn.d
      },
      vn = !1,
      In = null,
      Sn = 0,
      kn = () => {};
    const Un = new Promise((NN => {
      kn = NN
    }));

    function Qn() {
      var NN;
      Dn || (Dn = !0, pn = Object.assign(window.bloxdRenderDebug ??= {
        ...Kn.d
      }, {
        faceCull: "0" === (0, VN.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (NN = (0, VN.m)("adrenoProbe")) && void 0 !== NN ? NN : ""
      }), XN("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), UN || "undefined" === typeof window || (UN = !0, "undefined" !== typeof WebGL2RenderingContext && Nn(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Nn(WebGLRenderingContext.prototype, !1)), bn(), (0, VN.d)("renderProbe", (() => {
        Wn("console")
      })), En(), setInterval(qn, cn))
    }

    function xn(NN) {
      var nN, eN;
      Qn(), Mn = null !== (nN = null === NN || void 0 === NN ? void 0 : NN.backend) && void 0 !== nN ? nN : null;
      const tN = `, renderer param ${null!==(eN=(0,VN.m)("renderer"))&&void 0!==eN?eN:"none"}, faceCull ${"0"===pn.faceCull?"off (whole parts)":"on"}, adrenoProbe ${pn.adrenoProbe||"none"}`;
      XN(`${(0,Hn.e)(NN)}${null===NN?"":tN}`)
    }

    function an() {
      const NN = performance.now(),
        nN = Pn(Un, Gn, sn).then((nN => Wn(`${Math.round((performance.now()-NN)/1e3)} s after playable${nN?"":", no terrain drawn yet"}`)));
      (0, ON.c)(XN, (async () => {
        await nN, await In
      }))
    }
    async function Pn(NN, nN, eN) {
      const ON = (0, tN.b)(eN).then((() => !1));
      return await (0, tN.b)(nN), Promise.race([NN.then((() => !0)), ON])
    }

    function En() {
      requestAnimationFrame((() => {
        Sn++, En()
      }))
    }

    function mn() {
      var NN, nN, eN;
      if (vn) return;
      (vn = !0, XN(`renderer caps ${null!==(NN=pn.caps)&&void 0!==NN?NN:"(not noted)"}; terrain fetch ${null!==(nN=pn.fetch)&&void 0!==nN?nN:"(not noted)"}`), pn.adrenoProbe) && XN(`adrenoProbe ${pn.adrenoProbe} asked; in force (storage fetch only): ${null!==(eN=pn.probe)&&void 0!==eN?eN:"(not noted)"}`);
      const tN = jN.I.context;
      if (tN) {
        for (const NN of function(NN) {
            var nN;
            const eN = [],
              tN = NN.getExtension("WEBGL_debug_renderer_info"),
              ON = tN ? NN.getParameter(tN.UNMASKED_VENDOR_WEBGL) : "(masked)",
              VN = tN ? NN.getParameter(tN.UNMASKED_RENDERER_WEBGL) : "(masked)";
            eN.push(`GL ${String(NN.getParameter(NN.VERSION))} | ${String(NN.getParameter(NN.SHADING_LANGUAGE_VERSION))} | ${String(NN.getParameter(NN.VENDOR))} / ${String(NN.getParameter(NN.RENDERER))}`), eN.push(`GL unmasked ${ON} / ${VN}`);
            const uN = [
              ["MAX_TEXTURE_SIZE", NN.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", NN.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", NN.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", NN.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", NN.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", NN.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", NN.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in NN && uN.push(["MAX_UNIFORM_BLOCK_SIZE", NN.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", NN.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", NN.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", NN.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), eN.push(`GL limits ${uN.map((nN=>{let[eN,tN]=nN;return`${eN} ${String(NN.getParameter(tN))}`})).join(", ")}`);
            const KN = (nN, eN) => {
              const tN = NN.getShaderPrecisionFormat(nN, NN.HIGH_FLOAT),
                ON = NN.getShaderPrecisionFormat(nN, NN.HIGH_INT);
              return `${eN} highp float ${tN?`${tN.rangeMin}/${tN.rangeMax}/${tN.precision}`:"?"} int ${ON?`${ON.rangeMin}/${ON.rangeMax}/${ON.precision}`:"?"}`
            };
            eN.push(`GL precision ${KN(NN.VERTEX_SHADER,"VS")}, ${KN(NN.FRAGMENT_SHADER,"FS")}`);
            const HN = NN.getContextAttributes();
            return eN.push(`GL context ${JSON.stringify(HN)} drawingBuffer ${NN.drawingBufferWidth}x${NN.drawingBufferHeight}${"drawingBufferFormat"in NN?` format 0x${Number(NN.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in NN?` ${String(NN.drawingBufferColorSpace)}`:""}`), eN.push(`GL extensions ${(null!==(nN=NN.getSupportedExtensions())&&void 0!==nN?nN:[]).join(" ")}`), eN
          }(tN)) XN(NN);
        ! function() {
          if (!jN.I.context) return;
          let NN = 0,
            nN = 0;
          for (const [eN, tN] of jN.N) !tN.gl.isContextLost() && tN.gl.isProgram(eN) && (nN++, tn(tN.gl, eN, tN), null !== tN.terrain && NN++);
          XN(`programs: ${nN} live of ${jN.N.length} linked, ${NN} packed terrain; CPU page copies ${Math.round(jN.I.shadowBytes/1048576)} MiB (${jN.I.uncopied} over budget)`)
        }()
      }
    }

    function Wn(NN) {
      return In ??= async function(NN) {
        mn(), "webgpu" === Mn ? (zn(), "1" === pn.slotCheck && XN("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), pn.slotCheck = "1", await
          function(NN) {
            if (null !== hn) return Promise.resolve();
            const nN = [];
            return hn = nN, new Promise((eN => {
              setTimeout((() => {
                hn = null, XN(`WebGPU draw ranges (${NN}): ${nN.length} terrain draws recorded in a second (first ${kN.e}; bundles replay without new ones)`);
                for (const NN of nN) XN(NN);
                eN()
              }), 1e3)
            }))
          }(NN), await async function() {
            if (await (0, Kn.h)(pn, "slotCheck", ["1"], yn, Cn), "1" === pn.slotCheck) return void XN(`slot check: no answer in ${yn} ms (only the storage fetch has one; a later answer logs on its own)`);
            zn()
          }()) : await SN(NN);
        XN(`check (${NN}) done: bloxdDebug.save() downloads it all`)
      }(NN).catch((nN => {
        XN(`check (${NN}) failed: ${String(nN)}`)
      })).finally((() => {
        In = null
      })), In
    }

    function zn() {
      void 0 !== pn.slotCheck && "1" !== pn.slotCheck && (XN(pn.slotCheck), delete pn.slotCheck)
    }

    function qn() {
      const NN = NN => Sn ? (NN / Sn).toFixed(1) : "0",
        nN = function() {
          const NN = Rn;
          return Rn = {
            draws: 0,
            faces: 0
          }, NN
        }(),
        eN = function() {
          const NN = PN;
          return PN = {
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
          }, NN
        }(),
        tN = function() {
          const NN = EN;
          return EN = {
            buffer: 0,
            texture: 0
          }, NN
        }();
      zn(), ("webgpu" === Mn ? nN.draws : eN.inst.draws + eN.tex.draws) > 0 && kn();
      const ON = "webgpu" === Mn ? [`terrain ${NN(nN.draws)} draws ${NN(nN.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((NN => eN[NN].draws > 0)).map((nN => `${nN} ${NN(eN[nN].draws)} draws ${NN(eN[nN].faces)} faces a frame`));
      XN(`${Sn} frames: ${ON.join(", ")||"no draws"}; uploaded ${Math.round(tN.buffer/1024)} KiB to buffers, ${Math.round(tN.texture/1024)} KiB to data textures`), Sn = 0
    }
  },
  7014: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => BN,
      F: () => YN,
      I: () => gN,
      J: () => wN,
      N: () => RN,
      R: () => VN,
      U: () => hN,
      V: () => XN,
      e: () => HN,
      f: () => FN,
      g: () => fN,
      h: () => tN,
      k: () => jN,
      m: () => KN,
      q: () => rN,
      r: () => dN,
      t: () => ON,
      u: () => LN,
      v: () => TN,
      z: () => uN
    });
    const tN = {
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
      ON = "_vs2fs_location0";

    function VN(NN) {
      return NN.replace(`\nvec3 ${ON} = vec3(0);\n`, `\nout vec3 ${ON};\n`)
    }
    const uN = 0,
      KN = 4,
      HN = 6,
      FN = [0, 1, 2, 0, 2, 3],
      fN = 2048,
      rN = 4,
      dN = 256,
      LN = 64,
      BN = 268435456,
      jN = 65536,
      TN = /^#version [^\n]*\/\/ program (\S+)$/m;

    function hN(NN) {
      return null === NN.name ? `#${NN.id}` : `#${NN.id} ${NN.name}`
    }
    const RN = [],
      XN = new WeakMap,
      YN = new WeakMap,
      gN = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let JN = 1;
    const iN = new WeakMap;

    function wN(NN) {
      if (null === NN) return 0;
      let nN = iN.get(NN);
      return void 0 === nN && (nN = JN++, iN.set(NN, nN)), nN
    }
  },
  7021: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      e: () => VN,
      f: () => uN,
      j: () => KN
    });
    var tN = eN(7024);
    const ON = 20,
      VN = 24,
      uN = Reflect.apply;

    function KN(NN, nN, eN) {
      if (!NN) return;
      const ON = NN[nN];
      if ("function" === typeof ON) {
        const VN = eN(ON);
        NN[nN] = VN, (0, tN.x)(VN, ON)
      }
    }
  },
  7041: (NN, nN, eN) => {
    function tN(NN) {
      if (null === NN) return "backend: none picked (no renderer build)";
      const nN = NN.adapter ? `${NN.adapter.vendor}/${NN.adapter.architecture}` : "none";
      return `backend ${NN.backend}: reason ${NN.reason}, source ${NN.source}, adapter ${nN}`
    }
    eN.d(nN, {
      e: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);