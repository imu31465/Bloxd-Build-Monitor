export const id = 67;
export const ids = [67];
export const modules = {
  7336: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD
    });
    var kD = FD(18),
      sD = FD(22),
      UD = FD(1564),
      xD = FD(1633);
    const dD = 3e4,
      uD = 1e3;

    function pD() {
      return "visible" === document.visibilityState && "inGame" === kD.e.get("gameState") && (0, UD.B)()
    }

    function zD(DD, JD) {
      (0, xD.q)() || function(DD, JD, FD) {
        let kD = 0;
        const sD = setInterval((() => {
          JD() && (kD += uD, kD >= DD && (clearInterval(sD), FD()))
        }), uD)
      }(dD, pD, (() => {
        JD().then((() => {
          DD(`saved for the player after ${dD/1e3} s of play`), (0, xD.y)(), sD.h.zj("chat", {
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
  7329: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      installRenderDebug: () => RJ,
      renderDebugPlayable: () => oJ,
      startRenderDebug: () => HJ,
      waitForDraw: () => gJ
    });
    var kD = FD(2278),
      sD = FD(7336),
      UD = FD(1633);
    const xD = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function dD(DD) {
      return 7 & DD
    }

    function uD(DD) {
      return DD >>> 11 & 1
    }

    function pD(DD) {
      return [1 + (DD >>> 18 & 63), 1 + (DD >>> 24 & 63)]
    }

    function zD(DD, JD) {
      const [FD, , kD] = DD, sD = dD(kD), UD = function(DD, JD, FD) {
        return JD + (1 === (22 >>> DD & 1) ? 4 - FD : FD) & 3
      }(sD, uD(kD), JD), xD = sD >>> 1, [zD, jD] = pD(FD), tD = 1 === UD || 2 === UD ? zD : 0, eD = UD >= 2 ? jD : 0, yD = [63 & FD, FD >>> 6 & 63, FD >>> 12 & 63];
      return yD[2 === xD ? 0 : 2] += tD, yD[1 === xD ? 0 : 1] += eD, yD[1] += function(DD, JD, FD) {
        if (DD >>> 21 & 1) return 0;
        const kD = JD >>> 1 !== 1;
        return (kD ? FD >= 2 : 2 === JD) ? -(DD >>> 12 & 15) / 16 : kD ? (DD >>> 24 & 15) / 16 : 0
      }(kD, sD, UD), yD
    }

    function jD(DD) {
      const JD = Math.max(...pD(DD[0]));
      return 1 === JD ? "1" : JD <= 4 ? "2-4" : JD <= 16 ? "5-16" : "17-64"
    }
    const tD = 16;

    function eD(DD) {
      let JD = 2166136261;
      for (let FD = 0; FD < DD.length; FD++) JD = Math.imul(JD ^ DD[FD], 16777619);
      return JD >>> 0
    }

    function yD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const kD = Math.max(0, JD - FD),
        sD = Math.min(DD.length, JD + FD),
        UD = [];
      for (let xD = kD; xD < sD; xD++) {
        const FD = DD[xD].toString(16).padStart(2, "0");
        UD.push(xD === JD ? `[${FD}]` : FD)
      }
      return UD.join(" ")
    }
    var hD = FD(7338);
    class rD {
      constructor(DD, JD) {
        this.print = DD, this.now = JD, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.ej = [], this.dropped = 0
      }
      line(DD) {
        const JD = this.now();
        if (JD - this.second >= 1e3 && (this.second = JD, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(DD);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${DD} (the last line here: the rest go to bloxdDebug.save())` : DD)
      }
      keep(DD) {
        this.sections++, this.store(DD)
      }
      store(DD) {
        this.ej.push(`${new Date(Date.now()).toISOString()} ${DD}`), this.ej.length > 2e4 && (this.ej.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.ej].join("\n")
      }
    }
    let GD = null;

    function BD() {
      if (null === GD) {
        const DD = new rD((DD => {
          (0, UD.h)("render", DD)
        }), (() => performance.now()));
        (0, UD.e)("render", (() => DD.dump())), GD = DD
      }
      return GD
    }

    function LD(DD) {
      BD().line(DD)
    }

    function SD(DD) {
      BD().keep(DD)
    }

    function fD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return DD.length <= JD ? DD : `${DD.slice(0,JD)}... (${DD.length-JD} more characters)`
    }

    function nD(DD, JD, FD, kD, sD, UD) {
      const xD = hD.K.pendingCheck;
      if (null === xD) return;
      const dD = "undefined" !== typeof WebGL2RenderingContext && DD instanceof WebGL2RenderingContext,
        uD = {
          gl: DD,
          program: FD,
          call: kD,
          xt: sD,
          instances: UD,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (xD.draws.push(uD), dD) try {
        const kD = function(DD) {
          const JD = [],
            FD = new Map,
            kD = Math.min(16, DD.getParameter(hD.j.MAX_VERTEX_ATTRIBS));
          for (let sD = 0; sD < kD; sD++) {
            if (!DD.getVertexAttrib(sD, hD.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const kD = DD.getVertexAttrib(sD, hD.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              UD = DD.getVertexAttribOffset(sD, hD.j.VERTEX_ATTRIB_ARRAY_POINTER),
              xD = DD.getVertexAttrib(sD, hD.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              dD = DD.getVertexAttrib(sD, hD.j.VERTEX_ATTRIB_ARRAY_SIZE),
              uD = DD.getVertexAttrib(sD, hD.j.VERTEX_ATTRIB_ARRAY_TYPE),
              pD = "VERTEX_ATTRIB_ARRAY_INTEGER" in DD && DD.getVertexAttrib(sD, hD.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              zD = "VERTEX_ATTRIB_ARRAY_DIVISOR" in DD ? DD.getVertexAttrib(sD, hD.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            FD.set(sD, {
              buffer: kD,
              offset: UD,
              stride: xD
            }), JD.push(`@${sD} buf#${(0,hD.O)(kD)} +${UD} stride ${xD} ${dD}x0x${uD.toString(16)}${pD?" int":""} div ${zD}`)
          }
          return {
            lines: JD,
            byLocation: FD
          }
        }(DD);
        if (uD.attributes = kD.lines, "inst" === FD.terrain) {
          const {
            group: sD,
            chunk: dD
          } = function(DD, JD, FD) {
            const kD = JD.get(hD.b),
              sD = DD.getVertexAttrib(hD.b, hD.j.CURRENT_VERTEX_ATTRIB),
              UD = kD ? `+${kD.offset}` : sD ? Array.from(sD).slice(0, 3).join(",") : "?";
            let xD = FD.groups.get(UD);
            return void 0 === xD && (xD = FD.groups.size, FD.groups.set(UD, xD)), {
              group: xD,
              chunk: UD
            }
          }(DD, kD.byLocation, xD);
          uD.group = sD, uD.chunk = dD;
          for (const DD of [hD.D, hD.n]) {
            var pD;
            const JD = null === (pD = kD.byLocation.get(DD)) || void 0 === pD ? void 0 : pD.buffer;
            JD && uD.pages.push({
              kind: "buf",
              buffer: JD
            })
          }! function(DD, JD, FD, kD, sD, UD, xD) {
            const dD = kD.get(hD.D),
              uD = xD.parts.get(UD);
            if (void 0 === uD && xD.parts.size >= hD.q) return;
            const pD = Math.min(sD, hD.v, hD.s - (null !== uD && void 0 !== uD ? uD : 0));
            if (null === dD || void 0 === dD || !dD.buffer || pD <= 0) return;
            const zD = qD(DD, JD, FD);
            if (!zD) return;
            const jD = dD.stride || 12,
              tD = VD(DD, dD.buffer, dD.offset, (pD - 1) * jD + 12),
              eD = new DataView(tD.buffer),
              yD = function(DD, JD) {
                const FD = function(DD) {
                    const JD = iD.get(DD);
                    if (void 0 !== JD && (null === JD || DD.isProgram(JD))) return JD;
                    hD.K.inProbe = !0;
                    let FD = null;
                    try {
                      FD = ID(DD, bD, TD, "fed", "the record feed")
                    } finally {
                      hD.K.inProbe = !1
                    }
                    return iD.set(DD, FD), FD
                  }(DD),
                  kD = FD ? ZD(DD, FD, JD, (() => {
                    DD.drawArraysInstanced(hD.j.POINTS, 0, 1, JD)
                  }), "decode probe input (the record feed)") : null;
                return kD ? new Uint32Array(kD.buffer) : null
              }(DD, pD);
            yD || xD.fed.failed++;
            const rD = ZD(DD, zD, 4 * pD, (() => {
              DD.drawArraysInstanced(hD.j.POINTS, 0, 4, pD)
            }));
            if (!rD) return;
            xD.parts.set(UD, (null !== uD && void 0 !== uD ? uD : 0) + pD);
            for (let hD = 0; hD < pD; hD++) {
              const DD = hD * jD,
                JD = [eD.getUint32(DD, !0), eD.getUint32(DD + 4, !0), eD.getUint32(DD + 8, !0)],
                FD = yD ? [yD[3 * hD], yD[3 * hD + 1], yD[3 * hD + 2]] : JD;
              yD && (xD.fed.records++, FD.some(((DD, FD) => DD !== JD[FD])) && (xD.fed.differing++, xD.fed.first.length < 8 && xD.fed.first.push(`part ${UD} instance ${hD}: fed ${FD.map(MD).join(" ")} buffer ${JD.map(MD).join(" ")}`)));
              for (let kD = 0; kD < 4; kD++) {
                const DD = 3 * (4 * hD + kD);
                xD.vertices.push({
                  record: FD,
                  slot: kD,
                  group: UD,
                  gpu: [rD[DD], rD[DD + 1], rD[DD + 2]]
                })
              }
            }
          }(DD, JD, FD, kD.byLocation, UD, sD, xD)
        } else {
          const kD = mD(DD, JD, 16),
            UD = mD(DD, JD, 8);
          for (const DD of [kD, UD]) DD && uD.pages.push({
            kind: "tex",
            texture: DD
          });
          kD && function(DD, JD, FD, kD, sD, UD) {
            if (UD.parts.size >= hD.q) return;
            const xD = qD(DD, JD, FD);
            if (!xD) return;
            let dD = 6 * hD.s;
            const uD = [];
            for (const [eD, yD] of sD) {
              const DD = Math.min(yD, dD, Math.max(6, 6 * Math.floor(hD.s / sD.length)));
              DD > 0 && (uD.push([eD, DD]), dD -= DD)
            }
            const pD = uD.reduce(((DD, JD) => {
                let [, FD] = JD;
                return DD + FD
              }), 0),
              zD = ZD(DD, xD, pD, (() => {
                for (const [JD, FD] of uD) DD.drawArrays(hD.j.POINTS, JD, FD)
              }));
            if (!zD) return;
            let jD = 0;
            for (const [eD, yD] of uD) {
              const JD = Math.floor(eD / 6),
                FD = Math.floor((eD + yD - 1) / 6) - JD + 1,
                sD = KD(DD, kD, hD.f, JD, FD);
              for (let DD = eD; DD < eD + yD; DD++, jD++) {
                var tD;
                const FD = 4 * (Math.floor(DD / 6) - JD),
                  kD = [sD[FD], sD[FD + 1], sD[FD + 2]];
                UD.parts.set(sD[FD + 3], (null !== (tD = UD.parts.get(sD[FD + 3])) && void 0 !== tD ? tD : 0) + (DD % 6 === 0 ? 1 : 0)), UD.vertices.push({
                  record: kD,
                  slot: hD.c[DD % 6],
                  group: sD[FD + 3],
                  gpu: [zD[3 * jD], zD[3 * jD + 1], zD[3 * jD + 2]]
                })
              }
            }
          }(DD, JD, FD, kD, sD, xD)
        }
      } catch (zD) {
        LD(`decode probe failed on program ${(0,hD.W)(FD)}: ${String(zD)}`)
      }
    }

    function qD(DD, JD, FD) {
      if (void 0 !== FD.probe) return FD.probe && cD(DD, JD, FD.probe), FD.probe;
      FD.probe = null, hD.K.inProbe = !0;
      try {
        FD.probe = function(DD, JD) {
          return ID(DD, (0, hD.S)(JD.vertex), JD.fragment, hD.u, `program ${(0,hD.W)(JD)}'s twin`)
        }(DD, FD)
      } finally {
        hD.K.inProbe = !1
      }
      return FD.probe && cD(DD, JD, FD.probe), FD.probe
    }

    function ID(DD, JD, FD, kD, sD) {
      const UD = [DD.createShader(hD.j.VERTEX_SHADER), DD.createShader(hD.j.FRAGMENT_SHADER)],
        xD = DD.createProgram();
      if (!xD || !UD[0] || !UD[1]) return null;
      DD.shaderSource(UD[0], JD), DD.shaderSource(UD[1], FD);
      for (const uD of UD) DD.compileShader(uD), DD.attachShader(xD, uD);
      DD.transformFeedbackVaryings(xD, [kD], hD.j.INTERLEAVED_ATTRIBS), DD.linkProgram(xD);
      for (const uD of UD) DD.deleteShader(uD);
      var dD;
      return DD.getProgramParameter(xD, hD.j.LINK_STATUS) ? xD : (LD(`decode probe: ${sD} failed to link: ${fD(null!==(dD=DD.getProgramInfoLog(xD))&&void 0!==dD?dD:"",300)}`), DD.deleteProgram(xD), null)
    }

    function cD(DD, JD, FD) {
      const kD = DD.getProgramParameter(JD, hD.j.ACTIVE_UNIFORM_BLOCKS);
      for (let dD = 0; dD < kD; dD++) {
        const kD = DD.getActiveUniformBlockName(JD, dD),
          sD = null === kD ? hD.j.INVALID_INDEX : DD.getUniformBlockIndex(FD, kD);
        sD !== hD.j.INVALID_INDEX && DD.uniformBlockBinding(FD, sD, DD.getActiveUniformBlockParameter(JD, dD, hD.j.UNIFORM_BLOCK_BINDING))
      }
      const sD = DD.getParameter(hD.j.CURRENT_PROGRAM);
      DD.useProgram(FD);
      const UD = DD.getProgramParameter(JD, hD.j.ACTIVE_UNIFORMS),
        xD = DD.getActiveUniforms(JD, [...Array(UD).keys()], hD.j.UNIFORM_BLOCK_INDEX);
      for (let dD = 0; dD < UD; dD++) {
        const kD = DD.getActiveUniform(JD, dD);
        if (!kD || -1 !== xD[dD]) continue;
        const sD = kD.name.replace(/\[0\]$/, "");
        for (let UD = 0; UD < kD.size; UD++) {
          const xD = kD.size > 1 ? `${sD}[${UD}]` : kD.name,
            dD = DD.getUniformLocation(JD, xD),
            uD = DD.getUniformLocation(FD, xD);
          dD && uD && CD(DD, uD, kD.type, DD.getUniform(JD, dD))
        }
      }
      DD.useProgram(sD)
    }

    function CD(DD, JD, FD, kD) {
      const sD = ArrayBuffer.isView(kD) ? Array.from(kD) : [Number(kD)];
      switch (FD) {
        case hD.j.FLOAT:
          return void DD.uniform1f(JD, sD[0]);
        case hD.j.FLOAT_VEC2:
          return void DD.uniform2fv(JD, sD);
        case hD.j.FLOAT_VEC3:
          return void DD.uniform3fv(JD, sD);
        case hD.j.FLOAT_VEC4:
          return void DD.uniform4fv(JD, sD);
        case hD.j.FLOAT_MAT3:
          return void DD.uniformMatrix3fv(JD, !1, sD);
        case hD.j.FLOAT_MAT4:
          return void DD.uniformMatrix4fv(JD, !1, sD);
        case hD.j.UNSIGNED_INT:
          return void DD.uniform1ui(JD, sD[0]);
        case hD.j.UNSIGNED_INT_VEC2:
          return void DD.uniform2uiv(JD, sD);
        case hD.j.UNSIGNED_INT_VEC3:
          return void DD.uniform3uiv(JD, sD);
        case hD.j.UNSIGNED_INT_VEC4:
          return void DD.uniform4uiv(JD, sD);
        case hD.j.INT_VEC2:
          return void DD.uniform2iv(JD, sD);
        case hD.j.INT_VEC3:
          return void DD.uniform3iv(JD, sD);
        case hD.j.INT_VEC4:
          return void DD.uniform4iv(JD, sD);
        default:
          DD.uniform1i(JD, sD[0])
      }
    }

    function ZD(DD, JD, FD, kD) {
      let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const UD = DD.getParameter(hD.j.CURRENT_PROGRAM),
        xD = DD.getParameter(hD.j.TRANSFORM_FEEDBACK_BINDING),
        dD = DD.getParameter(hD.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        uD = DD.getParameter(hD.j.COPY_READ_BUFFER_BINDING),
        pD = DD.isEnabled(hD.j.RASTERIZER_DISCARD),
        zD = DD.createTransformFeedback(),
        jD = DD.createBuffer();
      hD.K.inProbe = !0;
      try {
        const UD = DD.getError();
        UD !== hD.j.NO_ERROR && LD(`GL error 0x${UD.toString(16)} pending before the decode probe (the renderer's)`), DD.useProgram(JD), DD.bindTransformFeedback(hD.j.TRANSFORM_FEEDBACK, zD), DD.bindBuffer(hD.j.TRANSFORM_FEEDBACK_BUFFER, jD), DD.bufferData(hD.j.TRANSFORM_FEEDBACK_BUFFER, 12 * FD, hD.j.STREAM_READ), DD.bindBufferBase(hD.j.TRANSFORM_FEEDBACK_BUFFER, 0, jD), DD.enable(hD.j.RASTERIZER_DISCARD), DD.beginTransformFeedback(hD.j.POINTS), kD(), DD.endTransformFeedback(), DD.bindBufferBase(hD.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const xD = DD.getError();
        if (xD !== hD.j.NO_ERROR) return LD(`${sD}: GL error 0x${xD.toString(16)} on the feedback draw`), null;
        const dD = new Float32Array(3 * FD);
        return DD.bindBuffer(hD.j.COPY_READ_BUFFER, jD), DD.getBufferSubData(hD.j.COPY_READ_BUFFER, 0, dD), dD
      } finally {
        pD || DD.disable(hD.j.RASTERIZER_DISCARD), DD.bindTransformFeedback(hD.j.TRANSFORM_FEEDBACK, xD), DD.bindBuffer(hD.j.TRANSFORM_FEEDBACK_BUFFER, dD), DD.bindBuffer(hD.j.COPY_READ_BUFFER, uD), DD.deleteTransformFeedback(zD), DD.deleteBuffer(jD), DD.useProgram(UD), hD.K.inProbe = !1
      }
    }

    function VD(DD, JD, FD, kD) {
      const sD = DD.getParameter(hD.j.COPY_READ_BUFFER_BINDING),
        UD = new Uint8Array(kD);
      return DD.bindBuffer(hD.j.COPY_READ_BUFFER, JD), DD.getBufferSubData(hD.j.COPY_READ_BUFFER, FD, UD), DD.bindBuffer(hD.j.COPY_READ_BUFFER, sD), UD
    }
    const bD = `#version 300 es\nlayout(location = ${hD.D}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      TD = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      iD = new WeakMap;

    function mD(DD, JD, FD) {
      const kD = DD.getProgramParameter(JD, hD.j.ACTIVE_UNIFORMS),
        sD = DD.getParameter(hD.j.ACTIVE_TEXTURE);
      try {
        for (let sD = 0; sD < kD; sD++) {
          const kD = DD.getActiveUniform(JD, sD);
          if ((null === kD || void 0 === kD ? void 0 : kD.type) !== hD.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const UD = DD.getUniformLocation(JD, kD.name),
            xD = UD ? DD.getUniform(JD, UD) : -1;
          if (xD < 0) continue;
          DD.activeTexture(hD.j.TEXTURE0 + xD);
          const dD = DD.getParameter(hD.j.TEXTURE_BINDING_2D);
          if (dD && hD.I.get(dD) === FD) return dD
        }
        return null
      } finally {
        DD.activeTexture(sD)
      }
    }

    function KD(DD, JD, FD, kD, sD) {
      const UD = new Uint32Array(4 * sD),
        xD = DD.getParameter(hD.j.READ_FRAMEBUFFER_BINDING),
        dD = DD.createFramebuffer();
      DD.bindFramebuffer(hD.j.READ_FRAMEBUFFER, dD), DD.framebufferTexture2D(hD.j.READ_FRAMEBUFFER, hD.j.COLOR_ATTACHMENT0, hD.j.TEXTURE_2D, JD, 0);
      try {
        let JD = 0;
        for (; JD < sD;) {
          const xD = kD + JD,
            dD = xD % FD,
            uD = Math.min(sD - JD, FD - dD);
          DD.readPixels(dD, Math.floor(xD / FD), uD, 1, hD.j.RGBA_INTEGER, hD.j.UNSIGNED_INT, UD.subarray(4 * JD, 4 * (JD + uD))), JD += uD
        }
      } finally {
        DD.bindFramebuffer(hD.j.READ_FRAMEBUFFER, xD), DD.deleteFramebuffer(dD)
      }
      return UD
    }

    function ED(DD, JD, FD) {
      let kD = 0,
        sD = 0;
      for (let uD = 0; uD < JD.bytes.length; uD += hD.k) {
        kD++;
        const DD = Math.min(uD + hD.k, JD.bytes.length);
        eD(JD.bytes.subarray(uD, DD)) !== eD(FD.subarray(uD, DD)) && sD++
      }
      const UD = `${DD} ${JD.bytes.length} B cpu ${eD(JD.bytes).toString(16)} gpu ${eD(FD).toString(16)}, ${sD}/${kD} blocks differ${JD.missed?`, ${JD.missed} GPU-side writes uncopied`:""}`;
      if (0 === sD) return UD;
      const {
        count: xD,
        offsets: dD
      } = function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const kD = Math.min(DD.length, JD.length);
        let sD = Math.abs(DD.length - JD.length);
        const UD = [];
        for (let xD = 0; xD < kD; xD++) DD[xD] !== JD[xD] && (sD++, UD.length < FD && UD.push(xD));
        return {
          count: sD,
          offsets: UD
        }
      }(JD.bytes, FD);
      return SD([`${UD}: ${xD} bytes differ`, ...dD.map((DD => `  +${DD}: cpu ${yD(JD.bytes,DD)} | gpu ${yD(FD,DD)}`))].join("\n")), `${UD}: ${xD} bytes differ, first at ${dD.join(", ")} (context in the saved file)`
    }

    function YD(DD) {
      if (0 === DD.vertices.length) return void LD(`decode probe (${DD.reason}): no terrain draw probed (${DD.draws.length} seen)`);
      const JD = function(DD) {
          const JD = new Map;
          for (const kD of DD) {
            const DD = JD.get(kD.group);
            DD ? DD.push(kD) : JD.set(kD.group, [kD])
          }
          const FD = {
            vertices: DD.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [kD, sD] of JD) {
            const DD = new Map,
              JD = sD.map((JD => {
                const FD = zD(JD.record, JD.slot),
                  kD = [JD.gpu[0] - FD[0], JD.gpu[1] - FD[1], JD.gpu[2] - FD[2]],
                  sD = kD.map((DD => Math.round(64 * DD))).join(","),
                  UD = DD.get(sD);
                return UD ? UD.count++ : DD.set(sD, {
                  count: 1,
                  offset: kD
                }), FD
              }));
            let UD = [0, 0, 0],
              xD = 0;
            for (const FD of DD.values()) FD.count > xD && (xD = FD.count, UD = FD.offset);
            FD.translations.set(kD, UD), sD.forEach(((DD, kD) => {
              var sD;
              const xD = [JD[kD][0] + UD[0], JD[kD][1] + UD[1], JD[kD][2] + UD[2]];
              if (xD.every(((JD, FD) => {
                  return kD = DD.gpu[FD], sD = JD, Math.abs(kD - sD) <= Math.max(.001, 1e-6 * Math.abs(sD));
                  var kD, sD
                }))) return;
              FD.mismatches++, FD.byDirection[dD(DD.record[2])]++, FD.byDiagonal[uD(DD.record[2])]++;
              const pD = jD(DD.record);
              FD.byBand[pD] = (null !== (sD = FD.byBand[pD]) && void 0 !== sD ? sD : 0) + 1, FD.first.length < tD && FD.first.push({
                ...DD,
                expected: xD
              })
            }))
          }
          return FD
        }(DD.vertices),
        FD = JD.byDirection.map(((DD, JD) => DD ? `${xD[JD]} ${DD}` : "")).filter(Boolean).join(" "),
        kD = Object.entries(JD.byBand).map((DD => {
          let [JD, FD] = DD;
          return `${JD}: ${FD}`
        })).join(" ");
      if (LD(`decode probe (${DD.reason}): ${JD.mismatches}/${JD.vertices} vertices differ from the CPU decode over ${DD.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (JD.mismatches ? ` by direction [${FD}] diagonal [0: ${JD.byDiagonal[0]} 1: ${JD.byDiagonal[1]}] extent [${kD}]` : "")), DD.fed.records > 0 || DD.fed.failed > 0) {
        LD(`decode probe input: ${DD.fed.differing}/${DD.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (DD.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (DD.fed.failed ? `; the feed failed on ${DD.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const JD of DD.fed.first) LD(`  ${JD}`)
      }
      for (const sD of JD.first) {
        const [DD, JD, FD] = sD.record;
        LD(`  mismatch part ${sD.group} r0 ${DD.toString(16)} r1 ${JD.toString(16)} r2 ${FD.toString(16)} slot ${sD.slot} (${xD[dD(FD)]}): expected ${sD.expected.map(ND).join(",")} gpu ${sD.gpu.map(ND).join(",")}`)
      }
      SD(`decode probe translations: ${[...JD.translations].map((DD=>{let[JD,FD]=DD;return`${JD}: ${FD.map(ND).join(",")}`})).join("; ")}`)
    }

    function MD(DD) {
      return DD.toString(16)
    }

    function ND(DD) {
      return Number.isInteger(DD) ? String(DD) : DD.toFixed(3)
    }

    function aD(DD) {
      return null !== hD.K.pendingCheck ? Promise.resolve() : new Promise((JD => {
        let FD = !1;
        const kD = {
          reason: DD,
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
        hD.K.pendingCheck = kD;
        const sD = () => {
            hD.K.pendingCheck = null;
            try {
              ! function(DD) {
                LD(`draw ranges (${DD.reason}): ${DD.terrainDraws} terrain draws in the frame, the first ${DD.draws.length} here`);
                for (const JD of DD.draws) {
                  const DD = JD.xt.slice(0, 8).map((DD => {
                      let [JD, FD] = DD;
                      return `${JD}+${FD}`
                    })).join(" "),
                    FD = JD.xt.length > 8 ? ` (+${JD.xt.length-8} ranges)` : "";
                  LD(`  ${(0,hD.W)(JD.program)} ${JD.program.terrain} ${JD.call} ${DD}${FD} x${JD.instances}${JD.group>=0?` part ${JD.group} chunk ${JD.chunk}`:""} | ${JD.attributes.join(" | ")}`)
                }
              }(kD), YD(kD);
              kD.draws.some((DD => "undefined" !== typeof WebGL2RenderingContext && DD.gl instanceof WebGL2RenderingContext)) || 0 === kD.draws.length ? function(DD) {
                const JD = [],
                  FD = new Map;
                for (const kD of DD)
                  if ("undefined" !== typeof WebGL2RenderingContext && kD.gl instanceof WebGL2RenderingContext)
                    for (const DD of kD.pages) FD.set("buf" === DD.kind ? DD.buffer : DD.texture, {
                      page: DD,
                      gl: kD.gl
                    });
                for (const [kD, {
                    page: sD,
                    gl: UD
                  }] of FD) {
                  const DD = hD.X.get(kD);
                  if (!DD) {
                    JD.push(`${sD.kind}#${(0,hD.O)(kD)}: no CPU copy (${hD.K.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === sD.kind) {
                    JD.push(ED(`buf#${DD.id}`, DD, VD(UD, sD.buffer, 0, DD.bytes.length)));
                    continue
                  }
                  const FD = KD(UD, sD.texture, DD.width, 0, DD.width * DD.height),
                    xD = 16 === DD.texelBytes ? new Uint8Array(FD.buffer) : new Uint8Array(new Uint16Array(FD).buffer);
                  JD.push(ED(`tex#${DD.id} (${16===DD.texelBytes?"records":"light"})`, DD, xD))
                }
                for (const kD of JD) LD(`page readback ${kD}`)
              }(kD.draws) : LD("page readback: none on WebGL1 (no buffer readback)")
            } catch (DD) {
              LD(`check failed: ${String(DD)}`)
            }
            JD()
          },
          UD = () => {
            if (kD.draws.length > 0 && !FD) return FD = !0, void setTimeout(sD, 0);
            FD || requestAnimationFrame(UD)
          };
        requestAnimationFrame(UD), setTimeout((() => {
          FD || (FD = !0, sD())
        }), 5e3)
      }))
    }
    var RD = FD(7345);
    let HD = !1;
    const oD = new WeakMap,
      gD = new WeakMap,
      vD = new WeakMap,
      PD = {
        gl: 0,
        lost: 0
      };
    let lD = {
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
      OD = {
        buffer: 0,
        texture: 0
      },
      QD = 0;

    function XD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (DD instanceof ArrayBuffer) return new Uint8Array(DD, JD, FD || void 0);
      if (!ArrayBuffer.isView(DD)) return null;
      const kD = "BYTES_PER_ELEMENT" in DD ? DD.BYTES_PER_ELEMENT : 1,
        sD = DD.byteOffset + JD * kD,
        UD = FD ? FD * kD : DD.byteLength - JD * kD;
      return new Uint8Array(DD.buffer, sD, Math.max(0, UD))
    }

    function wD(DD, JD) {
      const FD = function(DD) {
        switch (DD) {
          case hD.j.ARRAY_BUFFER:
            return hD.j.ARRAY_BUFFER_BINDING;
          case hD.j.ELEMENT_ARRAY_BUFFER:
            return hD.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case hD.j.COPY_READ_BUFFER:
            return hD.j.COPY_READ_BUFFER_BINDING;
          case hD.j.COPY_WRITE_BUFFER:
            return hD.j.COPY_WRITE_BUFFER_BINDING;
          case hD.j.UNIFORM_BUFFER:
            return hD.j.UNIFORM_BUFFER_BINDING;
          case hD.j.PIXEL_UNPACK_BUFFER:
            return hD.j.PIXEL_UNPACK_BUFFER_BINDING;
          case hD.j.TRANSFORM_FEEDBACK_BUFFER:
            return hD.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(JD);
      return FD ? DD.getParameter(FD) : null
    }

    function WD(DD) {
      const JD = hD.X.get(DD);
      JD && (hD.K.shadowBytes -= JD.bytes.length, hD.X.delete(DD))
    }

    function AD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      WD(DD), hD.K.shadowBytes + JD > hD.G ? hD.K.uncopied++ : (hD.K.shadowBytes += JD, hD.X.set(DD, {
        id: (0, hD.O)(DD),
        bytes: new Uint8Array(JD),
        width: FD,
        height: kD,
        texelBytes: sD,
        missed: 0
      }))
    }

    function DJ(DD, JD) {
      for (const FD of ["deleteBuffer", "deleteTexture"])(0, RD.l)(DD, FD, (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return FD[0] && WD(FD[0]), (0, RD.h)(DD, this, FD)
      }));
      (0, RD.l)(DD, "shaderSource", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return FD[0] && "string" === typeof FD[1] && oD.set(FD[0], FD[1]), (0, RD.h)(DD, this, FD)
      })), (0, RD.l)(DD, "attachShader", (DD => function() {
        for (var JD, FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        const UD = kD[0],
          xD = null !== (JD = gD.get(UD)) && void 0 !== JD ? JD : [];
        return xD.push(kD[1]), gD.set(UD, xD), (0, RD.h)(DD, this, kD)
      })), (0, RD.l)(DD, "linkProgram", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = (0, RD.h)(DD, this, FD);
        return hD.K.inProbe || function(DD, JD) {
          var FD, kD, sD;
          "undefined" !== typeof HTMLCanvasElement && DD.canvas instanceof HTMLCanvasElement && function(DD) {
            if (xJ.has(DD)) return;
            xJ.add(DD);
            for (const JD of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) DD.addEventListener(JD, (DD => {
              PD.lost < RD.e && (PD.lost++, LD(`${JD}${"statusMessage"in DD?`: ${String(DD.statusMessage)}`:""}`))
            }))
          }(DD.canvas);
          hD.K.context ??= DD;
          const UD = null !== (FD = gD.get(JD)) && void 0 !== FD ? FD : [];
          let xD = "",
            dD = "";
          for (const zD of UD) {
            var uD;
            const DD = null !== (uD = oD.get(zD)) && void 0 !== uD ? uD : "";
            /\bgl_Position\b/.test(DD) ? xD = DD : dD = DD
          }
          const pD = {
            id: (0, hD.O)(JD),
            name: null !== (kD = null === (sD = hD.z.exec(xD)) || void 0 === sD ? void 0 : sD[1]) && void 0 !== kD ? kD : null,
            gl: DD,
            vertex: xD,
            fragment: dD,
            terrain: FJ(xD),
            checked: !1,
            firstDraw: !1
          };
          if (vD.set(JD, pD), hD.R.push([JD, pD]), null !== pD.terrain) {
            const JD = UD.map((JD => {
              var FD;
              return null !== (FD = DD.getShaderInfoLog(JD)) && void 0 !== FD ? FD : ""
            })).filter((DD => "" !== DD.trim()));
            JD.length > 0 && SD(`program ${(0,hD.W)(pD)} (${pD.terrain}) shader logs:\n${fD(JD.join("\n"))}`)
          }
        }(this, FD[0]), sD
      })), (0, RD.l)(DD, "bufferData", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = (0, RD.h)(DD, this, FD);
        if (!hD.K.inProbe) {
          const DD = wD(this, FD[0]);
          if (DD) {
            var UD, xD, dD;
            const JD = "number" === typeof FD[1] ? null : XD(FD[1], null !== (UD = FD[3]) && void 0 !== UD ? UD : 0, null !== (xD = FD[4]) && void 0 !== xD ? xD : 0);
            var uD;
            if (AD(DD, "number" === typeof FD[1] ? FD[1] : null !== (dD = null === JD || void 0 === JD ? void 0 : JD.length) && void 0 !== dD ? dD : 0), JD) null === (uD = hD.X.get(DD)) || void 0 === uD || uD.bytes.set(JD)
          }
        }
        return sD
      })), (0, RD.l)(DD, "bufferSubData", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = (0, RD.h)(DD, this, FD);
        if (!hD.K.inProbe) {
          var UD, xD;
          const DD = wD(this, FD[0]),
            JD = DD ? hD.X.get(DD) : void 0,
            kD = XD(FD[2], null !== (UD = FD[3]) && void 0 !== UD ? UD : 0, null !== (xD = FD[4]) && void 0 !== xD ? xD : 0);
          if (JD && kD) {
            const DD = FD[1];
            JD.bytes.set(kD.subarray(0, Math.max(0, JD.bytes.length - DD)), DD), JJ("buffer", JD, DD, kD.length)
          }
        }
        return sD
      })), JD && ((0, RD.l)(DD, "copyBufferSubData", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = (0, RD.h)(DD, this, FD);
        if (!hD.K.inProbe) {
          const [DD, JD, kD, sD, UD] = FD, xD = wD(this, DD), dD = wD(this, JD), uD = xD ? hD.X.get(xD) : void 0, pD = dD ? hD.X.get(dD) : void 0;
          pD && (uD ? pD.bytes.set(uD.bytes.slice(kD, kD + UD), sD) : pD.missed++)
        }
        return sD
      })), (0, RD.l)(DD, "texStorage2D", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = (0, RD.h)(DD, this, FD),
          [, , UD, xD, dD] = FD;
        if (!hD.K.inProbe && (UD === hD.j.RGBA32UI || UD === hD.j.RGBA16UI)) {
          const DD = this.getParameter(hD.j.TEXTURE_BINDING_2D),
            JD = UD === hD.j.RGBA32UI ? 16 : 8;
          DD && (hD.I.set(DD, JD), AD(DD, xD * dD * JD, xD, dD, JD))
        }
        return sD
      })), (0, RD.l)(DD, "texSubImage2D", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = (0, RD.h)(DD, this, FD);
        return !hD.K.inProbe && FD.length >= 9 && FD[0] === hD.j.TEXTURE_2D && 0 === FD[1] && function(DD, JD) {
          var FD;
          const kD = DD.getParameter(hD.j.TEXTURE_BINDING_2D),
            sD = kD ? hD.X.get(kD) : void 0;
          if (!sD) return;
          const [, , UD, xD, dD, uD] = JD;
          let pD = XD(JD[8], null !== (FD = JD[9]) && void 0 !== FD ? FD : 0);
          if (null === pD && "number" === typeof JD[8]) {
            const FD = wD(DD, hD.j.PIXEL_UNPACK_BUFFER),
              kD = FD ? hD.X.get(FD) : void 0;
            pD = kD ? kD.bytes.subarray(JD[8]) : null
          }
          if (null === pD) return void sD.missed++;
          const zD = DD.getParameter(hD.j.UNPACK_ROW_LENGTH) || dD,
            jD = DD.getParameter(hD.j.UNPACK_SKIP_ROWS),
            tD = DD.getParameter(hD.j.UNPACK_SKIP_PIXELS),
            eD = sD.texelBytes;
          for (let yD = 0; yD < uD; yD++) {
            const DD = ((jD + yD) * zD + tD) * eD,
              JD = ((xD + yD) * sD.width + UD) * eD;
            sD.bytes.set(pD.subarray(DD, DD + dD * eD), JD)
          }
          JJ("texture", sD, (xD * sD.width + UD) * eD, dD * uD * eD)
        }(this, FD), sD
      })), (0, RD.l)(DD, "copyTexSubImage2D", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = FD[0] === hD.j.TEXTURE_2D ? this.getParameter(hD.j.TEXTURE_BINDING_2D) : null,
          UD = sD ? hD.X.get(sD) : void 0;
        return UD && UD.missed++, (0, RD.h)(DD, this, FD)
      })));
      for (const FD of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, RD.l)(DD, FD, (DD => function() {
        for (var JD = arguments.length, kD = new Array(JD), sD = 0; sD < JD; sD++) kD[sD] = arguments[sD];
        const UD = (0, RD.h)(DD, this, kD);
        return hD.K.inProbe || sJ(this, FD, kD), UD
      }));
      (0, RD.l)(DD, "getExtension", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        const sD = (0, RD.h)(DD, this, FD);
        return sD && "object" === typeof sD && function(DD, JD, FD) {
          const kD = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(JD in kD) || FD.bloxdRenderDebug) return;
          FD.bloxdRenderDebug = !0;
          for (const sD of kD[JD]) {
            const JD = FD[sD];
            "function" === typeof JD && (FD[sD] = function() {
              for (var kD = arguments.length, UD = new Array(kD), xD = 0; xD < kD; xD++) UD[xD] = arguments[xD];
              const dD = (0, RD.h)(JD, FD, UD);
              return hD.K.inProbe || sJ(DD, sD, UD), dD
            })
          }
        }(this, FD[0], sD), sD
      }))
    }

    function JJ(DD, JD, FD, kD) {
      OD[DD] += kD, QD < 32 && JD.bytes.length >= 1 << 20 && (QD++, SD(`upload ${DD} #${JD.id} +${FD} ${kD} B`))
    }

    function FJ(DD) {
      if (!DD.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(DD) || /in uvec3 _p2vs_location0\b/.test(DD) ? "inst" : "tex"
    }

    function kJ(DD, JD, FD) {
      var kD;
      if (FD.checked) return;
      FD.checked = !0;
      const sD = DD.getProgramParameter(JD, hD.j.LINK_STATUS),
        UD = (null !== (kD = DD.getProgramInfoLog(JD)) && void 0 !== kD ? kD : "").trim();
      var xD;
      null === FD.terrain && sD || (LD(`program ${(0,hD.W)(FD)} ${null!==(xD=FD.terrain)&&void 0!==xD?xD:"other"} link ${sD?"ok":"FAILED"}${UD?`: ${fD(UD,300)}`:""}`), UD && SD(`program ${(0,hD.W)(FD)} link log:\n${fD(UD)}`))
    }

    function sJ(DD, JD, FD) {
      var kD;
      const sD = DD.getParameter(hD.j.CURRENT_PROGRAM),
        UD = sD ? vD.get(sD) : void 0;
      if (!sD || !UD) return;
      const xD = null !== (kD = UD.terrain) && void 0 !== kD ? kD : "other",
        {
          xt: dD,
          instances: uD
        } = function(DD, JD) {
          switch (DD) {
            case "drawArrays":
              return {
                xt: [
                  [JD[1], JD[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                xt: [
                  [JD[1], JD[2]]
                ], instances: JD[3]
              };
            case "drawElements":
              return {
                xt: [
                  [0, JD[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                xt: [
                  [0, JD[1]]
                ], instances: JD[4]
              };
            case "multiDrawArraysWEBGL": {
              const DD = JD[1],
                FD = JD[3],
                kD = JD[2],
                sD = JD[4],
                UD = [];
              for (let xD = 0; xD < JD[5]; xD++) UD.push([DD[kD + xD], FD[sD + xD]]);
              return {
                xt: UD,
                instances: 1
              }
            }
            default:
              return {
                xt: [], instances: 0
              }
          }
        }(JD, FD),
        pD = "inst" === UD.terrain ? uD : dD.reduce(((DD, JD) => {
          let [, FD] = JD;
          return DD + FD
        }), 0) / 6;
      if (lD[xD].draws++, lD[xD].faces += pD, null === UD.terrain) return;
      if (hD.K.context = DD, !UD.firstDraw) {
        UD.firstDraw = !0, kJ(DD, sD, UD), UJ || (UJ = !0, LD(function(DD) {
          var JD;
          const FD = DD.getParameter(hD.j.DEPTH_FUNC),
            kD = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let sD = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in DD && DD.getParameter(hD.j.DRAW_FRAMEBUFFER_BINDING)) {
            const JD = DD;
            sD = JD.getFramebufferAttachmentParameter(hD.j.DRAW_FRAMEBUFFER, hD.j.DEPTH_ATTACHMENT, hD.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(JD.getFramebufferAttachmentParameter(hD.j.DRAW_FRAMEBUFFER,hD.j.DEPTH_ATTACHMENT,hD.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(JD.getFramebufferAttachmentParameter(hD.j.DRAW_FRAMEBUFFER,hD.j.DEPTH_ATTACHMENT,hD.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const UD = DD.getParameter(hD.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(JD=kD[FD])&&void 0!==JD?JD:`0x${FD.toString(16)}`} clear ${UD}${516===FD||518===FD?" (reverse-Z)":""}, samples ${String(DD.getParameter(hD.j.SAMPLES))}, ${sD}`
        }(DD)));
        const FD = DD.getError();
        FD !== hD.j.NO_ERROR && PD.gl < RD.e && (PD.gl++, LD(`GL error 0x${FD.toString(16)} after program ${(0,hD.W)(UD)}'s first terrain draw (${JD})`))
      }
      const zD = hD.K.pendingCheck;
      null !== zD && (zD.terrainDraws++, zD.draws.length < RD.g && nD(DD, sD, UD, JD, dD, uD))
    }
    let UJ = !1;
    const xJ = new WeakSet;
    var dJ = FD(6709),
      uJ = FD(7360);
    const pJ = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let zJ = !1;
    const jJ = new WeakSet,
      tJ = new WeakMap,
      eJ = new WeakMap,
      yJ = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let hJ = 0,
      rJ = !1,
      GJ = null,
      BJ = {
        draws: 0,
        faces: 0
      };

    function LJ(DD) {
      const JD = globalThis[DD];
      return null === JD || void 0 === JD ? void 0 : JD.prototype
    }

    function SJ(DD) {
      return DD && "function" === typeof DD[Symbol.iterator] ? [...DD].sort().join(" ") : ""
    }

    function fJ(DD, JD) {
      const FD = null !== DD && void 0 !== DD ? DD : {},
        kD = null !== JD && void 0 !== JD ? JD : Object.keys(Object.getPrototypeOf(FD)).concat(Object.keys(FD));
      return [...new Set(kD)].filter((DD => "number" === typeof FD[DD])).map((DD => `${DD} ${String(FD[DD])}`)).join(", ")
    }

    function nJ(DD, JD) {
      var FD;
      const kD = null !== (FD = JD.vertex) && void 0 !== FD ? FD : {};
      if (kD.module && jJ.has(kD.module)) {
        var sD;
        const FD = String(null !== (sD = kD.entryPoint) && void 0 !== sD ? sD : "");
        if (FD.startsWith("vs_packed") && tJ.set(DD, FD), !rJ) {
          var UD, xD, dD, uD, pD;
          rJ = !0;
          const DD = null !== (UD = JD.depthStencil) && void 0 !== UD ? UD : {},
            kD = null !== (xD = JD.multisample) && void 0 !== xD ? xD : {},
            sD = String(null !== (dD = DD.depthCompare) && void 0 !== dD ? dD : "");
          LD(`WebGPU terrain pipeline ${FD}: depth ${String(null!==(uD=DD.format)&&void 0!==uD?uD:"none")} ${sD}${sD.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(pD=kD.count)&&void 0!==pD?pD:1)}`)
        }
      }
    }

    function qJ(DD) {
      (0, RD.l)(DD, "setPipeline", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return eJ.set(this, FD[0]), (0, RD.h)(DD, this, FD)
      }));
      for (const JD of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, RD.l)(DD, JD, (DD => function() {
        const FD = eJ.get(this),
          kD = FD ? tJ.get(FD) : void 0;
        for (var sD = arguments.length, UD = new Array(sD), xD = 0; xD < sD; xD++) UD[xD] = arguments[xD];
        return void 0 !== kD && IJ(JD, kD, UD), (0, RD.h)(DD, this, UD)
      }))
    }

    function IJ(DD, JD, FD) {
      var kD;
      (BJ.draws++, "draw" === DD || "drawIndexed" === DD) && (BJ.faces += FD[0] * (null !== (kD = FD[1]) && void 0 !== kD ? kD : 1) / 6);
      if (null !== GJ && GJ.length < RD.g) {
        const kD = ("draw" === DD ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === DD ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((JD, kD) => {
          const sD = DD.endsWith("Indirect") ? FD[1] : FD[kD];
          return `${JD} ${String(null!==sD&&void 0!==sD?sD:"instances"===JD?1:0)}`
        }));
        GJ.push(`  ${JD} ${DD} ${kD.join(" ")}`)
      }
    }

    function cJ() {
      if (zJ || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      zJ = !0, (0, RD.l)(LJ("GPU"), "requestAdapter", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return (0, RD.h)(DD, this, FD).then((DD => {
          var JD;
          DD ? function(DD) {
            var JD;
            const FD = null !== (JD = DD.info) && void 0 !== JD ? JD : {};
            LD(`WebGPU adapter ${["vendor","architecture","device","description"].map((DD=>{var JD;return`${DD} "${String(null!==(JD=FD[DD])&&void 0!==JD?JD:"")}"`})).join(" ")}${DD.isFallbackAdapter?" (fallback)":""}`), LD(`WebGPU adapter features ${SJ(DD.features)}`), LD(`WebGPU adapter limits ${fJ(DD.limits,pJ)}`), SD(`WebGPU adapter all limits ${fJ(DD.limits,null)}`)
          }(DD) : LD(`WebGPU requestAdapter(${JSON.stringify(null!==(JD=FD[0])&&void 0!==JD?JD:{})}) gave none`);
          return DD
        }))
      })), (0, RD.l)(LJ("GPUAdapter"), "requestDevice", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return (0, RD.h)(DD, this, FD).then((DD => (function(DD) {
          LD(`WebGPU device features ${SJ(DD.features)}`), LD(`WebGPU device limits ${fJ(DD.limits,pJ)}`), DD.addEventListener("uncapturederror", (DD => {
            if (yJ.uncaptured < RD.e) {
              var JD, FD, kD;
              yJ.uncaptured++;
              const sD = DD.error;
              LD(`WebGPU uncaptured ${null!==(JD=null===sD||void 0===sD||null===(FD=sD.constructor)||void 0===FD?void 0:FD.name)&&void 0!==JD?JD:"error"}: ${fD(String(null!==(kD=null===sD||void 0===sD?void 0:sD.message)&&void 0!==kD?kD:""),600)}`)
            }
          }));
          const JD = DD.lost;
          null === JD || void 0 === JD || JD.then((DD => {
            var JD;
            LD(`WebGPU device lost (${String(DD.reason)}): ${fD(String(null!==(JD=DD.message)&&void 0!==JD?JD:""),600)}`)
          }))
        }(DD), DD)), (DD => {
          throw LD(`WebGPU requestDevice failed: ${String(DD)}`), DD
        }))
      }));
      const DD = LJ("GPUDevice");
      (0, RD.l)(DD, "createShaderModule", (DD => function() {
        for (var JD, FD, kD = arguments.length, sD = new Array(kD), UD = 0; UD < kD; UD++) sD[UD] = arguments[UD];
        const xD = (0, RD.h)(DD, this, sD);
        return function(DD, JD) {
          const FD = JD.includes("decodeQuad");
          FD && jJ.add(DD);
          const kD = DD.getCompilationInfo;
          null === kD || void 0 === kD || kD.call(DD).then((DD => {
            if (0 === DD.messages.length && !FD) return;
            const JD = {};
            for (const FD of DD.messages) {
              var kD;
              JD[String(FD.type)] = (null !== (kD = JD[String(FD.type)]) && void 0 !== kD ? kD : 0) + 1
            }
            const sD = DD.messages.map((DD => `${String(DD.type)} ${String(DD.lineNum)}:${String(DD.linePos)} ${String(DD.message)}`)).join("\n");
            yJ.compile < RD.e && (yJ.compile++, LD(`WebGPU ${FD?"terrain ":""}shader module compiled: ${JSON.stringify(JD)}${sD?` first: ${fD(sD.split("\n")[0],300)}`:""}`)), sD && SD(`WebGPU shader module messages:\n${fD(sD)}`)
          }))
        }(xD, String(null !== (JD = (null !== (FD = sD[0]) && void 0 !== FD ? FD : {}).code) && void 0 !== JD ? JD : "")), xD
      })), (0, RD.l)(DD, "createRenderPipeline", (DD => function() {
        for (var JD, FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        const UD = (0, RD.h)(DD, this, kD);
        return nJ(UD, null !== (JD = kD[0]) && void 0 !== JD ? JD : {}), UD
      })), (0, RD.l)(DD, "createRenderPipelineAsync", (DD => function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return (0, RD.h)(DD, this, FD).then((DD => {
          var JD;
          return nJ(DD, null !== (JD = FD[0]) && void 0 !== JD ? JD : {}), DD
        }), (DD => {
          var JD;
          throw function(DD, JD) {
            var FD, kD, sD;
            if (yJ.rejected >= RD.e) return;
            yJ.rejected++;
            const {
              reason: UD,
              message: xD
            } = null !== JD && void 0 !== JD ? JD : {}, dD = String(null !== (FD = (null !== (kD = DD.vertex) && void 0 !== kD ? kD : {}).entryPoint) && void 0 !== FD ? FD : "");
            LD(`WebGPU pipeline "${String(null!==(sD=DD.label)&&void 0!==sD?sD:"")}" ${dD} rejected (${String(null!==UD&&void 0!==UD?UD:"no reason")}): ${fD(String(null!==xD&&void 0!==xD?xD:JD),600)}`)
          }(null !== (JD = FD[0]) && void 0 !== JD ? JD : {}, DD), DD
        }))
      })), (0, RD.l)(LJ("GPUCanvasContext"), "configure", (DD => function() {
        for (var JD, FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
        const UD = null !== (JD = kD[0]) && void 0 !== JD ? JD : {};
        var xD, dD;
        hJ++ < 3 && LD(`WebGPU canvas ${String(UD.format)} ${String(null!==(xD=UD.colorSpace)&&void 0!==xD?xD:"srgb")} alpha ${String(null!==(dD=UD.alphaMode)&&void 0!==dD?dD:"opaque")}`);
        return (0, RD.h)(DD, this, kD)
      })), qJ(LJ("GPURenderPassEncoder")), qJ(LJ("GPURenderBundleEncoder"))
    }
    const CJ = 1e4,
      ZJ = 6e4,
      VJ = 5e3,
      bJ = 3e3,
      TJ = 100;
    let iJ = null,
      mJ = !1,
      KJ = {
        ...dJ.d
      },
      EJ = !1,
      YJ = null,
      MJ = 0,
      NJ = () => {};
    const aJ = new Promise((DD => {
      NJ = DD
    }));

    function RJ() {
      var DD;
      mJ || (mJ = !0, KJ = Object.assign(window.bloxdRenderDebug ??= {
        ...dJ.d
      }, {
        faceCull: "0" === (0, UD.j)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (DD = (0, UD.j)("adrenoProbe")) && void 0 !== DD ? DD : ""
      }), LD("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), HD || "undefined" === typeof window || (HD = !0, "undefined" !== typeof WebGL2RenderingContext && DJ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && DJ(WebGLRenderingContext.prototype, !1)), cJ(), (0, UD.b)("renderProbe", (() => {
        lJ("console")
      })), vJ(), setInterval(QJ, VJ))
    }

    function HJ(DD) {
      var JD, FD;
      RJ(), iJ = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.backend) && void 0 !== JD ? JD : null;
      const kD = `, renderer param ${null!==(FD=(0,UD.j)("renderer"))&&void 0!==FD?FD:"none"}, faceCull ${"0"===KJ.faceCull?"off (whole parts)":"on"}, adrenoProbe ${KJ.adrenoProbe||"none"}`;
      LD(`${(0,uJ.e)(DD)}${null===DD?"":kD}`)
    }

    function oJ() {
      const DD = performance.now(),
        JD = gJ(aJ, CJ, ZJ).then((JD => lJ(`${Math.round((performance.now()-DD)/1e3)} s after playable${JD?"":", no terrain drawn yet"}`)));
      (0, sD.e)(LD, (async () => {
        await JD, await YJ
      }))
    }
    async function gJ(DD, JD, FD) {
      const sD = (0, kD.c)(FD).then((() => !1));
      return await (0, kD.c)(JD), Promise.race([DD.then((() => !0)), sD])
    }

    function vJ() {
      requestAnimationFrame((() => {
        MJ++, vJ()
      }))
    }

    function PJ() {
      var DD, JD, FD;
      if (EJ) return;
      (EJ = !0, LD(`renderer caps ${null!==(DD=KJ.caps)&&void 0!==DD?DD:"(not noted)"}; terrain fetch ${null!==(JD=KJ.fetch)&&void 0!==JD?JD:"(not noted)"}`), KJ.adrenoProbe) && LD(`adrenoProbe ${KJ.adrenoProbe} asked; in force (storage fetch only): ${null!==(FD=KJ.probe)&&void 0!==FD?FD:"(not noted)"}`);
      const kD = hD.K.context;
      if (kD) {
        for (const DD of function(DD) {
            var JD;
            const FD = [],
              kD = DD.getExtension("WEBGL_debug_renderer_info"),
              sD = kD ? DD.getParameter(kD.UNMASKED_VENDOR_WEBGL) : "(masked)",
              UD = kD ? DD.getParameter(kD.UNMASKED_RENDERER_WEBGL) : "(masked)";
            FD.push(`GL ${String(DD.getParameter(DD.VERSION))} | ${String(DD.getParameter(DD.SHADING_LANGUAGE_VERSION))} | ${String(DD.getParameter(DD.VENDOR))} / ${String(DD.getParameter(DD.RENDERER))}`), FD.push(`GL unmasked ${sD} / ${UD}`);
            const xD = [
              ["MAX_TEXTURE_SIZE", DD.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", DD.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", DD.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", DD.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", DD.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", DD.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", DD.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in DD && xD.push(["MAX_UNIFORM_BLOCK_SIZE", DD.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", DD.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", DD.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", DD.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), FD.push(`GL limits ${xD.map((JD=>{let[FD,kD]=JD;return`${FD} ${String(DD.getParameter(kD))}`})).join(", ")}`);
            const dD = (JD, FD) => {
              const kD = DD.getShaderPrecisionFormat(JD, DD.HIGH_FLOAT),
                sD = DD.getShaderPrecisionFormat(JD, DD.HIGH_INT);
              return `${FD} highp float ${kD?`${kD.rangeMin}/${kD.rangeMax}/${kD.precision}`:"?"} int ${sD?`${sD.rangeMin}/${sD.rangeMax}/${sD.precision}`:"?"}`
            };
            FD.push(`GL precision ${dD(DD.VERTEX_SHADER,"VS")}, ${dD(DD.FRAGMENT_SHADER,"FS")}`);
            const uD = DD.getContextAttributes();
            return FD.push(`GL context ${JSON.stringify(uD)} drawingBuffer ${DD.drawingBufferWidth}x${DD.drawingBufferHeight}${"drawingBufferFormat"in DD?` format 0x${Number(DD.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in DD?` ${String(DD.drawingBufferColorSpace)}`:""}`), FD.push(`GL extensions ${(null!==(JD=DD.getSupportedExtensions())&&void 0!==JD?JD:[]).join(" ")}`), FD
          }(kD)) LD(DD);
        ! function() {
          if (!hD.K.context) return;
          let DD = 0,
            JD = 0;
          for (const [FD, kD] of hD.R) !kD.gl.isContextLost() && kD.gl.isProgram(FD) && (JD++, kJ(kD.gl, FD, kD), null !== kD.terrain && DD++);
          LD(`programs: ${JD} live of ${hD.R.length} linked, ${DD} packed terrain; CPU page copies ${Math.round(hD.K.shadowBytes/1048576)} MiB (${hD.K.uncopied} over budget)`)
        }()
      }
    }

    function lJ(DD) {
      return YJ ??= async function(DD) {
        PJ(), "webgpu" === iJ ? (OJ(), "1" === KJ.slotCheck && LD("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), KJ.slotCheck = "1", await
          function(DD) {
            if (null !== GJ) return Promise.resolve();
            const JD = [];
            return GJ = JD, new Promise((FD => {
              setTimeout((() => {
                GJ = null, LD(`WebGPU draw ranges (${DD}): ${JD.length} terrain draws recorded in a second (first ${RD.g}; bundles replay without new ones)`);
                for (const DD of JD) LD(DD);
                FD()
              }), 1e3)
            }))
          }(DD), await async function() {
            if (await (0, dJ.h)(KJ, "slotCheck", ["1"], bJ, TJ), "1" === KJ.slotCheck) return void LD(`slot check: no answer in ${bJ} ms (only the storage fetch has one; a later answer logs on its own)`);
            OJ()
          }()) : await aD(DD);
        LD(`check (${DD}) done: bloxdDebug.save() downloads it all`)
      }(DD).catch((JD => {
        LD(`check (${DD}) failed: ${String(JD)}`)
      })).finally((() => {
        YJ = null
      })), YJ
    }

    function OJ() {
      void 0 !== KJ.slotCheck && "1" !== KJ.slotCheck && (LD(KJ.slotCheck), delete KJ.slotCheck)
    }

    function QJ() {
      const DD = DD => MJ ? (DD / MJ).toFixed(1) : "0",
        JD = function() {
          const DD = BJ;
          return BJ = {
            draws: 0,
            faces: 0
          }, DD
        }(),
        FD = function() {
          const DD = lD;
          return lD = {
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
          }, DD
        }(),
        kD = function() {
          const DD = OD;
          return OD = {
            buffer: 0,
            texture: 0
          }, DD
        }();
      OJ(), ("webgpu" === iJ ? JD.draws : FD.inst.draws + FD.tex.draws) > 0 && NJ();
      const sD = "webgpu" === iJ ? [`terrain ${DD(JD.draws)} draws ${DD(JD.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((DD => FD[DD].draws > 0)).map((JD => `${JD} ${DD(FD[JD].draws)} draws ${DD(FD[JD].faces)} faces a frame`));
      LD(`${MJ} frames: ${sD.join(", ")||"no draws"}; uploaded ${Math.round(kD.buffer/1024)} KiB to buffers, ${Math.round(kD.texture/1024)} KiB to data textures`), MJ = 0
    }
  },
  7338: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => xD,
      G: () => yD,
      I: () => SD,
      K: () => fD,
      O: () => ID,
      R: () => BD,
      S: () => UD,
      W: () => GD,
      X: () => LD,
      b: () => uD,
      c: () => pD,
      f: () => zD,
      j: () => kD,
      k: () => hD,
      n: () => dD,
      q: () => jD,
      s: () => tD,
      u: () => sD,
      v: () => eD,
      z: () => rD
    });
    const kD = {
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
      sD = "_vs2fs_location0";

    function UD(DD) {
      return DD.replace(`\nvec3 ${sD} = vec3(0);\n`, `\nout vec3 ${sD};\n`)
    }
    const xD = 0,
      dD = 4,
      uD = 6,
      pD = [0, 1, 2, 0, 2, 3],
      zD = 2048,
      jD = 4,
      tD = 256,
      eD = 64,
      yD = 268435456,
      hD = 65536,
      rD = /^#version [^\n]*\/\/ program (\S+)$/m;

    function GD(DD) {
      return null === DD.name ? `#${DD.id}` : `#${DD.id} ${DD.name}`
    }
    const BD = [],
      LD = new WeakMap,
      SD = new WeakMap,
      fD = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let nD = 1;
    const qD = new WeakMap;

    function ID(DD) {
      if (null === DD) return 0;
      let JD = qD.get(DD);
      return void 0 === JD && (JD = nD++, qD.set(DD, JD)), JD
    }
  },
  7345: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      g: () => UD,
      h: () => xD,
      l: () => dD
    });
    var kD = FD(7353);
    const sD = 20,
      UD = 24,
      xD = Reflect.apply;

    function dD(DD, JD, FD) {
      if (!DD) return;
      const sD = DD[JD];
      if ("function" === typeof sD) {
        const UD = FD(sD);
        DD[JD] = UD, (0, kD.l)(UD, sD)
      }
    }
  },
  7360: (DD, JD, FD) => {
    function kD(DD) {
      if (null === DD) return "backend: none picked (no renderer build)";
      const JD = DD.adapter ? `${DD.adapter.vendor}/${DD.adapter.architecture}` : "none";
      return `backend ${DD.backend}: reason ${DD.reason}, source ${DD.source}, adapter ${JD}`
    }
    FD.d(JD, {
      e: () => kD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);