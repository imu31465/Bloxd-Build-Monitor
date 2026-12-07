export const id = 73;
export const ids = [73];
export const modules = {
  6648: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      A: () => kb,
      B: () => Sb,
      C: () => Gb,
      E: () => Nb,
      F: () => sb,
      G: () => Pb,
      I: () => ab,
      L: () => Hb,
      N: () => ib,
      O: () => lb,
      c: () => fb,
      f: () => mb,
      h: () => Ab,
      i: () => Yb,
      l: () => Tb,
      n: () => rb,
      q: () => Fb,
      s: () => wb,
      w: () => Vb,
      x: () => Xb
    });
    const Yb = {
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
      Vb = "_vs2fs_location0";

    function Hb(bb) {
      return bb.replace(`\nvec3 ${Vb} = vec3(0);\n`, `\nout vec3 ${Vb};\n`)
    }
    const Sb = 0,
      rb = 4,
      fb = 6,
      mb = [0, 1, 2, 0, 2, 3],
      Ab = 2048,
      Fb = 4,
      wb = 256,
      Xb = 64,
      Gb = 268435456,
      Tb = 65536,
      kb = /^#version [^\n]*\/\/ program (\S+)$/m;

    function ib(bb) {
      return null === bb.name ? `#${bb.id}` : `#${bb.id} ${bb.name}`
    }
    const ab = [],
      lb = new WeakMap,
      Nb = new WeakMap,
      sb = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let xb = 1;
    const zb = new WeakMap;

    function Pb(bb) {
      if (null === bb) return 0;
      let Lb = zb.get(bb);
      return void 0 === Lb && (Lb = xb++, zb.set(bb, Lb)), Lb
    }
  },
  6653: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Hb,
      l: () => Sb,
      o: () => rb
    });
    var Yb = Qb(6655);
    const Vb = 20,
      Hb = 24,
      Sb = Reflect.apply;

    function rb(bb, Lb, Qb) {
      if (!bb) return;
      const Vb = bb[Lb];
      if ("function" === typeof Vb) {
        const Hb = Qb(Vb);
        bb[Lb] = Hb, (0, Yb.y)(Hb, Vb)
      }
    }
  },
  58196: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      startStallDebug: () => xL
    });
    var Yb = Qb(6817),
      Vb = Qb(4419),
      Hb = Qb(6080),
      Sb = Qb(6648),
      rb = Qb(6653);
    const fb = 5121,
      mb = 5120,
      Ab = 5125,
      Fb = 5124,
      wb = 5126,
      Xb = 32819,
      Gb = 32820,
      Tb = 33635,
      kb = 33640,
      ib = 35899,
      ab = 35902,
      lb = 34042,
      Nb = 36269,
      sb = 33319,
      xb = 33320,
      zb = 6410,
      Pb = 6407,
      gb = 36248,
      Jb = 6408,
      eb = 36249,
      Kb = new Map([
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

    function pb(bb, Lb) {
      switch (Lb) {
        case Xb:
        case Gb:
        case Tb:
          return 2;
        case kb:
        case ib:
        case ab:
        case lb:
          return 4;
        case Nb:
          return 8
      }
      return (Lb === fb || Lb === mb ? 1 : Lb === wb || Lb === Ab || Lb === Fb ? 4 : 2) * function(bb) {
        switch (bb) {
          case sb:
          case xb:
          case zb:
            return 2;
          case Pb:
          case gb:
            return 3;
          case Jb:
          case eb:
            return 4;
          default:
            return 1
        }
      }(bb)
    }

    function Mb(bb) {
      var Lb;
      return null !== (Lb = Kb.get(bb)) && void 0 !== Lb ? Lb : 4
    }

    function ob(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Hb = 0;
      for (let Sb = 0; Sb < Math.max(1, Lb); Sb++) Hb += Math.max(1, Qb >> Sb) * Math.max(1, Yb >> Sb) * Vb;
      return Hb * Mb(bb)
    }

    function jb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (bb instanceof ArrayBuffer) return bb.byteLength;
      if (!ArrayBuffer.isView(bb)) return 0;
      const Yb = "BYTES_PER_ELEMENT" in bb ? bb.BYTES_PER_ELEMENT : 1,
        Vb = bb.byteLength / Yb,
        Hb = Qb > 0 ? Qb : Vb - Lb;
      return Math.max(0, Hb) * Yb
    }

    function Ib(bb) {
      return "number" === typeof bb ? bb : 0
    }

    function Eb(bb, Lb, Qb, Yb, Vb) {
      var Hb, Sb, rb;
      const fb = function(bb) {
          var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb;
          if ("object" !== typeof bb || null === bb || ArrayBuffer.isView(bb)) return null;
          const mb = null !== (Lb = null === (Qb = bb.constructor) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : "image",
            Ab = bb,
            Fb = null !== (Yb = null !== (Vb = null !== (Hb = Ab.naturalWidth) && void 0 !== Hb ? Hb : Ab.videoWidth) && void 0 !== Vb ? Vb : Ab.displayWidth) && void 0 !== Yb ? Yb : Ab.width,
            wb = null !== (Sb = null !== (rb = null !== (fb = Ab.naturalHeight) && void 0 !== fb ? fb : Ab.videoHeight) && void 0 !== rb ? rb : Ab.displayHeight) && void 0 !== Sb ? Sb : Ab.height;
          return "number" !== typeof Fb || "number" !== typeof wb ? null : {
            kind: mb,
            width: Fb,
            height: wb
          }
        }(bb),
        mb = "number" === typeof Yb ? Yb : null !== (Hb = null === fb || void 0 === fb ? void 0 : fb.width) && void 0 !== Hb ? Hb : 0,
        Ab = "number" === typeof Vb ? Vb : null !== (Sb = null === fb || void 0 === fb ? void 0 : fb.height) && void 0 !== Sb ? Sb : 0;
      return {
        bytes: mb * Ab * pb(Ib(Lb), Ib(Qb)),
        alloc: 0,
        w: mb,
        h: Ab,
        kind: null !== (rb = null === fb || void 0 === fb ? void 0 : fb.kind) && void 0 !== rb ? rb : "image"
      }
    }

    function Ob(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = Ib(Lb),
        rb = Ib(Qb),
        fb = Sb * rb * Math.max(1, Ib(Yb)) * pb(Ib(Vb), Ib(Hb));
      return null === bb || void 0 === bb ? {
        bytes: 0,
        alloc: fb,
        w: Sb,
        h: rb,
        kind: ""
      } : "number" === typeof bb ? {
        bytes: fb,
        alloc: 0,
        w: Sb,
        h: rb,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(bb) ? {
        bytes: fb,
        alloc: 0,
        w: Sb,
        h: rb,
        kind: ""
      } : Eb(bb, Vb, Hb, Sb, rb)
    }

    function Bb(bb, Lb, Qb) {
      return {
        bytes: "number" === typeof bb ? bb : jb(bb),
        alloc: 0,
        w: Ib(Lb),
        h: Ib(Qb),
        kind: "compressed"
      }
    }

    function hb(bb, Lb, Qb, Yb) {
      return {
        bytes: jb(bb, Ib(Qb), Ib(Yb)),
        alloc: Lb,
        w: null,
        h: null,
        kind: ""
      }
    }
    class tb {
      constructor(bb, Lb) {
        this.cols = bb, this.max = Lb, this.rows = [], this.dropped = 0
      }
      push(bb) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(bb), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Cb(bb, Lb) {
      return bb.indexOf(Lb)
    }

    function qb(bb) {
      return Math.round(10 * bb) / 10
    }
    const ub = 5e3,
      cb = ["at", "tag", "AF", "w", "h", "bytes", "callMs"],
      yb = ["at", "key", "pipe"],
      Wb = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Db = Cb(Wb, "read"),
      Ub = Cb(Wb, "statusMs"),
      Zb = Cb(Wb, "drawnBefore"),
      nb = Cb(Wb, "firstDrawAt");
    class vb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = bb, this.frame = {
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
        }, this.ups = new tb(cb, ub), this.pipes = new tb(yb, ub), this.links = new tb(Wb, ub), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(bb) {
        return null === this.main || bb === this.main
      }
      takeFrame() {
        const bb = this.frame;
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
        }, bb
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
      install(bb) {
        const Lb = (Lb, Qb) => {
          Rb(bb, Lb, ((bb, Lb, Yb) => (this.counted(bb) && Qb(bb, Lb), (0, rb.l)(Yb, bb, Lb))))
        };
        Rb(bb, "fenceSync", ((bb, Lb, Qb) => (this.main = bb, (0, rb.l)(Qb, bb, Lb))));
        for (const Qb of ["createTexture", "createBuffer"]) Rb(bb, Qb, ((bb, Lb, Qb) => {
          var Yb;
          const Vb = (0, rb.l)(Qb, bb, Lb),
            Hb = null === (Yb = window.bloxdRenderDebug) || void 0 === Yb ? void 0 : Yb.stallLabel;
          return null !== Vb && "object" === typeof Vb && Hb && (this.labels.set(Vb, Hb), this.labelled++), Vb
        }));
        Lb("activeTexture", ((bb, Lb) => {
          let [Qb] = Lb;
          this.unit = Qb - Sb.i.TEXTURE0
        })), Lb("bindTexture", ((bb, Lb) => {
          let [Qb, Yb] = Lb;
          this.frame.binds++, this.textures.set(65536 * this.unit + Qb, Yb)
        }));
        for (const Qb of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Lb(Qb, ((bb, Lb) => {
          this.frame.binds++;
          const Yb = "bindBuffer" === Qb ? Lb[1] : Lb[2];
          Lb[0] === Sb.i.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Yb : this.elements.set(this.vao, Yb) : this.buffers.set(Lb[0], Yb)
        }));
        Lb("bindVertexArray", ((bb, Lb) => {
          let [Qb] = Lb;
          this.frame.binds++, this.vao = null !== Qb && void 0 !== Qb ? Qb : null
        })), Lb("bindSampler", (() => {
          this.frame.binds++
        })), Lb("useProgram", ((bb, Lb) => {
          let [Qb] = Lb;
          this.frame.binds++, this.program = null !== Qb && void 0 !== Qb ? Qb : null
        })), Lb("bindFramebuffer", ((bb, Lb) => {
          let [Qb, Yb] = Lb;
          if (this.frame.binds++, Qb !== Sb.i.FRAMEBUFFER && Qb !== Sb.i.DRAW_FRAMEBUFFER) return;
          const Vb = null !== Yb && void 0 !== Yb ? Yb : null;
          var Hb;
          Vb !== this.drawTarget && (null === (Hb = this.onTargetSwitch) || void 0 === Hb || Hb.call(this, bb));
          this.drawTarget = Vb
        }));
        for (const Qb of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Lb(Qb, (() => {
          this.draw()
        }));
        for (const Qb of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Lb(Qb, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Lb("flush", (() => {
          this.frame.flushes++
        }));
        for (const Qb of ["readPixels", "getBufferSubData"]) Lb(Qb, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Lb), this.installUploads(bb), this.installLinks(bb, Lb), Rb(bb, "getExtension", ((bb, Lb, Qb) => {
          const Yb = (0, rb.l)(Qb, bb, Lb);
          return "WEBGL_multi_draw" === Lb[0] && null !== Yb && "object" === typeof Yb && this.wrapMultiDraw(bb, Yb), Yb
        }))
      }
      draw() {
        var bb, Lb;
        this.frame.draws++, this.pass.draws++;
        const Qb = this.program;
        if (null === Qb || this.drawn.has(Qb)) return;
        this.drawn.add(Qb), this.frame.newPipes++, this.pass.newPipes++;
        const Yb = qb(this.now()),
          Vb = this.programs.get(Qb);
        null !== Vb && void 0 !== Vb && Vb.link && null === Vb.link[nb] && (Vb.link[nb] = Yb), this.pipes.push([Yb, null !== (bb = null === Vb || void 0 === Vb ? void 0 : Vb.name) && void 0 !== bb ? bb : "?", null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.id) && void 0 !== Lb ? Lb : 0])
      }
      wrapMultiDraw(bb, Lb) {
        var Qb = this;
        const Yb = Lb;
        if (!Yb.bloxdStall) {
          Yb.bloxdStall = !0;
          for (const Vb of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Hb = Yb[Vb];
            "function" === typeof Hb && (Yb[Vb] = function() {
              Qb.counted(bb) && Qb.draw();
              for (var Yb = arguments.length, Vb = new Array(Yb), Sb = 0; Sb < Yb; Sb++) Vb[Sb] = arguments[Sb];
              return (0, rb.l)(Hb, Lb, Vb)
            })
          }
        }
      }
      installAllocations(bb) {
        bb("texStorage2D", ((bb, Lb) => {
          const [, Qb, Yb, Vb, Hb] = Lb;
          this.frame.allocBytes += ob(Yb, Qb, Vb, Hb)
        })), bb("texStorage3D", ((bb, Lb) => {
          const [, Qb, Yb, Vb, Hb, Sb] = Lb;
          this.frame.allocBytes += ob(Yb, Qb, Vb, Hb, Sb)
        })), bb("renderbufferStorage", ((bb, Lb) => {
          const [, Qb, Yb, Vb] = Lb;
          this.frame.allocBytes += Yb * Vb * Mb(Qb)
        })), bb("renderbufferStorageMultisample", ((bb, Lb) => {
          const [, Qb, Yb, Vb, Hb] = Lb;
          this.frame.allocBytes += Math.max(1, Qb) * Vb * Hb * Mb(Yb)
        }))
      }
      installUploads(bb) {
        const Lb = (Lb, Qb) => {
          Rb(bb, Lb, ((bb, Yb, Vb) => {
            if (!this.counted(bb)) return (0, rb.l)(Vb, bb, Yb);
            const Hb = this.now(),
              Sb = (0, rb.l)(Vb, bb, Yb);
            return this.uploaded(Lb, Yb, Qb(Yb), Hb, this.now() - Hb), Sb
          }))
        };
        Lb("texImage2D", (bb => 6 === bb.length ? Eb(bb[5], bb[3], bb[4]) : Ob(bb[8], bb[3], bb[4], 1, bb[6], bb[7]))), Lb("texSubImage2D", (bb => 7 === bb.length ? Eb(bb[6], bb[4], bb[5]) : Ob(bb[8], bb[4], bb[5], 1, bb[6], bb[7]))), Lb("texImage3D", (bb => Ob(bb[9], bb[3], bb[4], bb[5], bb[7], bb[8]))), Lb("texSubImage3D", (bb => Ob(bb[10], bb[5], bb[6], bb[7], bb[8], bb[9]))), Lb("compressedTexImage2D", (bb => Bb(bb[6], bb[3], bb[4]))), Lb("compressedTexSubImage2D", (bb => Bb(bb[7], bb[4], bb[5]))), Lb("bufferData", (bb => "number" === typeof bb[1] ? hb(0, bb[1]) : hb(bb[1], 0, bb[3], bb[4]))), Lb("bufferSubData", (bb => hb(bb[2], 0, bb[3], bb[4])))
      }
      uploaded(bb, Lb, Qb, Yb, Vb) {
        if (this.frame.allocBytes += Qb.alloc, 0 !== Qb.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Qb.bytes, this.pass.upBytes += Qb.bytes, Qb.bytes >= 65536 || Vb >= 10) {
            const Hb = this.tagOf(bb, Lb[0]);
            this.ups.push([qb(Yb), Hb, Qb.kind ? `${bb}:${Qb.kind}` : bb, Qb.w, Qb.h, Qb.bytes, qb(Vb)])
          }
          var Hb;
          if (Qb.bytes >= 1048576) null === (Hb = this.onBigUpload) || void 0 === Hb || Hb.call(this)
        }
      }
      tagOf(bb, Lb) {
        let Qb;
        if (bb.startsWith("buffer")) Qb = Lb !== Sb.i.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Lb) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const bb = Lb > Sb.i.TEXTURE_CUBE_MAP && Lb <= Sb.i.TEXTURE_CUBE_MAP + 7 ? Sb.i.TEXTURE_CUBE_MAP : Lb;
          Qb = this.textures.get(65536 * this.unit + bb)
        }
        return Qb && this.labels.get(Qb) || "?"
      }
      installLinks(bb, Lb) {
        Lb("shaderSource", ((bb, Lb) => {
          let [Qb, Yb] = Lb;
          "string" === typeof Yb && this.sources.set(Qb, Yb)
        })), Lb("attachShader", ((bb, Lb) => {
          var Qb;
          let [Yb, Vb] = Lb;
          const Hb = null !== (Qb = this.attached.get(Yb)) && void 0 !== Qb ? Qb : [];
          Hb.push(Vb), this.attached.set(Yb, Hb)
        })), Lb("linkProgram", ((bb, Lb) => {
          var Qb;
          let [Yb] = Lb;
          const Vb = null !== (Qb = this.programs.get(Yb)) && void 0 !== Qb ? Qb : {
            id: this.nextProgram++,
            name: this.nameOf(Yb),
            link: null
          };
          this.programs.set(Yb, Vb), Vb.link && null === Vb.link[Db] && this.linksPending--, Vb.link = [Vb.id, Vb.name, qb(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Vb.link)
        })), Rb(bb, "getProgramParameter", ((bb, Lb, Qb) => {
          var Yb;
          const Vb = Lb[1] === Sb.i.LINK_STATUS && this.counted(bb) ? this.programs.get(Lb[0]) : void 0;
          if (null !== (null === Vb || void 0 === Vb || null === (Yb = Vb.link) || void 0 === Yb ? void 0 : Yb[Db])) return (0, rb.l)(Qb, bb, Lb);
          const Hb = this.now(),
            fb = (0, rb.l)(Qb, bb, Lb),
            mb = this.now(),
            Ab = Vb.link;
          return Ab[Db] = qb(mb), Ab[Ub] = qb(mb - Hb), Ab[Zb] = null === Ab[nb] ? 0 : 1, this.linksPending--, fb
        }))
      }
      nameOf(bb) {
        for (const Vb of null !== (Lb = this.attached.get(bb)) && void 0 !== Lb ? Lb : []) {
          var Lb, Qb, Yb;
          const bb = null === (Qb = Sb.A.exec(null !== (Yb = this.sources.get(Vb)) && void 0 !== Yb ? Yb : "")) || void 0 === Qb ? void 0 : Qb[1];
          if (bb) return bb
        }
        return "?"
      }
    }

    function Rb(bb, Lb, Qb) {
      (0, rb.o)(bb, Lb, (bb => function() {
        for (var Lb = arguments.length, Yb = new Array(Lb), Vb = 0; Vb < Lb; Vb++) Yb[Vb] = arguments[Vb];
        return Qb(this, Yb, bb)
      }))
    }
    const db = 37143;
    class bL {
      constructor(bb) {
        this.fenceSync = bb, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(bb, Lb, Qb) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Yb = this.fenceSync(bb);
        return null === Yb ? (this.skipped++, !1) : (this.pending.push({
          gl: bb,
          sync: Yb,
          row: Lb,
          doneCol: Qb
        }), !0)
      }
      poll(bb, Lb) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Qb = null === Lb || bb - Lb > 8;
        let Yb = 0;
        for (const Vb of this.pending) {
          if (Vb.gl.isContextLost()) {
            Yb++;
            continue
          }
          const Lb = Vb.gl.getSyncParameter(Vb.sync, 37140);
          if (37144 === Lb) break;
          37145 === Lb ? (Vb.row[Vb.doneCol] = qb(bb), Vb.row[Vb.doneCol + 1] = Qb ? 1 : 0, Qb && this.lateDone++, Vb.gl.deleteSync(Vb.sync), Yb++) : (Vb.row[Vb.doneCol + 1] = -1, Yb++)
        }
        this.pending.splice(0, Yb)
      }
      dropAll() {
        for (const bb of this.pending) bb.gl.isContextLost() || bb.gl.deleteSync(bb.sync);
        this.pending.length = 0
      }
    }

    function LL(bb) {
      return Lb => {
        Reflect.apply(bb, Lb, [])
      }
    }
    const QL = ["due", "ran", "n"];
    class YL {
      constructor(bb, Lb) {
        this.clock = bb, this.PJ = Lb, this.rows = new tb(QL, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.pF = () => {
          const bb = this.clock.now();
          this.keep(this.due, bb);
          const Lb = this.lastRan;
          this.lastRan = bb, this.PJ(bb, Lb), bb >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(bb) {
        this.stopAtMs = bb, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(bb) {
        this.stopAtMs = bb
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.pF, 4)
      }
      keep(bb, Lb) {
        const Qb = Lb - bb <= 2;
        if (Qb && null !== this.run) return this.run[1] = qb(Lb), void this.run[2]++;
        const Yb = [qb(bb), qb(Lb), 1];
        this.run = this.rows.push(Yb) && Qb ? Yb : null
      }
    }
    var VL = Qb(1652);
    const HL = 40,
      SL = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      rL = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class fL extends tb {
      constructor() {
        super(SL, 6e3), this.scriptCols = rL, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function mL(bb) {
      const Lb = String(null !== bb && void 0 !== bb ? bb : ""),
        Qb = Lb.search(/[?#]/);
      return (Qb < 0 ? Lb : Lb.slice(0, Qb)).slice(0, 300)
    }

    function AL(bb) {
      const Lb = String(null !== bb && void 0 !== bb ? bb : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Lb) ? mL(Lb) : Lb).slice(0, 200)
    }

    function FL(bb) {
      return "number" === typeof bb ? qb(bb) : null
    }

    function wL() {
      const bb = new fL;
      return bb.supported = null !== (0, VL.c)("long-animation-frame", (Lb => {
        bb.push(function(bb) {
          const Lb = Array.from(bb.scripts);
          return [FL(bb.startTime), FL(bb.duration), FL(bb.blockingDuration), FL(bb.renderStart), FL(bb.styleAndLayoutStart), Math.max(0, Lb.length - HL), Lb.slice(0, HL).map((bb => {
            var Lb, Qb, Yb, Vb;
            return [String(null !== (Lb = bb.name) && void 0 !== Lb ? Lb : "").slice(0, 80), AL(bb.invoker), String(null !== (Qb = bb.invokerType) && void 0 !== Qb ? Qb : ""), mL(bb.sourceURL), String(null !== (Yb = bb.sourceFunctionName) && void 0 !== Yb ? Yb : "").slice(0, 120), null !== (Vb = bb.sourceCharPosition) && void 0 !== Vb ? Vb : null, FL(bb.startTime), FL(bb.executionStart), FL(bb.duration), FL(bb.forcedStyleAndLayoutDuration), FL(bb.pauseDuration)]
          }))]
        }(Lb))
      })), bb
    }
    const XL = 12e4,
      GL = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      TL = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      kL = Cb(GL, "sub"),
      iL = Cb(GL, "done"),
      aL = Cb(TL, "f"),
      lL = Cb(TL, "done");
    class NL {
      constructor(bb, Lb, Qb, Yb, Vb) {
        this.gl = bb, this.clock = Qb, this.options = Vb, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.pF = (bb, Lb) => {
          this.fences.poll(bb, Lb), null !== this.until && bb >= this.until && this.endCapture()
        }, this.targetSwitch = bb => {
          if (null === this.until || bb !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Lb = this.gl.pass;
          if (Lb.draws + Lb.clears + Lb.upBytes === 0 || bb.isContextLost()) return;
          const Qb = [null, this.segsThisFrame.length, qb(this.clock.now()), null, null, Lb.draws, Lb.newPipes, Lb.upBytes];
          this.fences.put(bb, Qb, lL) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Qb), this.record.segs.push(Qb))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new bL(Lb), this.heartbeat = new YL(Qb, this.pF), bb.onTargetSwitch = this.targetSwitch, bb.onBigUpload = this.bigUpload;
        const Hb = this.fences;
        this.record = {
          version: 1,
          segFences: Vb.segFences,
          get labelled() {
            return bb.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new tb(GL, 12e3),
          segs: new tb(TL, 4e4),
          ups: bb.ups,
          pipes: bb.pipes,
          links: bb.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Hb.polls
            },
            get lateN() {
              return Hb.lateDone
            },
            get skipped() {
              return Hb.skipped
            }
          },
          loaf: Yb
        }
      }
      joined() {
        const bb = this.clock.now();
        this.record.joined.push(qb(bb)), this.setUntil(bb + XL), this.heartbeat.start(bb + XL)
      }
      view() {
        const bb = this.clock.now();
        this.record.view = qb(bb), this.framesSinceView = 0, null !== this.until && (this.setUntil(bb + 25e3), this.heartbeat.stopAt(bb + 25e3))
      }
      frame(bb, Lb) {
        const Qb = this.gl.takeFrame(),
          Vb = this.gl.main,
          Hb = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Sb = bb.headerWord(Yb.I.FrameIndex);
        for (const Yb of Hb) Yb[aL] = Sb;
        if (null === this.until) return void this.gl.resetPass();
        const rb = bb.headerWord(Yb.I.Pacing) & Yb.cb.AheadMask,
          fb = [Sb, qb(Lb), null, null, null, Qb.draws, Qb.binds, Qb.newPipes, Qb.upCalls];
        fb.push(Qb.upBytes, Qb.allocBytes, Qb.readbacks, this.gl.linksPending, rb);
        if ((Qb.draws + Qb.clears + Qb.upCalls + Qb.binds > 0 || this.uploadOwed) && null !== Vb && !Vb.isContextLost()) {
          const bb = qb(this.clock.now());
          this.fences.put(Vb, fb, iL) && (fb[kL] = bb, this.lastFenced = fb, Qb.flushes > 0 && this.options.flush(Vb))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(fb)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(bb) {
        this.until = bb, this.record.until = qb(bb)
      }
      watched() {
        if (null === this.watchedNow) {
          const bb = null !== this.framesSinceView && this.framesSinceView < 300,
            Lb = this.lastFenced,
            Qb = null === Lb || void 0 === Lb ? void 0 : Lb[kL],
            Yb = null !== Lb && null === Lb[iL] && "number" === typeof Qb && this.clock.now() - Qb >= 100;
          this.watchedNow = bb || Yb
        }
        return this.watchedNow
      }
    }
    let sL = null;

    function xL() {
      if (null !== sL) return sL;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Hb.e)().stallLabels = "1";
      const bb = WebGL2RenderingContext.prototype,
        Lb = (Qb = bb.fenceSync, bb => Reflect.apply(Qb, bb, [db, 0]));
      var Qb;
      const Yb = {
          flush: LL(bb.flush),
          segFences: "0" !== (0, Vb.l)("stallSegs")
        },
        Sb = new vb;
      Sb.install(bb);
      const rb = {
        now: () => performance.now(),
        setTimeout: (bb, Lb) => window.setTimeout(bb, Lb),
        clearTimeout: bb => {
          window.clearTimeout(bb)
        }
      };
      return sL = new NL(Sb, Lb, rb, wL(), Yb), window.bloxdStall = sL.record, sL
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);