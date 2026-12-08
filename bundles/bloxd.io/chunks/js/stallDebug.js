export const id = 73;
export const ids = [73];
export const modules = {
  6679: (PP, JP, RP) => {
    RP.d(JP, {
      B: () => SP,
      D: () => yP,
      F: () => ZP,
      H: () => nP,
      L: () => hP,
      O: () => LP,
      Q: () => sP,
      R: () => xP,
      V: () => HP,
      c: () => lP,
      e: () => wP,
      g: () => IP,
      i: () => AP,
      m: () => zP,
      o: () => GP,
      p: () => gP,
      r: () => jP,
      u: () => fP,
      v: () => vP,
      y: () => pP
    });
    const AP = {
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
      fP = "_vs2fs_location0";

    function sP(PP) {
      return PP.replace(`\nvec3 ${fP} = vec3(0);\n`, `\nout vec3 ${fP};\n`)
    }
    const SP = 0,
      GP = 4,
      lP = 6,
      wP = [0, 1, 2, 0, 2, 3],
      IP = 2048,
      gP = 4,
      jP = 256,
      vP = 64,
      yP = 268435456,
      zP = 65536,
      pP = /^#version [^\n]*\/\/ program (\S+)$/m;

    function xP(PP) {
      return null === PP.name ? `#${PP.id}` : `#${PP.id} ${PP.name}`
    }
    const LP = [],
      HP = new WeakMap,
      ZP = new WeakMap,
      nP = {
        context: null,
        inProbe: !1,
        pendingCheck: null,
        shadowBytes: 0,
        uncopied: 0
      };
    let DP = 1;
    const TP = new WeakMap;

    function hP(PP) {
      if (null === PP) return 0;
      let JP = TP.get(PP);
      return void 0 === JP && (JP = DP++, TP.set(PP, JP)), JP
    }
  },
  6686: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      f: () => sP,
      h: () => SP,
      k: () => GP
    });
    var AP = RP(6693);
    const fP = 20,
      sP = 24,
      SP = Reflect.apply;

    function GP(PP, JP, RP) {
      if (!PP) return;
      const fP = PP[JP];
      if ("function" === typeof fP) {
        const sP = RP(fP);
        PP[JP] = sP, (0, AP.z)(sP, fP)
      }
    }
  },
  58623: (PP, JP, RP) => {
    RP.d(JP, {
      startStallDebug: () => DJ
    });
    var AP = RP(6854),
      fP = RP(4492),
      sP = RP(6150),
      SP = RP(6679),
      GP = RP(6686);
    const lP = 5121,
      wP = 5120,
      IP = 5125,
      gP = 5124,
      jP = 5126,
      vP = 32819,
      yP = 32820,
      zP = 33635,
      pP = 33640,
      xP = 35899,
      LP = 35902,
      HP = 34042,
      ZP = 36269,
      nP = 33319,
      DP = 33320,
      TP = 6410,
      hP = 6407,
      aP = 36248,
      YP = 6408,
      iP = 36249,
      WP = new Map([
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

    function mP(PP, JP) {
      switch (JP) {
        case vP:
        case yP:
        case zP:
          return 2;
        case pP:
        case xP:
        case LP:
        case HP:
          return 4;
        case ZP:
          return 8
      }
      return (JP === lP || JP === wP ? 1 : JP === jP || JP === IP || JP === gP ? 4 : 2) * function(PP) {
        switch (PP) {
          case nP:
          case DP:
          case TP:
            return 2;
          case hP:
          case aP:
            return 3;
          case YP:
          case iP:
            return 4;
          default:
            return 1
        }
      }(PP)
    }

    function OP(PP) {
      var JP;
      return null !== (JP = WP.get(PP)) && void 0 !== JP ? JP : 4
    }

    function rP(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
        sP = 0;
      for (let SP = 0; SP < Math.max(1, JP); SP++) sP += Math.max(1, RP >> SP) * Math.max(1, AP >> SP) * fP;
      return sP * OP(PP)
    }

    function XP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (PP instanceof ArrayBuffer) return PP.byteLength;
      if (!ArrayBuffer.isView(PP)) return 0;
      const AP = "BYTES_PER_ELEMENT" in PP ? PP.BYTES_PER_ELEMENT : 1,
        fP = PP.byteLength / AP,
        sP = RP > 0 ? RP : fP - JP;
      return Math.max(0, sP) * AP
    }

    function oP(PP) {
      return "number" === typeof PP ? PP : 0
    }

    function NP(PP, JP, RP, AP, fP) {
      var sP, SP, GP;
      const lP = function(PP) {
          var JP, RP, AP, fP, sP, SP, GP, lP;
          if ("object" !== typeof PP || null === PP || ArrayBuffer.isView(PP)) return null;
          const wP = null !== (JP = null === (RP = PP.constructor) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : "image",
            IP = PP,
            gP = null !== (AP = null !== (fP = null !== (sP = IP.naturalWidth) && void 0 !== sP ? sP : IP.videoWidth) && void 0 !== fP ? fP : IP.displayWidth) && void 0 !== AP ? AP : IP.width,
            jP = null !== (SP = null !== (GP = null !== (lP = IP.naturalHeight) && void 0 !== lP ? lP : IP.videoHeight) && void 0 !== GP ? GP : IP.displayHeight) && void 0 !== SP ? SP : IP.height;
          return "number" !== typeof gP || "number" !== typeof jP ? null : {
            kind: wP,
            width: gP,
            height: jP
          }
        }(PP),
        wP = "number" === typeof AP ? AP : null !== (sP = null === lP || void 0 === lP ? void 0 : lP.width) && void 0 !== sP ? sP : 0,
        IP = "number" === typeof fP ? fP : null !== (SP = null === lP || void 0 === lP ? void 0 : lP.height) && void 0 !== SP ? SP : 0;
      return {
        bytes: wP * IP * mP(oP(JP), oP(RP)),
        alloc: 0,
        w: wP,
        h: IP,
        kind: null !== (GP = null === lP || void 0 === lP ? void 0 : lP.kind) && void 0 !== GP ? GP : "image"
      }
    }

    function cP(PP, JP, RP, AP, fP, sP) {
      const SP = oP(JP),
        GP = oP(RP),
        lP = SP * GP * Math.max(1, oP(AP)) * mP(oP(fP), oP(sP));
      return null === PP || void 0 === PP ? {
        bytes: 0,
        alloc: lP,
        w: SP,
        h: GP,
        kind: ""
      } : "number" === typeof PP ? {
        bytes: lP,
        alloc: 0,
        w: SP,
        h: GP,
        kind: "unpackBuffer"
      } : ArrayBuffer.isView(PP) ? {
        bytes: lP,
        alloc: 0,
        w: SP,
        h: GP,
        kind: ""
      } : NP(PP, fP, sP, SP, GP)
    }

    function FP(PP, JP, RP) {
      return {
        bytes: "number" === typeof PP ? PP : XP(PP),
        alloc: 0,
        w: oP(JP),
        h: oP(RP),
        kind: "compressed"
      }
    }

    function kP(PP, JP, RP, AP) {
      return {
        bytes: XP(PP, oP(RP), oP(AP)),
        alloc: JP,
        w: null,
        h: null,
        kind: ""
      }
    }
    class qP {
      constructor(PP, JP) {
        this.cols = PP, this.max = JP, this.rows = [], this.dropped = 0
      }
      push(PP) {
        return this.rows.length >= this.max ? (this.dropped++, !1) : (this.rows.push(PP), !0)
      }
      toJSON() {
        return {
          cols: this.cols,
          rows: this.rows,
          dropped: this.dropped
        }
      }
    }

    function eP(PP, JP) {
      return PP.indexOf(JP)
    }

    function dP(PP) {
      return Math.round(10 * PP) / 10
    }
    const KP = 5e3,
      BP = ["at", "tag", "pg", "w", "h", "bytes", "callMs"],
      QP = ["at", "key", "pipe"],
      CP = ["row", "key", "issued", "read", "statusMs", "drawnBefore", "firstDrawAt"],
      MP = eP(CP, "read"),
      UP = eP(CP, "statusMs"),
      tP = eP(CP, "drawnBefore"),
      bP = eP(CP, "firstDrawAt");
    class VP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => performance.now();
        this.now = PP, this.frame = {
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
        }, this.ups = new qP(BP, KP), this.pipes = new qP(QP, KP), this.links = new qP(CP, KP), this.labelled = 0, this.linksPending = 0, this.main = null, this.onTargetSwitch = null, this.onBigUpload = null, this.labels = new WeakMap, this.sources = new WeakMap, this.attached = new WeakMap, this.programs = new WeakMap, this.drawn = new WeakSet, this.nextProgram = 1, this.program = null, this.unit = 0, this.textures = new Map, this.buffers = new Map, this.vao = null, this.elements = new WeakMap, this.defaultElements = null, this.drawTarget = null
      }
      counted(PP) {
        return null === this.main || PP === this.main
      }
      takeFrame() {
        const PP = this.frame;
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
        }, PP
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
      install(PP) {
        const JP = (JP, RP) => {
          EP(PP, JP, ((PP, JP, AP) => (this.counted(PP) && RP(PP, JP), (0, GP.h)(AP, PP, JP))))
        };
        EP(PP, "fenceSync", ((PP, JP, RP) => (this.main = PP, (0, GP.h)(RP, PP, JP))));
        for (const RP of ["createTexture", "createBuffer"]) EP(PP, RP, ((PP, JP, RP) => {
          var AP;
          const fP = (0, GP.h)(RP, PP, JP),
            sP = null === (AP = window.bloxdRenderDebug) || void 0 === AP ? void 0 : AP.stallLabel;
          return null !== fP && "object" === typeof fP && sP && (this.labels.set(fP, sP), this.labelled++), fP
        }));
        JP("activeTexture", ((PP, JP) => {
          let [RP] = JP;
          this.unit = RP - SP.i.TEXTURE0
        })), JP("bindTexture", ((PP, JP) => {
          let [RP, AP] = JP;
          this.frame.binds++, this.textures.set(65536 * this.unit + RP, AP)
        }));
        for (const RP of ["bindBuffer", "bindBufferBase", "bindBufferRange"]) JP(RP, ((PP, JP) => {
          this.frame.binds++;
          const AP = "bindBuffer" === RP ? JP[1] : JP[2];
          JP[0] === SP.i.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = AP : this.elements.set(this.vao, AP) : this.buffers.set(JP[0], AP)
        }));
        JP("bindVertexArray", ((PP, JP) => {
          let [RP] = JP;
          this.frame.binds++, this.vao = null !== RP && void 0 !== RP ? RP : null
        })), JP("bindSampler", (() => {
          this.frame.binds++
        })), JP("useProgram", ((PP, JP) => {
          let [RP] = JP;
          this.frame.binds++, this.program = null !== RP && void 0 !== RP ? RP : null
        })), JP("bindFramebuffer", ((PP, JP) => {
          let [RP, AP] = JP;
          if (this.frame.binds++, RP !== SP.i.FRAMEBUFFER && RP !== SP.i.DRAW_FRAMEBUFFER) return;
          const fP = null !== AP && void 0 !== AP ? AP : null;
          var sP;
          fP !== this.drawTarget && (null === (sP = this.onTargetSwitch) || void 0 === sP || sP.call(this, PP));
          this.drawTarget = fP
        }));
        for (const RP of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced", "drawRangeElements"]) JP(RP, (() => {
          this.draw()
        }));
        for (const RP of ["clear", "clearBufferfv", "clearBufferiv", "clearBufferuiv", "clearBufferfi"]) JP(RP, (() => {
          this.frame.clears++, this.pass.clears++
        }));
        JP("flush", (() => {
          this.frame.flushes++
        }));
        for (const RP of ["readPixels", "getBufferSubData"]) JP(RP, (() => {
          this.frame.readbacks++
        }));
        this.installAllocations(JP), this.installUploads(PP), this.installLinks(PP, JP), EP(PP, "getExtension", ((PP, JP, RP) => {
          const AP = (0, GP.h)(RP, PP, JP);
          return "WEBGL_multi_draw" === JP[0] && null !== AP && "object" === typeof AP && this.wrapMultiDraw(PP, AP), AP
        }))
      }
      draw() {
        var PP, JP;
        this.frame.draws++, this.pass.draws++;
        const RP = this.program;
        if (null === RP || this.drawn.has(RP)) return;
        this.drawn.add(RP), this.frame.newPipes++, this.pass.newPipes++;
        const AP = dP(this.now()),
          fP = this.programs.get(RP);
        null !== fP && void 0 !== fP && fP.link && null === fP.link[bP] && (fP.link[bP] = AP), this.pipes.push([AP, null !== (PP = null === fP || void 0 === fP ? void 0 : fP.name) && void 0 !== PP ? PP : "?", null !== (JP = null === fP || void 0 === fP ? void 0 : fP.id) && void 0 !== JP ? JP : 0])
      }
      wrapMultiDraw(PP, JP) {
        var RP = this;
        const AP = JP;
        if (!AP.bloxdStall) {
          AP.bloxdStall = !0;
          for (const fP of ["multiDrawArraysWEBGL", "multiDrawElementsWEBGL", "multiDrawArraysInstancedWEBGL", "multiDrawElementsInstancedWEBGL"]) {
            const sP = AP[fP];
            "function" === typeof sP && (AP[fP] = function() {
              RP.counted(PP) && RP.draw();
              for (var AP = arguments.length, fP = new Array(AP), SP = 0; SP < AP; SP++) fP[SP] = arguments[SP];
              return (0, GP.h)(sP, JP, fP)
            })
          }
        }
      }
      installAllocations(PP) {
        PP("texStorage2D", ((PP, JP) => {
          const [, RP, AP, fP, sP] = JP;
          this.frame.allocBytes += rP(AP, RP, fP, sP)
        })), PP("texStorage3D", ((PP, JP) => {
          const [, RP, AP, fP, sP, SP] = JP;
          this.frame.allocBytes += rP(AP, RP, fP, sP, SP)
        })), PP("renderbufferStorage", ((PP, JP) => {
          const [, RP, AP, fP] = JP;
          this.frame.allocBytes += AP * fP * OP(RP)
        })), PP("renderbufferStorageMultisample", ((PP, JP) => {
          const [, RP, AP, fP, sP] = JP;
          this.frame.allocBytes += Math.max(1, RP) * fP * sP * OP(AP)
        }))
      }
      installUploads(PP) {
        const JP = (JP, RP) => {
          EP(PP, JP, ((PP, AP, fP) => {
            if (!this.counted(PP)) return (0, GP.h)(fP, PP, AP);
            const sP = this.now(),
              SP = (0, GP.h)(fP, PP, AP);
            return this.uploaded(JP, AP, RP(AP), sP, this.now() - sP), SP
          }))
        };
        JP("texImage2D", (PP => 6 === PP.length ? NP(PP[5], PP[3], PP[4]) : cP(PP[8], PP[3], PP[4], 1, PP[6], PP[7]))), JP("texSubImage2D", (PP => 7 === PP.length ? NP(PP[6], PP[4], PP[5]) : cP(PP[8], PP[4], PP[5], 1, PP[6], PP[7]))), JP("texImage3D", (PP => cP(PP[9], PP[3], PP[4], PP[5], PP[7], PP[8]))), JP("texSubImage3D", (PP => cP(PP[10], PP[5], PP[6], PP[7], PP[8], PP[9]))), JP("compressedTexImage2D", (PP => FP(PP[6], PP[3], PP[4]))), JP("compressedTexSubImage2D", (PP => FP(PP[7], PP[4], PP[5]))), JP("bufferData", (PP => "number" === typeof PP[1] ? kP(0, PP[1]) : kP(PP[1], 0, PP[3], PP[4]))), JP("bufferSubData", (PP => kP(PP[2], 0, PP[3], PP[4])))
      }
      uploaded(PP, JP, RP, AP, fP) {
        if (this.frame.allocBytes += RP.alloc, 0 !== RP.bytes) {
          if (this.frame.upCalls++, this.frame.upBytes += RP.bytes, this.pass.upBytes += RP.bytes, RP.bytes >= 65536 || fP >= 10) {
            const sP = this.tagOf(PP, JP[0]);
            this.ups.push([dP(AP), sP, RP.kind ? `${PP}:${RP.kind}` : PP, RP.w, RP.h, RP.bytes, dP(fP)])
          }
          var sP;
          if (RP.bytes >= 1048576) null === (sP = this.onBigUpload) || void 0 === sP || sP.call(this)
        }
      }
      tagOf(PP, JP) {
        let RP;
        if (PP.startsWith("buffer")) RP = JP !== SP.i.ELEMENT_ARRAY_BUFFER ? this.buffers.get(JP) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
        else {
          const PP = JP > SP.i.TEXTURE_CUBE_MAP && JP <= SP.i.TEXTURE_CUBE_MAP + 7 ? SP.i.TEXTURE_CUBE_MAP : JP;
          RP = this.textures.get(65536 * this.unit + PP)
        }
        return RP && this.labels.get(RP) || "?"
      }
      installLinks(PP, JP) {
        JP("shaderSource", ((PP, JP) => {
          let [RP, AP] = JP;
          "string" === typeof AP && this.sources.set(RP, AP)
        })), JP("attachShader", ((PP, JP) => {
          var RP;
          let [AP, fP] = JP;
          const sP = null !== (RP = this.attached.get(AP)) && void 0 !== RP ? RP : [];
          sP.push(fP), this.attached.set(AP, sP)
        })), JP("linkProgram", ((PP, JP) => {
          var RP;
          let [AP] = JP;
          const fP = null !== (RP = this.programs.get(AP)) && void 0 !== RP ? RP : {
            id: this.nextProgram++,
            name: this.nameOf(AP),
            link: null
          };
          this.programs.set(AP, fP), fP.link && null === fP.link[MP] && this.linksPending--, fP.link = [fP.id, fP.name, dP(this.now()), null, null, 0, null], this.linksPending++, this.links.push(fP.link)
        })), EP(PP, "getProgramParameter", ((PP, JP, RP) => {
          var AP;
          const fP = JP[1] === SP.i.LINK_STATUS && this.counted(PP) ? this.programs.get(JP[0]) : void 0;
          if (null !== (null === fP || void 0 === fP || null === (AP = fP.link) || void 0 === AP ? void 0 : AP[MP])) return (0, GP.h)(RP, PP, JP);
          const sP = this.now(),
            lP = (0, GP.h)(RP, PP, JP),
            wP = this.now(),
            IP = fP.link;
          return IP[MP] = dP(wP), IP[UP] = dP(wP - sP), IP[tP] = null === IP[bP] ? 0 : 1, this.linksPending--, lP
        }))
      }
      nameOf(PP) {
        for (const fP of null !== (JP = this.attached.get(PP)) && void 0 !== JP ? JP : []) {
          var JP, RP, AP;
          const PP = null === (RP = SP.y.exec(null !== (AP = this.sources.get(fP)) && void 0 !== AP ? AP : "")) || void 0 === RP ? void 0 : RP[1];
          if (PP) return PP
        }
        return "?"
      }
    }

    function EP(PP, JP, RP) {
      (0, GP.k)(PP, JP, (PP => function() {
        for (var JP = arguments.length, AP = new Array(JP), fP = 0; fP < JP; fP++) AP[fP] = arguments[fP];
        return RP(this, AP, PP)
      }))
    }
    const uP = 37143;
    class PJ {
      constructor(PP) {
        this.fenceSync = PP, this.pending = [], this.polls = 0, this.lateDone = 0, this.skipped = 0
      }
      put(PP, JP, RP) {
        if (this.pending.length >= 256) return this.skipped++, !1;
        const AP = this.fenceSync(PP);
        return null === AP ? (this.skipped++, !1) : (this.pending.push({
          gl: PP,
          sync: AP,
          row: JP,
          doneCol: RP
        }), !0)
      }
      poll(PP, JP) {
        if (0 === this.pending.length) return;
        this.polls++;
        const RP = null === JP || PP - JP > 8;
        let AP = 0;
        for (const fP of this.pending) {
          if (fP.gl.isContextLost()) {
            AP++;
            continue
          }
          const JP = fP.gl.getSyncParameter(fP.sync, 37140);
          if (37144 === JP) break;
          37145 === JP ? (fP.row[fP.doneCol] = dP(PP), fP.row[fP.doneCol + 1] = RP ? 1 : 0, RP && this.lateDone++, fP.gl.deleteSync(fP.sync), AP++) : (fP.row[fP.doneCol + 1] = -1, AP++)
        }
        this.pending.splice(0, AP)
      }
      dropAll() {
        for (const PP of this.pending) PP.gl.isContextLost() || PP.gl.deleteSync(PP.sync);
        this.pending.length = 0
      }
    }

    function JJ(PP) {
      return JP => {
        Reflect.apply(PP, JP, [])
      }
    }
    const RJ = ["due", "ran", "n"];
    class AJ {
      constructor(PP, JP) {
        this.clock = PP, this.nH = JP, this.rows = new qP(RJ, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.cg = () => {
          const PP = this.clock.now();
          this.keep(this.due, PP);
          const JP = this.lastRan;
          this.lastRan = PP, this.nH(PP, JP), PP >= this.stopAtMs ? this.timer = null : this.schedule()
        }
      }
      start(PP) {
        this.stopAtMs = PP, null === this.timer && (this.lastRan = null, this.run = null, this.schedule())
      }
      stopAt(PP) {
        this.stopAtMs = PP
      }
      stop() {
        null !== this.timer && (this.clock.clearTimeout(this.timer), this.timer = null)
      }
      schedule() {
        this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.cg, 4)
      }
      keep(PP, JP) {
        const RP = JP - PP <= 2;
        if (RP && null !== this.run) return this.run[1] = dP(JP), void this.run[2]++;
        const AP = [dP(PP), dP(JP), 1];
        this.run = this.rows.push(AP) && RP ? AP : null
      }
    }
    var fJ = RP(1615);
    const sJ = 40,
      SJ = ["startTime", "duration", "blockingDuration", "renderStart", "styleAndLayoutStart", "scriptsDropped", "scripts"],
      GJ = ["name", "invoker", "invokerType", "sourceURL", "sourceFunctionName", "sourceCharPosition", "startTime", "executionStart", "duration", "forcedStyleAndLayoutDuration", "pauseDuration"];
    class lJ extends qP {
      constructor() {
        super(SJ, 6e3), this.scriptCols = GJ, this.supported = !1
      }
      toJSON() {
        return {
          ...super.toJSON(),
          scriptCols: this.scriptCols,
          supported: this.supported
        }
      }
    }

    function wJ(PP) {
      const JP = String(null !== PP && void 0 !== PP ? PP : ""),
        RP = JP.search(/[?#]/);
      return (RP < 0 ? JP : JP.slice(0, RP)).slice(0, 300)
    }

    function IJ(PP) {
      const JP = String(null !== PP && void 0 !== PP ? PP : "");
      return (/^[a-z][a-z0-9+.-]*:\/\//i.test(JP) ? wJ(JP) : JP).slice(0, 200)
    }

    function gJ(PP) {
      return "number" === typeof PP ? dP(PP) : null
    }

    function jJ() {
      const PP = new lJ;
      return PP.supported = null !== (0, fJ.b)("long-animation-frame", (JP => {
        PP.push(function(PP) {
          const JP = Array.from(PP.scripts);
          return [gJ(PP.startTime), gJ(PP.duration), gJ(PP.blockingDuration), gJ(PP.renderStart), gJ(PP.styleAndLayoutStart), Math.max(0, JP.length - sJ), JP.slice(0, sJ).map((PP => {
            var JP, RP, AP, fP;
            return [String(null !== (JP = PP.name) && void 0 !== JP ? JP : "").slice(0, 80), IJ(PP.invoker), String(null !== (RP = PP.invokerType) && void 0 !== RP ? RP : ""), wJ(PP.sourceURL), String(null !== (AP = PP.sourceFunctionName) && void 0 !== AP ? AP : "").slice(0, 120), null !== (fP = PP.sourceCharPosition) && void 0 !== fP ? fP : null, gJ(PP.startTime), gJ(PP.executionStart), gJ(PP.duration), gJ(PP.forcedStyleAndLayoutDuration), gJ(PP.pauseDuration)]
          }))]
        }(JP))
      })), PP
    }
    const vJ = 12e4,
      yJ = ["f", "raf", "sub", "done", "doneLate", "draws", "binds", "newPipes", "upCalls", "upBytes", "allocBytes", "readbacks", "linksPending", "ahead"],
      zJ = ["f", "seg", "sub", "done", "doneLate", "draws", "newPipes", "upBytes"],
      pJ = eP(yJ, "sub"),
      xJ = eP(yJ, "done"),
      LJ = eP(zJ, "f"),
      HJ = eP(zJ, "done");
    class ZJ {
      constructor(PP, JP, RP, AP, fP) {
        this.gl = PP, this.clock = RP, this.options = fP, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.cg = (PP, JP) => {
          this.fences.poll(PP, JP), null !== this.until && PP >= this.until && this.endCapture()
        }, this.targetSwitch = PP => {
          if (null === this.until || PP !== this.gl.main || this.segsThisFrame.length >= 32) return;
          if (!this.options.segFences || !this.uploadOwed && !this.watched()) return;
          const JP = this.gl.pass;
          if (JP.draws + JP.clears + JP.upBytes === 0 || PP.isContextLost()) return;
          const RP = [null, this.segsThisFrame.length, dP(this.clock.now()), null, null, JP.draws, JP.newPipes, JP.upBytes];
          this.fences.put(PP, RP, HJ) && (this.gl.resetPass(), this.uploadOwed = !1, this.segsThisFrame.push(RP), this.record.segs.push(RP))
        }, this.bigUpload = () => {
          null !== this.until && null !== this.gl.main && (this.uploadOwed = !0)
        }, this.fences = new PJ(JP), this.heartbeat = new AJ(RP, this.cg), PP.onTargetSwitch = this.targetSwitch, PP.onBigUpload = this.bigUpload;
        const sP = this.fences;
        this.record = {
          version: 1,
          segFences: fP.segFences,
          get labelled() {
            return PP.labelled
          },
          joined: [],
          view: null,
          until: null,
          frames: new qP(yJ, 12e3),
          segs: new qP(zJ, 4e4),
          ups: PP.ups,
          pipes: PP.pipes,
          links: PP.links,
          ticks: this.heartbeat.rows,
          poll: {
            everyMs: 4,
            get n() {
              return sP.polls
            },
            get lateN() {
              return sP.lateDone
            },
            get skipped() {
              return sP.skipped
            }
          },
          loaf: AP
        }
      }
      joined() {
        const PP = this.clock.now();
        this.record.joined.push(dP(PP)), this.setUntil(PP + vJ), this.heartbeat.start(PP + vJ)
      }
      view() {
        const PP = this.clock.now();
        this.record.view = dP(PP), this.framesSinceView = 0, null !== this.until && (this.setUntil(PP + 25e3), this.heartbeat.stopAt(PP + 25e3))
      }
      frame(PP, JP) {
        const RP = this.gl.takeFrame(),
          fP = this.gl.main,
          sP = this.segsThisFrame;
        this.segsThisFrame = [], this.watchedNow = null, null !== this.framesSinceView && this.framesSinceView++;
        const SP = PP.headerWord(AP.K.FrameIndex);
        for (const AP of sP) AP[LJ] = SP;
        if (null === this.until) return void this.gl.resetPass();
        const GP = PP.headerWord(AP.K.Pacing) & AP.eb.AheadMask,
          lP = [SP, dP(JP), null, null, null, RP.draws, RP.binds, RP.newPipes, RP.upCalls];
        lP.push(RP.upBytes, RP.allocBytes, RP.readbacks, this.gl.linksPending, GP);
        if ((RP.draws + RP.clears + RP.upCalls + RP.binds > 0 || this.uploadOwed) && null !== fP && !fP.isContextLost()) {
          const PP = dP(this.clock.now());
          this.fences.put(fP, lP, xJ) && (lP[pJ] = PP, this.lastFenced = lP, RP.flushes > 0 && this.options.flush(fP))
        }
        this.gl.resetPass(), this.uploadOwed = !1, this.record.frames.push(lP)
      }
      endCapture() {
        this.until = null, this.heartbeat.stop(), this.fences.dropAll(), this.lastFenced = null, this.uploadOwed = !1
      }
      setUntil(PP) {
        this.until = PP, this.record.until = dP(PP)
      }
      watched() {
        if (null === this.watchedNow) {
          const PP = null !== this.framesSinceView && this.framesSinceView < 300,
            JP = this.lastFenced,
            RP = null === JP || void 0 === JP ? void 0 : JP[pJ],
            AP = null !== JP && null === JP[xJ] && "number" === typeof RP && this.clock.now() - RP >= 100;
          this.watchedNow = PP || AP
        }
        return this.watchedNow
      }
    }
    let nJ = null;

    function DJ() {
      if (null !== nJ) return nJ;
      if ("undefined" === typeof WebGL2RenderingContext) return null;
      (0, sP.i)().stallLabels = "1";
      const PP = WebGL2RenderingContext.prototype,
        JP = (RP = PP.fenceSync, PP => Reflect.apply(RP, PP, [uP, 0]));
      var RP;
      const AP = {
          flush: JJ(PP.flush),
          segFences: "0" !== (0, fP.f)("stallSegs")
        },
        SP = new VP;
      SP.install(PP);
      const GP = {
        now: () => performance.now(),
        setTimeout: (PP, JP) => window.setTimeout(PP, JP),
        clearTimeout: PP => {
          window.clearTimeout(PP)
        }
      };
      return nJ = new ZJ(SP, JP, GP, jJ(), AP), window.bloxdStall = nJ.record, nJ
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);