export const id = 74;
export const ids = [74];
export const modules = {
  7235: (pp, op, gp) => {
    gp.d(op, {
      C: () => ip,
      E: () => Op,
      F: () => qp,
      G: () => Vp,
      I: () => vp,
      M: () => Fp,
      O: () => rp,
      Q: () => zp,
      T: () => Up,
      U: () => dp,
      e: () => ap,
      h: () => Bp,
      l: () => Ip,
      o: () => Zp,
      p: () => Cp,
      q: () => Dp,
      s: () => lp,
      t: () => bp,
      x: () => Tp,
      y: () => jp
    });
    const Zp = {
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
      Tp = "_vs2fs_location0";

    function zp(pp) {
      return pp.replace(`\nvec3 ${Tp} = vec3(0);\n`, `\nout vec3 ${Tp};\n`)
    }
    const Op = 0,
      Dp = 4,
      ap = 6,
      Bp = [0, 1, 2, 0, 2, 3],
      Ip = 2048,
      lp = 4,
      bp = 256,
      jp = 64,
      qp = 268435456,
      Cp = 65536,
      ip = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Up(pp) {
      return null === pp.name ? `#${pp.id}` : `#${pp.id} ${pp.name}`
    }
    const rp = [],
      dp = new WeakMap,
      Vp = new WeakMap,
      vp = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Sp = 1;
    const Rp = new WeakMap;

    function Fp(pp) {
      if (null === pp) return 0;
      let op = Rp.get(pp);
      return void 0 === op && (op = Sp++, Rp.set(pp, op)), op
    }
  },
  7241: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      h: () => zp,
      k: () => Op,
      n: () => Dp
    });
    var Zp = gp(7247);
    const Tp = 20,
      zp = 24,
      Op = Reflect.apply;

    function Dp(pp, op, gp) {
      if (!pp) return;
      const Tp = pp[op];
      if ("function" === typeof Tp) {
        const zp = gp(Tp);
        pp[op] = zp, (0, Zp.n)(zp, Tp)
      }
    }
  },
  55568: (pp, op, gp) => {
    gp.d(op, {
      startStallDebug: () => Ao
    });
    var Zp = gp(7419),
      Tp = gp(1735),
      zp = gp(6619),
      Op = gp(7235),
      Dp = gp(7241);
    const ap = 5121,
      Bp = 5120,
      Ip = 5125,
      lp = 5124,
      bp = 5126,
      jp = 32819,
      qp = 32820,
      Cp = 33635,
      ip = 33640,
      Up = 35899,
      rp = 35902,
      dp = 34042,
      Vp = 36269,
      vp = 33319,
      Sp = 33320,
      Rp = 6410,
      Fp = 6407,
      Ap = 36248,
      yp = 6408,
      sp = 36249,
      Jp = new Map([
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

    function Lp(pp, op) {
      switch (op) {
        case jp:
        case qp:
        case Cp:
          return 2;
        case ip:
        case Up:
        case rp:
        case dp:
          return 4;
        case Vp:
          return 8
      }
      return (op === ap || op === Bp ? 1 : op === bp || op === Ip || op === lp ? 4 : 2) * function(pp) {
        switch (pp) {
          case vp:
          case Sp:
          case Rp:
            return 2;
          case Fp:
          case Ap:
            return 3;
          case yp:
          case sp:
            return 4;
          default:
            return 1
        }
      }(pp)
    }

    function kp(pp) {
      var op;
      return null !== (op = Jp.get(pp)) && void 0 !== op ? op : 4
    }

    function Mp(pp, op, gp, Zp) {
      let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        zp = 0;
      for (let Op = 0; Op < Math.max(1, op); Op++) zp += Math.max(1, gp >> Op) * Math.max(1, Zp >> Op) * Tp;
      return zp * kp(pp)
    }

    function np(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (pp instanceof ArrayBuffer) return pp.byteLength;
      if (!ArrayBuffer.isView(pp)) return 0;
      const Zp = "BYTES_PER_ELEMENT" in pp ? pp.BYTES_PER_ELEMENT : 1,
        Tp = pp.byteLength / Zp,
        zp = gp > 0 ? gp : Tp - op;
      return Math.max(0, zp) * Zp
    }

    function Xp(pp) {
      return "number" === typeof pp ? pp : 0
    }

    function mp(pp, op, gp, Zp, Tp) {
      var zp, Op, Dp;
      const ap = function(pp) {
          var op, gp, Zp, Tp, zp, Op, Dp, ap;
          if ("object" !== typeof pp || null === pp || ArrayBuffer.isView(pp)) return null;
          const Bp = null !== (op = null === (gp = pp.constructor) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : "image",
            Ip = pp,
            lp = null !== (Zp = null !== (Tp = null !== (zp = Ip.naturalWidth) && void 0 !== zp ? zp : Ip.videoWidth) && void 0 !== Tp ? Tp : Ip.displayWidth) && void 0 !== Zp ? Zp : Ip.width,
            bp = null !== (Op = null !== (Dp = null !== (ap = Ip.naturalHeight) && void 0 !== ap ? ap : Ip.videoHeight) && void 0 !== Dp ? Dp : Ip.displayHeight) && void 0 !== Op ? Op : Ip.height;
          return "number" !== typeof lp || "number" !== typeof bp ? null : {
            kind: Bp,
            width: lp,
            height: bp
          }
        }(pp),
        Bp = "number" === typeof Zp ? Zp : null !== (zp = null === ap || void 0 === ap ? void 0 : ap.width) && void 0 !== zp ? zp : 0,
        Ip = "number" === typeof Tp ? Tp : null !== (Op = null === ap || void 0 === ap ? void 0 : ap.height) && void 0 !== Op ? Op : 0;
      return {
        bytes: Bp * Ip * Lp(Xp(op), Xp(gp)),
        alloc: 0,
        w: Bp,
        h: Ip,
        kind: null !== (Dp = null === ap || void 0 === ap ? void 0 : ap.kind) && void 0 !== Dp ? Dp : "image"
      }
    }

    function Wp(pp, op, gp, Zp, Tp, zp) {
      const Op = Xp(op),
        Dp = Xp(gp),
        ap = Op * Dp * Math.max(1, Xp(Zp)) * Lp(Xp(Tp), Xp(zp));
      return null === pp || void 0 === pp ? {
        bytes: 0,
        alloc: ap,
        w: Op,
        h: Dp,
        kind: ""
      } : "number" === typeof pp ? {
        bytes: ap,
        alloc: 0,
        w: Op,
        h: Dp,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(pp) ? {
        bytes: ap,
        alloc: 0,
        w: Op,
        h: Dp,
        kind: ""
      } : mp(pp, Tp, zp, Op, Dp)
    }

    function cp(pp, op, gp) {
      return {
        bytes: "number" === typeof pp ? pp : np(pp),
        alloc: 0,
        w: Xp(op),
        h: Xp(gp),
        kind: "compressed"
      }
    }

    function Gp(pp, op, gp, Zp) {
      return {
        bytes: np(pp, Xp(gp), Xp(Zp)),
        alloc: op,
        w: null,
        h: null,
        kind: ""
      }
    }
    class wp {
      constructor(pp, op) {
        this.cols = pp, this.max = op, this.rows = [], this.dropped = 0
      }
      push(pp) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(pp), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Pp(pp, op) {
      return pp.indexOf(op)
    }

    function Hp(pp) {
      return Math.round(10 * pp) / 10
    }
    const Yp = 5e3,
      xp = ["at", "tag", "Il", "w", "h", "bytes", "callMs"],
      Qp = ["at", "key", "pipe"],
      Ep = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      hp = Pp(Ep, "read"),
      tp = Pp(Ep, "statusMs"),
      ep = Pp(Ep, "drawnBefore"),
      fp = Pp(Ep, "firstDrawAt");
    class Kp {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = pp, this.frame = {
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
        }, this.ups = new wp(xp, Yp), this.pipes = new wp(Qp, Yp), this.links = new wp(Ep, Yp), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(pp) {
        return null === this.main || pp === this.main
      }
      takeFrame() {
        const pp = this.frame;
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
        }, pp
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
      install(pp) {
        const op = (op, gp) => {
          Np(pp, op, ((pp, op, Zp) => (this.counted(pp) && gp(pp, op), (0, Dp.k)(Zp, pp, op))))
        };
        Np(pp, "fenceSync", ((pp, op, gp) => (this.main = pp, (0, Dp.k)(gp, pp, op))));
        for (const gp of ["createTexture", "createBuffer"]) Np(pp, gp, ((pp, op, gp) => {
          var Zp;
          const Tp = (0, Dp.k)(gp, pp, op),
            zp = null === (Zp = window.bloxdRenderDebug) || void 0 === Zp ? void 0 : Zp.stallLabel;
          return null !== Tp && "object" === typeof Tp && zp && (this.labels.set(Tp, zp), this.labelled++), Tp
        }));
        op("activeTexture", ((pp, op) => {
          let [gp] = op;
          this.unit = gp - Op.o.TEXTURE0
        })), op("bindTexture", ((pp, op) => {
          let [gp, Zp] = op;
          this.frame.binds++, this.textures.set(65536 * this.unit + gp, Zp)
        }));
        for (const gp of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) op(gp, ((pp, op) => {
          this.frame.binds++;
          const Zp = "bindBuffer" === gp ? op[1] : op[2];
          op[0] === Op.o.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Zp : this.elements.set(this.vao, Zp) : this.buffers.set(op[0], Zp)
        }));
        op("bindVertexArray", ((pp, op) => {
          let [gp] = op;
          this.frame.binds++, this.vao = null !== gp && void 0 !== gp ? gp : null
        })), op("bindSampler", (() => {
          this.frame.binds++
        })), op("useProgram", ((pp, op) => {
          let [gp] = op;
          this.frame.binds++, this.program = null !== gp && void 0 !== gp ? gp : null
        })), op("bindFramebuffer", ((pp, op) => {
          let [gp, Zp] = op;
          if (this.frame.binds++, gp !== Op.o.FRAMEBUFFER && gp !== Op.o.DRAW_FRAMEBUFFER) return;
          const Tp = null !== Zp && void 0 !== Zp ? Zp : null;
          var zp;
          Tp !== this.drawTarget && (null === (zp = this.onTargetSwitch) || void 0 === zp || zp.call(this, pp));
          this.drawTarget = Tp
        }));
        for (const gp of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) op(gp, (() => {
          this.draw()
        }));
        for (const gp of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) op(gp, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        op("flush", (() => {
          this.frame.flushes++
        }));
        for (const gp of ["readPixels", "getBufferSubData"]) op(gp, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(op), this.installUploads(pp), this.installLinks(pp, op), Np(pp, "getExtension", ((pp, op, gp) => {
          const Zp = (0, Dp.k)(gp, pp, op);
          return "WEBGL_multi_draw" === op[0] && null !== Zp && "object" === typeof Zp && this.wrapMultiDraw(pp, Zp), Zp
        }))
      }
      draw() {
        var pp, op;
        this.frame.draws++, this.pass.draws++;
        const gp = this.program;
        if (null === gp || this.drawn.has(gp)) return;
        this.drawn.add(gp), this.frame.newPipes++, this.pass.newPipes++;
        const Zp = Hp(this.now()),
          Tp = this.programs.get(gp);
        null !== Tp && void 0 !== Tp && Tp.link && null === Tp.link[fp] && (Tp.link[fp] = Zp), this.pipes.push([Zp, null !== (pp = null === Tp || void 0 === Tp ? void 0 : Tp.name) && void 0 !== pp ? pp : "?", null !== (op = null === Tp || void 0 === Tp ? void 0 : Tp.id) && void 0 !== op ? op : 0])
      }
      wrapMultiDraw(pp, op) {
        var gp = this;
        const Zp = op;
        if (!Zp.bloxdStall) {
          Zp.bloxdStall = !0;
          for (const Tp of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const zp = Zp[Tp];
            "function" === typeof zp && (Zp[Tp] = function() {
              gp.counted(pp) && gp.draw();
              for (var Zp = arguments.length, Tp = new Array(Zp), Op = 0; Op < Zp; Op++) Tp[Op] = arguments[Op];
              return (0, Dp.k)(zp, op, Tp)
            })
          }
        }
      }
      installAllocations(pp) {
        pp("texStorage2D", ((pp, op) => {
          const [, gp, Zp, Tp, zp] = op;
          this.frame.allocBytes += Mp(Zp, gp, Tp, zp)
        })), pp("texStorage3D", ((pp, op) => {
          const [, gp, Zp, Tp, zp, Op] = op;
          this.frame.allocBytes += Mp(Zp, gp, Tp, zp, Op)
        })), pp("renderbufferStorage", ((pp, op) => {
          const [, gp, Zp, Tp] = op;
          this.frame.allocBytes += Zp * Tp * kp(gp)
        })), pp("renderbufferStorageMultisample", ((pp, op) => {
          const [, gp, Zp, Tp, zp] = op;
          this.frame.allocBytes += Math.max(1, gp) * Tp * zp * kp(Zp)
        }))
      }
      installUploads(pp) {
        const op = (op, gp) => {
          Np(pp, op, ((pp, Zp, Tp) => {
            if (!this.counted(pp)) return (0, Dp.k)(Tp, pp, Zp);
            const zp = this.now(),
              Op = (0, Dp.k)(Tp, pp, Zp);
            return this.uploaded(op, Zp, gp(Zp), zp, this.now() - zp), Op
          }))
        };
        op("texImage2D", (pp => 6 === pp.length ? mp(pp[5], pp[3], pp[4]) : Wp(pp[8], pp[3], pp[4], 1, pp[6], pp[7]))), op("texSubImage2D", (pp => 7 === pp.length ? mp(pp[6], pp[4], pp[5]) : Wp(pp[8], pp[4], pp[5], 1, pp[6], pp[7]))), op("texImage3D", (pp => Wp(pp[9], pp[3], pp[4], pp[5], pp[7], pp[8]))), op("texSubImage3D", (pp => Wp(pp[10], pp[5], pp[6], pp[7], pp[8], pp[9]))), op("compressedTexImage2D", (pp => cp(pp[6], pp[3], pp[4]))), op("compressedTexSubImage2D", (pp => cp(pp[7], pp[4], pp[5]))), op("bufferData", (pp => "number" === typeof pp[1] ? Gp(0, pp[1]) : Gp(pp[1], 0, pp[3], pp[4]))), op("bufferSubData", (pp => Gp(pp[2], 0, pp[3], pp[4])))
      }
      uploaded(pp, op, gp, Zp, Tp) {
        if (this.frame.allocBytes += gp.alloc, 0 !== gp.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += gp.bytes, this.pass.upBytes += gp.bytes, gp.bytes >= 65536 || Tp >= 10) {
            const zp = this.tagOf(pp, op[0]);
            this.ups.push([Hp(Zp), zp, gp.kind ? `${pp}:${gp.kind}` : pp, gp.w, gp.h, gp.bytes, Hp(Tp)])
          }
          var zp;
          if (gp.bytes >= 1048576) null === (zp = this.onBigUpload) || void 0 === zp || zp.call(this)
        }
      }
      tagOf(pp, op) {
        let gp;
        if (pp.startsWith("buffer")) gp = op !== Op.o.ELEMENT_ARRAY_BUFFER ? this.buffers.get(op) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const pp = op > Op.o.TEXTURE_CUBE_MAP && op <= Op.o.TEXTURE_CUBE_MAP + 7 ? Op.o.TEXTURE_CUBE_MAP : op;
          gp = this.textures.get(65536 * this.unit + pp)
        }
        return gp && this.labels.get(gp) || "?"
      }
      installLinks(pp, op) {
        op("shaderSource", ((pp, op) => {
          let [gp, Zp] = op;
          "string" === typeof Zp && this.sources.set(gp, Zp)
        })), op("attachShader", ((pp, op) => {
          var gp;
          let [Zp, Tp] = op;
          const zp = null !== (gp = this.attached.get(Zp)) && void 0 !== gp ? gp : [];
          zp.push(Tp), this.attached.set(Zp, zp)
        })), op("linkProgram", ((pp, op) => {
          var gp;
          let [Zp] = op;
          const Tp = null !== (gp = this.programs.get(Zp)) && void 0 !== gp ? gp : {
            id: this.nextProgram++,
            name: this.nameOf(Zp),
            link: null
          };
          this.programs.set(Zp, Tp), Tp.link && null === Tp.link[hp] && this.linksPending--, Tp.link = [Tp.id, Tp.name, Hp(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Tp.link)
        })), Np(pp, "getProgramParameter", ((pp, op, gp) => {
          var Zp;
          const Tp = op[1] === Op.o.LINK_STATUS && this.counted(pp) ? this.programs.get(op[0]) : void 0;
          if (null !== (null === Tp || void 0 === Tp || null === (Zp = Tp.link) || void 0 === Zp ? void 0 : Zp[hp])) return (0, Dp.k)(gp, pp, op);
          const zp = this.now(),
            ap = (0, Dp.k)(gp, pp, op),
            Bp = this.now(),
            Ip = Tp.link;
          return Ip[hp] = Hp(Bp), Ip[tp] = Hp(Bp - zp), Ip[ep] = null === Ip[fp] ? 0 : 1, this.linksPending--, ap
        }))
      }
      nameOf(pp) {
        for (const Tp of null !== (op = this.attached.get(pp)) && void 0 !== op ? op : []) {
          var op, gp, Zp;
          const pp = null === (gp = Op.C.exec(null !== (Zp = this.sources.get(Tp)) && void 0 !== Zp ? Zp : "")) || void 0 === gp ? void 0 : gp[1];
          if (pp) return pp
        }
        return "?"
      }
    }

    function Np(pp, op, gp) {
      (0, Dp.n)(pp, op, (pp => function() {
        for (var op = arguments.length, Zp = new Array(op), Tp = 0; Tp < op; Tp++) Zp[Tp] = arguments[Tp];
        return gp(this, Zp, pp)
      }))
    }
    const po = 37143;
    class oo {
      constructor(pp) {
        this.fenceSync = pp, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(pp, op, gp) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Zp = this.fenceSync(pp);
        return null === Zp ? (this.skipped++, !1) : (this.pending.push({
          gl: pp,
          sync: Zp,
          row: op,
          doneCol: gp
        }), !0)
      }
      poll(pp, op) {
        if (0 === this.pending.length) return;
        this.polls++;
        const gp = null === op || pp - op > 8;
        let Zp = 0;
        for (const Tp of this.pending) {
          if (Tp.gl.isContextLost()) {
            Zp++;
            continue
          }
          const op = Tp.gl.getSyncParameter(Tp.sync, 37140);
          if (37144 === op) break;
          37145 === op ? (Tp.row[Tp.doneCol] = Hp(pp), Tp.row[Tp.doneCol + 1] = gp ? 1 : 0, gp && this.lateDone++, Tp.gl.deleteSync(Tp.sync), Zp++) : (Tp.row[Tp.doneCol + 1] = -1, Zp++)
        }
        this.pending.splice(0, Zp)
      }
      dropAll() {
        for (const pp of this.pending) pp.gl.isContextLost() || pp.gl.deleteSync(pp.sync);
        this.pending.length = 0
      }
    }

    function go(pp) {
      return op => {
        Reflect.apply(pp, op, [])
      }
    }
    const Zo = ["due", "ran", "n"];
    class To {
      constructor(pp, op) {
        this.clock = pp, this.Qv = op, this.rows = new wp(Zo, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Ll = () => {
          const pp = this.clock.now();
          this.keep(this.due, pp);
          const op = this.lastRan;
          this.lastRan = pp, this.Qv(pp, op), pp >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(pp) {
        this.stopAtMs = pp, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(pp) {
        this.stopAtMs = pp
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Ll, 4)
      }
      keep(pp, op) {
        const gp = op - pp <= 2;
        if (gp && null !== this.run) return this.run[1] = Hp(op), void this.run[2]++;
        const Zp = [Hp(pp), Hp(op), 1];
        this.run = this.rows.push(Zp) && gp ? Zp : null
      }
    }
    var zo = gp(1749);
    const Oo = 40,
      Do = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      ao = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Bo extends wp {
      constructor() {
        super(Do, 6e3), this.scriptCols = ao, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Io(pp) {
      const op = String(null !== pp && void 0 !== pp ? pp : ""),
        gp = op.search(/[?#]/);
      return (gp < 0 ? op : op.slice(0, gp)).slice(0, 300)
    }

    function bo(pp) {
      const op = String(null !== pp && void 0 !== pp ? pp : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(op) ? Io(op) : op).slice(0, 200)
    }

    function jo(pp) {
      return "number" === typeof pp ? Hp(pp) : null
    }

    function qo() {
      const pp = new Bo;
      return pp.supported = null !== (0, zo.e)("long-animation-frame", (op => {
        pp.push(function(pp) {
          const op = Array.from(pp.scripts);
          return [jo(pp.startTime), jo(pp.duration), jo(pp.blockingDuration), jo(pp.renderStart), jo(pp.styleAndLayoutStart), Math.max(0, op.length - Oo), op.slice(0, Oo).map((pp => {
            var op, gp, Zp, Tp;
            return [String(null !== (op = pp.name) && void 0 !== op ? op : "").slice(0, 80), bo(pp.invoker), String(null !== (gp = pp.invokerType) && void 0 !== gp ? gp : ""), Io(pp.sourceURL), String(null !== (Zp = pp.sourceFunctionName) && void 0 !== Zp ? Zp : "").slice(0, 120), null !== (Tp = pp.sourceCharPosition) && void 0 !== Tp ? Tp : null, jo(pp.startTime), jo(pp.executionStart), jo(pp.duration), jo(pp.forcedStyleAndLayoutDuration), jo(pp.pauseDuration)]
          }))]
        }(op))
      })), pp
    }
    const Co = 12e4,
      io = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Uo = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      ro = Pp(io, "sub"),
      Vo = Pp(io, "done"),
      vo = Pp(Uo, "f"),
      So = Pp(Uo, "done");
    class Ro {
      constructor(pp, op, gp, Zp, Tp) {
        this.gl = pp, this.clock = gp, this.options = Tp, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Ll = (pp, op) => {
          this.fences.poll(pp, op), null !== this.until && pp >= this.until && this.endCapture()
        }, this.targetSwitch = pp => {
          if (null === this.until || pp !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const op = this.gl.pass;
          if (op.draws + op.clears + op.upBytes === 0 || pp.isContextLost()) return;
          const gp = [null, this.segsThisFrame.length, Hp(this.clock.now()), null, null, op.draws, op.newPipes, op.upBytes];
          this.fences.put(pp, gp, So) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(gp), this.record.segs.push(gp))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new oo(op), this.heartbeat = new To(gp, this.Ll), pp.onTargetSwitch = this.targetSwitch, pp.onBigUpload = this.bigUpload;
        const zp = this.fences;
        this.record = {
          version: 1,
          segFences: Tp.segFences,
          get labelled() {
            return pp.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new wp(io, 12e3),
          segs: new wp(Uo, 4e4),
          ups: pp.ups,
          pipes: pp.pipes,
          links: pp.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return zp.polls
            },
            get lateN() {
              return zp.lateDone
            },
            get skipped() {
              return zp.skipped
            }
          },
          loaf: Zp
        }
      }
      joined() {
        const pp = this.clock.now();
        this.record.joined.push(Hp(pp)), this.setUntil(pp + Co), this.heartbeat.start(pp + Co)
      }
      view() {
        const pp = this.clock.now();
        this.record.view = Hp(pp), this.framesSinceView = 0, null !== this.until && (this.setUntil(pp + 25e3), this.heartbeat.stopAt(pp + 25e3))
      }
      frame(pp, op) {
        const gp = this.gl.takeFrame(),
          Tp = this.gl.main,
          zp = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Op = pp.headerWord(Zp.J.FrameIndex);
        for (const Zp of zp) Zp[vo] = Op;
        if (null === this.until) return void this.gl.resetPass();
        const Dp = pp.headerWord(Zp.J.Pacing) & Zp.ab.AheadMask,
          ap = [Op, Hp(op), null, null, null, gp.draws, gp.binds, gp.newPipes, gp.upCalls];
        ap.push(gp.upBytes, gp.allocBytes, gp.readbacks, this.gl.linksPending, Dp);
        if ((gp.draws + gp.clears + gp.upCalls + gp.binds > 0 || this.uploadOwed) && null !== Tp && !Tp.isContextLost()) {
          const pp = Hp(this.clock.now());
          this.fences.put(Tp, ap, Vo) && (ap[ro] = pp, this.lastFenced = ap, gp.flushes > 0 && this.options.flush(Tp))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(ap)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(pp) {
        this.until = pp, this.record.until = Hp(pp)
      }
      watched() {
        if (null === this.watchedNow) {
          const pp = null !== this.framesSinceView && this.framesSinceView < 300,
            op = this.lastFenced,
            gp = null === op || void 0 === op ? void 0 : op[ro],
            Zp = null !== op && null === op[Vo] && "number" === typeof gp && this.clock.now() - gp >= 100;
          this.watchedNow = pp || Zp
        }
        return this.watchedNow
      }
    }
    let Fo = null;

    function Ao() {
      if (null !== Fo) return Fo;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, zp.i)().stallLabels = "1";
      const pp = WebGL2RenderingContext.prototype,
        op = (gp = pp.fenceSync, pp => Reflect.apply(gp, pp, [po, 0]));
      var gp;
      const Zp = {
          flush: go(pp.flush),
          segFences: "0" !== (0, Tp.n)("stallSegs")
        },
        Op = new Kp;
      Op.install(pp);
      const Dp = {
        now: () => performance.now(),
        setTimeout: (pp, op) => window.setTimeout(pp, op),
        clearTimeout: pp => {
          window.clearTimeout(pp)
        }
      };
      return Fo = new Ro(Op, op, Dp, qo(), Zp), window.bloxdStall = Fo.record, Fo
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);