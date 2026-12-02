export const id = 69;
export const ids = [69];
export const modules = {
  6078: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => bV,
      E: () => pV,
      F: () => kV,
      H: () => wV,
      J: () => IV,
      N: () => LV,
      Q: () => YV,
      R: () => UV,
      S: () => EV,
      T: () => eV,
      V: () => fV,
      W: () => nV,
      X: () => sV,
      d: () => gV,
      h: () => jV,
      l: () => ZV,
      p: () => tV,
      t: () => TV,
      w: () => SV,
      x: () => cV
    });
    const tV = {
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
      pV = "_vs2fs_location0";

    function fV(VV) {
      return VV.replace(`\nvec3 ${pV} = vec3(0);\n`, `\nout vec3 ${pV};\n`)
    }
    const IV = 0,
      SV = 4,
      gV = 6,
      jV = [0, 1, 2, 0, 2, 3],
      ZV = 2048,
      cV = 4,
      bV = 256,
      kV = 64,
      LV = 268435456,
      TV = 65536,
      wV = /^#version [^\n]*\/\/ program (\S+)$/m;

    function nV(VV) {
      return null === VV.name ? `#${VV.id}` : `#${VV.id} ${VV.name}`
    }
    const eV = [],
      sV = new WeakMap,
      YV = new WeakMap,
      UV = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let CV = 1;
    const lV = new WeakMap;

    function EV(VV) {
      if (null === VV) return 0;
      let XV = lV.get(VV);
      return void 0 === XV && (XV = CV++, lV.set(VV, XV)), XV
    }
  },
  6082: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      g: () => fV,
      h: () => IV,
      k: () => SV
    });
    var tV = PV(6085);
    const pV = 20,
      fV = 24,
      IV = Reflect.apply;

    function SV(VV, XV, PV) {
      if (!VV) return;
      const pV = VV[XV];
      if ("function" === typeof pV) {
        const fV = PV(pV);
        VV[XV] = fV, (0, tV.C)(fV, pV)
      }
    }
  },
  56353: (VV, XV, PV) => {
    PV.d(XV, {
      startStallDebug: () => CX
    });
    var tV = PV(6234),
      pV = PV(4265),
      fV = PV(5821),
      IV = PV(6078),
      SV = PV(6082);
    const gV = 5121,
      jV = 5120,
      ZV = 5125,
      cV = 5124,
      bV = 5126,
      kV = 32819,
      LV = 32820,
      TV = 33635,
      wV = 33640,
      nV = 35899,
      eV = 35902,
      sV = 34042,
      YV = 36269,
      UV = 33319,
      CV = 33320,
      lV = 6410,
      EV = 6407,
      OV = 36248,
      FV = 6408,
      KV = 36249,
      rV = new Map([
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

    function WV(VV, XV) {
      switch (XV) {
        case kV:
        case LV:
        case TV:
          return 2;
        case wV:
        case nV:
        case eV:
        case sV:
          return 4;
        case YV:
          return 8
      }
      return (XV === gV || XV === jV ? 1 : XV === bV || XV === ZV || XV === cV ? 4 : 2) * function(VV) {
        switch (VV) {
          case UV:
          case CV:
          case lV:
            return 2;
          case EV:
          case OV:
            return 3;
          case FV:
          case KV:
            return 4;
          default:
            return 1
        }
      }(VV)
    }

    function dV(VV) {
      var XV;
      return null !== (XV = rV.get(VV)) && void 0 !== XV ? XV : 4
    }

    function aV(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        fV = 0;
      for (let IV = 0; IV < Math.max(1, XV); IV++) fV += Math.max(1, PV >> IV) * Math.max(1, tV >> IV) * pV;
      return fV * dV(VV)
    }

    function iV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (VV instanceof ArrayBuffer) return VV.byteLength;
      if (!ArrayBuffer.isView(VV)) return 0;
      const tV = "BYTES_PER_ELEMENT" in VV ? VV.BYTES_PER_ELEMENT : 1,
        pV = VV.byteLength / tV,
        fV = PV > 0 ? PV : pV - XV;
      return Math.max(0, fV) * tV
    }

    function zV(VV) {
      return "number" === typeof VV ? VV : 0
    }

    function uV(VV, XV, PV, tV, pV) {
      var fV, IV, SV;
      const gV = function(VV) {
          var XV, PV, tV, pV, fV, IV, SV, gV;
          if ("object" !== typeof VV || null === VV || ArrayBuffer.isView(VV)) return null;
          const jV = null !== (XV = null === (PV = VV.constructor) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : "image",
            ZV = VV,
            cV = null !== (tV = null !== (pV = null !== (fV = ZV.naturalWidth) && void 0 !== fV ? fV : ZV.videoWidth) && void 0 !== pV ? pV : ZV.displayWidth) && void 0 !== tV ? tV : ZV.width,
            bV = null !== (IV = null !== (SV = null !== (gV = ZV.naturalHeight) && void 0 !== gV ? gV : ZV.videoHeight) && void 0 !== SV ? SV : ZV.displayHeight) && void 0 !== IV ? IV : ZV.height;
          return "number" !== typeof cV || "number" !== typeof bV ? null : {
            kind: jV,
            width: cV,
            height: bV
          }
        }(VV),
        jV = "number" === typeof tV ? tV : null !== (fV = null === gV || void 0 === gV ? void 0 : gV.width) && void 0 !== fV ? fV : 0,
        ZV = "number" === typeof pV ? pV : null !== (IV = null === gV || void 0 === gV ? void 0 : gV.height) && void 0 !== IV ? IV : 0;
      return {
        bytes: jV * ZV * WV(zV(XV), zV(PV)),
        alloc: 0,
        w: jV,
        h: ZV,
        kind: null !== (SV = null === gV || void 0 === gV ? void 0 : gV.kind) && void 0 !== SV ? SV : "image"
      }
    }

    function vV(VV, XV, PV, tV, pV, fV) {
      const IV = zV(XV),
        SV = zV(PV),
        gV = IV * SV * Math.max(1, zV(tV)) * WV(zV(pV), zV(fV));
      return null === VV || void 0 === VV ? {
        bytes: 0,
        alloc: gV,
        w: IV,
        h: SV,
        kind: ""
      } : "number" === typeof VV ? {
        bytes: gV,
        alloc: 0,
        w: IV,
        h: SV,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(VV) ? {
        bytes: gV,
        alloc: 0,
        w: IV,
        h: SV,
        kind: ""
      } : uV(VV, pV, fV, IV, SV)
    }

    function DV(VV, XV, PV) {
      return {
        bytes: "number" === typeof VV ? VV : iV(VV),
        alloc: 0,
        w: zV(XV),
        h: zV(PV),
        kind: "compressed"
      }
    }

    function BV(VV, XV, PV, tV) {
      return {
        bytes: iV(VV, zV(PV), zV(tV)),
        alloc: XV,
        w: null,
        h: null,
        kind: ""
      }
    }
    class QV {
      constructor(VV, XV) {
        this.cols = VV, this.max = XV, this.rows = [], this.dropped = 0
      }
      push(VV) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(VV), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function oV(VV, XV) {
      return VV.indexOf(XV)
    }

    function hV(VV) {
      return Math.round(10 * VV) / 10
    }
    const qV = 5e3,
      GV = ["at", "tag", "Sc", "w", "h", "bytes", "callMs"],
      JV = ["at", "key", "pipe"],
      NV = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      RV = oV(NV, "read"),
      MV = oV(NV, "statusMs"),
      AV = oV(NV, "drawnBefore"),
      yV = oV(NV, "firstDrawAt");
    class xV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = VV, this.frame = {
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
        }, this.ups = new QV(GV, qV), this.pipes = new QV(JV, qV), this.links = new QV(NV, qV), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(VV) {
        return null === this.main || VV === this.main
      }
      takeFrame() {
        const VV = this.frame;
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
        }, VV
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
      install(VV) {
        const XV = (XV, PV) => {
          HV(VV, XV, ((VV, XV, tV) => (this.counted(VV) && PV(VV, XV), (0, SV.h)(tV, VV, XV))))
        };
        HV(VV, "fenceSync", ((VV, XV, PV) => (this.main = VV, (0, SV.h)(PV, VV, XV))));
        for (const PV of ["createTexture", "createBuffer"]) HV(VV, PV, ((VV, XV, PV) => {
          var tV;
          const pV = (0, SV.h)(PV, VV, XV),
            fV = null === (tV = window.bloxdRenderDebug) || void 0 === tV ? void 0 : tV.stallLabel;
          return null !== pV && "object" === typeof pV && fV && (this.labels.set(pV, fV), this.labelled++), pV
        }));
        XV("activeTexture", ((VV, XV) => {
          let [PV] = XV;
          this.unit = PV - IV.p.TEXTURE0
        })), XV("bindTexture", ((VV, XV) => {
          let [PV, tV] = XV;
          this.frame.binds++, this.textures.set(65536 * this.unit + PV, tV)
        }));
        for (const PV of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) XV(PV, ((VV, XV) => {
          this.frame.binds++;
          const tV = "bindBuffer" === PV ? XV[1] : XV[2];
          XV[0] === IV.p.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = tV : this.elements.set(this.vao, tV) : this.buffers.set(XV[0], tV)
        }));
        XV("bindVertexArray", ((VV, XV) => {
          let [PV] = XV;
          this.frame.binds++, this.vao = PV
        })), XV("bindSampler", (() => {
          this.frame.binds++
        })), XV("useProgram", ((VV, XV) => {
          let [PV] = XV;
          this.frame.binds++, this.program = PV
        })), XV("bindFramebuffer", ((VV, XV) => {
          let [PV, tV] = XV;
          if (this.frame.binds++, PV === IV.p.FRAMEBUFFER || PV === IV.p.DRAW_FRAMEBUFFER) {
            var pV;
            if (tV !== this.drawTarget) null === (pV = this.onTargetSwitch) || void 0 === pV || pV.call(this, VV);
            this.drawTarget = tV
          }
        }));
        for (const PV of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) XV(PV, (() => {
          this.draw()
        }));
        for (const PV of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) XV(PV, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        XV("flush", (() => {
          this.frame.flushes++
        }));
        for (const PV of ["readPixels", "getBufferSubData"]) XV(PV, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(XV), this.installUploads(VV), this.installLinks(VV, XV), HV(VV, "getExtension", ((VV, XV, PV) => {
          const tV = (0, SV.h)(PV, VV, XV);
          return "WEBGL_multi_draw" === XV[0] && null !== tV && "object" === typeof tV && this.wrapMultiDraw(VV, tV), tV
        }))
      }
      draw() {
        var VV, XV;
        this.frame.draws++, this.pass.draws++;
        const PV = this.program;
        if (null === PV || this.drawn.has(PV)) return;
        this.drawn.add(PV), this.frame.newPipes++, this.pass.newPipes++;
        const tV = hV(this.now()),
          pV = this.programs.get(PV);
        null !== pV && void 0 !== pV && pV.link && null === pV.link[yV] && (pV.link[yV] = tV), this.pipes.push([tV, null !== (VV = null === pV || void 0 === pV ? void 0 : pV.name) && void 0 !== VV ? VV : "?", null !== (XV = null === pV || void 0 === pV ? void 0 : pV.id) && void 0 !== XV ? XV : 0])
      }
      wrapMultiDraw(VV, XV) {
        var PV = this;
        const tV = XV;
        if (!tV.bloxdStall) {
          tV.bloxdStall = !0;
          for (const pV of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const fV = tV[pV];
            "function" === typeof fV && (tV[pV] = function() {
              PV.counted(VV) && PV.draw();
              for (var tV = arguments.length, pV = new Array(tV), IV = 0; IV < tV; IV++) pV[IV] = arguments[IV];
              return (0, SV.h)(fV, XV, pV)
            })
          }
        }
      }
      installAllocations(VV) {
        VV("texStorage2D", ((VV, XV) => {
          const [, PV, tV, pV, fV] = XV;
          this.frame.allocBytes += aV(tV, PV, pV, fV)
        })), VV("texStorage3D", ((VV, XV) => {
          const [, PV, tV, pV, fV, IV] = XV;
          this.frame.allocBytes += aV(tV, PV, pV, fV, IV)
        })), VV("renderbufferStorage", ((VV, XV) => {
          const [, PV, tV, pV] = XV;
          this.frame.allocBytes += tV * pV * dV(PV)
        })), VV("renderbufferStorageMultisample", ((VV, XV) => {
          const [, PV, tV, pV, fV] = XV;
          this.frame.allocBytes += Math.max(1, PV) * pV * fV * dV(tV)
        }))
      }
      installUploads(VV) {
        const XV = (XV, PV) => {
          HV(VV, XV, ((VV, tV, pV) => {
            if (!this.counted(VV)) return (0, SV.h)(pV, VV, tV);
            const fV = this.now(),
              IV = (0, SV.h)(pV, VV, tV);
            return this.uploaded(XV, tV, PV(tV), fV, this.now() - fV), IV
          }))
        };
        XV("texImage2D", (VV => 6 === VV.length ? uV(VV[5], VV[3], VV[4]) : vV(VV[8], VV[3], VV[4], 1, VV[6], VV[7]))), XV("texSubImage2D", (VV => 7 === VV.length ? uV(VV[6], VV[4], VV[5]) : vV(VV[8], VV[4], VV[5], 1, VV[6], VV[7]))), XV("texImage3D", (VV => vV(VV[9], VV[3], VV[4], VV[5], VV[7], VV[8]))), XV("texSubImage3D", (VV => vV(VV[10], VV[5], VV[6], VV[7], VV[8], VV[9]))), XV("compressedTexImage2D", (VV => DV(VV[6], VV[3], VV[4]))), XV("compressedTexSubImage2D", (VV => DV(VV[7], VV[4], VV[5]))), XV("bufferData", (VV => "number" === typeof VV[1] ? BV(0, VV[1]) : BV(VV[1], 0, VV[3], VV[4]))), XV("bufferSubData", (VV => BV(VV[2], 0, VV[3], VV[4])))
      }
      uploaded(VV, XV, PV, tV, pV) {
        if (this.frame.allocBytes += PV.alloc, 0 !== PV.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += PV.bytes, this.pass.upBytes += PV.bytes, PV.bytes >= 65536 || pV >= 10) {
            const fV = this.tagOf(VV, XV[0]);
            this.ups.push([hV(tV), fV, PV.kind ? `${VV}:${PV.kind}` : VV, PV.w, PV.h, PV.bytes, hV(pV)])
          }
          var fV;
          if (PV.bytes >= 1048576) null === (fV = this.onBigUpload) || void 0 === fV || fV.call(this)
        }
      }
      tagOf(VV, XV) {
        let PV;
        if (VV.startsWith("buffer")) PV = XV !== IV.p.ELEMENT_ARRAY_BUFFER ? this.buffers.get(XV) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const VV = XV > IV.p.TEXTURE_CUBE_MAP && XV <= IV.p.TEXTURE_CUBE_MAP + 7 ? IV.p.TEXTURE_CUBE_MAP : XV;
          PV = this.textures.get(65536 * this.unit + VV)
        }
        return PV && this.labels.get(PV) || "?"
      }
      installLinks(VV, XV) {
        XV("shaderSource", ((VV, XV) => {
          let [PV, tV] = XV;
          "string" === typeof tV && this.sources.set(PV, tV)
        })), XV("attachShader", ((VV, XV) => {
          var PV;
          let [tV, pV] = XV;
          const fV = null !== (PV = this.attached.get(tV)) && void 0 !== PV ? PV : [];
          fV.push(pV), this.attached.set(tV, fV)
        })), XV("linkProgram", ((VV, XV) => {
          var PV;
          let [tV] = XV;
          const pV = null !== (PV = this.programs.get(tV)) && void 0 !== PV ? PV : {
            id: this.nextProgram++,
            name: this.nameOf(tV),
            link: null
          };
          this.programs.set(tV, pV), pV.link && null === pV.link[RV] && this.linksPending--, pV.link = [pV.id, pV.name, hV(this.now()), null, null, 0, null], this.linksPending++, this.links.push(pV.link)
        })), HV(VV, "getProgramParameter", ((VV, XV, PV) => {
          var tV;
          const pV = XV[1] === IV.p.LINK_STATUS && this.counted(VV) ? this.programs.get(XV[0]) : void 0;
          if (null !== (null === pV || void 0 === pV || null === (tV = pV.link) || void 0 === tV ? void 0 : tV[RV])) return (0, SV.h)(PV, VV, XV);
          const fV = this.now(),
            gV = (0, SV.h)(PV, VV, XV),
            jV = this.now(),
            ZV = pV.link;
          return ZV[RV] = hV(jV), ZV[MV] = hV(jV - fV), ZV[AV] = null === ZV[yV] ? 0 : 1, this.linksPending--, gV
        }))
      }
      nameOf(VV) {
        for (const pV of null !== (XV = this.attached.get(VV)) && void 0 !== XV ? XV : []) {
          var XV, PV, tV;
          const VV = null === (PV = IV.H.exec(null !== (tV = this.sources.get(pV)) && void 0 !== tV ? tV : "")) || void 0 === PV ? void 0 : PV[1];
          if (VV) return VV
        }
        return "?"
      }
    }

    function HV(VV, XV, PV) {
      (0, SV.k)(VV, XV, (VV => function() {
        for (var XV = arguments.length, tV = new Array(XV), pV = 0; pV < XV; pV++) tV[pV] = arguments[pV];
        return PV(this, tV, VV)
      }))
    }
    const mV = 37143;
    class VX {
      constructor(VV) {
        this.fenceSync = VV, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(VV, XV, PV) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const tV = this.fenceSync(VV);
        return null === tV ? (this.skipped++, !1) : (this.pending.push({
          gl: VV,
          sync: tV,
          row: XV,
          doneCol: PV
        }), !0)
      }
      poll(VV, XV) {
        if (0 === this.pending.length) return;
        this.polls++;
        const PV = null === XV || VV - XV > 8;
        let tV = 0;
        for (const pV of this.pending) {
          if (pV.gl.isContextLost()) {
            tV++;
            continue
          }
          const XV = pV.gl.getSyncParameter(pV.sync, 37140);
          if (37144 === XV) break;
          37145 === XV ? (pV.row[pV.doneCol] = hV(VV), pV.row[pV.doneCol + 1] = PV ? 1 : 0, PV && this.lateDone++, pV.gl.deleteSync(pV.sync), tV++) : (pV.row[pV.doneCol + 1] = -1, tV++)
        }
        this.pending.splice(0, tV)
      }
      dropAll() {
        for (const VV of this.pending) VV.gl.isContextLost() || VV.gl.deleteSync(VV.sync);
        this.pending.length = 0
      }
    }

    function XX(VV) {
      return XV => {
        Reflect.apply(VV, XV, [])
      }
    }
    const PX = ["due", "ran", "n"];
    class tX {
      constructor(VV, XV) {
        this.clock = VV, this.PU = XV, this.rows = new QV(PX, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.rc = () => {
          const VV = this.clock.now();
          this.keep(this.due, VV);
          const XV = this.lastRan;
          this.lastRan = VV, this.PU(VV, XV), VV >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(VV) {
        this.stopAtMs = VV, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(VV) {
        this.stopAtMs = VV
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.rc, 4)
      }
      keep(VV, XV) {
        const PV = XV - VV <= 2;
        if (PV && null !== this.run) return this.run[1] = hV(XV), void this.run[2]++;
        const tV = [hV(VV), hV(XV), 1];
        this.run = this.rows.push(tV) && PV ? tV : null
      }
    }
    var pX = PV(1533);
    const fX = 40,
      IX = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      SX = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class gX extends QV {
      constructor() {
        super(IX, 6e3), this.scriptCols = SX, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function jX(VV) {
      const XV = String(null !== VV && void 0 !== VV ? VV : ""),
        PV = XV.search(/[?#]/);
      return (PV < 0 ? XV : XV.slice(0, PV)).slice(0, 300)
    }

    function ZX(VV) {
      const XV = String(null !== VV && void 0 !== VV ? VV : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(XV) ? jX(XV) : XV).slice(0, 200)
    }

    function cX(VV) {
      return "number" === typeof VV ? hV(VV) : null
    }

    function bX() {
      const VV = new gX;
      return VV.supported = null !== (0, pX.c)("long-animation-frame", (XV => {
        VV.push(function(VV) {
          const XV = Array.from(VV.scripts);
          return [cX(VV.startTime), cX(VV.duration), cX(VV.blockingDuration), cX(VV.renderStart), cX(VV.styleAndLayoutStart), Math.max(0, XV.length - fX), XV.slice(0, fX).map((VV => {
            var XV, PV, tV, pV;
            return [String(null !== (XV = VV.name) && void 0 !== XV ? XV : "").slice(0, 80), ZX(VV.invoker), String(null !== (PV = VV.invokerType) && void 0 !== PV ? PV : ""), jX(VV.sourceURL), String(null !== (tV = VV.sourceFunctionName) && void 0 !== tV ? tV : "").slice(0, 120), null !== (pV = VV.sourceCharPosition) && void 0 !== pV ? pV : null, cX(VV.startTime), cX(VV.executionStart), cX(VV.duration), cX(VV.forcedStyleAndLayoutDuration), cX(VV.pauseDuration)]
          }))]
        }(XV))
      })), VV
    }
    const kX = 12e4,
      LX = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      TX = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      wX = oV(LX, "sub"),
      nX = oV(LX, "done"),
      eX = oV(TX, "f"),
      sX = oV(TX, "done");
    class YX {
      constructor(VV, XV, PV, tV, pV) {
        this.gl = VV, this.clock = PV, this.options = pV, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.rc = (VV, XV) => {
          this.fences.poll(VV, XV), null !== this.until && VV >= this.until && this.endCapture()
        }, this.targetSwitch = VV => {
          if (null === this.until || VV !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const XV = this.gl.pass;
          if (XV.draws + XV.clears + XV.upBytes === 0 || VV.isContextLost()) return;
          const PV = [null, this.segsThisFrame.length, hV(this.clock.now()), null, null, XV.draws, XV.newPipes, XV.upBytes];
          this.fences.put(VV, PV, sX) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(PV), this.record.segs.push(PV))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new VX(XV), this.heartbeat = new tX(PV, this.rc), VV.onTargetSwitch = this.targetSwitch, VV.onBigUpload = this.bigUpload;
        const fV = this.fences;
        this.record = {
          version: 1,
          segFences: pV.segFences,
          get labelled() {
            return VV.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new QV(LX, 12e3),
          segs: new QV(TX, 4e4),
          ups: VV.ups,
          pipes: VV.pipes,
          links: VV.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return fV.polls
            },
            get lateN() {
              return fV.lateDone
            },
            get skipped() {
              return fV.skipped
            }
          },
          loaf: tV
        }
      }
      joined() {
        const VV = this.clock.now();
        this.record.joined.push(hV(VV)), this.setUntil(VV + kX), this.heartbeat.start(VV + kX)
      }
      view() {
        const VV = this.clock.now();
        this.record.view = hV(VV), this.framesSinceView = 0, null !== this.until && (this.setUntil(VV + 25e3), this.heartbeat.stopAt(VV + 25e3))
      }
      frame(VV, XV) {
        const PV = this.gl.takeFrame(),
          pV = this.gl.main,
          fV = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const IV = VV.headerWord(tV.L.FrameIndex);
        for (const tV of fV) tV[eX] = IV;
        if (null === this.until) return void this.gl.resetPass();
        const SV = VV.headerWord(tV.L.Pacing) & tV.ib.AheadMask,
          gV = [IV, hV(XV), null, null, null, PV.draws, PV.binds, PV.newPipes, PV.upCalls];
        gV.push(PV.upBytes, PV.allocBytes, PV.readbacks, this.gl.linksPending, SV);
        if ((PV.draws + PV.clears + PV.upCalls + PV.binds > 0 || this.uploadOwed) && null !== pV && !pV.isContextLost()) {
          const VV = hV(this.clock.now());
          this.fences.put(pV, gV, nX) && (gV[wX] = VV, this.lastFenced = gV, PV.flushes > 0 && this.options.flush(pV))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(gV)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(VV) {
        this.until = VV, this.record.until = hV(VV)
      }
      watched() {
        if (null === this.watchedNow) {
          const VV = null !== this.framesSinceView && this.framesSinceView < 300,
            XV = this.lastFenced,
            PV = null === XV || void 0 === XV ? void 0 : XV[wX],
            tV = null !== XV && null === XV[nX] && "number" === typeof PV && this.clock.now() - PV >= 100;
          this.watchedNow = VV || tV
        }
        return this.watchedNow
      }
    }
    let UX = null;

    function CX() {
      if (null !== UX) return UX;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, fV.g)().stallLabels = "1";
      const VV = WebGL2RenderingContext.prototype,
        XV = (PV = VV.fenceSync, VV => Reflect.apply(PV, VV, [mV, 0]));
      var PV;
      const tV = {
          flush: XX(VV.flush),
          segFences: "0" !== (0, pV.k)("stallSegs")
        },
        IV = new xV;
      IV.install(VV);
      const SV = {
        now: () => performance.now(),
        setTimeout: (VV, XV) => window.setTimeout(VV, XV),
        clearTimeout: VV => {
          window.clearTimeout(VV)
        }
      };
      return UX = new YX(IV, XV, SV, bX(), tV), window.bloxdStall = UX.record, UX
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);