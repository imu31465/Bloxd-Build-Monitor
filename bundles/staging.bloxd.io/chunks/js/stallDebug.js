export const id = 79;
export const ids = [79];
export const modules = {
  7666: (II, JI, iI) => {
    iI.d(JI, {
      A: () => kI,
      B: () => rI,
      C: () => eI,
      D: () => LI,
      G: () => EI,
      I: () => PI,
      K: () => hI,
      L: () => ZI,
      N: () => cI,
      P: () => HI,
      R: () => mI,
      V: () => XI,
      W: () => qI,
      c: () => wI,
      g: () => MI,
      k: () => uI,
      o: () => pI,
      s: () => DI,
      t: () => gI,
      w: () => xI
    });
    const pI = {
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
      rI = "_vs2fs_location0";

    function mI(II) {
      return II.replace(`\nvec3 ${rI} = vec3(0);\n`, `\nout vec3 ${rI};\n`)
    }
    const EI = 0,
      gI = 4,
      wI = 6,
      MI = [0, 1, 2, 0, 2, 3],
      uI = 2048,
      xI = 4,
      kI = 256,
      eI = 64,
      PI = 268435456,
      DI = 65536,
      LI = /^#version [^\n]*\/\/ program (\S+)$/m;

    function XI(II) {
      return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
    }
    const HI = [],
      qI = new WeakMap,
      hI = new WeakMap,
      ZI = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let KI = 1;
    const yI = new WeakMap;

    function cI(II) {
      if (null === II) return 0;
      let JI = yI.get(II);
      return void 0 === JI && (JI = KI++, yI.set(II, JI)), JI
    }
  },
  7668: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      e: () => mI,
      i: () => EI,
      j: () => gI
    });
    var pI = iI(7672);
    const rI = 20,
      mI = 24,
      EI = Reflect.apply;

    function gI(II, JI, iI) {
      if (!II) return;
      const rI = II[JI];
      if ("function" === typeof rI) {
        const mI = iI(rI);
        II[JI] = mI, (0, pI.k)(mI, rI)
      }
    }
  },
  57151: (II, JI, iI) => {
    iI.d(JI, {
      startStallDebug: () => KJ
    });
    var pI = iI(7864),
      rI = iI(1746),
      mI = iI(7020),
      EI = iI(7666),
      gI = iI(7668);
    const wI = 5121,
      MI = 5120,
      uI = 5125,
      xI = 5124,
      kI = 5126,
      eI = 32819,
      PI = 32820,
      DI = 33635,
      LI = 33640,
      XI = 35899,
      HI = 35902,
      qI = 34042,
      hI = 36269,
      ZI = 33319,
      KI = 33320,
      yI = 6410,
      cI = 6407,
      nI = 36248,
      CI = 6408,
      FI = 36249,
      NI = new Map([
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

    function AI(II, JI) {
      switch (JI) {
        case eI:
        case PI:
        case DI:
          return 2;
        case LI:
        case XI:
        case HI:
        case qI:
          return 4;
        case hI:
          return 8
      }
      return (JI === wI || JI === MI ? 1 : JI === kI || JI === uI || JI === xI ? 4 : 2) * function(II) {
        switch (II) {
          case ZI:
          case KI:
          case yI:
            return 2;
          case cI:
          case nI:
            return 3;
          case CI:
          case FI:
            return 4;
          default:
            return 1
        }
      }(II)
    }

    function VI(II) {
      var JI;
      return null !== (JI = NI.get(II)) && void 0 !== JI ? JI : 4
    }

    function bI(II, JI, iI, pI) {
      let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        mI = 0;
      for (let EI = 0; EI < Math.max(1, JI); EI++) mI += Math.max(1, iI >> EI) * Math.max(1, pI >> EI) * rI;
      return mI * VI(II)
    }

    function WI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (II instanceof ArrayBuffer) return II.byteLength;
      if (!ArrayBuffer.isView(II)) return 0;
      const pI = "BYTES_PER_ELEMENT" in II ? II.BYTES_PER_ELEMENT : 1,
        rI = II.byteLength / pI,
        mI = iI > 0 ? iI : rI - JI;
      return Math.max(0, mI) * pI
    }

    function GI(II) {
      return "number" === typeof II ? II : 0
    }

    function jI(II, JI, iI, pI, rI) {
      var mI, EI, gI;
      const wI = function(II) {
          var JI, iI, pI, rI, mI, EI, gI, wI;
          if ("object" !== typeof II || null === II || ArrayBuffer.isView(II)) return null;
          const MI = null !== (JI = null === (iI = II.constructor) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : "image",
            uI = II,
            xI = null !== (pI = null !== (rI = null !== (mI = uI.naturalWidth) && void 0 !== mI ? mI : uI.videoWidth) && void 0 !== rI ? rI : uI.displayWidth) && void 0 !== pI ? pI : uI.width,
            kI = null !== (EI = null !== (gI = null !== (wI = uI.naturalHeight) && void 0 !== wI ? wI : uI.videoHeight) && void 0 !== gI ? gI : uI.displayHeight) && void 0 !== EI ? EI : uI.height;
          return "number" !== typeof xI || "number" !== typeof kI ? null : {
            kind: MI,
            width: xI,
            height: kI
          }
        }(II),
        MI = "number" === typeof pI ? pI : null !== (mI = null === wI || void 0 === wI ? void 0 : wI.width) && void 0 !== mI ? mI : 0,
        uI = "number" === typeof rI ? rI : null !== (EI = null === wI || void 0 === wI ? void 0 : wI.height) && void 0 !== EI ? EI : 0;
      return {
        bytes: MI * uI * AI(GI(JI), GI(iI)),
        alloc: 0,
        w: MI,
        h: uI,
        kind: null !== (gI = null === wI || void 0 === wI ? void 0 : wI.kind) && void 0 !== gI ? gI : "image"
      }
    }

    function oI(II, JI, iI, pI, rI, mI) {
      const EI = GI(JI),
        gI = GI(iI),
        wI = EI * gI * Math.max(1, GI(pI)) * AI(GI(rI), GI(mI));
      return null === II || void 0 === II ? {
        bytes: 0,
        alloc: wI,
        w: EI,
        h: gI,
        kind: ""
      } : "number" === typeof II ? {
        bytes: wI,
        alloc: 0,
        w: EI,
        h: gI,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(II) ? {
        bytes: wI,
        alloc: 0,
        w: EI,
        h: gI,
        kind: ""
      } : jI(II, rI, mI, EI, gI)
    }

    function fI(II, JI, iI) {
      return {
        bytes: "number" === typeof II ? II : WI(II),
        alloc: 0,
        w: GI(JI),
        h: GI(iI),
        kind: "compressed"
      }
    }

    function sI(II, JI, iI, pI) {
      return {
        bytes: WI(II, GI(iI), GI(pI)),
        alloc: JI,
        w: null,
        h: null,
        kind: ""
      }
    }
    class tI {
      constructor(II, JI) {
        this.cols = II, this.max = JI, this.rows = [], this.dropped = 0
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

    function SI(II, JI) {
      return II.indexOf(JI)
    }

    function TI(II) {
      return Math.round(10 * II) / 10
    }
    const dI = 5e3,
      aI = ["at", "tag", "Hx", "w", "h", "bytes", "callMs"],
      OI = ["at", "key", "pipe"],
      YI = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      RI = SI(YI, "read"),
      QI = SI(YI, "statusMs"),
      UI = SI(YI, "drawnBefore"),
      lI = SI(YI, "firstDrawAt");
    class vI {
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
        }, this.ups = new tI(aI, dI), this.pipes = new tI(OI, dI), this.links = new tI(YI, dI), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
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
        const JI = (JI, iI) => {
          zI(II, JI, ((II, JI, pI) => (this.counted(II) && iI(II, JI), (0, gI.i)(pI, II, JI))))
        };
        zI(II, "fenceSync", ((II, JI, iI) => (this.main = II, (0, gI.i)(iI, II, JI))));
        for (const iI of ["createTexture", "createBuffer"]) zI(II, iI, ((II, JI, iI) => {
          var pI;
          const rI = (0, gI.i)(iI, II, JI),
            mI = null === (pI = window.bloxdRenderDebug) || void 0 === pI ? void 0 : pI.stallLabel;
          return null !== rI && "object" === typeof rI && mI && (this.labels.set(rI, mI), this.labelled++), rI
        }));
        JI("activeTexture", ((II, JI) => {
          let [iI] = JI;
          this.unit = iI - EI.o.TEXTURE0
        })), JI("bindTexture", ((II, JI) => {
          let [iI, pI] = JI;
          this.frame.binds++, this.textures.set(65536 * this.unit + iI, pI)
        }));
        for (const iI of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) JI(iI, ((II, JI) => {
          this.frame.binds++;
          const pI = "bindBuffer" === iI ? JI[1] : JI[2];
          JI[0] === EI.o.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = pI : this.elements.set(this.vao, pI) : this.buffers.set(JI[0], pI)
        }));
        JI("bindVertexArray", ((II, JI) => {
          let [iI] = JI;
          this.frame.binds++, this.vao = null !== iI && void 0 !== iI ? iI : null
        })), JI("bindSampler", (() => {
          this.frame.binds++
        })), JI("useProgram", ((II, JI) => {
          let [iI] = JI;
          this.frame.binds++, this.program = null !== iI && void 0 !== iI ? iI : null
        })), JI("bindFramebuffer", ((II, JI) => {
          let [iI, pI] = JI;
          if (this.frame.binds++, iI !== EI.o.FRAMEBUFFER && iI !== EI.o.DRAW_FRAMEBUFFER) return;
          const rI = null !== pI && void 0 !== pI ? pI : null;
          var mI;
          rI !== this.drawTarget && (null === (mI = this.onTargetSwitch) || void 0 === mI || mI.call(this, II));
          this.drawTarget = rI
        }));
        for (const iI of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) JI(iI, (() => {
          this.draw()
        }));
        for (const iI of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) JI(iI, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        JI("flush", (() => {
          this.frame.flushes++
        }));
        for (const iI of ["readPixels", "getBufferSubData"]) JI(iI, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(JI), this.installUploads(II), this.installLinks(II, JI), zI(II, "getExtension", ((II, JI, iI) => {
          const pI = (0, gI.i)(iI, II, JI);
          return "WEBGL_multi_draw" === JI[0] && null !== pI && "object" === typeof pI && this.wrapMultiDraw(II, pI), pI
        }))
      }
      draw() {
        var II, JI;
        this.frame.draws++, this.pass.draws++;
        const iI = this.program;
        if (null === iI || this.drawn.has(iI)) return;
        this.drawn.add(iI), this.frame.newPipes++, this.pass.newPipes++;
        const pI = TI(this.now()),
          rI = this.programs.get(iI);
        null !== rI && void 0 !== rI && rI.link && null === rI.link[lI] && (rI.link[lI] = pI), this.pipes.push([pI, null !== (II = null === rI || void 0 === rI ? void 0 : rI.name) && void 0 !== II ? II : "?", null !== (JI = null === rI || void 0 === rI ? void 0 : rI.id) && void 0 !== JI ? JI : 0])
      }
      wrapMultiDraw(II, JI) {
        var iI = this;
        const pI = JI;
        if (!pI.bloxdStall) {
          pI.bloxdStall = !0;
          for (const rI of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const mI = pI[rI];
            "function" === typeof mI && (pI[rI] = function() {
              iI.counted(II) && iI.draw();
              for (var pI = arguments.length, rI = new Array(pI), EI = 0; EI < pI; EI++) rI[EI] = arguments[EI];
              return (0, gI.i)(mI, JI, rI)
            })
          }
        }
      }
      installAllocations(II) {
        II("texStorage2D", ((II, JI) => {
          const [, iI, pI, rI, mI] = JI;
          this.frame.allocBytes += bI(pI, iI, rI, mI)
        })), II("texStorage3D", ((II, JI) => {
          const [, iI, pI, rI, mI, EI] = JI;
          this.frame.allocBytes += bI(pI, iI, rI, mI, EI)
        })), II("renderbufferStorage", ((II, JI) => {
          const [, iI, pI, rI] = JI;
          this.frame.allocBytes += pI * rI * VI(iI)
        })), II("renderbufferStorageMultisample", ((II, JI) => {
          const [, iI, pI, rI, mI] = JI;
          this.frame.allocBytes += Math.max(1, iI) * rI * mI * VI(pI)
        }))
      }
      installUploads(II) {
        const JI = (JI, iI) => {
          zI(II, JI, ((II, pI, rI) => {
            if (!this.counted(II)) return (0, gI.i)(rI, II, pI);
            const mI = this.now(),
              EI = (0, gI.i)(rI, II, pI);
            return this.uploaded(JI, pI, iI(pI), mI, this.now() - mI), EI
          }))
        };
        JI("texImage2D", (II => 6 === II.length ? jI(II[5], II[3], II[4]) : oI(II[8], II[3], II[4], 1, II[6], II[7]))), JI("texSubImage2D", (II => 7 === II.length ? jI(II[6], II[4], II[5]) : oI(II[8], II[4], II[5], 1, II[6], II[7]))), JI("texImage3D", (II => oI(II[9], II[3], II[4], II[5], II[7], II[8]))), JI("texSubImage3D", (II => oI(II[10], II[5], II[6], II[7], II[8], II[9]))), JI("compressedTexImage2D", (II => fI(II[6], II[3], II[4]))), JI("compressedTexSubImage2D", (II => fI(II[7], II[4], II[5]))), JI("bufferData", (II => "number" === typeof II[1] ? sI(0, II[1]) : sI(II[1], 0, II[3], II[4]))), JI("bufferSubData", (II => sI(II[2], 0, II[3], II[4])))
      }
      uploaded(II, JI, iI, pI, rI) {
        if (this.frame.allocBytes += iI.alloc, 0 !== iI.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += iI.bytes, this.pass.upBytes += iI.bytes, iI.bytes >= 65536 || rI >= 10) {
            const mI = this.tagOf(II, JI[0]);
            this.ups.push([TI(pI), mI, iI.kind ? `${II}:${iI.kind}` : II, iI.w, iI.h, iI.bytes, TI(rI)])
          }
          var mI;
          if (iI.bytes >= 1048576) null === (mI = this.onBigUpload) || void 0 === mI || mI.call(this)
        }
      }
      tagOf(II, JI) {
        let iI;
        if (II.startsWith("buffer")) iI = JI !== EI.o.ELEMENT_ARRAY_BUFFER ? this.buffers.get(JI) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const II = JI > EI.o.TEXTURE_CUBE_MAP && JI <= EI.o.TEXTURE_CUBE_MAP + 7 ? EI.o.TEXTURE_CUBE_MAP : JI;
          iI = this.textures.get(65536 * this.unit + II)
        }
        return iI && this.labels.get(iI) || "?"
      }
      installLinks(II, JI) {
        JI("shaderSource", ((II, JI) => {
          let [iI, pI] = JI;
          "string" === typeof pI && this.sources.set(iI, pI)
        })), JI("attachShader", ((II, JI) => {
          var iI;
          let [pI, rI] = JI;
          const mI = null !== (iI = this.attached.get(pI)) && void 0 !== iI ? iI : [];
          mI.push(rI), this.attached.set(pI, mI)
        })), JI("linkProgram", ((II, JI) => {
          var iI;
          let [pI] = JI;
          const rI = null !== (iI = this.programs.get(pI)) && void 0 !== iI ? iI : {
            id: this.nextProgram++,
            name: this.nameOf(pI),
            link: null
          };
          this.programs.set(pI, rI), rI.link && null === rI.link[RI] && this.linksPending--, rI.link = [rI.id, rI.name, TI(this.now()), null, null, 0, null], this.linksPending++, this.links.push(rI.link)
        })), zI(II, "getProgramParameter", ((II, JI, iI) => {
          var pI;
          const rI = JI[1] === EI.o.LINK_STATUS && this.counted(II) ? this.programs.get(JI[0]) : void 0;
          if (null !== (null === rI || void 0 === rI || null === (pI = rI.link) || void 0 === pI ? void 0 : pI[RI])) return (0, gI.i)(iI, II, JI);
          const mI = this.now(),
            wI = (0, gI.i)(iI, II, JI),
            MI = this.now(),
            uI = rI.link;
          return uI[RI] = TI(MI), uI[QI] = TI(MI - mI), uI[UI] = null === uI[lI] ? 0 : 1, this.linksPending--, wI
        }))
      }
      nameOf(II) {
        for (const rI of null !== (JI = this.attached.get(II)) && void 0 !== JI ? JI : []) {
          var JI, iI, pI;
          const II = null === (iI = EI.D.exec(null !== (pI = this.sources.get(rI)) && void 0 !== pI ? pI : "")) || void 0 === iI ? void 0 : iI[1];
          if (II) return II
        }
        return "?"
      }
    }

    function zI(II, JI, iI) {
      (0, gI.j)(II, JI, (II => function() {
        for (var JI = arguments.length, pI = new Array(JI), rI = 0; rI < JI; rI++) pI[rI] = arguments[rI];
        return iI(this, pI, II)
      }))
    }
    const BI = 37143;
    class IJ {
      constructor(II) {
        this.fenceSync = II, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(II, JI, iI) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const pI = this.fenceSync(II);
        return null === pI ? (this.skipped++, !1) : (this.pending.push({
          gl: II,
          sync: pI,
          row: JI,
          doneCol: iI
        }), !0)
      }
      poll(II, JI) {
        if (0 === this.pending.length) return;
        this.polls++;
        const iI = null === JI || II - JI > 8;
        let pI = 0;
        for (const rI of this.pending) {
          if (rI.gl.isContextLost()) {
            pI++;
            continue
          }
          const JI = rI.gl.getSyncParameter(rI.sync, 37140);
          if (37144 === JI) break;
          37145 === JI ? (rI.row[rI.doneCol] = TI(II), rI.row[rI.doneCol + 1] = iI ? 1 : 0, iI && this.lateDone++, rI.gl.deleteSync(rI.sync), pI++) : (rI.row[rI.doneCol + 1] = -1, pI++)
        }
        this.pending.splice(0, pI)
      }
      dropAll() {
        for (const II of this.pending) II.gl.isContextLost() || II.gl.deleteSync(II.sync);
        this.pending.length = 0
      }
    }

    function JJ(II) {
      return JI => {
        Reflect.apply(II, JI, [])
      }
    }
    const iJ = ["due", "ran", "n"];
    class pJ {
      constructor(II, JI) {
        this.clock = II, this.oq = JI, this.rows = new tI(iJ, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Tx = () => {
          const II = this.clock.now();
          this.keep(this.due, II);
          const JI = this.lastRan;
          this.lastRan = II, this.oq(II, JI), II >= this.stopAtMs ? this.timer = null : this.schedule()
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
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Tx, 4)
      }
      keep(II, JI) {
        const iI = JI - II <= 2;
        if (iI && null !== this.run) return this.run[1] = TI(JI), void this.run[2]++;
        const pI = [TI(II), TI(JI), 1];
        this.run = this.rows.push(pI) && iI ? pI : null
      }
    }
    var rJ = iI(1765);
    const mJ = 40,
      EJ = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      gJ = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class wJ extends tI {
      constructor() {
        super(EJ, 6e3), this.scriptCols = gJ, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function MJ(II) {
      const JI = String(null !== II && void 0 !== II ? II : ""),
        iI = JI.search(/[?#]/);
      return (iI < 0 ? JI : JI.slice(0, iI)).slice(0, 300)
    }

    function uJ(II) {
      const JI = String(null !== II && void 0 !== II ? II : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(JI) ? MJ(JI) : JI).slice(0, 200)
    }

    function xJ(II) {
      return "number" === typeof II ? TI(II) : null
    }

    function kJ() {
      const II = new wJ;
      return II.supported = null !== (0, rJ.d)("long-animation-frame", (JI => {
        II.push(function(II) {
          const JI = Array.from(II.scripts);
          return [xJ(II.startTime), xJ(II.duration), xJ(II.blockingDuration), xJ(II.renderStart), xJ(II.styleAndLayoutStart), Math.max(0, JI.length - mJ), JI.slice(0, mJ).map((II => {
            var JI, iI, pI, rI;
            return [String(null !== (JI = II.name) && void 0 !== JI ? JI : "").slice(0, 80), uJ(II.invoker), String(null !== (iI = II.invokerType) && void 0 !== iI ? iI : ""), MJ(II.sourceURL), String(null !== (pI = II.sourceFunctionName) && void 0 !== pI ? pI : "").slice(0, 120), null !== (rI = II.sourceCharPosition) && void 0 !== rI ? rI : null, xJ(II.startTime), xJ(II.executionStart), xJ(II.duration), xJ(II.forcedStyleAndLayoutDuration), xJ(II.pauseDuration)]
          }))]
        }(JI))
      })), II
    }
    const eJ = 12e4,
      PJ = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      DJ = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      LJ = SI(PJ, "sub"),
      XJ = SI(PJ, "done"),
      HJ = SI(DJ, "f"),
      qJ = SI(DJ, "done");
    class hJ {
      constructor(II, JI, iI, pI, rI) {
        this.gl = II, this.clock = iI, this.options = rI, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Tx = (II, JI) => {
          this.fences.poll(II, JI), null !== this.until && II >= this.until && this.endCapture()
        }, this.targetSwitch = II => {
          if (null === this.until || II !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const JI = this.gl.pass;
          if (JI.draws + JI.clears + JI.upBytes === 0 || II.isContextLost()) return;
          const iI = [null, this.segsThisFrame.length, TI(this.clock.now()), null, null, JI.draws, JI.newPipes, JI.upBytes];
          this.fences.put(II, iI, qJ) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(iI), this.record.segs.push(iI))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new IJ(JI), this.heartbeat = new pJ(iI, this.Tx), II.onTargetSwitch = this.targetSwitch, II.onBigUpload = this.bigUpload;
        const mI = this.fences;
        this.record = {
          version: 1,
          segFences: rI.segFences,
          get labelled() {
            return II.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new tI(PJ, 12e3),
          segs: new tI(DJ, 4e4),
          ups: II.ups,
          pipes: II.pipes,
          links: II.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return mI.polls
            },
            get lateN() {
              return mI.lateDone
            },
            get skipped() {
              return mI.skipped
            }
          },
          loaf: pI
        }
      }
      joined() {
        const II = this.clock.now();
        this.record.joined.push(TI(II)), this.setUntil(II + eJ), this.heartbeat.start(II + eJ)
      }
      view() {
        const II = this.clock.now();
        this.record.view = TI(II), this.framesSinceView = 0, null !== this.until && (this.setUntil(II + 25e3), this.heartbeat.stopAt(II + 25e3))
      }
      frame(II, JI) {
        const iI = this.gl.takeFrame(),
          rI = this.gl.main,
          mI = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const EI = II.headerWord(pI.I.FrameIndex);
        for (const pI of mI) pI[HJ] = EI;
        if (null === this.until) return void this.gl.resetPass();
        const gI = II.headerWord(pI.I.Pacing) & pI.fb.AheadMask,
          wI = [EI, TI(JI), null, null, null, iI.draws, iI.binds, iI.newPipes, iI.upCalls];
        wI.push(iI.upBytes, iI.allocBytes, iI.readbacks, this.gl.linksPending, gI);
        if ((iI.draws + iI.clears + iI.upCalls + iI.binds > 0 || this.uploadOwed) && null !== rI && !rI.isContextLost()) {
          const II = TI(this.clock.now());
          this.fences.put(rI, wI, XJ) && (wI[LJ] = II, this.lastFenced = wI, iI.flushes > 0 && this.options.flush(rI))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(wI)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(II) {
        this.until = II, this.record.until = TI(II)
      }
      watched() {
        if (null === this.watchedNow) {
          const II = null !== this.framesSinceView && this.framesSinceView < 300,
            JI = this.lastFenced,
            iI = null === JI || void 0 === JI ? void 0 : JI[LJ],
            pI = null !== JI && null === JI[XJ] && "number" === typeof iI && this.clock.now() - iI >= 100;
          this.watchedNow = II || pI
        }
        return this.watchedNow
      }
    }
    let ZJ = null;

    function KJ() {
      if (null !== ZJ) return ZJ;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, mI.g)().stallLabels = "1";
      const II = WebGL2RenderingContext.prototype,
        JI = (iI = II.fenceSync, II => Reflect.apply(iI, II, [BI, 0]));
      var iI;
      const pI = {
          flush: JJ(II.flush),
          segFences: "0" !== (0, rI.n)("stallSegs")
        },
        EI = new vI;
      EI.install(II);
      const gI = {
        now: () => performance.now(),
        setTimeout: (II, JI) => window.setTimeout(II, JI),
        clearTimeout: II => {
          window.clearTimeout(II)
        }
      };
      return ZJ = new hJ(EI, JI, gI, kJ(), pI), window.bloxdStall = ZJ.record, ZJ
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);