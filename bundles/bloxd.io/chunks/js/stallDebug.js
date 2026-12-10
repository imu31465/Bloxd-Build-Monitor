export const id = 74;
export const ids = [74];
export const modules = {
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
  54221: (ff, tf, If) => {
    If.d(tf, {
      startStallDebug: () => Kt
    });
    var bf = If(6964),
      ef = If(2847),
      Lf = If(6245),
      nf = If(6810),
      Ef = If(6816);
    const af = 5121,
      df = 5120,
      sf = 5125,
      Df = 5124,
      zf = 5126,
      uf = 32819,
      Xf = 32820,
      of = 33635,
      Cf = 33640,
      wf = 35899,
      Uf = 35902,
      Jf = 34042,
      rf = 36269,
      Tf = 33319,
      Of = 33320,
      kf = 6410,
      Kf = 6407,
      lf = 36248,
      Bf = 6408,
      Qf = 36249,
      Yf = new Map([
        [33321, 1],
        [33330, 1],
        [33329, 1],
        [33323, 2],
        [33336, 2],
        [32849, 3],
        [32856, 4],
        [35907, 4],
        [36220, 4],
        [36238, 4],
        [32857, 4],
        [35898, 4],
        [33325, 2],
        [33332, 2],
        [33327, 4],
        [33338, 4],
        [34842, 8],
        [36214, 8],
        [33326, 4],
        [33334, 4],
        [33333, 4],
        [33328, 8],
        [33340, 8],
        [34836, 16],
        [36208, 16],
        [33189, 2],
        [33190, 4],
        [36012, 4],
        [35056, 4],
        [36013, 8],
        [36168, 1]
      ]);

    function Af(ff, tf) {
      switch (tf) {
        case uf:
        case Xf:
        case of:
          return 2;
        case Cf:
        case wf:
        case Uf:
        case Jf:
          return 4;
        case rf:
          return 8
      }
      return (tf === af || tf === df ? 1 : tf === zf || tf === sf || tf === Df ? 4 : 2) * function(ff) {
        switch (ff) {
          case Tf:
          case Of:
          case kf:
            return 2;
          case Kf:
          case lf:
            return 3;
          case Bf:
          case Qf:
            return 4;
          default:
            return 1
        }
      }(ff)
    }

    function Sf(ff) {
      var tf;
      return null !== (tf = Yf.get(ff)) && void 0 !== tf ? tf : 4
    }

    function Vf(ff, tf, If, bf) {
      let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Lf = 0;
      for (let nf = 0; nf < Math.max(1, tf); nf++) Lf += Math.max(1, If >> nf) * Math.max(1, bf >> nf) * ef;
      return Lf * Sf(ff)
    }

    function jf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ff instanceof ArrayBuffer) return ff.byteLength;
      if (!ArrayBuffer.isView(ff)) return 0;
      const bf = "BYTES_PER_ELEMENT" in ff ? ff.BYTES_PER_ELEMENT : 1,
        ef = ff.byteLength / bf,
        Lf = If > 0 ? If : ef - tf;
      return Math.max(0, Lf) * bf
    }

    function Rf(ff) {
      return "number" === typeof ff ? ff : 0
    }

    function Pf(ff, tf, If, bf, ef) {
      var Lf, nf, Ef;
      const af = function(ff) {
          var tf, If, bf, ef, Lf, nf, Ef, af;
          if ("object" !== typeof ff || null === ff || ArrayBuffer.isView(ff)) return null;
          const df = null !== (tf = null === (If = ff.constructor) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : "image",
            sf = ff,
            Df = null !== (bf = null !== (ef = null !== (Lf = sf.naturalWidth) && void 0 !== Lf ? Lf : sf.videoWidth) && void 0 !== ef ? ef : sf.displayWidth) && void 0 !== bf ? bf : sf.width,
            zf = null !== (nf = null !== (Ef = null !== (af = sf.naturalHeight) && void 0 !== af ? af : sf.videoHeight) && void 0 !== Ef ? Ef : sf.displayHeight) && void 0 !== nf ? nf : sf.height;
          return "number" !== typeof Df || "number" !== typeof zf ? null : {
            kind: df,
            width: Df,
            height: zf
          }
        }(ff),
        df = "number" === typeof bf ? bf : null !== (Lf = null === af || void 0 === af ? void 0 : af.width) && void 0 !== Lf ? Lf : 0,
        sf = "number" === typeof ef ? ef : null !== (nf = null === af || void 0 === af ? void 0 : af.height) && void 0 !== nf ? nf : 0;
      return {
        bytes: df * sf * Af(Rf(tf), Rf(If)),
        alloc: 0,
        w: df,
        h: sf,
        kind: null !== (Ef = null === af || void 0 === af ? void 0 : af.kind) && void 0 !== Ef ? Ef : "image"
      }
    }

    function yf(ff, tf, If, bf, ef, Lf) {
      const nf = Rf(tf),
        Ef = Rf(If),
        af = nf * Ef * Math.max(1, Rf(bf)) * Af(Rf(ef), Rf(Lf));
      return null === ff || void 0 === ff ? {
        bytes: 0,
        alloc: af,
        w: nf,
        h: Ef,
        kind: ""
      } : "number" === typeof ff ? {
        bytes: af,
        alloc: 0,
        w: nf,
        h: Ef,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ff) ? {
        bytes: af,
        alloc: 0,
        w: nf,
        h: Ef,
        kind: ""
      } : Pf(ff, ef, Lf, nf, Ef)
    }

    function mf(ff, tf, If) {
      return {
        bytes: "number" === typeof ff ? ff : jf(ff),
        alloc: 0,
        w: Rf(tf),
        h: Rf(If),
        kind: "compressed"
      }
    }

    function hf(ff, tf, If, bf) {
      return {
        bytes: jf(ff, Rf(If), Rf(bf)),
        alloc: tf,
        w: null,
        h: null,
        kind: ""
      }
    }
    class vf {
      constructor(ff, tf) {
        this.cols = ff, this.max = tf, this.rows = [], this.dropped = 0
      }
      push(ff) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(ff), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Nf(ff, tf) {
      return ff.indexOf(tf)
    }

    function Gf(ff) {
      return Math.round(10 * ff) / 10
    }
    const Zf = 5e3,
      xf = ["at", "tag", "Ss", "w", "h", "bytes", "callMs"],
      Mf = ["at", "key", "pipe"],
      Wf = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      qf = Nf(Wf, "read"),
      gf = Nf(Wf, "statusMs"),
      pf = Nf(Wf, "drawnBefore"),
      Ff = Nf(Wf, "firstDrawAt");
    class Hf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = ff, this.frame = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }, this.pass = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }, this.ups = new vf(xf, Zf), this.pipes = new vf(Mf, Zf), this.links = new vf(Wf, Zf), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(ff) {
        return null === this.main || ff === this.main
      }
      takeFrame() {
        const ff = this.frame;
        return this.frame = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }, ff
      }
      resetPass() {
        this.pass = {
          draws: 0,
          binds: 0,
          newPipes: 0,
          upCalls: 0,
          upBytes: 0,
          allocBytes: 0,
          readbacks: 0,
          clears: 0,
          flushes: 0
        }
      }
      install(ff) {
        const tf = (tf, If) => {
          ft(ff, tf, ((ff, tf, bf) => (this.counted(ff) && If(ff, tf), (0, Ef.h)(bf, ff, tf))))
        };
        ft(ff, "fenceSync", ((ff, tf, If) => (this.main = ff, (0, Ef.h)(If, ff, tf))));
        for (const If of ["createTexture", "createBuffer"]) ft(ff, If, ((ff, tf, If) => {
          var bf;
          const ef = (0, Ef.h)(If, ff, tf),
            Lf = null === (bf = window.bloxdRenderDebug) || void 0 === bf ? void 0 : bf.stallLabel;
          return null !== ef && "object" === typeof ef && Lf && (this.labels.set(ef, Lf), this.labelled++), ef
        }));
        tf("activeTexture", ((ff, tf) => {
          let [If] = tf;
          this.unit = If - nf.h.TEXTURE0
        })), tf("bindTexture", ((ff, tf) => {
          let [If, bf] = tf;
          this.frame.binds++, this.textures.set(65536 * this.unit + If, bf)
        }));
        for (const If of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) tf(If, ((ff, tf) => {
          this.frame.binds++;
          const bf = "bindBuffer" === If ? tf[1] : tf[2];
          tf[0] === nf.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = bf : this.elements.set(this.vao, bf) : this.buffers.set(tf[0], bf)
        }));
        tf("bindVertexArray", ((ff, tf) => {
          let [If] = tf;
          this.frame.binds++, this.vao = null !== If && void 0 !== If ? If : null
        })), tf("bindSampler", (() => {
          this.frame.binds++
        })), tf("useProgram", ((ff, tf) => {
          let [If] = tf;
          this.frame.binds++, this.program = null !== If && void 0 !== If ? If : null
        })), tf("bindFramebuffer", ((ff, tf) => {
          let [If, bf] = tf;
          if (this.frame.binds++, If !== nf.h.FRAMEBUFFER && If !== nf.h.DRAW_FRAMEBUFFER) return;
          const ef = null !== bf && void 0 !== bf ? bf : null;
          var Lf;
          ef !== this.drawTarget && (null === (Lf = this.onTargetSwitch) || void 0 === Lf || Lf.call(this, ff));
          this.drawTarget = ef
        }));
        for (const If of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) tf(If, (() => {
          this.draw()
        }));
        for (const If of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) tf(If, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        tf("flush", (() => {
          this.frame.flushes++
        }));
        for (const If of ["readPixels", "getBufferSubData"]) tf(If, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(tf), this.installUploads(ff), this.installLinks(ff, tf), ft(ff, "getExtension", ((ff, tf, If) => {
          const bf = (0, Ef.h)(If, ff, tf);
          return "WEBGL_multi_draw" === tf[0] && null !== bf && "object" === typeof bf && this.wrapMultiDraw(ff, bf), bf
        }))
      }
      draw() {
        var ff, tf;
        this.frame.draws++, this.pass.draws++;
        const If = this.program;
        if (null === If || this.drawn.has(If)) return;
        this.drawn.add(If), this.frame.newPipes++, this.pass.newPipes++;
        const bf = Gf(this.now()),
          ef = this.programs.get(If);
        null !== ef && void 0 !== ef && ef.link && null === ef.link[Ff] && (ef.link[Ff] = bf), this.pipes.push([bf, null !== (ff = null === ef || void 0 === ef ? void 0 : ef.name) && void 0 !== ff ? ff : "?", null !== (tf = null === ef || void 0 === ef ? void 0 : ef.id) && void 0 !== tf ? tf : 0])
      }
      wrapMultiDraw(ff, tf) {
        var If = this;
        const bf = tf;
        if (!bf.bloxdStall) {
          bf.bloxdStall = !0;
          for (const ef of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Lf = bf[ef];
            "function" === typeof Lf && (bf[ef] = function() {
              If.counted(ff) && If.draw();
              for (var bf = arguments.length, ef = new Array(bf), nf = 0; nf < bf; nf++) ef[nf] = arguments[nf];
              return (0, Ef.h)(Lf, tf, ef)
            })
          }
        }
      }
      installAllocations(ff) {
        ff("texStorage2D", ((ff, tf) => {
          const [, If, bf, ef, Lf] = tf;
          this.frame.allocBytes += Vf(bf, If, ef, Lf)
        })), ff("texStorage3D", ((ff, tf) => {
          const [, If, bf, ef, Lf, nf] = tf;
          this.frame.allocBytes += Vf(bf, If, ef, Lf, nf)
        })), ff("renderbufferStorage", ((ff, tf) => {
          const [, If, bf, ef] = tf;
          this.frame.allocBytes += bf * ef * Sf(If)
        })), ff("renderbufferStorageMultisample", ((ff, tf) => {
          const [, If, bf, ef, Lf] = tf;
          this.frame.allocBytes += Math.max(1, If) * ef * Lf * Sf(bf)
        }))
      }
      installUploads(ff) {
        const tf = (tf, If) => {
          ft(ff, tf, ((ff, bf, ef) => {
            if (!this.counted(ff)) return (0, Ef.h)(ef, ff, bf);
            const Lf = this.now(),
              nf = (0, Ef.h)(ef, ff, bf);
            return this.uploaded(tf, bf, If(bf), Lf, this.now() - Lf), nf
          }))
        };
        tf("texImage2D", (ff => 6 === ff.length ? Pf(ff[5], ff[3], ff[4]) : yf(ff[8], ff[3], ff[4], 1, ff[6], ff[7]))), tf("texSubImage2D", (ff => 7 === ff.length ? Pf(ff[6], ff[4], ff[5]) : yf(ff[8], ff[4], ff[5], 1, ff[6], ff[7]))), tf("texImage3D", (ff => yf(ff[9], ff[3], ff[4], ff[5], ff[7], ff[8]))), tf("texSubImage3D", (ff => yf(ff[10], ff[5], ff[6], ff[7], ff[8], ff[9]))), tf("compressedTexImage2D", (ff => mf(ff[6], ff[3], ff[4]))), tf("compressedTexSubImage2D", (ff => mf(ff[7], ff[4], ff[5]))), tf("bufferData", (ff => "number" === typeof ff[1] ? hf(0, ff[1]) : hf(ff[1], 0, ff[3], ff[4]))), tf("bufferSubData", (ff => hf(ff[2], 0, ff[3], ff[4])))
      }
      uploaded(ff, tf, If, bf, ef) {
        if (this.frame.allocBytes += If.alloc, 0 !== If.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += If.bytes, this.pass.upBytes += If.bytes, If.bytes >= 65536 || ef >= 10) {
            const Lf = this.tagOf(ff, tf[0]);
            this.ups.push([Gf(bf), Lf, If.kind ? `${ff}:${If.kind}` : ff, If.w, If.h, If.bytes, Gf(ef)])
          }
          var Lf;
          if (If.bytes >= 1048576) null === (Lf = this.onBigUpload) || void 0 === Lf || Lf.call(this)
        }
      }
      tagOf(ff, tf) {
        let If;
        if (ff.startsWith("buffer")) If = tf !== nf.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(tf) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ff = tf > nf.h.TEXTURE_CUBE_MAP && tf <= nf.h.TEXTURE_CUBE_MAP + 7 ? nf.h.TEXTURE_CUBE_MAP : tf;
          If = this.textures.get(65536 * this.unit + ff)
        }
        return If && this.labels.get(If) || "?"
      }
      installLinks(ff, tf) {
        tf("shaderSource", ((ff, tf) => {
          let [If, bf] = tf;
          "string" === typeof bf && this.sources.set(If, bf)
        })), tf("attachShader", ((ff, tf) => {
          var If;
          let [bf, ef] = tf;
          const Lf = null !== (If = this.attached.get(bf)) && void 0 !== If ? If : [];
          Lf.push(ef), this.attached.set(bf, Lf)
        })), tf("linkProgram", ((ff, tf) => {
          var If;
          let [bf] = tf;
          const ef = null !== (If = this.programs.get(bf)) && void 0 !== If ? If : {
            id: this.nextProgram++,
            name: this.nameOf(bf),
            link: null
          };
          this.programs.set(bf, ef), ef.link && null === ef.link[qf] && this.linksPending--, ef.link = [ef.id, ef.name, Gf(this.now()), null, null, 0, null], this.linksPending++, this.links.push(ef.link)
        })), ft(ff, "getProgramParameter", ((ff, tf, If) => {
          var bf;
          const ef = tf[1] === nf.h.LINK_STATUS && this.counted(ff) ? this.programs.get(tf[0]) : void 0;
          if (null !== (null === ef || void 0 === ef || null === (bf = ef.link) || void 0 === bf ? void 0 : bf[qf])) return (0, Ef.h)(If, ff, tf);
          const Lf = this.now(),
            af = (0, Ef.h)(If, ff, tf),
            df = this.now(),
            sf = ef.link;
          return sf[qf] = Gf(df), sf[gf] = Gf(df - Lf), sf[pf] = null === sf[Ff] ? 0 : 1, this.linksPending--, af
        }))
      }
      nameOf(ff) {
        for (const ef of null !== (tf = this.attached.get(ff)) && void 0 !== tf ? tf : []) {
          var tf, If, bf;
          const ff = null === (If = nf.D.exec(null !== (bf = this.sources.get(ef)) && void 0 !== bf ? bf : "")) || void 0 === If ? void 0 : If[1];
          if (ff) return ff
        }
        return "?"
      }
    }

    function ft(ff, tf, If) {
      (0, Ef.j)(ff, tf, (ff => function() {
        for (var tf = arguments.length, bf = new Array(tf), ef = 0; ef < tf; ef++) bf[ef] = arguments[ef];
        return If(this, bf, ff)
      }))
    }
    const tt = 37143;
    class It {
      constructor(ff) {
        this.fenceSync = ff, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ff, tf, If) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const bf = this.fenceSync(ff);
        return null === bf ? (this.skipped++, !1) : (this.pending.push({
          gl: ff,
          sync: bf,
          row: tf,
          doneCol: If
        }), !0)
      }
      poll(ff, tf) {
        if (0 === this.pending.length) return;
        this.polls++;
        const If = null === tf || ff - tf > 8;
        let bf = 0;
        for (const ef of this.pending) {
          if (ef.gl.isContextLost()) {
            bf++;
            continue
          }
          const tf = ef.gl.getSyncParameter(ef.sync, 37140);
          if (37144 === tf) break;
          37145 === tf ? (ef.row[ef.doneCol] = Gf(ff), ef.row[ef.doneCol + 1] = If ? 1 : 0, If && this.lateDone++, ef.gl.deleteSync(ef.sync), bf++) : (ef.row[ef.doneCol + 1] = -1, bf++)
        }
        this.pending.splice(0, bf)
      }
      dropAll() {
        for (const ff of this.pending) ff.gl.isContextLost() || ff.gl.deleteSync(ff.sync);
        this.pending.length = 0
      }
    }

    function bt(ff) {
      return tf => {
        Reflect.apply(ff, tf, [])
      }
    }
    const et = ["due", "ran", "n"];
    class Lt {
      constructor(ff, tf) {
        this.clock = ff, this.aU = tf, this.rows = new vf(et, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.tD = () => {
          const ff = this.clock.now();
          this.keep(this.due, ff);
          const tf = this.lastRan;
          this.lastRan = ff, this.aU(ff, tf), ff >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(ff) {
        this.stopAtMs = ff, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(ff) {
        this.stopAtMs = ff
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.tD, 4)
      }
      keep(ff, tf) {
        const If = tf - ff <= 2;
        if (If && null !== this.run) return this.run[1] = Gf(tf), void this.run[2]++;
        const bf = [Gf(ff), Gf(tf), 1];
        this.run = this.rows.push(bf) && If ? bf : null
      }
    }
    var nt = If(1603);
    const Et = 40,
      dt = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      ct = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class st extends vf {
      constructor() {
        super(dt, 6e3), this.scriptCols = ct, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Dt(ff) {
      const tf = String(null !== ff && void 0 !== ff ? ff : ""),
        If = tf.search(/[?#]/);
      return (If < 0 ? tf : tf.slice(0, If)).slice(0, 300)
    }

    function zt(ff) {
      const tf = String(null !== ff && void 0 !== ff ? ff : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(tf) ? Dt(tf) : tf).slice(0, 200)
    }

    function ut(ff) {
      return "number" === typeof ff ? Gf(ff) : null
    }

    function Xt() {
      const ff = new st;
      return ff.supported = null !== (0, nt.e)("long-animation-frame", (tf => {
        ff.push(function(ff) {
          const tf = Array.from(ff.scripts);
          return [ut(ff.startTime), ut(ff.duration), ut(ff.blockingDuration), ut(ff.renderStart), ut(ff.styleAndLayoutStart), Math.max(0, tf.length - Et), tf.slice(0, Et).map((ff => {
            var tf, If, bf, ef;
            return [String(null !== (tf = ff.name) && void 0 !== tf ? tf : "").slice(0, 80), zt(ff.invoker), String(null !== (If = ff.invokerType) && void 0 !== If ? If : ""), Dt(ff.sourceURL), String(null !== (bf = ff.sourceFunctionName) && void 0 !== bf ? bf : "").slice(0, 120), null !== (ef = ff.sourceCharPosition) && void 0 !== ef ? ef : null, ut(ff.startTime), ut(ff.executionStart), ut(ff.duration), ut(ff.forcedStyleAndLayoutDuration), ut(ff.pauseDuration)]
          }))]
        }(tf))
      })), ff
    }
    const ot = 12e4,
      Ct = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      wt = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Ut = Nf(Ct, "sub"),
      Jt = Nf(Ct, "done"),
      rt = Nf(wt, "f"),
      Tt = Nf(wt, "done");
    class Ot {
      constructor(ff, tf, If, bf, ef) {
        this.gl = ff, this.clock = If, this.options = ef, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.tD = (ff, tf) => {
          this.fences.poll(ff, tf), null !== this.until && ff >= this.until && this.endCapture()
        }, this.targetSwitch = ff => {
          if (null === this.until || ff !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const tf = this.gl.pass;
          if (tf.draws + tf.clears + tf.upBytes === 0 || ff.isContextLost()) return;
          const If = [null, this.segsThisFrame.length, Gf(this.clock.now()), null, null, tf.draws, tf.newPipes, tf.upBytes];
          this.fences.put(ff, If, Tt) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(If), this.record.segs.push(If))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new It(tf), this.heartbeat = new Lt(If, this.tD), ff.onTargetSwitch = this.targetSwitch, ff.onBigUpload = this.bigUpload;
        const Lf = this.fences;
        this.record = {
          version: 1,
          segFences: ef.segFences,
          get labelled() {
            return ff.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new vf(Ct, 12e3),
          segs: new vf(wt, 4e4),
          ups: ff.ups,
          pipes: ff.pipes,
          links: ff.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Lf.polls
            },
            get lateN() {
              return Lf.lateDone
            },
            get skipped() {
              return Lf.skipped
            }
          },
          loaf: bf
        }
      }
      joined() {
        const ff = this.clock.now();
        this.record.joined.push(Gf(ff)), this.setUntil(ff + ot), this.heartbeat.start(ff + ot)
      }
      view() {
        const ff = this.clock.now();
        this.record.view = Gf(ff), this.framesSinceView = 0, null !== this.until && (this.setUntil(ff + 25e3), this.heartbeat.stopAt(ff + 25e3))
      }
      frame(ff, tf) {
        const If = this.gl.takeFrame(),
          ef = this.gl.main,
          Lf = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const nf = ff.headerWord(bf.K.FrameIndex);
        for (const bf of Lf) bf[rt] = nf;
        if (null === this.until) return void this.gl.resetPass();
        const Ef = ff.headerWord(bf.K.Pacing) & bf.ib.AheadMask,
          af = [nf, Gf(tf), null, null, null, If.draws, If.binds, If.newPipes, If.upCalls];
        af.push(If.upBytes, If.allocBytes, If.readbacks, this.gl.linksPending, Ef);
        if ((If.draws + If.clears + If.upCalls + If.binds > 0 || this.uploadOwed) && null !== ef && !ef.isContextLost()) {
          const ff = Gf(this.clock.now());
          this.fences.put(ef, af, Jt) && (af[Ut] = ff, this.lastFenced = af, If.flushes > 0 && this.options.flush(ef))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(af)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ff) {
        this.until = ff, this.record.until = Gf(ff)
      }
      watched() {
        if (null === this.watchedNow) {
          const ff = null !== this.framesSinceView && this.framesSinceView < 300,
            tf = this.lastFenced,
            If = null === tf || void 0 === tf ? void 0 : tf[Ut],
            bf = null !== tf && null === tf[Jt] && "number" === typeof If && this.clock.now() - If >= 100;
          this.watchedNow = ff || bf
        }
        return this.watchedNow
      }
    }
    let kt = null;

    function Kt() {
      if (null !== kt) return kt;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Lf.c)().stallLabels = "1";
      const ff = WebGL2RenderingContext.prototype,
        tf = (If = ff.fenceSync, ff => Reflect.apply(If, ff, [tt, 0]));
      var If;
      const bf = {
          flush: bt(ff.flush),
          segFences: "0" !== (0, ef.k)("stallSegs")
        },
        nf = new Hf;
      nf.install(ff);
      const Ef = {
        now: () => performance.now(),
        setTimeout: (ff, tf) => window.setTimeout(ff, tf),
        clearTimeout: ff => {
          window.clearTimeout(ff)
        }
      };
      return kt = new Ot(nf, tf, Ef, Xt(), bf), window.bloxdStall = kt.record, kt
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);