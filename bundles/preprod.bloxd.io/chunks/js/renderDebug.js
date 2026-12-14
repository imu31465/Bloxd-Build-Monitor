export const id = 64;
export const ids = [64];
export const modules = {
  7068: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => VT
    });
    var dT = NT(26),
      yT = NT(32),
      rT = NT(1538),
      xT = NT(1608);
    const YT = 3e4,
      GT = 1e3;

    function oT() {
      return "visible" === document.visibilityState && "inGame" === dT.b.get("gameState") && (0, rT.r)()
    }

    function VT(TT, wT) {
      (0, xT.p)() || function(TT, wT, NT) {
        let dT = 0;
        const yT = setInterval((() => {
          wT() && (dT += GT, dT >= TT && (clearInterval(yT), NT()))
        }), GT)
      }(YT, oT, (() => {
        wT().then((() => {
          TT(`saved for the player after ${YT/1e3} s of play`), (0, xT.J)(), yT.h.Xh("chat", {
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
  7060: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      installRenderDebug: () => aw,
      renderDebugPlayable: () => nw,
      startRenderDebug: () => pw,
      waitForDraw: () => vw
    });
    var dT = NT(2378),
      yT = NT(7068),
      rT = NT(1608);
    const xT = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function YT(TT) {
      return 7 & TT
    }

    function GT(TT) {
      return TT >>> 11 & 1
    }

    function oT(TT) {
      return [1 + (TT >>> 18 & 63), 1 + (TT >>> 24 & 63)]
    }

    function VT(TT, wT) {
      const [NT, , dT] = TT, yT = YT(dT), rT = function(TT, wT, NT) {
        return wT + (1 === (22 >>> TT & 1) ? 4 - NT : NT) & 3
      }(yT, GT(dT), wT), xT = yT >>> 1, [VT, hT] = oT(NT), mT = 1 === rT || 2 === rT ? VT : 0, WT = rT >= 2 ? hT : 0, BT = [63 & NT, NT >>> 6 & 63, NT >>> 12 & 63];
      return BT[2 === xT ? 0 : 2] += mT, BT[1 === xT ? 0 : 1] += WT, BT[1] += function(TT, wT, NT) {
        if (TT >>> 21 & 1) return 0;
        const dT = wT >>> 1 !== 1;
        return (dT ? NT >= 2 : 2 === wT) ? -(TT >>> 12 & 15) / 16 : dT ? (TT >>> 24 & 15) / 16 : 0
      }(dT, yT, rT), BT
    }

    function hT(TT) {
      const wT = Math.max(...oT(TT[0]));
      return 1 === wT ? "1" : wT <= 4 ? "2-4" : wT <= 16 ? "5-16" : "17-64"
    }
    const mT = 16;

    function WT(TT) {
      let wT = 2166136261;
      for (let NT = 0; NT < TT.length; NT++) wT = Math.imul(wT ^ TT[NT], 16777619);
      return wT >>> 0
    }

    function BT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const dT = Math.max(0, wT - NT),
        yT = Math.min(TT.length, wT + NT),
        rT = [];
      for (let xT = dT; xT < yT; xT++) {
        const NT = TT[xT].toString(16).padStart(2, "0");
        rT.push(xT === wT ? `[${NT}]` : NT)
      }
      return rT.join(" ")
    }
    var FT = NT(7076);
    class RT {
      constructor(TT, wT) {
        this.print = TT, this.now = wT, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.gh = [], this.dropped = 0
      }
      line(TT) {
        const wT = this.now();
        if (wT - this.second >= 1e3 && (this.second = wT, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(TT);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${TT} (the last line here: the rest go to bloxdDebug.save())` : TT)
      }
      keep(TT) {
        this.sections++, this.store(TT)
      }
      store(TT) {
        this.gh.push(`${new Date(Date.now()).toISOString()} ${TT}`), this.gh.length > 2e4 && (this.gh.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.gh].join("\n")
      }
    }
    let ST = null;

    function AT() {
      if (null === ST) {
        const TT = new RT((TT => {
          (0, rT.h)("render", TT)
        }), (() => performance.now()));
        (0, rT.g)("render", (() => TT.dump())), ST = TT
      }
      return ST
    }

    function DT(TT) {
      AT().line(TT)
    }

    function MT(TT) {
      AT().keep(TT)
    }

    function uT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return TT.length <= wT ? TT : `${TT.slice(0,wT)}... (${TT.length-wT} more characters)`
    }

    function fT(TT, wT, NT, dT, yT, rT) {
      const xT = FT.J.pendingCheck;
      if (null === xT) return;
      const YT = "undefined" !== typeof WebGL2RenderingContext && TT instanceof WebGL2RenderingContext,
        GT = {
          gl: TT,
          program: NT,
          call: dT,
          Am: yT,
          instances: rT,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (xT.draws.push(GT), YT) try {
        const dT = function(TT) {
          const wT = [],
            NT = new Map,
            dT = Math.min(16, TT.getParameter(FT.h.MAX_VERTEX_ATTRIBS));
          for (let yT = 0; yT < dT; yT++) {
            if (!TT.getVertexAttrib(yT, FT.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const dT = TT.getVertexAttrib(yT, FT.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              rT = TT.getVertexAttribOffset(yT, FT.h.VERTEX_ATTRIB_ARRAY_POINTER),
              xT = TT.getVertexAttrib(yT, FT.h.VERTEX_ATTRIB_ARRAY_STRIDE),
              YT = TT.getVertexAttrib(yT, FT.h.VERTEX_ATTRIB_ARRAY_SIZE),
              GT = TT.getVertexAttrib(yT, FT.h.VERTEX_ATTRIB_ARRAY_TYPE),
              oT = "VERTEX_ATTRIB_ARRAY_INTEGER" in TT && TT.getVertexAttrib(yT, FT.h.VERTEX_ATTRIB_ARRAY_INTEGER),
              VT = "VERTEX_ATTRIB_ARRAY_DIVISOR" in TT ? TT.getVertexAttrib(yT, FT.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            NT.set(yT, {
              buffer: dT,
              offset: rT,
              stride: xT
            }), wT.push(`@${yT} buf#${(0,FT.L)(dT)} +${rT} stride ${xT} ${YT}x0x${GT.toString(16)}${oT?" int":""} div ${VT}`)
          }
          return {
            lines: wT,
            byLocation: NT
          }
        }(TT);
        if (GT.attributes = dT.lines, "inst" === NT.terrain) {
          const {
            group: yT,
            chunk: YT
          } = function(TT, wT, NT) {
            const dT = wT.get(FT.b),
              yT = TT.getVertexAttrib(FT.b, FT.h.CURRENT_VERTEX_ATTRIB),
              rT = dT ? `+${dT.offset}` : yT ? Array.from(yT).slice(0, 3).join(",") : "?";
            let xT = NT.groups.get(rT);
            return void 0 === xT && (xT = NT.groups.size, NT.groups.set(rT, xT)), {
              group: xT,
              chunk: rT
            }
          }(TT, dT.byLocation, xT);
          GT.group = yT, GT.chunk = YT;
          for (const TT of [FT.z, FT.m]) {
            var oT;
            const wT = null === (oT = dT.byLocation.get(TT)) || void 0 === oT ? void 0 : oT.buffer;
            wT && GT.pages.push({
              kind: "buf",
              buffer: wT
            })
          }! function(TT, wT, NT, dT, yT, rT, xT) {
            const YT = dT.get(FT.z),
              GT = xT.parts.get(rT);
            if (void 0 === GT && xT.parts.size >= FT.p) return;
            const oT = Math.min(yT, FT.v, FT.q - (null !== GT && void 0 !== GT ? GT : 0));
            if (null === YT || void 0 === YT || !YT.buffer || oT <= 0) return;
            const VT = kT(TT, wT, NT);
            if (!VT) return;
            const hT = YT.stride || 12,
              mT = gT(TT, YT.buffer, YT.offset, (oT - 1) * hT + 12),
              WT = new DataView(mT.buffer),
              BT = function(TT, wT) {
                const NT = function(TT) {
                    const wT = ET.get(TT);
                    if (void 0 !== wT && (null === wT || TT.isProgram(wT))) return wT;
                    FT.J.inProbe = !0;
                    let NT = null;
                    try {
                      NT = XT(TT, eT, LT, "fed", "the record feed")
                    } finally {
                      FT.J.inProbe = !1
                    }
                    return ET.set(TT, NT), NT
                  }(TT),
                  dT = NT ? bT(TT, NT, wT, (() => {
                    TT.drawArraysInstanced(FT.h.POINTS, 0, 1, wT)
                  }), "decode probe input (the record feed)") : null;
                return dT ? new Uint32Array(dT.buffer) : null
              }(TT, oT);
            BT || xT.fed.failed++;
            const RT = bT(TT, VT, 4 * oT, (() => {
              TT.drawArraysInstanced(FT.h.POINTS, 0, 4, oT)
            }));
            if (!RT) return;
            xT.parts.set(rT, (null !== GT && void 0 !== GT ? GT : 0) + oT);
            for (let FT = 0; FT < oT; FT++) {
              const TT = FT * hT,
                wT = [WT.getUint32(TT, !0), WT.getUint32(TT + 4, !0), WT.getUint32(TT + 8, !0)],
                NT = BT ? [BT[3 * FT], BT[3 * FT + 1], BT[3 * FT + 2]] : wT;
              BT && (xT.fed.records++, NT.some(((TT, NT) => TT !== wT[NT])) && (xT.fed.differing++, xT.fed.first.length < 8 && xT.fed.first.push(`part ${rT} instance ${FT}: fed ${NT.map(PT).join(" ")} buffer ${wT.map(PT).join(" ")}`)));
              for (let dT = 0; dT < 4; dT++) {
                const TT = 3 * (4 * FT + dT);
                xT.vertices.push({
                  record: NT,
                  slot: dT,
                  group: rT,
                  gpu: [RT[TT], RT[TT + 1], RT[TT + 2]]
                })
              }
            }
          }(TT, wT, NT, dT.byLocation, rT, yT, xT)
        } else {
          const dT = iT(TT, wT, 16),
            rT = iT(TT, wT, 8);
          for (const TT of [dT, rT]) TT && GT.pages.push({
            kind: "tex",
            texture: TT
          });
          dT && function(TT, wT, NT, dT, yT, rT) {
            if (rT.parts.size >= FT.p) return;
            const xT = kT(TT, wT, NT);
            if (!xT) return;
            let YT = 6 * FT.q;
            const GT = [];
            for (const [WT, BT] of yT) {
              const TT = Math.min(BT, YT, Math.max(6, 6 * Math.floor(FT.q / yT.length)));
              TT > 0 && (GT.push([WT, TT]), YT -= TT)
            }
            const oT = GT.reduce(((TT, wT) => {
                let [, NT] = wT;
                return TT + NT
              }), 0),
              VT = bT(TT, xT, oT, (() => {
                for (const [wT, NT] of GT) TT.drawArrays(FT.h.POINTS, wT, NT)
              }));
            if (!VT) return;
            let hT = 0;
            for (const [WT, BT] of GT) {
              const wT = Math.floor(WT / 6),
                NT = Math.floor((WT + BT - 1) / 6) - wT + 1,
                yT = cT(TT, dT, FT.g, wT, NT);
              for (let TT = WT; TT < WT + BT; TT++, hT++) {
                var mT;
                const NT = 4 * (Math.floor(TT / 6) - wT),
                  dT = [yT[NT], yT[NT + 1], yT[NT + 2]];
                rT.parts.set(yT[NT + 3], (null !== (mT = rT.parts.get(yT[NT + 3])) && void 0 !== mT ? mT : 0) + (TT % 6 === 0 ? 1 : 0)), rT.vertices.push({
                  record: dT,
                  slot: FT.d[TT % 6],
                  group: yT[NT + 3],
                  gpu: [VT[3 * hT], VT[3 * hT + 1], VT[3 * hT + 2]]
                })
              }
            }
          }(TT, wT, NT, dT, yT, xT)
        }
      } catch (VT) {
        DT(`decode probe failed on program ${(0,FT.U)(NT)}: ${String(VT)}`)
      }
    }

    function kT(TT, wT, NT) {
      if (void 0 !== NT.probe) return NT.probe && UT(TT, wT, NT.probe), NT.probe;
      NT.probe = null, FT.J.inProbe = !0;
      try {
        NT.probe = function(TT, wT) {
          return XT(TT, (0, FT.S)(wT.vertex), wT.fragment, FT.r, `program ${(0,FT.U)(wT)}'s twin`)
        }(TT, NT)
      } finally {
        FT.J.inProbe = !1
      }
      return NT.probe && UT(TT, wT, NT.probe), NT.probe
    }

    function XT(TT, wT, NT, dT, yT) {
      const rT = [TT.createShader(FT.h.VERTEX_SHADER), TT.createShader(FT.h.FRAGMENT_SHADER)],
        xT = TT.createProgram();
      if (!xT || !rT[0] || !rT[1]) return null;
      TT.shaderSource(rT[0], wT), TT.shaderSource(rT[1], NT);
      for (const GT of rT) TT.compileShader(GT), TT.attachShader(xT, GT);
      TT.transformFeedbackVaryings(xT, [dT], FT.h.INTERLEAVED_ATTRIBS), TT.linkProgram(xT);
      for (const GT of rT) TT.deleteShader(GT);
      var YT;
      return TT.getProgramParameter(xT, FT.h.LINK_STATUS) ? xT : (DT(`decode probe: ${yT} failed to link: ${uT(null!==(YT=TT.getProgramInfoLog(xT))&&void 0!==YT?YT:"",300)}`), TT.deleteProgram(xT), null)
    }

    function UT(TT, wT, NT) {
      const dT = TT.getProgramParameter(wT, FT.h.ACTIVE_UNIFORM_BLOCKS);
      for (let YT = 0; YT < dT; YT++) {
        const dT = TT.getActiveUniformBlockName(wT, YT),
          yT = null === dT ? FT.h.INVALID_INDEX : TT.getUniformBlockIndex(NT, dT);
        yT !== FT.h.INVALID_INDEX && TT.uniformBlockBinding(NT, yT, TT.getActiveUniformBlockParameter(wT, YT, FT.h.UNIFORM_BLOCK_BINDING))
      }
      const yT = TT.getParameter(FT.h.CURRENT_PROGRAM);
      TT.useProgram(NT);
      const rT = TT.getProgramParameter(wT, FT.h.ACTIVE_UNIFORMS),
        xT = TT.getActiveUniforms(wT, [...Array(rT).keys()], FT.h.UNIFORM_BLOCK_INDEX);
      for (let YT = 0; YT < rT; YT++) {
        const dT = TT.getActiveUniform(wT, YT);
        if (!dT || -1 !== xT[YT]) continue;
        const yT = dT.name.replace(/\[0\]$/, "");
        for (let rT = 0; rT < dT.size; rT++) {
          const xT = dT.size > 1 ? `${yT}[${rT}]` : dT.name,
            YT = TT.getUniformLocation(wT, xT),
            GT = TT.getUniformLocation(NT, xT);
          YT && GT && lT(TT, GT, dT.type, TT.getUniform(wT, YT))
        }
      }
      TT.useProgram(yT)
    }

    function lT(TT, wT, NT, dT) {
      const yT = ArrayBuffer.isView(dT) ? Array.from(dT) : [Number(dT)];
      switch (NT) {
        case FT.h.FLOAT:
          return void TT.uniform1f(wT, yT[0]);
        case FT.h.FLOAT_VEC2:
          return void TT.uniform2fv(wT, yT);
        case FT.h.FLOAT_VEC3:
          return void TT.uniform3fv(wT, yT);
        case FT.h.FLOAT_VEC4:
          return void TT.uniform4fv(wT, yT);
        case FT.h.FLOAT_MAT3:
          return void TT.uniformMatrix3fv(wT, !1, yT);
        case FT.h.FLOAT_MAT4:
          return void TT.uniformMatrix4fv(wT, !1, yT);
        case FT.h.UNSIGNED_INT:
          return void TT.uniform1ui(wT, yT[0]);
        case FT.h.UNSIGNED_INT_VEC2:
          return void TT.uniform2uiv(wT, yT);
        case FT.h.UNSIGNED_INT_VEC3:
          return void TT.uniform3uiv(wT, yT);
        case FT.h.UNSIGNED_INT_VEC4:
          return void TT.uniform4uiv(wT, yT);
        case FT.h.INT_VEC2:
          return void TT.uniform2iv(wT, yT);
        case FT.h.INT_VEC3:
          return void TT.uniform3iv(wT, yT);
        case FT.h.INT_VEC4:
          return void TT.uniform4iv(wT, yT);
        default:
          TT.uniform1i(wT, yT[0])
      }
    }

    function bT(TT, wT, NT, dT) {
      let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const rT = TT.getParameter(FT.h.CURRENT_PROGRAM),
        xT = TT.getParameter(FT.h.TRANSFORM_FEEDBACK_BINDING),
        YT = TT.getParameter(FT.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        GT = TT.getParameter(FT.h.COPY_READ_BUFFER_BINDING),
        oT = TT.isEnabled(FT.h.RASTERIZER_DISCARD),
        VT = TT.createTransformFeedback(),
        hT = TT.createBuffer();
      FT.J.inProbe = !0;
      try {
        const rT = TT.getError();
        rT !== FT.h.NO_ERROR && DT(`GL error 0x${rT.toString(16)} pending before the decode probe (the renderer's)`), TT.useProgram(wT), TT.bindTransformFeedback(FT.h.TRANSFORM_FEEDBACK, VT), TT.bindBuffer(FT.h.TRANSFORM_FEEDBACK_BUFFER, hT), TT.bufferData(FT.h.TRANSFORM_FEEDBACK_BUFFER, 12 * NT, FT.h.STREAM_READ), TT.bindBufferBase(FT.h.TRANSFORM_FEEDBACK_BUFFER, 0, hT), TT.enable(FT.h.RASTERIZER_DISCARD), TT.beginTransformFeedback(FT.h.POINTS), dT(), TT.endTransformFeedback(), TT.bindBufferBase(FT.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const xT = TT.getError();
        if (xT !== FT.h.NO_ERROR) return DT(`${yT}: GL error 0x${xT.toString(16)} on the feedback draw`), null;
        const YT = new Float32Array(3 * NT);
        return TT.bindBuffer(FT.h.COPY_READ_BUFFER, hT), TT.getBufferSubData(FT.h.COPY_READ_BUFFER, 0, YT), YT
      } finally {
        oT || TT.disable(FT.h.RASTERIZER_DISCARD), TT.bindTransformFeedback(FT.h.TRANSFORM_FEEDBACK, xT), TT.bindBuffer(FT.h.TRANSFORM_FEEDBACK_BUFFER, YT), TT.bindBuffer(FT.h.COPY_READ_BUFFER, GT), TT.deleteTransformFeedback(VT), TT.deleteBuffer(hT), TT.useProgram(rT), FT.J.inProbe = !1
      }
    }

    function gT(TT, wT, NT, dT) {
      const yT = TT.getParameter(FT.h.COPY_READ_BUFFER_BINDING),
        rT = new Uint8Array(dT);
      return TT.bindBuffer(FT.h.COPY_READ_BUFFER, wT), TT.getBufferSubData(FT.h.COPY_READ_BUFFER, NT, rT), TT.bindBuffer(FT.h.COPY_READ_BUFFER, yT), rT
    }
    const eT = `#version 300 es\nlayout(location = ${FT.z}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      LT = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      ET = new WeakMap;

    function iT(TT, wT, NT) {
      const dT = TT.getProgramParameter(wT, FT.h.ACTIVE_UNIFORMS),
        yT = TT.getParameter(FT.h.ACTIVE_TEXTURE);
      try {
        for (let yT = 0; yT < dT; yT++) {
          const dT = TT.getActiveUniform(wT, yT);
          if ((null === dT || void 0 === dT ? void 0 : dT.type) !== FT.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const rT = TT.getUniformLocation(wT, dT.name),
            xT = rT ? TT.getUniform(wT, rT) : -1;
          if (xT < 0) continue;
          TT.activeTexture(FT.h.TEXTURE0 + xT);
          const YT = TT.getParameter(FT.h.TEXTURE_BINDING_2D);
          if (YT && FT.F.get(YT) === NT) return YT
        }
        return null
      } finally {
        TT.activeTexture(yT)
      }
    }

    function cT(TT, wT, NT, dT, yT) {
      const rT = new Uint32Array(4 * yT),
        xT = TT.getParameter(FT.h.READ_FRAMEBUFFER_BINDING),
        YT = TT.createFramebuffer();
      TT.bindFramebuffer(FT.h.READ_FRAMEBUFFER, YT), TT.framebufferTexture2D(FT.h.READ_FRAMEBUFFER, FT.h.COLOR_ATTACHMENT0, FT.h.TEXTURE_2D, wT, 0);
      try {
        let wT = 0;
        for (; wT < yT;) {
          const xT = dT + wT,
            YT = xT % NT,
            GT = Math.min(yT - wT, NT - YT);
          TT.readPixels(YT, Math.floor(xT / NT), GT, 1, FT.h.RGBA_INTEGER, FT.h.UNSIGNED_INT, rT.subarray(4 * wT, 4 * (wT + GT))), wT += GT
        }
      } finally {
        TT.bindFramebuffer(FT.h.READ_FRAMEBUFFER, xT), TT.deleteFramebuffer(YT)
      }
      return rT
    }

    function KT(TT, wT, NT) {
      let dT = 0,
        yT = 0;
      for (let GT = 0; GT < wT.bytes.length; GT += FT.k) {
        dT++;
        const TT = Math.min(GT + FT.k, wT.bytes.length);
        WT(wT.bytes.subarray(GT, TT)) !== WT(NT.subarray(GT, TT)) && yT++
      }
      const rT = `${TT} ${wT.bytes.length} B cpu ${WT(wT.bytes).toString(16)} gpu ${WT(NT).toString(16)}, ${yT}/${dT} blocks differ${wT.missed?`, ${wT.missed} GPU-side writes uncopied`:""}`;
      if (0 === yT) return rT;
      const {
        count: xT,
        offsets: YT
      } = function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const dT = Math.min(TT.length, wT.length);
        let yT = Math.abs(TT.length - wT.length);
        const rT = [];
        for (let xT = 0; xT < dT; xT++) TT[xT] !== wT[xT] && (yT++, rT.length < NT && rT.push(xT));
        return {
          count: yT,
          offsets: rT
        }
      }(wT.bytes, NT);
      return MT([`${rT}: ${xT} bytes differ`, ...YT.map((TT => `  +${TT}: cpu ${BT(wT.bytes,TT)} | gpu ${BT(NT,TT)}`))].join("\n")), `${rT}: ${xT} bytes differ, first at ${YT.join(", ")} (context in the saved file)`
    }

    function jT(TT) {
      if (0 === TT.vertices.length) return void DT(`decode probe (${TT.reason}): no terrain draw probed (${TT.draws.length} seen)`);
      const wT = function(TT) {
          const wT = new Map;
          for (const dT of TT) {
            const TT = wT.get(dT.group);
            TT ? TT.push(dT) : wT.set(dT.group, [dT])
          }
          const NT = {
            vertices: TT.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [dT, yT] of wT) {
            const TT = new Map,
              wT = yT.map((wT => {
                const NT = VT(wT.record, wT.slot),
                  dT = [wT.gpu[0] - NT[0], wT.gpu[1] - NT[1], wT.gpu[2] - NT[2]],
                  yT = dT.map((TT => Math.round(64 * TT))).join(","),
                  rT = TT.get(yT);
                return rT ? rT.count++ : TT.set(yT, {
                  count: 1,
                  offset: dT
                }), NT
              }));
            let rT = [0, 0, 0],
              xT = 0;
            for (const NT of TT.values()) NT.count > xT && (xT = NT.count, rT = NT.offset);
            NT.translations.set(dT, rT), yT.forEach(((TT, dT) => {
              var yT;
              const xT = [wT[dT][0] + rT[0], wT[dT][1] + rT[1], wT[dT][2] + rT[2]];
              if (xT.every(((wT, NT) => {
                  return dT = TT.gpu[NT], yT = wT, Math.abs(dT - yT) <= Math.max(.001, 1e-6 * Math.abs(yT));
                  var dT, yT
                }))) return;
              NT.mismatches++, NT.byDirection[YT(TT.record[2])]++, NT.byDiagonal[GT(TT.record[2])]++;
              const oT = hT(TT.record);
              NT.byBand[oT] = (null !== (yT = NT.byBand[oT]) && void 0 !== yT ? yT : 0) + 1, NT.first.length < mT && NT.first.push({
                ...TT,
                expected: xT
              })
            }))
          }
          return NT
        }(TT.vertices),
        NT = wT.byDirection.map(((TT, wT) => TT ? `${xT[wT]} ${TT}` : "")).filter(Boolean).join(" "),
        dT = Object.entries(wT.byBand).map((TT => {
          let [wT, NT] = TT;
          return `${wT}: ${NT}`
        })).join(" ");
      if (DT(`decode probe (${TT.reason}): ${wT.mismatches}/${wT.vertices} vertices differ from the CPU decode over ${TT.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (wT.mismatches ? ` by direction [${NT}] diagonal [0: ${wT.byDiagonal[0]} 1: ${wT.byDiagonal[1]}] extent [${dT}]` : "")), TT.fed.records > 0 || TT.fed.failed > 0) {
        DT(`decode probe input: ${TT.fed.differing}/${TT.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (TT.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (TT.fed.failed ? `; the feed failed on ${TT.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const wT of TT.fed.first) DT(`  ${wT}`)
      }
      for (const yT of wT.first) {
        const [TT, wT, NT] = yT.record;
        DT(`  mismatch part ${yT.group} r0 ${TT.toString(16)} r1 ${wT.toString(16)} r2 ${NT.toString(16)} slot ${yT.slot} (${xT[YT(NT)]}): expected ${yT.expected.map(qT).join(",")} gpu ${yT.gpu.map(qT).join(",")}`)
      }
      MT(`decode probe translations: ${[...wT.translations].map((TT=>{let[wT,NT]=TT;return`${wT}: ${NT.map(qT).join(",")}`})).join("; ")}`)
    }

    function PT(TT) {
      return TT.toString(16)
    }

    function qT(TT) {
      return Number.isInteger(TT) ? String(TT) : TT.toFixed(3)
    }

    function zT(TT) {
      return null !== FT.J.pendingCheck ? Promise.resolve() : new Promise((wT => {
        let NT = !1;
        const dT = {
          reason: TT,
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
        FT.J.pendingCheck = dT;
        const yT = () => {
            FT.J.pendingCheck = null;
            try {
              ! function(TT) {
                DT(`draw ranges (${TT.reason}): ${TT.terrainDraws} terrain draws in the frame, the first ${TT.draws.length} here`);
                for (const wT of TT.draws) {
                  const TT = wT.Am.slice(0, 8).map((TT => {
                      let [wT, NT] = TT;
                      return `${wT}+${NT}`
                    })).join(" "),
                    NT = wT.Am.length > 8 ? ` (+${wT.Am.length-8} ranges)` : "";
                  DT(`  ${(0,FT.U)(wT.program)} ${wT.program.terrain} ${wT.call} ${TT}${NT} x${wT.instances}${wT.group>=0?` part ${wT.group} chunk ${wT.chunk}`:""} | ${wT.attributes.join(" | ")}`)
                }
              }(dT), jT(dT);
              dT.draws.some((TT => "undefined" !== typeof WebGL2RenderingContext && TT.gl instanceof WebGL2RenderingContext)) || 0 === dT.draws.length ? function(TT) {
                const wT = [],
                  NT = new Map;
                for (const dT of TT)
                  if ("undefined" !== typeof WebGL2RenderingContext && dT.gl instanceof WebGL2RenderingContext)
                    for (const TT of dT.pages) NT.set("buf" === TT.kind ? TT.buffer : TT.texture, {
                      page: TT,
                      gl: dT.gl
                    });
                for (const [dT, {
                    page: yT,
                    gl: rT
                  }] of NT) {
                  const TT = FT.V.get(dT);
                  if (!TT) {
                    wT.push(`${yT.kind}#${(0,FT.L)(dT)}: no CPU copy (${FT.J.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === yT.kind) {
                    wT.push(KT(`buf#${TT.id}`, TT, gT(rT, yT.buffer, 0, TT.bytes.length)));
                    continue
                  }
                  const NT = cT(rT, yT.texture, TT.width, 0, TT.width * TT.height),
                    xT = 16 === TT.texelBytes ? new Uint8Array(NT.buffer) : new Uint8Array(new Uint16Array(NT).buffer);
                  wT.push(KT(`tex#${TT.id} (${16===TT.texelBytes?"records":"light"})`, TT, xT))
                }
                for (const dT of wT) DT(`page readback ${dT}`)
              }(dT.draws) : DT("page readback: none on WebGL1 (no buffer readback)")
            } catch (TT) {
              DT(`check failed: ${String(TT)}`)
            }
            wT()
          },
          rT = () => {
            if (dT.draws.length > 0 && !NT) return NT = !0, void setTimeout(yT, 0);
            NT || requestAnimationFrame(rT)
          };
        requestAnimationFrame(rT), setTimeout((() => {
          NT || (NT = !0, yT())
        }), 5e3)
      }))
    }
    var sT = NT(7082);
    let aT = !1;
    const pT = new WeakMap,
      nT = new WeakMap,
      vT = new WeakMap,
      JT = {
        gl: 0,
        lost: 0
      };
    let OT = {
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
      CT = {
        buffer: 0,
        texture: 0
      },
      ZT = 0;

    function IT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (TT instanceof ArrayBuffer) return new Uint8Array(TT, wT, NT || void 0);
      if (!ArrayBuffer.isView(TT)) return null;
      const dT = "BYTES_PER_ELEMENT" in TT ? TT.BYTES_PER_ELEMENT : 1,
        yT = TT.byteOffset + wT * dT,
        rT = NT ? NT * dT : TT.byteLength - wT * dT;
      return new Uint8Array(TT.buffer, yT, Math.max(0, rT))
    }

    function tT(TT, wT) {
      const NT = function(TT) {
        switch (TT) {
          case FT.h.ARRAY_BUFFER:
            return FT.h.ARRAY_BUFFER_BINDING;
          case FT.h.ELEMENT_ARRAY_BUFFER:
            return FT.h.ELEMENT_ARRAY_BUFFER_BINDING;
          case FT.h.COPY_READ_BUFFER:
            return FT.h.COPY_READ_BUFFER_BINDING;
          case FT.h.COPY_WRITE_BUFFER:
            return FT.h.COPY_WRITE_BUFFER_BINDING;
          case FT.h.UNIFORM_BUFFER:
            return FT.h.UNIFORM_BUFFER_BINDING;
          case FT.h.PIXEL_UNPACK_BUFFER:
            return FT.h.PIXEL_UNPACK_BUFFER_BINDING;
          case FT.h.TRANSFORM_FEEDBACK_BUFFER:
            return FT.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(wT);
      return NT ? TT.getParameter(NT) : null
    }

    function QT(TT) {
      const wT = FT.V.get(TT);
      wT && (FT.J.shadowBytes -= wT.bytes.length, FT.V.delete(TT))
    }

    function HT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      QT(TT), FT.J.shadowBytes + wT > FT.C ? FT.J.uncopied++ : (FT.J.shadowBytes += wT, FT.V.set(TT, {
        id: (0, FT.L)(TT),
        bytes: new Uint8Array(wT),
        width: NT,
        height: dT,
        texelBytes: yT,
        missed: 0
      }))
    }

    function Tw(TT, wT) {
      for (const NT of ["deleteBuffer", "deleteTexture"])(0, sT.l)(TT, NT, (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return NT[0] && QT(NT[0]), (0, sT.i)(TT, this, NT)
      }));
      (0, sT.l)(TT, "shaderSource", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return NT[0] && "string" === typeof NT[1] && pT.set(NT[0], NT[1]), (0, sT.i)(TT, this, NT)
      })), (0, sT.l)(TT, "attachShader", (TT => function() {
        for (var wT, NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        const rT = dT[0],
          xT = null !== (wT = nT.get(rT)) && void 0 !== wT ? wT : [];
        return xT.push(dT[1]), nT.set(rT, xT), (0, sT.i)(TT, this, dT)
      })), (0, sT.l)(TT, "linkProgram", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = (0, sT.i)(TT, this, NT);
        return FT.J.inProbe || function(TT, wT) {
          var NT, dT, yT;
          "undefined" !== typeof HTMLCanvasElement && TT.canvas instanceof HTMLCanvasElement && function(TT) {
            if (xw.has(TT)) return;
            xw.add(TT);
            for (const wT of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) TT.addEventListener(wT, (TT => {
              JT.lost < sT.b && (JT.lost++, DT(`${wT}${"statusMessage"in TT?`: ${String(TT.statusMessage)}`:""}`))
            }))
          }(TT.canvas);
          FT.J.context ??= TT;
          const rT = null !== (NT = nT.get(wT)) && void 0 !== NT ? NT : [];
          let xT = "",
            YT = "";
          for (const VT of rT) {
            var GT;
            const TT = null !== (GT = pT.get(VT)) && void 0 !== GT ? GT : "";
            /\bgl_Position\b/.test(TT) ? xT = TT : YT = TT
          }
          const oT = {
            id: (0, FT.L)(wT),
            name: null !== (dT = null === (yT = FT.x.exec(xT)) || void 0 === yT ? void 0 : yT[1]) && void 0 !== dT ? dT : null,
            gl: TT,
            vertex: xT,
            fragment: YT,
            terrain: Nw(xT),
            checked: !1,
            firstDraw: !1
          };
          if (vT.set(wT, oT), FT.O.push([wT, oT]), null !== oT.terrain) {
            const wT = rT.map((wT => {
              var NT;
              return null !== (NT = TT.getShaderInfoLog(wT)) && void 0 !== NT ? NT : ""
            })).filter((TT => "" !== TT.trim()));
            wT.length > 0 && MT(`program ${(0,FT.U)(oT)} (${oT.terrain}) shader logs:\n${uT(wT.join("\n"))}`)
          }
        }(this, NT[0]), yT
      })), (0, sT.l)(TT, "bufferData", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = (0, sT.i)(TT, this, NT);
        if (!FT.J.inProbe) {
          const TT = tT(this, NT[0]);
          if (TT) {
            var rT, xT, YT;
            const wT = "number" === typeof NT[1] ? null : IT(NT[1], null !== (rT = NT[3]) && void 0 !== rT ? rT : 0, null !== (xT = NT[4]) && void 0 !== xT ? xT : 0);
            var GT;
            if (HT(TT, "number" === typeof NT[1] ? NT[1] : null !== (YT = null === wT || void 0 === wT ? void 0 : wT.length) && void 0 !== YT ? YT : 0), wT) null === (GT = FT.V.get(TT)) || void 0 === GT || GT.bytes.set(wT)
          }
        }
        return yT
      })), (0, sT.l)(TT, "bufferSubData", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = (0, sT.i)(TT, this, NT);
        if (!FT.J.inProbe) {
          var rT, xT;
          const TT = tT(this, NT[0]),
            wT = TT ? FT.V.get(TT) : void 0,
            dT = IT(NT[2], null !== (rT = NT[3]) && void 0 !== rT ? rT : 0, null !== (xT = NT[4]) && void 0 !== xT ? xT : 0);
          if (wT && dT) {
            const TT = NT[1];
            wT.bytes.set(dT.subarray(0, Math.max(0, wT.bytes.length - TT)), TT), ww("buffer", wT, TT, dT.length)
          }
        }
        return yT
      })), wT && ((0, sT.l)(TT, "copyBufferSubData", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = (0, sT.i)(TT, this, NT);
        if (!FT.J.inProbe) {
          const [TT, wT, dT, yT, rT] = NT, xT = tT(this, TT), YT = tT(this, wT), GT = xT ? FT.V.get(xT) : void 0, oT = YT ? FT.V.get(YT) : void 0;
          oT && (GT ? oT.bytes.set(GT.bytes.slice(dT, dT + rT), yT) : oT.missed++)
        }
        return yT
      })), (0, sT.l)(TT, "texStorage2D", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = (0, sT.i)(TT, this, NT),
          [, , rT, xT, YT] = NT;
        if (!FT.J.inProbe && (rT === FT.h.RGBA32UI || rT === FT.h.RGBA16UI)) {
          const TT = this.getParameter(FT.h.TEXTURE_BINDING_2D),
            wT = rT === FT.h.RGBA32UI ? 16 : 8;
          TT && (FT.F.set(TT, wT), HT(TT, xT * YT * wT, xT, YT, wT))
        }
        return yT
      })), (0, sT.l)(TT, "texSubImage2D", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = (0, sT.i)(TT, this, NT);
        return !FT.J.inProbe && NT.length >= 9 && NT[0] === FT.h.TEXTURE_2D && 0 === NT[1] && function(TT, wT) {
          var NT;
          const dT = TT.getParameter(FT.h.TEXTURE_BINDING_2D),
            yT = dT ? FT.V.get(dT) : void 0;
          if (!yT) return;
          const [, , rT, xT, YT, GT] = wT;
          let oT = IT(wT[8], null !== (NT = wT[9]) && void 0 !== NT ? NT : 0);
          if (null === oT && "number" === typeof wT[8]) {
            const NT = tT(TT, FT.h.PIXEL_UNPACK_BUFFER),
              dT = NT ? FT.V.get(NT) : void 0;
            oT = dT ? dT.bytes.subarray(wT[8]) : null
          }
          if (null === oT) return void yT.missed++;
          const VT = TT.getParameter(FT.h.UNPACK_ROW_LENGTH) || YT,
            hT = TT.getParameter(FT.h.UNPACK_SKIP_ROWS),
            mT = TT.getParameter(FT.h.UNPACK_SKIP_PIXELS),
            WT = yT.texelBytes;
          for (let BT = 0; BT < GT; BT++) {
            const TT = ((hT + BT) * VT + mT) * WT,
              wT = ((xT + BT) * yT.width + rT) * WT;
            yT.bytes.set(oT.subarray(TT, TT + YT * WT), wT)
          }
          ww("texture", yT, (xT * yT.width + rT) * WT, YT * GT * WT)
        }(this, NT), yT
      })), (0, sT.l)(TT, "copyTexSubImage2D", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = NT[0] === FT.h.TEXTURE_2D ? this.getParameter(FT.h.TEXTURE_BINDING_2D) : null,
          rT = yT ? FT.V.get(yT) : void 0;
        return rT && rT.missed++, (0, sT.i)(TT, this, NT)
      })));
      for (const NT of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, sT.l)(TT, NT, (TT => function() {
        for (var wT = arguments.length, dT = new Array(wT), yT = 0; yT < wT; yT++) dT[yT] = arguments[yT];
        const rT = (0, sT.i)(TT, this, dT);
        return FT.J.inProbe || yw(this, NT, dT), rT
      }));
      (0, sT.l)(TT, "getExtension", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        const yT = (0, sT.i)(TT, this, NT);
        return yT && "object" === typeof yT && function(TT, wT, NT) {
          const dT = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(wT in dT) || NT.bloxdRenderDebug) return;
          NT.bloxdRenderDebug = !0;
          for (const yT of dT[wT]) {
            const wT = NT[yT];
            "function" === typeof wT && (NT[yT] = function() {
              for (var dT = arguments.length, rT = new Array(dT), xT = 0; xT < dT; xT++) rT[xT] = arguments[xT];
              const YT = (0, sT.i)(wT, NT, rT);
              return FT.J.inProbe || yw(TT, yT, rT), YT
            })
          }
        }(this, NT[0], yT), yT
      }))
    }

    function ww(TT, wT, NT, dT) {
      CT[TT] += dT, ZT < 32 && wT.bytes.length >= 1 << 20 && (ZT++, MT(`upload ${TT} #${wT.id} +${NT} ${dT} B`))
    }

    function Nw(TT) {
      if (!TT.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(TT) || /in uvec3 _p2vs_location0\b/.test(TT) ? "inst" : "tex"
    }

    function dw(TT, wT, NT) {
      var dT;
      if (NT.checked) return;
      NT.checked = !0;
      const yT = TT.getProgramParameter(wT, FT.h.LINK_STATUS),
        rT = (null !== (dT = TT.getProgramInfoLog(wT)) && void 0 !== dT ? dT : "").trim();
      var xT;
      null === NT.terrain && yT || (DT(`program ${(0,FT.U)(NT)} ${null!==(xT=NT.terrain)&&void 0!==xT?xT:"other"} link ${yT?"ok":"FAILED"}${rT?`: ${uT(rT,300)}`:""}`), rT && MT(`program ${(0,FT.U)(NT)} link log:\n${uT(rT)}`))
    }

    function yw(TT, wT, NT) {
      var dT;
      const yT = TT.getParameter(FT.h.CURRENT_PROGRAM),
        rT = yT ? vT.get(yT) : void 0;
      if (!yT || !rT) return;
      const xT = null !== (dT = rT.terrain) && void 0 !== dT ? dT : "other",
        {
          Am: YT,
          instances: GT
        } = function(TT, wT) {
          switch (TT) {
            case "drawArrays":
              return {
                Am: [
                  [wT[1], wT[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Am: [
                  [wT[1], wT[2]]
                ], instances: wT[3]
              };
            case "drawElements":
              return {
                Am: [
                  [0, wT[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Am: [
                  [0, wT[1]]
                ], instances: wT[4]
              };
            case "multiDrawArraysWEBGL": {
              const TT = wT[1],
                NT = wT[3],
                dT = wT[2],
                yT = wT[4],
                rT = [];
              for (let xT = 0; xT < wT[5]; xT++) rT.push([TT[dT + xT], NT[yT + xT]]);
              return {
                Am: rT,
                instances: 1
              }
            }
            default:
              return {
                Am: [], instances: 0
              }
          }
        }(wT, NT),
        oT = "inst" === rT.terrain ? GT : YT.reduce(((TT, wT) => {
          let [, NT] = wT;
          return TT + NT
        }), 0) / 6;
      if (OT[xT].draws++, OT[xT].faces += oT, null === rT.terrain) return;
      if (FT.J.context = TT, !rT.firstDraw) {
        rT.firstDraw = !0, dw(TT, yT, rT), rw || (rw = !0, DT(function(TT) {
          var wT;
          const NT = TT.getParameter(FT.h.DEPTH_FUNC),
            dT = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let yT = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in TT && TT.getParameter(FT.h.DRAW_FRAMEBUFFER_BINDING)) {
            const wT = TT;
            yT = wT.getFramebufferAttachmentParameter(FT.h.DRAW_FRAMEBUFFER, FT.h.DEPTH_ATTACHMENT, FT.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(wT.getFramebufferAttachmentParameter(FT.h.DRAW_FRAMEBUFFER,FT.h.DEPTH_ATTACHMENT,FT.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(wT.getFramebufferAttachmentParameter(FT.h.DRAW_FRAMEBUFFER,FT.h.DEPTH_ATTACHMENT,FT.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const rT = TT.getParameter(FT.h.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(wT=dT[NT])&&void 0!==wT?wT:`0x${NT.toString(16)}`} clear ${rT}${516===NT||518===NT?" (reverse-Z)":""}, samples ${String(TT.getParameter(FT.h.SAMPLES))}, ${yT}`
        }(TT)));
        const NT = TT.getError();
        NT !== FT.h.NO_ERROR && JT.gl < sT.b && (JT.gl++, DT(`GL error 0x${NT.toString(16)} after program ${(0,FT.U)(rT)}'s first terrain draw (${wT})`))
      }
      const VT = FT.J.pendingCheck;
      null !== VT && (VT.terrainDraws++, VT.draws.length < sT.f && fT(TT, yT, rT, wT, YT, GT))
    }
    let rw = !1;
    const xw = new WeakSet;
    var Yw = NT(6457),
      Gw = NT(7091);
    const ow = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Vw = !1;
    const hw = new WeakSet,
      mw = new WeakMap,
      Ww = new WeakMap,
      Bw = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let Fw = 0,
      Rw = !1,
      Sw = null,
      Aw = {
        draws: 0,
        faces: 0
      };

    function Dw(TT) {
      const wT = globalThis[TT];
      return null === wT || void 0 === wT ? void 0 : wT.prototype
    }

    function Mw(TT) {
      return TT && "function" === typeof TT[Symbol.iterator] ? [...TT].sort().join(" ") : ""
    }

    function uw(TT, wT) {
      const NT = null !== TT && void 0 !== TT ? TT : {},
        dT = null !== wT && void 0 !== wT ? wT : Object.keys(Object.getPrototypeOf(NT)).concat(Object.keys(NT));
      return [...new Set(dT)].filter((TT => "number" === typeof NT[TT])).map((TT => `${TT} ${String(NT[TT])}`)).join(", ")
    }

    function fw(TT, wT) {
      var NT;
      const dT = null !== (NT = wT.vertex) && void 0 !== NT ? NT : {};
      if (dT.module && hw.has(dT.module)) {
        var yT;
        const NT = String(null !== (yT = dT.entryPoint) && void 0 !== yT ? yT : "");
        if (NT.startsWith("vs_packed") && mw.set(TT, NT), !Rw) {
          var rT, xT, YT, GT, oT;
          Rw = !0;
          const TT = null !== (rT = wT.depthStencil) && void 0 !== rT ? rT : {},
            dT = null !== (xT = wT.multisample) && void 0 !== xT ? xT : {},
            yT = String(null !== (YT = TT.depthCompare) && void 0 !== YT ? YT : "");
          DT(`WebGPU terrain pipeline ${NT}: depth ${String(null!==(GT=TT.format)&&void 0!==GT?GT:"none")} ${yT}${yT.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(oT=dT.count)&&void 0!==oT?oT:1)}`)
        }
      }
    }

    function kw(TT) {
      (0, sT.l)(TT, "setPipeline", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return Ww.set(this, NT[0]), (0, sT.i)(TT, this, NT)
      }));
      for (const wT of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, sT.l)(TT, wT, (TT => function() {
        const NT = Ww.get(this),
          dT = NT ? mw.get(NT) : void 0;
        for (var yT = arguments.length, rT = new Array(yT), xT = 0; xT < yT; xT++) rT[xT] = arguments[xT];
        return void 0 !== dT && Xw(wT, dT, rT), (0, sT.i)(TT, this, rT)
      }))
    }

    function Xw(TT, wT, NT) {
      var dT;
      (Aw.draws++, "draw" === TT || "drawIndexed" === TT) && (Aw.faces += NT[0] * (null !== (dT = NT[1]) && void 0 !== dT ? dT : 1) / 6);
      if (null !== Sw && Sw.length < sT.f) {
        const dT = ("draw" === TT ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === TT ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((wT, dT) => {
          const yT = TT.endsWith("Indirect") ? NT[1] : NT[dT];
          return `${wT} ${String(null!==yT&&void 0!==yT?yT:"instances"===wT?1:0)}`
        }));
        Sw.push(`  ${wT} ${TT} ${dT.join(" ")}`)
      }
    }

    function Uw() {
      if (Vw || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Vw = !0, (0, sT.l)(Dw("GPU"), "requestAdapter", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return (0, sT.i)(TT, this, NT).then((TT => {
          var wT;
          TT ? function(TT) {
            var wT;
            const NT = null !== (wT = TT.info) && void 0 !== wT ? wT : {};
            DT(`WebGPU adapter ${["vendor","architecture","device","description"].map((TT=>{var wT;return`${TT} "${String(null!==(wT=NT[TT])&&void 0!==wT?wT:"")}"`})).join(" ")}${TT.isFallbackAdapter?" (fallback)":""}`), DT(`WebGPU adapter features ${Mw(TT.features)}`), DT(`WebGPU adapter limits ${uw(TT.limits,ow)}`), MT(`WebGPU adapter all limits ${uw(TT.limits,null)}`)
          }(TT) : DT(`WebGPU requestAdapter(${JSON.stringify(null!==(wT=NT[0])&&void 0!==wT?wT:{})}) gave none`);
          return TT
        }))
      })), (0, sT.l)(Dw("GPUAdapter"), "requestDevice", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return (0, sT.i)(TT, this, NT).then((TT => (function(TT) {
          DT(`WebGPU device features ${Mw(TT.features)}`), DT(`WebGPU device limits ${uw(TT.limits,ow)}`), TT.addEventListener("uncapturederror", (TT => {
            if (Bw.uncaptured < sT.b) {
              var wT, NT, dT;
              Bw.uncaptured++;
              const yT = TT.error;
              DT(`WebGPU uncaptured ${null!==(wT=null===yT||void 0===yT||null===(NT=yT.constructor)||void 0===NT?void 0:NT.name)&&void 0!==wT?wT:"error"}: ${uT(String(null!==(dT=null===yT||void 0===yT?void 0:yT.message)&&void 0!==dT?dT:""),600)}`)
            }
          }));
          const wT = TT.lost;
          null === wT || void 0 === wT || wT.then((TT => {
            var wT;
            DT(`WebGPU device lost (${String(TT.reason)}): ${uT(String(null!==(wT=TT.message)&&void 0!==wT?wT:""),600)}`)
          }))
        }(TT), TT)), (TT => {
          throw DT(`WebGPU requestDevice failed: ${String(TT)}`), TT
        }))
      }));
      const TT = Dw("GPUDevice");
      (0, sT.l)(TT, "createShaderModule", (TT => function() {
        for (var wT, NT, dT = arguments.length, yT = new Array(dT), rT = 0; rT < dT; rT++) yT[rT] = arguments[rT];
        const xT = (0, sT.i)(TT, this, yT);
        return function(TT, wT) {
          const NT = wT.includes("decodeQuad");
          NT && hw.add(TT);
          const dT = TT.getCompilationInfo;
          null === dT || void 0 === dT || dT.call(TT).then((TT => {
            if (0 === TT.messages.length && !NT) return;
            const wT = {};
            for (const NT of TT.messages) {
              var dT;
              wT[String(NT.type)] = (null !== (dT = wT[String(NT.type)]) && void 0 !== dT ? dT : 0) + 1
            }
            const yT = TT.messages.map((TT => `${String(TT.type)} ${String(TT.lineNum)}:${String(TT.linePos)} ${String(TT.message)}`)).join("\n");
            Bw.compile < sT.b && (Bw.compile++, DT(`WebGPU ${NT?"terrain ":""}shader module compiled: ${JSON.stringify(wT)}${yT?` first: ${uT(yT.split("\n")[0],300)}`:""}`)), yT && MT(`WebGPU shader module messages:\n${uT(yT)}`)
          }))
        }(xT, String(null !== (wT = (null !== (NT = yT[0]) && void 0 !== NT ? NT : {}).code) && void 0 !== wT ? wT : "")), xT
      })), (0, sT.l)(TT, "createRenderPipeline", (TT => function() {
        for (var wT, NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        const rT = (0, sT.i)(TT, this, dT);
        return fw(rT, null !== (wT = dT[0]) && void 0 !== wT ? wT : {}), rT
      })), (0, sT.l)(TT, "createRenderPipelineAsync", (TT => function() {
        for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
        return (0, sT.i)(TT, this, NT).then((TT => {
          var wT;
          return fw(TT, null !== (wT = NT[0]) && void 0 !== wT ? wT : {}), TT
        }), (TT => {
          var wT;
          throw function(TT, wT) {
            var NT, dT, yT;
            if (Bw.rejected >= sT.b) return;
            Bw.rejected++;
            const {
              reason: rT,
              message: xT
            } = null !== wT && void 0 !== wT ? wT : {}, YT = String(null !== (NT = (null !== (dT = TT.vertex) && void 0 !== dT ? dT : {}).entryPoint) && void 0 !== NT ? NT : "");
            DT(`WebGPU pipeline "${String(null!==(yT=TT.label)&&void 0!==yT?yT:"")}" ${YT} rejected (${String(null!==rT&&void 0!==rT?rT:"no reason")}): ${uT(String(null!==xT&&void 0!==xT?xT:wT),600)}`)
          }(null !== (wT = NT[0]) && void 0 !== wT ? wT : {}, TT), TT
        }))
      })), (0, sT.l)(Dw("GPUCanvasContext"), "configure", (TT => function() {
        for (var wT, NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
        const rT = null !== (wT = dT[0]) && void 0 !== wT ? wT : {};
        var xT, YT;
        Fw++ < 3 && DT(`WebGPU canvas ${String(rT.format)} ${String(null!==(xT=rT.colorSpace)&&void 0!==xT?xT:"srgb")} alpha ${String(null!==(YT=rT.alphaMode)&&void 0!==YT?YT:"opaque")}`);
        return (0, sT.i)(TT, this, dT)
      })), kw(Dw("GPURenderPassEncoder")), kw(Dw("GPURenderBundleEncoder"))
    }
    const lw = 1e4,
      bw = 6e4,
      gw = 5e3,
      ew = 3e3,
      Lw = 100;
    let Ew = null,
      iw = !1,
      Kw = {
        ...Yw.e
      },
      jw = !1,
      Pw = null,
      qw = 0,
      zw = () => {};
    const sw = new Promise((TT => {
      zw = TT
    }));

    function aw() {
      var TT;
      iw || (iw = !0, Kw = Object.assign(window.bloxdRenderDebug ??= {
        ...Yw.e
      }, {
        faceCull: "0" === (0, rT.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (TT = (0, rT.k)("adrenoProbe")) && void 0 !== TT ? TT : ""
      }), DT("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), aT || "undefined" === typeof window || (aT = !0, "undefined" !== typeof WebGL2RenderingContext && Tw(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Tw(WebGLRenderingContext.prototype, !1)), Uw(), (0, rT.b)("renderProbe", (() => {
        Cw("console")
      })), Jw(), setInterval(Iw, gw))
    }

    function pw(TT) {
      var wT, NT;
      aw(), Ew = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.backend) && void 0 !== wT ? wT : null;
      const dT = `, renderer param ${null!==(NT=(0,rT.k)("renderer"))&&void 0!==NT?NT:"none"}, faceCull ${"0"===Kw.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Kw.adrenoProbe||"none"}`;
      DT(`${(0,Gw.b)(TT)}${null===TT?"":dT}`)
    }

    function nw() {
      const TT = performance.now(),
        wT = vw(sw, lw, bw).then((wT => Cw(`${Math.round((performance.now()-TT)/1e3)} s after playable${wT?"":", no terrain drawn yet"}`)));
      (0, yT.c)(DT, (async () => {
        await wT, await Pw
      }))
    }
    async function vw(TT, wT, NT) {
      const yT = (0, dT.e)(NT).then((() => !1));
      return await (0, dT.e)(wT), Promise.race([TT.then((() => !0)), yT])
    }

    function Jw() {
      requestAnimationFrame((() => {
        qw++, Jw()
      }))
    }

    function Ow() {
      var TT, wT, NT;
      if (jw) return;
      (jw = !0, DT(`renderer caps ${null!==(TT=Kw.caps)&&void 0!==TT?TT:"(not noted)"}; terrain fetch ${null!==(wT=Kw.fetch)&&void 0!==wT?wT:"(not noted)"}`), Kw.adrenoProbe) && DT(`adrenoProbe ${Kw.adrenoProbe} asked; in force (storage fetch only): ${null!==(NT=Kw.probe)&&void 0!==NT?NT:"(not noted)"}`);
      const dT = FT.J.context;
      if (dT) {
        for (const TT of function(TT) {
            var wT;
            const NT = [],
              dT = TT.getExtension("WEBGL_debug_renderer_info"),
              yT = dT ? TT.getParameter(dT.UNMASKED_VENDOR_WEBGL) : "(masked)",
              rT = dT ? TT.getParameter(dT.UNMASKED_RENDERER_WEBGL) : "(masked)";
            NT.push(`GL ${String(TT.getParameter(TT.VERSION))} | ${String(TT.getParameter(TT.SHADING_LANGUAGE_VERSION))} | ${String(TT.getParameter(TT.VENDOR))} / ${String(TT.getParameter(TT.RENDERER))}`), NT.push(`GL unmasked ${yT} / ${rT}`);
            const xT = [
              ["MAX_TEXTURE_SIZE", TT.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", TT.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", TT.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", TT.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", TT.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", TT.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", TT.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in TT && xT.push(["MAX_UNIFORM_BLOCK_SIZE", TT.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", TT.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", TT.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", TT.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), NT.push(`GL limits ${xT.map((wT=>{let[NT,dT]=wT;return`${NT} ${String(TT.getParameter(dT))}`})).join(", ")}`);
            const YT = (wT, NT) => {
              const dT = TT.getShaderPrecisionFormat(wT, TT.HIGH_FLOAT),
                yT = TT.getShaderPrecisionFormat(wT, TT.HIGH_INT);
              return `${NT} highp float ${dT?`${dT.rangeMin}/${dT.rangeMax}/${dT.precision}`:"?"} int ${yT?`${yT.rangeMin}/${yT.rangeMax}/${yT.precision}`:"?"}`
            };
            NT.push(`GL precision ${YT(TT.VERTEX_SHADER,"VS")}, ${YT(TT.FRAGMENT_SHADER,"FS")}`);
            const GT = TT.getContextAttributes();
            return NT.push(`GL context ${JSON.stringify(GT)} drawingBuffer ${TT.drawingBufferWidth}x${TT.drawingBufferHeight}${"drawingBufferFormat"in TT?` format 0x${Number(TT.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in TT?` ${String(TT.drawingBufferColorSpace)}`:""}`), NT.push(`GL extensions ${(null!==(wT=TT.getSupportedExtensions())&&void 0!==wT?wT:[]).join(" ")}`), NT
          }(dT)) DT(TT);
        ! function() {
          if (!FT.J.context) return;
          let TT = 0,
            wT = 0;
          for (const [NT, dT] of FT.O) !dT.gl.isContextLost() && dT.gl.isProgram(NT) && (wT++, dw(dT.gl, NT, dT), null !== dT.terrain && TT++);
          DT(`programs: ${wT} live of ${FT.O.length} linked, ${TT} packed terrain; CPU page copies ${Math.round(FT.J.shadowBytes/1048576)} MiB (${FT.J.uncopied} over budget)`)
        }()
      }
    }

    function Cw(TT) {
      return Pw ??= async function(TT) {
        Ow(), "webgpu" === Ew ? (Zw(), "1" === Kw.slotCheck && DT("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Kw.slotCheck = "1", await
          function(TT) {
            if (null !== Sw) return Promise.resolve();
            const wT = [];
            return Sw = wT, new Promise((NT => {
              setTimeout((() => {
                Sw = null, DT(`WebGPU draw ranges (${TT}): ${wT.length} terrain draws recorded in a second (first ${sT.f}; bundles replay without new ones)`);
                for (const TT of wT) DT(TT);
                NT()
              }), 1e3)
            }))
          }(TT), await async function() {
            if (await (0, Yw.i)(Kw, "slotCheck", ["1"], ew, Lw), "1" === Kw.slotCheck) return void DT(`slot check: no answer in ${ew} ms (only the storage fetch has one; a later answer logs on its own)`);
            Zw()
          }()) : await zT(TT);
        DT(`check (${TT}) done: bloxdDebug.save() downloads it all`)
      }(TT).catch((wT => {
        DT(`check (${TT}) failed: ${String(wT)}`)
      })).finally((() => {
        Pw = null
      })), Pw
    }

    function Zw() {
      void 0 !== Kw.slotCheck && "1" !== Kw.slotCheck && (DT(Kw.slotCheck), delete Kw.slotCheck)
    }

    function Iw() {
      const TT = TT => qw ? (TT / qw).toFixed(1) : "0",
        wT = function() {
          const TT = Aw;
          return Aw = {
            draws: 0,
            faces: 0
          }, TT
        }(),
        NT = function() {
          const TT = OT;
          return OT = {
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
          }, TT
        }(),
        dT = function() {
          const TT = CT;
          return CT = {
            buffer: 0,
            texture: 0
          }, TT
        }();
      Zw(), ("webgpu" === Ew ? wT.draws : NT.inst.draws + NT.tex.draws) > 0 && zw();
      const yT = "webgpu" === Ew ? [`terrain ${TT(wT.draws)} draws ${TT(wT.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((TT => NT[TT].draws > 0)).map((wT => `${wT} ${TT(NT[wT].draws)} draws ${TT(NT[wT].faces)} faces a frame`));
      DT(`${qw} frames: ${yT.join(", ")||"no draws"}; uploaded ${Math.round(dT.buffer/1024)} KiB to buffers, ${Math.round(dT.texture/1024)} KiB to data textures`), qw = 0
    }
  },
  7076: (TT, wT, NT) => {
    NT.d(wT, {
      C: () => BT,
      F: () => MT,
      J: () => uT,
      L: () => XT,
      O: () => AT,
      S: () => rT,
      U: () => ST,
      V: () => DT,
      b: () => GT,
      d: () => oT,
      g: () => VT,
      h: () => dT,
      k: () => FT,
      m: () => YT,
      p: () => hT,
      q: () => mT,
      r: () => yT,
      v: () => WT,
      x: () => RT,
      z: () => xT
    });
    const dT = {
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
      yT = "_vs2fs_location0";

    function rT(TT) {
      return TT.replace(`\nvec3 ${yT} = vec3(0);\n`, `\nout vec3 ${yT};\n`)
    }
    const xT = 0,
      YT = 4,
      GT = 6,
      oT = [0, 1, 2, 0, 2, 3],
      VT = 2048,
      hT = 4,
      mT = 256,
      WT = 64,
      BT = 268435456,
      FT = 65536,
      RT = /^#version [^\n]*\/\/ program (\S+)$/m;

    function ST(TT) {
      return null === TT.name ? `#${TT.id}` : `#${TT.id} ${TT.name}`
    }
    const AT = [],
      DT = new WeakMap,
      MT = new WeakMap,
      uT = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let fT = 1;
    const kT = new WeakMap;

    function XT(TT) {
      if (null === TT) return 0;
      let wT = kT.get(TT);
      return void 0 === wT && (wT = fT++, kT.set(TT, wT)), wT
    }
  },
  7082: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      f: () => rT,
      i: () => xT,
      l: () => YT
    });
    var dT = NT(7086);
    const yT = 20,
      rT = 24,
      xT = Reflect.apply;

    function YT(TT, wT, NT) {
      if (!TT) return;
      const yT = TT[wT];
      if ("function" === typeof yT) {
        const rT = NT(yT);
        TT[wT] = rT, (0, dT.m)(rT, yT)
      }
    }
  },
  7091: (TT, wT, NT) => {
    function dT(TT) {
      if (null === TT) return "backend: none picked (no renderer build)";
      const wT = TT.adapter ? `${TT.adapter.vendor}/${TT.adapter.architecture}` : "none";
      return `backend ${TT.backend}: reason ${TT.reason}, source ${TT.source}, adapter ${wT}`
    }
    NT.d(wT, {
      b: () => dT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);