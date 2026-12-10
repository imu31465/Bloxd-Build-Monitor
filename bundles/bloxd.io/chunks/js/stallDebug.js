export const id = 73;
export const ids = [73];
export const modules = {
  7014: (NN, nN, eN) => {
    eN.d(nN, {
      B: () => BN,
      F: () => YN,
      I: () => gN,
      J: () => wN,
      N: () => RN,
      R: () => VN,
      U: () => hN,
      V: () => XN,
      e: () => HN,
      f: () => FN,
      g: () => fN,
      h: () => tN,
      k: () => jN,
      m: () => KN,
      q: () => rN,
      r: () => dN,
      t: () => ON,
      u: () => LN,
      v: () => TN,
      z: () => uN
    });
    const tN = {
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
      ON = "_vs2fs_location0";

    function VN(NN) {
      return NN.replace(`\nvec3 ${ON} = vec3(0);\n`, `\nout vec3 ${ON};\n`)
    }
    const uN = 0,
      KN = 4,
      HN = 6,
      FN = [0, 1, 2, 0, 2, 3],
      fN = 2048,
      rN = 4,
      dN = 256,
      LN = 64,
      BN = 268435456,
      jN = 65536,
      TN = /^#version [^\n]*\/\/ program (\S+)$/m;

    function hN(NN) {
      return null === NN.name ? `#${NN.id}` : `#${NN.id} ${NN.name}`
    }
    const RN = [],
      XN = new WeakMap,
      YN = new WeakMap,
      gN = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let JN = 1;
    const iN = new WeakMap;

    function wN(NN) {
      if (null === NN) return 0;
      let nN = iN.get(NN);
      return void 0 === nN && (nN = JN++, iN.set(NN, nN)), nN
    }
  },
  7021: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      e: () => VN,
      f: () => uN,
      j: () => KN
    });
    var tN = eN(7024);
    const ON = 20,
      VN = 24,
      uN = Reflect.apply;

    function KN(NN, nN, eN) {
      if (!NN) return;
      const ON = NN[nN];
      if ("function" === typeof ON) {
        const VN = eN(ON);
        NN[nN] = VN, (0, tN.x)(VN, ON)
      }
    }
  },
  58816: (NN, nN, eN) => {
    eN.d(nN, {
      startStallDebug: () => Jn
    });
    var tN = eN(7217),
      ON = eN(2892),
      VN = eN(6466),
      uN = eN(7014),
      KN = eN(7021);
    const HN = 5121,
      FN = 5120,
      fN = 5125,
      rN = 5124,
      dN = 5126,
      LN = 32819,
      BN = 32820,
      jN = 33635,
      TN = 33640,
      hN = 35899,
      RN = 35902,
      XN = 34042,
      YN = 36269,
      gN = 33319,
      JN = 33320,
      iN = 6410,
      wN = 6407,
      ZN = 36248,
      bN = 6408,
      GN = 36249,
      sN = new Map([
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

    function cN(NN, nN) {
      switch (nN) {
        case LN:
        case BN:
        case jN:
          return 2;
        case TN:
        case hN:
        case RN:
        case XN:
          return 4;
        case YN:
          return 8
      }
      return (nN === HN || nN === FN ? 1 : nN === dN || nN === fN || nN === rN ? 4 : 2) * function(NN) {
        switch (NN) {
          case gN:
          case JN:
          case iN:
            return 2;
          case wN:
          case ZN:
            return 3;
          case bN:
          case GN:
            return 4;
          default:
            return 1
        }
      }(NN)
    }

    function oN(NN) {
      var nN;
      return null !== (nN = sN.get(NN)) && void 0 !== nN ? nN : 4
    }

    function yN(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        VN = 0;
      for (let uN = 0; uN < Math.max(1, nN); uN++) VN += Math.max(1, eN >> uN) * Math.max(1, tN >> uN) * ON;
      return VN * oN(NN)
    }

    function CN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (NN instanceof ArrayBuffer) return NN.byteLength;
      if (!ArrayBuffer.isView(NN)) return 0;
      const tN = "BYTES_PER_ELEMENT" in NN ? NN.BYTES_PER_ELEMENT : 1,
        ON = NN.byteLength / tN,
        VN = eN > 0 ? eN : ON - nN;
      return Math.max(0, VN) * tN
    }

    function MN(NN) {
      return "number" === typeof NN ? NN : 0
    }

    function DN(NN, nN, eN, tN, ON) {
      var VN, uN, KN;
      const HN = function(NN) {
          var nN, eN, tN, ON, VN, uN, KN, HN;
          if ("object" !== typeof NN || null === NN || ArrayBuffer.isView(NN)) return null;
          const FN = null !== (nN = null === (eN = NN.constructor) || void 0 === eN ? void 0 : eN.name) && void 0 !== nN ? nN : "image",
            fN = NN,
            rN = null !== (tN = null !== (ON = null !== (VN = fN.naturalWidth) && void 0 !== VN ? VN : fN.videoWidth) && void 0 !== ON ? ON : fN.displayWidth) && void 0 !== tN ? tN : fN.width,
            dN = null !== (uN = null !== (KN = null !== (HN = fN.naturalHeight) && void 0 !== HN ? HN : fN.videoHeight) && void 0 !== KN ? KN : fN.displayHeight) && void 0 !== uN ? uN : fN.height;
          return "number" !== typeof rN || "number" !== typeof dN ? null : {
            kind: FN,
            width: rN,
            height: dN
          }
        }(NN),
        FN = "number" === typeof tN ? tN : null !== (VN = null === HN || void 0 === HN ? void 0 : HN.width) && void 0 !== VN ? VN : 0,
        fN = "number" === typeof ON ? ON : null !== (uN = null === HN || void 0 === HN ? void 0 : HN.height) && void 0 !== uN ? uN : 0;
      return {
        bytes: FN * fN * cN(MN(nN), MN(eN)),
        alloc: 0,
        w: FN,
        h: fN,
        kind: null !== (KN = null === HN || void 0 === HN ? void 0 : HN.kind) && void 0 !== KN ? KN : "image"
      }
    }

    function pN(NN, nN, eN, tN, ON, VN) {
      const uN = MN(nN),
        KN = MN(eN),
        HN = uN * KN * Math.max(1, MN(tN)) * cN(MN(ON), MN(VN));
      return null === NN || void 0 === NN ? {
        bytes: 0,
        alloc: HN,
        w: uN,
        h: KN,
        kind: ""
      } : "number" === typeof NN ? {
        bytes: HN,
        alloc: 0,
        w: uN,
        h: KN,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(NN) ? {
        bytes: HN,
        alloc: 0,
        w: uN,
        h: KN,
        kind: ""
      } : DN(NN, ON, VN, uN, KN)
    }

    function vN(NN, nN, eN) {
      return {
        bytes: "number" === typeof NN ? NN : CN(NN),
        alloc: 0,
        w: MN(nN),
        h: MN(eN),
        kind: "compressed"
      }
    }

    function IN(NN, nN, eN, tN) {
      return {
        bytes: CN(NN, MN(eN), MN(tN)),
        alloc: nN,
        w: null,
        h: null,
        kind: ""
      }
    }
    class SN {
      constructor(NN, nN) {
        this.cols = NN, this.max = nN, this.rows = [], this.dropped = 0
      }
      push(NN) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(NN), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function kN(NN, nN) {
      return NN.indexOf(nN)
    }

    function UN(NN) {
      return Math.round(10 * NN) / 10
    }
    const QN = 5e3,
      lN = ["at", "tag", "Xr", "w", "h", "bytes", "callMs"],
      xN = ["at", "key", "pipe"],
      aN = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      PN = kN(aN, "read"),
      EN = kN(aN, "statusMs"),
      mN = kN(aN, "drawnBefore"),
      WN = kN(aN, "firstDrawAt");
    class zN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = NN, this.frame = {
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
        }, this.ups = new SN(lN, QN), this.pipes = new SN(xN, QN), this.links = new SN(aN, QN), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(NN) {
        return null === this.main || NN === this.main
      }
      takeFrame() {
        const NN = this.frame;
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
        }, NN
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
      install(NN) {
        const nN = (nN, eN) => {
          qN(NN, nN, ((NN, nN, tN) => (this.counted(NN) && eN(NN, nN), (0, KN.f)(tN, NN, nN))))
        };
        qN(NN, "fenceSync", ((NN, nN, eN) => (this.main = NN, (0, KN.f)(eN, NN, nN))));
        for (const eN of ["createTexture", "createBuffer"]) qN(NN, eN, ((NN, nN, eN) => {
          var tN;
          const ON = (0, KN.f)(eN, NN, nN),
            VN = null === (tN = window.bloxdRenderDebug) || void 0 === tN ? void 0 : tN.stallLabel;
          return null !== ON && "object" === typeof ON && VN && (this.labels.set(ON, VN), this.labelled++), ON
        }));
        nN("activeTexture", ((NN, nN) => {
          let [eN] = nN;
          this.unit = eN - uN.h.TEXTURE0
        })), nN("bindTexture", ((NN, nN) => {
          let [eN, tN] = nN;
          this.frame.binds++, this.textures.set(65536 * this.unit + eN, tN)
        }));
        for (const eN of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) nN(eN, ((NN, nN) => {
          this.frame.binds++;
          const tN = "bindBuffer" === eN ? nN[1] : nN[2];
          nN[0] === uN.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = tN : this.elements.set(this.vao, tN) : this.buffers.set(nN[0], tN)
        }));
        nN("bindVertexArray", ((NN, nN) => {
          let [eN] = nN;
          this.frame.binds++, this.vao = null !== eN && void 0 !== eN ? eN : null
        })), nN("bindSampler", (() => {
          this.frame.binds++
        })), nN("useProgram", ((NN, nN) => {
          let [eN] = nN;
          this.frame.binds++, this.program = null !== eN && void 0 !== eN ? eN : null
        })), nN("bindFramebuffer", ((NN, nN) => {
          let [eN, tN] = nN;
          if (this.frame.binds++, eN !== uN.h.FRAMEBUFFER && eN !== uN.h.DRAW_FRAMEBUFFER) return;
          const ON = null !== tN && void 0 !== tN ? tN : null;
          var VN;
          ON !== this.drawTarget && (null === (VN = this.onTargetSwitch) || void 0 === VN || VN.call(this, NN));
          this.drawTarget = ON
        }));
        for (const eN of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) nN(eN, (() => {
          this.draw()
        }));
        for (const eN of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) nN(eN, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        nN("flush", (() => {
          this.frame.flushes++
        }));
        for (const eN of ["readPixels", "getBufferSubData"]) nN(eN, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(nN), this.installUploads(NN), this.installLinks(NN, nN), qN(NN, "getExtension", ((NN, nN, eN) => {
          const tN = (0, KN.f)(eN, NN, nN);
          return "WEBGL_multi_draw" === nN[0] && null !== tN && "object" === typeof tN && this.wrapMultiDraw(NN, tN), tN
        }))
      }
      draw() {
        var NN, nN;
        this.frame.draws++, this.pass.draws++;
        const eN = this.program;
        if (null === eN || this.drawn.has(eN)) return;
        this.drawn.add(eN), this.frame.newPipes++, this.pass.newPipes++;
        const tN = UN(this.now()),
          ON = this.programs.get(eN);
        null !== ON && void 0 !== ON && ON.link && null === ON.link[WN] && (ON.link[WN] = tN), this.pipes.push([tN, null !== (NN = null === ON || void 0 === ON ? void 0 : ON.name) && void 0 !== NN ? NN : "?", null !== (nN = null === ON || void 0 === ON ? void 0 : ON.id) && void 0 !== nN ? nN : 0])
      }
      wrapMultiDraw(NN, nN) {
        var eN = this;
        const tN = nN;
        if (!tN.bloxdStall) {
          tN.bloxdStall = !0;
          for (const ON of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const VN = tN[ON];
            "function" === typeof VN && (tN[ON] = function() {
              eN.counted(NN) && eN.draw();
              for (var tN = arguments.length, ON = new Array(tN), uN = 0; uN < tN; uN++) ON[uN] = arguments[uN];
              return (0, KN.f)(VN, nN, ON)
            })
          }
        }
      }
      installAllocations(NN) {
        NN("texStorage2D", ((NN, nN) => {
          const [, eN, tN, ON, VN] = nN;
          this.frame.allocBytes += yN(tN, eN, ON, VN)
        })), NN("texStorage3D", ((NN, nN) => {
          const [, eN, tN, ON, VN, uN] = nN;
          this.frame.allocBytes += yN(tN, eN, ON, VN, uN)
        })), NN("renderbufferStorage", ((NN, nN) => {
          const [, eN, tN, ON] = nN;
          this.frame.allocBytes += tN * ON * oN(eN)
        })), NN("renderbufferStorageMultisample", ((NN, nN) => {
          const [, eN, tN, ON, VN] = nN;
          this.frame.allocBytes += Math.max(1, eN) * ON * VN * oN(tN)
        }))
      }
      installUploads(NN) {
        const nN = (nN, eN) => {
          qN(NN, nN, ((NN, tN, ON) => {
            if (!this.counted(NN)) return (0, KN.f)(ON, NN, tN);
            const VN = this.now(),
              uN = (0, KN.f)(ON, NN, tN);
            return this.uploaded(nN, tN, eN(tN), VN, this.now() - VN), uN
          }))
        };
        nN("texImage2D", (NN => 6 === NN.length ? DN(NN[5], NN[3], NN[4]) : pN(NN[8], NN[3], NN[4], 1, NN[6], NN[7]))), nN("texSubImage2D", (NN => 7 === NN.length ? DN(NN[6], NN[4], NN[5]) : pN(NN[8], NN[4], NN[5], 1, NN[6], NN[7]))), nN("texImage3D", (NN => pN(NN[9], NN[3], NN[4], NN[5], NN[7], NN[8]))), nN("texSubImage3D", (NN => pN(NN[10], NN[5], NN[6], NN[7], NN[8], NN[9]))), nN("compressedTexImage2D", (NN => vN(NN[6], NN[3], NN[4]))), nN("compressedTexSubImage2D", (NN => vN(NN[7], NN[4], NN[5]))), nN("bufferData", (NN => "number" === typeof NN[1] ? IN(0, NN[1]) : IN(NN[1], 0, NN[3], NN[4]))), nN("bufferSubData", (NN => IN(NN[2], 0, NN[3], NN[4])))
      }
      uploaded(NN, nN, eN, tN, ON) {
        if (this.frame.allocBytes += eN.alloc, 0 !== eN.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += eN.bytes, this.pass.upBytes += eN.bytes, eN.bytes >= 65536 || ON >= 10) {
            const VN = this.tagOf(NN, nN[0]);
            this.ups.push([UN(tN), VN, eN.kind ? `${NN}:${eN.kind}` : NN, eN.w, eN.h, eN.bytes, UN(ON)])
          }
          var VN;
          if (eN.bytes >= 1048576) null === (VN = this.onBigUpload) || void 0 === VN || VN.call(this)
        }
      }
      tagOf(NN, nN) {
        let eN;
        if (NN.startsWith("buffer")) eN = nN !== uN.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(nN) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const NN = nN > uN.h.TEXTURE_CUBE_MAP && nN <= uN.h.TEXTURE_CUBE_MAP + 7 ? uN.h.TEXTURE_CUBE_MAP : nN;
          eN = this.textures.get(65536 * this.unit + NN)
        }
        return eN && this.labels.get(eN) || "?"
      }
      installLinks(NN, nN) {
        nN("shaderSource", ((NN, nN) => {
          let [eN, tN] = nN;
          "string" === typeof tN && this.sources.set(eN, tN)
        })), nN("attachShader", ((NN, nN) => {
          var eN;
          let [tN, ON] = nN;
          const VN = null !== (eN = this.attached.get(tN)) && void 0 !== eN ? eN : [];
          VN.push(ON), this.attached.set(tN, VN)
        })), nN("linkProgram", ((NN, nN) => {
          var eN;
          let [tN] = nN;
          const ON = null !== (eN = this.programs.get(tN)) && void 0 !== eN ? eN : {
            id: this.nextProgram++,
            name: this.nameOf(tN),
            link: null
          };
          this.programs.set(tN, ON), ON.link && null === ON.link[PN] && this.linksPending--, ON.link = [ON.id, ON.name, UN(this.now()), null, null, 0, null], this.linksPending++, this.links.push(ON.link)
        })), qN(NN, "getProgramParameter", ((NN, nN, eN) => {
          var tN;
          const ON = nN[1] === uN.h.LINK_STATUS && this.counted(NN) ? this.programs.get(nN[0]) : void 0;
          if (null !== (null === ON || void 0 === ON || null === (tN = ON.link) || void 0 === tN ? void 0 : tN[PN])) return (0, KN.f)(eN, NN, nN);
          const VN = this.now(),
            HN = (0, KN.f)(eN, NN, nN),
            FN = this.now(),
            fN = ON.link;
          return fN[PN] = UN(FN), fN[EN] = UN(FN - VN), fN[mN] = null === fN[WN] ? 0 : 1, this.linksPending--, HN
        }))
      }
      nameOf(NN) {
        for (const ON of null !== (nN = this.attached.get(NN)) && void 0 !== nN ? nN : []) {
          var nN, eN, tN;
          const NN = null === (eN = uN.v.exec(null !== (tN = this.sources.get(ON)) && void 0 !== tN ? tN : "")) || void 0 === eN ? void 0 : eN[1];
          if (NN) return NN
        }
        return "?"
      }
    }

    function qN(NN, nN, eN) {
      (0, KN.j)(NN, nN, (NN => function() {
        for (var nN = arguments.length, tN = new Array(nN), ON = 0; ON < nN; ON++) tN[ON] = arguments[ON];
        return eN(this, tN, NN)
      }))
    }
    const AN = 37143;
    class Nn {
      constructor(NN) {
        this.fenceSync = NN, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(NN, nN, eN) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const tN = this.fenceSync(NN);
        return null === tN ? (this.skipped++, !1) : (this.pending.push({
          gl: NN,
          sync: tN,
          row: nN,
          doneCol: eN
        }), !0)
      }
      poll(NN, nN) {
        if (0 === this.pending.length) return;
        this.polls++;
        const eN = null === nN || NN - nN > 8;
        let tN = 0;
        for (const ON of this.pending) {
          if (ON.gl.isContextLost()) {
            tN++;
            continue
          }
          const nN = ON.gl.getSyncParameter(ON.sync, 37140);
          if (37144 === nN) break;
          37145 === nN ? (ON.row[ON.doneCol] = UN(NN), ON.row[ON.doneCol + 1] = eN ? 1 : 0, eN && this.lateDone++, ON.gl.deleteSync(ON.sync), tN++) : (ON.row[ON.doneCol + 1] = -1, tN++)
        }
        this.pending.splice(0, tN)
      }
      dropAll() {
        for (const NN of this.pending) NN.gl.isContextLost() || NN.gl.deleteSync(NN.sync);
        this.pending.length = 0
      }
    }

    function nn(NN) {
      return nN => {
        Reflect.apply(NN, nN, [])
      }
    }
    const en = ["due", "ran", "n"];
    class tn {
      constructor(NN, nN) {
        this.clock = NN, this.pY = nN, this.rows = new SN(en, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.kr = () => {
          const NN = this.clock.now();
          this.keep(this.due, NN);
          const nN = this.lastRan;
          this.lastRan = NN, this.pY(NN, nN), NN >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(NN) {
        this.stopAtMs = NN, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(NN) {
        this.stopAtMs = NN
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.kr, 4)
      }
      keep(NN, nN) {
        const eN = nN - NN <= 2;
        if (eN && null !== this.run) return this.run[1] = UN(nN), void this.run[2]++;
        const tN = [UN(NN), UN(nN), 1];
        this.run = this.rows.push(tN) && eN ? tN : null
      }
    }
    var On = eN(1617);
    const Vn = 40,
      un = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Kn = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Hn extends SN {
      constructor() {
        super(un, 6e3), this.scriptCols = Kn, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Fn(NN) {
      const nN = String(null !== NN && void 0 !== NN ? NN : ""),
        eN = nN.search(/[?#]/);
      return (eN < 0 ? nN : nN.slice(0, eN)).slice(0, 300)
    }

    function fn(NN) {
      const nN = String(null !== NN && void 0 !== NN ? NN : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(nN) ? Fn(nN) : nN).slice(0, 200)
    }

    function rn(NN) {
      return "number" === typeof NN ? UN(NN) : null
    }

    function dn() {
      const NN = new Hn;
      return NN.supported = null !== (0, On.c)("long-animation-frame", (nN => {
        NN.push(function(NN) {
          const nN = Array.from(NN.scripts);
          return [rn(NN.startTime), rn(NN.duration), rn(NN.blockingDuration), rn(NN.renderStart), rn(NN.styleAndLayoutStart), Math.max(0, nN.length - Vn), nN.slice(0, Vn).map((NN => {
            var nN, eN, tN, ON;
            return [String(null !== (nN = NN.name) && void 0 !== nN ? nN : "").slice(0, 80), fn(NN.invoker), String(null !== (eN = NN.invokerType) && void 0 !== eN ? eN : ""), Fn(NN.sourceURL), String(null !== (tN = NN.sourceFunctionName) && void 0 !== tN ? tN : "").slice(0, 120), null !== (ON = NN.sourceCharPosition) && void 0 !== ON ? ON : null, rn(NN.startTime), rn(NN.executionStart), rn(NN.duration), rn(NN.forcedStyleAndLayoutDuration), rn(NN.pauseDuration)]
          }))]
        }(nN))
      })), NN
    }
    const Ln = 12e4,
      Bn = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      jn = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Tn = kN(Bn, "sub"),
      hn = kN(Bn, "done"),
      Rn = kN(jn, "f"),
      Xn = kN(jn, "done");
    class Yn {
      constructor(NN, nN, eN, tN, ON) {
        this.gl = NN, this.clock = eN, this.options = ON, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.kr = (NN, nN) => {
          this.fences.poll(NN, nN), null !== this.until && NN >= this.until && this.endCapture()
        }, this.targetSwitch = NN => {
          if (null === this.until || NN !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const nN = this.gl.pass;
          if (nN.draws + nN.clears + nN.upBytes === 0 || NN.isContextLost()) return;
          const eN = [null, this.segsThisFrame.length, UN(this.clock.now()), null, null, nN.draws, nN.newPipes, nN.upBytes];
          this.fences.put(NN, eN, Xn) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(eN), this.record.segs.push(eN))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Nn(nN), this.heartbeat = new tn(eN, this.kr), NN.onTargetSwitch = this.targetSwitch, NN.onBigUpload = this.bigUpload;
        const VN = this.fences;
        this.record = {
          version: 1,
          segFences: ON.segFences,
          get labelled() {
            return NN.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new SN(Bn, 12e3),
          segs: new SN(jn, 4e4),
          ups: NN.ups,
          pipes: NN.pipes,
          links: NN.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return VN.polls
            },
            get lateN() {
              return VN.lateDone
            },
            get skipped() {
              return VN.skipped
            }
          },
          loaf: tN
        }
      }
      joined() {
        const NN = this.clock.now();
        this.record.joined.push(UN(NN)), this.setUntil(NN + Ln), this.heartbeat.start(NN + Ln)
      }
      view() {
        const NN = this.clock.now();
        this.record.view = UN(NN), this.framesSinceView = 0, null !== this.until && (this.setUntil(NN + 25e3), this.heartbeat.stopAt(NN + 25e3))
      }
      frame(NN, nN) {
        const eN = this.gl.takeFrame(),
          ON = this.gl.main,
          VN = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const uN = NN.headerWord(tN.F.FrameIndex);
        for (const tN of VN) tN[Rn] = uN;
        if (null === this.until) return void this.gl.resetPass();
        const KN = NN.headerWord(tN.F.Pacing) & tN.cb.AheadMask,
          HN = [uN, UN(nN), null, null, null, eN.draws, eN.binds, eN.newPipes, eN.upCalls];
        HN.push(eN.upBytes, eN.allocBytes, eN.readbacks, this.gl.linksPending, KN);
        if ((eN.draws + eN.clears + eN.upCalls + eN.binds > 0 || this.uploadOwed) && null !== ON && !ON.isContextLost()) {
          const NN = UN(this.clock.now());
          this.fences.put(ON, HN, hn) && (HN[Tn] = NN, this.lastFenced = HN, eN.flushes > 0 && this.options.flush(ON))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(HN)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(NN) {
        this.until = NN, this.record.until = UN(NN)
      }
      watched() {
        if (null === this.watchedNow) {
          const NN = null !== this.framesSinceView && this.framesSinceView < 300,
            nN = this.lastFenced,
            eN = null === nN || void 0 === nN ? void 0 : nN[Tn],
            tN = null !== nN && null === nN[hn] && "number" === typeof eN && this.clock.now() - eN >= 100;
          this.watchedNow = NN || tN
        }
        return this.watchedNow
      }
    }
    let gn = null;

    function Jn() {
      if (null !== gn) return gn;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, VN.e)().stallLabels = "1";
      const NN = WebGL2RenderingContext.prototype,
        nN = (eN = NN.fenceSync, NN => Reflect.apply(eN, NN, [AN, 0]));
      var eN;
      const tN = {
          flush: nn(NN.flush),
          segFences: "0" !== (0, ON.m)("stallSegs")
        },
        uN = new zN;
      uN.install(NN);
      const KN = {
        now: () => performance.now(),
        setTimeout: (NN, nN) => window.setTimeout(NN, nN),
        clearTimeout: NN => {
          window.clearTimeout(NN)
        }
      };
      return gn = new Yn(uN, nN, KN, dn(), tN), window.bloxdStall = gn.record, gn
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);