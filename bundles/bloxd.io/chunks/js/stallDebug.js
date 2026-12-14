export const id = 74;
export const ids = [74];
export const modules = {
  7276: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => HY,
      B: () => CY,
      E: () => xY,
      I: () => qY,
      M: () => oY,
      Q: () => GY,
      S: () => AY,
      W: () => PY,
      Z: () => eY,
      bb: () => vY,
      cb: () => KY,
      e: () => VY,
      g: () => yY,
      gb: () => DY,
      k: () => pY,
      m: () => lY,
      n: () => FY,
      r: () => BY,
      v: () => ZY,
      y: () => fY
    });
    const lY = {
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
      HY = "_vs2fs_location0";

    function vY(YY) {
      return YY.replace(`\nvec3 ${HY} = vec3(0);\n`, `\nout vec3 ${HY};\n`)
    }
    const qY = 0,
      BY = 4,
      VY = 6,
      yY = [0, 1, 2, 0, 2, 3],
      pY = 2048,
      ZY = 4,
      fY = 256,
      CY = 64,
      oY = 268435456,
      FY = 65536,
      xY = /^#version [^\n]*\/\/ program (\S+)$/m;

    function KY(YY) {
      return null === YY.name ? `#${YY.id}` : `#${YY.id} ${YY.name}`
    }
    const eY = [],
      DY = new WeakMap,
      GY = new WeakMap,
      AY = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let LY = 1;
    const mY = new WeakMap;

    function PY(YY) {
      if (null === YY) return 0;
      let QY = mY.get(YY);
      return void 0 === QY && (QY = LY++, mY.set(YY, QY)), QY
    }
  },
  7283: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      f: () => vY,
      i: () => qY,
      l: () => BY
    });
    var lY = bY(7289);
    const HY = 20,
      vY = 24,
      qY = Reflect.apply;

    function BY(YY, QY, bY) {
      if (!YY) return;
      const HY = YY[QY];
      if ("function" === typeof HY) {
        const vY = bY(HY);
        YY[QY] = vY, (0, lY.i)(vY, HY)
      }
    }
  },
  55773: (YY, QY, bY) => {
    bY.d(QY, {
      startStallDebug: () => LQ
    });
    var lY = bY(7463),
      HY = bY(1688),
      vY = bY(6626),
      qY = bY(7276),
      BY = bY(7283);
    const VY = 5121,
      yY = 5120,
      pY = 5125,
      ZY = 5124,
      fY = 5126,
      CY = 32819,
      oY = 32820,
      FY = 33635,
      xY = 33640,
      KY = 35899,
      eY = 35902,
      DY = 34042,
      GY = 36269,
      AY = 33319,
      LY = 33320,
      mY = 6410,
      PY = 6407,
      rY = 36248,
      jY = 6408,
      cY = 36249,
      hY = new Map([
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

    function wY(YY, QY) {
      switch (QY) {
        case CY:
        case oY:
        case FY:
          return 2;
        case xY:
        case KY:
        case eY:
        case DY:
          return 4;
        case GY:
          return 8
      }
      return (QY === VY || QY === yY ? 1 : QY === fY || QY === pY || QY === ZY ? 4 : 2) * function(YY) {
        switch (YY) {
          case AY:
          case LY:
          case mY:
            return 2;
          case PY:
          case rY:
            return 3;
          case jY:
          case cY:
            return 4;
          default:
            return 1
        }
      }(YY)
    }

    function dY(YY) {
      var QY;
      return null !== (QY = hY.get(YY)) && void 0 !== QY ? QY : 4
    }

    function gY(YY, QY, bY, lY) {
      let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        vY = 0;
      for (let qY = 0; qY < Math.max(1, QY); qY++) vY += Math.max(1, bY >> qY) * Math.max(1, lY >> qY) * HY;
      return vY * dY(YY)
    }

    function zY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (YY instanceof ArrayBuffer) return YY.byteLength;
      if (!ArrayBuffer.isView(YY)) return 0;
      const lY = "BYTES_PER_ELEMENT" in YY ? YY.BYTES_PER_ELEMENT : 1,
        HY = YY.byteLength / lY,
        vY = bY > 0 ? bY : HY - QY;
      return Math.max(0, vY) * lY
    }

    function iY(YY) {
      return "number" === typeof YY ? YY : 0
    }

    function uY(YY, QY, bY, lY, HY) {
      var vY, qY, BY;
      const VY = function(YY) {
          var QY, bY, lY, HY, vY, qY, BY, VY;
          if ("object" !== typeof YY || null === YY || ArrayBuffer.isView(YY)) return null;
          const yY = null !== (QY = null === (bY = YY.constructor) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : "image",
            pY = YY,
            ZY = null !== (lY = null !== (HY = null !== (vY = pY.naturalWidth) && void 0 !== vY ? vY : pY.videoWidth) && void 0 !== HY ? HY : pY.displayWidth) && void 0 !== lY ? lY : pY.width,
            fY = null !== (qY = null !== (BY = null !== (VY = pY.naturalHeight) && void 0 !== VY ? VY : pY.videoHeight) && void 0 !== BY ? BY : pY.displayHeight) && void 0 !== qY ? qY : pY.height;
          return "number" !== typeof ZY || "number" !== typeof fY ? null : {
            kind: yY,
            width: ZY,
            height: fY
          }
        }(YY),
        yY = "number" === typeof lY ? lY : null !== (vY = null === VY || void 0 === VY ? void 0 : VY.width) && void 0 !== vY ? vY : 0,
        pY = "number" === typeof HY ? HY : null !== (qY = null === VY || void 0 === VY ? void 0 : VY.height) && void 0 !== qY ? qY : 0;
      return {
        bytes: yY * pY * wY(iY(QY), iY(bY)),
        alloc: 0,
        w: yY,
        h: pY,
        kind: null !== (BY = null === VY || void 0 === VY ? void 0 : VY.kind) && void 0 !== BY ? BY : "image"
      }
    }

    function OY(YY, QY, bY, lY, HY, vY) {
      const qY = iY(QY),
        BY = iY(bY),
        VY = qY * BY * Math.max(1, iY(lY)) * wY(iY(HY), iY(vY));
      return null === YY || void 0 === YY ? {
        bytes: 0,
        alloc: VY,
        w: qY,
        h: BY,
        kind: ""
      } : "number" === typeof YY ? {
        bytes: VY,
        alloc: 0,
        w: qY,
        h: BY,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(YY) ? {
        bytes: VY,
        alloc: 0,
        w: qY,
        h: BY,
        kind: ""
      } : uY(YY, HY, vY, qY, BY)
    }

    function WY(YY, QY, bY) {
      return {
        bytes: "number" === typeof YY ? YY : zY(YY),
        alloc: 0,
        w: iY(QY),
        h: iY(bY),
        kind: "compressed"
      }
    }

    function tY(YY, QY, bY, lY) {
      return {
        bytes: zY(YY, iY(bY), iY(lY)),
        alloc: QY,
        w: null,
        h: null,
        kind: ""
      }
    }
    class EY {
      constructor(YY, QY) {
        this.cols = YY, this.max = QY, this.rows = [], this.dropped = 0
      }
      push(YY) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(YY), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function UY(YY, QY) {
      return YY.indexOf(QY)
    }

    function NY(YY) {
      return Math.round(10 * YY) / 10
    }
    const IY = 5e3,
      sY = ["at", "tag", "lZ", "w", "h", "bytes", "callMs"],
      nY = ["at", "key", "pipe"],
      MY = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      aY = UY(MY, "read"),
      XY = UY(MY, "statusMs"),
      TY = UY(MY, "drawnBefore"),
      RY = UY(MY, "firstDrawAt");
    class SY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = YY, this.frame = {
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
        }, this.ups = new EY(sY, IY), this.pipes = new EY(nY, IY), this.links = new EY(MY, IY), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(YY) {
        return null === this.main || YY === this.main
      }
      takeFrame() {
        const YY = this.frame;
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
        }, YY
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
      install(YY) {
        const QY = (QY, bY) => {
          JY(YY, QY, ((YY, QY, lY) => (this.counted(YY) && bY(YY, QY), (0, BY.i)(lY, YY, QY))))
        };
        JY(YY, "fenceSync", ((YY, QY, bY) => (this.main = YY, (0, BY.i)(bY, YY, QY))));
        for (const bY of ["createTexture", "createBuffer"]) JY(YY, bY, ((YY, QY, bY) => {
          var lY;
          const HY = (0, BY.i)(bY, YY, QY),
            vY = null === (lY = window.bloxdRenderDebug) || void 0 === lY ? void 0 : lY.stallLabel;
          return null !== HY && "object" === typeof HY && vY && (this.labels.set(HY, vY), this.labelled++), HY
        }));
        QY("activeTexture", ((YY, QY) => {
          let [bY] = QY;
          this.unit = bY - qY.m.TEXTURE0
        })), QY("bindTexture", ((YY, QY) => {
          let [bY, lY] = QY;
          this.frame.binds++, this.textures.set(65536 * this.unit + bY, lY)
        }));
        for (const bY of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) QY(bY, ((YY, QY) => {
          this.frame.binds++;
          const lY = "bindBuffer" === bY ? QY[1] : QY[2];
          QY[0] === qY.m.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = lY : this.elements.set(this.vao, lY) : this.buffers.set(QY[0], lY)
        }));
        QY("bindVertexArray", ((YY, QY) => {
          let [bY] = QY;
          this.frame.binds++, this.vao = null !== bY && void 0 !== bY ? bY : null
        })), QY("bindSampler", (() => {
          this.frame.binds++
        })), QY("useProgram", ((YY, QY) => {
          let [bY] = QY;
          this.frame.binds++, this.program = null !== bY && void 0 !== bY ? bY : null
        })), QY("bindFramebuffer", ((YY, QY) => {
          let [bY, lY] = QY;
          if (this.frame.binds++, bY !== qY.m.FRAMEBUFFER && bY !== qY.m.DRAW_FRAMEBUFFER) return;
          const HY = null !== lY && void 0 !== lY ? lY : null;
          var vY;
          HY !== this.drawTarget && (null === (vY = this.onTargetSwitch) || void 0 === vY || vY.call(this, YY));
          this.drawTarget = HY
        }));
        for (const bY of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) QY(bY, (() => {
          this.draw()
        }));
        for (const bY of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) QY(bY, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        QY("flush", (() => {
          this.frame.flushes++
        }));
        for (const bY of ["readPixels", "getBufferSubData"]) QY(bY, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(QY), this.installUploads(YY), this.installLinks(YY, QY), JY(YY, "getExtension", ((YY, QY, bY) => {
          const lY = (0, BY.i)(bY, YY, QY);
          return "WEBGL_multi_draw" === QY[0] && null !== lY && "object" === typeof lY && this.wrapMultiDraw(YY, lY), lY
        }))
      }
      draw() {
        var YY, QY;
        this.frame.draws++, this.pass.draws++;
        const bY = this.program;
        if (null === bY || this.drawn.has(bY)) return;
        this.drawn.add(bY), this.frame.newPipes++, this.pass.newPipes++;
        const lY = NY(this.now()),
          HY = this.programs.get(bY);
        null !== HY && void 0 !== HY && HY.link && null === HY.link[RY] && (HY.link[RY] = lY), this.pipes.push([lY, null !== (YY = null === HY || void 0 === HY ? void 0 : HY.name) && void 0 !== YY ? YY : "?", null !== (QY = null === HY || void 0 === HY ? void 0 : HY.id) && void 0 !== QY ? QY : 0])
      }
      wrapMultiDraw(YY, QY) {
        var bY = this;
        const lY = QY;
        if (!lY.bloxdStall) {
          lY.bloxdStall = !0;
          for (const HY of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const vY = lY[HY];
            "function" === typeof vY && (lY[HY] = function() {
              bY.counted(YY) && bY.draw();
              for (var lY = arguments.length, HY = new Array(lY), qY = 0; qY < lY; qY++) HY[qY] = arguments[qY];
              return (0, BY.i)(vY, QY, HY)
            })
          }
        }
      }
      installAllocations(YY) {
        YY("texStorage2D", ((YY, QY) => {
          const [, bY, lY, HY, vY] = QY;
          this.frame.allocBytes += gY(lY, bY, HY, vY)
        })), YY("texStorage3D", ((YY, QY) => {
          const [, bY, lY, HY, vY, qY] = QY;
          this.frame.allocBytes += gY(lY, bY, HY, vY, qY)
        })), YY("renderbufferStorage", ((YY, QY) => {
          const [, bY, lY, HY] = QY;
          this.frame.allocBytes += lY * HY * dY(bY)
        })), YY("renderbufferStorageMultisample", ((YY, QY) => {
          const [, bY, lY, HY, vY] = QY;
          this.frame.allocBytes += Math.max(1, bY) * HY * vY * dY(lY)
        }))
      }
      installUploads(YY) {
        const QY = (QY, bY) => {
          JY(YY, QY, ((YY, lY, HY) => {
            if (!this.counted(YY)) return (0, BY.i)(HY, YY, lY);
            const vY = this.now(),
              qY = (0, BY.i)(HY, YY, lY);
            return this.uploaded(QY, lY, bY(lY), vY, this.now() - vY), qY
          }))
        };
        QY("texImage2D", (YY => 6 === YY.length ? uY(YY[5], YY[3], YY[4]) : OY(YY[8], YY[3], YY[4], 1, YY[6], YY[7]))), QY("texSubImage2D", (YY => 7 === YY.length ? uY(YY[6], YY[4], YY[5]) : OY(YY[8], YY[4], YY[5], 1, YY[6], YY[7]))), QY("texImage3D", (YY => OY(YY[9], YY[3], YY[4], YY[5], YY[7], YY[8]))), QY("texSubImage3D", (YY => OY(YY[10], YY[5], YY[6], YY[7], YY[8], YY[9]))), QY("compressedTexImage2D", (YY => WY(YY[6], YY[3], YY[4]))), QY("compressedTexSubImage2D", (YY => WY(YY[7], YY[4], YY[5]))), QY("bufferData", (YY => "number" === typeof YY[1] ? tY(0, YY[1]) : tY(YY[1], 0, YY[3], YY[4]))), QY("bufferSubData", (YY => tY(YY[2], 0, YY[3], YY[4])))
      }
      uploaded(YY, QY, bY, lY, HY) {
        if (this.frame.allocBytes += bY.alloc, 0 !== bY.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += bY.bytes, this.pass.upBytes += bY.bytes, bY.bytes >= 65536 || HY >= 10) {
            const vY = this.tagOf(YY, QY[0]);
            this.ups.push([NY(lY), vY, bY.kind ? `${YY}:${bY.kind}` : YY, bY.w, bY.h, bY.bytes, NY(HY)])
          }
          var vY;
          if (bY.bytes >= 1048576) null === (vY = this.onBigUpload) || void 0 === vY || vY.call(this)
        }
      }
      tagOf(YY, QY) {
        let bY;
        if (YY.startsWith("buffer")) bY = QY !== qY.m.ELEMENT_ARRAY_BUFFER ? this.buffers.get(QY) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const YY = QY > qY.m.TEXTURE_CUBE_MAP && QY <= qY.m.TEXTURE_CUBE_MAP + 7 ? qY.m.TEXTURE_CUBE_MAP : QY;
          bY = this.textures.get(65536 * this.unit + YY)
        }
        return bY && this.labels.get(bY) || "?"
      }
      installLinks(YY, QY) {
        QY("shaderSource", ((YY, QY) => {
          let [bY, lY] = QY;
          "string" === typeof lY && this.sources.set(bY, lY)
        })), QY("attachShader", ((YY, QY) => {
          var bY;
          let [lY, HY] = QY;
          const vY = null !== (bY = this.attached.get(lY)) && void 0 !== bY ? bY : [];
          vY.push(HY), this.attached.set(lY, vY)
        })), QY("linkProgram", ((YY, QY) => {
          var bY;
          let [lY] = QY;
          const HY = null !== (bY = this.programs.get(lY)) && void 0 !== bY ? bY : {
            id: this.nextProgram++,
            name: this.nameOf(lY),
            link: null
          };
          this.programs.set(lY, HY), HY.link && null === HY.link[aY] && this.linksPending--, HY.link = [HY.id, HY.name, NY(this.now()), null, null, 0, null], this.linksPending++, this.links.push(HY.link)
        })), JY(YY, "getProgramParameter", ((YY, QY, bY) => {
          var lY;
          const HY = QY[1] === qY.m.LINK_STATUS && this.counted(YY) ? this.programs.get(QY[0]) : void 0;
          if (null !== (null === HY || void 0 === HY || null === (lY = HY.link) || void 0 === lY ? void 0 : lY[aY])) return (0, BY.i)(bY, YY, QY);
          const vY = this.now(),
            VY = (0, BY.i)(bY, YY, QY),
            yY = this.now(),
            pY = HY.link;
          return pY[aY] = NY(yY), pY[XY] = NY(yY - vY), pY[TY] = null === pY[RY] ? 0 : 1, this.linksPending--, VY
        }))
      }
      nameOf(YY) {
        for (const HY of null !== (QY = this.attached.get(YY)) && void 0 !== QY ? QY : []) {
          var QY, bY, lY;
          const YY = null === (bY = qY.E.exec(null !== (lY = this.sources.get(HY)) && void 0 !== lY ? lY : "")) || void 0 === bY ? void 0 : bY[1];
          if (YY) return YY
        }
        return "?"
      }
    }

    function JY(YY, QY, bY) {
      (0, BY.l)(YY, QY, (YY => function() {
        for (var QY = arguments.length, lY = new Array(QY), HY = 0; HY < QY; HY++) lY[HY] = arguments[HY];
        return bY(this, lY, YY)
      }))
    }
    const kY = 37143;
    class YQ {
      constructor(YY) {
        this.fenceSync = YY, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(YY, QY, bY) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const lY = this.fenceSync(YY);
        return null === lY ? (this.skipped++, !1) : (this.pending.push({
          gl: YY,
          sync: lY,
          row: QY,
          doneCol: bY
        }), !0)
      }
      poll(YY, QY) {
        if (0 === this.pending.length) return;
        this.polls++;
        const bY = null === QY || YY - QY > 8;
        let lY = 0;
        for (const HY of this.pending) {
          if (HY.gl.isContextLost()) {
            lY++;
            continue
          }
          const QY = HY.gl.getSyncParameter(HY.sync, 37140);
          if (37144 === QY) break;
          37145 === QY ? (HY.row[HY.doneCol] = NY(YY), HY.row[HY.doneCol + 1] = bY ? 1 : 0, bY && this.lateDone++, HY.gl.deleteSync(HY.sync), lY++) : (HY.row[HY.doneCol + 1] = -1, lY++)
        }
        this.pending.splice(0, lY)
      }
      dropAll() {
        for (const YY of this.pending) YY.gl.isContextLost() || YY.gl.deleteSync(YY.sync);
        this.pending.length = 0
      }
    }

    function QQ(YY) {
      return QY => {
        Reflect.apply(YY, QY, [])
      }
    }
    const bQ = ["due", "ran", "n"];
    class lQ {
      constructor(YY, QY) {
        this.clock = YY, this.eD = QY, this.rows = new EY(bQ, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.AZ = () => {
          const YY = this.clock.now();
          this.keep(this.due, YY);
          const QY = this.lastRan;
          this.lastRan = YY, this.eD(YY, QY), YY >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(YY) {
        this.stopAtMs = YY, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(YY) {
        this.stopAtMs = YY
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.AZ, 4)
      }
      keep(YY, QY) {
        const bY = QY - YY <= 2;
        if (bY && null !== this.run) return this.run[1] = NY(QY), void this.run[2]++;
        const lY = [NY(YY), NY(QY), 1];
        this.run = this.rows.push(lY) && bY ? lY : null
      }
    }
    var HQ = bY(1711);
    const vQ = 40,
      qQ = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      BQ = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class VQ extends EY {
      constructor() {
        super(qQ, 6e3), this.scriptCols = BQ, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function yQ(YY) {
      const QY = String(null !== YY && void 0 !== YY ? YY : ""),
        bY = QY.search(/[?#]/);
      return (bY < 0 ? QY : QY.slice(0, bY)).slice(0, 300)
    }

    function pQ(YY) {
      const QY = String(null !== YY && void 0 !== YY ? YY : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(QY) ? yQ(QY) : QY).slice(0, 200)
    }

    function ZQ(YY) {
      return "number" === typeof YY ? NY(YY) : null
    }

    function fQ() {
      const YY = new VQ;
      return YY.supported = null !== (0, HQ.d)("long-animation-frame", (QY => {
        YY.push(function(YY) {
          const QY = Array.from(YY.scripts);
          return [ZQ(YY.startTime), ZQ(YY.duration), ZQ(YY.blockingDuration), ZQ(YY.renderStart), ZQ(YY.styleAndLayoutStart), Math.max(0, QY.length - vQ), QY.slice(0, vQ).map((YY => {
            var QY, bY, lY, HY;
            return [String(null !== (QY = YY.name) && void 0 !== QY ? QY : "").slice(0, 80), pQ(YY.invoker), String(null !== (bY = YY.invokerType) && void 0 !== bY ? bY : ""), yQ(YY.sourceURL), String(null !== (lY = YY.sourceFunctionName) && void 0 !== lY ? lY : "").slice(0, 120), null !== (HY = YY.sourceCharPosition) && void 0 !== HY ? HY : null, ZQ(YY.startTime), ZQ(YY.executionStart), ZQ(YY.duration), ZQ(YY.forcedStyleAndLayoutDuration), ZQ(YY.pauseDuration)]
          }))]
        }(QY))
      })), YY
    }
    const CQ = 12e4,
      oQ = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      FQ = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      xQ = UY(oQ, "sub"),
      KQ = UY(oQ, "done"),
      eQ = UY(FQ, "f"),
      DQ = UY(FQ, "done");
    class GQ {
      constructor(YY, QY, bY, lY, HY) {
        this.gl = YY, this.clock = bY, this.options = HY, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.AZ = (YY, QY) => {
          this.fences.poll(YY, QY), null !== this.until && YY >= this.until && this.endCapture()
        }, this.targetSwitch = YY => {
          if (null === this.until || YY !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const QY = this.gl.pass;
          if (QY.draws + QY.clears + QY.upBytes === 0 || YY.isContextLost()) return;
          const bY = [null, this.segsThisFrame.length, NY(this.clock.now()), null, null, QY.draws, QY.newPipes, QY.upBytes];
          this.fences.put(YY, bY, DQ) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(bY), this.record.segs.push(bY))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new YQ(QY), this.heartbeat = new lQ(bY, this.AZ), YY.onTargetSwitch = this.targetSwitch, YY.onBigUpload = this.bigUpload;
        const vY = this.fences;
        this.record = {
          version: 1,
          segFences: HY.segFences,
          get labelled() {
            return YY.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new EY(oQ, 12e3),
          segs: new EY(FQ, 4e4),
          ups: YY.ups,
          pipes: YY.pipes,
          links: YY.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return vY.polls
            },
            get lateN() {
              return vY.lateDone
            },
            get skipped() {
              return vY.skipped
            }
          },
          loaf: lY
        }
      }
      joined() {
        const YY = this.clock.now();
        this.record.joined.push(NY(YY)), this.setUntil(YY + CQ), this.heartbeat.start(YY + CQ)
      }
      view() {
        const YY = this.clock.now();
        this.record.view = NY(YY), this.framesSinceView = 0, null !== this.until && (this.setUntil(YY + 25e3), this.heartbeat.stopAt(YY + 25e3))
      }
      frame(YY, QY) {
        const bY = this.gl.takeFrame(),
          HY = this.gl.main,
          vY = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const qY = YY.headerWord(lY.H.FrameIndex);
        for (const lY of vY) lY[eQ] = qY;
        if (null === this.until) return void this.gl.resetPass();
        const BY = YY.headerWord(lY.H.Pacing) & lY.cb.AheadMask,
          VY = [qY, NY(QY), null, null, null, bY.draws, bY.binds, bY.newPipes, bY.upCalls];
        VY.push(bY.upBytes, bY.allocBytes, bY.readbacks, this.gl.linksPending, BY);
        if ((bY.draws + bY.clears + bY.upCalls + bY.binds > 0 || this.uploadOwed) && null !== HY && !HY.isContextLost()) {
          const YY = NY(this.clock.now());
          this.fences.put(HY, VY, KQ) && (VY[xQ] = YY, this.lastFenced = VY, bY.flushes > 0 && this.options.flush(HY))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(VY)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(YY) {
        this.until = YY, this.record.until = NY(YY)
      }
      watched() {
        if (null === this.watchedNow) {
          const YY = null !== this.framesSinceView && this.framesSinceView < 300,
            QY = this.lastFenced,
            bY = null === QY || void 0 === QY ? void 0 : QY[xQ],
            lY = null !== QY && null === QY[KQ] && "number" === typeof bY && this.clock.now() - bY >= 100;
          this.watchedNow = YY || lY
        }
        return this.watchedNow
      }
    }
    let AQ = null;

    function LQ() {
      if (null !== AQ) return AQ;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, vY.f)().stallLabels = "1";
      const YY = WebGL2RenderingContext.prototype,
        QY = (bY = YY.fenceSync, YY => Reflect.apply(bY, YY, [kY, 0]));
      var bY;
      const lY = {
          flush: QQ(YY.flush),
          segFences: "0" !== (0, HY.m)("stallSegs")
        },
        qY = new SY;
      qY.install(YY);
      const BY = {
        now: () => performance.now(),
        setTimeout: (YY, QY) => window.setTimeout(YY, QY),
        clearTimeout: YY => {
          window.clearTimeout(YY)
        }
      };
      return AQ = new GQ(qY, QY, BY, fQ(), lY), window.bloxdStall = AQ.record, AQ
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);