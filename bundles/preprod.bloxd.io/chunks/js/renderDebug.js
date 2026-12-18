export const id = 69;
export const ids = [69];
export const modules = {
  7638: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(23),
      qe = Ne(29),
      ye = Ne(1663),
      Ye = Ne(1723);
    const te = 3e4,
      le = 1e3;

    function se() {
      return "visible" === document.visibilityState && "inGame" === Me.d.get("gameState") && (0, ye.E)()
    }

    function Qe(ee, Pe) {
      (0, Ye.q)() || function(ee, Pe, Ne) {
        let Me = 0;
        const qe = setInterval((() => {
          Pe() && (Me += le, Me >= ee && (clearInterval(qe), Ne()))
        }), le)
      }(te, se, (() => {
        Pe().then((() => {
          ee(`saved for the player after ${te/1e3} s of play`), (0, Ye.E)(), qe.l.Dx("chat", {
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
  7631: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      installRenderDebug: () => oP,
      renderDebugPlayable: () => GP,
      startRenderDebug: () => gP,
      waitForDraw: () => rP
    });
    var Me = Ne(2527),
      qe = Ne(7638),
      ye = Ne(1723);
    const Ye = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function te(ee) {
      return 7 & ee
    }

    function le(ee) {
      return ee >>> 11 & 1
    }

    function se(ee) {
      return [1 + (ee >>> 18 & 63), 1 + (ee >>> 24 & 63)]
    }

    function Qe(ee, Pe) {
      const [Ne, , Me] = ee, qe = te(Me), ye = function(ee, Pe, Ne) {
        return Pe + (1 === (22 >>> ee & 1) ? 4 - Ne : Ne) & 3
      }(qe, le(Me), Pe), Ye = qe >>> 1, [Qe, xe] = se(Ne), Re = 1 === ye || 2 === ye ? Qe : 0, Le = ye >= 2 ? xe : 0, me = [63 & Ne, Ne >>> 6 & 63, Ne >>> 12 & 63];
      return me[2 === Ye ? 0 : 2] += Re, me[1 === Ye ? 0 : 1] += Le, me[1] += function(ee, Pe, Ne) {
        if (ee >>> 21 & 1) return 0;
        const Me = Pe >>> 1 !== 1;
        return (Me ? Ne >= 2 : 2 === Pe) ? -(ee >>> 12 & 15) / 16 : Me ? (ee >>> 24 & 15) / 16 : 0
      }(Me, qe, ye), me
    }

    function xe(ee) {
      const Pe = Math.max(...se(ee[0]));
      return 1 === Pe ? "1" : Pe <= 4 ? "2-4" : Pe <= 16 ? "5-16" : "17-64"
    }
    const Re = 16;

    function Le(ee) {
      let Pe = 2166136261;
      for (let Ne = 0; Ne < ee.length; Ne++) Pe = Math.imul(Pe ^ ee[Ne], 16777619);
      return Pe >>> 0
    }

    function me(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Me = Math.max(0, Pe - Ne),
        qe = Math.min(ee.length, Pe + Ne),
        ye = [];
      for (let Ye = Me; Ye < qe; Ye++) {
        const Ne = ee[Ye].toString(16).padStart(2, "0");
        ye.push(Ye === Pe ? `[${Ne}]` : Ne)
      }
      return ye.join(" ")
    }
    var he = Ne(7642);
    class ue {
      constructor(ee, Pe) {
        this.print = ee, this.now = Pe, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Ax = [], this.dropped = 0
      }
      line(ee) {
        const Pe = this.now();
        if (Pe - this.second >= 1e3 && (this.second = Pe, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ee);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ee} (the last line here: the rest go to bloxdDebug.save())` : ee)
      }
      keep(ee) {
        this.sections++, this.store(ee)
      }
      store(ee) {
        this.Ax.push(`${new Date(Date.now()).toISOString()} ${ee}`), this.Ax.length > 2e4 && (this.Ax.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.Ax].join("\n")
      }
    }
    let He = null;

    function Xe() {
      if (null === He) {
        const ee = new ue((ee => {
          (0, ye.l)("render", ee)
        }), (() => performance.now()));
        (0, ye.h)("render", (() => ee.dump())), He = ee
      }
      return He
    }

    function de(ee) {
      Xe().line(ee)
    }

    function Ve(ee) {
      Xe().keep(ee)
    }

    function Fe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ee.length <= Pe ? ee : `${ee.slice(0,Pe)}... (${ee.length-Pe} more characters)`
    }

    function Se(ee, Pe, Ne, Me, qe, ye) {
      const Ye = he.P.pendingCheck;
      if (null === Ye) return;
      const te = "undefined" !== typeof WebGL2RenderingContext && ee instanceof WebGL2RenderingContext,
        le = {
          gl: ee,
          program: Ne,
          call: Me,
          FR: qe,
          instances: ye,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Ye.draws.push(le), te) try {
        const Me = function(ee) {
          const Pe = [],
            Ne = new Map,
            Me = Math.min(16, ee.getParameter(he.o.MAX_VERTEX_ATTRIBS));
          for (let qe = 0; qe < Me; qe++) {
            if (!ee.getVertexAttrib(qe, he.o.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Me = ee.getVertexAttrib(qe, he.o.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              ye = ee.getVertexAttribOffset(qe, he.o.VERTEX_ATTRIB_ARRAY_POINTER),
              Ye = ee.getVertexAttrib(qe, he.o.VERTEX_ATTRIB_ARRAY_STRIDE),
              te = ee.getVertexAttrib(qe, he.o.VERTEX_ATTRIB_ARRAY_SIZE),
              le = ee.getVertexAttrib(qe, he.o.VERTEX_ATTRIB_ARRAY_TYPE),
              se = "VERTEX_ATTRIB_ARRAY_INTEGER" in ee && ee.getVertexAttrib(qe, he.o.VERTEX_ATTRIB_ARRAY_INTEGER),
              Qe = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ee ? ee.getVertexAttrib(qe, he.o.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Ne.set(qe, {
              buffer: Me,
              offset: ye,
              stride: Ye
            }), Pe.push(`@${qe} buf#${(0,he.R)(Me)} +${ye} stride ${Ye} ${te}x0x${le.toString(16)}${se?" int":""} div ${Qe}`)
          }
          return {
            lines: Pe,
            byLocation: Ne
          }
        }(ee);
        if (le.attributes = Me.lines, "inst" === Ne.terrain) {
          const {
            group: qe,
            chunk: te
          } = function(ee, Pe, Ne) {
            const Me = Pe.get(he.e),
              qe = ee.getVertexAttrib(he.e, he.o.CURRENT_VERTEX_ATTRIB),
              ye = Me ? `+${Me.offset}` : qe ? Array.from(qe).slice(0, 3).join(",") : "?";
            let Ye = Ne.groups.get(ye);
            return void 0 === Ye && (Ye = Ne.groups.size, Ne.groups.set(ye, Ye)), {
              group: Ye,
              chunk: ye
            }
          }(ee, Me.byLocation, Ye);
          le.group = qe, le.chunk = te;
          for (const ee of [he.J, he.s]) {
            var se;
            const Pe = null === (se = Me.byLocation.get(ee)) || void 0 === se ? void 0 : se.buffer;
            Pe && le.pages.push({
              kind: "buf",
              buffer: Pe
            })
          }! function(ee, Pe, Ne, Me, qe, ye, Ye) {
            const te = Me.get(he.J),
              le = Ye.parts.get(ye);
            if (void 0 === le && Ye.parts.size >= he.u) return;
            const se = Math.min(qe, he.B, he.x - (null !== le && void 0 !== le ? le : 0));
            if (null === te || void 0 === te || !te.buffer || se <= 0) return;
            const Qe = Ze(ee, Pe, Ne);
            if (!Qe) return;
            const xe = te.stride || 12,
              Re = ke(ee, te.buffer, te.offset, (se - 1) * xe + 12),
              Le = new DataView(Re.buffer),
              me = function(ee, Pe) {
                const Ne = function(ee) {
                    const Pe = ve.get(ee);
                    if (void 0 !== Pe && (null === Pe || ee.isProgram(Pe))) return Pe;
                    he.P.inProbe = !0;
                    let Ne = null;
                    try {
                      Ne = je(ee, De, Je, "fed", "the record feed")
                    } finally {
                      he.P.inProbe = !1
                    }
                    return ve.set(ee, Ne), Ne
                  }(ee),
                  Me = Ne ? We(ee, Ne, Pe, (() => {
                    ee.drawArraysInstanced(he.o.POINTS, 0, 1, Pe)
                  }), "decode probe input (the record feed)") : null;
                return Me ? new Uint32Array(Me.buffer) : null
              }(ee, se);
            me || Ye.fed.failed++;
            const ue = We(ee, Qe, 4 * se, (() => {
              ee.drawArraysInstanced(he.o.POINTS, 0, 4, se)
            }));
            if (!ue) return;
            Ye.parts.set(ye, (null !== le && void 0 !== le ? le : 0) + se);
            for (let he = 0; he < se; he++) {
              const ee = he * xe,
                Pe = [Le.getUint32(ee, !0), Le.getUint32(ee + 4, !0), Le.getUint32(ee + 8, !0)],
                Ne = me ? [me[3 * he], me[3 * he + 1], me[3 * he + 2]] : Pe;
              me && (Ye.fed.records++, Ne.some(((ee, Ne) => ee !== Pe[Ne])) && (Ye.fed.differing++, Ye.fed.first.length < 8 && Ye.fed.first.push(`part ${ye} instance ${he}: fed ${Ne.map(we).join(" ")} buffer ${Pe.map(we).join(" ")}`)));
              for (let Me = 0; Me < 4; Me++) {
                const ee = 3 * (4 * he + Me);
                Ye.vertices.push({
                  record: Ne,
                  slot: Me,
                  group: ye,
                  gpu: [ue[ee], ue[ee + 1], ue[ee + 2]]
                })
              }
            }
          }(ee, Pe, Ne, Me.byLocation, ye, qe, Ye)
        } else {
          const Me = pe(ee, Pe, 16),
            ye = pe(ee, Pe, 8);
          for (const ee of [Me, ye]) ee && le.pages.push({
            kind: "tex",
            texture: ee
          });
          Me && function(ee, Pe, Ne, Me, qe, ye) {
            if (ye.parts.size >= he.u) return;
            const Ye = Ze(ee, Pe, Ne);
            if (!Ye) return;
            let te = 6 * he.x;
            const le = [];
            for (const [Le, me] of qe) {
              const ee = Math.min(me, te, Math.max(6, 6 * Math.floor(he.x / qe.length)));
              ee > 0 && (le.push([Le, ee]), te -= ee)
            }
            const se = le.reduce(((ee, Pe) => {
                let [, Ne] = Pe;
                return ee + Ne
              }), 0),
              Qe = We(ee, Ye, se, (() => {
                for (const [Pe, Ne] of le) ee.drawArrays(he.o.POINTS, Pe, Ne)
              }));
            if (!Qe) return;
            let xe = 0;
            for (const [Le, me] of le) {
              const Pe = Math.floor(Le / 6),
                Ne = Math.floor((Le + me - 1) / 6) - Pe + 1,
                qe = Ae(ee, Me, he.m, Pe, Ne);
              for (let ee = Le; ee < Le + me; ee++, xe++) {
                var Re;
                const Ne = 4 * (Math.floor(ee / 6) - Pe),
                  Me = [qe[Ne], qe[Ne + 1], qe[Ne + 2]];
                ye.parts.set(qe[Ne + 3], (null !== (Re = ye.parts.get(qe[Ne + 3])) && void 0 !== Re ? Re : 0) + (ee % 6 === 0 ? 1 : 0)), ye.vertices.push({
                  record: Me,
                  slot: he.i[ee % 6],
                  group: qe[Ne + 3],
                  gpu: [Qe[3 * xe], Qe[3 * xe + 1], Qe[3 * xe + 2]]
                })
              }
            }
          }(ee, Pe, Ne, Me, qe, Ye)
        }
      } catch (Qe) {
        de(`decode probe failed on program ${(0,he.U)(Ne)}: ${String(Qe)}`)
      }
    }

    function Ze(ee, Pe, Ne) {
      if (void 0 !== Ne.probe) return Ne.probe && Ke(ee, Pe, Ne.probe), Ne.probe;
      Ne.probe = null, he.P.inProbe = !0;
      try {
        Ne.probe = function(ee, Pe) {
          return je(ee, (0, he.T)(Pe.vertex), Pe.fragment, he.A, `program ${(0,he.U)(Pe)}'s twin`)
        }(ee, Ne)
      } finally {
        he.P.inProbe = !1
      }
      return Ne.probe && Ke(ee, Pe, Ne.probe), Ne.probe
    }

    function je(ee, Pe, Ne, Me, qe) {
      const ye = [ee.createShader(he.o.VERTEX_SHADER), ee.createShader(he.o.FRAGMENT_SHADER)],
        Ye = ee.createProgram();
      if (!Ye || !ye[0] || !ye[1]) return null;
      ee.shaderSource(ye[0], Pe), ee.shaderSource(ye[1], Ne);
      for (const le of ye) ee.compileShader(le), ee.attachShader(Ye, le);
      ee.transformFeedbackVaryings(Ye, [Me], he.o.INTERLEAVED_ATTRIBS), ee.linkProgram(Ye);
      for (const le of ye) ee.deleteShader(le);
      var te;
      return ee.getProgramParameter(Ye, he.o.LINK_STATUS) ? Ye : (de(`decode probe: ${qe} failed to link: ${Fe(null!==(te=ee.getProgramInfoLog(Ye))&&void 0!==te?te:"",300)}`), ee.deleteProgram(Ye), null)
    }

    function Ke(ee, Pe, Ne) {
      const Me = ee.getProgramParameter(Pe, he.o.ACTIVE_UNIFORM_BLOCKS);
      for (let te = 0; te < Me; te++) {
        const Me = ee.getActiveUniformBlockName(Pe, te),
          qe = null === Me ? he.o.INVALID_INDEX : ee.getUniformBlockIndex(Ne, Me);
        qe !== he.o.INVALID_INDEX && ee.uniformBlockBinding(Ne, qe, ee.getActiveUniformBlockParameter(Pe, te, he.o.UNIFORM_BLOCK_BINDING))
      }
      const qe = ee.getParameter(he.o.CURRENT_PROGRAM);
      ee.useProgram(Ne);
      const ye = ee.getProgramParameter(Pe, he.o.ACTIVE_UNIFORMS),
        Ye = ee.getActiveUniforms(Pe, [...Array(ye).keys()], he.o.UNIFORM_BLOCK_INDEX);
      for (let te = 0; te < ye; te++) {
        const Me = ee.getActiveUniform(Pe, te);
        if (!Me || -1 !== Ye[te]) continue;
        const qe = Me.name.replace(/\[0\]$/, "");
        for (let ye = 0; ye < Me.size; ye++) {
          const Ye = Me.size > 1 ? `${qe}[${ye}]` : Me.name,
            te = ee.getUniformLocation(Pe, Ye),
            le = ee.getUniformLocation(Ne, Ye);
          te && le && ze(ee, le, Me.type, ee.getUniform(Pe, te))
        }
      }
      ee.useProgram(qe)
    }

    function ze(ee, Pe, Ne, Me) {
      const qe = ArrayBuffer.isView(Me) ? Array.from(Me) : [Number(Me)];
      switch (Ne) {
        case he.o.FLOAT:
          return void ee.uniform1f(Pe, qe[0]);
        case he.o.FLOAT_VEC2:
          return void ee.uniform2fv(Pe, qe);
        case he.o.FLOAT_VEC3:
          return void ee.uniform3fv(Pe, qe);
        case he.o.FLOAT_VEC4:
          return void ee.uniform4fv(Pe, qe);
        case he.o.FLOAT_MAT3:
          return void ee.uniformMatrix3fv(Pe, !1, qe);
        case he.o.FLOAT_MAT4:
          return void ee.uniformMatrix4fv(Pe, !1, qe);
        case he.o.UNSIGNED_INT:
          return void ee.uniform1ui(Pe, qe[0]);
        case he.o.UNSIGNED_INT_VEC2:
          return void ee.uniform2uiv(Pe, qe);
        case he.o.UNSIGNED_INT_VEC3:
          return void ee.uniform3uiv(Pe, qe);
        case he.o.UNSIGNED_INT_VEC4:
          return void ee.uniform4uiv(Pe, qe);
        case he.o.INT_VEC2:
          return void ee.uniform2iv(Pe, qe);
        case he.o.INT_VEC3:
          return void ee.uniform3iv(Pe, qe);
        case he.o.INT_VEC4:
          return void ee.uniform4iv(Pe, qe);
        default:
          ee.uniform1i(Pe, qe[0])
      }
    }

    function We(ee, Pe, Ne, Me) {
      let qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const ye = ee.getParameter(he.o.CURRENT_PROGRAM),
        Ye = ee.getParameter(he.o.TRANSFORM_FEEDBACK_BINDING),
        te = ee.getParameter(he.o.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        le = ee.getParameter(he.o.COPY_READ_BUFFER_BINDING),
        se = ee.isEnabled(he.o.RASTERIZER_DISCARD),
        Qe = ee.createTransformFeedback(),
        xe = ee.createBuffer();
      he.P.inProbe = !0;
      try {
        const ye = ee.getError();
        ye !== he.o.NO_ERROR && de(`GL error 0x${ye.toString(16)} pending before the decode probe (the renderer's)`), ee.useProgram(Pe), ee.bindTransformFeedback(he.o.TRANSFORM_FEEDBACK, Qe), ee.bindBuffer(he.o.TRANSFORM_FEEDBACK_BUFFER, xe), ee.bufferData(he.o.TRANSFORM_FEEDBACK_BUFFER, 12 * Ne, he.o.STREAM_READ), ee.bindBufferBase(he.o.TRANSFORM_FEEDBACK_BUFFER, 0, xe), ee.enable(he.o.RASTERIZER_DISCARD), ee.beginTransformFeedback(he.o.POINTS), Me(), ee.endTransformFeedback(), ee.bindBufferBase(he.o.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Ye = ee.getError();
        if (Ye !== he.o.NO_ERROR) return de(`${qe}: GL error 0x${Ye.toString(16)} on the feedback draw`), null;
        const te = new Float32Array(3 * Ne);
        return ee.bindBuffer(he.o.COPY_READ_BUFFER, xe), ee.getBufferSubData(he.o.COPY_READ_BUFFER, 0, te), te
      } finally {
        se || ee.disable(he.o.RASTERIZER_DISCARD), ee.bindTransformFeedback(he.o.TRANSFORM_FEEDBACK, Ye), ee.bindBuffer(he.o.TRANSFORM_FEEDBACK_BUFFER, te), ee.bindBuffer(he.o.COPY_READ_BUFFER, le), ee.deleteTransformFeedback(Qe), ee.deleteBuffer(xe), ee.useProgram(ye), he.P.inProbe = !1
      }
    }

    function ke(ee, Pe, Ne, Me) {
      const qe = ee.getParameter(he.o.COPY_READ_BUFFER_BINDING),
        ye = new Uint8Array(Me);
      return ee.bindBuffer(he.o.COPY_READ_BUFFER, Pe), ee.getBufferSubData(he.o.COPY_READ_BUFFER, Ne, ye), ee.bindBuffer(he.o.COPY_READ_BUFFER, qe), ye
    }
    const De = `#version 300 es\nlayout(location = ${he.J}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Je = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      ve = new WeakMap;

    function pe(ee, Pe, Ne) {
      const Me = ee.getProgramParameter(Pe, he.o.ACTIVE_UNIFORMS),
        qe = ee.getParameter(he.o.ACTIVE_TEXTURE);
      try {
        for (let qe = 0; qe < Me; qe++) {
          const Me = ee.getActiveUniform(Pe, qe);
          if ((null === Me || void 0 === Me ? void 0 : Me.type) !== he.o.UNSIGNED_INT_SAMPLER_2D) continue;
          const ye = ee.getUniformLocation(Pe, Me.name),
            Ye = ye ? ee.getUniform(Pe, ye) : -1;
          if (Ye < 0) continue;
          ee.activeTexture(he.o.TEXTURE0 + Ye);
          const te = ee.getParameter(he.o.TEXTURE_BINDING_2D);
          if (te && he.N.get(te) === Ne) return te
        }
        return null
      } finally {
        ee.activeTexture(qe)
      }
    }

    function Ae(ee, Pe, Ne, Me, qe) {
      const ye = new Uint32Array(4 * qe),
        Ye = ee.getParameter(he.o.READ_FRAMEBUFFER_BINDING),
        te = ee.createFramebuffer();
      ee.bindFramebuffer(he.o.READ_FRAMEBUFFER, te), ee.framebufferTexture2D(he.o.READ_FRAMEBUFFER, he.o.COLOR_ATTACHMENT0, he.o.TEXTURE_2D, Pe, 0);
      try {
        let Pe = 0;
        for (; Pe < qe;) {
          const Ye = Me + Pe,
            te = Ye % Ne,
            le = Math.min(qe - Pe, Ne - te);
          ee.readPixels(te, Math.floor(Ye / Ne), le, 1, he.o.RGBA_INTEGER, he.o.UNSIGNED_INT, ye.subarray(4 * Pe, 4 * (Pe + le))), Pe += le
        }
      } finally {
        ee.bindFramebuffer(he.o.READ_FRAMEBUFFER, Ye), ee.deleteFramebuffer(te)
      }
      return ye
    }

    function ne(ee, Pe, Ne) {
      let Me = 0,
        qe = 0;
      for (let le = 0; le < Pe.bytes.length; le += he.r) {
        Me++;
        const ee = Math.min(le + he.r, Pe.bytes.length);
        Le(Pe.bytes.subarray(le, ee)) !== Le(Ne.subarray(le, ee)) && qe++
      }
      const ye = `${ee} ${Pe.bytes.length} B cpu ${Le(Pe.bytes).toString(16)} gpu ${Le(Ne).toString(16)}, ${qe}/${Me} blocks differ${Pe.missed?`, ${Pe.missed} GPU-side writes uncopied`:""}`;
      if (0 === qe) return ye;
      const {
        count: Ye,
        offsets: te
      } = function(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Me = Math.min(ee.length, Pe.length);
        let qe = Math.abs(ee.length - Pe.length);
        const ye = [];
        for (let Ye = 0; Ye < Me; Ye++) ee[Ye] !== Pe[Ye] && (qe++, ye.length < Ne && ye.push(Ye));
        return {
          count: qe,
          offsets: ye
        }
      }(Pe.bytes, Ne);
      return Ve([`${ye}: ${Ye} bytes differ`, ...te.map((ee => `  +${ee}: cpu ${me(Pe.bytes,ee)} | gpu ${me(Ne,ee)}`))].join("\n")), `${ye}: ${Ye} bytes differ, first at ${te.join(", ")} (context in the saved file)`
    }

    function Ue(ee) {
      if (0 === ee.vertices.length) return void de(`decode probe (${ee.reason}): no terrain draw probed (${ee.draws.length} seen)`);
      const Pe = function(ee) {
          const Pe = new Map;
          for (const Me of ee) {
            const ee = Pe.get(Me.group);
            ee ? ee.push(Me) : Pe.set(Me.group, [Me])
          }
          const Ne = {
            vertices: ee.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Me, qe] of Pe) {
            const ee = new Map,
              Pe = qe.map((Pe => {
                const Ne = Qe(Pe.record, Pe.slot),
                  Me = [Pe.gpu[0] - Ne[0], Pe.gpu[1] - Ne[1], Pe.gpu[2] - Ne[2]],
                  qe = Me.map((ee => Math.round(64 * ee))).join(","),
                  ye = ee.get(qe);
                return ye ? ye.count++ : ee.set(qe, {
                  count: 1,
                  offset: Me
                }), Ne
              }));
            let ye = [0, 0, 0],
              Ye = 0;
            for (const Ne of ee.values()) Ne.count > Ye && (Ye = Ne.count, ye = Ne.offset);
            Ne.translations.set(Me, ye), qe.forEach(((ee, Me) => {
              var qe;
              const Ye = [Pe[Me][0] + ye[0], Pe[Me][1] + ye[1], Pe[Me][2] + ye[2]];
              if (Ye.every(((Pe, Ne) => {
                  return Me = ee.gpu[Ne], qe = Pe, Math.abs(Me - qe) <= Math.max(.001, 1e-6 * Math.abs(qe));
                  var Me, qe
                }))) return;
              Ne.mismatches++, Ne.byDirection[te(ee.record[2])]++, Ne.byDiagonal[le(ee.record[2])]++;
              const se = xe(ee.record);
              Ne.byBand[se] = (null !== (qe = Ne.byBand[se]) && void 0 !== qe ? qe : 0) + 1, Ne.first.length < Re && Ne.first.push({
                ...ee,
                expected: Ye
              })
            }))
          }
          return Ne
        }(ee.vertices),
        Ne = Pe.byDirection.map(((ee, Pe) => ee ? `${Ye[Pe]} ${ee}` : "")).filter(Boolean).join(" "),
        Me = Object.entries(Pe.byBand).map((ee => {
          let [Pe, Ne] = ee;
          return `${Pe}: ${Ne}`
        })).join(" ");
      if (de(`decode probe (${ee.reason}): ${Pe.mismatches}/${Pe.vertices} vertices differ from the CPU decode over ${ee.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Pe.mismatches ? ` by direction [${Ne}] diagonal [0: ${Pe.byDiagonal[0]} 1: ${Pe.byDiagonal[1]}] extent [${Me}]` : "")), ee.fed.records > 0 || ee.fed.failed > 0) {
        de(`decode probe input: ${ee.fed.differing}/${ee.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ee.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ee.fed.failed ? `; the feed failed on ${ee.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Pe of ee.fed.first) de(`  ${Pe}`)
      }
      for (const qe of Pe.first) {
        const [ee, Pe, Ne] = qe.record;
        de(`  mismatch part ${qe.group} r0 ${ee.toString(16)} r1 ${Pe.toString(16)} r2 ${Ne.toString(16)} slot ${qe.slot} (${Ye[te(Ne)]}): expected ${qe.expected.map(Ee).join(",")} gpu ${qe.gpu.map(Ee).join(",")}`)
      }
      Ve(`decode probe translations: ${[...Pe.translations].map((ee=>{let[Pe,Ne]=ee;return`${Pe}: ${Ne.map(Ee).join(",")}`})).join("; ")}`)
    }

    function we(ee) {
      return ee.toString(16)
    }

    function Ee(ee) {
      return Number.isInteger(ee) ? String(ee) : ee.toFixed(3)
    }

    function Te(ee) {
      return null !== he.P.pendingCheck ? Promise.resolve() : new Promise((Pe => {
        let Ne = !1;
        const Me = {
          reason: ee,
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
        he.P.pendingCheck = Me;
        const qe = () => {
            he.P.pendingCheck = null;
            try {
              ! function(ee) {
                de(`draw ranges (${ee.reason}): ${ee.terrainDraws} terrain draws in the frame, the first ${ee.draws.length} here`);
                for (const Pe of ee.draws) {
                  const ee = Pe.FR.slice(0, 8).map((ee => {
                      let [Pe, Ne] = ee;
                      return `${Pe}+${Ne}`
                    })).join(" "),
                    Ne = Pe.FR.length > 8 ? ` (+${Pe.FR.length-8} ranges)` : "";
                  de(`  ${(0,he.U)(Pe.program)} ${Pe.program.terrain} ${Pe.call} ${ee}${Ne} x${Pe.instances}${Pe.group>=0?` part ${Pe.group} chunk ${Pe.chunk}`:""} | ${Pe.attributes.join(" | ")}`)
                }
              }(Me), Ue(Me);
              Me.draws.some((ee => "undefined" !== typeof WebGL2RenderingContext && ee.gl instanceof WebGL2RenderingContext)) || 0 === Me.draws.length ? function(ee) {
                const Pe = [],
                  Ne = new Map;
                for (const Me of ee)
                  if ("undefined" !== typeof WebGL2RenderingContext && Me.gl instanceof WebGL2RenderingContext)
                    for (const ee of Me.pages) Ne.set("buf" === ee.kind ? ee.buffer : ee.texture, {
                      page: ee,
                      gl: Me.gl
                    });
                for (const [Me, {
                    page: qe,
                    gl: ye
                  }] of Ne) {
                  const ee = he.W.get(Me);
                  if (!ee) {
                    Pe.push(`${qe.kind}#${(0,he.R)(Me)}: no CPU copy (${he.P.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === qe.kind) {
                    Pe.push(ne(`buf#${ee.id}`, ee, ke(ye, qe.buffer, 0, ee.bytes.length)));
                    continue
                  }
                  const Ne = Ae(ye, qe.texture, ee.width, 0, ee.width * ee.height),
                    Ye = 16 === ee.texelBytes ? new Uint8Array(Ne.buffer) : new Uint8Array(new Uint16Array(Ne).buffer);
                  Pe.push(ne(`tex#${ee.id} (${16===ee.texelBytes?"records":"light"})`, ee, Ye))
                }
                for (const Me of Pe) de(`page readback ${Me}`)
              }(Me.draws) : de("page readback: none on WebGL1 (no buffer readback)")
            } catch (ee) {
              de(`check failed: ${String(ee)}`)
            }
            Pe()
          },
          ye = () => {
            if (Me.draws.length > 0 && !Ne) return Ne = !0, void setTimeout(qe, 0);
            Ne || requestAnimationFrame(ye)
          };
        requestAnimationFrame(ye), setTimeout((() => {
          Ne || (Ne = !0, qe())
        }), 5e3)
      }))
    }
    var oe = Ne(7647);
    let ge = !1;
    const Ge = new WeakMap,
      re = new WeakMap,
      Be = new WeakMap,
      Ce = {
        gl: 0,
        lost: 0
      };
    let fe = {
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
      Ie = {
        buffer: 0,
        texture: 0
      },
      ie = 0;

    function Oe(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ee instanceof ArrayBuffer) return new Uint8Array(ee, Pe, Ne || void 0);
      if (!ArrayBuffer.isView(ee)) return null;
      const Me = "BYTES_PER_ELEMENT" in ee ? ee.BYTES_PER_ELEMENT : 1,
        qe = ee.byteOffset + Pe * Me,
        ye = Ne ? Ne * Me : ee.byteLength - Pe * Me;
      return new Uint8Array(ee.buffer, qe, Math.max(0, ye))
    }

    function ce(ee, Pe) {
      const Ne = function(ee) {
        switch (ee) {
          case he.o.ARRAY_BUFFER:
            return he.o.ARRAY_BUFFER_BINDING;
          case he.o.ELEMENT_ARRAY_BUFFER:
            return he.o.ELEMENT_ARRAY_BUFFER_BINDING;
          case he.o.COPY_READ_BUFFER:
            return he.o.COPY_READ_BUFFER_BINDING;
          case he.o.COPY_WRITE_BUFFER:
            return he.o.COPY_WRITE_BUFFER_BINDING;
          case he.o.UNIFORM_BUFFER:
            return he.o.UNIFORM_BUFFER_BINDING;
          case he.o.PIXEL_UNPACK_BUFFER:
            return he.o.PIXEL_UNPACK_BUFFER_BINDING;
          case he.o.TRANSFORM_FEEDBACK_BUFFER:
            return he.o.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Pe);
      return Ne ? ee.getParameter(Ne) : null
    }

    function ae(ee) {
      const Pe = he.W.get(ee);
      Pe && (he.P.shadowBytes -= Pe.bytes.length, he.W.delete(ee))
    }

    function be(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      ae(ee), he.P.shadowBytes + Pe > he.M ? he.P.uncopied++ : (he.P.shadowBytes += Pe, he.W.set(ee, {
        id: (0, he.R)(ee),
        bytes: new Uint8Array(Pe),
        width: Ne,
        height: Me,
        texelBytes: qe,
        missed: 0
      }))
    }

    function eP(ee, Pe) {
      for (const Ne of ["deleteBuffer", "deleteTexture"])(0, oe.j)(ee, Ne, (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return Ne[0] && ae(Ne[0]), (0, oe.h)(ee, this, Ne)
      }));
      (0, oe.j)(ee, "shaderSource", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return Ne[0] && "string" === typeof Ne[1] && Ge.set(Ne[0], Ne[1]), (0, oe.h)(ee, this, Ne)
      })), (0, oe.j)(ee, "attachShader", (ee => function() {
        for (var Pe, Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
        const ye = Me[0],
          Ye = null !== (Pe = re.get(ye)) && void 0 !== Pe ? Pe : [];
        return Ye.push(Me[1]), re.set(ye, Ye), (0, oe.h)(ee, this, Me)
      })), (0, oe.j)(ee, "linkProgram", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = (0, oe.h)(ee, this, Ne);
        return he.P.inProbe || function(ee, Pe) {
          var Ne, Me, qe;
          "undefined" !== typeof HTMLCanvasElement && ee.canvas instanceof HTMLCanvasElement && function(ee) {
            if (YP.has(ee)) return;
            YP.add(ee);
            for (const Pe of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ee.addEventListener(Pe, (ee => {
              Ce.lost < oe.c && (Ce.lost++, de(`${Pe}${"statusMessage"in ee?`: ${String(ee.statusMessage)}`:""}`))
            }))
          }(ee.canvas);
          he.P.context ??= ee;
          const ye = null !== (Ne = re.get(Pe)) && void 0 !== Ne ? Ne : [];
          let Ye = "",
            te = "";
          for (const Qe of ye) {
            var le;
            const ee = null !== (le = Ge.get(Qe)) && void 0 !== le ? le : "";
            /\bgl_Position\b/.test(ee) ? Ye = ee : te = ee
          }
          const se = {
            id: (0, he.R)(Pe),
            name: null !== (Me = null === (qe = he.F.exec(Ye)) || void 0 === qe ? void 0 : qe[1]) && void 0 !== Me ? Me : null,
            gl: ee,
            vertex: Ye,
            fragment: te,
            terrain: NP(Ye),
            checked: !1,
            firstDraw: !1
          };
          if (Be.set(Pe, se), he.S.push([Pe, se]), null !== se.terrain) {
            const Pe = ye.map((Pe => {
              var Ne;
              return null !== (Ne = ee.getShaderInfoLog(Pe)) && void 0 !== Ne ? Ne : ""
            })).filter((ee => "" !== ee.trim()));
            Pe.length > 0 && Ve(`program ${(0,he.U)(se)} (${se.terrain}) shader logs:\n${Fe(Pe.join("\n"))}`)
          }
        }(this, Ne[0]), qe
      })), (0, oe.j)(ee, "bufferData", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = (0, oe.h)(ee, this, Ne);
        if (!he.P.inProbe) {
          const ee = ce(this, Ne[0]);
          if (ee) {
            var ye, Ye, te;
            const Pe = "number" === typeof Ne[1] ? null : Oe(Ne[1], null !== (ye = Ne[3]) && void 0 !== ye ? ye : 0, null !== (Ye = Ne[4]) && void 0 !== Ye ? Ye : 0);
            var le;
            if (be(ee, "number" === typeof Ne[1] ? Ne[1] : null !== (te = null === Pe || void 0 === Pe ? void 0 : Pe.length) && void 0 !== te ? te : 0), Pe) null === (le = he.W.get(ee)) || void 0 === le || le.bytes.set(Pe)
          }
        }
        return qe
      })), (0, oe.j)(ee, "bufferSubData", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = (0, oe.h)(ee, this, Ne);
        if (!he.P.inProbe) {
          var ye, Ye;
          const ee = ce(this, Ne[0]),
            Pe = ee ? he.W.get(ee) : void 0,
            Me = Oe(Ne[2], null !== (ye = Ne[3]) && void 0 !== ye ? ye : 0, null !== (Ye = Ne[4]) && void 0 !== Ye ? Ye : 0);
          if (Pe && Me) {
            const ee = Ne[1];
            Pe.bytes.set(Me.subarray(0, Math.max(0, Pe.bytes.length - ee)), ee), PP("buffer", Pe, ee, Me.length)
          }
        }
        return qe
      })), Pe && ((0, oe.j)(ee, "copyBufferSubData", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = (0, oe.h)(ee, this, Ne);
        if (!he.P.inProbe) {
          const [ee, Pe, Me, qe, ye] = Ne, Ye = ce(this, ee), te = ce(this, Pe), le = Ye ? he.W.get(Ye) : void 0, se = te ? he.W.get(te) : void 0;
          se && (le ? se.bytes.set(le.bytes.slice(Me, Me + ye), qe) : se.missed++)
        }
        return qe
      })), (0, oe.j)(ee, "texStorage2D", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = (0, oe.h)(ee, this, Ne),
          [, , ye, Ye, te] = Ne;
        if (!he.P.inProbe && (ye === he.o.RGBA32UI || ye === he.o.RGBA16UI)) {
          const ee = this.getParameter(he.o.TEXTURE_BINDING_2D),
            Pe = ye === he.o.RGBA32UI ? 16 : 8;
          ee && (he.N.set(ee, Pe), be(ee, Ye * te * Pe, Ye, te, Pe))
        }
        return qe
      })), (0, oe.j)(ee, "texSubImage2D", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = (0, oe.h)(ee, this, Ne);
        return !he.P.inProbe && Ne.length >= 9 && Ne[0] === he.o.TEXTURE_2D && 0 === Ne[1] && function(ee, Pe) {
          var Ne;
          const Me = ee.getParameter(he.o.TEXTURE_BINDING_2D),
            qe = Me ? he.W.get(Me) : void 0;
          if (!qe) return;
          const [, , ye, Ye, te, le] = Pe;
          let se = Oe(Pe[8], null !== (Ne = Pe[9]) && void 0 !== Ne ? Ne : 0);
          if (null === se && "number" === typeof Pe[8]) {
            const Ne = ce(ee, he.o.PIXEL_UNPACK_BUFFER),
              Me = Ne ? he.W.get(Ne) : void 0;
            se = Me ? Me.bytes.subarray(Pe[8]) : null
          }
          if (null === se) return void qe.missed++;
          const Qe = ee.getParameter(he.o.UNPACK_ROW_LENGTH) || te,
            xe = ee.getParameter(he.o.UNPACK_SKIP_ROWS),
            Re = ee.getParameter(he.o.UNPACK_SKIP_PIXELS),
            Le = qe.texelBytes;
          for (let me = 0; me < le; me++) {
            const ee = ((xe + me) * Qe + Re) * Le,
              Pe = ((Ye + me) * qe.width + ye) * Le;
            qe.bytes.set(se.subarray(ee, ee + te * Le), Pe)
          }
          PP("texture", qe, (Ye * qe.width + ye) * Le, te * le * Le)
        }(this, Ne), qe
      })), (0, oe.j)(ee, "copyTexSubImage2D", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = Ne[0] === he.o.TEXTURE_2D ? this.getParameter(he.o.TEXTURE_BINDING_2D) : null,
          ye = qe ? he.W.get(qe) : void 0;
        return ye && ye.missed++, (0, oe.h)(ee, this, Ne)
      })));
      for (const Ne of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, oe.j)(ee, Ne, (ee => function() {
        for (var Pe = arguments.length, Me = new Array(Pe), qe = 0; qe < Pe; qe++) Me[qe] = arguments[qe];
        const ye = (0, oe.h)(ee, this, Me);
        return he.P.inProbe || qP(this, Ne, Me), ye
      }));
      (0, oe.j)(ee, "getExtension", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        const qe = (0, oe.h)(ee, this, Ne);
        return qe && "object" === typeof qe && function(ee, Pe, Ne) {
          const Me = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Pe in Me) || Ne.bloxdRenderDebug) return;
          Ne.bloxdRenderDebug = !0;
          for (const qe of Me[Pe]) {
            const Pe = Ne[qe];
            "function" === typeof Pe && (Ne[qe] = function() {
              for (var Me = arguments.length, ye = new Array(Me), Ye = 0; Ye < Me; Ye++) ye[Ye] = arguments[Ye];
              const te = (0, oe.h)(Pe, Ne, ye);
              return he.P.inProbe || qP(ee, qe, ye), te
            })
          }
        }(this, Ne[0], qe), qe
      }))
    }

    function PP(ee, Pe, Ne, Me) {
      Ie[ee] += Me, ie < 32 && Pe.bytes.length >= 1 << 20 && (ie++, Ve(`upload ${ee} #${Pe.id} +${Ne} ${Me} B`))
    }

    function NP(ee) {
      if (!ee.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ee) || /in uvec3 _p2vs_location0\b/.test(ee) ? "inst" : "tex"
    }

    function MP(ee, Pe, Ne) {
      var Me;
      if (Ne.checked) return;
      Ne.checked = !0;
      const qe = ee.getProgramParameter(Pe, he.o.LINK_STATUS),
        ye = (null !== (Me = ee.getProgramInfoLog(Pe)) && void 0 !== Me ? Me : "").trim();
      var Ye;
      null === Ne.terrain && qe || (de(`program ${(0,he.U)(Ne)} ${null!==(Ye=Ne.terrain)&&void 0!==Ye?Ye:"other"} link ${qe?"ok":"FAILED"}${ye?`: ${Fe(ye,300)}`:""}`), ye && Ve(`program ${(0,he.U)(Ne)} link log:\n${Fe(ye)}`))
    }

    function qP(ee, Pe, Ne) {
      var Me;
      const qe = ee.getParameter(he.o.CURRENT_PROGRAM),
        ye = qe ? Be.get(qe) : void 0;
      if (!qe || !ye) return;
      const Ye = null !== (Me = ye.terrain) && void 0 !== Me ? Me : "other",
        {
          FR: te,
          instances: le
        } = function(ee, Pe) {
          switch (ee) {
            case "drawArrays":
              return {
                FR: [
                  [Pe[1], Pe[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                FR: [
                  [Pe[1], Pe[2]]
                ], instances: Pe[3]
              };
            case "drawElements":
              return {
                FR: [
                  [0, Pe[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                FR: [
                  [0, Pe[1]]
                ], instances: Pe[4]
              };
            case "multiDrawArraysWEBGL": {
              const ee = Pe[1],
                Ne = Pe[3],
                Me = Pe[2],
                qe = Pe[4],
                ye = [];
              for (let Ye = 0; Ye < Pe[5]; Ye++) ye.push([ee[Me + Ye], Ne[qe + Ye]]);
              return {
                FR: ye,
                instances: 1
              }
            }
            default:
              return {
                FR: [], instances: 0
              }
          }
        }(Pe, Ne),
        se = "inst" === ye.terrain ? le : te.reduce(((ee, Pe) => {
          let [, Ne] = Pe;
          return ee + Ne
        }), 0) / 6;
      if (fe[Ye].draws++, fe[Ye].faces += se, null === ye.terrain) return;
      if (he.P.context = ee, !ye.firstDraw) {
        ye.firstDraw = !0, MP(ee, qe, ye), yP || (yP = !0, de(function(ee) {
          var Pe;
          const Ne = ee.getParameter(he.o.DEPTH_FUNC),
            Me = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let qe = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ee && ee.getParameter(he.o.DRAW_FRAMEBUFFER_BINDING)) {
            const Pe = ee;
            qe = Pe.getFramebufferAttachmentParameter(he.o.DRAW_FRAMEBUFFER, he.o.DEPTH_ATTACHMENT, he.o.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Pe.getFramebufferAttachmentParameter(he.o.DRAW_FRAMEBUFFER,he.o.DEPTH_ATTACHMENT,he.o.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Pe.getFramebufferAttachmentParameter(he.o.DRAW_FRAMEBUFFER,he.o.DEPTH_ATTACHMENT,he.o.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const ye = ee.getParameter(he.o.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Pe=Me[Ne])&&void 0!==Pe?Pe:`0x${Ne.toString(16)}`} clear ${ye}${516===Ne||518===Ne?" (reverse-Z)":""}, samples ${String(ee.getParameter(he.o.SAMPLES))}, ${qe}`
        }(ee)));
        const Ne = ee.getError();
        Ne !== he.o.NO_ERROR && Ce.gl < oe.c && (Ce.gl++, de(`GL error 0x${Ne.toString(16)} after program ${(0,he.U)(ye)}'s first terrain draw (${Pe})`))
      }
      const Qe = he.P.pendingCheck;
      null !== Qe && (Qe.terrainDraws++, Qe.draws.length < oe.e && Se(ee, qe, ye, Pe, te, le))
    }
    let yP = !1;
    const YP = new WeakSet;
    var tP = Ne(6993),
      lP = Ne(7661);
    const sP = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let QP = !1;
    const xP = new WeakSet,
      RP = new WeakMap,
      LP = new WeakMap,
      mP = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let hP = 0,
      uP = !1,
      HP = null,
      XP = {
        draws: 0,
        faces: 0
      };

    function dP(ee) {
      const Pe = globalThis[ee];
      return null === Pe || void 0 === Pe ? void 0 : Pe.prototype
    }

    function VP(ee) {
      return ee && "function" === typeof ee[Symbol.iterator] ? [...ee].sort().join(" ") : ""
    }

    function FP(ee, Pe) {
      const Ne = null !== ee && void 0 !== ee ? ee : {},
        Me = null !== Pe && void 0 !== Pe ? Pe : Object.keys(Object.getPrototypeOf(Ne)).concat(Object.keys(Ne));
      return [...new Set(Me)].filter((ee => "number" === typeof Ne[ee])).map((ee => `${ee} ${String(Ne[ee])}`)).join(", ")
    }

    function SP(ee, Pe) {
      var Ne;
      const Me = null !== (Ne = Pe.vertex) && void 0 !== Ne ? Ne : {};
      if (Me.module && xP.has(Me.module)) {
        var qe;
        const Ne = String(null !== (qe = Me.entryPoint) && void 0 !== qe ? qe : "");
        if (Ne.startsWith("vs_packed") && RP.set(ee, Ne), !uP) {
          var ye, Ye, te, le, se;
          uP = !0;
          const ee = null !== (ye = Pe.depthStencil) && void 0 !== ye ? ye : {},
            Me = null !== (Ye = Pe.multisample) && void 0 !== Ye ? Ye : {},
            qe = String(null !== (te = ee.depthCompare) && void 0 !== te ? te : "");
          de(`WebGPU terrain pipeline ${Ne}: depth ${String(null!==(le=ee.format)&&void 0!==le?le:"none")} ${qe}${qe.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(se=Me.count)&&void 0!==se?se:1)}`)
        }
      }
    }

    function ZP(ee) {
      (0, oe.j)(ee, "setPipeline", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return LP.set(this, Ne[0]), (0, oe.h)(ee, this, Ne)
      }));
      for (const Pe of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, oe.j)(ee, Pe, (ee => function() {
        const Ne = LP.get(this),
          Me = Ne ? RP.get(Ne) : void 0;
        for (var qe = arguments.length, ye = new Array(qe), Ye = 0; Ye < qe; Ye++) ye[Ye] = arguments[Ye];
        return void 0 !== Me && jP(Pe, Me, ye), (0, oe.h)(ee, this, ye)
      }))
    }

    function jP(ee, Pe, Ne) {
      var Me;
      (XP.draws++, "draw" === ee || "drawIndexed" === ee) && (XP.faces += Ne[0] * (null !== (Me = Ne[1]) && void 0 !== Me ? Me : 1) / 6);
      if (null !== HP && HP.length < oe.e) {
        const Me = ("draw" === ee ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ee ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Pe, Me) => {
          const qe = ee.endsWith("Indirect") ? Ne[1] : Ne[Me];
          return `${Pe} ${String(null!==qe&&void 0!==qe?qe:"instances"===Pe?1:0)}`
        }));
        HP.push(`  ${Pe} ${ee} ${Me.join(" ")}`)
      }
    }

    function KP() {
      if (QP || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      QP = !0, (0, oe.j)(dP("GPU"), "requestAdapter", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return (0, oe.h)(ee, this, Ne).then((ee => {
          var Pe;
          ee ? function(ee) {
            var Pe;
            const Ne = null !== (Pe = ee.info) && void 0 !== Pe ? Pe : {};
            de(`WebGPU adapter ${["vendor","architecture","device","description"].map((ee=>{var Pe;return`${ee} "${String(null!==(Pe=Ne[ee])&&void 0!==Pe?Pe:"")}"`})).join(" ")}${ee.isFallbackAdapter?" (fallback)":""}`), de(`WebGPU adapter features ${VP(ee.features)}`), de(`WebGPU adapter limits ${FP(ee.limits,sP)}`), Ve(`WebGPU adapter all limits ${FP(ee.limits,null)}`)
          }(ee) : de(`WebGPU requestAdapter(${JSON.stringify(null!==(Pe=Ne[0])&&void 0!==Pe?Pe:{})}) gave none`);
          return ee
        }))
      })), (0, oe.j)(dP("GPUAdapter"), "requestDevice", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return (0, oe.h)(ee, this, Ne).then((ee => (function(ee) {
          de(`WebGPU device features ${VP(ee.features)}`), de(`WebGPU device limits ${FP(ee.limits,sP)}`), ee.addEventListener("uncapturederror", (ee => {
            if (mP.uncaptured < oe.c) {
              var Pe, Ne, Me;
              mP.uncaptured++;
              const qe = ee.error;
              de(`WebGPU uncaptured ${null!==(Pe=null===qe||void 0===qe||null===(Ne=qe.constructor)||void 0===Ne?void 0:Ne.name)&&void 0!==Pe?Pe:"error"}: ${Fe(String(null!==(Me=null===qe||void 0===qe?void 0:qe.message)&&void 0!==Me?Me:""),600)}`)
            }
          }));
          const Pe = ee.lost;
          null === Pe || void 0 === Pe || Pe.then((ee => {
            var Pe;
            de(`WebGPU device lost (${String(ee.reason)}): ${Fe(String(null!==(Pe=ee.message)&&void 0!==Pe?Pe:""),600)}`)
          }))
        }(ee), ee)), (ee => {
          throw de(`WebGPU requestDevice failed: ${String(ee)}`), ee
        }))
      }));
      const ee = dP("GPUDevice");
      (0, oe.j)(ee, "createShaderModule", (ee => function() {
        for (var Pe, Ne, Me = arguments.length, qe = new Array(Me), ye = 0; ye < Me; ye++) qe[ye] = arguments[ye];
        const Ye = (0, oe.h)(ee, this, qe);
        return function(ee, Pe) {
          const Ne = Pe.includes("decodeQuad");
          Ne && xP.add(ee);
          const Me = ee.getCompilationInfo;
          null === Me || void 0 === Me || Me.call(ee).then((ee => {
            if (0 === ee.messages.length && !Ne) return;
            const Pe = {};
            for (const Ne of ee.messages) {
              var Me;
              Pe[String(Ne.type)] = (null !== (Me = Pe[String(Ne.type)]) && void 0 !== Me ? Me : 0) + 1
            }
            const qe = ee.messages.map((ee => `${String(ee.type)} ${String(ee.lineNum)}:${String(ee.linePos)} ${String(ee.message)}`)).join("\n");
            mP.compile < oe.c && (mP.compile++, de(`WebGPU ${Ne?"terrain ":""}shader module compiled: ${JSON.stringify(Pe)}${qe?` first: ${Fe(qe.split("\n")[0],300)}`:""}`)), qe && Ve(`WebGPU shader module messages:\n${Fe(qe)}`)
          }))
        }(Ye, String(null !== (Pe = (null !== (Ne = qe[0]) && void 0 !== Ne ? Ne : {}).code) && void 0 !== Pe ? Pe : "")), Ye
      })), (0, oe.j)(ee, "createRenderPipeline", (ee => function() {
        for (var Pe, Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
        const ye = (0, oe.h)(ee, this, Me);
        return SP(ye, null !== (Pe = Me[0]) && void 0 !== Pe ? Pe : {}), ye
      })), (0, oe.j)(ee, "createRenderPipelineAsync", (ee => function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return (0, oe.h)(ee, this, Ne).then((ee => {
          var Pe;
          return SP(ee, null !== (Pe = Ne[0]) && void 0 !== Pe ? Pe : {}), ee
        }), (ee => {
          var Pe;
          throw function(ee, Pe) {
            var Ne, Me, qe;
            if (mP.rejected >= oe.c) return;
            mP.rejected++;
            const {
              reason: ye,
              message: Ye
            } = null !== Pe && void 0 !== Pe ? Pe : {}, te = String(null !== (Ne = (null !== (Me = ee.vertex) && void 0 !== Me ? Me : {}).entryPoint) && void 0 !== Ne ? Ne : "");
            de(`WebGPU pipeline "${String(null!==(qe=ee.label)&&void 0!==qe?qe:"")}" ${te} rejected (${String(null!==ye&&void 0!==ye?ye:"no reason")}): ${Fe(String(null!==Ye&&void 0!==Ye?Ye:Pe),600)}`)
          }(null !== (Pe = Ne[0]) && void 0 !== Pe ? Pe : {}, ee), ee
        }))
      })), (0, oe.j)(dP("GPUCanvasContext"), "configure", (ee => function() {
        for (var Pe, Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
        const ye = null !== (Pe = Me[0]) && void 0 !== Pe ? Pe : {};
        var Ye, te;
        hP++ < 3 && de(`WebGPU canvas ${String(ye.format)} ${String(null!==(Ye=ye.colorSpace)&&void 0!==Ye?Ye:"srgb")} alpha ${String(null!==(te=ye.alphaMode)&&void 0!==te?te:"opaque")}`);
        return (0, oe.h)(ee, this, Me)
      })), ZP(dP("GPURenderPassEncoder")), ZP(dP("GPURenderBundleEncoder"))
    }
    const zP = 1e4,
      WP = 6e4,
      kP = 5e3,
      DP = 3e3,
      JP = 100;
    let vP = null,
      pP = !1,
      AP = {
        ...tP.c
      },
      nP = !1,
      UP = null,
      wP = 0,
      EP = () => {};
    const TP = new Promise((ee => {
      EP = ee
    }));

    function oP() {
      var ee;
      pP || (pP = !0, AP = Object.assign(window.bloxdRenderDebug ??= {
        ...tP.c
      }, {
        faceCull: "0" === (0, ye.n)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ee = (0, ye.n)("adrenoProbe")) && void 0 !== ee ? ee : ""
      }), de("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), ge || "undefined" === typeof window || (ge = !0, "undefined" !== typeof WebGL2RenderingContext && eP(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && eP(WebGLRenderingContext.prototype, !1)), KP(), (0, ye.b)("renderProbe", (() => {
        fP("console")
      })), BP(), setInterval(iP, kP))
    }

    function gP(ee) {
      var Pe, Ne;
      oP(), vP = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.backend) && void 0 !== Pe ? Pe : null;
      const Me = `, renderer param ${null!==(Ne=(0,ye.n)("renderer"))&&void 0!==Ne?Ne:"none"}, faceCull ${"0"===AP.faceCull?"off (whole parts)":"on"}, adrenoProbe ${AP.adrenoProbe||"none"}`;
      de(`${(0,lP.d)(ee)}${null===ee?"":Me}`)
    }

    function GP() {
      const ee = performance.now(),
        Pe = rP(TP, zP, WP).then((Pe => fP(`${Math.round((performance.now()-ee)/1e3)} s after playable${Pe?"":", no terrain drawn yet"}`)));
      (0, qe.c)(de, (async () => {
        await Pe, await UP
      }))
    }
    async function rP(ee, Pe, Ne) {
      const qe = (0, Me.b)(Ne).then((() => !1));
      return await (0, Me.b)(Pe), Promise.race([ee.then((() => !0)), qe])
    }

    function BP() {
      requestAnimationFrame((() => {
        wP++, BP()
      }))
    }

    function CP() {
      var ee, Pe, Ne;
      if (nP) return;
      (nP = !0, de(`renderer caps ${null!==(ee=AP.caps)&&void 0!==ee?ee:"(not noted)"}; terrain fetch ${null!==(Pe=AP.fetch)&&void 0!==Pe?Pe:"(not noted)"}`), AP.adrenoProbe) && de(`adrenoProbe ${AP.adrenoProbe} asked; in force (storage fetch only): ${null!==(Ne=AP.probe)&&void 0!==Ne?Ne:"(not noted)"}`);
      const Me = he.P.context;
      if (Me) {
        for (const ee of function(ee) {
            var Pe;
            const Ne = [],
              Me = ee.getExtension("WEBGL_debug_renderer_info"),
              qe = Me ? ee.getParameter(Me.UNMASKED_VENDOR_WEBGL) : "(masked)",
              ye = Me ? ee.getParameter(Me.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Ne.push(`GL ${String(ee.getParameter(ee.VERSION))} | ${String(ee.getParameter(ee.SHADING_LANGUAGE_VERSION))} | ${String(ee.getParameter(ee.VENDOR))} / ${String(ee.getParameter(ee.RENDERER))}`), Ne.push(`GL unmasked ${qe} / ${ye}`);
            const Ye = [
              ["MAX_TEXTURE_SIZE", ee.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ee.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ee.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ee.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ee.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ee.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ee.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ee && Ye.push(["MAX_UNIFORM_BLOCK_SIZE", ee.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ee.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ee.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ee.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Ne.push(`GL limits ${Ye.map((Pe=>{let[Ne,Me]=Pe;return`${Ne} ${String(ee.getParameter(Me))}`})).join(", ")}`);
            const te = (Pe, Ne) => {
              const Me = ee.getShaderPrecisionFormat(Pe, ee.HIGH_FLOAT),
                qe = ee.getShaderPrecisionFormat(Pe, ee.HIGH_INT);
              return `${Ne} highp float ${Me?`${Me.rangeMin}/${Me.rangeMax}/${Me.precision}`:"?"} int ${qe?`${qe.rangeMin}/${qe.rangeMax}/${qe.precision}`:"?"}`
            };
            Ne.push(`GL precision ${te(ee.VERTEX_SHADER,"VS")}, ${te(ee.FRAGMENT_SHADER,"FS")}`);
            const le = ee.getContextAttributes();
            return Ne.push(`GL context ${JSON.stringify(le)} drawingBuffer ${ee.drawingBufferWidth}x${ee.drawingBufferHeight}${"drawingBufferFormat"in ee?` format 0x${Number(ee.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ee?` ${String(ee.drawingBufferColorSpace)}`:""}`), Ne.push(`GL extensions ${(null!==(Pe=ee.getSupportedExtensions())&&void 0!==Pe?Pe:[]).join(" ")}`), Ne
          }(Me)) de(ee);
        ! function() {
          if (!he.P.context) return;
          let ee = 0,
            Pe = 0;
          for (const [Ne, Me] of he.S) !Me.gl.isContextLost() && Me.gl.isProgram(Ne) && (Pe++, MP(Me.gl, Ne, Me), null !== Me.terrain && ee++);
          de(`programs: ${Pe} live of ${he.S.length} linked, ${ee} packed terrain; CPU page copies ${Math.round(he.P.shadowBytes/1048576)} MiB (${he.P.uncopied} over budget)`)
        }()
      }
    }

    function fP(ee) {
      return UP ??= async function(ee) {
        CP(), "webgpu" === vP ? (IP(), "1" === AP.slotCheck && de("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), AP.slotCheck = "1", await
          function(ee) {
            if (null !== HP) return Promise.resolve();
            const Pe = [];
            return HP = Pe, new Promise((Ne => {
              setTimeout((() => {
                HP = null, de(`WebGPU draw ranges (${ee}): ${Pe.length} terrain draws recorded in a second (first ${oe.e}; bundles replay without new ones)`);
                for (const ee of Pe) de(ee);
                Ne()
              }), 1e3)
            }))
          }(ee), await async function() {
            if (await (0, tP.j)(AP, "slotCheck", ["1"], DP, JP), "1" === AP.slotCheck) return void de(`slot check: no answer in ${DP} ms (only the storage fetch has one; a later answer logs on its own)`);
            IP()
          }()) : await Te(ee);
        de(`check (${ee}) done: bloxdDebug.save() downloads it all`)
      }(ee).catch((Pe => {
        de(`check (${ee}) failed: ${String(Pe)}`)
      })).finally((() => {
        UP = null
      })), UP
    }

    function IP() {
      void 0 !== AP.slotCheck && "1" !== AP.slotCheck && (de(AP.slotCheck), delete AP.slotCheck)
    }

    function iP() {
      const ee = ee => wP ? (ee / wP).toFixed(1) : "0",
        Pe = function() {
          const ee = XP;
          return XP = {
            draws: 0,
            faces: 0
          }, ee
        }(),
        Ne = function() {
          const ee = fe;
          return fe = {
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
          }, ee
        }(),
        Me = function() {
          const ee = Ie;
          return Ie = {
            buffer: 0,
            texture: 0
          }, ee
        }();
      IP(), ("webgpu" === vP ? Pe.draws : Ne.inst.draws + Ne.tex.draws) > 0 && EP();
      const qe = "webgpu" === vP ? [`terrain ${ee(Pe.draws)} draws ${ee(Pe.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ee => Ne[ee].draws > 0)).map((Pe => `${Pe} ${ee(Ne[Pe].draws)} draws ${ee(Ne[Pe].faces)} faces a frame`));
      de(`${wP} frames: ${qe.join(", ")||"no draws"}; uploaded ${Math.round(Me.buffer/1024)} KiB to buffers, ${Math.round(Me.texture/1024)} KiB to data textures`), wP = 0
    }
  },
  7642: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => qe,
      B: () => Le,
      F: () => ue,
      J: () => Ye,
      M: () => me,
      N: () => Ve,
      P: () => Fe,
      R: () => je,
      S: () => Xe,
      T: () => ye,
      U: () => He,
      W: () => de,
      e: () => le,
      i: () => se,
      m: () => Qe,
      o: () => Me,
      r: () => he,
      s: () => te,
      u: () => xe,
      x: () => Re
    });
    const Me = {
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
      qe = "_vs2fs_location0";

    function ye(ee) {
      return ee.replace(`\nvec3 ${qe} = vec3(0);\n`, `\nout vec3 ${qe};\n`)
    }
    const Ye = 0,
      te = 4,
      le = 6,
      se = [0, 1, 2, 0, 2, 3],
      Qe = 2048,
      xe = 4,
      Re = 256,
      Le = 64,
      me = 268435456,
      he = 65536,
      ue = /^#version [^\n]*\/\/ program (\S+)$/m;

    function He(ee) {
      return null === ee.name ? `#${ee.id}` : `#${ee.id} ${ee.name}`
    }
    const Xe = [],
      de = new WeakMap,
      Ve = new WeakMap,
      Fe = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Se = 1;
    const Ze = new WeakMap;

    function je(ee) {
      if (null === ee) return 0;
      let Pe = Ze.get(ee);
      return void 0 === Pe && (Pe = Se++, Ze.set(ee, Pe)), Pe
    }
  },
  7647: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      e: () => ye,
      h: () => Ye,
      j: () => te
    });
    var Me = Ne(7653);
    const qe = 20,
      ye = 24,
      Ye = Reflect.apply;

    function te(ee, Pe, Ne) {
      if (!ee) return;
      const qe = ee[Pe];
      if ("function" === typeof qe) {
        const ye = Ne(qe);
        ee[Pe] = ye, (0, Me.l)(ye, qe)
      }
    }
  },
  7661: (ee, Pe, Ne) => {
    function Me(ee) {
      if (null === ee) return "backend: none picked (no renderer build)";
      const Pe = ee.adapter ? `${ee.adapter.vendor}/${ee.adapter.architecture}` : "none";
      return `backend ${ee.backend}: reason ${ee.reason}, source ${ee.source}, adapter ${Pe}`
    }
    Ne.d(Pe, {
      d: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);