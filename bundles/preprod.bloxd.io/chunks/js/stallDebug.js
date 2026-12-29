export const id = 77;
export const ids = [77];
export const modules = {
  8329: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => wk,
      G: () => Qk,
      I: () => yk,
      K: () => Uk,
      O: () => pk,
      Q: () => ck,
      R: () => Tk,
      U: () => xk,
      X: () => Ak,
      b: () => Gk,
      e: () => Vk,
      g: () => Yk,
      j: () => Xk,
      m: () => Jk,
      n: () => ik,
      p: () => dk,
      q: () => uk,
      s: () => Sk,
      w: () => Kk,
      y: () => Pk
    });
    const Xk = {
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
      Sk = "_vs2fs_location0";

    function Tk(kk) {
      return kk.replace(`\nvec3 ${Sk} = vec3(0);\n`, `\nout vec3 ${Sk};\n`)
    }
    const wk = 0,
      ik = 4,
      Gk = 6,
      Vk = [0, 1, 2, 0, 2, 3],
      Yk = 2048,
      dk = 4,
      uk = 256,
      Kk = 64,
      Qk = 268435456,
      Jk = 65536,
      Pk = /^#version [^\n]*\/\/ program (\S+)$/m;

    function xk(kk) {
      return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
    }
    const ck = [],
      Ak = new WeakMap,
      yk = new WeakMap,
      Uk = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Rk = 1;
    const lk = new WeakMap;

    function pk(kk) {
      if (null === kk) return 0;
      let ek = lk.get(kk);
      return void 0 === ek && (ek = Rk++, lk.set(kk, ek)), ek
    }
  },
  8338: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk,
      k: () => wk,
      m: () => ik
    });
    var Xk = Ck(8340);
    const Sk = 20,
      Tk = 24,
      wk = Reflect.apply;

    function ik(kk, ek, Ck) {
      if (!kk) return;
      const Sk = kk[ek];
      if ("function" === typeof Sk) {
        const Tk = Ck(Sk);
        kk[ek] = Tk, (0, Xk.h)(Tk, Sk)
      }
    }
  },
  56167: (kk, ek, Ck) => {
    Ck.d(ek, {
      startStallDebug: () => Re
    });
    var Xk = Ck(8612),
      Sk = Ck(2417),
      Tk = Ck(7671),
      wk = Ck(8329),
      ik = Ck(8338);
    const Gk = 5121,
      Vk = 5120,
      Yk = 5125,
      dk = 5124,
      uk = 5126,
      Kk = 32819,
      Qk = 32820,
      Jk = 33635,
      Pk = 33640,
      xk = 35899,
      ck = 35902,
      Ak = 34042,
      yk = 36269,
      Uk = 33319,
      Rk = 33320,
      lk = 6410,
      pk = 6407,
      nk = 36248,
      fk = 6408,
      Zk = 36249,
      ak = new Map([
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

    function qk(kk, ek) {
      switch (ek) {
        case Kk:
        case Qk:
        case Jk:
          return 2;
        case Pk:
        case xk:
        case ck:
        case Ak:
          return 4;
        case yk:
          return 8
      }
      return (ek === Gk || ek === Vk ? 1 : ek === uk || ek === Yk || ek === dk ? 4 : 2) * function(kk) {
        switch (kk) {
          case Uk:
          case Rk:
          case lk:
            return 2;
          case pk:
          case nk:
            return 3;
          case fk:
          case Zk:
            return 4;
          default:
            return 1
        }
      }(kk)
    }

    function bk(kk) {
      var ek;
      return null !== (ek = ak.get(kk)) && void 0 !== ek ? ek : 4
    }

    function rk(kk, ek, Ck, Xk) {
      let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Tk = 0;
      for (let wk = 0; wk < Math.max(1, ek); wk++) Tk += Math.max(1, Ck >> wk) * Math.max(1, Xk >> wk) * Sk;
      return Tk * bk(kk)
    }

    function Mk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (kk instanceof ArrayBuffer) return kk.byteLength;
      if (!ArrayBuffer.isView(kk)) return 0;
      const Xk = "BYTES_PER_ELEMENT" in kk ? kk.BYTES_PER_ELEMENT : 1,
        Sk = kk.byteLength / Xk,
        Tk = Ck > 0 ? Ck : Sk - ek;
      return Math.max(0, Tk) * Xk
    }

    function jk(kk) {
      return "number" === typeof kk ? kk : 0
    }

    function Lk(kk, ek, Ck, Xk, Sk) {
      var Tk, wk, ik;
      const Gk = function(kk) {
          var ek, Ck, Xk, Sk, Tk, wk, ik, Gk;
          if ("object" !== typeof kk || null === kk || ArrayBuffer.isView(kk)) return null;
          const Vk = null !== (ek = null === (Ck = kk.constructor) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : "image",
            Yk = kk,
            dk = null !== (Xk = null !== (Sk = null !== (Tk = Yk.naturalWidth) && void 0 !== Tk ? Tk : Yk.videoWidth) && void 0 !== Sk ? Sk : Yk.displayWidth) && void 0 !== Xk ? Xk : Yk.width,
            uk = null !== (wk = null !== (ik = null !== (Gk = Yk.naturalHeight) && void 0 !== Gk ? Gk : Yk.videoHeight) && void 0 !== ik ? ik : Yk.displayHeight) && void 0 !== wk ? wk : Yk.height;
          return "number" !== typeof dk || "number" !== typeof uk ? null : {
            kind: Vk,
            width: dk,
            height: uk
          }
        }(kk),
        Vk = "number" === typeof Xk ? Xk : null !== (Tk = null === Gk || void 0 === Gk ? void 0 : Gk.width) && void 0 !== Tk ? Tk : 0,
        Yk = "number" === typeof Sk ? Sk : null !== (wk = null === Gk || void 0 === Gk ? void 0 : Gk.height) && void 0 !== wk ? wk : 0;
      return {
        bytes: Vk * Yk * qk(jk(ek), jk(Ck)),
        alloc: 0,
        w: Vk,
        h: Yk,
        kind: null !== (ik = null === Gk || void 0 === Gk ? void 0 : Gk.kind) && void 0 !== ik ? ik : "image"
      }
    }

    function zk(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = jk(ek),
        ik = jk(Ck),
        Gk = wk * ik * Math.max(1, jk(Xk)) * qk(jk(Sk), jk(Tk));
      return null === kk || void 0 === kk ? {
        bytes: 0,
        alloc: Gk,
        w: wk,
        h: ik,
        kind: ""
      } : "number" === typeof kk ? {
        bytes: Gk,
        alloc: 0,
        w: wk,
        h: ik,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(kk) ? {
        bytes: Gk,
        alloc: 0,
        w: wk,
        h: ik,
        kind: ""
      } : Lk(kk, Sk, Tk, wk, ik)
    }

    function hk(kk, ek, Ck) {
      return {
        bytes: "number" === typeof kk ? kk : Mk(kk),
        alloc: 0,
        w: jk(ek),
        h: jk(Ck),
        kind: "compressed"
      }
    }

    function Dk(kk, ek, Ck, Xk) {
      return {
        bytes: Mk(kk, jk(Ck), jk(Xk)),
        alloc: ek,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Ek {
      constructor(kk, ek) {
        this.cols = kk, this.max = ek, this.rows = [], this.dropped = 0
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

    function sk(kk, ek) {
      return kk.indexOf(ek)
    }

    function Ik(kk) {
      return Math.round(10 * kk) / 10
    }
    const tk = 5e3,
      Wk = ["at", "tag", "fn", "w", "h", "bytes", "callMs"],
      Hk = ["at", "key", "pipe"],
      vk = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      mk = sk(vk, "read"),
      Ok = sk(vk, "statusMs"),
      gk = sk(vk, "drawnBefore"),
      Nk = sk(vk, "firstDrawAt");
    class Bk {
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
        }, this.ups = new Ek(Wk, tk), this.pipes = new Ek(Hk, tk), this.links = new Ek(vk, tk), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const ek = (ek, Ck) => {
          Fk(kk, ek, ((kk, ek, Xk) => (this.counted(kk) && Ck(kk, ek), (0, ik.k)(Xk, kk, ek))))
        };
        Fk(kk, "fenceSync", ((kk, ek, Ck) => (this.main = kk, (0, ik.k)(Ck, kk, ek))));
        for (const Ck of ["createTexture", "createBuffer"]) Fk(kk, Ck, ((kk, ek, Ck) => {
          var Xk;
          const Sk = (0, ik.k)(Ck, kk, ek),
            Tk = null === (Xk = window.bloxdRenderDebug) || void 0 === Xk ? void 0 : Xk.stallLabel;
          return null !== Sk && "object" === typeof Sk && Tk && (this.labels.set(Sk, Tk), this.labelled++), Sk
        }));
        ek("activeTexture", ((kk, ek) => {
          let [Ck] = ek;
          this.unit = Ck - wk.j.TEXTURE0
        })), ek("bindTexture", ((kk, ek) => {
          let [Ck, Xk] = ek;
          this.frame.binds++, this.textures.set(65536 * this.unit + Ck, Xk)
        }));
        for (const Ck of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) ek(Ck, ((kk, ek) => {
          this.frame.binds++;
          const Xk = "bindBuffer" === Ck ? ek[1] : ek[2];
          ek[0] === wk.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Xk : this.elements.set(this.vao, Xk) : this.buffers.set(ek[0], Xk)
        }));
        ek("bindVertexArray", ((kk, ek) => {
          let [Ck] = ek;
          this.frame.binds++, this.vao = null !== Ck && void 0 !== Ck ? Ck : null
        })), ek("bindSampler", (() => {
          this.frame.binds++
        })), ek("useProgram", ((kk, ek) => {
          let [Ck] = ek;
          this.frame.binds++, this.program = null !== Ck && void 0 !== Ck ? Ck : null
        })), ek("bindFramebuffer", ((kk, ek) => {
          let [Ck, Xk] = ek;
          if (this.frame.binds++, Ck !== wk.j.FRAMEBUFFER && Ck !== wk.j.DRAW_FRAMEBUFFER) return;
          const Sk = null !== Xk && void 0 !== Xk ? Xk : null;
          var Tk;
          Sk !== this.drawTarget && (null === (Tk = this.onTargetSwitch) || void 0 === Tk || Tk.call(this, kk));
          this.drawTarget = Sk
        }));
        for (const Ck of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) ek(Ck, (() => {
          this.draw()
        }));
        for (const Ck of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) ek(Ck, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        ek("flush", (() => {
          this.frame.flushes++
        }));
        for (const Ck of ["readPixels", "getBufferSubData"]) ek(Ck, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(ek), this.installUploads(kk), this.installLinks(kk, ek), Fk(kk, "getExtension", ((kk, ek, Ck) => {
          const Xk = (0, ik.k)(Ck, kk, ek);
          return "WEBGL_multi_draw" === ek[0] && null !== Xk && "object" === typeof Xk && this.wrapMultiDraw(kk, Xk), Xk
        }))
      }
      draw() {
        var kk, ek;
        this.frame.draws++, this.pass.draws++;
        const Ck = this.program;
        if (null === Ck || this.drawn.has(Ck)) return;
        this.drawn.add(Ck), this.frame.newPipes++, this.pass.newPipes++;
        const Xk = Ik(this.now()),
          Sk = this.programs.get(Ck);
        null !== Sk && void 0 !== Sk && Sk.link && null === Sk.link[Nk] && (Sk.link[Nk] = Xk), this.pipes.push([Xk, null !== (kk = null === Sk || void 0 === Sk ? void 0 : Sk.name) && void 0 !== kk ? kk : "?", null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.id) && void 0 !== ek ? ek : 0])
      }
      wrapMultiDraw(kk, ek) {
        var Ck = this;
        const Xk = ek;
        if (!Xk.bloxdStall) {
          Xk.bloxdStall = !0;
          for (const Sk of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Tk = Xk[Sk];
            "function" === typeof Tk && (Xk[Sk] = function() {
              Ck.counted(kk) && Ck.draw();
              for (var Xk = arguments.length, Sk = new Array(Xk), wk = 0; wk < Xk; wk++) Sk[wk] = arguments[wk];
              return (0, ik.k)(Tk, ek, Sk)
            })
          }
        }
      }
      installAllocations(kk) {
        kk("texStorage2D", ((kk, ek) => {
          const [, Ck, Xk, Sk, Tk] = ek;
          this.frame.allocBytes += rk(Xk, Ck, Sk, Tk)
        })), kk("texStorage3D", ((kk, ek) => {
          const [, Ck, Xk, Sk, Tk, wk] = ek;
          this.frame.allocBytes += rk(Xk, Ck, Sk, Tk, wk)
        })), kk("renderbufferStorage", ((kk, ek) => {
          const [, Ck, Xk, Sk] = ek;
          this.frame.allocBytes += Xk * Sk * bk(Ck)
        })), kk("renderbufferStorageMultisample", ((kk, ek) => {
          const [, Ck, Xk, Sk, Tk] = ek;
          this.frame.allocBytes += Math.max(1, Ck) * Sk * Tk * bk(Xk)
        }))
      }
      installUploads(kk) {
        const ek = (ek, Ck) => {
          Fk(kk, ek, ((kk, Xk, Sk) => {
            if (!this.counted(kk)) return (0, ik.k)(Sk, kk, Xk);
            const Tk = this.now(),
              wk = (0, ik.k)(Sk, kk, Xk);
            return this.uploaded(ek, Xk, Ck(Xk), Tk, this.now() - Tk), wk
          }))
        };
        ek("texImage2D", (kk => 6 === kk.length ? Lk(kk[5], kk[3], kk[4]) : zk(kk[8], kk[3], kk[4], 1, kk[6], kk[7]))), ek("texSubImage2D", (kk => 7 === kk.length ? Lk(kk[6], kk[4], kk[5]) : zk(kk[8], kk[4], kk[5], 1, kk[6], kk[7]))), ek("texImage3D", (kk => zk(kk[9], kk[3], kk[4], kk[5], kk[7], kk[8]))), ek("texSubImage3D", (kk => zk(kk[10], kk[5], kk[6], kk[7], kk[8], kk[9]))), ek("compressedTexImage2D", (kk => hk(kk[6], kk[3], kk[4]))), ek("compressedTexSubImage2D", (kk => hk(kk[7], kk[4], kk[5]))), ek("bufferData", (kk => "number" === typeof kk[1] ? Dk(0, kk[1]) : Dk(kk[1], 0, kk[3], kk[4]))), ek("bufferSubData", (kk => Dk(kk[2], 0, kk[3], kk[4])))
      }
      uploaded(kk, ek, Ck, Xk, Sk) {
        if (this.frame.allocBytes += Ck.alloc, 0 !== Ck.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Ck.bytes, this.pass.upBytes += Ck.bytes, Ck.bytes >= 65536 || Sk >= 10) {
            const Tk = this.tagOf(kk, ek[0]);
            this.ups.push([Ik(Xk), Tk, Ck.kind ? `${kk}:${Ck.kind}` : kk, Ck.w, Ck.h, Ck.bytes, Ik(Sk)])
          }
          var Tk;
          if (Ck.bytes >= 1048576) null === (Tk = this.onBigUpload) || void 0 === Tk || Tk.call(this)
        }
      }
      tagOf(kk, ek) {
        let Ck;
        if (kk.startsWith("buffer")) Ck = ek !== wk.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ek) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const kk = ek > wk.j.TEXTURE_CUBE_MAP && ek <= wk.j.TEXTURE_CUBE_MAP + 7 ? wk.j.TEXTURE_CUBE_MAP : ek;
          Ck = this.textures.get(65536 * this.unit + kk)
        }
        return Ck && this.labels.get(Ck) || "?"
      }
      installLinks(kk, ek) {
        ek("shaderSource", ((kk, ek) => {
          let [Ck, Xk] = ek;
          "string" === typeof Xk && this.sources.set(Ck, Xk)
        })), ek("attachShader", ((kk, ek) => {
          var Ck;
          let [Xk, Sk] = ek;
          const Tk = null !== (Ck = this.attached.get(Xk)) && void 0 !== Ck ? Ck : [];
          Tk.push(Sk), this.attached.set(Xk, Tk)
        })), ek("linkProgram", ((kk, ek) => {
          var Ck;
          let [Xk] = ek;
          const Sk = null !== (Ck = this.programs.get(Xk)) && void 0 !== Ck ? Ck : {
            id: this.nextProgram++,
            name: this.nameOf(Xk),
            link: null
          };
          this.programs.set(Xk, Sk), Sk.link && null === Sk.link[mk] && this.linksPending--, Sk.link = [Sk.id, Sk.name, Ik(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Sk.link)
        })), Fk(kk, "getProgramParameter", ((kk, ek, Ck) => {
          var Xk;
          const Sk = ek[1] === wk.j.LINK_STATUS && this.counted(kk) ? this.programs.get(ek[0]) : void 0;
          if (null !== (null === Sk || void 0 === Sk || null === (Xk = Sk.link) || void 0 === Xk ? void 0 : Xk[mk])) return (0, ik.k)(Ck, kk, ek);
          const Tk = this.now(),
            Gk = (0, ik.k)(Ck, kk, ek),
            Vk = this.now(),
            Yk = Sk.link;
          return Yk[mk] = Ik(Vk), Yk[Ok] = Ik(Vk - Tk), Yk[gk] = null === Yk[Nk] ? 0 : 1, this.linksPending--, Gk
        }))
      }
      nameOf(kk) {
        for (const Sk of null !== (ek = this.attached.get(kk)) && void 0 !== ek ? ek : []) {
          var ek, Ck, Xk;
          const kk = null === (Ck = wk.y.exec(null !== (Xk = this.sources.get(Sk)) && void 0 !== Xk ? Xk : "")) || void 0 === Ck ? void 0 : Ck[1];
          if (kk) return kk
        }
        return "?"
      }
    }

    function Fk(kk, ek, Ck) {
      (0, ik.m)(kk, ek, (kk => function() {
        for (var ek = arguments.length, Xk = new Array(ek), Sk = 0; Sk < ek; Sk++) Xk[Sk] = arguments[Sk];
        return Ck(this, Xk, kk)
      }))
    }
    const ke = 37143;
    class ee {
      constructor(kk) {
        this.fenceSync = kk, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(kk, ek, Ck) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Xk = this.fenceSync(kk);
        return null === Xk ? (this.skipped++, !1) : (this.pending.push({
          gl: kk,
          sync: Xk,
          row: ek,
          doneCol: Ck
        }), !0)
      }
      poll(kk, ek) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Ck = null === ek || kk - ek > 8;
        let Xk = 0;
        for (const Sk of this.pending) {
          if (Sk.gl.isContextLost()) {
            Xk++;
            continue
          }
          const ek = Sk.gl.getSyncParameter(Sk.sync, 37140);
          if (37144 === ek) break;
          37145 === ek ? (Sk.row[Sk.doneCol] = Ik(kk), Sk.row[Sk.doneCol + 1] = Ck ? 1 : 0, Ck && this.lateDone++, Sk.gl.deleteSync(Sk.sync), Xk++) : (Sk.row[Sk.doneCol + 1] = -1, Xk++)
        }
        this.pending.splice(0, Xk)
      }
      dropAll() {
        for (const kk of this.pending) kk.gl.isContextLost() || kk.gl.deleteSync(kk.sync);
        this.pending.length = 0
      }
    }

    function Ce(kk) {
      return ek => {
        Reflect.apply(kk, ek, [])
      }
    }
    const Xe = ["due", "ran", "n"];
    class Se {
      constructor(kk, ek) {
        this.clock = kk, this.Iy = ek, this.rows = new Ek(Xe, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.pd = () => {
          const kk = this.clock.now();
          this.keep(this.due, kk);
          const ek = this.lastRan;
          this.lastRan = kk, this.Iy(kk, ek), kk >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.pd, 4)
      }
      keep(kk, ek) {
        const Ck = ek - kk <= 2;
        if (Ck && null !== this.run) return this.run[1] = Ik(ek), void this.run[2]++;
        const Xk = [Ik(kk), Ik(ek), 1];
        this.run = this.rows.push(Xk) && Ck ? Xk : null
      }
    }
    var oe = Ck(1727);
    const Te = 40,
      we = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      ie = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Ge extends Ek {
      constructor() {
        super(we, 6e3), this.scriptCols = ie, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Ve(kk) {
      const ek = String(null !== kk && void 0 !== kk ? kk : ""),
        Ck = ek.search(/[?#]/);
      return (Ck < 0 ? ek : ek.slice(0, Ck)).slice(0, 300)
    }

    function Ye(kk) {
      const ek = String(null !== kk && void 0 !== kk ? kk : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(ek) ? Ve(ek) : ek).slice(0, 200)
    }

    function de(kk) {
      return "number" === typeof kk ? Ik(kk) : null
    }

    function ue() {
      const kk = new Ge;
      return kk.supported = null !== (0, oe.d)("long-animation-frame", (ek => {
        kk.push(function(kk) {
          const ek = Array.from(kk.scripts);
          return [de(kk.startTime), de(kk.duration), de(kk.blockingDuration), de(kk.renderStart), de(kk.styleAndLayoutStart), Math.max(0, ek.length - Te), ek.slice(0, Te).map((kk => {
            var ek, Ck, Xk, Sk;
            return [String(null !== (ek = kk.name) && void 0 !== ek ? ek : "").slice(0, 80), Ye(kk.invoker), String(null !== (Ck = kk.invokerType) && void 0 !== Ck ? Ck : ""), Ve(kk.sourceURL), String(null !== (Xk = kk.sourceFunctionName) && void 0 !== Xk ? Xk : "").slice(0, 120), null !== (Sk = kk.sourceCharPosition) && void 0 !== Sk ? Sk : null, de(kk.startTime), de(kk.executionStart), de(kk.duration), de(kk.forcedStyleAndLayoutDuration), de(kk.pauseDuration)]
          }))]
        }(ek))
      })), kk
    }
    const Ke = 12e4,
      Qe = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Je = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Pe = sk(Qe, "sub"),
      xe = sk(Qe, "done"),
      ce = sk(Je, "f"),
      Ae = sk(Je, "done");
    class ye {
      constructor(kk, ek, Ck, Xk, Sk) {
        this.gl = kk, this.clock = Ck, this.options = Sk, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.pd = (kk, ek) => {
          this.fences.poll(kk, ek), null !== this.until && kk >= this.until && this.endCapture()
        }, this.targetSwitch = kk => {
          if (null === this.until || kk !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const ek = this.gl.pass;
          if (ek.draws + ek.clears + ek.upBytes === 0 || kk.isContextLost()) return;
          const Ck = [null, this.segsThisFrame.length, Ik(this.clock.now()), null, null, ek.draws, ek.newPipes, ek.upBytes];
          this.fences.put(kk, Ck, Ae) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Ck), this.record.segs.push(Ck))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new ee(ek), this.heartbeat = new Se(Ck, this.pd), kk.onTargetSwitch = this.targetSwitch, kk.onBigUpload = this.bigUpload;
        const Tk = this.fences;
        this.record = {
          version: 1,
          segFences: Sk.segFences,
          get labelled() {
            return kk.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Ek(Qe, 12e3),
          segs: new Ek(Je, 4e4),
          ups: kk.ups,
          pipes: kk.pipes,
          links: kk.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Tk.polls
            },
            get lateN() {
              return Tk.lateDone
            },
            get skipped() {
              return Tk.skipped
            }
          },
          loaf: Xk
        }
      }
      joined() {
        const kk = this.clock.now();
        this.record.joined.push(Ik(kk)), this.setUntil(kk + Ke), this.heartbeat.start(kk + Ke)
      }
      view() {
        const kk = this.clock.now();
        this.record.view = Ik(kk), this.framesSinceView = 0, null !== this.until && (this.setUntil(kk + 25e3), this.heartbeat.stopAt(kk + 25e3))
      }
      frame(kk, ek) {
        const Ck = this.gl.takeFrame(),
          Sk = this.gl.main,
          Tk = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const wk = kk.headerWord(Xk.ob.FrameIndex);
        for (const Xk of Tk) Xk[ce] = wk;
        if (null === this.until) return void this.gl.resetPass();
        const ik = kk.headerWord(Xk.ob.Pacing) & Xk.Pb.AheadMask,
          Gk = [wk, Ik(ek), null, null, null, Ck.draws, Ck.binds, Ck.newPipes, Ck.upCalls];
        Gk.push(Ck.upBytes, Ck.allocBytes, Ck.readbacks, this.gl.linksPending, ik);
        if ((Ck.draws + Ck.clears + Ck.upCalls + Ck.binds > 0 || this.uploadOwed) && null !== Sk && !Sk.isContextLost()) {
          const kk = Ik(this.clock.now());
          this.fences.put(Sk, Gk, xe) && (Gk[Pe] = kk, this.lastFenced = Gk, Ck.flushes > 0 && this.options.flush(Sk))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(Gk)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(kk) {
        this.until = kk, this.record.until = Ik(kk)
      }
      watched() {
        if (null === this.watchedNow) {
          const kk = null !== this.framesSinceView && this.framesSinceView < 300,
            ek = this.lastFenced,
            Ck = null === ek || void 0 === ek ? void 0 : ek[Pe],
            Xk = null !== ek && null === ek[xe] && "number" === typeof Ck && this.clock.now() - Ck >= 100;
          this.watchedNow = kk || Xk
        }
        return this.watchedNow
      }
    }
    let Ue = null;

    function Re() {
      if (null !== Ue) return Ue;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Tk.g)().stallLabels = "1";
      const kk = WebGL2RenderingContext.prototype,
        ek = (Ck = kk.fenceSync, kk => Reflect.apply(Ck, kk, [ke, 0]));
      var Ck;
      const Xk = {
          flush: Ce(kk.flush),
          segFences: "0" !== (0, Sk.m)("stallSegs")
        },
        wk = new Bk;
      wk.install(kk);
      const ik = {
        now: () => performance.now(),
        setTimeout: (kk, ek) => window.setTimeout(kk, ek),
        clearTimeout: kk => {
          window.clearTimeout(kk)
        }
      };
      return Ue = new ye(wk, ek, ik, ue(), Xk), window.bloxdStall = Ue.record, Ue
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);