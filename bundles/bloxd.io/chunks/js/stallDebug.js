export const id = 69;
export const ids = [69];
export const modules = {
  5929: (rr, Lr, tr) => {
    tr.d(Lr, {
      D: () => xr,
      E: () => jr,
      F: () => lr,
      G: () => vr,
      K: () => Kr,
      L: () => Zr,
      N: () => wr,
      c: () => kr,
      d: () => Sr,
      g: () => Rr,
      j: () => pr,
      k: () => ar,
      l: () => br,
      n: () => Nr,
      o: () => yr,
      q: () => sr,
      t: () => qr,
      w: () => er,
      x: () => Cr,
      z: () => Br
    });
    const pr = {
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
      sr = "_vs2fs_location0";

    function Kr(rr) {
      return rr.replace(`\nvec3 ${sr} = vec3(0);\n`, `\nout vec3 ${sr};\n`)
    }
    const Cr = 0,
      br = 4,
      kr = 6,
      Sr = [0, 1, 2, 0, 2, 3],
      Rr = 2048,
      Nr = 4,
      yr = 256,
      qr = 64,
      Br = 268435456,
      ar = 65536,
      er = /^#version [^\n]*\/\/ program (\S+)$/m;

    function Zr(rr) {
      return null === rr.name ? `#${rr.id}` : `#${rr.id} ${rr.name}`
    }
    const vr = [],
      wr = new WeakMap,
      xr = new WeakMap,
      jr = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let gr = 1;
    const cr = new WeakMap;

    function lr(rr) {
      if (null === rr) return 0;
      let Lr = cr.get(rr);
      return void 0 === Lr && (Lr = gr++, cr.set(rr, Lr)), Lr
    }
  },
  5937: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr,
      g: () => Kr,
      j: () => Cr,
      l: () => br
    });
    var pr = tr(5943);
    const sr = 20,
      Kr = 24,
      Cr = Reflect.apply;

    function br(rr, Lr, tr) {
      if (!rr) return;
      const sr = rr[Lr];
      if ("function" === typeof sr) {
        const Kr = tr(sr);
        rr[Lr] = Kr, (0, pr.z)(Kr, sr)
      }
    }
  },
  55852: (rr, Lr, tr) => {
    tr.d(Lr, {
      startStallDebug: () => gL
    });
    var pr = tr(6082),
      sr = tr(4217),
      Kr = tr(5641),
      Cr = tr(5929),
      br = tr(5937);
    const kr = 5121,
      Sr = 5120,
      Rr = 5125,
      Nr = 5124,
      yr = 5126,
      qr = 32819,
      Br = 32820,
      ar = 33635,
      er = 33640,
      Zr = 35899,
      vr = 35902,
      wr = 34042,
      xr = 36269,
      jr = 33319,
      gr = 33320,
      cr = 6410,
      lr = 6407,
      fr = 36248,
      ur = 6408,
      Hr = 36249,
      Er = new Map([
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

    function Yr(rr, Lr) {
      switch (Lr) {
        case qr:
        case Br:
        case ar:
          return 2;
        case er:
        case Zr:
        case vr:
        case wr:
          return 4;
        case xr:
          return 8
      }
      return (Lr === kr || Lr === Sr ? 1 : Lr === yr || Lr === Rr || Lr === Nr ? 4 : 2) * function(rr) {
        switch (rr) {
          case jr:
          case gr:
          case cr:
            return 2;
          case lr:
          case fr:
            return 3;
          case ur:
          case Hr:
            return 4;
          default:
            return 1
        }
      }(rr)
    }

    function Fr(rr) {
      var Lr;
      return null !== (Lr = Er.get(rr)) && void 0 !== Lr ? Lr : 4
    }

    function ir(rr, Lr, tr, pr) {
      let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        Kr = 0;
      for (let Cr = 0; Cr < Math.max(1, Lr); Cr++) Kr += Math.max(1, tr >> Cr) * Math.max(1, pr >> Cr) * sr;
      return Kr * Fr(rr)
    }

    function nr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (rr instanceof ArrayBuffer) return rr.byteLength;
      if (!ArrayBuffer.isView(rr)) return 0;
      const pr = "BYTES_PER_ELEMENT" in rr ? rr.BYTES_PER_ELEMENT : 1,
        sr = rr.byteLength / pr,
        Kr = tr > 0 ? tr : sr - Lr;
      return Math.max(0, Kr) * pr
    }

    function Dr(rr) {
      return "number" === typeof rr ? rr : 0
    }

    function Tr(rr, Lr, tr, pr, sr) {
      var Kr, Cr, br;
      const kr = function(rr) {
          var Lr, tr, pr, sr, Kr, Cr, br, kr;
          if ("object" !== typeof rr || null === rr || ArrayBuffer.isView(rr)) return null;
          const Sr = null !== (Lr = null === (tr = rr.constructor) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : "image",
            Rr = rr,
            Nr = null !== (pr = null !== (sr = null !== (Kr = Rr.naturalWidth) && void 0 !== Kr ? Kr : Rr.videoWidth) && void 0 !== sr ? sr : Rr.displayWidth) && void 0 !== pr ? pr : Rr.width,
            yr = null !== (Cr = null !== (br = null !== (kr = Rr.naturalHeight) && void 0 !== kr ? kr : Rr.videoHeight) && void 0 !== br ? br : Rr.displayHeight) && void 0 !== Cr ? Cr : Rr.height;
          return "number" !== typeof Nr || "number" !== typeof yr ? null : {
            kind: Sr,
            width: Nr,
            height: yr
          }
        }(rr),
        Sr = "number" === typeof pr ? pr : null !== (Kr = null === kr || void 0 === kr ? void 0 : kr.width) && void 0 !== Kr ? Kr : 0,
        Rr = "number" === typeof sr ? sr : null !== (Cr = null === kr || void 0 === kr ? void 0 : kr.height) && void 0 !== Cr ? Cr : 0;
      return {
        bytes: Sr * Rr * Yr(Dr(Lr), Dr(tr)),
        alloc: 0,
        w: Sr,
        h: Rr,
        kind: null !== (br = null === kr || void 0 === kr ? void 0 : kr.kind) && void 0 !== br ? br : "image"
      }
    }

    function Jr(rr, Lr, tr, pr, sr, Kr) {
      const Cr = Dr(Lr),
        br = Dr(tr),
        kr = Cr * br * Math.max(1, Dr(pr)) * Yr(Dr(sr), Dr(Kr));
      return null === rr || void 0 === rr ? {
        bytes: 0,
        alloc: kr,
        w: Cr,
        h: br,
        kind: ""
      } : "number" === typeof rr ? {
        bytes: kr,
        alloc: 0,
        w: Cr,
        h: br,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(rr) ? {
        bytes: kr,
        alloc: 0,
        w: Cr,
        h: br,
        kind: ""
      } : Tr(rr, sr, Kr, Cr, br)
    }

    function Wr(rr, Lr, tr) {
      return {
        bytes: "number" === typeof rr ? rr : nr(rr),
        alloc: 0,
        w: Dr(Lr),
        h: Dr(tr),
        kind: "compressed"
      }
    }

    function Pr(rr, Lr, tr, pr) {
      return {
        bytes: nr(rr, Dr(tr), Dr(pr)),
        alloc: Lr,
        w: null,
        h: null,
        kind: ""
      }
    }
    class or {
      constructor(rr, Lr) {
        this.cols = rr, this.max = Lr, this.rows = [], this.dropped = 0
      }
      push(rr) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(rr), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Or(rr, Lr) {
      return rr.indexOf(Lr)
    }

    function Ar(rr) {
      return Math.round(10 * rr) / 10
    }
    const dr = 5e3,
      Ir = ["at", "tag", "xN", "w", "h", "bytes", "callMs"],
      Xr = ["at", "key", "pipe"],
      Mr = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      hr = Or(Mr, "read"),
      mr = Or(Mr, "statusMs"),
      Gr = Or(Mr, "drawnBefore"),
      Qr = Or(Mr, "firstDrawAt");
    class Vr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = rr, this.frame = {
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
        }, this.ups = new or(Ir, dr), this.pipes = new or(Xr, dr), this.links = new or(Mr, dr), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(rr) {
        return null === this.main || rr === this.main
      }
      takeFrame() {
        const rr = this.frame;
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
        }, rr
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
      install(rr) {
        const Lr = (Lr, tr) => {
          zr(rr, Lr, ((rr, Lr, pr) => (this.counted(rr) && tr(rr, Lr), (0, br.j)(pr, rr, Lr))))
        };
        zr(rr, "fenceSync", ((rr, Lr, tr) => (this.main = rr, (0, br.j)(tr, rr, Lr))));
        for (const tr of ["createTexture", "createBuffer"]) zr(rr, tr, ((rr, Lr, tr) => {
          var pr;
          const sr = (0, br.j)(tr, rr, Lr),
            Kr = null === (pr = window.bloxdRenderDebug) || void 0 === pr ? void 0 : pr.stallLabel;
          return null !== sr && "object" === typeof sr && Kr && (this.labels.set(sr, Kr), this.labelled++), sr
        }));
        Lr("activeTexture", ((rr, Lr) => {
          let [tr] = Lr;
          this.unit = tr - Cr.j.TEXTURE0
        })), Lr("bindTexture", ((rr, Lr) => {
          let [tr, pr] = Lr;
          this.frame.binds++, this.textures.set(65536 * this.unit + tr, pr)
        }));
        for (const tr of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Lr(tr, ((rr, Lr) => {
          this.frame.binds++;
          const pr = "bindBuffer" === tr ? Lr[1] : Lr[2];
          Lr[0] === Cr.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = pr : this.elements.set(this.vao, pr) : this.buffers.set(Lr[0], pr)
        }));
        Lr("bindVertexArray", ((rr, Lr) => {
          let [tr] = Lr;
          this.frame.binds++, this.vao = tr
        })), Lr("bindSampler", (() => {
          this.frame.binds++
        })), Lr("useProgram", ((rr, Lr) => {
          let [tr] = Lr;
          this.frame.binds++, this.program = tr
        })), Lr("bindFramebuffer", ((rr, Lr) => {
          let [tr, pr] = Lr;
          if (this.frame.binds++, tr === Cr.j.FRAMEBUFFER || tr === Cr.j.DRAW_FRAMEBUFFER) {
            var sr;
            if (pr !== this.drawTarget) null === (sr = this.onTargetSwitch) || void 0 === sr || sr.call(this, rr);
            this.drawTarget = pr
          }
        }));
        for (const tr of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Lr(tr, (() => {
          this.draw()
        }));
        for (const tr of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Lr(tr, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Lr("flush", (() => {
          this.frame.flushes++
        }));
        for (const tr of ["readPixels", "getBufferSubData"]) Lr(tr, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Lr), this.installUploads(rr), this.installLinks(rr, Lr), zr(rr, "getExtension", ((rr, Lr, tr) => {
          const pr = (0, br.j)(tr, rr, Lr);
          return "WEBGL_multi_draw" === Lr[0] && null !== pr && "object" === typeof pr && this.wrapMultiDraw(rr, pr), pr
        }))
      }
      draw() {
        var rr, Lr;
        this.frame.draws++, this.pass.draws++;
        const tr = this.program;
        if (null === tr || this.drawn.has(tr)) return;
        this.drawn.add(tr), this.frame.newPipes++, this.pass.newPipes++;
        const pr = Ar(this.now()),
          sr = this.programs.get(tr);
        null !== sr && void 0 !== sr && sr.link && null === sr.link[Qr] && (sr.link[Qr] = pr), this.pipes.push([pr, null !== (rr = null === sr || void 0 === sr ? void 0 : sr.name) && void 0 !== rr ? rr : "?", null !== (Lr = null === sr || void 0 === sr ? void 0 : sr.id) && void 0 !== Lr ? Lr : 0])
      }
      wrapMultiDraw(rr, Lr) {
        var tr = this;
        const pr = Lr;
        if (!pr.bloxdStall) {
          pr.bloxdStall = !0;
          for (const sr of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const Kr = pr[sr];
            "function" === typeof Kr && (pr[sr] = function() {
              tr.counted(rr) && tr.draw();
              for (var pr = arguments.length, sr = new Array(pr), Cr = 0; Cr < pr; Cr++) sr[Cr] = arguments[Cr];
              return (0, br.j)(Kr, Lr, sr)
            })
          }
        }
      }
      installAllocations(rr) {
        rr("texStorage2D", ((rr, Lr) => {
          const [, tr, pr, sr, Kr] = Lr;
          this.frame.allocBytes += ir(pr, tr, sr, Kr)
        })), rr("texStorage3D", ((rr, Lr) => {
          const [, tr, pr, sr, Kr, Cr] = Lr;
          this.frame.allocBytes += ir(pr, tr, sr, Kr, Cr)
        })), rr("renderbufferStorage", ((rr, Lr) => {
          const [, tr, pr, sr] = Lr;
          this.frame.allocBytes += pr * sr * Fr(tr)
        })), rr("renderbufferStorageMultisample", ((rr, Lr) => {
          const [, tr, pr, sr, Kr] = Lr;
          this.frame.allocBytes += Math.max(1, tr) * sr * Kr * Fr(pr)
        }))
      }
      installUploads(rr) {
        const Lr = (Lr, tr) => {
          zr(rr, Lr, ((rr, pr, sr) => {
            if (!this.counted(rr)) return (0, br.j)(sr, rr, pr);
            const Kr = this.now(),
              Cr = (0, br.j)(sr, rr, pr);
            return this.uploaded(Lr, pr, tr(pr), Kr, this.now() - Kr), Cr
          }))
        };
        Lr("texImage2D", (rr => 6 === rr.length ? Tr(rr[5], rr[3], rr[4]) : Jr(rr[8], rr[3], rr[4], 1, rr[6], rr[7]))), Lr("texSubImage2D", (rr => 7 === rr.length ? Tr(rr[6], rr[4], rr[5]) : Jr(rr[8], rr[4], rr[5], 1, rr[6], rr[7]))), Lr("texImage3D", (rr => Jr(rr[9], rr[3], rr[4], rr[5], rr[7], rr[8]))), Lr("texSubImage3D", (rr => Jr(rr[10], rr[5], rr[6], rr[7], rr[8], rr[9]))), Lr("compressedTexImage2D", (rr => Wr(rr[6], rr[3], rr[4]))), Lr("compressedTexSubImage2D", (rr => Wr(rr[7], rr[4], rr[5]))), Lr("bufferData", (rr => "number" === typeof rr[1] ? Pr(0, rr[1]) : Pr(rr[1], 0, rr[3], rr[4]))), Lr("bufferSubData", (rr => Pr(rr[2], 0, rr[3], rr[4])))
      }
      uploaded(rr, Lr, tr, pr, sr) {
        if (this.frame.allocBytes += tr.alloc, 0 !== tr.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += tr.bytes, this.pass.upBytes += tr.bytes, tr.bytes >= 65536 || sr >= 10) {
            const Kr = this.tagOf(rr, Lr[0]);
            this.ups.push([Ar(pr), Kr, tr.kind ? `${rr}:${tr.kind}` : rr, tr.w, tr.h, tr.bytes, Ar(sr)])
          }
          var Kr;
          if (tr.bytes >= 1048576) null === (Kr = this.onBigUpload) || void 0 === Kr || Kr.call(this)
        }
      }
      tagOf(rr, Lr) {
        let tr;
        if (rr.startsWith("buffer")) tr = Lr !== Cr.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Lr) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const rr = Lr > Cr.j.TEXTURE_CUBE_MAP && Lr <= Cr.j.TEXTURE_CUBE_MAP + 7 ? Cr.j.TEXTURE_CUBE_MAP : Lr;
          tr = this.textures.get(65536 * this.unit + rr)
        }
        return tr && this.labels.get(tr) || "?"
      }
      installLinks(rr, Lr) {
        Lr("shaderSource", ((rr, Lr) => {
          let [tr, pr] = Lr;
          "string" === typeof pr && this.sources.set(tr, pr)
        })), Lr("attachShader", ((rr, Lr) => {
          var tr;
          let [pr, sr] = Lr;
          const Kr = null !== (tr = this.attached.get(pr)) && void 0 !== tr ? tr : [];
          Kr.push(sr), this.attached.set(pr, Kr)
        })), Lr("linkProgram", ((rr, Lr) => {
          var tr;
          let [pr] = Lr;
          const sr = null !== (tr = this.programs.get(pr)) && void 0 !== tr ? tr : {
            id: this.nextProgram++,
            name: this.nameOf(pr),
            link: null
          };
          this.programs.set(pr, sr), sr.link && null === sr.link[hr] && this.linksPending--, sr.link = [sr.id, sr.name, Ar(this.now()), null, null, 0, null], this.linksPending++, this.links.push(sr.link)
        })), zr(rr, "getProgramParameter", ((rr, Lr, tr) => {
          var pr;
          const sr = Lr[1] === Cr.j.LINK_STATUS && this.counted(rr) ? this.programs.get(Lr[0]) : void 0;
          if (null !== (null === sr || void 0 === sr || null === (pr = sr.link) || void 0 === pr ? void 0 : pr[hr])) return (0, br.j)(tr, rr, Lr);
          const Kr = this.now(),
            kr = (0, br.j)(tr, rr, Lr),
            Sr = this.now(),
            Rr = sr.link;
          return Rr[hr] = Ar(Sr), Rr[mr] = Ar(Sr - Kr), Rr[Gr] = null === Rr[Qr] ? 0 : 1, this.linksPending--, kr
        }))
      }
      nameOf(rr) {
        for (const sr of null !== (Lr = this.attached.get(rr)) && void 0 !== Lr ? Lr : []) {
          var Lr, tr, pr;
          const rr = null === (tr = Cr.w.exec(null !== (pr = this.sources.get(sr)) && void 0 !== pr ? pr : "")) || void 0 === tr ? void 0 : tr[1];
          if (rr) return rr
        }
        return "?"
      }
    }

    function zr(rr, Lr, tr) {
      (0, br.l)(rr, Lr, (rr => function() {
        for (var Lr = arguments.length, pr = new Array(Lr), sr = 0; sr < Lr; sr++) pr[sr] = arguments[sr];
        return tr(this, pr, rr)
      }))
    }
    const Ur = 37143;
    class rL {
      constructor(rr) {
        this.fenceSync = rr, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(rr, Lr, tr) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const pr = this.fenceSync(rr);
        return null === pr ? (this.skipped++, !1) : (this.pending.push({
          gl: rr,
          sync: pr,
          row: Lr,
          doneCol: tr
        }), !0)
      }
      poll(rr, Lr) {
        if (0 === this.pending.length) return;
        this.polls++;
        const tr = null === Lr || rr - Lr > 8;
        let pr = 0;
        for (const sr of this.pending) {
          if (sr.gl.isContextLost()) {
            pr++;
            continue
          }
          const Lr = sr.gl.getSyncParameter(sr.sync, 37140);
          if (37144 === Lr) break;
          37145 === Lr ? (sr.row[sr.doneCol] = Ar(rr), sr.row[sr.doneCol + 1] = tr ? 1 : 0, tr && this.lateDone++, sr.gl.deleteSync(sr.sync), pr++) : (sr.row[sr.doneCol + 1] = -1, pr++)
        }
        this.pending.splice(0, pr)
      }
      dropAll() {
        for (const rr of this.pending) rr.gl.isContextLost() || rr.gl.deleteSync(rr.sync);
        this.pending.length = 0
      }
    }

    function LL(rr) {
      return Lr => {
        Reflect.apply(rr, Lr, [])
      }
    }
    const tL = ["due", "ran", "n"];
    class pL {
      constructor(rr, Lr) {
        this.clock = rr, this.sH = Lr, this.rows = new or(tL, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.ON = () => {
          const rr = this.clock.now();
          this.keep(this.due, rr);
          const Lr = this.lastRan;
          this.lastRan = rr, this.sH(rr, Lr), rr >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(rr) {
        this.stopAtMs = rr, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(rr) {
        this.stopAtMs = rr
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.ON, 4)
      }
      keep(rr, Lr) {
        const tr = Lr - rr <= 2;
        if (tr && null !== this.run) return this.run[1] = Ar(Lr), void this.run[2]++;
        const pr = [Ar(rr), Ar(Lr), 1];
        this.run = this.rows.push(pr) && tr ? pr : null
      }
    }
    var sL = tr(1482);
    const KL = 40,
      CL = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      bL = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class kL extends or {
      constructor() {
        super(CL, 6e3), this.scriptCols = bL, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function SL(rr) {
      const Lr = String(null !== rr && void 0 !== rr ? rr : ""),
        tr = Lr.search(/[?#]/);
      return (tr < 0 ? Lr : Lr.slice(0, tr)).slice(0, 300)
    }

    function RL(rr) {
      const Lr = String(null !== rr && void 0 !== rr ? rr : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Lr) ? SL(Lr) : Lr).slice(0, 200)
    }

    function NL(rr) {
      return "number" === typeof rr ? Ar(rr) : null
    }

    function yL() {
      const rr = new kL;
      return rr.supported = null !== (0, sL.b)("long-animation-frame", (Lr => {
        rr.push(function(rr) {
          const Lr = Array.from(rr.scripts);
          return [NL(rr.startTime), NL(rr.duration), NL(rr.blockingDuration), NL(rr.renderStart), NL(rr.styleAndLayoutStart), Math.max(0, Lr.length - KL), Lr.slice(0, KL).map((rr => {
            var Lr, tr, pr, sr;
            return [String(null !== (Lr = rr.name) && void 0 !== Lr ? Lr : "").slice(0, 80), RL(rr.invoker), String(null !== (tr = rr.invokerType) && void 0 !== tr ? tr : ""), SL(rr.sourceURL), String(null !== (pr = rr.sourceFunctionName) && void 0 !== pr ? pr : "").slice(0, 120), null !== (sr = rr.sourceCharPosition) && void 0 !== sr ? sr : null, NL(rr.startTime), NL(rr.executionStart), NL(rr.duration), NL(rr.forcedStyleAndLayoutDuration), NL(rr.pauseDuration)]
          }))]
        }(Lr))
      })), rr
    }
    const qL = 12e4,
      BL = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      aL = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      eL = Or(BL, "sub"),
      ZL = Or(BL, "done"),
      vL = Or(aL, "f"),
      wL = Or(aL, "done");
    class xL {
      constructor(rr, Lr, tr, pr, sr) {
        this.gl = rr, this.clock = tr, this.options = sr, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.ON = (rr, Lr) => {
          this.fences.poll(rr, Lr), null !== this.until && rr >= this.until && this.endCapture()
        }, this.targetSwitch = rr => {
          if (null === this.until || rr !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Lr = this.gl.pass;
          if (Lr.draws + Lr.clears + Lr.upBytes === 0 || rr.isContextLost()) return;
          const tr = [null, this.segsThisFrame.length, Ar(this.clock.now()), null, null, Lr.draws, Lr.newPipes, Lr.upBytes];
          this.fences.put(rr, tr, wL) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(tr), this.record.segs.push(tr))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new rL(Lr), this.heartbeat = new pL(tr, this.ON), rr.onTargetSwitch = this.targetSwitch, rr.onBigUpload = this.bigUpload;
        const Kr = this.fences;
        this.record = {
          version: 1,
          segFences: sr.segFences,
          get labelled() {
            return rr.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new or(BL, 12e3),
          segs: new or(aL, 4e4),
          ups: rr.ups,
          pipes: rr.pipes,
          links: rr.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return Kr.polls
            },
            get lateN() {
              return Kr.lateDone
            },
            get skipped() {
              return Kr.skipped
            }
          },
          loaf: pr
        }
      }
      joined() {
        const rr = this.clock.now();
        this.record.joined.push(Ar(rr)), this.setUntil(rr + qL), this.heartbeat.start(rr + qL)
      }
      view() {
        const rr = this.clock.now();
        this.record.view = Ar(rr), this.framesSinceView = 0, null !== this.until && (this.setUntil(rr + 25e3), this.heartbeat.stopAt(rr + 25e3))
      }
      frame(rr, Lr) {
        const tr = this.gl.takeFrame(),
          sr = this.gl.main,
          Kr = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const Cr = rr.headerWord(pr.J.FrameIndex);
        for (const pr of Kr) pr[vL] = Cr;
        if (null === this.until) return void this.gl.resetPass();
        const br = rr.headerWord(pr.J.Pacing) & pr.db.AheadMask,
          kr = [Cr, Ar(Lr), null, null, null, tr.draws, tr.binds, tr.newPipes, tr.upCalls];
        kr.push(tr.upBytes, tr.allocBytes, tr.readbacks, this.gl.linksPending, br);
        if ((tr.draws + tr.clears + tr.upCalls + tr.binds > 0 || this.uploadOwed) && null !== sr && !sr.isContextLost()) {
          const rr = Ar(this.clock.now());
          this.fences.put(sr, kr, ZL) && (kr[eL] = rr, this.lastFenced = kr, tr.flushes > 0 && this.options.flush(sr))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(kr)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(rr) {
        this.until = rr, this.record.until = Ar(rr)
      }
      watched() {
        if (null === this.watchedNow) {
          const rr = null !== this.framesSinceView && this.framesSinceView < 300,
            Lr = this.lastFenced,
            tr = null === Lr || void 0 === Lr ? void 0 : Lr[eL],
            pr = null !== Lr && null === Lr[ZL] && "number" === typeof tr && this.clock.now() - tr >= 100;
          this.watchedNow = rr || pr
        }
        return this.watchedNow
      }
    }
    let jL = null;

    function gL() {
      if (null !== jL) return jL;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, Kr.e)().stallLabels = "1";
      const rr = WebGL2RenderingContext.prototype,
        Lr = (tr = rr.fenceSync, rr => Reflect.apply(tr, rr, [Ur, 0]));
      var tr;
      const pr = {
          flush: LL(rr.flush),
          segFences: "0" !== (0, sr.r)("stallSegs")
        },
        Cr = new Vr;
      Cr.install(rr);
      const br = {
        now: () => performance.now(),
        setTimeout: (rr, Lr) => window.setTimeout(rr, Lr),
        clearTimeout: rr => {
          window.clearTimeout(rr)
        }
      };
      return jL = new xL(Cr, Lr, br, yL(), pr), window.bloxdStall = jL.record, jL
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);