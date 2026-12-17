export const id = 69;
export const ids = [69];
export const modules = {
  7545: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO
    });
    var TO = MO(13),
      SO = MO(18),
      HO = MO(1609),
      IO = MO(1687);
    const uO = 3e4,
      kO = 1e3;

    function aO() {
      return "visible" === document.visibilityState && "inGame" === TO.e.get("gameState") && (0, HO.t)()
    }

    function QO(OO, DO) {
      (0, IO.m)() || function(OO, DO, MO) {
        let TO = 0;
        const SO = setInterval((() => {
          DO() && (TO += kO, TO >= OO && (clearInterval(SO), MO()))
        }), kO)
      }(uO, aO, (() => {
        DO().then((() => {
          OO(`saved for the player after ${uO/1e3} s of play`), (0, IO.y)(), SO.k.kL("chat", {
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
  7542: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      installRenderDebug: () => rD,
      renderDebugPlayable: () => JD,
      startRenderDebug: () => cD,
      waitForDraw: () => BD
    });
    var TO = MO(2476),
      SO = MO(7545),
      HO = MO(1687);
    const IO = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function uO(OO) {
      return 7 & OO
    }

    function kO(OO) {
      return OO >>> 11 & 1
    }

    function aO(OO) {
      return [1 + (OO >>> 18 & 63), 1 + (OO >>> 24 & 63)]
    }

    function QO(OO, DO) {
      const [MO, , TO] = OO, SO = uO(TO), HO = function(OO, DO, MO) {
        return DO + (1 === (22 >>> OO & 1) ? 4 - MO : MO) & 3
      }(SO, kO(TO), DO), IO = SO >>> 1, [QO, LO] = aO(MO), gO = 1 === HO || 2 === HO ? QO : 0, zO = HO >= 2 ? LO : 0, EO = [63 & MO, MO >>> 6 & 63, MO >>> 12 & 63];
      return EO[2 === IO ? 0 : 2] += gO, EO[1 === IO ? 0 : 1] += zO, EO[1] += function(OO, DO, MO) {
        if (OO >>> 21 & 1) return 0;
        const TO = DO >>> 1 !== 1;
        return (TO ? MO >= 2 : 2 === DO) ? -(OO >>> 12 & 15) / 16 : TO ? (OO >>> 24 & 15) / 16 : 0
      }(TO, SO, HO), EO
    }

    function LO(OO) {
      const DO = Math.max(...aO(OO[0]));
      return 1 === DO ? "1" : DO <= 4 ? "2-4" : DO <= 16 ? "5-16" : "17-64"
    }
    const gO = 16;

    function zO(OO) {
      let DO = 2166136261;
      for (let MO = 0; MO < OO.length; MO++) DO = Math.imul(DO ^ OO[MO], 16777619);
      return DO >>> 0
    }

    function EO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const TO = Math.max(0, DO - MO),
        SO = Math.min(OO.length, DO + MO),
        HO = [];
      for (let IO = TO; IO < SO; IO++) {
        const MO = OO[IO].toString(16).padStart(2, "0");
        HO.push(IO === DO ? `[${MO}]` : MO)
      }
      return HO.join(" ")
    }
    var PO = MO(7553);
    class xO {
      constructor(OO, DO) {
        this.print = OO, this.now = DO, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.LL = [], this.dropped = 0
      }
      line(OO) {
        const DO = this.now();
        if (DO - this.second >= 1e3 && (this.second = DO, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(OO);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${OO} (the last line here: the rest go to bloxdDebug.save())` : OO)
      }
      keep(OO) {
        this.sections++, this.store(OO)
      }
      store(OO) {
        this.LL.push(`${new Date(Date.now()).toISOString()} ${OO}`), this.LL.length > 2e4 && (this.LL.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.LL].join("\n")
      }
    }
    let XO = null;

    function pO() {
      if (null === XO) {
        const OO = new xO((OO => {
          (0, HO.f)("render", OO)
        }), (() => performance.now()));
        (0, HO.e)("render", (() => OO.dump())), XO = OO
      }
      return XO
    }

    function wO(OO) {
      pO().line(OO)
    }

    function CO(OO) {
      pO().keep(OO)
    }

    function ZO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return OO.length <= DO ? OO : `${OO.slice(0,DO)}... (${OO.length-DO} more characters)`
    }

    function KO(OO, DO, MO, TO, SO, HO) {
      const IO = PO.M.pendingCheck;
      if (null === IO) return;
      const uO = "undefined" !== typeof WebGL2RenderingContext && OO instanceof WebGL2RenderingContext,
        kO = {
          gl: OO,
          program: MO,
          call: TO,
          nL: SO,
          instances: HO,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (IO.draws.push(kO), uO) try {
        const TO = function(OO) {
          const DO = [],
            MO = new Map,
            TO = Math.min(16, OO.getParameter(PO.h.MAX_VERTEX_ATTRIBS));
          for (let SO = 0; SO < TO; SO++) {
            if (!OO.getVertexAttrib(SO, PO.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const TO = OO.getVertexAttrib(SO, PO.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              HO = OO.getVertexAttribOffset(SO, PO.h.VERTEX_ATTRIB_ARRAY_POINTER),
              IO = OO.getVertexAttrib(SO, PO.h.VERTEX_ATTRIB_ARRAY_STRIDE),
              uO = OO.getVertexAttrib(SO, PO.h.VERTEX_ATTRIB_ARRAY_SIZE),
              kO = OO.getVertexAttrib(SO, PO.h.VERTEX_ATTRIB_ARRAY_TYPE),
              aO = "VERTEX_ATTRIB_ARRAY_INTEGER" in OO && OO.getVertexAttrib(SO, PO.h.VERTEX_ATTRIB_ARRAY_INTEGER),
              QO = "VERTEX_ATTRIB_ARRAY_DIVISOR" in OO ? OO.getVertexAttrib(SO, PO.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            MO.set(SO, {
              buffer: TO,
              offset: HO,
              stride: IO
            }), DO.push(`@${SO} buf#${(0,PO.P)(TO)} +${HO} stride ${IO} ${uO}x0x${kO.toString(16)}${aO?" int":""} div ${QO}`)
          }
          return {
            lines: DO,
            byLocation: MO
          }
        }(OO);
        if (kO.attributes = TO.lines, "inst" === MO.terrain) {
          const {
            group: SO,
            chunk: uO
          } = function(OO, DO, MO) {
            const TO = DO.get(PO.d),
              SO = OO.getVertexAttrib(PO.d, PO.h.CURRENT_VERTEX_ATTRIB),
              HO = TO ? `+${TO.offset}` : SO ? Array.from(SO).slice(0, 3).join(",") : "?";
            let IO = MO.groups.get(HO);
            return void 0 === IO && (IO = MO.groups.size, MO.groups.set(HO, IO)), {
              group: IO,
              chunk: HO
            }
          }(OO, TO.byLocation, IO);
          kO.group = SO, kO.chunk = uO;
          for (const OO of [PO.E, PO.l]) {
            var aO;
            const DO = null === (aO = TO.byLocation.get(OO)) || void 0 === aO ? void 0 : aO.buffer;
            DO && kO.pages.push({
              kind: "buf",
              buffer: DO
            })
          }! function(OO, DO, MO, TO, SO, HO, IO) {
            const uO = TO.get(PO.E),
              kO = IO.parts.get(HO);
            if (void 0 === kO && IO.parts.size >= PO.p) return;
            const aO = Math.min(SO, PO.w, PO.r - (null !== kO && void 0 !== kO ? kO : 0));
            if (null === uO || void 0 === uO || !uO.buffer || aO <= 0) return;
            const QO = UO(OO, DO, MO);
            if (!QO) return;
            const LO = uO.stride || 12,
              gO = eO(OO, uO.buffer, uO.offset, (aO - 1) * LO + 12),
              zO = new DataView(gO.buffer),
              EO = function(OO, DO) {
                const MO = function(OO) {
                    const DO = YO.get(OO);
                    if (void 0 !== DO && (null === DO || OO.isProgram(DO))) return DO;
                    PO.M.inProbe = !0;
                    let MO = null;
                    try {
                      MO = sO(OO, yO, iO, "fed", "the record feed")
                    } finally {
                      PO.M.inProbe = !1
                    }
                    return YO.set(OO, MO), MO
                  }(OO),
                  TO = MO ? jO(OO, MO, DO, (() => {
                    OO.drawArraysInstanced(PO.h.POINTS, 0, 1, DO)
                  }), "decode probe input (the record feed)") : null;
                return TO ? new Uint32Array(TO.buffer) : null
              }(OO, aO);
            EO || IO.fed.failed++;
            const xO = jO(OO, QO, 4 * aO, (() => {
              OO.drawArraysInstanced(PO.h.POINTS, 0, 4, aO)
            }));
            if (!xO) return;
            IO.parts.set(HO, (null !== kO && void 0 !== kO ? kO : 0) + aO);
            for (let PO = 0; PO < aO; PO++) {
              const OO = PO * LO,
                DO = [zO.getUint32(OO, !0), zO.getUint32(OO + 4, !0), zO.getUint32(OO + 8, !0)],
                MO = EO ? [EO[3 * PO], EO[3 * PO + 1], EO[3 * PO + 2]] : DO;
              EO && (IO.fed.records++, MO.some(((OO, MO) => OO !== DO[MO])) && (IO.fed.differing++, IO.fed.first.length < 8 && IO.fed.first.push(`part ${HO} instance ${PO}: fed ${MO.map(dO).join(" ")} buffer ${DO.map(dO).join(" ")}`)));
              for (let TO = 0; TO < 4; TO++) {
                const OO = 3 * (4 * PO + TO);
                IO.vertices.push({
                  record: MO,
                  slot: TO,
                  group: HO,
                  gpu: [xO[OO], xO[OO + 1], xO[OO + 2]]
                })
              }
            }
          }(OO, DO, MO, TO.byLocation, HO, SO, IO)
        } else {
          const TO = WO(OO, DO, 16),
            HO = WO(OO, DO, 8);
          for (const OO of [TO, HO]) OO && kO.pages.push({
            kind: "tex",
            texture: OO
          });
          TO && function(OO, DO, MO, TO, SO, HO) {
            if (HO.parts.size >= PO.p) return;
            const IO = UO(OO, DO, MO);
            if (!IO) return;
            let uO = 6 * PO.r;
            const kO = [];
            for (const [zO, EO] of SO) {
              const OO = Math.min(EO, uO, Math.max(6, 6 * Math.floor(PO.r / SO.length)));
              OO > 0 && (kO.push([zO, OO]), uO -= OO)
            }
            const aO = kO.reduce(((OO, DO) => {
                let [, MO] = DO;
                return OO + MO
              }), 0),
              QO = jO(OO, IO, aO, (() => {
                for (const [DO, MO] of kO) OO.drawArrays(PO.h.POINTS, DO, MO)
              }));
            if (!QO) return;
            let LO = 0;
            for (const [zO, EO] of kO) {
              const DO = Math.floor(zO / 6),
                MO = Math.floor((zO + EO - 1) / 6) - DO + 1,
                SO = fO(OO, TO, PO.f, DO, MO);
              for (let OO = zO; OO < zO + EO; OO++, LO++) {
                var gO;
                const MO = 4 * (Math.floor(OO / 6) - DO),
                  TO = [SO[MO], SO[MO + 1], SO[MO + 2]];
                HO.parts.set(SO[MO + 3], (null !== (gO = HO.parts.get(SO[MO + 3])) && void 0 !== gO ? gO : 0) + (OO % 6 === 0 ? 1 : 0)), HO.vertices.push({
                  record: TO,
                  slot: PO.e[OO % 6],
                  group: SO[MO + 3],
                  gpu: [QO[3 * LO], QO[3 * LO + 1], QO[3 * LO + 2]]
                })
              }
            }
          }(OO, DO, MO, TO, SO, IO)
        }
      } catch (QO) {
        wO(`decode probe failed on program ${(0,PO.X)(MO)}: ${String(QO)}`)
      }
    }

    function UO(OO, DO, MO) {
      if (void 0 !== MO.probe) return MO.probe && AO(OO, DO, MO.probe), MO.probe;
      MO.probe = null, PO.M.inProbe = !0;
      try {
        MO.probe = function(OO, DO) {
          return sO(OO, (0, PO.V)(DO.vertex), DO.fragment, PO.s, `program ${(0,PO.X)(DO)}'s twin`)
        }(OO, MO)
      } finally {
        PO.M.inProbe = !1
      }
      return MO.probe && AO(OO, DO, MO.probe), MO.probe
    }

    function sO(OO, DO, MO, TO, SO) {
      const HO = [OO.createShader(PO.h.VERTEX_SHADER), OO.createShader(PO.h.FRAGMENT_SHADER)],
        IO = OO.createProgram();
      if (!IO || !HO[0] || !HO[1]) return null;
      OO.shaderSource(HO[0], DO), OO.shaderSource(HO[1], MO);
      for (const kO of HO) OO.compileShader(kO), OO.attachShader(IO, kO);
      OO.transformFeedbackVaryings(IO, [TO], PO.h.INTERLEAVED_ATTRIBS), OO.linkProgram(IO);
      for (const kO of HO) OO.deleteShader(kO);
      var uO;
      return OO.getProgramParameter(IO, PO.h.LINK_STATUS) ? IO : (wO(`decode probe: ${SO} failed to link: ${ZO(null!==(uO=OO.getProgramInfoLog(IO))&&void 0!==uO?uO:"",300)}`), OO.deleteProgram(IO), null)
    }

    function AO(OO, DO, MO) {
      const TO = OO.getProgramParameter(DO, PO.h.ACTIVE_UNIFORM_BLOCKS);
      for (let uO = 0; uO < TO; uO++) {
        const TO = OO.getActiveUniformBlockName(DO, uO),
          SO = null === TO ? PO.h.INVALID_INDEX : OO.getUniformBlockIndex(MO, TO);
        SO !== PO.h.INVALID_INDEX && OO.uniformBlockBinding(MO, SO, OO.getActiveUniformBlockParameter(DO, uO, PO.h.UNIFORM_BLOCK_BINDING))
      }
      const SO = OO.getParameter(PO.h.CURRENT_PROGRAM);
      OO.useProgram(MO);
      const HO = OO.getProgramParameter(DO, PO.h.ACTIVE_UNIFORMS),
        IO = OO.getActiveUniforms(DO, [...Array(HO).keys()], PO.h.UNIFORM_BLOCK_INDEX);
      for (let uO = 0; uO < HO; uO++) {
        const TO = OO.getActiveUniform(DO, uO);
        if (!TO || -1 !== IO[uO]) continue;
        const SO = TO.name.replace(/\[0\]$/, "");
        for (let HO = 0; HO < TO.size; HO++) {
          const IO = TO.size > 1 ? `${SO}[${HO}]` : TO.name,
            uO = OO.getUniformLocation(DO, IO),
            kO = OO.getUniformLocation(MO, IO);
          uO && kO && RO(OO, kO, TO.type, OO.getUniform(DO, uO))
        }
      }
      OO.useProgram(SO)
    }

    function RO(OO, DO, MO, TO) {
      const SO = ArrayBuffer.isView(TO) ? Array.from(TO) : [Number(TO)];
      switch (MO) {
        case PO.h.FLOAT:
          return void OO.uniform1f(DO, SO[0]);
        case PO.h.FLOAT_VEC2:
          return void OO.uniform2fv(DO, SO);
        case PO.h.FLOAT_VEC3:
          return void OO.uniform3fv(DO, SO);
        case PO.h.FLOAT_VEC4:
          return void OO.uniform4fv(DO, SO);
        case PO.h.FLOAT_MAT3:
          return void OO.uniformMatrix3fv(DO, !1, SO);
        case PO.h.FLOAT_MAT4:
          return void OO.uniformMatrix4fv(DO, !1, SO);
        case PO.h.UNSIGNED_INT:
          return void OO.uniform1ui(DO, SO[0]);
        case PO.h.UNSIGNED_INT_VEC2:
          return void OO.uniform2uiv(DO, SO);
        case PO.h.UNSIGNED_INT_VEC3:
          return void OO.uniform3uiv(DO, SO);
        case PO.h.UNSIGNED_INT_VEC4:
          return void OO.uniform4uiv(DO, SO);
        case PO.h.INT_VEC2:
          return void OO.uniform2iv(DO, SO);
        case PO.h.INT_VEC3:
          return void OO.uniform3iv(DO, SO);
        case PO.h.INT_VEC4:
          return void OO.uniform4iv(DO, SO);
        default:
          OO.uniform1i(DO, SO[0])
      }
    }

    function jO(OO, DO, MO, TO) {
      let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const HO = OO.getParameter(PO.h.CURRENT_PROGRAM),
        IO = OO.getParameter(PO.h.TRANSFORM_FEEDBACK_BINDING),
        uO = OO.getParameter(PO.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        kO = OO.getParameter(PO.h.COPY_READ_BUFFER_BINDING),
        aO = OO.isEnabled(PO.h.RASTERIZER_DISCARD),
        QO = OO.createTransformFeedback(),
        LO = OO.createBuffer();
      PO.M.inProbe = !0;
      try {
        const HO = OO.getError();
        HO !== PO.h.NO_ERROR && wO(`GL error 0x${HO.toString(16)} pending before the decode probe (the renderer's)`), OO.useProgram(DO), OO.bindTransformFeedback(PO.h.TRANSFORM_FEEDBACK, QO), OO.bindBuffer(PO.h.TRANSFORM_FEEDBACK_BUFFER, LO), OO.bufferData(PO.h.TRANSFORM_FEEDBACK_BUFFER, 12 * MO, PO.h.STREAM_READ), OO.bindBufferBase(PO.h.TRANSFORM_FEEDBACK_BUFFER, 0, LO), OO.enable(PO.h.RASTERIZER_DISCARD), OO.beginTransformFeedback(PO.h.POINTS), TO(), OO.endTransformFeedback(), OO.bindBufferBase(PO.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const IO = OO.getError();
        if (IO !== PO.h.NO_ERROR) return wO(`${SO}: GL error 0x${IO.toString(16)} on the feedback draw`), null;
        const uO = new Float32Array(3 * MO);
        return OO.bindBuffer(PO.h.COPY_READ_BUFFER, LO), OO.getBufferSubData(PO.h.COPY_READ_BUFFER, 0, uO), uO
      } finally {
        aO || OO.disable(PO.h.RASTERIZER_DISCARD), OO.bindTransformFeedback(PO.h.TRANSFORM_FEEDBACK, IO), OO.bindBuffer(PO.h.TRANSFORM_FEEDBACK_BUFFER, uO), OO.bindBuffer(PO.h.COPY_READ_BUFFER, kO), OO.deleteTransformFeedback(QO), OO.deleteBuffer(LO), OO.useProgram(HO), PO.M.inProbe = !1
      }
    }

    function eO(OO, DO, MO, TO) {
      const SO = OO.getParameter(PO.h.COPY_READ_BUFFER_BINDING),
        HO = new Uint8Array(TO);
      return OO.bindBuffer(PO.h.COPY_READ_BUFFER, DO), OO.getBufferSubData(PO.h.COPY_READ_BUFFER, MO, HO), OO.bindBuffer(PO.h.COPY_READ_BUFFER, SO), HO
    }
    const yO = `#version 300 es\nlayout(location = ${PO.E}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      iO = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      YO = new WeakMap;

    function WO(OO, DO, MO) {
      const TO = OO.getProgramParameter(DO, PO.h.ACTIVE_UNIFORMS),
        SO = OO.getParameter(PO.h.ACTIVE_TEXTURE);
      try {
        for (let SO = 0; SO < TO; SO++) {
          const TO = OO.getActiveUniform(DO, SO);
          if ((null === TO || void 0 === TO ? void 0 : TO.type) !== PO.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const HO = OO.getUniformLocation(DO, TO.name),
            IO = HO ? OO.getUniform(DO, HO) : -1;
          if (IO < 0) continue;
          OO.activeTexture(PO.h.TEXTURE0 + IO);
          const uO = OO.getParameter(PO.h.TEXTURE_BINDING_2D);
          if (uO && PO.I.get(uO) === MO) return uO
        }
        return null
      } finally {
        OO.activeTexture(SO)
      }
    }

    function fO(OO, DO, MO, TO, SO) {
      const HO = new Uint32Array(4 * SO),
        IO = OO.getParameter(PO.h.READ_FRAMEBUFFER_BINDING),
        uO = OO.createFramebuffer();
      OO.bindFramebuffer(PO.h.READ_FRAMEBUFFER, uO), OO.framebufferTexture2D(PO.h.READ_FRAMEBUFFER, PO.h.COLOR_ATTACHMENT0, PO.h.TEXTURE_2D, DO, 0);
      try {
        let DO = 0;
        for (; DO < SO;) {
          const IO = TO + DO,
            uO = IO % MO,
            kO = Math.min(SO - DO, MO - uO);
          OO.readPixels(uO, Math.floor(IO / MO), kO, 1, PO.h.RGBA_INTEGER, PO.h.UNSIGNED_INT, HO.subarray(4 * DO, 4 * (DO + kO))), DO += kO
        }
      } finally {
        OO.bindFramebuffer(PO.h.READ_FRAMEBUFFER, IO), OO.deleteFramebuffer(uO)
      }
      return HO
    }

    function NO(OO, DO, MO) {
      let TO = 0,
        SO = 0;
      for (let kO = 0; kO < DO.bytes.length; kO += PO.j) {
        TO++;
        const OO = Math.min(kO + PO.j, DO.bytes.length);
        zO(DO.bytes.subarray(kO, OO)) !== zO(MO.subarray(kO, OO)) && SO++
      }
      const HO = `${OO} ${DO.bytes.length} B cpu ${zO(DO.bytes).toString(16)} gpu ${zO(MO).toString(16)}, ${SO}/${TO} blocks differ${DO.missed?`, ${DO.missed} GPU-side writes uncopied`:""}`;
      if (0 === SO) return HO;
      const {
        count: IO,
        offsets: uO
      } = function(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const TO = Math.min(OO.length, DO.length);
        let SO = Math.abs(OO.length - DO.length);
        const HO = [];
        for (let IO = 0; IO < TO; IO++) OO[IO] !== DO[IO] && (SO++, HO.length < MO && HO.push(IO));
        return {
          count: SO,
          offsets: HO
        }
      }(DO.bytes, MO);
      return CO([`${HO}: ${IO} bytes differ`, ...uO.map((OO => `  +${OO}: cpu ${EO(DO.bytes,OO)} | gpu ${EO(MO,OO)}`))].join("\n")), `${HO}: ${IO} bytes differ, first at ${uO.join(", ")} (context in the saved file)`
    }

    function lO(OO) {
      if (0 === OO.vertices.length) return void wO(`decode probe (${OO.reason}): no terrain draw probed (${OO.draws.length} seen)`);
      const DO = function(OO) {
          const DO = new Map;
          for (const TO of OO) {
            const OO = DO.get(TO.group);
            OO ? OO.push(TO) : DO.set(TO.group, [TO])
          }
          const MO = {
            vertices: OO.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [TO, SO] of DO) {
            const OO = new Map,
              DO = SO.map((DO => {
                const MO = QO(DO.record, DO.slot),
                  TO = [DO.gpu[0] - MO[0], DO.gpu[1] - MO[1], DO.gpu[2] - MO[2]],
                  SO = TO.map((OO => Math.round(64 * OO))).join(","),
                  HO = OO.get(SO);
                return HO ? HO.count++ : OO.set(SO, {
                  count: 1,
                  offset: TO
                }), MO
              }));
            let HO = [0, 0, 0],
              IO = 0;
            for (const MO of OO.values()) MO.count > IO && (IO = MO.count, HO = MO.offset);
            MO.translations.set(TO, HO), SO.forEach(((OO, TO) => {
              var SO;
              const IO = [DO[TO][0] + HO[0], DO[TO][1] + HO[1], DO[TO][2] + HO[2]];
              if (IO.every(((DO, MO) => {
                  return TO = OO.gpu[MO], SO = DO, Math.abs(TO - SO) <= Math.max(.001, 1e-6 * Math.abs(SO));
                  var TO, SO
                }))) return;
              MO.mismatches++, MO.byDirection[uO(OO.record[2])]++, MO.byDiagonal[kO(OO.record[2])]++;
              const aO = LO(OO.record);
              MO.byBand[aO] = (null !== (SO = MO.byBand[aO]) && void 0 !== SO ? SO : 0) + 1, MO.first.length < gO && MO.first.push({
                ...OO,
                expected: IO
              })
            }))
          }
          return MO
        }(OO.vertices),
        MO = DO.byDirection.map(((OO, DO) => OO ? `${IO[DO]} ${OO}` : "")).filter(Boolean).join(" "),
        TO = Object.entries(DO.byBand).map((OO => {
          let [DO, MO] = OO;
          return `${DO}: ${MO}`
        })).join(" ");
      if (wO(`decode probe (${OO.reason}): ${DO.mismatches}/${DO.vertices} vertices differ from the CPU decode over ${OO.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (DO.mismatches ? ` by direction [${MO}] diagonal [0: ${DO.byDiagonal[0]} 1: ${DO.byDiagonal[1]}] extent [${TO}]` : "")), OO.fed.records > 0 || OO.fed.failed > 0) {
        wO(`decode probe input: ${OO.fed.differing}/${OO.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (OO.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (OO.fed.failed ? `; the feed failed on ${OO.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const DO of OO.fed.first) wO(`  ${DO}`)
      }
      for (const SO of DO.first) {
        const [OO, DO, MO] = SO.record;
        wO(`  mismatch part ${SO.group} r0 ${OO.toString(16)} r1 ${DO.toString(16)} r2 ${MO.toString(16)} slot ${SO.slot} (${IO[uO(MO)]}): expected ${SO.expected.map(qO).join(",")} gpu ${SO.gpu.map(qO).join(",")}`)
      }
      CO(`decode probe translations: ${[...DO.translations].map((OO=>{let[DO,MO]=OO;return`${DO}: ${MO.map(qO).join(",")}`})).join("; ")}`)
    }

    function dO(OO) {
      return OO.toString(16)
    }

    function qO(OO) {
      return Number.isInteger(OO) ? String(OO) : OO.toFixed(3)
    }

    function hO(OO) {
      return null !== PO.M.pendingCheck ? Promise.resolve() : new Promise((DO => {
        let MO = !1;
        const TO = {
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
        PO.M.pendingCheck = TO;
        const SO = () => {
            PO.M.pendingCheck = null;
            try {
              ! function(OO) {
                wO(`draw ranges (${OO.reason}): ${OO.terrainDraws} terrain draws in the frame, the first ${OO.draws.length} here`);
                for (const DO of OO.draws) {
                  const OO = DO.nL.slice(0, 8).map((OO => {
                      let [DO, MO] = OO;
                      return `${DO}+${MO}`
                    })).join(" "),
                    MO = DO.nL.length > 8 ? ` (+${DO.nL.length-8} ranges)` : "";
                  wO(`  ${(0,PO.X)(DO.program)} ${DO.program.terrain} ${DO.call} ${OO}${MO} x${DO.instances}${DO.group>=0?` part ${DO.group} chunk ${DO.chunk}`:""} | ${DO.attributes.join(" | ")}`)
                }
              }(TO), lO(TO);
              TO.draws.some((OO => "undefined" !== typeof WebGL2RenderingContext && OO.gl instanceof WebGL2RenderingContext)) || 0 === TO.draws.length ? function(OO) {
                const DO = [],
                  MO = new Map;
                for (const TO of OO)
                  if ("undefined" !== typeof WebGL2RenderingContext && TO.gl instanceof WebGL2RenderingContext)
                    for (const OO of TO.pages) MO.set("buf" === OO.kind ? OO.buffer : OO.texture, {
                      page: OO,
                      gl: TO.gl
                    });
                for (const [TO, {
                    page: SO,
                    gl: HO
                  }] of MO) {
                  const OO = PO.Y.get(TO);
                  if (!OO) {
                    DO.push(`${SO.kind}#${(0,PO.P)(TO)}: no CPU copy (${PO.M.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === SO.kind) {
                    DO.push(NO(`buf#${OO.id}`, OO, eO(HO, SO.buffer, 0, OO.bytes.length)));
                    continue
                  }
                  const MO = fO(HO, SO.texture, OO.width, 0, OO.width * OO.height),
                    IO = 16 === OO.texelBytes ? new Uint8Array(MO.buffer) : new Uint8Array(new Uint16Array(MO).buffer);
                  DO.push(NO(`tex#${OO.id} (${16===OO.texelBytes?"records":"light"})`, OO, IO))
                }
                for (const TO of DO) wO(`page readback ${TO}`)
              }(TO.draws) : wO("page readback: none on WebGL1 (no buffer readback)")
            } catch (OO) {
              wO(`check failed: ${String(OO)}`)
            }
            DO()
          },
          HO = () => {
            if (TO.draws.length > 0 && !MO) return MO = !0, void setTimeout(SO, 0);
            MO || requestAnimationFrame(HO)
          };
        requestAnimationFrame(HO), setTimeout((() => {
          MO || (MO = !0, SO())
        }), 5e3)
      }))
    }
    var rO = MO(7559);
    let cO = !1;
    const JO = new WeakMap,
      BO = new WeakMap,
      mO = new WeakMap,
      FO = {
        gl: 0,
        lost: 0
      };
    let tO = {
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
      oO = {
        buffer: 0,
        texture: 0
      },
      vO = 0;

    function VO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (OO instanceof ArrayBuffer) return new Uint8Array(OO, DO, MO || void 0);
      if (!ArrayBuffer.isView(OO)) return null;
      const TO = "BYTES_PER_ELEMENT" in OO ? OO.BYTES_PER_ELEMENT : 1,
        SO = OO.byteOffset + DO * TO,
        HO = MO ? MO * TO : OO.byteLength - DO * TO;
      return new Uint8Array(OO.buffer, SO, Math.max(0, HO))
    }

    function bO(OO, DO) {
      const MO = function(OO) {
        switch (OO) {
          case PO.h.ARRAY_BUFFER:
            return PO.h.ARRAY_BUFFER_BINDING;
          case PO.h.ELEMENT_ARRAY_BUFFER:
            return PO.h.ELEMENT_ARRAY_BUFFER_BINDING;
          case PO.h.COPY_READ_BUFFER:
            return PO.h.COPY_READ_BUFFER_BINDING;
          case PO.h.COPY_WRITE_BUFFER:
            return PO.h.COPY_WRITE_BUFFER_BINDING;
          case PO.h.UNIFORM_BUFFER:
            return PO.h.UNIFORM_BUFFER_BINDING;
          case PO.h.PIXEL_UNPACK_BUFFER:
            return PO.h.PIXEL_UNPACK_BUFFER_BINDING;
          case PO.h.TRANSFORM_FEEDBACK_BUFFER:
            return PO.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(DO);
      return MO ? OO.getParameter(MO) : null
    }

    function GO(OO) {
      const DO = PO.Y.get(OO);
      DO && (PO.M.shadowBytes -= DO.bytes.length, PO.Y.delete(OO))
    }

    function nO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      GO(OO), PO.M.shadowBytes + DO > PO.G ? PO.M.uncopied++ : (PO.M.shadowBytes += DO, PO.Y.set(OO, {
        id: (0, PO.P)(OO),
        bytes: new Uint8Array(DO),
        width: MO,
        height: TO,
        texelBytes: SO,
        missed: 0
      }))
    }

    function OD(OO, DO) {
      for (const MO of ["deleteBuffer", "deleteTexture"])(0, rO.n)(OO, MO, (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return MO[0] && GO(MO[0]), (0, rO.j)(OO, this, MO)
      }));
      (0, rO.n)(OO, "shaderSource", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return MO[0] && "string" === typeof MO[1] && JO.set(MO[0], MO[1]), (0, rO.j)(OO, this, MO)
      })), (0, rO.n)(OO, "attachShader", (OO => function() {
        for (var DO, MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
        const HO = TO[0],
          IO = null !== (DO = BO.get(HO)) && void 0 !== DO ? DO : [];
        return IO.push(TO[1]), BO.set(HO, IO), (0, rO.j)(OO, this, TO)
      })), (0, rO.n)(OO, "linkProgram", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = (0, rO.j)(OO, this, MO);
        return PO.M.inProbe || function(OO, DO) {
          var MO, TO, SO;
          "undefined" !== typeof HTMLCanvasElement && OO.canvas instanceof HTMLCanvasElement && function(OO) {
            if (ID.has(OO)) return;
            ID.add(OO);
            for (const DO of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) OO.addEventListener(DO, (OO => {
              FO.lost < rO.d && (FO.lost++, wO(`${DO}${"statusMessage"in OO?`: ${String(OO.statusMessage)}`:""}`))
            }))
          }(OO.canvas);
          PO.M.context ??= OO;
          const HO = null !== (MO = BO.get(DO)) && void 0 !== MO ? MO : [];
          let IO = "",
            uO = "";
          for (const QO of HO) {
            var kO;
            const OO = null !== (kO = JO.get(QO)) && void 0 !== kO ? kO : "";
            /\bgl_Position\b/.test(OO) ? IO = OO : uO = OO
          }
          const aO = {
            id: (0, PO.P)(DO),
            name: null !== (TO = null === (SO = PO.A.exec(IO)) || void 0 === SO ? void 0 : SO[1]) && void 0 !== TO ? TO : null,
            gl: OO,
            vertex: IO,
            fragment: uO,
            terrain: MD(IO),
            checked: !1,
            firstDraw: !1
          };
          if (mO.set(DO, aO), PO.T.push([DO, aO]), null !== aO.terrain) {
            const DO = HO.map((DO => {
              var MO;
              return null !== (MO = OO.getShaderInfoLog(DO)) && void 0 !== MO ? MO : ""
            })).filter((OO => "" !== OO.trim()));
            DO.length > 0 && CO(`program ${(0,PO.X)(aO)} (${aO.terrain}) shader logs:\n${ZO(DO.join("\n"))}`)
          }
        }(this, MO[0]), SO
      })), (0, rO.n)(OO, "bufferData", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = (0, rO.j)(OO, this, MO);
        if (!PO.M.inProbe) {
          const OO = bO(this, MO[0]);
          if (OO) {
            var HO, IO, uO;
            const DO = "number" === typeof MO[1] ? null : VO(MO[1], null !== (HO = MO[3]) && void 0 !== HO ? HO : 0, null !== (IO = MO[4]) && void 0 !== IO ? IO : 0);
            var kO;
            if (nO(OO, "number" === typeof MO[1] ? MO[1] : null !== (uO = null === DO || void 0 === DO ? void 0 : DO.length) && void 0 !== uO ? uO : 0), DO) null === (kO = PO.Y.get(OO)) || void 0 === kO || kO.bytes.set(DO)
          }
        }
        return SO
      })), (0, rO.n)(OO, "bufferSubData", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = (0, rO.j)(OO, this, MO);
        if (!PO.M.inProbe) {
          var HO, IO;
          const OO = bO(this, MO[0]),
            DO = OO ? PO.Y.get(OO) : void 0,
            TO = VO(MO[2], null !== (HO = MO[3]) && void 0 !== HO ? HO : 0, null !== (IO = MO[4]) && void 0 !== IO ? IO : 0);
          if (DO && TO) {
            const OO = MO[1];
            DO.bytes.set(TO.subarray(0, Math.max(0, DO.bytes.length - OO)), OO), DD("buffer", DO, OO, TO.length)
          }
        }
        return SO
      })), DO && ((0, rO.n)(OO, "copyBufferSubData", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = (0, rO.j)(OO, this, MO);
        if (!PO.M.inProbe) {
          const [OO, DO, TO, SO, HO] = MO, IO = bO(this, OO), uO = bO(this, DO), kO = IO ? PO.Y.get(IO) : void 0, aO = uO ? PO.Y.get(uO) : void 0;
          aO && (kO ? aO.bytes.set(kO.bytes.slice(TO, TO + HO), SO) : aO.missed++)
        }
        return SO
      })), (0, rO.n)(OO, "texStorage2D", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = (0, rO.j)(OO, this, MO),
          [, , HO, IO, uO] = MO;
        if (!PO.M.inProbe && (HO === PO.h.RGBA32UI || HO === PO.h.RGBA16UI)) {
          const OO = this.getParameter(PO.h.TEXTURE_BINDING_2D),
            DO = HO === PO.h.RGBA32UI ? 16 : 8;
          OO && (PO.I.set(OO, DO), nO(OO, IO * uO * DO, IO, uO, DO))
        }
        return SO
      })), (0, rO.n)(OO, "texSubImage2D", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = (0, rO.j)(OO, this, MO);
        return !PO.M.inProbe && MO.length >= 9 && MO[0] === PO.h.TEXTURE_2D && 0 === MO[1] && function(OO, DO) {
          var MO;
          const TO = OO.getParameter(PO.h.TEXTURE_BINDING_2D),
            SO = TO ? PO.Y.get(TO) : void 0;
          if (!SO) return;
          const [, , HO, IO, uO, kO] = DO;
          let aO = VO(DO[8], null !== (MO = DO[9]) && void 0 !== MO ? MO : 0);
          if (null === aO && "number" === typeof DO[8]) {
            const MO = bO(OO, PO.h.PIXEL_UNPACK_BUFFER),
              TO = MO ? PO.Y.get(MO) : void 0;
            aO = TO ? TO.bytes.subarray(DO[8]) : null
          }
          if (null === aO) return void SO.missed++;
          const QO = OO.getParameter(PO.h.UNPACK_ROW_LENGTH) || uO,
            LO = OO.getParameter(PO.h.UNPACK_SKIP_ROWS),
            gO = OO.getParameter(PO.h.UNPACK_SKIP_PIXELS),
            zO = SO.texelBytes;
          for (let EO = 0; EO < kO; EO++) {
            const OO = ((LO + EO) * QO + gO) * zO,
              DO = ((IO + EO) * SO.width + HO) * zO;
            SO.bytes.set(aO.subarray(OO, OO + uO * zO), DO)
          }
          DD("texture", SO, (IO * SO.width + HO) * zO, uO * kO * zO)
        }(this, MO), SO
      })), (0, rO.n)(OO, "copyTexSubImage2D", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = MO[0] === PO.h.TEXTURE_2D ? this.getParameter(PO.h.TEXTURE_BINDING_2D) : null,
          HO = SO ? PO.Y.get(SO) : void 0;
        return HO && HO.missed++, (0, rO.j)(OO, this, MO)
      })));
      for (const MO of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, rO.n)(OO, MO, (OO => function() {
        for (var DO = arguments.length, TO = new Array(DO), SO = 0; SO < DO; SO++) TO[SO] = arguments[SO];
        const HO = (0, rO.j)(OO, this, TO);
        return PO.M.inProbe || SD(this, MO, TO), HO
      }));
      (0, rO.n)(OO, "getExtension", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        const SO = (0, rO.j)(OO, this, MO);
        return SO && "object" === typeof SO && function(OO, DO, MO) {
          const TO = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(DO in TO) || MO.bloxdRenderDebug) return;
          MO.bloxdRenderDebug = !0;
          for (const SO of TO[DO]) {
            const DO = MO[SO];
            "function" === typeof DO && (MO[SO] = function() {
              for (var TO = arguments.length, HO = new Array(TO), IO = 0; IO < TO; IO++) HO[IO] = arguments[IO];
              const uO = (0, rO.j)(DO, MO, HO);
              return PO.M.inProbe || SD(OO, SO, HO), uO
            })
          }
        }(this, MO[0], SO), SO
      }))
    }

    function DD(OO, DO, MO, TO) {
      oO[OO] += TO, vO < 32 && DO.bytes.length >= 1 << 20 && (vO++, CO(`upload ${OO} #${DO.id} +${MO} ${TO} B`))
    }

    function MD(OO) {
      if (!OO.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(OO) || /in uvec3 _p2vs_location0\b/.test(OO) ? "inst" : "tex"
    }

    function TD(OO, DO, MO) {
      var TO;
      if (MO.checked) return;
      MO.checked = !0;
      const SO = OO.getProgramParameter(DO, PO.h.LINK_STATUS),
        HO = (null !== (TO = OO.getProgramInfoLog(DO)) && void 0 !== TO ? TO : "").trim();
      var IO;
      null === MO.terrain && SO || (wO(`program ${(0,PO.X)(MO)} ${null!==(IO=MO.terrain)&&void 0!==IO?IO:"other"} link ${SO?"ok":"FAILED"}${HO?`: ${ZO(HO,300)}`:""}`), HO && CO(`program ${(0,PO.X)(MO)} link log:\n${ZO(HO)}`))
    }

    function SD(OO, DO, MO) {
      var TO;
      const SO = OO.getParameter(PO.h.CURRENT_PROGRAM),
        HO = SO ? mO.get(SO) : void 0;
      if (!SO || !HO) return;
      const IO = null !== (TO = HO.terrain) && void 0 !== TO ? TO : "other",
        {
          nL: uO,
          instances: kO
        } = function(OO, DO) {
          switch (OO) {
            case "drawArrays":
              return {
                nL: [
                  [DO[1], DO[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                nL: [
                  [DO[1], DO[2]]
                ], instances: DO[3]
              };
            case "drawElements":
              return {
                nL: [
                  [0, DO[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                nL: [
                  [0, DO[1]]
                ], instances: DO[4]
              };
            case "multiDrawArraysWEBGL": {
              const OO = DO[1],
                MO = DO[3],
                TO = DO[2],
                SO = DO[4],
                HO = [];
              for (let IO = 0; IO < DO[5]; IO++) HO.push([OO[TO + IO], MO[SO + IO]]);
              return {
                nL: HO,
                instances: 1
              }
            }
            default:
              return {
                nL: [], instances: 0
              }
          }
        }(DO, MO),
        aO = "inst" === HO.terrain ? kO : uO.reduce(((OO, DO) => {
          let [, MO] = DO;
          return OO + MO
        }), 0) / 6;
      if (tO[IO].draws++, tO[IO].faces += aO, null === HO.terrain) return;
      if (PO.M.context = OO, !HO.firstDraw) {
        HO.firstDraw = !0, TD(OO, SO, HO), HD || (HD = !0, wO(function(OO) {
          var DO;
          const MO = OO.getParameter(PO.h.DEPTH_FUNC),
            TO = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let SO = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in OO && OO.getParameter(PO.h.DRAW_FRAMEBUFFER_BINDING)) {
            const DO = OO;
            SO = DO.getFramebufferAttachmentParameter(PO.h.DRAW_FRAMEBUFFER, PO.h.DEPTH_ATTACHMENT, PO.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(DO.getFramebufferAttachmentParameter(PO.h.DRAW_FRAMEBUFFER,PO.h.DEPTH_ATTACHMENT,PO.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(DO.getFramebufferAttachmentParameter(PO.h.DRAW_FRAMEBUFFER,PO.h.DEPTH_ATTACHMENT,PO.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const HO = OO.getParameter(PO.h.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(DO=TO[MO])&&void 0!==DO?DO:`0x${MO.toString(16)}`} clear ${HO}${516===MO||518===MO?" (reverse-Z)":""}, samples ${String(OO.getParameter(PO.h.SAMPLES))}, ${SO}`
        }(OO)));
        const MO = OO.getError();
        MO !== PO.h.NO_ERROR && FO.gl < rO.d && (FO.gl++, wO(`GL error 0x${MO.toString(16)} after program ${(0,PO.X)(HO)}'s first terrain draw (${DO})`))
      }
      const QO = PO.M.pendingCheck;
      null !== QO && (QO.terrainDraws++, QO.draws.length < rO.h && KO(OO, SO, HO, DO, uO, kO))
    }
    let HD = !1;
    const ID = new WeakSet;
    var uD = MO(6939),
      kD = MO(7564);
    const aD = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let QD = !1;
    const LD = new WeakSet,
      gD = new WeakMap,
      zD = new WeakMap,
      ED = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let PD = 0,
      xD = !1,
      XD = null,
      pD = {
        draws: 0,
        faces: 0
      };

    function wD(OO) {
      const DO = globalThis[OO];
      return null === DO || void 0 === DO ? void 0 : DO.prototype
    }

    function CD(OO) {
      return OO && "function" === typeof OO[Symbol.iterator] ? [...OO].sort().join(" ") : ""
    }

    function ZD(OO, DO) {
      const MO = null !== OO && void 0 !== OO ? OO : {},
        TO = null !== DO && void 0 !== DO ? DO : Object.keys(Object.getPrototypeOf(MO)).concat(Object.keys(MO));
      return [...new Set(TO)].filter((OO => "number" === typeof MO[OO])).map((OO => `${OO} ${String(MO[OO])}`)).join(", ")
    }

    function KD(OO, DO) {
      var MO;
      const TO = null !== (MO = DO.vertex) && void 0 !== MO ? MO : {};
      if (TO.module && LD.has(TO.module)) {
        var SO;
        const MO = String(null !== (SO = TO.entryPoint) && void 0 !== SO ? SO : "");
        if (MO.startsWith("vs_packed") && gD.set(OO, MO), !xD) {
          var HO, IO, uO, kO, aO;
          xD = !0;
          const OO = null !== (HO = DO.depthStencil) && void 0 !== HO ? HO : {},
            TO = null !== (IO = DO.multisample) && void 0 !== IO ? IO : {},
            SO = String(null !== (uO = OO.depthCompare) && void 0 !== uO ? uO : "");
          wO(`WebGPU terrain pipeline ${MO}: depth ${String(null!==(kO=OO.format)&&void 0!==kO?kO:"none")} ${SO}${SO.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(aO=TO.count)&&void 0!==aO?aO:1)}`)
        }
      }
    }

    function UD(OO) {
      (0, rO.n)(OO, "setPipeline", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return zD.set(this, MO[0]), (0, rO.j)(OO, this, MO)
      }));
      for (const DO of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, rO.n)(OO, DO, (OO => function() {
        const MO = zD.get(this),
          TO = MO ? gD.get(MO) : void 0;
        for (var SO = arguments.length, HO = new Array(SO), IO = 0; IO < SO; IO++) HO[IO] = arguments[IO];
        return void 0 !== TO && sD(DO, TO, HO), (0, rO.j)(OO, this, HO)
      }))
    }

    function sD(OO, DO, MO) {
      var TO;
      (pD.draws++, "draw" === OO || "drawIndexed" === OO) && (pD.faces += MO[0] * (null !== (TO = MO[1]) && void 0 !== TO ? TO : 1) / 6);
      if (null !== XD && XD.length < rO.h) {
        const TO = ("draw" === OO ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === OO ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((DO, TO) => {
          const SO = OO.endsWith("Indirect") ? MO[1] : MO[TO];
          return `${DO} ${String(null!==SO&&void 0!==SO?SO:"instances"===DO?1:0)}`
        }));
        XD.push(`  ${DO} ${OO} ${TO.join(" ")}`)
      }
    }

    function AD() {
      if (QD || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      QD = !0, (0, rO.n)(wD("GPU"), "requestAdapter", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return (0, rO.j)(OO, this, MO).then((OO => {
          var DO;
          OO ? function(OO) {
            var DO;
            const MO = null !== (DO = OO.info) && void 0 !== DO ? DO : {};
            wO(`WebGPU adapter ${["vendor","architecture","device","description"].map((OO=>{var DO;return`${OO} "${String(null!==(DO=MO[OO])&&void 0!==DO?DO:"")}"`})).join(" ")}${OO.isFallbackAdapter?" (fallback)":""}`), wO(`WebGPU adapter features ${CD(OO.features)}`), wO(`WebGPU adapter limits ${ZD(OO.limits,aD)}`), CO(`WebGPU adapter all limits ${ZD(OO.limits,null)}`)
          }(OO) : wO(`WebGPU requestAdapter(${JSON.stringify(null!==(DO=MO[0])&&void 0!==DO?DO:{})}) gave none`);
          return OO
        }))
      })), (0, rO.n)(wD("GPUAdapter"), "requestDevice", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return (0, rO.j)(OO, this, MO).then((OO => (function(OO) {
          wO(`WebGPU device features ${CD(OO.features)}`), wO(`WebGPU device limits ${ZD(OO.limits,aD)}`), OO.addEventListener("uncapturederror", (OO => {
            if (ED.uncaptured < rO.d) {
              var DO, MO, TO;
              ED.uncaptured++;
              const SO = OO.error;
              wO(`WebGPU uncaptured ${null!==(DO=null===SO||void 0===SO||null===(MO=SO.constructor)||void 0===MO?void 0:MO.name)&&void 0!==DO?DO:"error"}: ${ZO(String(null!==(TO=null===SO||void 0===SO?void 0:SO.message)&&void 0!==TO?TO:""),600)}`)
            }
          }));
          const DO = OO.lost;
          null === DO || void 0 === DO || DO.then((OO => {
            var DO;
            wO(`WebGPU device lost (${String(OO.reason)}): ${ZO(String(null!==(DO=OO.message)&&void 0!==DO?DO:""),600)}`)
          }))
        }(OO), OO)), (OO => {
          throw wO(`WebGPU requestDevice failed: ${String(OO)}`), OO
        }))
      }));
      const OO = wD("GPUDevice");
      (0, rO.n)(OO, "createShaderModule", (OO => function() {
        for (var DO, MO, TO = arguments.length, SO = new Array(TO), HO = 0; HO < TO; HO++) SO[HO] = arguments[HO];
        const IO = (0, rO.j)(OO, this, SO);
        return function(OO, DO) {
          const MO = DO.includes("decodeQuad");
          MO && LD.add(OO);
          const TO = OO.getCompilationInfo;
          null === TO || void 0 === TO || TO.call(OO).then((OO => {
            if (0 === OO.messages.length && !MO) return;
            const DO = {};
            for (const MO of OO.messages) {
              var TO;
              DO[String(MO.type)] = (null !== (TO = DO[String(MO.type)]) && void 0 !== TO ? TO : 0) + 1
            }
            const SO = OO.messages.map((OO => `${String(OO.type)} ${String(OO.lineNum)}:${String(OO.linePos)} ${String(OO.message)}`)).join("\n");
            ED.compile < rO.d && (ED.compile++, wO(`WebGPU ${MO?"terrain ":""}shader module compiled: ${JSON.stringify(DO)}${SO?` first: ${ZO(SO.split("\n")[0],300)}`:""}`)), SO && CO(`WebGPU shader module messages:\n${ZO(SO)}`)
          }))
        }(IO, String(null !== (DO = (null !== (MO = SO[0]) && void 0 !== MO ? MO : {}).code) && void 0 !== DO ? DO : "")), IO
      })), (0, rO.n)(OO, "createRenderPipeline", (OO => function() {
        for (var DO, MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
        const HO = (0, rO.j)(OO, this, TO);
        return KD(HO, null !== (DO = TO[0]) && void 0 !== DO ? DO : {}), HO
      })), (0, rO.n)(OO, "createRenderPipelineAsync", (OO => function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return (0, rO.j)(OO, this, MO).then((OO => {
          var DO;
          return KD(OO, null !== (DO = MO[0]) && void 0 !== DO ? DO : {}), OO
        }), (OO => {
          var DO;
          throw function(OO, DO) {
            var MO, TO, SO;
            if (ED.rejected >= rO.d) return;
            ED.rejected++;
            const {
              reason: HO,
              message: IO
            } = null !== DO && void 0 !== DO ? DO : {}, uO = String(null !== (MO = (null !== (TO = OO.vertex) && void 0 !== TO ? TO : {}).entryPoint) && void 0 !== MO ? MO : "");
            wO(`WebGPU pipeline "${String(null!==(SO=OO.label)&&void 0!==SO?SO:"")}" ${uO} rejected (${String(null!==HO&&void 0!==HO?HO:"no reason")}): ${ZO(String(null!==IO&&void 0!==IO?IO:DO),600)}`)
          }(null !== (DO = MO[0]) && void 0 !== DO ? DO : {}, OO), OO
        }))
      })), (0, rO.n)(wD("GPUCanvasContext"), "configure", (OO => function() {
        for (var DO, MO = arguments.length, TO = new Array(MO), SO = 0; SO < MO; SO++) TO[SO] = arguments[SO];
        const HO = null !== (DO = TO[0]) && void 0 !== DO ? DO : {};
        var IO, uO;
        PD++ < 3 && wO(`WebGPU canvas ${String(HO.format)} ${String(null!==(IO=HO.colorSpace)&&void 0!==IO?IO:"srgb")} alpha ${String(null!==(uO=HO.alphaMode)&&void 0!==uO?uO:"opaque")}`);
        return (0, rO.j)(OO, this, TO)
      })), UD(wD("GPURenderPassEncoder")), UD(wD("GPURenderBundleEncoder"))
    }
    const RD = 1e4,
      jD = 6e4,
      eD = 5e3,
      yD = 3e3,
      iD = 100;
    let YD = null,
      WD = !1,
      fD = {
        ...uD.e
      },
      ND = !1,
      lD = null,
      dD = 0,
      qD = () => {};
    const hD = new Promise((OO => {
      qD = OO
    }));

    function rD() {
      var OO;
      WD || (WD = !0, fD = Object.assign(window.bloxdRenderDebug ??= {
        ...uD.e
      }, {
        faceCull: "0" === (0, HO.i)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (OO = (0, HO.i)("adrenoProbe")) && void 0 !== OO ? OO : ""
      }), wO("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), cO || "undefined" === typeof window || (cO = !0, "undefined" !== typeof WebGL2RenderingContext && OD(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && OD(WebGLRenderingContext.prototype, !1)), AD(), (0, HO.b)("renderProbe", (() => {
        tD("console")
      })), mD(), setInterval(vD, eD))
    }

    function cD(OO) {
      var DO, MO;
      rD(), YD = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.backend) && void 0 !== DO ? DO : null;
      const TO = `, renderer param ${null!==(MO=(0,HO.i)("renderer"))&&void 0!==MO?MO:"none"}, faceCull ${"0"===fD.faceCull?"off (whole parts)":"on"}, adrenoProbe ${fD.adrenoProbe||"none"}`;
      wO(`${(0,kD.d)(OO)}${null===OO?"":TO}`)
    }

    function JD() {
      const OO = performance.now(),
        DO = BD(hD, RD, jD).then((DO => tD(`${Math.round((performance.now()-OO)/1e3)} s after playable${DO?"":", no terrain drawn yet"}`)));
      (0, SO.c)(wO, (async () => {
        await DO, await lD
      }))
    }
    async function BD(OO, DO, MO) {
      const SO = (0, TO.d)(MO).then((() => !1));
      return await (0, TO.d)(DO), Promise.race([OO.then((() => !0)), SO])
    }

    function mD() {
      requestAnimationFrame((() => {
        dD++, mD()
      }))
    }

    function FD() {
      var OO, DO, MO;
      if (ND) return;
      (ND = !0, wO(`renderer caps ${null!==(OO=fD.caps)&&void 0!==OO?OO:"(not noted)"}; terrain fetch ${null!==(DO=fD.fetch)&&void 0!==DO?DO:"(not noted)"}`), fD.adrenoProbe) && wO(`adrenoProbe ${fD.adrenoProbe} asked; in force (storage fetch only): ${null!==(MO=fD.probe)&&void 0!==MO?MO:"(not noted)"}`);
      const TO = PO.M.context;
      if (TO) {
        for (const OO of function(OO) {
            var DO;
            const MO = [],
              TO = OO.getExtension("WEBGL_debug_renderer_info"),
              SO = TO ? OO.getParameter(TO.UNMASKED_VENDOR_WEBGL) : "(masked)",
              HO = TO ? OO.getParameter(TO.UNMASKED_RENDERER_WEBGL) : "(masked)";
            MO.push(`GL ${String(OO.getParameter(OO.VERSION))} | ${String(OO.getParameter(OO.SHADING_LANGUAGE_VERSION))} | ${String(OO.getParameter(OO.VENDOR))} / ${String(OO.getParameter(OO.RENDERER))}`), MO.push(`GL unmasked ${SO} / ${HO}`);
            const IO = [
              ["MAX_TEXTURE_SIZE", OO.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", OO.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", OO.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", OO.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", OO.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", OO.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", OO.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in OO && IO.push(["MAX_UNIFORM_BLOCK_SIZE", OO.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", OO.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", OO.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", OO.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), MO.push(`GL limits ${IO.map((DO=>{let[MO,TO]=DO;return`${MO} ${String(OO.getParameter(TO))}`})).join(", ")}`);
            const uO = (DO, MO) => {
              const TO = OO.getShaderPrecisionFormat(DO, OO.HIGH_FLOAT),
                SO = OO.getShaderPrecisionFormat(DO, OO.HIGH_INT);
              return `${MO} highp float ${TO?`${TO.rangeMin}/${TO.rangeMax}/${TO.precision}`:"?"} int ${SO?`${SO.rangeMin}/${SO.rangeMax}/${SO.precision}`:"?"}`
            };
            MO.push(`GL precision ${uO(OO.VERTEX_SHADER,"VS")}, ${uO(OO.FRAGMENT_SHADER,"FS")}`);
            const kO = OO.getContextAttributes();
            return MO.push(`GL context ${JSON.stringify(kO)} drawingBuffer ${OO.drawingBufferWidth}x${OO.drawingBufferHeight}${"drawingBufferFormat"in OO?` format 0x${Number(OO.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in OO?` ${String(OO.drawingBufferColorSpace)}`:""}`), MO.push(`GL extensions ${(null!==(DO=OO.getSupportedExtensions())&&void 0!==DO?DO:[]).join(" ")}`), MO
          }(TO)) wO(OO);
        ! function() {
          if (!PO.M.context) return;
          let OO = 0,
            DO = 0;
          for (const [MO, TO] of PO.T) !TO.gl.isContextLost() && TO.gl.isProgram(MO) && (DO++, TD(TO.gl, MO, TO), null !== TO.terrain && OO++);
          wO(`programs: ${DO} live of ${PO.T.length} linked, ${OO} packed terrain; CPU page copies ${Math.round(PO.M.shadowBytes/1048576)} MiB (${PO.M.uncopied} over budget)`)
        }()
      }
    }

    function tD(OO) {
      return lD ??= async function(OO) {
        FD(), "webgpu" === YD ? (oD(), "1" === fD.slotCheck && wO("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), fD.slotCheck = "1", await
          function(OO) {
            if (null !== XD) return Promise.resolve();
            const DO = [];
            return XD = DO, new Promise((MO => {
              setTimeout((() => {
                XD = null, wO(`WebGPU draw ranges (${OO}): ${DO.length} terrain draws recorded in a second (first ${rO.h}; bundles replay without new ones)`);
                for (const OO of DO) wO(OO);
                MO()
              }), 1e3)
            }))
          }(OO), await async function() {
            if (await (0, uD.j)(fD, "slotCheck", ["1"], yD, iD), "1" === fD.slotCheck) return void wO(`slot check: no answer in ${yD} ms (only the storage fetch has one; a later answer logs on its own)`);
            oD()
          }()) : await hO(OO);
        wO(`check (${OO}) done: bloxdDebug.save() downloads it all`)
      }(OO).catch((DO => {
        wO(`check (${OO}) failed: ${String(DO)}`)
      })).finally((() => {
        lD = null
      })), lD
    }

    function oD() {
      void 0 !== fD.slotCheck && "1" !== fD.slotCheck && (wO(fD.slotCheck), delete fD.slotCheck)
    }

    function vD() {
      const OO = OO => dD ? (OO / dD).toFixed(1) : "0",
        DO = function() {
          const OO = pD;
          return pD = {
            draws: 0,
            faces: 0
          }, OO
        }(),
        MO = function() {
          const OO = tO;
          return tO = {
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
        TO = function() {
          const OO = oO;
          return oO = {
            buffer: 0,
            texture: 0
          }, OO
        }();
      oD(), ("webgpu" === YD ? DO.draws : MO.inst.draws + MO.tex.draws) > 0 && qD();
      const SO = "webgpu" === YD ? [`terrain ${OO(DO.draws)} draws ${OO(DO.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((OO => MO[OO].draws > 0)).map((DO => `${DO} ${OO(MO[DO].draws)} draws ${OO(MO[DO].faces)} faces a frame`));
      wO(`${dD} frames: ${SO.join(", ")||"no draws"}; uploaded ${Math.round(TO.buffer/1024)} KiB to buffers, ${Math.round(TO.texture/1024)} KiB to data textures`), dD = 0
    }
  },
  7553: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => xO,
      E: () => IO,
      G: () => EO,
      I: () => CO,
      M: () => ZO,
      P: () => sO,
      T: () => pO,
      V: () => HO,
      X: () => XO,
      Y: () => wO,
      d: () => kO,
      e: () => aO,
      f: () => QO,
      h: () => TO,
      j: () => PO,
      l: () => uO,
      p: () => LO,
      r: () => gO,
      s: () => SO,
      w: () => zO
    });
    const TO = {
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
      SO = "_vs2fs_location0";

    function HO(OO) {
      return OO.replace(`\nvec3 ${SO} = vec3(0);\n`, `\nout vec3 ${SO};\n`)
    }
    const IO = 0,
      uO = 4,
      kO = 6,
      aO = [0, 1, 2, 0, 2, 3],
      QO = 2048,
      LO = 4,
      gO = 256,
      zO = 64,
      EO = 268435456,
      PO = 65536,
      xO = /^#version [^\n]*\/\/ program (\S+)$/m;

    function XO(OO) {
      return null === OO.name ? `#${OO.id}` : `#${OO.id} ${OO.name}`
    }
    const pO = [],
      wO = new WeakMap,
      CO = new WeakMap,
      ZO = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let KO = 1;
    const UO = new WeakMap;

    function sO(OO) {
      if (null === OO) return 0;
      let DO = UO.get(OO);
      return void 0 === DO && (DO = KO++, UO.set(OO, DO)), DO
    }
  },
  7559: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO,
      j: () => IO,
      n: () => uO
    });
    var TO = MO(7561);
    const SO = 20,
      HO = 24,
      IO = Reflect.apply;

    function uO(OO, DO, MO) {
      if (!OO) return;
      const SO = OO[DO];
      if ("function" === typeof SO) {
        const HO = MO(SO);
        OO[DO] = HO, (0, TO.k)(HO, SO)
      }
    }
  },
  7564: (OO, DO, MO) => {
    function TO(OO) {
      if (null === OO) return "backend: none picked (no renderer build)";
      const DO = OO.adapter ? `${OO.adapter.vendor}/${OO.adapter.architecture}` : "none";
      return `backend ${OO.backend}: reason ${OO.reason}, source ${OO.source}, adapter ${DO}`
    }
    MO.d(DO, {
      d: () => TO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);