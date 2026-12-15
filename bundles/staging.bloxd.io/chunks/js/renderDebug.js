export const id = 64;
export const ids = [64];
export const modules = {
  7068: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => QO
    });
    var kO = EO(21),
      LO = EO(24),
      zO = EO(1468),
      nO = EO(1527);
    const dO = 3e4,
      BO = 1e3;

    function HO() {
      return "visible" === document.visibilityState && "inGame" === kO.e.get("gameState") && (0, zO.F)()
    }

    function QO(OO, yO) {
      (0, nO.p)() || function(OO, yO, EO) {
        let kO = 0;
        const LO = setInterval((() => {
          yO() && (kO += BO, kO >= OO && (clearInterval(LO), EO()))
        }), BO)
      }(dO, HO, (() => {
        yO().then((() => {
          OO(`saved for the player after ${dO/1e3} s of play`), (0, nO.F)(), LO.l.Bh("chat", {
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
  7059: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      installRenderDebug: () => Ny,
      renderDebugPlayable: () => Yy,
      startRenderDebug: () => Iy,
      waitForDraw: () => Xy
    });
    var kO = EO(2306),
      LO = EO(7068),
      zO = EO(1527);
    const nO = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function dO(OO) {
      return 7 & OO
    }

    function BO(OO) {
      return OO >>> 11 & 1
    }

    function HO(OO) {
      return [1 + (OO >>> 18 & 63), 1 + (OO >>> 24 & 63)]
    }

    function QO(OO, yO) {
      const [EO, , kO] = OO, LO = dO(kO), zO = function(OO, yO, EO) {
        return yO + (1 === (22 >>> OO & 1) ? 4 - EO : EO) & 3
      }(LO, BO(kO), yO), nO = LO >>> 1, [QO, hO] = HO(EO), VO = 1 === zO || 2 === zO ? QO : 0, tO = zO >= 2 ? hO : 0, gO = [63 & EO, EO >>> 6 & 63, EO >>> 12 & 63];
      return gO[2 === nO ? 0 : 2] += VO, gO[1 === nO ? 0 : 1] += tO, gO[1] += function(OO, yO, EO) {
        if (OO >>> 21 & 1) return 0;
        const kO = yO >>> 1 !== 1;
        return (kO ? EO >= 2 : 2 === yO) ? -(OO >>> 12 & 15) / 16 : kO ? (OO >>> 24 & 15) / 16 : 0
      }(kO, LO, zO), gO
    }

    function hO(OO) {
      const yO = Math.max(...HO(OO[0]));
      return 1 === yO ? "1" : yO <= 4 ? "2-4" : yO <= 16 ? "5-16" : "17-64"
    }
    const VO = 16;

    function tO(OO) {
      let yO = 2166136261;
      for (let EO = 0; EO < OO.length; EO++) yO = Math.imul(yO ^ OO[EO], 16777619);
      return yO >>> 0
    }

    function gO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const kO = Math.max(0, yO - EO),
        LO = Math.min(OO.length, yO + EO),
        zO = [];
      for (let nO = kO; nO < LO; nO++) {
        const EO = OO[nO].toString(16).padStart(2, "0");
        zO.push(nO === yO ? `[${EO}]` : EO)
      }
      return zO.join(" ")
    }
    var wO = EO(7073);
    class bO {
      constructor(OO, yO) {
        this.print = OO, this.now = yO, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.hh = [], this.dropped = 0
      }
      line(OO) {
        const yO = this.now();
        if (yO - this.second >= 1e3 && (this.second = yO, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(OO);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${OO} (the last line here: the rest go to bloxdDebug.save())` : OO)
      }
      keep(OO) {
        this.sections++, this.store(OO)
      }
      store(OO) {
        this.hh.push(`${new Date(Date.now()).toISOString()} ${OO}`), this.hh.length > 2e4 && (this.hh.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.hh].join("\n")
      }
    }
    let DO = null;

    function UO() {
      if (null === DO) {
        const OO = new bO((OO => {
          (0, zO.j)("render", OO)
        }), (() => performance.now()));
        (0, zO.g)("render", (() => OO.dump())), DO = OO
      }
      return DO
    }

    function RO(OO) {
      UO().line(OO)
    }

    function KO(OO) {
      UO().keep(OO)
    }

    function cO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return OO.length <= yO ? OO : `${OO.slice(0,yO)}... (${OO.length-yO} more characters)`
    }

    function FO(OO, yO, EO, kO, LO, zO) {
      const nO = wO.G.pendingCheck;
      if (null === nO) return;
      const dO = "undefined" !== typeof WebGL2RenderingContext && OO instanceof WebGL2RenderingContext,
        BO = {
          gl: OO,
          program: EO,
          call: kO,
          zV: LO,
          instances: zO,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (nO.draws.push(BO), dO) try {
        const kO = function(OO) {
          const yO = [],
            EO = new Map,
            kO = Math.min(16, OO.getParameter(wO.j.MAX_VERTEX_ATTRIBS));
          for (let LO = 0; LO < kO; LO++) {
            if (!OO.getVertexAttrib(LO, wO.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const kO = OO.getVertexAttrib(LO, wO.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              zO = OO.getVertexAttribOffset(LO, wO.j.VERTEX_ATTRIB_ARRAY_POINTER),
              nO = OO.getVertexAttrib(LO, wO.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              dO = OO.getVertexAttrib(LO, wO.j.VERTEX_ATTRIB_ARRAY_SIZE),
              BO = OO.getVertexAttrib(LO, wO.j.VERTEX_ATTRIB_ARRAY_TYPE),
              HO = "VERTEX_ATTRIB_ARRAY_INTEGER" in OO && OO.getVertexAttrib(LO, wO.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              QO = "VERTEX_ATTRIB_ARRAY_DIVISOR" in OO ? OO.getVertexAttrib(LO, wO.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            EO.set(LO, {
              buffer: kO,
              offset: zO,
              stride: nO
            }), yO.push(`@${LO} buf#${(0,wO.H)(kO)} +${zO} stride ${nO} ${dO}x0x${BO.toString(16)}${HO?" int":""} div ${QO}`)
          }
          return {
            lines: yO,
            byLocation: EO
          }
        }(OO);
        if (BO.attributes = kO.lines, "inst" === EO.terrain) {
          const {
            group: LO,
            chunk: dO
          } = function(OO, yO, EO) {
            const kO = yO.get(wO.b),
              LO = OO.getVertexAttrib(wO.b, wO.j.CURRENT_VERTEX_ATTRIB),
              zO = kO ? `+${kO.offset}` : LO ? Array.from(LO).slice(0, 3).join(",") : "?";
            let nO = EO.groups.get(zO);
            return void 0 === nO && (nO = EO.groups.size, EO.groups.set(zO, nO)), {
              group: nO,
              chunk: zO
            }
          }(OO, kO.byLocation, nO);
          BO.group = LO, BO.chunk = dO;
          for (const OO of [wO.B, wO.o]) {
            var HO;
            const yO = null === (HO = kO.byLocation.get(OO)) || void 0 === HO ? void 0 : HO.buffer;
            yO && BO.pages.push({
              kind: "buf",
              buffer: yO
            })
          }! function(OO, yO, EO, kO, LO, zO, nO) {
            const dO = kO.get(wO.B),
              BO = nO.parts.get(zO);
            if (void 0 === BO && nO.parts.size >= wO.q) return;
            const HO = Math.min(LO, wO.y, wO.t - (null !== BO && void 0 !== BO ? BO : 0));
            if (null === dO || void 0 === dO || !dO.buffer || HO <= 0) return;
            const QO = fO(OO, yO, EO);
            if (!QO) return;
            const hO = dO.stride || 12,
              VO = pO(OO, dO.buffer, dO.offset, (HO - 1) * hO + 12),
              tO = new DataView(VO.buffer),
              gO = function(OO, yO) {
                const EO = function(OO) {
                    const yO = sO.get(OO);
                    if (void 0 !== yO && (null === yO || OO.isProgram(yO))) return yO;
                    wO.G.inProbe = !0;
                    let EO = null;
                    try {
                      EO = GO(OO, mO, jO, "fed", "the record feed")
                    } finally {
                      wO.G.inProbe = !1
                    }
                    return sO.set(OO, EO), EO
                  }(OO),
                  kO = EO ? JO(OO, EO, yO, (() => {
                    OO.drawArraysInstanced(wO.j.POINTS, 0, 1, yO)
                  }), "decode probe input (the record feed)") : null;
                return kO ? new Uint32Array(kO.buffer) : null
              }(OO, HO);
            gO || nO.fed.failed++;
            const bO = JO(OO, QO, 4 * HO, (() => {
              OO.drawArraysInstanced(wO.j.POINTS, 0, 4, HO)
            }));
            if (!bO) return;
            nO.parts.set(zO, (null !== BO && void 0 !== BO ? BO : 0) + HO);
            for (let wO = 0; wO < HO; wO++) {
              const OO = wO * hO,
                yO = [tO.getUint32(OO, !0), tO.getUint32(OO + 4, !0), tO.getUint32(OO + 8, !0)],
                EO = gO ? [gO[3 * wO], gO[3 * wO + 1], gO[3 * wO + 2]] : yO;
              gO && (nO.fed.records++, EO.some(((OO, EO) => OO !== yO[EO])) && (nO.fed.differing++, nO.fed.first.length < 8 && nO.fed.first.push(`part ${zO} instance ${wO}: fed ${EO.map(uO).join(" ")} buffer ${yO.map(uO).join(" ")}`)));
              for (let kO = 0; kO < 4; kO++) {
                const OO = 3 * (4 * wO + kO);
                nO.vertices.push({
                  record: EO,
                  slot: kO,
                  group: zO,
                  gpu: [bO[OO], bO[OO + 1], bO[OO + 2]]
                })
              }
            }
          }(OO, yO, EO, kO.byLocation, zO, LO, nO)
        } else {
          const kO = oO(OO, yO, 16),
            zO = oO(OO, yO, 8);
          for (const OO of [kO, zO]) OO && BO.pages.push({
            kind: "tex",
            texture: OO
          });
          kO && function(OO, yO, EO, kO, LO, zO) {
            if (zO.parts.size >= wO.q) return;
            const nO = fO(OO, yO, EO);
            if (!nO) return;
            let dO = 6 * wO.t;
            const BO = [];
            for (const [tO, gO] of LO) {
              const OO = Math.min(gO, dO, Math.max(6, 6 * Math.floor(wO.t / LO.length)));
              OO > 0 && (BO.push([tO, OO]), dO -= OO)
            }
            const HO = BO.reduce(((OO, yO) => {
                let [, EO] = yO;
                return OO + EO
              }), 0),
              QO = JO(OO, nO, HO, (() => {
                for (const [yO, EO] of BO) OO.drawArrays(wO.j.POINTS, yO, EO)
              }));
            if (!QO) return;
            let hO = 0;
            for (const [tO, gO] of BO) {
              const yO = Math.floor(tO / 6),
                EO = Math.floor((tO + gO - 1) / 6) - yO + 1,
                LO = iO(OO, kO, wO.g, yO, EO);
              for (let OO = tO; OO < tO + gO; OO++, hO++) {
                var VO;
                const EO = 4 * (Math.floor(OO / 6) - yO),
                  kO = [LO[EO], LO[EO + 1], LO[EO + 2]];
                zO.parts.set(LO[EO + 3], (null !== (VO = zO.parts.get(LO[EO + 3])) && void 0 !== VO ? VO : 0) + (OO % 6 === 0 ? 1 : 0)), zO.vertices.push({
                  record: kO,
                  slot: wO.e[OO % 6],
                  group: LO[EO + 3],
                  gpu: [QO[3 * hO], QO[3 * hO + 1], QO[3 * hO + 2]]
                })
              }
            }
          }(OO, yO, EO, kO, LO, nO)
        }
      } catch (QO) {
        RO(`decode probe failed on program ${(0,wO.O)(EO)}: ${String(QO)}`)
      }
    }

    function fO(OO, yO, EO) {
      if (void 0 !== EO.probe) return EO.probe && ZO(OO, yO, EO.probe), EO.probe;
      EO.probe = null, wO.G.inProbe = !0;
      try {
        EO.probe = function(OO, yO) {
          return GO(OO, (0, wO.L)(yO.vertex), yO.fragment, wO.w, `program ${(0,wO.O)(yO)}'s twin`)
        }(OO, EO)
      } finally {
        wO.G.inProbe = !1
      }
      return EO.probe && ZO(OO, yO, EO.probe), EO.probe
    }

    function GO(OO, yO, EO, kO, LO) {
      const zO = [OO.createShader(wO.j.VERTEX_SHADER), OO.createShader(wO.j.FRAGMENT_SHADER)],
        nO = OO.createProgram();
      if (!nO || !zO[0] || !zO[1]) return null;
      OO.shaderSource(zO[0], yO), OO.shaderSource(zO[1], EO);
      for (const BO of zO) OO.compileShader(BO), OO.attachShader(nO, BO);
      OO.transformFeedbackVaryings(nO, [kO], wO.j.INTERLEAVED_ATTRIBS), OO.linkProgram(nO);
      for (const BO of zO) OO.deleteShader(BO);
      var dO;
      return OO.getProgramParameter(nO, wO.j.LINK_STATUS) ? nO : (RO(`decode probe: ${LO} failed to link: ${cO(null!==(dO=OO.getProgramInfoLog(nO))&&void 0!==dO?dO:"",300)}`), OO.deleteProgram(nO), null)
    }

    function ZO(OO, yO, EO) {
      const kO = OO.getProgramParameter(yO, wO.j.ACTIVE_UNIFORM_BLOCKS);
      for (let dO = 0; dO < kO; dO++) {
        const kO = OO.getActiveUniformBlockName(yO, dO),
          LO = null === kO ? wO.j.INVALID_INDEX : OO.getUniformBlockIndex(EO, kO);
        LO !== wO.j.INVALID_INDEX && OO.uniformBlockBinding(EO, LO, OO.getActiveUniformBlockParameter(yO, dO, wO.j.UNIFORM_BLOCK_BINDING))
      }
      const LO = OO.getParameter(wO.j.CURRENT_PROGRAM);
      OO.useProgram(EO);
      const zO = OO.getProgramParameter(yO, wO.j.ACTIVE_UNIFORMS),
        nO = OO.getActiveUniforms(yO, [...Array(zO).keys()], wO.j.UNIFORM_BLOCK_INDEX);
      for (let dO = 0; dO < zO; dO++) {
        const kO = OO.getActiveUniform(yO, dO);
        if (!kO || -1 !== nO[dO]) continue;
        const LO = kO.name.replace(/\[0\]$/, "");
        for (let zO = 0; zO < kO.size; zO++) {
          const nO = kO.size > 1 ? `${LO}[${zO}]` : kO.name,
            dO = OO.getUniformLocation(yO, nO),
            BO = OO.getUniformLocation(EO, nO);
          dO && BO && vO(OO, BO, kO.type, OO.getUniform(yO, dO))
        }
      }
      OO.useProgram(LO)
    }

    function vO(OO, yO, EO, kO) {
      const LO = ArrayBuffer.isView(kO) ? Array.from(kO) : [Number(kO)];
      switch (EO) {
        case wO.j.FLOAT:
          return void OO.uniform1f(yO, LO[0]);
        case wO.j.FLOAT_VEC2:
          return void OO.uniform2fv(yO, LO);
        case wO.j.FLOAT_VEC3:
          return void OO.uniform3fv(yO, LO);
        case wO.j.FLOAT_VEC4:
          return void OO.uniform4fv(yO, LO);
        case wO.j.FLOAT_MAT3:
          return void OO.uniformMatrix3fv(yO, !1, LO);
        case wO.j.FLOAT_MAT4:
          return void OO.uniformMatrix4fv(yO, !1, LO);
        case wO.j.UNSIGNED_INT:
          return void OO.uniform1ui(yO, LO[0]);
        case wO.j.UNSIGNED_INT_VEC2:
          return void OO.uniform2uiv(yO, LO);
        case wO.j.UNSIGNED_INT_VEC3:
          return void OO.uniform3uiv(yO, LO);
        case wO.j.UNSIGNED_INT_VEC4:
          return void OO.uniform4uiv(yO, LO);
        case wO.j.INT_VEC2:
          return void OO.uniform2iv(yO, LO);
        case wO.j.INT_VEC3:
          return void OO.uniform3iv(yO, LO);
        case wO.j.INT_VEC4:
          return void OO.uniform4iv(yO, LO);
        default:
          OO.uniform1i(yO, LO[0])
      }
    }

    function JO(OO, yO, EO, kO) {
      let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const zO = OO.getParameter(wO.j.CURRENT_PROGRAM),
        nO = OO.getParameter(wO.j.TRANSFORM_FEEDBACK_BINDING),
        dO = OO.getParameter(wO.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        BO = OO.getParameter(wO.j.COPY_READ_BUFFER_BINDING),
        HO = OO.isEnabled(wO.j.RASTERIZER_DISCARD),
        QO = OO.createTransformFeedback(),
        hO = OO.createBuffer();
      wO.G.inProbe = !0;
      try {
        const zO = OO.getError();
        zO !== wO.j.NO_ERROR && RO(`GL error 0x${zO.toString(16)} pending before the decode probe (the renderer's)`), OO.useProgram(yO), OO.bindTransformFeedback(wO.j.TRANSFORM_FEEDBACK, QO), OO.bindBuffer(wO.j.TRANSFORM_FEEDBACK_BUFFER, hO), OO.bufferData(wO.j.TRANSFORM_FEEDBACK_BUFFER, 12 * EO, wO.j.STREAM_READ), OO.bindBufferBase(wO.j.TRANSFORM_FEEDBACK_BUFFER, 0, hO), OO.enable(wO.j.RASTERIZER_DISCARD), OO.beginTransformFeedback(wO.j.POINTS), kO(), OO.endTransformFeedback(), OO.bindBufferBase(wO.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const nO = OO.getError();
        if (nO !== wO.j.NO_ERROR) return RO(`${LO}: GL error 0x${nO.toString(16)} on the feedback draw`), null;
        const dO = new Float32Array(3 * EO);
        return OO.bindBuffer(wO.j.COPY_READ_BUFFER, hO), OO.getBufferSubData(wO.j.COPY_READ_BUFFER, 0, dO), dO
      } finally {
        HO || OO.disable(wO.j.RASTERIZER_DISCARD), OO.bindTransformFeedback(wO.j.TRANSFORM_FEEDBACK, nO), OO.bindBuffer(wO.j.TRANSFORM_FEEDBACK_BUFFER, dO), OO.bindBuffer(wO.j.COPY_READ_BUFFER, BO), OO.deleteTransformFeedback(QO), OO.deleteBuffer(hO), OO.useProgram(zO), wO.G.inProbe = !1
      }
    }

    function pO(OO, yO, EO, kO) {
      const LO = OO.getParameter(wO.j.COPY_READ_BUFFER_BINDING),
        zO = new Uint8Array(kO);
      return OO.bindBuffer(wO.j.COPY_READ_BUFFER, yO), OO.getBufferSubData(wO.j.COPY_READ_BUFFER, EO, zO), OO.bindBuffer(wO.j.COPY_READ_BUFFER, LO), zO
    }
    const mO = `#version 300 es\nlayout(location = ${wO.B}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      jO = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      sO = new WeakMap;

    function oO(OO, yO, EO) {
      const kO = OO.getProgramParameter(yO, wO.j.ACTIVE_UNIFORMS),
        LO = OO.getParameter(wO.j.ACTIVE_TEXTURE);
      try {
        for (let LO = 0; LO < kO; LO++) {
          const kO = OO.getActiveUniform(yO, LO);
          if ((null === kO || void 0 === kO ? void 0 : kO.type) !== wO.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const zO = OO.getUniformLocation(yO, kO.name),
            nO = zO ? OO.getUniform(yO, zO) : -1;
          if (nO < 0) continue;
          OO.activeTexture(wO.j.TEXTURE0 + nO);
          const dO = OO.getParameter(wO.j.TEXTURE_BINDING_2D);
          if (dO && wO.F.get(dO) === EO) return dO
        }
        return null
      } finally {
        OO.activeTexture(LO)
      }
    }

    function iO(OO, yO, EO, kO, LO) {
      const zO = new Uint32Array(4 * LO),
        nO = OO.getParameter(wO.j.READ_FRAMEBUFFER_BINDING),
        dO = OO.createFramebuffer();
      OO.bindFramebuffer(wO.j.READ_FRAMEBUFFER, dO), OO.framebufferTexture2D(wO.j.READ_FRAMEBUFFER, wO.j.COLOR_ATTACHMENT0, wO.j.TEXTURE_2D, yO, 0);
      try {
        let yO = 0;
        for (; yO < LO;) {
          const nO = kO + yO,
            dO = nO % EO,
            BO = Math.min(LO - yO, EO - dO);
          OO.readPixels(dO, Math.floor(nO / EO), BO, 1, wO.j.RGBA_INTEGER, wO.j.UNSIGNED_INT, zO.subarray(4 * yO, 4 * (yO + BO))), yO += BO
        }
      } finally {
        OO.bindFramebuffer(wO.j.READ_FRAMEBUFFER, nO), OO.deleteFramebuffer(dO)
      }
      return zO
    }

    function lO(OO, yO, EO) {
      let kO = 0,
        LO = 0;
      for (let BO = 0; BO < yO.bytes.length; BO += wO.l) {
        kO++;
        const OO = Math.min(BO + wO.l, yO.bytes.length);
        tO(yO.bytes.subarray(BO, OO)) !== tO(EO.subarray(BO, OO)) && LO++
      }
      const zO = `${OO} ${yO.bytes.length} B cpu ${tO(yO.bytes).toString(16)} gpu ${tO(EO).toString(16)}, ${LO}/${kO} blocks differ${yO.missed?`, ${yO.missed} GPU-side writes uncopied`:""}`;
      if (0 === LO) return zO;
      const {
        count: nO,
        offsets: dO
      } = function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const kO = Math.min(OO.length, yO.length);
        let LO = Math.abs(OO.length - yO.length);
        const zO = [];
        for (let nO = 0; nO < kO; nO++) OO[nO] !== yO[nO] && (LO++, zO.length < EO && zO.push(nO));
        return {
          count: LO,
          offsets: zO
        }
      }(yO.bytes, EO);
      return KO([`${zO}: ${nO} bytes differ`, ...dO.map((OO => `  +${OO}: cpu ${gO(yO.bytes,OO)} | gpu ${gO(EO,OO)}`))].join("\n")), `${zO}: ${nO} bytes differ, first at ${dO.join(", ")} (context in the saved file)`
    }

    function TO(OO) {
      if (0 === OO.vertices.length) return void RO(`decode probe (${OO.reason}): no terrain draw probed (${OO.draws.length} seen)`);
      const yO = function(OO) {
          const yO = new Map;
          for (const kO of OO) {
            const OO = yO.get(kO.group);
            OO ? OO.push(kO) : yO.set(kO.group, [kO])
          }
          const EO = {
            vertices: OO.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [kO, LO] of yO) {
            const OO = new Map,
              yO = LO.map((yO => {
                const EO = QO(yO.record, yO.slot),
                  kO = [yO.gpu[0] - EO[0], yO.gpu[1] - EO[1], yO.gpu[2] - EO[2]],
                  LO = kO.map((OO => Math.round(64 * OO))).join(","),
                  zO = OO.get(LO);
                return zO ? zO.count++ : OO.set(LO, {
                  count: 1,
                  offset: kO
                }), EO
              }));
            let zO = [0, 0, 0],
              nO = 0;
            for (const EO of OO.values()) EO.count > nO && (nO = EO.count, zO = EO.offset);
            EO.translations.set(kO, zO), LO.forEach(((OO, kO) => {
              var LO;
              const nO = [yO[kO][0] + zO[0], yO[kO][1] + zO[1], yO[kO][2] + zO[2]];
              if (nO.every(((yO, EO) => {
                  return kO = OO.gpu[EO], LO = yO, Math.abs(kO - LO) <= Math.max(.001, 1e-6 * Math.abs(LO));
                  var kO, LO
                }))) return;
              EO.mismatches++, EO.byDirection[dO(OO.record[2])]++, EO.byDiagonal[BO(OO.record[2])]++;
              const HO = hO(OO.record);
              EO.byBand[HO] = (null !== (LO = EO.byBand[HO]) && void 0 !== LO ? LO : 0) + 1, EO.first.length < VO && EO.first.push({
                ...OO,
                expected: nO
              })
            }))
          }
          return EO
        }(OO.vertices),
        EO = yO.byDirection.map(((OO, yO) => OO ? `${nO[yO]} ${OO}` : "")).filter(Boolean).join(" "),
        kO = Object.entries(yO.byBand).map((OO => {
          let [yO, EO] = OO;
          return `${yO}: ${EO}`
        })).join(" ");
      if (RO(`decode probe (${OO.reason}): ${yO.mismatches}/${yO.vertices} vertices differ from the CPU decode over ${OO.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (yO.mismatches ? ` by direction [${EO}] diagonal [0: ${yO.byDiagonal[0]} 1: ${yO.byDiagonal[1]}] extent [${kO}]` : "")), OO.fed.records > 0 || OO.fed.failed > 0) {
        RO(`decode probe input: ${OO.fed.differing}/${OO.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (OO.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (OO.fed.failed ? `; the feed failed on ${OO.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const yO of OO.fed.first) RO(`  ${yO}`)
      }
      for (const LO of yO.first) {
        const [OO, yO, EO] = LO.record;
        RO(`  mismatch part ${LO.group} r0 ${OO.toString(16)} r1 ${yO.toString(16)} r2 ${EO.toString(16)} slot ${LO.slot} (${nO[dO(EO)]}): expected ${LO.expected.map(qO).join(",")} gpu ${LO.gpu.map(qO).join(",")}`)
      }
      KO(`decode probe translations: ${[...yO.translations].map((OO=>{let[yO,EO]=OO;return`${yO}: ${EO.map(qO).join(",")}`})).join("; ")}`)
    }

    function uO(OO) {
      return OO.toString(16)
    }

    function qO(OO) {
      return Number.isInteger(OO) ? String(OO) : OO.toFixed(3)
    }

    function xO(OO) {
      return null !== wO.G.pendingCheck ? Promise.resolve() : new Promise((yO => {
        let EO = !1;
        const kO = {
          reason: OO,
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
        wO.G.pendingCheck = kO;
        const LO = () => {
            wO.G.pendingCheck = null;
            try {
              ! function(OO) {
                RO(`draw ranges (${OO.reason}): ${OO.terrainDraws} terrain draws in the frame, the first ${OO.draws.length} here`);
                for (const yO of OO.draws) {
                  const OO = yO.zV.slice(0, 8).map((OO => {
                      let [yO, EO] = OO;
                      return `${yO}+${EO}`
                    })).join(" "),
                    EO = yO.zV.length > 8 ? ` (+${yO.zV.length-8} ranges)` : "";
                  RO(`  ${(0,wO.O)(yO.program)} ${yO.program.terrain} ${yO.call} ${OO}${EO} x${yO.instances}${yO.group>=0?` part ${yO.group} chunk ${yO.chunk}`:""} | ${yO.attributes.join(" | ")}`)
                }
              }(kO), TO(kO);
              kO.draws.some((OO => "undefined" !== typeof WebGL2RenderingContext && OO.gl instanceof WebGL2RenderingContext)) || 0 === kO.draws.length ? function(OO) {
                const yO = [],
                  EO = new Map;
                for (const kO of OO)
                  if ("undefined" !== typeof WebGL2RenderingContext && kO.gl instanceof WebGL2RenderingContext)
                    for (const OO of kO.pages) EO.set("buf" === OO.kind ? OO.buffer : OO.texture, {
                      page: OO,
                      gl: kO.gl
                    });
                for (const [kO, {
                    page: LO,
                    gl: zO
                  }] of EO) {
                  const OO = wO.R.get(kO);
                  if (!OO) {
                    yO.push(`${LO.kind}#${(0,wO.H)(kO)}: no CPU copy (${wO.G.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === LO.kind) {
                    yO.push(lO(`buf#${OO.id}`, OO, pO(zO, LO.buffer, 0, OO.bytes.length)));
                    continue
                  }
                  const EO = iO(zO, LO.texture, OO.width, 0, OO.width * OO.height),
                    nO = 16 === OO.texelBytes ? new Uint8Array(EO.buffer) : new Uint8Array(new Uint16Array(EO).buffer);
                  yO.push(lO(`tex#${OO.id} (${16===OO.texelBytes?"records":"light"})`, OO, nO))
                }
                for (const kO of yO) RO(`page readback ${kO}`)
              }(kO.draws) : RO("page readback: none on WebGL1 (no buffer readback)")
            } catch (OO) {
              RO(`check failed: ${String(OO)}`)
            }
            yO()
          },
          zO = () => {
            if (kO.draws.length > 0 && !EO) return EO = !0, void setTimeout(LO, 0);
            EO || requestAnimationFrame(zO)
          };
        requestAnimationFrame(zO), setTimeout((() => {
          EO || (EO = !0, LO())
        }), 5e3)
      }))
    }
    var NO = EO(7082);
    let IO = !1;
    const YO = new WeakMap,
      XO = new WeakMap,
      aO = new WeakMap,
      CO = {
        gl: 0,
        lost: 0
      };
    let PO = {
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
      rO = {
        buffer: 0,
        texture: 0
      },
      WO = 0;

    function AO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (OO instanceof ArrayBuffer) return new Uint8Array(OO, yO, EO || void 0);
      if (!ArrayBuffer.isView(OO)) return null;
      const kO = "BYTES_PER_ELEMENT" in OO ? OO.BYTES_PER_ELEMENT : 1,
        LO = OO.byteOffset + yO * kO,
        zO = EO ? EO * kO : OO.byteLength - yO * kO;
      return new Uint8Array(OO.buffer, LO, Math.max(0, zO))
    }

    function eO(OO, yO) {
      const EO = function(OO) {
        switch (OO) {
          case wO.j.ARRAY_BUFFER:
            return wO.j.ARRAY_BUFFER_BINDING;
          case wO.j.ELEMENT_ARRAY_BUFFER:
            return wO.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case wO.j.COPY_READ_BUFFER:
            return wO.j.COPY_READ_BUFFER_BINDING;
          case wO.j.COPY_WRITE_BUFFER:
            return wO.j.COPY_WRITE_BUFFER_BINDING;
          case wO.j.UNIFORM_BUFFER:
            return wO.j.UNIFORM_BUFFER_BINDING;
          case wO.j.PIXEL_UNPACK_BUFFER:
            return wO.j.PIXEL_UNPACK_BUFFER_BINDING;
          case wO.j.TRANSFORM_FEEDBACK_BUFFER:
            return wO.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(yO);
      return EO ? OO.getParameter(EO) : null
    }

    function SO(OO) {
      const yO = wO.R.get(OO);
      yO && (wO.G.shadowBytes -= yO.bytes.length, wO.R.delete(OO))
    }

    function MO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      SO(OO), wO.G.shadowBytes + yO > wO.E ? wO.G.uncopied++ : (wO.G.shadowBytes += yO, wO.R.set(OO, {
        id: (0, wO.H)(OO),
        bytes: new Uint8Array(yO),
        width: EO,
        height: kO,
        texelBytes: LO,
        missed: 0
      }))
    }

    function Oy(OO, yO) {
      for (const EO of ["deleteBuffer", "deleteTexture"])(0, NO.k)(OO, EO, (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return EO[0] && SO(EO[0]), (0, NO.g)(OO, this, EO)
      }));
      (0, NO.k)(OO, "shaderSource", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return EO[0] && "string" === typeof EO[1] && YO.set(EO[0], EO[1]), (0, NO.g)(OO, this, EO)
      })), (0, NO.k)(OO, "attachShader", (OO => function() {
        for (var yO, EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
        const zO = kO[0],
          nO = null !== (yO = XO.get(zO)) && void 0 !== yO ? yO : [];
        return nO.push(kO[1]), XO.set(zO, nO), (0, NO.g)(OO, this, kO)
      })), (0, NO.k)(OO, "linkProgram", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = (0, NO.g)(OO, this, EO);
        return wO.G.inProbe || function(OO, yO) {
          var EO, kO, LO;
          "undefined" !== typeof HTMLCanvasElement && OO.canvas instanceof HTMLCanvasElement && function(OO) {
            if (ny.has(OO)) return;
            ny.add(OO);
            for (const yO of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) OO.addEventListener(yO, (OO => {
              CO.lost < NO.b && (CO.lost++, RO(`${yO}${"statusMessage"in OO?`: ${String(OO.statusMessage)}`:""}`))
            }))
          }(OO.canvas);
          wO.G.context ??= OO;
          const zO = null !== (EO = XO.get(yO)) && void 0 !== EO ? EO : [];
          let nO = "",
            dO = "";
          for (const QO of zO) {
            var BO;
            const OO = null !== (BO = YO.get(QO)) && void 0 !== BO ? BO : "";
            /\bgl_Position\b/.test(OO) ? nO = OO : dO = OO
          }
          const HO = {
            id: (0, wO.H)(yO),
            name: null !== (kO = null === (LO = wO.A.exec(nO)) || void 0 === LO ? void 0 : LO[1]) && void 0 !== kO ? kO : null,
            gl: OO,
            vertex: nO,
            fragment: dO,
            terrain: Ey(nO),
            checked: !1,
            firstDraw: !1
          };
          if (aO.set(yO, HO), wO.I.push([yO, HO]), null !== HO.terrain) {
            const yO = zO.map((yO => {
              var EO;
              return null !== (EO = OO.getShaderInfoLog(yO)) && void 0 !== EO ? EO : ""
            })).filter((OO => "" !== OO.trim()));
            yO.length > 0 && KO(`program ${(0,wO.O)(HO)} (${HO.terrain}) shader logs:\n${cO(yO.join("\n"))}`)
          }
        }(this, EO[0]), LO
      })), (0, NO.k)(OO, "bufferData", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = (0, NO.g)(OO, this, EO);
        if (!wO.G.inProbe) {
          const OO = eO(this, EO[0]);
          if (OO) {
            var zO, nO, dO;
            const yO = "number" === typeof EO[1] ? null : AO(EO[1], null !== (zO = EO[3]) && void 0 !== zO ? zO : 0, null !== (nO = EO[4]) && void 0 !== nO ? nO : 0);
            var BO;
            if (MO(OO, "number" === typeof EO[1] ? EO[1] : null !== (dO = null === yO || void 0 === yO ? void 0 : yO.length) && void 0 !== dO ? dO : 0), yO) null === (BO = wO.R.get(OO)) || void 0 === BO || BO.bytes.set(yO)
          }
        }
        return LO
      })), (0, NO.k)(OO, "bufferSubData", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = (0, NO.g)(OO, this, EO);
        if (!wO.G.inProbe) {
          var zO, nO;
          const OO = eO(this, EO[0]),
            yO = OO ? wO.R.get(OO) : void 0,
            kO = AO(EO[2], null !== (zO = EO[3]) && void 0 !== zO ? zO : 0, null !== (nO = EO[4]) && void 0 !== nO ? nO : 0);
          if (yO && kO) {
            const OO = EO[1];
            yO.bytes.set(kO.subarray(0, Math.max(0, yO.bytes.length - OO)), OO), yy("buffer", yO, OO, kO.length)
          }
        }
        return LO
      })), yO && ((0, NO.k)(OO, "copyBufferSubData", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = (0, NO.g)(OO, this, EO);
        if (!wO.G.inProbe) {
          const [OO, yO, kO, LO, zO] = EO, nO = eO(this, OO), dO = eO(this, yO), BO = nO ? wO.R.get(nO) : void 0, HO = dO ? wO.R.get(dO) : void 0;
          HO && (BO ? HO.bytes.set(BO.bytes.slice(kO, kO + zO), LO) : HO.missed++)
        }
        return LO
      })), (0, NO.k)(OO, "texStorage2D", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = (0, NO.g)(OO, this, EO),
          [, , zO, nO, dO] = EO;
        if (!wO.G.inProbe && (zO === wO.j.RGBA32UI || zO === wO.j.RGBA16UI)) {
          const OO = this.getParameter(wO.j.TEXTURE_BINDING_2D),
            yO = zO === wO.j.RGBA32UI ? 16 : 8;
          OO && (wO.F.set(OO, yO), MO(OO, nO * dO * yO, nO, dO, yO))
        }
        return LO
      })), (0, NO.k)(OO, "texSubImage2D", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = (0, NO.g)(OO, this, EO);
        return !wO.G.inProbe && EO.length >= 9 && EO[0] === wO.j.TEXTURE_2D && 0 === EO[1] && function(OO, yO) {
          var EO;
          const kO = OO.getParameter(wO.j.TEXTURE_BINDING_2D),
            LO = kO ? wO.R.get(kO) : void 0;
          if (!LO) return;
          const [, , zO, nO, dO, BO] = yO;
          let HO = AO(yO[8], null !== (EO = yO[9]) && void 0 !== EO ? EO : 0);
          if (null === HO && "number" === typeof yO[8]) {
            const EO = eO(OO, wO.j.PIXEL_UNPACK_BUFFER),
              kO = EO ? wO.R.get(EO) : void 0;
            HO = kO ? kO.bytes.subarray(yO[8]) : null
          }
          if (null === HO) return void LO.missed++;
          const QO = OO.getParameter(wO.j.UNPACK_ROW_LENGTH) || dO,
            hO = OO.getParameter(wO.j.UNPACK_SKIP_ROWS),
            VO = OO.getParameter(wO.j.UNPACK_SKIP_PIXELS),
            tO = LO.texelBytes;
          for (let gO = 0; gO < BO; gO++) {
            const OO = ((hO + gO) * QO + VO) * tO,
              yO = ((nO + gO) * LO.width + zO) * tO;
            LO.bytes.set(HO.subarray(OO, OO + dO * tO), yO)
          }
          yy("texture", LO, (nO * LO.width + zO) * tO, dO * BO * tO)
        }(this, EO), LO
      })), (0, NO.k)(OO, "copyTexSubImage2D", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = EO[0] === wO.j.TEXTURE_2D ? this.getParameter(wO.j.TEXTURE_BINDING_2D) : null,
          zO = LO ? wO.R.get(LO) : void 0;
        return zO && zO.missed++, (0, NO.g)(OO, this, EO)
      })));
      for (const EO of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, NO.k)(OO, EO, (OO => function() {
        for (var yO = arguments.length, kO = new Array(yO), LO = 0; LO < yO; LO++) kO[LO] = arguments[LO];
        const zO = (0, NO.g)(OO, this, kO);
        return wO.G.inProbe || Ly(this, EO, kO), zO
      }));
      (0, NO.k)(OO, "getExtension", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        const LO = (0, NO.g)(OO, this, EO);
        return LO && "object" === typeof LO && function(OO, yO, EO) {
          const kO = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(yO in kO) || EO.bloxdRenderDebug) return;
          EO.bloxdRenderDebug = !0;
          for (const LO of kO[yO]) {
            const yO = EO[LO];
            "function" === typeof yO && (EO[LO] = function() {
              for (var kO = arguments.length, zO = new Array(kO), nO = 0; nO < kO; nO++) zO[nO] = arguments[nO];
              const dO = (0, NO.g)(yO, EO, zO);
              return wO.G.inProbe || Ly(OO, LO, zO), dO
            })
          }
        }(this, EO[0], LO), LO
      }))
    }

    function yy(OO, yO, EO, kO) {
      rO[OO] += kO, WO < 32 && yO.bytes.length >= 1 << 20 && (WO++, KO(`upload ${OO} #${yO.id} +${EO} ${kO} B`))
    }

    function Ey(OO) {
      if (!OO.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(OO) || /in uvec3 _p2vs_location0\b/.test(OO) ? "inst" : "tex"
    }

    function ky(OO, yO, EO) {
      var kO;
      if (EO.checked) return;
      EO.checked = !0;
      const LO = OO.getProgramParameter(yO, wO.j.LINK_STATUS),
        zO = (null !== (kO = OO.getProgramInfoLog(yO)) && void 0 !== kO ? kO : "").trim();
      var nO;
      null === EO.terrain && LO || (RO(`program ${(0,wO.O)(EO)} ${null!==(nO=EO.terrain)&&void 0!==nO?nO:"other"} link ${LO?"ok":"FAILED"}${zO?`: ${cO(zO,300)}`:""}`), zO && KO(`program ${(0,wO.O)(EO)} link log:\n${cO(zO)}`))
    }

    function Ly(OO, yO, EO) {
      var kO;
      const LO = OO.getParameter(wO.j.CURRENT_PROGRAM),
        zO = LO ? aO.get(LO) : void 0;
      if (!LO || !zO) return;
      const nO = null !== (kO = zO.terrain) && void 0 !== kO ? kO : "other",
        {
          zV: dO,
          instances: BO
        } = function(OO, yO) {
          switch (OO) {
            case "drawArrays":
              return {
                zV: [
                  [yO[1], yO[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                zV: [
                  [yO[1], yO[2]]
                ], instances: yO[3]
              };
            case "drawElements":
              return {
                zV: [
                  [0, yO[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                zV: [
                  [0, yO[1]]
                ], instances: yO[4]
              };
            case "multiDrawArraysWEBGL": {
              const OO = yO[1],
                EO = yO[3],
                kO = yO[2],
                LO = yO[4],
                zO = [];
              for (let nO = 0; nO < yO[5]; nO++) zO.push([OO[kO + nO], EO[LO + nO]]);
              return {
                zV: zO,
                instances: 1
              }
            }
            default:
              return {
                zV: [], instances: 0
              }
          }
        }(yO, EO),
        HO = "inst" === zO.terrain ? BO : dO.reduce(((OO, yO) => {
          let [, EO] = yO;
          return OO + EO
        }), 0) / 6;
      if (PO[nO].draws++, PO[nO].faces += HO, null === zO.terrain) return;
      if (wO.G.context = OO, !zO.firstDraw) {
        zO.firstDraw = !0, ky(OO, LO, zO), zy || (zy = !0, RO(function(OO) {
          var yO;
          const EO = OO.getParameter(wO.j.DEPTH_FUNC),
            kO = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let LO = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in OO && OO.getParameter(wO.j.DRAW_FRAMEBUFFER_BINDING)) {
            const yO = OO;
            LO = yO.getFramebufferAttachmentParameter(wO.j.DRAW_FRAMEBUFFER, wO.j.DEPTH_ATTACHMENT, wO.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(yO.getFramebufferAttachmentParameter(wO.j.DRAW_FRAMEBUFFER,wO.j.DEPTH_ATTACHMENT,wO.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(yO.getFramebufferAttachmentParameter(wO.j.DRAW_FRAMEBUFFER,wO.j.DEPTH_ATTACHMENT,wO.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const zO = OO.getParameter(wO.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(yO=kO[EO])&&void 0!==yO?yO:`0x${EO.toString(16)}`} clear ${zO}${516===EO||518===EO?" (reverse-Z)":""}, samples ${String(OO.getParameter(wO.j.SAMPLES))}, ${LO}`
        }(OO)));
        const EO = OO.getError();
        EO !== wO.j.NO_ERROR && CO.gl < NO.b && (CO.gl++, RO(`GL error 0x${EO.toString(16)} after program ${(0,wO.O)(zO)}'s first terrain draw (${yO})`))
      }
      const QO = wO.G.pendingCheck;
      null !== QO && (QO.terrainDraws++, QO.draws.length < NO.c && FO(OO, LO, zO, yO, dO, BO))
    }
    let zy = !1;
    const ny = new WeakSet;
    var dy = EO(6453),
      By = EO(7096);
    const Hy = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let Qy = !1;
    const hy = new WeakSet,
      Vy = new WeakMap,
      ty = new WeakMap,
      gy = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let wy = 0,
      by = !1,
      Dy = null,
      Uy = {
        draws: 0,
        faces: 0
      };

    function Ry(OO) {
      const yO = globalThis[OO];
      return null === yO || void 0 === yO ? void 0 : yO.prototype
    }

    function Ky(OO) {
      return OO && "function" === typeof OO[Symbol.iterator] ? [...OO].sort().join(" ") : ""
    }

    function cy(OO, yO) {
      const EO = null !== OO && void 0 !== OO ? OO : {},
        kO = null !== yO && void 0 !== yO ? yO : Object.keys(Object.getPrototypeOf(EO)).concat(Object.keys(EO));
      return [...new Set(kO)].filter((OO => "number" === typeof EO[OO])).map((OO => `${OO} ${String(EO[OO])}`)).join(", ")
    }

    function Fy(OO, yO) {
      var EO;
      const kO = null !== (EO = yO.vertex) && void 0 !== EO ? EO : {};
      if (kO.module && hy.has(kO.module)) {
        var LO;
        const EO = String(null !== (LO = kO.entryPoint) && void 0 !== LO ? LO : "");
        if (EO.startsWith("vs_packed") && Vy.set(OO, EO), !by) {
          var zO, nO, dO, BO, HO;
          by = !0;
          const OO = null !== (zO = yO.depthStencil) && void 0 !== zO ? zO : {},
            kO = null !== (nO = yO.multisample) && void 0 !== nO ? nO : {},
            LO = String(null !== (dO = OO.depthCompare) && void 0 !== dO ? dO : "");
          RO(`WebGPU terrain pipeline ${EO}: depth ${String(null!==(BO=OO.format)&&void 0!==BO?BO:"none")} ${LO}${LO.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(HO=kO.count)&&void 0!==HO?HO:1)}`)
        }
      }
    }

    function fy(OO) {
      (0, NO.k)(OO, "setPipeline", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return ty.set(this, EO[0]), (0, NO.g)(OO, this, EO)
      }));
      for (const yO of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, NO.k)(OO, yO, (OO => function() {
        const EO = ty.get(this),
          kO = EO ? Vy.get(EO) : void 0;
        for (var LO = arguments.length, zO = new Array(LO), nO = 0; nO < LO; nO++) zO[nO] = arguments[nO];
        return void 0 !== kO && Gy(yO, kO, zO), (0, NO.g)(OO, this, zO)
      }))
    }

    function Gy(OO, yO, EO) {
      var kO;
      (Uy.draws++, "draw" === OO || "drawIndexed" === OO) && (Uy.faces += EO[0] * (null !== (kO = EO[1]) && void 0 !== kO ? kO : 1) / 6);
      if (null !== Dy && Dy.length < NO.c) {
        const kO = ("draw" === OO ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === OO ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((yO, kO) => {
          const LO = OO.endsWith("Indirect") ? EO[1] : EO[kO];
          return `${yO} ${String(null!==LO&&void 0!==LO?LO:"instances"===yO?1:0)}`
        }));
        Dy.push(`  ${yO} ${OO} ${kO.join(" ")}`)
      }
    }

    function Zy() {
      if (Qy || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      Qy = !0, (0, NO.k)(Ry("GPU"), "requestAdapter", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return (0, NO.g)(OO, this, EO).then((OO => {
          var yO;
          OO ? function(OO) {
            var yO;
            const EO = null !== (yO = OO.info) && void 0 !== yO ? yO : {};
            RO(`WebGPU adapter ${["vendor","architecture","device","description"].map((OO=>{var yO;return`${OO} "${String(null!==(yO=EO[OO])&&void 0!==yO?yO:"")}"`})).join(" ")}${OO.isFallbackAdapter?" (fallback)":""}`), RO(`WebGPU adapter features ${Ky(OO.features)}`), RO(`WebGPU adapter limits ${cy(OO.limits,Hy)}`), KO(`WebGPU adapter all limits ${cy(OO.limits,null)}`)
          }(OO) : RO(`WebGPU requestAdapter(${JSON.stringify(null!==(yO=EO[0])&&void 0!==yO?yO:{})}) gave none`);
          return OO
        }))
      })), (0, NO.k)(Ry("GPUAdapter"), "requestDevice", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return (0, NO.g)(OO, this, EO).then((OO => (function(OO) {
          RO(`WebGPU device features ${Ky(OO.features)}`), RO(`WebGPU device limits ${cy(OO.limits,Hy)}`), OO.addEventListener("uncapturederror", (OO => {
            if (gy.uncaptured < NO.b) {
              var yO, EO, kO;
              gy.uncaptured++;
              const LO = OO.error;
              RO(`WebGPU uncaptured ${null!==(yO=null===LO||void 0===LO||null===(EO=LO.constructor)||void 0===EO?void 0:EO.name)&&void 0!==yO?yO:"error"}: ${cO(String(null!==(kO=null===LO||void 0===LO?void 0:LO.message)&&void 0!==kO?kO:""),600)}`)
            }
          }));
          const yO = OO.lost;
          null === yO || void 0 === yO || yO.then((OO => {
            var yO;
            RO(`WebGPU device lost (${String(OO.reason)}): ${cO(String(null!==(yO=OO.message)&&void 0!==yO?yO:""),600)}`)
          }))
        }(OO), OO)), (OO => {
          throw RO(`WebGPU requestDevice failed: ${String(OO)}`), OO
        }))
      }));
      const OO = Ry("GPUDevice");
      (0, NO.k)(OO, "createShaderModule", (OO => function() {
        for (var yO, EO, kO = arguments.length, LO = new Array(kO), zO = 0; zO < kO; zO++) LO[zO] = arguments[zO];
        const nO = (0, NO.g)(OO, this, LO);
        return function(OO, yO) {
          const EO = yO.includes("decodeQuad");
          EO && hy.add(OO);
          const kO = OO.getCompilationInfo;
          null === kO || void 0 === kO || kO.call(OO).then((OO => {
            if (0 === OO.messages.length && !EO) return;
            const yO = {};
            for (const EO of OO.messages) {
              var kO;
              yO[String(EO.type)] = (null !== (kO = yO[String(EO.type)]) && void 0 !== kO ? kO : 0) + 1
            }
            const LO = OO.messages.map((OO => `${String(OO.type)} ${String(OO.lineNum)}:${String(OO.linePos)} ${String(OO.message)}`)).join("\n");
            gy.compile < NO.b && (gy.compile++, RO(`WebGPU ${EO?"terrain ":""}shader module compiled: ${JSON.stringify(yO)}${LO?` first: ${cO(LO.split("\n")[0],300)}`:""}`)), LO && KO(`WebGPU shader module messages:\n${cO(LO)}`)
          }))
        }(nO, String(null !== (yO = (null !== (EO = LO[0]) && void 0 !== EO ? EO : {}).code) && void 0 !== yO ? yO : "")), nO
      })), (0, NO.k)(OO, "createRenderPipeline", (OO => function() {
        for (var yO, EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
        const zO = (0, NO.g)(OO, this, kO);
        return Fy(zO, null !== (yO = kO[0]) && void 0 !== yO ? yO : {}), zO
      })), (0, NO.k)(OO, "createRenderPipelineAsync", (OO => function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return (0, NO.g)(OO, this, EO).then((OO => {
          var yO;
          return Fy(OO, null !== (yO = EO[0]) && void 0 !== yO ? yO : {}), OO
        }), (OO => {
          var yO;
          throw function(OO, yO) {
            var EO, kO, LO;
            if (gy.rejected >= NO.b) return;
            gy.rejected++;
            const {
              reason: zO,
              message: nO
            } = null !== yO && void 0 !== yO ? yO : {}, dO = String(null !== (EO = (null !== (kO = OO.vertex) && void 0 !== kO ? kO : {}).entryPoint) && void 0 !== EO ? EO : "");
            RO(`WebGPU pipeline "${String(null!==(LO=OO.label)&&void 0!==LO?LO:"")}" ${dO} rejected (${String(null!==zO&&void 0!==zO?zO:"no reason")}): ${cO(String(null!==nO&&void 0!==nO?nO:yO),600)}`)
          }(null !== (yO = EO[0]) && void 0 !== yO ? yO : {}, OO), OO
        }))
      })), (0, NO.k)(Ry("GPUCanvasContext"), "configure", (OO => function() {
        for (var yO, EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
        const zO = null !== (yO = kO[0]) && void 0 !== yO ? yO : {};
        var nO, dO;
        wy++ < 3 && RO(`WebGPU canvas ${String(zO.format)} ${String(null!==(nO=zO.colorSpace)&&void 0!==nO?nO:"srgb")} alpha ${String(null!==(dO=zO.alphaMode)&&void 0!==dO?dO:"opaque")}`);
        return (0, NO.g)(OO, this, kO)
      })), fy(Ry("GPURenderPassEncoder")), fy(Ry("GPURenderBundleEncoder"))
    }
    const vy = 1e4,
      Jy = 6e4,
      py = 5e3,
      my = 3e3,
      jy = 100;
    let sy = null,
      oy = !1,
      iy = {
        ...dy.b
      },
      ly = !1,
      Ty = null,
      uy = 0,
      qy = () => {};
    const xy = new Promise((OO => {
      qy = OO
    }));

    function Ny() {
      var OO;
      oy || (oy = !0, iy = Object.assign(window.bloxdRenderDebug ??= {
        ...dy.b
      }, {
        faceCull: "0" === (0, zO.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (OO = (0, zO.m)("adrenoProbe")) && void 0 !== OO ? OO : ""
      }), RO("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), IO || "undefined" === typeof window || (IO = !0, "undefined" !== typeof WebGL2RenderingContext && Oy(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && Oy(WebGLRenderingContext.prototype, !1)), Zy(), (0, zO.c)("renderProbe", (() => {
        Py("console")
      })), ay(), setInterval(Wy, py))
    }

    function Iy(OO) {
      var yO, EO;
      Ny(), sy = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.backend) && void 0 !== yO ? yO : null;
      const kO = `, renderer param ${null!==(EO=(0,zO.m)("renderer"))&&void 0!==EO?EO:"none"}, faceCull ${"0"===iy.faceCull?"off (whole parts)":"on"}, adrenoProbe ${iy.adrenoProbe||"none"}`;
      RO(`${(0,By.c)(OO)}${null===OO?"":kO}`)
    }

    function Yy() {
      const OO = performance.now(),
        yO = Xy(xy, vy, Jy).then((yO => Py(`${Math.round((performance.now()-OO)/1e3)} s after playable${yO?"":", no terrain drawn yet"}`)));
      (0, LO.b)(RO, (async () => {
        await yO, await Ty
      }))
    }
    async function Xy(OO, yO, EO) {
      const LO = (0, kO.d)(EO).then((() => !1));
      return await (0, kO.d)(yO), Promise.race([OO.then((() => !0)), LO])
    }

    function ay() {
      requestAnimationFrame((() => {
        uy++, ay()
      }))
    }

    function Cy() {
      var OO, yO, EO;
      if (ly) return;
      (ly = !0, RO(`renderer caps ${null!==(OO=iy.caps)&&void 0!==OO?OO:"(not noted)"}; terrain fetch ${null!==(yO=iy.fetch)&&void 0!==yO?yO:"(not noted)"}`), iy.adrenoProbe) && RO(`adrenoProbe ${iy.adrenoProbe} asked; in force (storage fetch only): ${null!==(EO=iy.probe)&&void 0!==EO?EO:"(not noted)"}`);
      const kO = wO.G.context;
      if (kO) {
        for (const OO of function(OO) {
            var yO;
            const EO = [],
              kO = OO.getExtension("WEBGL_debug_renderer_info"),
              LO = kO ? OO.getParameter(kO.UNMASKED_VENDOR_WEBGL) : "(masked)",
              zO = kO ? OO.getParameter(kO.UNMASKED_RENDERER_WEBGL) : "(masked)";
            EO.push(`GL ${String(OO.getParameter(OO.VERSION))} | ${String(OO.getParameter(OO.SHADING_LANGUAGE_VERSION))} | ${String(OO.getParameter(OO.VENDOR))} / ${String(OO.getParameter(OO.RENDERER))}`), EO.push(`GL unmasked ${LO} / ${zO}`);
            const nO = [
              ["MAX_TEXTURE_SIZE", OO.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", OO.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", OO.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", OO.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", OO.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", OO.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", OO.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in OO && nO.push(["MAX_UNIFORM_BLOCK_SIZE", OO.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", OO.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", OO.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", OO.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), EO.push(`GL limits ${nO.map((yO=>{let[EO,kO]=yO;return`${EO} ${String(OO.getParameter(kO))}`})).join(", ")}`);
            const dO = (yO, EO) => {
              const kO = OO.getShaderPrecisionFormat(yO, OO.HIGH_FLOAT),
                LO = OO.getShaderPrecisionFormat(yO, OO.HIGH_INT);
              return `${EO} highp float ${kO?`${kO.rangeMin}/${kO.rangeMax}/${kO.precision}`:"?"} int ${LO?`${LO.rangeMin}/${LO.rangeMax}/${LO.precision}`:"?"}`
            };
            EO.push(`GL precision ${dO(OO.VERTEX_SHADER,"VS")}, ${dO(OO.FRAGMENT_SHADER,"FS")}`);
            const BO = OO.getContextAttributes();
            return EO.push(`GL context ${JSON.stringify(BO)} drawingBuffer ${OO.drawingBufferWidth}x${OO.drawingBufferHeight}${"drawingBufferFormat"in OO?` format 0x${Number(OO.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in OO?` ${String(OO.drawingBufferColorSpace)}`:""}`), EO.push(`GL extensions ${(null!==(yO=OO.getSupportedExtensions())&&void 0!==yO?yO:[]).join(" ")}`), EO
          }(kO)) RO(OO);
        ! function() {
          if (!wO.G.context) return;
          let OO = 0,
            yO = 0;
          for (const [EO, kO] of wO.I) !kO.gl.isContextLost() && kO.gl.isProgram(EO) && (yO++, ky(kO.gl, EO, kO), null !== kO.terrain && OO++);
          RO(`programs: ${yO} live of ${wO.I.length} linked, ${OO} packed terrain; CPU page copies ${Math.round(wO.G.shadowBytes/1048576)} MiB (${wO.G.uncopied} over budget)`)
        }()
      }
    }

    function Py(OO) {
      return Ty ??= async function(OO) {
        Cy(), "webgpu" === sy ? (ry(), "1" === iy.slotCheck && RO("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), iy.slotCheck = "1", await
          function(OO) {
            if (null !== Dy) return Promise.resolve();
            const yO = [];
            return Dy = yO, new Promise((EO => {
              setTimeout((() => {
                Dy = null, RO(`WebGPU draw ranges (${OO}): ${yO.length} terrain draws recorded in a second (first ${NO.c}; bundles replay without new ones)`);
                for (const OO of yO) RO(OO);
                EO()
              }), 1e3)
            }))
          }(OO), await async function() {
            if (await (0, dy.i)(iy, "slotCheck", ["1"], my, jy), "1" === iy.slotCheck) return void RO(`slot check: no answer in ${my} ms (only the storage fetch has one; a later answer logs on its own)`);
            ry()
          }()) : await xO(OO);
        RO(`check (${OO}) done: bloxdDebug.save() downloads it all`)
      }(OO).catch((yO => {
        RO(`check (${OO}) failed: ${String(yO)}`)
      })).finally((() => {
        Ty = null
      })), Ty
    }

    function ry() {
      void 0 !== iy.slotCheck && "1" !== iy.slotCheck && (RO(iy.slotCheck), delete iy.slotCheck)
    }

    function Wy() {
      const OO = OO => uy ? (OO / uy).toFixed(1) : "0",
        yO = function() {
          const OO = Uy;
          return Uy = {
            draws: 0,
            faces: 0
          }, OO
        }(),
        EO = function() {
          const OO = PO;
          return PO = {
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
          }, OO
        }(),
        kO = function() {
          const OO = rO;
          return rO = {
            buffer: 0,
            texture: 0
          }, OO
        }();
      ry(), ("webgpu" === sy ? yO.draws : EO.inst.draws + EO.tex.draws) > 0 && qy();
      const LO = "webgpu" === sy ? [`terrain ${OO(yO.draws)} draws ${OO(yO.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((OO => EO[OO].draws > 0)).map((yO => `${yO} ${OO(EO[yO].draws)} draws ${OO(EO[yO].faces)} faces a frame`));
      RO(`${uy} frames: ${LO.join(", ")||"no draws"}; uploaded ${Math.round(kO.buffer/1024)} KiB to buffers, ${Math.round(kO.texture/1024)} KiB to data textures`), uy = 0
    }
  },
  7073: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => bO,
      B: () => nO,
      E: () => gO,
      F: () => KO,
      G: () => cO,
      H: () => GO,
      I: () => UO,
      L: () => zO,
      O: () => DO,
      R: () => RO,
      b: () => BO,
      e: () => HO,
      g: () => QO,
      j: () => kO,
      l: () => wO,
      o: () => dO,
      q: () => hO,
      t: () => VO,
      w: () => LO,
      y: () => tO
    });
    const kO = {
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
      LO = "_vs2fs_location0";

    function zO(OO) {
      return OO.replace(`\nvec3 ${LO} = vec3(0);\n`, `\nout vec3 ${LO};\n`)
    }
    const nO = 0,
      dO = 4,
      BO = 6,
      HO = [0, 1, 2, 0, 2, 3],
      QO = 2048,
      hO = 4,
      VO = 256,
      tO = 64,
      gO = 268435456,
      wO = 65536,
      bO = /^#version [^\n]*\/\/ program (\S+)$/m;

    function DO(OO) {
      return null === OO.name ? `#${OO.id}` : `#${OO.id} ${OO.name}`
    }
    const UO = [],
      RO = new WeakMap,
      KO = new WeakMap,
      cO = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let FO = 1;
    const fO = new WeakMap;

    function GO(OO) {
      if (null === OO) return 0;
      let yO = fO.get(OO);
      return void 0 === yO && (yO = FO++, fO.set(OO, yO)), yO
    }
  },
  7082: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      c: () => zO,
      g: () => nO,
      k: () => dO
    });
    var kO = EO(7087);
    const LO = 20,
      zO = 24,
      nO = Reflect.apply;

    function dO(OO, yO, EO) {
      if (!OO) return;
      const LO = OO[yO];
      if ("function" === typeof LO) {
        const zO = EO(LO);
        OO[yO] = zO, (0, kO.j)(zO, LO)
      }
    }
  },
  7096: (OO, yO, EO) => {
    function kO(OO) {
      if (null === OO) return "backend: none picked (no renderer build)";
      const yO = OO.adapter ? `${OO.adapter.vendor}/${OO.adapter.architecture}` : "none";
      return `backend ${OO.backend}: reason ${OO.reason}, source ${OO.source}, adapter ${yO}`
    }
    EO.d(yO, {
      c: () => kO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);