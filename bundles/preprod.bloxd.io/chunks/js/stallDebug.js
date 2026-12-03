export const id = 72;
export const ids = [72];
export const modules = {
  6267: (II, RI, sI) => {
    sI.d(RI, {
      A: () => bI,
      E: () => xI,
      G: () => pI,
      H: () => EI,
      I: () => TI,
      L: () => wI,
      P: () => kI,
      b: () => MI,
      c: () => OI,
      e: () => lI,
      f: () => WI,
      g: () => qI,
      h: () => gI,
      k: () => AI,
      m: () => cI,
      q: () => QI,
      r: () => zI,
      t: () => XI,
      x: () => eI,
      z: () => JI
    });
    const WI = {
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
      QI = "_vs2fs_location0";

    function TI(II) {
      return II.replace(`\nvec3 ${QI} = vec3(0);\n`, `\nout vec3 ${QI};\n`)
    }
    const eI = 0,
      gI = 4,
      MI = 6,
      OI = [0, 1, 2, 0, 2, 3],
      lI = 2048,
      AI = 4,
      cI = 256,
      zI = 64,
      JI = 268435456,
      qI = 65536,
      XI = /^#version [^\n]*\/\/ program (\S+)$/m;

    function wI(II) {
      return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
    }
    const EI = [],
      kI = new WeakMap,
      bI = new WeakMap,
      xI = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let SI = 1;
    const HI = new WeakMap;

    function pI(II) {
      if (null === II) return 0;
      let RI = HI.get(II);
      return void 0 === RI && (RI = SI++, HI.set(II, RI)), RI
    }
  },
  6271: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI,
      f: () => TI,
      j: () => eI,
      k: () => gI
    });
    var WI = sI(6280);
    const QI = 20,
      TI = 24,
      eI = Reflect.apply;

    function gI(II, RI, sI) {
      if (!II) return;
      const QI = II[RI];
      if ("function" === typeof QI) {
        const TI = sI(QI);
        II[RI] = TI, (0, WI.A)(TI, QI)
      }
    }
  },
  57471: (II, RI, sI) => {
    sI.d(RI, {
      startStallDebug: () => SR
    });
    var WI = sI(6453),
      QI = sI(4371),
      TI = sI(6011),
      eI = sI(6267),
      gI = sI(6271);
    const MI = 5121,
      OI = 5120,
      lI = 5125,
      AI = 5124,
      cI = 5126,
      zI = 32819,
      JI = 32820,
      qI = 33635,
      XI = 33640,
      wI = 35899,
      EI = 35902,
      kI = 34042,
      bI = 36269,
      xI = 33319,
      SI = 33320,
      HI = 6410,
      pI = 6407,
      vI = 36248,
      KI = 6408,
      rI = 36249,
      dI = new Map([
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

    function jI(II, RI) {
      switch (RI) {
        case zI:
        case JI:
        case qI:
          return 2;
        case XI:
        case wI:
        case EI:
        case kI:
          return 4;
        case bI:
          return 8
      }
      return (RI === MI || RI === OI ? 1 : RI === cI || RI === lI || RI === AI ? 4 : 2) * function(II) {
        switch (II) {
          case xI:
          case SI:
          case HI:
            return 2;
          case pI:
          case vI:
            return 3;
          case KI:
          case rI:
            return 4;
          default:
            return 1
        }
      }(II)
    }

    function nI(II) {
      var RI;
      return null !== (RI = dI.get(II)) && void 0 !== RI ? RI : 4
    }

    function ZI(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        TI = 0;
      for (let eI = 0; eI < Math.max(1, RI); eI++) TI += Math.max(1, sI >> eI) * Math.max(1, WI >> eI) * QI;
      return TI * nI(II)
    }

    function LI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (II instanceof ArrayBuffer) return II.byteLength;
      if (!ArrayBuffer.isView(II)) return 0;
      const WI = "BYTES_PER_ELEMENT" in II ? II.BYTES_PER_ELEMENT : 1,
        QI = II.byteLength / WI,
        TI = sI > 0 ? sI : QI - RI;
      return Math.max(0, TI) * WI
    }

    function CI(II) {
      return "number" === typeof II ? II : 0
    }

    function FI(II, RI, sI, WI, QI) {
      var TI, eI, gI;
      const MI = function(II) {
          var RI, sI, WI, QI, TI, eI, gI, MI;
          if ("object" !== typeof II || null === II || ArrayBuffer.isView(II)) return null;
          const OI = null !== (RI = null === (sI = II.constructor) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : "image",
            lI = II,
            AI = null !== (WI = null !== (QI = null !== (TI = lI.naturalWidth) && void 0 !== TI ? TI : lI.videoWidth) && void 0 !== QI ? QI : lI.displayWidth) && void 0 !== WI ? WI : lI.width,
            cI = null !== (eI = null !== (gI = null !== (MI = lI.naturalHeight) && void 0 !== MI ? MI : lI.videoHeight) && void 0 !== gI ? gI : lI.displayHeight) && void 0 !== eI ? eI : lI.height;
          return "number" !== typeof AI || "number" !== typeof cI ? null : {
            kind: OI,
            width: AI,
            height: cI
          }
        }(II),
        OI = "number" === typeof WI ? WI : null !== (TI = null === MI || void 0 === MI ? void 0 : MI.width) && void 0 !== TI ? TI : 0,
        lI = "number" === typeof QI ? QI : null !== (eI = null === MI || void 0 === MI ? void 0 : MI.height) && void 0 !== eI ? eI : 0;
      return {
        bytes: OI * lI * jI(CI(RI), CI(sI)),
        alloc: 0,
        w: OI,
        h: lI,
        kind: null !== (gI = null === MI || void 0 === MI ? void 0 : MI.kind) && void 0 !== gI ? gI : "image"
      }
    }

    function iI(II, RI, sI, WI, QI, TI) {
      const eI = CI(RI),
        gI = CI(sI),
        MI = eI * gI * Math.max(1, CI(WI)) * jI(CI(QI), CI(TI));
      return null === II || void 0 === II ? {
        bytes: 0,
        alloc: MI,
        w: eI,
        h: gI,
        kind: ""
      } : "number" === typeof II ? {
        bytes: MI,
        alloc: 0,
        w: eI,
        h: gI,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(II) ? {
        bytes: MI,
        alloc: 0,
        w: eI,
        h: gI,
        kind: ""
      } : FI(II, QI, TI, eI, gI)
    }

    function mI(II, RI, sI) {
      return {
        bytes: "number" === typeof II ? II : LI(II),
        alloc: 0,
        w: CI(RI),
        h: CI(sI),
        kind: "compressed"
      }
    }

    function VI(II, RI, sI, WI) {
      return {
        bytes: LI(II, CI(sI), CI(WI)),
        alloc: RI,
        w: null,
        h: null,
        kind: ""
      }
    }
    class DI {
      constructor(II, RI) {
        this.cols = II, this.max = RI, this.rows = [], this.dropped = 0
      }
      push(II) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(II), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function BI(II, RI) {
      return II.indexOf(RI)
    }

    function tI(II) {
      return Math.round(10 * II) / 10
    }
    const fI = 5e3,
      YI = ["at", "tag", "AA", "w", "h", "bytes", "callMs"],
      UI = ["at", "key", "pipe"],
      GI = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      uI = BI(GI, "read"),
      NI = BI(GI, "statusMs"),
      aI = BI(GI, "drawnBefore"),
      oI = BI(GI, "firstDrawAt");
    class PI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = II, this.frame = {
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
        }, this.ups = new DI(YI, fI), this.pipes = new DI(UI, fI), this.links = new DI(GI, fI), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(II) {
        return null === this.main || II === this.main
      }
      takeFrame() {
        const II = this.frame;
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
        }, II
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
      install(II) {
        const RI = (RI, sI) => {
          yI(II, RI, ((II, RI, WI) => (this.counted(II) && sI(II, RI), (0, gI.j)(WI, II, RI))))
        };
        yI(II, "fenceSync", ((II, RI, sI) => (this.main = II, (0, gI.j)(sI, II, RI))));
        for (const sI of ["createTexture", "createBuffer"]) yI(II, sI, ((II, RI, sI) => {
          var WI;
          const QI = (0, gI.j)(sI, II, RI),
            TI = null === (WI = window.bloxdRenderDebug) || void 0 === WI ? void 0 : WI.stallLabel;
          return null !== QI && "object" === typeof QI && TI && (this.labels.set(QI, TI), this.labelled++), QI
        }));
        RI("activeTexture", ((II, RI) => {
          let [sI] = RI;
          this.unit = sI - eI.f.TEXTURE0
        })), RI("bindTexture", ((II, RI) => {
          let [sI, WI] = RI;
          this.frame.binds++, this.textures.set(65536 * this.unit + sI, WI)
        }));
        for (const sI of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) RI(sI, ((II, RI) => {
          this.frame.binds++;
          const WI = "bindBuffer" === sI ? RI[1] : RI[2];
          RI[0] === eI.f.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = WI : this.elements.set(this.vao, WI) : this.buffers.set(RI[0], WI)
        }));
        RI("bindVertexArray", ((II, RI) => {
          let [sI] = RI;
          this.frame.binds++, this.vao = null !== sI && void 0 !== sI ? sI : null
        })), RI("bindSampler", (() => {
          this.frame.binds++
        })), RI("useProgram", ((II, RI) => {
          let [sI] = RI;
          this.frame.binds++, this.program = null !== sI && void 0 !== sI ? sI : null
        })), RI("bindFramebuffer", ((II, RI) => {
          let [sI, WI] = RI;
          if (this.frame.binds++, sI !== eI.f.FRAMEBUFFER && sI !== eI.f.DRAW_FRAMEBUFFER) return;
          const QI = null !== WI && void 0 !== WI ? WI : null;
          var TI;
          QI !== this.drawTarget && (null === (TI = this.onTargetSwitch) || void 0 === TI || TI.call(this, II));
          this.drawTarget = QI
        }));
        for (const sI of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) RI(sI, (() => {
          this.draw()
        }));
        for (const sI of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) RI(sI, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        RI("flush", (() => {
          this.frame.flushes++
        }));
        for (const sI of ["readPixels", "getBufferSubData"]) RI(sI, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(RI), this.installUploads(II), this.installLinks(II, RI), yI(II, "getExtension", ((II, RI, sI) => {
          const WI = (0, gI.j)(sI, II, RI);
          return "WEBGL_multi_draw" === RI[0] && null !== WI && "object" === typeof WI && this.wrapMultiDraw(II, WI), WI
        }))
      }
      draw() {
        var II, RI;
        this.frame.draws++, this.pass.draws++;
        const sI = this.program;
        if (null === sI || this.drawn.has(sI)) return;
        this.drawn.add(sI), this.frame.newPipes++, this.pass.newPipes++;
        const WI = tI(this.now()),
          QI = this.programs.get(sI);
        null !== QI && void 0 !== QI && QI.link && null === QI.link[oI] && (QI.link[oI] = WI), this.pipes.push([WI, null !== (II = null === QI || void 0 === QI ? void 0 : QI.name) && void 0 !== II ? II : "?", null !== (RI = null === QI || void 0 === QI ? void 0 : QI.id) && void 0 !== RI ? RI : 0])
      }
      wrapMultiDraw(II, RI) {
        var sI = this;
        const WI = RI;
        if (!WI.bloxdStall) {
          WI.bloxdStall = !0;
          for (const QI of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const TI = WI[QI];
            "function" === typeof TI && (WI[QI] = function() {
              sI.counted(II) && sI.draw();
              for (var WI = arguments.length, QI = new Array(WI), eI = 0; eI < WI; eI++) QI[eI] = arguments[eI];
              return (0, gI.j)(TI, RI, QI)
            })
          }
        }
      }
      installAllocations(II) {
        II("texStorage2D", ((II, RI) => {
          const [, sI, WI, QI, TI] = RI;
          this.frame.allocBytes += ZI(WI, sI, QI, TI)
        })), II("texStorage3D", ((II, RI) => {
          const [, sI, WI, QI, TI, eI] = RI;
          this.frame.allocBytes += ZI(WI, sI, QI, TI, eI)
        })), II("renderbufferStorage", ((II, RI) => {
          const [, sI, WI, QI] = RI;
          this.frame.allocBytes += WI * QI * nI(sI)
        })), II("renderbufferStorageMultisample", ((II, RI) => {
          const [, sI, WI, QI, TI] = RI;
          this.frame.allocBytes += Math.max(1, sI) * QI * TI * nI(WI)
        }))
      }
      installUploads(II) {
        const RI = (RI, sI) => {
          yI(II, RI, ((II, WI, QI) => {
            if (!this.counted(II)) return (0, gI.j)(QI, II, WI);
            const TI = this.now(),
              eI = (0, gI.j)(QI, II, WI);
            return this.uploaded(RI, WI, sI(WI), TI, this.now() - TI), eI
          }))
        };
        RI("texImage2D", (II => 6 === II.length ? FI(II[5], II[3], II[4]) : iI(II[8], II[3], II[4], 1, II[6], II[7]))), RI("texSubImage2D", (II => 7 === II.length ? FI(II[6], II[4], II[5]) : iI(II[8], II[4], II[5], 1, II[6], II[7]))), RI("texImage3D", (II => iI(II[9], II[3], II[4], II[5], II[7], II[8]))), RI("texSubImage3D", (II => iI(II[10], II[5], II[6], II[7], II[8], II[9]))), RI("compressedTexImage2D", (II => mI(II[6], II[3], II[4]))), RI("compressedTexSubImage2D", (II => mI(II[7], II[4], II[5]))), RI("bufferData", (II => "number" === typeof II[1] ? VI(0, II[1]) : VI(II[1], 0, II[3], II[4]))), RI("bufferSubData", (II => VI(II[2], 0, II[3], II[4])))
      }
      uploaded(II, RI, sI, WI, QI) {
        if (this.frame.allocBytes += sI.alloc, 0 !== sI.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += sI.bytes, this.pass.upBytes += sI.bytes, sI.bytes >= 65536 || QI >= 10) {
            const TI = this.tagOf(II, RI[0]);
            this.ups.push([tI(WI), TI, sI.kind ? `${II}:${sI.kind}` : II, sI.w, sI.h, sI.bytes, tI(QI)])
          }
          var TI;
          if (sI.bytes >= 1048576) null === (TI = this.onBigUpload) || void 0 === TI || TI.call(this)
        }
      }
      tagOf(II, RI) {
        let sI;
        if (II.startsWith("buffer")) sI = RI !== eI.f.ELEMENT_ARRAY_BUFFER ? this.buffers.get(RI) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const II = RI > eI.f.TEXTURE_CUBE_MAP && RI <= eI.f.TEXTURE_CUBE_MAP + 7 ? eI.f.TEXTURE_CUBE_MAP : RI;
          sI = this.textures.get(65536 * this.unit + II)
        }
        return sI && this.labels.get(sI) || "?"
      }
      installLinks(II, RI) {
        RI("shaderSource", ((II, RI) => {
          let [sI, WI] = RI;
          "string" === typeof WI && this.sources.set(sI, WI)
        })), RI("attachShader", ((II, RI) => {
          var sI;
          let [WI, QI] = RI;
          const TI = null !== (sI = this.attached.get(WI)) && void 0 !== sI ? sI : [];
          TI.push(QI), this.attached.set(WI, TI)
        })), RI("linkProgram", ((II, RI) => {
          var sI;
          let [WI] = RI;
          const QI = null !== (sI = this.programs.get(WI)) && void 0 !== sI ? sI : {
            id: this.nextProgram++,
            name: this.nameOf(WI),
            link: null
          };
          this.programs.set(WI, QI), QI.link && null === QI.link[uI] && this.linksPending--, QI.link = [QI.id, QI.name, tI(this.now()), null, null, 0, null], this.linksPending++, this.links.push(QI.link)
        })), yI(II, "getProgramParameter", ((II, RI, sI) => {
          var WI;
          const QI = RI[1] === eI.f.LINK_STATUS && this.counted(II) ? this.programs.get(RI[0]) : void 0;
          if (null !== (null === QI || void 0 === QI || null === (WI = QI.link) || void 0 === WI ? void 0 : WI[uI])) return (0, gI.j)(sI, II, RI);
          const TI = this.now(),
            MI = (0, gI.j)(sI, II, RI),
            OI = this.now(),
            lI = QI.link;
          return lI[uI] = tI(OI), lI[NI] = tI(OI - TI), lI[aI] = null === lI[oI] ? 0 : 1, this.linksPending--, MI
        }))
      }
      nameOf(II) {
        for (const QI of null !== (RI = this.attached.get(II)) && void 0 !== RI ? RI : []) {
          var RI, sI, WI;
          const II = null === (sI = eI.t.exec(null !== (WI = this.sources.get(QI)) && void 0 !== WI ? WI : "")) || void 0 === sI ? void 0 : sI[1];
          if (II) return II
        }
        return "?"
      }
    }

    function yI(II, RI, sI) {
      (0, gI.k)(II, RI, (II => function() {
        for (var RI = arguments.length, WI = new Array(RI), QI = 0; QI < RI; QI++) WI[QI] = arguments[QI];
        return sI(this, WI, II)
      }))
    }
    const hI = 37143;
    class IR {
      constructor(II) {
        this.fenceSync = II, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(II, RI, sI) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const WI = this.fenceSync(II);
        return null === WI ? (this.skipped++, !1) : (this.pending.push({
          gl: II,
          sync: WI,
          row: RI,
          doneCol: sI
        }), !0)
      }
      poll(II, RI) {
        if (0 === this.pending.length) return;
        this.polls++;
        const sI = null === RI || II - RI > 8;
        let WI = 0;
        for (const QI of this.pending) {
          if (QI.gl.isContextLost()) {
            WI++;
            continue
          }
          const RI = QI.gl.getSyncParameter(QI.sync, 37140);
          if (37144 === RI) break;
          37145 === RI ? (QI.row[QI.doneCol] = tI(II), QI.row[QI.doneCol + 1] = sI ? 1 : 0, sI && this.lateDone++, QI.gl.deleteSync(QI.sync), WI++) : (QI.row[QI.doneCol + 1] = -1, WI++)
        }
        this.pending.splice(0, WI)
      }
      dropAll() {
        for (const II of this.pending) II.gl.isContextLost() || II.gl.deleteSync(II.sync);
        this.pending.length = 0
      }
    }

    function RR(II) {
      return RI => {
        Reflect.apply(II, RI, [])
      }
    }
    const sR = ["due", "ran", "n"];
    class WR {
      constructor(II, RI) {
        this.clock = II, this.zk = RI, this.rows = new DI(sR, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.nA = () => {
          const II = this.clock.now();
          this.keep(this.due, II);
          const RI = this.lastRan;
          this.lastRan = II, this.zk(II, RI), II >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(II) {
        this.stopAtMs = II, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(II) {
        this.stopAtMs = II
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.nA, 4)
      }
      keep(II, RI) {
        const sI = RI - II <= 2;
        if (sI && null !== this.run) return this.run[1] = tI(RI), void this.run[2]++;
        const WI = [tI(II), tI(RI), 1];
        this.run = this.rows.push(WI) && sI ? WI : null
      }
    }
    var QR = sI(1661);
    const TR = 40,
      eR = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      gR = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class MR extends DI {
      constructor() {
        super(eR, 6e3), this.scriptCols = gR, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function OR(II) {
      const RI = String(null !== II && void 0 !== II ? II : ""),
        sI = RI.search(/[?#]/);
      return (sI < 0 ? RI : RI.slice(0, sI)).slice(0, 300)
    }

    function lR(II) {
      const RI = String(null !== II && void 0 !== II ? II : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(RI) ? OR(RI) : RI).slice(0, 200)
    }

    function AR(II) {
      return "number" === typeof II ? tI(II) : null
    }

    function cR() {
      const II = new MR;
      return II.supported = null !== (0, QR.c)("long-animation-frame", (RI => {
        II.push(function(II) {
          const RI = Array.from(II.scripts);
          return [AR(II.startTime), AR(II.duration), AR(II.blockingDuration), AR(II.renderStart), AR(II.styleAndLayoutStart), Math.max(0, RI.length - TR), RI.slice(0, TR).map((II => {
            var RI, sI, WI, QI;
            return [String(null !== (RI = II.name) && void 0 !== RI ? RI : "").slice(0, 80), lR(II.invoker), String(null !== (sI = II.invokerType) && void 0 !== sI ? sI : ""), OR(II.sourceURL), String(null !== (WI = II.sourceFunctionName) && void 0 !== WI ? WI : "").slice(0, 120), null !== (QI = II.sourceCharPosition) && void 0 !== QI ? QI : null, AR(II.startTime), AR(II.executionStart), AR(II.duration), AR(II.forcedStyleAndLayoutDuration), AR(II.pauseDuration)]
          }))]
        }(RI))
      })), II
    }
    const zR = 12e4,
      JR = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      qR = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      XR = BI(JR, "sub"),
      wR = BI(JR, "done"),
      ER = BI(qR, "f"),
      kR = BI(qR, "done");
    class bR {
      constructor(II, RI, sI, WI, QI) {
        this.gl = II, this.clock = sI, this.options = QI, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.nA = (II, RI) => {
          this.fences.poll(II, RI), null !== this.until && II >= this.until && this.endCapture()
        }, this.targetSwitch = II => {
          if (null === this.until || II !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const RI = this.gl.pass;
          if (RI.draws + RI.clears + RI.upBytes === 0 || II.isContextLost()) return;
          const sI = [null, this.segsThisFrame.length, tI(this.clock.now()), null, null, RI.draws, RI.newPipes, RI.upBytes];
          this.fences.put(II, sI, kR) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(sI), this.record.segs.push(sI))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new IR(RI), this.heartbeat = new WR(sI, this.nA), II.onTargetSwitch = this.targetSwitch, II.onBigUpload = this.bigUpload;
        const TI = this.fences;
        this.record = {
          version: 1,
          segFences: QI.segFences,
          get labelled() {
            return II.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new DI(JR, 12e3),
          segs: new DI(qR, 4e4),
          ups: II.ups,
          pipes: II.pipes,
          links: II.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return TI.polls
            },
            get lateN() {
              return TI.lateDone
            },
            get skipped() {
              return TI.skipped
            }
          },
          loaf: WI
        }
      }
      joined() {
        const II = this.clock.now();
        this.record.joined.push(tI(II)), this.setUntil(II + zR), this.heartbeat.start(II + zR)
      }
      view() {
        const II = this.clock.now();
        this.record.view = tI(II), this.framesSinceView = 0, null !== this.until && (this.setUntil(II + 25e3), this.heartbeat.stopAt(II + 25e3))
      }
      frame(II, RI) {
        const sI = this.gl.takeFrame(),
          QI = this.gl.main,
          TI = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const eI = II.headerWord(WI.I.FrameIndex);
        for (const WI of TI) WI[ER] = eI;
        if (null === this.until) return void this.gl.resetPass();
        const gI = II.headerWord(WI.I.Pacing) & WI._.AheadMask,
          MI = [eI, tI(RI), null, null, null, sI.draws, sI.binds, sI.newPipes, sI.upCalls];
        MI.push(sI.upBytes, sI.allocBytes, sI.readbacks, this.gl.linksPending, gI);
        if ((sI.draws + sI.clears + sI.upCalls + sI.binds > 0 || this.uploadOwed) && null !== QI && !QI.isContextLost()) {
          const II = tI(this.clock.now());
          this.fences.put(QI, MI, wR) && (MI[XR] = II, this.lastFenced = MI, sI.flushes > 0 && this.options.flush(QI))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(MI)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(II) {
        this.until = II, this.record.until = tI(II)
      }
      watched() {
        if (null === this.watchedNow) {
          const II = null !== this.framesSinceView && this.framesSinceView < 300,
            RI = this.lastFenced,
            sI = null === RI || void 0 === RI ? void 0 : RI[XR],
            WI = null !== RI && null === RI[wR] && "number" === typeof sI && this.clock.now() - sI >= 100;
          this.watchedNow = II || WI
        }
        return this.watchedNow
      }
    }
    let xR = null;

    function SR() {
      if (null !== xR) return xR;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, TI.h)().stallLabels = "1";
      const II = WebGL2RenderingContext.prototype,
        RI = (sI = II.fenceSync, II => Reflect.apply(sI, II, [hI, 0]));
      var sI;
      const WI = {
          flush: RR(II.flush),
          segFences: "0" !== (0, QI.s)("stallSegs")
        },
        eI = new PI;
      eI.install(II);
      const gI = {
        now: () => performance.now(),
        setTimeout: (II, RI) => window.setTimeout(II, RI),
        clearTimeout: II => {
          window.clearTimeout(II)
        }
      };
      return xR = new bR(eI, RI, gI, cR(), WI), window.bloxdStall = xR.record, xR
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);