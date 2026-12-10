export const id = 73;
export const ids = [73];
export const modules = {
  6885: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => xs,
      C: () => Qs,
      E: () => Es,
      H: () => qs,
      L: () => ms,
      N: () => gs,
      O: () => ys,
      Q: () => ls,
      U: () => cs,
      V: () => Ms,
      Y: () => Cs,
      e: () => bs,
      f: () => os,
      g: () => Zs,
      h: () => us,
      l: () => ks,
      p: () => Ks,
      s: () => Us,
      v: () => Ps,
      y: () => ns
    });
    const us = {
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
      ns = "_vs2fs_location0";

    function cs(ss) {
      return ss.replace(`\nvec3 ${ns} = vec3(0);\n`, `\nout vec3 ${ns};\n`)
    }
    const Es = 0,
      Ks = 4,
      bs = 6,
      os = [0, 1, 2, 0, 2, 3],
      Zs = 2048,
      Us = 4,
      Ps = 256,
      xs = 64,
      qs = 268435456,
      ks = 65536,
      Qs = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Ms(ss) {
      return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
    }
    const ls = [],
      Cs = new WeakMap,
      ms = new WeakMap,
      gs = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let rs = 1;
    const Ds = new WeakMap;

    function ys(ss) {
      if (null === ss) return 0;
      let ws = Ds.get(ss);
      return void 0 === ws && (ws = rs++, Ds.set(ss, ws)), ws
    }
  },
  6893: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ns,
      d: () => cs,
      e: () => Es,
      g: () => Ks
    });
    var us = Gs(6900);
    const ns = 20,
      cs = 24,
      Es = Reflect.apply;

    function Ks(ss, ws, Gs) {
      if (!ss) return;
      const ns = ss[ws];
      if ("function" === typeof ns) {
        const cs = Gs(ns);
        ss[ws] = cs, (0, us.F)(cs, ns)
      }
    }
  },
  58460: (ss, ws, Gs) => {
    Gs.d(ws, {
      startStallDebug: () => Dw
    });
    var us = Gs(7080),
      ns = Gs(2745),
      cs = Gs(6319),
      Es = Gs(6885),
      Ks = Gs(6893);
    const bs = 5121,
      os = 5120,
      Zs = 5125,
      Us = 5124,
      Ps = 5126,
      xs = 32819,
      qs = 32820,
      ks = 33635,
      Qs = 33640,
      Ms = 35899,
      ls = 35902,
      Cs = 34042,
      ms = 36269,
      gs = 33319,
      rs = 33320,
      Ds = 6410,
      ys = 6407,
      Fs = 36248,
      zs = 6408,
      Os = 36249,
      Is = new Map([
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

    function es(ss, ws) {
      switch (ws) {
        case xs:
        case qs:
        case ks:
          return 2;
        case Qs:
        case Ms:
        case ls:
        case Cs:
          return 4;
        case ms:
          return 8
      }
      return (ws === bs || ws === os ? 1 : ws === Ps || ws === Zs || ws === Us ? 4 : 2) * function(ss) {
        switch (ss) {
          case gs:
          case rs:
          case Ds:
            return 2;
          case ys:
          case Fs:
            return 3;
          case zs:
          case Os:
            return 4;
          default:
            return 1
        }
      }(ss)
    }

    function Bs(ss) {
      var ws;
      return null !== (ws = Is.get(ss)) && void 0 !== ws ? ws : 4
    }

    function Hs(ss, ws, Gs, us) {
      let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        cs = 0;
      for (let Es = 0; Es < Math.max(1, ws); Es++) cs += Math.max(1, Gs >> Es) * Math.max(1, us >> Es) * ns;
      return cs * Bs(ss)
    }

    function Ts(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ss instanceof ArrayBuffer) return ss.byteLength;
      if (!ArrayBuffer.isView(ss)) return 0;
      const us = "BYTES_PER_ELEMENT" in ss ? ss.BYTES_PER_ELEMENT : 1,
        ns = ss.byteLength / us,
        cs = Gs > 0 ? Gs : ns - ws;
      return Math.max(0, cs) * us
    }

    function hs(ss) {
      return "number" === typeof ss ? ss : 0
    }

    function Ss(ss, ws, Gs, us, ns) {
      var cs, Es, Ks;
      const bs = function(ss) {
          var ws, Gs, us, ns, cs, Es, Ks, bs;
          if ("object" !== typeof ss || null === ss || ArrayBuffer.isView(ss)) return null;
          const os = null !== (ws = null === (Gs = ss.constructor) || void 0 === Gs ? void 0 : Gs.name) && void 0 !== ws ? ws : "image",
            Zs = ss,
            Us = null !== (us = null !== (ns = null !== (cs = Zs.naturalWidth) && void 0 !== cs ? cs : Zs.videoWidth) && void 0 !== ns ? ns : Zs.displayWidth) && void 0 !== us ? us : Zs.width,
            Ps = null !== (Es = null !== (Ks = null !== (bs = Zs.naturalHeight) && void 0 !== bs ? bs : Zs.videoHeight) && void 0 !== Ks ? Ks : Zs.displayHeight) && void 0 !== Es ? Es : Zs.height;
          return "number" !== typeof Us || "number" !== typeof Ps ? null : {
            kind: os,
            width: Us,
            height: Ps
          }
        }(ss),
        os = "number" === typeof us ? us : null !== (cs = null === bs || void 0 === bs ? void 0 : bs.width) && void 0 !== cs ? cs : 0,
        Zs = "number" === typeof ns ? ns : null !== (Es = null === bs || void 0 === bs ? void 0 : bs.height) && void 0 !== Es ? Es : 0;
      return {
        bytes: os * Zs * es(hs(ws), hs(Gs)),
        alloc: 0,
        w: os,
        h: Zs,
        kind: null !== (Ks = null === bs || void 0 === bs ? void 0 : bs.kind) && void 0 !== Ks ? Ks : "image"
      }
    }

    function ts(ss, ws, Gs, us, ns, cs) {
      const Es = hs(ws),
        Ks = hs(Gs),
        bs = Es * Ks * Math.max(1, hs(us)) * es(hs(ns), hs(cs));
      return null === ss || void 0 === ss ? {
        bytes: 0,
        alloc: bs,
        w: Es,
        h: Ks,
        kind: ""
      } : "number" === typeof ss ? {
        bytes: bs,
        alloc: 0,
        w: Es,
        h: Ks,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ss) ? {
        bytes: bs,
        alloc: 0,
        w: Es,
        h: Ks,
        kind: ""
      } : Ss(ss, ns, cs, Es, Ks)
    }

    function Rs(ss, ws, Gs) {
      return {
        bytes: "number" === typeof ss ? ss : Ts(ss),
        alloc: 0,
        w: hs(ws),
        h: hs(Gs),
        kind: "compressed"
      }
    }

    function Ws(ss, ws, Gs, us) {
      return {
        bytes: Ts(ss, hs(Gs), hs(us)),
        alloc: ws,
        w: null,
        h: null,
        kind: ""
      }
    }
    class Vs {
      constructor(ss, ws) {
        this.cols = ss, this.max = ws, this.rows = [], this.dropped = 0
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

    function Ls(ss, ws) {
      return ss.indexOf(ws)
    }

    function ps(ss) {
      return Math.round(10 * ss) / 10
    }
    const vs = 5e3,
      Ys = ["at", "tag", "ko", "w", "h", "bytes", "callMs"],
      as = ["at", "key", "pipe"],
      fs = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Ns = Ls(fs, "read"),
      Xs = Ls(fs, "statusMs"),
      As = Ls(fs, "drawnBefore"),
      ds = Ls(fs, "firstDrawAt");
    class is {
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
        }, this.ups = new Vs(Ys, vs), this.pipes = new Vs(as, vs), this.links = new Vs(fs, vs), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const ws = (ws, Gs) => {
          sw(ss, ws, ((ss, ws, us) => (this.counted(ss) && Gs(ss, ws), (0, Ks.e)(us, ss, ws))))
        };
        sw(ss, "fenceSync", ((ss, ws, Gs) => (this.main = ss, (0, Ks.e)(Gs, ss, ws))));
        for (const Gs of ["createTexture", "createBuffer"]) sw(ss, Gs, ((ss, ws, Gs) => {
          var us;
          const ns = (0, Ks.e)(Gs, ss, ws),
            cs = null === (us = window.bloxdRenderDebug) || void 0 === us ? void 0 : us.stallLabel;
          return null !== ns && "object" === typeof ns && cs && (this.labels.set(ns, cs), this.labelled++), ns
        }));
        ws("activeTexture", ((ss, ws) => {
          let [Gs] = ws;
          this.unit = Gs - Es.h.TEXTURE0
        })), ws("bindTexture", ((ss, ws) => {
          let [Gs, us] = ws;
          this.frame.binds++, this.textures.set(65536 * this.unit + Gs, us)
        }));
        for (const Gs of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) ws(Gs, ((ss, ws) => {
          this.frame.binds++;
          const us = "bindBuffer" === Gs ? ws[1] : ws[2];
          ws[0] === Es.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = us : this.elements.set(this.vao, us) : this.buffers.set(ws[0], us)
        }));
        ws("bindVertexArray", ((ss, ws) => {
          let [Gs] = ws;
          this.frame.binds++, this.vao = null !== Gs && void 0 !== Gs ? Gs : null
        })), ws("bindSampler", (() => {
          this.frame.binds++
        })), ws("useProgram", ((ss, ws) => {
          let [Gs] = ws;
          this.frame.binds++, this.program = null !== Gs && void 0 !== Gs ? Gs : null
        })), ws("bindFramebuffer", ((ss, ws) => {
          let [Gs, us] = ws;
          if (this.frame.binds++, Gs !== Es.h.FRAMEBUFFER && Gs !== Es.h.DRAW_FRAMEBUFFER) return;
          const ns = null !== us && void 0 !== us ? us : null;
          var cs;
          ns !== this.drawTarget && (null === (cs = this.onTargetSwitch) || void 0 === cs || cs.call(this, ss));
          this.drawTarget = ns
        }));
        for (const Gs of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) ws(Gs, (() => {
          this.draw()
        }));
        for (const Gs of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) ws(Gs, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        ws("flush", (() => {
          this.frame.flushes++
        }));
        for (const Gs of ["readPixels", "getBufferSubData"]) ws(Gs, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(ws), this.installUploads(ss), this.installLinks(ss, ws), sw(ss, "getExtension", ((ss, ws, Gs) => {
          const us = (0, Ks.e)(Gs, ss, ws);
          return "WEBGL_multi_draw" === ws[0] && null !== us && "object" === typeof us && this.wrapMultiDraw(ss, us), us
        }))
      }
      draw() {
        var ss, ws;
        this.frame.draws++, this.pass.draws++;
        const Gs = this.program;
        if (null === Gs || this.drawn.has(Gs)) return;
        this.drawn.add(Gs), this.frame.newPipes++, this.pass.newPipes++;
        const us = ps(this.now()),
          ns = this.programs.get(Gs);
        null !== ns && void 0 !== ns && ns.link && null === ns.link[ds] && (ns.link[ds] = us), this.pipes.push([us, null !== (ss = null === ns || void 0 === ns ? void 0 : ns.name) && void 0 !== ss ? ss : "?", null !== (ws = null === ns || void 0 === ns ? void 0 : ns.id) && void 0 !== ws ? ws : 0])
      }
      wrapMultiDraw(ss, ws) {
        var Gs = this;
        const us = ws;
        if (!us.bloxdStall) {
          us.bloxdStall = !0;
          for (const ns of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const cs = us[ns];
            "function" === typeof cs && (us[ns] = function() {
              Gs.counted(ss) && Gs.draw();
              for (var us = arguments.length, ns = new Array(us), Es = 0; Es < us; Es++) ns[Es] = arguments[Es];
              return (0, Ks.e)(cs, ws, ns)
            })
          }
        }
      }
      installAllocations(ss) {
        ss("texStorage2D", ((ss, ws) => {
          const [, Gs, us, ns, cs] = ws;
          this.frame.allocBytes += Hs(us, Gs, ns, cs)
        })), ss("texStorage3D", ((ss, ws) => {
          const [, Gs, us, ns, cs, Es] = ws;
          this.frame.allocBytes += Hs(us, Gs, ns, cs, Es)
        })), ss("renderbufferStorage", ((ss, ws) => {
          const [, Gs, us, ns] = ws;
          this.frame.allocBytes += us * ns * Bs(Gs)
        })), ss("renderbufferStorageMultisample", ((ss, ws) => {
          const [, Gs, us, ns, cs] = ws;
          this.frame.allocBytes += Math.max(1, Gs) * ns * cs * Bs(us)
        }))
      }
      installUploads(ss) {
        const ws = (ws, Gs) => {
          sw(ss, ws, ((ss, us, ns) => {
            if (!this.counted(ss)) return (0, Ks.e)(ns, ss, us);
            const cs = this.now(),
              Es = (0, Ks.e)(ns, ss, us);
            return this.uploaded(ws, us, Gs(us), cs, this.now() - cs), Es
          }))
        };
        ws("texImage2D", (ss => 6 === ss.length ? Ss(ss[5], ss[3], ss[4]) : ts(ss[8], ss[3], ss[4], 1, ss[6], ss[7]))), ws("texSubImage2D", (ss => 7 === ss.length ? Ss(ss[6], ss[4], ss[5]) : ts(ss[8], ss[4], ss[5], 1, ss[6], ss[7]))), ws("texImage3D", (ss => ts(ss[9], ss[3], ss[4], ss[5], ss[7], ss[8]))), ws("texSubImage3D", (ss => ts(ss[10], ss[5], ss[6], ss[7], ss[8], ss[9]))), ws("compressedTexImage2D", (ss => Rs(ss[6], ss[3], ss[4]))), ws("compressedTexSubImage2D", (ss => Rs(ss[7], ss[4], ss[5]))), ws("bufferData", (ss => "number" === typeof ss[1] ? Ws(0, ss[1]) : Ws(ss[1], 0, ss[3], ss[4]))), ws("bufferSubData", (ss => Ws(ss[2], 0, ss[3], ss[4])))
      }
      uploaded(ss, ws, Gs, us, ns) {
        if (this.frame.allocBytes += Gs.alloc, 0 !== Gs.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Gs.bytes, this.pass.upBytes += Gs.bytes, Gs.bytes >= 65536 || ns >= 10) {
            const cs = this.tagOf(ss, ws[0]);
            this.ups.push([ps(us), cs, Gs.kind ? `${ss}:${Gs.kind}` : ss, Gs.w, Gs.h, Gs.bytes, ps(ns)])
          }
          var cs;
          if (Gs.bytes >= 1048576) null === (cs = this.onBigUpload) || void 0 === cs || cs.call(this)
        }
      }
      tagOf(ss, ws) {
        let Gs;
        if (ss.startsWith("buffer")) Gs = ws !== Es.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ws) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ss = ws > Es.h.TEXTURE_CUBE_MAP && ws <= Es.h.TEXTURE_CUBE_MAP + 7 ? Es.h.TEXTURE_CUBE_MAP : ws;
          Gs = this.textures.get(65536 * this.unit + ss)
        }
        return Gs && this.labels.get(Gs) || "?"
      }
      installLinks(ss, ws) {
        ws("shaderSource", ((ss, ws) => {
          let [Gs, us] = ws;
          "string" === typeof us && this.sources.set(Gs, us)
        })), ws("attachShader", ((ss, ws) => {
          var Gs;
          let [us, ns] = ws;
          const cs = null !== (Gs = this.attached.get(us)) && void 0 !== Gs ? Gs : [];
          cs.push(ns), this.attached.set(us, cs)
        })), ws("linkProgram", ((ss, ws) => {
          var Gs;
          let [us] = ws;
          const ns = null !== (Gs = this.programs.get(us)) && void 0 !== Gs ? Gs : {
            id: this.nextProgram++,
            name: this.nameOf(us),
            link: null
          };
          this.programs.set(us, ns), ns.link && null === ns.link[Ns] && this.linksPending--, ns.link = [ns.id, ns.name, ps(this.now()), null, null, 0, null], this.linksPending++, this.links.push(ns.link)
        })), sw(ss, "getProgramParameter", ((ss, ws, Gs) => {
          var us;
          const ns = ws[1] === Es.h.LINK_STATUS && this.counted(ss) ? this.programs.get(ws[0]) : void 0;
          if (null !== (null === ns || void 0 === ns || null === (us = ns.link) || void 0 === us ? void 0 : us[Ns])) return (0, Ks.e)(Gs, ss, ws);
          const cs = this.now(),
            bs = (0, Ks.e)(Gs, ss, ws),
            os = this.now(),
            Zs = ns.link;
          return Zs[Ns] = ps(os), Zs[Xs] = ps(os - cs), Zs[As] = null === Zs[ds] ? 0 : 1, this.linksPending--, bs
        }))
      }
      nameOf(ss) {
        for (const ns of null !== (ws = this.attached.get(ss)) && void 0 !== ws ? ws : []) {
          var ws, Gs, us;
          const ss = null === (Gs = Es.C.exec(null !== (us = this.sources.get(ns)) && void 0 !== us ? us : "")) || void 0 === Gs ? void 0 : Gs[1];
          if (ss) return ss
        }
        return "?"
      }
    }

    function sw(ss, ws, Gs) {
      (0, Ks.g)(ss, ws, (ss => function() {
        for (var ws = arguments.length, us = new Array(ws), ns = 0; ns < ws; ns++) us[ns] = arguments[ns];
        return Gs(this, us, ss)
      }))
    }
    const ww = 37143;
    class Gw {
      constructor(ss) {
        this.fenceSync = ss, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ss, ws, Gs) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const us = this.fenceSync(ss);
        return null === us ? (this.skipped++, !1) : (this.pending.push({
          gl: ss,
          sync: us,
          row: ws,
          doneCol: Gs
        }), !0)
      }
      poll(ss, ws) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Gs = null === ws || ss - ws > 8;
        let us = 0;
        for (const ns of this.pending) {
          if (ns.gl.isContextLost()) {
            us++;
            continue
          }
          const ws = ns.gl.getSyncParameter(ns.sync, 37140);
          if (37144 === ws) break;
          37145 === ws ? (ns.row[ns.doneCol] = ps(ss), ns.row[ns.doneCol + 1] = Gs ? 1 : 0, Gs && this.lateDone++, ns.gl.deleteSync(ns.sync), us++) : (ns.row[ns.doneCol + 1] = -1, us++)
        }
        this.pending.splice(0, us)
      }
      dropAll() {
        for (const ss of this.pending) ss.gl.isContextLost() || ss.gl.deleteSync(ss.sync);
        this.pending.length = 0
      }
    }

    function uw(ss) {
      return ws => {
        Reflect.apply(ss, ws, [])
      }
    }
    const nw = ["due", "ran", "n"];
    class Ew {
      constructor(ss, ws) {
        this.clock = ss, this.mC = ws, this.rows = new Vs(nw, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.vo = () => {
          const ss = this.clock.now();
          this.keep(this.due, ss);
          const ws = this.lastRan;
          this.lastRan = ss, this.mC(ss, ws), ss >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.vo, 4)
      }
      keep(ss, ws) {
        const Gs = ws - ss <= 2;
        if (Gs && null !== this.run) return this.run[1] = ps(ws), void this.run[2]++;
        const us = [ps(ss), ps(ws), 1];
        this.run = this.rows.push(us) && Gs ? us : null
      }
    }
    var Jw = Gs(1568);
    const Kw = 40,
      jw = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      bw = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class ow extends Vs {
      constructor() {
        super(jw, 6e3), this.scriptCols = bw, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Zw(ss) {
      const ws = String(null !== ss && void 0 !== ss ? ss : ""),
        Gs = ws.search(/[?#]/);
      return (Gs < 0 ? ws : ws.slice(0, Gs)).slice(0, 300)
    }

    function Uw(ss) {
      const ws = String(null !== ss && void 0 !== ss ? ss : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(ws) ? Zw(ws) : ws).slice(0, 200)
    }

    function Pw(ss) {
      return "number" === typeof ss ? ps(ss) : null
    }

    function xw() {
      const ss = new ow;
      return ss.supported = null !== (0, Jw.b)("long-animation-frame", (ws => {
        ss.push(function(ss) {
          const ws = Array.from(ss.scripts);
          return [Pw(ss.startTime), Pw(ss.duration), Pw(ss.blockingDuration), Pw(ss.renderStart), Pw(ss.styleAndLayoutStart), Math.max(0, ws.length - Kw), ws.slice(0, Kw).map((ss => {
            var ws, Gs, us, ns;
            return [String(null !== (ws = ss.name) && void 0 !== ws ? ws : "").slice(0, 80), Uw(ss.invoker), String(null !== (Gs = ss.invokerType) && void 0 !== Gs ? Gs : ""), Zw(ss.sourceURL), String(null !== (us = ss.sourceFunctionName) && void 0 !== us ? us : "").slice(0, 120), null !== (ns = ss.sourceCharPosition) && void 0 !== ns ? ns : null, Pw(ss.startTime), Pw(ss.executionStart), Pw(ss.duration), Pw(ss.forcedStyleAndLayoutDuration), Pw(ss.pauseDuration)]
          }))]
        }(ws))
      })), ss
    }
    const qw = 12e4,
      kw = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Qw = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Mw = Ls(kw, "sub"),
      lw = Ls(kw, "done"),
      Cw = Ls(Qw, "f"),
      mw = Ls(Qw, "done");
    class gw {
      constructor(ss, ws, Gs, us, ns) {
        this.gl = ss, this.clock = Gs, this.options = ns, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.vo = (ss, ws) => {
          this.fences.poll(ss, ws), null !== this.until && ss >= this.until && this.endCapture()
        }, this.targetSwitch = ss => {
          if (null === this.until || ss !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const ws = this.gl.pass;
          if (ws.draws + ws.clears + ws.upBytes === 0 || ss.isContextLost()) return;
          const Gs = [null, this.segsThisFrame.length, ps(this.clock.now()), null, null, ws.draws, ws.newPipes, ws.upBytes];
          this.fences.put(ss, Gs, mw) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Gs), this.record.segs.push(Gs))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Gw(ws), this.heartbeat = new Ew(Gs, this.vo), ss.onTargetSwitch = this.targetSwitch, ss.onBigUpload = this.bigUpload;
        const cs = this.fences;
        this.record = {
          version: 1,
          segFences: ns.segFences,
          get labelled() {
            return ss.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new Vs(kw, 12e3),
          segs: new Vs(Qw, 4e4),
          ups: ss.ups,
          pipes: ss.pipes,
          links: ss.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return cs.polls
            },
            get lateN() {
              return cs.lateDone
            },
            get skipped() {
              return cs.skipped
            }
          },
          loaf: us
        }
      }
      joined() {
        const ss = this.clock.now();
        this.record.joined.push(ps(ss)), this.setUntil(ss + qw), this.heartbeat.start(ss + qw)
      }
      view() {
        const ss = this.clock.now();
        this.record.view = ps(ss), this.framesSinceView = 0, null !== this.until && (this.setUntil(ss + 25e3), this.heartbeat.stopAt(ss + 25e3))
      }
      frame(ss, ws) {
        const Gs = this.gl.takeFrame(),
          ns = this.gl.main,
          cs = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Es = ss.headerWord(us.L.FrameIndex);
        for (const us of cs) us[Cw] = Es;
        if (null === this.until) return void this.gl.resetPass();
        const Ks = ss.headerWord(us.L.Pacing) & us.eb.AheadMask,
          bs = [Es, ps(ws), null, null, null, Gs.draws, Gs.binds, Gs.newPipes, Gs.upCalls];
        bs.push(Gs.upBytes, Gs.allocBytes, Gs.readbacks, this.gl.linksPending, Ks);
        if ((Gs.draws + Gs.clears + Gs.upCalls + Gs.binds > 0 || this.uploadOwed) && null !== ns && !ns.isContextLost()) {
          const ss = ps(this.clock.now());
          this.fences.put(ns, bs, lw) && (bs[Mw] = ss, this.lastFenced = bs, Gs.flushes > 0 && this.options.flush(ns))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(bs)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ss) {
        this.until = ss, this.record.until = ps(ss)
      }
      watched() {
        if (null === this.watchedNow) {
          const ss = null !== this.framesSinceView && this.framesSinceView < 300,
            ws = this.lastFenced,
            Gs = null === ws || void 0 === ws ? void 0 : ws[Mw],
            us = null !== ws && null === ws[lw] && "number" === typeof Gs && this.clock.now() - Gs >= 100;
          this.watchedNow = ss || us
        }
        return this.watchedNow
      }
    }
    let rw = null;

    function Dw() {
      if (null !== rw) return rw;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, cs.f)().stallLabels = "1";
      const ss = WebGL2RenderingContext.prototype,
        ws = (Gs = ss.fenceSync, ss => Reflect.apply(Gs, ss, [ww, 0]));
      var Gs;
      const us = {
          flush: uw(ss.flush),
          segFences: "0" !== (0, ns.m)("stallSegs")
        },
        Es = new is;
      Es.install(ss);
      const Ks = {
        now: () => performance.now(),
        setTimeout: (ss, ws) => window.setTimeout(ss, ws),
        clearTimeout: ss => {
          window.clearTimeout(ss)
        }
      };
      return rw = new gw(Es, ws, Ks, xw(), us), window.bloxdStall = rw.record, rw
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);