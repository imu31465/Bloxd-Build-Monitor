export const id = 73;
export const ids = [73];
export const modules = {
  6648: (xx, px, gx) => {
    gx.d(px, {
      $: () => Ux,
      A: () => ax,
      E: () => Px,
      G: () => wx,
      K: () => Ix,
      O: () => bx,
      P: () => Nx,
      T: () => Yx,
      V: () => qx,
      Y: () => ox,
      Z: () => vx,
      d: () => fx,
      db: () => cx,
      gb: () => dx,
      h: () => zx,
      l: () => kx,
      p: () => Zx,
      r: () => lx,
      t: () => Fx,
      x: () => sx
    });
    const Zx = {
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
      Px = "_vs2fs_location0";

    function Ux(xx) {
      return xx.replace(`\nvec3 ${Px} = vec3(0);\n`, `\nout vec3 ${Px};\n`)
    }
    const bx = 0,
      Fx = 4,
      fx = 6,
      zx = [0, 1, 2, 0, 2, 3],
      kx = 2048,
      sx = 4,
      ax = 256,
      wx = 64,
      Nx = 268435456,
      lx = 65536,
      Ix = /^#version [^\n]*\/\/ program (\S+)$/m;

    function cx(xx) {
      return null === xx.name ? `#${xx.id}` : `#${xx.id} ${xx.name}`
    }
    const vx = [],
      dx = new WeakMap,
      Yx = new WeakMap,
      qx = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let hx = 1;
    const nx = new WeakMap;

    function ox(xx) {
      if (null === xx) return 0;
      let px = nx.get(xx);
      return void 0 === px && (px = hx++, nx.set(xx, px)), px
    }
  },
  6652: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px,
      d: () => Ux,
      f: () => bx,
      j: () => Fx
    });
    var Zx = gx(6661);
    const Px = 20,
      Ux = 24,
      bx = Reflect.apply;

    function Fx(xx, px, gx) {
      if (!xx) return;
      const Px = xx[px];
      if ("function" === typeof Px) {
        const Ux = gx(Px);
        xx[px] = Ux, (0, Zx.z)(Ux, Px)
      }
    }
  },
  58015: (xx, px, gx) => {
    gx.d(px, {
      startStallDebug: () => hp
    });
    var Zx = gx(6830),
      Px = gx(4468),
      Ux = gx(6080),
      bx = gx(6648),
      Fx = gx(6652);
    const fx = 5121,
      zx = 5120,
      kx = 5125,
      sx = 5124,
      ax = 5126,
      wx = 32819,
      Nx = 32820,
      lx = 33635,
      Ix = 33640,
      cx = 35899,
      vx = 35902,
      dx = 34042,
      Yx = 36269,
      qx = 33319,
      hx = 33320,
      nx = 6410,
      ox = 6407,
      Lx = 36248,
      Tx = 6408,
      Cx = 36249,
      Hx = new Map([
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

    function Bx(xx, px) {
      switch (px) {
        case wx:
        case Nx:
        case lx:
          return 2;
        case Ix:
        case cx:
        case vx:
        case dx:
          return 4;
        case Yx:
          return 8
      }
      return (px === fx || px === zx ? 1 : px === ax || px === kx || px === sx ? 4 : 2) * function(xx) {
        switch (xx) {
          case qx:
          case hx:
          case nx:
            return 2;
          case ox:
          case Lx:
            return 3;
          case Tx:
          case Cx:
            return 4;
          default:
            return 1
        }
      }(xx)
    }

    function ex(xx) {
      var px;
      return null !== (px = Hx.get(xx)) && void 0 !== px ? px : 4
    }

    function Xx(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ux = 0;
      for (let bx = 0; bx < Math.max(1, px); bx++) Ux += Math.max(1, gx >> bx) * Math.max(1, Zx >> bx) * Px;
      return Ux * ex(xx)
    }

    function yx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (xx instanceof ArrayBuffer) return xx.byteLength;
      if (!ArrayBuffer.isView(xx)) return 0;
      const Zx = "BYTES_PER_ELEMENT" in xx ? xx.BYTES_PER_ELEMENT : 1,
        Px = xx.byteLength / Zx,
        Ux = gx > 0 ? gx : Px - px;
      return Math.max(0, Ux) * Zx
    }

    function Dx(xx) {
      return "number" === typeof xx ? xx : 0
    }

    function Jx(xx, px, gx, Zx, Px) {
      var Ux, bx, Fx;
      const fx = function(xx) {
          var px, gx, Zx, Px, Ux, bx, Fx, fx;
          if ("object" !== typeof xx || null === xx || ArrayBuffer.isView(xx)) return null;
          const zx = null !== (px = null === (gx = xx.constructor) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : "image",
            kx = xx,
            sx = null !== (Zx = null !== (Px = null !== (Ux = kx.naturalWidth) && void 0 !== Ux ? Ux : kx.videoWidth) && void 0 !== Px ? Px : kx.displayWidth) && void 0 !== Zx ? Zx : kx.width,
            ax = null !== (bx = null !== (Fx = null !== (fx = kx.naturalHeight) && void 0 !== fx ? fx : kx.videoHeight) && void 0 !== Fx ? Fx : kx.displayHeight) && void 0 !== bx ? bx : kx.height;
          return "number" !== typeof sx || "number" !== typeof ax ? null : {
            kind: zx,
            width: sx,
            height: ax
          }
        }(xx),
        zx = "number" === typeof Zx ? Zx : null !== (Ux = null === fx || void 0 === fx ? void 0 : fx.width) && void 0 !== Ux ? Ux : 0,
        kx = "number" === typeof Px ? Px : null !== (bx = null === fx || void 0 === fx ? void 0 : fx.height) && void 0 !== bx ? bx : 0;
      return {
        bytes: zx * kx * Bx(Dx(px), Dx(gx)),
        alloc: 0,
        w: zx,
        h: kx,
        kind: null !== (Fx = null === fx || void 0 === fx ? void 0 : fx.kind) && void 0 !== Fx ? Fx : "image"
      }
    }

    function Qx(xx, px, gx, Zx, Px, Ux) {
      const bx = Dx(px),
        Fx = Dx(gx),
        fx = bx * Fx * Math.max(1, Dx(Zx)) * Bx(Dx(Px), Dx(Ux));
      return null === xx || void 0 === xx ? {
        bytes: 0,
        alloc: fx,
        w: bx,
        h: Fx,
        kind: ""
      } : "number" === typeof xx ? {
        bytes: fx,
        alloc: 0,
        w: bx,
        h: Fx,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(xx) ? {
        bytes: fx,
        alloc: 0,
        w: bx,
        h: Fx,
        kind: ""
      } : Jx(xx, Px, Ux, bx, Fx)
    }

    function Kx(xx, px, gx) {
      return {
        bytes: "number" === typeof xx ? xx : yx(xx),
        alloc: 0,
        w: Dx(px),
        h: Dx(gx),
        kind: "compressed"
      }
    }

    function Wx(xx, px, gx, Zx) {
      return {
        bytes: yx(xx, Dx(gx), Dx(Zx)),
        alloc: px,
        w: null,
        h: null,
        kind: ""
      }
    }
    class tx {
      constructor(xx, px) {
        this.cols = xx, this.max = px, this.rows = [], this.dropped = 0
      }
      push(xx) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(xx), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Ox(xx, px) {
      return xx.indexOf(px)
    }

    function Vx(xx) {
      return Math.round(10 * xx) / 10
    }
    const Mx = 5e3,
      Gx = ["at", "tag", "bs", "w", "h", "bytes", "callMs"],
      Sx = ["at", "key", "pipe"],
      ux = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      ix = Ox(ux, "read"),
      rx = Ox(ux, "statusMs"),
      mx = Ox(ux, "drawnBefore"),
      Ex = Ox(ux, "firstDrawAt");
    class jx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = xx, this.frame = {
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
        }, this.ups = new tx(Gx, Mx), this.pipes = new tx(Sx, Mx), this.links = new tx(ux, Mx), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(xx) {
        return null === this.main || xx === this.main
      }
      takeFrame() {
        const xx = this.frame;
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
        }, xx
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
      install(xx) {
        const px = (px, gx) => {
          Rx(xx, px, ((xx, px, Zx) => (this.counted(xx) && gx(xx, px), (0, Fx.f)(Zx, xx, px))))
        };
        Rx(xx, "fenceSync", ((xx, px, gx) => (this.main = xx, (0, Fx.f)(gx, xx, px))));
        for (const gx of ["createTexture", "createBuffer"]) Rx(xx, gx, ((xx, px, gx) => {
          var Zx;
          const Px = (0, Fx.f)(gx, xx, px),
            Ux = null === (Zx = window.bloxdRenderDebug) || void 0 === Zx ? void 0 : Zx.stallLabel;
          return null !== Px && "object" === typeof Px && Ux && (this.labels.set(Px, Ux), this.labelled++), Px
        }));
        px("activeTexture", ((xx, px) => {
          let [gx] = px;
          this.unit = gx - bx.p.TEXTURE0
        })), px("bindTexture", ((xx, px) => {
          let [gx, Zx] = px;
          this.frame.binds++, this.textures.set(65536 * this.unit + gx, Zx)
        }));
        for (const gx of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) px(gx, ((xx, px) => {
          this.frame.binds++;
          const Zx = "bindBuffer" === gx ? px[1] : px[2];
          px[0] === bx.p.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Zx : this.elements.set(this.vao, Zx) : this.buffers.set(px[0], Zx)
        }));
        px("bindVertexArray", ((xx, px) => {
          let [gx] = px;
          this.frame.binds++, this.vao = null !== gx && void 0 !== gx ? gx : null
        })), px("bindSampler", (() => {
          this.frame.binds++
        })), px("useProgram", ((xx, px) => {
          let [gx] = px;
          this.frame.binds++, this.program = null !== gx && void 0 !== gx ? gx : null
        })), px("bindFramebuffer", ((xx, px) => {
          let [gx, Zx] = px;
          if (this.frame.binds++, gx !== bx.p.FRAMEBUFFER && gx !== bx.p.DRAW_FRAMEBUFFER) return;
          const Px = null !== Zx && void 0 !== Zx ? Zx : null;
          var Ux;
          Px !== this.drawTarget && (null === (Ux = this.onTargetSwitch) || void 0 === Ux || Ux.call(this, xx));
          this.drawTarget = Px
        }));
        for (const gx of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) px(gx, (() => {
          this.draw()
        }));
        for (const gx of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) px(gx, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        px("flush", (() => {
          this.frame.flushes++
        }));
        for (const gx of ["readPixels", "getBufferSubData"]) px(gx, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(px), this.installUploads(xx), this.installLinks(xx, px), Rx(xx, "getExtension", ((xx, px, gx) => {
          const Zx = (0, Fx.f)(gx, xx, px);
          return "WEBGL_multi_draw" === px[0] && null !== Zx && "object" === typeof Zx && this.wrapMultiDraw(xx, Zx), Zx
        }))
      }
      draw() {
        var xx, px;
        this.frame.draws++, this.pass.draws++;
        const gx = this.program;
        if (null === gx || this.drawn.has(gx)) return;
        this.drawn.add(gx), this.frame.newPipes++, this.pass.newPipes++;
        const Zx = Vx(this.now()),
          Px = this.programs.get(gx);
        null !== Px && void 0 !== Px && Px.link && null === Px.link[Ex] && (Px.link[Ex] = Zx), this.pipes.push([Zx, null !== (xx = null === Px || void 0 === Px ? void 0 : Px.name) && void 0 !== xx ? xx : "?", null !== (px = null === Px || void 0 === Px ? void 0 : Px.id) && void 0 !== px ? px : 0])
      }
      wrapMultiDraw(xx, px) {
        var gx = this;
        const Zx = px;
        if (!Zx.bloxdStall) {
          Zx.bloxdStall = !0;
          for (const Px of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Ux = Zx[Px];
            "function" === typeof Ux && (Zx[Px] = function() {
              gx.counted(xx) && gx.draw();
              for (var Zx = arguments.length, Px = new Array(Zx), bx = 0; bx < Zx; bx++) Px[bx] = arguments[bx];
              return (0, Fx.f)(Ux, px, Px)
            })
          }
        }
      }
      installAllocations(xx) {
        xx("texStorage2D", ((xx, px) => {
          const [, gx, Zx, Px, Ux] = px;
          this.frame.allocBytes += Xx(Zx, gx, Px, Ux)
        })), xx("texStorage3D", ((xx, px) => {
          const [, gx, Zx, Px, Ux, bx] = px;
          this.frame.allocBytes += Xx(Zx, gx, Px, Ux, bx)
        })), xx("renderbufferStorage", ((xx, px) => {
          const [, gx, Zx, Px] = px;
          this.frame.allocBytes += Zx * Px * ex(gx)
        })), xx("renderbufferStorageMultisample", ((xx, px) => {
          const [, gx, Zx, Px, Ux] = px;
          this.frame.allocBytes += Math.max(1, gx) * Px * Ux * ex(Zx)
        }))
      }
      installUploads(xx) {
        const px = (px, gx) => {
          Rx(xx, px, ((xx, Zx, Px) => {
            if (!this.counted(xx)) return (0, Fx.f)(Px, xx, Zx);
            const Ux = this.now(),
              bx = (0, Fx.f)(Px, xx, Zx);
            return this.uploaded(px, Zx, gx(Zx), Ux, this.now() - Ux), bx
          }))
        };
        px("texImage2D", (xx => 6 === xx.length ? Jx(xx[5], xx[3], xx[4]) : Qx(xx[8], xx[3], xx[4], 1, xx[6], xx[7]))), px("texSubImage2D", (xx => 7 === xx.length ? Jx(xx[6], xx[4], xx[5]) : Qx(xx[8], xx[4], xx[5], 1, xx[6], xx[7]))), px("texImage3D", (xx => Qx(xx[9], xx[3], xx[4], xx[5], xx[7], xx[8]))), px("texSubImage3D", (xx => Qx(xx[10], xx[5], xx[6], xx[7], xx[8], xx[9]))), px("compressedTexImage2D", (xx => Kx(xx[6], xx[3], xx[4]))), px("compressedTexSubImage2D", (xx => Kx(xx[7], xx[4], xx[5]))), px("bufferData", (xx => "number" === typeof xx[1] ? Wx(0, xx[1]) : Wx(xx[1], 0, xx[3], xx[4]))), px("bufferSubData", (xx => Wx(xx[2], 0, xx[3], xx[4])))
      }
      uploaded(xx, px, gx, Zx, Px) {
        if (this.frame.allocBytes += gx.alloc, 0 !== gx.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += gx.bytes, this.pass.upBytes += gx.bytes, gx.bytes >= 65536 || Px >= 10) {
            const Ux = this.tagOf(xx, px[0]);
            this.ups.push([Vx(Zx), Ux, gx.kind ? `${xx}:${gx.kind}` : xx, gx.w, gx.h, gx.bytes, Vx(Px)])
          }
          var Ux;
          if (gx.bytes >= 1048576) null === (Ux = this.onBigUpload) || void 0 === Ux || Ux.call(this)
        }
      }
      tagOf(xx, px) {
        let gx;
        if (xx.startsWith("buffer")) gx = px !== bx.p.ELEMENT_ARRAY_BUFFER ? this.buffers.get(px) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const xx = px > bx.p.TEXTURE_CUBE_MAP && px <= bx.p.TEXTURE_CUBE_MAP + 7 ? bx.p.TEXTURE_CUBE_MAP : px;
          gx = this.textures.get(65536 * this.unit + xx)
        }
        return gx && this.labels.get(gx) || "?"
      }
      installLinks(xx, px) {
        px("shaderSource", ((xx, px) => {
          let [gx, Zx] = px;
          "string" === typeof Zx && this.sources.set(gx, Zx)
        })), px("attachShader", ((xx, px) => {
          var gx;
          let [Zx, Px] = px;
          const Ux = null !== (gx = this.attached.get(Zx)) && void 0 !== gx ? gx : [];
          Ux.push(Px), this.attached.set(Zx, Ux)
        })), px("linkProgram", ((xx, px) => {
          var gx;
          let [Zx] = px;
          const Px = null !== (gx = this.programs.get(Zx)) && void 0 !== gx ? gx : {
            id: this.nextProgram++,
            name: this.nameOf(Zx),
            link: null
          };
          this.programs.set(Zx, Px), Px.link && null === Px.link[ix] && this.linksPending--, Px.link = [Px.id, Px.name, Vx(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Px.link)
        })), Rx(xx, "getProgramParameter", ((xx, px, gx) => {
          var Zx;
          const Px = px[1] === bx.p.LINK_STATUS && this.counted(xx) ? this.programs.get(px[0]) : void 0;
          if (null !== (null === Px || void 0 === Px || null === (Zx = Px.link) || void 0 === Zx ? void 0 : Zx[ix])) return (0, Fx.f)(gx, xx, px);
          const Ux = this.now(),
            fx = (0, Fx.f)(gx, xx, px),
            zx = this.now(),
            kx = Px.link;
          return kx[ix] = Vx(zx), kx[rx] = Vx(zx - Ux), kx[mx] = null === kx[Ex] ? 0 : 1, this.linksPending--, fx
        }))
      }
      nameOf(xx) {
        for (const Px of null !== (px = this.attached.get(xx)) && void 0 !== px ? px : []) {
          var px, gx, Zx;
          const xx = null === (gx = bx.K.exec(null !== (Zx = this.sources.get(Px)) && void 0 !== Zx ? Zx : "")) || void 0 === gx ? void 0 : gx[1];
          if (xx) return xx
        }
        return "?"
      }
    }

    function Rx(xx, px, gx) {
      (0, Fx.j)(xx, px, (xx => function() {
        for (var px = arguments.length, Zx = new Array(px), Px = 0; Px < px; Px++) Zx[Px] = arguments[Px];
        return gx(this, Zx, xx)
      }))
    }
    const Ax = 37143;
    class xp {
      constructor(xx) {
        this.fenceSync = xx, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(xx, px, gx) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Zx = this.fenceSync(xx);
        return null === Zx ? (this.skipped++, !1) : (this.pending.push({
          gl: xx,
          sync: Zx,
          row: px,
          doneCol: gx
        }), !0)
      }
      poll(xx, px) {
        if (0 === this.pending.length) return;
        this.polls++;
        const gx = null === px || xx - px > 8;
        let Zx = 0;
        for (const Px of this.pending) {
          if (Px.gl.isContextLost()) {
            Zx++;
            continue
          }
          const px = Px.gl.getSyncParameter(Px.sync, 37140);
          if (37144 === px) break;
          37145 === px ? (Px.row[Px.doneCol] = Vx(xx), Px.row[Px.doneCol + 1] = gx ? 1 : 0, gx && this.lateDone++, Px.gl.deleteSync(Px.sync), Zx++) : (Px.row[Px.doneCol + 1] = -1, Zx++)
        }
        this.pending.splice(0, Zx)
      }
      dropAll() {
        for (const xx of this.pending) xx.gl.isContextLost() || xx.gl.deleteSync(xx.sync);
        this.pending.length = 0
      }
    }

    function pp(xx) {
      return px => {
        Reflect.apply(xx, px, [])
      }
    }
    const gp = ["due", "ran", "n"];
    class Zp {
      constructor(xx, px) {
        this.clock = xx, this.Iq = px, this.rows = new tx(gp, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Hs = () => {
          const xx = this.clock.now();
          this.keep(this.due, xx);
          const px = this.lastRan;
          this.lastRan = xx, this.Iq(xx, px), xx >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(xx) {
        this.stopAtMs = xx, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(xx) {
        this.stopAtMs = xx
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Hs, 4)
      }
      keep(xx, px) {
        const gx = px - xx <= 2;
        if (gx && null !== this.run) return this.run[1] = Vx(px), void this.run[2]++;
        const Zx = [Vx(xx), Vx(px), 1];
        this.run = this.rows.push(Zx) && gx ? Zx : null
      }
    }
    var Pp = gx(1610);
    const Up = 40,
      bp = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Fp = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class fp extends tx {
      constructor() {
        super(bp, 6e3), this.scriptCols = Fp, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function zp(xx) {
      const px = String(null !== xx && void 0 !== xx ? xx : ""),
        gx = px.search(/[?#]/);
      return (gx < 0 ? px : px.slice(0, gx)).slice(0, 300)
    }

    function kp(xx) {
      const px = String(null !== xx && void 0 !== xx ? xx : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(px) ? zp(px) : px).slice(0, 200)
    }

    function sp(xx) {
      return "number" === typeof xx ? Vx(xx) : null
    }

    function ap() {
      const xx = new fp;
      return xx.supported = null !== (0, Pp.d)("long-animation-frame", (px => {
        xx.push(function(xx) {
          const px = Array.from(xx.scripts);
          return [sp(xx.startTime), sp(xx.duration), sp(xx.blockingDuration), sp(xx.renderStart), sp(xx.styleAndLayoutStart), Math.max(0, px.length - Up), px.slice(0, Up).map((xx => {
            var px, gx, Zx, Px;
            return [String(null !== (px = xx.name) && void 0 !== px ? px : "").slice(0, 80), kp(xx.invoker), String(null !== (gx = xx.invokerType) && void 0 !== gx ? gx : ""), zp(xx.sourceURL), String(null !== (Zx = xx.sourceFunctionName) && void 0 !== Zx ? Zx : "").slice(0, 120), null !== (Px = xx.sourceCharPosition) && void 0 !== Px ? Px : null, sp(xx.startTime), sp(xx.executionStart), sp(xx.duration), sp(xx.forcedStyleAndLayoutDuration), sp(xx.pauseDuration)]
          }))]
        }(px))
      })), xx
    }
    const wp = 12e4,
      Np = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      lp = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Ip = Ox(Np, "sub"),
      cp = Ox(Np, "done"),
      vp = Ox(lp, "f"),
      dp = Ox(lp, "done");
    class Yp {
      constructor(xx, px, gx, Zx, Px) {
        this.gl = xx, this.clock = gx, this.options = Px, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Hs = (xx, px) => {
          this.fences.poll(xx, px), null !== this.until && xx >= this.until && this.endCapture()
        }, this.targetSwitch = xx => {
          if (null === this.until || xx !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const px = this.gl.pass;
          if (px.draws + px.clears + px.upBytes === 0 || xx.isContextLost()) return;
          const gx = [null, this.segsThisFrame.length, Vx(this.clock.now()), null, null, px.draws, px.newPipes, px.upBytes];
          this.fences.put(xx, gx, dp) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(gx), this.record.segs.push(gx))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new xp(px), this.heartbeat = new Zp(gx, this.Hs), xx.onTargetSwitch = this.targetSwitch, xx.onBigUpload = this.bigUpload;
        const Ux = this.fences;
        this.record = {
          version: 1,
          segFences: Px.segFences,
          get labelled() {
            return xx.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new tx(Np, 12e3),
          segs: new tx(lp, 4e4),
          ups: xx.ups,
          pipes: xx.pipes,
          links: xx.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Ux.polls
            },
            get lateN() {
              return Ux.lateDone
            },
            get skipped() {
              return Ux.skipped
            }
          },
          loaf: Zx
        }
      }
      joined() {
        const xx = this.clock.now();
        this.record.joined.push(Vx(xx)), this.setUntil(xx + wp), this.heartbeat.start(xx + wp)
      }
      view() {
        const xx = this.clock.now();
        this.record.view = Vx(xx), this.framesSinceView = 0, null !== this.until && (this.setUntil(xx + 25e3), this.heartbeat.stopAt(xx + 25e3))
      }
      frame(xx, px) {
        const gx = this.gl.takeFrame(),
          Px = this.gl.main,
          Ux = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const bx = xx.headerWord(Zx.F.FrameIndex);
        for (const Zx of Ux) Zx[vp] = bx;
        if (null === this.until) return void this.gl.resetPass();
        const Fx = xx.headerWord(Zx.F.Pacing) & Zx.cb.AheadMask,
          fx = [bx, Vx(px), null, null, null, gx.draws, gx.binds, gx.newPipes, gx.upCalls];
        fx.push(gx.upBytes, gx.allocBytes, gx.readbacks, this.gl.linksPending, Fx);
        if ((gx.draws + gx.clears + gx.upCalls + gx.binds > 0 || this.uploadOwed) && null !== Px && !Px.isContextLost()) {
          const xx = Vx(this.clock.now());
          this.fences.put(Px, fx, cp) && (fx[Ip] = xx, this.lastFenced = fx, gx.flushes > 0 && this.options.flush(Px))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(fx)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(xx) {
        this.until = xx, this.record.until = Vx(xx)
      }
      watched() {
        if (null === this.watchedNow) {
          const xx = null !== this.framesSinceView && this.framesSinceView < 300,
            px = this.lastFenced,
            gx = null === px || void 0 === px ? void 0 : px[Ip],
            Zx = null !== px && null === px[cp] && "number" === typeof gx && this.clock.now() - gx >= 100;
          this.watchedNow = xx || Zx
        }
        return this.watchedNow
      }
    }
    let qp = null;

    function hp() {
      if (null !== qp) return qp;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Ux.e)().stallLabels = "1";
      const xx = WebGL2RenderingContext.prototype,
        px = (gx = xx.fenceSync, xx => Reflect.apply(gx, xx, [Ax, 0]));
      var gx;
      const Zx = {
          flush: pp(xx.flush),
          segFences: "0" !== (0, Px.j)("stallSegs")
        },
        bx = new jx;
      bx.install(xx);
      const Fx = {
        now: () => performance.now(),
        setTimeout: (xx, px) => window.setTimeout(xx, px),
        clearTimeout: xx => {
          window.clearTimeout(xx)
        }
      };
      return qp = new Yp(bx, px, Fx, ap(), Zx), window.bloxdStall = qp.record, qp
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);