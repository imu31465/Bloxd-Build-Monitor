export const id = 72;
export const ids = [72];
export const modules = {
  6443: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Ys,
      B: () => Ls,
      F: () => us,
      H: () => gs,
      J: () => Ss,
      L: () => Os,
      N: () => Gs,
      R: () => is,
      V: () => ps,
      e: () => rs,
      f: () => Es,
      i: () => qs,
      l: () => fs,
      n: () => Vs,
      o: () => Xs,
      r: () => Ns,
      t: () => Ks,
      v: () => Bs,
      y: () => ws,
      z: () => Fs
    });
    const fs = {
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
      Bs = "_vs2fs_location0";

    function Gs(ss) {
      return ss.replace(`\nvec3 ${Bs} = vec3(0);\n`, `\nout vec3 ${Bs};\n`)
    }
    const Ys = 0,
      Xs = 4,
      rs = 6,
      Es = [0, 1, 2, 0, 2, 3],
      qs = 2048,
      Ns = 4,
      Ks = 256,
      ws = 64,
      Ls = 268435456,
      Vs = 65536,
      Fs = /^#version [^\n]*\/\/ program (\S+)$/m;

    function is(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const Os = [],
      ps = new WeakMap,
      us = new WeakMap,
      gs = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let es = 1;
    const Rs = new WeakMap;

    function Ss(ss) {
      if (null === ss) return 0;
      let ds = Rs.get(ss);
      return void 0 === ds && (ds = es++, Rs.set(ss, ds)), ds
    }
  },
  6451: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      f: () => Gs,
      h: () => Ys,
      k: () => Xs
    });
    var fs = xs(6460);
    const Bs = 20,
      Gs = 24,
      Ys = Reflect.apply;

    function Xs(ss, ds, xs) {
      if (!ss) return;
      const Bs = ss[ds];
      if ("function" === typeof Bs) {
        const Gs = xs(Bs);
        ss[ds] = Gs, (0, fs.t)(Gs, Bs)
      }
    }
  },
  57488: (ss, ds, xs) => {
    xs.d(ds, {
      startStallDebug: () => ej
    });
    var fs = xs(6612),
      Bs = xs(4348),
      Gs = xs(5916),
      Ys = xs(6443),
      Xs = xs(6451);
    const rs = 5121,
      Es = 5120,
      qs = 5125,
      Ns = 5124,
      Ks = 5126,
      ws = 32819,
      Ls = 32820,
      Vs = 33635,
      Fs = 33640,
      is = 35899,
      Os = 35902,
      ps = 34042,
      us = 36269,
      gs = 33319,
      es = 33320,
      Rs = 6410,
      Ss = 6407,
      bs = 36248,
      Ws = 6408,
      cs = 36249,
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

    function vs(ss, ds) {
      switch (ds) {
        case ws:
        case Ls:
        case Vs:
          return 2;
        case Fs:
        case is:
        case Os:
        case ps:
          return 4;
        case us:
          return 8
      }
      return (ds === rs || ds === Es ? 1 : ds === Ks || ds === qs || ds === Ns ? 4 : 2) * function(ss) {
        switch (ss) {
          case gs:
          case es:
          case Rs:
            return 2;
          case Ss:
          case bs:
            return 3;
          case Ws:
          case cs:
            return 4;
          default:
            return 1
        }
      }(ss)
    }

    function Us(ss) {
      var ds;
      return null !== (ds = Hs.get(ss)) && void 0 !== ds ? ds : 4
    }

    function Ts(ss, ds, xs, fs) {
      let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Gs = 0;
      for (let Ys = 0; Ys < Math.max(1, ds); Ys++) Gs += Math.max(1, xs >> Ys) * Math.max(1, fs >> Ys) * Bs;
      return Gs * Us(ss)
    }

    function ys(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return ss.byteLength;
      if (!ArrayBuffer.isView(ss)) return 0;
      const fs = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        Bs = ss.byteLength / fs,
        Gs = xs > 0 ? xs : Bs - ds;
      return Math.max(0, Gs) * fs
    }

    function Zs(ss) {
      return "number" === typeof ss ? ss : 0
    }

    function Cs(ss, ds, xs, fs, Bs) {
      var Gs, Ys, Xs;
      const rs = function(ss) {
          var ds, xs, fs, Bs, Gs, Ys, Xs, rs;
          if ("object" !== typeof ss || null === ss || ArrayBuffer.isView(ss)) return null;
          const Es = null !== (ds = null === (xs = ss.constructor) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : "image",
            qs = ss,
            Ns = null !== (fs = null !== (Bs = null !== (Gs = qs.naturalWidth) && void 0 !== Gs ? Gs : qs.videoWidth) && void 0 !== Bs ? Bs : qs.displayWidth) && void 0 !== fs ? fs : qs.width,
            Ks = null !== (Ys = null !== (Xs = null !== (rs = qs.naturalHeight) && void 0 !== rs ? rs : qs.videoHeight) && void 0 !== Xs ? Xs : qs.displayHeight) && void 0 !== Ys ? Ys : qs.height;
          return "number" !== typeof Ns || "number" !== typeof Ks ? null : {
            kind: Es,
            width: Ns,
            height: Ks
          }
        }(ss),
        Es = "number" === typeof fs ? fs : null !== (Gs = null === rs || void 0 === rs ? void 0 : rs.width) && void 0 !== Gs ? Gs : 0,
        qs = "number" === typeof Bs ? Bs : null !== (Ys = null === rs || void 0 === rs ? void 0 : rs.height) && void 0 !== Ys ? Ys : 0;
      return {
        bytes: Es * qs * vs(Zs(ds), Zs(xs)),
        alloc: 0,
        w: Es,
        h: qs,
        kind: null !== (Xs = null === rs || void 0 === rs ? void 0 : rs.kind) && void 0 !== Xs ? Xs : "image"
      }
    }

    function As(ss, ds, xs, fs, Bs, Gs) {
      const Ys = Zs(ds),
        Xs = Zs(xs),
        rs = Ys * Xs * Math.max(1, Zs(fs)) * vs(Zs(Bs), Zs(Gs));
      return null === ss || void 0 === ss ? {
        bytes: 0,
        alloc: rs,
        w: Ys,
        h: Xs,
        kind: ""
      } : "number" === typeof ss ? {
        bytes: rs,
        alloc: 0,
        w: Ys,
        h: Xs,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ss) ? {
        bytes: rs,
        alloc: 0,
        w: Ys,
        h: Xs,
        kind: ""
      } : Cs(ss, Bs, Gs, Ys, Xs)
    }

    function zs(ss, ds, xs) {
      return {
        bytes: "number" === typeof ss ? ss : ys(ss),
        alloc: 0,
        w: Zs(ds),
        h: Zs(xs),
        kind: "compressed"
      }
    }

    function as(ss, ds, xs, fs) {
      return {
        bytes: ys(ss, Zs(xs), Zs(fs)),
        alloc: ds,
        w: null,
        h: null,
        kind: ""
      }
    }
    class ls {
      constructor(ss, ds) {
        this.cols = ss, this.max = ds, this.rows = [], this.dropped = 0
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

    function os(ss, ds) {
      return ss.indexOf(ds)
    }

    function ms(ss) {
      return Math.round(10 * ss) / 10
    }
    const Is = 5e3,
      Qs = ["at", "tag", "FE", "w", "h", "bytes", "callMs"],
      ks = ["at", "key", "pipe"],
      Ps = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      ns = os(Ps, "read"),
      Ms = os(Ps, "statusMs"),
      ts = os(Ps, "drawnBefore"),
      hs = os(Ps, "firstDrawAt");
    class Ds {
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
        }, this.ups = new ls(Qs, Is), this.pipes = new ls(ks, Is), this.links = new ls(Ps, Is), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const ds = (ds, xs) => {
          sj(ss, ds, ((ss, ds, fs) => (this.counted(ss) && xs(ss, ds), (0, Xs.h)(fs, ss, ds))))
        };
        sj(ss, "fenceSync", ((ss, ds, xs) => (this.main = ss, (0, Xs.h)(xs, ss, ds))));
        for (const xs of ["createTexture", "createBuffer"]) sj(ss, xs, ((ss, ds, xs) => {
          var fs;
          const Bs = (0, Xs.h)(xs, ss, ds),
            Gs = null === (fs = window.bloxdRenderDebug) || void 0 === fs ? void 0 : fs.stallLabel;
          return null !== Bs && "object" === typeof Bs && Gs && (this.labels.set(Bs, Gs), this.labelled++), Bs
        }));
        ds("activeTexture", ((ss, ds) => {
          let [xs] = ds;
          this.unit = xs - Ys.l.TEXTURE0
        })), ds("bindTexture", ((ss, ds) => {
          let [xs, fs] = ds;
          this.frame.binds++, this.textures.set(65536 * this.unit + xs, fs)
        }));
        for (const xs of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) ds(xs, ((ss, ds) => {
          this.frame.binds++;
          const fs = "bindBuffer" === xs ? ds[1] : ds[2];
          ds[0] === Ys.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = fs : this.elements.set(this.vao, fs) : this.buffers.set(ds[0], fs)
        }));
        ds("bindVertexArray", ((ss, ds) => {
          let [xs] = ds;
          this.frame.binds++, this.vao = null !== xs && void 0 !== xs ? xs : null
        })), ds("bindSampler", (() => {
          this.frame.binds++
        })), ds("useProgram", ((ss, ds) => {
          let [xs] = ds;
          this.frame.binds++, this.program = null !== xs && void 0 !== xs ? xs : null
        })), ds("bindFramebuffer", ((ss, ds) => {
          let [xs, fs] = ds;
          if (this.frame.binds++, xs !== Ys.l.FRAMEBUFFER && xs !== Ys.l.DRAW_FRAMEBUFFER) return;
          const Bs = null !== fs && void 0 !== fs ? fs : null;
          var Gs;
          Bs !== this.drawTarget && (null === (Gs = this.onTargetSwitch) || void 0 === Gs || Gs.call(this, ss));
          this.drawTarget = Bs
        }));
        for (const xs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) ds(xs, (() => {
          this.draw()
        }));
        for (const xs of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) ds(xs, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        ds("flush", (() => {
          this.frame.flushes++
        }));
        for (const xs of ["readPixels", "getBufferSubData"]) ds(xs, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(ds), this.installUploads(ss), this.installLinks(ss, ds), sj(ss, "getExtension", ((ss, ds, xs) => {
          const fs = (0, Xs.h)(xs, ss, ds);
          return "WEBGL_multi_draw" === ds[0] && null !== fs && "object" === typeof fs && this.wrapMultiDraw(ss, fs), fs
        }))
      }
      draw() {
        var ss, ds;
        this.frame.draws++, this.pass.draws++;
        const xs = this.program;
        if (null === xs || this.drawn.has(xs)) return;
        this.drawn.add(xs), this.frame.newPipes++, this.pass.newPipes++;
        const fs = ms(this.now()),
          Bs = this.programs.get(xs);
        null !== Bs && void 0 !== Bs && Bs.link && null === Bs.link[hs] && (Bs.link[hs] = fs), this.pipes.push([fs, null !== (ss = null === Bs || void 0 === Bs ? void 0 : Bs.name) && void 0 !== ss ? ss : "?", null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.id) && void 0 !== ds ? ds : 0])
      }
      wrapMultiDraw(ss, ds) {
        var xs = this;
        const fs = ds;
        if (!fs.bloxdStall) {
          fs.bloxdStall = !0;
          for (const Bs of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Gs = fs[Bs];
            "function" === typeof Gs && (fs[Bs] = function() {
              xs.counted(ss) && xs.draw();
              for (var fs = arguments.length, Bs = new Array(fs), Ys = 0; Ys < fs; Ys++) Bs[Ys] = arguments[Ys];
              return (0, Xs.h)(Gs, ds, Bs)
            })
          }
        }
      }
      installAllocations(ss) {
        ss("texStorage2D", ((ss, ds) => {
          const [, xs, fs, Bs, Gs] = ds;
          this.frame.allocBytes += Ts(fs, xs, Bs, Gs)
        })), ss("texStorage3D", ((ss, ds) => {
          const [, xs, fs, Bs, Gs, Ys] = ds;
          this.frame.allocBytes += Ts(fs, xs, Bs, Gs, Ys)
        })), ss("renderbufferStorage", ((ss, ds) => {
          const [, xs, fs, Bs] = ds;
          this.frame.allocBytes += fs * Bs * Us(xs)
        })), ss("renderbufferStorageMultisample", ((ss, ds) => {
          const [, xs, fs, Bs, Gs] = ds;
          this.frame.allocBytes += Math.max(1, xs) * Bs * Gs * Us(fs)
        }))
      }
      installUploads(ss) {
        const ds = (ds, xs) => {
          sj(ss, ds, ((ss, fs, Bs) => {
            if (!this.counted(ss)) return (0, Xs.h)(Bs, ss, fs);
            const Gs = this.now(),
              Ys = (0, Xs.h)(Bs, ss, fs);
            return this.uploaded(ds, fs, xs(fs), Gs, this.now() - Gs), Ys
          }))
        };
        ds("texImage2D", (ss => 6 === ss.length ? Cs(ss[5], ss[3], ss[4]) : As(ss[8], ss[3], ss[4], 1, ss[6], ss[7]))), ds("texSubImage2D", (ss => 7 === ss.length ? Cs(ss[6], ss[4], ss[5]) : As(ss[8], ss[4], ss[5], 1, ss[6], ss[7]))), ds("texImage3D", (ss => As(ss[9], ss[3], ss[4], ss[5], ss[7], ss[8]))), ds("texSubImage3D", (ss => As(ss[10], ss[5], ss[6], ss[7], ss[8], ss[9]))), ds("compressedTexImage2D", (ss => zs(ss[6], ss[3], ss[4]))), ds("compressedTexSubImage2D", (ss => zs(ss[7], ss[4], ss[5]))), ds("bufferData", (ss => "number" === typeof ss[1] ? as(0, ss[1]) : as(ss[1], 0, ss[3], ss[4]))), ds("bufferSubData", (ss => as(ss[2], 0, ss[3], ss[4])))
      }
      uploaded(ss, ds, xs, fs, Bs) {
        if (this.frame.allocBytes += xs.alloc, 0 !== xs.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += xs.bytes, this.pass.upBytes += xs.bytes, xs.bytes >= 65536 || Bs >= 10) {
            const Gs = this.tagOf(ss, ds[0]);
            this.ups.push([ms(fs), Gs, xs.kind ? `${ss}:${xs.kind}` : ss, xs.w, xs.h, xs.bytes, ms(Bs)])
          }
          var Gs;
          if (xs.bytes >= 1048576) null === (Gs = this.onBigUpload) || void 0 === Gs || Gs.call(this)
        }
      }
      tagOf(ss, ds) {
        let xs;
        if (ss.startsWith("buffer")) xs = ds !== Ys.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ds) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ss = ds > Ys.l.TEXTURE_CUBE_MAP && ds <= Ys.l.TEXTURE_CUBE_MAP + 7 ? Ys.l.TEXTURE_CUBE_MAP : ds;
          xs = this.textures.get(65536 * this.unit + ss)
        }
        return xs && this.labels.get(xs) || "?"
      }
      installLinks(ss, ds) {
        ds("shaderSource", ((ss, ds) => {
          let [xs, fs] = ds;
          "string" === typeof fs && this.sources.set(xs, fs)
        })), ds("attachShader", ((ss, ds) => {
          var xs;
          let [fs, Bs] = ds;
          const Gs = null !== (xs = this.attached.get(fs)) && void 0 !== xs ? xs : [];
          Gs.push(Bs), this.attached.set(fs, Gs)
        })), ds("linkProgram", ((ss, ds) => {
          var xs;
          let [fs] = ds;
          const Bs = null !== (xs = this.programs.get(fs)) && void 0 !== xs ? xs : {
            id: this.nextProgram++,
            name: this.nameOf(fs),
            link: null
          };
          this.programs.set(fs, Bs), Bs.link && null === Bs.link[ns] && this.linksPending--, Bs.link = [Bs.id, Bs.name, ms(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Bs.link)
        })), sj(ss, "getProgramParameter", ((ss, ds, xs) => {
          var fs;
          const Bs = ds[1] === Ys.l.LINK_STATUS && this.counted(ss) ? this.programs.get(ds[0]) : void 0;
          if (null !== (null === Bs || void 0 === Bs || null === (fs = Bs.link) || void 0 === fs ? void 0 : fs[ns])) return (0, Xs.h)(xs, ss, ds);
          const Gs = this.now(),
            rs = (0, Xs.h)(xs, ss, ds),
            Es = this.now(),
            qs = Bs.link;
          return qs[ns] = ms(Es), qs[Ms] = ms(Es - Gs), qs[ts] = null === qs[hs] ? 0 : 1, this.linksPending--, rs
        }))
      }
      nameOf(ss) {
        for (const Bs of null !== (ds = this.attached.get(ss)) && void 0 !== ds ? ds : []) {
          var ds, xs, fs;
          const ss = null === (xs = Ys.z.exec(null !== (fs = this.sources.get(Bs)) && void 0 !== fs ? fs : "")) || void 0 === xs ? void 0 : xs[1];
          if (ss) return ss
        }
        return "?"
      }
    }

    function sj(ss, ds, xs) {
      (0, Xs.k)(ss, ds, (ss => function() {
        for (var ds = arguments.length, fs = new Array(ds), Bs = 0; Bs < ds; Bs++) fs[Bs] = arguments[Bs];
        return xs(this, fs, ss)
      }))
    }
    const jj = 37143;
    class dj {
      constructor(ss) {
        this.fenceSync = ss, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ss, ds, xs) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const fs = this.fenceSync(ss);
        return null === fs ? (this.skipped++, !1) : (this.pending.push({
          gl: ss,
          sync: fs,
          row: ds,
          doneCol: xs
        }), !0)
      }
      poll(ss, ds) {
        if (0 === this.pending.length) return;
        this.polls++;
        const xs = null === ds || ss - ds > 8;
        let fs = 0;
        for (const Bs of this.pending) {
          if (Bs.gl.isContextLost()) {
            fs++;
            continue
          }
          const ds = Bs.gl.getSyncParameter(Bs.sync, 37140);
          if (37144 === ds) break;
          37145 === ds ? (Bs.row[Bs.doneCol] = ms(ss), Bs.row[Bs.doneCol + 1] = xs ? 1 : 0, xs && this.lateDone++, Bs.gl.deleteSync(Bs.sync), fs++) : (Bs.row[Bs.doneCol + 1] = -1, fs++)
        }
        this.pending.splice(0, fs)
      }
      dropAll() {
        for (const ss of this.pending) ss.gl.isContextLost() || ss.gl.deleteSync(ss.sync);
        this.pending.length = 0
      }
    }

    function xj(ss) {
      return ds => {
        Reflect.apply(ss, ds, [])
      }
    }
    const fj = ["due", "ran", "n"];
    class Jj {
      constructor(ss, ds) {
        this.clock = ss, this.jR = ds, this.rows = new ls(fj, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.zE = () => {
          const ss = this.clock.now();
          this.keep(this.due, ss);
          const ds = this.lastRan;
          this.lastRan = ss, this.jR(ss, ds), ss >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.zE, 4)
      }
      keep(ss, ds) {
        const xs = ds - ss <= 2;
        if (xs && null !== this.run) return this.run[1] = ms(ds), void this.run[2]++;
        const fs = [ms(ss), ms(ds), 1];
        this.run = this.rows.push(fs) && xs ? fs : null
      }
    }
    var Bj = xs(1591);
    const Gj = 40,
      Yj = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Xj = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class rj extends ls {
      constructor() {
        super(Yj, 6e3), this.scriptCols = Xj, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Ej(ss) {
      const ds = String(null !== ss && void 0 !== ss ? ss : ""),
        xs = ds.search(/[?#]/);
      return (xs < 0 ? ds : ds.slice(0, xs)).slice(0, 300)
    }

    function qj(ss) {
      const ds = String(null !== ss && void 0 !== ss ? ss : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(ds) ? Ej(ds) : ds).slice(0, 200)
    }

    function Nj(ss) {
      return "number" === typeof ss ? ms(ss) : null
    }

    function Kj() {
      const ss = new rj;
      return ss.supported = null !== (0, Bj.c)("long-animation-frame", (ds => {
        ss.push(function(ss) {
          const ds = Array.from(ss.scripts);
          return [Nj(ss.startTime), Nj(ss.duration), Nj(ss.blockingDuration), Nj(ss.renderStart), Nj(ss.styleAndLayoutStart), Math.max(0, ds.length - Gj), ds.slice(0, Gj).map((ss => {
            var ds, xs, fs, Bs;
            return [String(null !== (ds = ss.name) && void 0 !== ds ? ds : "").slice(0, 80), qj(ss.invoker), String(null !== (xs = ss.invokerType) && void 0 !== xs ? xs : ""), Ej(ss.sourceURL), String(null !== (fs = ss.sourceFunctionName) && void 0 !== fs ? fs : "").slice(0, 120), null !== (Bs = ss.sourceCharPosition) && void 0 !== Bs ? Bs : null, Nj(ss.startTime), Nj(ss.executionStart), Nj(ss.duration), Nj(ss.forcedStyleAndLayoutDuration), Nj(ss.pauseDuration)]
          }))]
        }(ds))
      })), ss
    }
    const wj = 12e4,
      Lj = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Vj = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Fj = os(Lj, "sub"),
      ij = os(Lj, "done"),
      Oj = os(Vj, "f"),
      pj = os(Vj, "done");
    class uj {
      constructor(ss, ds, xs, fs, Bs) {
        this.gl = ss, this.clock = xs, this.options = Bs, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.zE = (ss, ds) => {
          this.fences.poll(ss, ds), null !== this.until && ss >= this.until && this.endCapture()
        }, this.targetSwitch = ss => {
          if (null === this.until || ss !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const ds = this.gl.pass;
          if (ds.draws + ds.clears + ds.upBytes === 0 || ss.isContextLost()) return;
          const xs = [null, this.segsThisFrame.length, ms(this.clock.now()), null, null, ds.draws, ds.newPipes, ds.upBytes];
          this.fences.put(ss, xs, pj) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(xs), this.record.segs.push(xs))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new dj(ds), this.heartbeat = new Jj(xs, this.zE), ss.onTargetSwitch = this.targetSwitch, ss.onBigUpload = this.bigUpload;
        const Gs = this.fences;
        this.record = {
          version: 1,
          segFences: Bs.segFences,
          get labelled() {
            return ss.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new ls(Lj, 12e3),
          segs: new ls(Vj, 4e4),
          ups: ss.ups,
          pipes: ss.pipes,
          links: ss.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Gs.polls
            },
            get lateN() {
              return Gs.lateDone
            },
            get skipped() {
              return Gs.skipped
            }
          },
          loaf: fs
        }
      }
      joined() {
        const ss = this.clock.now();
        this.record.joined.push(ms(ss)), this.setUntil(ss + wj), this.heartbeat.start(ss + wj)
      }
      view() {
        const ss = this.clock.now();
        this.record.view = ms(ss), this.framesSinceView = 0, null !== this.until && (this.setUntil(ss + 25e3), this.heartbeat.stopAt(ss + 25e3))
      }
      frame(ss, ds) {
        const xs = this.gl.takeFrame(),
          Bs = this.gl.main,
          Gs = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Ys = ss.headerWord(fs.O.FrameIndex);
        for (const fs of Gs) fs[Oj] = Ys;
        if (null === this.until) return void this.gl.resetPass();
        const Xs = ss.headerWord(fs.O.Pacing) & fs.kb.AheadMask,
          rs = [Ys, ms(ds), null, null, null, xs.draws, xs.binds, xs.newPipes, xs.upCalls];
        rs.push(xs.upBytes, xs.allocBytes, xs.readbacks, this.gl.linksPending, Xs);
        if ((xs.draws + xs.clears + xs.upCalls + xs.binds > 0 || this.uploadOwed) && null !== Bs && !Bs.isContextLost()) {
          const ss = ms(this.clock.now());
          this.fences.put(Bs, rs, ij) && (rs[Fj] = ss, this.lastFenced = rs, xs.flushes > 0 && this.options.flush(Bs))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(rs)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ss) {
        this.until = ss, this.record.until = ms(ss)
      }
      watched() {
        if (null === this.watchedNow) {
          const ss = null !== this.framesSinceView && this.framesSinceView < 300,
            ds = this.lastFenced,
            xs = null === ds || void 0 === ds ? void 0 : ds[Fj],
            fs = null !== ds && null === ds[ij] && "number" === typeof xs && this.clock.now() - xs >= 100;
          this.watchedNow = ss || fs
        }
        return this.watchedNow
      }
    }
    let gj = null;

    function ej() {
      if (null !== gj) return gj;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Gs.f)().stallLabels = "1";
      const ss = WebGL2RenderingContext.prototype,
        ds = (xs = ss.fenceSync, ss => Reflect.apply(xs, ss, [jj, 0]));
      var xs;
      const fs = {
          flush: xj(ss.flush),
          segFences: "0" !== (0, Bs.l)("stallSegs")
        },
        Ys = new Ds;
      Ys.install(ss);
      const Xs = {
        now: () => performance.now(),
        setTimeout: (ss, ds) => window.setTimeout(ss, ds),
        clearTimeout: ss => {
          window.clearTimeout(ss)
        }
      };
      return gj = new uj(Ys, ds, Xs, Kj(), fs), window.bloxdStall = gj.record, gj
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);