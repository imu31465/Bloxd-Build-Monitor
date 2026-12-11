export const id = 74;
export const ids = [74];
export const modules = {
  6989: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => Px,
      D: () => Yx,
      H: () => Bx,
      I: () => Zx,
      J: () => ux,
      M: () => ax,
      Q: () => Ax,
      T: () => dx,
      U: () => vx,
      W: () => Sx,
      X: () => Gx,
      d: () => fx,
      g: () => cx,
      j: () => Tx,
      k: () => Kx,
      m: () => jx,
      o: () => ox,
      s: () => px,
      t: () => hx,
      x: () => rx
    });
    const Kx = {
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
      rx = "_vs2fs_location0";

    function vx(xx) {
      return xx.replace(`\nvec3 ${rx} = vec3(0);\n`, `\nout vec3 ${rx};\n`)
    }
    const Bx = 0,
      ox = 4,
      fx = 6,
      cx = [0, 1, 2, 0, 2, 3],
      Tx = 2048,
      px = 4,
      hx = 256,
      Px = 64,
      Zx = 268435456,
      jx = 65536,
      Yx = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Sx(xx) {
      return null === xx.name ? `#${xx.id}` : `#${xx.id} ${xx.name}`
    }
    const dx = [],
      Gx = new WeakMap,
      ux = new WeakMap,
      ax = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Rx = 1;
    const tx = new WeakMap;

    function Ax(xx) {
      if (null === xx) return 0;
      let Ex = tx.get(xx);
      return void 0 === Ex && (Ex = Rx++, tx.set(xx, Ex)), Ex
    }
  },
  6996: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      h: () => vx,
      i: () => Bx,
      m: () => ox
    });
    var Kx = Hx(6999);
    const rx = 20,
      vx = 24,
      Bx = Reflect.apply;

    function ox(xx, Ex, Hx) {
      if (!xx) return;
      const rx = xx[Ex];
      if ("function" === typeof rx) {
        const vx = Hx(rx);
        xx[Ex] = vx, (0, Kx.i)(vx, rx)
      }
    }
  },
  54395: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      startStallDebug: () => RE
    });
    var Kx = Hx(7158),
      rx = Hx(2888),
      vx = Hx(6382),
      Bx = Hx(6989),
      ox = Hx(6996);
    const fx = 5121,
      cx = 5120,
      Tx = 5125,
      px = 5124,
      hx = 5126,
      Px = 32819,
      Zx = 32820,
      jx = 33635,
      Yx = 33640,
      Sx = 35899,
      dx = 35902,
      Gx = 34042,
      ux = 36269,
      ax = 33319,
      Rx = 33320,
      tx = 6410,
      Ax = 6407,
      bx = 36248,
      Qx = 6408,
      nx = 36249,
      wx = new Map([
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

    function Dx(xx, Ex) {
      switch (Ex) {
        case Px:
        case Zx:
        case jx:
          return 2;
        case Yx:
        case Sx:
        case dx:
        case Gx:
          return 4;
        case ux:
          return 8
      }
      return (Ex === fx || Ex === cx ? 1 : Ex === hx || Ex === Tx || Ex === px ? 4 : 2) * function(xx) {
        switch (xx) {
          case ax:
          case Rx:
          case tx:
            return 2;
          case Ax:
          case bx:
            return 3;
          case Qx:
          case nx:
            return 4;
          default:
            return 1
        }
      }(xx)
    }

    function Fx(xx) {
      var Ex;
      return null !== (Ex = wx.get(xx)) && void 0 !== Ex ? Ex : 4
    }

    function Xx(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        vx = 0;
      for (let Bx = 0; Bx < Math.max(1, Ex); Bx++) vx += Math.max(1, Hx >> Bx) * Math.max(1, Kx >> Bx) * rx;
      return vx * Fx(xx)
    }

    function qx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (xx instanceof ArrayBuffer) return xx.byteLength;
      if (!ArrayBuffer.isView(xx)) return 0;
      const Kx = "BYTES_PER_ELEMENT" in xx ? xx.BYTES_PER_ELEMENT : 1,
        rx = xx.byteLength / Kx,
        vx = Hx > 0 ? Hx : rx - Ex;
      return Math.max(0, vx) * Kx
    }

    function gx(xx) {
      return "number" === typeof xx ? xx : 0
    }

    function Vx(xx, Ex, Hx, Kx, rx) {
      var vx, Bx, ox;
      const fx = function(xx) {
          var Ex, Hx, Kx, rx, vx, Bx, ox, fx;
          if ("object" !== typeof xx || null === xx || ArrayBuffer.isView(xx)) return null;
          const cx = null !== (Ex = null === (Hx = xx.constructor) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : "image",
            Tx = xx,
            px = null !== (Kx = null !== (rx = null !== (vx = Tx.naturalWidth) && void 0 !== vx ? vx : Tx.videoWidth) && void 0 !== rx ? rx : Tx.displayWidth) && void 0 !== Kx ? Kx : Tx.width,
            hx = null !== (Bx = null !== (ox = null !== (fx = Tx.naturalHeight) && void 0 !== fx ? fx : Tx.videoHeight) && void 0 !== ox ? ox : Tx.displayHeight) && void 0 !== Bx ? Bx : Tx.height;
          return "number" !== typeof px || "number" !== typeof hx ? null : {
            kind: cx,
            width: px,
            height: hx
          }
        }(xx),
        cx = "number" === typeof Kx ? Kx : null !== (vx = null === fx || void 0 === fx ? void 0 : fx.width) && void 0 !== vx ? vx : 0,
        Tx = "number" === typeof rx ? rx : null !== (Bx = null === fx || void 0 === fx ? void 0 : fx.height) && void 0 !== Bx ? Bx : 0;
      return {
        bytes: cx * Tx * Dx(gx(Ex), gx(Hx)),
        alloc: 0,
        w: cx,
        h: Tx,
        kind: null !== (ox = null === fx || void 0 === fx ? void 0 : fx.kind) && void 0 !== ox ? ox : "image"
      }
    }

    function Ix(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = gx(Ex),
        ox = gx(Hx),
        fx = Bx * ox * Math.max(1, gx(Kx)) * Dx(gx(rx), gx(vx));
      return null === xx || void 0 === xx ? {
        bytes: 0,
        alloc: fx,
        w: Bx,
        h: ox,
        kind: ""
      } : "number" === typeof xx ? {
        bytes: fx,
        alloc: 0,
        w: Bx,
        h: ox,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(xx) ? {
        bytes: fx,
        alloc: 0,
        w: Bx,
        h: ox,
        kind: ""
      } : Vx(xx, rx, vx, Bx, ox)
    }

    function lx(xx, Ex, Hx) {
      return {
        bytes: "number" === typeof xx ? xx : qx(xx),
        alloc: 0,
        w: gx(Ex),
        h: gx(Hx),
        kind: "compressed"
      }
    }

    function yx(xx, Ex, Hx, Kx) {
      return {
        bytes: qx(xx, gx(Hx), gx(Kx)),
        alloc: Ex,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Ux {
      constructor(xx, Ex) {
        this.cols = xx, this.max = Ex, this.rows = [], this.dropped = 0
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

    function kx(xx, Ex) {
      return xx.indexOf(Ex)
    }

    function Mx(xx) {
      return Math.round(10 * xx) / 10
    }
    const Jx = 5e3,
      ex = ["at", "tag", "wp", "w", "h", "bytes", "callMs"],
      mx = ["at", "key", "pipe"],
      Lx = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Ox = kx(Lx, "read"),
      Wx = kx(Lx, "statusMs"),
      ix = kx(Lx, "drawnBefore"),
      zx = kx(Lx, "firstDrawAt");
    class Nx {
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
        }, this.ups = new Ux(ex, Jx), this.pipes = new Ux(mx, Jx), this.links = new Ux(Lx, Jx), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const Ex = (Ex, Hx) => {
          Cx(xx, Ex, ((xx, Ex, Kx) => (this.counted(xx) && Hx(xx, Ex), (0, ox.i)(Kx, xx, Ex))))
        };
        Cx(xx, "fenceSync", ((xx, Ex, Hx) => (this.main = xx, (0, ox.i)(Hx, xx, Ex))));
        for (const Hx of ["createTexture", "createBuffer"]) Cx(xx, Hx, ((xx, Ex, Hx) => {
          var Kx;
          const rx = (0, ox.i)(Hx, xx, Ex),
            vx = null === (Kx = window.bloxdRenderDebug) || void 0 === Kx ? void 0 : Kx.stallLabel;
          return null !== rx && "object" === typeof rx && vx && (this.labels.set(rx, vx), this.labelled++), rx
        }));
        Ex("activeTexture", ((xx, Ex) => {
          let [Hx] = Ex;
          this.unit = Hx - Bx.k.TEXTURE0
        })), Ex("bindTexture", ((xx, Ex) => {
          let [Hx, Kx] = Ex;
          this.frame.binds++, this.textures.set(65536 * this.unit + Hx, Kx)
        }));
        for (const Hx of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Ex(Hx, ((xx, Ex) => {
          this.frame.binds++;
          const Kx = "bindBuffer" === Hx ? Ex[1] : Ex[2];
          Ex[0] === Bx.k.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Kx : this.elements.set(this.vao, Kx) : this.buffers.set(Ex[0], Kx)
        }));
        Ex("bindVertexArray", ((xx, Ex) => {
          let [Hx] = Ex;
          this.frame.binds++, this.vao = null !== Hx && void 0 !== Hx ? Hx : null
        })), Ex("bindSampler", (() => {
          this.frame.binds++
        })), Ex("useProgram", ((xx, Ex) => {
          let [Hx] = Ex;
          this.frame.binds++, this.program = null !== Hx && void 0 !== Hx ? Hx : null
        })), Ex("bindFramebuffer", ((xx, Ex) => {
          let [Hx, Kx] = Ex;
          if (this.frame.binds++, Hx !== Bx.k.FRAMEBUFFER && Hx !== Bx.k.DRAW_FRAMEBUFFER) return;
          const rx = null !== Kx && void 0 !== Kx ? Kx : null;
          var vx;
          rx !== this.drawTarget && (null === (vx = this.onTargetSwitch) || void 0 === vx || vx.call(this, xx));
          this.drawTarget = rx
        }));
        for (const Hx of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Ex(Hx, (() => {
          this.draw()
        }));
        for (const Hx of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Ex(Hx, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Ex("flush", (() => {
          this.frame.flushes++
        }));
        for (const Hx of ["readPixels", "getBufferSubData"]) Ex(Hx, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Ex), this.installUploads(xx), this.installLinks(xx, Ex), Cx(xx, "getExtension", ((xx, Ex, Hx) => {
          const Kx = (0, ox.i)(Hx, xx, Ex);
          return "WEBGL_multi_draw" === Ex[0] && null !== Kx && "object" === typeof Kx && this.wrapMultiDraw(xx, Kx), Kx
        }))
      }
      draw() {
        var xx, Ex;
        this.frame.draws++, this.pass.draws++;
        const Hx = this.program;
        if (null === Hx || this.drawn.has(Hx)) return;
        this.drawn.add(Hx), this.frame.newPipes++, this.pass.newPipes++;
        const Kx = Mx(this.now()),
          rx = this.programs.get(Hx);
        null !== rx && void 0 !== rx && rx.link && null === rx.link[zx] && (rx.link[zx] = Kx), this.pipes.push([Kx, null !== (xx = null === rx || void 0 === rx ? void 0 : rx.name) && void 0 !== xx ? xx : "?", null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.id) && void 0 !== Ex ? Ex : 0])
      }
      wrapMultiDraw(xx, Ex) {
        var Hx = this;
        const Kx = Ex;
        if (!Kx.bloxdStall) {
          Kx.bloxdStall = !0;
          for (const rx of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const vx = Kx[rx];
            "function" === typeof vx && (Kx[rx] = function() {
              Hx.counted(xx) && Hx.draw();
              for (var Kx = arguments.length, rx = new Array(Kx), Bx = 0; Bx < Kx; Bx++) rx[Bx] = arguments[Bx];
              return (0, ox.i)(vx, Ex, rx)
            })
          }
        }
      }
      installAllocations(xx) {
        xx("texStorage2D", ((xx, Ex) => {
          const [, Hx, Kx, rx, vx] = Ex;
          this.frame.allocBytes += Xx(Kx, Hx, rx, vx)
        })), xx("texStorage3D", ((xx, Ex) => {
          const [, Hx, Kx, rx, vx, Bx] = Ex;
          this.frame.allocBytes += Xx(Kx, Hx, rx, vx, Bx)
        })), xx("renderbufferStorage", ((xx, Ex) => {
          const [, Hx, Kx, rx] = Ex;
          this.frame.allocBytes += Kx * rx * Fx(Hx)
        })), xx("renderbufferStorageMultisample", ((xx, Ex) => {
          const [, Hx, Kx, rx, vx] = Ex;
          this.frame.allocBytes += Math.max(1, Hx) * rx * vx * Fx(Kx)
        }))
      }
      installUploads(xx) {
        const Ex = (Ex, Hx) => {
          Cx(xx, Ex, ((xx, Kx, rx) => {
            if (!this.counted(xx)) return (0, ox.i)(rx, xx, Kx);
            const vx = this.now(),
              Bx = (0, ox.i)(rx, xx, Kx);
            return this.uploaded(Ex, Kx, Hx(Kx), vx, this.now() - vx), Bx
          }))
        };
        Ex("texImage2D", (xx => 6 === xx.length ? Vx(xx[5], xx[3], xx[4]) : Ix(xx[8], xx[3], xx[4], 1, xx[6], xx[7]))), Ex("texSubImage2D", (xx => 7 === xx.length ? Vx(xx[6], xx[4], xx[5]) : Ix(xx[8], xx[4], xx[5], 1, xx[6], xx[7]))), Ex("texImage3D", (xx => Ix(xx[9], xx[3], xx[4], xx[5], xx[7], xx[8]))), Ex("texSubImage3D", (xx => Ix(xx[10], xx[5], xx[6], xx[7], xx[8], xx[9]))), Ex("compressedTexImage2D", (xx => lx(xx[6], xx[3], xx[4]))), Ex("compressedTexSubImage2D", (xx => lx(xx[7], xx[4], xx[5]))), Ex("bufferData", (xx => "number" === typeof xx[1] ? yx(0, xx[1]) : yx(xx[1], 0, xx[3], xx[4]))), Ex("bufferSubData", (xx => yx(xx[2], 0, xx[3], xx[4])))
      }
      uploaded(xx, Ex, Hx, Kx, rx) {
        if (this.frame.allocBytes += Hx.alloc, 0 !== Hx.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Hx.bytes, this.pass.upBytes += Hx.bytes, Hx.bytes >= 65536 || rx >= 10) {
            const vx = this.tagOf(xx, Ex[0]);
            this.ups.push([Mx(Kx), vx, Hx.kind ? `${xx}:${Hx.kind}` : xx, Hx.w, Hx.h, Hx.bytes, Mx(rx)])
          }
          var vx;
          if (Hx.bytes >= 1048576) null === (vx = this.onBigUpload) || void 0 === vx || vx.call(this)
        }
      }
      tagOf(xx, Ex) {
        let Hx;
        if (xx.startsWith("buffer")) Hx = Ex !== Bx.k.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Ex) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const xx = Ex > Bx.k.TEXTURE_CUBE_MAP && Ex <= Bx.k.TEXTURE_CUBE_MAP + 7 ? Bx.k.TEXTURE_CUBE_MAP : Ex;
          Hx = this.textures.get(65536 * this.unit + xx)
        }
        return Hx && this.labels.get(Hx) || "?"
      }
      installLinks(xx, Ex) {
        Ex("shaderSource", ((xx, Ex) => {
          let [Hx, Kx] = Ex;
          "string" === typeof Kx && this.sources.set(Hx, Kx)
        })), Ex("attachShader", ((xx, Ex) => {
          var Hx;
          let [Kx, rx] = Ex;
          const vx = null !== (Hx = this.attached.get(Kx)) && void 0 !== Hx ? Hx : [];
          vx.push(rx), this.attached.set(Kx, vx)
        })), Ex("linkProgram", ((xx, Ex) => {
          var Hx;
          let [Kx] = Ex;
          const rx = null !== (Hx = this.programs.get(Kx)) && void 0 !== Hx ? Hx : {
            id: this.nextProgram++,
            name: this.nameOf(Kx),
            link: null
          };
          this.programs.set(Kx, rx), rx.link && null === rx.link[Ox] && this.linksPending--, rx.link = [rx.id, rx.name, Mx(this.now()), null, null, 0, null], this.linksPending++, this.links.push(rx.link)
        })), Cx(xx, "getProgramParameter", ((xx, Ex, Hx) => {
          var Kx;
          const rx = Ex[1] === Bx.k.LINK_STATUS && this.counted(xx) ? this.programs.get(Ex[0]) : void 0;
          if (null !== (null === rx || void 0 === rx || null === (Kx = rx.link) || void 0 === Kx ? void 0 : Kx[Ox])) return (0, ox.i)(Hx, xx, Ex);
          const vx = this.now(),
            fx = (0, ox.i)(Hx, xx, Ex),
            cx = this.now(),
            Tx = rx.link;
          return Tx[Ox] = Mx(cx), Tx[Wx] = Mx(cx - vx), Tx[ix] = null === Tx[zx] ? 0 : 1, this.linksPending--, fx
        }))
      }
      nameOf(xx) {
        for (const rx of null !== (Ex = this.attached.get(xx)) && void 0 !== Ex ? Ex : []) {
          var Ex, Hx, Kx;
          const xx = null === (Hx = Bx.D.exec(null !== (Kx = this.sources.get(rx)) && void 0 !== Kx ? Kx : "")) || void 0 === Hx ? void 0 : Hx[1];
          if (xx) return xx
        }
        return "?"
      }
    }

    function Cx(xx, Ex, Hx) {
      (0, ox.m)(xx, Ex, (xx => function() {
        for (var Ex = arguments.length, Kx = new Array(Ex), rx = 0; rx < Ex; rx++) Kx[rx] = arguments[rx];
        return Hx(this, Kx, xx)
      }))
    }
    const sx = 37143;
    class xE {
      constructor(xx) {
        this.fenceSync = xx, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(xx, Ex, Hx) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Kx = this.fenceSync(xx);
        return null === Kx ? (this.skipped++, !1) : (this.pending.push({
          gl: xx,
          sync: Kx,
          row: Ex,
          doneCol: Hx
        }), !0)
      }
      poll(xx, Ex) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Hx = null === Ex || xx - Ex > 8;
        let Kx = 0;
        for (const rx of this.pending) {
          if (rx.gl.isContextLost()) {
            Kx++;
            continue
          }
          const Ex = rx.gl.getSyncParameter(rx.sync, 37140);
          if (37144 === Ex) break;
          37145 === Ex ? (rx.row[rx.doneCol] = Mx(xx), rx.row[rx.doneCol + 1] = Hx ? 1 : 0, Hx && this.lateDone++, rx.gl.deleteSync(rx.sync), Kx++) : (rx.row[rx.doneCol + 1] = -1, Kx++)
        }
        this.pending.splice(0, Kx)
      }
      dropAll() {
        for (const xx of this.pending) xx.gl.isContextLost() || xx.gl.deleteSync(xx.sync);
        this.pending.length = 0
      }
    }

    function EE(xx) {
      return Ex => {
        Reflect.apply(xx, Ex, [])
      }
    }
    const HE = ["due", "ran", "n"];
    class KE {
      constructor(xx, Ex) {
        this.clock = xx, this.wG = Ex, this.rows = new Ux(HE, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.zp = () => {
          const xx = this.clock.now();
          this.keep(this.due, xx);
          const Ex = this.lastRan;
          this.lastRan = xx, this.wG(xx, Ex), xx >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.zp, 4)
      }
      keep(xx, Ex) {
        const Hx = Ex - xx <= 2;
        if (Hx && null !== this.run) return this.run[1] = Mx(Ex), void this.run[2]++;
        const Kx = [Mx(xx), Mx(Ex), 1];
        this.run = this.rows.push(Kx) && Hx ? Kx : null
      }
    }
    var rE = Hx(1612);
    const vE = 40,
      BE = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      oE = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class fE extends Ux {
      constructor() {
        super(BE, 6e3), this.scriptCols = oE, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function cE(xx) {
      const Ex = String(null !== xx && void 0 !== xx ? xx : ""),
        Hx = Ex.search(/[?#]/);
      return (Hx < 0 ? Ex : Ex.slice(0, Hx)).slice(0, 300)
    }

    function TE(xx) {
      const Ex = String(null !== xx && void 0 !== xx ? xx : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Ex) ? cE(Ex) : Ex).slice(0, 200)
    }

    function pE(xx) {
      return "number" === typeof xx ? Mx(xx) : null
    }

    function hE() {
      const xx = new fE;
      return xx.supported = null !== (0, rE.b)("long-animation-frame", (Ex => {
        xx.push(function(xx) {
          const Ex = Array.from(xx.scripts);
          return [pE(xx.startTime), pE(xx.duration), pE(xx.blockingDuration), pE(xx.renderStart), pE(xx.styleAndLayoutStart), Math.max(0, Ex.length - vE), Ex.slice(0, vE).map((xx => {
            var Ex, Hx, Kx, rx;
            return [String(null !== (Ex = xx.name) && void 0 !== Ex ? Ex : "").slice(0, 80), TE(xx.invoker), String(null !== (Hx = xx.invokerType) && void 0 !== Hx ? Hx : ""), cE(xx.sourceURL), String(null !== (Kx = xx.sourceFunctionName) && void 0 !== Kx ? Kx : "").slice(0, 120), null !== (rx = xx.sourceCharPosition) && void 0 !== rx ? rx : null, pE(xx.startTime), pE(xx.executionStart), pE(xx.duration), pE(xx.forcedStyleAndLayoutDuration), pE(xx.pauseDuration)]
          }))]
        }(Ex))
      })), xx
    }
    const PE = 12e4,
      ZE = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      jE = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      YE = kx(ZE, "sub"),
      SE = kx(ZE, "done"),
      dE = kx(jE, "f"),
      GE = kx(jE, "done");
    class uE {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.gl = xx, this.clock = Hx, this.options = rx, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.zp = (xx, Ex) => {
          this.fences.poll(xx, Ex), null !== this.until && xx >= this.until && this.endCapture()
        }, this.targetSwitch = xx => {
          if (null === this.until || xx !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Ex = this.gl.pass;
          if (Ex.draws + Ex.clears + Ex.upBytes === 0 || xx.isContextLost()) return;
          const Hx = [null, this.segsThisFrame.length, Mx(this.clock.now()), null, null, Ex.draws, Ex.newPipes, Ex.upBytes];
          this.fences.put(xx, Hx, GE) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Hx), this.record.segs.push(Hx))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new xE(Ex), this.heartbeat = new KE(Hx, this.zp), xx.onTargetSwitch = this.targetSwitch, xx.onBigUpload = this.bigUpload;
        const vx = this.fences;
        this.record = {
          version: 1,
          segFences: rx.segFences,
          get labelled() {
            return xx.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Ux(ZE, 12e3),
          segs: new Ux(jE, 4e4),
          ups: xx.ups,
          pipes: xx.pipes,
          links: xx.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return vx.polls
            },
            get lateN() {
              return vx.lateDone
            },
            get skipped() {
              return vx.skipped
            }
          },
          loaf: Kx
        }
      }
      joined() {
        const xx = this.clock.now();
        this.record.joined.push(Mx(xx)), this.setUntil(xx + PE), this.heartbeat.start(xx + PE)
      }
      view() {
        const xx = this.clock.now();
        this.record.view = Mx(xx), this.framesSinceView = 0, null !== this.until && (this.setUntil(xx + 25e3), this.heartbeat.stopAt(xx + 25e3))
      }
      frame(xx, Ex) {
        const Hx = this.gl.takeFrame(),
          rx = this.gl.main,
          vx = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Bx = xx.headerWord(Kx.I.FrameIndex);
        for (const Kx of vx) Kx[dE] = Bx;
        if (null === this.until) return void this.gl.resetPass();
        const ox = xx.headerWord(Kx.I.Pacing) & Kx.fb.AheadMask,
          fx = [Bx, Mx(Ex), null, null, null, Hx.draws, Hx.binds, Hx.newPipes, Hx.upCalls];
        fx.push(Hx.upBytes, Hx.allocBytes, Hx.readbacks, this.gl.linksPending, ox);
        if ((Hx.draws + Hx.clears + Hx.upCalls + Hx.binds > 0 || this.uploadOwed) && null !== rx && !rx.isContextLost()) {
          const xx = Mx(this.clock.now());
          this.fences.put(rx, fx, SE) && (fx[YE] = xx, this.lastFenced = fx, Hx.flushes > 0 && this.options.flush(rx))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(fx)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(xx) {
        this.until = xx, this.record.until = Mx(xx)
      }
      watched() {
        if (null === this.watchedNow) {
          const xx = null !== this.framesSinceView && this.framesSinceView < 300,
            Ex = this.lastFenced,
            Hx = null === Ex || void 0 === Ex ? void 0 : Ex[YE],
            Kx = null !== Ex && null === Ex[SE] && "number" === typeof Hx && this.clock.now() - Hx >= 100;
          this.watchedNow = xx || Kx
        }
        return this.watchedNow
      }
    }
    let aE = null;

    function RE() {
      if (null !== aE) return aE;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, vx.e)().stallLabels = "1";
      const xx = WebGL2RenderingContext.prototype,
        Ex = (Hx = xx.fenceSync, xx => Reflect.apply(Hx, xx, [sx, 0]));
      var Hx;
      const Kx = {
          flush: EE(xx.flush),
          segFences: "0" !== (0, rx.p)("stallSegs")
        },
        Bx = new Nx;
      Bx.install(xx);
      const ox = {
        now: () => performance.now(),
        setTimeout: (xx, Ex) => window.setTimeout(xx, Ex),
        clearTimeout: xx => {
          window.clearTimeout(xx)
        }
      };
      return aE = new uE(Bx, Ex, ox, hE(), Kx), window.bloxdStall = aE.record, aE
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);