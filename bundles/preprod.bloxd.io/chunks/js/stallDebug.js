export const id = 74;
export const ids = [74];
export const modules = {
  7076: (TT, wT, NT) => {
    NT.d(wT, {
      C: () => BT,
      F: () => MT,
      J: () => uT,
      L: () => XT,
      O: () => AT,
      S: () => rT,
      U: () => ST,
      V: () => DT,
      b: () => GT,
      d: () => oT,
      g: () => VT,
      h: () => dT,
      k: () => FT,
      m: () => YT,
      p: () => hT,
      q: () => mT,
      r: () => yT,
      v: () => WT,
      x: () => RT,
      z: () => xT
    });
    const dT = {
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
      yT = "_vs2fs_location0";

    function rT(TT) {
      return TT.replace(`\nvec3 ${yT} = vec3(0);\n`, `\nout vec3 ${yT};\n`)
    }
    const xT = 0,
      YT = 4,
      GT = 6,
      oT = [0, 1, 2, 0, 2, 3],
      VT = 2048,
      hT = 4,
      mT = 256,
      WT = 64,
      BT = 268435456,
      FT = 65536,
      RT = /^#version [^\n]*\/\/ program (\S+)$/m;

    function ST(TT) {
      return null === TT.name ? `#${TT.id}` : `#${TT.id} ${TT.name}`
    }
    const AT = [],
      DT = new WeakMap,
      MT = new WeakMap,
      uT = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let fT = 1;
    const kT = new WeakMap;

    function XT(TT) {
      if (null === TT) return 0;
      let wT = kT.get(TT);
      return void 0 === wT && (wT = fT++, kT.set(TT, wT)), wT
    }
  },
  7082: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT,
      f: () => rT,
      i: () => xT,
      l: () => YT
    });
    var dT = NT(7086);
    const yT = 20,
      rT = 24,
      xT = Reflect.apply;

    function YT(TT, wT, NT) {
      if (!TT) return;
      const yT = TT[wT];
      if ("function" === typeof yT) {
        const rT = NT(yT);
        TT[wT] = rT, (0, dT.m)(rT, yT)
      }
    }
  },
  54368: (TT, wT, NT) => {
    NT.d(wT, {
      startStallDebug: () => fw
    });
    var dT = NT(7252),
      yT = NT(1608),
      rT = NT(6457),
      xT = NT(7076),
      YT = NT(7082);
    const GT = 5121,
      oT = 5120,
      VT = 5125,
      hT = 5124,
      mT = 5126,
      WT = 32819,
      BT = 32820,
      FT = 33635,
      RT = 33640,
      ST = 35899,
      AT = 35902,
      DT = 34042,
      MT = 36269,
      uT = 33319,
      fT = 33320,
      kT = 6410,
      XT = 6407,
      UT = 36248,
      lT = 6408,
      bT = 36249,
      gT = new Map([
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

    function eT(TT, wT) {
      switch (wT) {
        case WT:
        case BT:
        case FT:
          return 2;
        case RT:
        case ST:
        case AT:
        case DT:
          return 4;
        case MT:
          return 8
      }
      return (wT === GT || wT === oT ? 1 : wT === mT || wT === VT || wT === hT ? 4 : 2) * function(TT) {
        switch (TT) {
          case uT:
          case fT:
          case kT:
            return 2;
          case XT:
          case UT:
            return 3;
          case lT:
          case bT:
            return 4;
          default:
            return 1
        }
      }(TT)
    }

    function LT(TT) {
      var wT;
      return null !== (wT = gT.get(TT)) && void 0 !== wT ? wT : 4
    }

    function ET(TT, wT, NT, dT) {
      let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        rT = 0;
      for (let xT = 0; xT < Math.max(1, wT); xT++) rT += Math.max(1, NT >> xT) * Math.max(1, dT >> xT) * yT;
      return rT * LT(TT)
    }

    function iT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (TT instanceof ArrayBuffer) return TT.byteLength;
      if (!ArrayBuffer.isView(TT)) return 0;
      const dT = "BYTES_PER_ELEMENT" in TT ? TT.BYTES_PER_ELEMENT : 1,
        yT = TT.byteLength / dT,
        rT = NT > 0 ? NT : yT - wT;
      return Math.max(0, rT) * dT
    }

    function cT(TT) {
      return "number" === typeof TT ? TT : 0
    }

    function KT(TT, wT, NT, dT, yT) {
      var rT, xT, YT;
      const GT = function(TT) {
          var wT, NT, dT, yT, rT, xT, YT, GT;
          if ("object" !== typeof TT || null === TT || ArrayBuffer.isView(TT)) return null;
          const oT = null !== (wT = null === (NT = TT.constructor) || void 0 === NT ? void 0 : NT.name) && void 0 !== wT ? wT : "image",
            VT = TT,
            hT = null !== (dT = null !== (yT = null !== (rT = VT.naturalWidth) && void 0 !== rT ? rT : VT.videoWidth) && void 0 !== yT ? yT : VT.displayWidth) && void 0 !== dT ? dT : VT.width,
            mT = null !== (xT = null !== (YT = null !== (GT = VT.naturalHeight) && void 0 !== GT ? GT : VT.videoHeight) && void 0 !== YT ? YT : VT.displayHeight) && void 0 !== xT ? xT : VT.height;
          return "number" !== typeof hT || "number" !== typeof mT ? null : {
            kind: oT,
            width: hT,
            height: mT
          }
        }(TT),
        oT = "number" === typeof dT ? dT : null !== (rT = null === GT || void 0 === GT ? void 0 : GT.width) && void 0 !== rT ? rT : 0,
        VT = "number" === typeof yT ? yT : null !== (xT = null === GT || void 0 === GT ? void 0 : GT.height) && void 0 !== xT ? xT : 0;
      return {
        bytes: oT * VT * eT(cT(wT), cT(NT)),
        alloc: 0,
        w: oT,
        h: VT,
        kind: null !== (YT = null === GT || void 0 === GT ? void 0 : GT.kind) && void 0 !== YT ? YT : "image"
      }
    }

    function jT(TT, wT, NT, dT, yT, rT) {
      const xT = cT(wT),
        YT = cT(NT),
        GT = xT * YT * Math.max(1, cT(dT)) * eT(cT(yT), cT(rT));
      return null === TT || void 0 === TT ? {
        bytes: 0,
        alloc: GT,
        w: xT,
        h: YT,
        kind: ""
      } : "number" === typeof TT ? {
        bytes: GT,
        alloc: 0,
        w: xT,
        h: YT,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(TT) ? {
        bytes: GT,
        alloc: 0,
        w: xT,
        h: YT,
        kind: ""
      } : KT(TT, yT, rT, xT, YT)
    }

    function PT(TT, wT, NT) {
      return {
        bytes: "number" === typeof TT ? TT : iT(TT),
        alloc: 0,
        w: cT(wT),
        h: cT(NT),
        kind: "compressed"
      }
    }

    function qT(TT, wT, NT, dT) {
      return {
        bytes: iT(TT, cT(NT), cT(dT)),
        alloc: wT,
        w: null,
        h: null,
        kind: ""
      }
    }
    class zT {
      constructor(TT, wT) {
        this.cols = TT, this.max = wT, this.rows = [], this.dropped = 0
      }
      push(TT) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(TT), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function sT(TT, wT) {
      return TT.indexOf(wT)
    }

    function aT(TT) {
      return Math.round(10 * TT) / 10
    }
    const pT = 5e3,
      nT = ["at", "tag", "ih", "w", "h", "bytes", "callMs"],
      vT = ["at", "key", "pipe"],
      JT = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      OT = sT(JT, "read"),
      CT = sT(JT, "statusMs"),
      ZT = sT(JT, "drawnBefore"),
      IT = sT(JT, "firstDrawAt");
    class tT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = TT, this.frame = {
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
        }, this.ups = new zT(nT, pT), this.pipes = new zT(vT, pT), this.links = new zT(JT, pT), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(TT) {
        return null === this.main || TT === this.main
      }
      takeFrame() {
        const TT = this.frame;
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
        }, TT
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
      install(TT) {
        const wT = (wT, NT) => {
          QT(TT, wT, ((TT, wT, dT) => (this.counted(TT) && NT(TT, wT), (0, YT.i)(dT, TT, wT))))
        };
        QT(TT, "fenceSync", ((TT, wT, NT) => (this.main = TT, (0, YT.i)(NT, TT, wT))));
        for (const NT of ["createTexture", "createBuffer"]) QT(TT, NT, ((TT, wT, NT) => {
          var dT;
          const yT = (0, YT.i)(NT, TT, wT),
            rT = null === (dT = window.bloxdRenderDebug) || void 0 === dT ? void 0 : dT.stallLabel;
          return null !== yT && "object" === typeof yT && rT && (this.labels.set(yT, rT), this.labelled++), yT
        }));
        wT("activeTexture", ((TT, wT) => {
          let [NT] = wT;
          this.unit = NT - xT.h.TEXTURE0
        })), wT("bindTexture", ((TT, wT) => {
          let [NT, dT] = wT;
          this.frame.binds++, this.textures.set(65536 * this.unit + NT, dT)
        }));
        for (const NT of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) wT(NT, ((TT, wT) => {
          this.frame.binds++;
          const dT = "bindBuffer" === NT ? wT[1] : wT[2];
          wT[0] === xT.h.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = dT : this.elements.set(this.vao, dT) : this.buffers.set(wT[0], dT)
        }));
        wT("bindVertexArray", ((TT, wT) => {
          let [NT] = wT;
          this.frame.binds++, this.vao = null !== NT && void 0 !== NT ? NT : null
        })), wT("bindSampler", (() => {
          this.frame.binds++
        })), wT("useProgram", ((TT, wT) => {
          let [NT] = wT;
          this.frame.binds++, this.program = null !== NT && void 0 !== NT ? NT : null
        })), wT("bindFramebuffer", ((TT, wT) => {
          let [NT, dT] = wT;
          if (this.frame.binds++, NT !== xT.h.FRAMEBUFFER && NT !== xT.h.DRAW_FRAMEBUFFER) return;
          const yT = null !== dT && void 0 !== dT ? dT : null;
          var rT;
          yT !== this.drawTarget && (null === (rT = this.onTargetSwitch) || void 0 === rT || rT.call(this, TT));
          this.drawTarget = yT
        }));
        for (const NT of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) wT(NT, (() => {
          this.draw()
        }));
        for (const NT of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) wT(NT, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        wT("flush", (() => {
          this.frame.flushes++
        }));
        for (const NT of ["readPixels", "getBufferSubData"]) wT(NT, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(wT), this.installUploads(TT), this.installLinks(TT, wT), QT(TT, "getExtension", ((TT, wT, NT) => {
          const dT = (0, YT.i)(NT, TT, wT);
          return "WEBGL_multi_draw" === wT[0] && null !== dT && "object" === typeof dT && this.wrapMultiDraw(TT, dT), dT
        }))
      }
      draw() {
        var TT, wT;
        this.frame.draws++, this.pass.draws++;
        const NT = this.program;
        if (null === NT || this.drawn.has(NT)) return;
        this.drawn.add(NT), this.frame.newPipes++, this.pass.newPipes++;
        const dT = aT(this.now()),
          yT = this.programs.get(NT);
        null !== yT && void 0 !== yT && yT.link && null === yT.link[IT] && (yT.link[IT] = dT), this.pipes.push([dT, null !== (TT = null === yT || void 0 === yT ? void 0 : yT.name) && void 0 !== TT ? TT : "?", null !== (wT = null === yT || void 0 === yT ? void 0 : yT.id) && void 0 !== wT ? wT : 0])
      }
      wrapMultiDraw(TT, wT) {
        var NT = this;
        const dT = wT;
        if (!dT.bloxdStall) {
          dT.bloxdStall = !0;
          for (const yT of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const rT = dT[yT];
            "function" === typeof rT && (dT[yT] = function() {
              NT.counted(TT) && NT.draw();
              for (var dT = arguments.length, yT = new Array(dT), xT = 0; xT < dT; xT++) yT[xT] = arguments[xT];
              return (0, YT.i)(rT, wT, yT)
            })
          }
        }
      }
      installAllocations(TT) {
        TT("texStorage2D", ((TT, wT) => {
          const [, NT, dT, yT, rT] = wT;
          this.frame.allocBytes += ET(dT, NT, yT, rT)
        })), TT("texStorage3D", ((TT, wT) => {
          const [, NT, dT, yT, rT, xT] = wT;
          this.frame.allocBytes += ET(dT, NT, yT, rT, xT)
        })), TT("renderbufferStorage", ((TT, wT) => {
          const [, NT, dT, yT] = wT;
          this.frame.allocBytes += dT * yT * LT(NT)
        })), TT("renderbufferStorageMultisample", ((TT, wT) => {
          const [, NT, dT, yT, rT] = wT;
          this.frame.allocBytes += Math.max(1, NT) * yT * rT * LT(dT)
        }))
      }
      installUploads(TT) {
        const wT = (wT, NT) => {
          QT(TT, wT, ((TT, dT, yT) => {
            if (!this.counted(TT)) return (0, YT.i)(yT, TT, dT);
            const rT = this.now(),
              xT = (0, YT.i)(yT, TT, dT);
            return this.uploaded(wT, dT, NT(dT), rT, this.now() - rT), xT
          }))
        };
        wT("texImage2D", (TT => 6 === TT.length ? KT(TT[5], TT[3], TT[4]) : jT(TT[8], TT[3], TT[4], 1, TT[6], TT[7]))), wT("texSubImage2D", (TT => 7 === TT.length ? KT(TT[6], TT[4], TT[5]) : jT(TT[8], TT[4], TT[5], 1, TT[6], TT[7]))), wT("texImage3D", (TT => jT(TT[9], TT[3], TT[4], TT[5], TT[7], TT[8]))), wT("texSubImage3D", (TT => jT(TT[10], TT[5], TT[6], TT[7], TT[8], TT[9]))), wT("compressedTexImage2D", (TT => PT(TT[6], TT[3], TT[4]))), wT("compressedTexSubImage2D", (TT => PT(TT[7], TT[4], TT[5]))), wT("bufferData", (TT => "number" === typeof TT[1] ? qT(0, TT[1]) : qT(TT[1], 0, TT[3], TT[4]))), wT("bufferSubData", (TT => qT(TT[2], 0, TT[3], TT[4])))
      }
      uploaded(TT, wT, NT, dT, yT) {
        if (this.frame.allocBytes += NT.alloc, 0 !== NT.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += NT.bytes, this.pass.upBytes += NT.bytes, NT.bytes >= 65536 || yT >= 10) {
            const rT = this.tagOf(TT, wT[0]);
            this.ups.push([aT(dT), rT, NT.kind ? `${TT}:${NT.kind}` : TT, NT.w, NT.h, NT.bytes, aT(yT)])
          }
          var rT;
          if (NT.bytes >= 1048576) null === (rT = this.onBigUpload) || void 0 === rT || rT.call(this)
        }
      }
      tagOf(TT, wT) {
        let NT;
        if (TT.startsWith("buffer")) NT = wT !== xT.h.ELEMENT_ARRAY_BUFFER ? this.buffers.get(wT) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const TT = wT > xT.h.TEXTURE_CUBE_MAP && wT <= xT.h.TEXTURE_CUBE_MAP + 7 ? xT.h.TEXTURE_CUBE_MAP : wT;
          NT = this.textures.get(65536 * this.unit + TT)
        }
        return NT && this.labels.get(NT) || "?"
      }
      installLinks(TT, wT) {
        wT("shaderSource", ((TT, wT) => {
          let [NT, dT] = wT;
          "string" === typeof dT && this.sources.set(NT, dT)
        })), wT("attachShader", ((TT, wT) => {
          var NT;
          let [dT, yT] = wT;
          const rT = null !== (NT = this.attached.get(dT)) && void 0 !== NT ? NT : [];
          rT.push(yT), this.attached.set(dT, rT)
        })), wT("linkProgram", ((TT, wT) => {
          var NT;
          let [dT] = wT;
          const yT = null !== (NT = this.programs.get(dT)) && void 0 !== NT ? NT : {
            id: this.nextProgram++,
            name: this.nameOf(dT),
            link: null
          };
          this.programs.set(dT, yT), yT.link && null === yT.link[OT] && this.linksPending--, yT.link = [yT.id, yT.name, aT(this.now()), null, null, 0, null], this.linksPending++, this.links.push(yT.link)
        })), QT(TT, "getProgramParameter", ((TT, wT, NT) => {
          var dT;
          const yT = wT[1] === xT.h.LINK_STATUS && this.counted(TT) ? this.programs.get(wT[0]) : void 0;
          if (null !== (null === yT || void 0 === yT || null === (dT = yT.link) || void 0 === dT ? void 0 : dT[OT])) return (0, YT.i)(NT, TT, wT);
          const rT = this.now(),
            GT = (0, YT.i)(NT, TT, wT),
            oT = this.now(),
            VT = yT.link;
          return VT[OT] = aT(oT), VT[CT] = aT(oT - rT), VT[ZT] = null === VT[IT] ? 0 : 1, this.linksPending--, GT
        }))
      }
      nameOf(TT) {
        for (const yT of null !== (wT = this.attached.get(TT)) && void 0 !== wT ? wT : []) {
          var wT, NT, dT;
          const TT = null === (NT = xT.x.exec(null !== (dT = this.sources.get(yT)) && void 0 !== dT ? dT : "")) || void 0 === NT ? void 0 : NT[1];
          if (TT) return TT
        }
        return "?"
      }
    }

    function QT(TT, wT, NT) {
      (0, YT.l)(TT, wT, (TT => function() {
        for (var wT = arguments.length, dT = new Array(wT), yT = 0; yT < wT; yT++) dT[yT] = arguments[yT];
        return NT(this, dT, TT)
      }))
    }
    const HT = 37143;
    class Tw {
      constructor(TT) {
        this.fenceSync = TT, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(TT, wT, NT) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const dT = this.fenceSync(TT);
        return null === dT ? (this.skipped++, !1) : (this.pending.push({
          gl: TT,
          sync: dT,
          row: wT,
          doneCol: NT
        }), !0)
      }
      poll(TT, wT) {
        if (0 === this.pending.length) return;
        this.polls++;
        const NT = null === wT || TT - wT > 8;
        let dT = 0;
        for (const yT of this.pending) {
          if (yT.gl.isContextLost()) {
            dT++;
            continue
          }
          const wT = yT.gl.getSyncParameter(yT.sync, 37140);
          if (37144 === wT) break;
          37145 === wT ? (yT.row[yT.doneCol] = aT(TT), yT.row[yT.doneCol + 1] = NT ? 1 : 0, NT && this.lateDone++, yT.gl.deleteSync(yT.sync), dT++) : (yT.row[yT.doneCol + 1] = -1, dT++)
        }
        this.pending.splice(0, dT)
      }
      dropAll() {
        for (const TT of this.pending) TT.gl.isContextLost() || TT.gl.deleteSync(TT.sync);
        this.pending.length = 0
      }
    }

    function ww(TT) {
      return wT => {
        Reflect.apply(TT, wT, [])
      }
    }
    const Nw = ["due", "ran", "n"];
    class dw {
      constructor(TT, wT) {
        this.clock = TT, this.rM = wT, this.rows = new zT(Nw, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.wm = () => {
          const TT = this.clock.now();
          this.keep(this.due, TT);
          const wT = this.lastRan;
          this.lastRan = TT, this.rM(TT, wT), TT >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(TT) {
        this.stopAtMs = TT, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(TT) {
        this.stopAtMs = TT
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.wm, 4)
      }
      keep(TT, wT) {
        const NT = wT - TT <= 2;
        if (NT && null !== this.run) return this.run[1] = aT(wT), void this.run[2]++;
        const dT = [aT(TT), aT(wT), 1];
        this.run = this.rows.push(dT) && NT ? dT : null
      }
    }
    var yw = NT(1633);
    const rw = 40,
      xw = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      Yw = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class Gw extends zT {
      constructor() {
        super(xw, 6e3), this.scriptCols = Yw, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function ow(TT) {
      const wT = String(null !== TT && void 0 !== TT ? TT : ""),
        NT = wT.search(/[?#]/);
      return (NT < 0 ? wT : wT.slice(0, NT)).slice(0, 300)
    }

    function Vw(TT) {
      const wT = String(null !== TT && void 0 !== TT ? TT : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(wT) ? ow(wT) : wT).slice(0, 200)
    }

    function hw(TT) {
      return "number" === typeof TT ? aT(TT) : null
    }

    function mw() {
      const TT = new Gw;
      return TT.supported = null !== (0, yw.d)("long-animation-frame", (wT => {
        TT.push(function(TT) {
          const wT = Array.from(TT.scripts);
          return [hw(TT.startTime), hw(TT.duration), hw(TT.blockingDuration), hw(TT.renderStart), hw(TT.styleAndLayoutStart), Math.max(0, wT.length - rw), wT.slice(0, rw).map((TT => {
            var wT, NT, dT, yT;
            return [String(null !== (wT = TT.name) && void 0 !== wT ? wT : "").slice(0, 80), Vw(TT.invoker), String(null !== (NT = TT.invokerType) && void 0 !== NT ? NT : ""), ow(TT.sourceURL), String(null !== (dT = TT.sourceFunctionName) && void 0 !== dT ? dT : "").slice(0, 120), null !== (yT = TT.sourceCharPosition) && void 0 !== yT ? yT : null, hw(TT.startTime), hw(TT.executionStart), hw(TT.duration), hw(TT.forcedStyleAndLayoutDuration), hw(TT.pauseDuration)]
          }))]
        }(wT))
      })), TT
    }
    const Ww = 12e4,
      Bw = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      Fw = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      Rw = sT(Bw, "sub"),
      Sw = sT(Bw, "done"),
      Aw = sT(Fw, "f"),
      Dw = sT(Fw, "done");
    class Mw {
      constructor(TT, wT, NT, dT, yT) {
        this.gl = TT, this.clock = NT, this.options = yT, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.wm = (TT, wT) => {
          this.fences.poll(TT, wT), null !== this.until && TT >= this.until && this.endCapture()
        }, this.targetSwitch = TT => {
          if (null === this.until || TT !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const wT = this.gl.pass;
          if (wT.draws + wT.clears + wT.upBytes === 0 || TT.isContextLost()) return;
          const NT = [null, this.segsThisFrame.length, aT(this.clock.now()), null, null, wT.draws, wT.newPipes, wT.upBytes];
          this.fences.put(TT, NT, Dw) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(NT), this.record.segs.push(NT))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new Tw(wT), this.heartbeat = new dw(NT, this.wm), TT.onTargetSwitch = this.targetSwitch, TT.onBigUpload = this.bigUpload;
        const rT = this.fences;
        this.record = {
          version: 1,
          segFences: yT.segFences,
          get labelled() {
            return TT.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new zT(Bw, 12e3),
          segs: new zT(Fw, 4e4),
          ups: TT.ups,
          pipes: TT.pipes,
          links: TT.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return rT.polls
            },
            get lateN() {
              return rT.lateDone
            },
            get skipped() {
              return rT.skipped
            }
          },
          loaf: dT
        }
      }
      joined() {
        const TT = this.clock.now();
        this.record.joined.push(aT(TT)), this.setUntil(TT + Ww), this.heartbeat.start(TT + Ww)
      }
      view() {
        const TT = this.clock.now();
        this.record.view = aT(TT), this.framesSinceView = 0, null !== this.until && (this.setUntil(TT + 25e3), this.heartbeat.stopAt(TT + 25e3))
      }
      frame(TT, wT) {
        const NT = this.gl.takeFrame(),
          yT = this.gl.main,
          rT = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const xT = TT.headerWord(dT.O.FrameIndex);
        for (const dT of rT) dT[Aw] = xT;
        if (null === this.until) return void this.gl.resetPass();
        const YT = TT.headerWord(dT.O.Pacing) & dT.gb.AheadMask,
          GT = [xT, aT(wT), null, null, null, NT.draws, NT.binds, NT.newPipes, NT.upCalls];
        GT.push(NT.upBytes, NT.allocBytes, NT.readbacks, this.gl.linksPending, YT);
        if ((NT.draws + NT.clears + NT.upCalls + NT.binds > 0 || this.uploadOwed) && null !== yT && !yT.isContextLost()) {
          const TT = aT(this.clock.now());
          this.fences.put(yT, GT, Sw) && (GT[Rw] = TT, this.lastFenced = GT, NT.flushes > 0 && this.options.flush(yT))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(GT)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(TT) {
        this.until = TT, this.record.until = aT(TT)
      }
      watched() {
        if (null === this.watchedNow) {
          const TT = null !== this.framesSinceView && this.framesSinceView < 300,
            wT = this.lastFenced,
            NT = null === wT || void 0 === wT ? void 0 : wT[Rw],
            dT = null !== wT && null === wT[Sw] && "number" === typeof NT && this.clock.now() - NT >= 100;
          this.watchedNow = TT || dT
        }
        return this.watchedNow
      }
    }
    let uw = null;

    function fw() {
      if (null !== uw) return uw;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, rT.g)().stallLabels = "1";
      const TT = WebGL2RenderingContext.prototype,
        wT = (NT = TT.fenceSync, TT => Reflect.apply(NT, TT, [HT, 0]));
      var NT;
      const dT = {
          flush: ww(TT.flush),
          segFences: "0" !== (0, yT.k)("stallSegs")
        },
        xT = new tT;
      xT.install(TT);
      const YT = {
        now: () => performance.now(),
        setTimeout: (TT, wT) => window.setTimeout(TT, wT),
        clearTimeout: TT => {
          window.clearTimeout(TT)
        }
      };
      return uw = new Mw(xT, wT, YT, mw(), dT), window.bloxdStall = uw.record, uw
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);