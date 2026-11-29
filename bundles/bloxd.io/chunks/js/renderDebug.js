export const id = 57;
export const ids = [57];
export const modules = {
  5429: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => cX
    });
    var fX = CX(23),
      aX = CX(27),
      nX = CX(1385),
      AX = CX(3947);
    const oX = 3e4,
      iX = 1e3;

    function LX() {
      return "visible" === document.visibilityState && "inGame" === fX.d.get("gameState") && (0, nX.r)()
    }

    function cX(XX, RX) {
      (0, AX.t)() || function(XX, RX, CX) {
        let fX = 0;
        const aX = setInterval((() => {
          RX() && (fX += iX, fX >= XX && (clearInterval(aX), CX()))
        }), iX)
      }(oX, LX, (() => {
        RX().then((() => {
          XX(`saved for the player after ${oX/1e3} s of play`), (0, AX.G)(), aX.j.ed("chat", {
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
  5421: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      installRenderDebug: () => dC,
      renderDebugPlayable: () => PC,
      startRenderDebug: () => hC,
      waitForDraw: () => GC
    });
    var fX = CX(2024),
      aX = CX(5429),
      nX = CX(3947);
    const AX = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function oX(XX) {
      return 7 & XX
    }

    function iX(XX) {
      return XX >>> 11 & 1
    }

    function LX(XX) {
      return [1 + (XX >>> 18 & 63), 1 + (XX >>> 24 & 63)]
    }

    function cX(XX, RX) {
      const [CX, , fX] = XX, aX = oX(fX), nX = function(XX, RX, CX) {
        return RX + (1 === (22 >>> XX & 1) ? 4 - CX : CX) & 3
      }(aX, iX(fX), RX), AX = aX >>> 1, [cX, dX] = LX(CX), hX = 1 === nX || 2 === nX ? cX : 0, PX = nX >= 2 ? dX : 0, GX = [63 & CX, CX >>> 6 & 63, CX >>> 12 & 63];
      return GX[2 === AX ? 0 : 2] += hX, GX[1 === AX ? 0 : 1] += PX, GX
    }

    function dX(XX) {
      const RX = Math.max(...LX(XX[0]));
      return 1 === RX ? "1" : RX <= 4 ? "2-4" : RX <= 16 ? "5-16" : "17-64"
    }
    const hX = 16;

    function PX(XX) {
      let RX = 2166136261;
      for (let CX = 0; CX < XX.length; CX++) RX = Math.imul(RX ^ XX[CX], 16777619);
      return RX >>> 0
    }

    function GX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const fX = Math.max(0, RX - CX),
        aX = Math.min(XX.length, RX + CX),
        nX = [];
      for (let AX = fX; AX < aX; AX++) {
        const CX = XX[AX].toString(16).padStart(2, "0");
        nX.push(AX === RX ? `[${CX}]` : CX)
      }
      return nX.join(" ")
    }
    const NX = {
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
      eX = "_vs2fs_location0";
    const bX = 0,
      QX = 4,
      TX = 6,
      uX = [0, 1, 2, 0, 2, 3],
      jX = 2048,
      SX = 4,
      zX = 256,
      WX = 64,
      ZX = 268435456,
      JX = 65536,
      pX = /^#version [^\n]*\/\/ program (\S+)$/m;

    function BX(XX) {
      return null === XX.name ? `#${XX.id}` : `#${XX.id} ${XX.name}`
    }
    const VX = [],
      MX = new WeakMap,
      UX = new WeakMap,
      FX = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let xX = 1;
    const yX = new WeakMap;

    function kX(XX) {
      if (null === XX) return 0;
      let RX = yX.get(XX);
      return void 0 === RX && (RX = xX++, yX.set(XX, RX)), RX
    }
    class mX {
      constructor(XX, RX) {
        this.print = XX, this.now = RX, this.shown = 0, this.ii = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Td = [], this.dropped = 0
      }
      line(XX) {
        const RX = this.now();
        if (RX - this.second >= 1e3 && (this.second = RX, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.ii++, void this.store(XX);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${XX} (the last line here: the rest go to bloxdDebug.save())` : XX)
      }
      keep(XX) {
        this.sections++, this.store(XX)
      }
      store(XX) {
        this.Td.push(`${new Date(Date.now()).toISOString()} ${XX}`), this.Td.length > 2e4 && (this.Td.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.ii} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Td].join("\n")
      }
    }
    let vX = null;

    function KX() {
      if (null === vX) {
        const XX = new mX((XX => {
          (0, nX.n)("render", XX)
        }), (() => performance.now()));
        (0, nX.j)("render", (() => XX.dump())), vX = XX
      }
      return vX
    }

    function qX(XX) {
      KX().line(XX)
    }

    function lX(XX) {
      KX().keep(XX)
    }

    function YX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return XX.length <= RX ? XX : `${XX.slice(0,RX)}... (${XX.length-RX} more characters)`
    }

    function DX(XX, RX, CX, fX, aX, nX) {
      const AX = FX.pendingCheck;
      if (null === AX) return;
      const oX = "undefined" !== typeof WebGL2RenderingContext && XX instanceof WebGL2RenderingContext,
        iX = {
          gl: XX,
          program: CX,
          call: fX,
          Je: aX,
          instances: nX,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (AX.draws.push(iX), oX) try {
        const fX = function(XX) {
          const RX = [],
            CX = new Map,
            fX = Math.min(16, XX.getParameter(NX.MAX_VERTEX_ATTRIBS));
          for (let aX = 0; aX < fX; aX++) {
            if (!XX.getVertexAttrib(aX, NX.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const fX = XX.getVertexAttrib(aX, NX.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              nX = XX.getVertexAttribOffset(aX, NX.VERTEX_ATTRIB_ARRAY_POINTER),
              AX = XX.getVertexAttrib(aX, NX.VERTEX_ATTRIB_ARRAY_STRIDE),
              oX = XX.getVertexAttrib(aX, NX.VERTEX_ATTRIB_ARRAY_SIZE),
              iX = XX.getVertexAttrib(aX, NX.VERTEX_ATTRIB_ARRAY_TYPE),
              LX = "VERTEX_ATTRIB_ARRAY_INTEGER" in XX && XX.getVertexAttrib(aX, NX.VERTEX_ATTRIB_ARRAY_INTEGER),
              cX = "VERTEX_ATTRIB_ARRAY_DIVISOR" in XX ? XX.getVertexAttrib(aX, NX.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            CX.set(aX, {
              buffer: fX,
              offset: nX,
              stride: AX
            }), RX.push(`@${aX} buf#${kX(fX)} +${nX} stride ${AX} ${oX}x0x${iX.toString(16)}${LX?" int":""} div ${cX}`)
          }
          return {
            lines: RX,
            byLocation: CX
          }
        }(XX);
        if (iX.attributes = fX.lines, "inst" === CX.terrain) {
          const {
            group: aX,
            chunk: oX
          } = function(XX, RX, CX) {
            const fX = RX.get(TX),
              aX = XX.getVertexAttrib(TX, NX.CURRENT_VERTEX_ATTRIB),
              nX = fX ? `+${fX.offset}` : aX ? Array.from(aX).slice(0, 3).join(",") : "?";
            let AX = CX.groups.get(nX);
            return void 0 === AX && (AX = CX.groups.size, CX.groups.set(nX, AX)), {
              group: AX,
              chunk: nX
            }
          }(XX, fX.byLocation, AX);
          iX.group = aX, iX.chunk = oX;
          for (const XX of [bX, QX]) {
            var LX;
            const RX = null === (LX = fX.byLocation.get(XX)) || void 0 === LX ? void 0 : LX.buffer;
            RX && iX.pages.push({
              kind: "buf",
              buffer: RX
            })
          }! function(XX, RX, CX, fX, aX, nX, AX) {
            const oX = fX.get(bX),
              iX = AX.parts.get(nX);
            if (void 0 === iX && AX.parts.size >= SX) return;
            const LX = Math.min(aX, WX, zX - (null !== iX && void 0 !== iX ? iX : 0));
            if (null === oX || void 0 === oX || !oX.buffer || LX <= 0) return;
            const cX = IX(XX, RX, CX);
            if (!cX) return;
            const dX = oX.stride || 12,
              hX = gX(XX, oX.buffer, oX.offset, (LX - 1) * dX + 12),
              PX = new DataView(hX.buffer),
              GX = function(XX, RX) {
                const CX = function(XX) {
                    const RX = rX.get(XX);
                    if (void 0 !== RX && (null === RX || XX.isProgram(RX))) return RX;
                    FX.inProbe = !0;
                    let CX = null;
                    try {
                      CX = wX(XX, EX, tX, "fed", "the record feed")
                    } finally {
                      FX.inProbe = !1
                    }
                    return rX.set(XX, CX), CX
                  }(XX),
                  fX = CX ? OX(XX, CX, RX, (() => {
                    XX.drawArraysInstanced(NX.POINTS, 0, 1, RX)
                  }), "decode probe input (the record feed)") : null;
                return fX ? new Uint32Array(fX.buffer) : null
              }(XX, LX);
            GX || AX.fed.failed++;
            const eX = OX(XX, cX, 4 * LX, (() => {
              XX.drawArraysInstanced(NX.POINTS, 0, 4, LX)
            }));
            if (!eX) return;
            AX.parts.set(nX, (null !== iX && void 0 !== iX ? iX : 0) + LX);
            for (let NX = 0; NX < LX; NX++) {
              const XX = NX * dX,
                RX = [PX.getUint32(XX, !0), PX.getUint32(XX + 4, !0), PX.getUint32(XX + 8, !0)],
                CX = GX ? [GX[3 * NX], GX[3 * NX + 1], GX[3 * NX + 2]] : RX;
              GX && (AX.fed.records++, CX.some(((XX, CX) => XX !== RX[CX])) && (AX.fed.differing++, AX.fed.first.length < 8 && AX.fed.first.push(`part ${nX} instance ${NX}: fed ${CX.map(aR).join(" ")} buffer ${RX.map(aR).join(" ")}`)));
              for (let fX = 0; fX < 4; fX++) {
                const XX = 3 * (4 * NX + fX);
                AX.vertices.push({
                  record: CX,
                  slot: fX,
                  group: nX,
                  gpu: [eX[XX], eX[XX + 1], eX[XX + 2]]
                })
              }
            }
          }(XX, RX, CX, fX.byLocation, nX, aX, AX)
        } else {
          const fX = XR(XX, RX, 16),
            nX = XR(XX, RX, 8);
          for (const XX of [fX, nX]) XX && iX.pages.push({
            kind: "tex",
            texture: XX
          });
          fX && function(XX, RX, CX, fX, aX, nX) {
            if (nX.parts.size >= SX) return;
            const AX = IX(XX, RX, CX);
            if (!AX) return;
            let oX = 6 * zX;
            const iX = [];
            for (const [PX, GX] of aX) {
              const XX = Math.min(GX, oX, Math.max(6, 6 * Math.floor(zX / aX.length)));
              XX > 0 && (iX.push([PX, XX]), oX -= XX)
            }
            const LX = iX.reduce(((XX, RX) => {
                let [, CX] = RX;
                return XX + CX
              }), 0),
              cX = OX(XX, AX, LX, (() => {
                for (const [RX, CX] of iX) XX.drawArrays(NX.POINTS, RX, CX)
              }));
            if (!cX) return;
            let dX = 0;
            for (const [PX, GX] of iX) {
              const RX = Math.floor(PX / 6),
                CX = Math.floor((PX + GX - 1) / 6) - RX + 1,
                aX = RR(XX, fX, jX, RX, CX);
              for (let XX = PX; XX < PX + GX; XX++, dX++) {
                var hX;
                const CX = 4 * (Math.floor(XX / 6) - RX),
                  fX = [aX[CX], aX[CX + 1], aX[CX + 2]];
                nX.parts.set(aX[CX + 3], (null !== (hX = nX.parts.get(aX[CX + 3])) && void 0 !== hX ? hX : 0) + (XX % 6 === 0 ? 1 : 0)), nX.vertices.push({
                  record: fX,
                  slot: uX[XX % 6],
                  group: aX[CX + 3],
                  gpu: [cX[3 * dX], cX[3 * dX + 1], cX[3 * dX + 2]]
                })
              }
            }
          }(XX, RX, CX, fX, aX, AX)
        }
      } catch (cX) {
        qX(`decode probe failed on program ${BX(CX)}: ${String(cX)}`)
      }
    }

    function IX(XX, RX, CX) {
      if (void 0 !== CX.probe) return CX.probe && HX(XX, RX, CX.probe), CX.probe;
      CX.probe = null, FX.inProbe = !0;
      try {
        CX.probe = function(XX, RX) {
          return wX(XX, (CX = RX.vertex, CX.replace(`\nvec3 ${eX} = vec3(0);\n`, `\nout vec3 ${eX};\n`)), RX.fragment, eX, `program ${BX(RX)}'s twin`);
          var CX
        }(XX, CX)
      } finally {
        FX.inProbe = !1
      }
      return CX.probe && HX(XX, RX, CX.probe), CX.probe
    }

    function wX(XX, RX, CX, fX, aX) {
      const nX = [XX.createShader(NX.VERTEX_SHADER), XX.createShader(NX.FRAGMENT_SHADER)],
        AX = XX.createProgram();
      if (!AX || !nX[0] || !nX[1]) return null;
      XX.shaderSource(nX[0], RX), XX.shaderSource(nX[1], CX);
      for (const iX of nX) XX.compileShader(iX), XX.attachShader(AX, iX);
      XX.transformFeedbackVaryings(AX, [fX], NX.INTERLEAVED_ATTRIBS), XX.linkProgram(AX);
      for (const iX of nX) XX.deleteShader(iX);
      var oX;
      return XX.getProgramParameter(AX, NX.LINK_STATUS) ? AX : (qX(`decode probe: ${aX} failed to link: ${YX(null!==(oX=XX.getProgramInfoLog(AX))&&void 0!==oX?oX:"",300)}`), XX.deleteProgram(AX), null)
    }

    function HX(XX, RX, CX) {
      const fX = XX.getProgramParameter(RX, NX.ACTIVE_UNIFORM_BLOCKS);
      for (let oX = 0; oX < fX; oX++) {
        const fX = XX.getActiveUniformBlockName(RX, oX),
          aX = null === fX ? NX.INVALID_INDEX : XX.getUniformBlockIndex(CX, fX);
        aX !== NX.INVALID_INDEX && XX.uniformBlockBinding(CX, aX, XX.getActiveUniformBlockParameter(RX, oX, NX.UNIFORM_BLOCK_BINDING))
      }
      const aX = XX.getParameter(NX.CURRENT_PROGRAM);
      XX.useProgram(CX);
      const nX = XX.getProgramParameter(RX, NX.ACTIVE_UNIFORMS),
        AX = XX.getActiveUniforms(RX, [...Array(nX).keys()], NX.UNIFORM_BLOCK_INDEX);
      for (let oX = 0; oX < nX; oX++) {
        const fX = XX.getActiveUniform(RX, oX);
        if (!fX || -1 !== AX[oX]) continue;
        const aX = fX.name.replace(/\[0\]$/, "");
        for (let nX = 0; nX < fX.size; nX++) {
          const AX = fX.size > 1 ? `${aX}[${nX}]` : fX.name,
            oX = XX.getUniformLocation(RX, AX),
            iX = XX.getUniformLocation(CX, AX);
          oX && iX && sX(XX, iX, fX.type, XX.getUniform(RX, oX))
        }
      }
      XX.useProgram(aX)
    }

    function sX(XX, RX, CX, fX) {
      const aX = ArrayBuffer.isView(fX) ? Array.from(fX) : [Number(fX)];
      switch (CX) {
        case NX.FLOAT:
          return void XX.uniform1f(RX, aX[0]);
        case NX.FLOAT_VEC2:
          return void XX.uniform2fv(RX, aX);
        case NX.FLOAT_VEC3:
          return void XX.uniform3fv(RX, aX);
        case NX.FLOAT_VEC4:
          return void XX.uniform4fv(RX, aX);
        case NX.FLOAT_MAT3:
          return void XX.uniformMatrix3fv(RX, !1, aX);
        case NX.FLOAT_MAT4:
          return void XX.uniformMatrix4fv(RX, !1, aX);
        case NX.UNSIGNED_INT:
          return void XX.uniform1ui(RX, aX[0]);
        case NX.UNSIGNED_INT_VEC2:
          return void XX.uniform2uiv(RX, aX);
        case NX.UNSIGNED_INT_VEC3:
          return void XX.uniform3uiv(RX, aX);
        case NX.UNSIGNED_INT_VEC4:
          return void XX.uniform4uiv(RX, aX);
        case NX.INT_VEC2:
          return void XX.uniform2iv(RX, aX);
        case NX.INT_VEC3:
          return void XX.uniform3iv(RX, aX);
        case NX.INT_VEC4:
          return void XX.uniform4iv(RX, aX);
        default:
          XX.uniform1i(RX, aX[0])
      }
    }

    function OX(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const nX = XX.getParameter(NX.CURRENT_PROGRAM),
        AX = XX.getParameter(NX.TRANSFORM_FEEDBACK_BINDING),
        oX = XX.getParameter(NX.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        iX = XX.getParameter(NX.COPY_READ_BUFFER_BINDING),
        LX = XX.isEnabled(NX.RASTERIZER_DISCARD),
        cX = XX.createTransformFeedback(),
        dX = XX.createBuffer();
      FX.inProbe = !0;
      try {
        const nX = XX.getError();
        nX !== NX.NO_ERROR && qX(`GL error 0x${nX.toString(16)} pending before the decode probe (the renderer's)`), XX.useProgram(RX), XX.bindTransformFeedback(NX.TRANSFORM_FEEDBACK, cX), XX.bindBuffer(NX.TRANSFORM_FEEDBACK_BUFFER, dX), XX.bufferData(NX.TRANSFORM_FEEDBACK_BUFFER, 12 * CX, NX.STREAM_READ), XX.bindBufferBase(NX.TRANSFORM_FEEDBACK_BUFFER, 0, dX), XX.enable(NX.RASTERIZER_DISCARD), XX.beginTransformFeedback(NX.POINTS), fX(), XX.endTransformFeedback(), XX.bindBufferBase(NX.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const AX = XX.getError();
        if (AX !== NX.NO_ERROR) return qX(`${aX}: GL error 0x${AX.toString(16)} on the feedback draw`), null;
        const oX = new Float32Array(3 * CX);
        return XX.bindBuffer(NX.COPY_READ_BUFFER, dX), XX.getBufferSubData(NX.COPY_READ_BUFFER, 0, oX), oX
      } finally {
        LX || XX.disable(NX.RASTERIZER_DISCARD), XX.bindTransformFeedback(NX.TRANSFORM_FEEDBACK, AX), XX.bindBuffer(NX.TRANSFORM_FEEDBACK_BUFFER, oX), XX.bindBuffer(NX.COPY_READ_BUFFER, iX), XX.deleteTransformFeedback(cX), XX.deleteBuffer(dX), XX.useProgram(nX), FX.inProbe = !1
      }
    }

    function gX(XX, RX, CX, fX) {
      const aX = XX.getParameter(NX.COPY_READ_BUFFER_BINDING),
        nX = new Uint8Array(fX);
      return XX.bindBuffer(NX.COPY_READ_BUFFER, RX), XX.getBufferSubData(NX.COPY_READ_BUFFER, CX, nX), XX.bindBuffer(NX.COPY_READ_BUFFER, aX), nX
    }
    const EX = `#version 300 es\nlayout(location = ${bX}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      tX = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      rX = new WeakMap;

    function XR(XX, RX, CX) {
      const fX = XX.getProgramParameter(RX, NX.ACTIVE_UNIFORMS),
        aX = XX.getParameter(NX.ACTIVE_TEXTURE);
      try {
        for (let aX = 0; aX < fX; aX++) {
          const fX = XX.getActiveUniform(RX, aX);
          if ((null === fX || void 0 === fX ? void 0 : fX.type) !== NX.UNSIGNED_INT_SAMPLER_2D) continue;
          const nX = XX.getUniformLocation(RX, fX.name),
            AX = nX ? XX.getUniform(RX, nX) : -1;
          if (AX < 0) continue;
          XX.activeTexture(NX.TEXTURE0 + AX);
          const oX = XX.getParameter(NX.TEXTURE_BINDING_2D);
          if (oX && UX.get(oX) === CX) return oX
        }
        return null
      } finally {
        XX.activeTexture(aX)
      }
    }

    function RR(XX, RX, CX, fX, aX) {
      const nX = new Uint32Array(4 * aX),
        AX = XX.getParameter(NX.READ_FRAMEBUFFER_BINDING),
        oX = XX.createFramebuffer();
      XX.bindFramebuffer(NX.READ_FRAMEBUFFER, oX), XX.framebufferTexture2D(NX.READ_FRAMEBUFFER, NX.COLOR_ATTACHMENT0, NX.TEXTURE_2D, RX, 0);
      try {
        let RX = 0;
        for (; RX < aX;) {
          const AX = fX + RX,
            oX = AX % CX,
            iX = Math.min(aX - RX, CX - oX);
          XX.readPixels(oX, Math.floor(AX / CX), iX, 1, NX.RGBA_INTEGER, NX.UNSIGNED_INT, nX.subarray(4 * RX, 4 * (RX + iX))), RX += iX
        }
      } finally {
        XX.bindFramebuffer(NX.READ_FRAMEBUFFER, AX), XX.deleteFramebuffer(oX)
      }
      return nX
    }

    function CR(XX, RX, CX) {
      let fX = 0,
        aX = 0;
      for (let iX = 0; iX < RX.bytes.length; iX += JX) {
        fX++;
        const XX = Math.min(iX + JX, RX.bytes.length);
        PX(RX.bytes.subarray(iX, XX)) !== PX(CX.subarray(iX, XX)) && aX++
      }
      const nX = `${XX} ${RX.bytes.length} B cpu ${PX(RX.bytes).toString(16)} gpu ${PX(CX).toString(16)}, ${aX}/${fX} blocks differ${RX.missed?`, ${RX.missed} GPU-side writes uncopied`:""}`;
      if (0 === aX) return nX;
      const {
        count: AX,
        offsets: oX
      } = function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const fX = Math.min(XX.length, RX.length);
        let aX = Math.abs(XX.length - RX.length);
        const nX = [];
        for (let AX = 0; AX < fX; AX++) XX[AX] !== RX[AX] && (aX++, nX.length < CX && nX.push(AX));
        return {
          count: aX,
          offsets: nX
        }
      }(RX.bytes, CX);
      return lX([`${nX}: ${AX} bytes differ`, ...oX.map((XX => `  +${XX}: cpu ${GX(RX.bytes,XX)} | gpu ${GX(CX,XX)}`))].join("\n")), `${nX}: ${AX} bytes differ, first at ${oX.join(", ")} (context in the saved file)`
    }

    function fR(XX) {
      if (0 === XX.vertices.length) return void qX(`decode probe (${XX.reason}): no terrain draw probed (${XX.draws.length} seen)`);
      const RX = function(XX) {
          const RX = new Map;
          for (const fX of XX) {
            const XX = RX.get(fX.group);
            XX ? XX.push(fX) : RX.set(fX.group, [fX])
          }
          const CX = {
            vertices: XX.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [fX, aX] of RX) {
            const XX = new Map,
              RX = aX.map((RX => {
                const CX = cX(RX.record, RX.slot),
                  fX = [RX.gpu[0] - CX[0], RX.gpu[1] - CX[1], RX.gpu[2] - CX[2]],
                  aX = fX.map((XX => Math.round(64 * XX))).join(","),
                  nX = XX.get(aX);
                return nX ? nX.count++ : XX.set(aX, {
                  count: 1,
                  offset: fX
                }), CX
              }));
            let nX = [0, 0, 0],
              AX = 0;
            for (const CX of XX.values()) CX.count > AX && (AX = CX.count, nX = CX.offset);
            CX.translations.set(fX, nX), aX.forEach(((XX, fX) => {
              var aX;
              const AX = [RX[fX][0] + nX[0], RX[fX][1] + nX[1], RX[fX][2] + nX[2]];
              if (AX.every(((RX, CX) => {
                  return fX = XX.gpu[CX], aX = RX, Math.abs(fX - aX) <= Math.max(.001, 1e-6 * Math.abs(aX));
                  var fX, aX
                }))) return;
              CX.mismatches++, CX.byDirection[oX(XX.record[2])]++, CX.byDiagonal[iX(XX.record[2])]++;
              const LX = dX(XX.record);
              CX.byBand[LX] = (null !== (aX = CX.byBand[LX]) && void 0 !== aX ? aX : 0) + 1, CX.first.length < hX && CX.first.push({
                ...XX,
                expected: AX
              })
            }))
          }
          return CX
        }(XX.vertices),
        CX = RX.byDirection.map(((XX, RX) => XX ? `${AX[RX]} ${XX}` : "")).filter(Boolean).join(" "),
        fX = Object.entries(RX.byBand).map((XX => {
          let [RX, CX] = XX;
          return `${RX}: ${CX}`
        })).join(" ");
      if (qX(`decode probe (${XX.reason}): ${RX.mismatches}/${RX.vertices} vertices differ from the CPU decode over ${XX.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (RX.mismatches ? ` by direction [${CX}] diagonal [0: ${RX.byDiagonal[0]} 1: ${RX.byDiagonal[1]}] extent [${fX}]` : "")), XX.fed.records > 0 || XX.fed.failed > 0) {
        qX(`decode probe input: ${XX.fed.differing}/${XX.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (XX.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (XX.fed.failed ? `; the feed failed on ${XX.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const RX of XX.fed.first) qX(`  ${RX}`)
      }
      for (const aX of RX.first) {
        const [XX, RX, CX] = aX.record;
        qX(`  mismatch part ${aX.group} r0 ${XX.toString(16)} r1 ${RX.toString(16)} r2 ${CX.toString(16)} slot ${aX.slot} (${AX[oX(CX)]}): expected ${aX.expected.map(nR).join(",")} gpu ${aX.gpu.map(nR).join(",")}`)
      }
      lX(`decode probe translations: ${[...RX.translations].map((XX=>{let[RX,CX]=XX;return`${RX}: ${CX.map(nR).join(",")}`})).join("; ")}`)
    }

    function aR(XX) {
      return XX.toString(16)
    }

    function nR(XX) {
      return Number.isInteger(XX) ? String(XX) : XX.toFixed(3)
    }

    function AR(XX) {
      return null !== FX.pendingCheck ? Promise.resolve() : new Promise((RX => {
        let CX = !1;
        const fX = {
          reason: XX,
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
        FX.pendingCheck = fX;
        const aX = () => {
            FX.pendingCheck = null;
            try {
              ! function(XX) {
                qX(`draw ranges (${XX.reason}): ${XX.terrainDraws} terrain draws in the frame, the first ${XX.draws.length} here`);
                for (const RX of XX.draws) {
                  const XX = RX.Je.slice(0, 8).map((XX => {
                      let [RX, CX] = XX;
                      return `${RX}+${CX}`
                    })).join(" "),
                    CX = RX.Je.length > 8 ? ` (+${RX.Je.length-8} ranges)` : "";
                  qX(`  ${BX(RX.program)} ${RX.program.terrain} ${RX.call} ${XX}${CX} x${RX.instances}${RX.group>=0?` part ${RX.group} chunk ${RX.chunk}`:""} | ${RX.attributes.join(" | ")}`)
                }
              }(fX), fR(fX);
              fX.draws.some((XX => "undefined" !== typeof WebGL2RenderingContext && XX.gl instanceof WebGL2RenderingContext)) || 0 === fX.draws.length ? function(XX) {
                const RX = [],
                  CX = new Map;
                for (const fX of XX)
                  if ("undefined" !== typeof WebGL2RenderingContext && fX.gl instanceof WebGL2RenderingContext)
                    for (const XX of fX.pages) CX.set("buf" === XX.kind ? XX.buffer : XX.texture, {
                      page: XX,
                      gl: fX.gl
                    });
                for (const [fX, {
                    page: aX,
                    gl: nX
                  }] of CX) {
                  const XX = MX.get(fX);
                  if (!XX) {
                    RX.push(`${aX.kind}#${kX(fX)}: no CPU copy (${FX.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === aX.kind) {
                    RX.push(CR(`buf#${XX.id}`, XX, gX(nX, aX.buffer, 0, XX.bytes.length)));
                    continue
                  }
                  const CX = RR(nX, aX.texture, XX.width, 0, XX.width * XX.height),
                    AX = 16 === XX.texelBytes ? new Uint8Array(CX.buffer) : new Uint8Array(new Uint16Array(CX).buffer);
                  RX.push(CR(`tex#${XX.id} (${16===XX.texelBytes?"records":"light"})`, XX, AX))
                }
                for (const fX of RX) qX(`page readback ${fX}`)
              }(fX.draws) : qX("page readback: none on WebGL1 (no buffer readback)")
            } catch (XX) {
              qX(`check failed: ${String(XX)}`)
            }
            RX()
          },
          nX = () => {
            if (fX.draws.length > 0 && !CX) return CX = !0, void setTimeout(aX, 0);
            CX || requestAnimationFrame(nX)
          };
        requestAnimationFrame(nX), setTimeout((() => {
          CX || (CX = !0, aX())
        }), 5e3)
      }))
    }
    var oR = CX(5438);
    const iR = 20,
      LR = 24,
      cR = Reflect.apply;

    function dR(XX, RX, CX) {
      if (!XX) return;
      const fX = XX[RX];
      if ("function" === typeof fX) {
        const aX = CX(fX);
        XX[RX] = aX, (0, oR.u)(aX, fX)
      }
    }
    let hR = !1;
    const PR = new WeakMap,
      GR = new WeakMap,
      NR = new WeakMap,
      eR = {
        gl: 0,
        lost: 0
      };
    let bR = {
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
      QR = {
        buffer: 0,
        texture: 0
      },
      TR = 0;

    function uR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (XX instanceof ArrayBuffer) return new Uint8Array(XX, RX, CX || void 0);
      if (!ArrayBuffer.isView(XX)) return null;
      const fX = "BYTES_PER_ELEMENT" in XX ? XX.BYTES_PER_ELEMENT : 1,
        aX = XX.byteOffset + RX * fX,
        nX = CX ? CX * fX : XX.byteLength - RX * fX;
      return new Uint8Array(XX.buffer, aX, Math.max(0, nX))
    }

    function jR(XX, RX) {
      const CX = function(XX) {
        switch (XX) {
          case NX.ARRAY_BUFFER:
            return NX.ARRAY_BUFFER_BINDING;
          case NX.ELEMENT_ARRAY_BUFFER:
            return NX.ELEMENT_ARRAY_BUFFER_BINDING;
          case NX.COPY_READ_BUFFER:
            return NX.COPY_READ_BUFFER_BINDING;
          case NX.COPY_WRITE_BUFFER:
            return NX.COPY_WRITE_BUFFER_BINDING;
          case NX.UNIFORM_BUFFER:
            return NX.UNIFORM_BUFFER_BINDING;
          case NX.PIXEL_UNPACK_BUFFER:
            return NX.PIXEL_UNPACK_BUFFER_BINDING;
          case NX.TRANSFORM_FEEDBACK_BUFFER:
            return NX.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(RX);
      return CX ? XX.getParameter(CX) : null
    }

    function SR(XX) {
      const RX = MX.get(XX);
      RX && (FX.shadowBytes -= RX.bytes.length, MX.delete(XX))
    }

    function zR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      SR(XX), FX.shadowBytes + RX > ZX ? FX.uncopied++ : (FX.shadowBytes += RX, MX.set(XX, {
        id: kX(XX),
        bytes: new Uint8Array(RX),
        width: CX,
        height: fX,
        texelBytes: aX,
        missed: 0
      }))
    }

    function WR(XX, RX) {
      for (const CX of ["deleteBuffer", "deleteTexture"]) dR(XX, CX, (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return CX[0] && SR(CX[0]), cR(XX, this, CX)
      }));
      dR(XX, "shaderSource", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return CX[0] && "string" === typeof CX[1] && PR.set(CX[0], CX[1]), cR(XX, this, CX)
      })), dR(XX, "attachShader", (XX => function() {
        for (var RX, CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        const nX = fX[0],
          AX = null !== (RX = GR.get(nX)) && void 0 !== RX ? RX : [];
        return AX.push(fX[1]), GR.set(nX, AX), cR(XX, this, fX)
      })), dR(XX, "linkProgram", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = cR(XX, this, CX);
        return FX.inProbe || function(XX, RX) {
          var CX, fX, aX;
          "undefined" !== typeof HTMLCanvasElement && XX.canvas instanceof HTMLCanvasElement && function(XX) {
            if (MR.has(XX)) return;
            MR.add(XX);
            for (const RX of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) XX.addEventListener(RX, (XX => {
              eR.lost < iR && (eR.lost++, qX(`${RX}${"statusMessage"in XX?`: ${String(XX.statusMessage)}`:""}`))
            }))
          }(XX.canvas);
          FX.context ??= XX;
          const nX = null !== (CX = GR.get(RX)) && void 0 !== CX ? CX : [];
          let AX = "",
            oX = "";
          for (const cX of nX) {
            var iX;
            const XX = null !== (iX = PR.get(cX)) && void 0 !== iX ? iX : "";
            /\bgl_Position\b/.test(XX) ? AX = XX : oX = XX
          }
          const LX = {
            id: kX(RX),
            name: null !== (fX = null === (aX = pX.exec(AX)) || void 0 === aX ? void 0 : aX[1]) && void 0 !== fX ? fX : null,
            gl: XX,
            vertex: AX,
            fragment: oX,
            terrain: JR(AX),
            checked: !1,
            firstDraw: !1
          };
          if (NR.set(RX, LX), VX.push([RX, LX]), null !== LX.terrain) {
            const RX = nX.map((RX => {
              var CX;
              return null !== (CX = XX.getShaderInfoLog(RX)) && void 0 !== CX ? CX : ""
            })).filter((XX => "" !== XX.trim()));
            RX.length > 0 && lX(`program ${BX(LX)} (${LX.terrain}) shader logs:\n${YX(RX.join("\n"))}`)
          }
        }(this, CX[0]), aX
      })), dR(XX, "bufferData", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = cR(XX, this, CX);
        if (!FX.inProbe) {
          const XX = jR(this, CX[0]);
          if (XX) {
            var nX, AX, oX;
            const RX = "number" === typeof CX[1] ? null : uR(CX[1], null !== (nX = CX[3]) && void 0 !== nX ? nX : 0, null !== (AX = CX[4]) && void 0 !== AX ? AX : 0);
            var iX;
            if (zR(XX, "number" === typeof CX[1] ? CX[1] : null !== (oX = null === RX || void 0 === RX ? void 0 : RX.length) && void 0 !== oX ? oX : 0), RX) null === (iX = MX.get(XX)) || void 0 === iX || iX.bytes.set(RX)
          }
        }
        return aX
      })), dR(XX, "bufferSubData", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = cR(XX, this, CX);
        if (!FX.inProbe) {
          var nX, AX;
          const XX = jR(this, CX[0]),
            RX = XX ? MX.get(XX) : void 0,
            fX = uR(CX[2], null !== (nX = CX[3]) && void 0 !== nX ? nX : 0, null !== (AX = CX[4]) && void 0 !== AX ? AX : 0);
          if (RX && fX) {
            const XX = CX[1];
            RX.bytes.set(fX.subarray(0, Math.max(0, RX.bytes.length - XX)), XX), ZR("buffer", RX, XX, fX.length)
          }
        }
        return aX
      })), RX && (dR(XX, "copyBufferSubData", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = cR(XX, this, CX);
        if (!FX.inProbe) {
          const [XX, RX, fX, aX, nX] = CX, AX = jR(this, XX), oX = jR(this, RX), iX = AX ? MX.get(AX) : void 0, LX = oX ? MX.get(oX) : void 0;
          LX && (iX ? LX.bytes.set(iX.bytes.slice(fX, fX + nX), aX) : LX.missed++)
        }
        return aX
      })), dR(XX, "texStorage2D", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = cR(XX, this, CX),
          [, , nX, AX, oX] = CX;
        if (!FX.inProbe && (nX === NX.RGBA32UI || nX === NX.RGBA16UI)) {
          const XX = this.getParameter(NX.TEXTURE_BINDING_2D),
            RX = nX === NX.RGBA32UI ? 16 : 8;
          XX && (UX.set(XX, RX), zR(XX, AX * oX * RX, AX, oX, RX))
        }
        return aX
      })), dR(XX, "texSubImage2D", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = cR(XX, this, CX);
        return !FX.inProbe && CX.length >= 9 && CX[0] === NX.TEXTURE_2D && 0 === CX[1] && function(XX, RX) {
          var CX;
          const fX = XX.getParameter(NX.TEXTURE_BINDING_2D),
            aX = fX ? MX.get(fX) : void 0;
          if (!aX) return;
          const [, , nX, AX, oX, iX] = RX;
          let LX = uR(RX[8], null !== (CX = RX[9]) && void 0 !== CX ? CX : 0);
          if (null === LX && "number" === typeof RX[8]) {
            const CX = jR(XX, NX.PIXEL_UNPACK_BUFFER),
              fX = CX ? MX.get(CX) : void 0;
            LX = fX ? fX.bytes.subarray(RX[8]) : null
          }
          if (null === LX) return void aX.missed++;
          const cX = XX.getParameter(NX.UNPACK_ROW_LENGTH) || oX,
            dX = XX.getParameter(NX.UNPACK_SKIP_ROWS),
            hX = XX.getParameter(NX.UNPACK_SKIP_PIXELS),
            PX = aX.texelBytes;
          for (let GX = 0; GX < iX; GX++) {
            const XX = ((dX + GX) * cX + hX) * PX,
              RX = ((AX + GX) * aX.width + nX) * PX;
            aX.bytes.set(LX.subarray(XX, XX + oX * PX), RX)
          }
          ZR("texture", aX, (AX * aX.width + nX) * PX, oX * iX * PX)
        }(this, CX), aX
      })), dR(XX, "copyTexSubImage2D", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = CX[0] === NX.TEXTURE_2D ? this.getParameter(NX.TEXTURE_BINDING_2D) : null,
          nX = aX ? MX.get(aX) : void 0;
        return nX && nX.missed++, cR(XX, this, CX)
      })));
      for (const CX of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) dR(XX, CX, (XX => function() {
        for (var RX = arguments.length, fX = new Array(RX), aX = 0; aX < RX; aX++) fX[aX] = arguments[aX];
        const nX = cR(XX, this, fX);
        return FX.inProbe || BR(this, CX, fX), nX
      }));
      dR(XX, "getExtension", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        const aX = cR(XX, this, CX);
        return aX && "object" === typeof aX && function(XX, RX, CX) {
          const fX = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(RX in fX) || CX.bloxdRenderDebug) return;
          CX.bloxdRenderDebug = !0;
          for (const aX of fX[RX]) {
            const RX = CX[aX];
            "function" === typeof RX && (CX[aX] = function() {
              for (var fX = arguments.length, nX = new Array(fX), AX = 0; AX < fX; AX++) nX[AX] = arguments[AX];
              const oX = cR(RX, CX, nX);
              return FX.inProbe || BR(XX, aX, nX), oX
            })
          }
        }(this, CX[0], aX), aX
      }))
    }

    function ZR(XX, RX, CX, fX) {
      QR[XX] += fX, TR < 32 && RX.bytes.length >= 1 << 20 && (TR++, lX(`upload ${XX} #${RX.id} +${CX} ${fX} B`))
    }

    function JR(XX) {
      if (!XX.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(XX) || /in uvec3 _p2vs_location0\b/.test(XX) ? "inst" : "tex"
    }

    function pR(XX, RX, CX) {
      var fX;
      if (CX.checked) return;
      CX.checked = !0;
      const aX = XX.getProgramParameter(RX, NX.LINK_STATUS),
        nX = (null !== (fX = XX.getProgramInfoLog(RX)) && void 0 !== fX ? fX : "").trim();
      var AX;
      null === CX.terrain && aX || (qX(`program ${BX(CX)} ${null!==(AX=CX.terrain)&&void 0!==AX?AX:"other"} link ${aX?"ok":"FAILED"}${nX?`: ${YX(nX,300)}`:""}`), nX && lX(`program ${BX(CX)} link log:\n${YX(nX)}`))
    }

    function BR(XX, RX, CX) {
      var fX;
      const aX = XX.getParameter(NX.CURRENT_PROGRAM),
        nX = aX ? NR.get(aX) : void 0;
      if (!aX || !nX) return;
      const AX = null !== (fX = nX.terrain) && void 0 !== fX ? fX : "other",
        {
          Je: oX,
          instances: iX
        } = function(XX, RX) {
          switch (XX) {
            case "drawArrays":
              return {
                Je: [
                  [RX[1], RX[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Je: [
                  [RX[1], RX[2]]
                ], instances: RX[3]
              };
            case "drawElements":
              return {
                Je: [
                  [0, RX[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Je: [
                  [0, RX[1]]
                ], instances: RX[4]
              };
            case "multiDrawArraysWEBGL": {
              const XX = RX[1],
                CX = RX[3],
                fX = RX[2],
                aX = RX[4],
                nX = [];
              for (let AX = 0; AX < RX[5]; AX++) nX.push([XX[fX + AX], CX[aX + AX]]);
              return {
                Je: nX,
                instances: 1
              }
            }
            default:
              return {
                Je: [], instances: 0
              }
          }
        }(RX, CX),
        LX = "inst" === nX.terrain ? iX : oX.reduce(((XX, RX) => {
          let [, CX] = RX;
          return XX + CX
        }), 0) / 6;
      if (bR[AX].draws++, bR[AX].faces += LX, null === nX.terrain) return;
      if (FX.context = XX, !nX.firstDraw) {
        nX.firstDraw = !0, pR(XX, aX, nX), VR || (VR = !0, qX(function(XX) {
          var RX;
          const CX = XX.getParameter(NX.DEPTH_FUNC),
            fX = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let aX = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in XX && XX.getParameter(NX.DRAW_FRAMEBUFFER_BINDING)) {
            const RX = XX;
            aX = RX.getFramebufferAttachmentParameter(NX.DRAW_FRAMEBUFFER, NX.DEPTH_ATTACHMENT, NX.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(RX.getFramebufferAttachmentParameter(NX.DRAW_FRAMEBUFFER,NX.DEPTH_ATTACHMENT,NX.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(RX.getFramebufferAttachmentParameter(NX.DRAW_FRAMEBUFFER,NX.DEPTH_ATTACHMENT,NX.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const nX = XX.getParameter(NX.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(RX=fX[CX])&&void 0!==RX?RX:`0x${CX.toString(16)}`} clear ${nX}${516===CX||518===CX?" (reverse-Z)":""}, samples ${String(XX.getParameter(NX.SAMPLES))}, ${aX}`
        }(XX)));
        const CX = XX.getError();
        CX !== NX.NO_ERROR && eR.gl < iR && (eR.gl++, qX(`GL error 0x${CX.toString(16)} after program ${BX(nX)}'s first terrain draw (${RX})`))
      }
      const cX = FX.pendingCheck;
      null !== cX && (cX.terrainDraws++, cX.draws.length < LR && DX(XX, aX, nX, RX, oX, iX))
    }
    let VR = !1;
    const MR = new WeakSet;
    var UR = CX(5214),
      FR = CX(5444);
    const xR = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let yR = !1;
    const kR = new WeakSet,
      mR = new WeakMap,
      vR = new WeakMap,
      KR = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let qR = 0,
      lR = !1,
      YR = null,
      DR = {
        draws: 0,
        faces: 0
      };

    function IR(XX) {
      const RX = globalThis[XX];
      return null === RX || void 0 === RX ? void 0 : RX.prototype
    }

    function wR(XX) {
      return XX && "function" === typeof XX[Symbol.iterator] ? [...XX].sort().join(" ") : ""
    }

    function HR(XX, RX) {
      const CX = null !== XX && void 0 !== XX ? XX : {},
        fX = null !== RX && void 0 !== RX ? RX : Object.keys(Object.getPrototypeOf(CX)).concat(Object.keys(CX));
      return [...new Set(fX)].filter((XX => "number" === typeof CX[XX])).map((XX => `${XX} ${String(CX[XX])}`)).join(", ")
    }

    function sR(XX, RX) {
      var CX;
      const fX = null !== (CX = RX.vertex) && void 0 !== CX ? CX : {};
      if (fX.module && kR.has(fX.module)) {
        var aX;
        const CX = String(null !== (aX = fX.entryPoint) && void 0 !== aX ? aX : "");
        if (CX.startsWith("vs_packed") && mR.set(XX, CX), !lR) {
          var nX, AX, oX, iX, LX;
          lR = !0;
          const XX = null !== (nX = RX.depthStencil) && void 0 !== nX ? nX : {},
            fX = null !== (AX = RX.multisample) && void 0 !== AX ? AX : {},
            aX = String(null !== (oX = XX.depthCompare) && void 0 !== oX ? oX : "");
          qX(`WebGPU terrain pipeline ${CX}: depth ${String(null!==(iX=XX.format)&&void 0!==iX?iX:"none")} ${aX}${aX.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(LX=fX.count)&&void 0!==LX?LX:1)}`)
        }
      }
    }

    function OR(XX) {
      dR(XX, "setPipeline", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return vR.set(this, CX[0]), cR(XX, this, CX)
      }));
      for (const RX of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"]) dR(XX, RX, (XX => function() {
        const CX = vR.get(this),
          fX = CX ? mR.get(CX) : void 0;
        for (var aX = arguments.length, nX = new Array(aX), AX = 0; AX < aX; AX++) nX[AX] = arguments[AX];
        return void 0 !== fX && gR(RX, fX, nX), cR(XX, this, nX)
      }))
    }

    function gR(XX, RX, CX) {
      var fX;
      (DR.draws++, "draw" === XX || "drawIndexed" === XX) && (DR.faces += CX[0] * (null !== (fX = CX[1]) && void 0 !== fX ? fX : 1) / 6);
      if (null !== YR && YR.length < LR) {
        const fX = ("draw" === XX ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === XX ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((RX, fX) => {
          const aX = XX.endsWith("Indirect") ? CX[1] : CX[fX];
          return `${RX} ${String(null!==aX&&void 0!==aX?aX:"instances"===RX?1:0)}`
        }));
        YR.push(`  ${RX} ${XX} ${fX.join(" ")}`)
      }
    }

    function ER() {
      if (yR || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      yR = !0, dR(IR("GPU"), "requestAdapter", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return cR(XX, this, CX).then((XX => {
          var RX;
          XX ? function(XX) {
            var RX;
            const CX = null !== (RX = XX.info) && void 0 !== RX ? RX : {};
            qX(`WebGPU adapter ${["vendor","architecture","device","description"].map((XX=>{var RX;return`${XX} "${String(null!==(RX=CX[XX])&&void 0!==RX?RX:"")}"`})).join(" ")}${XX.isFallbackAdapter?" (fallback)":""}`), qX(`WebGPU adapter features ${wR(XX.features)}`), qX(`WebGPU adapter limits ${HR(XX.limits,xR)}`), lX(`WebGPU adapter all limits ${HR(XX.limits,null)}`)
          }(XX) : qX(`WebGPU requestAdapter(${JSON.stringify(null!==(RX=CX[0])&&void 0!==RX?RX:{})}) gave none`);
          return XX
        }))
      })), dR(IR("GPUAdapter"), "requestDevice", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return cR(XX, this, CX).then((XX => (function(XX) {
          qX(`WebGPU device features ${wR(XX.features)}`), qX(`WebGPU device limits ${HR(XX.limits,xR)}`), XX.addEventListener("uncapturederror", (XX => {
            if (KR.uncaptured < iR) {
              var RX, CX, fX;
              KR.uncaptured++;
              const aX = XX.error;
              qX(`WebGPU uncaptured ${null!==(RX=null===aX||void 0===aX||null===(CX=aX.constructor)||void 0===CX?void 0:CX.name)&&void 0!==RX?RX:"error"}: ${YX(String(null!==(fX=null===aX||void 0===aX?void 0:aX.message)&&void 0!==fX?fX:""),600)}`)
            }
          }));
          const RX = XX.lost;
          null === RX || void 0 === RX || RX.then((XX => {
            var RX;
            qX(`WebGPU device lost (${String(XX.reason)}): ${YX(String(null!==(RX=XX.message)&&void 0!==RX?RX:""),600)}`)
          }))
        }(XX), XX)), (XX => {
          throw qX(`WebGPU requestDevice failed: ${String(XX)}`), XX
        }))
      }));
      const XX = IR("GPUDevice");
      dR(XX, "createShaderModule", (XX => function() {
        for (var RX, CX, fX = arguments.length, aX = new Array(fX), nX = 0; nX < fX; nX++) aX[nX] = arguments[nX];
        const AX = cR(XX, this, aX);
        return function(XX, RX) {
          const CX = RX.includes("decodeQuad");
          CX && kR.add(XX);
          const fX = XX.getCompilationInfo;
          null === fX || void 0 === fX || fX.call(XX).then((XX => {
            if (0 === XX.messages.length && !CX) return;
            const RX = {};
            for (const CX of XX.messages) {
              var fX;
              RX[String(CX.type)] = (null !== (fX = RX[String(CX.type)]) && void 0 !== fX ? fX : 0) + 1
            }
            const aX = XX.messages.map((XX => `${String(XX.type)} ${String(XX.lineNum)}:${String(XX.linePos)} ${String(XX.message)}`)).join("\n");
            KR.compile < iR && (KR.compile++, qX(`WebGPU ${CX?"terrain ":""}shader module compiled: ${JSON.stringify(RX)}${aX?` first: ${YX(aX.split("\n")[0],300)}`:""}`)), aX && lX(`WebGPU shader module messages:\n${YX(aX)}`)
          }))
        }(AX, String(null !== (RX = (null !== (CX = aX[0]) && void 0 !== CX ? CX : {}).code) && void 0 !== RX ? RX : "")), AX
      })), dR(XX, "createRenderPipeline", (XX => function() {
        for (var RX, CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        const nX = cR(XX, this, fX);
        return sR(nX, null !== (RX = fX[0]) && void 0 !== RX ? RX : {}), nX
      })), dR(XX, "createRenderPipelineAsync", (XX => function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return cR(XX, this, CX).then((XX => {
          var RX;
          return sR(XX, null !== (RX = CX[0]) && void 0 !== RX ? RX : {}), XX
        }), (XX => {
          var RX;
          throw function(XX, RX) {
            var CX, fX, aX;
            if (KR.rejected >= iR) return;
            KR.rejected++;
            const {
              reason: nX,
              message: AX
            } = null !== RX && void 0 !== RX ? RX : {}, oX = String(null !== (CX = (null !== (fX = XX.vertex) && void 0 !== fX ? fX : {}).entryPoint) && void 0 !== CX ? CX : "");
            qX(`WebGPU pipeline "${String(null!==(aX=XX.label)&&void 0!==aX?aX:"")}" ${oX} rejected (${String(null!==nX&&void 0!==nX?nX:"no reason")}): ${YX(String(null!==AX&&void 0!==AX?AX:RX),600)}`)
          }(null !== (RX = CX[0]) && void 0 !== RX ? RX : {}, XX), XX
        }))
      })), dR(IR("GPUCanvasContext"), "configure", (XX => function() {
        for (var RX, CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
        const nX = null !== (RX = fX[0]) && void 0 !== RX ? RX : {};
        var AX, oX;
        qR++ < 3 && qX(`WebGPU canvas ${String(nX.format)} ${String(null!==(AX=nX.colorSpace)&&void 0!==AX?AX:"srgb")} alpha ${String(null!==(oX=nX.alphaMode)&&void 0!==oX?oX:"opaque")}`);
        return cR(XX, this, fX)
      })), OR(IR("GPURenderPassEncoder")), OR(IR("GPURenderBundleEncoder"))
    }
    const tR = 1e4,
      rR = 6e4,
      XC = 5e3,
      RC = 3e3,
      CC = 100;
    let fC = null,
      aC = !1,
      nC = {
        ...UR.b
      },
      AC = !1,
      oC = null,
      iC = 0,
      LC = () => {};
    const cC = new Promise((XX => {
      LC = XX
    }));

    function dC() {
      var XX;
      aC || (aC = !0, nC = Object.assign(window.bloxdRenderDebug ??= {
        ...UR.b
      }, {
        faceCull: "0" === (0, nX.p)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (XX = (0, nX.p)("adrenoProbe")) && void 0 !== XX ? XX : ""
      }), qX("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), hR || "undefined" === typeof window || (hR = !0, "undefined" !== typeof WebGL2RenderingContext && WR(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && WR(WebGLRenderingContext.prototype, !1)), ER(), (0, nX.b)("renderProbe", (() => {
        bC("console")
      })), NC(), setInterval(TC, XC))
    }

    function hC(XX) {
      var RX, CX;
      dC(), fC = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.backend) && void 0 !== RX ? RX : null;
      const fX = `, renderer param ${null!==(CX=(0,nX.p)("renderer"))&&void 0!==CX?CX:"none"}, faceCull ${"0"===nC.faceCull?"off (whole parts)":"on"}, adrenoProbe ${nC.adrenoProbe||"none"}`;
      qX(`${(0,FR.e)(XX)}${null===XX?"":fX}`)
    }

    function PC() {
      const XX = performance.now(),
        RX = GC(cC, tR, rR).then((RX => bC(`${Math.round((performance.now()-XX)/1e3)} s after playable${RX?"":", no terrain drawn yet"}`)));
      (0, aX.e)(qX, (async () => {
        await RX, await oC
      }))
    }
    async function GC(XX, RX, CX) {
      const aX = (0, fX.e)(CX).then((() => !1));
      return await (0, fX.e)(RX), Promise.race([XX.then((() => !0)), aX])
    }

    function NC() {
      requestAnimationFrame((() => {
        iC++, NC()
      }))
    }

    function eC() {
      var XX, RX, CX;
      if (AC) return;
      (AC = !0, qX(`renderer caps ${null!==(XX=nC.caps)&&void 0!==XX?XX:"(not noted)"}; terrain fetch ${null!==(RX=nC.fetch)&&void 0!==RX?RX:"(not noted)"}`), nC.adrenoProbe) && qX(`adrenoProbe ${nC.adrenoProbe} asked; in force (storage fetch only): ${null!==(CX=nC.probe)&&void 0!==CX?CX:"(not noted)"}`);
      const fX = FX.context;
      if (fX) {
        for (const XX of function(XX) {
            var RX;
            const CX = [],
              fX = XX.getExtension("WEBGL_debug_renderer_info"),
              aX = fX ? XX.getParameter(fX.UNMASKED_VENDOR_WEBGL) : "(masked)",
              nX = fX ? XX.getParameter(fX.UNMASKED_RENDERER_WEBGL) : "(masked)";
            CX.push(`GL ${String(XX.getParameter(XX.VERSION))} | ${String(XX.getParameter(XX.SHADING_LANGUAGE_VERSION))} | ${String(XX.getParameter(XX.VENDOR))} / ${String(XX.getParameter(XX.RENDERER))}`), CX.push(`GL unmasked ${aX} / ${nX}`);
            const AX = [
              ["MAX_TEXTURE_SIZE", XX.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", XX.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", XX.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", XX.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", XX.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", XX.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", XX.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in XX && AX.push(["MAX_UNIFORM_BLOCK_SIZE", XX.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", XX.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", XX.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", XX.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), CX.push(`GL limits ${AX.map((RX=>{let[CX,fX]=RX;return`${CX} ${String(XX.getParameter(fX))}`})).join(", ")}`);
            const oX = (RX, CX) => {
              const fX = XX.getShaderPrecisionFormat(RX, XX.HIGH_FLOAT),
                aX = XX.getShaderPrecisionFormat(RX, XX.HIGH_INT);
              return `${CX} highp float ${fX?`${fX.rangeMin}/${fX.rangeMax}/${fX.precision}`:"?"} int ${aX?`${aX.rangeMin}/${aX.rangeMax}/${aX.precision}`:"?"}`
            };
            CX.push(`GL precision ${oX(XX.VERTEX_SHADER,"VS")}, ${oX(XX.FRAGMENT_SHADER,"FS")}`);
            const iX = XX.getContextAttributes();
            return CX.push(`GL context ${JSON.stringify(iX)} drawingBuffer ${XX.drawingBufferWidth}x${XX.drawingBufferHeight}${"drawingBufferFormat"in XX?` format 0x${Number(XX.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in XX?` ${String(XX.drawingBufferColorSpace)}`:""}`), CX.push(`GL extensions ${(null!==(RX=XX.getSupportedExtensions())&&void 0!==RX?RX:[]).join(" ")}`), CX
          }(fX)) qX(XX);
        ! function() {
          if (!FX.context) return;
          let XX = 0,
            RX = 0;
          for (const [CX, fX] of VX) !fX.gl.isContextLost() && fX.gl.isProgram(CX) && (RX++, pR(fX.gl, CX, fX), null !== fX.terrain && XX++);
          qX(`programs: ${RX} live of ${VX.length} linked, ${XX} packed terrain; CPU page copies ${Math.round(FX.shadowBytes/1048576)} MiB (${FX.uncopied} over budget)`)
        }()
      }
    }

    function bC(XX) {
      return oC ??= async function(XX) {
        eC(), "webgpu" === fC ? (QC(), "1" === nC.slotCheck && qX("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), nC.slotCheck = "1", await
          function(XX) {
            if (null !== YR) return Promise.resolve();
            const RX = [];
            return YR = RX, new Promise((CX => {
              setTimeout((() => {
                YR = null, qX(`WebGPU draw ranges (${XX}): ${RX.length} terrain draws recorded in a second (first ${LR}; bundles replay without new ones)`);
                for (const XX of RX) qX(XX);
                CX()
              }), 1e3)
            }))
          }(XX), await async function() {
            if (await (0, UR.f)(nC, "slotCheck", ["1"], RC, CC), "1" === nC.slotCheck) return void qX(`slot check: no answer in ${RC} ms (only the storage fetch has one; a later answer logs on its own)`);
            QC()
          }()) : await AR(XX);
        qX(`check (${XX}) done: bloxdDebug.save() downloads it all`)
      }(XX).catch((RX => {
        qX(`check (${XX}) failed: ${String(RX)}`)
      })).finally((() => {
        oC = null
      })), oC
    }

    function QC() {
      void 0 !== nC.slotCheck && "1" !== nC.slotCheck && (qX(nC.slotCheck), delete nC.slotCheck)
    }

    function TC() {
      const XX = XX => iC ? (XX / iC).toFixed(1) : "0",
        RX = function() {
          const XX = DR;
          return DR = {
            draws: 0,
            faces: 0
          }, XX
        }(),
        CX = function() {
          const XX = bR;
          return bR = {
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
          }, XX
        }(),
        fX = function() {
          const XX = QR;
          return QR = {
            buffer: 0,
            texture: 0
          }, XX
        }();
      QC(), ("webgpu" === fC ? RX.draws : CX.inst.draws + CX.tex.draws) > 0 && LC();
      const aX = "webgpu" === fC ? [`terrain ${XX(RX.draws)} draws ${XX(RX.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((XX => CX[XX].draws > 0)).map((RX => `${RX} ${XX(CX[RX].draws)} draws ${XX(CX[RX].faces)} faces a frame`));
      qX(`${iC} frames: ${aX.join(", ")||"no draws"}; uploaded ${Math.round(fX.buffer/1024)} KiB to buffers, ${Math.round(fX.texture/1024)} KiB to data textures`), iC = 0
    }
  },
  5444: (XX, RX, CX) => {
    function fX(XX) {
      if (null === XX) return "backend: none picked (no renderer build)";
      const RX = XX.adapter ? `${XX.adapter.vendor}/${XX.adapter.architecture}` : "none";
      return `backend ${XX.backend}: reason ${XX.reason}, source ${XX.source}, adapter ${RX}`
    }
    CX.d(RX, {
      e: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);