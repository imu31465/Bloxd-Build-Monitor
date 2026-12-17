export const id = 69;
export const ids = [69];
export const modules = {
  7754: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => qU
    });
    var nU = eU(15),
      FU = eU(22),
      OU = eU(1666),
      pU = eU(1731);
    const KU = 3e4,
      TU = 1e3;

    function wU() {
      return "visible" === document.visibilityState && "inGame" === nU.e.get("gameState") && (0, OU.C)()
    }

    function qU(UU, jU) {
      (0, pU.n)() || function(UU, jU, eU) {
        let nU = 0;
        const FU = setInterval((() => {
          jU() && (nU += TU, nU >= UU && (clearInterval(FU), eU()))
        }), TU)
      }(KU, wU, (() => {
        jU().then((() => {
          UU(`saved for the player after ${KU/1e3} s of play`), (0, pU.z)(), FU.m.Au("chat", {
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
  7750: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      installRenderDebug: () => ij,
      renderDebugPlayable: () => Qj,
      startRenderDebug: () => gj,
      waitForDraw: () => Cj
    });
    var nU = eU(2566),
      FU = eU(7754),
      OU = eU(1731);
    const pU = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function KU(UU) {
      return 7 & UU
    }

    function TU(UU) {
      return UU >>> 11 & 1
    }

    function wU(UU) {
      return [1 + (UU >>> 18 & 63), 1 + (UU >>> 24 & 63)]
    }

    function qU(UU, jU) {
      const [eU, , nU] = UU, FU = KU(nU), OU = function(UU, jU, eU) {
        return jU + (1 === (22 >>> UU & 1) ? 4 - eU : eU) & 3
      }(FU, TU(nU), jU), pU = FU >>> 1, [qU, uU] = wU(eU), AU = 1 === OU || 2 === OU ? qU : 0, lU = OU >= 2 ? uU : 0, JU = [63 & eU, eU >>> 6 & 63, eU >>> 12 & 63];
      return JU[2 === pU ? 0 : 2] += AU, JU[1 === pU ? 0 : 1] += lU, JU[1] += function(UU, jU, eU) {
        if (UU >>> 21 & 1) return 0;
        const nU = jU >>> 1 !== 1;
        return (nU ? eU >= 2 : 2 === jU) ? -(UU >>> 12 & 15) / 16 : nU ? (UU >>> 24 & 15) / 16 : 0
      }(nU, FU, OU), JU
    }

    function uU(UU) {
      const jU = Math.max(...wU(UU[0]));
      return 1 === jU ? "1" : jU <= 4 ? "2-4" : jU <= 16 ? "5-16" : "17-64"
    }
    const AU = 16;

    function lU(UU) {
      let jU = 2166136261;
      for (let eU = 0; eU < UU.length; eU++) jU = Math.imul(jU ^ UU[eU], 16777619);
      return jU >>> 0
    }

    function JU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const nU = Math.max(0, jU - eU),
        FU = Math.min(UU.length, jU + eU),
        OU = [];
      for (let pU = nU; pU < FU; pU++) {
        const eU = UU[pU].toString(16).padStart(2, "0");
        OU.push(pU === jU ? `[${eU}]` : eU)
      }
      return OU.join(" ")
    }
    var WU = eU(7756);
    class aU {
      constructor(UU, jU) {
        this.print = UU, this.now = jU, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Wu = [], this.dropped = 0
      }
      line(UU) {
        const jU = this.now();
        if (jU - this.second >= 1e3 && (this.second = jU, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(UU);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${UU} (the last line here: the rest go to bloxdDebug.save())` : UU)
      }
      keep(UU) {
        this.sections++, this.store(UU)
      }
      store(UU) {
        this.Wu.push(`${new Date(Date.now()).toISOString()} ${UU}`), this.Wu.length > 2e4 && (this.Wu.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Wu].join("\n")
      }
    }
    let zU = null;

    function fU() {
      if (null === zU) {
        const UU = new aU((UU => {
          (0, OU.h)("render", UU)
        }), (() => performance.now()));
        (0, OU.g)("render", (() => UU.dump())), zU = UU
      }
      return zU
    }

    function tU(UU) {
      fU().line(UU)
    }

    function HU(UU) {
      fU().keep(UU)
    }

    function DU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return UU.length <= jU ? UU : `${UU.slice(0,jU)}... (${UU.length-jU} more characters)`
    }

    function RU(UU, jU, eU, nU, FU, OU) {
      const pU = WU.O.pendingCheck;
      if (null === pU) return;
      const KU = "undefined" !== typeof WebGL2RenderingContext && UU instanceof WebGL2RenderingContext,
        TU = {
          gl: UU,
          program: eU,
          call: nU,
          pA: FU,
          instances: OU,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (pU.draws.push(TU), KU) try {
        const nU = function(UU) {
          const jU = [],
            eU = new Map,
            nU = Math.min(16, UU.getParameter(WU.g.MAX_VERTEX_ATTRIBS));
          for (let FU = 0; FU < nU; FU++) {
            if (!UU.getVertexAttrib(FU, WU.g.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const nU = UU.getVertexAttrib(FU, WU.g.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              OU = UU.getVertexAttribOffset(FU, WU.g.VERTEX_ATTRIB_ARRAY_POINTER),
              pU = UU.getVertexAttrib(FU, WU.g.VERTEX_ATTRIB_ARRAY_STRIDE),
              KU = UU.getVertexAttrib(FU, WU.g.VERTEX_ATTRIB_ARRAY_SIZE),
              TU = UU.getVertexAttrib(FU, WU.g.VERTEX_ATTRIB_ARRAY_TYPE),
              wU = "VERTEX_ATTRIB_ARRAY_INTEGER" in UU && UU.getVertexAttrib(FU, WU.g.VERTEX_ATTRIB_ARRAY_INTEGER),
              qU = "VERTEX_ATTRIB_ARRAY_DIVISOR" in UU ? UU.getVertexAttrib(FU, WU.g.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            eU.set(FU, {
              buffer: nU,
              offset: OU,
              stride: pU
            }), jU.push(`@${FU} buf#${(0,WU.P)(nU)} +${OU} stride ${pU} ${KU}x0x${TU.toString(16)}${wU?" int":""} div ${qU}`)
          }
          return {
            lines: jU,
            byLocation: eU
          }
        }(UU);
        if (TU.attributes = nU.lines, "inst" === eU.terrain) {
          const {
            group: FU,
            chunk: KU
          } = function(UU, jU, eU) {
            const nU = jU.get(WU.c),
              FU = UU.getVertexAttrib(WU.c, WU.g.CURRENT_VERTEX_ATTRIB),
              OU = nU ? `+${nU.offset}` : FU ? Array.from(FU).slice(0, 3).join(",") : "?";
            let pU = eU.groups.get(OU);
            return void 0 === pU && (pU = eU.groups.size, eU.groups.set(OU, pU)), {
              group: pU,
              chunk: OU
            }
          }(UU, nU.byLocation, pU);
          TU.group = FU, TU.chunk = KU;
          for (const UU of [WU.C, WU.l]) {
            var wU;
            const jU = null === (wU = nU.byLocation.get(UU)) || void 0 === wU ? void 0 : wU.buffer;
            jU && TU.pages.push({
              kind: "buf",
              buffer: jU
            })
          }! function(UU, jU, eU, nU, FU, OU, pU) {
            const KU = nU.get(WU.C),
              TU = pU.parts.get(OU);
            if (void 0 === TU && pU.parts.size >= WU.n) return;
            const wU = Math.min(FU, WU.y, WU.r - (null !== TU && void 0 !== TU ? TU : 0));
            if (null === KU || void 0 === KU || !KU.buffer || wU <= 0) return;
            const qU = LU(UU, jU, eU);
            if (!qU) return;
            const uU = KU.stride || 12,
              AU = oU(UU, KU.buffer, KU.offset, (wU - 1) * uU + 12),
              lU = new DataView(AU.buffer),
              JU = function(UU, jU) {
                const eU = function(UU) {
                    const jU = ZU.get(UU);
                    if (void 0 !== jU && (null === jU || UU.isProgram(jU))) return jU;
                    WU.O.inProbe = !0;
                    let eU = null;
                    try {
                      eU = SU(UU, EU, BU, "fed", "the record feed")
                    } finally {
                      WU.O.inProbe = !1
                    }
                    return ZU.set(UU, eU), eU
                  }(UU),
                  nU = eU ? XU(UU, eU, jU, (() => {
                    UU.drawArraysInstanced(WU.g.POINTS, 0, 1, jU)
                  }), "decode probe input (the record feed)") : null;
                return nU ? new Uint32Array(nU.buffer) : null
              }(UU, wU);
            JU || pU.fed.failed++;
            const aU = XU(UU, qU, 4 * wU, (() => {
              UU.drawArraysInstanced(WU.g.POINTS, 0, 4, wU)
            }));
            if (!aU) return;
            pU.parts.set(OU, (null !== TU && void 0 !== TU ? TU : 0) + wU);
            for (let WU = 0; WU < wU; WU++) {
              const UU = WU * uU,
                jU = [lU.getUint32(UU, !0), lU.getUint32(UU + 4, !0), lU.getUint32(UU + 8, !0)],
                eU = JU ? [JU[3 * WU], JU[3 * WU + 1], JU[3 * WU + 2]] : jU;
              JU && (pU.fed.records++, eU.some(((UU, eU) => UU !== jU[eU])) && (pU.fed.differing++, pU.fed.first.length < 8 && pU.fed.first.push(`part ${OU} instance ${WU}: fed ${eU.map(hU).join(" ")} buffer ${jU.map(hU).join(" ")}`)));
              for (let nU = 0; nU < 4; nU++) {
                const UU = 3 * (4 * WU + nU);
                pU.vertices.push({
                  record: eU,
                  slot: nU,
                  group: OU,
                  gpu: [aU[UU], aU[UU + 1], aU[UU + 2]]
                })
              }
            }
          }(UU, jU, eU, nU.byLocation, OU, FU, pU)
        } else {
          const nU = rU(UU, jU, 16),
            OU = rU(UU, jU, 8);
          for (const UU of [nU, OU]) UU && TU.pages.push({
            kind: "tex",
            texture: UU
          });
          nU && function(UU, jU, eU, nU, FU, OU) {
            if (OU.parts.size >= WU.n) return;
            const pU = LU(UU, jU, eU);
            if (!pU) return;
            let KU = 6 * WU.r;
            const TU = [];
            for (const [lU, JU] of FU) {
              const UU = Math.min(JU, KU, Math.max(6, 6 * Math.floor(WU.r / FU.length)));
              UU > 0 && (TU.push([lU, UU]), KU -= UU)
            }
            const wU = TU.reduce(((UU, jU) => {
                let [, eU] = jU;
                return UU + eU
              }), 0),
              qU = XU(UU, pU, wU, (() => {
                for (const [jU, eU] of TU) UU.drawArrays(WU.g.POINTS, jU, eU)
              }));
            if (!qU) return;
            let uU = 0;
            for (const [lU, JU] of TU) {
              const jU = Math.floor(lU / 6),
                eU = Math.floor((lU + JU - 1) / 6) - jU + 1,
                FU = YU(UU, nU, WU.e, jU, eU);
              for (let UU = lU; UU < lU + JU; UU++, uU++) {
                var AU;
                const eU = 4 * (Math.floor(UU / 6) - jU),
                  nU = [FU[eU], FU[eU + 1], FU[eU + 2]];
                OU.parts.set(FU[eU + 3], (null !== (AU = OU.parts.get(FU[eU + 3])) && void 0 !== AU ? AU : 0) + (UU % 6 === 0 ? 1 : 0)), OU.vertices.push({
                  record: nU,
                  slot: WU.d[UU % 6],
                  group: FU[eU + 3],
                  gpu: [qU[3 * uU], qU[3 * uU + 1], qU[3 * uU + 2]]
                })
              }
            }
          }(UU, jU, eU, nU, FU, pU)
        }
      } catch (qU) {
        tU(`decode probe failed on program ${(0,WU.U)(eU)}: ${String(qU)}`)
      }
    }

    function LU(UU, jU, eU) {
      if (void 0 !== eU.probe) return eU.probe && cU(UU, jU, eU.probe), eU.probe;
      eU.probe = null, WU.O.inProbe = !0;
      try {
        eU.probe = function(UU, jU) {
          return SU(UU, (0, WU.T)(jU.vertex), jU.fragment, WU.v, `program ${(0,WU.U)(jU)}'s twin`)
        }(UU, eU)
      } finally {
        WU.O.inProbe = !1
      }
      return eU.probe && cU(UU, jU, eU.probe), eU.probe
    }

    function SU(UU, jU, eU, nU, FU) {
      const OU = [UU.createShader(WU.g.VERTEX_SHADER), UU.createShader(WU.g.FRAGMENT_SHADER)],
        pU = UU.createProgram();
      if (!pU || !OU[0] || !OU[1]) return null;
      UU.shaderSource(OU[0], jU), UU.shaderSource(OU[1], eU);
      for (const TU of OU) UU.compileShader(TU), UU.attachShader(pU, TU);
      UU.transformFeedbackVaryings(pU, [nU], WU.g.INTERLEAVED_ATTRIBS), UU.linkProgram(pU);
      for (const TU of OU) UU.deleteShader(TU);
      var KU;
      return UU.getProgramParameter(pU, WU.g.LINK_STATUS) ? pU : (tU(`decode probe: ${FU} failed to link: ${DU(null!==(KU=UU.getProgramInfoLog(pU))&&void 0!==KU?KU:"",300)}`), UU.deleteProgram(pU), null)
    }

    function cU(UU, jU, eU) {
      const nU = UU.getProgramParameter(jU, WU.g.ACTIVE_UNIFORM_BLOCKS);
      for (let KU = 0; KU < nU; KU++) {
        const nU = UU.getActiveUniformBlockName(jU, KU),
          FU = null === nU ? WU.g.INVALID_INDEX : UU.getUniformBlockIndex(eU, nU);
        FU !== WU.g.INVALID_INDEX && UU.uniformBlockBinding(eU, FU, UU.getActiveUniformBlockParameter(jU, KU, WU.g.UNIFORM_BLOCK_BINDING))
      }
      const FU = UU.getParameter(WU.g.CURRENT_PROGRAM);
      UU.useProgram(eU);
      const OU = UU.getProgramParameter(jU, WU.g.ACTIVE_UNIFORMS),
        pU = UU.getActiveUniforms(jU, [...Array(OU).keys()], WU.g.UNIFORM_BLOCK_INDEX);
      for (let KU = 0; KU < OU; KU++) {
        const nU = UU.getActiveUniform(jU, KU);
        if (!nU || -1 !== pU[KU]) continue;
        const FU = nU.name.replace(/\[0\]$/, "");
        for (let OU = 0; OU < nU.size; OU++) {
          const pU = nU.size > 1 ? `${FU}[${OU}]` : nU.name,
            KU = UU.getUniformLocation(jU, pU),
            TU = UU.getUniformLocation(eU, pU);
          KU && TU && NU(UU, TU, nU.type, UU.getUniform(jU, KU))
        }
      }
      UU.useProgram(FU)
    }

    function NU(UU, jU, eU, nU) {
      const FU = ArrayBuffer.isView(nU) ? Array.from(nU) : [Number(nU)];
      switch (eU) {
        case WU.g.FLOAT:
          return void UU.uniform1f(jU, FU[0]);
        case WU.g.FLOAT_VEC2:
          return void UU.uniform2fv(jU, FU);
        case WU.g.FLOAT_VEC3:
          return void UU.uniform3fv(jU, FU);
        case WU.g.FLOAT_VEC4:
          return void UU.uniform4fv(jU, FU);
        case WU.g.FLOAT_MAT3:
          return void UU.uniformMatrix3fv(jU, !1, FU);
        case WU.g.FLOAT_MAT4:
          return void UU.uniformMatrix4fv(jU, !1, FU);
        case WU.g.UNSIGNED_INT:
          return void UU.uniform1ui(jU, FU[0]);
        case WU.g.UNSIGNED_INT_VEC2:
          return void UU.uniform2uiv(jU, FU);
        case WU.g.UNSIGNED_INT_VEC3:
          return void UU.uniform3uiv(jU, FU);
        case WU.g.UNSIGNED_INT_VEC4:
          return void UU.uniform4uiv(jU, FU);
        case WU.g.INT_VEC2:
          return void UU.uniform2iv(jU, FU);
        case WU.g.INT_VEC3:
          return void UU.uniform3iv(jU, FU);
        case WU.g.INT_VEC4:
          return void UU.uniform4iv(jU, FU);
        default:
          UU.uniform1i(jU, FU[0])
      }
    }

    function XU(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const OU = UU.getParameter(WU.g.CURRENT_PROGRAM),
        pU = UU.getParameter(WU.g.TRANSFORM_FEEDBACK_BINDING),
        KU = UU.getParameter(WU.g.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        TU = UU.getParameter(WU.g.COPY_READ_BUFFER_BINDING),
        wU = UU.isEnabled(WU.g.RASTERIZER_DISCARD),
        qU = UU.createTransformFeedback(),
        uU = UU.createBuffer();
      WU.O.inProbe = !0;
      try {
        const OU = UU.getError();
        OU !== WU.g.NO_ERROR && tU(`GL error 0x${OU.toString(16)} pending before the decode probe (the renderer's)`), UU.useProgram(jU), UU.bindTransformFeedback(WU.g.TRANSFORM_FEEDBACK, qU), UU.bindBuffer(WU.g.TRANSFORM_FEEDBACK_BUFFER, uU), UU.bufferData(WU.g.TRANSFORM_FEEDBACK_BUFFER, 12 * eU, WU.g.STREAM_READ), UU.bindBufferBase(WU.g.TRANSFORM_FEEDBACK_BUFFER, 0, uU), UU.enable(WU.g.RASTERIZER_DISCARD), UU.beginTransformFeedback(WU.g.POINTS), nU(), UU.endTransformFeedback(), UU.bindBufferBase(WU.g.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const pU = UU.getError();
        if (pU !== WU.g.NO_ERROR) return tU(`${FU}: GL error 0x${pU.toString(16)} on the feedback draw`), null;
        const KU = new Float32Array(3 * eU);
        return UU.bindBuffer(WU.g.COPY_READ_BUFFER, uU), UU.getBufferSubData(WU.g.COPY_READ_BUFFER, 0, KU), KU
      } finally {
        wU || UU.disable(WU.g.RASTERIZER_DISCARD), UU.bindTransformFeedback(WU.g.TRANSFORM_FEEDBACK, pU), UU.bindBuffer(WU.g.TRANSFORM_FEEDBACK_BUFFER, KU), UU.bindBuffer(WU.g.COPY_READ_BUFFER, TU), UU.deleteTransformFeedback(qU), UU.deleteBuffer(uU), UU.useProgram(OU), WU.O.inProbe = !1
      }
    }

    function oU(UU, jU, eU, nU) {
      const FU = UU.getParameter(WU.g.COPY_READ_BUFFER_BINDING),
        OU = new Uint8Array(nU);
      return UU.bindBuffer(WU.g.COPY_READ_BUFFER, jU), UU.getBufferSubData(WU.g.COPY_READ_BUFFER, eU, OU), UU.bindBuffer(WU.g.COPY_READ_BUFFER, FU), OU
    }
    const EU = `#version 300 es\nlayout(location = ${WU.C}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      BU = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      ZU = new WeakMap;

    function rU(UU, jU, eU) {
      const nU = UU.getProgramParameter(jU, WU.g.ACTIVE_UNIFORMS),
        FU = UU.getParameter(WU.g.ACTIVE_TEXTURE);
      try {
        for (let FU = 0; FU < nU; FU++) {
          const nU = UU.getActiveUniform(jU, FU);
          if ((null === nU || void 0 === nU ? void 0 : nU.type) !== WU.g.UNSIGNED_INT_SAMPLER_2D) continue;
          const OU = UU.getUniformLocation(jU, nU.name),
            pU = OU ? UU.getUniform(jU, OU) : -1;
          if (pU < 0) continue;
          UU.activeTexture(WU.g.TEXTURE0 + pU);
          const KU = UU.getParameter(WU.g.TEXTURE_BINDING_2D);
          if (KU && WU.K.get(KU) === eU) return KU
        }
        return null
      } finally {
        UU.activeTexture(FU)
      }
    }

    function YU(UU, jU, eU, nU, FU) {
      const OU = new Uint32Array(4 * FU),
        pU = UU.getParameter(WU.g.READ_FRAMEBUFFER_BINDING),
        KU = UU.createFramebuffer();
      UU.bindFramebuffer(WU.g.READ_FRAMEBUFFER, KU), UU.framebufferTexture2D(WU.g.READ_FRAMEBUFFER, WU.g.COLOR_ATTACHMENT0, WU.g.TEXTURE_2D, jU, 0);
      try {
        let jU = 0;
        for (; jU < FU;) {
          const pU = nU + jU,
            KU = pU % eU,
            TU = Math.min(FU - jU, eU - KU);
          UU.readPixels(KU, Math.floor(pU / eU), TU, 1, WU.g.RGBA_INTEGER, WU.g.UNSIGNED_INT, OU.subarray(4 * jU, 4 * (jU + TU))), jU += TU
        }
      } finally {
        UU.bindFramebuffer(WU.g.READ_FRAMEBUFFER, pU), UU.deleteFramebuffer(KU)
      }
      return OU
    }

    function IU(UU, jU, eU) {
      let nU = 0,
        FU = 0;
      for (let TU = 0; TU < jU.bytes.length; TU += WU.i) {
        nU++;
        const UU = Math.min(TU + WU.i, jU.bytes.length);
        lU(jU.bytes.subarray(TU, UU)) !== lU(eU.subarray(TU, UU)) && FU++
      }
      const OU = `${UU} ${jU.bytes.length} B cpu ${lU(jU.bytes).toString(16)} gpu ${lU(eU).toString(16)}, ${FU}/${nU} blocks differ${jU.missed?`, ${jU.missed} GPU-side writes uncopied`:""}`;
      if (0 === FU) return OU;
      const {
        count: pU,
        offsets: KU
      } = function(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const nU = Math.min(UU.length, jU.length);
        let FU = Math.abs(UU.length - jU.length);
        const OU = [];
        for (let pU = 0; pU < nU; pU++) UU[pU] !== jU[pU] && (FU++, OU.length < eU && OU.push(pU));
        return {
          count: FU,
          offsets: OU
        }
      }(jU.bytes, eU);
      return HU([`${OU}: ${pU} bytes differ`, ...KU.map((UU => `  +${UU}: cpu ${JU(jU.bytes,UU)} | gpu ${JU(eU,UU)}`))].join("\n")), `${OU}: ${pU} bytes differ, first at ${KU.join(", ")} (context in the saved file)`
    }

    function GU(UU) {
      if (0 === UU.vertices.length) return void tU(`decode probe (${UU.reason}): no terrain draw probed (${UU.draws.length} seen)`);
      const jU = function(UU) {
          const jU = new Map;
          for (const nU of UU) {
            const UU = jU.get(nU.group);
            UU ? UU.push(nU) : jU.set(nU.group, [nU])
          }
          const eU = {
            vertices: UU.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [nU, FU] of jU) {
            const UU = new Map,
              jU = FU.map((jU => {
                const eU = qU(jU.record, jU.slot),
                  nU = [jU.gpu[0] - eU[0], jU.gpu[1] - eU[1], jU.gpu[2] - eU[2]],
                  FU = nU.map((UU => Math.round(64 * UU))).join(","),
                  OU = UU.get(FU);
                return OU ? OU.count++ : UU.set(FU, {
                  count: 1,
                  offset: nU
                }), eU
              }));
            let OU = [0, 0, 0],
              pU = 0;
            for (const eU of UU.values()) eU.count > pU && (pU = eU.count, OU = eU.offset);
            eU.translations.set(nU, OU), FU.forEach(((UU, nU) => {
              var FU;
              const pU = [jU[nU][0] + OU[0], jU[nU][1] + OU[1], jU[nU][2] + OU[2]];
              if (pU.every(((jU, eU) => {
                  return nU = UU.gpu[eU], FU = jU, Math.abs(nU - FU) <= Math.max(.001, 1e-6 * Math.abs(FU));
                  var nU, FU
                }))) return;
              eU.mismatches++, eU.byDirection[KU(UU.record[2])]++, eU.byDiagonal[TU(UU.record[2])]++;
              const wU = uU(UU.record);
              eU.byBand[wU] = (null !== (FU = eU.byBand[wU]) && void 0 !== FU ? FU : 0) + 1, eU.first.length < AU && eU.first.push({
                ...UU,
                expected: pU
              })
            }))
          }
          return eU
        }(UU.vertices),
        eU = jU.byDirection.map(((UU, jU) => UU ? `${pU[jU]} ${UU}` : "")).filter(Boolean).join(" "),
        nU = Object.entries(jU.byBand).map((UU => {
          let [jU, eU] = UU;
          return `${jU}: ${eU}`
        })).join(" ");
      if (tU(`decode probe (${UU.reason}): ${jU.mismatches}/${jU.vertices} vertices differ from the CPU decode over ${UU.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (jU.mismatches ? ` by direction [${eU}] diagonal [0: ${jU.byDiagonal[0]} 1: ${jU.byDiagonal[1]}] extent [${nU}]` : "")), UU.fed.records > 0 || UU.fed.failed > 0) {
        tU(`decode probe input: ${UU.fed.differing}/${UU.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (UU.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (UU.fed.failed ? `; the feed failed on ${UU.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const jU of UU.fed.first) tU(`  ${jU}`)
      }
      for (const FU of jU.first) {
        const [UU, jU, eU] = FU.record;
        tU(`  mismatch part ${FU.group} r0 ${UU.toString(16)} r1 ${jU.toString(16)} r2 ${eU.toString(16)} slot ${FU.slot} (${pU[KU(eU)]}): expected ${FU.expected.map(VU).join(",")} gpu ${FU.gpu.map(VU).join(",")}`)
      }
      HU(`decode probe translations: ${[...jU.translations].map((UU=>{let[jU,eU]=UU;return`${jU}: ${eU.map(VU).join(",")}`})).join("; ")}`)
    }

    function hU(UU) {
      return UU.toString(16)
    }

    function VU(UU) {
      return Number.isInteger(UU) ? String(UU) : UU.toFixed(3)
    }

    function yU(UU) {
      return null !== WU.O.pendingCheck ? Promise.resolve() : new Promise((jU => {
        let eU = !1;
        const nU = {
          reason: UU,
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
        WU.O.pendingCheck = nU;
        const FU = () => {
            WU.O.pendingCheck = null;
            try {
              ! function(UU) {
                tU(`draw ranges (${UU.reason}): ${UU.terrainDraws} terrain draws in the frame, the first ${UU.draws.length} here`);
                for (const jU of UU.draws) {
                  const UU = jU.pA.slice(0, 8).map((UU => {
                      let [jU, eU] = UU;
                      return `${jU}+${eU}`
                    })).join(" "),
                    eU = jU.pA.length > 8 ? ` (+${jU.pA.length-8} ranges)` : "";
                  tU(`  ${(0,WU.U)(jU.program)} ${jU.program.terrain} ${jU.call} ${UU}${eU} x${jU.instances}${jU.group>=0?` part ${jU.group} chunk ${jU.chunk}`:""} | ${jU.attributes.join(" | ")}`)
                }
              }(nU), GU(nU);
              nU.draws.some((UU => "undefined" !== typeof WebGL2RenderingContext && UU.gl instanceof WebGL2RenderingContext)) || 0 === nU.draws.length ? function(UU) {
                const jU = [],
                  eU = new Map;
                for (const nU of UU)
                  if ("undefined" !== typeof WebGL2RenderingContext && nU.gl instanceof WebGL2RenderingContext)
                    for (const UU of nU.pages) eU.set("buf" === UU.kind ? UU.buffer : UU.texture, {
                      page: UU,
                      gl: nU.gl
                    });
                for (const [nU, {
                    page: FU,
                    gl: OU
                  }] of eU) {
                  const UU = WU.V.get(nU);
                  if (!UU) {
                    jU.push(`${FU.kind}#${(0,WU.P)(nU)}: no CPU copy (${WU.O.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === FU.kind) {
                    jU.push(IU(`buf#${UU.id}`, UU, oU(OU, FU.buffer, 0, UU.bytes.length)));
                    continue
                  }
                  const eU = YU(OU, FU.texture, UU.width, 0, UU.width * UU.height),
                    pU = 16 === UU.texelBytes ? new Uint8Array(eU.buffer) : new Uint8Array(new Uint16Array(eU).buffer);
                  jU.push(IU(`tex#${UU.id} (${16===UU.texelBytes?"records":"light"})`, UU, pU))
                }
                for (const nU of jU) tU(`page readback ${nU}`)
              }(nU.draws) : tU("page readback: none on WebGL1 (no buffer readback)")
            } catch (UU) {
              tU(`check failed: ${String(UU)}`)
            }
            jU()
          },
          OU = () => {
            if (nU.draws.length > 0 && !eU) return eU = !0, void setTimeout(FU, 0);
            eU || requestAnimationFrame(OU)
          };
        requestAnimationFrame(OU), setTimeout((() => {
          eU || (eU = !0, FU())
        }), 5e3)
      }))
    }
    var iU = eU(7762);
    let gU = !1;
    const QU = new WeakMap,
      CU = new WeakMap,
      mU = new WeakMap,
      kU = {
        gl: 0,
        lost: 0
      };
    let sU = {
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
      bU = {
        buffer: 0,
        texture: 0
      },
      MU = 0;

    function xU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (UU instanceof ArrayBuffer) return new Uint8Array(UU, jU, eU || void 0);
      if (!ArrayBuffer.isView(UU)) return null;
      const nU = "BYTES_PER_ELEMENT" in UU ? UU.BYTES_PER_ELEMENT : 1,
        FU = UU.byteOffset + jU * nU,
        OU = eU ? eU * nU : UU.byteLength - jU * nU;
      return new Uint8Array(UU.buffer, FU, Math.max(0, OU))
    }

    function vU(UU, jU) {
      const eU = function(UU) {
        switch (UU) {
          case WU.g.ARRAY_BUFFER:
            return WU.g.ARRAY_BUFFER_BINDING;
          case WU.g.ELEMENT_ARRAY_BUFFER:
            return WU.g.ELEMENT_ARRAY_BUFFER_BINDING;
          case WU.g.COPY_READ_BUFFER:
            return WU.g.COPY_READ_BUFFER_BINDING;
          case WU.g.COPY_WRITE_BUFFER:
            return WU.g.COPY_WRITE_BUFFER_BINDING;
          case WU.g.UNIFORM_BUFFER:
            return WU.g.UNIFORM_BUFFER_BINDING;
          case WU.g.PIXEL_UNPACK_BUFFER:
            return WU.g.PIXEL_UNPACK_BUFFER_BINDING;
          case WU.g.TRANSFORM_FEEDBACK_BUFFER:
            return WU.g.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(jU);
      return eU ? UU.getParameter(eU) : null
    }

    function PU(UU) {
      const jU = WU.V.get(UU);
      jU && (WU.O.shadowBytes -= jU.bytes.length, WU.V.delete(UU))
    }

    function dU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      PU(UU), WU.O.shadowBytes + jU > WU.G ? WU.O.uncopied++ : (WU.O.shadowBytes += jU, WU.V.set(UU, {
        id: (0, WU.P)(UU),
        bytes: new Uint8Array(jU),
        width: eU,
        height: nU,
        texelBytes: FU,
        missed: 0
      }))
    }

    function Uj(UU, jU) {
      for (const eU of ["deleteBuffer", "deleteTexture"])(0, iU.n)(UU, eU, (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return eU[0] && PU(eU[0]), (0, iU.k)(UU, this, eU)
      }));
      (0, iU.n)(UU, "shaderSource", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return eU[0] && "string" === typeof eU[1] && QU.set(eU[0], eU[1]), (0, iU.k)(UU, this, eU)
      })), (0, iU.n)(UU, "attachShader", (UU => function() {
        for (var jU, eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        const OU = nU[0],
          pU = null !== (jU = CU.get(OU)) && void 0 !== jU ? jU : [];
        return pU.push(nU[1]), CU.set(OU, pU), (0, iU.k)(UU, this, nU)
      })), (0, iU.n)(UU, "linkProgram", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = (0, iU.k)(UU, this, eU);
        return WU.O.inProbe || function(UU, jU) {
          var eU, nU, FU;
          "undefined" !== typeof HTMLCanvasElement && UU.canvas instanceof HTMLCanvasElement && function(UU) {
            if (pj.has(UU)) return;
            pj.add(UU);
            for (const jU of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) UU.addEventListener(jU, (UU => {
              kU.lost < iU.d && (kU.lost++, tU(`${jU}${"statusMessage"in UU?`: ${String(UU.statusMessage)}`:""}`))
            }))
          }(UU.canvas);
          WU.O.context ??= UU;
          const OU = null !== (eU = CU.get(jU)) && void 0 !== eU ? eU : [];
          let pU = "",
            KU = "";
          for (const qU of OU) {
            var TU;
            const UU = null !== (TU = QU.get(qU)) && void 0 !== TU ? TU : "";
            /\bgl_Position\b/.test(UU) ? pU = UU : KU = UU
          }
          const wU = {
            id: (0, WU.P)(jU),
            name: null !== (nU = null === (FU = WU.B.exec(pU)) || void 0 === FU ? void 0 : FU[1]) && void 0 !== nU ? nU : null,
            gl: UU,
            vertex: pU,
            fragment: KU,
            terrain: ej(pU),
            checked: !1,
            firstDraw: !1
          };
          if (mU.set(jU, wU), WU.R.push([jU, wU]), null !== wU.terrain) {
            const jU = OU.map((jU => {
              var eU;
              return null !== (eU = UU.getShaderInfoLog(jU)) && void 0 !== eU ? eU : ""
            })).filter((UU => "" !== UU.trim()));
            jU.length > 0 && HU(`program ${(0,WU.U)(wU)} (${wU.terrain}) shader logs:\n${DU(jU.join("\n"))}`)
          }
        }(this, eU[0]), FU
      })), (0, iU.n)(UU, "bufferData", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = (0, iU.k)(UU, this, eU);
        if (!WU.O.inProbe) {
          const UU = vU(this, eU[0]);
          if (UU) {
            var OU, pU, KU;
            const jU = "number" === typeof eU[1] ? null : xU(eU[1], null !== (OU = eU[3]) && void 0 !== OU ? OU : 0, null !== (pU = eU[4]) && void 0 !== pU ? pU : 0);
            var TU;
            if (dU(UU, "number" === typeof eU[1] ? eU[1] : null !== (KU = null === jU || void 0 === jU ? void 0 : jU.length) && void 0 !== KU ? KU : 0), jU) null === (TU = WU.V.get(UU)) || void 0 === TU || TU.bytes.set(jU)
          }
        }
        return FU
      })), (0, iU.n)(UU, "bufferSubData", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = (0, iU.k)(UU, this, eU);
        if (!WU.O.inProbe) {
          var OU, pU;
          const UU = vU(this, eU[0]),
            jU = UU ? WU.V.get(UU) : void 0,
            nU = xU(eU[2], null !== (OU = eU[3]) && void 0 !== OU ? OU : 0, null !== (pU = eU[4]) && void 0 !== pU ? pU : 0);
          if (jU && nU) {
            const UU = eU[1];
            jU.bytes.set(nU.subarray(0, Math.max(0, jU.bytes.length - UU)), UU), jj("buffer", jU, UU, nU.length)
          }
        }
        return FU
      })), jU && ((0, iU.n)(UU, "copyBufferSubData", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = (0, iU.k)(UU, this, eU);
        if (!WU.O.inProbe) {
          const [UU, jU, nU, FU, OU] = eU, pU = vU(this, UU), KU = vU(this, jU), TU = pU ? WU.V.get(pU) : void 0, wU = KU ? WU.V.get(KU) : void 0;
          wU && (TU ? wU.bytes.set(TU.bytes.slice(nU, nU + OU), FU) : wU.missed++)
        }
        return FU
      })), (0, iU.n)(UU, "texStorage2D", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = (0, iU.k)(UU, this, eU),
          [, , OU, pU, KU] = eU;
        if (!WU.O.inProbe && (OU === WU.g.RGBA32UI || OU === WU.g.RGBA16UI)) {
          const UU = this.getParameter(WU.g.TEXTURE_BINDING_2D),
            jU = OU === WU.g.RGBA32UI ? 16 : 8;
          UU && (WU.K.set(UU, jU), dU(UU, pU * KU * jU, pU, KU, jU))
        }
        return FU
      })), (0, iU.n)(UU, "texSubImage2D", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = (0, iU.k)(UU, this, eU);
        return !WU.O.inProbe && eU.length >= 9 && eU[0] === WU.g.TEXTURE_2D && 0 === eU[1] && function(UU, jU) {
          var eU;
          const nU = UU.getParameter(WU.g.TEXTURE_BINDING_2D),
            FU = nU ? WU.V.get(nU) : void 0;
          if (!FU) return;
          const [, , OU, pU, KU, TU] = jU;
          let wU = xU(jU[8], null !== (eU = jU[9]) && void 0 !== eU ? eU : 0);
          if (null === wU && "number" === typeof jU[8]) {
            const eU = vU(UU, WU.g.PIXEL_UNPACK_BUFFER),
              nU = eU ? WU.V.get(eU) : void 0;
            wU = nU ? nU.bytes.subarray(jU[8]) : null
          }
          if (null === wU) return void FU.missed++;
          const qU = UU.getParameter(WU.g.UNPACK_ROW_LENGTH) || KU,
            uU = UU.getParameter(WU.g.UNPACK_SKIP_ROWS),
            AU = UU.getParameter(WU.g.UNPACK_SKIP_PIXELS),
            lU = FU.texelBytes;
          for (let JU = 0; JU < TU; JU++) {
            const UU = ((uU + JU) * qU + AU) * lU,
              jU = ((pU + JU) * FU.width + OU) * lU;
            FU.bytes.set(wU.subarray(UU, UU + KU * lU), jU)
          }
          jj("texture", FU, (pU * FU.width + OU) * lU, KU * TU * lU)
        }(this, eU), FU
      })), (0, iU.n)(UU, "copyTexSubImage2D", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = eU[0] === WU.g.TEXTURE_2D ? this.getParameter(WU.g.TEXTURE_BINDING_2D) : null,
          OU = FU ? WU.V.get(FU) : void 0;
        return OU && OU.missed++, (0, iU.k)(UU, this, eU)
      })));
      for (const eU of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, iU.n)(UU, eU, (UU => function() {
        for (var jU = arguments.length, nU = new Array(jU), FU = 0; FU < jU; FU++) nU[FU] = arguments[FU];
        const OU = (0, iU.k)(UU, this, nU);
        return WU.O.inProbe || Fj(this, eU, nU), OU
      }));
      (0, iU.n)(UU, "getExtension", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        const FU = (0, iU.k)(UU, this, eU);
        return FU && "object" === typeof FU && function(UU, jU, eU) {
          const nU = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(jU in nU) || eU.bloxdRenderDebug) return;
          eU.bloxdRenderDebug = !0;
          for (const FU of nU[jU]) {
            const jU = eU[FU];
            "function" === typeof jU && (eU[FU] = function() {
              for (var nU = arguments.length, OU = new Array(nU), pU = 0; pU < nU; pU++) OU[pU] = arguments[pU];
              const KU = (0, iU.k)(jU, eU, OU);
              return WU.O.inProbe || Fj(UU, FU, OU), KU
            })
          }
        }(this, eU[0], FU), FU
      }))
    }

    function jj(UU, jU, eU, nU) {
      bU[UU] += nU, MU < 32 && jU.bytes.length >= 1 << 20 && (MU++, HU(`upload ${UU} #${jU.id} +${eU} ${nU} B`))
    }

    function ej(UU) {
      if (!UU.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(UU) || /in uvec3 _p2vs_location0\b/.test(UU) ? "inst" : "tex"
    }

    function nj(UU, jU, eU) {
      var nU;
      if (eU.checked) return;
      eU.checked = !0;
      const FU = UU.getProgramParameter(jU, WU.g.LINK_STATUS),
        OU = (null !== (nU = UU.getProgramInfoLog(jU)) && void 0 !== nU ? nU : "").trim();
      var pU;
      null === eU.terrain && FU || (tU(`program ${(0,WU.U)(eU)} ${null!==(pU=eU.terrain)&&void 0!==pU?pU:"other"} link ${FU?"ok":"FAILED"}${OU?`: ${DU(OU,300)}`:""}`), OU && HU(`program ${(0,WU.U)(eU)} link log:\n${DU(OU)}`))
    }

    function Fj(UU, jU, eU) {
      var nU;
      const FU = UU.getParameter(WU.g.CURRENT_PROGRAM),
        OU = FU ? mU.get(FU) : void 0;
      if (!FU || !OU) return;
      const pU = null !== (nU = OU.terrain) && void 0 !== nU ? nU : "other",
        {
          pA: KU,
          instances: TU
        } = function(UU, jU) {
          switch (UU) {
            case "drawArrays":
              return {
                pA: [
                  [jU[1], jU[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                pA: [
                  [jU[1], jU[2]]
                ], instances: jU[3]
              };
            case "drawElements":
              return {
                pA: [
                  [0, jU[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                pA: [
                  [0, jU[1]]
                ], instances: jU[4]
              };
            case "multiDrawArraysWEBGL": {
              const UU = jU[1],
                eU = jU[3],
                nU = jU[2],
                FU = jU[4],
                OU = [];
              for (let pU = 0; pU < jU[5]; pU++) OU.push([UU[nU + pU], eU[FU + pU]]);
              return {
                pA: OU,
                instances: 1
              }
            }
            default:
              return {
                pA: [], instances: 0
              }
          }
        }(jU, eU),
        wU = "inst" === OU.terrain ? TU : KU.reduce(((UU, jU) => {
          let [, eU] = jU;
          return UU + eU
        }), 0) / 6;
      if (sU[pU].draws++, sU[pU].faces += wU, null === OU.terrain) return;
      if (WU.O.context = UU, !OU.firstDraw) {
        OU.firstDraw = !0, nj(UU, FU, OU), Oj || (Oj = !0, tU(function(UU) {
          var jU;
          const eU = UU.getParameter(WU.g.DEPTH_FUNC),
            nU = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let FU = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in UU && UU.getParameter(WU.g.DRAW_FRAMEBUFFER_BINDING)) {
            const jU = UU;
            FU = jU.getFramebufferAttachmentParameter(WU.g.DRAW_FRAMEBUFFER, WU.g.DEPTH_ATTACHMENT, WU.g.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(jU.getFramebufferAttachmentParameter(WU.g.DRAW_FRAMEBUFFER,WU.g.DEPTH_ATTACHMENT,WU.g.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(jU.getFramebufferAttachmentParameter(WU.g.DRAW_FRAMEBUFFER,WU.g.DEPTH_ATTACHMENT,WU.g.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const OU = UU.getParameter(WU.g.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(jU=nU[eU])&&void 0!==jU?jU:`0x${eU.toString(16)}`} clear ${OU}${516===eU||518===eU?" (reverse-Z)":""}, samples ${String(UU.getParameter(WU.g.SAMPLES))}, ${FU}`
        }(UU)));
        const eU = UU.getError();
        eU !== WU.g.NO_ERROR && kU.gl < iU.d && (kU.gl++, tU(`GL error 0x${eU.toString(16)} after program ${(0,WU.U)(OU)}'s first terrain draw (${jU})`))
      }
      const qU = WU.O.pendingCheck;
      null !== qU && (qU.terrainDraws++, qU.draws.length < iU.h && RU(UU, FU, OU, jU, KU, TU))
    }
    let Oj = !1;
    const pj = new WeakSet;
    var Kj = eU(7101),
      Tj = eU(7779);
    const wj = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let qj = !1;
    const uj = new WeakSet,
      Aj = new WeakMap,
      lj = new WeakMap,
      Jj = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Wj = 0,
      aj = !1,
      zj = null,
      fj = {
        draws: 0,
        faces: 0
      };

    function tj(UU) {
      const jU = globalThis[UU];
      return null === jU || void 0 === jU ? void 0 : jU.prototype
    }

    function Hj(UU) {
      return UU && "function" === typeof UU[Symbol.iterator] ? [...UU].sort().join(" ") : ""
    }

    function Dj(UU, jU) {
      const eU = null !== UU && void 0 !== UU ? UU : {},
        nU = null !== jU && void 0 !== jU ? jU : Object.keys(Object.getPrototypeOf(eU)).concat(Object.keys(eU));
      return [...new Set(nU)].filter((UU => "number" === typeof eU[UU])).map((UU => `${UU} ${String(eU[UU])}`)).join(", ")
    }

    function Rj(UU, jU) {
      var eU;
      const nU = null !== (eU = jU.vertex) && void 0 !== eU ? eU : {};
      if (nU.module && uj.has(nU.module)) {
        var FU;
        const eU = String(null !== (FU = nU.entryPoint) && void 0 !== FU ? FU : "");
        if (eU.startsWith("vs_packed") && Aj.set(UU, eU), !aj) {
          var OU, pU, KU, TU, wU;
          aj = !0;
          const UU = null !== (OU = jU.depthStencil) && void 0 !== OU ? OU : {},
            nU = null !== (pU = jU.multisample) && void 0 !== pU ? pU : {},
            FU = String(null !== (KU = UU.depthCompare) && void 0 !== KU ? KU : "");
          tU(`WebGPU terrain pipeline ${eU}: depth ${String(null!==(TU=UU.format)&&void 0!==TU?TU:"none")} ${FU}${FU.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(wU=nU.count)&&void 0!==wU?wU:1)}`)
        }
      }
    }

    function Lj(UU) {
      (0, iU.n)(UU, "setPipeline", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return lj.set(this, eU[0]), (0, iU.k)(UU, this, eU)
      }));
      for (const jU of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, iU.n)(UU, jU, (UU => function() {
        const eU = lj.get(this),
          nU = eU ? Aj.get(eU) : void 0;
        for (var FU = arguments.length, OU = new Array(FU), pU = 0; pU < FU; pU++) OU[pU] = arguments[pU];
        return void 0 !== nU && Sj(jU, nU, OU), (0, iU.k)(UU, this, OU)
      }))
    }

    function Sj(UU, jU, eU) {
      var nU;
      (fj.draws++, "draw" === UU || "drawIndexed" === UU) && (fj.faces += eU[0] * (null !== (nU = eU[1]) && void 0 !== nU ? nU : 1) / 6);
      if (null !== zj && zj.length < iU.h) {
        const nU = ("draw" === UU ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === UU ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((jU, nU) => {
          const FU = UU.endsWith("Indirect") ? eU[1] : eU[nU];
          return `${jU} ${String(null!==FU&&void 0!==FU?FU:"instances"===jU?1:0)}`
        }));
        zj.push(`  ${jU} ${UU} ${nU.join(" ")}`)
      }
    }

    function cj() {
      if (qj || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      qj = !0, (0, iU.n)(tj("GPU"), "requestAdapter", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return (0, iU.k)(UU, this, eU).then((UU => {
          var jU;
          UU ? function(UU) {
            var jU;
            const eU = null !== (jU = UU.info) && void 0 !== jU ? jU : {};
            tU(`WebGPU adapter ${["vendor","architecture","device","description"].map((UU=>{var jU;return`${UU} "${String(null!==(jU=eU[UU])&&void 0!==jU?jU:"")}"`})).join(" ")}${UU.isFallbackAdapter?" (fallback)":""}`), tU(`WebGPU adapter features ${Hj(UU.features)}`), tU(`WebGPU adapter limits ${Dj(UU.limits,wj)}`), HU(`WebGPU adapter all limits ${Dj(UU.limits,null)}`)
          }(UU) : tU(`WebGPU requestAdapter(${JSON.stringify(null!==(jU=eU[0])&&void 0!==jU?jU:{})}) gave none`);
          return UU
        }))
      })), (0, iU.n)(tj("GPUAdapter"), "requestDevice", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return (0, iU.k)(UU, this, eU).then((UU => (function(UU) {
          tU(`WebGPU device features ${Hj(UU.features)}`), tU(`WebGPU device limits ${Dj(UU.limits,wj)}`), UU.addEventListener("uncapturederror", (UU => {
            if (Jj.uncaptured < iU.d) {
              var jU, eU, nU;
              Jj.uncaptured++;
              const FU = UU.error;
              tU(`WebGPU uncaptured ${null!==(jU=null===FU||void 0===FU||null===(eU=FU.constructor)||void 0===eU?void 0:eU.name)&&void 0!==jU?jU:"error"}: ${DU(String(null!==(nU=null===FU||void 0===FU?void 0:FU.message)&&void 0!==nU?nU:""),600)}`)
            }
          }));
          const jU = UU.lost;
          null === jU || void 0 === jU || jU.then((UU => {
            var jU;
            tU(`WebGPU device lost (${String(UU.reason)}): ${DU(String(null!==(jU=UU.message)&&void 0!==jU?jU:""),600)}`)
          }))
        }(UU), UU)), (UU => {
          throw tU(`WebGPU requestDevice failed: ${String(UU)}`), UU
        }))
      }));
      const UU = tj("GPUDevice");
      (0, iU.n)(UU, "createShaderModule", (UU => function() {
        for (var jU, eU, nU = arguments.length, FU = new Array(nU), OU = 0; OU < nU; OU++) FU[OU] = arguments[OU];
        const pU = (0, iU.k)(UU, this, FU);
        return function(UU, jU) {
          const eU = jU.includes("decodeQuad");
          eU && uj.add(UU);
          const nU = UU.getCompilationInfo;
          null === nU || void 0 === nU || nU.call(UU).then((UU => {
            if (0 === UU.messages.length && !eU) return;
            const jU = {};
            for (const eU of UU.messages) {
              var nU;
              jU[String(eU.type)] = (null !== (nU = jU[String(eU.type)]) && void 0 !== nU ? nU : 0) + 1
            }
            const FU = UU.messages.map((UU => `${String(UU.type)} ${String(UU.lineNum)}:${String(UU.linePos)} ${String(UU.message)}`)).join("\n");
            Jj.compile < iU.d && (Jj.compile++, tU(`WebGPU ${eU?"terrain ":""}shader module compiled: ${JSON.stringify(jU)}${FU?` first: ${DU(FU.split("\n")[0],300)}`:""}`)), FU && HU(`WebGPU shader module messages:\n${DU(FU)}`)
          }))
        }(pU, String(null !== (jU = (null !== (eU = FU[0]) && void 0 !== eU ? eU : {}).code) && void 0 !== jU ? jU : "")), pU
      })), (0, iU.n)(UU, "createRenderPipeline", (UU => function() {
        for (var jU, eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        const OU = (0, iU.k)(UU, this, nU);
        return Rj(OU, null !== (jU = nU[0]) && void 0 !== jU ? jU : {}), OU
      })), (0, iU.n)(UU, "createRenderPipelineAsync", (UU => function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return (0, iU.k)(UU, this, eU).then((UU => {
          var jU;
          return Rj(UU, null !== (jU = eU[0]) && void 0 !== jU ? jU : {}), UU
        }), (UU => {
          var jU;
          throw function(UU, jU) {
            var eU, nU, FU;
            if (Jj.rejected >= iU.d) return;
            Jj.rejected++;
            const {
              reason: OU,
              message: pU
            } = null !== jU && void 0 !== jU ? jU : {}, KU = String(null !== (eU = (null !== (nU = UU.vertex) && void 0 !== nU ? nU : {}).entryPoint) && void 0 !== eU ? eU : "");
            tU(`WebGPU pipeline "${String(null!==(FU=UU.label)&&void 0!==FU?FU:"")}" ${KU} rejected (${String(null!==OU&&void 0!==OU?OU:"no reason")}): ${DU(String(null!==pU&&void 0!==pU?pU:jU),600)}`)
          }(null !== (jU = eU[0]) && void 0 !== jU ? jU : {}, UU), UU
        }))
      })), (0, iU.n)(tj("GPUCanvasContext"), "configure", (UU => function() {
        for (var jU, eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
        const OU = null !== (jU = nU[0]) && void 0 !== jU ? jU : {};
        var pU, KU;
        Wj++ < 3 && tU(`WebGPU canvas ${String(OU.format)} ${String(null!==(pU=OU.colorSpace)&&void 0!==pU?pU:"srgb")} alpha ${String(null!==(KU=OU.alphaMode)&&void 0!==KU?KU:"opaque")}`);
        return (0, iU.k)(UU, this, nU)
      })), Lj(tj("GPURenderPassEncoder")), Lj(tj("GPURenderBundleEncoder"))
    }
    const Nj = 1e4,
      Xj = 6e4,
      oj = 5e3,
      Ej = 3e3,
      Bj = 100;
    let Zj = null,
      rj = !1,
      Yj = {
        ...Kj.b
      },
      Ij = !1,
      Gj = null,
      hj = 0,
      Vj = () => {};
    const yj = new Promise((UU => {
      Vj = UU
    }));

    function ij() {
      var UU;
      rj || (rj = !0, Yj = Object.assign(window.bloxdRenderDebug ??= {
        ...Kj.b
      }, {
        faceCull: "0" === (0, OU.i)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (UU = (0, OU.i)("adrenoProbe")) && void 0 !== UU ? UU : ""
      }), tU("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), gU || "undefined" === typeof window || (gU = !0, "undefined" !== typeof WebGL2RenderingContext && Uj(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Uj(WebGLRenderingContext.prototype, !1)), cj(), (0, OU.b)("renderProbe", (() => {
        sj("console")
      })), mj(), setInterval(Mj, oj))
    }

    function gj(UU) {
      var jU, eU;
      ij(), Zj = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== jU ? jU : null;
      const nU = `, renderer param ${null!==(eU=(0,OU.i)("renderer"))&&void 0!==eU?eU:"none"}, faceCull ${"0"===Yj.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Yj.adrenoProbe||"none"}`;
      tU(`${(0,Tj.b)(UU)}${null===UU?"":nU}`)
    }

    function Qj() {
      const UU = performance.now(),
        jU = Cj(yj, Nj, Xj).then((jU => sj(`${Math.round((performance.now()-UU)/1e3)} s after playable${jU?"":", no terrain drawn yet"}`)));
      (0, FU.e)(tU, (async () => {
        await jU, await Gj
      }))
    }
    async function Cj(UU, jU, eU) {
      const FU = (0, nU.c)(eU).then((() => !1));
      return await (0, nU.c)(jU), Promise.race([UU.then((() => !0)), FU])
    }

    function mj() {
      requestAnimationFrame((() => {
        hj++, mj()
      }))
    }

    function kj() {
      var UU, jU, eU;
      if (Ij) return;
      (Ij = !0, tU(`renderer caps ${null!==(UU=Yj.caps)&&void 0!==UU?UU:"(not noted)"}; terrain fetch ${null!==(jU=Yj.fetch)&&void 0!==jU?jU:"(not noted)"}`), Yj.adrenoProbe) && tU(`adrenoProbe ${Yj.adrenoProbe} asked; in force (storage fetch only): ${null!==(eU=Yj.probe)&&void 0!==eU?eU:"(not noted)"}`);
      const nU = WU.O.context;
      if (nU) {
        for (const UU of function(UU) {
            var jU;
            const eU = [],
              nU = UU.getExtension("WEBGL_debug_renderer_info"),
              FU = nU ? UU.getParameter(nU.UNMASKED_VENDOR_WEBGL) : "(masked)",
              OU = nU ? UU.getParameter(nU.UNMASKED_RENDERER_WEBGL) : "(masked)";
            eU.push(`GL ${String(UU.getParameter(UU.VERSION))} | ${String(UU.getParameter(UU.SHADING_LANGUAGE_VERSION))} | ${String(UU.getParameter(UU.VENDOR))} / ${String(UU.getParameter(UU.RENDERER))}`), eU.push(`GL unmasked ${FU} / ${OU}`);
            const pU = [
              ["MAX_TEXTURE_SIZE", UU.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", UU.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", UU.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", UU.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", UU.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", UU.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", UU.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in UU && pU.push(["MAX_UNIFORM_BLOCK_SIZE", UU.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", UU.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", UU.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", UU.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), eU.push(`GL limits ${pU.map((jU=>{let[eU,nU]=jU;return`${eU} ${String(UU.getParameter(nU))}`})).join(", ")}`);
            const KU = (jU, eU) => {
              const nU = UU.getShaderPrecisionFormat(jU, UU.HIGH_FLOAT),
                FU = UU.getShaderPrecisionFormat(jU, UU.HIGH_INT);
              return `${eU} highp float ${nU?`${nU.rangeMin}/${nU.rangeMax}/${nU.precision}`:"?"} int ${FU?`${FU.rangeMin}/${FU.rangeMax}/${FU.precision}`:"?"}`
            };
            eU.push(`GL precision ${KU(UU.VERTEX_SHADER,"VS")}, ${KU(UU.FRAGMENT_SHADER,"FS")}`);
            const TU = UU.getContextAttributes();
            return eU.push(`GL context ${JSON.stringify(TU)} drawingBuffer ${UU.drawingBufferWidth}x${UU.drawingBufferHeight}${"drawingBufferFormat"in UU?` format 0x${Number(UU.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in UU?` ${String(UU.drawingBufferColorSpace)}`:""}`), eU.push(`GL extensions ${(null!==(jU=UU.getSupportedExtensions())&&void 0!==jU?jU:[]).join(" ")}`), eU
          }(nU)) tU(UU);
        ! function() {
          if (!WU.O.context) return;
          let UU = 0,
            jU = 0;
          for (const [eU, nU] of WU.R) !nU.gl.isContextLost() && nU.gl.isProgram(eU) && (jU++, nj(nU.gl, eU, nU), null !== nU.terrain && UU++);
          tU(`programs: ${jU} live of ${WU.R.length} linked, ${UU} packed terrain; CPU page copies ${Math.round(WU.O.shadowBytes/1048576)} MiB (${WU.O.uncopied} over budget)`)
        }()
      }
    }

    function sj(UU) {
      return Gj ??= async function(UU) {
        kj(), "webgpu" === Zj ? (bj(), "1" === Yj.slotCheck && tU("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Yj.slotCheck = "1", await
          function(UU) {
            if (null !== zj) return Promise.resolve();
            const jU = [];
            return zj = jU, new Promise((eU => {
              setTimeout((() => {
                zj = null, tU(`WebGPU draw ranges (${UU}): ${jU.length} terrain draws recorded in a second (first ${iU.h}; bundles replay without new ones)`);
                for (const UU of jU) tU(UU);
                eU()
              }), 1e3)
            }))
          }(UU), await async function() {
            if (await (0, Kj.e)(Yj, "slotCheck", ["1"], Ej, Bj), "1" === Yj.slotCheck) return void tU(`slot check: no answer in ${Ej} ms (only the storage fetch has one; a later answer logs on its own)`);
            bj()
          }()) : await yU(UU);
        tU(`check (${UU}) done: bloxdDebug.save() downloads it all`)
      }(UU).catch((jU => {
        tU(`check (${UU}) failed: ${String(jU)}`)
      })).finally((() => {
        Gj = null
      })), Gj
    }

    function bj() {
      void 0 !== Yj.slotCheck && "1" !== Yj.slotCheck && (tU(Yj.slotCheck), delete Yj.slotCheck)
    }

    function Mj() {
      const UU = UU => hj ? (UU / hj).toFixed(1) : "0",
        jU = function() {
          const UU = fj;
          return fj = {
            draws: 0,
            faces: 0
          }, UU
        }(),
        eU = function() {
          const UU = sU;
          return sU = {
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
          }, UU
        }(),
        nU = function() {
          const UU = bU;
          return bU = {
            buffer: 0,
            texture: 0
          }, UU
        }();
      bj(), ("webgpu" === Zj ? jU.draws : eU.inst.draws + eU.tex.draws) > 0 && Vj();
      const FU = "webgpu" === Zj ? [`terrain ${UU(jU.draws)} draws ${UU(jU.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((UU => eU[UU].draws > 0)).map((jU => `${jU} ${UU(eU[jU].draws)} draws ${UU(eU[jU].faces)} faces a frame`));
      tU(`${hj} frames: ${FU.join(", ")||"no draws"}; uploaded ${Math.round(nU.buffer/1024)} KiB to buffers, ${Math.round(nU.texture/1024)} KiB to data textures`), hj = 0
    }
  },
  7756: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => aU,
      C: () => pU,
      G: () => JU,
      K: () => HU,
      O: () => DU,
      P: () => SU,
      R: () => fU,
      T: () => OU,
      U: () => zU,
      V: () => tU,
      c: () => TU,
      d: () => wU,
      e: () => qU,
      g: () => nU,
      i: () => WU,
      l: () => KU,
      n: () => uU,
      r: () => AU,
      v: () => FU,
      y: () => lU
    });
    const nU = {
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
      FU = "_vs2fs_location0";

    function OU(UU) {
      return UU.replace(`\nvec3 ${FU} = vec3(0);\n`, `\nout vec3 ${FU};\n`)
    }
    const pU = 0,
      KU = 4,
      TU = 6,
      wU = [0, 1, 2, 0, 2, 3],
      qU = 2048,
      uU = 4,
      AU = 256,
      lU = 64,
      JU = 268435456,
      WU = 65536,
      aU = /^#version [^\n]*\/\/ program (\S+)$/m;

    function zU(UU) {
      return null === UU.name ? `#${UU.id}` : `#${UU.id} ${UU.name}`
    }
    const fU = [],
      tU = new WeakMap,
      HU = new WeakMap,
      DU = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let RU = 1;
    const LU = new WeakMap;

    function SU(UU) {
      if (null === UU) return 0;
      let jU = LU.get(UU);
      return void 0 === jU && (jU = RU++, LU.set(UU, jU)), jU
    }
  },
  7762: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      h: () => OU,
      k: () => pU,
      n: () => KU
    });
    var nU = eU(7771);
    const FU = 20,
      OU = 24,
      pU = Reflect.apply;

    function KU(UU, jU, eU) {
      if (!UU) return;
      const FU = UU[jU];
      if ("function" === typeof FU) {
        const OU = eU(FU);
        UU[jU] = OU, (0, nU.n)(OU, FU)
      }
    }
  },
  7779: (UU, jU, eU) => {
    function nU(UU) {
      if (null === UU) return "backend: none picked (no renderer build)";
      const jU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none";
      return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${jU}`
    }
    eU.d(jU, {
      b: () => nU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);