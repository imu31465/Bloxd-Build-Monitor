export const id = 74;
export const ids = [74];
export const modules = {
  7073: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => bO,
      B: () => nO,
      E: () => gO,
      F: () => KO,
      G: () => cO,
      H: () => GO,
      I: () => UO,
      L: () => zO,
      O: () => DO,
      R: () => RO,
      b: () => BO,
      e: () => HO,
      g: () => QO,
      j: () => kO,
      l: () => wO,
      o: () => dO,
      q: () => hO,
      t: () => VO,
      w: () => LO,
      y: () => tO
    });
    const kO = {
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
      LO = "_vs2fs_location0";

    function zO(OO) {
      return OO.replace(`\nvec3 ${LO} = vec3(0);\n`, `\nout vec3 ${LO};\n`)
    }
    const nO = 0,
      dO = 4,
      BO = 6,
      HO = [0, 1, 2, 0, 2, 3],
      QO = 2048,
      hO = 4,
      VO = 256,
      tO = 64,
      gO = 268435456,
      wO = 65536,
      bO = /^#version [^\n]*\/\/ program (\S+)$/m;

    function DO(OO) {
      return null === OO.name ? `#${OO.id}` : `#${OO.id} ${OO.name}`
    }
    const UO = [],
      RO = new WeakMap,
      KO = new WeakMap,
      cO = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let FO = 1;
    const fO = new WeakMap;

    function GO(OO) {
      if (null === OO) return 0;
      let yO = fO.get(OO);
      return void 0 === yO && (yO = FO++, fO.set(OO, yO)), yO
    }
  },
  7082: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      c: () => zO,
      g: () => nO,
      k: () => dO
    });
    var kO = EO(7087);
    const LO = 20,
      zO = 24,
      nO = Reflect.apply;

    function dO(OO, yO, EO) {
      if (!OO) return;
      const LO = OO[yO];
      if ("function" === typeof LO) {
        const zO = EO(LO);
        OO[yO] = zO, (0, kO.j)(zO, LO)
      }
    }
  },
  55432: (OO, yO, EO) => {
    EO.d(yO, {
      startStallDebug: () => Fy
    });
    var kO = EO(7271),
      LO = EO(1527),
      zO = EO(6453),
      nO = EO(7073),
      dO = EO(7082);
    const BO = 5121,
      HO = 5120,
      QO = 5125,
      hO = 5124,
      VO = 5126,
      tO = 32819,
      gO = 32820,
      wO = 33635,
      bO = 33640,
      DO = 35899,
      UO = 35902,
      RO = 34042,
      KO = 36269,
      cO = 33319,
      FO = 33320,
      fO = 6410,
      GO = 6407,
      ZO = 36248,
      vO = 6408,
      JO = 36249,
      pO = new Map([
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

    function mO(OO, yO) {
      switch (yO) {
        case tO:
        case gO:
        case wO:
          return 2;
        case bO:
        case DO:
        case UO:
        case RO:
          return 4;
        case KO:
          return 8
      }
      return (yO === BO || yO === HO ? 1 : yO === VO || yO === QO || yO === hO ? 4 : 2) * function(OO) {
        switch (OO) {
          case cO:
          case FO:
          case fO:
            return 2;
          case GO:
          case ZO:
            return 3;
          case vO:
          case JO:
            return 4;
          default:
            return 1
        }
      }(OO)
    }

    function jO(OO) {
      var yO;
      return null !== (yO = pO.get(OO)) && void 0 !== yO ? yO : 4
    }

    function sO(OO, yO, EO, kO) {
      let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        zO = 0;
      for (let nO = 0; nO < Math.max(1, yO); nO++) zO += Math.max(1, EO >> nO) * Math.max(1, kO >> nO) * LO;
      return zO * jO(OO)
    }

    function oO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (OO instanceof ArrayBuffer) return OO.byteLength;
      if (!ArrayBuffer.isView(OO)) return 0;
      const kO = "BYTES_PER_ELEMENT" in OO ? OO.BYTES_PER_ELEMENT : 1,
        LO = OO.byteLength / kO,
        zO = EO > 0 ? EO : LO - yO;
      return Math.max(0, zO) * kO
    }

    function iO(OO) {
      return "number" === typeof OO ? OO : 0
    }

    function lO(OO, yO, EO, kO, LO) {
      var zO, nO, dO;
      const BO = function(OO) {
          var yO, EO, kO, LO, zO, nO, dO, BO;
          if ("object" !== typeof OO || null === OO || ArrayBuffer.isView(OO)) return null;
          const HO = null !== (yO = null === (EO = OO.constructor) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : "image",
            QO = OO,
            hO = null !== (kO = null !== (LO = null !== (zO = QO.naturalWidth) && void 0 !== zO ? zO : QO.videoWidth) && void 0 !== LO ? LO : QO.displayWidth) && void 0 !== kO ? kO : QO.width,
            VO = null !== (nO = null !== (dO = null !== (BO = QO.naturalHeight) && void 0 !== BO ? BO : QO.videoHeight) && void 0 !== dO ? dO : QO.displayHeight) && void 0 !== nO ? nO : QO.height;
          return "number" !== typeof hO || "number" !== typeof VO ? null : {
            kind: HO,
            width: hO,
            height: VO
          }
        }(OO),
        HO = "number" === typeof kO ? kO : null !== (zO = null === BO || void 0 === BO ? void 0 : BO.width) && void 0 !== zO ? zO : 0,
        QO = "number" === typeof LO ? LO : null !== (nO = null === BO || void 0 === BO ? void 0 : BO.height) && void 0 !== nO ? nO : 0;
      return {
        bytes: HO * QO * mO(iO(yO), iO(EO)),
        alloc: 0,
        w: HO,
        h: QO,
        kind: null !== (dO = null === BO || void 0 === BO ? void 0 : BO.kind) && void 0 !== dO ? dO : "image"
      }
    }

    function TO(OO, yO, EO, kO, LO, zO) {
      const nO = iO(yO),
        dO = iO(EO),
        BO = nO * dO * Math.max(1, iO(kO)) * mO(iO(LO), iO(zO));
      return null === OO || void 0 === OO ? {
        bytes: 0,
        alloc: BO,
        w: nO,
        h: dO,
        kind: ""
      } : "number" === typeof OO ? {
        bytes: BO,
        alloc: 0,
        w: nO,
        h: dO,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(OO) ? {
        bytes: BO,
        alloc: 0,
        w: nO,
        h: dO,
        kind: ""
      } : lO(OO, LO, zO, nO, dO)
    }

    function uO(OO, yO, EO) {
      return {
        bytes: "number" === typeof OO ? OO : oO(OO),
        alloc: 0,
        w: iO(yO),
        h: iO(EO),
        kind: "compressed"
      }
    }

    function qO(OO, yO, EO, kO) {
      return {
        bytes: oO(OO, iO(EO), iO(kO)),
        alloc: yO,
        w: null,
        h: null,
        kind: ""
      }
    }
    class xO {
      constructor(OO, yO) {
        this.cols = OO, this.max = yO, this.rows = [], this.dropped = 0
      }
      push(OO) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(OO), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function NO(OO, yO) {
      return OO.indexOf(yO)
    }

    function IO(OO) {
      return Math.round(10 * OO) / 10
    }
    const YO = 5e3,
      XO = ["at", "tag", "bh", "w", "h", "bytes", "callMs"],
      aO = ["at", "key", "pipe"],
      CO = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      PO = NO(CO, "read"),
      rO = NO(CO, "statusMs"),
      WO = NO(CO, "drawnBefore"),
      AO = NO(CO, "firstDrawAt");
    class eO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = OO, this.frame = {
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
        }, this.ups = new xO(XO, YO), this.pipes = new xO(aO, YO), this.links = new xO(CO, YO), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(OO) {
        return null === this.main || OO === this.main
      }
      takeFrame() {
        const OO = this.frame;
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
        }, OO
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
      install(OO) {
        const yO = (yO, EO) => {
          SO(OO, yO, ((OO, yO, kO) => (this.counted(OO) && EO(OO, yO), (0, dO.g)(kO, OO, yO))))
        };
        SO(OO, "fenceSync", ((OO, yO, EO) => (this.main = OO, (0, dO.g)(EO, OO, yO))));
        for (const EO of ["createTexture", "createBuffer"]) SO(OO, EO, ((OO, yO, EO) => {
          var kO;
          const LO = (0, dO.g)(EO, OO, yO),
            zO = null === (kO = window.bloxdRenderDebug) || void 0 === kO ? void 0 : kO.stallLabel;
          return null !== LO && "object" === typeof LO && zO && (this.labels.set(LO, zO), this.labelled++), LO
        }));
        yO("activeTexture", ((OO, yO) => {
          let [EO] = yO;
          this.unit = EO - nO.j.TEXTURE0
        })), yO("bindTexture", ((OO, yO) => {
          let [EO, kO] = yO;
          this.frame.binds++, this.textures.set(65536 * this.unit + EO, kO)
        }));
        for (const EO of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) yO(EO, ((OO, yO) => {
          this.frame.binds++;
          const kO = "bindBuffer" === EO ? yO[1] : yO[2];
          yO[0] === nO.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = kO : this.elements.set(this.vao, kO) : this.buffers.set(yO[0], kO)
        }));
        yO("bindVertexArray", ((OO, yO) => {
          let [EO] = yO;
          this.frame.binds++, this.vao = null !== EO && void 0 !== EO ? EO : null
        })), yO("bindSampler", (() => {
          this.frame.binds++
        })), yO("useProgram", ((OO, yO) => {
          let [EO] = yO;
          this.frame.binds++, this.program = null !== EO && void 0 !== EO ? EO : null
        })), yO("bindFramebuffer", ((OO, yO) => {
          let [EO, kO] = yO;
          if (this.frame.binds++, EO !== nO.j.FRAMEBUFFER && EO !== nO.j.DRAW_FRAMEBUFFER) return;
          const LO = null !== kO && void 0 !== kO ? kO : null;
          var zO;
          LO !== this.drawTarget && (null === (zO = this.onTargetSwitch) || void 0 === zO || zO.call(this, OO));
          this.drawTarget = LO
        }));
        for (const EO of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) yO(EO, (() => {
          this.draw()
        }));
        for (const EO of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) yO(EO, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        yO("flush", (() => {
          this.frame.flushes++
        }));
        for (const EO of ["readPixels", "getBufferSubData"]) yO(EO, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(yO), this.installUploads(OO), this.installLinks(OO, yO), SO(OO, "getExtension", ((OO, yO, EO) => {
          const kO = (0, dO.g)(EO, OO, yO);
          return "WEBGL_multi_draw" === yO[0] && null !== kO && "object" === typeof kO && this.wrapMultiDraw(OO, kO), kO
        }))
      }
      draw() {
        var OO, yO;
        this.frame.draws++, this.pass.draws++;
        const EO = this.program;
        if (null === EO || this.drawn.has(EO)) return;
        this.drawn.add(EO), this.frame.newPipes++, this.pass.newPipes++;
        const kO = IO(this.now()),
          LO = this.programs.get(EO);
        null !== LO && void 0 !== LO && LO.link && null === LO.link[AO] && (LO.link[AO] = kO), this.pipes.push([kO, null !== (OO = null === LO || void 0 === LO ? void 0 : LO.name) && void 0 !== OO ? OO : "?", null !== (yO = null === LO || void 0 === LO ? void 0 : LO.id) && void 0 !== yO ? yO : 0])
      }
      wrapMultiDraw(OO, yO) {
        var EO = this;
        const kO = yO;
        if (!kO.bloxdStall) {
          kO.bloxdStall = !0;
          for (const LO of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const zO = kO[LO];
            "function" === typeof zO && (kO[LO] = function() {
              EO.counted(OO) && EO.draw();
              for (var kO = arguments.length, LO = new Array(kO), nO = 0; nO < kO; nO++) LO[nO] = arguments[nO];
              return (0, dO.g)(zO, yO, LO)
            })
          }
        }
      }
      installAllocations(OO) {
        OO("texStorage2D", ((OO, yO) => {
          const [, EO, kO, LO, zO] = yO;
          this.frame.allocBytes += sO(kO, EO, LO, zO)
        })), OO("texStorage3D", ((OO, yO) => {
          const [, EO, kO, LO, zO, nO] = yO;
          this.frame.allocBytes += sO(kO, EO, LO, zO, nO)
        })), OO("renderbufferStorage", ((OO, yO) => {
          const [, EO, kO, LO] = yO;
          this.frame.allocBytes += kO * LO * jO(EO)
        })), OO("renderbufferStorageMultisample", ((OO, yO) => {
          const [, EO, kO, LO, zO] = yO;
          this.frame.allocBytes += Math.max(1, EO) * LO * zO * jO(kO)
        }))
      }
      installUploads(OO) {
        const yO = (yO, EO) => {
          SO(OO, yO, ((OO, kO, LO) => {
            if (!this.counted(OO)) return (0, dO.g)(LO, OO, kO);
            const zO = this.now(),
              nO = (0, dO.g)(LO, OO, kO);
            return this.uploaded(yO, kO, EO(kO), zO, this.now() - zO), nO
          }))
        };
        yO("texImage2D", (OO => 6 === OO.length ? lO(OO[5], OO[3], OO[4]) : TO(OO[8], OO[3], OO[4], 1, OO[6], OO[7]))), yO("texSubImage2D", (OO => 7 === OO.length ? lO(OO[6], OO[4], OO[5]) : TO(OO[8], OO[4], OO[5], 1, OO[6], OO[7]))), yO("texImage3D", (OO => TO(OO[9], OO[3], OO[4], OO[5], OO[7], OO[8]))), yO("texSubImage3D", (OO => TO(OO[10], OO[5], OO[6], OO[7], OO[8], OO[9]))), yO("compressedTexImage2D", (OO => uO(OO[6], OO[3], OO[4]))), yO("compressedTexSubImage2D", (OO => uO(OO[7], OO[4], OO[5]))), yO("bufferData", (OO => "number" === typeof OO[1] ? qO(0, OO[1]) : qO(OO[1], 0, OO[3], OO[4]))), yO("bufferSubData", (OO => qO(OO[2], 0, OO[3], OO[4])))
      }
      uploaded(OO, yO, EO, kO, LO) {
        if (this.frame.allocBytes += EO.alloc, 0 !== EO.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += EO.bytes, this.pass.upBytes += EO.bytes, EO.bytes >= 65536 || LO >= 10) {
            const zO = this.tagOf(OO, yO[0]);
            this.ups.push([IO(kO), zO, EO.kind ? `${OO}:${EO.kind}` : OO, EO.w, EO.h, EO.bytes, IO(LO)])
          }
          var zO;
          if (EO.bytes >= 1048576) null === (zO = this.onBigUpload) || void 0 === zO || zO.call(this)
        }
      }
      tagOf(OO, yO) {
        let EO;
        if (OO.startsWith("buffer")) EO = yO !== nO.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(yO) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const OO = yO > nO.j.TEXTURE_CUBE_MAP && yO <= nO.j.TEXTURE_CUBE_MAP + 7 ? nO.j.TEXTURE_CUBE_MAP : yO;
          EO = this.textures.get(65536 * this.unit + OO)
        }
        return EO && this.labels.get(EO) || "?"
      }
      installLinks(OO, yO) {
        yO("shaderSource", ((OO, yO) => {
          let [EO, kO] = yO;
          "string" === typeof kO && this.sources.set(EO, kO)
        })), yO("attachShader", ((OO, yO) => {
          var EO;
          let [kO, LO] = yO;
          const zO = null !== (EO = this.attached.get(kO)) && void 0 !== EO ? EO : [];
          zO.push(LO), this.attached.set(kO, zO)
        })), yO("linkProgram", ((OO, yO) => {
          var EO;
          let [kO] = yO;
          const LO = null !== (EO = this.programs.get(kO)) && void 0 !== EO ? EO : {
            id: this.nextProgram++,
            name: this.nameOf(kO),
            link: null
          };
          this.programs.set(kO, LO), LO.link && null === LO.link[PO] && this.linksPending--, LO.link = [LO.id, LO.name, IO(this.now()), null, null, 0, null], this.linksPending++, this.links.push(LO.link)
        })), SO(OO, "getProgramParameter", ((OO, yO, EO) => {
          var kO;
          const LO = yO[1] === nO.j.LINK_STATUS && this.counted(OO) ? this.programs.get(yO[0]) : void 0;
          if (null !== (null === LO || void 0 === LO || null === (kO = LO.link) || void 0 === kO ? void 0 : kO[PO])) return (0, dO.g)(EO, OO, yO);
          const zO = this.now(),
            BO = (0, dO.g)(EO, OO, yO),
            HO = this.now(),
            QO = LO.link;
          return QO[PO] = IO(HO), QO[rO] = IO(HO - zO), QO[WO] = null === QO[AO] ? 0 : 1, this.linksPending--, BO
        }))
      }
      nameOf(OO) {
        for (const LO of null !== (yO = this.attached.get(OO)) && void 0 !== yO ? yO : []) {
          var yO, EO, kO;
          const OO = null === (EO = nO.A.exec(null !== (kO = this.sources.get(LO)) && void 0 !== kO ? kO : "")) || void 0 === EO ? void 0 : EO[1];
          if (OO) return OO
        }
        return "?"
      }
    }

    function SO(OO, yO, EO) {
      (0, dO.k)(OO, yO, (OO => function() {
        for (var yO = arguments.length, kO = new Array(yO), LO = 0; LO < yO; LO++) kO[LO] = arguments[LO];
        return EO(this, kO, OO)
      }))
    }
    const MO = 37143;
    class Oy {
      constructor(OO) {
        this.fenceSync = OO, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(OO, yO, EO) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const kO = this.fenceSync(OO);
        return null === kO ? (this.skipped++, !1) : (this.pending.push({
          gl: OO,
          sync: kO,
          row: yO,
          doneCol: EO
        }), !0)
      }
      poll(OO, yO) {
        if (0 === this.pending.length) return;
        this.polls++;
        const EO = null === yO || OO - yO > 8;
        let kO = 0;
        for (const LO of this.pending) {
          if (LO.gl.isContextLost()) {
            kO++;
            continue
          }
          const yO = LO.gl.getSyncParameter(LO.sync, 37140);
          if (37144 === yO) break;
          37145 === yO ? (LO.row[LO.doneCol] = IO(OO), LO.row[LO.doneCol + 1] = EO ? 1 : 0, EO && this.lateDone++, LO.gl.deleteSync(LO.sync), kO++) : (LO.row[LO.doneCol + 1] = -1, kO++)
        }
        this.pending.splice(0, kO)
      }
      dropAll() {
        for (const OO of this.pending) OO.gl.isContextLost() || OO.gl.deleteSync(OO.sync);
        this.pending.length = 0
      }
    }

    function yy(OO) {
      return yO => {
        Reflect.apply(OO, yO, [])
      }
    }
    const Ey = ["due", "ran", "n"];
    class ky {
      constructor(OO, yO) {
        this.clock = OO, this.pR = yO, this.rows = new xO(Ey, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.xh = () => {
          const OO = this.clock.now();
          this.keep(this.due, OO);
          const yO = this.lastRan;
          this.lastRan = OO, this.pR(OO, yO), OO >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(OO) {
        this.stopAtMs = OO, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(OO) {
        this.stopAtMs = OO
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.xh, 4)
      }
      keep(OO, yO) {
        const EO = yO - OO <= 2;
        if (EO && null !== this.run) return this.run[1] = IO(yO), void this.run[2]++;
        const kO = [IO(OO), IO(yO), 1];
        this.run = this.rows.push(kO) && EO ? kO : null
      }
    }
    var Ly = EO(1546);
    const zy = 40,
      ny = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      dy = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class By extends xO {
      constructor() {
        super(ny, 6e3), this.scriptCols = dy, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function Hy(OO) {
      const yO = String(null !== OO && void 0 !== OO ? OO : ""),
        EO = yO.search(/[?#]/);
      return (EO < 0 ? yO : yO.slice(0, EO)).slice(0, 300)
    }

    function Qy(OO) {
      const yO = String(null !== OO && void 0 !== OO ? OO : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(yO) ? Hy(yO) : yO).slice(0, 200)
    }

    function hy(OO) {
      return "number" === typeof OO ? IO(OO) : null
    }

    function Vy() {
      const OO = new By;
      return OO.supported = null !== (0, Ly.c)("long-animation-frame", (yO => {
        OO.push(function(OO) {
          const yO = Array.from(OO.scripts);
          return [hy(OO.startTime), hy(OO.duration), hy(OO.blockingDuration), hy(OO.renderStart), hy(OO.styleAndLayoutStart), Math.max(0, yO.length - zy), yO.slice(0, zy).map((OO => {
            var yO, EO, kO, LO;
            return [String(null !== (yO = OO.name) && void 0 !== yO ? yO : "").slice(0, 80), Qy(OO.invoker), String(null !== (EO = OO.invokerType) && void 0 !== EO ? EO : ""), Hy(OO.sourceURL), String(null !== (kO = OO.sourceFunctionName) && void 0 !== kO ? kO : "").slice(0, 120), null !== (LO = OO.sourceCharPosition) && void 0 !== LO ? LO : null, hy(OO.startTime), hy(OO.executionStart), hy(OO.duration), hy(OO.forcedStyleAndLayoutDuration), hy(OO.pauseDuration)]
          }))]
        }(yO))
      })), OO
    }
    const ty = 12e4,
      gy = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      wy = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      by = NO(gy, "sub"),
      Dy = NO(gy, "done"),
      Uy = NO(wy, "f"),
      Ry = NO(wy, "done");
    class Ky {
      constructor(OO, yO, EO, kO, LO) {
        this.gl = OO, this.clock = EO, this.options = LO, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.xh = (OO, yO) => {
          this.fences.poll(OO, yO), null !== this.until && OO >= this.until && this.endCapture()
        }, this.targetSwitch = OO => {
          if (null === this.until || OO !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const yO = this.gl.pass;
          if (yO.draws + yO.clears + yO.upBytes === 0 || OO.isContextLost()) return;
          const EO = [null, this.segsThisFrame.length, IO(this.clock.now()), null, null, yO.draws, yO.newPipes, yO.upBytes];
          this.fences.put(OO, EO, Ry) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(EO), this.record.segs.push(EO))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Oy(yO), this.heartbeat = new ky(EO, this.xh), OO.onTargetSwitch = this.targetSwitch, OO.onBigUpload = this.bigUpload;
        const zO = this.fences;
        this.record = {
          version: 1,
          segFences: LO.segFences,
          get labelled() {
            return OO.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new xO(gy, 12e3),
          segs: new xO(wy, 4e4),
          ups: OO.ups,
          pipes: OO.pipes,
          links: OO.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return zO.polls
            },
            get lateN() {
              return zO.lateDone
            },
            get skipped() {
              return zO.skipped
            }
          },
          loaf: kO
        }
      }
      joined() {
        const OO = this.clock.now();
        this.record.joined.push(IO(OO)), this.setUntil(OO + ty), this.heartbeat.start(OO + ty)
      }
      view() {
        const OO = this.clock.now();
        this.record.view = IO(OO), this.framesSinceView = 0, null !== this.until && (this.setUntil(OO + 25e3), this.heartbeat.stopAt(OO + 25e3))
      }
      frame(OO, yO) {
        const EO = this.gl.takeFrame(),
          LO = this.gl.main,
          zO = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const nO = OO.headerWord(kO.I.FrameIndex);
        for (const kO of zO) kO[Uy] = nO;
        if (null === this.until) return void this.gl.resetPass();
        const dO = OO.headerWord(kO.I.Pacing) & kO.gb.AheadMask,
          BO = [nO, IO(yO), null, null, null, EO.draws, EO.binds, EO.newPipes, EO.upCalls];
        BO.push(EO.upBytes, EO.allocBytes, EO.readbacks, this.gl.linksPending, dO);
        if ((EO.draws + EO.clears + EO.upCalls + EO.binds > 0 || this.uploadOwed) && null !== LO && !LO.isContextLost()) {
          const OO = IO(this.clock.now());
          this.fences.put(LO, BO, Dy) && (BO[by] = OO, this.lastFenced = BO, EO.flushes > 0 && this.options.flush(LO))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(BO)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(OO) {
        this.until = OO, this.record.until = IO(OO)
      }
      watched() {
        if (null === this.watchedNow) {
          const OO = null !== this.framesSinceView && this.framesSinceView < 300,
            yO = this.lastFenced,
            EO = null === yO || void 0 === yO ? void 0 : yO[by],
            kO = null !== yO && null === yO[Dy] && "number" === typeof EO && this.clock.now() - EO >= 100;
          this.watchedNow = OO || kO
        }
        return this.watchedNow
      }
    }
    let cy = null;

    function Fy() {
      if (null !== cy) return cy;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, zO.f)().stallLabels = "1";
      const OO = WebGL2RenderingContext.prototype,
        yO = (EO = OO.fenceSync, OO => Reflect.apply(EO, OO, [MO, 0]));
      var EO;
      const kO = {
          flush: yy(OO.flush),
          segFences: "0" !== (0, LO.m)("stallSegs")
        },
        nO = new eO;
      nO.install(OO);
      const dO = {
        now: () => performance.now(),
        setTimeout: (OO, yO) => window.setTimeout(OO, yO),
        clearTimeout: OO => {
          window.clearTimeout(OO)
        }
      };
      return cy = new Ky(nO, yO, dO, Vy(), kO), window.bloxdStall = cy.record, cy
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);