export const id = 72;
export const ids = [72];
export const modules = {
  6265: (UU, uU, FU) => {
    FU.d(uU, {
      C: () => pU,
      E: () => xU,
      I: () => vU,
      M: () => iU,
      Q: () => PU,
      S: () => qU,
      W: () => gU,
      Z: () => bU,
      ab: () => CU,
      e: () => NU,
      f: () => dU,
      h: () => AU,
      l: () => tU,
      n: () => LU,
      p: () => nU,
      r: () => oU,
      s: () => WU,
      u: () => aU,
      y: () => KU,
      z: () => eU
    });
    const tU = {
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
      aU = "_vs2fs_location0";

    function gU(UU) {
      return UU.replace(`\nvec3 ${aU} = vec3(0);\n`, `\nout vec3 ${aU};\n`)
    }
    const pU = 0,
      nU = 4,
      NU = 6,
      dU = [0, 1, 2, 0, 2, 3],
      AU = 2048,
      oU = 4,
      WU = 256,
      KU = 64,
      xU = 268435456,
      LU = 65536,
      eU = /^#version [^\n]*\/\/ program (\S+)$/m;

    function bU(UU) {
      return null === UU.name ? `#${UU.id}` : `#${UU.id} ${UU.name}`
    }
    const qU = [],
      CU = new WeakMap,
      vU = new WeakMap,
      iU = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let sU = 1;
    const GU = new WeakMap;

    function PU(UU) {
      if (null === UU) return 0;
      let uU = GU.get(UU);
      return void 0 === uU && (uU = sU++, GU.set(UU, uU)), uU
    }
  },
  6273: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      i: () => gU,
      l: () => pU,
      p: () => nU
    });
    var tU = FU(6279);
    const aU = 20,
      gU = 24,
      pU = Reflect.apply;

    function nU(UU, uU, FU) {
      if (!UU) return;
      const aU = UU[uU];
      if ("function" === typeof aU) {
        const gU = FU(aU);
        UU[uU] = gU, (0, tU.v)(gU, aU)
      }
    }
  },
  57656: (UU, uU, FU) => {
    FU.d(uU, {
      startStallDebug: () => su
    });
    var tU = FU(6434),
      aU = FU(4437),
      gU = FU(6025),
      pU = FU(6265),
      nU = FU(6273);
    const NU = 5121,
      dU = 5120,
      AU = 5125,
      oU = 5124,
      WU = 5126,
      KU = 32819,
      xU = 32820,
      LU = 33635,
      eU = 33640,
      bU = 35899,
      qU = 35902,
      CU = 34042,
      vU = 36269,
      iU = 33319,
      sU = 33320,
      GU = 6410,
      PU = 6407,
      hU = 36248,
      EU = 6408,
      yU = 36249,
      cU = new Map([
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

    function zU(UU, uU) {
      switch (uU) {
        case KU:
        case xU:
        case LU:
          return 2;
        case eU:
        case bU:
        case qU:
        case CU:
          return 4;
        case vU:
          return 8
      }
      return (uU === NU || uU === dU ? 1 : uU === WU || uU === AU || uU === oU ? 4 : 2) * function(UU) {
        switch (UU) {
          case iU:
          case sU:
          case GU:
            return 2;
          case PU:
          case hU:
            return 3;
          case EU:
          case yU:
            return 4;
          default:
            return 1
        }
      }(UU)
    }

    function JU(UU) {
      var uU;
      return null !== (uU = cU.get(UU)) && void 0 !== uU ? uU : 4
    }

    function SU(UU, uU, FU, tU) {
      let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        gU = 0;
      for (let pU = 0; pU < Math.max(1, uU); pU++) gU += Math.max(1, FU >> pU) * Math.max(1, tU >> pU) * aU;
      return gU * JU(UU)
    }

    function ZU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (UU instanceof ArrayBuffer) return UU.byteLength;
      if (!ArrayBuffer.isView(UU)) return 0;
      const tU = "BYTES_PER_ELEMENT" in UU ? UU.BYTES_PER_ELEMENT : 1,
        aU = UU.byteLength / tU,
        gU = FU > 0 ? FU : aU - uU;
      return Math.max(0, gU) * tU
    }

    function jU(UU) {
      return "number" === typeof UU ? UU : 0
    }

    function QU(UU, uU, FU, tU, aU) {
      var gU, pU, nU;
      const NU = function(UU) {
          var uU, FU, tU, aU, gU, pU, nU, NU;
          if ("object" !== typeof UU || null === UU || ArrayBuffer.isView(UU)) return null;
          const dU = null !== (uU = null === (FU = UU.constructor) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : "image",
            AU = UU,
            oU = null !== (tU = null !== (aU = null !== (gU = AU.naturalWidth) && void 0 !== gU ? gU : AU.videoWidth) && void 0 !== aU ? aU : AU.displayWidth) && void 0 !== tU ? tU : AU.width,
            WU = null !== (pU = null !== (nU = null !== (NU = AU.naturalHeight) && void 0 !== NU ? NU : AU.videoHeight) && void 0 !== nU ? nU : AU.displayHeight) && void 0 !== pU ? pU : AU.height;
          return "number" !== typeof oU || "number" !== typeof WU ? null : {
            kind: dU,
            width: oU,
            height: WU
          }
        }(UU),
        dU = "number" === typeof tU ? tU : null !== (gU = null === NU || void 0 === NU ? void 0 : NU.width) && void 0 !== gU ? gU : 0,
        AU = "number" === typeof aU ? aU : null !== (pU = null === NU || void 0 === NU ? void 0 : NU.height) && void 0 !== pU ? pU : 0;
      return {
        bytes: dU * AU * zU(jU(uU), jU(FU)),
        alloc: 0,
        w: dU,
        h: AU,
        kind: null !== (nU = null === NU || void 0 === NU ? void 0 : NU.kind) && void 0 !== nU ? nU : "image"
      }
    }

    function rU(UU, uU, FU, tU, aU, gU) {
      const pU = jU(uU),
        nU = jU(FU),
        NU = pU * nU * Math.max(1, jU(tU)) * zU(jU(aU), jU(gU));
      return null === UU || void 0 === UU ? {
        bytes: 0,
        alloc: NU,
        w: pU,
        h: nU,
        kind: ""
      } : "number" === typeof UU ? {
        bytes: NU,
        alloc: 0,
        w: pU,
        h: nU,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(UU) ? {
        bytes: NU,
        alloc: 0,
        w: pU,
        h: nU,
        kind: ""
      } : QU(UU, aU, gU, pU, nU)
    }

    function IU(UU, uU, FU) {
      return {
        bytes: "number" === typeof UU ? UU : ZU(UU),
        alloc: 0,
        w: jU(uU),
        h: jU(FU),
        kind: "compressed"
      }
    }

    function kU(UU, uU, FU, tU) {
      return {
        bytes: ZU(UU, jU(FU), jU(tU)),
        alloc: uU,
        w: null,
        h: null,
        kind: ""
      }
    }
    class BU {
      constructor(UU, uU) {
        this.cols = UU, this.max = uU, this.rows = [], this.dropped = 0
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

    function MU(UU, uU) {
      return UU.indexOf(uU)
    }

    function XU(UU) {
      return Math.round(10 * UU) / 10
    }
    const RU = 5e3,
      fU = ["at", "tag", "eo", "w", "h", "bytes", "callMs"],
      lU = ["at", "key", "pipe"],
      OU = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      TU = MU(OU, "read"),
      HU = MU(OU, "statusMs"),
      mU = MU(OU, "drawnBefore"),
      wU = MU(OU, "firstDrawAt");
    class YU {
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
        }, this.ups = new BU(fU, RU), this.pipes = new BU(lU, RU), this.links = new BU(OU, RU), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const uU = (uU, FU) => {
          VU(UU, uU, ((UU, uU, tU) => (this.counted(UU) && FU(UU, uU), (0, nU.l)(tU, UU, uU))))
        };
        VU(UU, "fenceSync", ((UU, uU, FU) => (this.main = UU, (0, nU.l)(FU, UU, uU))));
        for (const FU of ["createTexture", "createBuffer"]) VU(UU, FU, ((UU, uU, FU) => {
          var tU;
          const aU = (0, nU.l)(FU, UU, uU),
            gU = null === (tU = window.bloxdRenderDebug) || void 0 === tU ? void 0 : tU.stallLabel;
          return null !== aU && "object" === typeof aU && gU && (this.labels.set(aU, gU), this.labelled++), aU
        }));
        uU("activeTexture", ((UU, uU) => {
          let [FU] = uU;
          this.unit = FU - pU.l.TEXTURE0
        })), uU("bindTexture", ((UU, uU) => {
          let [FU, tU] = uU;
          this.frame.binds++, this.textures.set(65536 * this.unit + FU, tU)
        }));
        for (const FU of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) uU(FU, ((UU, uU) => {
          this.frame.binds++;
          const tU = "bindBuffer" === FU ? uU[1] : uU[2];
          uU[0] === pU.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = tU : this.elements.set(this.vao, tU) : this.buffers.set(uU[0], tU)
        }));
        uU("bindVertexArray", ((UU, uU) => {
          let [FU] = uU;
          this.frame.binds++, this.vao = null !== FU && void 0 !== FU ? FU : null
        })), uU("bindSampler", (() => {
          this.frame.binds++
        })), uU("useProgram", ((UU, uU) => {
          let [FU] = uU;
          this.frame.binds++, this.program = null !== FU && void 0 !== FU ? FU : null
        })), uU("bindFramebuffer", ((UU, uU) => {
          let [FU, tU] = uU;
          if (this.frame.binds++, FU !== pU.l.FRAMEBUFFER && FU !== pU.l.DRAW_FRAMEBUFFER) return;
          const aU = null !== tU && void 0 !== tU ? tU : null;
          var gU;
          aU !== this.drawTarget && (null === (gU = this.onTargetSwitch) || void 0 === gU || gU.call(this, UU));
          this.drawTarget = aU
        }));
        for (const FU of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) uU(FU, (() => {
          this.draw()
        }));
        for (const FU of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) uU(FU, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        uU("flush", (() => {
          this.frame.flushes++
        }));
        for (const FU of ["readPixels", "getBufferSubData"]) uU(FU, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(uU), this.installUploads(UU), this.installLinks(UU, uU), VU(UU, "getExtension", ((UU, uU, FU) => {
          const tU = (0, nU.l)(FU, UU, uU);
          return "WEBGL_multi_draw" === uU[0] && null !== tU && "object" === typeof tU && this.wrapMultiDraw(UU, tU), tU
        }))
      }
      draw() {
        var UU, uU;
        this.frame.draws++, this.pass.draws++;
        const FU = this.program;
        if (null === FU || this.drawn.has(FU)) return;
        this.drawn.add(FU), this.frame.newPipes++, this.pass.newPipes++;
        const tU = XU(this.now()),
          aU = this.programs.get(FU);
        null !== aU && void 0 !== aU && aU.link && null === aU.link[wU] && (aU.link[wU] = tU), this.pipes.push([tU, null !== (UU = null === aU || void 0 === aU ? void 0 : aU.name) && void 0 !== UU ? UU : "?", null !== (uU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== uU ? uU : 0])
      }
      wrapMultiDraw(UU, uU) {
        var FU = this;
        const tU = uU;
        if (!tU.bloxdStall) {
          tU.bloxdStall = !0;
          for (const aU of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const gU = tU[aU];
            "function" === typeof gU && (tU[aU] = function() {
              FU.counted(UU) && FU.draw();
              for (var tU = arguments.length, aU = new Array(tU), pU = 0; pU < tU; pU++) aU[pU] = arguments[pU];
              return (0, nU.l)(gU, uU, aU)
            })
          }
        }
      }
      installAllocations(UU) {
        UU("texStorage2D", ((UU, uU) => {
          const [, FU, tU, aU, gU] = uU;
          this.frame.allocBytes += SU(tU, FU, aU, gU)
        })), UU("texStorage3D", ((UU, uU) => {
          const [, FU, tU, aU, gU, pU] = uU;
          this.frame.allocBytes += SU(tU, FU, aU, gU, pU)
        })), UU("renderbufferStorage", ((UU, uU) => {
          const [, FU, tU, aU] = uU;
          this.frame.allocBytes += tU * aU * JU(FU)
        })), UU("renderbufferStorageMultisample", ((UU, uU) => {
          const [, FU, tU, aU, gU] = uU;
          this.frame.allocBytes += Math.max(1, FU) * aU * gU * JU(tU)
        }))
      }
      installUploads(UU) {
        const uU = (uU, FU) => {
          VU(UU, uU, ((UU, tU, aU) => {
            if (!this.counted(UU)) return (0, nU.l)(aU, UU, tU);
            const gU = this.now(),
              pU = (0, nU.l)(aU, UU, tU);
            return this.uploaded(uU, tU, FU(tU), gU, this.now() - gU), pU
          }))
        };
        uU("texImage2D", (UU => 6 === UU.length ? QU(UU[5], UU[3], UU[4]) : rU(UU[8], UU[3], UU[4], 1, UU[6], UU[7]))), uU("texSubImage2D", (UU => 7 === UU.length ? QU(UU[6], UU[4], UU[5]) : rU(UU[8], UU[4], UU[5], 1, UU[6], UU[7]))), uU("texImage3D", (UU => rU(UU[9], UU[3], UU[4], UU[5], UU[7], UU[8]))), uU("texSubImage3D", (UU => rU(UU[10], UU[5], UU[6], UU[7], UU[8], UU[9]))), uU("compressedTexImage2D", (UU => IU(UU[6], UU[3], UU[4]))), uU("compressedTexSubImage2D", (UU => IU(UU[7], UU[4], UU[5]))), uU("bufferData", (UU => "number" === typeof UU[1] ? kU(0, UU[1]) : kU(UU[1], 0, UU[3], UU[4]))), uU("bufferSubData", (UU => kU(UU[2], 0, UU[3], UU[4])))
      }
      uploaded(UU, uU, FU, tU, aU) {
        if (this.frame.allocBytes += FU.alloc, 0 !== FU.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += FU.bytes, this.pass.upBytes += FU.bytes, FU.bytes >= 65536 || aU >= 10) {
            const gU = this.tagOf(UU, uU[0]);
            this.ups.push([XU(tU), gU, FU.kind ? `${UU}:${FU.kind}` : UU, FU.w, FU.h, FU.bytes, XU(aU)])
          }
          var gU;
          if (FU.bytes >= 1048576) null === (gU = this.onBigUpload) || void 0 === gU || gU.call(this)
        }
      }
      tagOf(UU, uU) {
        let FU;
        if (UU.startsWith("buffer")) FU = uU !== pU.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(uU) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const UU = uU > pU.l.TEXTURE_CUBE_MAP && uU <= pU.l.TEXTURE_CUBE_MAP + 7 ? pU.l.TEXTURE_CUBE_MAP : uU;
          FU = this.textures.get(65536 * this.unit + UU)
        }
        return FU && this.labels.get(FU) || "?"
      }
      installLinks(UU, uU) {
        uU("shaderSource", ((UU, uU) => {
          let [FU, tU] = uU;
          "string" === typeof tU && this.sources.set(FU, tU)
        })), uU("attachShader", ((UU, uU) => {
          var FU;
          let [tU, aU] = uU;
          const gU = null !== (FU = this.attached.get(tU)) && void 0 !== FU ? FU : [];
          gU.push(aU), this.attached.set(tU, gU)
        })), uU("linkProgram", ((UU, uU) => {
          var FU;
          let [tU] = uU;
          const aU = null !== (FU = this.programs.get(tU)) && void 0 !== FU ? FU : {
            id: this.nextProgram++,
            name: this.nameOf(tU),
            link: null
          };
          this.programs.set(tU, aU), aU.link && null === aU.link[TU] && this.linksPending--, aU.link = [aU.id, aU.name, XU(this.now()), null, null, 0, null], this.linksPending++, this.links.push(aU.link)
        })), VU(UU, "getProgramParameter", ((UU, uU, FU) => {
          var tU;
          const aU = uU[1] === pU.l.LINK_STATUS && this.counted(UU) ? this.programs.get(uU[0]) : void 0;
          if (null !== (null === aU || void 0 === aU || null === (tU = aU.link) || void 0 === tU ? void 0 : tU[TU])) return (0, nU.l)(FU, UU, uU);
          const gU = this.now(),
            NU = (0, nU.l)(FU, UU, uU),
            dU = this.now(),
            AU = aU.link;
          return AU[TU] = XU(dU), AU[HU] = XU(dU - gU), AU[mU] = null === AU[wU] ? 0 : 1, this.linksPending--, NU
        }))
      }
      nameOf(UU) {
        for (const aU of null !== (uU = this.attached.get(UU)) && void 0 !== uU ? uU : []) {
          var uU, FU, tU;
          const UU = null === (FU = pU.z.exec(null !== (tU = this.sources.get(aU)) && void 0 !== tU ? tU : "")) || void 0 === FU ? void 0 : FU[1];
          if (UU) return UU
        }
        return "?"
      }
    }

    function VU(UU, uU, FU) {
      (0, nU.p)(UU, uU, (UU => function() {
        for (var uU = arguments.length, tU = new Array(uU), aU = 0; aU < uU; aU++) tU[aU] = arguments[aU];
        return FU(this, tU, UU)
      }))
    }
    const DU = 37143;
    class Uu {
      constructor(UU) {
        this.fenceSync = UU, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(UU, uU, FU) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const tU = this.fenceSync(UU);
        return null === tU ? (this.skipped++, !1) : (this.pending.push({
          gl: UU,
          sync: tU,
          row: uU,
          doneCol: FU
        }), !0)
      }
      poll(UU, uU) {
        if (0 === this.pending.length) return;
        this.polls++;
        const FU = null === uU || UU - uU > 8;
        let tU = 0;
        for (const aU of this.pending) {
          if (aU.gl.isContextLost()) {
            tU++;
            continue
          }
          const uU = aU.gl.getSyncParameter(aU.sync, 37140);
          if (37144 === uU) break;
          37145 === uU ? (aU.row[aU.doneCol] = XU(UU), aU.row[aU.doneCol + 1] = FU ? 1 : 0, FU && this.lateDone++, aU.gl.deleteSync(aU.sync), tU++) : (aU.row[aU.doneCol + 1] = -1, tU++)
        }
        this.pending.splice(0, tU)
      }
      dropAll() {
        for (const UU of this.pending) UU.gl.isContextLost() || UU.gl.deleteSync(UU.sync);
        this.pending.length = 0
      }
    }

    function uu(UU) {
      return uU => {
        Reflect.apply(UU, uU, [])
      }
    }
    const Fu = ["due", "ran", "n"];
    class tu {
      constructor(UU, uU) {
        this.clock = UU, this.rC = uU, this.rows = new BU(Fu, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Bo = () => {
          const UU = this.clock.now();
          this.keep(this.due, UU);
          const uU = this.lastRan;
          this.lastRan = UU, this.rC(UU, uU), UU >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Bo, 4)
      }
      keep(UU, uU) {
        const FU = uU - UU <= 2;
        if (FU && null !== this.run) return this.run[1] = XU(uU), void this.run[2]++;
        const tU = [XU(UU), XU(uU), 1];
        this.run = this.rows.push(tU) && FU ? tU : null
      }
    }
    var au = FU(1629);
    const gu = 40,
      pu = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      nu = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Nu extends BU {
      constructor() {
        super(pu, 6e3), this.scriptCols = nu, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function du(UU) {
      const uU = String(null !== UU && void 0 !== UU ? UU : ""),
        FU = uU.search(/[?#]/);
      return (FU < 0 ? uU : uU.slice(0, FU)).slice(0, 300)
    }

    function Au(UU) {
      const uU = String(null !== UU && void 0 !== UU ? UU : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(uU) ? du(uU) : uU).slice(0, 200)
    }

    function ou(UU) {
      return "number" === typeof UU ? XU(UU) : null
    }

    function Wu() {
      const UU = new Nu;
      return UU.supported = null !== (0, au.d)("long-animation-frame", (uU => {
        UU.push(function(UU) {
          const uU = Array.from(UU.scripts);
          return [ou(UU.startTime), ou(UU.duration), ou(UU.blockingDuration), ou(UU.renderStart), ou(UU.styleAndLayoutStart), Math.max(0, uU.length - gu), uU.slice(0, gu).map((UU => {
            var uU, FU, tU, aU;
            return [String(null !== (uU = UU.name) && void 0 !== uU ? uU : "").slice(0, 80), Au(UU.invoker), String(null !== (FU = UU.invokerType) && void 0 !== FU ? FU : ""), du(UU.sourceURL), String(null !== (tU = UU.sourceFunctionName) && void 0 !== tU ? tU : "").slice(0, 120), null !== (aU = UU.sourceCharPosition) && void 0 !== aU ? aU : null, ou(UU.startTime), ou(UU.executionStart), ou(UU.duration), ou(UU.forcedStyleAndLayoutDuration), ou(UU.pauseDuration)]
          }))]
        }(uU))
      })), UU
    }
    const Ku = 12e4,
      xu = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Lu = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      eu = MU(xu, "sub"),
      bu = MU(xu, "done"),
      qu = MU(Lu, "f"),
      Cu = MU(Lu, "done");
    class vu {
      constructor(UU, uU, FU, tU, aU) {
        this.gl = UU, this.clock = FU, this.options = aU, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Bo = (UU, uU) => {
          this.fences.poll(UU, uU), null !== this.until && UU >= this.until && this.endCapture()
        }, this.targetSwitch = UU => {
          if (null === this.until || UU !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const uU = this.gl.pass;
          if (uU.draws + uU.clears + uU.upBytes === 0 || UU.isContextLost()) return;
          const FU = [null, this.segsThisFrame.length, XU(this.clock.now()), null, null, uU.draws, uU.newPipes, uU.upBytes];
          this.fences.put(UU, FU, Cu) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(FU), this.record.segs.push(FU))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Uu(uU), this.heartbeat = new tu(FU, this.Bo), UU.onTargetSwitch = this.targetSwitch, UU.onBigUpload = this.bigUpload;
        const gU = this.fences;
        this.record = {
          version: 1,
          segFences: aU.segFences,
          get labelled() {
            return UU.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new BU(xu, 12e3),
          segs: new BU(Lu, 4e4),
          ups: UU.ups,
          pipes: UU.pipes,
          links: UU.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return gU.polls
            },
            get lateN() {
              return gU.lateDone
            },
            get skipped() {
              return gU.skipped
            }
          },
          loaf: tU
        }
      }
      joined() {
        const UU = this.clock.now();
        this.record.joined.push(XU(UU)), this.setUntil(UU + Ku), this.heartbeat.start(UU + Ku)
      }
      view() {
        const UU = this.clock.now();
        this.record.view = XU(UU), this.framesSinceView = 0, null !== this.until && (this.setUntil(UU + 25e3), this.heartbeat.stopAt(UU + 25e3))
      }
      frame(UU, uU) {
        const FU = this.gl.takeFrame(),
          aU = this.gl.main,
          gU = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const pU = UU.headerWord(tU.K.FrameIndex);
        for (const tU of gU) tU[qu] = pU;
        if (null === this.until) return void this.gl.resetPass();
        const nU = UU.headerWord(tU.K.Pacing) & tU.eb.AheadMask,
          NU = [pU, XU(uU), null, null, null, FU.draws, FU.binds, FU.newPipes, FU.upCalls];
        NU.push(FU.upBytes, FU.allocBytes, FU.readbacks, this.gl.linksPending, nU);
        if ((FU.draws + FU.clears + FU.upCalls + FU.binds > 0 || this.uploadOwed) && null !== aU && !aU.isContextLost()) {
          const UU = XU(this.clock.now());
          this.fences.put(aU, NU, bu) && (NU[eu] = UU, this.lastFenced = NU, FU.flushes > 0 && this.options.flush(aU))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(NU)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(UU) {
        this.until = UU, this.record.until = XU(UU)
      }
      watched() {
        if (null === this.watchedNow) {
          const UU = null !== this.framesSinceView && this.framesSinceView < 300,
            uU = this.lastFenced,
            FU = null === uU || void 0 === uU ? void 0 : uU[eu],
            tU = null !== uU && null === uU[bu] && "number" === typeof FU && this.clock.now() - FU >= 100;
          this.watchedNow = UU || tU
        }
        return this.watchedNow
      }
    }
    let iu = null;

    function su() {
      if (null !== iu) return iu;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, gU.f)().stallLabels = "1";
      const UU = WebGL2RenderingContext.prototype,
        uU = (FU = UU.fenceSync, UU => Reflect.apply(FU, UU, [DU, 0]));
      var FU;
      const tU = {
          flush: uu(UU.flush),
          segFences: "0" !== (0, aU.m)("stallSegs")
        },
        pU = new YU;
      pU.install(UU);
      const nU = {
        now: () => performance.now(),
        setTimeout: (UU, uU) => window.setTimeout(UU, uU),
        clearTimeout: UU => {
          window.clearTimeout(UU)
        }
      };
      return iu = new vu(pU, uU, nU, Wu(), tU), window.bloxdStall = iu.record, iu
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);