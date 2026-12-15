export const id = 77;
export const ids = [77];
export const modules = {
  7338: (DD, JD, FD) => {
    FD.d(JD, {
      D: () => xD,
      G: () => yD,
      I: () => SD,
      K: () => fD,
      O: () => ID,
      R: () => BD,
      S: () => UD,
      W: () => GD,
      X: () => LD,
      b: () => uD,
      c: () => pD,
      f: () => zD,
      j: () => kD,
      k: () => hD,
      n: () => dD,
      q: () => jD,
      s: () => tD,
      u: () => sD,
      v: () => eD,
      z: () => rD
    });
    const kD = {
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
      sD = "_vs2fs_location0";

    function UD(DD) {
      return DD.replace(`\nvec3 ${sD} = vec3(0);\n`, `\nout vec3 ${sD};\n`)
    }
    const xD = 0,
      dD = 4,
      uD = 6,
      pD = [0, 1, 2, 0, 2, 3],
      zD = 2048,
      jD = 4,
      tD = 256,
      eD = 64,
      yD = 268435456,
      hD = 65536,
      rD = /^#version [^\n]*\/\/ program (\S+)$/m;

    function GD(DD) {
      return null === DD.name ? `#${DD.id}` : `#${DD.id} ${DD.name}`
    }
    const BD = [],
      LD = new WeakMap,
      SD = new WeakMap,
      fD = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let nD = 1;
    const qD = new WeakMap;

    function ID(DD) {
      if (null === DD) return 0;
      let JD = qD.get(DD);
      return void 0 === JD && (JD = nD++, qD.set(DD, JD)), JD
    }
  },
  7345: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD,
      g: () => UD,
      h: () => xD,
      l: () => dD
    });
    var kD = FD(7353);
    const sD = 20,
      UD = 24,
      xD = Reflect.apply;

    function dD(DD, JD, FD) {
      if (!DD) return;
      const sD = DD[JD];
      if ("function" === typeof sD) {
        const UD = FD(sD);
        DD[JD] = UD, (0, kD.l)(UD, sD)
      }
    }
  },
  56465: (DD, JD, FD) => {
    FD.d(JD, {
      startStallDebug: () => nJ
    });
    var kD = FD(7546),
      sD = FD(1633),
      UD = FD(6709),
      xD = FD(7338),
      dD = FD(7345);
    const uD = 5121,
      pD = 5120,
      zD = 5125,
      jD = 5124,
      tD = 5126,
      eD = 32819,
      yD = 32820,
      hD = 33635,
      rD = 33640,
      GD = 35899,
      BD = 35902,
      LD = 34042,
      SD = 36269,
      fD = 33319,
      nD = 33320,
      qD = 6410,
      ID = 6407,
      cD = 36248,
      CD = 6408,
      ZD = 36249,
      VD = new Map([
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

    function bD(DD, JD) {
      switch (JD) {
        case eD:
        case yD:
        case hD:
          return 2;
        case rD:
        case GD:
        case BD:
        case LD:
          return 4;
        case SD:
          return 8
      }
      return (JD === uD || JD === pD ? 1 : JD === tD || JD === zD || JD === jD ? 4 : 2) * function(DD) {
        switch (DD) {
          case fD:
          case nD:
          case qD:
            return 2;
          case ID:
          case cD:
            return 3;
          case CD:
          case ZD:
            return 4;
          default:
            return 1
        }
      }(DD)
    }

    function TD(DD) {
      var JD;
      return null !== (JD = VD.get(DD)) && void 0 !== JD ? JD : 4
    }

    function iD(DD, JD, FD, kD) {
      let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        UD = 0;
      for (let xD = 0; xD < Math.max(1, JD); xD++) UD += Math.max(1, FD >> xD) * Math.max(1, kD >> xD) * sD;
      return UD * TD(DD)
    }

    function mD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (DD instanceof ArrayBuffer) return DD.byteLength;
      if (!ArrayBuffer.isView(DD)) return 0;
      const kD = "BYTES_PER_ELEMENT" in DD ? DD.BYTES_PER_ELEMENT : 1,
        sD = DD.byteLength / kD,
        UD = FD > 0 ? FD : sD - JD;
      return Math.max(0, UD) * kD
    }

    function KD(DD) {
      return "number" === typeof DD ? DD : 0
    }

    function ED(DD, JD, FD, kD, sD) {
      var UD, xD, dD;
      const uD = function(DD) {
          var JD, FD, kD, sD, UD, xD, dD, uD;
          if ("object" !== typeof DD || null === DD || ArrayBuffer.isView(DD)) return null;
          const pD = null !== (JD = null === (FD = DD.constructor) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : "image",
            zD = DD,
            jD = null !== (kD = null !== (sD = null !== (UD = zD.naturalWidth) && void 0 !== UD ? UD : zD.videoWidth) && void 0 !== sD ? sD : zD.displayWidth) && void 0 !== kD ? kD : zD.width,
            tD = null !== (xD = null !== (dD = null !== (uD = zD.naturalHeight) && void 0 !== uD ? uD : zD.videoHeight) && void 0 !== dD ? dD : zD.displayHeight) && void 0 !== xD ? xD : zD.height;
          return "number" !== typeof jD || "number" !== typeof tD ? null : {
            kind: pD,
            width: jD,
            height: tD
          }
        }(DD),
        pD = "number" === typeof kD ? kD : null !== (UD = null === uD || void 0 === uD ? void 0 : uD.width) && void 0 !== UD ? UD : 0,
        zD = "number" === typeof sD ? sD : null !== (xD = null === uD || void 0 === uD ? void 0 : uD.height) && void 0 !== xD ? xD : 0;
      return {
        bytes: pD * zD * bD(KD(JD), KD(FD)),
        alloc: 0,
        w: pD,
        h: zD,
        kind: null !== (dD = null === uD || void 0 === uD ? void 0 : uD.kind) && void 0 !== dD ? dD : "image"
      }
    }

    function YD(DD, JD, FD, kD, sD, UD) {
      const xD = KD(JD),
        dD = KD(FD),
        uD = xD * dD * Math.max(1, KD(kD)) * bD(KD(sD), KD(UD));
      return null === DD || void 0 === DD ? {
        bytes: 0,
        alloc: uD,
        w: xD,
        h: dD,
        kind: ""
      } : "number" === typeof DD ? {
        bytes: uD,
        alloc: 0,
        w: xD,
        h: dD,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(DD) ? {
        bytes: uD,
        alloc: 0,
        w: xD,
        h: dD,
        kind: ""
      } : ED(DD, sD, UD, xD, dD)
    }

    function MD(DD, JD, FD) {
      return {
        bytes: "number" === typeof DD ? DD : mD(DD),
        alloc: 0,
        w: KD(JD),
        h: KD(FD),
        kind: "compressed"
      }
    }

    function ND(DD, JD, FD, kD) {
      return {
        bytes: mD(DD, KD(FD), KD(kD)),
        alloc: JD,
        w: null,
        h: null,
        kind: ""
      }
    }
    class aD {
      constructor(DD, JD) {
        this.cols = DD, this.max = JD, this.rows = [], this.dropped = 0
      }
      push(DD) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(DD), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function RD(DD, JD) {
      return DD.indexOf(JD)
    }

    function HD(DD) {
      return Math.round(10 * DD) / 10
    }
    const oD = 5e3,
      gD = ["at", "tag", "Gj", "w", "h", "bytes", "callMs"],
      vD = ["at", "key", "pipe"],
      PD = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      lD = RD(PD, "read"),
      OD = RD(PD, "statusMs"),
      QD = RD(PD, "drawnBefore"),
      XD = RD(PD, "firstDrawAt");
    class wD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = DD, this.frame = {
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
        }, this.ups = new aD(gD, oD), this.pipes = new aD(vD, oD), this.links = new aD(PD, oD), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(DD) {
        return null === this.main || DD === this.main
      }
      takeFrame() {
        const DD = this.frame;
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
        }, DD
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
      install(DD) {
        const JD = (JD, FD) => {
          WD(DD, JD, ((DD, JD, kD) => (this.counted(DD) && FD(DD, JD), (0, dD.h)(kD, DD, JD))))
        };
        WD(DD, "fenceSync", ((DD, JD, FD) => (this.main = DD, (0, dD.h)(FD, DD, JD))));
        for (const FD of ["createTexture", "createBuffer"]) WD(DD, FD, ((DD, JD, FD) => {
          var kD;
          const sD = (0, dD.h)(FD, DD, JD),
            UD = null === (kD = window.bloxdRenderDebug) || void 0 === kD ? void 0 : kD.stallLabel;
          return null !== sD && "object" === typeof sD && UD && (this.labels.set(sD, UD), this.labelled++), sD
        }));
        JD("activeTexture", ((DD, JD) => {
          let [FD] = JD;
          this.unit = FD - xD.j.TEXTURE0
        })), JD("bindTexture", ((DD, JD) => {
          let [FD, kD] = JD;
          this.frame.binds++, this.textures.set(65536 * this.unit + FD, kD)
        }));
        for (const FD of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) JD(FD, ((DD, JD) => {
          this.frame.binds++;
          const kD = "bindBuffer" === FD ? JD[1] : JD[2];
          JD[0] === xD.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = kD : this.elements.set(this.vao, kD) : this.buffers.set(JD[0], kD)
        }));
        JD("bindVertexArray", ((DD, JD) => {
          let [FD] = JD;
          this.frame.binds++, this.vao = null !== FD && void 0 !== FD ? FD : null
        })), JD("bindSampler", (() => {
          this.frame.binds++
        })), JD("useProgram", ((DD, JD) => {
          let [FD] = JD;
          this.frame.binds++, this.program = null !== FD && void 0 !== FD ? FD : null
        })), JD("bindFramebuffer", ((DD, JD) => {
          let [FD, kD] = JD;
          if (this.frame.binds++, FD !== xD.j.FRAMEBUFFER && FD !== xD.j.DRAW_FRAMEBUFFER) return;
          const sD = null !== kD && void 0 !== kD ? kD : null;
          var UD;
          sD !== this.drawTarget && (null === (UD = this.onTargetSwitch) || void 0 === UD || UD.call(this, DD));
          this.drawTarget = sD
        }));
        for (const FD of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) JD(FD, (() => {
          this.draw()
        }));
        for (const FD of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) JD(FD, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        JD("flush", (() => {
          this.frame.flushes++
        }));
        for (const FD of ["readPixels", "getBufferSubData"]) JD(FD, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(JD), this.installUploads(DD), this.installLinks(DD, JD), WD(DD, "getExtension", ((DD, JD, FD) => {
          const kD = (0, dD.h)(FD, DD, JD);
          return "WEBGL_multi_draw" === JD[0] && null !== kD && "object" === typeof kD && this.wrapMultiDraw(DD, kD), kD
        }))
      }
      draw() {
        var DD, JD;
        this.frame.draws++, this.pass.draws++;
        const FD = this.program;
        if (null === FD || this.drawn.has(FD)) return;
        this.drawn.add(FD), this.frame.newPipes++, this.pass.newPipes++;
        const kD = HD(this.now()),
          sD = this.programs.get(FD);
        null !== sD && void 0 !== sD && sD.link && null === sD.link[XD] && (sD.link[XD] = kD), this.pipes.push([kD, null !== (DD = null === sD || void 0 === sD ? void 0 : sD.name) && void 0 !== DD ? DD : "?", null !== (JD = null === sD || void 0 === sD ? void 0 : sD.id) && void 0 !== JD ? JD : 0])
      }
      wrapMultiDraw(DD, JD) {
        var FD = this;
        const kD = JD;
        if (!kD.bloxdStall) {
          kD.bloxdStall = !0;
          for (const sD of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const UD = kD[sD];
            "function" === typeof UD && (kD[sD] = function() {
              FD.counted(DD) && FD.draw();
              for (var kD = arguments.length, sD = new Array(kD), xD = 0; xD < kD; xD++) sD[xD] = arguments[xD];
              return (0, dD.h)(UD, JD, sD)
            })
          }
        }
      }
      installAllocations(DD) {
        DD("texStorage2D", ((DD, JD) => {
          const [, FD, kD, sD, UD] = JD;
          this.frame.allocBytes += iD(kD, FD, sD, UD)
        })), DD("texStorage3D", ((DD, JD) => {
          const [, FD, kD, sD, UD, xD] = JD;
          this.frame.allocBytes += iD(kD, FD, sD, UD, xD)
        })), DD("renderbufferStorage", ((DD, JD) => {
          const [, FD, kD, sD] = JD;
          this.frame.allocBytes += kD * sD * TD(FD)
        })), DD("renderbufferStorageMultisample", ((DD, JD) => {
          const [, FD, kD, sD, UD] = JD;
          this.frame.allocBytes += Math.max(1, FD) * sD * UD * TD(kD)
        }))
      }
      installUploads(DD) {
        const JD = (JD, FD) => {
          WD(DD, JD, ((DD, kD, sD) => {
            if (!this.counted(DD)) return (0, dD.h)(sD, DD, kD);
            const UD = this.now(),
              xD = (0, dD.h)(sD, DD, kD);
            return this.uploaded(JD, kD, FD(kD), UD, this.now() - UD), xD
          }))
        };
        JD("texImage2D", (DD => 6 === DD.length ? ED(DD[5], DD[3], DD[4]) : YD(DD[8], DD[3], DD[4], 1, DD[6], DD[7]))), JD("texSubImage2D", (DD => 7 === DD.length ? ED(DD[6], DD[4], DD[5]) : YD(DD[8], DD[4], DD[5], 1, DD[6], DD[7]))), JD("texImage3D", (DD => YD(DD[9], DD[3], DD[4], DD[5], DD[7], DD[8]))), JD("texSubImage3D", (DD => YD(DD[10], DD[5], DD[6], DD[7], DD[8], DD[9]))), JD("compressedTexImage2D", (DD => MD(DD[6], DD[3], DD[4]))), JD("compressedTexSubImage2D", (DD => MD(DD[7], DD[4], DD[5]))), JD("bufferData", (DD => "number" === typeof DD[1] ? ND(0, DD[1]) : ND(DD[1], 0, DD[3], DD[4]))), JD("bufferSubData", (DD => ND(DD[2], 0, DD[3], DD[4])))
      }
      uploaded(DD, JD, FD, kD, sD) {
        if (this.frame.allocBytes += FD.alloc, 0 !== FD.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += FD.bytes, this.pass.upBytes += FD.bytes, FD.bytes >= 65536 || sD >= 10) {
            const UD = this.tagOf(DD, JD[0]);
            this.ups.push([HD(kD), UD, FD.kind ? `${DD}:${FD.kind}` : DD, FD.w, FD.h, FD.bytes, HD(sD)])
          }
          var UD;
          if (FD.bytes >= 1048576) null === (UD = this.onBigUpload) || void 0 === UD || UD.call(this)
        }
      }
      tagOf(DD, JD) {
        let FD;
        if (DD.startsWith("buffer")) FD = JD !== xD.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(JD) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const DD = JD > xD.j.TEXTURE_CUBE_MAP && JD <= xD.j.TEXTURE_CUBE_MAP + 7 ? xD.j.TEXTURE_CUBE_MAP : JD;
          FD = this.textures.get(65536 * this.unit + DD)
        }
        return FD && this.labels.get(FD) || "?"
      }
      installLinks(DD, JD) {
        JD("shaderSource", ((DD, JD) => {
          let [FD, kD] = JD;
          "string" === typeof kD && this.sources.set(FD, kD)
        })), JD("attachShader", ((DD, JD) => {
          var FD;
          let [kD, sD] = JD;
          const UD = null !== (FD = this.attached.get(kD)) && void 0 !== FD ? FD : [];
          UD.push(sD), this.attached.set(kD, UD)
        })), JD("linkProgram", ((DD, JD) => {
          var FD;
          let [kD] = JD;
          const sD = null !== (FD = this.programs.get(kD)) && void 0 !== FD ? FD : {
            id: this.nextProgram++,
            name: this.nameOf(kD),
            link: null
          };
          this.programs.set(kD, sD), sD.link && null === sD.link[lD] && this.linksPending--, sD.link = [sD.id, sD.name, HD(this.now()), null, null, 0, null], this.linksPending++, this.links.push(sD.link)
        })), WD(DD, "getProgramParameter", ((DD, JD, FD) => {
          var kD;
          const sD = JD[1] === xD.j.LINK_STATUS && this.counted(DD) ? this.programs.get(JD[0]) : void 0;
          if (null !== (null === sD || void 0 === sD || null === (kD = sD.link) || void 0 === kD ? void 0 : kD[lD])) return (0, dD.h)(FD, DD, JD);
          const UD = this.now(),
            uD = (0, dD.h)(FD, DD, JD),
            pD = this.now(),
            zD = sD.link;
          return zD[lD] = HD(pD), zD[OD] = HD(pD - UD), zD[QD] = null === zD[XD] ? 0 : 1, this.linksPending--, uD
        }))
      }
      nameOf(DD) {
        for (const sD of null !== (JD = this.attached.get(DD)) && void 0 !== JD ? JD : []) {
          var JD, FD, kD;
          const DD = null === (FD = xD.z.exec(null !== (kD = this.sources.get(sD)) && void 0 !== kD ? kD : "")) || void 0 === FD ? void 0 : FD[1];
          if (DD) return DD
        }
        return "?"
      }
    }

    function WD(DD, JD, FD) {
      (0, dD.l)(DD, JD, (DD => function() {
        for (var JD = arguments.length, kD = new Array(JD), sD = 0; sD < JD; sD++) kD[sD] = arguments[sD];
        return FD(this, kD, DD)
      }))
    }
    const AD = 37143;
    class DJ {
      constructor(DD) {
        this.fenceSync = DD, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(DD, JD, FD) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const kD = this.fenceSync(DD);
        return null === kD ? (this.skipped++, !1) : (this.pending.push({
          gl: DD,
          sync: kD,
          row: JD,
          doneCol: FD
        }), !0)
      }
      poll(DD, JD) {
        if (0 === this.pending.length) return;
        this.polls++;
        const FD = null === JD || DD - JD > 8;
        let kD = 0;
        for (const sD of this.pending) {
          if (sD.gl.isContextLost()) {
            kD++;
            continue
          }
          const JD = sD.gl.getSyncParameter(sD.sync, 37140);
          if (37144 === JD) break;
          37145 === JD ? (sD.row[sD.doneCol] = HD(DD), sD.row[sD.doneCol + 1] = FD ? 1 : 0, FD && this.lateDone++, sD.gl.deleteSync(sD.sync), kD++) : (sD.row[sD.doneCol + 1] = -1, kD++)
        }
        this.pending.splice(0, kD)
      }
      dropAll() {
        for (const DD of this.pending) DD.gl.isContextLost() || DD.gl.deleteSync(DD.sync);
        this.pending.length = 0
      }
    }

    function JJ(DD) {
      return JD => {
        Reflect.apply(DD, JD, [])
      }
    }
    const FJ = ["due", "ran", "n"];
    class kJ {
      constructor(DD, JD) {
        this.clock = DD, this.nB = JD, this.rows = new aD(FJ, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Yj = () => {
          const DD = this.clock.now();
          this.keep(this.due, DD);
          const JD = this.lastRan;
          this.lastRan = DD, this.nB(DD, JD), DD >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(DD) {
        this.stopAtMs = DD, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(DD) {
        this.stopAtMs = DD
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Yj, 4)
      }
      keep(DD, JD) {
        const FD = JD - DD <= 2;
        if (FD && null !== this.run) return this.run[1] = HD(JD), void this.run[2]++;
        const kD = [HD(DD), HD(JD), 1];
        this.run = this.rows.push(kD) && FD ? kD : null
      }
    }
    var sJ = FD(1654);
    const UJ = 40,
      xJ = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      dJ = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class uJ extends aD {
      constructor() {
        super(xJ, 6e3), this.scriptCols = dJ, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function pJ(DD) {
      const JD = String(null !== DD && void 0 !== DD ? DD : ""),
        FD = JD.search(/[?#]/);
      return (FD < 0 ? JD : JD.slice(0, FD)).slice(0, 300)
    }

    function zJ(DD) {
      const JD = String(null !== DD && void 0 !== DD ? DD : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(JD) ? pJ(JD) : JD).slice(0, 200)
    }

    function jJ(DD) {
      return "number" === typeof DD ? HD(DD) : null
    }

    function tJ() {
      const DD = new uJ;
      return DD.supported = null !== (0, sJ.e)("long-animation-frame", (JD => {
        DD.push(function(DD) {
          const JD = Array.from(DD.scripts);
          return [jJ(DD.startTime), jJ(DD.duration), jJ(DD.blockingDuration), jJ(DD.renderStart), jJ(DD.styleAndLayoutStart), Math.max(0, JD.length - UJ), JD.slice(0, UJ).map((DD => {
            var JD, FD, kD, sD;
            return [String(null !== (JD = DD.name) && void 0 !== JD ? JD : "").slice(0, 80), zJ(DD.invoker), String(null !== (FD = DD.invokerType) && void 0 !== FD ? FD : ""), pJ(DD.sourceURL), String(null !== (kD = DD.sourceFunctionName) && void 0 !== kD ? kD : "").slice(0, 120), null !== (sD = DD.sourceCharPosition) && void 0 !== sD ? sD : null, jJ(DD.startTime), jJ(DD.executionStart), jJ(DD.duration), jJ(DD.forcedStyleAndLayoutDuration), jJ(DD.pauseDuration)]
          }))]
        }(JD))
      })), DD
    }
    const eJ = 12e4,
      yJ = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      hJ = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      rJ = RD(yJ, "sub"),
      GJ = RD(yJ, "done"),
      BJ = RD(hJ, "f"),
      LJ = RD(hJ, "done");
    class SJ {
      constructor(DD, JD, FD, kD, sD) {
        this.gl = DD, this.clock = FD, this.options = sD, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Yj = (DD, JD) => {
          this.fences.poll(DD, JD), null !== this.until && DD >= this.until && this.endCapture()
        }, this.targetSwitch = DD => {
          if (null === this.until || DD !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const JD = this.gl.pass;
          if (JD.draws + JD.clears + JD.upBytes === 0 || DD.isContextLost()) return;
          const FD = [null, this.segsThisFrame.length, HD(this.clock.now()), null, null, JD.draws, JD.newPipes, JD.upBytes];
          this.fences.put(DD, FD, LJ) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(FD), this.record.segs.push(FD))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new DJ(JD), this.heartbeat = new kJ(FD, this.Yj), DD.onTargetSwitch = this.targetSwitch, DD.onBigUpload = this.bigUpload;
        const UD = this.fences;
        this.record = {
          version: 1,
          segFences: sD.segFences,
          get labelled() {
            return DD.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new aD(yJ, 12e3),
          segs: new aD(hJ, 4e4),
          ups: DD.ups,
          pipes: DD.pipes,
          links: DD.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return UD.polls
            },
            get lateN() {
              return UD.lateDone
            },
            get skipped() {
              return UD.skipped
            }
          },
          loaf: kD
        }
      }
      joined() {
        const DD = this.clock.now();
        this.record.joined.push(HD(DD)), this.setUntil(DD + eJ), this.heartbeat.start(DD + eJ)
      }
      view() {
        const DD = this.clock.now();
        this.record.view = HD(DD), this.framesSinceView = 0, null !== this.until && (this.setUntil(DD + 25e3), this.heartbeat.stopAt(DD + 25e3))
      }
      frame(DD, JD) {
        const FD = this.gl.takeFrame(),
          sD = this.gl.main,
          UD = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const xD = DD.headerWord(kD.M.FrameIndex);
        for (const kD of UD) kD[BJ] = xD;
        if (null === this.until) return void this.gl.resetPass();
        const dD = DD.headerWord(kD.M.Pacing) & kD.hb.AheadMask,
          uD = [xD, HD(JD), null, null, null, FD.draws, FD.binds, FD.newPipes, FD.upCalls];
        uD.push(FD.upBytes, FD.allocBytes, FD.readbacks, this.gl.linksPending, dD);
        if ((FD.draws + FD.clears + FD.upCalls + FD.binds > 0 || this.uploadOwed) && null !== sD && !sD.isContextLost()) {
          const DD = HD(this.clock.now());
          this.fences.put(sD, uD, GJ) && (uD[rJ] = DD, this.lastFenced = uD, FD.flushes > 0 && this.options.flush(sD))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(uD)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(DD) {
        this.until = DD, this.record.until = HD(DD)
      }
      watched() {
        if (null === this.watchedNow) {
          const DD = null !== this.framesSinceView && this.framesSinceView < 300,
            JD = this.lastFenced,
            FD = null === JD || void 0 === JD ? void 0 : JD[rJ],
            kD = null !== JD && null === JD[GJ] && "number" === typeof FD && this.clock.now() - FD >= 100;
          this.watchedNow = DD || kD
        }
        return this.watchedNow
      }
    }
    let fJ = null;

    function nJ() {
      if (null !== fJ) return fJ;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, UD.f)().stallLabels = "1";
      const DD = WebGL2RenderingContext.prototype,
        JD = (FD = DD.fenceSync, DD => Reflect.apply(FD, DD, [AD, 0]));
      var FD;
      const kD = {
          flush: JJ(DD.flush),
          segFences: "0" !== (0, sD.j)("stallSegs")
        },
        xD = new wD;
      xD.install(DD);
      const dD = {
        now: () => performance.now(),
        setTimeout: (DD, JD) => window.setTimeout(DD, JD),
        clearTimeout: DD => {
          window.clearTimeout(DD)
        }
      };
      return fJ = new SJ(xD, JD, dD, tJ(), kD), window.bloxdStall = fJ.record, fJ
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);