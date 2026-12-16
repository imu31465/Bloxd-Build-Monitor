export const id = 79;
export const ids = [79];
export const modules = {
  7578: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => Qw,
      E: () => Zw,
      H: () => jw,
      I: () => hw,
      M: () => sw,
      P: () => aw,
      R: () => dw,
      V: () => Ww,
      Z: () => uw,
      bb: () => gw,
      d: () => ow,
      db: () => nw,
      h: () => Lw,
      i: () => Kw,
      k: () => Fw,
      o: () => Ew,
      r: () => pw,
      t: () => tw,
      x: () => ew,
      z: () => Dw
    });
    const Fw = {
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
      Dw = "_vs2fs_location0";

    function uw(ww) {
      return ww.replace(`\nvec3 ${Dw} = vec3(0);\n`, `\nout vec3 ${Dw};\n`)
    }
    const jw = 0,
      pw = 4,
      ow = 6,
      Lw = [0, 1, 2, 0, 2, 3],
      Kw = 2048,
      tw = 4,
      ew = 256,
      Qw = 64,
      hw = 268435456,
      Ew = 65536,
      Zw = /^#version [^\n]*\/\/ program (\S+)$/m;

    function gw(ww) {
      return null === ww.name ? `#${ww.id}` : `#${ww.id} ${ww.name}`
    }
    const Ww = [],
      nw = new WeakMap,
      sw = new WeakMap,
      aw = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let Aw = 1;
    const lw = new WeakMap;

    function dw(ww) {
      if (null === ww) return 0;
      let Pw = lw.get(ww);
      return void 0 === Pw && (Pw = Aw++, lw.set(ww, Pw)), Pw
    }
  },
  7584: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Dw,
      c: () => uw,
      d: () => jw,
      h: () => pw
    });
    var Fw = Uw(7592);
    const Dw = 20,
      uw = 24,
      jw = Reflect.apply;

    function pw(ww, Pw, Uw) {
      if (!ww) return;
      const Dw = ww[Pw];
      if ("function" === typeof Dw) {
        const uw = Uw(Dw);
        ww[Pw] = uw, (0, Fw.i)(uw, Dw)
      }
    }
  },
  56406: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      startStallDebug: () => lP
    });
    var Fw = Uw(7782),
      Dw = Uw(1691),
      uw = Uw(6933),
      jw = Uw(7578),
      pw = Uw(7584);
    const ow = 5121,
      Lw = 5120,
      Kw = 5125,
      tw = 5124,
      ew = 5126,
      Qw = 32819,
      hw = 32820,
      Ew = 33635,
      Zw = 33640,
      gw = 35899,
      Ww = 35902,
      nw = 34042,
      sw = 36269,
      aw = 33319,
      Aw = 33320,
      lw = 6410,
      dw = 6407,
      Hw = 36248,
      qw = 6408,
      Mw = 36249,
      mw = new Map([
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

    function fw(ww, Pw) {
      switch (Pw) {
        case Qw:
        case hw:
        case Ew:
          return 2;
        case Zw:
        case gw:
        case Ww:
        case nw:
          return 4;
        case sw:
          return 8
      }
      return (Pw === ow || Pw === Lw ? 1 : Pw === ew || Pw === Kw || Pw === tw ? 4 : 2) * function(ww) {
        switch (ww) {
          case aw:
          case Aw:
          case lw:
            return 2;
          case dw:
          case Hw:
            return 3;
          case qw:
          case Mw:
            return 4;
          default:
            return 1
        }
      }(ww)
    }

    function Bw(ww) {
      var Pw;
      return null !== (Pw = mw.get(ww)) && void 0 !== Pw ? Pw : 4
    }

    function zw(ww, Pw, Uw, Fw) {
      let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        uw = 0;
      for (let jw = 0; jw < Math.max(1, Pw); jw++) uw += Math.max(1, Uw >> jw) * Math.max(1, Fw >> jw) * Dw;
      return uw * Bw(ww)
    }

    function Yw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ww instanceof ArrayBuffer) return ww.byteLength;
      if (!ArrayBuffer.isView(ww)) return 0;
      const Fw = "BYTES_PER_ELEMENT" in ww ? ww.BYTES_PER_ELEMENT : 1,
        Dw = ww.byteLength / Fw,
        uw = Uw > 0 ? Uw : Dw - Pw;
      return Math.max(0, uw) * Fw
    }

    function Sw(ww) {
      return "number" === typeof ww ? ww : 0
    }

    function iw(ww, Pw, Uw, Fw, Dw) {
      var uw, jw, pw;
      const ow = function(ww) {
          var Pw, Uw, Fw, Dw, uw, jw, pw, ow;
          if ("object" !== typeof ww || null === ww || ArrayBuffer.isView(ww)) return null;
          const Lw = null !== (Pw = null === (Uw = ww.constructor) || void 0 === Uw ? void 0 : Uw.name) && void 0 !== Pw ? Pw : "image",
            Kw = ww,
            tw = null !== (Fw = null !== (Dw = null !== (uw = Kw.naturalWidth) && void 0 !== uw ? uw : Kw.videoWidth) && void 0 !== Dw ? Dw : Kw.displayWidth) && void 0 !== Fw ? Fw : Kw.width,
            ew = null !== (jw = null !== (pw = null !== (ow = Kw.naturalHeight) && void 0 !== ow ? ow : Kw.videoHeight) && void 0 !== pw ? pw : Kw.displayHeight) && void 0 !== jw ? jw : Kw.height;
          return "number" !== typeof tw || "number" !== typeof ew ? null : {
            kind: Lw,
            width: tw,
            height: ew
          }
        }(ww),
        Lw = "number" === typeof Fw ? Fw : null !== (uw = null === ow || void 0 === ow ? void 0 : ow.width) && void 0 !== uw ? uw : 0,
        Kw = "number" === typeof Dw ? Dw : null !== (jw = null === ow || void 0 === ow ? void 0 : ow.height) && void 0 !== jw ? jw : 0;
      return {
        bytes: Lw * Kw * fw(Sw(Pw), Sw(Uw)),
        alloc: 0,
        w: Lw,
        h: Kw,
        kind: null !== (pw = null === ow || void 0 === ow ? void 0 : ow.kind) && void 0 !== pw ? pw : "image"
      }
    }

    function kw(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = Sw(Pw),
        pw = Sw(Uw),
        ow = jw * pw * Math.max(1, Sw(Fw)) * fw(Sw(Dw), Sw(uw));
      return null === ww || void 0 === ww ? {
        bytes: 0,
        alloc: ow,
        w: jw,
        h: pw,
        kind: ""
      } : "number" === typeof ww ? {
        bytes: ow,
        alloc: 0,
        w: jw,
        h: pw,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(ww) ? {
        bytes: ow,
        alloc: 0,
        w: jw,
        h: pw,
        kind: ""
      } : iw(ww, Dw, uw, jw, pw)
    }

    function xw(ww, Pw, Uw) {
      return {
        bytes: "number" === typeof ww ? ww : Yw(ww),
        alloc: 0,
        w: Sw(Pw),
        h: Sw(Uw),
        kind: "compressed"
      }
    }

    function Gw(ww, Pw, Uw, Fw) {
      return {
        bytes: Yw(ww, Sw(Uw), Sw(Fw)),
        alloc: Pw,
        w: null,
        h: null,
        kind: ""
      }
    }
    class vw {
      constructor(ww, Pw) {
        this.cols = ww, this.max = Pw, this.rows = [], this.dropped = 0
      }
      push(ww) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(ww), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function Cw(ww, Pw) {
      return ww.indexOf(Pw)
    }

    function yw(ww) {
      return Math.round(10 * ww) / 10
    }
    const Rw = 5e3,
      Ow = ["at", "tag", "gt", "w", "h", "bytes", "callMs"],
      Tw = ["at", "key", "pipe"],
      Jw = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      Vw = Cw(Jw, "read"),
      rw = Cw(Jw, "statusMs"),
      Iw = Cw(Jw, "drawnBefore"),
      Xw = Cw(Jw, "firstDrawAt");
    class Nw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = ww, this.frame = {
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
        }, this.ups = new vw(Ow, Rw), this.pipes = new vw(Tw, Rw), this.links = new vw(Jw, Rw), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(ww) {
        return null === this.main || ww === this.main
      }
      takeFrame() {
        const ww = this.frame;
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
        }, ww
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
      install(ww) {
        const Pw = (Pw, Uw) => {
          bw(ww, Pw, ((ww, Pw, Fw) => (this.counted(ww) && Uw(ww, Pw), (0, pw.d)(Fw, ww, Pw))))
        };
        bw(ww, "fenceSync", ((ww, Pw, Uw) => (this.main = ww, (0, pw.d)(Uw, ww, Pw))));
        for (const Uw of ["createTexture", "createBuffer"]) bw(ww, Uw, ((ww, Pw, Uw) => {
          var Fw;
          const Dw = (0, pw.d)(Uw, ww, Pw),
            uw = null === (Fw = window.bloxdRenderDebug) || void 0 === Fw ? void 0 : Fw.stallLabel;
          return null !== Dw && "object" === typeof Dw && uw && (this.labels.set(Dw, uw), this.labelled++), Dw
        }));
        Pw("activeTexture", ((ww, Pw) => {
          let [Uw] = Pw;
          this.unit = Uw - jw.k.TEXTURE0
        })), Pw("bindTexture", ((ww, Pw) => {
          let [Uw, Fw] = Pw;
          this.frame.binds++, this.textures.set(65536 * this.unit + Uw, Fw)
        }));
        for (const Uw of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) Pw(Uw, ((ww, Pw) => {
          this.frame.binds++;
          const Fw = "bindBuffer" === Uw ? Pw[1] : Pw[2];
          Pw[0] === jw.k.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Fw : this.elements.set(this.vao, Fw) : this.buffers.set(Pw[0], Fw)
        }));
        Pw("bindVertexArray", ((ww, Pw) => {
          let [Uw] = Pw;
          this.frame.binds++, this.vao = null !== Uw && void 0 !== Uw ? Uw : null
        })), Pw("bindSampler", (() => {
          this.frame.binds++
        })), Pw("useProgram", ((ww, Pw) => {
          let [Uw] = Pw;
          this.frame.binds++, this.program = null !== Uw && void 0 !== Uw ? Uw : null
        })), Pw("bindFramebuffer", ((ww, Pw) => {
          let [Uw, Fw] = Pw;
          if (this.frame.binds++, Uw !== jw.k.FRAMEBUFFER && Uw !== jw.k.DRAW_FRAMEBUFFER) return;
          const Dw = null !== Fw && void 0 !== Fw ? Fw : null;
          var uw;
          Dw !== this.drawTarget && (null === (uw = this.onTargetSwitch) || void 0 === uw || uw.call(this, ww));
          this.drawTarget = Dw
        }));
        for (const Uw of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) Pw(Uw, (() => {
          this.draw()
        }));
        for (const Uw of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) Pw(Uw, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        Pw("flush", (() => {
          this.frame.flushes++
        }));
        for (const Uw of ["readPixels", "getBufferSubData"]) Pw(Uw, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(Pw), this.installUploads(ww), this.installLinks(ww, Pw), bw(ww, "getExtension", ((ww, Pw, Uw) => {
          const Fw = (0, pw.d)(Uw, ww, Pw);
          return "WEBGL_multi_draw" === Pw[0] && null !== Fw && "object" === typeof Fw && this.wrapMultiDraw(ww, Fw), Fw
        }))
      }
      draw() {
        var ww, Pw;
        this.frame.draws++, this.pass.draws++;
        const Uw = this.program;
        if (null === Uw || this.drawn.has(Uw)) return;
        this.drawn.add(Uw), this.frame.newPipes++, this.pass.newPipes++;
        const Fw = yw(this.now()),
          Dw = this.programs.get(Uw);
        null !== Dw && void 0 !== Dw && Dw.link && null === Dw.link[Xw] && (Dw.link[Xw] = Fw), this.pipes.push([Fw, null !== (ww = null === Dw || void 0 === Dw ? void 0 : Dw.name) && void 0 !== ww ? ww : "?", null !== (Pw = null === Dw || void 0 === Dw ? void 0 : Dw.id) && void 0 !== Pw ? Pw : 0])
      }
      wrapMultiDraw(ww, Pw) {
        var Uw = this;
        const Fw = Pw;
        if (!Fw.bloxdStall) {
          Fw.bloxdStall = !0;
          for (const Dw of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const uw = Fw[Dw];
            "function" === typeof uw && (Fw[Dw] = function() {
              Uw.counted(ww) && Uw.draw();
              for (var Fw = arguments.length, Dw = new Array(Fw), jw = 0; jw < Fw; jw++) Dw[jw] = arguments[jw];
              return (0, pw.d)(uw, Pw, Dw)
            })
          }
        }
      }
      installAllocations(ww) {
        ww("texStorage2D", ((ww, Pw) => {
          const [, Uw, Fw, Dw, uw] = Pw;
          this.frame.allocBytes += zw(Fw, Uw, Dw, uw)
        })), ww("texStorage3D", ((ww, Pw) => {
          const [, Uw, Fw, Dw, uw, jw] = Pw;
          this.frame.allocBytes += zw(Fw, Uw, Dw, uw, jw)
        })), ww("renderbufferStorage", ((ww, Pw) => {
          const [, Uw, Fw, Dw] = Pw;
          this.frame.allocBytes += Fw * Dw * Bw(Uw)
        })), ww("renderbufferStorageMultisample", ((ww, Pw) => {
          const [, Uw, Fw, Dw, uw] = Pw;
          this.frame.allocBytes += Math.max(1, Uw) * Dw * uw * Bw(Fw)
        }))
      }
      installUploads(ww) {
        const Pw = (Pw, Uw) => {
          bw(ww, Pw, ((ww, Fw, Dw) => {
            if (!this.counted(ww)) return (0, pw.d)(Dw, ww, Fw);
            const uw = this.now(),
              jw = (0, pw.d)(Dw, ww, Fw);
            return this.uploaded(Pw, Fw, Uw(Fw), uw, this.now() - uw), jw
          }))
        };
        Pw("texImage2D", (ww => 6 === ww.length ? iw(ww[5], ww[3], ww[4]) : kw(ww[8], ww[3], ww[4], 1, ww[6], ww[7]))), Pw("texSubImage2D", (ww => 7 === ww.length ? iw(ww[6], ww[4], ww[5]) : kw(ww[8], ww[4], ww[5], 1, ww[6], ww[7]))), Pw("texImage3D", (ww => kw(ww[9], ww[3], ww[4], ww[5], ww[7], ww[8]))), Pw("texSubImage3D", (ww => kw(ww[10], ww[5], ww[6], ww[7], ww[8], ww[9]))), Pw("compressedTexImage2D", (ww => xw(ww[6], ww[3], ww[4]))), Pw("compressedTexSubImage2D", (ww => xw(ww[7], ww[4], ww[5]))), Pw("bufferData", (ww => "number" === typeof ww[1] ? Gw(0, ww[1]) : Gw(ww[1], 0, ww[3], ww[4]))), Pw("bufferSubData", (ww => Gw(ww[2], 0, ww[3], ww[4])))
      }
      uploaded(ww, Pw, Uw, Fw, Dw) {
        if (this.frame.allocBytes += Uw.alloc, 0 !== Uw.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += Uw.bytes, this.pass.upBytes += Uw.bytes, Uw.bytes >= 65536 || Dw >= 10) {
            const uw = this.tagOf(ww, Pw[0]);
            this.ups.push([yw(Fw), uw, Uw.kind ? `${ww}:${Uw.kind}` : ww, Uw.w, Uw.h, Uw.bytes, yw(Dw)])
          }
          var uw;
          if (Uw.bytes >= 1048576) null === (uw = this.onBigUpload) || void 0 === uw || uw.call(this)
        }
      }
      tagOf(ww, Pw) {
        let Uw;
        if (ww.startsWith("buffer")) Uw = Pw !== jw.k.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Pw) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const ww = Pw > jw.k.TEXTURE_CUBE_MAP && Pw <= jw.k.TEXTURE_CUBE_MAP + 7 ? jw.k.TEXTURE_CUBE_MAP : Pw;
          Uw = this.textures.get(65536 * this.unit + ww)
        }
        return Uw && this.labels.get(Uw) || "?"
      }
      installLinks(ww, Pw) {
        Pw("shaderSource", ((ww, Pw) => {
          let [Uw, Fw] = Pw;
          "string" === typeof Fw && this.sources.set(Uw, Fw)
        })), Pw("attachShader", ((ww, Pw) => {
          var Uw;
          let [Fw, Dw] = Pw;
          const uw = null !== (Uw = this.attached.get(Fw)) && void 0 !== Uw ? Uw : [];
          uw.push(Dw), this.attached.set(Fw, uw)
        })), Pw("linkProgram", ((ww, Pw) => {
          var Uw;
          let [Fw] = Pw;
          const Dw = null !== (Uw = this.programs.get(Fw)) && void 0 !== Uw ? Uw : {
            id: this.nextProgram++,
            name: this.nameOf(Fw),
            link: null
          };
          this.programs.set(Fw, Dw), Dw.link && null === Dw.link[Vw] && this.linksPending--, Dw.link = [Dw.id, Dw.name, yw(this.now()), null, null, 0, null], this.linksPending++, this.links.push(Dw.link)
        })), bw(ww, "getProgramParameter", ((ww, Pw, Uw) => {
          var Fw;
          const Dw = Pw[1] === jw.k.LINK_STATUS && this.counted(ww) ? this.programs.get(Pw[0]) : void 0;
          if (null !== (null === Dw || void 0 === Dw || null === (Fw = Dw.link) || void 0 === Fw ? void 0 : Fw[Vw])) return (0, pw.d)(Uw, ww, Pw);
          const uw = this.now(),
            ow = (0, pw.d)(Uw, ww, Pw),
            Lw = this.now(),
            Kw = Dw.link;
          return Kw[Vw] = yw(Lw), Kw[rw] = yw(Lw - uw), Kw[Iw] = null === Kw[Xw] ? 0 : 1, this.linksPending--, ow
        }))
      }
      nameOf(ww) {
        for (const Dw of null !== (Pw = this.attached.get(ww)) && void 0 !== Pw ? Pw : []) {
          var Pw, Uw, Fw;
          const ww = null === (Uw = jw.E.exec(null !== (Fw = this.sources.get(Dw)) && void 0 !== Fw ? Fw : "")) || void 0 === Uw ? void 0 : Uw[1];
          if (ww) return ww
        }
        return "?"
      }
    }

    function bw(ww, Pw, Uw) {
      (0, pw.h)(ww, Pw, (ww => function() {
        for (var Pw = arguments.length, Fw = new Array(Pw), Dw = 0; Dw < Pw; Dw++) Fw[Dw] = arguments[Dw];
        return Uw(this, Fw, ww)
      }))
    }
    const wP = 37143;
    class PP {
      constructor(ww) {
        this.fenceSync = ww, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(ww, Pw, Uw) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const Fw = this.fenceSync(ww);
        return null === Fw ? (this.skipped++, !1) : (this.pending.push({
          gl: ww,
          sync: Fw,
          row: Pw,
          doneCol: Uw
        }), !0)
      }
      poll(ww, Pw) {
        if (0 === this.pending.length) return;
        this.polls++;
        const Uw = null === Pw || ww - Pw > 8;
        let Fw = 0;
        for (const Dw of this.pending) {
          if (Dw.gl.isContextLost()) {
            Fw++;
            continue
          }
          const Pw = Dw.gl.getSyncParameter(Dw.sync, 37140);
          if (37144 === Pw) break;
          37145 === Pw ? (Dw.row[Dw.doneCol] = yw(ww), Dw.row[Dw.doneCol + 1] = Uw ? 1 : 0, Uw && this.lateDone++, Dw.gl.deleteSync(Dw.sync), Fw++) : (Dw.row[Dw.doneCol + 1] = -1, Fw++)
        }
        this.pending.splice(0, Fw)
      }
      dropAll() {
        for (const ww of this.pending) ww.gl.isContextLost() || ww.gl.deleteSync(ww.sync);
        this.pending.length = 0
      }
    }

    function UP(ww) {
      return Pw => {
        Reflect.apply(ww, Pw, [])
      }
    }
    const FP = ["due", "ran", "n"];
    class DP {
      constructor(ww, Pw) {
        this.clock = ww, this.uH = Pw, this.rows = new vw(FP, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.yt = () => {
          const ww = this.clock.now();
          this.keep(this.due, ww);
          const Pw = this.lastRan;
          this.lastRan = ww, this.uH(ww, Pw), ww >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(ww) {
        this.stopAtMs = ww, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(ww) {
        this.stopAtMs = ww
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.yt, 4)
      }
      keep(ww, Pw) {
        const Uw = Pw - ww <= 2;
        if (Uw && null !== this.run) return this.run[1] = yw(Pw), void this.run[2]++;
        const Fw = [yw(ww), yw(Pw), 1];
        this.run = this.rows.push(Fw) && Uw ? Fw : null
      }
    }
    var uP = Uw(1713);
    const jP = 40,
      pP = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      oP = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class LP extends vw {
      constructor() {
        super(pP, 6e3), this.scriptCols = oP, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function KP(ww) {
      const Pw = String(null !== ww && void 0 !== ww ? ww : ""),
        Uw = Pw.search(/[?#]/);
      return (Uw < 0 ? Pw : Pw.slice(0, Uw)).slice(0, 300)
    }

    function tP(ww) {
      const Pw = String(null !== ww && void 0 !== ww ? ww : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(Pw) ? KP(Pw) : Pw).slice(0, 200)
    }

    function eP(ww) {
      return "number" === typeof ww ? yw(ww) : null
    }

    function QP() {
      const ww = new LP;
      return ww.supported = null !== (0, uP.d)("long-animation-frame", (Pw => {
        ww.push(function(ww) {
          const Pw = Array.from(ww.scripts);
          return [eP(ww.startTime), eP(ww.duration), eP(ww.blockingDuration), eP(ww.renderStart), eP(ww.styleAndLayoutStart), Math.max(0, Pw.length - jP), Pw.slice(0, jP).map((ww => {
            var Pw, Uw, Fw, Dw;
            return [String(null !== (Pw = ww.name) && void 0 !== Pw ? Pw : "").slice(0, 80), tP(ww.invoker), String(null !== (Uw = ww.invokerType) && void 0 !== Uw ? Uw : ""), KP(ww.sourceURL), String(null !== (Fw = ww.sourceFunctionName) && void 0 !== Fw ? Fw : "").slice(0, 120), null !== (Dw = ww.sourceCharPosition) && void 0 !== Dw ? Dw : null, eP(ww.startTime), eP(ww.executionStart), eP(ww.duration), eP(ww.forcedStyleAndLayoutDuration), eP(ww.pauseDuration)]
          }))]
        }(Pw))
      })), ww
    }
    const hP = 12e4,
      EP = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      ZP = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      gP = Cw(EP, "sub"),
      WP = Cw(EP, "done"),
      nP = Cw(ZP, "f"),
      sP = Cw(ZP, "done");
    class aP {
      constructor(ww, Pw, Uw, Fw, Dw) {
        this.gl = ww, this.clock = Uw, this.options = Dw, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.yt = (ww, Pw) => {
          this.fences.poll(ww, Pw), null !== this.until && ww >= this.until && this.endCapture()
        }, this.targetSwitch = ww => {
          if (null === this.until || ww !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const Pw = this.gl.pass;
          if (Pw.draws + Pw.clears + Pw.upBytes === 0 || ww.isContextLost()) return;
          const Uw = [null, this.segsThisFrame.length, yw(this.clock.now()), null, null, Pw.draws, Pw.newPipes, Pw.upBytes];
          this.fences.put(ww, Uw, sP) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(Uw), this.record.segs.push(Uw))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new PP(Pw), this.heartbeat = new DP(Uw, this.yt), ww.onTargetSwitch = this.targetSwitch, ww.onBigUpload = this.bigUpload;
        const uw = this.fences;
        this.record = {
          version: 1,
          segFences: Dw.segFences,
          get labelled() {
            return ww.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new vw(EP, 12e3),
          segs: new vw(ZP, 4e4),
          ups: ww.ups,
          pipes: ww.pipes,
          links: ww.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return uw.polls
            },
            get lateN() {
              return uw.lateDone
            },
            get skipped() {
              return uw.skipped
            }
          },
          loaf: Fw
        }
      }
      joined() {
        const ww = this.clock.now();
        this.record.joined.push(yw(ww)), this.setUntil(ww + hP), this.heartbeat.start(ww + hP)
      }
      view() {
        const ww = this.clock.now();
        this.record.view = yw(ww), this.framesSinceView = 0, null !== this.until && (this.setUntil(ww + 25e3), this.heartbeat.stopAt(ww + 25e3))
      }
      frame(ww, Pw) {
        const Uw = this.gl.takeFrame(),
          Dw = this.gl.main,
          uw = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const jw = ww.headerWord(Fw.J.FrameIndex);
        for (const Fw of uw) Fw[nP] = jw;
        if (null === this.until) return void this.gl.resetPass();
        const pw = ww.headerWord(Fw.J.Pacing) & Fw.hb.AheadMask,
          ow = [jw, yw(Pw), null, null, null, Uw.draws, Uw.binds, Uw.newPipes, Uw.upCalls];
        ow.push(Uw.upBytes, Uw.allocBytes, Uw.readbacks, this.gl.linksPending, pw);
        if ((Uw.draws + Uw.clears + Uw.upCalls + Uw.binds > 0 || this.uploadOwed) && null !== Dw && !Dw.isContextLost()) {
          const ww = yw(this.clock.now());
          this.fences.put(Dw, ow, WP) && (ow[gP] = ww, this.lastFenced = ow, Uw.flushes > 0 && this.options.flush(Dw))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(ow)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(ww) {
        this.until = ww, this.record.until = yw(ww)
      }
      watched() {
        if (null === this.watchedNow) {
          const ww = null !== this.framesSinceView && this.framesSinceView < 300,
            Pw = this.lastFenced,
            Uw = null === Pw || void 0 === Pw ? void 0 : Pw[gP],
            Fw = null !== Pw && null === Pw[WP] && "number" === typeof Uw && this.clock.now() - Uw >= 100;
          this.watchedNow = ww || Fw
        }
        return this.watchedNow
      }
    }
    let AP = null;

    function lP() {
      if (null !== AP) return AP;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, uw.i)().stallLabels = "1";
      const ww = WebGL2RenderingContext.prototype,
        Pw = (Uw = ww.fenceSync, ww => Reflect.apply(Uw, ww, [wP, 0]));
      var Uw;
      const Fw = {
          flush: UP(ww.flush),
          segFences: "0" !== (0, Dw.k)("stallSegs")
        },
        jw = new Nw;
      jw.install(ww);
      const pw = {
        now: () => performance.now(),
        setTimeout: (ww, Pw) => window.setTimeout(ww, Pw),
        clearTimeout: ww => {
          window.clearTimeout(ww)
        }
      };
      return AP = new aP(jw, Pw, pw, QP(), Fw), window.bloxdStall = AP.record, AP
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);