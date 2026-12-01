export const id = 60;
export const ids = [60];
export const modules = {
  5927: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Rr
    });
    var pr = tr(26),
      sr = tr(33),
      Kr = tr(1429),
      Cr = tr(4217);
    const br = 3e4,
      kr = 1e3;

    function Sr() {
      return "visible" === document.visibilityState && "inGame" === pr.d.get("gameState") && (0, Kr.y)()
    }

    function Rr(rr, Lr) {
      (0, Cr.u)() || function(rr, Lr, tr) {
        let pr = 0;
        const sr = setInterval((() => {
          Lr() && (pr += kr, pr >= rr && (clearInterval(sr), tr()))
        }), kr)
      }(br, Sr, (() => {
        Lr().then((() => {
          rr(`saved for the player after ${br/1e3} s of play`), (0, Cr.H)(), sr.l.qN("chat", {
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
  5924: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      installRenderDebug: () => OL,
      renderDebugPlayable: () => dL,
      startRenderDebug: () => AL,
      waitForDraw: () => IL
    });
    var pr = tr(2114),
      sr = tr(5927),
      Kr = tr(4217);
    const Cr = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function br(rr) {
      return 7 & rr
    }

    function kr(rr) {
      return rr >>> 11 & 1
    }

    function Sr(rr) {
      return [1 + (rr >>> 18 & 63), 1 + (rr >>> 24 & 63)]
    }

    function Rr(rr, Lr) {
      const [tr, , pr] = rr, sr = br(pr), Kr = function(rr, Lr, tr) {
        return Lr + (1 === (22 >>> rr & 1) ? 4 - tr : tr) & 3
      }(sr, kr(pr), Lr), Cr = sr >>> 1, [Rr, Nr] = Sr(tr), yr = 1 === Kr || 2 === Kr ? Rr : 0, qr = Kr >= 2 ? Nr : 0, Br = [63 & tr, tr >>> 6 & 63, tr >>> 12 & 63];
      return Br[2 === Cr ? 0 : 2] += yr, Br[1 === Cr ? 0 : 1] += qr, Br[1] += function(rr, Lr, tr) {
        const pr = Lr >>> 1 !== 1;
        return (pr ? tr >= 2 : 2 === Lr) ? -(rr >>> 12 & 15) / 16 : pr ? (rr >>> 24 & 15) / 16 : 0
      }(pr, sr, Kr), Br
    }

    function Nr(rr) {
      const Lr = Math.max(...Sr(rr[0]));
      return 1 === Lr ? "1" : Lr <= 4 ? "2-4" : Lr <= 16 ? "5-16" : "17-64"
    }
    const yr = 16;

    function qr(rr) {
      let Lr = 2166136261;
      for (let tr = 0; tr < rr.length; tr++) Lr = Math.imul(Lr ^ rr[tr], 16777619);
      return Lr >>> 0
    }

    function Br(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const pr = Math.max(0, Lr - tr),
        sr = Math.min(rr.length, Lr + tr),
        Kr = [];
      for (let Cr = pr; Cr < sr; Cr++) {
        const tr = rr[Cr].toString(16).padStart(2, "0");
        Kr.push(Cr === Lr ? `[${tr}]` : tr)
      }
      return Kr.join(" ")
    }
    var ar = tr(5929);
    class er {
      constructor(rr, Lr) {
        this.print = rr, this.now = Lr, this.shown = 0, this.QS = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.eN = [], this.dropped = 0
      }
      line(rr) {
        const Lr = this.now();
        if (Lr - this.second >= 1e3 && (this.second = Lr, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.QS++, void this.store(rr);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${rr} (the last line here: the rest go to bloxdDebug.save())` : rr)
      }
      keep(rr) {
        this.sections++, this.store(rr)
      }
      store(rr) {
        this.eN.push(`${new Date(Date.now()).toISOString()} ${rr}`), this.eN.length > 2e4 && (this.eN.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.QS} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.eN].join("\n")
      }
    }
    let Zr = null;

    function vr() {
      if (null === Zr) {
        const rr = new er((rr => {
          (0, Kr.o)("render", rr)
        }), (() => performance.now()));
        (0, Kr.l)("render", (() => rr.dump())), Zr = rr
      }
      return Zr
    }

    function wr(rr) {
      vr().line(rr)
    }

    function xr(rr) {
      vr().keep(rr)
    }

    function jr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return rr.length <= Lr ? rr : `${rr.slice(0,Lr)}... (${rr.length-Lr} more characters)`
    }

    function gr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = ar.E.pendingCheck;
      if (null === Cr) return;
      const br = "undefined" !== typeof WebGL2RenderingContext && rr instanceof WebGL2RenderingContext,
        kr = {
          gl: rr,
          program: tr,
          call: pr,
          Ye: sr,
          instances: Kr,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (Cr.draws.push(kr), br) try {
        const pr = function(rr) {
          const Lr = [],
            tr = new Map,
            pr = Math.min(16, rr.getParameter(ar.j.MAX_VERTEX_ATTRIBS));
          for (let sr = 0; sr < pr; sr++) {
            if (!rr.getVertexAttrib(sr, ar.j.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const pr = rr.getVertexAttrib(sr, ar.j.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Kr = rr.getVertexAttribOffset(sr, ar.j.VERTEX_ATTRIB_ARRAY_POINTER),
              Cr = rr.getVertexAttrib(sr, ar.j.VERTEX_ATTRIB_ARRAY_STRIDE),
              br = rr.getVertexAttrib(sr, ar.j.VERTEX_ATTRIB_ARRAY_SIZE),
              kr = rr.getVertexAttrib(sr, ar.j.VERTEX_ATTRIB_ARRAY_TYPE),
              Sr = "VERTEX_ATTRIB_ARRAY_INTEGER" in rr && rr.getVertexAttrib(sr, ar.j.VERTEX_ATTRIB_ARRAY_INTEGER),
              Rr = "VERTEX_ATTRIB_ARRAY_DIVISOR" in rr ? rr.getVertexAttrib(sr, ar.j.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            tr.set(sr, {
              buffer: pr,
              offset: Kr,
              stride: Cr
            }), Lr.push(`@${sr} buf#${(0,ar.F)(pr)} +${Kr} stride ${Cr} ${br}x0x${kr.toString(16)}${Sr?" int":""} div ${Rr}`)
          }
          return {
            lines: Lr,
            byLocation: tr
          }
        }(rr);
        if (kr.attributes = pr.lines, "inst" === tr.terrain) {
          const {
            group: sr,
            chunk: br
          } = function(rr, Lr, tr) {
            const pr = Lr.get(ar.c),
              sr = rr.getVertexAttrib(ar.c, ar.j.CURRENT_VERTEX_ATTRIB),
              Kr = pr ? `+${pr.offset}` : sr ? Array.from(sr).slice(0, 3).join(",") : "?";
            let Cr = tr.groups.get(Kr);
            return void 0 === Cr && (Cr = tr.groups.size, tr.groups.set(Kr, Cr)), {
              group: Cr,
              chunk: Kr
            }
          }(rr, pr.byLocation, Cr);
          kr.group = sr, kr.chunk = br;
          for (const rr of [ar.x, ar.l]) {
            var Sr;
            const Lr = null === (Sr = pr.byLocation.get(rr)) || void 0 === Sr ? void 0 : Sr.buffer;
            Lr && kr.pages.push({
              kind: "buf",
              buffer: Lr
            })
          }! function(rr, Lr, tr, pr, sr, Kr, Cr) {
            const br = pr.get(ar.x),
              kr = Cr.parts.get(Kr);
            if (void 0 === kr && Cr.parts.size >= ar.n) return;
            const Sr = Math.min(sr, ar.t, ar.o - (null !== kr && void 0 !== kr ? kr : 0));
            if (null === br || void 0 === br || !br.buffer || Sr <= 0) return;
            const Rr = cr(rr, Lr, tr);
            if (!Rr) return;
            const Nr = br.stride || 12,
              yr = Er(rr, br.buffer, br.offset, (Sr - 1) * Nr + 12),
              qr = new DataView(yr.buffer),
              Br = function(rr, Lr) {
                const tr = function(rr) {
                    const Lr = ir.get(rr);
                    if (void 0 !== Lr && (null === Lr || rr.isProgram(Lr))) return Lr;
                    ar.E.inProbe = !0;
                    let tr = null;
                    try {
                      tr = lr(rr, Yr, Fr, "fed", "the record feed")
                    } finally {
                      ar.E.inProbe = !1
                    }
                    return ir.set(rr, tr), tr
                  }(rr),
                  pr = tr ? Hr(rr, tr, Lr, (() => {
                    rr.drawArraysInstanced(ar.j.POINTS, 0, 1, Lr)
                  }), "decode probe input (the record feed)") : null;
                return pr ? new Uint32Array(pr.buffer) : null
              }(rr, Sr);
            Br || Cr.fed.failed++;
            const er = Hr(rr, Rr, 4 * Sr, (() => {
              rr.drawArraysInstanced(ar.j.POINTS, 0, 4, Sr)
            }));
            if (!er) return;
            Cr.parts.set(Kr, (null !== kr && void 0 !== kr ? kr : 0) + Sr);
            for (let ar = 0; ar < Sr; ar++) {
              const rr = ar * Nr,
                Lr = [qr.getUint32(rr, !0), qr.getUint32(rr + 4, !0), qr.getUint32(rr + 8, !0)],
                tr = Br ? [Br[3 * ar], Br[3 * ar + 1], Br[3 * ar + 2]] : Lr;
              Br && (Cr.fed.records++, tr.some(((rr, tr) => rr !== Lr[tr])) && (Cr.fed.differing++, Cr.fed.first.length < 8 && Cr.fed.first.push(`part ${Kr} instance ${ar}: fed ${tr.map(Wr).join(" ")} buffer ${Lr.map(Wr).join(" ")}`)));
              for (let pr = 0; pr < 4; pr++) {
                const rr = 3 * (4 * ar + pr);
                Cr.vertices.push({
                  record: tr,
                  slot: pr,
                  group: Kr,
                  gpu: [er[rr], er[rr + 1], er[rr + 2]]
                })
              }
            }
          }(rr, Lr, tr, pr.byLocation, Kr, sr, Cr)
        } else {
          const pr = nr(rr, Lr, 16),
            Kr = nr(rr, Lr, 8);
          for (const rr of [pr, Kr]) rr && kr.pages.push({
            kind: "tex",
            texture: rr
          });
          pr && function(rr, Lr, tr, pr, sr, Kr) {
            if (Kr.parts.size >= ar.n) return;
            const Cr = cr(rr, Lr, tr);
            if (!Cr) return;
            let br = 6 * ar.o;
            const kr = [];
            for (const [qr, Br] of sr) {
              const rr = Math.min(Br, br, Math.max(6, 6 * Math.floor(ar.o / sr.length)));
              rr > 0 && (kr.push([qr, rr]), br -= rr)
            }
            const Sr = kr.reduce(((rr, Lr) => {
                let [, tr] = Lr;
                return rr + tr
              }), 0),
              Rr = Hr(rr, Cr, Sr, (() => {
                for (const [Lr, tr] of kr) rr.drawArrays(ar.j.POINTS, Lr, tr)
              }));
            if (!Rr) return;
            let Nr = 0;
            for (const [qr, Br] of kr) {
              const Lr = Math.floor(qr / 6),
                tr = Math.floor((qr + Br - 1) / 6) - Lr + 1,
                sr = Dr(rr, pr, ar.g, Lr, tr);
              for (let rr = qr; rr < qr + Br; rr++, Nr++) {
                var yr;
                const tr = 4 * (Math.floor(rr / 6) - Lr),
                  pr = [sr[tr], sr[tr + 1], sr[tr + 2]];
                Kr.parts.set(sr[tr + 3], (null !== (yr = Kr.parts.get(sr[tr + 3])) && void 0 !== yr ? yr : 0) + (rr % 6 === 0 ? 1 : 0)), Kr.vertices.push({
                  record: pr,
                  slot: ar.d[rr % 6],
                  group: sr[tr + 3],
                  gpu: [Rr[3 * Nr], Rr[3 * Nr + 1], Rr[3 * Nr + 2]]
                })
              }
            }
          }(rr, Lr, tr, pr, sr, Cr)
        }
      } catch (Rr) {
        wr(`decode probe failed on program ${(0,ar.L)(tr)}: ${String(Rr)}`)
      }
    }

    function cr(rr, Lr, tr) {
      if (void 0 !== tr.probe) return tr.probe && fr(rr, Lr, tr.probe), tr.probe;
      tr.probe = null, ar.E.inProbe = !0;
      try {
        tr.probe = function(rr, Lr) {
          return lr(rr, (0, ar.K)(Lr.vertex), Lr.fragment, ar.q, `program ${(0,ar.L)(Lr)}'s twin`)
        }(rr, tr)
      } finally {
        ar.E.inProbe = !1
      }
      return tr.probe && fr(rr, Lr, tr.probe), tr.probe
    }

    function lr(rr, Lr, tr, pr, sr) {
      const Kr = [rr.createShader(ar.j.VERTEX_SHADER), rr.createShader(ar.j.FRAGMENT_SHADER)],
        Cr = rr.createProgram();
      if (!Cr || !Kr[0] || !Kr[1]) return null;
      rr.shaderSource(Kr[0], Lr), rr.shaderSource(Kr[1], tr);
      for (const kr of Kr) rr.compileShader(kr), rr.attachShader(Cr, kr);
      rr.transformFeedbackVaryings(Cr, [pr], ar.j.INTERLEAVED_ATTRIBS), rr.linkProgram(Cr);
      for (const kr of Kr) rr.deleteShader(kr);
      var br;
      return rr.getProgramParameter(Cr, ar.j.LINK_STATUS) ? Cr : (wr(`decode probe: ${sr} failed to link: ${jr(null!==(br=rr.getProgramInfoLog(Cr))&&void 0!==br?br:"",300)}`), rr.deleteProgram(Cr), null)
    }

    function fr(rr, Lr, tr) {
      const pr = rr.getProgramParameter(Lr, ar.j.ACTIVE_UNIFORM_BLOCKS);
      for (let br = 0; br < pr; br++) {
        const pr = rr.getActiveUniformBlockName(Lr, br),
          sr = null === pr ? ar.j.INVALID_INDEX : rr.getUniformBlockIndex(tr, pr);
        sr !== ar.j.INVALID_INDEX && rr.uniformBlockBinding(tr, sr, rr.getActiveUniformBlockParameter(Lr, br, ar.j.UNIFORM_BLOCK_BINDING))
      }
      const sr = rr.getParameter(ar.j.CURRENT_PROGRAM);
      rr.useProgram(tr);
      const Kr = rr.getProgramParameter(Lr, ar.j.ACTIVE_UNIFORMS),
        Cr = rr.getActiveUniforms(Lr, [...Array(Kr).keys()], ar.j.UNIFORM_BLOCK_INDEX);
      for (let br = 0; br < Kr; br++) {
        const pr = rr.getActiveUniform(Lr, br);
        if (!pr || -1 !== Cr[br]) continue;
        const sr = pr.name.replace(/\[0\]$/, "");
        for (let Kr = 0; Kr < pr.size; Kr++) {
          const Cr = pr.size > 1 ? `${sr}[${Kr}]` : pr.name,
            br = rr.getUniformLocation(Lr, Cr),
            kr = rr.getUniformLocation(tr, Cr);
          br && kr && ur(rr, kr, pr.type, rr.getUniform(Lr, br))
        }
      }
      rr.useProgram(sr)
    }

    function ur(rr, Lr, tr, pr) {
      const sr = ArrayBuffer.isView(pr) ? Array.from(pr) : [Number(pr)];
      switch (tr) {
        case ar.j.FLOAT:
          return void rr.uniform1f(Lr, sr[0]);
        case ar.j.FLOAT_VEC2:
          return void rr.uniform2fv(Lr, sr);
        case ar.j.FLOAT_VEC3:
          return void rr.uniform3fv(Lr, sr);
        case ar.j.FLOAT_VEC4:
          return void rr.uniform4fv(Lr, sr);
        case ar.j.FLOAT_MAT3:
          return void rr.uniformMatrix3fv(Lr, !1, sr);
        case ar.j.FLOAT_MAT4:
          return void rr.uniformMatrix4fv(Lr, !1, sr);
        case ar.j.UNSIGNED_INT:
          return void rr.uniform1ui(Lr, sr[0]);
        case ar.j.UNSIGNED_INT_VEC2:
          return void rr.uniform2uiv(Lr, sr);
        case ar.j.UNSIGNED_INT_VEC3:
          return void rr.uniform3uiv(Lr, sr);
        case ar.j.UNSIGNED_INT_VEC4:
          return void rr.uniform4uiv(Lr, sr);
        case ar.j.INT_VEC2:
          return void rr.uniform2iv(Lr, sr);
        case ar.j.INT_VEC3:
          return void rr.uniform3iv(Lr, sr);
        case ar.j.INT_VEC4:
          return void rr.uniform4iv(Lr, sr);
        default:
          rr.uniform1i(Lr, sr[0])
      }
    }

    function Hr(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Kr = rr.getParameter(ar.j.CURRENT_PROGRAM),
        Cr = rr.getParameter(ar.j.TRANSFORM_FEEDBACK_BINDING),
        br = rr.getParameter(ar.j.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        kr = rr.getParameter(ar.j.COPY_READ_BUFFER_BINDING),
        Sr = rr.isEnabled(ar.j.RASTERIZER_DISCARD),
        Rr = rr.createTransformFeedback(),
        Nr = rr.createBuffer();
      ar.E.inProbe = !0;
      try {
        const Kr = rr.getError();
        Kr !== ar.j.NO_ERROR && wr(`GL error 0x${Kr.toString(16)} pending before the decode probe (the renderer's)`), rr.useProgram(Lr), rr.bindTransformFeedback(ar.j.TRANSFORM_FEEDBACK, Rr), rr.bindBuffer(ar.j.TRANSFORM_FEEDBACK_BUFFER, Nr), rr.bufferData(ar.j.TRANSFORM_FEEDBACK_BUFFER, 12 * tr, ar.j.STREAM_READ), rr.bindBufferBase(ar.j.TRANSFORM_FEEDBACK_BUFFER, 0, Nr), rr.enable(ar.j.RASTERIZER_DISCARD), rr.beginTransformFeedback(ar.j.POINTS), pr(), rr.endTransformFeedback(), rr.bindBufferBase(ar.j.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const Cr = rr.getError();
        if (Cr !== ar.j.NO_ERROR) return wr(`${sr}: GL error 0x${Cr.toString(16)} on the feedback draw`), null;
        const br = new Float32Array(3 * tr);
        return rr.bindBuffer(ar.j.COPY_READ_BUFFER, Nr), rr.getBufferSubData(ar.j.COPY_READ_BUFFER, 0, br), br
      } finally {
        Sr || rr.disable(ar.j.RASTERIZER_DISCARD), rr.bindTransformFeedback(ar.j.TRANSFORM_FEEDBACK, Cr), rr.bindBuffer(ar.j.TRANSFORM_FEEDBACK_BUFFER, br), rr.bindBuffer(ar.j.COPY_READ_BUFFER, kr), rr.deleteTransformFeedback(Rr), rr.deleteBuffer(Nr), rr.useProgram(Kr), ar.E.inProbe = !1
      }
    }

    function Er(rr, Lr, tr, pr) {
      const sr = rr.getParameter(ar.j.COPY_READ_BUFFER_BINDING),
        Kr = new Uint8Array(pr);
      return rr.bindBuffer(ar.j.COPY_READ_BUFFER, Lr), rr.getBufferSubData(ar.j.COPY_READ_BUFFER, tr, Kr), rr.bindBuffer(ar.j.COPY_READ_BUFFER, sr), Kr
    }
    const Yr = `#version 300 es\nlayout(location = ${ar.x}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Fr = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      ir = new WeakMap;

    function nr(rr, Lr, tr) {
      const pr = rr.getProgramParameter(Lr, ar.j.ACTIVE_UNIFORMS),
        sr = rr.getParameter(ar.j.ACTIVE_TEXTURE);
      try {
        for (let sr = 0; sr < pr; sr++) {
          const pr = rr.getActiveUniform(Lr, sr);
          if ((null === pr || void 0 === pr ? void 0 : pr.type) !== ar.j.UNSIGNED_INT_SAMPLER_2D) continue;
          const Kr = rr.getUniformLocation(Lr, pr.name),
            Cr = Kr ? rr.getUniform(Lr, Kr) : -1;
          if (Cr < 0) continue;
          rr.activeTexture(ar.j.TEXTURE0 + Cr);
          const br = rr.getParameter(ar.j.TEXTURE_BINDING_2D);
          if (br && ar.D.get(br) === tr) return br
        }
        return null
      } finally {
        rr.activeTexture(sr)
      }
    }

    function Dr(rr, Lr, tr, pr, sr) {
      const Kr = new Uint32Array(4 * sr),
        Cr = rr.getParameter(ar.j.READ_FRAMEBUFFER_BINDING),
        br = rr.createFramebuffer();
      rr.bindFramebuffer(ar.j.READ_FRAMEBUFFER, br), rr.framebufferTexture2D(ar.j.READ_FRAMEBUFFER, ar.j.COLOR_ATTACHMENT0, ar.j.TEXTURE_2D, Lr, 0);
      try {
        let Lr = 0;
        for (; Lr < sr;) {
          const Cr = pr + Lr,
            br = Cr % tr,
            kr = Math.min(sr - Lr, tr - br);
          rr.readPixels(br, Math.floor(Cr / tr), kr, 1, ar.j.RGBA_INTEGER, ar.j.UNSIGNED_INT, Kr.subarray(4 * Lr, 4 * (Lr + kr))), Lr += kr
        }
      } finally {
        rr.bindFramebuffer(ar.j.READ_FRAMEBUFFER, Cr), rr.deleteFramebuffer(br)
      }
      return Kr
    }

    function Tr(rr, Lr, tr) {
      let pr = 0,
        sr = 0;
      for (let kr = 0; kr < Lr.bytes.length; kr += ar.k) {
        pr++;
        const rr = Math.min(kr + ar.k, Lr.bytes.length);
        qr(Lr.bytes.subarray(kr, rr)) !== qr(tr.subarray(kr, rr)) && sr++
      }
      const Kr = `${rr} ${Lr.bytes.length} B cpu ${qr(Lr.bytes).toString(16)} gpu ${qr(tr).toString(16)}, ${sr}/${pr} blocks differ${Lr.missed?`, ${Lr.missed} GPU-side writes uncopied`:""}`;
      if (0 === sr) return Kr;
      const {
        count: Cr,
        offsets: br
      } = function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const pr = Math.min(rr.length, Lr.length);
        let sr = Math.abs(rr.length - Lr.length);
        const Kr = [];
        for (let Cr = 0; Cr < pr; Cr++) rr[Cr] !== Lr[Cr] && (sr++, Kr.length < tr && Kr.push(Cr));
        return {
          count: sr,
          offsets: Kr
        }
      }(Lr.bytes, tr);
      return xr([`${Kr}: ${Cr} bytes differ`, ...br.map((rr => `  +${rr}: cpu ${Br(Lr.bytes,rr)} | gpu ${Br(tr,rr)}`))].join("\n")), `${Kr}: ${Cr} bytes differ, first at ${br.join(", ")} (context in the saved file)`
    }

    function Jr(rr) {
      if (0 === rr.vertices.length) return void wr(`decode probe (${rr.reason}): no terrain draw probed (${rr.draws.length} seen)`);
      const Lr = function(rr) {
          const Lr = new Map;
          for (const pr of rr) {
            const rr = Lr.get(pr.group);
            rr ? rr.push(pr) : Lr.set(pr.group, [pr])
          }
          const tr = {
            vertices: rr.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [pr, sr] of Lr) {
            const rr = new Map,
              Lr = sr.map((Lr => {
                const tr = Rr(Lr.record, Lr.slot),
                  pr = [Lr.gpu[0] - tr[0], Lr.gpu[1] - tr[1], Lr.gpu[2] - tr[2]],
                  sr = pr.map((rr => Math.round(64 * rr))).join(","),
                  Kr = rr.get(sr);
                return Kr ? Kr.count++ : rr.set(sr, {
                  count: 1,
                  offset: pr
                }), tr
              }));
            let Kr = [0, 0, 0],
              Cr = 0;
            for (const tr of rr.values()) tr.count > Cr && (Cr = tr.count, Kr = tr.offset);
            tr.translations.set(pr, Kr), sr.forEach(((rr, pr) => {
              var sr;
              const Cr = [Lr[pr][0] + Kr[0], Lr[pr][1] + Kr[1], Lr[pr][2] + Kr[2]];
              if (Cr.every(((Lr, tr) => {
                  return pr = rr.gpu[tr], sr = Lr, Math.abs(pr - sr) <= Math.max(.001, 1e-6 * Math.abs(sr));
                  var pr, sr
                }))) return;
              tr.mismatches++, tr.byDirection[br(rr.record[2])]++, tr.byDiagonal[kr(rr.record[2])]++;
              const Sr = Nr(rr.record);
              tr.byBand[Sr] = (null !== (sr = tr.byBand[Sr]) && void 0 !== sr ? sr : 0) + 1, tr.first.length < yr && tr.first.push({
                ...rr,
                expected: Cr
              })
            }))
          }
          return tr
        }(rr.vertices),
        tr = Lr.byDirection.map(((rr, Lr) => rr ? `${Cr[Lr]} ${rr}` : "")).filter(Boolean).join(" "),
        pr = Object.entries(Lr.byBand).map((rr => {
          let [Lr, tr] = rr;
          return `${Lr}: ${tr}`
        })).join(" ");
      if (wr(`decode probe (${rr.reason}): ${Lr.mismatches}/${Lr.vertices} vertices differ from the CPU decode over ${rr.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (Lr.mismatches ? ` by direction [${tr}] diagonal [0: ${Lr.byDiagonal[0]} 1: ${Lr.byDiagonal[1]}] extent [${pr}]` : "")), rr.fed.records > 0 || rr.fed.failed > 0) {
        wr(`decode probe input: ${rr.fed.differing}/${rr.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (rr.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (rr.fed.failed ? `; the feed failed on ${rr.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const Lr of rr.fed.first) wr(`  ${Lr}`)
      }
      for (const sr of Lr.first) {
        const [rr, Lr, tr] = sr.record;
        wr(`  mismatch part ${sr.group} r0 ${rr.toString(16)} r1 ${Lr.toString(16)} r2 ${tr.toString(16)} slot ${sr.slot} (${Cr[br(tr)]}): expected ${sr.expected.map(Pr).join(",")} gpu ${sr.gpu.map(Pr).join(",")}`)
      }
      xr(`decode probe translations: ${[...Lr.translations].map((rr=>{let[Lr,tr]=rr;return`${Lr}: ${tr.map(Pr).join(",")}`})).join("; ")}`)
    }

    function Wr(rr) {
      return rr.toString(16)
    }

    function Pr(rr) {
      return Number.isInteger(rr) ? String(rr) : rr.toFixed(3)
    }

    function or(rr) {
      return null !== ar.E.pendingCheck ? Promise.resolve() : new Promise((Lr => {
        let tr = !1;
        const pr = {
          reason: rr,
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
        ar.E.pendingCheck = pr;
        const sr = () => {
            ar.E.pendingCheck = null;
            try {
              ! function(rr) {
                wr(`draw ranges (${rr.reason}): ${rr.terrainDraws} terrain draws in the frame, the first ${rr.draws.length} here`);
                for (const Lr of rr.draws) {
                  const rr = Lr.Ye.slice(0, 8).map((rr => {
                      let [Lr, tr] = rr;
                      return `${Lr}+${tr}`
                    })).join(" "),
                    tr = Lr.Ye.length > 8 ? ` (+${Lr.Ye.length-8} ranges)` : "";
                  wr(`  ${(0,ar.L)(Lr.program)} ${Lr.program.terrain} ${Lr.call} ${rr}${tr} x${Lr.instances}${Lr.group>=0?` part ${Lr.group} chunk ${Lr.chunk}`:""} | ${Lr.attributes.join(" | ")}`)
                }
              }(pr), Jr(pr);
              pr.draws.some((rr => "undefined" !== typeof WebGL2RenderingContext && rr.gl instanceof WebGL2RenderingContext)) || 0 === pr.draws.length ? function(rr) {
                const Lr = [],
                  tr = new Map;
                for (const pr of rr)
                  if ("undefined" !== typeof WebGL2RenderingContext && pr.gl instanceof WebGL2RenderingContext)
                    for (const rr of pr.pages) tr.set("buf" === rr.kind ? rr.buffer : rr.texture, {
                      page: rr,
                      gl: pr.gl
                    });
                for (const [pr, {
                    page: sr,
                    gl: Kr
                  }] of tr) {
                  const rr = ar.N.get(pr);
                  if (!rr) {
                    Lr.push(`${sr.kind}#${(0,ar.F)(pr)}: no CPU copy (${ar.E.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === sr.kind) {
                    Lr.push(Tr(`buf#${rr.id}`, rr, Er(Kr, sr.buffer, 0, rr.bytes.length)));
                    continue
                  }
                  const tr = Dr(Kr, sr.texture, rr.width, 0, rr.width * rr.height),
                    Cr = 16 === rr.texelBytes ? new Uint8Array(tr.buffer) : new Uint8Array(new Uint16Array(tr).buffer);
                  Lr.push(Tr(`tex#${rr.id} (${16===rr.texelBytes?"records":"light"})`, rr, Cr))
                }
                for (const pr of Lr) wr(`page readback ${pr}`)
              }(pr.draws) : wr("page readback: none on WebGL1 (no buffer readback)")
            } catch (rr) {
              wr(`check failed: ${String(rr)}`)
            }
            Lr()
          },
          Kr = () => {
            if (pr.draws.length > 0 && !tr) return tr = !0, void setTimeout(sr, 0);
            tr || requestAnimationFrame(Kr)
          };
        requestAnimationFrame(Kr), setTimeout((() => {
          tr || (tr = !0, sr())
        }), 5e3)
      }))
    }
    var Or = tr(5937);
    let Ar = !1;
    const dr = new WeakMap,
      Ir = new WeakMap,
      Xr = new WeakMap,
      Mr = {
        gl: 0,
        lost: 0
      };
    let hr = {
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
      mr = {
        buffer: 0,
        texture: 0
      },
      Gr = 0;

    function Qr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (rr instanceof ArrayBuffer) return new Uint8Array(rr, Lr, tr || void 0);
      if (!ArrayBuffer.isView(rr)) return null;
      const pr = "BYTES_PER_ELEMENT" in rr ? rr.BYTES_PER_ELEMENT : 1,
        sr = rr.byteOffset + Lr * pr,
        Kr = tr ? tr * pr : rr.byteLength - Lr * pr;
      return new Uint8Array(rr.buffer, sr, Math.max(0, Kr))
    }

    function Vr(rr, Lr) {
      const tr = function(rr) {
        switch (rr) {
          case ar.j.ARRAY_BUFFER:
            return ar.j.ARRAY_BUFFER_BINDING;
          case ar.j.ELEMENT_ARRAY_BUFFER:
            return ar.j.ELEMENT_ARRAY_BUFFER_BINDING;
          case ar.j.COPY_READ_BUFFER:
            return ar.j.COPY_READ_BUFFER_BINDING;
          case ar.j.COPY_WRITE_BUFFER:
            return ar.j.COPY_WRITE_BUFFER_BINDING;
          case ar.j.UNIFORM_BUFFER:
            return ar.j.UNIFORM_BUFFER_BINDING;
          case ar.j.PIXEL_UNPACK_BUFFER:
            return ar.j.PIXEL_UNPACK_BUFFER_BINDING;
          case ar.j.TRANSFORM_FEEDBACK_BUFFER:
            return ar.j.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(Lr);
      return tr ? rr.getParameter(tr) : null
    }

    function zr(rr) {
      const Lr = ar.N.get(rr);
      Lr && (ar.E.shadowBytes -= Lr.bytes.length, ar.N.delete(rr))
    }

    function Ur(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      zr(rr), ar.E.shadowBytes + Lr > ar.z ? ar.E.uncopied++ : (ar.E.shadowBytes += Lr, ar.N.set(rr, {
        id: (0, ar.F)(rr),
        bytes: new Uint8Array(Lr),
        width: tr,
        height: pr,
        texelBytes: sr,
        missed: 0
      }))
    }

    function rL(rr, Lr) {
      for (const tr of ["deleteBuffer", "deleteTexture"])(0, Or.l)(rr, tr, (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return tr[0] && zr(tr[0]), (0, Or.j)(rr, this, tr)
      }));
      (0, Or.l)(rr, "shaderSource", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return tr[0] && "string" === typeof tr[1] && dr.set(tr[0], tr[1]), (0, Or.j)(rr, this, tr)
      })), (0, Or.l)(rr, "attachShader", (rr => function() {
        for (var Lr, tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        const Kr = pr[0],
          Cr = null !== (Lr = Ir.get(Kr)) && void 0 !== Lr ? Lr : [];
        return Cr.push(pr[1]), Ir.set(Kr, Cr), (0, Or.j)(rr, this, pr)
      })), (0, Or.l)(rr, "linkProgram", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = (0, Or.j)(rr, this, tr);
        return ar.E.inProbe || function(rr, Lr) {
          var tr, pr, sr;
          "undefined" !== typeof HTMLCanvasElement && rr.canvas instanceof HTMLCanvasElement && function(rr) {
            if (CL.has(rr)) return;
            CL.add(rr);
            for (const Lr of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) rr.addEventListener(Lr, (rr => {
              Mr.lost < Or.e && (Mr.lost++, wr(`${Lr}${"statusMessage"in rr?`: ${String(rr.statusMessage)}`:""}`))
            }))
          }(rr.canvas);
          ar.E.context ??= rr;
          const Kr = null !== (tr = Ir.get(Lr)) && void 0 !== tr ? tr : [];
          let Cr = "",
            br = "";
          for (const Rr of Kr) {
            var kr;
            const rr = null !== (kr = dr.get(Rr)) && void 0 !== kr ? kr : "";
            /\bgl_Position\b/.test(rr) ? Cr = rr : br = rr
          }
          const Sr = {
            id: (0, ar.F)(Lr),
            name: null !== (pr = null === (sr = ar.w.exec(Cr)) || void 0 === sr ? void 0 : sr[1]) && void 0 !== pr ? pr : null,
            gl: rr,
            vertex: Cr,
            fragment: br,
            terrain: tL(Cr),
            checked: !1,
            firstDraw: !1
          };
          if (Xr.set(Lr, Sr), ar.G.push([Lr, Sr]), null !== Sr.terrain) {
            const Lr = Kr.map((Lr => {
              var tr;
              return null !== (tr = rr.getShaderInfoLog(Lr)) && void 0 !== tr ? tr : ""
            })).filter((rr => "" !== rr.trim()));
            Lr.length > 0 && xr(`program ${(0,ar.L)(Sr)} (${Sr.terrain}) shader logs:\n${jr(Lr.join("\n"))}`)
          }
        }(this, tr[0]), sr
      })), (0, Or.l)(rr, "bufferData", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = (0, Or.j)(rr, this, tr);
        if (!ar.E.inProbe) {
          const rr = Vr(this, tr[0]);
          if (rr) {
            var Kr, Cr, br;
            const Lr = "number" === typeof tr[1] ? null : Qr(tr[1], null !== (Kr = tr[3]) && void 0 !== Kr ? Kr : 0, null !== (Cr = tr[4]) && void 0 !== Cr ? Cr : 0);
            var kr;
            if (Ur(rr, "number" === typeof tr[1] ? tr[1] : null !== (br = null === Lr || void 0 === Lr ? void 0 : Lr.length) && void 0 !== br ? br : 0), Lr) null === (kr = ar.N.get(rr)) || void 0 === kr || kr.bytes.set(Lr)
          }
        }
        return sr
      })), (0, Or.l)(rr, "bufferSubData", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = (0, Or.j)(rr, this, tr);
        if (!ar.E.inProbe) {
          var Kr, Cr;
          const rr = Vr(this, tr[0]),
            Lr = rr ? ar.N.get(rr) : void 0,
            pr = Qr(tr[2], null !== (Kr = tr[3]) && void 0 !== Kr ? Kr : 0, null !== (Cr = tr[4]) && void 0 !== Cr ? Cr : 0);
          if (Lr && pr) {
            const rr = tr[1];
            Lr.bytes.set(pr.subarray(0, Math.max(0, Lr.bytes.length - rr)), rr), LL("buffer", Lr, rr, pr.length)
          }
        }
        return sr
      })), Lr && ((0, Or.l)(rr, "copyBufferSubData", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = (0, Or.j)(rr, this, tr);
        if (!ar.E.inProbe) {
          const [rr, Lr, pr, sr, Kr] = tr, Cr = Vr(this, rr), br = Vr(this, Lr), kr = Cr ? ar.N.get(Cr) : void 0, Sr = br ? ar.N.get(br) : void 0;
          Sr && (kr ? Sr.bytes.set(kr.bytes.slice(pr, pr + Kr), sr) : Sr.missed++)
        }
        return sr
      })), (0, Or.l)(rr, "texStorage2D", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = (0, Or.j)(rr, this, tr),
          [, , Kr, Cr, br] = tr;
        if (!ar.E.inProbe && (Kr === ar.j.RGBA32UI || Kr === ar.j.RGBA16UI)) {
          const rr = this.getParameter(ar.j.TEXTURE_BINDING_2D),
            Lr = Kr === ar.j.RGBA32UI ? 16 : 8;
          rr && (ar.D.set(rr, Lr), Ur(rr, Cr * br * Lr, Cr, br, Lr))
        }
        return sr
      })), (0, Or.l)(rr, "texSubImage2D", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = (0, Or.j)(rr, this, tr);
        return !ar.E.inProbe && tr.length >= 9 && tr[0] === ar.j.TEXTURE_2D && 0 === tr[1] && function(rr, Lr) {
          var tr;
          const pr = rr.getParameter(ar.j.TEXTURE_BINDING_2D),
            sr = pr ? ar.N.get(pr) : void 0;
          if (!sr) return;
          const [, , Kr, Cr, br, kr] = Lr;
          let Sr = Qr(Lr[8], null !== (tr = Lr[9]) && void 0 !== tr ? tr : 0);
          if (null === Sr && "number" === typeof Lr[8]) {
            const tr = Vr(rr, ar.j.PIXEL_UNPACK_BUFFER),
              pr = tr ? ar.N.get(tr) : void 0;
            Sr = pr ? pr.bytes.subarray(Lr[8]) : null
          }
          if (null === Sr) return void sr.missed++;
          const Rr = rr.getParameter(ar.j.UNPACK_ROW_LENGTH) || br,
            Nr = rr.getParameter(ar.j.UNPACK_SKIP_ROWS),
            yr = rr.getParameter(ar.j.UNPACK_SKIP_PIXELS),
            qr = sr.texelBytes;
          for (let Br = 0; Br < kr; Br++) {
            const rr = ((Nr + Br) * Rr + yr) * qr,
              Lr = ((Cr + Br) * sr.width + Kr) * qr;
            sr.bytes.set(Sr.subarray(rr, rr + br * qr), Lr)
          }
          LL("texture", sr, (Cr * sr.width + Kr) * qr, br * kr * qr)
        }(this, tr), sr
      })), (0, Or.l)(rr, "copyTexSubImage2D", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = tr[0] === ar.j.TEXTURE_2D ? this.getParameter(ar.j.TEXTURE_BINDING_2D) : null,
          Kr = sr ? ar.N.get(sr) : void 0;
        return Kr && Kr.missed++, (0, Or.j)(rr, this, tr)
      })));
      for (const tr of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Or.l)(rr, tr, (rr => function() {
        for (var Lr = arguments.length, pr = new Array(Lr), sr = 0; sr < Lr; sr++) pr[sr] = arguments[sr];
        const Kr = (0, Or.j)(rr, this, pr);
        return ar.E.inProbe || sL(this, tr, pr), Kr
      }));
      (0, Or.l)(rr, "getExtension", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        const sr = (0, Or.j)(rr, this, tr);
        return sr && "object" === typeof sr && function(rr, Lr, tr) {
          const pr = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(Lr in pr) || tr.bloxdRenderDebug) return;
          tr.bloxdRenderDebug = !0;
          for (const sr of pr[Lr]) {
            const Lr = tr[sr];
            "function" === typeof Lr && (tr[sr] = function() {
              for (var pr = arguments.length, Kr = new Array(pr), Cr = 0; Cr < pr; Cr++) Kr[Cr] = arguments[Cr];
              const br = (0, Or.j)(Lr, tr, Kr);
              return ar.E.inProbe || sL(rr, sr, Kr), br
            })
          }
        }(this, tr[0], sr), sr
      }))
    }

    function LL(rr, Lr, tr, pr) {
      mr[rr] += pr, Gr < 32 && Lr.bytes.length >= 1 << 20 && (Gr++, xr(`upload ${rr} #${Lr.id} +${tr} ${pr} B`))
    }

    function tL(rr) {
      if (!rr.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(rr) || /in uvec3 _p2vs_location0\b/.test(rr) ? "inst" : "tex"
    }

    function pL(rr, Lr, tr) {
      var pr;
      if (tr.checked) return;
      tr.checked = !0;
      const sr = rr.getProgramParameter(Lr, ar.j.LINK_STATUS),
        Kr = (null !== (pr = rr.getProgramInfoLog(Lr)) && void 0 !== pr ? pr : "").trim();
      var Cr;
      null === tr.terrain && sr || (wr(`program ${(0,ar.L)(tr)} ${null!==(Cr=tr.terrain)&&void 0!==Cr?Cr:"other"} link ${sr?"ok":"FAILED"}${Kr?`: ${jr(Kr,300)}`:""}`), Kr && xr(`program ${(0,ar.L)(tr)} link log:\n${jr(Kr)}`))
    }

    function sL(rr, Lr, tr) {
      var pr;
      const sr = rr.getParameter(ar.j.CURRENT_PROGRAM),
        Kr = sr ? Xr.get(sr) : void 0;
      if (!sr || !Kr) return;
      const Cr = null !== (pr = Kr.terrain) && void 0 !== pr ? pr : "other",
        {
          Ye: br,
          instances: kr
        } = function(rr, Lr) {
          switch (rr) {
            case "drawArrays":
              return {
                Ye: [
                  [Lr[1], Lr[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                Ye: [
                  [Lr[1], Lr[2]]
                ], instances: Lr[3]
              };
            case "drawElements":
              return {
                Ye: [
                  [0, Lr[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                Ye: [
                  [0, Lr[1]]
                ], instances: Lr[4]
              };
            case "multiDrawArraysWEBGL": {
              const rr = Lr[1],
                tr = Lr[3],
                pr = Lr[2],
                sr = Lr[4],
                Kr = [];
              for (let Cr = 0; Cr < Lr[5]; Cr++) Kr.push([rr[pr + Cr], tr[sr + Cr]]);
              return {
                Ye: Kr,
                instances: 1
              }
            }
            default:
              return {
                Ye: [], instances: 0
              }
          }
        }(Lr, tr),
        Sr = "inst" === Kr.terrain ? kr : br.reduce(((rr, Lr) => {
          let [, tr] = Lr;
          return rr + tr
        }), 0) / 6;
      if (hr[Cr].draws++, hr[Cr].faces += Sr, null === Kr.terrain) return;
      if (ar.E.context = rr, !Kr.firstDraw) {
        Kr.firstDraw = !0, pL(rr, sr, Kr), KL || (KL = !0, wr(function(rr) {
          var Lr;
          const tr = rr.getParameter(ar.j.DEPTH_FUNC),
            pr = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let sr = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in rr && rr.getParameter(ar.j.DRAW_FRAMEBUFFER_BINDING)) {
            const Lr = rr;
            sr = Lr.getFramebufferAttachmentParameter(ar.j.DRAW_FRAMEBUFFER, ar.j.DEPTH_ATTACHMENT, ar.j.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(Lr.getFramebufferAttachmentParameter(ar.j.DRAW_FRAMEBUFFER,ar.j.DEPTH_ATTACHMENT,ar.j.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(Lr.getFramebufferAttachmentParameter(ar.j.DRAW_FRAMEBUFFER,ar.j.DEPTH_ATTACHMENT,ar.j.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Kr = rr.getParameter(ar.j.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(Lr=pr[tr])&&void 0!==Lr?Lr:`0x${tr.toString(16)}`} clear ${Kr}${516===tr||518===tr?" (reverse-Z)":""}, samples ${String(rr.getParameter(ar.j.SAMPLES))}, ${sr}`
        }(rr)));
        const tr = rr.getError();
        tr !== ar.j.NO_ERROR && Mr.gl < Or.e && (Mr.gl++, wr(`GL error 0x${tr.toString(16)} after program ${(0,ar.L)(Kr)}'s first terrain draw (${Lr})`))
      }
      const Rr = ar.E.pendingCheck;
      null !== Rr && (Rr.terrainDraws++, Rr.draws.length < Or.g && gr(rr, sr, Kr, Lr, br, kr))
    }
    let KL = !1;
    const CL = new WeakSet;
    var bL = tr(5641),
      kL = tr(5945);
    const SL = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let RL = !1;
    const NL = new WeakSet,
      yL = new WeakMap,
      qL = new WeakMap,
      BL = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let aL = 0,
      eL = !1,
      ZL = null,
      vL = {
        draws: 0,
        faces: 0
      };

    function wL(rr) {
      const Lr = globalThis[rr];
      return null === Lr || void 0 === Lr ? void 0 : Lr.prototype
    }

    function xL(rr) {
      return rr && "function" === typeof rr[Symbol.iterator] ? [...rr].sort().join(" ") : ""
    }

    function jL(rr, Lr) {
      const tr = null !== rr && void 0 !== rr ? rr : {},
        pr = null !== Lr && void 0 !== Lr ? Lr : Object.keys(Object.getPrototypeOf(tr)).concat(Object.keys(tr));
      return [...new Set(pr)].filter((rr => "number" === typeof tr[rr])).map((rr => `${rr} ${String(tr[rr])}`)).join(", ")
    }

    function gL(rr, Lr) {
      var tr;
      const pr = null !== (tr = Lr.vertex) && void 0 !== tr ? tr : {};
      if (pr.module && NL.has(pr.module)) {
        var sr;
        const tr = String(null !== (sr = pr.entryPoint) && void 0 !== sr ? sr : "");
        if (tr.startsWith("vs_packed") && yL.set(rr, tr), !eL) {
          var Kr, Cr, br, kr, Sr;
          eL = !0;
          const rr = null !== (Kr = Lr.depthStencil) && void 0 !== Kr ? Kr : {},
            pr = null !== (Cr = Lr.multisample) && void 0 !== Cr ? Cr : {},
            sr = String(null !== (br = rr.depthCompare) && void 0 !== br ? br : "");
          wr(`WebGPU terrain pipeline ${tr}: depth ${String(null!==(kr=rr.format)&&void 0!==kr?kr:"none")} ${sr}${sr.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Sr=pr.count)&&void 0!==Sr?Sr:1)}`)
        }
      }
    }

    function cL(rr) {
      (0, Or.l)(rr, "setPipeline", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return qL.set(this, tr[0]), (0, Or.j)(rr, this, tr)
      }));
      for (const Lr of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Or.l)(rr, Lr, (rr => function() {
        const tr = qL.get(this),
          pr = tr ? yL.get(tr) : void 0;
        for (var sr = arguments.length, Kr = new Array(sr), Cr = 0; Cr < sr; Cr++) Kr[Cr] = arguments[Cr];
        return void 0 !== pr && lL(Lr, pr, Kr), (0, Or.j)(rr, this, Kr)
      }))
    }

    function lL(rr, Lr, tr) {
      var pr;
      (vL.draws++, "draw" === rr || "drawIndexed" === rr) && (vL.faces += tr[0] * (null !== (pr = tr[1]) && void 0 !== pr ? pr : 1) / 6);
      if (null !== ZL && ZL.length < Or.g) {
        const pr = ("draw" === rr ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === rr ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((Lr, pr) => {
          const sr = rr.endsWith("Indirect") ? tr[1] : tr[pr];
          return `${Lr} ${String(null!==sr&&void 0!==sr?sr:"instances"===Lr?1:0)}`
        }));
        ZL.push(`  ${Lr} ${rr} ${pr.join(" ")}`)
      }
    }

    function fL() {
      if (RL || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      RL = !0, (0, Or.l)(wL("GPU"), "requestAdapter", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return (0, Or.j)(rr, this, tr).then((rr => {
          var Lr;
          rr ? function(rr) {
            var Lr;
            const tr = null !== (Lr = rr.info) && void 0 !== Lr ? Lr : {};
            wr(`WebGPU adapter ${["vendor","architecture","device","description"].map((rr=>{var Lr;return`${rr} "${String(null!==(Lr=tr[rr])&&void 0!==Lr?Lr:"")}"`})).join(" ")}${rr.isFallbackAdapter?" (fallback)":""}`), wr(`WebGPU adapter features ${xL(rr.features)}`), wr(`WebGPU adapter limits ${jL(rr.limits,SL)}`), xr(`WebGPU adapter all limits ${jL(rr.limits,null)}`)
          }(rr) : wr(`WebGPU requestAdapter(${JSON.stringify(null!==(Lr=tr[0])&&void 0!==Lr?Lr:{})}) gave none`);
          return rr
        }))
      })), (0, Or.l)(wL("GPUAdapter"), "requestDevice", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return (0, Or.j)(rr, this, tr).then((rr => (function(rr) {
          wr(`WebGPU device features ${xL(rr.features)}`), wr(`WebGPU device limits ${jL(rr.limits,SL)}`), rr.addEventListener("uncapturederror", (rr => {
            if (BL.uncaptured < Or.e) {
              var Lr, tr, pr;
              BL.uncaptured++;
              const sr = rr.error;
              wr(`WebGPU uncaptured ${null!==(Lr=null===sr||void 0===sr||null===(tr=sr.constructor)||void 0===tr?void 0:tr.name)&&void 0!==Lr?Lr:"error"}: ${jr(String(null!==(pr=null===sr||void 0===sr?void 0:sr.message)&&void 0!==pr?pr:""),600)}`)
            }
          }));
          const Lr = rr.lost;
          null === Lr || void 0 === Lr || Lr.then((rr => {
            var Lr;
            wr(`WebGPU device lost (${String(rr.reason)}): ${jr(String(null!==(Lr=rr.message)&&void 0!==Lr?Lr:""),600)}`)
          }))
        }(rr), rr)), (rr => {
          throw wr(`WebGPU requestDevice failed: ${String(rr)}`), rr
        }))
      }));
      const rr = wL("GPUDevice");
      (0, Or.l)(rr, "createShaderModule", (rr => function() {
        for (var Lr, tr, pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
        const Cr = (0, Or.j)(rr, this, sr);
        return function(rr, Lr) {
          const tr = Lr.includes("decodeQuad");
          tr && NL.add(rr);
          const pr = rr.getCompilationInfo;
          null === pr || void 0 === pr || pr.call(rr).then((rr => {
            if (0 === rr.messages.length && !tr) return;
            const Lr = {};
            for (const tr of rr.messages) {
              var pr;
              Lr[String(tr.type)] = (null !== (pr = Lr[String(tr.type)]) && void 0 !== pr ? pr : 0) + 1
            }
            const sr = rr.messages.map((rr => `${String(rr.type)} ${String(rr.lineNum)}:${String(rr.linePos)} ${String(rr.message)}`)).join("\n");
            BL.compile < Or.e && (BL.compile++, wr(`WebGPU ${tr?"terrain ":""}shader module compiled: ${JSON.stringify(Lr)}${sr?` first: ${jr(sr.split("\n")[0],300)}`:""}`)), sr && xr(`WebGPU shader module messages:\n${jr(sr)}`)
          }))
        }(Cr, String(null !== (Lr = (null !== (tr = sr[0]) && void 0 !== tr ? tr : {}).code) && void 0 !== Lr ? Lr : "")), Cr
      })), (0, Or.l)(rr, "createRenderPipeline", (rr => function() {
        for (var Lr, tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        const Kr = (0, Or.j)(rr, this, pr);
        return gL(Kr, null !== (Lr = pr[0]) && void 0 !== Lr ? Lr : {}), Kr
      })), (0, Or.l)(rr, "createRenderPipelineAsync", (rr => function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return (0, Or.j)(rr, this, tr).then((rr => {
          var Lr;
          return gL(rr, null !== (Lr = tr[0]) && void 0 !== Lr ? Lr : {}), rr
        }), (rr => {
          var Lr;
          throw function(rr, Lr) {
            var tr, pr, sr;
            if (BL.rejected >= Or.e) return;
            BL.rejected++;
            const {
              reason: Kr,
              message: Cr
            } = null !== Lr && void 0 !== Lr ? Lr : {}, br = String(null !== (tr = (null !== (pr = rr.vertex) && void 0 !== pr ? pr : {}).entryPoint) && void 0 !== tr ? tr : "");
            wr(`WebGPU pipeline "${String(null!==(sr=rr.label)&&void 0!==sr?sr:"")}" ${br} rejected (${String(null!==Kr&&void 0!==Kr?Kr:"no reason")}): ${jr(String(null!==Cr&&void 0!==Cr?Cr:Lr),600)}`)
          }(null !== (Lr = tr[0]) && void 0 !== Lr ? Lr : {}, rr), rr
        }))
      })), (0, Or.l)(wL("GPUCanvasContext"), "configure", (rr => function() {
        for (var Lr, tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
        const Kr = null !== (Lr = pr[0]) && void 0 !== Lr ? Lr : {};
        var Cr, br;
        aL++ < 3 && wr(`WebGPU canvas ${String(Kr.format)} ${String(null!==(Cr=Kr.colorSpace)&&void 0!==Cr?Cr:"srgb")} alpha ${String(null!==(br=Kr.alphaMode)&&void 0!==br?br:"opaque")}`);
        return (0, Or.j)(rr, this, pr)
      })), cL(wL("GPURenderPassEncoder")), cL(wL("GPURenderBundleEncoder"))
    }
    const uL = 1e4,
      HL = 6e4,
      EL = 5e3,
      YL = 3e3,
      FL = 100;
    let iL = null,
      nL = !1,
      DL = {
        ...bL.c
      },
      TL = !1,
      JL = null,
      WL = 0,
      PL = () => {};
    const oL = new Promise((rr => {
      PL = rr
    }));

    function OL() {
      var rr;
      nL || (nL = !0, DL = Object.assign(window.bloxdRenderDebug ??= {
        ...bL.c
      }, {
        faceCull: "0" === (0, Kr.r)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (rr = (0, Kr.r)("adrenoProbe")) && void 0 !== rr ? rr : ""
      }), wr("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Ar || "undefined" === typeof window || (Ar = !0, "undefined" !== typeof WebGL2RenderingContext && rL(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && rL(WebGLRenderingContext.prototype, !1)), fL(), (0, Kr.e)("renderProbe", (() => {
        hL("console")
      })), XL(), setInterval(GL, EL))
    }

    function AL(rr) {
      var Lr, tr;
      OL(), iL = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.backend) && void 0 !== Lr ? Lr : null;
      const pr = `, renderer param ${null!==(tr=(0,Kr.r)("renderer"))&&void 0!==tr?tr:"none"}, faceCull ${"0"===DL.faceCull?"off (whole parts)":"on"}, adrenoProbe ${DL.adrenoProbe||"none"}`;
      wr(`${(0,kL.e)(rr)}${null===rr?"":pr}`)
    }

    function dL() {
      const rr = performance.now(),
        Lr = IL(oL, uL, HL).then((Lr => hL(`${Math.round((performance.now()-rr)/1e3)} s after playable${Lr?"":", no terrain drawn yet"}`)));
      (0, sr.e)(wr, (async () => {
        await Lr, await JL
      }))
    }
    async function IL(rr, Lr, tr) {
      const sr = (0, pr.c)(tr).then((() => !1));
      return await (0, pr.c)(Lr), Promise.race([rr.then((() => !0)), sr])
    }

    function XL() {
      requestAnimationFrame((() => {
        WL++, XL()
      }))
    }

    function ML() {
      var rr, Lr, tr;
      if (TL) return;
      (TL = !0, wr(`renderer caps ${null!==(rr=DL.caps)&&void 0!==rr?rr:"(not noted)"}; terrain fetch ${null!==(Lr=DL.fetch)&&void 0!==Lr?Lr:"(not noted)"}`), DL.adrenoProbe) && wr(`adrenoProbe ${DL.adrenoProbe} asked; in force (storage fetch only): ${null!==(tr=DL.probe)&&void 0!==tr?tr:"(not noted)"}`);
      const pr = ar.E.context;
      if (pr) {
        for (const rr of function(rr) {
            var Lr;
            const tr = [],
              pr = rr.getExtension("WEBGL_debug_renderer_info"),
              sr = pr ? rr.getParameter(pr.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Kr = pr ? rr.getParameter(pr.UNMASKED_RENDERER_WEBGL) : "(masked)";
            tr.push(`GL ${String(rr.getParameter(rr.VERSION))} | ${String(rr.getParameter(rr.SHADING_LANGUAGE_VERSION))} | ${String(rr.getParameter(rr.VENDOR))} / ${String(rr.getParameter(rr.RENDERER))}`), tr.push(`GL unmasked ${sr} / ${Kr}`);
            const Cr = [
              ["MAX_TEXTURE_SIZE", rr.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", rr.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", rr.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", rr.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", rr.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", rr.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", rr.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in rr && Cr.push(["MAX_UNIFORM_BLOCK_SIZE", rr.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", rr.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", rr.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", rr.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), tr.push(`GL limits ${Cr.map((Lr=>{let[tr,pr]=Lr;return`${tr} ${String(rr.getParameter(pr))}`})).join(", ")}`);
            const br = (Lr, tr) => {
              const pr = rr.getShaderPrecisionFormat(Lr, rr.HIGH_FLOAT),
                sr = rr.getShaderPrecisionFormat(Lr, rr.HIGH_INT);
              return `${tr} highp float ${pr?`${pr.rangeMin}/${pr.rangeMax}/${pr.precision}`:"?"} int ${sr?`${sr.rangeMin}/${sr.rangeMax}/${sr.precision}`:"?"}`
            };
            tr.push(`GL precision ${br(rr.VERTEX_SHADER,"VS")}, ${br(rr.FRAGMENT_SHADER,"FS")}`);
            const kr = rr.getContextAttributes();
            return tr.push(`GL context ${JSON.stringify(kr)} drawingBuffer ${rr.drawingBufferWidth}x${rr.drawingBufferHeight}${"drawingBufferFormat"in rr?` format 0x${Number(rr.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in rr?` ${String(rr.drawingBufferColorSpace)}`:""}`), tr.push(`GL extensions ${(null!==(Lr=rr.getSupportedExtensions())&&void 0!==Lr?Lr:[]).join(" ")}`), tr
          }(pr)) wr(rr);
        ! function() {
          if (!ar.E.context) return;
          let rr = 0,
            Lr = 0;
          for (const [tr, pr] of ar.G) !pr.gl.isContextLost() && pr.gl.isProgram(tr) && (Lr++, pL(pr.gl, tr, pr), null !== pr.terrain && rr++);
          wr(`programs: ${Lr} live of ${ar.G.length} linked, ${rr} packed terrain; CPU page copies ${Math.round(ar.E.shadowBytes/1048576)} MiB (${ar.E.uncopied} over budget)`)
        }()
      }
    }

    function hL(rr) {
      return JL ??= async function(rr) {
        ML(), "webgpu" === iL ? (mL(), "1" === DL.slotCheck && wr("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), DL.slotCheck = "1", await
          function(rr) {
            if (null !== ZL) return Promise.resolve();
            const Lr = [];
            return ZL = Lr, new Promise((tr => {
              setTimeout((() => {
                ZL = null, wr(`WebGPU draw ranges (${rr}): ${Lr.length} terrain draws recorded in a second (first ${Or.g}; bundles replay without new ones)`);
                for (const rr of Lr) wr(rr);
                tr()
              }), 1e3)
            }))
          }(rr), await async function() {
            if (await (0, bL.f)(DL, "slotCheck", ["1"], YL, FL), "1" === DL.slotCheck) return void wr(`slot check: no answer in ${YL} ms (only the storage fetch has one; a later answer logs on its own)`);
            mL()
          }()) : await or(rr);
        wr(`check (${rr}) done: bloxdDebug.save() downloads it all`)
      }(rr).catch((Lr => {
        wr(`check (${rr}) failed: ${String(Lr)}`)
      })).finally((() => {
        JL = null
      })), JL
    }

    function mL() {
      void 0 !== DL.slotCheck && "1" !== DL.slotCheck && (wr(DL.slotCheck), delete DL.slotCheck)
    }

    function GL() {
      const rr = rr => WL ? (rr / WL).toFixed(1) : "0",
        Lr = function() {
          const rr = vL;
          return vL = {
            draws: 0,
            faces: 0
          }, rr
        }(),
        tr = function() {
          const rr = hr;
          return hr = {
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
          }, rr
        }(),
        pr = function() {
          const rr = mr;
          return mr = {
            buffer: 0,
            texture: 0
          }, rr
        }();
      mL(), ("webgpu" === iL ? Lr.draws : tr.inst.draws + tr.tex.draws) > 0 && PL();
      const sr = "webgpu" === iL ? [`terrain ${rr(Lr.draws)} draws ${rr(Lr.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((rr => tr[rr].draws > 0)).map((Lr => `${Lr} ${rr(tr[Lr].draws)} draws ${rr(tr[Lr].faces)} faces a frame`));
      wr(`${WL} frames: ${sr.join(", ")||"no draws"}; uploaded ${Math.round(pr.buffer/1024)} KiB to buffers, ${Math.round(pr.texture/1024)} KiB to data textures`), WL = 0
    }
  },
  5929: (rr, Lr, tr) => {
    tr.d(Lr, {
      D: () => xr,
      E: () => jr,
      F: () => lr,
      G: () => vr,
      K: () => Kr,
      L: () => Zr,
      N: () => wr,
      c: () => kr,
      d: () => Sr,
      g: () => Rr,
      j: () => pr,
      k: () => ar,
      l: () => br,
      n: () => Nr,
      o: () => yr,
      q: () => sr,
      t: () => qr,
      w: () => er,
      x: () => Cr,
      z: () => Br
    });
    const pr = {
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
      sr = "_vs2fs_location0";

    function Kr(rr) {
      return rr.replace(`\nvec3 ${sr} = vec3(0);\n`, `\nout vec3 ${sr};\n`)
    }
    const Cr = 0,
      br = 4,
      kr = 6,
      Sr = [0, 1, 2, 0, 2, 3],
      Rr = 2048,
      Nr = 4,
      yr = 256,
      qr = 64,
      Br = 268435456,
      ar = 65536,
      er = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Zr(rr) {
      return null === rr.name ? `#${rr.id}` : `#${rr.id} ${rr.name}`
    }
    const vr = [],
      wr = new WeakMap,
      xr = new WeakMap,
      jr = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let gr = 1;
    const cr = new WeakMap;

    function lr(rr) {
      if (null === rr) return 0;
      let Lr = cr.get(rr);
      return void 0 === Lr && (Lr = gr++, cr.set(rr, Lr)), Lr
    }
  },
  5937: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Kr,
      j: () => Cr,
      l: () => br
    });
    var pr = tr(5943);
    const sr = 20,
      Kr = 24,
      Cr = Reflect.apply;

    function br(rr, Lr, tr) {
      if (!rr) return;
      const sr = rr[Lr];
      if ("function" === typeof sr) {
        const Kr = tr(sr);
        rr[Lr] = Kr, (0, pr.z)(Kr, sr)
      }
    }
  },
  5945: (rr, Lr, tr) => {
    function pr(rr) {
      if (null === rr) return "backend: none picked (no renderer build)";
      const Lr = rr.adapter ? `${rr.adapter.vendor}/${rr.adapter.architecture}` : "none";
      return `backend ${rr.backend}: reason ${rr.reason}, source ${rr.source}, adapter ${Lr}`
    }
    tr.d(Lr, {
      e: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);