export const id = 72;
export const ids = [72];
export const modules = {
  6354: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => is,
      H: () => bs,
      J: () => Bs,
      K: () => Zs,
      N: () => Us,
      P: () => Es,
      Q: () => ts,
      T: () => Ys,
      V: () => Ds,
      X: () => Gs,
      b: () => vs,
      e: () => Fs,
      h: () => zs,
      j: () => Ps,
      n: () => Os,
      p: () => gs,
      s: () => Xs,
      u: () => ds,
      w: () => as,
      z: () => os
    });
    const Ps = {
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
      as = "_vs2fs_location0";

    function Ys(ss) {
      return ss.replace(`\nvec3 ${as} = vec3(0);\n`, `\nout vec3 ${as};\n`)
    }
    const bs = 0,
      gs = 4,
      vs = 6,
      Fs = [0, 1, 2, 0, 2, 3],
      zs = 2048,
      Xs = 4,
      ds = 256,
      os = 64,
      Bs = 268435456,
      Os = 65536,
      is = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Ds(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const ts = [],
      Gs = new WeakMap,
      Zs = new WeakMap,
      Us = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Qs = 1;
    const Ws = new WeakMap;

    function Es(ss) {
      if (null === ss) return 0;
      let Ms = Ws.get(ss);
      return void 0 === Ms && (Ms = Qs++, Ws.set(ss, Ms)), Ms
    }
  },
  6361: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      g: () => Ys,
      j: () => bs,
      l: () => gs
    });
    var Ps = qs(6364);
    const as = 20,
      Ys = 24,
      bs = Reflect.apply;

    function gs(ss, Ms, qs) {
      if (!ss) return;
      const as = ss[Ms];
      if ("function" === typeof as) {
        const Ys = qs(as);
        ss[Ms] = Ys, (0, Ps.t)(Ys, as)
      }
    }
  },
  57477: (ss, Ms, qs) => {
    qs.d(Ms, {
      startStallDebug: () => WM
    });
    var Ps = qs(6512),
      as = qs(4321),
      Ys = qs(5861),
      bs = qs(6354),
      gs = qs(6361);
    const vs = 5121,
      Fs = 5120,
      zs = 5125,
      Xs = 5124,
      ds = 5126,
      os = 32819,
      Bs = 32820,
      Os = 33635,
      is = 33640,
      Ds = 35899,
      ts = 35902,
      Gs = 34042,
      Zs = 36269,
      Us = 33319,
      Qs = 33320,
      Ws = 6410,
      Es = 6407,
      cs = 36248,
      Ss = 6408,
      ps = 36249,
      Hs = new Map([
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

    function Ks(ss, Ms) {
      switch (Ms) {
        case os:
        case Bs:
        case Os:
          return 2;
        case is:
        case Ds:
        case ts:
        case Gs:
          return 4;
        case Zs:
          return 8
      }
      return (Ms === vs || Ms === Fs ? 1 : Ms === ds || Ms === zs || Ms === Xs ? 4 : 2) * function(ss) {
        switch (ss) {
          case Us:
          case Qs:
          case Ws:
            return 2;
          case Es:
          case cs:
            return 3;
          case Ss:
          case ps:
            return 4;
          default:
            return 1
        }
      }(ss)
    }

    function ns(ss) {
      var Ms;
      return null !== (Ms = Hs.get(ss)) && void 0 !== Ms ? Ms : 4
    }

    function Is(ss, Ms, qs, Ps) {
      let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Ys = 0;
      for (let bs = 0; bs < Math.max(1, Ms); bs++) Ys += Math.max(1, qs >> bs) * Math.max(1, Ps >> bs) * as;
      return Ys * ns(ss)
    }

    function ks(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return ss.byteLength;
      if (!ArrayBuffer.isView(ss)) return 0;
      const Ps = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        as = ss.byteLength / Ps,
        Ys = qs > 0 ? qs : as - Ms;
      return Math.max(0, Ys) * Ps
    }

    function xs(ss) {
      return "number" === typeof ss ? ss : 0
    }

    function Ls(ss, Ms, qs, Ps, as) {
      var Ys, bs, gs;
      const vs = function(ss) {
          var Ms, qs, Ps, as, Ys, bs, gs, vs;
          if ("object" !== typeof ss || null === ss || ArrayBuffer.isView(ss)) return null;
          const Fs = null !== (Ms = null === (qs = ss.constructor) || void 0 === qs ? void 0 : qs.name) && void 0 !== Ms ? Ms : "image",
            zs = ss,
            Xs = null !== (Ps = null !== (as = null !== (Ys = zs.naturalWidth) && void 0 !== Ys ? Ys : zs.videoWidth) && void 0 !== as ? as : zs.displayWidth) && void 0 !== Ps ? Ps : zs.width,
            ds = null !== (bs = null !== (gs = null !== (vs = zs.naturalHeight) && void 0 !== vs ? vs : zs.videoHeight) && void 0 !== gs ? gs : zs.displayHeight) && void 0 !== bs ? bs : zs.height;
          return "number" !== typeof Xs || "number" !== typeof ds ? null : {
            kind: Fs,
            width: Xs,
            height: ds
          }
        }(ss),
        Fs = "number" === typeof Ps ? Ps : null !== (Ys = null === vs || void 0 === vs ? void 0 : vs.width) && void 0 !== Ys ? Ys : 0,
        zs = "number" === typeof as ? as : null !== (bs = null === vs || void 0 === vs ? void 0 : vs.height) && void 0 !== bs ? bs : 0;
      return {
        bytes: Fs * zs * Ks(xs(Ms), xs(qs)),
        alloc: 0,
        w: Fs,
        h: zs,
        kind: null !== (gs = null === vs || void 0 === vs ? void 0 : vs.kind) && void 0 !== gs ? gs : "image"
      }
    }

    function Ts(ss, Ms, qs, Ps, as, Ys) {
      const bs = xs(Ms),
        gs = xs(qs),
        vs = bs * gs * Math.max(1, xs(Ps)) * Ks(xs(as), xs(Ys));
      return null === ss || void 0 === ss ? {
        bytes: 0,
        alloc: vs,
        w: bs,
        h: gs,
        kind: ""
      } : "number" === typeof ss ? {
        bytes: vs,
        alloc: 0,
        w: bs,
        h: gs,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ss) ? {
        bytes: vs,
        alloc: 0,
        w: bs,
        h: gs,
        kind: ""
      } : Ls(ss, as, Ys, bs, gs)
    }

    function ls(ss, Ms, qs) {
      return {
        bytes: "number" === typeof ss ? ss : ks(ss),
        alloc: 0,
        w: xs(Ms),
        h: xs(qs),
        kind: "compressed"
      }
    }

    function As(ss, Ms, qs, Ps) {
      return {
        bytes: ks(ss, xs(qs), xs(Ps)),
        alloc: Ms,
        w: null,
        h: null,
        kind: ""
      }
    }
    class fs {
      constructor(ss, Ms) {
        this.cols = ss, this.max = Ms, this.rows = [], this.dropped = 0
      }
      push(ss) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(ss), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Rs(ss, Ms) {
      return ss.indexOf(Ms)
    }

    function ys(ss) {
      return Math.round(10 * ss) / 10
    }
    const Cs = 5e3,
      es = ["at", "tag", "jz", "w", "h", "bytes", "callMs"],
      hs = ["at", "key", "pipe"],
      Ns = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      us = Rs(Ns, "read"),
      Vs = Rs(Ns, "statusMs"),
      ws = Rs(Ns, "drawnBefore"),
      rs = Rs(Ns, "firstDrawAt");
    class ms {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = ss, this.frame = {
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
        }, this.ups = new fs(es, Cs), this.pipes = new fs(hs, Cs), this.links = new fs(Ns, Cs), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(ss) {
        return null === this.main || ss === this.main
      }
      takeFrame() {
        const ss = this.frame;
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
        }, ss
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
      install(ss) {
        const Ms = (Ms, qs) => {
          sM(ss, Ms, ((ss, Ms, Ps) => (this.counted(ss) && qs(ss, Ms), (0, gs.j)(Ps, ss, Ms))))
        };
        sM(ss, "fenceSync", ((ss, Ms, qs) => (this.main = ss, (0, gs.j)(qs, ss, Ms))));
        for (const qs of ["createTexture", "createBuffer"]) sM(ss, qs, ((ss, Ms, qs) => {
          var Ps;
          const as = (0, gs.j)(qs, ss, Ms),
            Ys = null === (Ps = window.bloxdRenderDebug) || void 0 === Ps ? void 0 : Ps.stallLabel;
          return null !== as && "object" === typeof as && Ys && (this.labels.set(as, Ys), this.labelled++), as
        }));
        Ms("activeTexture", ((ss, Ms) => {
          let [qs] = Ms;
          this.unit = qs - bs.j.TEXTURE0
        })), Ms("bindTexture", ((ss, Ms) => {
          let [qs, Ps] = Ms;
          this.frame.binds++, this.textures.set(65536 * this.unit + qs, Ps)
        }));
        for (const qs of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Ms(qs, ((ss, Ms) => {
          this.frame.binds++;
          const Ps = "bindBuffer" === qs ? Ms[1] : Ms[2];
          Ms[0] === bs.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Ps : this.elements.set(this.vao, Ps) : this.buffers.set(Ms[0], Ps)
        }));
        Ms("bindVertexArray", ((ss, Ms) => {
          let [qs] = Ms;
          this.frame.binds++, this.vao = null !== qs && void 0 !== qs ? qs : null
        })), Ms("bindSampler", (() => {
          this.frame.binds++
        })), Ms("useProgram", ((ss, Ms) => {
          let [qs] = Ms;
          this.frame.binds++, this.program = null !== qs && void 0 !== qs ? qs : null
        })), Ms("bindFramebuffer", ((ss, Ms) => {
          let [qs, Ps] = Ms;
          if (this.frame.binds++, qs !== bs.j.FRAMEBUFFER && qs !== bs.j.DRAW_FRAMEBUFFER) return;
          const as = null !== Ps && void 0 !== Ps ? Ps : null;
          var Ys;
          as !== this.drawTarget && (null === (Ys = this.onTargetSwitch) || void 0 === Ys || Ys.call(this, ss));
          this.drawTarget = as
        }));
        for (const qs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Ms(qs, (() => {
          this.draw()
        }));
        for (const qs of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Ms(qs, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Ms("flush", (() => {
          this.frame.flushes++
        }));
        for (const qs of ["readPixels", "getBufferSubData"]) Ms(qs, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Ms), this.installUploads(ss), this.installLinks(ss, Ms), sM(ss, "getExtension", ((ss, Ms, qs) => {
          const Ps = (0, gs.j)(qs, ss, Ms);
          return "WEBGL_multi_draw" === Ms[0] && null !== Ps && "object" === typeof Ps && this.wrapMultiDraw(ss, Ps), Ps
        }))
      }
      draw() {
        var ss, Ms;
        this.frame.draws++, this.pass.draws++;
        const qs = this.program;
        if (null === qs || this.drawn.has(qs)) return;
        this.drawn.add(qs), this.frame.newPipes++, this.pass.newPipes++;
        const Ps = ys(this.now()),
          as = this.programs.get(qs);
        null !== as && void 0 !== as && as.link && null === as.link[rs] && (as.link[rs] = Ps), this.pipes.push([Ps, null !== (ss = null === as || void 0 === as ? void 0 : as.name) && void 0 !== ss ? ss : "?", null !== (Ms = null === as || void 0 === as ? void 0 : as.id) && void 0 !== Ms ? Ms : 0])
      }
      wrapMultiDraw(ss, Ms) {
        var qs = this;
        const Ps = Ms;
        if (!Ps.bloxdStall) {
          Ps.bloxdStall = !0;
          for (const as of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Ys = Ps[as];
            "function" === typeof Ys && (Ps[as] = function() {
              qs.counted(ss) && qs.draw();
              for (var Ps = arguments.length, as = new Array(Ps), bs = 0; bs < Ps; bs++) as[bs] = arguments[bs];
              return (0, gs.j)(Ys, Ms, as)
            })
          }
        }
      }
      installAllocations(ss) {
        ss("texStorage2D", ((ss, Ms) => {
          const [, qs, Ps, as, Ys] = Ms;
          this.frame.allocBytes += Is(Ps, qs, as, Ys)
        })), ss("texStorage3D", ((ss, Ms) => {
          const [, qs, Ps, as, Ys, bs] = Ms;
          this.frame.allocBytes += Is(Ps, qs, as, Ys, bs)
        })), ss("renderbufferStorage", ((ss, Ms) => {
          const [, qs, Ps, as] = Ms;
          this.frame.allocBytes += Ps * as * ns(qs)
        })), ss("renderbufferStorageMultisample", ((ss, Ms) => {
          const [, qs, Ps, as, Ys] = Ms;
          this.frame.allocBytes += Math.max(1, qs) * as * Ys * ns(Ps)
        }))
      }
      installUploads(ss) {
        const Ms = (Ms, qs) => {
          sM(ss, Ms, ((ss, Ps, as) => {
            if (!this.counted(ss)) return (0, gs.j)(as, ss, Ps);
            const Ys = this.now(),
              bs = (0, gs.j)(as, ss, Ps);
            return this.uploaded(Ms, Ps, qs(Ps), Ys, this.now() - Ys), bs
          }))
        };
        Ms("texImage2D", (ss => 6 === ss.length ? Ls(ss[5], ss[3], ss[4]) : Ts(ss[8], ss[3], ss[4], 1, ss[6], ss[7]))), Ms("texSubImage2D", (ss => 7 === ss.length ? Ls(ss[6], ss[4], ss[5]) : Ts(ss[8], ss[4], ss[5], 1, ss[6], ss[7]))), Ms("texImage3D", (ss => Ts(ss[9], ss[3], ss[4], ss[5], ss[7], ss[8]))), Ms("texSubImage3D", (ss => Ts(ss[10], ss[5], ss[6], ss[7], ss[8], ss[9]))), Ms("compressedTexImage2D", (ss => ls(ss[6], ss[3], ss[4]))), Ms("compressedTexSubImage2D", (ss => ls(ss[7], ss[4], ss[5]))), Ms("bufferData", (ss => "number" === typeof ss[1] ? As(0, ss[1]) : As(ss[1], 0, ss[3], ss[4]))), Ms("bufferSubData", (ss => As(ss[2], 0, ss[3], ss[4])))
      }
      uploaded(ss, Ms, qs, Ps, as) {
        if (this.frame.allocBytes += qs.alloc, 0 !== qs.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += qs.bytes, this.pass.upBytes += qs.bytes, qs.bytes >= 65536 || as >= 10) {
            const Ys = this.tagOf(ss, Ms[0]);
            this.ups.push([ys(Ps), Ys, qs.kind ? `${ss}:${qs.kind}` : ss, qs.w, qs.h, qs.bytes, ys(as)])
          }
          var Ys;
          if (qs.bytes >= 1048576) null === (Ys = this.onBigUpload) || void 0 === Ys || Ys.call(this)
        }
      }
      tagOf(ss, Ms) {
        let qs;
        if (ss.startsWith("buffer")) qs = Ms !== bs.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Ms) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ss = Ms > bs.j.TEXTURE_CUBE_MAP && Ms <= bs.j.TEXTURE_CUBE_MAP + 7 ? bs.j.TEXTURE_CUBE_MAP : Ms;
          qs = this.textures.get(65536 * this.unit + ss)
        }
        return qs && this.labels.get(qs) || "?"
      }
      installLinks(ss, Ms) {
        Ms("shaderSource", ((ss, Ms) => {
          let [qs, Ps] = Ms;
          "string" === typeof Ps && this.sources.set(qs, Ps)
        })), Ms("attachShader", ((ss, Ms) => {
          var qs;
          let [Ps, as] = Ms;
          const Ys = null !== (qs = this.attached.get(Ps)) && void 0 !== qs ? qs : [];
          Ys.push(as), this.attached.set(Ps, Ys)
        })), Ms("linkProgram", ((ss, Ms) => {
          var qs;
          let [Ps] = Ms;
          const as = null !== (qs = this.programs.get(Ps)) && void 0 !== qs ? qs : {
            id: this.nextProgram++,
            name: this.nameOf(Ps),
            link: null
          };
          this.programs.set(Ps, as), as.link && null === as.link[us] && this.linksPending--, as.link = [as.id, as.name, ys(this.now()), null, null, 0, null], this.linksPending++, this.links.push(as.link)
        })), sM(ss, "getProgramParameter", ((ss, Ms, qs) => {
          var Ps;
          const as = Ms[1] === bs.j.LINK_STATUS && this.counted(ss) ? this.programs.get(Ms[0]) : void 0;
          if (null !== (null === as || void 0 === as || null === (Ps = as.link) || void 0 === Ps ? void 0 : Ps[us])) return (0, gs.j)(qs, ss, Ms);
          const Ys = this.now(),
            vs = (0, gs.j)(qs, ss, Ms),
            Fs = this.now(),
            zs = as.link;
          return zs[us] = ys(Fs), zs[Vs] = ys(Fs - Ys), zs[ws] = null === zs[rs] ? 0 : 1, this.linksPending--, vs
        }))
      }
      nameOf(ss) {
        for (const as of null !== (Ms = this.attached.get(ss)) && void 0 !== Ms ? Ms : []) {
          var Ms, qs, Ps;
          const ss = null === (qs = bs.D.exec(null !== (Ps = this.sources.get(as)) && void 0 !== Ps ? Ps : "")) || void 0 === qs ? void 0 : qs[1];
          if (ss) return ss
        }
        return "?"
      }
    }

    function sM(ss, Ms, qs) {
      (0, gs.l)(ss, Ms, (ss => function() {
        for (var Ms = arguments.length, Ps = new Array(Ms), as = 0; as < Ms; as++) Ps[as] = arguments[as];
        return qs(this, Ps, ss)
      }))
    }
    const MM = 37143;
    class qM {
      constructor(ss) {
        this.fenceSync = ss, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ss, Ms, qs) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Ps = this.fenceSync(ss);
        return null === Ps ? (this.skipped++, !1) : (this.pending.push({
          gl: ss,
          sync: Ps,
          row: Ms,
          doneCol: qs
        }), !0)
      }
      poll(ss, Ms) {
        if (0 === this.pending.length) return;
        this.polls++;
        const qs = null === Ms || ss - Ms > 8;
        let Ps = 0;
        for (const as of this.pending) {
          if (as.gl.isContextLost()) {
            Ps++;
            continue
          }
          const Ms = as.gl.getSyncParameter(as.sync, 37140);
          if (37144 === Ms) break;
          37145 === Ms ? (as.row[as.doneCol] = ys(ss), as.row[as.doneCol + 1] = qs ? 1 : 0, qs && this.lateDone++, as.gl.deleteSync(as.sync), Ps++) : (as.row[as.doneCol + 1] = -1, Ps++)
        }
        this.pending.splice(0, Ps)
      }
      dropAll() {
        for (const ss of this.pending) ss.gl.isContextLost() || ss.gl.deleteSync(ss.sync);
        this.pending.length = 0
      }
    }

    function PM(ss) {
      return Ms => {
        Reflect.apply(ss, Ms, [])
      }
    }
    const aM = ["due", "ran", "n"];
    class YM {
      constructor(ss, Ms) {
        this.clock = ss, this.nG = Ms, this.rows = new fs(aM, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.iX = () => {
          const ss = this.clock.now();
          this.keep(this.due, ss);
          const Ms = this.lastRan;
          this.lastRan = ss, this.nG(ss, Ms), ss >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(ss) {
        this.stopAtMs = ss, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(ss) {
        this.stopAtMs = ss
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.iX, 4)
      }
      keep(ss, Ms) {
        const qs = Ms - ss <= 2;
        if (qs && null !== this.run) return this.run[1] = ys(Ms), void this.run[2]++;
        const Ps = [ys(ss), ys(Ms), 1];
        this.run = this.rows.push(Ps) && qs ? Ps : null
      }
    }
    var bM = qs(1632);
    const gM = 40,
      vM = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      FM = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class zM extends fs {
      constructor() {
        super(vM, 6e3), this.scriptCols = FM, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function XM(ss) {
      const Ms = String(null !== ss && void 0 !== ss ? ss : ""),
        qs = Ms.search(/[?#]/);
      return (qs < 0 ? Ms : Ms.slice(0, qs)).slice(0, 300)
    }

    function dM(ss) {
      const Ms = String(null !== ss && void 0 !== ss ? ss : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Ms) ? XM(Ms) : Ms).slice(0, 200)
    }

    function oM(ss) {
      return "number" === typeof ss ? ys(ss) : null
    }

    function BM() {
      const ss = new zM;
      return ss.supported = null !== (0, bM.e)("long-animation-frame", (Ms => {
        ss.push(function(ss) {
          const Ms = Array.from(ss.scripts);
          return [oM(ss.startTime), oM(ss.duration), oM(ss.blockingDuration), oM(ss.renderStart), oM(ss.styleAndLayoutStart), Math.max(0, Ms.length - gM), Ms.slice(0, gM).map((ss => {
            var Ms, qs, Ps, as;
            return [String(null !== (Ms = ss.name) && void 0 !== Ms ? Ms : "").slice(0, 80), dM(ss.invoker), String(null !== (qs = ss.invokerType) && void 0 !== qs ? qs : ""), XM(ss.sourceURL), String(null !== (Ps = ss.sourceFunctionName) && void 0 !== Ps ? Ps : "").slice(0, 120), null !== (as = ss.sourceCharPosition) && void 0 !== as ? as : null, oM(ss.startTime), oM(ss.executionStart), oM(ss.duration), oM(ss.forcedStyleAndLayoutDuration), oM(ss.pauseDuration)]
          }))]
        }(Ms))
      })), ss
    }
    const OM = 12e4,
      JM = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      iM = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      DM = Rs(JM, "sub"),
      tM = Rs(JM, "done"),
      GM = Rs(iM, "f"),
      ZM = Rs(iM, "done");
    class UM {
      constructor(ss, Ms, qs, Ps, as) {
        this.gl = ss, this.clock = qs, this.options = as, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.iX = (ss, Ms) => {
          this.fences.poll(ss, Ms), null !== this.until && ss >= this.until && this.endCapture()
        }, this.targetSwitch = ss => {
          if (null === this.until || ss !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Ms = this.gl.pass;
          if (Ms.draws + Ms.clears + Ms.upBytes === 0 || ss.isContextLost()) return;
          const qs = [null, this.segsThisFrame.length, ys(this.clock.now()), null, null, Ms.draws, Ms.newPipes, Ms.upBytes];
          this.fences.put(ss, qs, ZM) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(qs), this.record.segs.push(qs))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new qM(Ms), this.heartbeat = new YM(qs, this.iX), ss.onTargetSwitch = this.targetSwitch, ss.onBigUpload = this.bigUpload;
        const Ys = this.fences;
        this.record = {
          version: 1,
          segFences: as.segFences,
          get labelled() {
            return ss.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new fs(JM, 12e3),
          segs: new fs(iM, 4e4),
          ups: ss.ups,
          pipes: ss.pipes,
          links: ss.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Ys.polls
            },
            get lateN() {
              return Ys.lateDone
            },
            get skipped() {
              return Ys.skipped
            }
          },
          loaf: Ps
        }
      }
      joined() {
        const ss = this.clock.now();
        this.record.joined.push(ys(ss)), this.setUntil(ss + OM), this.heartbeat.start(ss + OM)
      }
      view() {
        const ss = this.clock.now();
        this.record.view = ys(ss), this.framesSinceView = 0, null !== this.until && (this.setUntil(ss + 25e3), this.heartbeat.stopAt(ss + 25e3))
      }
      frame(ss, Ms) {
        const qs = this.gl.takeFrame(),
          as = this.gl.main,
          Ys = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const bs = ss.headerWord(Ps.E.FrameIndex);
        for (const Ps of Ys) Ps[GM] = bs;
        if (null === this.until) return void this.gl.resetPass();
        const gs = ss.headerWord(Ps.E.Pacing) & Ps.db.AheadMask,
          vs = [bs, ys(Ms), null, null, null, qs.draws, qs.binds, qs.newPipes, qs.upCalls];
        vs.push(qs.upBytes, qs.allocBytes, qs.readbacks, this.gl.linksPending, gs);
        if ((qs.draws + qs.clears + qs.upCalls + qs.binds > 0 || this.uploadOwed) && null !== as && !as.isContextLost()) {
          const ss = ys(this.clock.now());
          this.fences.put(as, vs, tM) && (vs[DM] = ss, this.lastFenced = vs, qs.flushes > 0 && this.options.flush(as))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(vs)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ss) {
        this.until = ss, this.record.until = ys(ss)
      }
      watched() {
        if (null === this.watchedNow) {
          const ss = null !== this.framesSinceView && this.framesSinceView < 300,
            Ms = this.lastFenced,
            qs = null === Ms || void 0 === Ms ? void 0 : Ms[DM],
            Ps = null !== Ms && null === Ms[tM] && "number" === typeof qs && this.clock.now() - qs >= 100;
          this.watchedNow = ss || Ps
        }
        return this.watchedNow
      }
    }
    let QM = null;

    function WM() {
      if (null !== QM) return QM;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Ys.d)().stallLabels = "1";
      const ss = WebGL2RenderingContext.prototype,
        Ms = (qs = ss.fenceSync, ss => Reflect.apply(qs, ss, [MM, 0]));
      var qs;
      const Ps = {
          flush: PM(ss.flush),
          segFences: "0" !== (0, as.n)("stallSegs")
        },
        bs = new ms;
      bs.install(ss);
      const gs = {
        now: () => performance.now(),
        setTimeout: (ss, Ms) => window.setTimeout(ss, Ms),
        clearTimeout: ss => {
          window.clearTimeout(ss)
        }
      };
      return QM = new UM(bs, Ms, gs, BM(), Ps), window.bloxdStall = QM.record, QM
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);