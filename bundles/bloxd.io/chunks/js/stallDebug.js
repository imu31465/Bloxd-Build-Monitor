export const id = 79;
export const ids = [79];
export const modules = {
  7610: (kk, Rk, jk) => {
    jk.d(Rk, {
      C: () => Ek,
      D: () => Dk,
      F: () => wk,
      H: () => Gk,
      I: () => dk,
      L: () => lk,
      M: () => nk,
      P: () => Bk,
      Q: () => Qk,
      T: () => bk,
      V: () => Ik,
      b: () => ck,
      c: () => yk,
      f: () => Uk,
      i: () => rk,
      m: () => Lk,
      q: () => Tk,
      t: () => Ak,
      w: () => Ck,
      y: () => Yk
    });
    const rk = {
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
      Yk = "_vs2fs_location0";

    function Qk(kk) {
      return kk.replace(`\nvec3 ${Yk} = vec3(0);\n`, `\nout vec3 ${Yk};\n`)
    }
    const wk = 0,
      Tk = 4,
      ck = 6,
      yk = [0, 1, 2, 0, 2, 3],
      Uk = 2048,
      Ak = 4,
      Ck = 256,
      Ek = 64,
      Gk = 268435456,
      Lk = 65536,
      Dk = /^#version [^\n]*\/\/ program (\S+)$/m;

    function bk(kk) {
      return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
    }
    const Bk = [],
      Ik = new WeakMap,
      dk = new WeakMap,
      lk = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Sk = 1;
    const qk = new WeakMap;

    function nk(kk) {
      if (null === kk) return 0;
      let Rk = qk.get(kk);
      return void 0 === Rk && (Rk = Sk++, qk.set(kk, Rk)), Rk
    }
  },
  7617: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      c: () => Qk,
      d: () => wk,
      h: () => Tk
    });
    var rk = jk(7623);
    const Yk = 20,
      Qk = 24,
      wk = Reflect.apply;

    function Tk(kk, Rk, jk) {
      if (!kk) return;
      const Yk = kk[Rk];
      if ("function" === typeof Yk) {
        const Qk = jk(Yk);
        kk[Rk] = Qk, (0, rk.l)(Qk, Yk)
      }
    }
  },
  56301: (kk, Rk, jk) => {
    jk.d(Rk, {
      startStallDebug: () => qR
    });
    var rk = jk(7802),
      Yk = jk(1720),
      Qk = jk(6952),
      wk = jk(7610),
      Tk = jk(7617);
    const ck = 5121,
      yk = 5120,
      Uk = 5125,
      Ak = 5124,
      Ck = 5126,
      Ek = 32819,
      Gk = 32820,
      Lk = 33635,
      Dk = 33640,
      bk = 35899,
      Bk = 35902,
      Ik = 34042,
      dk = 36269,
      lk = 33319,
      Sk = 33320,
      qk = 6410,
      nk = 6407,
      Kk = 36248,
      ak = 6408,
      pk = 36249,
      zk = new Map([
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

    function Fk(kk, Rk) {
      switch (Rk) {
        case Ek:
        case Gk:
        case Lk:
          return 2;
        case Dk:
        case bk:
        case Bk:
        case Ik:
          return 4;
        case dk:
          return 8
      }
      return (Rk === ck || Rk === yk ? 1 : Rk === Ck || Rk === Uk || Rk === Ak ? 4 : 2) * function(kk) {
        switch (kk) {
          case lk:
          case Sk:
          case qk:
            return 2;
          case nk:
          case Kk:
            return 3;
          case ak:
          case pk:
            return 4;
          default:
            return 1
        }
      }(kk)
    }

    function Hk(kk) {
      var Rk;
      return null !== (Rk = zk.get(kk)) && void 0 !== Rk ? Rk : 4
    }

    function Zk(kk, Rk, jk, rk) {
      let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Qk = 0;
      for (let wk = 0; wk < Math.max(1, Rk); wk++) Qk += Math.max(1, jk >> wk) * Math.max(1, rk >> wk) * Yk;
      return Qk * Hk(kk)
    }

    function tk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (kk instanceof ArrayBuffer) return kk.byteLength;
      if (!ArrayBuffer.isView(kk)) return 0;
      const rk = "BYTES_PER_ELEMENT" in kk ? kk.BYTES_PER_ELEMENT : 1,
        Yk = kk.byteLength / rk,
        Qk = jk > 0 ? jk : Yk - Rk;
      return Math.max(0, Qk) * rk
    }

    function Xk(kk) {
      return "number" === typeof kk ? kk : 0
    }

    function xk(kk, Rk, jk, rk, Yk) {
      var Qk, wk, Tk;
      const ck = function(kk) {
          var Rk, jk, rk, Yk, Qk, wk, Tk, ck;
          if ("object" !== typeof kk || null === kk || ArrayBuffer.isView(kk)) return null;
          const yk = null !== (Rk = null === (jk = kk.constructor) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : "image",
            Uk = kk,
            Ak = null !== (rk = null !== (Yk = null !== (Qk = Uk.naturalWidth) && void 0 !== Qk ? Qk : Uk.videoWidth) && void 0 !== Yk ? Yk : Uk.displayWidth) && void 0 !== rk ? rk : Uk.width,
            Ck = null !== (wk = null !== (Tk = null !== (ck = Uk.naturalHeight) && void 0 !== ck ? ck : Uk.videoHeight) && void 0 !== Tk ? Tk : Uk.displayHeight) && void 0 !== wk ? wk : Uk.height;
          return "number" !== typeof Ak || "number" !== typeof Ck ? null : {
            kind: yk,
            width: Ak,
            height: Ck
          }
        }(kk),
        yk = "number" === typeof rk ? rk : null !== (Qk = null === ck || void 0 === ck ? void 0 : ck.width) && void 0 !== Qk ? Qk : 0,
        Uk = "number" === typeof Yk ? Yk : null !== (wk = null === ck || void 0 === ck ? void 0 : ck.height) && void 0 !== wk ? wk : 0;
      return {
        bytes: yk * Uk * Fk(Xk(Rk), Xk(jk)),
        alloc: 0,
        w: yk,
        h: Uk,
        kind: null !== (Tk = null === ck || void 0 === ck ? void 0 : ck.kind) && void 0 !== Tk ? Tk : "image"
      }
    }

    function Jk(kk, Rk, jk, rk, Yk, Qk) {
      const wk = Xk(Rk),
        Tk = Xk(jk),
        ck = wk * Tk * Math.max(1, Xk(rk)) * Fk(Xk(Yk), Xk(Qk));
      return null === kk || void 0 === kk ? {
        bytes: 0,
        alloc: ck,
        w: wk,
        h: Tk,
        kind: ""
      } : "number" === typeof kk ? {
        bytes: ck,
        alloc: 0,
        w: wk,
        h: Tk,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(kk) ? {
        bytes: ck,
        alloc: 0,
        w: wk,
        h: Tk,
        kind: ""
      } : xk(kk, Yk, Qk, wk, Tk)
    }

    function Nk(kk, Rk, jk) {
      return {
        bytes: "number" === typeof kk ? kk : tk(kk),
        alloc: 0,
        w: Xk(Rk),
        h: Xk(jk),
        kind: "compressed"
      }
    }

    function vk(kk, Rk, jk, rk) {
      return {
        bytes: tk(kk, Xk(jk), Xk(rk)),
        alloc: Rk,
        w: null,
        h: null,
        kind: ""
      }
    }
    class fk {
      constructor(kk, Rk) {
        this.cols = kk, this.max = Rk, this.rows = [], this.dropped = 0
      }
      push(kk) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(kk), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function ik(kk, Rk) {
      return kk.indexOf(Rk)
    }

    function Vk(kk) {
      return Math.round(10 * kk) / 10
    }
    const sk = 5e3,
      uk = ["at", "tag", "dA", "w", "h", "bytes", "callMs"],
      Pk = ["at", "key", "pipe"],
      mk = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      hk = ik(mk, "read"),
      gk = ik(mk, "statusMs"),
      ek = ik(mk, "drawnBefore"),
      Wk = ik(mk, "firstDrawAt");
    class Ok {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = kk, this.frame = {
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
        }, this.ups = new fk(uk, sk), this.pipes = new fk(Pk, sk), this.links = new fk(mk, sk), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(kk) {
        return null === this.main || kk === this.main
      }
      takeFrame() {
        const kk = this.frame;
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
        }, kk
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
      install(kk) {
        const Rk = (Rk, jk) => {
          Mk(kk, Rk, ((kk, Rk, rk) => (this.counted(kk) && jk(kk, Rk), (0, Tk.d)(rk, kk, Rk))))
        };
        Mk(kk, "fenceSync", ((kk, Rk, jk) => (this.main = kk, (0, Tk.d)(jk, kk, Rk))));
        for (const jk of ["createTexture", "createBuffer"]) Mk(kk, jk, ((kk, Rk, jk) => {
          var rk;
          const Yk = (0, Tk.d)(jk, kk, Rk),
            Qk = null === (rk = window.bloxdRenderDebug) || void 0 === rk ? void 0 : rk.stallLabel;
          return null !== Yk && "object" === typeof Yk && Qk && (this.labels.set(Yk, Qk), this.labelled++), Yk
        }));
        Rk("activeTexture", ((kk, Rk) => {
          let [jk] = Rk;
          this.unit = jk - wk.i.TEXTURE0
        })), Rk("bindTexture", ((kk, Rk) => {
          let [jk, rk] = Rk;
          this.frame.binds++, this.textures.set(65536 * this.unit + jk, rk)
        }));
        for (const jk of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Rk(jk, ((kk, Rk) => {
          this.frame.binds++;
          const rk = "bindBuffer" === jk ? Rk[1] : Rk[2];
          Rk[0] === wk.i.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = rk : this.elements.set(this.vao, rk) : this.buffers.set(Rk[0], rk)
        }));
        Rk("bindVertexArray", ((kk, Rk) => {
          let [jk] = Rk;
          this.frame.binds++, this.vao = null !== jk && void 0 !== jk ? jk : null
        })), Rk("bindSampler", (() => {
          this.frame.binds++
        })), Rk("useProgram", ((kk, Rk) => {
          let [jk] = Rk;
          this.frame.binds++, this.program = null !== jk && void 0 !== jk ? jk : null
        })), Rk("bindFramebuffer", ((kk, Rk) => {
          let [jk, rk] = Rk;
          if (this.frame.binds++, jk !== wk.i.FRAMEBUFFER && jk !== wk.i.DRAW_FRAMEBUFFER) return;
          const Yk = null !== rk && void 0 !== rk ? rk : null;
          var Qk;
          Yk !== this.drawTarget && (null === (Qk = this.onTargetSwitch) || void 0 === Qk || Qk.call(this, kk));
          this.drawTarget = Yk
        }));
        for (const jk of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Rk(jk, (() => {
          this.draw()
        }));
        for (const jk of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Rk(jk, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Rk("flush", (() => {
          this.frame.flushes++
        }));
        for (const jk of ["readPixels", "getBufferSubData"]) Rk(jk, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Rk), this.installUploads(kk), this.installLinks(kk, Rk), Mk(kk, "getExtension", ((kk, Rk, jk) => {
          const rk = (0, Tk.d)(jk, kk, Rk);
          return "WEBGL_multi_draw" === Rk[0] && null !== rk && "object" === typeof rk && this.wrapMultiDraw(kk, rk), rk
        }))
      }
      draw() {
        var kk, Rk;
        this.frame.draws++, this.pass.draws++;
        const jk = this.program;
        if (null === jk || this.drawn.has(jk)) return;
        this.drawn.add(jk), this.frame.newPipes++, this.pass.newPipes++;
        const rk = Vk(this.now()),
          Yk = this.programs.get(jk);
        null !== Yk && void 0 !== Yk && Yk.link && null === Yk.link[Wk] && (Yk.link[Wk] = rk), this.pipes.push([rk, null !== (kk = null === Yk || void 0 === Yk ? void 0 : Yk.name) && void 0 !== kk ? kk : "?", null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.id) && void 0 !== Rk ? Rk : 0])
      }
      wrapMultiDraw(kk, Rk) {
        var jk = this;
        const rk = Rk;
        if (!rk.bloxdStall) {
          rk.bloxdStall = !0;
          for (const Yk of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Qk = rk[Yk];
            "function" === typeof Qk && (rk[Yk] = function() {
              jk.counted(kk) && jk.draw();
              for (var rk = arguments.length, Yk = new Array(rk), wk = 0; wk < rk; wk++) Yk[wk] = arguments[wk];
              return (0, Tk.d)(Qk, Rk, Yk)
            })
          }
        }
      }
      installAllocations(kk) {
        kk("texStorage2D", ((kk, Rk) => {
          const [, jk, rk, Yk, Qk] = Rk;
          this.frame.allocBytes += Zk(rk, jk, Yk, Qk)
        })), kk("texStorage3D", ((kk, Rk) => {
          const [, jk, rk, Yk, Qk, wk] = Rk;
          this.frame.allocBytes += Zk(rk, jk, Yk, Qk, wk)
        })), kk("renderbufferStorage", ((kk, Rk) => {
          const [, jk, rk, Yk] = Rk;
          this.frame.allocBytes += rk * Yk * Hk(jk)
        })), kk("renderbufferStorageMultisample", ((kk, Rk) => {
          const [, jk, rk, Yk, Qk] = Rk;
          this.frame.allocBytes += Math.max(1, jk) * Yk * Qk * Hk(rk)
        }))
      }
      installUploads(kk) {
        const Rk = (Rk, jk) => {
          Mk(kk, Rk, ((kk, rk, Yk) => {
            if (!this.counted(kk)) return (0, Tk.d)(Yk, kk, rk);
            const Qk = this.now(),
              wk = (0, Tk.d)(Yk, kk, rk);
            return this.uploaded(Rk, rk, jk(rk), Qk, this.now() - Qk), wk
          }))
        };
        Rk("texImage2D", (kk => 6 === kk.length ? xk(kk[5], kk[3], kk[4]) : Jk(kk[8], kk[3], kk[4], 1, kk[6], kk[7]))), Rk("texSubImage2D", (kk => 7 === kk.length ? xk(kk[6], kk[4], kk[5]) : Jk(kk[8], kk[4], kk[5], 1, kk[6], kk[7]))), Rk("texImage3D", (kk => Jk(kk[9], kk[3], kk[4], kk[5], kk[7], kk[8]))), Rk("texSubImage3D", (kk => Jk(kk[10], kk[5], kk[6], kk[7], kk[8], kk[9]))), Rk("compressedTexImage2D", (kk => Nk(kk[6], kk[3], kk[4]))), Rk("compressedTexSubImage2D", (kk => Nk(kk[7], kk[4], kk[5]))), Rk("bufferData", (kk => "number" === typeof kk[1] ? vk(0, kk[1]) : vk(kk[1], 0, kk[3], kk[4]))), Rk("bufferSubData", (kk => vk(kk[2], 0, kk[3], kk[4])))
      }
      uploaded(kk, Rk, jk, rk, Yk) {
        if (this.frame.allocBytes += jk.alloc, 0 !== jk.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += jk.bytes, this.pass.upBytes += jk.bytes, jk.bytes >= 65536 || Yk >= 10) {
            const Qk = this.tagOf(kk, Rk[0]);
            this.ups.push([Vk(rk), Qk, jk.kind ? `${kk}:${jk.kind}` : kk, jk.w, jk.h, jk.bytes, Vk(Yk)])
          }
          var Qk;
          if (jk.bytes >= 1048576) null === (Qk = this.onBigUpload) || void 0 === Qk || Qk.call(this)
        }
      }
      tagOf(kk, Rk) {
        let jk;
        if (kk.startsWith("buffer")) jk = Rk !== wk.i.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Rk) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const kk = Rk > wk.i.TEXTURE_CUBE_MAP && Rk <= wk.i.TEXTURE_CUBE_MAP + 7 ? wk.i.TEXTURE_CUBE_MAP : Rk;
          jk = this.textures.get(65536 * this.unit + kk)
        }
        return jk && this.labels.get(jk) || "?"
      }
      installLinks(kk, Rk) {
        Rk("shaderSource", ((kk, Rk) => {
          let [jk, rk] = Rk;
          "string" === typeof rk && this.sources.set(jk, rk)
        })), Rk("attachShader", ((kk, Rk) => {
          var jk;
          let [rk, Yk] = Rk;
          const Qk = null !== (jk = this.attached.get(rk)) && void 0 !== jk ? jk : [];
          Qk.push(Yk), this.attached.set(rk, Qk)
        })), Rk("linkProgram", ((kk, Rk) => {
          var jk;
          let [rk] = Rk;
          const Yk = null !== (jk = this.programs.get(rk)) && void 0 !== jk ? jk : {
            id: this.nextProgram++,
            name: this.nameOf(rk),
            link: null
          };
          this.programs.set(rk, Yk), Yk.link && null === Yk.link[hk] && this.linksPending--, Yk.link = [Yk.id, Yk.name, Vk(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Yk.link)
        })), Mk(kk, "getProgramParameter", ((kk, Rk, jk) => {
          var rk;
          const Yk = Rk[1] === wk.i.LINK_STATUS && this.counted(kk) ? this.programs.get(Rk[0]) : void 0;
          if (null !== (null === Yk || void 0 === Yk || null === (rk = Yk.link) || void 0 === rk ? void 0 : rk[hk])) return (0, Tk.d)(jk, kk, Rk);
          const Qk = this.now(),
            ck = (0, Tk.d)(jk, kk, Rk),
            yk = this.now(),
            Uk = Yk.link;
          return Uk[hk] = Vk(yk), Uk[gk] = Vk(yk - Qk), Uk[ek] = null === Uk[Wk] ? 0 : 1, this.linksPending--, ck
        }))
      }
      nameOf(kk) {
        for (const Yk of null !== (Rk = this.attached.get(kk)) && void 0 !== Rk ? Rk : []) {
          var Rk, jk, rk;
          const kk = null === (jk = wk.D.exec(null !== (rk = this.sources.get(Yk)) && void 0 !== rk ? rk : "")) || void 0 === jk ? void 0 : jk[1];
          if (kk) return kk
        }
        return "?"
      }
    }

    function Mk(kk, Rk, jk) {
      (0, Tk.h)(kk, Rk, (kk => function() {
        for (var Rk = arguments.length, rk = new Array(Rk), Yk = 0; Yk < Rk; Yk++) rk[Yk] = arguments[Yk];
        return jk(this, rk, kk)
      }))
    }
    const kR = 37143;
    class RR {
      constructor(kk) {
        this.fenceSync = kk, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(kk, Rk, jk) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const rk = this.fenceSync(kk);
        return null === rk ? (this.skipped++, !1) : (this.pending.push({
          gl: kk,
          sync: rk,
          row: Rk,
          doneCol: jk
        }), !0)
      }
      poll(kk, Rk) {
        if (0 === this.pending.length) return;
        this.polls++;
        const jk = null === Rk || kk - Rk > 8;
        let rk = 0;
        for (const Yk of this.pending) {
          if (Yk.gl.isContextLost()) {
            rk++;
            continue
          }
          const Rk = Yk.gl.getSyncParameter(Yk.sync, 37140);
          if (37144 === Rk) break;
          37145 === Rk ? (Yk.row[Yk.doneCol] = Vk(kk), Yk.row[Yk.doneCol + 1] = jk ? 1 : 0, jk && this.lateDone++, Yk.gl.deleteSync(Yk.sync), rk++) : (Yk.row[Yk.doneCol + 1] = -1, rk++)
        }
        this.pending.splice(0, rk)
      }
      dropAll() {
        for (const kk of this.pending) kk.gl.isContextLost() || kk.gl.deleteSync(kk.sync);
        this.pending.length = 0
      }
    }

    function jR(kk) {
      return Rk => {
        Reflect.apply(kk, Rk, [])
      }
    }
    const rR = ["due", "ran", "n"];
    class YR {
      constructor(kk, Rk) {
        this.clock = kk, this.xI = Rk, this.rows = new fk(rR, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.vA = () => {
          const kk = this.clock.now();
          this.keep(this.due, kk);
          const Rk = this.lastRan;
          this.lastRan = kk, this.xI(kk, Rk), kk >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(kk) {
        this.stopAtMs = kk, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(kk) {
        this.stopAtMs = kk
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.vA, 4)
      }
      keep(kk, Rk) {
        const jk = Rk - kk <= 2;
        if (jk && null !== this.run) return this.run[1] = Vk(Rk), void this.run[2]++;
        const rk = [Vk(kk), Vk(Rk), 1];
        this.run = this.rows.push(rk) && jk ? rk : null
      }
    }
    var QR = jk(1739);
    const wR = 40,
      TR = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      cR = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class yR extends fk {
      constructor() {
        super(TR, 6e3), this.scriptCols = cR, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function UR(kk) {
      const Rk = String(null !== kk && void 0 !== kk ? kk : ""),
        jk = Rk.search(/[?#]/);
      return (jk < 0 ? Rk : Rk.slice(0, jk)).slice(0, 300)
    }

    function AR(kk) {
      const Rk = String(null !== kk && void 0 !== kk ? kk : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Rk) ? UR(Rk) : Rk).slice(0, 200)
    }

    function CR(kk) {
      return "number" === typeof kk ? Vk(kk) : null
    }

    function ER() {
      const kk = new yR;
      return kk.supported = null !== (0, QR.d)("long-animation-frame", (Rk => {
        kk.push(function(kk) {
          const Rk = Array.from(kk.scripts);
          return [CR(kk.startTime), CR(kk.duration), CR(kk.blockingDuration), CR(kk.renderStart), CR(kk.styleAndLayoutStart), Math.max(0, Rk.length - wR), Rk.slice(0, wR).map((kk => {
            var Rk, jk, rk, Yk;
            return [String(null !== (Rk = kk.name) && void 0 !== Rk ? Rk : "").slice(0, 80), AR(kk.invoker), String(null !== (jk = kk.invokerType) && void 0 !== jk ? jk : ""), UR(kk.sourceURL), String(null !== (rk = kk.sourceFunctionName) && void 0 !== rk ? rk : "").slice(0, 120), null !== (Yk = kk.sourceCharPosition) && void 0 !== Yk ? Yk : null, CR(kk.startTime), CR(kk.executionStart), CR(kk.duration), CR(kk.forcedStyleAndLayoutDuration), CR(kk.pauseDuration)]
          }))]
        }(Rk))
      })), kk
    }
    const GR = 12e4,
      LR = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      DR = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      bR = ik(LR, "sub"),
      BR = ik(LR, "done"),
      IR = ik(DR, "f"),
      dR = ik(DR, "done");
    class lR {
      constructor(kk, Rk, jk, rk, Yk) {
        this.gl = kk, this.clock = jk, this.options = Yk, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.vA = (kk, Rk) => {
          this.fences.poll(kk, Rk), null !== this.until && kk >= this.until && this.endCapture()
        }, this.targetSwitch = kk => {
          if (null === this.until || kk !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Rk = this.gl.pass;
          if (Rk.draws + Rk.clears + Rk.upBytes === 0 || kk.isContextLost()) return;
          const jk = [null, this.segsThisFrame.length, Vk(this.clock.now()), null, null, Rk.draws, Rk.newPipes, Rk.upBytes];
          this.fences.put(kk, jk, dR) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(jk), this.record.segs.push(jk))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new RR(Rk), this.heartbeat = new YR(jk, this.vA), kk.onTargetSwitch = this.targetSwitch, kk.onBigUpload = this.bigUpload;
        const Qk = this.fences;
        this.record = {
          version: 1,
          segFences: Yk.segFences,
          get labelled() {
            return kk.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new fk(LR, 12e3),
          segs: new fk(DR, 4e4),
          ups: kk.ups,
          pipes: kk.pipes,
          links: kk.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Qk.polls
            },
            get lateN() {
              return Qk.lateDone
            },
            get skipped() {
              return Qk.skipped
            }
          },
          loaf: rk
        }
      }
      joined() {
        const kk = this.clock.now();
        this.record.joined.push(Vk(kk)), this.setUntil(kk + GR), this.heartbeat.start(kk + GR)
      }
      view() {
        const kk = this.clock.now();
        this.record.view = Vk(kk), this.framesSinceView = 0, null !== this.until && (this.setUntil(kk + 25e3), this.heartbeat.stopAt(kk + 25e3))
      }
      frame(kk, Rk) {
        const jk = this.gl.takeFrame(),
          Yk = this.gl.main,
          Qk = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const wk = kk.headerWord(rk.K.FrameIndex);
        for (const rk of Qk) rk[IR] = wk;
        if (null === this.until) return void this.gl.resetPass();
        const Tk = kk.headerWord(rk.K.Pacing) & rk.eb.AheadMask,
          ck = [wk, Vk(Rk), null, null, null, jk.draws, jk.binds, jk.newPipes, jk.upCalls];
        ck.push(jk.upBytes, jk.allocBytes, jk.readbacks, this.gl.linksPending, Tk);
        if ((jk.draws + jk.clears + jk.upCalls + jk.binds > 0 || this.uploadOwed) && null !== Yk && !Yk.isContextLost()) {
          const kk = Vk(this.clock.now());
          this.fences.put(Yk, ck, BR) && (ck[bR] = kk, this.lastFenced = ck, jk.flushes > 0 && this.options.flush(Yk))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(ck)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(kk) {
        this.until = kk, this.record.until = Vk(kk)
      }
      watched() {
        if (null === this.watchedNow) {
          const kk = null !== this.framesSinceView && this.framesSinceView < 300,
            Rk = this.lastFenced,
            jk = null === Rk || void 0 === Rk ? void 0 : Rk[bR],
            rk = null !== Rk && null === Rk[BR] && "number" === typeof jk && this.clock.now() - jk >= 100;
          this.watchedNow = kk || rk
        }
        return this.watchedNow
      }
    }
    let SR = null;

    function qR() {
      if (null !== SR) return SR;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Qk.f)().stallLabels = "1";
      const kk = WebGL2RenderingContext.prototype,
        Rk = (jk = kk.fenceSync, kk => Reflect.apply(jk, kk, [kR, 0]));
      var jk;
      const rk = {
          flush: jR(kk.flush),
          segFences: "0" !== (0, Yk.o)("stallSegs")
        },
        wk = new Ok;
      wk.install(kk);
      const Tk = {
        now: () => performance.now(),
        setTimeout: (kk, Rk) => window.setTimeout(kk, Rk),
        clearTimeout: kk => {
          window.clearTimeout(kk)
        }
      };
      return SR = new lR(wk, Rk, Tk, ER(), rk), window.bloxdStall = SR.record, SR
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);