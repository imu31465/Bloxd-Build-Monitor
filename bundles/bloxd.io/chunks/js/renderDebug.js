export const id = 64;
export const ids = [64];
export const modules = {
  7270: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY
    });
    var lY = bY(16),
      HY = bY(18),
      vY = bY(1626),
      qY = bY(1688);
    const BY = 3e4,
      VY = 1e3;

    function yY() {
      return "visible" === document.visibilityState && "inGame" === lY.d.get("gameState") && (0, vY.x)()
    }

    function pY(YY, QY) {
      (0, qY.r)() || function(YY, QY, bY) {
        let lY = 0;
        const HY = setInterval((() => {
          QY() && (lY += VY, lY >= YY && (clearInterval(HY), bY()))
        }), VY)
      }(BY, yY, (() => {
        QY().then((() => {
          YY(`saved for the player after ${BY/1e3} s of play`), (0, qY.C)(), HY.n.Rp("chat", {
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
  7262: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      installRenderDebug: () => UQ,
      renderDebugPlayable: () => IQ,
      startRenderDebug: () => NQ,
      waitForDraw: () => sQ
    });
    var lY = bY(2421),
      HY = bY(7270),
      vY = bY(1688);
    const qY = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function BY(YY) {
      return 7 & YY
    }

    function VY(YY) {
      return YY >>> 11 & 1
    }

    function yY(YY) {
      return [1 + (YY >>> 18 & 63), 1 + (YY >>> 24 & 63)]
    }

    function pY(YY, QY) {
      const [bY, , lY] = YY, HY = BY(lY), vY = function(YY, QY, bY) {
        return QY + (1 === (22 >>> YY & 1) ? 4 - bY : bY) & 3
      }(HY, VY(lY), QY), qY = HY >>> 1, [pY, ZY] = yY(bY), fY = 1 === vY || 2 === vY ? pY : 0, CY = vY >= 2 ? ZY : 0, oY = [63 & bY, bY >>> 6 & 63, bY >>> 12 & 63];
      return oY[2 === qY ? 0 : 2] += fY, oY[1 === qY ? 0 : 1] += CY, oY[1] += function(YY, QY, bY) {
        if (YY >>> 21 & 1) return 0;
        const lY = QY >>> 1 !== 1;
        return (lY ? bY >= 2 : 2 === QY) ? -(YY >>> 12 & 15) / 16 : lY ? (YY >>> 24 & 15) / 16 : 0
      }(lY, HY, vY), oY
    }

    function ZY(YY) {
      const QY = Math.max(...yY(YY[0]));
      return 1 === QY ? "1" : QY <= 4 ? "2-4" : QY <= 16 ? "5-16" : "17-64"
    }
    const fY = 16;

    function CY(YY) {
      let QY = 2166136261;
      for (let bY = 0; bY < YY.length; bY++) QY = Math.imul(QY ^ YY[bY], 16777619);
      return QY >>> 0
    }

    function oY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const lY = Math.max(0, QY - bY),
        HY = Math.min(YY.length, QY + bY),
        vY = [];
      for (let qY = lY; qY < HY; qY++) {
        const bY = YY[qY].toString(16).padStart(2, "0");
        vY.push(qY === QY ? `[${bY}]` : bY)
      }
      return vY.join(" ")
    }
    var FY = bY(7276);
    class xY {
      constructor(YY, QY) {
        this.print = YY, this.now = QY, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.kp = [], this.dropped = 0
      }
      line(YY) {
        const QY = this.now();
        if (QY - this.second >= 1e3 && (this.second = QY, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(YY);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${YY} (the last line here: the rest go to bloxdDebug.save())` : YY)
      }
      keep(YY) {
        this.sections++, this.store(YY)
      }
      store(YY) {
        this.kp.push(`${new Date(Date.now()).toISOString()} ${YY}`), this.kp.length > 2e4 && (this.kp.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.kp].join("\n")
      }
    }
    let KY = null;

    function eY() {
      if (null === KY) {
        const YY = new xY((YY => {
          (0, vY.j)("render", YY)
        }), (() => performance.now()));
        (0, vY.i)("render", (() => YY.dump())), KY = YY
      }
      return KY
    }

    function DY(YY) {
      eY().line(YY)
    }

    function GY(YY) {
      eY().keep(YY)
    }

    function AY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return YY.length <= QY ? YY : `${YY.slice(0,QY)}... (${YY.length-QY} more characters)`
    }

    function LY(YY, QY, bY, lY, HY, vY) {
      const qY = FY.S.pendingCheck;
      if (null === qY) return;
      const BY = "undefined" !== typeof WebGL2RenderingContext && YY instanceof WebGL2RenderingContext,
        VY = {
          gl: YY,
          program: bY,
          call: lY,
          TZ: HY,
          instances: vY,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (qY.draws.push(VY), BY) try {
        const lY = function(YY) {
          const QY = [],
            bY = new Map,
            lY = Math.min(16, YY.getParameter(FY.m.MAX_VERTEX_ATTRIBS));
          for (let HY = 0; HY < lY; HY++) {
            if (!YY.getVertexAttrib(HY, FY.m.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const lY = YY.getVertexAttrib(HY, FY.m.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              vY = YY.getVertexAttribOffset(HY, FY.m.VERTEX_ATTRIB_ARRAY_POINTER),
              qY = YY.getVertexAttrib(HY, FY.m.VERTEX_ATTRIB_ARRAY_STRIDE),
              BY = YY.getVertexAttrib(HY, FY.m.VERTEX_ATTRIB_ARRAY_SIZE),
              VY = YY.getVertexAttrib(HY, FY.m.VERTEX_ATTRIB_ARRAY_TYPE),
              yY = "VERTEX_ATTRIB_ARRAY_INTEGER" in YY && YY.getVertexAttrib(HY, FY.m.VERTEX_ATTRIB_ARRAY_INTEGER),
              pY = "VERTEX_ATTRIB_ARRAY_DIVISOR" in YY ? YY.getVertexAttrib(HY, FY.m.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            bY.set(HY, {
              buffer: lY,
              offset: vY,
              stride: qY
            }), QY.push(`@${HY} buf#${(0,FY.W)(lY)} +${vY} stride ${qY} ${BY}x0x${VY.toString(16)}${yY?" int":""} div ${pY}`)
          }
          return {
            lines: QY,
            byLocation: bY
          }
        }(YY);
        if (VY.attributes = lY.lines, "inst" === bY.terrain) {
          const {
            group: HY,
            chunk: BY
          } = function(YY, QY, bY) {
            const lY = QY.get(FY.e),
              HY = YY.getVertexAttrib(FY.e, FY.m.CURRENT_VERTEX_ATTRIB),
              vY = lY ? `+${lY.offset}` : HY ? Array.from(HY).slice(0, 3).join(",") : "?";
            let qY = bY.groups.get(vY);
            return void 0 === qY && (qY = bY.groups.size, bY.groups.set(vY, qY)), {
              group: qY,
              chunk: vY
            }
          }(YY, lY.byLocation, qY);
          VY.group = HY, VY.chunk = BY;
          for (const YY of [FY.I, FY.r]) {
            var yY;
            const QY = null === (yY = lY.byLocation.get(YY)) || void 0 === yY ? void 0 : yY.buffer;
            QY && VY.pages.push({
              kind: "buf",
              buffer: QY
            })
          }! function(YY, QY, bY, lY, HY, vY, qY) {
            const BY = lY.get(FY.I),
              VY = qY.parts.get(vY);
            if (void 0 === VY && qY.parts.size >= FY.v) return;
            const yY = Math.min(HY, FY.B, FY.y - (null !== VY && void 0 !== VY ? VY : 0));
            if (null === BY || void 0 === BY || !BY.buffer || yY <= 0) return;
            const pY = mY(YY, QY, bY);
            if (!pY) return;
            const ZY = BY.stride || 12,
              fY = hY(YY, BY.buffer, BY.offset, (yY - 1) * ZY + 12),
              CY = new DataView(fY.buffer),
              oY = function(YY, QY) {
                const bY = function(YY) {
                    const QY = gY.get(YY);
                    if (void 0 !== QY && (null === QY || YY.isProgram(QY))) return QY;
                    FY.S.inProbe = !0;
                    let bY = null;
                    try {
                      bY = PY(YY, wY, dY, "fed", "the record feed")
                    } finally {
                      FY.S.inProbe = !1
                    }
                    return gY.set(YY, bY), bY
                  }(YY),
                  lY = bY ? cY(YY, bY, QY, (() => {
                    YY.drawArraysInstanced(FY.m.POINTS, 0, 1, QY)
                  }), "decode probe input (the record feed)") : null;
                return lY ? new Uint32Array(lY.buffer) : null
              }(YY, yY);
            oY || qY.fed.failed++;
            const xY = cY(YY, pY, 4 * yY, (() => {
              YY.drawArraysInstanced(FY.m.POINTS, 0, 4, yY)
            }));
            if (!xY) return;
            qY.parts.set(vY, (null !== VY && void 0 !== VY ? VY : 0) + yY);
            for (let FY = 0; FY < yY; FY++) {
              const YY = FY * ZY,
                QY = [CY.getUint32(YY, !0), CY.getUint32(YY + 4, !0), CY.getUint32(YY + 8, !0)],
                bY = oY ? [oY[3 * FY], oY[3 * FY + 1], oY[3 * FY + 2]] : QY;
              oY && (qY.fed.records++, bY.some(((YY, bY) => YY !== QY[bY])) && (qY.fed.differing++, qY.fed.first.length < 8 && qY.fed.first.push(`part ${vY} instance ${FY}: fed ${bY.map(WY).join(" ")} buffer ${QY.map(WY).join(" ")}`)));
              for (let lY = 0; lY < 4; lY++) {
                const YY = 3 * (4 * FY + lY);
                qY.vertices.push({
                  record: bY,
                  slot: lY,
                  group: vY,
                  gpu: [xY[YY], xY[YY + 1], xY[YY + 2]]
                })
              }
            }
          }(YY, QY, bY, lY.byLocation, vY, HY, qY)
        } else {
          const lY = zY(YY, QY, 16),
            vY = zY(YY, QY, 8);
          for (const YY of [lY, vY]) YY && VY.pages.push({
            kind: "tex",
            texture: YY
          });
          lY && function(YY, QY, bY, lY, HY, vY) {
            if (vY.parts.size >= FY.v) return;
            const qY = mY(YY, QY, bY);
            if (!qY) return;
            let BY = 6 * FY.y;
            const VY = [];
            for (const [CY, oY] of HY) {
              const YY = Math.min(oY, BY, Math.max(6, 6 * Math.floor(FY.y / HY.length)));
              YY > 0 && (VY.push([CY, YY]), BY -= YY)
            }
            const yY = VY.reduce(((YY, QY) => {
                let [, bY] = QY;
                return YY + bY
              }), 0),
              pY = cY(YY, qY, yY, (() => {
                for (const [QY, bY] of VY) YY.drawArrays(FY.m.POINTS, QY, bY)
              }));
            if (!pY) return;
            let ZY = 0;
            for (const [CY, oY] of VY) {
              const QY = Math.floor(CY / 6),
                bY = Math.floor((CY + oY - 1) / 6) - QY + 1,
                HY = iY(YY, lY, FY.k, QY, bY);
              for (let YY = CY; YY < CY + oY; YY++, ZY++) {
                var fY;
                const bY = 4 * (Math.floor(YY / 6) - QY),
                  lY = [HY[bY], HY[bY + 1], HY[bY + 2]];
                vY.parts.set(HY[bY + 3], (null !== (fY = vY.parts.get(HY[bY + 3])) && void 0 !== fY ? fY : 0) + (YY % 6 === 0 ? 1 : 0)), vY.vertices.push({
                  record: lY,
                  slot: FY.g[YY % 6],
                  group: HY[bY + 3],
                  gpu: [pY[3 * ZY], pY[3 * ZY + 1], pY[3 * ZY + 2]]
                })
              }
            }
          }(YY, QY, bY, lY, HY, qY)
        }
      } catch (pY) {
        DY(`decode probe failed on program ${(0,FY.cb)(bY)}: ${String(pY)}`)
      }
    }

    function mY(YY, QY, bY) {
      if (void 0 !== bY.probe) return bY.probe && rY(YY, QY, bY.probe), bY.probe;
      bY.probe = null, FY.S.inProbe = !0;
      try {
        bY.probe = function(YY, QY) {
          return PY(YY, (0, FY.bb)(QY.vertex), QY.fragment, FY.A, `program ${(0,FY.cb)(QY)}'s twin`)
        }(YY, bY)
      } finally {
        FY.S.inProbe = !1
      }
      return bY.probe && rY(YY, QY, bY.probe), bY.probe
    }

    function PY(YY, QY, bY, lY, HY) {
      const vY = [YY.createShader(FY.m.VERTEX_SHADER), YY.createShader(FY.m.FRAGMENT_SHADER)],
        qY = YY.createProgram();
      if (!qY || !vY[0] || !vY[1]) return null;
      YY.shaderSource(vY[0], QY), YY.shaderSource(vY[1], bY);
      for (const VY of vY) YY.compileShader(VY), YY.attachShader(qY, VY);
      YY.transformFeedbackVaryings(qY, [lY], FY.m.INTERLEAVED_ATTRIBS), YY.linkProgram(qY);
      for (const VY of vY) YY.deleteShader(VY);
      var BY;
      return YY.getProgramParameter(qY, FY.m.LINK_STATUS) ? qY : (DY(`decode probe: ${HY} failed to link: ${AY(null!==(BY=YY.getProgramInfoLog(qY))&&void 0!==BY?BY:"",300)}`), YY.deleteProgram(qY), null)
    }

    function rY(YY, QY, bY) {
      const lY = YY.getProgramParameter(QY, FY.m.ACTIVE_UNIFORM_BLOCKS);
      for (let BY = 0; BY < lY; BY++) {
        const lY = YY.getActiveUniformBlockName(QY, BY),
          HY = null === lY ? FY.m.INVALID_INDEX : YY.getUniformBlockIndex(bY, lY);
        HY !== FY.m.INVALID_INDEX && YY.uniformBlockBinding(bY, HY, YY.getActiveUniformBlockParameter(QY, BY, FY.m.UNIFORM_BLOCK_BINDING))
      }
      const HY = YY.getParameter(FY.m.CURRENT_PROGRAM);
      YY.useProgram(bY);
      const vY = YY.getProgramParameter(QY, FY.m.ACTIVE_UNIFORMS),
        qY = YY.getActiveUniforms(QY, [...Array(vY).keys()], FY.m.UNIFORM_BLOCK_INDEX);
      for (let BY = 0; BY < vY; BY++) {
        const lY = YY.getActiveUniform(QY, BY);
        if (!lY || -1 !== qY[BY]) continue;
        const HY = lY.name.replace(/\[0\]$/, "");
        for (let vY = 0; vY < lY.size; vY++) {
          const qY = lY.size > 1 ? `${HY}[${vY}]` : lY.name,
            BY = YY.getUniformLocation(QY, qY),
            VY = YY.getUniformLocation(bY, qY);
          BY && VY && jY(YY, VY, lY.type, YY.getUniform(QY, BY))
        }
      }
      YY.useProgram(HY)
    }

    function jY(YY, QY, bY, lY) {
      const HY = ArrayBuffer.isView(lY) ? Array.from(lY) : [Number(lY)];
      switch (bY) {
        case FY.m.FLOAT:
          return void YY.uniform1f(QY, HY[0]);
        case FY.m.FLOAT_VEC2:
          return void YY.uniform2fv(QY, HY);
        case FY.m.FLOAT_VEC3:
          return void YY.uniform3fv(QY, HY);
        case FY.m.FLOAT_VEC4:
          return void YY.uniform4fv(QY, HY);
        case FY.m.FLOAT_MAT3:
          return void YY.uniformMatrix3fv(QY, !1, HY);
        case FY.m.FLOAT_MAT4:
          return void YY.uniformMatrix4fv(QY, !1, HY);
        case FY.m.UNSIGNED_INT:
          return void YY.uniform1ui(QY, HY[0]);
        case FY.m.UNSIGNED_INT_VEC2:
          return void YY.uniform2uiv(QY, HY);
        case FY.m.UNSIGNED_INT_VEC3:
          return void YY.uniform3uiv(QY, HY);
        case FY.m.UNSIGNED_INT_VEC4:
          return void YY.uniform4uiv(QY, HY);
        case FY.m.INT_VEC2:
          return void YY.uniform2iv(QY, HY);
        case FY.m.INT_VEC3:
          return void YY.uniform3iv(QY, HY);
        case FY.m.INT_VEC4:
          return void YY.uniform4iv(QY, HY);
        default:
          YY.uniform1i(QY, HY[0])
      }
    }

    function cY(YY, QY, bY, lY) {
      let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const vY = YY.getParameter(FY.m.CURRENT_PROGRAM),
        qY = YY.getParameter(FY.m.TRANSFORM_FEEDBACK_BINDING),
        BY = YY.getParameter(FY.m.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        VY = YY.getParameter(FY.m.COPY_READ_BUFFER_BINDING),
        yY = YY.isEnabled(FY.m.RASTERIZER_DISCARD),
        pY = YY.createTransformFeedback(),
        ZY = YY.createBuffer();
      FY.S.inProbe = !0;
      try {
        const vY = YY.getError();
        vY !== FY.m.NO_ERROR && DY(`GL error 0x${vY.toString(16)} pending before the decode probe (the renderer's)`), YY.useProgram(QY), YY.bindTransformFeedback(FY.m.TRANSFORM_FEEDBACK, pY), YY.bindBuffer(FY.m.TRANSFORM_FEEDBACK_BUFFER, ZY), YY.bufferData(FY.m.TRANSFORM_FEEDBACK_BUFFER, 12 * bY, FY.m.STREAM_READ), YY.bindBufferBase(FY.m.TRANSFORM_FEEDBACK_BUFFER, 0, ZY), YY.enable(FY.m.RASTERIZER_DISCARD), YY.beginTransformFeedback(FY.m.POINTS), lY(), YY.endTransformFeedback(), YY.bindBufferBase(FY.m.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const qY = YY.getError();
        if (qY !== FY.m.NO_ERROR) return DY(`${HY}: GL error 0x${qY.toString(16)} on the feedback draw`), null;
        const BY = new Float32Array(3 * bY);
        return YY.bindBuffer(FY.m.COPY_READ_BUFFER, ZY), YY.getBufferSubData(FY.m.COPY_READ_BUFFER, 0, BY), BY
      } finally {
        yY || YY.disable(FY.m.RASTERIZER_DISCARD), YY.bindTransformFeedback(FY.m.TRANSFORM_FEEDBACK, qY), YY.bindBuffer(FY.m.TRANSFORM_FEEDBACK_BUFFER, BY), YY.bindBuffer(FY.m.COPY_READ_BUFFER, VY), YY.deleteTransformFeedback(pY), YY.deleteBuffer(ZY), YY.useProgram(vY), FY.S.inProbe = !1
      }
    }

    function hY(YY, QY, bY, lY) {
      const HY = YY.getParameter(FY.m.COPY_READ_BUFFER_BINDING),
        vY = new Uint8Array(lY);
      return YY.bindBuffer(FY.m.COPY_READ_BUFFER, QY), YY.getBufferSubData(FY.m.COPY_READ_BUFFER, bY, vY), YY.bindBuffer(FY.m.COPY_READ_BUFFER, HY), vY
    }
    const wY = `#version 300 es\nlayout(location = ${FY.I}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      dY = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      gY = new WeakMap;

    function zY(YY, QY, bY) {
      const lY = YY.getProgramParameter(QY, FY.m.ACTIVE_UNIFORMS),
        HY = YY.getParameter(FY.m.ACTIVE_TEXTURE);
      try {
        for (let HY = 0; HY < lY; HY++) {
          const lY = YY.getActiveUniform(QY, HY);
          if ((null === lY || void 0 === lY ? void 0 : lY.type) !== FY.m.UNSIGNED_INT_SAMPLER_2D) continue;
          const vY = YY.getUniformLocation(QY, lY.name),
            qY = vY ? YY.getUniform(QY, vY) : -1;
          if (qY < 0) continue;
          YY.activeTexture(FY.m.TEXTURE0 + qY);
          const BY = YY.getParameter(FY.m.TEXTURE_BINDING_2D);
          if (BY && FY.Q.get(BY) === bY) return BY
        }
        return null
      } finally {
        YY.activeTexture(HY)
      }
    }

    function iY(YY, QY, bY, lY, HY) {
      const vY = new Uint32Array(4 * HY),
        qY = YY.getParameter(FY.m.READ_FRAMEBUFFER_BINDING),
        BY = YY.createFramebuffer();
      YY.bindFramebuffer(FY.m.READ_FRAMEBUFFER, BY), YY.framebufferTexture2D(FY.m.READ_FRAMEBUFFER, FY.m.COLOR_ATTACHMENT0, FY.m.TEXTURE_2D, QY, 0);
      try {
        let QY = 0;
        for (; QY < HY;) {
          const qY = lY + QY,
            BY = qY % bY,
            VY = Math.min(HY - QY, bY - BY);
          YY.readPixels(BY, Math.floor(qY / bY), VY, 1, FY.m.RGBA_INTEGER, FY.m.UNSIGNED_INT, vY.subarray(4 * QY, 4 * (QY + VY))), QY += VY
        }
      } finally {
        YY.bindFramebuffer(FY.m.READ_FRAMEBUFFER, qY), YY.deleteFramebuffer(BY)
      }
      return vY
    }

    function uY(YY, QY, bY) {
      let lY = 0,
        HY = 0;
      for (let VY = 0; VY < QY.bytes.length; VY += FY.n) {
        lY++;
        const YY = Math.min(VY + FY.n, QY.bytes.length);
        CY(QY.bytes.subarray(VY, YY)) !== CY(bY.subarray(VY, YY)) && HY++
      }
      const vY = `${YY} ${QY.bytes.length} B cpu ${CY(QY.bytes).toString(16)} gpu ${CY(bY).toString(16)}, ${HY}/${lY} blocks differ${QY.missed?`, ${QY.missed} GPU-side writes uncopied`:""}`;
      if (0 === HY) return vY;
      const {
        count: qY,
        offsets: BY
      } = function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const lY = Math.min(YY.length, QY.length);
        let HY = Math.abs(YY.length - QY.length);
        const vY = [];
        for (let qY = 0; qY < lY; qY++) YY[qY] !== QY[qY] && (HY++, vY.length < bY && vY.push(qY));
        return {
          count: HY,
          offsets: vY
        }
      }(QY.bytes, bY);
      return GY([`${vY}: ${qY} bytes differ`, ...BY.map((YY => `  +${YY}: cpu ${oY(QY.bytes,YY)} | gpu ${oY(bY,YY)}`))].join("\n")), `${vY}: ${qY} bytes differ, first at ${BY.join(", ")} (context in the saved file)`
    }

    function OY(YY) {
      if (0 === YY.vertices.length) return void DY(`decode probe (${YY.reason}): no terrain draw probed (${YY.draws.length} seen)`);
      const QY = function(YY) {
          const QY = new Map;
          for (const lY of YY) {
            const YY = QY.get(lY.group);
            YY ? YY.push(lY) : QY.set(lY.group, [lY])
          }
          const bY = {
            vertices: YY.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [lY, HY] of QY) {
            const YY = new Map,
              QY = HY.map((QY => {
                const bY = pY(QY.record, QY.slot),
                  lY = [QY.gpu[0] - bY[0], QY.gpu[1] - bY[1], QY.gpu[2] - bY[2]],
                  HY = lY.map((YY => Math.round(64 * YY))).join(","),
                  vY = YY.get(HY);
                return vY ? vY.count++ : YY.set(HY, {
                  count: 1,
                  offset: lY
                }), bY
              }));
            let vY = [0, 0, 0],
              qY = 0;
            for (const bY of YY.values()) bY.count > qY && (qY = bY.count, vY = bY.offset);
            bY.translations.set(lY, vY), HY.forEach(((YY, lY) => {
              var HY;
              const qY = [QY[lY][0] + vY[0], QY[lY][1] + vY[1], QY[lY][2] + vY[2]];
              if (qY.every(((QY, bY) => {
                  return lY = YY.gpu[bY], HY = QY, Math.abs(lY - HY) <= Math.max(.001, 1e-6 * Math.abs(HY));
                  var lY, HY
                }))) return;
              bY.mismatches++, bY.byDirection[BY(YY.record[2])]++, bY.byDiagonal[VY(YY.record[2])]++;
              const yY = ZY(YY.record);
              bY.byBand[yY] = (null !== (HY = bY.byBand[yY]) && void 0 !== HY ? HY : 0) + 1, bY.first.length < fY && bY.first.push({
                ...YY,
                expected: qY
              })
            }))
          }
          return bY
        }(YY.vertices),
        bY = QY.byDirection.map(((YY, QY) => YY ? `${qY[QY]} ${YY}` : "")).filter(Boolean).join(" "),
        lY = Object.entries(QY.byBand).map((YY => {
          let [QY, bY] = YY;
          return `${QY}: ${bY}`
        })).join(" ");
      if (DY(`decode probe (${YY.reason}): ${QY.mismatches}/${QY.vertices} vertices differ from the CPU decode over ${YY.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (QY.mismatches ? ` by direction [${bY}] diagonal [0: ${QY.byDiagonal[0]} 1: ${QY.byDiagonal[1]}] extent [${lY}]` : "")), YY.fed.records > 0 || YY.fed.failed > 0) {
        DY(`decode probe input: ${YY.fed.differing}/${YY.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (YY.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (YY.fed.failed ? `; the feed failed on ${YY.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const QY of YY.fed.first) DY(`  ${QY}`)
      }
      for (const HY of QY.first) {
        const [YY, QY, bY] = HY.record;
        DY(`  mismatch part ${HY.group} r0 ${YY.toString(16)} r1 ${QY.toString(16)} r2 ${bY.toString(16)} slot ${HY.slot} (${qY[BY(bY)]}): expected ${HY.expected.map(tY).join(",")} gpu ${HY.gpu.map(tY).join(",")}`)
      }
      GY(`decode probe translations: ${[...QY.translations].map((YY=>{let[QY,bY]=YY;return`${QY}: ${bY.map(tY).join(",")}`})).join("; ")}`)
    }

    function WY(YY) {
      return YY.toString(16)
    }

    function tY(YY) {
      return Number.isInteger(YY) ? String(YY) : YY.toFixed(3)
    }

    function EY(YY) {
      return null !== FY.S.pendingCheck ? Promise.resolve() : new Promise((QY => {
        let bY = !1;
        const lY = {
          reason: YY,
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
        FY.S.pendingCheck = lY;
        const HY = () => {
            FY.S.pendingCheck = null;
            try {
              ! function(YY) {
                DY(`draw ranges (${YY.reason}): ${YY.terrainDraws} terrain draws in the frame, the first ${YY.draws.length} here`);
                for (const QY of YY.draws) {
                  const YY = QY.TZ.slice(0, 8).map((YY => {
                      let [QY, bY] = YY;
                      return `${QY}+${bY}`
                    })).join(" "),
                    bY = QY.TZ.length > 8 ? ` (+${QY.TZ.length-8} ranges)` : "";
                  DY(`  ${(0,FY.cb)(QY.program)} ${QY.program.terrain} ${QY.call} ${YY}${bY} x${QY.instances}${QY.group>=0?` part ${QY.group} chunk ${QY.chunk}`:""} | ${QY.attributes.join(" | ")}`)
                }
              }(lY), OY(lY);
              lY.draws.some((YY => "undefined" !== typeof WebGL2RenderingContext && YY.gl instanceof WebGL2RenderingContext)) || 0 === lY.draws.length ? function(YY) {
                const QY = [],
                  bY = new Map;
                for (const lY of YY)
                  if ("undefined" !== typeof WebGL2RenderingContext && lY.gl instanceof WebGL2RenderingContext)
                    for (const YY of lY.pages) bY.set("buf" === YY.kind ? YY.buffer : YY.texture, {
                      page: YY,
                      gl: lY.gl
                    });
                for (const [lY, {
                    page: HY,
                    gl: vY
                  }] of bY) {
                  const YY = FY.gb.get(lY);
                  if (!YY) {
                    QY.push(`${HY.kind}#${(0,FY.W)(lY)}: no CPU copy (${FY.S.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === HY.kind) {
                    QY.push(uY(`buf#${YY.id}`, YY, hY(vY, HY.buffer, 0, YY.bytes.length)));
                    continue
                  }
                  const bY = iY(vY, HY.texture, YY.width, 0, YY.width * YY.height),
                    qY = 16 === YY.texelBytes ? new Uint8Array(bY.buffer) : new Uint8Array(new Uint16Array(bY).buffer);
                  QY.push(uY(`tex#${YY.id} (${16===YY.texelBytes?"records":"light"})`, YY, qY))
                }
                for (const lY of QY) DY(`page readback ${lY}`)
              }(lY.draws) : DY("page readback: none on WebGL1 (no buffer readback)")
            } catch (YY) {
              DY(`check failed: ${String(YY)}`)
            }
            QY()
          },
          vY = () => {
            if (lY.draws.length > 0 && !bY) return bY = !0, void setTimeout(HY, 0);
            bY || requestAnimationFrame(vY)
          };
        requestAnimationFrame(vY), setTimeout((() => {
          bY || (bY = !0, HY())
        }), 5e3)
      }))
    }
    var UY = bY(7283);
    let NY = !1;
    const IY = new WeakMap,
      sY = new WeakMap,
      nY = new WeakMap,
      MY = {
        gl: 0,
        lost: 0
      };
    let aY = {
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
      XY = {
        buffer: 0,
        texture: 0
      },
      TY = 0;

    function RY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (YY instanceof ArrayBuffer) return new Uint8Array(YY, QY, bY || void 0);
      if (!ArrayBuffer.isView(YY)) return null;
      const lY = "BYTES_PER_ELEMENT" in YY ? YY.BYTES_PER_ELEMENT : 1,
        HY = YY.byteOffset + QY * lY,
        vY = bY ? bY * lY : YY.byteLength - QY * lY;
      return new Uint8Array(YY.buffer, HY, Math.max(0, vY))
    }

    function SY(YY, QY) {
      const bY = function(YY) {
        switch (YY) {
          case FY.m.ARRAY_BUFFER:
            return FY.m.ARRAY_BUFFER_BINDING;
          case FY.m.ELEMENT_ARRAY_BUFFER:
            return FY.m.ELEMENT_ARRAY_BUFFER_BINDING;
          case FY.m.COPY_READ_BUFFER:
            return FY.m.COPY_READ_BUFFER_BINDING;
          case FY.m.COPY_WRITE_BUFFER:
            return FY.m.COPY_WRITE_BUFFER_BINDING;
          case FY.m.UNIFORM_BUFFER:
            return FY.m.UNIFORM_BUFFER_BINDING;
          case FY.m.PIXEL_UNPACK_BUFFER:
            return FY.m.PIXEL_UNPACK_BUFFER_BINDING;
          case FY.m.TRANSFORM_FEEDBACK_BUFFER:
            return FY.m.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(QY);
      return bY ? YY.getParameter(bY) : null
    }

    function JY(YY) {
      const QY = FY.gb.get(YY);
      QY && (FY.S.shadowBytes -= QY.bytes.length, FY.gb.delete(YY))
    }

    function kY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      JY(YY), FY.S.shadowBytes + QY > FY.M ? FY.S.uncopied++ : (FY.S.shadowBytes += QY, FY.gb.set(YY, {
        id: (0, FY.W)(YY),
        bytes: new Uint8Array(QY),
        width: bY,
        height: lY,
        texelBytes: HY,
        missed: 0
      }))
    }

    function YQ(YY, QY) {
      for (const bY of ["deleteBuffer", "deleteTexture"])(0, UY.l)(YY, bY, (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return bY[0] && JY(bY[0]), (0, UY.i)(YY, this, bY)
      }));
      (0, UY.l)(YY, "shaderSource", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return bY[0] && "string" === typeof bY[1] && IY.set(bY[0], bY[1]), (0, UY.i)(YY, this, bY)
      })), (0, UY.l)(YY, "attachShader", (YY => function() {
        for (var QY, bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        const vY = lY[0],
          qY = null !== (QY = sY.get(vY)) && void 0 !== QY ? QY : [];
        return qY.push(lY[1]), sY.set(vY, qY), (0, UY.i)(YY, this, lY)
      })), (0, UY.l)(YY, "linkProgram", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = (0, UY.i)(YY, this, bY);
        return FY.S.inProbe || function(YY, QY) {
          var bY, lY, HY;
          "undefined" !== typeof HTMLCanvasElement && YY.canvas instanceof HTMLCanvasElement && function(YY) {
            if (qQ.has(YY)) return;
            qQ.add(YY);
            for (const QY of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) YY.addEventListener(QY, (YY => {
              MY.lost < UY.e && (MY.lost++, DY(`${QY}${"statusMessage"in YY?`: ${String(YY.statusMessage)}`:""}`))
            }))
          }(YY.canvas);
          FY.S.context ??= YY;
          const vY = null !== (bY = sY.get(QY)) && void 0 !== bY ? bY : [];
          let qY = "",
            BY = "";
          for (const pY of vY) {
            var VY;
            const YY = null !== (VY = IY.get(pY)) && void 0 !== VY ? VY : "";
            /\bgl_Position\b/.test(YY) ? qY = YY : BY = YY
          }
          const yY = {
            id: (0, FY.W)(QY),
            name: null !== (lY = null === (HY = FY.E.exec(qY)) || void 0 === HY ? void 0 : HY[1]) && void 0 !== lY ? lY : null,
            gl: YY,
            vertex: qY,
            fragment: BY,
            terrain: bQ(qY),
            checked: !1,
            firstDraw: !1
          };
          if (nY.set(QY, yY), FY.Z.push([QY, yY]), null !== yY.terrain) {
            const QY = vY.map((QY => {
              var bY;
              return null !== (bY = YY.getShaderInfoLog(QY)) && void 0 !== bY ? bY : ""
            })).filter((YY => "" !== YY.trim()));
            QY.length > 0 && GY(`program ${(0,FY.cb)(yY)} (${yY.terrain}) shader logs:\n${AY(QY.join("\n"))}`)
          }
        }(this, bY[0]), HY
      })), (0, UY.l)(YY, "bufferData", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = (0, UY.i)(YY, this, bY);
        if (!FY.S.inProbe) {
          const YY = SY(this, bY[0]);
          if (YY) {
            var vY, qY, BY;
            const QY = "number" === typeof bY[1] ? null : RY(bY[1], null !== (vY = bY[3]) && void 0 !== vY ? vY : 0, null !== (qY = bY[4]) && void 0 !== qY ? qY : 0);
            var VY;
            if (kY(YY, "number" === typeof bY[1] ? bY[1] : null !== (BY = null === QY || void 0 === QY ? void 0 : QY.length) && void 0 !== BY ? BY : 0), QY) null === (VY = FY.gb.get(YY)) || void 0 === VY || VY.bytes.set(QY)
          }
        }
        return HY
      })), (0, UY.l)(YY, "bufferSubData", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = (0, UY.i)(YY, this, bY);
        if (!FY.S.inProbe) {
          var vY, qY;
          const YY = SY(this, bY[0]),
            QY = YY ? FY.gb.get(YY) : void 0,
            lY = RY(bY[2], null !== (vY = bY[3]) && void 0 !== vY ? vY : 0, null !== (qY = bY[4]) && void 0 !== qY ? qY : 0);
          if (QY && lY) {
            const YY = bY[1];
            QY.bytes.set(lY.subarray(0, Math.max(0, QY.bytes.length - YY)), YY), QQ("buffer", QY, YY, lY.length)
          }
        }
        return HY
      })), QY && ((0, UY.l)(YY, "copyBufferSubData", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = (0, UY.i)(YY, this, bY);
        if (!FY.S.inProbe) {
          const [YY, QY, lY, HY, vY] = bY, qY = SY(this, YY), BY = SY(this, QY), VY = qY ? FY.gb.get(qY) : void 0, yY = BY ? FY.gb.get(BY) : void 0;
          yY && (VY ? yY.bytes.set(VY.bytes.slice(lY, lY + vY), HY) : yY.missed++)
        }
        return HY
      })), (0, UY.l)(YY, "texStorage2D", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = (0, UY.i)(YY, this, bY),
          [, , vY, qY, BY] = bY;
        if (!FY.S.inProbe && (vY === FY.m.RGBA32UI || vY === FY.m.RGBA16UI)) {
          const YY = this.getParameter(FY.m.TEXTURE_BINDING_2D),
            QY = vY === FY.m.RGBA32UI ? 16 : 8;
          YY && (FY.Q.set(YY, QY), kY(YY, qY * BY * QY, qY, BY, QY))
        }
        return HY
      })), (0, UY.l)(YY, "texSubImage2D", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = (0, UY.i)(YY, this, bY);
        return !FY.S.inProbe && bY.length >= 9 && bY[0] === FY.m.TEXTURE_2D && 0 === bY[1] && function(YY, QY) {
          var bY;
          const lY = YY.getParameter(FY.m.TEXTURE_BINDING_2D),
            HY = lY ? FY.gb.get(lY) : void 0;
          if (!HY) return;
          const [, , vY, qY, BY, VY] = QY;
          let yY = RY(QY[8], null !== (bY = QY[9]) && void 0 !== bY ? bY : 0);
          if (null === yY && "number" === typeof QY[8]) {
            const bY = SY(YY, FY.m.PIXEL_UNPACK_BUFFER),
              lY = bY ? FY.gb.get(bY) : void 0;
            yY = lY ? lY.bytes.subarray(QY[8]) : null
          }
          if (null === yY) return void HY.missed++;
          const pY = YY.getParameter(FY.m.UNPACK_ROW_LENGTH) || BY,
            ZY = YY.getParameter(FY.m.UNPACK_SKIP_ROWS),
            fY = YY.getParameter(FY.m.UNPACK_SKIP_PIXELS),
            CY = HY.texelBytes;
          for (let oY = 0; oY < VY; oY++) {
            const YY = ((ZY + oY) * pY + fY) * CY,
              QY = ((qY + oY) * HY.width + vY) * CY;
            HY.bytes.set(yY.subarray(YY, YY + BY * CY), QY)
          }
          QQ("texture", HY, (qY * HY.width + vY) * CY, BY * VY * CY)
        }(this, bY), HY
      })), (0, UY.l)(YY, "copyTexSubImage2D", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = bY[0] === FY.m.TEXTURE_2D ? this.getParameter(FY.m.TEXTURE_BINDING_2D) : null,
          vY = HY ? FY.gb.get(HY) : void 0;
        return vY && vY.missed++, (0, UY.i)(YY, this, bY)
      })));
      for (const bY of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, UY.l)(YY, bY, (YY => function() {
        for (var QY = arguments.length, lY = new Array(QY), HY = 0; HY < QY; HY++) lY[HY] = arguments[HY];
        const vY = (0, UY.i)(YY, this, lY);
        return FY.S.inProbe || HQ(this, bY, lY), vY
      }));
      (0, UY.l)(YY, "getExtension", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        const HY = (0, UY.i)(YY, this, bY);
        return HY && "object" === typeof HY && function(YY, QY, bY) {
          const lY = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(QY in lY) || bY.bloxdRenderDebug) return;
          bY.bloxdRenderDebug = !0;
          for (const HY of lY[QY]) {
            const QY = bY[HY];
            "function" === typeof QY && (bY[HY] = function() {
              for (var lY = arguments.length, vY = new Array(lY), qY = 0; qY < lY; qY++) vY[qY] = arguments[qY];
              const BY = (0, UY.i)(QY, bY, vY);
              return FY.S.inProbe || HQ(YY, HY, vY), BY
            })
          }
        }(this, bY[0], HY), HY
      }))
    }

    function QQ(YY, QY, bY, lY) {
      XY[YY] += lY, TY < 32 && QY.bytes.length >= 1 << 20 && (TY++, GY(`upload ${YY} #${QY.id} +${bY} ${lY} B`))
    }

    function bQ(YY) {
      if (!YY.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(YY) || /in uvec3 _p2vs_location0\b/.test(YY) ? "inst" : "tex"
    }

    function lQ(YY, QY, bY) {
      var lY;
      if (bY.checked) return;
      bY.checked = !0;
      const HY = YY.getProgramParameter(QY, FY.m.LINK_STATUS),
        vY = (null !== (lY = YY.getProgramInfoLog(QY)) && void 0 !== lY ? lY : "").trim();
      var qY;
      null === bY.terrain && HY || (DY(`program ${(0,FY.cb)(bY)} ${null!==(qY=bY.terrain)&&void 0!==qY?qY:"other"} link ${HY?"ok":"FAILED"}${vY?`: ${AY(vY,300)}`:""}`), vY && GY(`program ${(0,FY.cb)(bY)} link log:\n${AY(vY)}`))
    }

    function HQ(YY, QY, bY) {
      var lY;
      const HY = YY.getParameter(FY.m.CURRENT_PROGRAM),
        vY = HY ? nY.get(HY) : void 0;
      if (!HY || !vY) return;
      const qY = null !== (lY = vY.terrain) && void 0 !== lY ? lY : "other",
        {
          TZ: BY,
          instances: VY
        } = function(YY, QY) {
          switch (YY) {
            case "drawArrays":
              return {
                TZ: [
                  [QY[1], QY[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                TZ: [
                  [QY[1], QY[2]]
                ], instances: QY[3]
              };
            case "drawElements":
              return {
                TZ: [
                  [0, QY[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                TZ: [
                  [0, QY[1]]
                ], instances: QY[4]
              };
            case "multiDrawArraysWEBGL": {
              const YY = QY[1],
                bY = QY[3],
                lY = QY[2],
                HY = QY[4],
                vY = [];
              for (let qY = 0; qY < QY[5]; qY++) vY.push([YY[lY + qY], bY[HY + qY]]);
              return {
                TZ: vY,
                instances: 1
              }
            }
            default:
              return {
                TZ: [], instances: 0
              }
          }
        }(QY, bY),
        yY = "inst" === vY.terrain ? VY : BY.reduce(((YY, QY) => {
          let [, bY] = QY;
          return YY + bY
        }), 0) / 6;
      if (aY[qY].draws++, aY[qY].faces += yY, null === vY.terrain) return;
      if (FY.S.context = YY, !vY.firstDraw) {
        vY.firstDraw = !0, lQ(YY, HY, vY), vQ || (vQ = !0, DY(function(YY) {
          var QY;
          const bY = YY.getParameter(FY.m.DEPTH_FUNC),
            lY = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let HY = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in YY && YY.getParameter(FY.m.DRAW_FRAMEBUFFER_BINDING)) {
            const QY = YY;
            HY = QY.getFramebufferAttachmentParameter(FY.m.DRAW_FRAMEBUFFER, FY.m.DEPTH_ATTACHMENT, FY.m.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(QY.getFramebufferAttachmentParameter(FY.m.DRAW_FRAMEBUFFER,FY.m.DEPTH_ATTACHMENT,FY.m.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(QY.getFramebufferAttachmentParameter(FY.m.DRAW_FRAMEBUFFER,FY.m.DEPTH_ATTACHMENT,FY.m.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const vY = YY.getParameter(FY.m.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(QY=lY[bY])&&void 0!==QY?QY:`0x${bY.toString(16)}`} clear ${vY}${516===bY||518===bY?" (reverse-Z)":""}, samples ${String(YY.getParameter(FY.m.SAMPLES))}, ${HY}`
        }(YY)));
        const bY = YY.getError();
        bY !== FY.m.NO_ERROR && MY.gl < UY.e && (MY.gl++, DY(`GL error 0x${bY.toString(16)} after program ${(0,FY.cb)(vY)}'s first terrain draw (${QY})`))
      }
      const pY = FY.S.pendingCheck;
      null !== pY && (pY.terrainDraws++, pY.draws.length < UY.f && LY(YY, HY, vY, QY, BY, VY))
    }
    let vQ = !1;
    const qQ = new WeakSet;
    var BQ = bY(6626),
      VQ = bY(7292);
    const yQ = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let pQ = !1;
    const ZQ = new WeakSet,
      fQ = new WeakMap,
      CQ = new WeakMap,
      oQ = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let FQ = 0,
      xQ = !1,
      KQ = null,
      eQ = {
        draws: 0,
        faces: 0
      };

    function DQ(YY) {
      const QY = globalThis[YY];
      return null === QY || void 0 === QY ? void 0 : QY.prototype
    }

    function GQ(YY) {
      return YY && "function" === typeof YY[Symbol.iterator] ? [...YY].sort().join(" ") : ""
    }

    function AQ(YY, QY) {
      const bY = null !== YY && void 0 !== YY ? YY : {},
        lY = null !== QY && void 0 !== QY ? QY : Object.keys(Object.getPrototypeOf(bY)).concat(Object.keys(bY));
      return [...new Set(lY)].filter((YY => "number" === typeof bY[YY])).map((YY => `${YY} ${String(bY[YY])}`)).join(", ")
    }

    function LQ(YY, QY) {
      var bY;
      const lY = null !== (bY = QY.vertex) && void 0 !== bY ? bY : {};
      if (lY.module && ZQ.has(lY.module)) {
        var HY;
        const bY = String(null !== (HY = lY.entryPoint) && void 0 !== HY ? HY : "");
        if (bY.startsWith("vs_packed") && fQ.set(YY, bY), !xQ) {
          var vY, qY, BY, VY, yY;
          xQ = !0;
          const YY = null !== (vY = QY.depthStencil) && void 0 !== vY ? vY : {},
            lY = null !== (qY = QY.multisample) && void 0 !== qY ? qY : {},
            HY = String(null !== (BY = YY.depthCompare) && void 0 !== BY ? BY : "");
          DY(`WebGPU terrain pipeline ${bY}: depth ${String(null!==(VY=YY.format)&&void 0!==VY?VY:"none")} ${HY}${HY.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(yY=lY.count)&&void 0!==yY?yY:1)}`)
        }
      }
    }

    function mQ(YY) {
      (0, UY.l)(YY, "setPipeline", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return CQ.set(this, bY[0]), (0, UY.i)(YY, this, bY)
      }));
      for (const QY of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, UY.l)(YY, QY, (YY => function() {
        const bY = CQ.get(this),
          lY = bY ? fQ.get(bY) : void 0;
        for (var HY = arguments.length, vY = new Array(HY), qY = 0; qY < HY; qY++) vY[qY] = arguments[qY];
        return void 0 !== lY && PQ(QY, lY, vY), (0, UY.i)(YY, this, vY)
      }))
    }

    function PQ(YY, QY, bY) {
      var lY;
      (eQ.draws++, "draw" === YY || "drawIndexed" === YY) && (eQ.faces += bY[0] * (null !== (lY = bY[1]) && void 0 !== lY ? lY : 1) / 6);
      if (null !== KQ && KQ.length < UY.f) {
        const lY = ("draw" === YY ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === YY ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((QY, lY) => {
          const HY = YY.endsWith("Indirect") ? bY[1] : bY[lY];
          return `${QY} ${String(null!==HY&&void 0!==HY?HY:"instances"===QY?1:0)}`
        }));
        KQ.push(`  ${QY} ${YY} ${lY.join(" ")}`)
      }
    }

    function rQ() {
      if (pQ || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      pQ = !0, (0, UY.l)(DQ("GPU"), "requestAdapter", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return (0, UY.i)(YY, this, bY).then((YY => {
          var QY;
          YY ? function(YY) {
            var QY;
            const bY = null !== (QY = YY.info) && void 0 !== QY ? QY : {};
            DY(`WebGPU adapter ${["vendor","architecture","device","description"].map((YY=>{var QY;return`${YY} "${String(null!==(QY=bY[YY])&&void 0!==QY?QY:"")}"`})).join(" ")}${YY.isFallbackAdapter?" (fallback)":""}`), DY(`WebGPU adapter features ${GQ(YY.features)}`), DY(`WebGPU adapter limits ${AQ(YY.limits,yQ)}`), GY(`WebGPU adapter all limits ${AQ(YY.limits,null)}`)
          }(YY) : DY(`WebGPU requestAdapter(${JSON.stringify(null!==(QY=bY[0])&&void 0!==QY?QY:{})}) gave none`);
          return YY
        }))
      })), (0, UY.l)(DQ("GPUAdapter"), "requestDevice", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return (0, UY.i)(YY, this, bY).then((YY => (function(YY) {
          DY(`WebGPU device features ${GQ(YY.features)}`), DY(`WebGPU device limits ${AQ(YY.limits,yQ)}`), YY.addEventListener("uncapturederror", (YY => {
            if (oQ.uncaptured < UY.e) {
              var QY, bY, lY;
              oQ.uncaptured++;
              const HY = YY.error;
              DY(`WebGPU uncaptured ${null!==(QY=null===HY||void 0===HY||null===(bY=HY.constructor)||void 0===bY?void 0:bY.name)&&void 0!==QY?QY:"error"}: ${AY(String(null!==(lY=null===HY||void 0===HY?void 0:HY.message)&&void 0!==lY?lY:""),600)}`)
            }
          }));
          const QY = YY.lost;
          null === QY || void 0 === QY || QY.then((YY => {
            var QY;
            DY(`WebGPU device lost (${String(YY.reason)}): ${AY(String(null!==(QY=YY.message)&&void 0!==QY?QY:""),600)}`)
          }))
        }(YY), YY)), (YY => {
          throw DY(`WebGPU requestDevice failed: ${String(YY)}`), YY
        }))
      }));
      const YY = DQ("GPUDevice");
      (0, UY.l)(YY, "createShaderModule", (YY => function() {
        for (var QY, bY, lY = arguments.length, HY = new Array(lY), vY = 0; vY < lY; vY++) HY[vY] = arguments[vY];
        const qY = (0, UY.i)(YY, this, HY);
        return function(YY, QY) {
          const bY = QY.includes("decodeQuad");
          bY && ZQ.add(YY);
          const lY = YY.getCompilationInfo;
          null === lY || void 0 === lY || lY.call(YY).then((YY => {
            if (0 === YY.messages.length && !bY) return;
            const QY = {};
            for (const bY of YY.messages) {
              var lY;
              QY[String(bY.type)] = (null !== (lY = QY[String(bY.type)]) && void 0 !== lY ? lY : 0) + 1
            }
            const HY = YY.messages.map((YY => `${String(YY.type)} ${String(YY.lineNum)}:${String(YY.linePos)} ${String(YY.message)}`)).join("\n");
            oQ.compile < UY.e && (oQ.compile++, DY(`WebGPU ${bY?"terrain ":""}shader module compiled: ${JSON.stringify(QY)}${HY?` first: ${AY(HY.split("\n")[0],300)}`:""}`)), HY && GY(`WebGPU shader module messages:\n${AY(HY)}`)
          }))
        }(qY, String(null !== (QY = (null !== (bY = HY[0]) && void 0 !== bY ? bY : {}).code) && void 0 !== QY ? QY : "")), qY
      })), (0, UY.l)(YY, "createRenderPipeline", (YY => function() {
        for (var QY, bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        const vY = (0, UY.i)(YY, this, lY);
        return LQ(vY, null !== (QY = lY[0]) && void 0 !== QY ? QY : {}), vY
      })), (0, UY.l)(YY, "createRenderPipelineAsync", (YY => function() {
        for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
        return (0, UY.i)(YY, this, bY).then((YY => {
          var QY;
          return LQ(YY, null !== (QY = bY[0]) && void 0 !== QY ? QY : {}), YY
        }), (YY => {
          var QY;
          throw function(YY, QY) {
            var bY, lY, HY;
            if (oQ.rejected >= UY.e) return;
            oQ.rejected++;
            const {
              reason: vY,
              message: qY
            } = null !== QY && void 0 !== QY ? QY : {}, BY = String(null !== (bY = (null !== (lY = YY.vertex) && void 0 !== lY ? lY : {}).entryPoint) && void 0 !== bY ? bY : "");
            DY(`WebGPU pipeline "${String(null!==(HY=YY.label)&&void 0!==HY?HY:"")}" ${BY} rejected (${String(null!==vY&&void 0!==vY?vY:"no reason")}): ${AY(String(null!==qY&&void 0!==qY?qY:QY),600)}`)
          }(null !== (QY = bY[0]) && void 0 !== QY ? QY : {}, YY), YY
        }))
      })), (0, UY.l)(DQ("GPUCanvasContext"), "configure", (YY => function() {
        for (var QY, bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
        const vY = null !== (QY = lY[0]) && void 0 !== QY ? QY : {};
        var qY, BY;
        FQ++ < 3 && DY(`WebGPU canvas ${String(vY.format)} ${String(null!==(qY=vY.colorSpace)&&void 0!==qY?qY:"srgb")} alpha ${String(null!==(BY=vY.alphaMode)&&void 0!==BY?BY:"opaque")}`);
        return (0, UY.i)(YY, this, lY)
      })), mQ(DQ("GPURenderPassEncoder")), mQ(DQ("GPURenderBundleEncoder"))
    }
    const jQ = 1e4,
      cQ = 6e4,
      hQ = 5e3,
      wQ = 3e3,
      dQ = 100;
    let gQ = null,
      zQ = !1,
      iQ = {
        ...BQ.e
      },
      uQ = !1,
      OQ = null,
      WQ = 0,
      tQ = () => {};
    const EQ = new Promise((YY => {
      tQ = YY
    }));

    function UQ() {
      var YY;
      zQ || (zQ = !0, iQ = Object.assign(window.bloxdRenderDebug ??= {
        ...BQ.e
      }, {
        faceCull: "0" === (0, vY.m)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (YY = (0, vY.m)("adrenoProbe")) && void 0 !== YY ? YY : ""
      }), DY("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), NY || "undefined" === typeof window || (NY = !0, "undefined" !== typeof WebGL2RenderingContext && YQ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && YQ(WebGLRenderingContext.prototype, !1)), rQ(), (0, vY.b)("renderProbe", (() => {
        aQ("console")
      })), nQ(), setInterval(TQ, hQ))
    }

    function NQ(YY) {
      var QY, bY;
      UQ(), gQ = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.backend) && void 0 !== QY ? QY : null;
      const lY = `, renderer param ${null!==(bY=(0,vY.m)("renderer"))&&void 0!==bY?bY:"none"}, faceCull ${"0"===iQ.faceCull?"off (whole parts)":"on"}, adrenoProbe ${iQ.adrenoProbe||"none"}`;
      DY(`${(0,VQ.e)(YY)}${null===YY?"":lY}`)
    }

    function IQ() {
      const YY = performance.now(),
        QY = sQ(EQ, jQ, cQ).then((QY => aQ(`${Math.round((performance.now()-YY)/1e3)} s after playable${QY?"":", no terrain drawn yet"}`)));
      (0, HY.e)(DY, (async () => {
        await QY, await OQ
      }))
    }
    async function sQ(YY, QY, bY) {
      const HY = (0, lY.b)(bY).then((() => !1));
      return await (0, lY.b)(QY), Promise.race([YY.then((() => !0)), HY])
    }

    function nQ() {
      requestAnimationFrame((() => {
        WQ++, nQ()
      }))
    }

    function MQ() {
      var YY, QY, bY;
      if (uQ) return;
      (uQ = !0, DY(`renderer caps ${null!==(YY=iQ.caps)&&void 0!==YY?YY:"(not noted)"}; terrain fetch ${null!==(QY=iQ.fetch)&&void 0!==QY?QY:"(not noted)"}`), iQ.adrenoProbe) && DY(`adrenoProbe ${iQ.adrenoProbe} asked; in force (storage fetch only): ${null!==(bY=iQ.probe)&&void 0!==bY?bY:"(not noted)"}`);
      const lY = FY.S.context;
      if (lY) {
        for (const YY of function(YY) {
            var QY;
            const bY = [],
              lY = YY.getExtension("WEBGL_debug_renderer_info"),
              HY = lY ? YY.getParameter(lY.UNMASKED_VENDOR_WEBGL) : "(masked)",
              vY = lY ? YY.getParameter(lY.UNMASKED_RENDERER_WEBGL) : "(masked)";
            bY.push(`GL ${String(YY.getParameter(YY.VERSION))} | ${String(YY.getParameter(YY.SHADING_LANGUAGE_VERSION))} | ${String(YY.getParameter(YY.VENDOR))} / ${String(YY.getParameter(YY.RENDERER))}`), bY.push(`GL unmasked ${HY} / ${vY}`);
            const qY = [
              ["MAX_TEXTURE_SIZE", YY.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", YY.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", YY.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", YY.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", YY.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", YY.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", YY.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in YY && qY.push(["MAX_UNIFORM_BLOCK_SIZE", YY.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", YY.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", YY.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", YY.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), bY.push(`GL limits ${qY.map((QY=>{let[bY,lY]=QY;return`${bY} ${String(YY.getParameter(lY))}`})).join(", ")}`);
            const BY = (QY, bY) => {
              const lY = YY.getShaderPrecisionFormat(QY, YY.HIGH_FLOAT),
                HY = YY.getShaderPrecisionFormat(QY, YY.HIGH_INT);
              return `${bY} highp float ${lY?`${lY.rangeMin}/${lY.rangeMax}/${lY.precision}`:"?"} int ${HY?`${HY.rangeMin}/${HY.rangeMax}/${HY.precision}`:"?"}`
            };
            bY.push(`GL precision ${BY(YY.VERTEX_SHADER,"VS")}, ${BY(YY.FRAGMENT_SHADER,"FS")}`);
            const VY = YY.getContextAttributes();
            return bY.push(`GL context ${JSON.stringify(VY)} drawingBuffer ${YY.drawingBufferWidth}x${YY.drawingBufferHeight}${"drawingBufferFormat"in YY?` format 0x${Number(YY.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in YY?` ${String(YY.drawingBufferColorSpace)}`:""}`), bY.push(`GL extensions ${(null!==(QY=YY.getSupportedExtensions())&&void 0!==QY?QY:[]).join(" ")}`), bY
          }(lY)) DY(YY);
        ! function() {
          if (!FY.S.context) return;
          let YY = 0,
            QY = 0;
          for (const [bY, lY] of FY.Z) !lY.gl.isContextLost() && lY.gl.isProgram(bY) && (QY++, lQ(lY.gl, bY, lY), null !== lY.terrain && YY++);
          DY(`programs: ${QY} live of ${FY.Z.length} linked, ${YY} packed terrain; CPU page copies ${Math.round(FY.S.shadowBytes/1048576)} MiB (${FY.S.uncopied} over budget)`)
        }()
      }
    }

    function aQ(YY) {
      return OQ ??= async function(YY) {
        MQ(), "webgpu" === gQ ? (XQ(), "1" === iQ.slotCheck && DY("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), iQ.slotCheck = "1", await
          function(YY) {
            if (null !== KQ) return Promise.resolve();
            const QY = [];
            return KQ = QY, new Promise((bY => {
              setTimeout((() => {
                KQ = null, DY(`WebGPU draw ranges (${YY}): ${QY.length} terrain draws recorded in a second (first ${UY.f}; bundles replay without new ones)`);
                for (const YY of QY) DY(YY);
                bY()
              }), 1e3)
            }))
          }(YY), await async function() {
            if (await (0, BQ.g)(iQ, "slotCheck", ["1"], wQ, dQ), "1" === iQ.slotCheck) return void DY(`slot check: no answer in ${wQ} ms (only the storage fetch has one; a later answer logs on its own)`);
            XQ()
          }()) : await EY(YY);
        DY(`check (${YY}) done: bloxdDebug.save() downloads it all`)
      }(YY).catch((QY => {
        DY(`check (${YY}) failed: ${String(QY)}`)
      })).finally((() => {
        OQ = null
      })), OQ
    }

    function XQ() {
      void 0 !== iQ.slotCheck && "1" !== iQ.slotCheck && (DY(iQ.slotCheck), delete iQ.slotCheck)
    }

    function TQ() {
      const YY = YY => WQ ? (YY / WQ).toFixed(1) : "0",
        QY = function() {
          const YY = eQ;
          return eQ = {
            draws: 0,
            faces: 0
          }, YY
        }(),
        bY = function() {
          const YY = aY;
          return aY = {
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
          }, YY
        }(),
        lY = function() {
          const YY = XY;
          return XY = {
            buffer: 0,
            texture: 0
          }, YY
        }();
      XQ(), ("webgpu" === gQ ? QY.draws : bY.inst.draws + bY.tex.draws) > 0 && tQ();
      const HY = "webgpu" === gQ ? [`terrain ${YY(QY.draws)} draws ${YY(QY.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((YY => bY[YY].draws > 0)).map((QY => `${QY} ${YY(bY[QY].draws)} draws ${YY(bY[QY].faces)} faces a frame`));
      DY(`${WQ} frames: ${HY.join(", ")||"no draws"}; uploaded ${Math.round(lY.buffer/1024)} KiB to buffers, ${Math.round(lY.texture/1024)} KiB to data textures`), WQ = 0
    }
  },
  7276: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => HY,
      B: () => CY,
      E: () => xY,
      I: () => qY,
      M: () => oY,
      Q: () => GY,
      S: () => AY,
      W: () => PY,
      Z: () => eY,
      bb: () => vY,
      cb: () => KY,
      e: () => VY,
      g: () => yY,
      gb: () => DY,
      k: () => pY,
      m: () => lY,
      n: () => FY,
      r: () => BY,
      v: () => ZY,
      y: () => fY
    });
    const lY = {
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
      HY = "_vs2fs_location0";

    function vY(YY) {
      return YY.replace(`\nvec3 ${HY} = vec3(0);\n`, `\nout vec3 ${HY};\n`)
    }
    const qY = 0,
      BY = 4,
      VY = 6,
      yY = [0, 1, 2, 0, 2, 3],
      pY = 2048,
      ZY = 4,
      fY = 256,
      CY = 64,
      oY = 268435456,
      FY = 65536,
      xY = /^#version [^\n]*\/\/ program (\S+)$/m;

    function KY(YY) {
      return null === YY.name ? `#${YY.id}` : `#${YY.id} ${YY.name}`
    }
    const eY = [],
      DY = new WeakMap,
      GY = new WeakMap,
      AY = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let LY = 1;
    const mY = new WeakMap;

    function PY(YY) {
      if (null === YY) return 0;
      let QY = mY.get(YY);
      return void 0 === QY && (QY = LY++, mY.set(YY, QY)), QY
    }
  },
  7283: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      f: () => vY,
      i: () => qY,
      l: () => BY
    });
    var lY = bY(7289);
    const HY = 20,
      vY = 24,
      qY = Reflect.apply;

    function BY(YY, QY, bY) {
      if (!YY) return;
      const HY = YY[QY];
      if ("function" === typeof HY) {
        const vY = bY(HY);
        YY[QY] = vY, (0, lY.i)(vY, HY)
      }
    }
  },
  7292: (YY, QY, bY) => {
    function lY(YY) {
      if (null === YY) return "backend: none picked (no renderer build)";
      const QY = YY.adapter ? `${YY.adapter.vendor}/${YY.adapter.architecture}` : "none";
      return `backend ${YY.backend}: reason ${YY.reason}, source ${YY.source}, adapter ${QY}`
    }
    bY.d(QY, {
      e: () => lY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);