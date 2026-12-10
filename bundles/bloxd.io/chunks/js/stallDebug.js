export const id = 74;
export const ids = [74];
export const modules = {
  6808: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Br,
      F: () => Kr,
      G: () => Lr,
      I: () => Fr,
      J: () => Dr,
      K: () => Vr,
      O: () => zr,
      R: () => pr,
      b: () => Rr,
      d: () => gr,
      e: () => Xr,
      g: () => mr,
      k: () => Nr,
      l: () => dr,
      n: () => nr,
      p: () => Sr,
      q: () => xr,
      r: () => Er,
      v: () => Ur,
      x: () => Zr
    });
    const mr = {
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
      xr = "_vs2fs_location0";

    function Vr(rr) {
      return rr.replace(`\nvec3 ${xr} = vec3(0);\n`, `\nout vec3 ${xr};\n`)
    }
    const Zr = 0,
      dr = 4,
      Rr = 6,
      gr = [0, 1, 2, 0, 2, 3],
      Xr = 2048,
      nr = 4,
      Sr = 256,
      Er = 64,
      Br = 268435456,
      Nr = 65536,
      Ur = /^#version [^\n]*\/\/ program (\S+)$/m;

    function zr(rr) {
      return null === rr.name ? `#${rr.id}` : `#${rr.id} ${rr.name}`
    }
    const Dr = [],
      pr = new WeakMap,
      Kr = new WeakMap,
      Lr = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let lr = 1;
    const Qr = new WeakMap;

    function Fr(rr) {
      if (null === rr) return 0;
      let Wr = Qr.get(rr);
      return void 0 === Wr && (Wr = lr++, Qr.set(rr, Wr)), Wr
    }
  },
  6817: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      g: () => Vr,
      i: () => Zr,
      j: () => dr
    });
    var mr = or(6820);
    const xr = 20,
      Vr = 24,
      Zr = Reflect.apply;

    function dr(rr, Wr, or) {
      if (!rr) return;
      const xr = rr[Wr];
      if ("function" === typeof xr) {
        const Vr = or(xr);
        rr[Wr] = Vr, (0, mr.k)(Vr, xr)
      }
    }
  },
  54222: (rr, Wr, or) => {
    or.d(Wr, {
      startStallDebug: () => lW
    });
    var mr = or(7003),
      xr = or(2763),
      Vr = or(6254),
      Zr = or(6808),
      dr = or(6817);
    const Rr = 5121,
      gr = 5120,
      Xr = 5125,
      nr = 5124,
      Sr = 5126,
      Er = 32819,
      Br = 32820,
      Nr = 33635,
      Ur = 33640,
      zr = 35899,
      Dr = 35902,
      pr = 34042,
      Kr = 36269,
      Lr = 33319,
      lr = 33320,
      Qr = 6410,
      Fr = 6407,
      ar = 36248,
      Cr = 6408,
      Ar = 36249,
      fr = new Map([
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

    function wr(rr, Wr) {
      switch (Wr) {
        case Er:
        case Br:
        case Nr:
          return 2;
        case Ur:
        case zr:
        case Dr:
        case pr:
          return 4;
        case Kr:
          return 8
      }
      return (Wr === Rr || Wr === gr ? 1 : Wr === Sr || Wr === Xr || Wr === nr ? 4 : 2) * function(rr) {
        switch (rr) {
          case Lr:
          case lr:
          case Qr:
            return 2;
          case Fr:
          case ar:
            return 3;
          case Cr:
          case Ar:
            return 4;
          default:
            return 1
        }
      }(rr)
    }

    function Or(rr) {
      var Wr;
      return null !== (Wr = fr.get(rr)) && void 0 !== Wr ? Wr : 4
    }

    function kr(rr, Wr, or, mr) {
      let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Vr = 0;
      for (let Zr = 0; Zr < Math.max(1, Wr); Zr++) Vr += Math.max(1, or >> Zr) * Math.max(1, mr >> Zr) * xr;
      return Vr * Or(rr)
    }

    function hr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (rr instanceof ArrayBuffer) return rr.byteLength;
      if (!ArrayBuffer.isView(rr)) return 0;
      const mr = "BYTES_PER_ELEMENT" in rr ? rr.BYTES_PER_ELEMENT : 1,
        xr = rr.byteLength / mr,
        Vr = or > 0 ? or : xr - Wr;
      return Math.max(0, Vr) * mr
    }

    function cr(rr) {
      return "number" === typeof rr ? rr : 0
    }

    function br(rr, Wr, or, mr, xr) {
      var Vr, Zr, dr;
      const Rr = function(rr) {
          var Wr, or, mr, xr, Vr, Zr, dr, Rr;
          if ("object" !== typeof rr || null === rr || ArrayBuffer.isView(rr)) return null;
          const gr = null !== (Wr = null === (or = rr.constructor) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : "image",
            Xr = rr,
            nr = null !== (mr = null !== (xr = null !== (Vr = Xr.naturalWidth) && void 0 !== Vr ? Vr : Xr.videoWidth) && void 0 !== xr ? xr : Xr.displayWidth) && void 0 !== mr ? mr : Xr.width,
            Sr = null !== (Zr = null !== (dr = null !== (Rr = Xr.naturalHeight) && void 0 !== Rr ? Rr : Xr.videoHeight) && void 0 !== dr ? dr : Xr.displayHeight) && void 0 !== Zr ? Zr : Xr.height;
          return "number" !== typeof nr || "number" !== typeof Sr ? null : {
            kind: gr,
            width: nr,
            height: Sr
          }
        }(rr),
        gr = "number" === typeof mr ? mr : null !== (Vr = null === Rr || void 0 === Rr ? void 0 : Rr.width) && void 0 !== Vr ? Vr : 0,
        Xr = "number" === typeof xr ? xr : null !== (Zr = null === Rr || void 0 === Rr ? void 0 : Rr.height) && void 0 !== Zr ? Zr : 0;
      return {
        bytes: gr * Xr * wr(cr(Wr), cr(or)),
        alloc: 0,
        w: gr,
        h: Xr,
        kind: null !== (dr = null === Rr || void 0 === Rr ? void 0 : Rr.kind) && void 0 !== dr ? dr : "image"
      }
    }

    function Gr(rr, Wr, or, mr, xr, Vr) {
      const Zr = cr(Wr),
        dr = cr(or),
        Rr = Zr * dr * Math.max(1, cr(mr)) * wr(cr(xr), cr(Vr));
      return null === rr || void 0 === rr ? {
        bytes: 0,
        alloc: Rr,
        w: Zr,
        h: dr,
        kind: ""
      } : "number" === typeof rr ? {
        bytes: Rr,
        alloc: 0,
        w: Zr,
        h: dr,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(rr) ? {
        bytes: Rr,
        alloc: 0,
        w: Zr,
        h: dr,
        kind: ""
      } : br(rr, xr, Vr, Zr, dr)
    }

    function tr(rr, Wr, or) {
      return {
        bytes: "number" === typeof rr ? rr : hr(rr),
        alloc: 0,
        w: cr(Wr),
        h: cr(or),
        kind: "compressed"
      }
    }

    function er(rr, Wr, or, mr) {
      return {
        bytes: hr(rr, cr(or), cr(mr)),
        alloc: Wr,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Ir {
      constructor(rr, Wr) {
        this.cols = rr, this.max = Wr, this.rows = [], this.dropped = 0
      }
      push(rr) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(rr), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function vr(rr, Wr) {
      return rr.indexOf(Wr)
    }

    function Mr(rr) {
      return Math.round(10 * rr) / 10
    }
    const Jr = 5e3,
      qr = ["at", "tag", "Fn", "w", "h", "bytes", "callMs"],
      Hr = ["at", "key", "pipe"],
      ur = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Tr = vr(ur, "read"),
      Yr = vr(ur, "statusMs"),
      sr = vr(ur, "drawnBefore"),
      yr = vr(ur, "firstDrawAt");
    class ir {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = rr, this.frame = {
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
        }, this.ups = new Ir(qr, Jr), this.pipes = new Ir(Hr, Jr), this.links = new Ir(ur, Jr), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(rr) {
        return null === this.main || rr === this.main
      }
      takeFrame() {
        const rr = this.frame;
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
        }, rr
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
      install(rr) {
        const Wr = (Wr, or) => {
          Pr(rr, Wr, ((rr, Wr, mr) => (this.counted(rr) && or(rr, Wr), (0, dr.i)(mr, rr, Wr))))
        };
        Pr(rr, "fenceSync", ((rr, Wr, or) => (this.main = rr, (0, dr.i)(or, rr, Wr))));
        for (const or of ["createTexture", "createBuffer"]) Pr(rr, or, ((rr, Wr, or) => {
          var mr;
          const xr = (0, dr.i)(or, rr, Wr),
            Vr = null === (mr = window.bloxdRenderDebug) || void 0 === mr ? void 0 : mr.stallLabel;
          return null !== xr && "object" === typeof xr && Vr && (this.labels.set(xr, Vr), this.labelled++), xr
        }));
        Wr("activeTexture", ((rr, Wr) => {
          let [or] = Wr;
          this.unit = or - Zr.g.TEXTURE0
        })), Wr("bindTexture", ((rr, Wr) => {
          let [or, mr] = Wr;
          this.frame.binds++, this.textures.set(65536 * this.unit + or, mr)
        }));
        for (const or of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Wr(or, ((rr, Wr) => {
          this.frame.binds++;
          const mr = "bindBuffer" === or ? Wr[1] : Wr[2];
          Wr[0] === Zr.g.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = mr : this.elements.set(this.vao, mr) : this.buffers.set(Wr[0], mr)
        }));
        Wr("bindVertexArray", ((rr, Wr) => {
          let [or] = Wr;
          this.frame.binds++, this.vao = null !== or && void 0 !== or ? or : null
        })), Wr("bindSampler", (() => {
          this.frame.binds++
        })), Wr("useProgram", ((rr, Wr) => {
          let [or] = Wr;
          this.frame.binds++, this.program = null !== or && void 0 !== or ? or : null
        })), Wr("bindFramebuffer", ((rr, Wr) => {
          let [or, mr] = Wr;
          if (this.frame.binds++, or !== Zr.g.FRAMEBUFFER && or !== Zr.g.DRAW_FRAMEBUFFER) return;
          const xr = null !== mr && void 0 !== mr ? mr : null;
          var Vr;
          xr !== this.drawTarget && (null === (Vr = this.onTargetSwitch) || void 0 === Vr || Vr.call(this, rr));
          this.drawTarget = xr
        }));
        for (const or of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Wr(or, (() => {
          this.draw()
        }));
        for (const or of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Wr(or, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Wr("flush", (() => {
          this.frame.flushes++
        }));
        for (const or of ["readPixels", "getBufferSubData"]) Wr(or, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Wr), this.installUploads(rr), this.installLinks(rr, Wr), Pr(rr, "getExtension", ((rr, Wr, or) => {
          const mr = (0, dr.i)(or, rr, Wr);
          return "WEBGL_multi_draw" === Wr[0] && null !== mr && "object" === typeof mr && this.wrapMultiDraw(rr, mr), mr
        }))
      }
      draw() {
        var rr, Wr;
        this.frame.draws++, this.pass.draws++;
        const or = this.program;
        if (null === or || this.drawn.has(or)) return;
        this.drawn.add(or), this.frame.newPipes++, this.pass.newPipes++;
        const mr = Mr(this.now()),
          xr = this.programs.get(or);
        null !== xr && void 0 !== xr && xr.link && null === xr.link[yr] && (xr.link[yr] = mr), this.pipes.push([mr, null !== (rr = null === xr || void 0 === xr ? void 0 : xr.name) && void 0 !== rr ? rr : "?", null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.id) && void 0 !== Wr ? Wr : 0])
      }
      wrapMultiDraw(rr, Wr) {
        var or = this;
        const mr = Wr;
        if (!mr.bloxdStall) {
          mr.bloxdStall = !0;
          for (const xr of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Vr = mr[xr];
            "function" === typeof Vr && (mr[xr] = function() {
              or.counted(rr) && or.draw();
              for (var mr = arguments.length, xr = new Array(mr), Zr = 0; Zr < mr; Zr++) xr[Zr] = arguments[Zr];
              return (0, dr.i)(Vr, Wr, xr)
            })
          }
        }
      }
      installAllocations(rr) {
        rr("texStorage2D", ((rr, Wr) => {
          const [, or, mr, xr, Vr] = Wr;
          this.frame.allocBytes += kr(mr, or, xr, Vr)
        })), rr("texStorage3D", ((rr, Wr) => {
          const [, or, mr, xr, Vr, Zr] = Wr;
          this.frame.allocBytes += kr(mr, or, xr, Vr, Zr)
        })), rr("renderbufferStorage", ((rr, Wr) => {
          const [, or, mr, xr] = Wr;
          this.frame.allocBytes += mr * xr * Or(or)
        })), rr("renderbufferStorageMultisample", ((rr, Wr) => {
          const [, or, mr, xr, Vr] = Wr;
          this.frame.allocBytes += Math.max(1, or) * xr * Vr * Or(mr)
        }))
      }
      installUploads(rr) {
        const Wr = (Wr, or) => {
          Pr(rr, Wr, ((rr, mr, xr) => {
            if (!this.counted(rr)) return (0, dr.i)(xr, rr, mr);
            const Vr = this.now(),
              Zr = (0, dr.i)(xr, rr, mr);
            return this.uploaded(Wr, mr, or(mr), Vr, this.now() - Vr), Zr
          }))
        };
        Wr("texImage2D", (rr => 6 === rr.length ? br(rr[5], rr[3], rr[4]) : Gr(rr[8], rr[3], rr[4], 1, rr[6], rr[7]))), Wr("texSubImage2D", (rr => 7 === rr.length ? br(rr[6], rr[4], rr[5]) : Gr(rr[8], rr[4], rr[5], 1, rr[6], rr[7]))), Wr("texImage3D", (rr => Gr(rr[9], rr[3], rr[4], rr[5], rr[7], rr[8]))), Wr("texSubImage3D", (rr => Gr(rr[10], rr[5], rr[6], rr[7], rr[8], rr[9]))), Wr("compressedTexImage2D", (rr => tr(rr[6], rr[3], rr[4]))), Wr("compressedTexSubImage2D", (rr => tr(rr[7], rr[4], rr[5]))), Wr("bufferData", (rr => "number" === typeof rr[1] ? er(0, rr[1]) : er(rr[1], 0, rr[3], rr[4]))), Wr("bufferSubData", (rr => er(rr[2], 0, rr[3], rr[4])))
      }
      uploaded(rr, Wr, or, mr, xr) {
        if (this.frame.allocBytes += or.alloc, 0 !== or.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += or.bytes, this.pass.upBytes += or.bytes, or.bytes >= 65536 || xr >= 10) {
            const Vr = this.tagOf(rr, Wr[0]);
            this.ups.push([Mr(mr), Vr, or.kind ? `${rr}:${or.kind}` : rr, or.w, or.h, or.bytes, Mr(xr)])
          }
          var Vr;
          if (or.bytes >= 1048576) null === (Vr = this.onBigUpload) || void 0 === Vr || Vr.call(this)
        }
      }
      tagOf(rr, Wr) {
        let or;
        if (rr.startsWith("buffer")) or = Wr !== Zr.g.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Wr) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const rr = Wr > Zr.g.TEXTURE_CUBE_MAP && Wr <= Zr.g.TEXTURE_CUBE_MAP + 7 ? Zr.g.TEXTURE_CUBE_MAP : Wr;
          or = this.textures.get(65536 * this.unit + rr)
        }
        return or && this.labels.get(or) || "?"
      }
      installLinks(rr, Wr) {
        Wr("shaderSource", ((rr, Wr) => {
          let [or, mr] = Wr;
          "string" === typeof mr && this.sources.set(or, mr)
        })), Wr("attachShader", ((rr, Wr) => {
          var or;
          let [mr, xr] = Wr;
          const Vr = null !== (or = this.attached.get(mr)) && void 0 !== or ? or : [];
          Vr.push(xr), this.attached.set(mr, Vr)
        })), Wr("linkProgram", ((rr, Wr) => {
          var or;
          let [mr] = Wr;
          const xr = null !== (or = this.programs.get(mr)) && void 0 !== or ? or : {
            id: this.nextProgram++,
            name: this.nameOf(mr),
            link: null
          };
          this.programs.set(mr, xr), xr.link && null === xr.link[Tr] && this.linksPending--, xr.link = [xr.id, xr.name, Mr(this.now()), null, null, 0, null], this.linksPending++, this.links.push(xr.link)
        })), Pr(rr, "getProgramParameter", ((rr, Wr, or) => {
          var mr;
          const xr = Wr[1] === Zr.g.LINK_STATUS && this.counted(rr) ? this.programs.get(Wr[0]) : void 0;
          if (null !== (null === xr || void 0 === xr || null === (mr = xr.link) || void 0 === mr ? void 0 : mr[Tr])) return (0, dr.i)(or, rr, Wr);
          const Vr = this.now(),
            Rr = (0, dr.i)(or, rr, Wr),
            gr = this.now(),
            Xr = xr.link;
          return Xr[Tr] = Mr(gr), Xr[Yr] = Mr(gr - Vr), Xr[sr] = null === Xr[yr] ? 0 : 1, this.linksPending--, Rr
        }))
      }
      nameOf(rr) {
        for (const xr of null !== (Wr = this.attached.get(rr)) && void 0 !== Wr ? Wr : []) {
          var Wr, or, mr;
          const rr = null === (or = Zr.v.exec(null !== (mr = this.sources.get(xr)) && void 0 !== mr ? mr : "")) || void 0 === or ? void 0 : or[1];
          if (rr) return rr
        }
        return "?"
      }
    }

    function Pr(rr, Wr, or) {
      (0, dr.j)(rr, Wr, (rr => function() {
        for (var Wr = arguments.length, mr = new Array(Wr), xr = 0; xr < Wr; xr++) mr[xr] = arguments[xr];
        return or(this, mr, rr)
      }))
    }
    const jr = 37143;
    class rW {
      constructor(rr) {
        this.fenceSync = rr, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(rr, Wr, or) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const mr = this.fenceSync(rr);
        return null === mr ? (this.skipped++, !1) : (this.pending.push({
          gl: rr,
          sync: mr,
          row: Wr,
          doneCol: or
        }), !0)
      }
      poll(rr, Wr) {
        if (0 === this.pending.length) return;
        this.polls++;
        const or = null === Wr || rr - Wr > 8;
        let mr = 0;
        for (const xr of this.pending) {
          if (xr.gl.isContextLost()) {
            mr++;
            continue
          }
          const Wr = xr.gl.getSyncParameter(xr.sync, 37140);
          if (37144 === Wr) break;
          37145 === Wr ? (xr.row[xr.doneCol] = Mr(rr), xr.row[xr.doneCol + 1] = or ? 1 : 0, or && this.lateDone++, xr.gl.deleteSync(xr.sync), mr++) : (xr.row[xr.doneCol + 1] = -1, mr++)
        }
        this.pending.splice(0, mr)
      }
      dropAll() {
        for (const rr of this.pending) rr.gl.isContextLost() || rr.gl.deleteSync(rr.sync);
        this.pending.length = 0
      }
    }

    function WW(rr) {
      return Wr => {
        Reflect.apply(rr, Wr, [])
      }
    }
    const oW = ["due", "ran", "n"];
    class mW {
      constructor(rr, Wr) {
        this.clock = rr, this.hK = Wr, this.rows = new Ir(oW, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.yn = () => {
          const rr = this.clock.now();
          this.keep(this.due, rr);
          const Wr = this.lastRan;
          this.lastRan = rr, this.hK(rr, Wr), rr >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(rr) {
        this.stopAtMs = rr, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(rr) {
        this.stopAtMs = rr
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.yn, 4)
      }
      keep(rr, Wr) {
        const or = Wr - rr <= 2;
        if (or && null !== this.run) return this.run[1] = Mr(Wr), void this.run[2]++;
        const mr = [Mr(rr), Mr(Wr), 1];
        this.run = this.rows.push(mr) && or ? mr : null
      }
    }
    var xW = or(1552);
    const VW = 40,
      ZW = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      dW = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class RW extends Ir {
      constructor() {
        super(ZW, 6e3), this.scriptCols = dW, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function gW(rr) {
      const Wr = String(null !== rr && void 0 !== rr ? rr : ""),
        or = Wr.search(/[?#]/);
      return (or < 0 ? Wr : Wr.slice(0, or)).slice(0, 300)
    }

    function XW(rr) {
      const Wr = String(null !== rr && void 0 !== rr ? rr : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Wr) ? gW(Wr) : Wr).slice(0, 200)
    }

    function nW(rr) {
      return "number" === typeof rr ? Mr(rr) : null
    }

    function SW() {
      const rr = new RW;
      return rr.supported = null !== (0, xW.c)("long-animation-frame", (Wr => {
        rr.push(function(rr) {
          const Wr = Array.from(rr.scripts);
          return [nW(rr.startTime), nW(rr.duration), nW(rr.blockingDuration), nW(rr.renderStart), nW(rr.styleAndLayoutStart), Math.max(0, Wr.length - VW), Wr.slice(0, VW).map((rr => {
            var Wr, or, mr, xr;
            return [String(null !== (Wr = rr.name) && void 0 !== Wr ? Wr : "").slice(0, 80), XW(rr.invoker), String(null !== (or = rr.invokerType) && void 0 !== or ? or : ""), gW(rr.sourceURL), String(null !== (mr = rr.sourceFunctionName) && void 0 !== mr ? mr : "").slice(0, 120), null !== (xr = rr.sourceCharPosition) && void 0 !== xr ? xr : null, nW(rr.startTime), nW(rr.executionStart), nW(rr.duration), nW(rr.forcedStyleAndLayoutDuration), nW(rr.pauseDuration)]
          }))]
        }(Wr))
      })), rr
    }
    const EW = 12e4,
      BW = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      NW = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      UW = vr(BW, "sub"),
      zW = vr(BW, "done"),
      DW = vr(NW, "f"),
      pW = vr(NW, "done");
    class KW {
      constructor(rr, Wr, or, mr, xr) {
        this.gl = rr, this.clock = or, this.options = xr, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.yn = (rr, Wr) => {
          this.fences.poll(rr, Wr), null !== this.until && rr >= this.until && this.endCapture()
        }, this.targetSwitch = rr => {
          if (null === this.until || rr !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Wr = this.gl.pass;
          if (Wr.draws + Wr.clears + Wr.upBytes === 0 || rr.isContextLost()) return;
          const or = [null, this.segsThisFrame.length, Mr(this.clock.now()), null, null, Wr.draws, Wr.newPipes, Wr.upBytes];
          this.fences.put(rr, or, pW) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(or), this.record.segs.push(or))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new rW(Wr), this.heartbeat = new mW(or, this.yn), rr.onTargetSwitch = this.targetSwitch, rr.onBigUpload = this.bigUpload;
        const Vr = this.fences;
        this.record = {
          version: 1,
          segFences: xr.segFences,
          get labelled() {
            return rr.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Ir(BW, 12e3),
          segs: new Ir(NW, 4e4),
          ups: rr.ups,
          pipes: rr.pipes,
          links: rr.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Vr.polls
            },
            get lateN() {
              return Vr.lateDone
            },
            get skipped() {
              return Vr.skipped
            }
          },
          loaf: mr
        }
      }
      joined() {
        const rr = this.clock.now();
        this.record.joined.push(Mr(rr)), this.setUntil(rr + EW), this.heartbeat.start(rr + EW)
      }
      view() {
        const rr = this.clock.now();
        this.record.view = Mr(rr), this.framesSinceView = 0, null !== this.until && (this.setUntil(rr + 25e3), this.heartbeat.stopAt(rr + 25e3))
      }
      frame(rr, Wr) {
        const or = this.gl.takeFrame(),
          xr = this.gl.main,
          Vr = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Zr = rr.headerWord(mr.H.FrameIndex);
        for (const mr of Vr) mr[DW] = Zr;
        if (null === this.until) return void this.gl.resetPass();
        const dr = rr.headerWord(mr.H.Pacing) & mr.ab.AheadMask,
          Rr = [Zr, Mr(Wr), null, null, null, or.draws, or.binds, or.newPipes, or.upCalls];
        Rr.push(or.upBytes, or.allocBytes, or.readbacks, this.gl.linksPending, dr);
        if ((or.draws + or.clears + or.upCalls + or.binds > 0 || this.uploadOwed) && null !== xr && !xr.isContextLost()) {
          const rr = Mr(this.clock.now());
          this.fences.put(xr, Rr, zW) && (Rr[UW] = rr, this.lastFenced = Rr, or.flushes > 0 && this.options.flush(xr))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Rr)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(rr) {
        this.until = rr, this.record.until = Mr(rr)
      }
      watched() {
        if (null === this.watchedNow) {
          const rr = null !== this.framesSinceView && this.framesSinceView < 300,
            Wr = this.lastFenced,
            or = null === Wr || void 0 === Wr ? void 0 : Wr[UW],
            mr = null !== Wr && null === Wr[zW] && "number" === typeof or && this.clock.now() - or >= 100;
          this.watchedNow = rr || mr
        }
        return this.watchedNow
      }
    }
    let LW = null;

    function lW() {
      if (null !== LW) return LW;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Vr.e)().stallLabels = "1";
      const rr = WebGL2RenderingContext.prototype,
        Wr = (or = rr.fenceSync, rr => Reflect.apply(or, rr, [jr, 0]));
      var or;
      const mr = {
          flush: WW(rr.flush),
          segFences: "0" !== (0, xr.n)("stallSegs")
        },
        Zr = new ir;
      Zr.install(rr);
      const dr = {
        now: () => performance.now(),
        setTimeout: (rr, Wr) => window.setTimeout(rr, Wr),
        clearTimeout: rr => {
          window.clearTimeout(rr)
        }
      };
      return LW = new KW(Zr, Wr, dr, SW(), mr), window.bloxdStall = LW.record, LW
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);