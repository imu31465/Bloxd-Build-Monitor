export const id = 58;
export const ids = [58];
export const modules = {
  5798: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => bC
    });
    var oC = lC(22),
      aC = lC(29),
      PC = lC(1438),
      AC = lC(4101);
    const KC = 3e4,
      LC = 1e3;

    function vC() {
      return "visible" === document.visibilityState && "inGame" === oC.e.get("gameState") && (0, PC.z)()
    }

    function bC(CC, DC) {
      (0, AC.v)() || function(CC, DC, lC) {
        let oC = 0;
        const aC = setInterval((() => {
          DC() && (oC += LC, oC >= CC && (clearInterval(aC), lC()))
        }), LC)
      }(KC, vC, (() => {
        DC().then((() => {
          CC(`saved for the player after ${KC/1e3} s of play`), (0, AC.F)(), aC.h.zb("chat", {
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
  5795: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      installRenderDebug: () => cl,
      renderDebugPlayable: () => kl,
      startRenderDebug: () => hl,
      waitForDraw: () => Ql
    });
    var oC = lC(2096),
      aC = lC(5798),
      PC = lC(4101);
    const AC = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function KC(CC) {
      return 7 & CC
    }

    function LC(CC) {
      return CC >>> 11 & 1
    }

    function vC(CC) {
      return [1 + (CC >>> 18 & 63), 1 + (CC >>> 24 & 63)]
    }

    function bC(CC, DC) {
      const [lC, , oC] = CC, aC = KC(oC), PC = function(CC, DC, lC) {
        return DC + (1 === (22 >>> CC & 1) ? 4 - lC : lC) & 3
      }(aC, LC(oC), DC), AC = aC >>> 1, [bC, cC] = vC(lC), hC = 1 === PC || 2 === PC ? bC : 0, kC = PC >= 2 ? cC : 0, QC = [63 & lC, lC >>> 6 & 63, lC >>> 12 & 63];
      return QC[2 === AC ? 0 : 2] += hC, QC[1 === AC ? 0 : 1] += kC, QC[1] += function(CC, DC, lC) {
        const oC = DC >>> 1 !== 1;
        return (oC ? lC >= 2 : 2 === DC) ? -(CC >>> 12 & 15) / 16 : oC ? (CC >>> 24 & 15) / 16 : 0
      }(oC, aC, PC), QC
    }

    function cC(CC) {
      const DC = Math.max(...vC(CC[0]));
      return 1 === DC ? "1" : DC <= 4 ? "2-4" : DC <= 16 ? "5-16" : "17-64"
    }
    const hC = 16;

    function kC(CC) {
      let DC = 2166136261;
      for (let lC = 0; lC < CC.length; lC++) DC = Math.imul(DC ^ CC[lC], 16777619);
      return DC >>> 0
    }

    function QC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const oC = Math.max(0, DC - lC),
        aC = Math.min(CC.length, DC + lC),
        PC = [];
      for (let AC = oC; AC < aC; AC++) {
        const lC = CC[AC].toString(16).padStart(2, "0");
        PC.push(AC === DC ? `[${lC}]` : lC)
      }
      return PC.join(" ")
    }
    const rC = {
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
      yC = "_vs2fs_location0";
    const iC = 0,
      XC = 4,
      RC = 6,
      EC = [0, 1, 2, 0, 2, 3],
      xC = 2048,
      nC = 4,
      wC = 256,
      uC = 64,
      jC = 268435456,
      SC = 65536,
      BC = /^#version [^\n]*\/\/ program (\S+)$/m;

    function sC(CC) {
      return null === CC.name ? `#${CC.id}` : `#${CC.id} ${CC.name}`
    }
    const ZC = [],
      UC = new WeakMap,
      TC = new WeakMap,
      dC = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let MC = 1;
    const IC = new WeakMap;

    function eC(CC) {
      if (null === CC) return 0;
      let DC = IC.get(CC);
      return void 0 === DC && (DC = MC++, IC.set(CC, DC)), DC
    }
    class qC {
      constructor(CC, DC) {
        this.print = CC, this.now = DC, this.shown = 0, this.eK = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.pb = [], this.dropped = 0
      }
      line(CC) {
        const DC = this.now();
        if (DC - this.second >= 1e3 && (this.second = DC, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.eK++, void this.store(CC);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${CC} (the last line here: the rest go to bloxdDebug.save())` : CC)
      }
      keep(CC) {
        this.sections++, this.store(CC)
      }
      store(CC) {
        this.pb.push(`${new Date(Date.now()).toISOString()} ${CC}`), this.pb.length > 2e4 && (this.pb.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.eK} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.pb].join("\n")
      }
    }
    let tC = null;

    function FC() {
      if (null === tC) {
        const CC = new qC((CC => {
          (0, PC.m)("render", CC)
        }), (() => performance.now()));
        (0, PC.j)("render", (() => CC.dump())), tC = CC
      }
      return tC
    }

    function JC(CC) {
      FC().line(CC)
    }

    function OC(CC) {
      FC().keep(CC)
    }

    function VC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return CC.length <= DC ? CC : `${CC.slice(0,DC)}... (${CC.length-DC} more characters)`
    }

    function HC(CC, DC, lC, oC, aC, PC) {
      const AC = dC.pendingCheck;
      if (null === AC) return;
      const KC = "undefined" !== typeof WebGL2RenderingContext && CC instanceof WebGL2RenderingContext,
        LC = {
          gl: CC,
          program: lC,
          call: oC,
          Ey: aC,
          instances: PC,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (AC.draws.push(LC), KC) try {
        const oC = function(CC) {
          const DC = [],
            lC = new Map,
            oC = Math.min(16, CC.getParameter(rC.MAX_VERTEX_ATTRIBS));
          for (let aC = 0; aC < oC; aC++) {
            if (!CC.getVertexAttrib(aC, rC.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const oC = CC.getVertexAttrib(aC, rC.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              PC = CC.getVertexAttribOffset(aC, rC.VERTEX_ATTRIB_ARRAY_POINTER),
              AC = CC.getVertexAttrib(aC, rC.VERTEX_ATTRIB_ARRAY_STRIDE),
              KC = CC.getVertexAttrib(aC, rC.VERTEX_ATTRIB_ARRAY_SIZE),
              LC = CC.getVertexAttrib(aC, rC.VERTEX_ATTRIB_ARRAY_TYPE),
              vC = "VERTEX_ATTRIB_ARRAY_INTEGER" in CC && CC.getVertexAttrib(aC, rC.VERTEX_ATTRIB_ARRAY_INTEGER),
              bC = "VERTEX_ATTRIB_ARRAY_DIVISOR" in CC ? CC.getVertexAttrib(aC, rC.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            lC.set(aC, {
              buffer: oC,
              offset: PC,
              stride: AC
            }), DC.push(`@${aC} buf#${eC(oC)} +${PC} stride ${AC} ${KC}x0x${LC.toString(16)}${vC?" int":""} div ${bC}`)
          }
          return {
            lines: DC,
            byLocation: lC
          }
        }(CC);
        if (LC.attributes = oC.lines, "inst" === lC.terrain) {
          const {
            group: aC,
            chunk: KC
          } = function(CC, DC, lC) {
            const oC = DC.get(RC),
              aC = CC.getVertexAttrib(RC, rC.CURRENT_VERTEX_ATTRIB),
              PC = oC ? `+${oC.offset}` : aC ? Array.from(aC).slice(0, 3).join(",") : "?";
            let AC = lC.groups.get(PC);
            return void 0 === AC && (AC = lC.groups.size, lC.groups.set(PC, AC)), {
              group: AC,
              chunk: PC
            }
          }(CC, oC.byLocation, AC);
          LC.group = aC, LC.chunk = KC;
          for (const CC of [iC, XC]) {
            var vC;
            const DC = null === (vC = oC.byLocation.get(CC)) || void 0 === vC ? void 0 : vC.buffer;
            DC && LC.pages.push({
              kind: "buf",
              buffer: DC
            })
          }! function(CC, DC, lC, oC, aC, PC, AC) {
            const KC = oC.get(iC),
              LC = AC.parts.get(PC);
            if (void 0 === LC && AC.parts.size >= nC) return;
            const vC = Math.min(aC, uC, wC - (null !== LC && void 0 !== LC ? LC : 0));
            if (null === KC || void 0 === KC || !KC.buffer || vC <= 0) return;
            const bC = WC(CC, DC, lC);
            if (!bC) return;
            const cC = KC.stride || 12,
              hC = zC(CC, KC.buffer, KC.offset, (vC - 1) * cC + 12),
              kC = new DataView(hC.buffer),
              QC = function(CC, DC) {
                const lC = function(CC) {
                    const DC = pC.get(CC);
                    if (void 0 !== DC && (null === DC || CC.isProgram(DC))) return DC;
                    dC.inProbe = !0;
                    let lC = null;
                    try {
                      lC = mC(CC, YC, NC, "fed", "the record feed")
                    } finally {
                      dC.inProbe = !1
                    }
                    return pC.set(CC, lC), lC
                  }(CC),
                  oC = lC ? gC(CC, lC, DC, (() => {
                    CC.drawArraysInstanced(rC.POINTS, 0, 1, DC)
                  }), "decode probe input (the record feed)") : null;
                return oC ? new Uint32Array(oC.buffer) : null
              }(CC, vC);
            QC || AC.fed.failed++;
            const yC = gC(CC, bC, 4 * vC, (() => {
              CC.drawArraysInstanced(rC.POINTS, 0, 4, vC)
            }));
            if (!yC) return;
            AC.parts.set(PC, (null !== LC && void 0 !== LC ? LC : 0) + vC);
            for (let rC = 0; rC < vC; rC++) {
              const CC = rC * cC,
                DC = [kC.getUint32(CC, !0), kC.getUint32(CC + 4, !0), kC.getUint32(CC + 8, !0)],
                lC = QC ? [QC[3 * rC], QC[3 * rC + 1], QC[3 * rC + 2]] : DC;
              QC && (AC.fed.records++, lC.some(((CC, lC) => CC !== DC[lC])) && (AC.fed.differing++, AC.fed.first.length < 8 && AC.fed.first.push(`part ${PC} instance ${rC}: fed ${lC.map(aD).join(" ")} buffer ${DC.map(aD).join(" ")}`)));
              for (let oC = 0; oC < 4; oC++) {
                const CC = 3 * (4 * rC + oC);
                AC.vertices.push({
                  record: lC,
                  slot: oC,
                  group: PC,
                  gpu: [yC[CC], yC[CC + 1], yC[CC + 2]]
                })
              }
            }
          }(CC, DC, lC, oC.byLocation, PC, aC, AC)
        } else {
          const oC = CD(CC, DC, 16),
            PC = CD(CC, DC, 8);
          for (const CC of [oC, PC]) CC && LC.pages.push({
            kind: "tex",
            texture: CC
          });
          oC && function(CC, DC, lC, oC, aC, PC) {
            if (PC.parts.size >= nC) return;
            const AC = WC(CC, DC, lC);
            if (!AC) return;
            let KC = 6 * wC;
            const LC = [];
            for (const [kC, QC] of aC) {
              const CC = Math.min(QC, KC, Math.max(6, 6 * Math.floor(wC / aC.length)));
              CC > 0 && (LC.push([kC, CC]), KC -= CC)
            }
            const vC = LC.reduce(((CC, DC) => {
                let [, lC] = DC;
                return CC + lC
              }), 0),
              bC = gC(CC, AC, vC, (() => {
                for (const [DC, lC] of LC) CC.drawArrays(rC.POINTS, DC, lC)
              }));
            if (!bC) return;
            let cC = 0;
            for (const [kC, QC] of LC) {
              const DC = Math.floor(kC / 6),
                lC = Math.floor((kC + QC - 1) / 6) - DC + 1,
                aC = DD(CC, oC, xC, DC, lC);
              for (let CC = kC; CC < kC + QC; CC++, cC++) {
                var hC;
                const lC = 4 * (Math.floor(CC / 6) - DC),
                  oC = [aC[lC], aC[lC + 1], aC[lC + 2]];
                PC.parts.set(aC[lC + 3], (null !== (hC = PC.parts.get(aC[lC + 3])) && void 0 !== hC ? hC : 0) + (CC % 6 === 0 ? 1 : 0)), PC.vertices.push({
                  record: oC,
                  slot: EC[CC % 6],
                  group: aC[lC + 3],
                  gpu: [bC[3 * cC], bC[3 * cC + 1], bC[3 * cC + 2]]
                })
              }
            }
          }(CC, DC, lC, oC, aC, AC)
        }
      } catch (bC) {
        JC(`decode probe failed on program ${sC(lC)}: ${String(bC)}`)
      }
    }

    function WC(CC, DC, lC) {
      if (void 0 !== lC.probe) return lC.probe && fC(CC, DC, lC.probe), lC.probe;
      lC.probe = null, dC.inProbe = !0;
      try {
        lC.probe = function(CC, DC) {
          return mC(CC, (lC = DC.vertex, lC.replace(`\nvec3 ${yC} = vec3(0);\n`, `\nout vec3 ${yC};\n`)), DC.fragment, yC, `program ${sC(DC)}'s twin`);
          var lC
        }(CC, lC)
      } finally {
        dC.inProbe = !1
      }
      return lC.probe && fC(CC, DC, lC.probe), lC.probe
    }

    function mC(CC, DC, lC, oC, aC) {
      const PC = [CC.createShader(rC.VERTEX_SHADER), CC.createShader(rC.FRAGMENT_SHADER)],
        AC = CC.createProgram();
      if (!AC || !PC[0] || !PC[1]) return null;
      CC.shaderSource(PC[0], DC), CC.shaderSource(PC[1], lC);
      for (const LC of PC) CC.compileShader(LC), CC.attachShader(AC, LC);
      CC.transformFeedbackVaryings(AC, [oC], rC.INTERLEAVED_ATTRIBS), CC.linkProgram(AC);
      for (const LC of PC) CC.deleteShader(LC);
      var KC;
      return CC.getProgramParameter(AC, rC.LINK_STATUS) ? AC : (JC(`decode probe: ${aC} failed to link: ${VC(null!==(KC=CC.getProgramInfoLog(AC))&&void 0!==KC?KC:"",300)}`), CC.deleteProgram(AC), null)
    }

    function fC(CC, DC, lC) {
      const oC = CC.getProgramParameter(DC, rC.ACTIVE_UNIFORM_BLOCKS);
      for (let KC = 0; KC < oC; KC++) {
        const oC = CC.getActiveUniformBlockName(DC, KC),
          aC = null === oC ? rC.INVALID_INDEX : CC.getUniformBlockIndex(lC, oC);
        aC !== rC.INVALID_INDEX && CC.uniformBlockBinding(lC, aC, CC.getActiveUniformBlockParameter(DC, KC, rC.UNIFORM_BLOCK_BINDING))
      }
      const aC = CC.getParameter(rC.CURRENT_PROGRAM);
      CC.useProgram(lC);
      const PC = CC.getProgramParameter(DC, rC.ACTIVE_UNIFORMS),
        AC = CC.getActiveUniforms(DC, [...Array(PC).keys()], rC.UNIFORM_BLOCK_INDEX);
      for (let KC = 0; KC < PC; KC++) {
        const oC = CC.getActiveUniform(DC, KC);
        if (!oC || -1 !== AC[KC]) continue;
        const aC = oC.name.replace(/\[0\]$/, "");
        for (let PC = 0; PC < oC.size; PC++) {
          const AC = oC.size > 1 ? `${aC}[${PC}]` : oC.name,
            KC = CC.getUniformLocation(DC, AC),
            LC = CC.getUniformLocation(lC, AC);
          KC && LC && GC(CC, LC, oC.type, CC.getUniform(DC, KC))
        }
      }
      CC.useProgram(aC)
    }

    function GC(CC, DC, lC, oC) {
      const aC = ArrayBuffer.isView(oC) ? Array.from(oC) : [Number(oC)];
      switch (lC) {
        case rC.FLOAT:
          return void CC.uniform1f(DC, aC[0]);
        case rC.FLOAT_VEC2:
          return void CC.uniform2fv(DC, aC);
        case rC.FLOAT_VEC3:
          return void CC.uniform3fv(DC, aC);
        case rC.FLOAT_VEC4:
          return void CC.uniform4fv(DC, aC);
        case rC.FLOAT_MAT3:
          return void CC.uniformMatrix3fv(DC, !1, aC);
        case rC.FLOAT_MAT4:
          return void CC.uniformMatrix4fv(DC, !1, aC);
        case rC.UNSIGNED_INT:
          return void CC.uniform1ui(DC, aC[0]);
        case rC.UNSIGNED_INT_VEC2:
          return void CC.uniform2uiv(DC, aC);
        case rC.UNSIGNED_INT_VEC3:
          return void CC.uniform3uiv(DC, aC);
        case rC.UNSIGNED_INT_VEC4:
          return void CC.uniform4uiv(DC, aC);
        case rC.INT_VEC2:
          return void CC.uniform2iv(DC, aC);
        case rC.INT_VEC3:
          return void CC.uniform3iv(DC, aC);
        case rC.INT_VEC4:
          return void CC.uniform4iv(DC, aC);
        default:
          CC.uniform1i(DC, aC[0])
      }
    }

    function gC(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const PC = CC.getParameter(rC.CURRENT_PROGRAM),
        AC = CC.getParameter(rC.TRANSFORM_FEEDBACK_BINDING),
        KC = CC.getParameter(rC.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        LC = CC.getParameter(rC.COPY_READ_BUFFER_BINDING),
        vC = CC.isEnabled(rC.RASTERIZER_DISCARD),
        bC = CC.createTransformFeedback(),
        cC = CC.createBuffer();
      dC.inProbe = !0;
      try {
        const PC = CC.getError();
        PC !== rC.NO_ERROR && JC(`GL error 0x${PC.toString(16)} pending before the decode probe (the renderer's)`), CC.useProgram(DC), CC.bindTransformFeedback(rC.TRANSFORM_FEEDBACK, bC), CC.bindBuffer(rC.TRANSFORM_FEEDBACK_BUFFER, cC), CC.bufferData(rC.TRANSFORM_FEEDBACK_BUFFER, 12 * lC, rC.STREAM_READ), CC.bindBufferBase(rC.TRANSFORM_FEEDBACK_BUFFER, 0, cC), CC.enable(rC.RASTERIZER_DISCARD), CC.beginTransformFeedback(rC.POINTS), oC(), CC.endTransformFeedback(), CC.bindBufferBase(rC.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const AC = CC.getError();
        if (AC !== rC.NO_ERROR) return JC(`${aC}: GL error 0x${AC.toString(16)} on the feedback draw`), null;
        const KC = new Float32Array(3 * lC);
        return CC.bindBuffer(rC.COPY_READ_BUFFER, cC), CC.getBufferSubData(rC.COPY_READ_BUFFER, 0, KC), KC
      } finally {
        vC || CC.disable(rC.RASTERIZER_DISCARD), CC.bindTransformFeedback(rC.TRANSFORM_FEEDBACK, AC), CC.bindBuffer(rC.TRANSFORM_FEEDBACK_BUFFER, KC), CC.bindBuffer(rC.COPY_READ_BUFFER, LC), CC.deleteTransformFeedback(bC), CC.deleteBuffer(cC), CC.useProgram(PC), dC.inProbe = !1
      }
    }

    function zC(CC, DC, lC, oC) {
      const aC = CC.getParameter(rC.COPY_READ_BUFFER_BINDING),
        PC = new Uint8Array(oC);
      return CC.bindBuffer(rC.COPY_READ_BUFFER, DC), CC.getBufferSubData(rC.COPY_READ_BUFFER, lC, PC), CC.bindBuffer(rC.COPY_READ_BUFFER, aC), PC
    }
    const YC = `#version 300 es\nlayout(location = ${iC}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      NC = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      pC = new WeakMap;

    function CD(CC, DC, lC) {
      const oC = CC.getProgramParameter(DC, rC.ACTIVE_UNIFORMS),
        aC = CC.getParameter(rC.ACTIVE_TEXTURE);
      try {
        for (let aC = 0; aC < oC; aC++) {
          const oC = CC.getActiveUniform(DC, aC);
          if ((null === oC || void 0 === oC ? void 0 : oC.type) !== rC.UNSIGNED_INT_SAMPLER_2D) continue;
          const PC = CC.getUniformLocation(DC, oC.name),
            AC = PC ? CC.getUniform(DC, PC) : -1;
          if (AC < 0) continue;
          CC.activeTexture(rC.TEXTURE0 + AC);
          const KC = CC.getParameter(rC.TEXTURE_BINDING_2D);
          if (KC && TC.get(KC) === lC) return KC
        }
        return null
      } finally {
        CC.activeTexture(aC)
      }
    }

    function DD(CC, DC, lC, oC, aC) {
      const PC = new Uint32Array(4 * aC),
        AC = CC.getParameter(rC.READ_FRAMEBUFFER_BINDING),
        KC = CC.createFramebuffer();
      CC.bindFramebuffer(rC.READ_FRAMEBUFFER, KC), CC.framebufferTexture2D(rC.READ_FRAMEBUFFER, rC.COLOR_ATTACHMENT0, rC.TEXTURE_2D, DC, 0);
      try {
        let DC = 0;
        for (; DC < aC;) {
          const AC = oC + DC,
            KC = AC % lC,
            LC = Math.min(aC - DC, lC - KC);
          CC.readPixels(KC, Math.floor(AC / lC), LC, 1, rC.RGBA_INTEGER, rC.UNSIGNED_INT, PC.subarray(4 * DC, 4 * (DC + LC))), DC += LC
        }
      } finally {
        CC.bindFramebuffer(rC.READ_FRAMEBUFFER, AC), CC.deleteFramebuffer(KC)
      }
      return PC
    }

    function lD(CC, DC, lC) {
      let oC = 0,
        aC = 0;
      for (let LC = 0; LC < DC.bytes.length; LC += SC) {
        oC++;
        const CC = Math.min(LC + SC, DC.bytes.length);
        kC(DC.bytes.subarray(LC, CC)) !== kC(lC.subarray(LC, CC)) && aC++
      }
      const PC = `${CC} ${DC.bytes.length} B cpu ${kC(DC.bytes).toString(16)} gpu ${kC(lC).toString(16)}, ${aC}/${oC} blocks differ${DC.missed?`, ${DC.missed} GPU-side writes uncopied`:""}`;
      if (0 === aC) return PC;
      const {
        count: AC,
        offsets: KC
      } = function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const oC = Math.min(CC.length, DC.length);
        let aC = Math.abs(CC.length - DC.length);
        const PC = [];
        for (let AC = 0; AC < oC; AC++) CC[AC] !== DC[AC] && (aC++, PC.length < lC && PC.push(AC));
        return {
          count: aC,
          offsets: PC
        }
      }(DC.bytes, lC);
      return OC([`${PC}: ${AC} bytes differ`, ...KC.map((CC => `  +${CC}: cpu ${QC(DC.bytes,CC)} | gpu ${QC(lC,CC)}`))].join("\n")), `${PC}: ${AC} bytes differ, first at ${KC.join(", ")} (context in the saved file)`
    }

    function oD(CC) {
      if (0 === CC.vertices.length) return void JC(`decode probe (${CC.reason}): no terrain draw probed (${CC.draws.length} seen)`);
      const DC = function(CC) {
          const DC = new Map;
          for (const oC of CC) {
            const CC = DC.get(oC.group);
            CC ? CC.push(oC) : DC.set(oC.group, [oC])
          }
          const lC = {
            vertices: CC.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [oC, aC] of DC) {
            const CC = new Map,
              DC = aC.map((DC => {
                const lC = bC(DC.record, DC.slot),
                  oC = [DC.gpu[0] - lC[0], DC.gpu[1] - lC[1], DC.gpu[2] - lC[2]],
                  aC = oC.map((CC => Math.round(64 * CC))).join(","),
                  PC = CC.get(aC);
                return PC ? PC.count++ : CC.set(aC, {
                  count: 1,
                  offset: oC
                }), lC
              }));
            let PC = [0, 0, 0],
              AC = 0;
            for (const lC of CC.values()) lC.count > AC && (AC = lC.count, PC = lC.offset);
            lC.translations.set(oC, PC), aC.forEach(((CC, oC) => {
              var aC;
              const AC = [DC[oC][0] + PC[0], DC[oC][1] + PC[1], DC[oC][2] + PC[2]];
              if (AC.every(((DC, lC) => {
                  return oC = CC.gpu[lC], aC = DC, Math.abs(oC - aC) <= Math.max(.001, 1e-6 * Math.abs(aC));
                  var oC, aC
                }))) return;
              lC.mismatches++, lC.byDirection[KC(CC.record[2])]++, lC.byDiagonal[LC(CC.record[2])]++;
              const vC = cC(CC.record);
              lC.byBand[vC] = (null !== (aC = lC.byBand[vC]) && void 0 !== aC ? aC : 0) + 1, lC.first.length < hC && lC.first.push({
                ...CC,
                expected: AC
              })
            }))
          }
          return lC
        }(CC.vertices),
        lC = DC.byDirection.map(((CC, DC) => CC ? `${AC[DC]} ${CC}` : "")).filter(Boolean).join(" "),
        oC = Object.entries(DC.byBand).map((CC => {
          let [DC, lC] = CC;
          return `${DC}: ${lC}`
        })).join(" ");
      if (JC(`decode probe (${CC.reason}): ${DC.mismatches}/${DC.vertices} vertices differ from the CPU decode over ${CC.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (DC.mismatches ? ` by direction [${lC}] diagonal [0: ${DC.byDiagonal[0]} 1: ${DC.byDiagonal[1]}] extent [${oC}]` : "")), CC.fed.records > 0 || CC.fed.failed > 0) {
        JC(`decode probe input: ${CC.fed.differing}/${CC.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (CC.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (CC.fed.failed ? `; the feed failed on ${CC.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const DC of CC.fed.first) JC(`  ${DC}`)
      }
      for (const aC of DC.first) {
        const [CC, DC, lC] = aC.record;
        JC(`  mismatch part ${aC.group} r0 ${CC.toString(16)} r1 ${DC.toString(16)} r2 ${lC.toString(16)} slot ${aC.slot} (${AC[KC(lC)]}): expected ${aC.expected.map(PD).join(",")} gpu ${aC.gpu.map(PD).join(",")}`)
      }
      OC(`decode probe translations: ${[...DC.translations].map((CC=>{let[DC,lC]=CC;return`${DC}: ${lC.map(PD).join(",")}`})).join("; ")}`)
    }

    function aD(CC) {
      return CC.toString(16)
    }

    function PD(CC) {
      return Number.isInteger(CC) ? String(CC) : CC.toFixed(3)
    }

    function AD(CC) {
      return null !== dC.pendingCheck ? Promise.resolve() : new Promise((DC => {
        let lC = !1;
        const oC = {
          reason: CC,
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
        dC.pendingCheck = oC;
        const aC = () => {
            dC.pendingCheck = null;
            try {
              ! function(CC) {
                JC(`draw ranges (${CC.reason}): ${CC.terrainDraws} terrain draws in the frame, the first ${CC.draws.length} here`);
                for (const DC of CC.draws) {
                  const CC = DC.Ey.slice(0, 8).map((CC => {
                      let [DC, lC] = CC;
                      return `${DC}+${lC}`
                    })).join(" "),
                    lC = DC.Ey.length > 8 ? ` (+${DC.Ey.length-8} ranges)` : "";
                  JC(`  ${sC(DC.program)} ${DC.program.terrain} ${DC.call} ${CC}${lC} x${DC.instances}${DC.group>=0?` part ${DC.group} chunk ${DC.chunk}`:""} | ${DC.attributes.join(" | ")}`)
                }
              }(oC), oD(oC);
              oC.draws.some((CC => "undefined" !== typeof WebGL2RenderingContext && CC.gl instanceof WebGL2RenderingContext)) || 0 === oC.draws.length ? function(CC) {
                const DC = [],
                  lC = new Map;
                for (const oC of CC)
                  if ("undefined" !== typeof WebGL2RenderingContext && oC.gl instanceof WebGL2RenderingContext)
                    for (const CC of oC.pages) lC.set("buf" === CC.kind ? CC.buffer : CC.texture, {
                      page: CC,
                      gl: oC.gl
                    });
                for (const [oC, {
                    page: aC,
                    gl: PC
                  }] of lC) {
                  const CC = UC.get(oC);
                  if (!CC) {
                    DC.push(`${aC.kind}#${eC(oC)}: no CPU copy (${dC.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === aC.kind) {
                    DC.push(lD(`buf#${CC.id}`, CC, zC(PC, aC.buffer, 0, CC.bytes.length)));
                    continue
                  }
                  const lC = DD(PC, aC.texture, CC.width, 0, CC.width * CC.height),
                    AC = 16 === CC.texelBytes ? new Uint8Array(lC.buffer) : new Uint8Array(new Uint16Array(lC).buffer);
                  DC.push(lD(`tex#${CC.id} (${16===CC.texelBytes?"records":"light"})`, CC, AC))
                }
                for (const oC of DC) JC(`page readback ${oC}`)
              }(oC.draws) : JC("page readback: none on WebGL1 (no buffer readback)")
            } catch (CC) {
              JC(`check failed: ${String(CC)}`)
            }
            DC()
          },
          PC = () => {
            if (oC.draws.length > 0 && !lC) return lC = !0, void setTimeout(aC, 0);
            lC || requestAnimationFrame(PC)
          };
        requestAnimationFrame(PC), setTimeout((() => {
          lC || (lC = !0, aC())
        }), 5e3)
      }))
    }
    var KD = lC(5801);
    const LD = 20,
      vD = 24,
      bD = Reflect.apply;

    function cD(CC, DC, lC) {
      if (!CC) return;
      const oC = CC[DC];
      if ("function" === typeof oC) {
        const aC = lC(oC);
        CC[DC] = aC, (0, KD.w)(aC, oC)
      }
    }
    let hD = !1;
    const kD = new WeakMap,
      QD = new WeakMap,
      rD = new WeakMap,
      yD = {
        gl: 0,
        lost: 0
      };
    let iD = {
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
      XD = {
        buffer: 0,
        texture: 0
      },
      RD = 0;

    function ED(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (CC instanceof ArrayBuffer) return new Uint8Array(CC, DC, lC || void 0);
      if (!ArrayBuffer.isView(CC)) return null;
      const oC = "BYTES_PER_ELEMENT" in CC ? CC.BYTES_PER_ELEMENT : 1,
        aC = CC.byteOffset + DC * oC,
        PC = lC ? lC * oC : CC.byteLength - DC * oC;
      return new Uint8Array(CC.buffer, aC, Math.max(0, PC))
    }

    function xD(CC, DC) {
      const lC = function(CC) {
        switch (CC) {
          case rC.ARRAY_BUFFER:
            return rC.ARRAY_BUFFER_BINDING;
          case rC.ELEMENT_ARRAY_BUFFER:
            return rC.ELEMENT_ARRAY_BUFFER_BINDING;
          case rC.COPY_READ_BUFFER:
            return rC.COPY_READ_BUFFER_BINDING;
          case rC.COPY_WRITE_BUFFER:
            return rC.COPY_WRITE_BUFFER_BINDING;
          case rC.UNIFORM_BUFFER:
            return rC.UNIFORM_BUFFER_BINDING;
          case rC.PIXEL_UNPACK_BUFFER:
            return rC.PIXEL_UNPACK_BUFFER_BINDING;
          case rC.TRANSFORM_FEEDBACK_BUFFER:
            return rC.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(DC);
      return lC ? CC.getParameter(lC) : null
    }

    function nD(CC) {
      const DC = UC.get(CC);
      DC && (dC.shadowBytes -= DC.bytes.length, UC.delete(CC))
    }

    function wD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      nD(CC), dC.shadowBytes + DC > jC ? dC.uncopied++ : (dC.shadowBytes += DC, UC.set(CC, {
        id: eC(CC),
        bytes: new Uint8Array(DC),
        width: lC,
        height: oC,
        texelBytes: aC,
        missed: 0
      }))
    }

    function uD(CC, DC) {
      for (const lC of ["deleteBuffer", "deleteTexture"]) cD(CC, lC, (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return lC[0] && nD(lC[0]), bD(CC, this, lC)
      }));
      cD(CC, "shaderSource", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return lC[0] && "string" === typeof lC[1] && kD.set(lC[0], lC[1]), bD(CC, this, lC)
      })), cD(CC, "attachShader", (CC => function() {
        for (var DC, lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
        const PC = oC[0],
          AC = null !== (DC = QD.get(PC)) && void 0 !== DC ? DC : [];
        return AC.push(oC[1]), QD.set(PC, AC), bD(CC, this, oC)
      })), cD(CC, "linkProgram", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = bD(CC, this, lC);
        return dC.inProbe || function(CC, DC) {
          var lC, oC, aC;
          "undefined" !== typeof HTMLCanvasElement && CC.canvas instanceof HTMLCanvasElement && function(CC) {
            if (UD.has(CC)) return;
            UD.add(CC);
            for (const DC of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) CC.addEventListener(DC, (CC => {
              yD.lost < LD && (yD.lost++, JC(`${DC}${"statusMessage"in CC?`: ${String(CC.statusMessage)}`:""}`))
            }))
          }(CC.canvas);
          dC.context ??= CC;
          const PC = null !== (lC = QD.get(DC)) && void 0 !== lC ? lC : [];
          let AC = "",
            KC = "";
          for (const bC of PC) {
            var LC;
            const CC = null !== (LC = kD.get(bC)) && void 0 !== LC ? LC : "";
            /\bgl_Position\b/.test(CC) ? AC = CC : KC = CC
          }
          const vC = {
            id: eC(DC),
            name: null !== (oC = null === (aC = BC.exec(AC)) || void 0 === aC ? void 0 : aC[1]) && void 0 !== oC ? oC : null,
            gl: CC,
            vertex: AC,
            fragment: KC,
            terrain: SD(AC),
            checked: !1,
            firstDraw: !1
          };
          if (rD.set(DC, vC), ZC.push([DC, vC]), null !== vC.terrain) {
            const DC = PC.map((DC => {
              var lC;
              return null !== (lC = CC.getShaderInfoLog(DC)) && void 0 !== lC ? lC : ""
            })).filter((CC => "" !== CC.trim()));
            DC.length > 0 && OC(`program ${sC(vC)} (${vC.terrain}) shader logs:\n${VC(DC.join("\n"))}`)
          }
        }(this, lC[0]), aC
      })), cD(CC, "bufferData", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = bD(CC, this, lC);
        if (!dC.inProbe) {
          const CC = xD(this, lC[0]);
          if (CC) {
            var PC, AC, KC;
            const DC = "number" === typeof lC[1] ? null : ED(lC[1], null !== (PC = lC[3]) && void 0 !== PC ? PC : 0, null !== (AC = lC[4]) && void 0 !== AC ? AC : 0);
            var LC;
            if (wD(CC, "number" === typeof lC[1] ? lC[1] : null !== (KC = null === DC || void 0 === DC ? void 0 : DC.length) && void 0 !== KC ? KC : 0), DC) null === (LC = UC.get(CC)) || void 0 === LC || LC.bytes.set(DC)
          }
        }
        return aC
      })), cD(CC, "bufferSubData", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = bD(CC, this, lC);
        if (!dC.inProbe) {
          var PC, AC;
          const CC = xD(this, lC[0]),
            DC = CC ? UC.get(CC) : void 0,
            oC = ED(lC[2], null !== (PC = lC[3]) && void 0 !== PC ? PC : 0, null !== (AC = lC[4]) && void 0 !== AC ? AC : 0);
          if (DC && oC) {
            const CC = lC[1];
            DC.bytes.set(oC.subarray(0, Math.max(0, DC.bytes.length - CC)), CC), jD("buffer", DC, CC, oC.length)
          }
        }
        return aC
      })), DC && (cD(CC, "copyBufferSubData", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = bD(CC, this, lC);
        if (!dC.inProbe) {
          const [CC, DC, oC, aC, PC] = lC, AC = xD(this, CC), KC = xD(this, DC), LC = AC ? UC.get(AC) : void 0, vC = KC ? UC.get(KC) : void 0;
          vC && (LC ? vC.bytes.set(LC.bytes.slice(oC, oC + PC), aC) : vC.missed++)
        }
        return aC
      })), cD(CC, "texStorage2D", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = bD(CC, this, lC),
          [, , PC, AC, KC] = lC;
        if (!dC.inProbe && (PC === rC.RGBA32UI || PC === rC.RGBA16UI)) {
          const CC = this.getParameter(rC.TEXTURE_BINDING_2D),
            DC = PC === rC.RGBA32UI ? 16 : 8;
          CC && (TC.set(CC, DC), wD(CC, AC * KC * DC, AC, KC, DC))
        }
        return aC
      })), cD(CC, "texSubImage2D", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = bD(CC, this, lC);
        return !dC.inProbe && lC.length >= 9 && lC[0] === rC.TEXTURE_2D && 0 === lC[1] && function(CC, DC) {
          var lC;
          const oC = CC.getParameter(rC.TEXTURE_BINDING_2D),
            aC = oC ? UC.get(oC) : void 0;
          if (!aC) return;
          const [, , PC, AC, KC, LC] = DC;
          let vC = ED(DC[8], null !== (lC = DC[9]) && void 0 !== lC ? lC : 0);
          if (null === vC && "number" === typeof DC[8]) {
            const lC = xD(CC, rC.PIXEL_UNPACK_BUFFER),
              oC = lC ? UC.get(lC) : void 0;
            vC = oC ? oC.bytes.subarray(DC[8]) : null
          }
          if (null === vC) return void aC.missed++;
          const bC = CC.getParameter(rC.UNPACK_ROW_LENGTH) || KC,
            cC = CC.getParameter(rC.UNPACK_SKIP_ROWS),
            hC = CC.getParameter(rC.UNPACK_SKIP_PIXELS),
            kC = aC.texelBytes;
          for (let QC = 0; QC < LC; QC++) {
            const CC = ((cC + QC) * bC + hC) * kC,
              DC = ((AC + QC) * aC.width + PC) * kC;
            aC.bytes.set(vC.subarray(CC, CC + KC * kC), DC)
          }
          jD("texture", aC, (AC * aC.width + PC) * kC, KC * LC * kC)
        }(this, lC), aC
      })), cD(CC, "copyTexSubImage2D", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = lC[0] === rC.TEXTURE_2D ? this.getParameter(rC.TEXTURE_BINDING_2D) : null,
          PC = aC ? UC.get(aC) : void 0;
        return PC && PC.missed++, bD(CC, this, lC)
      })));
      for (const lC of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"]) cD(CC, lC, (CC => function() {
        for (var DC = arguments.length, oC = new Array(DC), aC = 0; aC < DC; aC++) oC[aC] = arguments[aC];
        const PC = bD(CC, this, oC);
        return dC.inProbe || sD(this, lC, oC), PC
      }));
      cD(CC, "getExtension", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        const aC = bD(CC, this, lC);
        return aC && "object" === typeof aC && function(CC, DC, lC) {
          const oC = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(DC in oC) || lC.bloxdRenderDebug) return;
          lC.bloxdRenderDebug = !0;
          for (const aC of oC[DC]) {
            const DC = lC[aC];
            "function" === typeof DC && (lC[aC] = function() {
              for (var oC = arguments.length, PC = new Array(oC), AC = 0; AC < oC; AC++) PC[AC] = arguments[AC];
              const KC = bD(DC, lC, PC);
              return dC.inProbe || sD(CC, aC, PC), KC
            })
          }
        }(this, lC[0], aC), aC
      }))
    }

    function jD(CC, DC, lC, oC) {
      XD[CC] += oC, RD < 32 && DC.bytes.length >= 1 << 20 && (RD++, OC(`upload ${CC} #${DC.id} +${lC} ${oC} B`))
    }

    function SD(CC) {
      if (!CC.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(CC) || /in uvec3 _p2vs_location0\b/.test(CC) ? "inst" : "tex"
    }

    function BD(CC, DC, lC) {
      var oC;
      if (lC.checked) return;
      lC.checked = !0;
      const aC = CC.getProgramParameter(DC, rC.LINK_STATUS),
        PC = (null !== (oC = CC.getProgramInfoLog(DC)) && void 0 !== oC ? oC : "").trim();
      var AC;
      null === lC.terrain && aC || (JC(`program ${sC(lC)} ${null!==(AC=lC.terrain)&&void 0!==AC?AC:"other"} link ${aC?"ok":"FAILED"}${PC?`: ${VC(PC,300)}`:""}`), PC && OC(`program ${sC(lC)} link log:\n${VC(PC)}`))
    }

    function sD(CC, DC, lC) {
      var oC;
      const aC = CC.getParameter(rC.CURRENT_PROGRAM),
        PC = aC ? rD.get(aC) : void 0;
      if (!aC || !PC) return;
      const AC = null !== (oC = PC.terrain) && void 0 !== oC ? oC : "other",
        {
          Ey: KC,
          instances: LC
        } = function(CC, DC) {
          switch (CC) {
            case "drawArrays":
              return {
                Ey: [
                  [DC[1], DC[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Ey: [
                  [DC[1], DC[2]]
                ], instances: DC[3]
              };
            case "drawElements":
              return {
                Ey: [
                  [0, DC[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Ey: [
                  [0, DC[1]]
                ], instances: DC[4]
              };
            case "multiDrawArraysWEBGL": {
              const CC = DC[1],
                lC = DC[3],
                oC = DC[2],
                aC = DC[4],
                PC = [];
              for (let AC = 0; AC < DC[5]; AC++) PC.push([CC[oC + AC], lC[aC + AC]]);
              return {
                Ey: PC,
                instances: 1
              }
            }
            default:
              return {
                Ey: [], instances: 0
              }
          }
        }(DC, lC),
        vC = "inst" === PC.terrain ? LC : KC.reduce(((CC, DC) => {
          let [, lC] = DC;
          return CC + lC
        }), 0) / 6;
      if (iD[AC].draws++, iD[AC].faces += vC, null === PC.terrain) return;
      if (dC.context = CC, !PC.firstDraw) {
        PC.firstDraw = !0, BD(CC, aC, PC), ZD || (ZD = !0, JC(function(CC) {
          var DC;
          const lC = CC.getParameter(rC.DEPTH_FUNC),
            oC = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let aC = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in CC && CC.getParameter(rC.DRAW_FRAMEBUFFER_BINDING)) {
            const DC = CC;
            aC = DC.getFramebufferAttachmentParameter(rC.DRAW_FRAMEBUFFER, rC.DEPTH_ATTACHMENT, rC.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(DC.getFramebufferAttachmentParameter(rC.DRAW_FRAMEBUFFER,rC.DEPTH_ATTACHMENT,rC.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(DC.getFramebufferAttachmentParameter(rC.DRAW_FRAMEBUFFER,rC.DEPTH_ATTACHMENT,rC.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const PC = CC.getParameter(rC.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(DC=oC[lC])&&void 0!==DC?DC:`0x${lC.toString(16)}`} clear ${PC}${516===lC||518===lC?" (reverse-Z)":""}, samples ${String(CC.getParameter(rC.SAMPLES))}, ${aC}`
        }(CC)));
        const lC = CC.getError();
        lC !== rC.NO_ERROR && yD.gl < LD && (yD.gl++, JC(`GL error 0x${lC.toString(16)} after program ${sC(PC)}'s first terrain draw (${DC})`))
      }
      const bC = dC.pendingCheck;
      null !== bC && (bC.terrainDraws++, bC.draws.length < vD && HC(CC, aC, PC, DC, KC, LC))
    }
    let ZD = !1;
    const UD = new WeakSet;
    var TD = lC(5569),
      dD = lC(5805);
    const MD = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let ID = !1;
    const eD = new WeakSet,
      qD = new WeakMap,
      tD = new WeakMap,
      FD = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let JD = 0,
      OD = !1,
      VD = null,
      HD = {
        draws: 0,
        faces: 0
      };

    function WD(CC) {
      const DC = globalThis[CC];
      return null === DC || void 0 === DC ? void 0 : DC.prototype
    }

    function mD(CC) {
      return CC && "function" === typeof CC[Symbol.iterator] ? [...CC].sort().join(" ") : ""
    }

    function fD(CC, DC) {
      const lC = null !== CC && void 0 !== CC ? CC : {},
        oC = null !== DC && void 0 !== DC ? DC : Object.keys(Object.getPrototypeOf(lC)).concat(Object.keys(lC));
      return [...new Set(oC)].filter((CC => "number" === typeof lC[CC])).map((CC => `${CC} ${String(lC[CC])}`)).join(", ")
    }

    function GD(CC, DC) {
      var lC;
      const oC = null !== (lC = DC.vertex) && void 0 !== lC ? lC : {};
      if (oC.module && eD.has(oC.module)) {
        var aC;
        const lC = String(null !== (aC = oC.entryPoint) && void 0 !== aC ? aC : "");
        if (lC.startsWith("vs_packed") && qD.set(CC, lC), !OD) {
          var PC, AC, KC, LC, vC;
          OD = !0;
          const CC = null !== (PC = DC.depthStencil) && void 0 !== PC ? PC : {},
            oC = null !== (AC = DC.multisample) && void 0 !== AC ? AC : {},
            aC = String(null !== (KC = CC.depthCompare) && void 0 !== KC ? KC : "");
          JC(`WebGPU terrain pipeline ${lC}: depth ${String(null!==(LC=CC.format)&&void 0!==LC?LC:"none")} ${aC}${aC.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(vC=oC.count)&&void 0!==vC?vC:1)}`)
        }
      }
    }

    function gD(CC) {
      cD(CC, "setPipeline", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return tD.set(this, lC[0]), bD(CC, this, lC)
      }));
      for (const DC of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"]) cD(CC, DC, (CC => function() {
        const lC = tD.get(this),
          oC = lC ? qD.get(lC) : void 0;
        for (var aC = arguments.length, PC = new Array(aC), AC = 0; AC < aC; AC++) PC[AC] = arguments[AC];
        return void 0 !== oC && zD(DC, oC, PC), bD(CC, this, PC)
      }))
    }

    function zD(CC, DC, lC) {
      var oC;
      (HD.draws++, "draw" === CC || "drawIndexed" === CC) && (HD.faces += lC[0] * (null !== (oC = lC[1]) && void 0 !== oC ? oC : 1) / 6);
      if (null !== VD && VD.length < vD) {
        const oC = ("draw" === CC ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === CC ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((DC, oC) => {
          const aC = CC.endsWith("Indirect") ? lC[1] : lC[oC];
          return `${DC} ${String(null!==aC&&void 0!==aC?aC:"instances"===DC?1:0)}`
        }));
        VD.push(`  ${DC} ${CC} ${oC.join(" ")}`)
      }
    }

    function YD() {
      if (ID || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      ID = !0, cD(WD("GPU"), "requestAdapter", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return bD(CC, this, lC).then((CC => {
          var DC;
          CC ? function(CC) {
            var DC;
            const lC = null !== (DC = CC.info) && void 0 !== DC ? DC : {};
            JC(`WebGPU adapter ${["vendor","architecture","device","description"].map((CC=>{var DC;return`${CC} "${String(null!==(DC=lC[CC])&&void 0!==DC?DC:"")}"`})).join(" ")}${CC.isFallbackAdapter?" (fallback)":""}`), JC(`WebGPU adapter features ${mD(CC.features)}`), JC(`WebGPU adapter limits ${fD(CC.limits,MD)}`), OC(`WebGPU adapter all limits ${fD(CC.limits,null)}`)
          }(CC) : JC(`WebGPU requestAdapter(${JSON.stringify(null!==(DC=lC[0])&&void 0!==DC?DC:{})}) gave none`);
          return CC
        }))
      })), cD(WD("GPUAdapter"), "requestDevice", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return bD(CC, this, lC).then((CC => (function(CC) {
          JC(`WebGPU device features ${mD(CC.features)}`), JC(`WebGPU device limits ${fD(CC.limits,MD)}`), CC.addEventListener("uncapturederror", (CC => {
            if (FD.uncaptured < LD) {
              var DC, lC, oC;
              FD.uncaptured++;
              const aC = CC.error;
              JC(`WebGPU uncaptured ${null!==(DC=null===aC||void 0===aC||null===(lC=aC.constructor)||void 0===lC?void 0:lC.name)&&void 0!==DC?DC:"error"}: ${VC(String(null!==(oC=null===aC||void 0===aC?void 0:aC.message)&&void 0!==oC?oC:""),600)}`)
            }
          }));
          const DC = CC.lost;
          null === DC || void 0 === DC || DC.then((CC => {
            var DC;
            JC(`WebGPU device lost (${String(CC.reason)}): ${VC(String(null!==(DC=CC.message)&&void 0!==DC?DC:""),600)}`)
          }))
        }(CC), CC)), (CC => {
          throw JC(`WebGPU requestDevice failed: ${String(CC)}`), CC
        }))
      }));
      const CC = WD("GPUDevice");
      cD(CC, "createShaderModule", (CC => function() {
        for (var DC, lC, oC = arguments.length, aC = new Array(oC), PC = 0; PC < oC; PC++) aC[PC] = arguments[PC];
        const AC = bD(CC, this, aC);
        return function(CC, DC) {
          const lC = DC.includes("decodeQuad");
          lC && eD.add(CC);
          const oC = CC.getCompilationInfo;
          null === oC || void 0 === oC || oC.call(CC).then((CC => {
            if (0 === CC.messages.length && !lC) return;
            const DC = {};
            for (const lC of CC.messages) {
              var oC;
              DC[String(lC.type)] = (null !== (oC = DC[String(lC.type)]) && void 0 !== oC ? oC : 0) + 1
            }
            const aC = CC.messages.map((CC => `${String(CC.type)} ${String(CC.lineNum)}:${String(CC.linePos)} ${String(CC.message)}`)).join("\n");
            FD.compile < LD && (FD.compile++, JC(`WebGPU ${lC?"terrain ":""}shader module compiled: ${JSON.stringify(DC)}${aC?` first: ${VC(aC.split("\n")[0],300)}`:""}`)), aC && OC(`WebGPU shader module messages:\n${VC(aC)}`)
          }))
        }(AC, String(null !== (DC = (null !== (lC = aC[0]) && void 0 !== lC ? lC : {}).code) && void 0 !== DC ? DC : "")), AC
      })), cD(CC, "createRenderPipeline", (CC => function() {
        for (var DC, lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
        const PC = bD(CC, this, oC);
        return GD(PC, null !== (DC = oC[0]) && void 0 !== DC ? DC : {}), PC
      })), cD(CC, "createRenderPipelineAsync", (CC => function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return bD(CC, this, lC).then((CC => {
          var DC;
          return GD(CC, null !== (DC = lC[0]) && void 0 !== DC ? DC : {}), CC
        }), (CC => {
          var DC;
          throw function(CC, DC) {
            var lC, oC, aC;
            if (FD.rejected >= LD) return;
            FD.rejected++;
            const {
              reason: PC,
              message: AC
            } = null !== DC && void 0 !== DC ? DC : {}, KC = String(null !== (lC = (null !== (oC = CC.vertex) && void 0 !== oC ? oC : {}).entryPoint) && void 0 !== lC ? lC : "");
            JC(`WebGPU pipeline "${String(null!==(aC=CC.label)&&void 0!==aC?aC:"")}" ${KC} rejected (${String(null!==PC&&void 0!==PC?PC:"no reason")}): ${VC(String(null!==AC&&void 0!==AC?AC:DC),600)}`)
          }(null !== (DC = lC[0]) && void 0 !== DC ? DC : {}, CC), CC
        }))
      })), cD(WD("GPUCanvasContext"), "configure", (CC => function() {
        for (var DC, lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
        const PC = null !== (DC = oC[0]) && void 0 !== DC ? DC : {};
        var AC, KC;
        JD++ < 3 && JC(`WebGPU canvas ${String(PC.format)} ${String(null!==(AC=PC.colorSpace)&&void 0!==AC?AC:"srgb")} alpha ${String(null!==(KC=PC.alphaMode)&&void 0!==KC?KC:"opaque")}`);
        return bD(CC, this, oC)
      })), gD(WD("GPURenderPassEncoder")), gD(WD("GPURenderBundleEncoder"))
    }
    const ND = 1e4,
      pD = 6e4,
      Cl = 5e3,
      Dl = 3e3,
      ll = 100;
    let ol = null,
      al = !1,
      Pl = {
        ...TD.b
      },
      Al = !1,
      Kl = null,
      Ll = 0,
      vl = () => {};
    const bl = new Promise((CC => {
      vl = CC
    }));

    function cl() {
      var CC;
      al || (al = !0, Pl = Object.assign(window.bloxdRenderDebug ??= {
        ...TD.b
      }, {
        faceCull: "0" === (0, PC.o)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (CC = (0, PC.o)("adrenoProbe")) && void 0 !== CC ? CC : ""
      }), JC("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), hD || "undefined" === typeof window || (hD = !0, "undefined" !== typeof WebGL2RenderingContext && uD(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && uD(WebGLRenderingContext.prototype, !1)), YD(), (0, PC.c)("renderProbe", (() => {
        il("console")
      })), rl(), setInterval(Rl, Cl))
    }

    function hl(CC) {
      var DC, lC;
      cl(), ol = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.backend) && void 0 !== DC ? DC : null;
      const oC = `, renderer param ${null!==(lC=(0,PC.o)("renderer"))&&void 0!==lC?lC:"none"}, faceCull ${"0"===Pl.faceCull?"off (whole parts)":"on"}, adrenoProbe ${Pl.adrenoProbe||"none"}`;
      JC(`${(0,dD.d)(CC)}${null===CC?"":oC}`)
    }

    function kl() {
      const CC = performance.now(),
        DC = Ql(bl, ND, pD).then((DC => il(`${Math.round((performance.now()-CC)/1e3)} s after playable${DC?"":", no terrain drawn yet"}`)));
      (0, aC.e)(JC, (async () => {
        await DC, await Kl
      }))
    }
    async function Ql(CC, DC, lC) {
      const aC = (0, oC.b)(lC).then((() => !1));
      return await (0, oC.b)(DC), Promise.race([CC.then((() => !0)), aC])
    }

    function rl() {
      requestAnimationFrame((() => {
        Ll++, rl()
      }))
    }

    function yl() {
      var CC, DC, lC;
      if (Al) return;
      (Al = !0, JC(`renderer caps ${null!==(CC=Pl.caps)&&void 0!==CC?CC:"(not noted)"}; terrain fetch ${null!==(DC=Pl.fetch)&&void 0!==DC?DC:"(not noted)"}`), Pl.adrenoProbe) && JC(`adrenoProbe ${Pl.adrenoProbe} asked; in force (storage fetch only): ${null!==(lC=Pl.probe)&&void 0!==lC?lC:"(not noted)"}`);
      const oC = dC.context;
      if (oC) {
        for (const CC of function(CC) {
            var DC;
            const lC = [],
              oC = CC.getExtension("WEBGL_debug_renderer_info"),
              aC = oC ? CC.getParameter(oC.UNMASKED_VENDOR_WEBGL) : "(masked)",
              PC = oC ? CC.getParameter(oC.UNMASKED_RENDERER_WEBGL) : "(masked)";
            lC.push(`GL ${String(CC.getParameter(CC.VERSION))} | ${String(CC.getParameter(CC.SHADING_LANGUAGE_VERSION))} | ${String(CC.getParameter(CC.VENDOR))} / ${String(CC.getParameter(CC.RENDERER))}`), lC.push(`GL unmasked ${aC} / ${PC}`);
            const AC = [
              ["MAX_TEXTURE_SIZE", CC.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", CC.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", CC.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", CC.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", CC.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", CC.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", CC.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in CC && AC.push(["MAX_UNIFORM_BLOCK_SIZE", CC.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", CC.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", CC.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", CC.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), lC.push(`GL limits ${AC.map((DC=>{let[lC,oC]=DC;return`${lC} ${String(CC.getParameter(oC))}`})).join(", ")}`);
            const KC = (DC, lC) => {
              const oC = CC.getShaderPrecisionFormat(DC, CC.HIGH_FLOAT),
                aC = CC.getShaderPrecisionFormat(DC, CC.HIGH_INT);
              return `${lC} highp float ${oC?`${oC.rangeMin}/${oC.rangeMax}/${oC.precision}`:"?"} int ${aC?`${aC.rangeMin}/${aC.rangeMax}/${aC.precision}`:"?"}`
            };
            lC.push(`GL precision ${KC(CC.VERTEX_SHADER,"VS")}, ${KC(CC.FRAGMENT_SHADER,"FS")}`);
            const LC = CC.getContextAttributes();
            return lC.push(`GL context ${JSON.stringify(LC)} drawingBuffer ${CC.drawingBufferWidth}x${CC.drawingBufferHeight}${"drawingBufferFormat"in CC?` format 0x${Number(CC.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in CC?` ${String(CC.drawingBufferColorSpace)}`:""}`), lC.push(`GL extensions ${(null!==(DC=CC.getSupportedExtensions())&&void 0!==DC?DC:[]).join(" ")}`), lC
          }(oC)) JC(CC);
        ! function() {
          if (!dC.context) return;
          let CC = 0,
            DC = 0;
          for (const [lC, oC] of ZC) !oC.gl.isContextLost() && oC.gl.isProgram(lC) && (DC++, BD(oC.gl, lC, oC), null !== oC.terrain && CC++);
          JC(`programs: ${DC} live of ${ZC.length} linked, ${CC} packed terrain; CPU page copies ${Math.round(dC.shadowBytes/1048576)} MiB (${dC.uncopied} over budget)`)
        }()
      }
    }

    function il(CC) {
      return Kl ??= async function(CC) {
        yl(), "webgpu" === ol ? (Xl(), "1" === Pl.slotCheck && JC("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), Pl.slotCheck = "1", await
          function(CC) {
            if (null !== VD) return Promise.resolve();
            const DC = [];
            return VD = DC, new Promise((lC => {
              setTimeout((() => {
                VD = null, JC(`WebGPU draw ranges (${CC}): ${DC.length} terrain draws recorded in a second (first ${vD}; bundles replay without new ones)`);
                for (const CC of DC) JC(CC);
                lC()
              }), 1e3)
            }))
          }(CC), await async function() {
            if (await (0, TD.f)(Pl, "slotCheck", ["1"], Dl, ll), "1" === Pl.slotCheck) return void JC(`slot check: no answer in ${Dl} ms (only the storage fetch has one; a later answer logs on its own)`);
            Xl()
          }()) : await AD(CC);
        JC(`check (${CC}) done: bloxdDebug.save() downloads it all`)
      }(CC).catch((DC => {
        JC(`check (${CC}) failed: ${String(DC)}`)
      })).finally((() => {
        Kl = null
      })), Kl
    }

    function Xl() {
      void 0 !== Pl.slotCheck && "1" !== Pl.slotCheck && (JC(Pl.slotCheck), delete Pl.slotCheck)
    }

    function Rl() {
      const CC = CC => Ll ? (CC / Ll).toFixed(1) : "0",
        DC = function() {
          const CC = HD;
          return HD = {
            draws: 0,
            faces: 0
          }, CC
        }(),
        lC = function() {
          const CC = iD;
          return iD = {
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
          }, CC
        }(),
        oC = function() {
          const CC = XD;
          return XD = {
            buffer: 0,
            texture: 0
          }, CC
        }();
      Xl(), ("webgpu" === ol ? DC.draws : lC.inst.draws + lC.tex.draws) > 0 && vl();
      const aC = "webgpu" === ol ? [`terrain ${CC(DC.draws)} draws ${CC(DC.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((CC => lC[CC].draws > 0)).map((DC => `${DC} ${CC(lC[DC].draws)} draws ${CC(lC[DC].faces)} faces a frame`));
      JC(`${Ll} frames: ${aC.join(", ")||"no draws"}; uploaded ${Math.round(oC.buffer/1024)} KiB to buffers, ${Math.round(oC.texture/1024)} KiB to data textures`), Ll = 0
    }
  },
  5805: (CC, DC, lC) => {
    function oC(CC) {
      if (null === CC) return "backend: none picked (no renderer build)";
      const DC = CC.adapter ? `${CC.adapter.vendor}/${CC.adapter.architecture}` : "none";
      return `backend ${CC.backend}: reason ${CC.reason}, source ${CC.source}, adapter ${DC}`
    }
    lC.d(DC, {
      d: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);