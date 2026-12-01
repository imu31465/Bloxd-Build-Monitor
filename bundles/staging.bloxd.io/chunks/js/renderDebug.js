export const id = 60;
export const ids = [60];
export const modules = {
  5763: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ue
    });
    var Be = Pe(24),
      fe = Pe(26),
      Ee = Pe(1465),
      Ne = Pe(4115);
    const Qe = 3e4,
      Fe = 1e3;

    function ge() {
      return "visible" === document.visibilityState && "inGame" === Be.d.get("gameState") && (0, Ee.z)()
    }

    function Ue(ee, Me) {
      (0, Ne.s)() || function(ee, Me, Pe) {
        let Be = 0;
        const fe = setInterval((() => {
          Me() && (Be += Fe, Be >= ee && (clearInterval(fe), Pe()))
        }), Fe)
      }(Qe, ge, (() => {
        Me().then((() => {
          ee(`saved for the player after ${Qe/1e3} s of play`), (0, Ne.H)(), fe.i.cU("chat", {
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
  5757: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      installRenderDebug: () => WM,
      renderDebugPlayable: () => TM,
      startRenderDebug: () => YM,
      waitForDraw: () => xM
    });
    var Be = Pe(2150),
      fe = Pe(5763),
      Ee = Pe(4115);
    const Ne = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Qe(ee) {
      return 7 & ee
    }

    function Fe(ee) {
      return ee >>> 11 & 1
    }

    function ge(ee) {
      return [1 + (ee >>> 18 & 63), 1 + (ee >>> 24 & 63)]
    }

    function Ue(ee, Me) {
      const [Pe, , Be] = ee, fe = Qe(Be), Ee = function(ee, Me, Pe) {
        return Me + (1 === (22 >>> ee & 1) ? 4 - Pe : Pe) & 3
      }(fe, Fe(Be), Me), Ne = fe >>> 1, [Ue, Ke] = ge(Pe), ke = 1 === Ee || 2 === Ee ? Ue : 0, ie = Ee >= 2 ? Ke : 0, de = [63 & Pe, Pe >>> 6 & 63, Pe >>> 12 & 63];
      return de[2 === Ne ? 0 : 2] += ke, de[1 === Ne ? 0 : 1] += ie, de[1] += function(ee, Me, Pe) {
        const Be = Me >>> 1 !== 1;
        return (Be ? Pe >= 2 : 2 === Me) ? -(ee >>> 12 & 15) / 16 : Be ? (ee >>> 24 & 15) / 16 : 0
      }(Be, fe, Ee), de
    }

    function Ke(ee) {
      const Me = Math.max(...ge(ee[0]));
      return 1 === Me ? "1" : Me <= 4 ? "2-4" : Me <= 16 ? "5-16" : "17-64"
    }
    const ke = 16;

    function ie(ee) {
      let Me = 2166136261;
      for (let Pe = 0; Pe < ee.length; Pe++) Me = Math.imul(Me ^ ee[Pe], 16777619);
      return Me >>> 0
    }

    function de(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const Be = Math.max(0, Me - Pe),
        fe = Math.min(ee.length, Me + Pe),
        Ee = [];
      for (let Ne = Be; Ne < fe; Ne++) {
        const Pe = ee[Ne].toString(16).padStart(2, "0");
        Ee.push(Ne === Me ? `[${Pe}]` : Pe)
      }
      return Ee.join(" ")
    }
    var me = Pe(5771);
    class Oe {
      constructor(ee, Me) {
        this.print = ee, this.now = Me, this.shown = 0, this.Gg = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.hU = [], this.dropped = 0
      }
      line(ee) {
        const Me = this.now();
        if (Me - this.second >= 1e3 && (this.second = Me, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.Gg++, void this.store(ee);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ee} (the last line here: the rest go to bloxdDebug.save())` : ee)
      }
      keep(ee) {
        this.sections++, this.store(ee)
      }
      store(ee) {
        this.hU.push(`${new Date(Date.now()).toISOString()} ${ee}`), this.hU.length > 2e4 && (this.hU.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.Gg} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.hU].join("\n")
      }
    }
    let Re = null;

    function ue() {
      if (null === Re) {
        const ee = new Oe((ee => {
          (0, Ee.j)("render", ee)
        }), (() => performance.now()));
        (0, Ee.g)("render", (() => ee.dump())), Re = ee
      }
      return Re
    }

    function Ze(ee) {
      ue().line(ee)
    }

    function Se(ee) {
      ue().keep(ee)
    }

    function re(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ee.length <= Me ? ee : `${ee.slice(0,Me)}... (${ee.length-Me} more characters)`
    }

    function Ie(ee, Me, Pe, Be, fe, Ee) {
      const Ne = me.O.pendingCheck;
      if (null === Ne) return;
      const Qe = "undefined" !== typeof WebGL2RenderingContext && ee instanceof WebGL2RenderingContext,
        Fe = {
          gl: ee,
          program: Pe,
          call: Be,
          OO: fe,
          instances: Ee,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Ne.draws.push(Fe), Qe) try {
        const Be = function(ee) {
          const Me = [],
            Pe = new Map,
            Be = Math.min(16, ee.getParameter(me.m.MAX_VERTEX_ATTRIBS));
          for (let fe = 0; fe < Be; fe++) {
            if (!ee.getVertexAttrib(fe, me.m.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const Be = ee.getVertexAttrib(fe, me.m.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Ee = ee.getVertexAttribOffset(fe, me.m.VERTEX_ATTRIB_ARRAY_POINTER),
              Ne = ee.getVertexAttrib(fe, me.m.VERTEX_ATTRIB_ARRAY_STRIDE),
              Qe = ee.getVertexAttrib(fe, me.m.VERTEX_ATTRIB_ARRAY_SIZE),
              Fe = ee.getVertexAttrib(fe, me.m.VERTEX_ATTRIB_ARRAY_TYPE),
              ge = "VERTEX_ATTRIB_ARRAY_INTEGER" in ee && ee.getVertexAttrib(fe, me.m.VERTEX_ATTRIB_ARRAY_INTEGER),
              Ue = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ee ? ee.getVertexAttrib(fe, me.m.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            Pe.set(fe, {
              buffer: Be,
              offset: Ee,
              stride: Ne
            }), Me.push(`@${fe} buf#${(0,me.R)(Be)} +${Ee} stride ${Ne} ${Qe}x0x${Fe.toString(16)}${ge?" int":""} div ${Ue}`)
          }
          return {
            lines: Me,
            byLocation: Pe
          }
        }(ee);
        if (Fe.attributes = Be.lines, "inst" === Pe.terrain) {
          const {
            group: fe,
            chunk: Qe
          } = function(ee, Me, Pe) {
            const Be = Me.get(me.b),
              fe = ee.getVertexAttrib(me.b, me.m.CURRENT_VERTEX_ATTRIB),
              Ee = Be ? `+${Be.offset}` : fe ? Array.from(fe).slice(0, 3).join(",") : "?";
            let Ne = Pe.groups.get(Ee);
            return void 0 === Ne && (Ne = Pe.groups.size, Pe.groups.set(Ee, Ne)), {
              group: Ne,
              chunk: Ee
            }
          }(ee, Be.byLocation, Ne);
          Fe.group = fe, Fe.chunk = Qe;
          for (const ee of [me.H, me.s]) {
            var ge;
            const Me = null === (ge = Be.byLocation.get(ee)) || void 0 === ge ? void 0 : ge.buffer;
            Me && Fe.pages.push({
              kind: "buf",
              buffer: Me
            })
          }! function(ee, Me, Pe, Be, fe, Ee, Ne) {
            const Qe = Be.get(me.H),
              Fe = Ne.parts.get(Ee);
            if (void 0 === Fe && Ne.parts.size >= me.v) return;
            const ge = Math.min(fe, me.C, me.y - (null !== Fe && void 0 !== Fe ? Fe : 0));
            if (null === Qe || void 0 === Qe || !Qe.buffer || ge <= 0) return;
            const Ue = De(ee, Me, Pe);
            if (!Ue) return;
            const Ke = Qe.stride || 12,
              ke = ae(ee, Qe.buffer, Qe.offset, (ge - 1) * Ke + 12),
              ie = new DataView(ke.buffer),
              de = function(ee, Me) {
                const Pe = function(ee) {
                    const Me = Je.get(ee);
                    if (void 0 !== Me && (null === Me || ee.isProgram(Me))) return Me;
                    me.O.inProbe = !0;
                    let Pe = null;
                    try {
                      Pe = be(ee, oe, we, "fed", "the record feed")
                    } finally {
                      me.O.inProbe = !1
                    }
                    return Je.set(ee, Pe), Pe
                  }(ee),
                  Be = Pe ? Ae(ee, Pe, Me, (() => {
                    ee.drawArraysInstanced(me.m.POINTS, 0, 1, Me)
                  }), "decode probe input (the record feed)") : null;
                return Be ? new Uint32Array(Be.buffer) : null
              }(ee, ge);
            de || Ne.fed.failed++;
            const Oe = Ae(ee, Ue, 4 * ge, (() => {
              ee.drawArraysInstanced(me.m.POINTS, 0, 4, ge)
            }));
            if (!Oe) return;
            Ne.parts.set(Ee, (null !== Fe && void 0 !== Fe ? Fe : 0) + ge);
            for (let me = 0; me < ge; me++) {
              const ee = me * Ke,
                Me = [ie.getUint32(ee, !0), ie.getUint32(ee + 4, !0), ie.getUint32(ee + 8, !0)],
                Pe = de ? [de[3 * me], de[3 * me + 1], de[3 * me + 2]] : Me;
              de && (Ne.fed.records++, Pe.some(((ee, Pe) => ee !== Me[Pe])) && (Ne.fed.differing++, Ne.fed.first.length < 8 && Ne.fed.first.push(`part ${Ee} instance ${me}: fed ${Pe.map(ye).join(" ")} buffer ${Me.map(ye).join(" ")}`)));
              for (let Be = 0; Be < 4; Be++) {
                const ee = 3 * (4 * me + Be);
                Ne.vertices.push({
                  record: Pe,
                  slot: Be,
                  group: Ee,
                  gpu: [Oe[ee], Oe[ee + 1], Oe[ee + 2]]
                })
              }
            }
          }(ee, Me, Pe, Be.byLocation, Ee, fe, Ne)
        } else {
          const Be = Xe(ee, Me, 16),
            Ee = Xe(ee, Me, 8);
          for (const ee of [Be, Ee]) ee && Fe.pages.push({
            kind: "tex",
            texture: ee
          });
          Be && function(ee, Me, Pe, Be, fe, Ee) {
            if (Ee.parts.size >= me.v) return;
            const Ne = De(ee, Me, Pe);
            if (!Ne) return;
            let Qe = 6 * me.y;
            const Fe = [];
            for (const [ie, de] of fe) {
              const ee = Math.min(de, Qe, Math.max(6, 6 * Math.floor(me.y / fe.length)));
              ee > 0 && (Fe.push([ie, ee]), Qe -= ee)
            }
            const ge = Fe.reduce(((ee, Me) => {
                let [, Pe] = Me;
                return ee + Pe
              }), 0),
              Ue = Ae(ee, Ne, ge, (() => {
                for (const [Me, Pe] of Fe) ee.drawArrays(me.m.POINTS, Me, Pe)
              }));
            if (!Ue) return;
            let Ke = 0;
            for (const [ie, de] of Fe) {
              const Me = Math.floor(ie / 6),
                Pe = Math.floor((ie + de - 1) / 6) - Me + 1,
                fe = le(ee, Be, me.i, Me, Pe);
              for (let ee = ie; ee < ie + de; ee++, Ke++) {
                var ke;
                const Pe = 4 * (Math.floor(ee / 6) - Me),
                  Be = [fe[Pe], fe[Pe + 1], fe[Pe + 2]];
                Ee.parts.set(fe[Pe + 3], (null !== (ke = Ee.parts.get(fe[Pe + 3])) && void 0 !== ke ? ke : 0) + (ee % 6 === 0 ? 1 : 0)), Ee.vertices.push({
                  record: Be,
                  slot: me.f[ee % 6],
                  group: fe[Pe + 3],
                  gpu: [Ue[3 * Ke], Ue[3 * Ke + 1], Ue[3 * Ke + 2]]
                })
              }
            }
          }(ee, Me, Pe, Be, fe, Ne)
        }
      } catch (Ue) {
        Ze(`decode probe failed on program ${(0,me.$)(Pe)}: ${String(Ue)}`)
      }
    }

    function De(ee, Me, Pe) {
      if (void 0 !== Pe.probe) return Pe.probe && ve(ee, Me, Pe.probe), Pe.probe;
      Pe.probe = null, me.O.inProbe = !0;
      try {
        Pe.probe = function(ee, Me) {
          return be(ee, (0, me.X)(Me.vertex), Me.fragment, me.B, `program ${(0,me.$)(Me)}'s twin`)
        }(ee, Pe)
      } finally {
        me.O.inProbe = !1
      }
      return Pe.probe && ve(ee, Me, Pe.probe), Pe.probe
    }

    function be(ee, Me, Pe, Be, fe) {
      const Ee = [ee.createShader(me.m.VERTEX_SHADER), ee.createShader(me.m.FRAGMENT_SHADER)],
        Ne = ee.createProgram();
      if (!Ne || !Ee[0] || !Ee[1]) return null;
      ee.shaderSource(Ee[0], Me), ee.shaderSource(Ee[1], Pe);
      for (const Fe of Ee) ee.compileShader(Fe), ee.attachShader(Ne, Fe);
      ee.transformFeedbackVaryings(Ne, [Be], me.m.INTERLEAVED_ATTRIBS), ee.linkProgram(Ne);
      for (const Fe of Ee) ee.deleteShader(Fe);
      var Qe;
      return ee.getProgramParameter(Ne, me.m.LINK_STATUS) ? Ne : (Ze(`decode probe: ${fe} failed to link: ${re(null!==(Qe=ee.getProgramInfoLog(Ne))&&void 0!==Qe?Qe:"",300)}`), ee.deleteProgram(Ne), null)
    }

    function ve(ee, Me, Pe) {
      const Be = ee.getProgramParameter(Me, me.m.ACTIVE_UNIFORM_BLOCKS);
      for (let Qe = 0; Qe < Be; Qe++) {
        const Be = ee.getActiveUniformBlockName(Me, Qe),
          fe = null === Be ? me.m.INVALID_INDEX : ee.getUniformBlockIndex(Pe, Be);
        fe !== me.m.INVALID_INDEX && ee.uniformBlockBinding(Pe, fe, ee.getActiveUniformBlockParameter(Me, Qe, me.m.UNIFORM_BLOCK_BINDING))
      }
      const fe = ee.getParameter(me.m.CURRENT_PROGRAM);
      ee.useProgram(Pe);
      const Ee = ee.getProgramParameter(Me, me.m.ACTIVE_UNIFORMS),
        Ne = ee.getActiveUniforms(Me, [...Array(Ee).keys()], me.m.UNIFORM_BLOCK_INDEX);
      for (let Qe = 0; Qe < Ee; Qe++) {
        const Be = ee.getActiveUniform(Me, Qe);
        if (!Be || -1 !== Ne[Qe]) continue;
        const fe = Be.name.replace(/\[0\]$/, "");
        for (let Ee = 0; Ee < Be.size; Ee++) {
          const Ne = Be.size > 1 ? `${fe}[${Ee}]` : Be.name,
            Qe = ee.getUniformLocation(Me, Ne),
            Fe = ee.getUniformLocation(Pe, Ne);
          Qe && Fe && ne(ee, Fe, Be.type, ee.getUniform(Me, Qe))
        }
      }
      ee.useProgram(fe)
    }

    function ne(ee, Me, Pe, Be) {
      const fe = ArrayBuffer.isView(Be) ? Array.from(Be) : [Number(Be)];
      switch (Pe) {
        case me.m.FLOAT:
          return void ee.uniform1f(Me, fe[0]);
        case me.m.FLOAT_VEC2:
          return void ee.uniform2fv(Me, fe);
        case me.m.FLOAT_VEC3:
          return void ee.uniform3fv(Me, fe);
        case me.m.FLOAT_VEC4:
          return void ee.uniform4fv(Me, fe);
        case me.m.FLOAT_MAT3:
          return void ee.uniformMatrix3fv(Me, !1, fe);
        case me.m.FLOAT_MAT4:
          return void ee.uniformMatrix4fv(Me, !1, fe);
        case me.m.UNSIGNED_INT:
          return void ee.uniform1ui(Me, fe[0]);
        case me.m.UNSIGNED_INT_VEC2:
          return void ee.uniform2uiv(Me, fe);
        case me.m.UNSIGNED_INT_VEC3:
          return void ee.uniform3uiv(Me, fe);
        case me.m.UNSIGNED_INT_VEC4:
          return void ee.uniform4uiv(Me, fe);
        case me.m.INT_VEC2:
          return void ee.uniform2iv(Me, fe);
        case me.m.INT_VEC3:
          return void ee.uniform3iv(Me, fe);
        case me.m.INT_VEC4:
          return void ee.uniform4iv(Me, fe);
        default:
          ee.uniform1i(Me, fe[0])
      }
    }

    function Ae(ee, Me, Pe, Be) {
      let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Ee = ee.getParameter(me.m.CURRENT_PROGRAM),
        Ne = ee.getParameter(me.m.TRANSFORM_FEEDBACK_BINDING),
        Qe = ee.getParameter(me.m.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Fe = ee.getParameter(me.m.COPY_READ_BUFFER_BINDING),
        ge = ee.isEnabled(me.m.RASTERIZER_DISCARD),
        Ue = ee.createTransformFeedback(),
        Ke = ee.createBuffer();
      me.O.inProbe = !0;
      try {
        const Ee = ee.getError();
        Ee !== me.m.NO_ERROR && Ze(`GL error 0x${Ee.toString(16)} pending before the decode probe (the renderer's)`), ee.useProgram(Me), ee.bindTransformFeedback(me.m.TRANSFORM_FEEDBACK, Ue), ee.bindBuffer(me.m.TRANSFORM_FEEDBACK_BUFFER, Ke), ee.bufferData(me.m.TRANSFORM_FEEDBACK_BUFFER, 12 * Pe, me.m.STREAM_READ), ee.bindBufferBase(me.m.TRANSFORM_FEEDBACK_BUFFER, 0, Ke), ee.enable(me.m.RASTERIZER_DISCARD), ee.beginTransformFeedback(me.m.POINTS), Be(), ee.endTransformFeedback(), ee.bindBufferBase(me.m.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Ne = ee.getError();
        if (Ne !== me.m.NO_ERROR) return Ze(`${fe}: GL error 0x${Ne.toString(16)} on the feedback draw`), null;
        const Qe = new Float32Array(3 * Pe);
        return ee.bindBuffer(me.m.COPY_READ_BUFFER, Ke), ee.getBufferSubData(me.m.COPY_READ_BUFFER, 0, Qe), Qe
      } finally {
        ge || ee.disable(me.m.RASTERIZER_DISCARD), ee.bindTransformFeedback(me.m.TRANSFORM_FEEDBACK, Ne), ee.bindBuffer(me.m.TRANSFORM_FEEDBACK_BUFFER, Qe), ee.bindBuffer(me.m.COPY_READ_BUFFER, Fe), ee.deleteTransformFeedback(Ue), ee.deleteBuffer(Ke), ee.useProgram(Ee), me.O.inProbe = !1
      }
    }

    function ae(ee, Me, Pe, Be) {
      const fe = ee.getParameter(me.m.COPY_READ_BUFFER_BINDING),
        Ee = new Uint8Array(Be);
      return ee.bindBuffer(me.m.COPY_READ_BUFFER, Me), ee.getBufferSubData(me.m.COPY_READ_BUFFER, Pe, Ee), ee.bindBuffer(me.m.COPY_READ_BUFFER, fe), Ee
    }
    const oe = `#version 300 es\nlayout(location = ${me.H}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      we = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Je = new WeakMap;

    function Xe(ee, Me, Pe) {
      const Be = ee.getProgramParameter(Me, me.m.ACTIVE_UNIFORMS),
        fe = ee.getParameter(me.m.ACTIVE_TEXTURE);
      try {
        for (let fe = 0; fe < Be; fe++) {
          const Be = ee.getActiveUniform(Me, fe);
          if ((null === Be || void 0 === Be ? void 0 : Be.type) !== me.m.UNSIGNED_INT_SAMPLER_2D) continue;
          const Ee = ee.getUniformLocation(Me, Be.name),
            Ne = Ee ? ee.getUniform(Me, Ee) : -1;
          if (Ne < 0) continue;
          ee.activeTexture(me.m.TEXTURE0 + Ne);
          const Qe = ee.getParameter(me.m.TEXTURE_BINDING_2D);
          if (Qe && me.L.get(Qe) === Pe) return Qe
        }
        return null
      } finally {
        ee.activeTexture(fe)
      }
    }

    function le(ee, Me, Pe, Be, fe) {
      const Ee = new Uint32Array(4 * fe),
        Ne = ee.getParameter(me.m.READ_FRAMEBUFFER_BINDING),
        Qe = ee.createFramebuffer();
      ee.bindFramebuffer(me.m.READ_FRAMEBUFFER, Qe), ee.framebufferTexture2D(me.m.READ_FRAMEBUFFER, me.m.COLOR_ATTACHMENT0, me.m.TEXTURE_2D, Me, 0);
      try {
        let Me = 0;
        for (; Me < fe;) {
          const Ne = Be + Me,
            Qe = Ne % Pe,
            Fe = Math.min(fe - Me, Pe - Qe);
          ee.readPixels(Qe, Math.floor(Ne / Pe), Fe, 1, me.m.RGBA_INTEGER, me.m.UNSIGNED_INT, Ee.subarray(4 * Me, 4 * (Me + Fe))), Me += Fe
        }
      } finally {
        ee.bindFramebuffer(me.m.READ_FRAMEBUFFER, Ne), ee.deleteFramebuffer(Qe)
      }
      return Ee
    }

    function Ge(ee, Me, Pe) {
      let Be = 0,
        fe = 0;
      for (let Fe = 0; Fe < Me.bytes.length; Fe += me.q) {
        Be++;
        const ee = Math.min(Fe + me.q, Me.bytes.length);
        ie(Me.bytes.subarray(Fe, ee)) !== ie(Pe.subarray(Fe, ee)) && fe++
      }
      const Ee = `${ee} ${Me.bytes.length} B cpu ${ie(Me.bytes).toString(16)} gpu ${ie(Pe).toString(16)}, ${fe}/${Be} blocks differ${Me.missed?`, ${Me.missed} GPU-side writes uncopied`:""}`;
      if (0 === fe) return Ee;
      const {
        count: Ne,
        offsets: Qe
      } = function(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const Be = Math.min(ee.length, Me.length);
        let fe = Math.abs(ee.length - Me.length);
        const Ee = [];
        for (let Ne = 0; Ne < Be; Ne++) ee[Ne] !== Me[Ne] && (fe++, Ee.length < Pe && Ee.push(Ne));
        return {
          count: fe,
          offsets: Ee
        }
      }(Me.bytes, Pe);
      return Se([`${Ee}: ${Ne} bytes differ`, ...Qe.map((ee => `  +${ee}: cpu ${de(Me.bytes,ee)} | gpu ${de(Pe,ee)}`))].join("\n")), `${Ee}: ${Ne} bytes differ, first at ${Qe.join(", ")} (context in the saved file)`
    }

    function Ve(ee) {
      if (0 === ee.vertices.length) return void Ze(`decode probe (${ee.reason}): no terrain draw probed (${ee.draws.length} seen)`);
      const Me = function(ee) {
          const Me = new Map;
          for (const Be of ee) {
            const ee = Me.get(Be.group);
            ee ? ee.push(Be) : Me.set(Be.group, [Be])
          }
          const Pe = {
            vertices: ee.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [Be, fe] of Me) {
            const ee = new Map,
              Me = fe.map((Me => {
                const Pe = Ue(Me.record, Me.slot),
                  Be = [Me.gpu[0] - Pe[0], Me.gpu[1] - Pe[1], Me.gpu[2] - Pe[2]],
                  fe = Be.map((ee => Math.round(64 * ee))).join(","),
                  Ee = ee.get(fe);
                return Ee ? Ee.count++ : ee.set(fe, {
                  count: 1,
                  offset: Be
                }), Pe
              }));
            let Ee = [0, 0, 0],
              Ne = 0;
            for (const Pe of ee.values()) Pe.count > Ne && (Ne = Pe.count, Ee = Pe.offset);
            Pe.translations.set(Be, Ee), fe.forEach(((ee, Be) => {
              var fe;
              const Ne = [Me[Be][0] + Ee[0], Me[Be][1] + Ee[1], Me[Be][2] + Ee[2]];
              if (Ne.every(((Me, Pe) => {
                  return Be = ee.gpu[Pe], fe = Me, Math.abs(Be - fe) <= Math.max(.001, 1e-6 * Math.abs(fe));
                  var Be, fe
                }))) return;
              Pe.mismatches++, Pe.byDirection[Qe(ee.record[2])]++, Pe.byDiagonal[Fe(ee.record[2])]++;
              const ge = Ke(ee.record);
              Pe.byBand[ge] = (null !== (fe = Pe.byBand[ge]) && void 0 !== fe ? fe : 0) + 1, Pe.first.length < ke && Pe.first.push({
                ...ee,
                expected: Ne
              })
            }))
          }
          return Pe
        }(ee.vertices),
        Pe = Me.byDirection.map(((ee, Me) => ee ? `${Ne[Me]} ${ee}` : "")).filter(Boolean).join(" "),
        Be = Object.entries(Me.byBand).map((ee => {
          let [Me, Pe] = ee;
          return `${Me}: ${Pe}`
        })).join(" ");
      if (Ze(`decode probe (${ee.reason}): ${Me.mismatches}/${Me.vertices} vertices differ from the CPU decode over ${ee.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Me.mismatches ? ` by direction [${Pe}] diagonal [0: ${Me.byDiagonal[0]} 1: ${Me.byDiagonal[1]}] extent [${Be}]` : "")), ee.fed.records > 0 || ee.fed.failed > 0) {
        Ze(`decode probe input: ${ee.fed.differing}/${ee.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ee.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ee.fed.failed ? `; the feed failed on ${ee.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Me of ee.fed.first) Ze(`  ${Me}`)
      }
      for (const fe of Me.first) {
        const [ee, Me, Pe] = fe.record;
        Ze(`  mismatch part ${fe.group} r0 ${ee.toString(16)} r1 ${Me.toString(16)} r2 ${Pe.toString(16)} slot ${fe.slot} (${Ne[Qe(Pe)]}): expected ${fe.expected.map(Le).join(",")} gpu ${fe.gpu.map(Le).join(",")}`)
      }
      Se(`decode probe translations: ${[...Me.translations].map((ee=>{let[Me,Pe]=ee;return`${Me}: ${Pe.map(Le).join(",")}`})).join("; ")}`)
    }

    function ye(ee) {
      return ee.toString(16)
    }

    function Le(ee) {
      return Number.isInteger(ee) ? String(ee) : ee.toFixed(3)
    }

    function Ce(ee) {
      return null !== me.O.pendingCheck ? Promise.resolve() : new Promise((Me => {
        let Pe = !1;
        const Be = {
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
        me.O.pendingCheck = Be;
        const fe = () => {
            me.O.pendingCheck = null;
            try {
              ! function(ee) {
                Ze(`draw ranges (${ee.reason}): ${ee.terrainDraws} terrain draws in the frame, the first ${ee.draws.length} here`);
                for (const Me of ee.draws) {
                  const ee = Me.OO.slice(0, 8).map((ee => {
                      let [Me, Pe] = ee;
                      return `${Me}+${Pe}`
                    })).join(" "),
                    Pe = Me.OO.length > 8 ? ` (+${Me.OO.length-8} ranges)` : "";
                  Ze(`  ${(0,me.$)(Me.program)} ${Me.program.terrain} ${Me.call} ${ee}${Pe} x${Me.instances}${Me.group>=0?` part ${Me.group} chunk ${Me.chunk}`:""} | ${Me.attributes.join(" | ")}`)
                }
              }(Be), Ve(Be);
              Be.draws.some((ee => "undefined" !== typeof WebGL2RenderingContext && ee.gl instanceof WebGL2RenderingContext)) || 0 === Be.draws.length ? function(ee) {
                const Me = [],
                  Pe = new Map;
                for (const Be of ee)
                  if ("undefined" !== typeof WebGL2RenderingContext && Be.gl instanceof WebGL2RenderingContext)
                    for (const ee of Be.pages) Pe.set("buf" === ee.kind ? ee.buffer : ee.texture, {
                      page: ee,
                      gl: Be.gl
                    });
                for (const [Be, {
                    page: fe,
                    gl: Ee
                  }] of Pe) {
                  const ee = me.bb.get(Be);
                  if (!ee) {
                    Me.push(`${fe.kind}#${(0,me.R)(Be)}: no CPU copy (${me.O.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === fe.kind) {
                    Me.push(Ge(`buf#${ee.id}`, ee, ae(Ee, fe.buffer, 0, ee.bytes.length)));
                    continue
                  }
                  const Pe = le(Ee, fe.texture, ee.width, 0, ee.width * ee.height),
                    Ne = 16 === ee.texelBytes ? new Uint8Array(Pe.buffer) : new Uint8Array(new Uint16Array(Pe).buffer);
                  Me.push(Ge(`tex#${ee.id} (${16===ee.texelBytes?"records":"light"})`, ee, Ne))
                }
                for (const Be of Me) Ze(`page readback ${Be}`)
              }(Be.draws) : Ze("page readback: none on WebGL1 (no buffer readback)")
            } catch (ee) {
              Ze(`check failed: ${String(ee)}`)
            }
            Me()
          },
          Ee = () => {
            if (Be.draws.length > 0 && !Pe) return Pe = !0, void setTimeout(fe, 0);
            Pe || requestAnimationFrame(Ee)
          };
        requestAnimationFrame(Ee), setTimeout((() => {
          Pe || (Pe = !0, fe())
        }), 5e3)
      }))
    }
    var We = Pe(5778);
    let Ye = !1;
    const Te = new WeakMap,
      xe = new WeakMap,
      He = new WeakMap,
      qe = {
        gl: 0,
        lost: 0
      };
    let ze = {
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
      pe = {
        buffer: 0,
        texture: 0
      },
      ce = 0;

    function je(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ee instanceof ArrayBuffer) return new Uint8Array(ee, Me, Pe || void 0);
      if (!ArrayBuffer.isView(ee)) return null;
      const Be = "BYTES_PER_ELEMENT" in ee ? ee.BYTES_PER_ELEMENT : 1,
        fe = ee.byteOffset + Me * Be,
        Ee = Pe ? Pe * Be : ee.byteLength - Me * Be;
      return new Uint8Array(ee.buffer, fe, Math.max(0, Ee))
    }

    function se(ee, Me) {
      const Pe = function(ee) {
        switch (ee) {
          case me.m.ARRAY_BUFFER:
            return me.m.ARRAY_BUFFER_BINDING;
          case me.m.ELEMENT_ARRAY_BUFFER:
            return me.m.ELEMENT_ARRAY_BUFFER_BINDING;
          case me.m.COPY_READ_BUFFER:
            return me.m.COPY_READ_BUFFER_BINDING;
          case me.m.COPY_WRITE_BUFFER:
            return me.m.COPY_WRITE_BUFFER_BINDING;
          case me.m.UNIFORM_BUFFER:
            return me.m.UNIFORM_BUFFER_BINDING;
          case me.m.PIXEL_UNPACK_BUFFER:
            return me.m.PIXEL_UNPACK_BUFFER_BINDING;
          case me.m.TRANSFORM_FEEDBACK_BUFFER:
            return me.m.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Me);
      return Pe ? ee.getParameter(Pe) : null
    }

    function he(ee) {
      const Me = me.bb.get(ee);
      Me && (me.O.shadowBytes -= Me.bytes.length, me.bb.delete(ee))
    }

    function te(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      he(ee), me.O.shadowBytes + Me > me.J ? me.O.uncopied++ : (me.O.shadowBytes += Me, me.bb.set(ee, {
        id: (0, me.R)(ee),
        bytes: new Uint8Array(Me),
        width: Pe,
        height: Be,
        texelBytes: fe,
        missed: 0
      }))
    }

    function eM(ee, Me) {
      for (const Pe of ["deleteBuffer", "deleteTexture"])(0, We.i)(ee, Pe, (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return Pe[0] && he(Pe[0]), (0, We.h)(ee, this, Pe)
      }));
      (0, We.i)(ee, "shaderSource", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return Pe[0] && "string" === typeof Pe[1] && Te.set(Pe[0], Pe[1]), (0, We.h)(ee, this, Pe)
      })), (0, We.i)(ee, "attachShader", (ee => function() {
        for (var Me, Pe = arguments.length, Be = new Array(Pe), fe = 0; fe < Pe; fe++) Be[fe] = arguments[fe];
        const Ee = Be[0],
          Ne = null !== (Me = xe.get(Ee)) && void 0 !== Me ? Me : [];
        return Ne.push(Be[1]), xe.set(Ee, Ne), (0, We.h)(ee, this, Be)
      })), (0, We.i)(ee, "linkProgram", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = (0, We.h)(ee, this, Pe);
        return me.O.inProbe || function(ee, Me) {
          var Pe, Be, fe;
          "undefined" !== typeof HTMLCanvasElement && ee.canvas instanceof HTMLCanvasElement && function(ee) {
            if (NM.has(ee)) return;
            NM.add(ee);
            for (const Me of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ee.addEventListener(Me, (ee => {
              qe.lost < We.d && (qe.lost++, Ze(`${Me}${"statusMessage"in ee?`: ${String(ee.statusMessage)}`:""}`))
            }))
          }(ee.canvas);
          me.O.context ??= ee;
          const Ee = null !== (Pe = xe.get(Me)) && void 0 !== Pe ? Pe : [];
          let Ne = "",
            Qe = "";
          for (const Ue of Ee) {
            var Fe;
            const ee = null !== (Fe = Te.get(Ue)) && void 0 !== Fe ? Fe : "";
            /\bgl_Position\b/.test(ee) ? Ne = ee : Qe = ee
          }
          const ge = {
            id: (0, me.R)(Me),
            name: null !== (Be = null === (fe = me.F.exec(Ne)) || void 0 === fe ? void 0 : fe[1]) && void 0 !== Be ? Be : null,
            gl: ee,
            vertex: Ne,
            fragment: Qe,
            terrain: PM(Ne),
            checked: !1,
            firstDraw: !1
          };
          if (He.set(Me, ge), me.U.push([Me, ge]), null !== ge.terrain) {
            const Me = Ee.map((Me => {
              var Pe;
              return null !== (Pe = ee.getShaderInfoLog(Me)) && void 0 !== Pe ? Pe : ""
            })).filter((ee => "" !== ee.trim()));
            Me.length > 0 && Se(`program ${(0,me.$)(ge)} (${ge.terrain}) shader logs:\n${re(Me.join("\n"))}`)
          }
        }(this, Pe[0]), fe
      })), (0, We.i)(ee, "bufferData", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = (0, We.h)(ee, this, Pe);
        if (!me.O.inProbe) {
          const ee = se(this, Pe[0]);
          if (ee) {
            var Ee, Ne, Qe;
            const Me = "number" === typeof Pe[1] ? null : je(Pe[1], null !== (Ee = Pe[3]) && void 0 !== Ee ? Ee : 0, null !== (Ne = Pe[4]) && void 0 !== Ne ? Ne : 0);
            var Fe;
            if (te(ee, "number" === typeof Pe[1] ? Pe[1] : null !== (Qe = null === Me || void 0 === Me ? void 0 : Me.length) && void 0 !== Qe ? Qe : 0), Me) null === (Fe = me.bb.get(ee)) || void 0 === Fe || Fe.bytes.set(Me)
          }
        }
        return fe
      })), (0, We.i)(ee, "bufferSubData", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = (0, We.h)(ee, this, Pe);
        if (!me.O.inProbe) {
          var Ee, Ne;
          const ee = se(this, Pe[0]),
            Me = ee ? me.bb.get(ee) : void 0,
            Be = je(Pe[2], null !== (Ee = Pe[3]) && void 0 !== Ee ? Ee : 0, null !== (Ne = Pe[4]) && void 0 !== Ne ? Ne : 0);
          if (Me && Be) {
            const ee = Pe[1];
            Me.bytes.set(Be.subarray(0, Math.max(0, Me.bytes.length - ee)), ee), MM("buffer", Me, ee, Be.length)
          }
        }
        return fe
      })), Me && ((0, We.i)(ee, "copyBufferSubData", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = (0, We.h)(ee, this, Pe);
        if (!me.O.inProbe) {
          const [ee, Me, Be, fe, Ee] = Pe, Ne = se(this, ee), Qe = se(this, Me), Fe = Ne ? me.bb.get(Ne) : void 0, ge = Qe ? me.bb.get(Qe) : void 0;
          ge && (Fe ? ge.bytes.set(Fe.bytes.slice(Be, Be + Ee), fe) : ge.missed++)
        }
        return fe
      })), (0, We.i)(ee, "texStorage2D", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = (0, We.h)(ee, this, Pe),
          [, , Ee, Ne, Qe] = Pe;
        if (!me.O.inProbe && (Ee === me.m.RGBA32UI || Ee === me.m.RGBA16UI)) {
          const ee = this.getParameter(me.m.TEXTURE_BINDING_2D),
            Me = Ee === me.m.RGBA32UI ? 16 : 8;
          ee && (me.L.set(ee, Me), te(ee, Ne * Qe * Me, Ne, Qe, Me))
        }
        return fe
      })), (0, We.i)(ee, "texSubImage2D", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = (0, We.h)(ee, this, Pe);
        return !me.O.inProbe && Pe.length >= 9 && Pe[0] === me.m.TEXTURE_2D && 0 === Pe[1] && function(ee, Me) {
          var Pe;
          const Be = ee.getParameter(me.m.TEXTURE_BINDING_2D),
            fe = Be ? me.bb.get(Be) : void 0;
          if (!fe) return;
          const [, , Ee, Ne, Qe, Fe] = Me;
          let ge = je(Me[8], null !== (Pe = Me[9]) && void 0 !== Pe ? Pe : 0);
          if (null === ge && "number" === typeof Me[8]) {
            const Pe = se(ee, me.m.PIXEL_UNPACK_BUFFER),
              Be = Pe ? me.bb.get(Pe) : void 0;
            ge = Be ? Be.bytes.subarray(Me[8]) : null
          }
          if (null === ge) return void fe.missed++;
          const Ue = ee.getParameter(me.m.UNPACK_ROW_LENGTH) || Qe,
            Ke = ee.getParameter(me.m.UNPACK_SKIP_ROWS),
            ke = ee.getParameter(me.m.UNPACK_SKIP_PIXELS),
            ie = fe.texelBytes;
          for (let de = 0; de < Fe; de++) {
            const ee = ((Ke + de) * Ue + ke) * ie,
              Me = ((Ne + de) * fe.width + Ee) * ie;
            fe.bytes.set(ge.subarray(ee, ee + Qe * ie), Me)
          }
          MM("texture", fe, (Ne * fe.width + Ee) * ie, Qe * Fe * ie)
        }(this, Pe), fe
      })), (0, We.i)(ee, "copyTexSubImage2D", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = Pe[0] === me.m.TEXTURE_2D ? this.getParameter(me.m.TEXTURE_BINDING_2D) : null,
          Ee = fe ? me.bb.get(fe) : void 0;
        return Ee && Ee.missed++, (0, We.h)(ee, this, Pe)
      })));
      for (const Pe of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, We.i)(ee, Pe, (ee => function() {
        for (var Me = arguments.length, Be = new Array(Me), fe = 0; fe < Me; fe++) Be[fe] = arguments[fe];
        const Ee = (0, We.h)(ee, this, Be);
        return me.O.inProbe || fM(this, Pe, Be), Ee
      }));
      (0, We.i)(ee, "getExtension", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        const fe = (0, We.h)(ee, this, Pe);
        return fe && "object" === typeof fe && function(ee, Me, Pe) {
          const Be = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Me in Be) || Pe.bloxdRenderDebug) return;
          Pe.bloxdRenderDebug = !0;
          for (const fe of Be[Me]) {
            const Me = Pe[fe];
            "function" === typeof Me && (Pe[fe] = function() {
              for (var Be = arguments.length, Ee = new Array(Be), Ne = 0; Ne < Be; Ne++) Ee[Ne] = arguments[Ne];
              const Qe = (0, We.h)(Me, Pe, Ee);
              return me.O.inProbe || fM(ee, fe, Ee), Qe
            })
          }
        }(this, Pe[0], fe), fe
      }))
    }

    function MM(ee, Me, Pe, Be) {
      pe[ee] += Be, ce < 32 && Me.bytes.length >= 1 << 20 && (ce++, Se(`upload ${ee} #${Me.id} +${Pe} ${Be} B`))
    }

    function PM(ee) {
      if (!ee.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ee) || /in uvec3 _p2vs_location0\b/.test(ee) ? "inst" : "tex"
    }

    function BM(ee, Me, Pe) {
      var Be;
      if (Pe.checked) return;
      Pe.checked = !0;
      const fe = ee.getProgramParameter(Me, me.m.LINK_STATUS),
        Ee = (null !== (Be = ee.getProgramInfoLog(Me)) && void 0 !== Be ? Be : "").trim();
      var Ne;
      null === Pe.terrain && fe || (Ze(`program ${(0,me.$)(Pe)} ${null!==(Ne=Pe.terrain)&&void 0!==Ne?Ne:"other"} link ${fe?"ok":"FAILED"}${Ee?`: ${re(Ee,300)}`:""}`), Ee && Se(`program ${(0,me.$)(Pe)} link log:\n${re(Ee)}`))
    }

    function fM(ee, Me, Pe) {
      var Be;
      const fe = ee.getParameter(me.m.CURRENT_PROGRAM),
        Ee = fe ? He.get(fe) : void 0;
      if (!fe || !Ee) return;
      const Ne = null !== (Be = Ee.terrain) && void 0 !== Be ? Be : "other",
        {
          OO: Qe,
          instances: Fe
        } = function(ee, Me) {
          switch (ee) {
            case "drawArrays":
              return {
                OO: [
                  [Me[1], Me[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                OO: [
                  [Me[1], Me[2]]
                ], instances: Me[3]
              };
            case "drawElements":
              return {
                OO: [
                  [0, Me[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                OO: [
                  [0, Me[1]]
                ], instances: Me[4]
              };
            case "multiDrawArraysWEBGL": {
              const ee = Me[1],
                Pe = Me[3],
                Be = Me[2],
                fe = Me[4],
                Ee = [];
              for (let Ne = 0; Ne < Me[5]; Ne++) Ee.push([ee[Be + Ne], Pe[fe + Ne]]);
              return {
                OO: Ee,
                instances: 1
              }
            }
            default:
              return {
                OO: [], instances: 0
              }
          }
        }(Me, Pe),
        ge = "inst" === Ee.terrain ? Fe : Qe.reduce(((ee, Me) => {
          let [, Pe] = Me;
          return ee + Pe
        }), 0) / 6;
      if (ze[Ne].draws++, ze[Ne].faces += ge, null === Ee.terrain) return;
      if (me.O.context = ee, !Ee.firstDraw) {
        Ee.firstDraw = !0, BM(ee, fe, Ee), EM || (EM = !0, Ze(function(ee) {
          var Me;
          const Pe = ee.getParameter(me.m.DEPTH_FUNC),
            Be = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let fe = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ee && ee.getParameter(me.m.DRAW_FRAMEBUFFER_BINDING)) {
            const Me = ee;
            fe = Me.getFramebufferAttachmentParameter(me.m.DRAW_FRAMEBUFFER, me.m.DEPTH_ATTACHMENT, me.m.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Me.getFramebufferAttachmentParameter(me.m.DRAW_FRAMEBUFFER,me.m.DEPTH_ATTACHMENT,me.m.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Me.getFramebufferAttachmentParameter(me.m.DRAW_FRAMEBUFFER,me.m.DEPTH_ATTACHMENT,me.m.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Ee = ee.getParameter(me.m.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Me=Be[Pe])&&void 0!==Me?Me:`0x${Pe.toString(16)}`} clear ${Ee}${516===Pe||518===Pe?" (reverse-Z)":""}, samples ${String(ee.getParameter(me.m.SAMPLES))}, ${fe}`
        }(ee)));
        const Pe = ee.getError();
        Pe !== me.m.NO_ERROR && qe.gl < We.d && (qe.gl++, Ze(`GL error 0x${Pe.toString(16)} after program ${(0,me.$)(Ee)}'s first terrain draw (${Me})`))
      }
      const Ue = me.O.pendingCheck;
      null !== Ue && (Ue.terrainDraws++, Ue.draws.length < We.e && Ie(ee, fe, Ee, Me, Qe, Fe))
    }
    let EM = !1;
    const NM = new WeakSet;
    var QM = Pe(5504),
      FM = Pe(5791);
    const gM = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let UM = !1;
    const KM = new WeakSet,
      kM = new WeakMap,
      iM = new WeakMap,
      dM = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let mM = 0,
      OM = !1,
      RM = null,
      uM = {
        draws: 0,
        faces: 0
      };

    function ZM(ee) {
      const Me = globalThis[ee];
      return null === Me || void 0 === Me ? void 0 : Me.prototype
    }

    function SM(ee) {
      return ee && "function" === typeof ee[Symbol.iterator] ? [...ee].sort().join(" ") : ""
    }

    function rM(ee, Me) {
      const Pe = null !== ee && void 0 !== ee ? ee : {},
        Be = null !== Me && void 0 !== Me ? Me : Object.keys(Object.getPrototypeOf(Pe)).concat(Object.keys(Pe));
      return [...new Set(Be)].filter((ee => "number" === typeof Pe[ee])).map((ee => `${ee} ${String(Pe[ee])}`)).join(", ")
    }

    function IM(ee, Me) {
      var Pe;
      const Be = null !== (Pe = Me.vertex) && void 0 !== Pe ? Pe : {};
      if (Be.module && KM.has(Be.module)) {
        var fe;
        const Pe = String(null !== (fe = Be.entryPoint) && void 0 !== fe ? fe : "");
        if (Pe.startsWith("vs_packed") && kM.set(ee, Pe), !OM) {
          var Ee, Ne, Qe, Fe, ge;
          OM = !0;
          const ee = null !== (Ee = Me.depthStencil) && void 0 !== Ee ? Ee : {},
            Be = null !== (Ne = Me.multisample) && void 0 !== Ne ? Ne : {},
            fe = String(null !== (Qe = ee.depthCompare) && void 0 !== Qe ? Qe : "");
          Ze(`WebGPU terrain pipeline ${Pe}: depth ${String(null!==(Fe=ee.format)&&void 0!==Fe?Fe:"none")} ${fe}${fe.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(ge=Be.count)&&void 0!==ge?ge:1)}`)
        }
      }
    }

    function DM(ee) {
      (0, We.i)(ee, "setPipeline", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return iM.set(this, Pe[0]), (0, We.h)(ee, this, Pe)
      }));
      for (const Me of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, We.i)(ee, Me, (ee => function() {
        const Pe = iM.get(this),
          Be = Pe ? kM.get(Pe) : void 0;
        for (var fe = arguments.length, Ee = new Array(fe), Ne = 0; Ne < fe; Ne++) Ee[Ne] = arguments[Ne];
        return void 0 !== Be && bM(Me, Be, Ee), (0, We.h)(ee, this, Ee)
      }))
    }

    function bM(ee, Me, Pe) {
      var Be;
      (uM.draws++, "draw" === ee || "drawIndexed" === ee) && (uM.faces += Pe[0] * (null !== (Be = Pe[1]) && void 0 !== Be ? Be : 1) / 6);
      if (null !== RM && RM.length < We.e) {
        const Be = ("draw" === ee ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ee ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Me, Be) => {
          const fe = ee.endsWith("Indirect") ? Pe[1] : Pe[Be];
          return `${Me} ${String(null!==fe&&void 0!==fe?fe:"instances"===Me?1:0)}`
        }));
        RM.push(`  ${Me} ${ee} ${Be.join(" ")}`)
      }
    }

    function vM() {
      if (UM || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      UM = !0, (0, We.i)(ZM("GPU"), "requestAdapter", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return (0, We.h)(ee, this, Pe).then((ee => {
          var Me;
          ee ? function(ee) {
            var Me;
            const Pe = null !== (Me = ee.info) && void 0 !== Me ? Me : {};
            Ze(`WebGPU adapter ${["vendor","architecture","device","description"].map((ee=>{var Me;return`${ee} "${String(null!==(Me=Pe[ee])&&void 0!==Me?Me:"")}"`})).join(" ")}${ee.isFallbackAdapter?" (fallback)":""}`), Ze(`WebGPU adapter features ${SM(ee.features)}`), Ze(`WebGPU adapter limits ${rM(ee.limits,gM)}`), Se(`WebGPU adapter all limits ${rM(ee.limits,null)}`)
          }(ee) : Ze(`WebGPU requestAdapter(${JSON.stringify(null!==(Me=Pe[0])&&void 0!==Me?Me:{})}) gave none`);
          return ee
        }))
      })), (0, We.i)(ZM("GPUAdapter"), "requestDevice", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return (0, We.h)(ee, this, Pe).then((ee => (function(ee) {
          Ze(`WebGPU device features ${SM(ee.features)}`), Ze(`WebGPU device limits ${rM(ee.limits,gM)}`), ee.addEventListener("uncapturederror", (ee => {
            if (dM.uncaptured < We.d) {
              var Me, Pe, Be;
              dM.uncaptured++;
              const fe = ee.error;
              Ze(`WebGPU uncaptured ${null!==(Me=null===fe||void 0===fe||null===(Pe=fe.constructor)||void 0===Pe?void 0:Pe.name)&&void 0!==Me?Me:"error"}: ${re(String(null!==(Be=null===fe||void 0===fe?void 0:fe.message)&&void 0!==Be?Be:""),600)}`)
            }
          }));
          const Me = ee.lost;
          null === Me || void 0 === Me || Me.then((ee => {
            var Me;
            Ze(`WebGPU device lost (${String(ee.reason)}): ${re(String(null!==(Me=ee.message)&&void 0!==Me?Me:""),600)}`)
          }))
        }(ee), ee)), (ee => {
          throw Ze(`WebGPU requestDevice failed: ${String(ee)}`), ee
        }))
      }));
      const ee = ZM("GPUDevice");
      (0, We.i)(ee, "createShaderModule", (ee => function() {
        for (var Me, Pe, Be = arguments.length, fe = new Array(Be), Ee = 0; Ee < Be; Ee++) fe[Ee] = arguments[Ee];
        const Ne = (0, We.h)(ee, this, fe);
        return function(ee, Me) {
          const Pe = Me.includes("decodeQuad");
          Pe && KM.add(ee);
          const Be = ee.getCompilationInfo;
          null === Be || void 0 === Be || Be.call(ee).then((ee => {
            if (0 === ee.messages.length && !Pe) return;
            const Me = {};
            for (const Pe of ee.messages) {
              var Be;
              Me[String(Pe.type)] = (null !== (Be = Me[String(Pe.type)]) && void 0 !== Be ? Be : 0) + 1
            }
            const fe = ee.messages.map((ee => `${String(ee.type)} ${String(ee.lineNum)}:${String(ee.linePos)} ${String(ee.message)}`)).join("\n");
            dM.compile < We.d && (dM.compile++, Ze(`WebGPU ${Pe?"terrain ":""}shader module compiled: ${JSON.stringify(Me)}${fe?` first: ${re(fe.split("\n")[0],300)}`:""}`)), fe && Se(`WebGPU shader module messages:\n${re(fe)}`)
          }))
        }(Ne, String(null !== (Me = (null !== (Pe = fe[0]) && void 0 !== Pe ? Pe : {}).code) && void 0 !== Me ? Me : "")), Ne
      })), (0, We.i)(ee, "createRenderPipeline", (ee => function() {
        for (var Me, Pe = arguments.length, Be = new Array(Pe), fe = 0; fe < Pe; fe++) Be[fe] = arguments[fe];
        const Ee = (0, We.h)(ee, this, Be);
        return IM(Ee, null !== (Me = Be[0]) && void 0 !== Me ? Me : {}), Ee
      })), (0, We.i)(ee, "createRenderPipelineAsync", (ee => function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return (0, We.h)(ee, this, Pe).then((ee => {
          var Me;
          return IM(ee, null !== (Me = Pe[0]) && void 0 !== Me ? Me : {}), ee
        }), (ee => {
          var Me;
          throw function(ee, Me) {
            var Pe, Be, fe;
            if (dM.rejected >= We.d) return;
            dM.rejected++;
            const {
              reason: Ee,
              message: Ne
            } = null !== Me && void 0 !== Me ? Me : {}, Qe = String(null !== (Pe = (null !== (Be = ee.vertex) && void 0 !== Be ? Be : {}).entryPoint) && void 0 !== Pe ? Pe : "");
            Ze(`WebGPU pipeline "${String(null!==(fe=ee.label)&&void 0!==fe?fe:"")}" ${Qe} rejected (${String(null!==Ee&&void 0!==Ee?Ee:"no reason")}): ${re(String(null!==Ne&&void 0!==Ne?Ne:Me),600)}`)
          }(null !== (Me = Pe[0]) && void 0 !== Me ? Me : {}, ee), ee
        }))
      })), (0, We.i)(ZM("GPUCanvasContext"), "configure", (ee => function() {
        for (var Me, Pe = arguments.length, Be = new Array(Pe), fe = 0; fe < Pe; fe++) Be[fe] = arguments[fe];
        const Ee = null !== (Me = Be[0]) && void 0 !== Me ? Me : {};
        var Ne, Qe;
        mM++ < 3 && Ze(`WebGPU canvas ${String(Ee.format)} ${String(null!==(Ne=Ee.colorSpace)&&void 0!==Ne?Ne:"srgb")} alpha ${String(null!==(Qe=Ee.alphaMode)&&void 0!==Qe?Qe:"opaque")}`);
        return (0, We.h)(ee, this, Be)
      })), DM(ZM("GPURenderPassEncoder")), DM(ZM("GPURenderBundleEncoder"))
    }
    const nM = 1e4,
      AM = 6e4,
      aM = 5e3,
      oM = 3e3,
      wM = 100;
    let JM = null,
      XM = !1,
      lM = {
        ...QM.b
      },
      GM = !1,
      VM = null,
      yM = 0,
      LM = () => {};
    const CM = new Promise((ee => {
      LM = ee
    }));

    function WM() {
      var ee;
      XM || (XM = !0, lM = Object.assign(window.bloxdRenderDebug ??= {
        ...QM.b
      }, {
        faceCull: "0" === (0, Ee.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ee = (0, Ee.k)("adrenoProbe")) && void 0 !== ee ? ee : ""
      }), Ze("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Ye || "undefined" === typeof window || (Ye = !0, "undefined" !== typeof WebGL2RenderingContext && eM(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && eM(WebGLRenderingContext.prototype, !1)), vM(), (0, Ee.b)("renderProbe", (() => {
        zM("console")
      })), HM(), setInterval(cM, aM))
    }

    function YM(ee) {
      var Me, Pe;
      WM(), JM = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.backend) && void 0 !== Me ? Me : null;
      const Be = `, renderer param ${null!==(Pe=(0,Ee.k)("renderer"))&&void 0!==Pe?Pe:"none"}, faceCull ${"0"===lM.faceCull?"off (whole parts)":"on"}, adrenoProbe ${lM.adrenoProbe||"none"}`;
      Ze(`${(0,FM.c)(ee)}${null===ee?"":Be}`)
    }

    function TM() {
      const ee = performance.now(),
        Me = xM(CM, nM, AM).then((Me => zM(`${Math.round((performance.now()-ee)/1e3)} s after playable${Me?"":", no terrain drawn yet"}`)));
      (0, fe.b)(Ze, (async () => {
        await Me, await VM
      }))
    }
    async function xM(ee, Me, Pe) {
      const fe = (0, Be.b)(Pe).then((() => !1));
      return await (0, Be.b)(Me), Promise.race([ee.then((() => !0)), fe])
    }

    function HM() {
      requestAnimationFrame((() => {
        yM++, HM()
      }))
    }

    function qM() {
      var ee, Me, Pe;
      if (GM) return;
      (GM = !0, Ze(`renderer caps ${null!==(ee=lM.caps)&&void 0!==ee?ee:"(not noted)"}; terrain fetch ${null!==(Me=lM.fetch)&&void 0!==Me?Me:"(not noted)"}`), lM.adrenoProbe) && Ze(`adrenoProbe ${lM.adrenoProbe} asked; in force (storage fetch only): ${null!==(Pe=lM.probe)&&void 0!==Pe?Pe:"(not noted)"}`);
      const Be = me.O.context;
      if (Be) {
        for (const ee of function(ee) {
            var Me;
            const Pe = [],
              Be = ee.getExtension("WEBGL_debug_renderer_info"),
              fe = Be ? ee.getParameter(Be.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Ee = Be ? ee.getParameter(Be.UNMASKED_RENDERER_WEBGL) : "(masked)";
            Pe.push(`GL ${String(ee.getParameter(ee.VERSION))} | ${String(ee.getParameter(ee.SHADING_LANGUAGE_VERSION))} | ${String(ee.getParameter(ee.VENDOR))} / ${String(ee.getParameter(ee.RENDERER))}`), Pe.push(`GL unmasked ${fe} / ${Ee}`);
            const Ne = [
              ["MAX_TEXTURE_SIZE", ee.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ee.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ee.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ee.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ee.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ee.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ee.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ee && Ne.push(["MAX_UNIFORM_BLOCK_SIZE", ee.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ee.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ee.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ee.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), Pe.push(`GL limits ${Ne.map((Me=>{let[Pe,Be]=Me;return`${Pe} ${String(ee.getParameter(Be))}`})).join(", ")}`);
            const Qe = (Me, Pe) => {
              const Be = ee.getShaderPrecisionFormat(Me, ee.HIGH_FLOAT),
                fe = ee.getShaderPrecisionFormat(Me, ee.HIGH_INT);
              return `${Pe} highp float ${Be?`${Be.rangeMin}/${Be.rangeMax}/${Be.precision}`:"?"} int ${fe?`${fe.rangeMin}/${fe.rangeMax}/${fe.precision}`:"?"}`
            };
            Pe.push(`GL precision ${Qe(ee.VERTEX_SHADER,"VS")}, ${Qe(ee.FRAGMENT_SHADER,"FS")}`);
            const Fe = ee.getContextAttributes();
            return Pe.push(`GL context ${JSON.stringify(Fe)} drawingBuffer ${ee.drawingBufferWidth}x${ee.drawingBufferHeight}${"drawingBufferFormat"in ee?` format 0x${Number(ee.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ee?` ${String(ee.drawingBufferColorSpace)}`:""}`), Pe.push(`GL extensions ${(null!==(Me=ee.getSupportedExtensions())&&void 0!==Me?Me:[]).join(" ")}`), Pe
          }(Be)) Ze(ee);
        ! function() {
          if (!me.O.context) return;
          let ee = 0,
            Me = 0;
          for (const [Pe, Be] of me.U) !Be.gl.isContextLost() && Be.gl.isProgram(Pe) && (Me++, BM(Be.gl, Pe, Be), null !== Be.terrain && ee++);
          Ze(`programs: ${Me} live of ${me.U.length} linked, ${ee} packed terrain; CPU page copies ${Math.round(me.O.shadowBytes/1048576)} MiB (${me.O.uncopied} over budget)`)
        }()
      }
    }

    function zM(ee) {
      return VM ??= async function(ee) {
        qM(), "webgpu" === JM ? (pM(), "1" === lM.slotCheck && Ze("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), lM.slotCheck = "1", await
          function(ee) {
            if (null !== RM) return Promise.resolve();
            const Me = [];
            return RM = Me, new Promise((Pe => {
              setTimeout((() => {
                RM = null, Ze(`WebGPU draw ranges (${ee}): ${Me.length} terrain draws recorded in a second (first ${We.e}; bundles replay without new ones)`);
                for (const ee of Me) Ze(ee);
                Pe()
              }), 1e3)
            }))
          }(ee), await async function() {
            if (await (0, QM.f)(lM, "slotCheck", ["1"], oM, wM), "1" === lM.slotCheck) return void Ze(`slot check: no answer in ${oM} ms (only the storage fetch has one; a later answer logs on its own)`);
            pM()
          }()) : await Ce(ee);
        Ze(`check (${ee}) done: bloxdDebug.save() downloads it all`)
      }(ee).catch((Me => {
        Ze(`check (${ee}) failed: ${String(Me)}`)
      })).finally((() => {
        VM = null
      })), VM
    }

    function pM() {
      void 0 !== lM.slotCheck && "1" !== lM.slotCheck && (Ze(lM.slotCheck), delete lM.slotCheck)
    }

    function cM() {
      const ee = ee => yM ? (ee / yM).toFixed(1) : "0",
        Me = function() {
          const ee = uM;
          return uM = {
            draws: 0,
            faces: 0
          }, ee
        }(),
        Pe = function() {
          const ee = ze;
          return ze = {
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
        Be = function() {
          const ee = pe;
          return pe = {
            buffer: 0,
            texture: 0
          }, ee
        }();
      pM(), ("webgpu" === JM ? Me.draws : Pe.inst.draws + Pe.tex.draws) > 0 && LM();
      const fe = "webgpu" === JM ? [`terrain ${ee(Me.draws)} draws ${ee(Me.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ee => Pe[ee].draws > 0)).map((Me => `${Me} ${ee(Pe[Me].draws)} draws ${ee(Pe[Me].faces)} faces a frame`));
      Ze(`${yM} frames: ${fe.join(", ")||"no draws"}; uploaded ${Math.round(Be.buffer/1024)} KiB to buffers, ${Math.round(Be.texture/1024)} KiB to data textures`), yM = 0
    }
  },
  5771: (ee, Me, Pe) => {
    Pe.d(Me, {
      $: () => Re,
      B: () => fe,
      C: () => ie,
      F: () => Oe,
      H: () => Ne,
      J: () => de,
      L: () => Se,
      O: () => re,
      R: () => be,
      U: () => ue,
      X: () => Ee,
      b: () => Fe,
      bb: () => Ze,
      f: () => ge,
      i: () => Ue,
      m: () => Be,
      q: () => me,
      s: () => Qe,
      v: () => Ke,
      y: () => ke
    });
    const Be = {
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
      fe = "_vs2fs_location0";

    function Ee(ee) {
      return ee.replace(`\nvec3 ${fe} = vec3(0);\n`, `\nout vec3 ${fe};\n`)
    }
    const Ne = 0,
      Qe = 4,
      Fe = 6,
      ge = [0, 1, 2, 0, 2, 3],
      Ue = 2048,
      Ke = 4,
      ke = 256,
      ie = 64,
      de = 268435456,
      me = 65536,
      Oe = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Re(ee) {
      return null === ee.name ? `#${ee.id}` : `#${ee.id} ${ee.name}`
    }
    const ue = [],
      Ze = new WeakMap,
      Se = new WeakMap,
      re = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Ie = 1;
    const De = new WeakMap;

    function be(ee) {
      if (null === ee) return 0;
      let Me = De.get(ee);
      return void 0 === Me && (Me = Ie++, De.set(ee, Me)), Me
    }
  },
  5778: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      e: () => Ee,
      h: () => Ne,
      i: () => Qe
    });
    var Be = Pe(5785);
    const fe = 20,
      Ee = 24,
      Ne = Reflect.apply;

    function Qe(ee, Me, Pe) {
      if (!ee) return;
      const fe = ee[Me];
      if ("function" === typeof fe) {
        const Ee = Pe(fe);
        ee[Me] = Ee, (0, Be.y)(Ee, fe)
      }
    }
  },
  5791: (ee, Me, Pe) => {
    function Be(ee) {
      if (null === ee) return "backend: none picked (no renderer build)";
      const Me = ee.adapter ? `${ee.adapter.vendor}/${ee.adapter.architecture}` : "none";
      return `backend ${ee.backend}: reason ${ee.reason}, source ${ee.source}, adapter ${Me}`
    }
    Pe.d(Me, {
      c: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);