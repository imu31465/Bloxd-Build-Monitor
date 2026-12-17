export const id = 79;
export const ids = [79];
export const modules = {
  7756: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => aU,
      C: () => pU,
      G: () => JU,
      K: () => HU,
      O: () => DU,
      P: () => SU,
      R: () => fU,
      T: () => OU,
      U: () => zU,
      V: () => tU,
      c: () => TU,
      d: () => wU,
      e: () => qU,
      g: () => nU,
      i: () => WU,
      l: () => KU,
      n: () => uU,
      r: () => AU,
      v: () => FU,
      y: () => lU
    });
    const nU = {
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
      FU = "_vs2fs_location0";

    function OU(UU) {
      return UU.replace(`\nvec3 ${FU} = vec3(0);\n`, `\nout vec3 ${FU};\n`)
    }
    const pU = 0,
      KU = 4,
      TU = 6,
      wU = [0, 1, 2, 0, 2, 3],
      qU = 2048,
      uU = 4,
      AU = 256,
      lU = 64,
      JU = 268435456,
      WU = 65536,
      aU = /^#version [^\n]*\/\/ program (\S+)$/m;

    function zU(UU) {
      return null === UU.name ? `#${UU.id}` : `#${UU.id} ${UU.name}`
    }
    const fU = [],
      tU = new WeakMap,
      HU = new WeakMap,
      DU = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let RU = 1;
    const LU = new WeakMap;

    function SU(UU) {
      if (null === UU) return 0;
      let jU = LU.get(UU);
      return void 0 === jU && (jU = RU++, LU.set(UU, jU)), jU
    }
  },
  7762: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU,
      h: () => OU,
      k: () => pU,
      n: () => KU
    });
    var nU = eU(7771);
    const FU = 20,
      OU = 24,
      pU = Reflect.apply;

    function KU(UU, jU, eU) {
      if (!UU) return;
      const FU = UU[jU];
      if ("function" === typeof FU) {
        const OU = eU(FU);
        UU[jU] = OU, (0, nU.n)(OU, FU)
      }
    }
  },
  56723: (UU, jU, eU) => {
    eU.d(jU, {
      startStallDebug: () => Rj
    });
    var nU = eU(7970),
      FU = eU(1731),
      OU = eU(7101),
      pU = eU(7756),
      KU = eU(7762);
    const TU = 5121,
      wU = 5120,
      qU = 5125,
      uU = 5124,
      AU = 5126,
      lU = 32819,
      JU = 32820,
      WU = 33635,
      aU = 33640,
      zU = 35899,
      fU = 35902,
      tU = 34042,
      HU = 36269,
      DU = 33319,
      RU = 33320,
      LU = 6410,
      SU = 6407,
      cU = 36248,
      NU = 6408,
      XU = 36249,
      oU = new Map([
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

    function EU(UU, jU) {
      switch (jU) {
        case lU:
        case JU:
        case WU:
          return 2;
        case aU:
        case zU:
        case fU:
        case tU:
          return 4;
        case HU:
          return 8
      }
      return (jU === TU || jU === wU ? 1 : jU === AU || jU === qU || jU === uU ? 4 : 2) * function(UU) {
        switch (UU) {
          case DU:
          case RU:
          case LU:
            return 2;
          case SU:
          case cU:
            return 3;
          case NU:
          case XU:
            return 4;
          default:
            return 1
        }
      }(UU)
    }

    function BU(UU) {
      var jU;
      return null !== (jU = oU.get(UU)) && void 0 !== jU ? jU : 4
    }

    function ZU(UU, jU, eU, nU) {
      let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        OU = 0;
      for (let pU = 0; pU < Math.max(1, jU); pU++) OU += Math.max(1, eU >> pU) * Math.max(1, nU >> pU) * FU;
      return OU * BU(UU)
    }

    function rU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (UU instanceof ArrayBuffer) return UU.byteLength;
      if (!ArrayBuffer.isView(UU)) return 0;
      const nU = "BYTES_PER_ELEMENT" in UU ? UU.BYTES_PER_ELEMENT : 1,
        FU = UU.byteLength / nU,
        OU = eU > 0 ? eU : FU - jU;
      return Math.max(0, OU) * nU
    }

    function YU(UU) {
      return "number" === typeof UU ? UU : 0
    }

    function IU(UU, jU, eU, nU, FU) {
      var OU, pU, KU;
      const TU = function(UU) {
          var jU, eU, nU, FU, OU, pU, KU, TU;
          if ("object" !== typeof UU || null === UU || ArrayBuffer.isView(UU)) return null;
          const wU = null !== (jU = null === (eU = UU.constructor) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : "image",
            qU = UU,
            uU = null !== (nU = null !== (FU = null !== (OU = qU.naturalWidth) && void 0 !== OU ? OU : qU.videoWidth) && void 0 !== FU ? FU : qU.displayWidth) && void 0 !== nU ? nU : qU.width,
            AU = null !== (pU = null !== (KU = null !== (TU = qU.naturalHeight) && void 0 !== TU ? TU : qU.videoHeight) && void 0 !== KU ? KU : qU.displayHeight) && void 0 !== pU ? pU : qU.height;
          return "number" !== typeof uU || "number" !== typeof AU ? null : {
            kind: wU,
            width: uU,
            height: AU
          }
        }(UU),
        wU = "number" === typeof nU ? nU : null !== (OU = null === TU || void 0 === TU ? void 0 : TU.width) && void 0 !== OU ? OU : 0,
        qU = "number" === typeof FU ? FU : null !== (pU = null === TU || void 0 === TU ? void 0 : TU.height) && void 0 !== pU ? pU : 0;
      return {
        bytes: wU * qU * EU(YU(jU), YU(eU)),
        alloc: 0,
        w: wU,
        h: qU,
        kind: null !== (KU = null === TU || void 0 === TU ? void 0 : TU.kind) && void 0 !== KU ? KU : "image"
      }
    }

    function GU(UU, jU, eU, nU, FU, OU) {
      const pU = YU(jU),
        KU = YU(eU),
        TU = pU * KU * Math.max(1, YU(nU)) * EU(YU(FU), YU(OU));
      return null === UU || void 0 === UU ? {
        bytes: 0,
        alloc: TU,
        w: pU,
        h: KU,
        kind: ""
      } : "number" === typeof UU ? {
        bytes: TU,
        alloc: 0,
        w: pU,
        h: KU,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(UU) ? {
        bytes: TU,
        alloc: 0,
        w: pU,
        h: KU,
        kind: ""
      } : IU(UU, FU, OU, pU, KU)
    }

    function hU(UU, jU, eU) {
      return {
        bytes: "number" === typeof UU ? UU : rU(UU),
        alloc: 0,
        w: YU(jU),
        h: YU(eU),
        kind: "compressed"
      }
    }

    function VU(UU, jU, eU, nU) {
      return {
        bytes: rU(UU, YU(eU), YU(nU)),
        alloc: jU,
        w: null,
        h: null,
        kind: ""
      }
    }
    class yU {
      constructor(UU, jU) {
        this.cols = UU, this.max = jU, this.rows = [], this.dropped = 0
      }
      push(UU) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(UU), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function iU(UU, jU) {
      return UU.indexOf(jU)
    }

    function gU(UU) {
      return Math.round(10 * UU) / 10
    }
    const QU = 5e3,
      CU = ["at", "tag", "tu", "w", "h", "bytes", "callMs"],
      mU = ["at", "key", "pipe"],
      kU = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      sU = iU(kU, "read"),
      bU = iU(kU, "statusMs"),
      MU = iU(kU, "drawnBefore"),
      xU = iU(kU, "firstDrawAt");
    class vU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = UU, this.frame = {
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
        }, this.ups = new yU(CU, QU), this.pipes = new yU(mU, QU), this.links = new yU(kU, QU), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(UU) {
        return null === this.main || UU === this.main
      }
      takeFrame() {
        const UU = this.frame;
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
        }, UU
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
      install(UU) {
        const jU = (jU, eU) => {
          PU(UU, jU, ((UU, jU, nU) => (this.counted(UU) && eU(UU, jU), (0, KU.k)(nU, UU, jU))))
        };
        PU(UU, "fenceSync", ((UU, jU, eU) => (this.main = UU, (0, KU.k)(eU, UU, jU))));
        for (const eU of ["createTexture", "createBuffer"]) PU(UU, eU, ((UU, jU, eU) => {
          var nU;
          const FU = (0, KU.k)(eU, UU, jU),
            OU = null === (nU = window.bloxdRenderDebug) || void 0 === nU ? void 0 : nU.stallLabel;
          return null !== FU && "object" === typeof FU && OU && (this.labels.set(FU, OU), this.labelled++), FU
        }));
        jU("activeTexture", ((UU, jU) => {
          let [eU] = jU;
          this.unit = eU - pU.g.TEXTURE0
        })), jU("bindTexture", ((UU, jU) => {
          let [eU, nU] = jU;
          this.frame.binds++, this.textures.set(65536 * this.unit + eU, nU)
        }));
        for (const eU of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) jU(eU, ((UU, jU) => {
          this.frame.binds++;
          const nU = "bindBuffer" === eU ? jU[1] : jU[2];
          jU[0] === pU.g.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = nU : this.elements.set(this.vao, nU) : this.buffers.set(jU[0], nU)
        }));
        jU("bindVertexArray", ((UU, jU) => {
          let [eU] = jU;
          this.frame.binds++, this.vao = null !== eU && void 0 !== eU ? eU : null
        })), jU("bindSampler", (() => {
          this.frame.binds++
        })), jU("useProgram", ((UU, jU) => {
          let [eU] = jU;
          this.frame.binds++, this.program = null !== eU && void 0 !== eU ? eU : null
        })), jU("bindFramebuffer", ((UU, jU) => {
          let [eU, nU] = jU;
          if (this.frame.binds++, eU !== pU.g.FRAMEBUFFER && eU !== pU.g.DRAW_FRAMEBUFFER) return;
          const FU = null !== nU && void 0 !== nU ? nU : null;
          var OU;
          FU !== this.drawTarget && (null === (OU = this.onTargetSwitch) || void 0 === OU || OU.call(this, UU));
          this.drawTarget = FU
        }));
        for (const eU of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) jU(eU, (() => {
          this.draw()
        }));
        for (const eU of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) jU(eU, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        jU("flush", (() => {
          this.frame.flushes++
        }));
        for (const eU of ["readPixels", "getBufferSubData"]) jU(eU, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(jU), this.installUploads(UU), this.installLinks(UU, jU), PU(UU, "getExtension", ((UU, jU, eU) => {
          const nU = (0, KU.k)(eU, UU, jU);
          return "WEBGL_multi_draw" === jU[0] && null !== nU && "object" === typeof nU && this.wrapMultiDraw(UU, nU), nU
        }))
      }
      draw() {
        var UU, jU;
        this.frame.draws++, this.pass.draws++;
        const eU = this.program;
        if (null === eU || this.drawn.has(eU)) return;
        this.drawn.add(eU), this.frame.newPipes++, this.pass.newPipes++;
        const nU = gU(this.now()),
          FU = this.programs.get(eU);
        null !== FU && void 0 !== FU && FU.link && null === FU.link[xU] && (FU.link[xU] = nU), this.pipes.push([nU, null !== (UU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== UU ? UU : "?", null !== (jU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== jU ? jU : 0])
      }
      wrapMultiDraw(UU, jU) {
        var eU = this;
        const nU = jU;
        if (!nU.bloxdStall) {
          nU.bloxdStall = !0;
          for (const FU of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const OU = nU[FU];
            "function" === typeof OU && (nU[FU] = function() {
              eU.counted(UU) && eU.draw();
              for (var nU = arguments.length, FU = new Array(nU), pU = 0; pU < nU; pU++) FU[pU] = arguments[pU];
              return (0, KU.k)(OU, jU, FU)
            })
          }
        }
      }
      installAllocations(UU) {
        UU("texStorage2D", ((UU, jU) => {
          const [, eU, nU, FU, OU] = jU;
          this.frame.allocBytes += ZU(nU, eU, FU, OU)
        })), UU("texStorage3D", ((UU, jU) => {
          const [, eU, nU, FU, OU, pU] = jU;
          this.frame.allocBytes += ZU(nU, eU, FU, OU, pU)
        })), UU("renderbufferStorage", ((UU, jU) => {
          const [, eU, nU, FU] = jU;
          this.frame.allocBytes += nU * FU * BU(eU)
        })), UU("renderbufferStorageMultisample", ((UU, jU) => {
          const [, eU, nU, FU, OU] = jU;
          this.frame.allocBytes += Math.max(1, eU) * FU * OU * BU(nU)
        }))
      }
      installUploads(UU) {
        const jU = (jU, eU) => {
          PU(UU, jU, ((UU, nU, FU) => {
            if (!this.counted(UU)) return (0, KU.k)(FU, UU, nU);
            const OU = this.now(),
              pU = (0, KU.k)(FU, UU, nU);
            return this.uploaded(jU, nU, eU(nU), OU, this.now() - OU), pU
          }))
        };
        jU("texImage2D", (UU => 6 === UU.length ? IU(UU[5], UU[3], UU[4]) : GU(UU[8], UU[3], UU[4], 1, UU[6], UU[7]))), jU("texSubImage2D", (UU => 7 === UU.length ? IU(UU[6], UU[4], UU[5]) : GU(UU[8], UU[4], UU[5], 1, UU[6], UU[7]))), jU("texImage3D", (UU => GU(UU[9], UU[3], UU[4], UU[5], UU[7], UU[8]))), jU("texSubImage3D", (UU => GU(UU[10], UU[5], UU[6], UU[7], UU[8], UU[9]))), jU("compressedTexImage2D", (UU => hU(UU[6], UU[3], UU[4]))), jU("compressedTexSubImage2D", (UU => hU(UU[7], UU[4], UU[5]))), jU("bufferData", (UU => "number" === typeof UU[1] ? VU(0, UU[1]) : VU(UU[1], 0, UU[3], UU[4]))), jU("bufferSubData", (UU => VU(UU[2], 0, UU[3], UU[4])))
      }
      uploaded(UU, jU, eU, nU, FU) {
        if (this.frame.allocBytes += eU.alloc, 0 !== eU.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += eU.bytes, this.pass.upBytes += eU.bytes, eU.bytes >= 65536 || FU >= 10) {
            const OU = this.tagOf(UU, jU[0]);
            this.ups.push([gU(nU), OU, eU.kind ? `${UU}:${eU.kind}` : UU, eU.w, eU.h, eU.bytes, gU(FU)])
          }
          var OU;
          if (eU.bytes >= 1048576) null === (OU = this.onBigUpload) || void 0 === OU || OU.call(this)
        }
      }
      tagOf(UU, jU) {
        let eU;
        if (UU.startsWith("buffer")) eU = jU !== pU.g.ELEMENT_ARRAY_BUFFER ? this.buffers.get(jU) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const UU = jU > pU.g.TEXTURE_CUBE_MAP && jU <= pU.g.TEXTURE_CUBE_MAP + 7 ? pU.g.TEXTURE_CUBE_MAP : jU;
          eU = this.textures.get(65536 * this.unit + UU)
        }
        return eU && this.labels.get(eU) || "?"
      }
      installLinks(UU, jU) {
        jU("shaderSource", ((UU, jU) => {
          let [eU, nU] = jU;
          "string" === typeof nU && this.sources.set(eU, nU)
        })), jU("attachShader", ((UU, jU) => {
          var eU;
          let [nU, FU] = jU;
          const OU = null !== (eU = this.attached.get(nU)) && void 0 !== eU ? eU : [];
          OU.push(FU), this.attached.set(nU, OU)
        })), jU("linkProgram", ((UU, jU) => {
          var eU;
          let [nU] = jU;
          const FU = null !== (eU = this.programs.get(nU)) && void 0 !== eU ? eU : {
            id: this.nextProgram++,
            name: this.nameOf(nU),
            link: null
          };
          this.programs.set(nU, FU), FU.link && null === FU.link[sU] && this.linksPending--, FU.link = [FU.id, FU.name, gU(this.now()), null, null, 0, null], this.linksPending++, this.links.push(FU.link)
        })), PU(UU, "getProgramParameter", ((UU, jU, eU) => {
          var nU;
          const FU = jU[1] === pU.g.LINK_STATUS && this.counted(UU) ? this.programs.get(jU[0]) : void 0;
          if (null !== (null === FU || void 0 === FU || null === (nU = FU.link) || void 0 === nU ? void 0 : nU[sU])) return (0, KU.k)(eU, UU, jU);
          const OU = this.now(),
            TU = (0, KU.k)(eU, UU, jU),
            wU = this.now(),
            qU = FU.link;
          return qU[sU] = gU(wU), qU[bU] = gU(wU - OU), qU[MU] = null === qU[xU] ? 0 : 1, this.linksPending--, TU
        }))
      }
      nameOf(UU) {
        for (const FU of null !== (jU = this.attached.get(UU)) && void 0 !== jU ? jU : []) {
          var jU, eU, nU;
          const UU = null === (eU = pU.B.exec(null !== (nU = this.sources.get(FU)) && void 0 !== nU ? nU : "")) || void 0 === eU ? void 0 : eU[1];
          if (UU) return UU
        }
        return "?"
      }
    }

    function PU(UU, jU, eU) {
      (0, KU.n)(UU, jU, (UU => function() {
        for (var jU = arguments.length, nU = new Array(jU), FU = 0; FU < jU; FU++) nU[FU] = arguments[FU];
        return eU(this, nU, UU)
      }))
    }
    const dU = 37143;
    class Uj {
      constructor(UU) {
        this.fenceSync = UU, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(UU, jU, eU) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const nU = this.fenceSync(UU);
        return null === nU ? (this.skipped++, !1) : (this.pending.push({
          gl: UU,
          sync: nU,
          row: jU,
          doneCol: eU
        }), !0)
      }
      poll(UU, jU) {
        if (0 === this.pending.length) return;
        this.polls++;
        const eU = null === jU || UU - jU > 8;
        let nU = 0;
        for (const FU of this.pending) {
          if (FU.gl.isContextLost()) {
            nU++;
            continue
          }
          const jU = FU.gl.getSyncParameter(FU.sync, 37140);
          if (37144 === jU) break;
          37145 === jU ? (FU.row[FU.doneCol] = gU(UU), FU.row[FU.doneCol + 1] = eU ? 1 : 0, eU && this.lateDone++, FU.gl.deleteSync(FU.sync), nU++) : (FU.row[FU.doneCol + 1] = -1, nU++)
        }
        this.pending.splice(0, nU)
      }
      dropAll() {
        for (const UU of this.pending) UU.gl.isContextLost() || UU.gl.deleteSync(UU.sync);
        this.pending.length = 0
      }
    }

    function jj(UU) {
      return jU => {
        Reflect.apply(UU, jU, [])
      }
    }
    const ej = ["due", "ran", "n"];
    class nj {
      constructor(UU, jU) {
        this.clock = UU, this.PD = jU, this.rows = new yU(ej, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.yu = () => {
          const UU = this.clock.now();
          this.keep(this.due, UU);
          const jU = this.lastRan;
          this.lastRan = UU, this.PD(UU, jU), UU >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(UU) {
        this.stopAtMs = UU, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(UU) {
        this.stopAtMs = UU
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.yu, 4)
      }
      keep(UU, jU) {
        const eU = jU - UU <= 2;
        if (eU && null !== this.run) return this.run[1] = gU(jU), void this.run[2]++;
        const nU = [gU(UU), gU(jU), 1];
        this.run = this.rows.push(nU) && eU ? nU : null
      }
    }
    var Fj = eU(1752);
    const Oj = 40,
      pj = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Kj = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Tj extends yU {
      constructor() {
        super(pj, 6e3), this.scriptCols = Kj, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function wj(UU) {
      const jU = String(null !== UU && void 0 !== UU ? UU : ""),
        eU = jU.search(/[?#]/);
      return (eU < 0 ? jU : jU.slice(0, eU)).slice(0, 300)
    }

    function qj(UU) {
      const jU = String(null !== UU && void 0 !== UU ? UU : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(jU) ? wj(jU) : jU).slice(0, 200)
    }

    function uj(UU) {
      return "number" === typeof UU ? gU(UU) : null
    }

    function Aj() {
      const UU = new Tj;
      return UU.supported = null !== (0, Fj.e)("long-animation-frame", (jU => {
        UU.push(function(UU) {
          const jU = Array.from(UU.scripts);
          return [uj(UU.startTime), uj(UU.duration), uj(UU.blockingDuration), uj(UU.renderStart), uj(UU.styleAndLayoutStart), Math.max(0, jU.length - Oj), jU.slice(0, Oj).map((UU => {
            var jU, eU, nU, FU;
            return [String(null !== (jU = UU.name) && void 0 !== jU ? jU : "").slice(0, 80), qj(UU.invoker), String(null !== (eU = UU.invokerType) && void 0 !== eU ? eU : ""), wj(UU.sourceURL), String(null !== (nU = UU.sourceFunctionName) && void 0 !== nU ? nU : "").slice(0, 120), null !== (FU = UU.sourceCharPosition) && void 0 !== FU ? FU : null, uj(UU.startTime), uj(UU.executionStart), uj(UU.duration), uj(UU.forcedStyleAndLayoutDuration), uj(UU.pauseDuration)]
          }))]
        }(jU))
      })), UU
    }
    const lj = 12e4,
      Jj = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Wj = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      aj = iU(Jj, "sub"),
      zj = iU(Jj, "done"),
      fj = iU(Wj, "f"),
      tj = iU(Wj, "done");
    class Hj {
      constructor(UU, jU, eU, nU, FU) {
        this.gl = UU, this.clock = eU, this.options = FU, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.yu = (UU, jU) => {
          this.fences.poll(UU, jU), null !== this.until && UU >= this.until && this.endCapture()
        }, this.targetSwitch = UU => {
          if (null === this.until || UU !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const jU = this.gl.pass;
          if (jU.draws + jU.clears + jU.upBytes === 0 || UU.isContextLost()) return;
          const eU = [null, this.segsThisFrame.length, gU(this.clock.now()), null, null, jU.draws, jU.newPipes, jU.upBytes];
          this.fences.put(UU, eU, tj) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(eU), this.record.segs.push(eU))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Uj(jU), this.heartbeat = new nj(eU, this.yu), UU.onTargetSwitch = this.targetSwitch, UU.onBigUpload = this.bigUpload;
        const OU = this.fences;
        this.record = {
          version: 1,
          segFences: FU.segFences,
          get labelled() {
            return UU.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new yU(Jj, 12e3),
          segs: new yU(Wj, 4e4),
          ups: UU.ups,
          pipes: UU.pipes,
          links: UU.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return OU.polls
            },
            get lateN() {
              return OU.lateDone
            },
            get skipped() {
              return OU.skipped
            }
          },
          loaf: nU
        }
      }
      joined() {
        const UU = this.clock.now();
        this.record.joined.push(gU(UU)), this.setUntil(UU + lj), this.heartbeat.start(UU + lj)
      }
      view() {
        const UU = this.clock.now();
        this.record.view = gU(UU), this.framesSinceView = 0, null !== this.until && (this.setUntil(UU + 25e3), this.heartbeat.stopAt(UU + 25e3))
      }
      frame(UU, jU) {
        const eU = this.gl.takeFrame(),
          FU = this.gl.main,
          OU = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const pU = UU.headerWord(nU.N.FrameIndex);
        for (const nU of OU) nU[fj] = pU;
        if (null === this.until) return void this.gl.resetPass();
        const KU = UU.headerWord(nU.N.Pacing) & nU.bb.AheadMask,
          TU = [pU, gU(jU), null, null, null, eU.draws, eU.binds, eU.newPipes, eU.upCalls];
        TU.push(eU.upBytes, eU.allocBytes, eU.readbacks, this.gl.linksPending, KU);
        if ((eU.draws + eU.clears + eU.upCalls + eU.binds > 0 || this.uploadOwed) && null !== FU && !FU.isContextLost()) {
          const UU = gU(this.clock.now());
          this.fences.put(FU, TU, zj) && (TU[aj] = UU, this.lastFenced = TU, eU.flushes > 0 && this.options.flush(FU))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(TU)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(UU) {
        this.until = UU, this.record.until = gU(UU)
      }
      watched() {
        if (null === this.watchedNow) {
          const UU = null !== this.framesSinceView && this.framesSinceView < 300,
            jU = this.lastFenced,
            eU = null === jU || void 0 === jU ? void 0 : jU[aj],
            nU = null !== jU && null === jU[zj] && "number" === typeof eU && this.clock.now() - eU >= 100;
          this.watchedNow = UU || nU
        }
        return this.watchedNow
      }
    }
    let Dj = null;

    function Rj() {
      if (null !== Dj) return Dj;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, OU.d)().stallLabels = "1";
      const UU = WebGL2RenderingContext.prototype,
        jU = (eU = UU.fenceSync, UU => Reflect.apply(eU, UU, [dU, 0]));
      var eU;
      const nU = {
          flush: jj(UU.flush),
          segFences: "0" !== (0, FU.i)("stallSegs")
        },
        pU = new vU;
      pU.install(UU);
      const KU = {
        now: () => performance.now(),
        setTimeout: (UU, jU) => window.setTimeout(UU, jU),
        clearTimeout: UU => {
          window.clearTimeout(UU)
        }
      };
      return Dj = new Hj(pU, jU, KU, Aj(), nU), window.bloxdStall = Dj.record, Dj
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);