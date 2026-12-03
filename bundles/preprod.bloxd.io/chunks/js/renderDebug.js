export const id = 63;
export const ids = [63];
export const modules = {
  6260: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI
    });
    var WI = sI(30),
      QI = sI(35),
      TI = sI(1587),
      eI = sI(4371);
    const gI = 3e4,
      MI = 1e3;

    function OI() {
      return "visible" === document.visibilityState && "inGame" === WI.b.get("gameState") && (0, TI.y)()
    }

    function lI(II, RI) {
      (0, eI.z)() || function(II, RI, sI) {
        let WI = 0;
        const QI = setInterval((() => {
          RI() && (WI += MI, WI >= II && (clearInterval(QI), sI()))
        }), MI)
      }(gI, OI, (() => {
        RI().then((() => {
          II(`saved for the player after ${gI/1e3} s of play`), (0, eI.R)(), QI.m.QA("chat", {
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
  6257: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      installRenderDebug: () => BR,
      renderDebugPlayable: () => fR,
      startRenderDebug: () => tR,
      waitForDraw: () => YR
    });
    var WI = sI(2322),
      QI = sI(6260),
      TI = sI(4371);
    const eI = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function gI(II) {
      return 7 & II
    }

    function MI(II) {
      return II >>> 11 & 1
    }

    function OI(II) {
      return [1 + (II >>> 18 & 63), 1 + (II >>> 24 & 63)]
    }

    function lI(II, RI) {
      const [sI, , WI] = II, QI = gI(WI), TI = function(II, RI, sI) {
        return RI + (1 === (22 >>> II & 1) ? 4 - sI : sI) & 3
      }(QI, MI(WI), RI), eI = QI >>> 1, [lI, AI] = OI(sI), cI = 1 === TI || 2 === TI ? lI : 0, zI = TI >= 2 ? AI : 0, JI = [63 & sI, sI >>> 6 & 63, sI >>> 12 & 63];
      return JI[2 === eI ? 0 : 2] += cI, JI[1 === eI ? 0 : 1] += zI, JI[1] += function(II, RI, sI) {
        const WI = RI >>> 1 !== 1;
        return (WI ? sI >= 2 : 2 === RI) ? -(II >>> 12 & 15) / 16 : WI ? (II >>> 24 & 15) / 16 : 0
      }(WI, QI, TI), JI
    }

    function AI(II) {
      const RI = Math.max(...OI(II[0]));
      return 1 === RI ? "1" : RI <= 4 ? "2-4" : RI <= 16 ? "5-16" : "17-64"
    }
    const cI = 16;

    function zI(II) {
      let RI = 2166136261;
      for (let sI = 0; sI < II.length; sI++) RI = Math.imul(RI ^ II[sI], 16777619);
      return RI >>> 0
    }

    function JI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const WI = Math.max(0, RI - sI),
        QI = Math.min(II.length, RI + sI),
        TI = [];
      for (let eI = WI; eI < QI; eI++) {
        const sI = II[eI].toString(16).padStart(2, "0");
        TI.push(eI === RI ? `[${sI}]` : sI)
      }
      return TI.join(" ")
    }
    var qI = sI(6267);
    class XI {
      constructor(II, RI) {
        this.print = II, this.now = RI, this.shown = 0, this.GO = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.gA = [], this.dropped = 0
      }
      line(II) {
        const RI = this.now();
        if (RI - this.second >= 1e3 && (this.second = RI, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.GO++, void this.store(II);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${II} (the last line here: the rest go to bloxdDebug.save())` : II)
      }
      keep(II) {
        this.sections++, this.store(II)
      }
      store(II) {
        this.gA.push(`${new Date(Date.now()).toISOString()} ${II}`), this.gA.length > 2e4 && (this.gA.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.GO} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.gA].join("\n")
      }
    }
    let wI = null;

    function EI() {
      if (null === wI) {
        const II = new XI((II => {
          (0, TI.o)("render", II)
        }), (() => performance.now()));
        (0, TI.l)("render", (() => II.dump())), wI = II
      }
      return wI
    }

    function kI(II) {
      EI().line(II)
    }

    function bI(II) {
      EI().keep(II)
    }

    function xI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return II.length <= RI ? II : `${II.slice(0,RI)}... (${II.length-RI} more characters)`
    }

    function SI(II, RI, sI, WI, QI, TI) {
      const eI = qI.E.pendingCheck;
      if (null === eI) return;
      const gI = "undefined" !== typeof WebGL2RenderingContext && II instanceof WebGL2RenderingContext,
        MI = {
          gl: II,
          program: sI,
          call: WI,
          AX: QI,
          instances: TI,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (eI.draws.push(MI), gI) try {
        const WI = function(II) {
          const RI = [],
            sI = new Map,
            WI = Math.min(16, II.getParameter(qI.f.MAX_VERTEX_ATTRIBS));
          for (let QI = 0; QI < WI; QI++) {
            if (!II.getVertexAttrib(QI, qI.f.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const WI = II.getVertexAttrib(QI, qI.f.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              TI = II.getVertexAttribOffset(QI, qI.f.VERTEX_ATTRIB_ARRAY_POINTER),
              eI = II.getVertexAttrib(QI, qI.f.VERTEX_ATTRIB_ARRAY_STRIDE),
              gI = II.getVertexAttrib(QI, qI.f.VERTEX_ATTRIB_ARRAY_SIZE),
              MI = II.getVertexAttrib(QI, qI.f.VERTEX_ATTRIB_ARRAY_TYPE),
              OI = "VERTEX_ATTRIB_ARRAY_INTEGER" in II && II.getVertexAttrib(QI, qI.f.VERTEX_ATTRIB_ARRAY_INTEGER),
              lI = "VERTEX_ATTRIB_ARRAY_DIVISOR" in II ? II.getVertexAttrib(QI, qI.f.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            sI.set(QI, {
              buffer: WI,
              offset: TI,
              stride: eI
            }), RI.push(`@${QI} buf#${(0,qI.G)(WI)} +${TI} stride ${eI} ${gI}x0x${MI.toString(16)}${OI?" int":""} div ${lI}`)
          }
          return {
            lines: RI,
            byLocation: sI
          }
        }(II);
        if (MI.attributes = WI.lines, "inst" === sI.terrain) {
          const {
            group: QI,
            chunk: gI
          } = function(II, RI, sI) {
            const WI = RI.get(qI.b),
              QI = II.getVertexAttrib(qI.b, qI.f.CURRENT_VERTEX_ATTRIB),
              TI = WI ? `+${WI.offset}` : QI ? Array.from(QI).slice(0, 3).join(",") : "?";
            let eI = sI.groups.get(TI);
            return void 0 === eI && (eI = sI.groups.size, sI.groups.set(TI, eI)), {
              group: eI,
              chunk: TI
            }
          }(II, WI.byLocation, eI);
          MI.group = QI, MI.chunk = gI;
          for (const II of [qI.x, qI.h]) {
            var OI;
            const RI = null === (OI = WI.byLocation.get(II)) || void 0 === OI ? void 0 : OI.buffer;
            RI && MI.pages.push({
              kind: "buf",
              buffer: RI
            })
          }! function(II, RI, sI, WI, QI, TI, eI) {
            const gI = WI.get(qI.x),
              MI = eI.parts.get(TI);
            if (void 0 === MI && eI.parts.size >= qI.k) return;
            const OI = Math.min(QI, qI.r, qI.m - (null !== MI && void 0 !== MI ? MI : 0));
            if (null === gI || void 0 === gI || !gI.buffer || OI <= 0) return;
            const lI = HI(II, RI, sI);
            if (!lI) return;
            const AI = gI.stride || 12,
              cI = dI(II, gI.buffer, gI.offset, (OI - 1) * AI + 12),
              zI = new DataView(cI.buffer),
              JI = function(II, RI) {
                const sI = function(II) {
                    const RI = ZI.get(II);
                    if (void 0 !== RI && (null === RI || II.isProgram(RI))) return RI;
                    qI.E.inProbe = !0;
                    let sI = null;
                    try {
                      sI = pI(II, jI, nI, "fed", "the record feed")
                    } finally {
                      qI.E.inProbe = !1
                    }
                    return ZI.set(II, sI), sI
                  }(II),
                  WI = sI ? rI(II, sI, RI, (() => {
                    II.drawArraysInstanced(qI.f.POINTS, 0, 1, RI)
                  }), "decode probe input (the record feed)") : null;
                return WI ? new Uint32Array(WI.buffer) : null
              }(II, OI);
            JI || eI.fed.failed++;
            const XI = rI(II, lI, 4 * OI, (() => {
              II.drawArraysInstanced(qI.f.POINTS, 0, 4, OI)
            }));
            if (!XI) return;
            eI.parts.set(TI, (null !== MI && void 0 !== MI ? MI : 0) + OI);
            for (let qI = 0; qI < OI; qI++) {
              const II = qI * AI,
                RI = [zI.getUint32(II, !0), zI.getUint32(II + 4, !0), zI.getUint32(II + 8, !0)],
                sI = JI ? [JI[3 * qI], JI[3 * qI + 1], JI[3 * qI + 2]] : RI;
              JI && (eI.fed.records++, sI.some(((II, sI) => II !== RI[sI])) && (eI.fed.differing++, eI.fed.first.length < 8 && eI.fed.first.push(`part ${TI} instance ${qI}: fed ${sI.map(mI).join(" ")} buffer ${RI.map(mI).join(" ")}`)));
              for (let WI = 0; WI < 4; WI++) {
                const II = 3 * (4 * qI + WI);
                eI.vertices.push({
                  record: sI,
                  slot: WI,
                  group: TI,
                  gpu: [XI[II], XI[II + 1], XI[II + 2]]
                })
              }
            }
          }(II, RI, sI, WI.byLocation, TI, QI, eI)
        } else {
          const WI = LI(II, RI, 16),
            TI = LI(II, RI, 8);
          for (const II of [WI, TI]) II && MI.pages.push({
            kind: "tex",
            texture: II
          });
          WI && function(II, RI, sI, WI, QI, TI) {
            if (TI.parts.size >= qI.k) return;
            const eI = HI(II, RI, sI);
            if (!eI) return;
            let gI = 6 * qI.m;
            const MI = [];
            for (const [zI, JI] of QI) {
              const II = Math.min(JI, gI, Math.max(6, 6 * Math.floor(qI.m / QI.length)));
              II > 0 && (MI.push([zI, II]), gI -= II)
            }
            const OI = MI.reduce(((II, RI) => {
                let [, sI] = RI;
                return II + sI
              }), 0),
              lI = rI(II, eI, OI, (() => {
                for (const [RI, sI] of MI) II.drawArrays(qI.f.POINTS, RI, sI)
              }));
            if (!lI) return;
            let AI = 0;
            for (const [zI, JI] of MI) {
              const RI = Math.floor(zI / 6),
                sI = Math.floor((zI + JI - 1) / 6) - RI + 1,
                QI = CI(II, WI, qI.e, RI, sI);
              for (let II = zI; II < zI + JI; II++, AI++) {
                var cI;
                const sI = 4 * (Math.floor(II / 6) - RI),
                  WI = [QI[sI], QI[sI + 1], QI[sI + 2]];
                TI.parts.set(QI[sI + 3], (null !== (cI = TI.parts.get(QI[sI + 3])) && void 0 !== cI ? cI : 0) + (II % 6 === 0 ? 1 : 0)), TI.vertices.push({
                  record: WI,
                  slot: qI.c[II % 6],
                  group: QI[sI + 3],
                  gpu: [lI[3 * AI], lI[3 * AI + 1], lI[3 * AI + 2]]
                })
              }
            }
          }(II, RI, sI, WI, QI, eI)
        }
      } catch (lI) {
        kI(`decode probe failed on program ${(0,qI.L)(sI)}: ${String(lI)}`)
      }
    }

    function HI(II, RI, sI) {
      if (void 0 !== sI.probe) return sI.probe && vI(II, RI, sI.probe), sI.probe;
      sI.probe = null, qI.E.inProbe = !0;
      try {
        sI.probe = function(II, RI) {
          return pI(II, (0, qI.I)(RI.vertex), RI.fragment, qI.q, `program ${(0,qI.L)(RI)}'s twin`)
        }(II, sI)
      } finally {
        qI.E.inProbe = !1
      }
      return sI.probe && vI(II, RI, sI.probe), sI.probe
    }

    function pI(II, RI, sI, WI, QI) {
      const TI = [II.createShader(qI.f.VERTEX_SHADER), II.createShader(qI.f.FRAGMENT_SHADER)],
        eI = II.createProgram();
      if (!eI || !TI[0] || !TI[1]) return null;
      II.shaderSource(TI[0], RI), II.shaderSource(TI[1], sI);
      for (const MI of TI) II.compileShader(MI), II.attachShader(eI, MI);
      II.transformFeedbackVaryings(eI, [WI], qI.f.INTERLEAVED_ATTRIBS), II.linkProgram(eI);
      for (const MI of TI) II.deleteShader(MI);
      var gI;
      return II.getProgramParameter(eI, qI.f.LINK_STATUS) ? eI : (kI(`decode probe: ${QI} failed to link: ${xI(null!==(gI=II.getProgramInfoLog(eI))&&void 0!==gI?gI:"",300)}`), II.deleteProgram(eI), null)
    }

    function vI(II, RI, sI) {
      const WI = II.getProgramParameter(RI, qI.f.ACTIVE_UNIFORM_BLOCKS);
      for (let gI = 0; gI < WI; gI++) {
        const WI = II.getActiveUniformBlockName(RI, gI),
          QI = null === WI ? qI.f.INVALID_INDEX : II.getUniformBlockIndex(sI, WI);
        QI !== qI.f.INVALID_INDEX && II.uniformBlockBinding(sI, QI, II.getActiveUniformBlockParameter(RI, gI, qI.f.UNIFORM_BLOCK_BINDING))
      }
      const QI = II.getParameter(qI.f.CURRENT_PROGRAM);
      II.useProgram(sI);
      const TI = II.getProgramParameter(RI, qI.f.ACTIVE_UNIFORMS),
        eI = II.getActiveUniforms(RI, [...Array(TI).keys()], qI.f.UNIFORM_BLOCK_INDEX);
      for (let gI = 0; gI < TI; gI++) {
        const WI = II.getActiveUniform(RI, gI);
        if (!WI || -1 !== eI[gI]) continue;
        const QI = WI.name.replace(/\[0\]$/, "");
        for (let TI = 0; TI < WI.size; TI++) {
          const eI = WI.size > 1 ? `${QI}[${TI}]` : WI.name,
            gI = II.getUniformLocation(RI, eI),
            MI = II.getUniformLocation(sI, eI);
          gI && MI && KI(II, MI, WI.type, II.getUniform(RI, gI))
        }
      }
      II.useProgram(QI)
    }

    function KI(II, RI, sI, WI) {
      const QI = ArrayBuffer.isView(WI) ? Array.from(WI) : [Number(WI)];
      switch (sI) {
        case qI.f.FLOAT:
          return void II.uniform1f(RI, QI[0]);
        case qI.f.FLOAT_VEC2:
          return void II.uniform2fv(RI, QI);
        case qI.f.FLOAT_VEC3:
          return void II.uniform3fv(RI, QI);
        case qI.f.FLOAT_VEC4:
          return void II.uniform4fv(RI, QI);
        case qI.f.FLOAT_MAT3:
          return void II.uniformMatrix3fv(RI, !1, QI);
        case qI.f.FLOAT_MAT4:
          return void II.uniformMatrix4fv(RI, !1, QI);
        case qI.f.UNSIGNED_INT:
          return void II.uniform1ui(RI, QI[0]);
        case qI.f.UNSIGNED_INT_VEC2:
          return void II.uniform2uiv(RI, QI);
        case qI.f.UNSIGNED_INT_VEC3:
          return void II.uniform3uiv(RI, QI);
        case qI.f.UNSIGNED_INT_VEC4:
          return void II.uniform4uiv(RI, QI);
        case qI.f.INT_VEC2:
          return void II.uniform2iv(RI, QI);
        case qI.f.INT_VEC3:
          return void II.uniform3iv(RI, QI);
        case qI.f.INT_VEC4:
          return void II.uniform4iv(RI, QI);
        default:
          II.uniform1i(RI, QI[0])
      }
    }

    function rI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const TI = II.getParameter(qI.f.CURRENT_PROGRAM),
        eI = II.getParameter(qI.f.TRANSFORM_FEEDBACK_BINDING),
        gI = II.getParameter(qI.f.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        MI = II.getParameter(qI.f.COPY_READ_BUFFER_BINDING),
        OI = II.isEnabled(qI.f.RASTERIZER_DISCARD),
        lI = II.createTransformFeedback(),
        AI = II.createBuffer();
      qI.E.inProbe = !0;
      try {
        const TI = II.getError();
        TI !== qI.f.NO_ERROR && kI(`GL error 0x${TI.toString(16)} pending before the decode probe (the renderer's)`), II.useProgram(RI), II.bindTransformFeedback(qI.f.TRANSFORM_FEEDBACK, lI), II.bindBuffer(qI.f.TRANSFORM_FEEDBACK_BUFFER, AI), II.bufferData(qI.f.TRANSFORM_FEEDBACK_BUFFER, 12 * sI, qI.f.STREAM_READ), II.bindBufferBase(qI.f.TRANSFORM_FEEDBACK_BUFFER, 0, AI), II.enable(qI.f.RASTERIZER_DISCARD), II.beginTransformFeedback(qI.f.POINTS), WI(), II.endTransformFeedback(), II.bindBufferBase(qI.f.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const eI = II.getError();
        if (eI !== qI.f.NO_ERROR) return kI(`${QI}: GL error 0x${eI.toString(16)} on the feedback draw`), null;
        const gI = new Float32Array(3 * sI);
        return II.bindBuffer(qI.f.COPY_READ_BUFFER, AI), II.getBufferSubData(qI.f.COPY_READ_BUFFER, 0, gI), gI
      } finally {
        OI || II.disable(qI.f.RASTERIZER_DISCARD), II.bindTransformFeedback(qI.f.TRANSFORM_FEEDBACK, eI), II.bindBuffer(qI.f.TRANSFORM_FEEDBACK_BUFFER, gI), II.bindBuffer(qI.f.COPY_READ_BUFFER, MI), II.deleteTransformFeedback(lI), II.deleteBuffer(AI), II.useProgram(TI), qI.E.inProbe = !1
      }
    }

    function dI(II, RI, sI, WI) {
      const QI = II.getParameter(qI.f.COPY_READ_BUFFER_BINDING),
        TI = new Uint8Array(WI);
      return II.bindBuffer(qI.f.COPY_READ_BUFFER, RI), II.getBufferSubData(qI.f.COPY_READ_BUFFER, sI, TI), II.bindBuffer(qI.f.COPY_READ_BUFFER, QI), TI
    }
    const jI = `#version 300 es\nlayout(location = ${qI.x}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      nI = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      ZI = new WeakMap;

    function LI(II, RI, sI) {
      const WI = II.getProgramParameter(RI, qI.f.ACTIVE_UNIFORMS),
        QI = II.getParameter(qI.f.ACTIVE_TEXTURE);
      try {
        for (let QI = 0; QI < WI; QI++) {
          const WI = II.getActiveUniform(RI, QI);
          if ((null === WI || void 0 === WI ? void 0 : WI.type) !== qI.f.UNSIGNED_INT_SAMPLER_2D) continue;
          const TI = II.getUniformLocation(RI, WI.name),
            eI = TI ? II.getUniform(RI, TI) : -1;
          if (eI < 0) continue;
          II.activeTexture(qI.f.TEXTURE0 + eI);
          const gI = II.getParameter(qI.f.TEXTURE_BINDING_2D);
          if (gI && qI.A.get(gI) === sI) return gI
        }
        return null
      } finally {
        II.activeTexture(QI)
      }
    }

    function CI(II, RI, sI, WI, QI) {
      const TI = new Uint32Array(4 * QI),
        eI = II.getParameter(qI.f.READ_FRAMEBUFFER_BINDING),
        gI = II.createFramebuffer();
      II.bindFramebuffer(qI.f.READ_FRAMEBUFFER, gI), II.framebufferTexture2D(qI.f.READ_FRAMEBUFFER, qI.f.COLOR_ATTACHMENT0, qI.f.TEXTURE_2D, RI, 0);
      try {
        let RI = 0;
        for (; RI < QI;) {
          const eI = WI + RI,
            gI = eI % sI,
            MI = Math.min(QI - RI, sI - gI);
          II.readPixels(gI, Math.floor(eI / sI), MI, 1, qI.f.RGBA_INTEGER, qI.f.UNSIGNED_INT, TI.subarray(4 * RI, 4 * (RI + MI))), RI += MI
        }
      } finally {
        II.bindFramebuffer(qI.f.READ_FRAMEBUFFER, eI), II.deleteFramebuffer(gI)
      }
      return TI
    }

    function FI(II, RI, sI) {
      let WI = 0,
        QI = 0;
      for (let MI = 0; MI < RI.bytes.length; MI += qI.g) {
        WI++;
        const II = Math.min(MI + qI.g, RI.bytes.length);
        zI(RI.bytes.subarray(MI, II)) !== zI(sI.subarray(MI, II)) && QI++
      }
      const TI = `${II} ${RI.bytes.length} B cpu ${zI(RI.bytes).toString(16)} gpu ${zI(sI).toString(16)}, ${QI}/${WI} blocks differ${RI.missed?`, ${RI.missed} GPU-side writes uncopied`:""}`;
      if (0 === QI) return TI;
      const {
        count: eI,
        offsets: gI
      } = function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const WI = Math.min(II.length, RI.length);
        let QI = Math.abs(II.length - RI.length);
        const TI = [];
        for (let eI = 0; eI < WI; eI++) II[eI] !== RI[eI] && (QI++, TI.length < sI && TI.push(eI));
        return {
          count: QI,
          offsets: TI
        }
      }(RI.bytes, sI);
      return bI([`${TI}: ${eI} bytes differ`, ...gI.map((II => `  +${II}: cpu ${JI(RI.bytes,II)} | gpu ${JI(sI,II)}`))].join("\n")), `${TI}: ${eI} bytes differ, first at ${gI.join(", ")} (context in the saved file)`
    }

    function iI(II) {
      if (0 === II.vertices.length) return void kI(`decode probe (${II.reason}): no terrain draw probed (${II.draws.length} seen)`);
      const RI = function(II) {
          const RI = new Map;
          for (const WI of II) {
            const II = RI.get(WI.group);
            II ? II.push(WI) : RI.set(WI.group, [WI])
          }
          const sI = {
            vertices: II.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [WI, QI] of RI) {
            const II = new Map,
              RI = QI.map((RI => {
                const sI = lI(RI.record, RI.slot),
                  WI = [RI.gpu[0] - sI[0], RI.gpu[1] - sI[1], RI.gpu[2] - sI[2]],
                  QI = WI.map((II => Math.round(64 * II))).join(","),
                  TI = II.get(QI);
                return TI ? TI.count++ : II.set(QI, {
                  count: 1,
                  offset: WI
                }), sI
              }));
            let TI = [0, 0, 0],
              eI = 0;
            for (const sI of II.values()) sI.count > eI && (eI = sI.count, TI = sI.offset);
            sI.translations.set(WI, TI), QI.forEach(((II, WI) => {
              var QI;
              const eI = [RI[WI][0] + TI[0], RI[WI][1] + TI[1], RI[WI][2] + TI[2]];
              if (eI.every(((RI, sI) => {
                  return WI = II.gpu[sI], QI = RI, Math.abs(WI - QI) <= Math.max(.001, 1e-6 * Math.abs(QI));
                  var WI, QI
                }))) return;
              sI.mismatches++, sI.byDirection[gI(II.record[2])]++, sI.byDiagonal[MI(II.record[2])]++;
              const OI = AI(II.record);
              sI.byBand[OI] = (null !== (QI = sI.byBand[OI]) && void 0 !== QI ? QI : 0) + 1, sI.first.length < cI && sI.first.push({
                ...II,
                expected: eI
              })
            }))
          }
          return sI
        }(II.vertices),
        sI = RI.byDirection.map(((II, RI) => II ? `${eI[RI]} ${II}` : "")).filter(Boolean).join(" "),
        WI = Object.entries(RI.byBand).map((II => {
          let [RI, sI] = II;
          return `${RI}: ${sI}`
        })).join(" ");
      if (kI(`decode probe (${II.reason}): ${RI.mismatches}/${RI.vertices} vertices differ from the CPU decode over ${II.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (RI.mismatches ? ` by direction [${sI}] diagonal [0: ${RI.byDiagonal[0]} 1: ${RI.byDiagonal[1]}] extent [${WI}]` : "")), II.fed.records > 0 || II.fed.failed > 0) {
        kI(`decode probe input: ${II.fed.differing}/${II.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (II.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (II.fed.failed ? `; the feed failed on ${II.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const RI of II.fed.first) kI(`  ${RI}`)
      }
      for (const QI of RI.first) {
        const [II, RI, sI] = QI.record;
        kI(`  mismatch part ${QI.group} r0 ${II.toString(16)} r1 ${RI.toString(16)} r2 ${sI.toString(16)} slot ${QI.slot} (${eI[gI(sI)]}): expected ${QI.expected.map(VI).join(",")} gpu ${QI.gpu.map(VI).join(",")}`)
      }
      bI(`decode probe translations: ${[...RI.translations].map((II=>{let[RI,sI]=II;return`${RI}: ${sI.map(VI).join(",")}`})).join("; ")}`)
    }

    function mI(II) {
      return II.toString(16)
    }

    function VI(II) {
      return Number.isInteger(II) ? String(II) : II.toFixed(3)
    }

    function DI(II) {
      return null !== qI.E.pendingCheck ? Promise.resolve() : new Promise((RI => {
        let sI = !1;
        const WI = {
          reason: II,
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
        qI.E.pendingCheck = WI;
        const QI = () => {
            qI.E.pendingCheck = null;
            try {
              ! function(II) {
                kI(`draw ranges (${II.reason}): ${II.terrainDraws} terrain draws in the frame, the first ${II.draws.length} here`);
                for (const RI of II.draws) {
                  const II = RI.AX.slice(0, 8).map((II => {
                      let [RI, sI] = II;
                      return `${RI}+${sI}`
                    })).join(" "),
                    sI = RI.AX.length > 8 ? ` (+${RI.AX.length-8} ranges)` : "";
                  kI(`  ${(0,qI.L)(RI.program)} ${RI.program.terrain} ${RI.call} ${II}${sI} x${RI.instances}${RI.group>=0?` part ${RI.group} chunk ${RI.chunk}`:""} | ${RI.attributes.join(" | ")}`)
                }
              }(WI), iI(WI);
              WI.draws.some((II => "undefined" !== typeof WebGL2RenderingContext && II.gl instanceof WebGL2RenderingContext)) || 0 === WI.draws.length ? function(II) {
                const RI = [],
                  sI = new Map;
                for (const WI of II)
                  if ("undefined" !== typeof WebGL2RenderingContext && WI.gl instanceof WebGL2RenderingContext)
                    for (const II of WI.pages) sI.set("buf" === II.kind ? II.buffer : II.texture, {
                      page: II,
                      gl: WI.gl
                    });
                for (const [WI, {
                    page: QI,
                    gl: TI
                  }] of sI) {
                  const II = qI.P.get(WI);
                  if (!II) {
                    RI.push(`${QI.kind}#${(0,qI.G)(WI)}: no CPU copy (${qI.E.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === QI.kind) {
                    RI.push(FI(`buf#${II.id}`, II, dI(TI, QI.buffer, 0, II.bytes.length)));
                    continue
                  }
                  const sI = CI(TI, QI.texture, II.width, 0, II.width * II.height),
                    eI = 16 === II.texelBytes ? new Uint8Array(sI.buffer) : new Uint8Array(new Uint16Array(sI).buffer);
                  RI.push(FI(`tex#${II.id} (${16===II.texelBytes?"records":"light"})`, II, eI))
                }
                for (const WI of RI) kI(`page readback ${WI}`)
              }(WI.draws) : kI("page readback: none on WebGL1 (no buffer readback)")
            } catch (II) {
              kI(`check failed: ${String(II)}`)
            }
            RI()
          },
          TI = () => {
            if (WI.draws.length > 0 && !sI) return sI = !0, void setTimeout(QI, 0);
            sI || requestAnimationFrame(TI)
          };
        requestAnimationFrame(TI), setTimeout((() => {
          sI || (sI = !0, QI())
        }), 5e3)
      }))
    }
    var BI = sI(6271);
    let tI = !1;
    const fI = new WeakMap,
      YI = new WeakMap,
      UI = new WeakMap,
      GI = {
        gl: 0,
        lost: 0
      };
    let uI = {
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
      NI = {
        buffer: 0,
        texture: 0
      },
      aI = 0;

    function oI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (II instanceof ArrayBuffer) return new Uint8Array(II, RI, sI || void 0);
      if (!ArrayBuffer.isView(II)) return null;
      const WI = "BYTES_PER_ELEMENT" in II ? II.BYTES_PER_ELEMENT : 1,
        QI = II.byteOffset + RI * WI,
        TI = sI ? sI * WI : II.byteLength - RI * WI;
      return new Uint8Array(II.buffer, QI, Math.max(0, TI))
    }

    function PI(II, RI) {
      const sI = function(II) {
        switch (II) {
          case qI.f.ARRAY_BUFFER:
            return qI.f.ARRAY_BUFFER_BINDING;
          case qI.f.ELEMENT_ARRAY_BUFFER:
            return qI.f.ELEMENT_ARRAY_BUFFER_BINDING;
          case qI.f.COPY_READ_BUFFER:
            return qI.f.COPY_READ_BUFFER_BINDING;
          case qI.f.COPY_WRITE_BUFFER:
            return qI.f.COPY_WRITE_BUFFER_BINDING;
          case qI.f.UNIFORM_BUFFER:
            return qI.f.UNIFORM_BUFFER_BINDING;
          case qI.f.PIXEL_UNPACK_BUFFER:
            return qI.f.PIXEL_UNPACK_BUFFER_BINDING;
          case qI.f.TRANSFORM_FEEDBACK_BUFFER:
            return qI.f.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(RI);
      return sI ? II.getParameter(sI) : null
    }

    function yI(II) {
      const RI = qI.P.get(II);
      RI && (qI.E.shadowBytes -= RI.bytes.length, qI.P.delete(II))
    }

    function hI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      yI(II), qI.E.shadowBytes + RI > qI.z ? qI.E.uncopied++ : (qI.E.shadowBytes += RI, qI.P.set(II, {
        id: (0, qI.G)(II),
        bytes: new Uint8Array(RI),
        width: sI,
        height: WI,
        texelBytes: QI,
        missed: 0
      }))
    }

    function IR(II, RI) {
      for (const sI of ["deleteBuffer", "deleteTexture"])(0, BI.k)(II, sI, (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return sI[0] && yI(sI[0]), (0, BI.j)(II, this, sI)
      }));
      (0, BI.k)(II, "shaderSource", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return sI[0] && "string" === typeof sI[1] && fI.set(sI[0], sI[1]), (0, BI.j)(II, this, sI)
      })), (0, BI.k)(II, "attachShader", (II => function() {
        for (var RI, sI = arguments.length, WI = new Array(sI), QI = 0; QI < sI; QI++) WI[QI] = arguments[QI];
        const TI = WI[0],
          eI = null !== (RI = YI.get(TI)) && void 0 !== RI ? RI : [];
        return eI.push(WI[1]), YI.set(TI, eI), (0, BI.j)(II, this, WI)
      })), (0, BI.k)(II, "linkProgram", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = (0, BI.j)(II, this, sI);
        return qI.E.inProbe || function(II, RI) {
          var sI, WI, QI;
          "undefined" !== typeof HTMLCanvasElement && II.canvas instanceof HTMLCanvasElement && function(II) {
            if (eR.has(II)) return;
            eR.add(II);
            for (const RI of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) II.addEventListener(RI, (II => {
              GI.lost < BI.b && (GI.lost++, kI(`${RI}${"statusMessage"in II?`: ${String(II.statusMessage)}`:""}`))
            }))
          }(II.canvas);
          qI.E.context ??= II;
          const TI = null !== (sI = YI.get(RI)) && void 0 !== sI ? sI : [];
          let eI = "",
            gI = "";
          for (const lI of TI) {
            var MI;
            const II = null !== (MI = fI.get(lI)) && void 0 !== MI ? MI : "";
            /\bgl_Position\b/.test(II) ? eI = II : gI = II
          }
          const OI = {
            id: (0, qI.G)(RI),
            name: null !== (WI = null === (QI = qI.t.exec(eI)) || void 0 === QI ? void 0 : QI[1]) && void 0 !== WI ? WI : null,
            gl: II,
            vertex: eI,
            fragment: gI,
            terrain: sR(eI),
            checked: !1,
            firstDraw: !1
          };
          if (UI.set(RI, OI), qI.H.push([RI, OI]), null !== OI.terrain) {
            const RI = TI.map((RI => {
              var sI;
              return null !== (sI = II.getShaderInfoLog(RI)) && void 0 !== sI ? sI : ""
            })).filter((II => "" !== II.trim()));
            RI.length > 0 && bI(`program ${(0,qI.L)(OI)} (${OI.terrain}) shader logs:\n${xI(RI.join("\n"))}`)
          }
        }(this, sI[0]), QI
      })), (0, BI.k)(II, "bufferData", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = (0, BI.j)(II, this, sI);
        if (!qI.E.inProbe) {
          const II = PI(this, sI[0]);
          if (II) {
            var TI, eI, gI;
            const RI = "number" === typeof sI[1] ? null : oI(sI[1], null !== (TI = sI[3]) && void 0 !== TI ? TI : 0, null !== (eI = sI[4]) && void 0 !== eI ? eI : 0);
            var MI;
            if (hI(II, "number" === typeof sI[1] ? sI[1] : null !== (gI = null === RI || void 0 === RI ? void 0 : RI.length) && void 0 !== gI ? gI : 0), RI) null === (MI = qI.P.get(II)) || void 0 === MI || MI.bytes.set(RI)
          }
        }
        return QI
      })), (0, BI.k)(II, "bufferSubData", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = (0, BI.j)(II, this, sI);
        if (!qI.E.inProbe) {
          var TI, eI;
          const II = PI(this, sI[0]),
            RI = II ? qI.P.get(II) : void 0,
            WI = oI(sI[2], null !== (TI = sI[3]) && void 0 !== TI ? TI : 0, null !== (eI = sI[4]) && void 0 !== eI ? eI : 0);
          if (RI && WI) {
            const II = sI[1];
            RI.bytes.set(WI.subarray(0, Math.max(0, RI.bytes.length - II)), II), RR("buffer", RI, II, WI.length)
          }
        }
        return QI
      })), RI && ((0, BI.k)(II, "copyBufferSubData", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = (0, BI.j)(II, this, sI);
        if (!qI.E.inProbe) {
          const [II, RI, WI, QI, TI] = sI, eI = PI(this, II), gI = PI(this, RI), MI = eI ? qI.P.get(eI) : void 0, OI = gI ? qI.P.get(gI) : void 0;
          OI && (MI ? OI.bytes.set(MI.bytes.slice(WI, WI + TI), QI) : OI.missed++)
        }
        return QI
      })), (0, BI.k)(II, "texStorage2D", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = (0, BI.j)(II, this, sI),
          [, , TI, eI, gI] = sI;
        if (!qI.E.inProbe && (TI === qI.f.RGBA32UI || TI === qI.f.RGBA16UI)) {
          const II = this.getParameter(qI.f.TEXTURE_BINDING_2D),
            RI = TI === qI.f.RGBA32UI ? 16 : 8;
          II && (qI.A.set(II, RI), hI(II, eI * gI * RI, eI, gI, RI))
        }
        return QI
      })), (0, BI.k)(II, "texSubImage2D", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = (0, BI.j)(II, this, sI);
        return !qI.E.inProbe && sI.length >= 9 && sI[0] === qI.f.TEXTURE_2D && 0 === sI[1] && function(II, RI) {
          var sI;
          const WI = II.getParameter(qI.f.TEXTURE_BINDING_2D),
            QI = WI ? qI.P.get(WI) : void 0;
          if (!QI) return;
          const [, , TI, eI, gI, MI] = RI;
          let OI = oI(RI[8], null !== (sI = RI[9]) && void 0 !== sI ? sI : 0);
          if (null === OI && "number" === typeof RI[8]) {
            const sI = PI(II, qI.f.PIXEL_UNPACK_BUFFER),
              WI = sI ? qI.P.get(sI) : void 0;
            OI = WI ? WI.bytes.subarray(RI[8]) : null
          }
          if (null === OI) return void QI.missed++;
          const lI = II.getParameter(qI.f.UNPACK_ROW_LENGTH) || gI,
            AI = II.getParameter(qI.f.UNPACK_SKIP_ROWS),
            cI = II.getParameter(qI.f.UNPACK_SKIP_PIXELS),
            zI = QI.texelBytes;
          for (let JI = 0; JI < MI; JI++) {
            const II = ((AI + JI) * lI + cI) * zI,
              RI = ((eI + JI) * QI.width + TI) * zI;
            QI.bytes.set(OI.subarray(II, II + gI * zI), RI)
          }
          RR("texture", QI, (eI * QI.width + TI) * zI, gI * MI * zI)
        }(this, sI), QI
      })), (0, BI.k)(II, "copyTexSubImage2D", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = sI[0] === qI.f.TEXTURE_2D ? this.getParameter(qI.f.TEXTURE_BINDING_2D) : null,
          TI = QI ? qI.P.get(QI) : void 0;
        return TI && TI.missed++, (0, BI.j)(II, this, sI)
      })));
      for (const sI of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, BI.k)(II, sI, (II => function() {
        for (var RI = arguments.length, WI = new Array(RI), QI = 0; QI < RI; QI++) WI[QI] = arguments[QI];
        const TI = (0, BI.j)(II, this, WI);
        return qI.E.inProbe || QR(this, sI, WI), TI
      }));
      (0, BI.k)(II, "getExtension", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        const QI = (0, BI.j)(II, this, sI);
        return QI && "object" === typeof QI && function(II, RI, sI) {
          const WI = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(RI in WI) || sI.bloxdRenderDebug) return;
          sI.bloxdRenderDebug = !0;
          for (const QI of WI[RI]) {
            const RI = sI[QI];
            "function" === typeof RI && (sI[QI] = function() {
              for (var WI = arguments.length, TI = new Array(WI), eI = 0; eI < WI; eI++) TI[eI] = arguments[eI];
              const gI = (0, BI.j)(RI, sI, TI);
              return qI.E.inProbe || QR(II, QI, TI), gI
            })
          }
        }(this, sI[0], QI), QI
      }))
    }

    function RR(II, RI, sI, WI) {
      NI[II] += WI, aI < 32 && RI.bytes.length >= 1 << 20 && (aI++, bI(`upload ${II} #${RI.id} +${sI} ${WI} B`))
    }

    function sR(II) {
      if (!II.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(II) || /in uvec3 _p2vs_location0\b/.test(II) ? "inst" : "tex"
    }

    function WR(II, RI, sI) {
      var WI;
      if (sI.checked) return;
      sI.checked = !0;
      const QI = II.getProgramParameter(RI, qI.f.LINK_STATUS),
        TI = (null !== (WI = II.getProgramInfoLog(RI)) && void 0 !== WI ? WI : "").trim();
      var eI;
      null === sI.terrain && QI || (kI(`program ${(0,qI.L)(sI)} ${null!==(eI=sI.terrain)&&void 0!==eI?eI:"other"} link ${QI?"ok":"FAILED"}${TI?`: ${xI(TI,300)}`:""}`), TI && bI(`program ${(0,qI.L)(sI)} link log:\n${xI(TI)}`))
    }

    function QR(II, RI, sI) {
      var WI;
      const QI = II.getParameter(qI.f.CURRENT_PROGRAM),
        TI = QI ? UI.get(QI) : void 0;
      if (!QI || !TI) return;
      const eI = null !== (WI = TI.terrain) && void 0 !== WI ? WI : "other",
        {
          AX: gI,
          instances: MI
        } = function(II, RI) {
          switch (II) {
            case "drawArrays":
              return {
                AX: [
                  [RI[1], RI[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                AX: [
                  [RI[1], RI[2]]
                ], instances: RI[3]
              };
            case "drawElements":
              return {
                AX: [
                  [0, RI[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                AX: [
                  [0, RI[1]]
                ], instances: RI[4]
              };
            case "multiDrawArraysWEBGL": {
              const II = RI[1],
                sI = RI[3],
                WI = RI[2],
                QI = RI[4],
                TI = [];
              for (let eI = 0; eI < RI[5]; eI++) TI.push([II[WI + eI], sI[QI + eI]]);
              return {
                AX: TI,
                instances: 1
              }
            }
            default:
              return {
                AX: [], instances: 0
              }
          }
        }(RI, sI),
        OI = "inst" === TI.terrain ? MI : gI.reduce(((II, RI) => {
          let [, sI] = RI;
          return II + sI
        }), 0) / 6;
      if (uI[eI].draws++, uI[eI].faces += OI, null === TI.terrain) return;
      if (qI.E.context = II, !TI.firstDraw) {
        TI.firstDraw = !0, WR(II, QI, TI), TR || (TR = !0, kI(function(II) {
          var RI;
          const sI = II.getParameter(qI.f.DEPTH_FUNC),
            WI = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let QI = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in II && II.getParameter(qI.f.DRAW_FRAMEBUFFER_BINDING)) {
            const RI = II;
            QI = RI.getFramebufferAttachmentParameter(qI.f.DRAW_FRAMEBUFFER, qI.f.DEPTH_ATTACHMENT, qI.f.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(RI.getFramebufferAttachmentParameter(qI.f.DRAW_FRAMEBUFFER,qI.f.DEPTH_ATTACHMENT,qI.f.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(RI.getFramebufferAttachmentParameter(qI.f.DRAW_FRAMEBUFFER,qI.f.DEPTH_ATTACHMENT,qI.f.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const TI = II.getParameter(qI.f.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(RI=WI[sI])&&void 0!==RI?RI:`0x${sI.toString(16)}`} clear ${TI}${516===sI||518===sI?" (reverse-Z)":""}, samples ${String(II.getParameter(qI.f.SAMPLES))}, ${QI}`
        }(II)));
        const sI = II.getError();
        sI !== qI.f.NO_ERROR && GI.gl < BI.b && (GI.gl++, kI(`GL error 0x${sI.toString(16)} after program ${(0,qI.L)(TI)}'s first terrain draw (${RI})`))
      }
      const lI = qI.E.pendingCheck;
      null !== lI && (lI.terrainDraws++, lI.draws.length < BI.f && SI(II, QI, TI, RI, gI, MI))
    }
    let TR = !1;
    const eR = new WeakSet;
    var gR = sI(6011),
      MR = sI(6289);
    const OR = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let lR = !1;
    const AR = new WeakSet,
      cR = new WeakMap,
      zR = new WeakMap,
      JR = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let qR = 0,
      XR = !1,
      wR = null,
      ER = {
        draws: 0,
        faces: 0
      };

    function kR(II) {
      const RI = globalThis[II];
      return null === RI || void 0 === RI ? void 0 : RI.prototype
    }

    function bR(II) {
      return II && "function" === typeof II[Symbol.iterator] ? [...II].sort().join(" ") : ""
    }

    function xR(II, RI) {
      const sI = null !== II && void 0 !== II ? II : {},
        WI = null !== RI && void 0 !== RI ? RI : Object.keys(Object.getPrototypeOf(sI)).concat(Object.keys(sI));
      return [...new Set(WI)].filter((II => "number" === typeof sI[II])).map((II => `${II} ${String(sI[II])}`)).join(", ")
    }

    function SR(II, RI) {
      var sI;
      const WI = null !== (sI = RI.vertex) && void 0 !== sI ? sI : {};
      if (WI.module && AR.has(WI.module)) {
        var QI;
        const sI = String(null !== (QI = WI.entryPoint) && void 0 !== QI ? QI : "");
        if (sI.startsWith("vs_packed") && cR.set(II, sI), !XR) {
          var TI, eI, gI, MI, OI;
          XR = !0;
          const II = null !== (TI = RI.depthStencil) && void 0 !== TI ? TI : {},
            WI = null !== (eI = RI.multisample) && void 0 !== eI ? eI : {},
            QI = String(null !== (gI = II.depthCompare) && void 0 !== gI ? gI : "");
          kI(`WebGPU terrain pipeline ${sI}: depth ${String(null!==(MI=II.format)&&void 0!==MI?MI:"none")} ${QI}${QI.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(OI=WI.count)&&void 0!==OI?OI:1)}`)
        }
      }
    }

    function HR(II) {
      (0, BI.k)(II, "setPipeline", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return zR.set(this, sI[0]), (0, BI.j)(II, this, sI)
      }));
      for (const RI of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, BI.k)(II, RI, (II => function() {
        const sI = zR.get(this),
          WI = sI ? cR.get(sI) : void 0;
        for (var QI = arguments.length, TI = new Array(QI), eI = 0; eI < QI; eI++) TI[eI] = arguments[eI];
        return void 0 !== WI && pR(RI, WI, TI), (0, BI.j)(II, this, TI)
      }))
    }

    function pR(II, RI, sI) {
      var WI;
      (ER.draws++, "draw" === II || "drawIndexed" === II) && (ER.faces += sI[0] * (null !== (WI = sI[1]) && void 0 !== WI ? WI : 1) / 6);
      if (null !== wR && wR.length < BI.f) {
        const WI = ("draw" === II ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === II ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((RI, WI) => {
          const QI = II.endsWith("Indirect") ? sI[1] : sI[WI];
          return `${RI} ${String(null!==QI&&void 0!==QI?QI:"instances"===RI?1:0)}`
        }));
        wR.push(`  ${RI} ${II} ${WI.join(" ")}`)
      }
    }

    function vR() {
      if (lR || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      lR = !0, (0, BI.k)(kR("GPU"), "requestAdapter", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return (0, BI.j)(II, this, sI).then((II => {
          var RI;
          II ? function(II) {
            var RI;
            const sI = null !== (RI = II.info) && void 0 !== RI ? RI : {};
            kI(`WebGPU adapter ${["vendor","architecture","device","description"].map((II=>{var RI;return`${II} "${String(null!==(RI=sI[II])&&void 0!==RI?RI:"")}"`})).join(" ")}${II.isFallbackAdapter?" (fallback)":""}`), kI(`WebGPU adapter features ${bR(II.features)}`), kI(`WebGPU adapter limits ${xR(II.limits,OR)}`), bI(`WebGPU adapter all limits ${xR(II.limits,null)}`)
          }(II) : kI(`WebGPU requestAdapter(${JSON.stringify(null!==(RI=sI[0])&&void 0!==RI?RI:{})}) gave none`);
          return II
        }))
      })), (0, BI.k)(kR("GPUAdapter"), "requestDevice", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return (0, BI.j)(II, this, sI).then((II => (function(II) {
          kI(`WebGPU device features ${bR(II.features)}`), kI(`WebGPU device limits ${xR(II.limits,OR)}`), II.addEventListener("uncapturederror", (II => {
            if (JR.uncaptured < BI.b) {
              var RI, sI, WI;
              JR.uncaptured++;
              const QI = II.error;
              kI(`WebGPU uncaptured ${null!==(RI=null===QI||void 0===QI||null===(sI=QI.constructor)||void 0===sI?void 0:sI.name)&&void 0!==RI?RI:"error"}: ${xI(String(null!==(WI=null===QI||void 0===QI?void 0:QI.message)&&void 0!==WI?WI:""),600)}`)
            }
          }));
          const RI = II.lost;
          null === RI || void 0 === RI || RI.then((II => {
            var RI;
            kI(`WebGPU device lost (${String(II.reason)}): ${xI(String(null!==(RI=II.message)&&void 0!==RI?RI:""),600)}`)
          }))
        }(II), II)), (II => {
          throw kI(`WebGPU requestDevice failed: ${String(II)}`), II
        }))
      }));
      const II = kR("GPUDevice");
      (0, BI.k)(II, "createShaderModule", (II => function() {
        for (var RI, sI, WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
        const eI = (0, BI.j)(II, this, QI);
        return function(II, RI) {
          const sI = RI.includes("decodeQuad");
          sI && AR.add(II);
          const WI = II.getCompilationInfo;
          null === WI || void 0 === WI || WI.call(II).then((II => {
            if (0 === II.messages.length && !sI) return;
            const RI = {};
            for (const sI of II.messages) {
              var WI;
              RI[String(sI.type)] = (null !== (WI = RI[String(sI.type)]) && void 0 !== WI ? WI : 0) + 1
            }
            const QI = II.messages.map((II => `${String(II.type)} ${String(II.lineNum)}:${String(II.linePos)} ${String(II.message)}`)).join("\n");
            JR.compile < BI.b && (JR.compile++, kI(`WebGPU ${sI?"terrain ":""}shader module compiled: ${JSON.stringify(RI)}${QI?` first: ${xI(QI.split("\n")[0],300)}`:""}`)), QI && bI(`WebGPU shader module messages:\n${xI(QI)}`)
          }))
        }(eI, String(null !== (RI = (null !== (sI = QI[0]) && void 0 !== sI ? sI : {}).code) && void 0 !== RI ? RI : "")), eI
      })), (0, BI.k)(II, "createRenderPipeline", (II => function() {
        for (var RI, sI = arguments.length, WI = new Array(sI), QI = 0; QI < sI; QI++) WI[QI] = arguments[QI];
        const TI = (0, BI.j)(II, this, WI);
        return SR(TI, null !== (RI = WI[0]) && void 0 !== RI ? RI : {}), TI
      })), (0, BI.k)(II, "createRenderPipelineAsync", (II => function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return (0, BI.j)(II, this, sI).then((II => {
          var RI;
          return SR(II, null !== (RI = sI[0]) && void 0 !== RI ? RI : {}), II
        }), (II => {
          var RI;
          throw function(II, RI) {
            var sI, WI, QI;
            if (JR.rejected >= BI.b) return;
            JR.rejected++;
            const {
              reason: TI,
              message: eI
            } = null !== RI && void 0 !== RI ? RI : {}, gI = String(null !== (sI = (null !== (WI = II.vertex) && void 0 !== WI ? WI : {}).entryPoint) && void 0 !== sI ? sI : "");
            kI(`WebGPU pipeline "${String(null!==(QI=II.label)&&void 0!==QI?QI:"")}" ${gI} rejected (${String(null!==TI&&void 0!==TI?TI:"no reason")}): ${xI(String(null!==eI&&void 0!==eI?eI:RI),600)}`)
          }(null !== (RI = sI[0]) && void 0 !== RI ? RI : {}, II), II
        }))
      })), (0, BI.k)(kR("GPUCanvasContext"), "configure", (II => function() {
        for (var RI, sI = arguments.length, WI = new Array(sI), QI = 0; QI < sI; QI++) WI[QI] = arguments[QI];
        const TI = null !== (RI = WI[0]) && void 0 !== RI ? RI : {};
        var eI, gI;
        qR++ < 3 && kI(`WebGPU canvas ${String(TI.format)} ${String(null!==(eI=TI.colorSpace)&&void 0!==eI?eI:"srgb")} alpha ${String(null!==(gI=TI.alphaMode)&&void 0!==gI?gI:"opaque")}`);
        return (0, BI.j)(II, this, WI)
      })), HR(kR("GPURenderPassEncoder")), HR(kR("GPURenderBundleEncoder"))
    }
    const KR = 1e4,
      rR = 6e4,
      dR = 5e3,
      jR = 3e3,
      nR = 100;
    let ZR = null,
      LR = !1,
      CR = {
        ...gR.d
      },
      FR = !1,
      iR = null,
      mR = 0,
      VR = () => {};
    const DR = new Promise((II => {
      VR = II
    }));

    function BR() {
      var II;
      LR || (LR = !0, CR = Object.assign(window.bloxdRenderDebug ??= {
        ...gR.d
      }, {
        faceCull: "0" === (0, TI.s)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (II = (0, TI.s)("adrenoProbe")) && void 0 !== II ? II : ""
      }), kI("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), tI || "undefined" === typeof window || (tI = !0, "undefined" !== typeof WebGL2RenderingContext && IR(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && IR(WebGLRenderingContext.prototype, !1)), vR(), (0, TI.d)("renderProbe", (() => {
        uR("console")
      })), UR(), setInterval(aR, dR))
    }

    function tR(II) {
      var RI, sI;
      BR(), ZR = null !== (RI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== RI ? RI : null;
      const WI = `, renderer param ${null!==(sI=(0,TI.s)("renderer"))&&void 0!==sI?sI:"none"}, faceCull ${"0"===CR.faceCull?"off (whole parts)":"on"}, adrenoProbe ${CR.adrenoProbe||"none"}`;
      kI(`${(0,MR.b)(II)}${null===II?"":WI}`)
    }

    function fR() {
      const II = performance.now(),
        RI = YR(DR, KR, rR).then((RI => uR(`${Math.round((performance.now()-II)/1e3)} s after playable${RI?"":", no terrain drawn yet"}`)));
      (0, QI.c)(kI, (async () => {
        await RI, await iR
      }))
    }
    async function YR(II, RI, sI) {
      const QI = (0, WI.b)(sI).then((() => !1));
      return await (0, WI.b)(RI), Promise.race([II.then((() => !0)), QI])
    }

    function UR() {
      requestAnimationFrame((() => {
        mR++, UR()
      }))
    }

    function GR() {
      var II, RI, sI;
      if (FR) return;
      (FR = !0, kI(`renderer caps ${null!==(II=CR.caps)&&void 0!==II?II:"(not noted)"}; terrain fetch ${null!==(RI=CR.fetch)&&void 0!==RI?RI:"(not noted)"}`), CR.adrenoProbe) && kI(`adrenoProbe ${CR.adrenoProbe} asked; in force (storage fetch only): ${null!==(sI=CR.probe)&&void 0!==sI?sI:"(not noted)"}`);
      const WI = qI.E.context;
      if (WI) {
        for (const II of function(II) {
            var RI;
            const sI = [],
              WI = II.getExtension("WEBGL_debug_renderer_info"),
              QI = WI ? II.getParameter(WI.UNMASKED_VENDOR_WEBGL) : "(masked)",
              TI = WI ? II.getParameter(WI.UNMASKED_RENDERER_WEBGL) : "(masked)";
            sI.push(`GL ${String(II.getParameter(II.VERSION))} | ${String(II.getParameter(II.SHADING_LANGUAGE_VERSION))} | ${String(II.getParameter(II.VENDOR))} / ${String(II.getParameter(II.RENDERER))}`), sI.push(`GL unmasked ${QI} / ${TI}`);
            const eI = [
              ["MAX_TEXTURE_SIZE", II.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", II.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", II.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", II.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", II.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", II.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", II.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in II && eI.push(["MAX_UNIFORM_BLOCK_SIZE", II.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", II.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", II.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", II.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), sI.push(`GL limits ${eI.map((RI=>{let[sI,WI]=RI;return`${sI} ${String(II.getParameter(WI))}`})).join(", ")}`);
            const gI = (RI, sI) => {
              const WI = II.getShaderPrecisionFormat(RI, II.HIGH_FLOAT),
                QI = II.getShaderPrecisionFormat(RI, II.HIGH_INT);
              return `${sI} highp float ${WI?`${WI.rangeMin}/${WI.rangeMax}/${WI.precision}`:"?"} int ${QI?`${QI.rangeMin}/${QI.rangeMax}/${QI.precision}`:"?"}`
            };
            sI.push(`GL precision ${gI(II.VERTEX_SHADER,"VS")}, ${gI(II.FRAGMENT_SHADER,"FS")}`);
            const MI = II.getContextAttributes();
            return sI.push(`GL context ${JSON.stringify(MI)} drawingBuffer ${II.drawingBufferWidth}x${II.drawingBufferHeight}${"drawingBufferFormat"in II?` format 0x${Number(II.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in II?` ${String(II.drawingBufferColorSpace)}`:""}`), sI.push(`GL extensions ${(null!==(RI=II.getSupportedExtensions())&&void 0!==RI?RI:[]).join(" ")}`), sI
          }(WI)) kI(II);
        ! function() {
          if (!qI.E.context) return;
          let II = 0,
            RI = 0;
          for (const [sI, WI] of qI.H) !WI.gl.isContextLost() && WI.gl.isProgram(sI) && (RI++, WR(WI.gl, sI, WI), null !== WI.terrain && II++);
          kI(`programs: ${RI} live of ${qI.H.length} linked, ${II} packed terrain; CPU page copies ${Math.round(qI.E.shadowBytes/1048576)} MiB (${qI.E.uncopied} over budget)`)
        }()
      }
    }

    function uR(II) {
      return iR ??= async function(II) {
        GR(), "webgpu" === ZR ? (NR(), "1" === CR.slotCheck && kI("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), CR.slotCheck = "1", await
          function(II) {
            if (null !== wR) return Promise.resolve();
            const RI = [];
            return wR = RI, new Promise((sI => {
              setTimeout((() => {
                wR = null, kI(`WebGPU draw ranges (${II}): ${RI.length} terrain draws recorded in a second (first ${BI.f}; bundles replay without new ones)`);
                for (const II of RI) kI(II);
                sI()
              }), 1e3)
            }))
          }(II), await async function() {
            if (await (0, gR.l)(CR, "slotCheck", ["1"], jR, nR), "1" === CR.slotCheck) return void kI(`slot check: no answer in ${jR} ms (only the storage fetch has one; a later answer logs on its own)`);
            NR()
          }()) : await DI(II);
        kI(`check (${II}) done: bloxdDebug.save() downloads it all`)
      }(II).catch((RI => {
        kI(`check (${II}) failed: ${String(RI)}`)
      })).finally((() => {
        iR = null
      })), iR
    }

    function NR() {
      void 0 !== CR.slotCheck && "1" !== CR.slotCheck && (kI(CR.slotCheck), delete CR.slotCheck)
    }

    function aR() {
      const II = II => mR ? (II / mR).toFixed(1) : "0",
        RI = function() {
          const II = ER;
          return ER = {
            draws: 0,
            faces: 0
          }, II
        }(),
        sI = function() {
          const II = uI;
          return uI = {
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
          }, II
        }(),
        WI = function() {
          const II = NI;
          return NI = {
            buffer: 0,
            texture: 0
          }, II
        }();
      NR(), ("webgpu" === ZR ? RI.draws : sI.inst.draws + sI.tex.draws) > 0 && VR();
      const QI = "webgpu" === ZR ? [`terrain ${II(RI.draws)} draws ${II(RI.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((II => sI[II].draws > 0)).map((RI => `${RI} ${II(sI[RI].draws)} draws ${II(sI[RI].faces)} faces a frame`));
      kI(`${mR} frames: ${QI.join(", ")||"no draws"}; uploaded ${Math.round(WI.buffer/1024)} KiB to buffers, ${Math.round(WI.texture/1024)} KiB to data textures`), mR = 0
    }
  },
  6267: (II, RI, sI) => {
    sI.d(RI, {
      A: () => bI,
      E: () => xI,
      G: () => pI,
      H: () => EI,
      I: () => TI,
      L: () => wI,
      P: () => kI,
      b: () => MI,
      c: () => OI,
      e: () => lI,
      f: () => WI,
      g: () => qI,
      h: () => gI,
      k: () => AI,
      m: () => cI,
      q: () => QI,
      r: () => zI,
      t: () => XI,
      x: () => eI,
      z: () => JI
    });
    const WI = {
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
      QI = "_vs2fs_location0";

    function TI(II) {
      return II.replace(`\nvec3 ${QI} = vec3(0);\n`, `\nout vec3 ${QI};\n`)
    }
    const eI = 0,
      gI = 4,
      MI = 6,
      OI = [0, 1, 2, 0, 2, 3],
      lI = 2048,
      AI = 4,
      cI = 256,
      zI = 64,
      JI = 268435456,
      qI = 65536,
      XI = /^#version [^\n]*\/\/ program (\S+)$/m;

    function wI(II) {
      return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
    }
    const EI = [],
      kI = new WeakMap,
      bI = new WeakMap,
      xI = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let SI = 1;
    const HI = new WeakMap;

    function pI(II) {
      if (null === II) return 0;
      let RI = HI.get(II);
      return void 0 === RI && (RI = SI++, HI.set(II, RI)), RI
    }
  },
  6271: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      f: () => TI,
      j: () => eI,
      k: () => gI
    });
    var WI = sI(6280);
    const QI = 20,
      TI = 24,
      eI = Reflect.apply;

    function gI(II, RI, sI) {
      if (!II) return;
      const QI = II[RI];
      if ("function" === typeof QI) {
        const TI = sI(QI);
        II[RI] = TI, (0, WI.A)(TI, QI)
      }
    }
  },
  6289: (II, RI, sI) => {
    function WI(II) {
      if (null === II) return "backend: none picked (no renderer build)";
      const RI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none";
      return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${RI}`
    }
    sI.d(RI, {
      b: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);