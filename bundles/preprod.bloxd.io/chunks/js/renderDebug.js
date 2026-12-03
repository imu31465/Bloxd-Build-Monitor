export const id = 63;
export const ids = [63];
export const modules = {
  6263: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU
    });
    var tU = FU(22),
      aU = FU(25),
      gU = FU(1565),
      pU = FU(4437);
    const nU = 3e4,
      NU = 1e3;

    function dU() {
      return "visible" === document.visibilityState && "inGame" === tU.d.get("gameState") && (0, gU.C)()
    }

    function AU(UU, uU) {
      (0, pU.s)() || function(UU, uU, FU) {
        let tU = 0;
        const aU = setInterval((() => {
          uU() && (tU += NU, tU >= UU && (clearInterval(aU), FU()))
        }), NU)
      }(nU, dU, (() => {
        uU().then((() => {
          UU(`saved for the player after ${nU/1e3} s of play`), (0, pU.E)(), aU.h.ao("chat", {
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
  6261: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      installRenderDebug: () => Mu,
      renderDebugPlayable: () => Ru,
      startRenderDebug: () => Xu,
      waitForDraw: () => fu
    });
    var tU = FU(2273),
      aU = FU(6263),
      gU = FU(4437);
    const pU = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function nU(UU) {
      return 7 & UU
    }

    function NU(UU) {
      return UU >>> 11 & 1
    }

    function dU(UU) {
      return [1 + (UU >>> 18 & 63), 1 + (UU >>> 24 & 63)]
    }

    function AU(UU, uU) {
      const [FU, , tU] = UU, aU = nU(tU), gU = function(UU, uU, FU) {
        return uU + (1 === (22 >>> UU & 1) ? 4 - FU : FU) & 3
      }(aU, NU(tU), uU), pU = aU >>> 1, [AU, oU] = dU(FU), WU = 1 === gU || 2 === gU ? AU : 0, KU = gU >= 2 ? oU : 0, xU = [63 & FU, FU >>> 6 & 63, FU >>> 12 & 63];
      return xU[2 === pU ? 0 : 2] += WU, xU[1 === pU ? 0 : 1] += KU, xU[1] += function(UU, uU, FU) {
        const tU = uU >>> 1 !== 1;
        return (tU ? FU >= 2 : 2 === uU) ? -(UU >>> 12 & 15) / 16 : tU ? (UU >>> 24 & 15) / 16 : 0
      }(tU, aU, gU), xU
    }

    function oU(UU) {
      const uU = Math.max(...dU(UU[0]));
      return 1 === uU ? "1" : uU <= 4 ? "2-4" : uU <= 16 ? "5-16" : "17-64"
    }
    const WU = 16;

    function KU(UU) {
      let uU = 2166136261;
      for (let FU = 0; FU < UU.length; FU++) uU = Math.imul(uU ^ UU[FU], 16777619);
      return uU >>> 0
    }

    function xU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const tU = Math.max(0, uU - FU),
        aU = Math.min(UU.length, uU + FU),
        gU = [];
      for (let pU = tU; pU < aU; pU++) {
        const FU = UU[pU].toString(16).padStart(2, "0");
        gU.push(pU === uU ? `[${FU}]` : FU)
      }
      return gU.join(" ")
    }
    var LU = FU(6265);
    class eU {
      constructor(UU, uU) {
        this.print = UU, this.now = uU, this.shown = 0, this.ld = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.oo = [], this.dropped = 0
      }
      line(UU) {
        const uU = this.now();
        if (uU - this.second >= 1e3 && (this.second = uU, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.ld++, void this.store(UU);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${UU} (the last line here: the rest go to bloxdDebug.save())` : UU)
      }
      keep(UU) {
        this.sections++, this.store(UU)
      }
      store(UU) {
        this.oo.push(`${new Date(Date.now()).toISOString()} ${UU}`), this.oo.length > 2e4 && (this.oo.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.ld} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.oo].join("\n")
      }
    }
    let bU = null;

    function qU() {
      if (null === bU) {
        const UU = new eU((UU => {
          (0, gU.l)("render", UU)
        }), (() => performance.now()));
        (0, gU.k)("render", (() => UU.dump())), bU = UU
      }
      return bU
    }

    function CU(UU) {
      qU().line(UU)
    }

    function vU(UU) {
      qU().keep(UU)
    }

    function iU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return UU.length <= uU ? UU : `${UU.slice(0,uU)}... (${UU.length-uU} more characters)`
    }

    function sU(UU, uU, FU, tU, aU, gU) {
      const pU = LU.M.pendingCheck;
      if (null === pU) return;
      const nU = "undefined" !== typeof WebGL2RenderingContext && UU instanceof WebGL2RenderingContext,
        NU = {
          gl: UU,
          program: FU,
          call: tU,
          Ie: aU,
          instances: gU,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (pU.draws.push(NU), nU) try {
        const tU = function(UU) {
          const uU = [],
            FU = new Map,
            tU = Math.min(16, UU.getParameter(LU.l.MAX_VERTEX_ATTRIBS));
          for (let aU = 0; aU < tU; aU++) {
            if (!UU.getVertexAttrib(aU, LU.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const tU = UU.getVertexAttrib(aU, LU.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              gU = UU.getVertexAttribOffset(aU, LU.l.VERTEX_ATTRIB_ARRAY_POINTER),
              pU = UU.getVertexAttrib(aU, LU.l.VERTEX_ATTRIB_ARRAY_STRIDE),
              nU = UU.getVertexAttrib(aU, LU.l.VERTEX_ATTRIB_ARRAY_SIZE),
              NU = UU.getVertexAttrib(aU, LU.l.VERTEX_ATTRIB_ARRAY_TYPE),
              dU = "VERTEX_ATTRIB_ARRAY_INTEGER" in UU && UU.getVertexAttrib(aU, LU.l.VERTEX_ATTRIB_ARRAY_INTEGER),
              AU = "VERTEX_ATTRIB_ARRAY_DIVISOR" in UU ? UU.getVertexAttrib(aU, LU.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            FU.set(aU, {
              buffer: tU,
              offset: gU,
              stride: pU
            }), uU.push(`@${aU} buf#${(0,LU.Q)(tU)} +${gU} stride ${pU} ${nU}x0x${NU.toString(16)}${dU?" int":""} div ${AU}`)
          }
          return {
            lines: uU,
            byLocation: FU
          }
        }(UU);
        if (NU.attributes = tU.lines, "inst" === FU.terrain) {
          const {
            group: aU,
            chunk: nU
          } = function(UU, uU, FU) {
            const tU = uU.get(LU.e),
              aU = UU.getVertexAttrib(LU.e, LU.l.CURRENT_VERTEX_ATTRIB),
              gU = tU ? `+${tU.offset}` : aU ? Array.from(aU).slice(0, 3).join(",") : "?";
            let pU = FU.groups.get(gU);
            return void 0 === pU && (pU = FU.groups.size, FU.groups.set(gU, pU)), {
              group: pU,
              chunk: gU
            }
          }(UU, tU.byLocation, pU);
          NU.group = aU, NU.chunk = nU;
          for (const UU of [LU.C, LU.p]) {
            var dU;
            const uU = null === (dU = tU.byLocation.get(UU)) || void 0 === dU ? void 0 : dU.buffer;
            uU && NU.pages.push({
              kind: "buf",
              buffer: uU
            })
          }! function(UU, uU, FU, tU, aU, gU, pU) {
            const nU = tU.get(LU.C),
              NU = pU.parts.get(gU);
            if (void 0 === NU && pU.parts.size >= LU.r) return;
            const dU = Math.min(aU, LU.y, LU.s - (null !== NU && void 0 !== NU ? NU : 0));
            if (null === nU || void 0 === nU || !nU.buffer || dU <= 0) return;
            const AU = GU(UU, uU, FU);
            if (!AU) return;
            const oU = nU.stride || 12,
              WU = cU(UU, nU.buffer, nU.offset, (dU - 1) * oU + 12),
              KU = new DataView(WU.buffer),
              xU = function(UU, uU) {
                const FU = function(UU) {
                    const uU = SU.get(UU);
                    if (void 0 !== uU && (null === uU || UU.isProgram(uU))) return uU;
                    LU.M.inProbe = !0;
                    let FU = null;
                    try {
                      FU = PU(UU, zU, JU, "fed", "the record feed")
                    } finally {
                      LU.M.inProbe = !1
                    }
                    return SU.set(UU, FU), FU
                  }(UU),
                  tU = FU ? yU(UU, FU, uU, (() => {
                    UU.drawArraysInstanced(LU.l.POINTS, 0, 1, uU)
                  }), "decode probe input (the record feed)") : null;
                return tU ? new Uint32Array(tU.buffer) : null
              }(UU, dU);
            xU || pU.fed.failed++;
            const eU = yU(UU, AU, 4 * dU, (() => {
              UU.drawArraysInstanced(LU.l.POINTS, 0, 4, dU)
            }));
            if (!eU) return;
            pU.parts.set(gU, (null !== NU && void 0 !== NU ? NU : 0) + dU);
            for (let LU = 0; LU < dU; LU++) {
              const UU = LU * oU,
                uU = [KU.getUint32(UU, !0), KU.getUint32(UU + 4, !0), KU.getUint32(UU + 8, !0)],
                FU = xU ? [xU[3 * LU], xU[3 * LU + 1], xU[3 * LU + 2]] : uU;
              xU && (pU.fed.records++, FU.some(((UU, FU) => UU !== uU[FU])) && (pU.fed.differing++, pU.fed.first.length < 8 && pU.fed.first.push(`part ${gU} instance ${LU}: fed ${FU.map(IU).join(" ")} buffer ${uU.map(IU).join(" ")}`)));
              for (let tU = 0; tU < 4; tU++) {
                const UU = 3 * (4 * LU + tU);
                pU.vertices.push({
                  record: FU,
                  slot: tU,
                  group: gU,
                  gpu: [eU[UU], eU[UU + 1], eU[UU + 2]]
                })
              }
            }
          }(UU, uU, FU, tU.byLocation, gU, aU, pU)
        } else {
          const tU = ZU(UU, uU, 16),
            gU = ZU(UU, uU, 8);
          for (const UU of [tU, gU]) UU && NU.pages.push({
            kind: "tex",
            texture: UU
          });
          tU && function(UU, uU, FU, tU, aU, gU) {
            if (gU.parts.size >= LU.r) return;
            const pU = GU(UU, uU, FU);
            if (!pU) return;
            let nU = 6 * LU.s;
            const NU = [];
            for (const [KU, xU] of aU) {
              const UU = Math.min(xU, nU, Math.max(6, 6 * Math.floor(LU.s / aU.length)));
              UU > 0 && (NU.push([KU, UU]), nU -= UU)
            }
            const dU = NU.reduce(((UU, uU) => {
                let [, FU] = uU;
                return UU + FU
              }), 0),
              AU = yU(UU, pU, dU, (() => {
                for (const [uU, FU] of NU) UU.drawArrays(LU.l.POINTS, uU, FU)
              }));
            if (!AU) return;
            let oU = 0;
            for (const [KU, xU] of NU) {
              const uU = Math.floor(KU / 6),
                FU = Math.floor((KU + xU - 1) / 6) - uU + 1,
                aU = jU(UU, tU, LU.h, uU, FU);
              for (let UU = KU; UU < KU + xU; UU++, oU++) {
                var WU;
                const FU = 4 * (Math.floor(UU / 6) - uU),
                  tU = [aU[FU], aU[FU + 1], aU[FU + 2]];
                gU.parts.set(aU[FU + 3], (null !== (WU = gU.parts.get(aU[FU + 3])) && void 0 !== WU ? WU : 0) + (UU % 6 === 0 ? 1 : 0)), gU.vertices.push({
                  record: tU,
                  slot: LU.f[UU % 6],
                  group: aU[FU + 3],
                  gpu: [AU[3 * oU], AU[3 * oU + 1], AU[3 * oU + 2]]
                })
              }
            }
          }(UU, uU, FU, tU, aU, pU)
        }
      } catch (AU) {
        CU(`decode probe failed on program ${(0,LU.Z)(FU)}: ${String(AU)}`)
      }
    }

    function GU(UU, uU, FU) {
      if (void 0 !== FU.probe) return FU.probe && hU(UU, uU, FU.probe), FU.probe;
      FU.probe = null, LU.M.inProbe = !0;
      try {
        FU.probe = function(UU, uU) {
          return PU(UU, (0, LU.W)(uU.vertex), uU.fragment, LU.u, `program ${(0,LU.Z)(uU)}'s twin`)
        }(UU, FU)
      } finally {
        LU.M.inProbe = !1
      }
      return FU.probe && hU(UU, uU, FU.probe), FU.probe
    }

    function PU(UU, uU, FU, tU, aU) {
      const gU = [UU.createShader(LU.l.VERTEX_SHADER), UU.createShader(LU.l.FRAGMENT_SHADER)],
        pU = UU.createProgram();
      if (!pU || !gU[0] || !gU[1]) return null;
      UU.shaderSource(gU[0], uU), UU.shaderSource(gU[1], FU);
      for (const NU of gU) UU.compileShader(NU), UU.attachShader(pU, NU);
      UU.transformFeedbackVaryings(pU, [tU], LU.l.INTERLEAVED_ATTRIBS), UU.linkProgram(pU);
      for (const NU of gU) UU.deleteShader(NU);
      var nU;
      return UU.getProgramParameter(pU, LU.l.LINK_STATUS) ? pU : (CU(`decode probe: ${aU} failed to link: ${iU(null!==(nU=UU.getProgramInfoLog(pU))&&void 0!==nU?nU:"",300)}`), UU.deleteProgram(pU), null)
    }

    function hU(UU, uU, FU) {
      const tU = UU.getProgramParameter(uU, LU.l.ACTIVE_UNIFORM_BLOCKS);
      for (let nU = 0; nU < tU; nU++) {
        const tU = UU.getActiveUniformBlockName(uU, nU),
          aU = null === tU ? LU.l.INVALID_INDEX : UU.getUniformBlockIndex(FU, tU);
        aU !== LU.l.INVALID_INDEX && UU.uniformBlockBinding(FU, aU, UU.getActiveUniformBlockParameter(uU, nU, LU.l.UNIFORM_BLOCK_BINDING))
      }
      const aU = UU.getParameter(LU.l.CURRENT_PROGRAM);
      UU.useProgram(FU);
      const gU = UU.getProgramParameter(uU, LU.l.ACTIVE_UNIFORMS),
        pU = UU.getActiveUniforms(uU, [...Array(gU).keys()], LU.l.UNIFORM_BLOCK_INDEX);
      for (let nU = 0; nU < gU; nU++) {
        const tU = UU.getActiveUniform(uU, nU);
        if (!tU || -1 !== pU[nU]) continue;
        const aU = tU.name.replace(/\[0\]$/, "");
        for (let gU = 0; gU < tU.size; gU++) {
          const pU = tU.size > 1 ? `${aU}[${gU}]` : tU.name,
            nU = UU.getUniformLocation(uU, pU),
            NU = UU.getUniformLocation(FU, pU);
          nU && NU && EU(UU, NU, tU.type, UU.getUniform(uU, nU))
        }
      }
      UU.useProgram(aU)
    }

    function EU(UU, uU, FU, tU) {
      const aU = ArrayBuffer.isView(tU) ? Array.from(tU) : [Number(tU)];
      switch (FU) {
        case LU.l.FLOAT:
          return void UU.uniform1f(uU, aU[0]);
        case LU.l.FLOAT_VEC2:
          return void UU.uniform2fv(uU, aU);
        case LU.l.FLOAT_VEC3:
          return void UU.uniform3fv(uU, aU);
        case LU.l.FLOAT_VEC4:
          return void UU.uniform4fv(uU, aU);
        case LU.l.FLOAT_MAT3:
          return void UU.uniformMatrix3fv(uU, !1, aU);
        case LU.l.FLOAT_MAT4:
          return void UU.uniformMatrix4fv(uU, !1, aU);
        case LU.l.UNSIGNED_INT:
          return void UU.uniform1ui(uU, aU[0]);
        case LU.l.UNSIGNED_INT_VEC2:
          return void UU.uniform2uiv(uU, aU);
        case LU.l.UNSIGNED_INT_VEC3:
          return void UU.uniform3uiv(uU, aU);
        case LU.l.UNSIGNED_INT_VEC4:
          return void UU.uniform4uiv(uU, aU);
        case LU.l.INT_VEC2:
          return void UU.uniform2iv(uU, aU);
        case LU.l.INT_VEC3:
          return void UU.uniform3iv(uU, aU);
        case LU.l.INT_VEC4:
          return void UU.uniform4iv(uU, aU);
        default:
          UU.uniform1i(uU, aU[0])
      }
    }

    function yU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const gU = UU.getParameter(LU.l.CURRENT_PROGRAM),
        pU = UU.getParameter(LU.l.TRANSFORM_FEEDBACK_BINDING),
        nU = UU.getParameter(LU.l.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        NU = UU.getParameter(LU.l.COPY_READ_BUFFER_BINDING),
        dU = UU.isEnabled(LU.l.RASTERIZER_DISCARD),
        AU = UU.createTransformFeedback(),
        oU = UU.createBuffer();
      LU.M.inProbe = !0;
      try {
        const gU = UU.getError();
        gU !== LU.l.NO_ERROR && CU(`GL error 0x${gU.toString(16)} pending before the decode probe (the renderer's)`), UU.useProgram(uU), UU.bindTransformFeedback(LU.l.TRANSFORM_FEEDBACK, AU), UU.bindBuffer(LU.l.TRANSFORM_FEEDBACK_BUFFER, oU), UU.bufferData(LU.l.TRANSFORM_FEEDBACK_BUFFER, 12 * FU, LU.l.STREAM_READ), UU.bindBufferBase(LU.l.TRANSFORM_FEEDBACK_BUFFER, 0, oU), UU.enable(LU.l.RASTERIZER_DISCARD), UU.beginTransformFeedback(LU.l.POINTS), tU(), UU.endTransformFeedback(), UU.bindBufferBase(LU.l.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const pU = UU.getError();
        if (pU !== LU.l.NO_ERROR) return CU(`${aU}: GL error 0x${pU.toString(16)} on the feedback draw`), null;
        const nU = new Float32Array(3 * FU);
        return UU.bindBuffer(LU.l.COPY_READ_BUFFER, oU), UU.getBufferSubData(LU.l.COPY_READ_BUFFER, 0, nU), nU
      } finally {
        dU || UU.disable(LU.l.RASTERIZER_DISCARD), UU.bindTransformFeedback(LU.l.TRANSFORM_FEEDBACK, pU), UU.bindBuffer(LU.l.TRANSFORM_FEEDBACK_BUFFER, nU), UU.bindBuffer(LU.l.COPY_READ_BUFFER, NU), UU.deleteTransformFeedback(AU), UU.deleteBuffer(oU), UU.useProgram(gU), LU.M.inProbe = !1
      }
    }

    function cU(UU, uU, FU, tU) {
      const aU = UU.getParameter(LU.l.COPY_READ_BUFFER_BINDING),
        gU = new Uint8Array(tU);
      return UU.bindBuffer(LU.l.COPY_READ_BUFFER, uU), UU.getBufferSubData(LU.l.COPY_READ_BUFFER, FU, gU), UU.bindBuffer(LU.l.COPY_READ_BUFFER, aU), gU
    }
    const zU = `#version 300 es\nlayout(location = ${LU.C}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      JU = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      SU = new WeakMap;

    function ZU(UU, uU, FU) {
      const tU = UU.getProgramParameter(uU, LU.l.ACTIVE_UNIFORMS),
        aU = UU.getParameter(LU.l.ACTIVE_TEXTURE);
      try {
        for (let aU = 0; aU < tU; aU++) {
          const tU = UU.getActiveUniform(uU, aU);
          if ((null === tU || void 0 === tU ? void 0 : tU.type) !== LU.l.UNSIGNED_INT_SAMPLER_2D) continue;
          const gU = UU.getUniformLocation(uU, tU.name),
            pU = gU ? UU.getUniform(uU, gU) : -1;
          if (pU < 0) continue;
          UU.activeTexture(LU.l.TEXTURE0 + pU);
          const nU = UU.getParameter(LU.l.TEXTURE_BINDING_2D);
          if (nU && LU.I.get(nU) === FU) return nU
        }
        return null
      } finally {
        UU.activeTexture(aU)
      }
    }

    function jU(UU, uU, FU, tU, aU) {
      const gU = new Uint32Array(4 * aU),
        pU = UU.getParameter(LU.l.READ_FRAMEBUFFER_BINDING),
        nU = UU.createFramebuffer();
      UU.bindFramebuffer(LU.l.READ_FRAMEBUFFER, nU), UU.framebufferTexture2D(LU.l.READ_FRAMEBUFFER, LU.l.COLOR_ATTACHMENT0, LU.l.TEXTURE_2D, uU, 0);
      try {
        let uU = 0;
        for (; uU < aU;) {
          const pU = tU + uU,
            nU = pU % FU,
            NU = Math.min(aU - uU, FU - nU);
          UU.readPixels(nU, Math.floor(pU / FU), NU, 1, LU.l.RGBA_INTEGER, LU.l.UNSIGNED_INT, gU.subarray(4 * uU, 4 * (uU + NU))), uU += NU
        }
      } finally {
        UU.bindFramebuffer(LU.l.READ_FRAMEBUFFER, pU), UU.deleteFramebuffer(nU)
      }
      return gU
    }

    function QU(UU, uU, FU) {
      let tU = 0,
        aU = 0;
      for (let NU = 0; NU < uU.bytes.length; NU += LU.n) {
        tU++;
        const UU = Math.min(NU + LU.n, uU.bytes.length);
        KU(uU.bytes.subarray(NU, UU)) !== KU(FU.subarray(NU, UU)) && aU++
      }
      const gU = `${UU} ${uU.bytes.length} B cpu ${KU(uU.bytes).toString(16)} gpu ${KU(FU).toString(16)}, ${aU}/${tU} blocks differ${uU.missed?`, ${uU.missed} GPU-side writes uncopied`:""}`;
      if (0 === aU) return gU;
      const {
        count: pU,
        offsets: nU
      } = function(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const tU = Math.min(UU.length, uU.length);
        let aU = Math.abs(UU.length - uU.length);
        const gU = [];
        for (let pU = 0; pU < tU; pU++) UU[pU] !== uU[pU] && (aU++, gU.length < FU && gU.push(pU));
        return {
          count: aU,
          offsets: gU
        }
      }(uU.bytes, FU);
      return vU([`${gU}: ${pU} bytes differ`, ...nU.map((UU => `  +${UU}: cpu ${xU(uU.bytes,UU)} | gpu ${xU(FU,UU)}`))].join("\n")), `${gU}: ${pU} bytes differ, first at ${nU.join(", ")} (context in the saved file)`
    }

    function rU(UU) {
      if (0 === UU.vertices.length) return void CU(`decode probe (${UU.reason}): no terrain draw probed (${UU.draws.length} seen)`);
      const uU = function(UU) {
          const uU = new Map;
          for (const tU of UU) {
            const UU = uU.get(tU.group);
            UU ? UU.push(tU) : uU.set(tU.group, [tU])
          }
          const FU = {
            vertices: UU.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [tU, aU] of uU) {
            const UU = new Map,
              uU = aU.map((uU => {
                const FU = AU(uU.record, uU.slot),
                  tU = [uU.gpu[0] - FU[0], uU.gpu[1] - FU[1], uU.gpu[2] - FU[2]],
                  aU = tU.map((UU => Math.round(64 * UU))).join(","),
                  gU = UU.get(aU);
                return gU ? gU.count++ : UU.set(aU, {
                  count: 1,
                  offset: tU
                }), FU
              }));
            let gU = [0, 0, 0],
              pU = 0;
            for (const FU of UU.values()) FU.count > pU && (pU = FU.count, gU = FU.offset);
            FU.translations.set(tU, gU), aU.forEach(((UU, tU) => {
              var aU;
              const pU = [uU[tU][0] + gU[0], uU[tU][1] + gU[1], uU[tU][2] + gU[2]];
              if (pU.every(((uU, FU) => {
                  return tU = UU.gpu[FU], aU = uU, Math.abs(tU - aU) <= Math.max(.001, 1e-6 * Math.abs(aU));
                  var tU, aU
                }))) return;
              FU.mismatches++, FU.byDirection[nU(UU.record[2])]++, FU.byDiagonal[NU(UU.record[2])]++;
              const dU = oU(UU.record);
              FU.byBand[dU] = (null !== (aU = FU.byBand[dU]) && void 0 !== aU ? aU : 0) + 1, FU.first.length < WU && FU.first.push({
                ...UU,
                expected: pU
              })
            }))
          }
          return FU
        }(UU.vertices),
        FU = uU.byDirection.map(((UU, uU) => UU ? `${pU[uU]} ${UU}` : "")).filter(Boolean).join(" "),
        tU = Object.entries(uU.byBand).map((UU => {
          let [uU, FU] = UU;
          return `${uU}: ${FU}`
        })).join(" ");
      if (CU(`decode probe (${UU.reason}): ${uU.mismatches}/${uU.vertices} vertices differ from the CPU decode over ${UU.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (uU.mismatches ? ` by direction [${FU}] diagonal [0: ${uU.byDiagonal[0]} 1: ${uU.byDiagonal[1]}] extent [${tU}]` : "")), UU.fed.records > 0 || UU.fed.failed > 0) {
        CU(`decode probe input: ${UU.fed.differing}/${UU.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (UU.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (UU.fed.failed ? `; the feed failed on ${UU.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const uU of UU.fed.first) CU(`  ${uU}`)
      }
      for (const aU of uU.first) {
        const [UU, uU, FU] = aU.record;
        CU(`  mismatch part ${aU.group} r0 ${UU.toString(16)} r1 ${uU.toString(16)} r2 ${FU.toString(16)} slot ${aU.slot} (${pU[nU(FU)]}): expected ${aU.expected.map(kU).join(",")} gpu ${aU.gpu.map(kU).join(",")}`)
      }
      vU(`decode probe translations: ${[...uU.translations].map((UU=>{let[uU,FU]=UU;return`${uU}: ${FU.map(kU).join(",")}`})).join("; ")}`)
    }

    function IU(UU) {
      return UU.toString(16)
    }

    function kU(UU) {
      return Number.isInteger(UU) ? String(UU) : UU.toFixed(3)
    }

    function BU(UU) {
      return null !== LU.M.pendingCheck ? Promise.resolve() : new Promise((uU => {
        let FU = !1;
        const tU = {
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
        LU.M.pendingCheck = tU;
        const aU = () => {
            LU.M.pendingCheck = null;
            try {
              ! function(UU) {
                CU(`draw ranges (${UU.reason}): ${UU.terrainDraws} terrain draws in the frame, the first ${UU.draws.length} here`);
                for (const uU of UU.draws) {
                  const UU = uU.Ie.slice(0, 8).map((UU => {
                      let [uU, FU] = UU;
                      return `${uU}+${FU}`
                    })).join(" "),
                    FU = uU.Ie.length > 8 ? ` (+${uU.Ie.length-8} ranges)` : "";
                  CU(`  ${(0,LU.Z)(uU.program)} ${uU.program.terrain} ${uU.call} ${UU}${FU} x${uU.instances}${uU.group>=0?` part ${uU.group} chunk ${uU.chunk}`:""} | ${uU.attributes.join(" | ")}`)
                }
              }(tU), rU(tU);
              tU.draws.some((UU => "undefined" !== typeof WebGL2RenderingContext && UU.gl instanceof WebGL2RenderingContext)) || 0 === tU.draws.length ? function(UU) {
                const uU = [],
                  FU = new Map;
                for (const tU of UU)
                  if ("undefined" !== typeof WebGL2RenderingContext && tU.gl instanceof WebGL2RenderingContext)
                    for (const UU of tU.pages) FU.set("buf" === UU.kind ? UU.buffer : UU.texture, {
                      page: UU,
                      gl: tU.gl
                    });
                for (const [tU, {
                    page: aU,
                    gl: gU
                  }] of FU) {
                  const UU = LU.ab.get(tU);
                  if (!UU) {
                    uU.push(`${aU.kind}#${(0,LU.Q)(tU)}: no CPU copy (${LU.M.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === aU.kind) {
                    uU.push(QU(`buf#${UU.id}`, UU, cU(gU, aU.buffer, 0, UU.bytes.length)));
                    continue
                  }
                  const FU = jU(gU, aU.texture, UU.width, 0, UU.width * UU.height),
                    pU = 16 === UU.texelBytes ? new Uint8Array(FU.buffer) : new Uint8Array(new Uint16Array(FU).buffer);
                  uU.push(QU(`tex#${UU.id} (${16===UU.texelBytes?"records":"light"})`, UU, pU))
                }
                for (const tU of uU) CU(`page readback ${tU}`)
              }(tU.draws) : CU("page readback: none on WebGL1 (no buffer readback)")
            } catch (UU) {
              CU(`check failed: ${String(UU)}`)
            }
            uU()
          },
          gU = () => {
            if (tU.draws.length > 0 && !FU) return FU = !0, void setTimeout(aU, 0);
            FU || requestAnimationFrame(gU)
          };
        requestAnimationFrame(gU), setTimeout((() => {
          FU || (FU = !0, aU())
        }), 5e3)
      }))
    }
    var MU = FU(6273);
    let XU = !1;
    const RU = new WeakMap,
      fU = new WeakMap,
      lU = new WeakMap,
      OU = {
        gl: 0,
        lost: 0
      };
    let TU = {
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
      HU = {
        buffer: 0,
        texture: 0
      },
      mU = 0;

    function wU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (UU instanceof ArrayBuffer) return new Uint8Array(UU, uU, FU || void 0);
      if (!ArrayBuffer.isView(UU)) return null;
      const tU = "BYTES_PER_ELEMENT" in UU ? UU.BYTES_PER_ELEMENT : 1,
        aU = UU.byteOffset + uU * tU,
        gU = FU ? FU * tU : UU.byteLength - uU * tU;
      return new Uint8Array(UU.buffer, aU, Math.max(0, gU))
    }

    function YU(UU, uU) {
      const FU = function(UU) {
        switch (UU) {
          case LU.l.ARRAY_BUFFER:
            return LU.l.ARRAY_BUFFER_BINDING;
          case LU.l.ELEMENT_ARRAY_BUFFER:
            return LU.l.ELEMENT_ARRAY_BUFFER_BINDING;
          case LU.l.COPY_READ_BUFFER:
            return LU.l.COPY_READ_BUFFER_BINDING;
          case LU.l.COPY_WRITE_BUFFER:
            return LU.l.COPY_WRITE_BUFFER_BINDING;
          case LU.l.UNIFORM_BUFFER:
            return LU.l.UNIFORM_BUFFER_BINDING;
          case LU.l.PIXEL_UNPACK_BUFFER:
            return LU.l.PIXEL_UNPACK_BUFFER_BINDING;
          case LU.l.TRANSFORM_FEEDBACK_BUFFER:
            return LU.l.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(uU);
      return FU ? UU.getParameter(FU) : null
    }

    function VU(UU) {
      const uU = LU.ab.get(UU);
      uU && (LU.M.shadowBytes -= uU.bytes.length, LU.ab.delete(UU))
    }

    function DU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      VU(UU), LU.M.shadowBytes + uU > LU.E ? LU.M.uncopied++ : (LU.M.shadowBytes += uU, LU.ab.set(UU, {
        id: (0, LU.Q)(UU),
        bytes: new Uint8Array(uU),
        width: FU,
        height: tU,
        texelBytes: aU,
        missed: 0
      }))
    }

    function Uu(UU, uU) {
      for (const FU of ["deleteBuffer", "deleteTexture"])(0, MU.p)(UU, FU, (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return FU[0] && VU(FU[0]), (0, MU.l)(UU, this, FU)
      }));
      (0, MU.p)(UU, "shaderSource", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return FU[0] && "string" === typeof FU[1] && RU.set(FU[0], FU[1]), (0, MU.l)(UU, this, FU)
      })), (0, MU.p)(UU, "attachShader", (UU => function() {
        for (var uU, FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        const gU = tU[0],
          pU = null !== (uU = fU.get(gU)) && void 0 !== uU ? uU : [];
        return pU.push(tU[1]), fU.set(gU, pU), (0, MU.l)(UU, this, tU)
      })), (0, MU.p)(UU, "linkProgram", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = (0, MU.l)(UU, this, FU);
        return LU.M.inProbe || function(UU, uU) {
          var FU, tU, aU;
          "undefined" !== typeof HTMLCanvasElement && UU.canvas instanceof HTMLCanvasElement && function(UU) {
            if (pu.has(UU)) return;
            pu.add(UU);
            for (const uU of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) UU.addEventListener(uU, (UU => {
              OU.lost < MU.e && (OU.lost++, CU(`${uU}${"statusMessage"in UU?`: ${String(UU.statusMessage)}`:""}`))
            }))
          }(UU.canvas);
          LU.M.context ??= UU;
          const gU = null !== (FU = fU.get(uU)) && void 0 !== FU ? FU : [];
          let pU = "",
            nU = "";
          for (const AU of gU) {
            var NU;
            const UU = null !== (NU = RU.get(AU)) && void 0 !== NU ? NU : "";
            /\bgl_Position\b/.test(UU) ? pU = UU : nU = UU
          }
          const dU = {
            id: (0, LU.Q)(uU),
            name: null !== (tU = null === (aU = LU.z.exec(pU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== tU ? tU : null,
            gl: UU,
            vertex: pU,
            fragment: nU,
            terrain: Fu(pU),
            checked: !1,
            firstDraw: !1
          };
          if (lU.set(uU, dU), LU.S.push([uU, dU]), null !== dU.terrain) {
            const uU = gU.map((uU => {
              var FU;
              return null !== (FU = UU.getShaderInfoLog(uU)) && void 0 !== FU ? FU : ""
            })).filter((UU => "" !== UU.trim()));
            uU.length > 0 && vU(`program ${(0,LU.Z)(dU)} (${dU.terrain}) shader logs:\n${iU(uU.join("\n"))}`)
          }
        }(this, FU[0]), aU
      })), (0, MU.p)(UU, "bufferData", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = (0, MU.l)(UU, this, FU);
        if (!LU.M.inProbe) {
          const UU = YU(this, FU[0]);
          if (UU) {
            var gU, pU, nU;
            const uU = "number" === typeof FU[1] ? null : wU(FU[1], null !== (gU = FU[3]) && void 0 !== gU ? gU : 0, null !== (pU = FU[4]) && void 0 !== pU ? pU : 0);
            var NU;
            if (DU(UU, "number" === typeof FU[1] ? FU[1] : null !== (nU = null === uU || void 0 === uU ? void 0 : uU.length) && void 0 !== nU ? nU : 0), uU) null === (NU = LU.ab.get(UU)) || void 0 === NU || NU.bytes.set(uU)
          }
        }
        return aU
      })), (0, MU.p)(UU, "bufferSubData", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = (0, MU.l)(UU, this, FU);
        if (!LU.M.inProbe) {
          var gU, pU;
          const UU = YU(this, FU[0]),
            uU = UU ? LU.ab.get(UU) : void 0,
            tU = wU(FU[2], null !== (gU = FU[3]) && void 0 !== gU ? gU : 0, null !== (pU = FU[4]) && void 0 !== pU ? pU : 0);
          if (uU && tU) {
            const UU = FU[1];
            uU.bytes.set(tU.subarray(0, Math.max(0, uU.bytes.length - UU)), UU), uu("buffer", uU, UU, tU.length)
          }
        }
        return aU
      })), uU && ((0, MU.p)(UU, "copyBufferSubData", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = (0, MU.l)(UU, this, FU);
        if (!LU.M.inProbe) {
          const [UU, uU, tU, aU, gU] = FU, pU = YU(this, UU), nU = YU(this, uU), NU = pU ? LU.ab.get(pU) : void 0, dU = nU ? LU.ab.get(nU) : void 0;
          dU && (NU ? dU.bytes.set(NU.bytes.slice(tU, tU + gU), aU) : dU.missed++)
        }
        return aU
      })), (0, MU.p)(UU, "texStorage2D", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = (0, MU.l)(UU, this, FU),
          [, , gU, pU, nU] = FU;
        if (!LU.M.inProbe && (gU === LU.l.RGBA32UI || gU === LU.l.RGBA16UI)) {
          const UU = this.getParameter(LU.l.TEXTURE_BINDING_2D),
            uU = gU === LU.l.RGBA32UI ? 16 : 8;
          UU && (LU.I.set(UU, uU), DU(UU, pU * nU * uU, pU, nU, uU))
        }
        return aU
      })), (0, MU.p)(UU, "texSubImage2D", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = (0, MU.l)(UU, this, FU);
        return !LU.M.inProbe && FU.length >= 9 && FU[0] === LU.l.TEXTURE_2D && 0 === FU[1] && function(UU, uU) {
          var FU;
          const tU = UU.getParameter(LU.l.TEXTURE_BINDING_2D),
            aU = tU ? LU.ab.get(tU) : void 0;
          if (!aU) return;
          const [, , gU, pU, nU, NU] = uU;
          let dU = wU(uU[8], null !== (FU = uU[9]) && void 0 !== FU ? FU : 0);
          if (null === dU && "number" === typeof uU[8]) {
            const FU = YU(UU, LU.l.PIXEL_UNPACK_BUFFER),
              tU = FU ? LU.ab.get(FU) : void 0;
            dU = tU ? tU.bytes.subarray(uU[8]) : null
          }
          if (null === dU) return void aU.missed++;
          const AU = UU.getParameter(LU.l.UNPACK_ROW_LENGTH) || nU,
            oU = UU.getParameter(LU.l.UNPACK_SKIP_ROWS),
            WU = UU.getParameter(LU.l.UNPACK_SKIP_PIXELS),
            KU = aU.texelBytes;
          for (let xU = 0; xU < NU; xU++) {
            const UU = ((oU + xU) * AU + WU) * KU,
              uU = ((pU + xU) * aU.width + gU) * KU;
            aU.bytes.set(dU.subarray(UU, UU + nU * KU), uU)
          }
          uu("texture", aU, (pU * aU.width + gU) * KU, nU * NU * KU)
        }(this, FU), aU
      })), (0, MU.p)(UU, "copyTexSubImage2D", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = FU[0] === LU.l.TEXTURE_2D ? this.getParameter(LU.l.TEXTURE_BINDING_2D) : null,
          gU = aU ? LU.ab.get(aU) : void 0;
        return gU && gU.missed++, (0, MU.l)(UU, this, FU)
      })));
      for (const FU of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, MU.p)(UU, FU, (UU => function() {
        for (var uU = arguments.length, tU = new Array(uU), aU = 0; aU < uU; aU++) tU[aU] = arguments[aU];
        const gU = (0, MU.l)(UU, this, tU);
        return LU.M.inProbe || au(this, FU, tU), gU
      }));
      (0, MU.p)(UU, "getExtension", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        const aU = (0, MU.l)(UU, this, FU);
        return aU && "object" === typeof aU && function(UU, uU, FU) {
          const tU = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(uU in tU) || FU.bloxdRenderDebug) return;
          FU.bloxdRenderDebug = !0;
          for (const aU of tU[uU]) {
            const uU = FU[aU];
            "function" === typeof uU && (FU[aU] = function() {
              for (var tU = arguments.length, gU = new Array(tU), pU = 0; pU < tU; pU++) gU[pU] = arguments[pU];
              const nU = (0, MU.l)(uU, FU, gU);
              return LU.M.inProbe || au(UU, aU, gU), nU
            })
          }
        }(this, FU[0], aU), aU
      }))
    }

    function uu(UU, uU, FU, tU) {
      HU[UU] += tU, mU < 32 && uU.bytes.length >= 1 << 20 && (mU++, vU(`upload ${UU} #${uU.id} +${FU} ${tU} B`))
    }

    function Fu(UU) {
      if (!UU.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(UU) || /in uvec3 _p2vs_location0\b/.test(UU) ? "inst" : "tex"
    }

    function tu(UU, uU, FU) {
      var tU;
      if (FU.checked) return;
      FU.checked = !0;
      const aU = UU.getProgramParameter(uU, LU.l.LINK_STATUS),
        gU = (null !== (tU = UU.getProgramInfoLog(uU)) && void 0 !== tU ? tU : "").trim();
      var pU;
      null === FU.terrain && aU || (CU(`program ${(0,LU.Z)(FU)} ${null!==(pU=FU.terrain)&&void 0!==pU?pU:"other"} link ${aU?"ok":"FAILED"}${gU?`: ${iU(gU,300)}`:""}`), gU && vU(`program ${(0,LU.Z)(FU)} link log:\n${iU(gU)}`))
    }

    function au(UU, uU, FU) {
      var tU;
      const aU = UU.getParameter(LU.l.CURRENT_PROGRAM),
        gU = aU ? lU.get(aU) : void 0;
      if (!aU || !gU) return;
      const pU = null !== (tU = gU.terrain) && void 0 !== tU ? tU : "other",
        {
          Ie: nU,
          instances: NU
        } = function(UU, uU) {
          switch (UU) {
            case "drawArrays":
              return {
                Ie: [
                  [uU[1], uU[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Ie: [
                  [uU[1], uU[2]]
                ], instances: uU[3]
              };
            case "drawElements":
              return {
                Ie: [
                  [0, uU[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Ie: [
                  [0, uU[1]]
                ], instances: uU[4]
              };
            case "multiDrawArraysWEBGL": {
              const UU = uU[1],
                FU = uU[3],
                tU = uU[2],
                aU = uU[4],
                gU = [];
              for (let pU = 0; pU < uU[5]; pU++) gU.push([UU[tU + pU], FU[aU + pU]]);
              return {
                Ie: gU,
                instances: 1
              }
            }
            default:
              return {
                Ie: [], instances: 0
              }
          }
        }(uU, FU),
        dU = "inst" === gU.terrain ? NU : nU.reduce(((UU, uU) => {
          let [, FU] = uU;
          return UU + FU
        }), 0) / 6;
      if (TU[pU].draws++, TU[pU].faces += dU, null === gU.terrain) return;
      if (LU.M.context = UU, !gU.firstDraw) {
        gU.firstDraw = !0, tu(UU, aU, gU), gu || (gu = !0, CU(function(UU) {
          var uU;
          const FU = UU.getParameter(LU.l.DEPTH_FUNC),
            tU = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let aU = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in UU && UU.getParameter(LU.l.DRAW_FRAMEBUFFER_BINDING)) {
            const uU = UU;
            aU = uU.getFramebufferAttachmentParameter(LU.l.DRAW_FRAMEBUFFER, LU.l.DEPTH_ATTACHMENT, LU.l.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(uU.getFramebufferAttachmentParameter(LU.l.DRAW_FRAMEBUFFER,LU.l.DEPTH_ATTACHMENT,LU.l.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(uU.getFramebufferAttachmentParameter(LU.l.DRAW_FRAMEBUFFER,LU.l.DEPTH_ATTACHMENT,LU.l.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const gU = UU.getParameter(LU.l.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(uU=tU[FU])&&void 0!==uU?uU:`0x${FU.toString(16)}`} clear ${gU}${516===FU||518===FU?" (reverse-Z)":""}, samples ${String(UU.getParameter(LU.l.SAMPLES))}, ${aU}`
        }(UU)));
        const FU = UU.getError();
        FU !== LU.l.NO_ERROR && OU.gl < MU.e && (OU.gl++, CU(`GL error 0x${FU.toString(16)} after program ${(0,LU.Z)(gU)}'s first terrain draw (${uU})`))
      }
      const AU = LU.M.pendingCheck;
      null !== AU && (AU.terrainDraws++, AU.draws.length < MU.i && sU(UU, aU, gU, uU, nU, NU))
    }
    let gu = !1;
    const pu = new WeakSet;
    var nu = FU(6025),
      Nu = FU(6286);
    const du = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Au = !1;
    const ou = new WeakSet,
      Wu = new WeakMap,
      Ku = new WeakMap,
      xu = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Lu = 0,
      eu = !1,
      bu = null,
      qu = {
        draws: 0,
        faces: 0
      };

    function Cu(UU) {
      const uU = globalThis[UU];
      return null === uU || void 0 === uU ? void 0 : uU.prototype
    }

    function vu(UU) {
      return UU && "function" === typeof UU[Symbol.iterator] ? [...UU].sort().join(" ") : ""
    }

    function iu(UU, uU) {
      const FU = null !== UU && void 0 !== UU ? UU : {},
        tU = null !== uU && void 0 !== uU ? uU : Object.keys(Object.getPrototypeOf(FU)).concat(Object.keys(FU));
      return [...new Set(tU)].filter((UU => "number" === typeof FU[UU])).map((UU => `${UU} ${String(FU[UU])}`)).join(", ")
    }

    function su(UU, uU) {
      var FU;
      const tU = null !== (FU = uU.vertex) && void 0 !== FU ? FU : {};
      if (tU.module && ou.has(tU.module)) {
        var aU;
        const FU = String(null !== (aU = tU.entryPoint) && void 0 !== aU ? aU : "");
        if (FU.startsWith("vs_packed") && Wu.set(UU, FU), !eu) {
          var gU, pU, nU, NU, dU;
          eu = !0;
          const UU = null !== (gU = uU.depthStencil) && void 0 !== gU ? gU : {},
            tU = null !== (pU = uU.multisample) && void 0 !== pU ? pU : {},
            aU = String(null !== (nU = UU.depthCompare) && void 0 !== nU ? nU : "");
          CU(`WebGPU terrain pipeline ${FU}: depth ${String(null!==(NU=UU.format)&&void 0!==NU?NU:"none")} ${aU}${aU.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(dU=tU.count)&&void 0!==dU?dU:1)}`)
        }
      }
    }

    function Gu(UU) {
      (0, MU.p)(UU, "setPipeline", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return Ku.set(this, FU[0]), (0, MU.l)(UU, this, FU)
      }));
      for (const uU of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, MU.p)(UU, uU, (UU => function() {
        const FU = Ku.get(this),
          tU = FU ? Wu.get(FU) : void 0;
        for (var aU = arguments.length, gU = new Array(aU), pU = 0; pU < aU; pU++) gU[pU] = arguments[pU];
        return void 0 !== tU && Pu(uU, tU, gU), (0, MU.l)(UU, this, gU)
      }))
    }

    function Pu(UU, uU, FU) {
      var tU;
      (qu.draws++, "draw" === UU || "drawIndexed" === UU) && (qu.faces += FU[0] * (null !== (tU = FU[1]) && void 0 !== tU ? tU : 1) / 6);
      if (null !== bu && bu.length < MU.i) {
        const tU = ("draw" === UU ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === UU ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((uU, tU) => {
          const aU = UU.endsWith("Indirect") ? FU[1] : FU[tU];
          return `${uU} ${String(null!==aU&&void 0!==aU?aU:"instances"===uU?1:0)}`
        }));
        bu.push(`  ${uU} ${UU} ${tU.join(" ")}`)
      }
    }

    function hu() {
      if (Au || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Au = !0, (0, MU.p)(Cu("GPU"), "requestAdapter", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return (0, MU.l)(UU, this, FU).then((UU => {
          var uU;
          UU ? function(UU) {
            var uU;
            const FU = null !== (uU = UU.info) && void 0 !== uU ? uU : {};
            CU(`WebGPU adapter ${["vendor","architecture","device","description"].map((UU=>{var uU;return`${UU} "${String(null!==(uU=FU[UU])&&void 0!==uU?uU:"")}"`})).join(" ")}${UU.isFallbackAdapter?" (fallback)":""}`), CU(`WebGPU adapter features ${vu(UU.features)}`), CU(`WebGPU adapter limits ${iu(UU.limits,du)}`), vU(`WebGPU adapter all limits ${iu(UU.limits,null)}`)
          }(UU) : CU(`WebGPU requestAdapter(${JSON.stringify(null!==(uU=FU[0])&&void 0!==uU?uU:{})}) gave none`);
          return UU
        }))
      })), (0, MU.p)(Cu("GPUAdapter"), "requestDevice", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return (0, MU.l)(UU, this, FU).then((UU => (function(UU) {
          CU(`WebGPU device features ${vu(UU.features)}`), CU(`WebGPU device limits ${iu(UU.limits,du)}`), UU.addEventListener("uncapturederror", (UU => {
            if (xu.uncaptured < MU.e) {
              var uU, FU, tU;
              xu.uncaptured++;
              const aU = UU.error;
              CU(`WebGPU uncaptured ${null!==(uU=null===aU||void 0===aU||null===(FU=aU.constructor)||void 0===FU?void 0:FU.name)&&void 0!==uU?uU:"error"}: ${iU(String(null!==(tU=null===aU||void 0===aU?void 0:aU.message)&&void 0!==tU?tU:""),600)}`)
            }
          }));
          const uU = UU.lost;
          null === uU || void 0 === uU || uU.then((UU => {
            var uU;
            CU(`WebGPU device lost (${String(UU.reason)}): ${iU(String(null!==(uU=UU.message)&&void 0!==uU?uU:""),600)}`)
          }))
        }(UU), UU)), (UU => {
          throw CU(`WebGPU requestDevice failed: ${String(UU)}`), UU
        }))
      }));
      const UU = Cu("GPUDevice");
      (0, MU.p)(UU, "createShaderModule", (UU => function() {
        for (var uU, FU, tU = arguments.length, aU = new Array(tU), gU = 0; gU < tU; gU++) aU[gU] = arguments[gU];
        const pU = (0, MU.l)(UU, this, aU);
        return function(UU, uU) {
          const FU = uU.includes("decodeQuad");
          FU && ou.add(UU);
          const tU = UU.getCompilationInfo;
          null === tU || void 0 === tU || tU.call(UU).then((UU => {
            if (0 === UU.messages.length && !FU) return;
            const uU = {};
            for (const FU of UU.messages) {
              var tU;
              uU[String(FU.type)] = (null !== (tU = uU[String(FU.type)]) && void 0 !== tU ? tU : 0) + 1
            }
            const aU = UU.messages.map((UU => `${String(UU.type)} ${String(UU.lineNum)}:${String(UU.linePos)} ${String(UU.message)}`)).join("\n");
            xu.compile < MU.e && (xu.compile++, CU(`WebGPU ${FU?"terrain ":""}shader module compiled: ${JSON.stringify(uU)}${aU?` first: ${iU(aU.split("\n")[0],300)}`:""}`)), aU && vU(`WebGPU shader module messages:\n${iU(aU)}`)
          }))
        }(pU, String(null !== (uU = (null !== (FU = aU[0]) && void 0 !== FU ? FU : {}).code) && void 0 !== uU ? uU : "")), pU
      })), (0, MU.p)(UU, "createRenderPipeline", (UU => function() {
        for (var uU, FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        const gU = (0, MU.l)(UU, this, tU);
        return su(gU, null !== (uU = tU[0]) && void 0 !== uU ? uU : {}), gU
      })), (0, MU.p)(UU, "createRenderPipelineAsync", (UU => function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return (0, MU.l)(UU, this, FU).then((UU => {
          var uU;
          return su(UU, null !== (uU = FU[0]) && void 0 !== uU ? uU : {}), UU
        }), (UU => {
          var uU;
          throw function(UU, uU) {
            var FU, tU, aU;
            if (xu.rejected >= MU.e) return;
            xu.rejected++;
            const {
              reason: gU,
              message: pU
            } = null !== uU && void 0 !== uU ? uU : {}, nU = String(null !== (FU = (null !== (tU = UU.vertex) && void 0 !== tU ? tU : {}).entryPoint) && void 0 !== FU ? FU : "");
            CU(`WebGPU pipeline "${String(null!==(aU=UU.label)&&void 0!==aU?aU:"")}" ${nU} rejected (${String(null!==gU&&void 0!==gU?gU:"no reason")}): ${iU(String(null!==pU&&void 0!==pU?pU:uU),600)}`)
          }(null !== (uU = FU[0]) && void 0 !== uU ? uU : {}, UU), UU
        }))
      })), (0, MU.p)(Cu("GPUCanvasContext"), "configure", (UU => function() {
        for (var uU, FU = arguments.length, tU = new Array(FU), aU = 0; aU < FU; aU++) tU[aU] = arguments[aU];
        const gU = null !== (uU = tU[0]) && void 0 !== uU ? uU : {};
        var pU, nU;
        Lu++ < 3 && CU(`WebGPU canvas ${String(gU.format)} ${String(null!==(pU=gU.colorSpace)&&void 0!==pU?pU:"srgb")} alpha ${String(null!==(nU=gU.alphaMode)&&void 0!==nU?nU:"opaque")}`);
        return (0, MU.l)(UU, this, tU)
      })), Gu(Cu("GPURenderPassEncoder")), Gu(Cu("GPURenderBundleEncoder"))
    }
    const Eu = 1e4,
      yu = 6e4,
      cu = 5e3,
      zu = 3e3,
      Ju = 100;
    let Su = null,
      Zu = !1,
      ju = {
        ...nu.b
      },
      Qu = !1,
      ru = null,
      Iu = 0,
      ku = () => {};
    const Bu = new Promise((UU => {
      ku = UU
    }));

    function Mu() {
      var UU;
      Zu || (Zu = !0, ju = Object.assign(window.bloxdRenderDebug ??= {
        ...nu.b
      }, {
        faceCull: "0" === (0, gU.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (UU = (0, gU.m)("adrenoProbe")) && void 0 !== UU ? UU : ""
      }), CU("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), XU || "undefined" === typeof window || (XU = !0, "undefined" !== typeof WebGL2RenderingContext && Uu(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Uu(WebGLRenderingContext.prototype, !1)), hu(), (0, gU.c)("renderProbe", (() => {
        Tu("console")
      })), lu(), setInterval(mu, cu))
    }

    function Xu(UU) {
      var uU, FU;
      Mu(), Su = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.backend) && void 0 !== uU ? uU : null;
      const tU = `, renderer param ${null!==(FU=(0,gU.m)("renderer"))&&void 0!==FU?FU:"none"}, faceCull ${"0"===ju.faceCull?"off (whole parts)":"on"}, adrenoProbe ${ju.adrenoProbe||"none"}`;
      CU(`${(0,Nu.c)(UU)}${null===UU?"":tU}`)
    }

    function Ru() {
      const UU = performance.now(),
        uU = fu(Bu, Eu, yu).then((uU => Tu(`${Math.round((performance.now()-UU)/1e3)} s after playable${uU?"":", no terrain drawn yet"}`)));
      (0, aU.b)(CU, (async () => {
        await uU, await ru
      }))
    }
    async function fu(UU, uU, FU) {
      const aU = (0, tU.e)(FU).then((() => !1));
      return await (0, tU.e)(uU), Promise.race([UU.then((() => !0)), aU])
    }

    function lu() {
      requestAnimationFrame((() => {
        Iu++, lu()
      }))
    }

    function Ou() {
      var UU, uU, FU;
      if (Qu) return;
      (Qu = !0, CU(`renderer caps ${null!==(UU=ju.caps)&&void 0!==UU?UU:"(not noted)"}; terrain fetch ${null!==(uU=ju.fetch)&&void 0!==uU?uU:"(not noted)"}`), ju.adrenoProbe) && CU(`adrenoProbe ${ju.adrenoProbe} asked; in force (storage fetch only): ${null!==(FU=ju.probe)&&void 0!==FU?FU:"(not noted)"}`);
      const tU = LU.M.context;
      if (tU) {
        for (const UU of function(UU) {
            var uU;
            const FU = [],
              tU = UU.getExtension("WEBGL_debug_renderer_info"),
              aU = tU ? UU.getParameter(tU.UNMASKED_VENDOR_WEBGL) : "(masked)",
              gU = tU ? UU.getParameter(tU.UNMASKED_RENDERER_WEBGL) : "(masked)";
            FU.push(`GL ${String(UU.getParameter(UU.VERSION))} | ${String(UU.getParameter(UU.SHADING_LANGUAGE_VERSION))} | ${String(UU.getParameter(UU.VENDOR))} / ${String(UU.getParameter(UU.RENDERER))}`), FU.push(`GL unmasked ${aU} / ${gU}`);
            const pU = [
              ["MAX_TEXTURE_SIZE", UU.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", UU.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", UU.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", UU.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", UU.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", UU.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", UU.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in UU && pU.push(["MAX_UNIFORM_BLOCK_SIZE", UU.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", UU.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", UU.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", UU.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), FU.push(`GL limits ${pU.map((uU=>{let[FU,tU]=uU;return`${FU} ${String(UU.getParameter(tU))}`})).join(", ")}`);
            const nU = (uU, FU) => {
              const tU = UU.getShaderPrecisionFormat(uU, UU.HIGH_FLOAT),
                aU = UU.getShaderPrecisionFormat(uU, UU.HIGH_INT);
              return `${FU} highp float ${tU?`${tU.rangeMin}/${tU.rangeMax}/${tU.precision}`:"?"} int ${aU?`${aU.rangeMin}/${aU.rangeMax}/${aU.precision}`:"?"}`
            };
            FU.push(`GL precision ${nU(UU.VERTEX_SHADER,"VS")}, ${nU(UU.FRAGMENT_SHADER,"FS")}`);
            const NU = UU.getContextAttributes();
            return FU.push(`GL context ${JSON.stringify(NU)} drawingBuffer ${UU.drawingBufferWidth}x${UU.drawingBufferHeight}${"drawingBufferFormat"in UU?` format 0x${Number(UU.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in UU?` ${String(UU.drawingBufferColorSpace)}`:""}`), FU.push(`GL extensions ${(null!==(uU=UU.getSupportedExtensions())&&void 0!==uU?uU:[]).join(" ")}`), FU
          }(tU)) CU(UU);
        ! function() {
          if (!LU.M.context) return;
          let UU = 0,
            uU = 0;
          for (const [FU, tU] of LU.S) !tU.gl.isContextLost() && tU.gl.isProgram(FU) && (uU++, tu(tU.gl, FU, tU), null !== tU.terrain && UU++);
          CU(`programs: ${uU} live of ${LU.S.length} linked, ${UU} packed terrain; CPU page copies ${Math.round(LU.M.shadowBytes/1048576)} MiB (${LU.M.uncopied} over budget)`)
        }()
      }
    }

    function Tu(UU) {
      return ru ??= async function(UU) {
        Ou(), "webgpu" === Su ? (Hu(), "1" === ju.slotCheck && CU("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), ju.slotCheck = "1", await
          function(UU) {
            if (null !== bu) return Promise.resolve();
            const uU = [];
            return bu = uU, new Promise((FU => {
              setTimeout((() => {
                bu = null, CU(`WebGPU draw ranges (${UU}): ${uU.length} terrain draws recorded in a second (first ${MU.i}; bundles replay without new ones)`);
                for (const UU of uU) CU(UU);
                FU()
              }), 1e3)
            }))
          }(UU), await async function() {
            if (await (0, nu.i)(ju, "slotCheck", ["1"], zu, Ju), "1" === ju.slotCheck) return void CU(`slot check: no answer in ${zu} ms (only the storage fetch has one; a later answer logs on its own)`);
            Hu()
          }()) : await BU(UU);
        CU(`check (${UU}) done: bloxdDebug.save() downloads it all`)
      }(UU).catch((uU => {
        CU(`check (${UU}) failed: ${String(uU)}`)
      })).finally((() => {
        ru = null
      })), ru
    }

    function Hu() {
      void 0 !== ju.slotCheck && "1" !== ju.slotCheck && (CU(ju.slotCheck), delete ju.slotCheck)
    }

    function mu() {
      const UU = UU => Iu ? (UU / Iu).toFixed(1) : "0",
        uU = function() {
          const UU = qu;
          return qu = {
            draws: 0,
            faces: 0
          }, UU
        }(),
        FU = function() {
          const UU = TU;
          return TU = {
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
        tU = function() {
          const UU = HU;
          return HU = {
            buffer: 0,
            texture: 0
          }, UU
        }();
      Hu(), ("webgpu" === Su ? uU.draws : FU.inst.draws + FU.tex.draws) > 0 && ku();
      const aU = "webgpu" === Su ? [`terrain ${UU(uU.draws)} draws ${UU(uU.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((UU => FU[UU].draws > 0)).map((uU => `${uU} ${UU(FU[uU].draws)} draws ${UU(FU[uU].faces)} faces a frame`));
      CU(`${Iu} frames: ${aU.join(", ")||"no draws"}; uploaded ${Math.round(tU.buffer/1024)} KiB to buffers, ${Math.round(tU.texture/1024)} KiB to data textures`), Iu = 0
    }
  },
  6265: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => pU,
      E: () => xU,
      I: () => vU,
      M: () => iU,
      Q: () => PU,
      S: () => qU,
      W: () => gU,
      Z: () => bU,
      ab: () => CU,
      e: () => NU,
      f: () => dU,
      h: () => AU,
      l: () => tU,
      n: () => LU,
      p: () => nU,
      r: () => oU,
      s: () => WU,
      u: () => aU,
      y: () => KU,
      z: () => eU
    });
    const tU = {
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
      aU = "_vs2fs_location0";

    function gU(UU) {
      return UU.replace(`\nvec3 ${aU} = vec3(0);\n`, `\nout vec3 ${aU};\n`)
    }
    const pU = 0,
      nU = 4,
      NU = 6,
      dU = [0, 1, 2, 0, 2, 3],
      AU = 2048,
      oU = 4,
      WU = 256,
      KU = 64,
      xU = 268435456,
      LU = 65536,
      eU = /^#version [^\n]*\/\/ program (\S+)$/m;

    function bU(UU) {
      return null === UU.name ? `#${UU.id}` : `#${UU.id} ${UU.name}`
    }
    const qU = [],
      CU = new WeakMap,
      vU = new WeakMap,
      iU = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let sU = 1;
    const GU = new WeakMap;

    function PU(UU) {
      if (null === UU) return 0;
      let uU = GU.get(UU);
      return void 0 === uU && (uU = sU++, GU.set(UU, uU)), uU
    }
  },
  6273: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      i: () => gU,
      l: () => pU,
      p: () => nU
    });
    var tU = FU(6279);
    const aU = 20,
      gU = 24,
      pU = Reflect.apply;

    function nU(UU, uU, FU) {
      if (!UU) return;
      const aU = UU[uU];
      if ("function" === typeof aU) {
        const gU = FU(aU);
        UU[uU] = gU, (0, tU.v)(gU, aU)
      }
    }
  },
  6286: (UU, uU, FU) => {
    function tU(UU) {
      if (null === UU) return "backend: none picked (no renderer build)";
      const uU = UU.adapter ? `${UU.adapter.vendor}/${UU.adapter.architecture}` : "none";
      return `backend ${UU.backend}: reason ${UU.reason}, source ${UU.source}, adapter ${uU}`
    }
    FU.d(uU, {
      c: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);