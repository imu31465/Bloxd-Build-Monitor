export const id = 63;
export const ids = [63];
export const modules = {
  6644: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe
    });
    var le = je(20),
      Me = je(28),
      ae = je(1521),
      Re = je(4462);
    const ne = 3e4,
      Ye = 1e3;

    function re() {
      return "visible" === document.visibilityState && "inGame" === le.d.get("gameState") && (0, ae.s)()
    }

    function oe(ee, Qe) {
      (0, Re.z)() || function(ee, Qe, je) {
        let le = 0;
        const Me = setInterval((() => {
          Qe() && (le += Ye, le >= ee && (clearInterval(Me), je()))
        }), Ye)
      }(ne, re, (() => {
        Qe().then((() => {
          ee(`saved for the player after ${ne/1e3} s of play`), (0, Re.L)(), Me.i.iK("chat", {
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
  6637: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      installRenderDebug: () => HQ,
      renderDebugPlayable: () => bQ,
      startRenderDebug: () => sQ,
      waitForDraw: () => dQ
    });
    var le = je(2235),
      Me = je(6644),
      ae = je(4462);
    const Re = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function ne(ee) {
      return 7 & ee
    }

    function Ye(ee) {
      return ee >>> 11 & 1
    }

    function re(ee) {
      return [1 + (ee >>> 18 & 63), 1 + (ee >>> 24 & 63)]
    }

    function oe(ee, Qe) {
      const [je, , le] = ee, Me = ne(le), ae = function(ee, Qe, je) {
        return Qe + (1 === (22 >>> ee & 1) ? 4 - je : je) & 3
      }(Me, Ye(le), Qe), Re = Me >>> 1, [oe, Ke] = re(je), ie = 1 === ae || 2 === ae ? oe : 0, Ae = ae >= 2 ? Ke : 0, we = [63 & je, je >>> 6 & 63, je >>> 12 & 63];
      return we[2 === Re ? 0 : 2] += ie, we[1 === Re ? 0 : 1] += Ae, we[1] += function(ee, Qe, je) {
        if (ee >>> 21 & 1) return 0;
        const le = Qe >>> 1 !== 1;
        return (le ? je >= 2 : 2 === Qe) ? -(ee >>> 12 & 15) / 16 : le ? (ee >>> 24 & 15) / 16 : 0
      }(le, Me, ae), we
    }

    function Ke(ee) {
      const Qe = Math.max(...re(ee[0]));
      return 1 === Qe ? "1" : Qe <= 4 ? "2-4" : Qe <= 16 ? "5-16" : "17-64"
    }
    const ie = 16;

    function Ae(ee) {
      let Qe = 2166136261;
      for (let je = 0; je < ee.length; je++) Qe = Math.imul(Qe ^ ee[je], 16777619);
      return Qe >>> 0
    }

    function we(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const le = Math.max(0, Qe - je),
        Me = Math.min(ee.length, Qe + je),
        ae = [];
      for (let Re = le; Re < Me; Re++) {
        const je = ee[Re].toString(16).padStart(2, "0");
        ae.push(Re === Qe ? `[${je}]` : je)
      }
      return ae.join(" ")
    }
    var fe = je(6652);
    class Ne {
      constructor(ee, Qe) {
        this.print = ee, this.now = Qe, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.fK = [], this.dropped = 0
      }
      line(ee) {
        const Qe = this.now();
        if (Qe - this.second >= 1e3 && (this.second = Qe, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ee);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ee} (the last line here: the rest go to bloxdDebug.save())` : ee)
      }
      keep(ee) {
        this.sections++, this.store(ee)
      }
      store(ee) {
        this.fK.push(`${new Date(Date.now()).toISOString()} ${ee}`), this.fK.length > 2e4 && (this.fK.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.fK].join("\n")
      }
    }
    let Pe = null;

    function me() {
      if (null === Pe) {
        const ee = new Ne((ee => {
          (0, ae.p)("render", ee)
        }), (() => performance.now()));
        (0, ae.l)("render", (() => ee.dump())), Pe = ee
      }
      return Pe
    }

    function pe(ee) {
      me().line(ee)
    }

    function ce(ee) {
      me().keep(ee)
    }

    function ve(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ee.length <= Qe ? ee : `${ee.slice(0,Qe)}... (${ee.length-Qe} more characters)`
    }

    function Se(ee, Qe, je, le, Me, ae) {
      const Re = fe.K.pendingCheck;
      if (null === Re) return;
      const ne = "undefined" !== typeof WebGL2RenderingContext && ee instanceof WebGL2RenderingContext,
        Ye = {
          gl: ee,
          program: je,
          call: le,
          tN: Me,
          instances: ae,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Re.draws.push(Ye), ne) try {
        const le = function(ee) {
          const Qe = [],
            je = new Map,
            le = Math.min(16, ee.getParameter(fe.n.MAX_VERTEX_ATTRIBS));
          for (let Me = 0; Me < le; Me++) {
            if (!ee.getVertexAttrib(Me, fe.n.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const le = ee.getVertexAttrib(Me, fe.n.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              ae = ee.getVertexAttribOffset(Me, fe.n.VERTEX_ATTRIB_ARRAY_POINTER),
              Re = ee.getVertexAttrib(Me, fe.n.VERTEX_ATTRIB_ARRAY_STRIDE),
              ne = ee.getVertexAttrib(Me, fe.n.VERTEX_ATTRIB_ARRAY_SIZE),
              Ye = ee.getVertexAttrib(Me, fe.n.VERTEX_ATTRIB_ARRAY_TYPE),
              re = "VERTEX_ATTRIB_ARRAY_INTEGER" in ee && ee.getVertexAttrib(Me, fe.n.VERTEX_ATTRIB_ARRAY_INTEGER),
              oe = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ee ? ee.getVertexAttrib(Me, fe.n.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            je.set(Me, {
              buffer: le,
              offset: ae,
              stride: Re
            }), Qe.push(`@${Me} buf#${(0,fe.O)(le)} +${ae} stride ${Re} ${ne}x0x${Ye.toString(16)}${re?" int":""} div ${oe}`)
          }
          return {
            lines: Qe,
            byLocation: je
          }
        }(ee);
        if (Ye.attributes = le.lines, "inst" === je.terrain) {
          const {
            group: Me,
            chunk: ne
          } = function(ee, Qe, je) {
            const le = Qe.get(fe.c),
              Me = ee.getVertexAttrib(fe.c, fe.n.CURRENT_VERTEX_ATTRIB),
              ae = le ? `+${le.offset}` : Me ? Array.from(Me).slice(0, 3).join(",") : "?";
            let Re = je.groups.get(ae);
            return void 0 === Re && (Re = je.groups.size, je.groups.set(ae, Re)), {
              group: Re,
              chunk: ae
            }
          }(ee, le.byLocation, Re);
          Ye.group = Me, Ye.chunk = ne;
          for (const ee of [fe.E, fe.s]) {
            var re;
            const Qe = null === (re = le.byLocation.get(ee)) || void 0 === re ? void 0 : re.buffer;
            Qe && Ye.pages.push({
              kind: "buf",
              buffer: Qe
            })
          }! function(ee, Qe, je, le, Me, ae, Re) {
            const ne = le.get(fe.E),
              Ye = Re.parts.get(ae);
            if (void 0 === Ye && Re.parts.size >= fe.w) return;
            const re = Math.min(Me, fe.B, fe.y - (null !== Ye && void 0 !== Ye ? Ye : 0));
            if (null === ne || void 0 === ne || !ne.buffer || re <= 0) return;
            const oe = he(ee, Qe, je);
            if (!oe) return;
            const Ke = ne.stride || 12,
              ie = Be(ee, ne.buffer, ne.offset, (re - 1) * Ke + 12),
              Ae = new DataView(ie.buffer),
              we = function(ee, Qe) {
                const je = function(ee) {
                    const Qe = Te.get(ee);
                    if (void 0 !== Qe && (null === Qe || ee.isProgram(Qe))) return Qe;
                    fe.K.inProbe = !0;
                    let je = null;
                    try {
                      je = Ge(ee, ze, Le, "fed", "the record feed")
                    } finally {
                      fe.K.inProbe = !1
                    }
                    return Te.set(ee, je), je
                  }(ee),
                  le = je ? te(ee, je, Qe, (() => {
                    ee.drawArraysInstanced(fe.n.POINTS, 0, 1, Qe)
                  }), "decode probe input (the record feed)") : null;
                return le ? new Uint32Array(le.buffer) : null
              }(ee, re);
            we || Re.fed.failed++;
            const Ne = te(ee, oe, 4 * re, (() => {
              ee.drawArraysInstanced(fe.n.POINTS, 0, 4, re)
            }));
            if (!Ne) return;
            Re.parts.set(ae, (null !== Ye && void 0 !== Ye ? Ye : 0) + re);
            for (let fe = 0; fe < re; fe++) {
              const ee = fe * Ke,
                Qe = [Ae.getUint32(ee, !0), Ae.getUint32(ee + 4, !0), Ae.getUint32(ee + 8, !0)],
                je = we ? [we[3 * fe], we[3 * fe + 1], we[3 * fe + 2]] : Qe;
              we && (Re.fed.records++, je.some(((ee, je) => ee !== Qe[je])) && (Re.fed.differing++, Re.fed.first.length < 8 && Re.fed.first.push(`part ${ae} instance ${fe}: fed ${je.map(Ce).join(" ")} buffer ${Qe.map(Ce).join(" ")}`)));
              for (let le = 0; le < 4; le++) {
                const ee = 3 * (4 * fe + le);
                Re.vertices.push({
                  record: je,
                  slot: le,
                  group: ae,
                  gpu: [Ne[ee], Ne[ee + 1], Ne[ee + 2]]
                })
              }
            }
          }(ee, Qe, je, le.byLocation, ae, Me, Re)
        } else {
          const le = Ue(ee, Qe, 16),
            ae = Ue(ee, Qe, 8);
          for (const ee of [le, ae]) ee && Ye.pages.push({
            kind: "tex",
            texture: ee
          });
          le && function(ee, Qe, je, le, Me, ae) {
            if (ae.parts.size >= fe.w) return;
            const Re = he(ee, Qe, je);
            if (!Re) return;
            let ne = 6 * fe.y;
            const Ye = [];
            for (const [Ae, we] of Me) {
              const ee = Math.min(we, ne, Math.max(6, 6 * Math.floor(fe.y / Me.length)));
              ee > 0 && (Ye.push([Ae, ee]), ne -= ee)
            }
            const re = Ye.reduce(((ee, Qe) => {
                let [, je] = Qe;
                return ee + je
              }), 0),
              oe = te(ee, Re, re, (() => {
                for (const [Qe, je] of Ye) ee.drawArrays(fe.n.POINTS, Qe, je)
              }));
            if (!oe) return;
            let Ke = 0;
            for (const [Ae, we] of Ye) {
              const Qe = Math.floor(Ae / 6),
                je = Math.floor((Ae + we - 1) / 6) - Qe + 1,
                Me = qe(ee, le, fe.j, Qe, je);
              for (let ee = Ae; ee < Ae + we; ee++, Ke++) {
                var ie;
                const je = 4 * (Math.floor(ee / 6) - Qe),
                  le = [Me[je], Me[je + 1], Me[je + 2]];
                ae.parts.set(Me[je + 3], (null !== (ie = ae.parts.get(Me[je + 3])) && void 0 !== ie ? ie : 0) + (ee % 6 === 0 ? 1 : 0)), ae.vertices.push({
                  record: le,
                  slot: fe.f[ee % 6],
                  group: Me[je + 3],
                  gpu: [oe[3 * Ke], oe[3 * Ke + 1], oe[3 * Ke + 2]]
                })
              }
            }
          }(ee, Qe, je, le, Me, Re)
        }
      } catch (oe) {
        pe(`decode probe failed on program ${(0,fe.X)(je)}: ${String(oe)}`)
      }
    }

    function he(ee, Qe, je) {
      if (void 0 !== je.probe) return je.probe && Fe(ee, Qe, je.probe), je.probe;
      je.probe = null, fe.K.inProbe = !0;
      try {
        je.probe = function(ee, Qe) {
          return Ge(ee, (0, fe.V)(Qe.vertex), Qe.fragment, fe.A, `program ${(0,fe.X)(Qe)}'s twin`)
        }(ee, je)
      } finally {
        fe.K.inProbe = !1
      }
      return je.probe && Fe(ee, Qe, je.probe), je.probe
    }

    function Ge(ee, Qe, je, le, Me) {
      const ae = [ee.createShader(fe.n.VERTEX_SHADER), ee.createShader(fe.n.FRAGMENT_SHADER)],
        Re = ee.createProgram();
      if (!Re || !ae[0] || !ae[1]) return null;
      ee.shaderSource(ae[0], Qe), ee.shaderSource(ae[1], je);
      for (const Ye of ae) ee.compileShader(Ye), ee.attachShader(Re, Ye);
      ee.transformFeedbackVaryings(Re, [le], fe.n.INTERLEAVED_ATTRIBS), ee.linkProgram(Re);
      for (const Ye of ae) ee.deleteShader(Ye);
      var ne;
      return ee.getProgramParameter(Re, fe.n.LINK_STATUS) ? Re : (pe(`decode probe: ${Me} failed to link: ${ve(null!==(ne=ee.getProgramInfoLog(Re))&&void 0!==ne?ne:"",300)}`), ee.deleteProgram(Re), null)
    }

    function Fe(ee, Qe, je) {
      const le = ee.getProgramParameter(Qe, fe.n.ACTIVE_UNIFORM_BLOCKS);
      for (let ne = 0; ne < le; ne++) {
        const le = ee.getActiveUniformBlockName(Qe, ne),
          Me = null === le ? fe.n.INVALID_INDEX : ee.getUniformBlockIndex(je, le);
        Me !== fe.n.INVALID_INDEX && ee.uniformBlockBinding(je, Me, ee.getActiveUniformBlockParameter(Qe, ne, fe.n.UNIFORM_BLOCK_BINDING))
      }
      const Me = ee.getParameter(fe.n.CURRENT_PROGRAM);
      ee.useProgram(je);
      const ae = ee.getProgramParameter(Qe, fe.n.ACTIVE_UNIFORMS),
        Re = ee.getActiveUniforms(Qe, [...Array(ae).keys()], fe.n.UNIFORM_BLOCK_INDEX);
      for (let ne = 0; ne < ae; ne++) {
        const le = ee.getActiveUniform(Qe, ne);
        if (!le || -1 !== Re[ne]) continue;
        const Me = le.name.replace(/\[0\]$/, "");
        for (let ae = 0; ae < le.size; ae++) {
          const Re = le.size > 1 ? `${Me}[${ae}]` : le.name,
            ne = ee.getUniformLocation(Qe, Re),
            Ye = ee.getUniformLocation(je, Re);
          ne && Ye && ge(ee, Ye, le.type, ee.getUniform(Qe, ne))
        }
      }
      ee.useProgram(Me)
    }

    function ge(ee, Qe, je, le) {
      const Me = ArrayBuffer.isView(le) ? Array.from(le) : [Number(le)];
      switch (je) {
        case fe.n.FLOAT:
          return void ee.uniform1f(Qe, Me[0]);
        case fe.n.FLOAT_VEC2:
          return void ee.uniform2fv(Qe, Me);
        case fe.n.FLOAT_VEC3:
          return void ee.uniform3fv(Qe, Me);
        case fe.n.FLOAT_VEC4:
          return void ee.uniform4fv(Qe, Me);
        case fe.n.FLOAT_MAT3:
          return void ee.uniformMatrix3fv(Qe, !1, Me);
        case fe.n.FLOAT_MAT4:
          return void ee.uniformMatrix4fv(Qe, !1, Me);
        case fe.n.UNSIGNED_INT:
          return void ee.uniform1ui(Qe, Me[0]);
        case fe.n.UNSIGNED_INT_VEC2:
          return void ee.uniform2uiv(Qe, Me);
        case fe.n.UNSIGNED_INT_VEC3:
          return void ee.uniform3uiv(Qe, Me);
        case fe.n.UNSIGNED_INT_VEC4:
          return void ee.uniform4uiv(Qe, Me);
        case fe.n.INT_VEC2:
          return void ee.uniform2iv(Qe, Me);
        case fe.n.INT_VEC3:
          return void ee.uniform3iv(Qe, Me);
        case fe.n.INT_VEC4:
          return void ee.uniform4iv(Qe, Me);
        default:
          ee.uniform1i(Qe, Me[0])
      }
    }

    function te(ee, Qe, je, le) {
      let Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const ae = ee.getParameter(fe.n.CURRENT_PROGRAM),
        Re = ee.getParameter(fe.n.TRANSFORM_FEEDBACK_BINDING),
        ne = ee.getParameter(fe.n.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        Ye = ee.getParameter(fe.n.COPY_READ_BUFFER_BINDING),
        re = ee.isEnabled(fe.n.RASTERIZER_DISCARD),
        oe = ee.createTransformFeedback(),
        Ke = ee.createBuffer();
      fe.K.inProbe = !0;
      try {
        const ae = ee.getError();
        ae !== fe.n.NO_ERROR && pe(`GL error 0x${ae.toString(16)} pending before the decode probe (the renderer's)`), ee.useProgram(Qe), ee.bindTransformFeedback(fe.n.TRANSFORM_FEEDBACK, oe), ee.bindBuffer(fe.n.TRANSFORM_FEEDBACK_BUFFER, Ke), ee.bufferData(fe.n.TRANSFORM_FEEDBACK_BUFFER, 12 * je, fe.n.STREAM_READ), ee.bindBufferBase(fe.n.TRANSFORM_FEEDBACK_BUFFER, 0, Ke), ee.enable(fe.n.RASTERIZER_DISCARD), ee.beginTransformFeedback(fe.n.POINTS), le(), ee.endTransformFeedback(), ee.bindBufferBase(fe.n.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Re = ee.getError();
        if (Re !== fe.n.NO_ERROR) return pe(`${Me}: GL error 0x${Re.toString(16)} on the feedback draw`), null;
        const ne = new Float32Array(3 * je);
        return ee.bindBuffer(fe.n.COPY_READ_BUFFER, Ke), ee.getBufferSubData(fe.n.COPY_READ_BUFFER, 0, ne), ne
      } finally {
        re || ee.disable(fe.n.RASTERIZER_DISCARD), ee.bindTransformFeedback(fe.n.TRANSFORM_FEEDBACK, Re), ee.bindBuffer(fe.n.TRANSFORM_FEEDBACK_BUFFER, ne), ee.bindBuffer(fe.n.COPY_READ_BUFFER, Ye), ee.deleteTransformFeedback(oe), ee.deleteBuffer(Ke), ee.useProgram(ae), fe.K.inProbe = !1
      }
    }

    function Be(ee, Qe, je, le) {
      const Me = ee.getParameter(fe.n.COPY_READ_BUFFER_BINDING),
        ae = new Uint8Array(le);
      return ee.bindBuffer(fe.n.COPY_READ_BUFFER, Qe), ee.getBufferSubData(fe.n.COPY_READ_BUFFER, je, ae), ee.bindBuffer(fe.n.COPY_READ_BUFFER, Me), ae
    }
    const ze = `#version 300 es\nlayout(location = ${fe.E}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Le = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Te = new WeakMap;

    function Ue(ee, Qe, je) {
      const le = ee.getProgramParameter(Qe, fe.n.ACTIVE_UNIFORMS),
        Me = ee.getParameter(fe.n.ACTIVE_TEXTURE);
      try {
        for (let Me = 0; Me < le; Me++) {
          const le = ee.getActiveUniform(Qe, Me);
          if ((null === le || void 0 === le ? void 0 : le.type) !== fe.n.UNSIGNED_INT_SAMPLER_2D) continue;
          const ae = ee.getUniformLocation(Qe, le.name),
            Re = ae ? ee.getUniform(Qe, ae) : -1;
          if (Re < 0) continue;
          ee.activeTexture(fe.n.TEXTURE0 + Re);
          const ne = ee.getParameter(fe.n.TEXTURE_BINDING_2D);
          if (ne && fe.I.get(ne) === je) return ne
        }
        return null
      } finally {
        ee.activeTexture(Me)
      }
    }

    function qe(ee, Qe, je, le, Me) {
      const ae = new Uint32Array(4 * Me),
        Re = ee.getParameter(fe.n.READ_FRAMEBUFFER_BINDING),
        ne = ee.createFramebuffer();
      ee.bindFramebuffer(fe.n.READ_FRAMEBUFFER, ne), ee.framebufferTexture2D(fe.n.READ_FRAMEBUFFER, fe.n.COLOR_ATTACHMENT0, fe.n.TEXTURE_2D, Qe, 0);
      try {
        let Qe = 0;
        for (; Qe < Me;) {
          const Re = le + Qe,
            ne = Re % je,
            Ye = Math.min(Me - Qe, je - ne);
          ee.readPixels(ne, Math.floor(Re / je), Ye, 1, fe.n.RGBA_INTEGER, fe.n.UNSIGNED_INT, ae.subarray(4 * Qe, 4 * (Qe + Ye))), Qe += Ye
        }
      } finally {
        ee.bindFramebuffer(fe.n.READ_FRAMEBUFFER, Re), ee.deleteFramebuffer(ne)
      }
      return ae
    }

    function Je(ee, Qe, je) {
      let le = 0,
        Me = 0;
      for (let Ye = 0; Ye < Qe.bytes.length; Ye += fe.p) {
        le++;
        const ee = Math.min(Ye + fe.p, Qe.bytes.length);
        Ae(Qe.bytes.subarray(Ye, ee)) !== Ae(je.subarray(Ye, ee)) && Me++
      }
      const ae = `${ee} ${Qe.bytes.length} B cpu ${Ae(Qe.bytes).toString(16)} gpu ${Ae(je).toString(16)}, ${Me}/${le} blocks differ${Qe.missed?`, ${Qe.missed} GPU-side writes uncopied`:""}`;
      if (0 === Me) return ae;
      const {
        count: Re,
        offsets: ne
      } = function(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const le = Math.min(ee.length, Qe.length);
        let Me = Math.abs(ee.length - Qe.length);
        const ae = [];
        for (let Re = 0; Re < le; Re++) ee[Re] !== Qe[Re] && (Me++, ae.length < je && ae.push(Re));
        return {
          count: Me,
          offsets: ae
        }
      }(Qe.bytes, je);
      return ce([`${ae}: ${Re} bytes differ`, ...ne.map((ee => `  +${ee}: cpu ${we(Qe.bytes,ee)} | gpu ${we(je,ee)}`))].join("\n")), `${ae}: ${Re} bytes differ, first at ${ne.join(", ")} (context in the saved file)`
    }

    function We(ee) {
      if (0 === ee.vertices.length) return void pe(`decode probe (${ee.reason}): no terrain draw probed (${ee.draws.length} seen)`);
      const Qe = function(ee) {
          const Qe = new Map;
          for (const le of ee) {
            const ee = Qe.get(le.group);
            ee ? ee.push(le) : Qe.set(le.group, [le])
          }
          const je = {
            vertices: ee.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [le, Me] of Qe) {
            const ee = new Map,
              Qe = Me.map((Qe => {
                const je = oe(Qe.record, Qe.slot),
                  le = [Qe.gpu[0] - je[0], Qe.gpu[1] - je[1], Qe.gpu[2] - je[2]],
                  Me = le.map((ee => Math.round(64 * ee))).join(","),
                  ae = ee.get(Me);
                return ae ? ae.count++ : ee.set(Me, {
                  count: 1,
                  offset: le
                }), je
              }));
            let ae = [0, 0, 0],
              Re = 0;
            for (const je of ee.values()) je.count > Re && (Re = je.count, ae = je.offset);
            je.translations.set(le, ae), Me.forEach(((ee, le) => {
              var Me;
              const Re = [Qe[le][0] + ae[0], Qe[le][1] + ae[1], Qe[le][2] + ae[2]];
              if (Re.every(((Qe, je) => {
                  return le = ee.gpu[je], Me = Qe, Math.abs(le - Me) <= Math.max(.001, 1e-6 * Math.abs(Me));
                  var le, Me
                }))) return;
              je.mismatches++, je.byDirection[ne(ee.record[2])]++, je.byDiagonal[Ye(ee.record[2])]++;
              const re = Ke(ee.record);
              je.byBand[re] = (null !== (Me = je.byBand[re]) && void 0 !== Me ? Me : 0) + 1, je.first.length < ie && je.first.push({
                ...ee,
                expected: Re
              })
            }))
          }
          return je
        }(ee.vertices),
        je = Qe.byDirection.map(((ee, Qe) => ee ? `${Re[Qe]} ${ee}` : "")).filter(Boolean).join(" "),
        le = Object.entries(Qe.byBand).map((ee => {
          let [Qe, je] = ee;
          return `${Qe}: ${je}`
        })).join(" ");
      if (pe(`decode probe (${ee.reason}): ${Qe.mismatches}/${Qe.vertices} vertices differ from the CPU decode over ${ee.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Qe.mismatches ? ` by direction [${je}] diagonal [0: ${Qe.byDiagonal[0]} 1: ${Qe.byDiagonal[1]}] extent [${le}]` : "")), ee.fed.records > 0 || ee.fed.failed > 0) {
        pe(`decode probe input: ${ee.fed.differing}/${ee.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ee.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ee.fed.failed ? `; the feed failed on ${ee.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Qe of ee.fed.first) pe(`  ${Qe}`)
      }
      for (const Me of Qe.first) {
        const [ee, Qe, je] = Me.record;
        pe(`  mismatch part ${Me.group} r0 ${ee.toString(16)} r1 ${Qe.toString(16)} r2 ${je.toString(16)} slot ${Me.slot} (${Re[ne(je)]}): expected ${Me.expected.map(ye).join(",")} gpu ${Me.gpu.map(ye).join(",")}`)
      }
      ce(`decode probe translations: ${[...Qe.translations].map((ee=>{let[Qe,je]=ee;return`${Qe}: ${je.map(ye).join(",")}`})).join("; ")}`)
    }

    function Ce(ee) {
      return ee.toString(16)
    }

    function ye(ee) {
      return Number.isInteger(ee) ? String(ee) : ee.toFixed(3)
    }

    function Ie(ee) {
      return null !== fe.K.pendingCheck ? Promise.resolve() : new Promise((Qe => {
        let je = !1;
        const le = {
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
        fe.K.pendingCheck = le;
        const Me = () => {
            fe.K.pendingCheck = null;
            try {
              ! function(ee) {
                pe(`draw ranges (${ee.reason}): ${ee.terrainDraws} terrain draws in the frame, the first ${ee.draws.length} here`);
                for (const Qe of ee.draws) {
                  const ee = Qe.tN.slice(0, 8).map((ee => {
                      let [Qe, je] = ee;
                      return `${Qe}+${je}`
                    })).join(" "),
                    je = Qe.tN.length > 8 ? ` (+${Qe.tN.length-8} ranges)` : "";
                  pe(`  ${(0,fe.X)(Qe.program)} ${Qe.program.terrain} ${Qe.call} ${ee}${je} x${Qe.instances}${Qe.group>=0?` part ${Qe.group} chunk ${Qe.chunk}`:""} | ${Qe.attributes.join(" | ")}`)
                }
              }(le), We(le);
              le.draws.some((ee => "undefined" !== typeof WebGL2RenderingContext && ee.gl instanceof WebGL2RenderingContext)) || 0 === le.draws.length ? function(ee) {
                const Qe = [],
                  je = new Map;
                for (const le of ee)
                  if ("undefined" !== typeof WebGL2RenderingContext && le.gl instanceof WebGL2RenderingContext)
                    for (const ee of le.pages) je.set("buf" === ee.kind ? ee.buffer : ee.texture, {
                      page: ee,
                      gl: le.gl
                    });
                for (const [le, {
                    page: Me,
                    gl: ae
                  }] of je) {
                  const ee = fe._.get(le);
                  if (!ee) {
                    Qe.push(`${Me.kind}#${(0,fe.O)(le)}: no CPU copy (${fe.K.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === Me.kind) {
                    Qe.push(Je(`buf#${ee.id}`, ee, Be(ae, Me.buffer, 0, ee.bytes.length)));
                    continue
                  }
                  const je = qe(ae, Me.texture, ee.width, 0, ee.width * ee.height),
                    Re = 16 === ee.texelBytes ? new Uint8Array(je.buffer) : new Uint8Array(new Uint16Array(je).buffer);
                  Qe.push(Je(`tex#${ee.id} (${16===ee.texelBytes?"records":"light"})`, ee, Re))
                }
                for (const le of Qe) pe(`page readback ${le}`)
              }(le.draws) : pe("page readback: none on WebGL1 (no buffer readback)")
            } catch (ee) {
              pe(`check failed: ${String(ee)}`)
            }
            Qe()
          },
          ae = () => {
            if (le.draws.length > 0 && !je) return je = !0, void setTimeout(Me, 0);
            je || requestAnimationFrame(ae)
          };
        requestAnimationFrame(ae), setTimeout((() => {
          je || (je = !0, Me())
        }), 5e3)
      }))
    }
    var He = je(6660);
    let se = !1;
    const be = new WeakMap,
      de = new WeakMap,
      ke = new WeakMap,
      Oe = {
        gl: 0,
        lost: 0
      };
    let Xe = {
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
      xe = {
        buffer: 0,
        texture: 0
      },
      Ee = 0;

    function Ve(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ee instanceof ArrayBuffer) return new Uint8Array(ee, Qe, je || void 0);
      if (!ArrayBuffer.isView(ee)) return null;
      const le = "BYTES_PER_ELEMENT" in ee ? ee.BYTES_PER_ELEMENT : 1,
        Me = ee.byteOffset + Qe * le,
        ae = je ? je * le : ee.byteLength - Qe * le;
      return new Uint8Array(ee.buffer, Me, Math.max(0, ae))
    }

    function ue(ee, Qe) {
      const je = function(ee) {
        switch (ee) {
          case fe.n.ARRAY_BUFFER:
            return fe.n.ARRAY_BUFFER_BINDING;
          case fe.n.ELEMENT_ARRAY_BUFFER:
            return fe.n.ELEMENT_ARRAY_BUFFER_BINDING;
          case fe.n.COPY_READ_BUFFER:
            return fe.n.COPY_READ_BUFFER_BINDING;
          case fe.n.COPY_WRITE_BUFFER:
            return fe.n.COPY_WRITE_BUFFER_BINDING;
          case fe.n.UNIFORM_BUFFER:
            return fe.n.UNIFORM_BUFFER_BINDING;
          case fe.n.PIXEL_UNPACK_BUFFER:
            return fe.n.PIXEL_UNPACK_BUFFER_BINDING;
          case fe.n.TRANSFORM_FEEDBACK_BUFFER:
            return fe.n.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Qe);
      return je ? ee.getParameter(je) : null
    }

    function Ze(ee) {
      const Qe = fe._.get(ee);
      Qe && (fe.K.shadowBytes -= Qe.bytes.length, fe._.delete(ee))
    }

    function De(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        Me = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      Ze(ee), fe.K.shadowBytes + Qe > fe.G ? fe.K.uncopied++ : (fe.K.shadowBytes += Qe, fe._.set(ee, {
        id: (0, fe.O)(ee),
        bytes: new Uint8Array(Qe),
        width: je,
        height: le,
        texelBytes: Me,
        missed: 0
      }))
    }

    function eQ(ee, Qe) {
      for (const je of ["deleteBuffer", "deleteTexture"])(0, He.j)(ee, je, (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return je[0] && Ze(je[0]), (0, He.h)(ee, this, je)
      }));
      (0, He.j)(ee, "shaderSource", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return je[0] && "string" === typeof je[1] && be.set(je[0], je[1]), (0, He.h)(ee, this, je)
      })), (0, He.j)(ee, "attachShader", (ee => function() {
        for (var Qe, je = arguments.length, le = new Array(je), Me = 0; Me < je; Me++) le[Me] = arguments[Me];
        const ae = le[0],
          Re = null !== (Qe = de.get(ae)) && void 0 !== Qe ? Qe : [];
        return Re.push(le[1]), de.set(ae, Re), (0, He.h)(ee, this, le)
      })), (0, He.j)(ee, "linkProgram", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = (0, He.h)(ee, this, je);
        return fe.K.inProbe || function(ee, Qe) {
          var je, le, Me;
          "undefined" !== typeof HTMLCanvasElement && ee.canvas instanceof HTMLCanvasElement && function(ee) {
            if (RQ.has(ee)) return;
            RQ.add(ee);
            for (const Qe of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ee.addEventListener(Qe, (ee => {
              Oe.lost < He.d && (Oe.lost++, pe(`${Qe}${"statusMessage"in ee?`: ${String(ee.statusMessage)}`:""}`))
            }))
          }(ee.canvas);
          fe.K.context ??= ee;
          const ae = null !== (je = de.get(Qe)) && void 0 !== je ? je : [];
          let Re = "",
            ne = "";
          for (const oe of ae) {
            var Ye;
            const ee = null !== (Ye = be.get(oe)) && void 0 !== Ye ? Ye : "";
            /\bgl_Position\b/.test(ee) ? Re = ee : ne = ee
          }
          const re = {
            id: (0, fe.O)(Qe),
            name: null !== (le = null === (Me = fe.D.exec(Re)) || void 0 === Me ? void 0 : Me[1]) && void 0 !== le ? le : null,
            gl: ee,
            vertex: Re,
            fragment: ne,
            terrain: jQ(Re),
            checked: !1,
            firstDraw: !1
          };
          if (ke.set(Qe, re), fe.S.push([Qe, re]), null !== re.terrain) {
            const Qe = ae.map((Qe => {
              var je;
              return null !== (je = ee.getShaderInfoLog(Qe)) && void 0 !== je ? je : ""
            })).filter((ee => "" !== ee.trim()));
            Qe.length > 0 && ce(`program ${(0,fe.X)(re)} (${re.terrain}) shader logs:\n${ve(Qe.join("\n"))}`)
          }
        }(this, je[0]), Me
      })), (0, He.j)(ee, "bufferData", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = (0, He.h)(ee, this, je);
        if (!fe.K.inProbe) {
          const ee = ue(this, je[0]);
          if (ee) {
            var ae, Re, ne;
            const Qe = "number" === typeof je[1] ? null : Ve(je[1], null !== (ae = je[3]) && void 0 !== ae ? ae : 0, null !== (Re = je[4]) && void 0 !== Re ? Re : 0);
            var Ye;
            if (De(ee, "number" === typeof je[1] ? je[1] : null !== (ne = null === Qe || void 0 === Qe ? void 0 : Qe.length) && void 0 !== ne ? ne : 0), Qe) null === (Ye = fe._.get(ee)) || void 0 === Ye || Ye.bytes.set(Qe)
          }
        }
        return Me
      })), (0, He.j)(ee, "bufferSubData", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = (0, He.h)(ee, this, je);
        if (!fe.K.inProbe) {
          var ae, Re;
          const ee = ue(this, je[0]),
            Qe = ee ? fe._.get(ee) : void 0,
            le = Ve(je[2], null !== (ae = je[3]) && void 0 !== ae ? ae : 0, null !== (Re = je[4]) && void 0 !== Re ? Re : 0);
          if (Qe && le) {
            const ee = je[1];
            Qe.bytes.set(le.subarray(0, Math.max(0, Qe.bytes.length - ee)), ee), QQ("buffer", Qe, ee, le.length)
          }
        }
        return Me
      })), Qe && ((0, He.j)(ee, "copyBufferSubData", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = (0, He.h)(ee, this, je);
        if (!fe.K.inProbe) {
          const [ee, Qe, le, Me, ae] = je, Re = ue(this, ee), ne = ue(this, Qe), Ye = Re ? fe._.get(Re) : void 0, re = ne ? fe._.get(ne) : void 0;
          re && (Ye ? re.bytes.set(Ye.bytes.slice(le, le + ae), Me) : re.missed++)
        }
        return Me
      })), (0, He.j)(ee, "texStorage2D", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = (0, He.h)(ee, this, je),
          [, , ae, Re, ne] = je;
        if (!fe.K.inProbe && (ae === fe.n.RGBA32UI || ae === fe.n.RGBA16UI)) {
          const ee = this.getParameter(fe.n.TEXTURE_BINDING_2D),
            Qe = ae === fe.n.RGBA32UI ? 16 : 8;
          ee && (fe.I.set(ee, Qe), De(ee, Re * ne * Qe, Re, ne, Qe))
        }
        return Me
      })), (0, He.j)(ee, "texSubImage2D", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = (0, He.h)(ee, this, je);
        return !fe.K.inProbe && je.length >= 9 && je[0] === fe.n.TEXTURE_2D && 0 === je[1] && function(ee, Qe) {
          var je;
          const le = ee.getParameter(fe.n.TEXTURE_BINDING_2D),
            Me = le ? fe._.get(le) : void 0;
          if (!Me) return;
          const [, , ae, Re, ne, Ye] = Qe;
          let re = Ve(Qe[8], null !== (je = Qe[9]) && void 0 !== je ? je : 0);
          if (null === re && "number" === typeof Qe[8]) {
            const je = ue(ee, fe.n.PIXEL_UNPACK_BUFFER),
              le = je ? fe._.get(je) : void 0;
            re = le ? le.bytes.subarray(Qe[8]) : null
          }
          if (null === re) return void Me.missed++;
          const oe = ee.getParameter(fe.n.UNPACK_ROW_LENGTH) || ne,
            Ke = ee.getParameter(fe.n.UNPACK_SKIP_ROWS),
            ie = ee.getParameter(fe.n.UNPACK_SKIP_PIXELS),
            Ae = Me.texelBytes;
          for (let we = 0; we < Ye; we++) {
            const ee = ((Ke + we) * oe + ie) * Ae,
              Qe = ((Re + we) * Me.width + ae) * Ae;
            Me.bytes.set(re.subarray(ee, ee + ne * Ae), Qe)
          }
          QQ("texture", Me, (Re * Me.width + ae) * Ae, ne * Ye * Ae)
        }(this, je), Me
      })), (0, He.j)(ee, "copyTexSubImage2D", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = je[0] === fe.n.TEXTURE_2D ? this.getParameter(fe.n.TEXTURE_BINDING_2D) : null,
          ae = Me ? fe._.get(Me) : void 0;
        return ae && ae.missed++, (0, He.h)(ee, this, je)
      })));
      for (const je of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, He.j)(ee, je, (ee => function() {
        for (var Qe = arguments.length, le = new Array(Qe), Me = 0; Me < Qe; Me++) le[Me] = arguments[Me];
        const ae = (0, He.h)(ee, this, le);
        return fe.K.inProbe || MQ(this, je, le), ae
      }));
      (0, He.j)(ee, "getExtension", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        const Me = (0, He.h)(ee, this, je);
        return Me && "object" === typeof Me && function(ee, Qe, je) {
          const le = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Qe in le) || je.bloxdRenderDebug) return;
          je.bloxdRenderDebug = !0;
          for (const Me of le[Qe]) {
            const Qe = je[Me];
            "function" === typeof Qe && (je[Me] = function() {
              for (var le = arguments.length, ae = new Array(le), Re = 0; Re < le; Re++) ae[Re] = arguments[Re];
              const ne = (0, He.h)(Qe, je, ae);
              return fe.K.inProbe || MQ(ee, Me, ae), ne
            })
          }
        }(this, je[0], Me), Me
      }))
    }

    function QQ(ee, Qe, je, le) {
      xe[ee] += le, Ee < 32 && Qe.bytes.length >= 1 << 20 && (Ee++, ce(`upload ${ee} #${Qe.id} +${je} ${le} B`))
    }

    function jQ(ee) {
      if (!ee.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ee) || /in uvec3 _p2vs_location0\b/.test(ee) ? "inst" : "tex"
    }

    function lQ(ee, Qe, je) {
      var le;
      if (je.checked) return;
      je.checked = !0;
      const Me = ee.getProgramParameter(Qe, fe.n.LINK_STATUS),
        ae = (null !== (le = ee.getProgramInfoLog(Qe)) && void 0 !== le ? le : "").trim();
      var Re;
      null === je.terrain && Me || (pe(`program ${(0,fe.X)(je)} ${null!==(Re=je.terrain)&&void 0!==Re?Re:"other"} link ${Me?"ok":"FAILED"}${ae?`: ${ve(ae,300)}`:""}`), ae && ce(`program ${(0,fe.X)(je)} link log:\n${ve(ae)}`))
    }

    function MQ(ee, Qe, je) {
      var le;
      const Me = ee.getParameter(fe.n.CURRENT_PROGRAM),
        ae = Me ? ke.get(Me) : void 0;
      if (!Me || !ae) return;
      const Re = null !== (le = ae.terrain) && void 0 !== le ? le : "other",
        {
          tN: ne,
          instances: Ye
        } = function(ee, Qe) {
          switch (ee) {
            case "drawArrays":
              return {
                tN: [
                  [Qe[1], Qe[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                tN: [
                  [Qe[1], Qe[2]]
                ], instances: Qe[3]
              };
            case "drawElements":
              return {
                tN: [
                  [0, Qe[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                tN: [
                  [0, Qe[1]]
                ], instances: Qe[4]
              };
            case "multiDrawArraysWEBGL": {
              const ee = Qe[1],
                je = Qe[3],
                le = Qe[2],
                Me = Qe[4],
                ae = [];
              for (let Re = 0; Re < Qe[5]; Re++) ae.push([ee[le + Re], je[Me + Re]]);
              return {
                tN: ae,
                instances: 1
              }
            }
            default:
              return {
                tN: [], instances: 0
              }
          }
        }(Qe, je),
        re = "inst" === ae.terrain ? Ye : ne.reduce(((ee, Qe) => {
          let [, je] = Qe;
          return ee + je
        }), 0) / 6;
      if (Xe[Re].draws++, Xe[Re].faces += re, null === ae.terrain) return;
      if (fe.K.context = ee, !ae.firstDraw) {
        ae.firstDraw = !0, lQ(ee, Me, ae), aQ || (aQ = !0, pe(function(ee) {
          var Qe;
          const je = ee.getParameter(fe.n.DEPTH_FUNC),
            le = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let Me = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ee && ee.getParameter(fe.n.DRAW_FRAMEBUFFER_BINDING)) {
            const Qe = ee;
            Me = Qe.getFramebufferAttachmentParameter(fe.n.DRAW_FRAMEBUFFER, fe.n.DEPTH_ATTACHMENT, fe.n.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Qe.getFramebufferAttachmentParameter(fe.n.DRAW_FRAMEBUFFER,fe.n.DEPTH_ATTACHMENT,fe.n.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Qe.getFramebufferAttachmentParameter(fe.n.DRAW_FRAMEBUFFER,fe.n.DEPTH_ATTACHMENT,fe.n.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const ae = ee.getParameter(fe.n.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Qe=le[je])&&void 0!==Qe?Qe:`0x${je.toString(16)}`} clear ${ae}${516===je||518===je?" (reverse-Z)":""}, samples ${String(ee.getParameter(fe.n.SAMPLES))}, ${Me}`
        }(ee)));
        const je = ee.getError();
        je !== fe.n.NO_ERROR && Oe.gl < He.d && (Oe.gl++, pe(`GL error 0x${je.toString(16)} after program ${(0,fe.X)(ae)}'s first terrain draw (${Qe})`))
      }
      const oe = fe.K.pendingCheck;
      null !== oe && (oe.terrainDraws++, oe.draws.length < He.g && Se(ee, Me, ae, Qe, ne, Ye))
    }
    let aQ = !1;
    const RQ = new WeakSet;
    var nQ = je(6138),
      YQ = je(6689);
    const rQ = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let oQ = !1;
    const KQ = new WeakSet,
      iQ = new WeakMap,
      AQ = new WeakMap,
      wQ = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let fQ = 0,
      NQ = !1,
      PQ = null,
      mQ = {
        draws: 0,
        faces: 0
      };

    function pQ(ee) {
      const Qe = globalThis[ee];
      return null === Qe || void 0 === Qe ? void 0 : Qe.prototype
    }

    function cQ(ee) {
      return ee && "function" === typeof ee[Symbol.iterator] ? [...ee].sort().join(" ") : ""
    }

    function vQ(ee, Qe) {
      const je = null !== ee && void 0 !== ee ? ee : {},
        le = null !== Qe && void 0 !== Qe ? Qe : Object.keys(Object.getPrototypeOf(je)).concat(Object.keys(je));
      return [...new Set(le)].filter((ee => "number" === typeof je[ee])).map((ee => `${ee} ${String(je[ee])}`)).join(", ")
    }

    function SQ(ee, Qe) {
      var je;
      const le = null !== (je = Qe.vertex) && void 0 !== je ? je : {};
      if (le.module && KQ.has(le.module)) {
        var Me;
        const je = String(null !== (Me = le.entryPoint) && void 0 !== Me ? Me : "");
        if (je.startsWith("vs_packed") && iQ.set(ee, je), !NQ) {
          var ae, Re, ne, Ye, re;
          NQ = !0;
          const ee = null !== (ae = Qe.depthStencil) && void 0 !== ae ? ae : {},
            le = null !== (Re = Qe.multisample) && void 0 !== Re ? Re : {},
            Me = String(null !== (ne = ee.depthCompare) && void 0 !== ne ? ne : "");
          pe(`WebGPU terrain pipeline ${je}: depth ${String(null!==(Ye=ee.format)&&void 0!==Ye?Ye:"none")} ${Me}${Me.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(re=le.count)&&void 0!==re?re:1)}`)
        }
      }
    }

    function hQ(ee) {
      (0, He.j)(ee, "setPipeline", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return AQ.set(this, je[0]), (0, He.h)(ee, this, je)
      }));
      for (const Qe of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, He.j)(ee, Qe, (ee => function() {
        const je = AQ.get(this),
          le = je ? iQ.get(je) : void 0;
        for (var Me = arguments.length, ae = new Array(Me), Re = 0; Re < Me; Re++) ae[Re] = arguments[Re];
        return void 0 !== le && GQ(Qe, le, ae), (0, He.h)(ee, this, ae)
      }))
    }

    function GQ(ee, Qe, je) {
      var le;
      (mQ.draws++, "draw" === ee || "drawIndexed" === ee) && (mQ.faces += je[0] * (null !== (le = je[1]) && void 0 !== le ? le : 1) / 6);
      if (null !== PQ && PQ.length < He.g) {
        const le = ("draw" === ee ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ee ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Qe, le) => {
          const Me = ee.endsWith("Indirect") ? je[1] : je[le];
          return `${Qe} ${String(null!==Me&&void 0!==Me?Me:"instances"===Qe?1:0)}`
        }));
        PQ.push(`  ${Qe} ${ee} ${le.join(" ")}`)
      }
    }

    function FQ() {
      if (oQ || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      oQ = !0, (0, He.j)(pQ("GPU"), "requestAdapter", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return (0, He.h)(ee, this, je).then((ee => {
          var Qe;
          ee ? function(ee) {
            var Qe;
            const je = null !== (Qe = ee.info) && void 0 !== Qe ? Qe : {};
            pe(`WebGPU adapter ${["vendor","architecture","device","description"].map((ee=>{var Qe;return`${ee} "${String(null!==(Qe=je[ee])&&void 0!==Qe?Qe:"")}"`})).join(" ")}${ee.isFallbackAdapter?" (fallback)":""}`), pe(`WebGPU adapter features ${cQ(ee.features)}`), pe(`WebGPU adapter limits ${vQ(ee.limits,rQ)}`), ce(`WebGPU adapter all limits ${vQ(ee.limits,null)}`)
          }(ee) : pe(`WebGPU requestAdapter(${JSON.stringify(null!==(Qe=je[0])&&void 0!==Qe?Qe:{})}) gave none`);
          return ee
        }))
      })), (0, He.j)(pQ("GPUAdapter"), "requestDevice", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return (0, He.h)(ee, this, je).then((ee => (function(ee) {
          pe(`WebGPU device features ${cQ(ee.features)}`), pe(`WebGPU device limits ${vQ(ee.limits,rQ)}`), ee.addEventListener("uncapturederror", (ee => {
            if (wQ.uncaptured < He.d) {
              var Qe, je, le;
              wQ.uncaptured++;
              const Me = ee.error;
              pe(`WebGPU uncaptured ${null!==(Qe=null===Me||void 0===Me||null===(je=Me.constructor)||void 0===je?void 0:je.name)&&void 0!==Qe?Qe:"error"}: ${ve(String(null!==(le=null===Me||void 0===Me?void 0:Me.message)&&void 0!==le?le:""),600)}`)
            }
          }));
          const Qe = ee.lost;
          null === Qe || void 0 === Qe || Qe.then((ee => {
            var Qe;
            pe(`WebGPU device lost (${String(ee.reason)}): ${ve(String(null!==(Qe=ee.message)&&void 0!==Qe?Qe:""),600)}`)
          }))
        }(ee), ee)), (ee => {
          throw pe(`WebGPU requestDevice failed: ${String(ee)}`), ee
        }))
      }));
      const ee = pQ("GPUDevice");
      (0, He.j)(ee, "createShaderModule", (ee => function() {
        for (var Qe, je, le = arguments.length, Me = new Array(le), ae = 0; ae < le; ae++) Me[ae] = arguments[ae];
        const Re = (0, He.h)(ee, this, Me);
        return function(ee, Qe) {
          const je = Qe.includes("decodeQuad");
          je && KQ.add(ee);
          const le = ee.getCompilationInfo;
          null === le || void 0 === le || le.call(ee).then((ee => {
            if (0 === ee.messages.length && !je) return;
            const Qe = {};
            for (const je of ee.messages) {
              var le;
              Qe[String(je.type)] = (null !== (le = Qe[String(je.type)]) && void 0 !== le ? le : 0) + 1
            }
            const Me = ee.messages.map((ee => `${String(ee.type)} ${String(ee.lineNum)}:${String(ee.linePos)} ${String(ee.message)}`)).join("\n");
            wQ.compile < He.d && (wQ.compile++, pe(`WebGPU ${je?"terrain ":""}shader module compiled: ${JSON.stringify(Qe)}${Me?` first: ${ve(Me.split("\n")[0],300)}`:""}`)), Me && ce(`WebGPU shader module messages:\n${ve(Me)}`)
          }))
        }(Re, String(null !== (Qe = (null !== (je = Me[0]) && void 0 !== je ? je : {}).code) && void 0 !== Qe ? Qe : "")), Re
      })), (0, He.j)(ee, "createRenderPipeline", (ee => function() {
        for (var Qe, je = arguments.length, le = new Array(je), Me = 0; Me < je; Me++) le[Me] = arguments[Me];
        const ae = (0, He.h)(ee, this, le);
        return SQ(ae, null !== (Qe = le[0]) && void 0 !== Qe ? Qe : {}), ae
      })), (0, He.j)(ee, "createRenderPipelineAsync", (ee => function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return (0, He.h)(ee, this, je).then((ee => {
          var Qe;
          return SQ(ee, null !== (Qe = je[0]) && void 0 !== Qe ? Qe : {}), ee
        }), (ee => {
          var Qe;
          throw function(ee, Qe) {
            var je, le, Me;
            if (wQ.rejected >= He.d) return;
            wQ.rejected++;
            const {
              reason: ae,
              message: Re
            } = null !== Qe && void 0 !== Qe ? Qe : {}, ne = String(null !== (je = (null !== (le = ee.vertex) && void 0 !== le ? le : {}).entryPoint) && void 0 !== je ? je : "");
            pe(`WebGPU pipeline "${String(null!==(Me=ee.label)&&void 0!==Me?Me:"")}" ${ne} rejected (${String(null!==ae&&void 0!==ae?ae:"no reason")}): ${ve(String(null!==Re&&void 0!==Re?Re:Qe),600)}`)
          }(null !== (Qe = je[0]) && void 0 !== Qe ? Qe : {}, ee), ee
        }))
      })), (0, He.j)(pQ("GPUCanvasContext"), "configure", (ee => function() {
        for (var Qe, je = arguments.length, le = new Array(je), Me = 0; Me < je; Me++) le[Me] = arguments[Me];
        const ae = null !== (Qe = le[0]) && void 0 !== Qe ? Qe : {};
        var Re, ne;
        fQ++ < 3 && pe(`WebGPU canvas ${String(ae.format)} ${String(null!==(Re=ae.colorSpace)&&void 0!==Re?Re:"srgb")} alpha ${String(null!==(ne=ae.alphaMode)&&void 0!==ne?ne:"opaque")}`);
        return (0, He.h)(ee, this, le)
      })), hQ(pQ("GPURenderPassEncoder")), hQ(pQ("GPURenderBundleEncoder"))
    }
    const gQ = 1e4,
      tQ = 6e4,
      BQ = 5e3,
      zQ = 3e3,
      LQ = 100;
    let TQ = null,
      UQ = !1,
      qQ = {
        ...nQ.c
      },
      JQ = !1,
      WQ = null,
      CQ = 0,
      yQ = () => {};
    const IQ = new Promise((ee => {
      yQ = ee
    }));

    function HQ() {
      var ee;
      UQ || (UQ = !0, qQ = Object.assign(window.bloxdRenderDebug ??= {
        ...nQ.c
      }, {
        faceCull: "0" === (0, ae.r)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ee = (0, ae.r)("adrenoProbe")) && void 0 !== ee ? ee : ""
      }), pe("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), se || "undefined" === typeof window || (se = !0, "undefined" !== typeof WebGL2RenderingContext && eQ(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && eQ(WebGLRenderingContext.prototype, !1)), FQ(), (0, ae.e)("renderProbe", (() => {
        XQ("console")
      })), kQ(), setInterval(EQ, BQ))
    }

    function sQ(ee) {
      var Qe, je;
      HQ(), TQ = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.backend) && void 0 !== Qe ? Qe : null;
      const le = `, renderer param ${null!==(je=(0,ae.r)("renderer"))&&void 0!==je?je:"none"}, faceCull ${"0"===qQ.faceCull?"off (whole parts)":"on"}, adrenoProbe ${qQ.adrenoProbe||"none"}`;
      pe(`${(0,YQ.b)(ee)}${null===ee?"":le}`)
    }

    function bQ() {
      const ee = performance.now(),
        Qe = dQ(IQ, gQ, tQ).then((Qe => XQ(`${Math.round((performance.now()-ee)/1e3)} s after playable${Qe?"":", no terrain drawn yet"}`)));
      (0, Me.e)(pe, (async () => {
        await Qe, await WQ
      }))
    }
    async function dQ(ee, Qe, je) {
      const Me = (0, le.e)(je).then((() => !1));
      return await (0, le.e)(Qe), Promise.race([ee.then((() => !0)), Me])
    }

    function kQ() {
      requestAnimationFrame((() => {
        CQ++, kQ()
      }))
    }

    function OQ() {
      var ee, Qe, je;
      if (JQ) return;
      (JQ = !0, pe(`renderer caps ${null!==(ee=qQ.caps)&&void 0!==ee?ee:"(not noted)"}; terrain fetch ${null!==(Qe=qQ.fetch)&&void 0!==Qe?Qe:"(not noted)"}`), qQ.adrenoProbe) && pe(`adrenoProbe ${qQ.adrenoProbe} asked; in force (storage fetch only): ${null!==(je=qQ.probe)&&void 0!==je?je:"(not noted)"}`);
      const le = fe.K.context;
      if (le) {
        for (const ee of function(ee) {
            var Qe;
            const je = [],
              le = ee.getExtension("WEBGL_debug_renderer_info"),
              Me = le ? ee.getParameter(le.UNMASKED_VENDOR_WEBGL) : "(masked)",
              ae = le ? ee.getParameter(le.UNMASKED_RENDERER_WEBGL) : "(masked)";
            je.push(`GL ${String(ee.getParameter(ee.VERSION))} | ${String(ee.getParameter(ee.SHADING_LANGUAGE_VERSION))} | ${String(ee.getParameter(ee.VENDOR))} / ${String(ee.getParameter(ee.RENDERER))}`), je.push(`GL unmasked ${Me} / ${ae}`);
            const Re = [
              ["MAX_TEXTURE_SIZE", ee.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ee.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ee.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ee.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ee.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ee.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ee.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ee && Re.push(["MAX_UNIFORM_BLOCK_SIZE", ee.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ee.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ee.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ee.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), je.push(`GL limits ${Re.map((Qe=>{let[je,le]=Qe;return`${je} ${String(ee.getParameter(le))}`})).join(", ")}`);
            const ne = (Qe, je) => {
              const le = ee.getShaderPrecisionFormat(Qe, ee.HIGH_FLOAT),
                Me = ee.getShaderPrecisionFormat(Qe, ee.HIGH_INT);
              return `${je} highp float ${le?`${le.rangeMin}/${le.rangeMax}/${le.precision}`:"?"} int ${Me?`${Me.rangeMin}/${Me.rangeMax}/${Me.precision}`:"?"}`
            };
            je.push(`GL precision ${ne(ee.VERTEX_SHADER,"VS")}, ${ne(ee.FRAGMENT_SHADER,"FS")}`);
            const Ye = ee.getContextAttributes();
            return je.push(`GL context ${JSON.stringify(Ye)} drawingBuffer ${ee.drawingBufferWidth}x${ee.drawingBufferHeight}${"drawingBufferFormat"in ee?` format 0x${Number(ee.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ee?` ${String(ee.drawingBufferColorSpace)}`:""}`), je.push(`GL extensions ${(null!==(Qe=ee.getSupportedExtensions())&&void 0!==Qe?Qe:[]).join(" ")}`), je
          }(le)) pe(ee);
        ! function() {
          if (!fe.K.context) return;
          let ee = 0,
            Qe = 0;
          for (const [je, le] of fe.S) !le.gl.isContextLost() && le.gl.isProgram(je) && (Qe++, lQ(le.gl, je, le), null !== le.terrain && ee++);
          pe(`programs: ${Qe} live of ${fe.S.length} linked, ${ee} packed terrain; CPU page copies ${Math.round(fe.K.shadowBytes/1048576)} MiB (${fe.K.uncopied} over budget)`)
        }()
      }
    }

    function XQ(ee) {
      return WQ ??= async function(ee) {
        OQ(), "webgpu" === TQ ? (xQ(), "1" === qQ.slotCheck && pe("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), qQ.slotCheck = "1", await
          function(ee) {
            if (null !== PQ) return Promise.resolve();
            const Qe = [];
            return PQ = Qe, new Promise((je => {
              setTimeout((() => {
                PQ = null, pe(`WebGPU draw ranges (${ee}): ${Qe.length} terrain draws recorded in a second (first ${He.g}; bundles replay without new ones)`);
                for (const ee of Qe) pe(ee);
                je()
              }), 1e3)
            }))
          }(ee), await async function() {
            if (await (0, nQ.h)(qQ, "slotCheck", ["1"], zQ, LQ), "1" === qQ.slotCheck) return void pe(`slot check: no answer in ${zQ} ms (only the storage fetch has one; a later answer logs on its own)`);
            xQ()
          }()) : await Ie(ee);
        pe(`check (${ee}) done: bloxdDebug.save() downloads it all`)
      }(ee).catch((Qe => {
        pe(`check (${ee}) failed: ${String(Qe)}`)
      })).finally((() => {
        WQ = null
      })), WQ
    }

    function xQ() {
      void 0 !== qQ.slotCheck && "1" !== qQ.slotCheck && (pe(qQ.slotCheck), delete qQ.slotCheck)
    }

    function EQ() {
      const ee = ee => CQ ? (ee / CQ).toFixed(1) : "0",
        Qe = function() {
          const ee = mQ;
          return mQ = {
            draws: 0,
            faces: 0
          }, ee
        }(),
        je = function() {
          const ee = Xe;
          return Xe = {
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
        le = function() {
          const ee = xe;
          return xe = {
            buffer: 0,
            texture: 0
          }, ee
        }();
      xQ(), ("webgpu" === TQ ? Qe.draws : je.inst.draws + je.tex.draws) > 0 && yQ();
      const Me = "webgpu" === TQ ? [`terrain ${ee(Qe.draws)} draws ${ee(Qe.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ee => je[ee].draws > 0)).map((Qe => `${Qe} ${ee(je[Qe].draws)} draws ${ee(je[Qe].faces)} faces a frame`));
      pe(`${CQ} frames: ${Me.join(", ")||"no draws"}; uploaded ${Math.round(le.buffer/1024)} KiB to buffers, ${Math.round(le.texture/1024)} KiB to data textures`), CQ = 0
    }
  },
  6652: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Me,
      B: () => Ae,
      D: () => Ne,
      E: () => Re,
      G: () => we,
      I: () => ce,
      K: () => ve,
      O: () => Ge,
      S: () => me,
      V: () => ae,
      X: () => Pe,
      _: () => pe,
      c: () => Ye,
      f: () => re,
      j: () => oe,
      n: () => le,
      p: () => fe,
      s: () => ne,
      w: () => Ke,
      y: () => ie
    });
    const le = {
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
      Me = "_vs2fs_location0";

    function ae(ee) {
      return ee.replace(`\nvec3 ${Me} = vec3(0);\n`, `\nout vec3 ${Me};\n`)
    }
    const Re = 0,
      ne = 4,
      Ye = 6,
      re = [0, 1, 2, 0, 2, 3],
      oe = 2048,
      Ke = 4,
      ie = 256,
      Ae = 64,
      we = 268435456,
      fe = 65536,
      Ne = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Pe(ee) {
      return null === ee.name ? `#${ee.id}` : `#${ee.id} ${ee.name}`
    }
    const me = [],
      pe = new WeakMap,
      ce = new WeakMap,
      ve = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Se = 1;
    const he = new WeakMap;

    function Ge(ee) {
      if (null === ee) return 0;
      let Qe = he.get(ee);
      return void 0 === Qe && (Qe = Se++, he.set(ee, Qe)), Qe
    }
  },
  6660: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      g: () => ae,
      h: () => Re,
      j: () => ne
    });
    var le = je(6669);
    const Me = 20,
      ae = 24,
      Re = Reflect.apply;

    function ne(ee, Qe, je) {
      if (!ee) return;
      const Me = ee[Qe];
      if ("function" === typeof Me) {
        const ae = je(Me);
        ee[Qe] = ae, (0, le.t)(ae, Me)
      }
    }
  },
  6689: (ee, Qe, je) => {
    function le(ee) {
      if (null === ee) return "backend: none picked (no renderer build)";
      const Qe = ee.adapter ? `${ee.adapter.vendor}/${ee.adapter.architecture}` : "none";
      return `backend ${ee.backend}: reason ${ee.reason}, source ${ee.source}, adapter ${Qe}`
    }
    je.d(Qe, {
      b: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);