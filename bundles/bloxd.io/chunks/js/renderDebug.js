export const id = 63;
export const ids = [63];
export const modules = {
  6676: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP
    });
    var AP = RP(16),
      fP = RP(23),
      sP = RP(1548),
      SP = RP(4492);
    const GP = 3e4,
      lP = 1e3;

    function wP() {
      return "visible" === document.visibilityState && "inGame" === AP.e.get("gameState") && (0, sP.r)()
    }

    function IP(PP, JP) {
      (0, SP.k)() || function(PP, JP, RP) {
        let AP = 0;
        const fP = setInterval((() => {
          JP() && (AP += lP, AP >= PP && (clearInterval(fP), RP()))
        }), lP)
      }(GP, wP, (() => {
        JP().then((() => {
          PP(`saved for the player after ${GP/1e3} s of play`), (0, SP.z)(), fP.m.lg("chat", {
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
  6671: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      installRenderDebug: () => eJ,
      renderDebugPlayable: () => KJ,
      startRenderDebug: () => dJ,
      waitForDraw: () => BJ
    });
    var AP = RP(2279),
      fP = RP(6676),
      sP = RP(4492);
    const SP = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function GP(PP) {
      return 7 & PP
    }

    function lP(PP) {
      return PP >>> 11 & 1
    }

    function wP(PP) {
      return [1 + (PP >>> 18 & 63), 1 + (PP >>> 24 & 63)]
    }

    function IP(PP, JP) {
      const [RP, , AP] = PP, fP = GP(AP), sP = function(PP, JP, RP) {
        return JP + (1 === (22 >>> PP & 1) ? 4 - RP : RP) & 3
      }(fP, lP(AP), JP), SP = fP >>> 1, [IP, gP] = wP(RP), jP = 1 === sP || 2 === sP ? IP : 0, vP = sP >= 2 ? gP : 0, yP = [63 & RP, RP >>> 6 & 63, RP >>> 12 & 63];
      return yP[2 === SP ? 0 : 2] += jP, yP[1 === SP ? 0 : 1] += vP, yP[1] += function(PP, JP, RP) {
        if (PP >>> 21 & 1) return 0;
        const AP = JP >>> 1 !== 1;
        return (AP ? RP >= 2 : 2 === JP) ? -(PP >>> 12 & 15) / 16 : AP ? (PP >>> 24 & 15) / 16 : 0
      }(AP, fP, sP), yP
    }

    function gP(PP) {
      const JP = Math.max(...wP(PP[0]));
      return 1 === JP ? "1" : JP <= 4 ? "2-4" : JP <= 16 ? "5-16" : "17-64"
    }
    const jP = 16;

    function vP(PP) {
      let JP = 2166136261;
      for (let RP = 0; RP < PP.length; RP++) JP = Math.imul(JP ^ PP[RP], 16777619);
      return JP >>> 0
    }

    function yP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const AP = Math.max(0, JP - RP),
        fP = Math.min(PP.length, JP + RP),
        sP = [];
      for (let SP = AP; SP < fP; SP++) {
        const RP = PP[SP].toString(16).padStart(2, "0");
        sP.push(SP === JP ? `[${RP}]` : RP)
      }
      return sP.join(" ")
    }
    var zP = RP(6679);
    class pP {
      constructor(PP, JP) {
        this.print = PP, this.now = JP, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.jg = [], this.dropped = 0
      }
      line(PP) {
        const JP = this.now();
        if (JP - this.second >= 1e3 && (this.second = JP, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(PP);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${PP} (the last line here: the rest go to bloxdDebug.save())` : PP)
      }
      keep(PP) {
        this.sections++, this.store(PP)
      }
      store(PP) {
        this.jg.push(`${new Date(Date.now()).toISOString()} ${PP}`), this.jg.length > 2e4 && (this.jg.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.jg].join("\n")
      }
    }
    let xP = null;

    function LP() {
      if (null === xP) {
        const PP = new pP((PP => {
          (0, sP.e)("render", PP)
        }), (() => performance.now()));
        (0, sP.d)("render", (() => PP.dump())), xP = PP
      }
      return xP
    }

    function HP(PP) {
      LP().line(PP)
    }

    function ZP(PP) {
      LP().keep(PP)
    }

    function nP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return PP.length <= JP ? PP : `${PP.slice(0,JP)}... (${PP.length-JP} more characters)`
    }

    function DP(PP, JP, RP, AP, fP, sP) {
      const SP = zP.H.pendingCheck;
      if (null === SP) return;
      const GP = "undefined" !== typeof WebGL2RenderingContext && PP instanceof WebGL2RenderingContext,
        lP = {
          gl: PP,
          program: RP,
          call: AP,
          Dp: fP,
          instances: sP,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (SP.draws.push(lP), GP) try {
        const AP = function(PP) {
          const JP = [],
            RP = new Map,
            AP = Math.min(16, PP.getParameter(zP.i.MAX_VERTEX_ATTRIBS));
          for (let fP = 0; fP < AP; fP++) {
            if (!PP.getVertexAttrib(fP, zP.i.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const AP = PP.getVertexAttrib(fP, zP.i.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              sP = PP.getVertexAttribOffset(fP, zP.i.VERTEX_ATTRIB_ARRAY_POINTER),
              SP = PP.getVertexAttrib(fP, zP.i.VERTEX_ATTRIB_ARRAY_STRIDE),
              GP = PP.getVertexAttrib(fP, zP.i.VERTEX_ATTRIB_ARRAY_SIZE),
              lP = PP.getVertexAttrib(fP, zP.i.VERTEX_ATTRIB_ARRAY_TYPE),
              wP = "VERTEX_ATTRIB_ARRAY_INTEGER" in PP && PP.getVertexAttrib(fP, zP.i.VERTEX_ATTRIB_ARRAY_INTEGER),
              IP = "VERTEX_ATTRIB_ARRAY_DIVISOR" in PP ? PP.getVertexAttrib(fP, zP.i.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            RP.set(fP, {
              buffer: AP,
              offset: sP,
              stride: SP
            }), JP.push(`@${fP} buf#${(0,zP.L)(AP)} +${sP} stride ${SP} ${GP}x0x${lP.toString(16)}${wP?" int":""} div ${IP}`)
          }
          return {
            lines: JP,
            byLocation: RP
          }
        }(PP);
        if (lP.attributes = AP.lines, "inst" === RP.terrain) {
          const {
            group: fP,
            chunk: GP
          } = function(PP, JP, RP) {
            const AP = JP.get(zP.c),
              fP = PP.getVertexAttrib(zP.c, zP.i.CURRENT_VERTEX_ATTRIB),
              sP = AP ? `+${AP.offset}` : fP ? Array.from(fP).slice(0, 3).join(",") : "?";
            let SP = RP.groups.get(sP);
            return void 0 === SP && (SP = RP.groups.size, RP.groups.set(sP, SP)), {
              group: SP,
              chunk: sP
            }
          }(PP, AP.byLocation, SP);
          lP.group = fP, lP.chunk = GP;
          for (const PP of [zP.B, zP.o]) {
            var wP;
            const JP = null === (wP = AP.byLocation.get(PP)) || void 0 === wP ? void 0 : wP.buffer;
            JP && lP.pages.push({
              kind: "buf",
              buffer: JP
            })
          }! function(PP, JP, RP, AP, fP, sP, SP) {
            const GP = AP.get(zP.B),
              lP = SP.parts.get(sP);
            if (void 0 === lP && SP.parts.size >= zP.p) return;
            const wP = Math.min(fP, zP.v, zP.r - (null !== lP && void 0 !== lP ? lP : 0));
            if (null === GP || void 0 === GP || !GP.buffer || wP <= 0) return;
            const IP = TP(PP, JP, RP);
            if (!IP) return;
            const gP = GP.stride || 12,
              jP = WP(PP, GP.buffer, GP.offset, (wP - 1) * gP + 12),
              vP = new DataView(jP.buffer),
              yP = function(PP, JP) {
                const RP = function(PP) {
                    const JP = rP.get(PP);
                    if (void 0 !== JP && (null === JP || PP.isProgram(JP))) return JP;
                    zP.H.inProbe = !0;
                    let RP = null;
                    try {
                      RP = hP(PP, mP, OP, "fed", "the record feed")
                    } finally {
                      zP.H.inProbe = !1
                    }
                    return rP.set(PP, RP), RP
                  }(PP),
                  AP = RP ? iP(PP, RP, JP, (() => {
                    PP.drawArraysInstanced(zP.i.POINTS, 0, 1, JP)
                  }), "decode probe input (the record feed)") : null;
                return AP ? new Uint32Array(AP.buffer) : null
              }(PP, wP);
            yP || SP.fed.failed++;
            const pP = iP(PP, IP, 4 * wP, (() => {
              PP.drawArraysInstanced(zP.i.POINTS, 0, 4, wP)
            }));
            if (!pP) return;
            SP.parts.set(sP, (null !== lP && void 0 !== lP ? lP : 0) + wP);
            for (let zP = 0; zP < wP; zP++) {
              const PP = zP * gP,
                JP = [vP.getUint32(PP, !0), vP.getUint32(PP + 4, !0), vP.getUint32(PP + 8, !0)],
                RP = yP ? [yP[3 * zP], yP[3 * zP + 1], yP[3 * zP + 2]] : JP;
              yP && (SP.fed.records++, RP.some(((PP, RP) => PP !== JP[RP])) && (SP.fed.differing++, SP.fed.first.length < 8 && SP.fed.first.push(`part ${sP} instance ${zP}: fed ${RP.map(FP).join(" ")} buffer ${JP.map(FP).join(" ")}`)));
              for (let AP = 0; AP < 4; AP++) {
                const PP = 3 * (4 * zP + AP);
                SP.vertices.push({
                  record: RP,
                  slot: AP,
                  group: sP,
                  gpu: [pP[PP], pP[PP + 1], pP[PP + 2]]
                })
              }
            }
          }(PP, JP, RP, AP.byLocation, sP, fP, SP)
        } else {
          const AP = XP(PP, JP, 16),
            sP = XP(PP, JP, 8);
          for (const PP of [AP, sP]) PP && lP.pages.push({
            kind: "tex",
            texture: PP
          });
          AP && function(PP, JP, RP, AP, fP, sP) {
            if (sP.parts.size >= zP.p) return;
            const SP = TP(PP, JP, RP);
            if (!SP) return;
            let GP = 6 * zP.r;
            const lP = [];
            for (const [vP, yP] of fP) {
              const PP = Math.min(yP, GP, Math.max(6, 6 * Math.floor(zP.r / fP.length)));
              PP > 0 && (lP.push([vP, PP]), GP -= PP)
            }
            const wP = lP.reduce(((PP, JP) => {
                let [, RP] = JP;
                return PP + RP
              }), 0),
              IP = iP(PP, SP, wP, (() => {
                for (const [JP, RP] of lP) PP.drawArrays(zP.i.POINTS, JP, RP)
              }));
            if (!IP) return;
            let gP = 0;
            for (const [vP, yP] of lP) {
              const JP = Math.floor(vP / 6),
                RP = Math.floor((vP + yP - 1) / 6) - JP + 1,
                fP = oP(PP, AP, zP.g, JP, RP);
              for (let PP = vP; PP < vP + yP; PP++, gP++) {
                var jP;
                const RP = 4 * (Math.floor(PP / 6) - JP),
                  AP = [fP[RP], fP[RP + 1], fP[RP + 2]];
                sP.parts.set(fP[RP + 3], (null !== (jP = sP.parts.get(fP[RP + 3])) && void 0 !== jP ? jP : 0) + (PP % 6 === 0 ? 1 : 0)), sP.vertices.push({
                  record: AP,
                  slot: zP.e[PP % 6],
                  group: fP[RP + 3],
                  gpu: [IP[3 * gP], IP[3 * gP + 1], IP[3 * gP + 2]]
                })
              }
            }
          }(PP, JP, RP, AP, fP, SP)
        }
      } catch (IP) {
        HP(`decode probe failed on program ${(0,zP.R)(RP)}: ${String(IP)}`)
      }
    }

    function TP(PP, JP, RP) {
      if (void 0 !== RP.probe) return RP.probe && aP(PP, JP, RP.probe), RP.probe;
      RP.probe = null, zP.H.inProbe = !0;
      try {
        RP.probe = function(PP, JP) {
          return hP(PP, (0, zP.Q)(JP.vertex), JP.fragment, zP.u, `program ${(0,zP.R)(JP)}'s twin`)
        }(PP, RP)
      } finally {
        zP.H.inProbe = !1
      }
      return RP.probe && aP(PP, JP, RP.probe), RP.probe
    }

    function hP(PP, JP, RP, AP, fP) {
      const sP = [PP.createShader(zP.i.VERTEX_SHADER), PP.createShader(zP.i.FRAGMENT_SHADER)],
        SP = PP.createProgram();
      if (!SP || !sP[0] || !sP[1]) return null;
      PP.shaderSource(sP[0], JP), PP.shaderSource(sP[1], RP);
      for (const lP of sP) PP.compileShader(lP), PP.attachShader(SP, lP);
      PP.transformFeedbackVaryings(SP, [AP], zP.i.INTERLEAVED_ATTRIBS), PP.linkProgram(SP);
      for (const lP of sP) PP.deleteShader(lP);
      var GP;
      return PP.getProgramParameter(SP, zP.i.LINK_STATUS) ? SP : (HP(`decode probe: ${fP} failed to link: ${nP(null!==(GP=PP.getProgramInfoLog(SP))&&void 0!==GP?GP:"",300)}`), PP.deleteProgram(SP), null)
    }

    function aP(PP, JP, RP) {
      const AP = PP.getProgramParameter(JP, zP.i.ACTIVE_UNIFORM_BLOCKS);
      for (let GP = 0; GP < AP; GP++) {
        const AP = PP.getActiveUniformBlockName(JP, GP),
          fP = null === AP ? zP.i.INVALID_INDEX : PP.getUniformBlockIndex(RP, AP);
        fP !== zP.i.INVALID_INDEX && PP.uniformBlockBinding(RP, fP, PP.getActiveUniformBlockParameter(JP, GP, zP.i.UNIFORM_BLOCK_BINDING))
      }
      const fP = PP.getParameter(zP.i.CURRENT_PROGRAM);
      PP.useProgram(RP);
      const sP = PP.getProgramParameter(JP, zP.i.ACTIVE_UNIFORMS),
        SP = PP.getActiveUniforms(JP, [...Array(sP).keys()], zP.i.UNIFORM_BLOCK_INDEX);
      for (let GP = 0; GP < sP; GP++) {
        const AP = PP.getActiveUniform(JP, GP);
        if (!AP || -1 !== SP[GP]) continue;
        const fP = AP.name.replace(/\[0\]$/, "");
        for (let sP = 0; sP < AP.size; sP++) {
          const SP = AP.size > 1 ? `${fP}[${sP}]` : AP.name,
            GP = PP.getUniformLocation(JP, SP),
            lP = PP.getUniformLocation(RP, SP);
          GP && lP && YP(PP, lP, AP.type, PP.getUniform(JP, GP))
        }
      }
      PP.useProgram(fP)
    }

    function YP(PP, JP, RP, AP) {
      const fP = ArrayBuffer.isView(AP) ? Array.from(AP) : [Number(AP)];
      switch (RP) {
        case zP.i.FLOAT:
          return void PP.uniform1f(JP, fP[0]);
        case zP.i.FLOAT_VEC2:
          return void PP.uniform2fv(JP, fP);
        case zP.i.FLOAT_VEC3:
          return void PP.uniform3fv(JP, fP);
        case zP.i.FLOAT_VEC4:
          return void PP.uniform4fv(JP, fP);
        case zP.i.FLOAT_MAT3:
          return void PP.uniformMatrix3fv(JP, !1, fP);
        case zP.i.FLOAT_MAT4:
          return void PP.uniformMatrix4fv(JP, !1, fP);
        case zP.i.UNSIGNED_INT:
          return void PP.uniform1ui(JP, fP[0]);
        case zP.i.UNSIGNED_INT_VEC2:
          return void PP.uniform2uiv(JP, fP);
        case zP.i.UNSIGNED_INT_VEC3:
          return void PP.uniform3uiv(JP, fP);
        case zP.i.UNSIGNED_INT_VEC4:
          return void PP.uniform4uiv(JP, fP);
        case zP.i.INT_VEC2:
          return void PP.uniform2iv(JP, fP);
        case zP.i.INT_VEC3:
          return void PP.uniform3iv(JP, fP);
        case zP.i.INT_VEC4:
          return void PP.uniform4iv(JP, fP);
        default:
          PP.uniform1i(JP, fP[0])
      }
    }

    function iP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const sP = PP.getParameter(zP.i.CURRENT_PROGRAM),
        SP = PP.getParameter(zP.i.TRANSFORM_FEEDBACK_BINDING),
        GP = PP.getParameter(zP.i.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        lP = PP.getParameter(zP.i.COPY_READ_BUFFER_BINDING),
        wP = PP.isEnabled(zP.i.RASTERIZER_DISCARD),
        IP = PP.createTransformFeedback(),
        gP = PP.createBuffer();
      zP.H.inProbe = !0;
      try {
        const sP = PP.getError();
        sP !== zP.i.NO_ERROR && HP(`GL error 0x${sP.toString(16)} pending before the decode probe (the renderer's)`), PP.useProgram(JP), PP.bindTransformFeedback(zP.i.TRANSFORM_FEEDBACK, IP), PP.bindBuffer(zP.i.TRANSFORM_FEEDBACK_BUFFER, gP), PP.bufferData(zP.i.TRANSFORM_FEEDBACK_BUFFER, 12 * RP, zP.i.STREAM_READ), PP.bindBufferBase(zP.i.TRANSFORM_FEEDBACK_BUFFER, 0, gP), PP.enable(zP.i.RASTERIZER_DISCARD), PP.beginTransformFeedback(zP.i.POINTS), AP(), PP.endTransformFeedback(), PP.bindBufferBase(zP.i.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const SP = PP.getError();
        if (SP !== zP.i.NO_ERROR) return HP(`${fP}: GL error 0x${SP.toString(16)} on the feedback draw`), null;
        const GP = new Float32Array(3 * RP);
        return PP.bindBuffer(zP.i.COPY_READ_BUFFER, gP), PP.getBufferSubData(zP.i.COPY_READ_BUFFER, 0, GP), GP
      } finally {
        wP || PP.disable(zP.i.RASTERIZER_DISCARD), PP.bindTransformFeedback(zP.i.TRANSFORM_FEEDBACK, SP), PP.bindBuffer(zP.i.TRANSFORM_FEEDBACK_BUFFER, GP), PP.bindBuffer(zP.i.COPY_READ_BUFFER, lP), PP.deleteTransformFeedback(IP), PP.deleteBuffer(gP), PP.useProgram(sP), zP.H.inProbe = !1
      }
    }

    function WP(PP, JP, RP, AP) {
      const fP = PP.getParameter(zP.i.COPY_READ_BUFFER_BINDING),
        sP = new Uint8Array(AP);
      return PP.bindBuffer(zP.i.COPY_READ_BUFFER, JP), PP.getBufferSubData(zP.i.COPY_READ_BUFFER, RP, sP), PP.bindBuffer(zP.i.COPY_READ_BUFFER, fP), sP
    }
    const mP = `#version 300 es\nlayout(location = ${zP.B}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      OP = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      rP = new WeakMap;

    function XP(PP, JP, RP) {
      const AP = PP.getProgramParameter(JP, zP.i.ACTIVE_UNIFORMS),
        fP = PP.getParameter(zP.i.ACTIVE_TEXTURE);
      try {
        for (let fP = 0; fP < AP; fP++) {
          const AP = PP.getActiveUniform(JP, fP);
          if ((null === AP || void 0 === AP ? void 0 : AP.type) !== zP.i.UNSIGNED_INT_SAMPLER_2D) continue;
          const sP = PP.getUniformLocation(JP, AP.name),
            SP = sP ? PP.getUniform(JP, sP) : -1;
          if (SP < 0) continue;
          PP.activeTexture(zP.i.TEXTURE0 + SP);
          const GP = PP.getParameter(zP.i.TEXTURE_BINDING_2D);
          if (GP && zP.F.get(GP) === RP) return GP
        }
        return null
      } finally {
        PP.activeTexture(fP)
      }
    }

    function oP(PP, JP, RP, AP, fP) {
      const sP = new Uint32Array(4 * fP),
        SP = PP.getParameter(zP.i.READ_FRAMEBUFFER_BINDING),
        GP = PP.createFramebuffer();
      PP.bindFramebuffer(zP.i.READ_FRAMEBUFFER, GP), PP.framebufferTexture2D(zP.i.READ_FRAMEBUFFER, zP.i.COLOR_ATTACHMENT0, zP.i.TEXTURE_2D, JP, 0);
      try {
        let JP = 0;
        for (; JP < fP;) {
          const SP = AP + JP,
            GP = SP % RP,
            lP = Math.min(fP - JP, RP - GP);
          PP.readPixels(GP, Math.floor(SP / RP), lP, 1, zP.i.RGBA_INTEGER, zP.i.UNSIGNED_INT, sP.subarray(4 * JP, 4 * (JP + lP))), JP += lP
        }
      } finally {
        PP.bindFramebuffer(zP.i.READ_FRAMEBUFFER, SP), PP.deleteFramebuffer(GP)
      }
      return sP
    }

    function NP(PP, JP, RP) {
      let AP = 0,
        fP = 0;
      for (let lP = 0; lP < JP.bytes.length; lP += zP.m) {
        AP++;
        const PP = Math.min(lP + zP.m, JP.bytes.length);
        vP(JP.bytes.subarray(lP, PP)) !== vP(RP.subarray(lP, PP)) && fP++
      }
      const sP = `${PP} ${JP.bytes.length} B cpu ${vP(JP.bytes).toString(16)} gpu ${vP(RP).toString(16)}, ${fP}/${AP} blocks differ${JP.missed?`, ${JP.missed} GPU-side writes uncopied`:""}`;
      if (0 === fP) return sP;
      const {
        count: SP,
        offsets: GP
      } = function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const AP = Math.min(PP.length, JP.length);
        let fP = Math.abs(PP.length - JP.length);
        const sP = [];
        for (let SP = 0; SP < AP; SP++) PP[SP] !== JP[SP] && (fP++, sP.length < RP && sP.push(SP));
        return {
          count: fP,
          offsets: sP
        }
      }(JP.bytes, RP);
      return ZP([`${sP}: ${SP} bytes differ`, ...GP.map((PP => `  +${PP}: cpu ${yP(JP.bytes,PP)} | gpu ${yP(RP,PP)}`))].join("\n")), `${sP}: ${SP} bytes differ, first at ${GP.join(", ")} (context in the saved file)`
    }

    function cP(PP) {
      if (0 === PP.vertices.length) return void HP(`decode probe (${PP.reason}): no terrain draw probed (${PP.draws.length} seen)`);
      const JP = function(PP) {
          const JP = new Map;
          for (const AP of PP) {
            const PP = JP.get(AP.group);
            PP ? PP.push(AP) : JP.set(AP.group, [AP])
          }
          const RP = {
            vertices: PP.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [AP, fP] of JP) {
            const PP = new Map,
              JP = fP.map((JP => {
                const RP = IP(JP.record, JP.slot),
                  AP = [JP.gpu[0] - RP[0], JP.gpu[1] - RP[1], JP.gpu[2] - RP[2]],
                  fP = AP.map((PP => Math.round(64 * PP))).join(","),
                  sP = PP.get(fP);
                return sP ? sP.count++ : PP.set(fP, {
                  count: 1,
                  offset: AP
                }), RP
              }));
            let sP = [0, 0, 0],
              SP = 0;
            for (const RP of PP.values()) RP.count > SP && (SP = RP.count, sP = RP.offset);
            RP.translations.set(AP, sP), fP.forEach(((PP, AP) => {
              var fP;
              const SP = [JP[AP][0] + sP[0], JP[AP][1] + sP[1], JP[AP][2] + sP[2]];
              if (SP.every(((JP, RP) => {
                  return AP = PP.gpu[RP], fP = JP, Math.abs(AP - fP) <= Math.max(.001, 1e-6 * Math.abs(fP));
                  var AP, fP
                }))) return;
              RP.mismatches++, RP.byDirection[GP(PP.record[2])]++, RP.byDiagonal[lP(PP.record[2])]++;
              const wP = gP(PP.record);
              RP.byBand[wP] = (null !== (fP = RP.byBand[wP]) && void 0 !== fP ? fP : 0) + 1, RP.first.length < jP && RP.first.push({
                ...PP,
                expected: SP
              })
            }))
          }
          return RP
        }(PP.vertices),
        RP = JP.byDirection.map(((PP, JP) => PP ? `${SP[JP]} ${PP}` : "")).filter(Boolean).join(" "),
        AP = Object.entries(JP.byBand).map((PP => {
          let [JP, RP] = PP;
          return `${JP}: ${RP}`
        })).join(" ");
      if (HP(`decode probe (${PP.reason}): ${JP.mismatches}/${JP.vertices} vertices differ from the CPU decode over ${PP.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (JP.mismatches ? ` by direction [${RP}] diagonal [0: ${JP.byDiagonal[0]} 1: ${JP.byDiagonal[1]}] extent [${AP}]` : "")), PP.fed.records > 0 || PP.fed.failed > 0) {
        HP(`decode probe input: ${PP.fed.differing}/${PP.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (PP.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (PP.fed.failed ? `; the feed failed on ${PP.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const JP of PP.fed.first) HP(`  ${JP}`)
      }
      for (const fP of JP.first) {
        const [PP, JP, RP] = fP.record;
        HP(`  mismatch part ${fP.group} r0 ${PP.toString(16)} r1 ${JP.toString(16)} r2 ${RP.toString(16)} slot ${fP.slot} (${SP[GP(RP)]}): expected ${fP.expected.map(kP).join(",")} gpu ${fP.gpu.map(kP).join(",")}`)
      }
      ZP(`decode probe translations: ${[...JP.translations].map((PP=>{let[JP,RP]=PP;return`${JP}: ${RP.map(kP).join(",")}`})).join("; ")}`)
    }

    function FP(PP) {
      return PP.toString(16)
    }

    function kP(PP) {
      return Number.isInteger(PP) ? String(PP) : PP.toFixed(3)
    }

    function qP(PP) {
      return null !== zP.H.pendingCheck ? Promise.resolve() : new Promise((JP => {
        let RP = !1;
        const AP = {
          reason: PP,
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
        zP.H.pendingCheck = AP;
        const fP = () => {
            zP.H.pendingCheck = null;
            try {
              ! function(PP) {
                HP(`draw ranges (${PP.reason}): ${PP.terrainDraws} terrain draws in the frame, the first ${PP.draws.length} here`);
                for (const JP of PP.draws) {
                  const PP = JP.Dp.slice(0, 8).map((PP => {
                      let [JP, RP] = PP;
                      return `${JP}+${RP}`
                    })).join(" "),
                    RP = JP.Dp.length > 8 ? ` (+${JP.Dp.length-8} ranges)` : "";
                  HP(`  ${(0,zP.R)(JP.program)} ${JP.program.terrain} ${JP.call} ${PP}${RP} x${JP.instances}${JP.group>=0?` part ${JP.group} chunk ${JP.chunk}`:""} | ${JP.attributes.join(" | ")}`)
                }
              }(AP), cP(AP);
              AP.draws.some((PP => "undefined" !== typeof WebGL2RenderingContext && PP.gl instanceof WebGL2RenderingContext)) || 0 === AP.draws.length ? function(PP) {
                const JP = [],
                  RP = new Map;
                for (const AP of PP)
                  if ("undefined" !== typeof WebGL2RenderingContext && AP.gl instanceof WebGL2RenderingContext)
                    for (const PP of AP.pages) RP.set("buf" === PP.kind ? PP.buffer : PP.texture, {
                      page: PP,
                      gl: AP.gl
                    });
                for (const [AP, {
                    page: fP,
                    gl: sP
                  }] of RP) {
                  const PP = zP.V.get(AP);
                  if (!PP) {
                    JP.push(`${fP.kind}#${(0,zP.L)(AP)}: no CPU copy (${zP.H.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === fP.kind) {
                    JP.push(NP(`buf#${PP.id}`, PP, WP(sP, fP.buffer, 0, PP.bytes.length)));
                    continue
                  }
                  const RP = oP(sP, fP.texture, PP.width, 0, PP.width * PP.height),
                    SP = 16 === PP.texelBytes ? new Uint8Array(RP.buffer) : new Uint8Array(new Uint16Array(RP).buffer);
                  JP.push(NP(`tex#${PP.id} (${16===PP.texelBytes?"records":"light"})`, PP, SP))
                }
                for (const AP of JP) HP(`page readback ${AP}`)
              }(AP.draws) : HP("page readback: none on WebGL1 (no buffer readback)")
            } catch (PP) {
              HP(`check failed: ${String(PP)}`)
            }
            JP()
          },
          sP = () => {
            if (AP.draws.length > 0 && !RP) return RP = !0, void setTimeout(fP, 0);
            RP || requestAnimationFrame(sP)
          };
        requestAnimationFrame(sP), setTimeout((() => {
          RP || (RP = !0, fP())
        }), 5e3)
      }))
    }
    var eP = RP(6686);
    let dP = !1;
    const KP = new WeakMap,
      BP = new WeakMap,
      QP = new WeakMap,
      CP = {
        gl: 0,
        lost: 0
      };
    let MP = {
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
      UP = {
        buffer: 0,
        texture: 0
      },
      tP = 0;

    function bP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (PP instanceof ArrayBuffer) return new Uint8Array(PP, JP, RP || void 0);
      if (!ArrayBuffer.isView(PP)) return null;
      const AP = "BYTES_PER_ELEMENT" in PP ? PP.BYTES_PER_ELEMENT : 1,
        fP = PP.byteOffset + JP * AP,
        sP = RP ? RP * AP : PP.byteLength - JP * AP;
      return new Uint8Array(PP.buffer, fP, Math.max(0, sP))
    }

    function VP(PP, JP) {
      const RP = function(PP) {
        switch (PP) {
          case zP.i.ARRAY_BUFFER:
            return zP.i.ARRAY_BUFFER_BINDING;
          case zP.i.ELEMENT_ARRAY_BUFFER:
            return zP.i.ELEMENT_ARRAY_BUFFER_BINDING;
          case zP.i.COPY_READ_BUFFER:
            return zP.i.COPY_READ_BUFFER_BINDING;
          case zP.i.COPY_WRITE_BUFFER:
            return zP.i.COPY_WRITE_BUFFER_BINDING;
          case zP.i.UNIFORM_BUFFER:
            return zP.i.UNIFORM_BUFFER_BINDING;
          case zP.i.PIXEL_UNPACK_BUFFER:
            return zP.i.PIXEL_UNPACK_BUFFER_BINDING;
          case zP.i.TRANSFORM_FEEDBACK_BUFFER:
            return zP.i.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(JP);
      return RP ? PP.getParameter(RP) : null
    }

    function EP(PP) {
      const JP = zP.V.get(PP);
      JP && (zP.H.shadowBytes -= JP.bytes.length, zP.V.delete(PP))
    }

    function uP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      EP(PP), zP.H.shadowBytes + JP > zP.D ? zP.H.uncopied++ : (zP.H.shadowBytes += JP, zP.V.set(PP, {
        id: (0, zP.L)(PP),
        bytes: new Uint8Array(JP),
        width: RP,
        height: AP,
        texelBytes: fP,
        missed: 0
      }))
    }

    function PJ(PP, JP) {
      for (const RP of ["deleteBuffer", "deleteTexture"])(0, eP.k)(PP, RP, (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return RP[0] && EP(RP[0]), (0, eP.h)(PP, this, RP)
      }));
      (0, eP.k)(PP, "shaderSource", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return RP[0] && "string" === typeof RP[1] && KP.set(RP[0], RP[1]), (0, eP.h)(PP, this, RP)
      })), (0, eP.k)(PP, "attachShader", (PP => function() {
        for (var JP, RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        const sP = AP[0],
          SP = null !== (JP = BP.get(sP)) && void 0 !== JP ? JP : [];
        return SP.push(AP[1]), BP.set(sP, SP), (0, eP.h)(PP, this, AP)
      })), (0, eP.k)(PP, "linkProgram", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = (0, eP.h)(PP, this, RP);
        return zP.H.inProbe || function(PP, JP) {
          var RP, AP, fP;
          "undefined" !== typeof HTMLCanvasElement && PP.canvas instanceof HTMLCanvasElement && function(PP) {
            if (SJ.has(PP)) return;
            SJ.add(PP);
            for (const JP of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) PP.addEventListener(JP, (PP => {
              CP.lost < eP.d && (CP.lost++, HP(`${JP}${"statusMessage"in PP?`: ${String(PP.statusMessage)}`:""}`))
            }))
          }(PP.canvas);
          zP.H.context ??= PP;
          const sP = null !== (RP = BP.get(JP)) && void 0 !== RP ? RP : [];
          let SP = "",
            GP = "";
          for (const IP of sP) {
            var lP;
            const PP = null !== (lP = KP.get(IP)) && void 0 !== lP ? lP : "";
            /\bgl_Position\b/.test(PP) ? SP = PP : GP = PP
          }
          const wP = {
            id: (0, zP.L)(JP),
            name: null !== (AP = null === (fP = zP.y.exec(SP)) || void 0 === fP ? void 0 : fP[1]) && void 0 !== AP ? AP : null,
            gl: PP,
            vertex: SP,
            fragment: GP,
            terrain: RJ(SP),
            checked: !1,
            firstDraw: !1
          };
          if (QP.set(JP, wP), zP.O.push([JP, wP]), null !== wP.terrain) {
            const JP = sP.map((JP => {
              var RP;
              return null !== (RP = PP.getShaderInfoLog(JP)) && void 0 !== RP ? RP : ""
            })).filter((PP => "" !== PP.trim()));
            JP.length > 0 && ZP(`program ${(0,zP.R)(wP)} (${wP.terrain}) shader logs:\n${nP(JP.join("\n"))}`)
          }
        }(this, RP[0]), fP
      })), (0, eP.k)(PP, "bufferData", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = (0, eP.h)(PP, this, RP);
        if (!zP.H.inProbe) {
          const PP = VP(this, RP[0]);
          if (PP) {
            var sP, SP, GP;
            const JP = "number" === typeof RP[1] ? null : bP(RP[1], null !== (sP = RP[3]) && void 0 !== sP ? sP : 0, null !== (SP = RP[4]) && void 0 !== SP ? SP : 0);
            var lP;
            if (uP(PP, "number" === typeof RP[1] ? RP[1] : null !== (GP = null === JP || void 0 === JP ? void 0 : JP.length) && void 0 !== GP ? GP : 0), JP) null === (lP = zP.V.get(PP)) || void 0 === lP || lP.bytes.set(JP)
          }
        }
        return fP
      })), (0, eP.k)(PP, "bufferSubData", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = (0, eP.h)(PP, this, RP);
        if (!zP.H.inProbe) {
          var sP, SP;
          const PP = VP(this, RP[0]),
            JP = PP ? zP.V.get(PP) : void 0,
            AP = bP(RP[2], null !== (sP = RP[3]) && void 0 !== sP ? sP : 0, null !== (SP = RP[4]) && void 0 !== SP ? SP : 0);
          if (JP && AP) {
            const PP = RP[1];
            JP.bytes.set(AP.subarray(0, Math.max(0, JP.bytes.length - PP)), PP), JJ("buffer", JP, PP, AP.length)
          }
        }
        return fP
      })), JP && ((0, eP.k)(PP, "copyBufferSubData", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = (0, eP.h)(PP, this, RP);
        if (!zP.H.inProbe) {
          const [PP, JP, AP, fP, sP] = RP, SP = VP(this, PP), GP = VP(this, JP), lP = SP ? zP.V.get(SP) : void 0, wP = GP ? zP.V.get(GP) : void 0;
          wP && (lP ? wP.bytes.set(lP.bytes.slice(AP, AP + sP), fP) : wP.missed++)
        }
        return fP
      })), (0, eP.k)(PP, "texStorage2D", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = (0, eP.h)(PP, this, RP),
          [, , sP, SP, GP] = RP;
        if (!zP.H.inProbe && (sP === zP.i.RGBA32UI || sP === zP.i.RGBA16UI)) {
          const PP = this.getParameter(zP.i.TEXTURE_BINDING_2D),
            JP = sP === zP.i.RGBA32UI ? 16 : 8;
          PP && (zP.F.set(PP, JP), uP(PP, SP * GP * JP, SP, GP, JP))
        }
        return fP
      })), (0, eP.k)(PP, "texSubImage2D", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = (0, eP.h)(PP, this, RP);
        return !zP.H.inProbe && RP.length >= 9 && RP[0] === zP.i.TEXTURE_2D && 0 === RP[1] && function(PP, JP) {
          var RP;
          const AP = PP.getParameter(zP.i.TEXTURE_BINDING_2D),
            fP = AP ? zP.V.get(AP) : void 0;
          if (!fP) return;
          const [, , sP, SP, GP, lP] = JP;
          let wP = bP(JP[8], null !== (RP = JP[9]) && void 0 !== RP ? RP : 0);
          if (null === wP && "number" === typeof JP[8]) {
            const RP = VP(PP, zP.i.PIXEL_UNPACK_BUFFER),
              AP = RP ? zP.V.get(RP) : void 0;
            wP = AP ? AP.bytes.subarray(JP[8]) : null
          }
          if (null === wP) return void fP.missed++;
          const IP = PP.getParameter(zP.i.UNPACK_ROW_LENGTH) || GP,
            gP = PP.getParameter(zP.i.UNPACK_SKIP_ROWS),
            jP = PP.getParameter(zP.i.UNPACK_SKIP_PIXELS),
            vP = fP.texelBytes;
          for (let yP = 0; yP < lP; yP++) {
            const PP = ((gP + yP) * IP + jP) * vP,
              JP = ((SP + yP) * fP.width + sP) * vP;
            fP.bytes.set(wP.subarray(PP, PP + GP * vP), JP)
          }
          JJ("texture", fP, (SP * fP.width + sP) * vP, GP * lP * vP)
        }(this, RP), fP
      })), (0, eP.k)(PP, "copyTexSubImage2D", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = RP[0] === zP.i.TEXTURE_2D ? this.getParameter(zP.i.TEXTURE_BINDING_2D) : null,
          sP = fP ? zP.V.get(fP) : void 0;
        return sP && sP.missed++, (0, eP.h)(PP, this, RP)
      })));
      for (const RP of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, eP.k)(PP, RP, (PP => function() {
        for (var JP = arguments.length, AP = new Array(JP), fP = 0; fP < JP; fP++) AP[fP] = arguments[fP];
        const sP = (0, eP.h)(PP, this, AP);
        return zP.H.inProbe || fJ(this, RP, AP), sP
      }));
      (0, eP.k)(PP, "getExtension", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        const fP = (0, eP.h)(PP, this, RP);
        return fP && "object" === typeof fP && function(PP, JP, RP) {
          const AP = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(JP in AP) || RP.bloxdRenderDebug) return;
          RP.bloxdRenderDebug = !0;
          for (const fP of AP[JP]) {
            const JP = RP[fP];
            "function" === typeof JP && (RP[fP] = function() {
              for (var AP = arguments.length, sP = new Array(AP), SP = 0; SP < AP; SP++) sP[SP] = arguments[SP];
              const GP = (0, eP.h)(JP, RP, sP);
              return zP.H.inProbe || fJ(PP, fP, sP), GP
            })
          }
        }(this, RP[0], fP), fP
      }))
    }

    function JJ(PP, JP, RP, AP) {
      UP[PP] += AP, tP < 32 && JP.bytes.length >= 1 << 20 && (tP++, ZP(`upload ${PP} #${JP.id} +${RP} ${AP} B`))
    }

    function RJ(PP) {
      if (!PP.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(PP) || /in uvec3 _p2vs_location0\b/.test(PP) ? "inst" : "tex"
    }

    function AJ(PP, JP, RP) {
      var AP;
      if (RP.checked) return;
      RP.checked = !0;
      const fP = PP.getProgramParameter(JP, zP.i.LINK_STATUS),
        sP = (null !== (AP = PP.getProgramInfoLog(JP)) && void 0 !== AP ? AP : "").trim();
      var SP;
      null === RP.terrain && fP || (HP(`program ${(0,zP.R)(RP)} ${null!==(SP=RP.terrain)&&void 0!==SP?SP:"other"} link ${fP?"ok":"FAILED"}${sP?`: ${nP(sP,300)}`:""}`), sP && ZP(`program ${(0,zP.R)(RP)} link log:\n${nP(sP)}`))
    }

    function fJ(PP, JP, RP) {
      var AP;
      const fP = PP.getParameter(zP.i.CURRENT_PROGRAM),
        sP = fP ? QP.get(fP) : void 0;
      if (!fP || !sP) return;
      const SP = null !== (AP = sP.terrain) && void 0 !== AP ? AP : "other",
        {
          Dp: GP,
          instances: lP
        } = function(PP, JP) {
          switch (PP) {
            case "drawArrays":
              return {
                Dp: [
                  [JP[1], JP[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Dp: [
                  [JP[1], JP[2]]
                ], instances: JP[3]
              };
            case "drawElements":
              return {
                Dp: [
                  [0, JP[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Dp: [
                  [0, JP[1]]
                ], instances: JP[4]
              };
            case "multiDrawArraysWEBGL": {
              const PP = JP[1],
                RP = JP[3],
                AP = JP[2],
                fP = JP[4],
                sP = [];
              for (let SP = 0; SP < JP[5]; SP++) sP.push([PP[AP + SP], RP[fP + SP]]);
              return {
                Dp: sP,
                instances: 1
              }
            }
            default:
              return {
                Dp: [], instances: 0
              }
          }
        }(JP, RP),
        wP = "inst" === sP.terrain ? lP : GP.reduce(((PP, JP) => {
          let [, RP] = JP;
          return PP + RP
        }), 0) / 6;
      if (MP[SP].draws++, MP[SP].faces += wP, null === sP.terrain) return;
      if (zP.H.context = PP, !sP.firstDraw) {
        sP.firstDraw = !0, AJ(PP, fP, sP), sJ || (sJ = !0, HP(function(PP) {
          var JP;
          const RP = PP.getParameter(zP.i.DEPTH_FUNC),
            AP = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let fP = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in PP && PP.getParameter(zP.i.DRAW_FRAMEBUFFER_BINDING)) {
            const JP = PP;
            fP = JP.getFramebufferAttachmentParameter(zP.i.DRAW_FRAMEBUFFER, zP.i.DEPTH_ATTACHMENT, zP.i.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(JP.getFramebufferAttachmentParameter(zP.i.DRAW_FRAMEBUFFER,zP.i.DEPTH_ATTACHMENT,zP.i.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(JP.getFramebufferAttachmentParameter(zP.i.DRAW_FRAMEBUFFER,zP.i.DEPTH_ATTACHMENT,zP.i.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const sP = PP.getParameter(zP.i.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(JP=AP[RP])&&void 0!==JP?JP:`0x${RP.toString(16)}`} clear ${sP}${516===RP||518===RP?" (reverse-Z)":""}, samples ${String(PP.getParameter(zP.i.SAMPLES))}, ${fP}`
        }(PP)));
        const RP = PP.getError();
        RP !== zP.i.NO_ERROR && CP.gl < eP.d && (CP.gl++, HP(`GL error 0x${RP.toString(16)} after program ${(0,zP.R)(sP)}'s first terrain draw (${JP})`))
      }
      const IP = zP.H.pendingCheck;
      null !== IP && (IP.terrainDraws++, IP.draws.length < eP.f && DP(PP, fP, sP, JP, GP, lP))
    }
    let sJ = !1;
    const SJ = new WeakSet;
    var GJ = RP(6150),
      lJ = RP(6699);
    const wJ = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let IJ = !1;
    const gJ = new WeakSet,
      jJ = new WeakMap,
      vJ = new WeakMap,
      yJ = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let zJ = 0,
      pJ = !1,
      xJ = null,
      LJ = {
        draws: 0,
        faces: 0
      };

    function HJ(PP) {
      const JP = globalThis[PP];
      return null === JP || void 0 === JP ? void 0 : JP.prototype
    }

    function ZJ(PP) {
      return PP && "function" === typeof PP[Symbol.iterator] ? [...PP].sort().join(" ") : ""
    }

    function nJ(PP, JP) {
      const RP = null !== PP && void 0 !== PP ? PP : {},
        AP = null !== JP && void 0 !== JP ? JP : Object.keys(Object.getPrototypeOf(RP)).concat(Object.keys(RP));
      return [...new Set(AP)].filter((PP => "number" === typeof RP[PP])).map((PP => `${PP} ${String(RP[PP])}`)).join(", ")
    }

    function DJ(PP, JP) {
      var RP;
      const AP = null !== (RP = JP.vertex) && void 0 !== RP ? RP : {};
      if (AP.module && gJ.has(AP.module)) {
        var fP;
        const RP = String(null !== (fP = AP.entryPoint) && void 0 !== fP ? fP : "");
        if (RP.startsWith("vs_packed") && jJ.set(PP, RP), !pJ) {
          var sP, SP, GP, lP, wP;
          pJ = !0;
          const PP = null !== (sP = JP.depthStencil) && void 0 !== sP ? sP : {},
            AP = null !== (SP = JP.multisample) && void 0 !== SP ? SP : {},
            fP = String(null !== (GP = PP.depthCompare) && void 0 !== GP ? GP : "");
          HP(`WebGPU terrain pipeline ${RP}: depth ${String(null!==(lP=PP.format)&&void 0!==lP?lP:"none")} ${fP}${fP.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(wP=AP.count)&&void 0!==wP?wP:1)}`)
        }
      }
    }

    function TJ(PP) {
      (0, eP.k)(PP, "setPipeline", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return vJ.set(this, RP[0]), (0, eP.h)(PP, this, RP)
      }));
      for (const JP of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, eP.k)(PP, JP, (PP => function() {
        const RP = vJ.get(this),
          AP = RP ? jJ.get(RP) : void 0;
        for (var fP = arguments.length, sP = new Array(fP), SP = 0; SP < fP; SP++) sP[SP] = arguments[SP];
        return void 0 !== AP && hJ(JP, AP, sP), (0, eP.h)(PP, this, sP)
      }))
    }

    function hJ(PP, JP, RP) {
      var AP;
      (LJ.draws++, "draw" === PP || "drawIndexed" === PP) && (LJ.faces += RP[0] * (null !== (AP = RP[1]) && void 0 !== AP ? AP : 1) / 6);
      if (null !== xJ && xJ.length < eP.f) {
        const AP = ("draw" === PP ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === PP ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((JP, AP) => {
          const fP = PP.endsWith("Indirect") ? RP[1] : RP[AP];
          return `${JP} ${String(null!==fP&&void 0!==fP?fP:"instances"===JP?1:0)}`
        }));
        xJ.push(`  ${JP} ${PP} ${AP.join(" ")}`)
      }
    }

    function aJ() {
      if (IJ || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      IJ = !0, (0, eP.k)(HJ("GPU"), "requestAdapter", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return (0, eP.h)(PP, this, RP).then((PP => {
          var JP;
          PP ? function(PP) {
            var JP;
            const RP = null !== (JP = PP.info) && void 0 !== JP ? JP : {};
            HP(`WebGPU adapter ${["vendor","architecture","device","description"].map((PP=>{var JP;return`${PP} "${String(null!==(JP=RP[PP])&&void 0!==JP?JP:"")}"`})).join(" ")}${PP.isFallbackAdapter?" (fallback)":""}`), HP(`WebGPU adapter features ${ZJ(PP.features)}`), HP(`WebGPU adapter limits ${nJ(PP.limits,wJ)}`), ZP(`WebGPU adapter all limits ${nJ(PP.limits,null)}`)
          }(PP) : HP(`WebGPU requestAdapter(${JSON.stringify(null!==(JP=RP[0])&&void 0!==JP?JP:{})}) gave none`);
          return PP
        }))
      })), (0, eP.k)(HJ("GPUAdapter"), "requestDevice", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return (0, eP.h)(PP, this, RP).then((PP => (function(PP) {
          HP(`WebGPU device features ${ZJ(PP.features)}`), HP(`WebGPU device limits ${nJ(PP.limits,wJ)}`), PP.addEventListener("uncapturederror", (PP => {
            if (yJ.uncaptured < eP.d) {
              var JP, RP, AP;
              yJ.uncaptured++;
              const fP = PP.error;
              HP(`WebGPU uncaptured ${null!==(JP=null===fP||void 0===fP||null===(RP=fP.constructor)||void 0===RP?void 0:RP.name)&&void 0!==JP?JP:"error"}: ${nP(String(null!==(AP=null===fP||void 0===fP?void 0:fP.message)&&void 0!==AP?AP:""),600)}`)
            }
          }));
          const JP = PP.lost;
          null === JP || void 0 === JP || JP.then((PP => {
            var JP;
            HP(`WebGPU device lost (${String(PP.reason)}): ${nP(String(null!==(JP=PP.message)&&void 0!==JP?JP:""),600)}`)
          }))
        }(PP), PP)), (PP => {
          throw HP(`WebGPU requestDevice failed: ${String(PP)}`), PP
        }))
      }));
      const PP = HJ("GPUDevice");
      (0, eP.k)(PP, "createShaderModule", (PP => function() {
        for (var JP, RP, AP = arguments.length, fP = new Array(AP), sP = 0; sP < AP; sP++) fP[sP] = arguments[sP];
        const SP = (0, eP.h)(PP, this, fP);
        return function(PP, JP) {
          const RP = JP.includes("decodeQuad");
          RP && gJ.add(PP);
          const AP = PP.getCompilationInfo;
          null === AP || void 0 === AP || AP.call(PP).then((PP => {
            if (0 === PP.messages.length && !RP) return;
            const JP = {};
            for (const RP of PP.messages) {
              var AP;
              JP[String(RP.type)] = (null !== (AP = JP[String(RP.type)]) && void 0 !== AP ? AP : 0) + 1
            }
            const fP = PP.messages.map((PP => `${String(PP.type)} ${String(PP.lineNum)}:${String(PP.linePos)} ${String(PP.message)}`)).join("\n");
            yJ.compile < eP.d && (yJ.compile++, HP(`WebGPU ${RP?"terrain ":""}shader module compiled: ${JSON.stringify(JP)}${fP?` first: ${nP(fP.split("\n")[0],300)}`:""}`)), fP && ZP(`WebGPU shader module messages:\n${nP(fP)}`)
          }))
        }(SP, String(null !== (JP = (null !== (RP = fP[0]) && void 0 !== RP ? RP : {}).code) && void 0 !== JP ? JP : "")), SP
      })), (0, eP.k)(PP, "createRenderPipeline", (PP => function() {
        for (var JP, RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        const sP = (0, eP.h)(PP, this, AP);
        return DJ(sP, null !== (JP = AP[0]) && void 0 !== JP ? JP : {}), sP
      })), (0, eP.k)(PP, "createRenderPipelineAsync", (PP => function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return (0, eP.h)(PP, this, RP).then((PP => {
          var JP;
          return DJ(PP, null !== (JP = RP[0]) && void 0 !== JP ? JP : {}), PP
        }), (PP => {
          var JP;
          throw function(PP, JP) {
            var RP, AP, fP;
            if (yJ.rejected >= eP.d) return;
            yJ.rejected++;
            const {
              reason: sP,
              message: SP
            } = null !== JP && void 0 !== JP ? JP : {}, GP = String(null !== (RP = (null !== (AP = PP.vertex) && void 0 !== AP ? AP : {}).entryPoint) && void 0 !== RP ? RP : "");
            HP(`WebGPU pipeline "${String(null!==(fP=PP.label)&&void 0!==fP?fP:"")}" ${GP} rejected (${String(null!==sP&&void 0!==sP?sP:"no reason")}): ${nP(String(null!==SP&&void 0!==SP?SP:JP),600)}`)
          }(null !== (JP = RP[0]) && void 0 !== JP ? JP : {}, PP), PP
        }))
      })), (0, eP.k)(HJ("GPUCanvasContext"), "configure", (PP => function() {
        for (var JP, RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
        const sP = null !== (JP = AP[0]) && void 0 !== JP ? JP : {};
        var SP, GP;
        zJ++ < 3 && HP(`WebGPU canvas ${String(sP.format)} ${String(null!==(SP=sP.colorSpace)&&void 0!==SP?SP:"srgb")} alpha ${String(null!==(GP=sP.alphaMode)&&void 0!==GP?GP:"opaque")}`);
        return (0, eP.h)(PP, this, AP)
      })), TJ(HJ("GPURenderPassEncoder")), TJ(HJ("GPURenderBundleEncoder"))
    }
    const YJ = 1e4,
      iJ = 6e4,
      WJ = 5e3,
      mJ = 3e3,
      OJ = 100;
    let rJ = null,
      XJ = !1,
      oJ = {
        ...GJ.e
      },
      NJ = !1,
      cJ = null,
      FJ = 0,
      kJ = () => {};
    const qJ = new Promise((PP => {
      kJ = PP
    }));

    function eJ() {
      var PP;
      XJ || (XJ = !0, oJ = Object.assign(window.bloxdRenderDebug ??= {
        ...GJ.e
      }, {
        faceCull: "0" === (0, sP.f)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (PP = (0, sP.f)("adrenoProbe")) && void 0 !== PP ? PP : ""
      }), HP("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), dP || "undefined" === typeof window || (dP = !0, "undefined" !== typeof WebGL2RenderingContext && PJ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && PJ(WebGLRenderingContext.prototype, !1)), aJ(), (0, sP.b)("renderProbe", (() => {
        MJ("console")
      })), QJ(), setInterval(tJ, WJ))
    }

    function dJ(PP) {
      var JP, RP;
      eJ(), rJ = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.backend) && void 0 !== JP ? JP : null;
      const AP = `, renderer param ${null!==(RP=(0,sP.f)("renderer"))&&void 0!==RP?RP:"none"}, faceCull ${"0"===oJ.faceCull?"off (whole parts)":"on"}, adrenoProbe ${oJ.adrenoProbe||"none"}`;
      HP(`${(0,lJ.d)(PP)}${null===PP?"":AP}`)
    }

    function KJ() {
      const PP = performance.now(),
        JP = BJ(qJ, YJ, iJ).then((JP => MJ(`${Math.round((performance.now()-PP)/1e3)} s after playable${JP?"":", no terrain drawn yet"}`)));
      (0, fP.e)(HP, (async () => {
        await JP, await cJ
      }))
    }
    async function BJ(PP, JP, RP) {
      const fP = (0, AP.b)(RP).then((() => !1));
      return await (0, AP.b)(JP), Promise.race([PP.then((() => !0)), fP])
    }

    function QJ() {
      requestAnimationFrame((() => {
        FJ++, QJ()
      }))
    }

    function CJ() {
      var PP, JP, RP;
      if (NJ) return;
      (NJ = !0, HP(`renderer caps ${null!==(PP=oJ.caps)&&void 0!==PP?PP:"(not noted)"}; terrain fetch ${null!==(JP=oJ.fetch)&&void 0!==JP?JP:"(not noted)"}`), oJ.adrenoProbe) && HP(`adrenoProbe ${oJ.adrenoProbe} asked; in force (storage fetch only): ${null!==(RP=oJ.probe)&&void 0!==RP?RP:"(not noted)"}`);
      const AP = zP.H.context;
      if (AP) {
        for (const PP of function(PP) {
            var JP;
            const RP = [],
              AP = PP.getExtension("WEBGL_debug_renderer_info"),
              fP = AP ? PP.getParameter(AP.UNMASKED_VENDOR_WEBGL) : "(masked)",
              sP = AP ? PP.getParameter(AP.UNMASKED_RENDERER_WEBGL) : "(masked)";
            RP.push(`GL ${String(PP.getParameter(PP.VERSION))} | ${String(PP.getParameter(PP.SHADING_LANGUAGE_VERSION))} | ${String(PP.getParameter(PP.VENDOR))} / ${String(PP.getParameter(PP.RENDERER))}`), RP.push(`GL unmasked ${fP} / ${sP}`);
            const SP = [
              ["MAX_TEXTURE_SIZE", PP.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", PP.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", PP.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", PP.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", PP.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", PP.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", PP.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in PP && SP.push(["MAX_UNIFORM_BLOCK_SIZE", PP.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", PP.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", PP.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", PP.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), RP.push(`GL limits ${SP.map((JP=>{let[RP,AP]=JP;return`${RP} ${String(PP.getParameter(AP))}`})).join(", ")}`);
            const GP = (JP, RP) => {
              const AP = PP.getShaderPrecisionFormat(JP, PP.HIGH_FLOAT),
                fP = PP.getShaderPrecisionFormat(JP, PP.HIGH_INT);
              return `${RP} highp float ${AP?`${AP.rangeMin}/${AP.rangeMax}/${AP.precision}`:"?"} int ${fP?`${fP.rangeMin}/${fP.rangeMax}/${fP.precision}`:"?"}`
            };
            RP.push(`GL precision ${GP(PP.VERTEX_SHADER,"VS")}, ${GP(PP.FRAGMENT_SHADER,"FS")}`);
            const lP = PP.getContextAttributes();
            return RP.push(`GL context ${JSON.stringify(lP)} drawingBuffer ${PP.drawingBufferWidth}x${PP.drawingBufferHeight}${"drawingBufferFormat"in PP?` format 0x${Number(PP.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in PP?` ${String(PP.drawingBufferColorSpace)}`:""}`), RP.push(`GL extensions ${(null!==(JP=PP.getSupportedExtensions())&&void 0!==JP?JP:[]).join(" ")}`), RP
          }(AP)) HP(PP);
        ! function() {
          if (!zP.H.context) return;
          let PP = 0,
            JP = 0;
          for (const [RP, AP] of zP.O) !AP.gl.isContextLost() && AP.gl.isProgram(RP) && (JP++, AJ(AP.gl, RP, AP), null !== AP.terrain && PP++);
          HP(`programs: ${JP} live of ${zP.O.length} linked, ${PP} packed terrain; CPU page copies ${Math.round(zP.H.shadowBytes/1048576)} MiB (${zP.H.uncopied} over budget)`)
        }()
      }
    }

    function MJ(PP) {
      return cJ ??= async function(PP) {
        CJ(), "webgpu" === rJ ? (UJ(), "1" === oJ.slotCheck && HP("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), oJ.slotCheck = "1", await
          function(PP) {
            if (null !== xJ) return Promise.resolve();
            const JP = [];
            return xJ = JP, new Promise((RP => {
              setTimeout((() => {
                xJ = null, HP(`WebGPU draw ranges (${PP}): ${JP.length} terrain draws recorded in a second (first ${eP.f}; bundles replay without new ones)`);
                for (const PP of JP) HP(PP);
                RP()
              }), 1e3)
            }))
          }(PP), await async function() {
            if (await (0, GJ.m)(oJ, "slotCheck", ["1"], mJ, OJ), "1" === oJ.slotCheck) return void HP(`slot check: no answer in ${mJ} ms (only the storage fetch has one; a later answer logs on its own)`);
            UJ()
          }()) : await qP(PP);
        HP(`check (${PP}) done: bloxdDebug.save() downloads it all`)
      }(PP).catch((JP => {
        HP(`check (${PP}) failed: ${String(JP)}`)
      })).finally((() => {
        cJ = null
      })), cJ
    }

    function UJ() {
      void 0 !== oJ.slotCheck && "1" !== oJ.slotCheck && (HP(oJ.slotCheck), delete oJ.slotCheck)
    }

    function tJ() {
      const PP = PP => FJ ? (PP / FJ).toFixed(1) : "0",
        JP = function() {
          const PP = LJ;
          return LJ = {
            draws: 0,
            faces: 0
          }, PP
        }(),
        RP = function() {
          const PP = MP;
          return MP = {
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
          }, PP
        }(),
        AP = function() {
          const PP = UP;
          return UP = {
            buffer: 0,
            texture: 0
          }, PP
        }();
      UJ(), ("webgpu" === rJ ? JP.draws : RP.inst.draws + RP.tex.draws) > 0 && kJ();
      const fP = "webgpu" === rJ ? [`terrain ${PP(JP.draws)} draws ${PP(JP.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((PP => RP[PP].draws > 0)).map((JP => `${JP} ${PP(RP[JP].draws)} draws ${PP(RP[JP].faces)} faces a frame`));
      HP(`${FJ} frames: ${fP.join(", ")||"no draws"}; uploaded ${Math.round(AP.buffer/1024)} KiB to buffers, ${Math.round(AP.texture/1024)} KiB to data textures`), FJ = 0
    }
  },
  6679: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => SP,
      D: () => yP,
      F: () => ZP,
      H: () => nP,
      L: () => hP,
      O: () => LP,
      Q: () => sP,
      R: () => xP,
      V: () => HP,
      c: () => lP,
      e: () => wP,
      g: () => IP,
      i: () => AP,
      m: () => zP,
      o: () => GP,
      p: () => gP,
      r: () => jP,
      u: () => fP,
      v: () => vP,
      y: () => pP
    });
    const AP = {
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
      fP = "_vs2fs_location0";

    function sP(PP) {
      return PP.replace(`\nvec3 ${fP} = vec3(0);\n`, `\nout vec3 ${fP};\n`)
    }
    const SP = 0,
      GP = 4,
      lP = 6,
      wP = [0, 1, 2, 0, 2, 3],
      IP = 2048,
      gP = 4,
      jP = 256,
      vP = 64,
      yP = 268435456,
      zP = 65536,
      pP = /^#version [^\n]*\/\/ program (\S+)$/m;

    function xP(PP) {
      return null === PP.name ? `#${PP.id}` : `#${PP.id} ${PP.name}`
    }
    const LP = [],
      HP = new WeakMap,
      ZP = new WeakMap,
      nP = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let DP = 1;
    const TP = new WeakMap;

    function hP(PP) {
      if (null === PP) return 0;
      let JP = TP.get(PP);
      return void 0 === JP && (JP = DP++, TP.set(PP, JP)), JP
    }
  },
  6686: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      f: () => sP,
      h: () => SP,
      k: () => GP
    });
    var AP = RP(6693);
    const fP = 20,
      sP = 24,
      SP = Reflect.apply;

    function GP(PP, JP, RP) {
      if (!PP) return;
      const fP = PP[JP];
      if ("function" === typeof fP) {
        const sP = RP(fP);
        PP[JP] = sP, (0, AP.z)(sP, fP)
      }
    }
  },
  6699: (PP, JP, RP) => {
    function AP(PP) {
      if (null === PP) return "backend: none picked (no renderer build)";
      const JP = PP.adapter ? `${PP.adapter.vendor}/${PP.adapter.architecture}` : "none";
      return `backend ${PP.backend}: reason ${PP.reason}, source ${PP.source}, adapter ${JP}`
    }
    RP.d(JP, {
      d: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);