export const id = 72;
export const ids = [72];
export const modules = {
  6354: (FF, cF, IF) => {
    IF.d(cF, {
      A: () => BF,
      B: () => uF,
      E: () => YF,
      H: () => tF,
      I: () => RF,
      L: () => MF,
      M: () => SF,
      O: () => AF,
      Q: () => JF,
      S: () => VF,
      d: () => bF,
      e: () => oF,
      h: () => rF,
      i: () => KF,
      l: () => zF,
      n: () => iF,
      r: () => GF,
      s: () => kF,
      w: () => sF,
      x: () => QF
    });
    const KF = {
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
      sF = "_vs2fs_location0";

    function AF(FF) {
      return FF.replace(`\nvec3 ${sF} = vec3(0);\n`, `\nout vec3 ${sF};\n`)
    }
    const uF = 0,
      iF = 4,
      bF = 6,
      oF = [0, 1, 2, 0, 2, 3],
      rF = 2048,
      GF = 4,
      kF = 256,
      QF = 64,
      YF = 268435456,
      zF = 65536,
      BF = /^#version [^\n]*\/\/ program (\S+)$/m;

    function JF(FF) {
      return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
    }
    const SF = [],
      VF = new WeakMap,
      tF = new WeakMap,
      RF = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let pF = 1;
    const fF = new WeakMap;

    function MF(FF) {
      if (null === FF) return 0;
      let cF = fF.get(FF);
      return void 0 === cF && (cF = pF++, fF.set(FF, cF)), cF
    }
  },
  6359: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      f: () => AF,
      g: () => uF,
      i: () => iF
    });
    var KF = IF(6362);
    const sF = 20,
      AF = 24,
      uF = Reflect.apply;

    function iF(FF, cF, IF) {
      if (!FF) return;
      const sF = FF[cF];
      if ("function" === typeof sF) {
        const AF = IF(sF);
        FF[cF] = AF, (0, KF.v)(AF, sF)
      }
    }
  },
  57433: (FF, cF, IF) => {
    IF.d(cF, {
      startStallDebug: () => pc
    });
    var KF = IF(6512),
      sF = IF(4290),
      AF = IF(5839),
      uF = IF(6354),
      iF = IF(6359);
    const bF = 5121,
      oF = 5120,
      rF = 5125,
      GF = 5124,
      kF = 5126,
      QF = 32819,
      YF = 32820,
      zF = 33635,
      BF = 33640,
      JF = 35899,
      SF = 35902,
      VF = 34042,
      tF = 36269,
      RF = 33319,
      pF = 33320,
      fF = 6410,
      MF = 6407,
      eF = 36248,
      DF = 6408,
      LF = 36249,
      CF = new Map([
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

    function xF(FF, cF) {
      switch (cF) {
        case QF:
        case YF:
        case zF:
          return 2;
        case BF:
        case JF:
        case SF:
        case VF:
          return 4;
        case tF:
          return 8
      }
      return (cF === bF || cF === oF ? 1 : cF === kF || cF === rF || cF === GF ? 4 : 2) * function(FF) {
        switch (FF) {
          case RF:
          case pF:
          case fF:
            return 2;
          case MF:
          case eF:
            return 3;
          case DF:
          case LF:
            return 4;
          default:
            return 1
        }
      }(FF)
    }

    function aF(FF) {
      var cF;
      return null !== (cF = CF.get(FF)) && void 0 !== cF ? cF : 4
    }

    function qF(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        AF = 0;
      for (let uF = 0; uF < Math.max(1, cF); uF++) AF += Math.max(1, IF >> uF) * Math.max(1, KF >> uF) * sF;
      return AF * aF(FF)
    }

    function PF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (FF instanceof ArrayBuffer) return FF.byteLength;
      if (!ArrayBuffer.isView(FF)) return 0;
      const KF = "BYTES_PER_ELEMENT" in FF ? FF.BYTES_PER_ELEMENT : 1,
        sF = FF.byteLength / KF,
        AF = IF > 0 ? IF : sF - cF;
      return Math.max(0, AF) * KF
    }

    function TF(FF) {
      return "number" === typeof FF ? FF : 0
    }

    function dF(FF, cF, IF, KF, sF) {
      var AF, uF, iF;
      const bF = function(FF) {
          var cF, IF, KF, sF, AF, uF, iF, bF;
          if ("object" !== typeof FF || null === FF || ArrayBuffer.isView(FF)) return null;
          const oF = null !== (cF = null === (IF = FF.constructor) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : "image",
            rF = FF,
            GF = null !== (KF = null !== (sF = null !== (AF = rF.naturalWidth) && void 0 !== AF ? AF : rF.videoWidth) && void 0 !== sF ? sF : rF.displayWidth) && void 0 !== KF ? KF : rF.width,
            kF = null !== (uF = null !== (iF = null !== (bF = rF.naturalHeight) && void 0 !== bF ? bF : rF.videoHeight) && void 0 !== iF ? iF : rF.displayHeight) && void 0 !== uF ? uF : rF.height;
          return "number" !== typeof GF || "number" !== typeof kF ? null : {
            kind: oF,
            width: GF,
            height: kF
          }
        }(FF),
        oF = "number" === typeof KF ? KF : null !== (AF = null === bF || void 0 === bF ? void 0 : bF.width) && void 0 !== AF ? AF : 0,
        rF = "number" === typeof sF ? sF : null !== (uF = null === bF || void 0 === bF ? void 0 : bF.height) && void 0 !== uF ? uF : 0;
      return {
        bytes: oF * rF * xF(TF(cF), TF(IF)),
        alloc: 0,
        w: oF,
        h: rF,
        kind: null !== (iF = null === bF || void 0 === bF ? void 0 : bF.kind) && void 0 !== iF ? iF : "image"
      }
    }

    function XF(FF, cF, IF, KF, sF, AF) {
      const uF = TF(cF),
        iF = TF(IF),
        bF = uF * iF * Math.max(1, TF(KF)) * xF(TF(sF), TF(AF));
      return null === FF || void 0 === FF ? {
        bytes: 0,
        alloc: bF,
        w: uF,
        h: iF,
        kind: ""
      } : "number" === typeof FF ? {
        bytes: bF,
        alloc: 0,
        w: uF,
        h: iF,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(FF) ? {
        bytes: bF,
        alloc: 0,
        w: uF,
        h: iF,
        kind: ""
      } : dF(FF, sF, AF, uF, iF)
    }

    function yF(FF, cF, IF) {
      return {
        bytes: "number" === typeof FF ? FF : PF(FF),
        alloc: 0,
        w: TF(cF),
        h: TF(IF),
        kind: "compressed"
      }
    }

    function lF(FF, cF, IF, KF) {
      return {
        bytes: PF(FF, TF(IF), TF(KF)),
        alloc: cF,
        w: null,
        h: null,
        kind: ""
      }
    }
    class HF {
      constructor(FF, cF) {
        this.cols = FF, this.max = cF, this.rows = [], this.dropped = 0
      }
      push(FF) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(FF), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function OF(FF, cF) {
      return FF.indexOf(cF)
    }

    function UF(FF) {
      return Math.round(10 * FF) / 10
    }
    const hF = 5e3,
      mF = ["at", "tag", "fG", "w", "h", "bytes", "callMs"],
      nF = ["at", "key", "pipe"],
      ZF = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      jF = OF(ZF, "read"),
      NF = OF(ZF, "statusMs"),
      wF = OF(ZF, "drawnBefore"),
      EF = OF(ZF, "firstDrawAt");
    class gF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = FF, this.frame = {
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
        }, this.ups = new HF(mF, hF), this.pipes = new HF(nF, hF), this.links = new HF(ZF, hF), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(FF) {
        return null === this.main || FF === this.main
      }
      takeFrame() {
        const FF = this.frame;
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
        }, FF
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
      install(FF) {
        const cF = (cF, IF) => {
          WF(FF, cF, ((FF, cF, KF) => (this.counted(FF) && IF(FF, cF), (0, iF.g)(KF, FF, cF))))
        };
        WF(FF, "fenceSync", ((FF, cF, IF) => (this.main = FF, (0, iF.g)(IF, FF, cF))));
        for (const IF of ["createTexture", "createBuffer"]) WF(FF, IF, ((FF, cF, IF) => {
          var KF;
          const sF = (0, iF.g)(IF, FF, cF),
            AF = null === (KF = window.bloxdRenderDebug) || void 0 === KF ? void 0 : KF.stallLabel;
          return null !== sF && "object" === typeof sF && AF && (this.labels.set(sF, AF), this.labelled++), sF
        }));
        cF("activeTexture", ((FF, cF) => {
          let [IF] = cF;
          this.unit = IF - uF.i.TEXTURE0
        })), cF("bindTexture", ((FF, cF) => {
          let [IF, KF] = cF;
          this.frame.binds++, this.textures.set(65536 * this.unit + IF, KF)
        }));
        for (const IF of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) cF(IF, ((FF, cF) => {
          this.frame.binds++;
          const KF = "bindBuffer" === IF ? cF[1] : cF[2];
          cF[0] === uF.i.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = KF : this.elements.set(this.vao, KF) : this.buffers.set(cF[0], KF)
        }));
        cF("bindVertexArray", ((FF, cF) => {
          let [IF] = cF;
          this.frame.binds++, this.vao = null !== IF && void 0 !== IF ? IF : null
        })), cF("bindSampler", (() => {
          this.frame.binds++
        })), cF("useProgram", ((FF, cF) => {
          let [IF] = cF;
          this.frame.binds++, this.program = null !== IF && void 0 !== IF ? IF : null
        })), cF("bindFramebuffer", ((FF, cF) => {
          let [IF, KF] = cF;
          if (this.frame.binds++, IF !== uF.i.FRAMEBUFFER && IF !== uF.i.DRAW_FRAMEBUFFER) return;
          const sF = null !== KF && void 0 !== KF ? KF : null;
          var AF;
          sF !== this.drawTarget && (null === (AF = this.onTargetSwitch) || void 0 === AF || AF.call(this, FF));
          this.drawTarget = sF
        }));
        for (const IF of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) cF(IF, (() => {
          this.draw()
        }));
        for (const IF of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) cF(IF, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        cF("flush", (() => {
          this.frame.flushes++
        }));
        for (const IF of ["readPixels", "getBufferSubData"]) cF(IF, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(cF), this.installUploads(FF), this.installLinks(FF, cF), WF(FF, "getExtension", ((FF, cF, IF) => {
          const KF = (0, iF.g)(IF, FF, cF);
          return "WEBGL_multi_draw" === cF[0] && null !== KF && "object" === typeof KF && this.wrapMultiDraw(FF, KF), KF
        }))
      }
      draw() {
        var FF, cF;
        this.frame.draws++, this.pass.draws++;
        const IF = this.program;
        if (null === IF || this.drawn.has(IF)) return;
        this.drawn.add(IF), this.frame.newPipes++, this.pass.newPipes++;
        const KF = UF(this.now()),
          sF = this.programs.get(IF);
        null !== sF && void 0 !== sF && sF.link && null === sF.link[EF] && (sF.link[EF] = KF), this.pipes.push([KF, null !== (FF = null === sF || void 0 === sF ? void 0 : sF.name) && void 0 !== FF ? FF : "?", null !== (cF = null === sF || void 0 === sF ? void 0 : sF.id) && void 0 !== cF ? cF : 0])
      }
      wrapMultiDraw(FF, cF) {
        var IF = this;
        const KF = cF;
        if (!KF.bloxdStall) {
          KF.bloxdStall = !0;
          for (const sF of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const AF = KF[sF];
            "function" === typeof AF && (KF[sF] = function() {
              IF.counted(FF) && IF.draw();
              for (var KF = arguments.length, sF = new Array(KF), uF = 0; uF < KF; uF++) sF[uF] = arguments[uF];
              return (0, iF.g)(AF, cF, sF)
            })
          }
        }
      }
      installAllocations(FF) {
        FF("texStorage2D", ((FF, cF) => {
          const [, IF, KF, sF, AF] = cF;
          this.frame.allocBytes += qF(KF, IF, sF, AF)
        })), FF("texStorage3D", ((FF, cF) => {
          const [, IF, KF, sF, AF, uF] = cF;
          this.frame.allocBytes += qF(KF, IF, sF, AF, uF)
        })), FF("renderbufferStorage", ((FF, cF) => {
          const [, IF, KF, sF] = cF;
          this.frame.allocBytes += KF * sF * aF(IF)
        })), FF("renderbufferStorageMultisample", ((FF, cF) => {
          const [, IF, KF, sF, AF] = cF;
          this.frame.allocBytes += Math.max(1, IF) * sF * AF * aF(KF)
        }))
      }
      installUploads(FF) {
        const cF = (cF, IF) => {
          WF(FF, cF, ((FF, KF, sF) => {
            if (!this.counted(FF)) return (0, iF.g)(sF, FF, KF);
            const AF = this.now(),
              uF = (0, iF.g)(sF, FF, KF);
            return this.uploaded(cF, KF, IF(KF), AF, this.now() - AF), uF
          }))
        };
        cF("texImage2D", (FF => 6 === FF.length ? dF(FF[5], FF[3], FF[4]) : XF(FF[8], FF[3], FF[4], 1, FF[6], FF[7]))), cF("texSubImage2D", (FF => 7 === FF.length ? dF(FF[6], FF[4], FF[5]) : XF(FF[8], FF[4], FF[5], 1, FF[6], FF[7]))), cF("texImage3D", (FF => XF(FF[9], FF[3], FF[4], FF[5], FF[7], FF[8]))), cF("texSubImage3D", (FF => XF(FF[10], FF[5], FF[6], FF[7], FF[8], FF[9]))), cF("compressedTexImage2D", (FF => yF(FF[6], FF[3], FF[4]))), cF("compressedTexSubImage2D", (FF => yF(FF[7], FF[4], FF[5]))), cF("bufferData", (FF => "number" === typeof FF[1] ? lF(0, FF[1]) : lF(FF[1], 0, FF[3], FF[4]))), cF("bufferSubData", (FF => lF(FF[2], 0, FF[3], FF[4])))
      }
      uploaded(FF, cF, IF, KF, sF) {
        if (this.frame.allocBytes += IF.alloc, 0 !== IF.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += IF.bytes, this.pass.upBytes += IF.bytes, IF.bytes >= 65536 || sF >= 10) {
            const AF = this.tagOf(FF, cF[0]);
            this.ups.push([UF(KF), AF, IF.kind ? `${FF}:${IF.kind}` : FF, IF.w, IF.h, IF.bytes, UF(sF)])
          }
          var AF;
          if (IF.bytes >= 1048576) null === (AF = this.onBigUpload) || void 0 === AF || AF.call(this)
        }
      }
      tagOf(FF, cF) {
        let IF;
        if (FF.startsWith("buffer")) IF = cF !== uF.i.ELEMENT_ARRAY_BUFFER ? this.buffers.get(cF) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const FF = cF > uF.i.TEXTURE_CUBE_MAP && cF <= uF.i.TEXTURE_CUBE_MAP + 7 ? uF.i.TEXTURE_CUBE_MAP : cF;
          IF = this.textures.get(65536 * this.unit + FF)
        }
        return IF && this.labels.get(IF) || "?"
      }
      installLinks(FF, cF) {
        cF("shaderSource", ((FF, cF) => {
          let [IF, KF] = cF;
          "string" === typeof KF && this.sources.set(IF, KF)
        })), cF("attachShader", ((FF, cF) => {
          var IF;
          let [KF, sF] = cF;
          const AF = null !== (IF = this.attached.get(KF)) && void 0 !== IF ? IF : [];
          AF.push(sF), this.attached.set(KF, AF)
        })), cF("linkProgram", ((FF, cF) => {
          var IF;
          let [KF] = cF;
          const sF = null !== (IF = this.programs.get(KF)) && void 0 !== IF ? IF : {
            id: this.nextProgram++,
            name: this.nameOf(KF),
            link: null
          };
          this.programs.set(KF, sF), sF.link && null === sF.link[jF] && this.linksPending--, sF.link = [sF.id, sF.name, UF(this.now()), null, null, 0, null], this.linksPending++, this.links.push(sF.link)
        })), WF(FF, "getProgramParameter", ((FF, cF, IF) => {
          var KF;
          const sF = cF[1] === uF.i.LINK_STATUS && this.counted(FF) ? this.programs.get(cF[0]) : void 0;
          if (null !== (null === sF || void 0 === sF || null === (KF = sF.link) || void 0 === KF ? void 0 : KF[jF])) return (0, iF.g)(IF, FF, cF);
          const AF = this.now(),
            bF = (0, iF.g)(IF, FF, cF),
            oF = this.now(),
            rF = sF.link;
          return rF[jF] = UF(oF), rF[NF] = UF(oF - AF), rF[wF] = null === rF[EF] ? 0 : 1, this.linksPending--, bF
        }))
      }
      nameOf(FF) {
        for (const sF of null !== (cF = this.attached.get(FF)) && void 0 !== cF ? cF : []) {
          var cF, IF, KF;
          const FF = null === (IF = uF.A.exec(null !== (KF = this.sources.get(sF)) && void 0 !== KF ? KF : "")) || void 0 === IF ? void 0 : IF[1];
          if (FF) return FF
        }
        return "?"
      }
    }

    function WF(FF, cF, IF) {
      (0, iF.i)(FF, cF, (FF => function() {
        for (var cF = arguments.length, KF = new Array(cF), sF = 0; sF < cF; sF++) KF[sF] = arguments[sF];
        return IF(this, KF, FF)
      }))
    }
    const vF = 37143;
    class Fc {
      constructor(FF) {
        this.fenceSync = FF, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(FF, cF, IF) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const KF = this.fenceSync(FF);
        return null === KF ? (this.skipped++, !1) : (this.pending.push({
          gl: FF,
          sync: KF,
          row: cF,
          doneCol: IF
        }), !0)
      }
      poll(FF, cF) {
        if (0 === this.pending.length) return;
        this.polls++;
        const IF = null === cF || FF - cF > 8;
        let KF = 0;
        for (const sF of this.pending) {
          if (sF.gl.isContextLost()) {
            KF++;
            continue
          }
          const cF = sF.gl.getSyncParameter(sF.sync, 37140);
          if (37144 === cF) break;
          37145 === cF ? (sF.row[sF.doneCol] = UF(FF), sF.row[sF.doneCol + 1] = IF ? 1 : 0, IF && this.lateDone++, sF.gl.deleteSync(sF.sync), KF++) : (sF.row[sF.doneCol + 1] = -1, KF++)
        }
        this.pending.splice(0, KF)
      }
      dropAll() {
        for (const FF of this.pending) FF.gl.isContextLost() || FF.gl.deleteSync(FF.sync);
        this.pending.length = 0
      }
    }

    function cc(FF) {
      return cF => {
        Reflect.apply(FF, cF, [])
      }
    }
    const Ic = ["due", "ran", "n"];
    class Kc {
      constructor(FF, cF) {
        this.clock = FF, this.YV = cF, this.rows = new HF(Ic, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.mG = () => {
          const FF = this.clock.now();
          this.keep(this.due, FF);
          const cF = this.lastRan;
          this.lastRan = FF, this.YV(FF, cF), FF >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(FF) {
        this.stopAtMs = FF, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(FF) {
        this.stopAtMs = FF
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.mG, 4)
      }
      keep(FF, cF) {
        const IF = cF - FF <= 2;
        if (IF && null !== this.run) return this.run[1] = UF(cF), void this.run[2]++;
        const KF = [UF(FF), UF(cF), 1];
        this.run = this.rows.push(KF) && IF ? KF : null
      }
    }
    var sc = IF(1560);
    const Ac = 40,
      uc = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      ic = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class bc extends HF {
      constructor() {
        super(uc, 6e3), this.scriptCols = ic, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function oc(FF) {
      const cF = String(null !== FF && void 0 !== FF ? FF : ""),
        IF = cF.search(/[?#]/);
      return (IF < 0 ? cF : cF.slice(0, IF)).slice(0, 300)
    }

    function rc(FF) {
      const cF = String(null !== FF && void 0 !== FF ? FF : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(cF) ? oc(cF) : cF).slice(0, 200)
    }

    function Gc(FF) {
      return "number" === typeof FF ? UF(FF) : null
    }

    function kc() {
      const FF = new bc;
      return FF.supported = null !== (0, sc.d)("long-animation-frame", (cF => {
        FF.push(function(FF) {
          const cF = Array.from(FF.scripts);
          return [Gc(FF.startTime), Gc(FF.duration), Gc(FF.blockingDuration), Gc(FF.renderStart), Gc(FF.styleAndLayoutStart), Math.max(0, cF.length - Ac), cF.slice(0, Ac).map((FF => {
            var cF, IF, KF, sF;
            return [String(null !== (cF = FF.name) && void 0 !== cF ? cF : "").slice(0, 80), rc(FF.invoker), String(null !== (IF = FF.invokerType) && void 0 !== IF ? IF : ""), oc(FF.sourceURL), String(null !== (KF = FF.sourceFunctionName) && void 0 !== KF ? KF : "").slice(0, 120), null !== (sF = FF.sourceCharPosition) && void 0 !== sF ? sF : null, Gc(FF.startTime), Gc(FF.executionStart), Gc(FF.duration), Gc(FF.forcedStyleAndLayoutDuration), Gc(FF.pauseDuration)]
          }))]
        }(cF))
      })), FF
    }
    const Qc = 12e4,
      Yc = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      zc = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Bc = OF(Yc, "sub"),
      Jc = OF(Yc, "done"),
      Sc = OF(zc, "f"),
      Vc = OF(zc, "done");
    class tc {
      constructor(FF, cF, IF, KF, sF) {
        this.gl = FF, this.clock = IF, this.options = sF, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.mG = (FF, cF) => {
          this.fences.poll(FF, cF), null !== this.until && FF >= this.until && this.endCapture()
        }, this.targetSwitch = FF => {
          if (null === this.until || FF !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const cF = this.gl.pass;
          if (cF.draws + cF.clears + cF.upBytes === 0 || FF.isContextLost()) return;
          const IF = [null, this.segsThisFrame.length, UF(this.clock.now()), null, null, cF.draws, cF.newPipes, cF.upBytes];
          this.fences.put(FF, IF, Vc) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(IF), this.record.segs.push(IF))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Fc(cF), this.heartbeat = new Kc(IF, this.mG), FF.onTargetSwitch = this.targetSwitch, FF.onBigUpload = this.bigUpload;
        const AF = this.fences;
        this.record = {
          version: 1,
          segFences: sF.segFences,
          get labelled() {
            return FF.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new HF(Yc, 12e3),
          segs: new HF(zc, 4e4),
          ups: FF.ups,
          pipes: FF.pipes,
          links: FF.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return AF.polls
            },
            get lateN() {
              return AF.lateDone
            },
            get skipped() {
              return AF.skipped
            }
          },
          loaf: KF
        }
      }
      joined() {
        const FF = this.clock.now();
        this.record.joined.push(UF(FF)), this.setUntil(FF + Qc), this.heartbeat.start(FF + Qc)
      }
      view() {
        const FF = this.clock.now();
        this.record.view = UF(FF), this.framesSinceView = 0, null !== this.until && (this.setUntil(FF + 25e3), this.heartbeat.stopAt(FF + 25e3))
      }
      frame(FF, cF) {
        const IF = this.gl.takeFrame(),
          sF = this.gl.main,
          AF = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const uF = FF.headerWord(KF.N.FrameIndex);
        for (const KF of AF) KF[Sc] = uF;
        if (null === this.until) return void this.gl.resetPass();
        const iF = FF.headerWord(KF.N.Pacing) & KF.jb.AheadMask,
          bF = [uF, UF(cF), null, null, null, IF.draws, IF.binds, IF.newPipes, IF.upCalls];
        bF.push(IF.upBytes, IF.allocBytes, IF.readbacks, this.gl.linksPending, iF);
        if ((IF.draws + IF.clears + IF.upCalls + IF.binds > 0 || this.uploadOwed) && null !== sF && !sF.isContextLost()) {
          const FF = UF(this.clock.now());
          this.fences.put(sF, bF, Jc) && (bF[Bc] = FF, this.lastFenced = bF, IF.flushes > 0 && this.options.flush(sF))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(bF)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(FF) {
        this.until = FF, this.record.until = UF(FF)
      }
      watched() {
        if (null === this.watchedNow) {
          const FF = null !== this.framesSinceView && this.framesSinceView < 300,
            cF = this.lastFenced,
            IF = null === cF || void 0 === cF ? void 0 : cF[Bc],
            KF = null !== cF && null === cF[Jc] && "number" === typeof IF && this.clock.now() - IF >= 100;
          this.watchedNow = FF || KF
        }
        return this.watchedNow
      }
    }
    let Rc = null;

    function pc() {
      if (null !== Rc) return Rc;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, AF.e)().stallLabels = "1";
      const FF = WebGL2RenderingContext.prototype,
        cF = (IF = FF.fenceSync, FF => Reflect.apply(IF, FF, [vF, 0]));
      var IF;
      const KF = {
          flush: cc(FF.flush),
          segFences: "0" !== (0, sF.k)("stallSegs")
        },
        uF = new gF;
      uF.install(FF);
      const iF = {
        now: () => performance.now(),
        setTimeout: (FF, cF) => window.setTimeout(FF, cF),
        clearTimeout: FF => {
          window.clearTimeout(FF)
        }
      };
      return Rc = new tc(uF, cF, iF, kc(), KF), window.bloxdStall = Rc.record, Rc
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);