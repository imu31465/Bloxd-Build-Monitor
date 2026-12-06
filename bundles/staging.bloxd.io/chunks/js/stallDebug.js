export const id = 72;
export const ids = [72];
export const modules = {
  6494: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => Ts,
      B: () => Ps,
      F: () => fs,
      J: () => As,
      M: () => Ss,
      N: () => vs,
      Q: () => ws,
      S: () => Es,
      T: () => Ms,
      X: () => Xs,
      c: () => zs,
      e: () => hs,
      g: () => ps,
      i: () => ks,
      l: () => Hs,
      o: () => Os,
      s: () => xs,
      t: () => Ds,
      x: () => os,
      y: () => qs
    });
    const ks = {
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
      os = "_vs2fs_location0";

    function Es(ss) {
      return ss.replace(`\nvec3 ${os} = vec3(0);\n`, `\nout vec3 ${os};\n`)
    }
    const Ps = 0,
      Os = 4,
      zs = 6,
      hs = [0, 1, 2, 0, 2, 3],
      ps = 2048,
      xs = 4,
      Ds = 256,
      qs = 64,
      fs = 268435456,
      Hs = 65536,
      Ts = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Ms(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const ws = [],
      Xs = new WeakMap,
      As = new WeakMap,
      Ss = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let us = 1;
    const ns = new WeakMap;

    function vs(ss) {
      if (null === ss) return 0;
      let Cs = ns.get(ss);
      return void 0 === Cs && (Cs = us++, ns.set(ss, Cs)), Cs
    }
  },
  6503: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      i: () => Es,
      k: () => Ps,
      o: () => Os
    });
    var ks = ts(6511);
    const os = 20,
      Es = 24,
      Ps = Reflect.apply;

    function Os(ss, Cs, ts) {
      if (!ss) return;
      const os = ss[Cs];
      if ("function" === typeof os) {
        const Es = ts(os);
        ss[Cs] = Es, (0, ks.B)(Es, os)
      }
    }
  },
  57454: (ss, Cs, ts) => {
    ts.d(Cs, {
      startStallDebug: () => vC
    });
    var ks = ts(6665),
      os = ts(4391),
      Es = ts(5950),
      Ps = ts(6494),
      Os = ts(6503);
    const zs = 5121,
      hs = 5120,
      ps = 5125,
      xs = 5124,
      Ds = 5126,
      qs = 32819,
      fs = 32820,
      Hs = 33635,
      Ts = 33640,
      Ms = 35899,
      ws = 35902,
      Xs = 34042,
      As = 36269,
      Ss = 33319,
      us = 33320,
      ns = 6410,
      vs = 6407,
      ls = 36248,
      Vs = 6408,
      Gs = 36249,
      as = new Map([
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

    function Fs(ss, Cs) {
      switch (Cs) {
        case qs:
        case fs:
        case Hs:
          return 2;
        case Ts:
        case Ms:
        case ws:
        case Xs:
          return 4;
        case As:
          return 8
      }
      return (Cs === zs || Cs === hs ? 1 : Cs === Ds || Cs === ps || Cs === xs ? 4 : 2) * function(ss) {
        switch (ss) {
          case Ss:
          case us:
          case ns:
            return 2;
          case vs:
          case ls:
            return 3;
          case Vs:
          case Gs:
            return 4;
          default:
            return 1
        }
      }(ss)
    }

    function Bs(ss) {
      var Cs;
      return null !== (Cs = as.get(ss)) && void 0 !== Cs ? Cs : 4
    }

    function bs(ss, Cs, ts, ks) {
      let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Es = 0;
      for (let Ps = 0; Ps < Math.max(1, Cs); Ps++) Es += Math.max(1, ts >> Ps) * Math.max(1, ks >> Ps) * os;
      return Es * Bs(ss)
    }

    function cs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return ss.byteLength;
      if (!ArrayBuffer.isView(ss)) return 0;
      const ks = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        os = ss.byteLength / ks,
        Es = ts > 0 ? ts : os - Cs;
      return Math.max(0, Es) * ks
    }

    function Ks(ss) {
      return "number" === typeof ss ? ss : 0
    }

    function Rs(ss, Cs, ts, ks, os) {
      var Es, Ps, Os;
      const zs = function(ss) {
          var Cs, ts, ks, os, Es, Ps, Os, zs;
          if ("object" !== typeof ss || null === ss || ArrayBuffer.isView(ss)) return null;
          const hs = null !== (Cs = null === (ts = ss.constructor) || void 0 === ts ? void 0 : ts.name) && void 0 !== Cs ? Cs : "image",
            ps = ss,
            xs = null !== (ks = null !== (os = null !== (Es = ps.naturalWidth) && void 0 !== Es ? Es : ps.videoWidth) && void 0 !== os ? os : ps.displayWidth) && void 0 !== ks ? ks : ps.width,
            Ds = null !== (Ps = null !== (Os = null !== (zs = ps.naturalHeight) && void 0 !== zs ? zs : ps.videoHeight) && void 0 !== Os ? Os : ps.displayHeight) && void 0 !== Ps ? Ps : ps.height;
          return "number" !== typeof xs || "number" !== typeof Ds ? null : {
            kind: hs,
            width: xs,
            height: Ds
          }
        }(ss),
        hs = "number" === typeof ks ? ks : null !== (Es = null === zs || void 0 === zs ? void 0 : zs.width) && void 0 !== Es ? Es : 0,
        ps = "number" === typeof os ? os : null !== (Ps = null === zs || void 0 === zs ? void 0 : zs.height) && void 0 !== Ps ? Ps : 0;
      return {
        bytes: hs * ps * Fs(Ks(Cs), Ks(ts)),
        alloc: 0,
        w: hs,
        h: ps,
        kind: null !== (Os = null === zs || void 0 === zs ? void 0 : zs.kind) && void 0 !== Os ? Os : "image"
      }
    }

    function Ls(ss, Cs, ts, ks, os, Es) {
      const Ps = Ks(Cs),
        Os = Ks(ts),
        zs = Ps * Os * Math.max(1, Ks(ks)) * Fs(Ks(os), Ks(Es));
      return null === ss || void 0 === ss ? {
        bytes: 0,
        alloc: zs,
        w: Ps,
        h: Os,
        kind: ""
      } : "number" === typeof ss ? {
        bytes: zs,
        alloc: 0,
        w: Ps,
        h: Os,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ss) ? {
        bytes: zs,
        alloc: 0,
        w: Ps,
        h: Os,
        kind: ""
      } : Rs(ss, os, Es, Ps, Os)
    }

    function gs(ss, Cs, ts) {
      return {
        bytes: "number" === typeof ss ? ss : cs(ss),
        alloc: 0,
        w: Ks(Cs),
        h: Ks(ts),
        kind: "compressed"
      }
    }

    function Us(ss, Cs, ts, ks) {
      return {
        bytes: cs(ss, Ks(ts), Ks(ks)),
        alloc: Cs,
        w: null,
        h: null,
        kind: ""
      }
    }
    class ys {
      constructor(ss, Cs) {
        this.cols = ss, this.max = Cs, this.rows = [], this.dropped = 0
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

    function Ws(ss, Cs) {
      return ss.indexOf(Cs)
    }

    function is(ss) {
      return Math.round(10 * ss) / 10
    }
    const rs = 5e3,
      Zs = ["at", "tag", "Kx", "w", "h", "bytes", "callMs"],
      Qs = ["at", "key", "pipe"],
      Is = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Ys = Ws(Is, "read"),
      ds = Ws(Is, "statusMs"),
      es = Ws(Is, "drawnBefore"),
      Ns = Ws(Is, "firstDrawAt");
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
        }, this.ups = new ys(Zs, rs), this.pipes = new ys(Qs, rs), this.links = new ys(Is, rs), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const Cs = (Cs, ts) => {
          sC(ss, Cs, ((ss, Cs, ks) => (this.counted(ss) && ts(ss, Cs), (0, Os.k)(ks, ss, Cs))))
        };
        sC(ss, "fenceSync", ((ss, Cs, ts) => (this.main = ss, (0, Os.k)(ts, ss, Cs))));
        for (const ts of ["createTexture", "createBuffer"]) sC(ss, ts, ((ss, Cs, ts) => {
          var ks;
          const os = (0, Os.k)(ts, ss, Cs),
            Es = null === (ks = window.bloxdRenderDebug) || void 0 === ks ? void 0 : ks.stallLabel;
          return null !== os && "object" === typeof os && Es && (this.labels.set(os, Es), this.labelled++), os
        }));
        Cs("activeTexture", ((ss, Cs) => {
          let [ts] = Cs;
          this.unit = ts - Ps.i.TEXTURE0
        })), Cs("bindTexture", ((ss, Cs) => {
          let [ts, ks] = Cs;
          this.frame.binds++, this.textures.set(65536 * this.unit + ts, ks)
        }));
        for (const ts of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Cs(ts, ((ss, Cs) => {
          this.frame.binds++;
          const ks = "bindBuffer" === ts ? Cs[1] : Cs[2];
          Cs[0] === Ps.i.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = ks : this.elements.set(this.vao, ks) : this.buffers.set(Cs[0], ks)
        }));
        Cs("bindVertexArray", ((ss, Cs) => {
          let [ts] = Cs;
          this.frame.binds++, this.vao = null !== ts && void 0 !== ts ? ts : null
        })), Cs("bindSampler", (() => {
          this.frame.binds++
        })), Cs("useProgram", ((ss, Cs) => {
          let [ts] = Cs;
          this.frame.binds++, this.program = null !== ts && void 0 !== ts ? ts : null
        })), Cs("bindFramebuffer", ((ss, Cs) => {
          let [ts, ks] = Cs;
          if (this.frame.binds++, ts !== Ps.i.FRAMEBUFFER && ts !== Ps.i.DRAW_FRAMEBUFFER) return;
          const os = null !== ks && void 0 !== ks ? ks : null;
          var Es;
          os !== this.drawTarget && (null === (Es = this.onTargetSwitch) || void 0 === Es || Es.call(this, ss));
          this.drawTarget = os
        }));
        for (const ts of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Cs(ts, (() => {
          this.draw()
        }));
        for (const ts of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Cs(ts, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Cs("flush", (() => {
          this.frame.flushes++
        }));
        for (const ts of ["readPixels", "getBufferSubData"]) Cs(ts, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Cs), this.installUploads(ss), this.installLinks(ss, Cs), sC(ss, "getExtension", ((ss, Cs, ts) => {
          const ks = (0, Os.k)(ts, ss, Cs);
          return "WEBGL_multi_draw" === Cs[0] && null !== ks && "object" === typeof ks && this.wrapMultiDraw(ss, ks), ks
        }))
      }
      draw() {
        var ss, Cs;
        this.frame.draws++, this.pass.draws++;
        const ts = this.program;
        if (null === ts || this.drawn.has(ts)) return;
        this.drawn.add(ts), this.frame.newPipes++, this.pass.newPipes++;
        const ks = is(this.now()),
          os = this.programs.get(ts);
        null !== os && void 0 !== os && os.link && null === os.link[Ns] && (os.link[Ns] = ks), this.pipes.push([ks, null !== (ss = null === os || void 0 === os ? void 0 : os.name) && void 0 !== ss ? ss : "?", null !== (Cs = null === os || void 0 === os ? void 0 : os.id) && void 0 !== Cs ? Cs : 0])
      }
      wrapMultiDraw(ss, Cs) {
        var ts = this;
        const ks = Cs;
        if (!ks.bloxdStall) {
          ks.bloxdStall = !0;
          for (const os of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Es = ks[os];
            "function" === typeof Es && (ks[os] = function() {
              ts.counted(ss) && ts.draw();
              for (var ks = arguments.length, os = new Array(ks), Ps = 0; Ps < ks; Ps++) os[Ps] = arguments[Ps];
              return (0, Os.k)(Es, Cs, os)
            })
          }
        }
      }
      installAllocations(ss) {
        ss("texStorage2D", ((ss, Cs) => {
          const [, ts, ks, os, Es] = Cs;
          this.frame.allocBytes += bs(ks, ts, os, Es)
        })), ss("texStorage3D", ((ss, Cs) => {
          const [, ts, ks, os, Es, Ps] = Cs;
          this.frame.allocBytes += bs(ks, ts, os, Es, Ps)
        })), ss("renderbufferStorage", ((ss, Cs) => {
          const [, ts, ks, os] = Cs;
          this.frame.allocBytes += ks * os * Bs(ts)
        })), ss("renderbufferStorageMultisample", ((ss, Cs) => {
          const [, ts, ks, os, Es] = Cs;
          this.frame.allocBytes += Math.max(1, ts) * os * Es * Bs(ks)
        }))
      }
      installUploads(ss) {
        const Cs = (Cs, ts) => {
          sC(ss, Cs, ((ss, ks, os) => {
            if (!this.counted(ss)) return (0, Os.k)(os, ss, ks);
            const Es = this.now(),
              Ps = (0, Os.k)(os, ss, ks);
            return this.uploaded(Cs, ks, ts(ks), Es, this.now() - Es), Ps
          }))
        };
        Cs("texImage2D", (ss => 6 === ss.length ? Rs(ss[5], ss[3], ss[4]) : Ls(ss[8], ss[3], ss[4], 1, ss[6], ss[7]))), Cs("texSubImage2D", (ss => 7 === ss.length ? Rs(ss[6], ss[4], ss[5]) : Ls(ss[8], ss[4], ss[5], 1, ss[6], ss[7]))), Cs("texImage3D", (ss => Ls(ss[9], ss[3], ss[4], ss[5], ss[7], ss[8]))), Cs("texSubImage3D", (ss => Ls(ss[10], ss[5], ss[6], ss[7], ss[8], ss[9]))), Cs("compressedTexImage2D", (ss => gs(ss[6], ss[3], ss[4]))), Cs("compressedTexSubImage2D", (ss => gs(ss[7], ss[4], ss[5]))), Cs("bufferData", (ss => "number" === typeof ss[1] ? Us(0, ss[1]) : Us(ss[1], 0, ss[3], ss[4]))), Cs("bufferSubData", (ss => Us(ss[2], 0, ss[3], ss[4])))
      }
      uploaded(ss, Cs, ts, ks, os) {
        if (this.frame.allocBytes += ts.alloc, 0 !== ts.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += ts.bytes, this.pass.upBytes += ts.bytes, ts.bytes >= 65536 || os >= 10) {
            const Es = this.tagOf(ss, Cs[0]);
            this.ups.push([is(ks), Es, ts.kind ? `${ss}:${ts.kind}` : ss, ts.w, ts.h, ts.bytes, is(os)])
          }
          var Es;
          if (ts.bytes >= 1048576) null === (Es = this.onBigUpload) || void 0 === Es || Es.call(this)
        }
      }
      tagOf(ss, Cs) {
        let ts;
        if (ss.startsWith("buffer")) ts = Cs !== Ps.i.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Cs) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ss = Cs > Ps.i.TEXTURE_CUBE_MAP && Cs <= Ps.i.TEXTURE_CUBE_MAP + 7 ? Ps.i.TEXTURE_CUBE_MAP : Cs;
          ts = this.textures.get(65536 * this.unit + ss)
        }
        return ts && this.labels.get(ts) || "?"
      }
      installLinks(ss, Cs) {
        Cs("shaderSource", ((ss, Cs) => {
          let [ts, ks] = Cs;
          "string" === typeof ks && this.sources.set(ts, ks)
        })), Cs("attachShader", ((ss, Cs) => {
          var ts;
          let [ks, os] = Cs;
          const Es = null !== (ts = this.attached.get(ks)) && void 0 !== ts ? ts : [];
          Es.push(os), this.attached.set(ks, Es)
        })), Cs("linkProgram", ((ss, Cs) => {
          var ts;
          let [ks] = Cs;
          const os = null !== (ts = this.programs.get(ks)) && void 0 !== ts ? ts : {
            id: this.nextProgram++,
            name: this.nameOf(ks),
            link: null
          };
          this.programs.set(ks, os), os.link && null === os.link[Ys] && this.linksPending--, os.link = [os.id, os.name, is(this.now()), null, null, 0, null], this.linksPending++, this.links.push(os.link)
        })), sC(ss, "getProgramParameter", ((ss, Cs, ts) => {
          var ks;
          const os = Cs[1] === Ps.i.LINK_STATUS && this.counted(ss) ? this.programs.get(Cs[0]) : void 0;
          if (null !== (null === os || void 0 === os || null === (ks = os.link) || void 0 === ks ? void 0 : ks[Ys])) return (0, Os.k)(ts, ss, Cs);
          const Es = this.now(),
            zs = (0, Os.k)(ts, ss, Cs),
            hs = this.now(),
            ps = os.link;
          return ps[Ys] = is(hs), ps[ds] = is(hs - Es), ps[es] = null === ps[Ns] ? 0 : 1, this.linksPending--, zs
        }))
      }
      nameOf(ss) {
        for (const os of null !== (Cs = this.attached.get(ss)) && void 0 !== Cs ? Cs : []) {
          var Cs, ts, ks;
          const ss = null === (ts = Ps.A.exec(null !== (ks = this.sources.get(os)) && void 0 !== ks ? ks : "")) || void 0 === ts ? void 0 : ts[1];
          if (ss) return ss
        }
        return "?"
      }
    }

    function sC(ss, Cs, ts) {
      (0, Os.o)(ss, Cs, (ss => function() {
        for (var Cs = arguments.length, ks = new Array(Cs), os = 0; os < Cs; os++) ks[os] = arguments[os];
        return ts(this, ks, ss)
      }))
    }
    const CC = 37143;
    class tC {
      constructor(ss) {
        this.fenceSync = ss, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ss, Cs, ts) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const ks = this.fenceSync(ss);
        return null === ks ? (this.skipped++, !1) : (this.pending.push({
          gl: ss,
          sync: ks,
          row: Cs,
          doneCol: ts
        }), !0)
      }
      poll(ss, Cs) {
        if (0 === this.pending.length) return;
        this.polls++;
        const ts = null === Cs || ss - Cs > 8;
        let ks = 0;
        for (const os of this.pending) {
          if (os.gl.isContextLost()) {
            ks++;
            continue
          }
          const Cs = os.gl.getSyncParameter(os.sync, 37140);
          if (37144 === Cs) break;
          37145 === Cs ? (os.row[os.doneCol] = is(ss), os.row[os.doneCol + 1] = ts ? 1 : 0, ts && this.lateDone++, os.gl.deleteSync(os.sync), ks++) : (os.row[os.doneCol + 1] = -1, ks++)
        }
        this.pending.splice(0, ks)
      }
      dropAll() {
        for (const ss of this.pending) ss.gl.isContextLost() || ss.gl.deleteSync(ss.sync);
        this.pending.length = 0
      }
    }

    function kC(ss) {
      return Cs => {
        Reflect.apply(ss, Cs, [])
      }
    }
    const oC = ["due", "ran", "n"];
    class EC {
      constructor(ss, Cs) {
        this.clock = ss, this.VV = Cs, this.rows = new ys(oC, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.kD = () => {
          const ss = this.clock.now();
          this.keep(this.due, ss);
          const Cs = this.lastRan;
          this.lastRan = ss, this.VV(ss, Cs), ss >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.kD, 4)
      }
      keep(ss, Cs) {
        const ts = Cs - ss <= 2;
        if (ts && null !== this.run) return this.run[1] = is(Cs), void this.run[2]++;
        const ks = [is(ss), is(Cs), 1];
        this.run = this.rows.push(ks) && ts ? ks : null
      }
    }
    var PC = ts(1594);
    const OC = 40,
      zC = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      hC = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class pC extends ys {
      constructor() {
        super(zC, 6e3), this.scriptCols = hC, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function xC(ss) {
      const Cs = String(null !== ss && void 0 !== ss ? ss : ""),
        ts = Cs.search(/[?#]/);
      return (ts < 0 ? Cs : Cs.slice(0, ts)).slice(0, 300)
    }

    function DC(ss) {
      const Cs = String(null !== ss && void 0 !== ss ? ss : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Cs) ? xC(Cs) : Cs).slice(0, 200)
    }

    function qC(ss) {
      return "number" === typeof ss ? is(ss) : null
    }

    function fC() {
      const ss = new pC;
      return ss.supported = null !== (0, PC.c)("long-animation-frame", (Cs => {
        ss.push(function(ss) {
          const Cs = Array.from(ss.scripts);
          return [qC(ss.startTime), qC(ss.duration), qC(ss.blockingDuration), qC(ss.renderStart), qC(ss.styleAndLayoutStart), Math.max(0, Cs.length - OC), Cs.slice(0, OC).map((ss => {
            var Cs, ts, ks, os;
            return [String(null !== (Cs = ss.name) && void 0 !== Cs ? Cs : "").slice(0, 80), DC(ss.invoker), String(null !== (ts = ss.invokerType) && void 0 !== ts ? ts : ""), xC(ss.sourceURL), String(null !== (ks = ss.sourceFunctionName) && void 0 !== ks ? ks : "").slice(0, 120), null !== (os = ss.sourceCharPosition) && void 0 !== os ? os : null, qC(ss.startTime), qC(ss.executionStart), qC(ss.duration), qC(ss.forcedStyleAndLayoutDuration), qC(ss.pauseDuration)]
          }))]
        }(Cs))
      })), ss
    }
    const HC = 12e4,
      TC = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      MC = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      wC = Ws(TC, "sub"),
      XC = Ws(TC, "done"),
      AC = Ws(MC, "f"),
      SC = Ws(MC, "done");
    class uC {
      constructor(ss, Cs, ts, ks, os) {
        this.gl = ss, this.clock = ts, this.options = os, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.kD = (ss, Cs) => {
          this.fences.poll(ss, Cs), null !== this.until && ss >= this.until && this.endCapture()
        }, this.targetSwitch = ss => {
          if (null === this.until || ss !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Cs = this.gl.pass;
          if (Cs.draws + Cs.clears + Cs.upBytes === 0 || ss.isContextLost()) return;
          const ts = [null, this.segsThisFrame.length, is(this.clock.now()), null, null, Cs.draws, Cs.newPipes, Cs.upBytes];
          this.fences.put(ss, ts, SC) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(ts), this.record.segs.push(ts))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new tC(Cs), this.heartbeat = new EC(ts, this.kD), ss.onTargetSwitch = this.targetSwitch, ss.onBigUpload = this.bigUpload;
        const Es = this.fences;
        this.record = {
          version: 1,
          segFences: os.segFences,
          get labelled() {
            return ss.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new ys(TC, 12e3),
          segs: new ys(MC, 4e4),
          ups: ss.ups,
          pipes: ss.pipes,
          links: ss.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Es.polls
            },
            get lateN() {
              return Es.lateDone
            },
            get skipped() {
              return Es.skipped
            }
          },
          loaf: ks
        }
      }
      joined() {
        const ss = this.clock.now();
        this.record.joined.push(is(ss)), this.setUntil(ss + HC), this.heartbeat.start(ss + HC)
      }
      view() {
        const ss = this.clock.now();
        this.record.view = is(ss), this.framesSinceView = 0, null !== this.until && (this.setUntil(ss + 25e3), this.heartbeat.stopAt(ss + 25e3))
      }
      frame(ss, Cs) {
        const ts = this.gl.takeFrame(),
          os = this.gl.main,
          Es = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Ps = ss.headerWord(ks.F.FrameIndex);
        for (const ks of Es) ks[AC] = Ps;
        if (null === this.until) return void this.gl.resetPass();
        const Os = ss.headerWord(ks.F.Pacing) & ks.Y.AheadMask,
          zs = [Ps, is(Cs), null, null, null, ts.draws, ts.binds, ts.newPipes, ts.upCalls];
        zs.push(ts.upBytes, ts.allocBytes, ts.readbacks, this.gl.linksPending, Os);
        if ((ts.draws + ts.clears + ts.upCalls + ts.binds > 0 || this.uploadOwed) && null !== os && !os.isContextLost()) {
          const ss = is(this.clock.now());
          this.fences.put(os, zs, XC) && (zs[wC] = ss, this.lastFenced = zs, ts.flushes > 0 && this.options.flush(os))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(zs)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ss) {
        this.until = ss, this.record.until = is(ss)
      }
      watched() {
        if (null === this.watchedNow) {
          const ss = null !== this.framesSinceView && this.framesSinceView < 300,
            Cs = this.lastFenced,
            ts = null === Cs || void 0 === Cs ? void 0 : Cs[wC],
            ks = null !== Cs && null === Cs[XC] && "number" === typeof ts && this.clock.now() - ts >= 100;
          this.watchedNow = ss || ks
        }
        return this.watchedNow
      }
    }
    let nC = null;

    function vC() {
      if (null !== nC) return nC;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Es.d)().stallLabels = "1";
      const ss = WebGL2RenderingContext.prototype,
        Cs = (ts = ss.fenceSync, ss => Reflect.apply(ts, ss, [CC, 0]));
      var ts;
      const ks = {
          flush: kC(ss.flush),
          segFences: "0" !== (0, os.l)("stallSegs")
        },
        Ps = new ms;
      Ps.install(ss);
      const Os = {
        now: () => performance.now(),
        setTimeout: (ss, Cs) => window.setTimeout(ss, Cs),
        clearTimeout: ss => {
          window.clearTimeout(ss)
        }
      };
      return nC = new uC(Ps, Cs, Os, fC(), ks), window.bloxdStall = nC.record, nC
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);