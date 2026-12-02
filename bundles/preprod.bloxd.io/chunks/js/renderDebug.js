export const id = 60;
export const ids = [60];
export const modules = {
  6071: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => ZV
    });
    var tV = PV(24),
      pV = PV(32),
      fV = PV(1458),
      IV = PV(4265);
    const SV = 3e4,
      gV = 1e3;

    function jV() {
      return "visible" === document.visibilityState && "inGame" === tV.b.get("gameState") && (0, fV.v)()
    }

    function ZV(VV, XV) {
      (0, IV.s)() || function(VV, XV, PV) {
        let tV = 0;
        const pV = setInterval((() => {
          XV() && (tV += gV, tV >= VV && (clearInterval(pV), PV()))
        }), gV)
      }(SV, jV, (() => {
        XV().then((() => {
          VV(`saved for the player after ${SV/1e3} s of play`), (0, IV.E)(), pV.j.mZ("chat", {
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
  6069: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      installRenderDebug: () => oX,
      renderDebugPlayable: () => qX,
      startRenderDebug: () => hX,
      waitForDraw: () => GX
    });
    var tV = PV(2185),
      pV = PV(6071),
      fV = PV(4265);
    const IV = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function SV(VV) {
      return 7 & VV
    }

    function gV(VV) {
      return VV >>> 11 & 1
    }

    function jV(VV) {
      return [1 + (VV >>> 18 & 63), 1 + (VV >>> 24 & 63)]
    }

    function ZV(VV, XV) {
      const [PV, , tV] = VV, pV = SV(tV), fV = function(VV, XV, PV) {
        return XV + (1 === (22 >>> VV & 1) ? 4 - PV : PV) & 3
      }(pV, gV(tV), XV), IV = pV >>> 1, [ZV, cV] = jV(PV), bV = 1 === fV || 2 === fV ? ZV : 0, kV = fV >= 2 ? cV : 0, LV = [63 & PV, PV >>> 6 & 63, PV >>> 12 & 63];
      return LV[2 === IV ? 0 : 2] += bV, LV[1 === IV ? 0 : 1] += kV, LV[1] += function(VV, XV, PV) {
        const tV = XV >>> 1 !== 1;
        return (tV ? PV >= 2 : 2 === XV) ? -(VV >>> 12 & 15) / 16 : tV ? (VV >>> 24 & 15) / 16 : 0
      }(tV, pV, fV), LV
    }

    function cV(VV) {
      const XV = Math.max(...jV(VV[0]));
      return 1 === XV ? "1" : XV <= 4 ? "2-4" : XV <= 16 ? "5-16" : "17-64"
    }
    const bV = 16;

    function kV(VV) {
      let XV = 2166136261;
      for (let PV = 0; PV < VV.length; PV++) XV = Math.imul(XV ^ VV[PV], 16777619);
      return XV >>> 0
    }

    function LV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const tV = Math.max(0, XV - PV),
        pV = Math.min(VV.length, XV + PV),
        fV = [];
      for (let IV = tV; IV < pV; IV++) {
        const PV = VV[IV].toString(16).padStart(2, "0");
        fV.push(IV === XV ? `[${PV}]` : PV)
      }
      return fV.join(" ")
    }
    var TV = PV(6078);
    class wV {
      constructor(VV, XV) {
        this.print = VV, this.now = XV, this.shown = 0, this.Zg = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Pc = [], this.dropped = 0
      }
      line(VV) {
        const XV = this.now();
        if (XV - this.second >= 1e3 && (this.second = XV, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.Zg++, void this.store(VV);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${VV} (the last line here: the rest go to bloxdDebug.save())` : VV)
      }
      keep(VV) {
        this.sections++, this.store(VV)
      }
      store(VV) {
        this.Pc.push(`${new Date(Date.now()).toISOString()} ${VV}`), this.Pc.length > 2e4 && (this.Pc.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.Zg} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Pc].join("\n")
      }
    }
    let nV = null;

    function eV() {
      if (null === nV) {
        const VV = new wV((VV => {
          (0, fV.i)("render", VV)
        }), (() => performance.now()));
        (0, fV.e)("render", (() => VV.dump())), nV = VV
      }
      return nV
    }

    function sV(VV) {
      eV().line(VV)
    }

    function YV(VV) {
      eV().keep(VV)
    }

    function UV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return VV.length <= XV ? VV : `${VV.slice(0,XV)}... (${VV.length-XV} more characters)`
    }

    function CV(VV, XV, PV, tV, pV, fV) {
      const IV = TV.R.pendingCheck;
      if (null === IV) return;
      const SV = "undefined" !== typeof WebGL2RenderingContext && VV instanceof WebGL2RenderingContext,
        gV = {
          gl: VV,
          program: PV,
          call: tV,
          Lw: pV,
          instances: fV,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (IV.draws.push(gV), SV) try {
        const tV = function(VV) {
          const XV = [],
            PV = new Map,
            tV = Math.min(16, VV.getParameter(TV.p.MAX_VERTEX_ATTRIBS));
          for (let pV = 0; pV < tV; pV++) {
            if (!VV.getVertexAttrib(pV, TV.p.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const tV = VV.getVertexAttrib(pV, TV.p.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              fV = VV.getVertexAttribOffset(pV, TV.p.VERTEX_ATTRIB_ARRAY_POINTER),
              IV = VV.getVertexAttrib(pV, TV.p.VERTEX_ATTRIB_ARRAY_STRIDE),
              SV = VV.getVertexAttrib(pV, TV.p.VERTEX_ATTRIB_ARRAY_SIZE),
              gV = VV.getVertexAttrib(pV, TV.p.VERTEX_ATTRIB_ARRAY_TYPE),
              jV = "VERTEX_ATTRIB_ARRAY_INTEGER" in VV && VV.getVertexAttrib(pV, TV.p.VERTEX_ATTRIB_ARRAY_INTEGER),
              ZV = "VERTEX_ATTRIB_ARRAY_DIVISOR" in VV ? VV.getVertexAttrib(pV, TV.p.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            PV.set(pV, {
              buffer: tV,
              offset: fV,
              stride: IV
            }), XV.push(`@${pV} buf#${(0,TV.S)(tV)} +${fV} stride ${IV} ${SV}x0x${gV.toString(16)}${jV?" int":""} div ${ZV}`)
          }
          return {
            lines: XV,
            byLocation: PV
          }
        }(VV);
        if (gV.attributes = tV.lines, "inst" === PV.terrain) {
          const {
            group: pV,
            chunk: SV
          } = function(VV, XV, PV) {
            const tV = XV.get(TV.d),
              pV = VV.getVertexAttrib(TV.d, TV.p.CURRENT_VERTEX_ATTRIB),
              fV = tV ? `+${tV.offset}` : pV ? Array.from(pV).slice(0, 3).join(",") : "?";
            let IV = PV.groups.get(fV);
            return void 0 === IV && (IV = PV.groups.size, PV.groups.set(fV, IV)), {
              group: IV,
              chunk: fV
            }
          }(VV, tV.byLocation, IV);
          gV.group = pV, gV.chunk = SV;
          for (const VV of [TV.J, TV.w]) {
            var jV;
            const XV = null === (jV = tV.byLocation.get(VV)) || void 0 === jV ? void 0 : jV.buffer;
            XV && gV.pages.push({
              kind: "buf",
              buffer: XV
            })
          }! function(VV, XV, PV, tV, pV, fV, IV) {
            const SV = tV.get(TV.J),
              gV = IV.parts.get(fV);
            if (void 0 === gV && IV.parts.size >= TV.x) return;
            const jV = Math.min(pV, TV.F, TV.A - (null !== gV && void 0 !== gV ? gV : 0));
            if (null === SV || void 0 === SV || !SV.buffer || jV <= 0) return;
            const ZV = lV(VV, XV, PV);
            if (!ZV) return;
            const cV = SV.stride || 12,
              bV = rV(VV, SV.buffer, SV.offset, (jV - 1) * cV + 12),
              kV = new DataView(bV.buffer),
              LV = function(VV, XV) {
                const PV = function(VV) {
                    const XV = aV.get(VV);
                    if (void 0 !== XV && (null === XV || VV.isProgram(XV))) return XV;
                    TV.R.inProbe = !0;
                    let PV = null;
                    try {
                      PV = EV(VV, WV, dV, "fed", "the record feed")
                    } finally {
                      TV.R.inProbe = !1
                    }
                    return aV.set(VV, PV), PV
                  }(VV),
                  tV = PV ? KV(VV, PV, XV, (() => {
                    VV.drawArraysInstanced(TV.p.POINTS, 0, 1, XV)
                  }), "decode probe input (the record feed)") : null;
                return tV ? new Uint32Array(tV.buffer) : null
              }(VV, jV);
            LV || IV.fed.failed++;
            const wV = KV(VV, ZV, 4 * jV, (() => {
              VV.drawArraysInstanced(TV.p.POINTS, 0, 4, jV)
            }));
            if (!wV) return;
            IV.parts.set(fV, (null !== gV && void 0 !== gV ? gV : 0) + jV);
            for (let TV = 0; TV < jV; TV++) {
              const VV = TV * cV,
                XV = [kV.getUint32(VV, !0), kV.getUint32(VV + 4, !0), kV.getUint32(VV + 8, !0)],
                PV = LV ? [LV[3 * TV], LV[3 * TV + 1], LV[3 * TV + 2]] : XV;
              LV && (IV.fed.records++, PV.some(((VV, PV) => VV !== XV[PV])) && (IV.fed.differing++, IV.fed.first.length < 8 && IV.fed.first.push(`part ${fV} instance ${TV}: fed ${PV.map(DV).join(" ")} buffer ${XV.map(DV).join(" ")}`)));
              for (let tV = 0; tV < 4; tV++) {
                const VV = 3 * (4 * TV + tV);
                IV.vertices.push({
                  record: PV,
                  slot: tV,
                  group: fV,
                  gpu: [wV[VV], wV[VV + 1], wV[VV + 2]]
                })
              }
            }
          }(VV, XV, PV, tV.byLocation, fV, pV, IV)
        } else {
          const tV = iV(VV, XV, 16),
            fV = iV(VV, XV, 8);
          for (const VV of [tV, fV]) VV && gV.pages.push({
            kind: "tex",
            texture: VV
          });
          tV && function(VV, XV, PV, tV, pV, fV) {
            if (fV.parts.size >= TV.x) return;
            const IV = lV(VV, XV, PV);
            if (!IV) return;
            let SV = 6 * TV.A;
            const gV = [];
            for (const [kV, LV] of pV) {
              const VV = Math.min(LV, SV, Math.max(6, 6 * Math.floor(TV.A / pV.length)));
              VV > 0 && (gV.push([kV, VV]), SV -= VV)
            }
            const jV = gV.reduce(((VV, XV) => {
                let [, PV] = XV;
                return VV + PV
              }), 0),
              ZV = KV(VV, IV, jV, (() => {
                for (const [XV, PV] of gV) VV.drawArrays(TV.p.POINTS, XV, PV)
              }));
            if (!ZV) return;
            let cV = 0;
            for (const [kV, LV] of gV) {
              const XV = Math.floor(kV / 6),
                PV = Math.floor((kV + LV - 1) / 6) - XV + 1,
                pV = zV(VV, tV, TV.l, XV, PV);
              for (let VV = kV; VV < kV + LV; VV++, cV++) {
                var bV;
                const PV = 4 * (Math.floor(VV / 6) - XV),
                  tV = [pV[PV], pV[PV + 1], pV[PV + 2]];
                fV.parts.set(pV[PV + 3], (null !== (bV = fV.parts.get(pV[PV + 3])) && void 0 !== bV ? bV : 0) + (VV % 6 === 0 ? 1 : 0)), fV.vertices.push({
                  record: tV,
                  slot: TV.h[VV % 6],
                  group: pV[PV + 3],
                  gpu: [ZV[3 * cV], ZV[3 * cV + 1], ZV[3 * cV + 2]]
                })
              }
            }
          }(VV, XV, PV, tV, pV, IV)
        }
      } catch (ZV) {
        sV(`decode probe failed on program ${(0,TV.W)(PV)}: ${String(ZV)}`)
      }
    }

    function lV(VV, XV, PV) {
      if (void 0 !== PV.probe) return PV.probe && OV(VV, XV, PV.probe), PV.probe;
      PV.probe = null, TV.R.inProbe = !0;
      try {
        PV.probe = function(VV, XV) {
          return EV(VV, (0, TV.V)(XV.vertex), XV.fragment, TV.E, `program ${(0,TV.W)(XV)}'s twin`)
        }(VV, PV)
      } finally {
        TV.R.inProbe = !1
      }
      return PV.probe && OV(VV, XV, PV.probe), PV.probe
    }

    function EV(VV, XV, PV, tV, pV) {
      const fV = [VV.createShader(TV.p.VERTEX_SHADER), VV.createShader(TV.p.FRAGMENT_SHADER)],
        IV = VV.createProgram();
      if (!IV || !fV[0] || !fV[1]) return null;
      VV.shaderSource(fV[0], XV), VV.shaderSource(fV[1], PV);
      for (const gV of fV) VV.compileShader(gV), VV.attachShader(IV, gV);
      VV.transformFeedbackVaryings(IV, [tV], TV.p.INTERLEAVED_ATTRIBS), VV.linkProgram(IV);
      for (const gV of fV) VV.deleteShader(gV);
      var SV;
      return VV.getProgramParameter(IV, TV.p.LINK_STATUS) ? IV : (sV(`decode probe: ${pV} failed to link: ${UV(null!==(SV=VV.getProgramInfoLog(IV))&&void 0!==SV?SV:"",300)}`), VV.deleteProgram(IV), null)
    }

    function OV(VV, XV, PV) {
      const tV = VV.getProgramParameter(XV, TV.p.ACTIVE_UNIFORM_BLOCKS);
      for (let SV = 0; SV < tV; SV++) {
        const tV = VV.getActiveUniformBlockName(XV, SV),
          pV = null === tV ? TV.p.INVALID_INDEX : VV.getUniformBlockIndex(PV, tV);
        pV !== TV.p.INVALID_INDEX && VV.uniformBlockBinding(PV, pV, VV.getActiveUniformBlockParameter(XV, SV, TV.p.UNIFORM_BLOCK_BINDING))
      }
      const pV = VV.getParameter(TV.p.CURRENT_PROGRAM);
      VV.useProgram(PV);
      const fV = VV.getProgramParameter(XV, TV.p.ACTIVE_UNIFORMS),
        IV = VV.getActiveUniforms(XV, [...Array(fV).keys()], TV.p.UNIFORM_BLOCK_INDEX);
      for (let SV = 0; SV < fV; SV++) {
        const tV = VV.getActiveUniform(XV, SV);
        if (!tV || -1 !== IV[SV]) continue;
        const pV = tV.name.replace(/\[0\]$/, "");
        for (let fV = 0; fV < tV.size; fV++) {
          const IV = tV.size > 1 ? `${pV}[${fV}]` : tV.name,
            SV = VV.getUniformLocation(XV, IV),
            gV = VV.getUniformLocation(PV, IV);
          SV && gV && FV(VV, gV, tV.type, VV.getUniform(XV, SV))
        }
      }
      VV.useProgram(pV)
    }

    function FV(VV, XV, PV, tV) {
      const pV = ArrayBuffer.isView(tV) ? Array.from(tV) : [Number(tV)];
      switch (PV) {
        case TV.p.FLOAT:
          return void VV.uniform1f(XV, pV[0]);
        case TV.p.FLOAT_VEC2:
          return void VV.uniform2fv(XV, pV);
        case TV.p.FLOAT_VEC3:
          return void VV.uniform3fv(XV, pV);
        case TV.p.FLOAT_VEC4:
          return void VV.uniform4fv(XV, pV);
        case TV.p.FLOAT_MAT3:
          return void VV.uniformMatrix3fv(XV, !1, pV);
        case TV.p.FLOAT_MAT4:
          return void VV.uniformMatrix4fv(XV, !1, pV);
        case TV.p.UNSIGNED_INT:
          return void VV.uniform1ui(XV, pV[0]);
        case TV.p.UNSIGNED_INT_VEC2:
          return void VV.uniform2uiv(XV, pV);
        case TV.p.UNSIGNED_INT_VEC3:
          return void VV.uniform3uiv(XV, pV);
        case TV.p.UNSIGNED_INT_VEC4:
          return void VV.uniform4uiv(XV, pV);
        case TV.p.INT_VEC2:
          return void VV.uniform2iv(XV, pV);
        case TV.p.INT_VEC3:
          return void VV.uniform3iv(XV, pV);
        case TV.p.INT_VEC4:
          return void VV.uniform4iv(XV, pV);
        default:
          VV.uniform1i(XV, pV[0])
      }
    }

    function KV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const fV = VV.getParameter(TV.p.CURRENT_PROGRAM),
        IV = VV.getParameter(TV.p.TRANSFORM_FEEDBACK_BINDING),
        SV = VV.getParameter(TV.p.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        gV = VV.getParameter(TV.p.COPY_READ_BUFFER_BINDING),
        jV = VV.isEnabled(TV.p.RASTERIZER_DISCARD),
        ZV = VV.createTransformFeedback(),
        cV = VV.createBuffer();
      TV.R.inProbe = !0;
      try {
        const fV = VV.getError();
        fV !== TV.p.NO_ERROR && sV(`GL error 0x${fV.toString(16)} pending before the decode probe (the renderer's)`), VV.useProgram(XV), VV.bindTransformFeedback(TV.p.TRANSFORM_FEEDBACK, ZV), VV.bindBuffer(TV.p.TRANSFORM_FEEDBACK_BUFFER, cV), VV.bufferData(TV.p.TRANSFORM_FEEDBACK_BUFFER, 12 * PV, TV.p.STREAM_READ), VV.bindBufferBase(TV.p.TRANSFORM_FEEDBACK_BUFFER, 0, cV), VV.enable(TV.p.RASTERIZER_DISCARD), VV.beginTransformFeedback(TV.p.POINTS), tV(), VV.endTransformFeedback(), VV.bindBufferBase(TV.p.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const IV = VV.getError();
        if (IV !== TV.p.NO_ERROR) return sV(`${pV}: GL error 0x${IV.toString(16)} on the feedback draw`), null;
        const SV = new Float32Array(3 * PV);
        return VV.bindBuffer(TV.p.COPY_READ_BUFFER, cV), VV.getBufferSubData(TV.p.COPY_READ_BUFFER, 0, SV), SV
      } finally {
        jV || VV.disable(TV.p.RASTERIZER_DISCARD), VV.bindTransformFeedback(TV.p.TRANSFORM_FEEDBACK, IV), VV.bindBuffer(TV.p.TRANSFORM_FEEDBACK_BUFFER, SV), VV.bindBuffer(TV.p.COPY_READ_BUFFER, gV), VV.deleteTransformFeedback(ZV), VV.deleteBuffer(cV), VV.useProgram(fV), TV.R.inProbe = !1
      }
    }

    function rV(VV, XV, PV, tV) {
      const pV = VV.getParameter(TV.p.COPY_READ_BUFFER_BINDING),
        fV = new Uint8Array(tV);
      return VV.bindBuffer(TV.p.COPY_READ_BUFFER, XV), VV.getBufferSubData(TV.p.COPY_READ_BUFFER, PV, fV), VV.bindBuffer(TV.p.COPY_READ_BUFFER, pV), fV
    }
    const WV = `#version 300 es\nlayout(location = ${TV.J}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      dV = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      aV = new WeakMap;

    function iV(VV, XV, PV) {
      const tV = VV.getProgramParameter(XV, TV.p.ACTIVE_UNIFORMS),
        pV = VV.getParameter(TV.p.ACTIVE_TEXTURE);
      try {
        for (let pV = 0; pV < tV; pV++) {
          const tV = VV.getActiveUniform(XV, pV);
          if ((null === tV || void 0 === tV ? void 0 : tV.type) !== TV.p.UNSIGNED_INT_SAMPLER_2D) continue;
          const fV = VV.getUniformLocation(XV, tV.name),
            IV = fV ? VV.getUniform(XV, fV) : -1;
          if (IV < 0) continue;
          VV.activeTexture(TV.p.TEXTURE0 + IV);
          const SV = VV.getParameter(TV.p.TEXTURE_BINDING_2D);
          if (SV && TV.Q.get(SV) === PV) return SV
        }
        return null
      } finally {
        VV.activeTexture(pV)
      }
    }

    function zV(VV, XV, PV, tV, pV) {
      const fV = new Uint32Array(4 * pV),
        IV = VV.getParameter(TV.p.READ_FRAMEBUFFER_BINDING),
        SV = VV.createFramebuffer();
      VV.bindFramebuffer(TV.p.READ_FRAMEBUFFER, SV), VV.framebufferTexture2D(TV.p.READ_FRAMEBUFFER, TV.p.COLOR_ATTACHMENT0, TV.p.TEXTURE_2D, XV, 0);
      try {
        let XV = 0;
        for (; XV < pV;) {
          const IV = tV + XV,
            SV = IV % PV,
            gV = Math.min(pV - XV, PV - SV);
          VV.readPixels(SV, Math.floor(IV / PV), gV, 1, TV.p.RGBA_INTEGER, TV.p.UNSIGNED_INT, fV.subarray(4 * XV, 4 * (XV + gV))), XV += gV
        }
      } finally {
        VV.bindFramebuffer(TV.p.READ_FRAMEBUFFER, IV), VV.deleteFramebuffer(SV)
      }
      return fV
    }

    function uV(VV, XV, PV) {
      let tV = 0,
        pV = 0;
      for (let gV = 0; gV < XV.bytes.length; gV += TV.t) {
        tV++;
        const VV = Math.min(gV + TV.t, XV.bytes.length);
        kV(XV.bytes.subarray(gV, VV)) !== kV(PV.subarray(gV, VV)) && pV++
      }
      const fV = `${VV} ${XV.bytes.length} B cpu ${kV(XV.bytes).toString(16)} gpu ${kV(PV).toString(16)}, ${pV}/${tV} blocks differ${XV.missed?`, ${XV.missed} GPU-side writes uncopied`:""}`;
      if (0 === pV) return fV;
      const {
        count: IV,
        offsets: SV
      } = function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const tV = Math.min(VV.length, XV.length);
        let pV = Math.abs(VV.length - XV.length);
        const fV = [];
        for (let IV = 0; IV < tV; IV++) VV[IV] !== XV[IV] && (pV++, fV.length < PV && fV.push(IV));
        return {
          count: pV,
          offsets: fV
        }
      }(XV.bytes, PV);
      return YV([`${fV}: ${IV} bytes differ`, ...SV.map((VV => `  +${VV}: cpu ${LV(XV.bytes,VV)} | gpu ${LV(PV,VV)}`))].join("\n")), `${fV}: ${IV} bytes differ, first at ${SV.join(", ")} (context in the saved file)`
    }

    function vV(VV) {
      if (0 === VV.vertices.length) return void sV(`decode probe (${VV.reason}): no terrain draw probed (${VV.draws.length} seen)`);
      const XV = function(VV) {
          const XV = new Map;
          for (const tV of VV) {
            const VV = XV.get(tV.group);
            VV ? VV.push(tV) : XV.set(tV.group, [tV])
          }
          const PV = {
            vertices: VV.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [tV, pV] of XV) {
            const VV = new Map,
              XV = pV.map((XV => {
                const PV = ZV(XV.record, XV.slot),
                  tV = [XV.gpu[0] - PV[0], XV.gpu[1] - PV[1], XV.gpu[2] - PV[2]],
                  pV = tV.map((VV => Math.round(64 * VV))).join(","),
                  fV = VV.get(pV);
                return fV ? fV.count++ : VV.set(pV, {
                  count: 1,
                  offset: tV
                }), PV
              }));
            let fV = [0, 0, 0],
              IV = 0;
            for (const PV of VV.values()) PV.count > IV && (IV = PV.count, fV = PV.offset);
            PV.translations.set(tV, fV), pV.forEach(((VV, tV) => {
              var pV;
              const IV = [XV[tV][0] + fV[0], XV[tV][1] + fV[1], XV[tV][2] + fV[2]];
              if (IV.every(((XV, PV) => {
                  return tV = VV.gpu[PV], pV = XV, Math.abs(tV - pV) <= Math.max(.001, 1e-6 * Math.abs(pV));
                  var tV, pV
                }))) return;
              PV.mismatches++, PV.byDirection[SV(VV.record[2])]++, PV.byDiagonal[gV(VV.record[2])]++;
              const jV = cV(VV.record);
              PV.byBand[jV] = (null !== (pV = PV.byBand[jV]) && void 0 !== pV ? pV : 0) + 1, PV.first.length < bV && PV.first.push({
                ...VV,
                expected: IV
              })
            }))
          }
          return PV
        }(VV.vertices),
        PV = XV.byDirection.map(((VV, XV) => VV ? `${IV[XV]} ${VV}` : "")).filter(Boolean).join(" "),
        tV = Object.entries(XV.byBand).map((VV => {
          let [XV, PV] = VV;
          return `${XV}: ${PV}`
        })).join(" ");
      if (sV(`decode probe (${VV.reason}): ${XV.mismatches}/${XV.vertices} vertices differ from the CPU decode over ${VV.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (XV.mismatches ? ` by direction [${PV}] diagonal [0: ${XV.byDiagonal[0]} 1: ${XV.byDiagonal[1]}] extent [${tV}]` : "")), VV.fed.records > 0 || VV.fed.failed > 0) {
        sV(`decode probe input: ${VV.fed.differing}/${VV.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (VV.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (VV.fed.failed ? `; the feed failed on ${VV.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const XV of VV.fed.first) sV(`  ${XV}`)
      }
      for (const pV of XV.first) {
        const [VV, XV, PV] = pV.record;
        sV(`  mismatch part ${pV.group} r0 ${VV.toString(16)} r1 ${XV.toString(16)} r2 ${PV.toString(16)} slot ${pV.slot} (${IV[SV(PV)]}): expected ${pV.expected.map(BV).join(",")} gpu ${pV.gpu.map(BV).join(",")}`)
      }
      YV(`decode probe translations: ${[...XV.translations].map((VV=>{let[XV,PV]=VV;return`${XV}: ${PV.map(BV).join(",")}`})).join("; ")}`)
    }

    function DV(VV) {
      return VV.toString(16)
    }

    function BV(VV) {
      return Number.isInteger(VV) ? String(VV) : VV.toFixed(3)
    }

    function QV(VV) {
      return null !== TV.R.pendingCheck ? Promise.resolve() : new Promise((XV => {
        let PV = !1;
        const tV = {
          reason: VV,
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
        TV.R.pendingCheck = tV;
        const pV = () => {
            TV.R.pendingCheck = null;
            try {
              ! function(VV) {
                sV(`draw ranges (${VV.reason}): ${VV.terrainDraws} terrain draws in the frame, the first ${VV.draws.length} here`);
                for (const XV of VV.draws) {
                  const VV = XV.Lw.slice(0, 8).map((VV => {
                      let [XV, PV] = VV;
                      return `${XV}+${PV}`
                    })).join(" "),
                    PV = XV.Lw.length > 8 ? ` (+${XV.Lw.length-8} ranges)` : "";
                  sV(`  ${(0,TV.W)(XV.program)} ${XV.program.terrain} ${XV.call} ${VV}${PV} x${XV.instances}${XV.group>=0?` part ${XV.group} chunk ${XV.chunk}`:""} | ${XV.attributes.join(" | ")}`)
                }
              }(tV), vV(tV);
              tV.draws.some((VV => "undefined" !== typeof WebGL2RenderingContext && VV.gl instanceof WebGL2RenderingContext)) || 0 === tV.draws.length ? function(VV) {
                const XV = [],
                  PV = new Map;
                for (const tV of VV)
                  if ("undefined" !== typeof WebGL2RenderingContext && tV.gl instanceof WebGL2RenderingContext)
                    for (const VV of tV.pages) PV.set("buf" === VV.kind ? VV.buffer : VV.texture, {
                      page: VV,
                      gl: tV.gl
                    });
                for (const [tV, {
                    page: pV,
                    gl: fV
                  }] of PV) {
                  const VV = TV.X.get(tV);
                  if (!VV) {
                    XV.push(`${pV.kind}#${(0,TV.S)(tV)}: no CPU copy (${TV.R.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === pV.kind) {
                    XV.push(uV(`buf#${VV.id}`, VV, rV(fV, pV.buffer, 0, VV.bytes.length)));
                    continue
                  }
                  const PV = zV(fV, pV.texture, VV.width, 0, VV.width * VV.height),
                    IV = 16 === VV.texelBytes ? new Uint8Array(PV.buffer) : new Uint8Array(new Uint16Array(PV).buffer);
                  XV.push(uV(`tex#${VV.id} (${16===VV.texelBytes?"records":"light"})`, VV, IV))
                }
                for (const tV of XV) sV(`page readback ${tV}`)
              }(tV.draws) : sV("page readback: none on WebGL1 (no buffer readback)")
            } catch (VV) {
              sV(`check failed: ${String(VV)}`)
            }
            XV()
          },
          fV = () => {
            if (tV.draws.length > 0 && !PV) return PV = !0, void setTimeout(pV, 0);
            PV || requestAnimationFrame(fV)
          };
        requestAnimationFrame(fV), setTimeout((() => {
          PV || (PV = !0, pV())
        }), 5e3)
      }))
    }
    var oV = PV(6082);
    let hV = !1;
    const qV = new WeakMap,
      GV = new WeakMap,
      JV = new WeakMap,
      NV = {
        gl: 0,
        lost: 0
      };
    let RV = {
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
      MV = {
        buffer: 0,
        texture: 0
      },
      AV = 0;

    function yV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (VV instanceof ArrayBuffer) return new Uint8Array(VV, XV, PV || void 0);
      if (!ArrayBuffer.isView(VV)) return null;
      const tV = "BYTES_PER_ELEMENT" in VV ? VV.BYTES_PER_ELEMENT : 1,
        pV = VV.byteOffset + XV * tV,
        fV = PV ? PV * tV : VV.byteLength - XV * tV;
      return new Uint8Array(VV.buffer, pV, Math.max(0, fV))
    }

    function xV(VV, XV) {
      const PV = function(VV) {
        switch (VV) {
          case TV.p.ARRAY_BUFFER:
            return TV.p.ARRAY_BUFFER_BINDING;
          case TV.p.ELEMENT_ARRAY_BUFFER:
            return TV.p.ELEMENT_ARRAY_BUFFER_BINDING;
          case TV.p.COPY_READ_BUFFER:
            return TV.p.COPY_READ_BUFFER_BINDING;
          case TV.p.COPY_WRITE_BUFFER:
            return TV.p.COPY_WRITE_BUFFER_BINDING;
          case TV.p.UNIFORM_BUFFER:
            return TV.p.UNIFORM_BUFFER_BINDING;
          case TV.p.PIXEL_UNPACK_BUFFER:
            return TV.p.PIXEL_UNPACK_BUFFER_BINDING;
          case TV.p.TRANSFORM_FEEDBACK_BUFFER:
            return TV.p.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(XV);
      return PV ? VV.getParameter(PV) : null
    }

    function HV(VV) {
      const XV = TV.X.get(VV);
      XV && (TV.R.shadowBytes -= XV.bytes.length, TV.X.delete(VV))
    }

    function mV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      HV(VV), TV.R.shadowBytes + XV > TV.N ? TV.R.uncopied++ : (TV.R.shadowBytes += XV, TV.X.set(VV, {
        id: (0, TV.S)(VV),
        bytes: new Uint8Array(XV),
        width: PV,
        height: tV,
        texelBytes: pV,
        missed: 0
      }))
    }

    function VX(VV, XV) {
      for (const PV of ["deleteBuffer", "deleteTexture"])(0, oV.k)(VV, PV, (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return PV[0] && HV(PV[0]), (0, oV.h)(VV, this, PV)
      }));
      (0, oV.k)(VV, "shaderSource", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return PV[0] && "string" === typeof PV[1] && qV.set(PV[0], PV[1]), (0, oV.h)(VV, this, PV)
      })), (0, oV.k)(VV, "attachShader", (VV => function() {
        for (var XV, PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        const fV = tV[0],
          IV = null !== (XV = GV.get(fV)) && void 0 !== XV ? XV : [];
        return IV.push(tV[1]), GV.set(fV, IV), (0, oV.h)(VV, this, tV)
      })), (0, oV.k)(VV, "linkProgram", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = (0, oV.h)(VV, this, PV);
        return TV.R.inProbe || function(VV, XV) {
          var PV, tV, pV;
          "undefined" !== typeof HTMLCanvasElement && VV.canvas instanceof HTMLCanvasElement && function(VV) {
            if (IX.has(VV)) return;
            IX.add(VV);
            for (const XV of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) VV.addEventListener(XV, (VV => {
              NV.lost < oV.c && (NV.lost++, sV(`${XV}${"statusMessage"in VV?`: ${String(VV.statusMessage)}`:""}`))
            }))
          }(VV.canvas);
          TV.R.context ??= VV;
          const fV = null !== (PV = GV.get(XV)) && void 0 !== PV ? PV : [];
          let IV = "",
            SV = "";
          for (const ZV of fV) {
            var gV;
            const VV = null !== (gV = qV.get(ZV)) && void 0 !== gV ? gV : "";
            /\bgl_Position\b/.test(VV) ? IV = VV : SV = VV
          }
          const jV = {
            id: (0, TV.S)(XV),
            name: null !== (tV = null === (pV = TV.H.exec(IV)) || void 0 === pV ? void 0 : pV[1]) && void 0 !== tV ? tV : null,
            gl: VV,
            vertex: IV,
            fragment: SV,
            terrain: PX(IV),
            checked: !1,
            firstDraw: !1
          };
          if (JV.set(XV, jV), TV.T.push([XV, jV]), null !== jV.terrain) {
            const XV = fV.map((XV => {
              var PV;
              return null !== (PV = VV.getShaderInfoLog(XV)) && void 0 !== PV ? PV : ""
            })).filter((VV => "" !== VV.trim()));
            XV.length > 0 && YV(`program ${(0,TV.W)(jV)} (${jV.terrain}) shader logs:\n${UV(XV.join("\n"))}`)
          }
        }(this, PV[0]), pV
      })), (0, oV.k)(VV, "bufferData", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = (0, oV.h)(VV, this, PV);
        if (!TV.R.inProbe) {
          const VV = xV(this, PV[0]);
          if (VV) {
            var fV, IV, SV;
            const XV = "number" === typeof PV[1] ? null : yV(PV[1], null !== (fV = PV[3]) && void 0 !== fV ? fV : 0, null !== (IV = PV[4]) && void 0 !== IV ? IV : 0);
            var gV;
            if (mV(VV, "number" === typeof PV[1] ? PV[1] : null !== (SV = null === XV || void 0 === XV ? void 0 : XV.length) && void 0 !== SV ? SV : 0), XV) null === (gV = TV.X.get(VV)) || void 0 === gV || gV.bytes.set(XV)
          }
        }
        return pV
      })), (0, oV.k)(VV, "bufferSubData", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = (0, oV.h)(VV, this, PV);
        if (!TV.R.inProbe) {
          var fV, IV;
          const VV = xV(this, PV[0]),
            XV = VV ? TV.X.get(VV) : void 0,
            tV = yV(PV[2], null !== (fV = PV[3]) && void 0 !== fV ? fV : 0, null !== (IV = PV[4]) && void 0 !== IV ? IV : 0);
          if (XV && tV) {
            const VV = PV[1];
            XV.bytes.set(tV.subarray(0, Math.max(0, XV.bytes.length - VV)), VV), XX("buffer", XV, VV, tV.length)
          }
        }
        return pV
      })), XV && ((0, oV.k)(VV, "copyBufferSubData", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = (0, oV.h)(VV, this, PV);
        if (!TV.R.inProbe) {
          const [VV, XV, tV, pV, fV] = PV, IV = xV(this, VV), SV = xV(this, XV), gV = IV ? TV.X.get(IV) : void 0, jV = SV ? TV.X.get(SV) : void 0;
          jV && (gV ? jV.bytes.set(gV.bytes.slice(tV, tV + fV), pV) : jV.missed++)
        }
        return pV
      })), (0, oV.k)(VV, "texStorage2D", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = (0, oV.h)(VV, this, PV),
          [, , fV, IV, SV] = PV;
        if (!TV.R.inProbe && (fV === TV.p.RGBA32UI || fV === TV.p.RGBA16UI)) {
          const VV = this.getParameter(TV.p.TEXTURE_BINDING_2D),
            XV = fV === TV.p.RGBA32UI ? 16 : 8;
          VV && (TV.Q.set(VV, XV), mV(VV, IV * SV * XV, IV, SV, XV))
        }
        return pV
      })), (0, oV.k)(VV, "texSubImage2D", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = (0, oV.h)(VV, this, PV);
        return !TV.R.inProbe && PV.length >= 9 && PV[0] === TV.p.TEXTURE_2D && 0 === PV[1] && function(VV, XV) {
          var PV;
          const tV = VV.getParameter(TV.p.TEXTURE_BINDING_2D),
            pV = tV ? TV.X.get(tV) : void 0;
          if (!pV) return;
          const [, , fV, IV, SV, gV] = XV;
          let jV = yV(XV[8], null !== (PV = XV[9]) && void 0 !== PV ? PV : 0);
          if (null === jV && "number" === typeof XV[8]) {
            const PV = xV(VV, TV.p.PIXEL_UNPACK_BUFFER),
              tV = PV ? TV.X.get(PV) : void 0;
            jV = tV ? tV.bytes.subarray(XV[8]) : null
          }
          if (null === jV) return void pV.missed++;
          const ZV = VV.getParameter(TV.p.UNPACK_ROW_LENGTH) || SV,
            cV = VV.getParameter(TV.p.UNPACK_SKIP_ROWS),
            bV = VV.getParameter(TV.p.UNPACK_SKIP_PIXELS),
            kV = pV.texelBytes;
          for (let LV = 0; LV < gV; LV++) {
            const VV = ((cV + LV) * ZV + bV) * kV,
              XV = ((IV + LV) * pV.width + fV) * kV;
            pV.bytes.set(jV.subarray(VV, VV + SV * kV), XV)
          }
          XX("texture", pV, (IV * pV.width + fV) * kV, SV * gV * kV)
        }(this, PV), pV
      })), (0, oV.k)(VV, "copyTexSubImage2D", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = PV[0] === TV.p.TEXTURE_2D ? this.getParameter(TV.p.TEXTURE_BINDING_2D) : null,
          fV = pV ? TV.X.get(pV) : void 0;
        return fV && fV.missed++, (0, oV.h)(VV, this, PV)
      })));
      for (const PV of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, oV.k)(VV, PV, (VV => function() {
        for (var XV = arguments.length, tV = new Array(XV), pV = 0; pV < XV; pV++) tV[pV] = arguments[pV];
        const fV = (0, oV.h)(VV, this, tV);
        return TV.R.inProbe || pX(this, PV, tV), fV
      }));
      (0, oV.k)(VV, "getExtension", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        const pV = (0, oV.h)(VV, this, PV);
        return pV && "object" === typeof pV && function(VV, XV, PV) {
          const tV = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(XV in tV) || PV.bloxdRenderDebug) return;
          PV.bloxdRenderDebug = !0;
          for (const pV of tV[XV]) {
            const XV = PV[pV];
            "function" === typeof XV && (PV[pV] = function() {
              for (var tV = arguments.length, fV = new Array(tV), IV = 0; IV < tV; IV++) fV[IV] = arguments[IV];
              const SV = (0, oV.h)(XV, PV, fV);
              return TV.R.inProbe || pX(VV, pV, fV), SV
            })
          }
        }(this, PV[0], pV), pV
      }))
    }

    function XX(VV, XV, PV, tV) {
      MV[VV] += tV, AV < 32 && XV.bytes.length >= 1 << 20 && (AV++, YV(`upload ${VV} #${XV.id} +${PV} ${tV} B`))
    }

    function PX(VV) {
      if (!VV.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(VV) || /in uvec3 _p2vs_location0\b/.test(VV) ? "inst" : "tex"
    }

    function tX(VV, XV, PV) {
      var tV;
      if (PV.checked) return;
      PV.checked = !0;
      const pV = VV.getProgramParameter(XV, TV.p.LINK_STATUS),
        fV = (null !== (tV = VV.getProgramInfoLog(XV)) && void 0 !== tV ? tV : "").trim();
      var IV;
      null === PV.terrain && pV || (sV(`program ${(0,TV.W)(PV)} ${null!==(IV=PV.terrain)&&void 0!==IV?IV:"other"} link ${pV?"ok":"FAILED"}${fV?`: ${UV(fV,300)}`:""}`), fV && YV(`program ${(0,TV.W)(PV)} link log:\n${UV(fV)}`))
    }

    function pX(VV, XV, PV) {
      var tV;
      const pV = VV.getParameter(TV.p.CURRENT_PROGRAM),
        fV = pV ? JV.get(pV) : void 0;
      if (!pV || !fV) return;
      const IV = null !== (tV = fV.terrain) && void 0 !== tV ? tV : "other",
        {
          Lw: SV,
          instances: gV
        } = function(VV, XV) {
          switch (VV) {
            case "drawArrays":
              return {
                Lw: [
                  [XV[1], XV[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Lw: [
                  [XV[1], XV[2]]
                ], instances: XV[3]
              };
            case "drawElements":
              return {
                Lw: [
                  [0, XV[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Lw: [
                  [0, XV[1]]
                ], instances: XV[4]
              };
            case "multiDrawArraysWEBGL": {
              const VV = XV[1],
                PV = XV[3],
                tV = XV[2],
                pV = XV[4],
                fV = [];
              for (let IV = 0; IV < XV[5]; IV++) fV.push([VV[tV + IV], PV[pV + IV]]);
              return {
                Lw: fV,
                instances: 1
              }
            }
            default:
              return {
                Lw: [], instances: 0
              }
          }
        }(XV, PV),
        jV = "inst" === fV.terrain ? gV : SV.reduce(((VV, XV) => {
          let [, PV] = XV;
          return VV + PV
        }), 0) / 6;
      if (RV[IV].draws++, RV[IV].faces += jV, null === fV.terrain) return;
      if (TV.R.context = VV, !fV.firstDraw) {
        fV.firstDraw = !0, tX(VV, pV, fV), fX || (fX = !0, sV(function(VV) {
          var XV;
          const PV = VV.getParameter(TV.p.DEPTH_FUNC),
            tV = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let pV = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in VV && VV.getParameter(TV.p.DRAW_FRAMEBUFFER_BINDING)) {
            const XV = VV;
            pV = XV.getFramebufferAttachmentParameter(TV.p.DRAW_FRAMEBUFFER, TV.p.DEPTH_ATTACHMENT, TV.p.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(XV.getFramebufferAttachmentParameter(TV.p.DRAW_FRAMEBUFFER,TV.p.DEPTH_ATTACHMENT,TV.p.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(XV.getFramebufferAttachmentParameter(TV.p.DRAW_FRAMEBUFFER,TV.p.DEPTH_ATTACHMENT,TV.p.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const fV = VV.getParameter(TV.p.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(XV=tV[PV])&&void 0!==XV?XV:`0x${PV.toString(16)}`} clear ${fV}${516===PV||518===PV?" (reverse-Z)":""}, samples ${String(VV.getParameter(TV.p.SAMPLES))}, ${pV}`
        }(VV)));
        const PV = VV.getError();
        PV !== TV.p.NO_ERROR && NV.gl < oV.c && (NV.gl++, sV(`GL error 0x${PV.toString(16)} after program ${(0,TV.W)(fV)}'s first terrain draw (${XV})`))
      }
      const ZV = TV.R.pendingCheck;
      null !== ZV && (ZV.terrainDraws++, ZV.draws.length < oV.g && CV(VV, pV, fV, XV, SV, gV))
    }
    let fX = !1;
    const IX = new WeakSet;
    var SX = PV(5821),
      gX = PV(6088);
    const jX = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let ZX = !1;
    const cX = new WeakSet,
      bX = new WeakMap,
      kX = new WeakMap,
      LX = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let TX = 0,
      wX = !1,
      nX = null,
      eX = {
        draws: 0,
        faces: 0
      };

    function sX(VV) {
      const XV = globalThis[VV];
      return null === XV || void 0 === XV ? void 0 : XV.prototype
    }

    function YX(VV) {
      return VV && "function" === typeof VV[Symbol.iterator] ? [...VV].sort().join(" ") : ""
    }

    function UX(VV, XV) {
      const PV = null !== VV && void 0 !== VV ? VV : {},
        tV = null !== XV && void 0 !== XV ? XV : Object.keys(Object.getPrototypeOf(PV)).concat(Object.keys(PV));
      return [...new Set(tV)].filter((VV => "number" === typeof PV[VV])).map((VV => `${VV} ${String(PV[VV])}`)).join(", ")
    }

    function CX(VV, XV) {
      var PV;
      const tV = null !== (PV = XV.vertex) && void 0 !== PV ? PV : {};
      if (tV.module && cX.has(tV.module)) {
        var pV;
        const PV = String(null !== (pV = tV.entryPoint) && void 0 !== pV ? pV : "");
        if (PV.startsWith("vs_packed") && bX.set(VV, PV), !wX) {
          var fV, IV, SV, gV, jV;
          wX = !0;
          const VV = null !== (fV = XV.depthStencil) && void 0 !== fV ? fV : {},
            tV = null !== (IV = XV.multisample) && void 0 !== IV ? IV : {},
            pV = String(null !== (SV = VV.depthCompare) && void 0 !== SV ? SV : "");
          sV(`WebGPU terrain pipeline ${PV}: depth ${String(null!==(gV=VV.format)&&void 0!==gV?gV:"none")} ${pV}${pV.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(jV=tV.count)&&void 0!==jV?jV:1)}`)
        }
      }
    }

    function lX(VV) {
      (0, oV.k)(VV, "setPipeline", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return kX.set(this, PV[0]), (0, oV.h)(VV, this, PV)
      }));
      for (const XV of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, oV.k)(VV, XV, (VV => function() {
        const PV = kX.get(this),
          tV = PV ? bX.get(PV) : void 0;
        for (var pV = arguments.length, fV = new Array(pV), IV = 0; IV < pV; IV++) fV[IV] = arguments[IV];
        return void 0 !== tV && EX(XV, tV, fV), (0, oV.h)(VV, this, fV)
      }))
    }

    function EX(VV, XV, PV) {
      var tV;
      (eX.draws++, "draw" === VV || "drawIndexed" === VV) && (eX.faces += PV[0] * (null !== (tV = PV[1]) && void 0 !== tV ? tV : 1) / 6);
      if (null !== nX && nX.length < oV.g) {
        const tV = ("draw" === VV ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === VV ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((XV, tV) => {
          const pV = VV.endsWith("Indirect") ? PV[1] : PV[tV];
          return `${XV} ${String(null!==pV&&void 0!==pV?pV:"instances"===XV?1:0)}`
        }));
        nX.push(`  ${XV} ${VV} ${tV.join(" ")}`)
      }
    }

    function OX() {
      if (ZX || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      ZX = !0, (0, oV.k)(sX("GPU"), "requestAdapter", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return (0, oV.h)(VV, this, PV).then((VV => {
          var XV;
          VV ? function(VV) {
            var XV;
            const PV = null !== (XV = VV.info) && void 0 !== XV ? XV : {};
            sV(`WebGPU adapter ${["vendor","architecture","device","description"].map((VV=>{var XV;return`${VV} "${String(null!==(XV=PV[VV])&&void 0!==XV?XV:"")}"`})).join(" ")}${VV.isFallbackAdapter?" (fallback)":""}`), sV(`WebGPU adapter features ${YX(VV.features)}`), sV(`WebGPU adapter limits ${UX(VV.limits,jX)}`), YV(`WebGPU adapter all limits ${UX(VV.limits,null)}`)
          }(VV) : sV(`WebGPU requestAdapter(${JSON.stringify(null!==(XV=PV[0])&&void 0!==XV?XV:{})}) gave none`);
          return VV
        }))
      })), (0, oV.k)(sX("GPUAdapter"), "requestDevice", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return (0, oV.h)(VV, this, PV).then((VV => (function(VV) {
          sV(`WebGPU device features ${YX(VV.features)}`), sV(`WebGPU device limits ${UX(VV.limits,jX)}`), VV.addEventListener("uncapturederror", (VV => {
            if (LX.uncaptured < oV.c) {
              var XV, PV, tV;
              LX.uncaptured++;
              const pV = VV.error;
              sV(`WebGPU uncaptured ${null!==(XV=null===pV||void 0===pV||null===(PV=pV.constructor)||void 0===PV?void 0:PV.name)&&void 0!==XV?XV:"error"}: ${UV(String(null!==(tV=null===pV||void 0===pV?void 0:pV.message)&&void 0!==tV?tV:""),600)}`)
            }
          }));
          const XV = VV.lost;
          null === XV || void 0 === XV || XV.then((VV => {
            var XV;
            sV(`WebGPU device lost (${String(VV.reason)}): ${UV(String(null!==(XV=VV.message)&&void 0!==XV?XV:""),600)}`)
          }))
        }(VV), VV)), (VV => {
          throw sV(`WebGPU requestDevice failed: ${String(VV)}`), VV
        }))
      }));
      const VV = sX("GPUDevice");
      (0, oV.k)(VV, "createShaderModule", (VV => function() {
        for (var XV, PV, tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
        const IV = (0, oV.h)(VV, this, pV);
        return function(VV, XV) {
          const PV = XV.includes("decodeQuad");
          PV && cX.add(VV);
          const tV = VV.getCompilationInfo;
          null === tV || void 0 === tV || tV.call(VV).then((VV => {
            if (0 === VV.messages.length && !PV) return;
            const XV = {};
            for (const PV of VV.messages) {
              var tV;
              XV[String(PV.type)] = (null !== (tV = XV[String(PV.type)]) && void 0 !== tV ? tV : 0) + 1
            }
            const pV = VV.messages.map((VV => `${String(VV.type)} ${String(VV.lineNum)}:${String(VV.linePos)} ${String(VV.message)}`)).join("\n");
            LX.compile < oV.c && (LX.compile++, sV(`WebGPU ${PV?"terrain ":""}shader module compiled: ${JSON.stringify(XV)}${pV?` first: ${UV(pV.split("\n")[0],300)}`:""}`)), pV && YV(`WebGPU shader module messages:\n${UV(pV)}`)
          }))
        }(IV, String(null !== (XV = (null !== (PV = pV[0]) && void 0 !== PV ? PV : {}).code) && void 0 !== XV ? XV : "")), IV
      })), (0, oV.k)(VV, "createRenderPipeline", (VV => function() {
        for (var XV, PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        const fV = (0, oV.h)(VV, this, tV);
        return CX(fV, null !== (XV = tV[0]) && void 0 !== XV ? XV : {}), fV
      })), (0, oV.k)(VV, "createRenderPipelineAsync", (VV => function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return (0, oV.h)(VV, this, PV).then((VV => {
          var XV;
          return CX(VV, null !== (XV = PV[0]) && void 0 !== XV ? XV : {}), VV
        }), (VV => {
          var XV;
          throw function(VV, XV) {
            var PV, tV, pV;
            if (LX.rejected >= oV.c) return;
            LX.rejected++;
            const {
              reason: fV,
              message: IV
            } = null !== XV && void 0 !== XV ? XV : {}, SV = String(null !== (PV = (null !== (tV = VV.vertex) && void 0 !== tV ? tV : {}).entryPoint) && void 0 !== PV ? PV : "");
            sV(`WebGPU pipeline "${String(null!==(pV=VV.label)&&void 0!==pV?pV:"")}" ${SV} rejected (${String(null!==fV&&void 0!==fV?fV:"no reason")}): ${UV(String(null!==IV&&void 0!==IV?IV:XV),600)}`)
          }(null !== (XV = PV[0]) && void 0 !== XV ? XV : {}, VV), VV
        }))
      })), (0, oV.k)(sX("GPUCanvasContext"), "configure", (VV => function() {
        for (var XV, PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
        const fV = null !== (XV = tV[0]) && void 0 !== XV ? XV : {};
        var IV, SV;
        TX++ < 3 && sV(`WebGPU canvas ${String(fV.format)} ${String(null!==(IV=fV.colorSpace)&&void 0!==IV?IV:"srgb")} alpha ${String(null!==(SV=fV.alphaMode)&&void 0!==SV?SV:"opaque")}`);
        return (0, oV.h)(VV, this, tV)
      })), lX(sX("GPURenderPassEncoder")), lX(sX("GPURenderBundleEncoder"))
    }
    const FX = 1e4,
      KX = 6e4,
      rX = 5e3,
      WX = 3e3,
      dX = 100;
    let aX = null,
      iX = !1,
      zX = {
        ...SX.e
      },
      uX = !1,
      vX = null,
      DX = 0,
      BX = () => {};
    const QX = new Promise((VV => {
      BX = VV
    }));

    function oX() {
      var VV;
      iX || (iX = !0, zX = Object.assign(window.bloxdRenderDebug ??= {
        ...SX.e
      }, {
        faceCull: "0" === (0, fV.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (VV = (0, fV.k)("adrenoProbe")) && void 0 !== VV ? VV : ""
      }), sV("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), hV || "undefined" === typeof window || (hV = !0, "undefined" !== typeof WebGL2RenderingContext && VX(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && VX(WebGLRenderingContext.prototype, !1)), OX(), (0, fV.c)("renderProbe", (() => {
        RX("console")
      })), JX(), setInterval(AX, rX))
    }

    function hX(VV) {
      var XV, PV;
      oX(), aX = null !== (XV = null === VV || void 0 === VV ? void 0 : VV.backend) && void 0 !== XV ? XV : null;
      const tV = `, renderer param ${null!==(PV=(0,fV.k)("renderer"))&&void 0!==PV?PV:"none"}, faceCull ${"0"===zX.faceCull?"off (whole parts)":"on"}, adrenoProbe ${zX.adrenoProbe||"none"}`;
      sV(`${(0,gX.d)(VV)}${null===VV?"":tV}`)
    }

    function qX() {
      const VV = performance.now(),
        XV = GX(QX, FX, KX).then((XV => RX(`${Math.round((performance.now()-VV)/1e3)} s after playable${XV?"":", no terrain drawn yet"}`)));
      (0, pV.b)(sV, (async () => {
        await XV, await vX
      }))
    }
    async function GX(VV, XV, PV) {
      const pV = (0, tV.e)(PV).then((() => !1));
      return await (0, tV.e)(XV), Promise.race([VV.then((() => !0)), pV])
    }

    function JX() {
      requestAnimationFrame((() => {
        DX++, JX()
      }))
    }

    function NX() {
      var VV, XV, PV;
      if (uX) return;
      (uX = !0, sV(`renderer caps ${null!==(VV=zX.caps)&&void 0!==VV?VV:"(not noted)"}; terrain fetch ${null!==(XV=zX.fetch)&&void 0!==XV?XV:"(not noted)"}`), zX.adrenoProbe) && sV(`adrenoProbe ${zX.adrenoProbe} asked; in force (storage fetch only): ${null!==(PV=zX.probe)&&void 0!==PV?PV:"(not noted)"}`);
      const tV = TV.R.context;
      if (tV) {
        for (const VV of function(VV) {
            var XV;
            const PV = [],
              tV = VV.getExtension("WEBGL_debug_renderer_info"),
              pV = tV ? VV.getParameter(tV.UNMASKED_VENDOR_WEBGL) : "(masked)",
              fV = tV ? VV.getParameter(tV.UNMASKED_RENDERER_WEBGL) : "(masked)";
            PV.push(`GL ${String(VV.getParameter(VV.VERSION))} | ${String(VV.getParameter(VV.SHADING_LANGUAGE_VERSION))} | ${String(VV.getParameter(VV.VENDOR))} / ${String(VV.getParameter(VV.RENDERER))}`), PV.push(`GL unmasked ${pV} / ${fV}`);
            const IV = [
              ["MAX_TEXTURE_SIZE", VV.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", VV.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", VV.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", VV.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", VV.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", VV.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", VV.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in VV && IV.push(["MAX_UNIFORM_BLOCK_SIZE", VV.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", VV.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", VV.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", VV.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), PV.push(`GL limits ${IV.map((XV=>{let[PV,tV]=XV;return`${PV} ${String(VV.getParameter(tV))}`})).join(", ")}`);
            const SV = (XV, PV) => {
              const tV = VV.getShaderPrecisionFormat(XV, VV.HIGH_FLOAT),
                pV = VV.getShaderPrecisionFormat(XV, VV.HIGH_INT);
              return `${PV} highp float ${tV?`${tV.rangeMin}/${tV.rangeMax}/${tV.precision}`:"?"} int ${pV?`${pV.rangeMin}/${pV.rangeMax}/${pV.precision}`:"?"}`
            };
            PV.push(`GL precision ${SV(VV.VERTEX_SHADER,"VS")}, ${SV(VV.FRAGMENT_SHADER,"FS")}`);
            const gV = VV.getContextAttributes();
            return PV.push(`GL context ${JSON.stringify(gV)} drawingBuffer ${VV.drawingBufferWidth}x${VV.drawingBufferHeight}${"drawingBufferFormat"in VV?` format 0x${Number(VV.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in VV?` ${String(VV.drawingBufferColorSpace)}`:""}`), PV.push(`GL extensions ${(null!==(XV=VV.getSupportedExtensions())&&void 0!==XV?XV:[]).join(" ")}`), PV
          }(tV)) sV(VV);
        ! function() {
          if (!TV.R.context) return;
          let VV = 0,
            XV = 0;
          for (const [PV, tV] of TV.T) !tV.gl.isContextLost() && tV.gl.isProgram(PV) && (XV++, tX(tV.gl, PV, tV), null !== tV.terrain && VV++);
          sV(`programs: ${XV} live of ${TV.T.length} linked, ${VV} packed terrain; CPU page copies ${Math.round(TV.R.shadowBytes/1048576)} MiB (${TV.R.uncopied} over budget)`)
        }()
      }
    }

    function RX(VV) {
      return vX ??= async function(VV) {
        NX(), "webgpu" === aX ? (MX(), "1" === zX.slotCheck && sV("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), zX.slotCheck = "1", await
          function(VV) {
            if (null !== nX) return Promise.resolve();
            const XV = [];
            return nX = XV, new Promise((PV => {
              setTimeout((() => {
                nX = null, sV(`WebGPU draw ranges (${VV}): ${XV.length} terrain draws recorded in a second (first ${oV.g}; bundles replay without new ones)`);
                for (const VV of XV) sV(VV);
                PV()
              }), 1e3)
            }))
          }(VV), await async function() {
            if (await (0, SX.h)(zX, "slotCheck", ["1"], WX, dX), "1" === zX.slotCheck) return void sV(`slot check: no answer in ${WX} ms (only the storage fetch has one; a later answer logs on its own)`);
            MX()
          }()) : await QV(VV);
        sV(`check (${VV}) done: bloxdDebug.save() downloads it all`)
      }(VV).catch((XV => {
        sV(`check (${VV}) failed: ${String(XV)}`)
      })).finally((() => {
        vX = null
      })), vX
    }

    function MX() {
      void 0 !== zX.slotCheck && "1" !== zX.slotCheck && (sV(zX.slotCheck), delete zX.slotCheck)
    }

    function AX() {
      const VV = VV => DX ? (VV / DX).toFixed(1) : "0",
        XV = function() {
          const VV = eX;
          return eX = {
            draws: 0,
            faces: 0
          }, VV
        }(),
        PV = function() {
          const VV = RV;
          return RV = {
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
          }, VV
        }(),
        tV = function() {
          const VV = MV;
          return MV = {
            buffer: 0,
            texture: 0
          }, VV
        }();
      MX(), ("webgpu" === aX ? XV.draws : PV.inst.draws + PV.tex.draws) > 0 && BX();
      const pV = "webgpu" === aX ? [`terrain ${VV(XV.draws)} draws ${VV(XV.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((VV => PV[VV].draws > 0)).map((XV => `${XV} ${VV(PV[XV].draws)} draws ${VV(PV[XV].faces)} faces a frame`));
      sV(`${DX} frames: ${pV.join(", ")||"no draws"}; uploaded ${Math.round(tV.buffer/1024)} KiB to buffers, ${Math.round(tV.texture/1024)} KiB to data textures`), DX = 0
    }
  },
  6078: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => bV,
      E: () => pV,
      F: () => kV,
      H: () => wV,
      J: () => IV,
      N: () => LV,
      Q: () => YV,
      R: () => UV,
      S: () => EV,
      T: () => eV,
      V: () => fV,
      W: () => nV,
      X: () => sV,
      d: () => gV,
      h: () => jV,
      l: () => ZV,
      p: () => tV,
      t: () => TV,
      w: () => SV,
      x: () => cV
    });
    const tV = {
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
      pV = "_vs2fs_location0";

    function fV(VV) {
      return VV.replace(`\nvec3 ${pV} = vec3(0);\n`, `\nout vec3 ${pV};\n`)
    }
    const IV = 0,
      SV = 4,
      gV = 6,
      jV = [0, 1, 2, 0, 2, 3],
      ZV = 2048,
      cV = 4,
      bV = 256,
      kV = 64,
      LV = 268435456,
      TV = 65536,
      wV = /^#version [^\n]*\/\/ program (\S+)$/m;

    function nV(VV) {
      return null === VV.name ? `#${VV.id}` : `#${VV.id} ${VV.name}`
    }
    const eV = [],
      sV = new WeakMap,
      YV = new WeakMap,
      UV = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let CV = 1;
    const lV = new WeakMap;

    function EV(VV) {
      if (null === VV) return 0;
      let XV = lV.get(VV);
      return void 0 === XV && (XV = CV++, lV.set(VV, XV)), XV
    }
  },
  6082: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      g: () => fV,
      h: () => IV,
      k: () => SV
    });
    var tV = PV(6085);
    const pV = 20,
      fV = 24,
      IV = Reflect.apply;

    function SV(VV, XV, PV) {
      if (!VV) return;
      const pV = VV[XV];
      if ("function" === typeof pV) {
        const fV = PV(pV);
        VV[XV] = fV, (0, tV.C)(fV, pV)
      }
    }
  },
  6088: (VV, XV, PV) => {
    function tV(VV) {
      if (null === VV) return "backend: none picked (no renderer build)";
      const XV = VV.adapter ? `${VV.adapter.vendor}/${VV.adapter.architecture}` : "none";
      return `backend ${VV.backend}: reason ${VV.reason}, source ${VV.source}, adapter ${XV}`
    }
    PV.d(XV, {
      d: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);