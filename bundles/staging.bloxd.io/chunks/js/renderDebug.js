export const id = 64;
export const ids = [64];
export const modules = {
  6804: (ff, tf, If) => {
    If.d(tf, {
      e: () => sf
    });
    var bf = If(22),
      ef = If(28),
      Lf = If(1480),
      nf = If(2847);
    const Ef = 3e4,
      af = 1e3;

    function df() {
      return "visible" === document.visibilityState && "inGame" === bf.c.get("gameState") && (0, Lf.s)()
    }

    function sf(ff, tf) {
      (0, nf.r)() || function(ff, tf, If) {
        let bf = 0;
        const ef = setInterval((() => {
          tf() && (bf += af, bf >= ff && (clearInterval(ef), If()))
        }), af)
      }(Ef, df, (() => {
        tf().then((() => {
          ff(`saved for the player after ${Ef/1e3} s of play`), (0, nf.D)(), ef.f.Os("chat", {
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
  6797: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      installRenderDebug: () => Zt,
      renderDebugPlayable: () => it,
      startRenderDebug: () => xt,
      waitForDraw: () => Mt
    });
    var bf = If(2298),
      ef = If(6804),
      Lf = If(2847);
    const nf = ["+x", "-x", "+y", "-y", "+z", "-z", "dir6", "dir7"];

    function Ef(ff) {
      return 7 & ff
    }

    function af(ff) {
      return ff >>> 11 & 1
    }

    function df(ff) {
      return [1 + (ff >>> 18 & 63), 1 + (ff >>> 24 & 63)]
    }

    function sf(ff, tf) {
      const [If, , bf] = ff, ef = Ef(bf), Lf = function(ff, tf, If) {
        return tf + (1 === (22 >>> ff & 1) ? 4 - If : If) & 3
      }(ef, af(bf), tf), nf = ef >>> 1, [sf, Df] = df(If), zf = 1 === Lf || 2 === Lf ? sf : 0, uf = Lf >= 2 ? Df : 0, Xf = [63 & If, If >>> 6 & 63, If >>> 12 & 63];
      return Xf[2 === nf ? 0 : 2] += zf, Xf[1 === nf ? 0 : 1] += uf, Xf[1] += function(ff, tf, If) {
        if (ff >>> 21 & 1) return 0;
        const bf = tf >>> 1 !== 1;
        return (bf ? If >= 2 : 2 === tf) ? -(ff >>> 12 & 15) / 16 : bf ? (ff >>> 24 & 15) / 16 : 0
      }(bf, ef, Lf), Xf
    }

    function Df(ff) {
      const tf = Math.max(...df(ff[0]));
      return 1 === tf ? "1" : tf <= 4 ? "2-4" : tf <= 16 ? "5-16" : "17-64"
    }
    const zf = 16;

    function uf(ff) {
      let tf = 2166136261;
      for (let If = 0; If < ff.length; If++) tf = Math.imul(tf ^ ff[If], 16777619);
      return tf >>> 0
    }

    function Xf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 12;
      const bf = Math.max(0, tf - If),
        ef = Math.min(ff.length, tf + If),
        Lf = [];
      for (let nf = bf; nf < ef; nf++) {
        const If = ff[nf].toString(16).padStart(2, "0");
        Lf.push(nf === tf ? `[${If}]` : If)
      }
      return Lf.join(" ")
    }
    var of = If(6810);
    class Cf {
      constructor(ff, tf) {
        this.print = ff, this.now = tf, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.ls = [], this.dropped = 0
      }
      line(ff) {
        const tf = this.now();
        if (tf - this.second >= 1e3 && (this.second = tf, this.inSecond = 0), this.shown >= 400 || this.inSecond >= 20) return this.held++, void this.store(ff);
        this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ff} (the last line here: the rest go to bloxdDebug.save())` : ff)
      }
      keep(ff) {
        this.sections++, this.store(ff)
      }
      store(ff) {
        this.ls.push(`${new Date(Date.now()).toISOString()} ${ff}`), this.ls.length > 2e4 && (this.ls.shift(), this.dropped++)
      }
      dump() {
        return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.ls].join("\n")
      }
    }
    let wf = null;

    function Uf() {
      if (null === wf) {
        const ff = new Cf((ff => {
          (0, Lf.i)("render", ff)
        }), (() => performance.now()));
        (0, Lf.f)("render", (() => ff.dump())), wf = ff
      }
      return wf
    }

    function Jf(ff) {
      Uf().line(ff)
    }

    function rf(ff) {
      Uf().keep(ff)
    }

    function Tf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4096;
      return ff.length <= tf ? ff : `${ff.slice(0,tf)}... (${ff.length-tf} more characters)`
    }

    function Of(ff, tf, If, bf, ef, Lf) {
      const nf = of.P.pendingCheck;
      if (null === nf) return;
      const Ef = "undefined" !== typeof WebGL2RenderingContext && ff instanceof WebGL2RenderingContext,
        af = {
          gl: ff,
          program: If,
          call: bf,
          zD: ef,
          instances: Lf,
          attributes: [],
          group: -1,
          chunk: "",
          pages: []
        };
      if (nf.draws.push(af), Ef) try {
        const bf = function(ff) {
          const tf = [],
            If = new Map,
            bf = Math.min(16, ff.getParameter(of.h.MAX_VERTEX_ATTRIBS));
          for (let ef = 0; ef < bf; ef++) {
            if (!ff.getVertexAttrib(ef, of.h.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
            const bf = ff.getVertexAttrib(ef, of.h.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
              Lf = ff.getVertexAttribOffset(ef, of.h.VERTEX_ATTRIB_ARRAY_POINTER),
              nf = ff.getVertexAttrib(ef, of.h.VERTEX_ATTRIB_ARRAY_STRIDE),
              Ef = ff.getVertexAttrib(ef, of.h.VERTEX_ATTRIB_ARRAY_SIZE),
              af = ff.getVertexAttrib(ef, of.h.VERTEX_ATTRIB_ARRAY_TYPE),
              df = "VERTEX_ATTRIB_ARRAY_INTEGER" in ff && ff.getVertexAttrib(ef, of.h.VERTEX_ATTRIB_ARRAY_INTEGER),
              sf = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ff ? ff.getVertexAttrib(ef, of.h.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
            If.set(ef, {
              buffer: bf,
              offset: Lf,
              stride: nf
            }), tf.push(`@${ef} buf#${(0,of.R)(bf)} +${Lf} stride ${nf} ${Ef}x0x${af.toString(16)}${df?" int":""} div ${sf}`)
          }
          return {
            lines: tf,
            byLocation: If
          }
        }(ff);
        if (af.attributes = bf.lines, "inst" === If.terrain) {
          const {
            group: ef,
            chunk: Ef
          } = function(ff, tf, If) {
            const bf = tf.get(of.b),
              ef = ff.getVertexAttrib(of.b, of.h.CURRENT_VERTEX_ATTRIB),
              Lf = bf ? `+${bf.offset}` : ef ? Array.from(ef).slice(0, 3).join(",") : "?";
            let nf = If.groups.get(Lf);
            return void 0 === nf && (nf = If.groups.size, If.groups.set(Lf, nf)), {
              group: nf,
              chunk: Lf
            }
          }(ff, bf.byLocation, nf);
          af.group = ef, af.chunk = Ef;
          for (const ff of [of.F, of.o]) {
            var df;
            const tf = null === (df = bf.byLocation.get(ff)) || void 0 === df ? void 0 : df.buffer;
            tf && af.pages.push({
              kind: "buf",
              buffer: tf
            })
          }! function(ff, tf, If, bf, ef, Lf, nf) {
            const Ef = bf.get(of.F),
              af = nf.parts.get(Lf);
            if (void 0 === af && nf.parts.size >= of.s) return;
            const df = Math.min(ef, of.C, of.w - (null !== af && void 0 !== af ? af : 0));
            if (null === Ef || void 0 === Ef || !Ef.buffer || df <= 0) return;
            const sf = kf(ff, tf, If);
            if (!sf) return;
            const Df = Ef.stride || 12,
              zf = Yf(ff, Ef.buffer, Ef.offset, (df - 1) * Df + 12),
              uf = new DataView(zf.buffer),
              Xf = function(ff, tf) {
                const If = function(ff) {
                    const tf = Vf.get(ff);
                    if (void 0 !== tf && (null === tf || ff.isProgram(tf))) return tf;
                    of.P.inProbe = !0;
                    let If = null;
                    try {
                      If = Kf(ff, Af, Sf, "fed", "the record feed")
                    } finally {
                      of.P.inProbe = !1
                    }
                    return Vf.set(ff, If), If
                  }(ff),
                  bf = If ? Qf(ff, If, tf, (() => {
                    ff.drawArraysInstanced(of.h.POINTS, 0, 1, tf)
                  }), "decode probe input (the record feed)") : null;
                return bf ? new Uint32Array(bf.buffer) : null
              }(ff, df);
            Xf || nf.fed.failed++;
            const Cf = Qf(ff, sf, 4 * df, (() => {
              ff.drawArraysInstanced(of.h.POINTS, 0, 4, df)
            }));
            if (!Cf) return;
            nf.parts.set(Lf, (null !== af && void 0 !== af ? af : 0) + df);
            for (let of = 0; of < df; of ++) {
              const ff = of * Df,
                tf = [uf.getUint32(ff, !0), uf.getUint32(ff + 4, !0), uf.getUint32(ff + 8, !0)],
                If = Xf ? [Xf[3 * of], Xf[3 * of + 1], Xf[3 * of + 2]] : tf;
              Xf && (nf.fed.records++, If.some(((ff, If) => ff !== tf[If])) && (nf.fed.differing++, nf.fed.first.length < 8 && nf.fed.first.push(`part ${Lf} instance ${of}: fed ${If.map(mf).join(" ")} buffer ${tf.map(mf).join(" ")}`)));
              for (let bf = 0; bf < 4; bf++) {
                const ff = 3 * (4 * of + bf);
                nf.vertices.push({
                  record: If,
                  slot: bf,
                  group: Lf,
                  gpu: [Cf[ff], Cf[ff + 1], Cf[ff + 2]]
                })
              }
            }
          }(ff, tf, If, bf.byLocation, Lf, ef, nf)
        } else {
          const bf = jf(ff, tf, 16),
            Lf = jf(ff, tf, 8);
          for (const ff of [bf, Lf]) ff && af.pages.push({
            kind: "tex",
            texture: ff
          });
          bf && function(ff, tf, If, bf, ef, Lf) {
            if (Lf.parts.size >= of.s) return;
            const nf = kf(ff, tf, If);
            if (!nf) return;
            let Ef = 6 * of.w;
            const af = [];
            for (const [uf, Xf] of ef) {
              const ff = Math.min(Xf, Ef, Math.max(6, 6 * Math.floor(of.w / ef.length)));
              ff > 0 && (af.push([uf, ff]), Ef -= ff)
            }
            const df = af.reduce(((ff, tf) => {
                let [, If] = tf;
                return ff + If
              }), 0),
              sf = Qf(ff, nf, df, (() => {
                for (const [tf, If] of af) ff.drawArrays(of.h.POINTS, tf, If)
              }));
            if (!sf) return;
            let Df = 0;
            for (const [uf, Xf] of af) {
              const tf = Math.floor(uf / 6),
                If = Math.floor((uf + Xf - 1) / 6) - tf + 1,
                ef = Rf(ff, bf, of.g, tf, If);
              for (let ff = uf; ff < uf + Xf; ff++, Df++) {
                var zf;
                const If = 4 * (Math.floor(ff / 6) - tf),
                  bf = [ef[If], ef[If + 1], ef[If + 2]];
                Lf.parts.set(ef[If + 3], (null !== (zf = Lf.parts.get(ef[If + 3])) && void 0 !== zf ? zf : 0) + (ff % 6 === 0 ? 1 : 0)), Lf.vertices.push({
                  record: bf,
                  slot: of.d[ff % 6],
                  group: ef[If + 3],
                  gpu: [sf[3 * Df], sf[3 * Df + 1], sf[3 * Df + 2]]
                })
              }
            }
          }(ff, tf, If, bf, ef, nf)
        }
      } catch (sf) {
        Jf(`decode probe failed on program ${(0,of.$)(If)}: ${String(sf)}`)
      }
    }

    function kf(ff, tf, If) {
      if (void 0 !== If.probe) return If.probe && lf(ff, tf, If.probe), If.probe;
      If.probe = null, of.P.inProbe = !0;
      try {
        If.probe = function(ff, tf) {
          return Kf(ff, (0, of.Y)(tf.vertex), tf.fragment, of.A, `program ${(0,of.$)(tf)}'s twin`)
        }(ff, If)
      } finally {
        of.P.inProbe = !1
      }
      return If.probe && lf(ff, tf, If.probe), If.probe
    }

    function Kf(ff, tf, If, bf, ef) {
      const Lf = [ff.createShader(of.h.VERTEX_SHADER), ff.createShader(of.h.FRAGMENT_SHADER)],
        nf = ff.createProgram();
      if (!nf || !Lf[0] || !Lf[1]) return null;
      ff.shaderSource(Lf[0], tf), ff.shaderSource(Lf[1], If);
      for (const af of Lf) ff.compileShader(af), ff.attachShader(nf, af);
      ff.transformFeedbackVaryings(nf, [bf], of.h.INTERLEAVED_ATTRIBS), ff.linkProgram(nf);
      for (const af of Lf) ff.deleteShader(af);
      var Ef;
      return ff.getProgramParameter(nf, of.h.LINK_STATUS) ? nf : (Jf(`decode probe: ${ef} failed to link: ${Tf(null!==(Ef=ff.getProgramInfoLog(nf))&&void 0!==Ef?Ef:"",300)}`), ff.deleteProgram(nf), null)
    }

    function lf(ff, tf, If) {
      const bf = ff.getProgramParameter(tf, of.h.ACTIVE_UNIFORM_BLOCKS);
      for (let Ef = 0; Ef < bf; Ef++) {
        const bf = ff.getActiveUniformBlockName(tf, Ef),
          ef = null === bf ? of.h.INVALID_INDEX : ff.getUniformBlockIndex(If, bf);
        ef !== of.h.INVALID_INDEX && ff.uniformBlockBinding(If, ef, ff.getActiveUniformBlockParameter(tf, Ef, of.h.UNIFORM_BLOCK_BINDING))
      }
      const ef = ff.getParameter(of.h.CURRENT_PROGRAM);
      ff.useProgram(If);
      const Lf = ff.getProgramParameter(tf, of.h.ACTIVE_UNIFORMS),
        nf = ff.getActiveUniforms(tf, [...Array(Lf).keys()], of.h.UNIFORM_BLOCK_INDEX);
      for (let Ef = 0; Ef < Lf; Ef++) {
        const bf = ff.getActiveUniform(tf, Ef);
        if (!bf || -1 !== nf[Ef]) continue;
        const ef = bf.name.replace(/\[0\]$/, "");
        for (let Lf = 0; Lf < bf.size; Lf++) {
          const nf = bf.size > 1 ? `${ef}[${Lf}]` : bf.name,
            Ef = ff.getUniformLocation(tf, nf),
            af = ff.getUniformLocation(If, nf);
          Ef && af && Bf(ff, af, bf.type, ff.getUniform(tf, Ef))
        }
      }
      ff.useProgram(ef)
    }

    function Bf(ff, tf, If, bf) {
      const ef = ArrayBuffer.isView(bf) ? Array.from(bf) : [Number(bf)];
      switch (If) {
        case of.h.FLOAT:
          return void ff.uniform1f(tf, ef[0]);
        case of.h.FLOAT_VEC2:
          return void ff.uniform2fv(tf, ef);
        case of.h.FLOAT_VEC3:
          return void ff.uniform3fv(tf, ef);
        case of.h.FLOAT_VEC4:
          return void ff.uniform4fv(tf, ef);
        case of.h.FLOAT_MAT3:
          return void ff.uniformMatrix3fv(tf, !1, ef);
        case of.h.FLOAT_MAT4:
          return void ff.uniformMatrix4fv(tf, !1, ef);
        case of.h.UNSIGNED_INT:
          return void ff.uniform1ui(tf, ef[0]);
        case of.h.UNSIGNED_INT_VEC2:
          return void ff.uniform2uiv(tf, ef);
        case of.h.UNSIGNED_INT_VEC3:
          return void ff.uniform3uiv(tf, ef);
        case of.h.UNSIGNED_INT_VEC4:
          return void ff.uniform4uiv(tf, ef);
        case of.h.INT_VEC2:
          return void ff.uniform2iv(tf, ef);
        case of.h.INT_VEC3:
          return void ff.uniform3iv(tf, ef);
        case of.h.INT_VEC4:
          return void ff.uniform4iv(tf, ef);
        default:
          ff.uniform1i(tf, ef[0])
      }
    }

    function Qf(ff, tf, If, bf) {
      let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "decode probe";
      const Lf = ff.getParameter(of.h.CURRENT_PROGRAM),
        nf = ff.getParameter(of.h.TRANSFORM_FEEDBACK_BINDING),
        Ef = ff.getParameter(of.h.TRANSFORM_FEEDBACK_BUFFER_BINDING),
        af = ff.getParameter(of.h.COPY_READ_BUFFER_BINDING),
        df = ff.isEnabled(of.h.RASTERIZER_DISCARD),
        sf = ff.createTransformFeedback(),
        Df = ff.createBuffer();
      of.P.inProbe = !0;
      try {
        const Lf = ff.getError();
        Lf !== of.h.NO_ERROR && Jf(`GL error 0x${Lf.toString(16)} pending before the decode probe (the renderer's)`), ff.useProgram(tf), ff.bindTransformFeedback(of.h.TRANSFORM_FEEDBACK, sf), ff.bindBuffer(of.h.TRANSFORM_FEEDBACK_BUFFER, Df), ff.bufferData(of.h.TRANSFORM_FEEDBACK_BUFFER, 12 * If, of.h.STREAM_READ), ff.bindBufferBase(of.h.TRANSFORM_FEEDBACK_BUFFER, 0, Df), ff.enable(of.h.RASTERIZER_DISCARD), ff.beginTransformFeedback(of.h.POINTS), bf(), ff.endTransformFeedback(), ff.bindBufferBase(of.h.TRANSFORM_FEEDBACK_BUFFER, 0, null);
        const nf = ff.getError();
        if (nf !== of.h.NO_ERROR) return Jf(`${ef}: GL error 0x${nf.toString(16)} on the feedback draw`), null;
        const Ef = new Float32Array(3 * If);
        return ff.bindBuffer(of.h.COPY_READ_BUFFER, Df), ff.getBufferSubData(of.h.COPY_READ_BUFFER, 0, Ef), Ef
      } finally {
        df || ff.disable(of.h.RASTERIZER_DISCARD), ff.bindTransformFeedback(of.h.TRANSFORM_FEEDBACK, nf), ff.bindBuffer(of.h.TRANSFORM_FEEDBACK_BUFFER, Ef), ff.bindBuffer(of.h.COPY_READ_BUFFER, af), ff.deleteTransformFeedback(sf), ff.deleteBuffer(Df), ff.useProgram(Lf), of.P.inProbe = !1
      }
    }

    function Yf(ff, tf, If, bf) {
      const ef = ff.getParameter(of.h.COPY_READ_BUFFER_BINDING),
        Lf = new Uint8Array(bf);
      return ff.bindBuffer(of.h.COPY_READ_BUFFER, tf), ff.getBufferSubData(of.h.COPY_READ_BUFFER, If, Lf), ff.bindBuffer(of.h.COPY_READ_BUFFER, ef), Lf
    }
    const Af = `#version 300 es\nlayout(location = ${of.F}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
      Sf = "#version 300 es\nprecision highp float;\nout vec4 color;\nvoid main() {\n\tcolor = vec4(0.0);\n}\n",
      Vf = new WeakMap;

    function jf(ff, tf, If) {
      const bf = ff.getProgramParameter(tf, of.h.ACTIVE_UNIFORMS),
        ef = ff.getParameter(of.h.ACTIVE_TEXTURE);
      try {
        for (let ef = 0; ef < bf; ef++) {
          const bf = ff.getActiveUniform(tf, ef);
          if ((null === bf || void 0 === bf ? void 0 : bf.type) !== of.h.UNSIGNED_INT_SAMPLER_2D) continue;
          const Lf = ff.getUniformLocation(tf, bf.name),
            nf = Lf ? ff.getUniform(tf, Lf) : -1;
          if (nf < 0) continue;
          ff.activeTexture(of.h.TEXTURE0 + nf);
          const Ef = ff.getParameter(of.h.TEXTURE_BINDING_2D);
          if (Ef && of.N.get(Ef) === If) return Ef
        }
        return null
      } finally {
        ff.activeTexture(ef)
      }
    }

    function Rf(ff, tf, If, bf, ef) {
      const Lf = new Uint32Array(4 * ef),
        nf = ff.getParameter(of.h.READ_FRAMEBUFFER_BINDING),
        Ef = ff.createFramebuffer();
      ff.bindFramebuffer(of.h.READ_FRAMEBUFFER, Ef), ff.framebufferTexture2D(of.h.READ_FRAMEBUFFER, of.h.COLOR_ATTACHMENT0, of.h.TEXTURE_2D, tf, 0);
      try {
        let tf = 0;
        for (; tf < ef;) {
          const nf = bf + tf,
            Ef = nf % If,
            af = Math.min(ef - tf, If - Ef);
          ff.readPixels(Ef, Math.floor(nf / If), af, 1, of.h.RGBA_INTEGER, of.h.UNSIGNED_INT, Lf.subarray(4 * tf, 4 * (tf + af))), tf += af
        }
      } finally {
        ff.bindFramebuffer(of.h.READ_FRAMEBUFFER, nf), ff.deleteFramebuffer(Ef)
      }
      return Lf
    }

    function Pf(ff, tf, If) {
      let bf = 0,
        ef = 0;
      for (let af = 0; af < tf.bytes.length; af += of.k) {
        bf++;
        const ff = Math.min(af + of.k, tf.bytes.length);
        uf(tf.bytes.subarray(af, ff)) !== uf(If.subarray(af, ff)) && ef++
      }
      const Lf = `${ff} ${tf.bytes.length} B cpu ${uf(tf.bytes).toString(16)} gpu ${uf(If).toString(16)}, ${ef}/${bf} blocks differ${tf.missed?`, ${tf.missed} GPU-side writes uncopied`:""}`;
      if (0 === ef) return Lf;
      const {
        count: nf,
        offsets: Ef
      } = function(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 8;
        const bf = Math.min(ff.length, tf.length);
        let ef = Math.abs(ff.length - tf.length);
        const Lf = [];
        for (let nf = 0; nf < bf; nf++) ff[nf] !== tf[nf] && (ef++, Lf.length < If && Lf.push(nf));
        return {
          count: ef,
          offsets: Lf
        }
      }(tf.bytes, If);
      return rf([`${Lf}: ${nf} bytes differ`, ...Ef.map((ff => `  +${ff}: cpu ${Xf(tf.bytes,ff)} | gpu ${Xf(If,ff)}`))].join("\n")), `${Lf}: ${nf} bytes differ, first at ${Ef.join(", ")} (context in the saved file)`
    }

    function yf(ff) {
      if (0 === ff.vertices.length) return void Jf(`decode probe (${ff.reason}): no terrain draw probed (${ff.draws.length} seen)`);
      const tf = function(ff) {
          const tf = new Map;
          for (const bf of ff) {
            const ff = tf.get(bf.group);
            ff ? ff.push(bf) : tf.set(bf.group, [bf])
          }
          const If = {
            vertices: ff.length,
            mismatches: 0,
            byDirection: new Array(8).fill(0),
            byDiagonal: [0, 0],
            byBand: {},
            translations: new Map,
            first: []
          };
          for (const [bf, ef] of tf) {
            const ff = new Map,
              tf = ef.map((tf => {
                const If = sf(tf.record, tf.slot),
                  bf = [tf.gpu[0] - If[0], tf.gpu[1] - If[1], tf.gpu[2] - If[2]],
                  ef = bf.map((ff => Math.round(64 * ff))).join(","),
                  Lf = ff.get(ef);
                return Lf ? Lf.count++ : ff.set(ef, {
                  count: 1,
                  offset: bf
                }), If
              }));
            let Lf = [0, 0, 0],
              nf = 0;
            for (const If of ff.values()) If.count > nf && (nf = If.count, Lf = If.offset);
            If.translations.set(bf, Lf), ef.forEach(((ff, bf) => {
              var ef;
              const nf = [tf[bf][0] + Lf[0], tf[bf][1] + Lf[1], tf[bf][2] + Lf[2]];
              if (nf.every(((tf, If) => {
                  return bf = ff.gpu[If], ef = tf, Math.abs(bf - ef) <= Math.max(.001, 1e-6 * Math.abs(ef));
                  var bf, ef
                }))) return;
              If.mismatches++, If.byDirection[Ef(ff.record[2])]++, If.byDiagonal[af(ff.record[2])]++;
              const df = Df(ff.record);
              If.byBand[df] = (null !== (ef = If.byBand[df]) && void 0 !== ef ? ef : 0) + 1, If.first.length < zf && If.first.push({
                ...ff,
                expected: nf
              })
            }))
          }
          return If
        }(ff.vertices),
        If = tf.byDirection.map(((ff, tf) => ff ? `${nf[tf]} ${ff}` : "")).filter(Boolean).join(" "),
        bf = Object.entries(tf.byBand).map((ff => {
          let [tf, If] = ff;
          return `${tf}: ${If}`
        })).join(" ");
      if (Jf(`decode probe (${ff.reason}): ${tf.mismatches}/${tf.vertices} vertices differ from the CPU decode over ${ff.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (tf.mismatches ? ` by direction [${If}] diagonal [0: ${tf.byDiagonal[0]} 1: ${tf.byDiagonal[1]}] extent [${bf}]` : "")), ff.fed.records > 0 || ff.fed.failed > 0) {
        Jf(`decode probe input: ${ff.fed.differing}/${ff.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ff.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ff.fed.failed ? `; the feed failed on ${ff.fed.failed} draws, whose decode is held to the buffer's readback` : ""));
        for (const tf of ff.fed.first) Jf(`  ${tf}`)
      }
      for (const ef of tf.first) {
        const [ff, tf, If] = ef.record;
        Jf(`  mismatch part ${ef.group} r0 ${ff.toString(16)} r1 ${tf.toString(16)} r2 ${If.toString(16)} slot ${ef.slot} (${nf[Ef(If)]}): expected ${ef.expected.map(hf).join(",")} gpu ${ef.gpu.map(hf).join(",")}`)
      }
      rf(`decode probe translations: ${[...tf.translations].map((ff=>{let[tf,If]=ff;return`${tf}: ${If.map(hf).join(",")}`})).join("; ")}`)
    }

    function mf(ff) {
      return ff.toString(16)
    }

    function hf(ff) {
      return Number.isInteger(ff) ? String(ff) : ff.toFixed(3)
    }

    function vf(ff) {
      return null !== of.P.pendingCheck ? Promise.resolve() : new Promise((tf => {
        let If = !1;
        const bf = {
          reason: ff,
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
        of.P.pendingCheck = bf;
        const ef = () => {
            of.P.pendingCheck = null;
            try {
              ! function(ff) {
                Jf(`draw ranges (${ff.reason}): ${ff.terrainDraws} terrain draws in the frame, the first ${ff.draws.length} here`);
                for (const tf of ff.draws) {
                  const ff = tf.zD.slice(0, 8).map((ff => {
                      let [tf, If] = ff;
                      return `${tf}+${If}`
                    })).join(" "),
                    If = tf.zD.length > 8 ? ` (+${tf.zD.length-8} ranges)` : "";
                  Jf(`  ${(0,of.$)(tf.program)} ${tf.program.terrain} ${tf.call} ${ff}${If} x${tf.instances}${tf.group>=0?` part ${tf.group} chunk ${tf.chunk}`:""} | ${tf.attributes.join(" | ")}`)
                }
              }(bf), yf(bf);
              bf.draws.some((ff => "undefined" !== typeof WebGL2RenderingContext && ff.gl instanceof WebGL2RenderingContext)) || 0 === bf.draws.length ? function(ff) {
                const tf = [],
                  If = new Map;
                for (const bf of ff)
                  if ("undefined" !== typeof WebGL2RenderingContext && bf.gl instanceof WebGL2RenderingContext)
                    for (const ff of bf.pages) If.set("buf" === ff.kind ? ff.buffer : ff.texture, {
                      page: ff,
                      gl: bf.gl
                    });
                for (const [bf, {
                    page: ef,
                    gl: Lf
                  }] of If) {
                  const ff = of.db.get(bf);
                  if (!ff) {
                    tf.push(`${ef.kind}#${(0,of.R)(bf)}: no CPU copy (${of.P.uncopied} pages over the copy budget)`);
                    continue
                  }
                  if ("buf" === ef.kind) {
                    tf.push(Pf(`buf#${ff.id}`, ff, Yf(Lf, ef.buffer, 0, ff.bytes.length)));
                    continue
                  }
                  const If = Rf(Lf, ef.texture, ff.width, 0, ff.width * ff.height),
                    nf = 16 === ff.texelBytes ? new Uint8Array(If.buffer) : new Uint8Array(new Uint16Array(If).buffer);
                  tf.push(Pf(`tex#${ff.id} (${16===ff.texelBytes?"records":"light"})`, ff, nf))
                }
                for (const bf of tf) Jf(`page readback ${bf}`)
              }(bf.draws) : Jf("page readback: none on WebGL1 (no buffer readback)")
            } catch (ff) {
              Jf(`check failed: ${String(ff)}`)
            }
            tf()
          },
          Lf = () => {
            if (bf.draws.length > 0 && !If) return If = !0, void setTimeout(ef, 0);
            If || requestAnimationFrame(Lf)
          };
        requestAnimationFrame(Lf), setTimeout((() => {
          If || (If = !0, ef())
        }), 5e3)
      }))
    }
    var Nf = If(6816);
    let Gf = !1;
    const Zf = new WeakMap,
      xf = new WeakMap,
      Mf = new WeakMap,
      Wf = {
        gl: 0,
        lost: 0
      };
    let qf = {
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
      gf = {
        buffer: 0,
        texture: 0
      },
      pf = 0;

    function Ff(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ff instanceof ArrayBuffer) return new Uint8Array(ff, tf, If || void 0);
      if (!ArrayBuffer.isView(ff)) return null;
      const bf = "BYTES_PER_ELEMENT" in ff ? ff.BYTES_PER_ELEMENT : 1,
        ef = ff.byteOffset + tf * bf,
        Lf = If ? If * bf : ff.byteLength - tf * bf;
      return new Uint8Array(ff.buffer, ef, Math.max(0, Lf))
    }

    function Hf(ff, tf) {
      const If = function(ff) {
        switch (ff) {
          case of.h.ARRAY_BUFFER:
            return of.h.ARRAY_BUFFER_BINDING;
          case of.h.ELEMENT_ARRAY_BUFFER:
            return of.h.ELEMENT_ARRAY_BUFFER_BINDING;
          case of.h.COPY_READ_BUFFER:
            return of.h.COPY_READ_BUFFER_BINDING;
          case of.h.COPY_WRITE_BUFFER:
            return of.h.COPY_WRITE_BUFFER_BINDING;
          case of.h.UNIFORM_BUFFER:
            return of.h.UNIFORM_BUFFER_BINDING;
          case of.h.PIXEL_UNPACK_BUFFER:
            return of.h.PIXEL_UNPACK_BUFFER_BINDING;
          case of.h.TRANSFORM_FEEDBACK_BUFFER:
            return of.h.TRANSFORM_FEEDBACK_BUFFER_BINDING;
          default:
            return 0
        }
      }(tf);
      return If ? ff.getParameter(If) : null
    }

    function ft(ff) {
      const tf = of.db.get(ff);
      tf && (of.P.shadowBytes -= tf.bytes.length, of.db.delete(ff))
    }

    function tt(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      ft(ff), of.P.shadowBytes + tf > of.J ? of.P.uncopied++ : (of.P.shadowBytes += tf, of.db.set(ff, {
        id: (0, of.R)(ff),
        bytes: new Uint8Array(tf),
        width: If,
        height: bf,
        texelBytes: ef,
        missed: 0
      }))
    }

    function It(ff, tf) {
      for (const If of ["deleteBuffer", "deleteTexture"])(0, Nf.j)(ff, If, (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return If[0] && ft(If[0]), (0, Nf.h)(ff, this, If)
      }));
      (0, Nf.j)(ff, "shaderSource", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return If[0] && "string" === typeof If[1] && Zf.set(If[0], If[1]), (0, Nf.h)(ff, this, If)
      })), (0, Nf.j)(ff, "attachShader", (ff => function() {
        for (var tf, If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        const Lf = bf[0],
          nf = null !== (tf = xf.get(Lf)) && void 0 !== tf ? tf : [];
        return nf.push(bf[1]), xf.set(Lf, nf), (0, Nf.h)(ff, this, bf)
      })), (0, Nf.j)(ff, "linkProgram", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = (0, Nf.h)(ff, this, If);
        return of.P.inProbe || function(ff, tf) {
          var If, bf, ef;
          "undefined" !== typeof HTMLCanvasElement && ff.canvas instanceof HTMLCanvasElement && function(ff) {
            if (dt.has(ff)) return;
            dt.add(ff);
            for (const tf of ["webglcontextlost", "webglcontextrestored", "webglcontextcreationerror"]) ff.addEventListener(tf, (ff => {
              Wf.lost < Nf.c && (Wf.lost++, Jf(`${tf}${"statusMessage"in ff?`: ${String(ff.statusMessage)}`:""}`))
            }))
          }(ff.canvas);
          of.P.context ??= ff;
          const Lf = null !== (If = xf.get(tf)) && void 0 !== If ? If : [];
          let nf = "",
            Ef = "";
          for (const sf of Lf) {
            var af;
            const ff = null !== (af = Zf.get(sf)) && void 0 !== af ? af : "";
            /\bgl_Position\b/.test(ff) ? nf = ff : Ef = ff
          }
          const df = {
            id: (0, of.R)(tf),
            name: null !== (bf = null === (ef = of.D.exec(nf)) || void 0 === ef ? void 0 : ef[1]) && void 0 !== bf ? bf : null,
            gl: ff,
            vertex: nf,
            fragment: Ef,
            terrain: et(nf),
            checked: !1,
            firstDraw: !1
          };
          if (Mf.set(tf, df), of.V.push([tf, df]), null !== df.terrain) {
            const tf = Lf.map((tf => {
              var If;
              return null !== (If = ff.getShaderInfoLog(tf)) && void 0 !== If ? If : ""
            })).filter((ff => "" !== ff.trim()));
            tf.length > 0 && rf(`program ${(0,of.$)(df)} (${df.terrain}) shader logs:\n${Tf(tf.join("\n"))}`)
          }
        }(this, If[0]), ef
      })), (0, Nf.j)(ff, "bufferData", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = (0, Nf.h)(ff, this, If);
        if (!of.P.inProbe) {
          const ff = Hf(this, If[0]);
          if (ff) {
            var Lf, nf, Ef;
            const tf = "number" === typeof If[1] ? null : Ff(If[1], null !== (Lf = If[3]) && void 0 !== Lf ? Lf : 0, null !== (nf = If[4]) && void 0 !== nf ? nf : 0);
            var af;
            if (tt(ff, "number" === typeof If[1] ? If[1] : null !== (Ef = null === tf || void 0 === tf ? void 0 : tf.length) && void 0 !== Ef ? Ef : 0), tf) null === (af = of.db.get(ff)) || void 0 === af || af.bytes.set(tf)
          }
        }
        return ef
      })), (0, Nf.j)(ff, "bufferSubData", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = (0, Nf.h)(ff, this, If);
        if (!of.P.inProbe) {
          var Lf, nf;
          const ff = Hf(this, If[0]),
            tf = ff ? of.db.get(ff) : void 0,
            bf = Ff(If[2], null !== (Lf = If[3]) && void 0 !== Lf ? Lf : 0, null !== (nf = If[4]) && void 0 !== nf ? nf : 0);
          if (tf && bf) {
            const ff = If[1];
            tf.bytes.set(bf.subarray(0, Math.max(0, tf.bytes.length - ff)), ff), bt("buffer", tf, ff, bf.length)
          }
        }
        return ef
      })), tf && ((0, Nf.j)(ff, "copyBufferSubData", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = (0, Nf.h)(ff, this, If);
        if (!of.P.inProbe) {
          const [ff, tf, bf, ef, Lf] = If, nf = Hf(this, ff), Ef = Hf(this, tf), af = nf ? of.db.get(nf) : void 0, df = Ef ? of.db.get(Ef) : void 0;
          df && (af ? df.bytes.set(af.bytes.slice(bf, bf + Lf), ef) : df.missed++)
        }
        return ef
      })), (0, Nf.j)(ff, "texStorage2D", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = (0, Nf.h)(ff, this, If),
          [, , Lf, nf, Ef] = If;
        if (!of.P.inProbe && (Lf === of.h.RGBA32UI || Lf === of.h.RGBA16UI)) {
          const ff = this.getParameter(of.h.TEXTURE_BINDING_2D),
            tf = Lf === of.h.RGBA32UI ? 16 : 8;
          ff && (of.N.set(ff, tf), tt(ff, nf * Ef * tf, nf, Ef, tf))
        }
        return ef
      })), (0, Nf.j)(ff, "texSubImage2D", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = (0, Nf.h)(ff, this, If);
        return !of.P.inProbe && If.length >= 9 && If[0] === of.h.TEXTURE_2D && 0 === If[1] && function(ff, tf) {
          var If;
          const bf = ff.getParameter(of.h.TEXTURE_BINDING_2D),
            ef = bf ? of.db.get(bf) : void 0;
          if (!ef) return;
          const [, , Lf, nf, Ef, af] = tf;
          let df = Ff(tf[8], null !== (If = tf[9]) && void 0 !== If ? If : 0);
          if (null === df && "number" === typeof tf[8]) {
            const If = Hf(ff, of.h.PIXEL_UNPACK_BUFFER),
              bf = If ? of.db.get(If) : void 0;
            df = bf ? bf.bytes.subarray(tf[8]) : null
          }
          if (null === df) return void ef.missed++;
          const sf = ff.getParameter(of.h.UNPACK_ROW_LENGTH) || Ef,
            Df = ff.getParameter(of.h.UNPACK_SKIP_ROWS),
            zf = ff.getParameter(of.h.UNPACK_SKIP_PIXELS),
            uf = ef.texelBytes;
          for (let Xf = 0; Xf < af; Xf++) {
            const ff = ((Df + Xf) * sf + zf) * uf,
              tf = ((nf + Xf) * ef.width + Lf) * uf;
            ef.bytes.set(df.subarray(ff, ff + Ef * uf), tf)
          }
          bt("texture", ef, (nf * ef.width + Lf) * uf, Ef * af * uf)
        }(this, If), ef
      })), (0, Nf.j)(ff, "copyTexSubImage2D", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = If[0] === of.h.TEXTURE_2D ? this.getParameter(of.h.TEXTURE_BINDING_2D) : null,
          Lf = ef ? of.db.get(ef) : void 0;
        return Lf && Lf.missed++, (0, Nf.h)(ff, this, If)
      })));
      for (const If of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Nf.j)(ff, If, (ff => function() {
        for (var tf = arguments.length, bf = new Array(tf), ef = 0; ef < tf; ef++) bf[ef] = arguments[ef];
        const Lf = (0, Nf.h)(ff, this, bf);
        return of.P.inProbe || nt(this, If, bf), Lf
      }));
      (0, Nf.j)(ff, "getExtension", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        const ef = (0, Nf.h)(ff, this, If);
        return ef && "object" === typeof ef && function(ff, tf, If) {
          const bf = {
            WEBGL_multi_draw: ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"],
            ANGLE_instanced_arrays: ["drawArraysInstancedANGLE", "drawElementsInstancedANGLE"]
          };
          if (!(tf in bf) || If.bloxdRenderDebug) return;
          If.bloxdRenderDebug = !0;
          for (const ef of bf[tf]) {
            const tf = If[ef];
            "function" === typeof tf && (If[ef] = function() {
              for (var bf = arguments.length, Lf = new Array(bf), nf = 0; nf < bf; nf++) Lf[nf] = arguments[nf];
              const Ef = (0, Nf.h)(tf, If, Lf);
              return of.P.inProbe || nt(ff, ef, Lf), Ef
            })
          }
        }(this, If[0], ef), ef
      }))
    }

    function bt(ff, tf, If, bf) {
      gf[ff] += bf, pf < 32 && tf.bytes.length >= 1 << 20 && (pf++, rf(`upload ${ff} #${tf.id} +${If} ${bf} B`))
    }

    function et(ff) {
      if (!ff.includes("decodeQuad")) return null;
      return !/^\s*#version 300 es/.test(ff) || /in uvec3 _p2vs_location0\b/.test(ff) ? "inst" : "tex"
    }

    function Lt(ff, tf, If) {
      var bf;
      if (If.checked) return;
      If.checked = !0;
      const ef = ff.getProgramParameter(tf, of.h.LINK_STATUS),
        Lf = (null !== (bf = ff.getProgramInfoLog(tf)) && void 0 !== bf ? bf : "").trim();
      var nf;
      null === If.terrain && ef || (Jf(`program ${(0,of.$)(If)} ${null!==(nf=If.terrain)&&void 0!==nf?nf:"other"} link ${ef?"ok":"FAILED"}${Lf?`: ${Tf(Lf,300)}`:""}`), Lf && rf(`program ${(0,of.$)(If)} link log:\n${Tf(Lf)}`))
    }

    function nt(ff, tf, If) {
      var bf;
      const ef = ff.getParameter(of.h.CURRENT_PROGRAM),
        Lf = ef ? Mf.get(ef) : void 0;
      if (!ef || !Lf) return;
      const nf = null !== (bf = Lf.terrain) && void 0 !== bf ? bf : "other",
        {
          zD: Ef,
          instances: af
        } = function(ff, tf) {
          switch (ff) {
            case "drawArrays":
              return {
                zD: [
                  [tf[1], tf[2]]
                ], instances: 1
              };
            case "drawArraysInstanced":
            case "drawArraysInstancedANGLE":
              return {
                zD: [
                  [tf[1], tf[2]]
                ], instances: tf[3]
              };
            case "drawElements":
              return {
                zD: [
                  [0, tf[1]]
                ], instances: 1
              };
            case "drawElementsInstanced":
            case "drawElementsInstancedANGLE":
              return {
                zD: [
                  [0, tf[1]]
                ], instances: tf[4]
              };
            case "multiDrawArraysWEBGL": {
              const ff = tf[1],
                If = tf[3],
                bf = tf[2],
                ef = tf[4],
                Lf = [];
              for (let nf = 0; nf < tf[5]; nf++) Lf.push([ff[bf + nf], If[ef + nf]]);
              return {
                zD: Lf,
                instances: 1
              }
            }
            default:
              return {
                zD: [], instances: 0
              }
          }
        }(tf, If),
        df = "inst" === Lf.terrain ? af : Ef.reduce(((ff, tf) => {
          let [, If] = tf;
          return ff + If
        }), 0) / 6;
      if (qf[nf].draws++, qf[nf].faces += df, null === Lf.terrain) return;
      if (of.P.context = ff, !Lf.firstDraw) {
        Lf.firstDraw = !0, Lt(ff, ef, Lf), Et || (Et = !0, Jf(function(ff) {
          var tf;
          const If = ff.getParameter(of.h.DEPTH_FUNC),
            bf = {
              513: "less",
              514: "equal",
              515: "lequal",
              516: "greater",
              518: "gequal",
              519: "always"
            };
          let ef = "default framebuffer";
          if ("DRAW_FRAMEBUFFER" in ff && ff.getParameter(of.h.DRAW_FRAMEBUFFER_BINDING)) {
            const tf = ff;
            ef = tf.getFramebufferAttachmentParameter(of.h.DRAW_FRAMEBUFFER, of.h.DEPTH_ATTACHMENT, of.h.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(tf.getFramebufferAttachmentParameter(of.h.DRAW_FRAMEBUFFER,of.h.DEPTH_ATTACHMENT,of.h.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE))} bits type 0x${Number(tf.getFramebufferAttachmentParameter(of.h.DRAW_FRAMEBUFFER,of.h.DEPTH_ATTACHMENT,of.h.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE)).toString(16)}` : "no depth attachment"
          }
          const Lf = ff.getParameter(of.h.DEPTH_CLEAR_VALUE);
          return `depth ${null!==(tf=bf[If])&&void 0!==tf?tf:`0x${If.toString(16)}`} clear ${Lf}${516===If||518===If?" (reverse-Z)":""}, samples ${String(ff.getParameter(of.h.SAMPLES))}, ${ef}`
        }(ff)));
        const If = ff.getError();
        If !== of.h.NO_ERROR && Wf.gl < Nf.c && (Wf.gl++, Jf(`GL error 0x${If.toString(16)} after program ${(0,of.$)(Lf)}'s first terrain draw (${tf})`))
      }
      const sf = of.P.pendingCheck;
      null !== sf && (sf.terrainDraws++, sf.draws.length < Nf.f && Of(ff, ef, Lf, tf, Ef, af))
    }
    let Et = !1;
    const dt = new WeakSet;
    var ct = If(6245),
      st = If(6827);
    const Dt = ["maxStorageBuffersPerShaderStage", "maxStorageBufferBindingSize", "maxBufferSize", "maxUniformBufferBindingSize", "minUniformBufferOffsetAlignment", "maxTextureDimension2D", "maxTextureArrayLayers", "maxVertexBuffers", "maxVertexAttributes", "maxVertexBufferArrayStride", "maxBindGroups", "maxColorAttachmentBytesPerSample"];
    let zt = !1;
    const ut = new WeakSet,
      Xt = new WeakMap,
      ot = new WeakMap,
      Ct = {
        uncaptured: 0,
        compile: 0,
        rejected: 0
      };
    let wt = 0,
      Ut = !1,
      Jt = null,
      rt = {
        draws: 0,
        faces: 0
      };

    function Tt(ff) {
      const tf = globalThis[ff];
      return null === tf || void 0 === tf ? void 0 : tf.prototype
    }

    function Ot(ff) {
      return ff && "function" === typeof ff[Symbol.iterator] ? [...ff].sort().join(" ") : ""
    }

    function kt(ff, tf) {
      const If = null !== ff && void 0 !== ff ? ff : {},
        bf = null !== tf && void 0 !== tf ? tf : Object.keys(Object.getPrototypeOf(If)).concat(Object.keys(If));
      return [...new Set(bf)].filter((ff => "number" === typeof If[ff])).map((ff => `${ff} ${String(If[ff])}`)).join(", ")
    }

    function Kt(ff, tf) {
      var If;
      const bf = null !== (If = tf.vertex) && void 0 !== If ? If : {};
      if (bf.module && ut.has(bf.module)) {
        var ef;
        const If = String(null !== (ef = bf.entryPoint) && void 0 !== ef ? ef : "");
        if (If.startsWith("vs_packed") && Xt.set(ff, If), !Ut) {
          var Lf, nf, Ef, af, df;
          Ut = !0;
          const ff = null !== (Lf = tf.depthStencil) && void 0 !== Lf ? Lf : {},
            bf = null !== (nf = tf.multisample) && void 0 !== nf ? nf : {},
            ef = String(null !== (Ef = ff.depthCompare) && void 0 !== Ef ? Ef : "");
          Jf(`WebGPU terrain pipeline ${If}: depth ${String(null!==(af=ff.format)&&void 0!==af?af:"none")} ${ef}${ef.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(df=bf.count)&&void 0!==df?df:1)}`)
        }
      }
    }

    function lt(ff) {
      (0, Nf.j)(ff, "setPipeline", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return ot.set(this, If[0]), (0, Nf.h)(ff, this, If)
      }));
      for (const tf of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Nf.j)(ff, tf, (ff => function() {
        const If = ot.get(this),
          bf = If ? Xt.get(If) : void 0;
        for (var ef = arguments.length, Lf = new Array(ef), nf = 0; nf < ef; nf++) Lf[nf] = arguments[nf];
        return void 0 !== bf && Bt(tf, bf, Lf), (0, Nf.h)(ff, this, Lf)
      }))
    }

    function Bt(ff, tf, If) {
      var bf;
      (rt.draws++, "draw" === ff || "drawIndexed" === ff) && (rt.faces += If[0] * (null !== (bf = If[1]) && void 0 !== bf ? bf : 1) / 6);
      if (null !== Jt && Jt.length < Nf.f) {
        const bf = ("draw" === ff ? ["vertices", "instances", "firstVertex", "firstInstance"] : "drawIndexed" === ff ? ["indices", "instances", "firstIndex", "baseVertex", "firstInstance"] : ["indirectOffset"]).map(((tf, bf) => {
          const ef = ff.endsWith("Indirect") ? If[1] : If[bf];
          return `${tf} ${String(null!==ef&&void 0!==ef?ef:"instances"===tf?1:0)}`
        }));
        Jt.push(`  ${tf} ${ff} ${bf.join(" ")}`)
      }
    }

    function Qt() {
      if (zt || "undefined" === typeof navigator || !("gpu" in navigator)) return;
      zt = !0, (0, Nf.j)(Tt("GPU"), "requestAdapter", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return (0, Nf.h)(ff, this, If).then((ff => {
          var tf;
          ff ? function(ff) {
            var tf;
            const If = null !== (tf = ff.info) && void 0 !== tf ? tf : {};
            Jf(`WebGPU adapter ${["vendor","architecture","device","description"].map((ff=>{var tf;return`${ff} "${String(null!==(tf=If[ff])&&void 0!==tf?tf:"")}"`})).join(" ")}${ff.isFallbackAdapter?" (fallback)":""}`), Jf(`WebGPU adapter features ${Ot(ff.features)}`), Jf(`WebGPU adapter limits ${kt(ff.limits,Dt)}`), rf(`WebGPU adapter all limits ${kt(ff.limits,null)}`)
          }(ff) : Jf(`WebGPU requestAdapter(${JSON.stringify(null!==(tf=If[0])&&void 0!==tf?tf:{})}) gave none`);
          return ff
        }))
      })), (0, Nf.j)(Tt("GPUAdapter"), "requestDevice", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return (0, Nf.h)(ff, this, If).then((ff => (function(ff) {
          Jf(`WebGPU device features ${Ot(ff.features)}`), Jf(`WebGPU device limits ${kt(ff.limits,Dt)}`), ff.addEventListener("uncapturederror", (ff => {
            if (Ct.uncaptured < Nf.c) {
              var tf, If, bf;
              Ct.uncaptured++;
              const ef = ff.error;
              Jf(`WebGPU uncaptured ${null!==(tf=null===ef||void 0===ef||null===(If=ef.constructor)||void 0===If?void 0:If.name)&&void 0!==tf?tf:"error"}: ${Tf(String(null!==(bf=null===ef||void 0===ef?void 0:ef.message)&&void 0!==bf?bf:""),600)}`)
            }
          }));
          const tf = ff.lost;
          null === tf || void 0 === tf || tf.then((ff => {
            var tf;
            Jf(`WebGPU device lost (${String(ff.reason)}): ${Tf(String(null!==(tf=ff.message)&&void 0!==tf?tf:""),600)}`)
          }))
        }(ff), ff)), (ff => {
          throw Jf(`WebGPU requestDevice failed: ${String(ff)}`), ff
        }))
      }));
      const ff = Tt("GPUDevice");
      (0, Nf.j)(ff, "createShaderModule", (ff => function() {
        for (var tf, If, bf = arguments.length, ef = new Array(bf), Lf = 0; Lf < bf; Lf++) ef[Lf] = arguments[Lf];
        const nf = (0, Nf.h)(ff, this, ef);
        return function(ff, tf) {
          const If = tf.includes("decodeQuad");
          If && ut.add(ff);
          const bf = ff.getCompilationInfo;
          null === bf || void 0 === bf || bf.call(ff).then((ff => {
            if (0 === ff.messages.length && !If) return;
            const tf = {};
            for (const If of ff.messages) {
              var bf;
              tf[String(If.type)] = (null !== (bf = tf[String(If.type)]) && void 0 !== bf ? bf : 0) + 1
            }
            const ef = ff.messages.map((ff => `${String(ff.type)} ${String(ff.lineNum)}:${String(ff.linePos)} ${String(ff.message)}`)).join("\n");
            Ct.compile < Nf.c && (Ct.compile++, Jf(`WebGPU ${If?"terrain ":""}shader module compiled: ${JSON.stringify(tf)}${ef?` first: ${Tf(ef.split("\n")[0],300)}`:""}`)), ef && rf(`WebGPU shader module messages:\n${Tf(ef)}`)
          }))
        }(nf, String(null !== (tf = (null !== (If = ef[0]) && void 0 !== If ? If : {}).code) && void 0 !== tf ? tf : "")), nf
      })), (0, Nf.j)(ff, "createRenderPipeline", (ff => function() {
        for (var tf, If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        const Lf = (0, Nf.h)(ff, this, bf);
        return Kt(Lf, null !== (tf = bf[0]) && void 0 !== tf ? tf : {}), Lf
      })), (0, Nf.j)(ff, "createRenderPipelineAsync", (ff => function() {
        for (var tf = arguments.length, If = new Array(tf), bf = 0; bf < tf; bf++) If[bf] = arguments[bf];
        return (0, Nf.h)(ff, this, If).then((ff => {
          var tf;
          return Kt(ff, null !== (tf = If[0]) && void 0 !== tf ? tf : {}), ff
        }), (ff => {
          var tf;
          throw function(ff, tf) {
            var If, bf, ef;
            if (Ct.rejected >= Nf.c) return;
            Ct.rejected++;
            const {
              reason: Lf,
              message: nf
            } = null !== tf && void 0 !== tf ? tf : {}, Ef = String(null !== (If = (null !== (bf = ff.vertex) && void 0 !== bf ? bf : {}).entryPoint) && void 0 !== If ? If : "");
            Jf(`WebGPU pipeline "${String(null!==(ef=ff.label)&&void 0!==ef?ef:"")}" ${Ef} rejected (${String(null!==Lf&&void 0!==Lf?Lf:"no reason")}): ${Tf(String(null!==nf&&void 0!==nf?nf:tf),600)}`)
          }(null !== (tf = If[0]) && void 0 !== tf ? tf : {}, ff), ff
        }))
      })), (0, Nf.j)(Tt("GPUCanvasContext"), "configure", (ff => function() {
        for (var tf, If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
        const Lf = null !== (tf = bf[0]) && void 0 !== tf ? tf : {};
        var nf, Ef;
        wt++ < 3 && Jf(`WebGPU canvas ${String(Lf.format)} ${String(null!==(nf=Lf.colorSpace)&&void 0!==nf?nf:"srgb")} alpha ${String(null!==(Ef=Lf.alphaMode)&&void 0!==Ef?Ef:"opaque")}`);
        return (0, Nf.h)(ff, this, bf)
      })), lt(Tt("GPURenderPassEncoder")), lt(Tt("GPURenderBundleEncoder"))
    }
    const Yt = 1e4,
      At = 6e4,
      St = 5e3,
      Vt = 3e3,
      jt = 100;
    let Rt = null,
      Pt = !1,
      yt = {
        ...ct.b
      },
      mt = !1,
      ht = null,
      vt = 0,
      Nt = () => {};
    const Gt = new Promise((ff => {
      Nt = ff
    }));

    function Zt() {
      var ff;
      Pt || (Pt = !0, yt = Object.assign(window.bloxdRenderDebug ??= {
        ...ct.b
      }, {
        faceCull: "0" === (0, Lf.k)("faceCull") ? "0" : "1",
        adrenoProbe: null !== (ff = (0, Lf.k)("adrenoProbe")) && void 0 !== ff ? ff : ""
      }), Jf("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Gf || "undefined" === typeof window || (Gf = !0, "undefined" !== typeof WebGL2RenderingContext && It(WebGL2RenderingContext.prototype, !0), "undefined" !== typeof WebGLRenderingContext && It(WebGLRenderingContext.prototype, !1)), Qt(), (0, Lf.c)("renderProbe", (() => {
        gt("console")
      })), Wt(), setInterval(Ft, St))
    }

    function xt(ff) {
      var tf, If;
      Zt(), Rt = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.backend) && void 0 !== tf ? tf : null;
      const bf = `, renderer param ${null!==(If=(0,Lf.k)("renderer"))&&void 0!==If?If:"none"}, faceCull ${"0"===yt.faceCull?"off (whole parts)":"on"}, adrenoProbe ${yt.adrenoProbe||"none"}`;
      Jf(`${(0,st.b)(ff)}${null===ff?"":bf}`)
    }

    function it() {
      const ff = performance.now(),
        tf = Mt(Gt, Yt, At).then((tf => gt(`${Math.round((performance.now()-ff)/1e3)} s after playable${tf?"":", no terrain drawn yet"}`)));
      (0, ef.e)(Jf, (async () => {
        await tf, await ht
      }))
    }
    async function Mt(ff, tf, If) {
      const ef = (0, bf.c)(If).then((() => !1));
      return await (0, bf.c)(tf), Promise.race([ff.then((() => !0)), ef])
    }

    function Wt() {
      requestAnimationFrame((() => {
        vt++, Wt()
      }))
    }

    function qt() {
      var ff, tf, If;
      if (mt) return;
      (mt = !0, Jf(`renderer caps ${null!==(ff=yt.caps)&&void 0!==ff?ff:"(not noted)"}; terrain fetch ${null!==(tf=yt.fetch)&&void 0!==tf?tf:"(not noted)"}`), yt.adrenoProbe) && Jf(`adrenoProbe ${yt.adrenoProbe} asked; in force (storage fetch only): ${null!==(If=yt.probe)&&void 0!==If?If:"(not noted)"}`);
      const bf = of.P.context;
      if (bf) {
        for (const ff of function(ff) {
            var tf;
            const If = [],
              bf = ff.getExtension("WEBGL_debug_renderer_info"),
              ef = bf ? ff.getParameter(bf.UNMASKED_VENDOR_WEBGL) : "(masked)",
              Lf = bf ? ff.getParameter(bf.UNMASKED_RENDERER_WEBGL) : "(masked)";
            If.push(`GL ${String(ff.getParameter(ff.VERSION))} | ${String(ff.getParameter(ff.SHADING_LANGUAGE_VERSION))} | ${String(ff.getParameter(ff.VENDOR))} / ${String(ff.getParameter(ff.RENDERER))}`), If.push(`GL unmasked ${ef} / ${Lf}`);
            const nf = [
              ["MAX_TEXTURE_SIZE", ff.MAX_TEXTURE_SIZE],
              ["MAX_VERTEX_ATTRIBS", ff.MAX_VERTEX_ATTRIBS],
              ["MAX_VERTEX_UNIFORM_VECTORS", ff.MAX_VERTEX_UNIFORM_VECTORS],
              ["MAX_VERTEX_TEXTURE_IMAGE_UNITS", ff.MAX_VERTEX_TEXTURE_IMAGE_UNITS],
              ["MAX_COMBINED_TEXTURE_IMAGE_UNITS", ff.MAX_COMBINED_TEXTURE_IMAGE_UNITS],
              ["MAX_VARYING_VECTORS", ff.MAX_VARYING_VECTORS],
              ["MAX_RENDERBUFFER_SIZE", ff.MAX_RENDERBUFFER_SIZE]
            ];
            "MAX_UNIFORM_BLOCK_SIZE" in ff && nf.push(["MAX_UNIFORM_BLOCK_SIZE", ff.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ff.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ff.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ff.MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS]), If.push(`GL limits ${nf.map((tf=>{let[If,bf]=tf;return`${If} ${String(ff.getParameter(bf))}`})).join(", ")}`);
            const Ef = (tf, If) => {
              const bf = ff.getShaderPrecisionFormat(tf, ff.HIGH_FLOAT),
                ef = ff.getShaderPrecisionFormat(tf, ff.HIGH_INT);
              return `${If} highp float ${bf?`${bf.rangeMin}/${bf.rangeMax}/${bf.precision}`:"?"} int ${ef?`${ef.rangeMin}/${ef.rangeMax}/${ef.precision}`:"?"}`
            };
            If.push(`GL precision ${Ef(ff.VERTEX_SHADER,"VS")}, ${Ef(ff.FRAGMENT_SHADER,"FS")}`);
            const af = ff.getContextAttributes();
            return If.push(`GL context ${JSON.stringify(af)} drawingBuffer ${ff.drawingBufferWidth}x${ff.drawingBufferHeight}${"drawingBufferFormat"in ff?` format 0x${Number(ff.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ff?` ${String(ff.drawingBufferColorSpace)}`:""}`), If.push(`GL extensions ${(null!==(tf=ff.getSupportedExtensions())&&void 0!==tf?tf:[]).join(" ")}`), If
          }(bf)) Jf(ff);
        ! function() {
          if (!of.P.context) return;
          let ff = 0,
            tf = 0;
          for (const [If, bf] of of.V) !bf.gl.isContextLost() && bf.gl.isProgram(If) && (tf++, Lt(bf.gl, If, bf), null !== bf.terrain && ff++);
          Jf(`programs: ${tf} live of ${of.V.length} linked, ${ff} packed terrain; CPU page copies ${Math.round(of.P.shadowBytes/1048576)} MiB (${of.P.uncopied} over budget)`)
        }()
      }
    }

    function gt(ff) {
      return ht ??= async function(ff) {
        qt(), "webgpu" === Rt ? (pt(), "1" === yt.slotCheck && Jf("slot check: the last request is still unanswered, so the next answer reads the slots as they were then"), yt.slotCheck = "1", await
          function(ff) {
            if (null !== Jt) return Promise.resolve();
            const tf = [];
            return Jt = tf, new Promise((If => {
              setTimeout((() => {
                Jt = null, Jf(`WebGPU draw ranges (${ff}): ${tf.length} terrain draws recorded in a second (first ${Nf.f}; bundles replay without new ones)`);
                for (const ff of tf) Jf(ff);
                If()
              }), 1e3)
            }))
          }(ff), await async function() {
            if (await (0, ct.g)(yt, "slotCheck", ["1"], Vt, jt), "1" === yt.slotCheck) return void Jf(`slot check: no answer in ${Vt} ms (only the storage fetch has one; a later answer logs on its own)`);
            pt()
          }()) : await vf(ff);
        Jf(`check (${ff}) done: bloxdDebug.save() downloads it all`)
      }(ff).catch((tf => {
        Jf(`check (${ff}) failed: ${String(tf)}`)
      })).finally((() => {
        ht = null
      })), ht
    }

    function pt() {
      void 0 !== yt.slotCheck && "1" !== yt.slotCheck && (Jf(yt.slotCheck), delete yt.slotCheck)
    }

    function Ft() {
      const ff = ff => vt ? (ff / vt).toFixed(1) : "0",
        tf = function() {
          const ff = rt;
          return rt = {
            draws: 0,
            faces: 0
          }, ff
        }(),
        If = function() {
          const ff = qf;
          return qf = {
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
          }, ff
        }(),
        bf = function() {
          const ff = gf;
          return gf = {
            buffer: 0,
            texture: 0
          }, ff
        }();
      pt(), ("webgpu" === Rt ? tf.draws : If.inst.draws + If.tex.draws) > 0 && Nt();
      const ef = "webgpu" === Rt ? [`terrain ${ff(tf.draws)} draws ${ff(tf.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ff => If[ff].draws > 0)).map((tf => `${tf} ${ff(If[tf].draws)} draws ${ff(If[tf].faces)} faces a frame`));
      Jf(`${vt} frames: ${ef.join(", ")||"no draws"}; uploaded ${Math.round(bf.buffer/1024)} KiB to buffers, ${Math.round(bf.texture/1024)} KiB to data textures`), vt = 0
    }
  },
  6810: (ff, tf, If) => {
    If.d(tf, {
      $: () => wf,
      A: () => ef,
      C: () => uf,
      D: () => Cf,
      F: () => nf,
      J: () => Xf,
      N: () => rf,
      P: () => Tf,
      R: () => Kf,
      V: () => Uf,
      Y: () => Lf,
      b: () => af,
      d: () => df,
      db: () => Jf,
      g: () => sf,
      h: () => bf,
      k: () => of,
      o: () => Ef,
      s: () => Df,
      w: () => zf
    });
    const bf = {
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
      ef = "_vs2fs_location0";

    function Lf(ff) {
      return ff.replace(`\nvec3 ${ef} = vec3(0);\n`, `\nout vec3 ${ef};\n`)
    }
    const nf = 0,
      Ef = 4,
      af = 6,
      df = [0, 1, 2, 0, 2, 3],
      sf = 2048,
      Df = 4,
      zf = 256,
      uf = 64,
      Xf = 268435456,
      of = 65536,
      Cf = /^#version [^\n]*\/\/ program (\S+)$/m;

    function wf(ff) {
      return null === ff.name ? `#${ff.id}` : `#${ff.id} ${ff.name}`
    }
    const Uf = [],
      Jf = new WeakMap,
      rf = new WeakMap,
      Tf = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Of = 1;
    const kf = new WeakMap;

    function Kf(ff) {
      if (null === ff) return 0;
      let tf = kf.get(ff);
      return void 0 === tf && (tf = Of++, kf.set(ff, tf)), tf
    }
  },
  6816: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef,
      f: () => Lf,
      h: () => nf,
      j: () => Ef
    });
    var bf = If(6818);
    const ef = 20,
      Lf = 24,
      nf = Reflect.apply;

    function Ef(ff, tf, If) {
      if (!ff) return;
      const ef = ff[tf];
      if ("function" === typeof ef) {
        const Lf = If(ef);
        ff[tf] = Lf, (0, bf.i)(Lf, ef)
      }
    }
  },
  6827: (ff, tf, If) => {
    function bf(ff) {
      if (null === ff) return "backend: none picked (no renderer build)";
      const tf = ff.adapter ? `${ff.adapter.vendor}/${ff.adapter.architecture}` : "none";
      return `backend ${ff.backend}: reason ${ff.reason}, source ${ff.source}, adapter ${tf}`
    }
    If.d(tf, {
      b: () => bf
    })
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);